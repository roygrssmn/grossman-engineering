import { projectData, localize } from './selected_impact/projects.js';

export const SITE_URL = 'https://grossman.engineering';
export const languages = ['en', 'de'];
export const pagePaths = ['/', '/archive', ...Object.keys(projectData).map(key => `/project/${key}`)];

export function getPageMetadata(routePath, language) {
    const path = '/' + routePath.split('/').filter(Boolean).join('/');
    const de = language === 'de';
    const project = path.startsWith('/project/') ? projectData[path.slice('/project/'.length)] : null;
    const isNotFound = !pagePaths.includes(path);
    let title = de ? 'Roy Grossman | Engineering & Quality Leader · Angewandte KI' : 'Roy Grossman | Engineering & Quality Leader · Applied AI';
    let description = de
        ? 'Engineering- und Quality-Leader mit mehr als 15 Jahren Erfahrung in Softwareentwicklung, Automatisierung und Personalführung – heute mit Fokus auf angewandter KI.'
        : 'Engineering and quality leader with 15+ years across software delivery, automation, and people leadership, now applying production discipline to AI.';
    if (path === '/archive') {
        title = de ? 'Projektarchiv | Roy Grossman' : 'Impact Archive | Roy Grossman';
        description = de ? 'Frühere Engineering-Führungsarbeit und technische Experimente von Roy Grossman.' : 'Earlier engineering leadership work and technical experiments by Roy Grossman.';
    } else if (project && !isNotFound) {
        title = `${localize(project.title, language)} | Roy Grossman`;
        description = localize(project.summary, language);
    } else if (isNotFound) {
        title = de ? 'Seite nicht gefunden | Roy Grossman' : 'Page Not Found | Roy Grossman';
        description = de ? 'Diese Seite ist nicht verfügbar.' : 'This page is not available.';
    }
    return {
        title, description, isNotFound,
        type: project && !isNotFound ? 'article' : 'website',
        canonical: `${SITE_URL}/${language}${path === '/' ? '' : path}`,
        alternates: isNotFound ? [] : [...languages, 'x-default'].map(lang => ({
            language: lang,
            href: `${SITE_URL}/${lang === 'x-default' ? 'en' : lang}${path === '/' ? '' : path}`,
        })),
    };
}
