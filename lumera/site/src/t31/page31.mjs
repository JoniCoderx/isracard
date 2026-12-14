import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test31/ (the house, 14 Dec 2026): /test21/ exactly, with its phone designer, the film and the enquiry reworked. Built from the generated test21 page, which stays untouched. */
export function preview31(outDir) {
  const base = path.join(outDir, "test21/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const a = h.indexOf('<section id="anatomy"'), b = a < 0 ? -1 : h.indexOf("</section>", a);
  if (b < 0) { console.warn("test31: no anatomy section in test21"); return; }
  /* the house, 14 Dec 2026: the necklace reveal and the three options after it were not wanted; the film leads straight
     into the enquiry */
  h = h.slice(0, a) + read("cham.html") + h.slice(b + "</section>".length);
  /* the house, 14 Dec 2026: the house section of /test28/ here, the film half and half with the house's words */
  { const c = h.indexOf('<section id="craft14"'), e = c < 0 ? -1 : h.indexOf("</section>", c);
    if (e > 0) { h = h.slice(0, e) + read("house31.html") + "</section><script>" + read("craft31.js") + "</script>" + h.slice(e + 10);
      h = h.replace('<section id="craft14" class="sg16"', '<section id="craft14" class="sg16 m28"').replace(/(<section id="craft14"[^>]*?)aria-label="SOUL, worn"/, '$1aria-labelledby="h24h"'); } }
  h = h.replace('window.__route="test21/"', 'window.__route="test31/"')
    .replace(/<\/body>(?![\s\S]*<\/body>)/, () => "<script>" + read("build31.js") + "</script><script>" + read("cham.js") + "</script></body>")
    .replace("</head>", () => "<style>\n" + read("build31.css") + "\n" + read("cham.css") + "\n" + read("house31.css") + "\n</style></head>")
    /* the phone's three views and its action, named as the house asked */
    .replace(/(<button type="button" id="d21-v-all"[^>]*?)data-en="Whole piece" data-he="כל הצמיד">Whole piece/, '$1data-en="3D" data-he="תלת־ממד">3D')
    .replace(/(<button type="button" id="d21-v-close"[^>]*?)data-en="Up close" data-he="מקרוב">Up close/, '$1data-en="Detail" data-he="פרטים">Detail')
    .replace(/(<button type="button" id="d21-v-wrist"[^>]*?)data-en="On the wrist" data-he="על היד">On the wrist/, '$1data-en="On wrist" data-he="על היד">On wrist')
    .replace(/(<button type="button" class="go" id="d21-enq"[^>]*?)data-en="Enquire about this design" data-he="פנייה על העיצוב הזה">Enquire about this design/, '$1data-en="Enquire about my design" data-he="פנייה על העיצוב שלי">Enquire about my design')
    .replace("phone() ? new V(0, 0.8, 0.6) : undefined", "phone() ? new V(0.12, 0.5, 0.86) : undefined")
    /* test31 runs its own copy of the designer (public/d31): sharper on phones, and the piece takes the finger */
    .replace('src="d21/design21.js"', 'src="d31/design21.js"');
  const dir = path.join(outDir, "test31"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test31");
}
