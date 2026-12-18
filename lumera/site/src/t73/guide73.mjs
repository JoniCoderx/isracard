/* /guide73/: the Jewellery Guide preview for test73 (the house, 18 Dec 2026: "The current guide is informative but
   overwhelming … The visitor must understand what to do within three seconds"). First deliverable only:
   - the guide's home: a compact introduction and six destinations, in place of the ICON film;
   - bracelet size: wrist + ease = bracelet, drawn; the wrist typed first; measuring on screen kept as the secondary way;
   - diamond shapes: the shape turning in the existing viewer, with what the guide's own table says about it, and how
     large each shape looks at about 1 ct, drawn from that table.
   Everything else is the guide as /guide/ has it, copied with its links pointing at test73; the head of every page
   (title, description, canonical, hreflang, structured data), the guide's header, footer, calculators and internal
   links are kept. No measurement or figure is new: they are the guide's own (sizing.js, the comparison table). */
import fs from "node:fs";
import path from "node:path";

const SUB = "test73", G = "guide73";
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);

export function buildGuide73({ outDir, root }) {
  const from = path.join(outDir, "guide"), to = path.join(outDir, G); if (!fs.existsSync(from)) throw new Error("guide73: /guide/ not built");
  let n = 0;
  for (const f of walk(from)) { const dst = path.join(to, path.relative(from, f)); fs.mkdirSync(path.dirname(dst), { recursive: true });
    if (/\.(html|js|css|xml|json)$/.test(f)) fs.writeFileSync(dst, fs.readFileSync(f, "utf8").split("test69/").join(SUB + "/")); else fs.copyFileSync(f, dst); n++; }
  /* the diamond pictures: /guide/ points at guide/media/, which was never published (they live in guide02/media/,
     so /guide/'s shape pictures are missing today); the preview carries its own copy */
  const media = root && path.join(root, "public", "guide02", "media");
  if (media && fs.existsSync(media)) fs.cpSync(media, path.join(to, "media"), { recursive: true });
  fs.writeFileSync(path.join(to, "assets", "g73.css"), CSS);
  /* without a builder that sent the reader, "Design your bracelet" opens test73's builder in the page's language */
  { const sj = path.join(to, "js", "sizing.js"), x = "new URL(`test73/?wrist=${bw}#build`, ctx.site)"; let t = fs.readFileSync(sj, "utf8");
    if (t.split(x).length !== 2) throw new Error("guide73: sizing.js default link"); fs.writeFileSync(sj, t.replace(x, "new URL(`test73/${document.documentElement.lang === \"he\" ? \"he/\" : \"\"}?wrist=${bw}#build`, ctx.site)")); }
  for (const he of [false, true]) {
    page(path.join(to, he ? "he/index.html" : "index.html"), (h, R) => home(h, R, he));
    page(path.join(to, he ? "he/bracelet-size/index.html" : "bracelet-size/index.html"), (h, R) => bracelet(h, R, he));
    page(path.join(to, he ? "he/diamonds/index.html" : "diamonds/index.html"), (h, R) => diamonds(h, R, he));
  }
  console.log(`guide73: ${n} files of the guide, the home, bracelet size and diamond shapes redesigned`);
}

function page(file, fn) {
  let h = fs.readFileSync(file, "utf8");
  const m = h.match(/<link rel="stylesheet" href="((?:\.\.?\/)*)assets\/g\.css">/); if (!m) throw new Error("guide73: g.css link in " + file);
  const A = m[1] || "./", R = A + "../"; /* A: the guide's root from this page; R: the site's root */
  h = h.replace(m[0], m[0] + `\n<link rel="stylesheet" href="${A}assets/g73.css">`);
  fs.writeFileSync(file, fn(h, R, A));
}
const cut = (h, a, b, by, f) => { const i = h.indexOf(a); const j = b ? h.indexOf(b, i) : -1; if (i < 0 || (b && j < 0)) throw new Error("guide73: " + f + ": " + a.slice(0, 40)); return h.slice(0, i) + by + (b ? h.slice(j) : ""); };
const arrow = '<svg viewBox="0 0 22 10" aria-hidden="true"><path d="M0 5h21M16.5 .8 21 5l-4.5 4.2"/></svg>';

