/* /test74/ (23 Dec 2026): test73 with a film above each collection on the jewellery page that the reader's own scroll
   performs, forward and back (public/p74), the house's five symbols, and quieter hovers and scroll effects.
   It is made from test73's finished pages, which are only read. Style sheets and scripts that hold no test73 address are
   shared with test73 and not copied (the site is close to the host's size limit). */
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { CSS_PAGES, CSS_HOME } from "./css74.mjs";
import { JS_F74 } from "./js74.mjs";
import { home74 } from "./home74.mjs";
import { home75 } from "./home75.mjs";
import { guide75, toGuide } from "./guide75.mjs";
import { menu75 } from "./menu75.mjs";
import { about75 } from "./about75.mjs";
import { lighten } from "./purge75.mjs";
import { seo75, landings, toLandings, catalog, chapters, hygiene } from "./seo75.mjs";
import { size75 } from "./size75.mjs";

const A = "test73", B = "test74";
const COLS = [["icon", "ICON"], ["duet", "DUET"], ["tria", "TRIA"], ["sillage", "SILLAGE"], ["eclipse", "ÉCLIPSE"]];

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
/* in the bar each symbol is cut to its own outline, so that all five can be given the same weight to the eye: the long ones run wider,
   the round ones stand lower, and one line, of one thickness on the screen, draws them all (css: .j74 svg) */
const BOX = {"duet": "1.68 12.24 60.97 38.24", "tria": "3.70 22.40 57.70 19.20", "sillage": "2.60 21.10 58.80 22.02", "eclipse": "8.60 8.60 46.80 46.80"};
const small = k => k === "icon" ? sym(k) : `<svg viewBox="${BOX[k]}" aria-hidden="true" focusable="false">${SYM[k].replace(/<(path|circle) /g, '<$1 vector-effect="non-scaling-stroke" ').replace(/ pathLength="1"/g, "")}</svg>`;
/* the film's place: a still of its first moment, and the canvas the scroll draws on. The piece's photograph is <k>-p.webp */
const film = (k, p, eager) => `<div class="fr74" data-b="${p}${k}-"><picture><source media="(max-width:760px),(max-width:1100px) and (orientation:portrait)" srcset="${p}${k}-m.webp" width="1080" height="1300"><img src="${p}${k}-d.webp" width="2400" height="1180" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture><canvas aria-hidden="true"></canvas></div>`;

