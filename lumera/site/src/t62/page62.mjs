import fs from "node:fs";
import path from "node:path";
/* /test62/ (16 Dec 2026): /test61/ without the cursor gaze. The eye script and its call are removed, so the loop's frames
   are drawn exactly as filmed; the retimed blink loop (pan60), the entrance, the typography and the builder are as in
   /test61/. /test61/ untouched. */
export function preview62(outDir) {
  const base = path.join(outDir, "test61/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const e61 = fs.readFileSync(new URL("../t61/e61.js", import.meta.url), "utf8");
  const R = [
    ['window.__route="test61/"', 'window.__route="test62/"'],
    ["<script>\n" + e61 + "\n</script>\n", ""],
    [" if (la >= 1 && window.__eye61) { try { window.__eye61(ctx, LOOP.v, g); } catch (e) { window.__eye61 = null; } }", ""],
  ];
  for (const [x, y] of R) { if (h.indexOf(x) < 0) { console.warn("test62: not found " + x.slice(0, 60)); return; } h = h.split(x).join(y); }
  if (/__eye6/.test(h)) { console.warn("test62: eye code still present"); return; }
  const dir = path.join(outDir, "test62"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test62");
}
