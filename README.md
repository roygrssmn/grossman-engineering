# Grossman Engineering

Personal portfolio website for Roy Grossman at [grossman.engineering](https://grossman.engineering). Built with React 19, Vite, and Tailwind CSS v4. The site features a clean, responsive design, dark mode, English/German bilingual support, and a custom lightweight single-page routing system optimized for Cloudflare Workers.

## 🚀 How to Run

Ensure you have [Node.js](https://nodejs.org/) installed.

1. Clone the repository and navigate to the project directory.
2. Install the dependencies:
   ```bash
   npm ci
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5173` in your browser.

## 🛠 Useful Commands

- `npm run dev` - Starts the Vite development server with Hot-Module-Replacement (HMR).
- `npm run build` - Compiles and bundles the application for production into the `dist/` folder.
- `npm run preview` - Boots up a local static web server to serve the `dist/` folder (useful for testing the production build before deployment).
- `npm run lint` - Runs ESLint to check for code quality and formatting errors.

## 📁 Project Structure

```text
grossman-engineering/
├── public/                     # Static assets (favicon, robots.txt, sitemap.xml, _redirects)
├── src/
│   ├── selected_impact/           # Case study data and content
│   │   ├── projects.js        # Index file exporting all case studies
│   │   ├── demo-radar.md             # Individual case study content
│   │   └── ...
│   ├── areas_of_expertise/     # Core competencies data
│   │   └── competencies.js    # Translations and content for the Expertise section
│   ├── App.jsx                 # Main application orchestrator & router
│   ├── MainView.jsx            # Homepage view component
│   ├── ProjectView.jsx         # Case study detail view component
│   ├── contactInfo.js         # Global configuration for personal info & links
│   └── ...                     # Other React components (Footer, Modals, Navigation)
├── index.html                  # HTML entry point with SEO meta tags
├── package.json                # Project scripts and dependencies
└── src/index.css               # Tailwind CSS entry point and custom styles
```

## 📝 Where to Edit

To quickly update the content of your site without digging through complex UI code, modify these central files:

* **Personal Info & Social Links:** Edit `src/contactInfo.js`. This will automatically update your email, address, GitHub, and LinkedIn links everywhere across the site (including the Impressum and Privacy Policy).
* **Core Competencies:** Edit `src/areas_of_expertise/competencies.js` to update the titles and descriptions (both EN and DE) of your main skills.
* **Engineering Projects:** Edit `src/EngineeringProjectsSection.jsx` for the English/German course-project summaries, technology tags and repository links. King County and the NYC taxi pipeline share the same card layout after Selected Impact, without changing its project carousel.
* **Translations:** Most static text translations (like headings and buttons) are handled inline using ternary operators (e.g., `language === 'en' ? 'English' : 'German'`) inside components like `MainView.jsx`, `Footer.jsx`, and `Modals.jsx`.

## Adding a case study

1. Add English and German Markdown files under `src/selected_impact/`, for example `my-project.md` and `my-project.de.md`.
2. Import both with Vite's `?raw` suffix in `src/selected_impact/projects.js`.
3. Add a keyed entry to `projectData`, following an existing bilingual entry. Supply `title`, `role`, `summary`, `tags`, `links`, and `content: { en: englishMarkdown, de: germanMarkdown }`.
4. Check `/en/project/my-project` and `/de/project/my-project`. Set `archived: true` for archive-only work, or `detailOnly: true` to omit a detail page from the selected-work cards.
5. Update `public/sitemap.xml` with both language URLs. Run `npm run lint` and `npm run build`.

## Deployment and security

`npm run preview` builds the site and starts local Wrangler. `npm run deploy` builds and deploys to Cloudflare Workers; deployment is a separate publishing action.

The Vite plugin generates `dist/wrangler.json` and changes the asset directory to the built output. Deploy through the package script rather than serving the source `public/` directory directly.

`public/_headers` defines the static asset security policy, including a CSP that permits Cloudflare Web Analytics. Verify the policy through local Wrangler before deploying, particularly after adding external assets or scripts.

Wrangler's generated `dev.local_protocol` and `dev.upstream_protocol` affect development only. These repositories do not declare zone-level HTTPS redirects or TLS policy. Production HTTPS enforcement must be verified separately; do not change development protocols to address it. HSTS is intentionally deferred until the production HTTPS policy is verified.

### Temporary dependency override

`package.json` overrides transitive `ws` versions to `^8.23.1` to address
[GHSA-37g9-w4hg-h9qr](https://github.com/advisories/GHSA-37g9-w4hg-h9qr).
The current Cloudflare Vite plugin and Miniflare pin older versions of the same
major release. Remove this override once their dependency declarations resolve
to patched versions without it, then repeat a clean install, audit, lint, build,
and local Wrangler preview check. Do not use `npm audit fix --force` to downgrade
the Cloudflare tools.