/* the name, letter by letter; for a screen reader and a search engine it stays one word */
const name = (n, h, id) => `<${h}${id} dir="ltr" aria-label="${n}">${[...n].map((c, i) => `<span aria-hidden="true" style="--i:${i}">${c}</span>`).join("")}</${h}>`;
/* for whoever wants the banners only: one button on each stage ends the scroll scenes, and brings them back */
const QUIET = { en: ["Pause effects", "Play effects"], he: ["עצירת אפקטים", "הפעלת אפקטים"], ar: ["إيقاف المؤثرات", "تشغيل المؤثرات"] };
const quiet = x => { const t = QUIET[(x.match(/<html[^>]*?\blang="(\w\w)/) || [])[1]] || QUIET.en; return `<button class="q74" type="button" aria-pressed="false" aria-label="${t[0]}" data-a="${t[0]}" data-b="${t[1]}"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="p1" d="M9 6.5v11M15 6.5v11"/><path class="p2" d="M9 6.2v11.6l9-5.8z"/></svg><span>${t[0]}</span></button>`; };

const one = (x, re, to, what) => { if (!re.test(x)) throw new Error("test74: not found: " + what); return x.replace(re, to); };

/* the words each page already has for the five collections, in its own language */
function words(x) { const W = {};
  for (const [k] of COLS) { const m = x.match(new RegExp(`<li class="art">(?:(?!</li>)[\\s\\S])*?<h2 id="art-${k}"[\\s\\S]*?</li>`)); if (!m) throw new Error("test74: words of " + k);
    W[k] = { p: m[0].match(/<p [\s\S]*?<\/p>/)[0], a: m[0].match(/<a [^>]*>/)[0], t: m[0].match(/<a [^>]*>([\s\S]*?)<\/a>/)[1] }; }
  W.nav = x.match(/<nav class="jump"[^>]*?(aria-label="[^"]*" data-he-label="[^"]*")/)[1]; return W; }

/* the five symbols live in the bar that stays on the screen: they say which collection the reader is in, and lead to each */
const symbols = W => `<nav class="j74" ${W.nav}>${COLS.map(([k, n]) => `${W[k].a.replace(/ (?:id|aria-labelledby|data-en|data-he)="[^"]*"/g, "").replace(">", ` data-j="${k}" aria-label="${n}">`)}<span>${small(k)}</span><b dir="ltr" aria-hidden="true">${n}</b><i></i></a>`).join("")}</nav>`;

/* the jewellery page: above each collection its film, which moves only with the scroll; on the film the collection's symbol,
   name and line; under it the pieces */
function listing(x) {
  const W = words(x), p = x.match(/srcset="((?:\.\.\/)+)p73\/art\//)[1] + "p74/", B_ = quiet(x);
  x = one(x, /<nav class="jump"[\s\S]*?<\/nav>/, "", "jump links");
  COLS.forEach(([k, n], i) => {
    x = one(x, new RegExp(`<li class="art">(?:(?!</li>)[\\s\\S])*?<h2 id="art-${k}"[\\s\\S]*?</li>`), () => `<li class="oth f74" data-k="${k}"><div class="sk74"><div class="st74">${film(k, p, !i)}<div class="ft74">${sym(k)}${name(n, "h2", ` id="art-${k}"`)}${W[k].p}${W[k].a}${W[k].t}</a></div>${B_}</div></div></li>`, "banner " + k);
    x = one(x, new RegExp(`<div data-h="${k}" class="art" hidden>[\\s\\S]*?</figure></div>`), () => `<div data-h="${k}" class="h74" hidden>${film(k, p, 0)}<div class="ft74">${sym(k)}${name(n, "h1", "")}${W[k].p}</div></div>`, "header " + k); });
  if (/class="art"/.test(x)) throw new Error("test74: a banner is left");
  return one(x, /(<div class="fbar g"><div>[\s\S]*?<\/button>)(<div class="be">)/, (m, b, e) => b + symbols(W) + e, "the bar");
}

/* photographs made again for test74 (public/p74/g): the same names as in p73/g, so every place that names one is sent there.
   The page's own scripts build the names as they go; they ask g74() */
const NEW74 = "(?:(?:arc|aura|blush|cadence|duet|icon|icon-plain|moment|muse|promise|sillage|soul|vow|dneck|tneck|lneck|eneck|lear|tear|dear|eear|tria|tbangle|lbangle|dbangle|ebrac|eclipse)-[wyr]-worn|(?:dneck|tneck)-[wyr]-close|eear-[wyr]-(?:front|macro|34|side)|(?:lneck|tria|tbangle)-[wyr]-macro)";
const G74 = `function g74(p,g,v){var u=p+g+"-"+v;return/\\/p73\\/g\\/${NEW74}$/.test(u)?u.replace("/p73/g/","/p74/g/"):u}`;
function photos(x) {
  x = x.replace(new RegExp(`/p73/g/(${NEW74}-(?:640|900|1254)\\.webp)`, "g"), "/p74/g/$1");
  if (!/id="rg73js"/.test(x)) return x;
  let n = 0; const put = (a, b) => { x = x.split(a).join((n += x.split(a).length - 1, b)); };
  put('p+g+"-"+v+"-"+w+".webp "', 'g74(p,g,v)+"-"+w+".webp "'); put('p+g+"-"+v+"-900.webp"', 'g74(p,g,v)+"-900.webp"');
  put('P+g+"-"+v+"-"+w+".webp "', 'g74(P,g,v)+"-"+w+".webp "'); put('P+g+"-"+v+"-900.webp"', 'g74(P,g,v)+"-900.webp"');
  put('p+g+"-"+k[1]+"-"+w+".webp "', 'g74(p,g,k[1])+"-"+w+".webp "'); put('p+g+"-"+k[1]+"-900.webp"', 'g74(p,g,k[1])+"-900.webp"');
  put('P+M.getAttribute("data-g")+"-"+pics[bi].getAttribute("data-v")+"-1254.webp"', 'g74(P,M.getAttribute("data-g"),pics[bi].getAttribute("data-v"))+"-1254.webp"');
  if (n < 2) throw new Error("test74: the photographs' names in the script (" + n + ")");
  return x.replace(/<\/head>/, () => `<script>${G74}</script></head>`);
}

/* the enlarged view and the sharing (public/p74/view75.*), on every page of a piece; the address carries the files' own mark, so no reader is left with an old copy */
const V75 = createHash("md5").update(["css", "js"].map(k => fs.readFileSync(new URL(`../../public/p74/view75.${k}`, import.meta.url))).join("")).digest("hex").slice(0, 8);
const UP = x => x.match(/<main class="rg"[^>]*\bdata-p="((?:\.\.\/)+)/)[1];

/* a shared link (…/s/<piece>-<gold>/): a page of its own for each piece in each gold, so that the message shows that very piece; it leads on
   to the piece in that gold and carries along where it was sent from. Its picture is made by tools/cards.cjs */
const SHARE = { en: ["White gold", "Yellow gold", "Rose gold"], he: ["זהב לבן", "זהב צהוב", "זהב ורוד"], ar: ["ذهب أبيض", "ذهب أصفر", "ذهب وردي"] };
const HOST = "https://jonicoderx.github.io/isracard/";
function shared(x, rel) {
  const m = rel.match(/^((?:he|ar)\/)?jewellery\/([^/]+)\/index\.html$/); if (!m) return [];
  const l = (m[1] || "en").slice(0, 2), got = re => (x.match(re) || [])[1] || "", name = got(/<h1 id="pn"(?:\s[\w-]+="[^"]*")*>([\s\S]*?)<\/h1>/).replace(/<[^>]+>/g, "").trim(), words = got(/<meta property="og:description" content="([^"]*)"/), loc = got(/<meta property="og:locale" content="([^"]*)"/), kinds = /<main class="rg"[^>]*\bdata-s=/.test(x) ? ["", "plain-"] : [""];
  return kinds.flatMap(k => ["white", "yellow", "rose"].map((g, i) => { const id = `${m[2]}-${k}${g}`, desc = k ? words.match(/[^.]+\.?\s*$/)[0].trim() : words, /* the one without diamonds is not described by its diamonds */ img = `${HOST}p74/s/${id}.jpg`, t = `SILAVU ${name.replace(/^SILAVU\s+/, "")}, ${SHARE[l][i]}`, hash = k ? `#plain${g === "white" ? "" : "-" + g}` : g === "white" ? "" : "#" + g, to = `../../jewellery/${m[2]}/`;
    if (!fs.existsSync(new URL(`../../public/p74/s/${id}.jpg`, import.meta.url))) throw new Error("test74: no picture for the shared link " + id);
    return [`${m[1] || ""}s/${id}/index.html`, `<!doctype html><html lang="${l}" dir="${l === "en" ? "ltr" : "rtl"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t}</title><meta name="description" content="${desc}"><meta name="robots" content="noindex,nofollow"><meta property="og:type" content="website"><meta property="og:site_name" content="SILAVU"><meta property="og:locale" content="${loc}"><meta property="og:title" content="${t}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${HOST}${B}/${m[1] || ""}s/${id}/"><meta property="og:image" content="${img}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${t}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${t}"><meta name="twitter:description" content="${desc}"><meta name="twitter:image" content="${img}"><script>location.replace("${to}"+location.search+"${hash}")</script><noscript><meta http-equiv="refresh" content="0;url=${to}${hash}"></noscript><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f6f6f6;font:300 20px Jost,sans-serif}a{color:#111}</style></head><body><a href="${to}${hash}">${t}</a></body></html>`]; }));
}

export async function t74({ outDir }) {
  new Function(JS_F74); /* a script that does not parse stops the build here, not the page there */
  const from = path.join(outDir, A), to = path.join(outDir, B);
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  const move = x => x.split(A + "\\/").join(B + "\\/").replace(/test73\/(?![\w\/.-]+\.(?:css|js)\b)/g, B + "/");
  const js = new Map(), css = (x, c) => x.replace(/<\/head>/, () => `<style id="css74">${c}</style></head>`);
  const run = x => x.replace(/<\/body>/, () => `<script id="js74">${JS_F74}</script></body>`);
  let n = 0, bytes = 0; const hub = new Set(), C = catalog(from), src = (i, g, v) => `${new RegExp(`^${NEW74}$`).test(`${i}-${g}-${v}`) ? "p74" : "p73"}/g/${i}-${g}-${v}`, seo = (x, rel, more) => seo75(toLandings(x), { rel, C, HOST, src, ...more });
  const DEEPER = { "chrome692.js": "chrome693.js", "chrome693he.js": "chrome694he.js", "chrome693.js": "chrome694.js" }; /* the menu's script of a page one folder deeper */
  const pages = walk(from).map(f => [f, 0]);
  /* test75: only the new home page, in its three languages; everything it leads to is test74 */
  for (const h of ["index.html", "he/index.html", "ar/index.html"]) if (fs.existsSync(path.join(from, h))) pages.push([path.join(from, h), 1]);
  for (const [f, next] of pages) { const rel = path.relative(from, f).replace(/\\/g, "/"); if (!rel.endsWith(".html") || rel === "old.html") continue;
    let x = fs.readFileSync(f, "utf8");
    if (/^(?:he\/|ar\/)?jewellery\/index\.html$/.test(rel)) x = run(css(listing(x), CSS_PAGES));
    else if (/^(?:he\/|ar\/)?index\.html$/.test(rel)) x = css(next || process.env.HOME74 === "2" ? home75(x, listing(fs.readFileSync(path.join(from, rel.replace("index.html", "jewellery/index.html")), "utf8")), { COLS, src: (i, g, v) => `${new RegExp(`^${NEW74}$`).test(`${i}-${g}-${v}`) ? "p74" : "p73"}/g/${i}-${g}-${v}` }) : process.env.HOME74 ? home74(x, listing(fs.readFileSync(path.join(from, rel.replace("index.html", "jewellery/index.html")), "utf8")), { COLS, sym, src: (i, g, v) => `${new RegExp(`^${NEW74}$`).test(`${i}-${g}-${v}`) ? "p74" : "p73"}/g/${i}-${g}-${v}` }) : x, CSS_HOME).replace(/import\("(\.\/3d\/[^"]+)"\)/g, (m, u) => `import(new URL("${u}",document.baseURI).href)`); /* Safari looks for it beside the page, not at the base */
    else if (x.includes('id="rg73js"')) x = css(x, CSS_PAGES).replace(/<section class="wn[^"]*"[\s\S]*?<\/section>/, "").replace(/<\/head>/, () => /<main class="rg"[^>]*\bdata-p="/.test(x) ? `<link rel="stylesheet" href="${UP(x)}p74/view75.css?v=${V75}"></head>` : "</head>").replace(/<\/body>/, () => /<main class="rg"[^>]*\bdata-p="/.test(x) ? `<script src="${UP(x)}p74/view75.js?v=${V75}" defer></script></body>` : "</body>");
    x = photos(move(x));
    /* scripts that hold test73's own addresses are written again with test74's; the rest stay shared */
    x = x.replace(/test73\/((?:[\w-]+\/)*[\w.-]+\.js)\b/g, (m, r) => { if (!js.has(r)) { const s = path.join(from, r); js.set(r, fs.existsSync(s) && fs.readFileSync(s, "utf8").includes(A) ? 1 : 0); } return js.get(r) ? `${B}/${r}` : m; });
    if (next || !/^(?:he\/|ar\/)?index\.html$/.test(rel)) x = x.replace(/test74\/((?:he|ar)\/)?(?=["#]|\?for=)/g, "test75/$1");
    if (next || !/^(?:he\/|ar\/)?index\.html$/.test(rel)) x = toGuide(x);
    { const m = rel.match(/^(?:(he|ar)\/)?about\/index\.html$/); if (m) x = about75(x, m[1] || "en"); }
    const gd = rel.match(/^((?:he|ar)\/)?jewellery\/duet-pear-diamond-ring\/index\.html$/);
    if (gd) for (let [r, h] of guide75(x, (gd[1] || "en").slice(0, 2), HOST, (slug, pic) => { const f = path.join(from, gd[1] || "", "jewellery", slug, "index.html"); return { slug, pic, name: fs.readFileSync(f, "utf8").match(/<h1 id="pn"(?:\s[\w-]+="[^"]*")*>([\s\S]*?)<\/h1>/)[1] }; })) { const d = path.join(to, r); fs.mkdirSync(path.dirname(d), { recursive: true }); h = seo(menu75(h, { COLS, sym }), r); fs.writeFileSync(d, /guide\/index\.html$/.test(r) ? h.replace(/test74\/((?:he\/|ar\/)?)(chrome\w+\.js)/, (m, a, b) => (hub.add([a, b]), `test74/${a}guide/${b}`)) : h); bytes += Buffer.byteLength(h); }
    x = size75(x, rel);
    if (/<main class="rg"[^>]*\bdata-p="/.test(x)) for (const [r, h] of shared(x, rel)) { const d = path.join(to, r); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, h); bytes += Buffer.byteLength(h); }
    if (next || !/^(?:he\/|ar\/)?index\.html$/.test(rel)) { x = toLandings(menu75(x, { COLS, sym }));
      if (/^(?:he\/|ar\/)?jewellery\/index\.html$/.test(rel)) { const l = (rel.match(/^(he|ar)\//) || [, "en"])[1], was = x.match(/<script src="[^"]*\/(chrome\w+\.js)"/)[1]; for (const [k, y, land] of landings(x, l, DEEPER[was])) { const r = rel.replace("index.html", `${k}/index.html`), h = seo(y, r, { land }), d = path.join(to, r); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, h); n++; bytes += Buffer.byteLength(h); } }
      x = seo(x, rel, { next }); }
    const d = path.join(next ? path.join(outDir, "test75") : to, rel); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, x); n++; bytes += Buffer.byteLength(x); }
  for (const [r, own] of js) if (own) { const d = path.join(to, r), x = move(fs.readFileSync(path.join(from, r), "utf8")); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, x); bytes += Buffer.byteLength(x); }
  /* the guide's first page stands one folder higher than a piece, and the menu's script counts folders */
  for (const [a, b] of hub) fs.writeFileSync(path.join(to, a, "guide", b), fs.readFileSync(path.join(to, a, b), "utf8").replace(/(["'(])\.\.\/((?:\.\.\/)+)/g, "$1$2"));
  console.log(`home: ${lighten(outDir).join(", ")}`);
  console.log(`guide: ${chapters(path.join(outDir, "guide73"), HOST)} chapters lead to the present home`);
  /* the pages at the root are written after this one: they are closed to search when everything is on the disk */
  process.once("exit", () => { const n = hygiene(outDir); if (n) console.log(`preview: ${n} older pages closed to search (test74)`); });
  console.log(`test74: ${n} pages, ${[...js.values()].filter(Boolean).length} scripts, ${(bytes / 1048576).toFixed(1)} MB`);
}
