import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test43/ (the house, 15 Dec 2026): /test42/ with the box held to the middle of very wide screens, its sides fading into
   black. /test42/ stays untouched. */
export function preview43(outDir) {
  const base = path.join(outDir, "test42/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  if (h.indexOf('window.__route="test42/"') < 0) { console.warn("test43: base not as expected"); return; }
  h = h.replace('window.__route="test42/"', 'window.__route="test43/"').replace(/<\/head>/, () => "<style>\n" + read("x43.css") + "\n</style></head>");
  const dir = path.join(outDir, "test43"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test43");
}
