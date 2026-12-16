// Habilidades agrupadas, basado en el CV. "core" resalta las principales.
import type { L } from '../i18n/config';

// icon: nombre de un ícono de src/components/Icon.astro.
export type SkillGroup = {
  name: L | string;
  icon: 'server' | 'pipeline' | 'layout' | 'cloud' | 'database' | 'cicd' | 'layers';
  core: string[];
  more: string[];
};

export const skills: SkillGroup[] = [
  {
    name: 'Backend',
    icon: 'server',
    core: ['.NET / .NET Core', 'C#', 'ASP.NET Core', 'REST APIs', 'Python'],
    more: ['Entity Framework / EF Core', 'LINQ', 'OAuth2 / JWT', 'Django / Django Ninja', 'Node.js', 'Java', 'WCF', 'VB.NET'],
  },
  {
    icon: 'pipeline',
    name: { en: 'Data Engineering', es: 'Ingeniería de datos', pt: 'Engenharia de dados' },
    core: ['Python', 'SQL', 'Databricks', 'Azure Data Factory'],
    more: ['PySpark', 'Delta Lake', 'Lakeflow', 'Synapse', 'ADLS Gen2', 'SSIS', 'ETL / ELT', 'Power BI'],
  },
  {
    name: 'Frontend',
    icon: 'layout',
    core: ['React', 'TypeScript', 'Next.js'],
    more: ['Angular', 'AngularJS', 'JavaScript (ES6+)'],
  },
  {
    name: 'Cloud',
    icon: 'cloud',
    core: ['Azure', 'AWS'],
    more: ['Azure Functions', 'Blob Storage', 'Key Vault', 'Azure SQL', 'Microsoft Entra ID'],
  },
  {
    icon: 'database',
    name: { en: 'Databases', es: 'Bases de datos', pt: 'Bancos de dados' },
    core: ['SQL Server', 'PostgreSQL'],
    more: ['SSAS / SSRS', 'MySQL', 'MongoDB'],
  },
  {
    icon: 'cicd',
    name: { en: 'DevOps & Testing', es: 'DevOps y testing', pt: 'DevOps e testes' },
    core: ['Docker', 'GitHub Actions', 'Azure DevOps'],
    more: ['Git', 'Bitbucket', 'TFS', 'Jenkins', 'xUnit / NUnit', 'Jest'],
  },
  {
    icon: 'layers',
    name: { en: 'Architecture & Practices', es: 'Arquitectura y prácticas', pt: 'Arquitetura e práticas' },
    core: ['Clean Code / SOLID', 'CQRS', 'DDD'],
    more: ['Design Patterns', 'Event-Driven Architecture', 'Microservices', 'Scrum / SAFe', 'Claude', 'GitHub Copilot'],
  },
];
