import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test49/ (the house, 16 Dec 2026): /test48/ with SILAVU NOIR gliding faster, and a frame under the pointer coming
   forward (larger, its film closer, the rest dimmed). /test48/ stays untouched. */
export function preview49(outDir) {
  const base = path.join(outDir, "test48/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const sp = 'speed = innerWidth <= 760 ? 22 : 30';
  if (h.indexOf('window.__route="test48/"') < 0 || h.indexOf(sp) < 0) { console.warn("test49: base not as expected"); return; }
  h = h.replace('window.__route="test48/"', 'window.__route="test49/"').replace(sp, 'speed = innerWidth <= 760 ? 42 : 62')
    .replace(/<\/head>/, () => "<style>\n" + read("z49.css") + "\n</style></head>");
  const dir = path.join(outDir, "test49"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test49");
}
