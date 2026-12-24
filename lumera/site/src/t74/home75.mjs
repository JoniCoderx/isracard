/* the home page of test75. One woman in the dark opens it, and behind her the house's own pieces float, near and far. Below, in daylight, the
   pieces stand on stones with shadows that turn as on a sundial while one scrolls and a gold that is changed with one touch. Then the house
   itself: five arched doors in one wall, a room for each collection; the door one stands before opens and its world comes alive. After that the
   panther, what one can shop for, the box, the studio, the gallery, the form and the foot. Everything black opens to the whole screen while it
   is read and is a round card again when it goes. The words come from the finished pages, in their own language */
import { CSS_PAGES } from "./css74.mjs";
import { JS_F74 } from "./js74.mjs";
const need = (m, what) => { if (!m) throw new Error("home75: " + what); return m; };
const W = { en: { pcs: "The pieces", gold: "Gold", w: "White gold", y: "Yellow gold", r: "Rose gold" }, he: { pcs: "התכשיטים", gold: "זהב", w: "זהב לבן", y: "זהב צהוב", r: "זהב ורוד" }, ar: { pcs: "المجوهرات", gold: "الذهب", w: "ذهب أبيض", y: "ذهب أصفر", r: "ذهب وردي" } };
const HASH = { w: "", y: "#yellow", r: "#rose" };
/* the wall: piece, view, size on a computer (columns x rows), size on a phone, how near to bring it, where to look */
const STONES = [["tbangle", 1016, 402, 1.02], ["icon", 454, 665, .56], ["vow", 558, 667, .78], ["tear", 630, 712, .66], ["eclipse", 770, 666, .8], ["aura", 941, 501, .8], ["lear", 707, 714, .66], ["cadence", 1043, 472, 1.02], ["sillage", 526, 663, .6]];

