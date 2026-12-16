import fs from "node:fs";
import path from "node:path";
/* /test66/ (16 Dec 2026): /test63/ with the opening film taken from the house's 4K re-render (v/hero-desire4k*, made for
   /test15/): true 4K for large screens, 1080p by default, 720p on phones. Nothing paid. /test63/ untouched. */
export function preview66(outDir) {
  const base = path.join(outDir, "test63/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const R = [
    ['window.__route="test63/"', 'window.__route="test66/"'],
    ['data-src="v/hero-desire-hd.mp4" data-src-m="v/hero-desire-hd-720.mp4" data-src-4k="v/hero-desire-hd-4k.mp4"', 'data-src="v/hero-desire4k.mp4" data-src-m="v/hero-desire4k-720.mp4" data-src-4k="v/hero-desire4k-4k.mp4"'],
    ["img/hero-desire-hd-1600.jpg", "img/hero-desire4k-1600.jpg"],
    ["img/hero-desire-hd-1920.jpg", "img/hero-desire4k-1920.jpg"],
  ];
  for (const [x, y] of R) { if (h.indexOf(x) < 0) { console.warn("test66: not found " + x); return; } h = h.split(x).join(y); }
  const dir = path.join(outDir, "test66"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test66");
}
