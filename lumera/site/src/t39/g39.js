/* /test39/: the single row glides slowly sideways as the section passes (desktop; phones swipe it) */
(function () {
  var sec = document.getElementById("gal38"); if (!sec || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var row = sec.querySelector(".g38row"), on = false, raf = 0, rtl = function () { return document.documentElement.dir === "rtl"; };
  function frame() { raf = 0; if (innerWidth <= 760) { row.style.transform = ""; return; }
    var r = sec.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
    var over = Math.max(0, row.scrollWidth - sec.clientWidth); p = p * p * (3 - 2 * p);
    row.style.transform = "translate3d(" + ((rtl() ? 1 : -1) * p * over).toFixed(1) + "px,0,0)"; }
  function kick() { if (on && !raf) raf = requestAnimationFrame(frame); }
  new IntersectionObserver(function (es) { on = es[0].isIntersecting; kick(); }, { rootMargin: "10% 0px" }).observe(sec);
  addEventListener("scroll", kick, { passive: true }); addEventListener("resize", kick); frame();
})();
