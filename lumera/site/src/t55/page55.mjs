import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test55/ (the house, 16 Dec 2026, the night list): /test54/ with
   - the panther: no black to cross after the gallery, its words (a line, then THE SIGNATURE typed), frames blended;
   - the builder (public/d55): phones at 2x, finer edges, crisper stones, pinch in the full view kept on the piece;
   - the box a softer glide (public/t55/s6.js), no button after it;
   - the hero's second film with its own words; the builder's title in capitals; the collection's words on a phone;
   - the form never zooms or jumps; the booking button a floating pill; the footer calm on a phone, its channels links.
   /test54/ untouched. */
export function preview55(outDir) {
  const base = path.join(outDir, "test54/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const need = (a) => { if (h.indexOf(a) < 0) throw new Error("test55: not found " + a.slice(0, 80)); };
  const rep = (a, b) => { need(a); h = h.split(a).join(b); };
  try {
    rep('window.__route="test54/"', 'window.__route="test55/"');
    rep('src="d54/design21.js"', 'src="d55/design21.js"');
    rep('"d54/engine.js", "d54/ui.js", "d54/design21.js"', '"d55/engine.js", "d55/ui.js", "d55/design21.js"');
    const s6 = (h.match(/src="assets\/s6\.[0-9a-f]+\.js"/) || [])[0]; if (!s6) throw new Error("test55: s6 not found"); rep(s6, 'src="t55/s6.js"');
    /* the panther's words */
    const t0 = h.indexOf('<div class="q54t">'), t1 = h.indexOf("</div>", t0);
    if (t0 < 0 || t1 < 0) throw new Error("test55: panther words not found");
    h = h.slice(0, t0) + `<div class="q54t">
      <h2 data-en="Power that never raises its voice." data-he="עוצמה שלא צריכה להרים את הקול.">Power that never raises its voice.</h2>
      <p class="q55sig" data-text="THE SIGNATURE" aria-label="The signature"><span class="q55w"></span><i class="q55c" aria-hidden="true"></i></p>
      <a class="q54go" href="#concierge" data-en="Book a private viewing" data-he="קביעת פגישה פרטית">Book a private viewing</a>
    ` + h.slice(t1);
    /* the panther's script: blended frames, typing */
    const q0 = h.indexOf("/* /test54/ the panther film scrubbed by the scroll"); if (q0 < 0) throw new Error("test55: q54 script not found");
    const qs = h.lastIndexOf("<script>", q0), qe = h.indexOf("</script>", q0);
    h = h.slice(0, qs) + "<script>\n" + read("q55.js") + "\n" + h.slice(qe);
    /* the collection's line in Hebrew: the three names isolated, so the line reads in order */
    rep('גלו את MOMENT, ICON ו־SOUL.', 'גלו את <bdi>MOMENT</bdi>, <bdi>ICON</bdi> ואת <bdi>SOUL</bdi>.');
    /* the footer: channels as links (one place to set them), the mark beside the year, a calm column on a phone */
    const u0 = h.indexOf('<ul class="f13soc">'), u1 = h.indexOf("</ul>", u0); if (u0 < 0) throw new Error("test55: socials not found");
    const items = [...h.slice(u0, u1).matchAll(/<li class="soon" title="([^"·]+?) · soon">(<svg[\s\S]*?<\/svg>)/g)].map((m) => ({ name: m[1].trim(), svg: m[2] }));
    if (items.length < 3) throw new Error("test55: socials parse");
    const soc = `<ul class="f13soc">` + items.map((it) => `<li><a class="soon" data-soc="${it.name.toLowerCase()}" href="#" aria-label="${it.name}, coming soon" title="${it.name}">${it.svg}</a></li>`).join("") + `</ul>`;
    h = h.slice(0, u0) + soc + h.slice(u1 + 5);
    const m = `<div class="f55m">
    <a class="f55mail" href="mailto:concierge@silavu.com">concierge@silavu.com</a>
    <p class="f55city" data-en="Dubai · Tel Aviv · By appointment" data-he="דובאי · תל אביב · בתיאום מראש">Dubai · Tel Aviv · By appointment</p>
    ${soc}
    <nav class="f55links" aria-label="More" data-aria-he="עוד"><a href="#collection" data-en="Collection" data-he="הקולקציה">Collection</a><a href="about14/" data-en="About" data-he="אודות">About</a><a href="privacy/" data-en="Privacy" data-he="פרטיות">Privacy</a><a href="terms/" data-en="Terms" data-he="תנאים">Terms</a><a href="warranty/" data-en="Warranty" data-he="אחריות">Warranty</a><a href="care/" data-en="Care" data-he="טיפול בתכשיט">Care</a><a href="delivery/" data-en="Delivery" data-he="משלוח">Delivery</a><a href="accessibility/" data-en="Accessibility" data-he="נגישות">Accessibility</a></nav>
  </div>
  `;
    rep('<div class="f13bot"><span dir="ltr">© SILAVU 2026</span>', m + '<div class="f13bot"><span dir="ltr"><svg class="f55k" viewBox="0 0 875 1000" aria-hidden="true"><use href="#symb"/></svg>© SILAVU 2026</span>');
    const css = read("q55.css") + "\n" + read("s55.css");
    h = h.replace(/<\/head>/, () => "<style>\n" + css + "\n</style></head>");
    const js = read("h55.js") + "\n" + read("f55.js");
    const i = h.lastIndexOf("</body>"); h = h.slice(0, i) + "<script>\n" + js + "\n</script>\n" + h.slice(i);
  } catch (e) { console.warn(e.message); return; }
  const dir = path.join(outDir, "test55"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test55");
}
