/* SILAVU guide — Find Your Diamond: five questions, one per screen, and three suggested shapes with their reasons.

   THE SCORING MODEL (transparent by design; the page explains it in words too)
   1. Every shape has traits scored 0–3 (TRAITS below), from general gemmological consensus:
        sparkle   how much lively, broken-up sparkle it returns (brilliant/mixed cuts high, step cuts low)
        lines     architectural, step-cut character (long parallel facets)
        romance   soft, romantic outline          bold    unusual, strong silhouette
        vintage   old-world / heirloom character   elong   how much it lengthens the finger
        durab     durability in wear (no exposed points; cut or rounded corners)
        forgiving how well it disguises faint tint and inclusions
        distinct  how rarely it is seen
      Two traits are derived: spread = face-up area per carat compared with a round (from dtools-data.js dimensions),
      mapped linearly so 0.82× → 0 and 1.03× → 3; compact = 3 − elong.
   2. Each answer adds weights to traits (W below) and, for the type of piece only, a small bonus to shapes
      traditionally used in it (BONUS).
   3. score(shape) = Σ weight(trait) × trait(shape) + bonus(shape). The three highest are shown (ties keep list order).
      The reasons are the two largest positive terms of that sum, written out.
   Nothing is stored; the answers can be shared in the URL hash (#r=a.b.c.d.e), written with history.replaceState. */
import { SHAPES, NAMES, dims, loadViewer, webglOK, reduced } from "./dtools-data.js";

export const TRAITS = { //        sparkle lines romance bold vintage elong durab forgiving distinct
  round:    [3, 0, 1, 0, 1, 0, 3, 2, 0], oval:     [3, 0, 2, 1, 1, 2, 3, 2, 1], emerald:  [1, 3, 0, 2, 2, 2, 2, 0, 2],
  radiant:  [3, 1, 1, 2, 0, 1, 3, 3, 1], cushion:  [2, 0, 2, 1, 3, 0, 3, 2, 1], princess: [3, 1, 0, 1, 0, 0, 1, 2, 1],
  pear:     [2, 0, 3, 2, 1, 3, 1, 2, 2], marquise: [2, 0, 2, 3, 3, 3, 1, 2, 3], asscher:  [1, 3, 0, 2, 3, 0, 2, 0, 3],
  heart:    [2, 0, 3, 3, 0, 0, 1, 2, 3], baguette: [1, 3, 0, 1, 2, 2, 2, 0, 2], trillion: [2, 1, 0, 3, 0, 0, 1, 2, 3]
};
const TN = ["sparkle", "lines", "romance", "bold", "vintage", "elong", "durab", "forgiving", "distinct"];
export function traits(k) {
  const t = {}; TN.forEach((n, i) => (t[n] = TRAITS[k][i]));
  const ratio = dims(k, 1).area / dims("round", 1).area; t.spread = Math.max(0, Math.min(3, (ratio - 0.82) / 0.07)); t.compact = 3 - t.elong; t.ratio = ratio;
  return t;
}
export const W = {
  piece: { solitaire: { sparkle: .6, spread: .3 }, everyday: { durab: 1, sparkle: .3 }, earrings: { sparkle: .5 }, pendant: { romance: .4 }, bracelet: { durab: .6 } },
  look: { sparkle: { sparkle: 1.7 }, lines: { lines: 1.7 }, romance: { romance: 1.7 }, bold: { bold: 1.7 }, vintage: { vintage: 1.7 } },
  hand: { elongate: { elong: 1.2 }, presence: { spread: 1.2 }, neat: { compact: .9 }, any: {} },
  life: { active: { durab: 1.3 }, mixed: { durab: .5 }, gentle: {} },
  pri: { brilliance: { sparkle: 1.2 }, size: { spread: 1.2 }, forgiving: { forgiving: 1.2 }, character: { distinct: 1.2 } }
};
export const BONUS = {
  solitaire: { round: .6, oval: .5, cushion: .4, emerald: .3, radiant: .3, princess: .3, pear: .2 },
  everyday: { round: .4, oval: .4, emerald: .3, cushion: .3, baguette: .3 },
  earrings: { round: 1, pear: .8, oval: .5, cushion: .5, princess: .5, heart: .2 },
  pendant: { pear: .9, heart: .6, round: .5, oval: .5, marquise: .3 },
  bracelet: { round: 1, baguette: .9, princess: .6, emerald: .5, oval: .5, asscher: .4 }
};
const QIDS = ["piece", "look", "hand", "life", "pri"];
export function rank(ans) { // ans: { piece, look, hand, life, pri }
  return SHAPES.map((k, idx) => {
    const t = traits(k), terms = [];
    for (const q of QIDS) { const w = (W[q][ans[q]] || {}); for (const n in w) terms.push({ n, v: w[n] * t[n] }); }
    const b = (BONUS[ans.piece] || {})[k] || 0; if (b) terms.push({ n: "piece", v: b });
    const merged = {}; for (const x of terms) merged[x.n] = (merged[x.n] || 0) + x.v;
    const score = Object.values(merged).reduce((s, v) => s + v, 0);
    const why = Object.entries(merged).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([n]) => n);
    return { k, score, why, idx, t };
  }).sort((a, b) => b.score - a.score || a.idx - b.idx);
}

