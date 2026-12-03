import HeroSection from './HeroSection.jsx';
import ExpertiseSection from './ExpertiseSection.jsx';
import ProjectSection from './ProjectSection.jsx';
import EngineeringProjectsSection from './EngineeringProjectsSection.jsx';
import ContactSection from './ContactSection.jsx';

export default function MainView({ language, projectData, navigate }) {
    return (
        <main id="main-content" tabIndex={-1} className="flex-grow flex flex-col pt-20 md:pt-32 px-6 md:px-12 lg:px-24 pb-16 md:pb-32 max-w-7xl mx-auto w-full">
            <HeroSection language={language} navigate={navigate} />
            <ProjectSection language={language} projectData={projectData} navigate={navigate} />
            <ExpertiseSection language={language} />
            <EngineeringProjectsSection language={language} />
            <ContactSection language={language} />
        </main>
    );
}
