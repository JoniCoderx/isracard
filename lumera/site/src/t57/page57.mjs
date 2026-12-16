import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
/* /test57/ (the house, 16 Dec 2026), a surgical pass on /test56/:
   - the builder without its hidden entrance (window.__d21NoShow), its still gone on the first complete frame, the piece
     turnable only once it is seen, prepared earlier in idle time (public/d57: d55 with those hooks, nothing redrawn);
   - the import map in <head>, before every module script;
   - the floating booking button kept off the collection's categories and the whole panther section;
   - the builder's enquiry button inside the first screen at 360×780 and 390×844.
   /test56/ untouched. */
export function preview57(outDir) {
  const base = path.join(outDir, "test56/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const need = (a) => { if (h.indexOf(a) < 0) throw new Error("test57: not found " + a.slice(0, 80)); };
  const rep = (a, b) => { need(a); h = h.split(a).join(b); };
  try {
    rep('window.__route="test56/"', 'window.__route="test57/"');
    rep('src="d55/design21.js"', 'src="d57/design21.js"');
    rep('"d55/engine.js", "d55/ui.js", "d55/design21.js"', '"d57/engine.js", "d57/ui.js", "d57/design21.js"');
    /* the still leaves on the first complete frame, not when everything has come to rest */
    const a = 'if (window.__d21 && window.__d21.st && window.__d21.st.settled) return;', b = 'var d = window.__d21; if (d && d.st && d.st.settled) { im.classList.add("gone");';
    rep(a, 'if (window.__d21 && window.__d21.st && (window.__d21.st.firstFrame || window.__d21.st.settled)) return;');
    rep(b, 'var d = window.__d21; if (d && d.st && (d.st.firstFrame || d.st.settled)) { im.classList.add("gone");');
    /* the import map first in <head>; no entrance animation, set before any builder code runs */
    const m = h.match(/<script type="importmap">[\s\S]*?<\/script>/); if (!m) throw new Error("test57: importmap not found");
    h = h.replace(m[0], "");
    const hd = h.indexOf("<head>"); if (hd < 0) throw new Error("test57: head");
    const ins = "<head>\n" + m[0] + "\n<script>window.__d21NoShow = true;</script>";
    h = h.slice(0, hd) + ins + h.slice(hd + 6);
    /* the gallery: the three piece films (on black, as on each piece's page) set between the campaign frames. Every
       frame now names its own film, so the frames no longer depend on their position for it */
    h = h.replace(/(<button class="n42c"[^>]*>)(<img src="noir42\/([0-9]{2}-[a-z]+)-640\.webp")/g, (m0, b, i, n) => b.replace('class="n42c"', `class="n42c" data-film="noir47/${n}-856.mp4" data-film-m="noir47/${n}-640.mp4"`) + i);
    h = h.replace(/<figure>(<img src="noir42\/([0-9]{2}-[a-z]+)-640\.webp")/g, (m0, i, n) => `<figure data-film="noir47/${n}-856.mp4" data-film-m="noir47/${n}-640.mp4">` + i);
    const P = { "02-monaco": ["moment", "MOMENT, the signature bracelet, on black", "MOMENT, צמיד החתימה, על רקע שחור"], "04-london": ["icon", "ICON, the signature ring, on black", "ICON, טבעת החתימה, על רקע שחור"], "06-milan": ["soul", "SOUL, the signature necklace, on black", "SOUL, שרשרת החתימה, על רקע שחור"] };
    let added = 0;
    for (const [after, [k, en, he]] of Object.entries(P)) {
      const card = `<button class="n42c n57p" role="listitem" data-film="v/${k}-film.mp4" data-film-m="v/${k}-film-720.mp4" aria-label="${en}" data-aria-he="${he}"><img src="img/${k}-film-poster.jpg" sizes="(max-width: 760px) 78vw, 56svh" alt="" data-alt-he="" loading="lazy" decoding="async" draggable="false"></button>`;
      const fig = `<figure data-film="v/${k}-film.mp4" data-film-m="v/${k}-film-720.mp4"><img src="img/${k}-film-poster.jpg" sizes="92vw" alt="${en}" data-alt-he="${he}" loading="lazy" decoding="async" draggable="false"></figure>`;
      const re = new RegExp(`(<button class="n42c" data-film="noir47/${after}-856\\.mp4"[\\s\\S]*?</button>)`), rf = new RegExp(`(<figure data-film="noir47/${after}-856\\.mp4"[^>]*>[\\s\\S]*?</figure>)`);
      if (!re.test(h) || !rf.test(h)) throw new Error("test57: gallery frame " + after);
      h = h.replace(re, (m) => m + card).replace(rf, (m) => m + fig); added++;
    }
    /* the entrance order, renumbered */
    { let n = 0; h = h.replace(/<div class="n42t" role="list">[\s\S]*?<\/div>/, (blk) => blk.replace(/ style="--i:\d+"/g, "").replace(/<button class="n42c[^"]*"/g, (m) => m + ` style="--i:${n++}"`)); }
    rep('v.dataset.src = "noir47/" + N[i] + "-" + w + ".mp4";', 'v.dataset.src = host.getAttribute(w === "640" ? "data-film-m" : "data-film") || ("noir47/" + N[i] + "-" + w + ".mp4");');
    rep('v.dataset.src = "noir47/" + (N[i] || N[0]) + "-" + w + ".mp4";', 'v.dataset.src = c.getAttribute(w === "640" ? "data-film-m" : "data-film") || ("noir47/" + (N[i] || N[0]) + "-" + w + ".mp4");');
    h = h.replace(/<\/head>/, () => "<style>\n" + read("s57.css") + "\n</style></head>");
    const i = h.lastIndexOf("</body>"); h = h.slice(0, i) + "<script>\n" + read("s57.js") + "\n</script>\n" + h.slice(i);
  } catch (e) { console.warn(e.message); return; }
  const dir = path.join(outDir, "test57"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test57");
}
