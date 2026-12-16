import fs from "node:fs";
import path from "node:path";
/* /test58/ (the house, 16 Dec 2026): /test57/ with the panther section played from the house's third film (an adult
   black panther that walks in, then sits behind the ring and looks into the camera; public/pan58), so it can be judged
   in place. Its own copy of the builder (public/d58). /test57/ untouched. */
export function preview58(outDir) {
  const base = path.join(outDir, "test57/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const need = ['window.__route="test57/"', 'var N = 141, dir = "pan54/"', 'src="d57/design21.js"', '"d57/engine.js", "d57/ui.js", "d57/design21.js"'];
  for (const n of need) if (h.indexOf(n) < 0) { console.warn("test58: not found " + n); return; }
  h = h.replace('window.__route="test57/"', 'window.__route="test58/"').replace('var N = 141, dir = "pan54/"', 'var N = 141, dir = "pan58/"')
    .replace('src="d57/design21.js"', 'src="d58/design21.js"').split('"d57/engine.js", "d57/ui.js", "d57/design21.js"').join('"d58/engine.js", "d58/ui.js", "d58/design21.js"');
  /* desktop: as the words arrive, the panther glides to the left part of the screen (its right edge melting into the black)
     and the words stand centred in the space it leaves */
  const R = [
    ["var walk = Math.min(1, cur / .82),", "var tt = Math.min(1, Math.max(0, (cur - .58) / .16)); tt = tt * tt * (3 - 2 * tt); PAN = phone || innerWidth < 900 ? 0 : tt; var walk = Math.min(1, cur / .82),"],
    ["if (key !== lastKey || lastKey === -1) {", "if (key !== lastKey || lastKey === -1 || PAN !== lastPan) { lastPan = PAN;"],
    ["var x = (cw - w) / 2, y = phone", "var x = (cw - w) / 2 - cw * .19 * PAN, y = phone"],
    ["if (g.capped) { var fx = g.w * .08;", "if (PAN > 0) { var ex = g.x + g.w, fw = cw * .16; ctx.fillStyle = \"#000\"; ctx.fillRect(ex - 1, 0, cw - ex + 2, ch); ed(ex, 0, ex - fw, 0, ex - fw, 0, fw + 1, ch); } if (g.capped) { var fx = g.w * .08;"],
    ["var N = 141, dir = \"pan58/\"", "var PAN = 0, lastPan = -1, N = 141, dir = \"pan58/\""],
  ];
  for (const [x, y] of R) { if (h.indexOf(x) < 0) { console.warn("test58: not found " + x); return; } h = h.replace(x, y); }
  h = h.replace(/<\/head>/, () => "<style>\n" + fs.readFileSync(new URL("s58.css", import.meta.url), "utf8") + "\n</style></head>");
  const dir = path.join(outDir, "test58"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test58");
}
