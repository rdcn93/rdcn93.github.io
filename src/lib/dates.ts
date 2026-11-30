import type { Lang } from '../i18n/config';

const MONTHS: Record<Lang, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
};

// [singular, plural] de "año" y "mes" abreviados.
const UNITS: Record<Lang, { y: [string, string]; m: [string, string] }> = {
  en: { y: ['yr', 'yrs'], m: ['mo', 'mos'] },
  es: { y: ['año', 'años'], m: ['mes', 'meses'] },
  pt: { y: ['ano', 'anos'], m: ['mês', 'meses'] },
};

function parse(ym: string) {
  const [y, m] = ym.split('-').map(Number);
  return { y, m };
}

export function formatMonth(ym: string, lang: Lang = 'en') {
  const { y, m } = parse(ym);
  return `${MONTHS[lang][m - 1]} ${y}`;
}

export function formatRange(start: string, end: string, lang: Lang = 'en') {
  return `${formatMonth(start, lang)} — ${formatMonth(end, lang)}`;
}

/** Duración inclusiva, p. ej. "3 yrs 2 mos" / "3 años 2 meses". */
export function duration(start: string, end: string, lang: Lang = 'en') {
  const a = parse(start);
  const b = parse(end);
  const total = (b.y - a.y) * 12 + (b.m - a.m) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const u = UNITS[lang];
  const parts: string[] = [];
  if (years) parts.push(`${years} ${u.y[years > 1 ? 1 : 0]}`);
  if (months) parts.push(`${months} ${u.m[months > 1 ? 1 : 0]}`);
  return parts.join(' ');
}

export function year(ym: string) {
  return parse(ym).y;
}
