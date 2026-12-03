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
import leadershipEn from '../archived_impact/leadership.md?raw';
import leadershipDe from '../archived_impact/leadership.de.md?raw';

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
            en: 'Comparing models and providers, measuring quality and review effort, and integrating the selected approach into staff workflows.',
            de: 'Modelle und Anbieter vergleichen, Qualität und Prüfaufwand messen und den gewählten Ansatz in die Arbeitsabläufe der Mitarbeitenden integrieren.'
        },
        content: { en: demoLogicEn, de: demoLogicDe }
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
        links: [{
            type: 'github',
            url: 'https://github.com/roygrssmn/openshell-dev-guide',
            label: { en: 'Explore the guide', de: 'Zum Leitfaden' }
        }],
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
    leadership: {
        archived: true,
        title: {
            en: 'Engineering Leadership',
            de: 'Engineering Leadership'
        },
        role: {
            en: 'Engineering Manager',
            de: 'Engineering Manager'
        },
        tags: ['Team Leadership', 'Product Delivery', 'Mentoring'],
        links: [],
        summary: {
            en: 'Earlier leadership work across two multidisciplinary product teams, with lessons in ownership, communication, and organizational change.',
            de: 'Frühere Führungsarbeit mit zwei multidisziplinären Produktteams – mit Erkenntnissen zu Verantwortung, Kommunikation und organisatorischem Wandel.'
        },
        content: {
            en: leadershipEn,
            de: leadershipDe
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
