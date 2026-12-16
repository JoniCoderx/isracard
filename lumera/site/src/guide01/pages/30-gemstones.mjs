/* SILAVU — The Jewellery Guide, chapter 03: The Gemstone Library. Thirty-two pages in two languages:
   gemstones/          — the library: the spectrum of natural gem colours, the centrepiece viewer, the index, a comparison
   gemstones/<slug>/   — one page per stone (identity, colour, optics, durability, treatments, synthetics, jewellery,
                         care, tradition, FAQ, sources)
   STONES holds every number once: it is printed in the pages' tables AND embedded as JSON (#gm-data) for js/gems.js,
   whose ray-traced viewer uses the same refractive index, dispersion and colours. Numbers follow GIA's Gem
   Encyclopedia and GIA's care-and-cleaning articles; dispersion values (which GIA's pages do not list) follow the
   standard gemmological tables (B–G interval), as reproduced in Geosciences LibreTexts, "Gemology", §7.16. */

const ORIGIN = "https://jonicoderx.github.io/isracard/guide01/";
const ORG = { "@type": "Organization", name: "SILAVU", url: "https://jonicoderx.github.io/isracard/" };

/* ── the stones: identity, optics, durability and the viewer's light ──
   v: varieties for the viewer — c: body colour (sRGB, as the stone reads face-up), h: place on the spectrum (0–1,
   red → orange → yellow → green → blue → violet → pink), p: colours along the three crystal directions (pleochroism),
   alex/h2: alexandrite's colour and place in incandescent light; cut: oval | cushion | round | emerald | cab | pearl;
   body/over/op/hue: opal and pearl surfaces. care: us/st = ultrasonic/steam: ok | cond | no (per GIA). */
const STONES = [
  { s: "emerald", cut: "emerald", ior: 1.58, disp: 0.014,
    n: { en: "Emerald", he: "אמרלד" }, min: { en: "Beryl", he: "בריל" },
    ri: "1.577–1.583", bire: "0.005–0.009", dispS: "0.014", sg: "2.72", mohs: "7.5–8", mohsR: [7.5, 8], formula: "Be₃Al₂Si₆O₁₈",
    tough: "fg", pleo: { en: "Moderate: bluish green and yellowish green", he: "בינוני: ירוק־כחלחל וירוק־צהבהב" }, optic: "u-",
    care: { us: "no", st: "no" }, ring: "care", birth: { en: "May", he: "מאי" },
    v: [
      { k: "green", n: { en: "Vivid green", he: "ירוק עז" }, c: "#0b8a4a", h: 0.44, p: ["#0a8a5c", "#0a8a5c", "#1f8a36"] },
      { k: "bluish", n: { en: "Bluish green", he: "ירוק־כחלחל" }, c: "#0a7f68", h: 0.475, p: ["#0a7f74", "#0a7f74", "#13825a"] }
    ] },
  { s: "ruby", cut: "cushion", ior: 1.766, disp: 0.018,
    n: { en: "Ruby", he: "רובי" }, min: { en: "Corundum", he: "קורונדום" },
    ri: "1.762–1.770", bire: "0.008–0.010", dispS: "0.018", sg: "4.00", mohsR: [9, 9], mohs: "9", formula: "Al₂O₃",
    tough: "ex", pleo: { en: "Strong: purplish red and orangy red", he: "חזק: אדום־סגלגל ואדום־כתמתם" }, optic: "u-",
    care: { us: "cond", st: "cond" }, ring: "yes", birth: { en: "July", he: "יולי" },
    v: [
      { k: "red", n: { en: "Red", he: "אדום" }, c: "#b0102c", h: 0.015, p: ["#b4122a", "#b4122a", "#a5103e"] },
      { k: "purplish", n: { en: "Purplish red", he: "אדום־סגלגל" }, c: "#a10f44", h: 0.985, p: ["#a3104a", "#a3104a", "#951052"] }
    ] },
  { s: "sapphire", cut: "oval", ior: 1.766, disp: 0.018,
    n: { en: "Sapphire", he: "ספיר" }, min: { en: "Corundum", he: "קורונדום" },
    ri: "1.762–1.770", bire: "0.008–0.010", dispS: "0.018", sg: "4.00", mohsR: [9, 9], mohs: "9", formula: "Al₂O₃",
    tough: "ex", pleo: { en: "Moderate to strong; in blue: violetish blue and greenish blue", he: "בינוני עד חזק; בכחול: כחול־סגלגל וכחול־ירקרק" }, optic: "u-",
    care: { us: "cond", st: "cond" }, ring: "yes", birth: { en: "September", he: "ספטמבר" },
    v: [
      { k: "blue", n: { en: "Blue", he: "כחול" }, c: "#1f3fa6", h: 0.665, p: ["#2340a8", "#2340a8", "#1b4b98"] },
      { k: "pink", n: { en: "Pink", he: "ורוד" }, c: "#d6407c", h: 0.865 },
      { k: "padparadscha", n: { en: "Padparadscha", he: "פדפרדשה" }, c: "#e5876c", h: 0.095, k2: 1 },
      { k: "yellow", n: { en: "Yellow", he: "צהוב" }, c: "#e2b42a", h: 0.225 }
    ] },
  { s: "aquamarine", cut: "emerald", ior: 1.58, disp: 0.014,
    n: { en: "Aquamarine", he: "אקוומרין" }, min: { en: "Beryl", he: "בריל" },
    ri: "1.577–1.583", bire: "0.005–0.009", dispS: "0.014", sg: "2.72", mohsR: [7.5, 8], mohs: "7.5–8", formula: "Be₃Al₂Si₆O₁₈",
    tough: "g", pleo: { en: "Weak to moderate: blue and near-colourless to greenish blue", he: "חלש עד בינוני: כחול, וכמעט חסר צבע עד כחול־ירקרק" }, optic: "u-",
    care: { us: "cond", st: "cond" }, ring: "care", birth: { en: "March", he: "מרץ" },
    v: [
      { k: "blue", n: { en: "Blue", he: "כחול" }, c: "#7fb6d8", h: 0.59, p: ["#93c2dc", "#93c2dc", "#6aa8d6"] },
      { k: "greenish", n: { en: "Greenish blue", he: "כחול־ירקרק" }, c: "#86c3c2", h: 0.545, p: ["#98cbc4", "#98cbc4", "#76b8c4"] }
    ] },
  { s: "amethyst", cut: "oval", ior: 1.548, disp: 0.013,
    n: { en: "Amethyst", he: "אמטיסט" }, min: { en: "Quartz", he: "קוורץ" },
    ri: "1.544–1.553", bire: "0.009", dispS: "0.013", sg: "2.66", mohsR: [7, 7], mohs: "7", formula: "SiO₂",
    tough: "g", pleo: { en: "Weak to moderate: purple and reddish purple", he: "חלש עד בינוני: סגול וסגול־אדמדם" }, optic: "u+",
    care: { us: "cond", st: "no" }, ring: "care", birth: { en: "February", he: "פברואר" },
    v: [
      { k: "deep", n: { en: "Deep purple", he: "סגול עמוק" }, c: "#6f2a9e", h: 0.8, p: ["#6c2aa2", "#6c2aa2", "#7c2a90"] },
      { k: "lilac", n: { en: "Light lilac", he: "לילך בהיר" }, c: "#b597cf", h: 0.815 }
    ] },
  { s: "morganite", cut: "cushion", ior: 1.587, disp: 0.014,
    n: { en: "Morganite", he: "מורגנייט" }, min: { en: "Beryl", he: "בריל" },
    ri: "1.583–1.590", bire: "0.007–0.008", dispS: "0.014", sg: "2.80–2.91", mohsR: [7.5, 8], mohs: "7.5–8", formula: "Be₃Al₂Si₆O₁₈",
    tough: "g", pleo: { en: "Weak to moderate: pale pink and bluish pink", he: "חלש עד בינוני: ורוד חיוור וורוד־כחלחל" }, optic: "u-",
    care: { us: "cond", st: "cond" }, ring: "care", birth: null,
    v: [
      { k: "peach", n: { en: "Peachy pink", he: "ורוד־אפרסקי" }, c: "#e8aa98", h: 0.915 },
      { k: "pink", n: { en: "Pink", he: "ורוד" }, c: "#e0a2bc", h: 0.93 }
    ] },
  { s: "tourmaline", cut: "emerald", ior: 1.634, disp: 0.017,
    n: { en: "Tourmaline", he: "טורמלין" }, min: { en: "Tourmaline group", he: "קבוצת הטורמלין" },
    ri: "1.624–1.644", bire: "0.018–0.040", dispS: "0.017", sg: "3.06", mohsR: [7, 7.5], mohs: "7–7.5", formula: "elbaite: Na(Li₁.₅Al₁.₅)Al₆Si₆O₁₈(BO₃)₃(OH)₄",
    tough: "f", pleo: { en: "Strong: much darker along the crystal's length", he: "חזק: כהה בהרבה לאורך ציר הגביש" }, optic: "u-",
    care: { us: "no", st: "no" }, ring: "care", birth: { en: "October", he: "אוקטובר" },
    v: [
      { k: "rubellite", n: { en: "Rubellite", he: "רובלייט" }, c: "#c0285c", h: 0.89, p: ["#c42a5c", "#c42a5c", "#701632"] },
      { k: "paraiba", n: { en: "Paraíba", he: "פראיבה" }, c: "#16b8bc", h: 0.525, p: ["#1cc0c0", "#1cc0c0", "#0e8a96"] },
      { k: "indicolite", n: { en: "Indicolite", he: "אינדיקולייט" }, c: "#1f6488", h: 0.61, p: ["#23698c", "#23698c", "#0d2c3e"] },
      { k: "green", n: { en: "Green", he: "ירוק" }, c: "#2f7d3f", h: 0.395, p: ["#33833f", "#33833f", "#173a1c"] }
    ] },
  { s: "tanzanite", cut: "cushion", ior: 1.695, disp: 0.021,
    n: { en: "Tanzanite", he: "טנזנייט" }, min: { en: "Zoisite", he: "זואיסיט" },
    ri: "1.691–1.700", bire: "0.008–0.013", dispS: "≈0.02", sg: "3.35", mohsR: [6, 7], mohs: "6–7", formula: "Ca₂Al₃(SiO₄)₃(OH)",
    tough: "fp", pleo: { en: "Strong trichroism: blue, violet and a third colour (purplish red after heating; brownish yellow before)", he: "טריכרואיזם חזק: כחול, סגול וצבע שלישי (אדום־סגלגל אחרי חימום; צהוב־חום לפניו)" }, optic: "b+",
    care: { us: "no", st: "no" }, ring: "occ", birth: { en: "December", he: "דצמבר" },
    v: [
      { k: "violetish", n: { en: "Violetish blue", he: "כחול־סגלגל" }, c: "#4640b4", h: 0.725, p: ["#2f45c4", "#6a36b8", "#9a3a7c"] },
      { k: "bluish", n: { en: "Bluish violet", he: "סגול־כחלחל" }, c: "#5b3cb2", h: 0.75, p: ["#3d43c0", "#7234b4", "#a03a78"] }
    ] },
  { s: "garnet", cut: "round", ior: 1.79, disp: 0.027,
    n: { en: "Garnet", he: "גרנט" }, min: { en: "Garnet group", he: "קבוצת הגרנט" },
    ri: "1.714–1.888", bire: "—", dispS: "0.022–0.057", sg: "3.47–4.15", mohsR: [6.5, 7.5], mohs: "6.5–7.5", formula: "X₃Y₂(SiO₄)₃",
    tough: "fg", pleo: { en: "None (singly refractive)", he: "אין (שבירה יחידה)" }, optic: "iso",
    care: { us: "cond", st: "no" }, ring: "care", birth: { en: "January", he: "ינואר" },
    v: [
      { k: "almandine", n: { en: "Almandine / pyrope", he: "אלמנדין / פירופ" }, c: "#7c1222", h: 0.045, ior: 1.77, disp: 0.024, k2: 1 },
      { k: "rhodolite", n: { en: "Rhodolite", he: "רודולייט" }, c: "#9c2452", h: 0.955, ior: 1.76, disp: 0.026 },
      { k: "spessartine", n: { en: "Spessartine", he: "ספסרטין" }, c: "#d3561a", h: 0.13, ior: 1.80, disp: 0.027 },
      { k: "tsavorite", n: { en: "Tsavorite", he: "צבורייט" }, c: "#1c8a3e", h: 0.42, ior: 1.74, disp: 0.027 },
      { k: "demantoid", n: { en: "Demantoid", he: "דמנטואיד" }, c: "#62a024", h: 0.345, ior: 1.885, disp: 0.057 }
    ] },
  { s: "opal", cut: "cab", ior: 1.45, disp: 0,
    n: { en: "Opal", he: "אופל" }, min: { en: "Hydrated silica (amorphous)", he: "סיליקה מימית (אמורפית)" },
    ri: "1.37–1.47", bire: "—", dispS: "—", sg: "2.15 (+0.08, −0.90)", mohsR: [5, 6.5], mohs: "5–6.5", formula: "SiO₂·nH₂O",
    tough: "vpf", pleo: { en: "None", he: "אין" }, optic: "amo",
    care: { us: "no", st: "no" }, ring: "occ", birth: { en: "October", he: "אוקטובר" },
    v: [
      { k: "white", n: { en: "White opal", he: "אופל לבן" }, body: "#cfd2d8", op: [5.2, 0.85, 0, 0], hue: [0.18, 0.78] },
      { k: "black", n: { en: "Black opal", he: "אופל שחור" }, body: "#090b10", op: [4.6, 1.35, 0, 0], hue: [0.0, 0.8] },
      { k: "crystal", n: { en: "Crystal opal", he: "אופל קריסטל" }, body: "#3b3f47", op: [6.2, 1.05, 0, 0], hue: [0.25, 0.85] },
      { k: "fire", n: { en: "Fire opal", he: "אופל אש" }, cut: "oval", c: "#e2651c", h: 0.165, ior: 1.44, disp: 0.01 }
    ] },
  { s: "alexandrite", cut: "cushion", ior: 1.75, disp: 0.015,
    n: { en: "Alexandrite", he: "אלכסנדרייט" }, min: { en: "Chrysoberyl", he: "כריזובריל" },
    ri: "1.746–1.755", bire: "0.008–0.010", dispS: "0.015", sg: "3.73", mohsR: [8.5, 8.5], mohs: "8.5", formula: "BeAl₂O₄",
    tough: "ex", pleo: { en: "Strong trichroism: green, orange and purplish red", he: "טריכרואיזם חזק: ירוק, כתום ואדום־סגלגל" }, optic: "b+",
    care: { us: "cond", st: "cond" }, ring: "yes", birth: { en: "June", he: "יוני" },
    v: [
      { k: "change", n: { en: "Colour change", he: "החלפת צבע" }, c: "#2e7a62", cP: "#4a7a3a", alex: "#8e2a4e", alexP: "#a0402a", h: 0.465, h2: 0.972 }
    ] },
  { s: "spinel", cut: "cushion", ior: 1.718, disp: 0.020,
    n: { en: "Spinel", he: "ספינל" }, min: { en: "Spinel", he: "ספינל" },
    ri: "1.718", bire: "—", dispS: "0.020", sg: "3.60", mohsR: [8, 8], mohs: "8", formula: "MgAl₂O₄",
    tough: "g", pleo: { en: "None (singly refractive)", he: "אין (שבירה יחידה)" }, optic: "iso",
    care: { us: "cond", st: "cond" }, ring: "yes", birth: { en: "August", he: "אוגוסט" },
    v: [
      { k: "red", n: { en: "Red", he: "אדום" }, c: "#b81434", h: 0.03 },
      { k: "pink", n: { en: "Hot pink", he: "ורוד עז" }, c: "#df2c6c", h: 0.9 },
      { k: "cobalt", n: { en: "Cobalt blue", he: "כחול קובלט" }, c: "#2c52cc", h: 0.68 },
      { k: "lavender", n: { en: "Lavender grey", he: "אפור־לבנדר" }, c: "#9a92b8", h: 0.775 }
    ] },
  { s: "peridot", cut: "oval", ior: 1.67, disp: 0.020,
    n: { en: "Peridot", he: "פרידוט" }, min: { en: "Olivine (forsterite)", he: "אוליבין (פורסטריט)" },
    ri: "1.65–1.69", bire: "0.035–0.038", dispS: "0.020", sg: "3.34", mohsR: [6.5, 7], mohs: "6.5–7", formula: "(Mg,Fe)₂SiO₄",
    tough: "fg", pleo: { en: "Weak: yellowish green and green", he: "חלש: ירוק־צהבהב וירוק" }, optic: "b",
    care: { us: "no", st: "no" }, ring: "care", birth: { en: "August", he: "אוגוסט" },
    v: [
      { k: "yg", n: { en: "Yellowish green", he: "ירוק־צהבהב" }, c: "#8db42a", h: 0.31 },
      { k: "green", n: { en: "Green", he: "ירוק" }, c: "#6ea42c", h: 0.33 }
    ] },
  { s: "topaz", cut: "oval", ior: 1.623, disp: 0.014,
    n: { en: "Topaz", he: "טופז" }, min: { en: "Topaz", he: "טופז" },
    ri: "1.619–1.627", bire: "0.008–0.010", dispS: "0.014", sg: "3.53", mohsR: [8, 8], mohs: "8", formula: "Al₂SiO₄(F,OH)₂",
    tough: "p", pleo: { en: "Weak to distinct; distinct in pink and imperial topaz", he: "חלש עד ברור; ברור בטופז ורוד ובטופז אימפריאלי" }, optic: "b+",
    care: { us: "no", st: "no" }, ring: "care", birth: { en: "November (precious topaz); December (blue topaz)", he: "נובמבר (טופז יקר); דצמבר (טופז כחול)" },
    v: [
      { k: "imperial", n: { en: "Imperial", he: "אימפריאלי" }, c: "#d97a36", h: 0.15 },
      { k: "pink", n: { en: "Pink", he: "ורוד" }, c: "#e39ab6", h: 0.94 },
      { k: "blue", n: { en: "Blue (treated)", he: "כחול (מטופל)" }, c: "#5fa8d8", h: 0.625 }
    ] },
  { s: "pearl", cut: "pearl", ior: 1.53, disp: 0,
    n: { en: "Pearl", he: "פנינה" }, min: { en: "Nacre (aragonite and conchiolin)", he: "נקר (ארגוניט וקונכיולין)" },
    ri: "1.52–1.69", bire: "—", dispS: "—", sg: "2.60–2.85", mohsR: [2.5, 3], mohs: "2.5–3", formula: "CaCO₃",
    tough: "gd", pleo: { en: "Not applicable", he: "לא רלוונטי" }, optic: "org",
    care: { us: "no", st: "no" }, ring: "occ", birth: { en: "June", he: "יוני" },
    v: [
      { k: "akoya", n: { en: "Akoya, white with rosé", he: "אקויה, לבנה עם גוון ורוד" }, body: "#e8e3dc", over: "#efcdd6", op: [1.1, 1.0, 0, 0] },
      { k: "southsea", n: { en: "South Sea, golden", he: "דרום הים, זהובה" }, body: "#d8ae62", over: "#efd59a", op: [0.9, 0.7, 0, 0] },
      { k: "tahitian", n: { en: "Tahitian, dark peacock", he: "טהיטית, טווס כהה" }, body: "#35383e", over: "#3c5c50", op: [1.25, 1.3, 0, 0] },
      { k: "freshwater", n: { en: "Freshwater, pastel", he: "מים מתוקים, פסטל" }, body: "#ebe0de", over: "#e2c2d6", op: [0.9, 0.9, 0, 0] }
    ] }
];
/* the library's order: the beryls, the corundums, then the stones that make their own rules */
const SEQ = ["emerald", "aquamarine", "morganite", "ruby", "sapphire", "spinel", "alexandrite", "tanzanite", "tourmaline", "garnet", "peridot", "topaz", "amethyst", "opal", "pearl"];
STONES.sort((a, b) => SEQ.indexOf(a.s) - SEQ.indexOf(b.s));
const BY = Object.fromEntries(STONES.map((s) => [s.s, s]));

