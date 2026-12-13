/* The anatomy follows the reader on wide screens: the step in the middle of the screen lights, its picture fades in. */
addEventListener("DOMContentLoaded", function () {
  var steps = [].slice.call(document.querySelectorAll("#anatomy .an21steps li")), pics = [].slice.call(document.querySelectorAll("#anatomy .an21stage picture"));
  if (!steps.length || !matchMedia("(min-width: 761px)").matches) return;
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; var i = steps.indexOf(e.target);
    steps.forEach(function (s, k) { s.classList.toggle("on", k === i); }); pics.forEach(function (p, k) { p.classList.toggle("on", k === i); }); }); }, { rootMargin: "-45% 0px -45% 0px" });
  steps.forEach(function (s) { io.observe(s); });
});
/* The gallery: its pictures load with it (lazy loading never fires inside the sideways track), and on first sight the
   track is brought to the piece it marks as current, so the centre is never empty. */
addEventListener("DOMContentLoaded", function () {
  var v = document.getElementById("vit25"); if (!v) return; var tr = v.querySelector(".track"); if (!tr) return;
  v.querySelectorAll("img[loading=lazy]").forEach(function (i) { i.loading = "eager"; });
  function centre() { var on = tr.querySelector(".sl.on") || tr.children[0]; if (!on) return;
    var r = tr.getBoundingClientRect(), q = on.getBoundingClientRect(), d = (q.left + q.width / 2) - (r.left + r.width / 2);
    if (Math.abs(d) > 4) tr.scrollBy({ left: d, behavior: "instant" }); }
  var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); centre(); setTimeout(centre, 400); } }, { rootMargin: "200px 0px" });
  io.observe(v); addEventListener("resize", function () { clearTimeout(v.__c); v.__c = setTimeout(centre, 150); });
});
