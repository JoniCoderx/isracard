/* SILAVU guide — The 4Cs page: the cut ray diagram (Snell's law, live), the D–Z colour scale, the clarity loupe and
   the carat weight converter. */
import { reduced } from "./dtools-data.js";

/* ---------- cut: a two-dimensional ray trace through a round brilliant's cross-section ----------
   The stone: girdle diameter 2 (x −1…1, girdle at y 0, y up), table 57% of the diameter, crown angle 34.5°, pavilion
   angle chosen by the visitor (pavilion depth = tan(angle) for a pointed culet). Light enters from above at a chosen
   tilt; at every inner face the angle of incidence is compared with the critical angle (asin(1/2.417) ≈ 24.4°): above
   it the ray is totally reflected, below it the ray leaves, refracted by Snell's law (n₁ sin θ₁ = n₂ sin θ₂).
   A ray "returns" if it leaves through the crown or table within 30° of vertical (towards a viewer above). */
export const N = 2.417, CRIT = Math.asin(1 / N) * 180 / Math.PI;
const D = Math.PI / 180;
export function stone(pa, ca = 34.5, tab = 0.57) {
  const hc = (1 - tab) * Math.tan(ca * D), hp = Math.tan(pa * D);
  return { hc, hp, P: [[-1, 0], [-tab, hc], [tab, hc], [1, 0], [0, -hp]] }; // edges 0–2 crown, 3–4 pavilion
}
const nrm = (v) => { const l = Math.hypot(v[0], v[1]); return [v[0] / l, v[1] / l]; };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
function hit(o, d, P, skip) {
  let best = null;
  for (let i = 0; i < P.length; i++) {
    if (i === skip) continue;
    const a = P[i], b = P[(i + 1) % P.length], ex = b[0] - a[0], ey = b[1] - a[1], den = d[0] * ey - d[1] * ex; if (Math.abs(den) < 1e-12) continue;
    const t = ((a[0] - o[0]) * ey - (a[1] - o[1]) * ex) / den, u = ((a[0] - o[0]) * d[1] - (a[1] - o[1]) * d[0]) / den;
    if (t > 1e-9 && u >= 0 && u <= 1 && (!best || t < best.t)) best = { t, i, n: nrm([ey, -ex]) }; // outward normal (clockwise polygon)
  }
  return best;
}
function refract(d, n, n1, n2) {
  let c = -dot(d, n), nn = n; if (c < 0) { c = -c; nn = [-n[0], -n[1]]; }
  const r = n1 / n2, k = 1 - r * r * (1 - c * c); if (k < 0) return null;
  return nrm([r * d[0] + (r * c - Math.sqrt(k)) * nn[0], r * d[1] + (r * c - Math.sqrt(k)) * nn[1]]);
}
export function trace(S, x0, tilt) {
  const P = S.P, d0 = [Math.sin(tilt * D), -Math.cos(tilt * D)], y0 = 2, sx = x0 - d0[0] / -d0[1] * y0;
  const h = hit([sx, y0], d0, P, -1); if (!h || h.i > 2) return null;
  let o = [sx + d0[0] * h.t, y0 + d0[1] * h.t];
  const pts = [[o[0] - d0[0] * .75, o[1] - d0[1] * .75], o.slice()];
  let d = refract(d0, h.n, 1, N), last = h.i, out = null;
  for (let k = 0; k < 10; k++) {
    const g = hit(o, d, P, last); if (!g) break;
    o = [o[0] + d[0] * g.t, o[1] + d[1] * g.t]; pts.push(o.slice());
    const cos = dot(d, g.n), inc = Math.acos(Math.min(1, Math.abs(cos))) / D;
    if (inc > CRIT) { d = [d[0] - 2 * cos * g.n[0], d[1] - 2 * cos * g.n[1]]; last = g.i; continue; }
    const e = refract(d, g.n, N, 1); out = { d: e, crown: g.i <= 2 }; pts.push([o[0] + e[0] * .8, o[1] + e[1] * .8]); break;
  }
  const kind = !out ? "trap" : !out.crown ? "leak" : Math.acos(Math.max(-1, Math.min(1, out.d[1]))) / D <= 30 ? "ret" : "wide";
  return { pts, kind };
}
export function score(pa, ca = 34.5) { // light from −10°…+10° (2.5° steps), 41 entry points across the crown
  const S = stone(pa, ca), c = { ret: 0, leak: 0, wide: 0, trap: 0 }; let n = 0;
  for (let t = -10; t <= 10; t += 2.5) for (let i = 0; i < 41; i++) { const r = trace(S, -0.98 + i * 0.049, t); if (!r) continue; n++; c[r.kind]++; }
  for (const k in c) c[k] /= n; return c;
}