/* ── words used by the templates ── */
const T = {
  en: {
    lib: "The Gemstone Library", ch: "Gemstones", pre: "", read: "Read about", more: "The full page",
    tough: { ex: "Excellent", g: "Good", fg: "Fair to good", f: "Fair", fp: "Fair to poor", vpf: "Very poor to fair", p: "Poor (cleavage)", gd: "Usually good; weakens with age and dehydration" },
    optic: { "u-": "Doubly refractive, uniaxial (−)", "u+": "Doubly refractive, uniaxial (+)", "b+": "Doubly refractive, biaxial (+)", b: "Doubly refractive, biaxial", iso: "Singly refractive", amo: "Amorphous, singly refractive", org: "Organic; aggregate structure" },
    care: { ok: "Usually safe", cond: "Usually safe if untreated and unfractured", no: "Not recommended" },
    ring: { yes: "Suits rings worn every day", care: "Rings, with a protective setting and some care", occ: "Best in earrings and pendants; rings for occasional wear" },
    freq: { c: "Common", o: "Occasional", r: "Rare", u: "Routine" },
    th: { prop: "Property", val: "Value" },
    rows: { min: "Mineral", formula: "Chemistry", ri: "Refractive index", bire: "Birefringence", disp: "Dispersion (B–G)", pleo: "Pleochroism", optic: "Optic character", sg: "Specific gravity", mohs: "Mohs hardness", tough: "Toughness" },
    light: "Light", day: "Daylight", inc: "Incandescent", turn: "Turn the stone", variety: "Colour", drag: "Drag to turn",
    viewerNote: "A real-time rendering from the stone’s own refractive index, dispersion and colour. An illustration of how it behaves, not a photograph of a particular gem.",
    nogl: "This browser cannot show the live rendering; the drawing shows the cut and the colour.",
    us: "Ultrasonic", st: "Steam", ws: "Warm soapy water", always: "Always safe",
    sources: "Sources", faq: "Questions", tradition: "Tradition, not science",
    tradNote: "Birthstones, anniversaries and symbolism are customs and stories. They are part of the pleasure of a stone; they say nothing about its physical properties or value.",
    birth: "Birthstone", anniv: "Anniversaries",
    mohsCmp: [["Quartz", 7], ["Topaz", 8], ["Corundum", 9], ["Diamond", 10]],
    secs: { id: "Identity and origins", col: "Colour", opt: "Optical properties", dur: "Hardness and toughness", trt: "Treatments", syn: "Natural, synthetic and imitation", wear: "Which jewellery", care: "Cleaning and care", trad: "Tradition" },
    syn: "Synthetic (lab-grown)", sim: "Imitations and look-alikes", tell: "How to be sure",
    next: "Next stone", prev: "Previous stone", back: "All gemstones",
    view: "Book a Private Viewing", spec: "Speak to a Jewellery Specialist",
    careLink: "Jewellery care: the full guide", diaLink: "Diamonds",
    viewerAria: (n) => `Live rendering of ${n}`, ribbon: "The spectrum of natural gemstone colours", beyond: "Beyond the spectrum"
  },
  he: {
    lib: "ספריית אבני החן", ch: "אבני חן", pre: "he/", read: "לקריאה על", more: "לדף המלא",
    tough: { ex: "מצוינת", g: "טובה", fg: "בינונית עד טובה", f: "בינונית", fp: "בינונית עד חלשה", vpf: "חלשה מאוד עד בינונית", p: "חלשה (ביקוע)", gd: "לרוב טובה; נחלשת עם הגיל וההתייבשות" },
    optic: { "u-": "שבירה כפולה, חד־צירית (−)", "u+": "שבירה כפולה, חד־צירית (+)", "b+": "שבירה כפולה, דו־צירית (+)", b: "שבירה כפולה, דו־צירית", iso: "שבירה יחידה", amo: "אמורפית, שבירה יחידה", org: "אורגנית; מבנה שכבתי" },
    care: { ok: "לרוב בטוח", cond: "לרוב בטוח, אם האבן ללא טיפול וללא סדקים", no: "לא מומלץ" },
    ring: { yes: "מתאימה לטבעת יומיומית", care: "טבעות, בשיבוץ מגן ובזהירות", occ: "עדיפה בעגילים ובתליונים; טבעת לאירועים" },
    freq: { c: "נפוץ", o: "לעיתים", r: "נדיר", u: "שגרתי" },
    th: { prop: "תכונה", val: "ערך" },
    rows: { min: "מינרל", formula: "הרכב כימי", ri: "מקדם שבירה", bire: "שבירה כפולה", disp: "נפיצה (B–G)", pleo: "פלאוכרואיזם", optic: "אופי אופטי", sg: "משקל סגולי", mohs: "קשיות מוס", tough: "עמידות לשבר" },
    light: "תאורה", day: "אור יום", inc: "נורת להט", turn: "סיבוב האבן", variety: "גוון", drag: "גררו כדי לסובב",
    viewerNote: "הדמיה בזמן אמת, המחושבת ממקדם השבירה, מהנפיצה ומהצבע של האבן. איור של התנהגות האור בה, לא צילום של אבן מסוימת.",
    nogl: "הדפדפן אינו מציג את ההדמיה החיה; הציור מראה את החיתוך ואת הצבע.",
    us: "אולטרסוני", st: "קיטור", ws: "מים פושרים וסבון", always: "תמיד בטוח",
    sources: "מקורות", faq: "שאלות", tradition: "מסורת, לא מדע",
    tradNote: "אבני מזל, אבני יובל וסמליות הן מנהגים וסיפורים. הם חלק מההנאה שבאבן, אך אינם אומרים דבר על תכונותיה הפיזיקליות או על ערכה.",
    birth: "אבן החודש", anniv: "ימי נישואים",
    mohsCmp: [["קוורץ", 7], ["טופז", 8], ["קורונדום", 9], ["יהלום", 10]],
    secs: { id: "זהות ומקורות", col: "צבע", opt: "תכונות אופטיות", dur: "קשיות ועמידות", trt: "טיפולים", syn: "טבעי, סינתטי וחיקוי", wear: "לאיזה תכשיט", care: "ניקוי ותחזוקה", trad: "מסורת" },
    syn: "סינתטי (מעבדה)", sim: "חיקויים ואבנים דומות", tell: "איך לדעת בוודאות",
    next: "האבן הבאה", prev: "האבן הקודמת", back: "כל אבני החן",
    view: "לתיאום צפייה פרטית", spec: "שיחה עם מומחה תכשיטים",
    careLink: "טיפול בתכשיטים: המדריך המלא", diaLink: "יהלומים",
    viewerAria: (n) => `הדמיה חיה של ${n}`, ribbon: "הספקטרום של צבעי אבני החן הטבעיות", beyond: "מעבר לספקטרום"
  }
};

