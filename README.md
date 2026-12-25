# Portfolio

Source for my portfolio site, built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321, reloads on save
npm run build    # static output in dist/
npm run preview  # serve dist/ locally
```

Requires Node 22.23.4 or newer.

### With Docker

No local Node needed, only Docker.

```sh
docker compose up                              # dev server at http://localhost:4321, reloads on save
docker compose --profile site up --build site  # the built site as deployed, at http://localhost:8080
docker compose down                            # stop
```

After changing `package.json`, rebuild the dev image with `docker compose up --build`.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/data/site.ts` | All the text: profile, case studies, teaching, stack. Edit this to change content. |
| `src/pages/index.astro` | The page layout. |
| `src/components/` | `CaseStudy`, `Flow` (the generic platform diagram) and `ItemGrid`. |
| `src/pages/career.astro` | The /career page: 12 years as a git history, driven by scroll. Text and dates are in `src/data/career.ts`, drawing in `src/scripts/career.ts`. |
| `IDEAS.md` | What could come next, and what was decided against. |
| `src/layouts/Base.astro` | `<head>`, fonts, favicon and link-preview tags. |
| `src/scripts/motion.ts` | Scroll motion: reading progress, current section, the traced change path, case reveal and number count-up. Does nothing with reduced motion. |
| `src/components/FactViz.astro` | The small drawings under headline numbers, set per fact with `viz` in `site.ts`. |
| `src/styles/global.css` | Design tokens (light and dark) and all styles. |
| `public/` | Files served as-is, such as `favicon.svg`. |
| `astro.config.mjs` | The site URL. Change `site` if the address changes. |

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it.
In the repo go to Settings → Pages and set **Source** to **GitHub Actions** (one time).

## Content rules

The case studies describe patterns and decisions only. No internal system names, no company code, and no exact spend figures.
