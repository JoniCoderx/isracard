import fs from "node:fs";
import path from "node:path";
/* /test50/ (the house, 16 Dec 2026): /test49/ with the builder's piece resting on a polished dark floor, lit in a soft
   pool under it that falls to pure black well before the section's top and foot (public/d50, its still in public/p50).
   /test49/ stays untouched. */
export function preview50(outDir) {
  const base = path.join(outDir, "test49/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  for (const n of ['src="d48/design21.js"', 'window.__route="test49/"', '"p48/builder-390.webp" : "p48/builder-1440.webp"']) if (h.indexOf(n) < 0) { console.warn("test50: not found " + n); return; }
  h = h.replace('src="d48/design21.js"', 'src="d50/design21.js"').replace('window.__route="test49/"', 'window.__route="test50/"')
    .split('"d48/engine.js", "d48/ui.js", "d48/design21.js"').join('"d50/engine.js", "d50/ui.js", "d50/design21.js"')
    .replace('"p48/builder-390.webp" : "p48/builder-1440.webp"', '"p50/builder-390.webp" : "p50/builder-1440.webp"');
  const dir = path.join(outDir, "test50"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test50");
}