/* ───────────────────────── the writing, per stone and language ───────────────────────── */
const C = {};
const G = (slug, title) => `GIA Gem Encyclopedia, “${title}” (gia.edu/${slug})`;
const GC = (slug, title) => `GIA, “${title} Care and Cleaning Guide” (gia.edu/${slug}-care-cleaning)`;
const S_TRT = "GIA, “Gem Treatments” (gia.edu/gem-treatment)";
const S_US = "GIA 4Cs, “Gems and ultrasonic cleaners” (4cs.gia.edu/en-us/blog/gems-ultrasonic-cleaners)";
const S_DISP = "Dispersion values: standard gemmological tables (B–G interval), as compiled in Geosciences LibreTexts, Gemology §7.16 “Dispersion”";
const SRC = {};

C.emerald = {
  en: {
    title: "Emerald: Colour, Oil Treatment and Care | SILAVU",
    desc: "Emerald is green beryl, 7.5–8 Mohs but often included and oiled. Its optics, treatments, synthetics, which jewellery suits it and how to clean it safely.",
    lede: "Emerald is the green to bluish green variety of the mineral beryl, coloured by chromium, vanadium or both. It is hard enough to resist scratches (7.5–8 on the Mohs scale) yet more fragile in wear than ruby or sapphire, because nearly every emerald has fractures and inclusions, and most are filled with oil or resin to make them less visible.",
    id: [
      "Beryl is a beryllium aluminium silicate; pure, it is colourless. Traces of chromium and vanadium produce emerald’s green, and a little iron pulls it towards blue or yellow. The trade calls a stone emerald when the green is strong enough; lighter, weaker greens are sold as green beryl, and the line between the two is not drawn identically by every laboratory.",
      "Emeralds grow with fluids, crystals and fractures trapped inside. Gemmologists call this interior the <em>jardin</em>, the garden, and GIA classes emerald among the stones that are almost always included. A clean emerald exists, but it is rare, and inclusions visible to the eye are expected even in fine stones."
    ],
    origins: "Colombia (Muzo, Coscuez, Chivor), Zambia, Brazil; also Afghanistan, Ethiopia, Madagascar, Pakistan, Russia and Zimbabwe. A laboratory can often state the origin; origin affects price, not durability.",
    colour: ["Value lies mostly in colour: a pure green to slightly bluish green of medium to medium-dark tone and strong saturation. Too dark and it turns blackish; too light and it reads as green beryl. Even colour across the stone matters more than a perfect interior."],
    colours: [["Vivid green", "Strong, pure green; the colour most associated with fine Colombian stones, though it occurs elsewhere.", "#0b8a4a"], ["Bluish green", "Cooler and often a little darker; typical of many Zambian stones, which tend to contain more iron.", "#0a7f68"], ["Green beryl", "Light or weakly saturated green. Beryl, but not traded as emerald.", "#7fb58e"]],
    optics: ["Emerald’s refractive index is modest (1.577–1.583), so it returns less brilliance than a diamond, and its dispersion (0.014) is too low to show visible fire: its beauty is the depth of its colour. It is dichroic, showing a bluish green and a yellowish green in different directions, which is why cutters orient the table across the crystal’s length.", "The step cut known as the emerald cut was developed for this stone: long parallel facets show the colour calmly, and the cut corners protect the most vulnerable points of a fractured crystal."],
    dur: ["At 7.5–8 emerald resists everyday scratching, but GIA rates its toughness only fair to good. The fractures that run through most stones can extend after a sharp knock or a sudden change of temperature, so an emerald should be protected from hard blows and from heat."],
    trtIntro: ["Treatment is the norm. Clarity enhancement fills surface-reaching fractures with a colourless substance whose refractive index is close to beryl’s, so the fractures show less. GIA notes estimates that 90 percent or more of emeralds are fracture-filled. Reports describe the degree, typically none, minor, moderate or significant."],
    trt: [["Oil (cedarwood or other oils)", "c", "The traditional treatment. Oil can dry out or be drawn out over the years, so fractures may become more visible; a specialist can clean and re-oil a stone."],
      ["Resins and polymers", "c", "More stable than oil but not permanent. Some resins can cloud or yellow with age and exposure to light or chemicals."],
      ["Dye (coloured oil)", "r", "Green-tinted fillers in low-grade material improve colour as well as clarity. It must be disclosed and is not acceptable in fine jewellery."],
      ["Heat", "r", "Emerald is not normally heated: heat can extend fractures."]],
    syn: "Synthetic emerald has been grown since the 1930s, by flux and hydrothermal methods. It is real beryl with the same chemistry and optics, and can look cleaner and more saturated than most natural stones. It must be described as synthetic or laboratory-grown.",
    sim: "Green glass, green-coloured quartz and doublets (a crown of quartz or beryl joined to a pavilion with a green layer between) have all imitated emerald. Tsavorite garnet, green tourmaline and chrome diopside are natural stones that can look similar.",
    tell: "Natural inclusions, filler and synthetic growth features are told apart with magnification and laboratory instruments, not by eye. For a significant emerald, ask for a report from an independent laboratory that states natural or synthetic, the degree of clarity enhancement and, if it matters to you, the origin.",
    wear: ["Earrings, pendants and brooches suit emerald perfectly. In a ring, choose a setting that guards the stone: a bezel or a solid surround, and the cut corners of the emerald cut rather than sharp points. Worn every day, an emerald ring asks for some attention; take it off for the gym, gardening and housework."],
    care: ["Clean with warm water, a mild soap and a soft brush, then rinse and dry. GIA advises against ultrasonic and steam cleaners: vibration can extend fractures and steam can draw the filler out. Avoid heat, solvents and hot water such as washing-up water."],
    anniv: "20th and 35th",
    lore: ["Emerald is the traditional birthstone for May and the gem of the 20th and 35th wedding anniversaries. Long associated with spring and renewal, it was mined in Egypt’s Eastern Desert in antiquity, and Colombian emeralds carried by Spanish traders reached the Mughal court, where some were carved with inscriptions."],
    faq: [["Why does almost every emerald have inclusions?", "Emerald forms in conditions that trap fluids and crystals and leave fractures as the crystal grows. Eye-visible inclusions are normal; what matters is that they do not threaten durability or dull the colour."],
      ["Can I wear an emerald engagement ring every day?", "Yes, with a protective setting and some care. Emerald is hard but not tough, so protect it from knocks and heat and have the setting checked regularly."],
      ["What does “minor oil” on a report mean?", "That the stone has been clarity-enhanced to a small degree: a little filler in a few fractures. Untreated emeralds are rarer and priced higher; significant enhancement lowers value."],
      ["Can I put an emerald in an ultrasonic cleaner?", "No. GIA recommends warm soapy water only: vibration can worsen fractures, and heat or steam can remove the filler."]],
    cta: "Emeralds differ enormously from one to the next, in colour, in treatment and in how they wear. A specialist can show you fine stones side by side, with their reports."
  },
  he: {
    title: "אמרלד: צבע, שימון ותחזוקה נכונה | SILAVU",
    desc: "אמרלד הוא בריל ירוק בקשיות 7.5–8, לרוב עם תכלילים ושמן. תכונות אופטיות, טיפולים, אבנים סינתטיות, איזה תכשיט מתאים לו ואיך מנקים אותו בבטחה.",
    lede: "אמרלד הוא הזן הירוק עד הירוק־כחלחל של המינרל בריל, שצבעו בא מכרום, מוונדיום או משניהם. הוא קשה מספיק כדי לעמוד בשריטות (7.5–8 בסולם מוס), אבל שביר יותר מרובי או מספיר בשימוש יומיומי: כמעט לכל אמרלד יש סדקים ותכלילים, ורוב האבנים ממולאות בשמן או בשרף כדי שיבלטו פחות.",
    id: [
      "בריל הוא סיליקט של בריליום ואלומיניום, ובמצבו הטהור הוא חסר צבע. עקבות של כרום ושל ונדיום יוצרים את הירוק של האמרלד, ומעט ברזל מטה אותו לכחול או לצהוב. אבן נקראת אמרלד כשהירוק חזק דיו; גוונים בהירים וחלשים יותר נמכרים כבריל ירוק, והגבול ביניהם אינו זהה בכל מעבדה.",
      "האמרלד גדל כשבתוכו כלואים נוזלים, גבישים זעירים וסדקים. גמולוגים מכנים את הפנים הזה <bdi lang=\"fr\">jardin</bdi>, גן, ו־<bdi>GIA</bdi> מסווג את האמרלד בין האבנים שכמעט תמיד יש בהן תכלילים. אמרלד נקי קיים, אך הוא נדיר, ותכלילים הנראים לעין צפויים גם באבנים משובחות."
    ],
    origins: "קולומביה (מוסו, קוסקואס, צ'יבור), זמביה, ברזיל; וגם אפגניסטן, אתיופיה, מדגסקר, פקיסטן, רוסיה וזימבבואה. מעבדה יכולה לעיתים קרובות לקבוע את המקור; המקור משפיע על המחיר, לא על העמידות.",
    colour: ["עיקר הערך הוא בצבע: ירוק טהור עד ירוק מעט כחלחל, בטון בינוני עד בינוני־כהה וברוויה חזקה. כהה מדי, והוא נוטה לשחור; בהיר מדי, והוא נקרא בריל ירוק. צבע אחיד לאורך האבן חשוב יותר מפנים מושלם."],
    colours: [["ירוק עז", "ירוק חזק וטהור; הצבע המזוהה עם אבני קולומביה משובחות, אף שהוא מופיע גם במקומות אחרים.", "#0b8a4a"], ["ירוק־כחלחל", "קריר יותר ולעיתים כהה מעט; אופייני לאבנים רבות מזמביה, שבהן לרוב יותר ברזל.", "#0a7f68"], ["בריל ירוק", "ירוק בהיר או חלש ברוויה. בריל, אך אינו נסחר כאמרלד.", "#7fb58e"]],
    optics: ["מקדם השבירה של האמרלד צנוע (<bdi>1.577–1.583</bdi>), ולכן הוא מחזיר פחות ברק מיהלום, והנפיצה שלו (<bdi>0.014</bdi>) נמוכה מכדי ליצור אש נראית: יופיו הוא עומק הצבע. הוא דיכרואי, ומראה ירוק־כחלחל וירוק־צהבהב בכיוונים שונים, ולכן מלטשים מכוונים את השולחן לרוחב הגביש.", "חיתוך המדרגות הקרוי חיתוך אמרלד פותח עבור האבן הזאת: פאות ארוכות ומקבילות מציגות את הצבע ברוגע, והפינות הקטומות מגינות על הנקודות הפגיעות ביותר בגביש סדוק."],
    dur: ["בקשיות 7.5–8 אמרלד עומד בשריטות יומיומיות, אבל <bdi>GIA</bdi> מדרג את עמידותו לשבר כבינונית עד טובה בלבד. הסדקים שעוברים ברוב האבנים עלולים להתרחב אחרי מכה חדה או שינוי טמפרטורה פתאומי, ולכן יש להגן עליו ממכות ומחום."],
    trtIntro: ["טיפול הוא הנורמה. שיפור ניקיון ממלא סדקים המגיעים לפני השטח בחומר שקוף שמקדם השבירה שלו קרוב לזה של הבריל, וכך הסדקים בולטים פחות. <bdi>GIA</bdi> מביא הערכות שלפיהן 90 אחוז או יותר מהאמרלדים ממולאים. תעודות מתארות את מידת הטיפול, בדרך כלל: ללא, מועט, בינוני או משמעותי."],
    trt: [["שמן (ארז או שמנים אחרים)", "c", "הטיפול המסורתי. השמן עלול להתייבש או לצאת עם השנים, והסדקים ייראו יותר; מומחה יכול לנקות את האבן ולשמן אותה מחדש."],
      ["שרפים ופולימרים", "c", "יציבים יותר משמן, אך לא קבועים. חלק מהשרפים עלולים להתעכר או להצהיב עם הגיל ובחשיפה לאור או לכימיקלים."],
      ["צביעה (שמן צבוע)", "r", "חומרי מילוי ירקרקים בחומר נחות משפרים גם את הצבע. חובה לגלות זאת, והדבר אינו מקובל בתכשיטים משובחים."],
      ["חימום", "r", "אמרלד אינו מחומם בדרך כלל: החום עלול להרחיב סדקים."]],
    syn: "אמרלד סינתטי מגודל מאז שנות ה־30 של המאה הקודמת, בשיטות פלוקס והידרותרמיות. זהו בריל של ממש, עם אותו הרכב ואותן תכונות אופטיות, ולעיתים הוא נקי ורווי יותר מרוב האבנים הטבעיות. חובה לתאר אותו כסינתטי או כמגודל במעבדה.",
    sim: "זכוכית ירוקה, קוורץ צבוע ירוק ואבנים מורכבות (כתר של קוורץ או בריל המחובר לתחתית, ושכבה ירוקה ביניהם) שימשו כולם לחיקוי אמרלד. גרנט צבורייט, טורמלין ירוק וכרום דיופסיד הן אבנים טבעיות שעשויות להיראות דומות.",
    tell: "את ההבדל בין תכלילים טבעיים, חומר מילוי וסימני גידול סינתטיים קובעים בהגדלה ובמכשירי מעבדה, לא בעין. לאמרלד משמעותי בקשו תעודה ממעבדה עצמאית שמציינת טבעי או סינתטי, את מידת שיפור הניקיון, ואם הדבר חשוב לכם, את המקור.",
    wear: ["עגילים, תליונים וסיכות מתאימים לאמרלד בצורה מושלמת. בטבעת בחרו שיבוץ ששומר על האבן: מסגרת סגורה או היקף מוצק, והפינות הקטומות של חיתוך האמרלד במקום קצוות חדים. טבעת אמרלד לשימוש יומיומי דורשת תשומת לב; הסירו אותה לפני אימון, גינון ועבודות בית."],
    care: ["נקו במים פושרים, בסבון עדין ובמברשת רכה, ואז שטפו וייבשו. <bdi>GIA</bdi> ממליץ לא להשתמש במנקים אולטרסוניים ובקיטור: הרטט עלול להרחיב סדקים והקיטור עלול להוציא את חומר המילוי. הימנעו מחום, מממסים וממים חמים, כמו מי שטיפת כלים."],
    anniv: "20 ו־35",
    lore: ["אמרלד הוא אבן החודש המסורתית של מאי, ואבן יום הנישואים ה־20 וה־35. מזה דורות הוא מזוהה עם האביב ועם התחדשות. בעת העתיקה כרו אותו במדבר המזרחי של מצרים, ואמרלדים מקולומביה, שהגיעו עם סוחרים ספרדים, נמצאו בחצר המוגולית, ועל חלקם נחרטו כתובות."],
    faq: [["למה כמעט בכל אמרלד יש תכלילים?", "האמרלד נוצר בתנאים שכולאים נוזלים וגבישים ומשאירים סדקים בזמן הגדילה. תכלילים הנראים לעין הם דבר רגיל; החשוב הוא שלא יסכנו את העמידות ולא יעמעמו את הצבע."],
      ["אפשר לענוד טבעת אירוסין עם אמרלד כל יום?", "כן, בשיבוץ מגן ובזהירות. אמרלד קשה אך אינו עמיד במיוחד לשבר, ולכן כדאי להגן עליו ממכות ומחום ולבדוק את השיבוץ מעת לעת."],
      ["מה פירוש ״שמן מועט״ בתעודה?", "שהאבן עברה שיפור ניקיון במידה קטנה: מעט חומר מילוי בכמה סדקים. אמרלדים ללא טיפול נדירים ויקרים יותר; טיפול משמעותי מוריד את הערך."],
      ["אפשר לנקות אמרלד במכשיר אולטרסוני?", "לא. <bdi>GIA</bdi> ממליץ על מים פושרים וסבון בלבד: הרטט עלול להחמיר סדקים, וחום או קיטור עלולים להוציא את חומר המילוי."]],
    cta: "אמרלדים שונים מאוד זה מזה, בצבע, בטיפול ובאופן שבו הם מחזיקים מעמד. מומחה יכול להראות לכם אבנים משובחות זו לצד זו, עם התעודות שלהן."
  }
};
SRC.emerald = [G("emerald", "Emerald"), GC("emerald", "Emerald"), S_TRT, S_US, S_DISP];

