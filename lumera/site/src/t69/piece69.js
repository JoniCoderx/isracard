/* /test69/pieces/<id>/: the dots, the phone's enquiry bar, and sharing */
(function () {
  var html = document.documentElement, he = function () { return html.getAttribute("data-lang") === "he"; };
  var track = document.querySelector(".pptrack"), dots = [].slice.call(document.querySelectorAll(".ppdots i"));
  if (track && dots.length) { var raf = 0; track.addEventListener("scroll", function () { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; var i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); dots.forEach(function (d, k) { d.classList.toggle("on", k === i); }); }); }, { passive: true }); }
  /* the phone: once the page's own Enquire has scrolled away, a slim bar holds it; it steps aside for the footer */
  var bar = document.querySelector(".pp69bar"), cta = document.getElementById("ppcta"), end = document.getElementById("end");
  if (bar && cta && "IntersectionObserver" in window) {
    var past = false, foot = false;
    function show() { var on = past && !foot && innerWidth < 900; bar.classList.toggle("on", on); bar.setAttribute("aria-hidden", on ? "false" : "true"); var a = bar.querySelector("a"); if (a) a.tabIndex = on ? 0 : -1; }
    new IntersectionObserver(function (es) { var e = es[0]; past = !e.isIntersecting && e.boundingClientRect.top < 0; show(); }).observe(cta);
    if (end) new IntersectionObserver(function (es) { foot = es[0].isIntersecting; show(); }).observe(end);
    addEventListener("resize", show, { passive: true });
  }
  /* share */
  var w = document.querySelector(".sh69"); if (!w) return;
  var b = w.querySelector(".sh69b"), m = w.querySelector(".sh69m"), ok = w.querySelector(".sh69ok");
  var url = location.href.split("#")[0], title = b.getAttribute("data-title"), text = b.getAttribute("data-text"), img = b.getAttribute("data-img");
  var touch = matchMedia("(pointer: coarse)").matches;
  m.querySelector('[data-act="wa"]').href = "https://wa.me/?text=" + encodeURIComponent(title + " " + url);
  m.querySelector('[data-act="pin"]').href = "https://www.pinterest.com/pin/create/button/?url=" + encodeURIComponent(url) + "&media=" + encodeURIComponent(img) + "&description=" + encodeURIComponent(title);
  m.querySelector('[data-act="mail"]').href = "mailto:?subject=" + encodeURIComponent(title) + "&body=" + encodeURIComponent(text + "\n\n" + url);
  function close(back) { m.hidden = true; b.setAttribute("aria-expanded", "false"); if (back) b.focus(); }
  function say(t) { ok.textContent = t; ok.classList.add("on"); clearTimeout(say.t); say.t = setTimeout(function () { ok.classList.remove("on"); }, 1800); }
  b.addEventListener("click", function (e) {
    e.stopPropagation();
    if (touch && navigator.share) { navigator.share({ title: title, text: text, url: url }).catch(function () {}); return; }
    if (m.hidden) { m.hidden = false; b.setAttribute("aria-expanded", "true"); var f = m.querySelector("[role=menuitem]"); if (f) f.focus(); } else close(false);
  });
  m.querySelector('[data-act="copy"]').addEventListener("click", function () {
    var done = function () { say(he() ? "הקישור הועתק" : "Link copied"); close(true); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(done, done);
    else { var t = document.createElement("textarea"); t.value = url; t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); } catch (e) {} t.remove(); done(); }
  });
  m.addEventListener("click", function (e) { if (e.target.closest("a")) setTimeout(function () { close(false); }, 50); });
  m.addEventListener("keydown", function (e) { var it = [].slice.call(m.querySelectorAll("[role=menuitem]")), i = it.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); it[(i + 1) % it.length].focus(); } else if (e.key === "ArrowUp") { e.preventDefault(); it[(i + it.length - 1) % it.length].focus(); } });
  document.addEventListener("click", function (e) { if (!m.hidden && !w.contains(e.target)) close(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !m.hidden) close(true); });
})();
