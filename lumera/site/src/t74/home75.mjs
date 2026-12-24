/* the home page of test75, in the language of the collections page: a white page, round cards, the living worlds of the collections, and the
   pieces themselves in front. Order: the opening (the five worlds of js74, playing by themselves), what one can shop for, the wall of pieces
   whose gold is changed with one touch, the five moving reels, and then the parts of the house's page that stay as they are, each as a round
   card on the white: the box, the studio, the gallery, the form, the foot. Its words come from the finished pages, in their own language */
import { CSS_PAGES } from "./css74.mjs";
import { JS_F74 } from "./js74.mjs";
const need = (m, what) => { if (!m) throw new Error("home75: " + what); return m; };
const W = { en: { pcs: "The pieces", gold: "Gold", w: "White gold", y: "Yellow gold", r: "Rose gold" }, he: { pcs: "התכשיטים", gold: "זהב", w: "זהב לבן", y: "זהב צהוב", r: "זהב ורוד" }, ar: { pcs: "المجوهرات", gold: "الذهب", w: "ذهب أبيض", y: "ذهب أصفر", r: "ذهب وردي" } };
const HASH = { w: "", y: "#yellow", r: "#rose" };
/* a category, the piece that stands for it, and the view */
const SHOP = { "/rings/": ["vow", "34"], "c=engagement": ["vow", "34"], "c=necklaces": ["lneck", "macro"], "c=earrings": ["tear", "front"], "c=bracelets": ["dbangle", "34"], "c=tennis": ["cadence", "side"] };
/* the wall: piece, view, size on a computer (columns x rows), size on a phone, how near to bring it, where to look */
const WALL = [["vow", "macro", "b", "b"], ["aura", "pair", "a", "a", 1.3], ["dneck", "worn", "t", "t", 0, 50], ["tear", "front", "a", "a", 1.25], ["tbangle", "34", "w", "w"], ["icon", "macro", "a", "a"], ["duet", "macro", "a", "a"],
  ["eneck", "macro", "b", "b"], ["soul", "macro", "a", "a"], ["lear", "worn", "t", "t", 0, 40], ["lear", "front", "a", "a", 1.25], ["sillage", "macro", "w", "w"], ["dbangle", "34", "w", "w"]];
const PIECE = { icon: ["macro"], soul: ["macro"], aura: ["pair", 1.3], moment: ["macro"], dneck: ["macro"], duet: ["macro"], dear: ["front", 1.2], dbangle: ["34"], tear: ["front", 1.35], tneck: ["macro"], tria: ["macro"], tbangle: ["34", 1.1], lear: ["front", 1.35], lneck: ["macro"], sillage: ["macro"], lbangle: ["34", 1.1], eneck: ["macro"], eclipse: ["macro"], ebrac: ["macro"], eear: ["front", 1.2] };
const REEL = { icon: [["icon", 34], ["soul", 50], ["aura", 56], ["moment", 58]], duet: [["dneck", 40, "close"], ["duet", 32], ["dear", 52], ["dbangle", 50]], tria: [["tear", 32], ["tneck", 50, "close"], ["tria", 54], ["tbangle", 46]], sillage: [["lear", 40], ["lneck", 54], ["sillage", 58], ["lbangle", 40]], eclipse: [["eneck", 50], ["eclipse", 48], ["ebrac", 50], ["eear", 34]] };

