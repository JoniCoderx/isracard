import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test52/ (the house, 16 Dec 2026): /test51/ with SILAVU NOIR faster and smoother: sub-pixel glide, the row easing to
   a stop under the pointer and back to full speed the moment it leaves, a quicker, cleaner hover. /test51/ untouched. */
export function preview52(outDir) {
  const base = path.join(outDir, "test51/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const R = [
    ['window.__route="test51/"', 'window.__route="test52/"'],
    ['speed = innerWidth <= 760 ? 42 : 62, carry = 0;', 'speed = innerWidth <= 760 ? 66 : 105, carry = 0, vel = 0;'],
    ['if (!held && performance.now() > rest && dt) { carry += speed * dt; var px = Math.floor(carry); if (px) { carry -= px; track.scrollLeft += px; } }',
     'var aim = (!held && performance.now() > rest) ? speed : 0; vel += (aim - vel) * (1 - Math.exp(-dt / (aim ? .22 : .14))); if (vel < .5 && !aim) vel = 0;'
     + ' if (dt && vel) { carry += vel * dt; var px = Math.floor(carry); if (px) { carry -= px; track.scrollLeft += px; } } track.style.setProperty("--fx", (-carry).toFixed(2) + "px");'],
    ['release = function () { held = false; rest = performance.now() + 1800; };', 'release = function () { held = false; rest = performance.now() + 1200; };'],
    ['track.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") release(); });', 'track.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") { held = false; rest = 0; } });'],
  ];
  for (const [a, b] of R) { if (h.indexOf(a) < 0) { console.warn("test52: not found " + a.slice(0, 60)); return; } h = h.replace(a, b); }
  h = h.replace(/<\/head>/, () => "<style>\n" + read("g52.css") + "\n</style></head>");
  const dir = path.join(outDir, "test52"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test52");
}
