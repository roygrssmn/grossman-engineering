const content = {
    en: {
        heading: 'Machine learning course projects',
        context: 'ML Engineering',
        title: 'From a notebook to a tested application',
        summary: 'I turned a house price prediction notebook into a reusable Python package, a FastAPI service and a Streamlit app.',
        focus: 'The API and app share input validation. I added checks for model loading, automated tests and a Docker setup.',
        limitation: 'The model uses historical data and is not intended for current property valuations.',
        link: 'Explore the code',
        stack: 'Technologies',
    },
    de: {
        heading: 'Kursprojekte im Machine Learning',
        context: 'ML Engineering',
        title: 'Vom Notebook zur getesteten Anwendung',
        summary: 'Aus einem Notebook zur Vorhersage von Hauspreisen habe ich ein Python-Paket, einen FastAPI-Dienst und eine Streamlit-App entwickelt.',
        focus: 'API und App prüfen Eingaben nach denselben Regeln. Ich habe das Laden des Modells abgesichert, Tests automatisiert und die Anwendung für Docker eingerichtet.',
        limitation: 'Das Modell nutzt historische Daten und eignet sich nicht für aktuelle Immobilienbewertungen.',
        link: 'Code ansehen',
        stack: 'Technologien',
    },
};

const technologies = ['Python', 'scikit-learn', 'Pydantic', 'FastAPI', 'Streamlit', 'pytest', 'Docker'];

const taxiContent = {
    en: {
        context: 'Data Engineering',
        title: 'A data pipeline built for reruns and failures',
        summary: 'I built two pipelines for historical New York City taxi revenue data, one with Python ETL and one with DuckDB and SQL.',
        focus: 'I wanted to see what adding a database would change. Both pipelines produced matching daily reports across repeated runs.',
    },
    de: {
        context: 'Data Engineering',
        title: 'Eine Datenpipeline für Wiederholungen und Fehlerfälle',
        summary: 'Für historische Umsatzdaten von New Yorker Taxis habe ich zwei Datenpipelines entwickelt, eine mit Python und eine mit DuckDB und SQL.',
        focus: 'Ich wollte wissen, was sich durch den Einsatz einer Datenbank ändert. Beide Varianten lieferten auch bei wiederholten Durchläufen dieselben Tagesberichte.',
    },
};

const northstarContent = {
    en: {
        context: 'AI Evaluation & Fine-tuning',
        title: 'Northstar: When is an AI answer good enough?',
        summary: 'In a test with fictional company policies, my support assistant said it was fine to log authentication tokens. The policy explicitly forbade it.',
        focus: 'I compared retrieval with full context for ten documents. Separately, I trained a LoRA adapter and tested the same local model with and without it.',
        evaluation: 'For the ten questions the policies covered, eight replies passed the format and citation checks with LoRA, up from zero. The wrong answer about tokens passed too.',
        decision: 'I decided the assistant was not reliable enough for customer support.',
        technologies: ['RAG', 'LoRA', 'Fine-tuning', 'Model Evaluation'],
        stack: 'Methods',
        retrieval: 'Retrieval experiment',
        lora: 'LoRA experiment',
    },
    de: {
        context: 'KI-Evaluation & Fine-Tuning',
        title: 'Northstar: Wann ist eine KI-Antwort gut genug?',
        summary: 'In einem Test mit fiktiven Unternehmensrichtlinien behauptete mein Support-Assistent, man dürfe Authentifizierungstoken protokollieren. Die Richtlinie verbot das ausdrücklich.',
        focus: 'Bei nur zehn Dokumenten verglich ich die gezielte Suche mit dem vollständigen Kontext. In einem zweiten Versuch trainierte ich einen LoRA-Adapter und testete dasselbe lokale Modell mit und ohne Adapter.',
        evaluation: 'Zehn Fragen ließen sich anhand der Richtlinien beantworten. Mit LoRA bestanden acht Antworten die Prüfung von Format und Quellenangaben, ohne LoRA keine. Auch die falsche Antwort bestand die Prüfung.',
        decision: 'Für den Kundensupport war mir der Assistent zu unzuverlässig.',
        technologies: ['RAG', 'LoRA', 'Fine-Tuning', 'Modellevaluation'],
        stack: 'Methoden',
        retrieval: 'Retrieval-Experiment',
        lora: 'LoRA-Experiment',
    },
};

