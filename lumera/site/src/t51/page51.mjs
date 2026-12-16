import fs from "node:fs";
import path from "node:path";
/* /test51/ (the house, 16 Dec 2026): /test50/ with the builder's floor in polished black marble (public/d51, its texture and stills in public/p51). /test50/ untouched. */
export function preview51(outDir) {
  const base = path.join(outDir, "test50/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  for (const n of ['src="d50/design21.js"', 'window.__route="test50/"', '"p50/builder-390.webp" : "p50/builder-1440.webp"']) if (h.indexOf(n) < 0) { console.warn("test51: not found " + n); return; }
  h = h.replace('src="d50/design21.js"', 'src="d51/design21.js"').replace('window.__route="test50/"', 'window.__route="test51/"')
    .split('"d50/engine.js", "d50/ui.js", "d50/design21.js"').join('"d51/engine.js", "d51/ui.js", "d51/design21.js"')
    .replace('"p50/builder-390.webp" : "p50/builder-1440.webp"', '"p51/builder-390.webp" : "p51/builder-1440.webp"');
  const dir = path.join(outDir, "test51"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test51");
}