/* ---------- the home ---------- */
function home(h, R, he) {
  const T = (e, x) => he ? x : e;
  const img = (src, w, ht, alt, pos = "50% 50%") => `<img src="${R}${src}" width="${w}" height="${ht}" alt="${alt}" loading="lazy" decoding="async" style="object-position:${pos}">`;
  const care = `<svg class="g73-ill" viewBox="0 0 400 500" role="img" aria-label="${T("A ring resting on a soft cloth beside a small bowl of water and a soft brush", "טבעת על בד רך, ליד קערית מים ומברשת רכה")}"><defs><linearGradient id="g73c" x1="0" x2="1"><stop offset="0" stop-color="#e9cf98"/><stop offset="1" stop-color="#b8925a"/></linearGradient><radialGradient id="g73v" cx=".5" cy=".42" r=".7"><stop offset="0" stop-color="#1c1813"/><stop offset="1" stop-color="#050505"/></radialGradient></defs>
<rect width="400" height="500" fill="url(#g73v)"/>
<g fill="none" stroke="url(#g73c)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
<path d="M58 352c40-22 92-30 146-24 52 6 98 22 140 18l-16 52c-46 6-92-10-140-14-50-4-98 2-140 22z" opacity=".55"/>
<path d="M74 374c44-14 92-18 140-12M90 392c40-10 84-12 126-6" opacity=".35"/>
<ellipse cx="270" cy="300" rx="62" ry="16"/><path d="M208 300c4 34 28 52 62 52s58-18 62-52"/><path d="M226 300c10 6 26 9 44 9s34-3 44-9" opacity=".5"/>
<path d="M250 292c6-3 14-4 20-4" opacity=".6"/>
<ellipse cx="150" cy="318" rx="34" ry="11"/><path d="M118 316c2-14 14-24 32-24s30 10 32 24"/><path d="M142 292l8-18 8 18"/><path d="M146 285h8"/>
<path d="M96 244l92-62M188 182l14-10c6-4 14-2 16 4l2 4c2 6-2 12-8 14l-16 6" /><path d="M100 250l-12 8M108 254l-10 10M116 256l-6 12" opacity=".7"/>
</g></svg>`;
  const D = [
    ["ring-size/", T("Ring Size", "מידת טבעת"), T("Find your size at home.", "מוצאים את המידה בבית."), img("models/ring-900.jpg", 900, 1125, T("A hand resting against a cheek, a fine diamond ring on one finger", "יד על הלחי, טבעת יהלום עדינה על האצבע"), "62% 58%")],
    ["bracelet-size/", T("Bracelet Size", "מידת צמיד"), T("Measure your wrist, get the length.", "מודדים את פרק היד, מקבלים את האורך."), img("img/cadence-worn-900.jpg", 900, 900, T("A hand at the collar, a diamond tennis bracelet on the wrist", "יד ליד הצווארון, צמיד טניס יהלומים על פרק היד"), "72% 78%")],
    ["diamonds/", T("Diamonds", "יהלומים"), T("Shapes, carats and the 4Cs, simply.", "צורות, קראטים וארבעת ה־C, בפשטות."), img("cuts13/round-600.webp", 600, 600, T("A round brilliant diamond seen from above", "יהלום עגול מלוטש, במבט מלמעלה")).replace("<img ", '<img class="g73-whole" ')],
    ["gemstones/", T("Gemstones", "אבני חן"), T("Colour, hardness and care, stone by stone.", "צבע, קשיות וטיפול, אבן אחר אבן."), img("img/blush-macro-900.jpg", 900, 900, T("Pink emerald-cut gemstones set around a rose-gold band", "אבני חן ורודות בחיתוך אמרלד סביב טבעת זהב אדום"))],
    ["gold/", T("Gold", "זהב"), T("Karats and colours, side by side.", "קראטים וצבעים, זה לצד זה."), img("img/promise-macro-900.jpg", 900, 900, T("A sculpted yellow-gold ring", "טבעת זהב צהוב מפוסלת"))],
    ["jewellery-care/", T("Jewellery Care", "טיפול בתכשיטים"), T("Short steps for every material.", "צעדים קצרים לכל חומר."), care],
  ];
  const cards = D.map(([href, t, d, fig], i) => `<li><a class="g73-card" href="./${href}"><span class="g73-fig">${fig}</span><span class="g73-meta"><span class="g73-n g-num">0${i + 1}</span><span class="g73-t">${t}</span></span><span class="g73-d">${d}</span></a></li>`).join("\n");
  const intro = `<section class="g73-intro g-wrap" aria-labelledby="g73-h"><p class="g-k">SILAVU</p><h1 class="g73-h1" id="g73-h">${T("The Jewellery Guide", "המדריך לתכשיטים")}</h1><p class="g73-q">${T("What would you like to discover?", "מה תרצו לגלות?")}</p></section>
<section class="g73-dest g-wrap" aria-label="${T("Guide destinations", "נושאי המדריך")}"><ul class="g73-grid" role="list">
${cards}
</ul></section>
`;
  return cut(h, '<section class="hm-hero"', '<section class="g-sec hm-q"', intro, "home");
}

