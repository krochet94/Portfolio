# Portfolio: Carl Aragoncillo

One-page portfolio with an interactive 3D desk built in Blender. Live at https://krochet94.github.io/Portfolio/ (GitHub Pages).

## Stack
- React 19, TypeScript, Vite 6, Tailwind CSS 4
- three.js through @react-three/fiber and drei (the 3D desk, lazy-loaded)
- Blender 5.3 (scene, project covers, poster)
- EmailJS (contact form)

## Layout
- `src/content.ts`: **all copy** (about, experience, projects, skills). Source of truth is the job-hunt master profile; keep the quiet wording (Candor Medical only).
- `src/App.tsx`: nav, sections, footer. One page with hash anchors, no router.
- `src/components/`: `Hero` + `DeskScene` (3D), `Sections` (About, Experience, Projects, Skills), `Contact`.
- `design/blender/desk.py`: builds the desk and writes `public/models/desk.glb`, `public/img/desk-poster.webp` and `public/img/cover-*.webp`. Clickable objects are nodes named `hot_<id>`, mapped in `deskHotspots` in `src/content.ts`.
- `public/Carl-Aragoncillo-Resume.pdf`: the CV the site links to.

## Commands
```
npm install
npm run dev        # http://localhost:5173/Portfolio/
npm run build      # type-check + build to dist/
npm run preview    # serve the build
npm run deploy     # build and push dist/ to the gh-pages branch
"C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" -b --factory-startup --python design/blender/desk.py
```

## Env
Copy `.env.example` to `.env` and fill in the EmailJS keys. Without them the form falls back to opening an email.
