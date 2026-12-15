/* /test41/ the hero reel. The desert film is first; LUMIÈRE is asked for only once the desert is playing. As the film
   on screen ends, the other starts from its first frame and is crossfaded in over 1.2s (only the upper film fades; the
   lower one keeps playing beneath, so there is never black between them). If LUMIÈRE is not ready in time, the desert
   simply plays again. A sideways swipe on a phone moves the reel on; vertical scrolling is left alone. */
(function () {
  var hero = document.getElementById("hero"), a = document.getElementById("herovid");
  if (!hero || !a || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var phone = matchMedia("(max-width: 899px)").matches, conn = navigator.connection || {};
  if (conn.saveData || /(^|[^0-9])2g$/.test(conn.effectiveType || "")) return;
  var b = document.createElement("video"); b.className = "hv2"; b.muted = true; b.playsInline = true; b.preload = "none";
  b.setAttribute("muted", ""); b.setAttribute("playsinline", ""); b.setAttribute("aria-hidden", "true");
  a.parentNode.insertBefore(b, a.nextSibling);
  var big = !phone && screen.width * (devicePixelRatio || 1) >= 2400;
  var srcB = phone ? "v41/lumiere41-v.mp4" : big ? "v41/lumiere41-1440.mp4" : "v41/lumiere41-1080.mp4";
  var bar = document.createElement("div"); bar.className = "h41p"; bar.setAttribute("aria-hidden", "true"); bar.innerHTML = "<i><b></b></i><i><b></b></i>"; hero.appendChild(bar);
  var fills = [].slice.call(bar.querySelectorAll("b")), cur = 0, busy = false, asked = false, FADE = 1200;
  a.loop = false; a.removeAttribute("loop");
  function vid(i) { return i ? b : a; }
  function ask() { if (asked) return; asked = true; b.src = srcB; b.preload = "auto"; b.load(); }
  a.addEventListener("playing", ask);
  /* the desert used to loop by itself: if it ends with nothing to hand over to, it simply starts again */
  a.addEventListener("ended", function () { if (cur === 0 && !busy) { a.currentTime = 0; a.play().catch(function () {}); } });
  b.addEventListener("ended", function () { if (cur === 1 && !busy) go(0); });
  function go(n) {
    if (busy || n === cur) return; var to = vid(n), from = vid(cur);
    if (n === 1 && b.readyState < 3) return;  /* not ready: stay on the desert */
    busy = true; try { to.currentTime = 0; } catch (e) {} var p = to.play(); if (p && p.catch) p.catch(function () {});
    cur = n; hero.classList.toggle("h41b", n === 1);
    setTimeout(function () { from.pause(); try { from.currentTime = 0; } catch (e) {} busy = false; }, FADE + 60);
  }
  function tick() {
    var v = vid(cur), d = v.duration;
    if (d && isFinite(d)) {
      fills.forEach(function (f, i) { f.style.transform = "scaleX(" + (i === cur ? Math.min(1, v.currentTime / d) : i < cur ? 1 : 0).toFixed(4) + ")"; });
      if (!busy && !v.paused && d - v.currentTime <= FADE / 1000) go(cur ? 0 : 1);
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  /* off screen, the reel rests */
  new IntersectionObserver(function (es) { var on = es[0].isIntersecting, v = vid(cur);
    if (!on) { a.pause(); b.pause(); } else if (v.paused && v.src) v.play().catch(function () {}); }).observe(hero);
  /* phones: a clear sideways swipe moves the reel on */
  var sx = 0, sy = 0, st = 0;
  hero.addEventListener("touchstart", function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); }, { passive: true });
  hero.addEventListener("touchend", function (e) { var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.6 && Date.now() - st < 700) { ask(); go(cur ? 0 : 1); } }, { passive: true });
})();