C.ruby = {
  en: {
    title: "Ruby: Colour, Treatments, Durability and Care | SILAVU",
    desc: "Ruby is red corundum, 9 on the Mohs scale with excellent toughness. Its colour, heat and glass-filling treatments, synthetics, and how to clean it safely.",
    lede: "Ruby is the red variety of corundum, aluminium oxide coloured by chromium. At 9 on the Mohs scale, with excellent toughness and no cleavage, it is one of the most durable gems for jewellery worn every day. Most rubies on the market are heated; some are filled with lead glass, and that changes how they must be cared for.",
    id: [
      "Corundum in every colour except red is called sapphire. The chromium that makes ruby red also makes it fluoresce red under ultraviolet light, which can add a glow in daylight; iron, common in some deposits, dampens that fluorescence and darkens the tone.",
      "Where red ends and pink begins is a matter of convention: some markets and laboratories call lighter stones pink sapphire, others ruby. The name matters for price, so a report from an independent laboratory is worth having for any important stone."
    ],
    origins: "Myanmar (Mogok), Mozambique (Montepuez), Thailand and Cambodia, Madagascar, Sri Lanka, Tanzania, Afghanistan, Vietnam and Greenland.",
    colour: ["The most valued rubies are a pure red to slightly purplish red of strong saturation and medium to medium-dark tone. Too orange or too purple lowers value; so does a dark, inky tone. The trade term “pigeon’s blood” describes a vivid, slightly bluish red; laboratories that use it define it differently, so treat it as a description rather than a grade."],
    colours: [["Red", "Strong, pure red: the core of the ruby range.", "#b0102c"], ["Purplish red", "Cooler red, often from Myanmar and Mozambique.", "#a10f44"], ["Orangy red", "Warmer, often darker red from iron-rich deposits.", "#a8261c"]],
    optics: ["Ruby’s refractive index (1.762–1.770) gives it a lively brilliance; its dispersion (0.018) is low, so fire is subtle. Strong dichroism shows purplish red and orangy red in different directions, and a cutter orients the table to show the better red face-up."],
    dur: ["Ruby is 9 on the Mohs scale, second only to diamond among popular gems, and GIA rates its toughness excellent, with no cleavage. It resists heat, light and common chemicals. Heavily fractured or glass-filled stones are the exception: they are far more fragile."],
    trtIntro: ["Treatment is usual, and disclosure is what matters. An untreated ruby of fine colour is rare and priced accordingly; a laboratory report states which treatment, if any, a stone has had."],
    trt: [["Heat", "c", "Removes purplish tones and dissolves fine rutile silk, giving a purer, clearer red. Stable and widely accepted."],
      ["Heat with flux (healed fractures)", "c", "Heating with a flux can heal fractures with a glassy residue. Usually stable in normal wear; reports describe the amount of residue."],
      ["Lead-glass filling", "o", "Heavily fractured material filled with high-lead glass to look transparent. Such stones are fragile: lemon juice, jewellers’ pickles and heat can damage them. Some laboratories describe them as composite rather than ruby."],
      ["Beryllium (lattice) diffusion", "r", "A high-temperature diffusion that alters colour. GIA notes no special care is needed, but it must be disclosed."],
      ["Dye and oil", "r", "Used on low-grade, fractured material. Not stable; such stones should only be wiped with a damp cloth."]],
    syn: "Synthetic ruby has been made commercially since the early 1900s by flame fusion (the Verneuil process), and later by flux and hydrothermal growth. It is real corundum with the same hardness and optics, sold at a fraction of the price of natural ruby.",
    sim: "Red spinel is the classic look-alike: several famous historic “rubies”, among them the Black Prince’s Ruby in the British Imperial State Crown, are spinel. Garnet, red glass and garnet-and-glass doublets have also been used.",
    tell: "Separating natural from synthetic ruby, and identifying treatments such as glass filling, needs magnification and laboratory spectroscopy. For any important ruby, a report from an independent laboratory is the sensible standard.",
    wear: ["Ruby suits any jewellery, including engagement and eternity rings worn daily. The one exception is glass-filled ruby, which belongs in pieces that see little wear and must be kept away from heat and acids."],
    care: ["GIA: warm soapy water is always safe. Ultrasonic and steam cleaners are usually safe for untreated, heated and diffusion-treated rubies. Glass-filled, cavity-filled or dyed stones should only be cleaned with a damp cloth. Even untreated corundum can be etched by boric acid, used by some jewellers."],
    anniv: "15th and 40th",
    lore: ["Ruby is July’s birthstone and the gem of the 15th and 40th anniversaries. In Sanskrit it was called <em>ratnaraj</em>, king of precious stones, and across many cultures its colour has stood for life, passion and protection."],
    faq: [["Is a heated ruby a lesser ruby?", "Heat treatment is widely accepted and permanent; most fine rubies have been heated. An untreated ruby of the same quality is rarer and priced higher, but a heated ruby is a natural ruby."],
      ["What is a glass-filled ruby?", "Fractured, often low-grade corundum whose fractures are filled with high-lead glass. It looks clearer but is fragile and should be priced far below a ruby. Ask for disclosure in writing."],
      ["What is the difference between ruby and pink sapphire?", "Only saturation and tone: both are corundum coloured by chromium. Where pink becomes red is decided by convention, and laboratories do not all draw the line in the same place."],
      ["Is ruby suitable for an engagement ring?", "Yes. At 9 on the Mohs scale with excellent toughness, ruby is one of the best coloured stones for daily wear."]],
    cta: "A fine ruby is best judged in person, in daylight and under warm light, next to stones of other reds. A specialist can arrange it."
  },
  he: {
    title: "רובי: צבע, טיפולים, עמידות ותחזוקה | SILAVU",
    desc: "רובי הוא קורונדום אדום בקשיות 9 ובעמידות מצוינת לשבר. הצבע, טיפולי חימום ומילוי זכוכית, אבנים סינתטיות, ואיך לנקות אותו בבטחה.",
    lede: "רובי הוא הזן האדום של הקורונדום, תחמוצת אלומיניום שצבעה בא מכרום. בקשיות 9 בסולם מוס, בעמידות מצוינת לשבר וללא ביקוע, הוא מהאבנים העמידות ביותר לתכשיט יומיומי. רוב הרובי בשוק עבר חימום; חלקו ממולא בזכוכית עופרת, וזה משנה את האופן שבו יש לטפל בו.",
    id: [
      "קורונדום בכל צבע מלבד אדום נקרא ספיר. הכרום שצובע את הרובי באדום גורם לו גם לפלואורסצנציה אדומה באור אולטרה־סגול, שעשויה להוסיף לו זוהר באור יום; ברזל, הנפוץ במרבצים מסוימים, מחליש את הפלואורסצנציה ומכהה את הטון.",
      "היכן נגמר האדום ומתחיל הוורוד הוא עניין של מוסכמה: שווקים ומעבדות מסוימים מכנים אבנים בהירות ספיר ורוד, ואחרים רובי. לשם יש משמעות במחיר, ולכן תעודה ממעבדה עצמאית שווה את ההשקעה בכל אבן חשובה."
    ],
    origins: "מיאנמר (מוגוק), מוזמביק (מונטפואז), תאילנד וקמבודיה, מדגסקר, סרי לנקה, טנזניה, אפגניסטן, וייטנאם וגרינלנד.",
    colour: ["הרובי המוערך ביותר הוא אדום טהור עד אדום מעט סגלגל, ברוויה חזקה ובטון בינוני עד בינוני־כהה. נטייה חזקה לכתום או לסגול מורידה מהערך, וכך גם טון כהה ודיו. הכינוי המסחרי ״דם יונה״ מתאר אדום עז ומעט כחלחל; המעבדות שמשתמשות בו מגדירות אותו אחרת זו מזו, ולכן כדאי להתייחס אליו כתיאור ולא כדירוג."],
    colours: [["אדום", "אדום חזק וטהור: לב טווח הרובי.", "#b0102c"], ["אדום־סגלגל", "אדום קריר יותר, לרוב ממיאנמר וממוזמביק.", "#a10f44"], ["אדום־כתמתם", "אדום חם, לרוב כהה יותר, ממרבצים עשירים בברזל.", "#a8261c"]],
    optics: ["מקדם השבירה של הרובי (<bdi>1.762–1.770</bdi>) מעניק לו ברק חי; הנפיצה שלו (<bdi>0.018</bdi>) נמוכה, ולכן האש עדינה. דיכרואיזם חזק מראה אדום־סגלגל ואדום־כתמתם בכיוונים שונים, והמלטש מכוון את השולחן כך שהאדום הטוב יותר ייראה מלמעלה."],
    dur: ["רובי הוא 9 בסולם מוס, שני רק ליהלום בין האבנים הנפוצות, ו־<bdi>GIA</bdi> מדרג את עמידותו לשבר כמצוינת, ללא ביקוע. הוא עמיד לחום, לאור ולכימיקלים נפוצים. אבנים סדוקות מאוד או ממולאות בזכוכית הן היוצא מן הכלל: הן שבירות בהרבה."],
    trtIntro: ["טיפול הוא דבר רגיל, ומה שחשוב הוא הגילוי. רובי ללא טיפול בצבע משובח נדיר ומתומחר בהתאם; תעודת מעבדה מציינת איזה טיפול, אם בכלל, עברה האבן."],
    trt: [["חימום", "c", "מסיר גוונים סגלגלים וממיס מחטי רוטיל דקות, ונותן אדום טהור ונקי יותר. יציב ומקובל מאוד."],
      ["חימום עם פלוקס (סדקים מאוחים)", "c", "חימום עם חומר פלוקס יכול לאחות סדקים בשארית זגוגית. לרוב יציב בשימוש רגיל; התעודות מתארות את כמות השארית."],
      ["מילוי זכוכית עופרת", "o", "חומר סדוק מאוד שמולא בזכוכית עתירת עופרת כדי להיראות שקוף. אבנים כאלה שבירות: מיץ לימון, חומרי ניקוי של צורפים וחום עלולים לפגוע בהן. יש מעבדות שמתארות אותן כחומר מורכב ולא כרובי."],
      ["דיפוזיה של בריליום (בסריג)", "r", "דיפוזיה בטמפרטורה גבוהה שמשנה את הצבע. לפי <bdi>GIA</bdi> אין צורך בטיפול מיוחד, אך חובה לגלות זאת."],
      ["צביעה ושמן", "r", "בחומר סדוק ונחות. לא יציב; אבנים כאלה יש לנגב במטלית לחה בלבד."]],
    syn: "רובי סינתטי מיוצר באופן מסחרי מתחילת המאה ה־20 בהתכה בלהבה (שיטת ורנוי), ובהמשך גם בגידול פלוקס ובגידול הידרותרמי. זהו קורונדום של ממש, באותה קשיות ובאותן תכונות אופטיות, ומחירו שבריר ממחיר רובי טבעי.",
    sim: "ספינל אדום הוא האבן הדומה הקלאסית: כמה מה״רובי״ ההיסטוריים המפורסמים, ובהם ״הרובי של הנסיך השחור״ שבכתר המדינה הבריטי, הם ספינל. גם גרנט, זכוכית אדומה ואבנים מורכבות מגרנט וזכוכית שימשו לחיקוי.",
    tell: "הבחנה בין רובי טבעי לסינתטי וזיהוי טיפולים כמו מילוי זכוכית דורשים הגדלה וספקטרוסקופיה במעבדה. לכל רובי חשוב, תעודה ממעבדה עצמאית היא הסטנדרט הסביר.",
    wear: ["רובי מתאים לכל תכשיט, כולל טבעות אירוסין וטבעות איטרניטי לשימוש יומיומי. היוצא מן הכלל הוא רובי ממולא זכוכית, שמקומו בתכשיטים שנענדים מעט, הרחק מחום ומחומצות."],
    care: ["לפי <bdi>GIA</bdi>: מים פושרים וסבון תמיד בטוחים. מנקים אולטרסוניים וקיטור בטוחים לרוב לרובי ללא טיפול, מחומם או מטופל בדיפוזיה. אבנים ממולאות זכוכית, ממולאות בחללים או צבועות יש לנקות במטלית לחה בלבד. גם קורונדום ללא טיפול עלול להיפגע מחומצה בורית, שבה משתמשים חלק מהצורפים."],
    anniv: "15 ו־40",
    lore: ["רובי הוא אבן החודש של יולי ואבן יום הנישואים ה־15 וה־40. בסנסקריט כונה <bdi lang=\"sa\">ratnaraj</bdi>, מלך האבנים היקרות, ובתרבויות רבות צבעו סימל חיים, תשוקה והגנה."],
    faq: [["רובי מחומם הוא רובי פחות טוב?", "חימום הוא טיפול מקובל וקבוע, ורוב הרובי המשובח עבר חימום. רובי ללא טיפול באותה איכות נדיר ויקר יותר, אבל רובי מחומם הוא רובי טבעי."],
      ["מהו רובי ממולא זכוכית?", "קורונדום סדוק, לרוב באיכות נמוכה, שסדקיו מולאו בזכוכית עתירת עופרת. הוא נראה נקי יותר אך שביר, ומחירו צריך להיות נמוך בהרבה מזה של רובי. בקשו גילוי בכתב."],
      ["מה ההבדל בין רובי לספיר ורוד?", "רק הרוויה והטון: שניהם קורונדום שצבעו בא מכרום. היכן הוורוד הופך לאדום נקבע במוסכמה, והמעבדות אינן מותחות את הקו באותו מקום."],
      ["רובי מתאים לטבעת אירוסין?", "כן. בקשיות 9 ובעמידות מצוינת לשבר, רובי הוא מהאבנים הצבעוניות הטובות ביותר לשימוש יומיומי."]],
    cta: "רובי משובח נשפט הכי טוב בעין, באור יום ובאור חם, לצד אבנים בגוונים אחרים של אדום. מומחה יכול לארגן זאת."
  }
};
SRC.ruby = [G("ruby", "Ruby"), GC("ruby", "Ruby"), S_TRT, S_US, S_DISP];

