import type { Locale } from './i18n';

export type ProjectCategory = 'hardware' | 'software' | 'ai' | 'sustainability';
export type ProjectSchematic = 'pv-iot' | 'iso-sim' | 'industrial-iot' | 'additive-3d';

export interface ProjectCase {
  refId: string;
  year: string;
  schematic: ProjectSchematic;
  categories: ProjectCategory[];
  featured: boolean;
  repoUrl?: string;
  title: Record<Locale, string>;
  domain: Record<Locale, string>;
  summary: Record<Locale, string>;
  metrics: Record<Locale, string[]>;
  stack: string[];
  tags: string[];
}

export const PROJECTS: ProjectCase[] = [
  {
    refId: 'REF_001',
    year: '2023–2024',
    schematic: 'pv-iot',
    categories: ['hardware', 'sustainability', 'software'],
    featured: true,
    repoUrl: 'https://github.com/miguelamejias/pv-report-automation',
    title: {
      en: 'ENERTEC Photovoltaic & Smart Metering Infrastructure',
      es: 'Infraestructura Fotovoltaica y Medición Inteligente ENERTEC',
    },
    domain: {
      en: 'Sustainability + IoT Telemetry',
      es: 'Sostenibilidad + Telemetría IoT',
    },
    summary: {
      en: 'End-to-end hardware lifecycle, field deployment, certification, and automated diagnostic scripting for solar arrays and smart power meters across remote Colombian regions.',
      es: 'Ciclo de vida completo de hardware, despliegue en campo, certificación y automatización de diagnósticos para sistemas solares y medidores inteligentes en zonas remotas de Colombia.',
    },
    metrics: {
      en: ['3,500+ PCBs designed & produced', '800 smart meters deployed in 6 wks', 'MTTR reduced by 60% via Python/C++'],
      es: ['3,500+ tarjetas electrónicas producidas', '800 medidores desplegados en 6 sem.', 'MTTR reducido 60% con Python/C++'],
    },
    stack: ['PYTHON', 'C++', 'IOT TELEMETRY', 'ITIL / ZOHO', 'JIRA KANBAN'],
    tags: ['Hardware', 'Photovoltaic', 'Automation'],
  },
  {
    refId: 'REF_002',
    year: '2022–2023',
    schematic: 'iso-sim',
    categories: ['software'],
    featured: true,
    title: {
      en: 'ISO/IEC 29110 Defense & Simulation Governance',
      es: 'Gobernanza ISO/IEC 29110 para Simulación y Defensa',
    },
    domain: {
      en: 'Software Governance + Product Ownership',
      es: 'Gobernanza de Software + Product Ownership',
    },
    summary: {
      en: 'Directed roadmap, backlog prioritization, QA validation, and bilingual executive alignment across a 6-developer team delivering simulation software for Colombian Government, Army, and Saab stakeholders.',
      es: 'Dirección de roadmap, priorización de backlog, QA y alineación ejecutiva bilingüe para un equipo de 6 desarrolladores en proyectos de simulación junto al Gobierno de Colombia, Ejército y Saab.',
    },
    metrics: {
      en: ['Zero audit non-conformities', 'Minor production bugs down 40%', 'Delivery velocity up 15%/sprint'],
      es: ['Cero no conformidades en auditoría', 'Errores leves reducidos en 40%', 'Velocidad de entrega +15%/sprint'],
    },
    stack: ['ISO/IEC 29110', 'SCRUM', 'QA TRACEABILITY', 'EN/ES WORKSHOPS'],
    tags: ['Governance', 'Simulation', 'Bilingual'],
  },
  {
    refId: 'REF_003',
    year: '2023–PRESENT',
    schematic: 'industrial-iot',
    categories: ['hardware', 'ai', 'software'],
    featured: false,
    title: {
      en: 'GeckoCorp Industrial IoT & AI Delivery Architecture',
      es: 'Arquitectura de Entrega IoT e IA Industrial GeckoCorp',
    },
    domain: {
      en: 'Hardware + AI Systems Delivery',
      es: 'Entrega de Sistemas Hardware + IA',
    },
    summary: {
      en: 'Requirements translation, commercial procurement, risk governance, and contract closure for custom hardware/software solutions combining IoT nodes, databases, data mining, and AI.',
      es: 'Traducción de requisitos, gestión de adquisiciones, control de riesgos y cierre contractual para soluciones a medida que integran IoT, bases de datos, minería de datos e IA.',
    },
    metrics: {
      en: ['Late scope changes down 40%', 'Procurement costs cut by 32%', '>95% client satisfaction score'],
      es: ['Cambios tardíos reducidos en 40%', 'Costos de compra optimizados 32%', '>95% de satisfacción del cliente'],
    },
    stack: ['IOT ARCHITECTURE', 'DATA MINING', 'AI WORKFLOWS', 'PROCUREMENT'],
    tags: ['Strategy', 'IoT + AI', 'Cost Control'],
  },
  {
    refId: 'REF_004',
    year: '2017–2019',
    schematic: 'additive-3d',
    categories: ['hardware', 'sustainability'],
    featured: false,
    title: {
      en: 'Additive Prototyping & MinCiencias R&D Center',
      es: 'Prototipado Aditivo y Acreditación I+D MinCiencias',
    },
    domain: {
      en: 'Additive Manufacturing + R&D Governance',
      es: 'Manufactura Aditiva + Gobernanza I+D',
    },
    summary: {
      en: 'Structured hardware schematics, intellectual property registration, biodegradable PLA 3D prototyping, and Logical Framework R&D proposals leading to official MinCiencias accreditation.',
      es: 'Estructuración de esquemas electrónicos, propiedad intelectual, prototipado 3D en PLA biodegradable y formulación de proyectos Marco Lógico para acreditación oficial ante MinCiencias.',
    },
    metrics: {
      en: ['Prototyping costs reduced by 50%', '12 public R&D projects awarded', 'Hardware redesigns cut by 20%'],
      es: ['Costos de prototipado reducidos 50%', '12 proyectos públicos adjudicados', 'Rediseños de hardware -20%'],
    },
    stack: ['PLA 3D PRINTING', 'HARDWARE QA', 'LOGICAL FRAMEWORK', 'IP REGISTRATION'],
    tags: ['3D Prototyping', 'R&D', 'Sustainability'],
  },
];
