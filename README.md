# Satyam Kumar — Portfolio

A modern, recruiter-friendly personal portfolio built with **React + Vite**, **Tailwind CSS**, and **Framer Motion**, with **Lucide React** icons. Supports dark/light mode, is fully responsive, and is structured for fast loading and easy editing.

## Design concept

The page's signature element is a continuous vertical **process line** running down the page — styled after a P&ID (piping & instrumentation diagram) — with small glowing markers pulsing along it like material moving through a pipeline. It physically connects every section (Hero → About → ... → Contact), visually reinforcing the idea of one engineering mindset carried from process plants into data pipelines. Section eyebrows are labeled like instrument tags (`NODE 01 — ABOUT`, etc.) for the same reason.

Palette: deep ink-navy (`#0B1220`) with a signal-teal accent (`#1FB8A6`) and a gauge-amber highlight (`#F2A33C`), echoing a control-room instrument panel. Typography pairs **Space Grotesk** (display), **Inter** (body), and **JetBrains Mono** (data tags / labels).

## 1. Run it locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## 2. Add your resume

Drop your resume PDF at:

```
public/resume.pdf
```

The **Download Resume** buttons in the Navbar, Hero, and Contact section all link to `/resume.pdf` automatically — no code changes needed.

## 3. Edit your content

Everything you'd want to change lives in **one file**:

```
src/data/portfolioData.js
```

This includes your name, tagline, bio, skills, the ONGC experience block, all 4 projects, education, achievements, and contact links. Components only render this data, so editing copy never requires touching JSX.

A few project entries currently point to your GitHub **profile** instead of the project's own repo (marked with `// TODO` comments) — replace those with the actual repo URLs when you have them.

## 4. Build for production

```bash
npm run build
```

Output goes to `dist/` — a static bundle you can deploy anywhere (Vercel, Netlify, GitHub Pages, Cloudflare Pages).

```bash
npm run preview   # sanity-check the production build locally
```

### Deploying to Vercel / Netlify
Both auto-detect Vite. Build command: `npm run build`. Output directory: `dist`.

### Deploying to GitHub Pages
Set `base: '/your-repo-name/'` in `vite.config.js`, then build and push the `dist/` folder (e.g. via the `gh-pages` package or a GitHub Action).

## 5. SEO

`index.html` includes title/description/keywords meta tags, Open Graph + Twitter card tags, a canonical URL, and JSON-LD structured data (`@type: Person`). Update the placeholder URL `https://satyamkumar.dev/` to your real deployed domain once you have one, and add a matching `public/og-image.png` (1200×630) for link previews.

## Folder structure

```
satyam-portfolio/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── public/
│   ├── favicon.svg
│   └── resume.pdf        ← add this yourself
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── portfolioData.js   ← all editable content
    ├── context/
    │   └── ThemeContext.jsx   ← dark/light mode (persists to localStorage)
    ├── hooks/
    │   └── useActiveSection.js ← scrollspy for nav highlighting
    └── components/
        ├── Navbar.jsx
        ├── ThemeToggle.jsx
        ├── ProcessRail.jsx     ← the signature vertical "pipeline" graphic
        ├── SectionHeader.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Experience.jsx
        ├── Projects.jsx
        ├── Education.jsx
        ├── Achievements.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

## Notes on performance

- No layout-shifting hero images — the hero is pure type + CSS, so first paint is fast.
- Fonts are loaded via `<link rel="preconnect">` + `display=swap` to avoid blocking render.
- All scroll animations use `whileInView` with `once: true`, so they cost nothing after first reveal.
- `prefers-reduced-motion` is respected globally (see `src/index.css`).
