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

Public requests checked on December 2026:

- HTTP returned `200 OK`, without an HTTPS redirect, for `/`, `/en`, `/de/privacy` and `/en/project/demo-logic?check=https`.
- The HTTPS versions returned `200 OK` and passed certificate validation.
- CSP, `X-Content-Type-Options` and `X-Frame-Options` were present. HSTS was absent.

HTTPS is available but is not enforced on the tested routes. Configure an HTTP-to-HTTPS edge redirect for `grossman.engineering`; Cloudflare documents [Always Use HTTPS](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/) for this purpose. No Cloudflare account settings were inspected or changed during this check.

After configuring the redirect, repeat the requests. HTTP should redirect to HTTPS, preserving the path and query string, and the final HTTPS response should load without a loop. Wrangler's development HTTP/HTTPS settings do not enforce production HTTPS. HSTS remains deferred until the redirect is verified.

## Temporary dependency override

The `ws` override in `package.json` fixes [GHSA-37g9-w4hg-h9qr](https://github.com/advisories/GHSA-37g9-w4hg-h9qr).

To check whether it is still needed, remove it in a working branch and update the lockfile. Verify that the resolved `ws` versions are patched, then run a clean install, audit, lint, tests and preview check. Keep the override if the dependencies still need it. Avoid `npm audit fix --force`, which can downgrade the Cloudflare tools.
