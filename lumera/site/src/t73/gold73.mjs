/* The collection in three golds (the house, 22 Dec 2026: "לבן עם כפתור לשחור"). test73 only.
   - jewellery/ : the whole collection in the same design (kinds, filter, ?c= and ?collection= as before);
   - the pages of MOMENT, SOUL, AURA and CADENCE, like the rings' (their photographs were recoloured by gold2.py);
   - the knot pieces (ICON, MOMENT, SOUL, AURA) lead to each other, in the gold chosen: "complete the set";
   - jewellery/rings/ : the seven rings on light tiles, the gold chosen under each one, a filter by gold and stone;
   - the seven ring pages: the same new photographs, a gold selector, and everything the page already said (story,
     facts, reference, sizes, inquiry, share, private viewing). Only the words that named one gold now name three.
   The pages are white; a button turns them black and the choice is remembered (html[data-rg="dark"]).
   Photographs: public/p73/g/<ring>-<w|y|r>-<view>-<640|900|1254>.webp, made in media/packshots (free recolouring of
   one white-gold photograph per view, so shape, light and background are the same in the three golds).
   The gold a visitor picked travels with the inquiry (inq73.mjs reads silavu-gold73). */
import { DUST } from "./dust73.mjs";
import fs from "node:fs";
import path from "node:path";
import { FULL } from "./name73.mjs";

const L = (en, he) => ({ en, he });
const LIVE = "https://jonicoderx.github.io/isracard/", CANON = "https://silavu.com";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const de = (o) => `data-en="${esc(o.en)}" data-he="${esc(o.he)}"`;
const must = (x, re, to, what) => { if (!re.test(x)) throw new Error("test73 gold: " + what); return x.replace(re, to); };
const GOLD = [["w", L("White gold", "זהב לבן"), L("18K white gold", "זהב לבן 18K")], ["y", L("Yellow gold", "זהב צהוב"), L("18K yellow gold", "זהב צהוב 18K")], ["r", L("Rose gold", "זהב ורוד"), L("18K rose gold", "זהב ורוד 18K")]];
const VIEW = { "34": L("three-quarter view", "מבט שלושה רבעים"), worn: L("worn on the hand", "ענודה על היד"), top: L("from above", "מבט מלמעלה"), macro: L("close up", "מקרוב"), side: L("side view", "מבט מהצד"), signed: L("the SILAVU engraving inside the band", "חריטת SILAVU בתוך הטבעת") };
const V5 = ["34", "worn", "top", "macro", "side"];
export const GOLD_RINGS = [   /* ICON first: it is the house's symbol (22 Dec 2026) */
  { id: "icon", sel: "ring", slug: "icon-diamond-ring", name: "ICON", stone: "round", kind: L("Diamond knot ring", "טבעת הקשר ביהלומים"), views: [...V5, "signed"], film: ["v/icon-film.mp4", "img/icon-film-poster.jpg", "w", "v/icon-film-720.mp4"],
    desc: L("A sculptural 18K gold ring with the SILAVU signature set in pavé diamonds.", "טבעת פיסולית מזהב 18K, עם חתימת SILAVU משובצת ביהלומי פאווה.") },
  { id: "vow", slug: "vow-oval-diamond-ring", name: "VOW", stone: "oval", kind: L("Oval diamond ring", "טבעת יהלום אובלי"), film: ["p73/vow/loop.mp4", "p73/vow/05-1254.webp", "y"],
    desc: L("An oval diamond solitaire.", "טבעת סוליטר עם יהלום אובלי.") },
  { id: "duet", slug: "duet-pear-diamond-ring", name: "DUET", stone: "pear", kind: L("Two pear diamonds", "שני יהלומי טיפה"), film: ["p73/duet/loop.mp4", "p73/duet/05-1254.webp", "w"],
    desc: L("Two pear-shaped diamonds face each other on a slender band. Their tips almost meet, one just above the other.", "שני יהלומים בצורת טיפה פונים זה אל זה על חישוק דק. קצותיהם כמעט נוגעים, האחד מעט מעל השני.") },
  { id: "muse", slug: "muse-marquise-diamond-ring", name: "MUSE", stone: "marquise", kind: L("Marquise diamond ring", "טבעת יהלום מרקיזה"), film: ["p73/muse/loop.mp4", "p73/muse/05-1254.webp", "r"],
    desc: L("A marquise diamond sits at a gentle angle on a slender band. Two round diamonds on each side taper in size toward the band.", "יהלום מרקיזה משובץ באלכסון עדין על חישוק דק. מכל צד משובצים שני יהלומים עגולים, כשהקטן מביניהם בקצה.") },
  { id: "tria", slug: "tria-diamond-ring", name: "TRIA", stone: "round emerald pear", kind: L("Three-diamond ring", "טבעת שלושה יהלומים"),
    desc: L("Three diamonds in smooth gold bezels sit along a slender band: a round, an emerald cut and a pear.", "שלושה יהלומים במסגרות זהב חלקות לאורך חישוק דק: עגול, אמרלד וטיפה.") },
  { id: "sillage", slug: "sillage-diamond-ring", name: "SILLAGE", stone: "marquise round", kind: L("Open ring, marquise diamond", "טבעת פתוחה עם יהלום מרקיזה"),
    desc: L("Two flowing gold curves with an open space between them. Seven graduated round diamonds follow the lower curve, and a marquise diamond sits at an angle in the opening.", "שני קימורי זהב זורמים וביניהם חלל פתוח. שבעה יהלומים עגולים בגדלים משתנים לאורך הקימור התחתון, ויהלום מרקיזה משובץ באלכסון בתוך הפתח.") },
  { id: "eclipse", slug: "eclipse-diamond-ring", name: "ÉCLIPSE", stone: "round", kind: L("Open circle ring", "טבעת עיגול פתוח"),
    desc: L("An open gold circle on a slender band. Nine graduated round diamonds follow its left side, and a larger round diamond in a gold bezel rests inside.", "עיגול זהב פתוח על חישוק דק. תשעה יהלומים עגולים בגדלים משתנים לאורך צדו השמאלי, ויהלום עגול גדול יותר במסגרת זהב נח בתוכו.") },
  { id: "promise", slug: "promise-baguette-engagement-ring", name: "PROMISE", stone: "baguette", kind: L("Baguette diamond ring", "טבעת יהלום בגט"),
    desc: L("A sculpted 18K gold band that folds open along its crown to hold a single baguette diamond.", "טבעת פיסולית מזהב 18K, שנפתחת לאורך הכתר שלה ומחזיקה יהלום בגט יחיד."),
    story: [["18K yellow gold", "18K gold"], ["הזהב הצהוב 18K המלוטש", "זהב 18K המלוטש"]] },
  { id: "arc", slug: "arc-diamond-ring", name: "ARC", stone: "round", kind: L("Curved diamond ring", "טבעת יהלומים בקשת"), film: ["p73/arc/loop.mp4", "p73/arc/05-1254.webp", "w"],
    desc: L("Nine round diamonds trace a shallow curve. A slightly larger diamond sits at its lowest point.", "תשעה יהלומים עגולים משובצים בקשת עדינה. במרכז הקשת יהלום מעט גדול יותר.") },
  { id: "blush", slug: "blush-pink-sapphire-eternity-ring", name: "BLUSH", stone: "sapphire", kind: L("Pink sapphire ring", "טבעת ספירים ורודים"),
    desc: L("An 18K gold eternity band of radiant-cut pink sapphires, edged on both sides in diamond pavé.", "טבעת נצח מזהב 18K, משובצת ספירים ורודים בליטוש רדיאנט, ומשני צדיה שיבוץ יהלומי פאווה."),
    story: [["18K rose gold", "18K gold"], ["בזהב ורוד 18K", "בזהב 18K"]] },
];
/* the other pieces, in the same three golds and the same design (22 Dec 2026: "תעשה את כל הדפים של הקולקציה ככה") */
const OTHERS = [
  { id: "moment", sel: "knot", slug: "moment-white-gold-bracelet", name: "MOMENT", stone: "", cat: "bracelets", kind: L("Knot bracelet", "צמיד הקשר"), views: ["full", "worn", "flat", "macro", "clasp"], film: ["v/moment-film.mp4", "img/moment-film-poster.jpg", "w", "v/moment-film-720.mp4"],
    vw: { full: L("the whole bracelet", "הצמיד במלואו"), worn: L("layered on the wrist", "בשכבות על פרק היד"), flat: L("laid open", "פרוש"), clasp: L("the clasp and the SILAVU tag", "הסוגר ותגית SILAVU") },
    desc: L("A delicate 18K gold chain, finished with the SILAVU signature in a polished sculptural form.", "צמיד שרשרת עדין מזהב 18K, עם חתימת SILAVU בצורה פיסולית ומלוטשת."),
    story: [["a fine white-gold chain", "a fine gold chain"], ["על שרשרת עדינה מזהב לבן", "על שרשרת עדינה מזהב"]] },
  { id: "soul", sel: "pave", slug: "soul-diamond-necklace", name: "SOUL", stone: "round", cat: "necklaces", kind: L("Diamond knot necklace", "שרשרת הקשר ביהלומים"), views: ["detail", "worn", "front", "macro"], film: ["v/soul-film.mp4", "img/soul-film-poster.jpg", "w", "v/soul-film-720.mp4"],
    vw: { detail: L("the pavé pendant", "תליון הפאווה"), worn: L("worn at the collarbone", "ענודה על עצם הבריח"), front: L("full length", "במלואה") },
    desc: L("A fine 18K gold chain with a pavé SILAVU signature pendant at its center.", "שרשרת עדינה מזהב 18K, ובמרכזה תליון חתימת SILAVU בשיבוץ פאווה."),
    story: [["a fine white-gold chain", "a fine gold chain"], ["של שרשרת עדינה מזהב לבן", "של שרשרת עדינה מזהב"]] },
  { id: "aura", slug: "aura-diamond-earrings", name: "AURA", stone: "round", cat: "earrings", kind: L("Diamond knot earrings", "עגילי הקשר ביהלומים"), views: ["pair", "worn", "side", "macro", "signed"], wide: 0,
    vw: { pair: L("the pair", "הזוג"), worn: L("worn on the ear", "על האוזן"), signed: L("SILAVU engraved on the back", "חריטת SILAVU בגב העגילים") },
    desc: L("The SILAVU signature as a pair of 18K gold studs, traced in pavé diamonds.", "חתימת SILAVU כזוג עגילים צמודים מזהב 18K, משובצים ביהלומי פאווה.") },
  { id: "cadence", slug: "cadence-diamond-tennis-bracelet", name: "CADENCE", stone: "baguette", cat: "bracelets tennis", kind: L("Diamond tennis bracelet", "צמיד טניס יהלומים"), views: ["front", "worn", "macro", "side"],
    vw: { front: L("front view", "מבט מלפנים"), worn: L("worn on the wrist", "ענוד על פרק היד") },
    desc: L("A fine 18K gold line of baguette diamonds, with three round diamonds between each pair.", "שורה עדינה מזהב 18K של יהלומי בגט, ובין כל שניים מהם שלושה יהלומים עגולים."),
    story: [["18K white gold and closed", "18K gold and closed"], ["עדינות בזהב לבן 18K", "עדינות בזהב 18K"]] },
];
/* the DUET family beside its ring (rings73.mjs says what is known of each) */
OTHERS.push(
  { id: "dbangle", slug: "duet-diamond-bracelet", name: "DUET", stone: "pear", cat: "bracelets", kind: L("Rigid bracelet, two pear diamonds", "צמיד קשיח, שני יהלומי טיפה"), views: ["34", "worn", "stand", "macro", "side"], wide: 0,
    vw: { worn: L("worn on the wrist", "ענוד על פרק היד"), stand: L("standing", "עומד") }, desc: L("A slender rigid bracelet, open at the front. Two pear-shaped diamonds face each other across the opening.", "צמיד קשיח ודק, פתוח בחזיתו. שני יהלומים בצורת טיפה פונים זה אל זה משני צדי הפתח.") },
  { id: "dneck", slug: "duet-diamond-necklace", name: "DUET", stone: "pear", cat: "necklaces", kind: L("Two pear diamonds on a chain", "שני יהלומי טיפה על שרשרת"), views: ["front", "worn", "angle", "macro", "full", "close"],
    vw: { front: L("front view", "מבט מלפנים"), worn: L("worn at the collarbone", "ענודה על עצם הבריח"), angle: L("from an angle", "מזווית"), full: L("full length", "במלואה"), close: L("worn, close up", "ענודה, מקרוב") }, desc: L("Two pear-shaped diamonds meet tip to tip at the center of a fine chain.", "שני יהלומים בצורת טיפה נפגשים קצה אל קצה במרכזה של שרשרת עדינה.") },
  { id: "dear", slug: "duet-diamond-earrings", name: "DUET", stone: "pear", cat: "earrings", kind: L("Pear diamond studs", "עגילי יהלומי טיפה"), views: ["front", "worn", "34", "macro", "side"], wide: 0,
    vw: { front: L("the pair", "הזוג"), worn: L("worn on the ear", "על האוזן"), side: L("from the front and the side", "מלפנים ומהצד") }, desc: L("A pair of stud earrings. On each one, two pear-shaped diamonds meet tip to tip.", "זוג עגילים צמודים. בכל עגיל שני יהלומים בצורת טיפה נפגשים קצה אל קצה.") });
OTHERS.push(   /* TRIA beside its ring */
  { id: "tbangle", slug: "tria-diamond-bracelet", name: "TRIA", stone: "round emerald pear", cat: "bracelets", kind: L("Rigid bracelet, three diamonds", "צמיד קשיח, שלושה יהלומים"), views: ["34", "worn", "stand", "macro", "side"], wide: 0,
    vw: { worn: L("worn on the wrist", "ענוד על פרק היד"), stand: L("standing", "עומד") }, desc: L("A slender rigid bracelet. At the front, three diamonds in smooth gold bezels: a round, an emerald cut and a pear.", "צמיד קשיח ודק. בחזיתו שלושה יהלומים במסגרות זהב חלקות: עגול, אמרלד וטיפה.") },
  { id: "tneck", slug: "tria-diamond-necklace", name: "TRIA", stone: "round emerald pear", cat: "necklaces", kind: L("Three diamonds on a chain", "שלושה יהלומים על שרשרת"), views: ["front", "worn", "angle", "macro", "flat", "close"],
    vw: { front: L("front view", "מבט מלפנים"), worn: L("worn at the collarbone", "ענודה על עצם הבריח"), angle: L("from an angle", "מזווית"), flat: L("from above", "מבט מלמעלה"), close: L("worn, close up", "ענודה, מקרוב") }, desc: L("Three diamonds in one line at the center of a fine chain: a round, an emerald cut and a pear, joined by short gold bars.", "שלושה יהלומים בקו אחד במרכזה של שרשרת עדינה: עגול, אמרלד וטיפה, מחוברים בגשרי זהב קצרים.") },
  { id: "tear", slug: "tria-diamond-earrings", name: "TRIA", stone: "round emerald pear", cat: "earrings", kind: L("Three-diamond drop earrings", "עגילים תלויים, שלושה יהלומים"), views: ["front", "worn", "34", "macro", "side"], wide: 0,
    vw: { front: L("the pair", "הזוג"), worn: L("worn on the ear", "על האוזן"), side: L("from the front and the side", "מלפנים ומהצד") }, desc: L("Drop earrings in three shapes: a round diamond at the ear, an emerald cut below it, and a pear at the end.", "עגילים תלויים בשלוש צורות: יהלום עגול על האוזן, מתחתיו אמרלד, ובקצה טיפה.") });
