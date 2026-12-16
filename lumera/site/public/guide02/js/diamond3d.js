/* SILAVU — The Jewellery Guide · diamond3d.js — the guide's real-time diamond viewer (chapter 02 and its tools).

   PUBLIC API (stable — other modules import it):

     import { SHAPES, SHAPE_NAMES, SHAPE_SLUGS, SHAPE_INFO, createDiamondViewer, outlinePath, faceUpSize } from "./diamond3d.js";

     SHAPES        ["round","oval","emerald","radiant","cushion","princess","pear","marquise","asscher","heart","baguette","trillion"]
     SHAPE_NAMES   { round: ["Round Brilliant","בריליאנט עגול"], … }      // [en, he]
     SHAPE_SLUGS   { round: "round", emerald: "emerald-cut", … }          // page slugs under diamonds/
     SHAPE_INFO    { round: { family: "brilliant"|"step"|"mixed", lw: 1, mm1ct: [L, W] }, … }
                   lw   = length-to-width ratio of the modelled stone (a typical value, not a rule)
                   mm1ct= approximate face-up length × width in mm of a well-proportioned 1 ct stone (trade averages;
                          real stones vary by roughly ±5–10% with their proportions)
     outlinePath(shape, size = 100) → SVG path "d" of the face-up outline, centred in a size×size box (north up)
     faceUpSize(shape) → { L, W }   the stone's face-up length (north–south) and width in viewer units at setScale(1).
                   True relative size in two viewers: pick one mmPerUnit (e.g. 10) and call
                   v.setScale(lengthMM / (faceUpSize(shape).L * mmPerUnit)) on each.
     facetCount(shape) → number of facets in the model (girdle facets included)

     const v = createDiamondViewer(canvas, {
       shape: "round",          // any of SHAPES
       lang: "en" | "he",       // used for the canvas's aria-label
       interactive: true,       // drag to turn (horizontal; vertical too with a mouse or in inspect mode),
                                // keyboard ←/→ ↑/↓ and +/- when the canvas has focus
       autoRotate: true,        // slow turn while idle (off under prefers-reduced-motion)
       quality: "auto" | "low" | "high",
       onReady: (info) => {}    // after the first real frame (info.webgl === true), or at once with {webgl:false}
     })
     returns {
       setShape(name, { animate: true }),   // a light sweep crosses the stone and the new cut is revealed behind it
       setLight(azimuthRad, elevationRad),  // the movable key light (azimuth 0 = from the viewer's side, +π/2 =
                                            // from the right, −π/2 = from the left; elevation 0 = horizon, π/2 = straight overhead)
       setRotation(yRad),                   // the stone's turn about its vertical axis
       setZoom(z),                          // 1 = default framing, up to 4 (macro)
       setScale(s),                         // relative visual scale (eased). At 1 every cut is normalised so that
                                            // max(length, width, 0.8 × diagonal) = 1 unit, which fills ~60% of the
                                            // canvas's shorter side; for true relative sizes use faceUpSize() below
       pause(), resume(),                   // stop / restart drawing (also automatic offscreen and on hidden tabs)
       dispose(),                           // release the WebGL context, listeners and GPU memory
       ready,                               // Promise → {webgl:boolean} (first real frame, or fallback)
       // extras
       setTilt(xRad),                       // tilt the table towards (+) / away from (−) the viewer, −0.9…1.2
       setInspect(bool),                    // macro mode: closer framing, facet lines drawn, pinch / wheel zoom,
                                            // one-finger drag turns in both axes (touch-action: none only then)
       setAutoRotate(bool), setEdges(0…1),  // facet-line overlay opacity
       get shape, get state                 // {yaw, tilt, zoom, light:[az,el], webgl, quality}
     }

   HOW IT WORKS. Every cut is modelled as the intersection of its real facet planes (table, stars, bezels, upper and
   lower girdle facets, pavilion mains, steps, a faceted girdle), built from typical proportions. The fragment shader
   enters the stone at the visible facet, refracts (n = 2.42), follows the ray inside against the stone's own facet
   planes (internal and total internal reflection, Fresnel at every face) for up to 4–6 bounces and lets it out into a
   dark studio (softboxes, a scatter of small hard lights and the visitor's movable key light); dispersion splits the
   exiting light into three refractive indices (2.408 / 2.424 / 2.450), which is the fire. The heart, the only concave
   outline, is traced as one convex half and its mirror (a ray reaching the plane of symmetry simply continues into
   the other half).

   RESOURCES. One WebGLRenderer (one WebGL context) per viewer, created only when the canvas comes within ~250px of
   the viewport and the reader has stopped scrolling for ~450ms; shaders compile with compileAsync and the canvas
   shows a still of the stone (media/diamonds/<shape>-600.webp) until its first real frame. Drawing stops offscreen
   and on hidden tabs; resolution, fire and bounces step down on a slow device. Two or three viewers per page are fine.
*/
import * as THREE from "three";

export const SHAPES = ["round", "oval", "emerald", "radiant", "cushion", "princess", "pear", "marquise", "asscher", "heart", "baguette", "trillion"];
export const SHAPE_NAMES = {
  round: ["Round Brilliant", "בריליאנט עגול"], oval: ["Oval", "אובל"], emerald: ["Emerald Cut", "אמרלד"], radiant: ["Radiant", "רדיאנט"],
  cushion: ["Cushion", "קושן"], princess: ["Princess", "פרינסס"], pear: ["Pear", "טיפה"], marquise: ["Marquise", "מרקיזה"],
  asscher: ["Asscher", "אשר"], heart: ["Heart", "לב"], baguette: ["Baguette", "באגט"], trillion: ["Trillion", "טריליון"],
};
export const SHAPE_SLUGS = { round: "round", oval: "oval", emerald: "emerald-cut", radiant: "radiant", cushion: "cushion", princess: "princess", pear: "pear", marquise: "marquise", asscher: "asscher", heart: "heart", baguette: "baguette", trillion: "trillion" };
export const SHAPE_INFO = {
  round: { family: "brilliant", lw: 1.0, mm1ct: [6.4, 6.4] },
  oval: { family: "brilliant", lw: 1.38, mm1ct: [7.8, 5.7] },
  emerald: { family: "step", lw: 1.42, mm1ct: [7.0, 5.0] },
  radiant: { family: "mixed", lw: 1.25, mm1ct: [6.5, 5.2] },
  cushion: { family: "brilliant", lw: 1.05, mm1ct: [5.8, 5.5] },
  princess: { family: "mixed", lw: 1.0, mm1ct: [5.5, 5.5] },
  pear: { family: "brilliant", lw: 1.6, mm1ct: [8.5, 5.3] },
  marquise: { family: "brilliant", lw: 2.0, mm1ct: [10.0, 5.0] },
  asscher: { family: "step", lw: 1.0, mm1ct: [5.5, 5.5] },
  heart: { family: "brilliant", lw: 0.96, mm1ct: [6.3, 6.5] },
  baguette: { family: "step", lw: 2.4, mm1ct: [10.0, 4.2] },
  trillion: { family: "brilliant", lw: 0.92, mm1ct: [6.5, 7.0] },
};

const TAU = Math.PI * 2, D2R = Math.PI / 180, EL = 1.0;   // the camera looks down at 57°

