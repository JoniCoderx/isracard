/* guide73, one shared pass over every guide page (88, English and Hebrew): the site's way home, a menu,
   simple breadcrumbs, one drawn illustration per main topic, long reading folded away, a plainer home.
   Applied once to all pages after buildGuide73's own page changes; nothing here is per-page markup. */
import fs from "node:fs";
import path from "node:path";

const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);

export function shell73(to, root) {
  /* SILAVU Satin Color: the six home illustrations (public/guide73/satin), inlined; css and deferred js on the two home pages only */
  const sd = root && path.join(root, "public", "guide73", "satin"), SAT = {};
  if (sd && fs.existsSync(sd)) { for (const k of ["ring-size", "bracelet-size", "diamonds", "gemstones", "gold", "care"]) SAT[k] = fs.readFileSync(path.join(sd, k + ".svg"), "utf8").trim();
    fs.copyFileSync(path.join(sd, "satin.css"), path.join(to, "assets", "satin.css")); fs.copyFileSync(path.join(sd, "satin.js"), path.join(to, "assets", "satin.js"));
    fs.mkdirSync(path.join(to, "satin"), { recursive: true }); for (const k of Object.keys(SAT)) fs.copyFileSync(path.join(sd, k + ".svg"), path.join(to, "satin", k + ".svg")); }
  let n = 0;
  for (const f of walk(to)) {
    if (!f.endsWith(".html")) continue;
    let h = fs.readFileSync(f, "utf8"); if (!h.includes('<header class="g-top">')) continue;
    const m = h.match(/<link rel="stylesheet" href="((?:\.\.?\/)*)assets\/g\.css">/); if (!m) continue;
    const A = m[1] || "./", R = A + "../", he = /<html[^>]*lang="he"/.test(h);
    const rel = path.relative(to, f).replace(/\\/g, "/").replace(/^he\//, "").replace(/index\.html$/, "");
    if (!h.includes("assets/g73.css")) h = h.replace(m[0], m[0] + `\n<link rel="stylesheet" href="${A}assets/g73.css">`);
    h = chrome(h, A, R, he);
    h = h.replace(/(<p class="g-k[^"]*">)\s*(?:Chapter|פרק)\s*\d+\s*·\s*/g, "$1"); /* chapter numbers go with the numbered row */
    if (rel === "bracelet-size/") h = h.replace(/(<nav class="g-crumbs"[\s\S]*?)<li><a href="[^"]*ring-size\/">[^<]*<\/a><\/li>([\s\S]*?<\/nav>)/, "$1$2");
    h = how(h, rel, he);
    h = fold(h, rel);
    if (rel === "") h = satin(homeTidy(h, he), SAT, A);
    fs.writeFileSync(f, h); n++;
  }
  fs.appendFileSync(path.join(to, "assets", "g73.css"), CSS);
  console.log(`guide73: shared header, menu and illustrations on ${n} pages`);
}

/* ---------- header, menu, breadcrumbs ---------- */
function chrome(h, A, R, he) {
  const T = (e, x) => he ? x : e, site = R + "test73/" + (he ? "he/" : ""), g = A + (he ? "he/" : ""); /* g: this language's guide root */
  /* the numbered chapter row goes: the menu and the breadcrumbs carry the chapters now */
  h = h.replace(/\s*<nav class="g-ch"[\s\S]*?<\/nav>/, "");
  /* the logo returns to the main site, in the page's language */
  h = h.replace(/<a class="g-brand" href="[^"]*" aria-label="[^"]*">([\s\S]*?)<span class="g-sub">[^<]*<\/span><\/a>/,
    (x, inner) => `<a class="g-brand" href="${site}" aria-label="${T("SILAVU, home", "SILAVU, דף הבית")}">${inner}</a>`);
  const L = (href, t) => `<li><a href="${href}">${t}</a></li>`;
  const menu = `<details class="g73-nav"><summary aria-label="${T("Menu", "תפריט")}"><i aria-hidden="true"></i><span>${T("Menu", "תפריט")}</span></summary><div class="g73-navp">
<div><p class="g73-navk">SILAVU</p><ul role="list">${L(site, T("Home", "דף הבית"))}${L(site + "jewellery/", T("Collections", "קולקציות"))}${L(site + "#build", T("Design yours", "עצבו בעצמכם"))}${L(site + "about/", T("About", "אודות"))}${L(site + "?for=viewing#concierge", T("Book a private viewing", "פגישה פרטית"))}</ul></div>
<div><p class="g73-navk">${T("The Guide", "המדריך")}</p><ul role="list">${L(g, T("All topics", "כל הנושאים"))}${L(g + "ring-size/", T("Ring size", "מידת טבעת"))}${L(g + "bracelet-size/", T("Bracelet size", "מידת צמיד"))}${L(g + "diamonds/", T("Diamonds", "יהלומים"))}${L(g + "gemstones/", T("Gemstones", "אבני חן"))}${L(g + "gold/", T("Gold", "זהב"))}${L(g + "jewellery-care/", T("Jewellery care", "טיפול בתכשיטים"))}</ul></div>
</div></details>`;
  h = h.replace('<div class="g-tools">', `<div class="g-tools">\n    ${menu}`);
  /* a visible way back, then the breadcrumbs */
  h = h.replace('<nav class="g-crumbs" aria-label="', `<div class="g73-crow g-wrap"><a class="g73-back" href="${site}"><span aria-hidden="true">${he ? "→" : "←"}</span> ${T("Back to SILAVU", "חזרה ל־SILAVU")}</a></div>\n<nav class="g-crumbs" aria-label="`);
  if (!h.includes("g73-navjs")) h = h.replace("</body>", `<script id="g73-navjs">(function(){var d=document.querySelector(".g73-nav");if(!d)return;
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&d.open){d.open=false;d.querySelector("summary").focus()}});
document.addEventListener("click",function(e){if(d.open&&!d.contains(e.target))d.open=false});})();</script>\n</body>`);
  return h;
}

/* ---------- one illustration, one action, one short line ---------- */
const P = (d, c = "d") => `<path class="${c}" pathLength="1" d="${d}"/>`;
const ART = {
  ring: `<svg viewBox="0 0 400 220" aria-hidden="true" class="g73-art">
<g class="f">${P("M40 92h250c22 0 34 12 34 28s-12 28-34 28H40", "f")}${P("M296 104c8 4 12 10 12 16", "f")}</g>
${P("M150 84c-14 0-20 16-20 36s6 36 20 36 20-16 20-36-6-36-20-36z")}${P("M170 112l46-40h68")}
<g class="m">${P("M284 66v12", "s")}${P("M240 60h44", "s")}</g>
<text x="262" y="50" class="lbl">mm</text></svg>`,
  wrist: `<svg viewBox="0 0 400 220" aria-hidden="true" class="g73-art">
${P("M30 84c60-6 130-10 190-4 30 3 52 10 70 6 24-6 52-4 76 8M30 152c60 6 130 8 190 2 34-4 60 4 86 2 22-2 44-8 64-18", "f")}
${P("M196 74c-16 0-24 22-24 46s8 46 24 46 24-22 24-46-8-46-24-46z")}${P("M172 104c-6 2-6 30 0 32", "s")}
<g class="m">${P("M220 120h70", "s")}${P("M290 112l10 8-10 8", "s")}</g></svg>`,
  cut: `<svg viewBox="0 0 400 220" aria-hidden="true" class="g73-art">
${P("M120 86l34-30h92l34 30-80 108z")}${P("M120 86h160M154 56l18 30 28-30 28 30 18-30M172 86l28 108 28-108", "f")}
<g class="m">${P("M176 10l18 76 40 46-26 62", "s")}${P("M208 194l-18-58 30-50 6-76", "s")}</g></svg>`,
  gold: `<svg viewBox="0 0 400 220" aria-hidden="true" class="g73-art">
${Array.from({ length: 24 }, (_, i) => `<rect class="${i < 18 ? "k" : "f"}" x="${56 + i * 12}" y="96" width="8" height="36" rx="1.5" style="--i:${i}"/>`).join("")}
${P("M56 150h284", "f")}${P("M56 146v8M272 146v8M340 146v8", "f")}
<text x="56" y="176" class="lbl">0</text><text x="262" y="176" class="lbl">18</text><text x="332" y="176" class="lbl">24</text></svg>`,
  gem: `<svg viewBox="0 0 400 220" aria-hidden="true" class="g73-art">
${P("M150 120l26-26h48l26 26-50 52z")}${P("M150 120h100M176 94l12 26 12-26 12 26 12-26M188 120l12 52 12-52", "f")}
<g class="m">${P("M200 30c8 12 12 18 12 24a12 12 0 0 1-24 0c0-6 4-12 12-24z", "s")}</g>
${P("M110 186c40-8 70 4 100 0s60-10 90 0", "f")}</svg>`,
  resize: `<svg viewBox="0 0 400 220" aria-hidden="true" class="g73-art">
${P("M200 50c-38 0-60 28-60 60s22 60 60 60 60-28 60-60-22-60-60-60z")}${P("M200 64c-30 0-46 22-46 46s16 46 46 46 46-22 46-46-16-46-46-46z", "f")}
<g class="m">${P("M110 110H70M80 100l-10 10 10 10M290 110h40M320 100l10 10-10 10", "s")}</g></svg>`,
};
const HOW = {
  "ring-size/": ["ring", ["Wrap a paper strip around the base of your finger.", "כרכו רצועת נייר סביב בסיס האצבע."], ["Mark where it meets, lay it flat and measure in millimetres. Enter the number in the tool below.", "סמנו היכן היא נפגשת, פרשו ומדדו במילימטרים. הזינו את המספר בכלי שלמטה."]],
  "bracelet-size/": ["wrist", ["Wrap a soft tape just above the wrist bone.", "כרכו סרט מדידה רך ממש מעל עצם פרק היד."], ["Snug, not tight. Enter the number and we add the right ease.", "צמוד, לא הדוק. הזינו את המספר ואנחנו נוסיף את המרווח הנכון."]],
  "diamonds/4cs/": ["cut", ["Look for light coming back through the top.", "חפשו את האור שחוזר דרך החלק העליון."], ["A well-cut diamond returns light to the eye. That is where sparkle comes from.", "יהלום מלוטש היטב מחזיר את האור לעין. משם מגיע הניצוץ."]],
  "gold/": ["gold", ["Karat ÷ 24 = gold content.", "קראט ÷ 24 = תכולת הזהב."], ["18k is 75% gold, 14k is 58.5%, 9k is 37.5%.", "18K הוא 75% זהב, 14K הוא 58.5%, 9K הוא 37.5%."]],
  "gemstones/": ["gem", ["Wipe soft or treated stones; never soak them.", "נגבו אבנים רכות או מטופלות; לעולם אל תשרו אותן."], ["Pearls, opals and emeralds: a soft damp cloth only. Each stone's page has its own care.", "פנינים, אופלים ואמרלדים: רק בד רך ולח. לכל אבן יש בעמוד שלה הוראות טיפול משלה."]],
  "ring-resizing/": ["resize", ["Most rings can go about two sizes up or down.", "את רוב הטבעות אפשר להגדיל או להקטין בכשתי מידות."], ["Full eternity rings, with stones all the way round, usually cannot. Ask before you order.", "טבעות איטרניטי מלאות, עם אבנים מסביב, בדרך כלל לא. שאלו לפני ההזמנה."]],
};
function how(h, rel, he) {
  const x = HOW[rel]; if (!x) return h;
  const i = h.indexOf("<h1", h.indexOf("<main")); const j = h.indexOf("</p>", i); if (i < 0 || j < 0) return h;
  const blk = `\n<div class="g73-how" role="group" aria-label="${he ? "איך עושים" : "How to"}"><figure>${ART[x[0]]}<figcaption><p class="g73-how-a">${x[1][he ? 1 : 0]}</p><p class="g73-how-b">${x[2][he ? 1 : 0]}</p></figcaption></figure></div>`;
  return h.slice(0, j + 4) + blk + h.slice(j + 4);
}

/* ---------- long reading folded on the topic pages (tools, tables of answers and questions stay open) ---------- */
const FOLD = new Set(["ring-size/", "gold/", "gemstones/", "jewellery-care/", "ring-resizing/", "diamonds/4cs/"]);
const FOLD_TOOLS = new Set(["diamonds/4cs/"]);
function fold(h, rel) {
  if (!FOLD.has(rel)) return h;
  let k = 0;
  return h.replace(/<section class="((?:g|gm)-sec[^"]*)"([^>]*)>([\s\S]*?)<\/section>/g, (m, cls, attrs, inner) => {
    const i = k++; if (i < 1) return m;
    if (/<details\b|faq/i.test(inner + cls + attrs)) return m;
    if (!FOLD_TOOLS.has(rel) && /<(input|select|button|canvas|form)\b|role="radiogroup"|data-tool/i.test(inner + cls + attrs)) return m;
    const hm = inner.match(/(<p class="g-k">[^<]*<\/p>\s*)?(<h2\b[^>]*>[\s\S]*?<\/h2>)/); if (!hm) return m;
    const body = inner.replace(hm[0], "");
    return `<section class="${cls} g73-foldsec"${attrs}><details class="g73-fold"><summary class="g-wrap">${hm[1] || ""}${hm[2]}</summary>${body}</details></section>`;
  });
}

