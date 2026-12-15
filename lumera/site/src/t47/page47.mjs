import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test47/ (the house, 15 Dec 2026): /test46/ with the house's eight campaign films in SILAVU NOIR (public/noir47,
   seamless loops), the chameleon on black marble (public/cham47, the house's film), and the builder's three choices
   all clickable on desktop with the stones' fire kept (public/d47). /test46/ stays untouched. */
export function preview47(outDir) {
  const base = path.join(outDir, "test46/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const c37 = read("../t37/cham37.js");
  for (const n of [c37, 'src="d45/design21.js"', 'window.__route="test46/"']) if (h.indexOf(n) < 0) { console.warn("test47: not found " + n.slice(0, 40)); return; }
  h = h.replace(c37, () => read("cham47.js")).replace('src="d45/design21.js"', 'src="d47/design21.js"').replace('window.__route="test46/"', 'window.__route="test47/"')
    .split('"d45/engine.js", "d45/ui.js", "d45/design21.js"').join('"d47/engine.js", "d47/ui.js", "d47/design21.js"')
    .replace(/<\/head>/, () => "<style>\n" + read("b47.css") + "\n</style></head>")
    .replace(/<\/body>(?![\s\S]*<\/body>)/, () => "<script>" + read("b47.js") + "</script></body>");
  const dir = path.join(outDir, "test47"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test47");
}
