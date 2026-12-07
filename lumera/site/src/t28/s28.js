/* /test28/: the house's words sit beside the SILAVU word (half and half); "How it works" is left out */
(function () {
  var h = document.getElementById("house24"), c = document.getElementById("craft14"), w = document.getElementById("how24");
  if (w) w.remove(); var wd = document.getElementById("word26"); if (wd) wd.remove();
  if (!h || !c) return; var txt = h.querySelector(".in > div"); if (!txt) return;
  txt.classList.add("cr28"); c.classList.add("m28"); c.appendChild(txt); c.setAttribute("aria-labelledby", "h24h"); h.remove();
  dispatchEvent(new Event("resize"));
})();
/* the plaques: rise in on the way, tilt toward the hand, light follows the pointer */
(function () {
  var sec = document.getElementById("word26"); if (!sec) return; var items = [].slice.call(sec.querySelectorAll(".w26i"));
  items.forEach(function (el, i) { el.style.setProperty("--i", i);
    el.addEventListener("pointermove", function (e) { if (e.pointerType !== "mouse") return; var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.classList.add("tilt"); el.style.setProperty("--ry", ((x - .5) * 14).toFixed(2) + "deg"); el.style.setProperty("--rx", ((.5 - y) * 12).toFixed(2) + "deg");
      el.style.setProperty("--gx", (x * 100).toFixed(1) + "%"); el.style.setProperty("--gy", (y * 100).toFixed(1) + "%"); });
    el.addEventListener("pointerleave", function () { el.classList.remove("tilt"); el.style.setProperty("--ry", "0deg"); el.style.setProperty("--rx", "0deg"); }); });
  if (!window.IntersectionObserver) { sec.classList.add("in28"); return; }
  var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { sec.classList.add("in28"); io.disconnect(); } }, { threshold: .2 }); io.observe(sec);
})();
/* the SILAVU film plays again here (the calmer pages hold it still), and answers the pointer */
(function () {
  function go() {
    var c = document.getElementById("craft14"); if (!c) return; var reel = c.querySelector(".sg16reel"), v = c.querySelector("video"); if (!reel) return;
    if (v) { try { delete v.play; } catch (e) {} v.loop = true; v.muted = true; v.setAttribute("playsinline", "");
      var src = (innerWidth <= 760 && v.dataset.srcM) || v.dataset.src; if (!v.getAttribute("src") && src) { v.src = src; }
      new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { var p = HTMLMediaElement.prototype.play.call(v); if (p && p.catch) p.catch(function () {}); } else v.pause(); }); }, { threshold: .15 }).observe(v); }
    reel.addEventListener("pointermove", function (e) { if (e.pointerType !== "mouse") return; var r = reel.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      reel.classList.add("hov"); reel.style.setProperty("--ry", ((x - .5) * 8).toFixed(2) + "deg"); reel.style.setProperty("--rx", ((.5 - y) * 6).toFixed(2) + "deg");
      reel.style.setProperty("--gx", (x * 100).toFixed(1) + "%"); reel.style.setProperty("--gy", (y * 100).toFixed(1) + "%"); reel.style.setProperty("--sx", (130 - x * 160).toFixed(1) + "%"); });
    reel.addEventListener("pointerleave", function () { reel.classList.remove("hov"); reel.style.setProperty("--ry", "0deg"); reel.style.setProperty("--rx", "0deg"); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(go, 50); }); else setTimeout(go, 50);
})();
