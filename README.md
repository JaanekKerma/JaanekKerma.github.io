# Jaanek Kerma — Developer Portfolio

A static, responsive portfolio built with [Astro](https://astro.build/) and hosted on GitHub Pages.

**Development preview:** https://jaanekkerma.github.io/preview/

## Local development

Use Node.js 24:

```bash
npm install
npm run dev
npm run build
npm run preview
```

Preview build validation:

```bash
ASTRO_PREVIEW=true npm run build
node scripts/check-preview.mjs
```

## Branches

- `develop`: Active development, automated build checks and Pages preview at `/preview/`.
- `main`: Production source, unchanged until release approval.

## Structure

- `src/data/projects.ts` — Typed project content and public play/download URLs.
- `src/components/` — Project visuals and cards.
- `src/pages/` — Homepage, project index, and generated detail pages.
- `src/layouts/` — Shared metadata, navigation, and footer.
- `src/styles/` — Site-wide style system.
- `public/media/` — Locally hosted screenshots and animation assets.
- `scripts/check-preview.mjs` — Verifies routes, subpath assets and approved external destinations.

## Public-link policy

Link to source repositories only when GitHub confirms they are public. Never expose private repositories or private employer work. Public itch.io play/download pages may be linked without sharing source code.

## Before launch

Complete approved CV and background details, optimize large animations, verify mobile presentation and accessibility, and merge an approved release to `main`.

## Languages

English remains the default at `/`, `/projects/` and `/contact/`. Swedish and Russian use `/sv/` and `/ru/` with equivalent general-page routes. The header language selector uses real links, preserves the current section anchor when JavaScript is available, and works without JavaScript. General-page navigation stays in the selected locale; project detail articles are intentionally English-only. Session storage preserves the general-page language when returning from a detail article. No automatic translation or browser-language redirects are used.

Shared templates live in `src/views/`; translation catalogs, paths, summaries and pluralization live in `src/i18n/`. `npm run build` validates the nine general-page routes, locale links, form endpoints, gallery content, and original English detail routes. The same check works with the preview base path.
