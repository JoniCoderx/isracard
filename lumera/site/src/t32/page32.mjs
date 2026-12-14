import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
const read31 = (f) => fs.readFileSync(new URL("../t31/" + f, import.meta.url), "utf8");
/* /test32/ (the house, 14 Dec 2026): /test31/ with the builder from the house's mockup (accordions) and the phone's new
   header (one-line lockup, two-line menu, EN / HE). Built from the generated test31 page, which stays untouched. */
export function preview32(outDir) {
  const base = path.join(outDir, "test31/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const b31 = read31("build31.css"), cut = b31.indexOf("/* test31, phones: the SOUL film");
  const b31js = read31("build31.js");
  /* test31's phone builder (tabs, its own layout) gives way to the accordions; its photographic fallback stays, pointed
     at the new places of the choices */
  const b32js = b31js.replace('panel.addEventListener("click"', 'sec.addEventListener("click"')
    .replace("sec.insertBefore(img, wait && wait.nextSibling)", "(wait && wait.parentNode || sec).insertBefore(img, wait && wait.nextSibling)");
  /* the new chameleon film (cham32.js reads public/cham32) in place of test31's */
  const c31 = read31("cham.js");
  if (h.indexOf(c31) < 0) { console.warn("test32: cham.js not found"); return; }
  h = h.replace(c31, () => read("cham32.js")).replace('aria-label="A chameleon walks onto the ICON ring and takes on the colour of gold." data-aria-he="זיקית עולה על טבעת ICON ומקבלת את צבע הזהב."', 'aria-label="A chameleon climbs onto the ICON ring and settles there." data-aria-he="זיקית מטפסת על טבעת ICON ונחה עליה."');
  if (cut < 0 || h.indexOf(b31.slice(0, cut)) < 0 || h.indexOf(b31js) < 0) { console.warn("test32: test31 parts not found"); return; }
  h = h.replace(b31.slice(0, cut), () => "").replace(b31js, () => b32js)
    .replace('window.__route="test31/"', 'window.__route="test32/"')
    .replace('<h2 data-en="Your tennis bracelet" data-he="צמיד הטניס שלכם">Your tennis bracelet</h2>', '<h2 data-en="Tennis bracelet" data-he="צמיד טניס">Tennis bracelet</h2>')
    /* the signature: written once, a touch slower, like a pen */
    .replace("var t0 = performance.now(), D = 2800;", "var t0 = performance.now(), D = 3400;")
    .replace(/<\/head>/, () => "<style>\n" + read("acc32.css") + "\n" + read("hdr32.css") + "\n" + read("enq32.css") + "\n" + read("cham32.css") + "\n</style></head>")
    .replace(/<\/body>(?![\s\S]*<\/body>)/, () => "<script>" + read("acc32.js") + "</script><script>" + read("hdr32.js") + "</script><script>" + read("enq32.js") + "</script></body>");
  const dir = path.join(outDir, "test32"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test32");
}
