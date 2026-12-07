/* /test25/: the vitrine: which piece is shown, its words, the strip, the arrows, the keys, and the loupe */
(function () {
  var sec = document.getElementById("vit25"); if (!sec) return;
  var track = sec.querySelector(".track"), slides = [].slice.call(sec.querySelectorAll(".sl")), strip = [].slice.call(sec.querySelectorAll(".strip button"));
  var txt = sec.querySelector(".txt"), nm = sec.querySelector(".nm"), ln = sec.querySelector(".ln"), go = sec.querySelector(".go"), cnt = sec.querySelector(".count b");
  var he = function () { return document.documentElement.lang === "he"; }, cur = -1;
  function words(i) { var d = slides[i].dataset; nm.innerHTML = he() ? d.nmHe : d.nmEn; ln.textContent = he() ? d.lnHe : d.lnEn; go.href = d.href; cnt.textContent = String(i + 1).padStart(2, "0"); }
  function set(i) { if (i === cur) return; var first = cur < 0; cur = i;
    slides.forEach(function (s, k) { s.classList.toggle("on", k === i); });
    strip.forEach(function (b, k) { b.setAttribute("aria-current", String(k === i)); });
    if (first) { words(i); return; } txt.classList.add("swap"); setTimeout(function () { words(i); txt.classList.remove("swap"); }, 260); }
  function goTo(i) { i = (i + slides.length) % slides.length; slides[i].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" }); }
  new MutationObserver(function () { if (cur >= 0) words(cur); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.intersectionRatio > .6) set(slides.indexOf(e.target)); }); }, { root: track, threshold: [.6] });
  slides.forEach(function (s) { io.observe(s); }); set(0);
  strip.forEach(function (b, k) { b.addEventListener("click", function () { goTo(k); }); });
  sec.querySelectorAll(".arr").forEach(function (b) { b.addEventListener("click", function () { goTo(cur + (+b.dataset.d) * (he() ? -1 : 1)); }); });
  track.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") { e.preventDefault(); goTo(cur + (he() ? -1 : 1)); } if (e.key === "ArrowLeft") { e.preventDefault(); goTo(cur - (he() ? -1 : 1)); } });

  /* the loupe: 2.6 times, the photograph's own full pixels under the lens */
  var lp = sec.querySelector(".loupe"), Z = 2.6, holdT = 0, holding = false;
  function lens(pic, x, y, touch) { var r = pic.getBoundingClientRect(), s = sec.getBoundingClientRect(), img = pic.querySelector("img");
    if (x < r.left || x > r.right || y < r.top || y > r.bottom) { lp.classList.remove("on"); return; }
    var W = r.width * Z, H = r.height * Z, fx = (x - r.left) / r.width, fy = (y - r.top) / r.height, d = lp.offsetWidth / 2;
    lp.style.backgroundImage = "url(" + (img.dataset.full || img.currentSrc || img.src) + ")"; lp.style.backgroundSize = W + "px " + H + "px";
    lp.style.backgroundPosition = (d - fx * W) + "px " + (d - fy * H) + "px";
    lp.style.left = (x - s.left) + "px"; lp.style.top = (y - s.top) + "px"; lp.classList.add("on"); sec.classList.add("used"); }
  slides.forEach(function (s) { var pic = s.querySelector(".pic");
    pic.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse") lens(pic, e.clientX, e.clientY); else if (holding) lens(pic, e.clientX, e.clientY, true); });
    pic.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") lp.classList.remove("on"); });
    /* on a phone: press and hold to look; a swipe still moves to the next piece */
    pic.addEventListener("pointerdown", function (e) { if (e.pointerType === "mouse") return; var x0 = e.clientX, y0 = e.clientY;
      clearTimeout(holdT); holdT = setTimeout(function () { holding = true; lens(pic, x0, y0, true); }, 260);
      var mv = function (ev) { if (!holding && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 8) clearTimeout(holdT); };
      var up = function () { clearTimeout(holdT); holding = false; lp.classList.remove("on"); removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); };
      addEventListener("pointermove", mv); addEventListener("pointerup", up); addEventListener("pointercancel", up); });
    pic.addEventListener("touchmove", function (e) { if (holding) { e.preventDefault(); var t = e.touches[0]; lens(pic, t.clientX, t.clientY, true); } }, { passive: false });
    pic.addEventListener("contextmenu", function (e) { if (holding) e.preventDefault(); }); });
})();
(function () { var h = document.querySelector("#vit25 .hint"); if (!h || !(window.matchMedia && matchMedia("(hover: none)").matches)) return;
  h.dataset.en = "Press and hold the piece to look closer"; h.dataset.he = "לחצו לחיצה ארוכה על התכשיט כדי להתקרב"; h.textContent = document.documentElement.lang === "he" ? h.dataset.he : h.dataset.en; })();
/* the faint name behind each piece always fits its stage (a long name shrinks, never cropped) */
(function () {
  var sec = document.getElementById("vit25"); if (!sec) return;
  function fit() { sec.querySelectorAll(".sl").forEach(function (s) { var b = s.querySelector(".big"); if (!b) return; b.style.fontSize = "";
    var w = s.clientWidth * 0.94, bw = b.scrollWidth; if (bw > w) b.style.fontSize = (parseFloat(getComputedStyle(b).fontSize) * w / bw) + "px"; }); }
  fit(); addEventListener("resize", fit); if (document.fonts) document.fonts.ready.then(fit);
})();
