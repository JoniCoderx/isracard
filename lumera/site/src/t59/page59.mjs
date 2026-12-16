import fs from "node:fs";
import path from "node:path";
/* /test59/ (the house, 16 Dec 2026): /test58/ with the panther section played from the house's final film (a yellow gold
   oval solitaire alone on black marble; a black panther walks in from the dark and lies down behind it, paws either side,
   and looks into the camera; public/pan59, cut from the 1080p master). Its own copy of the builder (public/d59).
   /test58/ untouched. */
export function preview59(outDir) {
  const base = path.join(outDir, "test58/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const R = [
    ['window.__route="test58/"', 'window.__route="test59/"'],
    ['dir = "pan58/"', 'dir = "pan59/"'],
    ['src="d58/design21.js"', 'src="d59/design21.js"'],
    /* ultrawide (34", 49"): the whole film stands below the header, ears to reflection; the black of the film meets the
       black of the page, so the sides need nothing */
    ["capped = !phone && cw / ch > 2.4", "capped = !phone && cw / ch > 1.9"],
    ["if (capped) { h = ch * 1.04; w = h * b.width / b.height; }", "if (capped) { var hd0 = document.getElementById(\"header\"); h = ch - (hd0 ? hd0.offsetHeight * (cw / (cv.clientWidth || cw)) : 0); w = h * b.width / b.height; }"],
    ["return { x: x, y: y, w: w, h: h, capped: capped, hb: hb };", "if (capped) y = ch - h; return { x: x, y: y, w: w, h: h, capped: capped, hb: hb };"],
  ];
  for (const [x, y] of R) { if (h.indexOf(x) < 0) { console.warn("test59: not found " + x); return; } h = h.split(x).join(y); }
  const pre = '"d58/engine.js", "d58/ui.js", "d58/design21.js"';
  if (h.indexOf(pre) < 0) { console.warn("test59: not found preload"); return; }
  h = h.split(pre).join('"d59/engine.js", "d59/ui.js", "d59/design21.js"');
  if (/d58\//.test(h)) console.warn("test59: d58 still referenced");
  const dir = path.join(outDir, "test59"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test59");
}
