# STATUS: Portfolio

Updated 2026-12-25. Branch `revamp` (from `master` b92ec47). **Committed as 71719b1 on `revamp`; not pushed, merged or deployed.**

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
- Demo files: `design/demo/index.html` (static mockup; can be deleted).

## Next up
1. Carl reviews it: `npm run dev`, then open http://localhost:5179/Portfolio/ (or `portfolio-prod` after `npm run build`).
2. On Carl's OK, merge `revamp` into `master` and push.
3. Deploy with `npm run deploy` (gh-pages), then check the live site.
4. Optional: the served CV (`public/Carl-Aragoncillo-Resume.pdf`) has no certificate links. The job-hunt sessions were told; replace the PDF once they render a new one.

## Notes
- Tailwind 4 has a `collapse` utility (visibility: collapse), so the accordion class is `expand`. Don't rename it back.
- The contact form was not test-sent (it would email Carl). Validation was tested.
- `.env` was committed in past history (EmailJS keys, public by design). Rotating is optional.
- `package-lock.backup.json` is an old tracked file that can be deleted.
