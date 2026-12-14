/* /test34/: "Explore in 3D" on the expand control, and the booking bar out of the way of the enquiry form */
addEventListener("DOMContentLoaded", function () {
  var he = function () { return document.documentElement.lang === "he"; };
  var fs = document.querySelector("#build .b32fs");
  if (fs) { var sp = document.createElement("span"); sp.className = "x34"; fs.insertBefore(sp, fs.firstChild);
    var w = function () { sp.textContent = he() ? "חקירה בתלת־ממד" : "Explore in 3D"; }; w();
    new MutationObserver(w).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); }
  /* phones: the larger piece sits a little lower in its stage, clear of Save design and Explore in 3D */
  (function w(n) { var d = window.__d21; if (!d || !d.st || !d.st.built) { if (n < 600) setTimeout(function () { w(n + 1); }, 100); return; }
    if (innerWidth > 760) return; setTimeout(function () { d.st.__siteTop = 34; dispatchEvent(new Event("resize")); var p = d.st.fitPose(); d.st.flyTo(p.pos, p.target, .01); }, 600); })(0);
  /* the stage changes height with On wrist: the studio is told at once */
  var sec = document.getElementById("build"), wasW = false;
  if (sec) new MutationObserver(function () { var w = sec.classList.contains("wearing"); if (w !== wasW) { wasW = w; requestAnimationFrame(function () { dispatchEvent(new Event("resize")); }); } }).observe(sec, { attributes: true, attributeFilter: ["class"] });
  /* On wrist: the photograph, shown over the studio; 3D or Detail (or Explore in 3D) return to the piece */
  var stg = document.querySelector("#build .b32stage"), vw = document.getElementById("d21-v-wrist");
  if (stg && vw) {
    var fig = document.createElement("figure"); fig.className = "wp34"; fig.innerHTML = '<img src="img/t34-wrist-1376.webp" alt="" decoding="async" loading="lazy"><figcaption></figcaption>'; stg.appendChild(fig);
    var cap = function () { fig.querySelector("figcaption").textContent = he() ? "מוצג: עגול · זהב לבן" : "Shown: Round · White gold"; fig.querySelector("img").alt = he() ? "צמיד טניס יהלומים על פרק כף היד" : "Diamond tennis bracelet worn on the wrist"; }; cap();
    new MutationObserver(cap).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    var set = function (on) { sec.classList.toggle("wp34on", on); ["d21-v-all", "d21-v-close", "d21-v-wrist"].forEach(function (id) { var b = document.getElementById(id); if (b) b.setAttribute("aria-pressed", String(on ? id === "d21-v-wrist" : id === "d21-v-all" && b.getAttribute("aria-pressed") === "true")); });
      requestAnimationFrame(function () { dispatchEvent(new Event("resize")); }); };
    vw.addEventListener("click", function (e) { e.preventDefault(); e.stopImmediatePropagation(); set(!sec.classList.contains("wp34on")); if (!sec.classList.contains("wp34on")) document.getElementById("d21-v-all").click(); }, true);
    ["d21-v-all", "d21-v-close"].forEach(function (id) { var b = document.getElementById(id); if (b) b.addEventListener("click", function () { if (sec.classList.contains("wp34on")) set(false); }, true); });
    var fsb = document.querySelector("#build .b32fs"); if (fsb) fsb.addEventListener("click", function () { if (sec.classList.contains("wp34on")) set(false); }, true);
  }
  var f = document.getElementById("enquire");
  if (f && "IntersectionObserver" in window) new IntersectionObserver(function (es) { es.forEach(function (e) { document.body.toggleAttribute("data-b34e", e.isIntersecting); }); }, { rootMargin: "0px 0px -30% 0px" }).observe(f);
});
