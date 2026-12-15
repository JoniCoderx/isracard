import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test42/ (the house, 15 Dec 2026): /test41/ with SILAVU NOIR (the house's campaign package, public/noir42) in place of
   the white gallery, right before the enquiry. /test41/ stays untouched. */
const F = [["01-dubai", "Dubai at sunset: a SILAVU bag carried along the water", "דובאי בשקיעה: שקית SILAVU לאורך המים"],
  ["02-monaco", "Monaco: a woman at the rail of a boat, the harbour behind her", "מונקו: אישה על מעקה סירה, הנמל מאחוריה"],
  ["03-desert", "The SILAVU signature drawn in desert sand", "חתימת SILAVU משורטטת בחול המדבר"],
  ["04-london", "London in the rain: a SILAVU bag at a hotel door", "לונדון בגשם: שקית SILAVU בפתח מלון"],
  ["05-atelier", "The atelier: the ICON ring drawn on paper, a loupe beside it", "הסדנה: טבעת ICON משורטטת על נייר, לצד זכוכית מגדלת"],
  ["06-milan", "Milan: a SILAVU bag on the leather seat of a car", "מילאנו: שקית SILAVU על מושב עור במכונית"],
  ["07-paris", "Paris: the SOUL necklace in its box on a café table", "פריז: שרשרת SOUL בקופסה על שולחן בית קפה"],
  ["08-gift", "A SILAVU box offered across a candlelit table", "קופסת SILAVU מוגשת מעבר לשולחן לאור נרות"]];
const img = (n, alt, he, big) => `<img src="noir42/${n}-640.webp" srcset="noir42/${n}-640.webp 640w, noir42/${n}-1120.webp 1120w" sizes="${big ? "92vw" : "(max-width: 760px) 78vw, 56svh"}" alt="${alt}" data-alt-he="${he}" loading="lazy" decoding="async" draggable="false">`;
export function preview42(outDir) {
  const base = path.join(outDir, "test41/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const g0 = h.indexOf('<section id="gal38"'), g1 = h.indexOf("</section>", g0);
  if (g0 < 0 || g1 < 0 || h.indexOf('window.__route="test41/"') < 0) { console.warn("test42: base not as expected"); return; }
  const sec = `<section id="noir42" class="n42" aria-label="SILAVU, the campaign" data-aria-he="SILAVU, הקמפיין">
  <div class="n42t" role="list">${F.map(([n, a, he], i) => `<button class="n42c" role="listitem" style="--i:${i}" aria-label="${a}" data-aria-he="${he}">${img(n, "", "", 0)}</button>`).join("")}</div>
</section>
<div class="n42fs" hidden role="dialog" aria-modal="true" aria-label="SILAVU, the campaign" data-aria-he="SILAVU, הקמפיין">
  <div class="n42ft" tabindex="-1">${F.map(([n, a, he]) => `<figure>${img(n, a, he, 1)}</figure>`).join("")}</div>
  <button class="n42x" aria-label="Close" data-aria-he="סגירה"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 2l14 14M16 2L2 16"/></svg></button>
</div>`;
  h = h.slice(0, g0) + sec + h.slice(g1 + "</section>".length);
  h = h.replace('window.__route="test41/"', 'window.__route="test42/"')
    .replace(/<\/head>/, () => "<style>\n" + read("n42.css") + "\n</style></head>")
    .replace(/<\/body>(?![\s\S]*<\/body>)/, () => "<script>" + read("n42.js") + "</script></body>");
  const dir = path.join(outDir, "test42"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test42");
}
