import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test54/ (the house, 16 Dec 2026): /test53/ with the panther scrubbed by the scroll, edge to edge, entering from the
   screen's own side (public/pan54 frames), and SILAVU NOIR gliding on under the pointer. /test53/ untouched. */
export function preview54(outDir) {
  const base = path.join(outDir, "test53/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const a = h.indexOf('<section id="pan53"'), b = a < 0 ? -1 : h.indexOf("</section>", a);
  const hov = 'track.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") pause(); });';
  if (a < 0 || b < 0 || h.indexOf('window.__route="test53/"') < 0 || h.indexOf(hov) < 0) { console.warn("test54: base not as expected"); return; }
  const sec = `<section id="pan54" aria-label="ICON, and a panther" data-aria-he="ICON, ופנתר">
  <div class="q54pin"><canvas role="img" aria-label="A black panther walks past the ICON ring." data-aria-he="פנתר שחור חולף ליד טבעת ICON."></canvas>
    <div class="q54t">
      <small data-en="ICON · white gold" data-he="ICON · זהב לבן">ICON · white gold</small>
      <h2 data-en="Quiet power. The signature stays." data-he="עוצמה שקטה. החתימה נשארת.">Quiet power. The signature stays.</h2>
      <a class="q54go" href="pieces/ring/" data-en="Discover ICON" data-he="גלו את ICON">Discover ICON</a>
    </div>
  </div>
</section>`;
  h = h.slice(0, a) + sec + h.slice(b + "</section>".length);
  h = h.replace('window.__route="test53/"', 'window.__route="test54/"').replace(hov, "")
    .replace(/<\/head>/, () => "<style>\n" + read("q54.css") + "\n</style></head>");
  const i = h.lastIndexOf("</body>"); h = h.slice(0, i) + "<script>\n" + read("q54.js") + "\n</script>\n" + h.slice(i);
  const dir = path.join(outDir, "test54"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test54");
}
