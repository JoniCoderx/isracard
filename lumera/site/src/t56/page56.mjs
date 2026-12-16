import fs from "node:fs";
import path from "node:path";
/* /test56/ (the house, 16 Dec 2026): /test55/ at a fresh address (a phone's cache had kept an older /test55/). Same page,
   same engine (public/d55). /test55/ untouched. */
export function preview56(outDir) {
  const base = path.join(outDir, "test55/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  if (h.indexOf('window.__route="test55/"') < 0) { console.warn("test56: base not as expected"); return; }
  h = h.replace('window.__route="test55/"', 'window.__route="test56/"');
  const dir = path.join(outDir, "test56"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test56");
}
