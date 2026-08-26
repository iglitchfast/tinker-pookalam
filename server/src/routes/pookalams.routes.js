const express = require('express');
const rateLimit = require('express-rate-limit');
const db = require('../db');
const { requireAdmin } = require('../auth');

const router = express.Router();

const counterLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Slow down a little.' },
});

const DEDUPED_POSITIONS = ['1st', '2nd', '3rd']; // jury_special can be held by more than one entry

// Defensive pass: even though the AdminModal's own designatePosition() helper
// already dedupes client-side before saving, we re-apply the same rule here
// so the podium can never end up with two 1st-place entries no matter what
// a client sends (a stale tab, a race between two admins, etc).
function dedupePositions(list) {
  const seen = new Set();
  // Walk in reverse so the LAST entry claiming a position wins, matching the
  // order the frontend's own array-based logic would naturally produce.
  for (let i = list.length - 1; i >= 0; i--) {
    const pos = list[i].position;
    if (DEDUPED_POSITIONS.includes(pos)) {
      if (seen.has(pos)) list[i].position = 'none';
      else seen.add(pos);
    }
  }
  return list;
}

function isValidEntry(p) {
  return p && typeof p.id === 'string' && typeof p.title === 'string' && p.creator && typeof p.code === 'string';
}

// Public: the full pookalam list — exactly what the gallery renders.
router.get('/', (req, res) => {
  res.json(db.load().pookalams);
});

// Admin: replace the entire list. This mirrors the frontend's own data flow
// (every add/edit/delete/designate recomputes the array client-side, then
// saves the whole thing) so the AdminModal needed almost no logic changes.
router.put('/', requireAdmin, async (req, res) => {
  const incoming = req.body;
  if (!Array.isArray(incoming) || !incoming.every(isValidEntry)) {
    return res.status(400).json({ error: 'Expected an array of pookalam entries.' });
  }
  const data = db.load();
  data.pookalams = dedupePositions(incoming);
  await db.persist();
  res.json(data.pookalams);
});

// Admin: restore the original demo entries.
router.post('/reset', requireAdmin, async (req, res) => {
  const data = db.load();
  data.pookalams = db.freshSeedPookalams();
  await db.persist();
  res.json(data.pookalams);
});

// Public: like a pookalam. Rate-limited per IP since there are no visitor accounts.
router.post('/:id/like', counterLimiter, async (req, res) => {
  const data = db.load();
  const entry = data.pookalams.find(p => p.id === req.params.id);
  if (!entry) return res.status(404).json({ error: 'Pookalam not found.' });
  entry.likes = (entry.likes || 0) + 1;
  await db.persist();
  res.json(data.pookalams);
});

// Public: count a view (fired when a visitor opens the detail modal).
router.post('/:id/view', counterLimiter, async (req, res) => {
  const data = db.load();
  const entry = data.pookalams.find(p => p.id === req.params.id);
  if (!entry) return res.status(404).json({ error: 'Pookalam not found.' });
  entry.views = (entry.views || 0) + 1;
  await db.persist();
  res.json({ views: entry.views });
});

module.exports = router;
