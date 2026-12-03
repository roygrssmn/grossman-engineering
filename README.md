# Grossman Engineering

My portfolio at [grossman.engineering](https://grossman.engineering). React, Vite and Tailwind CSS, hosted on Cloudflare Workers. English and German, with light and dark modes.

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
| `npm run lint` | Check the code with ESLint |
| `npm test` | Build, then test page metadata, 404 pages and saved preferences |
| `npm run build` | Create the site in `dist/`, including metadata for each language and route |
| `npm run preview` | Build and serve through local Wrangler, usually on port 8787 |
| `npm run deploy` | Build and publish to Cloudflare Workers |

To also test HTTP routing and headers, leave dev and preview running in separate terminals:

```bash
DEV_URL=http://localhost:5173 PREVIEW_URL=http://localhost:8787 npm test
```

Adjust the URLs if either server uses a different port.

## Editing content

Update both languages when changing copy.

| Content | File |
| --- | --- |
| Introduction, current focus and experience figures | `src/HeroSection.jsx` |
| Case-study titles, summaries, roles, tags and links | `src/selected_impact/projects.js` |
| Case-study text | Paired `.md` and `.de.md` files in `src/selected_impact/` or `src/archived_impact/` |
| Course projects and repository links | `src/EngineeringProjectsSection.jsx` |
| Expertise | `src/areas_of_expertise/competencies.js` |
| Contact details and social links | `src/contactInfo.js` |
| Impressum and Privacy Policy | `src/LegalView.jsx` |
| Homepage section order | `src/MainView.jsx` |
| Page titles, descriptions and language URLs | `src/pageMetadata.js` |

Contact fields are shared, but display names and the profile links in `index.html` are separate. Keep its fallback metadata and JSON-LD consistent too.

On mobile, Selected Impact and Engineering Projects stack, and Expertise uses a manual carousel. Shared case-study cards are in `src/ProjectCard.jsx`; detail pages are in `src/ProjectView.jsx`.

## Adding a case study

1. Add English and German Markdown files and import them with `?raw` in `src/selected_impact/projects.js`.
2. Add an entry to `projectData`, following an existing example. Its key becomes the URL: `/en/project/my-project` and `/de/project/my-project`.
3. Add both URLs to `public/sitemap.xml` and update the expected page count in `scripts/pages.test.mjs`.
4. Run lint and tests. Check both languages in dev and preview, including a direct visit and refresh.

Use `archived: true` for an archive card, or `detailOnly: true` to leave a project out of Selected Impact. Both keep the detail page.

## Deployment notes

Deploy with `npm run deploy`. The build generates `dist/wrangler.json` for the built assets. Page metadata is generated during the build; React renders the content.

Security headers live in `public/_headers`. Check them in local preview after adding external scripts or assets. Wrangler's development HTTP/HTTPS settings do not enforce production HTTPS. That needs a separate check; HSTS is deferred until then.

The `ws` override in `package.json` fixes [GHSA-37g9-w4hg-h9qr](https://github.com/advisories/GHSA-37g9-w4hg-h9qr). To check whether it is still needed, remove it in a working branch and update the lockfile. Verify that the resolved `ws` versions are patched, then run a clean install, audit, lint, tests and preview check. Keep the override if the dependencies still need it. Avoid `npm audit fix --force`, which can downgrade the Cloudflare tools.
