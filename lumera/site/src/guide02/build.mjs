/* SILAVU — The Jewellery Guide (preview /guide02/). One static, crawlable HTML file per URL and language, written into
   public/guide02/ from the page modules in ./pages/*.mjs; a small router (public/guide01/assets/g.js) then swaps only the
   <main> between them, so the chapters change without a reload while every URL still stands on its own for a visitor
   arriving from a search.

   Run:  node src/guide01/build.mjs        (from lumera/site)

   PAGE MODULE CONTRACT (each file in ./pages exports default an array of page objects):
   {
     path:  "diamonds/oval/"          // under /guide01/ for English; Hebrew pages use "he/diamonds/oval/"
     lang:  "en" | "he",
     alt:   "he/diamonds/oval/",      // the same page in the other language (for hreflang and the language switch)
     chapter: "sizing" | "diamonds" | "gemstones" | "gold" | "care" | null,
     title: "...",                     // <title>, unique, ~50–60 characters
     description: "...",               // meta description, unique, ~140–160 characters
     crumbs: [["Diamonds", "diamonds/"], ["Oval", "diamonds/oval/"]],   // after "The Guide"; paths as above
     mod:   "diamonds" | null,         // loads public/guide02/js/<mod>.js, which exports mount(main, ctx) → cleanup()
     schema: [ {...JSON-LD...} ],      // optional extra structured data (BreadcrumbList is added automatically)
     og:    "img/ring-macro-1254.jpg", // optional, path from the site root
     body:  `<article>...</article>`   // the page's content (everything inside <main>), see the link tokens below
   }
   LINK TOKENS inside body (and og): "@/" → the /guide01/ root (relative, so it works on any host), "@@/" → the site root.
     e.g. href="@/diamonds/oval/"  src="@@/cuts13/oval-600.webp"  href="@@/test69/#concierge"
*/
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
let OUT = path.join(HERE, "../../public/guide02");
let ORIGIN = "https://jonicoderx.github.io/isracard/guide02/";
/* test69 builds the same guide a second time, at /guide/ with the house's permanent addresses (src/t69/guide69.mjs) */
let POST = null, NAME = "guide02";
const SYMB = fs.readFileSync(path.join(HERE, "symb.svg"), "utf8");

