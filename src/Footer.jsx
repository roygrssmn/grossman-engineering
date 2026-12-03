import { contactInfo } from './contactInfo.js';

export default function Footer({ currentYear, language, navigate }) {
    return (
        <footer className="px-6 py-8 md:px-12 lg:px-24 border-t border-stone-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-300 flex flex-col md:flex-row justify-between items-center gap-4 bg-stone-50 dark:bg-zinc-950 mt-auto">
            <div>
                &copy; {currentYear} Roy Grossman. {language === 'en' ? 'All rights reserved.' : 'Alle Rechte vorbehalten.'}
            </div>
            <div className="flex flex-wrap justify-center gap-4 items-center">
                <a href={`/${language}/archive`} onClick={(event) => navigate('/archive', event)} className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
                    {language === 'en' ? 'Impact Archive' : 'Projektarchiv'}
                </a>
                <span className="text-stone-300 dark:text-zinc-700">|</span>
                <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">GitHub</a>
                <span className="text-stone-300 dark:text-zinc-700">|</span>
                <a href={`/${language}/impressum`} onClick={event => navigate('/impressum', event)} className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">Impressum</a>
                <span className="text-stone-300 dark:text-zinc-700">|</span>
                <a href={`/${language}/privacy`} onClick={event => navigate('/privacy', event)} className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
                    {language === 'en' ? 'Privacy Policy' : 'Datenschutz'}
                </a>
            </div>
        </footer>
    );
}
