// Content for the personal page (/fer). Facts come from the previous personal portfolio and the home page data.
import { type L } from './home';
const l = (es: string, en: string): L => ({ es, en });

export const FER_LINKS = {
  // Set to the PDF path (e.g. '/fer/cv.pdf', file in public/fer/) to show the download buttons.
  cv: '' as string,
  mail: 'mailto:fernandoperezgonzalez01@gmail.com',
  linkedin: 'https://www.linkedin.com/in/fernandopgonzalez',
  github: 'https://github.com/Rimuru022',
};

export const FER_NAV = [
  { k: 'laboratorio', t: l('Laboratorio', 'Lab') },
  { k: 'casos', t: l('Proyectos', 'Projects') },
  { k: 'experiencia', t: l('Experiencia', 'Experience') },
  { k: 'capacidades', t: l('Habilidades', 'Skills') },
  { k: 'contacto', t: l('Contacto', 'Contact') },
];

// Lab: the public demos anyone can try. Title, description, metric and link come from each case's data.
export const FER_LAB = {
  kicker: l('Laboratorio', 'Lab'),
  title: l('Demos que puedes', 'Demos you can'),
  accent: l('probar ahora', 'try right now'),
  lead: l('Problemas de operación resueltos de punta a punta, con datos sintéticos: sin cuenta y sin documentos propios.',
    'Operations problems solved end to end, with synthetic data: no account and no documents of your own.'),
  slugs: ['originacion-arrendamiento', 'analitica-arrendadora', 'auditoria-valor-aduanero'],
  demo: l('Probar la demo', 'Try the demo'),
  read: l('Leer el caso', 'Read the case'),
};

export const FER_HERO = {
  name: 'Fernando Pérez González',
  kicker: l('Ingeniero de integración y DataOps · Remoto desde México (CST) · Autorizado para trabajar en EE.UU.',
    'Integration & DataOps Engineer · Remote from Mexico (CST) · U.S. work authorized'),
  pre: l('Automatizo', 'I automate'),
  words: [l('reportes', 'reporting'), l('integraciones', 'integrations'), l('flujos con IA', 'AI workflows'), l('datos de SAP', 'SAP data')],
  lead: l('Cierro la brecha entre procesos de negocio desordenados y datos confiables. Automatizo desde 2020: automatización de backend, arquitectura de BI y flujos de operaciones.',
    'I bridge the gap between messy business processes and deterministic data. Automating since 2020: backend automation, BI architecture and operations workflows.'),
  cv: l('Descargar CV (PDF, en inglés)', 'Download CV (PDF)'),
  work: l('Ver proyectos', 'See projects'),
  trust: l('EXPERIENCIA EN', 'EXPERIENCE AT'),
};

export const EXPERIENCE = [
  {
    role: l('Desarrollador de automatización e integración de IA', 'Automation & AI Integration Developer'),
    company: l('Independiente', 'Freelance'),
    period: l('Ene 2026 - Presente', 'Jan 2026 - Present'),
    bullets: [
      l('Sistema en n8n y Python que recibe formularios por webhooks y los enriquece con modelos de Perplexity, Claude y OpenAI para dar contexto del cliente al equipo.',
        'n8n and Python system that receives form responses via webhooks and enriches them with Perplexity, Claude and OpenAI models to brief the team on each client.'),
      l('Registro automático de datos enriquecidos y avisos en Slack, reduciendo la investigación manual.',
        'Automatic storage of enriched records with Slack notifications, reducing manual research time.'),
    ],
  },
  {
    role: l('Arquitecto de soluciones en la nube (becario)', 'Cloud Solutions Architect (Intern)'),
    company: l('Huawei Cloud', 'Huawei Cloud'),
    period: l('Nov 2025 - May 2026', 'Nov 2025 - May 2026'),
    bullets: [
      l('Pipelines serverless (FunctionGraph) que envían logs de OBS a SIEMs (Splunk y Wazuh).', 'Serverless pipelines (FunctionGraph) shipping logs from OBS to SIEMs (Splunk and Wazuh).'),
      l('Arquitecturas de prueba de concepto con ahorros estimados de hasta 35 % en cómputo y 70 % en tokens de IA.', 'Proof-of-concept architectures with estimated savings of up to 35 % in compute and 70 % in AI tokens.'),
      l('Expliqué conceptos de telecomunicaciones (5G NFV/SDN, multitenancy) a personas no técnicas.', 'Explained telecom concepts (5G NFV/SDN, multitenancy) to non-technical stakeholders.'),
    ],
  },
  {
    role: l('Operaciones regulatorias y de cumplimiento', 'Regulatory & Compliance Ops'),
    company: l('Castrol (BP)', 'Castrol (BP)'),
    period: l('Mar 2025 - Sep 2025', 'Mar 2025 - Sep 2025'),
    bullets: [
      l('Certificación y análisis de cumplimiento de más de 15 productos bajo las NOM.', 'Certification and compliance analysis for 15+ products under Mexican NOM standards.'),
      l('Automaticé con n8n la limpieza de datos CSV del campus de aprendizaje para reportes de RR. HH.', 'Automated CSV learning-campus data cleanup with n8n for HR reporting.'),
    ],
  },
  {
    role: l('Analista de datos y estrategia de ventas', 'Data & Sales Strategy Analyst'),
    company: l('Castrol (BP)', 'Castrol (BP)'),
    period: l('Sep 2024 - Mar 2025', 'Sep 2024 - Mar 2025'),
    bullets: [
      l('Unifiqué 3 fuentes de datos en tableros automatizados, ahorrando cerca de 30 horas por semana.', 'Centralized 3 data sources into automated dashboards, saving about 30 hours per week.'),
      l('Comunicación con distribuidores y pronósticos de ventas a partir del histórico por producto.', 'Managed distributor communications and sales forecasts from historical SKU data.'),
    ],
  },
];

export const EDUCATION = {
  school: 'Universidad Iberoamericana',
  degree: l('Ingeniería en Sistemas Computacionales y Telecomunicaciones', 'B.S. Computer Systems & Telecommunications Engineering'),
  date: l('Graduación esperada: mayo 2027', 'Expected May 2027'),
};
