import type { Lang } from '../types';

/** « févr. 2026 » ou « Feb 2026 » à partir de « 2026-02 ». */
export function formatMonth(value: string, lang: Lang): string {
  const [year, month] = value.split('-').map(Number);
  if (!year || !month) return value;
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'fr-FR', {
    month: 'short',
    year: 'numeric',
  }).format(new Date(year, month - 1, 1));
}

/** Période d'une expérience, avec « aujourd'hui » si elle est en cours. */
export function formatPeriod(start: string, end: string | null, presentLabel: string, lang: Lang): string {
  return `${formatMonth(start, lang)} – ${end ? formatMonth(end, lang) : presentLabel}`;
}

/** Date et heure courtes pour l'admin (messages). */
export function formatDateTime(iso: string): string {
  return new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso));
}

/** « Asset Management » → « asset-management » */
export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
