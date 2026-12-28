import type { Viewport } from 'next';
import { Manrope, Vazirmatn } from 'next/font/google';
import { notFound } from 'next/navigation';
import '../globals.css';
import { isRtl } from '@/i18n/locales';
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

// Opens the page in the browser language on the first visit and remembers a choice from the
// language menu (localStorage only, no cookie). Crawlers and visitors without JavaScript stay put.
const languageScript = `(function(){try{var k='mj-lang',L=['en','es','nl','tr','ru','fa'],cur=document.documentElement.lang;
document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[data-lang]');if(a)localStorage.setItem(k,a.getAttribute('data-lang'));});
var s=localStorage.getItem(k);if(!s){var b=((navigator.languages&&navigator.languages[0])||navigator.language||'en').slice(0,2).toLowerCase();s=L.indexOf(b)>=0?b:'en';localStorage.setItem(k,s);}
if(cur==='en'&&s!=='en'&&L.indexOf(s)>0){location.replace('/'+s+location.pathname+location.search+location.hash);}}catch(e){}})();`;

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ slug?: string[] }> }) {
  const r = resolve((await params).slug);
  if (!r) notFound();
  return (
    <html lang={r.locale} dir={isRtl(r.locale) ? 'rtl' : 'ltr'} className={`${manrope.variable} ${vazirmatn.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: languageScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
