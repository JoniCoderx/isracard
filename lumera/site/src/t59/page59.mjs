import fs from "node:fs";
import path from "node:path";
/* /test59/ (the house, 16 Dec 2026): /test58/ with the panther section played from the house's final film (a yellow gold
   oval solitaire alone on black marble; a black panther walks in from the dark and lies down behind it, paws either side,
   and looks into the camera; public/pan59, cut from the 1080p master). Its own copy of the builder (public/d59).
   /test58/ untouched. */
export function preview59(outDir) {
  const base = path.join(outDir, "test58/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const R = [
    ['window.__route="test58/"', 'window.__route="test59/"'],
    ['dir = "pan58/"', 'dir = "pan59/"'],
    ['src="d58/design21.js"', 'src="d59/design21.js"'],
    /* ultrawide (34", 49"): the whole film stands below the header, ears to reflection; the black of the film meets the
       black of the page, so the sides need nothing */
    ["capped = !phone && cw / ch > 2.4", "capped = !phone && cw / ch > 1.9"],
    ["if (capped) { h = ch * 1.04; w = h * b.width / b.height; }", "if (capped) { var hd0 = document.getElementById(\"header\"); h = ch - (hd0 ? hd0.offsetHeight * (cw / (cv.clientWidth || cw)) : 0); w = h * b.width / b.height; }"],
    ["return { x: x, y: y, w: w, h: h, capped: capped, hb: hb };", "if (capped) y = ch - h; return { x: x, y: y, w: w, h: h, capped: capped, hb: hb };"],
    /* the living close: once the film has played to its last frame, a five-second take that starts and ends on that very
       frame (the panther breathes, an ear moves, one slow blink, the diamond keeps its light) is drawn into the same
       canvas, at the same place, with the same edges, and loops while the section is on screen. Fetched only as the walk
       nears its end; paused the moment the reader scrolls back or away. */
    /* the top edge's fade once reached the panther's eyes (30% of the film on a phone): now it only melts the black above
       its ears into the page */
    ["var ft = g.h * (phone ? .3 : .16);", "var ft = g.h * (phone ? .07 : .05);"],
    ["var PAN = 0, lastPan = -1,", "var LOOP = { v: null, on: false, seen: false }, PAN = 0, lastPan = -1,"],
    ["var b = b0 || nearest(want); ", "var b = b0 || nearest(want); var LV = LOOP.v && walk >= 1 && LOOP.seen && LOOP.v.readyState >= 2 && !LOOP.v.paused && LOOP.v.currentTime > 0; "],
    ["var g = place(b); ctx.drawImage(b, g.x, g.y, g.w, g.h);", "var g = place(b); ctx.drawImage(b, g.x, g.y, g.w, g.h); if (LV) { if (!LOOP.t0) LOOP.t0 = performance.now(); var la = Math.min(1, (performance.now() - LOOP.t0) / 900); ctx.globalAlpha = la * la * (3 - 2 * la); ctx.drawImage(LOOP.v, g.x, g.y, g.w, g.h); ctx.globalAlpha = 1; } else LOOP.t0 = 0;"],
    ["if (b0 && b1 && a1 !== a0 && fr > .02) {", "if (!LV && b0 && b1 && a1 !== a0 && fr > .02) {"],
    ["if (key !== lastKey || lastKey === -1 || PAN !== lastPan) {", "loopState(walk); if (key !== lastKey || lastKey === -1 || PAN !== lastPan || (LOOP.v && walk >= 1 && !LOOP.v.paused)) {"],
    ["if (cur !== target) raf = requestAnimationFrame(loop); else lastT = 0; }", "if (cur !== target || (LOOP.v && !LOOP.v.paused && LOOP.seen)) raf = requestAnimationFrame(loop); else lastT = 0; }\n  function loopState(walk) { if (reduce) return;\n    if (!LOOP.v && cur > .55) { var v = LOOP.v = document.createElement(\"video\"); v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute(\"playsinline\", \"\"); v.preload = \"auto\"; v.crossOrigin = \"anonymous\";\n      var mp4 = v.canPlayType('video/mp4; codecs=\"avc1.640028\"'), tier = phone ? \"1280\" : \"1920\"; v.src = \"pan59/loop-\" + tier + (mp4 ? \".mp4\" : \".webm\"); v.addEventListener(\"playing\", kick); window.__loop59 = v; }\n    if (!LOOP.v) return; var want = walk >= 1 && LOOP.seen;\n    if (want && LOOP.v.paused) { LOOP.v.currentTime = 0; var pr = LOOP.v.play(); if (pr && pr.catch) pr.catch(function () {}); }\n    else if (!want && !LOOP.v.paused) LOOP.v.pause(); }"],
    ["new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) load(); }, { rootMargin: \"160% 0px\" }).observe(sec);", "new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) load(); }, { rootMargin: \"160% 0px\" }).observe(sec);\n  new IntersectionObserver(function (es) { LOOP.seen = es[0].isIntersecting; if (!LOOP.seen && LOOP.v && !LOOP.v.paused) LOOP.v.pause(); kick(); }).observe(sec);"],
    /* the words, recomposed (s59.css): THE SIGNATURE first, the line in two masked parts, the button with an arrow */
    [`    <div class="q54t">
      <h2 data-en="Power that never raises its voice." data-he="עוצמה שלא צריכה להרים את הקול.">Power that never raises its voice.</h2>
      <p class="q55sig" data-text="THE SIGNATURE" aria-label="The signature"><span class="q55w"></span><i class="q55c" aria-hidden="true"></i></p>
      <a class="q54go" href="#concierge" data-en="Book a private viewing" data-he="קביעת פגישה פרטית">Book a private viewing</a>
    </div>`, `    <div class="q54t q59">
      <p class="q59sig"><i aria-hidden="true"></i><span>The Signature</span><i aria-hidden="true"></i></p>
      <h2><span class="q59m"><span class="q59a" data-en="Power that never" data-he="עוצמה שלא צריכה">Power that never</span></span><span class="q59m"><span class="q59b" data-en="raises its voice." data-he="להרים את הקול.">raises its voice.</span></span></h2>
      <a class="q54go q59go" href="#concierge"><span data-en="Book a private viewing" data-he="קביעת פגישה פרטית">Book a private viewing</span><svg viewBox="0 0 22 10" aria-hidden="true"><path d="M0 5h21M16.5 .8 21 5l-4.5 4.2"/></svg></a>
    </div>`],
    /* in once the panther has settled (t past .95), out only when the reader has gone well back (t under .5): no flicker */
    ['sec.classList.toggle("lit", t > .8);', 'sec.classList.toggle("lit", t > .8); if (Q59) { if (t > .95 && !Q59.on) { Q59.on = 1; Q59.el.classList.add("q59in"); } else if (t < .5 && Q59.on) { Q59.on = 0; Q59.el.classList.remove("q59in"); } }'],
    ["var LOOP = { v: null, on: false, seen: false },", "var Q59 = sec.querySelector(\".q59\") ? { el: sec.querySelector(\".q59\"), on: 0 } : null, LOOP = { v: null, on: false, seen: false },"],
  ];
  for (const [x, y] of R) { if (h.indexOf(x) < 0) { console.warn("test59: not found " + x); return; } h = h.split(x).join(y); }
  const pre = '"d58/engine.js", "d58/ui.js", "d58/design21.js"';
  if (h.indexOf(pre) < 0) { console.warn("test59: not found preload"); return; }
  h = h.split(pre).join('"d59/engine.js", "d59/ui.js", "d59/design21.js"');
  h = h.replace(/<\/head>/, () => "<style>\n" + fs.readFileSync(new URL("s59.css", import.meta.url), "utf8") + "\n</style></head>");
  if (/d58\//.test(h)) console.warn("test59: d58 still referenced");
  const dir = path.join(outDir, "test59"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test59");
}