export function home75(x, list, { COLS, src }) {
  const ar = /<html[^>]*lang="ar"/.test(x), T = W[need(x.match(/<html[^>]*?\blang="(\w\w)/), "lang")[1]] || W.en, O = COLS.map(c => c[0]), NM = Object.fromEntries(COLS);
  const root = u => u.replace(/^(?:\.\.\/)+/, ""), up = s => s.replace(/(href|src|srcset|data-b)="(?:\.\.\/)+/g, '$1="'), plain = s => s.replace(/<[^>]+>/g, "").trim();
  const hero = need(x.match(/<section id="hero"[\s\S]*?<\/section>/), "hero")[0], col = need(x.match(/<section id="collection"[\s\S]*?<\/section>/), "collection")[0], pan = need(x.match(/<section id="pan54"[\s\S]*?<\/section>/), "panther")[0];
  const card = id => { const c = need(list.match(new RegExp(`<li class="c" data-id="${id}"[\\s\\S]*?</li>`)), "piece " + id)[0], a = need(c.match(/<h2 class="nm"><a href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/), "name " + id); return { href: root(a[1]).split("#")[0], name: a[2], kind: need(c.match(/<p class="ds"[^>]*>([\s\S]*?)<\/p>/), "kind")[1] }; };
  const pic = (u, sz, st = "", alt = "") => `<img src="${u}-900.webp" srcset="${u}-640.webp 640w, ${u}-900.webp 900w, ${u}-1254.webp 1254w" sizes="${sz}" width="1254" height="1254"${st ? ` style="${st}"` : ""} alt="${alt}" loading="lazy" decoding="async">`;

  /* the opening */
  const link = {}, stages = COLS.map(([k], i) => { const li = need(list.match(new RegExp(`<li class="oth f74" data-k="${k}">[\\s\\S]*?</li>`)), "stage " + k)[0];
    const f = need(li.match(/<div class="fr74"[\s\S]*?<\/canvas><\/div>/), "film " + k)[0], w = up(need(li.match(/<div class="ft74">[\s\S]*?<\/a><\/div>/), "words " + k)[0]); link[k] = need(w.match(/<a [^>]*href="([^"]*)"/), "link " + k)[1];
    return `<div data-h="${k}" class="h74" ${i ? "hidden" : ""}>${up(i ? f : f.replace('loading="lazy"', 'fetchpriority="high"'))}${w.replace(/ id="art-\w+"/, "")}</div>`; }).join("");
  const bar = up(need(list.match(/<nav class="j74"[\s\S]*?<\/nav>/), "bar")[0]).replace('data-j="icon"', 'data-j="icon" aria-current="true"'), sym = k => need(bar.match(new RegExp(`data-j="${k}"[^>]*><span[^>]*>\\s*(<svg[\\s\\S]*?</svg>)`)), "symbol " + k)[1];
  const h1 = need(hero.match(/<h1 class="h sp[^"]*"([^>]*)>([\s\S]*?)<\/h1>/), "h1"), line = need(hero.match(/<p class="p rv late d2"([^>]*)>([\s\S]*?)<\/p>/), "line");
  const lat = ar ? line[1].replace(/data-en="[^"]*"/, () => `data-en="${line[2].replace(/\s*<br[^>]*>/g, " ").replace(/"/g, "&quot;")}"`) : line[1].replace(/\s*(&lt;|<)br/g, " $1br");
  const q = need(list.match(/<button class="q74"[^>]*data-a="([^"]*)" data-b="([^"]*)"/), "pause");
  /* the old film's parts stay, unseen and unloaded, because the page's scripts look for them */
  const inner = hero.slice(hero.indexOf(">") + 1, hero.lastIndexOf("</section>")).replace(/<h1[\s\S]*?<\/h1>/, "").replace(/\s(?:src|srcset|data-src[\w-]*|poster)="[^"]*"/g, "").replace(/<script[\s\S]*?<\/script>/g, "").replace('id="herovid"', 'id="herovid" data-src="p74/w/blank.mp4" data-src-m="p74/w/blank.mp4" data-src-m-lite="p74/w/blank.mp4" data-src-4k="p74/w/blank.mp4"').replace(" autoplay", "");
  const top = hero.slice(0, hero.indexOf(">") + 1) + `<div class="rg up75"><div class="us74">${stages}<div class="ut74"><h1${h1[1]}>${h1[2]}</h1><p${lat}>${line[2].replace(/\s*<br/g, " <br")}</p></div><button id="mq75" type="button" aria-pressed="false" aria-label="${q[1]}" data-a="${q[1]}" data-b="${q[2]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p1" d="M9 6.500v11M15 6.500v11"/><path class="p2" d="M9 6.200v11.600l9-5.800z"/></svg></button></div>${bar}</div><div hidden>${inner}</div></section>`;

  /* what one can shop for */
  const cats = [...col.matchAll(/<a class="c16it" href="([^"]*)"><span class="c73iw">(<svg[\s\S]*?<\/svg>)[\s\S]*?<span class="c16w"([^>]*)>([\s\S]*?)<\/span>/g)]; if (cats.length !== 5) throw new Error("home75: categories " + cats.length);
  const all = need(col.match(/<a class="c15all" href="([^"]*)"><span([^>]*)>([\s\S]*?)<\/span>/), "all");
  const shop = `<ul class="sh75">${cats.map(c => { const k = need(Object.keys(SHOP).find(k => c[1].includes(k)), "category " + c[1]), [id, v] = SHOP[k]; return `<li><a href="${c[1]}"><i>${pic(src(id, "y", v), "(min-width:761px) 19vw, 44vw")}</i><span${c[3]}>${c[4]}</span></a></li>`; }).join("")}</ul>`;

  /* the wall */
  const tile = ([id, v, d, m, z, at]) => { const c = card(id), wn = v === "worn"; return `<li class="${d} m${m}${wn ? " wn" : ""}"><a href="${c.href}#yellow" data-h="${c.href}" data-u="${src(id, "@", v)}" data-w="${src(id, "w", v)}" data-y="${src(id, "y", v)}" data-r="${src(id, "r", v)}"><i style="${z ? `--z:${z};` : ""}${at ? `--at:${at}%` : ""}">${pic(src(id, "y", v), d === "b" || d === "w" ? "(min-width:761px) 48vw, 94vw" : "(min-width:761px) 24vw, 47vw", "", plain(c.name))}</i><span><b>${c.name}</b><small>${c.kind}</small></span></a></li>`; };
  const gold = `<div class="au75" role="group" aria-label="${T.gold}">${["y", "w", "r"].map(g => `<button type="button" data-m="${g}" aria-pressed="${g === "y"}"><i class="m${g}"></i><span>${T[g]}</span></button>`).join("")}<em aria-hidden="true"></em></div>`;
  const wall = `<div class="hd75"><h2>${T.pcs}</h2>${gold}</div><ul class="wa75" data-g="y">${WALL.map(tile).join("")}</ul><p class="al75"><a href="${all[1]}"><span${all[2]}>${all[3]}</span></a></p>`.replace(/ data-u="[^"]*"/g, "");

  /* the reels */
  const one = (id, u, st, cl, again) => { const c = card(id); return `<a${cl} href="${c.href}#yellow"${again || cl ? ' tabindex="-1" aria-hidden="true"' : ""}>${pic(u, "(min-width:761px) 20vw, 66vw", st, again || cl ? "" : plain(c.name)).replace("-900.webp\" srcset", "-640.webp\" srcset")}<span><b>${c.name}</b><small>${c.kind}</small></span></a>`; };
  const shot = ([id, at, v], again) => { const [pv, z] = PIECE[id]; return one(id, src(id, "y", v || "worn"), `object-position:${at}% 50%`, "", again) + one(id, src(id, "y", pv), z ? `transform:scale(${z})` : "", ' class="pc"', again); };
  const reels = O.map(k => `<li><div class="rw75"><div class="rr74"><div>${REEL[k].map(s => shot(s)).join("")}</div><div aria-hidden="true">${REEL[k].map(s => shot(s, 1)).join("")}</div></div></div><a class="rn75" href="${link[k]}"><i>${sym(k)}</i><b dir="ltr">${NM[k]}</b></a></li>`).join("");
  const mid = col.slice(0, col.indexOf(">") + 1).replace(/class="[^"]*"/, 'class="uc75"').replace(/aria-labelledby="[^"]*"/, `aria-label="${need(col.match(/<span class="c73d"[^>]*>([\s\S]*?)<\/span>/), "heading")[1]}"`) + `${shop}${wall}<ul class="re75">${reels}</ul></section>`;
  x = x.replace(hero, () => top).replace(col, () => mid).replace(/<link rel="preload" as="image"[^>]*lumiere[^>]*>/g, "");
  /* the old panther's stage goes with its films: every script that asks for it goes quiet without it */
  x = x.replace(pan, "").replace(/(href="|home\+")[^"]*#pan54"/g, (m, a) => a.startsWith("href") ? `href="${card("vow").href}"` : m.replace("#pan54", "#collection"));

  /* on a phone everything is one thumb away */
  const navl = need(bar.match(/<nav class="j74"([^>]*)>/), "bar label")[1], fab = need(x.match(/<a id="fab"([^>]*)>([^<]*)/), "fab"), bl = need(x.match(/<a href="#build"([^>]*)>([^<]*)<\/a>/), "design"), T_ = (m, s) => `<svg viewBox="0 0 28 28" aria-hidden="true" focusable="false">${s}</svg><span${m[1].replace(/ (?:class|href|id)="[^"]*"/g, "")}>${m[2]}</span>`;
  const co = need(x.match(/<button type="button" class="n69t"[^>]*?(data-en="[^"]*" data-he="[^"]*")[^>]*>([^<]*)/), "collections");
  const dock = `<nav id="dk74" aria-label="${need(navl.match(/aria-label="([^"]*)"/), "dock")[1]}"><a href="#hero">${T_([0, " " + co[1], co[2]], '<path d="M5 9.500 14 5l9 4.500-9 4.500zM5 14l9 4.500 9-4.500M5 18.500 14 23l9-4.500"/>')}</a><a href="${all[1]}">${T_([0, all[2], all[3]], '<circle cx="14" cy="17.500" r="6.500"/><path d="m10.500 7 1.700-2.500h3.600L17.500 7 14 11z"/>')}</a><a href="#build">${T_([0, bl[1], bl[2]], '<circle cx="14" cy="14" r="8.500" stroke-dasharray="3.200 2.140"/><circle cx="14" cy="14" r="4.800"/>')}</a><a href="#concierge">${T_([0, fab[1], fab[2]], '<path d="M5 7.500h18v11.500H13l-4.500 4v-4H5z"/>')}</a></nav>`;
  const a = CSS_PAGES.indexOf("/* one order in every language"), b = CSS_PAGES.indexOf("/* hovers: the worn picture"); if (a < 0 || b < a) throw new Error("home75: css");
  const css = CSS_PAGES.slice(a, b).replace(/^@supports not \(-webkit-touch-callout[^\n]*\n/m, "").replace(/^html body\.rgp[^\n]*\n/gm, "");
  return x.replace(/<\/head>/, () => `<style id="ucss75">${css}${CSS}</style></head>`).replace(/<\/body>/, () => `${dock}<script id="ujs75">${JS}</script><script id="js74">${JS_F74}</script></body>`);
}

const U = "html body section#hero#hero#hero", C = "html body section#collection.uc75";
const CSS = `
html:root:root:root,html:root:root:root body,html:root:root:root body main.sm{background:#fff!important}html{--hh:76px;--sd:14px;--rr:clamp(34px,3.1vw,56px)}
html body header.sh#header#header#header#header{background:#050505!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
/* ---- the opening ---- */
${U}{height:auto!important;min-height:0!important;max-height:none!important;padding:calc(var(--hh) + var(--sd)) var(--sd) 0!important;margin:0;background:#fff;overflow:visible}${U}:before,${U}:after{content:none!important}
.up75{--gut:0px;--ink:#111;--bg:#fff;--b:88px;color:#fff}
.us74{position:relative;height:calc(100svh - var(--hh) - var(--sd) - var(--b));min-height:440px;overflow:hidden;overflow:clip;isolation:isolate;background:#07060a;border-radius:var(--rr)}
html body .up75 .us74 .h74,html body .up75 .us74 .h74 .fr74{--H:max(440px,calc(100svh - var(--hh) - var(--sd) - var(--b)));--rd:var(--rr);position:absolute;inset:0;height:auto;margin:0;border-radius:0;corner-shape:round}html body .up75 .us74 .h74 .fr74{inset:0 0 -1px}
.us74 .h74.out74{z-index:0}.us74 .h74.in74{z-index:1}
.ut74{position:absolute;z-index:3;inset:0;display:grid;align-content:center;justify-items:center;gap:18px;text-align:center;pointer-events:none;color:#fff;background:radial-gradient(60% 50% at 50% 50%,rgba(24,9,0,.5),rgba(24,9,0,0));transition:opacity .9s ease,transform 1.1s cubic-bezier(.2,.8,.2,1)}
html body .ut74 h1{direction:ltr;margin:0;font:300 clamp(60px,8.6vw,180px)/.98 Jost,sans-serif;letter-spacing:-.015em;text-transform:none;color:#fff;text-shadow:0 2px 60px rgba(30,14,0,.45)}html body .ut74 h1 em{font-style:normal;color:inherit;-webkit-text-fill-color:currentColor;background:none}
html body .ut74 p{margin:0;font:300 clamp(20px,1.9vw,34px)/1.4 Jost,Assistant,sans-serif;color:#fff;max-width:none;text-shadow:0 1px 24px rgba(30,14,0,.6)}.ut74 p br{display:none}html[lang=ar] .ut74 p br{display:inline}.ut74.gone{opacity:0;transform:scale(1.04)}
.us74 .ft74 a,.us74 .ft74 a:after{text-decoration:none!important}
#mq75{all:unset;box-sizing:border-box;position:absolute;z-index:5;left:calc(var(--rr) - 22px);bottom:calc(var(--rr) - 22px);width:44px;height:44px;display:grid;place-items:center;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(255,255,255,.5);background:rgba(8,5,6,.3);color:#fff;cursor:pointer}#mq75 svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.700;stroke-linecap:round;stroke-linejoin:round}#mq75 .p2,#mq75[aria-pressed=true] .p1{display:none}#mq75[aria-pressed=true] .p2{display:block}#mq75:focus-visible{outline:2px solid #fff;outline-offset:3px}
.up75 .j74{height:var(--b);justify-content:center;gap:clamp(10px,3.4vw,68px);background:#fff}.up75 .j74 a{min-height:var(--b);padding-inline:14px;gap:14px;color:#111;text-decoration:none}.up75 .j74 .k,.rn75 .k{filter:brightness(0)}.up75 .j74 i{top:auto;bottom:16px;left:10px;right:10px}.up75 .j74 a:focus-visible{outline:2px solid #111;outline-offset:-8px;border-radius:20px}
/* ---- the white room ---- */
${C}{display:block;padding:clamp(18px,2vw,34px) var(--sd) clamp(64px,7vw,130px)!important;margin:0;min-height:0;background:#fff;color:#111;overflow:clip}
${C} :is(ul,li,h2,p){list-style:none;margin:0;padding:0;max-width:none}${C} a{color:inherit;text-decoration:none!important}${C} img{display:block;max-width:none}
.sh75{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:var(--sd)}.sh75 i{display:block;aspect-ratio:1/1.06;overflow:hidden;border-radius:var(--rr);background:#f5f5f5;position:relative}.sh75 img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .9s cubic-bezier(.2,.8,.2,1)}
html body .sh75 span{display:block;padding:20px 8px 0;text-align:center;font-size:clamp(19px,1.5vw,27px);line-height:1.2;color:#111}
.hd75{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:clamp(70px,8vw,150px) clamp(8px,2.2vw,40px) clamp(24px,2.6vw,46px)}
${C} .hd75 h2{font:300 clamp(44px,5.4vw,104px)/1 Jost,Assistant,sans-serif;letter-spacing:0;text-transform:none;color:#111}
/* the gold: one touch, and the whole wall is made of another */
.au75{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:6px;border-radius:999px;background:#f1efec}.au75 button{all:unset;box-sizing:border-box;position:relative;z-index:1;display:flex;align-items:center;justify-content:center;gap:12px;min-height:56px;padding:0 26px 0 20px;border-radius:999px;font:400 17px/1 Jost,Assistant,sans-serif;color:#111;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent}.au75 button:focus-visible{outline:2px solid #111;outline-offset:2px}
.au75 button i{width:26px;height:26px;border-radius:50%;flex:none;box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}.au75 .mw{background:conic-gradient(from 200deg,#fbfcfd,#bfc4ca,#f7f8f9,#aeb4bb,#fbfcfd)}.au75 .my{background:conic-gradient(from 200deg,#fff0c0,#c4973f,#fbe3a0,#b98a34,#fff0c0)}.au75 .mr{background:conic-gradient(from 200deg,#ffe4d6,#c98a6e,#fad2c0,#bd7c60,#ffe4d6)}
.au75 em{position:absolute;z-index:0;top:6px;bottom:6px;inset-inline-start:6px;width:calc((100% - 12px)/3);border-radius:999px;background:#fff;box-shadow:0 2px 14px rgba(30,20,10,.12);transform:translateX(calc(var(--n,0)*100%));transition:transform .32s cubic-bezier(.3,.8,.3,1)}
.wa75{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));--nm:78px;grid-auto-rows:calc((100vw - var(--sd)*5)/4 + var(--nm) - 26px);gap:var(--sd);grid-auto-flow:dense}.wa75 .b{grid-column:span 2;grid-row:span 2}.wa75 .w{grid-column:span 2}.wa75 .t{grid-row:span 2}
.wa75 a{position:relative;display:block;height:100%;overflow:hidden;border-radius:var(--rr);background:#f5f5f5;isolation:isolate}.wa75 a>i{position:absolute;inset:0 0 var(--nm);overflow:hidden;transition:transform .9s cubic-bezier(.2,.8,.2,1)}.wa75 img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:var(--at,50%) 50%;transform:scale(var(--z,1))}
.wa75 .wn a>i{inset:0}.wa75 span{position:absolute;z-index:2;inset:auto 0 0;height:var(--nm);box-sizing:border-box;display:grid;align-content:center;gap:4px;padding:0 clamp(20px,2vw,34px) 12px;color:#111;background:#f5f5f5}.wa75 b{font-weight:400;font-size:clamp(18px,1.35vw,24px);line-height:1.2}.wa75 small{font-size:16px;line-height:1.35;color:#4c4641}
.wa75 .wn span{color:#fff;height:auto;padding-top:110px;padding-bottom:22px;background:linear-gradient(0deg,rgba(10,6,4,.66),rgba(10,6,4,0))}.wa75 .wn small{color:#f1e9df}
@media(hover:hover) and (pointer:fine){.wa75 a:hover>i{transform:scale(1.04)}.sh75 a:hover img{transform:scale(1.06)}}
.wa75 a:focus-visible,.sh75 a:focus-visible i,.re75 a:focus-visible{outline:2px solid #111;outline-offset:3px}
.al75{text-align:center;padding-top:clamp(30px,3vw,52px)!important}.al75 a{display:inline-flex;align-items:center;justify-content:center;min-height:62px;padding:0 54px;border-radius:999px;background:#0b0b0b;color:#fff!important;font-size:18px;transition:background-color .2s ease,transform .15s ease-out}.al75 a:active{transform:scale(.97)}@media(hover:hover){.al75 a:hover{background:#3a332c}}
/* ---- the reels ---- */
.re75{direction:ltr;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:var(--sd);padding-top:clamp(70px,8vw,150px)!important}.re75 li{min-width:0}.rw75{position:relative;height:clamp(460px,72svh,860px);overflow:hidden;overflow:clip;border-radius:var(--rr);background:#f5f5f5;contain:paint}
.rr74{will-change:transform}.rr74>div{display:grid}.rr74 a{position:relative;display:block;height:calc(max(20vw,250px)*1.28);overflow:hidden;background:#ece8e3;color:#fff!important}.rr74 a.pc{height:calc(max(20vw,250px)*.98);background:#f5f5f5;color:#111!important}.rr74 img{width:100%;height:100%;object-fit:cover}
.rr74 span{position:absolute;inset:0 0 auto;display:grid;gap:3px;padding:26px 24px 70px;background:linear-gradient(rgba(0,0,0,.62),rgba(0,0,0,0));opacity:0;transition:opacity .2s ease}.rr74 b{font-weight:400;font-size:19px;line-height:1.2}.rr74 small{font-size:15px}.rr74 .pc span{background:none}html[dir=rtl] .rr74 span{direction:rtl}
.rn75{display:flex;align-items:center;justify-content:center;gap:14px;min-height:76px;transition:opacity .2s ease}.rn75 i{display:grid;place-items:center}.rn75 svg{display:block;overflow:visible;height:20px;width:34px;fill:none;stroke:currentColor;stroke-width:1.35px;stroke-linecap:round;stroke-linejoin:round}.rn75 .k{fill:currentColor;stroke:none;height:26px;width:23px}.rn75 .gem{fill:#fff}.rn75 b{font:400 clamp(17px,1.35vw,24px)/1 Jost,sans-serif;letter-spacing:.1em}
@media(hover:hover) and (pointer:fine){.rr74 a:hover span{opacity:1}.rn75:hover{opacity:.55}}.rr74 a:focus-visible span{opacity:1}
/* ---- what stays, as round cards on the white ---- */
html body section#inside#inside,html body section#build#build,html body section#enquire#enquire,html body section#end#end{margin-inline:var(--sd)!important;border-radius:var(--rr);overflow:clip!important;background-color:#000}
html body section#build#build{margin-top:var(--sd)!important}html body section#enquire#enquire{margin-top:0!important;border-radius:var(--rr) var(--rr) 0 0;padding-top:90px!important}html body section#end#end{border-radius:0 0 var(--rr) var(--rr);margin-bottom:var(--sd)!important}
html body section#noir42#noir42{background:#fff!important;padding-block:clamp(40px,5vw,90px)!important}html body #noir42#noir42 .n42c{border-radius:var(--rr)!important;height:min(78svh,860px)}
html[lang=ar] body #enquire#enquire .fine :is(bdi,span){direction:rtl}html[lang=ar] body #enquire#enquire h2 .clpc:is([data-c=Inquire])::before,html[lang=ar] body #enquire#enquire h2 .clpc:is([data-c=Inquire])::after{content:"استفسار"!important}
#dk74{display:none}
@media(max-width:760px){html{--hh:60px;--sd:10px;--rr:30px}.up75{--b:76px}
html body .up75 .us74 .h74{--e:70px;--fb:30px}.up75 .j74{gap:0;width:100%}.up75 .j74 a{max-width:none;min-height:var(--b);padding-inline:0;gap:5px}.up75 .j74 i{bottom:6px}.up75 .j74 b{font-size:10.5px}
html body .ut74 h1{font-size:20vw;max-width:86vw;text-wrap:balance}html body .ut74 p{font-size:21px;font-weight:400}#mq75{left:auto;right:14px;bottom:auto;top:14px;width:38px;height:38px}
.sh75{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-inline:calc(var(--sd)*-1)!important;padding-inline:var(--sd)!important;scroll-padding:0 var(--sd);overscroll-behavior-x:contain}.sh75::-webkit-scrollbar{display:none}.sh75 li{flex:0 0 43vw;scroll-snap-align:start}html body .sh75 span{font-size:19px;padding-top:13px}
.hd75{display:grid;grid-template-columns:100%;justify-content:stretch;gap:20px;padding:64px 0 18px;text-align:center}.au75{width:100%}.au75 button{flex-direction:column;gap:7px;min-height:72px;padding:0 4px;font-size:15px}.au75 button i{width:24px;height:24px}.au75{border-radius:28px}.au75 button,.au75 em{border-radius:23px}
.wa75{grid-template-columns:repeat(2,minmax(0,1fr));--nm:54px;grid-auto-rows:calc((100vw - var(--sd)*3)/2 + 34px)}.wa75 span{padding:0 18px 10px}.wa75 .wn span{padding-bottom:16px}.wa75 li:not(.b,.w) small{display:none}.wa75 :is(.b,.w){--nm:72px}.wa75 b{font-size:17px}.wa75 small{font-size:15px}
.al75 a{width:100%;box-sizing:border-box}
.re75{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-inline:calc(var(--sd)*-1)!important;padding-inline:var(--sd)!important;scroll-padding:0 var(--sd);overscroll-behavior-x:contain;padding-top:64px!important}.re75::-webkit-scrollbar{display:none}.re75 li{flex:0 0 68vw;scroll-snap-align:start}.rw75{height:128vw;max-height:78svh}.rr74 a{height:86vw}.rr74 a.pc{height:66vw}.rn75{min-height:64px}
html body section#enquire#enquire{padding-top:20px!important}
html body #enquire#enquire :is(.egrid,.cbody,.cbody>div,.cf,.fields){grid-template-columns:minmax(0,1fr)!important}html[lang=ar] body #enquire#enquire .chan{flex-wrap:wrap!important}html[lang=ar] body #enquire#enquire .chan .k{flex:1 0 100%}html[lang=ar] #dk74#dk74 a{font-size:11.5px;line-height:1.1;text-align:center}
html body #fab#fab#fab{display:none!important}#dk74{position:fixed;z-index:60;inset:auto 10px calc(10px + env(safe-area-inset-bottom,0px));display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-radius:26px;overflow:hidden;background:#0b0b0b;box-shadow:0 12px 34px rgba(0,0,0,.34),0 0 0 1px rgba(255,255,255,.12);transform:translateY(140%);visibility:hidden;transition:transform .35s cubic-bezier(.2,.8,.2,1),visibility 0s .35s}#dk74.on{transform:none;visibility:visible;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
#dk74 a{display:grid;justify-items:center;align-content:center;gap:5px;min-height:62px;color:#fff;text-decoration:none;font:400 13px/1 Jost,Assistant,sans-serif;-webkit-tap-highlight-color:transparent}#dk74 a:active{background:rgba(255,255,255,.12)}#dk74 svg{width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:1.300;stroke-linecap:round;stroke-linejoin:round}
html body section#end#end{padding-bottom:96px!important}}
@media(prefers-reduced-motion:reduce){.uc75 *,.ut74,.au75 em{transition:none!important}.rw75{overflow-y:auto}.rr74>div+div{display:none}}`;

/* who plays, and what comes next. The worlds themselves belong to js74, which answers "play74" and says "end74" */
const JS = `(function(){"use strict";var A=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},S=A(".us74 .h74"),B=A(".up75 .j74 a"),T=document.querySelector(".ut74"),box=document.querySelector(".us74"),ps=document.getElementById("mq75"),at=0,busy=false,held=false,stop=false,seen=true,timer=0,calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function say(k){dispatchEvent(new CustomEvent("play74",{detail:k}))}
function mark(){B.forEach(function(b){b.getAttribute("data-j")===S[at].getAttribute("data-h")?b.setAttribute("aria-current","true"):(b.removeAttribute("aria-current"),b.lastElementChild.style.setProperty("--w",0))})}
function go(n){if(busy||n===at)return;var o=S[at],s=S[n];if(stop)rest(false);busy=true;at=n;T.classList.add("gone");clearTimeout(timer);o.classList.add("out74");s.classList.remove("out74");s.classList.add("in74");s.hidden=false;mark();say(s.getAttribute("data-h"));
var end=function(){o.hidden=true;o.classList.remove("out74");s.classList.remove("in74");s.style.clipPath="";busy=false;arm()};
if(calm||!s.animate)return end();var a=s.animate([{clipPath:"inset(0 0 100% 0)"},{clipPath:"inset(0 0 0 0)"}],{duration:1050,easing:"cubic-bezier(.7,0,.2,1)"});a.onfinish=a.oncancel=end}
function next(){if(!seen||document.hidden)return wait(1500);go((at+1)%S.length)}
function wait(ms){clearTimeout(timer);if(!calm&&!held&&!stop)timer=setTimeout(next,ms)}
function rest(v){stop=v;ps.setAttribute("aria-pressed",String(v));ps.setAttribute("aria-label",ps.getAttribute(v?"data-b":"data-a"));S[at].classList.toggle("out74",v);clearTimeout(timer);if(!v){dispatchEvent(new Event("scroll"));wait(5000)}}
if(ps)ps.addEventListener("click",function(){rest(!stop)});
/* without the drawing the pictures change by themselves */
function arm(){if(document.documentElement.classList.contains("still74"))wait(6000)}
addEventListener("end74",function(e){if(e.detail===S[at].getAttribute("data-h"))wait(3600)});
function ready(s){var i=s&&s.querySelector("img");if(i)i.loading="eager"}
addEventListener("name74",function(){T.classList.add("gone");ready(S[(at+1)%S.length])});
B.forEach(function(b,i){["pointerenter","touchstart","focus"].forEach(function(n){b.addEventListener(n,function(){ready(S[i])},{passive:true})});b.addEventListener("click",function(e){if(e.metaKey||e.ctrlKey)return;e.preventDefault();e.stopImmediatePropagation();var k=b.getAttribute("data-j");for(var j=0;j<S.length;j++)if(S[j].getAttribute("data-h")===k)go(j)})});
if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[e.length-1].intersectionRatio>.35},{threshold:[0,.35,.7]}).observe(box);
var x0=null,y0=0;box.addEventListener("touchstart",function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});box.addEventListener("touchend",function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0,v=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(d)>56&&Math.abs(d)>Math.abs(v)*1.6)go((at+(d<0?1:S.length-1))%S.length)},{passive:true});
setTimeout(arm,800);mark();
var tl=setInterval(function(){var b=B[0].lastElementChild;if(T.classList.contains("gone")||at)return clearInterval(tl);if(parseFloat(b.style.getPropertyValue("--w"))>.36)T.classList.add("gone")},120);
/* the gold: the new pictures are brought first, then the change runs over the wall from the hand outwards */
var wall=document.querySelector(".wa75"),au=document.querySelector(".au75"),L=A("a",wall),HS={w:"",y:"#yellow",r:"#rose"},turn=0;
function set(im,u){im.srcset=u+"-640.webp 640w, "+u+"-900.webp 900w, "+u+"-1254.webp 1254w";im.src=u+"-900.webp"}
function pour(g,ox,oy){if(wall.getAttribute("data-g")===g)return;var me=++turn;wall.setAttribute("data-g",g);A("button",au).forEach(function(b,i){var on=b.getAttribute("data-m")===g;b.setAttribute("aria-pressed",String(on));if(on)au.style.setProperty("--n",getComputedStyle(au).direction==="rtl"?-i:i)});
L.forEach(function(a){a.href=a.getAttribute("data-h")+HS[g];var h=a.firstElementChild,o=h.lastElementChild,n=o.cloneNode();n.loading="eager";n.alt=o.alt;var r=a.getBoundingClientRect(),far=r.bottom<-innerHeight||r.top>innerHeight*2,d=Math.hypot(r.left+r.width/2-ox,r.top+r.height/2-oy);if(far){n.loading="lazy"}set(n,a.getAttribute("data-"+g));
var put=function(){if(me!==turn){return}h.appendChild(n);var end=function(){A("img",h).forEach(function(i){if(i!==h.lastElementChild)i.remove()});h.lastElementChild.alt=o.alt||n.alt};if(far||calm||!n.animate)return end();n.animate([{clipPath:"circle(0% at 50% 50%)"},{clipPath:"circle(75% at 50% 50%)"}],{duration:620,delay:Math.min(700,d*.42),easing:"cubic-bezier(.45,0,.2,1)",fill:"backwards"}).onfinish=end};
if(far)put();else(n.decode?n.decode():Promise.resolve()).then(put,put)})}
if(wall&&au){au.style.setProperty("--n",0);A("button",au).forEach(function(b){b.addEventListener("click",function(){var r=b.getBoundingClientRect();pour(b.getAttribute("data-m"),r.left+r.width/2,r.bottom)});
b.addEventListener("pointerenter",function(){var g=b.getAttribute("data-m");if(b.w)return;b.w=1;L.slice(0,8).forEach(function(a){var i=new Image;i.sizes=a.querySelector("img").sizes;set(i,a.getAttribute("data-"+g))})},{passive:true})})}
/* the reels: one long movement each, handed to the compositor; the page's own scrolling hurries them, a hand stops them */
(function(){if(calm||!Element.prototype.animate)return;var R=A(".re75 li").map(function(li,i){var r=li.querySelector(".rr74"),a=r.animate([{transform:"translate3d(0,0,0)"},{transform:"translate3d(0,-50%,0)"}],{duration:[80e3,94e3,74e3,100e3,86e3][i],iterations:Infinity,direction:i%2?"reverse":"normal"});a.pause();a.currentTime=[3e3,40e3,14e3,66e3,31e3][i];return{li:li,w:li.firstElementChild,r:r,a:a,on:false,held:false,v:1}}),raf=0,last=0,sy=scrollY,push=0;
function kick(){if(!raf){last=0;raf=requestAnimationFrame(tick)}}
function tick(n){raf=0;var dt=last?Math.min(60,n-last):16,more=false;last=n;var d=Math.abs(scrollY-sy);sy=scrollY;push+=(Math.min(5,d/dt*2.2)-push)*(1-Math.exp(-dt/220));R.forEach(function(z){if(!z.on)return;var to=z.held?0:1+push,v=z.v+(to-z.v)*(1-Math.exp(-dt/180));if(Math.abs(to-v)<.02)v=to;else more=true;if(v!==z.v||z.set!==v){z.v=z.set=v;z.a.playbackRate=v}});if(push>.03)more=true;else push=0;if(more)raf=requestAnimationFrame(tick)}
var io=new IntersectionObserver(function(e){e.forEach(function(x){R.forEach(function(z){if(z.w!==x.target)return;z.on=x.isIntersecting;z.on?z.a.play():z.a.pause()})});sy=scrollY;kick()},{rootMargin:"10% 0px"});
R.forEach(function(z){io.observe(z.w);z.w.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse"){z.held=true;kick()}});z.w.addEventListener("pointerleave",function(){z.held=false;kick()});z.w.addEventListener("touchstart",function(){z.held=true;kick()},{passive:true});["touchend","touchcancel"].forEach(function(t){z.w.addEventListener(t,function(){z.held=false;kick()},{passive:true})});
z.w.addEventListener("focusin",function(e){var a=e.target;if(!a.matches(":focus-visible"))return;z.held=true;var h=z.r.offsetHeight/2,f=Math.min(1,a.offsetTop/h),t=z.a.effect.getTiming();z.w.scrollTop=0;z.a.currentTime=(t.direction==="reverse"?1-f:f)*t.duration;kick()});z.w.addEventListener("focusout",function(){z.held=false;kick()})});
addEventListener("scroll",function(){if(R.some(function(z){return z.on}))kick();else sy=scrollY},{passive:true})})();
/* the dock comes when the opening has been left, and steps aside while someone writes */
var d=document.getElementById("dk74"),h=document.getElementById("hero"),f=document.getElementById("concierge"),upw=true,form=false;if(!d||!h)return;
function show(){d.classList.toggle("on",!upw&&!form)}function look(){var u=scrollY<h.offsetHeight*.7;if(u!==upw){upw=u;show()}}addEventListener("scroll",look,{passive:true});look();if(f){f.addEventListener("focusin",function(){form=true;show()});f.addEventListener("focusout",function(){form=false;show()})}
d.addEventListener("click",function(e){var a=e.target.closest("a"),k=a&&a.getAttribute("href");if(!k||k.charAt(0)!=="#")return;var t=document.getElementById(k.slice(1));if(!t)return;e.preventDefault();scrollTo({top:k==="#hero"?0:Math.max(0,t.getBoundingClientRect().top+scrollY-70),behavior:calm?"auto":"smooth"})})})();`;
