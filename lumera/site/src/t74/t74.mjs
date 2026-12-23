/* /test74/ (23 Dec 2026): test73 with the collections shown as one slider: five films that run forward and back
   (public/p74), chosen by the house's five symbols, and quieter hovers and scroll effects.
   It is made from test73's finished pages, which are only read. Style sheets and scripts that hold no test73 address are
   shared with test73 and not copied (the site is close to the host's size limit). */
import fs from "node:fs";
import path from "node:path";
import { CSS_D74, CSS_PAGES, CSS_HOME } from "./css74.mjs";
import { JS_D74 } from "./js74.mjs";

const A = "test73", B = "test74";
const COLS = [["icon", "ICON"], ["duet", "DUET"], ["tria", "TRIA"], ["sillage", "SILLAGE"], ["eclipse", "ÉCLIPSE"]], FIRST = 1;

/* each collection's own shape, in one line weight. ICON is the house knot itself (#symb), never redrawn */
const pear = '<path pathLength="1" d="M31.4 30.6C26.6 23.2 20.4 19.6 14.2 21.4A9.3 9.3 0 0 0 11.8 38.3C18.4 42.2 26 39 31.4 30.6z"/>';
const line = s => s.replace(/<(path|circle) (?!pathLength)/g, '<$1 pathLength="1" ');
const SYM = {
  duet: `<g transform="rotate(14 32 32) translate(-3.2 -3.2) scale(1.1)">${pear}<g transform="rotate(180 32 31.4)">${pear}</g></g>`,
  tria: line('<circle cx="11.5" cy="32" r="6.4"/><path d="M17.9 32h4.9M41.2 32h4.2"/><path d="M26.3 23.8h11.4l3.5 3.5v9.4l-3.5 3.5H26.3l-3.5-3.5v-9.4zM28 28.3h8v7.4h-8z"/><path d="M60 32c-3.5 4.4-6.2 6.4-9.2 6.4a5.4 6.4 0 0 1 0-12.8c3 0 5.7 2 9.2 6.4z"/>'),
  sillage: line('<path d="M4 22.5C12 32.5 20 35 27.5 31.5 35 27.5 41 23.5 60 27 49.5 28.5 47 32 42 37.5 34 45.5 17 43 4 22.5z"/><path d="M27.5 31.5c2 2.3 3.6 5 4.2 9.8"/><path d="M33.5 38.8c.3-5 4.3-8.7 10-9.3-.6 5.4-4.6 9.2-10 9.3z"/>'),
  eclipse: line('<circle cx="32" cy="32" r="22"/><path d="M36.5 10.6a19 19 0 0 0 .3 42.4"/><circle class="gem" cx="43" cy="43" r="6"/><circle cx="43" cy="43" r="2.5"/>'),
};
const sym = k => k === "icon" ? '<svg class="k" viewBox="0 0 875 1000" aria-hidden="true" focusable="false"><use href="#symb"/></svg>' : `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">${SYM[k]}</svg>`;
const film = (k, p, eager) => `<picture><source media="(max-width:760px)" srcset="${p}${k}-m.jpg" width="810" height="778"><img src="${p}${k}-d.jpg" width="1920" height="512" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture><video data-v="${p}${k}-" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>`;
const HOLD = t => `<button type="button" class="ho74" aria-pressed="false" hidden ${t}><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p" d="M9 6v12M15 6v12"/><path class="q" d="M9 6l9 6-9 6z"/></svg></button>`;

const one = (x, re, to, what) => { if (!re.test(x)) throw new Error("test74: not found: " + what); return x.replace(re, to); };

/* the words each page already has for the five collections, in its own language */
function words(x) { const W = {};
  for (const [k] of COLS) { const m = x.match(new RegExp(`<li class="art">(?:(?!</li>)[\\s\\S])*?<h2 id="art-${k}"[\\s\\S]*?</li>`)); if (!m) throw new Error("test74: words of " + k);
    W[k] = { p: m[0].match(/<p [\s\S]*?<\/p>/)[0], a: m[0].match(/<a [^>]*>/)[0], t: m[0].match(/<a [^>]*>([\s\S]*?)<\/a>/)[1] }; }
  W.nav = x.match(/<nav class="jump"[^>]*?(aria-label="[^"]*" data-he-label="[^"]*")/)[1]; W.hold = x.match(/class="hold"[^>]*?(aria-label="[^"]*" data-he-label="[^"]*")/)[1]; return W; }

const slider = (W, p, H, link = a => a) => `<div class="fi74">${COLS.map(([k], i) => `<div class="s74${i === FIRST ? " on" : ""}">${film(k, p, 0)}</div>`).join("")}${HOLD(W.hold)}</div>
<div class="di74" role="group" ${W.nav}>${COLS.map(([k, n], i) => `<button type="button"${i === FIRST ? ' aria-current="true"' : ""}><span>${sym(k)}</span><b dir="ltr">${n}</b></button>`).join("")}</div>
<div class="tx74">${COLS.map(([k, n], i) => `<div${i === FIRST ? ' class="on"' : ""}><${H} id="art-${k}" dir="ltr">${n}</${H}>${W[k].p}${link(W[k].a)}${W[k].t}</a></div>`).join("")}</div>`;

