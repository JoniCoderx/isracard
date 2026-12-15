/* /test45/: the jeweller's table on desktop, for good; the 3D library is fetched quietly once the page has settled, so
   the builder is ready sooner when the reader arrives */
(function () {
  var sec = document.getElementById("build"); if (!sec) return;
  if (innerWidth >= 900) sec.classList.add("v44c");
  var pre = function () { ["https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.min.js", "d45/engine.js", "d45/ui.js", "d45/design21.js"].forEach(function (u) {
    var l = document.createElement("link"); l.rel = "modulepreload"; l.href = u; document.head.appendChild(l); }); };
  var soon = function () { setTimeout(function () { (window.requestIdleCallback || function (f) { setTimeout(f, 200); })(pre, { timeout: 3000 }); }, 2500); };
  if (document.readyState === "complete") soon(); else addEventListener("load", soon, { once: true });
})();
