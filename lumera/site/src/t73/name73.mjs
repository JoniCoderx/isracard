/* One family, one name (the house, 22 Dec 2026: "לשנות הכל ל ICON", like Cartier's LOVE). The four pieces that carry the SILAVU
   knot had four names; now each is ICON and says what it is: MOMENT → ICON Bracelet, SOUL → ICON Necklace, AURA → ICON
   Earrings, and ICON itself → ICON Ring. test73 and guide73 only: this runs over the finished English and Hebrew pages, before
   the Arabic ones are made from them, so the older versions keep their words. The old addresses forward to the new ones. */
import fs from "node:fs";
import path from "node:path";

export const FULL = { icon: { en: "ICON Ring", he: "טבעת ICON", ar: "خاتم ICON" }, moment: { en: "ICON Bracelet", he: "צמיד ICON", ar: "سوار ICON" },
  soul: { en: "ICON Necklace", he: "שרשרת ICON", ar: "عقد ICON" }, aura: { en: "ICON Earrings", he: "עגילי ICON", ar: "أقراط ICON" },
  duet: { en: "DUET Ring", he: "טבעת DUET" }, dbangle: { en: "DUET Bracelet", he: "צמיד DUET" }, dneck: { en: "DUET Necklace", he: "שרשרת DUET" }, dear: { en: "DUET Earrings", he: "עגילי DUET" },
  tria: { en: "TRIA Ring", he: "טבעת TRIA" }, tbangle: { en: "TRIA Bracelet", he: "צמיד TRIA" }, tneck: { en: "TRIA Necklace", he: "שרשרת TRIA" }, tear: { en: "TRIA Earrings", he: "עגילי TRIA" },
  sillage: { en: "SILLAGE Ring", he: "טבעת SILLAGE" }, lbangle: { en: "SILLAGE Bracelet", he: "צמיד SILLAGE" }, lneck: { en: "SILLAGE Necklace", he: "שרשרת SILLAGE" }, lear: { en: "SILLAGE Earrings", he: "עגילי SILLAGE" },
  eclipse: { en: "ÉCLIPSE Ring", he: "טבעת ÉCLIPSE" }, ebrac: { en: "ÉCLIPSE Bracelet", he: "צמיד ÉCLIPSE" }, eneck: { en: "ÉCLIPSE Necklace", he: "שרשרת ÉCLIPSE" }, eear: { en: "ÉCLIPSE Earrings", he: "עגילי ÉCLIPSE" } };
export const SLUGS = { "moment-white-gold-bracelet": "icon-gold-bracelet", "soul-diamond-necklace": "icon-diamond-necklace", "aura-diamond-earrings": "icon-diamond-earrings" };
const OLD = "(MOMENT|SOUL|AURA)", low = (x) => x.toLowerCase(), I = "[\\u2066-\\u2069]?";

