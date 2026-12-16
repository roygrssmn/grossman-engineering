const content = {
    en: {
        heading: 'Machine learning course projects',
        context: 'Machine Learning Engineering · Course project',
        title: 'From a notebook to a tested application',
        summary: 'I refactored a course house-price notebook into a reusable Python package, a FastAPI service and a Streamlit interface.',
        focus: 'The focus was making the pieces work together: small objects, shared input validation, verified model loading, automated tests and Docker delivery.',
        limitation: 'An educational project using historical data, not a live property valuation service.',
        link: 'Explore the code',
        stack: 'Technologies',
    },
    de: {
        heading: 'Kursprojekte im Machine Learning',
        context: 'Machine Learning Engineering · Kursprojekt',
        title: 'Vom Notebook zur getesteten Anwendung',
        summary: 'Ich habe ein im Kurs bereitgestelltes Notebook zur Hauspreisvorhersage in ein wiederverwendbares Python-Paket, einen FastAPI-Service und eine Streamlit-Oberfläche überführt.',
        focus: 'Im Mittelpunkt stand das Zusammenspiel: kleine Objekte, gemeinsame Eingabevalidierung, geprüftes Laden des Modells, automatisierte Tests und Bereitstellung mit Docker.',
        limitation: 'Ein Lernprojekt mit historischen Daten, kein Live-Dienst zur Immobilienbewertung.',
        link: 'Code ansehen',
        stack: 'Technologien',
    },
};

const technologies = ['Python', 'scikit-learn', 'Pydantic', 'FastAPI', 'Streamlit', 'pytest', 'Docker'];

const taxiContent = {
    en: {
        title: 'A data pipeline built for reruns and failures',
        summary: 'As part of my MLE course, I built a taxi revenue pipeline with Python ETL and DuckDB/SQL ELT.',
        focus: 'I compared the trade-offs of adding a database. Both paths produced matching daily reports across reruns, with Prefect, Docker and automated checks.',
        limitation: 'A neue fische course project using historical public data, not a live taxi service.',
    },
    de: {
        title: 'Eine Datenpipeline für Wiederholungen und Fehlerfälle',
        summary: 'Im Rahmen meines MLE-Kurses habe ich eine Taxi-Umsatzpipeline mit Python-ETL und DuckDB/SQL-ELT gebaut.',
        focus: 'Ich habe die Vor- und Nachteile einer Datenbank verglichen. Beide Wege lieferten auch bei Wiederholungen dieselben Tagesberichte – mit Prefect, Docker und automatisierten Tests.',
        limitation: 'Ein Kursprojekt bei neue fische mit historischen öffentlichen Daten, kein Live-Taxidienst.',
    },
};

const northstarContent = {
    en: {
        title: 'Northstar: Do ten documents need RAG?',
        summary: 'I built Northstar, a support assistant that answers questions about fictional company policies and cites its sources.',
        focus: 'With only ten documents, I questioned whether I needed RAG at all. I compared retrieval against giving the model all the passages that passed the safety checks, then tested two different models.',
        evaluation: 'The retrieval pipeline scored 6/16 on answer-or-refuse decisions. With full context, GPT-5.4 mini scored 13/16 and 15/16, and GPT-6.2 Sol scored 16/16 in a single run.',
        technologies: ['RAG', 'Model Evaluation', 'Architecture'],
        stack: 'Methods',
    },
    de: {
        title: 'Northstar: Brauche ich für zehn Dokumente überhaupt RAG?',
        summary: 'Ich habe Northstar entwickelt, einen Support-Assistenten, der Fragen zu fiktiven Unternehmensrichtlinien beantwortet und seine Quellen nennt.',
        focus: 'Bei nur zehn Dokumenten fragte ich mich, ob ich RAG überhaupt brauche. Ich verglich die gezielte Suche nach Textstellen mit einem Ansatz, bei dem das Modell alle Textstellen erhielt, die die Sicherheitsprüfung bestanden hatten. Anschließend testete ich zwei verschiedene Modelle.',
        evaluation: 'Bei 6 von 16 Fragen entschied die Retrieval-Pipeline richtig, ob sie antworten oder die Antwort verweigern sollte. Mit vollständigem Kontext traf GPT-5.4 mini in zwei Durchläufen 13 bzw. 15 von 16 Entscheidungen richtig. GPT-6.2 Sol traf in einem einzigen Durchlauf mit vollständigem Kontext alle 16 Entscheidungen richtig.',
        technologies: ['RAG', 'Modellevaluation', 'Architektur'],
        stack: 'Methoden',
    },
};

export default function EngineeringProjectsSection({ language }) {
    const copy = content[language] ?? content.en;
    const projects = [
        {
            id: 'northstar',
            url: 'https://github.com/roy-nfisch/northstar-support-rag',
            ...(northstarContent[language] ?? northstarContent.en),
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
                        <CourseCard project={project}>
                            <p className="text-xs font-semibold tracking-wide uppercase text-zinc-600 dark:text-zinc-300 mb-4">{copy.context}</p>
                            <h3 id={`${project.id}-title`} className="font-serif text-2xl leading-snug text-zinc-900 dark:text-zinc-50 mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-focus-visible:text-blue-600 dark:group-focus-visible:text-blue-400 transition-colors">{project.title}</h3>
                            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed mb-3">{project.summary}</p>
                            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">{project.focus}</p>
                            {project.evaluation && <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed mt-3">{project.evaluation}</p>}
                            <ul aria-label={project.stack ?? copy.stack} className="flex flex-wrap gap-2 mt-6">
                                {project.technologies.map(technology => (
                                    <li key={technology} className="text-xs font-semibold text-zinc-800 dark:text-zinc-100 bg-stone-100 dark:bg-zinc-800 px-2 py-1 rounded">{technology}</li>
                                ))}
                            </ul>
                            {project.limitation && (
                                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mt-6">{project.limitation}</p>
                            )}
                            <span id={`${project.id}-action`} className="inline-flex items-center gap-2 mt-5 text-sm font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-focus-visible:text-blue-600 dark:group-focus-visible:text-blue-400 transition-colors">
                                {copy.link}
                                <span aria-hidden="true">↗</span>
                            </span>
                        </CourseCard>
                    </article>
                ))}
            </div>
        </section>
    );
}

function CourseCard({ project, children }) {
    const styles = 'block bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 rounded-xl p-6 md:p-8 shadow-sm';

    return (
        <a href={project.url} target="_blank" rel="noopener noreferrer"
            aria-labelledby={`${project.id}-title ${project.id}-action`}
            className={`group ${styles} hover:border-zinc-400 dark:hover:border-zinc-500 hover:shadow-md transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:focus-visible:outline-blue-400`}>
            {children}
        </a>
    );
}
