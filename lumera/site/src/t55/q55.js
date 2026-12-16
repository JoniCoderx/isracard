/* /test55/ the panther film scrubbed by the scroll. 141 frames (14 a second) arrive as compressed bytes; a small window
   around the playhead is decoded off the main thread into ImageBitmaps (about 15 held, not 40: a 1920 frame is 8MB of
   bitmap), and the playhead falls between two frames: the second is laid over the first by how far between them it is,
   so the panther walks as a film, not in steps. The catch-up is per unit of time (same glide at 60 or 120 or 30 fps). */
(function () {
  var sec = document.getElementById("pan54"); if (!sec) return;
  var cv = sec.querySelector("canvas"), ctx = cv.getContext("2d", { alpha: false });
  var phone = matchMedia("(max-width: 760px)").matches, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var N = 141, dir = "pan54/" + (phone ? "1280" : "1920") + "/f", BEHIND = 4, AHEAD = 10;
  var blobs = new Array(N), bms = new Map(), pending = new Set(), idx = 0, dirn = 1, cur = 0, target = 0, raf = 0, cw = 0, ch = 0, lastT = 0, lastKey = -1, typed = false;
  var url = function (i) { return dir + ("00" + (i + 1)).slice(-3) + ".webp"; };
  function load() { if (load.on) return; load.on = 1; var order = [], seen = {};
    [16, 8, 4, 2, 1].forEach(function (s) { for (var i = 0; i < N; i += s) if (!seen[i]) { seen[i] = 1; order.push(i); } });
    var next = 0, run = function () { if (next >= order.length) return; var i = order[next++];
      fetch(url(i)).then(function (r) { return r.ok ? r.blob() : null; }).then(function (b) { if (b) { blobs[i] = b; ensure(); } }).catch(function () {}).then(run); };
    for (var k = 0; k < 6; k++) run(); }
  function keep(k) { var d = (k - idx) * dirn; return d >= -BEHIND && d <= AHEAD; }
  function ensure() {
    for (var d = 0; d <= AHEAD; d++) [idx + d * dirn, idx - d * dirn].forEach(function (k) { if (k < 0 || k >= N || !keep(k) || !blobs[k] || bms.has(k) || pending.has(k)) return;
      pending.add(k); createImageBitmap(blobs[k]).then(function (b) { pending.delete(k); if (!keep(k)) { b.close(); return; } bms.set(k, b); kick(); }, function () { pending.delete(k); }); });
    bms.forEach(function (b, k) { if (!keep(k) && Math.abs(k - idx) > 2) { b.close(); bms.delete(k); } }); }
  function nearest(i) { for (var d = 0; d < N; d++) { if (bms.has(i - d)) return bms.get(i - d); if (bms.has(i + d)) return bms.get(i + d); } return null; }
  function size() { var dpr = Math.min(devicePixelRatio || 1, phone ? 2 : 1.5), w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
    if (w !== cw || h !== ch) { cw = cv.width = w; ch = cv.height = h; lastKey = -1; } kick(); }
  var ed = function (x0, y0, x1, y1, rx, ry, rw, rh) { var g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, "#000"); g.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = g; ctx.fillRect(rx, ry, rw, rh); };
  function place(b) {
    var w = phone ? cw * 1.5 : cw, h = w * b.height / b.width, capped = !phone && cw / ch > 2.4;
    if (capped) { h = ch * 1.04; w = h * b.width / b.height; }
    var hd = document.getElementById("header"), hb = hd ? hd.offsetHeight * (cw / (cv.clientWidth || cw)) : 0;
    /* the ring sits a little above the middle, leaving the lower part of the screen to the words */
    var x = (cw - w) / 2, y = phone ? (ch - h) / 2 - ch * .1 : (h <= ch ? Math.min(ch - h, Math.max((ch - h) / 2 - ch * .05, hb * .6)) : (ch - h) / 2 - ch * .04);
    return { x: x, y: y, w: w, h: h, capped: capped, hb: hb };
  }
  function draw() {
    var walk = Math.min(1, cur / .82), fp = walk * (N - 1), a0 = Math.floor(fp), a1 = Math.min(N - 1, a0 + 1), fr = fp - a0;
    var want = Math.round(fp); if (want !== idx) { dirn = want > idx ? 1 : -1; idx = want; ensure(); }
    var b0 = bms.get(a0), b1 = bms.get(a1), key = b0 && b1 ? a0 + fr : -2 - want;
    if (key !== lastKey || lastKey === -1) {
      var b = b0 || nearest(want); 
      if (b) { lastKey = key; ctx.fillStyle = "#000"; ctx.fillRect(0, 0, cw, ch);
        var g = place(b); ctx.drawImage(b, g.x, g.y, g.w, g.h);
        if (b0 && b1 && a1 !== a0 && fr > .02) { ctx.globalAlpha = fr; ctx.drawImage(b1, g.x, g.y, g.w, g.h); ctx.globalAlpha = 1; }
        if (g.capped) { var fx = g.w * .08; ed(g.x, 0, g.x + fx, 0, g.x - 1, 0, fx + 1, ch); ed(g.x + g.w, 0, g.x + g.w - fx, 0, g.x + g.w - fx, 0, fx + 1, ch); }
        var fb = Math.min(g.h * .26, ch * .32); if (g.y + g.h <= ch + 1) ed(0, g.y + g.h, 0, g.y + g.h - fb, 0, g.y + g.h - fb, cw, fb + 1);
        if (g.y > g.hb + 2) { var ft = g.h * (phone ? .3 : .16); ed(0, g.y, 0, g.y + ft, 0, g.y - 1, cw, ft + 1); } }
    }
    /* the words: the line rises once the panther has passed the ring, then THE SIGNATURE is typed beneath it */
    var t = Math.min(1, Math.max(0, (cur - .58) / .16)); t = t * t * (3 - 2 * t);
    sec.style.setProperty("--t", t.toFixed(3)); sec.classList.toggle("lit", t > .8);
    if (t > .7 && !typed) { typed = true; type(); }
  }
  /* typing: one letter at a time, a fine caret that stays a moment and goes */
  function type() {
    var el = sec.querySelector(".q55sig"); if (!el) return; var txt = el.getAttribute("data-text") || el.textContent, out = el.querySelector(".q55w"), i = 0;
    if (reduce) { out.textContent = txt; el.classList.add("done"); return; }
    out.textContent = ""; el.classList.add("on");
    (function step() { if (i <= txt.length) { out.textContent = txt.slice(0, i++); setTimeout(step, i === 1 ? 260 : 85 + Math.random() * 45); } else setTimeout(function () { el.classList.add("done"); }, 1400); })();
  }
  function loop(now) { raf = 0; var dt = lastT ? Math.min(100, now - lastT) : 16.7; lastT = now;
    var k = 1 - Math.pow(phone ? .9 : .86, dt / 16.667), d = target - cur; cur = Math.abs(d) < .0004 ? target : cur + d * k; draw();
    if (cur !== target) raf = requestAnimationFrame(loop); else lastT = 0; }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  function onScroll() { /* the section starts under the gallery's lower part (no black gap to cross): the walk begins once the gallery has gone */
    var r = sec.getBoundingClientRect(), off = Math.max(0, -parseFloat(getComputedStyle(sec).marginTop) || 0), span = r.height - innerHeight - off;
    target = reduce ? 1 : span > 0 ? Math.min(1, Math.max(0, (-r.top - off) / span)) : 1; if (r.top < innerHeight && r.bottom > 0) kick(); }
  new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) load(); }, { rootMargin: "160% 0px" }).observe(sec);
  addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", size); size(); onScroll(); cur = target;
})();
