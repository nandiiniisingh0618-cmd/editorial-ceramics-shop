# Editorial Ceramics Shop

An editorial, single-page storefront for curated ceramic objects — hero reveal,
curated edit, artisan profiles, a shoppable collection, an in-situ "Living"
section, and a journal. Built as a Figma Make export.

## Stack

| | |
|---|---|
| Framework | React 19 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS v4 (via `@tailwindcss/vite`, no config file) |
| Language | TypeScript 5.7 (`noEmit` — Vite does the transform) |
| Formatter | [oxfmt](https://github.com/oxc-project/oxc) |
| Node | 22 (pinned in `.mise.toml`) |

## Getting started

```bash
npm install
npm run dev
```

The dev server listens on port **8443** by default with `strictPort: true`, so
that port must be free. Override it with `PORT`:

```bash
PORT=3000 npm run dev
```

### Other scripts

```bash
npm run build     # production build into dist/
npm run preview   # serve the built dist/ locally
npm run format    # oxfmt
```

`pnpm-lock.yaml` is the lockfile this project was exported with, so `pnpm
install` gives you the exact dependency versions. `npm install` works too and
resolves fresh.

## Project layout

```
index.html              Vite shell; its <!-- figma:* --> comments are filled at build time
src/main.tsx            React entry — mounts <App> into #root, imports index.css
src/App.tsx             Page composition and the shopping-bag counter
src/index.css           Tailwind import, @font-face rules, global base layer
src/components/
  Header.tsx            Sticky nav + bag count
  Intro.tsx             Opening curtain / reveal sequence
  Hero.tsx              Hero imagery
  Sections.tsx          CuratedEdit, Artisans, Collection, Journal, BrandFocus
  Living.tsx            Products shown in situ
  Rails.tsx             Fixed edge rules
  Footer.tsx
  motion.tsx            useSmoothScroll and scroll-reveal helpers
  Bracket.tsx, Icons.tsx, Monogram.tsx, SectionTitle.tsx, StoneWordmark.tsx
public/img/             Photography and texture assets (~4 MB)
.figma/make/            Figma Make tooling — not application source
vite.config.ts          React + Tailwind plugins, `@` → `src` alias, Figma Make plugins
```

The `@` alias maps to `src/`, so `@/components/Header` works alongside relative
imports.

## Notes

- **Static site.** The bag counter is local React state; there is no backend,
  cart persistence, or checkout. Adding one means wiring a real commerce API.
- **Not indexable yet.** `.figma/make/site.json` sets `robots.index: false`,
  which emits `robots.txt` with `Disallow: /` and a `noindex` meta tag. Flip it
  to `true` before you want search engines to crawl a deployment.
- **No Git LFS.** `.gitattributes` marks binaries as `binary` rather than
  routing them through LFS, so the repo clones correctly without `git-lfs`
  installed.
- **Deploying.** `npm run build` produces a fully static `dist/`. Set
  `FIGMA_PUBLIC_URL` if the site is served from a sub-path (GitHub Pages at
  `/<repo>/`, for example); otherwise `base` stays `/`.
