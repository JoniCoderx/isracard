/* SILAVU guide — diamond tools: the shared shape data and the 2D drawings of the twelve shapes.
   Everything here is approximate and stated as such on the pages.

   ONE-CARAT REFERENCE SIZES (length × width, mm). These are typical face-up sizes of well-proportioned stones as
   published in common trade size charts, cross-checked with the standard trade weight-estimation formulas
   (carat ≈ L × W × depth × shape factor, e.g. round: D² × depth × 0.0061; oval 0.0062; emerald 0.0080; princess 0.0083;
   pear 0.0059; marquise 0.0058; heart 0.0059). Real stones vary with their depth, girdle and crown height: two one-carat
   rounds can differ by 0.3 mm or more. Other weights are derived by cube-root scaling (dimensions grow with ∛weight). */

export const SHAPES = ["round", "oval", "emerald", "radiant", "cushion", "princess", "pear", "marquise", "asscher", "heart", "baguette", "trillion"];
export const SLUG = { emerald: "emerald-cut" };                 // page slug when it differs from the shape key
export const slug = (k) => SLUG[k] || k;

export const NAMES = {
  round: ["Round Brilliant", "בריליאנט עגול"], oval: ["Oval", "אובל"], emerald: ["Emerald Cut", "אמרלד"],
  radiant: ["Radiant", "רדיאנט"], cushion: ["Cushion", "קושן"], princess: ["Princess", "פרינסס"], pear: ["Pear", "טיפה"],
  marquise: ["Marquise", "מרקיזה"], asscher: ["Asscher", "אשר"], heart: ["Heart", "לב"], baguette: ["Baguette", "באגט"],
  trillion: ["Trillion", "טריליאן"]
};

/* l, w: one-carat length × width (mm); style: brilliant | step | mixed; facets: a typical count (designs vary);
   dpt: a typical total depth % of width */
export const DATA = {
  round:    { l: 6.5, w: 6.5, style: "brilliant", facets: "57–58", dpt: "59–62.5" },
  oval:     { l: 7.7, w: 5.7, style: "brilliant", facets: "≈ 57", dpt: "58–62" },
  emerald:  { l: 7.0, w: 5.0, style: "step", facets: "≈ 50–58", dpt: "61–68" },
  radiant:  { l: 6.5, w: 5.2, style: "mixed", facets: "≈ 70", dpt: "61–67" },
  cushion:  { l: 5.7, w: 5.5, style: "brilliant", facets: "≈ 58–64", dpt: "61–67" },
  princess: { l: 5.5, w: 5.5, style: "brilliant", facets: "≈ 50–58", dpt: "68–75" },
  pear:     { l: 8.5, w: 5.5, style: "brilliant", facets: "≈ 56–58", dpt: "58–62" },
  marquise: { l: 10.0, w: 5.0, style: "brilliant", facets: "≈ 56–58", dpt: "58–62" },
  asscher:  { l: 5.5, w: 5.5, style: "step", facets: "≈ 58", dpt: "60–68" },
  heart:    { l: 6.5, w: 6.5, style: "brilliant", facets: "≈ 59", dpt: "56–62" },
  baguette: { l: 8.5, w: 4.3, style: "step", facets: "≈ 14", dpt: "60–70" },
  trillion: { l: 6.9, w: 8.0, style: "brilliant", facets: "≈ 31–50", dpt: "38–45" }
};

