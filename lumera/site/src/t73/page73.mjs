/* /test73/: test72 (the stable reference) with the house's refinements of 18 Dec 2026 ("SILAVU — TEST73: customer
   experience refinement and Jewellery Guide redesign"). test72 is built from the same parts, unchanged (parts72).
   1. VOW: the floating card that covered the panther's face on a phone is gone. Choosing the ring (the point on the
      stone: click, tap, Enter or Space) turns the slogan's own place (right of the panther on a computer, below it on
      a phone) into VOW's presentation, in 400 ms; the close control, Escape, or the ring again turn it back. Hover only
      marks the ring, so a click can no longer close what a hover opened. "Enquire about VOW" names VOW in the
      enquiry's "Your selection" and at the head of the message; the reader's own words are kept. The film, its place,
      the blink, the scroll and the photograph are not touched.
   2. The journey stays in this preview: the home's links to the collection, pieces, designer and about pages lead to
      test73's own copies of them (post73), and the guide's links to /guide73/, which returns here.
   3. The builder: see FIX73 below. */
import fs from "node:fs";
import path from "node:path";
import { menu73 } from "./menu73.mjs";
import { col73, CSS_COL73 } from "./col73.mjs";
import { inqHead, inqBody, inqS1, inqLinks, inqNav, inqNavJs } from "./inq73.mjs";
import { buildHome } from "../t71/page71.mjs";
import { parts72 } from "../t72/page72.mjs";

const SUB = "test73", GUIDE = "guide73";
/* VOW, as the house's own card already describes it (test68): an oval diamond solitaire, in yellow gold */
const VOW = {
  desc: ["An oval diamond solitaire.", "סוליטר יהלום אובלי."],
  matK: ["Material", "חומר"], mat: ["Yellow gold", "זהב צהוב"],
  price: ["Price on request", "מחיר לפי פנייה"],
  go: ["Enquire about VOW", "פנייה לגבי VOW"],
  close: ["Close VOW", "סגירת VOW"],
};

