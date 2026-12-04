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
