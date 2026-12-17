/* /test69/jewellery/: what is shown follows the address (?c=<kind> or ?collection=<name>), and a chip writes it
   back with replaceState, so back, reload and a shared link all land on the same view; the browser keeps the place. */
(function () {
  var chips = [].slice.call(document.querySelectorAll(".chf .chip")), items = [].slice.call(document.querySelectorAll("[data-tags]"));
  var heads = [].slice.call(document.querySelectorAll(".col69")), all = document.querySelector(".all69"), crx = document.querySelector(".crx"), cnt = document.querySelector(".cnt69"), none = document.querySelector(".none69");
  var html = document.documentElement, he = function () { return html.getAttribute("data-lang") === "he"; };
  function apply(kind, col, push) {
    var tag = col ? "col-" + col : (kind && kind !== "all" ? kind : "");
    var n = 0;
    items.forEach(function (it) { var on = !tag || (" " + it.getAttribute("data-tags") + " ").indexOf(" " + tag + " ") >= 0; it.classList.toggle("hid", !on); if (on) n++; });
    [].forEach.call(document.querySelectorAll(".sig14, .spc14"), function (s) { s.classList.toggle("hid", !s.querySelector("[data-tags]:not(.hid)")); });
    chips.forEach(function (x) { var on = !col && x.getAttribute("data-f") === (kind || "all"); x.classList.toggle("on", on); x.setAttribute("aria-pressed", on ? "true" : "false"); });
    var h = null; heads.forEach(function (d) { var on = d.getAttribute("data-col") === col; d.hidden = !on; if (on) h = d; });
    if (all) all.hidden = !!h;
    var chip = chips.filter(function (x) { return x.classList.contains("on"); })[0];
    var label = h ? h.querySelector(".col69n").textContent : (chip && kind && kind !== "all" ? chip.textContent : "");
    if (crx) { crx.hidden = !label; crx.querySelector("[aria-current]").textContent = label; }
    if (none) none.hidden = n > 0;
    if (cnt) cnt.textContent = n === 1 ? (he() ? "תכשיט אחד" : "1 piece") : (he() ? n + " תכשיטים" : n + " pieces");
    if (label) document.title = label + " · SILAVU"; else document.title = document.querySelector("title").getAttribute("data-t") || document.title;
    if (push !== false) {
      try { var u = new URL(location.href); u.searchParams.delete("c"); u.searchParams.delete("collection");
        if (col) u.searchParams.set("collection", col); else if (kind && kind !== "all") u.searchParams.set("c", kind);
        history.replaceState(history.state, "", u.pathname + u.search + u.hash); } catch (e) {}
    }
    /* the photographs below the fold were lazy: the newly shown ones arrive at once */
    items.forEach(function (it) { if (!it.classList.contains("hid")) it.classList.add("in"); });
  }
  var t = document.querySelector("title"); if (t) t.setAttribute("data-t", document.title);
  chips.forEach(function (c) { c.addEventListener("click", function () { apply(c.getAttribute("data-f"), "", true);
    var s = document.querySelector(".ch14"); if (s && s.getBoundingClientRect().bottom < 0) s.scrollIntoView({ behavior: "smooth" }); }); });
  /* the phone: the chosen chip is brought into the row's view */
  function centre() { var on = document.querySelector(".chf .chip.on"), row = document.querySelector(".chf"); if (on && row && row.scrollWidth > row.clientWidth) row.scrollLeft = on.offsetLeft - (row.clientWidth - on.offsetWidth) / 2; }
  var p; try { p = new URLSearchParams(location.search); } catch (e) { p = null; }
  apply(p && p.get("c") || "all", p && p.get("collection") || "", false); centre();
  /* a link from the menu to another view of this same page */
  document.addEventListener("click", function (e) { var a = e.target.closest("a[href*='jewellery/']"); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    try { var u = new URL(a.href); if (u.pathname !== location.pathname) return; e.preventDefault();
      history.pushState(null, "", u.pathname + u.search); apply(u.searchParams.get("c") || "all", u.searchParams.get("collection") || "", false); centre(); scrollTo({ top: 0 }); } catch (err) {} });
  addEventListener("popstate", function () { var q = new URLSearchParams(location.search); apply(q.get("c") || "all", q.get("collection") || "", false); centre(); });
  new MutationObserver(function () { var q = new URLSearchParams(location.search); apply(q.get("c") || "all", q.get("collection") || "", false); }).observe(html, { attributes: true, attributeFilter: ["data-lang"] });
})();
