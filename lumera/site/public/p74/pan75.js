/* the panther, for the home page of test75. One sharp frame at a time, never two laid over each other; a phone gets its own cut of the 1080 film, at its own
   density; a light set of every sixth frame is always at hand, so a quick finger never meets a hole. When he has arrived, the last frame gives way to the same
   photograph, larger: the camera comes a little closer and back, and he blinks (his own blink, only the eyes are drawn anew). No film runs */
(function () {
  var sec = document.getElementById("pan54"); if (!sec) return;
  var cv = sec.querySelector("canvas"), ctx = cv.getContext("2d", { alpha: false }), hd = document.getElementById("header");
  var phone = matchMedia("(max-width: 760px)").matches, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, hq = sec.querySelector(".q59"), hqOn = 0;
  var N = 141, BEHIND = 3, AHEAD = phone ? 7 : 9, cap = phone ? 3 : 2, CX = phone ? 304 / 1920 : 0, CW = phone ? 1312 / 1920 : 1;
  var blobs = new Array(N), bms = new Map(), low = new Map(), pending = new Set(), idx = 0, dirn = 1, cur = 0, target = 0, raf = 0, cw = 0, ch = 0, last = 0, key = "", pan = 0, seen = false, slow = 0;
  var kickCam = false, end = null, eyes = null, arrived = 0, nextBlink = 0, lastRest = 0;
  var url = function (i) { return phone ? "p74/pan/m/f" + ("00" + i).slice(-3) + ".webp" : "pan59/1920/f" + ("00" + (i + 1)).slice(-3) + ".webp"; };
  function get(u) { return fetch(u).then(function (r) { if (!r.ok) throw 0; return r.blob(); }); }
  function load() { if (load.on) return; load.on = 1; var order = [], had = {};
    [16, 8, 4, 2, 1].forEach(function (s) { for (var i = 0; i < N; i += s) if (!had[i]) { had[i] = 1; order.push(i); } }); if (reduce) order = [N - 1];
    var next = 0, run = function () { if (next >= order.length) return; var i = order[next++];
      get(url(i)).then(function (b) { blobs[i] = b; if (i % 6 === 0) createImageBitmap(b, { resizeWidth: phone ? 656 : 800, resizeQuality: "medium" }).then(function (m) { low.set(i, m); kick(); }, function () {}); ensure(); }).catch(function () {}).then(run); };
    for (var k = 0; k < 6; k++) run();
    var t = phone ? "m" : "d"; get("p74/pan/end-" + t + ".webp").then(createImageBitmap).then(function (b) { end = b; kick(); }, function () {});
    if (!reduce) get("p74/pan/blink-" + t + ".webp").then(createImageBitmap).then(function (b) { eyes = b; }, function () {}); }
  function keep(k) { var d = (k - idx) * dirn; return d >= -BEHIND && d <= AHEAD; }
  function ensure() {
    for (var d = 0; d <= AHEAD; d++) [idx + d * dirn, idx - d * dirn].forEach(function (k) { if (k < 0 || k >= N || !keep(k) || !blobs[k] || bms.has(k) || pending.has(k) || pending.size > 5) return;
      pending.add(k); createImageBitmap(blobs[k]).then(function (b) { pending.delete(k); if (!keep(k)) b.close(); else { bms.set(k, b); if (Math.abs(k - idx) < 3) kick(); } ensure(); }, function () { pending.delete(k); }); });
    bms.forEach(function (b, k) { if (!keep(k)) { b.close(); bms.delete(k); } }); }
  function best(i) { var d, a; for (d = 0; d < 7; d++) if (a = bms.get(i - d * dirn) || bms.get(i + d * dirn)) return a; for (d = 0; d < N; d++) if (a = low.get(i - d) || low.get(i + d) || bms.get(i - d) || bms.get(i + d)) return a; return null; }
  function size() { var dpr = Math.min(devicePixelRatio || 1, cap), w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr); if (w !== cw || h !== ch) { cw = cv.width = w; ch = cv.height = h; key = ""; } ctx.imageSmoothingQuality = "high"; kick(); }
  function ed(x0, y0, x1, y1, rx, ry, rw, rh) { var g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, "#000"); g.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = g; ctx.fillRect(rx, ry, rw, rh); }
  function place() { var k = cw / (cv.clientWidth || cw), hb = hd ? hd.offsetHeight * k : 0, w = phone ? cw * 1.5 : cw, h = w * .5625, capped = !phone && cw / ch > 1.9; if (capped) { h = ch - hb; w = h / .5625; }
    var x = (cw - w) / 2 - cw * .19 * pan, y = phone ? (ch - h) / 2 - ch * .1 : h <= ch ? Math.min(ch - h, Math.max((ch - h) / 2 - ch * .05, hb * .6)) : (ch - h) / 2 - ch * .04; if (capped) y = ch - h;
    var c = window.__cam75; if (c && c.t > 0) {   /* the camera goes in to his eyes, and brings them where hers will be */
      var e = c.t, z = 1 + (c.d * k / (w * .0922) - 1) * e, px = x + w * .5018, py = y + h * .2148; px += (c.x * k - px) * e; py += (c.y * k - py) * e; w *= z; h *= z; x = px - w * .5018; y = py - h * .2148; }
    var g = { x: x, y: y, w: w, h: h, capped: capped, hb: hb }; if (window.__v68) window.__v68(g, cw, cv); return g; }
  var ease = function (t) { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
  function draw(now) {
    var cam = window.__cam75; if (cam && cam.off) return false; var tt = ease((cur - .58) / .16), walk = Math.min(1, cur / .82), f = Math.round(walk * (N - 1)); pan = phone || innerWidth < 900 ? 0 : tt;
    if (f !== idx) { dirn = f > idx ? 1 : -1; idx = f; ensure(); }
    var there = f === N - 1 && end; if (there && !arrived) { arrived = now; nextBlink = now + 1500; } else if (!there && arrived) { arrived = 0; }
    var b = best(f), id = f + "/" + pan.toFixed(4) + "/" + (b ? b.width : 0) + (bms.has(f) ? "" : "~");
    if (b && (there || id !== key)) { key = there ? "" : id; var g = place(), r = ctx;
      r.fillStyle = "#000"; r.fillRect(0, 0, cw, ch);
      var a = there ? ease((now - arrived) / 420) : 0, z = there && !reduce ? 1 + .022 * (1 - (cam ? cam.t : 0)) * (.5 - .5 * Math.cos((now - arrived) / 1000 * 2 * Math.PI / 13)) : 1, X = g.x + g.w * .5 * (1 - z), Y = g.y + g.h * .62 * (1 - z), Z = g.w * z, H = g.h * z;
      if (a < 1) r.drawImage(b, X + Z * CX, Y, Z * CW, H);
      if (a > 0) { r.globalAlpha = a; r.drawImage(end, X + Z * CX, Y, Z * CW, H); r.globalAlpha = 1;
        if (cam && cam.t > .12) nextBlink = Math.max(nextBlink, now + 900);
        if (eyes && now >= nextBlink) { var n = Math.floor((now - nextBlink) / 41.7); if (n > 17) nextBlink = now + 4800 + Math.random() * 3600; else { var ew = eyes.width / 3, eh = eyes.height / 6; r.drawImage(eyes, n % 3 * ew, Math.floor(n / 3) * eh, ew, eh, X + Z * 780 / 1920, Y + H * 160 / 1080, Z * 370 / 1920, H * 150 / 1080); } } }
      if (pan > 0) { var ex = g.x + g.w, fw = cw * .16; r.fillStyle = "#000"; r.fillRect(ex - 1, 0, cw - ex + 2, ch); ed(ex, 0, ex - fw, 0, ex - fw, 0, fw + 1, ch); }
      if (!g.capped && g.x > 1 && !phone) { var lw = g.w * .07; r.fillStyle = "#000"; r.fillRect(0, 0, g.x + 1, ch); ed(g.x, 0, g.x + lw, 0, g.x - 1, 0, lw + 1, ch); }
      if (g.capped) { var fx = g.w * .08; ed(g.x, 0, g.x + fx, 0, g.x - 1, 0, fx + 1, ch); ed(g.x + g.w, 0, g.x + g.w - fx, 0, g.x + g.w - fx, 0, fx + 1, ch); }
      var fb = Math.min(g.h * .26, ch * .32), by = g.y + g.h; if (by <= ch + 1) { r.fillStyle = "#000"; r.fillRect(0, by - 1, cw, ch - by + 2); ed(0, by, 0, by - fb, 0, by - fb, cw, fb + 1); }
      if (g.y > g.hb + 2) { var ft = g.h * (phone ? .07 : .05); r.fillStyle = "#000"; r.fillRect(0, 0, cw, g.y); ed(0, g.y, 0, g.y + ft, 0, g.y - 1, cw, ft + 1); } }
    var t = tt.toFixed(3); if (t !== draw.t) { draw.t = t; sec.style.setProperty("--t", t); sec.classList.toggle("lit", tt > .8); if (hq) { if (tt > .95 && !hqOn) { hqOn = 1; hq.classList.add("q59in"); } else if (tt < .5 && hqOn) { hqOn = 0; hq.classList.remove("q59in"); } } }
    return there; }
  function loop(now) { raf = 0; var dt = last ? Math.min(100, now - last) : 16.7, rest = cur === target; last = now;
    if (rest && arrived && now - arrived > 500 && now - lastRest < 30) return kick();   /* at rest thirty a second are plenty */
    lastRest = now; if (!rest && !phone) { slow = slow * .9 + (dt > 26 ? .1 : 0); if (slow > .6 && cap > 1.5) { cap = 1.5; size(); } }
    var d = target - cur; cur = Math.abs(d) < .0004 ? target : cur + d * (1 - Math.pow(phone ? .88 : .86, dt / 16.667));
    var there = draw(now); if (cur !== target || (there && seen && !reduce && !document.hidden)) kick(); else last = 0; }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  /* while the camera goes to his eyes he is drawn with the scroll itself, in the same frame as the line that crosses him */
  window.__pan75 = function () { if (target === 1 && cur > .9) cur = 1; var n = performance.now(); lastRest = n; draw(n); kick(); };
  function scroll() { var r = sec.getBoundingClientRect(); if (r.top > innerHeight * 1.5 || r.bottom < -innerHeight * .5) return; var m = Math.max(0, -parseFloat(getComputedStyle(sec).marginTop) || 0), span = r.height - innerHeight - m - Math.max(0, r.height - cv.clientHeight * (phone ? 3.01 : 2.48)); kickCam = !!window.__cam75;
    target = reduce ? 1 : span > 0 ? Math.min(1, Math.max(0, (-r.top - m) / span)) : 1; if (phone && !reduce) target = target < .0324 ? target / .0324 * .164 : .164 + (target - .0324) * .836 / .9676; if (r.top < innerHeight && r.bottom > 0) kick(); }
  new IntersectionObserver(function (e, o) { if (e[e.length - 1].isIntersecting) { o.disconnect(); load(); } }, { rootMargin: phone ? "200% 0px" : "130% 0px" }).observe(sec);
  new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; if (seen) kick(); }).observe(sec);
  /* far away it holds nothing decoded */
  new IntersectionObserver(function (e) { if (e[e.length - 1].isIntersecting) return ensure(); bms.forEach(function (b) { b.close(); }); bms.clear(); }, { rootMargin: "150% 0px" }).observe(sec);
  addEventListener("scroll", scroll, { passive: true }); addEventListener("resize", function () { size(); scroll(); }); document.addEventListener("visibilitychange", kick); size(); scroll(); cur = target;
})();
