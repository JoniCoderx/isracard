/* When the /test69/ builder wakes (the house, 17 Dec 2026: "fix TBT in test69 only"). Measured before: on a phone
   the page's main thread was blocked for 3.3–3.7 s (Lighthouse), mostly by
   - the test21 builder (assets/s2.test21, s4.test21): two WebGL contexts and their shaders, built at load for a
     canvas that is never shown (#stripwrap is hidden; the builder on screen is d68's). Nothing that is shown reads
     them: every other script that touches what they made checks first (window.__strip && …), and the builder in
     use, its save card and its enquiry go through window.__d21. They are no longer loaded on this page;
   - the live builder (d68/design21.js) opening its 3D studio 2.5 s after load wherever the reader was ("prepared
     earlier, in idle time"), which put a long task in the middle of the first seconds.
   The builder now opens (d69/design21.js, a copy of d68's with only its waking changed):
   - about 1.75 screens before it comes into view, once the reader pauses (never in the middle of a scroll); it is
     no longer opened in idle time a few seconds after load wherever the reader is;
   - at once when it is asked for: a link to #build is clicked (Design yours, the menu, a piece's page), the page is
     opened on #build or with ?wrist=, or a hand is already on it.
   It opens once (one studio, one WebGL context, one loop); the files are still fetched early, in idle time, so
   opening is compiling and drawing, not downloading. */
import fs from "node:fs";
import path from "node:path";

export function builder69(h, outDir, root) {
  const must = (x, y) => { const k = h.split(x).length - 1; if (k !== 1) throw new Error("builder69: expected 1 of " + x.slice(0, 60) + ", found " + k); h = h.split(x).join(y); };
  for (const re of [/<script src="assets\/s2\.test21\.[0-9a-f]+\.js"><\/script>\n?/, /<script src="assets\/s4\.test21\.[0-9a-f]+\.js"><\/script>\n?/]) {
    if (!re.test(h)) throw new Error("builder69: " + re); h = h.replace(re, ""); }
  must('<script type="module" src="d68/design21.js"></script>', '<script type="module" src="d69/design21.js"></script>');
  must('"d68/engine.js", "d68/ui.js", "d68/design21.js"]', '"d68/engine.js", "d68/ui.js", "d69/design21.js"]');
  /* the builder's own file, its waking replaced */
  /* read from the source (public/d68), not the build: on the build server public/ is copied after the previews */
  const src = [path.join(root || "", "public", "d68", "design21.js"), path.join(outDir, "d68", "design21.js")].find(f => fs.existsSync(f));
  if (!src) throw new Error("builder69: d68/design21.js not found");
  let d = fs.readFileSync(src, "utf8");
  const dm = (x, y) => { const k = d.split(x).length - 1; if (k !== 1) throw new Error("builder69 design21: expected 1 of " + x.slice(0, 60) + ", found " + k); d = d.split(x).join(y); };
  dm('from "./engine.js";', 'from "../d68/engine.js";');
  dm('from "./ui.js";', 'from "../d68/ui.js";');
  const a = d.indexOf("if (sec) { let t = 0, near = false, done = false;");
  if (a < 0) throw new Error("builder69: the waking was not found");
  d = d.slice(0, a) + `if (sec) {
  let done = false, near = false, t = 0, ioN = null;
  const now = () => { if (done) return; done = true; clearTimeout(t); removeEventListener("scroll", go); if (ioN) ioN.disconnect(); start(); };
  window.__d21Wake = now;
  /* near (about 1.75 screens away): once the reader has stopped scrolling for a moment (450 ms, as before: opening the
     studio takes a moment of the main thread, and it must never land in the middle of a scroll) */
  const go = () => { clearTimeout(t); if (!near || done) return; t = setTimeout(() => { if (near) now(); }, 450); };
  ioN = new IntersectionObserver((es) => { near = es.some((e) => e.isIntersecting); go(); }, { rootMargin: Math.round(innerHeight * 1.75) + "px 0px" });
  ioN.observe(sec); addEventListener("scroll", go, { passive: true });
  /* asked for: a hand on it, a link to it, or the page opened on it */
  ["pointerdown", "touchstart", "focusin"].forEach((ev) => sec.addEventListener(ev, now, { passive: true, once: true }));
  document.addEventListener("click", (e) => { const a = e.target.closest && e.target.closest('a[href*="#build"]'); if (a) now(); }, true);
  if (location.hash === "#build" || /[?&]wrist=/.test(location.search)) now();
}
`;
  const dir = path.join(outDir, "d69"); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, "design21.js"), d);
  return h;
}
