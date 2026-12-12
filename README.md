# conorvillarreal.com

Source for my personal portfolio site, published at [conorvillarreal.com](https://conorvillarreal.com).

The site is a static [Astro](https://astro.build) build (TypeScript, strict) hosted on Cloudflare Pages.

## Routes

- `/` home
- `/projects/fantasy` case study
- `/about`

Site-wide links (GitHub, demo, docs) live in `src/config.ts`.

## Local development

The Node version is pinned in `.nvmrc`.

```sh
nvm use
npm ci
npm run dev      # dev server
npm run check    # astro check (types)
npm run build    # static output to dist/
npm run preview  # serve dist/
```

CI (`.github/workflows/ci.yml`) runs `npm ci`, `npm run check` and `npm run build` on pull requests and pushes to `main`, then a link check (`lychee.toml`): internal links and assets are checked offline against `dist/`, external links over the network with retries. `https://conorvillarreal.com` itself is excluded until the domain is live.

## Launch and deploy

Cloudflare Pages: build command `npm run build`, output directory `dist`, Node version from `.nvmrc`. The domain is attached in the Cloudflare dashboard.

`public/` holds `robots.txt`, the favicons and the social image (`og.png`). Regenerate the images with `node scripts/make-assets.mjs`. The sitemap comes from `@astrojs/sitemap` at build time.

`scripts/gh-pages-redirect/` holds the pages for the `gh-pages` branch, which send `cvillarr23.github.io` visitors to `https://conorvillarreal.com`. Publish them only once the new domain serves over HTTPS: put those three files (including `.nojekyll`) at the root of `gh-pages`, replacing the old site.

## Project-management stats

The fantasy case study shows issue and PR stats for the five `fantasy-*` repos. The data is a committed snapshot, `src/data/pm-stats.json`, and the charts are static SVG rendered at build time by `src/components/pm/ProjectManagement.astro`.

Refreshing the snapshot is a manual step:

```sh
npm run pm-stats   # uses GITHUB_TOKEN if set, otherwise `gh auth token`
```

Then review the diff and commit the JSON. The script reads public data only and stores counts, dates and epic titles; the token is never written to disk.

## Hosting

Cloudflare Pages with Git integration; there is no deploy workflow in this repo. Project settings:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | the version in `.nvmrc` (Pages reads it; or set `NODE_VERSION`) |

## License

[MIT](LICENSE)
