const express = require('express');
const bcrypt = require('bcryptjs');
const rateLimit = require('express-rate-limit');
const db = require('../db');
const { requireAdmin, signAdminToken, setSessionCookie, clearSessionCookie } = require('../auth');

const router = express.Router();

// Slow down passcode-guessing: 10 attempts per 15 minutes per IP.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many attempts. Try again in a few minutes.' },
});

router.post('/login', loginLimiter, async (req, res) => {
  const { passcode } = req.body || {};
  if (!passcode) return res.status(400).json({ error: 'Passcode is required.' });

  const data = db.load();
  const ok = await bcrypt.compare(String(passcode), data.adminPasswordHash);
  if (!ok) return res.status(401).json({ error: 'Incorrect passcode.' });

  setSessionCookie(res, signAdminToken());
  res.json({ ok: true });
});

router.post('/logout', (req, res) => {
  clearSessionCookie(res);
  res.json({ ok: true });
});

router.get('/me', (req, res) => {
  res.json({ isAdmin: !!req.isAdmin });
});

router.put('/passcode', requireAdmin, async (req, res) => {
  const { currentPasscode, newPasscode } = req.body || {};
  if (!currentPasscode || !newPasscode || String(newPasscode).trim().length < 4) {
    return res.status(400).json({ error: 'Enter the current passcode and a new one (4+ characters).' });
  }
  const data = db.load();
  const ok = await bcrypt.compare(String(currentPasscode), data.adminPasswordHash);
  if (!ok) return res.status(401).json({ error: 'Current passcode is incorrect.' });

  data.adminPasswordHash = await bcrypt.hash(String(newPasscode).trim(), 10);
  await db.persist();
  res.json({ ok: true });
});

module.exports = router;