/* ---------- bracelet size ---------- */
function bracelet(h, R, he) {
  const T = (e, x) => he ? x : e;
  /* wrist + ease = bracelet: the guide's own example (a 16 cm wrist, comfortable ease 1.5–2 cm, 17.5–18 cm) */
  const eq = `<figure class="g73-eq" aria-label="${T("Your wrist, plus a little ease, gives the bracelet length", "פרק היד, ועוד מעט מרווח, נותנים את אורך הצמיד")}">
<div class="g73-eqi"><svg viewBox="0 0 200 120" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M0 41C30 40 62 41 88 45C104 41 122 35 140 35C156 35 170 39 182 45C192 50 198 56 196 61C194 66 186 66 178 63C168 60 160 60 152 62C158 66 166 72 170 79C173 85 168 89 162 86C152 80 142 74 130 72C120 76 108 79 96 79C64 81 32 84 0 86" stroke="rgba(243,237,226,.62)" stroke-width="1.5"/>
<path d="M140 50C150 51 160 54 170 58M128 44C134 46 140 48 146 52" stroke="rgba(243,237,226,.28)" stroke-width="1.1"/>
<path d="M86 45C82 54 82 70 88 80" stroke="#e9cf98" stroke-width="6" opacity=".95"/>
<path d="M100 43C96 52 96 70 102 79" stroke="#e9cf98" stroke-width="6" opacity=".45"/>
<path d="M86 45C90 43 96 43 100 43M88 80C92 81 98 80 102 79" stroke="#e9cf98" stroke-width="6" opacity=".7"/>
<path d="M88 80C90 90 86 102 80 112" stroke="#e9cf98" stroke-width="6" opacity=".95"/>
<g stroke="#14110c" stroke-width="1">${[0,1,2,3,4,5,6].map(k=>`<path d="M${(83+k*0.2).toFixed(1)} ${(50+k*4.4).toFixed(1)}h5"/>`).join("")}<path d="M87 88h4M85 96h4M83 104h4"/></g>
</g></svg>
<p class="g73-eqk">${T("Your wrist", "פרק היד שלכם")}</p><p class="g73-eqv g-num" dir="ltr">16 <em>cm</em></p><p class="g73-eqs">${T("Measured around the wrist, just above the bone", "נמדד סביב פרק היד, ממש מעל העצם")}</p></div>
<div class="g73-eqo" aria-hidden="true">+</div>
<div class="g73-eqi"><svg viewBox="0 0 160 120" aria-hidden="true"><g fill="none" stroke="#e9cf98" stroke-linecap="round" stroke-width="1.4"><path d="M44 60h72" stroke-dasharray="3 5" opacity=".8"/><path d="M44 50v20M116 50v20"/><path d="M52 60l-8-6M52 60l-8 6M108 60l8-6M108 60l8 6" opacity=".7"/></g></svg>
<p class="g73-eqk">${T("A little ease", "מעט מרווח")}</p><p class="g73-eqv g-num" dir="ltr">1.5–2 <em>cm</em></p><p class="g73-eqs">${T("For a comfortable fit. Snug or loose changes it.", "להתאמה נוחה. צמוד או רפוי משנים אותו.")}</p></div>
<div class="g73-eqo" aria-hidden="true">=</div>
<div class="g73-eqi g73-eqr"><svg viewBox="0 0 160 120" aria-hidden="true"><g fill="none" stroke-linecap="round"><path d="M18 66h124" stroke="rgba(243,237,226,.18)" stroke-width="10"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${(24 + i * 8.6).toFixed(1)}" cy="66" r="3.4" fill="#f3ede2" opacity=".92"/>`).join("")}<rect x="134" y="61" width="12" height="10" rx="2" stroke="#e9cf98" stroke-width="1.3"/><path d="M18 46h128M18 40v12M146 40v12" stroke="#e9cf98" stroke-width="1.3"/></g></svg>
<p class="g73-eqk">${T("Bracelet length", "אורך הצמיד")}</p><p class="g73-eqv g-num" dir="ltr">17.5–18 <em>cm</em></p><p class="g73-eqs">${T("The finished piece, end to end", "התכשיט המוגמר, מקצה לקצה")}</p></div>
</figure>`;
  const head = h.match(/<header class="g-wrap sz-hero">([\s\S]*?)<\/header>/); if (!head) throw new Error("guide73: bracelet hero");
  const h1 = head[1].match(/<h1[\s\S]*?<\/h1>/)[0];
  const hero = `<header class="g-wrap sz-hero g73-szhero"><p class="g-k">${T("Bracelet size", "מידת צמיד")}</p>${h1}<p class="g73-lede">${T("Measure around your wrist. We add the right ease for the bracelet.", "מודדים את ההיקף של פרק היד, ואנחנו מוסיפים את המרווח הנכון לצמיד.")}</p>${eq}<a class="g73-start" href="#studio">${T("Enter your wrist size", "הזינו את מידת פרק היד")}${arrow}</a></header>`;
  h = h.replace(head[0], hero);
  /* the instrument: typing the wrist comes first; measuring on screen (and its calibration) is the second way */
  h = h.replace('<div class="sz-seg sz-modes" role="tablist"', `<p class="g73-alt">${T("No tape measure?", "אין סרט מדידה?")}</p><div class="sz-seg sz-modes" role="tablist"`);
  return h;
}

/* ---------- diamond shapes ---------- */
function diamonds(h, R, he) {
  const T = (e, x) => he ? x : e;
  const head = h.match(/<header class="g-wrap dl-head dl-head-main">([\s\S]*?)<\/header>/); if (!head) throw new Error("guide73: diamonds head");
  const h1 = head[1].match(/<h1[\s\S]*?<\/h1>/)[0];
  h = h.replace(head[0], `<header class="g-wrap dl-head dl-head-main g73-dhead"><p class="g-k">${T("Diamond shapes", "צורות יהלום")}</p>${h1}<p class="g73-lede">${T("Twelve classic shapes. Choose one to see it turn, how large it looks and how it is cut.", "שתים־עשרה צורות קלאסיות. בחרו אחת וראו אותה מסתובבת, כמה גדולה היא נראית ואיך היא מלוטשת.")}</p></header>`);
  /* the guide's comparison table, read once: what is shown for the chosen shape, and the 1 ct sizes */
  const tbl = h.match(/<table class="g-table dl-ctable">([\s\S]*?)<\/table>/); if (!tbl) throw new Error("guide73: shape table");
  const ths = [...tbl[1].match(/<thead>([\s\S]*?)<\/thead>/)[1].matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map(m => m[1].replace(/<[^>]+>/g, "").trim());
  const rows = [...tbl[1].matchAll(/<tr><th scope="row"><a href="[^"]*diamonds\/([\w-]+)\/">([^<]+)<\/a><\/th>((?:<td>[\s\S]*?<\/td>)+)<\/tr>/g)].map(m => {
    const td = [...m[3].matchAll(/<td>([\s\S]*?)<\/td>/g)].map(x => x[1].replace(/<[^>]+>/g, "").trim());
    const key = m[1] === "emerald-cut" ? "emerald" : m[1]; const pct = +(td[2].match(/(\d+)%/) || [0, 0])[1];
    return { key, slug: m[1], name: m[2], fam: td[0], lw: td[1], area: td[2], bow: td[3], pct }; });
  if (rows.length !== 12 || rows.some(r => !r.pct)) throw new Error("guide73: shape table rows " + rows.length);
  const ix = {}; for (const m of h.matchAll(/<a href="[^"]*diamonds\/([\w-]+)\/"><img[^>]*><span class="dl-ix-n">[^<]*<\/span><span class="dl-ix-d">([^<]*)<\/span>/g)) ix[m[1] === "emerald-cut" ? "emerald" : m[1]] = m[2];
  const data = Object.fromEntries(rows.map(r => [r.key, { n: r.name, f: r.fam, lw: r.lw, a: r.area, b: r.bow, d: ix[r.key] || "", u: r.slug }]));
  /* the chosen shape, in words (beside the viewer) */
  const facts = `<div class="g-wrap g73-facts" aria-live="polite"><p class="g73-fn" data-f="n">${rows[0].name}</p><p class="g73-fd" data-f="d">${ix.round || ""}</p>
