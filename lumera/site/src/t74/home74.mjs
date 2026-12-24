/* the home page of test74 in the language of the collections page: under the opening film a moving band of the five symbols,
   the five collections as five scenes, their pieces on white, and three worn photographs. Everything it says is taken from the
   finished pages (home and jewellery, each in its own language); nothing is written or invented here except W below. */
import { WILD_CSS, WILD_JS } from "./wild74.mjs";
const W = {
  en: { col: "Collections", pcs: "The pieces", gold: "Gold", see: "Discover the collection", w: "White gold", y: "Yellow gold", r: "Rose gold", tabs: "Choose a collection", pause: "Pause effects", play: "Play effects" },
  he: { col: "הקולקציות", pcs: "התכשיטים", gold: "זהב", see: "לגלות את הקולקציה", w: "זהב לבן", y: "זהב צהוב", r: "זהב ורוד", tabs: "בחירת קולקציה", pause: "עצירת אפקטים", play: "הפעלת אפקטים" },
  ar: { col: "المجموعات", pcs: "المجوهرات", gold: "الذهب", see: "اكتشفوا المجموعة", w: "ذهب أبيض", y: "ذهب أصفر", r: "ذهب وردي", tabs: "اختيار مجموعة", pause: "إيقاف المؤثرات", play: "تشغيل المؤثرات" },
};
const NAME = { w: "", y: "#yellow", r: "#rose" };
const need = (m, what) => { if (!m) throw new Error("home74: " + what); return m; };

