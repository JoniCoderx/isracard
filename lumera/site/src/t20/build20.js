/* /test20/ (the house, 28 Nov 2026: "another simulation of building the bracelet"): the bracelet is made in front of
   the reader the first time the builder comes into view: the clasp, the line running out from it both ways round,
   the settings rising into it, then every stone set one by one, counted. "Build it again" plays it once more;
   a change of the stones plays the setting alone. The engine does the motion (script8.html, window.__build20). */
(function () {
  function init() {
    var stage = document.getElementById("stripwrap"); if (!stage) return setTimeout(init, 200);
    if (stage.querySelector(".b20hud")) return;
    var he = function () { return document.documentElement.getAttribute("data-lang") === "he"; };
    var STEP = [["The clasp", "הסוגר"], ["The line", "השרשרת"], ["The settings", "המושבים"], ["The stones", "האבנים"]];
    var hud = document.createElement("div"); hud.className = "b20hud"; hud.setAttribute("aria-live", "polite");
    hud.innerHTML = '<ol class="b20steps">' + STEP.map(function (s, i) { return '<li data-i="' + i + '"><i></i><span></span></li>'; }).join("") + '</ol>' +
      '<p class="b20count"><b>0</b><span class="sl">/</span><span class="nn">0</span> <em></em></p>' +
      '<div class="b20bar"><i></i></div>';
    var btn = document.createElement("button"); btn.type = "button"; btn.className = "b20again";
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v5h-5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span></span>';
    var glint = document.createElement("i"); glint.className = "b20glint"; glint.setAttribute("aria-hidden", "true");
    stage.appendChild(hud); stage.appendChild(btn); stage.appendChild(glint);
    var last = { phase: -1, set: 0, n: 0, done: true };
    function words() { var h = he();
      [].forEach.call(hud.querySelectorAll(".b20steps li"), function (li, i) { li.querySelector("span").textContent = STEP[i][h ? 1 : 0]; });
      hud.querySelector(".b20count em").textContent = h ? "אבנים שובצו" : "stones set";
      btn.querySelector("span").textContent = h ? "בנו שוב" : "Build it again"; btn.setAttribute("aria-label", h ? "בנו את הצמיד שוב" : "Build the bracelet again"); }
    function paint(d) {
      last = d; hud.classList.toggle("on", !d.done); hud.classList.toggle("stones", d.phase >= 3);
      [].forEach.call(hud.querySelectorAll(".b20steps li"), function (li, i) { li.classList.toggle("now", i === d.phase); li.classList.toggle("did", i < d.phase || d.done); });
      hud.querySelector(".b20count b").textContent = d.set; hud.querySelector(".b20count .nn").textContent = d.n;
      hud.querySelector(".b20bar i").style.transform = "scaleX(" + (d.n ? d.set / d.n : 0) + ")";
      btn.disabled = !d.done;
      /* the last stone set: one pass of light across the finished line */
      if (d.done && d.full) { glint.classList.remove("go"); void glint.offsetWidth; glint.classList.add("go"); }
    }
    addEventListener("silavu:b20", function (e) { paint(e.detail); });
    words(); paint(last);
    if (window.MutationObserver) new MutationObserver(words).observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });
    var go = function () { dispatchEvent(new CustomEvent("silavu:build20", { detail: { full: true } })); };
    btn.addEventListener("click", go);
    /* the first time the stage is well in view, once; it waits for the engine's first frame */
    var played = false;
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting && !played) { played = true; io.disconnect(); setTimeout(go, 250); } }); }, { threshold: 0.45 });
    io.observe(stage);
  }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