<dl class="g73-fl"><div><dt>${ths[1]}</dt><dd data-f="f">${rows[0].fam}</dd></div><div><dt>${ths[2]}</dt><dd dir="ltr" data-f="lw">${rows[0].lw}</dd></div><div><dt>${ths[3]}</dt><dd dir="ltr" data-f="a">${rows[0].area}</dd></div><div><dt>${ths[4]}</dt><dd data-f="b">${rows[0].bow}</dd></div></dl></div>`;
  /* how large each looks at about 1 ct: each picture's width follows the square root of its face-up area */
  const base = 92, strip = `<section class="g-sec g-wrap g73-size" aria-labelledby="g73-sz"><p class="g-k">${T("At about one carat", "בכקראט אחד")}</p><h2 class="g-h2" id="g73-sz">${T("How large each shape looks", "כמה גדולה כל צורה נראית")}</h2>
<ul class="g73-sz" role="list">${rows.map(r => `<li><button type="button" data-g73-shape="${r.key}" aria-label="${r.name}: ${r.area}"><span class="g73-szi"><img src="../${he ? "../" : ""}media/diamonds/${r.key === "emerald" ? "emerald" : r.key}-300.webp" alt="" width="300" height="300" loading="lazy" decoding="async" style="width:${(base * Math.sqrt(r.pct / 100)).toFixed(1)}px"></span><span class="g73-szn">${r.name}</span><span class="g73-szp g-num" dir="ltr">${r.pct}%</span></button></li>`).join("")}</ul>
<p class="g-small g73-sznote">${T("Approximate face-up area, compared with a round brilliant of the same weight, from typical proportions. Real stones vary.", "שטח נראה בקירוב, בהשוואה ליהלום עגול באותו משקל, לפי פרופורציות טיפוסיות. אבנים אמיתיות משתנות.")}</p></section>`;
  const dvEnd = h.indexOf('<div class="g-wrap dl-more">'); if (dvEnd < 0) throw new Error("guide73: dl-more");
  h = h.slice(0, dvEnd) + facts + h.slice(dvEnd);
  const famSec = h.indexOf('<section class="g-sec g-wrap"><p class="g-k">The twelve shapes</p>') >= 0 ? h.indexOf('<section class="g-sec g-wrap"><p class="g-k">The twelve shapes</p>') : h.search(/<section class="g-sec g-wrap"><p class="g-k">[^<]*<\/p><h2 class="g-h2">[^<]*<\/h2><ul class="dl-index">/);
  if (famSec < 0) throw new Error("guide73: shape index");
  h = h.slice(0, famSec) + strip + h.slice(famSec);
  /* the full table: kept, one tap away */
  const tw = h.match(/<div class="g-table-wrap"><table class="g-table dl-ctable">[\s\S]*?<\/table><\/div>/)[0];
  h = h.replace(tw, `<details class="g73-more"><summary>${T("All twelve shapes, side by side", "כל שתים־עשרה הצורות, זו לצד זו")}</summary>${tw}</details>`);
  h = h.replace("</body>", `<script>(function(){var D=${JSON.stringify(data).replace(/</g, "\\u003c")};
var f=document.querySelector(".g73-facts");if(!f)return;function show(k){var d=D[k];if(!d)return;[].forEach.call(f.querySelectorAll("[data-f]"),function(e){var v=d[e.getAttribute("data-f")];if(v!=null)e.textContent=v});[].forEach.call(document.querySelectorAll("[data-g73-shape]"),function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-g73-shape")===k))})}
var g=document.querySelector(".dv-shapes");if(g){new MutationObserver(function(){var c=g.querySelector('[aria-checked="true"]');if(c)show(c.getAttribute("data-dv-shape"))}).observe(g,{attributes:true,subtree:true,attributeFilter:["aria-checked"]});var c0=g.querySelector('[aria-checked="true"]');if(c0)show(c0.getAttribute("data-dv-shape"))}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-g73-shape]");if(!b)return;var k=b.getAttribute("data-g73-shape"),c=g&&g.querySelector('[data-dv-shape="'+k+'"]');if(c){c.click();var v=document.querySelector(".dl-view");if(v)v.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})}else show(k)});})();</script>
</body>`);
  return h;
}

const CSS = `/* guide73: the first redesigned pages (home, bracelet size, diamond shapes) */
.g73-intro{padding-top:clamp(18px,3.4vw,44px);padding-bottom:clamp(16px,2.4vw,28px)}
.g73-h1{margin:8px 0 0;font:300 clamp(34px,4.6vw,60px)/1.04 var(--g-serif,Jost),Jost,sans-serif;letter-spacing:.01em;color:var(--g-ink,#f3ede2)}
.g73-q{margin:12px 0 0;font:300 clamp(17px,1.6vw,21px)/1.45 Jost,sans-serif;color:rgba(243,237,226,.72)}
[lang="he"] .g73-q,[lang="he"] .g73-h1{font-family:Heebo,Jost,sans-serif}
.g73-dest{padding-bottom:clamp(48px,7vw,96px)}
.g73-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(14px,2vw,28px)}
@media (max-width:760px){.g73-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 12px}.g73-fig{aspect-ratio:1/1}}
.g73-fig img.g73-whole{object-fit:contain;padding:9%;background:#050505}
.g73-card{display:flex;flex-direction:column;gap:10px;color:inherit;text-decoration:none;border-radius:2px;outline-offset:6px}
.g73-card:focus-visible{outline:1px solid #e9cf98}
.g73-fig{position:relative;display:block;aspect-ratio:5/4;overflow:hidden;background:#0b0a09;border:1px solid rgba(243,237,226,.08)}
.g73-fig img,.g73-fig svg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .5s cubic-bezier(.2,.8,.2,1)}
@media (hover:hover){.g73-card:hover .g73-fig img,.g73-card:hover .g73-fig svg{transform:scale(1.035)}.g73-card:hover .g73-t{color:#e9cf98}}
.g73-meta{display:flex;align-items:baseline;gap:10px}
.g73-n{font:400 11px/1 Jost,sans-serif;letter-spacing:.18em;color:#c9a878}
.g73-t{font:300 clamp(17px,1.7vw,22px)/1.2 Jost,sans-serif;color:#f3ede2;transition:color .15s ease}
.g73-d{font:300 14px/1.45 Jost,sans-serif;color:rgba(243,237,226,.62)}
[lang="he"] .g73-t,[lang="he"] .g73-d{font-family:Heebo,Jost,sans-serif}
@media (max-width:760px){.g73-t{font-size:16px}.g73-d{font-size:13px}.g73-meta{gap:8px}}
.g73-ill{display:block}
@media (prefers-reduced-motion:reduce){.g73-fig img,.g73-fig svg{transition:none}}
/* bracelet size */
.g73-szhero{display:block!important;padding-bottom:clamp(24px,4vw,48px)}
.g73-szhero .g-h1{max-width:none}
.g73-lede{margin:12px 0 0;max-width:46ch;font:300 clamp(16px,1.4vw,19px)/1.5 Jost,sans-serif;color:rgba(243,237,226,.78)}
[lang="he"] .g73-lede{font-family:Heebo,Jost,sans-serif}
.g73-eq{margin:clamp(22px,3vw,36px) 0 0;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1.15fr);align-items:start;gap:clamp(8px,1.6vw,22px);max-width:980px}
.g73-eqi{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;padding:16px 10px 18px;border:1px solid rgba(243,237,226,.1);background:linear-gradient(180deg,rgba(233,207,152,.04),transparent)}
.g73-eqr{border-color:rgba(233,207,152,.38)}
.g73-eqi svg{width:min(100%,150px);height:auto}
.g73-eqo{align-self:center;font:200 30px/1 Jost,sans-serif;color:#c9a878;margin-top:-40px}
.g73-eqk{margin:4px 0 0;font:400 10.5px/1.3 Jost,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#c9a878}
[lang="he"] .g73-eqk{letter-spacing:.04em;font-family:Heebo,Jost,sans-serif;font-size:12.5px}
.g73-eqv{margin:2px 0 0;font:300 clamp(22px,2.4vw,30px)/1.1 Jost,sans-serif;color:#f3ede2;white-space:nowrap}
.g73-eqv em{font-style:normal;font-size:.55em;color:rgba(243,237,226,.62);margin-inline-start:2px}
.g73-eqs{margin:4px 0 0;font:300 13px/1.4 Jost,sans-serif;color:rgba(243,237,226,.6);max-width:24ch}
[lang="he"] .g73-eqs{font-family:Heebo,Jost,sans-serif}
@media (max-width:760px){.g73-eq{grid-template-columns:minmax(0,1.15fr) 10px minmax(0,.85fr) 10px minmax(0,1.1fr);gap:4px}.g73-eqi{padding:10px 4px 12px;gap:2px}.g73-eqi svg{width:100%}.g73-eqo{font-size:18px;margin-top:-10px}
 .g73-eqk{font-size:9px;letter-spacing:.14em}.g73-eqv{font-size:17px}.g73-eqs{font-size:10.5px;line-height:1.35}[lang="he"] .g73-eqk{font-size:11px}}
.g73-start{display:inline-flex;align-items:center;gap:14px;margin-top:clamp(20px,3vw,30px);min-height:48px;padding:0 28px;border-radius:999px;background:#f3ede2;color:#0b0a09;text-decoration:none;font:400 11px/1 Jost,sans-serif;letter-spacing:.24em;text-transform:uppercase;transition:background-color .2s ease}
.g73-start:hover{background:#e9cf98}.g73-start:active{transform:scale(.97)}
.g73-start svg{width:22px;height:10px;fill:none;stroke:currentColor;stroke-width:1}
[dir="rtl"] .g73-start svg{transform:scaleX(-1)}
[lang="he"] .g73-start{letter-spacing:.04em;font-family:Heebo,Jost,sans-serif;font-size:13px}
.g73-szhero .sz-jump{display:none}
.sz-wstage{display:flex;flex-direction:column}
.sz-wstage>.sz-wdial{order:0}.sz-wstage>[data-pane="type"]{order:1}.sz-wstage>.g73-alt{order:2}.sz-wstage>.sz-modes{order:3}.sz-wstage>[data-pane="rule"]{order:4}
.g73-alt{margin:22px 0 6px;font:300 13px/1.4 Jost,sans-serif;color:rgba(243,237,226,.55)}
[lang="he"] .g73-alt{font-family:Heebo,Jost,sans-serif}
.sz-studio:has([data-pane="rule"][hidden]) .sz-calbar{display:none}
@media (max-width:760px){.sz-wdial{max-width:240px;margin-inline:auto}}
/* diamond shapes */
.g73-dhead{padding-bottom:12px}
.g73-facts{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:8px 40px;align-items:start;padding-top:22px;padding-bottom:6px}
.g73-fn{margin:0;font:300 clamp(24px,2.6vw,34px)/1.1 Jost,sans-serif;color:#f3ede2}
.g73-fd{margin:6px 0 0;font:300 15px/1.5 Jost,sans-serif;color:rgba(243,237,226,.72);grid-column:1}
.g73-fl{grid-column:2;grid-row:1/span 2;margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 24px}
.g73-fl dt{font:400 10.5px/1.3 Jost,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#c9a878}
.g73-fl dd{margin:4px 0 0;font:300 16px/1.35 Jost,sans-serif;color:#f3ede2}
[lang="he"] .g73-fl dt{letter-spacing:.03em;font-size:12px}
[lang="he"] .g73-fn,[lang="he"] .g73-fd,[lang="he"] .g73-fl dt,[lang="he"] .g73-fl dd{font-family:Heebo,Jost,sans-serif}
@media (max-width:760px){.g73-facts{grid-template-columns:1fr}.g73-fl{grid-column:1;grid-row:auto;margin-top:10px}}
.g73-sz{list-style:none;margin:18px 0 0;padding:0;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:18px 10px}
@media (max-width:760px){.g73-sz{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px 6px}.g73-szi{height:96px!important}.g73-sz button{padding:6px 2px}}
.g73-sz button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px;width:100%;padding:10px 4px;border-radius:2px;text-align:center}
.g73-sz button:focus-visible{outline:1px solid #e9cf98}
.g73-sz button[aria-pressed="true"]{background:rgba(233,207,152,.07);box-shadow:inset 0 -1px 0 #c9a878}
.g73-szi{height:124px;display:flex;align-items:center;justify-content:center}
.g73-szi img{height:auto;max-width:none;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5))}
.g73-szn{font:300 13px/1.3 Jost,sans-serif;color:rgba(243,237,226,.78)}
.g73-szp{font:400 12px/1 Jost,sans-serif;letter-spacing:.06em;color:#c9a878}
[lang="he"] .g73-szn{font-family:Heebo,Jost,sans-serif}
.g73-sznote{margin-top:14px}
.g73-more{margin-top:10px;border-top:1px solid rgba(243,237,226,.12)}
.g73-more>summary{cursor:pointer;list-style:none;padding:16px 0;font:400 11px/1.3 Jost,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#f3ede2}
.g73-more>summary::-webkit-details-marker{display:none}
.g73-more>summary::after{content:"+";float:inline-end;color:#c9a878;font-size:16px;line-height:1}
.g73-more[open]>summary::after{content:"\\2212"}
[lang="he"] .g73-more>summary{letter-spacing:.04em;font-family:Heebo,Jost,sans-serif;font-size:13px}
`;
