/* American English for test73 and guide73 (owner, 20 Dec: "SILAVU · Fine Jewelry", American English is the standard).
   Words only, in what people read: text, labels, metadata, JSON-LD and quoted interface strings. URLs, paths, file
   names, CSS selectors and identifiers are never touched (a /jewellery/ → /jewelry/ move is a separate, approved step). */
import fs from "node:fs";
import path from "node:path";

const W = [["enquiries", "inquiries"], ["enquiry", "inquiry"], ["enquiring", "inquiring"], ["enquired", "inquired"], ["enquire", "inquire"], ["jewellery", "jewelry"], ["jewellers", "jewelers"], ["jeweller", "jeweler"], ["colours", "colors"], ["coloured", "colored"], ["colourless", "colorless"], ["colour", "color"],
  ["centres", "centers"], ["centre", "center"], ["centred", "centered"], ["favourites", "favorites"], ["favourite", "favorite"], ["personalised", "personalized"], ["personalise", "personalize"],
  ["catalogue", "catalog"], ["organised", "organized"], ["realise", "realize"], ["minimise", "minimize"], ["optimised", "optimized"], ["licence", "license"], ["metres", "meters"], ["millimetres", "millimeters"], ["millimetre", "millimeter"], ["centimetres", "centimeters"], ["centimetre", "centimeter"], ["kilometres", "kilometers"],
  ["colourful", "colorful"], ["discoloured", "discolored"], ["discolour", "discolor"], ["greyish", "grayish"], ["grey", "gray"], ["favoured", "favored"], ["favours", "favors"], ["favour", "favor"],
  ["honours", "honors"], ["honour", "honor"], ["rigours", "rigors"], ["vapour", "vapor"], ["neighbouring", "neighboring"], ["neighbours", "neighbors"], ["centrepiece", "centerpiece"],
  ["standardised", "standardized"], ["recognised", "recognized"], ["recognises", "recognizes"], ["recognise", "recognize"], ["prioritise", "prioritize"], ["mesmerising", "mesmerizing"],
  ["emphasise", "emphasize"], ["emphasises", "emphasizes"], ["generalisation", "generalization"], ["judgement", "judgment"], ["specialising", "specializing"], ["crystallised", "crystallized"],
  ["crystallises", "crystallizes"], ["crystallise", "crystallize"], ["stabilise", "stabilize"], ["summarises", "summarizes"], ["summarised", "summarized"], ["modelled", "modeled"],
  ["remodelled", "remodeled"], ["aluminium", "aluminum"], ["sulphur", "sulfur"], ["moulds", "molds"], ["mould", "mold"], ["lustre", "luster"], ["molluscs", "mollusks"], ["mollusc", "mollusk"],
  ["travelling", "traveling"], ["towards", "toward"], ["upwards", "upward"], ["onwards", "onward"]];
/* Phrases, compounds and house terms the word list cannot reach (owner's editorial pass, 20 Dec). Applied to the same
   places as the words: what people read, never URLs or identifiers. Each is a correction of form, not of fact. */
