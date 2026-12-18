export default function HeroSection({ language, navigate }) {
    const copy = language === 'en' ? {
        eyebrow: 'Roy Grossman · Berlin · Applied AI · Engineering Leadership',
        headline: 'I build software and the teams behind it.',
        background: 'I have 15+ years of experience in software delivery, quality engineering and automation. As Director of QA Engineering at Wooga, I grew the QA organization from one person to 20 and launched an internal AI enablement program. At Architrave, I led two multidisciplinary product teams with ten people in total.',
        currentWork: 'Today I build and run Demo Radar, which turns Berlin’s public demonstration notices into searchable listings and mapped routes. I use rules to correct common route errors and AI agents to investigate ambiguous street names. I built DemoLogic to suggest tags and draft daily summaries for review.',
        work: 'View selected work',
        contact: 'Get in touch',
        focus: 'Continuing the AI Engineering course at neue fische × SPICED Academy, with expected completion in February 2027, while developing Demo Radar and DemoLogic.',
        proofHeading: 'Experience across previous roles',
        proofContext: 'The player and download figures describe the products. The case studies explain my contribution.',
        proof: [
            ['QA team size', '1 → 20', 'people', 'framework'],
            ['Product reach', '1.5M+', 'daily active players', 'framework'],
            ['Release pipeline', '≈4 → 2', 'weeks', 'framework'],
            ['Developer platform', '≈1B', 'monthly downloads', 'developer-platform']
        ]
    } : {
        eyebrow: 'Roy Grossman · Berlin · Angewandte KI · Führung im Engineering',
        headline: 'Ich entwickle Software und baue die Teams dahinter auf.',
        background: 'Seit über 15 Jahren arbeite ich in den Bereichen Software Delivery, Quality Engineering und Automatisierung. Als Director of QA Engineering bei Wooga habe ich die QA-Organisation von einer auf 20 Personen ausgebaut und ein internes Programm für den Einsatz von KI gestartet. Bei Architrave habe ich zwei multidisziplinäre Produktteams mit insgesamt zehn Personen geleitet.',
        currentWork: 'Heute entwickle und betreibe ich Demo Radar. Die Plattform macht Berlins öffentliche Versammlungsdaten durchsuchbar und zeigt die Routen auf einer Karte. Häufige Fehler in den Routenangaben korrigiere ich mit Regeln. Bei mehrdeutigen Straßennamen helfen mir KI-Agenten. Für Demo Radar habe ich DemoLogic entwickelt. Der Dienst schlägt Tags vor und erstellt Entwürfe für tägliche Zusammenfassungen zur Prüfung.',
        work: 'Ausgewählte Projekte',
        contact: 'Kontakt aufnehmen',
        focus: 'Weiterbildung in KI-Engineering an der neue fische × SPICED Academy mit geplantem Abschluss im Februar 2027 und Weiterentwicklung von Demo Radar und DemoLogic.',
        proofHeading: 'Erfahrung aus früheren Rollen',
        proofContext: 'Die Spieler- und Downloadzahlen beziehen sich auf die Produkte. Die Fallstudien erläutern meinen Beitrag.',
        proof: [
            ['Größe des QA-Teams', '1 → 20', 'Personen', 'framework'],
            ['Produkt\u00adreichweite', '1,5 Mio.+', 'täglich aktive Spielerinnen und Spieler', 'framework'],
            ['Release-Pipeline', '≈4 → 2', 'Wochen', 'framework'],
            ['Entwickler\u00adplattform', '≈1 Mrd.', 'Downloads pro Monat', 'developer-platform']
        ]
    };

    return (
        <header className="max-w-5xl mb-20 md:mb-32 mt-8 md:mt-12">
            <p className="text-sm font-medium tracking-wide text-zinc-600 dark:text-zinc-300 uppercase mb-4">
                {copy.eyebrow}
            </p>
            <h1 tabIndex={-1} className={`font-serif text-4xl sm:text-5xl ${language === 'de' ? 'md:text-[clamp(2.5rem,5vw,4.25rem)]' : 'md:text-6xl lg:text-7xl'} leading-[1.08] tracking-tight mb-8 text-zinc-900 dark:text-zinc-50 break-words hyphens-none text-balance`}>
                {copy.headline}
            </h1>
            <div className="space-y-4 text-xl text-zinc-600 dark:text-zinc-300 font-light leading-relaxed max-w-3xl">
                <p>{copy.background}</p>
                <p>{copy.currentWork}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <a href="#portfolio" className="inline-flex justify-center items-center px-6 py-3 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-medium rounded-lg hover:opacity-90 transition-opacity shadow-sm">
                    {copy.work}
                </a>
                <a href="#contact" className="inline-flex justify-center items-center px-6 py-3 border border-stone-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-50 font-medium rounded-lg hover:bg-stone-100 dark:hover:bg-zinc-900 transition-colors">
                    {copy.contact}
                </a>
            </div>
            <div className="mt-12 py-7 border-y border-stone-200 dark:border-zinc-800">
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-300 mb-2">{copy.proofHeading}</p>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 mb-5">{copy.proofContext}</p>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6">
                    {copy.proof.map(([label, value, unit, project]) => (
                        <a key={label} href={`/${language}/project/${project}`} onClick={event => navigate(`/project/${project}`, event)} className="group block min-w-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:focus-visible:outline-blue-400">
                            <p className="font-serif text-2xl text-zinc-900 dark:text-zinc-50 mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-focus-visible:text-blue-600 dark:group-focus-visible:text-blue-400 transition-colors">{value}</p>
                            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 mb-2">{unit}</p>
                            <p className="py-1 text-xs font-medium break-words uppercase tracking-wide text-zinc-500 dark:text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-focus-visible:text-blue-600 dark:group-focus-visible:text-blue-400 transition-colors">{label}</p>
                        </a>
                    ))}
                </div>
            </div>
            <p className="mt-7 max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">{language === 'en' ? 'Current focus:' : 'Aktueller Fokus:'}</span>{' '}
                {copy.focus}
            </p>
        </header>
    );
}
