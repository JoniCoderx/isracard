/* The Arabic pages of test73 and guide73 (the house, 21 Dec 2026: "complete Arabic support … elegant, natural Modern
   Standard Arabic", addresses under /ar/).

   How: every finished English page is written a second time under …/ar/, right to left, with its words taken from a
   dictionary (src/t73/ar/*.json) keyed by the English it replaces. Nothing is translated by a machine at build time
   and nothing is guessed: a unit that has no entry stays English and is listed in the build's report, so the coverage
   is a number, not a hope.

   A unit is what a translator needs to see whole:
   - an element that carries data-en (the site's own bilingual elements): its English attribute is the key;
   - otherwise an element that holds text and only inline children: its inner HTML, with the inline tags written as
     <1>…</1>, <2/> so word order can change around a link or an emphasis without touching the markup;
   - an attribute a person reads or hears (alt, aria-label, title, placeholder).
   The same English always gets the same Arabic.

   The page's scripts keep working on their English keys (the form sends "Private viewing" to the house in every
   language, as it does in Hebrew); the words they write into the page later are put into Arabic by one small script
   (ar73.js) from the same dictionary, as the page changes.

   Right to left: the stylesheet's own rules for Hebrew are copied for Arabic (selector for selector), with IBM Plex
   Sans Arabic (public/fonts/plex-arabic, SIL OFL, loaded by the Arabic pages only) in place of the Hebrew face.
   SILAVU, MOMENT, ICON, SOUL, CADENCE and VOW stay in Latin letters. */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { langHead } from "./lang73.mjs";
