import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test53/ (the house, 16 Dec 2026): /test52/ with the chameleon's long scrolled section after the builder replaced by
   one short screen: the ICON ring on black, a black panther passing behind it (public/pan53, the house's film,
   upscaled 1276→1920 locally). /test52/ untouched. */
export function preview53(outDir) {
  const base = path.join(outDir, "test52/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const a = h.indexOf('<section id="cham31"'), b = a < 0 ? -1 : h.indexOf("</section>", a);
  if (a < 0 || b < 0 || h.indexOf('window.__route="test52/"') < 0) { console.warn("test53: base not as expected"); return; }
  const sec = `<section id="pan53" aria-label="ICON, and a panther" data-aria-he="ICON, ופנתר">
  <div class="p53v"><img src="pan53/poster-1920.webp" srcset="pan53/poster-1280.webp 1280w, pan53/poster-1920.webp 1920w" sizes="100vw" alt="" aria-hidden="true" decoding="async" loading="lazy"><video muted loop playsinline preload="none" aria-label="A black panther passes behind the ICON ring." data-aria-he="פנתר שחור חולף מאחורי טבעת ICON."></video></div>
  <div class="p53t">
    <small data-en="ICON · white gold" data-he="ICON · זהב לבן">ICON · white gold</small>
    <h2 data-en="Quiet power. The signature stays." data-he="עוצמה שקטה. החתימה נשארת.">Quiet power. The signature stays.</h2>
    <a class="p53go" href="pieces/ring/" data-en="Discover ICON" data-he="גלו את ICON">Discover ICON</a>
  </div>
</section>`;
  h = h.slice(0, a) + sec + h.slice(b + "</section>".length);
  h = h.replace('window.__route="test52/"', 'window.__route="test53/"')
    .replace(/<\/head>/, () => "<style>\n" + read("p53.css") + "\n</style></head>");
  const i = h.lastIndexOf("</body>"); h = h.slice(0, i) + "<script>\n" + read("p53.js") + "\n</script>\n" + h.slice(i);
  const dir = path.join(outDir, "test53"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test53");
}