/* ───────────────────────── outlines (x across, z along; width 1; north = +z; clockwise) ───────────────────────── */
function fromHalf(f, n = 400) {           // f(t), t 0→1, north→south on the east side (x ≥ 0)
  const R = []; for (let i = 0; i <= n; i++) R.push(f(i / n));
  const L = []; for (let i = n - 1; i >= 1; i--) { const p = R[i]; L.push([-p[0], p[1]]); }
  return R.concat(L);
}
function polyCut(W, L, k) {               // a rectangle with 45° cut corners (k = corner leg)
  const x = W / 2, z = L / 2;
  return k > 0 ? [[-x + k, z], [x - k, z], [x, z - k], [x, -z + k], [x - k, -z], [-x + k, -z], [-x, -z + k], [-x, z - k]] : [[-x, z], [x, z], [x, -z], [-x, -z]];
}
function heartHalf() {                    // the west half, closed by the line of symmetry, clockwise from the tip
  const c = [-0.23, 0.18], r = 0.27, T = [0, -0.5];
  let lo = Math.PI * 0.55, hi = Math.PI * 1.45; const g = (th) => (c[0] - T[0]) * Math.cos(th) + (c[1] - T[1]) * Math.sin(th) + r;
  for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (g(lo) * g(m) <= 0) hi = m; else lo = m; }
  const zc = c[1] + Math.sqrt(r * r - c[0] * c[0]), tt = (lo + hi) / 2, thC = Math.atan2(zc - c[1], 0 - c[0]); // the cleft, on the line of symmetry
  const pts = [T]; const P = [c[0] + r * Math.cos(tt), c[1] + r * Math.sin(tt)];
  for (let i = 1; i <= 24; i++) { const s = i / 24; pts.push([T[0] + (P[0] - T[0]) * s, T[1] + (P[1] - T[1]) * s]); }
  const n = 160; let a0 = tt, a1 = thC; while (a1 > a0) a1 -= TAU;
  for (let i = 1; i <= n; i++) { const a = a0 + (a1 - a0) * (i / n); pts.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]); }
  pts[pts.length - 1] = [0, zc];
  return pts;
}
function trillionPoly() {                 // three gently curved sides, each cut as three flats
  const V = [0, 120, 240].map((a) => [Math.sin(a * D2R) * 0.5774, Math.cos(a * D2R) * 0.5774]); const pts = [], sag = 0.05;
  for (let k = 0; k < 3; k++) { const a = V[k], b = V[(k + 1) % 3], mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2, ln = Math.hypot(mx, mz);
    for (const s of [0, 0.3, 0.7]) { const bul = Math.sin(Math.PI * s) * sag / Math.sin(Math.PI * 0.3) * (s ? 0.82 : 0); pts.push([a[0] + (b[0] - a[0]) * s + (mx / ln) * bul, a[1] + (b[1] - a[1]) * s + (mz / ln) * bul]); } }
  return pts;
}
const OUTLINE = {
  round: () => fromHalf((t) => [0.5 * Math.sin(Math.PI * t), 0.5 * Math.cos(Math.PI * t)]),
  oval: () => fromHalf((t) => [0.5 * Math.sin(Math.PI * t), 0.69 * Math.cos(Math.PI * t)]),
  cushion: () => fromHalf((t) => { const a = Math.PI * t, s = Math.sin(a), c = Math.cos(a), e = 2 / 3.1; return [0.5 * Math.pow(Math.abs(s), e), 0.525 * Math.sign(c) * Math.pow(Math.abs(c), e)]; }),
  marquise: () => fromHalf((t) => { const z = Math.cos(Math.PI * t), R = 1.25; return [Math.max(0, Math.sqrt(R * R - z * z) - (R - 0.5)), z]; }),
  pear: () => fromHalf((t) => { const L = 1.6, zt = L / 2, z0 = -L / 2 + 0.5;
    if (t < 0.62) { const z = zt - (t / 0.62) * (zt - z0), s = (z - z0) / (zt - z0); return [0.5 * (1 - Math.pow(s, 1.55)), z]; }
    const f = ((t - 0.62) / 0.38) * Math.PI / 2; return [0.5 * Math.cos(f), z0 - 0.5 * Math.sin(f)]; }),
  princess: () => polyCut(1, 1, 0), emerald: () => polyCut(1, 1.42, 0.15), asscher: () => polyCut(1, 1, 0.215), radiant: () => polyCut(1, 1.25, 0.12),
  baguette: () => polyCut(1, 2.4, 0), trillion: trillionPoly, heart: heartHalf,
};
const MIRROR = { heart: true };

/* the facet plan of each cut: brilliant crowns and pavilions on the outline, or rows of steps */
const PLAN = {
  round: { kind: "brilliant", anchors: [0, 45, 90, 135, 180, 225, 270, 315], table: 0.56, crown: 34.5, pav: 40.8, girdle: 0.03, star: 0.5, lower: 0.77, gN: 32 },
  oval: { kind: "brilliant", anchors: [0, 45, 90, 135, 180, 225, 270, 315], table: 0.57, crown: 34, pav: 40.5, girdle: 0.03, star: 0.5, lower: 0.78, gN: 32 },
  cushion: { kind: "brilliant", anchors: [0, 45, 90, 135, 180, 225, 270, 315], table: 0.6, crown: 36, pav: 41.5, girdle: 0.034, star: 0.55, lower: 0.72, gN: 32 },
  pear: { kind: "brilliant", arc: [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875], table: 0.56, crown: 34, pav: 41, girdle: 0.03, star: 0.5, lower: 0.78, gN: 32 },
  marquise: { kind: "brilliant", arc: [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875], table: 0.57, crown: 34, pav: 41, girdle: 0.03, star: 0.5, lower: 0.8, gN: 32 },
  princess: { kind: "brilliant", anchors: [0, 45, 90, 135, 180, 225, 270, 315], stepCrown: [[0.05, 38], [0.06, 28]], chev: [[0.05, 0.3, 30, 1], [0.16, 0.16, 18, 3], [0.3, 0.06, 8, 5]], table: 0.7, crown: 33, pav: 41, girdle: 0.03, star: 0.45, lower: 0.62, diagPav: 1.45 },
  radiant: { kind: "brilliant", anchors: [0, 45, 90, 135, 180, 225, 270, 315], stepCrown: [[0.045, 40], [0.045, 32], [0.045, 24]], chev: [[0.05, 0.28, 30, 1], [0.16, 0.14, 16, 3]], table: 0.65, crown: 35, pav: 41, girdle: 0.03, star: 0.5, lower: 0.68, diagPav: 1.25 },
  trillion: { kind: "brilliant", arc: [0, 1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6], stepCrown: [[0.05, 36], [0.06, 26]], table: 0.6, crown: 31, pav: 39, girdle: 0.028, star: 0.5, lower: 0.74 },
  heart: { kind: "brilliant", arc: [0, 0.2, 0.42, 0.6, 0.77, 0.9], table: 0.56, crown: 33, pav: 41, diagPav: 0.82, girdle: 0.03, star: 0.5, lower: 0.78, gN: 22 },
  emerald: { kind: "step", table: 0.64, crown: [[0.06, 41], [0.06, 33], [0.06, 25]], pavRows: [[0.12, 52], [0.14, 44], [9, 38]], girdle: 0.03 },
  asscher: { kind: "step", table: 0.58, crown: [[0.07, 41], [0.07, 34], [0.07, 27]], pavRows: [[0.1, 55], [0.12, 47], [9, 40]], girdle: 0.03 },
  baguette: { kind: "step", table: 0.66, crown: [[0.17, 36]], pavRows: [[0.2, 48], [9, 40]], girdle: 0.03 },
};

