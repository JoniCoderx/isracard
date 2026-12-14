/* /test33/: the builder's extra controls (Save design by the preview, the play mode's Reset, light and Close), the hint
   that leaves after the first drag, and a clean photo fallback when there is no WebGL */
addEventListener("DOMContentLoaded", function () {
  var sec = document.getElementById("build"), stage = sec && sec.querySelector(".b32stage"); if (!stage) return;
  var he = function () { return document.documentElement.lang === "he"; }, T = function (a, b) { return he() ? b : a; };
  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  var api = function (f) { (function w(n) { if (window.__d21 && window.__d21[f]) return; if (n < 600) setTimeout(function () { w(n + 1); }, 100); })(0); };
  /* Save design */
  var save = el("button", "b33save", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/></svg><span></span>'); save.type = "button";
  stage.appendChild(save);
  save.onclick = function () { if (window.__d21 && window.__d21.saveDesign) window.__d21.saveDesign(save); };
  /* the play mode's own controls */
  var bar = el("div", "p33bar"); bar.innerHTML = '<button type="button" class="p33reset"></button><div class="p33light" role="slider" tabindex="0" aria-valuemin="-180" aria-valuemax="180" aria-valuenow="0"><i class="p33track"></i><b class="p33knob" id="p33knob"></b></div><span class="p33tip"></span>';
  stage.appendChild(bar);
  var fs = stage.querySelector(".b32fs"); if (fs) fs.id = "p33close";
  var knob = bar.querySelector(".p33knob"), lt = bar.querySelector(".p33light"), ang = 0;
  function setA(a) { ang = Math.max(-180, Math.min(180, a)); knob.style.setProperty("--a", (ang / 180).toFixed(3)); lt.setAttribute("aria-valuenow", Math.round(ang)); if (window.__d21 && window.__d21.setLight) window.__d21.setLight(ang * Math.PI / 180); }
  var drag = null;
  lt.addEventListener("pointerdown", function (e) { var r = lt.getBoundingClientRect(); drag = r; lt.setPointerCapture(e.pointerId); setA(((e.clientX - r.left) / r.width * 2 - 1) * 180); e.preventDefault(); });
  lt.addEventListener("pointermove", function (e) { if (drag) setA(((e.clientX - drag.left) / drag.width * 2 - 1) * 180); });
  lt.addEventListener("pointerup", function () { drag = null; }); lt.addEventListener("pointercancel", function () { drag = null; });
  lt.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft" || e.key === "ArrowDown") { setA(ang - 15); e.preventDefault(); } if (e.key === "ArrowRight" || e.key === "ArrowUp") { setA(ang + 15); e.preventDefault(); } });
  bar.querySelector(".p33reset").onclick = function () { if (window.__d21 && window.__d21.resetView) { window.__d21.resetView(); setA(0); } };
  function words() {
    save.querySelector("span").textContent = T("Save design", "שמירת העיצוב"); save.setAttribute("aria-label", T("Save design as an image", "שמירת העיצוב כתמונה"));
    bar.querySelector(".p33reset").textContent = T("Reset", "איפוס"); lt.setAttribute("aria-label", T("Light", "תאורה"));
    bar.querySelector(".p33tip").textContent = T("Pinch to zoom · Double-tap a stone", "צבטו להגדלה · הקישו פעמיים על אבן");
    if (fs) fs.setAttribute("aria-label", sec.classList.contains("play33") ? T("Close", "סגירה") : T("Explore in full screen", "לחקור במסך מלא"));
  }
  words(); new MutationObserver(words).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  new MutationObserver(words).observe(sec, { attributes: true, attributeFilter: ["class"] });
  /* the rotation hint leaves after the first drag, for the visit */
  var used = false; try { used = sessionStorage.getItem("b33drag") === "1"; } catch (e) {}
  if (used) sec.classList.add("b33used");
  var cv = document.getElementById("d21-c"), sx = 0, sy = 0;
  if (cv) { cv.addEventListener("pointerdown", function (e) { sx = e.clientX; sy = e.clientY; });
    cv.addEventListener("pointermove", function (e) { if (used || !e.buttons && e.pointerType === "mouse") return; if (Math.abs(e.clientX - sx) > 12) { used = true; sec.classList.add("b33used"); try { sessionStorage.setItem("b33drag", "1"); } catch (x) {} } }); }
  /* no WebGL: the photograph alone, its choices working, no 3D controls left behind */
  function fb() { var ph = sec.querySelector(":scope > img.ph31"); if (ph) stage.insertBefore(ph, stage.firstChild); if (!sec.classList.contains("ph31on") || sec.classList.contains("b33fb")) return; sec.classList.add("b33fb"); var w = document.getElementById("d21-wait"); if (w) w.hidden = true; }
  new MutationObserver(fb).observe(sec, { attributes: true, attributeFilter: ["class"] }); fb();
});
/* in-page links land below the fixed header (the page's own handler scrolls to the section's very top) */
document.addEventListener("click", function (e) {
  var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return; var id = a.getAttribute("href").slice(1); if (!id || id === "hero") return;
  setTimeout(function () { var t = document.getElementById(id), hd = document.getElementById("header"); if (!t || !hd) return;
    var y = Math.max(0, t.getBoundingClientRect().top + scrollY - hd.offsetHeight - 4), far = Math.abs(scrollY - y) < 160;
    scrollTo({ top: y, behavior: far || matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); }, 0);
}, true);
/* no WebGL: the enquiry from the photograph's choices, the same message and route as with 3D */
(function () {
  var last = "";
  document.addEventListener("click", function (e) {
    var sec = document.getElementById("build"); if (!e.target.closest || !e.target.closest("#d21-enq") || !sec || !sec.classList.contains("b33fb")) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var he = document.documentElement.lang === "he", T = function (a, b) { return he ? b : a; }, v = function (k) { var x = document.getElementById("b32-" + k + "-v"); return x ? x.textContent.trim() : ""; };
    var sum = T("I would like to talk about this design:", "אשמח לדבר על העיצוב הזה:") + "\n" + [[T("Shape", "צורת האבן"), v("shape")], [T("Stone size", "גודל האבן"), v("size")], [T("Metal", "מתכת"), v("metal")]].map(function (r) { return r[0] + ": " + r[1]; }).join("\n");
    var m = document.getElementById("fMsg"); if (m) { var own = m.value; if (last && own.indexOf(last) === 0) own = own.slice(last.length).replace(/^\n+/, ""); last = sum; m.value = sum + (own ? "\n\n" + own : ""); m.dispatchEvent(new Event("input", { bubbles: true })); }
    var f = document.getElementById("enquire"), hd = document.getElementById("header"); if (f) scrollTo({ top: f.getBoundingClientRect().top + scrollY - (hd ? hd.offsetHeight : 0) - 8, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    var cs = document.getElementById("csel"), cx = document.getElementById("cselClear"); if (cs && !cs.hidden && cx) cx.click();
    setTimeout(function () { var c = document.querySelector('#cform .want [data-en="Bespoke commission"]'); if (c && c.getAttribute("aria-checked") !== "true") c.click(); }, 60);
  }, true);
})();
/* a piece from the collection chosen after a design: the enquiry's panel follows it */
document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("a[data-piece]")) { window.__piece33 = 1;
    /* the design's summary leaves the message (the customer's own words stay): this enquiry is about the piece */
    var m = document.getElementById("fMsg"); if (m) { var v = m.value.replace(/^(?:I would like to talk about this design:|אשמח לדבר על העיצוב הזה:)\n(?:[^\n]*\n?){3}\n*/, ""); if (v !== m.value) { m.value = v; m.dispatchEvent(new Event("input", { bubbles: true })); } } var cs = document.getElementById("csel"); if (cs) setTimeout(function () { cs.setAttribute("data-t33", Date.now()); }, 80); } }, true);
