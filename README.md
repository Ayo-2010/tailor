# Washford Wears

The site for **Washford Wears** — The Tech Tailor, Lagos. Built with Nuxt 4 and
generated as a fully static site.

[![Washford Wears homepage](docs/preview.jpg)](https://ayo-2010.github.io/tailor/)

**Live:** https://ayo-2010.github.io/tailor/

> Front-end only. There is no shop, account or checkout — garments and prices are
> sample content and enquiries are not delivered anywhere.

## The problem

A bespoke tailor sells on fit and finish, but a client deciding whether to book
needs to see the work, understand the services and know how to start an order.
A social-media page shows the clothes but not the process or the price bands.

This site gives a small tailoring business a proper home: a look at past work, a
services and process overview, and a clear way to enquire — built as a fully
static site so it costs nothing to host and loads fast on a phone.

## Stack

Nuxt 4 (Vue 3) with server-side rendering and `nuxt generate` for a static build,
Fontsource for self-hosted fonts, and GitHub Actions for deployment to GitHub
Pages. The base-path handling for project Pages (`/tailor/`) is described below.

## What I'd do next

1. **Take enquiries somewhere.** Add a form endpoint or a direct WhatsApp/email
   handoff with a confirmation, so an interested client is never lost.
2. **Put products in a CMS.** The catalogue is static; the tailor should be able
   to add a garment and photos without a developer.
3. **Add real measurements and pricing guidance.** A short "how to order" and
   size/price band section would reduce back-and-forth messages.
4. **Optimise the gallery.** Full-resolution photos are the heaviest asset; add
   responsive sizes and lazy loading.
5. **Add analytics.** Knowing which garments get viewed would tell the tailor what
   to photograph and stock next.

---

## Development

```bash
npm install
npm run dev
```

Runs on `http://localhost:3000`.

## Build

```bash
npm run build    # SSR build
npm run generate # static site into .output/public
```

## Deployment — GitHub Pages

Every push to `main` runs `.github/workflows/deploy.yml`, which generates the
site and publishes `.output/public` to GitHub Pages.

- Live URL: **https://ayo-2010.github.io/tailor/**
- Pages must be set to **Source: GitHub Actions** in
  *Settings → Pages* (the workflow's `configure-pages` step handles this on
  first run when the repository is public).

### Base path

Project sites are served from a sub-path (`/tailor/`), so the workflow builds
with:

```bash
NUXT_APP_BASE_URL=/tailor/ npm run generate
```

That value drives `app.baseURL` (router links, `_nuxt` assets) and the
`asset()` helper in `app/utils/asset.ts`, which prefixes images and other
public files. Keep using `asset('/images/...')` for public images so they keep
working under the base path.

For a custom domain or a user site (`*.github.io` at the root), set
`NUXT_APP_BASE_URL=/`.

### Local check of the Pages build

```bash
# Windows PowerShell
$env:NUXT_APP_BASE_URL='/tailor/'; npm run generate
```

Then serve `.output/public` under a `/tailor/` prefix to test the same paths
GitHub Pages will use.