/* ───────────────────────── geometry helpers ───────────────────────── */
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function plane3(a, b, c, inside) { const n = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a)).normalize(); let d = n.dot(a); if (n.dot(inside) > d) { n.negate(); d = -d; } return { n, d }; }
function meet3(p, q, r) { const a = q.n.clone().cross(r.n), det = p.n.dot(a); if (Math.abs(det) < 1e-9) return null;
  return a.multiplyScalar(p.d).add(r.n.clone().cross(p.n).multiplyScalar(q.d)).add(p.n.clone().cross(q.n).multiplyScalar(r.d)).divideScalar(det); }
const hPlane = (y) => ({ n: V(0, 1, 0), d: y });
function angOf(nx, nz) { let a = Math.atan2(nx, nz); if (a < 0) a += TAU; return a; }
function angDiff(a, b) { let d = a - b; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU; return d; }

/* a polygon with arc length and per-segment outward normals; `closedByMirror`: the last segment (back to the start)
   lies on the line of symmetry and is not part of the girdle */
function prepOutline(pts) {
  const n = pts.length, seg = [], cum = [0]; let L = 0;
  for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1e-9;
    seg.push({ a, b, l, nx: -dz / l, nz: dx / l, ang: angOf(-dz / l, dx / l) }); L += l; cum.push(L); }
  // centroid (area)
  let A = 0, cx = 0, cz = 0; for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n], cr = a[0] * b[1] - b[0] * a[1]; A += cr; cx += (a[0] + b[0]) * cr; cz += (a[1] + b[1]) * cr; }
  return { pts, seg, cum, L, area: Math.abs(A / 2), cx: cx / (3 * A), cz: cz / (3 * A) };
}
function pointAt(o, s) { s = ((s % o.L) + o.L) % o.L; let lo = 0, hi = o.seg.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (o.cum[m + 1] < s) lo = m + 1; else hi = m; }
  const g = o.seg[lo], u = (s - o.cum[lo]) / g.l; return { x: g.a[0] + (g.b[0] - g.a[0]) * u, z: g.a[1] + (g.b[1] - g.a[1]) * u, i: lo, nx: g.nx, nz: g.nz }; }
function anchorAt(o, deg) {
  const phi = ((deg % 360) + 360) % 360 * D2R, S = o.seg, n = S.length;
  // a flat run facing exactly this way → its middle
  let run = []; for (let i = 0; i < n; i++) if (Math.abs(angDiff(S[i].ang, phi)) < 1e-5) run.push(i);
  if (run.length) { // runs may wrap; take the longest contiguous one
    const s0 = o.cum[run[0]], s1 = o.cum[run[run.length - 1] + 1]; const p = pointAt(o, (s0 + s1) / 2); return { x: p.x, z: p.z, s: (s0 + s1) / 2, nx: Math.sin(phi), nz: Math.cos(phi) };
  }
  for (let i = 0; i < n; i++) { const pa = S[(i - 1 + n) % n].ang, pb = S[i].ang; if (angDiff(phi, pa) >= 0 && angDiff(pb, phi) > 0 && angDiff(pb, pa) > 0) { const p = S[i].a; return { x: p[0], z: p[1], s: o.cum[i], nx: Math.sin(phi), nz: Math.cos(phi) }; } }
  return null;
}

/* an anchor by arc length from the outline's start; at a corner the facet faces along the corner's bisector */
function anchorArc(o, s, south) {
  const p = pointAt(o, s), e = o.L * 2e-4, a = pointAt(o, s - e), b = pointAt(o, s + e); let nx = a.nx + b.nx, nz = a.nz + b.nz; const l = Math.hypot(nx, nz); nx /= l; nz /= l;
  if (south) { nx = 0; nz = -1; }
  return { x: p.x, z: p.z, s, nx, nz };
}

