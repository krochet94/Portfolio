# Status — Portfolio   (updated 2026-12-29)

**Live:** https://krochet94.github.io/Portfolio/ (bundle `index-BvL4W5g4.js`, deployed 2026-12-25 with even cards). Branch `revamp`; origin `master` = `revamp`, all pushed.

## Done recently
- **Even project cards (cb581d2, live):** 4 projects in a 2 × 2 grid (`.projects-grid` in `src/style.css`), equal-height rows, tags/buttons/demo box in a bottom `.pfoot` wrapper (`src/components/Sections.tsx`). Venzync text trimmed. Checked at 1280/1024/768/375: no overflow, footers aligned.
- **Demo logins (live):** `DemoLogin` block (`src/components/DemoLogin.tsx`), driven by optional `Project.demo` in `src/content.ts`.
  - PhoneAlone (card rewritten 2026-12-29, committed, NOT deployed): shopper `demo@phonealone.test` + read-only admin `demo-admin@phonealone.test`, both `demo12345`. Guards in the PhoneAlone repo: shopper profile/password locked, reviews private; demo admin writes refused in the API; hourly reset; checkout stops before payment. New tagline, 5 highlights (360°, compare/quiz/wishlist, admin panel, read-only admin, cost guards), stack without TypeScript/Stripe (PhoneAlone is JS, Stripe not live).
  - Venzync: `demo.owner` / `demo-owner`, `demo.manager` / `demo-manager`. Sandboxed: data stays in each visitor's browser.
- **Venzync card (live):** 2nd in Projects, Live demo https://venzync-demo.web.app. Desk object `hot_venzync` (pill bottle + blister) in `design/blender/desk.py`; `desk.glb`, poster and all covers re-rendered, plus `cover-venzync.webp`.
- **CoreLIS card:** 2 extra highlights; "Code is private · live demo on request" links to #contact (`demoOnRequest: true`).
- **Build guard:** `scripts/check-public.mjs` runs after every `npm run build`. It fails on linkedin.com, vitura/canview, or any admin/owner/qa-test email in `dist/`, except the `allow` set (only `demo-admin@phonealone.test`, verified read-only server-side; add one only after reading its guard).
- Plans: `docs/plans/corelis-and-demo-logins.md`, `docs/plans/cards-and-corelis-demo.md` (both approved).

## In progress
- **CoreLIS public demo**, built in its own session "CoreLIS public browser-only demo" (local_b78cd64a-…) in `C:\Dev\Projects\corelis-demo`.
  - Browser-only copy of corelis-v3 `ui-revamp`, hosted on Cloudflare Pages at `https://corelis-demo.pages.dev`.
  - Its plan (4 phases, ~3–3.5 h) is **waiting for Carl's OK** in that session.

## Next up
0. Deploy the PhoneAlone card update (on Carl's OK): push + `npm run deploy`, check live bundle shows `demo-admin@phonealone.test`.
1. When the CoreLIS demo is live, update the CoreLIS entry in `src/content.ts`:
   - `links: [{ label: "Live demo", url: "https://corelis-demo.pages.dev" }]` (this makes the badge Live)
   - remove `demoOnRequest`
   - add `demo` with 4 accounts: `demo.owner`/`demo-owner`, `demo.front`/`demo-front`, `demo.medtech`/`demo-medtech`, `demo.patho`/`demo-patho`
   - note: "Made-up lab data that stays in your browser. Press Reset demo to start over."
   - Use the exact values the corelis-demo session reports. Add a row to the table in `docs/plans/corelis-and-demo-logins.md`. Build, check layout, commit, deploy on Carl's OK.
2. Optional, needs Carl's OK: scrub the old JSON from project_config git history (force-push).

## Blockers / waiting on owner
- OK for the corelis-demo plan (answer in that session).

## Decisions to remember
- Deploy: push `revamp` + `revamp:master`, then `npm run deploy` (gh-pages; predeploy builds + guard); confirm live bundle name = `dist/assets/index-*.js`.
- Demo logins: only dedicated least-privilege accounts with a lock + reset. An owner/admin account only when the whole demo is a throwaway sandbox (Venzync, CoreLIS demo). Never real passwords or data. GitHub Pages and git history are public forever.
- Quiet wording: no employer names besides Candor Medical, no user counts, no real store/client names (no "Venuz", "Papot"), no AI-building claims. Only claims the code shows. Carl skipped "running in a real pharmacy".
- Desk hotspots: `hot_<id>` empties in `desk.py` map through `deskHotspots` in `content.ts`. Rebuild with `"/c/Program Files/Blender Foundation/Blender 5.3/blender.exe" -b --factory-startup --python design/blender/desk.py`.
- Tailwind 4 has a `collapse` utility, so the accordion class is `expand`. Don't rename it.
- Dev preview: `.claude/launch.json` → `portfolio-dev` (5179), `portfolio-prod` (5180). Dev-only console errors (HMR WebSocket, unmount warning) are known and harmless.
- 1medph files in project_config stay (1medph-public-web fetches them). The contact form was never test-sent. `.env` with EmailJS keys is in old history (public by design).
- Commits: krochet94 noreply identity, no AI attribution. Push only with Carl's OK.
