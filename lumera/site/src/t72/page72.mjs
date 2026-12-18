/* /test72/: test71 (the stable reference) with the wrist size in the builder and the diamond-origin correction (the
   house, 18 Dec 2026: "SILAVU offers BOTH natural and lab-grown diamonds … Do not introduce a diamond-origin selector
   in the builder. Do not silently assign an origin to customer enquiries without selection." and "Add WRIST SIZE as the
   fourth configuration option, following Metal. 15–20 cm … Allow customers to proceed without knowing their size.
   Distinguish wrist circumference from finished bracelet length.")
   What already existed and is reused, not rewritten:
   - the builder's wrist state (D.wrist, 15–20 cm) and its selector (#d21-wrist), hidden until now with its group;
   - the geometry: d68/engine.js lays the line out to (wrist + 1.5) cm, so the stones and their count already follow
     the wrist; nothing new about manufacturing is stated anywhere (the count is not shown, as before);
   - ?wrist=15…20 from the Jewellery Guide's bracelet sizer, which now also counts as the reader's choice.
   Added: whether a size was chosen (D.wristSet). Until one is, the bracelet is shown at 17 cm as before, no size is
   marked, the enquiry says the size is not known yet, and the saved card shows the three choices it showed before. */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { buildHome } from "../t71/page71.mjs";

