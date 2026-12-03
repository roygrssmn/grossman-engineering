import { useEffect, useRef } from 'react';
import { contactInfo } from './contactInfo.js';

export default function LegalView({ page, language, navigate }) {
    const headingRef = useRef(null);
    useEffect(() => {
        headingRef.current.focus({ preventScroll: true });
    }, [page]);

    return (
        <main className="flex-grow pt-32 px-6 md:px-12 lg:px-24 pb-16 md:pb-32 max-w-4xl mx-auto w-full">
            <a href={`/${language}`} onClick={event => navigate('/', event)} className="inline-block mb-12 text-sm underline underline-offset-4">
                {language === 'en' ? 'Back to overview' : 'Zurück zur Übersicht'}
            </a>
            <h1 ref={headingRef} tabIndex={-1} className="font-serif text-4xl md:text-5xl mb-8 text-zinc-900 dark:text-zinc-50">
                {page === 'impressum' ? 'Impressum' : (language === 'en' ? 'Privacy Policy' : 'Datenschutzerklärung')}
            </h1>
            <div className="space-y-4 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {page === 'impressum' ? (
                    language === 'en' ? (
                        <>
                            <p><strong className="text-zinc-900 dark:text-zinc-50">Information according to § 5 DDG</strong></p>
                            <p>{contactInfo.legalName}<br/>{contactInfo.street}<br/>{contactInfo.zipCity}<br/>Germany</p>
                            <p><strong className="text-zinc-900 dark:text-zinc-50">Contact</strong></p>
                            <p>Phone: {contactInfo.phone}<br/>Email: {contactInfo.email}</p>
                        </>
                    ) : (
                        <>
                            <p><strong className="text-zinc-900 dark:text-zinc-50">Angaben gemäß § 5 DDG</strong></p>
                            <p>{contactInfo.legalName}<br/>{contactInfo.street}<br/>{contactInfo.zipCity}<br/>Deutschland</p>
                            <p><strong className="text-zinc-900 dark:text-zinc-50">Kontakt</strong></p>
                            <p>Telefon: {contactInfo.phone}<br/>E-Mail: {contactInfo.email}</p>
                        </>
                    )
                ) : (
                    language === 'en' ? (
                        <>
                            <h2 className="font-medium text-lg mt-6 mb-2 text-zinc-900 dark:text-zinc-50">1. Privacy at a Glance</h2>
                            <p>This website uses cookie-free Cloudflare Web Analytics to understand aggregated page usage and performance. It does not use cookies or local storage to track individual visitors.</p>
                            <h2 className="font-medium text-lg mt-6 mb-2 text-zinc-900 dark:text-zinc-50">2. Data Controller</h2>
                            <p>{contactInfo.legalName}<br/>{contactInfo.street}<br/>{contactInfo.zipCity}<br/>{contactInfo.email}</p>
                            <h2 className="font-medium text-lg mt-6 mb-2 text-zinc-900 dark:text-zinc-50">3. Website Provision and Hosting</h2>
                            <p>We host our website using Cloudflare Workers. The provider is Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA (hereinafter: Cloudflare).</p>
                            <p>When you visit our website, Cloudflare automatically logs server-side connection data as our hosting provider. This supports website delivery and security.</p>
                            <h2 className="font-medium text-lg mt-6 mb-2 text-zinc-900 dark:text-zinc-50">4. Cloudflare Web Analytics</h2>
                            <p>Cloudflare Web Analytics uses a JavaScript beacon to collect aggregated page-view and performance metrics. According to Cloudflare, the service does not collect or use visitors’ personal data and does not track individual users across websites.</p>
                            <p>More information is available in <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className="underline hover:text-zinc-900 dark:hover:text-zinc-50">Cloudflare’s Privacy Policy</a>.</p>
                        </>
                    ) : (
                        <>
                            <h2 className="font-medium text-lg mt-6 mb-2 text-zinc-900 dark:text-zinc-50">1. Datenschutz auf einen Blick</h2>
                            <p>Diese Website verwendet die cookie-freie Lösung Cloudflare Web Analytics, um aggregierte Seitenaufrufe und Leistungsdaten zu verstehen. Dabei werden weder Cookies noch lokaler Speicher zur Verfolgung einzelner Besucher eingesetzt.</p>
                            <h2 className="font-medium text-lg mt-6 mb-2 text-zinc-900 dark:text-zinc-50">2. Verantwortliche Stelle</h2>
                            <p>{contactInfo.legalName}<br/>{contactInfo.street}<br/>{contactInfo.zipCity}<br/>{contactInfo.email}</p>
                            <h2 className="font-medium text-lg mt-6 mb-2 text-zinc-900 dark:text-zinc-50">3. Bereitstellung der Website und Hosting</h2>
                            <p>Wir hosten unsere Website mit Cloudflare Workers. Anbieter ist Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA (nachfolgend: Cloudflare). Beim Besuch dieser Website erfasst Cloudflare als Hostinganbieter serverseitig technisch notwendige Verbindungsdaten.</p>
                            <h2 className="font-medium text-lg mt-6 mb-2 text-zinc-900 dark:text-zinc-50">4. Cloudflare Web Analytics</h2>
                            <p>Cloudflare Web Analytics verwendet ein JavaScript-Beacon, um aggregierte Seitenaufrufe und Leistungsdaten zu erfassen. Laut Cloudflare erhebt oder verwendet der Dienst keine personenbezogenen Daten der Besucher und verfolgt einzelne Nutzer nicht über verschiedene Websites hinweg.</p>
                            <p>Weitere Informationen finden Sie in der <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className="underline hover:text-zinc-900 dark:hover:text-zinc-50">Datenschutzerklärung von Cloudflare</a>.</p>
                        </>
                    )
                )}
            </div>
        </main>
    );
}