import { waArabic } from "./social73.mjs";
import { rootOf } from "./final73.mjs";
import { renameKey, renameAr } from "./name73.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url)), DICT_DIR = path.join(HERE, "ar");
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const sha = (s) => crypto.createHash("sha1").update(s).digest("hex").slice(0, 10);
const unA = (v) => v.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const escA = (v) => v.replace(/&(?![a-z#0-9]+;)/g, "&amp;").replace(/"/g, "&quot;");
const norm = (s) => s.replace(/\s+/g, " ").trim();

export function loadDict(names) {
  const D = {};
  for (const f of fs.existsSync(DICT_DIR) ? fs.readdirSync(DICT_DIR).sort() : []) {
    if (!f.endsWith(".json") || (names && !names.some((n) => f.startsWith(n)))) continue;
    const j = JSON.parse(fs.readFileSync(path.join(DICT_DIR, f), "utf8"));
    for (const k in j) if (k[0] !== "_" && typeof j[k] === "string" && j[k]) D[norm(renameKey(k))] = renameAr(j[k]);
  }
  return D;
}

/* ── the page as a small tree ─────────────────────────────────────────── */
const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr", "path", "circle", "rect", "line", "ellipse", "polygon", "polyline", "use", "stop"]);
const RAW = new Set(["script", "style", "textarea", "noscript"]);
const INLINE = new Set(["a", "b", "i", "em", "strong", "span", "bdi", "bdo", "sup", "sub", "br", "small", "abbr", "u", "cite", "q", "mark", "wbr", "time", "code", "kbd", "var", "img", "svg", "s", "del", "ins", "tspan", "nobr"]);
const ATTRS = ["alt", "aria-label", "title", "placeholder", "data-tip", "data-label"];

function parse(html) {
  const root = { el: true, name: "#root", open: "", close: "", kids: [] }, stack = [root];
  const re = /<!--[\s\S]*?-->|<!doctype[^>]*>|<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/gi;
  let at = 0, m;
  const text = (to) => { if (to > at) stack[stack.length - 1].kids.push({ text: html.slice(at, to) }); };
  while ((m = re.exec(html))) {
    text(m.index); at = re.lastIndex;
    if (!m[2]) { stack[stack.length - 1].kids.push({ text: m[0], raw: true }); continue; }
    const name = m[2].toLowerCase();
    if (m[1]) { let i = stack.length - 1; while (i > 0 && stack[i].name !== name) i--; if (i > 0) { stack[i].close = m[0]; stack.length = i; } continue; }
    const el = { el: true, name, attrs: m[3], open: m[0], close: "", kids: [] };
    stack[stack.length - 1].kids.push(el);
    if (VOID.has(name) || /\/\s*$/.test(m[3])) continue;
    if (RAW.has(name)) { const end = html.toLowerCase().indexOf("</" + name, at), stop = end < 0 ? html.length : end; el.kids.push({ text: html.slice(at, stop), raw: true }); at = stop; re.lastIndex = stop; }
    stack.push(el);
  }
  text(html.length);
  return root;
}
const attr = (el, n) => { const m = el.attrs && el.attrs.match(new RegExp("(?:^|\\s)" + n + '="([^"]*)"')); return m ? m[1] : null; };
const setAttr = (el, n, v) => { el.open = el.open.replace(new RegExp("(\\s" + n + '=")[^"]*"'), (m, a) => a + v + '"'); };
const hasText = (el) => el.kids.some((k) => k.text != null && !k.raw && /\S/.test(k.text));
const allInline = (el) => el.kids.every((k) => k.text != null ? !k.raw || /^<!--/.test(k.text) : INLINE.has(k.name) && attr(k, "data-en") == null && (k.name === "svg" || allInline(k)));
/* words that are never translated on their own */
const KEEP = /\b(?:SILAVU|MOMENT|ICON|SOUL|CADENCE|VOW|MUSE|DUET|TRIA|SILLAGE|CLIPSE|ARC|AURA|BLUSH|PROMISE|GIA|IGI|HRD|WhatsApp|TikTok|Instagram|Pinterest|Facebook|English|SLV|VVS[12]|VS[12]|SI[12]|EN|HE|AR|4Cs|A4|Letter|ISO|US|UK|EU|IL|CVD|HPHT|AGS|FTC|LBMA|Royal Asscher|Blue Nile|Tiffany|Gems)\b/g;
/* does this still hold English to translate? (names kept in Latin letters, addresses and codes do not count) */
const needs = (s) => /[A-Za-z]{2}/.test(s.replace(/<[^>]*>/g, " ").replace(/&[a-z#0-9]+;/g, " ").replace(/https?:\/\/\S+|[\w.+-]+@[\w.-]+\.\w+/g, " ").replace(KEEP, " "));

/* the inner HTML of a unit with its inline tags numbered */
function unitOf(el) {
  const tags = []; let n = 0;
  const ser = (kids) => kids.map((k) => {
    if (k.text != null) return k.raw ? "" : k.text;
    const i = ++n; tags[i] = k;
    if (k.name === "svg" || VOID.has(k.name) || !k.close) return `<${i}/>`;
    return `<${i}>${ser(k.kids)}</${i}>`;
  }).join("");
  return { key: norm(ser(el.kids)), tags };
}
const out = (n) => n.text != null ? n.text : n.open + n.kids.map(out).join("") + n.close;
function fill(ar, tags, ctx) {
  return ar.replace(/<(\/?)(\d+)(\/?)>/g, (m, c, i, s) => { const t = tags[+i]; if (!t) { ctx.bad.add(ar); return ""; }
    attrsOf(t, ctx);
    if (s) return t.name === "svg" || VOID.has(t.name) || !t.close ? out(t) : t.open + t.close;
    return c ? t.close : t.open; });
}
function attrsOf(el, ctx) {
  for (const a of ATTRS) { const v = attr(el, a); if (v == null || !needs(v)) continue; const k = norm(unA(v)), ar = ctx.D[k]; if (ar != null) setAttr(el, a, escA(ar)); else ctx.miss(k, "attr"); }
}

/* walk and translate in place */
function tr(el, ctx) {
  if (RAW.has(el.name)) return;
  if (el.attrs && /\b(?:class="n69(?:m|in)?\b|id="n69mt")/.test(el.attrs)) { ctx.nav++; try { tr1(el, ctx); } finally { ctx.nav--; } return; }
  tr1(el, ctx);
}
function tr1(el, ctx) {
  if (el.name !== "#root") attrsOf(el, ctx);
  const en = attr(el, "data-en");
  if (en != null && attr(el, "data-he") != null && el.name !== "title") {
    const k = norm(unA(en));
    if (!needs(k)) return;
    const ar = ctx.D[k];
    if (ar == null) { ctx.miss(k, "data-en"); return; }
    el.kids = [{ text: ar }];
    if (ctx.rewrite(el)) setAttr(el, "data-en", escA(ar));
    return;
  }
  if (el.name !== "#root" && hasText(el) && allInline(el)) {
    const u = unitOf(el);
    if (!needs(u.key)) { el.kids.forEach((k) => k.el && tr(k, ctx)); return; }
    const ar = ctx.D[u.key];
    if (ar == null) { ctx.miss(u.key, "text"); el.kids.forEach((k) => k.el && tr(k, ctx)); return; }
    const lead = (out(el.kids[0]).match(/^\s*/) || [""])[0];
    el.kids = [{ text: lead + fill(ar, u.tags, ctx) }];
    return;
  }
  for (const k of el.kids) {
    if (k.el) { tr(k, ctx); continue; }
    if (k.raw || !needs(k.text)) continue;
    const key = norm(k.text), ar = ctx.D[key];
    if (ar == null) { ctx.miss(key, "text"); continue; }
    k.text = k.text.replace(/^(\s*)[\s\S]*?(\s*)$/, (m, a, b) => a + ar + b);
  }
}

/* ── right to left: the Hebrew rules of a stylesheet, for Arabic ──────── */
const FACE = '"IBM Plex Sans Arabic"';
export const arCss = (css) => css
  .replace(/\[lang=(["']?)he\1\]/g, '[lang="ar"]').replace(/\[data-lang=(["']?)he\1\]/g, '[data-lang="ar"]').replace(/:lang\(he\)/g, ":lang(ar)")
  .replace(/(["']?)\b(?:Heebo|Rubik|Assistant|Frank Ruhl Libre)\b\1(?=\s*[,;!}])/g, FACE);
const fontCss = (R) => `<style id="ar73font">
${[300, 400, 500, 600].map((w) => `@font-face{font-family:"IBM Plex Sans Arabic";font-style:normal;font-weight:${w};font-display:swap;size-adjust:106%;src:url(${R}fonts/plex-arabic/plex-arabic-${w}.woff2) format("woff2");unicode-range:u+0600-06ff,u+0750-077f,u+0870-088e,u+0890-0891,u+0897-08e1,u+08e3-08ff,u+200c-200e,u+2010-2011,u+204f,u+2e41,u+fb50-fdff,u+fe70-fe74,u+fe76-fefc}`).join("\n")}
html[lang="ar"] body,html[lang="ar"] button,html[lang="ar"] input,html[lang="ar"] textarea,html[lang="ar"] select{font-family:"Jost","IBM Plex Sans Arabic",system-ui,sans-serif}
html[lang="ar"] *{letter-spacing:0!important;font-style:normal!important}
html[lang="ar"] [dir="ltr"],html[lang="ar"] .lg,html[lang="ar"] bdi[dir="ltr"]{unicode-bidi:isolate}
html[lang="ar"] body{line-height:1.75;font-synthesis:none}
html[lang="ar"] body header#header nav a,html[lang="ar"] body header#header .n69t,html[lang="ar"] body header#header .hbook{font-size:14.5px!important;font-weight:400!important;color:#f6f1e7}
html[lang="ar"] body .n69k,html[lang="ar"] body .n69mk{font-size:.86rem}
</style>`;

/* ── one page ─────────────────────────────────────────────────────────── */
const PAGES = "(?:jewellery/|about/|design-your-tennis-bracelet/|pieces/|[\"'#?])";
function links(x) {
  return x.replace(new RegExp("test73/(?=" + PAGES + ")", "g"), "test73/ar/")
    .replace(/guide73\/(?!assets\/|js\/|img\/|media\/|satin\/|he\/|ar\/|sitemap)/g, "guide73/ar/");
}
export function arPage(x, ctx) {
  const tree = parse(x);
  tr(tree, ctx);
  x = out(tree);
  x = x.replace(/<html\b([^>]*)>/, (m, a) => "<html" + a.replace(/\s(?:lang|dir|data-lang|data-ns)="[^"]*"/g, "") + ' lang="ar" dir="rtl" data-lang="ar" data-ns="">');
  return x;
}

export async function ar73({ outDir, root, js }) {
  const D = loadDict(["site"]);
  const site = path.join(outDir, "test73"), dst = path.join(site, "ar");
  fs.rmSync(dst, { recursive: true, force: true });
  const missing = new Map(), bad = new Set();
  let n = 0;
  /* the dictionary and the script that keeps the page Arabic as it changes */
  const rt = RUNTIME.replace("__DICT__", () => JSON.stringify(Object.fromEntries(Object.entries(D).filter(([k, v]) => !/<\d/.test(k)))))
    .replace("__RULES__", () => JSON.stringify(loadRules()));
  const rtName = "ar73." + sha(rt) + ".js";
  fs.mkdirSync(dst, { recursive: true }); fs.writeFileSync(path.join(dst, rtName), rt);
  const cssDone = new Map();
  for (const f of walk(site)) {
    const rel = path.relative(site, f).replace(/\\/g, "/");
    if (!f.endsWith(".html") || /^(?:he|ar)\//.test(rel) || rel === "old.html") continue;
    let x = fs.readFileSync(f, "utf8");
    const to = path.join(dst, rel); fs.mkdirSync(path.dirname(to), { recursive: true });
    if (!x.includes('id="lg73h"')) { fs.writeFileSync(to, x); continue; } /* a forwarding page: its address is relative, so it lands in /ar/ */
    const home = /<base href="\.\.\/">/.test(x), s1 = /test73\/s1\.[0-9a-f]+\.js/.test(x);
    const ctx = { D, bad, page: rel, miss: (k, kind) => { const e = missing.get(k) || { kind, pages: new Set() }; e.pages.add(rel); missing.set(k, e); },
      /* a page run by the home's own script keeps its English keys (the form's subjects are sent as they are); the
         menu's panels and the pages around the home read data-en directly, so there it becomes the Arabic */
      rewrite: (el) => !s1 || ctx.nav > 0, nav: 0 };
    x = waArabic(arPage(x, ctx));
    /* one folder deeper */
    if (home) x = x.replace('<base href="../">', '<base href="../../">').replace(/<script type="importmap">[^<]*<\/script>/, (m) => m.split('"../vendor/').join('"../../vendor/'));
    else x = x.replace(/(["'(]|,\s)((?:\.\.\/)+)/g, "$1../$2");
    x = links(x);
    /* the head: language, fonts, the Arabic copy of the stylesheet, the dictionary */
    const R = rootOf(x, to, outDir);
    x = x.replace(/<script id="lg73h">[\s\S]*?<\/script>/, () => langHead("ar"));
    x = x.replace(/<link[^>]*fonts\.googleapis\.com[^>]*>\s*/g, "").replace(/<link rel="preconnect" href="https:\/\/fonts\.gstatic\.com"[^>]*>\s*/g, "");
    x = x.replace(/(<link[^>]*rel="stylesheet"[^>]*href=")([^"]*?)test73\/([\w.-]+\.css)"/g, (m, a, pre, name) => {
      if (!cssDone.has(name)) { const src = path.join(site, name); if (!fs.existsSync(src)) return m;
        fs.writeFileSync(path.join(dst, name), arCss(fs.readFileSync(src, "utf8")).replace(/url\((["']?)\.\.\//g, "url($1../../")); cssDone.set(name, 1); }
      return a + pre + "test73/ar/" + name + '"'; });
    x = x.replace(/<style\b([^>]*)>([\s\S]*?)<\/style>/g, (m, a, c) => /id="(?:lg73css|ar73font)"/.test(a) ? m : "<style" + a + ">" + arCss(c) + "</style>");
    x = x.replace(/<\/head>/, () => fontCss(R) + `<link rel="preload" as="font" type="font/woff2" href="${R}fonts/plex-arabic/plex-arabic-400.woff2" crossorigin><script src="${R}test73/ar/${rtName}"></script></head>`);
    /* scripts that keep rewriting their own labels (the builder's summary rows) must say them in Arabic themselves, or
       the page and the script would correct each other for ever: their small "English or Hebrew" helper reads the
       dictionary on an Arabic page. The Arabic pages get their own copy; the original file is not touched. */
    x = x.replace(/(src="[^"]*test73\/)((?:x71|s1)\.[0-9a-f]+\.js)"/g, (m, a, name) => { const src = path.join(site, name); if (!fs.existsSync(src)) return m;
      /* …and the links they build lead to the Arabic pages */
      const c = fs.readFileSync(src, "utf8"), d = links(scriptFix(c)); if (d === c) return m;
      if (!fs.existsSync(path.join(dst, name))) fs.writeFileSync(path.join(dst, name), d); return a + "ar/" + name + '"'; });
    x = x.replace(/<script\b(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g, (m, a, c) => /return he(?:\(\))? \?/.test(c) ? "<script" + a + ">" + scriptFix(c) + "</script>" : m);
    x = head(x, ctx);
    /* the pages' own scripts: their links lead to Arabic pages */
    /* the pages' own script: the copy written for a page one folder deeper (the Hebrew pages' file), its links to Arabic */
    x = x.replace(/(src="[^"]*test73\/)chrome69(\d)\.js"/g, (m, a, d) => { const name = "chrome69" + (+d + 1), src = path.join(site, name + "he.js"), t = path.join(dst, name + ".js");
      if (!fs.existsSync(src)) throw new Error("test73 ar: " + name + "he.js is missing");
      if (!fs.existsSync(t)) fs.writeFileSync(t, fs.readFileSync(src, "utf8").split("test73/he/").join("test73/ar/").split("guide73/he/").join("guide73/ar/"));
      return a + "ar/" + name + '.js"'; });
    fs.writeFileSync(to, x); n++;
  }
  const guide = await arGuide({ outDir, js, rules: loadRules() });
  const rep = { guide, pages: n, entries: Object.keys(D).length, missing: [...missing].map(([k, v]) => ({ en: k, kind: v.kind, pages: [...v.pages].slice(0, 3) })), bad: [...bad] };
  if (process.env.AR73_REPORT) fs.writeFileSync(process.env.AR73_REPORT, JSON.stringify(rep, null, 1));
  console.log(`test73: ${n} Arabic pages under test73/ar/ (${rep.entries} dictionary entries, ${rep.missing.length} units still English${rep.bad.length ? ", " + rep.bad.length + " entries with a wrong tag number" : ""})`);
}

/* ── the guide ────────────────────────────────────────────────────────────
   The same method on the pages of guide73: each English page is written under guide73/ar/ from the guide's own
   dictionaries (guide*.json). The guide's stylesheets get an Arabic copy (guide73/ar/assets); its scripts are shared,
   and what they write is put into Arabic by the same small script, with the guide's own dictionary of tool words. */
async function arGuide({ outDir, js, rules }) {
  const G = path.join(outDir, "guide73"), dst = path.join(G, "ar");
  if (!fs.existsSync(G)) return null;
  fs.rmSync(dst, { recursive: true, force: true });
  const D = loadDict(["guide"]), Dsite = loadDict(["site"]);
  for (const k in Dsite) if (D[k] == null) D[k] = Dsite[k];
  const Djs = { ...loadDict(["site-dyn"]), ...loadDict(["guide-js", "guide-ui"]) }; /* the guide's own words win over the site's */
  const missing = new Map(), bad = new Set();
  const rt = RUNTIME.replace("__DICT__", () => JSON.stringify(Djs)).replace("__RULES__", () => JSON.stringify([...guideRules(), ...rules]));
  const rtName = "ar73g." + sha(rt) + ".js";
  fs.mkdirSync(path.join(dst, "assets"), { recursive: true }); fs.writeFileSync(path.join(dst, rtName), rt);
  for (const f of fs.readdirSync(path.join(G, "assets"))) if (f.endsWith(".css")) fs.writeFileSync(path.join(dst, "assets", f), arCss(fs.readFileSync(path.join(G, "assets", f), "utf8")).replace(/url\((["']?)\.\.\//g, "url($1../../"));
  let n = 0;
  for (const f of walk(G)) {
    const rel = path.relative(G, f).replace(/\\/g, "/");
    if (!f.endsWith(".html") || /^(?:he|ar)\//.test(rel)) continue;
    let x = fs.readFileSync(f, "utf8"); if (!x.includes('id="lg73h"')) continue;
    const to = path.join(dst, rel); fs.mkdirSync(path.dirname(to), { recursive: true });
    const ctx = { D, bad, page: rel, nav: 0, rewrite: () => false, miss: (k, kind) => { const e = missing.get(k) || { kind, pages: new Set() }; e.pages.add(rel); missing.set(k, e); } };
    x = arPage(x, ctx);
    x = x.replace(/(["'(]|,\s)((?:\.\.\/)+)/g, "$1../$2").replace(/((?:href|src)=")\.\//g, "$1../");
    /* the page's own folder ("./he/…" on the guide's home became "../he/…"): back inside the Arabic guide */
    const up = "../".repeat(rel.split("/").length - 1) || "./";
    x = links(x);
    x = x.replace(/(<link rel="stylesheet" href=")[^"]*?assets\/([\w.-]+\.css)"/g, (m, a, name) => a + up + "assets/" + name + '"');
    const R = rootOf(x, to, outDir);
    x = x.replace(/<script id="lg73h">[\s\S]*?<\/script>/, () => langHead("ar"));
    x = x.replace(/<\/head>/, () => fontCss(R) + `<link rel="preload" as="font" type="font/woff2" href="${R}fonts/plex-arabic/plex-arabic-400.woff2" crossorigin><script src="${R}guide73/ar/${rtName}"></script></head>`);
    x = head(x, ctx);
    fs.writeFileSync(to, x); n++;
  }
  const out = { pages: n, entries: Object.keys(D).length, missing: [...missing].map(([k, v]) => ({ en: k, kind: v.kind, pages: [...v.pages].slice(0, 2) })), bad: [...bad] };
  console.log(`guide73: ${n} Arabic pages under guide73/ar/ (${out.missing.length} units still English)`);
  return out;
}

/* the head of an Arabic page: its own address (the Hebrew one with /ar/ for /he/), the three languages, its title and
   description from the dictionary, and its structured data in Arabic with Arabic addresses */
const arUrl = (u) => /^https:\/\/silavu\.com\/guide\/(?!he\/|ar\/)/.test(u) ? u.replace("/guide/", "/guide/ar/") : /^https:\/\/silavu\.com\/(?!he\/|ar\/|guide\/)/.test(u) ? u.replace("silavu.com/", "silavu.com/ar/") : u;
function head(x, ctx) {
  const t = (s) => { const k = norm(unA(s)); if (!needs(k)) return s; const ar = ctx.D[k]; if (ar == null) { ctx.miss(k, "head"); return s; } return escA(ar); };
  x = x.replace(/<title\b([^>]*)>([\s\S]*?)<\/title>/, (m, a, s) => "<title" + a + ">" + t(s).replace(/&quot;/g, '"') + "</title>");
  x = x.replace(/(<meta (?:name|property)="(?:description|og:title|og:description|twitter:title|twitter:description|og:image:alt|twitter:image:alt)" content=")([^"]*)"/g, (m, a, s) => a + t(s) + '"');
  const ar = (x.match(/<link rel="alternate" hreflang="ar" href="([^"]*)">/) || [])[1];
  if (ar) x = x.replace(/(<link rel="canonical" href=")[^"]*"/, (m, a) => a + ar + '"').replace(/(<meta property="og:url" content=")[^"]*"/, (m, a) => a + ar + '"');
  x = x.replace(/(<meta property="og:locale" content=")[^"]*"/, '$1ar_AE"').replace(/<meta property="og:locale:alternate" content="ar_AE">/, '<meta property="og:locale:alternate" content="en_US">');
  x = x.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (m, a, body, z) => { let j; try { j = JSON.parse(body); } catch (e) { return m; }
    const TEXT = new Set(["name", "description", "headline", "category", "text", "caption", "abstract", "about", "keywords", "material", "color"]), URL = new Set(["url", "@id", "item", "mainEntityOfPage"]);
    const go = (o, key, site) => {
      if (typeof o === "string") {
        if (URL.has(key)) return site || /#(?:website|organization|logo)$/.test(o) ? o : arUrl(o);
        if (key === "inLanguage") return "ar";
        if (TEXT.has(key) && needs(o)) { const v = ctx.D[norm(o)]; if (v == null) { ctx.miss(norm(o), "structured data"); return o; } return v.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&"); }
        return o; }
      if (Array.isArray(o)) return o.map((v) => go(v, key, site));
      if (o && typeof o === "object") { const ty = [].concat(o["@type"] || []), s2 = site || ty.some((v) => v === "Organization" || v === "WebSite" || v === "Brand"); const r = {};
        for (const k in o) r[k] = go(o[k], k, s2 && k !== "description" && k !== "slogan" ? true : false); if (s2) for (const k of ["description", "slogan"]) if (typeof o[k] === "string") r[k] = go(o[k], "description", false);
        return r; }
      return o; };
    return a + JSON.stringify(go(j, "", false)) + z; });
  return x;
}

/* "English or Hebrew" helpers of the page's scripts: T = function (a, b) { return he() ? b : a; } */
const scriptFix = (c) => c.replace(/(\b[\w$]+ = function \((\w+), (\w+)\) \{ return he(?:\(\))? \? \3 : )\2(; \})/g, (m, a, en, he, z) => a + "(window.__dict73 && window.__dict73[" + en + "]) || " + en + z);
function loadRules() { const f = path.join(DICT_DIR, "rules.json"); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : []; }
/* the guide's tools: the patterns kept with their words (guide-js-*.json, "_rules"), tried before the site's own */
function guideRules() { const out = []; for (const f of fs.existsSync(DICT_DIR) ? fs.readdirSync(DICT_DIR).sort() : []) if (/^guide-js.*\.json$/.test(f)) { const r = JSON.parse(fs.readFileSync(path.join(DICT_DIR, f), "utf8"))._rules;
  for (const x of Array.isArray(r) ? r : []) { try { new RegExp(x[0]); out.push([x[0], String(x[1])]); } catch (e) { console.warn("guide73 ar: a rule of " + f + " does not compile: " + x[0]); } } } return out; }

/* ── the script of an Arabic page ─────────────────────────────────────────
   It holds the dictionary, answers the page's own request for its Arabic strings, and puts into Arabic any English
   the page's scripts write later (a button that changes its label, a summary that is recomputed). It never touches
   what the visitor types, and it does nothing on a page that is not Arabic. */
const RUNTIME = `(function(){if(document.documentElement.lang!=="ar"&&!(window.__lang73&&window.__lang73.me==="ar"))return;
var D=__DICT__,RU=__RULES__.map(function(r){return[new RegExp(r[0]),r[1]]});window.__dict73=D;
var of=window.fetch;if(of)window.fetch=function(u,o){if(typeof u==="string"&&/(^|\\/)lang\\/ar\\.json$/.test(u))return Promise.resolve(new Response(JSON.stringify(D),{status:200,headers:{"content-type":"application/json"}}));return of.apply(this,arguments)};
var LAT=/[A-Za-z]/,SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,NOSCRIPT:1,CODE:1,PRE:1};
function look(k){var v=D[k];if(v!=null)return v;for(var i=0;i<RU.length;i++){var m=k.match(RU[i][0]);if(m)return RU[i][1].replace(/\\$(\\d)/g,function(x,n){var g=m[+n]||"";return D[g]!=null?D[g]:g})}return null}
function tx(s){if(!s||!LAT.test(s))return null;var k=s.replace(/\\s+/g," ").trim();if(!k)return null;var v=look(k);if(v==null||v.indexOf("<")>=0)return null;return s.replace(/^(\\s*)[\\s\\S]*?(\\s*)$/,function(m,a,b){return a+v+b})}
var AT=["aria-label","title","placeholder","alt","aria-valuetext"];
function el(e){for(var i=0;i<AT.length;i++){var a=e.getAttribute&&e.getAttribute(AT[i]);if(a&&LAT.test(a)){var v=look(a.replace(/\\s+/g," ").trim());if(v!=null&&v.indexOf("<")<0&&v!==a)e.setAttribute(AT[i],v)}}}
function text(n){var p=n.parentNode;if(!p||SKIP[p.nodeName]||(p.closest&&p.closest("[data-noar],[contenteditable]")))return;var v=tx(n.nodeValue);if(v!=null&&v!==n.nodeValue){if(window.__ar73log)window.__ar73log.push(n.nodeValue.trim().slice(0,40));n.nodeValue=v}else if(/[\u0600-\u06ff], /.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/([\u0600-\u06ff]), /g,"$1\u060c ")}
function scan(r){if(!r)return;if(r.nodeType===3){text(r);return}if(r.nodeType!==1||SKIP[r.nodeName])return;el(r);
var w=document.createTreeWalker(r,5,null),n;while((n=w.nextNode())){if(n.nodeType===3)text(n);else if(!SKIP[n.nodeName])el(n)}}
var q=[],t=0;function flush(){t=0;var a=q;q=[];for(var i=0;i<a.length;i++)if(a[i].isConnected!==false)scan(a[i])}
function push(n){q.push(n);if(!t)t=setTimeout(flush,0)}
function start(){scan(document.body);try{new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==="characterData")push(m.target);else if(m.type==="attributes")push(m.target);else for(var j=0;j<m.addedNodes.length;j++)push(m.addedNodes[j])}}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT})}catch(e){}}
if(document.body)start();else document.addEventListener("DOMContentLoaded",start);
addEventListener("load",function(){scan(document.body)});
})();`;