/* test72's changes as parts, so a later preview can start from them (test73); test72 itself uses them unchanged */
export function parts72({ outDir, root, sub = "test72", dir = "d72", guide: guideOf = null, builderExtra = null }) {
  /* the origin: the old builder's default line said "Lab-grown" for everyone; no origin unless one is chosen */
  const s1Extra = s => { const must = (a, b) => { if (s.split(a).length !== 2) throw new Error("test72: s1: " + a.slice(0, 50)); s = s.replace(a, b); };
    must('window.__build={origin:"lab",ct:6,', 'window.__build={ct:6,');
    must('function Ve(e){return Se(Fe[e].en)||Fe[e].he}', 'function Ve(e){return Fe[e]?Se(Fe[e].en)||Fe[e].he:""}');
    must('+" · "+Ve(e.origin)+" · "+Ne(e.metal)', '+(e.origin?" · "+Ve(e.origin):"")+" · "+Ne(e.metal)');
    /* the try-on's line names a wrist only when the reader chose one in the builder (never the old 17 cm default) */
    must('function ft(){var e=window.__build||{};return{cut:e.cut,origin:e.origin,ct:e.ct,metal:e.metal,wrist:e.wrist}}', 'function ft(){var e=window.__build||{},d=window.__d21&&window.__d21.D;return{cut:e.cut,origin:e.origin,ct:e.ct,metal:e.metal,wrist:d&&d.wristSet?d.wrist:void 0}}');
    must('i((t.wrist||17)+" cm")', '(t.wrist?i(t.wrist+" cm"):"")');
    must('+" · "+n(e.wrist+" cm")+', '+(function(){var d=window.__d21&&window.__d21.D;return d&&d.wristSet?" · "+n(d.wrist+" cm"):""})()+');
    return s; };
  /* the builder's own file, with the wrist chosen or not */
  const builder = () => {
    const src = [path.join(outDir, "d69", "design21.js"), path.join(root, "public", "d69", "design21.js")].find(f => fs.existsSync(f));
    if (!src) throw new Error("test72: d69/design21.js not found");
    let s = fs.readFileSync(src, "utf8"); const must = (a, b) => { if (s.split(a).length !== 2) throw new Error("test72: design21: " + a.slice(0, 60)); s = s.replace(a, b); };
    must('metal: "white", wrist: 17, preset: "classic" };', 'metal: "white", wrist: 17, wristSet: false, preset: "classic" };');
    must('if (qw >= 15 && qw <= 20) D.wrist = qw;', 'if (qw >= 15 && qw <= 20) { D.wrist = qw; D.wristSet = true; }');
    /* the design the reader had when they opened the sizing guide, handed back with the wrist it measured:
       ?d=<cut-size.cut-size…>_<stone mm>_<graduation>_<metal>_<preset>, every part checked */
    must('let L = null, timer = 0;', 'try { const qd = new URLSearchParams(location.search).get("d"); if (qd && /^[\\w.\\-]{1,200}$/.test(qd)) { const [pat = "", base, grad, metal, preset = ""] = qd.split("_");\n  const P = pat.split(".").map((x) => { const [cut, size] = x.split("-"); return { cut, size }; }).filter((x) => CUTS.includes(x.cut) && /^[SML]$/.test(x.size));\n  if (P.length && P.length <= 24) D.pattern = P; if ([2.5, 3, 3.5, 4].includes(+base)) D.base = +base; if (+grad >= 0 && +grad <= 100) D.grad = +grad;\n  if (METALS[metal]) { D.metal = metal; st.setMetal(metal); } D.preset = PRESETS.some((x) => x.id === preset) ? preset : ""; D.sel = 0; const g = $("#grad"); if (g) g.value = D.grad; } } catch (e) {}\nlet L = null, timer = 0;');
    must('seg($("#wrist"), [15, 16, 17, 18, 19, 20], D.wrist, (v) => v, (v) => { D.wrist = v; rebuild(); });',
      'seg($("#wrist"), [15, 16, 17, 18, 19, 20], D.wristSet ? D.wrist : null, (v) => v, (v) => { D.wrist = v; D.wristSet = true; rebuild(); });');
    /* the enquiry: the wrist as measured, or that it is not known yet */
    must('[T("Metal", "מתכת"), metalName(D.metal)]]); };',
      '[T("Metal", "מתכת"), metalName(D.metal)], [T("Wrist size", "מידת פרק היד"), D.wristSet ? T(`${D.wrist} cm (wrist circumference)`, `${D.wrist} ס״מ (היקף פרק היד)`) : T("Not sure yet, happy to be guided", "עדיין לא ידועה, אשמח להכוונה")]]); };');
    /* a design summary kept from an earlier visit (the form keeps its draft) is replaced, not stacked under the new one,
       so the enquiry never carries an old wrist or stone; the reader's own words after it are kept */
    must('own = own.slice(lastSum.length).replace(/^\\n+/, "");', 'own = own.slice(lastSum.length).replace(/^\\n+/, ""); own = own.replace(/^(?:I would like to talk about this design:|אשמח לדבר על העיצוב הזה:)\\n(?:[^\\n]*: [^\\n]*(?:\\n|$))*/, "").replace(/^\\n+/, "");');
    /* the saved card: a fourth column only when a size was chosen */
    must('[T("METAL", "מתכת"), UP(metalName(D.metal))]];\n  if (he) cols.reverse();\n  cols.forEach(([k, v], i) => { const cx = W0 / 2 + (i - 1) * 480;',
      '[T("METAL", "מתכת"), UP(metalName(D.metal))]]; if (D.wristSet) cols.push([T("WRIST", "פרק יד"), UP(`${D.wrist} ${T("cm", "ס״מ")}`)]); const GAP = cols.length === 4 ? 360 : 480, MID = (cols.length - 1) / 2; if (he) cols.reverse(); cols.forEach(([k, v], i) => { const cx = W0 / 2 + (i - MID) * GAP;');
    must('x.fillText(k, cx, 1772);\n    x.fillStyle = ink; x.font = `300 38px ${F}, sans-serif`;', 'x.fillText(k, cx, 1772);\n    x.fillStyle = ink; x.font = `300 ${cols.length === 4 ? 32 : 38}px ${F}, sans-serif`;');
    must('[-240, 240].forEach((o) => x.fillRect(W0 / 2 + o - .75, 1746, 1.5, 92));', '(cols.length === 4 ? [-360, 0, 360] : [-240, 240]).forEach((o) => x.fillRect(W0 / 2 + o - .75, 1746, 1.5, 92));');
    must('name = `silavu-${D.pattern[0].cut}-${String(D.base).replace(".", "-")}mm-${D.metal}.jpg`', 'name = `silavu-${D.pattern[0].cut}-${String(D.base).replace(".", "-")}mm-${D.metal}${D.wristSet ? "-wrist" + D.wrist + "cm" : ""}.jpg`');
    if (builderExtra) builderExtra(must); /* a later preview's own replacements, on the same text */
    const out = path.join(outDir, dir); fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(path.join(out, "design21.js"), s);
  };
  builder();
  const htmlExtra = (h, out) => {
    const he = /\/he\/index\.html$/.test(out), must = (a, b) => { if (h.split(a).length !== 2) throw new Error("test72: page: " + a.slice(0, 60)); h = h.replace(a, b); };
    must('<script type="module" src="d69/design21.js">', `<script type="module" src="${dir}/design21.js">`);
    /* the tab icons: the SVG's rounded black square (18.75%) on every PNG/ICO size, drawn from the vector (src/t72/fav72-gen.cjs) */
    must('<link rel="icon" href="favicon.ico?v=6" sizes="48x48 32x32 16x16">', '<link rel="icon" href="f72/favicon.ico?v=72" sizes="48x48 32x32 16x16">');
    must('<link rel="icon" href="icon-32.png?v=6" type="image/png" sizes="32x32">', '<link rel="icon" href="f72/icon-32.png?v=72" type="image/png" sizes="32x32">');
    must('<link rel="icon" href="icon-16.png?v=6" type="image/png" sizes="16x16">', '<link rel="icon" href="f72/icon-16.png?v=72" type="image/png" sizes="16x16">');
    /* the fourth row of the design panel, after Metal, built from the same group the builder already fills */
    must('["metal", "Metal", "מתכת", "#d21-metals"]];', '["metal", "Metal", "מתכת", "#d21-metals"], ["wrist", "Wrist size", "מידת פרק היד", "#d21-wrist"]];');
    /* on a wide screen the wrist joins the enquiry's row ([sizes] [Enquire] [note]), so the three columns above and the
       button's place stay as they were; below that width it is the panel's fourth row */
    must('right.appendChild(acc); if (cta) right.appendChild(cta);', 'right.appendChild(acc); if (cta) right.appendChild(cta);\n  (function () { var wi = acc.querySelector(\'.b32i[data-k="wrist"]\'), wide = matchMedia("(min-width: 1280px)"), row = el("div", "w72row"), side = el("div", "w72side"); if (!wi || !cta) return;\n    var place = function () { var n = wi.querySelector(".w72n"); if (wide.matches) { if (!row.parentNode) cta.parentNode.insertBefore(row, cta); row.appendChild(wi); row.appendChild(cta); row.appendChild(side); if (n) side.appendChild(n); wi.classList.add("open"); var b = wi.querySelector(".b32b"); if (b) b.removeAttribute("inert"); } else if (row.parentNode) { var bi = wi.querySelector(".b32in"); if (n && bi) bi.appendChild(n); acc.appendChild(wi); row.parentNode.insertBefore(cta, row); row.remove(); } };\n    place(); if (wide.addEventListener) wide.addEventListener("change", place); })();');
    const guide = guideOf ? guideOf(he) : he ? "guide/he/bracelet-size/" : "guide/bracelet-size/";
    must('var src = q(it[3]); if (src) inner.appendChild(src);',
      `var src = q(it[3]); if (src) inner.appendChild(src); if (it[0] === "wrist") inner.insertAdjacentHTML("beforeend", '<p class="w72n"><span data-en="Measured around the wrist, not the bracelet\\u2019s length. Not sure? Enquire without it." data-he="ההיקף של פרק היד, לא אורך הצמיד. לא בטוחים? אפשר לפנות גם בלי.">' + T("Measured around the wrist, not the bracelet\\u2019s length. Not sure? Enquire without it.", "ההיקף של פרק היד, לא אורך הצמיד. לא בטוחים? אפשר לפנות גם בלי.") + '</span> <a class="w72a" href="${guide}" target="_blank" rel="noopener"><span data-en="Find your wrist size" data-he="מצאו את מידת פרק היד">' + T("Find your wrist size", "מצאו את מידת פרק היד") + '</span> <i aria-hidden="true">\\u2197</i></a></p>');`);
    /* the row's value, and the unit on each size, as the stone sizes have theirs */
    must('var sv = document.getElementById("b32-shape-v"), zv = document.getElementById("b32-size-v"), mv = document.getElementById("b32-metal-v");',
      'var sv = document.getElementById("b32-shape-v"), zv = document.getElementById("b32-size-v"), mv = document.getElementById("b32-metal-v"), wv = document.getElementById("b32-wrist-v"), wb = q("#d21-wrist [aria-pressed=true]");\n    var wt = wb ? (wb.firstChild ? wb.firstChild.textContent : "").trim() + " " + T("cm", "ס״מ") : T("Optional", "לא חובה"); if (wv && wv.textContent !== wt) wv.textContent = wt;\n    [].forEach.call(sec.querySelectorAll("#d21-wrist button"), function (b) { var m = b.querySelector("em.mm"), t = " " + T("cm", "ס״מ"); if (!m) { m = document.createElement("em"); m.className = "mm"; b.appendChild(m); } if (m.textContent !== t) m.textContent = t; });');
    must('if (e.target.closest("#d21-cuts button, #d21-base button, #d21-metals button, nav.views button")) tick();', 'if (e.target.closest("#d21-cuts button, #d21-base button, #d21-metals button, #d21-wrist button, nav.views button")) tick();');
    /* the sizing guide is handed this page (language kept) and the design as it stands; its "Design your bracelet"
       comes back here with the same design and the wrist it measured. Set just before the link is followed. */
    must('</body>', `<script>(function () { var ret = "${sub}/${he ? "he/" : ""}";
  function code() { var d = window.__d21 && window.__d21.D; if (!d) return ""; return d.pattern.map(function (p) { return p.cut + "-" + p.size; }).join(".") + "_" + d.base + "_" + d.grad + "_" + d.metal + "_" + (d.preset || ""); }
  function set(e) { var a = e.target.closest && e.target.closest(".w72a"); if (!a) return; var c = code(), d = window.__d21 && window.__d21.D;
    a.href = "${guide}?ret=" + encodeURIComponent(ret) + (c ? "&d=" + encodeURIComponent(c) : "") + (d && d.wristSet ? "&w=" + d.wrist : ""); }
  ["pointerdown", "focusin", "click", "auxclick", "contextmenu"].forEach(function (t) { document.addEventListener(t, set, true); }); })();</script>\n</body>`);
    /* the enquiry's "Your design" card names the wrist when one was chosen */
    must('size: sb && sb.firstChild ? sb.firstChild.textContent.trim() : "" };', 'size: sb && sb.firstChild ? sb.firstChild.textContent.trim() : "", wrist: d && d.D && d.D.wristSet ? d.D.wrist : 0 };');
    must('T.apply(null, MET[design.metal] || [design.metal, design.metal])].join(" · ");', 'T.apply(null, MET[design.metal] || [design.metal, design.metal])].concat(design.wrist ? [T(design.wrist + " cm wrist", "פרק יד " + design.wrist + " ס״מ")] : []).join(" · ");');
    return h; };
  /* the sizes look as the stone sizes do (same type, colour, hover and mark), without the stone pictures; six in a row */
  const cssExtra = parts => parts.map((css, pi) => {
    let n = 0; const out = css.replace(/([^{}]+)\{([^{}]*)\}/g, (m, sel, body) => {
      if (!sel.includes("#d21-base")) return m;
      const add = sel.split(/,(?![^()]*\))/).filter(x => x.includes("#d21-base") && !/::before|:nth-child/.test(x) && !/--sz|--k/.test(body)).map(x => x.replace(/#d21-base(?:#d21-base)?/g, "#d21-wrist"));
      if (!add.length) return m; n++; return sel + "," + add.join(",") + "{" + body + "}"; });
    if (pi === parts.length - 1) return out + `
html body section#build.d21.acc32s #d21-wrist{grid-template-columns:repeat(6,minmax(0,1fr))!important}
html body section#build.d21.acc32s #d21-wrist button{min-height:44px!important}
html body section#build.d21.acc32s .w72n{margin:10px 0 2px;font:300 12px/1.55 Jost,sans-serif;color:var(--o60-dim,rgba(243,237,226,.58));letter-spacing:.02em}
html[data-ns] body section#build.d21.acc32s .w72n{font-family:Heebo,Jost,sans-serif;letter-spacing:0}
html body section#build.d21.acc32s .w72a{color:var(--o60-ink,#f3ede2);text-decoration:none;border-bottom:1px solid rgba(201,168,120,.45);padding-bottom:1px;white-space:nowrap;transition:border-color .15s ease,color .15s ease}
html body section#build.d21.acc32s .w72a:hover{border-bottom-color:rgba(201,168,120,.95)}
html body section#build.d21.acc32s .w72a i{font-style:normal;color:#c9a878;margin-inline-start:2px}
html body section#build.d21.acc32s .w72a:focus-visible{outline:1px solid #c9a878;outline-offset:3px}
@media (min-width:900px) and (max-width:1279px){
html[dir="rtl"] body section#build.d21.acc32s #d21-base button{column-gap:4px!important}
}
@media (min-width:1280px) and (max-width:1365px){
html[dir="rtl"] body section#build.d21.acc32s #d21-base button{column-gap:9px!important}
}
@media (min-width:761px) and (max-width:899px){
html:not([dir="rtl"]) body section#build.d21.acc32s .cta .go{padding:0 64px 0 22px!important}
}
@media (min-width:900px){
html[dir="rtl"] body section#build.d21.acc32s.v44c .b32r .cta .go{padding:0 40px 0 76px!important}
html body section#build.d21.acc32s.v44c .b32i[data-k="wrist"]{grid-column:1/-1;flex-direction:row!important;justify-content:center;align-items:center;gap:30px;margin-top:20px;padding:16px 30px 0!important;border-left:0!important;border-top:1px solid rgba(243,237,226,.12)!important}
html body section#build.d21.acc32s.v44c .b32i[data-k="wrist"] .b32b{display:block!important}
html body section#build.d21.acc32s.v44c .b32i[data-k="wrist"] .b32in{display:flex;align-items:center;gap:30px}
html body section#build.d21.acc32s.v44c .b32i[data-k="wrist"] .w72n{margin:0;max-width:36ch;font-size:11.5px}
}
@media (min-width:1280px){
html body section#build.d21.acc32s.v44c .w72row{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;column-gap:44px;width:100%}
html body section#build.d21.acc32s.v44c .w72row>.b32i[data-k="wrist"]{grid-column:1;grid-row:1}
html body section#build.d21.acc32s.v44c .w72row>.cta{grid-column:2;grid-row:1}
html body section#build.d21.acc32s.v44c .w72row>.w72side{grid-column:3;grid-row:1}
html body section#build.d21.acc32s.v44c .w72row .b32i[data-k="wrist"]{justify-self:end;display:flex;flex-direction:column!important;align-items:flex-end;gap:2px;margin:0;padding:0!important;border:0!important}
html body section#build.d21.acc32s.v44c .w72row .b32i[data-k="wrist"] .b32h{height:auto!important;min-height:0!important;padding:0!important;margin:0!important;justify-content:flex-end}
html body section#build.d21.acc32s.v44c .w72row .b32i[data-k="wrist"] .b32b{display:block!important}
html body section#build.d21.acc32s.v44c .w72row .b32i[data-k="wrist"] .b32b,html body section#build.d21.acc32s.v44c .w72row .b32i[data-k="wrist"] .b32in{padding:0!important;margin:0!important;min-height:0!important}
html body section#build.d21.acc32s.v44c .w72row #d21-wrist{display:flex!important;gap:0!important;margin:0!important;padding:0!important}
html body section#build.d21.acc32s.v44c .w72row #d21-wrist button{min-height:32px!important;padding:4px 9px!important}
html body section#build.d21.acc32s.v44c .w72side{justify-self:start}
html body section#build.d21.acc32s.v44c .w72side .w72n{margin:0;max-width:30ch;font-size:11.5px}
html[dir="rtl"] body section#build.d21.acc32s.v44c .w72row .b32i[data-k="wrist"]{align-items:flex-start}
}`;
    return out; });
  return { s1Extra, htmlExtra, cssExtra };
}

export async function preview72({ hEn, hHe, outDir, root }) {
  return buildHome({ hEn, hHe, outDir, root, sub: "test72", prefix: "site72", ...parts72({ outDir, root }) });
}
