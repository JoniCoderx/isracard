import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test46/ (the house, 15 Dec 2026): /test45/ with the NOIR campaign frames brought to life in code (a slow breathing
   push and a passing band of light), no generated footage. /test45/ stays untouched. */
export function preview46(outDir) {
  const base = path.join(outDir, "test45/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  if (h.indexOf('window.__route="test45/"') < 0) { console.warn("test46: base not as expected"); return; }
  h = h.replace('window.__route="test45/"', 'window.__route="test46/"')
    .replace(/<\/head>/, () => "<style>\n" + read("n46.css") + "\n</style></head>")
    .replace(/<\/body>(?![\s\S]*<\/body>)/, () => "<script>" + read("n46.js") + "</script></body>");
  const dir = path.join(outDir, "test46"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test46");
}
