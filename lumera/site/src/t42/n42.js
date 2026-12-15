/* /test42/ SILAVU NOIR. The row is the page's own horizontal scroll (a phone swipes it natively, with its own momentum
   and a frame settling in the middle); a mouse drags it, and lets go with inertia. As it moves, each frame eases
   toward the middle (a breath of scale, the picture drifting inside its frame, the edges dimmed). A frame opens to the
   whole screen, where the others follow by swipe, drag or the arrow keys. */
(function () {
  var sec = document.getElementById("noir42"); if (!sec) return;
  var track = sec.querySelector(".n42t"), cards = [].slice.call(sec.querySelectorAll(".n42c"));
  var fs = document.querySelector(".n42fs"), ft = fs && fs.querySelector(".n42ft"), x = fs && fs.querySelector(".n42x");
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, raf = 0, near = false;
  /* in view: the frames rise in, one after another, once */
  new IntersectionObserver(function (es) { if (es[0].isIntersecting) sec.classList.add("in"); }, { threshold: .18 }).observe(sec);
  new IntersectionObserver(function (es) { near = es[0].isIntersecting; kick(); }, { rootMargin: "20% 0px" }).observe(sec);
  /* the breath: scale, drift and shade by distance from the middle of the screen */
  function frame() { raf = 0; if (reduce) return; var mid = innerWidth / 2, half = innerWidth / 2;
    cards.forEach(function (c) { var r = c.getBoundingClientRect(), d = (r.left + r.width / 2 - mid) / half; d = Math.max(-1.4, Math.min(1.4, d));
      var a = Math.abs(d); c.style.setProperty("--s", (1 - Math.min(.05, a * .05)).toFixed(4)); c.style.setProperty("--d", d.toFixed(3)); c.style.setProperty("--a", (a * .3).toFixed(3)); }); }
  function kick() { if (near && !raf) raf = requestAnimationFrame(frame); }
  track.addEventListener("scroll", kick, { passive: true }); addEventListener("resize", kick); frame();
  /* a mouse drags the row (or the whole-screen frames), and lets go with inertia; snap: settle on the nearest frame */
  function drag(el, snap) {
    var down = false, moved = 0, lx = 0, lt = 0, v = 0, inert = 0;
    el.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse" || e.button !== 0) return; down = true; moved = 0; lx = e.clientX; lt = performance.now(); v = 0; cancelAnimationFrame(inert); });
    addEventListener("pointermove", function (e) { if (!down) return; var dx = e.clientX - lx, now = performance.now(); lx = e.clientX;
      moved += Math.abs(dx); if (moved > 6) el.classList.add("drag"); el.scrollLeft -= dx; v = .8 * v + .2 * (-dx / Math.max(1, now - lt)); lt = now; });
    addEventListener("pointerup", function () { if (!down) return; down = false; setTimeout(function () { moved = 0; }, 60);
      if (snap) { el.classList.remove("drag"); var w = el.clientWidth, i = Math.round((el.scrollLeft + v * 120) / w); el.scrollTo({ left: i * w, behavior: "smooth" }); return; }
      var vv = v * 16; (function glide() { vv *= .94; el.scrollLeft += vv; if (Math.abs(vv) > .4) inert = requestAnimationFrame(glide); })();
      setTimeout(function () { el.classList.remove("drag"); }, 0); });
    /* a drag is not a click */
    el.addEventListener("click", function (e) { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
  }
  drag(track, false);
  if (!fs || !ft) return;
  document.body.appendChild(fs);   /* above everything, the header included, whatever the page's own stacking */
  drag(ft, true);
  var last = null;
  function open(i) { last = document.activeElement; fs.hidden = false; if (window.__lock) window.__lock();
    requestAnimationFrame(function () { ft.scrollLeft = i * ft.clientWidth; fs.classList.add("open"); x.focus({ preventScroll: true }); }); }
  function close() { fs.classList.remove("open"); if (window.__unlock) window.__unlock();
    setTimeout(function () { if (!fs.classList.contains("open")) fs.hidden = true; }, 380); if (last && last.focus) last.focus({ preventScroll: true }); }
  cards.forEach(function (c, i) { c.addEventListener("click", function () { open(i); }); });
  x.addEventListener("click", close);
  /* a tap on the black around the picture leaves too */
  ft.addEventListener("click", function (e) { if (e.target.tagName === "FIGURE" && !ft.classList.contains("drag")) close(); });
  addEventListener("keydown", function (e) { if (!fs.classList.contains("open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); ft.scrollBy({ left: (e.key === "ArrowRight" ? 1 : -1) * ft.clientWidth, behavior: "smooth" }); } });
})();
