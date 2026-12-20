import type { Locale } from './i18n';

export interface MetricItem {
  tag: string;
  value: string;
  label: Record<Locale, string>;
  accent: 'primary' | 'tertiary';
}

export interface SkillBar {
  label: string;
  percent: number;
}

export interface ExperienceItem {
  id: string;
  company: string;
  period: Record<Locale, string>;
  role: Record<Locale, string>;
  tags: string[];
  bullets: Record<Locale, string[]>;
}

export interface EducationItem {
  title: Record<Locale, string>;
  period: string;
  institution: Record<Locale, string>;
}

export interface CoreCredentialItem {
  title: Record<Locale, string>;
  meta: Record<Locale, string>;
  badge: string;
}

export type CertCategory = 'AI_DATA' | 'STRATEGY' | 'SECURITY' | 'PRODUCT';

export interface CertificationItem {
  name: string;
  org: string;
  year: string;
  cat: CertCategory;
}

export const EXECUTIVE_METRICS: MetricItem[] = [
  {
    tag: 'METRIC_01 // TENURE',
    value: '9+ YRS',
    label: { en: 'HARDWARE, AI & STRATEGY', es: 'HARDWARE, IA Y ESTRATEGIA' },
    accent: 'primary',
  },
  {
    tag: 'METRIC_02 // HARDWARE',
    value: '3,500+',
    label: { en: 'PCBS & SMART METERS DEPLOYED', es: 'TARJETAS Y MEDIDORES DESPLEGADOS' },
    accent: 'tertiary',
  },
  {
    tag: 'METRIC_03 // GOVERNANCE',
    value: 'ISO 29110',
    label: { en: 'ZERO AUDIT NON-CONFORMITIES', es: 'CERO NO CONFORMIDADES EN AUDITORÍA' },
    accent: 'primary',
  },
  {
    tag: 'METRIC_04 // CREDENTIALS',
    value: '65+',
    label: { en: 'INTERNATIONAL CERTIFICATIONS', es: 'CERTIFICACIONES INTERNACIONALES' },
    accent: 'tertiary',
  },
];

export const ENGINEERING_SKILLS: SkillBar[] = [
  { label: 'PYTHON // DATA & AUTOMATION', percent: 95 },
  { label: 'C# // .NET & AZURE AI', percent: 88 },
  { label: 'HARDWARE // PCB, IOT & C++', percent: 92 },
  { label: 'POWER BI // SQL & AZURE SYNAPSE', percent: 90 },
];

export const STRATEGY_SKILLS: SkillBar[] = [
  { label: 'PROJECT MGMT // AGILE & SCRUM', percent: 96 },
  { label: 'ISO/IEC 29110 & ITIL GOVERNANCE', percent: 95 },
  { label: 'PROCUREMENT & COST CONTROL', percent: 92 },
  { label: 'B2B CONSULTING & STAKEHOLDERS', percent: 94 },
];

