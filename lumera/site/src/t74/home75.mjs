/* the home page of test75. White, quiet, classic: she stands before a white plaster wall in the sun and is alive (a loop made by
   tools/faces/live.py from her photograph), the house's knot lies on the wall as a shadow. Below, on the same wall, the pieces pour down on
   gold threads as one scrolls and hang there, in the gold one chooses. Then the five collections: five tall pictures side by side on one
   screen, and the scroll opens each of them to the whole of it, where its world comes alive. After that the panther, what one can shop for,
   the box, the studio, the gallery, the form and the foot. The words come from the finished pages, in their own language */
import { CSS_PAGES } from "./css74.mjs";
import { JS_F74 } from "./js74.mjs";
const need = (m, what) => { if (!m) throw new Error("home75: " + what); return m; };
const W = { en: { pcs: "The pieces", gold: "Gold", w: "White gold", y: "Yellow gold", r: "Rose gold" }, he: { pcs: "התכשיטים", gold: "זהב", w: "זהב לבן", y: "זהב צהוב", r: "זהב ורוד" }, ar: { pcs: "المجوهرات", gold: "الذهب", w: "ذهب أبيض", y: "ذهب أصفر", r: "ذهب وردي" } };
const HASH = { w: "", y: "#yellow", r: "#rose" };
/* the pieces on their threads: the size of the picture, where the threads hold it (across, down, in hundredths), then on a computer and on a phone:
   the middle across, the top, the width. A piece without a place on the phone stays away there */
const HANG = [["vow", 558, 667, [[40, 6]], [22, 11, 14], [25, 2.5, 28]], ["tear", 630, 712, [[15.5, 2], [84.5, 2]], [77.5, 8, 11.6], [76, 4.5, 26]], ["cadence", 1043, 472, [[50, 5]], [64.5, 50, 18], [29, 39, 38]], ["icon", 454, 665, [[74, 5]], [48, 14, 11.8], [77, 35.5, 22.5]], ["lear", 707, 714, [[18, 2], [82, 2]], [8.6, 42, 10], [25, 68, 25]], ["eclipse", 770, 666, [[86, 5]], [35.5, 52, 13], [75, 70, 28]], ["sillage", 526, 663, [[70, 3]], [90.5, 44, 10.4], 0]];