export const CHAPTERS = [
  { id: "sizing", n: "01", en: "Sizing", he: "מידות", path: "ring-size/" },
  { id: "diamonds", n: "02", en: "Diamonds", he: "יהלומים", path: "diamonds/" },
  { id: "gemstones", n: "03", en: "Gemstones", he: "אבני חן", path: "gemstones/" },
  { id: "gold", n: "04", en: "Gold", he: "זהב", path: "gold/" },
  { id: "care", n: "05", en: "Care", he: "טיפול", path: "jewellery-care/" },
];

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function render(p) {
  const depth = p.path.split("/").filter(Boolean).length, rel = "../".repeat(depth) || "./", site = rel + "../";
  const tok = (s) => String(s).replace(/@@\//g, site).replace(/@\//g, rel);
  const he = p.lang === "he", L = (o) => (he ? o.he : o.en), pre = he ? "he/" : "";
  const home = pre, homeLabel = he ? "המדריך" : "The Guide";
  const crumbs = [[homeLabel, home], ...(p.crumbs || [])];
  const enPath = he ? p.alt : p.path, hePath = he ? p.path : p.alt;
  const ld = [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c[0], item: ORIGIN + c[1] })) }, ...(p.schema || [])];
  const nav = CHAPTERS.map((c) => `<a href="${rel}${pre}${c.path}" data-ch="${c.id}"${p.chapter === c.id ? ' aria-current="true"' : ""}><b>${c.n}</b><span>${L(c)}</span></a>`).join("");
  return `<!doctype html>
<html lang="${p.lang}" dir="${he ? "rtl" : "ltr"}" data-ch="${p.chapter || ""}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="${ORIGIN}${p.path}">
${p.alt != null ? `<link rel="alternate" hreflang="en" href="${ORIGIN}${enPath}">
<link rel="alternate" hreflang="he" href="${ORIGIN}${hePath}">
<link rel="alternate" hreflang="x-default" href="${ORIGIN}${enPath}">` : ""}
<meta property="og:type" content="article">
<meta property="og:site_name" content="SILAVU">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${ORIGIN}${p.path}">
<meta property="og:image" content="${ORIGIN}../${esc((p.og || "img/ring-macro-1254.jpg").replace(/^@@\//, ""))}">
<meta property="og:locale" content="${he ? "he_IL" : "en_GB"}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#000000">
<link rel="icon" href="${site}favicon.svg" type="image/svg+xml">
<link rel="preload" as="font" type="font/woff2" href="${site}fonts/jost-normal-latin-b58a58.woff2" crossorigin>
${he ? `<link rel="preload" as="font" type="font/woff2" href="${site}fonts/heebo-normal-hebrew-f1f7cf.woff2" crossorigin>` : ""}
<link rel="stylesheet" href="${rel}assets/g.css">
<script type="importmap">{ "imports": { "three": "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.min.js", "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/" } }</script>
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld).replace(/</g, "\\u003c")}</script>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">${SYMB}</svg>
<a class="g-skip" href="#g-main">${he ? "דילוג לתוכן" : "Skip to content"}</a>
<header class="g-top">
  <a class="g-brand" href="${rel}${home}" aria-label="${he ? "SILAVU, המדריך" : "SILAVU, The Guide"}"><svg class="g-mk" viewBox="0 0 875 1000" aria-hidden="true"><use href="#symb"/></svg><span class="g-wm">SILAVU</span><span class="g-sub">${he ? "המדריך" : "The Jewellery Guide"}</span></a>
  <nav class="g-ch" aria-label="${he ? "פרקים" : "Chapters"}">${nav}</nav>
  <div class="g-tools">
    ${p.alt != null ? `<a class="g-lang" href="${rel}${p.alt}" hreflang="${he ? "en" : "he"}" lang="${he ? "en" : "he"}" data-alt>${he ? "EN" : "עב"}</a>` : ""}
    <a class="g-cta" href="${site}test69/#concierge">${he ? "פגישה פרטית" : "Private viewing"}</a>
  </div>
</header>
<nav class="g-crumbs" aria-label="${he ? "מיקום" : "Breadcrumb"}"><ol>${crumbs.map((c, i) => `<li>${i === crumbs.length - 1 ? `<span aria-current="page">${esc(c[0])}</span>` : `<a href="${rel}${c[1]}">${esc(c[0])}</a>`}</li>`).join("")}</ol></nav>
<main id="g-main" data-mod="${p.mod || ""}" data-chapter="${p.chapter || ""}" tabindex="-1">
${tok(p.body)}
</main>
<footer class="g-foot">
  <div class="g-foot-in">
    <a class="g-brand g-brand-f" href="${site}test69/"><svg class="g-mk" viewBox="0 0 875 1000" aria-hidden="true"><use href="#symb"/></svg><span class="g-wm">SILAVU</span></a>
    <nav aria-label="${he ? "קישורים" : "Links"}">
      <a href="${site}test69/#collection">${he ? "גלו את הקולקציה" : "Discover the Collection"}</a>
      <a href="${site}test69/#build">${he ? "עצבו את הצמיד שלכם" : "Design Your Bracelet"}</a>
      <a href="${rel}${pre}diamonds/find-your-diamond/">${he ? "מצאו את היהלום שלכם" : "Find Your Diamond"}</a>
      <a href="${site}test69/#concierge">${he ? "שיחה עם מומחה תכשיטים" : "Speak to a Jewellery Specialist"}</a>
    </nav>
    <p class="g-note">${he ? "המדריך נכתב לצורכי מידע כללי בלבד. מידות, מחירים ונתונים גמולוגיים יש לאמת מול איש מקצוע." : "This guide is general information. Sizes, prices and gemmological details should be confirmed with a professional."}</p>
    <p class="g-copy">© SILAVU 2026</p>
  </div>
</footer>
<script type="module" src="${rel}assets/g.js"></script>
</body>
</html>
`;
}

export async function build() {
  const dir = path.join(HERE, "pages"), files = fs.readdirSync(dir).filter((f) => f.endsWith(".mjs")).sort();
  const all = [];
  for (const f of files) { const m = await import(pathToFileURL(path.join(dir, f)).href + "?t=" + Date.now()); for (const p of m.default) all.push(p); }
  const seen = new Set();
  for (const p of all) {
    if (seen.has(p.path)) throw new Error("duplicate path " + p.path); seen.add(p.path);
    if (p.path == null) throw new Error("page without path"); for (const k of ["lang", "title", "description", "body"]) if (!p[k]) throw new Error(`page ${p.path || "?"}: missing ${k}`);
    const d = path.join(OUT, p.path); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, "index.html"), POST ? POST(render(p), p) : render(p));
  }
  for (const p of all) if (p.alt != null && !seen.has(p.alt)) console.warn("missing alternate " + p.alt + " for " + p.path);
  const sm = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    all.map((p) => `  <url><loc>${ORIGIN}${p.path}</loc>${p.alt != null ? `<xhtml:link rel="alternate" hreflang="${p.lang === "he" ? "en" : "he"}" href="${ORIGIN}${p.alt}"/><xhtml:link rel="alternate" hreflang="${p.lang}" href="${ORIGIN}${p.path}"/>` : ""}</url>`).join("\n") + "\n</urlset>\n";
  fs.writeFileSync(path.join(OUT, "sitemap.xml"), sm);
  console.log(`${NAME}: ${all.length} pages written`);
  return all;
}
export async function buildAs({ out, origin, post, name }) {
  const was = [OUT, ORIGIN, POST, NAME]; OUT = out; ORIGIN = origin; POST = post || null; NAME = name || "guide";
  try { return await build(); } finally { [OUT, ORIGIN, POST, NAME] = was; }
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) build();
