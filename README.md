# Karthikeyan Selvaraj — Portfolio

Personal portfolio built with **Svelte 5** + **Tailwind CSS v4** (via Vite). Single-page, dark
"engineering console" theme — projects and experience are presented as registry/log entries,
mirroring the actual AI Registry platform this portfolio's owner built at work.

## Stack

- [Svelte 5](https://svelte.dev) (runes) + [Vite](https://vitejs.dev)
- [Tailwind CSS v4](https://tailwindcss.com) (CSS-first config, no `tailwind.config.js` needed)
- TypeScript
- Fonts: Space Grotesk (display), Inter (body), JetBrains Mono (data/labels) — loaded from Google Fonts

## Project structure

```
src/
  lib/
    data.ts               # ALL content lives here — profile, skills, experience, projects, education, certs
    actions/reveal.ts      # scroll-reveal Svelte action (IntersectionObserver based)
    components/
      Nav.svelte
      Hero.svelte
      About.svelte
      Skills.svelte
      Experience.svelte
      Projects.svelte
      EducationCerts.svelte
      Contact.svelte
  App.svelte
  app.css                 # design tokens (colors, fonts) via Tailwind's @theme
```

## Editing content

Everything you'd want to update — name, summary, skills, jobs, projects, education, certifications,
contact links — lives in **`src/lib/data.ts`**. You shouldn't need to touch the component files for
routine updates (new job, new project, updated cert). Just edit the arrays/objects in that file.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build

```bash
npm run build       # outputs to dist/
npm run preview     # preview the production build locally
```

## Push to GitHub

```bash
git init                              # skip if already a repo
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/karthik-selvraj/portfolio.git
git push -u origin main
```

(Create the empty `portfolio` repo on GitHub first, under your account, then run the above.)

## Deploy to Vercel

**Option A — Vercel dashboard (no CLI needed)**
1. Push this repo to GitHub (see above).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Vite — leave the defaults (Build Command: `npm run build`, Output
   Directory: `dist`) and click **Deploy**.
4. Every push to `main` will auto-redeploy.

**Option B — Vercel CLI**
```bash
npm i -g vercel
vercel            # first run links/creates the project, deploys a preview
vercel --prod     # deploy to your production URL
```

No environment variables or backend are required — this is a fully static site.

## Notes

- Respects `prefers-reduced-motion` (scroll-reveal and smooth-scroll are disabled automatically).
- No images/fonts are self-hosted; Google Fonts are loaded via `<link>` tags in `index.html`.
- Update the resume/CV link in `Hero.svelte` or `Contact.svelte` if you want a "Download Resume"
  button pointing at a hosted PDF/DOCX.