const PH = [
  [/play-of-colour/gi, (m) => m.slice(0, -2) + "r"], [/colour-change/gi, (m) => m.replace(/our/i, "or")], [/near-colourless/gi, (m) => m.replace(/our/i, "or")],
  [/\b(fancy|top)-colour\b/gi, "$1-color"], [/-coloured\b/g, "-colored"], [/fine-jewellery standard/g, "fine-jewelry standard"], [/(gem)m(olog)/gi, "$1$2"],
  [/\bre-polishing\b/g, "repolishing"], [/washing-up liquid/g, "dish soap"], [/washing-up water/g, "dishwater"], [/\bmake-up\b/g, "makeup"],
  [/six-monthly checks/g, "checks every six months"], [/carried in hand luggage/g, "carried in your carry-on"], [/\(inches in brackets\)/g, "(inches in parentheses)"],
  [/\b1 October 2025\b/g, "October 1, 2025"], [/all the way round\b/g, "all the way around"], [/\bmm round\b/g, "mm around"], [/slides round because/g, "slides around because"],
  [/he other way round\b/g, "he other way around"], [/loops either side\b/g, "loops on either side"], [/chain either side of it/g, "chain on either side of it"],
  [/stop it spinning/g, "stop it from spinning"], [/print dialogue/g, "print dialog"],
  /* gold is measured in karats (K); carat is the weight of a stone */
  [/(?<![\w\/\-.?=#_%])(9|10|14|18|22|24)k(?![\w\/\-_])/g, "$1K"], [/lower carats\b/g, "lower karats"], [/as much as on its carat\b/g, "as much as on its karat"],
  /* one word for one thing: the guide says "prong" throughout */
  [/held on four claws each/g, "held by four prongs each"], [/each held on fine claws/g, "each held by fine prongs"], [/Prongs and claws/g, "Prongs"], [/\bclaw settings\b/g, "prong settings"],
  [/\bor a claw\b/g, "or a prong"], [/\bclaws\b/g, "prongs"],
  [/\b([Hh]eart|[Pp]ear) shaped\b/g, "$1-shaped"], [/\b(Heart|Pear) Shaped\b/g, "$1-Shaped"], [/\b([12]) carat (diamond|round)\b/g, "$1-carat $2"],
  [/Speak to a Jewelry Specialist/g, "Speak to a jewelry specialist"], [/Discover the Collection\b/g, "Discover the collection"], [/Design Your Bracelet\b/g, "Design your bracelet"],
  [/Book a Private Viewing\b/g, "Book a private viewing"], [/Drag to turn · double-tap/g, "Drag to turn · Double-tap"], [/‘hall of mirrors’/g, "“hall of mirrors”"],
  [/every year or few years/g, "every year or every few years"], [/\b90 percent or more\b/g, "90% or more"],
  /* American punctuation: a period or comma sits inside the closing quotation mark; typographic apostrophes */
  [/([A-Za-z])”([.,])/g, "$1$2”"], [/([A-Za-z])'(s|t|ll|re|ve|d|m)\b/g, "$1’$2"]];
const RX = W.map(([a, b]) => [new RegExp(`(?<![\\w/\\-.?=#_%])(${a})(?![\\w/\\-_]|\\.\\w)`, "gi"), b]);
const caseLike = (src, to) => src === src.toUpperCase() ? to.toUpperCase() : src[0] === src[0].toUpperCase() ? to[0].toUpperCase() + to.slice(1) : to;
export function us(t) { if (!/[A-Za-z]/.test(t)) return t; for (const [re, to] of PH) t = t.replace(re, to); for (const [re, to] of RX) t = t.replace(re, (m) => caseLike(m, to)); return t; }
/* a quoted string in script: only interface text (has a space or a capital), never a path, URL or bare identifier */
/* (a dictionary keyed by the English label, e.g. {Enquire:"פנייה"}, follows its label) */
const lit = (s) => s.replace(/([{,]\s*)Enquir(e|y|ies)(?=\s*:\s*")/g, (m, a, b) => a + "Inquir" + b).replace(/"((?:[^"\\\n]|\\.)*)"/g, (m, v) => v.length >= 2 && v.length <= 400 && (/[\s]/.test(v) || /^[A-Z]/.test(v)) && !/:\/\/|^[.\/]|\/\w/.test(v) ? '"' + us(v) + '"' : m);
const ATTR = /\s(alt|title|aria-label|content|placeholder|data-en|data-title-en|data-title|data-text|data-alt|data-aria-en|data-label|data-he-label|label)="([^"]*)"/g;
export function usHtml(h) {
  return h.replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)|(<style\b[^>]*>[\s\S]*?<\/style>)|(<(?:[^>"]|"[^"]*")+>)|([^<]+)/g, (m, so, sc, se, st, tag, txt) => {
    if (so) return so + (/application\/ld\+json/.test(so) ? sc.replace(/"((?:[^"\\]|\\.)*)"/g, (mm, v) => /:\/\/|^\//.test(v) ? mm : '"' + us(v) + '"') : lit(sc)) + se;
    if (st) return st;
    if (tag) return tag.replace(ATTR, (mm, a, v) => ` ${a}="${/:\/\/|^\//.test(v) ? v : us(v)}"`);
    return us(txt); });
}
/* sentences the guide's scripts build from template text (not reached as quoted strings) */
const JS_RAW = [[/\bcentimetres\b/g, "centimeters"], [/\bmillimetres\b/g, "millimeters"], [/modelled rays/g, "modeled rays"], [/illustrate colour grade/g, "illustrate color grade"]];
export function usDir(dir, { js = true } = {}) {
  let n = 0; const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  if (!fs.existsSync(dir)) return 0;
  for (const f of walk(dir)) { const isH = f.endsWith(".html"), isJ = js && f.endsWith(".js"); if (!isH && !isJ) continue;
    const a = fs.readFileSync(f, "utf8"), b = isH ? usHtml(a) : JS_RAW.reduce((x, [re, to]) => x.replace(re, to), lit(a)); if (a !== b) { fs.writeFileSync(f, b); n++; } }
  return n;
}
