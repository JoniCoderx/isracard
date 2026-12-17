/* /test69/jewellery/: every piece the house has made, in the home page's chrome (from collection14.mjs).
   - Three ways in, three different views: ?collection=moment (the collection, with its own opening), ?c=bracelets
     (every piece of a kind), and each piece's own page. The choice is written into the address (replaceState), so
     the back button, a shared link and a reload all return to the same view, at the same place.
   - The opening is about a third shorter than /collection14/'s, so a phone shows jewellery at once; the kinds sit on
     one row that scrolls sideways on a phone.
   Only the house's own pieces, words and photographs; no price, no review. */
import fs from "node:fs";
import { CANON, ROBOTS, ORG_ID, SITE_ID, PAGE, slug, crumbs, ld, isHe, lpath, pieceTitle, inLang, ogLocale } from "./seo69.mjs";
import { heText, heHtmlTag, langScript, hreflang } from "./he69.mjs";
import path from "node:path";
import { routes, COLLECTIONS, CATEGORIES, shownPieces, UP, HOME } from "./routes69.mjs";
import { wrap } from "./chrome69.mjs";

export function cataloguePage({ c, PIECES, markDefs, markUse, root, base }) {
  const R = "../../" + UP(), r = routes(R), he = isHe();
  const fontsDir = path.join(root, "public/fonts");
  const ff = re => fs.readdirSync(fontsDir).find(x => re.test(x));
  const heb = ff(/^(assistant|rubik)-normal-hebrew-[0-9a-f]{6}\.woff2$/);
  const jost = ff(/^jost-normal-latin-[0-9a-f]{6}\.woff2$/), jostx = ff(/^jost-normal-latin-ext-[0-9a-f]{6}\.woff2$/), urb = ff(/^urbanist-normal-all-[0-9a-f]{6}\.woff2$/);
  const q = v => String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const plain = s => String(s).replace(/<[^>]+>/g, "");
  const E = (en, he) => `data-en="${q(en)}" data-he="${q(he || en)}"`;
  const EX = x => E(x.en, x.he);
  const shown = shownPieces(PIECES);
  const sig = shown.filter(p => p.group !== "special"), sp = shown.filter(p => p.group === "special");
  const W = p => p.widths || [640, 900, 1254];
  const src = (img, p) => `${R}img/${img}-${W(p)[1] || W(p)[0]}.jpg`;
  const set = (img, p) => W(p).map(w => `${R}img/${img}-${w}.jpg ${w}w`).join(", ");
  const worn = p => (p.shots.find(s => /-worn$/.test(s.img)) || p.shots[1] || p.shots[0]);
  const meta = p => (p.meta || []).filter(m => !/price/i.test(m.en)).map(m => `<li ${EX(m)}>${q(m.en)}</li>`).join("");
  const cats = CATEGORIES.filter(k => shown.some(k.test));
  const tags = p => cats.filter(k => k.test(p)).map(k => k.id).concat(COLLECTIONS.filter(k => k.pieces.includes(p.id)).map(k => "col-" + k.id)).join(" ");
  const pname = p => p.plain || plain(p.name.en);

  const chapter = (p, i) => { const a = worn(p), b = p.shots[0];
    return `<article class="cc14 ${i % 2 ? "flip" : ""}" data-cat="${q(p.cat)}" data-tags="${q(tags(p))}" id="${q(p.id)}" aria-labelledby="n-${q(p.id)}">
  <a class="ccpic" href="${r.piece(p.id)}" aria-label="${q(pname(p))}">
    <img class="a" src="${src(a.img, p)}" srcset="${set(a.img, p)}" sizes="(min-width: 900px) 56vw, 100vw" width="1254" height="1254" ${i < 1 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" alt="${q(a.alt.en)}" data-alt-he="${q(a.alt.he || a.alt.en)}">
    <img class="b" src="${src(b.img, p)}" srcset="${set(b.img, p)}" sizes="(min-width: 900px) 56vw, 100vw" width="1254" height="1254" loading="lazy" decoding="async" alt="${q(b.alt.en)}" data-alt-he="${q(b.alt.he || b.alt.en)}">
  </a>
  <div class="cctxt">
    <p class="cck" ${EX(p.kind)}>${q(p.kind.en)}</p>
    <h2 class="ccn" id="n-${q(p.id)}" ${EX(p.name)}>${p.name.en}</h2>
    <p class="ccl" ${E(plain(p.line.en), plain(p.line.he || p.line.en))}>${q(plain(p.line.en))}</p>
    <ul class="ccm">${meta(p)}</ul>
    <div class="cca"><a class="btn solid" href="${r.piece(p.id)}" ${E("View the piece", "לצפייה בתכשיט")}>View the piece</a><a class="btn" href="${r.enquire(p.id)}" data-sel="${q(p.id)}" ${E("Enquire", "פנייה")}>Enquire</a></div>
  </div>
</article>`; };
  const special = p => { const a = p.shots[0];
    return `<li class="sp14" data-cat="${q(p.cat)}" data-tags="${q(tags(p))}" id="${q(p.id)}"><a href="${r.piece(p.id)}">
  <span class="sppic"><img src="${src(a.img, p)}" srcset="${set(a.img, p)}" sizes="(min-width: 900px) 30vw, 90vw" width="1254" height="1254" loading="lazy" decoding="async" alt="${q(a.alt.en)}" data-alt-he="${q(a.alt.he || a.alt.en)}"></span>
  <span class="spk" ${EX(p.kind)}>${q(p.kind.en)}</span><span class="spn" ${EX(p.name)}>${p.name.en}</span><span class="spl" ${E(plain(p.line.en), plain(p.line.he || p.line.en))}>${q(plain(p.line.en))}</span></a></li>`; };
  /* a collection's own opening, shown when the page is opened on it */
  const colHead = k => `<div class="col69" data-col="${k.id}" hidden><p class="col69k" ${E("Signature collection", "קולקציית חתימה")}>Signature collection</p><h1 class="col69n">${q(k.name)}</h1><p class="col69l" ${EX(k.line)}>${q(k.line.en)}</p></div>`;

  const PJ = he ? PAGE.jewellery.he : PAGE.jewellery, title = PJ.title, desc = PJ.desc, url = CANON + lpath(PAGE.jewellery.path);
  /* the list names each piece's own page; the pieces themselves are described there, once */
  const items = shown.map((p, i) => ({ "@type": "ListItem", "position": i + 1, "url": CANON + lpath("/jewellery/" + slug(p.id) + "/"), "name": pieceTitle(p.id) || pname(p) }));
  /* every view of this page (a kind, a collection) is the same list filtered, so all of them name this one address */
  const schema = ld([
    { "@type": "CollectionPage", "@id": url, "url": url, "name": title, "description": desc, "inLanguage": inLang(),
      "isPartOf": { "@id": SITE_ID }, "publisher": { "@id": ORG_ID }, "breadcrumb": { "@id": url + "#breadcrumb" },
      "mainEntity": { "@type": "ItemList", "numberOfItems": shown.length, "itemListElement": items } },
    Object.assign(crumbs([["SILAVU", "/"], [["Jewellery", "תכשיטים"], "/jewellery/"]]), { "@id": url + "#breadcrumb" }) ]);
  const css = fs.readFileSync(path.join(root, "src", "t14", "collection14.css"), "utf8") + fs.readFileSync(path.join(root, "src", "t14", "header14.css"), "utf8") + fs.readFileSync(path.join(root, "src", "t15", "clasp.css"), "utf8") + fs.readFileSync(new URL("./catalogue69.css", import.meta.url), "utf8");
  const js = fs.readFileSync(path.join(root, "src", "t14", "collection14.js"), "utf8").replace(/^[\s\S]*?var reduce =/, "(function () {\n  var reduce =") + fs.readFileSync(path.join(root, "src", "t15", "clasp.js"), "utf8") + '\nwindow.__clasp(document.getElementById("ch"));\n' + fs.readFileSync(new URL("./catalogue69.js", import.meta.url), "utf8") + SEL_JS(shown);
  const og = base + "/img/" + worn(sig[0]).img + "-1254.jpg";
  const head = `<meta charset="utf-8">
${langScript(he ? "he" : "en", HOME + "jewellery/", HOME + "he/jewellery/", R)}
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${q(title)}</title>
<meta name="description" content="${q(desc)}">
<meta name="robots" content="${ROBOTS}">
<link rel="canonical" href="${q(url)}">
${hreflang(CANON, PAGE.jewellery.path)}
<meta property="og:type" content="website"><meta property="og:site_name" content="SILAVU">${ogLocale()}<meta property="og:title" content="${q(title)}"><meta property="og:description" content="${q(desc)}"><meta property="og:url" content="${q(url)}"><meta property="og:image" content="${q(og)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${q(title)}"><meta name="twitter:description" content="${q(desc)}"><meta name="twitter:image" content="${q(og)}">
<meta name="theme-color" content="#000000">
<link rel="icon" href="${R}favicon.svg" type="image/svg+xml">
<link rel="preload" as="font" type="font/woff2" crossorigin href="${R}fonts/${jost}">
${schema}
<script>document.documentElement.classList.add("js");try{var l=localStorage.getItem("silavu-lang");if(l==="he"||l==="ar"){document.documentElement.lang=l;document.documentElement.dir="rtl";document.documentElement.setAttribute("data-lang",l);document.documentElement.setAttribute("data-ns","")}}catch(e){}</script>
<style>${FONTS(R, jost, jostx, urb, heb)}
${css}</style>`;
  const main = `${markDefs()}
<main id="main">
  <section class="ch14" aria-labelledby="ch">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${r.home}">SILAVU</a><i aria-hidden="true">/</i><a href="${r.jewellery}" class="crj" ${E("Jewellery", "תכשיטים")}>Jewellery</a><span class="crx" hidden><i aria-hidden="true">/</i><span aria-current="page"></span></span></nav>
    <div class="all69"><h1 id="ch" ${E("The SILAVU <em>collection</em>", "קולקציית <em>SILAVU</em>")}>The SILAVU <em>collection</em></h1>
    <p class="chl" ${E("Diamond bracelets, rings, necklaces and earrings in 18K gold, each signed by SILAVU and made to order by hand in Dubai.", "צמידים, טבעות, שרשראות ועגילים של יהלומים בזהב 18K, כל אחד חתום SILAVU ומיוצר לפי הזמנה בעבודת יד בדובאי.")}>Diamond bracelets, rings, necklaces and earrings in 18K gold, each signed by SILAVU and made to order by hand in Dubai.</p></div>
    ${COLLECTIONS.filter(k => k.pieces.some(id => shown.some(p => p.id === id))).map(colHead).join("")}
    <div class="chf" role="toolbar" aria-label="Show" data-aria-he="הצגה"><button type="button" class="chip on" data-f="all" aria-pressed="true" ${E("All", "הכל")}>All</button>${cats.map(k => `<button type="button" class="chip" data-f="${k.id}" aria-pressed="false" ${E(k.en, k.he)}>${k.en}</button>`).join("")}</div>
    <p class="cnt69" aria-live="polite"></p>
  </section>

  <section class="sig14" aria-label="The Signature" data-aria-he="החתימה">
    ${sig.map(chapter).join("\n")}
  </section>

  ${sp.length ? `<section class="spc14" aria-labelledby="ph">
    <h2 class="k14" id="ph" ${E("Special pieces", "תכשיטים מיוחדים")}>Special pieces</h2>
    <ul class="spgrid">${sp.map(special).join("")}</ul>
  </section>` : ""}
  <p class="none69" hidden ${E("Nothing here yet.", "עדיין אין כאן תכשיטים.")}>Nothing here yet.</p>

  <section class="mk14" aria-labelledby="mkh">
    ${markUse("mkmk")}
    <h2 id="mkh" ${E("Or one made <em>only for you.</em>", "או אחד שנוצר <em>רק בשבילכם.</em>")}>Or one made <em>only for you.</em></h2>
    <p ${E("Choose the stones, the carat, the size and the metal, and see your bracelet take shape before it is made.", "בחרו את האבנים, הקראט, המידה והמתכת, וראו את הצמיד שלכם מקבל צורה עוד לפני שהוא נוצר.")}>Choose the stones, the carat, the size and the metal, and see your bracelet take shape before it is made.</p>
    <div class="mka"><a class="btn solid" href="${r.build}" ${E("Design your bracelet", "עצבו צמיד")}>Design your bracelet</a><a class="btn" href="${r.viewing}" ${E("Book a private viewing", "לתיאום פגישה פרטית")}>Book a private viewing</a></div>
  </section>
</main>`;
  const page = wrap({ c, R, head, main, extraJs: js, PIECES });
  return he ? heHtmlTag(heText(page)) : page;
}

