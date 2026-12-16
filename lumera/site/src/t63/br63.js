/* /test63/ the painted enquiry button (see br63.css) */
(function () {
  var b = document.getElementById("csend"); if (!b) return;
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var wrap = document.createElement("span"); wrap.className = "br63"; b.parentNode.insertBefore(wrap, b);
  var cv = document.createElement("canvas"); cv.setAttribute("aria-hidden", "true"); wrap.appendChild(cv); wrap.appendChild(b);
  var g = cv.getContext("2d"), tmp = document.createElement("canvas"), tg = tmp.getContext("2d");
  var W = 0, H = 0, dpr = 1, last = null, vel = [0, 0], raf = 0, wipe = null, painted = 0, flood = 0;
  function size() { var r = wrap.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = Math.max(1, Math.round(W * dpr)); cv.height = Math.max(1, Math.round(H * dpr)); g.setTransform(dpr, 0, 0, dpr, 0, 0); }
  size(); if (window.ResizeObserver) new ResizeObserver(size).observe(wrap);
  function pt(e) { var r = wrap.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  /* one dab of paint: a soft core and a long feathered edge, warm ivory with a faint champagne sheen toward one side */
  function dab(x, y, rad) {
    var gr = g.createRadialGradient(x - rad * .25, y - rad * .3, 0, x, y, rad);
    gr.addColorStop(0, "rgba(250,246,236,1)"); gr.addColorStop(.42, "rgba(244,236,220,.96)"); gr.addColorStop(.72, "rgba(236,222,194,.55)"); gr.addColorStop(1, "rgba(236,222,194,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill();
  }
  function stroke(a, c) { var dx = c[0] - a[0], dy = c[1] - a[1], d = Math.sqrt(dx * dx + dy * dy), n = Math.max(1, Math.ceil(d / 3)), sp = Math.min(1, d / 46), rad = 32 - sp * 10;
    for (var i = 0; i <= n; i++) dab(a[0] + dx * i / n, a[1] + dy * i / n, rad);
    painted += d * rad * 1.6; if (painted > W * H * 1.6 && !flood) { flood = performance.now(); tick(); } }
  wrap.addEventListener("pointerenter", function (e) { if (e.pointerType !== "mouse") return; wipe = null; flood = 0; painted = 0; cv.style.setProperty("--b63", "2.4px"); g.globalCompositeOperation = "source-over"; last = pt(e); dab(last[0], last[1], 26); });
  wrap.addEventListener("pointermove", function (e) { if (e.pointerType !== "mouse" || wipe) return; var p = pt(e); if (last) { vel = [p[0] - last[0], p[1] - last[1]]; stroke(last, p); } last = p; });
  wrap.addEventListener("pointerleave", function (e) { if (e.pointerType !== "mouse") return; var L = Math.sqrt(vel[0] * vel[0] + vel[1] * vel[1]) || 1; wipe = { dir: [vel[0] / L, vel[1] / L], t0: performance.now() }; last = null; tick(); });
  function tick() { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
  function frame(now) {
    var more = false;
    if (flood && !wipe) { var k0 = Math.min(1, (now - flood) / 520); g.globalCompositeOperation = "source-over"; g.globalAlpha = .12; g.fillStyle = "rgb(246,239,226)"; g.fillRect(0, 0, W, H); g.globalAlpha = 1; if (k0 < 1) more = true; }
    if (wipe) {
      /* the wet paint is pulled out after the cursor, thinning, and the canvas softens (more blur) as it goes */
      /* per frame, not per run: a small drift and a gentle fade each frame, scaled by the frame's real length */
      var k = Math.min(1, (now - wipe.t0) / 720), dt = Math.min(50, now - (wipe.lt || now - 16.7)) / 16.667; wipe.lt = now;
      var sp = (1.2 + 6 * k * k) * dt, fade = Math.pow(.955 - .03 * k, dt);
      if (tmp.width !== cv.width || tmp.height !== cv.height) { tmp.width = cv.width; tmp.height = cv.height; }
      tg.setTransform(1, 0, 0, 1, 0, 0); tg.clearRect(0, 0, tmp.width, tmp.height); tg.drawImage(cv, 0, 0);
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
      g.globalAlpha = fade; g.drawImage(tmp, wipe.dir[0] * sp * dpr, wipe.dir[1] * sp * dpr);
      g.globalAlpha = fade * .18; g.drawImage(tmp, wipe.dir[0] * sp * .4 * dpr, wipe.dir[1] * sp * .4 * dpr);
      g.restore(); g.globalAlpha = 1; cv.style.setProperty("--b63", (2.4 + k * 9).toFixed(1) + "px");
      if (k < 1) more = true; else { g.clearRect(0, 0, W, H); wipe = null; cv.style.setProperty("--b63", "2.4px"); }
    }
    if (more) raf = requestAnimationFrame(frame);
  }
})();
