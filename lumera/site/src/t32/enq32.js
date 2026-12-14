/* /test32/ enquiry: the champagne sheen while typing, and the piece the enquiry is about shown where the signature is
   (a design from the builder: its own 3D, as designed; a piece from the collection: its photograph). Otherwise the
   signature stays. */
(function () {
  var en = document.getElementById("enquire"), sg = en && en.querySelector(".sg14"); if (!en) return;
  var he = function () { return document.documentElement.lang === "he"; }, T = function (a, b) { return he() ? b : a; };
  /* the sheen, while typing */
  en.addEventListener("input", function (e) { var f = e.target.closest && e.target.closest(".field"); if (!f) return; f.classList.remove("typing32"); void f.offsetWidth; f.classList.add("typing32");
    clearTimeout(f.__t32); f.__t32 = setTimeout(function () { f.classList.remove("typing32"); }, 1100); });
  if (!sg) return;
  var box = document.createElement("div"); box.className = "ctx32";
  box.innerHTML = '<figure class="ctx32fig"><img alt="" decoding="async"></figure><p class="ctx32k"></p><p class="ctx32t"></p><button type="button" class="ctx32e"></button>';
  sg.appendChild(box);
  var img = box.querySelector("img"), k = box.querySelector(".ctx32k"), t = box.querySelector(".ctx32t"), ed = box.querySelector(".ctx32e");
  var CUT = { round: ["Round Brilliant", "בריליאנט עגול"], oval: ["Oval", "אובל"], cushion: ["Cushion", "קושן"], princess: ["Princess", "פרינסס"], emerald: ["Emerald", "אמרלד"], marquise: ["Marquise", "מרקיזה"], pear: ["Pear", "טיפה"], baguette: ["Baguette", "באגט"] };
  var MET = { white: ["White Gold", "זהב לבן"], yellow: ["Yellow Gold", "זהב צהוב"], rose: ["Rose Gold", "זהב אדום"], platinum: ["Platinum", "פלטינה"] };
  var mode = "", design = null;
  function show(m) { mode = m; sg.classList.toggle("ctx", !!m); box.classList.toggle("prod", m === "prod"); if (m) sg.removeAttribute("aria-hidden"); else sg.setAttribute("aria-hidden", "true"); paint(); }
  function paint() {
    if (mode === "design" && design) { k.textContent = T("Your design", "העיצוב שלכם");
      t.textContent = [T.apply(null, CUT[design.cut] || [design.cut, design.cut]), design.size + " " + T("mm", "מ״מ"), T.apply(null, MET[design.metal] || [design.metal, design.metal])].join(" · ");
      ed.textContent = T("Edit design ↗", "עריכת העיצוב ↗"); img.alt = T("Your tennis bracelet, as designed", "צמיד הטניס שלכם, כפי שעוצב"); }
    else if (mode === "prod") { var ci = document.getElementById("cselImg"), ct = document.getElementById("cselTxt"); k.textContent = T("Your selection", "הבחירה שלכם");
      t.textContent = ct ? ct.textContent.trim() : ""; if (ci && ci.src) img.src = ci.src; img.alt = t.textContent; ed.textContent = T("Edit selection ↗", "עריכת הבחירה ↗"); }
  }
  /* from the builder: the 3D as it stands, the moment the enquiry is asked for */
  document.addEventListener("click", function (e) { if (!e.target.closest || !e.target.closest("#d21-enq")) return;
    var d = window.__d21, sec = document.getElementById("build"); if (!d || !d.st || !sec) return;
    var cb = sec.querySelector("#d21-cuts [aria-pressed=true]"), mb = sec.querySelector("#d21-metals [aria-pressed=true]"), sb = sec.querySelector("#d21-base [aria-pressed=true]");
    design = { cut: cb ? cb.id.replace("d21-cut-", "") : "round", metal: mb ? mb.id.replace("d21-metal-", "") : "white", size: sb && sb.firstChild ? sb.firstChild.textContent.trim() : "" };
    var shot = function () { try { var src = d.st.snapshot(), z = Math.min(1, 1100 / src.width), c = document.createElement("canvas"); c.width = Math.round(src.width * z); c.height = Math.round(src.height * z);
      c.getContext("2d").drawImage(src, 0, 0, c.width, c.height); img.src = c.toDataURL("image/jpeg", .88); box.querySelector(".ctx32fig").style.aspectRatio = c.width + " / " + c.height; } catch (x) {} };
    /* the moment it is asked for, and again once the piece has settled (a metal or stone just changed is still moving) */
    shot(); clearTimeout(window.__shot32); window.__shot32 = setTimeout(shot, 2600);
    show("design"); }, true);
  ed.addEventListener("click", function () {
    if (mode === "design") { var b = document.getElementById("build"); if (b) b.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
    else { var x = document.getElementById("cselEdit"); if (x) x.click(); } });
  /* from a piece's page: the selection the form already carries, with its picture */
  var cs = document.getElementById("csel");
  function fromSel() { if (mode === "design") return; var ci = document.getElementById("cselImg"), on = cs && !cs.hidden && ci && !ci.hidden && ci.getAttribute("src");
    if (on) show("prod"); else if (mode === "prod") show(""); }
  if (cs) { new MutationObserver(fromSel).observe(cs, { attributes: true, subtree: true, childList: true, characterData: true }); fromSel(); }
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
