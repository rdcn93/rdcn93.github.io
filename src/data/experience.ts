// Timeline de experiencia, basado en el CV. El más reciente primero.
// Los campos con { en, es, pt } se muestran según el idioma de la página.
import type { L } from '../i18n/config';

// Logos: coloca el archivo en src/assets/logos/<slug>.(svg|png|webp|jpg).
// Si no existe, se muestra un monograma con las iniciales.
// Logos blancos que necesitan fondo oscuro (slug -> color de fondo).
export const logoBackgrounds: Record<string, string> = {
  softtek: '#0b2340',
  'pacifico-business-school': '#000',
};

const REMOTE_US: L = { en: 'Remote · United States', es: 'Remoto · Estados Unidos', pt: 'Remoto · Estados Unidos' };
const LIMA: L = { en: 'Lima, Peru', es: 'Lima, Perú', pt: 'Lima, Peru' };
const SENIOR: L = { en: 'Senior Software Engineer', es: 'Senior Software Engineer', pt: 'Senior Software Engineer' };

export type Project = {
  client?: string;
  clientLogo?: string; // slug del logo del cliente
  description: L;
};

export type Job = {
  role: L;
  company: L;
  companyUrl?: string;
  logo?: string; // slug del logo de la empresa
  start: string; // YYYY-MM
  end: string; // YYYY-MM
  remote: boolean;
  country: 'us' | 'pe'; // bandera junto a la ubicación
  location: L;
  projects: Project[];
  stack: string[];
};

