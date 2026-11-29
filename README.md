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

## Deployment

### Vercel (primary)

Import the repo at vercel.com — `vercel.json` already pins everything, so the
defaults need no adjusting:

| Setting | Value |
|---|---|
| Framework | Vite |
| Install | `pnpm install --frozen-lockfile` |
| Build | `pnpm run build` |
| Output | `dist` |

**Do not set `FIGMA_PUBLIC_URL` in the Vercel project.** `vite.config.ts` turns
that variable into Vite's `base`; leaving it unset keeps `base` at `/`, which
is what a root-served Vercel deployment needs. Setting it would prefix every
asset URL and break the site.

The repo uses **pnpm**, and `package.json` pins `packageManager` to
`pnpm@10.34.3` so the install is deterministic. Do not commit a
`package-lock.json` — two lockfiles make Vercel's package-manager detection
ambiguous. `.gitignore` blocks it.

Content-hashed files under `/assets/` are served with a one-year immutable
`Cache-Control`; `index.html` and everything in `public/` keep Vercel's
defaults so updates appear immediately.

### GitHub Pages (also configured)

`.github/workflows/deploy.yml` publishes to Pages on every push to `main`. It
is independent of Vercel and can be deleted if Vercel is the only target —
note that running both leaves two indexable copies of the site.

### Paths and the deployment base

Vercel serves from the domain root, but a Pages project site serves from
`/<repo>/`, so asset URLs must not assume either. `src/asset.ts` handles this.

Vite rewrites asset references it can see — HTML attributes, CSS `url()`,
imported modules — but **not root-absolute paths written as plain strings in
JavaScript**:

```ts
import { asset } from '../asset'

<img src={asset('img/hero-1.jpg')} />   // correct everywhere
<img src="/img/hero-1.jpg" />           // breaks on any sub-path deploy
```

Anything under `public/` referenced from a `.ts`/`.tsx` file must go through
`asset()`, with no leading slash.

## Notes

- **Static site.** The bag counter is local React state; there is no backend,
  cart persistence, or checkout. Adding one means wiring a real commerce API.
- **No Git LFS.** `.gitattributes` marks binaries as `binary` rather than
  routing them through LFS, so the repo clones correctly without `git-lfs`
  installed.
- **Indexable.** `.figma/make/site.json` sets `robots.index: true`. Set it back
  to `false` to emit `robots.txt` with `Disallow: /` and a `noindex` meta tag.
