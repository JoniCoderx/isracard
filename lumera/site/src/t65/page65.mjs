import fs from "node:fs";
import path from "node:path";
/* /test65/ (16 Dec 2026): /test63/ with the same opening film, upscaled by Topaz (public/v65): fewer compression blocks, cleaner skin and
   edges; 2560 for large screens, 1920 and 720 drawn down from it.
   /test63/ untouched. */
export function preview65(outDir) {
  const base = path.join(outDir, "test63/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const R = [
    ['window.__route="test63/"', 'window.__route="test65/"'],
    ['data-src="v/hero-desire-hd.mp4" data-src-m="v/hero-desire-hd-720.mp4" data-src-4k="v/hero-desire-hd-4k.mp4"', 'data-src="v65/desert-1920.mp4" data-src-m="v65/desert-720.mp4" data-src-4k="v65/desert-2560.mp4"'],
    ["img/hero-desire-hd-1600.jpg", "v65/desert-poster-1600.jpg"],
    ["img/hero-desire-hd-1920.jpg", "v65/desert-poster-1920.jpg"],
  ];
  for (const [x, y] of R) { if (h.indexOf(x) < 0) { console.warn("test65: not found " + x); return; } h = h.split(x).join(y); }
  if (/hero-desire/.test(h)) console.warn("test65: an old hero file is still referenced");
  const dir = path.join(outDir, "test65"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test65");
}
