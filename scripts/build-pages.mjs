import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { createServer } from 'vite';

// Use Vite's built-in raw Markdown loader, sharing the same metadata as React.
const server = await createServer({ configFile: false, cacheDir: 'node_modules/.vite-metadata', optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, ws: false, watch: null }, appType: 'custom' });
try {
    const { getPageMetadata, languages, pagePaths } = await server.ssrLoadModule('/src/pageMetadata.js');
    const template = await readFile('dist/index.html', 'utf8');
    const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    function render(path, language) {
        const metadata = getPageMetadata(path, language);
        let html = template.replace('<html lang="en">', `<html lang="${language}">`);
        html = html.replace(/<title>.*?<\/title>/, `<title>${escape(metadata.title)}</title>`);
        const tags = { title: metadata.title, description: metadata.description,
            robots: metadata.isNotFound ? 'noindex, follow' : 'index, follow',
            'og:title': metadata.title, 'og:description': metadata.description, 'og:type': metadata.type,
            'og:url': metadata.canonical, 'twitter:url': metadata.canonical,
            'twitter:title': metadata.title, 'twitter:description': metadata.description };
        for (const [key, value] of Object.entries(tags)) {
            html = html.replace(new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*("[^>]*>)`), (_, start, end) => start + escape(value) + end);
        }
        html = html.replace(/<link rel="canonical"[^>]*>/, metadata.isNotFound ? '' : `<link rel="canonical" href="${escape(metadata.canonical)}" />`);
        html = html.replace('</head>', metadata.alternates.map(item => `<link rel="alternate" hreflang="${item.language}" href="${escape(item.href)}" />`).join('\n    ') + '\n  </head>');
        if (metadata.isNotFound) {
            html = html.replace(/<meta (?:property="og:url"|name="twitter:url")[^>]*>/g, '');
            const back = language === 'de' ? 'Zur Startseite' : 'Return to homepage';
            html = html.replace('<div id="root"></div>', `<div id="root"><main><h1>404</h1><p>${escape(metadata.description)}</p><a href="/${language}">${back}</a></main></div>`);
        }
        return html;
    }
    for (const language of languages) {
        for (const path of [...pagePaths, '/404']) {
            const filename = `dist/${language}${path === '/' ? '' : path}.html`;
            await mkdir(dirname(filename), { recursive: true });
            await writeFile(filename, render(path, language));
        }
    }
    await writeFile('dist/index.html', render('/', 'en'));
    await writeFile('dist/404.html', render('/404', 'en'));
    console.log(`Generated metadata for ${pagePaths.length * languages.length} localized pages and localized 404 fallbacks.`);
} finally {
    await server.close();
}
