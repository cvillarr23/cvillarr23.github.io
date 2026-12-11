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

CI (`.github/workflows/ci.yml`) runs `npm ci`, `npm run check` and `npm run build` on pull requests and pushes to `main`.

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
