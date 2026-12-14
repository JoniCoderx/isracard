import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test33/ (the house's brief, 14 Dec 2026): /test32/ with a compact phone builder, a play mode behind the expand
   control, a real "Save design" card and a direct design enquiry. Runs its own copy of the designer (public/d33), so
   /test31/ and /test32/ keep theirs. Built from the generated test32 page, which stays untouched. */
export function preview33(outDir) {
  const base = path.join(outDir, "test32/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  if (h.indexOf('src="d31/design21.js"') < 0) { console.warn("test33: designer script not found"); return; }
  h = h.replace('src="d31/design21.js"', 'src="d33/design21.js"')
    .replace('window.__route="test32/"', 'window.__route="test33/"')
    .replace(/(<title data-en="SILAVU \| Fine Jewellery"[^>]*>)SILAVU · hero test<\/title>/, "$1SILAVU | Fine Jewellery</title>")
    /* no WebGL: the enquiry's "Your design" shows the photograph the customer is looking at */
    .replace('var d = window.__d21, sec = document.getElementById("build"); if (!d || !d.st || !sec) return;', 'var d = window.__d21, sec = document.getElementById("build"), ph33 = sec && sec.classList.contains("b33fb") && sec.querySelector("img.ph31"); if (!sec || (!(d && d.st) && !ph33)) return;')
    .replace("shot(); clearTimeout(window.__shot32); window.__shot32 = setTimeout(shot, 2600);", 'if (ph33) { img.src = ph33.currentSrc || ph33.src; box.querySelector(".ctx32fig").style.aspectRatio = "1 / 1"; } else { shot(); clearTimeout(window.__shot32); window.__shot32 = setTimeout(shot, 2600); }')
    /* a piece chosen after a design: the panel follows the latest choice */
    .replace('function fromSel() { if (mode === "design") return;', 'function fromSel() { if (mode === "design" && !window.__piece33) return; if (window.__piece33 && mode === "design") show(""); window.__piece33 = 0;')
    /* "Your design" is the whole piece from its own camera (as on the saved card), not whatever the screen shows */
    .replace("var shot = function () { try { var src = d.st.snapshot(),", "var shot = function () { try { var src = d.art ? d.art() : d.st.snapshot(),")
    .replace(/<\/head>/, () => "<style>\n" + read("b33.css") + "\n</style></head>")
    .replace(/<\/body>(?![\s\S]*<\/body>)/, () => "<script>" + read("b33.js") + "</script></body>");
  const dir = path.join(outDir, "test33"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test33");
}
