/* /test26/: the 360° player: frames fetched once the reader is near, decoded off the main thread, a slow turn of its own
   until a hand takes it, then the hand's speed carried on and eased away */
(function () {
  var sec = document.getElementById("round26"); if (!sec) return;
  var stage = sec.querySelector(".stage"), cv = sec.querySelector("canvas"), still = sec.querySelector(".stage > img"), bar = sec.querySelector(".bar i"), deg = sec.querySelector(".deg");
  var N = +stage.dataset.n, pat = stage.dataset.src, g = cv.getContext("2d"), F = new Array(N), got = 0, pos = 0, vel = 0, auto = true, drag = null, on = false, raf = 0;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function size() { var r = stage.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); draw(); }
  function draw() { var i = ((Math.round(pos) % N) + N) % N, f = F[i]; if (!f) { for (var k = 1; k < N && !f; k++) f = F[(i + k) % N] || F[(i - k + N) % N]; } if (!f) return;
    var s = Math.max(cv.width / f.width, cv.height / f.height), w = f.width * s, h = f.height * s; g.clearRect(0, 0, cv.width, cv.height); g.drawImage(f, (cv.width - w) / 2, (cv.height - h) / 2, w, h);
    deg.textContent = Math.round((((pos % N) + N) % N) / N * 360) + "°"; }
  function load() { for (var i = 0; i < N; i++) (function (i) { var u = pat.replace("{i}", String(i).padStart(2, "0"));
      fetch(u).then(function (r) { return r.blob(); }).then(function (b) { return createImageBitmap(b); }).then(function (bm) { F[i] = bm; got++; bar.style.width = (got / N * 100) + "%";
        if (got === N) { sec.classList.add("ready"); still.style.visibility = "hidden"; } if (i === 0 || got === N) draw(); }).catch(function () {}); })(i); }
  function step() { raf = 0; if (!on) return;
    if (drag == null) { if (auto && got === N && !reduce) pos += 0.06; else { pos += vel; vel *= 0.94; if (Math.abs(vel) < 0.01) vel = 0; } }
    draw(); if (auto || vel || drag != null) raf = requestAnimationFrame(step); }
  function wake() { if (on && !raf) raf = requestAnimationFrame(step); }
  stage.addEventListener("pointerdown", function (e) { if (got < N) return; drag = { x: e.clientX, p: pos, t: performance.now(), lx: e.clientX }; auto = false; vel = 0; stage.setPointerCapture(e.pointerId); wake(); });
  stage.addEventListener("pointermove", function (e) { if (!drag) return; var k = N / stage.clientWidth * 1.2 * (document.documentElement.dir === "rtl" ? -1 : 1); pos = drag.p - (e.clientX - drag.x) * k; var now = performance.now(); vel = -(e.clientX - drag.lx) * k * 16 / Math.max(8, now - drag.t); drag.lx = e.clientX; drag.t = now; draw(); });
  ["pointerup", "pointercancel"].forEach(function (t) { stage.addEventListener(t, function () { drag = null; wake(); }); });
  stage.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); auto = false; pos += e.key === "ArrowRight" ? 1 : -1; draw(); } });
  addEventListener("resize", size);
  var started = false;
  new IntersectionObserver(function (es) { on = es.some(function (e) { return e.isIntersecting; }); if (on && !started) { started = true; size(); load(); } wake(); }, { rootMargin: "400px 0px" }).observe(stage);
})();