const full = (r) => (FULL[r.id] ? L(FULL[r.id].en, FULL[r.id].he) : L(r.name, r.name));   /* ICON Ring, ICON Bracelet… (name73.mjs) */
OTHERS.push(   /* SILLAGE beside its ring: "a trail of light" */
  { id: "lbangle", slug: "sillage-diamond-bracelet", name: "SILLAGE", stone: "marquise round", cat: "bracelets", kind: L("Rigid bracelet, marquise diamond", "צמיד קשיח עם יהלום מרקיזה"), views: ["34", "worn", "macro"], wide: 0,
    vw: { worn: L("worn on the wrist", "ענוד על פרק היד") }, desc: L("A slender rigid bracelet that parts into two curves at the front. Seven graduated round diamonds follow the lower curve, and a marquise diamond sits at an angle in the opening.", "צמיד קשיח ודק שנפתח בחזיתו לשני קימורים. שבעה יהלומים עגולים בגדלים משתנים לאורך הקימור התחתון, ויהלום מרקיזה משובץ באלכסון בתוך הפתח.") },
  { id: "lneck", slug: "sillage-diamond-necklace", name: "SILLAGE", stone: "marquise round", cat: "necklaces", kind: L("Marquise diamond on a chain", "יהלום מרקיזה על שרשרת"), views: ["front", "worn", "macro"], wide: 0,
    vw: { front: L("front view", "מבט מלפנים"), worn: L("worn at the collarbone", "ענודה על עצם הבריח") }, desc: L("A slender pendant of two gold curves on a fine chain. Seven graduated round diamonds follow the lower curve, and a marquise diamond sits at an angle in the opening.", "תליון דק של שני קימורי זהב על שרשרת עדינה. שבעה יהלומים עגולים בגדלים משתנים לאורך הקימור התחתון, ויהלום מרקיזה משובץ באלכסון בתוך הפתח.") },
  { id: "lear", slug: "sillage-diamond-earrings", name: "SILLAGE", stone: "marquise round", cat: "earrings", kind: L("Marquise diamond earrings", "עגילי יהלום מרקיזה"), views: ["front", "worn", "34", "macro", "side"], wide: 0,
    vw: { front: L("the pair", "הזוג"), worn: L("worn on the ear", "על האוזן"), side: L("from the front and the side", "מלפנים ומהצד") }, desc: L("A pair of earrings that sit close to the lobe. Each one is drawn in two gold curves, with seven graduated round diamonds and a marquise diamond in the opening.", "זוג עגילים צמודים לתנוך. כל עגיל בנוי משני קימורי זהב, עם שבעה יהלומים עגולים בגדלים משתנים ויהלום מרקיזה בתוך הפתח.") });
OTHERS.push(   /* ÉCLIPSE beside its ring: media/packshots/eclipse/ECLIPSE-brief.md */
  { id: "ebrac", slug: "eclipse-diamond-bracelet", name: "ÉCLIPSE", stone: "round", cat: "bracelets", kind: L("Open circle on a chain", "עיגול פתוח על שרשרת"), views: ["34", "worn", "macro"], wide: 0,
    vw: { worn: L("worn on the wrist", "ענוד על פרק היד") }, desc: L("An open gold circle on a fine chain. Sixteen graduated round diamonds follow its left side, and a larger round diamond in a gold bezel rests inside.", "עיגול זהב פתוח על שרשרת עדינה לפרק היד. שישה עשר יהלומים עגולים בגדלים משתנים לאורך צדו השמאלי, ויהלום עגול גדול יותר במסגרת זהב נח בתוכו.") },
  { id: "eneck", slug: "eclipse-diamond-necklace", name: "ÉCLIPSE", stone: "round", cat: "necklaces", kind: L("Open circle pendant", "תליון עיגול פתוח"), views: ["front", "worn", "angle", "macro", "full"], wide: 0,
    vw: { front: L("front view", "מבט מלפנים"), worn: L("worn at the collarbone", "ענודה על עצם הבריח"), angle: L("from an angle", "מזווית"), full: L("full length", "במלואה") }, desc: L("An open gold circle held at two points by a fine chain. Sixteen graduated round diamonds follow its left side, and a larger round diamond in a gold bezel rests inside.", "עיגול זהב פתוח, אחוז בשתי נקודות בשרשרת עדינה. שישה עשר יהלומים עגולים בגדלים משתנים לאורך צדו השמאלי, ויהלום עגול גדול יותר במסגרת זהב נח בתוכו.") },
  { id: "eear", slug: "eclipse-diamond-earrings", name: "ÉCLIPSE", stone: "round", cat: "earrings", kind: L("Open circle studs", "עגילי עיגול צמודים"), views: ["front", "worn", "34", "macro", "side"], wide: 0,
    vw: { front: L("the pair", "הזוג"), worn: L("worn on the ear", "על האוזן") }, desc: L("A mirrored pair of open gold circles that sit flat on the lobe. Each one carries nine graduated round diamonds and a larger round diamond in a gold bezel.", "זוג עיגולי זהב פתוחים, תמונת מראה זה של זה, שיושבים צמוד לתנוך. בכל עגיל תשעה יהלומים עגולים בגדלים משתנים ויהלום עגול גדול יותר במסגרת זהב.") });
const byId = Object.fromEntries([...GOLD_RINGS, ...OTHERS].map((r) => [r.id, r]));
for (const k of ["icon", "moment", "soul", "aura"]) byId[k].col = "icon";
for (const k of ["duet", "dbangle", "dneck", "dear"]) byId[k].col = "duet";
for (const k of ["tria", "tbangle", "tneck", "tear"]) byId[k].col = "tria";
for (const k of ["sillage", "lbangle", "lneck", "lear"]) byId[k].col = "sillage";
for (const k of ["eclipse", "ebrac", "eneck", "eear"]) byId[k].col = "eclipse";
/* ICON is offered with and without diamonds, chosen on its page (the owner, 22 Dec 2026). The plain one has no reference yet, so none is shown */
byId.icon.plain = { views: V5, kind: L("Polished knot ring", "טבעת הקשר, מלוטשת"),
  desc: L("A sculptural 18K gold ring in the shape of the SILAVU signature, in polished metal.", "טבעת פיסולית מזהב 18K בצורת חתימת SILAVU, במתכת מלוטשת."),
  story: L("ICON turns the SILAVU mark into a sculptural ring. Its flowing form is polished metal from end to end, and the design balances a bold silhouette with fine detail.", "‏ICON הופכת את סמל SILAVU לטבעת פיסולית. הצורה הזורמת שלה עשויה כולה מתכת מלוטשת, והעיצוב מאזן בין צללית נועזת לפרטים עדינים."),
  facts: [[L("Diamonds", "יהלומים"), L("None. The signature is polished metal", "ללא. החתימה עשויה מתכת מלוטשת")], [L("Finish", "גימור"), L("Polished", "מלוטש")]] }; byId.vow.cat = byId.promise.cat = "rings engagement";
/* the four pieces that carry the SILAVU knot come first, ICON before all */
const KNOT = ["icon", "moment", "soul", "aura"].map((k) => byId[k]);
const PEAR = ["duet", "dbangle", "dneck", "dear"].map((k) => byId[k]);
const TRI = ["tria", "tbangle", "tneck", "tear"].map((k) => byId[k]);
const SIL = ["sillage", "lbangle", "lneck", "lear"].map((k) => byId[k]);
const ECL = ["eclipse", "ebrac", "eneck", "eear"].map((k) => byId[k]);
const PIECES = [...KNOT, ...PEAR, ...TRI, ...SIL, ...ECL, ...["vow", "cadence", "muse", "promise", "arc", "blush"].map((k) => byId[k])];
/* the sets: only pieces that truly belong together ("רק את מה שסט", 22 Dec 2026). MUSE and PROMISE join here when their
   bracelets, necklaces and earrings exist; the tennis bracelets do not. One picture per gold: media/packshots/sets.py */
const SETS = [{ id: "icon", alt: L("The ICON ring, bracelet, necklace and earrings together", "טבעת, צמיד, שרשרת ועגילי ICON יחד"), g: "y", pieces: KNOT },
  { id: "duet", alt: L("The DUET ring, bracelet, necklace and earrings together", "טבעת, צמיד, שרשרת ועגילי DUET יחד"), g: "w", pieces: PEAR },
  { id: "tria", alt: L("The TRIA ring, bracelet, necklace and earrings together", "טבעת, צמיד, שרשרת ועגילי TRIA יחד"), g: "r", pieces: TRI },
  { id: "sillage", alt: L("The SILLAGE ring, bracelet, necklace and earrings together", "טבעת, צמיד, שרשרת ועגילי SILLAGE יחד"), g: "y", pieces: SIL },
  { id: "eclipse", alt: L("The ÉCLIPSE ring, bracelet, necklace and earrings together", "טבעת, צמיד, שרשרת ועגילי ÉCLIPSE יחד"), g: "r", pieces: ECL }];
/* each collection opens with its own moving picture, above its four pieces (the owner approved the film, 22 Dec 2026).
   The still is the film's first frame; the films are drawn in media/packshots/film_collections.py */
const ARTS = { icon: L("Our knot. Always.", "הקשר שלנו. לתמיד."), duet: L("Two, almost touching.", "שניים, כמעט נוגעים."), tria: L("Three shapes. One story.", "שלוש צורות. סיפור אחד."), sillage: L("A trail of light.", "שובל של אור."), eclipse: L("One open circle, half in diamonds.", "עיגול אחד פתוח, חציו יהלומים.") };
const HASH = { w: "", y: "#yellow", r: "#rose" };
const rest = (cards) => ` s${4 - ((cards.length + 3) % 4)}${cards.length % 2 ? " odd" : ""}`;   /* the wide picture is four cells on a computer, a row on a phone */
const setOf = (r) => (SETS.find((e) => e.pieces.includes(r)) || { pieces: [] }).pieces;
const V0 = (r) => (r.views || V5)[0], ALT = (r, v) => (r.vw && r.vw[v]) || VIEW[v];
const CATS = [["", L("All", "הכל")], ["rings", L("Rings", "טבעות")], ["bracelets", L("Bracelets", "צמידים")], ["earrings", L("Earrings", "עגילים")], ["necklaces", L("Necklaces", "שרשראות")], ["tennis", L("Tennis", "צמידי טניס")], ["engagement", L("Engagement", "אירוסין")]];
/* banners whose piece first enters its own element (film_water.py, film_elements.py), and the second in which the name is written, wide and phone: the entry is played once, its last picture is the loop's first */
const DIVE = { duet: [1, 1.1], icon: [1.1, 1.1], tria: [1, 1.1], sillage: [1.1, 1.1], eclipse: [1.8, 1.8] };
for (const k of Object.keys(DIVE)) if (!fs.existsSync(new URL(`../../public/p73/art/${k}-d-in.mp4`, import.meta.url))) delete DIVE[k];   /* until its films are there, the banner stays as it was */
const COLS = [["icon", "ICON", L("One SILAVU knot: a ring, a bracelet, a necklace and earrings", "קשר אחד של SILAVU: טבעת, צמיד, שרשרת ועגילים")], ["duet", "DUET", L("Two pear diamonds: a ring, a bracelet, a necklace and earrings", "שני יהלומי טיפה: טבעת, צמיד, שרשרת ועגילים")], ["tria", "TRIA", L("Three shapes. One story.", "שלוש צורות. סיפור אחד.")], ["sillage", "SILLAGE", L("A trail of light.", "שובל של אור.")], ["eclipse", "ÉCLIPSE", L("One open circle, half in diamonds.", "עיגול אחד פתוח, חציו יהלומים.")]];
const STONE = [["oval", L("Oval", "אובל")], ["pear", L("Pear", "טיפה")], ["marquise", L("Marquise", "מרקיזה")], ["round", L("Round", "עגול")], ["emerald", L("Emerald cut", "אמרלד")], ["baguette", L("Baguette", "בגט")], ["sapphire", L("Pink sapphire", "ספיר ורוד")]];
const W = { rings: L("Rings", "טבעות"), jew: L("Jewelry", "תכשיטים"), gold: L("Gold", "זהב"), stone: L("Stone", "אבן"), filter: L("Filter", "סינון"), clear: L("Clear", "ניקוי"), show: L("Show the rings", "הצגת הטבעות"), por: L("Price on request", "מחיר לפי בקשה"),
  lead: L("The SILAVU signature, engagement rings and diamond bands, in 18K white, yellow and rose gold. Each one is made to order.", "חתימת SILAVU, טבעות אירוסין וטבעות יהלומים, בזהב לבן, צהוב וורוד 18K. כל טבעת נוצרת לפי הזמנה."),
  title: L("SILAVU Rings · White, Yellow and Rose Gold", "טבעות SILAVU · זהב לבן, צהוב וורוד"), black: L("Black", "שחור"), white: L("White", "לבן"), theme: L("Change the background", "החלפת הרקע"),
  muse: L("MUSE, in rose gold", "MUSE, בזהב ורוד"), disc: L("Discover", "לגלות"), cols: L("The collections", "הקולקציות"), dcol: L("Discover the collection", "לגלות את הקולקציה"), still: L("Pause the moving pictures", "לעצור את התנועה"), mk: L("Or one made only for you", "או אחת שנוצרת רק בשבילכם"), mkn: L("A ring of your own", "טבעת משלכם"), book: L("Book a private viewing", "לתיאום פגישה פרטית"), viewing: L("Viewing", "פגישה"), menu: L("Menu", "תפריט"),
  none: L("No ring matches this choice yet.", "אין עדיין טבעת שמתאימה לבחירה."), more: L("Also in the collection", "עוד בקולקציה"), all: L("All the rings", "לכל הטבעות"), close: L("Close", "סגירה"), enlarge: L("Enlarge", "הגדלה"),
  alead: L("Diamond bracelets, rings, necklaces and earrings in 18K gold, each signed by SILAVU and made to order by hand in Dubai.", "צמידים, טבעות, שרשראות ועגילים משובצי יהלומים בזהב 18K, כל אחד חתום SILAVU ומיוצר לפי הזמנה בעבודת יד בדובאי."),
  aura: L("ICON Earrings, in yellow gold", "עגילי ICON, בזהב צהוב"), amk: L("Or one made only for you.", "או אחד שנוצר רק בשבילכם."), amkn: L("A bracelet of your own", "צמיד משלכם"), design: L("Design your bracelet", "עצבו צמיד"), ashow: L("Show the pieces", "הצגת התכשיטים"),
  anone: L("Nothing here yet.", "עדיין אין כאן תכשיטים."), aall: L("The whole collection", "לכל הקולקציה"), set: L("Complete the set", "להשלמת הסט"), sigc: L("Signature collection", "קולקציית חתימה"), dia: L("Diamonds", "יהלומים"), wd: L("With diamonds", "עם יהלומים"), nd: L("Without diamonds", "בלי יהלומים"), kindw: L("Pieces", "סוג התכשיט") };

