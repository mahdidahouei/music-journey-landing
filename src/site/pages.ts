import type { Messages } from '@/i18n/messages';

/** Legal documents: source file in content/legal/<locale>/, address on the site, key of its title. */
export const legalDocs = [
  { slug: 'terms', file: 'terms-of-service', key: 'terms', group: 'everyone' },
  { slug: 'privacy', file: 'privacy-policy', key: 'privacy', group: 'everyone' },
  { slug: 'children', file: 'children-and-parents', key: 'children', group: 'everyone' },
  { slug: 'community', file: 'community-guidelines', key: 'community', group: 'everyone' },
  { slug: 'child-safety', file: 'child-safety-standards', key: 'childSafety', group: 'everyone' },
  { slug: 'premium-terms', file: 'premium-subscription-terms', key: 'premiumTerms', group: 'everyone' },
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
  notFound: '404',
} as const;

export type PageKey = keyof typeof pagePaths;

export type Route =
  | { kind: 'page'; key: PageKey }
  | { kind: 'legal'; doc: (typeof legalDocs)[number] }
  | { kind: 'metronomeLegal'; doc: (typeof metronomeDocs)[number] };

export const routes: { path: string; route: Route }[] = [
  ...(Object.keys(pagePaths) as PageKey[]).map((key) => ({ path: pagePaths[key], route: { kind: 'page', key } as Route })),
  ...legalDocs.map((doc) => ({ path: doc.slug, route: { kind: 'legal', doc } as Route })),
  ...metronomeDocs.map((doc) => ({ path: doc.slug, route: { kind: 'metronomeLegal', doc } as Route })),
];
