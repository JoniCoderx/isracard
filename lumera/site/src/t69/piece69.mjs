/* /test69/pieces/<id>/: one piece, in the home page's chrome (from piece14.mjs).
   - The gallery shows each photograph whole (they are square), with a counter, arrows on every screen, the keys,
     a swipe, and the enlarged view; the thumbnails stay beneath.
   - Enquire is always within reach: in the page, and on a phone in a slim bar that rises once the page's own
     button has scrolled away. The piece goes with the reader to the form (sessionStorage silavu-sel, which the
     home page's form already reads), so the enquiry names it.
   - Share: the phone's own share sheet; on a computer, a small menu (copy the link, WhatsApp, Pinterest, email).
   Only the house's own words, facts and photographs; no price, no review. */
import fs from "node:fs";
import path from "node:path";
import { routes, shownPieces, COLLECTIONS, UP, HOME } from "./routes69.mjs";
import { heText, heHtmlTag, langScript, hreflang } from "./he69.mjs";
import { CANON, ROBOTS, ORG_ID, SITE_ID, slug, brand, crumbs, ld, spec, isHe, lpath, pieceTitle, ON_REQUEST, inLang, ogLocale } from "./seo69.mjs";
import { wrap } from "./chrome69.mjs";
import { FONTS, SEL_JS } from "./catalogue69.mjs";

