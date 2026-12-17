/* VOW: the hotspot on the panther's stone and its card. The stone's box in the frame (1920x1080) was measured off the
   film's last frame: x .44–.56, y .465–.79 of the picture. */
(function () {
  var sec = document.getElementById("pan54"), ov = sec && sec.querySelector(".v68"); if (!ov) return;
  var hot = ov.querySelector(".v68hot"), card = ov.querySelector(".v68card"), line = ov.querySelector(".v68line"), path = line.querySelector("path");
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches, phone = matchMedia("(max-width: 760px)").matches;
  var S = { x0: .44, x1: .56, y0: .465, y1: .79 }, geo = null, open = false, tOut = 0;
  function lay() {
    if (!geo) return; var k = geo.k, g = geo.g;
    var sx = (g.x + g.w * S.x0) * k, sy = (g.y + g.h * S.y0) * k, sw = g.w * (S.x1 - S.x0) * k, sh = g.h * (S.y1 - S.y0) * k;
    hot.style.left = sx + "px"; hot.style.top = sy + "px"; hot.style.width = sw + "px"; hot.style.height = sh + "px";
    var W = ov.clientWidth, H = ov.clientHeight, cw = card.offsetWidth || 260, chh = card.offsetHeight || 200;
    /* the line leaves the stone's right shoulder; the card floats up and to the right (a phone: above the stone) */
    var ax = sx + sw * .92, ay = sy + sh * .3, cx, cy, bx, by;
    if (!phone) { var orr = ov.getBoundingClientRect(), lim = W - 24; [].forEach.call(sec.querySelectorAll(".q54t h2 span span, .q54t .q59go, .q54t .q59sig span"), function (e) { var r = e.getBoundingClientRect(); if (r.width) lim = Math.min(lim, r.left - orr.left - 32); });
      /* in the gap between the stone and the words: never over the words */
      cx = Math.max(sx + sw + 18, Math.min(lim - cw, ax + Math.max(90, sw * .9))); if (cx + cw > lim) cx = Math.max(sx + sw + 16, lim - cw);
      cy = Math.max(geo.top + 12, sy - chh * .45); bx = cx; by = cy + chh - 22;
      /* no room beside the stone (narrower screens): above it, as on a phone */
      if (lim - (sx + sw) < cw + 22) { ax = sx + sw / 2; ay = sy + 6; cx = Math.max(16, Math.min(lim - cw, sx + sw / 2 - cw / 2)); cy = Math.max(geo.top + 10, sy - chh - 30); bx = sx + sw / 2; by = cy + chh; } }
    else { ax = sx + sw / 2; ay = sy + 6; cx = Math.max(16, Math.min(W - cw - 16, sx + sw / 2 - cw / 2)); cy = Math.max(geo.top + 10, sy - chh - 34); bx = sx + sw / 2; by = cy + chh; }
    card.style.left = cx + "px"; card.style.top = cy + "px";
    var mx = (ax + bx) / 2, my = Math.min(ay, by) - (phone ? 0 : 24);
    path.setAttribute("d", "M" + ax.toFixed(1) + " " + ay.toFixed(1) + " Q" + mx.toFixed(1) + " " + my.toFixed(1) + " " + bx.toFixed(1) + " " + by.toFixed(1));
    line.setAttribute("viewBox", "0 0 " + W + " " + H); line.setAttribute("width", W); line.setAttribute("height", H);
  }
  window.__v68 = function (g, cw, cv) { var k = (cv.clientWidth || cw) / cw, hd = document.getElementById("header");
    geo = { g: g, k: k, top: hd ? hd.offsetHeight : 0 }; lay();
    var lit = sec.classList.contains("lit"); if (ov.classList.contains("ready") !== lit) { ov.classList.toggle("ready", lit); if (!lit) set(false); } };
  function set(on) { if (on === open) return; open = on; ov.classList.toggle("open", on); hot.setAttribute("aria-expanded", String(on)); if (on) lay(); }
  if (fine) {
    var enter = function () { clearTimeout(tOut); if (ov.classList.contains("ready")) set(true); }, leave = function () { clearTimeout(tOut); tOut = setTimeout(function () { set(false); }, 260); };
    [hot, card].forEach(function (el) { el.addEventListener("pointerenter", enter); el.addEventListener("pointerleave", leave); });
  }
  hot.addEventListener("click", function (e) { e.preventDefault(); set(!open); });
  document.addEventListener("pointerdown", function (e) { if (open && !ov.contains(e.target)) set(false); }, true);
  addEventListener("keydown", function (e) { if (open && e.key === "Escape") { set(false); hot.focus({ preventScroll: true }); } });
  addEventListener("resize", function () { setTimeout(lay, 60); });
})();
