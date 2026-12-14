/* the invitation: it rises into place as it comes on screen, then follows the pointer or finger, the light on the foil
   moving with it; with no pointer it breathes very slightly */
addEventListener("DOMContentLoaded", function () {
  var sec = document.getElementById("invite33"); if (!sec) return; var card = sec.querySelector(".i33card"), reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var raf = 0, tx = 0, ty = 0, cx = 0, cy = 0, inV = 0, inT = 0, touching = false, idle = 0;
  function scroll() { var r = sec.getBoundingClientRect(), vh = innerHeight; inT = Math.max(0, Math.min(1, (vh - r.top) / (vh * .6))); kick(); }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  function loop(now) { raf = 0; inV += (inT - inV) * .12;
    if (!touching && !reduce) { idle = now / 1000; tx = Math.sin(idle * .5) * .12; ty = Math.cos(idle * .4) * .08; }
    cx += (tx - cx) * .1; cy += (ty - cy) * .1;
    card.style.setProperty("--in", reduce ? 1 : inV.toFixed(3)); card.style.setProperty("--ry", (cx * 12).toFixed(2) + "deg"); card.style.setProperty("--rx", (-cy * 10).toFixed(2) + "deg");
    card.style.setProperty("--mx", (50 + cx * 60).toFixed(1) + "%"); card.style.setProperty("--my", (30 + cy * 50).toFixed(1) + "%");
    var r = sec.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) raf = requestAnimationFrame(loop); }
  function point(e) { var b = card.getBoundingClientRect(); tx = Math.max(-1, Math.min(1, (e.clientX - b.left) / b.width * 2 - 1)); ty = Math.max(-1, Math.min(1, (e.clientY - b.top) / b.height * 2 - 1)); touching = true; kick(); }
  sec.addEventListener("pointermove", point); sec.addEventListener("pointerdown", point);
  sec.addEventListener("pointerleave", function () { touching = false; }); sec.addEventListener("pointerup", function (e) { if (e.pointerType !== "mouse") touching = false; });
  addEventListener("scroll", scroll, { passive: true }); scroll();
});
