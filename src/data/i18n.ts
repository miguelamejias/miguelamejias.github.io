export type Locale = 'en' | 'es';

export type IconName =
  | 'arrow-right'
  | 'arrow-left'
  | 'arrow-up-right'
  | 'menu'
  | 'close'
  | 'mail'
  | 'phone'
  | 'share'
  | 'copy'
  | 'check'
  | 'rss'
  | 'cpu'
  | 'layers'
  | 'document'
  | 'warning'
  | 'error'
  | 'money'
  | 'chevron-down'
  | 'architecture'
  | 'hub';

export type BlueprintVariant =
  | 'hero-system'
  | 'gap-diagram'
  | 'pv-iot'
  | 'iso-sim'
  | 'industrial-iot'
  | 'additive-3d'
  | 'edge-ai'
  | 'misalignment'
  | 'scaling'
  | 'architecture'
  | 'villavicencio-grid';

export const SITE_URL = 'https://miguelamejias.github.io';
export const COORDINATES = '4.1420° N, 73.6266° W';
export const CONTACT_EMAIL = 'migueamejias.mams@gmail.com';
export const CONTACT_PHONE = '+57 3053563590';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/migueamejias-mams/';
export const GITHUB_URL = 'https://github.com/miguelamejias';

export interface NavItem {
  key: 'home' | 'cv' | 'projects' | 'blog' | 'contact';
  href: string;
  label: Record<Locale, string>;
}

export const NAV_ITEMS: NavItem[] = [
  { key: 'home', href: '/', label: { en: 'HOME', es: 'INICIO' } },
  { key: 'cv', href: '/cv', label: { en: 'CV', es: 'CV' } },
  { key: 'projects', href: '/projects', label: { en: 'PROJECTS', es: 'PROYECTOS' } },
  { key: 'blog', href: '/blog', label: { en: 'BLOG', es: 'BLOG' } },
  { key: 'contact', href: '/contact', label: { en: 'CONTACT', es: 'CONTACTO' } },
];

export function localePath(lang: Locale, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'en') return normalized;
  return normalized === '/' ? '/es/' : `/es${normalized}`;
}

export function stripLocaleFromBlogId(id: string): string {
  return id.replace(/^(en|es)\//, '').replace(/\.md$/, '');
}

export function formatDate(date: Date, lang: Locale): string {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-CO' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    timeZone: 'UTC',
  })
    .format(date)
    .toUpperCase();
}

export function estimateReadingTime(body: string | undefined): number {
  if (!body) return 1;
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
