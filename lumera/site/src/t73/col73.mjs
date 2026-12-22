/* test73, the home's Collections section (the house's art direction of 21 Dec 2026), English and Hebrew.
   Computer: the composition stays (three portrait cards, the editorial column, the divider, the 3D knot); the eyebrow
   and the three repeated lines go, one sentence stays under the knot, each category gains its own line drawing.
   Phone and tablet (under 1100 px): the heading and one editorial sentence with the knot beside them, the three cards as
   a native swipe gallery (scroll snapping, no library, no autoplay, no clones) with a counter, a progress line and two
   arrows, the categories as two rows of three, and the catalogue link as an outlined button.
   The knot is the page's one existing 3D emblem (.c14sym): it is only placed, never built a second time. */

const R = (n) => Math.round(n * 100) / 100;
const ring = (n, rad, r, cx = 22, cy = 22) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2; return `<circle cx="${R(cx + Math.cos(a) * rad)}" cy="${R(cy + Math.sin(a) * rad)}" r="${r}"/>`; }).join("");
const ticks = (n, r1, r2, cx = 22, cy = 22) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return `M${R(cx + Math.cos(a) * r1)} ${R(cy + Math.sin(a) * r1)}L${R(cx + Math.cos(a) * r2)} ${R(cy + Math.sin(a) * r2)}`; }).join("");
/* six line drawings on one 44 px grid, one stroke weight, round joins: a solitaire ring, a pair of drops, a chain with a
   pendant, a link bracelet, a line of stones, a plain bangle */
const ICON = {
  rings: `<circle cx="22" cy="29" r="10.500"/><path d="M15 10.800 18.400 6.500h7.200l3.400 4.300L22 18.500zM15 10.800h14M18.400 6.500l2 4.300L22 18.500l1.600-7.700 2-4.300"/>`,
  earrings: `<path d="M15 7.5v3M29.5 7.5v3"/><path d="M15 10.5c-3.6 6-5.6 10.6-5.6 14.6a5.6 5.6 0 0 0 11.2 0c0-4-2-8.600-5.600-14.600zM29.500 10.500c-3.6 6-5.6 10.6-5.6 14.6a5.6 5.6 0 0 0 11.2 0c0-4-2-8.600-5.600-14.600z" transform="translate(0 4)"/>`,
  necklaces: `<path d="M8 7.500c1.400 10.200 6.400 17.600 14 22.300 7.600-4.700 12.600-12.100 14-22.300"/><path d="M22 29.800l3.400 4.400L22 38.600l-3.400-4.400z"/><circle cx="12.600" cy="20.400" r="1.100"/><circle cx="31.400" cy="20.400" r="1.100"/>`,
  bracelets: `<circle cx="22" cy="22" r="14.500"/><circle cx="22" cy="22" r="10"/><path d="${ticks(14, 10, 14.5)}"/>`,
  tennis: ring(14, 12.4, 2.25),
  bangles: `<ellipse cx="22" cy="22" rx="15.500" ry="7.800" transform="rotate(-24 22 22)"/><ellipse cx="22" cy="23.400" rx="12.800" ry="5.400" transform="rotate(-24 22 23.400)"/>`,
};
const draw = (k, c) => `<svg class="${c}" viewBox="0 0 44 44" width="44" height="44" aria-hidden="true" focusable="false">${ICON[k].replace(/(\d)00(?=[^\d.]|$)/g, "$1")}</svg>`;
const svg = (k) => `<span class="c73iw">${draw(k, "c73ic")}${k === "bangles" ? "" : draw(k, "c73ic c73sh")}</span>`;

