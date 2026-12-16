// Datos personales y textos generales del sitio. Edita aquí, no en los componentes.
// Los campos con { en, es, pt } se muestran según el idioma de la página.
import type { L } from '../i18n/config';
import photo from '../assets/profile/raul-castaneda.jpg';

export const profile = {
  name: 'Raul Castañeda',
  role: 'Senior Software Engineer',
  location: { en: 'Lima, Peru', es: 'Lima, Perú', pt: 'Lima, Peru' } as L,
  remote: {
    en: 'Open to remote roles · US / EU / LATAM',
    es: 'Disponible para trabajo remoto · EE. UU. / Europa / LATAM',
    pt: 'Disponível para trabalho remoto · EUA / Europa / LATAM',
  } as L,
  // Foto de perfil actual (recortada de D:\\Personal\\Raul_Castaneda.png).
  photo,
  // Foto anterior (avatar de GitHub). Se conserva por si quieres volver a usarla:
  // en Hero.astro cambia <Image src={profile.photo}> por <img src={profile.avatarPrevious}>.
  avatarPrevious:
    'https://avatars.githubusercontent.com/u/20231894?s=400&u=1c548362ef665a8fd0e4c39eba05a92a70d50f47&v=4',
  email: 'rdcn93@hotmail.com',
  // Copia tu CV a public/ y pon la ruta (p. ej. '/Raul_Castaneda_CV.pdf') para mostrar el botón de descarga.
  cvUrl: '/Raul_Castaneda_CV.pdf' as string,
  yearsOfExperience: '10+',
  // Posicionamiento híbrido: Senior Software Engineer con foco en datos (ver D:\Personal\Trabajo\Rdcn).
  focus: {
    en: 'Now focused on data engineering · Python, SQL, Databricks, Azure Data Factory',
    es: 'Hoy enfocado en ingeniería de datos · Python, SQL, Databricks, Azure Data Factory',
    pt: 'Hoje focado em engenharia de dados · Python, SQL, Databricks, Azure Data Factory',
  } as L,
  summary: {
    en: 'For 10+ years I have built enterprise and SaaS software with .NET, C#, React, TypeScript and Python for clients in the United States, Europe and Latin America. Much of that work sat close to data: ETL packages with SSIS for a bank and a government ministry, and applications handling confidential banking and financial data. Today I bring that engineering discipline (testing, CI/CD, clean code) to data pipelines with Python, SQL, Databricks and Azure.',
    es: 'Durante más de 10 años he construido software empresarial y SaaS con .NET, C#, React, TypeScript y Python para clientes de Estados Unidos, Europa y Latinoamérica. Gran parte de ese trabajo estuvo cerca de los datos: paquetes ETL con SSIS para un banco y un ministerio, y aplicaciones que manejan información bancaria y financiera confidencial. Hoy llevo esa disciplina de ingeniería (testing, CI/CD, código limpio) a pipelines de datos con Python, SQL, Databricks y Azure.',
    pt: 'Há mais de 10 anos construo software corporativo e SaaS com .NET, C#, React, TypeScript e Python para clientes dos Estados Unidos, Europa e América Latina. Boa parte desse trabalho esteve perto dos dados: pacotes ETL com SSIS para um banco e um ministério, e aplicações que lidam com dados bancários e financeiros confidenciais. Hoje levo essa disciplina de engenharia (testes, CI/CD, código limpo) para pipelines de dados com Python, SQL, Databricks e Azure.',
  } as L,
  aboutTitle: {
    en: 'From code to data.',
    es: 'Del código al dato.',
    pt: 'Do código ao dado.',
  } as L,
  contactLead: {
    en: 'Open to senior software and data engineering roles, remote-first. The fastest way to reach me is email or LinkedIn.',
    es: 'Disponible para roles senior de software e ingeniería de datos, preferentemente remotos. La forma más rápida de contactarme es por email o LinkedIn.',
    pt: 'Disponível para posições sênior de software e engenharia de dados, preferencialmente remotas. A forma mais rápida de falar comigo é por e-mail ou LinkedIn.',
  } as L,
  highlights: [
    { value: '10+', label: { en: 'years shipping software', es: 'años construyendo software', pt: 'anos entregando software' } as L },
    { value: '6', label: { en: 'companies, US & LATAM', es: 'empresas, EE. UU. y LATAM', pt: 'empresas, EUA e LATAM' } as L },
    { value: '4', label: { en: 'Databricks badges in 2026', es: 'insignias de Databricks en 2026', pt: 'badges da Databricks em 2026' } as L },
    { value: '3', label: { en: 'continents of teammates', es: 'continentes de compañeros', pt: 'continentes de colegas' } as L },
  ],
  // Frases del portfolio original, mantenidas como guiño (se muestran igual en todos los idiomas).
  philosophies: ['Ordem e progresso', 'Live a life you will remember', 'Ganarás más dinero, pero no más tiempo'],
};

export type SocialLink = { name: string; href: string; icon: 'linkedin' | 'github' | 'mail' | 'instagram' | 'facebook' };

export const links: SocialLink[] = [
  { name: 'LinkedIn', href: 'https://linkedin.com/in/rdcn93/', icon: 'linkedin' },
  { name: 'GitHub', href: 'https://github.com/rdcn93', icon: 'github' },
  { name: 'Email', href: 'mailto:rdcn93@hotmail.com', icon: 'mail' },
  { name: 'Instagram', href: 'https://instagram.com/rdcn93', icon: 'instagram' },
];

// El menú y las secciones visibles se configuran en src/config/sections.ts.
