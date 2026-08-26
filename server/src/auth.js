const jwt = require('jsonwebtoken');

const COOKIE_NAME = 'tp_session';
const SECRET = process.env.JWT_SECRET || 'dev-only-secret-change-me';

function signAdminToken() {
  return jwt.sign({ role: 'admin' }, SECRET, { expiresIn: '7d' });
}

// Reads the session cookie (if any) and attaches req.isAdmin.
// Never blocks the request — routes decide what to do with req.isAdmin.
function attachAuth(req, res, next) {
  req.isAdmin = false;
  const token = req.cookies && req.cookies[COOKIE_NAME];
  if (token) {
    try {
      const payload = jwt.verify(token, SECRET);
      req.isAdmin = payload.role === 'admin';
    } catch (e) {
      // invalid/expired token — treat as logged out
    }
  }
  next();
}

function requireAdmin(req, res, next) {
  if (!req.isAdmin) return res.status(401).json({ error: 'Admin sign-in required.' });
  next();
}

function setSessionCookie(res, token) {
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

function clearSessionCookie(res) {
  res.clearCookie(COOKIE_NAME);
}

module.exports = { attachAuth, requireAdmin, signAdminToken, setSessionCookie, clearSessionCookie };
