/* American English for test73 and guide73 (owner, 20 Dec: "SILAVU · Fine Jewelry", American English is the standard).
   Words only, in what people read: text, labels, metadata, JSON-LD and quoted interface strings. URLs, paths, file
   names, CSS selectors and identifiers are never touched (a /jewellery/ → /jewelry/ move is a separate, approved step). */
import fs from "node:fs";
import path from "node:path";

const W = [["jewellery", "jewelry"], ["jewellers", "jewelers"], ["jeweller", "jeweler"], ["colours", "colors"], ["coloured", "colored"], ["colourless", "colorless"], ["colour", "color"],
  ["centres", "centers"], ["centre", "center"], ["centred", "centered"], ["favourites", "favorites"], ["favourite", "favorite"], ["personalised", "personalized"], ["personalise", "personalize"],
  ["catalogue", "catalog"], ["organised", "organized"], ["realise", "realize"], ["minimise", "minimize"], ["optimised", "optimized"], ["licence", "license"], ["metres", "meters"], ["millimetres", "millimeters"], ["millimetre", "millimeter"], ["centimetres", "centimeters"], ["centimetre", "centimeter"]];
const RX = W.map(([a, b]) => [new RegExp(`(?<![\\w/\\-.?=#_%])(${a})(?![\\w/\\-_]|\\.\\w)`, "gi"), b]);
const caseLike = (src, to) => src === src.toUpperCase() ? to.toUpperCase() : src[0] === src[0].toUpperCase() ? to[0].toUpperCase() + to.slice(1) : to;
export function us(t) { if (!/[A-Za-z]/.test(t)) return t; for (const [re, to] of RX) t = t.replace(re, (m) => caseLike(m, to)); return t; }
/* a quoted string in script: only interface text (has a space or a capital), never a path, URL or bare identifier */
const lit = (s) => s.replace(/"((?:[^"\\\n]|\\.){2,400})"/g, (m, v) => (/[\s]/.test(v) || /^[A-Z]/.test(v)) && !/:\/\/|^[.\/]|\/\w/.test(v) ? '"' + us(v) + '"' : m);
const ATTR = /\s(alt|title|aria-label|content|placeholder|data-en|data-alt|data-aria-en|data-label|data-he-label|label)="([^"]*)"/g;
export function usHtml(h) {
  return h.replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)|(<style\b[^>]*>[\s\S]*?<\/style>)|(<(?:[^>"]|"[^"]*")+>)|([^<]+)/g, (m, so, sc, se, st, tag, txt) => {
    if (so) return so + (/application\/ld\+json/.test(so) ? sc.replace(/"((?:[^"\\]|\\.)*)"/g, (mm, v) => /:\/\/|^\//.test(v) ? mm : '"' + us(v) + '"') : lit(sc)) + se;
    if (st) return st;
    if (tag) return tag.replace(ATTR, (mm, a, v) => ` ${a}="${/:\/\/|^\//.test(v) ? v : us(v)}"`);
    return us(txt); });
}
export function usDir(dir, { js = true } = {}) {
  let n = 0; const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  if (!fs.existsSync(dir)) return 0;
  for (const f of walk(dir)) { const isH = f.endsWith(".html"), isJ = js && f.endsWith(".js"); if (!isH && !isJ) continue;
    const a = fs.readFileSync(f, "utf8"), b = isH ? usHtml(a) : lit(a); if (a !== b) { fs.writeFileSync(f, b); n++; } }
  return n;
}
