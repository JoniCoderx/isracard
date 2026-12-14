/* "The Private Reveal" (test31). The house's own render of the SOUL necklace, 96 frames with clear backgrounds, drawn on
   black. The scroll sets a target; the drawing eases toward it and blends neighbouring frames, so the turn never steps.
   Frames arrive as compressed bytes (about 6 MB in all) and only a window around the current one is decoded, off the
   main thread, into ImageBitmaps; the rest are released. The light: a narrow band that brightens only the metal and
   stones it crosses, and a pool of darkness that follows it. Nothing is added that is not in the piece. */
(function () {
  var sec = document.getElementById("reveal"); if (!sec) return;
  var cv = document.getElementById("rv31c"), line = sec.querySelector(".rv31line"), ctx = cv.getContext("2d", { alpha: false });
  if (!ctx) return;
  var N = 96, phone = matchMedia("(max-width: 760px)").matches, dir = "soul3d/" + (phone ? "600" : "864") + "/f";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var blobs = new Array(N), bms = new Map(), pending = new Set(), off = document.createElement("canvas"), octx = off.getContext("2d");
  var cw = 0, ch = 0, target = 0, cur = 0, raf = 0, idx = 0, loading = false;
  var sm = function (a, b, x) { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  function url(i) { return dir + ("00" + i).slice(-3) + ".webp"; }
  /* the frames: every 16th first, then finer, six at a time, so a fast scroll always has a near frame */
  function load() {
    if (loading) return; loading = true; var order = [], seen = {};
    [16, 8, 4, 2, 1].forEach(function (s) { for (var i = 0; i < N; i += s) if (!seen[i]) { seen[i] = 1; order.push(i); } });
    var next = 0, run = function () { if (next >= order.length) return; var i = order[next++];
      fetch(url(i)).then(function (r) { return r.ok ? r.blob() : null; }).then(function (b) { if (b) { blobs[i] = b; ensure(); } }).catch(function () {}).then(run); };
    for (var k = 0; k < 6; k++) run();
  }
  function ensure() {
    for (var k = idx - 6; k <= idx + 10; k++) { if (k < 0 || k >= N || !blobs[k] || bms.has(k) || pending.has(k)) continue;
      (function (k) { pending.add(k); createImageBitmap(blobs[k]).then(function (b) { pending.delete(k); if (Math.abs(k - idx) > 16) { b.close(); return; } bms.set(k, b); kick(); }, function () { pending.delete(k); }); })(k); }
    bms.forEach(function (b, k) { if (Math.abs(k - idx) > 16) { b.close(); bms.delete(k); } });
    if (!bms.size) for (var j = 0; j < N; j += 16) if (blobs[j] && !pending.has(j)) { (function (j) { pending.add(j); createImageBitmap(blobs[j]).then(function (b) { pending.delete(j); bms.set(j, b); kick(); }); })(j); break; }
  }
  function nearest(i) { for (var d = 0; d < N; d++) { if (bms.has(i - d)) return bms.get(i - d); if (bms.has(i + d)) return bms.get(i + d); } return null; }
  function size() { var dpr = Math.min(devicePixelRatio || 1, phone ? 2 : 1.75); cw = Math.round(cv.clientWidth * dpr); ch = Math.round(cv.clientHeight * dpr);
    if (cv.width !== cw || cv.height !== ch) { cv.width = off.width = cw; cv.height = off.height = ch; } draw(); }
  function draw() {
    var p = cur, e = phone ? 1 : sm(0, .03, p), t = phone ? sm(0, .8, p) : sm(.04, .88, p), f = Math.min(N - 1, Math.max(0, (p - .04) / .86 * (N - 1)));
    var i0 = Math.round(f); if (i0 !== idx) { idx = i0; ensure(); }
    ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1; ctx.fillStyle = "#000"; ctx.fillRect(0, 0, cw, ch);
    var b0 = bms.get(i0) || nearest(i0);
    if (b0) {
      /* the piece: centred below the header, easing a little up and back as the line arrives, so the two never touch */
      var lo0 = phone ? sm(.66, .8, p) : sm(.74, .86, p), hd = (document.getElementById("header") || {}).offsetHeight || 0; hd *= cw / (cv.clientWidth || cw);
      var k = cw / (cv.clientWidth || cw), s = (phone ? Math.min(cw * 1.3, ch * .62) : Math.min(ch * .8, cw * .7, 720 * k)) * (1 - .16 * lo0), x = (cw - s) / 2, y = hd + (ch - hd - s) / 2 - ch * (phone ? .09 : .02) - ch * (phone ? .04 : .07) * lo0;
      /* a touch more contrast and light in the metal, so it reads crisp rather than grey on a phone */
      if ("filter" in ctx) ctx.filter = "contrast(1.12) brightness(1.12)"; ctx.drawImage(b0, x, y, s, s); if ("filter" in ctx) ctx.filter = "none";
      /* the frame's own square never shows: its edges dissolve into the black */
      var fe = s * .16, ed = function (x0, y0, x1, y1, rx, ry, rw, rh) { var lg = ctx.createLinearGradient(x0, y0, x1, y1); lg.addColorStop(0, "#000"); lg.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = lg; ctx.fillRect(rx, ry, rw, rh); };
      ed(x, 0, x + fe, 0, x - 1, y - 1, fe + 1, s + 2); ed(x + s, 0, x + s - fe, 0, x + s - fe, y - 1, fe + 1, s + 2);
      ed(0, y, 0, y + fe, x - 1, y - 1, s + 2, fe + 1); ed(0, y + s, 0, y + s - fe, x - 1, y + s - fe, s + 2, fe + 1);
      /* the light: where the band crosses the piece, the piece itself is brighter */
      var lx = cw * (.22 + .56 * t), ly = ch * (.22 + .5 * t), R = Math.max(cw, ch) * .42;
      octx.globalCompositeOperation = "source-over"; octx.clearRect(0, 0, cw, ch); octx.drawImage(b0, x, y, s, s);
      octx.globalCompositeOperation = "destination-in"; var g = octx.createLinearGradient(lx - R, ly - R * .6, lx + R, ly + R * .6);
      g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(.44, "rgba(255,255,255,0)"); g.addColorStop(.5, "rgba(255,255,255,1)"); g.addColorStop(.56, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(255,255,255,0)");
      octx.fillStyle = g; octx.fillRect(0, 0, cw, ch);
      ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = .5 * e * (1 - sm(.92, 1, p)); ctx.drawImage(off, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
      /* and away from it, the studio stays dark */
      /* outside the light the studio is truly black at first; the pool widens as the light travels, and at the end
         the whole piece stands lit */
      var open = phone ? .45 + .55 * sm(0, .45, p) : sm(.06, .7, p), dk = 1 - .62 * open - .3 * sm(phone ? .55 : .72, phone ? .85 : .95, p), pr = Math.max(Math.min(cw, ch) * .5, s * .55) * (.55 + 1.1 * open);
      var rg = ctx.createRadialGradient(lx, ly, 0, lx, ly, pr);
      rg.addColorStop(0, "rgba(0,0,0,0)"); rg.addColorStop(.45, "rgba(0,0,0," + (dk * .25).toFixed(3) + ")"); rg.addColorStop(1, "rgba(0,0,0," + dk.toFixed(3) + ")");
      ctx.fillStyle = rg; ctx.fillRect(0, 0, cw, ch);
    }
    if (e < 1) { ctx.fillStyle = "rgba(0,0,0," + (1 - e) + ")"; ctx.fillRect(0, 0, cw, ch); }
    cv.style.transform = "scale(" + (1.07 - .07 * e) + ") rotateX(" + ((1 - e) * 7).toFixed(2) + "deg) rotateY(" + ((t - .5) * -3).toFixed(2) + "deg)";
    var lo = phone ? sm(.66, .8, p) : sm(.74, .86, p); line.style.opacity = lo; line.style.transform = "translateY(" + ((1 - lo) * 14).toFixed(1) + "px)";
  }
  function loop() { raf = 0; var d = target - cur; cur = Math.abs(d) < .0004 ? target : cur + d * .14; draw(); if (cur !== target) raf = requestAnimationFrame(loop); }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  function onScroll() { var r = sec.getBoundingClientRect(), span = r.height - innerHeight; target = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1; if (r.top < innerHeight && r.bottom > 0) kick(); }
  new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) load(); }, { rootMargin: "300% 0px" }).observe(sec);
  /* the booking bar steps aside while the piece is on screen */
  new IntersectionObserver(function (es) { es.forEach(function (x) { document.body.toggleAttribute("data-r31", x.isIntersecting); }); }, { threshold: .25 }).observe(sec);
  addEventListener("resize", size);
  if (reduce) { target = cur = .8; } else { addEventListener("scroll", onScroll, { passive: true }); onScroll(); cur = target; }
  size();
})();
