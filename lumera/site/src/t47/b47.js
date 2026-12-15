/* /test47/ */
(function () {
  /* the builder (desktop, layout C): all three choices are open at once, so none of them may stay inert */
  var sec = document.getElementById("build");
  if (sec && innerWidth >= 900) { var fix = function () { [].forEach.call(sec.querySelectorAll(".b32b[inert], .b32b [inert]"), function (e) { e.removeAttribute("inert"); });
      [].forEach.call(sec.querySelectorAll(".b32i"), function (i) { if (!i.classList.contains("open")) i.classList.add("open"); }); };
    fix(); new MutationObserver(fix).observe(sec, { subtree: true, attributes: true, attributeFilter: ["inert", "class"] }); }
  /* SILAVU NOIR: each frame plays its film while it is on screen (fetched only then), the still beneath until it can */
  var g = document.getElementById("noir42"); if (!g) return;
  var N = ["01-dubai", "02-monaco", "03-desert", "04-london", "05-atelier", "06-milan", "07-paris", "08-gift"];
  var w = innerWidth <= 760 ? "640" : "856", reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; if (reduce) return;
  function film(host, i) { var v = document.createElement("video"); v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none";
    v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true"); v.dataset.src = "noir47/" + N[i] + "-" + w + ".mp4";
    v.addEventListener("playing", function () { host.classList.add("n47on"); }); host.appendChild(v); return v; }
  function play(v) { if (!v.src) v.src = v.dataset.src; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  var cards = [].slice.call(g.querySelectorAll(".n42c"));
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target.querySelector("video"); if (!v) return; if (e.isIntersecting) play(v); else v.pause(); }); }, { rootMargin: "0px 25% 0px 25%" });
  cards.forEach(function (c, i) { film(c, i); io.observe(c); });
  /* the whole-screen view plays the frame on show */
  var figs = [].slice.call(document.querySelectorAll(".n42fs figure")), ft = document.querySelector(".n42fs .n42ft");
  figs.forEach(function (f, i) { film(f, i); });
  if (ft) { var cur = function () { var k = Math.round(ft.scrollLeft / Math.max(1, ft.clientWidth)); figs.forEach(function (f, i) { var v = f.querySelector("video"); if (i === k && document.querySelector(".n42fs.open")) play(v); else v.pause(); }); };
    ft.addEventListener("scroll", function () { clearTimeout(ft.__t); ft.__t = setTimeout(cur, 120); }, { passive: true });
    new MutationObserver(cur).observe(document.querySelector(".n42fs"), { attributes: true, attributeFilter: ["class"] }); }
})();