C.sapphire = {
  en: {
    title: "Sapphire: Colours, Treatments and Care Guide | SILAVU",
    desc: "Sapphire is corundum in every colour but red: blue, pink, yellow, padparadscha. Hardness 9, its treatments, synthetics, best jewellery and safe cleaning.",
    lede: "Sapphire is corundum, aluminium oxide, in any colour except red. Blue, from traces of iron and titanium, is the classic, but sapphire also comes pink, yellow, orange, purple, green and in the rare pinkish orange called padparadscha. Like ruby it is 9 on the Mohs scale with excellent toughness, which makes it ideal for rings worn every day.",
    id: [
      "Corundum is pure aluminium oxide; trace elements make its colours. Iron and titanium together give blue; chromium gives pink (and, in strength, ruby); iron alone gives yellow. Fine needles of rutile, called silk, can soften the look of a stone or, cut as a cabochon, form a six-rayed star.",
      "Sapphires other than blue are often called fancy sapphires. Some show a colour change between daylight and incandescent light; others are parti-coloured, with two colours in one stone."
    ],
    origins: "Sri Lanka, Madagascar, Myanmar, Kashmir (historic, mined chiefly in the 1880s), Australia, Thailand and Cambodia, Montana (USA), Tanzania and Nigeria.",
    colour: ["In blue, the most valued stones are a strong, velvety blue to violetish blue of medium to medium-dark tone. Too dark and the stone looks inky; too light and it looks pale. In fancy colours the same rule holds: saturation first, then a tone that keeps the stone lively."],
    colours: [["Blue", "The classic, from cornflower to deep royal blue.", "#1f3fa6"], ["Pink", "Chromium-coloured, between light pink and the edge of ruby.", "#d6407c"], ["Padparadscha", "A delicate mixture of pink and orange, named from the Sinhalese for lotus blossom; definitions vary between laboratories.", "#e5876c"], ["Yellow", "From pale lemon to rich golden yellow.", "#e2b42a"]],
    optics: ["Sapphire shares ruby’s refractive index (1.762–1.770), birefringence (0.008–0.010) and dispersion (0.018). Blue sapphire is noticeably dichroic: violetish blue in one direction and greenish blue in another, so a well-cut stone shows its best blue through the table."],
    dur: ["At 9 on the Mohs scale with excellent toughness and no cleavage, sapphire resists scratches, knocks and the rigours of daily wear better than almost any coloured stone. It is stable to heat, light and common chemicals; boric acid can etch even untreated corundum."],
    trtIntro: ["Most sapphires are heated, and that is accepted. Other treatments affect value and care, and must be disclosed."],
    trt: [["Heat", "c", "Intensifies or even creates blue, lightens dark stones and dissolves silk. Permanent and widely accepted."],
      ["Beryllium (lattice) diffusion", "o", "Produces strong orange, yellow and padparadscha-like colours. Colour can penetrate deeply or only partly, so re-cutting may lighten a stone."],
      ["Titanium surface diffusion", "r", "A shallow blue layer on pale stones. Chipping or re-polishing can remove the colour."],
      ["Glass filling", "r", "Fills surface-reaching fractures with high-lead glass. Damaged by mild acids such as lemon juice."],
      ["Irradiation", "r", "Can produce yellow to orange colours that GIA notes are not stable and fade in light."]],
    syn: "Synthetic sapphire is grown by flame fusion, Czochralski pulling, flux and hydrothermal methods. It is real corundum, with the same hardness and optics, and is widely used for watch crystals as well as jewellery.",
    sim: "Synthetic spinel, blue glass and doublets have imitated blue sapphire. Natural stones that can look similar include tanzanite, iolite, kyanite and blue spinel.",
    tell: "Telling natural from synthetic, and heated from unheated, requires magnification and laboratory instruments. For an important sapphire, ask for a report that states treatment and, if you care about it, origin.",
    wear: ["Sapphire suits every kind of jewellery, including engagement and eternity rings worn daily. Star sapphires and diffusion-treated stones also wear well but need gentler cleaning."],
    care: ["GIA: warm soapy water is always safe. Ultrasonic and steam cleaners are usually safe for untreated, heated and diffusion-treated sapphires, but GIA advises against ultrasonic cleaning for star sapphires. Glass-filled, cavity-filled or dyed stones should only be cleaned with a damp cloth."],
    anniv: "5th and 45th",
    lore: ["Sapphire is September’s birthstone and the gem of the 5th and 45th anniversaries. In medieval Europe blue sapphire was associated with the heavens and worn by clergy; it has long stood for faithfulness and wisdom."],
    faq: [["Is sapphire only blue?", "No. Sapphire is every colour of corundum except red: pink, yellow, orange, purple, green, colourless, colour-change and padparadscha are all sapphire."],
      ["What is padparadscha?", "A pinkish orange to orangy pink sapphire, prized for its soft mixture of colours. Laboratories define the colour range slightly differently, and beryllium-treated stones must be disclosed."],
      ["Is a sapphire a good alternative to a diamond in an engagement ring?", "Yes. It is the hardest gem after diamond in common use, with excellent toughness, so it wears very well every day."],
      ["Are heated sapphires natural?", "Yes. Heating is a common, permanent treatment applied to natural sapphire. Unheated stones of equal quality are rarer and priced higher."]],
    cta: "Blue sapphires range from soft cornflower to deep royal blue, and photographs rarely show the difference faithfully. Seeing them side by side, in daylight and warm light, settles it."
  },
  he: {
    title: "ספיר: צבעים, טיפולים ומדריך תחזוקה | SILAVU",
    desc: "ספיר הוא קורונדום בכל צבע מלבד אדום: כחול, ורוד, צהוב, פדפרדשה. קשיות 9, טיפולים, אבנים סינתטיות, תכשיטים מתאימים וניקוי בטוח.",
    lede: "ספיר הוא קורונדום, תחמוצת אלומיניום, בכל צבע מלבד אדום. הכחול, מעקבות של ברזל וטיטניום, הוא הקלאסי, אבל ספיר מופיע גם בוורוד, בצהוב, בכתום, בסגול, בירוק ובגוון הנדיר ורוד־כתום שנקרא פדפרדשה. כמו רובי, הוא 9 בסולם מוס ובעל עמידות מצוינת לשבר, ולכן מושלם לטבעות שנענדות כל יום.",
    id: [
      "קורונדום הוא תחמוצת אלומיניום טהורה; יסודות קורט יוצרים את צבעיו. ברזל וטיטניום יחד נותנים כחול; כרום נותן ורוד (ובעוצמה, רובי); ברזל לבדו נותן צהוב. מחטים דקות של רוטיל, הנקראות משי, יכולות לרכך את מראה האבן, ובחיתוך קבושון ליצור כוכב בן שש קרניים.",
      "ספירים שאינם כחולים נקראים לעיתים קרובות ספירים פנטזיה. יש כאלה שמחליפים צבע בין אור יום לאור נורת להט, ויש בעלי שני צבעים באבן אחת."
    ],
    origins: "סרי לנקה, מדגסקר, מיאנמר, קשמיר (היסטורי, נכרה בעיקר בשנות ה־80 של המאה ה־19), אוסטרליה, תאילנד וקמבודיה, מונטנה (ארה״ב), טנזניה וניגריה.",
    colour: ["בכחול, האבנים המוערכות ביותר הן כחול חזק וקטיפתי עד כחול־סגלגל, בטון בינוני עד בינוני־כהה. כהה מדי, והאבן נראית כמו דיו; בהירה מדי, והיא נראית חיוורת. בצבעי פנטזיה הכלל דומה: קודם רוויה, ואחר כך טון ששומר על חיות האבן."],
    colours: [["כחול", "הקלאסי, מכחול דגניה ועד כחול מלכותי עמוק.", "#1f3fa6"], ["ורוד", "צבעו מכרום, בין ורוד בהיר לגבול הרובי.", "#d6407c"], ["פדפרדשה", "שילוב עדין של ורוד וכתום, ששמו מסינהלית, פרח הלוטוס; ההגדרות שונות בין מעבדות.", "#e5876c"], ["צהוב", "מלימון חיוור ועד צהוב זהוב עשיר.", "#e2b42a"]],
    optics: ["לספיר אותו מקדם שבירה כמו לרובי (<bdi>1.762–1.770</bdi>), אותה שבירה כפולה (<bdi>0.008–0.010</bdi>) ואותה נפיצה (<bdi>0.018</bdi>). ספיר כחול דיכרואי באופן ניכר: כחול־סגלגל בכיוון אחד וכחול־ירקרק בכיוון אחר, ולכן אבן מלוטשת היטב מציגה את הכחול הטוב ביותר דרך השולחן."],
    dur: ["בקשיות 9, בעמידות מצוינת לשבר וללא ביקוע, ספיר עומד בשריטות, במכות ובשחיקה יומיומית טוב יותר כמעט מכל אבן צבעונית. הוא יציב לחום, לאור ולכימיקלים נפוצים; חומצה בורית עלולה לפגוע אפילו בקורונדום ללא טיפול."],
    trtIntro: ["רוב הספירים מחוממים, וזה מקובל. טיפולים אחרים משפיעים על הערך ועל התחזוקה, וחובה לגלות אותם."],
    trt: [["חימום", "c", "מעמיק או אף יוצר כחול, מבהיר אבנים כהות וממיס משי. קבוע ומקובל מאוד."],
      ["דיפוזיה של בריליום (בסריג)", "o", "יוצרת כתום, צהוב וגוונים דמויי פדפרדשה. הצבע עשוי לחדור עמוק או רק בחלקו, ולכן ליטוש מחדש עלול להבהיר את האבן."],
      ["דיפוזיה שטחית של טיטניום", "r", "שכבה כחולה רדודה על אבנים חיוורות. שבב או ליטוש מחדש עלולים להסיר את הצבע."],
      ["מילוי זכוכית", "r", "ממלא סדקים פתוחים בזכוכית עתירת עופרת. ניזוק מחומצות עדינות כמו מיץ לימון."],
      ["הקרנה", "r", "עשויה ליצור צהוב עד כתום, ש־<bdi>GIA</bdi> מציין שאינו יציב ודוהה באור."]],
    syn: "ספיר סינתטי מגודל בהתכה בלהבה, במשיכת צ'וכרלסקי, בפלוקס ובשיטות הידרותרמיות. זהו קורונדום של ממש, באותה קשיות ובאותן תכונות אופטיות, ומשמש גם לזכוכיות שעונים ולא רק לתכשיטים.",
    sim: "ספינל סינתטי, זכוכית כחולה ואבנים מורכבות שימשו לחיקוי ספיר כחול. בין האבנים הטבעיות שעשויות להיראות דומות: טנזנייט, איוליט, קיאניט וספינל כחול.",
    tell: "ההבחנה בין טבעי לסינתטי ובין מחומם ללא מחומם דורשת הגדלה ומכשירי מעבדה. לספיר חשוב בקשו תעודה שמציינת טיפול, ואם הדבר חשוב לכם, גם מקור.",
    wear: ["ספיר מתאים לכל סוג של תכשיט, כולל טבעות אירוסין וטבעות איטרניטי לשימוש יומיומי. ספירי כוכב ואבנים שעברו דיפוזיה עמידים גם הם, אך זקוקים לניקוי עדין יותר."],
    care: ["לפי <bdi>GIA</bdi>: מים פושרים וסבון תמיד בטוחים. מנקים אולטרסוניים וקיטור בטוחים לרוב לספיר ללא טיפול, מחומם או מטופל בדיפוזיה, אך <bdi>GIA</bdi> ממליץ שלא לנקות ספירי כוכב במכשיר אולטרסוני. אבנים ממולאות זכוכית, ממולאות בחללים או צבועות יש לנקות במטלית לחה בלבד."],
    anniv: "5 ו־45",
    lore: ["ספיר הוא אבן החודש של ספטמבר ואבן יום הנישואים ה־5 וה־45. באירופה של ימי הביניים נקשר הספיר הכחול לשמיים ונענד בידי אנשי כמורה; מזה דורות הוא מסמל נאמנות וחוכמה."],
    faq: [["ספיר הוא רק כחול?", "לא. ספיר הוא כל צבע של קורונדום מלבד אדום: ורוד, צהוב, כתום, סגול, ירוק, חסר צבע, מחליף צבע ופדפרדשה הם כולם ספיר."],
      ["מהו פדפרדשה?", "ספיר ורוד־כתום עד כתום־ורדרד, המוערך בזכות השילוב הרך של הצבעים. המעבדות מגדירות את טווח הצבע מעט אחרת, וחובה לגלות טיפול בבריליום."],
      ["ספיר הוא חלופה טובה ליהלום בטבעת אירוסין?", "כן. זו האבן הקשה ביותר אחרי היהלום בין האבנים הנפוצות, עם עמידות מצוינת לשבר, ולכן היא עומדת היטב בשימוש יומיומי."],
      ["ספירים מחוממים הם טבעיים?", "כן. חימום הוא טיפול נפוץ וקבוע בספיר טבעי. אבנים ללא חימום באותה איכות נדירות ויקרות יותר."]],
    cta: "ספירים כחולים נעים מכחול דגניה רך ועד כחול מלכותי עמוק, ותמונות כמעט אינן מראות את ההבדל נאמנה. צפייה זו לצד זו, באור יום ובאור חם, מכריעה."
  }
};
SRC.sapphire = [G("sapphire", "Sapphire"), GC("sapphire", "Sapphire"), S_TRT, S_US, S_DISP];

