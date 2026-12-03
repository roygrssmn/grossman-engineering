# Grossman Engineering

My engineering portfolio at [grossman.engineering](https://grossman.engineering), covering team leadership, software delivery and hands-on projects.

Built with React, Vite and Tailwind CSS, hosted on Cloudflare Workers. English and German, with light and dark modes.

## Run locally

Use Node.js 24.

```bash
npm ci
npm run dev
```

Open the URL Vite prints, usually `http://localhost:5173`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run lint` | Check the code |
| `npm test` | Build and run tests |
| `npm run build` | Create the site in `dist/` |
| `npm run preview` | Build and check locally with Wrangler |
| `npm run deploy` | Build and publish to Cloudflare Workers |

## Content

Keep English and German copy in sync. Case studies use paired Markdown files, registered in `src/selected_impact/projects.js`. When adding one, update both language URLs in `public/sitemap.xml` and the expected page count in `scripts/pages.test.mjs`.

See [maintenance notes](MAINTENANCE.md) for routing checks, security headers and the dependency override.
