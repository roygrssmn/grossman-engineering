import demoRadarEn from './demo-radar.md?raw';
import demoRadarDe from './demo-radar.de.md?raw';
import demoLogicEn from './demo-logic.md?raw';
import demoLogicDe from './demo-logic.de.md?raw';
import openshellEn from './openshell.md?raw';
import openshellDe from './openshell.de.md?raw';
import frameworkEn from './framework.md?raw';
import frameworkDe from './framework.de.md?raw';
import jfrogEn from './jfrog.md?raw';
import jfrogDe from './jfrog.de.md?raw';
import ragEn from '../archived_impact/rag.md?raw';
import ragDe from '../archived_impact/rag.de.md?raw';
import homelabEn from '../archived_impact/homelab.md?raw';
import homelabDe from '../archived_impact/homelab.de.md?raw';
import leadershipEn from './leadership.md?raw';
import leadershipDe from './leadership.de.md?raw';

export const localize = (value, language) => {
    if (typeof value === 'string') return value;
    return value?.[language] ?? value?.en ?? '';
};

export const projectData = {
    'demo-radar': {
        architecture: 'demo-radar',
        title: {
            en: 'Demo Radar',
            de: 'Demo Radar'
        },
        cardTitle: {
            en: 'Mapping Berlin’s demonstrations',
            de: 'Von Berliner Versammlungsdaten zur interaktiven Karte'
        },
        cardEyebrow: {
            en: 'Demo Radar · Product Ownership',
            de: 'Demo Radar · Produktverantwortung'
        },
        role: {
            en: 'Founder & Technical Architect',
            de: 'Gründer & Technical Architect'
        },
        tags: [
            { en: 'Product Architecture', de: 'Produktarchitektur' },
            { en: 'Applied AI', de: 'Angewandte KI' },
            { en: 'Geospatial Data', de: 'Geodaten' }
        ],
        links: [
            {
                type: 'live',
                url: 'https://demo-radar.com',
                label: {
                    en: 'Open Demo Radar',
                    de: 'Demo Radar öffnen'
                }
            }
        ],
        summary: {
            en: 'I built and run Demo Radar. When a route calculation fails, the model gets the error and its previous attempt so it can suggest a correction. I review ambiguous cases myself.',
            de: 'Ich habe Demo Radar entwickelt und betreibe die Plattform selbst. Scheitert die Routenberechnung, erhält das Modell die Fehlermeldung und den letzten Versuch, um eine Korrektur vorzuschlagen. Unklare Fälle prüfe ich selbst.'
        },
        content: {
            en: demoRadarEn,
            de: demoRadarDe
        }
    },
    'demo-logic': {
        title: { en: 'DemoLogic', de: 'DemoLogic' },
        cardTitle: {
            en: 'Choosing the model, building the service',
            de: 'Das Modell auswählen, den Service bauen'
        },
        cardEyebrow: {
            en: 'DemoLogic · Applied AI',
            de: 'DemoLogic · Angewandte KI'
        },
        role: { en: 'AI Service Engineering', de: 'KI-Service-Engineering' },
        tags: [
            { en: 'Model Evaluation', de: 'Modellevaluation' },
            { en: 'AI Services', de: 'KI-Services' },
            { en: 'Quality & Review Effort', de: 'Qualität & Prüfaufwand' }
        ],
        links: [
            {
                type: 'github',
                url: 'https://github.com/demo-radar/demo-radar-logic',
                label: { en: 'Explore the code', de: 'Code ansehen' }
            }
        ],
        summary: {
            en: 'I built DemoLogic to suggest tags for human review in Demo Radar. Qwen and Gemini met my precision, recall and coverage targets on 54 previously reviewed cases. Both missed the recall target on new cases. A separate trial showed no clear time savings over manual tagging.',
            de: 'Ich habe DemoLogic entwickelt, um Tags für Demo Radar vorzuschlagen. Ich prüfe sie vor der Veröffentlichung. Bei 54 bereits geprüften Fällen erreichten Qwen und Gemini meine Ziele für Präzision, Recall und Abdeckung. Bei neuen Fällen verfehlten beide das Recall-Ziel. Ein separater Test zeigte keinen klaren Zeitvorteil gegenüber der manuellen Tagvergabe.'
        },
        content: { en: demoLogicEn, de: demoLogicDe }
    },
    framework: {
        company: 'Wooga',
        title: {
            en: 'Quality Engineering at Scale',
            de: 'Quality Engineering in großem Maßstab'
        },
        role: {
            en: 'Director, QA Engineering',
            de: 'Director, QA Engineering'
        },
        tags: ['Shift Left', { en: 'Automation', de: 'Automatisierung' }, { en: 'Team Leadership', de: 'Teamführung' }],
        links: [],
        summary: {
            en: 'I grew the QA organization from one person to 20 and embedded QA in game teams. Our work helped cut the release pipeline from four weeks to two.',
            de: 'Ich habe die QA-Organisation von einer auf 20 Personen ausgebaut und QA direkt in den Spieleentwicklungsteams verankert. Damit trugen wir dazu bei, die Release-Pipeline von vier auf zwei Wochen zu verkürzen.'
        },
        content: {
            en: frameworkEn,
            de: frameworkDe
        }
    },
    leadership: {
        company: 'Architrave',
        cardTitle: {
            en: 'Leading multidisciplinary engineering teams',
            de: 'Multidisziplinäre Engineering-Teams führen'
        },
        title: {
            en: 'Engineering Leadership',
            de: 'Engineering Leadership'
        },
        role: {
            en: 'Engineering Manager',
            de: 'Engineering Manager'
        },
        tags: [{ en: 'Team Leadership', de: 'Teamführung' }, { en: 'Product Delivery', de: 'Produktentwicklung' }, 'Mentoring'],
        links: [],
        summary: {
            en: 'I led two product teams with 10 people in total across backend, frontend, DevOps and QA. I coached team members, clarified responsibilities and helped the teams connect roadmap priorities to business goals.',
            de: 'Ich leitete zwei Produktteams mit insgesamt zehn Personen aus Backend, Frontend, DevOps und QA. Ich habe Teammitglieder begleitet, Zuständigkeiten geklärt und mit beiden Teams die Prioritäten der Roadmap auf die Geschäftsziele abgestimmt.'
        },
        content: {
            en: leadershipEn,
            de: leadershipDe
        }
    },
    openshell: {
        title: {
            en: 'A development workspace for coding agents',
            de: 'Eine Entwicklungsumgebung für Coding-Agenten'
        },
        cardEyebrow: {
            en: 'OpenShell · Developer tooling',
            de: 'OpenShell · Entwicklungswerkzeuge'
        },
        role: { en: 'Developer tooling', de: 'Entwicklungswerkzeuge' },
        tags: [
            { en: 'Sandboxed Coding Agents', de: 'Coding-Agenten in Sandboxes' },
            { en: 'Architecture', de: 'Architektur' },
            { en: 'Access Control', de: 'Zugriffskontrolle' }
        ],
        links: [],
        summary: {
            en: 'I wanted coding agents to edit code and run tools without broad access to my development environment. I built a sandboxed workflow with OpenShell, keeping application keys and gateway administration on the host.',
            de: 'Ich wollte, dass Coding-Agenten Code ändern und Tools ausführen können, ohne weitreichenden Zugriff auf meine Entwicklungsumgebung zu erhalten. Mit OpenShell habe ich dafür eine Sandbox eingerichtet. Anwendungsschlüssel und Gateway-Verwaltung bleiben auf dem Host.'
        },
        content: { en: openshellEn, de: openshellDe }
    },
    'developer-platform': {
        company: 'JFrog',
        title: {
            en: 'Test automation for a developer platform',
            de: 'Testautomatisierung für eine Entwicklerplattform'
        },
        role: {
            en: 'QA Technical Lead',
            de: 'QA Technical Lead'
        },
        tags: ['Test Automation', 'DevOps', 'Quality at Scale'],
        links: [],
        summary: {
            en: 'The platform served roughly one billion downloads a month across 20 package formats. I built frontend and backend test automation and trained colleagues outside QA to run the tests.',
            de: 'Über die Plattform liefen rund eine Milliarde Downloads pro Monat für Softwarepakete in 20 Formaten. Ich automatisierte Frontend- und Backend-Tests und schulte Kolleginnen und Kollegen außerhalb der QA darin, die Tests selbst auszuführen.'
        },
        content: {
            en: jfrogEn,
            de: jfrogDe
        }
    },
    rag: {
        archived: true,
        title: {
            en: 'RAG Reliability Proof of Concept',
            de: 'Wie zuverlässig ist RAG?'
        },
        role: {
            en: 'AI Evaluation & Quality',
            de: 'KI-Evaluation & Qualität'
        },
        tags: ['RAG', 'Evaluation', 'Guardrails'],
        links: [],
        summary: {
            en: 'In 2024, I led a proof of concept with GPT-4 and Dify. We tested whether the assistant could find the right internal documentation and back up its answers with sources.',
            de: '2024 leitete ich einen Versuch mit GPT-4 und Dify. Wir prüften, ob der Assistent die passenden internen Dokumente fand und seine Antworten mit Quellen belegen konnte.'
        },
        content: {
            en: ragEn,
            de: ragDe
        }
    },
    homelab: {
        archived: true,
        title: {
            en: 'Private Infrastructure Lab',
            de: 'Privates Infrastruktur-Lab'
        },
        role: {
            en: 'Systems & AI Experimentation',
            de: 'System- & KI-Experimente'
        },
        tags: [{ en: 'Local AI', de: 'Lokale KI' }, 'Docker', 'Self-hosting'],
        links: [],
        summary: {
            en: 'I run a home lab to experiment with self-hosting, automation and local AI. I learned to keep the setup simple enough to restore when something breaks.',
            de: 'In meinem Heimlabor experimentiere ich mit Self-Hosting, Automatisierung und lokaler KI. Ich habe gelernt, das System so einfach zu halten, dass ich es im Fehlerfall wiederherstellen kann.'
        },
        content: {
            en: homelabEn,
            de: homelabDe
        }
    }
};