/* ---------- the home: six plain destinations, no filler ---------- */
function satin(h, SAT, A) {
  if (!SAT.gold) return h;
  let k = 0;
  h = h.replace(/<a class="g73-card" href="([^"]*)" data-slot="([\w-]+)"><span class="g73-fig">[\s\S]*?<\/span>(?=<span class="g73-t">)/g, (m, href, slot) => {
    const svg = SAT[slot === "jewellery-care" ? "care" : slot]; if (!svg) return m; k++;
    return `<a class="g73-card sat-card" href="${href}" data-slot="${slot}"><span class="g73-fig">${svg}</span>`; });
  if (k !== 6) throw new Error("guide73: satin cards " + k);
  h = h.replace(/(<link rel="stylesheet" href="[^"]*assets\/g73\.css">)/, `$1\n<link rel="stylesheet" href="${A}assets/satin.css">`);
  return h.replace("</body>", `<script src="${A}assets/satin.js" defer></script>\n</body>`);
}
function homeTidy(h, he) {
  const T = (e, x) => he ? x : e;
  h = h.replace(/(data-slot="ring-size">[\s\S]*?<span class="g73-d">)[^<]*/, "$1" + T("With a paper strip or a ring you own.", "עם רצועת נייר או טבעת שכבר יש לכם."));
  const titles = { "ring-size": T("Find my ring size", "מצאו את מידת הטבעת"), "bracelet-size": T("Find my bracelet size", "מצאו את מידת הצמיד"), diamonds: T("Explore diamonds", "גלו יהלומים"), gemstones: T("Discover gemstones", "הכירו אבני חן"), gold: T("Compare gold", "השוו סוגי זהב"), "jewellery-care": T("Care for my jewellery", "טפלו בתכשיטים שלכם") };
  h = h.replace(/(data-slot="([\w-]+)">[\s\S]*?<span class="g73-t">)[^<]*(<\/span>)/g, (m, a, slot, b) => titles[slot] ? a + titles[slot] + b : m);
  h = h.replace(/<p class="g73-q">[^<]*<\/p>/, "");
  h = h.replace(/<nav class="g-crumbs"[\s\S]*?<\/nav>\s*/, "");
  h = h.replace(/<div class="hq-h">[\s\S]*?<\/div>/, `<h2 class="g-h2 g73-qh" id="hq-h">${T("Common questions", "שאלות נפוצות")}</h2>`);
  h = h.replace(/\s*<section class="hm-end"[\s\S]*?<\/section>/, "");
  return h;
}

