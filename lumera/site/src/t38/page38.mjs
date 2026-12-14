import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test38/ (the house, 15 Dec 2026): /test37/ with the collection after the chameleon: the house's own studio photographs
   of its five pieces, each linked to its page. /test37/ stays untouched. */
const P = { icon: ["ICON", "Ring", "טבעת", "pieces14/ring/"], soul: ["SOUL", "Necklace", "שרשרת", "pieces14/pave/"],
  moment: ["MOMENT", "Bracelet", "צמיד", "pieces14/knot/"], aura: ["AURA", "Earrings", "עגילים", "pieces14/aura/"],
  cadence: ["CADENCE", "Line bracelet", "צמיד טניס", "pieces14/cadence/"] };
/* [piece, small, large, dark] — every file is the house's own */
const A = [["icon", "studio6/ring-a-700.webp", "studio6/ring-a-1200.webp"], ["soul", "studio/necklace-detail-700.webp", "studio/necklace-detail-1100.webp"],
  ["moment", "studio6/knot-a-700.webp", "studio6/knot-a-1200.webp"], ["aura", "studio6/aura-b-700.webp", "studio6/aura-b-1200.webp"],
  ["soul", "craft16/soul-macro-m-720.webp", "craft16/soul-macro-d-1280.webp", 1], ["cadence", "studio6/cadence-a-700.webp", "studio6/cadence-a-1200.webp"]];
const B = [["aura", "studio/aura-signed-700.webp", "studio/aura-signed-1100.webp"], ["cadence", "studio6/cadence-b-700.webp", "studio6/cadence-b-1200.webp"],
  ["soul", "hero12/soul-box-900.webp", "hero12/soul-box-1500.webp", 1], ["icon", "studio/ring-side-700.webp", "studio/ring-side-1100.webp"],
  ["moment", "studio/knot-full-700.webp", "studio/knot-full-1100.webp"], ["aura", "studio6/aura-a-700.webp", "studio6/aura-a-1200.webp"]];
const tile = ([k, s, l, dark]) => { const [n, en, he, href] = P[k];
  return `<a class="g38t${dark ? " dark" : ""}" href="${href}"><div class="g38i"><img src="${s}" srcset="${s} 700w, ${l} 1200w" sizes="(max-width: 760px) 58vw, 23vw" alt="SILAVU ${n}, ${en.toLowerCase()}" loading="lazy" decoding="async"></div><span>${n} <i data-en="${en}" data-he="${he}">${en}</i></span></a>`; };
export function preview38(outDir) {
  const base = path.join(outDir, "test37/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const at = '<section id="enquire"';
  if (h.indexOf(at) < 0 || h.indexOf('window.__route="test37/"') < 0) { console.warn("test38: base not as expected"); return; }
  const g = read("g38.html").replace("%ROW_A%", A.map(tile).join("")).replace("%ROW_B%", B.map(tile).join(""));
  h = h.replace(at, () => g + "\n" + at).replace('window.__route="test37/"', 'window.__route="test38/"')
    .replace(/<\/head>/, () => "<style>\n" + read("g38.css") + "\n</style></head>")
    .replace(/<\/body>(?![\s\S]*<\/body>)/, () => "<script>" + read("g38.js") + "</script></body>");
  const dir = path.join(outDir, "test38"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test38");
}
