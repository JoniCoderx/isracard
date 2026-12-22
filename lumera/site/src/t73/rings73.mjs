/* Three new rings in test73 (the house, 22 Dec 2026): VOW, MUSE and DUET, until the next design round.
   Each page is the site's own product page (ICON's, the same template as SOUL's: gallery of four photographs and a
   film, the facts, the inquiry), with only what the house supplied written into it: the name, the kind of piece, the
   colour of the gold, the stones and the description, in English, Hebrew and Arabic (the Arabic in ar/site-rings.json).
   No collection, reference, purity, weights, sizes, stone origin or price is stated; the price is "on request".
   The photographs and films are concept imagery (public/p73/<id>/), to be confirmed against the finished pieces. */
import fs from "node:fs";
import path from "node:path";

const L = (en, he) => ({ en, he });
export const RINGS73 = [
  { id: "vow", slug: "vow-oval-diamond-ring", name: "VOW", tags: "rings engagement",
    kind: L("Engagement ring", "טבעת אירוסין"), kindLd: "Engagement ring",
    title: L("SILAVU VOW · Oval Diamond Engagement Ring", "SILAVU VOW · טבעת אירוסין עם יהלום אובלי"),
    full: L("SILAVU VOW Ring", "טבעת SILAVU VOW"),
    desc: L("An oval diamond solitaire in yellow gold.", "טבעת סוליטר בזהב צהוב עם יהלום אובלי."),
    metal: L("Yellow gold", "זהב צהוב"), stones: L("One oval diamond", "יהלום אובלי אחד") },
  { id: "muse", slug: "muse-marquise-diamond-ring", name: "MUSE", tags: "rings",
    kind: L("Ring", "טבעת"), kindLd: "Ring",
    title: L("SILAVU MUSE · Marquise Diamond Ring", "SILAVU MUSE · טבעת יהלום מרקיזה"),
    full: L("SILAVU MUSE Ring", "טבעת SILAVU MUSE"),
    desc: L("A marquise diamond sits at a gentle angle on a slender rose gold band. Two round diamonds on each side taper in size toward the band.", "יהלום מרקיזה משובץ באלכסון עדין על חישוק דק מזהב ורוד. מכל צד משובצים שני יהלומים עגולים, כשהקטן מביניהם בקצה."),
    metal: L("Rose gold", "זהב ורוד"), stones: L("One marquise diamond and four round diamonds", "יהלום מרקיזה אחד וארבעה יהלומים עגולים") },
  { id: "duet", slug: "duet-pear-diamond-ring", name: "DUET", tags: "rings",
    kind: L("Ring", "טבעת"), kindLd: "Ring",
    title: L("SILAVU DUET · Pear Diamond Ring", "SILAVU DUET · טבעת יהלומי טיפה"),
    full: L("SILAVU DUET Ring", "טבעת SILAVU DUET"),
    desc: L("Two pear-shaped diamonds face each other on a slender band of white gold. Their tips almost meet, one just above the other.", "שני יהלומים בצורת טיפה פונים זה אל זה על חישוק דק מזהב לבן. קצותיהם כמעט נוגעים, האחד מעט מעל השני."),
    metal: L("White gold", "זהב לבן"), stones: L("Two pear-shaped diamonds", "שני יהלומים בצורת טיפה") },
  { id: "arc", slug: "arc-diamond-ring", name: "ARC", tags: "rings",
    kind: L("Ring", "טבעת"), kindLd: "Ring",
    title: L("SILAVU ARC · Curved Diamond Ring", "SILAVU ARC · טבעת יהלומים בקשת"),
    full: L("SILAVU ARC Ring", "טבעת SILAVU ARC"),
    desc: L("Nine round diamonds trace a shallow curve in white gold. A slightly larger diamond sits at its lowest point.", "תשעה יהלומים עגולים משובצים בקשת עדינה של זהב לבן. במרכז הקשת יהלום מעט גדול יותר."),
    metal: L("White gold", "זהב לבן"), stones: L("Nine round diamonds", "תשעה יהלומים עגולים") },
];
/* the rest of the DUET family (the owner approved the designs on 22 Dec 2026). Only what the photographs show is said: no
   reference, lengths, sizes, weights or how the bangle locks, until the goldsmith supplies them */