/* sentences that spoke of three collections, or of a piece by its name alone */
const SAY = [
  ["SOUL · ICON · MOMENT", "SILAVU ICON"],
  ["Three expressions.<br>Discover MOMENT, ICON and SOUL.", "One signature, three forms.<br>Discover the ICON family."],
  ["Three expressions.&lt;br>Discover MOMENT, ICON and SOUL.", "One signature, three forms.&lt;br>Discover the ICON family."],
  ["Discover MOMENT, ICON and SOUL.", "Discover the ICON family."],
  ["the signature shared by MOMENT, ICON and SOUL", "the signature of the ICON family"],
  ["MOMENT, ICON and SOUL are three distinct collections, all connected by the SILAVU signature.", "The ICON family is a ring, a bracelet, a necklace and earrings, all connected by the SILAVU signature."],
  ["stud earrings from the MOMENT, ICON and SOUL collections.", "stud earrings, with the ICON family at its heart."],
  ["the SILAVU SOUL necklace, the ICON ring and the MOMENT bracelet", "the SILAVU ICON necklace, ring and bracelet"],
  ["MOMENT places the SILAVU mark", "the ICON bracelet places the SILAVU mark"], ["SOUL brings the SILAVU mark", "The ICON necklace brings the SILAVU mark"], ["AURA brings the SILAVU mark", "The ICON earrings bring the SILAVU mark"],
  ["ICON turns the SILAVU mark", "The ICON ring turns the SILAVU mark"],
  ["שרשרת SILAVU SOUL, טבעת ICON וצמיד MOMENT", "השרשרת, הטבעת והצמיד של SILAVU ICON"],
  ["מהקולקציות MOMENT, ICON ו־SOUL.", "ובמרכזם משפחת ICON."],
  ["MOMENT נוצר כחתימה", "צמיד ICON נוצר כחתימה"], ["SOUL מקרבת אליכם", "שרשרת ICON מקרבת אליכם"], ["AURA מביאה את", "עגילי ICON מביאים את"], ["ICON הופכת את סמל", "טבעת ICON הופכת את סמל"],
];
const RE = [
  [new RegExp(`שלושה ביטויים\\.(<br>|&lt;br>)גלו את ${I}MOMENT${I}, ${I}ICON${I} ו־${I}SOUL${I}\\.`, "g"), (m, b) => `חתימה אחת, שלוש צורות.${b}גלו את משפחת ICON.`],
  [new RegExp(`גלו את ${I}MOMENT${I}, ${I}ICON${I} ו־${I}SOUL${I}\\.`, "g"), () => "גלו את משפחת ICON."],
  [/החתימה המשותפת ל־MOMENT, (?:ל־)?ICON (?:ו־|ול־)SOUL/g, () => "החתימה של משפחת ICON"],
  [new RegExp(`${I}MOMENT${I}, ${I}ICON${I} ו־${I}SOUL${I} הן שלוש קולקציות נפרדות, שכולן מחוברות בחתימת SILAVU\\.`, "g"), () => "משפחת ICON היא טבעת, צמיד, שרשרת ועגילים, שכולם מחוברים בחתימת SILAVU."],
  /* the addresses */
  /* the old one-piece collections lead to their piece; ICON's own banner (go-icon) opens the whole collection */
  [/(?<!id="go-icon" href="[^"]*)(jewellery\/)\?collection=(moment|icon|soul)(?=["'#&])/g, (m, a, k) => a + { moment: "icon-gold-bracelet/", icon: "icon-diamond-ring/", soul: "icon-diamond-necklace/" }[k]],
  [/(\[href\*="?'?)collection=(moment|icon|soul)/g, (m, a, k) => a + { moment: "icon-gold-bracelet", icon: "icon-diamond-ring", soul: "icon-diamond-necklace" }[k]],   /* each card's own crop */
  [new RegExp(Object.keys(SLUGS).join("|"), "g"), (m) => SLUGS[m]],
  [/"c":"(?:MOMENT|SOUL|AURA)"/g, () => '"c":"ICON"'],
  /* a ready WhatsApp message names the piece */
  [/(in%20)(MOMENT|SOUL|AURA|ICON)\./g, (m, a, k) => `${a}the%20ICON%20${{ MOMENT: "bracelet", SOUL: "necklace", AURA: "earrings", ICON: "ring" }[k]}.`],
  [/%D7%91%D6%BE(MOMENT|SOUL|AURA|ICON)\./g, (m, k) => encodeURIComponent("ב" + { MOMENT: "צמיד", SOUL: "שרשרת", AURA: "עגילי", ICON: "טבעת" }[k] + " ICON.")],
  /* where the kind already stands beside the name */
  [new RegExp(`${OLD}(?= (?:[Bb]racelets?|[Nn]ecklace|[Ee]arrings?)\\b| ·|, the signature|, צמיד החתימה|, תליון החתימה|, שרשרת החתימה)`, "g"), () => "ICON"],
  [/(SILAVU (?:<em>|&lt;em>|&lt;em&gt;))(?:MOMENT|SOUL|AURA)(?=<\/em>|&lt;\/em)/g, (m, a) => a + "ICON"],
  [/((?:alt|aria-label)="SILAVU )(?:MOMENT|SOUL|AURA)(?=")/g, (m, a) => a + "ICON"],
  [new RegExp(`((?:צמידי|צמיד|שרשרת|עגילי|עגיל) (?:SILAVU )?)${OLD}`, "g"), (m, a) => a + "ICON"],
  [new RegExp(`((?:سوار|أساور|عقد|قلادة|أقراط|قرط) (?:SILAVU )?)${OLD}`, "g"), (m, a) => a + "ICON"],
];
/* a name standing alone: a card, a menu line, a caption */
const alone = (k, lang) => FULL[low(k)][lang];
export function rename(x, lang) {
  for (const [a, b] of SAY) x = x.split(a).join(b);
  for (const [a, b] of RE) x = x.replace(a, b);
  x = x.replace(/data-en="(MOMENT|SOUL|AURA|ICON)" data-he="\1">\1</g, (m, k) => `data-en="${alone(k, "en")}" data-he="${alone(k, "he")}">${alone(k, lang)}<`);
  x = x.replace(/(<b[^>]*>|<figcaption><span>)(MOMENT|SOUL|AURA|ICON)(?=<\/)/g, (m, a, k) => a + alone(k, lang));
  x = x.replace(/(card\("[^"]*", "[a-z]+", "[^"]*", )"(MOMENT|SOUL|AURA|ICON)"/g, (m, a, k) => `${a}"${alone(k, lang)}"`);
  return x;
}
/* the dictionary of the Arabic pages follows the English it answers */
export const renameKey = (k) => rename(k, "en");
const AR = [[new RegExp(`${I}MOMENT${I}، ${I}ICON${I} و${I}SOUL${I}`, "g"), "عائلة ICON"], [/MOMENT وICON وSOUL ثلاث مجموعات متمايزة، يجمعها/g, "عائلة ICON خاتم وسوار وعقد وأقراط، يجمعها"], [/التوقيع الذي يجمع MOMENT وICON وSOUL/g, "توقيع عائلة ICON"]];
export const renameAr = (v) => { for (const [a, b] of AR) v = v.replace(a, b); for (const [a, b] of RE) v = v.replace(a, b); return v.replace(/(SILAVU )?(MOMENT|SOUL|AURA)(?= ·|، )/g, (m, s) => (s || "") + "ICON").replace(/(MOMENT|SOUL|AURA)/g, (k) => alone(k, "ar")); };

export const slugs = (x) => x.replace(new RegExp(Object.keys(SLUGS).join("|"), "g"), (m) => SLUGS[m]);

/* a ready WhatsApp message from the DUET pages says which piece */
export const duetWa = (x, rel) => { const m = rel.match(/jewellery\/(duet|tria|sillage|eclipse)-(?:pear-)?diamond-(ring|bracelet|necklace|earrings)\//); if (!m) return x; const N = m[1] === "eclipse" ? encodeURIComponent("ÉCLIPSE") : m[1].toUpperCase();
  return x.split(`in%20${N}.`).join(`in%20the%20${N}%20${m[2]}.`).split(`%D7%91%D6%BE${N}.`).join(encodeURIComponent(`ב${{ ring: "טבעת", bracelet: "צמיד", necklace: "שרשרת", earrings: "עגילי" }[m[2]]} ${decodeURIComponent(N)}.`)); };

/* the pieces' folders take the new names; the old ones forward (query and hash kept, never indexed) */
export function moves(site) {
  for (const l of ["", "he"]) for (const [a, b] of Object.entries(SLUGS)) {
    const base = path.join(site, l, "jewellery"), from = path.join(base, a), to = path.join(base, b);
    fs.rmSync(to, { recursive: true, force: true }); fs.renameSync(from, to); fs.mkdirSync(from, { recursive: true });
    fs.writeFileSync(path.join(from, "index.html"), `<!doctype html>\n<html lang="${l || "en"}"><head><meta charset="utf-8"><title>SILAVU</title>\n<meta name="robots" content="noindex,follow"><link rel="canonical" href="https://silavu.com/${l ? l + "/" : ""}jewellery/${b}/">\n<meta http-equiv="refresh" content="0;url=../${b}/">\n<script>location.replace("../${b}/" + location.search + location.hash)</script>\n</head><body><a href="../${b}/">SILAVU</a></body></html>\n`);
  }
}
