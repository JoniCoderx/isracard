import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test35/ (the house, 14 Dec 2026): /test34/ with the phone builder landing right under the header from the menu, the
   enquiry button in reach on entry, Detail clear of Save design / Explore in 3D, and the chameleon's words arriving while
   the ring leaves (no empty white screen). Desktop unchanged. Own designer copy (public/d35); /test34/ stays untouched. */
export function preview35(outDir) {
  const base = path.join(outDir, "test34/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  if (h.indexOf('src="d34/design21.js"') < 0) { console.warn("test35: designer script not found"); return; }
  const c34 = read("../t34/cham34.js");
  if (h.indexOf(c34) < 0) { console.warn("test35: chameleon script not found"); return; }
  h = h.replace(c34, () => read("cham35.js"))
    .replace('src="d34/design21.js"', 'src="d35/design21.js"')
    .replace('window.__route="test34/"', 'window.__route="test35/"')
    .replace(/<\/head>/, () => "<style>\n" + read("b35.css") + "\n</style></head>");
  const dir = path.join(outDir, "test35"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test35");
}