const TXT = {
  hD: ["Our signature collections", "קולקציות החתימה שלנו"], hM: ["Our signature", "החתימה שלנו"],
  lD: ["The SILAVU knot takes shape as a bracelet, a ring and a pendant.", "הקשר של <bdi>SILAVU</bdi> מקבל שלוש צורות. צמיד, טבעת ותליון."],
  lM: ["Three expressions.<br>Discover MOMENT, ICON and SOUL.<br>Find the piece that feels like you.", "שלושה ביטויים.<br>גלו את ⁨MOMENT⁩, ⁨ICON⁩ ו־⁨SOUL⁩.<br>מצאו את התכשיט שמרגיש כמוכם."],
  all: ["View all jewelry", "לכל התכשיטים"],
  prev: ["Previous collection", "הקולקציה הקודמת"], next: ["Next collection", "הקולקציה הבאה"],
  group: ["Collections", "הקולקציות"], of: ["of", "מתוך"],
};

export function col73(h, he) {
  const a = h.indexOf('<section id="collection"'), b = h.indexOf("</section>", a); if (a < 0 || b < 0) throw new Error("test73: collections section");
  let s = h.slice(a, b);
  const T = ([e, x]) => (he ? x : e), esc = (v) => v.replace(/"/g, "&quot;"), D = ([e, x]) => `data-en="${esc(e)}" data-he="${esc(x)}"`;
  const two = (d, m) => `<span class="c73d" ${D(d)}>${T(d)}</span><span class="c73m" ${D(m)}>${T(m)}</span>`;
  const rx = (re, to, what) => { const n = s.replace(re, to); if (n === s) throw new Error("test73: collections: " + what); s = n; };
  rx(/<p class="c14eyb">[\s\S]*?<\/p>\s*/, "", "eyebrow");
  rx(/<h2 class="c14h" id="c14h"[^>]*>[\s\S]*?<\/h2>/, `<h2 class="c14h" id="c14h">${two(TXT.hD, TXT.hM)}</h2>`, "heading");
  rx(/<p class="c14lead"[^>]*>[\s\S]*?<\/p>/, `<p class="c14lead">${two(TXT.lD, TXT.lM)}</p>`, "sentence");
  rx(/<p class="c14more"[^>]*>[\s\S]*?<\/p>\s*/, "", "long paragraph");
  /* the gallery's controls, right after the cards */
  rx(/(<div class="c14cards")>/, `$1 role="group" aria-roledescription="carousel" aria-label="${T(TXT.group)}" data-aria-he="${TXT.group[1]}">`, "cards");
  const arrow = '<svg viewBox="0 0 26 12" aria-hidden="true" focusable="false"><path d="M0 6h25M19.500 1 25 6l-5.500 5"/></svg>'.replace(/\.500/g, ".5");
  rx(/(<a class="c15all")/, `<div class="c73ctl"><p class="c73n"><b class="c73cur">01</b><i aria-hidden="true"></i><span>03</span></p><span class="c73bar" aria-hidden="true"><i></i></span>` +
    `<button type="button" class="c73pv" aria-label="${T(TXT.prev)}" data-aria-en="${TXT.prev[0]}" data-aria-he="${TXT.prev[1]}" disabled>${arrow}</button>` +
    `<button type="button" class="c73nx" aria-label="${T(TXT.next)}" data-aria-en="${TXT.next[0]}" data-aria-he="${TXT.next[1]}">${arrow}</button>` +
    `<span class="c73live" aria-live="polite" data-of-en="${TXT.of[0]}" data-of-he="${TXT.of[1]}"></span></div>\n    $1`, "controls");
  rx(/(<a class="c15all"[^>]*>)<span[^>]*>[^<]*<\/span>/, `$1<span ${D(TXT.all)}>${T(TXT.all)}</span>${arrow.replace("<svg ", '<svg class="c73ar" ')}`, "catalogue link");
  for (const k of Object.keys(ICON)) {
    if (k === "bangles") rx(/(<span class="c16it c16soon">)/, `$1${svg(k)}`, "icon bangles");
    else rx(new RegExp(`(<a class="c16it" href="[^"]*\\?c=${k}">)`), `$1${svg(k)}`, "icon " + k);
  }
  h = h.slice(0, a) + s + h.slice(b);
  if (!h.includes("</body>")) throw new Error("test73: collections: body");
  return h.replace("</body>", `<script id="col73js">${JS}</script>\n</body>`);
}

/* the gallery: the browser scrolls and snaps; this only reads which card is in view and moves to the next one on request */
const JS = `(function(){var S=document.getElementById("collection"),t=S&&S.querySelector(".c14cards"),ctl=S&&S.querySelector(".c73ctl");if(!t||!ctl)return;
var cards=[].slice.call(t.querySelectorAll(".c14card")),n=cards.length,cur=ctl.querySelector(".c73cur"),bar=ctl.querySelector(".c73bar i"),pv=ctl.querySelector(".c73pv"),nx=ctl.querySelector(".c73nx"),live=ctl.querySelector(".c73live"),at=-1,raf=0,said=0;
var rtl=function(){return getComputedStyle(t).direction==="rtl"},he=function(){return document.documentElement.lang==="he"},calm=matchMedia("(prefers-reduced-motion: reduce)");
function idx(){var max=t.scrollWidth-t.clientWidth,x=Math.abs(t.scrollLeft);if(max<4||x<3)return 0;if(x>max-3)return n-1;var tr=t.getBoundingClientRect(),best=0,most=-1;cards.forEach(function(c,i){var r=c.getBoundingClientRect(),o=Math.min(r.right,tr.right)-Math.max(r.left,tr.left);if(o>most+1){most=o;best=i}});return best}
function paint(){raf=0;var i=idx();if(i===at)return;at=i;cur.textContent="0"+(i+1);bar.style.transform="translateX("+(rtl()?-1:1)*i*100+"%)";pv.disabled=i===0;nx.disabled=i===n-1;
cards.forEach(function(c,k){if(k===i)c.setAttribute("aria-current","true");else c.removeAttribute("aria-current")});
if(said){var b=cards[i].querySelector("b");live.textContent=(b?b.textContent:"")+", "+(i+1)+" "+live.getAttribute(he()?"data-of-he":"data-of-en")+" "+n}}
function go(i){i=Math.max(0,Math.min(n-1,i));var c=cards[i],tr=t.getBoundingClientRect(),r=c.getBoundingClientRect(),cs=getComputedStyle(t),pad=parseFloat(cs.scrollPaddingInlineStart)||parseFloat(cs.paddingInlineStart)||0;
said=1;t.scrollBy({left:rtl()?r.right-(tr.right-pad):r.left-(tr.left+pad),behavior:calm.matches?"auto":"smooth"})}
t.addEventListener("scroll",function(){if(!raf)raf=requestAnimationFrame(paint)},{passive:true});addEventListener("resize",function(){at=-1;paint()});
t.addEventListener("focusin",function(e){var c=e.target.closest&&e.target.closest(".c14card"),i=cards.indexOf(c);if(i<0||i===at||t.scrollWidth<=t.clientWidth+2||!c.matches(":focus-visible"))return;go(i)});
pv.addEventListener("click",function(){go(at-1)});nx.addEventListener("click",function(){go(at+1)});
t.addEventListener("keydown",function(e){if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;if(t.scrollWidth<=t.clientWidth+2)return;var f=(e.key==="ArrowRight")!==rtl()?1:-1;e.preventDefault();go(at+f);var c=cards[Math.max(0,Math.min(n-1,at+f))];if(c)c.focus({preventScroll:true})});
/* in the gallery every card is simply there: the entrance made for the stacked cards is not replayed on each swipe */
if(matchMedia("(max-width:1099px)").matches)cards.forEach(function(c){c.classList.add("in","live")});
paint()})();`;

export const CSS_COL73 = `
/* ---- test73: the Collections section (21 Dec 2026) ---- */
html body section#collection.c14col.c15 .c73m,html body section#collection.c14col.c15 .c73ar,html body section#collection.c14col.c15 .c73ctl{display:none}
html body section#collection.c14col.c15 .c73iw{position:relative;display:block;width:34px;height:34px;transition:transform .4s cubic-bezier(.2,.8,.2,1)}
html body section#collection.c14col.c15 .c73ic{display:block;width:100%;height:100%;fill:none;stroke:#d9c39a;stroke-width:1.05;stroke-linecap:round;stroke-linejoin:round;overflow:visible}
/* the passing light: the same drawing in a paler stroke, seen only through a narrow band that crosses it once */
html body section#collection.c14col.c15 .c73sh{position:absolute;inset:0;stroke:#fff6e2;stroke-width:1.3;opacity:0;pointer-events:none;-webkit-mask-image:linear-gradient(105deg,transparent 38%,#000 50%,transparent 62%);mask-image:linear-gradient(105deg,transparent 38%,#000 50%,transparent 62%);-webkit-mask-size:300% 100%;mask-size:300% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-position:120% 0;mask-position:120% 0}
html body section#collection.c14col.c15 .c16nav .c16w{transition:color .4s ease}
html body section#collection.c14col.c15 .c16soon .c73ic{opacity:.5}
html body section#collection.c14col.c15 .c16nav .c16soon small{position:static!important;inset:auto!important;margin:-6px 0 0!important;transform:none!important}
html body section#collection.c14col.c15 .c73live{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (min-width:1100px){
  html body section#collection.c14col.c15 .c14lead{max-width:21em;margin-top:14px!important;text-wrap:balance}
  html body section#collection.c14col.c15 .c14sym{height:172px!important}
  html body section#collection.c14col.c15 .c73iw{width:38px;height:38px}
  html body section#collection.c14col.c15 .c16nav .c16it{gap:13px!important;padding-top:4px;padding-bottom:4px}
  html body section#collection.c14col.c15 .c16nav{height:auto!important;min-height:96px;row-gap:18px!important}
  /* a hairline that opens from the centre under the name */
  html body section#collection.c14col.c15 .c16nav .c16ln{display:block!important;position:static!important;inset:auto!important;width:32px!important;height:1px!important;margin:-4px 0 0!important;background:#d9c39a!important;opacity:.9;transform:scaleX(0)!important;transform-origin:50% 50%;transition:transform .4s cubic-bezier(.2,.8,.2,1)}
  html body section#collection.c14col.c15 a.c16it:focus-visible .c73iw{transform:translateY(-3px) scale(1.06)}
  html body section#collection.c14col.c15 a.c16it:focus-visible .c16w{color:#fff6e6!important;-webkit-text-fill-color:#fff6e6!important;text-shadow:none!important;transform:none!important}
  html body section#collection.c14col.c15 a.c16it:focus-visible .c16ln{transform:scaleX(1)!important}
  html body section#collection.c14col.c15 .c15all{align-self:center}
  /* narrower computers: the caption takes more of the card, so the bracelet and the pendant are lifted clear of it */
  html body section#collection.c14col.c15 .c14card:nth-child(1) .c14pic img,html body section#collection.c14col.c15 .c14card:nth-child(3) .c14pic img{margin-top:calc(clamp(0px,(1760px - 100vw) * .09,54px) * -1)}
}
@media (min-width:1100px) and (hover:hover) and (pointer:fine){
  html body section#collection.c14col.c15 a.c16it:hover .c73iw{transform:translateY(-3px) scale(1.06)}
  /* what is pointed at stays bright and its neighbours step back a little */
  html body section#collection.c14col.c15 .c16nav .c16it{transition:opacity .25s ease}
  html body section#collection.c14col.c15 .c16nav:has(a.c16it:hover) .c16it:not(:hover){opacity:.42}
  html body section#collection.c14col.c15:has(.c14card:hover) .c14card:not(:hover) .c14pic img{filter:brightness(.62) saturate(.8) contrast(1.04)!important}
  html body section#collection.c14col.c15 a.c16it:hover .c73sh,html body section#collection.c14col.c15 a.c16it:focus-visible .c73sh{opacity:1;-webkit-mask-position:-20% 0;mask-position:-20% 0;transition:-webkit-mask-position .45s ease-in-out,mask-position .45s ease-in-out}
  html body section#collection.c14col.c15 a.c16it:hover .c16w{color:#fff6e6!important;-webkit-text-fill-color:#fff6e6!important;text-shadow:none!important;transform:none!important}
  html body section#collection.c14col.c15 a.c16it:hover .c16ln{transform:scaleX(1)!important}
}
@media (max-width:1099px){
  html body section#collection.c14col.c15 .c73d{display:none}
  html body section#collection.c14col.c15 .c73m{display:inline}
  html body section#collection.c14col.c15 .c14wrap{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;column-gap:12px!important;row-gap:0!important;padding-inline:20px!important;--g73:20px}
  html body section#collection.c14col.c15 .c14intro{display:contents!important}
  html body section#collection.c14col.c15 .c14h{grid-column:1!important;grid-row:1!important;order:0!important;margin:0!important;align-self:end;justify-self:start!important;width:auto!important;max-width:none!important;font-size:clamp(21px,6.1vw,26px)!important;line-height:1.15!important;letter-spacing:.2em!important;text-align:start!important}
  html body section#collection.c14col.c15 .c14rule{display:none!important}
  html body section#collection.c14col.c15 .c14lead::first-line{font-size:inherit!important;color:inherit!important;letter-spacing:inherit!important;line-height:inherit!important}
  html body section#collection.c14col.c15 .c14lead{grid-column:1 / -1!important;grid-row:2!important;order:0!important;align-self:start;justify-self:stretch!important;width:auto!important;max-width:none!important;margin:14px 0 0!important;padding:0!important;text-align:start!important;font:400 clamp(15px,4.1vw,16.5px)/1.6 Jost,system-ui,sans-serif!important;font-style:normal!important;letter-spacing:.01em!important;color:rgba(217,195,154,.94)!important;text-wrap:wrap}
  html[lang="he"] body section#collection.c14col.c15 .c14lead{font:400 clamp(15px,4.1vw,16.5px)/1.65 Heebo,Assistant,system-ui,sans-serif!important;letter-spacing:0!important}
  /* phones and tablets: no emblem here (it is never built, the flat symbol and the canvas are both absent) */
  html body section#collection.c14col.c15 .c14sym{display:none!important}
  /* the gallery */
  html body section#collection.c14col.c15 .c14cards{grid-column:1 / -1!important;grid-row:3!important;order:0!important;display:flex!important;gap:12px!important;margin:24px calc(var(--g73) * -1) 0!important;padding:0 var(--g73)!important;width:auto!important;height:auto!important;
    overflow-x:auto!important;overflow-y:hidden!important;scroll-snap-type:x mandatory;scroll-padding-inline:var(--g73);overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;scrollbar-width:none;touch-action:pan-x pan-y}
  html body section#collection.c14col.c15 .c14cards::-webkit-scrollbar{display:none}
  html body section#collection.c14col.c15 .c14card{flex:0 0 min(85vw,430px)!important;width:auto!important;height:auto!important;aspect-ratio:9 / 10!important;border-radius:16px!important;scroll-snap-align:start;scroll-snap-stop:always;transform:none!important;opacity:1!important;clip-path:none!important}
  html body section#collection.c14col.c15 .c14card .c14pic{inset:0!important;width:100%!important;height:100%!important;transform:none!important;clip-path:none!important;opacity:1!important}
  html body section#collection.c14col.c15 .c14card .c14pic img{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important;object-position:50% 42%;transform:none!important;opacity:1!important;filter:none!important}
  html body section#collection.c14col.c15 .c14card:nth-child(2) .c14pic img{object-position:38% 50%}
  html body section#collection.c14col.c15 .c14card:nth-child(3) .c14pic img{inset:-9% 0 auto 0!important;height:109%!important;object-position:50% 0}
  html body section#collection.c14col.c15 .c14card .c14pic::after{content:"";position:absolute;inset:auto 0 0 0;height:42%;background:linear-gradient(180deg,rgba(8,7,6,0),rgba(8,7,6,.5) 55%,rgba(8,7,6,.78));pointer-events:none}
  html body section#collection.c14col.c15 .c14card .c14t{inset:auto 20px 20px 20px!important;width:auto!important;height:auto!important;gap:6px!important;opacity:1!important;transform:none!important}
  html body section#collection.c14col.c15 .c14card .c14t b{font-size:clamp(22px,6.2vw,26px)!important;line-height:1!important;letter-spacing:.2em!important}
  html body section#collection.c14col.c15 .c14card .c14t span{font-size:15px!important;padding-inline-end:64px!important;padding-inline-start:0!important}
  html body section#collection.c14col.c15 .c14card .c14go{inset:auto 20px 20px auto!important;width:42px!important;height:42px!important;transform:none!important;opacity:1!important}
  html[dir="rtl"] body section#collection.c14col.c15 .c14card .c14go{inset:auto auto 20px 20px!important}
  /* counter, progress, arrows */
  html body section#collection.c14col.c15 .c73ctl{grid-column:1 / -1;grid-row:4;display:flex;align-items:center;gap:14px;margin:18px 0 0;min-height:44px}
  html body section#collection.c14col.c15 .c73n{display:flex;align-items:center;gap:10px;margin:0;font:400 12.5px/1 Jost,system-ui,sans-serif;letter-spacing:.2em;color:rgba(243,236,224,.5);font-variant-numeric:tabular-nums;direction:ltr}
  html body section#collection.c14col.c15 .c73n b{font-weight:400;color:#d9c39a}
  html body section#collection.c14col.c15 .c73n i{display:block;width:16px;height:1px;background:rgba(217,195,154,.55)}
  html body section#collection.c14col.c15 .c73bar{position:relative;flex:1 1 auto;height:1px;background:rgba(243,236,224,.16);overflow:hidden}
  html body section#collection.c14col.c15 .c73bar i{position:absolute;inset:0 auto 0 0;width:33.34%;background:#d9c39a;transition:transform .3s cubic-bezier(.2,.8,.2,1)}
  html[dir="rtl"] body section#collection.c14col.c15 .c73bar i{inset:0 0 0 auto}
  html body section#collection.c14col.c15 .c73pv,html body section#collection.c14col.c15 .c73nx{flex:0 0 44px;width:44px;height:44px;display:grid;place-items:center;padding:0;border:0;background:none;color:#f3ece0;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:opacity .2s ease,transform .12s ease}
  html body section#collection.c14col.c15 .c73pv{margin-inline-start:2px}
  html body section#collection.c14col.c15 .c73nx{margin-inline-end:-9px}
  html body section#collection.c14col.c15 .c73ctl svg{width:26px;height:12px;fill:none;stroke:currentColor;stroke-width:1;stroke-linecap:round;stroke-linejoin:round}
  html body section#collection.c14col.c15 .c73pv svg{transform:scaleX(-1)}
  html[dir="rtl"] body section#collection.c14col.c15 .c73pv svg{transform:none}
  html[dir="rtl"] body section#collection.c14col.c15 .c73nx svg{transform:scaleX(-1)}
  html body section#collection.c14col.c15 .c73ctl button:disabled{opacity:.28;cursor:default}
  html body section#collection.c14col.c15 .c73ctl button:not(:disabled):active{transform:scale(.94)}
  html body section#collection.c14col.c15 .c73ctl button:focus-visible{outline:1px solid #d9c39a;outline-offset:-4px;border-radius:50%}
  /* categories: two rows of three, the drawing above its name */
  html body section#collection.c14col.c15 .c69cat{grid-column:1 / -1!important;grid-row:5!important;order:0!important;margin:30px 0 0!important}
  html body section#collection.c14col.c15 .c16nav{grid-column:1 / -1!important;grid-row:6!important;order:0!important;display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;row-gap:10px!important;column-gap:0!important;margin:18px 0 0!important;height:auto!important;align-items:start!important}
  html body section#collection.c14col.c15 .c16nav .c16it{height:auto!important;min-height:86px;padding:10px 2px!important;gap:11px!important;justify-content:flex-start!important}
  html body section#collection.c14col.c15 .c16nav .c16it::before,html body section#collection.c14col.c15 .c16nav .c16it::after,html body section#collection.c14col.c15 .c16nav .c16ln{display:none!important}
  html body section#collection.c14col.c15 .c16nav .c16w{padding:0 0 0 .2em!important;font-size:clamp(10.5px,2.9vw,11.5px)!important;letter-spacing:.2em!important;line-height:1.3!important;white-space:nowrap}
  html[lang="he"] body section#collection.c14col.c15 .c16nav .c16w{padding:0!important;font-size:15px!important;letter-spacing:0!important}
    html body section#collection.c14col.c15 a.c16it:active .c73iw{transform:scale(.95)}
  /* the catalogue: a thin outlined button */
  html body section#collection.c14col.c15 .c15all{grid-column:1 / -1!important;grid-row:7!important;order:0!important;display:flex!important;justify-content:center!important;align-items:center!important;gap:22px!important;width:auto!important;height:54px!important;margin:26px 20px 2px!important;padding:0 18px!important;border:1px solid rgba(217,195,154,.6)!important;border-radius:999px!important;font-size:11.5px!important;letter-spacing:.3em!important;text-decoration:none!important}
  html body section#collection.c14col.c15 .c15all>i,html body section#collection.c14col.c15 .c15all::before,html body section#collection.c14col.c15 .c15all::after,html body section#collection.c14col.c15 .c15all span::after,html body section#collection.c14col.c15 .c15all span::before{display:none!important}
  html body section#collection.c14col.c15 .c15all span{border:0!important;padding:0!important;background:none!important}
  html body section#collection.c14col.c15 .c15all .c73ar{display:block;flex:0 0 26px;width:26px;height:12px;fill:none;stroke:currentColor;stroke-width:1;stroke-linecap:round;stroke-linejoin:round}
  html[dir="rtl"] body section#collection.c14col.c15 .c15all .c73ar{transform:scaleX(-1)}
  html[lang="he"] body section#collection.c14col.c15 .c15all{letter-spacing:.04em!important;font-size:15px!important}
  html[lang="he"] body section#collection.c14col.c15 .c14h,html[lang="he"] body section#collection.c14col.c15 .c14card .c14t b{letter-spacing:.04em!important}
  html body section#collection.c14col.c15 .c15all:active{transform:scale(.98)}
}
@media (min-width:768px) and (max-width:1099px){
  /* tablets: the same heading and cards, all three side by side (nothing to swipe), the categories in one row */
  html body section#collection.c14col.c15 .c14wrap{padding-inline:32px!important;--g73:32px}
  html body section#collection.c14col.c15 .c14cards{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:14px!important;margin:26px 0 0!important;padding:0!important;overflow:visible!important;scroll-snap-type:none}
  html body section#collection.c14col.c15 .c14card{flex:none!important;aspect-ratio:4 / 5!important}
  html body section#collection.c14col.c15 .c14card .c14t{inset:auto 16px 16px 16px!important}
  html body section#collection.c14col.c15 .c14card .c14t b{font-size:clamp(18px,2.5vw,24px)!important;letter-spacing:.16em!important}
  html body section#collection.c14col.c15 .c14card .c14t span{font-size:14px!important;padding-inline-end:50px!important}
  html body section#collection.c14col.c15 .c14card .c14go{inset:auto 16px 16px auto!important;width:38px!important;height:38px!important}
  html[dir="rtl"] body section#collection.c14col.c15 .c14card .c14go{inset:auto auto 16px 16px!important}
  html body section#collection.c14col.c15 .c73ctl{display:none}
  html body section#collection.c14col.c15 .c14lead{max-width:none}
  html body section#collection.c14col.c15 .c16nav{grid-template-columns:repeat(6,minmax(0,1fr))!important}
  html body section#collection.c14col.c15 .c15all{max-width:420px;margin-inline:auto!important;width:100%!important}
}
@media (prefers-reduced-motion:reduce){html body section#collection.c14col.c15 .c73bar i,html body section#collection.c14col.c15 .c73iw,html body section#collection.c14col.c15 .c16nav .c16ln{transition:none!important}html body section#collection.c14col.c15 a.c16it:hover .c73iw,html body section#collection.c14col.c15 a.c16it:focus-visible .c73iw{transform:none}html body section#collection.c14col.c15 .c73sh{display:none}html body section#collection.c14col.c15 .c14cards{scroll-behavior:auto}}
`;
