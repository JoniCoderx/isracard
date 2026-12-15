/* /test44/ builder lab: the live builder in layout A, B or C (desktop). ?v=a|b|c chooses; the small switch changes it in place */
(function () {
  var sec = document.getElementById("build"); if (!sec || innerWidth < 900) return;
  var q = (location.search.match(/[?&]v=([abc])/) || [])[1] || "a";
  var sw = document.createElement("div"); sw.className = "v44sw"; sw.setAttribute("aria-label", "Builder layout");
  sw.innerHTML = '<button data-v="a">A</button><button data-v="b">B</button><button data-v="c">C</button>'; document.body.appendChild(sw);
  function set(v) { ["a", "b", "c"].forEach(function (k) { sec.classList.toggle("v44" + k, k === v); });
    [].forEach.call(sw.children, function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-v") === v)); });
    /* the showroom opens with its bar closed: a choice opens above it when its name is pressed */
    if (v === "a") [].forEach.call(sec.querySelectorAll(".b32i.open"), function (i) { i.classList.remove("open"); });
    else if (!sec.querySelector(".b32i.open")) { var f = sec.querySelector(".b32i"); if (f) f.classList.add("open"); }
    try { history.replaceState(null, "", location.pathname + "?v=" + v + location.hash); } catch (e) {}
    /* the studio re-fits the piece to its new frame */
    requestAnimationFrame(function () { dispatchEvent(new Event("resize")); setTimeout(function () { var d = window.__d21; if (d && d.st && d.st.fitPose) { var p = d.st.fitPose(); d.st.flyTo(p.pos, p.target, .6); } }, 120); }); }
  sw.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) set(b.getAttribute("data-v")); });
  set(q);
  /* the switch shows only while the builder is on screen */
  new IntersectionObserver(function (es) { sw.style.display = es[0].isIntersecting ? "" : "none"; }, { threshold: .2 }).observe(sec);
})();
