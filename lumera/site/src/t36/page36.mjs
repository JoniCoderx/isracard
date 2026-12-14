import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test36/ (the house's comparison, 14 Dec 2026): /test35/ with the front row of diamonds fully visible on phones (a 14px
   foot fade, the piece a little higher), at least 16px under the enquiry button (Hebrew 360x780 included), desktop Detail
   from [2.30, 0.55, 0.15], the chameleon's label clear of the header on 32:9, and "תצוגת תלת־ממד". Own designer copy
   (public/d36); /test35/ stays untouched. */
export function preview36(outDir) {
  const base = path.join(outDir, "test35/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const need = ['src="d35/design21.js"', 'window.__route="test35/"', '"חקירה בתלת־ממד"', "d.st.__siteTop = 34;"];
  for (const n of need) if (h.indexOf(n) < 0) { console.warn("test36: not found " + n); return; }
  h = h.replace('src="d35/design21.js"', 'src="d36/design21.js"')
    .replace('window.__route="test35/"', 'window.__route="test36/"')
    .replace('"חקירה בתלת־ממד"', '"תצוגת תלת־ממד"')
    .replace("d.st.__siteTop = 34;", "d.st.__siteTop = " + SITE_TOP + ";")
    .replace(/<\/head>/, () => "<style>\n" + read("b36.css") + "\n</style></head>");
  const dir = path.join(outDir, "test36"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test36");
}
/* phones: the free area's top inside the stage (test34/35: 34); smaller lifts the piece */
const SITE_TOP = 26; /* test34/35: 34. A little higher in its stage; the piece keeps (almost) its size */
