import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test44/ (the house, 15 Dec 2026): a builder lab. /test43/ with the live builder laid out three ways on desktop
   (A the showroom, B the certificate, C the jeweller's table), switched in place. /test43/ stays untouched. */
export function preview44(outDir) {
  const base = path.join(outDir, "test43/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  if (h.indexOf('window.__route="test43/"') < 0) { console.warn("test44: base not as expected"); return; }
  h = h.replace('window.__route="test43/"', 'window.__route="test44/"')
    .replace(/<\/head>/, () => "<style>\n" + read("v44.css") + "\n</style></head>")
    .replace(/<\/body>(?![\s\S]*<\/body>)/, () => "<script>" + read("v44.js") + "</script></body>");
  const dir = path.join(outDir, "test44"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test44");
}