export async function preview73({ hEn, hHe, outDir, root }) {
  /* the exact wrist the sizing guide measured (?wx=, e.g. 18.5 or 22) travels with the enquiry as it is; the builder
     previews whole centimetres 15–20 only when the reader chose one (?wrist=), nothing is rounded for them */
  const builderExtra = must => {
    must('let L = null, timer = 0;', 'try { const qx = Math.round(+new URLSearchParams(location.search).get("wx") * 10) / 10; if (qx >= 10 && qx <= 30) D.wristExact = qx; } catch (e) {}\nlet L = null, timer = 0;');
    must('[T("Wrist size", "מידת פרק היד"), D.wristSet ? T(`${D.wrist} cm (wrist circumference)`, `${D.wrist} ס״מ (היקף פרק היד)`) : T("Not sure yet, happy to be guided", "עדיין לא ידועה, אשמח להכוונה")]',
      '[T("Wrist size", "מידת פרק היד"), D.wristExact && (!D.wristSet || D.wristExact !== D.wrist) ? T(`${D.wristExact} cm (wrist circumference, measured)` + (D.wristSet ? ` · previewed at ${D.wrist} cm` : (D.wristExact < 15 || D.wristExact > 20 ? " · made to measure" : "")), `${D.wristExact} ס״מ (היקף פרק היד, נמדד)` + (D.wristSet ? ` · ההדמיה מוצגת ב־${D.wrist} ס״מ` : (D.wristExact < 15 || D.wristExact > 20 ? " · בהתאמה אישית" : ""))) : D.wristSet ? T(`${D.wrist} cm (wrist circumference)`, `${D.wrist} ס״מ (היקף פרק היד)`) : T("Not sure yet, happy to be guided", "עדיין לא ידועה, אשמח להכוונה")]');
    /* the saved design card and its file name carry the exact measurement, never the size the builder previews */
    must('if (D.wristSet) cols.push([T("WRIST", "פרק יד"), UP(`${D.wrist} ${T("cm", "ס״מ")}`)]);',
      'if (D.wristExact || D.wristSet) cols.push([T("WRIST", "פרק יד"), UP(`${D.wristExact || D.wrist} ${T("cm", "ס״מ")}`)]);');
    must('${D.wristSet ? "-wrist" + D.wrist + "cm" : ""}.jpg`', '${D.wristExact || D.wristSet ? "-wrist" + String(D.wristExact || D.wrist).replace(".", "-") + "cm" : ""}.jpg`');
  };
  const p = parts72({ outDir, root, sub: SUB, dir: "d73", builderExtra, guide: he => he ? GUIDE + "/he/bracelet-size/" : GUIDE + "/bracelet-size/" });
  const htmlExtra = (h0, out) => {
    let h = p.htmlExtra(h0, out);
    const he = /\/he\/index\.html$/.test(out), must = (a, b) => { if (h.split(a).length !== 2) throw new Error("test73: page: " + a.slice(0, 60)); h = h.replace(a, b); };
    const T = ([e, x]) => he ? x : e, D = ([e, x]) => `data-en="${e}" data-he="${x}"`;
    /* the journey stays here: collection, pieces, designer, about (copied by post73) and the guide preview */
    h = h.split('test69/').join(SUB + '/').split('href="guide/').join('href="' + GUIDE + '/');
    /* VOW: the point on the stone opens the presentation in the slogan's place; its old card and line are retired */
    must('aria-expanded="false" aria-controls="v68card"', 'aria-expanded="false" aria-controls="vow73"');
    must('<a class="q54go q59go" href="#concierge">', `<div class="vow73" id="vow73" role="region" aria-label="VOW" hidden>
<button type="button" class="vow73x" aria-label="${T(VOW.close)}" ${D(VOW.close).replace(/data-(en|he)=/g, "data-aria-$1=")}><i aria-hidden="true"></i></button>
<h3 class="vow73n">VOW</h3>
<p class="vow73d" ${D(VOW.desc)}>${T(VOW.desc)}</p>
<p class="vow73m"><span class="vow73mk" ${D(VOW.matK)}>${T(VOW.matK)}</span><span class="vow73mv" ${D(VOW.mat)}>${T(VOW.mat)}</span></p>
<p class="vow73p" ${D(VOW.price)}>${T(VOW.price)}</p>
<a class="vow73go" href="#concierge"><span ${D(VOW.go)}>${T(VOW.go)}</span><svg viewBox="0 0 22 10" aria-hidden="true"><path d="M0 5h21M16.5 .8 21 5l-4.5 4.2"/></svg></a>
</div>
<a class="q54go q59go" href="#concierge">`);
    /* the old card no longer opens: no hover opening (the conflict), the point toggles the presentation instead */
    must('  if (fine) {\n    var enter = function ()', '  if (false) {\n    var enter = function ()');
    must('hot.addEventListener("click", function (e) { e.preventDefault(); set(!open); });', 'hot.addEventListener("click", function (e) { e.preventDefault(); if (window.__vow73) window.__vow73.toggle(); });');
    must('</body>', `<script>${vowJs()}</script>\n</body>`);
    /* the exact measurement in the wrist row, the "Your design" card and the link back to the guide */
    must('wb ? (wb.firstChild ? wb.firstChild.textContent : "").trim() + " " + T("cm", "ס״מ") : T("Optional", "לא חובה");',
      'wb ? (function (v, x) { return x && String(x) !== v ? x + " " + T("cm", "ס״מ") + " · " + T("shown at ", "מוצג ב־") + v : v + " " + T("cm", "ס״מ"); })((wb.firstChild ? wb.firstChild.textContent : "").trim(), window.__d21 && window.__d21.D && window.__d21.D.wristExact) : (window.__d21 && window.__d21.D && window.__d21.D.wristExact ? window.__d21.D.wristExact + " " + T("cm", "ס״מ") + " · " + T("made to measure", "בהתאמה אישית") : T("Optional", "לא חובה"));');
    must('wrist: d && d.D && d.D.wristSet ? d.D.wrist : 0 };', 'wrist: d && d.D ? (d.D.wristExact || (d.D.wristSet ? d.D.wrist : 0)) : 0 };');
    must('(d && d.wristSet ? "&w=" + d.wrist : "")', '(d && (d.wristExact || d.wristSet) ? "&w=" + (d.wristExact || d.wrist) : "")');
    /* a size the builder does not preview (custom=1): straight to the enquiry, the exact measurement in it */
    must('</body>', `<script>(function () { var q = new URLSearchParams(location.search); if (q.get("custom") !== "1" || !q.get("wx")) return; var n = 0;
  (function go() { var d = window.__d21, b = document.getElementById("d21-enq"), r = document.getElementById("d21-r1"); if (d && d.D && b && r && /\\d/.test(r.textContent)) { setTimeout(function () { b.click(); }, 300); return; } if (++n < 120) setTimeout(go, 250); })(); })();</script>\n</body>`);
    /* P0 (QA 20 Dec): the builder without WebGL (its picture fallback) keeps the design and the wrist like the 3D one:
       the poster no longer covers the chosen picture, the design and wrist arrive from the URL, the wrist row is there,
       and the enquiry names the exact measurement */
    must('if (sec.classList.contains("ph31on")) return; sec.classList.add("ph31on");',
      'if (sec.classList.contains("ph31on")) return; sec.classList.add("ph31on"); var css73 = document.createElement("style"); css73.textContent = ".ph31on .p48{display:none!important}.fb73note{position:absolute;z-index:3;left:50%;transform:translateX(-50%);bottom:14px;width:min(92%,560px);margin:0;text-align:center;font-size:12px;line-height:1.45;color:rgba(255,255,255,.6);text-wrap:balance;pointer-events:none}html body section#build.d21.acc32s.ph31on .b32stage .ph31{object-fit:contain!important;object-position:50% 55%!important;top:clamp(84px,9vw,118px)!important;bottom:auto!important;height:calc(100% - clamp(84px,9vw,118px))!important}"; document.head.appendChild(css73);');
    /* never left loading or blank: if the 3D script did not arrive (its library blocked, the connection lost), the builder
       opens as its picture version, which keeps every choice and the inquiry. The page's load event waits for that script,
       so by then it has either started or failed; a hung request is caught by a timer once the builder is on screen */
    must('if (!window.WebGLRenderingContext) fallback();',
      'if (!window.WebGLRenderingContext) fallback();\n  var late73 = function () { if (!window.__d21Wake && !window.__d21) fallback(); }, ms73 = document.querySelector(\'script[src$="d73/design21.js"]\'); if (ms73) ms73.addEventListener("error", fallback);\n  if (document.readyState === "complete") late73(); else addEventListener("load", late73);\n  if ("IntersectionObserver" in window) { var io73 = new IntersectionObserver(function (es) { if (!es[0].isIntersecting) return; io73.disconnect(); setTimeout(late73, 15000); }); io73.observe(sec); }');
    /* the picture version says, quietly, what its picture shows */
    must('(wait && wait.parentNode || sec).insertBefore(img, wait && wait.nextSibling);',
      '(wait && wait.parentNode || sec).insertBefore(img, wait && wait.nextSibling); var nt73 = document.createElement("p"); nt73.className = "fb73note"; img.parentNode.insertBefore(nt73, img.nextSibling); var say73 = function () { nt73.textContent = T("Illustrative image. Stone size and wrist are kept with your design.", "תמונה להמחשה. גודל האבן ומידת פרק היד נשמרים בעיצוב שלכם."); }; say73(); new MutationObserver(say73).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); if (wait) wait.style.display = "none";');
    must('var last = "", S = { cut: "round", base: 3, metal: "white" }, img',
      'var last = "", S = { cut: "round", base: 3, metal: "white" }, FD = { pattern: [{ cut: "round", size: "M" }], base: 3, grad: 0, metal: "white", preset: "", wrist: 17, wristSet: false, wristExact: 0 };\n    try { var q73 = new URLSearchParams(location.search), d73 = (q73.get("d") || "").split("_"); if (d73.length >= 4) { var c73 = d73[0].split(".")[0].split("-")[0]; if (CUTS.some(function (c) { return c[0] === c73; })) S.cut = c73; var b73 = +d73[1]; if ([2.5, 3, 3.5, 4].indexOf(b73) >= 0) S.base = b73; if (MET.some(function (m) { return m[0] === d73[3]; })) S.metal = d73[3]; }\n      var w73 = Math.round(+q73.get("wrist")); if (w73 >= 15 && w73 <= 20) { FD.wrist = w73; FD.wristSet = true; } var x73 = Math.round(+q73.get("wx") * 10) / 10; if (x73 >= 10 && x73 <= 30) FD.wristExact = x73; } catch (e) {}\n    window.__d21f = { D: FD };\n    var img');
    must('var mn = document.getElementById("d21-metalName");',
      'FD.pattern = [{ cut: S.cut, size: "M" }]; FD.base = S.base; FD.metal = S.metal; var wr73 = document.getElementById("d21-wrist"); if (wr73) wr73.innerHTML = [15, 16, 17, 18, 19, 20].map(function (v) { return \'<button type="button" data-w="\' + v + \'" aria-pressed="\' + (FD.wristSet && FD.wrist === v) + \'">\' + v + "</button>"; }).join("");\n      var mn = document.getElementById("d21-metalName");');
    must('var b = e.target.closest("#d21-cuts button, #d21-base button, #d21-metals button"); if (!b) return;',
      'var b = e.target.closest("#d21-cuts button, #d21-base button, #d21-metals button, #d21-wrist button"); if (!b) return; if (b.hasAttribute("data-w")) { FD.wrist = +b.getAttribute("data-w"); FD.wristSet = true; draw(); return; }');
    must('last = T("I would like to talk about this design:", "אשמח לדבר על העיצוב הזה:") + "\\n" + sum.textContent;',
      'var wx73 = FD.wristExact && (!FD.wristSet || FD.wristExact !== FD.wrist) ? T(FD.wristExact + " cm (wrist circumference, measured)" + (FD.wristSet ? " · previewed at " + FD.wrist + " cm" : (FD.wristExact < 15 || FD.wristExact > 20 ? " · made to measure" : "")), FD.wristExact + " ס״מ (היקף פרק היד, נמדד)" + (FD.wristSet ? " · ההדמיה מוצגת ב־" + FD.wrist + " ס״מ" : (FD.wristExact < 15 || FD.wristExact > 20 ? " · בהתאמה אישית" : ""))) : FD.wristSet ? T(FD.wrist + " cm (wrist circumference)", FD.wrist + " ס״מ (היקף פרק היד)") : T("Not sure yet, happy to be guided", "עדיין לא ידועה, אשמח להכוונה");\n        last = T("I would like to talk about this design:", "אשמח לדבר על העיצוב הזה:") + "\\n" + sum.textContent + "\\n" + T("Wrist size", "מידת פרק היד") + ": " + wx73;');
    /* the guide link and the "Your design" card read the fallback's design too */
    h = h.split('var d = window.__d21 && window.__d21.D; if (!d) return "";').join('var d = (window.__d21 || window.__d21f) && (window.__d21 || window.__d21f).D; if (!d) return "";')
      .split("var c = code(), d = window.__d21 && window.__d21.D;").join("var c = code(), d = (window.__d21 || window.__d21f) && (window.__d21 || window.__d21f).D;")
      .split("window.__d21 && window.__d21.D && window.__d21.D.wristExact ? window.__d21.D.wristExact").join("(window.__d21 || window.__d21f) && (window.__d21 || window.__d21f).D && (window.__d21 || window.__d21f).D.wristExact ? (window.__d21 || window.__d21f).D.wristExact");
    must('ph33 = sec && sec.classList.contains("b33fb") && sec.querySelector("img.ph31");', 'ph33 = sec && (sec.classList.contains("b33fb") || sec.classList.contains("ph31on")) && sec.querySelector("img.ph31");');
    must('wrist: d && d.D ? (d.D.wristExact || (d.D.wristSet ? d.D.wrist : 0)) : 0 };', 'wrist: (function (x) { return x ? (x.wristExact || (x.wristSet ? x.wrist : 0)) : 0; })((d && d.D) || (window.__d21f && window.__d21f.D)) };');
    must('v = function (k) { var x = document.getElementById("b32-" + k + "-v"); return x ? x.textContent.trim() : ""; };',
      'v = function (k) { var x = document.getElementById("b32-" + k + "-v"), t = x ? x.textContent.trim() : ""; if (t) return t; var y = document.querySelector({ shape: "#d21-cuts [aria-pressed=true] span", size: "#d21-base [aria-pressed=true]", metal: "#d21-metalName" }[k]); return y ? y.textContent.trim() + (k === "size" ? " " + T("mm", "מ״מ") : "") : ""; };\n    var F = (window.__d21 && window.__d21.D) || (window.__d21f && window.__d21f.D) || {}, wl = F.wristExact && (!F.wristSet || F.wristExact !== F.wrist) ? T(F.wristExact + " cm (wrist circumference, measured)" + (F.wristSet ? " · previewed at " + F.wrist + " cm" : (F.wristExact < 15 || F.wristExact > 20 ? " · made to measure" : "")), F.wristExact + " ס״מ (היקף פרק היד, נמדד)" + (F.wristSet ? " · ההדמיה מוצגת ב־" + F.wrist + " ס״מ" : (F.wristExact < 15 || F.wristExact > 20 ? " · בהתאמה אישית" : ""))) : F.wristSet ? T(F.wrist + " cm (wrist circumference)", F.wrist + " ס״מ (היקף פרק היד)") : T("Not sure yet, happy to be guided", "עדיין לא ידועה, אשמח להכוונה");');
    must('[T("Metal", "מתכת"), v("metal")]].map(function (r) {', '[T("Metal", "מתכת"), v("metal")], [T("Wrist size", "מידת פרק היד"), wl]].map(function (r) {');
    /* performance (PSI 20 Dec, measured): the status-bar colour sampler read a video frame back every 300 ms from the
       first moment (about 580 ms of main thread in the first 6 s on a throttled phone); it starts 2.5 s after load and
       samples every second. The full-screen gallery's own pictures load when it first opens, not with the page. */
    must('timer = setTimeout(sample, 300);', 'timer = setTimeout(sample, 1000);');
    must('function check() { var t = atTop();', 'function check() { if (!window.__ready73) return; var t = atTop();');
    must('v.addEventListener("playing", check); check();', 'v.addEventListener("playing", check); var go73 = function () { setTimeout(function () { window.__ready73 = 1; check(); }, 2500); }; if (document.readyState === "complete") go73(); else addEventListener("load", go73);');
    { const a = h.indexOf('<div class="n42fs"'), ft = h.indexOf('<div class="n42ft"', a), b = h.indexOf("</div>", ft); if (a < 0 || ft < 0 || b < 0) throw new Error("test73: n42fs");
      h = h.slice(0, ft) + h.slice(ft, b).replace(/<img src="/g, '<img data-s73="').replace(/ srcset="/g, ' data-ss73="') + h.slice(b);
      must('</body>', `<script>(function(){var f=document.querySelector(".n42fs");if(!f)return;var done=0;function on(){if(done||(f.hidden&&!f.classList.contains("open")))return;done=1;[].forEach.call(f.querySelectorAll("img[data-s73]"),function(i){if(i.getAttribute("data-ss73"))i.setAttribute("srcset",i.getAttribute("data-ss73"));i.setAttribute("src",i.getAttribute("data-s73"))})}new MutationObserver(on).observe(f,{attributes:true,attributeFilter:["class","hidden"]});document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest(".n42c"))on()},true)})();</script>\n</body>`); }
    /* the gallery's pictures are buttons, and stay buttons for assistive technology (no list roles over them) */
    h = h.replace(/(<button class="n42c[^"]*"[^>]*?) role="listitem"/g, "$1").replace('<div class="n42t" role="list">', '<div class="n42t">');
    /* no font is fetched from fonts.gstatic.com on this page: its preconnect goes */
    h = h.replace('<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n', "").replace('<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>', "");
    /* performance (trace, 20 Dec): the 3D emblem below the fold was built during page load (its geometry ~230 ms in a
       microtask, its first render ~470 ms of GPU commit) because "near" reached 120% of a screen beyond the viewport;
       it now starts as its section comes into view (the reader still pausing first), the flat emblem shown until then */
    must('new IntersectionObserver(function (es) { nearK = es[0].isIntersecting; arm(); }, { rootMargin: "120% 0px" }).observe(host);',
      'new IntersectionObserver(function (es) { nearK = es[0].isIntersecting; arm(); }, { rootMargin: "0px 0px 15% 0px" }).observe(host);');
    /* smoothness (scroll profile, 20 Dec): the campaign carousel forced layout three times a frame (scrollLeft write,
       then offsetLeft and 16 getBoundingClientRect reads) while on screen; positions only change on resize, so after its
       entrance (2.5 s) they are measured once and reused. Same centres, same motion. */
    must('function span() { return clones[0].offsetLeft - cards[0].offsetLeft; }',
      'var span73 = 0, geo73 = null, on73 = 0, pos73 = -1; addEventListener("resize", function () { span73 = 0; geo73 = null; }); track.addEventListener("scroll", function () { pos73 = track.scrollLeft; }, { passive: true });\n  function span() { return span73 || (span73 = clones[0].offsetLeft - cards[0].offsetLeft); }');
    must('if (px) { carry -= px; track.scrollLeft += px; } }', 'if (px) { carry -= px; if (pos73 < 0) pos73 = track.scrollLeft; pos73 += px; track.scrollLeft = pos73; } }');
    must('var s = span(); if (s > 0 && track.scrollLeft >= s) track.scrollLeft -= s; else if (track.scrollLeft <= 0 && held) track.scrollLeft += s;',
      'var s = span(), x73 = pos73 >= 0 ? pos73 : track.scrollLeft; if (s > 0 && x73 >= s) { pos73 = x73 - s; track.scrollLeft = pos73; } else if (x73 <= 0 && held) { pos73 = x73 + s; track.scrollLeft = pos73; }');
    must('var rs = all.map(function (c) { return c.getBoundingClientRect(); });',
      'var now73 = performance.now(); if (!on73) on73 = now73; var sl73 = pos73 >= 0 ? pos73 : track.scrollLeft, rs;\n    if (geo73 && now73 - on73 > 2500) rs = geo73.map(function (g) { var l = g[0] - sl73; return { left: l, right: l + g[1], width: g[1] }; });\n    else { rs = all.map(function (c) { return c.getBoundingClientRect(); }); if (now73 - on73 > 2500) geo73 = rs.map(function (r) { return [r.left + sl73, r.width]; }); }');
    /* the 3D emblem's first appearance: built in three steps with breaks between them (geometry; renderer and light;
       shaders compiled off the main thread where the browser can), its canvas shown only when it can draw at once */
    must('geo.center(); var S = 1 / 1000; geo.scale(S, S, S); geo.computeVertexNormals();',
      'geo.center(); var S = 1 / 1000; geo.scale(S, S, S); geo.computeVertexNormals();\n    setTimeout(function () {');
    must('var pm = new T.PMREMGenerator(r); scene.environment = pm.fromScene(studio, .02).texture; pm.dispose();\n    var gold = new T.MeshStandardMaterial({ color: 0xebe7df',
      'setTimeout(function () {\n    var pm = new T.PMREMGenerator(r); scene.environment = pm.fromScene(studio, .02).texture; pm.dispose();\n    var gold = new T.MeshStandardMaterial({ color: 0xebe7df');
    must('host.classList.add("gl"); host.insertBefore(cv, host.firstChild);', 'var show73 = function () { host.classList.add("gl"); host.insertBefore(cv, host.firstChild); size(); go(); };');
    must('new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis) { size(); last = 0; go(); } }).observe(host);\n    go();\n  }',
      'new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis && cv.parentNode) { size(); last = 0; go(); } }).observe(host);\n    setTimeout(function () { if (r.compileAsync) r.compileAsync(scene, cam).then(show73, show73); else show73(); }, 0);\n    }, 0); }, 0);\n  }');
    /* P0: one active selection in the enquiry */
    must('</body>', `<script>${selJs(he)}</script>\n</body>`);
    /* the emblem where WebGL exists in name only (turned off, or refused by the device): the flat symbol simply stays,
       with no script error */
    must('var r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: "high-performance" });',
      'var r; try { r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: "high-performance" }); } catch (e73) { return; }');
    /* the emblem now sits near the top of the section, just under the first screen on a phone: it is not built during
       the page's load (that work would land on the first seconds), only once the reader has begun to scroll */
    must('new IntersectionObserver(function (es) { nearK = es[0].isIntersecting; arm(); }, { rootMargin: "0px 0px 15% 0px" }).observe(host);',
      'new IntersectionObserver(function (es) { nearK = es[0].isIntersecting; if (scrollY > 2) arm(); }, { rootMargin: "0px 0px 15% 0px" }).observe(host);');
    /* the hero's two films (the house, 21 Dec 2026, option B): Desert plays once, then Lumiere. The second film used to
       be asked for on Desert's "playing" event, which on a real network had already fired before this script ran, so
       the order depended on a race. Now it is asked for on purpose: in Desert's last five seconds, only when Desert is
       buffered to its end, is playing on screen and the tab is in front. If Lumiere is not ready when Desert ends,
       Desert plays again and the crossfade waits for its next ending, as before. */
    must('a.addEventListener("playing", ask);',
      'a.addEventListener("timeupdate", function () { if (asked || cur !== 0 || a.paused || document.hidden) return; var d = a.duration; if (!d || !isFinite(d)) return; var r = hero.getBoundingClientRect(); if (r.bottom <= 0 || r.top >= innerHeight) return;\n    var buf = a.buffered.length ? a.buffered.end(a.buffered.length - 1) : 0; if (d - a.currentTime <= 5 && buf >= d - .3) ask(); });');
    /* the opening film (the house, 22 Dec 2026): Desert is retired until there is a better one; the Lumiere film plays
       alone, on a loop, with no effect added. Its own files as they were made (1080×2338 for phones, 1920×1080 and
       2560×1440 for computers), its first frame as the still, and the sequence that joined the two films is not run */
    { const ALT = ["A woman in a black silk dress wears the SILAVU SOUL necklace, the ICON ring and the MOMENT bracelet", "אישה בשמלת משי שחורה עונדת את שרשרת SILAVU SOUL, טבעת ICON וצמיד MOMENT"];
      const swap = (a, b) => { if (!h.includes(a)) throw new Error("test73: hero: " + a); h = h.split(a).join(b); };
      swap('data-src="v/hero-desire4k.mp4" data-src-m="v68/desert-v.mp4" data-src-m-lite="v/hero-desire4k-720.mp4" data-src-4k="v/hero-desire4k-4k.mp4"',
        'data-src="v41/lumiere41-1080.mp4" data-src-m="v41/lumiere41-v.mp4" data-src-m-lite="v41/lumiere41-v.mp4" data-src-4k="v41/lumiere41-1440.mp4"');
      swap("v68/desert-v-poster.jpg", "v41/lumiere41-v-poster.jpg");
      swap("img/hero-desire4k-1600.jpg", "v41/lumiere41-1600.jpg"); swap("img/hero-desire4k-1920.jpg", "v41/lumiere41-1920.jpg");
      h = h.replace(/(<img class="hv" id="heroimg"[^>]*?) alt="[^"]*" data-alt-he="[^"]*"/, (m, a) => `${a} alt="${ALT[he ? 1 : 0]}" data-alt-en="${ALT[0]}" data-alt-he="${ALT[1]}"`);
      must('var b = document.createElement("video"); b.className = "hv2";', 'return; /* one film */ var b = document.createElement("video"); b.className = "hv2";');
      must('<a class="h13tag rv late d4" href="#build"><span class="k" data-en="In the film" data-he="בסרט">In the film</span><b data-en="The tennis line" data-he="צמיד הטניס">The tennis line</b><span class="k" data-en="Round brilliant diamonds" data-he="יהלומי בריליאנט עגולים">Round brilliant diamonds</span></a>'.replace(/>In the film</, he ? ">בסרט<" : ">In the film<").replace(/>The tennis line</, he ? ">צמיד הטניס<" : ">The tennis line<").replace(/>Round brilliant diamonds</, he ? ">יהלומי בריליאנט עגולים<" : ">Round brilliant diamonds<"),
        `<a class="h13tag rv late d4" href="#collection"><span class="k" data-en="In the film" data-he="בסרט">${he ? "בסרט" : "In the film"}</span><b data-en="The SILAVU signature" data-he="חתימת SILAVU">${he ? "חתימת SILAVU" : "The SILAVU signature"}</b><span class="k" data-en="SOUL · ICON · MOMENT" data-he="SOUL · ICON · MOMENT">SOUL · ICON · MOMENT</span></a>`);
    }
    /* phones (21 Dec 2026): the panther sequence's still opening is shorter. Its first 28 frames (the ring alone, before
       the panther begins to show) took about 35% of a screen of scrolling and now take 6%; every frame is still drawn,
       and from the reveal on the film advances at the same pace as before, forward and back. The section is shorter
       by the same amount (CSS73). Computers are not touched. */
    must('target = reduce ? 1 : span > 0 ? Math.min(1, Math.max(0, (-r.top - off) / span)) : 1;',
      'target = reduce ? 1 : span > 0 ? Math.min(1, Math.max(0, (-r.top - off) / span)) : 1; if (phone && !reduce) target = target < .0324 ? target / .0324 * .164 : .164 + (target - .0324) * .836 / .9676;');
    /* the floating "Book a private viewing" steps aside while the same invitation is on screen in the page itself
       (the panther's and VOW's own buttons, the footer's), and returns a moment after it has left */
    must('</body>', `<script id="fab73js">(function(){var fab=document.getElementById("fab");if(!fab)return;var S='#pan54 .q54go,#pan54 .v68go,#end .f13cta,#enquire .f13cta,#collection .c73ctl',off=false,t=0,raf=0;
function seen(e){var r=e.getBoundingClientRect();if(r.width<2||r.height<2||r.bottom<8||r.top>innerHeight-8)return false;for(var n=e;n&&n.nodeType===1&&n!==document.body;n=n.parentElement){var c=getComputedStyle(n);if(c.display==="none"||c.visibility==="hidden"||+c.opacity<.35)return false}return true}
function check(){raf=0;var on=[].some.call(document.querySelectorAll(S),seen);if(on){clearTimeout(t);t=0;if(!off){off=true;document.body.classList.add("fab73off")}}else if(off&&!t)t=setTimeout(function(){t=0;off=false;document.body.classList.remove("fab73off")},280)}
function kick(){if(!raf)raf=requestAnimationFrame(check)}addEventListener("scroll",kick,{passive:true});addEventListener("resize",kick);document.addEventListener("transitionend",kick,true);setInterval(function(){if(fab.offsetParent!==null||off)kick()},500);kick()})();</script>\n</body>`);
    /* inquiry integrity: the entry's intent and product are kept and sent (inq73.mjs) */
    must('</head>', inqHead() + '</head>');
    must('</body>', inqBody() + '\n</body>');
    /* the Collections sky (the house, 22 Dec 2026: "in all the background around, passing over it is nice", but over the
       collection it drew customers away). The threads live on the empty sky only, softer than the engine's own; over the
       cards, the categories, the links and the words the pointer leaves the sky and what was drawn fades within half a second */
    must('S = []; var n = Math.round(W * H / (hover ? 1100 : 1500));', 'S = []; var n = Math.round(W * H / (hover ? 1570 : 2140));');
    must('a = Math.min(1, s.a * tw + s.lit * .6), r = s.r * (1 + s.lit * .9);', 'a = Math.min(1, s.a * tw + s.lit * .4 * calm), r = s.r * (1 + s.lit * .6 * calm);');
    must('g.clearRect(0, 0, W, H);\n    var R = 88,', 'g.clearRect(0, 0, W, H); calm += ((P.on ? 1 : 0) - calm) * Math.min(1, dt * (P.on ? 5 : 7)); if (!P.on && calm < .02) { chain.length = 0; M.length = 0; Hd.x = -1; Hd.a = 0; }\n    var R = 88,');
    must('TINT = ["255,250,242"', 'calm = 0, TINT = ["255,250,242"');
    must('g.globalAlpha = f * (pass ? .75 : .1);', 'g.globalAlpha = calm * f * (pass ? .55 : .06);');
    must('g.globalAlpha = ff * .6;', 'g.globalAlpha = calm * ff * .45;');
    must('(.55 * Hd.a)', '(.4 * calm * Hd.a)');
    must('g.globalAlpha = .5 * Hd.a;', 'g.globalAlpha = .35 * calm * Hd.a;');
    must('if (Math.random() < dt * 9) M.push', 'if (P.on && Math.random() < dt * 4) M.push');
    must('g.globalAlpha = (1 - mo.l / mo.m) * .6;', 'g.globalAlpha = calm * (1 - mo.l / mo.m) * .45;');
    must('P.y = e.clientY - r.top; P.on = true; });\n    sec.addEventListener("pointerleave"', 'P.y = e.clientY - r.top; P.on = !held(e); });\n    sec.addEventListener("pointerleave"');
    must('  if (hover) {\n    sec.addEventListener("pointermove", function (e) { if (e.pointerType !== "mouse") return; var r = sec.', '  /* the collection\'s own ground: the row of cards with its gaps, the categories, links, buttons and words */\n  function held(e) { if (e.target.closest && e.target.closest("a,button,h2,p,.c16nav")) return true;\n    var c = sec.querySelectorAll(".c14card"), a = c[0] && c[0].getBoundingClientRect(), z = c[0] && c[c.length - 1].getBoundingClientRect(), x = e.clientX, y = e.clientY;\n    return !!a && x > Math.min(a.left, z.left) - 12 && x < Math.max(a.right, z.right) + 12 && y > a.top - 12 && y < a.bottom + 12; }\n  if (hover) {\n    sec.addEventListener("pointermove", function (e) { if (e.pointerType !== "mouse") return; var r = sec.');
    h = col73(h, he);
    h = menu73(h, he);
    return h; };
  const cssExtra = parts => { const out = p.cssExtra(parts).map(c => c.split('href="test69/').join('href="' + SUB + '/'));
    out[out.length - 1] += CSS73 + CSS_COL73; return out; };
  /* arriving on #build (a link, the guide's return), the page's own jump honours the builder's margin, so its title is
     not under the sticky header; other anchors land as before */
  const s1Extra = s => { s = inqS1(p.s1Extra(s)); const a = 'window.scrollTo({top:Math.max(0,scrollY+t.getBoundingClientRect().top),left:0,behavior:"instant"})';
    if (s.split(a).length !== 2) throw new Error("test73: s1 hash jump"); return s.replace(a, 'window.scrollTo({top:Math.max(0,scrollY+t.getBoundingClientRect().top-("build"===t.id?parseFloat(getComputedStyle(t).scrollMarginTop)||0:0)),left:0,behavior:"instant"})'); };
  return buildHome({ hEn, hHe, outDir, root, sub: SUB, prefix: "site73", s1Extra, htmlExtra, cssExtra });
}

/* the presentation's behaviour; the enquiry is told about VOW in the selection it already shows and in the message */
function vowJs() { return `(function () {
  var sec = document.getElementById("pan54"), t = sec && sec.querySelector(".q54t"), v = document.getElementById("vow73"); if (!t || !v) return;
  var ov = sec.querySelector(".v68"), hot = sec.querySelector(".v68hot"), x = v.querySelector(".vow73x"), go = v.querySelector(".vow73go"), on = false, tm = 0;
  var he = function () { return document.documentElement.lang === "he"; }, T = function (a, b) { return he() ? b : a; };
  var rm = matchMedia("(prefers-reduced-motion: reduce)");
  function set(o, focus) { if (o === on) return; on = o; clearTimeout(tm);
    if (o) { v.hidden = false; void v.offsetWidth; t.classList.add("vow73on"); if (ov) ov.classList.add("open"); if (focus) setTimeout(function () { x.focus({ preventScroll: true }); }, rm.matches ? 0 : 200); }
    else { t.classList.remove("vow73on"); if (ov) ov.classList.remove("open"); tm = setTimeout(function () { if (!on) v.hidden = true; }, rm.matches ? 0 : 420); if (focus && hot) hot.focus({ preventScroll: true }); }
    if (hot) hot.setAttribute("aria-expanded", String(o)); }
  window.__vow73 = { toggle: function () { set(!on, true); }, open: function () { set(true, true); }, close: function () { set(false, false); } };
  x.addEventListener("click", function () { set(false, true); });
  addEventListener("keydown", function (e) { if (on && e.key === "Escape") set(false, true); });
  /* the panther leaves (scrolled past, or not yet settled): the slogan returns */
  new MutationObserver(function () { if (on && !sec.classList.contains("lit")) set(false, false); }).observe(sec, { attributes: true, attributeFilter: ["class"] });
  /* the enquiry: VOW in "Your selection" (the box the form already has) and at the head of the message */
  var LINE = function () { return T("VOW · An oval diamond solitaire · Yellow gold", "VOW · סוליטר יהלום אובלי · זהב צהוב"); };
  var HEAD = /^(?:I would like to [ei]nquire about VOW:|אשמח לפנות לגבי VOW:)\\n(?:[^\\n]+(?:\\n|$))?/;
  var shot = "";
  function crop() { try { var cv = sec.querySelector("canvas"), r = hot.getBoundingClientRect(), c = cv.getBoundingClientRect(), k = cv.width / c.width;
      var w = r.width * 2.4, hh = r.height * 1.5, sx = (r.left - c.left + r.width / 2 - w / 2) * k, sy = (r.top - c.top + r.height / 2 - hh / 2) * k, o = document.createElement("canvas");
      o.width = 320; o.height = Math.round(320 * hh / w); o.getContext("2d").drawImage(cv, Math.max(0, sx), Math.max(0, sy), w * k, hh * k, 0, 0, o.width, o.height); return o.toDataURL("image/jpeg", .86); } catch (e) { return ""; } }
  function paintSel() { var cs = document.getElementById("csel"), ci = document.getElementById("cselImg"), ct = document.getElementById("cselTxt"); if (!cs || !ct) return;
    ct.textContent = LINE(); if (ci && shot) { ci.src = shot; ci.alt = "VOW"; ci.hidden = false; } cs.hidden = false; }
  function choose() { window.__vow73sel = 1; window.__piece33 = 1; try { sessionStorage.removeItem("silavu-sel"); } catch (e) {} shot = shot || crop();
    var chip = document.querySelector('#cform .want [data-en="A piece from the collection"]'); if (chip && chip.getAttribute("aria-checked") !== "true") chip.click();
    paintSel();
    var m = document.getElementById("fMsg"); if (m) { var own = m.value.replace(HEAD, "").replace(/(?:^|\\n)(?:I would like to talk about this design:|אשמח לדבר על העיצוב הזה:)\\n(?:[^\\n]+(?:\\n|$))*/, "\\n").replace(/^\\n+/, "").replace(/\\n{3,}/g, "\\n\\n"), head = T("I would like to enquire about VOW:", "אשמח לפנות לגבי VOW:") + "\\n" + T("An oval diamond solitaire, in yellow gold.", "סוליטר יהלום אובלי, בזהב צהוב.");
      m.value = head + (own ? "\\n\\n" + own : ""); m.dispatchEvent(new Event("input", { bubbles: true })); } }
  go.addEventListener("click", choose);
  /* the selection follows the language; "Edit selection" brings the reader back to VOW; "Remove" forgets it */
  new MutationObserver(function () { if (window.__vow73sel) { var ct = document.getElementById("cselTxt"); if (ct && /^VOW/.test(ct.textContent)) ct.textContent = LINE(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  document.addEventListener("click", function (e) { if (!window.__vow73sel || !e.target.closest) return; var ct = document.getElementById("cselTxt"); if (!ct || !/^VOW/.test(ct.textContent)) { window.__vow73sel = 0; return; }
    if (e.target.closest("#cselEdit") || (e.target.closest(".ctx32e") && document.querySelector(".ctx32.prod"))) { e.preventDefault(); e.stopImmediatePropagation(); sec.scrollIntoView({ behavior: rm.matches ? "auto" : "smooth" }); setTimeout(function () { set(true, true); }, rm.matches ? 50 : 900); }
    else if (e.target.closest("#cselClear")) window.__vow73sel = 0; }, true);
})();`; }

const CSS73 = `
/* phones: the panther section is shorter by its still opening (the scroll is remapped in the page script) */
@media (max-width:760px){html body #pan54{height:301svh!important}}
html body.fab73off #fab{opacity:0!important;visibility:hidden!important;pointer-events:none!important;transition:opacity .2s ease,visibility 0s linear .2s!important}
/* the enquiry's intro (owner, 20 Dec, on a real iPhone: "We'll take care / of the rest."): the block was shrink-wrapped
   to its widest child, the letter-spaced "PRIVATE CONCIERGE" label (187px), which left the sentence 28px of slack; any
   difference in how a phone sets the type wrapped it. The block now takes the whole column, so each sentence has its line. */
@media (max-width:999px){html body #enquire #concierge .cbody > div:first-child{width:100%!important;max-width:none!important;justify-self:stretch!important}}
/* found in Safari's engine (WebKit 26): with text-wrap:pretty a paragraph that is exactly as wide as its longest line has
   its last line broken again ("We'll take care / of the rest."). The two sentences already have their own line break, so
   this paragraph takes the full width and plain wrapping. */
html body #enquire #concierge p.fine[data-en^="Tell us"]{text-wrap:wrap!important;width:100%!important;max-width:none!important;justify-self:stretch!important}

/* FIX73, the builder at every width (measured 360–1920 px, EN/HE):
   - 900–1279 px: the three option columns were too narrow (metal cut off, wrist sizes on top of each other): the shape
     takes its own row, size and metal share the next;
   - metal names that do not fit on one line take two, instead of running into each other (761–1439 px);
   - a number and its unit stay on one line (stone sizes, 900–1439 px; the stone-size heading);
   - arriving at the builder (#build, the guide's return, "Edit design") the title clears the sticky header */
@media (max-width:899px){html body section#build.d21.acc32s{scroll-margin-top:28px!important}}
@media (min-width:761px) and (max-width:899px){html body section#build.d21.acc32s #d21-wrist{grid-template-columns:repeat(3,minmax(0,1fr))!important;row-gap:4px}}
@media (max-width:380px){html body section#build.d21.acc32s #d21-wrist button{column-gap:2px!important;letter-spacing:.06em!important}}
@media (max-width:1599px){
html body section#build.d21.acc32s #d21-metals button{grid-template-columns:minmax(0,1fr)!important;align-content:start}
html body section#build.d21.acc32s #d21-metals button span{white-space:normal!important;text-wrap:balance;line-height:1.4!important;max-width:100%;text-align:center}
}
@media (min-width:900px) and (max-width:1279px){
html body section#build.d21.acc32s.v44c .b32acc{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;row-gap:22px}
html body section#build.d21.acc32s.v44c .b32i[data-k="shape"]{grid-column:1/-1!important;border-left:0!important;border-right:0!important}
html body section#build.d21.acc32s.v44c .b32i[data-k="size"]{border-left:0!important;border-right:0!important}
html body section#build.d21.acc32s.v44c .b32i[data-k="wrist"]{flex-direction:column!important;align-items:center!important;gap:14px!important}
html body section#build.d21.acc32s.v44c .b32i[data-k="wrist"] .b32in{flex-direction:column;align-items:center;gap:12px!important;text-align:center}
html body section#build.d21.acc32s.v44c #d21-wrist{flex:0 0 auto;width:min(100%,440px)}
html body section#build.d21.acc32s.v44c .b32i .b32h{white-space:nowrap}
}
@media (min-width:1280px) and (max-width:1439px){
html:not([dir="rtl"]) body section#build.d21.acc32s #d21-base button{column-gap:7px!important}
}
/* test73: VOW in the slogan's place */
#pan54 .v68card,#pan54 .v68line{display:none!important}
#pan54 .v68hot{cursor:pointer}
@media (hover:hover) and (pointer:fine){#pan54 .v68.ready .v68hot:hover .v68dot{transform:scale(1.35);box-shadow:0 0 0 6px rgba(233,207,152,.16)}}
#pan54 .v68dot{transition:transform .2s cubic-bezier(.2,.8,.2,1),box-shadow .2s ease}
#pan54 .v68hot:focus-visible{outline:1px solid #e9cf98;outline-offset:4px;border-radius:50%}
#pan54 .q54t>.q59sig,#pan54 .q54t>h2,#pan54 .q54t>.q54go{transition:opacity .38s cubic-bezier(.2,.8,.2,1),transform .38s cubic-bezier(.2,.8,.2,1),visibility 0s linear 0s}
#pan54 .q54t.vow73on>.q59sig,#pan54 .q54t.vow73on>h2,#pan54 .q54t.vow73on>.q54go{opacity:0!important;transform:translateY(-10px)!important;visibility:hidden;pointer-events:none;transition:opacity .3s cubic-bezier(.2,.8,.2,1),transform .3s cubic-bezier(.2,.8,.2,1),visibility 0s linear .3s}
#pan54 .vow73{position:absolute;left:0;right:0;top:0;margin-inline:auto;max-width:440px;display:flex;flex-direction:column;align-items:center;text-align:center;padding:4px 20px 0;opacity:0;transform:translateY(12px);transition:opacity .42s cubic-bezier(.2,.8,.2,1),transform .42s cubic-bezier(.2,.8,.2,1);pointer-events:none;z-index:3}
#pan54 .q54t.vow73on .vow73{opacity:1;transform:none;pointer-events:auto;transition-delay:.08s}
#pan54 .vow73[hidden]{display:none}
#pan54 .vow73n{margin:0;font:300 40px/1 Jost,sans-serif;letter-spacing:.34em;padding-inline-start:.34em;color:#f3ede2}
#pan54 .vow73d{margin:16px 0 0;font:300 17px/1.5 Jost,sans-serif;color:rgba(243,237,226,.82);max-width:30ch}
#pan54 .vow73m{margin:14px 0 0;display:flex;gap:12px;align-items:baseline;justify-content:center;font:300 14px/1.4 Jost,sans-serif;color:#f3ede2}
#pan54 .vow73mk{font-size:10.5px;letter-spacing:.24em;text-transform:uppercase;color:#c9a878}
#pan54 .vow73p{margin:10px 0 0;font:400 10.5px/1.4 Jost,sans-serif;letter-spacing:.26em;text-transform:uppercase;color:rgba(243,237,226,.62)}
#pan54 .vow73go{margin-top:20px;display:inline-flex;align-items:center;gap:14px;min-height:46px;padding:0 26px;border:1px solid rgba(201,168,120,.55);border-radius:999px;color:#f3ede2;text-decoration:none;font:400 11px/1 Jost,sans-serif;letter-spacing:.26em;text-transform:uppercase;transition:background-color .2s ease,border-color .2s ease}
#pan54 .vow73go svg{width:22px;height:10px;fill:none;stroke:currentColor;stroke-width:1}
#pan54 .vow73go:hover{background:rgba(201,168,120,.12);border-color:rgba(201,168,120,.9)}
#pan54 .vow73go:active{transform:scale(.97)}
#pan54 .vow73go:focus-visible,#pan54 .vow73x:focus-visible{outline:1px solid #e9cf98;outline-offset:3px}
#pan54 .vow73x{position:absolute;top:-6px;inset-inline-end:6px;width:44px;height:44px;border:0;background:none;padding:0;cursor:pointer;color:rgba(243,237,226,.7);transition:color .15s ease}
#pan54 .vow73x:hover{color:#f3ede2}
#pan54 .vow73x i,#pan54 .vow73x i::after{position:absolute;left:14px;top:21px;width:16px;height:1px;background:currentColor;transform:rotate(45deg)}
#pan54 .vow73x i::after{content:"";left:0;top:0;transform:rotate(90deg)}
html[data-ns] #pan54 .vow73n{letter-spacing:.34em!important;font-family:Jost,sans-serif!important}
html[dir="rtl"] #pan54 .vow73go svg{transform:scaleX(-1)}
html[data-ns] #pan54 .vow73d,html[data-ns] #pan54 .vow73m,html[data-ns] #pan54 .vow73go{font-family:Heebo,Jost,sans-serif}
html[data-ns] #pan54 .vow73mk,html[data-ns] #pan54 .vow73p,html[data-ns] #pan54 .vow73go{letter-spacing:.04em}
@media (max-width:760px){#pan54 .vow73n{font-size:28px}#pan54 .vow73d{font-size:15px;margin-top:10px}#pan54 .vow73m{margin-top:10px}#pan54 .vow73go{margin-top:16px}#pan54 .vow73x{top:-12px;inset-inline-end:4px}}
@media (prefers-reduced-motion:reduce){#pan54 .vow73,#pan54 .q54t>*{transition-duration:.01s!important;transform:none!important}}
`;

/* the pages around the home, as test73's own: test69's collection, pieces, designer and about pages, copied with
   their links pointing here (their own files are untouched), so a reader never falls back into test69 */
export async function post73({ outDir, root }) {
  const from = path.join(outDir, "test69"), to = path.join(outDir, SUB);
  const skip = new Set([path.join(from, "index.html"), path.join(from, "he", "index.html")]);
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  let n = 0;
  for (const f of walk(from)) { if (skip.has(f)) continue; const rel = path.relative(from, f), dst = path.join(to, rel);
    if (/^(?:he[\\/])?(?:site7\d|x71|s1)\.[^\\/]+$/.test(rel)) continue; /* test73's own home files are never replaced */
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    if (/\.(html|js|css|json)$/.test(f)) { let x = fs.readFileSync(f, "utf8").split("test69/").join(SUB + "/").replace(/(href="(?:\.\.\/)+)guide\//g, "$1" + GUIDE + "/");
      if (f.endsWith(".html")) { x = menu73(x, /^he[\\/]/.test(rel)); x = x.split("?for=viewing&piece=").join("?for=piece&piece=").split("?for=viewing&amp;piece=").join("?for=piece&amp;piece="); x = shop73(x, rel.replace(/\\/g, "/"), /^he[\\/]/.test(rel)); x = inqNav(inqLinks(x)); } else x = inqNavJs(x); fs.writeFileSync(dst, x); }
    else fs.copyFileSync(f, dst); n++; }
  console.log(`test73: ${n} files of the pages around the home, as test73's own`);
  /* first render (LCP investigation, 20 Dec): the home's inline first-screen CSS loses what cannot render before the full
     stylesheet arrives, and the knot mask is written with only the escapes it needs; the picture is unchanged */
  for (const f of ["index.html", "he/index.html"]) { const fp = path.join(outDir, SUB, f); if (fs.existsSync(fp)) { const a = fs.readFileSync(fp, "utf8"), cm = a.match(/href="test73\/(site73\.[0-9a-f]+\.css)"/), full = cm && fs.existsSync(path.join(outDir, SUB, cm[1])) ? fs.readFileSync(path.join(outDir, SUB, cm[1]), "utf8") : "", b = full ? lean73(a, full) : a; fs.writeFileSync(fp, b); console.log(`test73: ${f} first-screen CSS ${a.length} -> ${b.length} bytes`); } }
  const { buildGuide73 } = await import("./guide73.mjs"); buildGuide73({ outDir, root });
  /* American English across test73 and guide73 (words only; URLs and identifiers untouched) */
  /* Hebrew labels that live in the shared engine (d68, used by earlier versions and never edited): test73's own builder
     script renames them as it reads them: rose gold is זהב ורוד, baguette is בגט */
  /* three.js r169 for the builder comes from the site itself (public/vendor/three-0.169.0, unmodified, MIT), not from a
     CDN: the import map is read against the page's own address, the preload list against the page's base (the root) */
  for (const [rel, up] of [["index.html", "../"], ["he/index.html", "../../"]]) { const f = path.join(outDir, SUB, rel), cdn = "https://cdn.jsdelivr.net/npm/three@0.169.0/"; let x = fs.readFileSync(f, "utf8");
    const im = x.match(/<script type="importmap">[^<]*<\/script>/); if (!im || im[0].split(cdn).length !== 3) throw new Error("test73: import map in " + rel);
    x = x.replace(im[0], im[0].split(cdn).join(up + "vendor/three-0.169.0/")).split(cdn).join("vendor/three-0.169.0/");
    if (x.includes("cdn.jsdelivr.net")) throw new Error("test73: a CDN address is left in " + rel);
    if (![path.join(root, "public"), path.join(root, "lumera", "site", "public"), outDir].some((d) => fs.existsSync(path.join(d, "vendor", "three-0.169.0", "build", "three.module.min.js")))) throw new Error("test73: vendor/three-0.169.0 is missing (public/vendor): root " + root);
    fs.writeFileSync(f, x); }
  { const f = path.join(outDir, "d73", "design21.js"); let d = fs.readFileSync(f, "utf8");
    const a1 = 'import { createStudio, layout, CUTS, METALS, CUT_INFO } from "../d68/engine.js";', a2 = "cutName, metalName, metalShort,";
    if (d.split(a1).length !== 2 || d.split(a2).length !== 2) throw new Error("test73: builder imports");
    if (d.split("async function start() {\n  try {").length !== 2) throw new Error("test73: builder start");
    d = d.replace("async function start() {\n  try {", "async function start() {\n  if (window.__d21f) return; /* test73: the picture version already opened */\n  try {");
    d = d.replace(a2, "cutName as cutName0, metalName as metalName0, metalShort as metalShort0,").replace(a1, a1 + '\nconst he73 = (f) => (...a) => { const s = f(...a); return typeof s === "string" ? s.replace("זהב אדום", "זהב ורוד").replace(/^אדום$/, "ורוד").replace("באגט", "בגט") : s; };\nconst cutName = he73(cutName0), metalName = he73(metalName0), metalShort = he73(metalShort0);\nimport { CUT_NAMES as CN73 } from "../d68/engine.js";\ntry { METALS.rose.he = "זהב ורוד"; CN73.baguette[1] = "בגט"; } catch (e) {}');
    fs.writeFileSync(f, d); }
  { const { editDir } = await import("./edit73.mjs"); console.log(`test73: editorial corrections in ${editDir(path.join(outDir, SUB))} files of test73, ${editDir(path.join(outDir, "guide73"))} of guide73, ${editDir(path.join(outDir, "d73"))} of the builder`); }
  { const { usDir } = await import("./us73.mjs"); console.log(`test73: American English in ${usDir(path.join(outDir, SUB))} files of test73, ${usDir(path.join(outDir, "guide73"))} of guide73`); }
  { const { postDir } = await import("./edit73.mjs"); console.log(`test73: approved wording in ${postDir(path.join(outDir, SUB))} files of test73, ${postDir(path.join(outDir, "guide73"))} of guide73, ${postDir(path.join(outDir, "d73"))} of the builder`); }
  /* the language menu, the social channels, the menu refinements, and the Arabic pages (final73.mjs) */
  { const { final73 } = await import("./final73.mjs"); await final73({ outDir, root }); }
}

/* one active selection: the bracelet, VOW or a piece from the collection, never two at once; the customer's own words stay */
function selJs(he) { return `(function () {
  var VH = /^(?:I would like to [ei]nquire about VOW:|אשמח לפנות לגבי VOW:)\\n(?:[^\\n]+(?:\\n|$))?/, he = function () { return document.documentElement.getAttribute("data-lang") === "he"; };
  var PIECES = ["aura", "blush", "cadence", "knot", "pave", "promise", "ring"];
  function kept() { try { return JSON.parse(sessionStorage.getItem("silavu-sel") || "null"); } catch (e) { return null; } }
  window.addEventListener("click", function (e) { if (!e.target.closest) return;
    if (e.target.closest("#d21-enq")) { var cs = document.getElementById("csel"), ci = document.getElementById("cselImg"), m = document.getElementById("fMsg"), k = kept();
      if (window.__vow73sel || (k && k.k === "piece")) { window.__vow73sel = 0; try { sessionStorage.removeItem("silavu-sel"); } catch (x) {} if (cs) cs.hidden = true; if (ci) { ci.hidden = true; ci.removeAttribute("src"); } }
      if (m && VH.test(m.value)) { m.value = m.value.replace(VH, "").replace(/^\\n+/, ""); m.dispatchEvent(new Event("input", { bubbles: true })); } return; }
    var ed = e.target.closest("#cselEdit") || (e.target.closest(".ctx32e") && document.querySelector(".ctx32.prod"));
    if (ed && !window.__vow73sel) { var k2 = kept(); if (!k2 || k2.k !== "piece") return; var mm = /SILAVU\\s+(\\w+)/.exec(k2.p || ""), id = mm && mm[1].toLowerCase();
      e.preventDefault(); e.stopImmediatePropagation(); location.href = "test73/" + (he() ? "he/" : "") + (id && PIECES.indexOf(id) >= 0 ? "pieces/" + id + "/" : "jewellery/"); } }, true);
  /* a piece's own enquiry is an enquiry, not a private viewing */
  if (/[?&]for=bespoke/.test(location.search)) setTimeout(function () { var c = document.querySelector('#cform .want [data-en="Bespoke commission"]'); if (c && c.getAttribute("aria-checked") !== "true") c.click(); }, 700);
  if (/[?&]for=piece/.test(location.search)) setTimeout(function () { var c = document.querySelector('#cform .want [data-en="A piece from the collection"]'); if (c && c.getAttribute("aria-checked") !== "true") c.click(); }, 700);
})();`; }

/* the catalogue and the ring pages (QA 20 Dec): a single or double result sits centred; the closing invitation fits the
   category (the bracelet designer for bracelets, a made-to-order piece otherwise); ring pages offer "Find my ring size" */
function shop73(x, rel, he) {
  const T = (e, h) => he ? h : e;
  if (/(?:^|\/)jewellery\/(?:icon|blush|promise)[^/]*\/index\.html$/.test(rel)) {
    x = x.replace(/(<a [^>]*href="((?:\.\.\/)*)test73\/(?:he\/)?\?for=piece&(?:amp;)?piece=[^"]*"[^>]*>[\s\S]*?<\/a>)/, (m, a, pre) =>
      `${a}<a class="rs73" href="${pre}guide73/${he ? "he/" : ""}ring-size/" data-en="Find my ring size" data-he="מצאו את מידת הטבעת">${T("Find my ring size", "מצאו את מידת הטבעת")}</a>`);
    x = x.replace("</head>", `<style>.rs73{display:inline-flex;align-items:center;min-height:44px;margin-inline-start:18px;color:#e3c993;font-size:.8rem;letter-spacing:.08em;text-underline-offset:4px}</style></head>`);
  }
  if (/(?:^|\/)jewellery\/index\.html$/.test(rel)) {
    x = x.replace("</head>", `<style>.spgrid[data-n="1"]{grid-template-columns:minmax(0,440px)!important;justify-content:center}@media (min-width:900px){.spgrid[data-n="2"]{grid-template-columns:repeat(2,minmax(0,420px))!important;justify-content:center}}</style></head>`);
    x = x.replace("</body>", `<script>(function(){var g=document.querySelector(".spgrid"),mk=document.querySelector(".mk14");if(!g&&!mk)return;
var he=function(){return document.documentElement.getAttribute("data-lang")==="he"||document.documentElement.lang==="he"};
var p=mk&&mk.querySelector("p"),a=mk&&mk.querySelector(".mka .btn.solid"),P0=p&&[p.getAttribute("data-en"),p.getAttribute("data-he")],A0=a&&[a.getAttribute("data-en"),a.getAttribute("data-he"),a.getAttribute("href")];
var P1=["Tell us the stone, the metal and the size, and we will make it for you by hand.","ספרו לנו על האבן, המתכת והמידה, ואנחנו ניצור אותו בשבילכם בעבודת יד."],A1=["Request a bespoke piece","בקשה לתכשיט בהתאמה אישית"];
function run(){if(g){var n=[].filter.call(g.children,function(k){return getComputedStyle(k).display!=="none"}).length;g.setAttribute("data-n",String(n))}
 if(!p||!a)return;var c=new URLSearchParams(location.search).get("c")||"",br=!c||c==="bracelets"||c==="tennis",P=br?P0:P1,A=br?A0:A1.concat([A0[2].replace(/#build$/,"?for=bespoke#concierge")]);
 p.setAttribute("data-en",P[0]);p.setAttribute("data-he",P[1]);p.textContent=he()?P[1]:P[0];a.setAttribute("data-en",A[0]);a.setAttribute("data-he",A[1]);a.textContent=he()?A[1]:A[0];a.setAttribute("href",A[2])}
run();if(g)new MutationObserver(run).observe(g,{subtree:true,attributes:true,attributeFilter:["style","class","hidden"]});addEventListener("popstate",run);document.addEventListener("click",function(){setTimeout(run,60)});})();</script>\n</body>`);
  }
  return x;
}

/* the inline first-screen CSS: rules whose every selector names only elements placed after the full stylesheet's link
   (those render only once it has loaded, and it holds every rule) go; data-URI SVGs keep only the escapes CSS needs */
function lean73(h, full) {
  const N = x => x.replace(/\s+/g, ""), F = N(full);
  const b = h.indexOf("<body"), l = h.search(/<link rel="stylesheet" href="test73\/site73\.[0-9a-f]+\.css">/); if (b < 0 || l < 0) return h;
  const before = new Set([...h.slice(0, l).matchAll(/\sid="([^"]+)"/g)].map(m => m[1])), after = new Set([...h.slice(l).matchAll(/\sid="([^"]+)"/g)].map(m => m[1]).filter(x => !before.has(x)));
  const late = sel => sel.split(",").every(p => { const ids = [...p.matchAll(/#([A-Za-z][\w-]*)/g)].map(m => m[1]); return ids.length && ids.every(i => after.has(i)); });
  const split = c => { const out = []; let d = 0, st = 0, q = ""; for (let i = 0; i < c.length; i++) { const ch = c[i];
    if (q) { if (ch === q && c[i - 1] !== "\\") q = ""; continue; } if (ch === '"' || ch === "'") { q = ch; continue; }
    if (ch === "{") d++; else if (ch === "}") { d--; if (!d) { out.push(c.slice(st, i + 1)); st = i + 1; } } } if (st < c.length) out.push(c.slice(st)); return out; };
  const prune = c => split(c).map(r => { const k = r.indexOf("{"); if (k < 0) return r; const sel = r.slice(0, k).trim();
    if (/^@media/.test(sel)) { const inner = prune(r.slice(k + 1, -1)); return inner.trim() ? r.slice(0, k + 1) + inner + "}" : ""; }
    if (sel.startsWith("@")) return r; return late(sel) && F.includes(N(r)) ? "" : r; }).join("");
  const svg = u => { let x; try { x = decodeURIComponent(u); } catch (e) { return null; } return x.replace(/%/g, "%25").replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E").replace(/"/g, "'").replace(/\s+/g, " "); };
  const head = h.slice(0, b).replace(/<style>([\s\S]*?)<\/style>/g, (m, c) => "<style>" + prune(c).replace(/url\("data:image\/svg\+xml;utf8,([^"]*)"\)/g, (mm, u) => { const v = svg(u); return v && v.length < u.length ? 'url("data:image/svg+xml;utf8,' + v + '")' : mm; }) + "</style>");
  return head + h.slice(b);
}
