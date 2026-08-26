const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DB_DIR = process.env.DB_DIR || path.join(__dirname, '..', 'data');
const DB_PATH = path.join(DB_DIR, 'db.json');
const SEED_POOKALAMS = require('./seed-pookalams.json');

function uid() {
  return 'pookalam-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function freshSeedPookalams() {
  // Deep clone so repeated resets never share references with a previous seed.
  return JSON.parse(JSON.stringify(SEED_POOKALAMS));
}

function seed() {
  return {
    adminPasswordHash: bcrypt.hashSync(process.env.ADMIN_PASSCODE || 'tinker2026', 10),
    pookalams: freshSeedPookalams(),
  };
}

let cache = null;
let writeQueue = Promise.resolve();

function load() {
  if (cache) return cache;
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  if (!fs.existsSync(DB_PATH)) {
    cache = seed();
    fs.writeFileSync(DB_PATH, JSON.stringify(cache, null, 2));
  } else {
    cache = JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
  }
  return cache;
}

// Writes are queued so two admin requests in flight at once can never
// clobber each other — each write waits for the previous one to finish.
function persist() {
  writeQueue = writeQueue.then(
    () => fs.promises.writeFile(DB_PATH, JSON.stringify(cache, null, 2))
  );
  return writeQueue;
}

module.exports = { load, persist, uid, freshSeedPookalams };