function mountRay(fig, he) {
  const svg = fig.querySelector(".dt-ray-svg"), pa = fig.querySelector("#ray-pa"), tl = fig.querySelector("#ray-tl");
  const paO = fig.querySelector("#ray-pa-o"), tlO = fig.querySelector("#ray-tl-o"), out = fig.querySelector("#ray-out");
  svg.setAttribute("viewBox", "-1.35 -1.12 2.7 2.42");
  const pct = (v) => Math.round(v * 100) + "%";
  let raf = 0, tOut = 0;
  function draw() {
    raf = 0;
    const a = +pa.value, t = +tl.value, S = stone(a), P = S.P;
    const poly = P.map((p) => `${p[0].toFixed(4)},${(-p[1]).toFixed(4)}`).join(" ");
    let paths = "";
    for (let i = 0; i < 11; i++) {
      const r = trace(S, -0.9 + i * (1.8 / 10), t); if (!r) continue;
      const q = r.pts.map((p) => [p[0], -p[1]]), n = q.length;
      paths += `<path class="in" d="M${q[0][0].toFixed(3)} ${q[0][1].toFixed(3)}L${q[1][0].toFixed(3)} ${q[1][1].toFixed(3)}"/>`;
      if (n > 2) paths += `<path class="ins" d="M${q.slice(1, n - (r.kind === "trap" ? 0 : 1)).map((p) => p[0].toFixed(3) + " " + p[1].toFixed(3)).join("L")}"/>`;
      if (r.kind !== "trap") paths += `<path class="ex ${r.kind}" d="M${q[n - 2][0].toFixed(3)} ${q[n - 2][1].toFixed(3)}L${q[n - 1][0].toFixed(3)} ${q[n - 1][1].toFixed(3)}"/>`;
    }
    const hp = S.hp, lab = (x, y, s, cls = "") => `<text class="lbl ${cls}" x="${x}" y="${y}">${s}</text>`;
    const ar = 0.34, arc = `<path class="ang" d="M${(1 - ar).toFixed(3)} 0A${ar} ${ar} 0 0 0 ${(1 - ar * Math.cos(a * D)).toFixed(3)} ${(ar * Math.sin(a * D)).toFixed(3)}"/>`; // the pavilion angle at the right girdle
    svg.innerHTML = `<g class="dt-ray-g"><polygon class="stone" points="${poly}"/><path class="gird" d="M-1.25 0H1.25"/>${arc}${paths}</g>` +
      lab(1.04, 0.3, `${a.toFixed(1)}°`, "pa") + lab(-1.3, -1.0, he ? "אור ↓" : "light ↓", "lt");
    paO.textContent = a.toFixed(1) + "°"; tlO.textContent = (t > 0 ? "+" : "") + t + "°";
    clearTimeout(tOut); tOut = setTimeout(() => announce(a), 120);
  }
  function announce(a) {
    const s = score(a), depth = (S2(a) * 100).toFixed(1);
    const v = a < 39.6 ? (he ? "רדוד מדי: חלק גדול מהאור יוצא בזוויות נמוכות או דרך התחתית, והמרכז מחשיך או \"נפתח כחלון\"." : "Too shallow: much of the light leaves at low angles or through the bottom, and the centre darkens or ‘windows’.")
      : a <= 41.4 ? (he ? "בטווח שנפוץ בבריליאנטים בדירוג הגבוה: רוב האור עובר שתי החזרות מלאות וחוזר למעלה." : "Within the range seen in top-graded rounds: most light is totally reflected twice and sent back up.")
      : (he ? "עמוק מדי: האור פוגע בפאה השנייה בזווית תלולה מדי ובורח מצד הפביליון; האבן נראית כהה יותר." : "Too deep: light meets the second facet too steeply and escapes through the side of the pavilion; the stone looks darker.");
    out.innerHTML = (he
      ? `<b class="g-num">${pct(s.ret)}</b> מהקרניים במודל חוזרות אל המתבונן · <span class="g-num">${pct(s.leak)}</span> דולפות דרך הפביליון · <span class="g-num">${pct(s.wide + s.trap)}</span> יוצאות בזווית רחבה. `
      : `<b class="g-num">${pct(s.ret)}</b> of modelled rays return to the viewer · <span class="g-num">${pct(s.leak)}</span> leak through the pavilion · <span class="g-num">${pct(s.wide + s.trap)}</span> leave at wide angles. `) + v +
      (he ? ` <span class="g-small">(עומק פביליון ${depth}% מהקוטר)</span>` : ` <span class="g-small">(pavilion depth ${depth}% of diameter)</span>`);
  }
  const S2 = (a) => Math.tan(a * D) / 2;
  const req = () => { if (!raf) raf = requestAnimationFrame(draw); };
  pa.addEventListener("input", req); tl.addEventListener("input", req);
  draw();
  return () => { cancelAnimationFrame(raf); clearTimeout(tOut); pa.removeEventListener("input", req); tl.removeEventListener("input", req); };
}

