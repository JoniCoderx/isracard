import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test45/ (the house, 15 Dec 2026): /test44/ with layout C chosen for desktop (no switch), its choices centred; brighter
   stones and an earlier, lighter start (public/d45, the minified three.js, prefetched once the page settles). */
export function preview45(outDir) {
  const base = path.join(outDir, "test44/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const v44 = read("../t44/v44.js"), tm = "three@0.169.0/build/three.module.js";
  for (const n of [v44, 'src="d40/design21.js"', 'window.__route="test44/"', tm]) if (h.indexOf(n) < 0) { console.warn("test45: not found " + n.slice(0, 40)); return; }
  h = h.replace(v44, () => read("c45.js")).replace('src="d40/design21.js"', 'src="d45/design21.js"').replace('window.__route="test44/"', 'window.__route="test45/"')
    .split(tm).join("three@0.169.0/build/three.module.min.js")
    .replace(/<\/head>/, () => "<style>\n" + read("c45.css") + "\n</style></head>");
  const dir = path.join(outDir, "test45"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test45");
}