/* ───────────────────────── facet planes ───────────────────────── */
function brilliantPlanes(shape, o, P) {
  const planes = [], hg = P.girdle / 2, c = P.crown * D2R, C = { x: o.cx, z: MIRROR[shape] ? o.cz : o.cz };
  const hT = hg + (1 - P.table) * 0.5 * Math.tan(c), hS = hT - P.star * (hT - hg);
  const D = 0.5 * Math.tan(P.pav * D2R) * (P.diagPav || 1), yC = -hg - D, yL = -hg - P.lower * D;
  const mirror = !!MIRROR[shape];
  if (mirror) C.x = 0;
  const inside = V(mirror ? -0.18 : C.x, (hT + yC) * 0.35, C.z);
  // anchors
  const A = P.arc ? P.arc.map((f) => anchorArc(o, f * (mirror ? o.cum[o.seg.length - 1] : o.L), mirror && f === 0)) : P.anchors.map((d) => anchorAt(o, d));
  const nA = A.length;
  const top = (p) => V(p.x, hg, p.z), bot = (p) => V(p.x, -hg, p.z);
  const add = (pl, tag) => { pl.tag = tag; planes.push(pl); return pl; };
  // bezels and pavilion mains
  const bez = A.map((a) => { const n = V(a.nx * Math.sin(c), Math.cos(c), a.nz * Math.sin(c)); return { n, d: n.dot(top(a)) }; });
  const Cu = V(C.x, yC, C.z);
  const main = A.map((a) => { const sk = a.nx * (a.x - C.x) + a.nz * (a.z - C.z); const n = V(a.nx * D, -Math.max(0.02, sk), a.nz * D).normalize(); return { n, d: n.dot(Cu) }; });
  // table corners on the bezels
  const T = A.map((a, k) => { const N = bez[k].n, dx = a.x - C.x, dz = a.z - C.z; const s = (bez[k].d - N.y * hT - N.x * C.x - N.z * C.z) / (N.x * dx + N.z * dz); return V(C.x + s * dx, hT, C.z + s * dz); });
  if (P.stepCrown) { stepPlanes(shape, o, { girdle: P.girdle, crown: P.stepCrown, pavRows: [] }).forEach((p) => { if (p.tag !== "girdle") add(p, p.tag); }); A.forEach((a, k) => add(main[k], "main")); }
  else { add(hPlane(hT), "table"); A.forEach((a, k) => { add(bez[k], "bezel"); add(main[k], "main"); }); }
  const pairs = []; for (let k = 0; k < nA; k++) { const j = (k + 1) % nA; if (mirror && k === nA - 1) break; pairs.push([k, j]); }
  for (const [k, j] of pairs) {
    const a = A[k], b = A[j];
    let sb = b.s; if (sb <= a.s) sb += o.L; const M = pointAt(o, (a.s + sb) / 2);
    let S = meet3(bez[k], bez[j], hPlane(hS)); const Lp = meet3(main[k], main[j], hPlane(yL));
    if (S && !P.stepCrown) {   // a star tip that falls outside its place (flat sides meeting at a corner) is set by hand
      const tm = T[k].clone().add(T[j]).multiplyScalar(0.5), mm = top(M), u = S.clone().sub(tm), w = mm.clone().sub(tm); u.y = 0; w.y = 0;
      const f = u.dot(w) / Math.max(1e-9, w.lengthSq()), off = u.clone().addScaledVector(w, -f).length() / Math.max(1e-9, w.length());
      if (!(f > 0.2 && f < 0.85 && off < 0.35)) { S = tm.clone().lerp(mm, 0.5); S.y = hS; }
      const sp = plane3(T[k], T[j], S, inside); if (sp.n.y < 0.55) { S = tm.clone().lerp(mm, 0.5); S.y = hS; }
    }
    if (S && !P.stepCrown) { add(plane3(T[k], T[j], S, inside), "star"); add(plane3(S, top(a), top(M), inside), "ug"); add(plane3(S, top(M), top(b), inside), "ug"); }
    if (Lp) { add(plane3(Lp, bot(a), bot(M), inside), "lg"); add(plane3(Lp, bot(M), bot(b), inside), "lg"); }
  }
  if (mirror) {
    // the cleft: one facet on each side runs from the table down into the notch, crown and pavilion alike
    const last = A[nA - 1], k = nA - 1, cl = { x: 0, z: o.pts[o.pts.length - 1][1] };
    const zm = cl.z - (hT - hg) / Math.tan(c) * 1.1, Tm = V(0, hT, zm);
    add(plane3(T[k], Tm, V(0, hg, cl.z), inside), "cleft");
    add(plane3(Cu, V(0, -hg, cl.z), bot(last), inside), "cleft");
    const M = pointAt(o, (last.s + o.cum[o.seg.length - 1]) / 2);
    add(plane3(T[k], top(last), top(M), inside), "ug");
    add({ n: V(1, 0, 0), d: 0 }, "mirror");
  }
  // chevrons: pairs of pavilion facets angled off each straight side (princess, radiant)
  if (P.chev) for (const e of girdlePlanes(o, 0, false)) {
    const seg = o.seg.find((g) => Math.abs(g.nx - e.n.x) < 1e-6 && Math.abs(g.nz - e.n.z) < 1e-6); if (!seg || seg.l < 0.3) continue;
    const t = V(-e.n.z, 0, e.n.x), mid = V((seg.a[0] + seg.b[0]) / 2, -hg, (seg.a[1] + seg.b[1]) / 2), sk = e.n.x * (mid.x - C.x) + e.n.z * (mid.z - C.z), pSide = Math.atan2(D, sk);
    for (const [w, off, gam, dp] of P.chev) for (const sg of [-1, 1]) {
      const g = gam * D2R * sg, dir = e.n.clone().multiplyScalar(Math.cos(g)).addScaledVector(t, Math.sin(g)), a = pSide - dp * D2R;
      const n = V(dir.x * Math.sin(a), -Math.cos(a), dir.z * Math.sin(a)), Qp = mid.clone().addScaledVector(t, off * sg * seg.l).addScaledVector(e.n, -w); Qp.y = -hg - w * Math.tan(pSide);
      add({ n, d: n.dot(Qp) }, "chev"); }
  }
  // the girdle: vertical facets round the outline
  girdlePlanes(o, P.gN, mirror).forEach((p) => add(p, "girdle"));
  return planes;
}
function girdlePlanes(o, count, mirror) {
  const out = [], S = o.seg, nSeg = mirror ? S.length - 1 : S.length;
  if (!count) { for (let i = 0; i < nSeg; i++) { const g = S[i], n = V(g.nx, 0, g.nz); out.push({ n, d: n.x * g.a[0] + n.z * g.a[1] }); } return dedupe(out); }
  const Lg = mirror ? o.cum[nSeg] : o.L;
  for (let i = 0; i < count; i++) { const s = (i + 0.5) / count * Lg; const p = pointAt(o, s); const n = V(p.nx, 0, p.nz); out.push({ n, d: n.x * p.x + n.z * p.z }); }
  if (mirror) { const n = V(0, 0, -1); out.push({ n, d: 0.5 - 0.004 }); }   // the tip, protected by a hair of girdle
  return out;
}
function dedupe(list) { const out = []; for (const p of list) if (!out.some((q) => q.n.dot(p.n) > 0.99999 && Math.abs(q.d - p.d) < 1e-6)) out.push(p); return out; }

function stepPlanes(shape, o, P) {
  const planes = [], hg = P.girdle / 2, edges = girdlePlanes(o, 0, false);
  const add = (pl, tag) => { pl.tag = tag; planes.push(pl); };
  edges.forEach((e) => add(e, "girdle"));
  // crown rows, girdle → table
  let inset = 0, h = hg;
  for (const [w, deg] of P.crown) { const a = deg * D2R; for (const e of edges) { const n = V(e.n.x * Math.sin(a), Math.cos(a), e.n.z * Math.sin(a)); const p = V(e.n.x * (e.d - inset), h, e.n.z * (e.d - inset)); add({ n, d: n.dot(p) }, "crown"); } inset += w; h += w * Math.tan(a); }
  add(hPlane(h), "table");
  inset = 0; let y = -hg;
  for (const [w, deg] of P.pavRows) { const a = deg * D2R; for (const e of edges) { const n = V(e.n.x * Math.sin(a), -Math.cos(a), e.n.z * Math.sin(a)); const p = V(e.n.x * (e.d - inset), y, e.n.z * (e.d - inset)); add({ n, d: n.dot(p) }, "pav"); } inset += w; y -= w * Math.tan(a); }
  return planes;
}

/* the solid: a box clipped by every facet plane in turn */
function clipSolid(planes) {
  const EPS = 1e-9; let faces = [];
  const B = 3, box = [[V(1, 0, 0), B], [V(-1, 0, 0), B], [V(0, 1, 0), B], [V(0, -1, 0), B], [V(0, 0, 1), B], [V(0, 0, -1), B]];
  // start from the box's own faces
  for (const [n, d] of box) { const u = Math.abs(n.y) > 0.5 ? V(1, 0, 0) : V(0, 1, 0), w = n.clone().cross(u); u.copy(w.clone().cross(n));
    const c = n.clone().multiplyScalar(d), v = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => c.clone().addScaledVector(u, a * B).addScaledVector(w, b * B)); faces.push({ v, pl: -1 }); }
  planes.forEach((pl, id) => {
    const out = [], cap = [];
    for (const f of faces) { const vs = f.v, res = [];
      for (let i = 0; i < vs.length; i++) { const a = vs[i], b = vs[(i + 1) % vs.length], da = pl.n.dot(a) - pl.d, db = pl.n.dot(b) - pl.d;
        if (da <= EPS) res.push(a); if (Math.abs(da) <= EPS) cap.push(a);
        if ((da < -EPS && db > EPS) || (da > EPS && db < -EPS)) { const p = a.clone().lerp(b, da / (da - db)); res.push(p); cap.push(p); } }
      const clean = res.filter((p, i) => p.distanceToSquared(res[(i + 1) % res.length]) > 1e-16);
      if (clean.length >= 3) out.push({ v: clean, pl: f.pl }); }
    const uq = []; for (const p of cap) if (!uq.some((q) => q.distanceToSquared(p) < 1e-14)) uq.push(p);
    if (uq.length >= 3) { const c = uq.reduce((s, p) => s.add(p), V(0, 0, 0)).divideScalar(uq.length), u = uq[0].clone().sub(c).normalize(), w = pl.n.clone().cross(u);
      uq.sort((p, q) => Math.atan2(p.clone().sub(c).dot(w), p.clone().sub(c).dot(u)) - Math.atan2(q.clone().sub(c).dot(w), q.clone().sub(c).dot(u)));
      out.push({ v: uq, pl: id }); }
    faces = out;
  });
  const area = (f) => { let s = V(0, 0, 0); for (let i = 1; i < f.v.length - 1; i++) s.add(f.v[i].clone().sub(f.v[0]).cross(f.v[i + 1].clone().sub(f.v[0]))); return s.length() / 2; };
  return faces.filter((f) => f.pl >= 0 && area(f) > 1e-7);
}