/* ---------- colour: the D–Z scale ---------- */
const GR = "DEFGHIJKLMNOPQRSTUVWXYZ".split("");
function band(i, he) {
  if (i < 3) return he ? "חסר צבע" : "Colourless"; if (i < 7) return he ? "כמעט חסר צבע" : "Near colourless"; if (i < 10) return he ? "גוון קלוש" : "Faint";
  if (i < 15) return he ? "גוון קל מאוד" : "Very light"; return he ? "גוון קל" : "Light";
}
function mountColour(box, he) {
  const chips = [...box.querySelectorAll(".dt-cchip")], big = box.querySelector(".dt-cbig"), g = box.querySelector(".dt-cg"), b = box.querySelector(".dt-cb");
  const stage = box.querySelector(".dt-cstage"), bg = box.querySelector(".dt-cbg");
  function sel(i, focus) {
    chips.forEach((c, j) => { c.setAttribute("aria-pressed", j === i ? "true" : "false"); c.tabIndex = j === i ? 0 : -1; });
    big.style.setProperty("--t", (i / 22).toFixed(3)); g.textContent = GR[i]; b.textContent = band(i, he);
    big.alt = he ? `יהלום בריליאנט עגול בגוון הממחיש דרגת צבע ${GR[i]}` : `Round brilliant diamond tinted to illustrate colour grade ${GR[i]}`;
    if (focus) chips[i].focus();
  }
  const onClick = (e) => { const c = e.target.closest(".dt-cchip"); if (c) sel(+c.dataset.c); };
  const onKey = (e) => {
    const c = e.target.closest(".dt-cchip"); if (!c) return; let i = +c.dataset.c; const rtl = he ? -1 : 1;
    if (e.key === "ArrowRight") i += rtl; else if (e.key === "ArrowLeft") i -= rtl; else if (e.key === "Home") i = 0; else if (e.key === "End") i = 22; else return;
    e.preventDefault(); sel(Math.max(0, Math.min(22, i)), true);
  };
  const onBg = () => { const w = stage.dataset.bg !== "white"; stage.dataset.bg = w ? "white" : "dark"; bg.setAttribute("aria-pressed", String(w)); bg.textContent = w ? (he ? "הצגה על רקע שחור" : "View on black") : (he ? "הצגה על רקע לבן" : "View on white"); };
  box.addEventListener("click", onClick); box.addEventListener("keydown", onKey); bg.addEventListener("click", onBg);
  sel(3);
  return () => { box.removeEventListener("click", onClick); box.removeEventListener("keydown", onKey); bg.removeEventListener("click", onBg); };
}

/* ---------- clarity: representative inclusions and a loupe ----------
   Coordinates are in a 0–100 box over the stone image (the stone's girdle is a circle of radius ≈ 41 around 50,50).
   Types: pin(point), crys(tal), feat(her), cloud, needle, wisp (twinning wisp), nat (indented natural / chip at girdle). */
