export default function HeroSection({ language, navigate }) {
    const copy = language === 'en' ? {
        eyebrow: 'Roy Grossman · Berlin · Engineering & Quality Leader · Applied AI',
        headline: 'I build software and the teams behind it.',
        introduction: 'Engineering and quality leader with 15+ years in software delivery, quality engineering, and automation. Today I also build and operate AI-enabled products. Through Demo Radar and DemoLogic, I connect model evaluation, software architecture, and production delivery—with the same attention to evidence, ownership, and failure handling that shapes my leadership work.',
        work: 'View selected work',
        contact: 'Get in touch',
        focus: 'Continuing the AI Engineering course at neue fische × SPICED Academy, with expected completion in February 2027, while developing Demo Radar and DemoLogic.',
        proofHeading: 'Experience across previous roles',
        proofContext: 'The user and download figures describe the products. The case studies explain my contribution.',
        proof: [
            ['QA organization', '1 → 20', 'people', 'framework'],
            ['Product reach', '1.5M+', 'daily active users', 'framework'],
            ['Release pipeline', '≈4 → 2', 'weeks', 'framework'],
            ['Developer platform scale', '≈1B', 'monthly downloads', 'developer-platform']
        ]
    } : {
        eyebrow: 'Roy Grossman · Berlin · Engineering- & Quality-Leader · Angewandte KI',
        headline: 'Ich entwickle Software und baue die Teams dahinter auf.',
        introduction: 'Engineering- und Quality-Leader mit mehr als 15 Jahren Erfahrung in Softwareentwicklung, Quality Engineering und Automatisierung. Heute entwickle und betreibe ich auch Produkte mit KI-Funktionen. Mit Demo Radar und DemoLogic verbinde ich Modellevaluation, Softwarearchitektur und Produktivbetrieb – mit demselben Blick auf belastbare Ergebnisse, klare Verantwortung und den Umgang mit Fehlern wie in meiner Führungsarbeit.',
        work: 'Ausgewählte Projekte',
        contact: 'Kontakt aufnehmen',
        focus: 'Weiterbildung in KI-Engineering an der neue fische × SPICED Academy mit geplantem Abschluss im Februar 2027 und Weiterentwicklung von Demo Radar und DemoLogic.',
        proofHeading: 'Erfahrung aus früheren Rollen',
        proofContext: 'Die Nutzer- und Downloadzahlen beziehen sich auf die Produkte. Die Fallstudien erläutern meinen Beitrag.',
        proof: [
            ['QA-Organisation', '1 → 20', 'Personen', 'framework'],
            ['Produktreichweite', '1,5 Mio.+', 'täglich aktive Nutzer', 'framework'],
            ['Release-Pipeline', '≈4 → 2', 'Wochen', 'framework'],
            ['Developer-Plattform', '≈1 Mrd.', 'Downloads pro Monat', 'developer-platform']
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
            <p className="text-xl text-zinc-600 dark:text-zinc-300 font-light leading-relaxed max-w-3xl">
                {copy.introduction}
            </p>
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
                            <p className="py-1 text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-focus-visible:text-blue-600 dark:group-focus-visible:text-blue-400 transition-colors">{label}</p>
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
