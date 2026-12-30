import { buttonClass } from '../ui/button-class';
import { Icon } from '../ui/Icon';
import { Button } from '../ui/Button';
import { StoreButtons } from '../sections/Blocks';
import type { Locale } from '@/i18n/locales';
import type { Messages } from '@/i18n/messages';
import { links } from '@/site/links';
import type { openPages } from '@/site/pages';

type P = { locale: Locale; t: Messages; page: (typeof openPages)[number] };

/**
 * Builds the "Open Music Journey" button in the browser. This page only shows when the phone did
 * not open the link in the app (app not installed, or the person chose the browser). Android: an
 * intent for the same https link aimed at app.musicjourney (Chrome opens Google Play when the app
 * is missing). iOS: the musicjourney:// scheme, because a tap on a link to the same site never
 * opens an app there. Computers get a hint to open the link on the phone instead. An /open/ link
 * this site has no page for comes from the 404 page as /open/?link=<the link> (see openRedirect);
 * only plain path characters are taken from it, never a '#', so it cannot change the intent.
 */
export const openScript = `(function(){try{
var a=document.getElementById('open-app'),h=document.getElementById('open-hint');if(!a||!h)return;
var ua=navigator.userAgent||'',android=/Android/i.test(ua),ios=/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
var path=location.pathname.replace(/^\\/(es|nl|tr|ru|fa)(?=\\/)/,'').replace(/\\/+$/,''),q=location.search;
var link=path==='/open'&&new URLSearchParams(q).get('link');
if(link&&/^\\/open\\/[A-Za-z0-9\\-._~\\/?=&%+]*$/.test(link)){var i=link.indexOf('?');path=(i<0?link:link.slice(0,i)).replace(/\\/+$/,'');q=i<0?'':link.slice(i);}else if(link){q='';}
if(android){a.href='intent://musicjourney.app'+path+q+'#Intent;scheme=https;package=app.musicjourney;end';}
else if(ios){a.href='musicjourney://app'+(path.replace(/^\\/open/,'')||'/')+q;}
else{h.hidden=false;return;}
a.parentNode.hidden=false;
}catch(e){}})();`;

/** On the 404 page: an unknown /open/... address goes to the fallback page, keeping the link. */
export const openRedirect = `(function(){try{
var m=location.pathname.match(/^\\/(?:(es|nl|tr|ru|fa)\\/)?(open\\/.*)$/);
if(m)location.replace((m[1]?'/'+m[1]:'')+'/open/?link='+encodeURIComponent('/'+m[2]+location.search));
}catch(e){}})();`;

export function Open({ t, page }: P) {
  const o = t.open;
  return (
    <section className="center-page">
      <div className="wrap stack">
        <div className="card">
          <img src="/images/logo.png" alt="" width={64} height={64} />
          <h1 className="headline-m">{o.title}</h1>
          <p className="muted">{o.leads[page.key]}</p>
          <div className="actions" hidden>
            <a id="open-app" className={buttonClass('filled', 'btn-large')} href="#">
              <Icon name="open_in_new" />
              {o.openButton}
            </a>
          </div>
          <p id="open-hint" className="muted" hidden>
            {o.phoneHint}
          </p>
        </div>
        <div className="card">
          <h2 className="title-l">{o.getTitle}</h2>
          <p className="muted">{o.getText}</p>
          <div className="actions">
            <StoreButtons t={t} variant="outlined" />
          </div>
        </div>
        <div className="card">
          <h2 className="title-l">{o.staffTitle}</h2>
          <p className="muted">{o.staffText}</p>
          <div className="actions">
            <Button href={links.schoolsDashboard} variant="outlined" icon="apartment" soon={t.common.comingSoon}>
              {o.staffCta}
            </Button>
          </div>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: openScript }} />
    </section>
  );
}