const CSS = `
/* shared header, menu, breadcrumbs (all guide pages) */
.g-top{position:relative}
/* the header kept a three-column grid from the old centre navigation, so the controls sat mid-page on tablets and
   desktops and the menu opened off the left edge at 1024px; they now sit at the end of the row, in both directions */
.g-top>.g-tools{grid-column-end:-1;justify-self:end}
/* short lines are balanced (never adds a line). "pretty" is not used: Safari's version adds lines to short labels */
#g-main :where(h3,h4,.g-lede,figcaption,dd){text-wrap:balance}
.g73-nav{position:relative}
.g73-nav>summary{list-style:none;display:inline-flex;align-items:center;gap:10px;min-height:44px;padding:0 14px;border:1px solid rgba(243,237,226,.22);border-radius:999px;cursor:pointer;color:#f3ede2;font-size:13px;letter-spacing:.14em;text-transform:uppercase}
html[lang="he"] .g73-nav>summary{letter-spacing:0}
.g73-nav>summary::-webkit-details-marker{display:none}
.g73-nav>summary i{width:16px;height:7px;border-top:1px solid currentColor;border-bottom:1px solid currentColor}
.g73-nav>summary:focus-visible,.g73-navp a:focus-visible,.g73-back:focus-visible{outline:1px solid #e9cf98;outline-offset:4px}
.g73-navp{position:absolute;inset-inline-end:0;top:calc(100% + 10px);z-index:60;width:min(92vw,520px);display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:22px;background:#0c0b0a;border:1px solid rgba(243,237,226,.16);border-radius:14px;box-shadow:0 24px 60px rgba(0,0,0,.6)}
.g73-navk{margin:0 0 8px;color:#c9a878;font-size:12px;letter-spacing:.2em;text-transform:uppercase}
html[lang="he"] .g73-navk{letter-spacing:0}
.g73-navp ul{margin:0;padding:0;list-style:none}
.g73-navp a{display:flex;align-items:center;min-height:44px;color:#f3ede2;text-decoration:none;font-size:16px}
.g73-navp a:hover{color:#e9cf98}
.g73-crow{padding-top:14px}
.g73-back{display:inline-flex;align-items:center;gap:8px;min-height:44px;color:#e9cf98;text-decoration:none;font-size:15px}
.g73-back:hover{text-decoration:underline;text-underline-offset:4px}
.g-crumbs{font-size:14px}
@media (max-width:640px){.g73-navp{position:fixed;inset-inline:16px;top:72px;width:auto;grid-template-columns:1fr;max-height:calc(100vh - 96px);overflow:auto}.g-cta{display:none!important}}
/* home */
.g73-qh{margin-bottom:18px}
/* one illustration, one action */
.g73-how{margin-block:clamp(16px,2.4vw,24px)}
.g73-how figure{margin:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(16px,3vw,40px);align-items:center;padding:clamp(16px,2.4vw,28px);border:1px solid rgba(201,168,120,.28);border-radius:16px;background:rgba(243,237,226,.025)}
.g73-art{width:100%;height:auto;max-height:200px;overflow:visible}
.g73-art *{fill:none;stroke:#d8b676;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.g73-art .f{stroke:rgba(243,237,226,.38);stroke-width:1}
.g73-art .s{stroke:#f0dcae}
.g73-art rect.k{fill:rgba(216,182,118,.55);stroke:#d8b676}
.g73-art .lbl{fill:rgba(243,237,226,.7);stroke:none;font:300 13px Jost,sans-serif}
.g73-how-a{margin:0 0 8px;color:#f3ede2;font-size:clamp(19px,2.2vw,24px);line-height:1.3;font-weight:300}
.g73-how-b{margin:0;color:rgba(243,237,226,.78);font-size:16px;line-height:1.6;max-width:46ch}
@media (max-width:640px){.g73-how figure{grid-template-columns:1fr}.g73-art{max-height:150px}}
@media (prefers-reduced-motion:no-preference){
.g73-art .d,.g73-art .s{stroke-dasharray:1;stroke-dashoffset:1;animation:g73draw 1.6s cubic-bezier(.2,.8,.2,1) .2s forwards}
.g73-art .f{stroke-dasharray:1;stroke-dashoffset:1;animation:g73draw 1.2s ease-out forwards}
.g73-art .m{animation:g73m 3.2s ease-in-out 1.8s infinite}
.g73-art rect.k{opacity:0;animation:g73k .4s ease-out forwards;animation-delay:calc(var(--i) * 60ms + .3s)}
@keyframes g73draw{to{stroke-dashoffset:0}}
@keyframes g73m{0%,100%{opacity:1}50%{opacity:.45}}
@keyframes g73k{to{opacity:1}}}
/* folded reading on topic pages */
.g73-foldsec .g73-fold>summary.g-wrap{display:block}
`;
