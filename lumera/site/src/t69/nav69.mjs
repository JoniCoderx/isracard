/* The jewellery menu of every /test69/ page, drawn from routes69's navData (one list, two forms):
   - on a computer, "Collections" in the top bar opens a black panel under the header: the three groups, and one
     photograph that changes, softly, to the piece under the pointer or the keyboard focus;
   - on a phone, the test68 sheet keeps its look and gains one row, "Jewellery", that opens in place to the kinds
     and the ways in (the collections are already the three photographs at the top of the sheet).
   Mouse, click, keyboard (Enter, Space, arrows, Tab, Escape) and touch. The panel sits over the page (fixed), so
   opening it moves nothing; it closes only when the pointer has left both the button and the panel for a moment. */
const q = v => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const E = (en, he) => `data-en="${q(en)}" data-he="${q(he || en)}"`;

export function megaHtml(groups) {
  const first = groups[0].items[0];
  return `<div class="n69" id="n69" role="region" aria-label="Collections" data-aria-he="קולקציות" hidden>
  <div class="n69in">
    ${groups.map((g, gi) => `<div class="n69g${g.big ? " big" : ""}">
      <p class="n69k" ${E(g.k.en, g.k.he)}>${q(g.k.en)}</p>
      <ul>${g.items.map(it => `<li><a href="${q(it.href)}" data-img="${q(it.img || "")}"${it.all ? ' class="all"' : ""}><span class="n69n" ${E(it.en, it.he)}>${q(it.en)}</span>${it.sub ? `<span class="n69s" ${E(it.sub.en, it.sub.he)}>${q(it.sub.en)}</span>` : ""}</a></li>`).join("")}</ul>
    </div>`).join("")}
    <figure class="n69pic" aria-hidden="true"><img class="on" src="${q(first.img)}" alt="" decoding="async"><img alt="" decoding="async"><figcaption><span>${q(first.en)}</span></figcaption></figure>
  </div>
</div>
<div class="n69veil" aria-hidden="true"></div>`;
}

/* the phone: one expandable row in the sheet's grid */
export function sheetHtml(groups) {
  const rest = groups.slice(1);
  return `<div class="n69m">
  <button type="button" class="n69mb" aria-expanded="false" aria-controls="n69mp"><span ${E("Jewellery", "תכשיטים")}>Jewellery</span><i aria-hidden="true"></i></button>
  <div class="n69mp" id="n69mp" hidden>${rest.map(g => `<p class="n69mk" ${E(g.k.en, g.k.he)}>${q(g.k.en)}</p><div class="n69ml">${g.items.map(it => `<a href="${q(it.href)}"${it.all ? ' class="all"' : ""} ${E(it.en, it.he)}>${q(it.en)}</a>`).join("")}</div>`).join("")}</div>
</div>`;
}

