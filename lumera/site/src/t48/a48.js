/* /test48/ SILAVU NOIR glides by itself: the eight frames are followed by a copy of themselves, so the row runs on
   without end; it rests while a pointer is over it or a finger or mouse moves it, and while off screen */
(function () {
  var sec = document.getElementById("noir42"); if (!sec || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var track = sec.querySelector(".n42t"), cards = [].slice.call(track.querySelectorAll(".n42c")); if (!cards.length) return;
  var N = ["01-dubai", "02-monaco", "03-desert", "04-london", "05-atelier", "06-milan", "07-paris", "08-gift"], w = innerWidth <= 760 ? "640" : "856";
  /* the copies: the same frames, their own films, a click opens the original's whole-screen view */
  var clones = cards.map(function (c, i) { var k = c.cloneNode(true); k.classList.remove("n47on"); k.setAttribute("aria-hidden", "true"); k.tabIndex = -1;
    var old = k.querySelector("video"); if (old) old.remove();
    var v = document.createElement("video"); v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none"; v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true");
    v.dataset.src = "noir47/" + (N[i] || N[0]) + "-" + w + ".mp4"; v.addEventListener("playing", function () { k.classList.add("n47on"); }); k.appendChild(v);
    k.addEventListener("click", function (e) { e.preventDefault(); c.click(); }); track.appendChild(k); return k; });
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target.querySelector("video"); if (!v) return;
    if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }); }, { rootMargin: "0px 25% 0px 25%" });
  clones.forEach(function (k) { io.observe(k); });
  var all = cards.concat(clones), on = false, held = false, rest = 0, last = 0, speed = innerWidth <= 760 ? 22 : 30, carry = 0;
  function span() { return clones[0].offsetLeft - cards[0].offsetLeft; }
  function breathe() { var mid = innerWidth / 2, half = innerWidth / 2;
    all.forEach(function (c) { var r = c.getBoundingClientRect(); if (r.right < -200 || r.left > innerWidth + 200) return; var d = (r.left + r.width / 2 - mid) / half; d = Math.max(-1.4, Math.min(1.4, d)); var a = Math.abs(d);
      c.style.setProperty("--s", (1 - Math.min(.05, a * .05)).toFixed(4)); c.style.setProperty("--d", d.toFixed(3)); c.style.setProperty("--a", (a * .3).toFixed(3)); }); }
  function step(t) { if (!on) { last = 0; return; } requestAnimationFrame(step);
    var dt = last ? Math.min(.05, (t - last) / 1000) : 0; last = t;
    if (!held && performance.now() > rest && dt) { carry += speed * dt; var px = Math.floor(carry); if (px) { carry -= px; track.scrollLeft += px; } }
    var s = span(); if (s > 0 && track.scrollLeft >= s) track.scrollLeft -= s; else if (track.scrollLeft <= 0 && held) track.scrollLeft += s;
    breathe(); }
  var pause = function () { held = true; }, release = function () { held = false; rest = performance.now() + 1800; };
  track.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") pause(); });
  track.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") release(); });
  track.addEventListener("touchstart", pause, { passive: true }); track.addEventListener("touchend", release, { passive: true });
  track.addEventListener("wheel", function () { rest = performance.now() + 1800; }, { passive: true });
  new IntersectionObserver(function (es) { var v = es[0].isIntersecting; if (v && !on) { on = true; requestAnimationFrame(step); } else if (!v) on = false; }).observe(sec);
})();
/* the builder's first look: a still of the piece in its stage at once; it fades when the studio has drawn */
(function go(n) {
  /* the stage is laid out by an earlier script once the page is parsed: wait for it */
  var st = document.querySelector("#build .b32stage"); if (!st) { if (n < 200) setTimeout(function () { go(n + 1); }, 25); return; }
  if (window.__d21 && window.__d21.st && window.__d21.st.settled) return;
  var ph = innerWidth <= 760, im = document.createElement("img"); im.className = "p48"; im.alt = ""; im.setAttribute("aria-hidden", "true"); im.decoding = "async";
  im.src = ph ? "p48/builder-390.webp" : "p48/builder-1440.webp"; st.appendChild(im);
  (function w(n) { var d = window.__d21; if (d && d.st && d.st.settled) { im.classList.add("gone"); setTimeout(function () { im.remove(); }, 800); return; } if (n < 1200) setTimeout(function () { w(n + 1); }, 100); })(0);
})(0);