const I = (p) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const IC = { filter: I('<path d="M3 7h10M17 7h4M3 17h4M11 17h10"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'), x: I('<path d="M5 5l14 14M19 5L5 19"/>'), menu: I('<path d="M3 7h18M3 12h18M3 17h18"/>'), wa: I('<path d="M4 20l1.2-4A8 8 0 1 1 8.300 19z"/><path d="M9 9.500c.3 2.600 2.600 4.900 5.300 5.200"/>'), cal: I('<rect x="4" y="5.500" width="16" height="14.500" rx="1.500"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4"/>'), tick: I('<path d="M5 12.500l4.200 4.200L19 7"/>').replace('class="ic"', 'class="ic tk"'), half: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path class="f" d="M12 4a8 8 0 0 1 0 16z"/></svg>' };

/* the page's own rules, each one kept inside the rings' <main> (or the filter sheet) */
const CSS = `
&{--bg:#fff;--ink:#0d0c0b;--soft:#2c2926;--mut:#6a655f;--line:#e4e1dd;--btn:#0d0c0b;--btnt:#fff;--ring:#0d0c0b;--gut:max(5.5vw,16px);display:block;margin:0;max-width:none;background:var(--bg);color:var(--ink);font:400 16px/1.5 Jost,Assistant,system-ui,sans-serif;text-align:start;letter-spacing:0;-webkit-font-smoothing:antialiased}
*{box-sizing:border-box;min-width:0}
button{font:inherit;color:inherit;letter-spacing:inherit;text-transform:none;background:none;border:0;border-radius:0;padding:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
a{color:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent}
[hidden]{display:none!important}
:focus-visible{outline:1.5px solid var(--ink);outline-offset:3px}
.g{padding-left:max(var(--gut),env(safe-area-inset-left,0px));padding-right:max(var(--gut),env(safe-area-inset-right,0px))}
.ic{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round;display:block;flex:none}
.ic .f{fill:currentColor;stroke:none}
h1,h2,p{letter-spacing:0;text-transform:none}
h1{font:400 clamp(34px,4vw,50px)/1.08 Jost,Assistant,sans-serif;margin:0 0 14px;color:var(--ink)}
.cr{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:14px;color:var(--mut)}
.cr i{width:1px;background:#a9a49d;margin-block:4px}
.cr a{padding-block:4px}.cr a:hover{color:var(--ink)}
.cr b{font-weight:400;color:var(--ink);padding-block:4px}
.th{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-size:15px;color:var(--ink)}
.th .tw{display:none}
.w{background:linear-gradient(100deg,#cfd1d3,#f6f6f6 45%,#c3c5c8)}.y{background:linear-gradient(100deg,#c8a86b,#f4dbab 45%,#c5a264)}.r{background:linear-gradient(100deg,#d09e81,#f7d5c0 45%,#cb977a)}
.bt{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:8px 24px;background:#fff;color:#0d0c0b;white-space:nowrap;transition:background-color .2s ease,color .2s ease}
.bt.k{background:var(--btn);color:var(--btnt)}
[data-is]{display:none}
.in{padding-block:52px 34px}
.in p{margin:0;max-width:56ch;color:var(--soft);font-size:17px}
.in .cr{margin-top:22px}
.fbar{border-block:1px solid var(--line);background:var(--bg);position:sticky;top:78px;z-index:10}
.fbar>div{display:flex;align-items:center;justify-content:space-between;min-height:62px;gap:16px}
.fb{display:flex;align-items:center;gap:14px;min-height:44px;font-weight:500}
.fb em{font-style:normal;background:var(--ink);color:var(--bg);border-radius:99px;font-size:13px;min-width:21px;height:21px;display:grid;place-items:center;padding-inline:6px}
.be{display:flex;align-items:center;gap:24px}
.ct{color:var(--mut);font-size:15px}
.gr{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:44px 18px;padding-block:28px 90px;list-style:none;margin:0}
.c{text-align:center;display:flex;flex-direction:column}
.ph{position:relative;display:block;aspect-ratio:1;background:#f5f5f5;overflow:hidden}
.ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .28s ease;border-radius:0}
.ph .on,.ph img.go{opacity:0}
.nm{margin:14px 0 -3px;font:400 18px/1.3 Jost,Assistant,sans-serif;color:var(--ink)}
.nm a{display:block;letter-spacing:.06em;padding-block:3px}
.ds{margin:2px 0 0;font-size:15.5px;color:var(--soft)}
.mt{color:var(--mut);font-size:14px;margin:3px 0 0;min-height:1.5em}
.sw{display:flex;justify-content:center;margin-top:8px;height:44px}
.sw button{width:44px;height:44px;display:grid;place-items:center}
.sw i{width:21px;height:21px;border-radius:50%;transition:box-shadow .16s ease,transform .16s ease}
.sw [aria-pressed=true] i{box-shadow:0 0 0 3px var(--bg),0 0 0 4px var(--ring)}
.sw button:active i{transform:scale(.92)}
.pr{margin:2px 0 0;font-size:15px}
.ed{grid-column:span 2;grid-row:span 2;position:relative;overflow:hidden;background:#120d0a;min-height:100%}
.ed img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:0}
.ed div{position:absolute;inset-inline:0;bottom:0;padding:120px 28px 28px;color:#fff;display:flex;justify-content:space-between;align-items:end;gap:18px;background:linear-gradient(transparent,rgba(0,0,0,.62))}
.ed h2{font:300 clamp(28px,3vw,40px)/1.1 Jost,Assistant,sans-serif;margin:0;color:#fff}
.mk .ph{background:#000;color:#f3ece0;display:grid;place-items:center;align-content:center;gap:20px;padding:20px}
.mk .ph svg{width:32%;max-width:88px;aspect-ratio:875/1000;fill:currentColor}
.mk .ph span{font-size:clamp(17px,1.5vw,21px);font-weight:300;line-height:1.35}
.mk .go{margin:14px 0 0}
@media(min-width:1101px){.gr .mk.s2{grid-column:span 2}.gr .mk.s3{grid-column:span 3}.gr .mk.s4{grid-column:1/-1}.mk:is(.s2,.s3,.s4) .ph{aspect-ratio:auto;flex:1;min-height:300px}.mk:is(.s2,.s3,.s4) .ph svg{width:80px}}@media(max-width:1100px){.gr .mk.odd{grid-column:1/-1}.mk.odd .ph{aspect-ratio:2/1}}
.gr.few{display:flex;flex-wrap:wrap;justify-content:center}.gr.few .c{width:calc(25% - 13.5px)}
.set{padding-block:28px 0}
.set .sp1{display:block;background:#f6f6f6;overflow:hidden;border-radius:18px;aspect-ratio:2560/1200}
.set .sp1 img{width:100%;height:100%;object-fit:cover;display:block;border-radius:0;transition:opacity .2s ease}
.set .sp1 .m{display:none}.set .sp1 .dim{opacity:.35}
.set .sw{margin-top:14px}
.art{grid-column:1/-1;position:relative;overflow:hidden;overflow:clip;view-timeline:--art block;border-radius:18px;background:#0b0a0a;aspect-ratio:2400/640;margin-top:26px;isolation:isolate}
.art .pn{position:absolute;inset:0;margin:0}
.art .mv{position:absolute;inset:-14.3% 0;display:block}.art .mv:has(.vin){inset:-13.4% 0}@media(min-width:761px){.gr>.art .mv:has(.vin){animation-name:artmv2!important}}
.art .vin{display:none}.art.dive .mv{background:#070b10}.art.dive picture{visibility:hidden}.art.dive video{transition:none}.art.dive .vin{display:block;opacity:1;z-index:1}.art.dive .vin.bye{opacity:0;transition:opacity .55s linear}
@media(min-width:761px){.art .mv:not(:has(.vin)):has([data-src*="eclipse"]){inset:-10.5% 0 -18.1%}}.art:first-child{margin-top:0}
.art img,.art video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:0}
.art video{opacity:0;transition:opacity .6s ease}.art video.ok{opacity:1}
.art:after{content:"";position:absolute;inset:45% 0 0;background:linear-gradient(transparent,rgba(8,8,8,.62) 70%);pointer-events:none}
.art div{position:absolute;z-index:1;right:5.5%;bottom:12%;max-width:46%;text-align:right;color:#f6f0e4}
.art h2{font:300 clamp(40px,5.7vw,96px)/1 Jost,Assistant,sans-serif;letter-spacing:.14em;margin:0 -.14em 0 0;color:#f6f0e4}
.art p{font-weight:300;font-size:clamp(17px,1.75vw,26px);line-height:1.4;margin:14px 0 20px;color:#ddd3c0}
.art a{display:inline-flex;align-items:center;min-height:46px;padding:8px 26px;border:1px solid rgba(246,240,228,.55);border-radius:13px;font-size:15px;color:#f6f0e4;transition:background-color .2s ease,color .2s ease}
@media(hover:hover){.art a:hover{background:#f6f0e4;color:#0d0c0b}}.art :focus-visible{outline:2px solid #f6f0e4;outline-offset:3px}
.art .hold{position:absolute;z-index:1;left:14px;bottom:14px;width:44px;height:44px;padding:0;border:0;background:none;color:#f6f0e4;opacity:.75;cursor:pointer}.art .hold:hover{opacity:1}
.art .hold svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linejoin:round}.art .hold .q,.art .hold[aria-pressed=true] .p{display:none}.art .hold[aria-pressed=true] .q{display:inline}
.in .art{margin-top:0}.in .art[hidden]{display:none}.in .art h1{font:300 clamp(40px,5.7vw,96px)/1 Jost,Assistant,sans-serif;letter-spacing:.14em;text-transform:none;margin:0 -.14em 0 0;color:#f6f0e4}.in .art p{font-size:clamp(17px,1.75vw,26px);line-height:1.4;margin:14px 0 0;color:#ddd3c0;max-width:none}
.jump{display:flex;flex-wrap:wrap;justify-content:center;gap:0 34px;margin-top:22px}.jump a{display:inline-flex;align-items:center;min-height:44px;font:400 15px Jost,Assistant,sans-serif;letter-spacing:.16em;color:var(--ink);text-decoration:underline;text-decoration-color:var(--line);text-underline-offset:7px;transition:text-decoration-color .16s ease}
@media(hover:hover){.jump a:hover{text-decoration-color:currentColor}}.gr>.art{scroll-margin-top:160px}
@media(max-width:760px){.jump{gap:0 22px;margin-top:14px}.jump a{font-size:14px;letter-spacing:.12em}.gr>.art{scroll-margin-top:132px}.in .art h1{font-size:clamp(38px,13.6vw,58px);margin-inline:0;padding-left:.14em}.in .art p{font-size:19px;margin:10px 0 0}}
.art canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
@media(hover:hover) and (pointer:fine){.art a:hover{border-color:#f6f0e4}}
/* a banner's name is written once it is on screen, each letter out of a little of its own gold (dust73.mjs) */
.art .lt{display:inline-block}.art.wr .lt{opacity:0}.art.wr :is(p,a){opacity:0;transform:translate3d(0,16px,0);transition:opacity .3s ease,transform .3s ease}
.art.wr.on .lt{animation:artlt 1.05s cubic-bezier(.2,.75,.2,1) calc(var(--i)*70ms) both}
.art.wr.on :is(p,a){opacity:1;transform:none;transition:opacity .9s ease .5s,transform .9s cubic-bezier(.2,.8,.2,1) .5s,background-color .2s ease,color .2s ease}.art.wr.on a{transition-delay:.72s,.72s,0s,0s}
@keyframes artlt{0%{opacity:0;transform:translate3d(0,.34em,0) scale(.94);color:#ffe6ad}45%{opacity:1;color:#f3cd84}100%{opacity:1;transform:none;color:#f6f0e4}}
/* the scroll moves them, drawn by the browser itself at the screen's own rate: a banner comes forward as it arrives, the film slides slower than its frame, the words a little faster */
@supports (animation-timeline:view()){@media (prefers-reduced-motion:no-preference){
.gr>.art{animation:artin linear both;animation-timeline:view(block);animation-range:entry 0% cover 45%}
.art .mv{animation:artmv linear both;animation-timeline:--art}
@media(min-width:761px){.gr>.art div{animation:arttx linear both;animation-timeline:--art}}}}
@keyframes artin{from{transform:scale(.90)}to{transform:none}}
@keyframes artmv{from{transform:translate3d(0,-6.5%,0)}to{transform:translate3d(0,6.5%,0)}}
@keyframes artmv2{from{transform:translate3d(0,-2.4%,0)}to{transform:translate3d(0,2.4%,0)}}
@keyframes arttx{from{transform:translate3d(0,46px,0)}to{transform:translate3d(0,-26px,0)}}
/* phones (the owner, 23 Dec 2026: "the smoothest, the most amazing, effects in the scroll"): a banner is the whole screen. It opens as it
   arrives, holds still while the film comes closer, and lets go; the pieces rise out of the page, and each turns to the hand that
   wears it as it passes. Transforms and fades only, tied to the scroll by the browser */
@media(max-width:760px){@supports (animation-timeline:view()){@media (prefers-reduced-motion:no-preference){
.gr>.art{--H:96vw;aspect-ratio:auto;height:var(--H);margin-inline:calc(50% - 50vw);overflow:visible;background:none;border-radius:0;animation:none}
.gr>.art:after{display:none}
.gr>.art .pn{position:sticky;top:119px;inset-inline:auto;height:var(--H);overflow:hidden;overflow:clip;border-radius:24px;background:#0b0a0a;isolation:isolate;animation:pnin linear both;animation-timeline:--art;animation-range:entry 0% entry 62%;will-change:transform}
.gr>.art .pn:after{content:"";position:absolute;inset:44% 0 0;background:linear-gradient(transparent,rgba(8,8,8,.66) 52%,rgba(8,8,8,.86));pointer-events:none}
.gr>.art .mv{inset:0;transform-origin:50% 34%;animation:pnmv linear both;animation-timeline:--art;animation-range:cover 0% cover 92%;will-change:transform}
.gr>.art div{bottom:4.5%;animation:pntx linear both;animation-timeline:--art;animation-range:exit 8% exit 62%}
.gr>.art h2{font-size:clamp(44px,13vw,64px)}.gr>.art p{margin:6px 0 13px;font-size:17px}
:is(.gr,.mo ul)>.c[data-id]{view-timeline:--c block;animation:crise linear both;animation-timeline:view(block);animation-range:entry 0% entry 82%}
:is(.gr,.mo ul)>.c[data-id].r2{animation-range:entry 12% entry 100%}
:is(.gr,.mo ul)>.c[data-id] .ph img.on{display:block;opacity:0;animation:cworn linear both;animation-timeline:--c;animation-range:cover 0% cover 100%}
:is(.gr,.mo ul)>.c[data-id] .ph:after{content:"";position:absolute;inset:-20% -60%;pointer-events:none;background:linear-gradient(105deg,transparent 44%,rgba(255,246,222,.75) 50%,transparent 56%);transform:translate3d(-45%,0,0)}:is(.gr,.mo ul)>.c[data-id].gl .ph:after{animation:cglint 1.25s cubic-bezier(.4,0,.2,1) .1s both}}}}
/* a piece's own page on phones: its pictures stay while the page slides over them, each view turns as it is swiped; then the
   worn picture opens to the whole screen and comes in to the jewel itself (--x --y: where it sits in that picture) */
.wn{display:none}
@media(max-width:760px){
.wn{display:block;position:relative;--H:min(calc(100svh - 62px),128vw);height:var(--H);background:var(--bg)}
.wn .pn{position:sticky;top:62px;height:var(--H);margin:0;overflow:hidden;overflow:clip;border-radius:24px;background:#0b0a0a;isolation:isolate}
.wn .mv{position:absolute;inset:0 0 auto;height:78%;display:block;transform-origin:50% var(--y)}
.wn.lo .mv{top:-20%;height:92%}   /* worn low on the neck: the picture is lifted clear of the words */
.wn img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:var(--x) 50%}
.wn .pn:after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 58%,rgba(11,10,10,.62) 68%,#0b0a0a 78%);pointer-events:none}.wn.lo .pn:after{background:linear-gradient(transparent 60%,rgba(11,10,10,.72) 67%,#0b0a0a 71.5%)}
.wn .tx{position:absolute;z-index:1;inset:auto 0 0;display:grid;justify-items:center;text-align:center;padding:0 20px 24px;color:#f6f0e4}
.wn b{font:300 clamp(40px,13.6vw,64px)/1 Jost,Assistant,sans-serif;letter-spacing:.14em;padding-left:.14em}
.wn p{margin:10px 0 16px;font-size:18px;font-weight:300;line-height:1.35;color:#ddd3c0}
.wn a{display:inline-flex;align-items:center;min-height:46px;padding:8px 26px;border:1px solid rgba(246,240,228,.55);border-radius:13px;font-size:15px;color:#f6f0e4}.wn a:active{background:#f6f0e4;color:#0d0c0b}.wn a:focus-visible{outline:2px solid #f6f0e4;outline-offset:3px}
.wn canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.wn .lt{display:inline-block}.wn.wr .lt{opacity:0}.wn.wr.on .lt{animation:artlt 1.05s cubic-bezier(.2,.75,.2,1) calc(var(--i)*70ms) both}
.wn.wr :is(p,a){opacity:0;transform:translate3d(0,16px,0);transition:opacity .3s ease,transform .3s ease}.wn.wr.on :is(p,a){opacity:1;transform:none;transition:opacity .9s ease .5s,transform .9s cubic-bezier(.2,.8,.2,1) .5s}
@supports (animation-timeline:view()){@media (prefers-reduced-motion:no-preference){
.pg.g{padding-bottom:0;gap:0}.pg>div:first-child{position:sticky;top:62px;z-index:0}
.pg>.nf{position:relative;top:auto;z-index:1;background:var(--bg);border-radius:26px 26px 0 0;padding-block:20px 56px}
.pg .gal{animation:pgback linear both;animation-timeline:scroll(root block);animation-range:0 110vw}
.sl{view-timeline:--s inline;--d:1}.sl:dir(rtl){--d:-1}
.sl :is(button,video){animation:pgturn linear both;animation-timeline:--s;animation-range:cover 0% cover 100%}
/* Chromium measures a sideways timeline wrongly in a right-to-left page (the picture stayed turned away): there only Safari turns them */
.sl:dir(rtl) :is(button,video){animation:none}@supports (font:-apple-system-body){.sl:dir(rtl) :is(button,video){animation:pgturn linear both;animation-timeline:--s;animation-range:cover 0% cover 100%}}
.sp div{animation:pgrow linear both;animation-timeline:view(block);animation-range:entry 0% entry 190%}
.wn{view-timeline:--w block}
.wn .pn{animation:pnin linear both;animation-timeline:--w;animation-range:entry 0% entry 62%;will-change:transform}
.wn .mv{animation:pgfly linear both;animation-timeline:--w;animation-range:entry 40% exit 60%;will-change:transform}
.wn .tx{animation:pntx linear both;animation-timeline:--w;animation-range:exit 12% exit 62%}
.st p{view-timeline:--t block}.st p .lw{opacity:.14;animation:pgword linear both;animation-timeline:--t;animation-range:cover calc(16% + var(--k)*34%) cover calc(24% + var(--k)*34%)}
}}}
@keyframes pgback{to{transform:scale(.9);opacity:.25}}
@keyframes pgturn{0%{transform:perspective(900px) rotateY(calc(var(--d)*-42deg)) scale(.8);opacity:.1}50%{transform:none;opacity:1}100%{transform:perspective(900px) rotateY(calc(var(--d)*42deg)) scale(.8);opacity:.1}}
@keyframes pgrow{from{transform:translate3d(0,26px,0);opacity:0}to{transform:none;opacity:1}}
@keyframes pgfly{from{transform:scale(1)}to{transform:scale(1.5)}}
@keyframes pgword{to{opacity:1}}
@keyframes pnin{from{transform:scale(.80) rotateX(9deg)}to{transform:none}}
@keyframes pnmv{from{transform:scale(1)}to{transform:scale(1.12)}}
@keyframes pntx{from{transform:none;opacity:1}to{transform:translate3d(0,-70px,0);opacity:0}}
@keyframes crise{from{transform:perspective(900px) translate3d(0,70px,0) rotateX(-22deg) scale(.88);opacity:.2}to{transform:none;opacity:1}}
@keyframes cworn{0%,60%{opacity:0}70%,100%{opacity:1}}
@keyframes cglint{from{transform:translate3d(-45%,0,0)}to{transform:translate3d(45%,0,0)}}
.oth{grid-column:1/-1;margin-top:34px;text-align:center}.oth h2{font:300 clamp(24px,2.5vw,34px)/1.15 Jost,Assistant,sans-serif;letter-spacing:var(--t1);text-transform:uppercase;margin:0;color:var(--ink)}
@media(max-width:760px){.art .mv{inset:-8.5% 0}.art{aspect-ratio:1200/1440;border-radius:14px;margin-top:14px}.art:after{inset:40% 0 0;background:linear-gradient(transparent,rgba(8,8,8,.74) 48%,rgba(8,8,8,.86))}.art div{inset-inline:0;right:0;left:0;bottom:7%;max-width:none;text-align:center;padding-inline:20px}.art h2{font-size:clamp(38px,13.6vw,58px);margin-inline:0;padding-left:.14em}.art p{font-size:19px;margin:10px 0 18px}.art .hold{left:auto;right:6px;bottom:auto;top:6px}}
@media(max-width:760px){.set{padding-block:18px 0}.set .sp1{aspect-ratio:1;border-radius:14px}.set .sp1 .d{display:none}.set .sp1 .m{display:block}}
.cats{display:flex;gap:4px 30px;overflow-x:auto;scrollbar-width:none;margin:0}
.cats::-webkit-scrollbar{display:none}
.cats button{flex:none;min-height:54px;white-space:nowrap;color:var(--mut);border-bottom:1px solid transparent;margin-bottom:-1px;transition:color .16s ease}
.cats button:hover{color:var(--ink)}
.cats [aria-pressed=true]{color:var(--ink);border-color:var(--ink)}
.no{grid-column:1/-1;text-align:center;padding-block:70px;color:var(--mut)}
.no button{color:var(--ink);text-decoration:underline;text-underline-offset:4px;min-height:44px}
.mb{display:none}
.pg{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(320px,1fr);gap:64px;padding-block:26px 70px;align-items:start}
.gal{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;list-style:none;margin:0;padding:0}
.sl{position:relative;aspect-ratio:1;background:#f5f5f5;overflow:hidden}
.sl.wide{grid-column:1/-1;aspect-ratio:2/1}
.sl.wide img{object-fit:contain}.sl.film.wide{aspect-ratio:16/9}
.sl button{position:absolute;inset:0;width:100%;height:100%;cursor:zoom-in}
.sl img,.sl video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .28s ease;border-radius:0;display:block}
.sl img.go{opacity:0}
.sl.film{background:#000}
.sl.film span{position:absolute;inset-inline-start:16px;bottom:14px;color:#f3ece0;font-size:14px;text-shadow:0 1px 6px #000}
.dots{display:none}
.nf{position:sticky;top:104px}
.cx{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px}
.nf h1{margin:0 0 4px;letter-spacing:.03em}
.d1{margin:0;font-size:19px;color:var(--soft)}
.d2{margin:14px 0 0;color:var(--soft)}
.gd{border-top:1px solid var(--line);margin-top:26px;padding-top:20px}
.gd p{margin:0 0 12px}.gd p b{font-weight:500}
.g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
&[data-s=p] .vd,&:not([data-s=p]) .vp{display:none!important}
.g3.g2{grid-template-columns:repeat(2,minmax(0,1fr))}.g3.g2 button{min-height:50px;align-content:center;padding-block:8px}
.gd+.gd{border-top:0;margin-top:0;padding-top:22px}
.g3 button{border:1px solid var(--line);padding:12px 4px 10px;display:grid;justify-items:center;gap:8px;min-height:78px;font-size:15px;line-height:1.25;transition:border-color .16s ease}
.g3 button[aria-pressed=true]{border-color:var(--ink)}.g3 i{width:24px;height:24px;border-radius:50%}
.sp{margin:22px 0 0;display:grid}
.sp div{display:flex;justify-content:space-between;gap:20px;padding-block:11px;border-bottom:1px solid var(--line)}
.sp dt{color:var(--mut);flex:none}.sp dd{margin:0;text-align:end}
.st{padding-block:64px;border-top:1px solid var(--line);text-align:center}
.st svg{width:30px;height:34px;fill:var(--ink);margin:0 auto 22px;display:block}
.st p{max-width:62ch;margin:0 auto;font-size:18px;line-height:1.65;color:var(--soft)}
.mo{padding-block:56px 80px;border-top:1px solid var(--line)}
.mo h2{font:400 26px/1.2 Jost,Assistant,sans-serif;margin:0 0 26px;color:var(--ink)}
.mo ul{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:18px;list-style:none;margin:0;padding:0}
.mo .nm{font-size:16.5px;margin-top:12px}
.mo .ds{font-size:14.5px}
.mo.se ul{grid-template-columns:repeat(3,minmax(0,1fr));max-width:1000px;margin-inline:auto}
.mo.se+.mo{border-top:0;padding-top:0}
.mo .go{margin:34px 0 0;text-align:center}
#ppcta{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;margin:26px 0 0;align-items:center}
#ppcta .btn,.pp69alt a{font:400 16px/1.2 Jost,Assistant,sans-serif!important;letter-spacing:0!important;text-transform:none!important;border-radius:0!important;min-height:54px!important;height:auto!important;box-shadow:none!important;display:inline-flex!important;align-items:center;justify-content:center;gap:10px;padding:8px 20px!important;width:100%;max-width:none!important;margin:0!important;overflow:hidden;transition:background-color .2s ease,color .2s ease}
#ppcta .btn:before,#ppcta .btn:after,.pp69alt a:before,.pp69alt a:after{display:none!important}
#ppcta .btn.solid{grid-column:1/-1;background:var(--btn)!important;color:var(--btnt)!important;border:1px solid var(--btn)!important}
.pp69alt{margin:0 0 10px!important;order:2;grid-column:1/-1;max-width:none!important}
.pp69alt a,#ppcta .sh69b{background:none!important;color:var(--ink)!important;border:1px solid var(--ink)!important}#ppcta:not(:has(.rs73)) .sh69,#ppcta:not(:has(.rs73)) .sh69b{width:100%!important;max-width:none!important;flex:1 1 100%!important}
#ppcta .sh69{order:4;position:relative;margin:0}#ppcta:not(:has(.rs73)) .sh69{grid-column:1/-1}
#ppcta .sh69b{border-color:var(--line)!important;min-height:46px!important;font-size:15px!important}
#ppcta .sh69b svg{width:18px;height:18px}
#ppcta .rs73{order:3;color:var(--ink)!important;text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px;border:0!important;font-size:15px!important;letter-spacing:0!important;padding:11px 0!important;margin:0!important;justify-self:start}
.ppnote{margin:16px 0 0!important;color:var(--mut)!important;font-size:14px!important;letter-spacing:0!important;text-align:start!important}
@media(hover:hover){.c:hover .on.ok{opacity:1}.bt:hover{background:#e9dfcc}.bt.k:hover,#ppcta .btn.solid:hover{background:#3a332a!important;color:#fff!important}.g3 button:not([aria-pressed=true]):hover{border-color:var(--mut)}.fb,.th,#ppcta .rs73{transition:opacity .16s ease}.fb:hover,.th:hover,#ppcta .rs73:hover{opacity:.6}.pp69alt a:hover{background:var(--ink)!important;color:var(--bg)!important}#ppcta .sh69b:hover{border-color:var(--ink)!important}}
@media(max-width:1100px){.gr{grid-template-columns:repeat(2,minmax(0,1fr))}.ed{grid-column:1/-1;grid-row:auto;aspect-ratio:16/10;min-height:0}.mo ul{grid-template-columns:repeat(3,minmax(0,1fr))}.pg{gap:36px}}
@media(max-width:999px){.fbar{top:62px}}
@media(max-width:860px){
.pg{grid-template-columns:minmax(0,1fr);gap:18px;padding:0 0 56px}
.gal{display:flex;gap:0;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}.gal::-webkit-scrollbar{display:none}
.sl,.sl.wide,.sl.film.wide{flex:0 0 100%;aspect-ratio:1;scroll-snap-align:start}
.dots{display:flex;justify-content:center;margin-top:2px}.dots button{width:28px;height:44px;display:grid;place-items:center}.dots i{width:7px;height:7px;border-radius:50%;background:var(--mut);opacity:.4}.dots .cur i{background:var(--ink);opacity:1}
.nf{position:static;padding-inline:16px}}
@media(max-width:760px){
&{--gut:16px}
.in{padding-block:28px 26px}.in p{font-size:16px}
.fbar>div{min-height:56px}.be{gap:16px}
.gr{gap:32px 14px;padding-block:18px 56px}
.ed{aspect-ratio:4/5}.ed div{padding:120px 18px 18px}
.nm{font-size:16.5px;margin-top:13px}.ds{font-size:15px}
.sw button{width:42px}
.mk .bt{white-space:normal;padding:8px 12px;line-height:1.25}
.mo ul{grid-template-columns:repeat(2,minmax(0,1fr));gap:26px 14px}.st{padding-block:48px}.mo{padding-block:44px 56px}
.mb{position:fixed;inset-inline:0;bottom:0;z-index:20;background:var(--bg);border-top:1px solid var(--line);display:grid;grid-template-columns:repeat(4,1fr);padding-bottom:env(safe-area-inset-bottom,0px)}
.mb a,.mb button{height:58px;display:grid;place-items:center;align-content:center;gap:3px;font-size:13px;line-height:1.2}}
@media(prefers-reduced-motion:reduce){*{transition-duration:.01s!important}}
`;
const SHEET = `
&{--bg:#fff;--ink:#0d0c0b;--mut:#6a655f;--line:#e4e1dd;--btn:#0d0c0b;--btnt:#fff;position:fixed;inset:0;z-index:60;visibility:hidden;transition:visibility 0s .24s;font:400 16px/1.5 Jost,Assistant,system-ui,sans-serif;color:var(--ink);letter-spacing:0}
&.op{visibility:visible;transition:none}
&:before{content:"";position:absolute;inset:0;background:rgba(0,0,0,.5);opacity:0;transition:opacity .24s ease}
&.op:before{opacity:1}
*{box-sizing:border-box}
button{font:inherit;color:inherit;letter-spacing:0;text-transform:none;background:none;border:0;border-radius:0;padding:0;cursor:pointer}
:focus-visible{outline:1.5px solid var(--ink);outline-offset:-3px}
.ic{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round;display:block}
.pn{position:absolute;inset-block:0;inset-inline-start:0;width:min(420px,100%);background:var(--bg);transform:translateX(-102%);transition:transform .24s cubic-bezier(.2,.8,.2,1);display:flex;flex-direction:column;padding:20px 28px calc(22px + env(safe-area-inset-bottom,0px));overflow-y:auto}
&:dir(rtl) .pn{transform:translateX(102%)}
&.op .pn{transform:none!important}
.hh{display:flex;justify-content:space-between;align-items:center;font-size:22px;margin-bottom:12px}
.x{width:44px;height:44px;display:grid;place-items:center;margin-inline-end:-11px}
h3{font:500 16px/1.4 Jost,Assistant,sans-serif;letter-spacing:0;text-transform:none;margin:26px 0 6px;color:var(--ink)}
.op1{display:flex;align-items:center;gap:14px;width:100%;min-height:46px;text-align:start;border-bottom:1px solid var(--line)}
.op1 .d{width:20px;height:20px;border-radius:50%}.op1 .tk{margin-inline-start:auto;opacity:0}.op1[aria-pressed=true] .tk{opacity:1}.op1 small{color:var(--mut);font-size:14px}
.w{background:linear-gradient(100deg,#cfd1d3,#f6f6f6 45%,#c3c5c8)}.y{background:linear-gradient(100deg,#c8a86b,#f4dbab 45%,#c5a264)}.r{background:linear-gradient(100deg,#d09e81,#f7d5c0 45%,#cb977a)}
.ff{margin-top:auto;padding-block:16px;position:sticky;bottom:calc(-22px - env(safe-area-inset-bottom,0px));background:var(--bg);display:grid;grid-template-columns:auto 1fr;gap:12px}
.ff button{min-height:48px;padding-inline:18px}.ff .cl{text-decoration:underline;text-underline-offset:4px}.ff .sw1{background:var(--btn);color:var(--btnt)}
@media(max-width:760px){.pn{inset-block:auto 0;width:100%;max-height:88%;transform:translateY(102%);border-radius:16px 16px 0 0;padding-top:14px}&:dir(rtl) .pn{transform:translateY(102%)}}
@media(prefers-reduced-motion:reduce){*{transition-duration:.01s!important}}
`;
/* ── the house's own look (measured on the site's product and catalogue pages, 22 Dec 2026): light capitals with wide
   tracking for headings and names, small tracked capitals for labels and buttons, 13 px buttons, 18 px pictures.
   Hebrew and Arabic keep their letters together, as everywhere on the site. */
const HOUSE = `
&{--t1:.16em;--t2:.2em;--t3:.24em;--tb:.124em;--em:#86703f;font-weight:300}
&:lang(he),&:lang(ar){--t1:.01em;--t2:.01em;--t3:.01em;--tb:.01em}
h1{font-weight:300;font-size:clamp(28px,3vw,44px);line-height:1.12;letter-spacing:var(--t1);text-transform:uppercase}
h1 em{font-style:normal;color:var(--em)}
.cr{font-size:11px;letter-spacing:var(--t3);text-transform:uppercase;gap:4px 10px;align-items:center}
.cr i{width:auto;background:none;margin:0;font-style:normal}.cr i:before{content:"/"}
.cr b{color:var(--mut)}
.in{padding-block:58px 44px;text-align:center}
.in .cr{margin:0 0 18px;justify-content:center}
.in h1{font-size:clamp(28px,3.8vw,54px);margin:0 0 16px}
.in p{font-size:16px;line-height:1.65;margin-inline:auto;max-width:52ch;text-wrap:balance}
.fb,.th,.ct{font-size:12px;letter-spacing:var(--t2);text-transform:uppercase;font-weight:400}
.th .ic{width:18px;height:18px}
.ph,.ed{border-radius:18px}
.nm{font-size:17px;font-weight:400;text-transform:uppercase}.nm a{letter-spacing:var(--t3);margin-inline-end:calc(var(--t3)*-1)}
.ds{font-size:14.5px;font-weight:300}.mt{font-size:13px;font-weight:300}
.pr{font-size:11px;letter-spacing:var(--t2);text-transform:uppercase;color:var(--mut);font-weight:400;margin-top:4px}
.ed h2{font-weight:300;font-size:clamp(22px,2.4vw,34px);letter-spacing:var(--t1);text-transform:uppercase}
.bt{border-radius:13px;font-size:12px;font-weight:500;letter-spacing:var(--tb);text-transform:uppercase;line-height:1.3}
.mk .ph span{font-weight:300;letter-spacing:0}
.mk .nm{letter-spacing:var(--t1);font-size:15px}
.sl{border-radius:18px}.sl button{border-radius:inherit}
.sl.film span{font-size:11px;letter-spacing:var(--t2);text-transform:uppercase}
.nf h1{margin:10px 0 0;letter-spacing:var(--t1);font-size:clamp(28px,2.7vw,40px)}
.d1{font-size:11.5px;letter-spacing:var(--t3);text-transform:uppercase;color:var(--mut);font-weight:400;margin-top:20px}
.d2{font-size:17px;line-height:1.7}
.gd p{font-size:14.5px}.gd p b,.sp dt{font-size:11px;letter-spacing:var(--t2);text-transform:uppercase;font-weight:400;color:var(--mut)}
.g3 button{border-radius:13px;font-size:14px}
.sp div{align-items:baseline}.sp dd{font-size:15px;font-weight:300}
#ppcta .btn,.pp69alt a{font-size:12px!important;font-weight:500!important;letter-spacing:var(--tb)!important;text-transform:uppercase!important;border-radius:13px!important;min-height:50px!important}
#ppcta .sh69b{font-size:11.5px!important}
#ppcta .rs73{font-size:14.5px!important}
.ppnote{font-size:13px!important}
.st p{font-weight:300;font-size:clamp(20px,2vw,28px);line-height:1.6;max-width:44ch;text-wrap:pretty}
.mo h2{font-size:12px;font-weight:400;letter-spacing:calc(var(--t3)*1.8);text-transform:uppercase;text-align:center;margin-bottom:32px}
.cats button{font-size:12px;letter-spacing:var(--t2);text-transform:uppercase}
&:lang(he) .cats button,&:lang(ar) .cats button{font-size:15px}
.ck{font-size:12px!important;letter-spacing:var(--t3);text-transform:uppercase;margin-bottom:12px!important}&:lang(he) .ck,&:lang(ar) .ck{font-size:14px!important}
.mo .nm{font-size:14.5px}.mo .ds{font-size:13.5px}
.mb a,.mb button{font-size:10.5px;letter-spacing:calc(var(--tb)*.5);text-transform:uppercase}
&:lang(he) .cr,&:lang(ar) .cr{font-size:13px}&:lang(he) .fb,&:lang(ar) .fb,&:lang(he) .th,&:lang(ar) .th,&:lang(he) .ct,&:lang(ar) .ct,&:lang(he) .d1,&:lang(ar) .d1{font-size:14px}
&:lang(he) .bt,&:lang(ar) .bt{font-size:14px}&:lang(he) .pr,&:lang(ar) .pr,&:lang(he) .sp dt,&:lang(ar) .sp dt,&:lang(he) .gd p b,&:lang(ar) .gd p b,&:lang(he) .sl.film span,&:lang(ar) .sl.film span{font-size:13px}
&:lang(he) .mo h2,&:lang(ar) .mo h2{font-size:17px}&:lang(he) .mb a,&:lang(ar) .mb a,&:lang(he) .mb button,&:lang(ar) .mb button{font-size:12.5px}
&:lang(he) #ppcta .btn,&:lang(ar) #ppcta .btn,&:lang(he) .pp69alt a,&:lang(ar) .pp69alt a{font-size:14.5px!important}
@media(max-width:860px){.sl{border-radius:0}.nf h1{font-size:29px}.d1{margin-top:14px}}
@media(max-width:1100px){.gr.few .c{width:calc(50% - 9px)}}
@media(max-width:760px){.cats{gap:4px 24px}.cats button{font-size:11px}.in{padding-block:36px 30px}.in h1{font-size:28px}.in p{font-size:15px}.ph{border-radius:14px}.nm{font-size:15px}.nm a{letter-spacing:calc(var(--t3)*.8)}.ds{font-size:13.5px}.fb,.th,.ct{letter-spacing:calc(var(--t2)*.7);font-size:11px}.be{gap:14px}}
`;
const SHEETH = `
&{--t2:.2em;--tb:.124em}&:lang(he),&:lang(ar){--t2:.01em;--tb:.01em}
.hh>span{font-size:18px;font-weight:300;letter-spacing:var(--t2);text-transform:uppercase}
h3{font-size:12px;font-weight:400;letter-spacing:var(--t2);text-transform:uppercase;color:var(--mut)}
.op1{font-weight:300}
.ff button{font-size:12px;font-weight:500;letter-spacing:var(--tb);text-transform:uppercase;border-radius:13px}
&:lang(he) h3,&:lang(ar) h3,&:lang(he) .ff button,&:lang(ar) .ff button{font-size:14px}
`;
/* a small nester: every selector is put under the root (& is the root itself) */
function scope(css, root) {
  /* keyframes are lifted out first: their from/to/percent steps are not selectors, and prefixed they would never run */
  const kf = []; css = css.replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, (m) => (kf.push(m), ""));
  let out = "", i = 0;
  const block = (src) => src.replace(/([^{}]+)\{([^{}]*)\}/g, (m, sel, body) => sel.trim().split(/,(?![^(]*\))/).map((s) => { s = s.trim(); return s.startsWith("&") ? root + s.slice(1) : root + " " + s; }).join(",") + "{" + body + "}");
  const re = /@media[^{]*\{/g; let m;
  while ((m = re.exec(css))) { out += block(css.slice(i, m.index)); let d = 1, j = re.lastIndex; while (d) { const c = css[j++]; if (c === "{") d++; else if (c === "}") d--; } out += m[0] + block(css.slice(re.lastIndex, j - 1)) + "}"; i = re.lastIndex = j; }
  return (out + block(css.slice(i)) + kf.join("")).replace(/\n+/g, "");
}
const PAGE_CSS = scope(CSS + HOUSE, "html body .rg") + scope(SHEET + SHEETH, "html body .rgs")
  + "html body.rgp{background:#fff}html body.rgp:before,html body.rgp:after{display:none}"
  + "html[data-rg=dark] body.rgp{background:#000}html[data-rg=dark] body .rg{--bg:#000;--ink:#f3eee4;--soft:#d9d2c5;--mut:#a59e92;--line:#2b2825;--btn:#f6f1e7;--btnt:#0d0c0b;--ring:#f3eee4;--em:#e6e0d2}html[data-rg=dark] body .rgs{--bg:#0d0c0b;--ink:#f3eee4;--mut:#a59e92;--line:#2b2825;--btn:#f6f1e7;--btnt:#0d0c0b}"
  + "html[data-rg=dark] body .rg .th .tb{display:none}html[data-rg=dark] body .rg .th .tw{display:inline}html[data-rg=dark] body .rg .mk .ph{background:#12100e}"
  + GOLD.map(([g]) => `html body .rg .c[data-g=${g}] [data-is=${g}],html body .rg[data-g=${g}] .nf [data-is=${g}]{display:inline}`).join("")
  /* the site's own header is transparent over dark pictures: on these pages it is solid */
  + "html body.rgp header#header.sh,html body.rgp header#header.sh.scrolled{background:#000!important}html body.rgp header#header.sh:before{display:none!important}html body.rgp header.sh *{text-shadow:none!important}"
  + "html body .rg{padding-top:78px}@media(max-width:999px){html body .rg{padding-top:62px}}"
  + "@media(max-width:760px){html body.rgl #end{padding-bottom:calc(58px + env(safe-area-inset-bottom,0px))}}";
const HEAD = `<script id="rg73h">try{if(localStorage.getItem("silavu-rings-bg")==="dark")document.documentElement.setAttribute("data-rg","dark")}catch(e){}</script><style id="rg73css">${PAGE_CSS}</style>`;

/* what runs on the pages. No words are written by it: every language's words are already in the page */
const JS_THEME = `var H=document.documentElement;document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".rg .th");if(!b)return;var d=H.getAttribute("data-rg")!=="dark";d?H.setAttribute("data-rg","dark"):H.removeAttribute("data-rg");b.setAttribute("aria-pressed",d);try{localStorage.setItem("silavu-rings-bg",d?"dark":"light")}catch(x){}});[].forEach.call(document.querySelectorAll(".rg .th"),function(b){b.setAttribute("aria-pressed",H.getAttribute("data-rg")==="dark")});`;
const JS_LIST = `(function(){${JS_THEME}
var A=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},Q=function(s){return document.querySelector(s)},cards=A(".rg .c[data-id]").map(function(c,i){if(i%2)c.classList.add("r2");return c}),F={gold:"",stone:[],cat:"",col:""},chips=A(".rg .cats button"),sheet=Q(".rgs"),back=null;
function src(im,p,g,v){im.srcset=[640,900,1254].map(function(w){return p+g+"-"+v+"-"+w+".webp "+w+"w"}).join(", ");im.src=p+g+"-"+v+"-900.webp"}
/* a colour is loaded before it is shown, then the two pictures cross-fade */
function paint(c,g){if(c.getAttribute("data-g")===g)return;c.setAttribute("data-g",g);var p=c.getAttribute("data-p"),ph=c.querySelector(".ph"),old=ph.querySelector(".a"),im=new Image;im.alt="";im.width=im.height=1254;im.sizes=old.sizes;im.className="a go";src(im,p,g,c.getAttribute("data-v"));
A("[data-m]",c).forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-m")===g)});A("a",c).forEach(function(a){a.href=a.href.split("#")[0]+"#"+NAME[g]});src(c.querySelector(".on"),p,g,"worn");
function done(){if(c.getAttribute("data-g")!==g)return;old=ph.querySelector(".a:not(.go)");(old||ph.firstChild).after(im);im.offsetWidth;im.classList.remove("go");setTimeout(function(){if(c.getAttribute("data-g")===g)A(".a",ph).forEach(function(x){if(x!==im)x.remove()})},320)}
(im.decode?im.decode():Promise.resolve()).then(done,done)}
var NAME={w:"white",y:"yellow",r:"rose"};
/* a set changes gold as one */
function suit(c,g){if(c.getAttribute("data-g")===g)return;c.setAttribute("data-g",g);A("[data-m]",c).forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-m")===g)});A("a",c).forEach(function(a){a.href=a.href.split("#")[0]+(g==="w"?"":"#"+NAME[g])});
A(".sp1 img",c).forEach(function(im){var v=im.getAttribute("data-v"),W=im.getAttribute("data-w").split(","),p=c.getAttribute("data-p")+g+"-"+v+"-",n=new Image;n.sizes=im.sizes;function go(){if(c.getAttribute("data-g")!==g)return;im.srcset=ss;im.src=p+W[1]+".webp";im.classList.remove("dim")}var ss=W.map(function(w){return p+w+".webp "+w+"w"}).join(", ");if(im.offsetParent===null)return go();im.classList.add("dim");n.srcset=ss;(n.decode?n.decode():Promise.resolve()).then(go,go)})}
function apply(){var n=0;cards.forEach(function(c){var ok=(!F.stone.length||F.stone.some(function(k){return(" "+c.getAttribute("data-stone")+" ").indexOf(" "+k+" ")>-1}))&&(!F.cat||(" "+c.getAttribute("data-cat")+" ").indexOf(" "+F.cat+" ")>-1)&&(!F.col||c.getAttribute("data-col")===F.col);c.hidden=!ok;if(ok){n++;if(F.gold)paint(c,F.gold)}});var on=(F.gold?1:0)+F.stone.length;
if(F.gold)A(".rg .set").forEach(function(c){suit(c,F.gold)});A(".rg .ed,.rg .mk,.rg .gr>.art,.rg .oth").forEach(function(x){x.hidden=!!(F.stone.length||F.cat||F.col)});A(".rg .set").forEach(function(x){x.hidden=!!(F.stone.length||F.cat)||x.getAttribute("data-col")!==F.col});Q(".rg .gr").classList.toggle("few",n<4&&!!(F.stone.length||F.cat||F.col));var no=Q(".rg .no");if(no)no.hidden=n>0;chips.forEach(function(b){b.setAttribute("aria-pressed",!F.col&&b.getAttribute("data-f")===F.cat)});A(".rg [data-h]").forEach(function(x){x.hidden=x.getAttribute("data-h")!==F.col});A(".rgn").forEach(function(x){x.textContent=n});Q(".rg .c1").hidden=n!==1;Q(".rg .c2").hidden=n===1;var e=Q(".rg .fb em");e.hidden=!on;e.textContent=on;
A(".rgs [data-k]").forEach(function(b){var v=b.getAttribute("data-v");b.setAttribute("aria-pressed",b.getAttribute("data-k")==="gold"?F.gold===v:F.stone.indexOf(v)>-1)})}
function put(){if(!chips.length)return;try{var u=new URL(location.href);u.searchParams.delete("c");u.searchParams.delete("collection");if(F.col)u.searchParams.set("collection",F.col);else if(F.cat)u.searchParams.set("c",F.cat);history.replaceState(history.state,"",u.pathname+u.search+u.hash)}catch(e){}}
if(chips.length)try{var U=new URL(location.href).searchParams,c0=U.get("c")||"",k0=U.get("collection")||"";if(/^(moment|soul|aura|knot)$/.test(k0))k0="icon";if(A('.rg [data-h="'+k0+'"]').length)F.col=k0;if(!F.col&&chips.some(function(b){return b.getAttribute("data-f")===c0}))F.cat=c0;if(F.cat||F.col){apply();var cb=chips.filter(function(b){return b.getAttribute("aria-pressed")==="true"})[0];if(cb)cb.parentNode.scrollLeft+=cb.getBoundingClientRect().left-cb.parentNode.getBoundingClientRect().left-24}}catch(e){}
/* the collections' films: fetched and played only while seen, never for reduced motion or data saving; one button stops them all */
(function(){if(!("IntersectionObserver"in window)||!matchMedia("(max-width:760px) and (prefers-reduced-motion:no-preference)").matches)return;var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){o.unobserve(e.target);e.target.classList.add("gl")}})},{threshold:.75});A(".rg .gr>.c[data-id]").forEach(function(c){o.observe(c)})})();
(function(){var V=A(".rg .art video:not(.vin)"),H=A(".rg .hold"),N=navigator.connection,stop=false;if(!V.length||!("IntersectionObserver"in window)||matchMedia("(prefers-reduced-motion:reduce)").matches||(N&&N.saveData))return;H.forEach(function(b){b.hidden=false});
/* the finer file where the machine unpacks it by itself (HEVC, 10 bit), the common one elsewhere or if that fails */
var X=document.createElement("video").canPlayType('video/mp4; codecs="hvc1.2.4.L153.B0"')==="probably"?"-hevc":"";
function get(v,k){v.muted=true;v.addEventListener("error",function(){if(/-hevc/.test(v.src)){v.src=v.getAttribute("data-src")+k+".mp4";if(v.seen&&!stop)v.play().catch(function(){})}});v.src=v.getAttribute("data-src")+k+X+".mp4"}
function go(v){if(v.dive){v.dive();return}if(stop||!v.seen){v.pause();return}var k=matchMedia("(max-width:760px)").matches?"m":"d";if(!v.getAttribute("src"))get(v,k);var p=v.play();if(p&&p.catch)p.catch(function(){})}
var O=new IntersectionObserver(function(es){es.forEach(function(e){e.target.seen=e.isIntersecting;go(e.target)})},{threshold:.2});V.forEach(function(v){v.addEventListener("playing",function(){v.classList.add("ok")});O.observe(v)});
/* the entry: the clean deep is there from the first moment, the piece goes in once the banner is really on the screen, and the loop takes
   over on the entry's own last picture. If a film cannot play (a phone saving its battery) or is too slow, the still picture is shown */
A(".rg .art .vin").forEach(function(i){var b=i.closest(".art"),l=b.querySelector("video:not(.vin)"),k=matchMedia("(max-width:760px)").matches?"m":"d",t=0,over=0;i.poster=i.getAttribute("data-src")+k+"-in.webp";b.classList.add("dive");
/* no cut between the two films: the loop's file begins one second before the entry's end, so it is started under the entry a second early,
   both run together, and the entry melts away over it */
function tell(){if(!b.told){b.told=1;b.dispatchEvent(new Event("told"))}}
function off(){if(over>1)return;over=2;b.classList.remove("dive");i.pause();setTimeout(function(){i.removeAttribute("src");i.load()},4000)}
function end(){if(over)return;over=1;clearTimeout(t);l.dive=null;tell();off();go(l)}
function meet(){if(over)return;if(i.paused){meet.on=0;return}var d=i.duration-i.currentTime;if(d>1.03){requestAnimationFrame(meet);return}over=1;clearTimeout(t);l.dive=null;tell();var ok=0;
function melt(){if(ok)return;ok=1;l.classList.add("ok");var n=Math.max(0,(i.duration-i.currentTime-.62)*1000);setTimeout(function(){i.classList.add("bye");setTimeout(off,650)},n)}
l.addEventListener("playing",function(){l.requestVideoFrameCallback?l.requestVideoFrameCallback(melt):setTimeout(melt,80)},{once:true});setTimeout(melt,1600);l.currentTime=0;go(l)}
function first(){if(!i.getAttribute("src")){i.preload="auto";get(i,k+"-in")}if(!l.getAttribute("src")){l.preload="auto";get(l,k)}}l.first=first;
new IntersectionObserver(function(es){i.big=es[es.length-1].intersectionRatio>=.35;if(i.big&&l.dive)l.dive()},{threshold:[0,.35]}).observe(b);
l.dive=function(){if(!stop&&l.seen&&!i.big&&i.currentTime<.05){first();return}if(stop||!l.seen){i.pause();clearTimeout(t);t=0;return}first();if(!t&&i.currentTime<.05)t=setTimeout(function(){if(i.currentTime<.05)end()},4500);var p=i.play();if(p&&p.catch)p.catch(function(e){if(e.name==="NotAllowedError")end()})};
i.addEventListener("timeupdate",function(){if(i.currentTime>+i.getAttribute("data-t").split(",")[k==="m"?1:0])tell();if(!meet.on&&!over&&i.duration-i.currentTime<1.8){meet.on=1;meet()}});i.addEventListener("ended",function(){if(!over)end()});if(b===Q(".rg .gr>.art"))first()});
/* a film is fetched a screen before it is reached, so it is already moving when it arrives */
var U=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var v=e.target;U.unobserve(v);if(v.dive)v.first();else if(!v.getAttribute("src")){v.preload="auto";get(v,matchMedia("(max-width:760px)").matches?"m":"d")}})},{rootMargin:"220% 0px"});V.forEach(function(v){U.observe(v)});
/* dust in the collection's own gold follows the mouse over its film. Drawn by the graphics chip, at the screen's own rate, only while the mouse moves there and until the last grain fades */
${DUST}
A(".rg .art").forEach(function(b){var u=b.querySelector("video").getAttribute("data-src"),p=b.querySelector(".pn"),puff=dust(p,/duet/.test(u)?[.80,.88,1]:/tria|eclipse/.test(u)?[1,.72,.58]:[1,.78,.42],b.querySelector(".mv"),function(){return stop}),h=b.querySelector("h1,h2"),t=h.textContent,small=matchMedia("(max-width:760px)").matches;
h.setAttribute("aria-label",t);h.textContent="";Array.from(t).forEach(function(c,i){var e=document.createElement("span");e.className="lt";e.setAttribute("aria-hidden","true");e.style.setProperty("--i",i);e.textContent=c;h.appendChild(e)});b.classList.add("wr");
/* the dust is made ready while the page is quiet, one banner at a time, never in the middle of a scroll */setTimeout(function(){(window.requestIdleCallback||setTimeout)(function(){puff(0,0,0,0,0)})},500+260*(dust.k=(dust.k||0)+1));
var run=0;function write(){if(b.classList.contains("dive")&&!b.told)return;b.on=1;var id=++run;b.classList.add("on");setTimeout(function(){if(id!==run)return;var P=p.getBoundingClientRect(),k=p.offsetWidth/P.width;[].forEach.call(h.children,function(l,i){var q=l.getBoundingClientRect();setTimeout(function(){if(b.on&&id===run)puff((q.left-P.left+q.width/2)*k,(q.top-P.top+q.height*.5)*k,small?46:80,q.width*k,q.height*.6*k)},i*70)})},30)}
b.addEventListener("told",function(){if(b.r>.6&&!b.on)write()});new IntersectionObserver(function(es){es.forEach(function(e){var r=e.intersectionRatio;b.r=r;if(r>.6&&!b.on)write();else if(r<.12&&b.on){b.on=0;run++;b.classList.remove("on")}})},{threshold:[0,.12,.6,.7]}).observe(p);
/* a finger on the banner leaves gold behind it; the page still scrolls */
p.addEventListener("touchmove",function(e){var f=e.touches[0],P=p.getBoundingClientRect(),k=p.offsetWidth/P.width;puff((f.clientX-P.left)*k,(f.clientY-P.top)*k,9,30,30)},{passive:true});p.addEventListener("touchstart",function(e){var f=e.touches[0],P=p.getBoundingClientRect(),k=p.offsetWidth/P.width;if(!e.target.closest("a,button"))puff((f.clientX-P.left)*k,(f.clientY-P.top)*k,60,54,54)},{passive:true})});
H.forEach(function(b){b.addEventListener("click",function(){stop=!stop;H.forEach(function(h){h.setAttribute("aria-pressed",stop)});V.forEach(go)})})})();
function open(){back=document.activeElement;sheet.classList.add("op");sheet.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";sheet.querySelector(".x").focus({preventScroll:true})}
function close(){if(!sheet.classList.contains("op"))return;sheet.classList.remove("op");sheet.setAttribute("aria-hidden","true");document.body.style.overflow="";if(back)back.focus({preventScroll:true})}
document.addEventListener("click",function(e){var q=function(s){return e.target.closest(s)},b;if(b=q(".rg .set [data-m]"))suit(b.closest(".set"),b.getAttribute("data-m"));else if(b=q(".rg [data-m]"))paint(b.closest(".c"),b.getAttribute("data-m"));
else if(b=q("[data-jump]")){e.preventDefault();if(F.cat||F.col||F.stone.length){F.cat=F.col="";F.stone=[];apply();put()}Q("#art-"+b.getAttribute("data-jump")).closest(".art").scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}
else if(b=q(".rg .cats button")){F.cat=b.getAttribute("data-f");F.col="";apply();put()}
else if(b=q(".rgs [data-k]")){var v=b.getAttribute("data-v");if(b.getAttribute("data-k")==="gold")F.gold=F.gold===v?"":v;else{var i=F.stone.indexOf(v);i>-1?F.stone.splice(i,1):F.stone.push(v)}apply()}
else if(q("[data-rgopen]"))open();else if(q(".rgs .cl,.rg [data-rgall]")){F={gold:"",stone:[],cat:"",col:""};apply();put()}else if(q(".rgs [data-close]")||e.target===sheet)close();
else if(q("[data-rgmenu]")){var m=document.getElementById("menuBtn");if(m)m.click()}});
document.addEventListener("keydown",function(e){if(!sheet.classList.contains("op"))return;if(e.key==="Escape")close();if(e.key==="Tab"){var f=A("button",sheet),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
})();`;
/* where the jewel sits in its worn picture, in percent. CADENCE waits for a picture of the right bracelet */
const JEWEL = { arc: [53, 50], aura: [56, 40], blush: [48, 43], dbangle: [50, 50], dear: [51, 64], dneck: [51, 69], duet: [37, 66], ebrac: [48, 51], eclipse: [51, 53], eear: [53, 52], eneck: [47, 83], icon: [35, 47], lbangle: [41, 61], lear: [41, 47], lneck: [51, 75], moment: [48, 53], muse: [62, 57], promise: [43, 55], sillage: [57, 71], soul: [50, 72], tbangle: [48, 69], tear: [34, 22], tneck: [54, 61], tria: [56, 60], vow: [57, 57] };
const JS_RING = `(function(){${JS_THEME}
var A=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},Q=function(s){return document.querySelector(s)},M=Q(".rg"),gal=Q(".rg .gal"),sl=A(".sl",gal),dots=A(".rg .dots button"),P=M.getAttribute("data-p"),P0=P,ID=M.getAttribute("data-sel"),N={white:"w",yellow:"y",rose:"r"},NAME={w:"white",y:"yellow",r:"rose"},turn=0;
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
function set(im,g,v){im.srcset=[640,900,1254].map(function(w){return P+g+"-"+v+"-"+w+".webp "+w+"w"}).join(", ");im.src=P+g+"-"+v+"-900.webp"}
/* the whole gallery changes gold together, and the reader stays on the same view */
function put(){var h=[M.getAttribute("data-s")==="p"?"plain":"",M.getAttribute("data-g")==="w"?"":NAME[M.getAttribute("data-g")]].filter(Boolean).join("-");try{history.replaceState(history.state,"",location.pathname+location.search+(h?"#"+h:""))}catch(e){}}
function seen(s){return s.offsetParent!==null}
/* with diamonds or without: the same views of the other ring; what the plain one has no picture of is left out */
function kind(k,quiet){if(!M.hasAttribute("data-s")||M.getAttribute("data-s")===k)return;M.setAttribute("data-s",k);P=k==="p"?P0+"plain-":P0;A("[data-s2]",M).forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-s2")===k)});var v=sl.filter(seen);if(v.length%2&&k==="p")v[v.length-1].classList.add("wide");else sl.forEach(function(s){if(s.hasAttribute("data-v"))s.classList.remove("wide")});if(!seen(sl[Math.max(0,dots.findIndex(function(d){return d.classList.contains("cur")}))]))gal.scrollLeft=0;gold(M.getAttribute("data-g"),true,true);if(!quiet)put();at()}
function gold(g,quiet,again){if(!again&&M.getAttribute("data-g")===g)return;M.setAttribute("data-g",g);A("[data-m]",M).forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-m")===g)});
if(!quiet)put();
A(".wn img",M).forEach(function(im){set(im,g,"worn")});
A(".mo .c",M).forEach(function(c){var p=c.getAttribute("data-p");[["img.a",c.getAttribute("data-v")],["img.on","worn"]].forEach(function(k){var im=c.querySelector(k[0]);im.srcset=[640,900,1254].map(function(w){return p+g+"-"+k[1]+"-"+w+".webp "+w+"w"}).join(", ");im.src=p+g+"-"+k[1]+"-900.webp"});A("a",c).forEach(function(a){a.href=a.href.split("#")[0]+(g==="w"?"":"#"+NAME[g])})});
var me=++turn,pics=sl.filter(function(s){return s.hasAttribute("data-v")&&seen(s)}).map(function(s){var o=s.querySelector("img:not(.go)"),n=new Image;n.alt=o.alt;n.width=n.height=1254;n.sizes=o.sizes;n.className="go";set(n,g,s.getAttribute("data-v"));return[s,n]});
Promise.all(pics.map(function(p){return p[1].decode?p[1].decode().catch(function(){}):0})).then(function(){if(me!==turn)return;pics.forEach(function(p){p[0].querySelector("button").append(p[1]);p[1].offsetWidth;p[1].classList.remove("go")});setTimeout(function(){if(me===turn)pics.forEach(function(p){A("img",p[0]).forEach(function(x){if(x!==p[1])x.remove()})})},320)})}
function at(){var c=gal.getBoundingClientRect(),n=0;sl.forEach(function(s,i){if(seen(s)&&Math.abs(s.getBoundingClientRect().left-c.left)<c.width/2&&gal.scrollWidth>gal.clientWidth+4)n=i});dots.forEach(function(b,i){b.classList.toggle("cur",i===n);b.setAttribute("aria-current",i===n)})}
gal.addEventListener("scroll",at,{passive:true});at();
/* the enlarged picture */
var box=Q(".ppbox"),pics=sl.filter(function(s){return s.hasAttribute("data-v")}),all=pics,bi=0,back=null;
function show(i){bi=(i+pics.length)%pics.length;var im=pics[bi].querySelector("img:not(.go)"),b=box.querySelector("img");b.removeAttribute("srcset");b.src=P+M.getAttribute("data-g")+"-"+pics[bi].getAttribute("data-v")+"-1254.webp";b.alt=im.alt}
function shut(){if(box.hidden)return;box.hidden=true;document.documentElement.classList.remove("ppopen");if(back)back.focus({preventScroll:true})}
if(box){box.querySelector(".ppx").addEventListener("click",shut);box.querySelector(".prev").addEventListener("click",function(){show(bi-1)});box.querySelector(".next").addEventListener("click",function(){show(bi+1)});box.addEventListener("click",function(e){if(e.target===box)shut()});
var sx=0;box.addEventListener("pointerdown",function(e){sx=e.clientX});box.addEventListener("pointerup",function(e){if(e.pointerType==="mouse")return;var d=e.clientX-sx;if(Math.abs(d)>40)show(bi+(d<0?1:-1))});
document.addEventListener("keydown",function(e){if(box.hidden)return;if(e.key==="Escape")shut();else if(e.key==="ArrowRight")show(bi+1);else if(e.key==="ArrowLeft")show(bi-1)})}
document.addEventListener("click",function(e){var q=function(s){return e.target.closest(s)},b;if(b=q(".rg [data-s2]"))kind(b.getAttribute("data-s2"));else if(b=q(".rg .g3 button"))gold(b.getAttribute("data-m"));else if(b=q(".rg .dots button")){var s=sl[+b.getAttribute("data-i")];gal.scrollBy({left:s.getBoundingClientRect().left-gal.getBoundingClientRect().left,behavior:reduce?"auto":"smooth"})}
else if((b=q(".rg .sl button"))&&box){back=b;pics=all.filter(seen);show(pics.indexOf(b.closest(".sl")));box.hidden=false;document.documentElement.classList.add("ppopen");box.querySelector(".ppx").focus()}
/* the gold chosen here goes with the inquiry */
if(q('a[href*="#concierge"]'))try{sessionStorage.setItem("silavu-gold73",JSON.stringify({id:ID,g:M.getAttribute("data-g"),s:M.getAttribute("data-s")||""}))}catch(x){}},true);
/* the film loads and plays only while it is on screen */
var v=gal.querySelector("video");if(v&&"IntersectionObserver"in window)new IntersectionObserver(function(es){var on=es[es.length-1].isIntersecting;if(on&&!v.getAttribute("src"))v.src=v.getAttribute(innerWidth<900?"data-src-sm":"data-src");if(on&&!reduce){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()},{threshold:.4}).observe(v);
function hash(){var h=location.hash.slice(1).split("-"),g=N[h[h.length-1]];if(h[0]==="plain")kind("p",true);else if(g)kind("d",true);if(g)gold(g,true)}hash();addEventListener("hashchange",hash);
/* phones: the name is written out of gold dust over the worn picture, a finger leaves gold behind it, the story lights up word by word */
if(!matchMedia("(max-width:760px) and (prefers-reduced-motion:no-preference)").matches||!("IntersectionObserver"in window))return;
${DUST}
var gl=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){gl.unobserve(e.target);e.target.classList.add("gl")}})},{threshold:.75});A(".mo .c",M).forEach(function(c){gl.observe(c)});
A(".st p",M).forEach(function(p){var w=p.textContent.trim().split(" "),n=w.length;p.textContent="";w.forEach(function(t,i){var s=document.createElement("span");s.className="lw";s.style.setProperty("--k",(i/n).toFixed(3));s.textContent=t;p.append(s,i<n-1?" ":"")})});
var b=Q(".rg .wn");if(!b)return;var p=b.querySelector(".pn"),puff=dust(p,[1,.78,.42],b.querySelector(".mv"),function(){return false}),h=b.querySelector("b"),run=0,on=0;b.classList.add("wr");
setTimeout(function(){(window.requestIdleCallback||setTimeout)(function(){puff(0,0,0,0,0)})},900);
new IntersectionObserver(function(es){es.forEach(function(e){var r=e.intersectionRatio;if(r>.6&&!on){on=1;var id=++run;b.classList.add("on");setTimeout(function(){if(id!==run)return;var P=p.getBoundingClientRect(),k=p.offsetWidth/P.width;[].forEach.call(h.children,function(l,i){var q=l.getBoundingClientRect();setTimeout(function(){if(on&&id===run)puff((q.left-P.left+q.width/2)*k,(q.top-P.top+q.height*.5)*k,46,q.width*k,q.height*.6*k)},i*70)})},30)}else if(r<.12&&on){on=0;run++;b.classList.remove("on")}})},{threshold:[0,.12,.6,.7]}).observe(p);
["touchstart","touchmove"].forEach(function(t){p.addEventListener(t,function(e){if(e.target.closest("a"))return;var f=e.touches[0],P=p.getBoundingClientRect(),k=p.offsetWidth/P.width,s=t==="touchstart";puff((f.clientX-P.left)*k,(f.clientY-P.top)*k,s?60:9,s?54:30,s?54:30)},{passive:true})});
})();`;

function tools(he, up) {
  const t = (o) => (he ? o.he : o.en), s = (o, tag = "span", c = "") => `<${tag}${c ? ` class="${c}"` : ""} ${de(o)}>${esc(t(o))}</${tag}>`;
  const site = `${up}test73/${he ? "he/" : ""}`, a = (o) => `aria-label="${esc(t(o))}" data-he-label="${esc(o.he)}"`;
  const set = (id, g, v) => `src="${up}p73/g/${id}-${g}-${v}-900.webp" srcset="${[640, 900, 1254].map((w) => `${up}p73/g/${id}-${g}-${v}-${w}.webp ${w}w`).join(", ")}"`;
  const theme = `<button type="button" class="th" ${a(W.theme)}>${IC.half}${s(W.black, "span", "tb")}${s(W.white, "span", "tw")}</button>`;
  const golds = (long) => GOLD.map(([g, n, n18]) => `<span data-is="${g}" ${de(long ? n18 : n)}>${esc(t(long ? n18 : n))}</span>`).join("");
  return { t, s, site, a, set, theme, golds };
}
/* g0: the gold a piece opens in */
function card(r, i, he, up, small, g0 = "w") {
  const { t, s, site, a, set, golds } = tools(he, up), url = `${site}jewellery/${r.slug}/${HASH[g0]}`, sz = small ? "(min-width: 1101px) 15vw, (min-width: 761px) 30vw, 46vw" : "(min-width: 1101px) 22vw, 46vw";
  const nm = (n) => L(`${full(r).en}, ${n.en.toLowerCase()}`, `${full(r).he}, ${n.he}`);
  return `<li class="c" data-id="${r.id}" data-stone="${r.stone}" data-cat="${r.cat || "rings"}" data-col="${r.col || ""}" data-v="${V0(r)}" data-g="${g0}" data-p="${up}p73/g/${r.id}-"><a class="ph" href="${url}" tabindex="-1" aria-hidden="true"><img class="a" ${set(r.id, g0, V0(r))} sizes="${sz}" alt="" width="1254" height="1254"${i > 1 || small ? ' loading="lazy"' : ""} decoding="async"><img class="on ok" ${set(r.id, g0, "worn")} sizes="${sz}" alt="" width="1254" height="1254" loading="lazy" decoding="async"></a><h${small ? 3 : 2} class="nm"><a href="${url}" ${de(full(r))}>${esc(t(full(r)))}</a></h${small ? 3 : 2}>${s(r.kind, "p", "ds")}`
    + (small ? "</li>" : `<p class="mt">${golds()}</p><div class="sw" role="group" ${a(W.gold)}>${GOLD.map(([g, n]) => `<button type="button" data-m="${g}" aria-pressed="${g === g0}" ${a(nm(n))}><i class="${g}"></i></button>`).join("")}</div>${s(W.por, "p", "pr")}</li>`);
}
/* a heading in the site's own way: a word of it in <em> (data-en carries the tag, as elsewhere on the site) */
const hd = (o, he, attrs) => `<h1${attrs} data-en="${o.en.replace(/</g, "&lt;")}" data-he="${o.he.replace(/</g, "&lt;")}">${he ? o.he : o.en}</h1>`;
const upOf = (x) => { const u = (x.match(/<link rel="icon" href="((?:\.\.\/)+)favicon/) || [])[1]; if (!u) throw new Error("test73 gold: page depth"); return u; };
function head(x, { title, d, img, alt, ld }) {
  x = must(x, /<title>[^<]*<\/title>/, () => `<title>${esc(title)}</title>`, "title");
  x = x.replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*"/g, (m, a) => a + esc(d) + '"')
    .replace(/(<meta (?:property|name)="(?:og:title|twitter:title)" content=")[^"]*"/g, (m, a) => a + esc(title) + '"')
    .replace(/(<meta (?:property|name)="(?:og:image|twitter:image)" content=")[^"]*"/g, (m, a) => a + img + '"')
    .replace(/(<meta property="og:image:alt" content=")[^"]*"/, (m, a) => a + esc(alt) + '"');
  x = must(x, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (m, j) => `<script type="application/ld+json">${JSON.stringify(ld(JSON.parse(j)))}</script>`, "structured data");
  return must(x, /<\/head>/, () => HEAD + "</head>", "head");
}

/* the rings page, made from a ring's page (the same header, menu and footer) */
function listPage(x, he) {
  const up = upOf(x), { t, s, site, a, set, theme } = tools(he, up);
  x = x.split("jewellery/icon-diamond-ring/").join("jewellery/rings/").replace(/&(?:amp;)?piece=ring(?=#concierge)/g, "");
  const url = `${CANON}${he ? "/he" : ""}/jewellery/rings/`;
  x = head(x, { title: t(W.title), d: t(W.lead), img: `${LIVE}p73/g/icon-w-34-1254.webp`, alt: "SILAVU ICON, " + t(VIEW["34"]), ld: () => ({ "@context": "https://schema.org", "@graph": [
    { "@type": "CollectionPage", "@id": url, url, name: t(W.title), description: t(W.lead), inLanguage: he ? "he" : "en-US", isPartOf: { "@id": CANON + "/#website" }, publisher: { "@id": CANON + "/#organization" }, breadcrumb: { "@id": url + "#breadcrumb" },
      mainEntity: { "@type": "ItemList", numberOfItems: GOLD_RINGS.length, itemListElement: GOLD_RINGS.map((r, i) => ({ "@type": "ListItem", position: i + 1, url: `${CANON}${he ? "/he" : ""}/jewellery/${r.slug}/`, name: `SILAVU ${r.name} · ${t(r.kind)}` })) } },
    { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: [["SILAVU", he ? "/he/" : "/"], [t(W.jew), (he ? "/he" : "") + "/jewellery/"], [t(W.rings), (he ? "/he" : "") + "/jewellery/rings/"]].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: CANON + p })) }] }) });
  x = x.replace(/<meta property="og:type" content="product">/, '<meta property="og:type" content="website">');
  const view = `${site}?for=viewing#concierge`, cards = GOLD_RINGS.map((r, i) => card(r, i, he, up));
  cards.splice(2, 0, `<li class="ed"><img src="${up}p73/g/hero-900.webp" srcset="${up}p73/g/hero-900.webp 900w, ${up}p73/g/hero-1254.webp 1254w" sizes="(min-width: 1101px) 45vw, 100vw" alt="" width="1254" height="1254" loading="lazy" decoding="async"><div>${s(W.muse, "h2")}<a class="bt" href="${site}jewellery/muse-marquise-diamond-ring/#rose" ${de(W.disc)}>${esc(t(W.disc))}</a></div></li>`);
  cards.push(`<li class="c mk${rest(cards)}"><a class="ph" href="${view}" tabindex="-1" aria-hidden="true"><svg viewBox="0 0 875 1000"><use href="#symb"/></svg>${s(W.mk)}</a>${s(W.mkn, "h2", "nm")}<p class="go"><a class="bt k" href="${view}" ${de(W.book)}>${esc(t(W.book))}</a></p></li>`);
  const main = `<main class="rg" id="main">
<section class="in g"><nav class="cr" aria-label="Breadcrumb"><a href="${site}">SILAVU</a><i></i><a href="${site}jewellery/" ${de(W.jew)}>${esc(t(W.jew))}</a><i></i>${s(W.rings, "b")}</nav>${hd(L("SILAVU <em>Rings</em>", "טבעות <em>SILAVU</em>"), he, "")}${s(W.lead, "p")}</section>
<div class="fbar g"><div><button type="button" class="fb" data-rgopen aria-haspopup="dialog">${s(W.filter)}${IC.filter}<em hidden></em></button><div class="be"><span class="ct" aria-live="polite"><span class="rgn">${GOLD_RINGS.length}</span> ${s(L("ring", "טבעת"), "span", "c1").replace("<span", "<span hidden")}${s(L("rings", "טבעות"), "span", "c2")}</span>${theme}</div></div></div>
<ul class="gr g">${cards.join("\n")}</ul>
<nav class="mb" ${a(W.rings)}><button type="button" data-rgmenu>${IC.menu}${s(W.menu)}</button><button type="button" data-rgopen aria-haspopup="dialog">${IC.filter}${s(W.filter)}</button><a href="https://wa.me/972534308866" target="_blank" rel="noopener noreferrer" class="rgwa">${IC.wa}<span>WhatsApp</span></a><a href="${view}">${IC.cal}${s(W.viewing)}</a></nav>
</main>
<div class="rgs" role="dialog" aria-modal="true" aria-hidden="true" ${a(W.filter)}><div class="pn"><div class="hh">${s(W.filter)}<button type="button" class="x" data-close ${a(W.close)}>${IC.x}</button></div>
${s(W.gold, "h3")}${GOLD.map(([g, n]) => `<button type="button" class="op1" data-k="gold" data-v="${g}" aria-pressed="false"><i class="d ${g}"></i>${s(n)}${IC.tick}</button>`).join("")}
${s(W.stone, "h3")}${STONE.map(([k, n]) => `<button type="button" class="op1" data-k="stone" data-v="${k}" aria-pressed="false">${s(n)}<small>${GOLD_RINGS.filter((r) => r.stone.split(" ").includes(k)).length}</small>${IC.tick}</button>`).join("")}
<div class="ff"><button type="button" class="cl" ${de(W.clear)}>${esc(t(W.clear))}</button><button type="button" class="sw1" data-close ${de(W.show)}>${esc(t(W.show))}</button></div></div></div>
`;
  x = must(x, /<main\b[\s\S]*?<\/main>\s*<div class="ppbox"[\s\S]*?<\/div>\s*<div class="pp69bar"[\s\S]*?<\/a><\/div>/, () => main, "the list's main");
  x = must(x, /<body class="/, '<body class="rgp rgl ', "body");
  return must(x, /<\/body>/, () => `<script id="rg73js">${JS_LIST}</script></body>`, "script");
}

/* the whole collection, in the same design: the kinds as a line of words, the address (?c= or ?collection=) opens on one */
function allPage(x, he) {
  const up = upOf(x), { t, s, site, a, set, theme } = tools(he, up), title = (x.match(/<title>([^<]*)<\/title>/) || [])[1].replace(/&amp;/g, "&"), d = (x.match(/<meta name="description" content="([^"]*)"/) || [])[1].replace(/&amp;/g, "&");
  const cards = PIECES.map((r, i) => card(r, i, he, up, false, (SETS.find((e) => e.pieces.includes(r)) || { g: "w" }).g)), have = STONE.filter(([k]) => PIECES.some((r) => r.stone.split(" ").includes(k)));
  cards.splice(22, 0, `<li class="ed"><img ${set("aura", "y", "worn")} sizes="(min-width: 1101px) 45vw, 100vw" alt="" width="1254" height="1254" loading="lazy" decoding="async"><div>${s(W.aura, "h2")}<a class="bt" href="${site}jewellery/aura-diamond-earrings/#yellow" ${de(W.disc)}>${esc(t(W.disc))}</a></div></li>`);
  cards.push(`<li class="c mk${rest(cards)}"><a class="ph" href="${site}#build" tabindex="-1" aria-hidden="true"><svg viewBox="0 0 875 1000"><use href="#symb"/></svg>${s(W.amk)}</a>${s(W.amkn, "h2", "nm")}<p class="go"><a class="bt k" href="${site}#build" ${de(W.design)}>${esc(t(W.design))}</a></p></li>`);
  /* the film of a collection: above its pieces, and at the top of its own view */
  const film = (k, n, top) => { const f = `${up}p73/art/${k}-`; return `<figure class="pn"><span class="mv"><picture><source media="(max-width:760px)" srcset="${f}m.webp" width="1080" height="${DIVE[k] ? 1124 : 1296}"><img src="${f}d.webp" width="2400" height="${DIVE[k] ? 812 : 1080}" alt="" loading="lazy" decoding="async"></picture><video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-src="${f}"></video>${DIVE[k] ? `<video class="vin" data-t="${DIVE[k]}" muted playsinline preload="none" aria-hidden="true" tabindex="-1" data-src="${f}"></video>` : ""}</span><div>${top ? `<h1 dir="ltr">${n}</h1>` : `<h2 id="art-${k}" dir="ltr">${n}</h2>`}${s(ARTS[k], "p")}${top ? "" : `<a id="go-${k}" href="${site}jewellery/?collection=${k}" aria-labelledby="go-${k} art-${k}" ${de(W.dcol)}>${esc(t(W.dcol))}</a>`}</div><button type="button" class="hold" aria-pressed="false" hidden ${a(W.still)}><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p" d="M9 6v12M15 6v12"/><path class="q" d="M9 6l9 6-9 6z"/></svg></button></figure>`; };
  /* after the count above, so the last row still closes; from the end, so the places hold */
  cards.splice(20, 0, `<li class="oth">${s(W.more, "h2")}</li>`);
  COLS.map(([k, n], i) => [k, n, i * 4]).reverse().forEach(([k, n, at]) => { if (PIECES[at].col !== k || PIECES[at + 3].col !== k) throw new Error("test73 gold: the pieces of " + k); cards.splice(at, 0, `<li class="art">${film(k, n)}</li>`); });
  x = head(x, { title, d, img: `${LIVE}p73/g/icon-w-34-1254.webp`, alt: "SILAVU ICON, " + t(VIEW["34"]), ld: (j) => { const l = j["@graph"].find((e) => e["@type"] === "CollectionPage").mainEntity, was = l.itemListElement;
    l.itemListElement = PIECES.map((r, i) => { const e = was.find((q) => q.url.includes(`/${r.slug}/`)); if (!e) throw new Error("test73 gold: list of " + r.id); return { ...e, position: i + 1, name: e.name.replace("White Gold ", "Gold ").replace("זהב לבן", "זהב") }; }); l.numberOfItems = PIECES.length; return j; } });
  const sets = SETS.map((e) => { const im = (v, ws, sz, first) => `<img class="${v}" data-v="${v}" data-w="${ws}" src="${up}p73/g/set-${e.id}-${e.g}-${v}-${ws[1]}.webp" srcset="${ws.map((w) => `${up}p73/g/set-${e.id}-${e.g}-${v}-${w}.webp ${w}w`).join(", ")}" sizes="${sz}" width="${v === "d" ? 2560 : 1400}" height="${v === "d" ? 1200 : 1400}" loading="lazy" decoding="async" alt="${esc(t(e.alt))}" data-alt-he="${esc(e.alt.he)}">`;
    return `<section class="set g" data-col="${e.id}" hidden data-g="${e.g}" data-p="${up}p73/g/set-${e.id}-"><a class="sp1" href="${site}jewellery/${e.pieces[0].slug}/${HASH[e.g]}">${im("d", [900, 1400, 2000], "89vw")}${im("m", [640, 1000, 1400], "92vw")}</a>
<div class="sw" role="group" ${a(W.gold)}>${GOLD.map(([g, n]) => `<button type="button" data-m="${g}" aria-pressed="${g === e.g}" ${a(n)}><i class="${g}"></i></button>`).join("")}</div></section>`; }).join("\n");
  const main = `<main class="rg" id="main">
<section class="in g"><nav class="cr" aria-label="Breadcrumb"><a href="${site}">SILAVU</a><i></i>${s(W.jew, "b")}</nav><div data-h="">${hd(L("The SILAVU <em>collection</em>", "קולקציית <em>SILAVU</em>"), he, "")}${s(W.alead, "p")}<nav class="jump" dir="ltr" ${a(W.cols)}>${COLS.map(([k, n]) => `<a href="#art-${k}" data-jump="${k}">${n}</a>`).join("")}</nav></div>${COLS.map(([k, n]) => `<div data-h="${k}" class="art" hidden>${film(k, n, true)}</div>`).join("")}</section>
<div class="cats g" role="group" ${a(W.kindw)}>${CATS.map(([k, n]) => `<button type="button" data-f="${k}" aria-pressed="${!k}" ${de(n)}>${esc(t(n))}</button>`).join("")}</div>
<div class="fbar g"><div><button type="button" class="fb" data-rgopen aria-haspopup="dialog">${s(W.filter)}${IC.filter}<em hidden></em></button><div class="be"><span class="ct" aria-live="polite"><span class="rgn">${PIECES.length}</span> ${s(L("piece", "תכשיט"), "span", "c1").replace("<span", "<span hidden")}${s(L("pieces", "תכשיטים"), "span", "c2")}</span>${theme}</div></div></div>
${sets}
<ul class="gr g">${cards.join("\n")}<li class="no" hidden>${s(W.anone, "p")}<button type="button" data-rgall ${de(W.aall)}>${esc(t(W.aall))}</button></li></ul>
<nav class="mb" ${a(W.jew)}><button type="button" data-rgmenu>${IC.menu}${s(W.menu)}</button><button type="button" data-rgopen aria-haspopup="dialog">${IC.filter}${s(W.filter)}</button><a href="https://wa.me/972534308866" target="_blank" rel="noopener noreferrer" class="rgwa">${IC.wa}<span>WhatsApp</span></a><a href="${site}?for=viewing#concierge">${IC.cal}${s(W.viewing)}</a></nav>
</main>
<div class="rgs" role="dialog" aria-modal="true" aria-hidden="true" ${a(W.filter)}><div class="pn"><div class="hh">${s(W.filter)}<button type="button" class="x" data-close ${a(W.close)}>${IC.x}</button></div>
${s(W.gold, "h3")}${GOLD.map(([g, n]) => `<button type="button" class="op1" data-k="gold" data-v="${g}" aria-pressed="false"><i class="d ${g}"></i>${s(n)}${IC.tick}</button>`).join("")}
${s(W.stone, "h3")}${have.map(([k, n]) => `<button type="button" class="op1" data-k="stone" data-v="${k}" aria-pressed="false">${s(n)}<small>${PIECES.filter((r) => r.stone.split(" ").includes(k)).length}</small>${IC.tick}</button>`).join("")}
<div class="ff"><button type="button" class="cl" ${de(W.clear)}>${esc(t(W.clear))}</button><button type="button" class="sw1" data-close ${de(W.ashow)}>${esc(t(W.ashow))}</button></div></div></div>
`;
  x = must(x, /<main\b[\s\S]*?<\/main>/, () => main, "the collection's main");
  /* its old script (cards coming in, a lens, the chips) has nothing left to work on */
  const old = [...x.matchAll(/<script>[\s\S]*?<\/script>/g)].filter((m) => m[0].includes(".cnt69")); if (old.length !== 1) throw new Error("test73 gold: the collection's old script");
  x = x.replace(old[0][0], () => "");
  x = must(x, /<body class="/, '<body class="rgp rgl ', "body");
  return must(x, /<\/body>/, () => `<script id="rg73js">${JS_LIST}</script></body>`, "script");
}

/* a ring's page: its own facts, the new photographs, the gold */
function ringPage(x, r, he) {
  const up = upOf(x), { t, s, site, a, set, theme, golds } = tools(he, up), views = r.views || V5, d2 = t(r.desc) + (he ? " מחיר לפי בקשה." : " Price on request."), url = `${CANON}${he ? "/he" : ""}/jewellery/${r.slug}/`;
  const old = (x.match(/<main\b[\s\S]*?<\/main>/) || [])[0]; if (!old) throw new Error("test73 gold: main of " + r.id);
  const get = (re, what) => { const m = old.match(re); if (!m) throw new Error(`test73 gold: ${what} of ${r.id}`); return m; };
  const rows = (c) => [...get(c, "facts")[1].matchAll(/<div><dt data-en="([^"]*)"[^>]*>[\s\S]*?<\/dd><\/div>/g)].map((m) => [m[1], m[0]]);
  const key = rows(/<dl class="ppkey">([\s\S]*?)<\/dl>/), spec = rows(/<section class="ppspec"[\s\S]*?<dl>([\s\S]*?)<\/dl>/), of = (l, re) => l.filter(([k]) => re.test(k)).map((e) => e[1]);
  const metal = L("Metal", "מתכת");
  const ring = !r.cat || r.cat.startsWith("rings"), cat = ring ? null : CATS.find(([k]) => k === r.cat.split(" ")[0]);
  const pl = r.plain, both = (d, q) => pl ? d.replace(/class="/, 'class="vd ') + q.replace(/class="/, 'class="vp ') : d, vd = (l, re) => pl ? l.replace(re, (m) => m.replace("<div>", '<div class="vd">')) : l;
  let facts = [...of(key, /^(Diamonds?|Stones?)$/), `<div><dt ${de(metal)}>${esc(t(metal))}</dt><dd>${golds(true)}</dd></div>`, ...of(spec, ring ? /^(?!(?:Metal|Stones?|Price)$)/ : /^(?!(?:Metal|Stones?|Diamonds?|Price)$)/), ...of(key, /^Availability$/), ...of(spec, /^Price$/)].join("");
  if (pl) facts = pl.facts.map(([k, v], i) => i ? "" : `<div class="vp">${s(k, "dt")}${s(v, "dd")}</div>`).join("") + vd(vd(vd(facts, /<div><dt data-en="Diamonds"/), /<div><dt data-en="Reference"/), /<div><dt data-en="Setting"/).replace(/(<div class="vd"><dt data-en="Setting"[\s\S]*?<\/div>)/, (m) => m + `<div class="vp">${s(pl.facts[1][0], "dt")}${s(pl.facts[1][1], "dd")}</div>`);
  if (pl && (facts.match(/class="vd"/g) || []).length !== 3) throw new Error("test73 gold: facts of the plain " + r.id);
  const kind = both(s(r.kind, "p", "d1"), pl ? s(pl.kind, "p", "d1") : ""), cta = get(/<div class="cca pp69a" id="ppcta">[\s\S]*?<span class="sh69ok"[^>]*><\/span><\/div>\s*<\/div>/, "inquiry")[0], alt = get(/<p class="pp69alt">[\s\S]*?<\/p>/, "viewing")[0], note = get(/<p class="ppnote"[\s\S]*?<\/p>/, "note")[0];
  let story = (old.match(/<section class="ppstory"[\s\S]*?(<p data-en=[\s\S]*?<\/p>)\s*<\/section>/) || [])[1] || "";
  for (const [f, to] of r.story || []) { if (story && !story.includes(f)) throw new Error(`test73 gold: story of ${r.id}: ${f}`); story = story.split(f).join(to); }
  if (pl) story = story.replace("<p ", '<p class="vd" ') + s(pl.story, "p", "vp");
  const gone = (v) => pl && !pl.views.includes(v) ? " vd" : "";
  const al = (v) => L(`SILAVU ${full(r).en}, ${ALT(r, v).en}`, FULL[r.id] ? `${full(r).he} של SILAVU, ${ALT(r, v).he}` : `SILAVU ${r.name}, ${ALT(r, v).he}`), n = views.length + (r.film ? 1 : 0), odd = n % 2;
  const slides = views.map((v, i) => `<li class="sl${odd && i === (r.wide ?? n - 1) ? " wide" : ""}${gone(v)}" data-v="${v}"><button type="button" ${a(W.enlarge)}><img ${set(r.id, "w", v)} sizes="(min-width: 861px) 30vw, 100vw" width="1254" height="1254" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async" alt="${esc(t(al(v)))}" data-alt-he="${esc(al(v).he)}"></button></li>`);
  if (r.film) { const g = GOLD.find((q) => q[0] === r.film[2])[1], cap = L(`Film, in ${g.en.toLowerCase()}`, `סרט, ב${g.he}`); slides.push(`<li class="sl film${odd ? " wide" : ""}${pl ? " vd" : ""}"><video muted loop playsinline preload="none" poster="${up}${r.film[1]}" data-src="${up}${r.film[0]}" data-src-sm="${up}${r.film[3] || r.film[0]}" aria-label="SILAVU ${full(r).en}"></video>${s(cap)}</li>`); }
  const pill = s(W.gold, "b"), J = views.includes("worn") && JEWEL[r.id], go = get(/<p class="pp69alt">[\s\S]*?(<a [\s\S]*?<\/a>)/, "viewing link")[1].replace(/ class="[^"]*"/, "");
  const wn = J ? `<section class="wn${J[1] > 65 ? " lo" : ""}${gone("worn")}" style="--x:${J[0]}%;--y:${J[1]}%"><figure class="pn"><span class="mv"><img ${set(r.id, "w", "worn")} sizes="125vw" width="1254" height="1254" alt="" loading="lazy" decoding="async"></span><div class="tx"><b dir="ltr" aria-hidden="true">${[...full(r).en.split(" ")[0]].map((c, i) => `<span class="lt" style="--i:${i}">${c}</span>`).join("")}</b>${both(s(r.kind, "p", "kd"), pl ? s(pl.kind, "p", "kd") : "")}${go}</div></figure></section>` : "";
  const main = `<main class="rg" id="main" data-g="w" data-sel="${r.sel || r.id}"${pl ? ' data-s="d"' : ""} data-p="${up}p73/g/${r.id}-">
<div class="pg g"><div><ul class="gal" tabindex="0" aria-label="${esc(t(full(r)))}">${slides.join("")}</ul><div class="dots">${slides.map((_, i) => `<button type="button" data-i="${i}" aria-label="${i + 1}"${i ? (gone(views[i] || "film") ? ' class="vd"' : "") : ' class="cur"'}><i></i></button>`).join("")}</div></div>
<div class="nf"><div class="cx"><nav class="cr" aria-label="Breadcrumb"><a href="${site}">SILAVU</a><i></i>${ring ? `<a href="${site}jewellery/rings/" ${de(W.rings)}>${esc(t(W.rings))}</a>` : `<a href="${site}jewellery/?c=${cat[0]}" ${de(cat[1])}>${esc(t(cat[1]))}</a>`}<i></i>${s(full(r), "b")}</nav>${theme}</div>
${kind}${hd(FULL[r.id] ? L(full(r).en.replace(/^(\S+) (.*)$/, "$1 <em>$2</em>"), full(r).he.replace(/^(.*) (\S+)$/, "$1 <em>$2</em>")) : L(`SILAVU <em>${r.name}</em>`, `SILAVU <em>${r.name}</em>`), he, ' id="pn"')}${both(s(r.desc, "p", "d2"), pl ? s(pl.desc, "p", "d2") : "")}
${pl ? `<div class="gd"><p>${s(W.dia, "b")}</p><div class="g3 g2" role="group" ${a(W.dia)}><button type="button" data-s2="d" aria-pressed="true">${s(W.wd)}</button><button type="button" data-s2="p" aria-pressed="false">${s(W.nd)}</button></div></div>` : ""}
<div class="gd"><p>${pill} · <span aria-live="polite">${golds()}</span></p><div class="g3" role="group" ${a(W.gold)}>${GOLD.map(([g, q]) => `<button type="button" data-m="${g}" aria-pressed="${g === "w"}"><i class="${g}"></i>${s(q)}</button>`).join("")}</div></div>
<dl class="sp">${facts}</dl>
${ring ? cta.replace(/<\/a><a class="rs73"/, () => `</a>${alt}<a class="rs73"`) : cta.replace(/<a class="rs73"[\s\S]*?<\/a>/, "").replace("</a>", () => "</a>" + alt)}
${note}</div></div>
${wn}
${story ? `<section class="st g"><svg viewBox="0 0 875 1000" aria-hidden="true"><use href="#symb"/></svg>${story}</section>` : ""}
${setOf(r).length ? `<section class="mo se g">${s(W.set, "h2")}<ul>${setOf(r).filter((q) => q !== r).map((q, i) => card(q, i, he, up, true)).join("")}</ul></section>` : ""}
<section class="mo g">${s(W.more, "h2")}<ul>${(ring ? GOLD_RINGS : PIECES).filter((q) => q !== r && !setOf(r).includes(q)).slice(0, 6).map((q, i) => card(q, i, he, up, true)).join("")}</ul><p class="go">${ring ? `<a class="bt k" href="${site}jewellery/rings/" ${de(W.all)}>${esc(t(W.all))}</a>` : `<a class="bt k" href="${site}jewellery/" ${de(W.aall)}>${esc(t(W.aall))}</a>`}</p></section>
</main>`;
  const h1 = main.match(/<h1 id="pn"( data-en="[^"]*" data-he="[^"]*")>([\s\S]*?)<\/h1>/);
  x = must(x, /(<div class="pp69bar"[^>]*><span class="pp69bn"><span)[^>]*>[\s\S]*?<\/span>/, (m, b) => `${b}${h1[1]}>${h1[2]}</span>`, "the bar's name");   /* the bar that follows the page names this piece */
  if (!main.includes('class="pp69alt"')) throw new Error("test73 gold: private viewing of " + r.id);
  const img = `${LIVE}p73/g/${r.id}-w-${V0(r)}-1254.webp`, ungold = (q) => q.replace("White Gold ", "Gold ").replace("זהב לבן", "זהב");
  x = head(x, { title: ungold((x.match(/<title>([^<]*)<\/title>/) || [])[1].replace(/&amp;/g, "&")), d: d2, img, alt: t(al(V0(r))), ld: (j) => { const p = j["@graph"].find((e) => e["@type"] === "Product");
    p.image = views.map((v) => `${LIVE}p73/g/${r.id}-w-${v}-1254.webp`); p.description = t(r.desc); p.material = he ? "זהב לבן, צהוב או ורוד 18K" : "18K white, yellow or rose gold";
    p.name = ungold(p.name); for (const e of j["@graph"]) if (e["@type"] !== "Product" && e.name) { e.name = ungold(e.name); if (e.description) e.description = d2; }
    const crumbs = !ring ? null : j["@graph"].find((e) => e["@type"] === "BreadcrumbList"); if (crumbs && crumbs.itemListElement[2] && !crumbs.itemListElement[3]) { const l = crumbs.itemListElement, me = l.pop(); l.push({ "@type": "ListItem", position: 3, name: t(W.rings), item: `${CANON}${he ? "/he" : ""}/jewellery/rings/` }, { ...me, position: 4 }); }
    return j; } });
  x = x.replace(old, () => main);
  x = must(x, /(<button type="button" class="sh69b btn"[^>]*?)data-text="[^"]*" data-img="[^"]*"/, (m, b) => `${b}data-text="${esc(d2)}" data-img="${img}"`, "share");
  x = must(x, /<body class="/, '<body class="rgp ', "body");
  x = must(x, /<\/body>/, () => `<script id="rg73js">${JS_RING}</script></body>`, "script");
  const m = x.slice(x.indexOf("<main"), x.indexOf("</main>"));
  if (/18K (?:yellow|rose|white)-gold|זהב צהוב 18K, ש|מזהב (?:צהוב|לבן|ורוד)/.test(m)) throw new Error("test73 gold: one gold still named on " + r.id);
  return x;
}

export function gold73(site) {
  for (const he of [false, true]) {
    const base = path.join(site, he ? "he" : "", "jewellery"), f = (s) => path.join(base, s, "index.html");
    fs.mkdirSync(path.join(base, "rings"), { recursive: true });
    fs.writeFileSync(f("rings"), listPage(fs.readFileSync(f("icon-diamond-ring"), "utf8"), he));
    for (const r of PIECES) fs.writeFileSync(f(r.slug), ringPage(fs.readFileSync(f(r.slug), "utf8"), r, he));
    const cf = path.join(base, "index.html"); fs.writeFileSync(cf, allPage(fs.readFileSync(cf, "utf8"), he));
  }
  console.log(`test73: the collection, the rings page and ${PIECES.length} pieces in three golds, English and Hebrew; the Arabic follows`);
}
/* every "Rings" of the menus leads to the rings page */
export const goldLinks = (x) => x.replace(/(test73\/(?:he\/)?jewellery\/)\?c=rings(?=")/g, "$1rings/");