const PEARS = L("Two pear-shaped diamonds", "שני יהלומים בצורת טיפה"), WHITE = L("White gold", "זהב לבן");
const FAM = (id, slug, tags, name, kind, kindLd, title, desc, stones) => ({ id, slug, name: "DUET", tags, crumb: tags, kind, kindLd, title, full: name, desc, metal: WHITE, stones: stones || PEARS });
RINGS73.push(
  FAM("dbangle", "duet-diamond-bracelet", "bracelets", L("SILAVU DUET Bracelet", "צמיד SILAVU DUET"), L("Bracelet", "צמיד"), "Bracelet", L("SILAVU DUET · Pear Diamond Bracelet", "SILAVU DUET · צמיד יהלומי טיפה"),
    L("A slender rigid bracelet, open at the front. Two pear-shaped diamonds face each other across the opening.", "צמיד קשיח ודק, פתוח בחזיתו. שני יהלומים בצורת טיפה פונים זה אל זה משני צדי הפתח.")),
  FAM("dneck", "duet-diamond-necklace", "necklaces", L("SILAVU DUET Necklace", "שרשרת SILAVU DUET"), L("Necklace", "שרשרת"), "Necklace", L("SILAVU DUET · Pear Diamond Necklace", "SILAVU DUET · שרשרת יהלומי טיפה"),
    L("Two pear-shaped diamonds meet tip to tip at the center of a fine chain.", "שני יהלומים בצורת טיפה נפגשים קצה אל קצה במרכזה של שרשרת עדינה.")),
  FAM("dear", "duet-diamond-earrings", "earrings", L("SILAVU DUET Earrings", "עגילי SILAVU DUET"), L("Earrings", "עגילים"), "Earrings", L("SILAVU DUET · Pear Diamond Earrings", "SILAVU DUET · עגילי יהלומי טיפה"),
    L("A pair of stud earrings. On each one, two pear-shaped diamonds meet tip to tip.", "זוג עגילים צמודים. בכל עגיל שני יהלומים בצורת טיפה נפגשים קצה אל קצה."), L("Two pear-shaped diamonds in each earring", "שני יהלומים בצורת טיפה בכל עגיל")),
);
/* TRIA (the owner's own collection, 22 Dec 2026: "Three shapes. One story."): the same rule, only what the photographs show */
const THREE = L("One round, one emerald-cut and one pear-shaped diamond", "יהלום עגול, יהלום בליטוש אמרלד ויהלום בצורת טיפה");
const TRIA = (...a) => ({ ...FAM(...a), name: "TRIA", stones: a[8] || THREE });
RINGS73.push(
  TRIA("tria", "tria-diamond-ring", "rings", L("SILAVU TRIA Ring", "טבעת SILAVU TRIA"), L("Ring", "טבעת"), "Ring", L("SILAVU TRIA · Three-Diamond Ring", "SILAVU TRIA · טבעת שלושה יהלומים"),
    L("Three diamonds in smooth gold bezels sit along a slender band: a round, an emerald cut and a pear.", "שלושה יהלומים במסגרות זהב חלקות לאורך חישוק דק: עגול, אמרלד וטיפה.")),
  TRIA("tbangle", "tria-diamond-bracelet", "bracelets", L("SILAVU TRIA Bracelet", "צמיד SILAVU TRIA"), L("Bracelet", "צמיד"), "Bracelet", L("SILAVU TRIA · Three-Diamond Bracelet", "SILAVU TRIA · צמיד שלושה יהלומים"),
    L("A slender rigid bracelet. At the front, three diamonds in smooth gold bezels: a round, an emerald cut and a pear.", "צמיד קשיח ודק. בחזיתו שלושה יהלומים במסגרות זהב חלקות: עגול, אמרלד וטיפה.")),
  TRIA("tneck", "tria-diamond-necklace", "necklaces", L("SILAVU TRIA Necklace", "שרשרת SILAVU TRIA"), L("Necklace", "שרשרת"), "Necklace", L("SILAVU TRIA · Three-Diamond Necklace", "SILAVU TRIA · שרשרת שלושה יהלומים"),
    L("Three diamonds in one line at the center of a fine chain: a round, an emerald cut and a pear, joined by short gold bars.", "שלושה יהלומים בקו אחד במרכזה של שרשרת עדינה: עגול, אמרלד וטיפה, מחוברים בגשרי זהב קצרים.")),
  TRIA("tear", "tria-diamond-earrings", "earrings", L("SILAVU TRIA Earrings", "עגילי SILAVU TRIA"), L("Earrings", "עגילים"), "Earrings", L("SILAVU TRIA · Three-Diamond Drop Earrings", "SILAVU TRIA · עגילים תלויים, שלושה יהלומים"),
    L("Drop earrings in three shapes: a round diamond at the ear, an emerald cut below it, and a pear at the end.", "עגילים תלויים בשלוש צורות: יהלום עגול על האוזן, מתחתיו אמרלד, ובקצה טיפה."), L("One round, one emerald-cut and one pear-shaped diamond in each earring", "בכל עגיל יהלום עגול, יהלום בליטוש אמרלד ויהלום בצורת טיפה")),
);
/* SILLAGE (the owner approved it on 22 Dec 2026): the same rule, only what the photographs show */
const TRAIL = L("One marquise and seven round diamonds", "יהלום מרקיזה אחד ושבעה יהלומים עגולים");
const SILL = (...a) => ({ ...FAM(...a), name: "SILLAGE", stones: a[8] || TRAIL });
RINGS73.push(
  SILL("sillage", "sillage-diamond-ring", "rings", L("SILAVU SILLAGE Ring", "טבעת SILAVU SILLAGE"), L("Ring", "טבעת"), "Ring", L("SILAVU SILLAGE · Marquise Diamond Ring", "SILAVU SILLAGE · טבעת יהלום מרקיזה"),
    L("Two flowing gold curves with an open space between them. Seven graduated round diamonds follow the lower curve, and a marquise diamond sits at an angle in the opening.", "שני קימורי זהב זורמים וביניהם חלל פתוח. שבעה יהלומים עגולים בגדלים משתנים לאורך הקימור התחתון, ויהלום מרקיזה משובץ באלכסון בתוך הפתח.")),
  SILL("lbangle", "sillage-diamond-bracelet", "bracelets", L("SILAVU SILLAGE Bracelet", "צמיד SILAVU SILLAGE"), L("Bracelet", "צמיד"), "Bracelet", L("SILAVU SILLAGE · Marquise Diamond Bracelet", "SILAVU SILLAGE · צמיד יהלום מרקיזה"),
    L("A slender rigid bracelet that parts into two curves at the front. Seven graduated round diamonds follow the lower curve, and a marquise diamond sits at an angle in the opening.", "צמיד קשיח ודק שנפתח בחזיתו לשני קימורים. שבעה יהלומים עגולים בגדלים משתנים לאורך הקימור התחתון, ויהלום מרקיזה משובץ באלכסון בתוך הפתח.")),
  SILL("lneck", "sillage-diamond-necklace", "necklaces", L("SILAVU SILLAGE Necklace", "שרשרת SILAVU SILLAGE"), L("Necklace", "שרשרת"), "Necklace", L("SILAVU SILLAGE · Marquise Diamond Necklace", "SILAVU SILLAGE · שרשרת יהלום מרקיזה"),
    L("A slender pendant of two gold curves on a fine chain. Seven graduated round diamonds follow the lower curve, and a marquise diamond sits at an angle in the opening.", "תליון דק של שני קימורי זהב על שרשרת עדינה. שבעה יהלומים עגולים בגדלים משתנים לאורך הקימור התחתון, ויהלום מרקיזה משובץ באלכסון בתוך הפתח.")),
  SILL("lear", "sillage-diamond-earrings", "earrings", L("SILAVU SILLAGE Earrings", "עגילי SILAVU SILLAGE"), L("Earrings", "עגילים"), "Earrings", L("SILAVU SILLAGE · Marquise Diamond Earrings", "SILAVU SILLAGE · עגילי יהלום מרקיזה"),
    L("A pair of earrings that sit close to the lobe. Each one is drawn in two gold curves, with seven graduated round diamonds and a marquise diamond in the opening.", "זוג עגילים צמודים לתנוך. כל עגיל בנוי משני קימורי זהב, עם שבעה יהלומים עגולים בגדלים משתנים ויהלום מרקיזה בתוך הפתח."), L("One marquise and seven round diamonds in each earring", "בכל עגיל יהלום מרקיזה ושבעה יהלומים עגולים")),
);
/* ÉCLIPSE (the owner's own set, 22 Dec 2026): the same rule; the stone counts are the owner's brief */
const NINE = L("Nine round diamonds and one larger round diamond", "תשעה יהלומים עגולים ויהלום עגול אחד גדול יותר");
const ECLIPSE = (...a) => ({ ...FAM(...a), name: "ÉCLIPSE", stones: a[8] || NINE });
RINGS73.push(
  ECLIPSE("eclipse", "eclipse-diamond-ring", "rings", L("SILAVU ÉCLIPSE Ring", "טבעת SILAVU ÉCLIPSE"), L("Ring", "טבעת"), "Ring", L("SILAVU ÉCLIPSE · Diamond Circle Ring", "SILAVU ÉCLIPSE · טבעת עיגול יהלומים"),
    L("An open gold circle on a slender band. Nine graduated round diamonds follow its left side, and a larger round diamond in a gold bezel rests inside.", "עיגול זהב פתוח על חישוק דק. תשעה יהלומים עגולים בגדלים משתנים לאורך צדו השמאלי, ויהלום עגול גדול יותר במסגרת זהב נח בתוכו.")),
  ECLIPSE("ebrac", "eclipse-diamond-bracelet", "bracelets", L("SILAVU ÉCLIPSE Bracelet", "צמיד SILAVU ÉCLIPSE"), L("Bracelet", "צמיד"), "Bracelet", L("SILAVU ÉCLIPSE · Diamond Circle Bracelet", "SILAVU ÉCLIPSE · צמיד עיגול יהלומים"),
    L("An open gold circle on a fine chain. Sixteen graduated round diamonds follow its left side, and a larger round diamond in a gold bezel rests inside.", "עיגול זהב פתוח על שרשרת עדינה לפרק היד. שישה עשר יהלומים עגולים בגדלים משתנים לאורך צדו השמאלי, ויהלום עגול גדול יותר במסגרת זהב נח בתוכו."), L("Sixteen round diamonds and one larger round diamond", "שישה עשר יהלומים עגולים ויהלום עגול אחד גדול יותר")),
  ECLIPSE("eneck", "eclipse-diamond-necklace", "necklaces", L("SILAVU ÉCLIPSE Necklace", "שרשרת SILAVU ÉCLIPSE"), L("Necklace", "שרשרת"), "Necklace", L("SILAVU ÉCLIPSE · Diamond Circle Necklace", "SILAVU ÉCLIPSE · שרשרת עיגול יהלומים"),
    L("An open gold circle held at two points by a fine chain. Sixteen graduated round diamonds follow its left side, and a larger round diamond in a gold bezel rests inside.", "עיגול זהב פתוח, אחוז בשתי נקודות בשרשרת עדינה. שישה עשר יהלומים עגולים בגדלים משתנים לאורך צדו השמאלי, ויהלום עגול גדול יותר במסגרת זהב נח בתוכו."), L("Sixteen round diamonds and one larger round diamond", "שישה עשר יהלומים עגולים ויהלום עגול אחד גדול יותר")),
  ECLIPSE("eear", "eclipse-diamond-earrings", "earrings", L("SILAVU ÉCLIPSE Earrings", "עגילי SILAVU ÉCLIPSE"), L("Earrings", "עגילים"), "Earrings", L("SILAVU ÉCLIPSE · Diamond Circle Earrings", "SILAVU ÉCLIPSE · עגילי עיגול יהלומים"),
    L("A mirrored pair of open gold circles that sit flat on the lobe. Each one carries nine graduated round diamonds and a larger round diamond in a gold bezel.", "זוג עיגולי זהב פתוחים, תמונת מראה זה של זה, שיושבים צמוד לתנוך. בכל עגיל תשעה יהלומים עגולים בגדלים משתנים ויהלום עגול גדול יותר במסגרת זהב."), L("Nine round diamonds and one larger round diamond in each earring", "בכל עגיל תשעה יהלומים עגולים ויהלום עגול אחד גדול יותר")),
);
/* what each photograph shows (the same five views for the three rings) */
const VIEWS = [
  L("The SILAVU {N} ring, from the front", "טבעת SILAVU {N}, מלפנים"),
  L("The SILAVU {N} ring worn on the hand", "טבעת SILAVU {N} ענודה על היד"),
  L("The SILAVU {N} ring from three quarters", "טבעת SILAVU {N} מזווית של שלושה רבעים"),
  L("The diamonds of the {N} ring, close", "היהלומים של טבעת {N}, מקרוב"),
  L("The SILAVU {N} ring on black", "טבעת SILAVU {N} על רקע שחור"),
];
const LIVE = "https://jonicoderx.github.io/isracard/", CANON = "https://silavu.com";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const de = (o) => `data-en="${esc(o.en)}" data-he="${esc(o.he)}"`;
const must = (x, re, to, what) => { if (!re.test(x)) throw new Error("test73 rings: " + what); return x.replace(re, to); };