export function piecePages({ c, PIECES, markDefs, markUse, root, base }) {
  const R = "../../../" + UP(), r = routes(R), he = isHe();
  const fontsDir = path.join(root, "public/fonts");
  const ff = re => fs.readdirSync(fontsDir).find(x => re.test(x));
  const jost = ff(/^jost-normal-latin-[0-9a-f]{6}\.woff2$/), jostx = ff(/^jost-normal-latin-ext-[0-9a-f]{6}\.woff2$/), urb = ff(/^urbanist-normal-all-[0-9a-f]{6}\.woff2$/);
  const heb = ff(/^(assistant|rubik)-normal-hebrew-[0-9a-f]{6}\.woff2$/);
  const q = v => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const plain = s => String(s).replace(/<[^>]+>/g, "");
  const T = (x, tag = "span", cls = "") => x ? `<${tag}${cls ? ` class="${cls}"` : ""} data-en="${q(x.en)}" data-he="${q(x.he || x.en)}">${x.en}</${tag}>` : "";
  const TA = x => `alt="${q(x.en)}" data-alt-he="${q(x.he || x.en)}"`;
  const S = (en, he) => ({ en, he });
  const shown = shownPieces(PIECES);
  const W = p => p.widths || [640, 900, 1254];
  const img = (sh, p, sizes, eager) => `<img src="${R}img/${sh.img}-${W(p)[1] || W(p)[0]}.jpg" srcset="${W(p).map(w => `${R}img/${sh.img}-${w}.jpg ${w}w`).join(", ")}" sizes="${sizes}" width="1254" height="1254" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" ${TA(sh.alt)}>`;
  const css = fs.readFileSync(path.join(root, "src", "t14", "collection14.css"), "utf8") + fs.readFileSync(path.join(root, "src", "t14", "header14.css"), "utf8") + fs.readFileSync(path.join(root, "src", "t14", "piece14.css"), "utf8") + fs.readFileSync(new URL("./piece69.css", import.meta.url), "utf8");
  const js = fs.readFileSync(path.join(root, "src", "t14", "piece14.js"), "utf8").replace("seen && cur === 0 &&", 'seen && slides[cur] && slides[cur].classList.contains("film") &&') + fs.readFileSync(new URL("./piece69.js", import.meta.url), "utf8") + SEL_JS(shown);

  return shown.map(p => {
    const path0 = "/jewellery/" + slug(p.id) + "/", url = CANON + lpath(path0);
    const name = p.plain || plain(p.name.en);
    const others = shown.filter(o => o !== p);
    const col = COLLECTIONS.find(k => k.pieces.includes(p.id));
    const slides = [];
    /* the photographs first (a still is what a reader opens a piece to see); the film after them */
    p.shots.forEach((sh, i) => slides.push(`<li class="pps" data-i="${slides.length}"><button type="button" class="ppz" aria-label="Enlarge" data-he-label="הגדלה">${img(sh, p, "(min-width: 900px) 52vw, 100vw", i === 0)}</button></li>`));
    if (p.film) slides.push(`<li class="pps film" data-i="${slides.length}"><video muted loop playsinline preload="none" poster="${R}${q(p.film.poster)}" data-src="${R}${q(p.film.src)}.mp4" data-src-sm="${R}${q(p.film.src)}-720.mp4" aria-label="${q(p.film.alt.en)}" data-alt-he="${q(p.film.alt.he || p.film.alt.en)}"></video></li>`);
    const thumbs = p.shots.map((sh, i) => `<button type="button" class="ppt${i ? "" : " on"}" data-i="${i}" aria-label="${i + 1}"><img src="${R}img/${sh.img}-${W(p)[0]}.jpg" alt="" loading="lazy" decoding="async"></button>`).join("")
      + (p.film ? `<button type="button" class="ppt" data-i="${p.shots.length}" aria-label="Film" data-he-label="סרט"><img src="${R}${q(p.film.poster)}" alt="" loading="lazy" decoding="async"><i class="ppplay" aria-hidden="true"></i></button>` : "");
    const keys = (p.key || []).map(([k, v]) => `<div>${T(k, "dt")}${T(v, "dd")}</div>`).join("");
    const specs = (p.specs || []).map(([k, v]) => `<div>${T(k, "dt")}${T(v, "dd")}</div>`).join("");
    const card = o => `<li><a href="${r.piece(o.id)}"><span class="pmpic">${img(o.shots[0], o, "(min-width: 900px) 22vw, 60vw")}</span>${T(o.kind, "span", "pmk")}${T(o.name, "span", "pmn")}</a></li>`;
    const bracelet = p.cat === "bracelets";
    const ref = spec(p, /^Reference$/);
    const title = pieceTitle(p.id) || name + " · SILAVU", nameL = he ? (p.plainHe || name) : name;
    const desc = plain(he ? (p.line.he || p.line.en) : p.line.en) + " " + ON_REQUEST();
    /* no offer: the house states no price, so none is marked up (the page is not eligible for price rich results) */
    const schema = ld([
      { "@type": "Product", "@id": url + "#product", "name": name, "url": url, "sku": ref, "mpn": ref,
        "image": p.shots.map(s => base + "/img/" + s.img + "-" + W(p).slice(-1)[0] + ".jpg"), "description": plain(he ? (p.line.he || p.line.en) : p.line.en),
        "category": p.kind ? (he ? p.kind.he || p.kind.en : p.kind.en) : p.cat, "material": spec(p, /^Metal$/), "brand": brand },
      { "@type": "WebPage", "@id": url, "url": url, "name": title, "inLanguage": inLang(), "isPartOf": { "@id": SITE_ID }, "publisher": { "@id": ORG_ID },
        "mainEntity": { "@id": url + "#product" }, "breadcrumb": { "@id": url + "#breadcrumb" } },
      Object.assign(crumbs([["SILAVU", "/"], [["Jewellery", "תכשיטים"], "/jewellery/"], [nameL, path0]]), { "@id": url + "#breadcrumb" }) ]);
    const og = base + "/img/" + p.shots[0].img + "-1254.jpg";
    const head = `<meta charset="utf-8">
${langScript(he ? "he" : "en", HOME + "jewellery/" + slug(p.id) + "/", HOME + "he/jewellery/" + slug(p.id) + "/", R)}
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${q(title)}</title>
<meta name="description" content="${q(desc)}">
<meta name="robots" content="${ROBOTS}">
<link rel="canonical" href="${q(url)}">
${hreflang(CANON, path0)}
<meta property="og:type" content="product"><meta property="og:site_name" content="SILAVU">${ogLocale()}<meta property="og:title" content="${q(title)}"><meta property="og:description" content="${q(desc)}"><meta property="og:url" content="${q(url)}"><meta property="og:image" content="${q(og)}"><meta property="og:image:width" content="1254"><meta property="og:image:height" content="1254"><meta property="og:image:alt" content="${q(he ? p.shots[0].alt.he || p.shots[0].alt.en : p.shots[0].alt.en)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${q(title)}"><meta name="twitter:description" content="${q(desc)}"><meta name="twitter:image" content="${q(og)}">
<meta name="theme-color" content="#000000">
<link rel="icon" href="${R}favicon.svg" type="image/svg+xml">
<link rel="preload" as="font" type="font/woff2" crossorigin href="${R}fonts/${jost}">
${schema}
<script>document.documentElement.classList.add("js");try{var l=localStorage.getItem("silavu-lang");if(l==="he"||l==="ar"){document.documentElement.lang=l;document.documentElement.dir="rtl";document.documentElement.setAttribute("data-lang",l);document.documentElement.setAttribute("data-ns","")}}catch(e){}</script>
<style>${FONTS(R, jost, jostx, urb, heb)}
${css}</style>`;
    const share = `<div class="sh69"><button type="button" class="sh69b btn" aria-haspopup="menu" aria-expanded="false" data-title="${q(name)} · SILAVU" data-text="${q(desc)}" data-img="${q(og)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 13v6.5h14V13" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg><span ${'data-en="Share" data-he="שיתוף"'}>Share</span></button>
        <div class="sh69m" role="menu" hidden>
          <button type="button" role="menuitem" data-act="copy"><span data-en="Copy the link" data-he="העתקת הקישור">Copy the link</span></button>
          <a role="menuitem" data-act="wa" target="_blank" rel="noopener" href="#">WhatsApp</a>
          <a role="menuitem" data-act="pin" target="_blank" rel="noopener" href="#">Pinterest</a>
          <a role="menuitem" data-act="mail" href="#"><span data-en="Email" data-he="אימייל">Email</span></a>
        </div><span class="sh69ok" role="status" aria-live="polite"></span></div>`;
    const main = `${markDefs()}
<main class="pp14" id="main">
  <section class="pphero" aria-labelledby="pn">
    <div class="ppg" aria-roledescription="carousel" aria-label="${q(name)}">
      <ul class="pptrack" tabindex="0" aria-label="Photographs, use the arrow keys" data-aria-he="תמונות, אפשר לעבור עם החצים">${slides.join("")}</ul>
      <button class="ppar prev" type="button" aria-label="Previous" data-he-label="הקודמת"></button><button class="ppar next" type="button" aria-label="Next" data-he-label="הבאה"></button>
      <span class="ppn" aria-hidden="true"><b>1</b> / ${slides.length}</span>
      <div class="ppdots" aria-hidden="true">${slides.map((s, i) => `<i${i ? "" : ' class="on"'}></i>`).join("")}</div>
      <div class="ppthumbs">${thumbs}</div>
    </div>
    <div class="ppinfo">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="${r.home}">SILAVU</a><i aria-hidden="true">/</i><a href="${r.jewellery}" data-en="Jewellery" data-he="תכשיטים">Jewellery</a><i aria-hidden="true">/</i>${col ? `<a href="${r.collection(col.id)}">${col.name}</a>` : `<a href="${r.category(p.cat)}">${T(p.kind)}</a>`}</nav>
      ${T(p.kind, "p", "cck")}
      ${T(p.name, "h1", "ppname").replace("<h1", '<h1 id="pn"')}
      ${T(p.line, "p", "ccl")}
      <dl class="ppkey">${keys}</dl>
      <div class="cca pp69a" id="ppcta">
        <a class="btn solid" href="${r.enquire(p.id)}" data-sel="${q(p.id)}" data-en="Enquire about this piece" data-he="פנייה על התכשיט">Enquire about this piece</a>
        ${share}
      </div>
      <p class="pp69alt">${bracelet ? `<a class="lnk" href="${r.build}" data-en="Or design your own bracelet" data-he="או עצבו צמיד משלכם">Or design your own bracelet</a>` : ""}<a class="lnk" href="${r.viewing}" data-en="Book a private viewing" data-he="לתיאום פגישה פרטית">Book a private viewing</a></p>
      ${T(S("Price on request · Made to order · Seen in private, by appointment", "מחיר לפי בקשה · מיוצר לפי הזמנה · בפגישה פרטית, בתיאום מראש"), "p", "ppnote")}
    </div>
  </section>

  ${p.story ? `<section class="ppstory" aria-label="The story" data-aria-he="הסיפור">
    ${markUse("ppmk")}
    ${T(p.story, "p")}
  </section>` : ""}

  ${specs ? `<section class="ppspec" aria-labelledby="sph">
    <h2 class="k14" id="sph" data-en="The details" data-he="הפרטים">The details</h2>
    <dl>${specs}</dl>
  </section>` : ""}

  <section class="ppmore" aria-labelledby="mh">
    <h2 class="k14" id="mh" data-en="Also in the collection" data-he="עוד בקולקציה">Also in the collection</h2>
    <ul style="--n:${others.length}">${others.map(card).join("")}</ul>
    <p class="pp69all"><a class="btn" href="${r.jewellery}" data-en="All the jewellery" data-he="לכל התכשיטים">All the jewellery</a>${p.id === "cadence" ? `<a class="btn" href="${r.designer}" data-en="Design your own tennis bracelet" data-he="עצבו צמיד טניס משלכם">Design your own tennis bracelet</a>` : ""}</p>
  </section>
</main>
<div class="ppbox" role="dialog" aria-modal="true" aria-label="Enlarged" hidden><img alt=""><button class="ppx" type="button" aria-label="Close" data-he-label="סגירה"></button><button class="ppar prev" type="button" aria-label="Previous"></button><button class="ppar next" type="button" aria-label="Next"></button></div>
<div class="pp69bar" aria-hidden="true"><span class="pp69bn">${T(p.name)}</span><a class="btn solid" href="${r.enquire(p.id)}" data-sel="${q(p.id)}" tabindex="-1" data-en="Enquire" data-he="פנייה">Enquire</a></div>`;
    const page = wrap({ c, R, head, main, extraJs: js, PIECES });
    return { id: p.id, html: he ? heHtmlTag(heText(page)) : page };
  });
}
