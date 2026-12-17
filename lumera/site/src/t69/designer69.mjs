/* /test69/design-your-tennis-bracelet/ (the house, 17 Dec 2026: "bring the dedicated tennis bracelet designer landing
   page forward to pre-launch. This is a major priority."). The designer itself stays where it lives, on the home page,
   untouched; this page is what search engines and new readers can read about it without WebGL: what can be chosen
   (every option below is read from the designer as built: eight shapes, four stone sizes, four metals, six starting
   designs, a rhythm of up to five stones, wrists of 15 to 20 cm, four views, save and enquire), the house's own
   photographs of a finished line bracelet, and the way in. No price, no carat promise, no delivery time. */
import fs from "node:fs";
import path from "node:path";
import { routes, UP, HOME, shownPieces } from "./routes69.mjs";
import { wrap } from "./chrome69.mjs";
import { FONTS } from "./catalogue69.mjs";
import { CANON, ROBOTS, ORG_ID, SITE_ID, crumbs, ld, isHe, lpath, inLang, ogLocale } from "./seo69.mjs";
import { heText, heHtmlTag, langScript, hreflang } from "./he69.mjs";

export const DESIGNER_PATH = "/design-your-tennis-bracelet/";

const SHAPES = [
  ["round", "Round brilliant", "עגול בריליאנט", "diamonds/round/"], ["oval", "Oval", "אובל", "diamonds/oval/"],
  ["cushion", "Cushion", "קושן", "diamonds/cushion/"], ["princess", "Princess", "פרינסס", "diamonds/princess/"],
  ["emerald", "Emerald", "אמרלד", "diamonds/emerald-cut/"], ["marquise", "Marquise", "מרקיזה", "diamonds/marquise/"],
  ["pear", "Pear", "טיפה", "diamonds/pear/"], ["baguette", "Baguette", "בגט", "diamonds/baguette/"],
];

