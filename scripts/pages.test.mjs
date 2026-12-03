import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
const paths = [...sitemap.matchAll(/<loc>https:\/\/grossman.engineering([^<]+)<\/loc>/g)].map(match => match[1]);
const read = path => readFile(new URL(`../dist/${path}`, import.meta.url), 'utf8');

test('every sitemap page has localized initial metadata and canonical URL', async () => {
    assert.equal(paths.length, 24);
    for (const path of paths) {
        const html = await read(`${path.slice(1)}.html`);
        assert.ok(html.includes(`<html lang="${path.split('/')[1]}">`), path);
        assert.ok(html.includes(`rel="canonical" href="https://grossman.engineering${path}"`), path);
        assert.ok(html.includes(`property="og:url" content="https://grossman.engineering${path}"`), path);
        assert.ok(html.includes('name="robots" content="index, follow"'), path);
        assert.equal((html.match(/rel="alternate"/g) || []).length, 3, path);
        assert.match(html, /src="\/assets\/[^" ]+\.js"/);
    }
    const project = await read('en/project/demo-logic.html');
    assert.ok(project.includes('<title>DemoLogic | Roy Grossman</title>'));
    assert.ok(project.includes('property="og:type" content="article"'));
    assert.ok((await read('de/archive.html')).includes('<title>Projektarchiv | Roy Grossman</title>'));
    for (const [file, title] of [
        ['en/impressum.html', 'Impressum | Roy Grossman'],
        ['de/impressum.html', 'Impressum | Roy Grossman'],
        ['en/privacy.html', 'Privacy Policy | Roy Grossman'],
        ['de/privacy.html', 'Datenschutzerklärung | Roy Grossman'],
    ]) {
        const html = await read(file);
        assert.ok(html.includes(`<title>${title}</title>`), file);
        assert.ok(html.includes('property="og:type" content="website"'), file);
    }
});

test('404 fallbacks are localized, nonindexable and usable without JavaScript', async () => {
    for (const [file, text] of [['404.html', 'Return to homepage'], ['en/404.html', 'Return to homepage'], ['de/404.html', 'Zur Startseite']]) {
        const html = await read(file);
        assert.ok(html.includes('name="robots" content="noindex, follow"'));
        assert.ok(html.includes('<h1>404</h1>'));
        assert.ok(html.includes(text));
        assert.ok(!html.includes('rel="canonical"'));
        assert.ok(!html.includes('hreflang='));
    }
});

if (process.env.PREVIEW_URL) {
    test('Wrangler returns real HTTP statuses, metadata, assets and legacy redirects', async () => {
        const base = process.env.PREVIEW_URL;
        for (const path of paths) {
            for (const method of ['GET', 'HEAD']) {
                const response = await fetch(`${base}${path}`, { method, redirect: 'manual' });
                assert.equal(response.status, 200, `${method} ${path}`);
                assert.ok(response.headers.get('content-security-policy'));
            }
        }
        for (const path of ['/en/missing', '/de/project/missing', '/missing', '/en/project/constructor', '/assets/missing.js']) {
            for (const method of ['GET', 'HEAD']) {
                const response = await fetch(`${base}${path}`, { method, redirect: 'manual' });
                assert.equal(response.status, 404, `${method} ${path}`);
                if (method === 'GET') {
                    const body = await response.text();
                    assert.ok(body.includes('noindex, follow'));
                    if (path.startsWith('/de/')) assert.ok(body.includes('Diese Seite ist nicht verfügbar.'));
                }
            }
        }
        const html = await (await fetch(`${base}/en/project/demo-logic`)).text();
        assert.ok(html.includes('<title>DemoLogic | Roy Grossman</title>'));
        const asset = html.match(/src="(\/assets\/[^" ]+\.js)"/)[1];
        assert.equal((await fetch(base + asset)).status, 200);
        for (const path of ['/diagrams/openshell-workspace.svg', '/diagrams/openshell-workspace.de.svg']) {
            const response = await fetch(base + path);
            assert.equal(response.status, 200, path);
            assert.match(response.headers.get('content-type'), /image\/svg\+xml/, path);
        }
        for (const [path, destination] of [['/archive', '/en/archive'], ['/archive/', '/en/archive'], ['/project/demo-logic', '/en/project/demo-logic'], ['/project/demo-logic/', '/en/project/demo-logic']]) {
            const response = await fetch(base + path, { redirect: 'manual' });
            assert.equal(response.status, 302, path);
            assert.equal(new URL(response.headers.get('location'), base).pathname, destination, path);
            assert.equal((await fetch(base + destination)).status, 200, destination);
        }
    });
}

if (process.env.DEV_URL) {
    test('Vite development deep links serve the source app without generated pages', async () => {
        const base = process.env.DEV_URL;
        for (const path of ['/en', '/de', '/en/project/demo-logic', '/de/project/demo-logic', '/en/project/openshell', '/de/project/openshell', '/en/archive', '/de/archive', '/en/impressum', '/de/impressum', '/en/privacy', '/de/privacy']) {
            const response = await fetch(base + path);
            assert.equal(response.status, 200, path);
            const html = await response.text();
            assert.ok(html.includes('id="root"'), path);
            assert.ok(html.includes('/@vite/client'), path);
            assert.ok(html.includes('/src/main.jsx'), path);
        }
        for (const path of ['/src/main.jsx', '/src/App.jsx', '/src/pageMetadata.js']) {
            assert.equal((await fetch(base + path)).status, 200, path);
        }
        // A metadata build must not invalidate a running dev server's React cache.
        const main = await (await fetch(base + '/src/main.jsx')).text();
        const dependencies = [...main.matchAll(/from "(\/node_modules\/\.vite\/deps\/[^"]+)"/g)];
        assert.ok(dependencies.length > 0);
        for (const [, path] of dependencies) {
            const response = await fetch(base + path, { signal: AbortSignal.timeout(10000) });
            assert.equal(response.status, 200, path);
            assert.match(response.headers.get('content-type'), /javascript/);
        }
    });
}
