/* The last pass over the finished pages of test73 and guide73 (21 Dec 2026). Everything here is test73's own and is
   applied to the written files, so nothing shared with earlier versions is touched:
   - the language menu and its three addresses (lang73.mjs);
   - the social channels from one configuration (social73.mjs);
   - the Collections menu as smoked glass, and the guide's invitation in it (feat73.mjs);
   - then the Arabic pages are made from the finished English ones (ar73.mjs). */
import { isAbout, about73 } from "./about73.mjs";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { langHead, langCss, LANG_JS } from "./lang73.mjs";
import { social73, CSS_SOCIAL } from "./social73.mjs";
import { goldLinks } from "./gold73.mjs";
import { rename, moves, slugs, duetWa } from "./name73.mjs";
import { feat73, CSS_FEAT, featJs } from "./feat73.mjs";

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const must = (x, re, to, what) => { if (!re.test(x)) throw new Error("test73 final: " + what); return x.replace(re, to); };
const min = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n+/g, "");

/* the way from a page's base to the root of the site */
export const rootOf = (x, file, outDir) => /<base href="/.test(x) ? "" : "../".repeat(path.relative(outDir, path.dirname(file)).split(path.sep).filter(Boolean).length);

/* the three languages of an address, said to search engines by every one of them: the Arabic address is the Hebrew
   one with /ar/ for /he/ */
