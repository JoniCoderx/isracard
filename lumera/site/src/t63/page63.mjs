import fs from "node:fs";
import path from "node:path";
/* /test63/ (16 Dec 2026): /test62/ with the enquiry form's button painted by the cursor (br63.css, br63.js). /test62/ untouched. */
export function preview63(outDir) {
  const base = path.join(outDir, "test62/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  if (h.indexOf('window.__route="test62/"') < 0) { console.warn("test63: route not found"); return; }
  h = h.split('window.__route="test62/"').join('window.__route="test63/"');
  h = h.replace(/<\/head>/, () => "<style>\n" + fs.readFileSync(new URL("br63.css", import.meta.url), "utf8") + "\n</style></head>");
  const i = h.lastIndexOf("</body>"); h = h.slice(0, i) + "<script>\n" + fs.readFileSync(new URL("br63.js", import.meta.url), "utf8") + "\n</script>\n" + h.slice(i);
  const dir = path.join(outDir, "test63"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test63");
}