const INC = [
  [],                                                                          // FL
  [],                                                                          // IF (insignificant surface blemishes only)
  [["pin", 58, 43, .22]],                                                      // VVS1
  [["pin", 58, 43, .25], ["pin", 39, 60, .22], ["needle", 63, 62, 1.1, 30]],   // VVS2
  [["crys", 57, 41, .55], ["pin", 39, 60, .3], ["needle", 63, 62, 1.6, 30]],   // VS1
  [["crys", 57, 41, .8], ["feat", 38, 58, 2.2, -20], ["pin", 66, 60, .3], ["pin", 46, 33, .28]], // VS2
  [["crys", 57, 41, 1.1], ["feat", 38, 58, 3.2, -20], ["cloud", 64, 63, 2.4], ["needle", 46, 30, 2.2, 70]], // SI1
  [["crys", 55, 44, 1.5, 0, 1], ["feat", 37, 57, 4.4, -20], ["cloud", 64, 63, 3.2], ["crys", 44, 34, .9], ["wisp", 60, 30, 4, 40]], // SI2
  [["crys", 52, 47, 2.2, 0, 1], ["feat", 35, 58, 6.5, -25], ["cloud", 65, 62, 4.2], ["crys", 42, 33, 1.3, 0, 1], ["wisp", 60, 29, 5, 40]], // I1
  [["crys", 51, 47, 3, 0, 1], ["feat", 33, 57, 9, -25], ["cloud", 64, 60, 6], ["crys", 41, 33, 2, 0, 1], ["feat", 66, 36, 6, 60], ["crys", 59, 64, 1.6, 0, 1]], // I2
  [["crys", 51, 47, 3.8, 0, 1], ["feat", 30, 56, 13, -25], ["cloud", 62, 58, 9], ["crys", 41, 32, 2.6, 0, 1], ["feat", 68, 34, 10, 60], ["crys", 59, 66, 2.4, 0, 1], ["nat", 88, 56, 2.2]] // I3
];
const TYPES = {
  pin: ["Pinpoint", "נקודה", "a tiny crystal, seen as a dot", "גביש זעיר שנראה כנקודה"],
  crys: ["Crystal", "גביש", "a mineral crystal enclosed as the diamond grew — sometimes another diamond, sometimes dark", "גביש מינרלי שנלכד בזמן הגידול — לפעמים יהלום אחר, לפעמים כהה"],
  feat: ["Feather", "נוצה", "a small fracture, white and feathery; large ones near the surface can weaken a stone", "סדק קטן, לבן ודמוי נוצה; גדול וקרוב לפני השטח עלול להחליש את האבן"],
  cloud: ["Cloud", "ענן", "a cluster of pinpoints that can soften transparency", "צביר נקודות שעלול לעמעם את השקיפות"],
  needle: ["Needle", "מחט", "a long, thin crystal", "גביש ארוך ודק"],
  wisp: ["Twinning wisp", "עקבת תאומות", "a ribbon of tiny inclusions along a growth plane", "סרט של פנימיות זעירות לאורך מישור גידול"],
  nat: ["Indented natural", "משטח טבעי שקוע", "a piece of the original crystal surface left at the girdle", "שארית של פני הגביש המקורי שנותרה בחגורה"]
};
function incSVG(list) {
  let s = "";
  for (const [t, x, y, z, rot = 0, dark = 0] of list) {
    if (t === "pin") s += `<circle class="i-pin" cx="${x}" cy="${y}" r="${z}"/>`;
    else if (t === "crys") s += `<path class="i-crys${dark ? " dk" : ""}" transform="translate(${x} ${y}) rotate(${rot + 15}) scale(${z})" d="M0-1L.9-.35L.65.8L-.55.85L-1-.2Z"/>`;
    else if (t === "feat") { const d = "M-1 0L-.6-.08L-.35.06L0-.05L.3.07L.62-.04L1 .02M-.35.06L-.3-.2M.3.07L.36.24M-.6-.08L-.66.12", tr = `translate(${x} ${y}) rotate(${rot}) scale(${z})`; s += `<path class="i-sh" transform="${tr}" d="${d}" style="stroke-width:${(.5 / z).toFixed(3)}"/><path class="i-feat" transform="${tr}" d="${d}" style="stroke-width:${(.22 / z).toFixed(3)}"/>`; }
    else if (t === "cloud") { for (let k = 0; k < 18; k++) { const a = k * 2.399, r = Math.sqrt(k / 18) * z * .5; s += `<circle class="i-pin cl" cx="${(x + Math.cos(a) * r).toFixed(2)}" cy="${(y + Math.sin(a) * r * .7).toFixed(2)}" r="${(.12 + z * .02).toFixed(2)}"/>`; } }
    else if (t === "needle") s += `<path class="i-sh" transform="translate(${x} ${y}) rotate(${rot})" d="M${-z} 0H${z}" style="stroke-width:.45"/><path class="i-needle" transform="translate(${x} ${y}) rotate(${rot})" d="M${-z} 0H${z}"/>`;
    else if (t === "wisp") s += `<path class="i-wisp" transform="translate(${x} ${y}) rotate(${rot})" d="M${-z} 0Q0 ${-z * .25} ${z} 0"/>`;
    else if (t === "nat") s += `<path class="i-nat" transform="translate(${x} ${y}) scale(${z})" d="M0-1L-.6-.2L0 1"/>`;
  }
  return s;
}
function mountClarity(sec, he) {
  const fig = sec.querySelector("[data-clarity]"), stage = fig.querySelector(".dt-lstage"), scene = fig.querySelector(".dt-lscene"), inc = scene.querySelector(".dt-inc");
  const btns = [...sec.querySelectorAll(".dt-clist button")], desc = sec.querySelector(".dt-cdesc"), leg = sec.querySelector(".dt-ilegend");
  const rows = [...sec.querySelectorAll(".dt-ctable tbody tr")];
  const Z = 2.6;
  const loupe = document.createElement("div"); loupe.className = "dt-loupe"; loupe.tabIndex = 0; loupe.setAttribute("role", "slider");
  loupe.setAttribute("aria-label", he ? "זכוכית מגדלת — הזיזו בעזרת החצים" : "Loupe — move with the arrow keys"); loupe.setAttribute("aria-valuetext", "");
  const clone = scene.cloneNode(true); clone.classList.add("dt-lclone"); clone.querySelector("img").alt = ""; clone.setAttribute("aria-hidden", "true");
  loupe.appendChild(clone); stage.appendChild(loupe);
  let lx = .58, ly = .43, g = 5;
  function place() {
    const W = stage.clientWidth, H = stage.clientHeight, R = loupe.offsetWidth / 2;
    loupe.style.transform = `translate(${(lx * W - R).toFixed(1)}px, ${(ly * H - R).toFixed(1)}px)`;
    clone.style.width = W + "px"; clone.style.height = H + "px";
    clone.style.transform = `translate(${(R - lx * W * Z).toFixed(1)}px, ${(R - ly * H * Z).toFixed(1)}px) scale(${Z})`;
    loupe.setAttribute("aria-valuetext", `${Math.round(lx * 100)}%, ${Math.round(ly * 100)}%`);
  }
  function grade(i) {
    g = i; btns.forEach((b, j) => b.setAttribute("aria-pressed", j === i ? "true" : "false"));
    const s = incSVG(INC[i]); inc.innerHTML = s; clone.querySelector(".dt-inc").innerHTML = s;
    rows.forEach((r, j) => r.classList.toggle("on", j === i));
    const t = rows[i].children; desc.innerHTML = `<b><bdi>${t[0].textContent}</bdi></b> — ${t[2].textContent}`;
    const types = [...new Set(INC[i].map((x) => x[0]))];
    leg.innerHTML = types.length ? types.map((k) => `<li><b>${TYPES[k][he ? 1 : 0]}</b> — ${TYPES[k][he ? 3 : 2]}</li>`).join("")
      : `<li>${i === 0 ? (he ? "ללא פנימיות וללא פגמים בהגדלה של 10×. נדיר ביותר." : "No inclusions and no blemishes at 10×. Exceedingly rare.") : (he ? "ללא פנימיות; לכל היותר פגמי ליטוש זניחים על פני השטח." : "No inclusions; at most insignificant polish marks on the surface.")}</li>`;
    if (INC[i].length) { const f = INC[i][0]; lx = f[1] / 100; ly = f[2] / 100; place(); }
  }
  const onBtn = (e) => { const b = e.target.closest(".dt-clist button"); if (b) grade(+b.dataset.g); };
  let drag = false, ox = 0, oy = 0;
  const setFrom = (e) => { const r = stage.getBoundingClientRect(); lx = Math.max(.06, Math.min(.94, (e.clientX - r.left - ox) / r.width)); ly = Math.max(.06, Math.min(.94, (e.clientY - r.top - oy) / r.height)); place(); };
  const onDown = (e) => { drag = true; const r = loupe.getBoundingClientRect(); ox = e.clientX - (r.left + r.width / 2); oy = e.clientY - (r.top + r.height / 2); loupe.setPointerCapture(e.pointerId); loupe.classList.add("on"); e.preventDefault(); };
  const onMove = (e) => { if (drag) setFrom(e); };
  const onUp = () => { drag = false; loupe.classList.remove("on"); };
  const onStage = (e) => { if (e.target.closest(".dt-loupe")) return; ox = oy = 0; setFrom(e); };
  const onKey = (e) => { const s = e.shiftKey ? .08 : .03; if (e.key === "ArrowLeft") lx -= s; else if (e.key === "ArrowRight") lx += s; else if (e.key === "ArrowUp") ly -= s; else if (e.key === "ArrowDown") ly += s; else return; e.preventDefault(); lx = Math.max(.06, Math.min(.94, lx)); ly = Math.max(.06, Math.min(.94, ly)); place(); };
  const ro = new ResizeObserver(place); ro.observe(stage);
  sec.addEventListener("click", onBtn); loupe.addEventListener("pointerdown", onDown); loupe.addEventListener("pointermove", onMove); loupe.addEventListener("pointerup", onUp); loupe.addEventListener("pointercancel", onUp);
  stage.addEventListener("click", onStage); loupe.addEventListener("keydown", onKey);
  grade(5);
  return () => { ro.disconnect(); sec.removeEventListener("click", onBtn); stage.removeEventListener("click", onStage); loupe.remove(); };
}

