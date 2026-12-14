/* The chameleon film, played by the scroll. 121 frames (12 a second) arrive as compressed bytes; only a window around
   the current one is decoded, off the main thread, into ImageBitmaps; the drawing eases toward the scroll. The film is
   square: it is drawn in the middle of the white and its four edges dissolve into it. */
(function () {
  var sec = document.getElementById("cham31"); if (!sec) return;
  var cv = document.getElementById("ch31c"), ctx = cv.getContext("2d", { alpha: false });
  var phone = matchMedia("(max-width: 760px)").matches, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var N = 121, dir = "cham/" + (phone ? "600" : "960") + "/f", BG = "#fdfdfd";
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
    var f = Math.min(N - 1, Math.max(0, Math.round(sm(.03, .74, cur) * (N - 1))));
    if (f !== idx) { idx = f; ensure(); }
    var b = bms.get(f) || nearest(f); ctx.fillStyle = BG; ctx.fillRect(0, 0, cw, ch); if (!b) return;
    /* the film has wide white margins of its own: it is drawn larger, the ring and the chameleon fill the stage */
    var s = phone ? Math.min(cw * 1.28, ch * 1.4) : Math.min(ch * 1.42, cw * .95), x = (cw - s) / 2, y = (ch - s) / 2 + s * .02;
    ctx.drawImage(b, x, y, s, s);
    /* the close: the white gives way to black; the section's own ground follows through --dk */
    var dk = Math.min(1, Math.max(0, (cur - .74) / .2)); dk = dk * dk * (3 - 2 * dk);
    if (dk !== lastDk) { lastDk = dk; sec.style.setProperty("--dk", dk.toFixed(3)); sec.classList.toggle("lit", dk > .85); }
    /* the film's edges melt into the section's white */
    var fe = s * .14, ed = function (x0, y0, x1, y1, rx, ry, rw, rh) { var g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, BG); g.addColorStop(1, "rgba(253,253,253,0)"); ctx.fillStyle = g; ctx.fillRect(rx, ry, rw, rh); };
    ed(x, 0, x + fe, 0, x - 1, y - 1, fe + 1, s + 2); ed(x + s, 0, x + s - fe, 0, x + s - fe, y - 1, fe + 1, s + 2);
    ed(0, y, 0, y + fe * .6, x - 1, y - 1, s + 2, fe * .6 + 1); ed(0, y + s, 0, y + s - fe * .6, x - 1, y + s - fe * .6, s + 2, fe * .6 + 1);
    if (dk > 0) { ctx.fillStyle = "rgba(0,0,0," + dk.toFixed(3) + ")"; ctx.fillRect(0, 0, cw, ch); }
  }
  function sm(a, b, x) { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x; }
  function loop() { raf = 0; var d = target - cur; cur = Math.abs(d) < .0005 ? target : cur + d * .18; draw(); if (cur !== target) raf = requestAnimationFrame(loop); }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  function onScroll() { var r = sec.getBoundingClientRect(), span = r.height - innerHeight; target = reduce ? 1 : span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1; if (r.top < innerHeight && r.bottom > 0) kick(); }
  new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) load(); }, { rootMargin: "110% 0px" }).observe(sec);
  addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", size); size(); onScroll(); cur = target;
})();
