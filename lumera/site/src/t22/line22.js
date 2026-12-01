/* /test22/: the tennis bracelet in the house's photographs: shape and metal, one tap each; the diamonds from the box fly in first */
(function () {
  var sec = document.getElementById("build"); if (!sec || !sec.classList.contains("l22")) return;
  var CUT = { round: ["Round", "עגול"], oval: ["Oval", "אובל"], cushion: ["Cushion", "קושן"], princess: ["Princess", "פרינסס"], emerald: ["Emerald", "אמרלד"], marquise: ["Marquise", "מרקיזה"], pear: ["Pear", "טיפה"], baguette: ["Baguette", "באגט"] };
  var MET = { white: ["18K white gold", "זהב לבן 18K"], yellow: ["18K yellow gold", "זהב צהוב 18K"], rose: ["18K rose gold", "זהב ורוד 18K"], platinum: ["Platinum", "פלטינה"] };
  var st = { cut: "round", metal: "white" }, he = function () { return document.documentElement.lang === "he"; };
  var phs = sec.querySelectorAll(".l22ph"), cur = 0, sweep = sec.querySelector(".l22sweep"), nameEl = sec.querySelector(".l22name"), fly = sec.querySelector(".l22fly");
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function src(w) { return "line/" + st.cut + "-" + st.metal + "-" + w + ".jpg"; }
  function label() { var k = he() ? 1 : 0; return CUT[st.cut][k] + " · " + MET[st.metal][k]; }
  function name() { nameEl.textContent = label(); phs[cur].alt = (he() ? "צמיד טניס, " : "A tennis bracelet, ") + label(); }
  var token = 0;
  function show() {
    var t = ++token, next = phs[1 - cur], im = new Image();
    im.onload = function () { if (t !== token) return;
      next.srcset = src(1000) + " 1000w, " + src(1600) + " 1600w"; next.sizes = phs[cur].sizes || "(max-width: 760px) 100vw, 1100px"; next.src = src(1600);
      var go = function () { next.classList.add("on"); phs[cur].classList.remove("on"); phs[cur].alt = ""; cur = 1 - cur; name();
        if (!reduce) { sweep.classList.remove("go"); void sweep.offsetWidth; sweep.classList.add("go"); } };
      if (next.decode) next.decode().then(go, go); else go(); };
    im.src = src(innerWidth <= 760 ? 1000 : 1600);
  }
  function wire(sel, key) {
    var bs = sec.querySelectorAll(sel);
    bs.forEach(function (b) { b.addEventListener("click", function () { if (st[key] === b.dataset.v) return; st[key] = b.dataset.v;
      bs.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); show(); }); });
  }
  wire(".l22cut", "cut"); wire(".l22met", "metal");
  new MutationObserver(name).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); name();
  /* the next photographs are fetched once the reader is near, so a tap answers at once */
  var warm = function () { ["oval", "emerald", "pear", "marquise"].forEach(function (c) { var i = new Image(); i.src = "line/" + c + "-white-" + (innerWidth <= 760 ? 1000 : 1600) + ".jpg"; }); };
  /* enquire: the page's own form, with this bracelet written in */
  sec.querySelector(".l22go").addEventListener("click", function (e) {
    var m = document.getElementById("fMsg"); if (!m) return; e.preventDefault();
    m.value = (he() ? "אשמח לשמוע על צמיד הטניס הזה: " : "I would like to hear about this tennis bracelet: ") + label() + (m.value ? "\n\n" + m.value : "");
    m.dispatchEvent(new Event("input", { bubbles: true }));
    var link = document.querySelector('a.hbook[href="#concierge"]') || document.querySelector('a[href="#concierge"]'), f = document.getElementById("enquire");
    if (link) link.click(); else if (f) f.scrollIntoView({ behavior: "smooth" });
  });
  /* the arrival: the diamonds that left the box fall into the line, and the line becomes the photograph */
  if (reduce || !fly.animate || !window.IntersectionObserver) return;
  var stage = sec.querySelector(".l22stage"); sec.classList.add("pre"); phs[0].classList.remove("on");
  var io = new IntersectionObserver(function (es) { if (!es.some(function (e) { return e.isIntersecting; })) return; io.disconnect(); warm(); arrive(); }, { threshold: 0.35 });
  io.observe(stage);
  setTimeout(function () { if (!phs[cur].classList.contains("on") && !sec.dataset.arrived) { phs[cur].classList.add("on"); } }, 12000);
  function arrive() {
    sec.dataset.arrived = "1"; var N = innerWidth <= 760 ? 14 : 22, W = stage.clientWidth, H = stage.clientHeight;
    for (var i = 0; i < N; i++) {
      var a = Math.PI * (0.06 + 0.88 * i / (N - 1)), x = 0.5 - 0.42 * Math.cos(a), y = 0.47 + 0.25 * Math.sin(a), s = 0.75 + 0.45 * Math.sin(a);
      var im = document.createElement("img"); im.src = "cuts13/round-240.webp"; im.alt = ""; fly.appendChild(im);
      var sx = (0.15 + Math.random() * 0.7) * W, sy = -(0.25 + Math.random() * 0.55) * H, r0 = (Math.random() - 0.5) * 540;
      var ex = x * W - 0.025 * W, ey = y * H - 0.025 * W, dl = 60 * i + Math.random() * 140;
      im.animate([{ transform: "translate(" + sx + "px," + sy + "px) rotate(" + r0 + "deg) scale(" + (s * 1.6) + ")", opacity: 0 },
        { opacity: 1, offset: 0.3 },
        { transform: "translate(" + ex + "px," + ey + "px) rotate(0deg) scale(" + s + ")", opacity: 1 }],
        { duration: 1400, delay: dl, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" });
    }
    /* when the last stone has landed, the line becomes the photograph */
    var T = 60 * (N - 1) + 140 + 1400;
    setTimeout(function () { phs[cur].classList.add("on"); sec.classList.remove("pre");
      fly.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 520, easing: "ease-out", fill: "forwards" }).onfinish = function () { fly.innerHTML = ""; fly.getAnimations && fly.getAnimations().forEach(function (a) { a.cancel(); }); }; }, T);
    setTimeout(function () { sweep.classList.add("go"); }, T + 420);
  }
})();
