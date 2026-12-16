// Proyectos destacados. El primero de la lista se muestra primero.
// "flow" se dibuja como un mini diagrama: cada paso conectado con una flecha.
// status: 'done' (terminado), 'wip' (en curso) o 'soon' (próximamente, sin enlaces).
import type { L } from '../i18n/config';

export type ProjectLink = { label: 'code' | 'live'; href: string; name?: string };

export type Project = {
  title: L;
  year: string;
  status: 'done' | 'wip' | 'soon';
  kind: L;
  summary: L;
  flow: L[];
  stack: string[];
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    title: {
      en: 'Predictive sales platform',
      es: 'Plataforma predictiva de ventas',
      pt: 'Plataforma preditiva de vendas',
    },
    year: '2022',
    status: 'done',
    kind: { en: 'Data & ML · Thesis (UPC)', es: 'Datos y ML · Tesis (UPC)', pt: 'Dados e ML · TCC (UPC)' },
    summary: {
      en: 'Forecasts the sales volume of a meat distributor with a Python neural network trained on its sales history, and serves the forecasts through a .NET API and an Angular dashboard deployed on Azure.',
      es: 'Pronostica el volumen de ventas de una distribuidora de carnes con una red neuronal en Python entrenada con su historial de ventas, y sirve las predicciones con una API en .NET y un dashboard en Angular desplegados en Azure.',
      pt: 'Prevê o volume de vendas de uma distribuidora de carnes com uma rede neural em Python treinada no seu histórico de vendas, e entrega as previsões por uma API em .NET e um dashboard em Angular implantados na Azure.',
    },
    flow: [
      { en: 'Sales history', es: 'Historial de ventas', pt: 'Histórico de vendas' },
      { en: 'Python neural network', es: 'Red neuronal en Python', pt: 'Rede neural em Python' },
      { en: '.NET API on Azure', es: 'API .NET en Azure', pt: 'API .NET na Azure' },
      { en: 'Angular dashboard', es: 'Dashboard en Angular', pt: 'Dashboard em Angular' },
    ],
    stack: ['Python', 'Jupyter', '.NET', 'Angular', 'PostgreSQL', 'Azure Functions', 'Azure ML', 'Key Vault'],
    links: [
      { label: 'code', name: 'Model', href: 'https://github.com/rdcn93/UPC_PI2_Model' },
      { label: 'code', name: 'API', href: 'https://github.com/rdcn93/UPC_PI2_Backend' },
      { label: 'code', name: 'Web', href: 'https://github.com/rdcn93/UPC_PI2_Frontend' },
    ],
  },
  {
    title: { en: 'This portfolio', es: 'Este portfolio', pt: 'Este portfólio' },
    year: '2026',
    status: 'done',
    kind: { en: 'Web · Open source', es: 'Web · Código abierto', pt: 'Web · Código aberto' },
    summary: {
      en: 'Static site in three languages with SEO per language, accessibility checks and automatic deployment to GitHub Pages on every push.',
      es: 'Sitio estático en tres idiomas con SEO por idioma, criterios de accesibilidad y despliegue automático a GitHub Pages en cada push.',
      pt: 'Site estático em três idiomas com SEO por idioma, critérios de acessibilidade e deploy automático no GitHub Pages a cada push.',
    },
    flow: [
      { en: 'Astro', es: 'Astro', pt: 'Astro' },
      { en: 'GitHub Actions', es: 'GitHub Actions', pt: 'GitHub Actions' },
      { en: 'GitHub Pages', es: 'GitHub Pages', pt: 'GitHub Pages' },
    ],
    stack: ['Astro', 'TypeScript', 'CSS', 'i18n', 'GitHub Actions'],
    links: [
      { label: 'code', href: 'https://github.com/rdcn93/rdcn93.github.io' },
      { label: 'live', href: 'https://rdcn93.github.io' },
    ],
  },
];