/* everything the viewer needs for one cut, built once per page and cached */
const SOLID = {};
function solidData(shape) {
  if (SOLID[shape]) return SOLID[shape];
  const P = PLAN[shape], o = prepOutline(OUTLINE[shape]()), mirror = !!MIRROR[shape];
  const planes = P.kind === "step" ? stepPlanes(shape, o, P) : brilliantPlanes(shape, o, P);
  let faces = clipSolid(planes);
  // the planes that really bound the stone, renumbered
  const used = [...new Set(faces.map((f) => f.pl))]; const idx = new Map(used.map((p, i) => [p, i]));
  let mirrorId = -1; used.forEach((p, i) => { if (planes[p].tag === "mirror") mirrorId = i; });
  // centre and scale: the longest face-up dimension becomes 1
  const all = faces.flatMap((f) => f.v); const bb = new THREE.Box3().setFromPoints(all);
  if (mirror) { bb.max.x = Math.max(bb.max.x, -bb.min.x); }
  const size = new THREE.Vector3(); bb.getSize(size); const k = 1 / Math.max(size.x, size.z, 0.8 * Math.hypot(size.x, size.z)), cen = new THREE.Vector3(); bb.getCenter(cen); if (mirror) cen.x = 0;
  const pl = used.map((p) => { const q = planes[p]; return { n: q.n.clone(), d: (q.d - q.n.dot(cen)) * k, tag: q.tag }; });
  faces = faces.map((f) => ({ v: f.v.map((p) => p.clone().sub(cen).multiplyScalar(k)), pl: idx.get(f.pl) }));
  // mesh: fan triangles, flat normals; the heart's west half and its mirror
  const pos = [], nor = [], edges = [];
  const emit = (f, flip) => { const n = pl[f.pl].n.clone(); if (flip) n.x = -n.x; const vs = f.v.map((p) => (flip ? V(-p.x, p.y, p.z) : p));
    for (let i = 1; i < vs.length - 1; i++) { let a = vs[0], b = vs[i], c = vs[i + 1]; if (b.clone().sub(a).cross(c.clone().sub(a)).dot(n) < 0) { const t = b; b = c; c = t; }
      pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z); for (let j = 0; j < 3; j++) nor.push(n.x, n.y, n.z); }
    for (let i = 0; i < vs.length; i++) { const a = vs[i], b = vs[(i + 1) % vs.length]; edges.push(a.x, a.y, a.z, b.x, b.y, b.z); } };
  for (const f of faces) { if (f.pl === mirrorId) continue; emit(f, false); if (mirror) emit(f, true); }
  const arr = new Float32Array(96 * 4); pl.slice(0, 96).forEach((p, i) => arr.set([p.n.x, p.n.y, p.n.z, p.d], i * 4));
  if (pl.length > 96) console.warn("diamond3d: too many facets", shape, pl.length);
  const ys = all.map((p) => p.y); const depth = (Math.max(...ys) - Math.min(...ys));
  const facets = faces.filter((f) => f.pl !== mirrorId).length * (mirror ? 2 : 1) - (mirror ? faces.filter((f) => f.pl !== mirrorId && Math.abs(pl[f.pl].n.x) < 1e-6).length : 0);
  return (SOLID[shape] = { pos: new Float32Array(pos), nor: new Float32Array(nor), edges: new Float32Array(edges), planes: arr, count: Math.min(96, pl.length), mirror: mirrorId,
    facets, depthPct: depth / size.x * 100, faceUp: { L: size.z * k, W: size.x * k }, outline: o, radius: Math.sqrt(0.25 + (depth * k) ** 2 / 4 + 0.25) });
}

/* the face-up outline as an SVG path (north up), for drawings and the fallback */
export function outlinePath(shape, size = 100) {
  let pts = OUTLINE[shape]();
  if (MIRROR[shape]) { const w = pts.slice(); pts = w.concat(w.slice(1, -1).reverse().map(([x, z]) => [-x, z])); }
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const [x, z] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
  const k = (size * 0.9) / Math.max(x1 - x0, z1 - z0), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, step = Math.max(1, Math.floor(pts.length / 160));
  let d = ""; for (let i = 0; i < pts.length; i += step) { const [x, z] = pts[i]; d += (i ? "L" : "M") + (size / 2 + (x - cx) * k).toFixed(2) + " " + (size / 2 - (z - cz) * k).toFixed(2); }
  return d + "Z";
}
export function facetCount(shape) { return solidData(shape).facets; }
/* the stone's face-up length (north–south) and width in viewer units at setScale(1); for true relative sizes, e.g.
   const u = faceUpSize("oval"); v.setScale(lengthMM / (u.L * mmPerUnit))  — with one mmPerUnit for every stone shown */
export function faceUpSize(shape) { const f = solidData(shape).faceUp; return { L: f.L, W: f.W }; }