export function home75(x, list, { COLS, src }) {
  const ar = /<html[^>]*lang="ar"/.test(x), T = W[need(x.match(/<html[^>]*?\blang="(\w\w)/), "lang")[1]] || W.en, O = COLS.map(c => c[0]), NM = Object.fromEntries(COLS);
  const root = u => u.replace(/^(?:\.\.\/)+/, ""), up = s => s.replace(/(href|src|srcset|data-b)="(?:\.\.\/)+/g, '$1="'), plain = s => s.replace(/<[^>]+>/g, "").trim();
  const hero = need(x.match(/<section id="hero"[\s\S]*?<\/section>/), "hero")[0], col = need(x.match(/<section id="collection"[\s\S]*?<\/section>/), "collection")[0], pan = need(x.match(/<section id="pan54"[\s\S]*?<\/section>/), "panther")[0];
  const card = id => { const c = need(list.match(new RegExp(`<li class="c" data-id="${id}"[\\s\\S]*?</li>`)), "piece " + id)[0], a = need(c.match(/<h2 class="nm"><a href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/), "name " + id); return { href: root(a[1]).split("#")[0], name: a[2], kind: need(c.match(/<p class="ds"[^>]*>([\s\S]*?)<\/p>/), "kind")[1] }; };
  const pic = (u, sz, st = "", alt = "") => `<img src="${u}-900.webp" srcset="${u}-640.webp 640w, ${u}-900.webp 900w, ${u}-1254.webp 1254w" sizes="${sz}" width="1254" height="1254"${st ? ` style="${st}"` : ""} alt="${alt}" loading="lazy" decoding="async">`;

  /* the opening */
  const link = {}, stages = COLS.map(([k], i) => { const li = need(list.match(new RegExp(`<li class="oth f74" data-k="${k}">[\\s\\S]*?</li>`)), "stage " + k)[0];
    const f = need(li.match(/<div class="fr74"[\s\S]*?<\/canvas><\/div>/), "film " + k)[0], w = up(need(li.match(/<div class="ft74">[\s\S]*?<\/a><\/div>/), "words " + k)[0]); link[k] = need(w.match(/<a [^>]*href="([^"]*)"/), "link " + k)[1];
    const at = (m, s) => `p74/${k}-${m}${s}.webp`;
    return `<li data-k="${k}" style="--i:${i}"><div class="dr75"><img src="${at("m", "-s")}" width="1080" height="1300" alt="" loading="lazy" decoding="async"><b class="cn75" dir="ltr">${NM[k]}</b><a class="cl75" href="${link[k]}" aria-label="${NM[k]}" dir="ltr"></a><div data-h="${k}" class="h74" hidden>${up(f).replace(/<source media="[^"]*"/, "<source")}${w.replace(/ id="art-\w+"/, "")}</div></div></li>`; }).join("");
  const bar = up(need(list.match(/<nav class="j74"[\s\S]*?<\/nav>/), "bar")[0]).replace('data-j="icon"', 'data-j="icon" aria-current="true"'), sym = k => need(bar.match(new RegExp(`data-j="${k}"[^>]*><span[^>]*>\\s*(<svg[\\s\\S]*?</svg>)`)), "symbol " + k)[1];
  const h1 = need(hero.match(/<h1 class="h sp[^"]*"([^>]*)>([\s\S]*?)<\/h1>/), "h1"), line = need(hero.match(/<p class="p rv late d2"([^>]*)>([\s\S]*?)<\/p>/), "line");
  const lat = ar ? line[1].replace(/data-en="[^"]*"/, () => `data-en="${line[2].replace(/\s*<br[^>]*>/g, " ").replace(/"/g, "&quot;")}"`) : line[1].replace(/\s*(&lt;|<)br/g, " $1br");
  const q = need(list.match(/<button class="q74"[^>]*data-a="([^"]*)" data-b="([^"]*)"/), "pause");
  const her = card("dneck");
  /* the pieces behind her: name, place (left, top, in hundredths of the opening), width, how near, how it turns, and its place on a phone */
  const AIR = [["vow", 4, 9, 17, 1, 15, -8, 4, 27], ["tbangle", 25, 5, 10, .35, 21, 0, 0, 0], ["tear", 23.5, 34, 4.8, .8, 17, 5, 25, 8], ["cadence", 2, 57, 19, 1.1, 19, 0, 0, 0], ["icon", 80, 7, 12, 1, 18, 77, 4, 23], ["aura", 71, 11, 5.4, .3, 16, 70, 2, 8], ["eclipse", 72.5, 41, 11, .6, 22, 80, 28, 22], ["lear", 90, 41, 4.6, .55, 14, 88, 43, 8], ["sillage", 84, 65, 7, .25, 20, 2, 45, 12]];
  const air = AIR.map(([n, l, t, w, z, d, pl, pt, pw], i) => `<i style="--l:${l}%;--t:${t}%;--w:${w}vw;--pl:${pl}%;--pt:${pt}%;--pw:${pw}vw" data-z="${z}"><u style="animation-duration:${d}s,${(d * 1.37).toFixed(1)}s;animation-delay:-${(i * 3.1).toFixed(1)}s,-${(i * 1.7).toFixed(1)}s"><img src="p74/f/n-${n}-360.webp" srcset="p74/f/n-${n}-360.webp 360w, p74/f/n-${n}-720.webp 720w" sizes="(min-width:761px) ${w}vw, ${pw}vw" alt="" decoding="async"></u></i>`).join("");
  /* the old film's parts stay, unseen and unloaded, because the page's scripts look for them */
  const inner = hero.slice(hero.indexOf(">") + 1, hero.lastIndexOf("</section>")).replace(/<h1[\s\S]*?<\/h1>/, "").replace(/\s(?:src|srcset|data-src[\w-]*|poster)="[^"]*"/g, "").replace(/<script[\s\S]*?<\/script>/g, "").replace('id="herovid"', 'id="herovid" data-src="p74/w/blank.mp4" data-src-m="p74/w/blank.mp4" data-src-m-lite="p74/w/blank.mp4" data-src-4k="p74/w/blank.mp4"').replace(" autoplay", "");
  const top = hero.slice(0, hero.indexOf(">") + 1) + `<div class="hi75"><div class="ai75" aria-hidden="true">${air}</div><div class="hr75"><img src="p74/f/her-n-1200.webp" srcset="${[800, 1200, 1792].map(n => `p74/f/her-n-${n}.webp ${n}w`).join(", ")}" sizes="(min-width:761px) 78vh, 128vw" width="1792" height="2240" alt="${plain(her.name)}" fetchpriority="high" decoding="async"><i class="gl75" aria-hidden="true"></i></div><div class="ht75"><h1${h1[1]}>${h1[2]}</h1><div><p${lat}>${line[2].replace(/\s*<br/g, " <br")}</p><a class="ln75" href="${her.href}#yellow"><span>${her.name}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg></a></div></div></div><div hidden>${inner}</div></section>`;

  const co = need(x.match(/<button type="button" class="n69t"[^>]*?(data-en="[^"]*" data-he="[^"]*")[^>]*>([^<]*)/), "collections");
  /* what one can shop for */
  const cats = [...col.matchAll(/<a class="c16it" href="([^"]*)"><span class="c73iw">(<svg[\s\S]*?<\/svg>)[\s\S]*?<span class="c16w"([^>]*)>([\s\S]*?)<\/span>/g)]; if (cats.length !== 5) throw new Error("home75: categories " + cats.length);
  const all = need(col.match(/<a class="c15all" href="([^"]*)"><span([^>]*)>([\s\S]*?)<\/span>/), "all");
  const go = d => `<button type="button" class="go75 ${d}" tabindex="-1" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>`;
  const shop = `<ul class="sh75">${cats.map(c => `<li><a href="${c[1]}">${c[2]}<span${c[3]}>${c[4]}</span></a></li>`).join("")}</ul>`;

  /* the wall */
  const stone = ([id, w, h, k], i) => { const c = card(id), u = g => `p74/c/${id}-${g}`, im = (cl, s) => `<img${cl} src="${u("y")}-420.webp" srcset="${u("y")}-420.webp 420w, ${u("y")}-840.webp 840w" sizes="${s}" width="${w}" height="${h}" alt="" loading="lazy" decoding="async">`, s = "(min-width:761px) 18vw, 44vw"; return `<li class="s${i + 1}" style="--k:${k};--a:${w}/${h}"><a href="${c.href}#yellow" data-h="${c.href}" data-s="420 840 840" ${["w", "y", "r"].map(g => `data-${g}="${u(g)}"`).join(" ")}><i>${im("", s)}</i><u aria-hidden="true">${im("", "120px")}</u><span><b>${c.name}</b><small>${c.kind}</small></span></a></li>`; };
  const gold = `<div class="au75" role="group" aria-label="${T.gold}">${["y", "w", "r"].map(g => `<button type="button" data-m="${g}" aria-pressed="${g === "y"}"><i class="m${g}"></i><span>${T[g]}</span></button>`).join("")}<em aria-hidden="true"></em></div>`;
  const wall = `<div class="hd75"><h2>${T.pcs}</h2>${gold}</div><div class="wa75 sl75" data-g="y"><ul>${STONES.map(stone).join("")}</ul>${go("nx")}</div><p class="al75"><a href="${all[1]}"><span${all[2]}>${all[3]}</span></a></p>`;

  const mid = col.slice(0, col.indexOf(">") + 1).replace(/class="[^"]*"/, 'class="uc75"').replace(/aria-labelledby="[^"]*"/, `aria-label="${need(col.match(/<span class="c73d"[^>]*>([\s\S]*?)<\/span>/), "heading")[1]}"`) + `${wall}</section><section id="worn75" class="uc75" aria-label="${plain(co[2])}"><h2 class="ch75"><span${co[1] ? " " + co[1] : ""}>${co[2]}</span></h2><div class="st75 rg" dir="ltr"><ul class="cs75">${stages}</ul></div><div class="cb75">${bar}<button id="mq75" type="button" aria-pressed="false" aria-label="${q[1]}" data-a="${q[1]}" data-b="${q[2]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p1" d="M9 6.500v11M15 6.500v11"/><path class="p2" d="M9 6.200v11.600l9-5.800z"/></svg></button></div></section>${pan}<section id="shop75" class="uc75" aria-label="${T.pcs}">${shop}</section>`;
  x = x.replace(pan, "").replace(hero, () => top).replace(col, () => mid).replace(/<link rel="preload" as="image"[^>]*lumiere[^>]*>/g, "");
  /* on a phone everything is one thumb away */
  const navl = need(bar.match(/<nav class="j74"([^>]*)>/), "bar label")[1], fab = need(x.match(/<a id="fab"([^>]*)>([^<]*)/), "fab"), bl = need(x.match(/<a href="#build"([^>]*)>([^<]*)<\/a>/), "design"), T_ = (m, s) => `<svg viewBox="0 0 28 28" aria-hidden="true" focusable="false">${s}</svg><span${m[1].replace(/ (?:class|href|id)="[^"]*"/g, "")}>${m[2]}</span>`;
  const dock = `<nav id="dk74" aria-label="${need(navl.match(/aria-label="([^"]*)"/), "dock")[1]}"><a href="#hero">${T_([0, " " + co[1], co[2]], '<path d="M5 9.500 14 5l9 4.500-9 4.500zM5 14l9 4.500 9-4.500M5 18.500 14 23l9-4.500"/>')}</a><a href="${all[1]}">${T_([0, all[2], all[3]], '<circle cx="14" cy="17.500" r="6.500"/><path d="m10.500 7 1.700-2.500h3.600L17.500 7 14 11z"/>')}</a><a href="#build">${T_([0, bl[1], bl[2]], '<circle cx="14" cy="14" r="8.500" stroke-dasharray="3.200 2.140"/><circle cx="14" cy="14" r="4.800"/>')}</a><a href="#concierge">${T_([0, fab[1], fab[2]], '<path d="M5 7.500h18v11.500H13l-4.500 4v-4H5z"/>')}</a></nav>`;
  const a = CSS_PAGES.indexOf("/* one order in every language"), b = CSS_PAGES.indexOf("/* hovers: the worn picture"); if (a < 0 || b < a) throw new Error("home75: css");
  const css = CSS_PAGES.slice(a, b).replace(/^@supports not \(-webkit-touch-callout[^\n]*\n/m, "").replace(/^html body\.rgp[^\n]*\n/gm, "");
  return x.replace(/<\/head>/, () => `<style id="ucss75">${css}${CSS}</style></head>`).replace(/<\/body>/, () => `${dock}<script id="ujs75">${JS}</script><script id="js74">${JS_F74.replaceAll('M("(max-width:760px)")', "true")}</script></body>`);
}

const U = "html body section#hero#hero#hero", C = "html body section:is(#collection,#worn75,#shop75).uc75";
const CSS = `
html:root:root:root,html:root:root:root body,html:root:root:root body main.sm{background:#fff!important}html{--hh:76px;--sd:14px;--rr:clamp(34px,3.1vw,56px)}
html body header.sh#header#header#header#header{background:#050505!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@media(min-width:1000px){html body #header#header#header :is(#topnav>a,#topnav .n69t,#topnav>*>a,.hbook){font-size:15px!important}html[lang=en] body #header#header#header :is(#topnav>a,#topnav .n69t,#topnav>*>a,.hbook){font-size:13px!important;letter-spacing:.12em!important}}
/* ---- the opening ---- */
${U}{height:auto!important;min-height:0!important;max-height:none!important;padding:0!important;margin:0;background:#fff;overflow:visible}${U}:before,${U}:after{content:none!important}
${U}{padding-top:var(--hh)!important}
/* she stands in the dark; the pieces are behind her, the words before her */
.hi75{--h:calc(100svh - var(--hh));position:relative;height:var(--h);min-height:480px;overflow:hidden;overflow:clip;background:#050404;color:#fff;isolation:isolate}
.hr75{position:absolute;z-index:2;left:50%;bottom:-11%;height:108%;aspect-ratio:1792/2240;margin-left:calc(var(--h)*-.44);transform:translate3d(0,var(--py,0),0)}.hr75 img{display:block;width:100%;height:100%;object-fit:cover;filter:brightness(1.17)}
.ai75{position:absolute;z-index:1;inset:0;perspective:1200px}.ai75 i{position:absolute;left:var(--l);top:var(--t);width:var(--w);will-change:transform}.ai75 u{display:block;text-decoration:none}.ai75 img{display:block;width:100%;height:auto}
/* the lamp moves a little: what is black stays black, only she and the gold feel it */
.hi75:before{content:"";position:absolute;z-index:3;inset:-10% -40%;pointer-events:none;background:linear-gradient(90deg,rgba(5,4,4,.34) 24%,rgba(5,4,4,0) 44%,rgba(5,4,4,0) 62%,rgba(5,4,4,.3) 82%)}
.hi75:after{content:"";position:absolute;z-index:3;inset:56% 0 0;pointer-events:none;background:linear-gradient(0deg,#050404 9%,rgba(5,4,4,.66) 46%,rgba(5,4,4,0))}
.gl75{position:absolute;left:51%;top:67.2%;width:13%;aspect-ratio:1;margin:-6.5% 0 0 -6.5%;opacity:0;pointer-events:none;background:radial-gradient(closest-side,rgba(255,255,255,.95),rgba(255,250,235,.3) 16%,transparent 34%),linear-gradient(transparent 49.2%,rgba(255,255,255,.95) 50%,transparent 50.8%),linear-gradient(90deg,transparent 49.2%,rgba(255,255,255,.95) 50%,transparent 50.8%);-webkit-mask-image:radial-gradient(closest-side,#000 10%,transparent);mask-image:radial-gradient(closest-side,#000 10%,transparent)}
@media(prefers-reduced-motion:no-preference){@keyframes gl75{0%,62%,100%{opacity:0;transform:rotate(0) scale(.3)}70%{opacity:1;transform:rotate(18deg) scale(1)}80%{opacity:0;transform:rotate(34deg) scale(.4)}}.gl75{animation:gl75 5.6s ease-in-out 2.4s infinite}
@keyframes fa75{from{translate:0 -13px}to{translate:0 15px}}@keyframes fb75{from{transform:rotate3d(.25,1,.12,-27deg)}to{transform:rotate3d(.1,1,-.16,25deg)}}.ai75 u{animation:fa75 9s ease-in-out infinite alternate,fb75 12s ease-in-out infinite alternate}.hi75.off :is(.ai75 u,.gl75),.hi75.off:before,.hi75.off .hr75 img{animation-play-state:paused!important}
@keyframes br75{from{transform:scale(1)}to{transform:scale(1.011,1.014)}}.hr75 img{transform-origin:50% 100%;animation:br75 2.9s ease-in-out infinite alternate}@keyframes lm75{from{transform:translate3d(-7%,0,0)}to{transform:translate3d(9%,0,0)}}.hi75:before{animation:lm75 8s ease-in-out infinite alternate}
@keyframes nt75{from{opacity:0}to{opacity:1}}.hr75{animation:nt75 1.9s cubic-bezier(.3,0,.2,1) both}.ai75{animation:nt75 2.4s ease .7s both}@keyframes hr75{from{opacity:0;translate:0 26px}to{opacity:1;translate:0 0}}.ht75 h1{animation:hr75 1.3s cubic-bezier(.2,.8,.2,1) .35s both}.ht75>div{animation:hr75 1.3s cubic-bezier(.2,.8,.2,1) .5s both}}
.ht75{position:absolute;z-index:4;inset:auto 0 clamp(24px,4.6svh,54px);display:grid;justify-items:center;gap:clamp(8px,1.6svh,18px);text-align:center}
html body .ht75 h1{direction:ltr;margin:0;font:300 clamp(56px,min(8.4vw,15svh),190px)/.96 Jost,sans-serif;letter-spacing:-.02em;text-transform:none;color:#fff}html body .ht75 h1 em{font-style:normal;color:inherit;-webkit-text-fill-color:currentColor;background:none}html[lang=ar] .ht75 h1{direction:rtl}
html body .ht75 p{margin:0;font:300 clamp(20px,1.6vw,30px)/1.4 Jost,Assistant,sans-serif;color:#f3ebe0;max-width:none}.ht75 p br{display:none}.ht75>div{display:flex;align-items:center;justify-content:center;gap:30px}
.ln75{display:inline-flex;align-items:center;gap:14px;min-height:54px;padding:0 28px;background:#fff;color:#14100b!important;text-decoration:none!important;font:400 18px/1 Jost,Assistant,sans-serif;white-space:nowrap;transition:background-color .15s ease}.ln75 svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.500;stroke-linecap:round;stroke-linejoin:round}html[dir=rtl] .ln75 svg{transform:scaleX(-1)}@media(hover:hover){.ln75:hover{background:#ecdcb8}}.ln75:focus-visible{outline:2px solid #fff;outline-offset:3px}
@media(min-width:761px) and (max-aspect-ratio:1/1){.hi75{--h:min(calc(100svh - var(--hh)),118vw)}}
@media(max-width:760px){.ai75 i{left:var(--pl);top:var(--pt);width:var(--pw)}.ai75 i:is(:nth-child(2),:nth-child(4)){display:none}.hr75{bottom:7%;height:auto;width:max(118vw,66svh);left:50%;margin-left:calc(max(118vw,66svh)*-.505)}.hi75:after{inset:55% 0 0}
.ht75{bottom:24px;gap:10px}html body .ht75 h1{font-size:min(15.6vw,8.4svh);max-width:4.6em;line-height:.95;text-wrap:balance}html body .ht75 p{font-size:19px}.ht75>div{display:grid;justify-items:center;gap:14px}}
/* ---- the white room ---- */
${C}{display:block;padding:clamp(18px,2vw,34px) var(--sd) clamp(64px,7vw,130px)!important;margin:0;min-height:0;background:#fff;color:#111;overflow:clip}
${C} :is(ul,li,h2,p){list-style:none;margin:0;padding:0;max-width:none}${C} a{color:inherit;text-decoration:none!important}${C} img{display:block;max-width:none}
/* what one can shop for: five words */
.sh75{display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}.sh75 a{display:grid;justify-items:center;gap:14px;padding:22px 6px;transition:color .15s ease}.sh75 svg{width:clamp(48px,4.2vw,76px);height:auto;fill:none;stroke:currentColor;stroke-width:1.100;stroke-linecap:round;stroke-linejoin:round}html body .sh75 span{font-size:clamp(20px,1.6vw,30px);line-height:1.2;color:inherit}@media(hover:hover){.sh75 a:hover{color:#97712b}}
.hd75{display:grid;justify-items:center;gap:26px;padding:clamp(64px,7vw,130px) 20px 0;text-align:center}
${C} .hd75 h2,${C}.uc75 .ch75{font:300 clamp(44px,5vw,96px)/1 Jost,Assistant,sans-serif;letter-spacing:0;text-transform:none;color:#17120c}
/* the gold: one touch, and the whole wall is made of another */
.au75{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:6px;border-radius:999px;background:rgba(255,255,255,.42)}.au75 button{all:unset;box-sizing:border-box;position:relative;z-index:1;display:flex;align-items:center;justify-content:center;gap:12px;min-height:56px;padding:0 26px 0 20px;border-radius:999px;font:400 17px/1 Jost,Assistant,sans-serif;color:#111;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent}.au75 button:focus-visible{outline:2px solid #111;outline-offset:2px}
.au75 button i{width:26px;height:26px;border-radius:50%;flex:none;box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}.au75 .mw{background:conic-gradient(from 200deg,#fbfcfd,#bfc4ca,#f7f8f9,#aeb4bb,#fbfcfd)}.au75 .my{background:conic-gradient(from 200deg,#fff0c0,#c4973f,#fbe3a0,#b98a34,#fff0c0)}.au75 .mr{background:conic-gradient(from 200deg,#ffe4d6,#c98a6e,#fad2c0,#bd7c60,#ffe4d6)}
.au75 em{position:absolute;z-index:0;top:6px;bottom:6px;inset-inline-start:6px;width:calc((100% - 12px)/3);border-radius:999px;background:#fff;box-shadow:0 2px 14px rgba(30,20,10,.12);transform:translateX(calc(var(--n,0)*100%));transition:transform .32s cubic-bezier(.3,.8,.3,1)}
.wa75{margin-top:clamp(20px,3vw,50px)}.wa75 ul{display:flex;align-items:flex-end;gap:clamp(18px,2.6vw,50px);padding:10px clamp(28px,5.2vw,110px) 0!important;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;overscroll-behavior-x:contain;scroll-snap-type:x proximity;scroll-padding:0 clamp(28px,5.2vw,110px)}.wa75 ul::-webkit-scrollbar{display:none}
.wa75 li{position:relative;flex:0 0 clamp(190px,16.2vw,340px);scroll-snap-align:start}.wa75 li a{position:relative;display:block}
/* the piece, and behind it its shadow on the wall */
.wa75 i,.wa75 u{display:block;position:relative;z-index:2;width:calc(var(--k)*88%);margin:0 auto -5px;aspect-ratio:var(--a);transition:transform .7s cubic-bezier(.2,.8,.2,1)}.wa75 i img,.wa75 u img{position:absolute;inset:0;width:100%;height:100%}
.wa75 u{position:absolute;z-index:0;left:calc((100% - var(--k)*88%)/2);bottom:calc(var(--s) - 5px);margin:0;transition:none;opacity:.5;filter:brightness(0) invert(.2) sepia(1) saturate(1.6) blur(2px);transform:translate3d(calc(var(--sun,.6)*-46px - 14px),16px,0) skewX(calc(var(--sun,.6)*7deg))}
/* the stone: a lit face, a lit top, and its own shadow to the left */
.wa75 span{position:relative;z-index:1;display:grid;align-content:start;justify-items:center;gap:6px;height:var(--s);box-sizing:border-box;padding:34px 10px 0;text-align:center;background:linear-gradient(90deg,#ece5d8,#f8f4eb 82%,#fffdf7);color:#3a2d18}
.wa75 span:before{content:"";position:absolute;inset:0 -9px auto;height:13px;background:linear-gradient(90deg,#f3ede1,#fffdf8);box-shadow:0 3px 0 rgba(84,64,36,.18)}
.wa75 li:before{content:"";position:absolute;z-index:0;right:calc(100% - 1px);bottom:0;width:clamp(24px,4vw,76px);height:calc(var(--s) - 4px);background:rgba(66,49,27,.36);clip-path:polygon(100% 0,0 22%,0 100%,100% 100%);transform:scaleX(calc(.35 + var(--sun,.6)*.75));transform-origin:100% 50%}
.wa75 li{--s:clamp(150px,19svh,220px)}.wa75 :is(.s2,.s4,.s6,.s8){--s:clamp(190px,26svh,300px)}.wa75 :is(.s3,.s7){--s:clamp(230px,33svh,380px)}.wa75 .go75{display:grid;top:auto;bottom:calc(clamp(150px,19svh,220px)/2 - 26px);right:18px}html[dir=rtl] .wa75 .go75{right:auto;left:18px}html[dir=rtl] .wa75 .go75 svg{transform:scaleX(-1)}
.wa75 b{font-weight:400;font-size:clamp(20px,1.6vw,30px);line-height:1.15;text-shadow:0 1px 0 #fff}.wa75 small{font-size:16px;line-height:1.35;color:#5b4a30}
@media(hover:hover) and (pointer:fine){.wa75 a:hover i{transform:translateY(-10px)}}
.wa75 a:focus-visible,.sh75 a:focus-visible{outline:2px solid #111;outline-offset:3px}
/* ---- the house: five doors in one wall, a room for each collection ---- */
#worn75.uc75.uc75.uc75.uc75{padding:0 0 clamp(30px,3vw,50px)!important;background:linear-gradient(#f3ede2,#ebe3d4 74%,#d6c9b2 74.100%,#e6dccb)}
${C}.uc75 .ch75{text-align:center;padding:clamp(60px,7svh,110px) 20px clamp(26px,4svh,52px)}
.cs75{--p:clamp(28px,5.2vw,110px);--g:clamp(16px,1.7vw,34px);--u:calc((100vw - var(--p)*2 - var(--g)*4)/6.300);--ow:calc(var(--u)*2.300);--H:clamp(360px,62svh,720px);display:flex;gap:var(--g);height:var(--H);padding-inline:var(--p)!important}
.cs75>li{position:relative;flex:1 1 0;min-width:0;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:flex-grow 1s cubic-bezier(.3,.75,.15,1);transform:translate3d(0,calc(var(--e,0)*(60px + var(--i)*34px)),0)}.cs75>li.on{flex-grow:2.300;cursor:auto}
/* the stone frame, the threshold, and the light of the room on the floor */
.dr75{position:absolute;inset:0;overflow:hidden;overflow:clip;border-radius:50vw 50vw 0 0;background:#0a0708;isolation:isolate}
.cs75>li:before{content:"";position:absolute;inset:-12px -12px 0;border-radius:50vw 50vw 0 0;background:linear-gradient(100deg,#d8ccb6,#fbf7ee 60%,#fffdf8);box-shadow:-14px 10px 26px -8px rgba(84,62,32,.34)}
.cs75>li:after{content:"";position:absolute;z-index:1;inset:auto -20px -14px;height:14px;background:linear-gradient(#fffdf8,#e2d7c3);box-shadow:-10px 12px 20px -6px rgba(84,62,32,.34)}
.dr75:after{content:"";position:absolute;z-index:3;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 22px 14px 34px -10px rgba(0,0,0,.62),inset -5px 0 12px -4px rgba(0,0,0,.4)}
.dr75>img{position:absolute;left:50%;top:0;height:100%;width:max(var(--ow),calc(var(--H)*.831));max-width:none;margin-left:calc(max(var(--ow),calc(var(--H)*.831))/-2);object-fit:cover;object-position:50% 0;filter:brightness(.8);transition:filter .5s ease}@media(hover:hover){.cs75>li:hover .dr75>img{filter:none}}
.cn75{position:absolute;z-index:2;inset:auto 0 0;padding:90px 4px 30px;text-align:center;font:400 clamp(17px,1.5vw,28px)/1 Jost,sans-serif;letter-spacing:.1em;color:#fff;background:linear-gradient(0deg,rgba(6,4,3,.72),rgba(6,4,3,0));transition:opacity .3s ease}.on .cn75{opacity:0}.cl75{position:absolute;inset:0;z-index:2}.cl75:focus-visible{outline:2px solid #fff;outline-offset:-8px}
html body .cs75 .h74{--rd:0px;position:absolute;z-index:4;inset:0 auto 0 50%;width:var(--ow);height:auto;margin:0 0 0 calc(var(--ow)/-2);border-radius:0;corner-shape:round;background:none}html body .cs75 .h74 .fr74{--rd:0px;position:absolute;inset:0 0 -1px;height:auto;margin:0;border-radius:0;corner-shape:round;background:none}
.dr75 .h74:after{content:"";position:absolute;z-index:0;inset:46% 0 0;background:linear-gradient(0deg,rgba(6,4,3,.72),rgba(6,4,3,0));pointer-events:none}
html body .cs75 .ft74.ft74{z-index:2;inset:auto 0 0;width:auto;max-width:none;transform:none;justify-items:center;text-align:center;padding:0 16px 30px}html body .cs75 .ft74 svg{width:52px;height:52px;margin-bottom:0}html body .cs75 .ft74 .k{width:40px;height:46px;margin-bottom:10px}html body .rg .cs75 .ft74>:is(h1,h2){font-size:clamp(34px,3.1vw,60px);margin:0;padding-left:.12em}html body .rg .cs75 .ft74 p{font-size:clamp(17px,1.25vw,22px);margin-top:4px}html body .rg .cs75 .ft74 a{margin-top:12px}
.cs75 .ft74 a,.cs75 .ft74 a:after{text-decoration:none!important}
.cb75{--ink:#111;--bg:transparent;position:relative;display:flex;justify-content:center;min-height:72px;margin-top:34px}.cb75 .j74{display:none}
#mq75{all:unset;box-sizing:border-box;position:absolute;right:clamp(28px,5.2vw,110px);top:14px;width:44px;height:44px;display:grid;place-items:center;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.28);color:#111;cursor:pointer}#mq75 svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.700;stroke-linecap:round;stroke-linejoin:round}#mq75 .p2,#mq75[aria-pressed=true] .p1{display:none}#mq75[aria-pressed=true] .p2{display:block}#mq75:focus-visible{outline:2px solid #111;outline-offset:3px}
.al75{text-align:center;padding-top:clamp(30px,3vw,52px)!important}.al75 a{display:inline-flex;align-items:center;justify-content:center;min-height:62px;padding:0 54px;border-radius:999px;background:#0b0b0b;color:#fff!important;font-size:18px;transition:background-color .2s ease,transform .15s ease-out}.al75 a:active{transform:scale(.97)}@media(hover:hover){.al75 a:hover{background:#3a332c}}
/* what can be slid says so: a round arrow on the side where there is more, and one small nudge when it is first seen */
.go75{all:unset;box-sizing:border-box;position:absolute;z-index:6;width:52px;height:52px;display:grid;place-items:center;border-radius:50%;background:#fff;color:#111;box-shadow:0 6px 22px rgba(20,12,6,.2);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:opacity .2s ease,transform .15s ease-out}.go75:active{transform:scale(.94)}.go75 svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.700;stroke-linecap:round;stroke-linejoin:round}
.sl75{position:relative}.sl75 .go75{display:none}
#shop75.uc75.uc75.uc75{padding-block:clamp(44px,5vw,90px)!important}
/* everything black: a round card as it comes, the whole screen while it is read, a round card as it goes (the script cuts it) */
html body section#pan54#pan54#pan54{margin:0!important;overflow:clip!important;clip-path:inset(0 var(--sd) round var(--rr));background-color:#000}
/* ---- what stays, as round cards on the white ---- */
html body section#inside#inside,html body section#build#build,html body section#enquire#enquire,html body section#end#end{margin-inline:0!important;overflow:clip!important;background-color:#000;clip-path:inset(0 var(--sd) round var(--rr))}
html body section#build#build{margin-top:var(--sd)!important}html body section#enquire#enquire{margin-top:0!important;padding-top:90px!important;clip-path:inset(0 var(--sd) round var(--rr) var(--rr) 0 0)}html body section#end#end{margin-bottom:var(--sd)!important;clip-path:inset(0 var(--sd) round 0 0 var(--rr) var(--rr))}
/* the studio opened over the whole page is not a card */
html.play33on body section#build#build{clip-path:none!important}
html body section#noir42#noir42{background:#fff!important;padding-block:clamp(40px,5vw,90px)!important}html body #noir42#noir42 .n42c{border-radius:var(--rr)!important;height:min(78svh,860px)}
html[lang=ar] body #enquire#enquire .fine :is(bdi,span){direction:rtl}html[lang=ar] body #enquire#enquire h2 .clpc:is([data-c=Inquire])::before,html[lang=ar] body #enquire#enquire h2 .clpc:is([data-c=Inquire])::after{content:"استفسار"!important}
/* on a computer nothing is written smaller than one reads with ease */
@media(min-width:1000px){html body #enquire#enquire#enquire .fine{font-size:18px!important;line-height:1.55!important}html body #enquire#enquire#enquire :is(.k,.chip,.btn span,.egrid p span){font-size:15px!important}html body #enquire#enquire#enquire :is(label,input,textarea){font-size:17px!important}
html body #end#end#end :is(.f13col a,.f68mail a,.f13city,.f13fk){font-size:15.5px!important}html body #end#end#end .f13bot :is(span,a){font-size:14px!important}
html body #build#build#build :is(.b32fs span,.b33save span,.cta .go){font-size:14.500px!important}html body #build#build#build :is(.w72n span,.w72a,.d21head small,.b32h .t){font-size:14px!important;line-height:1.45!important}
html[lang=en] body :is(#enquire#enquire#enquire :is(.k,.chip,.btn span),#end#end#end :is(.f13col a,.f13fk,.f13bot span,.f13bot a),#build#build#build :is(.b32fs span,.b33save span,.cta .go,.d21head small,.b32h .t)){font-size:13px!important;letter-spacing:.12em!important}html[lang=en] body #end#end#end :is(.f68mail a,.f13city){font-size:15px!important;letter-spacing:.02em!important;text-transform:none!important}}
#dk74{display:none}
@media(max-width:760px){html{--hh:60px;--sd:10px;--rr:30px}
/* on a phone one walks along the wall */
.cs75{--p:22px;--g:34px;--ow:72vw;--H:min(56svh,480px);overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;height:calc(var(--H) + 74px);padding:18px 14vw 56px!important;box-sizing:border-box}.cs75::-webkit-scrollbar{display:none}.cs75>li,.cs75>li.on{flex:0 0 72vw;height:var(--H);scroll-snap-align:center;transition:none}.cn75{font-size:26px}.dr75>img{filter:none}
.cb75{margin-top:-14px;min-height:80px}.cb75 .j74{display:flex;gap:0;width:100%;height:80px;background:none}.cb75 .j74 a{max-width:none;min-height:80px;padding-inline:0;gap:5px;color:#111;text-decoration:none}.cb75 .j74 .k{filter:brightness(0)}.cb75 .j74 i{top:auto;bottom:6px;left:10px;right:10px}.cb75 .j74 b{font-size:10.5px}#mq75{top:-34px;right:50%;margin-right:-20px;width:40px;height:40px;z-index:3;background:#fffdf8}
#worn75.uc75.uc75.uc75.uc75{background:linear-gradient(#f3ede2,#ebe3d4 73%,#d6c9b2 73.100%,#e6dccb)}
.sh75{grid-template-columns:repeat(5,minmax(0,1fr))}.sh75 a{gap:8px;padding:12px 0}.sh75 svg{width:42px}html body .sh75 span{font-size:16px}
.hd75{grid-template-columns:100%;padding:52px var(--sd) 0;gap:20px}.au75{width:100%;box-sizing:border-box;border-radius:28px}.au75 button{flex-direction:column;gap:7px;min-height:72px;padding:0 4px;font-size:16px}.au75 button i{width:24px;height:24px}.au75 button,.au75 em{border-radius:23px}
.wa75 li{flex:0 0 62vw;--s:150px}.wa75 :is(.s2,.s4,.s6,.s8){--s:172px}.wa75 :is(.s3,.s7){--s:196px}.wa75 .s3{order:-1}.wa75 ul{gap:34px;padding-inline:40px 40px!important;scroll-padding:0 40px}.wa75 li:before{width:32px}.wa75 .go75{bottom:52px;right:8px}html[dir=rtl] .wa75 .go75{left:8px}.wa75 small{font-size:15px}.al75{padding-inline:var(--sd)!important}
.al75 a{width:100%;box-sizing:border-box}
.go75{width:46px;height:46px}.sl75 .go75{display:grid;right:2px}.sl75.end .go75{opacity:0;pointer-events:none}
html body section#enquire#enquire{padding-top:20px!important}
html body #enquire#enquire :is(.egrid,.cbody,.cbody>div,.cf,.fields){grid-template-columns:minmax(0,1fr)!important}html[lang=ar] body #enquire#enquire .chan{flex-wrap:wrap!important}html[lang=ar] body #enquire#enquire .chan .k{flex:1 0 100%}html[lang=ar] #dk74#dk74 a{font-size:11.5px;line-height:1.1;text-align:center}
html body #fab#fab#fab{display:none!important}#dk74{position:fixed;z-index:60;inset:auto 10px calc(10px + env(safe-area-inset-bottom,0px));display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-radius:26px;overflow:hidden;background:#0b0b0b;box-shadow:0 12px 34px rgba(0,0,0,.34),0 0 0 1px rgba(255,255,255,.12);transform:translateY(140%);visibility:hidden;transition:transform .35s cubic-bezier(.2,.8,.2,1),visibility 0s .35s}#dk74.on{transform:none;visibility:visible;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
#dk74 a{display:grid;justify-items:center;align-content:center;gap:5px;min-height:62px;color:#fff;text-decoration:none;font:400 13px/1 Jost,Assistant,sans-serif;-webkit-tap-highlight-color:transparent}#dk74 a:active{background:rgba(255,255,255,.12)}#dk74 svg{width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:1.300;stroke-linecap:round;stroke-linejoin:round}
html body section#end#end{padding-bottom:96px!important}}
@media(prefers-reduced-motion:reduce){.uc75 *,.au75 em{transition:none!important}.cs75>li{transition:none}}`;

/* who plays, and what comes next. The worlds themselves belong to js74, which answers "play74" and says "end74" */
const JS = `(function(){"use strict";var A=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},row=document.querySelector(".cs75"),C=A(".cs75>li"),S=C.map(function(c){return c.querySelector(".h74")}),B=A(".cb75 .j74 a"),ps=document.getElementById("mq75"),at=-1,held=0,stop=false,seen=false,timer=0,calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function say(k){dispatchEvent(new CustomEvent("play74",{detail:k}))}
function key(n){return S[n].getAttribute("data-h")}
function mark(){B.forEach(function(b){b.getAttribute("data-j")===key(at)?b.setAttribute("aria-current","true"):(b.removeAttribute("aria-current"),b.lastElementChild.style.setProperty("--w",0))})}
/* the card in the middle is alive; the others are still pictures of themselves */
function live(n){if(n===at)return;if(stop)rest(false);clearTimeout(timer);if(at>-1){S[at].hidden=true;C[at].classList.remove("on")}at=n;C[n].classList.add("on");S[n].hidden=false;mark();say(key(n));arm()}
function near(){if(innerWidth>760)return at<0?0:at;var m=row.scrollWidth-row.clientWidth,b=0,d=1e9;C.forEach(function(c,i){var v=Math.abs(Math.min(m,c.offsetLeft-C[0].offsetLeft)-row.scrollLeft);if(v<d){d=v;b=i}});return b}
function slide(n,soft){if(innerWidth>760)return live(n);var c=C[n];row.scrollTo({left:c.offsetLeft-C[0].offsetLeft,behavior:soft&&!calm?"smooth":"auto"})}
function next(){if(!seen||document.hidden||Date.now()-held<9000)return wait(1500);slide((at+1)%S.length,true)}
function wait(ms){clearTimeout(timer);if(!calm&&!stop)timer=setTimeout(next,ms)}
function rest(v){stop=v;ps.setAttribute("aria-pressed",String(v));ps.setAttribute("aria-label",ps.getAttribute(v?"data-b":"data-a"));S[at].classList.toggle("out74",v);clearTimeout(timer);if(!v){dispatchEvent(new Event("scroll"));wait(5000)}}
if(ps)ps.addEventListener("click",function(){rest(!stop)});
/* without the drawing the pictures change by themselves */
function arm(){if(document.documentElement.classList.contains("still74"))wait(6000)}
addEventListener("end74",function(e){if(at>-1&&e.detail===key(at))wait(2600)});
var tm=0;row.addEventListener("scroll",function(){clearTimeout(tm);tm=setTimeout(function(){live(near())},130)},{passive:true});["pointerdown","touchstart","wheel","keydown"].forEach(function(n){row.addEventListener(n,function(){held=Date.now()},{passive:true})});
B.forEach(function(b){b.addEventListener("click",function(e){if(e.metaKey||e.ctrlKey)return;e.preventDefault();e.stopImmediatePropagation();held=Date.now();for(var j=0;j<S.length;j++)if(key(j)===b.getAttribute("data-j"))slide(j,true)})});
C.forEach(function(c,i){c.querySelector(".cl75").addEventListener("click",function(e){if(i!==at){e.preventDefault();held=Date.now();slide(i,true)}});var t=0;c.addEventListener("pointerenter",function(e){if(e.pointerType!=="mouse"||innerWidth<=760)return;t=setTimeout(function(){held=Date.now();live(i)},140)});c.addEventListener("pointerleave",function(){clearTimeout(t)});c.querySelector(".cl75").addEventListener("focus",function(){if(c.querySelector(".cl75").matches(":focus-visible")){held=Date.now();slide(i,true)}})});
if(window.IntersectionObserver){new IntersectionObserver(function(e){seen=e[e.length-1].intersectionRatio>.35},{threshold:[0,.35,.7]}).observe(row);new IntersectionObserver(function(e,o){if(e[e.length-1].isIntersecting){o.disconnect();live(near())}},{rootMargin:"300px 0px"}).observe(row)}else live(0);
setTimeout(arm,800);
/* what follows the scroll: her picture moves a little slower than the page, the sun turns the shadows on the stones, the strip comes in from the side, and
   everything black opens to the whole screen and is a round card again */
var air=A(".ai75 i").map(function(e){return{e:e,z:+e.getAttribute("data-z")}}),open_=document.querySelector(".hi75"),she=document.querySelector(".hr75"),mx=0,my=0,cx=0,cy=0,stones=document.querySelector("#collection"),strip=document.querySelector(".st75"),cut=[["pan54"],["inside"],["build"],["enquire","end"]].map(function(g){return g.map(function(i){return document.getElementById(i)}).filter(Boolean)}).filter(function(g){return g.length}),was=[],raf0=0,HH=76,VW=0,VH=0;
function c1(v){return v<0?0:v>1?1:v}function es(t){return t*t*(3-2*t)}
function room(){var w=innerWidth,small=w<=760;if(w===VW&&small&&Math.abs(innerHeight-VH)<130)return;VW=w;VH=innerHeight;HH=small?60:76;was=[]}
function paint(){raf0=0;var y=scrollY,small=VW<=760;
if(!calm){if(y<VH+80){cx+=(mx-cx)*.07;cy+=(my-cy)*.07;air.forEach(function(a){a.e.style.transform="translate3d("+(-cx*a.z*46).toFixed(1)+"px,"+(-cy*a.z*30-y*a.z*.42).toFixed(1)+"px,0)"});she.style.transform="translate3d("+(cx*9).toFixed(1)+"px,"+(y*.1).toFixed(1)+"px,0)";if(Math.abs(mx-cx)+Math.abs(my-cy)>.004)ask()}open_.classList.toggle("off",y>VH);
var r=stones.getBoundingClientRect();if(r.top<VH&&r.bottom>0)stones.style.setProperty("--sun",(1.25-1.5*c1((VH-r.top)/(VH+r.height))).toFixed(3));
r=strip.getBoundingClientRect();if(r.top<VH+60&&r.bottom>-60)strip.style.setProperty("--e",es(c1((r.top-VH*.3)/(VH*.7))).toFixed(3))}
cut.forEach(function(q,i){var a=q[0].getBoundingClientRect(),b=q.length>1?q[q.length-1].getBoundingClientRect():a;if(b.bottom<-80||a.top>VH+80)return;var B=Math.min(VH,HH+b.bottom-a.top),k=c1((a.top-HH)/(VH*.62)),o=q.length>1?1-c1((document.documentElement.scrollHeight-VH-y)/240):c1((B-b.bottom)/(B*.62));k=es(Math.max(k,o));
var X=Math.round(k*(q[0].id==="pan54"?(small?18:Math.max(40,VW*.055)):small?9:q.length>1?14:24)*10)/10,R=Math.round(k*(small?40:72)),key=X+"/"+R;if(was[i]===key)return;was[i]=key;var on=k>.002;
if(q.length===1)q[0].style.clipPath=on?"inset(0 "+X+"px round "+R+"px)":"none";else{q[0].style.clipPath=on?"inset(0 "+X+"px round "+R+"px "+R+"px 0 0)":"none";q[1].style.clipPath=on?"inset(0 "+X+"px round 0 0 "+R+"px "+R+"px)":"none"}})}
function ask(){if(!raf0)raf0=requestAnimationFrame(paint)}
room();paint();addEventListener("scroll",ask,{passive:true});addEventListener("resize",function(){room();ask()});addEventListener("load",function(){VW=0;room();ask()});
if(!calm&&matchMedia("(hover:hover) and (pointer:fine)").matches)open_.addEventListener("pointermove",function(e){mx=e.clientX/VW*2-1;my=e.clientY/VH*2-1;ask()},{passive:true});
A(".sl75").forEach(function(w){var u=w.firstElementChild,b=w.lastElementChild,rt=getComputedStyle(u).direction==="rtl"?-1:1,told=false;
function end(){w.classList.toggle("end",Math.abs(u.scrollLeft)>u.scrollWidth-u.clientWidth-24)}
b.addEventListener("click",function(){var l=u.children;u.scrollBy({left:l[1].offsetLeft-l[0].offsetLeft,behavior:calm?"auto":"smooth"})});
u.addEventListener("scroll",end,{passive:true});addEventListener("resize",end);end();
if(!calm&&u.animate&&window.IntersectionObserver){var io=new IntersectionObserver(function(e){if(!e[e.length-1].isIntersecting||told)return;told=true;io.disconnect();if(u.scrollWidth-u.clientWidth<40||u.scrollLeft)return;A("li",u).forEach(function(l){if(l.parentNode===u)l.animate([{transform:"none"},{transform:"translateX("+-44*rt+"px)",offset:.45},{transform:"none"}],{duration:1100,delay:350,easing:"cubic-bezier(.4,0,.2,1)"})})},{threshold:.6});io.observe(b)}});
/* the gold: the new pictures are brought first, then the change runs over the wall from the hand outwards */
var wall=document.querySelector(".wa75"),au=document.querySelector(".au75"),L=A("a[data-y]",wall),HS={w:"",y:"#yellow",r:"#rose"},turn=0;
function set(im,u,a){var s=(a.getAttribute("data-s")||"640 900 1254").split(" ");im.srcset=s.map(function(n){return u+"-"+n+".webp "+n+"w"}).join(", ");im.src=u+"-"+s[1]+".webp"}
function pour(g,ox,oy){if(wall.getAttribute("data-g")===g)return;var me=++turn;wall.setAttribute("data-g",g);A("button",au).forEach(function(b,i){var on=b.getAttribute("data-m")===g;b.setAttribute("aria-pressed",String(on));if(on)au.style.setProperty("--n",getComputedStyle(au).direction==="rtl"?-i:i)});
L.forEach(function(a){a.href=a.getAttribute("data-h")+HS[g];var h=a.firstElementChild,o=h.lastElementChild,n=o.cloneNode();n.loading="eager";n.alt=o.alt;var r=a.getBoundingClientRect(),far=r.bottom<-innerHeight||r.top>innerHeight*2,d=Math.hypot(r.left+r.width/2-ox,r.top+r.height/2-oy);if(far){n.loading="lazy"}set(n,a.getAttribute("data-"+g),a);
var put=function(){if(me!==turn){return}h.appendChild(n);var end=function(){A("img",h).forEach(function(i){if(i!==h.lastElementChild)i.remove()});h.lastElementChild.alt=o.alt||n.alt};if(far||calm||!n.animate)return end();n.animate([{clipPath:"circle(0% at 50% 50%)"},{clipPath:"circle(75% at 50% 50%)"}],{duration:620,delay:Math.min(700,d*.42),easing:"cubic-bezier(.45,0,.2,1)",fill:"backwards"}).onfinish=end};
if(far)put();else(n.decode?n.decode():Promise.resolve()).then(put,put)})}
if(wall&&au){au.style.setProperty("--n",0);A("button",au).forEach(function(b){b.addEventListener("click",function(){var r=b.getBoundingClientRect();pour(b.getAttribute("data-m"),r.left+r.width/2,r.bottom)});
b.addEventListener("pointerenter",function(){var g=b.getAttribute("data-m");if(b.w)return;b.w=1;L.slice(0,8).forEach(function(a){var i=new Image;i.sizes=a.querySelector("img").sizes;set(i,a.getAttribute("data-"+g),a)})},{passive:true})})}
/* the dock comes when the opening has been left, and steps aside while someone writes */
var d=document.getElementById("dk74"),h=document.getElementById("hero"),f=document.getElementById("concierge"),upw=true,form=false;if(!d||!h)return;
function show(){d.classList.toggle("on",!upw&&!form)}function look(){var u=scrollY<h.offsetHeight*.7;if(u!==upw){upw=u;show()}}addEventListener("scroll",look,{passive:true});look();if(f){f.addEventListener("focusin",function(){form=true;show()});f.addEventListener("focusout",function(){form=false;show()})}
d.addEventListener("click",function(e){var a=e.target.closest("a"),k=a&&a.getAttribute("href");if(!k||k.charAt(0)!=="#")return;var t=document.getElementById(k.slice(1));if(!t)return;e.preventDefault();scrollTo({top:k==="#hero"?0:Math.max(0,t.getBoundingClientRect().top+scrollY-70),behavior:calm?"auto":"smooth"})})})();`;