export const FONTS = (R, jost, jostx, urb, heb) => `@font-face{font-family:'Jost';font-style:normal;font-weight:300 600;font-display:swap;src:url(${R}fonts/${jost}) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:'Jost';font-style:normal;font-weight:300 600;font-display:swap;src:url(${R}fonts/${jostx}) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}
${heb ? `@font-face{font-family:'Silavu Hebrew';font-style:normal;font-weight:300 600;font-display:swap;src:url(${R}fonts/${heb}) format('woff2');unicode-range:U+0590-05FF,U+200C-2010,U+20AA,U+25CC,U+FB1D-FB4F}` : ""}
@font-face{font-family:'Silavu Name';font-style:normal;font-weight:500;font-display:swap;src:url(${R}fonts/${urb}) format('woff2');unicode-range:U+41,U+49,U+4c,U+53,U+55-56,U+61,U+69,U+6c,U+73,U+75-76}`;

/* an enquiry about one piece: the home page's form reads its selection from sessionStorage (silavu-sel) */
export const SEL_JS = shown => `
(function () {
  var P = ${JSON.stringify(Object.fromEntries(shown.map(p => [p.id, { p: p.plain || String(p.name.en).replace(/<[^>]+>/g, ""), ph: p.plainHe || String((p.name.he || p.name.en)).replace(/<[^>]+>/g, ""), r: ((p.specs || []).map(s => s[1].en).find(v => /^SLV/.test(v)) || "") }])))};
  document.addEventListener("click", function (e) { var a = e.target.closest("a[data-sel]"); if (!a) return; var x = P[a.getAttribute("data-sel")]; if (!x) return;
    try { sessionStorage.setItem("silavu-sel", JSON.stringify({ k: "piece", a: "viewing", p: x.p, ph: x.ph, r: x.r })); } catch (err) {} });
})();
`;
