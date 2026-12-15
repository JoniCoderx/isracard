import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test40/ (the house's phone review, 15 Dec 2026): /test39/ with the builder fitting short phones (375x667), 12px of
   air either side of the bracelet, larger cut names, 01 / 05 under the phone gallery, a smaller collection title with
   fewer stars, and clearer grey words in the enquiry. Own designer copy (public/d40); /test39/ stays untouched. */
export function preview40(outDir) {
  const base = path.join(outDir, "test39/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  if (h.indexOf('src="d36/design21.js"') < 0 || h.indexOf('window.__route="test39/"') < 0) { console.warn("test40: base not as expected"); return; }
  h = h.replace('src="d36/design21.js"', 'src="d40/design21.js"').replace('window.__route="test39/"', 'window.__route="test40/"')
    .replace(/<\/head>/, () => "<style>\n" + read("b40.css") + "\n</style></head>")
    .replace(/<\/body>(?![\s\S]*<\/body>)/, () => "<script>" + read("b40.js") + "</script></body>");
  const dir = path.join(outDir, "test40"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test40");
}
