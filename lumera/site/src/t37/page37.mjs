import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test37/ (the house, 15 Dec 2026): /test36/ with the chameleon's film already in its place, edge to edge, when the
   section arrives: no entrance from the left, no frame edge on screen. Everything else as /test36/ (designer d36). */
export function preview37(outDir) {
  const base = path.join(outDir, "test36/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const c35 = read("../t35/cham35.js");
  if (h.indexOf(c35) < 0 || h.indexOf('window.__route="test36/"') < 0) { console.warn("test37: base not as expected"); return; }
  h = h.replace(c35, () => read("cham37.js")).replace('window.__route="test36/"', 'window.__route="test37/"');
  const dir = path.join(outDir, "test37"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test37");
}
