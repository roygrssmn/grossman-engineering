# Maintenance notes

## Routing and headers

The build generates localized page metadata, 404 fallbacks and `dist/wrangler.json`. React renders the page content. Deploy through `npm run deploy`, which uses the built assets.

For HTTP routing and header checks, leave `npm run dev` and `npm run preview` running in separate terminals, then run:

```bash
DEV_URL=http://localhost:5173 PREVIEW_URL=http://localhost:8787 npm test
```

Use the actual URLs printed by the servers. Without these variables, tests cover generated pages and saved preferences, but skip HTTP checks.

Security headers are in `public/_headers`. Check them in preview after adding external scripts or assets.

## Production HTTPS

On 16 December 2026, each route below returned one `301` redirect from HTTP to HTTPS followed by `200 OK`. The path and query string were preserved, and certificate validation passed. All four HTTPS responses included `Strict-Transport-Security: max-age=2592000` (30 days), CSP, `X-Content-Type-Options: nosniff` and `X-Frame-Options: DENY`.

Repeat this check after changes to the domain or Cloudflare settings.

```sh
(
  for route in / /en /de/privacy '/en/project/demo-logic?check=https'; do
    echo "Checking $route"
    curl -fsSL --max-redirs 1 -D - -o /dev/null "http://grossman.engineering$route" || exit 1
  done
)
```

Check the `Location` and final response headers. Local Wrangler settings do not verify production redirects or HSTS.

## Cloudflare dependencies

The Cloudflare Vite plugin 1.72.2 and Wrangler 4.171.0 with Miniflare 5.20261201.0-beta resolve `ws` 8.23.1 without an override. Earlier versions pinned releases affected by [GHSA-37g9-w4hg-h9qr](https://github.com/advisories/GHSA-37g9-w4hg-h9qr).

After updating these tools, run `npm ci`, `npm ls ws` and `npm audit`, then repeat the routing and header checks above.
