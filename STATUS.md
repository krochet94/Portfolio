# STATUS: Portfolio

Updated 2026-12-25. **Live:** https://krochet94.github.io/Portfolio/ (deployed 2026-12-25 with Venzync + demo logins, bundle index-C19DdZAz.js). `master` = `revamp` = origin.

## Done: v2 rebuild, old Krochet theme + new content (Carl approved demo v2 on 2026-12-25)
- Old look is back: Raleway, the steel-blue → navy gradient (#608ea3 → #042f48), #09415a cards with a white border, the "Krochet" logo in the navbar. The navbar is clear at the top and turns into a teal gradient with a white glow once you scroll.
- The hero has the wave greeting and a typewriter. The "AI-Enabled" line is gone because of the no-AI-claims rule.
- Moving background: `src/components/Particles.tsx` is a small canvas with no library.
  - the old white linked net, plus cursor links and repulse
  - mint, sand and ice tints; a click adds a dot
  - pauses when the tab is hidden
- One page: Hero → About → Experience → Projects → Skills → Contact.
  - section kickers ("01 · About"), reveal on scroll, progress bar, back to top in the footer
  - Hero: stats strip and quiet links (Résumé, GitHub, Copy email). The old CTA buttons and the desk hint text are removed.
  - About: facts column. Experience: timeline accordion plus an education card.
  - Projects: Live / Private badges and a highlights toggle; stack tags filter Skills.
  - Skills: search, area filter and grouped cards.
- Certificates are linked cards (freeCodeCamp URLs from Carl's CV, dates from site-profiles.md). All of this lives in `src/content.ts`.
- Blender: `design/blender/desk.py` palette is now navy (desk #09415a, mat #021f30, world #042f48). The poster renders with a transparent background. `desk.glb`, `desk-poster.webp`, `cover-corelis.webp` and `cover-teachsmart.webp` were rebuilt. The PhoneAlone cover is unchanged.
- Kept from v1:
  - 3D hotspots that scroll to sections
  - lazy three.js; first-load JS is 74.7 kB gzip
  - EmailJS form with validation and honeypot
  - copy email
  - `.env.example`
- Checked:
  - `npm run build` passes and the prod preview has no console errors
  - desktop 1024 and mobile 375, no horizontal overflow
  - hotspots, tags → Skills, filters, accordion, highlights, form errors, cert links, mobile menu
- Cleanup 2026-12-25: `design/demo/` and `package-lock.backup.json` deleted; build still passes.
- Served CV replaced 2026-12-25 with the quiet CV from job-hunt `output/quiet/` (has the 3 freeCodeCamp certificate links).

- `project_config` cleanup 2026-12-25 (pushed, 0d2acd7): old `portfolio-content.json` and `images/portfolio_*` deleted. The 1medph files stay because 1medph-public-web fetches them, so don't make that repo private. Carl replaced the Drive CV file (id `1l1CkRoQ…`) with the new CV.

- CoreLIS card + demo-login groundwork 2026-12-25 (plan `docs/plans/corelis-and-demo-logins.md`, Carl OK'd minus PhoneAlone): 2 new CoreLIS highlights, "live demo on request" → Contact; `DemoLogin` block (`src/components/DemoLogin.tsx`, driven by `Project.demo` in content.ts, no entries yet); `scripts/check-public.mjs` runs after every build and fails on linkedin.com, vitura/canview, or admin/owner/qa-test emails. Not pushed or deployed.

- Venzync card 2026-12-25: second in Projects, live demo https://venzync-demo.web.app with both demo sign-ins (sandboxed, data stays in the visitor's browser). New desk object `hot_venzync` (pill bottle + blister pack, Venzync lavender) in `desk.py`; `desk.glb`, poster and all covers re-rendered (+`cover-venzync.webp`). Real store names never appear. Not pushed or deployed.

- Even project cards 2026-12-25 (plan `docs/plans/cards-and-corelis-demo.md` Part 1): 2 x 2 grid (`.projects-grid`), equal-height rows, tags/buttons/demo box in a bottom `.pfoot`; Venzync text trimmed. Checked 1280/1024/768/375. CoreLIS browser-only demo is being built in its own session (`C:\Dev\Projects\corelis-demo`, Cloudflare Pages); then the CoreLIS card gets Live + 4 demo logins.

## Next up
1. Done 2026-12-25: PhoneAlone demo login added (`demo@phonealone.test`, guards live in PhoneAlone: locked profile/password, private reviews, hourly reset, checkout off).
2. CoreLIS public login: only after the 5 prerequisites in the plan (B4). Until then none.
3. Done 2026-12-25: pushed and deployed.
4. Optional, needs Carl's OK: scrub the old JSON from project_config git history (force-push).

## Notes
- History rewritten 2026-12-25: the Co-Authored-By Claude lines were removed from the last 5 commits and force-pushed. Commits use krochet94 only, with no attribution lines.
- Tailwind 4 has a `collapse` utility (visibility: collapse), so the accordion class is `expand`. Don't rename it back.
- The contact form was not test-sent (it would email Carl). Validation was tested.
- `.env` was committed in past history (EmailJS keys, public by design). Rotating is optional.
