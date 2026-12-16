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
    h = h.replace(/<\/head>/, () => "<style>\n" + read("s57.css") + "\n</style></head>");
    const i = h.lastIndexOf("</body>"); h = h.slice(0, i) + "<script>\n" + read("s57.js") + "\n</script>\n" + h.slice(i);
  } catch (e) { console.warn(e.message); return; }
  const dir = path.join(outDir, "test57"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test57");
}