export const hreflang3 = (x) => x.includes('hreflang="ar"') ? x : x.replace(/(<link rel="alternate" hreflang="he" href="([^"]*)">)/, (m, a, he) => a + `\n<link rel="alternate" hreflang="ar" href="${he.replace("/he/", "/ar/")}">`)
  .replace(/(<meta property="og:locale:alternate" content="[^"]*">)(?![\s\S]*og:locale:alternate)/, (m, a) => a + `\n<meta property="og:locale:alternate" content="ar_AE">`);

/* one Hebrew face for the whole site: the house's Hebrew is Assistant (the inner pages call it "Silavu Hebrew"),
   but parts of the home page asked for Rubik, for Heebo (never loaded, so a system face) or for Jost alone (no Hebrew,
   so a system face). Each of those names is given Assistant for the Hebrew letters only; their Latin is untouched.
   Declared last, so these faces win over any earlier Hebrew face of the same name; a face joining a family that
   already has faces takes that family's own weight range, or the browser keeps to the faces it had. */
const HE_RANGE = "U+0590-05FF,U+200C-2010,U+20AA,U+25CC,U+FB1D-FB4F";
const heFont = (R) => `<style id="he73font">` + ["Rubik", "Heebo", "Jost", "Assistant", "Silavu Hebrew"].map((f) =>
  `@font-face{font-family:'${f}';font-style:normal;font-weight:${f === "Rubik" || f === "Heebo" ? "100 900" : "300 600"};font-display:swap;src:url(${R}fonts/assistant-normal-hebrew-715779.woff2) format('woff2');unicode-range:${HE_RANGE}}`).join("") + `</style>`;

/* one page of the site (not the guide): everything but the Arabic */
/* the builder on a laptop: the bracelet was given the screen less 530px, so a MacBook left it at its least height (the owner, 23 Dec 2026).
   It now takes the room, and the empty space between the choices is closed so the inquiry stays near the fold */
const CSS_STAGE = `@media (min-width:900px) and (max-height:960px){
html body section#build#build#build:not(.play33){padding-top:6px!important;padding-bottom:26px!important}
html body section#build#build#build:not(.play33) .b32l>.b32stage{height:clamp(350px,calc(100svh - 346px),560px)!important;min-height:0!important;max-height:none!important}
html body section#build#build#build:not(.play33) .b32l>.views{margin-top:-60px!important;position:relative;z-index:3}
html body section#build#build#build:not(.play33) .b32r{margin-top:14px!important}
html body section#build#build#build:not(.play33) .b32acc .b32h{min-height:0!important;height:auto!important;padding-block:8px 6px!important}
html body section#build#build#build:not(.play33) .w72row{margin-top:8px!important}
html body section#build#build#build:not(.play33) .b32r{gap:0!important;row-gap:0!important}
html body section#build#build#build:not(.play33) .b32acc{margin-bottom:0!important}
html body section#build#build#build:not(.play33) .b32acc .b32i{padding-bottom:0!important}
html body section#build#build#build:not(.play33) .b32l>.b32hint{top:auto!important;bottom:18px!important;left:calc(50% + 104px)!important;right:auto!important;transform:none!important}}`;
/* the reply choices of the inquiry (the owner, 22 Dec 2026): no call button, two rounded choices, each with a thin mark of its own */
const mark = (d) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='#000' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'>${d}</svg>`)}")`;
const CSS_CHAN = `html body .chan.chan .chip{border-radius:999px!important}
html body .chan.chan .chip:not([hidden]){display:inline-flex!important;align-items:center;justify-content:center;gap:9px}
.chan .chip:before{content:"";flex:none;width:16px;height:16px;background:currentColor;-webkit-mask:var(--mk) center/contain no-repeat;mask:var(--mk) center/contain no-repeat;opacity:.85}
.chan .chip[data-ch=WhatsApp]{--mk:${mark("<path d='M3.5 20.5l1.3-4.4A8.6 8.6 0 1 1 8 19.3z'/><path d='M9 8.2c-.7 3.4 3.4 7.500 6.800 6.800l.6-1.500-2-1.200-1 .9c-1.200-.5-2.200-1.500-2.700-2.700l.9-1-1.200-2z'/>")}}
.chan .chip[data-ch=Email]{--mk:${mark("<rect x='3' y='5.500' width='18' height='13' rx='2'/><path d='M3.500 7l8.500 6.500L20.500 7'/>")}}
/* phones: the question and both choices stay on one line, whatever the language; the marks give way first where the words need the room */
@media(max-width:480px){html body .chan.chan:not([hidden]){display:flex!important;flex-wrap:nowrap!important;align-items:center;gap:7px!important}
html body .chan.chan .k{flex:0 1 auto;min-width:0!important;margin:0!important;margin-inline-end:auto!important;padding:0!important;white-space:nowrap;font-size:13.5px!important;letter-spacing:0!important;text-transform:none!important}
html body .chan.chan .chip:not([hidden]){flex:none;padding-inline:13px!important;gap:6px;font-size:13px!important;letter-spacing:0!important;text-transform:none!important;white-space:nowrap}}
@media(max-width:408px){html:not([lang=he]) body .chan.chan .chip:before{display:none}}
@media(max-width:480px){html[lang=ar] body .chan.chan .chip:before{display:none}}
@media(max-width:350px){html[lang=ar] body .chan.chan .chip[data-ch=Email]{font-size:0!important;gap:0;width:44px}html[lang=ar] body .chan.chan .chip[data-ch=Email]:before{display:block}}
@media(max-width:389px){html body .chan.chan .k{font-size:12.5px!important}html body .chan.chan .chip:not([hidden]){padding-inline:10px!important;font-size:12.5px!important}}`;
/* buttons and links put right (the owner, 23 Dec 2026): the send arrow was two loose pieces, a line and a head, and came apart; it is one
   drawing now. In Hebrew and Arabic "all jewelry" turned its arrow around under the mouse */
const AR = mark("<path d='M1 12h21M16.500 6.500 22 12l-5.500 5.500'/>").replace("1.4", "1.1");
const CSS_FIX = `html[dir=rtl] body #enquire#enquire #cform #csend#csend,html[dir=rtl] body #enquire#enquire #cform #csend#csend:hover{font-size:16px!important;letter-spacing:.04em!important}
html body #enquire#enquire #cform #csend::before{display:none!important}
html body #enquire#enquire #cform #csend#csend::after{content:""!important;display:block!important;position:absolute!important;top:50%!important;bottom:auto!important;left:auto!important;right:30px!important;width:24px!important;height:24px!important;margin:-12px 0 0!important;border:0!important;color:inherit!important;background:currentColor!important;-webkit-mask:${AR} center/contain no-repeat!important;mask:${AR} center/contain no-repeat!important;transform:none!important;translate:none!important;animation:none!important;transition:transform .2s cubic-bezier(.2,.8,.2,1)!important}
html[dir=rtl] body #enquire#enquire #cform #csend#csend::after{left:30px!important;right:auto!important;transform:scaleX(-1)!important}
@media(hover:hover){html body #enquire#enquire #cform #csend#csend:hover::after{transform:translateX(5px)!important}html[dir=rtl] body #enquire#enquire #cform #csend#csend:hover::after{transform:translateX(-5px) scaleX(-1)!important}}
html[dir=rtl] body .c15 .c15all.c15all:hover>i,html[dir=rtl] body .c15 .c15all.c15all:focus-visible>i{transform:translateX(-4px) scaleX(-1)!important}
.mka .btn.solid:before,.mka .btn.solid .x-sheen{display:none!important}`;
const CSS_GFIX = `.g-cta:hover{color:#0d0c0b!important;-webkit-text-stroke:.35px currentColor}.g73-back:hover{text-decoration:none;color:#fff3d6}
@media(hover:hover){.g73-nav>summary,.lg73t.lg73g{transition:border-color .16s ease,color .16s ease}.g73-nav>summary:hover,.lg73t.lg73g:hover{border-color:rgba(255,255,255,.6);color:#fff}}`;
/* the call button leaves the page with its own markup, so no script can bring it back */
const noCall = (x) => x.replace(/\s*<button [^>]*data-ch="Call"[^>]*>[^<]*<\/button>/g, "");
export function sitePage(x, { lang, R, js }) {
  if (/<body[^>]*>\s*<script>location\.replace/.test(x) || !/<header/.test(x)) return x; /* a forwarding page */
  if (isAbout(x)) x = about73(x, { lang, R });
  x = social73(x, lang);
  x = noCall(x);
  x = x.replace(/(\sdata-(?:en|he|ar))=״([^״]*)״(?=[\s>])/g, '$1="$2"'); /* a Hebrew quotation mark in place of the attribute's own: the heading lost all but its first word */
  x = feat73(x, lang === "he");
  x = must(x, /<script>window\.__alt69=[\s\S]*?<\/script>/, () => langHead(lang), "language script");
  x = hreflang3(x);
  x = must(x, /<\/head>/, () => langCss(R) + heFont(R) + `<style id="x73css">${min(CSS_SOCIAL + CSS_FEAT + CSS_STAGE + CSS_CHAN + CSS_FIX)}</style></head>`, "head");
  x = must(x, /<\/body>/, () => featJs() + `<script src="${R}test73/${js}" defer></script></body>`, "body");
  return x;
}
/* one page of the guide: the language menu only */
export function guidePage(x, { lang, R, js }) {
  if (!/class="g-lang"/.test(x)) return x;
  x = must(x, /<meta charset="utf-8">/, (m) => m + "\n" + langHead(lang), "guide head");
  x = hreflang3(x);
  x = must(x, /<\/head>/, () => langCss(R) + `<style>${min(CSS_GFIX)}</style></head>`, "guide head end");
  x = must(x, /<\/body>/, () => `<script src="${R}test73/${js}" defer></script></body>`, "guide body");
  return x;
}

export async function final73({ outDir, root }) {
  const site = path.join(outDir, "test73"), guide = path.join(outDir, "guide73");
  const js = "lang73." + crypto.createHash("sha1").update(LANG_JS).digest("hex").slice(0, 10) + ".js";
  fs.writeFileSync(path.join(site, js), LANG_JS);
  /* the new rings first, so they get everything below */
  { const { rings73 } = await import("./rings73.mjs"); rings73(site); const { gold73 } = await import("./gold73.mjs"); gold73(site); }
  let n = 0, g = 0;
  for (const f of walk(site)) { if (!f.endsWith(".html") || path.basename(f) === "old.html") continue;
    const rel = path.relative(site, f).replace(/\\/g, "/"), x = fs.readFileSync(f, "utf8");
    if (x.includes('id="lg73h"')) continue;
    const y = sitePage(x, { lang: /^he\//.test(rel) ? "he" : "en", R: rootOf(x, f, outDir), js }), z = goldLinks(y); if (z !== x) { fs.writeFileSync(f, z); n++; } }
  for (const f of walk(guide)) { if (!f.endsWith(".html")) continue;
    const rel = path.relative(guide, f).replace(/\\/g, "/"), x = fs.readFileSync(f, "utf8");
    if (x.includes('id="lg73h"')) continue;
    const y = guidePage(x, { lang: /^he\//.test(rel) ? "he" : "en", R: rootOf(x, f, outDir), js }); if (y !== x) { fs.writeFileSync(f, y); g++; } }
  console.log(`test73: language menu, social channels and menu refinements in ${n} pages of test73, the language menu in ${g} of guide73`);
  /* one name for the pieces of the knot, everywhere at once (name73.mjs); then the Arabic is made from the result */
  { const f = path.join(site, "chrome69.css"); fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace(/url\(fonts\//g, "url(../fonts/")); }   /* one font address was missing a level */
  moves(site);
  let k = 0; for (const dir of [site, guide]) for (const f of walk(dir)) { const rel = path.relative(dir, f).replace(/\\/g, "/"); if (/^ar\//.test(rel) || !/\.(?:html|js|css)$/.test(f) || rel === "old.html" || /^lang73\./.test(rel)) continue;
    const x = fs.readFileSync(f, "utf8"); const y = x.includes("location.replace(") && x.length < 1500 ? slugs(x) : duetWa(rename(x, /^he\//.test(rel) || /he\.js$/.test(rel) ? "he" : "en"), rel); if (y !== x) { fs.writeFileSync(f, y); k++; } }
  console.log(`test73: the ICON family under one name in ${k} files`);
  const { ar73 } = await import("./ar73.mjs"); await ar73({ outDir, root, js });
}
