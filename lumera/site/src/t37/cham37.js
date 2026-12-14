/* /test32/: the house's film (14 Dec 2026, fourth take), wide, 9.6 seconds: the chameleon walks in from the side of
   the screen, climbs onto the ring, grips the knot and turns to the camera. 134 frames (14 a second) arrive as compressed bytes; only a window around
   the current one is decoded, off the main thread, into ImageBitmaps; the drawing eases toward the scroll. The film is
   16:9: drawn across the white, its four edges dissolving into it. */
(function () {
  var sec = document.getElementById("cham31"); if (!sec) return;
  var cv = document.getElementById("ch31c"), ctx = cv.getContext("2d", { alpha: false });
  var phone = matchMedia("(max-width: 760px)").matches, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var N = 134, dir = "cham32/" + (phone ? "960" : "1280") + "/f", BG = "#fdfdfd";
  var lastDk = -1, blobs = new Array(N), bms = new Map(), pending = new Set(), idx = 0, cur = 0, target = 0, raf = 0, cw = 0, ch = 0;
  var url = function (i) { return dir + ("00" + (i + 1)).slice(-3) + ".webp"; };
  function load() { if (load.on) return; load.on = 1; var order = [], seen = {};
    [16, 8, 4, 2, 1].forEach(function (s) { for (var i = 0; i < N; i += s) if (!seen[i]) { seen[i] = 1; order.push(i); } });
    var next = 0, run = function () { if (next >= order.length) return; var i = order[next++];
      fetch(url(i)).then(function (r) { return r.ok ? r.blob() : null; }).then(function (b) { if (b) { blobs[i] = b; ensure(); } }).catch(function () {}).then(run); };
    for (var k = 0; k < 6; k++) run(); }
  function ensure() {
    for (var k = idx - 6; k <= idx + 12; k++) { if (k < 0 || k >= N || !blobs[k] || bms.has(k) || pending.has(k)) continue;
      (function (k) { pending.add(k); createImageBitmap(blobs[k]).then(function (b) { pending.delete(k); if (Math.abs(k - idx) > 20) { b.close(); return; } bms.set(k, b); kick(); }, function () { pending.delete(k); }); })(k); }
    bms.forEach(function (b, k) { if (Math.abs(k - idx) > 20) { b.close(); bms.delete(k); } });
    if (!bms.size) for (var j = 0; j < N; j += 16) if (blobs[j] && !pending.has(j)) { (function (j) { pending.add(j); createImageBitmap(blobs[j]).then(function (b) { pending.delete(j); bms.set(j, b); kick(); }); })(j); break; } }
  function nearest(i) { for (var d = 0; d < N; d++) { if (bms.has(i - d)) return bms.get(i - d); if (bms.has(i + d)) return bms.get(i + d); } return null; }
  function size() { var dpr = Math.min(devicePixelRatio || 1, 1.75), w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
    if (w !== cw || h !== ch) { cw = cv.width = w; ch = cv.height = h; } kick(); }
  function draw() {
    var f = Math.min(N - 1, Math.max(0, Math.round(sm(0, .5, cur) * (N - 1))));
    if (f !== idx) { idx = f; ensure(); }
    var b = bms.get(f) || nearest(f); ctx.fillStyle = BG; ctx.fillRect(0, 0, cw, ch); if (!b) return;
    /* the film has wide white margins of its own: it is drawn larger, the ring and the chameleon fill the stage */
    /* edge to edge: the chameleon walks in from the side of the screen itself, no fade at the sides (the house, 14 Dec) */
    var w = phone ? cw * 1.62 : cw, h = w * 9 / 16;
    /* very wide screens (32:9): the film would lose the chameleon's head above the stage; it is held to a height that
       keeps it, and only there its sides melt into the white */
    /* desktop (the house, 14 Dec): the film no taller than about four fifths of the screen, so the piece stays fine-scaled */
    /* test37 (the house, 15 Dec): on ordinary screens the film spans the screen edge to edge, so the chameleon walks in
       from the screen's own edge (no slide, no fade, no visible frame); only very wide screens (over 2:1) hold it to a
       height that keeps the head, with its sides melting into the white */
    var capped = !phone && cw / ch > 2 && h > ch * .78; if (capped) { h = ch * .78; w = h * 16 / 9; }
    /* test34 (the house's idea): the whole film travels in from the left as the chameleon walks, so the film's own edge
       stays outside the screen until the chameleon is wholly inside it: no cut, no fade. It settles in the middle, the
       chameleon climbs, and the film leaves to the right. */
    var hd = document.getElementById("header"), hb = hd ? hd.offsetHeight * (cw / (cv.clientWidth || cw)) : 0;
    /* the close (the house, 14 Dec): the film slides away to the right, leaving the white page for the line */
    /* a moment held still, then a long, gentle slide to the right */
    var out = Math.min(1, Math.max(0, (cur - .5) / .2)); out = out < .5 ? 4 * out * out * out : 1 - Math.pow(-2 * out + 2, 3) / 2;
    var xc = (cw - w) / 2, x0 = -w * .56, cl = function (v) { return Math.min(1, Math.max(0, v)); }, ss = function (t) { return t * t * t * (t * (t * 6 - 15) + 10); }, xi;
    /* where the film is wider than the screen it travels straight to its place; where it is narrower (wide screens), its
       edge waits at the screen's edge until the chameleon is wholly inside it, then the picture glides to the middle */
    /* test37: no entrance travel; the film is in its place when the section arrives and scrolls in with the page */
    xi = xc;
    var x = xi + out * (cw - xc + 8), y = phone ? (ch - h) / 2 + h * .02 : Math.min(Math.max(0, ch - h), Math.max((ch - h) / 2, hb * .9));
    ctx.drawImage(b, x, y, w, h);
    /* then the line rises on the white (--dk now only carries the words in; the page stays white) */
    var dk = Math.min(1, Math.max(0, (cur - .54) / .2)); dk = dk * dk * (3 - 2 * dk);
    if (dk !== lastDk) { lastDk = dk; sec.style.setProperty("--dk", dk.toFixed(3)); sec.classList.toggle("lit", dk > .85); }
    /* the film's edges melt into the section's white */
    var fv = h * .08, ed = function (x0, y0, x1, y1, rx, ry, rw, rh) { var g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, BG); g.addColorStop(1, "rgba(253,253,253,0)"); ctx.fillStyle = g; ctx.fillRect(rx, ry, rw, rh); };
    ctx.fillStyle = BG; if (x > 0) ctx.fillRect(0, 0, x, ch); if (x + w < cw) ctx.fillRect(x + w, 0, cw - x - w, ch);
    ed(0, y, 0, y + fv, 0, y - 1, cw, fv + 1); ed(0, y + h, 0, y + h - fv, 0, y + h - fv, cw, fv + 1);
    if (capped && out === 0) { var fx = w * .1; ed(x, 0, x + fx, 0, x - 1, 0, fx + 1, ch); ed(x + w, 0, x + w - fx, 0, x + w - fx, 0, fx + 1, ch); }
  }
  function sm(a, b, x) { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x; }
  function loop() { raf = 0; var d = target - cur; cur = Math.abs(d) < .0005 ? target : cur + d * .18; draw(); if (cur !== target) raf = requestAnimationFrame(loop); }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  function onScroll() { var r = sec.getBoundingClientRect(), span = r.height - innerHeight; target = reduce ? 1 : span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1; if (r.top < innerHeight && r.bottom > 0) kick(); }
  new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) load(); }, { rootMargin: "110% 0px" }).observe(sec);
  addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", size); size(); onScroll(); cur = target;
})();

/* the line is written letter by letter as the page is scrolled (each letter rises out of nothing, in order); rebuilt
   when the language changes */
(function () {
  var h = document.querySelector("#cham31 .ch31txt h2"); if (!h) return; var busy = false;
  function split() { if (busy || h.querySelector(".c32")) return; busy = true; var t = h.textContent, n = t.replace(/\s/g, "").length, i = 0;
    h.setAttribute("aria-label", t); h.style.setProperty("--n", n);
    h.innerHTML = t.split(/(\s+)/).map(function (w) { if (/^\s+$/.test(w)) return " ";
      return '<span class="w32" aria-hidden="true">' + w.split("").map(function (ch) { return '<span class="c32" style="--i:' + (i++) + '">' + ch.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</span>"; }).join("") + "</span>"; }).join("");
    busy = false; }
  split(); new MutationObserver(function () { if (!h.querySelector(".c32")) split(); }).observe(h, { childList: true, characterData: true, subtree: true });
})();
