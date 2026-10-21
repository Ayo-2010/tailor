# Washford Wears

The site for **Washford Wears** — The Tech Tailor, Lagos. Built with Nuxt 4 and
generated as a fully static site.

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
