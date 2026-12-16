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
      { k: "black", n: { en: "Black opal", he: "אופל שחור" }, body: "#090b10", op: [6.0, 1.25, 0, 0], hue: [0.0, 0.8] },
      { k: "crystal", n: { en: "Crystal opal", he: "אופל קריסטל" }, body: "#3b3f47", op: [6.2, 1.05, 0, 0], hue: [0.25, 0.85] },
      { k: "fire", n: { en: "Fire opal", he: "אופל אש" }, cut: "oval", c: "#e2651c", h: 0.165, ior: 1.44, disp: 0.01 }
    ] },
  { s: "alexandrite", cut: "cushion", ior: 1.75, disp: 0.015,
    n: { en: "Alexandrite", he: "אלכסנדרייט" }, min: { en: "Chrysoberyl", he: "כריזובריל" },
    ri: "1.746–1.755", bire: "0.008–0.010", dispS: "0.015", sg: "3.73", mohsR: [8.5, 8.5], mohs: "8.5", formula: "BeAl₂O₄",
    tough: "ex", pleo: { en: "Strong trichroism: green, orange and purplish red", he: "טריכרואיזם חזק: ירוק, כתום ואדום־סגלגל" }, optic: "b+",
    care: { us: "cond", st: "cond" }, ring: "yes", birth: { en: "June", he: "יוני" },
    v: [
      { k: "change", n: { en: "Colour change", he: "החלפת צבע" }, c: "#2e7a62", cP: "#4a7a3a", alex: "#8a2a62", alexP: "#9a3048", h: 0.465, h2: 0.972 }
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
      { k: "akoya", n: { en: "Akoya, white with rosé", he: "אקויה, לבנה עם גוון ורוד" }, body: "#e8e3dc", over: "#efcdd6", op: [0.9, 1.0, 0, 0] },
      { k: "southsea", n: { en: "South Sea, golden", he: "דרום הים, זהובה" }, body: "#d8ae62", over: "#efd59a", op: [0.9, 0.7, 0, 0] },
      { k: "tahitian", n: { en: "Tahitian, dark peacock", he: "טהיטית, טווס כהה" }, body: "#3a3d44", over: "#3f6656", op: [1.0, 1.3, 0, 0] },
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

C.aquamarine = {
  en: {
    title: "Aquamarine: Colour, Heat Treatment and Care | SILAVU",
    desc: "Aquamarine is blue beryl, 7.5–8 Mohs and usually eye-clean. Why most stones are heated, how to judge its blue, which jewellery suits it and how to clean it.",
    lede: "Aquamarine is the blue to greenish blue variety of beryl, the same mineral as emerald, coloured by iron. Unlike emerald it usually grows clean and in large crystals, so even big stones are often free of eye-visible inclusions. It is 7.5–8 on the Mohs scale and stable to light, and most aquamarine has been gently heated to turn greenish tones bluer.",
    id: [
      "Its name is Latin for seawater. The colour comes from iron in two forms: one gives blue, the other yellow; together they make the greenish blue of many rough crystals. The deeper the blue, the rarer and more valuable the stone.",
      "Aquamarine belongs to GIA’s first clarity type: stones that are usually eye-clean. Inclusions such as long, fine tubes or liquid-filled “rain” do occur, and a well-cut aquamarine of fine colour is expected to look clean face-up."
    ],
    origins: "Brazil (Minas Gerais), Nigeria, Madagascar, Mozambique, Zambia and Pakistan. “Santa Maria” is a trade name for a deep, saturated blue first associated with a Brazilian mine and now applied to similar stones from Africa.",
    colour: ["Aquamarine is lighter than most coloured stones; the most valued is a clear, moderately strong blue to slightly greenish blue. Because the colour is pale, it intensifies with size: a large stone shows a deeper blue than a small one cut from the same crystal. Pale stones look brighter but also show dirt and grease quickly."],
    colours: [["Blue", "Pure sky to sea blue; the most sought-after.", "#7fb6d8"], ["Greenish blue", "The colour of most untreated rough; softer and cooler.", "#86c3c2"], ["Deep blue (“Santa Maria”)", "Unusually saturated; rare in any size.", "#3f86c0"]],
    optics: ["Like all beryl, aquamarine has a low refractive index (1.577–1.583) and dispersion (0.014): it relies on clarity and the cut for brightness rather than on fire. It is dichroic, blue in one direction and nearly colourless to greenish blue in the other, so cutters orient the table to show the deeper blue."],
    dur: ["At 7.5–8 on the Mohs scale aquamarine resists scratches well. It is tougher than emerald because it is usually far less fractured, but it is not as tough as ruby or sapphire: protect it from hard knocks, and keep it away from heat. Its colour is stable in light."],
    trtIntro: ["Most aquamarine is heat-treated, and the treatment is stable and usually undetectable."],
    trt: [["Heat", "c", "Removes the yellow component, turning greenish blue into a purer blue. Permanent; usually cannot be proved or disproved by a laboratory."],
      ["Fracture filling", "r", "Uncommon. Filled stones should be cleaned only with warm soapy water."],
      ["Irradiation", "r", "Can deepen colour in some beryl; GIA notes such colours can fade in bright light."]],
    syn: "Synthetic aquamarine (hydrothermal beryl) exists but is rarely met in jewellery: natural aquamarine is plentiful enough that synthesis seldom pays.",
    sim: "Blue topaz is the most common look-alike, usually irradiated, cheaper and with a slightly different blue. Synthetic spinel and glass have also imitated aquamarine. Blue zircon and euclase are natural stones that can look similar.",
    tell: "Aquamarine and blue topaz are separated easily with a refractometer (1.58 against 1.62) or by specific gravity. For a significant stone, a laboratory report confirms identity; it will usually say that heating is normal and cannot be determined.",
    wear: ["Aquamarine suits every type of jewellery and is a classic for large cocktail rings, pendants and earrings. Worn in a ring every day it holds up well with a reasonably protective setting. Its light colour shows lotion and skin oil quickly, so it rewards frequent cleaning."],
    care: ["GIA: warm soapy water is always safe. Ultrasonic and steam cleaners are generally acceptable, unless the stone has liquid inclusions or fractures, or has been fracture-filled. Avoid heat."],
    anniv: "19th",
    lore: ["Aquamarine is the birthstone for March and the gem of the 19th wedding anniversary. Its seawater name gave it a place in sailors’ lore as a charm for calm seas and safe passage."],
    faq: [["Are most aquamarines heat-treated?", "Yes. Heating removes the greenish component and the result is permanent. Because it usually cannot be detected, untreated and heated aquamarine are generally priced alike."],
      ["Why does my aquamarine look cloudy?", "Usually grease and dust: a pale stone shows them more than a dark one. Clean it with warm soapy water and a soft brush and the brightness returns."],
      ["Is aquamarine good for an engagement ring?", "Yes, with a protective setting. It is hard and usually clean, so it wears well, but it is less tough than sapphire and should be protected from hard knocks."],
      ["How do I tell aquamarine from blue topaz?", "By eye it is difficult. A gemmologist separates them in seconds with a refractometer; topaz is also noticeably heavier."]],
    cta: "Aquamarine shows its blue best in larger sizes and good daylight. A specialist can show the differences between a light and a saturated stone side by side."
  },
  he: {
    title: "אקוומרין: צבע, טיפול בחום ותחזוקה | SILAVU",
    desc: "אקוומרין הוא בריל כחול בקשיות 7.5–8, לרוב נקי לעין. למה רוב האבנים מחוממות, איך לשפוט את הכחול, לאיזה תכשיט הוא מתאים ואיך מנקים אותו.",
    lede: "אקוומרין הוא הזן הכחול עד הכחול־ירקרק של הבריל, אותו מינרל כמו האמרלד, וצבעו בא מברזל. בניגוד לאמרלד, הוא גדל בדרך כלל נקי ובגבישים גדולים, ולכן גם אבנים גדולות נקיות לעיתים קרובות מתכלילים הנראים לעין. הוא 7.5–8 בסולם מוס ויציב לאור, ורוב האקוומרין עבר חימום עדין שהופך גוונים ירקרקים לכחולים יותר.",
    id: [
      "שמו בלטינית פירושו מי ים. הצבע בא מברזל בשתי צורות: האחת נותנת כחול, השנייה צהוב, ויחד הן יוצרות את הכחול־ירקרק של גבישים גולמיים רבים. ככל שהכחול עמוק יותר, האבן נדירה ויקרה יותר.",
      "אקוומרין שייך לסוג הניקיון הראשון של <bdi>GIA</bdi>: אבנים שבדרך כלל נקיות לעין. תכלילים כמו צינוריות ארוכות ודקות או ״גשם״ של נוזלים אכן מופיעים, ומאקוומרין מלוטש היטב בצבע משובח מצופה להיראות נקי מלמעלה."
    ],
    origins: "ברזיל (מינאס ז'ראיס), ניגריה, מדגסקר, מוזמביק, זמביה ופקיסטן. ״סנטה מריה״ הוא שם מסחרי לכחול עמוק ורווי, שנקשר תחילה במכרה ברזילאי וכיום משמש גם לאבנים דומות מאפריקה.",
    colour: ["אקוומרין בהיר יותר מרוב האבנים הצבעוניות; המוערך ביותר הוא כחול צלול בעוצמה בינונית עד חזקה, עד כחול מעט ירקרק. מאחר שהצבע בהיר, הוא מעמיק עם הגודל: אבן גדולה מראה כחול עמוק יותר מאבן קטנה מאותו גביש. אבנים בהירות נראות זוהרות יותר, אבל גם מראות לכלוך ושומן מהר."],
    colours: [["כחול", "כחול שמיים עד ים טהור; המבוקש ביותר.", "#7fb6d8"], ["כחול־ירקרק", "הצבע של רוב החומר הגולמי ללא טיפול; רך וקריר יותר.", "#86c3c2"], ["כחול עמוק (״סנטה מריה״)", "רווי באופן חריג; נדיר בכל גודל.", "#3f86c0"]],
    optics: ["כמו כל בריל, לאקוומרין מקדם שבירה נמוך (<bdi>1.577–1.583</bdi>) ונפיצה נמוכה (<bdi>0.014</bdi>): הוא נשען על הניקיון ועל החיתוך כדי לזהור, לא על אש. הוא דיכרואי, כחול בכיוון אחד וכמעט חסר צבע עד כחול־ירקרק בכיוון השני, ולכן המלטשים מכוונים את השולחן כך שיראה את הכחול העמוק."],
    dur: ["בקשיות 7.5–8 אקוומרין עומד היטב בשריטות. הוא עמיד יותר מאמרלד, כי בדרך כלל יש בו הרבה פחות סדקים, אבל אינו עמיד כמו רובי או ספיר: כדאי להגן עליו ממכות חזקות ולהרחיק אותו מחום. צבעו יציב באור."],
    trtIntro: ["רוב האקוומרין עובר חימום, והטיפול יציב ובדרך כלל אינו ניתן לזיהוי."],
    trt: [["חימום", "c", "מסיר את הרכיב הצהוב והופך כחול־ירקרק לכחול טהור יותר. קבוע; בדרך כלל מעבדה אינה יכולה להוכיח או לשלול אותו."],
      ["מילוי סדקים", "r", "לא נפוץ. אבנים ממולאות יש לנקות במים פושרים וסבון בלבד."],
      ["הקרנה", "r", "עשויה להעמיק צבע בבריל מסוים; <bdi>GIA</bdi> מציין שצבעים כאלה עלולים לדהות באור חזק."]],
    syn: "אקוומרין סינתטי (בריל הידרותרמי) קיים, אך כמעט אינו נפגש בתכשיטים: אקוומרין טבעי מצוי מספיק כדי שסינתזה כמעט לא משתלמת.",
    sim: "טופז כחול הוא האבן הדומה הנפוצה ביותר, לרוב מוקרן, זול יותר ובגוון כחול מעט שונה. גם ספינל סינתטי וזכוכית חיקו אקוומרין. זירקון כחול ואאוקלז הן אבנים טבעיות שעשויות להיראות דומות.",
    tell: "קל להבחין בין אקוומרין לטופז כחול ברפרקטומטר (<bdi>1.58</bdi> מול <bdi>1.62</bdi>) או לפי משקל סגולי. לאבן משמעותית, תעודת מעבדה מאשרת את הזהות; לרוב יצוין בה שחימום הוא דבר רגיל ואינו ניתן לקביעה.",
    wear: ["אקוומרין מתאים לכל סוג של תכשיט, והוא קלאסי לטבעות קוקטייל גדולות, לתליונים ולעגילים. בטבעת יומיומית הוא מחזיק היטב בשיבוץ מגן סביר. צבעו הבהיר מראה קרם ושומני עור מהר, ולכן כדאי לנקות אותו לעיתים קרובות."],
    care: ["לפי <bdi>GIA</bdi>: מים פושרים וסבון תמיד בטוחים. מנקים אולטרסוניים וקיטור מקובלים בדרך כלל, אלא אם יש באבן תכלילים נוזליים או סדקים, או שעברה מילוי סדקים. הימנעו מחום."],
    anniv: "19",
    lore: ["אקוומרין הוא אבן החודש של מרץ ואבן יום הנישואים ה־19. שמו, מי ים, העניק לו מקום בפולקלור של יורדי הים כקמע לים שקט ולמסע בטוח."],
    faq: [["רוב האקוומרינים מחוממים?", "כן. החימום מסיר את הרכיב הירקרק והתוצאה קבועה. מאחר שבדרך כלל אי אפשר לזהות אותו, אקוומרין ללא טיפול ואקוומרין מחומם מתומחרים בדרך כלל באופן דומה."],
      ["למה האקוומרין שלי נראה עכור?", "בדרך כלל זה שומן ואבק: אבן בהירה מראה אותם יותר מאבן כהה. נקו במים פושרים, בסבון ובמברשת רכה, והזוהר יחזור."],
      ["אקוומרין מתאים לטבעת אירוסין?", "כן, בשיבוץ מגן. הוא קשה ובדרך כלל נקי, ולכן מחזיק היטב, אבל פחות עמיד לשבר מספיר וכדאי להגן עליו ממכות חזקות."],
      ["איך מבדילים בין אקוומרין לטופז כחול?", "בעין זה קשה. גמולוג מפריד ביניהם בשניות ברפרקטומטר; טופז גם כבד יותר באופן ניכר."]],
    cta: "אקוומרין מראה את הכחול שלו במיטבו בגדלים גדולים ובאור יום טוב. מומחה יכול להראות את ההבדל בין אבן בהירה לאבן רוויה זו לצד זו."
  }
};
SRC.aquamarine = [G("aquamarine", "Aquamarine"), GC("aquamarine", "Aquamarine"), S_TRT, S_DISP];

C.morganite = {
  en: {
    title: "Morganite: Pink Beryl, Treatments and Care | SILAVU",
    desc: "Morganite is pink to peach beryl, 7.5–8 Mohs, usually clean and often heated. Its colours, optics, look-alikes, ring suitability and safe cleaning.",
    lede: "Morganite is the pink to orangy pink variety of beryl, coloured by manganese. Like aquamarine it is usually clean, is 7.5–8 on the Mohs scale and comes in generous sizes. Its colour is delicate: most stones are light, and many are heated to remove a yellowish component and leave a purer pink.",
    id: [
      "The stone was named in 1911 by the gemmologist George F. Kunz of Tiffany & Co. after the banker J. P. Morgan, a major collector of gems. It is the same species as emerald and aquamarine; only the trace element differs.",
      "Morganite crystals often grow large and clean, so eye-clean stones are the norm and larger sizes are affordable compared with most pink gems."
    ],
    origins: "Brazil, Madagascar, Afghanistan, Mozambique, Namibia and the United States (California).",
    colour: ["Morganite ranges from pale pink to salmon and peach. Saturation is usually low, so colour strengthens with size; a stone under about a carat can look nearly colourless. Taste decides between pure pink and the warmer peach tones that have become fashionable; neither is a defect."],
    colours: [["Pink", "Pure, cool pink; usually the result of heating.", "#e0a2bc"], ["Peach", "Warm pink with orange; often untreated.", "#e8aa98"], ["Salmon", "Deeper orangy pink, more saturated and less common.", "#e08a76"]],
    optics: ["Morganite has a slightly higher refractive index (1.583–1.590) than emerald and aquamarine and the same low dispersion (0.014). It is weakly to moderately dichroic, pale pink and bluish pink, so orientation affects the depth of colour face-up."],
    dur: ["At 7.5–8 morganite resists scratching well and its colour is stable in light. Like all beryl it should be protected from hard blows and from heat."],
    trtIntro: ["Heating is the usual treatment; it is stable and generally not detectable."],
    trt: [["Heat", "c", "Removes yellow or orange, turning peach into pink. Permanent."],
      ["Irradiation", "o", "Can deepen pink in some material; may be followed by heating."],
      ["Fracture filling", "r", "GIA notes it rarely occurs; such stones need only warm soapy water."]],
    syn: "Synthetic pink beryl has been grown hydrothermally but is uncommon in jewellery.",
    sim: "Pink glass, synthetic corundum and synthetic spinel, and cubic zirconia in pink or peach are sold as substitutes. Kunzite, pink topaz and pink sapphire are natural stones of similar colour, each with different properties.",
    tell: "A refractometer separates morganite (about 1.58–1.59) from pink sapphire (1.76), topaz (1.62) and kunzite (about 1.66). Ask for disclosure of the species in writing; for a significant stone, a laboratory report.",
    wear: ["Morganite is popular for engagement rings, and it can be worn daily with a protective setting and some care. Because it is light in colour, grease dulls it quickly: regular cleaning keeps it bright. Rose gold flatters peach tones; white metals cool them."],
    care: ["GIA: warm soapy water is always safe. Ultrasonic and steam cleaners are usually safe, unless the stone has liquid inclusions, fractures or fracture filling. Avoid heat."],
    anniv: null,
    lore: ["Morganite is not on the traditional or modern birthstone lists and has no traditional anniversary. Its tradition is recent: its name, given in 1911, honours a collector rather than a legend."],
    faq: [["Why is my morganite more peach than pink?", "Unheated morganite often contains a yellowish component. Heating removes it; many buyers now prefer the warmer peach tones, and the choice is one of taste."],
      ["Is morganite durable enough for an engagement ring?", "It is hard (7.5–8) and usually clean, so it can be worn daily with a protective setting. It is less tough than sapphire; avoid hard knocks."],
      ["Does morganite fade?", "No. GIA notes its colour is stable in light. Avoid heat, which can affect colour."],
      ["Why does my morganite look dull?", "Light stones show skin oil and lotion quickly. Warm soapy water and a soft brush restore it."]],
    cta: "Pink and peach morganite look very different on the hand and in different metals. A specialist can show both."
  },
  he: {
    title: "מורגנייט: בריל ורוד, טיפולים ותחזוקה | SILAVU",
    desc: "מורגנייט הוא בריל ורוד עד אפרסקי בקשיות 7.5–8, לרוב נקי ולעיתים מחומם. צבעים, אופטיקה, אבנים דומות, התאמה לטבעת וניקוי בטוח.",
    lede: "מורגנייט הוא הזן הוורוד עד הוורוד־כתמתם של הבריל, וצבעו בא ממנגן. כמו האקוומרין, הוא בדרך כלל נקי, בקשיות 7.5–8 בסולם מוס, ומופיע בגדלים נדיבים. הצבע שלו עדין: רוב האבנים בהירות, ורבות מהן מחוממות כדי להסיר רכיב צהבהב ולהשאיר ורוד טהור יותר.",
    id: [
      "את שמה קיבלה האבן ב־1911 מהגמולוג ג'ורג' פ. קונץ מטיפאני, על שם הבנקאי ג'. פ. מורגן, אספן גדול של אבני חן. זהו אותו מין כמו אמרלד ואקוומרין; רק יסוד הקורט שונה.",
      "גבישי מורגנייט גדלים לעיתים קרובות גדולים ונקיים, ולכן אבנים נקיות לעין הן הנורמה, וגדלים גדולים נגישים במחירם יחסית לרוב האבנים הוורודות."
    ],
    origins: "ברזיל, מדגסקר, אפגניסטן, מוזמביק, נמיביה וארצות הברית (קליפורניה).",
    colour: ["המורגנייט נע מוורוד חיוור ועד סלמון ואפרסק. הרוויה בדרך כלל נמוכה, ולכן הצבע מתחזק עם הגודל; אבן של פחות מקראט עשויה להיראות כמעט חסרת צבע. הטעם מכריע בין ורוד טהור לבין גווני האפרסק החמים שהפכו לאופנתיים; אף אחד מהם אינו פגם."],
    colours: [["ורוד", "ורוד טהור וקריר; לרוב תוצאה של חימום.", "#e0a2bc"], ["אפרסק", "ורוד חם עם כתום; לעיתים קרובות ללא טיפול.", "#e8aa98"], ["סלמון", "ורוד־כתמתם עמוק יותר, רווי יותר ופחות נפוץ.", "#e08a76"]],
    optics: ["למורגנייט מקדם שבירה מעט גבוה יותר (<bdi>1.583–1.590</bdi>) מלאמרלד ולאקוומרין, ואותה נפיצה נמוכה (<bdi>0.014</bdi>). הוא דיכרואי חלש עד בינוני, ורוד חיוור וורוד־כחלחל, ולכן הכיוון משפיע על עומק הצבע מלמעלה."],
    dur: ["בקשיות 7.5–8 מורגנייט עומד היטב בשריטות, וצבעו יציב באור. כמו כל בריל, יש להגן עליו ממכות חזקות ומחום."],
    trtIntro: ["חימום הוא הטיפול הרגיל; הוא יציב ובדרך כלל אינו ניתן לזיהוי."],
    trt: [["חימום", "c", "מסיר צהוב או כתום והופך אפרסק לוורוד. קבוע."],
      ["הקרנה", "o", "עשויה להעמיק ורוד בחומר מסוים; לעיתים מלווה בחימום."],
      ["מילוי סדקים", "r", "לפי <bdi>GIA</bdi> הדבר נדיר; אבנים כאלה צריכות רק מים פושרים וסבון."]],
    syn: "בריל ורוד סינתטי גודל בשיטה הידרותרמית, אך הוא נדיר בתכשיטים.",
    sim: "זכוכית ורודה, קורונדום וספינל סינתטיים וזירקוניה מעוקבת בוורוד או באפרסק נמכרים כתחליפים. קונזייט, טופז ורוד וספיר ורוד הן אבנים טבעיות בצבע דומה, וכל אחת בעלת תכונות שונות.",
    tell: "רפרקטומטר מפריד מורגנייט (כ־<bdi>1.58–1.59</bdi>) מספיר ורוד (<bdi>1.76</bdi>), מטופז (<bdi>1.62</bdi>) ומקונזייט (כ־<bdi>1.66</bdi>). בקשו גילוי בכתב של סוג האבן; לאבן משמעותית, תעודת מעבדה.",
    wear: ["מורגנייט פופולרי בטבעות אירוסין, ואפשר לענוד אותו מדי יום בשיבוץ מגן ובזהירות. מאחר שצבעו בהיר, שומן מעמעם אותו מהר: ניקוי קבוע שומר על זוהרו. זהב אדום מחמיא לגווני האפרסק; מתכות לבנות מקררות אותם."],
    care: ["לפי <bdi>GIA</bdi>: מים פושרים וסבון תמיד בטוחים. מנקים אולטרסוניים וקיטור בטוחים לרוב, אלא אם יש באבן תכלילים נוזליים, סדקים או מילוי סדקים. הימנעו מחום."],
    anniv: null,
    lore: ["מורגנייט אינו מופיע ברשימות אבני החודש המסורתיות או המודרניות, ואין לו יום נישואים מסורתי. המסורת שלו חדשה: שמו, שניתן ב־1911, מכבד אספן ולא אגדה."],
    faq: [["למה המורגנייט שלי אפרסקי יותר מוורוד?", "מורגנייט ללא חימום מכיל לעיתים קרובות רכיב צהבהב. החימום מסיר אותו; קונים רבים מעדיפים כיום את גווני האפרסק החמים, והבחירה היא עניין של טעם."],
      ["מורגנייט עמיד מספיק לטבעת אירוסין?", "הוא קשה (7.5–8) ובדרך כלל נקי, ולכן אפשר לענוד אותו מדי יום בשיבוץ מגן. הוא פחות עמיד לשבר מספיר; הימנעו ממכות חזקות."],
      ["מורגנייט דוהה?", "לא. לפי <bdi>GIA</bdi> צבעו יציב באור. הימנעו מחום, שעלול להשפיע על הצבע."],
      ["למה המורגנייט שלי נראה עמום?", "אבנים בהירות מראות שומני עור וקרם מהר. מים פושרים, סבון ומברשת רכה מחזירים את הזוהר."]],
    cta: "מורגנייט ורוד ומורגנייט אפרסקי נראים שונים מאוד על היד ובמתכות שונות. מומחה יכול להראות את שניהם."
  }
};
SRC.morganite = [G("morganite", "Morganite"), GC("morganite", "Morganite"), S_TRT, S_DISP];

C.spinel = {
  en: {
    title: "Spinel: The Stone Mistaken for Ruby, Explained | SILAVU",
    desc: "Spinel is 8 on the Mohs scale, singly refractive and usually untreated, in red, pink, blue and grey. History, optics, synthetics, jewellery and cleaning.",
    lede: "Spinel is a magnesium aluminium oxide that occurs in red, pink, orange, purple, blue and grey. At 8 on the Mohs scale with good toughness it wears very well, and fine spinel is usually untreated, which is unusual among coloured stones. For centuries red spinel was mistaken for ruby; several of history’s famous “rubies” are spinel.",
    id: [
      "Chromium gives red and pink spinel; iron gives blue, violet and grey; cobalt produces a rare, vivid blue. Spinel crystallises in the cubic system, so it is singly refractive: it has no pleochroism and shows the same colour in every direction.",
      "Spinel and ruby often form in the same deposits, which is how the confusion began. The Black Prince’s Ruby in the British Imperial State Crown and the Timur Ruby are both red spinels."
    ],
    origins: "Myanmar (Mogok), Sri Lanka, Tanzania (Mahenge, known for vivid pink to red), Vietnam (Luc Yen), Tajikistan (the historic Badakhshan source) and Madagascar.",
    colour: ["The most valued spinels are a pure, vivid red and the intense hot pink found at Mahenge; cobalt blue is rarer still. Softer lavender, grey and purple spinels are increasingly appreciated and remain comparatively affordable."],
    colours: [["Red", "Chromium red, from pure red to slightly orange.", "#b81434"], ["Hot pink", "Vivid, almost fluorescent pink.", "#df2c6c"], ["Cobalt blue", "A rare, saturated blue coloured by cobalt.", "#2c52cc"], ["Lavender grey", "Soft, cool and understated.", "#9a92b8"]],
    optics: ["Spinel’s refractive index is about 1.718 (it varies slightly with composition), giving good brilliance, and its dispersion (0.020) is a little higher than corundum’s, adding a lively scintillation. Being singly refractive, it shows no doubling and no pleochroism."],
    dur: ["At 8 on the Mohs scale, with good toughness and no significant cleavage, spinel is among the most practical coloured stones for daily wear. It is stable to light and chemicals; GIA notes that high heat can fade some colours."],
    trtIntro: ["Most spinel is untreated, and fine stones are expected to be so. Heat treatment does occur and can usually be detected by a laboratory."],
    trt: [["Heat", "o", "Used to alter colour; stable in normal wear. A laboratory can usually detect it, and it lowers value."],
      ["Fracture filling", "r", "Rare. GIA notes the filler can alter over time."]],
    syn: "Synthetic spinel is grown by flame fusion and by flux methods. Flame-fusion spinel is cheap and was long used to imitate other gems, notably aquamarine and blue zircon; flux-grown red and pink spinel imitates fine natural spinel.",
    sim: "Glass imitates spinel. Ruby, pink sapphire, garnet and tanzanite are natural stones that can look similar; separating them is a job for instruments.",
    tell: "A refractometer and a polariscope separate spinel (singly refractive, about 1.718) from ruby and sapphire (doubly refractive, 1.76–1.77). Natural and synthetic spinel are separated by inclusions and laboratory testing.",
    wear: ["Spinel suits every form of jewellery, including engagement and eternity rings worn every day."],
    care: ["GIA: warm soapy water is always safe. Ultrasonic and steam cleaners are usually acceptable, but fractures make them risky. Fracture-filled stones should be cleaned only with warm soapy water or a damp cloth."],
    anniv: "22nd",
    lore: ["Spinel was added as a birthstone for August in 2016, alongside peridot and sardonyx, and is traditionally given for the 22nd wedding anniversary. Its long career as a royal “ruby” is part of its charm."],
    faq: [["Is spinel a cheap substitute for ruby?", "No. Spinel is a separate, natural gem with its own value; fine red spinel can be expensive. Synthetic spinel, on the other hand, is inexpensive and has been used to imitate many gems."],
      ["Is spinel usually treated?", "Fine spinel is usually untreated. Heating occurs and is normally detectable; it should be disclosed."],
      ["Is spinel durable enough for an engagement ring?", "Yes. At 8 on the Mohs scale with good toughness, it is one of the best coloured stones for daily wear."],
      ["Why are some famous rubies actually spinels?", "Spinel and ruby occur together and look alike. Before modern gemmology, any red stone of quality was called ruby."]],
    cta: "Spinel’s red, pink and cobalt blue are among the most vivid colours in gemstones. A specialist can show fine examples alongside ruby and sapphire."
  },
  he: {
    title: "ספינל: האבן שנחשבה לרובי, מוסברת | SILAVU",
    desc: "ספינל בקשיות 8, בעל שבירה יחידה ולרוב ללא טיפול, באדום, בוורוד, בכחול ובאפור. היסטוריה, אופטיקה, סינתטיים, תכשיטים וניקוי.",
    lede: "ספינל הוא תחמוצת מגנזיום ואלומיניום, המופיעה באדום, בוורוד, בכתום, בסגול, בכחול ובאפור. בקשיות 8 בסולם מוס ובעמידות טובה לשבר הוא מחזיק מעמד היטב, וספינל משובח בדרך כלל אינו מטופל, דבר נדיר בין האבנים הצבעוניות. במשך מאות שנים ספינל אדום נחשב לרובי; כמה מה״רובי״ המפורסמים בהיסטוריה הם ספינל.",
    id: [
      "כרום נותן לספינל אדום וורוד; ברזל נותן כחול, סגול ואפור; קובלט יוצר כחול עז ונדיר. הספינל מתגבש במערכת הקובית, ולכן יש לו שבירה יחידה: אין לו פלאוכרואיזם, והוא מראה את אותו הצבע בכל כיוון.",
      "ספינל ורובי נוצרים לעיתים קרובות באותם מרבצים, ומשם החל הבלבול. ״הרובי של הנסיך השחור״ שבכתר המדינה הבריטי ו״רובי טימור״ הם שניהם ספינלים אדומים."
    ],
    origins: "מיאנמר (מוגוק), סרי לנקה, טנזניה (מהנגה, הידועה בוורוד עז עד אדום), וייטנאם (לוק יין), טג'יקיסטן (מקור בדח'שאן ההיסטורי) ומדגסקר.",
    colour: ["הספינלים המוערכים ביותר הם אדום טהור ועז והוורוד הלוהט של מהנגה; כחול קובלט נדיר עוד יותר. ספינלים רכים יותר, לבנדר, אפור וסגול, זוכים להערכה גוברת ועדיין נגישים במחירם יחסית."],
    colours: [["אדום", "אדום כרום, מאדום טהור ועד מעט כתום.", "#b81434"], ["ורוד עז", "ורוד חי, כמעט פלואורסצנטי.", "#df2c6c"], ["כחול קובלט", "כחול רווי ונדיר שצבעו מקובלט.", "#2c52cc"], ["אפור־לבנדר", "רך, קריר ומאופק.", "#9a92b8"]],
    optics: ["מקדם השבירה של הספינל הוא כ־<bdi>1.718</bdi> (משתנה מעט לפי ההרכב), ומעניק ברק טוב, והנפיצה שלו (<bdi>0.020</bdi>) מעט גבוהה מזו של הקורונדום ומוסיפה נצנוץ חי. מאחר שיש לו שבירה יחידה, אין בו הכפלה ואין פלאוכרואיזם."],
    dur: ["בקשיות 8, בעמידות טובה וללא ביקוע משמעותי, ספינל הוא מהאבנים הצבעוניות המעשיות ביותר לשימוש יומיומי. הוא יציב לאור ולכימיקלים; <bdi>GIA</bdi> מציין שחום גבוה עלול להדהות צבעים מסוימים."],
    trtIntro: ["רוב הספינל אינו מטופל, ומאבנים משובחות מצופה שלא יהיו מטופלות. טיפול בחום קיים, ומעבדה יכולה בדרך כלל לזהות אותו."],
    trt: [["חימום", "o", "משמש לשינוי הצבע; יציב בשימוש רגיל. מעבדה יכולה בדרך כלל לזהות אותו, והוא מוריד מהערך."],
      ["מילוי סדקים", "r", "נדיר. <bdi>GIA</bdi> מציין שחומר המילוי עלול להשתנות עם הזמן."]],
    syn: "ספינל סינתטי מגודל בהתכה בלהבה ובשיטות פלוקס. ספינל מהתכה בלהבה זול, ושימש זמן רב לחיקוי אבנים אחרות, בעיקר אקוומרין וזירקון כחול; ספינל אדום וורוד מגידול פלוקס מחקה ספינל טבעי משובח.",
    sim: "זכוכית מחקה ספינל. רובי, ספיר ורוד, גרנט וטנזנייט הן אבנים טבעיות שעשויות להיראות דומות; ההפרדה ביניהן היא עבודה למכשירים.",
    tell: "רפרקטומטר ופולריסקופ מפרידים ספינל (שבירה יחידה, כ־<bdi>1.718</bdi>) מרובי ומספיר (שבירה כפולה, <bdi>1.76–1.77</bdi>). ספינל טבעי וסינתטי מופרדים לפי תכלילים ובדיקות מעבדה.",
    wear: ["ספינל מתאים לכל צורה של תכשיט, כולל טבעות אירוסין וטבעות איטרניטי שנענדות כל יום."],
    care: ["לפי <bdi>GIA</bdi>: מים פושרים וסבון תמיד בטוחים. מנקים אולטרסוניים וקיטור מקובלים בדרך כלל, אבל סדקים הופכים אותם למסוכנים. אבנים ממולאות סדקים יש לנקות במים פושרים וסבון או במטלית לחה בלבד."],
    anniv: "22",
    lore: ["ספינל נוסף כאבן חודש לאוגוסט ב־2016, לצד הפרידוט והסרדוניקס, והוא ניתן באופן מסורתי ביום הנישואים ה־22. הקריירה הארוכה שלו כ״רובי״ מלכותי היא חלק מקסמו."],
    faq: [["ספינל הוא תחליף זול לרובי?", "לא. ספינל הוא אבן חן טבעית נפרדת בעלת ערך משלה; ספינל אדום משובח עשוי להיות יקר. ספינל סינתטי, לעומת זאת, זול ושימש לחיקוי אבנים רבות."],
      ["ספינל בדרך כלל מטופל?", "ספינל משובח בדרך כלל אינו מטופל. חימום קיים ובדרך כלל ניתן לזיהוי; יש לגלות אותו."],
      ["ספינל עמיד מספיק לטבעת אירוסין?", "כן. בקשיות 8 ובעמידות טובה, זו אחת האבנים הצבעוניות הטובות ביותר לשימוש יומיומי."],
      ["למה כמה רובי מפורסמים הם בעצם ספינלים?", "ספינל ורובי מופיעים יחד ונראים דומים. לפני הגמולוגיה המודרנית, כל אבן אדומה איכותית נקראה רובי."]],
    cta: "האדום, הוורוד והכחול קובלט של הספינל הם מהצבעים החיים ביותר באבני חן. מומחה יכול להראות דוגמאות משובחות לצד רובי וספיר."
  }
};
SRC.spinel = [G("spinel", "Spinel"), GC("spinel", "Spinel"), "GIA, “August Birthstones” (gia.edu/birthstones/august-birthstones)", S_DISP];

C.alexandrite = {
  en: {
    title: "Alexandrite: The Colour-Change Gem, Explained | SILAVU",
    desc: "Alexandrite is colour-change chrysoberyl: bluish green in daylight, purplish red in incandescent light. Hardness 8.5, synthetics, look-alikes and care.",
    lede: "Alexandrite is the colour-change variety of chrysoberyl: bluish green to green in daylight and purplish red to red under incandescent light. At 8.5 on the Mohs scale with excellent toughness, it is one of the most durable gems, and it is usually untreated. Fine natural alexandrite with a strong change is rare; much of what is sold under the name is synthetic or imitation.",
    id: [
      "Chrysoberyl is a beryllium aluminium oxide. In alexandrite, a little chromium creates an absorption band in the yellow part of the spectrum, leaving two windows: one in the blue-green, one in the red. Daylight, rich in blue, tips the balance to green; incandescent light and candlelight, rich in red, tip it to red. Use the light switch on the viewer to see the principle.",
      "Its quality is judged mostly by the strength of the change, often estimated as a percentage, and by how attractive the two colours are. A change from bluish green to purplish red is classic; a weak change to brownish tones is less valued."
    ],
    origins: "Russia (the Ural Mountains, discovered in the 1830s), Sri Lanka, Brazil (Minas Gerais), East Africa (Tanzania), India and Madagascar.",
    colour: ["The ideal is a vivid bluish green in daylight and a pure purplish red in incandescent light, with little brown or grey in either. Stones from different deposits differ: Russian and Brazilian material is often admired for its distinct change."],
    colours: [["Daylight: bluish green", "The colour in daylight or under daylight-balanced LEDs.", "#2e7a62"], ["Incandescent: purplish red", "The colour by lamplight or candlelight.", "#8a2a62"], ["Cat’s-eye alexandrite", "A chatoyant cabochon combining colour change with a sharp line of light.", "#5a6a4a"]],
    optics: ["Alexandrite’s refractive index (1.746–1.755) gives it good brilliance; its dispersion (0.015) is low. It is strongly trichroic, showing green, orange and purplish red in different crystal directions, so cutting has to balance the face-up colour with the change."],
    dur: ["Alexandrite is 8.5 on the Mohs scale, with excellent toughness and no cleavage, and is stable under normal wearing conditions. It is one of the best choices for a coloured stone worn every day."],
    trtIntro: ["GIA notes that alexandrite is usually not treated, although stones may have fractures."],
    trt: [["Fracture filling", "o", "Occasionally used to improve the look of fractured stones. Such stones should be cleaned only with warm soapy water."],
      ["Heat or other colour treatments", "r", "Not normally applied; the colour change is natural."]],
    syn: "Synthetic alexandrite has been grown since the 1970s by flux, Czochralski pulling and floating-zone methods. It is true chrysoberyl and shows a genuine colour change, often stronger than in natural stones.",
    sim: "Synthetic colour-change corundum (sapphire) and synthetic colour-change spinel have been sold as alexandrite for decades, especially in older jewellery; colour-change glass also exists. Their change is usually from greyish blue or violet to purple rather than from green to red.",
    tell: "Natural and synthetic alexandrite are separated by inclusions and laboratory testing; imitations by their refractive index and other properties. Because so many “alexandrites” are synthetic or imitation, a laboratory report is essential for any important stone.",
    wear: ["Alexandrite suits every kind of jewellery, including rings worn every day. Choose a setting that lets light reach the stone from above and the side so both colours can be seen."],
    care: ["GIA: warm soapy water is always safe. Ultrasonic and steam cleaners are usually safe. Fracture-filled stones should only be cleaned with warm soapy water."],
    anniv: "55th",
    lore: ["Alexandrite is a birthstone for June, with pearl and moonstone, and the gem of the 55th wedding anniversary. It is said to have been named after the future Tsar Alexander II of Russia; the details of the story vary between accounts."],
    faq: [["Why does alexandrite change colour?", "Chromium absorbs yellow light and leaves two windows of transmission, in the blue-green and in the red. Light rich in blue (daylight) makes it look green; light rich in red (incandescent) makes it look red."],
      ["Is my vintage alexandrite real?", "Possibly not. Synthetic colour-change sapphire and spinel were widely sold as alexandrite. A gemmologist can identify it quickly."],
      ["Does alexandrite change colour under LED light?", "It depends on the LED. Warm-white LEDs push it towards red, cool daylight LEDs towards green; many LEDs give an intermediate colour."],
      ["Is alexandrite good for an engagement ring?", "Yes. It is 8.5 on the Mohs scale with excellent toughness and wears very well every day."]],
    cta: "Alexandrite has to be seen in two lights to be understood. A private viewing can show a stone in daylight and by lamplight."
  },
  he: {
    title: "אלכסנדרייט: אבן מחליפת הצבע, מוסברת | SILAVU",
    desc: "אלכסנדרייט הוא כריזובריל מחליף צבע: ירוק־כחלחל באור יום, אדום־סגלגל באור נורת להט. קשיות 8.5, אבנים סינתטיות, חיקויים ותחזוקה.",
    lede: "אלכסנדרייט הוא הזן מחליף הצבע של הכריזובריל: ירוק־כחלחל עד ירוק באור יום, ואדום־סגלגל עד אדום באור נורת להט. בקשיות 8.5 בסולם מוס ובעמידות מצוינת לשבר, הוא מהאבנים העמידות ביותר, ובדרך כלל אינו מטופל. אלכסנדרייט טבעי משובח עם החלפה חזקה נדיר; חלק גדול ממה שנמכר בשם הזה סינתטי או חיקוי.",
    id: [
      "כריזובריל הוא תחמוצת בריליום ואלומיניום. באלכסנדרייט, מעט כרום יוצר פס בליעה בחלק הצהוב של הספקטרום ומשאיר שני חלונות: אחד בכחול־ירוק ואחד באדום. אור יום, עשיר בכחול, מטה את הכף לירוק; אור נורת להט ואור נר, עשירים באדום, מטים אותה לאדום. נסו את מתג התאורה בהדמיה כדי לראות את העיקרון.",
      "האיכות נשפטת בעיקר לפי עוצמת ההחלפה, שלעיתים מוערכת באחוזים, ולפי היופי של שני הצבעים. מעבר מירוק־כחלחל לאדום־סגלגל הוא הקלאסי; מעבר חלש לגוונים חומים מוערך פחות."
    ],
    origins: "רוסיה (הרי אורל, התגלה בשנות ה־30 של המאה ה־19), סרי לנקה, ברזיל (מינאס ז'ראיס), מזרח אפריקה (טנזניה), הודו ומדגסקר.",
    colour: ["האידיאל הוא ירוק־כחלחל חי באור יום ואדום־סגלגל טהור באור נורת להט, עם מעט חום או אפור בכל אחד מהם. אבנים ממרבצים שונים נבדלות: חומר מרוסיה ומברזיל זוכה להערכה בזכות ההחלפה הברורה."],
    colours: [["אור יום: ירוק־כחלחל", "הצבע באור יום או בתאורת לד מאוזנת לאור יום.", "#2e7a62"], ["נורת להט: אדום־סגלגל", "הצבע באור מנורה או נר.", "#8a2a62"], ["אלכסנדרייט עין חתול", "קבושון בעל אפקט עין חתול, המשלב החלפת צבע עם קו אור חד.", "#5a6a4a"]],
    optics: ["מקדם השבירה של האלכסנדרייט (<bdi>1.746–1.755</bdi>) מעניק לו ברק טוב; הנפיצה שלו (<bdi>0.015</bdi>) נמוכה. הוא טריכרואי חזק, ומראה ירוק, כתום ואדום־סגלגל בכיווני גביש שונים, ולכן החיתוך צריך לאזן בין הצבע מלמעלה לבין ההחלפה."],
    dur: ["אלכסנדרייט הוא 8.5 בסולם מוס, בעל עמידות מצוינת לשבר וללא ביקוע, ויציב בתנאי ענידה רגילים. זו מהבחירות הטובות ביותר לאבן צבעונית שנענדת כל יום."],
    trtIntro: ["<bdi>GIA</bdi> מציין שאלכסנדרייט בדרך כלל אינו מטופל, אף שייתכנו בו סדקים."],
    trt: [["מילוי סדקים", "o", "משמש לעיתים לשיפור המראה של אבנים סדוקות. אבנים כאלה יש לנקות במים פושרים וסבון בלבד."],
      ["חימום או טיפולי צבע אחרים", "r", "אינם מקובלים; החלפת הצבע טבעית."]],
    syn: "אלכסנדרייט סינתטי מגודל מאז שנות ה־70 בשיטות פלוקס, משיכת צ'וכרלסקי ואזור צף. זהו כריזובריל אמיתי, והוא מראה החלפת צבע אמיתית, לעיתים חזקה יותר מאשר באבנים טבעיות.",
    sim: "קורונדום (ספיר) סינתטי מחליף צבע וספינל סינתטי מחליף צבע נמכרו כאלכסנדרייט במשך עשרות שנים, בעיקר בתכשיטים ישנים; קיימת גם זכוכית מחליפת צבע. ההחלפה שלהם היא בדרך כלל מכחול־אפרפר או סגול לסגול, ולא מירוק לאדום.",
    tell: "אלכסנדרייט טבעי וסינתטי מופרדים לפי תכלילים ובדיקות מעבדה; חיקויים לפי מקדם השבירה ותכונות אחרות. מאחר שכל כך הרבה ״אלכסנדרייטים״ סינתטיים או חיקויים, תעודת מעבדה חיונית לכל אבן חשובה.",
    wear: ["אלכסנדרייט מתאים לכל סוג של תכשיט, כולל טבעות שנענדות כל יום. בחרו שיבוץ שמאפשר לאור להגיע לאבן מלמעלה ומהצד, כדי ששני הצבעים ייראו."],
    care: ["לפי <bdi>GIA</bdi>: מים פושרים וסבון תמיד בטוחים. מנקים אולטרסוניים וקיטור בטוחים לרוב. אבנים ממולאות סדקים יש לנקות במים פושרים וסבון בלבד."],
    anniv: "55",
    lore: ["אלכסנדרייט הוא אבן חודש ליוני, לצד הפנינה ואבן הירח, ואבן יום הנישואים ה־55. מסופר שנקרא על שם הצאר העתידי אלכסנדר השני מרוסיה; פרטי הסיפור משתנים בין המקורות."],
    faq: [["למה אלכסנדרייט מחליף צבע?", "הכרום בולע אור צהוב ומשאיר שני חלונות העברה, בכחול־ירוק ובאדום. אור עשיר בכחול (אור יום) גורם לו להיראות ירוק; אור עשיר באדום (נורת להט) גורם לו להיראות אדום."],
      ["האלכסנדרייט הווינטג' שלי אמיתי?", "ייתכן שלא. ספיר וספינל סינתטיים מחליפי צבע נמכרו בהיקף רחב כאלכסנדרייט. גמולוג יכול לזהות זאת במהירות."],
      ["אלכסנדרייט מחליף צבע באור לד?", "זה תלוי בלד. לד לבן חם מטה אותו לאדום, לד קר בגוון אור יום לירוק; לדים רבים נותנים צבע ביניים."],
      ["אלכסנדרייט מתאים לטבעת אירוסין?", "כן. הוא 8.5 בסולם מוס, בעל עמידות מצוינת לשבר, ומחזיק היטב בשימוש יומיומי."]],
    cta: "את האלכסנדרייט צריך לראות בשני סוגי אור כדי להבין אותו. צפייה פרטית יכולה להראות אבן באור יום ובאור מנורה."
  }
};
SRC.alexandrite = [G("alexandrite", "Alexandrite"), GC("alexandrite", "Alexandrite"), S_TRT, S_DISP];

C.tanzanite = {
  en: {
    title: "Tanzanite: Trichroism, Durability and Care | SILAVU",
    desc: "Tanzanite is blue-violet zoisite from one small area of Tanzania. Strongly trichroic, 6–7 Mohs, routinely heated: how to wear it and why never ultrasonic.",
    lede: "Tanzanite is the blue to violet variety of the mineral zoisite, found in commercial quantities only in the Merelani Hills of northern Tanzania. It is strongly trichroic, showing blue, violet and a third colour as it turns, and almost all of it is heated. At 6–7 on the Mohs scale, with fair to poor toughness and one direction of cleavage, it needs more care than most gems.",
    id: [
      "Zoisite is a calcium aluminium silicate; traces of vanadium give tanzanite its colour. Gem-quality blue zoisite was identified in 1967 near Arusha and introduced to the jewellery market under the name tanzanite.",
      "Because it comes from one small mining area, supply depends on a few square kilometres of ground. Larger stones of deep, saturated colour are the most valued."
    ],
    origins: "Merelani Hills, Manyara region, northern Tanzania: the only commercial source.",
    colour: ["Tanzanite ranges from a violetish blue to a bluish violet. The most valued stones are deeply saturated; lighter, lavender stones are more affordable. Its colour shifts with light: bluer under daylight-balanced light, more violet under incandescent light."],
    colours: [["Violetish blue", "The most sought-after: deep blue with a hint of violet.", "#4640b4"], ["Bluish violet", "Warmer and more purple; often the face-up colour of stones cut for weight.", "#5b3cb2"], ["Lavender", "Lighter, softer, more affordable.", "#9c8fd0"]],
    optics: ["Tanzanite’s refractive index is 1.691–1.700. Published dispersion values vary between references, from about 0.019 to 0.030; either way, fire is modest. Its defining optical trait is strong trichroism: three colours along three crystal directions. Heated stones show blue, violet and a purplish red; unheated ones often show a brownish yellow instead. Turn the stone in the viewer to see the colour move."],
    dur: ["GIA gives tanzanite a hardness of 6 to 7 and fair to poor toughness, with one direction of perfect cleavage: a sharp knock can split it. It is stable under normal wear, but very high temperatures and sudden temperature changes should be avoided, and some acids attack it."],
    trtIntro: ["Heat treatment is routine and stable. GIA notes it is used to modify colour, typically removing brownish tones to leave the blue and violet."],
    trt: [["Heat", "u", "Applied to almost all tanzanite. Permanent and generally accepted; it usually cannot be detected."],
      ["Coating", "r", "Thin coatings have been used to intensify colour. They are not permanent and can be scratched in normal wear."],
      ["Fracture filling", "r", "Uncommon; fillers can change in appearance over time."]],
    syn: "Synthetic tanzanite is not a significant factor in the market. The concern is imitation, not synthesis.",
    sim: "Synthetic forsterite, glass, synthetic corundum and YAG have been used to imitate tanzanite. Blue sapphire and iolite are natural stones that can look similar.",
    tell: "Tanzanite’s refractive index, strong trichroism and specific gravity separate it from imitations; synthetic forsterite, for example, shows strong doubling under magnification. Buy with written disclosure, and a laboratory report for important stones.",
    wear: ["Tanzanite is best in earrings, pendants and brooches, which are protected from knocks. A tanzanite ring is possible with a protective setting, such as a bezel or a design that sits low, and with the understanding that it is for careful or occasional wear rather than daily wear with the hands at work."],
    care: ["GIA: warm soapy water is always safe. Ultrasonic and steam cleaners are never recommended for tanzanite. Avoid sudden temperature changes, such as moving from a hot room into cold water."],
    anniv: "24th",
    lore: ["Tanzanite was added to the list of December birthstones in 2002, alongside zircon, turquoise and blue topaz, and is the gem of the 24th wedding anniversary. Its tradition is one of the youngest of any gem."],
    faq: [["Why does my tanzanite look more blue sometimes and more violet at other times?", "Partly trichroism, which shows different colours in different directions, and partly the light: daylight brings out the blue, incandescent light the violet."],
      ["Is tanzanite suitable for an engagement ring?", "With caution. It is softer than most ring stones and can split from a knock. A protective setting and careful wear are essential; many prefer it in earrings or a pendant."],
      ["Is all tanzanite heated?", "Almost all. Heating removes brownish tones; it is permanent and accepted, and usually cannot be detected."],
      ["Can I clean tanzanite in an ultrasonic?", "No. GIA says ultrasonic and steam cleaners are never recommended. Use warm soapy water and a soft brush."]],
    cta: "Tanzanite’s colour changes as it turns in the hand, more than almost any other gem. It is worth seeing in motion before choosing."
  },
  he: {
    title: "טנזנייט: טריכרואיזם, עמידות ותחזוקה | SILAVU",
    desc: "טנזנייט הוא זואיסיט כחול־סגול מאזור קטן אחד בטנזניה. טריכרואי חזק, קשיות 6–7, מחומם כשגרה: איך לענוד אותו ולמה לעולם לא אולטרסוני.",
    lede: "טנזנייט הוא הזן הכחול עד הסגול של המינרל זואיסיט, ונמצא בכמויות מסחריות רק בגבעות מרלני שבצפון טנזניה. הוא טריכרואי חזק, ומראה כחול, סגול וצבע שלישי כשמסובבים אותו, וכמעט כולו מחומם. בקשיות 6–7 בסולם מוס, בעמידות בינונית עד חלשה לשבר ובכיוון ביקוע אחד, הוא דורש יותר זהירות מרוב האבנים.",
    id: [
      "זואיסיט הוא סיליקט של סידן ואלומיניום; עקבות של ונדיום מעניקים לטנזנייט את צבעו. זואיסיט כחול באיכות אבן חן זוהה ב־1967 ליד ארושה, והוצג לשוק התכשיטים בשם טנזנייט.",
      "מאחר שהוא מגיע מאזור כרייה קטן אחד, ההיצע תלוי בכמה קילומטרים רבועים של קרקע. אבנים גדולות בצבע עמוק ורווי הן המוערכות ביותר."
    ],
    origins: "גבעות מרלני, אזור מניארה, צפון טנזניה: המקור המסחרי היחיד.",
    colour: ["הטנזנייט נע מכחול־סגלגל ועד סגול־כחלחל. האבנים המוערכות ביותר רוויות מאוד; אבנים בהירות יותר, בגוון לבנדר, נגישות יותר במחירן. הצבע משתנה עם האור: כחול יותר באור מאוזן לאור יום, סגול יותר באור נורת להט."],
    colours: [["כחול־סגלגל", "המבוקש ביותר: כחול עמוק עם נגיעה של סגול.", "#4640b4"], ["סגול־כחלחל", "חם וסגול יותר; לעיתים קרובות הצבע מלמעלה של אבנים שנחתכו לשמירת משקל.", "#5b3cb2"], ["לבנדר", "בהיר ורך יותר, נגיש יותר במחירו.", "#9c8fd0"]],
    optics: ["מקדם השבירה של הטנזנייט הוא <bdi>1.691–1.700</bdi>. ערכי הנפיצה שפורסמו שונים בין המקורות, מכ־<bdi>0.019</bdi> ועד <bdi>0.030</bdi>; בכל מקרה, האש צנועה. התכונה האופטית המגדירה אותו היא טריכרואיזם חזק: שלושה צבעים לאורך שלושה כיווני גביש. אבנים מחוממות מראות כחול, סגול ואדום־סגלגל; אבנים ללא חימום מראות לעיתים קרובות צהוב־חום במקום. סובבו את האבן בהדמיה כדי לראות את הצבע זז."],
    dur: ["<bdi>GIA</bdi> מעניק לטנזנייט קשיות של 6 עד 7 ועמידות בינונית עד חלשה לשבר, עם כיוון ביקוע מושלם אחד: מכה חדה עלולה לפצל אותו. הוא יציב בענידה רגילה, אבל יש להימנע מטמפרטורות גבוהות מאוד ומשינויי טמפרטורה פתאומיים, וחומצות מסוימות פוגעות בו."],
    trtIntro: ["טיפול בחום הוא שגרה, והוא יציב. <bdi>GIA</bdi> מציין שהוא משמש לשינוי הצבע, ובדרך כלל מסיר גוונים חומים ומשאיר את הכחול והסגול."],
    trt: [["חימום", "u", "כמעט כל הטנזנייט עובר אותו. קבוע ומקובל; בדרך כלל אינו ניתן לזיהוי."],
      ["ציפוי", "r", "ציפויים דקים שימשו להעמקת הצבע. הם אינם קבועים ועלולים להישרט בענידה רגילה."],
      ["מילוי סדקים", "r", "לא נפוץ; חומרי מילוי עלולים להשתנות במראם עם הזמן."]],
    syn: "טנזנייט סינתטי אינו גורם משמעותי בשוק. החשש הוא מחיקוי, לא מסינתזה.",
    sim: "פורסטריט סינתטי, זכוכית, קורונדום סינתטי ו־<bdi>YAG</bdi> שימשו לחיקוי טנזנייט. ספיר כחול ואיוליט הן אבנים טבעיות שעשויות להיראות דומות.",
    tell: "מקדם השבירה, הטריכרואיזם החזק והמשקל הסגולי מפרידים טנזנייט מחיקויים; פורסטריט סינתטי, למשל, מראה הכפלה חזקה בהגדלה. קנו עם גילוי בכתב, ולאבנים חשובות עם תעודת מעבדה.",
    wear: ["טנזנייט מתאים ביותר לעגילים, לתליונים ולסיכות, שמוגנים ממכות. טבעת טנזנייט אפשרית בשיבוץ מגן, כמו מסגרת סגורה או עיצוב נמוך, ובהבנה שהיא לענידה זהירה או לאירועים, לא לשימוש יומיומי עם ידיים עובדות."],
    care: ["לפי <bdi>GIA</bdi>: מים פושרים וסבון תמיד בטוחים. מנקים אולטרסוניים וקיטור לעולם אינם מומלצים לטנזנייט. הימנעו משינויי טמפרטורה פתאומיים, כמו מעבר מחדר חם למים קרים."],
    anniv: "24",
    lore: ["טנזנייט נוסף לרשימת אבני החודש של דצמבר ב־2002, לצד זירקון, טורקיז וטופז כחול, והוא אבן יום הנישואים ה־24. המסורת שלו היא מהצעירות מבין כל אבני החן."],
    faq: [["למה הטנזנייט שלי נראה לפעמים כחול יותר ולפעמים סגול יותר?", "בחלקו בגלל הטריכרואיזם, שמראה צבעים שונים בכיוונים שונים, ובחלקו בגלל האור: אור יום מבליט את הכחול, אור נורת להט את הסגול."],
      ["טנזנייט מתאים לטבעת אירוסין?", "בזהירות. הוא רך מרוב אבני הטבעות ועלול להתפצל ממכה. שיבוץ מגן וענידה זהירה הם הכרח; רבים מעדיפים אותו בעגילים או בתליון."],
      ["כל הטנזנייט מחומם?", "כמעט כולו. החימום מסיר גוונים חומים; הוא קבוע ומקובל, ובדרך כלל אינו ניתן לזיהוי."],
      ["אפשר לנקות טנזנייט במכשיר אולטרסוני?", "לא. לפי <bdi>GIA</bdi> מנקים אולטרסוניים וקיטור לעולם אינם מומלצים. השתמשו במים פושרים, בסבון ובמברשת רכה."]],
    cta: "צבעו של הטנזנייט משתנה כשהוא מסתובב ביד, יותר כמעט מכל אבן אחרת. כדאי לראות אותו בתנועה לפני שבוחרים."
  }
};
SRC.tanzanite = [G("tanzanite", "Tanzanite"), GC("tanzanite", "Tanzanite"), S_TRT, S_US, "Tanzanite dispersion: published values differ (about 0.019 to 0.030), as summarised in mineralogical references; GIA’s pages give none", "GIA, “December Birthstones” (gia.edu/birthstones/december-birthstones)"];

C.tourmaline = {
  en: {
    title: "Tourmaline: Colours, Paraíba and Care Guide | SILAVU",
    desc: "Tourmaline comes in more colours than any other gem: rubellite, Paraíba, indicolite, green. Hardness 7–7.5, strong pleochroism, treatments and care.",
    lede: "Tourmaline is a group of complex boron silicates that occurs in more colours than any other gem family: pink and red (rubellite), blue (indicolite), green, the neon blue-green of copper-bearing Paraíba, and stones with two or three colours in one crystal. It is 7–7.5 on the Mohs scale with fair toughness, and it should never go in an ultrasonic or steam cleaner.",
    id: [
      "Most gem tourmaline is the species elbaite; others include liddicoatite, dravite and uvite. Small changes in chemistry produce the enormous range of colour, often zoned within one crystal: watermelon tourmaline is pink at the core and green at the rim.",
      "Paraíba tourmaline is copper-bearing elbaite, first found in the Brazilian state of Paraíba in the late 1980s, with an electric, almost glowing blue to green. Similar copper-bearing tourmaline has since been found in Nigeria and Mozambique; the trade generally accepts the name for copper-bearing material from any source, with the origin stated."
    ],
    origins: "Brazil, Nigeria, Mozambique, Afghanistan, Madagascar, Namibia, Sri Lanka and the United States (California and Maine).",
    colour: ["Value depends heavily on the variety: Paraíba is among the most expensive coloured stones per carat; fine rubellite and indicolite command strong prices; green tourmaline is more accessible. In every colour, saturation and the absence of a dark, closed look matter most."],
    colours: [["Rubellite", "Pink to red, often with inclusions.", "#c0285c"], ["Paraíba", "Copper-bearing neon blue to green.", "#16b8bc"], ["Indicolite", "Blue to greenish blue, often dark.", "#1f6488"], ["Green", "Forest to mint green; the most widely available.", "#2f7d3f"]],
    optics: ["Tourmaline’s refractive index is 1.624–1.644, with high birefringence (0.018–0.040), so facet edges can look doubled under a loupe. Dispersion is low (0.017). Pleochroism is strong: looking down the length of the crystal the colour is much darker, sometimes nearly black. Cutters therefore usually lay the table along the crystal’s length. Turn the stone in the viewer to see the darker direction."],
    dur: ["Tourmaline is 7–7.5 on the Mohs scale, with toughness that GIA rates as fair. It is generally stable to light and chemicals, but heat can damage it: it can change colour, and rapid temperature changes can crack it."],
    trtIntro: ["GIA names heating and irradiation as the two most important tourmaline treatments."],
    trt: [["Heat", "c", "Lightens dark green and blue stones and can improve Paraíba colour. Permanent and difficult to detect."],
      ["Irradiation", "c", "Intensifies pink and red. The colour can fade with heat or strong light."],
      ["Fracture filling", "o", "Used on included stones, especially rubellite. Must be disclosed."]],
    syn: "Synthetic tourmaline has been produced experimentally but is not commercially significant.",
    sim: "Glass imitates tourmaline, and some other natural stones resemble certain colours: apatite and copper-bearing glass can look like Paraíba, for example.",
    tell: "Tourmaline’s refractive index and high birefringence identify it. Copper content in Paraíba tourmaline, and its origin, need laboratory analysis; for any Paraíba of importance, a report is essential.",
    wear: ["Tourmaline suits pendants, earrings and rings; for daily rings choose a protective setting and avoid hard knocks. Long, elegant step-cut stones are typical because of the crystal’s shape."],
    care: ["GIA: warm soapy water is the best method. Ultrasonic and steam cleaners are not recommended. Avoid heat and sudden temperature changes."],
    anniv: "8th",
    lore: ["Tourmaline is a birthstone for October, with opal, and the gem of the 8th wedding anniversary. When warmed it becomes electrically charged and attracts dust and ash; Dutch traders are said to have used it to clean their pipes."],
    faq: [["What makes Paraíba tourmaline special?", "Copper, which produces an intense neon blue to green no other tourmaline shows. It is rare, especially in larger sizes, and among the most expensive coloured stones."],
      ["Why does my tourmaline look dark from one side?", "Strong pleochroism: along the crystal’s length the colour is much darker. A good cutter orients the stone so the face-up colour is open and lively."],
      ["Can tourmaline go in an ultrasonic?", "No. GIA recommends warm soapy water; ultrasonic and steam cleaners are not recommended."],
      ["Is tourmaline durable enough for a ring?", "Yes, with some care. It is reasonably hard but only fairly tough, so a protective setting is wise for daily wear."]],
    cta: "Tourmaline’s range is best appreciated in person, where pink, blue, green and Paraíba can be compared in the same light."
  },
  he: {
    title: "טורמלין: צבעים, פראיבה ומדריך תחזוקה | SILAVU",
    desc: "טורמלין מופיע ביותר צבעים מכל אבן אחרת: רובלייט, פראיבה, אינדיקולייט, ירוק. קשיות 7–7.5, פלאוכרואיזם חזק, טיפולים ותחזוקה.",
    lede: "טורמלין הוא קבוצה של סיליקטים מורכבים של בור, המופיעה ביותר צבעים מכל משפחת אבני חן אחרת: ורוד ואדום (רובלייט), כחול (אינדיקולייט), ירוק, הכחול־ירוק הניאוני של הפראיבה שמכיל נחושת, ואבנים בעלות שניים או שלושה צבעים בגביש אחד. הוא 7–7.5 בסולם מוס, בעמידות בינונית לשבר, ולעולם אין להכניס אותו למנקה אולטרסוני או לקיטור.",
    id: [
      "רוב הטורמלין באיכות אבן חן הוא מהמין אלבאיט; אחרים כוללים לידיקואטיט, דרוויט ואוביט. שינויים קטנים בהרכב הכימי יוצרים את טווח הצבעים העצום, ולעיתים קרובות בשכבות בתוך גביש אחד: טורמלין אבטיח ורוד בליבה וירוק בשוליים.",
      "טורמלין פראיבה הוא אלבאיט המכיל נחושת, שנמצא לראשונה במדינת פראיבה בברזיל בסוף שנות ה־80, בכחול עד ירוק חשמלי, כמעט זוהר. מאז נמצא טורמלין דומה המכיל נחושת גם בניגריה ובמוזמביק; הענף מקבל בדרך כלל את השם לחומר המכיל נחושת מכל מקור, בציון המקור."
    ],
    origins: "ברזיל, ניגריה, מוזמביק, אפגניסטן, מדגסקר, נמיביה, סרי לנקה וארצות הברית (קליפורניה ומיין).",
    colour: ["הערך תלוי מאוד בזן: פראיבה הוא מהאבנים הצבעוניות היקרות ביותר לקראט; רובלייט ואינדיקולייט משובחים זוכים למחירים גבוהים; טורמלין ירוק נגיש יותר. בכל צבע, הרוויה והיעדר מראה כהה וסגור הם החשובים ביותר."],
    colours: [["רובלייט", "ורוד עד אדום, לעיתים קרובות עם תכלילים.", "#c0285c"], ["פראיבה", "כחול עד ירוק ניאוני המכיל נחושת.", "#16b8bc"], ["אינדיקולייט", "כחול עד כחול־ירקרק, לעיתים כהה.", "#1f6488"], ["ירוק", "מירוק יער ועד ירוק מנטה; הנפוץ ביותר.", "#2f7d3f"]],
    optics: ["מקדם השבירה של הטורמלין הוא <bdi>1.624–1.644</bdi>, עם שבירה כפולה גבוהה (<bdi>0.018–0.040</bdi>), ולכן קצוות הפאות עשויים להיראות כפולים בזכוכית מגדלת. הנפיצה נמוכה (<bdi>0.017</bdi>). הפלאוכרואיזם חזק: במבט לאורך הגביש הצבע כהה בהרבה, לעיתים כמעט שחור. לכן המלטשים מניחים בדרך כלל את השולחן לאורך הגביש. סובבו את האבן בהדמיה כדי לראות את הכיוון הכהה."],
    dur: ["טורמלין הוא 7–7.5 בסולם מוס, בעמידות לשבר ש־<bdi>GIA</bdi> מדרג כבינונית. הוא יציב בדרך כלל לאור ולכימיקלים, אבל חום עלול לפגוע בו: לשנות את צבעו, ושינויי טמפרטורה מהירים עלולים לסדוק אותו."],
    trtIntro: ["<bdi>GIA</bdi> מציין את החימום ואת ההקרנה כשני הטיפולים החשובים ביותר בטורמלין."],
    trt: [["חימום", "c", "מבהיר אבנים ירוקות וכחולות כהות ויכול לשפר את צבע הפראיבה. קבוע וקשה לזיהוי."],
      ["הקרנה", "c", "מעמיקה ורוד ואדום. הצבע עלול לדהות בחום או באור חזק."],
      ["מילוי סדקים", "o", "משמש באבנים עם תכלילים, בעיקר ברובלייט. חובה לגלות אותו."]],
    syn: "טורמלין סינתטי יוצר בניסויים, אך אינו משמעותי מסחרית.",
    sim: "זכוכית מחקה טורמלין, ואבנים טבעיות אחרות דומות לצבעים מסוימים: אפטיט וזכוכית המכילה נחושת עשויים להיראות כמו פראיבה, למשל.",
    tell: "מקדם השבירה והשבירה הכפולה הגבוהה מזהים את הטורמלין. תכולת הנחושת בפראיבה, ומקורו, דורשים ניתוח מעבדה; לכל פראיבה בעל חשיבות, תעודה היא הכרח.",
    wear: ["טורמלין מתאים לתליונים, לעגילים ולטבעות; לטבעת יומיומית בחרו שיבוץ מגן והימנעו ממכות חזקות. אבנים ארוכות ואלגנטיות בחיתוך מדרגות נפוצות בגלל צורת הגביש."],
    care: ["לפי <bdi>GIA</bdi>: מים פושרים וסבון הם השיטה הטובה ביותר. מנקים אולטרסוניים וקיטור אינם מומלצים. הימנעו מחום ומשינויי טמפרטורה פתאומיים."],
    anniv: "8",
    lore: ["טורמלין הוא אבן חודש לאוקטובר, לצד האופל, ואבן יום הנישואים ה־8. כשהוא מתחמם הוא נטען חשמלית ומושך אבק ואפר; מסופר שסוחרים הולנדים השתמשו בו לניקוי מקטרות."],
    faq: [["מה מייחד את טורמלין הפראיבה?", "הנחושת, שיוצרת כחול עד ירוק ניאוני עז שאף טורמלין אחר אינו מראה. הוא נדיר, בעיקר בגדלים גדולים, ומהאבנים הצבעוניות היקרות ביותר."],
      ["למה הטורמלין שלי נראה כהה מצד אחד?", "פלאוכרואיזם חזק: לאורך הגביש הצבע כהה בהרבה. מלטש טוב מכוון את האבן כך שהצבע מלמעלה יהיה פתוח וחי."],
      ["אפשר לנקות טורמלין במכשיר אולטרסוני?", "לא. <bdi>GIA</bdi> ממליץ על מים פושרים וסבון; מנקים אולטרסוניים וקיטור אינם מומלצים."],
      ["טורמלין עמיד מספיק לטבעת?", "כן, בזהירות מסוימת. הוא קשה למדי אך עמידותו לשבר בינונית בלבד, ולכן שיבוץ מגן הוא בחירה נבונה לשימוש יומיומי."]],
    cta: "את טווח הצבעים של הטורמלין מעריכים הכי טוב בעין, כשוורוד, כחול, ירוק ופראיבה מושווים באותו אור."
  }
};
SRC.tourmaline = [G("tourmaline", "Tourmaline"), GC("tourmaline", "Tourmaline"), S_TRT, S_DISP];

C.garnet = {
  en: {
    title: "Garnet: Species, Colours, Fire and Care | SILAVU",
    desc: "Garnet is a family: almandine, pyrope, rhodolite, spessartine, tsavorite, demantoid. Hardness, optics, demantoid’s fire, treatments and safe cleaning.",
    lede: "Garnet is not one stone but a group of closely related silicate minerals, occurring in almost every colour. Red almandine and pyrope are the best known; rhodolite is raspberry red, spessartine a vivid orange, tsavorite an intense green, and demantoid a green with more fire than diamond. Garnets are 6.5–7.5 on the Mohs scale, singly refractive and usually untreated.",
    id: [
      "The garnet species share a crystal structure and form solid solutions: many gems are mixtures, such as rhodolite (pyrope with almandine). Grossular includes green tsavorite and orange hessonite; andradite includes demantoid; rare colour-change garnets shift from blue-green to purple.",
      "Garnets crystallise in the cubic system, so they are singly refractive and show no pleochroism. Some contain characteristic inclusions: the fine fibrous “horsetails” in demantoid are one of the few inclusions that can add value."
    ],
    origins: "Worldwide. Tsavorite: Kenya and Tanzania. Demantoid: Russia (the Urals), Namibia and Madagascar. Spessartine: Namibia and Nigeria. Rhodolite: East Africa, Sri Lanka and India. Pyrope: the Czech Republic (Bohemian garnet) and the United States.",
    colour: ["Red garnets are plentiful and affordable; the rarer colours are not. Fine tsavorite rivals emerald in colour, vivid “mandarin” spessartine is highly prized, and demantoid of good size and colour is among the most valuable coloured stones."],
    colours: [["Almandine and pyrope", "Deep red, often dark.", "#7c1222"], ["Rhodolite", "Purplish to raspberry red.", "#9c2452"], ["Spessartine", "Vivid orange.", "#d3561a"], ["Tsavorite", "Intense green grossular.", "#1c8a3e"], ["Demantoid", "Yellowish to emerald green andradite, with strong fire.", "#62a024"]],
    optics: ["The garnet group’s refractive index spans 1.714 to 1.888: pyrope sits near the bottom, demantoid near the top. Dispersion ranges from about 0.022 in pyrope to 0.057 in demantoid, higher than diamond’s 0.044. In the viewer, choose demantoid and compare its fire with tsavorite. There is no birefringence and no pleochroism."],
    dur: ["GIA gives garnet a hardness of 6.5 to 7.5 depending on species, with fair to good toughness: demantoid is the softest, while almandine, pyrope, spessartine and tsavorite are harder. Garnets are stable to light and chemicals, though hydrofluoric acid attacks them."],
    trtIntro: ["Garnets are generally untreated. GIA notes they might rarely be fracture-filled."],
    trt: [["Fracture filling", "r", "Rare; filled stones need gentler cleaning."],
      ["Heat", "r", "Occasionally applied to some demantoid to lighten brownish tones; uncommon in the garnet group as a whole."]],
    syn: "Synthetic equivalents of natural garnet species are not common in jewellery. Synthetic garnet-structured materials such as YAG and GGG are man-made crystals with no natural counterpart, used mainly as diamond simulants.",
    sim: "Glass imitates garnet, and garnet-topped doublets (a thin garnet layer fused to coloured glass) were once widely used to imitate other gems. Ruby, spinel and tourmaline can resemble red garnet; emerald and chrome tourmaline resemble tsavorite.",
    tell: "Garnet’s single refraction and refractive index separate it from ruby and tourmaline; species are identified by refractive index, specific gravity and spectrum. Demantoid and tsavorite of importance merit a laboratory report.",
    wear: ["Harder garnets suit rings with some care; demantoid, softer and often small, is lovely in earrings, pendants and rings with protective settings. Red garnet is a classic in antique-style jewellery."],
    care: ["GIA: warm soapy water is always safe. An ultrasonic cleaner is usually safe, except for stones with fractures. Steam cleaning is not recommended."],
    anniv: "2nd",
    lore: ["Garnet is the birthstone for January and the gem of the second wedding anniversary. Its name is usually traced to the Latin <em>granatum</em>, pomegranate, for the seed-like red crystals."],
    faq: [["Are all garnets red?", "No. Garnet occurs in almost every colour: green tsavorite and demantoid, orange spessartine, purple rhodolite and even rare colour-change garnets."],
      ["Does demantoid really have more fire than diamond?", "Its dispersion (0.057) is higher than diamond’s (0.044). Because demantoid is usually green and often small, its fire shows best in lighter stones."],
      ["Are garnets treated?", "Rarely. Most garnets are untreated, which makes them an honest, natural choice."],
      ["Is garnet good for everyday rings?", "Harder garnets (almandine, pyrope, spessartine, tsavorite) can be worn daily with some care. Demantoid is softer and better protected."]],
    cta: "From deep red to the green of tsavorite and demantoid’s fire, garnet is a family best explored stone by stone. A specialist can show the range."
  },
  he: {
    title: "גרנט: מינים, צבעים, אש, עמידות ותחזוקה | SILAVU",
    desc: "גרנט אינו אבן אחת אלא משפחה: אלמנדין, פירופ, רודולייט, ספסרטין, צבורייט ודמנטואיד. קשיות, אופטיקה, האש של הדמנטואיד, טיפולים וניקוי בטוח.",
    lede: "גרנט אינו אבן אחת אלא קבוצה של מינרלים סיליקטיים קרובים, המופיעה כמעט בכל צבע. אלמנדין ופירופ האדומים הם המוכרים ביותר; רודולייט הוא אדום פטל, ספסרטין כתום עז, צבורייט ירוק עמוק, ודמנטואיד ירוק עם יותר אש מיהלום. הגרנטים הם 6.5–7.5 בסולם מוס, בעלי שבירה יחידה, ובדרך כלל אינם מטופלים.",
    id: [
      "מיני הגרנט חולקים מבנה גבישי ויוצרים תמיסות מוצקות: אבנים רבות הן תערובות, כמו רודולייט (פירופ עם אלמנדין). גרוסולר כולל את הצבורייט הירוק ואת ההסוניט הכתום; אנדרדיט כולל את הדמנטואיד; גרנטים נדירים מחליפי צבע עוברים מכחול־ירוק לסגול.",
      "הגרנטים מתגבשים במערכת הקובית, ולכן יש להם שבירה יחידה ואין להם פלאוכרואיזם. בחלקם יש תכלילים אופייניים: ״זנבות הסוס״ הסיביים הדקים בדמנטואיד הם מהתכלילים הבודדים שעשויים להוסיף ערך."
    ],
    origins: "בכל העולם. צבורייט: קניה וטנזניה. דמנטואיד: רוסיה (אורל), נמיביה ומדגסקר. ספסרטין: נמיביה וניגריה. רודולייט: מזרח אפריקה, סרי לנקה והודו. פירופ: צ'כיה (גרנט בוהמי) וארצות הברית.",
    colour: ["גרנטים אדומים מצויים ונגישים; הצבעים הנדירים לא. צבורייט משובח מתחרה באמרלד בצבעו, ספסרטין ״מנדרינה״ עז מוערך מאוד, ודמנטואיד בגודל ובצבע טובים הוא מהאבנים הצבעוניות היקרות ביותר."],
    colours: [["אלמנדין ופירופ", "אדום עמוק, לעיתים כהה.", "#7c1222"], ["רודולייט", "אדום סגלגל עד פטל.", "#9c2452"], ["ספסרטין", "כתום עז.", "#d3561a"], ["צבורייט", "גרוסולר ירוק עמוק.", "#1c8a3e"], ["דמנטואיד", "אנדרדיט ירוק־צהבהב עד ירוק אמרלד, עם אש חזקה.", "#62a024"]],
    optics: ["מקדם השבירה של קבוצת הגרנט נע בין <bdi>1.714</bdi> ל־<bdi>1.888</bdi>: הפירופ בתחתית, הדמנטואיד קרוב לפסגה. הנפיצה נעה מכ־<bdi>0.022</bdi> בפירופ ועד <bdi>0.057</bdi> בדמנטואיד, יותר מ־<bdi>0.044</bdi> של היהלום. בהדמיה, בחרו דמנטואיד והשוו את האש שלו לצבורייט. אין שבירה כפולה ואין פלאוכרואיזם."],
    dur: ["<bdi>GIA</bdi> מעניק לגרנט קשיות של 6.5 עד 7.5 לפי המין, ועמידות בינונית עד טובה לשבר: הדמנטואיד הרך ביותר, ואילו אלמנדין, פירופ, ספסרטין וצבורייט קשים יותר. הגרנטים יציבים לאור ולכימיקלים, אף שחומצה הידרופלואורית פוגעת בהם."],
    trtIntro: ["גרנטים בדרך כלל אינם מטופלים. <bdi>GIA</bdi> מציין שבמקרים נדירים הם עשויים לעבור מילוי סדקים."],
    trt: [["מילוי סדקים", "r", "נדיר; אבנים ממולאות צריכות ניקוי עדין יותר."],
      ["חימום", "r", "מיושם לעיתים בדמנטואיד מסוים להבהרת גוונים חומים; לא נפוץ בקבוצת הגרנט בכללה."]],
    syn: "מקבילות סינתטיות למיני הגרנט הטבעיים אינן נפוצות בתכשיטים. חומרים סינתטיים במבנה גרנט, כמו <bdi>YAG</bdi> ו־<bdi>GGG</bdi>, הם גבישים מעשה ידי אדם ללא מקבילה טבעית, ומשמשים בעיקר כתחליפי יהלום.",
    sim: "זכוכית מחקה גרנט, ואבנים מורכבות עם שכבת גרנט (שכבה דקה של גרנט שהותכה לזכוכית צבעונית) שימשו בעבר בהיקף רחב לחיקוי אבנים אחרות. רובי, ספינל וטורמלין עשויים להיראות כמו גרנט אדום; אמרלד וטורמלין כרום דומים לצבורייט.",
    tell: "השבירה היחידה ומקדם השבירה מפרידים גרנט מרובי ומטורמלין; המינים מזוהים לפי מקדם שבירה, משקל סגולי וספקטרום. דמנטואיד וצבורייט בעלי חשיבות מצדיקים תעודת מעבדה.",
    wear: ["גרנטים קשים מתאימים לטבעות בזהירות מסוימת; דמנטואיד, רך יותר ולעיתים קרובות קטן, יפה בעגילים, בתליונים ובטבעות בשיבוץ מגן. גרנט אדום הוא קלאסיקה בתכשיטים בסגנון עתיק."],
    care: ["לפי <bdi>GIA</bdi>: מים פושרים וסבון תמיד בטוחים. מנקה אולטרסוני בטוח לרוב, מלבד לאבנים עם סדקים. ניקוי בקיטור אינו מומלץ."],
    anniv: "2",
    lore: ["גרנט הוא אבן החודש של ינואר ואבן יום הנישואים השני. שמו מיוחס בדרך כלל למילה הלטינית <bdi lang=\"la\">granatum</bdi>, רימון, בשל הגבישים האדומים הדומים לגרגרים."],
    faq: [["כל הגרנטים אדומים?", "לא. גרנט מופיע כמעט בכל צבע: צבורייט ודמנטואיד ירוקים, ספסרטין כתום, רודולייט סגלגל ואפילו גרנטים נדירים מחליפי צבע."],
      ["לדמנטואיד באמת יש יותר אש מליהלום?", "הנפיצה שלו (<bdi>0.057</bdi>) גבוהה מזו של היהלום (<bdi>0.044</bdi>). מאחר שהדמנטואיד בדרך כלל ירוק ולעיתים קרובות קטן, האש שלו נראית הכי טוב באבנים בהירות יותר."],
      ["גרנטים מטופלים?", "לעיתים נדירות. רוב הגרנטים אינם מטופלים, וזה הופך אותם לבחירה טבעית וישרה."],
      ["גרנט מתאים לטבעות יומיומיות?", "גרנטים קשים (אלמנדין, פירופ, ספסרטין, צבורייט) אפשר לענוד מדי יום בזהירות מסוימת. דמנטואיד רך יותר, ועדיף להגן עליו."]],
    cta: "מהאדום העמוק ועד הירוק של הצבורייט והאש של הדמנטואיד, הגרנט הוא משפחה שכדאי להכיר אבן אחר אבן. מומחה יכול להראות את הטווח."
  }
};
SRC.garnet = [G("garnet", "Garnet"), GC("garnet", "Garnet"), S_TRT, S_DISP];

C.peridot = {
  en: {
    title: "Peridot: The Olive-Green Gem, Facts and Care | SILAVU",
    desc: "Peridot is gem olivine, coloured green by iron, 6.5–7 Mohs with strong doubling. Origins including meteorites, look-alikes, jewellery and safe cleaning.",
    lede: "Peridot is the gem variety of olivine (forsterite), one of the few gems that occurs in only one colour family: yellowish green to green, produced by the iron in its own chemistry. It is 6.5–7 on the Mohs scale with fair to good toughness, is usually untreated, and should not go in an ultrasonic or steam cleaner.",
    id: [
      "Olivine forms deep in the Earth’s upper mantle and reaches the surface in volcanic rock; it has also arrived on Earth inside pallasite meteorites, a few of which contain gem-quality crystals. Because its colour comes from iron that is part of the mineral itself, the hue varies only within a narrow range.",
      "Peridot often contains small, flat, disc-shaped inclusions surrounded by stress fractures, known as lily pads. Its strong birefringence makes the back facets look doubled through the table of larger stones."
    ],
    origins: "The United States (the San Carlos Apache Reservation, Arizona), Pakistan, Myanmar, China and Vietnam; historically the Egyptian island of Zabargad in the Red Sea, the oldest recorded source.",
    colour: ["The most valued colour is a pure green with only a slight yellow tint, without brownish overtones. Larger stones of fine colour, often from Pakistan and Myanmar, command the highest prices; smaller Arizona stones are more affordable."],
    colours: [["Yellowish green", "The most common: bright, with a lime tint.", "#8db42a"], ["Green", "Purer and more valued, with little yellow.", "#6ea42c"], ["Brownish green", "Iron-rich; less valued.", "#7a8a2a"]],
    optics: ["Peridot’s refractive index (1.65–1.69) and dispersion (0.020) give a soft, oily brilliance. Its birefringence (0.035–0.038) is high, so facet edges seen through the table look doubled under magnification, a useful identifying feature. Pleochroism is weak."],
    dur: ["GIA gives peridot a hardness of 6.5 to 7 and fair to good toughness. It is stable to light, but rapid or uneven heat can fracture it, and acids, especially sulfuric acid, attack it."],
    trtIntro: ["Peridot is generally untreated."],
    trt: [["Fracture filling", "r", "Has been reported in a few stones; uncommon."], ["Heat or colour treatment", "r", "Not normally applied: the colour is intrinsic."]],
    syn: "Synthetic forsterite exists, but it is mostly produced in blue to imitate tanzanite rather than as synthetic peridot.",
    sim: "Glass, synthetic spinel and synthetic corundum have imitated peridot. Green tourmaline, chrysoberyl, sinhalite and demantoid garnet are natural stones that can look similar.",
    tell: "The doubling of back facets, refractive index and a characteristic absorption spectrum identify peridot. A gemmologist can confirm it quickly.",
    wear: ["Peridot is ideal for earrings and pendants and suits rings worn with care; at 6.5–7, it will gradually show wear on its facet edges if worn daily with hard use. Its bright green pairs well with yellow gold."],
    care: ["GIA: warm soapy water is the best method. Ultrasonic and steam cleaners are not recommended. Avoid rapid temperature changes and acids."],
    anniv: "15th or 16th, depending on the list",
    lore: ["Peridot is a birthstone for August, with spinel and sardonyx. GIA’s pages give it as the gem of the 15th or of the 16th anniversary; lists differ. Mined on Zabargad from antiquity, it was prized in ancient Egypt, and some medieval treasures long thought to hold emeralds were later found to hold peridot."],
    faq: [["Is peridot only green?", "Yes. Its colour comes from iron in its own structure, so it occurs only in yellowish green to green, sometimes with a brownish tone."],
      ["Does peridot come from space?", "Some does: olivine occurs in pallasite meteorites, and a few contain gem-quality crystals. Almost all jewellery peridot is mined on Earth."],
      ["Is peridot good for a daily ring?", "With care. It is softer than quartz-hard gems and can show wear; a protective setting helps."],
      ["Can I clean peridot ultrasonically?", "No. GIA recommends warm soapy water; ultrasonic and steam cleaners are not recommended."]],
    cta: "Peridot’s green changes character with size and setting. A specialist can show stones in yellow and in white gold."
  },
  he: {
    title: "פרידוט: אבן הירוק־זית, עובדות ותחזוקה | SILAVU",
    desc: "פרידוט הוא אוליבין באיכות אבן חן, ירוק מברזל, בקשיות 6.5–7 ובהכפלה חזקה. מקורות כולל מטאוריטים, אבנים דומות, תכשיטים וניקוי בטוח.",
    lede: "פרידוט הוא זן אבן החן של האוליבין (פורסטריט), אחת האבנים המעטות המופיעות במשפחת צבע אחת בלבד: ירוק־צהבהב עד ירוק, שנוצר מהברזל שבהרכב הכימי שלו עצמו. הוא 6.5–7 בסולם מוס, בעמידות בינונית עד טובה לשבר, בדרך כלל אינו מטופל, ואין להכניס אותו למנקה אולטרסוני או לקיטור.",
    id: [
      "אוליבין נוצר עמוק במעטפת העליונה של כדור הארץ ומגיע לפני השטח בסלע געשי; הוא הגיע לכדור הארץ גם בתוך מטאוריטים מסוג פלסיט, שבמעטים מהם יש גבישים באיכות אבן חן. מאחר שצבעו בא מברזל שהוא חלק מהמינרל עצמו, הגוון משתנה רק בטווח צר.",
      "בפרידוט יש לעיתים קרובות תכלילים קטנים, שטוחים ודמויי דיסקה, המוקפים בסדקי מאמץ, הקרויים עלי שושן מים. השבירה הכפולה החזקה שלו גורמת לפאות האחוריות להיראות כפולות מבעד לשולחן באבנים גדולות."
    ],
    origins: "ארצות הברית (שמורת סן קרלוס של האפאצ'י, אריזונה), פקיסטן, מיאנמר, סין ווייטנאם; ובהיסטוריה, האי המצרי זברגד שבים סוף, המקור המתועד העתיק ביותר.",
    colour: ["הצבע המוערך ביותר הוא ירוק טהור עם נגיעה קלה בלבד של צהוב, ללא גוונים חומים. אבנים גדולות בצבע משובח, לעיתים קרובות מפקיסטן וממיאנמר, מגיעות למחירים הגבוהים ביותר; אבנים קטנות יותר מאריזונה נגישות יותר."],
    colours: [["ירוק־צהבהב", "הנפוץ ביותר: בהיר, עם נגיעת ליים.", "#8db42a"], ["ירוק", "טהור ומוערך יותר, עם מעט צהוב.", "#6ea42c"], ["ירוק־חום", "עשיר בברזל; מוערך פחות.", "#7a8a2a"]],
    optics: ["מקדם השבירה של הפרידוט (<bdi>1.65–1.69</bdi>) והנפיצה שלו (<bdi>0.020</bdi>) נותנים ברק רך ושמנוני. השבירה הכפולה שלו (<bdi>0.035–0.038</bdi>) גבוהה, ולכן קצוות הפאות הנראים דרך השולחן נראים כפולים בהגדלה, סימן זיהוי שימושי. הפלאוכרואיזם חלש."],
    dur: ["<bdi>GIA</bdi> מעניק לפרידוט קשיות של 6.5 עד 7 ועמידות בינונית עד טובה לשבר. הוא יציב לאור, אבל חום מהיר או לא אחיד עלול לסדוק אותו, וחומצות, בעיקר חומצה גופריתית, פוגעות בו."],
    trtIntro: ["פרידוט בדרך כלל אינו מטופל."],
    trt: [["מילוי סדקים", "r", "דווח במעט אבנים; לא נפוץ."], ["חימום או טיפול צבע", "r", "אינו מקובל: הצבע טבוע במינרל."]],
    syn: "פורסטריט סינתטי קיים, אבל הוא מיוצר בעיקר בכחול לחיקוי טנזנייט, ולא כפרידוט סינתטי.",
    sim: "זכוכית, ספינל סינתטי וקורונדום סינתטי חיקו פרידוט. טורמלין ירוק, כריזובריל, סינהליט וגרנט דמנטואיד הן אבנים טבעיות שעשויות להיראות דומות.",
    tell: "ההכפלה של הפאות האחוריות, מקדם השבירה וספקטרום בליעה אופייני מזהים את הפרידוט. גמולוג יכול לאשר זאת במהירות.",
    wear: ["פרידוט מושלם לעגילים ולתליונים ומתאים לטבעות שנענדות בזהירות; בקשיות 6.5–7 הוא יראה בהדרגה שחיקה בקצוות הפאות אם ייענד מדי יום בעבודה קשה. הירוק הבהיר שלו משתלב היטב בזהב צהוב."],
    care: ["לפי <bdi>GIA</bdi>: מים פושרים וסבון הם השיטה הטובה ביותר. מנקים אולטרסוניים וקיטור אינם מומלצים. הימנעו משינויי טמפרטורה מהירים ומחומצות."],
    anniv: "15 או 16, לפי הרשימה",
    lore: ["פרידוט הוא אבן חודש לאוגוסט, לצד הספינל והסרדוניקס. בדפי <bdi>GIA</bdi> הוא מופיע כאבן יום הנישואים ה־15 או ה־16; הרשימות שונות. הוא נכרה בזברגד מימי קדם והוערך במצרים העתיקה, וכמה אוצרות מימי הביניים, שנחשבו זמן רב לשבוצים באמרלדים, התבררו מאוחר יותר כשבוצים בפרידוט."],
    faq: [["פרידוט הוא רק ירוק?", "כן. צבעו בא מברזל שבמבנה שלו עצמו, ולכן הוא מופיע רק בירוק־צהבהב עד ירוק, לעיתים עם גוון חום."],
      ["פרידוט מגיע מהחלל?", "חלקו כן: אוליבין מופיע במטאוריטים מסוג פלסיט, ובמעטים מהם יש גבישים באיכות אבן חן. כמעט כל הפרידוט בתכשיטים נכרה בכדור הארץ."],
      ["פרידוט מתאים לטבעת יומיומית?", "בזהירות. הוא רך מאבנים בקשיות הקוורץ ועלול להראות שחיקה; שיבוץ מגן עוזר."],
      ["אפשר לנקות פרידוט במכשיר אולטרסוני?", "לא. <bdi>GIA</bdi> ממליץ על מים פושרים וסבון; מנקים אולטרסוניים וקיטור אינם מומלצים."]],
    cta: "הירוק של הפרידוט משנה את אופיו עם הגודל והשיבוץ. מומחה יכול להראות אבנים בזהב צהוב ובזהב לבן."
  }
};
SRC.peridot = [G("peridot", "Peridot"), GC("peridot", "Peridot"), "GIA, “August Birthstones” (gia.edu/birthstones/august-birthstones)", S_DISP];

C.topaz = {
  en: {
    title: "Topaz: Imperial, Blue and Pink Topaz Explained | SILAVU",
    desc: "Topaz is 8 on the Mohs scale yet cleaves easily. Imperial, pink and blue topaz, how blue topaz is made, coatings, jewellery choices and safe cleaning.",
    lede: "Topaz is a hard aluminium silicate (8 on the Mohs scale) found colourless and in shades of yellow, orange, pink, red, brown and pale blue. The most valued natural colour is imperial topaz, a rich orange to pinkish orange; most of the blue topaz in jewellery is colourless topaz turned blue by irradiation and heat. Despite its hardness, topaz has one direction of perfect cleavage, so a sharp knock can split it.",
    id: [
      "Topaz contains fluorine and hydroxyl, and its exact composition affects its refractive index slightly. It often grows as large, clean crystals, so eye-clean stones are normal and very large gems exist.",
      "In the past “topaz” was used loosely for almost any yellow stone, including citrine; names such as “smoky topaz” for quartz are misleading and should not be used."
    ],
    origins: "Brazil (Ouro Preto, Minas Gerais, the classic imperial topaz source), Sri Lanka, Nigeria, Pakistan (pink topaz), Russia, Mexico and the United States.",
    colour: ["Imperial topaz in saturated orange, pinkish orange and red is the most valuable; natural pink and red topaz are rare. Blue topaz is widely available in three commercial shades, from pale “sky” to deep “London” blue; its price reflects how easily it is produced."],
    colours: [["Imperial", "Golden orange to pinkish orange; the classic of Ouro Preto.", "#d97a36"], ["Pink", "Natural or produced by heating suitable yellowish stones.", "#e39ab6"], ["Blue", "Almost always irradiated and heated colourless topaz.", "#5fa8d8"]],
    optics: ["Topaz has a refractive index of 1.619–1.627 and low dispersion (0.014), giving a bright, crisp look rather than fire. Pleochroism is weak to distinct, stronger in pink and imperial stones."],
    dur: ["Topaz is 8 on the Mohs scale, but GIA rates its toughness poor because of its perfect cleavage. High heat or sudden temperature changes can cause breaks. In wear, protect it from hard knocks: the risk is splitting, not scratching."],
    trtIntro: ["Several treatments are routine; some are permanent, one is not."],
    trt: [["Irradiation followed by heat", "u", "Turns colourless topaz blue. GIA describes electron irradiation producing sky blue. The colour is stable; regulatory controls apply to residual radioactivity."],
      ["Heat", "c", "Turns some yellowish to orange topaz pink. Permanent."],
      ["Coating", "o", "Thin metal-oxide films create iridescent (“mystic”) and other colours. Not durable: abrasives and buffing can remove them."],
      ["Diffusion", "r", "Surface diffusion has been used to produce colour on colourless topaz; colour is shallow."]],
    syn: "Synthetic topaz has been grown experimentally but is not commercially significant; natural topaz is abundant.",
    sim: "Citrine (quartz) is the classic substitute for yellow and orange topaz; glass imitates all colours. Blue topaz itself is often a substitute for aquamarine.",
    tell: "Topaz is identified by refractive index (higher than quartz and beryl) and specific gravity. Whether blue topaz is irradiated is assumed; whether imperial topaz is natural is worth a laboratory report for a valuable stone.",
    wear: ["Topaz shines in pendants, earrings and cocktail rings. For a ring worn daily, choose a setting that protects the stone’s edges and avoid hard knocks; for coated topaz, avoid abrasion entirely."],
    care: ["GIA: warm soapy water works best. Avoid steam and ultrasonic cleaners. Avoid high heat and sudden temperature changes. Clean coated topaz gently, without abrasives."],
    anniv: "4th (blue topaz) and 23rd (imperial topaz)",
    lore: ["Precious topaz is a birthstone for November, with citrine, and blue topaz is a birthstone for December. Blue topaz is the gem of the 4th wedding anniversary and imperial topaz of the 23rd. The name imperial topaz is often linked to the Russian imperial court of the 19th century."],
    faq: [["Is blue topaz natural?", "The topaz is natural; its blue colour almost always is not. Colourless topaz is irradiated and heated to produce it. Natural blue topaz exists but is usually pale."],
      ["Why is topaz fragile if it is 8 on the Mohs scale?", "Hardness is resistance to scratching. Topaz has perfect cleavage, so a sharp knock in the right direction can split it."],
      ["What is mystic topaz?", "Colourless topaz with a thin coating that produces a rainbow effect. The coating can wear off; avoid abrasives and ultrasonic cleaning."],
      ["Is imperial topaz expensive?", "Fine imperial topaz is considerably more valuable than blue topaz, especially in saturated orange to pinkish orange and larger sizes."]],
    cta: "Imperial topaz is best seen in warm light, where its orange and pink come alive. A specialist can show natural colours beside treated ones."
  },
  he: {
    title: "טופז: אימפריאלי, כחול וורוד, מוסבר | SILAVU",
    desc: "טופז קשה, 8 בסולם מוס, ובכל זאת מתבקע בקלות. טופז אימפריאלי, ורוד וכחול, איך נוצר טופז כחול, ציפויים, בחירת תכשיט מתאים וניקוי בטוח.",
    lede: "טופז הוא סיליקט אלומיניום קשה (8 בסולם מוס), המופיע חסר צבע ובגוונים של צהוב, כתום, ורוד, אדום, חום וכחול חיוור. הצבע הטבעי המוערך ביותר הוא טופז אימפריאלי, כתום עשיר עד כתום־ורדרד; רוב הטופז הכחול בתכשיטים הוא טופז חסר צבע שהפך לכחול בהקרנה ובחימום. למרות קשיותו, לטופז כיוון ביקוע מושלם אחד, ולכן מכה חדה עלולה לפצל אותו.",
    id: [
      "הטופז מכיל פלואור והידרוקסיל, וההרכב המדויק משפיע מעט על מקדם השבירה. הוא גדל לעיתים קרובות בגבישים גדולים ונקיים, ולכן אבנים נקיות לעין הן דבר רגיל, וקיימות אבנים גדולות מאוד.",
      "בעבר השם ״טופז״ שימש באופן רופף לכמעט כל אבן צהובה, כולל ציטרין; שמות כמו ״טופז מעושן״ לקוורץ מטעים ואין להשתמש בהם."
    ],
    origins: "ברזיל (אורו פרטו, מינאס ז'ראיס, המקור הקלאסי של הטופז האימפריאלי), סרי לנקה, ניגריה, פקיסטן (טופז ורוד), רוסיה, מקסיקו וארצות הברית.",
    colour: ["טופז אימפריאלי בכתום רווי, בכתום־ורדרד ובאדום הוא היקר ביותר; טופז ורוד ואדום טבעי נדיר. טופז כחול מצוי בשלושה גוונים מסחריים, מכחול שמיים בהיר ועד כחול ״לונדון״ עמוק; מחירו משקף את הקלות שבה הוא מיוצר."],
    colours: [["אימפריאלי", "כתום זהוב עד כתום־ורדרד; הקלאסיקה של אורו פרטו.", "#d97a36"], ["ורוד", "טבעי, או נוצר בחימום של אבנים צהבהבות מתאימות.", "#e39ab6"], ["כחול", "כמעט תמיד טופז חסר צבע שהוקרן וחומם.", "#5fa8d8"]],
    optics: ["לטופז מקדם שבירה של <bdi>1.619–1.627</bdi> ונפיצה נמוכה (<bdi>0.014</bdi>), שנותנים מראה בהיר וחד ולא אש. הפלאוכרואיזם חלש עד ברור, וחזק יותר באבנים ורודות ואימפריאליות."],
    dur: ["טופז הוא 8 בסולם מוס, אבל <bdi>GIA</bdi> מדרג את עמידותו לשבר כחלשה בגלל הביקוע המושלם. חום גבוה או שינויי טמפרטורה פתאומיים עלולים לגרום לשברים. בענידה, הגנו עליו ממכות חזקות: הסיכון הוא התפצלות, לא שריטה."],
    trtIntro: ["כמה טיפולים הם שגרה; חלקם קבועים, אחד לא."],
    trt: [["הקרנה ואחריה חימום", "u", "הופכים טופז חסר צבע לכחול. <bdi>GIA</bdi> מתאר הקרנת אלקטרונים שמפיקה כחול שמיים. הצבע יציב; יש פיקוח רגולטורי על קרינה שיורית."],
      ["חימום", "c", "הופך טופז צהבהב עד כתום מסוים לוורוד. קבוע."],
      ["ציפוי", "o", "שכבות דקות של תחמוצות מתכת יוצרות צבעים קשתיים (״מיסטיק״) ואחרים. אינו עמיד: חומרים שוחקים וליטוש עלולים להסיר אותו."],
      ["דיפוזיה", "r", "דיפוזיה שטחית שימשה ליצירת צבע בטופז חסר צבע; הצבע רדוד."]],
    syn: "טופז סינתטי גודל בניסויים, אך אינו משמעותי מסחרית; טופז טבעי מצוי בשפע.",
    sim: "ציטרין (קוורץ) הוא התחליף הקלאסי לטופז צהוב וכתום; זכוכית מחקה את כל הצבעים. טופז כחול עצמו משמש לעיתים קרובות תחליף לאקוומרין.",
    tell: "טופז מזוהה לפי מקדם השבירה (גבוה מזה של קוורץ ובריל) ולפי המשקל הסגולי. ההנחה היא שטופז כחול הוקרן; אם טופז אימפריאלי טבעי, שווה לבדוק בתעודת מעבדה לאבן יקרה.",
    wear: ["טופז זורח בתליונים, בעגילים ובטבעות קוקטייל. לטבעת יומיומית בחרו שיבוץ שמגן על קצוות האבן והימנעו ממכות חזקות; בטופז מצופה, הימנעו לחלוטין משחיקה."],
    care: ["לפי <bdi>GIA</bdi>: מים פושרים וסבון עובדים הכי טוב. הימנעו מקיטור וממנקים אולטרסוניים. הימנעו מחום גבוה ומשינויי טמפרטורה פתאומיים. נקו טופז מצופה בעדינות, בלי חומרים שוחקים."],
    anniv: "4 (טופז כחול) ו־23 (טופז אימפריאלי)",
    lore: ["טופז יקר הוא אבן חודש לנובמבר, לצד הציטרין, וטופז כחול הוא אבן חודש לדצמבר. טופז כחול הוא אבן יום הנישואים ה־4, וטופז אימפריאלי של ה־23. השם טופז אימפריאלי נקשר לעיתים קרובות לחצר הקיסרית הרוסית במאה ה־19."],
    faq: [["טופז כחול הוא טבעי?", "הטופז טבעי; הצבע הכחול שלו כמעט תמיד לא. טופז חסר צבע עובר הקרנה וחימום כדי להפיק אותו. טופז כחול טבעי קיים, אך לרוב הוא חיוור."],
      ["למה טופז שביר אם הוא 8 בסולם מוס?", "קשיות היא עמידות לשריטה. לטופז ביקוע מושלם, ולכן מכה חדה בכיוון הנכון עלולה לפצל אותו."],
      ["מהו טופז מיסטיק?", "טופז חסר צבע עם ציפוי דק שיוצר אפקט קשת. הציפוי עלול להישחק; הימנעו מחומרים שוחקים ומניקוי אולטרסוני."],
      ["טופז אימפריאלי יקר?", "טופז אימפריאלי משובח יקר בהרבה מטופז כחול, בעיקר בכתום רווי עד כתום־ורדרד ובגדלים גדולים."]],
    cta: "טופז אימפריאלי נראה במיטבו באור חם, שבו הכתום והוורוד מתעוררים. מומחה יכול להראות צבעים טבעיים לצד מטופלים."
  }
};
SRC.topaz = [G("topaz", "Topaz"), GC("topaz", "Topaz"), S_TRT, S_US, S_DISP];

C.amethyst = {
  en: {
    title: "Amethyst: Purple Quartz, Colour and Care Guide | SILAVU",
    desc: "Amethyst is purple quartz, 7 on the Mohs scale with good toughness. Its colour, heating and citrine, synthetic amethyst, jewellery choices and cleaning.",
    lede: "Amethyst is the purple variety of quartz, coloured by iron and natural irradiation in the rock. At 7 on the Mohs scale with good toughness it is suitable for all jewellery, and it is plentiful enough that large, clean stones remain affordable. Its colour can fade in prolonged strong light, and steam cleaning is not recommended.",
    id: [
      "Quartz is silicon dioxide, one of the most common minerals on Earth. In amethyst, traces of iron combined with natural radiation create the purple colour centres; heating changes those centres, which is why heated amethyst can turn yellow to orange and become citrine.",
      "Amethyst often shows colour zoning, with bands or patches of deeper purple; cutters orient the stone to hide it. Ametrine, from Bolivia, combines amethyst and citrine zones in one crystal."
    ],
    origins: "Brazil, Uruguay, Zambia (known for deep, slightly reddish purple), Bolivia, Madagascar and Russia. “Siberian” is a trade name for a deep purple with red and blue flashes, now used regardless of origin.",
    colour: ["The most valued colour is a deep, reddish purple to purple, strongly saturated, without brown or bronze. Lighter lilac stones (sometimes traded as “Rose de France”) are softer and more affordable, and have their own following."],
    colours: [["Deep purple", "Rich purple with red flashes; the classic.", "#6f2a9e"], ["Light lilac", "Pale and soft, often called Rose de France.", "#b597cf"], ["Citrine (heated amethyst)", "Yellow to orange quartz, most of it heated amethyst.", "#d9a02a"]],
    optics: ["Amethyst has a refractive index of 1.544–1.553 and low dispersion (0.013), so it shows colour and clean brilliance rather than fire. Pleochroism is weak to moderate: purple and reddish purple."],
    dur: ["Amethyst is 7 on the Mohs scale with good toughness, suitable for every type of jewellery, including rings, as long as it is not knocked against harder materials. Abrupt temperature changes can fracture it, and some amethyst fades with prolonged exposure to intense light."],
    trtIntro: ["Heating is common and generally undetectable."],
    trt: [["Heat", "c", "Lightens dark stones, removes brownish tones, or converts amethyst to citrine. Permanent."],
      ["Irradiation", "o", "Can create or deepen purple in suitable quartz."],
      ["Dye or fracture filling", "r", "Seen in low-grade material; such stones should not go in an ultrasonic cleaner."]],
    syn: "Synthetic amethyst, grown hydrothermally, is produced in large quantities and can be very difficult to separate from natural amethyst without laboratory testing.",
    sim: "Glass imitates amethyst. Purple sapphire, spinel and iolite are natural stones that can look similar.",
    tell: "Separating natural from synthetic amethyst relies on growth features and laboratory methods. For a valuable stone, ask for written disclosure and, if needed, a report.",
    wear: ["Amethyst suits any jewellery. In rings worn every day, its facet edges can show wear over years, because everyday dust is itself largely quartz; re-polishing is possible."],
    care: ["GIA: warm soapy water is safe. Ultrasonic cleaners are usually safe, except for dyed or fracture-filled stones. Steam cleaning is not recommended. Avoid prolonged strong sunlight and sudden temperature changes."],
    anniv: "6th and 17th",
    lore: ["Amethyst is the birthstone for February and the gem of the 6th and 17th wedding anniversaries. Its name comes from the Greek <em>amethystos</em>, “not intoxicated”: the ancient Greeks believed it protected against drunkenness."],
    faq: [["Is citrine the same mineral as amethyst?", "Yes. Both are quartz. Most citrine on the market is amethyst that has been heated to yellow or orange."],
      ["Does amethyst fade?", "Some can, with prolonged exposure to intense light. Store it away from strong sunlight."],
      ["Is synthetic amethyst common?", "Yes. It is produced in quantity and looks identical; only a laboratory can reliably tell them apart."],
      ["Is amethyst suitable for an everyday ring?", "Yes, with reasonable care. At 7 on the Mohs scale it may gradually show facet wear."]],
    cta: "Amethyst’s purple ranges from soft lilac to deep red-violet. A specialist can show the range in different metals."
  },
  he: {
    title: "אמטיסט: קוורץ סגול, צבע ומדריך תחזוקה | SILAVU",
    desc: "אמטיסט הוא קוורץ סגול בקשיות 7 ובעמידות טובה לשבר. מה קובע את הצבע, חימום וציטרין, אמטיסט סינתטי, בחירת תכשיט מתאים וניקוי נכון.",
    lede: "אמטיסט הוא הזן הסגול של הקוורץ, שצבעו בא מברזל ומקרינה טבעית בסלע. בקשיות 7 בסולם מוס ובעמידות טובה לשבר הוא מתאים לכל תכשיט, והוא מצוי מספיק כדי שאבנים גדולות ונקיות יישארו נגישות במחירן. צבעו עלול לדהות באור חזק וממושך, וניקוי בקיטור אינו מומלץ.",
    id: [
      "קוורץ הוא צורן דו־חמצני, מהמינרלים הנפוצים ביותר בכדור הארץ. באמטיסט, עקבות של ברזל יחד עם קרינה טבעית יוצרים את מרכזי הצבע הסגולים; חימום משנה את המרכזים האלה, ולכן אמטיסט מחומם עשוי להפוך לצהוב עד כתום ולהיות ציטרין.",
      "באמטיסט יש לעיתים קרובות אזורי צבע, פסים או כתמים בסגול עמוק יותר; המלטשים מכוונים את האבן כדי להסתיר אותם. אמטרין, מבוליביה, משלב אזורי אמטיסט וציטרין בגביש אחד."
    ],
    origins: "ברזיל, אורוגוואי, זמביה (הידועה בסגול עמוק ומעט אדמדם), בוליביה, מדגסקר ורוסיה. ״סיבירי״ הוא שם מסחרי לסגול עמוק עם הבזקים אדומים וכחולים, המשמש כיום ללא קשר למקור.",
    colour: ["הצבע המוערך ביותר הוא סגול עמוק עד סגול אדמדם, רווי מאוד, ללא חום או ברונזה. אבנים בהירות בגוון לילך (שלעיתים נסחרות בשם ״רוז דה פראנס״) רכות ונגישות יותר, ויש להן קהל משלהן."],
    colours: [["סגול עמוק", "סגול עשיר עם הבזקים אדומים; הקלאסי.", "#6f2a9e"], ["לילך בהיר", "חיוור ורך, לעיתים נקרא רוז דה פראנס.", "#b597cf"], ["ציטרין (אמטיסט מחומם)", "קוורץ צהוב עד כתום, רובו אמטיסט מחומם.", "#d9a02a"]],
    optics: ["לאמטיסט מקדם שבירה של <bdi>1.544–1.553</bdi> ונפיצה נמוכה (<bdi>0.013</bdi>), ולכן הוא מראה צבע וברק נקי ולא אש. הפלאוכרואיזם חלש עד בינוני: סגול וסגול־אדמדם."],
    dur: ["אמטיסט הוא 7 בסולם מוס ובעל עמידות טובה לשבר, ומתאים לכל סוג של תכשיט, כולל טבעות, כל עוד אינו נחבט בחומרים קשים ממנו. שינויי טמפרטורה חדים עלולים לסדוק אותו, ואמטיסט מסוים דוהה בחשיפה ממושכת לאור חזק."],
    trtIntro: ["חימום נפוץ, ובדרך כלל אינו ניתן לזיהוי."],
    trt: [["חימום", "c", "מבהיר אבנים כהות, מסיר גוונים חומים, או הופך אמטיסט לציטרין. קבוע."],
      ["הקרנה", "o", "עשויה ליצור או להעמיק סגול בקוורץ מתאים."],
      ["צביעה או מילוי סדקים", "r", "בחומר באיכות נמוכה; אבנים כאלה אין להכניס למנקה אולטרסוני."]],
    syn: "אמטיסט סינתטי, המגודל בשיטה הידרותרמית, מיוצר בכמויות גדולות, ולעיתים קשה מאוד להבחין בינו לבין אמטיסט טבעי ללא בדיקת מעבדה.",
    sim: "זכוכית מחקה אמטיסט. ספיר סגול, ספינל ואיוליט הן אבנים טבעיות שעשויות להיראות דומות.",
    tell: "ההבחנה בין אמטיסט טבעי לסינתטי נשענת על סימני גדילה ועל שיטות מעבדה. לאבן יקרה, בקשו גילוי בכתב, ובמידת הצורך תעודה.",
    wear: ["אמטיסט מתאים לכל תכשיט. בטבעות שנענדות כל יום, קצוות הפאות עשויים להראות שחיקה לאורך שנים, כי האבק היומיומי עצמו הוא ברובו קוורץ; ליטוש מחדש אפשרי."],
    care: ["לפי <bdi>GIA</bdi>: מים פושרים וסבון בטוחים. מנקים אולטרסוניים בטוחים לרוב, מלבד לאבנים צבועות או ממולאות סדקים. ניקוי בקיטור אינו מומלץ. הימנעו מאור שמש חזק וממושך ומשינויי טמפרטורה פתאומיים."],
    anniv: "6 ו־17",
    lore: ["אמטיסט הוא אבן החודש של פברואר ואבן יום הנישואים ה־6 וה־17. שמו מהמילה היוונית <bdi lang=\"grc\">amethystos</bdi>, ״לא שיכור״: היוונים הקדמונים האמינו שהוא מגן מפני שכרות."],
    faq: [["ציטרין הוא אותו מינרל כמו אמטיסט?", "כן. שניהם קוורץ. רוב הציטרין בשוק הוא אמטיסט שחומם לצהוב או לכתום."],
      ["אמטיסט דוהה?", "חלקו כן, בחשיפה ממושכת לאור חזק. אחסנו אותו הרחק מאור שמש חזק."],
      ["אמטיסט סינתטי נפוץ?", "כן. הוא מיוצר בכמויות ונראה זהה; רק מעבדה יכולה להבחין ביניהם באופן מהימן."],
      ["אמטיסט מתאים לטבעת יומיומית?", "כן, בזהירות סבירה. בקשיות 7 הוא עשוי להראות בהדרגה שחיקה בפאות."]],
    cta: "הסגול של האמטיסט נע מלילך רך ועד סגול־אדום עמוק. מומחה יכול להראות את הטווח במתכות שונות."
  }
};
SRC.amethyst = [G("amethyst", "Amethyst"), GC("amethyst", "Amethyst"), S_TRT, S_DISP];

C.opal = {
  en: {
    title: "Opal: Play-of-Colour, Types and Careful Wear | SILAVU",
    desc: "Opal is hydrated silica whose play-of-colour comes from diffraction. Black, white, crystal and fire opal, doublets, treatments, wear and gentle cleaning.",
    lede: "Opal is hydrated, non-crystalline silica. Precious opal shows play-of-colour: flashes of spectral colour that move as the stone turns, produced as light diffracts through orderly stacks of tiny silica spheres. Opal is soft (5–6.5 on the Mohs scale) with very poor to fair toughness and contains water, so it needs more care than almost any other gem.",
    id: [
      "In precious opal, silica spheres of even size are packed in regular arrays; their spacing, comparable to the wavelength of light, splits white light into colours, as a diffraction grating does. Larger spheres can produce red, smaller ones only blue and violet, which is why red play-of-colour is rarer. Common opal lacks the ordered structure and shows no play-of-colour.",
      "Opal’s water content varies; some opal can crack (craze) as it loses water. Opal from Ethiopia’s Welo region is often hydrophane: it can absorb water and turn temporarily transparent or lose its play-of-colour until it dries."
    ],
    origins: "Australia (the great majority of precious opal: black opal from Lightning Ridge, boulder opal from Queensland, white opal from Coober Pedy), Ethiopia, Mexico (fire opal), Brazil and the United States (Nevada).",
    colour: ["Opal is judged by its body tone, from black to white, and by its play-of-colour: brightness, the range of colours (red is the rarest), the pattern, and how evenly it covers the stone. Fire opal is valued for a transparent, vivid orange body and may or may not show play-of-colour."],
    colours: [["Black opal", "Dark body tone that makes the colours glow.", "#0b0d12"], ["White or light opal", "Milky body with softer play-of-colour.", "#cfd2d8"], ["Crystal opal", "Transparent to semi-transparent, colours seen in depth.", "#6b7078"], ["Fire opal", "Transparent yellow to red-orange body, often faceted.", "#e2651c"]],
    optics: ["Opal is amorphous and singly refractive, with a low refractive index (GIA: 1.37–1.47). Dispersion plays no part in its colours: play-of-colour is diffraction, which is why the colours move with the angle of view. In the viewer, the cabochon’s patches each light at their own angle as you turn it; that is an illustration of the principle, not a simulation of a particular stone."],
    dur: ["GIA gives opal a hardness of 5 to 6.5 and toughness from very poor to fair. High heat and sudden temperature changes can fracture it. It is softer than everyday dust, so its polish dulls with wear and can be renewed by repolishing."],
    trtIntro: ["Opal treatments aim to improve the background or stabilise the stone. Assembled opals are not treatments but must be disclosed just as clearly."],
    trt: [["Impregnation with oil, wax or plastic", "c", "GIA lists it among opal treatments; it improves appearance and stability. Avoid heat and solvents."],
      ["Smoke and sugar-acid treatment", "o", "Darkens the background of porous opal to make play-of-colour stand out."],
      ["Dye", "o", "Used on porous material, including some Ethiopian opal."],
      ["Doublets and triplets", "c", "A thin slice of opal glued to a dark backing (doublet), sometimes capped with clear quartz or glass (triplet). Affordable, but not a solid opal; never soak them."]],
    syn: "Synthetic opal, first produced commercially in the 1970s, has the same structure of silica spheres and shows play-of-colour. Its patches often show a regular, “snakeskin” or columnar pattern under magnification.",
    sim: "Plastic and resin imitations and glass (“opalite” or slocum stone) imitate opal; some imitations are polymer-impregnated synthetic material.",
    tell: "Magnification reveals synthetic patterns and the glue line of doublets and triplets (look at the side of the stone). A laboratory can confirm natural, synthetic and treated opal.",
    wear: ["Opal is at its best in earrings, pendants and brooches. A ring is possible with a protective setting, worn with care and removed for any work with the hands. Doublets and triplets should never be immersed in water."],
    care: ["GIA: the only safe way to clean opal is with warm, soapy water; avoid ultrasonic and steam. Never soak doublets or triplets: water can weaken the adhesive. Avoid heat and sudden temperature changes, and store opal away from hard gems that could scratch it."],
    anniv: "14th",
    lore: ["Opal is a birthstone for October, with tourmaline, and the gem of the 14th wedding anniversary. GIA traces its name to the Sanskrit <em>upala</em>, precious stone, which became <em>opalus</em> in Rome. A 19th-century reputation for bad luck, often attributed to a novel of the period, has long given way to admiration."],
    faq: [["What causes opal’s play-of-colour?", "Diffraction of light by tiny, regularly stacked silica spheres. The colour depends on the spacing and the angle of view, which is why it moves as you turn the stone."],
      ["Should I keep my opal in water?", "No. Normal room conditions are fine for most opal. Soaking can damage doublets and triplets and can temporarily change hydrophane opal."],
      ["Is opal suitable for an engagement ring?", "Only with care. It is soft and can crack from knocks or heat; a protective setting and occasional wear are wise."],
      ["What is the difference between a doublet and a solid opal?", "A solid opal is opal throughout. A doublet is a thin slice of opal glued to a backing; a triplet adds a clear cap. Both cost far less and must be disclosed."]],
    cta: "No photograph does justice to play-of-colour: it lives in movement. Opal is a stone to be seen in the hand."
  },
  he: {
    title: "אופל: משחק צבעים, סוגים וענידה זהירה | SILAVU",
    desc: "אופל הוא סיליקה מימית שמשחק הצבעים שלה נובע מעקיפת אור. אופל שחור, לבן, קריסטל ואש, דאבלטים וטריפלטים, טיפולים, ענידה זהירה וניקוי עדין.",
    lede: "אופל הוא סיליקה מימית שאינה גבישית. אופל יקר מראה משחק צבעים: הבזקים של צבעי הקשת הזזים כשהאבן מסתובבת, הנוצרים כשהאור עובר עקיפה בערימות מסודרות של כדוריות סיליקה זעירות. האופל רך (5–6.5 בסולם מוס), בעמידות חלשה מאוד עד בינונית לשבר ומכיל מים, ולכן הוא דורש יותר זהירות כמעט מכל אבן אחרת.",
    id: [
      "באופל יקר, כדוריות סיליקה בגודל אחיד ארוזות במערכים סדירים; המרווח ביניהן, הקרוב לאורך הגל של האור, מפרק אור לבן לצבעים, כמו סריג עקיפה. כדוריות גדולות יותר יכולות להפיק אדום, קטנות יותר רק כחול וסגול, ולכן משחק צבעים אדום נדיר יותר. לאופל רגיל אין המבנה המסודר, והוא אינו מראה משחק צבעים.",
      "תכולת המים באופל משתנה; אופל מסוים עלול להיסדק כשהוא מאבד מים. אופל מאזור וולו שבאתיופיה הוא לעיתים קרובות הידרופן: הוא סופג מים ועשוי להפוך זמנית לשקוף או לאבד את משחק הצבעים עד שיתייבש."
    ],
    origins: "אוסטרליה (רוב האופל היקר: אופל שחור מלייטנינג רידג', אופל בולדר מקווינסלנד, אופל לבן מקובר פדי), אתיופיה, מקסיקו (אופל אש), ברזיל וארצות הברית (נבדה).",
    colour: ["אופל נשפט לפי טון הגוף, משחור ועד לבן, ולפי משחק הצבעים: הבהירות, טווח הצבעים (האדום הנדיר ביותר), הדוגמה, ועד כמה הוא מכסה את האבן באופן אחיד. אופל אש מוערך בזכות גוף כתום שקוף ועז, וייתכן שיראה משחק צבעים וייתכן שלא."],
    colours: [["אופל שחור", "טון גוף כהה שגורם לצבעים לזהור.", "#0b0d12"], ["אופל לבן או בהיר", "גוף חלבי עם משחק צבעים רך יותר.", "#cfd2d8"], ["אופל קריסטל", "שקוף עד שקוף למחצה, הצבעים נראים בעומק.", "#6b7078"], ["אופל אש", "גוף שקוף צהוב עד כתום־אדום, לעיתים קרובות מלוטש בפאות.", "#e2651c"]],
    optics: ["אופל הוא אמורפי ובעל שבירה יחידה, עם מקדם שבירה נמוך (לפי <bdi>GIA</bdi>: <bdi>1.37–1.47</bdi>). לנפיצה אין חלק בצבעיו: משחק הצבעים הוא עקיפה, ולכן הצבעים זזים עם זווית המבט. בהדמיה, כל כתם בקבושון נדלק בזווית משלו כשמסובבים אותו; זהו איור של העיקרון, לא הדמיה של אבן מסוימת."],
    dur: ["<bdi>GIA</bdi> מעניק לאופל קשיות של 5 עד 6.5 ועמידות לשבר מחלשה מאוד ועד בינונית. חום גבוה ושינויי טמפרטורה פתאומיים עלולים לסדוק אותו. הוא רך מהאבק היומיומי, ולכן הליטוש שלו מתעמעם עם הענידה, ואפשר לחדש אותו בליטוש מחדש."],
    trtIntro: ["טיפולים באופל נועדו לשפר את הרקע או לייצב את האבן. אופלים מורכבים אינם טיפול, אך חובה לגלות אותם באותה בהירות."],
    trt: [["החדרת שמן, שעווה או פלסטיק", "c", "<bdi>GIA</bdi> מונה אותה בין הטיפולים באופל; היא משפרת מראה ויציבות. הימנעו מחום וממסים."],
      ["טיפול עשן וטיפול סוכר־חומצה", "o", "מכהים את הרקע של אופל נקבובי כדי שמשחק הצבעים יבלוט."],
      ["צביעה", "o", "בחומר נקבובי, כולל אופל אתיופי מסוים."],
      ["דאבלטים וטריפלטים", "c", "פרוסה דקה של אופל המודבקת לגב כהה (דאבלט), לעיתים עם כיפה של קוורץ או זכוכית שקופה (טריפלט). נגישים במחיר, אך אינם אופל מלא; לעולם אין להשרות אותם."]],
    syn: "אופל סינתטי, שיוצר מסחרית לראשונה בשנות ה־70, בעל אותו מבנה של כדוריות סיליקה ומראה משחק צבעים. בכתמים שלו נראית לעיתים קרובות בהגדלה דוגמה סדירה, דמוית ״עור נחש״ או עמודים.",
    sim: "חיקויים מפלסטיק ומשרף וזכוכית (״אופליט״ או אבן סלוקום) מחקים אופל; חלק מהחיקויים הם חומר סינתטי שהוחדר בפולימר.",
    tell: "הגדלה חושפת דוגמאות סינתטיות ואת קו ההדבקה של דאבלטים וטריפלטים (הסתכלו על צד האבן). מעבדה יכולה לאשר אופל טבעי, סינתטי ומטופל.",
    wear: ["אופל במיטבו בעגילים, בתליונים ובסיכות. טבעת אפשרית בשיבוץ מגן, בענידה זהירה ובהסרה לפני כל עבודה בידיים. דאבלטים וטריפלטים לעולם אין לטבול במים."],
    care: ["לפי <bdi>GIA</bdi>: הדרך הבטוחה היחידה לנקות אופל היא במים פושרים וסבון; הימנעו מאולטרסוני ומקיטור. לעולם אל תשרו דאבלטים או טריפלטים: המים עלולים להחליש את הדבק. הימנעו מחום ומשינויי טמפרטורה פתאומיים, ואחסנו את האופל הרחק מאבנים קשות שעלולות לשרוט אותו."],
    anniv: "14",
    lore: ["אופל הוא אבן חודש לאוקטובר, לצד הטורמלין, ואבן יום הנישואים ה־14. <bdi>GIA</bdi> מייחס את שמו למילה הסנסקריטית <bdi lang=\"sa\">upala</bdi>, אבן יקרה, שהפכה ל־<bdi lang=\"la\">opalus</bdi> ברומא. מוניטין של מזל רע מהמאה ה־19, המיוחס לעיתים קרובות לרומן מאותה תקופה, פינה מזמן את מקומו להערצה."],
    faq: [["מה יוצר את משחק הצבעים באופל?", "עקיפה של אור בכדוריות סיליקה זעירות הערומות בסדר קבוע. הצבע תלוי במרווח ובזווית המבט, ולכן הוא זז כשמסובבים את האבן."],
      ["כדאי לשמור את האופל במים?", "לא. תנאי חדר רגילים מתאימים לרוב האופלים. השריה עלולה לפגוע בדאבלטים ובטריפלטים ולשנות זמנית אופל הידרופן."],
      ["אופל מתאים לטבעת אירוסין?", "רק בזהירות. הוא רך ועלול להיסדק ממכות או מחום; שיבוץ מגן וענידה לאירועים הם בחירה נבונה."],
      ["מה ההבדל בין דאבלט לאופל מלא?", "אופל מלא הוא אופל לכל עומקו. דאבלט הוא פרוסה דקה של אופל המודבקת לגב; טריפלט מוסיף כיפה שקופה. שניהם זולים בהרבה, וחובה לגלות אותם."]],
    cta: "שום צילום אינו עושה צדק למשחק הצבעים: הוא חי בתנועה. אופל היא אבן שצריך לראות ביד."
  }
};
SRC.opal = [G("opal", "Opal"), GC("opal", "Opal"), S_TRT, S_US, "GIA, “October Birthstones” (gia.edu/birthstones/october-birthstones)"];

C.pearl = {
  en: {
    title: "Pearls: Types, Value Factors and Gentle Care | SILAVU",
    desc: "Pearls are organic gems of nacre, 2.5–3 on the Mohs scale. Akoya, South Sea, Tahitian and freshwater, natural vs cultured, imitations, wear and care.",
    lede: "A pearl is an organic gem grown inside a mollusc, built from layers of nacre: microscopic platelets of aragonite (calcium carbonate) bound with an organic protein. Almost all pearls sold today are cultured. They are soft (2.5–3 on the Mohs scale) and sensitive to acids, cosmetics and heat, so pearls ask for gentle wear: last on, first off.",
    id: [
      "A natural pearl forms without human help, around an irritant or within the mollusc’s tissue; natural pearls are now rare and found mostly in historic jewellery. A cultured pearl forms after a person implants a bead and/or a piece of mantle tissue. Saltwater cultured pearls usually have a shell bead nucleus; most freshwater cultured pearls are tissue-nucleated and solid nacre.",
      "GIA describes pearl quality through seven value factors: size, shape, colour, lustre, surface quality, nacre quality and, for strands, matching. Lustre, the sharpness and brightness of reflections on the surface, is the most important single factor."
    ],
    origins: "Akoya: Japan and China. South Sea: Australia, Indonesia and the Philippines. Tahitian: French Polynesia. Freshwater: mostly China. Natural pearls were historically fished in the Persian Gulf, the Gulf of Mannar and elsewhere.",
    colour: ["Pearl colour has three parts: the body colour, an overtone (a translucent colour over the surface, such as rosé, silver or green) and, in some pearls, orient, an iridescent shimmer just below the surface. Preference varies by culture and complexion; no single colour is correct."],
    colours: [["Akoya", "Usually white to cream with rosé or silver overtone; classic round strands.", "#e8e3dc"], ["South Sea", "White, silver and golden; the largest cultured pearls.", "#d8ae62"], ["Tahitian", "Natural dark colours, grey to black, with green, aubergine or peacock overtones.", "#3a3d44"], ["Freshwater", "White and pastel pinks and lavenders; many shapes.", "#ebe0de"]],
    optics: ["Pearls are not cut, and refractive index, dispersion and pleochroism are not used to judge them. GIA lists a refractive index range of 1.52–1.69 for the aragonite of nacre. What matters optically is lustre and orient, both produced by light reflecting from the many thin, overlapping layers of nacre. In the viewer, the pearl’s reflections are sharp on a softly lit body, which is the look of good lustre."],
    dur: ["GIA ranks pearl at about 2.5 on the Mohs scale: easily scratched and abraded. Toughness is usually good, but age, dehydration and excessive bleaching can make pearls more fragile. High heat can burn or crack them, and all acids, including perspiration, perfume and some cosmetics, can damage the surface."],
    trtIntro: ["Pearl treatments are common and range from routine to significant."],
    trt: [["Bleaching", "u", "Hydrogen peroxide lightens and evens the colour of almost all white pearls. Stable in normal wear."],
      ["Dye", "c", "Produces colours from gold to black, especially in freshwater and akoya pearls. Can fade or alter."],
      ["Irradiation", "o", "Turns some pearls dark grey; stable."],
      ["Coating and polishing", "o", "Coatings improve lustre or durability but can wear away."]],
    syn: "There is no commercially significant synthetic pearl: a pearl needs a mollusc. Cultured pearls are real pearls grown with human help.",
    sim: "Imitation pearls are glass, plastic or shell beads coated with a pearlescent finish, from fish-scale essence to modern lacquers. Some high-quality imitations are convincing at first glance.",
    tell: "Rubbed gently against the edge of a tooth, real pearls usually feel slightly gritty and imitations smooth; it is a hint, not proof. Laboratories use X-radiography to distinguish natural from cultured pearls and other tests for treatments and imitations.",
    wear: ["Pearls are ideal in necklaces, earrings and pendants. Rings and bracelets are exposed to knocks and abrasion; wear them occasionally. Put pearls on after perfume, hairspray and make-up, and remove them before exercise or swimming. Strands worn often should be checked and restrung periodically, as silk stretches and frays."],
    care: ["GIA: never clean pearls in an ultrasonic or steam cleaner. For routine care, wipe them with a soft, clean cloth after each wearing. Clean thoroughly from time to time with warm, soapy water, and let a strung necklace dry completely before wearing it. Keep pearls away from cosmetics, hairspray, perfume and perspiration, and store them separately so harder gems cannot scratch them."],
    anniv: "3rd and 30th",
    lore: ["Pearl is a birthstone for June, with alexandrite and moonstone, and the gem of the 3rd and 30th wedding anniversaries. Across many cultures pearls have been linked to the moon, purity and wisdom; for centuries before culturing, they were among the most expensive treasures in the world."],
    faq: [["Are cultured pearls real pearls?", "Yes. A cultured pearl is grown by a mollusc; a person only starts the process. Natural pearls form without any human help and are much rarer."],
      ["Which pearl type is the most valuable?", "It depends on quality more than type. Fine South Sea and Tahitian pearls are generally the most expensive because of their size; fine akoya strands are prized for their lustre and matching."],
      ["How do I clean pearls?", "Wipe them with a soft cloth after each wearing. Occasionally use warm, soapy water and let strands dry fully. Never use ultrasonic or steam."],
      ["How often should a pearl necklace be restrung?", "It depends on how often it is worn. A strand worn regularly should be checked often and restrung when the silk stretches or looks discoloured; many jewellers suggest every year or two for frequent wear."]],
    cta: "Lustre is the quality photographs capture least. Pearls are best compared side by side, against the skin, in daylight."
  },
  he: {
    title: "פנינים: סוגים, גורמי ערך וטיפול עדין | SILAVU",
    desc: "פנינים הן אבני חן אורגניות מנקר, בקשיות 2.5–3. אקויה, דרום הים, טהיטיות ומים מתוקים, טבעיות מול מתורבתות, חיקויים, ענידה ותחזוקה.",
    lede: "פנינה היא אבן חן אורגנית הגדלה בתוך רכיכה, הבנויה משכבות של נקר: לוחיות זעירות של ארגוניט (סידן פחמתי) המחוברות בחלבון אורגני. כמעט כל הפנינים הנמכרות כיום מתורבתות. הן רכות (2.5–3 בסולם מוס) ורגישות לחומצות, לקוסמטיקה ולחום, ולכן פנינים מבקשות ענידה עדינה: אחרונות לענוד, ראשונות להסיר.",
    id: [
      "פנינה טבעית נוצרת ללא עזרת אדם, סביב גורם מגרה או בתוך רקמת הרכיכה; פנינים טבעיות נדירות כיום ונמצאות בעיקר בתכשיטים היסטוריים. פנינה מתורבתת נוצרת אחרי שאדם השתיל חרוז ו/או פיסת רקמת מעטפת. בפנינים מתורבתות ממים מלוחים יש בדרך כלל גרעין של חרוז צדף; רוב הפנינים המתורבתות ממים מתוקים מגורענות ברקמה ועשויות נקר מלא.",
      "<bdi>GIA</bdi> מתאר את איכות הפנינה בשבעה גורמי ערך: גודל, צורה, צבע, ברק, איכות פני השטח, איכות הנקר, ובמחרוזות, ההתאמה. הברק, החדות והבהירות של ההשתקפויות על פני השטח, הוא הגורם החשוב ביותר."
    ],
    origins: "אקויה: יפן וסין. דרום הים: אוסטרליה, אינדונזיה והפיליפינים. טהיטיות: פולינזיה הצרפתית. מים מתוקים: בעיקר סין. פנינים טבעיות נדוגו בעבר במפרץ הפרסי, במפרץ מנאר ובמקומות נוספים.",
    colour: ["לצבע הפנינה שלושה חלקים: צבע הגוף, גוון־על (צבע שקוף על פני השטח, כמו ורדרד, כסוף או ירוק), ובפנינים מסוימות אוריינט, ניצוץ קשתי מתחת לפני השטח. ההעדפה משתנה לפי תרבות וגוון עור; אין צבע אחד נכון."],
    colours: [["אקויה", "בדרך כלל לבן עד שמנת עם גוון־על ורדרד או כסוף; מחרוזות עגולות קלאסיות.", "#e8e3dc"], ["דרום הים", "לבן, כסוף וזהוב; הפנינים המתורבתות הגדולות ביותר.", "#d8ae62"], ["טהיטיות", "צבעים כהים טבעיים, אפור עד שחור, עם גוון־על ירוק, חציל או טווס.", "#3a3d44"], ["מים מתוקים", "לבן וגווני פסטל של ורוד ולבנדר; צורות רבות.", "#ebe0de"]],
    optics: ["פנינים אינן מלוטשות בפאות, ומקדם שבירה, נפיצה ופלאוכרואיזם אינם משמשים לשיפוטן. <bdi>GIA</bdi> מציין טווח מקדם שבירה של <bdi>1.52–1.69</bdi> לארגוניט שבנקר. מה שחשוב אופטית הוא הברק והאוריינט, שניהם נוצרים מהחזרת אור מהשכבות הרבות, הדקות והחופפות של הנקר. בהדמיה, ההשתקפויות בפנינה חדות על גוף מואר ברכות, וזה המראה של ברק טוב."],
    dur: ["<bdi>GIA</bdi> מדרג את הפנינה בכ־2.5 בסולם מוס: נשרטת ונשחקת בקלות. העמידות לשבר בדרך כלל טובה, אבל גיל, התייבשות והלבנה מופרזת עלולים להחליש פנינים. חום גבוה עלול לשרוף או לסדוק אותן, וכל החומצות, כולל זיעה, בושם וחלק מהקוסמטיקה, עלולות לפגוע בפני השטח."],
    trtIntro: ["טיפולים בפנינים נפוצים, ונעים משגרתיים ועד משמעותיים."],
    trt: [["הלבנה", "u", "מי חמצן מבהירים ומאחדים את הצבע של כמעט כל הפנינים הלבנות. יציבה בענידה רגילה."],
      ["צביעה", "c", "יוצרת צבעים מזהב ועד שחור, בעיקר בפנינים ממים מתוקים ובאקויה. עלולה לדהות או להשתנות."],
      ["הקרנה", "o", "הופכת פנינים מסוימות לאפור כהה; יציבה."],
      ["ציפוי וליטוש", "o", "ציפויים משפרים ברק או עמידות, אך עלולים להישחק."]],
    syn: "אין פנינה סינתטית משמעותית מסחרית: פנינה זקוקה לרכיכה. פנינים מתורבתות הן פנינים אמיתיות שגדלו בעזרת אדם.",
    sim: "פנינים מחוקות הן חרוזי זכוכית, פלסטיק או צדף המצופים בגימור פניני, מתמצית קשקשי דגים ועד לכות מודרניות. חלק מהחיקויים האיכותיים משכנעים במבט ראשון.",
    tell: "בשפשוף עדין בקצה השן, פנינים אמיתיות מרגישות בדרך כלל מעט גרגריות וחיקויים חלקים; זה רמז, לא הוכחה. מעבדות משתמשות ברנטגן כדי להבחין בין פנינים טבעיות למתורבתות, ובבדיקות אחרות לטיפולים ולחיקויים.",
    wear: ["פנינים מושלמות בשרשראות, בעגילים ובתליונים. טבעות וצמידים חשופים למכות ולשחיקה; ענדו אותם לאירועים. ענדו פנינים אחרי בושם, ספריי לשיער ואיפור, והסירו אותן לפני ספורט או שחייה. מחרוזות שנענדות לעיתים קרובות יש לבדוק ולהשחיל מחדש מעת לעת, כי חוט המשי נמתח ונשחק."],
    care: ["לפי <bdi>GIA</bdi>: לעולם אין לנקות פנינים במנקה אולטרסוני או בקיטור. לטיפול שוטף, נגבו אותן במטלית רכה ונקייה אחרי כל ענידה. נקו ביסודיות מדי פעם במים פושרים וסבון, ותנו למחרוזת מושחלת להתייבש לגמרי לפני שתענדו אותה. הרחיקו פנינים מקוסמטיקה, מספריי לשיער, מבושם ומזיעה, ואחסנו אותן בנפרד כדי שאבנים קשות לא ישרטו אותן."],
    anniv: "3 ו־30",
    lore: ["פנינה היא אבן חודש ליוני, לצד אלכסנדרייט ואבן הירח, ואבן יום הנישואים ה־3 וה־30. בתרבויות רבות נקשרו פנינים לירח, לטוהר ולחוכמה; במשך מאות שנים, לפני התרבות, הן היו מהאוצרות היקרים בעולם."],
    faq: [["פנינים מתורבתות הן פנינים אמיתיות?", "כן. פנינה מתורבתת גדלה ברכיכה; אדם רק מתחיל את התהליך. פנינים טבעיות נוצרות ללא כל עזרת אדם ונדירות בהרבה."],
      ["איזה סוג פנינה הוא היקר ביותר?", "זה תלוי באיכות יותר מאשר בסוג. פנינים משובחות מדרום הים ומטהיטי הן בדרך כלל היקרות ביותר בזכות גודלן; מחרוזות אקויה משובחות מוערכות בזכות הברק וההתאמה."],
      ["איך מנקים פנינים?", "נגבו אותן במטלית רכה אחרי כל ענידה. מדי פעם השתמשו במים פושרים וסבון ותנו למחרוזות להתייבש לגמרי. לעולם לא אולטרסוני או קיטור."],
      ["כל כמה זמן יש להשחיל מחדש מחרוזת פנינים?", "זה תלוי בתדירות הענידה. מחרוזת שנענדת באופן קבוע כדאי לבדוק לעיתים קרובות ולהשחיל מחדש כשהמשי נמתח או משנה צבע; צורפים רבים ממליצים פעם בשנה או שנתיים בענידה תכופה."]],
    cta: "הברק הוא התכונה שצילומים לוכדים פחות מכול. פנינים כדאי להשוות זו לצד זו, על העור, באור יום."
  }
};
SRC.pearl = [G("pearl", "Pearl"), GC("pearl", "Pearl"), S_TRT, S_US, "GIA, “Pearl Quality Factors” (gia.edu/pearl-quality-factor)"];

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

/* ───────────────────────── templates ───────────────────────── */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ARROW = `<svg class="g-arrow" viewBox="0 0 20 10" aria-hidden="true"><path d="M0 5h19M15 1l4 4-4 4"/></svg>`;
const ORDER = STONES.map((s) => s.s);
const lat = (s, he) => (he ? `<bdi>${s}</bdi>` : s);             // Latin text and numbers stay whole inside Hebrew
/* in Hebrew, a number range such as 7.5–8 must stay one left-to-right unit, or the bidi algorithm reverses it */
const heNums = (html) => { let inBdi = 0; return html.replace(/(<[^>]*>)|([^<]+)/g, (m, tag, text) => { if (tag) { if (/^<bdi\b/.test(tag)) inBdi++; else if (tag === "</bdi>") inBdi--; return tag; } return inBdi ? text : text.replace(/(\d+(?:\.\d+)?–\d+(?:\.\d+)?)/g, "<bdi>$1</bdi>"); }); };
const mainColour = (s) => (s.v[0].c || s.v[0].body);

/* the still shown before the first live frame (and instead of it where WebGL is missing): the stone drawn face-up
   inside the circle the live rendering fills, with its body colour deepening towards the edge */
function fallback(s) {
  const v = s.v[0], c = v.c || v.body || "#888", cut = s.cut, id = "gmfb-" + s.s;
  const line = `stroke="rgba(243,237,226,.22)" stroke-width=".5" fill="none"`;
  const grad = `<defs><radialGradient id="${id}" cx="45%" cy="40%" r="62%"><stop offset="0" stop-color="${c}" stop-opacity="1"/><stop offset=".62" stop-color="${c}" stop-opacity=".78"/><stop offset="1" stop-color="#000" stop-opacity=".9"/></radialGradient></defs>`;
  const fill = `fill="url(#${id})"`;
  let shape = "", facets = "";
  if (cut === "pearl") { shape = `<circle cx="100" cy="100" r="66" ${fill}/>`; facets = `<circle cx="100" cy="100" r="66" ${line}/>`; }
  else if (cut === "cab") { shape = `<ellipse cx="100" cy="100" rx="62" ry="80" ${fill}/>`; facets = `<ellipse cx="100" cy="100" rx="62" ry="80" ${line}/>`; }
  else if (cut === "emerald") {
    shape = `<path d="M70 26h60l16 16v116l-16 16H70l-16-16V42z" ${fill}/>`;
    facets = `<path d="M70 26h60l16 16v116l-16 16H70l-16-16V42z" ${line}/><path d="M76 40h48l9 9v102l-9 9H76l-9-9V49z" ${line}/><path d="M82 54h36l5 5v82l-5 5H82l-5-5V59z" ${line}/>`;
  } else {
    const rx = cut === "round" ? 72 : cut === "cushion" ? 70 : 58, ry = cut === "round" ? 72 : cut === "cushion" ? 74 : 80;
    const P = (k, a, b) => Array.from({ length: k }, (_, i) => { const t = (i / k) * Math.PI * 2; return [100 + Math.cos(t) * a, 100 + Math.sin(t) * b]; });
    shape = cut === "cushion" ? `<rect x="${100 - rx}" y="${100 - ry}" width="${rx * 2}" height="${ry * 2}" rx="34" ${fill}/>` : `<ellipse cx="100" cy="100" rx="${rx}" ry="${ry}" ${fill}/>`;
    const tab = P(8, rx * 0.55, ry * 0.55), out = P(8, rx, ry);
    facets = `<polygon points="${tab.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ")}" ${line}/>` + tab.map((p, i) => `<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${out[i][0].toFixed(1)} ${out[i][1].toFixed(1)}" ${line}/>`).join("") +
      (cut === "cushion" ? `<rect x="${100 - rx}" y="${100 - ry}" width="${rx * 2}" height="${ry * 2}" rx="34" ${line}/>` : `<ellipse cx="100" cy="100" rx="${rx}" ry="${ry}" ${line}/>`);
  }
  return `<svg class="gm-fb" viewBox="0 0 200 200" aria-hidden="true">${grad}${shape}${facets}</svg>`;
}

function controls(L, s, opts = {}) {
  const t = T[L];
  const vars = s && s.v.length > 1 ? `<div class="gm-vars" role="group" aria-label="${t.variety}">${s.v.map((v, i) => `<button type="button" data-var="${v.k}" aria-pressed="${i === 0}"><i style="--c:${v.c || v.body}"></i>${esc(v.n[L])}</button>`).join("")}</div>` : "";
  const light = `<div class="gm-light${s && s.s === "alexandrite" ? " gm-alex" : ""}" role="group" aria-label="${t.light}"><span class="gm-cl">${t.light}</span><button type="button" data-light="day" aria-pressed="true">${t.day}</button><button type="button" data-light="inc" aria-pressed="false">${t.inc}</button></div>`;
  const turn = `<label class="gm-turn"><span class="gm-cl">${t.turn}</span><input type="range" min="0" max="359" step="1" value="29"></label>`;
  return `<div class="gm-ctl">${opts.beyond || ""}${vars}${light}${turn}</div>`;
}
function view(L, s, kind) {
  const t = T[L];
  return `<div class="gm-view gm-v-${kind}">${fallback(s)}<canvas class="gm-cv" role="img" aria-label="${esc(t.viewerAria(s.n[L]))}"></canvas><p class="gm-nogl-note g-small">${t.nogl}</p><p class="gm-hint" aria-hidden="true">${t.drag}</p></div>`;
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
  /* sections share one universe but not one layout: the heading beside (side), above (top), on the far side (end),
     or centred over a narrow column (centre) */
  const sec = (id, title, inner, lay = "side", cls = "") => lay === "side" || lay === "end"
    ? `<section class="gm-sec gm-L-${lay} ${cls}" id="${id}" aria-labelledby="${id}-h"><div class="g-wrap gm-grid"><h2 class="g-h2" id="${id}-h">${title}</h2><div class="gm-col">${inner}</div></div></section>`
    : `<section class="gm-sec gm-L-${lay} ${cls}" id="${id}" aria-labelledby="${id}-h"><div class="g-wrap"><h2 class="g-h2 gm-bigh" id="${id}-h">${title}</h2><div class="gm-col">${inner}</div></div></section>`;
  const quick = `<dl class="gm-quick"><div><dt>${t.rows.mohs}</dt><dd class="g-num">${lat(s.mohs, he)}</dd></div><div><dt>${t.rows.ri}</dt><dd class="g-num">${lat(s.ri, he)}</dd></div><div><dt>${t.rows.tough}</dt><dd>${t.tough[s.tough]}</dd></div>${s.birth ? `<div><dt>${t.birth}</dt><dd>${s.birth[L]}</dd></div>` : ""}</dl>`;
  const [id1, ...idRest] = c.id;
  const body = `<link rel="stylesheet" href="@/assets/gems.css">
<article class="gm gm-page" style="--gc:${mainColour(s)}">
  <header class="gm-hero">
    <div class="gm-stage gm-single" data-stone="${s.s}">
      <div class="gm-scene">
        ${view(L, s, "hero")}
        <div class="gm-hero-t g-wrap">
          <p class="g-k">${t.ch} · ${s.min[L]}</p>
          <h1 class="g-h1 gm-hn">${c.h1 || s.n[L]}</h1>
          <p class="gm-hv"><i aria-hidden="true"></i><span data-f="hvar">${esc(s.v[0].n[L])}</span></p>
        </div>
      </div>
      <div class="g-wrap gm-hctl">${controls(L, s)}</div>
    </div>
  </header>
  <section class="gm-intro g-wrap" aria-label="${esc(s.n[L])}">
    <p class="gm-lede">${c.lede}</p>
    <div class="gm-intro-r">${quick}<p class="gm-vnote g-small">${t.viewerNote}</p></div>
  </section>
  ${sec("identity", t.secs.id, `<p class="gm-pull">${id1}</p><div class="gm-id2"><div class="g-prose">${ps(idRest)}</div><div class="gm-origins"><p class="gm-cl">${he ? "מקורות עיקריים" : "Principal sources"}</p><p>${c.origins}</p></div></div>`, "top")}
  ${sec("colour", t.secs.col, `<div class="g-prose">${ps(c.colour)}</div><ul class="gm-cols">${c.colours.map(([n, d, col]) => `<li><i style="--c:${col}"></i><div><h3 class="g-h3">${n}</h3><p>${d}</p></div></li>`).join("")}</ul>`, "side")}
  ${sec("optics", t.secs.opt, `${dataTable(L, s)}<div class="g-prose">${ps(c.optics)}</div>`, "end")}
  ${sec("durability", t.secs.dur, `${mohsScale(L, s)}<div class="g-prose">${ps(c.dur)}</div>`, "centre")}
  ${sec("treatments", t.secs.trt, `<div class="g-prose">${ps(c.trtIntro)}</div><ul class="gm-trt">${c.trt.map(([n, f, d]) => `<li><div class="gm-trt-h"><h3 class="g-h3">${n}</h3><span class="gm-freq gm-f-${f}">${t.freq[f]}</span></div><p>${d}</p></li>`).join("")}</ul>`, "top")}
  ${sec("synthetics", t.secs.syn, `<div class="gm-three"><div><h3 class="g-h3">${t.syn}</h3><p>${c.syn}</p></div><div><h3 class="g-h3">${t.sim}</h3><p>${c.sim}</p></div><div><h3 class="g-h3">${t.tell}</h3><p>${c.tell}</p></div></div>`, "side")}
  ${sec("jewellery", t.secs.wear, `<p class="gm-verdict">${t.ring[s.ring]}</p><div class="g-prose">${ps(c.wear)}</div>`, "centre")}
  ${sec("care", t.secs.care, `${careTable(L, s)}<div class="g-prose">${ps(c.care)}</div><p><a href="@/${P}jewellery-care/">${t.careLink}</a></p>`, "end")}
  ${sec("tradition", t.secs.trad, `<p class="gm-label">${t.tradition}</p><dl class="gm-trad">${s.birth ? `<div><dt>${t.birth}</dt><dd>${s.birth[L]}</dd></div>` : ""}${c.anniv ? `<div><dt>${t.anniv}</dt><dd>${c.anniv}</dd></div>` : ""}</dl><div class="g-prose">${ps(c.lore)}<p class="g-small">${t.tradNote}</p></div>`, "side", "gm-tradsec")}
  ${sec("faq", t.faq, `<div class="g-faq">${c.faq.map(([q, a]) => `<details><summary>${q}</summary><div><p>${a}</p></div></details>`).join("")}</div>`, "side")}
  <nav class="gm-pn g-wrap" aria-label="${t.back}">
    <a class="gm-pn-a" href="@/${P}gemstones/${prev.s}/" style="--c:${mainColour(prev)}"><span class="gm-cl">${t.prev}</span><span class="gm-pn-n">${prev.n[L]}</span></a>
    <a class="gm-pn-all" href="@/${P}gemstones/">${t.back}</a>
    <a class="gm-pn-a gm-pn-next" href="@/${P}gemstones/${next.s}/" style="--c:${mainColour(next)}"><span class="gm-cl">${t.next}</span><span class="gm-pn-n">${next.n[L]}</span></a>
  </nav>
  <div class="g-next g-wrap"><p class="g-lede">${c.cta}</p><div class="g-acts"><a class="g-btn solid" href="@@/test68/#concierge">${t.view} ${ARROW}</a><a class="g-btn" href="@@/test68/#concierge">${t.spec}</a></div></div>
  <footer class="gm-src g-wrap"><h2 class="gm-cl">${t.sources}</h2><ol>${SRC[s.s].map((x) => `<li>${lat(x, he)}</li>`).join("")}</ol></footer>
</article>
`;
  return (he ? heNums(body) : body) + json(L, [s]);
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
  const labels = STONES.filter((s) => s.v.some((v) => v.h != null) && s.s !== "opal").map((s) => { const v = s.v.find((x) => x.h != null); return `<span data-s="${s.s}" style="--x:${(v.h * 100).toFixed(2)}%">${s.n[L]}</span>`; }).join("");
  const beyond = `<div class="gm-beyond" role="group" aria-label="${t.beyond}"><span class="gm-cl">${t.beyond}</span>${[["opal", "white"], ["opal", "black"], ["alexandrite", "change"], ["pearl", "akoya"], ["pearl", "tahitian"]].map(([s, v], i) => { const st = BY[s], vv = st.v.find((x) => x.k === v); return `<button type="button" data-pick="${s}" data-v="${v}" aria-pressed="false"><i style="--c:${vv.c || vv.body}"></i>${s === "alexandrite" ? st.n[L] : vv.n[L].split(",")[0]}</button>`; }).join("")}</div>`;
  const index = STONES.map((s) => {
    const bars = s.v.map((v) => `<i style="--c:${v.c || v.body}"></i>`).join("");
    return `<li><a href="@/${P}gemstones/${s.s}/"><span class="gm-ix-c" aria-hidden="true">${bars}</span><span class="gm-ix-n">${s.n[L]}</span><span class="gm-ix-m">${s.min[L]}</span><span class="gm-ix-h"><span class="gm-cl">${he ? "מוס" : "Mohs"}</span> <span class="g-num">${lat(s.mohs, he)}</span></span><span class="gm-ix-w">${t.ring[s.ring]}</span>${ARROW}</a></li>`;
  }).join("");
  const cmp = `<div class="g-table-wrap"><table class="g-table gm-cmp"><caption class="gm-cap">${c.cmpCap}</caption><thead><tr><th scope="col">${he ? "אבן" : "Stone"}</th><th scope="col">${t.rows.mohs}</th><th scope="col">${t.rows.tough}</th><th scope="col">${t.rows.ri}</th><th scope="col">${t.rows.disp}</th><th scope="col">${t.us}</th><th scope="col">${t.st}</th></tr></thead><tbody>${STONES.map((s) => `<tr><th scope="row"><a href="@/${P}gemstones/${s.s}/">${s.n[L]}</a></th><td>${lat(s.mohs, he)}</td><td>${t.tough[s.tough]}</td><td>${lat(s.ri, he)}</td><td>${lat(s.dispS, he)}</td><td class="gm-c-${s.care.us}">${t.care[s.care.us]}</td><td class="gm-c-${s.care.st}">${t.care[s.care.st]}</td></tr>`).join("")}<tr class="gm-ref"><th scope="row"><a href="@/${P}diamonds/">${he ? "יהלום (להשוואה)" : "Diamond (for reference)"}</a></th><td>10</td><td>${he ? "טובה" : "Good"}</td><td>${lat("2.417", he)}</td><td>${lat("0.044", he)}</td><td colspan="2">${he ? "ראו את מדריך הטיפול" : "See the care guide"}</td></tr></tbody></table></div>`;
  const ps = (a) => a.map((p) => `<p>${p}</p>`).join("");
  const out = `<link rel="stylesheet" href="@/assets/gems.css">
<article class="gm gm-lib-page">
  <header class="gm-lhero g-wrap">
    <p class="g-k">${he ? "פרק 03" : "Chapter 03"} · ${t.ch}</p>
    <h1 class="g-h1">${c.h1}</h1>
    <p class="g-lede">${c.lede}</p>
  </header>
  <section class="gm-lstage" aria-label="${c.stageAria}">
    <div class="gm-stage gm-lib" data-stone="emerald">
      <div class="gm-scene">
        ${view(L, first, "lib")}
        <div class="gm-info-w g-wrap"><div class="gm-info" aria-live="polite">
          <p class="g-k" data-f="min">${first.min[L]}</p>
          <p class="gm-name" data-f="name">${first.n[L]}</p>
          <p class="gm-var" data-f="var">${first.v[0].n[L]}</p>
          <dl class="gm-nums"><div><dt>${t.rows.ri}</dt><dd class="g-num" data-f="ri">${lat(first.ri, he)}</dd></div><div><dt>${t.rows.mohs}</dt><dd class="g-num" data-f="mohs">${lat(first.mohs, he)}</dd></div><div><dt>${t.rows.disp}</dt><dd class="g-num" data-f="disp">${lat(first.dispS, he)}</dd></div></dl>
          <a class="gm-more" data-f="link" href="emerald/"><span>${t.read} ${he ? first.n.he : "emerald"}</span> ${ARROW}</a>
        </div></div>
      </div>
      <div class="g-wrap gm-specw">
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
  <div class="g-next g-wrap"><p class="g-lede">${c.cta}</p><div class="g-acts"><a class="g-btn solid" href="@@/test68/#concierge">${t.view} ${ARROW}</a><a class="g-btn" href="@@/test68/#collection">${he ? "גלו את הקולקציה" : "Discover the Collection"}</a></div></div>
  <footer class="gm-src g-wrap"><h2 class="gm-cl">${t.sources}</h2><ol>${SRC.lib.map((x) => `<li>${lat(x, he)}</li>`).join("")}</ol></footer>
</article>
`;
  return (he ? heNums(out) : out) + json(L, STONES);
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
