import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test48/ (the house, 16 Dec 2026): /test47/ with SILAVU NOIR gliding on its own, without end, and the builder on pure
   black, sharper, with more fire, shown at once as a still while it builds (public/d48, public/p48). /test47/ untouched. */
export function preview48(outDir) {
  const base = path.join(outDir, "test47/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  if (h.indexOf('window.__route="test47/"') < 0) { console.warn("test48: base not as expected"); return; }
  if (h.indexOf('src="d47/design21.js"') < 0) { console.warn("test48: designer not found"); return; }
  h = h.replace('window.__route="test47/"', 'window.__route="test48/"').replace('src="d47/design21.js"', 'src="d48/design21.js"')
    .split('"d47/engine.js", "d47/ui.js", "d47/design21.js"').join('"d48/engine.js", "d48/ui.js", "d48/design21.js"')
    .replace(/<\/head>/, () => "<style>\n" + read("a48.css") + "\n</style></head>")
    .replace(/<\/body>(?![\s\S]*<\/body>)/, () => "<script>" + read("a48.js") + "</script></body>");
  const dir = path.join(outDir, "test48"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test48");
}
