import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test32/, /test33/, /test34/ (the house, 14 Dec 2026): /test31/ with the section before the enquiry replaced by one of
   three options: A "Worn" (the house's portraits), B "The Invitation" (a foil card that tilts), C "The Stone" (one
   diamond floating in 3D). Built from the generated test31 page, which stays as it is. */
export function previews32(outDir) {
  const base = path.join(outDir, "test31/index.html"); if (!fs.existsSync(base)) return;
  const src = fs.readFileSync(base, "utf8"), a = src.indexOf('<section id="reveal"'), b = a < 0 ? -1 : src.indexOf("</section>", a);
  if (b < 0) { console.warn("test32-34: no reveal section in test31"); return; }
  const make = (name, html, css, js) => {
    let h = src.slice(0, a) + html + src.slice(b + "</section>".length);
    h = h.replace('window.__route="test31/"', 'window.__route="' + name + '/"').replace("</head>", () => "<style>\n" + css + "\n</style></head>")
      .replace(/<\/body>(?![\s\S]*<\/body>)/, () => js + "</body>");
    const dir = path.join(outDir, name); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: " + name);
  };
  make("test32", read("a-worn.html"), read("a-worn.css"), "");
  make("test33", read("b-invite.html"), read("b-invite.css"), "<script>" + read("b-invite.js") + "</script>");
  make("test34", read("c-stone.html"), read("c-stone.css"), '<script type="module" src="d32/stone34.js"></script>');
}
