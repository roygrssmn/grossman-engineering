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

Wrangler's development HTTP/HTTPS settings do not enforce production HTTPS. Production enforcement remains a separate verification task. HSTS is deferred until that check is complete.

## Temporary dependency override

The `ws` override in `package.json` fixes [GHSA-37g9-w4hg-h9qr](https://github.com/advisories/GHSA-37g9-w4hg-h9qr).

To check whether it is still needed, remove it in a working branch and update the lockfile. Verify that the resolved `ws` versions are patched, then run a clean install, audit, lint, tests and preview check. Keep the override if the dependencies still need it. Avoid `npm audit fix --force`, which can downgrade the Cloudflare tools.
