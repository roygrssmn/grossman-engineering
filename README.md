# Grossman Engineering

My engineering portfolio at [grossman.engineering](https://grossman.engineering). It accompanies my CV with case studies about team leadership, quality engineering and the software I build.

## Features & Technical Highlights

- **Tech Stack:** React, Vite and Tailwind CSS, hosted on Cloudflare Workers.
- **Case Studies:** Leadership work and hands-on projects, with diagrams and links to the code where available.
- **Languages & Themes:** English and German, with light and dark modes. Language and theme preferences are saved in the browser.
- **Accessibility:** Keyboard focus indicators, a skip-to-content link and reduced-motion support.
- **Design:** Serif headings, a blue accent on hover and keyboard focus, and stacked cards on mobile.

## Installation & Setup

Use Node.js 24 and npm.

```bash
npm ci
npm run dev
```

Open the local URL printed in the terminal.

| Command | What it does |
| --- | --- |
| `npm run lint` | Check the code |
| `npm test` | Build and run tests |
| `npm run build` | Create the site in `dist/` |
| `npm run preview` | Build and preview locally with Wrangler |

## Editing the Site

- **Homepage:** `src/HeroSection.jsx` and the section components in `src/`.
- **Case studies:** Paired English and German Markdown files in `src/selected_impact/` and `src/archived_impact/`, registered in `src/selected_impact/projects.js`.
- **Expertise:** `src/areas_of_expertise/competencies.js`.
- **Contact email:** `src/contactInfo.js`.

Keep both languages in sync. When adding a case study, update both language URLs in `public/sitemap.xml` and the expected page count in `scripts/pages.test.mjs`.

## Deployment

To build and publish to Cloudflare Workers:

```bash
npm run deploy
```

See [maintenance notes](MAINTENANCE.md) for routing checks, security headers and the dependency override.
