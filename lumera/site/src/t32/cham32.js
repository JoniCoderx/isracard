/* /test32/: the house's new film (14 Dec 2026), wide, its first 6.8 seconds: the chameleon climbs onto the ring and
   settles there in profile (the turn to the camera after it was cut). 122 frames (18 a second) arrive as compressed bytes; only a window around
   the current one is decoded, off the main thread, into ImageBitmaps; the drawing eases toward the scroll. The film is
   16:9: drawn across the white, its four edges dissolving into it. */
(function () {
  var sec = document.getElementById("cham31"); if (!sec) return;
  var cv = document.getElementById("ch31c"), ctx = cv.getContext("2d", { alpha: false });
  var phone = matchMedia("(max-width: 760px)").matches, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var N = 122, dir = "cham32/" + (phone ? "960" : "1280") + "/f", BG = "#fdfdfd";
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
    var w = phone ? cw * 1.7 : Math.min(cw * .98, ch * 1.9), h = w * 9 / 16, x = (cw - w) / 2, y = (ch - h) / 2 + h * (phone ? .02 : .04);
    ctx.drawImage(b, x, y, w, h);
    /* the close: the white gives way to black; the section's own ground follows through --dk */
    var dk = Math.min(1, Math.max(0, (cur - .74) / .2)); dk = dk * dk * (3 - 2 * dk);
    if (dk !== lastDk) { lastDk = dk; sec.style.setProperty("--dk", dk.toFixed(3)); sec.classList.toggle("lit", dk > .85); }
    /* the film's edges melt into the section's white */
    var fe = Math.min(w * .08, cw * .12), fv = h * .1, ed = function (x0, y0, x1, y1, rx, ry, rw, rh) { var g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, BG); g.addColorStop(1, "rgba(253,253,253,0)"); ctx.fillStyle = g; ctx.fillRect(rx, ry, rw, rh); };
    if (!phone) { ed(x, 0, x + fe, 0, x - 1, y - 1, fe + 1, h + 2); ed(x + w, 0, x + w - fe, 0, x + w - fe, y - 1, fe + 1, h + 2); }
    ed(0, y, 0, y + fv, 0, y - 1, cw, fv + 1); ed(0, y + h, 0, y + h - fv, 0, y + h - fv, cw, fv + 1);
    if (dk > 0) { ctx.fillStyle = "rgba(0,0,0," + dk.toFixed(3) + ")"; ctx.fillRect(0, 0, cw, ch); }
  }
  function sm(a, b, x) { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x; }
  function loop() { raf = 0; var d = target - cur; cur = Math.abs(d) < .0005 ? target : cur + d * .18; draw(); if (cur !== target) raf = requestAnimationFrame(loop); }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  function onScroll() { var r = sec.getBoundingClientRect(), span = r.height - innerHeight; target = reduce ? 1 : span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1; if (r.top < innerHeight && r.bottom > 0) kick(); }
  new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) load(); }, { rootMargin: "110% 0px" }).observe(sec);
  addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", size); size(); onScroll(); cur = target;
})();
