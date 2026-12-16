/* /test53/ the panther film: fetched only near the screen, plays while seen, rests when not */
(function () {
  var box = document.querySelector("#pan53 .p53v"); if (!box) return;
  var v = box.querySelector("video"), ph = innerWidth <= 760, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) { v.remove(); return; }
  v.addEventListener("playing", function () { box.classList.add("on"); });
  new IntersectionObserver(function (es) { var e = es[0];
    if (e.isIntersecting) { if (!v.src) { v.src = ph ? "pan53/panther-1280.mp4" : "pan53/panther-1920.mp4"; } var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    else if (!v.paused) v.pause(); }, { rootMargin: "60% 0px 60% 0px" }).observe(box);
})();
