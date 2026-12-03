import ProjectCard from './ProjectCard.jsx';

export default function ProjectSection({ language, projectData, navigate }) {
    const projectEntries = Object.entries(projectData).filter(([, project]) => !project.archived && !project.detailOnly);

    return (
        <section id="portfolio" aria-labelledby="portfolio-heading" className="scroll-mt-28 mb-20 md:mb-32">
            <h2 id="portfolio-heading" className="font-serif text-3xl mb-8 md:mb-12 border-b border-stone-200 dark:border-zinc-800 pb-4 text-zinc-900 dark:text-zinc-50">
                {language === 'en' ? 'Selected case studies' : 'Ausgewählte Fallstudien'}
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                {projectEntries.map(([key, project]) => (
                    <ProjectCard key={key} projectKey={key} project={project} language={language} navigate={navigate} />
                ))}
            </div>
        </section>
    );
}
