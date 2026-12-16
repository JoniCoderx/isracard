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
/* Halo: the light's journey round the edge (slow at rest, quick under the hand, never jumping), the warm light following
   the pointer; it runs only while the button is on screen */
(function () {
  var b = document.getElementById("d21-enq"); if (!b || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var a = 0, v = 60, want = 60, x = 50, tx = 50, last = 0, raf = 0, seen = false;
  function f(t) { raf = 0; if (!seen) { last = 0; return; } var dt = last ? Math.min(.05, (t - last) / 1000) : 0; last = t;
    v += (want - v) * (1 - Math.exp(-dt / .35)); a = (a + v * dt) % 360; x += (tx - x) * (1 - Math.exp(-dt / .12));
    b.style.setProperty("--h57a", a.toFixed(1) + "deg"); b.style.setProperty("--x", x.toFixed(1) + "%"); raf = requestAnimationFrame(f); }
  new IntersectionObserver(function (es) { seen = es[0].isIntersecting; if (seen && !raf) raf = requestAnimationFrame(f); }).observe(b);
  var on = function () { want = 230; }, off = function () { want = 60; tx = 50; };
  b.addEventListener("pointerenter", on); b.addEventListener("pointerleave", function () { off(); b.classList.remove("h57on"); });
  b.addEventListener("pointermove", function (e) { var r = b.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width * 100; });
  b.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") { on(); b.classList.remove("h57on"); void b.offsetWidth; b.classList.add("h57on"); setTimeout(function () { off(); b.classList.remove("h57on"); }, 1100); } });
})();