export const CORE_SPECIALTIES: string[] = [
  'PHOTOVOLTAIC_IOT',
  'SMART_METERING',
  'CYBERSECURITY_NIST',
  'FORTINET_ZERO_TRUST',
  'AI_WORKFLOWS',
  'MECE_MCKINSEY',
  'LEAN_SIX_SIGMA',
  '3D_PRINTING_PLA',
  'HUBSPOT_CRM',
  'JIRA_KANBAN',
  'PUBLIC_TENDERS',
  'UX_UI_SYSTEMS',
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'EXP_01',
    company: 'GECKORP INC',
    period: { en: 'SEP 2023 – PRESENT', es: 'SEP 2023 – ACTUALIDAD' },
    role: { en: 'Project Coordinator', es: 'Coordinador de Proyectos' },
    tags: ['IoT', 'AI', 'Data Mining', 'Procurement', 'Risk Mgmt'],
    bullets: {
      en: [
        'Led client management and requirements gathering to define hardware/software solutions (IoT, databases, data mining, AI), achieving precise scope definition and reducing late-stage changes by 40%.',
        'Planned and coordinated end-to-end project lifecycles, schedules, milestones, and maintenance deliveries, achieving 90% on-time delivery and >95% client satisfaction.',
        'Orchestrated commercial negotiations and procurement management with competitive suppliers, optimizing purchasing costs by 32% and keeping budget variance below 12% across all managed projects.',
        'Implemented a comprehensive administrative and operational documentation system with periodic audits (zero negative compliance findings), reducing critical incidents by 35% and leading dispute-free contract settlements.',
      ],
      es: [
        'Lideré la gestión de clientes y el levantamiento de requisitos para definir soluciones de hardware/software (IoT, bases de datos, minería de datos e IA), reduciendo cambios tardíos de alcance en un 40%.',
        'Planifiqué y coordiné los proyectos de extremo a extremo (cronograma, recursos, mantenimientos y entregas), cumpliendo el 90% de los plazos comprometidos y superando el 95% en satisfacción del cliente.',
        'Orquesté negociaciones comerciales y gestión de adquisiciones con proveedores competitivos, optimizando los costos de compras en un 32% y manteniendo la desviación presupuestaria por debajo del 12%.',
        'Implementé un sistema integral de documentación administrativa/operativa y auditorías periódicas (cero hallazgos negativos), reduciendo incidentes críticos en un 35% y liderando la liquidación contractual sin disputas.',
      ],
    },
  },
  {
    id: 'EXP_02',
    company: 'SASOFTCO',
    period: { en: 'AUG 2025 – OCT 2025', es: 'AGO 2025 – OCT 2025' },
    role: { en: 'Technology Consultant', es: 'Consultor de Tecnología' },
    tags: ['HubSpot CRM', 'B2B Consulting', 'VR/AR/VX', 'Bilingual EN/ES', 'KPIs'],
    bullets: {
      en: [
        'Led commercial pipeline management via HubSpot CRM, qualifying strategic leads and coordinating bilingual (EN/ES) communications with US and Asian markets, increasing consulting conversion by 40% and expanding the prospect portfolio by 50%.',
        'Orchestrated the redesign and standardization of technical and commercial documentation (Canva, Affinity) and audiovisual content for VR, VX, AR, and digital transformation proposals, reducing repetitive inquiries by 30%.',
        'Represented the brand at technology conferences and facilitated technical scope-definition consultancies, securing 4 strategic contracts and reducing delivery-expectation gaps by 20%.',
        'Implemented a weekly KPI tracking and retrospective system on Google Workspace and Microsoft 365, decreasing recurring process non-compliance by 24%.',
      ],
      es: [
        'Lideré la gestión del pipeline comercial en CRM HubSpot y la comunicación bilingüe (EN/ES) para mercados de EE. UU. y Asia, incrementando la conversión a consultoría en 40% y ampliando el portafolio potencial en 50%.',
        'Orquesté el rediseño y estandarización de la documentación comercial y técnica (Canva, Affinity) y contenido audiovisual para propuestas de VR, VX, AR y trámites digitales, reduciendo consultas repetitivas en 30%.',
        'Representé a la marca en conferencias tecnológicas y facilité consultorías de definición de alcance, logrando la firma de 4 contratos estratégicos y reduciendo en 20% las brechas entre lo solicitado y lo entregado.',
        'Implementé un sistema de seguimiento de KPIs y retrospectivas semanales en Google Drive y Microsoft 365, disminuyendo los incumplimientos recurrentes en un 24%.',
      ],
    },
  },
  {
    id: 'EXP_03',
    company: 'ENERTEC LATINOAMÉRICA',
    period: { en: 'NOV 2024 – DEC 2024', es: 'NOV 2024 – DIC 2024' },
    role: { en: 'Head of Technical Support', es: 'Jefe de Soporte Técnico' },
    tags: ['ITIL', 'Solar & IoT', 'Smart Metering', 'Python & C++', 'Jira Kanban'],
    bullets: {
      en: [
        'Monitored and optimized support ticket lifecycles via Zoho Desktop (ITIL) and Jira Kanban boards, improving customer satisfaction by 30%, cutting Mean Time to Resolution (MTTR) by 60%, and reducing cycle time by 30%.',
        'Coordinated the field deployment of 800 smart meters in Arauca within 6 weeks (8% schedule variance) and led the assembly/certification of 46 industrial meters for Ceelva S.A.S. E.S.P. in Vaupés with zero audit defects.',
        'Negotiated with certification bodies in Bogotá to reduce costs by 40% and lead times by 90 days, while managing the Villavicencio–Bogotá–Arauca–Guainía supply chain with 100% on-site material availability.',
        'Developed diagnostic and performance reporting automation scripts in Python and C++, increasing support team efficiency by 40% and maintaining 85% uptime across solar panels, batteries, meters, and connectivity.',
      ],
      es: [
        'Monitoricé y optimicé el ciclo de vida de tickets en Zoho Desktop (ITIL) y tableros Kanban en Jira, mejorando la satisfacción del cliente en 30%, reduciendo el tiempo medio de resolución (MTTR) en 60% y el tiempo de ciclo en 30%.',
        'Coordiné el despliegue de 800 medidores inteligentes en Arauca en 6 semanas (desviación del 8%) y lideré el ensamblaje y certificación de 46 medidores industriales para Ceelva S.A.S. E.S.P. en Vaupés con cero defectos.',
        'Negocié con entidades certificadoras en Bogotá reduciendo costos en 40% y plazos en 90 días, y administré la cadena de suministro Villavicencio–Bogotá–Arauca–Guainía con 100% de disponibilidad en sitio.',
        'Desarrollé scripts de automatización en Python y C++ para diagnóstico proactivo y reportes de rendimiento, incrementando la eficiencia del equipo en 40% y garantizando un uptime del 85% en sistemas solares e IoT.',
      ],
    },
  },
  {
    id: 'EXP_04',
    company: 'ENERTEC LATINOAMÉRICA',
    period: { en: 'NOV 2023 – MAR 2024', es: 'NOV 2023 – MAR 2024' },
    role: { en: 'Support Analyst & Hardware Developer', es: 'Analista de Soporte y Desarrollador de Hardware' },
    tags: ['PCB Production', 'Hardware QA', 'Photovoltaic Systems', 'Certification'],
    bullets: {
      en: [
        'Led the design and production lifecycle of 3,500 electronic circuit boards (core metering component) and coordinated the field deployment of 1,800 units, ensuring 96% operational reliability and eliminating root-cause hardware failures.',
        'Orchestrated the end-to-end certification of 1,600 smart meters in Bogotá as single point of contact, achieving 100% device approval within 120 days.',
        'Managed predictive and corrective maintenance for 400 solar systems across the Colombian Llanos and 10 critical infrastructures (8 industries, Villavicencio Airport, and National Spectrum Agency - ANE), achieving 100% SLA compliance and reducing travel costs by 60%.',
      ],
      es: [
        'Lideré el diseño y la producción de 3,500 tarjetas electrónicas para sistemas de medición y coordiné la implementación de 1,800 unidades en campo, asegurando el 96% de funcionalidad y eliminando fallos de raíz.',
        'Orquesté el proceso integral de certificación de 1,600 medidores en Bogotá como único punto de contacto, logrando el 100% de aprobación en 120 días.',
        'Administré el mantenimiento predictivo y correctivo de 400 sistemas solares en el llano colombiano y 10 infraestructuras críticas (8 industrias, Aeropuerto de Villavicencio y Agencia Nacional del Espectro), cumpliendo el 100% de los SLAs y reduciendo costos de desplazamiento en 60%.',
      ],
    },
  },
  {
    id: 'EXP_05',
    company: 'SASOFTCO',
    period: { en: 'SEP 2022 – JUL 2023', es: 'SEP 2022 – JUL 2023' },
    role: { en: 'Product Owner', es: 'Product Owner' },
    tags: ['ISO/IEC 29110', 'Agile Scrum', 'Simulation Systems', 'Saab & Defense Stakeholders'],
    bullets: {
      en: [
        'Managed the complete product roadmap, sprint planning, and backlog prioritization for a 6-developer engineering team under ISO/IEC 29110 governance, increasing sprint-over-sprint delivery velocity by 15%.',
        'Led bilingual communication and high-profile stakeholder management (Colombian Government, National Army, and Saab executives) via technical workshops with simultaneous translation, eliminating rework from misalignment.',
        'Orchestrated product QA and acceptance validation for state simulation systems, reducing minor production bugs by 40% and critical defects by 10% with zero internal audit findings.',
      ],
      es: [
        'Gestioné la ejecución completa del roadmap del producto, planificación de sprints y priorización del backlog para un equipo de 6 desarrolladores bajo norma ISO/IEC 29110, incrementando la velocidad de entrega un 15% sprint a sprint.',
        'Lideré la comunicación bilingüe y gestión de stakeholders de alto perfil (Gobierno de Colombia, Ejército y directivos de Saab) con traducción simultánea en talleres técnicos, eliminando reprocesos.',
        'Orquesté el aseguramiento de calidad (QA) del sistema de simulación estatal, reduciendo errores leves en 40% y graves en 10% en producción, logrando auditorías internas sin hallazgos.',
      ],
    },
  },
  {
    id: 'EXP_06',
    company: 'SASOFTCO',
    period: { en: 'NOV 2021 – AUG 2022', es: 'NOV 2021 – AGO 2022' },
    role: { en: 'Head of Procurement', es: 'Jefe de Compras' },
    tags: ['Procurement', 'Public Tenders', 'Supply Chain', 'Vendor Rating'],
    bullets: {
      en: [
        'Led end-to-end Procurement Management and implemented an objective supplier qualification system, reducing supply delays by 25% and accelerating incident response times by 31%.',
        'Managed legal and technical documentation for state bidding processes, increasing public contract award success rates by 70% while maintaining just-in-time inventory traceability.',
      ],
      es: [
        'Lideré el proceso de adquisiciones (Procurement) de extremo a extremo e implementé un sistema riguroso de evaluación de proveedores, reduciendo retrasos en 25% y acelerando tiempos de respuesta en 31%.',
        'Gestioné la documentación legal y técnica para licitaciones estatales, aumentando la tasa de éxito en adjudicación de contratos públicos en un 70% con control de inventario justo a tiempo.',
      ],
    },
  },
  {
    id: 'EXP_07',
    company: 'SM INGENIERÍA',
    period: { en: 'OCT 2020 – NOV 2021', es: 'OCT 2020 – NOV 2021' },
    role: { en: 'Founder & Technical Director', es: 'Fundador' },
    tags: ['Entrepreneurship', 'Scope Architecture', 'B2B Sales', 'Legal & IP'],
    bullets: {
      en: [
        'Founded the company, managing legal incorporation, trademark registration, digital commercial strategy, and supplier procurement end-to-end.',
        'Led commercial negotiations and implemented structured requirement cards for scope traceability, securing 9 service contracts with zero scope creep.',
      ],
      es: [
        'Fundé la empresa gestionando la constitución legal, registro de marca, estrategia comercial digital y adquisiciones de extremo a extremo.',
        'Lideré las negociaciones comerciales e implementé tarjetas de requerimientos para trazabilidad de alcance, firmando 9 contratos de servicio sin desvíos.',
      ],
    },
  },
  {
    id: 'EXP_08',
    company: 'INSTITUCIÓN ESPÍRITU SANTO',
    period: { en: 'AUG 2019 – MAR 2020', es: 'AGO 2019 – MAR 2020' },
    role: { en: 'Robotics & Programming Professor', es: 'Profesor de Robótica' },
    tags: ['Educational Robotics', 'Bilingual Curriculum', 'National Champions'],
    bullets: {
      en: [
        'Designed and executed the bilingual robotics and programming curriculum (grades 1st–11th), managing stakeholder expectations and increasing parent satisfaction by 60%.',
        'Directed competitive robotics teams as structured engineering projects, winning 1st Place in the Meta Departmental Tournament, the Colombian National Championship, and qualifying for an international competition in the United States.',
      ],
      es: [
        'Diseñé y ejecuté el roadmap curricular bilingüe de robótica y programación (1.º a 11.º grado), elevando la satisfacción de los padres de familia en un 60%.',
        'Coordiné la preparación del equipo de robótica por hitos de ingeniería, obteniendo el 1.er lugar departamental en el Meta, el Campeonato Nacional en Colombia y la clasificación a competencia internacional en Estados Unidos.',
      ],
    },
  },
  {
    id: 'EXP_09',
    company: 'CENTRO DE INVESTIGACIÓN Y DESARROLLO TECNOLÓGICO DE LOS LLANOS',
    period: { en: 'JAN 2019 – DEC 2019', es: 'ENE 2019 – DIC 2019' },
    role: { en: 'Project & Technical Support Lead', es: 'Líder de Proyectos y Soporte Técnico' },
    tags: ['ISO/IEC 29110', 'MinCiencias', 'Logical Framework', 'IT Infrastructure'],
    bullets: {
      en: [
        'Formulated and managed state R&D projects using Logical Framework methodology, winning 12 public project awards and achieving official Research Center accreditation before the Ministry of Science (MinCiencias).',
        'Orchestrated the full implementation and audit certification of ISO/IEC 29110 with zero non-conformities.',
        'Managed IT infrastructure provisioning, security audits, and training programs, reducing unplanned downtime by 50% and onboarding incidents by 30%.',
      ],
      es: [
        'Lideré la planificación y gestión de proyectos estatales con metodología de Marco Lógico, logrando la adjudicación de 12 proyectos y la acreditación oficial ante el Ministerio de Ciencias (MinCiencias).',
        'Orquesté la implementación y certificación de calidad bajo la norma ISO/IEC 29110 con cero no conformidades en auditoría.',
        'Administré la infraestructura TI, diagnósticos de seguridad y programas de capacitación, reduciendo el tiempo de inactividad (downtime) en 50% e incidencias de onboarding en 30%.',
      ],
    },
  },
  {
    id: 'EXP_10',
    company: 'CENTRO DE INVESTIGACIÓN Y DESARROLLO TECNOLÓGICO DE LOS LLANOS',
    period: { en: 'JUL 2017 – DEC 2018', es: 'JUL 2017 – DIC 2018' },
    role: { en: 'Hardware Developer', es: 'Desarrollador de Hardware' },
    tags: ['Hardware Design', 'IP Registration', '3D Printing', 'MinCiencias R&D'],
    bullets: {
      en: [
        'Directed foundational hardware schematics, protocols, QA testing, and intellectual property registration (trademark, software, product), reducing subsequent redesigns by 20%.',
        'Coordinated additive manufacturing (3D printing) for rapid prototyping, cutting prototyping costs by 50%, and deployed physical security/access control infrastructures.',
      ],
      es: [
        'Dirigí el diseño básico de hardware, pruebas de calidad y el registro integral de propiedad intelectual (marca, software y producto), reduciendo rediseños posteriores en un 20%.',
        'Coordiné la manufactura aditiva (impresión 3D) para prototipos reduciendo costos en un 50%, y gestioné proyectos de instalación de cámaras y control de acceso.',
      ],
    },
  },
  {
    id: 'EXP_11',
    company: 'C.G.H. INGENIERÍA & SOLUCIONES',
    period: { en: 'JAN 2016 – JUL 2017', es: 'ENE 2016 – JUL 2017' },
    role: { en: 'Hardware Developer & Laboratory Assistant', es: 'Desarrollador de Hardware y Asistente de Laboratorio' },
    tags: ['Microcontrollers', 'Hardware Specs', 'Unillanos & MinTIC R&D'],
    bullets: {
      en: [
        'Led hardware specification design, validation testing, and traceable technical documentation, reducing adjustment times by 20% and incident resolution times by 50%.',
        'Managed laboratory equipment inventory (100% availability for scheduled sessions) and contributed to joint research initiatives with Universidad de los Llanos and MinTIC.',
      ],
      es: [
        'Lideré el diseño técnico de especificaciones de hardware, pruebas de validación y documentación trazable, reduciendo tiempos de ajuste en 20% y resolución de incidencias en 50%.',
        'Gestioné el inventario y soporte de laboratorio (100% de disponibilidad en prácticas) y colaboré en proyectos de investigación con la Universidad de los Llanos y el Ministerio TIC.',
      ],
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    title: { en: 'Electronic Engineering', es: 'Ingeniería Electrónica' },
    period: '2012 – 2016',
    institution: {
      en: 'Universidad de los Llanos — Villavicencio, Colombia',
      es: 'Universidad de los Llanos — Villavicencio, Colombia',
    },
  },
  {
    title: { en: 'McKinsey Forward Program', es: 'Programa Forward de McKinsey.org' },
    period: '2026',
    institution: {
      en: 'McKinsey.org — MECE Problem Solving, Pyramid Communication & Data-Driven Decisions',
      es: 'McKinsey.org — Resolución Estructurada (MECE), Comunicación Piramidal y Decisiones con Datos',
    },
  },
  {
    title: { en: 'Misión TIC 2022 — Full Stack Programming', es: 'Misión TIC 2022 — Programación Full Stack' },
    period: '2020',
    institution: {
      en: 'Universidad Nacional de Colombia — Python, Java, C#, .NET, SQL, Azure, MVC',
      es: 'Universidad Nacional de Colombia — Python, Java, C#, .NET, SQL, Azure, MVC',
    },
  },
  {
    title: { en: 'IdeaBoosterLab — Startup & Venture Design', es: 'IdeaBoosterLab — Diseño de Negocios y Startups' },
    period: '2023',
    institution: {
      en: 'Universidad de los Andes & Bocconi University — Lean Startup, BMC, MVP Validation',
      es: 'Universidad de los Andes & Bocconi University — Lean Startup, BMC, Validación MVP',
    },
  },
];

