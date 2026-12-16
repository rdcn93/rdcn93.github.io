// Secciones de la página: orden, visibilidad y menú.
// - visible: true/false para mostrar u ocultar la sección completa.
// - El orden de esta lista es el orden en la página.
// - nav: si tiene clave, aparece en el menú (textos en src/i18n/ui.ts).
// - numbered: lleva número en su etiqueta ("02 · experiencia"); se renumera solo
//   según las secciones visibles.

export type SectionId =
  | 'hero'
  | 'tech'
  | 'about'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'education'
  | 'travel'
  | 'contact';

type Section = {
  id: SectionId;
  visible: boolean;
  numbered?: boolean;
  nav?: 'nav.about' | 'nav.experience' | 'nav.projects' | 'nav.skills' | 'nav.education' | 'nav.contact';
};

export const sections: Section[] = [
  { id: 'hero', visible: true },
  { id: 'tech', visible: true },
  { id: 'about', visible: true, numbered: true, nav: 'nav.about' },
  { id: 'experience', visible: true, numbered: true, nav: 'nav.experience' },
  { id: 'projects', visible: false, numbered: true, nav: 'nav.projects' },
  { id: 'skills', visible: true, numbered: true, nav: 'nav.skills' },
  { id: 'education', visible: true, numbered: true, nav: 'nav.education' },
  { id: 'travel', visible: true, numbered: true },
  { id: 'contact', visible: true, numbered: true, nav: 'nav.contact' },
];

export const visibleSections = sections.filter((s) => s.visible);

/** Enlaces del menú: solo secciones visibles que tienen clave de menú. */
export const navItems = visibleSections
  .filter((s) => s.nav)
  .map((s) => ({ key: s.nav!, href: `#${s.id}` }));

/** Número de la sección ("01", "02"…) contando solo las visibles numeradas. */
export function sectionNumber(id: SectionId): string {
  const index = visibleSections.filter((s) => s.numbered).findIndex((s) => s.id === id);
  return String(index + 1).padStart(2, '0');
}
