import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test34/ (the house's refinement pass, 14 Dec 2026): /test33/ with a larger bracelet on phones, the enquiry always in
   reach, Save clear of the skin tones, "Explore in 3D", softer glare, and a calmer enquiry. Its own designer copy
   (public/d34), so /test33/ keeps its own. Built from the generated test33 page, which stays untouched. */
export function preview34(outDir) {
  const base = path.join(outDir, "test33/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  if (h.indexOf('src="d33/design21.js"') < 0) { console.warn("test34: designer script not found"); return; }
  const arrow = '<svg class="ar34" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9L9 3M4.5 3H9v4.5"/></svg>';
  /* the chameleon enters with its whole film from the left (src/t34/cham34.js in place of test32's script) */
  const c32 = fs.readFileSync(new URL("../t32/cham32.js", import.meta.url), "utf8");
  if (h.indexOf(c32) < 0) { console.warn("test34: chameleon script not found"); return; }
  h = h.replace(c32, () => read("cham34.js"));
  h = h.replace('src="d33/design21.js"', 'src="d34/design21.js"')
    .replace('window.__route="test33/"', 'window.__route="test34/"')
    /* Edit design: a fine drawn arrow in place of the character */
    .replace('ed.textContent = T("Edit design ↗", "עריכת העיצוב ↗");', () => 'ed.innerHTML = "<span>" + T("Edit design", "עריכת העיצוב") + "</span>' + arrow.replace(/"/g, '\\"') + '";')
    .replace('ed.textContent = T("Edit selection ↗", "עריכת הבחירה ↗");', () => 'ed.innerHTML = "<span>" + T("Edit selection", "עריכת הבחירה") + "</span>' + arrow.replace(/"/g, '\\"') + '";')
    .replace(/<\/head>/, () => "<style>\n" + read("b34.css") + "\n</style></head>")
    .replace(/<\/body>(?![\s\S]*<\/body>)/, () => "<script>" + read("b34.js") + "</script></body>");
  const dir = path.join(outDir, "test34"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test34");
}
