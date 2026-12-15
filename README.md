# Edem Guimarães · Portfolio (front-end)

Home page built from scratch from the Figma file "Portfolio 2.0".

## Stack
- React 18 + TypeScript + Vite
- [Motion](https://motion.dev) for animation (scroll, springs, layout, presence)
- [Lenis](https://lenis.darkroom.engineering) for smooth scrolling
- Plain CSS with design tokens (`src/styles/global.css`)

## Run
```bash
npm install
npm run dev            # local dev server
npm run build          # static build in dist/ (Vercel, Netlify, any host)
npm run build:preview  # single self-contained HTML in dist-preview/
```

## Deploy
Every push to `main` builds and publishes the site to GitHub Pages
(`.github/workflows/deploy.yml`) at https://edemguima.github.io.

Confidential cases: their plain text lives only in `private/` (git-ignored) and the password in
`.env.local` (git-ignored). A local `npm run build` encrypts them into `locked-cases.enc.json`,
which is committed and is all that CI and the public site ever see. After changing a confidential
case, run `npm run build` locally and commit `locked-cases.enc.json`.

## Content (ready for the CMS)
All text, images and links live in `src/content/` (`home.en.ts`, `home.pt.ts`), typed by
`src/content/types.ts`. Components never hardcode copy. When the CMS arrives, only
`getHomeContent()` in `src/content/index.ts` changes to fetch the same shapes.

## Motion inventory
Loader that draws the logo · header hides on scroll down · scroll ruler · word-by-word headline
· pen-tool circle whose bezier handle follows the pointer · selection box around the intro
· name hover shows portrait · "Working at" hover deals resume cards · animated tool bar
· like button with heart burst · sticky stacked cases with parallax and side dots
· "Don't stop me now" badge that spins faster with scroll speed
· experience timeline · resume button as a vector selection · interests cursor badge
· skills marquee that follows scroll direction · e-mail click-to-copy · censored word scramble
· memoji that tilts toward the pointer · custom cursor · reduced-motion support.

## Notes
- Case covers for Climbe and Vivitech are low-resolution crops from
  the Figma screenshot (placeholders until the CMS supplies the real images).
- Social URLs in `src/content/shared.ts` are placeholders.
