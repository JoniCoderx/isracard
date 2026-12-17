/* One place for every address a /test69/ page links to (the house, 17 Dec 2026: "the product pages still link to
   test14"). Every page of the preview (the home, the jewellery, each piece, About) takes its links from here, so a
   preview can move to a new home by changing HOME alone, and production by changing it to "".
   R is the way back to the site root from the page that links ("", "../", "../../"). */
export const HOME = "test69/";

/* each piece's permanent address under /jewellery/ (the old /pieces/<id>/ addresses forward here) */
export const SLUG = {
  knot: "moment-white-gold-bracelet",
  ring: "icon-diamond-ring",
  pave: "soul-diamond-necklace",
  aura: "aura-diamond-earrings",
  promise: "promise-baguette-engagement-ring",
  blush: "blush-pink-sapphire-eternity-ring",
  cadence: "cadence-diamond-tennis-bracelet",
};
export const slug = id => SLUG[id] || id;

/* the language being written: "en" at the address itself, "he" one folder down (/he/). The Hebrew pages sit one step
   deeper, so their way back to the root gains a "../" (UP), and every link they write stays in Hebrew. */
export let LANG = "en";
export function setLang(l) { LANG = l === "he" ? "he" : "en"; }
export const UP = () => LANG === "he" ? "../" : "";
export const LP = () => LANG === "he" ? "he/" : "";

export function routes(R) {
  const H = R + HOME + LP();
  return {
    home: H,
    section: id => H + "#" + id,
    build: H + "#build",
    viewing: H + "?for=viewing#concierge",
    /* an enquiry about one piece: the form opens with the piece already named */
    enquire: id => H + "?for=viewing&piece=" + encodeURIComponent(id) + "#concierge",
    jewellery: H + "jewellery/",
    category: c => H + "jewellery/?c=" + encodeURIComponent(c),
    collection: c => H + "jewellery/?collection=" + encodeURIComponent(c),
    piece: id => H + "jewellery/" + slug(id) + "/",
    about: H + "about/",
    guide: R + "guide/" + LP(),
    /* a page of the guide, in the language being written ("ring-size/") */
    guidePage: p => R + "guide/" + LP() + p,
    designer: H + "design-your-tennis-bracelet/",
    doc: name => R + name + "/",
  };
}

/* The three signature collections. Each holds the pieces the house has made in it so far (pieces.mjs); a collection
   with none is left out of every menu. */
export const COLLECTIONS = [
  { id: "moment", name: "MOMENT", line: { en: "Everyday icons", he: "אייקונים לכל יום" }, pieces: ["knot"], img: "models/bracelet-900.jpg", pos: "45% 60%" },
  { id: "icon", name: "ICON", line: { en: "Signature pieces", he: "תכשיטי חתימה" }, pieces: ["ring"], img: "img/ring-worn-900.jpg", pos: "55% 45%" },
  { id: "soul", name: "SOUL", line: { en: "Personal expressions", he: "ביטוי אישי" }, pieces: ["pave"], img: "img/necklace-worn-900.jpg", pos: "50% 40%" },
];

/* The kinds, read from each piece's own `cat`, plus two the house names by use: engagement (the engagement ring)
   and tennis (a line of diamonds all the way round, which is what CADENCE is). */
export const CATEGORIES = [
  { id: "rings", en: "Rings", he: "טבעות", test: p => p.cat === "rings" },
  { id: "bracelets", en: "Bracelets", he: "צמידים", test: p => p.cat === "bracelets" },
  { id: "earrings", en: "Earrings", he: "עגילים", test: p => p.cat === "earrings" },
  { id: "necklaces", en: "Necklaces", he: "שרשראות", test: p => p.cat === "necklaces" },
  { id: "tennis", en: "Tennis", he: "צמידי טניס", test: p => p.id === "cadence" },
  { id: "engagement", en: "Engagement", he: "אירוסין", test: p => /engagement/i.test((p.kind && p.kind.en) || "") },
];

/* one photograph per kind, each a different piece from the collections' own, so the picture changes as the menu is read */
const CAT_IMG = { rings: "img/blush-worn-900.jpg", bracelets: "img/cadence-worn-900.jpg", earrings: "img/aura-worn-900.jpg", necklaces: "img/necklace-front-900.jpg", tennis: "img/cadence-side-900.jpg", engagement: "img/promise-front-900.jpg" };

export const shownPieces = PIECES => PIECES.filter(p => p.id && !p.exceptional && !p.preview);

/* the jewellery menu, as data: the desktop panel and the phone sheet are both drawn from this */
export function navData(PIECES, R) {
  const r = routes(R), shown = shownPieces(PIECES);
  const shot = id => { const p = shown.find(x => x.id === id); if (!p) return null; const s = p.shots.find(x => /-worn$/.test(x.img)) || p.shots[0]; return R + "img/" + s.img + "-900.jpg"; };
  const firstOf = c => { const p = shown.find(c.test); return p ? shot(p.id) : null; };
  const cols = COLLECTIONS.filter(c => c.pieces.some(id => shown.some(p => p.id === id)))
    .map(c => ({ href: r.collection(c.id), en: c.name, he: c.name, sub: c.line, img: R + c.img }));
  const cats = CATEGORIES.filter(c => c.id !== "engagement" && shown.some(c.test))
    .map(c => ({ href: r.category(c.id), en: c.en, he: c.he, img: CAT_IMG[c.id] ? R + CAT_IMG[c.id] : firstOf(c) }));
  const eng = CATEGORIES.find(c => c.id === "engagement");
  const disc = [
    shown.some(eng.test) ? { href: r.category("engagement"), en: "Engagement", he: "אירוסין", img: R + CAT_IMG.engagement } : null,
    { href: r.build, en: "Design your bracelet", he: "עצבו את הצמיד שלכם", img: R + "img/knot-macro-900.jpg" },
    { href: r.guide, en: "The jewellery guide", he: "מדריך התכשיטים", img: R + "img/ring-macro-900.jpg" },
    { href: r.jewellery, en: "View all jewellery", he: "לכל התכשיטים", img: R + "models/necklace-900.jpg", all: true },
  ].filter(Boolean);
  return [
    { k: { en: "Signature collections", he: "קולקציות החתימה" }, items: cols, big: true },
    { k: { en: "Shop by category", he: "לפי קטגוריה" }, items: cats },
    { k: { en: "Discover", he: "לגלות" }, items: disc },
  ];
}
