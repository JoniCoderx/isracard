import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test39/ (the house's review of /test38/, 15 Dec 2026): fewer stars behind the collection, a slightly larger header,
   the five pieces as one row on one white (a second angle on hover, the name only), and less white after the
   chameleon. No new sections. /test38/ stays untouched. */
const P = [["ICON", "pieces14/ring/", "studio/ring-front", "studio/ring-side", 1100], ["SOUL", "pieces14/pave/", "studio/necklace-detail", "studio/necklace-front", 1100],
  ["MOMENT", "pieces14/knot/", "studio/knot-flat", "studio/knot-full", 1100], ["AURA", "pieces14/aura/", "studio/aura-pair", "studio/aura-signed", 1100],
  ["CADENCE", "pieces14/cadence/", "studio6/cadence-a", "studio6/cadence-b", 1200, 1]];
const img = (b, big, lift, alt) => `<img${lift ? ' class="lift"' : ""} src="${b}-700.webp" srcset="${b}-700.webp 700w, ${b}-${big}.webp ${big}w" sizes="(max-width: 760px) 72vw, 27vw" alt="${alt}" loading="lazy" decoding="async">`;
const tile = ([n, href, a, b, big, lift]) => `<a class="g38t" href="${href}"><div class="g38i">${img(a, big, lift, "SILAVU " + n)}${img(b, big, lift, "")}</div><span>${n}</span></a>`;
export function preview39(outDir) {
  const base = path.join(outDir, "test38/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const g0 = h.indexOf('<div class="g38rows">'), g1 = h.indexOf('<p class="g38more">');
  const j38 = read("../t38/g38.js");
  if (g0 < 0 || g1 < 0 || h.indexOf(j38) < 0 || h.indexOf('window.__route="test38/"') < 0) { console.warn("test39: base not as expected"); return; }
  h = h.slice(0, g0) + '<div class="g38rows"><div class="g38row">' + P.map(tile).join("") + "</div></div>\n  " + h.slice(g1);
  h = h.replace(j38, () => read("g39.js")).replace('window.__route="test38/"', 'window.__route="test39/"')
    .replace(/<\/head>/, () => "<style>\n" + read("g39.css") + "\n</style></head>");
  const dir = path.join(outDir, "test39"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test39");
}
