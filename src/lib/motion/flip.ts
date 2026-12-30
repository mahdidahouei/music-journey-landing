/**
 * The language flip: when the reading direction changes (left to right and right to left) the
 * page turns over like a card, the old language on its front and the new one on its back. The
 * same motion as the Metronome app (metronome/lib/src/theme/app_transitions.dart): 620 ms, an
 * underdamped spring (damping 0.62, 8.6 rad/s) that swings about 15 degrees past and settles,
 * perspective 2.4 times the width, a dip of 8 % in size and up to 45 % shade when edge on.
 *
 * It runs as a cross-document view transition: the browser keeps a picture of the old page and of
 * the new one on the GPU and only moves those two pictures, so every frame is a compositor frame.
 * CSS cannot express a spring as one easing over several properties, so the curve is baked into
 * keyframes here at build time (linear timing between them).
 */

export const flipDurationMs = 620;

const damping = 0.62;
const omega = 8.6;

function springRaw(t: number): number {
  const wd = omega * Math.sqrt(1 - damping * damping);
  return 1 - Math.exp(-damping * omega * t) * (Math.cos(wd * t) + (damping / Math.sqrt(1 - damping * damping)) * Math.sin(wd * t));
}

const springEnd = springRaw(1);

/** The app's `_Spring` curve: 0 at the start, exactly 1 at the end, a little past 1 in between. */
export const spring = (t: number): number => springRaw(t) / springEnd;

const round = (n: number, d = 3) => Number(n.toFixed(d));

function keyframes(name: string, sign: 1 | -1, back: boolean, steps: number): string {
  const frames: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = spring(i / steps);
    const angle = back ? sign * (180 * t - 180) : sign * 180 * t;
    const edge = Math.max(0, Math.sin(Math.PI * t));
    const dip = 1 - 0.08 * edge;
    const shade = 0.45 * edge;
    frames.push(
      `${round((i / steps) * 100, 2)}%{transform:perspective(240vw) rotateY(${round(angle, 2)}deg) scale(${round(dip)});filter:brightness(${round(1 - shade)})}`,
    );
  }
  return `@keyframes ${name}{${frames.join('')}}`;
}

/**
 * The CSS for the flip, or a quick cross-fade when two languages read the same way. The page
 * script in the layout picks one by adding a view transition type (`flip-rtl`, `flip-ltr` or
 * `lang-fade`) and skips every other navigation.
 */
export function flipCss(steps = 40): string {
  const vt = '::view-transition';
  const pair = (type: string, oldName: string, newName: string) =>
    `html:active-view-transition-type(${type})${vt}-old(root){animation-name:${oldName}}` +
    `html:active-view-transition-type(${type})${vt}-new(root){animation-name:${newName}}`;
  return [
    '@view-transition{navigation:auto}',
    // Behind the card while it turns: the page's own background, darker (as in the app).
    `html:active-view-transition-type(flip-rtl,flip-ltr)${vt}{background:color-mix(in srgb,var(--surface) 45%,#000)}`,
    `html:active-view-transition-type(flip-rtl,flip-ltr)${vt}-group(root){animation:none}`,
    `html:active-view-transition-type(flip-rtl,flip-ltr)${vt}-image-pair(root){isolation:auto}`,
    `html:active-view-transition-type(flip-rtl,flip-ltr)${vt}-old(root),html:active-view-transition-type(flip-rtl,flip-ltr)${vt}-new(root){animation-duration:${flipDurationMs}ms;animation-timing-function:linear;animation-fill-mode:both;backface-visibility:hidden;mix-blend-mode:normal}`,
    // Turning to a right-to-left language the page turns towards the left, back towards the right.
    keyframes('mj-flip-front-l', -1, false, steps),
    keyframes('mj-flip-back-l', -1, true, steps),
    keyframes('mj-flip-front-r', 1, false, steps),
    keyframes('mj-flip-back-r', 1, true, steps),
    pair('flip-rtl', 'mj-flip-front-l', 'mj-flip-back-l'),
    pair('flip-ltr', 'mj-flip-front-r', 'mj-flip-back-r'),
    `html:active-view-transition-type(lang-fade)${vt}-old(root),html:active-view-transition-type(lang-fade)${vt}-new(root){animation-duration:var(--motion-medium);animation-timing-function:var(--ease-standard)}`,
    `@media (prefers-reduced-motion:reduce){${vt}-group(*),${vt}-old(*),${vt}-new(*){animation:none!important}}`,
  ].join('\n');
}

/**
 * Runs in the page head before the first paint. Keeps the language choice, opens the browser
 * language on the first visit, and decides which view transition a navigation gets: only a click
 * on a language link animates (it leaves a short-lived note with the old reading direction and
 * the scroll position, so the new language opens at the same place).
 */
export const pageScript = `(function(){try{
var K='mj-lang',V='mj-vt',L=['en','es','nl','tr','ru','fa'],d=document.documentElement,cur=d.lang;
document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[data-lang]');if(!a)return;var l=a.getAttribute('data-lang');localStorage.setItem(K,l);if(l!==cur)sessionStorage.setItem(V,d.dir+'|'+Date.now()+'|'+Math.round(scrollY));});
function read(){var v=sessionStorage.getItem(V);if(!v)return null;var p=v.split('|');return Date.now()-Number(p[1])<8000?p:null;}
function note(){var p=read();return p?p[0]:null;}
var keep=read(),vf=keep&&keep[0],vy=keep?Number(keep[2]):0;sessionStorage.removeItem(V);
function restore(){if(vy>0)scrollTo({top:vy,behavior:'instant'});}
addEventListener('pageswap',function(e){if(e.viewTransition&&!note())e.viewTransition.skipTransition();});
addEventListener('pagereveal',function(e){restore();var vt=e.viewTransition;if(!vt)return;var from=vf;vf=null;
if(!from||!vt.types||matchMedia('(prefers-reduced-motion: reduce)').matches){vt.skipTransition();return;}
vt.types.add(from===d.dir?'lang-fade':(d.dir==='rtl'?'flip-rtl':'flip-ltr'));});
document.addEventListener('DOMContentLoaded',function(){restore();vy=0;});
var s=localStorage.getItem(K);if(!s){var b=((navigator.languages&&navigator.languages[0])||navigator.language||'en').slice(0,2).toLowerCase();s=L.indexOf(b)>=0?b:'en';localStorage.setItem(K,s);}
if(cur==='en'&&s!=='en'&&L.indexOf(s)>0&&L.indexOf(location.pathname.split('/')[1])<0){location.replace('/'+s+location.pathname+location.search+location.hash);}
}catch(e){}})();`;
