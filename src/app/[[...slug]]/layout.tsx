import type { Viewport } from 'next';
import { Manrope, Vazirmatn } from 'next/font/google';
import { notFound } from 'next/navigation';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/components.css';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Interactions } from '@/components/layout/Interactions';
import { isRtl } from '@/i18n/locales';
import { messages } from '@/i18n/messages';
import { flipCss, pageScript } from '@/lib/motion/flip';
import { allParams, resolve } from '@/site/resolve';

const manrope = Manrope({ subsets: ['latin', 'latin-ext', 'cyrillic'], variable: '--font-manrope', display: 'swap' });
const vazirmatn = Vazirmatn({ subsets: ['arabic', 'latin'], variable: '--font-vazirmatn', display: 'swap' });

export const dynamicParams = false;
export const generateStaticParams = allParams;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#101416' },
  ],
};

/** Built once: the language flip keyframes (same spring as the Metronome app). */
const transitions = flipCss();

type Props = { children: React.ReactNode; params: Promise<{ slug?: string[] }> };

/** The shell of every page: language and direction, the top app bar, the footer. */
export default async function RootLayout({ children, params }: Props) {
  const r = resolve((await params).slug);
  if (!r) notFound();
  const t = messages(r.locale);
  return (
    <html data-scroll-behavior="smooth" lang={r.locale} dir={isRtl(r.locale) ? 'rtl' : 'ltr'} className={`${manrope.variable} ${vazirmatn.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: pageScript }} />
        {/* Paint once the page is parsed, so a language switch can open at the same scroll. */}
        <link rel="expect" href="#site-end" blocking="render" />
        <style dangerouslySetInnerHTML={{ __html: transitions }} />
      </head>
      <body>
        <Header key={r.path} locale={r.locale} path={r.path} t={t} />
        <main id="main">{children}</main>
        <Footer locale={r.locale} path={r.path} t={t} />
        <Interactions />
      </body>
    </html>
  );
}
