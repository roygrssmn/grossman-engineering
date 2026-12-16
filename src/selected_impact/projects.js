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
            en: 'From messy public data to a live product',
            de: 'Von öffentlichen Rohdaten zum Live-Produkt'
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
            en: 'I designed, built and operate Demo Radar, a platform for Berlin demonstration data. I own the architecture, delivery, quality, and operations.',
            de: 'Ich habe Demo Radar konzipiert und entwickelt und betreibe die Plattform für Berliner Versammlungsdaten. Ich verantworte Architektur, Delivery, Qualität und Betrieb.'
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
            en: 'DemoLogic · AI Service Engineering',
            de: 'DemoLogic · KI-Service-Engineering'
        },
        role: { en: 'AI Service Engineering', de: 'KI-Service-Engineering' },
        tags: [
            { en: 'Model & Provider Evaluation', de: 'Modell- & Anbieterbewertung' },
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
            en: 'I built and deployed DemoLogic to suggest tags for Demo Radar. I compared language models with simpler baselines and evaluated precision, recall and coverage. Qwen and Gemini met all three targets on previously reviewed examples. Both fell short on recall when tested on fresh data. Suggestions require human approval before publication. A separate trial showed no clear time savings over manual tagging.',
            de: 'Ich habe DemoLogic entwickelt und in Betrieb genommen, um Tags für Demo Radar vorzuschlagen. Ich verglich Sprachmodelle mit einfacheren Verfahren und prüfte Präzision, Recall und Abdeckung. Bei bereits geprüften Beispielen erreichten Qwen und Gemini alle drei Ziele. Bei neuen Daten verfehlten beide das Recall-Ziel. Die Vorschläge müssen vor der Veröffentlichung von einem Menschen freigegeben werden. Ein separater Test zeigte keinen klaren Zeitvorteil gegenüber der manuellen Tagvergabe.'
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
        tags: ['Shift Left', 'Automation', 'SDLC'],
        links: [],
        summary: {
            en: 'Scaled a QA organisation from 1 to 20 and advanced Shift Left through a company-wide quality and automation strategy, helping shorten the release pipeline from four weeks to two.',
            de: 'Aufbau einer QA-Organisation von 1 auf 20 und Verankerung von Shift Left durch eine unternehmensweite Qualitäts- und Automatisierungsstrategie – als Beitrag zur Verkürzung der Release-Pipeline von vier auf zwei Wochen.'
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
            de: 'Ich leitete zwei Produktteams mit insgesamt zehn Personen aus Backend, Frontend, DevOps und QA. Ich coachte einzelne Teammitglieder, klärte Zuständigkeiten und half den Teams, die Prioritäten ihrer Roadmap mit den Geschäftszielen zu verbinden.'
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
            en: 'I designed and documented a local OpenShell workflow for coding agents, using one checkout per repository. I added configuration examples, startup helpers and recovery instructions, with real application keys and gateway administration kept on the host.',
            de: 'Ich habe einen lokalen OpenShell-Workflow für Coding-Agenten mit einem Checkout pro Repository entworfen und dokumentiert. Dazu habe ich Konfigurationsbeispiele, Startskripte und Anleitungen zur Wiederherstellung erstellt. Echte Anwendungsschlüssel und die Gateway-Administration bleiben auf dem Host.'
        },
        content: { en: openshellEn, de: openshellDe }
    },
    'developer-platform': {
        company: 'JFrog',
        title: {
            en: 'QA Automation at Platform Scale',
            de: 'QA-Automatisierung im Plattform-Maßstab'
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
            de: 'RAG-Reliability Proof of Concept'
        },
        role: {
            en: 'AI Evaluation & Quality',
            de: 'KI-Evaluation & Qualität'
        },
        tags: ['RAG', 'Evaluation', 'Guardrails'],
        links: [],
        summary: {
            en: 'A 2024 GPT-4/Dify proof of concept for internal documentation, examining retrieval, source grounding, and failure cases before considering production use.',
            de: 'Ein GPT-4/Dify-PoC aus dem Jahr 2024 für interne Dokumentation: Prüfung von Retrieval, Quellenbindung und Fehlerfällen vor einem möglichen Produktiveinsatz.'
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
            en: 'A private environment for experimenting with self-hosting, automation, local AI, and the operational trade-offs of owning the full stack.',
            de: 'Eine private Umgebung für Experimente mit Self-Hosting, Automatisierung, lokaler KI und den operativen Konsequenzen vollständiger technischer Verantwortung.'
        },
        content: {
            en: homelabEn,
            de: homelabDe
        }
    }
};
