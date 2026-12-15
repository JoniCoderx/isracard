import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test41/ (the house, 15 Dec 2026): /test40/ with the opening as a campaign of two films (the desert, then LUMIÈRE, cut
   anew from its original 4K takes: public/v41) and "Brought to life in Dubai" taken off the page (its words and film
   stay in the source for the About page). Everything else as /test40/. */
export function preview41(outDir) {
  const base = path.join(outDir, "test40/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const s0 = h.indexOf('<section id="craft14"'), s1 = h.indexOf('<section id="cham31"');
  if (s0 < 0 || s1 < s0 || h.indexOf('window.__route="test40/"') < 0) { console.warn("test41: base not as expected"); return; }
  /* the house section and its own phone script (which sit right before the chameleon) leave together */
  h = h.slice(0, s0) + h.slice(s1);
  h = h.replace('window.__route="test40/"', 'window.__route="test41/"')
    .replace(/<\/head>/, () => "<style>\n" + read("h41.css") + "\n</style></head>")
    .replace(/<\/body>(?![\s\S]*<\/body>)/, () => "<script>" + read("h41.js") + "</script></body>");
  const dir = path.join(outDir, "test41"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test41");
}