/* ── the library page ── */
SRC.lib = ["GIA Gem Encyclopedia (gia.edu/gem-encyclopedia): the stone pages for emerald, ruby, sapphire, aquamarine, amethyst, morganite, tourmaline, tanzanite, garnet, opal, alexandrite, spinel, peridot, topaz and pearl",
  "GIA care and cleaning guides for each stone (gia.edu/<stone>-care-cleaning)", S_TRT, S_US, S_DISP,
  "GIA, “Colored Stone Grading” and clarity types for coloured gemstones (gia.edu)"];
const LIB = {
  en: {
    title: "The Gemstone Library: 15 Coloured Gems Explained | SILAVU",
    desc: "Emerald, ruby, sapphire and twelve more coloured gems: a live spectrum and ray-traced viewer, hardness, optics, treatments and safe cleaning for each stone.",
    h1: "The Gemstone Library",
    lede: "Fifteen coloured stones, each with its own page: what it is, where it comes from, how it is treated, how it wears and how to clean it. Begin with colour. Travel along the spectrum below and the stone at the centre changes with the light.",
    stageAria: "The spectrum of gemstone colours and the centrepiece viewer",
    ribbonHint: "Drag or tap along the spectrum, or use the arrow keys. Each mark is a stone at its typical colour. Drag the stone itself to turn it.",
    indexH: "The fifteen stones",
    indexLede: "In the order of the spectrum’s great families: the beryls, the corundums, then the stones that make their own rules. Hardness on the Mohs scale, and the kind of jewellery each suits best.",
    judgeH: "How a coloured stone is judged",
    judge: ["Colour comes first. Gemmologists describe it in three parts: <strong>hue</strong> (red, green, blue), <strong>tone</strong> (how light or dark) and <strong>saturation</strong> (how strong). In almost every stone the most valued colour is a pure, strongly saturated hue of medium to medium-dark tone; too dark and the stone looks black in dim light, too light and it looks washed out.",
      "Clarity is judged against what is normal for the species. GIA groups coloured stones into three clarity types: those usually found eye-clean (aquamarine, topaz, morganite), those usually showing some inclusions (ruby, sapphire, garnet), and those almost always included (emerald, rubellite tourmaline). An inclusion that would be a flaw in an aquamarine is expected in an emerald.",
      "Cut is about colour and light rather than fixed proportions: a good cutter avoids a <em>window</em> (a washed-out centre where light passes straight through) and heavy <em>extinction</em> (dark areas), and orients pleochroic stones to show their best colour face-up. Then size: the same quality is rarer, and disproportionately more valuable, in larger stones.",
      "Finally, treatment and, increasingly, origin. Most coloured stones are treated in some way, and that is acceptable when it is disclosed. For any important stone, a report from an independent laboratory is the reference."],
    terms: [["Refractive index", "How strongly a stone bends light. Higher means more brilliance: quartz 1.54, corundum 1.76, diamond 2.42."], ["Dispersion", "How much a stone splits white light into colours, seen as fire. Most coloured stones are low (0.013–0.020); demantoid garnet is high (0.057), above diamond (0.044)."], ["Pleochroism", "Different colours in different directions through a doubly refractive crystal. Strong in tanzanite, tourmaline and alexandrite."], ["Hardness and toughness", "Hardness (Mohs) is resistance to scratching; toughness is resistance to chipping and breaking. Topaz is hard (8) but cleaves easily; jade is softer but very tough."]],
    cmpH: "Hardness is not toughness",
    cmp: ["The table sets the fifteen stones side by side, with diamond for reference. Read hardness and toughness together: a stone can resist scratches and still chip from a knock. Ultrasonic and steam advice is GIA’s, and assumes an untreated, unfractured stone where it says “usually safe”."],
    cmpCap: "Hardness, toughness, optics and cleaning, per GIA",
    linksAria: "Related chapters",
    diaT: "Diamonds", diaD: "The 4Cs, shapes, certificates and the diamond finder.",
    careT: "Jewellery care", careD: "Cleaning every stone and metal safely, and when to see a jeweller.",
    faq: [["Which coloured gemstones are best for an engagement ring worn every day?", "Ruby, sapphire, alexandrite and spinel combine high hardness (8 to 9) with good to excellent toughness. Emerald, aquamarine, morganite and tourmaline can be worn daily with a protective setting and some care; opal, pearl and tanzanite are better kept for occasional wear."],
      ["Are most coloured gemstones treated?", "Many are. Heating is routine for sapphire, ruby, tanzanite and aquamarine; most emeralds are filled with oil or resin; blue topaz is irradiated. Some stones, such as spinel, garnet, alexandrite and peridot, are usually untreated. What matters is that treatment is disclosed."],
      ["What is the difference between a synthetic and an imitation gemstone?", "A synthetic (lab-grown) stone has the same chemistry, crystal structure and properties as the natural gem. An imitation only looks like it: glass imitating emerald, or synthetic spinel imitating sapphire."],
      ["Why does the stone in the viewer look different in incandescent light?", "Warm light contains more red and less blue. Every stone shifts a little; alexandrite changes from bluish green to purplish red because its absorption leaves two windows, in red and in blue-green, and the light decides which one wins."],
      ["Are birthstones a scientific classification?", "No. Birthstone lists are a tradition; the modern list in the United States was set by jewellers’ associations in 1912 and revised since. They are a lovely reason to choose a stone, but say nothing about its properties."]],
    cta: "Coloured stones are best chosen in person: the same name covers an enormous range of colour, and the right one is a matter of the eye."
  },
  he: {
    title: "ספריית אבני החן: 15 אבנים צבעוניות במבט מקרוב | SILAVU",
    desc: "אמרלד, רובי, ספיר ועוד שתים־עשרה אבני חן: ספקטרום צבעים חי, הדמיה בזמן אמת, קשיות, תכונות אופטיות, טיפולים וניקוי בטוח לכל אבן.",
    h1: "ספריית אבני החן",
    lede: "חמש־עשרה אבנים צבעוניות, לכל אחת דף משלה: מה היא, מאין היא מגיעה, אילו טיפולים היא עוברת, איך היא מחזיקה מעמד ואיך מנקים אותה. התחילו בצבע: עברו לאורך הספקטרום שלמטה, והאבן שבמרכז תשתנה עם האור.",
    stageAria: "ספקטרום צבעי אבני החן וההדמיה המרכזית",
    ribbonHint: "גררו או הקישו לאורך הספקטרום, או השתמשו במקשי החצים. כל סימן הוא אבן בצבעה האופייני. גררו את האבן עצמה כדי לסובב אותה.",
    indexH: "חמש־עשרה האבנים",
    indexLede: "לפי המשפחות הגדולות: הברילים, הקורונדומים, ואחריהם האבנים שקובעות לעצמן כללים משלהן. קשיות בסולם מוס, וסוג התכשיט שכל אחת מתאימה לו.",
    judgeH: "איך שופטים אבן צבעונית",
    judge: ["הצבע קודם לכול. גמולוגים מתארים אותו בשלושה חלקים: <strong>גוון</strong> (אדום, ירוק, כחול), <strong>טון</strong> (עד כמה בהיר או כהה) ו<strong>רוויה</strong> (עד כמה חזק). כמעט בכל אבן הצבע המוערך ביותר הוא גוון טהור ורווי, בטון בינוני עד בינוני־כהה; כהה מדי, והאבן נראית שחורה באור עמום, בהיר מדי, והיא נראית דהויה.",
      "הניקיון נשפט ביחס למה שרגיל לאותו סוג אבן. <bdi>GIA</bdi> מחלק את האבנים הצבעוניות לשלושה סוגי ניקיון: אבנים שבדרך כלל נקיות לעין (אקוומרין, טופז, מורגנייט), אבנים שבדרך כלל יש בהן תכלילים מסוימים (רובי, ספיר, גרנט), ואבנים שכמעט תמיד יש בהן תכלילים (אמרלד, טורמלין רובלייט). תכליל שהיה נחשב פגם באקוומרין צפוי באמרלד.",
      "החיתוך עוסק בצבע ובאור, לא בפרופורציות קבועות: מלטש טוב נמנע מ<em>חלון</em> (מרכז דהוי שהאור עובר דרכו ישר) ומ<em>הכחדה</em> כבדה (אזורים כהים), ומכוון אבנים פלאוכרואיות כך שהצבע הטוב ביותר ייראה מלמעלה. ואחר כך הגודל: אותה איכות נדירה יותר, ויקרה באופן לא יחסי, באבנים גדולות.",
      "ולבסוף, טיפולים, ויותר ויותר גם מקור. רוב האבנים הצבעוניות מטופלות בדרך כלשהי, וזה מקובל כשהדבר מגולה. לכל אבן חשובה, תעודה ממעבדה עצמאית היא נקודת הייחוס."],
    terms: [["מקדם שבירה", "עד כמה האבן שוברת את האור. גבוה יותר פירושו ברק רב יותר: קוורץ <bdi>1.54</bdi>, קורונדום <bdi>1.76</bdi>, יהלום <bdi>2.42</bdi>."], ["נפיצה", "עד כמה האבן מפרקת אור לבן לצבעים, מה שנראה כאש. ברוב האבנים הצבעוניות היא נמוכה (<bdi>0.013–0.020</bdi>); בגרנט דמנטואיד היא גבוהה (<bdi>0.057</bdi>), יותר מביהלום (<bdi>0.044</bdi>)."], ["פלאוכרואיזם", "צבעים שונים בכיוונים שונים בגביש בעל שבירה כפולה. חזק בטנזנייט, בטורמלין ובאלכסנדרייט."], ["קשיות ועמידות", "קשיות (מוס) היא עמידות לשריטה; עמידות לשבר היא עמידות לסדקים ולשבבים. טופז קשה (8) אך מתבקע בקלות; ירקן רך יותר אך עמיד מאוד."]],
    cmpH: "קשיות אינה עמידות",
    cmp: ["הטבלה מציבה את חמש־עשרה האבנים זו לצד זו, עם יהלום להשוואה. קראו את הקשיות ואת העמידות יחד: אבן יכולה לעמוד בשריטות ועדיין להישבר ממכה. ההמלצות לגבי אולטרסוני וקיטור הן של <bdi>GIA</bdi>, ובמקום שכתוב ״לרוב בטוח״ הן מניחות אבן ללא טיפול וללא סדקים."],
    cmpCap: "קשיות, עמידות, תכונות אופטיות וניקוי, לפי GIA",
    linksAria: "פרקים קשורים",
    diaT: "יהלומים", diaD: "ארבעת ה־C, צורות, תעודות ומאתר היהלומים.",
    careT: "טיפול בתכשיטים", careD: "ניקוי בטוח של כל אבן וכל מתכת, ומתי לפנות לצורף.",
    faq: [["אילו אבנים צבעוניות מתאימות ביותר לטבעת אירוסין לשימוש יומיומי?", "רובי, ספיר, אלכסנדרייט וספינל משלבים קשיות גבוהה (8 עד 9) עם עמידות טובה עד מצוינת לשבר. אמרלד, אקוומרין, מורגנייט וטורמלין אפשר לענוד מדי יום בשיבוץ מגן ובזהירות; אופל, פנינה וטנזנייט עדיף לשמור לאירועים."],
      ["רוב אבני החן הצבעוניות מטופלות?", "רבות מהן. חימום הוא שגרה בספיר, ברובי, בטנזנייט ובאקוומרין; רוב האמרלדים ממולאים בשמן או בשרף; טופז כחול עובר הקרנה. אבנים אחרות, כמו ספינל, גרנט, אלכסנדרייט ופרידוט, לרוב אינן מטופלות. מה שחשוב הוא שהטיפול יגולה."],
      ["מה ההבדל בין אבן סינתטית לחיקוי?", "לאבן סינתטית (מגודלת במעבדה) אותו הרכב כימי, אותו מבנה גבישי ואותן תכונות כמו לאבן הטבעית. חיקוי רק נראה כמוה: זכוכית שמחקה אמרלד, או ספינל סינתטי שמחקה ספיר."],
      ["למה האבן בהדמיה נראית אחרת באור נורת להט?", "באור חם יש יותר אדום ופחות כחול. כל אבן משתנה מעט; אלכסנדרייט עובר מירוק־כחלחל לאדום־סגלגל, כי הבליעה שלו משאירה שני חלונות, באדום ובכחול־ירוק, והאור קובע מי מהם גובר."],
      ["אבני מזל הן סיווג מדעי?", "לא. רשימות אבני החודש הן מסורת; הרשימה המודרנית בארצות הברית נקבעה בידי איגודי צורפים ב־1912 ועודכנה מאז. זו סיבה יפה לבחור אבן, אבל היא אינה אומרת דבר על תכונותיה."]],
    cta: "אבנים צבעוניות כדאי לבחור בעין: אותו שם מכסה טווח עצום של צבעים, והאבן הנכונה היא עניין של מבט."
  }
};
/* TEMP stub */
for (const s of STONES) if (!C[s.s]) { C[s.s] = JSON.parse(JSON.stringify(C.emerald)); SRC[s.s] = SRC.emerald; }