export const CORE_CREDENTIALS: CoreCredentialItem[] = [
  {
    title: { en: 'Google Project Management Professional', es: 'Gestión de Proyectos de Google' },
    meta: { en: 'GOOGLE // COURSERA (2023)', es: 'GOOGLE // COURSERA (2023)' },
    badge: 'AGILE_PM',
  },
  {
    title: { en: 'Google IT Support & Cybersecurity Foundations', es: 'Soporte de TI y Fundamentos de Ciberseguridad de Google' },
    meta: { en: 'GOOGLE // COURSERA (2024)', es: 'GOOGLE // COURSERA (2024)' },
    badge: 'IT_SEC',
  },
  {
    title: { en: 'Fortinet Certified Fundamentals Cybersecurity', es: 'Fortinet Certified Fundamentals Cybersecurity' },
    meta: { en: 'FORTINET // ZERO TRUST & NGFW (2026)', es: 'FORTINET // ZERO TRUST Y NGFW (2026)' },
    badge: 'FCF_SEC',
  },
  {
    title: { en: 'IBM Project Management, Cybersecurity & Emerging Tech', es: 'IBM Project Management, Ciberseguridad y Tech Emergente' },
    meta: { en: 'IBM // WATSONX, QUANTUM & NIST (2024–2026)', es: 'IBM // WATSONX, QUANTUM Y NIST (2024–2026)' },
    badge: 'IBM_CERT',
  },
  {
    title: { en: 'Scrum Foundation (SFPC™) & Lean Six Sigma (LSSWBPC)', es: 'Scrum Foundation (SFPC™) y Lean Six Sigma (LSSWBPC)' },
    meta: { en: 'CERTIPROF // INTERNATIONAL', es: 'CERTIPROF // INTERNACIONAL' },
    badge: 'GOVERNANCE',
  },
  {
    title: { en: 'EF SET English Certificate — B2 Upper Intermediate', es: 'EF SET English Certificate — B2 Intermedio Superior' },
    meta: { en: 'BILINGUAL NEGOTIATION & SIMULTANEOUS TRANSLATION', es: 'NEGOCIACIÓN BILINGÜE Y TRADUCCIÓN SIMULTÁNEA' },
    badge: 'EN_B2',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { name: 'McKinsey Forward Program (MECE, Pyramid Communication, Data Decisions)', org: 'McKinsey.org', year: '2026', cat: 'STRATEGY' },
  { name: 'Reinvención Gerencial en Sistemas Complejos (Kotter, ADKAR, BSC)', org: 'CCI France Colombia & SENA', year: '2026', cat: 'STRATEGY' },
  { name: 'Transformación Empresarial Inteligente (Roadmaps Digitales, BMC)', org: 'AHK Colombia (Cámara Colombo-Alemana)', year: '2026', cat: 'STRATEGY' },
  { name: 'Project Management Fundamentals & Digital Mindset', org: 'IBM', year: '2026', cat: 'STRATEGY' },
  { name: 'Gestión de Proyectos de Google (Agile, Scrum, Cost & Risk Mgmt)', org: 'Google / Coursera', year: '2023', cat: 'STRATEGY' },
  { name: 'Cómo Resolver Problemas y Tomar Decisiones con Eficacia', org: 'University of California, Irvine', year: '2024', cat: 'STRATEGY' },
  { name: 'Liderazgo Consciente para Resultados Impactantes (OKRs, ADKAR)', org: 'AHK Colombia', year: '2025', cat: 'STRATEGY' },
  { name: 'Modelos Efectivos de Sostenibilidad y Crecimiento Empresarial (ESG, GRI)', org: 'British & Colombian Chamber of Commerce', year: '2023', cat: 'STRATEGY' },
  { name: 'Tecnología para Gerentes y Directores & Curso Profesional de Scrum', org: 'Platzi', year: '2023', cat: 'STRATEGY' },
  { name: 'Cultura Organizacional, Gestión Documental (ISO 15489) & Toma de Decisiones', org: 'Platzi', year: '2023', cat: 'STRATEGY' },

  { name: 'Explore Emerging Tech (watsonx, Quantum, Qiskit, Edge Computing)', org: 'IBM', year: '2026', cat: 'AI_DATA' },
  { name: 'Master Class Trabaja Mejor con IA (M365 Copilot & Copilot Studio AI-3025)', org: 'Intelligent Training / Microsoft', year: '2026', cat: 'AI_DATA' },
  { name: 'IA Workflows (ChatGPT-5, Make, Vibe Coding, Custom GPTs)', org: 'BIG School', year: '2026', cat: 'AI_DATA' },
  { name: 'Modern Data Warehouse Analytics in Microsoft Azure (Synapse, Spark, Databricks)', org: 'Microsoft & Coursera', year: '2024', cat: 'AI_DATA' },
  { name: 'Introduction to Artificial Intelligence (AI) & Responsible LLMs', org: 'IBM & Coursera', year: '2024', cat: 'AI_DATA' },
  { name: 'Master Power BI Microsoft (DAX, Power Query, Microsoft Fabric)', org: 'Intelligent Training', year: '2024', cat: 'AI_DATA' },
  { name: 'Apps de Inteligencia Artificial con C# y Azure (.NET, Semantic Kernel, GPT-4)', org: 'Código Facilito', year: '2024', cat: 'AI_DATA' },
  { name: 'SinergIA con la Tecnología: Introducción a IA & Azure Cognitive Services', org: 'Microsoft', year: '2024', cat: 'AI_DATA' },
  { name: 'Programación Analítica de Datos (Python, Pandas, NumPy, SQL, Power BI)', org: 'CCI France Colombia & SENA', year: '2023', cat: 'AI_DATA' },
  { name: 'Fundamentos de IA para Data/ML, Ética de Datos (SHAP/LIME) & Prompt Engineering', org: 'Platzi', year: '2023', cat: 'AI_DATA' },

  { name: 'Fortinet Certified Fundamentals Cybersecurity (FortiGate, Zero Trust, SD-WAN)', org: 'Fortinet', year: '2026', cat: 'SECURITY' },
  { name: 'Artificial Intelligence and Cybersecurity Essentials (Zero Trust & AI Defense)', org: 'Hewlett Packard Enterprise (HPE)', year: '2026', cat: 'SECURITY' },
  { name: 'Cybersecurity Fundamentals (NIST, SIEM, PKI, AES/RSA, IAM)', org: 'IBM', year: '2026', cat: 'SECURITY' },
  { name: 'Soporte de Tecnologías de la Información de Google (Cloud, Hardening, Networks)', org: 'Google / Coursera', year: '2024', cat: 'SECURITY' },
  { name: 'Fundamentos de la Ciberseguridad (SIEM, Threat Mgmt, Network Analysis)', org: 'Google / Coursera', year: '2024', cat: 'SECURITY' },
  { name: 'Apropiación de Conceptos en Ciberseguridad (NIST, Habeas Data Ley 1581)', org: 'SENA', year: '2026', cat: 'SECURITY' },
  { name: 'Seguridad Informática para Equipos Técnicos (ISO 27001, OWASP, NIST)', org: 'Platzi', year: '2023', cat: 'SECURITY' },

  { name: 'Crea, Diseña y Vende con IA (Runway ML, Canva AI, Digital Sales Strategy)', org: 'iNNpulsa Colombia', year: '2025', cat: 'PRODUCT' },
  { name: 'Expansión Comercial Basada en Social Selling (Sales Navigator, HubSpot)', org: 'British & Colombian Chamber of Commerce', year: '2025', cat: 'PRODUCT' },
  { name: 'Marketing 360° (Meta Business Suite, Google Analytics, AI Marketing)', org: 'Microsoft & Eidos Global', year: '2024', cat: 'PRODUCT' },
  { name: 'Marketing Disruptivo en Puntos de Venta (AR, Phygital, Customer Journey)', org: 'CCI France Colombia & SENA', year: '2023', cat: 'PRODUCT' },
  { name: 'Design Sprint Aplicado, Design Thinking, 5 Leyes de UX/UI & Innovación de Producto', org: 'Platzi', year: '2023', cat: 'PRODUCT' },
  { name: 'Business Model Canvas, Modelos de Negocio, Storytelling & Ventas B2B', org: 'Platzi', year: '2023', cat: 'PRODUCT' },
  { name: 'Innovación Educativa & Procesos Formativos con Inclusión (DUA, Gamificación)', org: 'CCI France Colombia & SENA', year: '2023', cat: 'PRODUCT' },
];
