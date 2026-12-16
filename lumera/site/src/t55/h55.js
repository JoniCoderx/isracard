/* /test55/ the hero's second film has its own words: as the reel crossfades to LUMIÈRE the caption fades, takes the
   second film's lines, and comes back; and again on the way back to the desert. Both languages are carried. */
(function () {
  var hero = document.getElementById("hero"), cap = document.getElementById("hcap"); if (!hero || !cap) return;
  var k = cap.querySelector(".k"), h = cap.querySelector("h1"), p = cap.querySelector("p"); if (!k || !h || !p) return;
  var A = [[k.getAttribute("data-en"), k.getAttribute("data-he")], [h.getAttribute("data-en"), h.getAttribute("data-he")], [p.getAttribute("data-en"), p.getAttribute("data-he")]];
  var B = [["Fine jewellery · Designed around you", "תכשיטי יוקרה · בעיצוב אישי"], ["Made of <em>Light</em>", "Made of <em>Light</em>"], ["Every diamond,<br>chosen for its light.", "כל יהלום<br>נבחר בזכות האור שלו."]];
  var on = -1, t = 0;
  function he() { var l = (document.documentElement.getAttribute("lang") || "").toLowerCase(); return l.indexOf("he") === 0 || document.documentElement.dir === "rtl"; }
  function put(S) { [k, h, p].forEach(function (el, i) { el.setAttribute("data-en", S[i][0]); el.setAttribute("data-he", S[i][1]); el.innerHTML = S[i][he() ? 1 : 0]; }); }
  function sync() { var b = hero.classList.contains("h41b") ? 1 : 0; if (b === on) return; var first = on < 0; on = b;
    if (first) return; clearTimeout(t); cap.classList.add("h55sw"); t = setTimeout(function () { put(b ? B : A); cap.classList.remove("h55sw"); }, 520); }
  new MutationObserver(sync).observe(hero, { attributes: true, attributeFilter: ["class"] }); sync();
})();