/* ---------- carat ---------- */
function mountCarat(sec, he) {
  const r = sec.querySelector("#ct-w"), o = sec.querySelector("#ct-w-o"), q = (k) => sec.querySelector(`[data-o="${k}"]`), cur = sec.querySelector(".dt-cview .cur");
  const nf = (n, d) => n.toLocaleString(he ? "he-IL" : "en-GB", { minimumFractionDigits: d, maximumFractionDigits: d });
  function up() {
    const c = +r.value, s = Math.cbrt(c);
    o.textContent = nf(c, 2) + (he ? " קראט" : " ct");
    q("g").textContent = nf(c * 0.2, 3) + (he ? " גרם" : " g"); q("pt").textContent = nf(Math.round(c * 100), 0);
    q("mm").textContent = "≈ " + nf(6.5 * s, 1) + (he ? " מ\"מ" : " mm"); q("ar").textContent = nf(Math.pow(c, 2 / 3) * 100, 0) + "%";
    cur.setAttribute("r", (3.25 * s).toFixed(3));
    const cl = sec.querySelector(".dt-cview .cl"); cl.textContent = nf(c, 2) + (he ? " קראט" : " ct"); cl.setAttribute("y", (Math.max(3.25, 3.25 * s) + 1.1).toFixed(2));
  }
  r.addEventListener("input", up); up();
  return () => r.removeEventListener("input", up);
}

export function mount(root, ctx) {
  const he = ctx.lang === "he", offs = [];
  const ray = root.querySelector("[data-ray]"); if (ray) offs.push(mountRay(ray, he));
  const col = root.querySelector("[data-colour]"); if (col) offs.push(mountColour(col, he));
  const cla = root.querySelector("#clarity"); if (cla) offs.push(mountClarity(cla, he));
  const car = root.querySelector("#carat"); if (car) offs.push(mountCarat(car, he));
  return () => offs.forEach((f) => f());
}
