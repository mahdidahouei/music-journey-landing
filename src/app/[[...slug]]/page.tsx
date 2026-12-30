import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CityPage, DirectoryIndex, SchoolPage, schoolDescription, schoolTitle } from '@/components/pages/Directory';
import { Contact, Help, Article, Questions } from '@/components/pages/Help';
import { LegalDoc, LegalIndex, Metronome, MetronomeDoc } from '@/components/pages/Legal';
import { GetApp, Home, NotFound, Schools, Students, Teachers } from '@/components/pages/Marketing';
import { Open } from '@/components/pages/Open';
import { EmailSettingsPage } from '@/features/email/EmailSettingsPage';
import { Pricing } from '@/features/pricing/Pricing';
import { localePath, locales } from '@/i18n/locales';
import { messages, type Messages } from '@/i18n/messages';
import { fill } from '@/lib/format';
import { legalHtml } from '@/lib/legal';
import { isUnlistedPath, type PageKey } from '@/site/pages';
import { allParams, resolve, type Resolved } from '@/site/resolve';

export const dynamicParams = false;
export const generateStaticParams = allParams;

type Params = { params: Promise<{ slug?: string[] }> };

const site = 'https://musicjourney.app';

const metaKey: Record<Exclude<PageKey, 'directory' | 'emailSettings'>, keyof Omit<Messages['meta'], 'siteName'>> = {
  home: 'home',
  students: 'students',
  teachers: 'teachers',
  schools: 'schools',
  pricing: 'pricing',
  help: 'help',
  article: 'help',
  questions: 'questions',
  contact: 'contact',
  getApp: 'getApp',
  legal: 'legal',
  metronome: 'metronome',
  notFound: 'notFound',
};

function titleOf(r: Resolved, t: Messages): { title: string; description: string } {
  if (r.route.kind === 'legal') {
    const d = t.legal.docs[r.route.doc.key];
    return { title: d.title, description: d.text };
  }
  if (r.route.kind === 'metronomeLegal') {
    return { title: legalHtml('legal-metronome', r.locale, r.route.doc.file).title, description: t.meta.metronome.description };
  }
  if (r.route.kind === 'open') return t.meta.open;
  if (r.route.kind === 'school') return { title: schoolTitle(r.route.school, t), description: schoolDescription(r.route.school, t) };
  if (r.route.kind === 'city') {
    const city = r.route.city.city;
    return { title: fill(t.directory.cityTitle, { city }), description: fill(t.directory.cityMetaDescription, { city }) };
  }
  if (r.route.key === 'directory') return { title: t.directory.indexTitle, description: t.directory.indexMetaDescription };
  if (r.route.key === 'emailSettings') return { title: t.emailSettings.title, description: t.emailSettings.always };
  if (r.route.key === 'article') return { title: t.article.title, description: t.article.intro };
  return t.meta[metaKey[r.route.key]];
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const r = resolve((await params).slug);
  if (!r) return {};
  const t = messages(r.locale);
  const { title, description } = titleOf(r, t);
  const isHome = r.route.kind === 'page' && r.route.key === 'home';
  // The 404 page and the app link fallbacks stay out of search results.
  const unlisted = isUnlistedPath(r.path);
  return {
    metadataBase: new URL(site),
    title: isHome ? title : `${title} | ${t.meta.siteName}`,
    description,
    robots: unlisted ? { index: false } : undefined,
    alternates: unlisted
      ? undefined
      : {
          canonical: localePath(r.locale, r.path),
          languages: Object.fromEntries([...locales.map((l) => [l, localePath(l, r.path)]), ['x-default', localePath('en', r.path)]]),
        },
    icons: { icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/favicon.png', type: 'image/png' }], apple: '/apple-touch-icon.png' },
    manifest: '/manifest.webmanifest',
    openGraph: { title, description, siteName: t.meta.siteName, images: ['/images/hero-small.jpg'], locale: r.locale, type: 'website' },
  };
}

export default async function Page({ params }: Params) {
  const r = resolve((await params).slug);
  if (!r) notFound();
  const t = messages(r.locale);
  const props = { locale: r.locale, t };
  let body: React.ReactNode;
  if (r.route.kind === 'legal') body = <LegalDoc {...props} slug={r.route.doc.slug} file={r.route.doc.file} />;
  else if (r.route.kind === 'open') body = <Open {...props} page={r.route.page} />;
  else if (r.route.kind === 'city') body = <CityPage {...props} city={r.route.city} />;
  else if (r.route.kind === 'school') body = <SchoolPage {...props} school={r.route.school} />;
  else if (r.route.kind === 'metronomeLegal') body = <MetronomeDoc {...props} slug={r.route.doc.slug} file={r.route.doc.file} />;
  else {
    const pages: Record<PageKey, (p: typeof props) => React.ReactNode> = {
      home: Home,
      students: Students,
      teachers: Teachers,
      schools: Schools,
      pricing: Pricing,
      help: Help,
      article: Article,
      questions: Questions,
      contact: Contact,
      getApp: GetApp,
      legal: LegalIndex,
      metronome: Metronome,
      directory: DirectoryIndex,
      emailSettings: EmailSettingsPage,
      notFound: NotFound,
    };
    body = pages[r.route.key](props);
  }
  return body;
}
