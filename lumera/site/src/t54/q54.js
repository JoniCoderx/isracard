/* /test54/ the panther film scrubbed by the scroll: 141 frames (14 a second) arrive as compressed bytes; only a window
   around the current one is decoded, off the main thread, into ImageBitmaps; the drawing eases toward the scroll.
   The film spans the screen edge to edge (its ground is pure black), so the panther enters from the screen's edge. */
(function () {
  var sec = document.getElementById("pan54"); if (!sec) return;
  var cv = sec.querySelector("canvas"), ctx = cv.getContext("2d", { alpha: false });
  var phone = matchMedia("(max-width: 760px)").matches, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var N = 141, dir = "pan54/" + (phone ? "1280" : "1920") + "/f";
  var blobs = new Array(N), bms = new Map(), pending = new Set(), idx = -1, cur = 0, target = 0, raf = 0, cw = 0, ch = 0, lastT = -1;
  var url = function (i) { return dir + ("00" + (i + 1)).slice(-3) + ".webp"; };
  function load() { if (load.on) return; load.on = 1; var order = [], seen = {};
    [16, 8, 4, 2, 1].forEach(function (s) { for (var i = 0; i < N; i += s) if (!seen[i]) { seen[i] = 1; order.push(i); } });
    var next = 0, run = function () { if (next >= order.length) return; var i = order[next++];
      fetch(url(i)).then(function (r) { return r.ok ? r.blob() : null; }).then(function (b) { if (b) { blobs[i] = b; ensure(); } }).catch(function () {}).then(run); };
    for (var k = 0; k < 6; k++) run(); }
  function want(k) { return Math.abs(k - Math.max(0, idx)) <= 20; }
  function ensure() { var c = Math.max(0, idx);
    for (var k = c - 6; k <= c + 12; k++) { if (k < 0 || k >= N || !blobs[k] || bms.has(k) || pending.has(k)) continue;
      (function (k) { pending.add(k); createImageBitmap(blobs[k]).then(function (b) { pending.delete(k); if (!want(k)) { b.close(); return; } bms.set(k, b); kick(); }, function () { pending.delete(k); }); })(k); }
    bms.forEach(function (b, k) { if (!want(k)) { b.close(); bms.delete(k); } });
    if (!bms.size && blobs[0] && !pending.has(0)) { pending.add(0); createImageBitmap(blobs[0]).then(function (b) { pending.delete(0); bms.set(0, b); kick(); }); } }
  function nearest(i) { for (var d = 0; d < N; d++) { if (bms.has(i - d)) return bms.get(i - d); if (bms.has(i + d)) return bms.get(i + d); } return null; }
  function size() { var dpr = Math.min(devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
    if (w !== cw || h !== ch) { cw = cv.width = w; ch = cv.height = h; } kick(); }
  function draw() {
    /* the walk takes the first nine tenths of the hold; the last tenth rests on the ring alone with its line */
    var f = Math.min(N - 1, Math.max(0, Math.round(Math.min(1, cur / .9) * (N - 1))));
    if (f !== idx) { idx = f; ensure(); }
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, cw, ch);
    var b = bms.get(f) || nearest(f);
    if (b) {
      /* phone: wider than the screen, so the panther is large and comes from beyond the edge; elsewhere edge to edge;
         only past 2.4:1 is the film held to the screen's height (its sides then melt into the black) */
      var w = phone ? cw * 1.75 : cw, h = w * b.height / b.width, capped = !phone && cw / ch > 2.4;
      if (capped) { h = ch * 1.04; w = h * b.width / b.height; }
      var hd = document.getElementById("header"), hb = hd ? hd.offsetHeight * (cw / (cv.clientWidth || cw)) : 0;
      var x = (cw - w) / 2, y = phone ? (ch - h) / 2 - ch * .06 : (h <= ch ? Math.min(ch - h, Math.max((ch - h) / 2, hb * .9)) : (ch - h) / 2 + hb * .3);
      ctx.drawImage(b, x, y, w, h);
      var ed = function (x0, y0, x1, y1, rx, ry, rw, rh) { var g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, "#000"); g.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = g; ctx.fillRect(rx, ry, rw, rh); };
      if (capped) { var fx = w * .08; ed(x, 0, x + fx, 0, x - 1, 0, fx + 1, ch); ed(x + w, 0, x + w - fx, 0, x + w - fx, 0, fx + 1, ch); }
      /* the film's lower edge (its reflection) settles into the black where the line sits */
      var fb = Math.min(h * .22, ch * .3); if (y + h <= ch + 1) ed(0, y + h, 0, y + h - fb, 0, y + h - fb, cw, fb + 1);
      /* where black shows above the film (phones), its top edge melts too, so nothing is cut against the black */
      if (y > hb + 2) { var ft = h * .16; ed(0, y, 0, y + ft, 0, y - 1, cw, ft + 1); }
    }
    /* the line rises once the panther has gone past the ring */
    var t = Math.min(1, Math.max(0, (cur - .6) / .2)); t = t * t * (3 - 2 * t);
    if (Math.abs(t - lastT) > .002 || (t === 1 && lastT !== 1)) { lastT = t; sec.style.setProperty("--t", t.toFixed(3)); sec.classList.toggle("lit", t > .8); }
  }
  function loop() { raf = 0; var d = target - cur; cur = Math.abs(d) < .0005 ? target : cur + d * .2; draw(); if (cur !== target) raf = requestAnimationFrame(loop); }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  function onScroll() { var r = sec.getBoundingClientRect(), span = r.height - innerHeight; target = reduce ? 1 : span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1; if (r.top < innerHeight && r.bottom > 0) kick(); }
  new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) load(); }, { rootMargin: "150% 0px" }).observe(sec);
  addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", size); size(); onScroll(); cur = target;
})();
