import fs from "node:fs";
import path from "node:path";
/* /test64/ (16 Dec 2026): /test63/ with the opening film remade (public/v64): the same story (the dune walk, her face,
   the knot necklace, the wrist raised to the sun, the tennis bracelet, the dunes from above) in a clean, sharp golden
   light, the jewellery taken from SILAVU's own pieces. /test63/ untouched. */
export function preview64(outDir) {
  const base = path.join(outDir, "test63/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const R = [
    ['window.__route="test63/"', 'window.__route="test64/"'],
    ['data-src="v/hero-desire-hd.mp4" data-src-m="v/hero-desire-hd-720.mp4" data-src-4k="v/hero-desire-hd-4k.mp4"', 'data-src="v64/desert-1920.mp4" data-src-m="v64/desert-720.mp4" data-src-4k="v64/desert-2560.mp4"'],
    ["img/hero-desire-hd-1600.jpg", "v64/desert-poster-1600.jpg"],
    ["img/hero-desire-hd-1920.jpg", "v64/desert-poster-1920.jpg"],
  ];
  for (const [x, y] of R) { if (h.indexOf(x) < 0) { console.warn("test64: not found " + x); return; } h = h.split(x).join(y); }
  if (/hero-desire/.test(h)) console.warn("test64: an old hero file is still referenced");
  const dir = path.join(outDir, "test64"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test64");
}
