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
  h = h.replace(/<\/head>/, () => "<style>\n" + fs.readFileSync(new URL("s58.css", import.meta.url), "utf8") + "\n</style></head>");
  const dir = path.join(outDir, "test58"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test58");
}
