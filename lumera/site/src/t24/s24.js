/* /test24/: the builder opens ready (no build show), the SILAVU word stands still, the pieces row has its arrows */
window.__d21NoShow = 1;
(function () {
  var row = document.querySelector("#pieces24 .row");
  if (row) document.querySelectorAll("#pieces24 .arr button").forEach(function (b) {
    b.addEventListener("click", function () { var d = +b.dataset.d * (document.documentElement.dir === "rtl" ? -1 : 1); row.scrollBy({ left: d * row.clientWidth * 0.75, behavior: "smooth" }); });
  });
  /* the SILAVU word: one still frame instead of the film */
  function still() { document.querySelectorAll("#craft14 video").forEach(function (v) { v.removeAttribute("autoplay"); v.loop = false; v.play = function () { return Promise.resolve(); }; try { v.pause(); } catch (e) {} }); }
  still(); document.addEventListener("DOMContentLoaded", still);
})();
(function () {
  function frame() { document.querySelectorAll("#craft14 video").forEach(function (v) { v.preload = "auto"; var go = function () { try { v.currentTime = Math.min(2, (v.duration || 4) * 0.4); } catch (e) {} }; if (v.readyState >= 1) go(); else v.addEventListener("loadedmetadata", go, { once: true }); }); }
  if (document.readyState !== "loading") frame(); else document.addEventListener("DOMContentLoaded", frame);
  /* "book a private viewing" opens the same concierge as the header's button */
  document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("#how24 a[data-book]"); if (!a) return; var h = document.querySelector('header a.hbook, a.hbook[href="#concierge"]'); if (h && h !== a) { e.preventDefault(); h.click(); } });
})();
(function () {
  var sec = document.getElementById("pieces24"); if (!sec) return;
  sec.querySelectorAll(".card").forEach(function (c, i) { c.style.setProperty("--i", i);
    c.addEventListener("pointermove", function (e) { var r = c.getBoundingClientRect(); c.style.setProperty("--ry", (((e.clientX - r.left) / r.width - .5) * 6).toFixed(2) + "deg"); });
    c.addEventListener("pointerleave", function () { c.style.setProperty("--ry", "0deg"); }); });
  if (!window.IntersectionObserver) { sec.classList.add("seen", "on"); return; }
  new IntersectionObserver(function (es) { es.forEach(function (e) { sec.classList.toggle("on", e.isIntersecting); if (e.isIntersecting) sec.classList.add("seen"); }); }, { threshold: .15 }).observe(sec);
})();
(function () {
  var sec = document.getElementById("pieces24"); if (!sec) return; var row = sec.querySelector(".row"); if (!row) return;
  var rail = document.createElement("i"); rail.className = "rail"; rail.setAttribute("aria-hidden", "true"); row.prepend(rail); var fit = function () { rail.style.width = row.scrollWidth + "px"; }; fit(); addEventListener("resize", fit); addEventListener("load", fit);
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var P = [].map.call(sec.querySelectorAll(".card"), function (c, i) { var ph = c.querySelector(".ph");
    return { c: c, ph: ph, a: 0, v: 0, k: 0.010 + (i % 3) * 0.0025, d: 0.035, s: i % 2 ? -1 : 1 }; });
  /* a swing to start: they arrive from the rail and rock into place */
  var on = false, raf = 0, lastY = scrollY, lastT = 0;
  function kick(x) { P.forEach(function (p, i) { p.v += x * (0.8 + 0.4 * Math.sin(i * 1.7)) * p.s; }); wake(); }
  function wake() { if (on && !raf) raf = requestAnimationFrame(step); }
  function step(t) { raf = 0; var moving = false;
    P.forEach(function (p) { p.v += -p.k * p.a - p.d * p.v; p.a += p.v; if (p.a > 9) { p.a = 9; p.v *= -.4; } if (p.a < -9) { p.a = -9; p.v *= -.4; }
      if (Math.abs(p.a) > .01 || Math.abs(p.v) > .005) moving = true; p.ph.style.transform = "rotate(" + p.a.toFixed(3) + "deg)"; });
    if (moving) wake(); }
  addEventListener("scroll", function () { var dy = scrollY - lastY; lastY = scrollY; if (on) kick(Math.max(-1.2, Math.min(1.2, dy * 0.012))); }, { passive: true });
  P.forEach(function (p) { var lx = null;
    p.c.addEventListener("pointermove", function (e) { if (lx != null) { var dx = e.clientX - lx; p.v += Math.max(-.5, Math.min(.5, dx * 0.02)); wake(); } lx = e.clientX; });
    p.c.addEventListener("pointerleave", function () { lx = null; });
    p.c.addEventListener("touchstart", function () { p.v += (p.a >= 0 ? 1 : -1) * 0.9; wake(); }, { passive: true }); });
  row.addEventListener("scroll", function () { kick(0.25); }, { passive: true });
  var first = true;
  new IntersectionObserver(function (es) { on = es.some(function (e) { return e.isIntersecting; }); if (on && first) { first = false; P.forEach(function (p, i) { p.a = (i % 2 ? -1 : 1) * (5 + i % 3); }); } wake(); }, { threshold: .2 }).observe(row);
})();
