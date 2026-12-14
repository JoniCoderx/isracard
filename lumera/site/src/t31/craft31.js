/* test31, phones: the SOUL film as a calm frame. The glass word (a WebGL pass over every frame of the film) is left out
   on phones, where it made the page heavy to pass; the film is fetched well before it arrives, so it opens at once. */
(function () {
  if (!matchMedia("(max-width: 760px)").matches) return;
  var sec = document.getElementById("craft14"); if (!sec) return; sec.classList.add("c31");
  var g = sec.querySelector(".sg16glass"); if (g) g.remove();
  /* the glass word's scroll work (custom properties set on the section and the film on every scroll, restyling the
     whole block) serves an effect phones do not show: it is quietened here */
  var fig = sec.querySelector(".sg16reel"), mute = function () {}; sec.style.setProperty = mute; if (fig) fig.style.setProperty = mute;
  var v = sec.querySelector(".sg16reel > video"); if (!v) return;
  if (v.dataset.posterM) v.poster = v.dataset.posterM;
  var io = new IntersectionObserver(function (es) { if (!es[0].isIntersecting) return; io.disconnect();
    if (!v.dataset.ready) { v.preload = "auto"; v.src = v.dataset.srcM || v.dataset.src; v.dataset.ready = 1; } }, { rootMargin: "200% 0px" });
  io.observe(sec);
})();
