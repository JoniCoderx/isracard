import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test31/ (the house, 14 Dec 2026): /test21/ exactly, with only its last section before the enquiry replaced by
   "The Private Reveal". Built from the generated test21 page, which stays untouched. */
export function preview31(outDir) {
  const base = path.join(outDir, "test21/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const a = h.indexOf('<section id="anatomy"'), b = a < 0 ? -1 : h.indexOf("</section>", a);
  if (b < 0) { console.warn("test31: no anatomy section in test21"); return; }
  h = h.slice(0, a) + read("reveal.html") + h.slice(b + "</section>".length);
  h = h.replace('window.__route="test21/"', 'window.__route="test31/"')
    .replace("</head>", () => "<style>\n" + read("reveal.css") + "\n</style></head>")
    .replace(/<\/body>(?![\s\S]*<\/body>)/, () => "<script>" + read("reveal.js") + "</script></body>");
  const dir = path.join(outDir, "test31"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test31");
}
