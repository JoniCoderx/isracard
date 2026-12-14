/* /test38/: the collection's two rows drift with the scroll while the section is on screen (transform only) */
(function () {
  var sec = document.getElementById("gal38"); if (!sec || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var rows = [].slice.call(sec.querySelectorAll(".g38row")), on = false, raf = 0;
  function frame() { raf = 0; var r = sec.getBoundingClientRect(), p = (innerHeight - r.top) / (innerHeight + r.height); p = Math.min(1, Math.max(0, p));
    var span = Math.min(innerWidth * .28, 360);
    rows.forEach(function (el) { var d = +el.getAttribute("data-dir"); el.style.transform = "translate3d(" + ((d < 0 ? -p : p - 1) * span).toFixed(1) + "px,0,0)"; }); }
  function kick() { if (on && !raf) raf = requestAnimationFrame(frame); }
  new IntersectionObserver(function (es) { on = es[0].isIntersecting; kick(); }, { rootMargin: "10% 0px" }).observe(sec);
  addEventListener("scroll", kick, { passive: true }); addEventListener("resize", kick); frame();
})();
