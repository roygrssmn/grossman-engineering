import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { projectData } from './selected_impact/projects.js';
import Navigation from './Navigation.jsx';
import MainView from './MainView.jsx';
import ArchiveView from './ArchiveView.jsx';
import ProjectView from './ProjectView.jsx';
import Footer from './Footer.jsx';
import LegalView from './LegalView.jsx';
import NotFoundView from './NotFoundView.jsx';
import { getPageMetadata, SITE_URL } from './pageMetadata.js';
import { readSavedLanguage, readSavedDarkMode, savePreference } from './preferences.js';

function linkedSection() {
    try {
        const id = decodeURIComponent(window.location.hash.slice(1));
        const target = document.getElementById(id);
        return target?.matches('main section') ? target : null;
    } catch {
        // A malformed URL fragment has no matching section.
        return null;
    }
}

function getInitialPath() {
    const path = window.location.pathname;
    const parts = path.split('/').filter(Boolean);
    if (parts[0] === 'en' || parts[0] === 'de') return path;

    const preferredLanguage = readSavedLanguage();
    const localizedPath = `/${preferredLanguage}${path === '/' ? '' : path}`;
    window.history.replaceState({}, '', localizedPath + window.location.search + window.location.hash);
    return localizedPath;
}

export default function App() {
    const [isDarkMode, setIsDarkMode] = useState(readSavedDarkMode);

    const [currentPath, setCurrentPath] = useState(getInitialPath);
    const focusNextPageRef = useRef(false);

    useEffect(() => {
        if (!focusNextPageRef.current) return;
        focusNextPageRef.current = false;
        document.querySelector('#main-content h1')?.focus({ preventScroll: true });
    }, [currentPath]);

    const [language, setLanguage] = useState(() => {
        const parts = currentPath.split('/').filter(Boolean);
        if (parts[0] === 'en' || parts[0] === 'de') {
            return parts[0];
        }
        return readSavedLanguage();
    });

    // React may mount the section after the browser's initial fragment lookup.
    const alignSection = useRef(true);
    useLayoutEffect(() => {
        if (alignSection.current) {
            alignSection.current = false;
            linkedSection()?.scrollIntoView();
            return;
        }

        // Wait for native fragment scrolling before restoring the reader's position.
        const y = window.history.state?.sectionScrollY;
        if (Number.isFinite(y)) {
            const frame = requestAnimationFrame(() => window.scrollTo(0, y));
            return () => cancelAnimationFrame(frame);
        }
    }, [currentPath]);

    useEffect(() => {
        const onLocationChange = () => {
            focusNextPageRef.current = false;
            // History may restore a scrolled position. Do not retain a heading
            // focus from a view that React reuses for the destination page.
            if (document.activeElement?.matches('#main-content h1')) {
                document.activeElement.blur();
            }
            const path = window.location.pathname;
            setCurrentPath(path);
            const parts = path.split('/').filter(Boolean);
            if (parts[0] === 'en' || parts[0] === 'de') {
                setLanguage(parts[0]);
            }
        };
        window.addEventListener('popstate', onLocationChange);
        return () => window.removeEventListener('popstate', onLocationChange);
    }, []);

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        savePreference('darkMode', String(isDarkMode));
    }, [isDarkMode]);

    useEffect(() => {
        savePreference('language', language);
        document.documentElement.lang = language;
    }, [language]);

    // Compute route path without language prefix
    let routePath = currentPath;
    const parts = currentPath.split('/').filter(Boolean);
    if (parts[0] === 'en' || parts[0] === 'de') {
        routePath = '/' + parts.slice(1).join('/');
    }

    // SEO: Dynamic Title, Meta Description & Canonical URL
    useEffect(() => {
        const metadata = getPageMetadata(routePath, language);
        const { title, description: desc, type: ogType, isNotFound } = metadata;

        document.title = title;
        
        // Helper to safely update or create meta tags
        const setMetaTag = (attr, key, content) => {
            let tag = document.querySelector(`meta[${attr}="${key}"]`);
            if (!tag) {
                tag = document.createElement('meta');
                tag.setAttribute(attr, key);
                document.head.appendChild(tag);
            }
            tag.setAttribute('content', content);
        };
        
        setMetaTag('name', 'robots', isNotFound ? 'noindex, follow' : 'index, follow');
        setMetaTag('name', 'title', title);
        setMetaTag('name', 'description', desc);
        setMetaTag('property', 'og:title', title);
        setMetaTag('property', 'og:description', desc);
        setMetaTag('property', 'og:type', ogType);
        setMetaTag('property', 'og:url', metadata.canonical);
        setMetaTag('property', 'og:image', `${SITE_URL}/og-image-v3.png`);

        setMetaTag('name', 'twitter:card', 'summary_large_image');
        setMetaTag('name', 'twitter:url', metadata.canonical);
        setMetaTag('name', 'twitter:title', title);
        setMetaTag('name', 'twitter:description', desc);
        setMetaTag('name', 'twitter:image', `${SITE_URL}/og-image-v3.png`);

        let canonicalLink = document.querySelector("link[rel='canonical']");
        if (!canonicalLink) {
            canonicalLink = document.createElement("link");
            canonicalLink.setAttribute("rel", "canonical");
            document.head.appendChild(canonicalLink);
        }
        canonicalLink.setAttribute("href", metadata.canonical);

        document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(link => link.remove());
        for (const alternate of metadata.alternates) {
            const link = document.createElement('link');
            link.rel = 'alternate';
            link.hreflang = alternate.language;
            link.href = alternate.href;
            document.head.appendChild(link);
        }
        if (isNotFound) canonicalLink.remove();

    }, [currentPath, language, routePath]);

    const toggleDarkMode = () => setIsDarkMode(!isDarkMode);
    
    const toggleLanguage = () => {
        // A fragment can remain in the URL after the reader scrolls away.
        const section = linkedSection();
        if (section) {
            const top = section.getBoundingClientRect().top;
            const margin = parseFloat(getComputedStyle(section).scrollMarginTop);
            const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
            alignSection.current = top >= 0 && (top <= margin + 1 || atEnd);
        }
        const newLang = language === 'en' ? 'de' : 'en';
        setLanguage(newLang);
        
        let path = currentPath;
        const currentParts = path.split('/').filter(Boolean);
        if (currentParts[0] === 'en' || currentParts[0] === 'de') {
            currentParts[0] = newLang;
            path = '/' + currentParts.join('/');
        } else {
            path = `/${newLang}${path === '/' ? '' : path}`;
        }
        window.history.pushState({}, '', path + window.location.search + window.location.hash);
        setCurrentPath(path);
    };
    
    const navigate = (path, e) => {
        if (e) {
            if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
        }
        const newPath = `/${language}${path === '/' ? '' : path}`;
        // Only opening a different page moves focus. Language and history
        // changes preserve their own focus and scroll behavior.
        focusNextPageRef.current = path !== routePath;
        // Back should return to the card even if the original fragment is elsewhere.
        if (routePath === '/' && window.location.hash) {
            window.history.replaceState({ ...window.history.state, sectionScrollY: window.scrollY }, '');
        }
        window.history.pushState({}, '', newPath);
        setCurrentPath(newPath);
        window.scrollTo(0, 0);
    };

    const currentYear = new Date().getFullYear();
    
    let view;
    let activeProject = null;

    if (routePath === '/') {
        view = 'main';
    } else if (routePath === '/archive') {
        view = 'archive';
    } else if (routePath === '/impressum' || routePath === '/privacy') {
        view = 'legal';
    } else if (routePath.startsWith('/project/')) {
        const key = routePath.replace('/project/', '');
        if (Object.hasOwn(projectData, key)) {
            activeProject = projectData[key];
            view = 'project';
        } else {
            view = '404';
        }
    } else {
        view = '404';
    }

    return (
        <div className="font-sans antialiased min-h-screen flex flex-col bg-[#fcfbf9] text-zinc-900 dark:bg-[#09090b] dark:text-zinc-50 selection:bg-stone-300 selection:text-black dark:selection:bg-stone-700 dark:selection:text-white transition-colors duration-300">
            <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-zinc-900 focus:outline-2 focus:outline-offset-2 focus:outline-blue-600 dark:focus:bg-zinc-900 dark:focus:text-zinc-50 dark:focus:outline-blue-400">
                {language === 'en' ? 'Skip to content' : 'Zum Inhalt springen'}
            </a>
            <Navigation 
                view={view} 
                navigate={navigate} 
                language={language} 
                toggleLanguage={toggleLanguage} 
                isDarkMode={isDarkMode} 
                toggleDarkMode={toggleDarkMode} 
            />
            
            {view === 'main' && <MainView language={language} projectData={projectData} navigate={navigate} />}

            {view === 'archive' && <ArchiveView language={language} projectData={projectData} navigate={navigate} />}
            
            {view === 'project' && activeProject && <ProjectView activeProject={activeProject} navigate={navigate} language={language} />}
            
            {view === 'legal' && <LegalView page={routePath.slice(1)} language={language} navigate={navigate} />}

            {view === '404' && <NotFoundView navigate={navigate} language={language} />}
            
            <Footer currentYear={currentYear} language={language} navigate={navigate} />
        </div>
    );
}
