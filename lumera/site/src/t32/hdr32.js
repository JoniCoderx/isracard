/* /test32/: the header's EN / HE, and the order the menu reveals in */
(function () {
  var mq = matchMedia("(max-width: 899px)");
  function make() { var g = document.createElement("div"); g.className = "lang32"; g.setAttribute("role", "group"); g.setAttribute("aria-label", "Language");
    g.innerHTML = '<button type="button" data-l="en" lang="en" aria-label="English">EN</button><i aria-hidden="true"></i><button type="button" data-l="he" lang="he" aria-label="עברית">HE</button>';
    g.addEventListener("click", function (e) { var b = e.target.closest("button[data-l]"); if (!b) return; var t = document.querySelector('#langmenu [data-lang="' + b.getAttribute("data-l") + '"]');
      if (t) t.click(); else { var lb = document.getElementById("langBtn"); if (lb) { lb.click(); var u = document.querySelector('#langmenu [data-lang="' + b.getAttribute("data-l") + '"]'); if (u) u.click(); } } sync(); });
    return g; }
  function sync() { var he = document.documentElement.lang === "he"; [].forEach.call(document.querySelectorAll(".lang32 button"), function (b) { b.setAttribute("aria-pressed", String((b.getAttribute("data-l") === "he") === he)); }); }
  var hr = document.querySelector("#header .hr"); if (hr) hr.insertBefore(make(), hr.firstChild);
  function menu() { var top = document.querySelector("#menu .m14top"); if (top && !top.querySelector(".lang32")) top.appendChild(make());
    var i = 0; [].forEach.call(document.querySelectorAll("#menu .m14cards a, #menu .m14k, #menu .m14grid a, #menu .m14cta"), function (el) { el.style.setProperty("--i", i++); }); sync(); }
  menu(); var m = document.getElementById("menu"); if (m) new MutationObserver(function () { if (!document.querySelector("#menu .m14top .lang32")) menu(); }).observe(m, { childList: true, subtree: true });
  new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); sync();
  /* the page's own measure of the header, for anything placed under it */
  function hh() { document.documentElement.style.setProperty("--hh", mq.matches ? "60px" : ""); } hh(); mq.addEventListener && mq.addEventListener("change", hh);
})();
