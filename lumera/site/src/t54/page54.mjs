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
      <a class="q54go" href="#concierge" data-en="Book a private viewing" data-he="פגישה פרטית">Book a private viewing</a>
    </div>
  </div>
</section>`;
  /* order (the house, 16 Dec): builder, then SILAVU NOIR, then the panther as the last picture before the enquiry */
  h = h.slice(0, a) + h.slice(b + "</section>".length);
  const n = h.indexOf('<section id="noir42"'), ne = n < 0 ? -1 : h.indexOf("</section>", n);
  if (ne < 0) { console.warn("test54: noir42 not found"); return; }
  h = h.slice(0, ne + 10) + "\n" + sec + h.slice(ne + 10);
  /* the builder's engine in its own copy (public/d54): its shaders compiled in the background, a touch wakes it */
  if (h.indexOf('src="d51/design21.js"') < 0) { console.warn("test54: d51 not found"); return; }
  h = h.replace('src="d51/design21.js"', 'src="d54/design21.js"').split('"d51/engine.js", "d51/ui.js", "d51/design21.js"').join('"d54/engine.js", "d54/ui.js", "d54/design21.js"');
  h = h.replace('window.__route="test53/"', 'window.__route="test54/"').replace(hov, "")
    .replace(/<\/head>/, () => "<style>\n" + read("q54.css") + "\n</style></head>");
  const i = h.lastIndexOf("</body>"); h = h.slice(0, i) + "<script>\n" + read("q54.js") + "\n</script>\n" + h.slice(i);
  const dir = path.join(outDir, "test54"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test54");
}
