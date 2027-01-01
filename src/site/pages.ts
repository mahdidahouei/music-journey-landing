import type { Messages } from '@/i18n/messages';
import { directory, directoryPaths, type City, type School } from './directory';

/** Legal documents: source file in content/legal/<locale>/, address on the site, key of its title. */
export const legalDocs = [
  { slug: 'terms', file: 'terms-of-service', key: 'terms', group: 'everyone' },
  { slug: 'privacy', file: 'privacy-policy', key: 'privacy', group: 'everyone' },
  { slug: 'children', file: 'children-and-parents', key: 'children', group: 'everyone' },
  { slug: 'community', file: 'community-guidelines', key: 'community', group: 'everyone' },
  { slug: 'child-safety', file: 'child-safety-standards', key: 'childSafety', group: 'everyone' },
  { slug: 'premium-terms', file: 'premium-subscription-terms', key: 'premiumTerms', group: 'everyone' },
  { slug: 'refunds', file: 'refund-policy', key: 'refunds', group: 'everyone' },
  { slug: 'delete-account', file: 'account-deletion', key: 'deleteAccount', group: 'everyone' },
  { slug: 'cookies', file: 'cookie-policy', key: 'cookies', group: 'everyone' },
  { slug: 'legal', file: 'legal-notice', key: 'legalNotice', group: 'everyone' },
  { slug: 'institute-terms', file: 'institute-terms', key: 'schoolTerms', group: 'schools' },
  { slug: 'dpa', file: 'data-processing-agreement', key: 'dpa', group: 'schools' },
] as const satisfies readonly { slug: string; file: string; key: keyof Messages['legal']['docs']; group: string }[];

/** Metronome app documents (Google Play), source in content/legal-metronome/<locale>/. */
export const metronomeDocs = [
  { slug: 'metronome/privacy', file: 'privacy-policy', key: 'privacyPolicy' },
  { slug: 'metronome/terms', file: 'terms-of-use', key: 'terms' },
] as const;

export const pagePaths = {
  home: '',
  students: 'for-students-and-parents',
  teachers: 'for-teachers',
  schools: 'for-schools',
  pricing: 'pricing',
  help: 'help',
  article: 'help/approve-your-childs-account',
  questions: 'questions',
  contact: 'contact',
  getApp: 'get-the-app',
  legal: 'legal-documents',
  metronome: 'metronome',
  directory: 'schools',
  emailSettings: 'email-settings',
  notFound: 'not-found', // not '404': next build writes its own page to out/404/
} as const;

export type PageKey = keyof typeof pagePaths;

/**
 * Fallback pages of the app's links (backend/docs/hosting.md in the main repo). The app opens every
 * https://musicjourney.app/open/... link itself (see public/.well-known); these pages show only when
 * the app is not installed. Other /open/ addresses land on the 404 page, which sends them to /open/.
 */
export const openPages = [
  { path: 'open', key: 'generic' },
  { path: 'open/auth/callback', key: 'signIn' },
  { path: 'open/invite', key: 'invite' },
] as const satisfies readonly { path: string; key: keyof Messages['open']['leads'] }[];

export const isOpenPath = (path: string) => path === 'open' || path.startsWith('open/');

export type Route =
  | { kind: 'page'; key: PageKey }
  | { kind: 'legal'; doc: (typeof legalDocs)[number] }
  | { kind: 'metronomeLegal'; doc: (typeof metronomeDocs)[number] }
  | { kind: 'open'; page: (typeof openPages)[number] }
  | { kind: 'city'; city: City }
  | { kind: 'school'; school: School };

/** Pages that never go into search results or the sitemap. */
export const isUnlistedPath = (path: string) => path === pagePaths.notFound || path === pagePaths.emailSettings || isOpenPath(path);

export const routes: { path: string; route: Route }[] = [
  ...(Object.keys(pagePaths) as PageKey[]).map((key) => ({ path: pagePaths[key], route: { kind: 'page', key } as Route })),
  ...legalDocs.map((doc) => ({ path: doc.slug, route: { kind: 'legal', doc } as Route })),
  ...metronomeDocs.map((doc) => ({ path: doc.slug, route: { kind: 'metronomeLegal', doc } as Route })),
  ...openPages.map((page) => ({ path: page.path, route: { kind: 'open', page } as Route })),
  // School pages from the API export, downloaded before the build (scripts/fetch-directory.mjs).
  ...directory.cities.map((city) => ({ path: directoryPaths.city(city), route: { kind: 'city', city } as Route })),
  ...directory.schools.map((school) => ({ path: directoryPaths.school(school), route: { kind: 'school', school } as Route })),
];