const REASON = {
  sparkle: ["returns light in lively, abundant sparkle", "מחזירה אור בנצנוץ עשיר ותוסס"],
  lines: ["long, calm step facets with architectural clarity", "פאות מדרגות ארוכות ושקטות, בבהירות אדריכלית"],
  romance: ["a soft, romantic outline", "קו מתאר רך ורומנטי"],
  bold: ["a bold, distinctive silhouette", "צללית נועזת וייחודית"],
  vintage: ["old-world, heirloom character", "אופי של פעם, כמו תכשיט ירושה"],
  elong: ["lengthens and slims the finger", "מאריכה ומעדנת את האצבע"],
  compact: ["sits neat, compact and symmetrical", "יושבת מסודרת, קומפקטית וסימטרית"],
  durab: ["no exposed points — made for daily wear", "בלי חודים חשופים — מתאימה לענידה יומיומית"],
  forgiving: ["forgiving of faint tint and small inclusions", "סלחנית לגוון קלוש ולפנימיות קטנות"],
  distinct: ["rarely seen — a personal choice", "נדירה למראה — בחירה אישית"],
  spread: ["looks generous for its weight", "נראית נדיבה ביחס למשקלה"],
  piece: ["a classic choice for this piece", "בחירה קלאסית לתכשיט כזה"]
};
const PIECE = { solitaire: ["a solitaire", "סוליטר"], everyday: ["an everyday ring", "טבעת יומיומית"], earrings: ["earrings", "עגילים"], pendant: ["a pendant", "תליון"], bracelet: ["a bracelet", "צמיד"] };

const ARW = `<svg class="g-arrow" viewBox="0 0 20 10" aria-hidden="true"><path d="M0 5h19M14 1l5 4-5 4"/></svg>`;
// the bottom of the sticky header (taller on phones, where the chapter row sits under it)
const hdr = () => { const t = document.querySelector(".g-top"); return t ? Math.max(0, t.getBoundingClientRect().bottom) : 64; };
const still = (k, n, alt = "") => `<img src="${new URL(`../media/diamonds/${k}-${n}.webp`, import.meta.url).href}" width="${n}" height="${n}" alt="${alt}" decoding="async">`;

