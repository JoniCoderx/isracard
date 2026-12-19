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
      '[T("Wrist size", "מידת פרק היד"), D.wristExact && (!D.wristSet || D.wristExact !== D.wrist) ? T(`${D.wristExact} cm (wrist circumference, measured)` + (D.wristSet ? ` · previewed at ${D.wrist} cm` : (D.wristExact < 15 || D.wristExact > 20 ? " · made to measure" : "")), `${D.wristExact} ס״מ (היקף פרק היד, נמדד)` + (D.wristSet ? ` · מוצג בבונה ב־${D.wrist} ס״מ` : (D.wristExact < 15 || D.wristExact > 20 ? " · בהתאמה אישית" : ""))) : D.wristSet ? T(`${D.wrist} cm (wrist circumference)`, `${D.wrist} ס״מ (היקף פרק היד)`) : T("Not sure yet, happy to be guided", "עדיין לא ידועה, אשמח להכוונה")]');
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
    h = menu73(h, he);
    return h; };
  const cssExtra = parts => { const out = p.cssExtra(parts).map(c => c.split('href="test69/').join('href="' + SUB + '/'));
    out[out.length - 1] += CSS73; return out; };
  /* arriving on #build (a link, the guide's return), the page's own jump honours the builder's margin, so its title is
     not under the sticky header; other anchors land as before */
  const s1Extra = s => { s = p.s1Extra(s); const a = 'window.scrollTo({top:Math.max(0,scrollY+t.getBoundingClientRect().top),left:0,behavior:"instant"})';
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
  var HEAD = /^(?:I would like to enquire about VOW:|אשמח לפנות לגבי VOW:)\\n(?:[^\\n]+(?:\\n|$))?/;
  var shot = "";
  function crop() { try { var cv = sec.querySelector("canvas"), r = hot.getBoundingClientRect(), c = cv.getBoundingClientRect(), k = cv.width / c.width;
      var w = r.width * 2.4, hh = r.height * 1.5, sx = (r.left - c.left + r.width / 2 - w / 2) * k, sy = (r.top - c.top + r.height / 2 - hh / 2) * k, o = document.createElement("canvas");
      o.width = 320; o.height = Math.round(320 * hh / w); o.getContext("2d").drawImage(cv, Math.max(0, sx), Math.max(0, sy), w * k, hh * k, 0, 0, o.width, o.height); return o.toDataURL("image/jpeg", .86); } catch (e) { return ""; } }
  function paintSel() { var cs = document.getElementById("csel"), ci = document.getElementById("cselImg"), ct = document.getElementById("cselTxt"); if (!cs || !ct) return;
    ct.textContent = LINE(); if (ci && shot) { ci.src = shot; ci.alt = "VOW"; ci.hidden = false; } cs.hidden = false; }
  function choose() { window.__vow73sel = 1; shot = shot || crop();
    var chip = document.querySelector('#cform .want [data-en="A piece from the collection"]'); if (chip && chip.getAttribute("aria-checked") !== "true") chip.click();
    paintSel();
    var m = document.getElementById("fMsg"); if (m) { var own = m.value.replace(HEAD, "").replace(/^\\n+/, ""), head = T("I would like to enquire about VOW:", "אשמח לפנות לגבי VOW:") + "\\n" + T("An oval diamond solitaire, in yellow gold.", "סוליטר יהלום אובלי, בזהב צהוב.");
      m.value = head + (own ? "\\n\\n" + own : ""); m.dispatchEvent(new Event("input", { bubbles: true })); } }
  go.addEventListener("click", choose);
  /* the selection follows the language; "Edit selection" brings the reader back to VOW; "Remove" forgets it */
  new MutationObserver(function () { if (window.__vow73sel) { var ct = document.getElementById("cselTxt"); if (ct && /^VOW/.test(ct.textContent)) ct.textContent = LINE(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  document.addEventListener("click", function (e) { if (!window.__vow73sel || !e.target.closest) return; var ct = document.getElementById("cselTxt"); if (!ct || !/^VOW/.test(ct.textContent)) { window.__vow73sel = 0; return; }
    if (e.target.closest("#cselEdit") || (e.target.closest(".ctx32e") && document.querySelector(".ctx32.prod"))) { e.preventDefault(); e.stopImmediatePropagation(); sec.scrollIntoView({ behavior: rm.matches ? "auto" : "smooth" }); setTimeout(function () { set(true, true); }, rm.matches ? 50 : 900); }
    else if (e.target.closest("#cselClear")) window.__vow73sel = 0; }, true);
})();`; }

const CSS73 = `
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
      if (f.endsWith(".html")) x = menu73(x, /^he[\\/]/.test(rel)); fs.writeFileSync(dst, x); }
    else fs.copyFileSync(f, dst); n++; }
  console.log(`test73: ${n} files of the pages around the home, as test73's own`);
  const { buildGuide73 } = await import("./guide73.mjs"); buildGuide73({ outDir, root });
}
