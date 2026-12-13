import fs from "node:fs";
import path from "node:path";

const read = file => fs.readFileSync(new URL(file, import.meta.url), "utf8");

// Reuse the generated preview, including its current catalogue, translations and hashed scripts.
// All changes are confined to the new document. The older preview stays byte-for-byte intact.
export function preview30(outDir) {
  const base = path.join(outDir, "test28/index.html");
  if (!fs.existsSync(base)) return;
  const original = fs.readFileSync(base, "utf8");
  const map = original.match(/<script type="importmap">[\s\S]*?<\/script>/)?.[0];
  if (!map || !original.includes('src="d21/design21.js"')) {
    console.warn("test30: check the studio module and import map");
    return;
  }
  const html = original
    .replace('window.__route="test28/"', 'window.__route="test30/"')
    .replace('>SILAVU · hero test</title>', '>SILAVU | Fine Jewellery</title>')
    .replace(map, "").replace('<base href="../">', m => m + '\n' + map)
    .replace("</head>", () => '<style>\n' + read("salon.css") + '\n' + read("anat30.css") + '\n' + read("x30.css") + '\n</style></head>')
    // The drawer is retired; "The anatomy of a line" follows the box and leads into the studio.
    .replace(/<section id="details"[\s\S]*?(?=<section )/, "")
    .replace(/(<section id="inside"[\s\S]*?)(?=<section )/, m => m + read("anat30.html"))
    .replace(/<section id="collection"[\s\S]*?<\/section>/, section => section
      .replaceAll("Personal expressions", "Personal pieces")
      .replaceAll("אייקונים לכל יום", "ליום־יום")
      .replaceAll("Everyday icons", "For every day")
      .replaceAll("One signature. Three expressions.<br>Discover MOMENT, ICON and SOUL.<br>Find the piece that feels like you.", "One continuous line forms the SILAVU knot.<br>Three collections trace its curves.")
      .replaceAll("חתימה אחת. שלושה ביטויים.<br>גלו את MOMENT, ICON ו־SOUL.<br>מצאו את התכשיט שמרגיש כמוכם.", "קו אחד מצייר את הקשר של SILAVU.<br>שלוש קולקציות נולדו ממנו."))
    .replace('three14().then(build, function () {});', 'three14().then(build).catch(function () { /* Keep the original SVG. */ });')
    .replace('window.__clasp(document.querySelector("#enquire h2.h2"));', '')
    .replace('var w = wantOn(), design = sel && !sel.hidden && w === "Bespoke commission";',
      'var w = wantOn(), design = (box.hasAttribute("data-studio") || (sel && !sel.hidden)) && w === "Bespoke commission";')
    .replace(/<section id="build" class="d21"[\s\S]*?<\/section>/, () => read("studio.html"))
    .replace('<script type="module" src="d21/design21.js"></script>', () => '<script type="module">\n' + read("studio.js") + '\n</script><script>' + read("anat30.js") + '</script>');
  const target = path.join(outDir, "test30");
  fs.mkdirSync(target, {recursive: true});
  fs.writeFileSync(path.join(target, "index.html"), html);
  console.log("preview written: test30");
}
