// Configuración de idiomas. El inglés es el idioma por defecto (sin prefijo en la URL).

export const languages = {
  en: { label: 'English', short: 'EN', htmlLang: 'en', ogLocale: 'en_US' },
  es: { label: 'Español', short: 'ES', htmlLang: 'es', ogLocale: 'es_PE' },
  pt: { label: 'Português', short: 'PT', htmlLang: 'pt-BR', ogLocale: 'pt_BR' },
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';
export const langs = Object.keys(languages) as Lang[];

/** Texto traducido: un valor por idioma. */
export type L = Record<Lang, string>;

/** Devuelve el texto en el idioma pedido (o en inglés si falta). */
export function tr(value: L | string, lang: Lang): string {
  return typeof value === 'string' ? value : (value[lang] ?? value[defaultLang]);
}

/** Ruta de la portada para un idioma: "/", "/es/", "/pt/". */
export function homePath(lang: Lang): string {
  return lang === defaultLang ? '/' : `/${lang}/`;
}
