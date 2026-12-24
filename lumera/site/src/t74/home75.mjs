/* the home page of test75. White, quiet, classic: she stands before a white plaster wall in the sun with the house's knot on it as a shadow,
   and the page waits for a film of a piece in her place. Below, the pieces as in the collection itself: photograph, name, price, in the gold
   one chooses, in one row that slides. Then the five collections in one frame: one slides from one to the next and the one in front of the
   reader comes alive. After what one can shop for, the panther, for whom the header steps aside; then the pieces on a white turntable that the
   scroll turns, one after the other to the front; then the box that opens, the studio, the gallery, and the form and the foot, which run to the
   edges. The words come from the finished pages */
import { CSS_PAGES } from "./css74.mjs";
import { JS_F74 } from "./js74.mjs";
const need = (m, what) => { if (!m) throw new Error("home75: " + what); return m; };
const W = { en: { pcs: "The pieces", gold: "Gold", w: "White gold", y: "Yellow gold", r: "Rose gold" }, he: { pcs: "התכשיטים", gold: "זהב", w: "זהב לבן", y: "זהב צהוב", r: "זהב ורוד" }, ar: { pcs: "المجوهرات", gold: "الذهب", w: "ذهب أبيض", y: "ذهب أصفر", r: "ذهب وردي" } };
const HASH = { w: "", y: "#yellow", r: "#rose" };
/* the row of pieces: the piece and the view that shows it best */
const ROW = [["vow", "34"], ["icon", "34"], ["tear", "front"], ["dneck", "front"], ["cadence", "side"], ["eclipse", "34"], ["sillage", "34"], ["tbangle", "34"], ["aura", "pair"], ["lear", "front"]];
/* the turntable: piece, width against the others */
const TURN = [["vow", .8], ["cadence", 1.3], ["icon", .7], ["tbangle", 1.3], ["tear", .8], ["eclipse", .98]];

