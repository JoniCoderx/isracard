/* /test57/ the floating booking button steps aside while the collection's categories or the panther are on screen
   (the panther has its own booking link; the categories sat under the button) */
(function () {
  var on = {}, els = [document.querySelector("#collection .c16nav"), document.getElementById("pan54")].filter(Boolean); if (!els.length) return;
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { on[e.target === els[0] ? 0 : 1] = e.isIntersecting; });
    document.body.classList.toggle("f57off", !!(on[0] || on[1])); }, { rootMargin: "0px 0px 0px 0px" });
  els.forEach(function (e) { io.observe(e); });
})();
/* the builder's still leaves at the very frame the piece is drawn (not on the next poll) */
addEventListener("d21frame", function () { var im = document.querySelector("#build .p48"); if (im) { im.classList.add("gone"); setTimeout(function () { if (im.parentNode) im.remove(); }, 400); } });