export const NAV_CSS = `
/* ── the jewellery menu (src/t69/nav69.mjs) ── */
.n69, .n69veil { display: none; }
@media (min-width: 900px) {
  .n69t { appearance: none; background: none; border: 0; padding: 8px 0; margin: 0; font: 400 11.5px/1 Jost, system-ui, sans-serif; letter-spacing: .26em; text-transform: uppercase; color: rgba(246,243,237,.86); cursor: pointer; display: inline-flex; align-items: center; gap: 9px; transition: color .15s ease; }
  .n69t:hover, .n69t[aria-expanded="true"] { color: #fff; }
  html[data-ns] .n69t { letter-spacing: .04em; font-size: 13px; }
  .n69t::after { content: ""; width: 5px; height: 5px; border-right: 1px solid currentColor; border-bottom: 1px solid currentColor; transform: translateY(-2px) rotate(45deg); opacity: .7; transition: transform .2s ease; }
  .n69t[aria-expanded="true"]::after { transform: translateY(1px) rotate(225deg); }
  .n69 { display: block; position: fixed; left: 0; right: 0; top: var(--hh, 60px); z-index: 59; background: #000; color: #f4efe6;
    border-top: 1px solid rgba(217,195,154,.14); border-bottom: 1px solid rgba(217,195,154,.10);
    opacity: 0; transform: translateY(-8px); pointer-events: none; visibility: hidden;
    transition: opacity .16s ease, transform .16s ease, visibility 0s linear .16s; }
  .n69[hidden] { display: block; }
  html.n69open .n69 { opacity: 1; transform: none; pointer-events: auto; visibility: visible; transition: opacity .24s cubic-bezier(.2,.8,.2,1), transform .24s cubic-bezier(.2,.8,.2,1), visibility 0s; }
  .n69veil { display: block; position: fixed; inset: var(--hh, 60px) 0 0 0; z-index: 58; background: rgba(0,0,0,.5); opacity: 0; pointer-events: none; transition: opacity .2s ease; }
  html.n69open .n69veil { opacity: 1; pointer-events: auto; }
  html.n69open header#header.sh, html.n69open header.sh { background: #000 !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; }
  .n69in { --g69: clamp(28px, 4vw, 72px); max-width: clamp(1440px, 90vw, 1760px); margin: 0 auto; padding: 46px max(4vw, 48px) 52px; display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr) minmax(0, 1fr) minmax(250px, 345px); gap: var(--g69); align-items: start; }
  .n69g { position: relative; align-self: stretch; }
  .n69g + .n69g::before { content: ""; position: absolute; top: 2px; bottom: 0; inset-inline-start: calc(var(--g69) / -2); width: 1px; background: rgba(217,195,154,.12); pointer-events: none; }
  .n69k { margin: 0 0 22px; font: 400 .64rem/1 Jost, sans-serif; letter-spacing: .34em; text-transform: uppercase; color: #cdb68a; }
  html[data-ns] .n69k { letter-spacing: .06em; font-size: .8rem; }
  .n69g ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
  .n69g a { display: block; padding: 7px 0; color: rgba(244,239,230,.8); text-decoration: none; outline-offset: 4px; }
  .n69n { position: relative; display: inline-block; font: 300 1.12rem/1.25 Jost, sans-serif; letter-spacing: .06em; transition: color .15s ease; }
  .n69n::after { content: ""; position: absolute; left: 0; right: 0; bottom: -4px; height: 1px; background: #cdb68a; transform: scaleX(0); transform-origin: left; transition: transform .22s cubic-bezier(.2,.8,.2,1); }
  html[dir="rtl"] .n69n::after { transform-origin: right; }
  .n69g a:hover .n69n, .n69g a:focus-visible .n69n, .n69g a.cur .n69n { color: #fff; }
  .n69g a:hover .n69n::after, .n69g a:focus-visible .n69n::after { transform: scaleX(1); }
  .n69g.big a { padding: 6px 0 12px; }
  .n69g.big .n69n { font: 300 1.7rem/1.1 "Silavu Name", Jost, sans-serif; letter-spacing: .2em; color: #f4efe6; }
  .n69s { display: block; margin-top: 6px; font: 300 .78rem/1.3 Jost, sans-serif; letter-spacing: .04em; color: rgba(244,239,230,.52); }
  .n69g a.all .n69n { font-size: .74rem; letter-spacing: .26em; text-transform: uppercase; color: #e5d3ad; }
  .n69g a.all { margin-top: 10px; display: inline-flex; align-items: center; gap: 14px; }
  .n69g a.all::after { content: ""; width: 22px; height: 7px; flex: none; background: no-repeat center / 22px 7px url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='7' viewBox='0 0 22 7'%3E%3Cpath d='M0 3.5h21M18 .5l3 3-3 3' fill='none' stroke='%23e5d3ad' stroke-width='.9'/%3E%3C/svg%3E"); opacity: .8; transition: transform .15s ease, opacity .15s ease; }
  .n69g a.all:hover::after, .n69g a.all:focus-visible::after { transform: translateX(4px); opacity: 1; }
  html[dir="rtl"] .n69g a.all::after { transform: scaleX(-1); }
  html[dir="rtl"] .n69g a.all:hover::after, html[dir="rtl"] .n69g a.all:focus-visible::after { transform: scaleX(-1) translateX(4px); }
  html[data-ns] .n69g a.all .n69n, html[data-ns] .n69g.big .n69n { letter-spacing: .04em; }
  .n69pic { position: relative; margin: 0; aspect-ratio: 4 / 5; border-radius: 4px; overflow: hidden; background: #0b0b0b; }
  .n69pic img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transform: scale(1.03); transition: opacity .35s ease, transform .35s cubic-bezier(.2,.8,.2,1); }
  .n69pic img.on { opacity: 1; transform: none; }
  .n69pic::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0) 62%, rgba(0,0,0,.7)); pointer-events: none; }
  .n69pic figcaption { position: absolute; left: 18px; right: 18px; bottom: 16px; z-index: 1; font: 400 .62rem/1 Jost, sans-serif; letter-spacing: .3em; text-transform: uppercase; color: rgba(244,239,230,.85); }
  html[data-ns] .n69pic figcaption { letter-spacing: .04em; font-size: .8rem; }
}
@media (min-width: 3000px) { .n69in { max-width: 1880px; } }
@media (min-width: 900px) and (max-width: 1180px) { .n69in { grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr) minmax(0, 1fr) minmax(220px, 290px); } .n69g.big .n69n { font-size: 1.4rem; } }
@media (prefers-reduced-motion: reduce) { .n69, .n69pic img, .n69veil { transition: none !important; } }

/* the phone sheet: one row that opens in place */
.n69m { grid-column: 1 / -1; border-top: 1px solid rgba(244,239,230,.1); border-bottom: 1px solid rgba(244,239,230,.1); }
.n69mb { appearance: none; width: 100%; min-height: 48px; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 0 2px; background: none; border: 0; color: #f7f2e9; font: 400 .8rem/1 Jost, sans-serif; letter-spacing: .24em; text-transform: uppercase; cursor: pointer; }
html[data-ns] .n69mb { letter-spacing: .04em; font-size: .95rem; }
.n69mb i { width: 9px; height: 9px; border-right: 1px solid #cdb68a; border-bottom: 1px solid #cdb68a; transform: translateY(-2px) rotate(45deg); transition: transform .2s ease; }
.n69mb[aria-expanded="true"] i { transform: translateY(2px) rotate(225deg); }
.n69mp { padding: 2px 2px 14px; }
.n69mk { margin: 12px 0 8px; font: 400 .6rem/1 Jost, sans-serif; letter-spacing: .32em; text-transform: uppercase; color: #cdb68a; }
html[data-ns] .n69mk { letter-spacing: .04em; font-size: .78rem; }
.n69ml { display: flex; flex-wrap: wrap; gap: 8px; }
.n69ml a { display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; border-radius: 999px; border: 1px solid rgba(244,239,230,.18); color: #f7f2e9; text-decoration: none; font: 400 .82rem/1 Jost, sans-serif; letter-spacing: .06em; }
.n69ml a.all { border-color: rgba(205,182,138,.55); color: #e5d3ad; }
.n69ml a:active { transform: scale(.97); }
@media (min-width: 900px) { .n69m { display: none; } }
`;