const TAU = Math.PI * 2;
/* outlines in a unit box: x across the width (−.5….5), y along the length (−r/2…r/2, r = l/w); 96 points */
function ring(n, f) { const p = []; for (let i = 0; i < n; i++) p.push(f((i / n) * TAU)); return p; }
function cutRect(hw, hl, c) { // a rectangle with cut corners (c = corner leg), clockwise from the top
  return [[-hw + c, -hl], [hw - c, -hl], [hw, -hl + c], [hw, hl - c], [hw - c, hl], [-hw + c, hl], [-hw, hl - c], [-hw, -hl + c]];
}
const OUT = {
  round: () => ring(96, (a) => [Math.cos(a) * .5, Math.sin(a) * .5]),
  oval: (r) => ring(96, (a) => [Math.cos(a) * .5, Math.sin(a) * r / 2]),
  cushion: (r) => ring(96, (a) => { const c = Math.cos(a), s = Math.sin(a), e = .62; return [Math.sign(c) * Math.pow(Math.abs(c), e) * .5, Math.sign(s) * Math.pow(Math.abs(s), e) * r / 2]; }),
  princess: () => [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]],
  emerald: (r) => cutRect(.5, r / 2, .17),
  radiant: (r) => cutRect(.5, r / 2, .1),
  asscher: () => cutRect(.5, .5, .2),
  baguette: (r) => [[-.5, -r / 2], [.5, -r / 2], [.5, r / 2], [-.5, r / 2]],
  marquise: (r) => { // two circular arcs meeting at the points (a lens), width 1, length r
    const hl = r / 2, R = (hl * hl + .25) / 1, d = R - .5, p = [], a0 = Math.asin(hl / R);
    for (let i = 0; i <= 48; i++) { const a = -a0 + (2 * a0 * i) / 48; p.push([R * Math.cos(a) - d, R * Math.sin(a)]); }
    for (let i = 1; i < 48; i++) { const a = Math.PI - a0 + (2 * a0 * i) / 48; p.push([R * Math.cos(a) + d, R * Math.sin(a)]); }
    return p; },
  heart: () => { // two lobes (circles) over gently convex sides that meet in the point
    const cr = .27, cx = .23, top = -.5, cy = top + cr, tip = .5, ny = cy - Math.sqrt(cr * cr - cx * cx), R = [];
    const a1 = Math.atan2(ny - cy, -cx); // the notch, seen from the right lobe's centre
    for (let i = 0; i <= 24; i++) { const a = a1 * (1 - i / 24); R.push([cx + cr * Math.cos(a), cy + cr * Math.sin(a)]); }
    for (let i = 1; i <= 24; i++) { const y = cy + (tip - cy) * (i / 24), t = (y - cy) / (tip - cy); R.push([.5 * (1 - Math.pow(t, 2)), y]); }
    const L = R.slice(0, -1).reverse().map(([x, y]) => [-x, y]);
    return R.concat(L.slice(0, -1)); },
  trillion: () => { const p = [], V = [[0, -.5], [.5, .37], [-.5, .37]]; for (let k = 0; k < 3; k++) { const A = V[k], B = V[(k + 1) % 3]; for (let i = 0; i < 32; i++) { const t = i / 32, mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, bul = Math.sin(Math.PI * t) * .05, ln = Math.hypot(mx, my) || 1; p.push([A[0] + (B[0] - A[0]) * t + mx / ln * bul, A[1] + (B[1] - A[1]) * t + my / ln * bul]); } } return p; }
};
/* pear: the point at the top, the round end at the bottom */
OUT.pear = (r) => { const yc = r / 2 - .5, tip = -r / 2, R = [];
  for (let i = 0; i <= 32; i++) { const y = tip + (yc - tip) * (i / 32), t = (yc - y) / (yc - tip); R.push([.5 * Math.pow(1 - Math.pow(t, 1.7), .75), y]); }
  for (let i = 1; i <= 24; i++) { const a = (i / 24) * Math.PI / 2; R.push([.5 * Math.cos(a), yc + .5 * Math.sin(a)]); }
  const L = R.slice(1, -1).reverse().map(([x, y]) => [-x, y]); return R.concat(L); };

