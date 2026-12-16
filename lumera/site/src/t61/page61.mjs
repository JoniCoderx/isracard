import fs from "node:fs";
import path from "node:path";
/* /test61/ (experimental, 16 Dec 2026): /test60/ with the gaze made perceptible (e61.js replaces e60.js). /test60/ untouched. */
export function preview61(outDir) {
  const base = path.join(outDir, "test60/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const e60 = fs.readFileSync(new URL("../t60/e60.js", import.meta.url), "utf8"), e61 = fs.readFileSync(new URL("e61.js", import.meta.url), "utf8");
  const R = [
    ['window.__route="test60/"', 'window.__route="test61/"'],
    [e60, e61],
    ["if (la >= 1 && window.__eye60) { try { window.__eye60(ctx, LOOP.v, g); } catch (e) { window.__eye60 = null; } }", "if (la >= 1 && window.__eye61) { try { window.__eye61(ctx, LOOP.v, g); } catch (e) { window.__eye61 = null; } }"],
  ];
  for (const [x, y] of R) { if (h.indexOf(x) < 0) { console.warn("test61: not found " + x.slice(0, 60)); return; } h = h.split(x).join(y); }
  const dir = path.join(outDir, "test61"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test61");
}