export function mount(root, ctx) {
  const he = ctx.lang === "he", I = he ? 1 : 0, K = [];
  const on = (el, ev, f, o) => { el.addEventListener(ev, f, o); K.push(() => el.removeEventListener(ev, f, o)); };
  const box = root.querySelector("[data-quiz]"), form = box.querySelector(".dt-qform"), qs = [...box.querySelectorAll(".dt-q")];
  const back = box.querySelector(".dt-back"), fwd = box.querySelector(".dt-fwd"), progEl = box.querySelector(".dt-prog"), prog = progEl.querySelector("span"), res = box.querySelector(".dt-res");
  const nf = (n, d) => n.toLocaleString(he ? "he-IL" : "en-GB", { minimumFractionDigits: d, maximumFractionDigits: d });
  let step = 0, viewer = null, disposed = false, tAdv = 0;
  box.classList.add("js");

  const val = (i) => { const c = qs[i].querySelector("input:checked"); return c ? c.value : null; };
  // keep the question and its answers in view when moving between screens (phones: the hero sits above)
  function frame() {
    const top = hdr(), r = box.getBoundingClientRect(), nav = box.querySelector(".dt-qnav").getBoundingClientRect();
    if (r.top < top - 1 || nav.bottom > innerHeight) scrollTo({ top: scrollY + r.top - top - 8, behavior: reduced() ? "auto" : "smooth" });
  }
  function show(i, dir = 1, user = false) {
    const prev = qs[step]; step = i;
    qs.forEach((q, j) => { q.hidden = j !== i; q.classList.remove("in-f", "in-b"); });
    if (!reduced() && prev !== qs[i]) { void qs[i].offsetWidth; qs[i].classList.add(dir > 0 ? "in-f" : "in-b"); }
    back.disabled = i === 0; fwd.disabled = !val(i);
    fwd.innerHTML = (i === qs.length - 1 ? (he ? "לתוצאות" : "See my shapes") : (he ? "הבא" : "Next")) + " " + ARW;
    prog.style.transform = `scaleX(${(i + (val(i) ? 1 : 0)) / qs.length})`;
    const f = qs[i].querySelector("input:checked") || qs[i].querySelector("input"); f.focus({ preventScroll: true });
    if (user) frame();
  }
  function next() {
    if (!val(step)) return;
    if (step < qs.length - 1) show(step + 1, 1, true); else finish(true);
  }
  on(form, "change", () => { fwd.disabled = !val(step); prog.style.transform = `scaleX(${(step + 1) / qs.length})`; });
  // a click or tap on an answer moves on by itself (after the selection has shown); arrow keys only select, Enter moves on
  on(form, "click", (e) => { const l = e.target.closest(".dt-ch"); if (!l || e.detail === 0) return; clearTimeout(tAdv); tAdv = setTimeout(next, reduced() ? 0 : 380); });
  on(form, "keydown", (e) => { if (e.key === "Enter" && e.target.matches("input")) { e.preventDefault(); clearTimeout(tAdv); next(); } });
  on(fwd, "click", () => { clearTimeout(tAdv); next(); });
  on(back, "click", () => { clearTimeout(tAdv); if (step > 0) show(step - 1, -1, true); });
  on(form, "submit", (e) => { e.preventDefault(); next(); });

  function answers() { const a = {}; QIDS.forEach((q, i) => (a[q] = val(i))); return a; }
  const label = (i) => { const c = qs[i].querySelector("input:checked"); return c ? c.closest(".dt-ch").querySelector(".dt-ch-t").textContent : ""; };
  function finish(push) {
    clearTimeout(tAdv);
    const a = answers(), r = rank(a).slice(0, 3), top = r[0];
    if (push) { try { history.replaceState(history.state, "", location.pathname + location.search + "#r=" + QIDS.map((q) => a[q]).join(".")); } catch (e) {} }
    form.hidden = true; progEl.hidden = true; res.hidden = false;
    const pre = ctx.root + (he ? "he/" : ""), url = (k) => `${pre}diamonds/${k === "emerald" ? "emerald-cut" : k}/`;
    const cap = (t) => (he ? t : t.charAt(0).toUpperCase() + t.slice(1));
    const why = (x) => x.why.map((n) => n === "piece" ? (he ? `בחירה קלאסית ל${PIECE[a.piece][1]}` : `a classic choice for ${PIECE[a.piece][0]}`)
      : n === "spread" ? (he ? `נראית נדיבה ביחס למשקלה (כ-${nf(x.t.ratio * 100, 0)}% משטח הפנים של עגול)` : `looks generous for its weight (about ${nf(x.t.ratio * 100, 0)}% of a round's face-up area)`) : REASON[n][I]);
    const d1 = dims(top.k, 1), nm = (k) => NAMES[k][I];
    box.querySelector(".dt-res-1").innerHTML = `<p class="g-k" style="--i:0">${he ? "הצורה שלכם" : "Your shape"}</p><h2 class="g-h2" style="--i:1">${nm(top.k)}</h2>
      <ul class="dt-why" style="--i:2">${why(top).map((s, j) => `<li style="--i:${2 + j}">${cap(s)}</li>`).join("")}</ul>
      <p class="g-small dt-res-mm" style="--i:4">${he ? `קראט אחד ≈ <bdi dir="ltr">${nf(d1.l, 1)} × ${nf(d1.w, 1)}</bdi> מ"מ (בקירוב, לפי הפרופורציות)` : `1 ct ≈ ${nf(d1.l, 1)} × ${nf(d1.w, 1)} mm (approximate; proportions vary)`}</p>
      <a class="g-btn" style="--i:5" href="${url(top.k)}">${he ? `הכירו את ה${nm(top.k)}` : `Discover the ${nm(top.k)}`} ${ARW}</a>`;
    box.querySelector(".dt-res-more").innerHTML = r.slice(1).map((x, i) => `<li style="--i:${6 + i}"><a class="dt-res-img" href="${url(x.k)}" tabindex="-1" aria-hidden="true">${still(x.k, 300)}</a><div><p class="dt-res-n">${i + 2}</p><h3><a href="${url(x.k)}">${nm(x.k)}</a></h3><p>${cap(why(x).join("; "))}.</p></div></li>`).join("");
    box.querySelector(".dt-res-ans ul").innerHTML = qs.map((q, i) => `<li><button type="button" data-edit="${i}" aria-label="${(he ? "שינוי התשובה: " : "Change answer: ") + label(i)}"><span>${i + 1}</span>${label(i)}</button></li>`).join("");
    box.querySelector(".dt-res-2d").innerHTML = still(top.k, 600, he ? `יהלום ${nm(top.k)}` : `${nm(top.k)} diamond`);
    box.querySelector(".dt-res-view").classList.remove("gl");
    box.querySelector(".dt-share-o").textContent = "";
    res.classList.remove("rv"); if (!reduced()) { void res.offsetWidth; res.classList.add("rv"); }
    if (viewer) { try { viewer.setShape(top.k, { animate: true }); box.querySelector(".dt-res-view").classList.add("gl"); } catch (e) {} }
    else if (webglOK()) loadViewer().then((M) => {
      if (!M || disposed || res.hidden || viewer) return;
      try { viewer = M.createDiamondViewer(box.querySelector(".dt-res-cv"), { shape: top.k, lang: ctx.lang, interactive: true, autoRotate: true, quality: "auto",
        onReady: (info) => { if (!disposed && info && info.webgl) box.querySelector(".dt-res-view").classList.add("gl"); } }); } catch (e) { console.error(e); }
    });
    res.focus({ preventScroll: true });
    const top0 = res.getBoundingClientRect().top, h0 = hdr();
    if (top0 < h0 || top0 > innerHeight * .4) scrollTo({ top: scrollY + top0 - h0 - 12, behavior: reduced() || !push ? "auto" : "smooth" });
  }
  function reopen(i) {
    res.hidden = true; res.classList.remove("rv"); form.hidden = false; progEl.hidden = false; show(i, -1, true);
  }
  on(res, "click", (e) => { const b = e.target.closest("[data-edit]"); if (b) reopen(+b.dataset.edit); });
  on(box.querySelector(".dt-again"), "click", () => {
    form.reset();
    try { history.replaceState(history.state, "", location.pathname + location.search); } catch (e) {}
    reopen(0);
  });
  on(box.querySelector(".dt-share"), "click", async () => {
    const o = box.querySelector(".dt-share-o"), u = location.href;
    try { await navigator.clipboard.writeText(u); o.textContent = he ? "הקישור הועתק." : "Link copied."; }
    catch (e) { o.textContent = (he ? "העתיקו את הכתובת: " : "Copy this address: ") + u; }
  });

  // a shared result in the hash opens straight onto the results
  const m = /#r=([a-z.]+)/.exec(location.hash);
  if (m) { const parts = m[1].split("."); let ok = parts.length === 5; parts.forEach((v, i) => { const inp = ok && qs[i].querySelector(`input[value="${v}"]`); if (inp) inp.checked = true; else ok = false; }); if (ok) { step = 4; finish(false); } else { form.reset(); show(0); } }
  else { show(0); qs[0].querySelector("input").blur(); }
  return () => { disposed = true; clearTimeout(tAdv); K.forEach((f) => f()); if (viewer) { try { viewer.dispose(); } catch (e) {} viewer = null; } box.classList.remove("js"); };
}
