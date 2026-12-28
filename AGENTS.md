# Agent instructions

## Project

This repository contains an Astro static website in `site/`. The design requirements are in `DESIGN.md`; public-content confidentiality rules are in `site/README.md`.

## Setup and validation

Run all project commands from `site/`:

```sh
npm ci
npm run build
npm run build:preview
npm run dev -- --host 0.0.0.0
```

Do not use `preview/` or `prototype/` as source directories. They are generated or reference copies.

## Change rules

- Follow existing Astro, component, data, and CSS patterns.
- Keep new public copy accurate and concise.
- Add every local image used by the site to `site/src/data/media.json` with its dimensions.
- Preserve accessible markup, reduced-motion behavior, redirects, and SEO metadata.
- Do not add confidential process steps, formulas, material-science details, or production-line details to the public site.
- Do not commit `node_modules/`, `.astro/`, `dist/`, `site.zip`, or `removed from site (confidential)/`.
- Run `npm run build` after substantive source or content changes.