export const NAV_JS = `
/* the jewellery menu (src/t69/nav69.mjs) */
(function () {
  var html = document.documentElement, panel = document.getElementById("n69"), veil = document.querySelector(".n69veil");
  var he = function () { return html.getAttribute("data-lang") === "he"; };
  function words(root) { [].forEach.call(root.querySelectorAll("[data-en]"), function (n) { var t = n.getAttribute(he() ? "data-he" : "data-en"); if (t != null && n.textContent !== t) n.textContent = t; }); }
  if (panel) {
    var trig = document.querySelector(".n69t"), pic = panel.querySelector(".n69pic"), imgs = pic.querySelectorAll("img"), cap = pic.querySelector("figcaption span");
    var links = [].slice.call(panel.querySelectorAll(".n69g a")), closeT = 0, openT = 0, cur = 0;
    var desk = function () { return matchMedia("(min-width: 900px)").matches; };
    function isOpen() { return html.classList.contains("n69open"); }
    function open(focusFirst) { clearTimeout(closeT); if (!desk()) return; if (!isOpen()) { panel.hidden = false; html.classList.add("n69open"); trig.setAttribute("aria-expanded", "true"); words(panel); }
      if (focusFirst && links[0]) links[0].focus({ preventScroll: true }); }
    function close(back) { clearTimeout(openT); if (!isOpen()) return; html.classList.remove("n69open"); trig.setAttribute("aria-expanded", "false"); if (back) trig.focus({ preventScroll: true }); }
    function later() { clearTimeout(closeT); closeT = setTimeout(function () { close(false); }, 280); }
    function show(a) { var s = a.getAttribute("data-img"); links.forEach(function (l) { l.classList.toggle("cur", l === a); }); if (!s) return;
      var on = imgs[cur]; if (on.getAttribute("src") === s) return; var nx = imgs[1 - cur];
      nx.onload = function () { nx.classList.add("on"); on.classList.remove("on"); cur = 1 - cur; };
      nx.setAttribute("src", s); if (nx.complete && nx.naturalWidth) nx.onload();
      var n = a.querySelector(".n69n"); if (cap && n) cap.textContent = n.textContent; }
    /* warm the photographs once the page is quiet, so the first change is not a wait */
    (window.requestIdleCallback || setTimeout)(function () { links.forEach(function (a) { var s = a.getAttribute("data-img"); if (s) { var i = new Image(); i.decoding = "async"; i.src = s; } }); }, { timeout: 4000 });
    trig.addEventListener("pointerenter", function (e) { if (e.pointerType !== "mouse") return; clearTimeout(closeT); openT = setTimeout(function () { open(false); }, 90); });
    trig.addEventListener("pointerleave", function (e) { if (e.pointerType !== "mouse") return; clearTimeout(openT); later(); });
    /* the header's empty band between the button and the panel counts as the menu, so a slow move down never closes it */
    var hdr = trig.closest("header");
    if (hdr) { hdr.addEventListener("pointermove", function (e) { if (e.pointerType !== "mouse" || !isOpen()) return; var c = e.target.closest("a,button");
        if (c && c !== trig) { if (!closeT) later(); } else { clearTimeout(closeT); closeT = 0; } });
      hdr.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse" && isOpen()) later(); }); }
    panel.addEventListener("pointerenter", function () { clearTimeout(closeT); closeT = 0; });
    panel.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") later(); });
    trig.addEventListener("click", function (e) { e.preventDefault(); clearTimeout(openT); isOpen() ? close(false) : open(false); });
    trig.addEventListener("keydown", function (e) { if (e.key === "ArrowDown" || ((e.key === "Enter" || e.key === " ") && !isOpen())) { e.preventDefault(); open(true); } });
    veil.addEventListener("click", function () { close(false); });
    links.forEach(function (a, i) {
      a.addEventListener("pointerenter", function () { show(a); }); a.addEventListener("focus", function () { show(a); });
      a.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); var n = links[(i + (e.key === "ArrowDown" ? 1 : links.length - 1)) % links.length]; n.focus(); } });
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && isOpen()) { e.preventDefault(); close(true); } });
    panel.addEventListener("focusout", function (e) { if (e.relatedTarget && !panel.contains(e.relatedTarget) && e.relatedTarget !== trig) close(false); });
    addEventListener("resize", function () { if (!desk()) close(false); });
    new MutationObserver(function () { words(panel); }).observe(html, { attributes: true, attributeFilter: ["data-lang"] });
  }
  /* the phone sheet: the Jewellery row (the sheet is built by the page's own menu script, so wait for it) */
  var tries = 0;
  (function place() {
    var grid = document.querySelector("#menu .m14grid"), src = document.getElementById("n69mt");
    if (!grid || !src) { if (++tries < 80) setTimeout(place, 150); return; }
    if (grid.querySelector(".n69m")) return;
    var box = document.createElement("div"); box.innerHTML = src.innerHTML; var m = box.firstElementChild; grid.insertBefore(m, grid.firstChild);
    var b = m.querySelector(".n69mb"), p = m.querySelector(".n69mp");
    b.addEventListener("click", function () { var o = b.getAttribute("aria-expanded") !== "true"; b.setAttribute("aria-expanded", o ? "true" : "false"); p.hidden = !o; if (o) p.scrollIntoView({ block: "nearest", behavior: "smooth" }); });
    words(m); new MutationObserver(function () { words(m); }).observe(html, { attributes: true, attributeFilter: ["data-lang"] });
  })();
})();
`;