/* ───────────────────────── templates ───────────────────────── */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ARROW = `<svg class="g-arrow" viewBox="0 0 20 10" aria-hidden="true"><path d="M0 5h19M15 1l4 4-4 4"/></svg>`;
const ORDER = STONES.map((s) => s.s);
const lat = (s, he) => (he ? `<bdi>${s}</bdi>` : s);             // Latin text and numbers stay whole inside Hebrew
const mainColour = (s) => (s.v[0].c || s.v[0].body);

/* the drawing shown before the live rendering, and instead of it where WebGL is missing */
function fallback(s) {
  const v = s.v[0], c = v.c || v.body || "#888", cut = s.cut;
  const line = `stroke="rgba(243,237,226,.28)" stroke-width=".6" fill="none"`;
  let shape = "", facets = "";
  if (cut === "pearl") { shape = `<circle cx="100" cy="100" r="62" fill="${c}"/>`; facets = `<circle cx="100" cy="100" r="62" ${line}/>`; }
  else if (cut === "cab") { shape = `<ellipse cx="100" cy="100" rx="58" ry="74" fill="${c}"/>`; facets = `<ellipse cx="100" cy="100" rx="58" ry="74" ${line}/>`; }
  else if (cut === "emerald") {
    shape = `<path d="M70 30h60l14 14v112l-14 14H70l-14-14V44z" fill="${c}"/>`;
    facets = `<path d="M70 30h60l14 14v112l-14 14H70l-14-14V44z" ${line}/><path d="M76 42h48l8 8v100l-8 8H76l-8-8V50z" ${line}/><path d="M82 54h36l4 4v84l-4 4H82l-4-4V58z" ${line}/>`;
  } else {
    const rx = cut === "round" ? 66 : cut === "cushion" ? 64 : 56, ry = cut === "round" ? 66 : cut === "cushion" ? 68 : 76;
    const P = (k, a, b) => Array.from({ length: k }, (_, i) => { const t = (i / k) * Math.PI * 2; return [100 + Math.cos(t) * a, 100 + Math.sin(t) * b]; });
    shape = cut === "cushion" ? `<rect x="${100 - rx}" y="${100 - ry}" width="${rx * 2}" height="${ry * 2}" rx="30" fill="${c}"/>` : `<ellipse cx="100" cy="100" rx="${rx}" ry="${ry}" fill="${c}"/>`;
    const tab = P(8, rx * 0.55, ry * 0.55), out = P(8, rx, ry);
    facets = `<polygon points="${tab.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ")}" ${line}/>` + tab.map((p, i) => `<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${out[i][0].toFixed(1)} ${out[i][1].toFixed(1)}" ${line}/>`).join("") +
      (cut === "cushion" ? `<rect x="${100 - rx}" y="${100 - ry}" width="${rx * 2}" height="${ry * 2}" rx="30" ${line}/>` : `<ellipse cx="100" cy="100" rx="${rx}" ry="${ry}" ${line}/>`);
  }
  return `<svg class="gm-fb" viewBox="0 0 200 200" aria-hidden="true"><g opacity=".9">${shape}</g>${facets}</svg>`;
}

function controls(L, s, opts = {}) {
  const t = T[L];
  const vars = s && s.v.length > 1 ? `<div class="gm-vars" role="group" aria-label="${t.variety}">${s.v.map((v, i) => `<button type="button" data-var="${v.k}" aria-pressed="${i === 0}"><i style="--c:${v.c || v.body}"></i>${esc(v.n[L])}</button>`).join("")}</div>` : "";
  const light = `<div class="gm-light${s && s.s === "alexandrite" ? " gm-alex" : ""}" role="group" aria-label="${t.light}"><span class="gm-cl">${t.light}</span><button type="button" data-light="day" aria-pressed="true">${t.day}</button><button type="button" data-light="inc" aria-pressed="false">${t.inc}</button></div>`;
  const turn = `<label class="gm-turn"><span class="gm-cl">${t.turn}</span><input type="range" min="0" max="359" step="1" value="29"></label>`;
  return `<div class="gm-ctl">${opts.beyond || ""}${vars}${light}${turn}</div>`;
}
function view(L, s) {
  const t = T[L];
  return `<div class="gm-view">${fallback(s)}<canvas class="gm-cv" role="img" aria-label="${esc(t.viewerAria(s.n[L]))}"></canvas><p class="gm-nogl-note g-small">${t.nogl}</p><p class="gm-hint" aria-hidden="true">${t.drag}</p></div>`;
}
function json(L, stones) {
  const D = { ui: { read: T[L].read }, stones: stones.map((s) => ({ s: s.s, cut: s.cut, ior: s.ior, disp: s.disp, n: s.n, min: s.min, ri: s.ri, mohs: s.mohs, dispS: s.dispS, v: s.v.map(({ k2, ...v }) => v) })) };
  return `<script type="application/json" id="gm-data">${JSON.stringify(D).replace(/</g, "\\u003c")}</script>`;
}

function dataTable(L, s) {
  const t = T[L], r = t.rows, he = L === "he";
  const rows = [[r.min, s.min[L]], [r.formula, lat(s.formula, he)], [r.ri, lat(s.ri, he)], [r.bire, lat(s.bire, he)], [r.disp, lat(s.dispS, he)],
    [r.pleo, s.pleo[L]], [r.optic, t.optic[s.optic]], [r.sg, lat(s.sg, he)], [r.mohs, lat(s.mohs, he)], [r.tough, t.tough[s.tough]]];
  return `<div class="g-table-wrap gm-dt"><table class="g-table"><caption class="gm-cap">${esc(s.n[L])} · ${t.secs.opt}</caption><thead><tr><th scope="col">${t.th.prop}</th><th scope="col">${t.th.val}</th></tr></thead><tbody>${rows.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join("")}</tbody></table></div>`;
}
function mohsScale(L, s) {
  const t = T[L], [a, b] = s.mohsR, pct = (x) => ((x - 1) / 9) * 100;
  const ticks = Array.from({ length: 10 }, (_, i) => `<i style="--x:${pct(i + 1)}%"><b>${i + 1}</b></i>`).join("");
  const refs = t.mohsCmp.map(([n, x]) => `<span style="--x:${pct(x)}%">${n}</span>`).join("");
  return `<figure class="gm-mohs" aria-label="${t.rows.mohs}: ${s.mohs}"><div class="gm-mohs-bar">${ticks}<em style="--a:${pct(a)}%;--b:${pct(b)}%"></em></div><div class="gm-mohs-ref" aria-hidden="true">${refs}</div><figcaption class="g-small">${t.rows.mohs} <span class="g-num">${lat(s.mohs, L === "he")}</span> · ${t.rows.tough}: ${t.tough[s.tough].toLowerCase()}</figcaption></figure>`;
}
function careTable(L, s) {
  const t = T[L], cls = (k) => `gm-c-${k}`;
  return `<div class="gm-care"><div><span class="gm-cl">${t.ws}</span><b class="gm-c-ok">${t.always}</b></div><div><span class="gm-cl">${t.us}</span><b class="${cls(s.care.us)}">${t.care[s.care.us]}</b></div><div><span class="gm-cl">${t.st}</span><b class="${cls(s.care.st)}">${t.care[s.care.st]}</b></div></div>`;
}