/* the jewellery page: one slider instead of five wide films, and a small sign before each collection's pieces */
function listing(x) {
  const W = words(x), p = x.match(/srcset="((?:\.\.\/)+)p73\/art\//)[1] + "p74/";
  x = one(x, /<nav class="jump"[\s\S]*?<\/nav>/, "", "jump links");
  for (const [k, n] of COLS) {
    x = one(x, new RegExp(`<li class="art">(?:(?!</li>)[\\s\\S])*?<h2 id="art-${k}"[\\s\\S]*?</li>`), () => `<li class="oth c74"><h2>${W[k].a.replace(/ (?:id|aria-labelledby|data-en|data-he)="[^"]*"/g, "")}${sym(k)}<span dir="ltr">${n}</span></a></h2></li>`, "banner " + k);
    x = one(x, new RegExp(`<div data-h="${k}" class="art" hidden>[\\s\\S]*?</figure></div>`), () => `<div data-h="${k}" class="h74" hidden><div class="s74 on">${film(k, p, 0)}</div><div class="ht74"><h1 dir="ltr">${n}</h1>${W[k].p}</div>${HOLD(W.hold)}</div>`, "header " + k); }
  if (/class="art"/.test(x)) throw new Error("test74: a banner is left");
  return one(x, /<div class="cats g"/, m => `<div class="g" data-h=""><section class="d74" ${W.nav}>${slider(W, p, "h2")}</section></div>\n${m}`, "category row");
}

/* the home: the same slider in the Collections section, in place of the three pictures, and a lighter category row */
function home(x, W) {
  const i = x.indexOf('<section id="collection"'), j = x.indexOf("</section>", i); if (i < 0 || j < 0) throw new Error("test74: Collections section");
  let s = x.slice(i, j); const h2 = s.match(/<h2 class="c14h"[\s\S]*?<\/h2>/), all = s.match(/<a class="c15all"[\s\S]*?<\/a>/), nav = s.match(/<nav class="c16nav"[\s\S]*?<\/nav>/); if (!h2 || !all || !nav) throw new Error("test74: Collections parts");
  const full = h2[0].match(/<span class="c73d"([^>]*)>([\s\S]*?)<\/span>/);
  s = s.slice(0, s.indexOf(">") + 1) + `\n<div class="w74"><h2 class="hh74" id="c14h"${full[1]}>${full[2]}</h2>\n<div class="d74" role="group" ${W.nav}>${slider(W, "p74/", "h3", a => a.replace(/(?:\.\.\/)+/, ""))}</div>\n${nav[0]}\n${all[0]}</div>\n`;
  return x.slice(0, i) + s + x.slice(j);
}

export async function t74({ outDir }) {
  const from = path.join(outDir, A), to = path.join(outDir, B);
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  const move = x => x.split(A + "\\/").join(B + "\\/").replace(/test73\/(?![\w\/.-]+\.(?:css|js)\b)/g, B + "/");
  const js = new Map(), css = x => x.replace(/<\/head>/, () => `<style id="css74">${x.includes('id="rg73js"') ? CSS_D74 + CSS_PAGES : CSS_D74 + CSS_HOME}</style></head>`);
  const run = x => x.replace(/<\/body>/, () => `<script id="js74">${JS_D74}</script></body>`);
  let n = 0, bytes = 0;
  const W = {}; for (const L of ["", "he/", "ar/"]) W[L] = words(fs.readFileSync(path.join(from, L, "jewellery/index.html"), "utf8"));
  for (const f of walk(from)) { const rel = path.relative(from, f).replace(/\\/g, "/"); if (!rel.endsWith(".html") || rel === "old.html") continue;
    let x = fs.readFileSync(f, "utf8");
    if (/^(?:he\/|ar\/)?jewellery\/index\.html$/.test(rel)) x = run(css(listing(x)));
    else if (/^(?:he\/|ar\/)?index\.html$/.test(rel)) x = run(css(home(x, W[rel.replace("index.html", "")])));
    else if (x.includes('id="rg73js"')) x = css(x).replace(/<section class="wn[^"]*"[\s\S]*?<\/section>/, "");
    x = move(x);
    /* scripts that hold test73's own addresses are written again with test74's; the rest stay shared */
    x = x.replace(/test73\/((?:[\w-]+\/)*[\w.-]+\.js)\b/g, (m, r) => { if (!js.has(r)) { const s = path.join(from, r); js.set(r, fs.existsSync(s) && fs.readFileSync(s, "utf8").includes(A) ? 1 : 0); } return js.get(r) ? `${B}/${r}` : m; });
    const d = path.join(to, rel); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, x); n++; bytes += Buffer.byteLength(x); }
  for (const [r, own] of js) if (own) { const d = path.join(to, r), x = move(fs.readFileSync(path.join(from, r), "utf8")); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, x); bytes += Buffer.byteLength(x); }
  console.log(`test74: ${n} pages, ${[...js.values()].filter(Boolean).length} scripts, ${(bytes / 1048576).toFixed(1)} MB`);
}
