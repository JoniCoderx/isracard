/* /test31/ phone builder: the tabs, the one-line summary, the booking bar stepping aside, and a photographic
   stand-in (the house's own pictures of every cut in every metal, public/line) when 3D cannot run. */
addEventListener("DOMContentLoaded", function () {
  var sec = document.getElementById("build"), panel = sec && sec.querySelector(".panel"); if (!panel) return;
  var mq = matchMedia("(max-width: 760px)"), he = function () { return document.documentElement.lang === "he"; }, T = function (en, h) { return he() ? h : en; };
  var tick = function () { if (mq.matches && navigator.vibrate) try { navigator.vibrate(5); } catch (e) {} };
  var hdr = document.getElementById("header"); if (hdr) { var hh = function () { sec.style.setProperty("--hh", hdr.offsetHeight + "px"); }; hh(); addEventListener("resize", hh); }
  /* tabs */
  var defs = [["shape", "Shape", "צורה"], ["size", "Size", "גודל"], ["metal", "Metal", "מתכת"]], tabs = document.createElement("div");
  tabs.className = "tabs31"; tabs.setAttribute("role", "tablist");
  tabs.innerHTML = defs.map(function (d, i) { return '<button type="button" role="tab" id="t31-' + d[0] + '" aria-selected="' + (i === 0) + '" data-en="' + d[1] + '" data-he="' + d[2] + '">' + T(d[1], d[2]) + "</button>"; }).join("") + '<i aria-hidden="true"></i>';
  panel.insertBefore(tabs, panel.firstChild); sec.setAttribute("data-tab31", "shape");
  tabs.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var k = b.id.slice(4); if (sec.getAttribute("data-tab31") === k) return;
    sec.setAttribute("data-tab31", k); [].forEach.call(tabs.querySelectorAll("button"), function (x) { x.setAttribute("aria-selected", String(x === b)); });
    tabs.style.setProperty("--ti", defs.map(function (d) { return d[0]; }).indexOf(k)); tick(); });
  /* summary */
  var cta = panel.querySelector(".cta"), sum = document.createElement("p"); sum.className = "sum31"; sum.setAttribute("aria-live", "polite"); panel.insertBefore(sum, cta);
  var txt = function (sel) { var e = panel.querySelector(sel); return e ? e.textContent.trim() : ""; }, raf = 0;
  function upd() { raf = 0; var cut = txt("#d21-cuts [aria-pressed=true] span"), size = txt("#d21-base [aria-pressed=true]"), metal = txt("#d21-metalName") || txt("#d21-metals [aria-pressed=true] span"), st = txt("#d21-r1").split("·")[0].trim();
    if (!cut) return; sum.innerHTML = "<b>" + cut + "</b> · " + size + " " + T("mm", "מ״מ") + " · " + metal + (st ? " · " + st : ""); }
  new MutationObserver(function () { if (!raf) raf = requestAnimationFrame(upd); }).observe(panel, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["aria-pressed"] });
  new MutationObserver(function () { upd(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  /* the booking bar steps aside while the builder fills the screen */
  new IntersectionObserver(function (es) { es.forEach(function (e) { document.body.toggleAttribute("data-b31", e.isIntersecting && mq.matches); }); }, { threshold: .45 }).observe(sec);
  /* fallback: when 3D fails, the same three choices over the house's photographs */
  var CUTS = [["round", "Round", "עגול"], ["oval", "Oval", "אובל"], ["cushion", "Cushion", "קושן"], ["princess", "Princess", "פרינסס"], ["emerald", "Emerald", "אמרלד"], ["marquise", "Marquise", "מרקיזה"], ["pear", "Pear", "טיפה"], ["baguette", "Baguette", "באגט"]];
  var MET = [["white", "White gold", "זהב לבן", "#d8d7d4"], ["yellow", "Yellow gold", "זהב צהוב", "#dfb055"], ["rose", "Rose gold", "זהב אדום", "#d99d82"], ["platinum", "Platinum", "פלטינה", "#a5aab2"]];
  function fallback() {
    if (sec.classList.contains("ph31on")) return; sec.classList.add("ph31on");
    var last = "", S = { cut: "round", base: 3, metal: "white" }, img = document.createElement("img"); img.className = "ph31"; img.alt = ""; img.decoding = "async";
    var wait = document.getElementById("d21-wait"); sec.insertBefore(img, wait && wait.nextSibling);
    var draw = function () {
      document.getElementById("d21-cuts").innerHTML = CUTS.map(function (c) { return '<button type="button" id="d21-cut-' + c[0] + '" aria-pressed="' + (c[0] === S.cut) + '"><span>' + T(c[1], c[2]) + "</span></button>"; }).join("");
      document.getElementById("d21-base").innerHTML = [2.5, 3, 3.5, 4].map(function (v) { return '<button type="button" data-v="' + v + '" aria-pressed="' + (v === S.base) + '">' + v.toFixed(1) + "</button>"; }).join("");
      document.getElementById("d21-metals").innerHTML = MET.map(function (m) { return '<button type="button" id="d21-metal-' + m[0] + '" aria-pressed="' + (m[0] === S.metal) + '"><i style="background:' + m[3] + '"></i><span>' + T(m[1], m[2]).split(" ")[0] + "</span></button>"; }).join("");
      var mn = document.getElementById("d21-metalName"); if (mn) mn.textContent = T.apply(null, MET.filter(function (m) { return m[0] === S.metal; })[0].slice(1, 3));
      var src = "line/" + S.cut + "-" + S.metal + "-1000.jpg"; if (img.getAttribute("src") !== src) { img.style.opacity = ".4"; img.onload = function () { img.style.opacity = "1"; }; img.src = src; }
      img.alt = T("Tennis bracelet", "צמיד טניס") + " · " + T.apply(null, CUTS.filter(function (c) { return c[0] === S.cut; })[0].slice(1)); upd(); };
    panel.addEventListener("click", function (e) { var b = e.target.closest("#d21-cuts button, #d21-base button, #d21-metals button"); if (!b) return;
      if (b.id.indexOf("d21-cut-") === 0) S.cut = b.id.slice(8); else if (b.id.indexOf("d21-metal-") === 0) S.metal = b.id.slice(10); else S.base = +b.getAttribute("data-v"); tick(); draw(); });
    document.getElementById("d21-enq").onclick = function () { var m = document.getElementById("fMsg");
      if (m) { var own = m.value; if (last && own.indexOf(last) === 0) own = own.slice(last.length).replace(/^\n+/, ""); last = T("I would like to talk about this design:", "אשמח לדבר על העיצוב הזה:") + "\n" + sum.textContent;
        m.value = last + (own ? "\n\n" + own : ""); m.dispatchEvent(new Event("input", { bubbles: true })); }
      var f = document.getElementById("enquire"); if (f) f.scrollIntoView({ behavior: "smooth" }); };
    new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    draw();
  }
  var w = document.getElementById("d21-wait");
  if (w) new MutationObserver(function () { if (w.classList.contains("d21fail")) fallback(); }).observe(w, { attributes: true, attributeFilter: ["class"] });
  if (!window.WebGLRenderingContext) fallback();
  else { var tc = document.createElement("canvas"); if (!(tc.getContext("webgl2") || tc.getContext("webgl"))) fallback(); }
});
