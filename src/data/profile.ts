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
    en: '10+ years building enterprise and SaaS software with .NET, React and Python for clients in the US, Europe and Latin America, often close to data: ETL with SSIS and confidential banking and financial data. Now I bring that engineering discipline to data pipelines with Python, SQL, Databricks and Azure.',
    es: 'Más de 10 años construyendo software empresarial y SaaS con .NET, React y Python para clientes de EE. UU., Europa y Latinoamérica, muchas veces cerca de los datos: ETL con SSIS e información bancaria y financiera confidencial. Hoy llevo esa disciplina de ingeniería a pipelines de datos con Python, SQL, Databricks y Azure.',
    pt: 'Mais de 10 anos construindo software corporativo e SaaS com .NET, React e Python para clientes dos EUA, Europa e América Latina, muitas vezes perto dos dados: ETL com SSIS e dados bancários e financeiros confidenciais. Hoje levo essa disciplina de engenharia para pipelines de dados com Python, SQL, Databricks e Azure.',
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
  // Cifras de "Sobre mí" (contador animado). Las de empresas, clientes y certificaciones
  // se calculan solas en About.astro a partir de los datos; aquí solo los años.
  yearsValue: 10,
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
