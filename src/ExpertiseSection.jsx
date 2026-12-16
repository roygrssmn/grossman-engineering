import { competenciesData } from './areas_of_expertise/competencies.js';
import { BrainCircuit, Layers, Users } from 'lucide-react';

function CompetencyIcon({ id }) {
    const props = { className: 'w-6 h-6 mb-4 text-zinc-900 dark:text-zinc-50', strokeWidth: 1.5 };
    if (id === 'engineering-leadership') return <Users {...props} />;
    if (id === 'software-architecture') return <Layers {...props} />;
    return <BrainCircuit {...props} />;
}

export default function ExpertiseSection({ language }) {
    return (
        <section id="expertise" className="scroll-mt-28 mb-20 md:mb-32">
            <h2 className="font-serif text-3xl mb-8 md:mb-12 border-b border-stone-200 dark:border-zinc-800 pb-4 text-zinc-900 dark:text-zinc-50">
                {language === 'en' ? 'Areas of Expertise' : 'Fachgebiete'}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                {competenciesData.map(comp => (
                    <div key={comp.id}>
                        <CompetencyIcon id={comp.id} />
                        <h3 className="font-medium text-lg mb-3 text-zinc-900 dark:text-zinc-50">{comp.title[language]}</h3>
                        <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                            {comp.description[language]}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