export const experience: Job[] = [
  {
    role: SENIOR,
    company: { en: 'InAllMedia', es: 'InAllMedia', pt: 'InAllMedia' },
    logo: 'inallmedia',
    start: '2026-02',
    end: '2026-09',
    remote: true,
    country: 'us',
    location: REMOTE_US,
    projects: [
      {
        client: 'UL Solutions',
        clientLogo: 'ul-solutions',
        description: {
          en: 'Built features for the ULTRUS platform: OAuth2-secured REST APIs and data-management interfaces integrated with SQL Server and Microsoft Entra ID, plus Azure DevOps CI/CD, unit and integration testing, and AI-assisted development with Claude.',
          es: 'Desarrollé funcionalidades para la plataforma ULTRUS: APIs REST protegidas con OAuth2 e interfaces de gestión de datos integradas con SQL Server y Microsoft Entra ID, además de CI/CD en Azure DevOps, pruebas unitarias y de integración, y desarrollo asistido por IA con Claude.',
          pt: 'Desenvolvi funcionalidades para a plataforma ULTRUS: APIs REST protegidas com OAuth2 e interfaces de gestão de dados integradas ao SQL Server e ao Microsoft Entra ID, além de CI/CD no Azure DevOps, testes unitários e de integração, e desenvolvimento assistido por IA com Claude.',
        },
      },
    ],
    stack: ['.NET 8', 'C#', 'SQL Server', 'React', 'Next.js', 'TypeScript', 'OAuth2', 'Entra ID', 'Azure DevOps', 'xUnit', 'Jest'],
  },
  {
    role: SENIOR,
    company: { en: 'Bonzzu', es: 'Bonzzu', pt: 'Bonzzu' },
    logo: 'bonzzu',
    start: '2022-08',
    end: '2025-09',
    remote: true,
    country: 'us',
    location: REMOTE_US,
    projects: [
      {
        client: 'Intelliflo',
        clientLogo: 'intelliflo',
        description: {
          en: 'Enhanced and maintained Intelliflo Office, a large-scale financial-advisory SaaS handling sensitive client data. Applied CQRS, design patterns and clean code in a distributed Scrum/SAFe team across Mexico, Argentina and the USA, collaborating with Europe and India.',
          es: 'Mejoré y mantuve Intelliflo Office, un SaaS de asesoría financiera a gran escala que maneja datos sensibles de clientes. Apliqué CQRS, patrones de diseño y código limpio en un equipo distribuido Scrum/SAFe entre México, Argentina y EE. UU., colaborando con Europa e India.',
          pt: 'Evoluí e mantive o Intelliflo Office, um SaaS de consultoria financeira em grande escala que lida com dados sensíveis de clientes. Apliquei CQRS, padrões de projeto e código limpo em uma equipe distribuída Scrum/SAFe entre México, Argentina e EUA, colaborando com Europa e Índia.',
        },
      },
      {
        client: 'Pre-Pair',
        clientLogo: 'pre-pair',
        description: {
          en: 'Built new features for Pre-Pair, an end-to-end desking and F&I (finance & insurance) platform for US RV dealerships, with Django, Django Ninja and PostgreSQL — using Docker for local services and Agile ceremonies to improve efficiency and maintainability.',
          es: 'Desarrollé nuevas funcionalidades para Pre-Pair, una plataforma integral de cotización y F&I (financiamiento y seguros) para concesionarios de vehículos recreativos en EE. UU., con Django, Django Ninja y PostgreSQL, usando Docker para servicios locales y ceremonias ágiles para mejorar la eficiencia y la mantenibilidad.',
          pt: 'Desenvolvi novas funcionalidades para a Pre-Pair, uma plataforma completa de negociação e F&I (financiamento e seguros) para concessionárias de veículos recreativos nos EUA, com Django, Django Ninja e PostgreSQL, usando Docker para serviços locais e cerimônias ágeis para melhorar a eficiência e a manutenibilidade.',
        },
      },
    ],
    stack: ['React', '.NET MVC', 'Entity Framework', 'SQL Server', 'CQRS', 'Python', 'Django', 'Django Ninja', 'PostgreSQL', 'Docker', 'AWS', 'GitHub Actions'],
  },
  {
    role: SENIOR,
    company: { en: 'Tismart', es: 'Tismart', pt: 'Tismart' },
    logo: 'tismart',
    start: '2022-07',
    end: '2022-08',
    remote: false,
    country: 'pe',
    location: LIMA,
    projects: [
      {
        client: 'Belcorp',
        clientLogo: 'belcorp',
        description: {
          en: 'Assessed and estimated security and code-quality improvements for the .NET sales platform of this multinational cosmetics company, based on an OWASP report.',
          es: 'Evalué y estimé mejoras de seguridad y calidad de código para la plataforma de ventas en .NET de esta multinacional de cosméticos, a partir de un reporte OWASP.',
          pt: 'Avaliei e estimei melhorias de segurança e qualidade de código para a plataforma de vendas em .NET dessa multinacional de cosméticos, a partir de um relatório OWASP.',
        },
      },
    ],
    stack: ['C#', '.NET Core', 'OWASP'],
  },
  {
    role: { en: 'Semi-Senior Software Engineer', es: 'Semi-Senior Software Engineer', pt: 'Pleno Software Engineer' },
    company: { en: 'Softtek', es: 'Softtek', pt: 'Softtek' },
    logo: 'softtek',
    start: '2020-12',
    end: '2022-03',
    remote: false,
    country: 'pe',
    location: LIMA,
    projects: [
      {
        client: 'Banco de Crédito del Perú (BCP)',
        clientLogo: 'bcp',
        description: {
          en: 'Built ETL packages with SQL Server Integration Services (SSIS) and maintained financial and accounting applications handling confidential banking data, ensuring compliance with banking standards.',
          es: 'Desarrollé paquetes ETL con SQL Server Integration Services (SSIS) y mantuve aplicaciones financieras y contables que manejan información bancaria confidencial, asegurando el cumplimiento de los estándares bancarios.',
          pt: 'Desenvolvi pacotes ETL com SQL Server Integration Services (SSIS) e mantive aplicações financeiras e contábeis que lidam com dados bancários confidenciais, garantindo a conformidade com os padrões bancários.',
        },
      },
    ],
    stack: ['C#', 'VB.NET', 'ASP.NET', 'WinForms', 'SQL Server', 'SSIS', 'TFS', 'Bitbucket', 'Jira'],
  },
  {
    role: { en: 'Software Engineer', es: 'Software Engineer', pt: 'Software Engineer' },
    company: { en: 'Omnia Solution', es: 'Omnia Solution', pt: 'Omnia Solution' },
    logo: 'omnia-solution',
    start: '2016-04',
    end: '2020-10',
    remote: false,
    country: 'pe',
    location: LIMA,
    projects: [
      {
        description: {
          en: 'Maintained enterprise apps integrated with SAP — electronic invoicing (PHP), travel expenses (.NET) and suppliers (AngularJS + .NET) — and supported SAP Analytics Cloud and Cloud Platform.',
          es: 'Mantuve aplicaciones empresariales integradas con SAP (facturación electrónica en PHP, gastos de viaje en .NET y proveedores en AngularJS + .NET) y di soporte a SAP Analytics Cloud y Cloud Platform.',
          pt: 'Mantive aplicações corporativas integradas ao SAP (nota fiscal eletrônica em PHP, despesas de viagem em .NET e fornecedores em AngularJS + .NET) e dei suporte ao SAP Analytics Cloud e Cloud Platform.',
        },
      },
      {
        description: {
          en: 'Contributed to the digital transformation of the internal ticketing system, migrating from legacy VB.NET + SAP to an Angular + Java architecture.',
          es: 'Participé en la transformación digital del sistema interno de tickets, migrando de VB.NET + SAP heredado a una arquitectura Angular + Java.',
          pt: 'Participei da transformação digital do sistema interno de chamados, migrando de VB.NET + SAP legado para uma arquitetura Angular + Java.',
        },
      },
    ],
    stack: ['.NET', 'AngularJS', 'Angular', 'Java', 'PHP', 'SAP'],
  },
  {
    role: { en: 'Computer Science Intern', es: 'Practicante de Computación', pt: 'Estagiário de Computação' },
    company: {
      en: 'Ministry of Education of Peru',
      es: 'Ministerio de Educación del Perú',
      pt: 'Ministério da Educação do Peru',
    },
    logo: 'minedu',
    start: '2015-07',
    end: '2016-04',
    remote: false,
    country: 'pe',
    location: LIMA,
    projects: [
      {
        description: {
          en: 'Improved ASP.NET and SQL Server applications and developed ETL packages with SSIS.',
          es: 'Mejoré aplicaciones en ASP.NET y SQL Server y desarrollé paquetes ETL con SSIS.',
          pt: 'Melhorei aplicações em ASP.NET e SQL Server e desenvolvi pacotes ETL com SSIS.',
        },
      },
    ],
    stack: ['ASP.NET', 'SQL Server', 'SSIS'],
  },
];