export function home75(x, list, { COLS, src }) {
  const ar = /<html[^>]*lang="ar"/.test(x), T = W[need(x.match(/<html[^>]*?\blang="(\w\w)/), "lang")[1]] || W.en, O = COLS.map(c => c[0]), NM = Object.fromEntries(COLS);
  const root = u => u.replace(/^(?:\.\.\/)+/, ""), up = s => s.replace(/(href|src|srcset|data-b)="(?:\.\.\/)+/g, '$1="'), plain = s => s.replace(/<[^>]+>/g, "").trim();
  const hero = need(x.match(/<section id="hero"[\s\S]*?<\/section>/), "hero")[0], col = need(x.match(/<section id="collection"[\s\S]*?<\/section>/), "collection")[0], pan = need(x.match(/<section id="pan54"[\s\S]*?<\/section>/), "panther")[0];
  const card = id => { const c = need(list.match(new RegExp(`<li class="c" data-id="${id}"[\\s\\S]*?</li>`)), "piece " + id)[0], a = need(c.match(/<h2 class="nm"><a href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/), "name " + id); return { href: root(a[1]).split("#")[0], name: a[2], kind: need(c.match(/<p class="ds"[^>]*>([\s\S]*?)<\/p>/), "kind")[1], price: need(c.match(/<p class="pr"[^>]*>([\s\S]*?)<\/p>/), "price")[1] }; };
  const pic = (u, sz, st = "", alt = "") => `<img src="${u}-900.webp" srcset="${u}-640.webp 640w, ${u}-900.webp 900w, ${u}-1254.webp 1254w" sizes="${sz}" width="1254" height="1254"${st ? ` style="${st}"` : ""} alt="${alt}" loading="lazy" decoding="async">`;

  /* the opening */
  const bar = up(need(list.match(/<nav class="j74"[\s\S]*?<\/nav>/), "bar")[0]).replace('data-j="icon"', 'data-j="icon" aria-current="true"'), sym = k => need(bar.match(new RegExp(`data-j="${k}"[^>]*><span[^>]*>\\s*(<svg[\\s\\S]*?</svg>)`)), "symbol " + k)[1];
  const link = {}, stages = COLS.map(([k], i) => { const li = need(list.match(new RegExp(`<li class="oth f74" data-k="${k}">[\\s\\S]*?</li>`)), "stage " + k)[0];
    const f = need(li.match(/<div class="fr74"[\s\S]*?<\/canvas><\/div>/), "film " + k)[0], w = up(need(li.match(/<div class="ft74">[\s\S]*?<\/a><\/div>/), "words " + k)[0]); link[k] = need(w.match(/<a [^>]*href="([^"]*)"/), "link " + k)[1];
    const at = (m, s) => `p74/${k}-${m}${s}.webp`;
    return `<li data-k="${k}" dir="ltr"><div class="in75"><picture><source media="(max-width:760px),(max-width:1100px) and (orientation:portrait)" srcset="${at("m", "")}" width="1080" height="1300"><img src="${at("d", "")}" width="2400" height="1180" alt="" loading="lazy" decoding="async"></picture><div data-h="${k}" class="h74" hidden>${up(f)}${w.replace(/ id="art-\w+"/, "")}</div></div><a class="cl75" href="${link[k]}" aria-label="${NM[k]}" dir="ltr"></a><b class="cn75" dir="ltr" aria-hidden="true">${sym(k)}<span>${NM[k]}</span></b></li>`; }).join("");
  const h1 = need(hero.match(/<h1 class="h sp[^"]*"([^>]*)>([\s\S]*?)<\/h1>/), "h1");
  const q = need(list.match(/<button class="q74"[^>]*data-a="([^"]*)" data-b="([^"]*)"/), "pause");
  const her = card("dneck");
  /* the old film's parts stay, unseen and unloaded, because the page's scripts look for them */
  const inner = hero.slice(hero.indexOf(">") + 1, hero.lastIndexOf("</section>")).replace(/<h1[\s\S]*?<\/h1>/, "").replace(/\s(?:src|srcset|data-src[\w-]*|poster)="[^"]*"/g, "").replace(/<script[\s\S]*?<\/script>/g, "").replace('id="herovid"', 'id="herovid" data-src="p74/w/blank.mp4" data-src-m="p74/w/blank.mp4" data-src-m-lite="p74/w/blank.mp4" data-src-4k="p74/w/blank.mp4"').replace(" autoplay", "");
  const pz = c => `<button type="button" class="pz75 ${c}" aria-pressed="false" aria-label="${q[1]}" data-a="${q[1]}" data-b="${q[2]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p1" d="M9 6.500v11M15 6.500v11"/><path class="p2" d="M9 6.200v11.600l9-5.800z"/></svg></button>`;
  const co = need(x.match(/<button type="button" class="n69t"[^>]*?(data-en="[^"]*" data-he="[^"]*")[^>]*>([^<]*)/), "collections");
  const top = hero.slice(0, hero.indexOf(">") + 1) + `<div class="hi75"><h1${h1[1]}>${h1[2]}</h1><picture><source media="(max-width:760px)" srcset="p74/f/live-m-720.webp 720w, p74/f/live-m.webp 1080w" sizes="100vw" width="1080" height="2160"><img src="p74/f/live-d.webp" srcset="p74/f/live-d-1440.webp 1440w, p74/f/live-d.webp 2560w" sizes="100vw" width="2560" height="1440" alt="${plain(her.name)}" fetchpriority="high" decoding="async"></picture><div class="ht75"><a class="ln75" href="${her.href}#yellow"><span>${her.name}</span></a><a class="ln75 b" href="#worn75"><span ${co[1]}>${co[2]}</span></a></div></div><div hidden>${inner}</div></section>`;

  /* what one can shop for */
  const cats = [...col.matchAll(/<a class="c16it" href="([^"]*)"><span class="c73iw">(<svg[\s\S]*?<\/svg>)[\s\S]*?<span class="c16w"([^>]*)>([\s\S]*?)<\/span>/g)]; if (cats.length !== 5) throw new Error("home75: categories " + cats.length);
  const all = need(col.match(/<a class="c15all" href="([^"]*)"><span([^>]*)>([\s\S]*?)<\/span>/), "all");
  const shop = `<ul class="sh75">${cats.map(c => `<li><a href="${c[1]}">${c[2]}<span${c[3]}>${c[4]}</span></a></li>`).join("")}</ul>`;

  /* the wall */
  const set = (id, v, g) => `${src(id, g, v)}`, im = (id, v, cl) => { const u = set(id, v, "y"); return `<img${cl} src="${u}-640.webp" srcset="${u}-640.webp 640w, ${u}-900.webp 900w, ${u}-1254.webp 1254w" sizes="(min-width:761px) 24vw, 66vw" width="1254" height="1254" alt="" loading="lazy" decoding="async">`; };
  const item = ([id, v]) => { const c = card(id); return `<li><a href="${c.href}#yellow" data-h="${c.href}" ${["w", "y", "r"].map(g => `data-${g}="${set(id, v, g)}" data-n${g}="${set(id, "worn", g)}"`).join(" ")}><i>${im(id, v, "")}</i><u aria-hidden="true">${im(id, "worn", "")}</u><b>${c.name}</b><small>${c.kind}</small><em>${c.price}</em></a></li>`; };
  const go = d => `<button type="button" class="go75 ${d}" tabindex="-1" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>`;
  const gold = `<div class="au75" role="group" aria-label="${T.gold}">${["y", "w", "r"].map(g => `<button type="button" data-m="${g}" aria-pressed="${g === "y"}"><i class="m${g}"></i><span>${T[g]}</span></button>`).join("")}<em aria-hidden="true"></em></div>`;
  const spin = ([id, w]) => { const c = card(id), p = cl => `<img${cl} src="p74/r/${id}-480.webp" srcset="p74/r/${id}-480.webp 480w, p74/r/${id}-1080.webp 1080w" sizes="(min-width:761px) ${Math.round(w * 26)}vw, ${Math.round(w * 56)}vw" alt="" loading="lazy" decoding="async">`; return `<li style="--w:${w}"><a href="${c.href}#yellow" aria-label="${plain(c.name)}">${p("")}${p(' class="rf"')}</a></li>`; };
  const wall = `<div class="hd75"><h2>${T.pcs}</h2>${gold}<a class="al75" href="${all[1]}"><span${all[2]}>${all[3]}</span></a></div><div class="wa75 sl75" data-g="y"><ul>${ROW.map(item).join("")}</ul>${go("pv")}${go("nx")}</div>`;

  const mid = col.slice(0, col.indexOf(">") + 1).replace(/class="[^"]*"/, 'class="uc75"').replace(/aria-labelledby="[^"]*"/, `aria-label="${need(col.match(/<span class="c73d"[^>]*>([\s\S]*?)<\/span>/), "heading")[1]}"`) + `${wall}</section><section id="worn75" class="uc75" aria-label="${plain(co[2])}"><h2 class="ch75"><span${co[1] ? " " + co[1] : ""}>${co[2]}</span></h2><div class="st75 rg" id="film75"><ul class="cs75" tabindex="-1">${stages}</ul>${go("pv")}${go("nx")}${pz("w75")}</div><div class="cb75">${bar}</div></section><section id="shop75" class="uc75" aria-label="${T.pcs}">${shop}</section>${pan}<section id="spin75" class="uc75" aria-label="${T.pcs}"><div class="sp75"><ul>${TURN.map(spin).join("")}</ul><div class="lb75">${TURN.map(([id], i) => { const c = card(id); return `<div${i ? "" : ' class="on"'}><b>${c.name}</b><small>${c.kind}</small></div>`; }).join("")}</div>${go("pv")}${go("nx")}</div></section>`;
  x = x.replace(pan, "").replace(hero, () => top).replace(col, () => mid).replace(/<link rel="preload" as="image"[^>]*lumiere[^>]*>/g, "");
  /* on a phone everything is one thumb away */
  const navl = need(bar.match(/<nav class="j74"([^>]*)>/), "bar label")[1], fab = need(x.match(/<a id="fab"([^>]*)>([^<]*)/), "fab"), bl = need(x.match(/<a href="#build"([^>]*)>([^<]*)<\/a>/), "design"), T_ = (m, s) => `<svg viewBox="0 0 28 28" aria-hidden="true" focusable="false">${s}</svg><span${m[1].replace(/ (?:class|href|id)="[^"]*"/g, "")}>${m[2]}</span>`;
  const dock = `<nav id="dk74" aria-label="${need(navl.match(/aria-label="([^"]*)"/), "dock")[1]}"><a href="#hero">${T_([0, " " + co[1], co[2]], '<path d="M5 9.500 14 5l9 4.500-9 4.500zM5 14l9 4.500 9-4.500M5 18.500 14 23l9-4.500"/>')}</a><a href="${all[1]}">${T_([0, all[2], all[3]], '<circle cx="14" cy="17.500" r="6.500"/><path d="m10.500 7 1.700-2.500h3.600L17.500 7 14 11z"/>')}</a><a href="#build">${T_([0, bl[1], bl[2]], '<circle cx="14" cy="14" r="8.500" stroke-dasharray="3.200 2.140"/><circle cx="14" cy="14" r="4.800"/>')}</a><a href="#concierge">${T_([0, fab[1], fab[2]], '<path d="M5 7.500h18v11.500H13l-4.500 4v-4H5z"/>')}</a></nav>`;
  const a = CSS_PAGES.indexOf("/* one order in every language"), b = CSS_PAGES.indexOf("/* hovers: the worn picture"); if (a < 0 || b < a) throw new Error("home75: css");
  const css = CSS_PAGES.slice(a, b).replace(/^@supports not \(-webkit-touch-callout[^\n]*\n/m, "").replace(/^html body\.rgp[^\n]*\n/gm, "");
  return x.replace(/<\/head>/, () => `<style id="ucss75">${css}${CSS}</style></head>`).replace(/<\/body>/, () => `${dock}<script id="ujs75">${JS}</script><script id="js74">${JS_F74}</script></body>`);
}

const U = "html body section#hero#hero#hero", C = "html body section:is(#collection,#worn75,#shop75,#spin75).uc75";
const CSS = `
html:root:root:root,html:root:root:root body,html:root:root:root body main.sm{background:#fff!important}html{--hh:76px;--sd:14px;--rr:clamp(34px,3.1vw,56px)}
html body header.sh#header#header#header#header{background:#050505!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@media(min-width:1000px){html body #header#header#header :is(#topnav>a,#topnav .n69t,#topnav>*>a,.hbook){font-size:15px!important}html[lang=en] body #header#header#header :is(#topnav>a,#topnav .n69t,#topnav>*>a,.hbook){font-size:13px!important;letter-spacing:.12em!important}}
/* ---- the opening ---- */
${U}{height:auto!important;min-height:0!important;max-height:none!important;padding:0!important;margin:0;background:#fff;overflow:visible}${U}:before,${U}:after{content:none!important}
${U}{padding-top:var(--hh)!important}
/* she, before a white wall */
.hi75{--h:calc(100svh - var(--hh));position:relative;height:var(--h);min-height:480px;overflow:hidden;overflow:clip;background:#e9e6e1;color:#14100b;isolation:isolate}
html body .hi75 h1{position:absolute!important;width:1px;height:1px;margin:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
html body .hi75 picture img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:100% 28%;display:block;max-width:none}
.ht75{position:absolute;z-index:2;left:21.9%;bottom:clamp(20px,5svh,60px);transform:translateX(-50%);display:flex;gap:12px}
/* the buttons of this page: a slim capsule of glass, and light that runs over it */
.ln75,.al75{position:relative;overflow:hidden;overflow:clip;display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:0 32px;border-radius:999px;box-sizing:border-box;font:400 17px/1 Jost,Assistant,sans-serif;white-space:nowrap;text-decoration:none!important;transition:background-color .2s ease,color .2s ease,transform .15s ease-out;-webkit-tap-highlight-color:transparent}
.ln75{background:#0d0b09;color:#fff!important;box-shadow:0 10px 30px -10px rgba(30,20,10,.5),inset 0 0 0 1px rgba(255,255,255,.16)}.ln75.b,html body section#collection .al75.al75{background:rgba(255,255,255,.62);color:#14100b!important;-webkit-backdrop-filter:blur(14px) saturate(1.3);backdrop-filter:blur(14px) saturate(1.3);box-shadow:0 10px 30px -14px rgba(30,20,10,.4),inset 0 0 0 1px rgba(20,14,8,.16),inset 0 1px 0 #fff}
:is(.ln75,.al75):before{content:"";position:absolute;inset:0 auto 0 -50%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,244,214,.5),transparent);transform:translateX(0)}:is(.ln75,.al75) span{position:relative}:is(.ln75,.al75):active{transform:scale(.97)}:is(.ln75,.al75):focus-visible{outline:2px solid #14100b;outline-offset:3px}
@media(hover:hover){.ln75:hover{background:#33291d}.ln75.b:hover,html body section#collection .al75.al75:hover{background:#fff}:is(.ln75,.al75):hover:before{transform:translateX(480%);transition:transform .7s cubic-bezier(.3,.6,.3,1)}}
.pz75{all:unset;box-sizing:border-box;position:absolute;z-index:6;right:18px;bottom:18px;width:44px;height:44px;display:grid;place-items:center;border-radius:50%;background:rgba(255,255,255,.5);color:#14100b;cursor:pointer;-webkit-tap-highlight-color:transparent}.pz75 svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.700;stroke-linecap:round;stroke-linejoin:round}.pz75 .p2,.pz75[aria-pressed=true] .p1{display:none}.pz75[aria-pressed=true] .p2{display:block}.pz75:focus-visible{outline:2px solid #14100b;outline-offset:2px}.pz75.w75{background:rgba(8,7,11,.36);color:#fff}.pz75.w75:focus-visible{outline-color:#fff}
@media(prefers-reduced-motion:reduce){.pz75{display:none}}
@media(min-width:761px) and (max-aspect-ratio:1/1){.hi75{--h:min(calc(100svh - var(--hh)),92vw)}}
@media(max-width:760px){html body .hi75 picture img{object-position:50% 45%}.ht75{left:14px;right:14px;bottom:18px;transform:none;gap:8px}.ht75 .ln75{flex:1 1 auto;padding:0 14px;min-height:52px}}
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
html body section#collection#collection.uc75.uc75{padding:clamp(56px,6vw,110px) 0 clamp(30px,3vw,60px)!important;background:#fff}
/* the pieces, as in the collection itself: photograph, name, price; under the pointer the piece is worn */
.hd75{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:24px;padding:0 var(--gt) clamp(26px,2.6vw,48px)}.hd75 .al75{justify-self:end}html{--gt:clamp(28px,4vw,90px)}
.sl75{position:relative}.wa75 ul{display:flex;gap:clamp(10px,1vw,20px);overflow-x:auto;overflow-y:hidden;scrollbar-width:none;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scroll-padding:0 var(--gt);padding:0 var(--gt)!important}.wa75 ul::-webkit-scrollbar,.cs75::-webkit-scrollbar{display:none}
.wa75 li{flex:0 0 calc((100vw - var(--gt)*2 - clamp(10px,1vw,20px)*3)/4);scroll-snap-align:start}.wa75 li a{position:relative;display:grid;justify-items:start;gap:5px;-webkit-tap-highlight-color:transparent}
.wa75 li :is(i,u){display:block;width:100%;aspect-ratio:1/1.16;background:#f5f5f5;overflow:hidden;overflow:clip;border-radius:clamp(16px,1.3vw,24px);position:relative}.wa75 li :is(i,u) img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.wa75 li i{margin-bottom:14px}.wa75 li i img{object-fit:contain;transition:transform .8s cubic-bezier(.2,.8,.2,1)}
.wa75 li u{position:absolute;inset:0 0 auto;opacity:0;transition:opacity .45s ease}@media(hover:hover) and (pointer:fine){.wa75 a:hover u{opacity:1}}
.wa75 li b{font-weight:400;font-size:clamp(19px,1.45vw,28px);line-height:1.2;color:#17120c}.wa75 li small{font-size:clamp(16px,1.1vw,20px);line-height:1.35;color:#5a5148}.wa75 li em{font-style:normal;font-size:clamp(15px,1vw,18px);color:#8a6a2c;margin-top:3px}
.wa75 a:focus-visible,.sh75 a:focus-visible{outline:2px solid #111;outline-offset:3px}
/* what can be slid says so */
.go75{all:unset;box-sizing:border-box;position:absolute;z-index:7;top:50%;margin-top:-28px;width:56px;height:56px;display:grid;place-items:center;border-radius:50%;background:rgba(255,255,255,.72);-webkit-backdrop-filter:blur(14px) saturate(1.3);backdrop-filter:blur(14px) saturate(1.3);color:#111;box-shadow:0 8px 26px -8px rgba(20,12,6,.4),inset 0 0 0 1px rgba(255,255,255,.6);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:opacity .2s ease,background-color .2s ease,transform .15s ease-out}.go75:active{transform:scale(.95)}@media(hover:hover){.go75:hover{background:#fff}}.go75 svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.600;stroke-linecap:round;stroke-linejoin:round}
.go75.nx{right:calc(var(--gt) - 28px)}.go75.pv{left:calc(var(--gt) - 28px)}.go75.pv svg{transform:scaleX(-1)}html[dir=rtl] .go75.nx{right:auto;left:calc(var(--gt) - 28px)}html[dir=rtl] .go75.pv{left:auto;right:calc(var(--gt) - 28px)}html[dir=rtl] .go75.nx svg{transform:scaleX(-1)}html[dir=rtl] .go75.pv svg{transform:none}.wa75 .go75{top:38%}.sl75.beg .pv,.sl75.end .nx{opacity:0;pointer-events:none}
/* ---- the five collections: one frame. One slides, and the one in front comes alive ---- */
#worn75.uc75.uc75.uc75.uc75{padding:clamp(40px,4vw,80px) 0 0!important;background:#fff}
${C}.uc75 .ch75{text-align:center;font:300 clamp(36px,3.4vw,66px)/1 Jost,Assistant,sans-serif;letter-spacing:0;text-transform:none;color:#17120c;padding-bottom:clamp(24px,2.4vw,44px)}
.st75{position:relative;height:calc(100svh - var(--hh) - 104px);min-height:420px;overflow:hidden;overflow:clip;background:#050404;color:#fff;clip-path:inset(0 var(--sd) round var(--rr))}
.cs75{display:flex;height:100%;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;outline:0}
.cs75>li{position:relative;flex:0 0 100%;height:100%;overflow:hidden;overflow:clip;scroll-snap-align:start;scroll-snap-stop:always}
.in75,.in75>picture{position:absolute;inset:0}.in75>picture img{width:100%;height:100%;object-fit:cover}.cl75{position:absolute;inset:0;z-index:1}.cl75:focus-visible{outline:2px solid #fff;outline-offset:-8px}.on>.in75{z-index:2}
.cs75>li:after{content:"";position:absolute;inset:60% 0 0;z-index:0;background:linear-gradient(0deg,rgba(6,4,3,.5),rgba(6,4,3,0));pointer-events:none}
.cn75{position:absolute;z-index:3;left:0;right:0;bottom:clamp(30px,6svh,64px);display:grid;justify-items:center;gap:14px;font:300 clamp(40px,4vw,84px)/1 Jost,sans-serif;letter-spacing:.1em;color:#fff;pointer-events:none;white-space:nowrap;transition:opacity .4s ease;text-shadow:0 1px 24px rgba(0,0,0,.35)}.cn75 span{padding-inline-start:.1em}.cn75 svg{width:clamp(40px,3vw,60px);height:clamp(40px,3vw,60px);overflow:visible;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round}.cn75 .k{fill:currentColor;stroke:none}.cn75 .gem{fill:#0b0a0f}.cs75>li:has(.on74) .cn75{opacity:0}
html body .cs75 .h74{--rd:0px;--H:calc(100svh - var(--hh) - 104px);position:absolute;z-index:2;inset:0;width:auto;height:auto;margin:0;border-radius:0;corner-shape:round;background:none;touch-action:pan-x pan-y pinch-zoom}html body .cs75 .h74 .fr74{--rd:0px;border-radius:0;corner-shape:round}
/* the five by name; the line under the name is the time its world has been playing */
html body .cb75 .j74{all:unset;display:flex;justify-content:center;gap:clamp(18px,3.4vw,70px);height:104px;align-items:center}html body .cb75 .j74 a{all:unset;position:relative;display:flex;align-items:center;gap:12px;min-height:56px;color:#17120c;opacity:.5;cursor:pointer;transition:opacity .25s ease;-webkit-tap-highlight-color:transparent}.cb75 .j74 a[aria-current]{opacity:1!important}@media(hover:hover){.cb75 .j74 a:hover{opacity:.85!important}}.cb75 .j74 a:focus-visible{outline:2px solid #111!important;outline-offset:4px}
html body .cb75 .j74 a b{font:400 clamp(16px,1.25vw,22px)/1 Jost,sans-serif;letter-spacing:.08em;color:inherit}.cb75 .j74 a svg{width:30px;height:30px;overflow:visible;filter:brightness(0)}.cb75 .j74 a>i{position:absolute;left:0;right:0;bottom:2px;height:1.500px;background:#17120c;transform:scaleX(var(--w,0));transform-origin:0 50%;opacity:1}html[dir=rtl] .cb75 .j74 a>i{transform-origin:100% 50%}.cb75 .j74 a:not([aria-current])>i{transform:scaleX(0)}.cb75 .j74 a>i:before,.cb75 .j74 a>i:after{content:none!important}
/* ---- the turntable: the scroll brings one piece after the other to the front ---- */
#spin75.uc75.uc75.uc75.uc75{padding:0!important;background:#fff;overflow:visible;height:calc(100svh - var(--hh) + 6*30svh)}
.sp75{--B:min(31vw,53svh);position:sticky;top:var(--hh);height:calc(100svh - var(--hh));min-height:440px;overflow:hidden;overflow:clip;background:linear-gradient(#fff,#f3f1ee 58%,#fff 92%);touch-action:pan-y}
.sp75 ul{position:absolute;left:50%;top:69%;perspective:1600px}.sp75 li{position:absolute;left:0;bottom:0;width:calc(var(--B)*var(--w));margin-left:calc(var(--B)*var(--w)/-2)!important;transform-origin:50% 100%;will-change:transform,opacity}.sp75 li a{position:relative;display:block}.sp75 li img{width:100%;height:auto}
.sp75 .rf{position:absolute;left:0;top:calc(100% - 3px);transform:scaleY(-1);opacity:.16;-webkit-mask-image:linear-gradient(0deg,#000,transparent 46%);mask-image:linear-gradient(0deg,#000,transparent 46%)}.sp75 li a:before{content:"";position:absolute;left:6%;right:6%;bottom:-4%;height:9%;border-radius:50%;background:radial-gradient(closest-side,rgba(60,48,32,.34),rgba(60,48,32,0))}
.lb75{position:absolute;z-index:5;left:0;right:0;bottom:clamp(28px,6svh,64px);height:78px;pointer-events:none}.lb75 div{position:absolute;inset:0;display:grid;justify-items:center;align-content:end;gap:8px;opacity:0;transition:opacity .3s ease}.lb75 .on{opacity:1}${C} .lb75 b{font:300 clamp(34px,3.2vw,62px)/1 Jost,Assistant,sans-serif;color:#17120c}${C} .lb75 small{font-size:clamp(17px,1.25vw,23px);line-height:1.3;color:#5a5148}.sp75 li a:focus-visible{outline:2px solid #111;outline-offset:6px}
/* ---- the panther's own moment: the header steps aside ---- */
html body header.sh#header#header#header#header{transition:translate .5s cubic-bezier(.3,.7,.2,1)}html.pan75 body header.sh#header#header#header#header{translate:0 -110%}html.pan75 #dk74.on{transform:translateY(140%)}
/* his back comes out of the dark, not out of a straight edge */
#pan54 .q54pin:after{content:"";position:absolute;z-index:3;inset:0 0 auto;height:calc(var(--hh) + 120px);background:linear-gradient(180deg,#000 calc(var(--hh)*.75),rgba(0,0,0,0));opacity:0;transition:opacity .5s ease;pointer-events:none}html.pan75 #pan54 .q54pin:after{opacity:1}
#shop75.uc75.uc75.uc75{padding-block:clamp(44px,5vw,90px)!important}
/* everything black: a round card as it comes, the whole screen while it is read, a round card as it goes (the script cuts it) */
html body section#pan54#pan54#pan54{margin:0!important;overflow:clip!important;clip-path:inset(0 var(--sd) round var(--rr));background-color:#000}
/* ---- what stays, as round cards on the white ---- */
html body section#inside#inside,html body section#build#build,html body section#enquire#enquire,html body section#end#end{margin-inline:0!important;overflow:clip!important;background-color:#000;clip-path:inset(0 var(--sd) round var(--rr))}
html body section#build#build{margin-top:var(--sd)!important}/* the last one, the form and the foot, is never a card: straight, from edge to edge and down to the end */
html body section#enquire#enquire{margin-top:0!important;padding-top:90px!important;clip-path:none!important}html body section#end#end{margin-bottom:0!important;clip-path:none!important}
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

html{--gt:16px}.st75,html body .cs75 .h74{--H:calc(100svh - var(--hh) - 172px)}.st75{height:var(--H)}.cn75{font-size:46px;bottom:34px}.go75{width:46px;height:46px;margin-top:-23px}.st75 .go75{display:none}.wa75 .go75.pv{display:none}
#spin75.uc75.uc75.uc75.uc75{height:calc(100svh - var(--hh) + 6*20svh)}.sp75{--B:min(66vw,42svh)}.sp75 ul{top:58%}.lb75{bottom:112px}.sp75 .go75{display:none}
html body .cb75 .j74{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0;height:88px;padding:0 6px;box-sizing:border-box}html body .cb75 .j74 a{flex-direction:column;justify-content:center;gap:9px;min-height:70px}html body .cb75 .j74 a b{font-size:12px;letter-spacing:.03em}.cb75 .j74 a svg{width:26px;height:26px}.cb75 .j74 a>i{left:14px;right:14px;bottom:0}
html body .cs75 .ft74.ft74{z-index:2;inset:auto 0 0;width:auto;max-width:none;transform:none;justify-items:center;text-align:center;padding:0 16px 30px}html body .rg .cs75 .ft74>:is(h1,h2){font-size:46px}.pz75.w75{top:12px;right:auto;left:22px;bottom:auto}
.sh75{grid-template-columns:repeat(5,minmax(0,1fr))}.sh75 a{gap:8px;padding:12px 0}.sh75 svg{width:42px}html body .sh75 span{font-size:16px}html[lang=en] body .sh75 span{font-size:14.500px}
.wa75 li{flex-basis:66vw}.wa75 .go75{top:36%}.wa75 .go75.nx{right:10px}html[dir=rtl] .wa75 .go75.nx{left:10px}
.hd75{grid-template-columns:1fr auto;gap:18px 10px;padding-bottom:22px}.hd75 .au75{grid-column:1/-1;grid-row:2;background:#f3f2f0}.al75{min-height:46px;padding:0 20px;font-size:15.500px}.au75 button{min-height:50px;padding:0 4px;gap:7px;font-size:14.500px}.au75 button i{width:18px;height:18px}
html body section#enquire#enquire{padding-top:20px!important}
/* the soft glows of the form made the Safari engine fall now and then on a phone; there it does without them */
html body #enquire#enquire :is(*,*:before,*:after){filter:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
html body #enquire#enquire :is(.egrid,.cbody,.cbody>div,.cf,.fields){grid-template-columns:minmax(0,1fr)!important}html[lang=ar] body #enquire#enquire .chan{flex-wrap:wrap!important}html[lang=ar] body #enquire#enquire .chan .k{flex:1 0 100%}html[lang=ar] #dk74#dk74 a{font-size:11.5px;line-height:1.1;text-align:center}
html body #fab#fab#fab{display:none!important}#dk74{position:fixed;z-index:60;inset:auto 10px calc(10px + env(safe-area-inset-bottom,0px));display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-radius:26px;overflow:hidden;background:#0b0b0b;box-shadow:0 12px 34px rgba(0,0,0,.34),0 0 0 1px rgba(255,255,255,.12);transform:translateY(140%);visibility:hidden;transition:transform .35s cubic-bezier(.2,.8,.2,1),visibility 0s .35s}#dk74.on{transform:none;visibility:visible;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
#dk74 a{display:grid;justify-items:center;align-content:center;gap:5px;min-height:62px;color:#fff;text-decoration:none;font:400 13px/1 Jost,Assistant,sans-serif;-webkit-tap-highlight-color:transparent}#dk74 a:active{background:rgba(255,255,255,.12)}#dk74 svg{width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:1.300;stroke-linecap:round;stroke-linejoin:round}
html body section#end#end{padding-bottom:96px!important}}
@media(prefers-reduced-motion:reduce){.uc75 *,.au75 em{transition:none!important}}`;

/* the row of pieces, the frame of the five collections, the panther's moment. The worlds themselves belong to js74, which answers "play74" */
const JS = `(function(){"use strict";var A=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},Q=function(s){return document.querySelector(s)},calm=matchMedia("(prefers-reduced-motion:reduce)").matches,HH=76,VW=0,VH=0;
function c1(v){return v<0?0:v>1?1:v}function es(t){return t*t*(3-2*t)}
function press(b,v){b.setAttribute("aria-pressed",String(v));b.setAttribute("aria-label",b.getAttribute(v?"data-b":"data-a"))}
var rtl=document.documentElement.dir==="rtl"?-1:1;
/* a row that slides */
A(".sl75").forEach(function(w){var u=w.firstElementChild;function end(){var x=Math.abs(u.scrollLeft);w.classList.toggle("beg",x<12);w.classList.toggle("end",x>u.scrollWidth-u.clientWidth-12)}
A(".go75",w).forEach(function(b){b.addEventListener("click",function(){var l=u.children,st=Math.abs(l[1].offsetLeft-l[0].offsetLeft);u.scrollBy({left:(b.classList.contains("nx")?1:-1)*rtl*st*(innerWidth>760?2:1),behavior:calm?"auto":"smooth"})})});u.addEventListener("scroll",end,{passive:true});addEventListener("resize",end);end()});
/* the frame: what stands in front of the reader plays, the others wait as still pictures */
var st=Q(".st75"),row=Q(".cs75"),C=A(".cs75>li").map(function(l){return{l:l,h:l.querySelector(".h74"),k:l.getAttribute("data-k")}}),B=A(".cb75 .j74 a"),wb=Q(".w75"),at=-1,still=false,tm=0;
function near(){return Math.max(0,Math.min(C.length-1,Math.round(Math.abs(row.scrollLeft)/(row.clientWidth||1))))}
function mark(n){B.forEach(function(b){var on=b.getAttribute("data-j")===C[n].k;on?b.setAttribute("aria-current","true"):b.removeAttribute("aria-current");if(!on)b.lastElementChild.style.setProperty("--w",0)})}
function live(n){if(n===at)return;if(at>-1){C[at].h.hidden=true;C[at].l.classList.remove("on")}at=n;C[n].h.hidden=false;C[n].l.classList.add("on");C[n].h.classList.toggle("out74",still);mark(n);dispatchEvent(new CustomEvent("play74",{detail:C[n].k}))}
function slide(n){n=(n+C.length)%C.length;row.scrollTo({left:rtl*n*row.clientWidth,behavior:calm||Math.abs(n-at)>1?"auto":"smooth"})}
row.addEventListener("scroll",function(){clearTimeout(tm);tm=setTimeout(function(){live(near())},90)},{passive:true});
A(".go75",st).forEach(function(b){b.addEventListener("click",function(){slide(near()+(b.classList.contains("nx")?1:-1))})});
B.forEach(function(b){b.addEventListener("click",function(e){if(e.metaKey||e.ctrlKey)return;e.preventDefault();e.stopImmediatePropagation();C.forEach(function(c,i){if(c.k===b.getAttribute("data-j"))slide(i)})})});
row.addEventListener("keydown",function(e){var d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(d){e.preventDefault();slide(near()+d*rtl)}});
var wd=0;addEventListener("resize",function(){if(row.clientWidth!==wd){wd=row.clientWidth;if(at>-1)row.scrollTo({left:rtl*at*wd,behavior:"auto"})}});wd=row.clientWidth;
if(window.IntersectionObserver)new IntersectionObserver(function(e,o){if(e[e.length-1].isIntersecting){o.disconnect();live(near());setTimeout(function(){A(".in75>picture img").forEach(function(i){i.loading="eager"})},900)}},{rootMargin:"200px 0px"}).observe(st);else live(0);
if(wb)wb.addEventListener("click",function(){still=!still;press(wb,still);if(at>-1){C[at].h.classList.toggle("out74",still);dispatchEvent(new Event("scroll"))}});
/* the panther: the header steps aside until his words are there */
var pan=document.getElementById("pan54");
function night(){if(!pan||calm)return;var r=pan.getBoundingClientRect();document.documentElement.classList.toggle("pan75",r.top<VH*.10&&r.bottom>VH*.75&&!pan.classList.contains("lit"))}
if(pan&&!calm&&window.MutationObserver)new MutationObserver(night).observe(pan,{attributes:true,attributeFilter:["class"]});
/* the turntable: every piece stands on one circle. The scroll turns it, and at each piece it rests a moment */
var sp=Q("#spin75"),sb=Q(".sp75"),I=A(".sp75 li"),LB=A(".lb75>div"),N=I.length,sc=0,sg=0,rs=0,st_=0,sn=-1,sw=0,PI2=Math.PI*2;
function goal(){var r=sp.getBoundingClientRect();if(r.top>VH||r.bottom<0)return false;var p=c1((HH-r.top)/Math.max(1,r.height-sb.offsetHeight)),t=p*(N-1),a=Math.floor(t),f=t-a;sg=a+es(c1((f-.2)/.6));if(r.top>HH)sg-=c1((r.top-HH)/VH)*.55;return true}
function set3(t){var RX=sw,k;for(k=0;k<N;k++){var a=(k-sc)/N*PI2+(calm?0:Math.sin(t/2600)*.035),z=Math.cos(a),x=Math.sin(a),d=(z+1)/2,s=.30+.70*Math.pow(d,1.25),e=I[k];e.style.transform="translate3d("+(x*RX).toFixed(1)+"px,"+((d-1)*VH*.17).toFixed(1)+"px,0) scale("+s.toFixed(4)+") rotateY("+(x*34).toFixed(1)+"deg)";e.style.opacity=c1((d-.07)/.58).toFixed(3);e.style.zIndex=Math.round(d*100)}
var n=((Math.round(sc)%N)+N)%N;if(n!==sn){sn=n;LB.forEach(function(l,i){l.classList.toggle("on",i===n)});I.forEach(function(l,i){l.firstElementChild.tabIndex=i===n?0:-1})}}
function turn_(t){rs=0;if(!goal()){st_=0;return}var dt=Math.min(50,st_?t-st_:16);st_=t;sc+=(sg-sc)*(calm?1:1-Math.exp(-dt/130));set3(t);if(!calm)rs=requestAnimationFrame(turn_)}
function wheel(){if(sp&&!rs)rs=requestAnimationFrame(turn_)}
function bring(n){n=Math.max(0,Math.min(N-1,n));var r=sp.getBoundingClientRect();scrollTo({top:r.top+scrollY-HH+(r.height-sb.offsetHeight)*n/(N-1),behavior:calm?"auto":"smooth"})}
if(sp){sw=parseFloat(getComputedStyle(sb).width)*(innerWidth>760?.35:.54);addEventListener("resize",function(){sw=Math.min(sb.clientWidth*(innerWidth>760?.35:.54),innerHeight*.72)});sw=Math.min(sw,innerHeight*.72);
I.forEach(function(l,i){l.firstElementChild.addEventListener("click",function(e){if(i===sn||e.metaKey||e.ctrlKey)return;e.preventDefault();bring(i)})});A(".go75",sb).forEach(function(b){b.addEventListener("click",function(){var d=b.classList.contains("nx")?1:-1;bring(sn+d<0?N-1:sn+d>=N?0:sn+d)})});
var tx=0,ty=0;sb.addEventListener("touchstart",function(e){tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});sb.addEventListener("touchend",function(e){var q=e.changedTouches[0],dx=q.clientX-tx;if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(q.clientY-ty)*1.400)bring(sn+(dx<0?1:-1))},{passive:true})}
/* everything black opens to the whole screen and is a round card again */
var cut=[["film75"],["pan54"],["inside"],["build"]].map(function(g){return g.map(function(i){return document.getElementById(i)}).filter(Boolean)}).filter(function(g){return g.length}),was=[],raf0=0;
function room(){var w=innerWidth,small=w<=760;if(w===VW&&small&&Math.abs(innerHeight-VH)<130)return;VW=w;VH=innerHeight;HH=small?60:76;was=[]}
function paint(){raf0=0;var small=VW<=760;
cut.forEach(function(q,i){var a=q[0].getBoundingClientRect(),b=q.length>1?q[q.length-1].getBoundingClientRect():a;if(b.bottom<-80||a.top>VH+80)return;var B=Math.min(VH,HH+b.bottom-a.top),k=c1((a.top-HH)/(VH*.62)),o=q.length>1?1-c1((document.documentElement.scrollHeight-VH-scrollY)/240):c1((B-b.bottom)/(B*.62));k=es(Math.max(k,o));
var big=q[0].id==="pan54",X=Math.round(k*(big?(small?40:VW*.16):small?9:q.length>1?14:24)*10)/10,R=Math.round(k*(small?40:72)),key=X+"/"+R;if(was[i]===key)return;was[i]=key;var on=k>.002;
if(q.length===1)q[0].style.clipPath=on?"inset(0 "+X+"px round "+R+"px)":"none";else{q[0].style.clipPath=on?"inset(0 "+X+"px round "+R+"px "+R+"px 0 0)":"none";q[1].style.clipPath=on?"inset(0 "+X+"px round 0 0 "+R+"px "+R+"px)":"none"}})}
function ask(){night();wheel();if(!raf0)raf0=requestAnimationFrame(paint)}
room();paint();night();wheel();addEventListener("scroll",ask,{passive:true});addEventListener("resize",function(){room();ask()});addEventListener("load",function(){VW=0;room();ask()});
/* the gold: the new pictures are brought first, then the change runs over the wall from the hand outwards */
var au=document.querySelector(".au75"),wall=Q(".wa75"),L=A("a[data-y]",wall),HS={w:"",y:"#yellow",r:"#rose"},turn=0;
function set(im,u,a){var s=(a.getAttribute("data-s")||"640 900 1254").split(" ");im.srcset=s.map(function(n){return u+"-"+n+".webp "+n+"w"}).join(", ");im.src=u+"-"+s[1]+".webp"}
function pour(g,ox,oy){if(wall.getAttribute("data-g")===g)return;var me=++turn;wall.setAttribute("data-g",g);A("button",au).forEach(function(b,i){var on=b.getAttribute("data-m")===g;b.setAttribute("aria-pressed",String(on));if(on)au.style.setProperty("--n",getComputedStyle(au).direction==="rtl"?-i:i)});
L.forEach(function(a){a.href=a.getAttribute("data-h")+HS[g];var wn=a.querySelector("u img");if(wn)set(wn,a.getAttribute("data-n"+g),a);var h=a.firstElementChild,o=h.lastElementChild,n=o.cloneNode();n.loading="eager";n.alt=o.alt;var r=a.getBoundingClientRect(),far=r.bottom<-innerHeight||r.top>innerHeight*2,d=Math.hypot(r.left+r.width/2-ox,r.top+r.height/2-oy);if(far){n.loading="lazy"}set(n,a.getAttribute("data-"+g),a);
var put=function(){if(me!==turn){return}h.appendChild(n);var end=function(){A("img",h).forEach(function(i){if(i!==h.lastElementChild)i.remove()});h.lastElementChild.alt=o.alt||n.alt};if(far||calm||!n.animate)return end();n.animate([{clipPath:"circle(0% at 50% 50%)"},{clipPath:"circle(75% at 50% 50%)"}],{duration:620,delay:Math.min(700,d*.42),easing:"cubic-bezier(.45,0,.2,1)",fill:"backwards"}).onfinish=end};
if(far)put();else(n.decode?n.decode():Promise.resolve()).then(put,put)})}
if(wall&&au){au.style.setProperty("--n",0);A("button",au).forEach(function(b){b.addEventListener("click",function(){var r=b.getBoundingClientRect();pour(b.getAttribute("data-m"),r.left+r.width/2,r.bottom)});
b.addEventListener("pointerenter",function(){var g=b.getAttribute("data-m");if(b.w)return;b.w=1;L.slice(0,8).forEach(function(a){var i=new Image;i.sizes=a.querySelector("img").sizes;set(i,a.getAttribute("data-"+g),a)})},{passive:true})})}
/* the dock comes when the opening has been left, and steps aside while someone writes */
var d=document.getElementById("dk74"),h=document.getElementById("hero"),f=document.getElementById("concierge"),upw=true,form=false;if(!d||!h)return;
function show(){d.classList.toggle("on",!upw&&!form)}function look(){var u=scrollY<h.offsetHeight*.7;if(u!==upw){upw=u;show()}}addEventListener("scroll",look,{passive:true});look();if(f){f.addEventListener("focusin",function(){form=true;show()});f.addEventListener("focusout",function(){form=false;show()})}
d.addEventListener("click",function(e){var a=e.target.closest("a"),k=a&&a.getAttribute("href");if(!k||k.charAt(0)!=="#")return;var t=document.getElementById(k.slice(1));if(!t)return;e.preventDefault();scrollTo({top:k==="#hero"?0:Math.max(0,t.getBoundingClientRect().top+scrollY-70),behavior:calm?"auto":"smooth"})})})();`;
