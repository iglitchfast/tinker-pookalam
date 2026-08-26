require('dotenv').config();
const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');

const { attachAuth } = require('./auth');
const authRoutes = require('./routes/auth.routes');
const pookalamRoutes = require('./routes/pookalams.routes');
const uploadRoutes = require('./routes/upload.routes');

const app = express();
const PORT = process.env.PORT || 4000;

// In dev, Vite runs on its own port and proxies /api to us (see client/vite.config.ts),
// so requests look same-origin to the browser and this CORS block barely matters.
// It only kicks in if the client is ever deployed on a genuinely different origin.
if (process.env.CLIENT_ORIGIN) {
  app.use(cors({ origin: process.env.CLIENT_ORIGIN, credentials: true }));
}

app.use(cookieParser());
app.use(express.json({ limit: '2mb' }));
app.use('/api', rateLimit({ windowMs: 60 * 1000, max: 180 }));
app.use(attachAuth);

app.use('/api/auth', authRoutes);
app.use('/api/pookalams', pookalamRoutes);
app.use('/api/upload', uploadRoutes);
app.get('/api/health', (req, res) => res.json({ ok: true }));


app.use('/uploads', express.static(path.join(__dirname, '..', 'data', 'uploads')));

// In production, serve the built client (client/dist) from this same server
// and fall back to index.html so client-side routing survives a refresh.
const CLIENT_DIST = path.join(__dirname, '..', '..', 'client', 'dist');
if (fs.existsSync(CLIENT_DIST)) {
  app.use(express.static(CLIENT_DIST));
  app.get(/^(?!\/api|\/uploads).*/, (req, res) => {
    res.sendFile(path.join(CLIENT_DIST, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`TinkerPookalam API running at http://localhost:${PORT}`);
  if (!fs.existsSync(CLIENT_DIST)) {
    console.log(`(client/dist not found — run "npm run dev" in client/ during development)`);
  }
});