export type Education = {
  title: L;
  school: string;
  logo?: string; // slug del logo (src/assets/logos/<slug>.*)
  start: string;
  end: string;
  description?: L;
};

export const education: Education[] = [
  {
    title: {
      en: 'Executive Program in Data Science',
      es: 'Programa Ejecutivo en Data Science',
      pt: 'Programa Executivo em Data Science',
    },
    school: 'Pacífico Business School',
    logo: 'pacifico-business-school',
    start: '2024-06',
    end: '2024-10',
    description: {
      en: 'Data engineering, ETL/ELT pipelines, Python for analysis and predictive modeling with Azure Data Factory, Synapse and Data Lake.',
      es: 'Ingeniería de datos, pipelines ETL/ELT, Python para análisis y modelos predictivos con Azure Data Factory, Synapse y Data Lake.',
      pt: 'Engenharia de dados, pipelines ETL/ELT, Python para análise e modelos preditivos com Azure Data Factory, Synapse e Data Lake.',
    },
  },
  {
    title: {
      en: 'Information Systems Engineering',
      es: 'Ingeniería de Sistemas de Información',
      pt: 'Engenharia de Sistemas de Informação',
    },
    school: 'Universidad Peruana de Ciencias Aplicadas (UPC)',
    logo: 'upc',
    start: '2017-01',
    end: '2022-12',
    description: {
      en: 'Thesis: predictive sales platform combining .NET, Angular and PostgreSQL with a Python neural network, deployed on Azure (Functions, SQL, ML, Blob Storage, Key Vault, Azure AD).',
      es: 'Tesis: plataforma predictiva de ventas con .NET, Angular y PostgreSQL y una red neuronal en Python, desplegada en Azure (Functions, SQL, ML, Blob Storage, Key Vault, Azure AD).',
      pt: 'TCC: plataforma preditiva de vendas com .NET, Angular e PostgreSQL e uma rede neural em Python, implantada na Azure (Functions, SQL, ML, Blob Storage, Key Vault, Azure AD).',
    },
  },
  {
    title: {
      en: 'Diploma in Innovation and Technological Integration',
      es: 'Diplomado en Innovación e Integración Tecnológica',
      pt: 'Diploma em Inovação e Integração Tecnológica',
    },
    school: 'Cibertec',
    logo: 'cibertec',
    start: '2016-03',
    end: '2016-07',
  },
  {
    title: { en: 'Computer Science', es: 'Computación e Informática', pt: 'Ciência da Computação' },
    school: 'Cibertec',
    logo: 'cibertec',
    start: '2012-07',
    end: '2015-12',
  },
];

export const spokenLanguages: { name: L; level: L }[] = [
  {
    name: { en: 'Spanish', es: 'Español', pt: 'Espanhol' },
    level: { en: 'Native', es: 'Nativo', pt: 'Nativo' },
  },
  {
    name: { en: 'English', es: 'Inglés', pt: 'Inglês' },
    level: { en: 'Professional (TOEIC)', es: 'Profesional (TOEIC)', pt: 'Profissional (TOEIC)' },
  },
  {
    name: { en: 'Portuguese', es: 'Portugués', pt: 'Português' },
    level: { en: 'Conversational', es: 'Conversacional', pt: 'Conversação' },
  },
];
