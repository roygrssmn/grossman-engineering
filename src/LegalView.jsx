import { contactInfo } from './contactInfo.js';

export default function LegalView({ page, language, navigate }) {
    return (
        <main id="main-content" tabIndex={-1} className="flex-grow pt-32 px-6 md:px-12 lg:px-24 pb-16 md:pb-32 max-w-4xl mx-auto w-full">
            <a href={`/${language}`} onClick={event => navigate('/', event)} className="inline-block mb-12 text-sm underline underline-offset-4">
                {language === 'en' ? 'Back to overview' : 'Zurück zur Übersicht'}
            </a>
            <h1 tabIndex={-1} className="font-serif text-4xl md:text-5xl hyphens-auto break-words mb-8 text-zinc-900 dark:text-zinc-50">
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
                            <p>This website uses Cloudflare for hosting and aggregated usage and performance analytics. It also saves your language and display preferences in your browser, separately from analytics.</p>
                            <h2 className="font-medium text-lg mt-6 mb-2 text-zinc-900 dark:text-zinc-50">2. Data Controller</h2>
                            <p>{contactInfo.legalName}<br/>{contactInfo.street}<br/>{contactInfo.zipCity}<br/>{contactInfo.email}</p>
                            <h2 className="font-medium text-lg mt-6 mb-2 text-zinc-900 dark:text-zinc-50">3. Website Provision and Hosting</h2>
                            <p>This website is hosted on Cloudflare Workers. The provider is Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA (Cloudflare).</p>
                            <p>Cloudflare processes connection and request data to deliver and protect this website. This may include your IP address, requested URLs, and technical information about your browser. This hosting-related processing is separate from Web Analytics.</p>
                            <h2 className="font-medium text-lg mt-6 mb-2 text-zinc-900 dark:text-zinc-50">4. Cloudflare Web Analytics</h2>
                            <p>The website loads a JavaScript beacon from Cloudflare to report page-view and performance metrics. According to Cloudflare, Web Analytics does not use cookies or local storage for analytics and does not fingerprint individual visitors.</p>
                            <p>Details are available in <a href="https://www.cloudflare.com/web-analytics/" target="_blank" rel="noopener noreferrer" className="underline hover:text-zinc-900 dark:hover:text-zinc-50">Cloudflare’s Web Analytics documentation</a>.</p>
                            <p>More information is available in <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className="underline hover:text-zinc-900 dark:hover:text-zinc-50">Cloudflare’s Privacy Policy</a>.</p>
                            <h2 className="font-medium text-lg mt-6 mb-2 text-zinc-900 dark:text-zinc-50">5. Language and Display Preferences</h2>
                            <p>The website saves your language (English or German) and display mode (light or dark) in your browser’s local storage so they can be restored on later visits. These values are used for presentation preferences, not visitor tracking or analytics.</p>
                            <p>The website sets no expiration date for these preferences. They remain until replaced or cleared by you or your browser. You can change them using the language and display controls, or remove them by clearing this website’s stored data in your browser settings. If storage is unavailable, the controls still work for the current visit, but your choices may not be remembered.</p>
                        </>
                    ) : (
                        <>
                            <h2 className="font-medium text-lg mt-6 mb-2 text-zinc-900 dark:text-zinc-50">1. Datenschutz auf einen Blick</h2>
                            <p>Diese Website nutzt Cloudflare für das Hosting und für aggregierte Nutzungs- und Leistungsstatistiken. Außerdem speichert sie Ihre Sprach- und Anzeigeeinstellungen in Ihrem Browser, getrennt von der Analyse.</p>
                            <h2 className="font-medium text-lg mt-6 mb-2 text-zinc-900 dark:text-zinc-50">2. Verantwortliche Stelle</h2>
                            <p>{contactInfo.legalName}<br/>{contactInfo.street}<br/>{contactInfo.zipCity}<br/>{contactInfo.email}</p>
                            <h2 className="font-medium text-lg mt-6 mb-2 text-zinc-900 dark:text-zinc-50">3. Bereitstellung der Website und Hosting</h2>
                            <p>Diese Website wird auf Cloudflare Workers gehostet. Anbieter ist Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA (Cloudflare).</p>
                            <p>Cloudflare verarbeitet Verbindungs- und Anfragedaten, um diese Website bereitzustellen und zu schützen. Dazu können Ihre IP-Adresse, angeforderte URLs und technische Informationen über Ihren Browser gehören. Diese Verarbeitung für das Hosting ist von Web Analytics getrennt.</p>
                            <h2 className="font-medium text-lg mt-6 mb-2 text-zinc-900 dark:text-zinc-50">4. Cloudflare Web Analytics</h2>
                            <p>Die Website lädt ein JavaScript-Beacon von Cloudflare, das Seitenaufrufe und Leistungsdaten übermittelt. Laut Cloudflare verwendet Web Analytics für die Analyse weder Cookies noch lokalen Speicher und erstellt keine individuellen Besucher-Fingerabdrücke (Fingerprinting).</p>
                            <p>Details finden Sie in der <a href="https://www.cloudflare.com/web-analytics/" target="_blank" rel="noopener noreferrer" className="underline hover:text-zinc-900 dark:hover:text-zinc-50">Dokumentation zu Cloudflare Web Analytics</a>.</p>
                            <p>Weitere Informationen finden Sie in der <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className="underline hover:text-zinc-900 dark:hover:text-zinc-50">Datenschutzerklärung von Cloudflare</a>.</p>
                            <h2 className="font-medium text-lg mt-6 mb-2 text-zinc-900 dark:text-zinc-50">5. Sprach- und Anzeigeeinstellungen</h2>
                            <p>Die Website speichert Ihre Sprache (Deutsch oder Englisch) und den Anzeigemodus (hell oder dunkel) im lokalen Speicher Ihres Browsers, um sie bei späteren Besuchen wiederherzustellen. Diese Werte dienen den Darstellungseinstellungen, nicht der Besucherverfolgung oder Analyse.</p>
                            <p>Die Website legt für diese Einstellungen kein Ablaufdatum fest. Sie bleiben gespeichert, bis sie ersetzt oder durch Sie oder Ihren Browser gelöscht werden. Sie können die Einstellungen über die Sprach- und Anzeigeauswahl ändern oder durch Löschen der gespeicherten Daten dieser Website in Ihren Browsereinstellungen entfernen. Ist der Speicher nicht verfügbar, funktioniert die Auswahl weiterhin für den aktuellen Besuch; sie wird dann möglicherweise nicht für spätere Besuche gespeichert.</p>
                        </>
                    )
                )}
            </div>
        </main>
    );
}