/* ───────────────────────── the studio and the stone's material ───────────────────────── */
function studioScene() {
  const s = new THREE.Scene(); s.background = new THREE.Color(0x000000);
  const box = (w, h, x, y, z, I, col = [1, 1, 1]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col[0] * I, col[1] * I, col[2] * I), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  // a ring of softboxes high around the stone, the zenith left dark (where the camera would be): the table and the
  // crown then read as crisp light and dark, as in a real studio photograph
  for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + 0.3, el = 0.7, r = 9; box(3.6, 3.6, Math.cos(a) * Math.cos(el) * r, Math.sin(el) * r, Math.sin(a) * Math.cos(el) * r, i % 2 ? 1.5 : 2.1, i % 3 ? [1, 0.98, 0.95] : [0.95, 0.97, 1]); }
  box(2, 10, -9, 3, 2, 2.2, [1, 0.97, 0.92]);         // tall strips left and right
  box(2, 10, 9, 3, -2, 2.2, [0.94, 0.97, 1]);
  box(10, 1, 0, 2, -9, 1.4);                          // a long strip behind
  box(6, 1.6, 0, -2, 9, 0.45, [1, 0.95, 0.88]);       // a low warm card in front
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 80; i++) { const u = rnd() * TAU, v = 0.35 + rnd() * 1.6, r = 8, sz = 0.16 + rnd() * 0.3; box(sz, sz, Math.sin(v) * Math.cos(u) * r, Math.cos(v) * r, Math.sin(v) * Math.sin(u) * r, 4 + rnd() * 7); }
  const fl = new THREE.Mesh(new THREE.CircleGeometry(14, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.03, 0.029, 0.028) })); fl.rotation.x = -Math.PI / 2; fl.position.y = -4; s.add(fl);
  return s;
}
const VERT = /* glsl */`
  varying vec3 vPos; varying vec3 vN; varying vec3 vEye; varying mat3 vRot;
  void main(){ vPos = position; vN = normal; vEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz; vRot = mat3(modelMatrix);
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }`;
const FRAG = /* glsl */`
  uniform samplerCube uEnv; uniform vec4 uPlanes[96]; uniform int uN; uniform int uMir; uniform float uBright; uniform float uDisp; uniform int uB;
  uniform mat3 uEnvRot; uniform vec3 uKeyDir; uniform float uKey; uniform vec4 uWipe; uniform vec2 uWipeC; uniform vec2 uWipeDir; uniform float uFade;
  varying vec3 vPos; varying vec3 vN; varying vec3 vEye; varying mat3 vRot;
  vec3 envAt(vec3 d){ vec3 w = normalize(vRot * d); vec3 c = texture(uEnv, uEnvRot * w).rgb; float k = dot(w, uKeyDir);
    return c + uKey * (smoothstep(0.9962, 0.9992, k) * 26.0 + smoothstep(0.95, 1.0, k) * 0.9); }
  float fres(float c){ c = clamp(c, 0.0, 1.0); return 0.172 + 0.828 * pow(1.0 - c, 5.0); }
  vec3 trace(vec3 p, vec3 d, float sg){
    vec3 col = vec3(0.0); float thr = 1.0; int nb = 0;
    float ig = 2.424, ir = 2.424 - 0.016 * uDisp, ib = 2.424 + 0.026 * uDisp;
    for (int it = 0; it < 9; it++){ if (nb >= uB) break;
      float tm = 1e9; vec3 nm = vec3(0.0, 1.0, 0.0); int hit = -1;
      for (int i = 0; i < 96; i++){ if (i >= uN) break; vec3 n = uPlanes[i].xyz; float dn = dot(d, n);
        if (dn > 1e-5){ float t = (uPlanes[i].w - dot(p, n)) / dn; if (t < tm){ tm = t; nm = n; hit = i; } } }
      p += d * tm;
      if (hit == uMir){ d.x = -d.x; sg = -sg; continue; }
      nb++;
      vec3 rg = refract(d, -nm, ig);
      if (dot(rg, rg) < 1e-6){ d = reflect(d, nm); continue; }        /* total internal reflection */
      float F = fres(dot(d, nm));
      vec3 s = vec3(sg, 1.0, 1.0);
      vec3 rr = refract(d, -nm, ir), rb = refract(d, -nm, ib);
      vec3 e = vec3(dot(rr, rr) > 1e-6 ? envAt(rr * s).r : 0.0, envAt(rg * s).g, dot(rb, rb) > 1e-6 ? envAt(rb * s).b : 0.0);
      col += thr * (1.0 - F) * e;
      thr *= F; d = reflect(d, nm); if (thr < 0.015) break;
    }
    return col + thr * envAt(d * vec3(sg, 1.0, 1.0)) * 0.8;
  }
  void main(){
    float sw = dot(gl_FragCoord.xy - uWipeC, uWipeDir);
    if (uWipe.w > 0.5 && uWipe.z * (sw - uWipe.x) > 0.0) discard;
    vec3 n = normalize(vN); vec3 rd = normalize(vPos - vEye); if (dot(n, rd) > 0.0) n = -n;
    float Fr = fres(dot(-rd, n));
    vec3 refl = envAt(reflect(rd, n));
    vec3 p = vPos - n * 1e-4; vec3 d = refract(rd, n, 1.0 / 2.424); float sg = 1.0;
    if (uMir >= 0 && p.x > 0.0){ p.x = -p.x; d.x = -d.x; sg = -1.0; }
    vec3 tr = trace(p, d, sg);
    vec3 col = (Fr * refl + (1.0 - Fr) * tr) * uBright;
    float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col *= mix(0.6, 1.0, smoothstep(0.06, 0.85, lum));           /* crisp light and dark facets, not an even glow */
    if (uWipe.w > 0.5){ float b = (sw - uWipe.x) / uWipe.y; col += vec3(1.0, 0.94, 0.84) * exp(-b * b) * 1.6; }
    gl_FragColor = vec4(col * uFade, uFade);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

/* ───────────────────────── shared page state: when has the reader stopped scrolling ───────────────────────── */
let lastScroll = 0; let scrollHooked = false;
function hookScroll() { if (scrollHooked) return; scrollHooked = true; addEventListener("scroll", () => { lastScroll = performance.now(); }, { passive: true }); }
const FALLBACK = (shape) => new URL("../media/diamonds/" + shape + "-600.webp", import.meta.url).href;

/* ───────────────────────── the viewer ───────────────────────── */
export function createDiamondViewer(canvas, opts = {}) {
  hookScroll();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const phone = matchMedia("(max-width: 760px), (pointer: coarse)").matches;
  const st = { shape: SHAPES.includes(opts.shape) ? opts.shape : "round", yaw: 0.5, tilt: 0, zoom: 1, zoomT: 1, scale: 1, scaleT: 1, az: -0.75, el: 0.95,
    auto: opts.autoRotate !== false && !reduce, inspect: false, edges: 0, edgesT: 0, paused: false, visible: false, webgl: false, disposed: false };
  const interactive = opts.interactive !== false, lang = opts.lang === "he" ? "he" : "en";
  let resolveReady; const ready = new Promise((r) => (resolveReady = r));
  let readyDone = false; const announce = (info) => { if (readyDone) return; readyDone = true; resolveReady(info); try { opts.onReady && opts.onReady(info); } catch (e) { console.error(e); } };
  const setFallback = (on) => { canvas.style.backgroundImage = on ? `url("${FALLBACK(st.shape)}")` : ""; };
  canvas.style.backgroundRepeat = "no-repeat"; canvas.style.backgroundPosition = "center"; canvas.style.backgroundSize = "contain";
  setFallback(true);
  canvas.setAttribute("role", "img");
  const label = () => canvas.setAttribute("aria-label", lang === "he" ? `יהלום בליטוש ${SHAPE_NAMES[st.shape][1]}, מודל תלת־ממדי` : `${SHAPE_NAMES[st.shape][0]} diamond, interactive 3D model`);
  label();
  canvas.style.touchAction = "pan-y";

  /* GPU state (created lazily) */
  let renderer = null, scene, camera, envRT, stoneRoot, yawG, tiltG, cur = null, old = null, trans = null, raf = 0, io = null, ro = null;
  const Q = { disp: { value: phone ? 0.8 : 1 }, bounces: { value: opts.quality === "low" ? 3 : phone ? 4 : opts.quality === "high" ? 6 : 5 } };
  const U = { envRot: { value: new THREE.Matrix3() }, keyDir: { value: new THREE.Vector3() }, key: { value: 1 }, wipeC: { value: new THREE.Vector2() }, wipeDir: { value: new THREE.Vector2(0.94, 0.34).normalize() } };
  const MAXDPR = Math.min(devicePixelRatio || 1, opts.quality === "low" ? 1.25 : phone ? 2 : 2), MINDPR = phone ? Math.min(MAXDPR, 1.25) : 1;
  let dpr = opts.quality === "high" ? MAXDPR : phone ? Math.min(MAXDPR, 1.75) : Math.min(MAXDPR, 1.5);
  const edgeMat = new THREE.LineBasicMaterial({ color: 0xd9bd8f, transparent: true, opacity: 0, depthTest: true });

  function lightDir() { const c = Math.cos(st.el); U.keyDir.value.set(Math.sin(st.az) * c, Math.sin(st.el), Math.cos(st.az) * c).normalize(); U.envRot.value.setFromMatrix4(new THREE.Matrix4().makeRotationY(-st.az * 0.6)); }
  lightDir();

  function makeStone(shape) {
    const S = solidData(shape), g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(S.pos, 3)); g.setAttribute("normal", new THREE.BufferAttribute(S.nor, 3)); g.computeBoundingSphere();
    const m = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, transparent: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
      uniforms: { uEnv: { value: envRT.texture }, uPlanes: { value: S.planes }, uN: { value: S.count }, uMir: { value: S.mirror }, uBright: { value: 1.7 }, uDisp: Q.disp, uB: Q.bounces,
        uEnvRot: U.envRot, uKeyDir: U.keyDir, uKey: U.key, uWipe: { value: new THREE.Vector4(0, 40, 1, 0) }, uWipeC: U.wipeC, uWipeDir: U.wipeDir, uFade: { value: 1 } } });
    const mesh = new THREE.Mesh(g, m); const eg = new THREE.BufferGeometry(); eg.setAttribute("position", new THREE.BufferAttribute(S.edges, 3));
    const lines = new THREE.LineSegments(eg, edgeMat); mesh.add(lines);
    const holder = new THREE.Group(); holder.add(mesh); mesh.rotation.y = Math.PI; /* north (the pear's point, the heart's cleft) up on screen */ return { shape, holder, mesh, lines, mat: m, S };
  }
  function dropStone(s) { if (!s) return; s.holder.parent && s.holder.parent.remove(s.holder); s.mesh.geometry.dispose(); s.lines.geometry.dispose(); s.mat.dispose(); }

  function init() {
    if (renderer || st.disposed) return;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: !phone, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance" });
    } catch (e) { renderer = null; fail(e); return; }
    renderer.setClearColor(0x000000, 0); renderer.setPixelRatio(dpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0; renderer.outputColorSpace = THREE.SRGBColorSpace;
    canvas.addEventListener("webglcontextlost", onLost, false);
    scene = new THREE.Scene();
    envRT = new THREE.WebGLCubeRenderTarget(phone ? 128 : 256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    const studio = studioScene(), cc = new THREE.CubeCamera(0.1, 50, envRT); cc.update(renderer, studio);
    studio.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
    camera = new THREE.PerspectiveCamera(24, 1, 0.05, 50);
    tiltG = new THREE.Group(); yawG = new THREE.Group(); tiltG.add(yawG); scene.add(tiltG); stoneRoot = yawG;
    cur = makeStone(st.shape); yawG.add(cur.holder);
    resize();
    ro = new ResizeObserver(() => { resize(); invalidate(); }); ro.observe(canvas);
    let done = false; const go = () => { if (done) return; done = true; st.webgl = true; invalidate(); };
    try { renderer.compileAsync(scene, camera).then(go, go); } catch (e) { go(); }
    setTimeout(go, 5000);
  }
  function fail(e) { console.warn("diamond3d: WebGL unavailable, showing the still", e); st.webgl = false; setFallback(true); announce({ webgl: false }); }
  function onLost(e) { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; setFallback(true); }

  let W = 1, H = 1;
  function resize() {
    if (!renderer) return; const w = Math.max(1, canvas.clientWidth), h = Math.max(1, canvas.clientHeight); W = w; H = h;
    renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  function frameCamera() {
    // the longest face-up dimension (1) fills ~60% of the canvas's shorter side at zoom 1
    const tv = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), dist = 1 / (1.2 * tv * Math.min(1, camera.aspect)) / st.zoom, el = 0.92;
    camera.position.set(0, Math.sin(el) * dist, Math.cos(el) * dist); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
    return { dist, tv };
  }

  /* drawing: only when something moves; the loop stops by itself otherwise */
  let lastT = 0, fts = [], settle = 0, firstAt = 0, idleSince = performance.now(), vel = 0, autoSpeed = 0;
  const canRun = () => renderer && st.webgl && !st.paused && st.visible && !document.hidden && !st.disposed;
  function invalidate() { if (!raf && canRun()) { lastT = 0; raf = requestAnimationFrame(frame); } }
  function adapt(dt) {
    fts.push(dt); if (fts.length < 24) return; const avg = fts.reduce((a, b) => a + b, 0) / fts.length; fts = [];
    if (avg > 0.034) { if (dpr > MINDPR + 0.01) { dpr = Math.max(MINDPR, dpr - 0.25); resize(); } else if (Q.bounces.value > 3) Q.bounces.value--; else if (Q.disp.value > 0) Q.disp.value = 0; else if (dpr > 0.8) { dpr = Math.max(0.75, dpr - 0.25); resize(); } settle = 0; }
    else if (avg < 0.0175 && ++settle > 3) { settle = 0; if (Q.disp.value === 0) Q.disp.value = phone ? 0.8 : 1; else if (dpr < MAXDPR - 0.01) { dpr = Math.min(MAXDPR, dpr + 0.25); resize(); } else if (Q.bounces.value < (opts.quality === "high" ? 6 : phone ? 4 : 5)) Q.bounces.value++; }
  }
  const ease = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
  function frame(now) {
    raf = 0; if (!canRun()) return;
    const dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0; lastT = now; if (dt) adapt(dt);
    let moving = false;
    // the slow turn returns gently after the visitor lets go
    const idle = now - idleSince > 3500;
    const target = st.auto && idle && !st.inspect ? 0.16 : 0; autoSpeed += (target - autoSpeed) * Math.min(1, dt * 1.5);
    if (Math.abs(vel) > 0.0005) { st.yaw += vel * dt; vel *= Math.pow(0.04, dt); moving = true; } else vel = 0;
    if (autoSpeed > 0.0005) { st.yaw += autoSpeed * dt; moving = true; }
    if (Math.abs(st.zoomT - st.zoom) > 0.0005) { st.zoom += (st.zoomT - st.zoom) * Math.min(1, dt * 7 || 1); moving = true; } else st.zoom = st.zoomT;
    if (Math.abs(st.scaleT - st.scale) > 0.0005) { st.scale += (st.scaleT - st.scale) * Math.min(1, dt * 6 || 1); moving = true; } else st.scale = st.scaleT;
    if (Math.abs(st.edgesT - st.edges) > 0.003) { st.edges += (st.edgesT - st.edges) * Math.min(1, dt * 6 || 1); moving = true; } else st.edges = st.edgesT;
    edgeMat.opacity = st.edges * 0.55; edgeMat.visible = st.edges > 0.004;
    yawG.rotation.y = st.yaw; tiltG.rotation.x = st.tilt; yawG.scale.setScalar(st.scale);
    const { dist } = frameCamera();
    // the change of cut: a light sweep crosses the stone; behind it the new cut, ahead of it the old
    if (trans) {
      const u = Math.min(1, (now - trans.t0) / trans.dur), e = ease(u), cw = renderer.getPixelRatio();
      const rpx = (0.62 * st.scale / (dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)))) * (H / 2) * cw;
      const pos = -rpx * 1.15 + e * rpx * 2.3, soft = Math.max(8, rpx * 0.09);
      U.wipeC.value.set((W / 2) * cw, (H / 2) * cw);
      cur.mat.uniforms.uWipe.value.set(pos, soft, 1, 1); if (old) old.mat.uniforms.uWipe.value.set(pos, soft, -1, 1);
      cur.holder.scale.setScalar(0.965 + 0.035 * e); if (old) old.holder.scale.setScalar(1 + 0.02 * e);
      moving = true;
      if (u >= 1) { cur.mat.uniforms.uWipe.value.w = 0; cur.holder.scale.setScalar(1); dropStone(old); old = null; trans = null; }
    }
    renderer.render(scene, camera);
    if (!firstAt) { firstAt = now; setFallback(false); canvas.classList.add("d3-live"); announce({ webgl: true }); }
    if (moving || trans) raf = requestAnimationFrame(frame); else lastT = 0;
  }

  /* where the canvas is: start the GPU near the viewport, once the reader has stopped scrolling */
  let initTimer = 0;
  function tryInit() { clearTimeout(initTimer); if (renderer || st.disposed || !st.near) return; const quiet = performance.now() - lastScroll;
    if (quiet < 450) { initTimer = setTimeout(tryInit, 460 - quiet); return; }
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1)); idle(() => { if (!st.disposed && st.near) { init(); invalidate(); } }, { timeout: 600 }); }
  io = new IntersectionObserver((ents) => { for (const en of ents) { st.near = en.isIntersecting; } tryInit(); invalidate(); }, { rootMargin: "250px 0px" });
  io.observe(canvas);
  const io2 = new IntersectionObserver((ents) => { for (const en of ents) st.visible = en.isIntersecting; invalidate(); }, { rootMargin: "0px" }); io2.observe(canvas);
  const onVis = () => invalidate(); document.addEventListener("visibilitychange", onVis);

  /* hands: drag to turn (horizontal; a mouse or the inspect mode also tilts), pinch and wheel zoom in inspect mode */
  const ptrs = new Map(); let pinch0 = 0, zoom0 = 1, lastX = 0, lastY = 0, lastMoveT = 0;
  function poke() { idleSince = performance.now(); invalidate(); }
  function onDown(e) {
    if (!interactive) return; ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY, type: e.pointerType });
    if (ptrs.size === 2 && st.inspect) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); zoom0 = st.zoomT; }
    lastX = e.clientX; lastY = e.clientY; lastMoveT = performance.now(); vel = 0; canvas.classList.add("d3-drag");
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {} poke();
  }
  function onMove(e) {
    const p = ptrs.get(e.pointerId); if (!p) return; p.x = e.clientX; p.y = e.clientY;
    if (ptrs.size === 2 && st.inspect) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch0 > 0) api.setZoom(zoom0 * d / pinch0); poke(); return; }
    if (ptrs.size > 1) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY, now = performance.now(), dtm = Math.max(1, now - lastMoveT); lastX = e.clientX; lastY = e.clientY; lastMoveT = now;
    const k = 0.0085 / Math.max(1, st.zoom * 0.7);
    st.yaw += dx * k * (document.documentElement.dir === "rtl" ? 1 : 1); vel = (dx * k) / (dtm / 1000) * 0.6;
    if (st.inspect || p.type === "mouse") st.tilt = THREE.MathUtils.clamp(st.tilt + dy * k * 0.8, -0.9, 1.2);
    poke();
  }
  function onUp(e) { ptrs.delete(e.pointerId); if (!ptrs.size) canvas.classList.remove("d3-drag"); if (performance.now() - lastMoveT > 90) vel = 0; pinch0 = 0; poke(); }
  function onWheel(e) { if (!(st.inspect || e.ctrlKey)) return; e.preventDefault(); api.setZoom(st.zoomT * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015))); poke(); }
  function onKey(e) {
    const k = e.key; let used = true;
    if (k === "ArrowLeft") st.yaw -= 0.18; else if (k === "ArrowRight") st.yaw += 0.18; else if (k === "ArrowUp") st.tilt = Math.max(-0.9, st.tilt - 0.12); else if (k === "ArrowDown") st.tilt = Math.min(1.2, st.tilt + 0.12);
    else if (k === "+" || k === "=") api.setZoom(st.zoomT * 1.25); else if (k === "-") api.setZoom(st.zoomT / 1.25); else used = false;
    if (used) { e.preventDefault(); poke(); }
  }
  if (interactive) {
    canvas.tabIndex = 0;
    canvas.addEventListener("pointerdown", onDown); canvas.addEventListener("pointermove", onMove); canvas.addEventListener("pointerup", onUp); canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("wheel", onWheel, { passive: false }); canvas.addEventListener("keydown", onKey);
  }

  const api = {
    get shape() { return st.shape; },
    get state() { return { yaw: st.yaw, tilt: st.tilt, zoom: st.zoomT, light: [st.az, st.el], webgl: st.webgl, quality: { dpr, fire: Q.disp.value, bounces: Q.bounces.value } }; },
    ready,
    setShape(name, o = {}) {
      if (!SHAPES.includes(name) || name === st.shape && !trans) return;
      st.shape = name; label();
      if (!renderer) { setFallback(true); return; }
      if (!st.webgl || !firstAt) { dropStone(cur); cur = makeStone(name); yawG.add(cur.holder); if (!firstAt) setFallback(true); invalidate(); return; }
      if (trans) { dropStone(old); old = null; trans = null; }
      const animate = o.animate !== false;
      if (!animate) { dropStone(cur); cur = makeStone(name); yawG.add(cur.holder); invalidate(); return; }
      old = cur; cur = makeStone(name); yawG.add(cur.holder);
      trans = { t0: performance.now(), dur: reduce ? 260 : 950 };
      cur.mat.uniforms.uWipe.value.set(-1e5, 20, 1, 1);
      idleSince = performance.now() - 2500; invalidate();
    },
    setLight(az, el) { st.az = az; st.el = THREE.MathUtils.clamp(el, 0.05, Math.PI / 2); lightDir(); invalidate(); },
    setRotation(y) { st.yaw = y; vel = 0; invalidate(); },
    setTilt(x) { st.tilt = THREE.MathUtils.clamp(x, -0.9, 1.2); invalidate(); },
    setZoom(z) { st.zoomT = THREE.MathUtils.clamp(z, 0.6, 4); invalidate(); },
    setScale(s) { st.scaleT = Math.max(0.05, s); invalidate(); },
    setAutoRotate(on) { st.auto = !!on && !reduce; idleSince = 0; invalidate(); },
    setEdges(v) { st.edgesT = THREE.MathUtils.clamp(v, 0, 1); invalidate(); },
    setInspect(on) { st.inspect = !!on; canvas.style.touchAction = on ? "none" : "pan-y"; canvas.classList.toggle("d3-inspect", st.inspect);
      st.edgesT = on ? 1 : 0; if (on) { if (st.zoomT < 2) st.zoomT = 2.2; } else { st.zoomT = 1; st.tilt = 0; } idleSince = performance.now(); invalidate(); },
    pause() { st.paused = true; },
    resume() { st.paused = false; invalidate(); },
    dispose() {
      if (st.disposed) return; st.disposed = true; cancelAnimationFrame(raf); raf = 0; clearTimeout(initTimer);
      io && io.disconnect(); io2.disconnect(); ro && ro.disconnect(); document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("pointerdown", onDown); canvas.removeEventListener("pointermove", onMove); canvas.removeEventListener("pointerup", onUp); canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("wheel", onWheel); canvas.removeEventListener("keydown", onKey); canvas.removeEventListener("webglcontextlost", onLost);
      dropStone(old); dropStone(cur); old = cur = null; edgeMat.dispose();
      if (renderer) { envRT.dispose(); renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) {} renderer = null; }
      announce({ webgl: false });
    },
  };
  if (typeof WebGL2RenderingContext === "undefined") fail("no WebGL2");
  return api;
}
