/* /test46/: the campaign frames move only while the gallery is on screen */
(function () { var s = document.getElementById("noir42"); if (!s) return;
  new IntersectionObserver(function (es) { s.classList.toggle("live", es[0].isIntersecting); }, { rootMargin: "10% 0px" }).observe(s); })();