export function outline(k) {
  const d = DATA[k], r = d.l / d.w; let p = OUT[k](r);
  // normalise to the exact unit box (width 1, length r) so mm scaling is exact
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity; for (const [x, y] of p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const sx = 1 / (x1 - x0), sy = r / (y1 - y0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  return p.map(([x, y]) => [(x - cx) * sx, (y - cy) * sy]);
}
export function polyArea(p) { let a = 0; for (let i = 0; i < p.length; i++) { const [x1, y1] = p[i], [x2, y2] = p[(i + 1) % p.length]; a += x1 * y2 - x2 * y1; } return Math.abs(a) / 2; }
/* fraction of the L × W box the outline covers */
const FILL = {}; for (const k of SHAPES) { const d = DATA[k]; FILL[k] = polyArea(outline(k)) / (d.l / d.w); }
export const fill = (k) => FILL[k];

/* size at any weight: dims scale with the cube root of weight */
export function dims(k, ct) { const d = DATA[k], s = Math.cbrt(ct); return { l: d.l * s, w: d.w * s, area: d.l * d.w * s * s * FILL[k] }; }
export const ROUND_AREA_1CT = () => dims("round", 1).area;

/* ---- 2D drawings: an outline plus a plausible facet pattern, as SVG path data in unit coordinates ---- */
function at(p, th) { // where a ray from the origin at angle th crosses the outline
  const dx = Math.cos(th), dy = Math.sin(th); let best = null, bt = Infinity;
  for (let i = 0; i < p.length; i++) { const [ax, ay] = p[i], [bx, by] = p[(i + 1) % p.length], ex = bx - ax, ey = by - ay, den = dx * ey - dy * ex; if (Math.abs(den) < 1e-12) continue;
    const t = (ax * ey - ay * ex) / den, u = (ax * dy - ay * dx) / den; if (t > 0 && u >= -1e-9 && u <= 1 + 1e-9 && t < bt) { bt = t; best = [dx * t, dy * t]; } }
  return best || [0, 0];
}
const f2 = (n) => Math.round(n * 1000) / 1000;
const M = (pts, close = true) => "M" + pts.map((q) => f2(q[0]) + " " + f2(q[1])).join("L") + (close ? "Z" : "");
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

export function facets(k) {
  const p = outline(k), d = DATA[k], r = d.l / d.w, lines = [];
  if (d.style === "step") {
    const hw = .5, hl = r / 2, c0 = k === "asscher" ? .2 : k === "emerald" ? .17 : 0, rings = k === "baguette" ? [0, .14, .26] : [0, .1, .19, .27];
    const R = rings.map((t) => cutRect(hw - t, hl - t, Math.max(0, c0 - t * .41)));
    R.slice(1).forEach((q) => lines.push(M(q)));
    const o = R[0], tb = R[R.length - 1]; for (let i = 0; i < o.length; i++) lines.push(M([o[i], tb[i]], false));
    if (k === "asscher") lines.push(M([tb[0], tb[4]], false), M([tb[2], tb[6]], false));
    return { outline: M(p), lines };
  }
  // brilliant / mixed: an octagonal table, eight bezels to the girdle, star points between them
  const n = k === "trillion" ? 6 : 8, tab = k === "princess" || k === "radiant" ? .6 : .55, star = .78, off = k === "princess" || k === "radiant" || k === "trillion" ? Math.PI / n : 0;
  const ang = (i) => -Math.PI / 2 + off + (i / n) * TAU;
  const G = (th) => at(p, th);
  const T = []; for (let i = 0; i < n; i++) { const th = ang(i) + Math.PI / n; T.push(mix([0, 0], G(th), tab)); }
  lines.push(M(T));
  for (let i = 0; i < n; i++) {
    const th = ang(i) + Math.PI / n; lines.push(M([T[i], G(th)], false));                    // bezel lines
    const S = mix([0, 0], G(ang(i)), star);                                                  // star point
    lines.push(M([T[(i + n - 1) % n], S, T[i]], false));                                    // star facet
    lines.push(M([G(ang(i) - Math.PI / n), S, G(ang(i) + Math.PI / n)], false));             // upper girdle pair
    lines.push(M([S, G(ang(i))], false));
  }
  return { outline: M(p), lines };
}
const CACHE = {};
export function facetsCached(k) { return CACHE[k] || (CACHE[k] = facets(k)); }

/* an <svg> group of a stone in mm: centred at (cx, cy), width w mm, drawn at px/mm s; long axis vertical */
export function stoneGroup(k, cx, cy, wmm, cls = "dt-st") {
  const f = facetsCached(k);
  return `<g class="${cls}" transform="translate(${f2(cx)} ${f2(cy)}) scale(${f2(wmm)})"><path class="o" d="${f.outline}"/><path class="f" d="${f.lines.join("")}"/></g>`;
}
/* a self-contained small svg of a shape (for chips, results) */
export function stoneSVG(k, label = "") {
  const r = DATA[k].l / DATA[k].w, w = r >= 1 ? 1 / r : 1, h = w * r;
  return `<svg class="dt-svg" viewBox="${f2(-w / 2 - .04)} ${f2(-h / 2 - .04)} ${f2(w + .08)} ${f2(h + .08)}"${label ? ` role="img" aria-label="${label}"` : ' aria-hidden="true"'}>${stoneGroup(k, 0, 0, w)}</svg>`;
}

/* the 3D viewer is built by another part of the guide: load it if it exists, otherwise return null (callers keep 2D) */
let v3 = null;
export function loadViewer() {
  if (!v3) v3 = import("./diamond3d.js").then((m) => (m && typeof m.createDiamondViewer === "function" ? m : null)).catch(() => null);
  return v3;
}
export function webglOK() { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; } }
export const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* px per mm. Order: the Size Studio's calibration ("silavu.guide.cal", JSON {v, m, t, dpr, sw, sh}, trusted only on the same
   screen), then ours ("silavu.pxPerMm"), else an estimate by device class (as the Size Studio does). Saving writes both. */
export const PXMM_KEY = "silavu.pxPerMm", CAL_KEY = "silavu.guide.cal";
const sig = () => ({ dpr: Math.round((devicePixelRatio || 1) * 100) / 100, sw: screen.width, sh: screen.height });
export function getPxPerMm() {
  const g = sig();
  try { const s = JSON.parse(localStorage.getItem(CAL_KEY) || "null"); if (s && s.v > 1 && s.v < 20 && s.dpr === g.dpr && ((s.sw === g.sw && s.sh === g.sh) || (s.sw === g.sh && s.sh === g.sw))) return { v: s.v, cal: true }; } catch (e) {}
  try { const v = parseFloat(localStorage.getItem(PXMM_KEY)); if (v > 1 && v < 40) return { v, cal: true }; } catch (e) {}
  const coarse = matchMedia("(pointer: coarse)").matches, small = Math.min(screen.width, screen.height) < 600;
  return { v: coarse && small ? 6.1 : coarse ? 5.2 : 96 / 25.4, cal: false };
}
export function setPxPerMm(v) {
  try { localStorage.setItem(PXMM_KEY, String(v)); localStorage.setItem(CAL_KEY, JSON.stringify({ v, m: "card", t: Date.now(), ...sig() })); } catch (e) {}
}
export function clearPxPerMm() { try { localStorage.removeItem(PXMM_KEY); localStorage.removeItem(CAL_KEY); } catch (e) {} }

export const fmt = (n, d = 1, lang = "en") => n.toLocaleString(lang === "he" ? "he-IL" : "en-GB", { minimumFractionDigits: d, maximumFractionDigits: d });