function page(x, r, he) {
  const t = (o) => (he ? o.he : o.en), up = (x.match(/<link rel="icon" href="((?:\.\.\/)+)favicon/) || [])[1];
  if (!up) throw new Error("test73 rings: page depth");
  const img = (n, w) => `${up}p73/${r.id}/${n}-${w}.webp`, alt = (i) => ({ en: VIEWS[i].en.replace("{N}", r.name), he: VIEWS[i].he.replace("{N}", r.name) });
  const url = `${CANON}${he ? "/he" : ""}/jewellery/${r.slug}/`, ogi = `${LIVE}p73/${r.id}/01-1254.webp`, d2 = t(r.desc) + (he ? " מחיר לפי בקשה." : " Price on request.");
  /* every address of ICON's page becomes this ring's */
  x = x.split("jewellery/icon-diamond-ring/").join(`jewellery/${r.slug}/`);
  /* head */
  x = must(x, /<title>[^<]*<\/title>/, () => `<title>${esc(t(r.title))}</title>`, "title");
  x = x.replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*"/g, (m, a) => a + esc(d2) + '"')
    .replace(/(<meta (?:property|name)="(?:og:title|twitter:title)" content=")[^"]*"/g, (m, a) => a + esc(t(r.title)) + '"')
    .replace(/(<meta (?:property|name)="(?:og:image|twitter:image)" content=")[^"]*"/g, (m, a) => a + ogi + '"')
    .replace(/(<meta property="og:image:alt" content=")[^"]*"/, (m, a) => a + esc(t(alt(0))) + '"');
  const ld = { "@context": "https://schema.org", "@graph": [
    { "@type": "Product", "@id": url + "#product", name: t(r.full), url, image: [1, 2, 3, 4, 5].map((n) => `${LIVE}p73/${r.id}/0${n}-1254.webp`), description: t(r.desc), category: he ? r.kind.he : r.kindLd, material: t(r.metal), brand: { "@type": "Brand", name: "SILAVU" } },
    { "@type": "WebPage", "@id": url, url, name: t(r.title), inLanguage: he ? "he" : "en-US", isPartOf: { "@id": CANON + "/#website" }, publisher: { "@id": CANON + "/#organization" }, mainEntity: { "@id": url + "#product" }, breadcrumb: { "@id": url + "#breadcrumb" } },
    { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: [
      { "@type": "ListItem", position: 1, name: "SILAVU", item: CANON + (he ? "/he/" : "/") },
      { "@type": "ListItem", position: 2, name: he ? "תכשיטים" : "Jewelry", item: CANON + (he ? "/he" : "") + "/jewellery/" },
      { "@type": "ListItem", position: 3, name: t(r.full), item: url }] }] };
  x = must(x, /<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => `<script type="application/ld+json">${JSON.stringify(ld)}</script>`, "structured data");
  /* gallery: four photographs, then the film (muted, looping, its poster the fifth photograph) */
  const slides = [0, 1, 2, 3].map((i) => `<li class="pps" data-i="${i}"><button type="button" class="ppz" aria-label="${he ? "הגדלה" : "Enlarge"}" data-he-label="הגדלה"><img src="${img("0" + (i + 1), 900)}" srcset="${img("0" + (i + 1), 640)} 640w, ${img("0" + (i + 1), 900)} 900w, ${img("0" + (i + 1), 1254)} 1254w" sizes="(min-width: 900px) 52vw, 100vw" width="1254" height="1254" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async" alt="${esc(t(alt(i)))}" data-alt-he="${esc(alt(i).he)}"></button></li>`).join("")
    + `<li class="pps film" data-i="4"><video muted loop playsinline preload="none" poster="${img("05", 1254)}" data-src="${up}p73/${r.id}/loop.mp4" data-src-sm="${up}p73/${r.id}/loop.mp4" aria-label="${esc(t(alt(4)))}" data-alt-he="${esc(alt(4).he)}"></video></li>`;
  x = must(x, /<ul class="pptrack"([^>]*)>[\s\S]*?<\/ul>/, (m, a) => `<ul class="pptrack"${a}>${slides}</ul>`, "gallery");
  const thumbs = [0, 1, 2, 3].map((i) => `<button type="button" class="ppt${i ? "" : " on"}" data-i="${i}" aria-label="${i + 1}"><img src="${img("0" + (i + 1), 640)}" alt="" loading="lazy" decoding="async"></button>`).join("")
    + `<button type="button" class="ppt" data-i="4" aria-label="${he ? "סרט" : "Film"}" data-he-label="סרט"><img src="${img("05", 640)}" alt="" loading="lazy" decoding="async"><i class="ppplay" aria-hidden="true"></i></button>`;
  x = must(x, /<div class="ppthumbs">[\s\S]*?<\/div>/, () => `<div class="ppthumbs">${thumbs}</div>`, "thumbnails");
  x = must(x, /(<span class="ppn"[^>]*><b>1<\/b> \/ )\d+/, "$15", "counter");
  x = must(x, /<div class="ppdots"([^>]*)>(?:<i[^>]*><\/i>)+<\/div>/, (m, a) => `<div class="ppdots"${a}><i class="on"></i>${"<i></i>".repeat(4)}</div>`, "dots");
  x = must(x, /(<div class="ppg" aria-roledescription="carousel" aria-label=")[^"]*"/, (m, a) => a + esc(t(r.full)) + '"', "carousel name");
  /* the facts */
  x = must(x, /(<i aria-hidden="true">\/<\/i>)<a href="([^"]*jewellery\/)\?collection=icon">ICON<\/a>/, (m, i, j) => `${i}<a href="${j}?c=rings" ${de(L("Rings", "טבעות"))}>${he ? "טבעות" : "Rings"}</a>`, "breadcrumb");
  x = must(x, /<p class="cck"[^>]*>[^<]*<\/p>/, () => `<p class="cck" ${de(r.kind)}>${esc(t(r.kind))}</p>`, "kind");
  x = must(x, /<h1 id="pn" class="ppname"[^>]*>[\s\S]*?<\/h1>/, () => `<h1 id="pn" class="ppname" data-en="SILAVU &lt;em>${r.name}&lt;/em>" data-he="SILAVU &lt;em>${r.name}&lt;/em>">SILAVU <em>${r.name}</em></h1>`, "name");
  x = must(x, /<p class="ccl"[^>]*>[\s\S]*?<\/p>/, () => `<p class="ccl" ${de(r.desc)}>${esc(t(r.desc))}</p>`, "description");
  const row = (k, v) => `<div><dt ${de(k)}>${esc(t(k))}</dt><dd ${de(v)}>${esc(t(v))}</dd></div>`;
  x = must(x, /<dl class="ppkey">[\s\S]*?<\/dl>/, () => `<dl class="ppkey">${row(L("Material", "חומר"), r.metal)}${row(L("Diamonds", "יהלומים"), r.stones)}</dl>`, "key facts");
  x = x.split("piece=ring#concierge").join(`piece=${r.id}#concierge`);
  x = must(x, /data-sel="ring"/, `data-sel="${r.id}"`, "inquiry");
  x = must(x, /(<button type="button" class="sh69b btn"[^>]*?)data-title="[^"]*" data-text="[^"]*" data-img="[^"]*"/, (m, a) => `${a}data-title="${esc(t(r.full))} · SILAVU" data-text="${esc(d2)}" data-img="${ogi}"`, "share");
  const note = L("Price on request · Seen in private, by appointment", "מחיר לפי בקשה · בפגישה פרטית, בתיאום מראש");
  x = must(x, /<p class="ppnote"[^>]*>[\s\S]*?<\/p>/, () => `<p class="ppnote" ${de(note)}>${esc(t(note))}</p>`, "note");
  /* the description is already above: no separate story; the details are only what was supplied */
  x = must(x, /\s*<section class="ppstory"[\s\S]*?<\/section>/, "", "story");
  x = must(x, /(<section class="ppspec"[^>]*>[\s\S]*?)<dl>[\s\S]*?<\/dl>/, (m, a) => `${a}<dl>${row(L("Metal", "מתכת"), r.metal)}${row(L("Stones", "אבנים"), r.stones)}${row(L("Price", "מחיר"), L("Price on request", "מחיר לפי בקשה"))}</dl>`, "details");
  if (/ICON|SLV·R·001|ring-front|18K/.test(x.slice(x.indexOf("<main"), x.indexOf('<section class="ppmore"')))) throw new Error("test73 rings: ICON left on " + r.id);
  return x;
}

/* the catalogue: a card for each ring, before PROMISE; and the list search engines read */
function card(r, he, up) {
  const t = (o) => (he ? o.he : o.en), a = { en: VIEWS[0].en.replace("{N}", r.name), he: VIEWS[0].he.replace("{N}", r.name) };
  return `<li class="sp14" data-cat="${r.crumb || "rings"}" data-tags="${r.tags}" id="${r.id}73"><a href="${up}test73/${he ? "he/" : ""}jewellery/${r.slug}/">
  <span class="sppic"><img src="${up}p73/${r.id}/01-900.webp" srcset="${up}p73/${r.id}/01-640.webp 640w, ${up}p73/${r.id}/01-900.webp 900w, ${up}p73/${r.id}/01-1254.webp 1254w" sizes="(min-width: 900px) 30vw, 90vw" width="1254" height="1254" loading="lazy" decoding="async" alt="${esc(t(a))}" data-alt-he="${esc(a.he)}"></span>
  <span class="spk" ${de(r.kind)}>${esc(t(r.kind))}</span><span class="spn" data-en="SILAVU &lt;em>${r.name}&lt;/em>" data-he="SILAVU &lt;em>${r.name}&lt;/em>">SILAVU <em>${r.name}</em></span><span class="spl" ${de(r.desc)}>${esc(t(r.desc))}</span></a></li>`;
}
function catalogue(x, he) {
  const up = (x.match(/<link rel="icon" href="((?:\.\.\/)+)favicon/) || [])[1];
  x = must(x, /<li class="sp14" data-cat="rings" data-tags="rings engagement" id="promise">/, (m) => RINGS73.map((r) => card(r, he, up)).join("\n") + "\n" + m, "catalogue card");
  x = x.replace(/("mainEntity":\{"@type":"ItemList","numberOfItems":)(\d+),"itemListElement":(\[[^\]]*\])/, (m, a, n, list) => {
    const l = JSON.parse(list); RINGS73.forEach((r) => l.push({ "@type": "ListItem", url: `${CANON}${he ? "/he" : ""}/jewellery/${r.slug}/`, name: he ? r.title.he : r.title.en }));
    l.forEach((e, i) => { e.position = i + 1; }); return a + l.length + ',"itemListElement":' + JSON.stringify(l); });
  return x;
}

export function rings73(site) {
  for (const he of [false, true]) {
    const base = path.join(site, he ? "he" : "", "jewellery"), src = fs.readFileSync(path.join(base, "icon-diamond-ring", "index.html"), "utf8");
    for (const r of RINGS73) { const d = path.join(base, r.slug); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, "index.html"), page(src, r, he)); }
    const cf = path.join(base, "index.html"); fs.writeFileSync(cf, catalogue(fs.readFileSync(cf, "utf8"), he));
  }
  console.log(`test73: ${RINGS73.length} rings added (${RINGS73.map((r) => r.name).join(", ")}), English and Hebrew; the Arabic follows`);
}