export function home75(x, list, { COLS, src }) {
  const ar = /<html[^>]*lang="ar"/.test(x), T = W[need(x.match(/<html[^>]*?\blang="(\w\w)/), "lang")[1]] || W.en, O = COLS.map(c => c[0]), NM = Object.fromEntries(COLS);
  const root = u => u.replace(/^(?:\.\.\/)+/, ""), up = s => s.replace(/(href|src|srcset|data-b)="(?:\.\.\/)+/g, '$1="'), plain = s => s.replace(/<[^>]+>/g, "").trim();
  const hero = need(x.match(/<section id="hero"[\s\S]*?<\/section>/), "hero")[0], col = need(x.match(/<section id="collection"[\s\S]*?<\/section>/), "collection")[0], pan = need(x.match(/<section id="pan54"[\s\S]*?<\/section>/), "panther")[0];
  const card = id => { const c = need(list.match(new RegExp(`<li class="c" data-id="${id}"[\\s\\S]*?</li>`)), "piece " + id)[0], a = need(c.match(/<h2 class="nm"><a href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/), "name " + id); return { href: root(a[1]).split("#")[0], name: a[2], kind: need(c.match(/<p class="ds"[^>]*>([\s\S]*?)<\/p>/), "kind")[1] }; };
  const pic = (u, sz, st = "", alt = "") => `<img src="${u}-900.webp" srcset="${u}-640.webp 640w, ${u}-900.webp 900w, ${u}-1254.webp 1254w" sizes="${sz}" width="1254" height="1254"${st ? ` style="${st}"` : ""} alt="${alt}" loading="lazy" decoding="async">`;

  /* the opening */
  const bar = up(need(list.match(/<nav class="j74"[\s\S]*?<\/nav>/), "bar")[0]).replace('data-j="icon"', 'data-j="icon" aria-current="true"'), sym = k => need(bar.match(new RegExp(`data-j="${k}"[^>]*><span[^>]*>\\s*(<svg[\\s\\S]*?</svg>)`)), "symbol " + k)[1];
  const link = {}, stages = COLS.map(([k], i) => { const li = need(list.match(new RegExp(`<li class="oth f74" data-k="${k}">[\\s\\S]*?</li>`)), "stage " + k)[0];
    const f = need(li.match(/<div class="fr74"[\s\S]*?<\/canvas><\/div>/), "film " + k)[0], w = up(need(li.match(/<div class="ft74">[\s\S]*?<\/a><\/div>/), "words " + k)[0]); link[k] = need(w.match(/<a [^>]*href="([^"]*)"/), "link " + k)[1];
    const at = (m, s) => `p74/${k}-${m}${s}.webp`;
    return `<li data-k="${k}"><div class="in75"><picture><source media="(max-width:760px),(max-width:1100px) and (orientation:portrait)" srcset="${at("m", "-s")}" width="1080" height="1300"><img src="${at("d", "-s")}" width="2400" height="1180" alt="" loading="lazy" decoding="async"></picture><div data-h="${k}" class="h74" hidden>${up(f)}${w.replace(/ id="art-\w+"/, "")}</div></div><a class="cl75" href="${link[k]}" aria-label="${NM[k]}" dir="ltr"></a><b class="cn75" dir="ltr" aria-hidden="true">${sym(k)}<span>${NM[k]}</span></b></li>`; }).join("");
  const h1 = need(hero.match(/<h1 class="h sp[^"]*"([^>]*)>([\s\S]*?)<\/h1>/), "h1");
  const q = need(list.match(/<button class="q74"[^>]*data-a="([^"]*)" data-b="([^"]*)"/), "pause");
  const her = card("dneck");
  /* the old film's parts stay, unseen and unloaded, because the page's scripts look for them */
  const inner = hero.slice(hero.indexOf(">") + 1, hero.lastIndexOf("</section>")).replace(/<h1[\s\S]*?<\/h1>/, "").replace(/\s(?:src|srcset|data-src[\w-]*|poster)="[^"]*"/g, "").replace(/<script[\s\S]*?<\/script>/g, "").replace('id="herovid"', 'id="herovid" data-src="p74/w/blank.mp4" data-src-m="p74/w/blank.mp4" data-src-m-lite="p74/w/blank.mp4" data-src-4k="p74/w/blank.mp4"').replace(" autoplay", "");
  const pz = c => `<button type="button" class="pz75 ${c}" aria-pressed="false" aria-label="${q[1]}" data-a="${q[1]}" data-b="${q[2]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p1" d="M9 6.500v11M15 6.500v11"/><path class="p2" d="M9 6.200v11.600l9-5.800z"/></svg></button>`;
  const co = need(x.match(/<button type="button" class="n69t"[^>]*?(data-en="[^"]*" data-he="[^"]*")[^>]*>([^<]*)/), "collections");
  const top = hero.slice(0, hero.indexOf(">") + 1) + `<div class="hi75"><h1${h1[1]}>${h1[2]}</h1><picture><source media="(max-width:760px)" srcset="p74/f/live-m-720.webp 720w, p74/f/live-m.webp 1080w" sizes="100vw" width="1080" height="2160"><img src="p74/f/live-d.webp" srcset="p74/f/live-d-1440.webp 1440w, p74/f/live-d.webp 2560w" sizes="100vw" width="2560" height="1440" alt="${plain(her.name)}" fetchpriority="high" decoding="async"></picture><video muted playsinline loop preload="none" aria-hidden="true" tabindex="-1" data-d="p74/f/live-d.mp4" data-e="p74/f/live-d-1600.mp4" data-m="p74/f/live-m.mp4"></video><div class="ht75"><a class="ln75" href="${her.href}#yellow"><span>${her.name}</span></a><a class="ln75 b" href="#worn75"><span ${co[1]}>${co[2]}</span></a></div>${pz("v75")}</div><div hidden>${inner}</div></section>`;

  /* what one can shop for */
  const cats = [...col.matchAll(/<a class="c16it" href="([^"]*)"><span class="c73iw">(<svg[\s\S]*?<\/svg>)[\s\S]*?<span class="c16w"([^>]*)>([\s\S]*?)<\/span>/g)]; if (cats.length !== 5) throw new Error("home75: categories " + cats.length);
  const all = need(col.match(/<a class="c15all" href="([^"]*)"><span([^>]*)>([\s\S]*?)<\/span>/), "all");
  const shop = `<ul class="sh75">${cats.map(c => `<li><a href="${c[1]}">${c[2]}<span${c[3]}>${c[4]}</span></a></li>`).join("")}</ul>`;

  /* the wall */
  const hang = ([id, w, h, th, d, m], i) => { const c = card(id), u = g => `p74/c/${id}-${g}`, im = (cl, z) => `<img${cl} src="${u("y")}-420.webp" srcset="${u("y")}-420.webp 420w, ${u("y")}-840.webp 840w" sizes="${z}" width="${w}" height="${h}" alt="" loading="lazy" decoding="async">`, v = m || [50, 0, 20]; return `<li${m ? "" : ' class="no75"'} style="z-index:${9 - i};--x:${d[0]}%;--y:${d[1]}%;--w:${d[2]};--px:${v[0]}%;--py:${v[1] / 100};--pw:${v[2]};--a:${w}/${h};--r:${(h / w).toFixed(4)}"><a href="${c.href}#yellow" data-h="${c.href}" data-s="420 840 840" ${["w", "y", "r"].map(g => `data-${g}="${u(g)}"`).join(" ")}><i>${im("", `(min-width:761px) ${d[2]}vw, ${v[2]}vw`)}</i><u aria-hidden="true">${im("", "120px")}</u>${th.map(t => `<s style="left:${t[0]}%;--t:${t[1] / 100}"></s>`).join("")}<span><b>${c.name}</b><small>${c.kind}</small></span></a></li>`; };
  const gold = `<div class="au75" role="group" aria-label="${T.gold}">${["y", "w", "r"].map(g => `<button type="button" data-m="${g}" aria-pressed="${g === "y"}"><i class="m${g}"></i><span>${T[g]}</span></button>`).join("")}<em aria-hidden="true"></em></div>`;
  const wall = `<div class="rn75"><div class="wa75" data-g="y"><ul>${HANG.map(hang).join("")}</ul><div class="hd75"><h2>${T.pcs}</h2>${gold}<a class="al75" href="${all[1]}"><span${all[2]}>${all[3]}</span></a></div></div></div>`;

  const mid = col.slice(0, col.indexOf(">") + 1).replace(/class="[^"]*"/, 'class="uc75"').replace(/aria-labelledby="[^"]*"/, `aria-label="${need(col.match(/<span class="c73d"[^>]*>([\s\S]*?)<\/span>/), "heading")[1]}"`) + `${wall}</section><section id="worn75" class="uc75" aria-label="${plain(co[2])}"><div class="st75 rg" dir="ltr"><ul class="cs75">${stages}</ul><h2 class="ch75"><span${co[1] ? " " + co[1] : ""}>${co[2]}</span></h2><div class="cb75" hidden>${bar}</div>${pz("w75")}</div></section>${pan}<section id="shop75" class="uc75" aria-label="${T.pcs}">${shop}</section>`;
  x = x.replace(pan, "").replace(hero, () => top).replace(col, () => mid).replace(/<link rel="preload" as="image"[^>]*lumiere[^>]*>/g, "");
  /* on a phone everything is one thumb away */
  const navl = need(bar.match(/<nav class="j74"([^>]*)>/), "bar label")[1], fab = need(x.match(/<a id="fab"([^>]*)>([^<]*)/), "fab"), bl = need(x.match(/<a href="#build"([^>]*)>([^<]*)<\/a>/), "design"), T_ = (m, s) => `<svg viewBox="0 0 28 28" aria-hidden="true" focusable="false">${s}</svg><span${m[1].replace(/ (?:class|href|id)="[^"]*"/g, "")}>${m[2]}</span>`;
  const dock = `<nav id="dk74" aria-label="${need(navl.match(/aria-label="([^"]*)"/), "dock")[1]}"><a href="#hero">${T_([0, " " + co[1], co[2]], '<path d="M5 9.500 14 5l9 4.500-9 4.500zM5 14l9 4.500 9-4.500M5 18.500 14 23l9-4.500"/>')}</a><a href="${all[1]}">${T_([0, all[2], all[3]], '<circle cx="14" cy="17.500" r="6.500"/><path d="m10.500 7 1.700-2.500h3.600L17.500 7 14 11z"/>')}</a><a href="#build">${T_([0, bl[1], bl[2]], '<circle cx="14" cy="14" r="8.500" stroke-dasharray="3.200 2.140"/><circle cx="14" cy="14" r="4.800"/>')}</a><a href="#concierge">${T_([0, fab[1], fab[2]], '<path d="M5 7.500h18v11.500H13l-4.500 4v-4H5z"/>')}</a></nav>`;
  const a = CSS_PAGES.indexOf("/* one order in every language"), b = CSS_PAGES.indexOf("/* hovers: the worn picture"); if (a < 0 || b < a) throw new Error("home75: css");
  const css = CSS_PAGES.slice(a, b).replace(/^@supports not \(-webkit-touch-callout[^\n]*\n/m, "").replace(/^html body\.rgp[^\n]*\n/gm, "");
  return x.replace(/<\/head>/, () => `<style id="ucss75">${css}${CSS}</style></head>`).replace(/<\/body>/, () => `${dock}<script id="ujs75">${JS}</script><script id="js74">${JS_F74}</script></body>`);
}

const U = "html body section#hero#hero#hero", C = "html body section:is(#collection,#worn75,#shop75).uc75";
const CSS = `
html:root:root:root,html:root:root:root body,html:root:root:root body main.sm{background:#fff!important}html{--hh:76px;--sd:14px;--rr:clamp(34px,3.1vw,56px)}
html body header.sh#header#header#header#header{background:#050505!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@media(min-width:1000px){html body #header#header#header :is(#topnav>a,#topnav .n69t,#topnav>*>a,.hbook){font-size:15px!important}html[lang=en] body #header#header#header :is(#topnav>a,#topnav .n69t,#topnav>*>a,.hbook){font-size:13px!important;letter-spacing:.12em!important}}
/* ---- the opening ---- */
${U}{height:auto!important;min-height:0!important;max-height:none!important;padding:0!important;margin:0;background:#fff;overflow:visible}${U}:before,${U}:after{content:none!important}
${U}{padding-top:var(--hh)!important}
/* she is alive before a white wall: a still picture first, then the loop over it */
.hi75{--h:calc(100svh - var(--hh));position:relative;height:var(--h);min-height:480px;overflow:hidden;overflow:clip;background:#e9e6e1;color:#14100b;isolation:isolate}
html body .hi75 h1{position:absolute!important;width:1px;height:1px;margin:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.hi75 :is(picture img,video){position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:100% 28%;display:block;max-width:none}.hi75 video{opacity:0;transition:opacity .5s linear;pointer-events:none}.hi75 video.on{opacity:1}
.ht75{position:absolute;z-index:2;left:21.9%;bottom:clamp(20px,5svh,60px);transform:translateX(-50%);display:flex;gap:12px}
/* the buttons of this page: a slim capsule of glass, and light that runs over it */
.ln75,.al75{position:relative;overflow:hidden;overflow:clip;display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:0 32px;border-radius:999px;box-sizing:border-box;font:400 17px/1 Jost,Assistant,sans-serif;white-space:nowrap;text-decoration:none!important;transition:background-color .2s ease,color .2s ease,transform .15s ease-out;-webkit-tap-highlight-color:transparent}
.ln75{background:#0d0b09;color:#fff!important;box-shadow:0 10px 30px -10px rgba(30,20,10,.5),inset 0 0 0 1px rgba(255,255,255,.16)}.ln75.b,html body section#collection .al75.al75{background:rgba(255,255,255,.62);color:#14100b!important;-webkit-backdrop-filter:blur(14px) saturate(1.3);backdrop-filter:blur(14px) saturate(1.3);box-shadow:0 10px 30px -14px rgba(30,20,10,.4),inset 0 0 0 1px rgba(20,14,8,.16),inset 0 1px 0 #fff}
:is(.ln75,.al75):before{content:"";position:absolute;inset:0 auto 0 -50%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,244,214,.5),transparent);transform:translateX(0)}:is(.ln75,.al75) span{position:relative}:is(.ln75,.al75):active{transform:scale(.97)}:is(.ln75,.al75):focus-visible{outline:2px solid #14100b;outline-offset:3px}
@media(hover:hover){.ln75:hover{background:#33291d}.ln75.b:hover,html body section#collection .al75.al75:hover{background:#fff}:is(.ln75,.al75):hover:before{transform:translateX(480%);transition:transform .7s cubic-bezier(.3,.6,.3,1)}}
.pz75{all:unset;box-sizing:border-box;position:absolute;z-index:6;right:18px;bottom:18px;width:44px;height:44px;display:grid;place-items:center;border-radius:50%;background:rgba(255,255,255,.5);color:#14100b;cursor:pointer;-webkit-tap-highlight-color:transparent}.pz75 svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.700;stroke-linecap:round;stroke-linejoin:round}.pz75 .p2,.pz75[aria-pressed=true] .p1{display:none}.pz75[aria-pressed=true] .p2{display:block}.pz75:focus-visible{outline:2px solid #14100b;outline-offset:2px}.pz75.w75{background:rgba(8,7,11,.36);color:#fff}.pz75.w75:focus-visible{outline-color:#fff}
@media(prefers-reduced-motion:reduce){.pz75{display:none}}
@media(min-width:761px) and (max-aspect-ratio:1/1){.hi75{--h:min(calc(100svh - var(--hh)),92vw)}}
@media(max-width:760px){.hi75 :is(picture img,video){object-position:50% 45%}.ht75{left:14px;right:14px;bottom:18px;transform:none;gap:8px}.ht75 .ln75{flex:1 1 auto;padding:0 14px;min-height:52px}.pz75.v75{top:12px;right:10px;bottom:auto;width:40px;height:40px;background:rgba(255,255,255,.34)}}
/* ---- the white room ---- */
${C}{display:block;padding:clamp(18px,2vw,34px) var(--sd) clamp(64px,7vw,130px)!important;margin:0;min-height:0;background:#fff;color:#111;overflow:clip}
${C} :is(ul,li,h2,p){list-style:none;margin:0;padding:0;max-width:none}${C} a{color:inherit;text-decoration:none!important}${C} img{display:block;max-width:none}
/* what one can shop for: five words */
.sh75{display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}.sh75 a{display:grid;justify-items:center;gap:14px;padding:22px 6px;transition:color .15s ease}.sh75 svg{width:clamp(48px,4.2vw,76px);height:auto;fill:none;stroke:currentColor;stroke-width:1.100;stroke-linecap:round;stroke-linejoin:round}html body .sh75 span{font-size:clamp(20px,1.6vw,30px);line-height:1.2;color:inherit}@media(hover:hover){.sh75 a:hover{color:#97712b}}
${C} .hd75 h2{font:300 clamp(36px,3.4vw,66px)/1 Jost,Assistant,sans-serif;letter-spacing:0;text-transform:none;color:#17120c}
/* the gold: one touch, and the whole wall is made of another */
.au75{position:relative;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px rgba(20,14,8,.12);display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:6px;border-radius:999px;background:rgba(255,255,255,.42)}.au75 button{all:unset;box-sizing:border-box;position:relative;z-index:1;display:flex;align-items:center;justify-content:center;gap:12px;min-height:48px;padding:0 24px 0 18px;border-radius:999px;font:400 17px/1 Jost,Assistant,sans-serif;color:#111;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent}.au75 button:focus-visible{outline:2px solid #111;outline-offset:2px}
.au75 button i{width:26px;height:26px;border-radius:50%;flex:none;box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}.au75 .mw{background:conic-gradient(from 200deg,#fbfcfd,#bfc4ca,#f7f8f9,#aeb4bb,#fbfcfd)}.au75 .my{background:conic-gradient(from 200deg,#fff0c0,#c4973f,#fbe3a0,#b98a34,#fff0c0)}.au75 .mr{background:conic-gradient(from 200deg,#ffe4d6,#c98a6e,#fad2c0,#bd7c60,#ffe4d6)}
.au75 em{position:absolute;z-index:0;top:6px;bottom:6px;inset-inline-start:6px;width:calc((100% - 12px)/3);border-radius:999px;background:#fff;box-shadow:0 2px 14px rgba(30,20,10,.12);transform:translateX(calc(var(--n,0)*100%));transition:transform .32s cubic-bezier(.3,.8,.3,1)}
html body section#collection#collection.uc75.uc75{padding:0!important;background:#e9e6e1;overflow:visible}
/* the pieces: each hangs on its thread before the same white wall, and its shadow lies on the plaster */
.rn75{height:calc(100svh - var(--hh) + 74svh)}.wa75{position:sticky;top:var(--hh);height:calc(100svh - var(--hh));min-height:520px;overflow:hidden;overflow:clip;background:#e9e6e1 url(p74/f/plaster-d.webp) 50% 0/cover}
.wa75 ul{position:absolute;inset:0}.wa75 li{--W:min(calc(var(--w)*1vw),calc(var(--w)*1.850svh));position:absolute;left:var(--x);top:var(--y);width:var(--W);translate:-50% 0}.wa75 li a{display:block;transform-origin:50% -70svh;will-change:transform}
.wa75 li :is(i,u){display:block;aspect-ratio:var(--a);position:relative;z-index:2}.wa75 li i{transition:transform .5s cubic-bezier(.2,.8,.2,1)}.wa75 li :is(i,u) img{position:absolute;inset:0;width:100%;height:100%}.wa75 li:is(:nth-child(2),:nth-child(5)) img{clip-path:inset(0 0 3.4%)}
.wa75 li u{position:absolute;z-index:0;inset:0 0 auto;opacity:.36;filter:brightness(0) invert(.28) blur(5px);transform:translate3d(-26px,30px,0)}
.wa75 s{position:absolute;z-index:1;top:-140svh;height:calc(140svh + var(--W)*var(--r)*var(--t));width:2px;margin-left:-1px;background:linear-gradient(90deg,#8f6a2a,#f3dc9c 45%,#a87f38)}.wa75 s:after{content:"";position:absolute;inset:30px auto -30px -26px;width:3px;background:rgba(70,64,58,.17);filter:blur(1.500px)}
.wa75 li span{position:relative;z-index:2;display:grid;justify-items:center;gap:4px;width:max-content;max-width:14vw;margin:18px 0 0 50%;transform:translateX(-50%);text-align:center;color:#17120c;transition:opacity .5s ease}.fl75 li:not(.in) a>span{opacity:0}html[dir=rtl] .wa75 li a>span{margin:18px 50% 0 0;transform:translateX(50%)}
.wa75 li b{font-weight:400;font-size:clamp(19px,1.45vw,28px);line-height:1.15}.wa75 li small{font-size:clamp(15px,1.05vw,19px);line-height:1.35;color:#4c443a}
@media(hover:hover) and (pointer:fine){.wa75 a:hover i{transform:scale(1.045)}}.wa75 a:focus-visible,.sh75 a:focus-visible{outline:2px solid #111;outline-offset:3px}
.hd75{position:absolute;z-index:3;inset:auto clamp(28px,4vw,90px) clamp(20px,4svh,46px);display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:24px}.hd75 .al75{justify-self:end}
/* ---- the five collections: five pictures side by side, and each opens to the whole screen ---- */
#worn75.uc75.uc75.uc75.uc75{padding:0!important;background:#050404;overflow:visible;height:calc(100svh - var(--hh) + 5.300*58svh)}
.st75{position:sticky;top:var(--hh);height:calc(100svh - var(--hh));min-height:420px;overflow:hidden;overflow:clip;background:#050404;color:#fff}.cs75{position:absolute;inset:0}
.cs75>li{position:absolute;inset:0;clip-path:inset(0 calc(80% - var(--n,0)*20%) 0 calc(var(--n,0)*20%));cursor:pointer;-webkit-tap-highlight-color:transparent}.cs75>li:nth-child(2){--n:1}.cs75>li:nth-child(3){--n:2}.cs75>li:nth-child(4){--n:3}.cs75>li:nth-child(5){--n:4}
.in75,.in75>picture{position:absolute;inset:0}.in75{will-change:transform}.in75>picture img{width:100%;height:100%;object-fit:cover}.cl75{position:absolute;inset:0;z-index:1}.cl75:focus-visible{outline:2px solid #fff;outline-offset:-8px}.on>.in75{z-index:2}
.cs75>li:after{content:"";position:absolute;inset:55% 0 0;z-index:0;background:linear-gradient(0deg,rgba(6,4,3,.62),rgba(6,4,3,0));pointer-events:none}
.cn75{position:absolute;z-index:3;left:0;bottom:clamp(26px,6svh,64px);display:grid;justify-items:center;gap:14px;font:300 clamp(19px,1.9vw,38px)/1 Jost,sans-serif;letter-spacing:.1em;color:#fff;pointer-events:none;white-space:nowrap;opacity:var(--o,1);transition:opacity .3s ease}.cn75 span{padding-inline-start:.1em}.cn75 svg{width:clamp(30px,2.6vw,50px);height:clamp(30px,2.6vw,50px);overflow:visible;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round}.cn75 .k{fill:currentColor;stroke:none}.cn75 .gem{fill:#0b0a0f}.cs75>li:has(.on74) .cn75{opacity:0}
${C}.uc75 .ch75{position:absolute;z-index:4;inset:clamp(26px,6svh,70px) 0 auto;text-align:center;font:300 clamp(40px,4.4vw,88px)/1 Jost,Assistant,sans-serif;letter-spacing:0;text-transform:none;color:#fff;text-shadow:0 2px 30px rgba(0,0,0,.5);pointer-events:none}html[dir=rtl] .ch75 span{direction:rtl}
html body .cs75 .h74{--rd:0px;--H:calc(100svh - var(--hh));position:absolute;z-index:2;inset:0;width:auto;height:auto;margin:0;border-radius:0;corner-shape:round;background:none}html body .cs75 .h74 .fr74{--rd:0px;border-radius:0;corner-shape:round}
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

#worn75.uc75.uc75.uc75.uc75{height:calc(100svh - var(--hh) + 5.300*32svh)}.cn75{bottom:104px;font-size:clamp(13px,3.7vw,16px);letter-spacing:.05em}.cn75 svg{width:27px;height:27px}${C}.uc75 .ch75{font-size:44px;inset:30px 0 auto}
html body .cs75 .ft74.ft74{z-index:2;inset:auto 0 0;width:auto;max-width:none;transform:none;justify-items:center;text-align:center;padding:0 16px 96px}html body .rg .cs75 .ft74>:is(h1,h2){font-size:46px}.pz75.w75{top:10px;right:10px;bottom:auto}
.sh75{grid-template-columns:repeat(5,minmax(0,1fr))}.sh75 a{gap:8px;padding:12px 0}.sh75 svg{width:42px}html body .sh75 span{font-size:16px}
.rn75{height:calc(100svh - var(--hh) + 46svh)}.wa75{background-image:url(p74/f/plaster-m.webp)}.wa75 .no75{display:none}.wa75 li{--W:min(calc(var(--pw)*1vw),calc(var(--pw)*.500svh));left:var(--px);top:calc((100% - 195px)*var(--py))}.wa75 li a>span{max-width:46vw}.wa75 li a>span,html[dir=rtl] .wa75 li a>span{margin-top:9px}.wa75 li b{font-size:17px}.wa75 li small{display:none}.wa75 li u{transform:translate3d(-14px,18px,0);filter:brightness(0) invert(.28) blur(4px)}.wa75 s:after{inset:18px auto -18px -14px}
.hd75{inset:auto 12px 84px;grid-template-columns:1fr auto;gap:12px 10px}.hd75 h2{padding-inline-start:6px}${C} .hd75 h2{font-size:32px}.hd75 .au75{grid-column:1/-1;grid-row:2}.al75{min-height:46px;padding:0 20px;font-size:15.500px}.au75 button{min-height:50px;padding:0 4px;gap:7px;font-size:14.500px}.au75 button i{width:18px;height:20px}
html body section#enquire#enquire{padding-top:20px!important}
html body #enquire#enquire :is(.egrid,.cbody,.cbody>div,.cf,.fields){grid-template-columns:minmax(0,1fr)!important}html[lang=ar] body #enquire#enquire .chan{flex-wrap:wrap!important}html[lang=ar] body #enquire#enquire .chan .k{flex:1 0 100%}html[lang=ar] #dk74#dk74 a{font-size:11.5px;line-height:1.1;text-align:center}
html body #fab#fab#fab{display:none!important}#dk74{position:fixed;z-index:60;inset:auto 10px calc(10px + env(safe-area-inset-bottom,0px));display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-radius:26px;overflow:hidden;background:#0b0b0b;box-shadow:0 12px 34px rgba(0,0,0,.34),0 0 0 1px rgba(255,255,255,.12);transform:translateY(140%);visibility:hidden;transition:transform .35s cubic-bezier(.2,.8,.2,1),visibility 0s .35s}#dk74.on{transform:none;visibility:visible;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
#dk74 a{display:grid;justify-items:center;align-content:center;gap:5px;min-height:62px;color:#fff;text-decoration:none;font:400 13px/1 Jost,Assistant,sans-serif;-webkit-tap-highlight-color:transparent}#dk74 a:active{background:rgba(255,255,255,.12)}#dk74 svg{width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:1.300;stroke-linecap:round;stroke-linejoin:round}
html body section#end#end{padding-bottom:96px!important}}
@media(prefers-reduced-motion:reduce){.uc75 *,.au75 em{transition:none!important}}`;

/* the loop of the opening, the pieces on their threads, the five pictures that open. The worlds themselves belong to js74, which answers "play74" */
const JS = `(function(){"use strict";var A=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},Q=function(s){return document.querySelector(s)},calm=matchMedia("(prefers-reduced-motion:reduce)").matches,HH=76,VW=0,VH=0;
function c1(v){return v<0?0:v>1?1:v}function es(t){return t*t*(3-2*t)}
function press(b,v){b.setAttribute("aria-pressed",String(v));b.setAttribute("aria-label",b.getAttribute(v?"data-b":"data-a"))}
/* the opening */
var vd=Q(".hi75 video"),vb=Q(".v75"),off=false,vin=true,nc=navigator.connection||{};
if(vd&&!calm&&!nc.saveData){var go=function(){if(off||!vin||document.hidden){vd.pause();return}var p=vd.play();if(p)p.catch(function(){})};
var load=function(){vd.src=vd.getAttribute(innerWidth<=760?"data-m":innerWidth*(devicePixelRatio||1)>1900?"data-d":"data-e");vd.muted=true;go()};
vd.addEventListener("playing",function(){vd.classList.add("on")});vb.addEventListener("click",function(){off=!off;press(vb,off);go()});document.addEventListener("visibilitychange",go);
if(window.IntersectionObserver)new IntersectionObserver(function(e){vin=e[e.length-1].isIntersecting;if(vd.src)go()}).observe(vd);
/* a phone that saves its battery starts it with the first touch */
["touchend","click"].forEach(function(n){addEventListener(n,function f(){removeEventListener(n,f);if(vd.paused)go()},{passive:true})});
if(document.readyState==="complete")load();else addEventListener("load",load)}else if(vb)vb.hidden=true;
/* the pieces pour down their threads: the scroll lets them go, their own weight does the rest */
var wall=Q(".wa75"),run=Q(".rn75"),P=A(".wa75 li").map(function(l,i){return{l:l,a:l.firstElementChild,i:i,y:1,v:0,r:0,w:0}}),raf1=0,t1=0,px=0,pv=0;
function size1(){P.forEach(function(p){p.D=p.l.offsetTop+p.l.offsetHeight+60})}
function fall(t){raf1=0;var r=run.getBoundingClientRect(),dt=Math.min(.033,t1?(t-t1)/1000:.016);t1=t;if(r.top>VH||r.bottom<0){t1=0;return}
var g=c1((VH*.86-r.top)/(VH*.86-HH+(r.height-VH+HH)*.72)),n=P.length;
P.forEach(function(p){var k=c1((g-p.i*.075)/.42),to=1-es(k),n2=2,h=dt/2;while(n2--){p.v+=((to-p.y)*52-p.v*9.500)*h;p.y+=p.v*h}
/* it swings a little with what it did, and with the air */
var turn=p.v*(p.i%2?1:-1)*.9+Math.sin(t/1000*.62+p.i*1.7)*.42+pv*(.5+p.i%3*.2);p.w+=((turn-p.r)*16-p.w*2.600)*dt;p.r+=p.w*dt;p.a.style.transform="translate3d(0,"+(-p.y*p.D).toFixed(2)+"px,0) rotate("+p.r.toFixed(3)+"deg)";var on=p.y<.1;if(on!==p.on){p.on=on;p.l.classList.toggle("in",on)}});pv*=.94;raf1=requestAnimationFrame(fall)}
function drop(){if(!raf1&&!calm&&run)raf1=requestAnimationFrame(fall)}
if(run&&!calm){wall.classList.add("fl75");size1();P.forEach(function(p){p.a.style.transform="translate3d(0,"+-p.D+"px,0)"});if(matchMedia("(hover:hover) and (pointer:fine)").matches)wall.addEventListener("pointermove",function(e){if(px)pv=Math.max(-3,Math.min(3,pv+(px-e.clientX)*.012));px=e.clientX},{passive:true})}
/* the five pictures. k is the state: 0, all side by side; 1 to 5, that one over the whole screen. Between two of them one edge moves */
var sec=Q("#worn75"),st=Q(".st75"),C=A(".cs75>li").map(function(l){return{l:l,n:l.querySelector(".in75"),h:l.querySelector(".h74"),b:l.querySelector(".cn75"),c:l.querySelector(".cl75")}}),head=Q(".ch75"),wb=Q(".w75"),rtl=document.documentElement.dir==="rtl",N=C.length,cur=0,want=0,at=-1,raf2=0,t2=0,idle=0,sw=0,sh=0,still=false,bw=[];
function wide(k,i){return k<=0?1/N:Math.round(k)-1===i?1:0}
function draw(){var a=Math.floor(cur),f=cur-a,e=es(f),x=0,W=C.map(function(c,i){return wide(a,i)*(1-e)+wide(Math.min(N,a+1),i)*e}),land=sw>sh*1.12;
C.forEach(function(c,i){var w=W[i],L=rtl?1-x-w:x;x+=w;var vis=w>.0005;if(c.vis!==vis){c.vis=vis;c.l.style.visibility=vis?"":"hidden"}if(!vis)return;c.l.style.clipPath="inset(0 "+((1-L-w)*100).toFixed(3)+"% 0 "+(L*100).toFixed(3)+"%)";
var o=c1((w-1/N)/(1-1/N)),fo=land?.325+(.5-.325)*o:.5;c.n.style.transform="translate3d("+((L+w/2-fo)*sw).toFixed(1)+"px,0,0)";c.b.style.transform="translate3d("+((L+w/2)*sw).toFixed(1)+"px,0,0) translateX(-50%) scale("+(1+o*(land?.9:1.500)).toFixed(3)+")";c.b.style.transformOrigin="50% 100%";var q=w*sw>(land?90:58);if(q!==c.q){c.q=q;c.b.style.setProperty("--o",q?1:0)}});
head.style.opacity=(1-c1(cur*3)).toFixed(3);
var n=Math.round(cur)-1;if(n>=0&&Math.abs(cur-n-1)<.05)live(n);else if(cur<.5)live(-1)}
function live(n){if(n===at)return;if(at>-1){C[at].h.hidden=true;C[at].l.classList.remove("on")}at=n;if(n<0)return;C[n].h.hidden=false;C[n].l.classList.add("on");C[n].h.classList.toggle("out74",still);dispatchEvent(new CustomEvent("play74",{detail:C[n].h.getAttribute("data-h")}))}
function aim(){var r=sec.getBoundingClientRect(),u=(r.height-st.offsetHeight)/(N+.300),s=(HH-r.top)/u-.100;if(r.top>VH*1.200||r.bottom<-VH*.2)return false;s=Math.max(0,Math.min(N,s));var a=Math.floor(s),f=s-a;want=a+c1((f-.16)/.62);return true}
function step(t){raf2=0;var dt=Math.min(50,t2?t-t2:16);t2=t;if(!aim()){t2=0;return}/* left between two, it goes on to the nearer one by itself */if(t-idle>170)want=Math.round(want);var d=want-cur;if(Math.abs(d)<.0008){if(cur!==want){cur=want;draw()}if(t-idle<400)raf2=requestAnimationFrame(step);else t2=0;return}cur+=d*(1-Math.exp(-dt/(t-idle>170?190:95)));draw();raf2=requestAnimationFrame(step)}
function open_(){idle=performance.now();if(calm){if(aim()){cur=Math.round(want);draw()}return}if(!raf2)raf2=requestAnimationFrame(step)}
C.forEach(function(c,i){c.c.addEventListener("click",function(e){if(e.metaKey||e.ctrlKey||Math.round(cur)===i+1)return;e.preventDefault();var r=sec.getBoundingClientRect(),u=(r.height-st.offsetHeight)/(N+.300);scrollTo({top:r.top+scrollY-HH+u*(i+1.200),behavior:calm?"auto":"smooth"})})});
if(wb)wb.addEventListener("click",function(){still=!still;press(wb,still);if(at>-1){C[at].h.classList.toggle("out74",still);dispatchEvent(new Event("scroll"))}});
/* everything black opens to the whole screen and is a round card again */
var cut=[["worn75"],["pan54"],["inside"],["build"],["enquire","end"]].map(function(g){return g.map(function(i){return document.getElementById(i)}).filter(Boolean)}).filter(function(g){return g.length}),was=[],raf0=0;
function room(){var w=innerWidth,small=w<=760;if(sw!==st.clientWidth||sh!==st.clientHeight){sw=st.clientWidth;sh=st.clientHeight;draw()}if(w===VW&&small&&Math.abs(innerHeight-VH)<130)return;VW=w;VH=innerHeight;HH=small?60:76;was=[];if(run&&!calm)size1()}
function paint(){raf0=0;var small=VW<=760;
cut.forEach(function(q,i){var a=q[0].getBoundingClientRect(),b=q.length>1?q[q.length-1].getBoundingClientRect():a;if(b.bottom<-80||a.top>VH+80)return;var B=Math.min(VH,HH+b.bottom-a.top),k=c1((a.top-HH)/(VH*.62)),o=q.length>1?1-c1((document.documentElement.scrollHeight-VH-scrollY)/240):c1((B-b.bottom)/(B*.62));k=es(Math.max(k,o));
var big=q[0].id==="pan54"||q[0].id==="worn75",X=Math.round(k*(big?(small?18:Math.max(40,VW*.055)):small?9:q.length>1?14:24)*10)/10,R=Math.round(k*(small?40:72)),key=X+"/"+R;if(was[i]===key)return;was[i]=key;var on=k>.002;
if(q.length===1)q[0].style.clipPath=on?"inset(0 "+X+"px round "+R+"px)":"none";else{q[0].style.clipPath=on?"inset(0 "+X+"px round "+R+"px "+R+"px 0 0)":"none";q[1].style.clipPath=on?"inset(0 "+X+"px round 0 0 "+R+"px "+R+"px)":"none"}})}
function ask(){drop();open_();if(!raf0)raf0=requestAnimationFrame(paint)}
room();paint();drop();open_();addEventListener("scroll",ask,{passive:true});addEventListener("resize",function(){room();ask()});addEventListener("load",function(){VW=0;room();ask();setTimeout(function(){A(".in75>picture img").forEach(function(i){i.loading="eager"})},1200)});
/* the gold: the new pictures are brought first, then the change runs over the wall from the hand outwards */
var au=document.querySelector(".au75"),L=A("a[data-y]",wall),HS={w:"",y:"#yellow",r:"#rose"},turn=0;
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