function stoneBody(s, L) {
  const c = C[s.s][L], t = T[L], he = L === "he", P = t.pre, i = ORDER.indexOf(s.s);
  const prev = BY[ORDER[(i + ORDER.length - 1) % ORDER.length]], next = BY[ORDER[(i + 1) % ORDER.length]];
  const ps = (arr) => arr.map((p) => `<p>${p}</p>`).join("");
  const sec = (id, title, inner, cls = "") => `<section class="gm-sec ${cls}" id="${id}" aria-labelledby="${id}-h"><div class="g-wrap gm-grid"><h2 class="g-h2" id="${id}-h">${title}</h2><div class="gm-col">${inner}</div></div></section>`;
  const quick = `<dl class="gm-quick"><div><dt>${t.rows.mohs}</dt><dd class="g-num">${lat(s.mohs, he)}</dd></div><div><dt>${t.rows.ri}</dt><dd class="g-num">${lat(s.ri, he)}</dd></div><div><dt>${t.rows.tough}</dt><dd>${t.tough[s.tough]}</dd></div>${s.birth ? `<div><dt>${t.birth}</dt><dd>${s.birth[L]}</dd></div>` : ""}</dl>`;
  const body = `<link rel="stylesheet" href="@/assets/gems.css">
<article class="gm gm-page" style="--gc:${mainColour(s)}">
  <header class="gm-hero g-wrap">
    <div class="gm-hero-t">
      <p class="g-k">${t.ch} · ${s.min[L]}</p>
      <h1 class="g-h1">${c.h1 || s.n[L]}</h1>
      <p class="g-lede">${c.lede}</p>
      ${quick}
    </div>
    <div class="gm-stage gm-single" data-stone="${s.s}">
      ${view(L, s)}
      ${controls(L, s)}
      <p class="gm-vnote g-small">${t.viewerNote}</p>
    </div>
  </header>
  ${sec("identity", t.secs.id, `<div class="g-prose">${ps(c.id)}</div><div class="gm-origins"><p class="gm-cl">${he ? "מקורות עיקריים" : "Principal sources"}</p><p>${c.origins}</p></div>`)}
  ${sec("colour", t.secs.col, `<div class="g-prose">${ps(c.colour)}</div><ul class="gm-cols">${c.colours.map(([n, d, col]) => `<li><i style="--c:${col}"></i><div><h3 class="g-h3">${n}</h3><p>${d}</p></div></li>`).join("")}</ul>`)}
  ${sec("optics", t.secs.opt, `${dataTable(L, s)}<div class="g-prose">${ps(c.optics)}</div>`)}
  ${sec("durability", t.secs.dur, `${mohsScale(L, s)}<div class="g-prose">${ps(c.dur)}</div>`)}
  ${sec("treatments", t.secs.trt, `<div class="g-prose">${ps(c.trtIntro)}</div><ul class="gm-trt">${c.trt.map(([n, f, d]) => `<li><div class="gm-trt-h"><h3 class="g-h3">${n}</h3><span class="gm-freq gm-f-${f}">${t.freq[f]}</span></div><p>${d}</p></li>`).join("")}</ul>`)}
  ${sec("synthetics", t.secs.syn, `<div class="gm-three"><div><h3 class="g-h3">${t.syn}</h3><p>${c.syn}</p></div><div><h3 class="g-h3">${t.sim}</h3><p>${c.sim}</p></div><div><h3 class="g-h3">${t.tell}</h3><p>${c.tell}</p></div></div>`)}
  ${sec("jewellery", t.secs.wear, `<p class="gm-verdict">${t.ring[s.ring]}</p><div class="g-prose">${ps(c.wear)}</div>`)}
  ${sec("care", t.secs.care, `${careTable(L, s)}<div class="g-prose">${ps(c.care)}</div><p><a href="@/${P}jewellery-care/">${t.careLink}</a></p>`)}
  ${sec("tradition", t.secs.trad, `<p class="gm-label">${t.tradition}</p><dl class="gm-trad">${s.birth ? `<div><dt>${t.birth}</dt><dd>${s.birth[L]}</dd></div>` : ""}${c.anniv ? `<div><dt>${t.anniv}</dt><dd>${c.anniv}</dd></div>` : ""}</dl><div class="g-prose">${ps(c.lore)}<p class="g-small">${t.tradNote}</p></div>`, "gm-tradsec")}
  ${sec("faq", t.faq, `<div class="g-faq">${c.faq.map(([q, a]) => `<details><summary>${q}</summary><div><p>${a}</p></div></details>`).join("")}</div>`)}
  <nav class="gm-pn g-wrap" aria-label="${t.back}">
    <a class="gm-pn-a" href="@/${P}gemstones/${prev.s}/" style="--c:${mainColour(prev)}"><span class="gm-cl">${t.prev}</span><span class="gm-pn-n">${prev.n[L]}</span></a>
    <a class="gm-pn-all" href="@/${P}gemstones/">${t.back}</a>
    <a class="gm-pn-a gm-pn-next" href="@/${P}gemstones/${next.s}/" style="--c:${mainColour(next)}"><span class="gm-cl">${t.next}</span><span class="gm-pn-n">${next.n[L]}</span></a>
  </nav>
  <div class="g-next g-wrap"><p class="g-lede">${c.cta}</p><div class="g-acts"><a class="g-btn solid" href="@@/test59/#concierge">${t.view} ${ARROW}</a><a class="g-btn" href="@@/test59/#concierge">${t.spec}</a></div></div>
  <footer class="gm-src g-wrap"><h2 class="gm-cl">${t.sources}</h2><ol>${SRC[s.s].map((x) => `<li>${lat(x, he)}</li>`).join("")}</ol></footer>
</article>
${json(L, [s])}`;
  return body;
}

function stonePages() {
  const out = [];
  for (const s of STONES) for (const L of ["en", "he"]) {
    const c = C[s.s][L], t = T[L], P = t.pre, other = L === "en" ? "he/" : "";
    const path = `${P}gemstones/${s.s}/`;
    const schema = [{
      "@context": "https://schema.org", "@type": "Article", headline: c.title.replace(/ \| SILAVU$/, ""), description: c.desc, inLanguage: L === "he" ? "he-IL" : "en-GB",
      author: ORG, publisher: ORG, mainEntityOfPage: ORIGIN + path, about: { "@type": "Thing", name: s.n.en }, citation: SRC[s.s]
    }, { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: c.faq.map(([q, a]) => ({ "@type": "Question", name: q.replace(/<[^>]+>/g, ""), acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") } })) }];
    out.push({ path, lang: L, alt: `${other}gemstones/${s.s}/`, chapter: "gemstones", title: c.title, description: c.desc,
      crumbs: [[t.ch, `${P}gemstones/`], [s.n[L], path]], mod: "gems", schema, og: "img/ring-macro-1254.jpg", body: stoneBody(s, L) });
  }
  return out;
}

function libBody(L) {
  const t = T[L], c = LIB[L], he = L === "he", P = t.pre, first = BY.emerald;
  const labels = STONES.filter((s) => s.v.some((v) => v.h != null) && s.s !== "opal").map((s) => { const v = s.v.find((x) => x.h != null); return `<span style="--x:${(v.h * 100).toFixed(2)}%">${s.n[L]}</span>`; }).join("");
  const beyond = `<div class="gm-beyond" role="group" aria-label="${t.beyond}"><span class="gm-cl">${t.beyond}</span>${[["opal", "white"], ["opal", "black"], ["alexandrite", "change"], ["pearl", "akoya"], ["pearl", "tahitian"]].map(([s, v], i) => { const st = BY[s], vv = st.v.find((x) => x.k === v); return `<button type="button" data-pick="${s}" data-v="${v}" aria-pressed="false"><i style="--c:${vv.c || vv.body}"></i>${s === "alexandrite" ? st.n[L] : vv.n[L].split(",")[0]}</button>`; }).join("")}</div>`;
  const index = STONES.map((s) => {
    const bars = s.v.map((v) => `<i style="--c:${v.c || v.body}"></i>`).join("");
    return `<li><a href="@/${P}gemstones/${s.s}/"><span class="gm-ix-c" aria-hidden="true">${bars}</span><span class="gm-ix-n">${s.n[L]}</span><span class="gm-ix-m">${s.min[L]}</span><span class="gm-ix-h"><span class="gm-cl">${he ? "מוס" : "Mohs"}</span> <span class="g-num">${lat(s.mohs, he)}</span></span><span class="gm-ix-w">${t.ring[s.ring]}</span>${ARROW}</a></li>`;
  }).join("");
  const cmp = `<div class="g-table-wrap"><table class="g-table gm-cmp"><caption class="gm-cap">${c.cmpCap}</caption><thead><tr><th scope="col">${he ? "אבן" : "Stone"}</th><th scope="col">${t.rows.mohs}</th><th scope="col">${t.rows.tough}</th><th scope="col">${t.rows.ri}</th><th scope="col">${t.rows.disp}</th><th scope="col">${t.us}</th><th scope="col">${t.st}</th></tr></thead><tbody>${STONES.map((s) => `<tr><th scope="row"><a href="@/${P}gemstones/${s.s}/">${s.n[L]}</a></th><td>${lat(s.mohs, he)}</td><td>${t.tough[s.tough]}</td><td>${lat(s.ri, he)}</td><td>${lat(s.dispS, he)}</td><td class="gm-c-${s.care.us}">${t.care[s.care.us]}</td><td class="gm-c-${s.care.st}">${t.care[s.care.st]}</td></tr>`).join("")}<tr class="gm-ref"><th scope="row"><a href="@/${P}diamonds/">${he ? "יהלום (להשוואה)" : "Diamond (for reference)"}</a></th><td>10</td><td>${he ? "טובה" : "Good"}</td><td>${lat("2.417", he)}</td><td>${lat("0.044", he)}</td><td colspan="2">${he ? "ראו את מדריך הטיפול" : "See the care guide"}</td></tr></tbody></table></div>`;
  const ps = (a) => a.map((p) => `<p>${p}</p>`).join("");
  return `<link rel="stylesheet" href="@/assets/gems.css">
<article class="gm gm-lib-page">
  <header class="gm-lhero g-wrap">
    <p class="g-k">${he ? "פרק 03" : "Chapter 03"} · ${t.ch}</p>
    <h1 class="g-h1">${c.h1}</h1>
    <p class="g-lede">${c.lede}</p>
  </header>
  <section class="gm-lstage g-wrap" aria-label="${c.stageAria}">
    <div class="gm-stage gm-lib" data-stone="emerald">
      ${view(L, first)}
      <div class="gm-info" aria-live="polite">
        <p class="g-k" data-f="min">${first.min[L]}</p>
        <p class="gm-name" data-f="name">${first.n[L]}</p>
        <p class="gm-var" data-f="var">${first.v[0].n[L]}</p>
        <dl class="gm-nums"><div><dt>${t.rows.ri}</dt><dd class="g-num" data-f="ri">${lat(first.ri, he)}</dd></div><div><dt>${t.rows.mohs}</dt><dd class="g-num" data-f="mohs">${lat(first.mohs, he)}</dd></div><div><dt>${t.rows.disp}</dt><dd class="g-num" data-f="disp">${lat(first.dispS, he)}</dd></div></dl>
        <a class="gm-more" data-f="link" href="emerald/"><span>${t.read} ${he ? first.n.he : "emerald"}</span> ${ARROW}</a>
      </div>
      <div class="gm-spec" role="slider" tabindex="0" aria-label="${t.ribbon}" aria-valuemin="0" aria-valuemax="360" aria-valuenow="158" aria-valuetext="${first.n[L]}">
        <div class="gm-labels" aria-hidden="true">${labels}</div>
        <canvas class="gm-rib" aria-hidden="true"></canvas>
        <div class="gm-track" aria-hidden="true"></div>
        <div class="gm-hand" aria-hidden="true"><span class="gm-read"></span></div>
      </div>
      <p class="gm-rhint g-small">${c.ribbonHint}</p>
      ${controls(L, null, { beyond })}
      <p class="gm-vnote g-small">${t.viewerNote}</p>
    </div>
  </section>
  <section class="gm-sec" id="index" aria-labelledby="index-h"><div class="g-wrap">
    <h2 class="g-h2" id="index-h">${c.indexH}</h2><p class="g-lede gm-narrow">${c.indexLede}</p>
    <ul class="gm-ix">${index}</ul>
  </div></section>
  <section class="gm-sec" id="judging" aria-labelledby="judging-h"><div class="g-wrap gm-grid"><h2 class="g-h2" id="judging-h">${c.judgeH}</h2><div class="gm-col">
    <div class="g-prose">${ps(c.judge)}</div>
    <dl class="gm-terms">${c.terms.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
  </div></div></section>
  <section class="gm-sec" id="compare" aria-labelledby="compare-h"><div class="g-wrap">
    <h2 class="g-h2" id="compare-h">${c.cmpH}</h2><div class="g-prose">${ps(c.cmp)}</div>${cmp}
  </div></section>
  <section class="gm-sec gm-links" aria-label="${c.linksAria}"><div class="g-wrap gm-two">
    <a href="@/${P}diamonds/"><span class="g-k">${he ? "פרק 02" : "Chapter 02"}</span><span class="gm-two-t">${c.diaT}</span><span class="gm-two-d">${c.diaD}</span>${ARROW}</a>
    <a href="@/${P}jewellery-care/"><span class="g-k">${he ? "פרק 05" : "Chapter 05"}</span><span class="gm-two-t">${c.careT}</span><span class="gm-two-d">${c.careD}</span>${ARROW}</a>
  </div></section>
  <section class="gm-sec" id="faq" aria-labelledby="faq-h"><div class="g-wrap gm-grid"><h2 class="g-h2" id="faq-h">${t.faq}</h2><div class="gm-col"><div class="g-faq">${c.faq.map(([q, a]) => `<details><summary>${q}</summary><div><p>${a}</p></div></details>`).join("")}</div></div></div></section>
  <div class="g-next g-wrap"><p class="g-lede">${c.cta}</p><div class="g-acts"><a class="g-btn solid" href="@@/test59/#concierge">${t.view} ${ARROW}</a><a class="g-btn" href="@@/test59/#collection">${he ? "גלו את הקולקציה" : "Discover the Collection"}</a></div></div>
  <footer class="gm-src g-wrap"><h2 class="gm-cl">${t.sources}</h2><ol>${SRC.lib.map((x) => `<li>${lat(x, he)}</li>`).join("")}</ol></footer>
</article>
${json(L, STONES)}`;
}

function libPages() {
  return ["en", "he"].map((L) => {
    const c = LIB[L], t = T[L], P = t.pre, path = `${P}gemstones/`;
    const schema = [
      { "@context": "https://schema.org", "@type": "Article", headline: c.h1, description: c.desc, inLanguage: L === "he" ? "he-IL" : "en-GB", author: ORG, publisher: ORG, mainEntityOfPage: ORIGIN + path, citation: SRC.lib },
      { "@context": "https://schema.org", "@type": "ItemList", name: c.h1, itemListElement: STONES.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.n[L], url: ORIGIN + `${P}gemstones/${s.s}/` })) },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: c.faq.map(([q, a]) => ({ "@type": "Question", name: q.replace(/<[^>]+>/g, ""), acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") } })) }
    ];
    return { path, lang: L, alt: L === "en" ? "he/gemstones/" : "gemstones/", chapter: "gemstones", title: c.title, description: c.desc, crumbs: [[t.ch, path]], mod: "gems", schema, og: "img/ring-macro-1254.jpg", body: libBody(L) };
  });
}

export default [...libPages(), ...stonePages()];
