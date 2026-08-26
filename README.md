# TinkerPookalam

The frontend is exactly the one you built (React 19 + Vite 6 + Tailwind v4,
neo-brutalist design, procedural canvas rendering, confetti, sound effects,
Core Team page) — untouched except for the handful of lines that needed to
talk to a real server instead of `localStorage`. This adds that server.

## Architecture

```
tinker-pookalam/
├── server/                          Node/Express backend + JSON file "database"
│   ├── src/
│   │   ├── index.js                 App entry: middleware, routes, serves client/dist in prod
│   │   ├── db.js                    Reads/writes data/db.json, seeds from the real demo data
│   │   ├── auth.js                  JWT session cookie helpers + admin middleware
│   │   ├── seed-pookalams.json      Your 5 original demo entries, extracted from initialPookalams.ts
│   │   └── routes/
│   │       ├── auth.routes.js       login / logout / me / change passcode
│   │       └── pookalams.routes.js  list / save (full array) / reset / like / view
│   ├── data/db.json                 The actual data — gitignored, seeded on first run
│   ├── package.json
│   └── .env.example                 Copy to .env and edit before deploying
└── client/                          Your React app, unchanged except:
    ├── src/utils/api.ts             NEW — every fetch() call to the backend lives here
    ├── src/utils/storage.ts         Rewritten to call api.ts instead of localStorage
    ├── src/App.tsx                  Load/save/like/reset made async, wired to the server
    ├── src/components/AdminModal.tsx  Login/logout/passcode-change now hit real endpoints
    └── vite.config.ts               Added a dev proxy so /api calls reach the backend
```

Every other component (`Header`, `HeroSection`, `WinnersPodium`, `PookalamCard`,
`PookalamModal`, `Footer`, `MarqueeTape`, `ComplexityBadge`, `CoreTeamBanner`,
`CoreTeamPage`, `ProceduralPookalamCanvas`, `pookalamRenderer.ts`,
`complexityAnalyzer.ts`, `audio.ts`) is **byte-for-byte what you had** — none
of them ever touched storage directly, so none of them needed to change.

## Why the API is shaped this way

Your original code already had a clean pattern: every admin action (add,
edit, delete, designate a winner) recomputes the full pookalam array on the
client, then calls one `savePookalams(array)` function. Rather than force
that into a dozen separate REST endpoints, the backend has **one endpoint
that mirrors it**: `PUT /api/pookalams` replaces the whole list, admin-only.
That kept the edits to `AdminModal.tsx` and `App.tsx` to a minimum instead of
rewriting their data flow.

Likes and views work differently on purpose: those need to work for
**every visitor**, not just the admin, so they're separate public endpoints
(`POST /api/pookalams/:id/like`, `.../view`) that touch just one field
instead of requiring a full-array admin write.

## Two things I changed in your logic (not just moved to the server)

1. **The hardcoded login bypass is gone.** The original `handleLogin` in
   `AdminModal.tsx` accepted the real passcode *or* the literal strings
   `'tinker2026'` or `'admin'`, always — baked into the JS bundle anyone can
   read in devtools. A real backend makes that unnecessary, so I removed it.
2. **Changing the passcode now asks for the current one first.** The
   original UI could set a new passcode with no verification at all (a
   `localStorage` write, un-gated by anything). I added one small "current
   passcode" input to the Settings tab (same styling, no other visual
   change) because the backend requires it — otherwise anyone who once
   loaded the admin modal in an open tab could silently take over the
   account.

Position-conflict handling (only one entry can hold "1st", etc.) still
happens client-side exactly like before via `designatePosition()` — the
server just re-applies the same rule defensively before saving, in case two
admin sessions ever race each other.

## Running it locally

**Two terminals, for live-reload development:**

```bash
# Terminal 1 — backend
cd server
npm install
cp .env.example .env      # edit ADMIN_PASSCODE and JWT_SECRET
npm start                 # http://localhost:4000

# Terminal 2 — frontend, with hot reload
cd client
npm install
npm run dev                # http://localhost:5173
```

Open **http://localhost:5173** — Vite proxies `/api` calls to the backend
automatically (configured in `client/vite.config.ts`), so there's no CORS
setup needed and cookies just work.

**Single-server production build:**

```bash
cd client && npm install && npm run build   # writes client/dist
cd ../server && npm install && npm start    # serves dist + the API on one port
```

Now just **http://localhost:4000** serves everything.

Default admin passcode (only used the very first time, to seed the
database): `tinker2026`. Change it from Admin → Settings after signing in —
you'll need the current passcode to do it.

## Known limits (same honest caveats as before)

- Likes/views aren't tied to visitor accounts, just rate-limited per IP.
- Single shared admin passcode, not per-organiser logins.
- `data/db.json` is one file — fine for a contest's worth of entries, not
  built for heavy concurrent write volume.
- `renderType: 'custom_image'` and `'svg_markup'` exist in `types.ts` but the
  AdminModal UI only ever creates `'canvas_procedural'` entries — same as
  in your original build. If you want an image-upload path for non-web
  languages (Python/Java/Rust screenshots), that's a small addition to the
  AdminModal form plus one new upload endpoint — happy to add it.
