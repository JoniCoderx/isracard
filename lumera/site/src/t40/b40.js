/* /test40/: the phone gallery says which of the five is in the middle */
addEventListener("DOMContentLoaded", function () {
  var sec = document.getElementById("gal38"); if (!sec) return;
  var rows = sec.querySelector(".g38rows"), tiles = [].slice.call(sec.querySelectorAll(".g38t")); if (!rows || !tiles.length) return;
  var n = document.createElement("p"); n.className = "g40n"; n.setAttribute("aria-hidden", "true"); rows.parentNode.insertBefore(n, rows.nextSibling);
  var pad = function (i) { return ("0" + i).slice(-2); }, last = -1;
  function upd() { var c = rows.getBoundingClientRect(), mid = c.left + c.width / 2, best = 0, bd = 1e9;
    tiles.forEach(function (t, i) { var r = t.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < bd) { bd = d; best = i; } });
    if (best !== last) { last = best; n.innerHTML = "<b>" + pad(best + 1) + "</b> / " + pad(tiles.length); } }
  rows.addEventListener("scroll", function () { requestAnimationFrame(upd); }, { passive: true }); addEventListener("resize", upd); upd();
});