export function designerPage({ c, PIECES, markDefs, root, base }) {
  const R = "../../" + UP(), r = routes(R), he = isHe();
  const fontsDir = path.join(root, "public/fonts");
  const ff = re => fs.readdirSync(fontsDir).find(x => re.test(x));
  const heb = ff(/^(assistant|rubik)-normal-hebrew-[0-9a-f]{6}\.woff2$/);
  const jost = ff(/^jost-normal-latin-[0-9a-f]{6}\.woff2$/), jostx = ff(/^jost-normal-latin-ext-[0-9a-f]{6}\.woff2$/), urb = ff(/^urbanist-normal-all-[0-9a-f]{6}\.woff2$/);
  const q = v => String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const E = (en, h) => `data-en="${q(en)}" data-he="${q(h || en)}"`;
  const T = (tag, en, h, cls = "") => `<${tag}${cls ? ` class="${cls}"` : ""} ${E(en, h)}>${en}</${tag}>`;
  const cad = shownPieces(PIECES).find(p => p.id === "cadence");
  const url = CANON + lpath(DESIGNER_PATH);
  const title = he ? "עצבו צמיד טניס יהלומים · SILAVU" : "Design Your Tennis Bracelet · SILAVU";
  const desc = he ? "עצבו צמיד טניס יהלומים בתלת־ממד: שמונה צורות יהלום, ארבע מידות אבן מ־2.5 עד 4.0 מ״מ, זהב לבן, צהוב, ורוד או פלטינה. שמרו את העיצוב ושלחו פנייה."
    : "Design a diamond tennis bracelet in 3D: eight diamond shapes, stone sizes from 2.5 to 4.0 mm, white, yellow or rose gold or platinum. Save your design and enquire.";
  const og = base + "/img/cadence-worn-1254.jpg";
  const shot = (img, alt, altHe, sizes, eager) => `<img src="${R}img/${img}-900.jpg" srcset="${[640, 900, 1254].map(w => `${R}img/${img}-${w}.jpg ${w}w`).join(", ")}" sizes="${sizes}" width="1254" height="1254" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" alt="${q(alt)}" data-alt-he="${q(altHe)}">`;
  const schema = ld([
    { "@type": "WebPage", "@id": url, "url": url, "name": title, "description": desc, "inLanguage": inLang(), "isPartOf": { "@id": SITE_ID }, "publisher": { "@id": ORG_ID },
      "primaryImageOfPage": { "@type": "ImageObject", "url": og }, "breadcrumb": { "@id": url + "#breadcrumb" },
      "about": { "@type": "Thing", "name": he ? "צמיד טניס יהלומים" : "Diamond tennis bracelet" } },
    Object.assign(crumbs([["SILAVU", "/"], [["Design your tennis bracelet", "עצבו צמיד טניס"], DESIGNER_PATH]]), { "@id": url + "#breadcrumb" }) ]);
  const css = fs.readFileSync(path.join(root, "src", "t14", "collection14.css"), "utf8") + fs.readFileSync(path.join(root, "src", "t14", "header14.css"), "utf8") + DCSS;
  const head = `<meta charset="utf-8">
${langScript(he ? "he" : "en", HOME + "design-your-tennis-bracelet/", HOME + "he/design-your-tennis-bracelet/", R)}
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${q(title)}</title>
<meta name="description" content="${q(desc)}">
<meta name="robots" content="${ROBOTS}">
<link rel="canonical" href="${q(url)}">
${hreflang(CANON, DESIGNER_PATH)}
<meta property="og:type" content="website"><meta property="og:site_name" content="SILAVU">${ogLocale()}<meta property="og:title" content="${q(title)}"><meta property="og:description" content="${q(desc)}"><meta property="og:url" content="${q(url)}"><meta property="og:image" content="${q(og)}"><meta property="og:image:width" content="1254"><meta property="og:image:height" content="1254">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${q(title)}"><meta name="twitter:description" content="${q(desc)}"><meta name="twitter:image" content="${q(og)}">
<meta name="theme-color" content="#000000">
<link rel="icon" href="${R}favicon.svg" type="image/svg+xml">
<link rel="preload" as="font" type="font/woff2" crossorigin href="${R}fonts/${jost}">
${schema}
<script>document.documentElement.classList.add("js");try{var l=localStorage.getItem("silavu-lang");if(l==="he"||l==="ar"){document.documentElement.lang=l;document.documentElement.dir="rtl";document.documentElement.setAttribute("data-lang",l);document.documentElement.setAttribute("data-ns","")}}catch(e){}</script>
<style>${FONTS(R, jost, jostx, urb, heb)}
${css}</style>`;
  const step = (n, en, h, pen, ph) => `<li><b>${n}</b>${T("h3", en, h)}${T("p", pen, ph)}</li>`;
  const main = `${markDefs()}
<main id="main" class="dz">
  <section class="dzh" aria-labelledby="dzt">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${r.home}">SILAVU</a><i aria-hidden="true">/</i><span aria-current="page" ${E("Design your tennis bracelet", "עצבו צמיד טניס")}>Design your tennis bracelet</span></nav>
    <div class="dzhg">
      <div class="dzht">
        ${T("p", "The SILAVU designer", "המעצב של SILAVU", "dzk")}
        <h1 id="dzt" ${E("Design your <em>tennis bracelet</em>", "עצבו את <em>צמיד הטניס</em> שלכם")}>Design your <em>tennis bracelet</em></h1>
        ${T("p", "Choose the diamond shape, the size of the stones and the metal, and watch your bracelet drawn in three dimensions as you choose. Turn it, look at it closely and on a wrist, save it as an image, and send it to us with an enquiry.", "בחרו את צורת היהלום, את מידת האבנים ואת המתכת, וראו את הצמיד שלכם מצויר בתלת־ממד בזמן שאתם בוחרים. סובבו אותו, התקרבו, ראו אותו על פרק היד, שמרו אותו כתמונה ושלחו לנו פנייה.", "dzl")}
        <div class="mka"><a class="btn solid" href="${r.build}" ${E("Open the designer", "לפתיחת המעצב")}>Open the designer</a><a class="btn" href="${r.viewing}" ${E("Book a private viewing", "לתיאום פגישה פרטית")}>Book a private viewing</a></div>
      </div>
      <figure class="dzpic">${shot("cadence-worn", "The SILAVU CADENCE line bracelet of baguette and round diamonds, worn", "צמיד SILAVU CADENCE של יהלומי בגט ועגולים, על פרק היד", "(min-width: 900px) 40vw, 92vw", true)}
        <figcaption ${E("SILAVU CADENCE: baguette and round diamonds in 18K white gold", "SILAVU CADENCE: יהלומי בגט ועגולים בזהב לבן 18K")}>SILAVU CADENCE: baguette and round diamonds in 18K white gold</figcaption></figure>
    </div>
  </section>

  <section class="dzs" aria-labelledby="dzs1">
    <h2 class="k14" id="dzs1" ${E("Eight diamond shapes", "שמונה צורות יהלום")}>Eight diamond shapes</h2>
    ${T("p", "Every stone in the line can be one of eight shapes, alone or mixed in a rhythm of up to five stones.", "כל אבן בשורה יכולה להיות באחת משמונה צורות, לבד או בשילוב, במקצב של עד חמש אבנים.", "dzp")}
    <ul class="dzcuts">${SHAPES.map(([id, en, h, g]) => `<li><a href="${r.guidePage(g)}"><img src="${R}cuts13/${id}-240.webp" srcset="${R}cuts13/${id}-240.webp 240w, ${R}cuts13/${id}-600.webp 600w" sizes="120px" width="240" height="240" loading="lazy" decoding="async" alt="${q(en)} diamond" data-alt-he="${q("יהלום " + h)}">${T("span", en, h)}</a></li>`).join("")}</ul>
  </section>

  <section class="dzs dzg" aria-labelledby="dzs2">
    <h2 class="k14" id="dzs2" ${E("What you choose", "מה בוחרים")}>What you choose</h2>
    <dl class="dzspec">
      <div>${T("dt", "Stone size", "מידת אבן")}${T("dd", "2.5, 3.0, 3.5 or 4.0 mm across, the same all the way round or graduated.", 'ארבע מידות, <bdi dir="ltr">2.5 · 3.0 · 3.5 · 4.0</bdi> מ״מ, אחידה לאורך כל הצמיד או מדורגת.')}</div>
      <div>${T("dt", "Metal", "מתכת")}${T("dd", "White gold, yellow gold, rose gold or platinum.", "זהב לבן, זהב צהוב, זהב ורוד או פלטינה.")}</div>
      <div>${T("dt", "The rhythm", "המקצב")}${T("dd", "Up to five stones that repeat, each small, medium or large: a single shape, or shapes in turn.", "עד חמש אבנים שחוזרות, כל אחת קטנה, בינונית או גדולה: צורה אחת, או צורות לסירוגין.")}</div>
      <div>${T("dt", "Starting designs", "עיצובים להתחלה")}${T("dd", "Classic, Round &amp; baguette, Marquise duet, Pear &amp; round, Graduated and Emerald line.", "קלאסי, עגול ובגט, צמד מרקיזה, טיפה ועגול, מדורג וקו אמרלד.")}</div>
      <div>${T("dt", "Wrist", "פרק היד")}${T("dd", "Drawn on wrists of 15 to 20 cm, so the length is seen as it would be worn.", "מצויר על פרק יד של 15 עד 20 ס״מ, כך שהאורך נראה כפי שייענד.")}</div>
      <div>${T("dt", "Views", "תצוגות")}${T("dd", "The whole bracelet in 3D, from the side, in detail and on the wrist.", "הצמיד כולו בתלת־ממד, מהצד, בפירוט ועל פרק היד.")}</div>
    </dl>
  </section>

  <section class="dzs" aria-labelledby="dzs3">
    <h2 class="k14" id="dzs3" ${E("How it works", "איך זה עובד")}>How it works</h2>
    <ol class="dzsteps">
      ${step("01", "Choose", "בוחרים", "A shape, a size and a metal, or one of the six starting designs.", "צורה, מידה ומתכת, או אחד מששת העיצובים להתחלה.")}
      ${step("02", "Look", "מסתכלים", "Turn the bracelet, zoom in on the stones, see it on a wrist.", "מסובבים את הצמיד, מתקרבים לאבנים, רואים אותו על פרק היד.")}
      ${step("03", "Save", "שומרים", "Keep your design as an image with its specification.", "שומרים את העיצוב כתמונה, עם המפרט שלו.")}
      ${step("04", "Enquire", "פונים", "Send it to us, and a specialist answers about your design.", "שולחים אותו אלינו, ומומחה עונה לכם על העיצוב.")}
    </ol>
    <div class="mka"><a class="btn solid" href="${r.build}" ${E("Open the designer", "לפתיחת המעצב")}>Open the designer</a></div>
  </section>

  <section class="dzs dzref" aria-labelledby="dzs4">
    <h2 class="k14" id="dzs4" ${E("Before you design", "לפני שמעצבים")}>Before you design</h2>
    <ul class="dzlinks">
      <li><a href="${r.guidePage("bracelet-size/")}" ${E("Measure your wrist", "מדידת פרק היד")}>Measure your wrist</a></li>
      <li><a href="${r.guidePage("diamonds/carat-size/")}" ${E("Diamond sizes in millimetres", "מידות יהלום במילימטרים")}>Diamond sizes in millimetres</a></li>
      <li><a href="${r.guidePage("diamonds/")}" ${E("Diamond shapes compared", "השוואת צורות יהלום")}>Diamond shapes compared</a></li>
      <li><a href="${r.guidePage("gold/")}" ${E("Gold and platinum", "זהב ופלטינה")}>Gold and platinum</a></li>
      ${cad ? `<li><a href="${r.piece("cadence")}" ${E("SILAVU CADENCE, the house's line bracelet", "SILAVU CADENCE, צמיד השורה של הבית")}>SILAVU CADENCE, the house's line bracelet</a></li>` : ""}
    </ul>
  </section>
</main>`;
  const page = wrap({ c, R, head, main, PIECES });
  return he ? heHtmlTag(heText(page)) : page;
}

const DCSS = `
/* /test69/design-your-tennis-bracelet/ (src/t69/designer69.mjs) */
body.c69 main { padding-top: 0; }
.dz { color: var(--ink, #ece8df); }
.dzh { padding: calc(var(--hh, 64px) + clamp(22px, 4vh, 54px)) var(--pad) clamp(40px, 6vw, 90px); display: grid; gap: clamp(18px, 3vw, 36px); }
.dzh .crumbs { justify-content: center; }
.dzhg { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, .9fr); gap: clamp(28px, 5vw, 90px); align-items: center; max-width: 1280px; margin: 0 auto; width: 100%; }
.dzht { display: grid; gap: 20px; justify-items: start; }
.dzk { margin: 0; font-size: .62rem; letter-spacing: .4em; text-transform: uppercase; color: #cdb68a; }
.dzh h1 { margin: 0; font-weight: 300; font-size: clamp(1.9rem, 4vw, 3.6rem); line-height: 1.1; letter-spacing: .08em; text-transform: uppercase; text-wrap: balance; }
.dzh h1 em { font-style: normal; color: #e5d3ad; }
.dzl { margin: 0; max-width: 52ch; color: var(--ink2, rgba(236,232,223,.72)); line-height: 1.8; font-weight: 300; }
.dzpic { margin: 0; position: relative; border-radius: 4px; overflow: hidden; aspect-ratio: 1; background: #0b0b0b; }
.dzpic img { width: 100%; height: 100%; object-fit: cover; display: block; }
.dzpic::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0) 70%, rgba(0,0,0,.62)); pointer-events: none; }
.dzpic figcaption { z-index: 1; position: absolute; left: 16px; right: 16px; bottom: 14px; font-size: .62rem; letter-spacing: .22em; text-transform: uppercase; color: rgba(244,239,230,.86); text-shadow: 0 1px 8px rgba(0,0,0,.6); }
.dzs { max-width: 1180px; margin: 0 auto; padding: clamp(48px, 7vw, 110px) var(--pad) 0; display: grid; gap: 22px; justify-items: center; text-align: center; }
.dzp { margin: 0; max-width: 56ch; color: var(--ink2, rgba(236,232,223,.72)); line-height: 1.8; font-weight: 300; }
.dzcuts { list-style: none; margin: 8px 0 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(12px, 2vw, 28px); width: 100%; }
.dzcuts a { display: grid; justify-items: center; gap: 10px; padding: 18px 8px 16px; border: 1px solid rgba(217,195,154,.14); border-radius: 4px; color: inherit; text-decoration: none; transition: border-color .15s ease; }
.dzcuts a:hover, .dzcuts a:focus-visible { border-color: rgba(217,195,154,.5); }
.dzcuts img { width: min(120px, 60%); height: auto; }
.dzcuts span { font-size: .66rem; letter-spacing: .24em; text-transform: uppercase; }
.dzspec { margin: 8px 0 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1px; width: 100%; background: rgba(217,195,154,.12); border: 1px solid rgba(217,195,154,.12); text-align: start; }
.dzspec div { background: #000; padding: 22px 22px 24px; display: grid; gap: 8px; align-content: start; }
.dzspec dt { font-size: .62rem; letter-spacing: .3em; text-transform: uppercase; color: #cdb68a; }
.dzspec dd { margin: 0; line-height: 1.7; font-weight: 300; color: var(--ink2, rgba(236,232,223,.78)); }
.dzsteps { list-style: none; margin: 8px 0 6px; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(16px, 2.5vw, 36px); width: 100%; text-align: start; }
.dzsteps li { display: grid; gap: 8px; align-content: start; border-top: 1px solid rgba(217,195,154,.22); padding-top: 16px; }
.dzsteps b { font-weight: 400; font-size: .7rem; letter-spacing: .3em; color: #cdb68a; }
.dzsteps h3 { margin: 0; font-weight: 400; font-size: 1rem; letter-spacing: .14em; text-transform: uppercase; }
.dzsteps p { margin: 0; line-height: 1.7; font-weight: 300; color: var(--ink2, rgba(236,232,223,.72)); }
.dzref { padding-bottom: clamp(70px, 9vw, 140px); }
.dzlinks { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; justify-content: center; gap: 10px 14px; }
.dzlinks a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 18px; border: 1px solid rgba(236,232,223,.22); border-radius: 999px; color: inherit; text-decoration: none; font-size: .82rem; letter-spacing: .04em; transition: border-color .15s ease; }
.dzlinks a:hover, .dzlinks a:focus-visible { border-color: rgba(217,195,154,.6); }
.mka { display: flex; gap: 14px; flex-wrap: wrap; }
.dzs .mka { justify-content: center; }
.mka .btn { text-decoration: none; }
html[data-ns] .dzk, html[data-ns] .dzspec dt, html[data-ns] .dzcuts span, html[data-ns] .dzpic figcaption, html[data-ns] .dzsteps b, html[data-ns] .dzsteps h3, html[data-ns] .dzh h1 { letter-spacing: .03em; }
@media (max-width: 899px) {
  .dzh { padding-top: calc(var(--hh, 60px) + 18px); }
  .dzhg { grid-template-columns: 1fr; }
  .dzht { justify-items: center; text-align: center; }
  .dzht .mka { justify-content: center; }
  .dzh h1 { font-size: 1.7rem; letter-spacing: .1em; }
  .dzcuts { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
  .dzcuts a { padding: 12px 4px; }
  .dzcuts span { font-size: .56rem; letter-spacing: .12em; }
  .dzspec { grid-template-columns: 1fr; }
  .dzsteps { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 380px) { .dzsteps { grid-template-columns: 1fr; } .dzcuts { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
`;
