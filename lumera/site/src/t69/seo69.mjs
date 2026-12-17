/* What search engines and shared links read on every /test69/ page (the SEO plan, 17 Dec 2026).
   - CANON is the permanent address of the house. Canonicals and structured-data identifiers always name it, so the
     preview already carries the production configuration; pictures use the address the page is served from, so a
     shared preview link still shows its image.
   - ROBOTS: every preview stays out of search (noindex). The production build (HOME === "") is the only one that
     says index, and it is not published without the owner's GO.
   - Only the house's own facts: the names, references, metals and stones of pieces.mjs. No price, review,
     address or availability is stated, so no offer is marked up ("Price on request"). */
import { HOME, SLUG, slug, LANG } from "./routes69.mjs";
export const isHe = () => LANG === "he";
/* the same path in the language being written: "/jewellery/" or "/he/jewellery/" */
export const lpath = p => (LANG === "he" ? "/he" : "") + p;
export { SLUG, slug };

export const CANON = "https://silavu.com";
export const ROBOTS = HOME ? "noindex,nofollow" : "index,follow,max-image-preview:large";
export const ORG_ID = CANON + "/#organization";
export const SITE_ID = CANON + "/#website";


/* the search title of each piece: collection name, then what it is (from its own description) */
export const PIECE_TITLE = {
  knot: "SILAVU MOMENT · White Gold Knot Bracelet",
  ring: "SILAVU ICON · Diamond Knot Ring",
  pave: "SILAVU SOUL · Diamond Knot Pendant Necklace",
  aura: "SILAVU AURA · Diamond Knot Stud Earrings",
  promise: "SILAVU PROMISE · Baguette Diamond Engagement Ring",
  blush: "SILAVU BLUSH · Pink Sapphire Eternity Ring",
  cadence: "SILAVU CADENCE · Diamond Tennis Bracelet",
};

export const PIECE_TITLE_HE = {
  knot: "SILAVU MOMENT · צמיד זהב לבן",
  ring: "SILAVU ICON · טבעת יהלומים",
  pave: "SILAVU SOUL · שרשרת תליון יהלומים",
  aura: "SILAVU AURA · עגילי יהלומים צמודים",
  promise: "SILAVU PROMISE · טבעת אירוסין עם יהלום בגט",
  blush: "SILAVU BLUSH · טבעת נצח עם ספירים ורודים",
  cadence: "SILAVU CADENCE · צמיד טניס יהלומים",
};
export const pieceTitle = id => (isHe() ? PIECE_TITLE_HE : PIECE_TITLE)[id];
export const ON_REQUEST = () => isHe() ? "המחיר לפי בקשה." : "Price on request.";

export const PAGE = {
  home: { path: "/", title: "SILAVU · Fine Jewellery", titleHe: "SILAVU · תכשיטי יוקרה",
    desc: "Discover SILAVU fine jewellery. Diamond rings, necklaces, bracelets and earrings, crafted for everyday elegance.",
    ogTitle: "SILAVU · Fine Jewellery", ogDesc: "Fine jewellery, timeless by design.",
    he: { title: "SILAVU · תכשיטי יוקרה", desc: "גלו את תכשיטי היוקרה של SILAVU: טבעות, שרשראות, צמידים ועגילי יהלומים, לאלגנטיות של כל יום.",
      ogTitle: "SILAVU · תכשיטי יוקרה", ogDesc: "תכשיטי יוקרה, על־זמניים בעיצובם." } },
  jewellery: { path: "/jewellery/", title: "Fine Jewellery · Rings, Bracelets, Necklaces & Earrings · SILAVU",
    desc: "SILAVU fine jewellery in 18K gold: diamond rings, bracelets, a pendant necklace and stud earrings from the MOMENT, ICON and SOUL collections.",
    he: { title: "תכשיטי יוקרה · טבעות, צמידים, שרשראות ועגילים · SILAVU", desc: "תכשיטי SILAVU מזהב 18K: טבעות יהלומים, צמידים, שרשרת תליון ועגילים צמודים מהקולקציות MOMENT, ICON ו־SOUL." } },
  about: { path: "/about/", title: "About SILAVU · Fine Jewellery",
    he: { title: "אודות SILAVU · תכשיטי יוקרה", desc: "הקשר של SILAVU, החתימה המשותפת ל־MOMENT, ICON ו־SOUL, והבית שמאחוריו." } },
};

/* one house, named the same way on every page; the home carries it in full, other pages point at it */
export function orgGraph(img) {
  return [
    { "@type": "Organization", "@id": ORG_ID, "name": "SILAVU", "url": CANON + "/",
      "logo": { "@type": "ImageObject", "url": CANON + "/logo-1024.png", "width": 1024, "height": 1024 },
      "image": img, "slogan": "The Line of Desire", "description": "Fine jewellery, timeless by design.",
      "sameAs": ["https://www.pinterest.com/silavu/"] },
    { "@type": "WebSite", "@id": SITE_ID, "url": CANON + "/", "name": "SILAVU", "alternateName": "SILAVU Fine Jewellery",
      "inLanguage": ["en-GB", "he"], "publisher": { "@id": ORG_ID } },
  ];
}
export const brand = { "@type": "Brand", "name": "SILAVU" };
/* breadcrumbs in the language being written: paths are given without /he/, names as [en, he] or one name */
export const crumbs = list => ({ "@type": "BreadcrumbList", "itemListElement": list.map(([name, p], i) => ({ "@type": "ListItem", "position": i + 1,
  "name": Array.isArray(name) ? name[isHe() ? 1 : 0] : name, "item": CANON + lpath(p) })) });
export const inLang = () => isHe() ? "he" : "en-GB";
export const ogLocale = () => isHe() ? '<meta property="og:locale" content="he_IL"><meta property="og:locale:alternate" content="en_GB">' : '<meta property="og:locale" content="en_GB"><meta property="og:locale:alternate" content="he_IL">';
export const ld = graph => `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>`;

/* the specification rows a piece states, read for structured data */
export const spec = (p, re) => { const s = (p.specs || []).find(x => re.test(x[0].en)); return s ? s[1].en : undefined; };

/* a forwarding page at an old address: people and old links land on the new one, search reads the canonical */
export const forward = (to, canon) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>SILAVU</title>
<meta name="robots" content="noindex,follow"><link rel="canonical" href="${canon}">
<meta http-equiv="refresh" content="0;url=${to}">
<script>location.replace(${JSON.stringify(to)} + location.search + location.hash)</script>
</head><body><a href="${to}">SILAVU</a></body></html>
`;