export default function EngineeringProjectsSection({ language }) {
    const copy = content[language] ?? content.en;
    const northstar = northstarContent[language] ?? northstarContent.en;
    const projects = [
        {
            id: 'northstar',
            ...northstar,
            links: [
                { label: northstar.retrieval, url: 'https://github.com/roy-nfisch/northstar-support-rag' },
                { label: northstar.lora, url: 'https://github.com/roy-nfisch/northstar-rag-lora-lab' },
            ],
        },
        {
            id: 'nyc-taxi',
            ...(taxiContent[language] ?? taxiContent.en),
            technologies: ['Python', 'Batch ETL / ELT', 'DuckDB / SQL', 'Data Quality', 'Prefect', 'Docker', 'Automated Testing'],
            stack: language === 'de' ? 'Kompetenzen und Technologien' : 'Skills and technologies',
            url: 'https://github.com/roy-nfisch/nyc-taxi-revenue-data-pipeline',
        },
        {
            id: 'king-county',
            ...copy,
            technologies,
            url: 'https://github.com/roy-nfisch/king-county-house-price-app',
        },
    ];

    return (
        <section id="engineering-projects" aria-labelledby="engineering-projects-heading" className="scroll-mt-28 mb-20 md:mb-32">
            <h2 id="engineering-projects-heading" className="font-serif text-3xl mb-8 md:mb-12 border-b border-stone-200 dark:border-zinc-800 pb-4 text-zinc-900 dark:text-zinc-50">
                {copy.heading}
            </h2>
            <div className="space-y-6">
                {projects.map(project => (
                    <article key={project.id}>
                        <CourseCard project={project} linkLabel={copy.link}>
                            <p className="text-xs font-semibold tracking-wide uppercase text-zinc-600 dark:text-zinc-300 mb-4">{project.context}</p>
                            <h3 id={`${project.id}-title`} className="font-serif text-2xl leading-snug text-zinc-900 dark:text-zinc-50 mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-focus-visible:text-blue-600 dark:group-focus-visible:text-blue-400 transition-colors">{project.title}</h3>
                            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed mb-3">{project.summary}</p>
                            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">{project.focus}</p>
                            {project.evaluation && <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed mt-3">{project.evaluation}</p>}
                            {project.decision && <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed mt-3">{project.decision}</p>}
                            <ul aria-label={project.stack ?? copy.stack} className="flex flex-wrap gap-2 mt-6">
                                {project.technologies.map(technology => (
                                    <li key={technology} className="text-xs font-semibold text-zinc-800 dark:text-zinc-100 bg-stone-100 dark:bg-zinc-800 px-2 py-1 rounded">{technology}</li>
                                ))}
                            </ul>
                            {project.limitation && (
                                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mt-6">{project.limitation}</p>
                            )}
                        </CourseCard>
                    </article>
                ))}
            </div>
        </section>
    );
}

function CourseCard({ project, linkLabel, children }) {
    const styles = 'block bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 rounded-xl p-6 md:p-8 shadow-sm';

    if (project.links) {
        return (
            <div className={styles}>
                {children}
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
                    {project.links.map(link => (
                        <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-medium underline underline-offset-4 text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 focus-visible:text-blue-600 dark:focus-visible:text-blue-400 focus-visible:outline-2 focus-visible:outline-offset-4">
                            {link.label}
                            <span aria-hidden="true">↗</span>
                        </a>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <a href={project.url} target="_blank" rel="noopener noreferrer"
            aria-labelledby={`${project.id}-title ${project.id}-action`}
            className={`group ${styles} hover:border-zinc-400 dark:hover:border-zinc-500 hover:shadow-md transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:focus-visible:outline-blue-400`}>
            {children}
            <span id={`${project.id}-action`} className="inline-flex items-center gap-2 mt-5 text-sm font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-focus-visible:text-blue-600 dark:group-focus-visible:text-blue-400 transition-colors">
                {linkLabel}
                <span aria-hidden="true">↗</span>
            </span>
        </a>
    );
}