export function home74(x, list, { COLS, sym: sy, src }) {
  const sym = k => sy(k).replace('class="k"', 'class="kn"'); /* .k is a text style on this page */
  const lang = need(x.match(/<html[^>]*?\blang="(\w\w)/), "lang")[1], T = W[lang] || W.en;
  const sec = need(x.match(/<section id="collection"[\s\S]*?<\/section>/), "collection")[0];
  const root = u => u.replace(/^(?:\.\.\/)+/, "");
  const h2 = need(sec.match(/<span class="c73d"[^>]*>([\s\S]*?)<\/span>/), "heading")[1];
  const all = need(sec.match(/<a class="c15all" href="([^"]*)"><span[^>]*>([\s\S]*?)<\/span>/), "all");
  const cats = [...sec.matchAll(/<a class="c16it" href="([^"]*)"><span class="c73iw">(<svg[\s\S]*?<\/svg>)[\s\S]*?<span class="c16w"[^>]*>([\s\S]*?)<\/span>/g)];
  if (cats.length !== 5) throw new Error("home74: categories " + cats.length);
  const hero = need(x.match(/<p class="p rv late d2"(?:\s[\w-]+="[^"]*")*\s*>([\s\S]*?)<\/p>/), "hero line")[1];
  const say = {}, link = {};
  for (const [k] of COLS) { const m = need(list.match(new RegExp(`<li class="oth f74" data-k="${k}">[\\s\\S]*?</li>`)), "words of " + k)[0];
    say[k] = need(m.match(/<p [^>]*>([\s\S]*?)<\/p>/), "line of " + k)[1]; link[k] = root(need(m.match(/id="go-\w+" href="([^"]*)"/), "link of " + k)[1]); }
  const cards = [...list.matchAll(/<li class="c" data-id="([^"]*)"[\s\S]*?<\/li>/g)].map(m => { const c = m[0], a = need(c.match(/<h2 class="nm"><a href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/), "card");
    return { id: m[1], col: c.match(/data-col="([^"]*)"/)[1], v: c.match(/data-v="([^"]*)"/)[1], g: c.match(/data-g="([^"]*)"/)[1], href: root(a[1]).split("#")[0], name: a[2], kind: c.match(/<p class="ds"[^>]*>([\s\S]*?)<\/p>/)[1], price: c.match(/<p class="pr"[^>]*>([\s\S]*?)<\/p>/)[1] }; });
  const by = id => need(cards.find(c => c.id === id), "piece " + id);
  const pic = (id, g, v, sz, cls, alt = "") => { const u = src(id, g, v); return `<img class="${cls}" src="${u}-640.webp" srcset="${u}-640.webp 640w, ${u}-900.webp 900w, ${u}-1254.webp 1254w" sizes="${sz}" width="1254" height="1254" alt="${alt}" loading="lazy" decoding="async">`; };
  const plain = s => s.replace(/<[^>]+>/g, "").trim();

  const band = COLS.map(([k, n]) => `<li>${sym(k)}<b dir="ltr">${n}</b></li>`).join("");
  const roll = `<div class="ro74" aria-hidden="true"><div class="rt74"><ul>${band.repeat(2)}</ul><ul>${band.repeat(2)}</ul></div></div>`;

  const five = `<div class="fi74">${COLS.map(([k, n], i) => `<a href="${link[k]}" class="${i ? "" : "op"}" data-k="${k}"><img src="p74/h/${k}-720.webp" srcset="p74/h/${k}-720.webp 720w, p74/h/${k}-1080.webp 1080w" sizes="(min-width:901px) 42vw, 80vw" width="1080" height="1500" alt="" loading="lazy" decoding="async"><span class="tx74">${sym(k)}<b dir="ltr">${n}</b><em>${say[k]}</em><u>${T.see}</u></span></a>`).join("")}</div>`;

  const tab = COLS.map(([k, n], i) => `<button type="button" role="tab" id="tb-${k}" aria-controls="pn-${k}" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-k="${k}"><span>${sym(k)}</span><b dir="ltr">${n}</b></button>`).join("");
  const panel = COLS.map(([k], i) => { const cs = cards.filter(c => c.col === k); if (cs.length !== 4) throw new Error("home74: pieces of " + k); const g = cs[0].g;
    return `<div class="pn74" role="tabpanel" id="pn-${k}" aria-labelledby="tb-${k}" data-g="${g}" ${i ? "hidden" : ""}><ul>${cs.map(c => `<li><a href="${c.href}${NAME[g]}" data-h="${c.href}" data-id="${c.id}" data-v="${c.v}"><span class="ph74">${pic(c.id, g, c.v, "(min-width:901px) 24vw, 46vw", "a")}${pic(c.id, g, "worn", "(min-width:901px) 24vw, 46vw", "o")}</span><b>${c.name}</b><small>${c.kind}</small><i>${c.price}</i></a></li>`).join("")}</ul></div>`; }).join("");
  const gold = `<div class="go4" role="group" aria-label="${T.gold}">${["w", "y", "r"].map(g => `<button type="button" data-m="${g}" aria-pressed="${g === cards.find(c => c.col === COLS[0][0]).g}" aria-label="${T[g]}" title="${T[g]}"><i class="${g}"></i></button>`).join("")}</div>`;
  const cat = `<nav class="ca74" aria-label="${T.pcs}">${cats.map(c => `<a href="${c[1]}">${c[2].replace(/class="c73ic"/, "")}<span>${c[3]}</span></a>`).join("")}</nav>`;

  const worn = [["lneck", "y", "big"], ["eclipse", "w", ""], ["dneck", "w", ""]].map(([id, g, c]) => { const p = by(id); return `<a class="${c}" href="${p.href}${NAME[g]}">${pic(id, g, "worn", c ? "(min-width:901px) 60vw, 100vw" : "(min-width:901px) 32vw, 50vw", "", plain(p.name))}<span><b>${p.name}</b><small>${p.kind}</small></span></a>`; }).join("");

  const out = `<section id="collection" class="h74" data-n="01" data-title-en="Collection" data-title-he="הקולקציה" aria-labelledby="h74t">
${roll}<div class="hd74"><h2 id="h74t">${h2}</h2></div>${five}
<div class="wh74"><div class="hd74"><h2>${T.pcs}</h2>${gold}</div><div class="tb74" role="tablist" aria-label="${T.tabs}">${tab}</div>${panel}
<p class="al74"><a href="${all[1]}">${all[2]}</a></p>${cat}
<div class="wo74"><p class="ln74">${hero.replace(/<br\s*\/?>/g, " ")}</p>${worn}</div></div></section>`;
  /* the floating button leaves while the pieces are on the screen */
  if (!x.includes("#collection .c73ctl',off")) throw new Error("home74: floating button");
  x = x.replace("#collection .c73ctl',off", "#collection .fi74,#collection .bs74,#collection .pn74:not([hidden]),#collection .wo74',off");
  return x.replace(sec, () => out).replace(/<\/head>/, () => `<style id="hcss74">${CSS}${WILD_CSS}</style></head>`).replace(/<\/body>/, () => `<script id="hjs74">${JS}\n${WILD_JS({ tabs: T.tabs, pause: T.pause, play: T.play })}</script></body>`);
}

const H = "html body section#collection.h74";
const CSS = `
${H}{display:block;padding:0!important;margin:0;min-height:0;background:#000;color:#f6f1e6;overflow:clip;--g:clamp(16px,3.4vw,56px);--e:cubic-bezier(.2,.8,.2,1)}
${H} :is(ul,li,p,h2){list-style:none;margin:0;padding:0;max-width:none}${H} a{color:inherit;text-decoration:none!important}
${H} svg{display:block;overflow:visible;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round}${H} svg.kn{fill:currentColor;stroke:none}
${H} h2{font-weight:300;font-size:clamp(27px,2.7vw,46px);line-height:1.15;letter-spacing:0;text-transform:none;color:inherit;font-family:inherit}
${H} .hd74{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:clamp(34px,4.6vw,76px) var(--g) clamp(20px,2.4vw,38px)}
.ro74{direction:ltr;overflow:hidden;border-block:1px solid rgba(217,192,142,.22);-webkit-mask:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent);mask:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent)}
.rt74{display:flex;width:max-content;animation:ro74 64s linear infinite}.rt74 ul{display:flex;flex:none}
.ro74 li{display:flex;align-items:center;gap:20px;padding:clamp(18px,1.7vw,28px) clamp(28px,3.2vw,60px)!important;color:#d9c08e}
.ro74 svg{width:clamp(38px,3vw,54px);height:clamp(38px,3vw,54px);stroke-width:1.6}.ro74 svg.kn{width:clamp(27px,2.1vw,38px);height:clamp(31px,2.4vw,43px)}.ro74 .gem{fill:#000}
.ro74 b{font:300 clamp(19px,1.7vw,30px)/1 Jost,sans-serif;letter-spacing:.2em;color:#f6f1e6}
@keyframes ro74{to{transform:translate3d(-50%,0,0)}}
.fi74{display:flex;gap:10px;padding:0 var(--g);height:clamp(480px,76svh,860px)}
.fi74 a{position:relative;flex:1 1 0;min-width:0;overflow:hidden;border-radius:18px;isolation:isolate;transition:flex-grow .75s var(--e)}
.fi74 a.op{flex-grow:2.7}
.fi74 img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 0;transition:transform 1.2s var(--e),object-position .75s var(--e)}
.fi74 a:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(6,5,8,.78) 0%,rgba(6,5,8,.4) 26%,rgba(6,5,8,0) 52%)}
.tx74{position:absolute;z-index:1;inset:auto 0 0;padding:0 18px 26px;display:grid;justify-items:center;text-align:center;color:#fff}
.tx74 svg{width:52px;height:52px;stroke-width:1.75;margin-bottom:12px}.tx74 svg.kn{width:36px;height:41px;margin-block:5px 18px}.tx74 .gem{fill:#0b0a0f}
.tx74 b{font:300 clamp(20px,1.75vw,32px)/1.1 Jost,sans-serif;letter-spacing:.14em;margin-inline-end:-.14em}
.tx74 em{font-style:normal;font-size:16px;line-height:1.4;margin-top:8px}.tx74 u{text-decoration:none;font-size:15px;line-height:1.2;margin-top:16px;padding:12px 22px;border:1px solid rgba(255,255,255,.7);border-radius:14px;white-space:nowrap}
.wh74{margin-top:clamp(34px,4.6vw,72px);background:#fff;color:#111;border-radius:28px 28px 0 0;padding-bottom:0}
.go4{display:flex;gap:2px}.go4 button{width:44px;height:44px;display:grid;place-items:center;background:none;border:0;padding:0;cursor:pointer}
.go4 i{width:22px;height:22px;border-radius:50%;box-shadow:0 0 0 1px rgba(0,0,0,.14);transition:box-shadow .15s ease}.go4 .w{background:linear-gradient(135deg,#fff,#c9ccd0)}.go4 .y{background:linear-gradient(135deg,#f3dc9d,#c79a3f)}.go4 .r{background:linear-gradient(135deg,#f6d0bd,#cf8f74)}
.go4 [aria-pressed=true] i{box-shadow:0 0 0 3px #fff,0 0 0 4px #111}
.tb74{direction:ltr;display:flex;justify-content:center;gap:clamp(4px,2.4vw,44px);padding:0 var(--g);border-bottom:1px solid #e8e6e2;margin-bottom:clamp(18px,2vw,32px)}
.tb74 button{position:relative;display:flex;align-items:center;gap:10px;min-height:64px;padding:0 10px;background:none;border:0;color:#111;opacity:.5;cursor:pointer;transition:opacity .15s ease}
.tb74 span{display:grid;place-items:center;width:34px;height:34px}.tb74 svg{width:34px;height:34px;stroke-width:1.9}.tb74 svg.kn{width:23px;height:26px}.tb74 .gem{fill:#fff}
.tb74 b{font:400 14px/1 Jost,sans-serif;letter-spacing:.12em}.tb74 button:after{content:"";position:absolute;inset:auto 8px -1px;height:2px;background:#111;transform:scaleX(0);transition:transform .25s var(--e)}
.tb74 [aria-selected=true]{opacity:1}.tb74 [aria-selected=true]:after{transform:none}
.pn74 ul{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(10px,1.2vw,20px);padding:0 var(--g)!important}
.pn74 a{display:block}.ph74{position:relative;display:block;aspect-ratio:1;overflow:hidden;border-radius:16px;background:#f5f5f5;margin-bottom:14px}
.ph74 img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.ph74 .o{opacity:0;transition:opacity .35s ease}
.pn74 b{display:block;font-weight:500;font-size:17px;line-height:1.3}.pn74 small,.pn74 i{display:block;font-style:normal;font-size:15px;line-height:1.45;color:#55524d}.pn74 i{margin-top:4px;color:#111}
.al74{text-align:center;padding:clamp(24px,2.6vw,42px) var(--g) 0!important}.al74 a{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:8px 34px;border-radius:14px;background:#0b0b0b;color:#fff!important;font-size:16px;transition:background-color .15s ease,transform .15s ease-out}
.al74 a:active,.fi74 u:active{transform:scale(.97)}
.ca74{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));max-width:900px;margin:clamp(20px,2.6vw,40px) auto 0;padding:0 var(--g)}
.ca74 a{display:grid;justify-items:center;gap:8px;padding:14px 0;font-size:15px;color:#111}.ca74 svg{width:36px;height:36px;stroke-width:1.3}
.wo74{display:grid;grid-template-columns:1.62fr 1fr;grid-template-rows:auto 1fr 1fr;gap:clamp(10px,1.2vw,20px);padding:clamp(34px,4.6vw,76px) var(--g) clamp(34px,4.6vw,76px)}
.wo74 .ln74{grid-column:1/-1;font-weight:300;font-size:clamp(27px,2.7vw,46px);line-height:1.2;text-align:center;padding-bottom:clamp(10px,1.4vw,24px)!important}
.wo74 a{position:relative;overflow:hidden;border-radius:18px;aspect-ratio:1.5;background:#eee;isolation:isolate}.wo74 .big{grid-row:2/4;aspect-ratio:auto}
.wo74 img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.2s var(--e)}.wo74 a:nth-of-type(2) img{object-position:50% 62%}.wo74 a:nth-of-type(3) img{object-position:50% 58%}
.wo74 a:after{content:"";position:absolute;inset:50% 0 0;background:linear-gradient(0deg,rgba(6,5,8,.62),rgba(6,5,8,0))}
.wo74 span{position:absolute;z-index:1;inset:auto 0 0;padding:20px 22px;color:#fff}.wo74 b{display:block;font-weight:400;font-size:19px;line-height:1.25}.wo74 small{display:block;font-size:15px;line-height:1.4;margin-top:2px}
html.w74 body#top#top header.sh#header.scrolled,html.w74 body header.sh#header#header#header#header{background:#070707!important}
${H} :focus-visible{outline:2px solid currentColor;outline-offset:3px}
@media(hover:hover) and (pointer:fine){.fi74 a:hover img,.wo74 a:hover img{transform:scale(1.035)}.fi74 u{transition:background-color .15s ease,color .15s ease}.fi74 a:hover u{background:#fff;color:#0b0a0d}.ph74:hover .o,.pn74 a:hover .o{opacity:1}.tb74 button:hover{opacity:1}.al74 a:hover{background:#333}.ro74:hover .rt74{animation-play-state:paused}}
@media(min-width:901px){.fi74 a:not(.op)[data-k=tria] img{object-position:66% 0}.fi74 a:not(.op)[data-k=sillage] img{object-position:46% 0}.fi74 a:not(.op) :is(em,u){position:absolute;opacity:0;visibility:hidden}.fi74 .op :is(em,u){transition:opacity .45s ease .25s}}
@media(max-width:900px){
.fi74{height:auto;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:var(--g);scrollbar-width:none;overscroll-behavior-x:contain}.fi74::-webkit-scrollbar{display:none}
.fi74 a,.fi74 a.op{flex:0 0 min(78vw,400px);aspect-ratio:.72;scroll-snap-align:start;border-radius:16px}
.tx74{padding:0 14px 20px}.tx74 svg{width:38px;height:38px;margin-bottom:6px}.tx74 svg.kn{width:27px;height:31px;margin-block:3px 9px}.tx74 em{margin-top:5px}.tx74 u{margin-top:11px}
.fi74 a:after{background:linear-gradient(0deg,rgba(6,5,8,.86) 0%,rgba(6,5,8,.58) 30%,rgba(6,5,8,0) 56%)}
.tb74{gap:0;padding:0 8px}.tb74 button{flex:1 1 0;min-width:0;flex-direction:column;justify-content:center;gap:4px;min-height:66px;padding:0}.tb74 b{font-size:10.5px;letter-spacing:.05em}.tb74 span,.tb74 svg{width:30px;height:30px}.tb74 svg.kn{width:20px;height:23px}
.pn74 ul{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 10px}.ph74{margin-bottom:10px}.pn74 b{font-size:16px}
.ca74{padding:0 8px}.ca74 a{font-size:14px;gap:6px}.ca74 svg{width:30px;height:30px}
.wh74{border-radius:22px 22px 0 0}
.wo74{grid-template-columns:1fr 1fr;grid-template-rows:none}.wo74 a{aspect-ratio:.8;border-radius:16px}.wo74 .big{grid-column:1/-1;grid-row:auto;aspect-ratio:1}.wo74 span{padding:14px}.wo74 a:not(.big) small{display:none}.wo74 b{font-size:17px}}
@media(max-width:900px) and (min-width:600px){.pn74 ul{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(prefers-reduced-motion:reduce){.rt74{animation:none}.fi74 *,.fi74 a,.wo74 img,.ph74 .o{transition:none!important;animation:none!important}}
`;
const JS = `(function(){var S=document.getElementById("collection");if(!S)return;function A(q,r){return[].slice.call((r||S).querySelectorAll(q))}
/* the band rests while nobody sees it */
var r=S.querySelector(".rt74");if("IntersectionObserver"in window)new IntersectionObserver(function(e){r.style.animationPlayState=e[0].isIntersecting?"":"paused"}).observe(r);
/* over white the bar at the top is solid */
if("IntersectionObserver"in window)new IntersectionObserver(function(e){document.documentElement.classList.toggle("w74",e[0].isIntersecting)},{rootMargin:"0px 0px -92% 0px"}).observe(S.querySelector(".wh74"));
var f=A(".fi74 a");function open(a){if(a.classList.contains("op"))return;f.forEach(function(b){b.classList.toggle("op",b===a)})}
f.forEach(function(a){a.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse")open(a)});a.addEventListener("focus",function(){open(a)})});
var t=A(".tb74 button"),N={w:"",y:"#yellow",r:"#rose"},cur=S.querySelector(".pn74:not([hidden])"),G=A(".go4 button");
function press(){G.forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-m")===cur.getAttribute("data-g"))})}
function pick(b,fo){t.forEach(function(x){var on=x===b,p=document.getElementById("pn-"+x.getAttribute("data-k"));x.setAttribute("aria-selected",on);x.tabIndex=on?0:-1;p.hidden=!on;if(on)cur=p});press();if(fo)b.focus()}
t.forEach(function(b,i){b.addEventListener("click",function(){pick(b)});b.addEventListener("keydown",function(e){var d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(d){e.preventDefault();pick(t[(i+d+t.length)%t.length],1)}})});
G.forEach(function(b){b.addEventListener("click",function(){var g=b.getAttribute("data-m"),o=cur.getAttribute("data-g");if(g===o)return;cur.setAttribute("data-g",g);press();A("a",cur).forEach(function(a){a.href=a.getAttribute("data-h")+N[g];A("img",a).forEach(function(im){var sw=function(s){return s.split("-"+o+"-").join("-"+g+"-")},n=new Image;n.sizes=im.sizes;n.onload=n.onerror=function(){if(cur.getAttribute("data-g")===g){im.srcset=n.srcset;im.src=n.src}};n.srcset=sw(im.getAttribute("srcset"));n.src=sw(im.getAttribute("src"))})})})})})();`;
