/* SILAVU — The Jewellery Guide, chapter 03: the gemstone library.
   One small WebGL2 renderer, no library: each stone is ray-traced against its own facets (a convex cut described as
   planes), with its own refractive index, dispersion and body colour; the colour is absorbed along the path the light
   travels inside the stone, and for pleochroic stones the absorption depends on the direction of travel through the
   crystal, so turning the stone changes its colour as it does in the hand. Opal is a cabochon whose play-of-colour is
   a field of diffracting patches that change with the angle of view; pearl is a sphere with lustre and orient;
   alexandrite swaps body colour with the light. The stone stands in a dark studio above a black mirror, which shows
   its reflection and, very faintly, the colour of the light that has passed through it.
   Performance: the renderer runs in a worker on an OffscreenCanvas where the browser allows it, so compiling the
   shader and drawing frames never occupy the page's main thread; elsewhere it runs inline. Either way the program is
   compiled once (stones change through uniforms only), only after the stage is near and the reader has paused, and
   with KHR_parallel_shader_compile it is polled without blocking. Until the first real frame, a drawing stands in. */

const TAU = Math.PI * 2;
const RM = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const NP = 128;   // planes per cut (texture width)

/* ───────────── the cuts: convex stones as planes (normal, distance) ───────────── */
function outlineH(kind) {
  // support function of the girdle outline in round space (unit width across): H(u) = max p·u
  if (kind === "emerald") {
    const x = 0.5, z = 0.5, k = 0.13, P = [[-x + k, -z], [x - k, -z], [x, -z + k], [x, z - k], [x - k, z], [-x + k, z], [-x, z - k], [-x, -z + k]];
    return { pts: P, H: (ux, uz) => Math.max(...P.map(([a, b]) => a * ux + b * uz)) };
  }
  const pts = [];
  for (let i = 0; i < 128; i++) {
    const a = (i / 128) * TAU, c = Math.cos(a), s = Math.sin(a);
    if (kind === "cushion") { const e = 0.62; pts.push([Math.sign(c) * Math.pow(Math.abs(c), e) * 0.5, Math.sign(s) * Math.pow(Math.abs(s), e) * 0.5]); }
    else pts.push([c * 0.5, s * 0.5]);
  }
  return { pts, H: (ux, uz) => { let m = -1e9; for (const [a, b] of pts) m = Math.max(m, a * ux + b * uz); return m; } };
}
const CUTS = {
  // rings: [scale of the outline, height]; tiers: [ring a, ring b, facet count, azimuth offset (fraction of a step)]
  oval: { stretch: [1, 1, 1.34], crown: [[1, 0.025], [0.82, 0.095], [0.56, 0.165]], pav: [[1, -0.025], [0.76, -0.2], [0.44, -0.37], [0.04, -0.54]],
    girdle: 32, ct: [[0, 1, 16, 0], [1, 2, 8, 0.5]], pt: [[0, 1, 16, 0.5], [1, 2, 16, 0], [2, 3, 8, 0.5]] },
  cushion: { stretch: [1, 1, 1.06], crown: [[1, 0.025], [0.82, 0.1], [0.55, 0.17]], pav: [[1, -0.025], [0.74, -0.2], [0.42, -0.38], [0.04, -0.56]],
    girdle: 40, ct: [[0, 1, 16, 0], [1, 2, 8, 0.5]], pt: [[0, 1, 16, 0.5], [1, 2, 16, 0], [2, 3, 8, 0.5]] },
  round: { stretch: [1, 1, 1], crown: [[1, 0.02], [0.8, 0.09], [0.56, 0.16]], pav: [[1, -0.02], [0.72, -0.19], [0.4, -0.33], [0.02, -0.45]],
    girdle: 32, ct: [[0, 1, 16, 0], [1, 2, 8, 0.5]], pt: [[0, 1, 16, 0.5], [1, 2, 16, 0], [2, 3, 8, 0.5]] },
  emerald: { stretch: [1, 1, 1.4], step: true, crown: [[1, 0.025], [0.9, 0.075], [0.79, 0.12], [0.69, 0.155]], pav: [[1, -0.025], [0.83, -0.17], [0.62, -0.3], [0.38, -0.41], [0.16, -0.5]] }
};
const shapeCache = {};
function buildCut(name) {
  if (shapeCache[name]) return shapeCache[name];
  const C = CUTS[name], O = outlineH(name === "emerald" ? "emerald" : name === "cushion" ? "cushion" : "round");
  const cloud = [];
  for (const [s, y] of [...C.crown, ...C.pav]) for (const [a, b] of O.pts) cloud.push([a * s, y, b * s]);
  const planes = [];
  const add = (n) => { const l = Math.hypot(...n); n = n.map((v) => v / l); let d = -1e9; for (const p of cloud) d = Math.max(d, n[0] * p[0] + n[1] * p[1] + n[2] * p[2]); planes.push([...n, d]); };
  const azis = (count, off) => { if (C.step) return [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (i / 8) * TAU); const r = []; for (let i = 0; i < count; i++) r.push(((i + off) / count) * TAU); return r; };
  const tier = (rings, a, b, count, off) => {
    for (const phi of azis(count, off)) {
      const ux = Math.cos(phi), uz = Math.sin(phi), H = O.H(ux, uz), ha = rings[a][0] * H, hb = rings[b][0] * H, ya = rings[a][1], yb = rings[b][1];
      let A = yb - ya, B = ha - hb; if (A < 0) { A = -A; B = -B; }
      add([A * ux, B, A * uz]);
    }
  };
  for (const phi of azis(C.girdle || 8, 0)) add([Math.cos(phi), 0, Math.sin(phi)]);
  if (C.step) { for (let i = 0; i < C.crown.length - 1; i++) tier(C.crown, i, i + 1); for (let i = 0; i < C.pav.length - 1; i++) tier(C.pav, i, i + 1); add([0, -1, 0]); }
  else { for (const t of C.ct) tier(C.crown, ...t); for (const t of C.pt) tier(C.pav, ...t); }
  add([0, 1, 0]);
  // stretch into the cut's proportions, then fit inside the unit sphere
  const [sx, sy, sz] = C.stretch; let R = 0;
  for (const p of cloud) R = Math.max(R, Math.hypot(p[0] * sx, p[1] * sy, p[2] * sz));
  const arr = new Float32Array(NP * 4);
  planes.slice(0, NP).forEach(([x, y, z, d], i) => { const m = [x / sx, y / sy, z / sz], l = Math.hypot(...m); arr.set([m[0] / l, m[1] / l, m[2] / l, d / l / R], i * 4); });
  return (shapeCache[name] = { arr, n: Math.min(NP, planes.length) });
}

/* ───────────── colour helpers ───────────── */
const hex = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
const lin = (c) => c.map((v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
const toSig = (h, k = 0.78) => lin(hex(h)).map((v) => -Math.log(Math.min(0.985, Math.max(0.004, v))) * k);
const mixA = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const rgbCss = (c) => `rgb(${c.map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255)).join(",")})`;
const rgbHex = (c) => "#" + c.map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, "0")).join("");

/* ───────────── the renderer core ─────────────
   Self-contained (it is serialised into a worker): it receives messages, owns the GL context, the animation state
   and the frame loop, and posts back "first" (first real frame), "fail", "lost" and the angle of the stone. */
function CORE(io) {
  const TAU = Math.PI * 2, NP = 128, NV = 27;
  const RAF = io.raf, CAF = io.caf;
  let gl = null, prog = null, tex = null, vao = null, buf = null, canvas = null, Q = null, par = null;
  const U = {};
  const S = {
    yaw: 0.65, tilt: 1.02, tYaw: 0.65, tTilt: 1.02, base: [0, 0], phase: 0, spin: false, spinT: 0,
    P: null, M: null, T: null, A: null, B: null, mix: 0, light: 0, l1: 0, tLight: 0,
    vis: false, ready: false, alive: true, raf: 0, last: 0, first: false, drag: false,
    css: null, scale: 1, slowN: 0, ema: 0, refine: false, yawPost: 0
  };

  const VS = `#version 300 es
in vec2 aP; void main(){ gl_Position = vec4(aP, 0.0, 1.0); }`;
  const FS = `#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uPl;
uniform int uK0, uK1, uN0, uN1, uB, uRB, uCh, uNL, uPass;
uniform float uMix;
uniform mat3 uM;
uniform vec2 uC, uVS; uniform float uR;
uniform float uIor, uDisp, uLight, uExp, uRefl, uGlowK, uEdge;
uniform vec3 uS0, uS1, uS2, uBody, uOver, uGlow; uniform vec4 uOp; uniform vec2 uHue;
out vec4 oC;
const float D = 5.2, TH = 0.19596, EL = 0.16, FL = 1.0;
const vec3 SP[9] = vec3[9](vec3(0.55,0.72,0.42), vec3(-0.62,0.66,0.42), vec3(0.2,0.55,0.81), vec3(-0.3,0.82,-0.48), vec3(0.78,0.4,-0.48),
  vec3(-0.8,0.35,-0.48), vec3(0.05,0.93,0.36), vec3(0.42,0.3,0.86), vec3(-0.45,0.25,0.86));
vec3 lcol(){ return mix(vec3(1.0,0.995,1.01), vec3(1.0,0.83,0.62), uLight); }
float box(vec3 d, vec3 c, vec2 hs){
  c = normalize(c); float z = dot(d, c); if (z <= 0.05) return 0.0;
  vec3 t1 = normalize(cross(vec3(0.0,1.0,0.0), c)), t2 = cross(c, t1);
  vec2 q = abs(vec2(dot(d, t1), dot(d, t2)) / z), u = q / hs;
  // a softbox: soft-edged, brightest at its centre
  return smoothstep(1.0, 0.72, u.x) * smoothstep(1.0, 0.72, u.y) * (1.0 - 0.6 * dot(u, u) * 0.5);
}
vec3 env(vec3 d, float sp){
  // a dark studio: softboxes and strips, a faint dome, black everywhere else (the camera side stays dark, which is
  // what gives a gem its contrast), and a few small hard lights for the sparkle
  float v = 0.03 + 0.06 * smoothstep(-0.3, 0.1, d.y);
  v += 0.3 * smoothstep(-0.05, 0.9, d.y);                                          // a light tent over the stone
  v *= smoothstep(0.985, 0.9, dot(d, vec3(0.0, 0.16, 0.987)));                       // and the dark port of the camera
  v += 0.16 * smoothstep(0.1, -0.5, d.z) * smoothstep(-0.2, 0.3, d.y);             // its back wall
  v += 6.5 * box(d, vec3(-0.62, 0.64, 0.44), vec2(0.15, 0.34));     // key softbox, high left
  v += 3.6 * box(d, vec3(0.82, 0.32, 0.46), vec2(0.07, 0.5));       // fill strip, right
  v += 4.5 * box(d, vec3(0.0, 0.97, 0.2), vec2(0.6, 0.07));         // overhead strip
  v += 1.1 * box(d, vec3(-0.58, 0.22, -0.78), vec2(0.06, 0.7));     // rim strips behind
  v += 1.1 * box(d, vec3(0.62, 0.2, -0.76), vec2(0.06, 0.7));
  v += 0.5 * box(d, vec3(0.0, 0.42, -0.9), vec2(0.5, 0.3));         // a low back panel, for the body colour
  if (sp > 0.5) for (int i = 0; i < 9; i++) v += 30.0 * pow(max(dot(d, normalize(SP[i])), 0.0), 3600.0);
  return v * lcol();
}
vec3 envW(vec3 d){ return env(uM * d, 1.0); }
vec3 envS(vec3 d){ return env(uM * d, 0.0); }
float fres(float c, float f0){ c = clamp(c, 0.0, 1.0); return f0 + (1.0 - f0) * pow(1.0 - c, 5.0); }
vec4 PL(int row, int i){ return texelFetch(uPl, ivec2(i, row), 0); }
vec3 sig(vec3 d){ return uS0 * d.x * d.x + uS1 * d.y * d.y + uS2 * d.z * d.z; }
vec3 inner(int row, int N, vec3 p, vec3 d, float ior, float f0, int nb){
  vec3 col = vec3(0.0), thr = vec3(1.0);
  for (int b = 0; b < nb; b++){
    float tm = 1e9; vec3 nm = vec3(0.0, 1.0, 0.0);
    for (int i = 0; i < N; i++){ vec4 q = PL(row, i); float dn = dot(d, q.xyz);
      if (dn > 1e-5){ float t = (q.w - dot(p, q.xyz)) / dn; if (t < tm){ tm = t; nm = q.xyz; } } }
    tm = max(tm, 0.0);
    thr *= exp(-sig(d) * tm);
    p += d * tm;
    vec3 r = refract(d, -nm, ior);
    if (dot(r, r) < 1e-6){ d = reflect(d, nm); continue; }
    float F = fres(dot(d, nm), f0);
    col += thr * (1.0 - F) * envW(r);
    thr *= F; d = reflect(d, nm);
    if (max(thr.r, max(thr.g, thr.b)) < 0.012) break;
  }
  return col + thr * envW(d) * 0.25;
}
vec4 facet(int row, int N, vec3 ro, vec3 rd, float px, int nb, int nch){
  float tn = -1e9, tn2 = -1e9, tf = 1e9; vec3 nn = vec3(0.0, 1.0, 0.0);
  for (int i = 0; i < N; i++){ vec4 q = PL(row, i); float dn = dot(q.xyz, rd), dist = q.w - dot(q.xyz, ro);
    if (abs(dn) < 1e-7){ if (dist < 0.0) return vec4(0.0); continue; }
    float t = dist / dn;
    if (dn < 0.0){ if (t > tn){ tn2 = tn; tn = t; nn = q.xyz; } else if (t > tn2) tn2 = t; }
    else tf = min(tf, t); }
  if (tn > tf || tf < 0.0) return vec4(0.0);
  float cov = clamp((tf - tn) / (px * 2.4), 0.0, 1.0);            // the silhouette, antialiased
  float edge = smoothstep(0.0, px * 1.8, tn - tn2);              // a facet junction
  vec3 p = ro + rd * tn;
  float f0 = pow((uIor - 1.0) / (uIor + 1.0), 2.0);
  float Fr = fres(dot(-rd, nn), f0);
  vec3 refl = envW(reflect(rd, nn));
  vec3 q = p - nn * 1e-4, tr = vec3(0.0);
  for (int c = 0; c < nch; c++){
    // one path for the whole spectrum, or three (red, green, blue at their own indices) where fire shows
    float ior = nch == 1 ? uIor : uIor + uDisp * 0.5 * float(c - 1);
    vec3 m = nch == 1 ? vec3(1.0) : (c == 0 ? vec3(1.0, 0.0, 0.0) : c == 1 ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0));
    tr += m * inner(row, N, q, refract(rd, nn, 1.0 / ior), ior, f0, nb);
  }
  vec3 col = Fr * refl + (1.0 - Fr) * tr;
  col *= mix(1.0 - uEdge, 1.0, edge);
  return vec4(col * cov, cov);
}
/* opal's play-of-colour: patches of ordered silica spheres, each a little diffraction grating with its own direction */
float h31(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
vec3 h33(vec3 p){ return vec3(h31(p), h31(p + 17.1), h31(p + 41.7)); }
vec3 hue(float h){ return clamp(abs(fract(h + vec3(0.0, 2.0/3.0, 1.0/3.0)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); }
vec3 poc(vec3 p, vec3 hv){
  p += 0.32 * sin(p.yzx * 1.9 + 1.3);
  vec3 g = floor(p), f = fract(p); float d1 = 9.0, d2 = 9.0; vec3 id = vec3(0.0);
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++){
    vec3 o = vec3(x, y, z), r = o + h33(g + o) * 0.85 - f; float d = dot(r, r);
    if (d < d1){ d2 = d1; d1 = d; id = g + o; } else if (d < d2) d2 = d; }
  vec3 rn = h33(id * 1.7 + 3.0), ax = normalize(rn * 2.0 - 1.0);
  float c = dot(hv, ax);
  float flash = pow(max(0.0, sin(6.2831853 * (c * 1.1 + rn.x))), 7.0);
  float edge = smoothstep(0.0, 0.5, sqrt(d2) - sqrt(d1));
  float hh = mix(uHue.x, uHue.y, fract(rn.y + c * 0.7));
  return mix(vec3(1.0), hue(hh), 0.7) * flash * edge * (0.35 + 0.65 * rn.z);
}
vec4 cab(vec3 ro, vec3 rd, bool pearl, float px, int no){
  vec3 E = pearl ? vec3(0.84) : vec3(0.64, 0.4, 0.84);
  vec3 o = ro / E, d = rd / E; float a = dot(d, d), b = dot(o, d), c = dot(o, o) - 1.0, Dd = b * b - a * c;
  if (Dd < 0.0) return vec4(0.0);
  float hc = sqrt(Dd) / a, cov = clamp(hc * hc / (px * 1.6), 0.0, 1.0);
  float t = -b / a - hc; vec3 p = ro + rd * t;
  if (!pearl && p.y < 0.0){
    float tp = -ro.y / rd.y; vec3 pp = ro + rd * tp;
    if (rd.y > 0.0 && dot(pp / E, pp / E) < 1.0) return vec4(vec3(0.003) * cov, cov);
    return vec4(0.0);
  }
  vec3 n = normalize(p / (E * E)), v = -rd;
  float nv = max(dot(n, v), 0.0);
  vec3 up = transpose(uM) * vec3(0.0, 1.0, 0.0);
  vec3 rf = reflect(rd, n);
  vec3 refl = envW(rf);
  float dif = 0.1 + 0.8 * pow(0.5 + 0.5 * dot(n, up), 2.0);
  vec3 L = lcol(), col;
  if (pearl){
    // nacre is not a mirror: the broad surroundings blur, the small hard lights stay sharp
    vec3 t1 = normalize(cross(rf, vec3(0.31, 0.95, 0.07))), t2 = cross(rf, t1);
    vec3 soft = (envS(normalize(rf + 0.32 * t1)) + envS(normalize(rf - 0.32 * t1)) + envS(normalize(rf + 0.32 * t2)) + envS(normalize(rf - 0.32 * t2))) * 0.25;
    refl = mix(soft, refl, 0.3);
    float F = fres(nv, 0.05);
    vec3 body = uBody * dif * L;
    body = mix(body, uOver * dif * L, 0.55 * pow(1.0 - nv, 1.4));
    body += hue(fract(nv * 1.6 + 0.55)) * 0.05 * uOp.y * pow(1.0 - nv, 2.0) * L;
    col = body + refl * (0.05 + F * 0.75) * uOp.x;
  } else {
    float F = fres(nv, 0.034);
    vec3 hv = normalize(v + up), rr = refract(rd, n, 1.0 / 1.45), pc = vec3(0.0);
    for (int k = 0; k < no; k++){
      float s = k == 0 ? 1.0 : 1.3;
      pc += (k == 0 ? 1.0 : 0.7) * poc((p + rr * (k == 0 ? 0.08 : 0.22)) * uOp.x * s + float(k) * 7.0, hv);
    }
    col = uBody * dif * L + pc * uOp.y * (0.55 + 0.45 * dif) * L;
    col = (1.0 - F) * col + F * refl;
  }
  return vec4(col * cov, cov);
}
vec4 stone(vec3 roW, vec3 rdW, float px, int nb, int nch, int no){
  mat3 Mt = transpose(uM);
  vec3 ro = Mt * roW, rd = Mt * rdW;
  float b = dot(ro, rd), c = dot(ro, ro) - 1.08; if (b * b - c < 0.0) return vec4(0.0);
  vec4 acc = vec4(0.0);
  for (int L = 0; L < uNL; L++){
    float w = L == 0 ? 1.0 - uMix : uMix; if (w < 0.001) continue;
    int kind = L == 0 ? uK0 : uK1, N = L == 0 ? uN0 : uN1;
    acc += w * (kind == 0 ? facet(L, N, ro, rd, px, nb, nch) : cab(ro, rd, kind == 2, px, no));
  }
  return acc;
}
vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main(){
  vec2 uv = (gl_FragCoord.xy - uC) / uR * TH;
  float se = sin(EL), ce = cos(EL);
  vec3 cam = vec3(0.0, se, ce) * D, fw = -vec3(0.0, se, ce), up = vec3(0.0, ce, -se);
  vec3 rd = normalize(fw + vec3(uv.x, 0.0, 0.0) + up * uv.y);
  float px = TH / uR * D;
  float sd = length(uv) / TH;
  vec3 bg = uGlow * uGlowK * 0.22 * exp(-sd * sd * 0.3);          // the faintest spill of the stone's colour
  vec4 st = vec4(0.0); vec3 rf = vec3(0.0);
  for (int pass = 0; pass < uPass; pass++){
    vec3 o = cam, d = rd; float pp = px, fade = 1.0; int nb = uB, ch = uCh, no = 2;
    if (pass == 1){
      // the black mirror below: the stone's reflection, and its colour thrown on the ground
      if (rd.y > -1e-4 || st.a > 0.995) break;
      float t = (-FL - cam.y) / rd.y; o = cam + rd * t; d = vec3(rd.x, -rd.y, rd.z);
      float r2 = dot(o.xz, o.xz);
      bg += uGlow * uGlowK * exp(-r2 * 0.9);
      fade = uRefl * exp(-1.5 * sqrt(r2)); if (fade < 0.004) break;
      pp = px * 1.5; nb = uRB; ch = 1; no = 1;
    }
    vec4 s = stone(o, d, pp, nb, ch, no);
    if (pass == 0) st = s; else rf = s.rgb * fade;
  }
  // the colour light dies away before the top and bottom of the scene, where it meets the page
  bg *= smoothstep(0.0, 0.24 * uVS.y, gl_FragCoord.y) * smoothstep(0.0, 0.24 * uVS.y, uVS.y - gl_FragCoord.y);
  rf *= smoothstep(0.0, 0.26 * uVS.y, gl_FragCoord.y);
  vec3 col = st.rgb + (1.0 - st.a) * (bg + rf);
  col = aces(col * uExp);
  col = pow(col, vec3(1.0 / 2.2));
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  oC = vec4(max(col, 0.0), 1.0);
}`;

  function post(m) { io.post(m); }
  function init() {
    try {
      gl = canvas.getContext("webgl2", { antialias: false, alpha: false, depth: false, stencil: false, premultipliedAlpha: false, powerPreference: "high-performance" });
    } catch (e) { gl = null; }
    if (!gl) return post({ t: "fail", why: "ctx" });
    canvas.addEventListener("webglcontextlost", onLost, false);
    par = gl.getExtension("KHR_parallel_shader_compile");
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
    prog = gl.createProgram(); gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    const t0 = Date.now();
    const finish = () => {
      if (!S.alive || !gl) return;
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { post({ t: "fail", why: "link", log: String(gl.getShaderInfoLog(fs) || "") + String(gl.getProgramInfoLog(prog) || "") }); return; }
      gl.deleteShader(vs); gl.deleteShader(fs);
      gl.useProgram(prog);
      for (const n of ["uPl", "uK0", "uK1", "uN0", "uN1", "uB", "uRB", "uCh", "uNL", "uPass", "uMix", "uM", "uC", "uVS", "uR", "uIor", "uDisp", "uLight", "uExp", "uRefl", "uGlowK", "uEdge", "uS0", "uS1", "uS2", "uBody", "uOver", "uGlow", "uOp", "uHue"]) U[n] = gl.getUniformLocation(prog, n);
      vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, "aP"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      upload(); gl.uniform1i(U.uPl, 0);
      S.ready = true; post({ t: "compiled", ms: Date.now() - t0, par: !!par }); resize(); kick();
    };
    // with the extension, ask whether the program is done without waiting for it; without it, a worker may simply wait
    if (par) { const poll = () => { if (!S.alive || !gl) return; if (gl.getProgramParameter(prog, par.COMPLETION_STATUS_KHR)) finish(); else setTimeout(poll, 32); }; setTimeout(poll, 16); }
    else setTimeout(finish, 0);
  }
  function onLost(e) { e.preventDefault(); S.ready = false; post({ t: "lost" }); }

  function upload() {
    if (!gl || !tex) return;
    const data = new Float32Array(NP * 4 * 2);
    if (S.A && S.A.arr) data.set(S.A.arr, 0);
    if (S.B && S.B.arr) data.set(S.B.arr, NP * 4);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, NP, 2, 0, gl.RGBA, gl.FLOAT, data);
  }
  function resize() {
    if (!gl || !S.css) return;
    const c = S.css, d = c.dpr * S.scale;
    const w = Math.max(2, Math.round(c.w * d)), h = Math.max(2, Math.round(c.h * d));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h); kick();
  }
  function setStone(m) {
    const v = Float32Array.from(m.P);
    if (!S.P || m.instant || Q.rm) { S.P = v.slice(); S.M = v.slice(); S.T = v; S.A = m.shape; S.B = null; S.mix = 0; upload(); }
    else {
      S.T = v;
      const cur = S.B || S.A;
      if (m.shape.cut !== cur.cut) {
        if (S.B) { S.A = S.B; }           // a third stone mid-crossfade: carry on from the one arriving
        S.B = m.shape; S.mix = 0; upload();
      }
    }
    kick();
  }
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function step(dt, now) {
    let moving = false;
    // two cascaded smoothings: colour and light ease in and out over about 0.7 s, even when retargeted mid-way
    const a = Q.rm ? 1 : 1 - Math.exp(-dt / 0.125);
    const P = S.P, M = S.M, T = S.T;
    for (let i = 0; i < NV; i++) {
      M[i] += (T[i] - M[i]) * a; P[i] += (M[i] - P[i]) * a;
      if (Math.abs(T[i] - P[i]) > 4e-4 || Math.abs(T[i] - M[i]) > 4e-4) moving = true; else { P[i] = T[i]; M[i] = T[i]; }
    }
    S.l1 += (S.tLight - S.l1) * a; S.light += (S.l1 - S.light) * a;
    if (Math.abs(S.tLight - S.light) > 1e-3 || Math.abs(S.tLight - S.l1) > 1e-3) moving = true; else { S.light = S.l1 = S.tLight; }
    if (S.B) {
      S.mix = Q.rm ? 1 : Math.min(1, S.mix + dt / 0.72); moving = true;
      if (S.mix >= 1) { S.A = S.B; S.B = null; S.mix = 0; upload(); }
    }
    if (!S.spin && S.spinT && now >= S.spinT && !S.drag) { S.spin = true; S.spinT = 0; }
    if (S.spin) { S.tYaw += dt * 0.16; S.phase += dt * 0.42; moving = true; }
    const ky = Q.rm ? 1 : 1 - Math.exp(-dt * 8);
    const dy = S.tYaw - S.yaw, dtl = S.tTilt - S.tilt;
    if (Math.abs(dy) > 1e-4 || Math.abs(dtl) > 1e-4) { S.yaw += dy * ky; S.tilt += dtl * ky; moving = true; } else { S.yaw = S.tYaw; S.tilt = S.tTilt; }
    if (now - S.yawPost > 250 && moving) { S.yawPost = now; post({ t: "yaw", v: S.tYaw }); }
    return moving;
  }
  function rotM() {
    const tilt = S.tilt + 0.07 * Math.sin(S.phase);
    const cy = Math.cos(S.yaw), sy = Math.sin(S.yaw), cx = Math.cos(tilt), sx = Math.sin(tilt);
    const Ry = [cy, 0, -sy, 0, 1, 0, sy, 0, cy], Rx = [1, 0, 0, 0, cx, sx, 0, -sx, cx];
    const m = new Float32Array(9);
    for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) { let s = 0; for (let k = 0; k < 3; k++) s += Rx[k * 3 + r] * Ry[c * 3 + k]; m[c * 3 + r] = s; }
    return m;
  }
  function draw() {
    const P = S.P, c = S.css, W = canvas.width, H = canvas.height;
    gl.uniform1i(U.uN0, S.A.n || 0); gl.uniform1i(U.uK0, S.A.kind);
    gl.uniform1i(U.uN1, S.B ? S.B.n || 0 : 0); gl.uniform1i(U.uK1, S.B ? S.B.kind : 0);
    gl.uniform1i(U.uNL, S.B ? 2 : 1);
    gl.uniform1f(U.uMix, S.B ? ease(S.mix) : 0);
    gl.uniformMatrix3fv(U.uM, false, rotM());
    gl.uniform2f(U.uC, c.gx * W, (1 - c.gy) * H);
    gl.uniform1f(U.uR, c.gr * Math.min(W, H)); gl.uniform2f(U.uVS, W, H);
    gl.uniform1i(U.uB, Q.bounces); gl.uniform1i(U.uRB, Q.rbounces); gl.uniform1i(U.uPass, 2);
    gl.uniform1i(U.uCh, P[1] > Q.fireMin ? 3 : 1);
    gl.uniform1f(U.uIor, P[0]); gl.uniform1f(U.uDisp, P[1]); gl.uniform1f(U.uExp, P[2] * 1.4);
    gl.uniform1f(U.uLight, S.light); gl.uniform1f(U.uRefl, 0.2); gl.uniform1f(U.uGlowK, 0.022); gl.uniform1f(U.uEdge, 0.28);
    gl.uniform3f(U.uS0, P[3], P[4], P[5]); gl.uniform3f(U.uS1, P[6], P[7], P[8]); gl.uniform3f(U.uS2, P[9], P[10], P[11]);
    gl.uniform3f(U.uBody, P[12], P[13], P[14]); gl.uniform3f(U.uOver, P[15], P[16], P[17]);
    gl.uniform4f(U.uOp, P[18], P[19], P[20], P[21]); gl.uniform2f(U.uHue, P[22], P[23]);
    // the light of the stone, shifted towards the incandescent lamp when that is on
    const L = [1, 0.995 - 0.165 * S.light, 1.01 - 0.39 * S.light];
    gl.uniform3f(U.uGlow, P[24] * L[0], P[25] * L[1], P[26] * L[2]);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function frame(now) {
    S.raf = 0;
    if (!S.alive || !S.ready || !S.vis || !S.P || !S.css) return;
    const dt = Math.min(0.1, S.last ? (now - S.last) / 1000 : 1 / 60); S.last = now;
    const moving = step(dt, now) || S.drag;
    draw();
    if (!S.first) { S.first = true; post({ t: "first" }); }
    // adapt: when frames are slow while moving, draw fewer pixels; when everything settles, draw the still at full size
    if (moving && S.last && dt > 0) {
      S.ema = S.ema ? S.ema * 0.9 + dt * 0.1 : dt;
      if (S.ema > 0.036 && ++S.slowN > 24 && S.scale > 0.56) { S.scale *= 0.8; S.slowN = 0; S.ema = 0; resize(); }
    }
    if (moving) S.raf = RAF(frame);
    else {
      S.last = 0; S.ema = 0;
      if (S.scale < 1 && !S.spin) { S.scale = 1; resize(); }
    }
  }
  function kick() { if (!S.raf && S.ready && S.vis && S.alive) S.raf = RAF(frame); }
  function resumeLater() { if (Q.rm) return; const now = performance.now(); S.spinT = now + 7000; setTimeout(kick, 7050); }

  io.on((m) => {
    switch (m.t) {
      case "init": Q = m.Q; canvas = m.canvas; S.spin = !Q.rm; init(); break;
      case "size": S.css = m; resize(); break;
      case "set": setStone(m); break;
      case "colour": if (S.T) { S.T.set(m.s, 3); kick(); } break;
      case "light": S.tLight = m.l; kick(); break;
      case "touch": S.spin = false; S.spinT = 0; break;
      case "grab": S.spin = false; S.spinT = 0; S.drag = true; S.base = [S.tYaw, S.tTilt]; kick(); break;
      case "drag": S.tYaw = S.base[0] + m.dx * 3.4; if (m.mouse) S.tTilt = Math.max(0.35, Math.min(1.55, S.base[1] + m.dy * 2.4)); kick(); break;
      case "release": S.drag = false; resumeLater(); kick(); break;
      case "yaw": S.spin = false; S.tYaw = Math.floor(S.tYaw / TAU) * TAU + m.v; resumeLater(); kick(); break;
      case "vis": S.vis = m.on; if (!m.on) { CAF(S.raf); S.raf = 0; S.last = 0; } kick(); break;
      case "destroy":
        S.alive = false; CAF(S.raf);
        if (gl) { try { gl.deleteProgram(prog); gl.deleteTexture(tex); gl.deleteBuffer(buf); gl.deleteVertexArray(vao); const l = gl.getExtension("WEBGL_lose_context"); l && l.loseContext(); } catch (_) {} }
        if (canvas) canvas.removeEventListener("webglcontextlost", onLost, false);
        gl = null; break;
    }
  });
}

/* ───────────── the viewer: a worker where possible, inline otherwise ───────────── */
const QUALITY = () => {
  const small = Math.min(screen.width, screen.height) < 600, cores = navigator.hardwareConcurrency || 4;
  // phones: fewer bounces, and three-colour tracing only where fire is plainly visible (demantoid)
  if (small || cores <= 4) return { dpr: Math.min(devicePixelRatio || 1, 2), maxPx: 1.6e6, bounces: 5, rbounces: 2, fireMin: 0.03, rm: RM };
  return { dpr: Math.min(devicePixelRatio || 1, 2), maxPx: 3.4e6, bounces: 7, rbounces: 3, fireMin: 0.004, rm: RM };
};
let workerURL = null;
function makeWorker() {
  if (!workerURL) {
    const src = `"use strict";(${CORE.toString()})({ post: (m) => self.postMessage(m), on: (f) => { self.onmessage = (e) => f(e.data); },
      raf: (f) => (self.requestAnimationFrame ? self.requestAnimationFrame(f) : setTimeout(() => f(performance.now()), 16)),
      caf: (id) => (self.cancelAnimationFrame ? self.cancelAnimationFrame(id) : clearTimeout(id)) });`;
    workerURL = URL.createObjectURL(new Blob([src], { type: "text/javascript" }));
  }
  return new Worker(workerURL);
}
function makeInline(onMsg) {
  let h = null; const q = [];
  CORE({ post: (m) => Promise.resolve().then(() => onMsg(m)), on: (f) => { h = f; },
    raf: (f) => requestAnimationFrame(f), caf: (id) => cancelAnimationFrame(id) });
  return { postMessage: (m) => h && h(m), terminate() {} };
}
const canWorker = () => typeof Worker === "function" && typeof OffscreenCanvas === "function" && HTMLCanvasElement.prototype.transferControlToOffscreen && typeof URL.createObjectURL === "function";

function createViewer(host, onYaw) {
  let canvas = host.querySelector("canvas.gm-cv");
  const Q = QUALITY();
  let port = null, mode = "", alive = true, last = null, lastLight = 0, vis = false, cssSize = null;
  const queue = [];
  const send = (m) => { if (port) port.postMessage(m); else queue.push(m); };

  function onMsg(m) {
    if (!alive) return;
    if (m.t === "first") { host.classList.add("gm-live"); host.dispatchEvent(new CustomEvent("gm:first")); }
    else if (m.t === "compiled") { host.dataset.compile = m.ms + (m.par ? "p" : "") + mode[0]; }
    else if (m.t === "yaw") onYaw && onYaw(m.v);
    else if (m.t === "lost") host.classList.remove("gm-live");
    else if (m.t === "fail") {
      if (m.why === "ctx" && mode === "worker") {
        // this browser has OffscreenCanvas but no WebGL2 inside a worker: start again on a fresh canvas, inline
        port.terminate(); const fresh = canvas.cloneNode(false); canvas.replaceWith(fresh); canvas = fresh; bind(); boot("inline");
      } else { if (m.log) console.warn("gems:", m.log); host.classList.add("gm-nogl"); }
    }
  }
  function boot(kind) {
    mode = kind;
    if (kind === "worker") {
      port = makeWorker(); port.onmessage = (e) => onMsg(e.data); port.onerror = () => { host.classList.add("gm-nogl"); };
      const off = canvas.transferControlToOffscreen();
      port.postMessage({ t: "init", canvas: off, Q }, [off]);
    } else {
      port = makeInline(onMsg);
      port.postMessage({ t: "init", canvas, Q });
    }
    // replay the state the page has set so far
    if (cssSize) port.postMessage(cssSize);
    if (last) port.postMessage({ ...last, instant: true });
    port.postMessage({ t: "light", l: lastLight });
    port.postMessage({ t: "vis", on: vis && !document.hidden });
    queue.length = 0;
  }
  function measure() {
    const r = host.getBoundingClientRect(); if (!r.width || !r.height) return;
    const cs = getComputedStyle(host), num = (k, d) => { const v = parseFloat(cs.getPropertyValue(k)); return isFinite(v) ? v : d; };
    let dpr = Q.dpr; const px = r.width * r.height * dpr * dpr; if (px > Q.maxPx) dpr = Math.max(1, Math.sqrt(Q.maxPx / (r.width * r.height)));
    cssSize = { t: "size", w: r.width, h: r.height, dpr, gx: num("--gx", 0.5), gy: num("--gy", 0.45), gr: num("--gr", 0.38) };
    if (port) port.postMessage(cssSize);
  }

  // turning the stone: horizontal drags turn it (vertical scroll stays with the page on touch); a mouse may also tilt
  let drag = null, dragging = false;
  const pd = (e) => { if (e.button > 0) return; drag = { x: e.clientX, y: e.clientY, id: e.pointerId, type: e.pointerType }; send({ t: "touch" }); };
  const pm = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!dragging) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (drag.type !== "mouse" && Math.abs(dy) > Math.abs(dx)) { drag = null; send({ t: "release" }); return; }
      dragging = true; try { canvas.setPointerCapture(e.pointerId); } catch (_) {} host.classList.add("gm-drag"); send({ t: "grab" });
    }
    const w = canvas.clientWidth || 300, s = Math.min(w, 720);
    send({ t: "drag", dx: dx / s, dy: dy / s, mouse: drag.type === "mouse" });
  };
  const pu = () => { if (drag || dragging) send({ t: "release" }); dragging = false; drag = null; host.classList.remove("gm-drag"); };
  function bind() {
    canvas.addEventListener("pointerdown", pd); canvas.addEventListener("pointermove", pm);
    canvas.addEventListener("pointerup", pu); canvas.addEventListener("pointercancel", pu); canvas.addEventListener("lostpointercapture", pu);
  }
  function unbind() {
    canvas.removeEventListener("pointerdown", pd); canvas.removeEventListener("pointermove", pm); canvas.removeEventListener("pointerup", pu);
    canvas.removeEventListener("pointercancel", pu); canvas.removeEventListener("lostpointercapture", pu);
  }
  bind();

  const ro = new ResizeObserver(() => measure()); ro.observe(host);
  const io = new IntersectionObserver((es) => { for (const e of es) { vis = e.isIntersecting; send({ t: "vis", on: vis && !document.hidden }); } }, { rootMargin: "60px" });
  io.observe(host);
  const onVis = () => send({ t: "vis", on: vis && !document.hidden });
  document.addEventListener("visibilitychange", onVis);

  return {
    start() { if (!port && alive) { measure(); boot(canWorker() ? "worker" : "inline"); } },
    set(msg) { last = msg; send(msg); },
    colour(s) { send({ t: "colour", s }); },
    light(l) { lastLight = l; send({ t: "light", l }); },
    yaw(v) { send({ t: "yaw", v }); },
    destroy() {
      alive = false; ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", onVis); unbind();
      if (port) { port.postMessage({ t: "destroy" }); port.terminate(); port = null; }
    }
  };
}

/* the optical parameters of one stone and variety, as the renderer's vector (see CORE: NV = 27) */
function params(v, stone, light) {
  const c0 = v.c || "#d0d0d0";
  const pleo = v.alex ? (light > 0.5 ? [v.alex, v.alex, v.alexP || v.alex] : [c0, c0, v.cP || c0]) : (v.p || [c0, c0, c0]);
  const k = v.ab || 0.78;
  const body = lin(hex(v.body || "#cccccc")), over = lin(hex(v.over || v.body || "#cccccc"));
  const cut = v.cut || stone.cut;
  // the colour the stone throws: its own body colour; for the opals, the play-of-colour's middle hue
  let glow = v.alex && light > 0.5 ? lin(hex(v.alex)) : lin(hex(c0));
  if (cut === "pearl") glow = body.map((x) => x * 0.5);
  else if (cut === "cab") glow = v.k === "white" ? [0.12, 0.2, 0.24] : [0.06, 0.2, 0.17];
  if (cut !== "cab" && cut !== "pearl") { const mx = Math.max(...glow, 1e-3); glow = glow.map((x) => (x / mx) * 0.9); }
  return [v.ior || stone.ior, v.disp != null ? v.disp : stone.disp, v.exp || 1.0,
    ...toSig(pleo[0], k), ...toSig(pleo[1], k), ...toSig(pleo[2], k), ...body, ...over,
    ...(v.op || [5.5, 1, 0, 0]), ...(v.hue || [0, 1]), ...glow];
}
function shapeOf(v, stone) {
  const cut = v.cut || stone.cut;
  return cut === "cab" ? { kind: 1, n: 0, cut, arr: null } : cut === "pearl" ? { kind: 2, n: 0, cut, arr: null } : { kind: 0, ...buildCut(cut), cut };
}

/* ───────────── starting only near the viewport, after scrolling has settled, when the page is idle ───────────── */
function whenNear(el, cb) {
  let near = false, timer = 0, done = false, idle = 0;
  const ric = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 900 }) : (f) => setTimeout(f, 60);
  const cic = window.cancelIdleCallback ? cancelIdleCallback : clearTimeout;
  const go = () => { if (done || !near) return; clearTimeout(timer); timer = setTimeout(() => { if (!done && near) { done = true; off(); idle = ric(() => cb()); } }, 450); };
  const onScroll = () => { if (near) go(); };
  const io = new IntersectionObserver((es) => { for (const e of es) near = e.isIntersecting; go(); }, { rootMargin: "600px 0px" });
  io.observe(el); addEventListener("scroll", onScroll, { passive: true });
  const off = () => { io.disconnect(); removeEventListener("scroll", onScroll); clearTimeout(timer); };
  return () => { done = true; off(); cic(idle); };
}

/* ───────────── the spectrum ribbon: a fine line of light, and a needle that reads it ───────────── */
function createRibbon(wrap, stops, onTravel, onSelect) {
  const cv = wrap.querySelector("canvas.gm-rib"), track = wrap.querySelector(".gm-track"), hand = wrap.querySelector(".gm-hand"), read = wrap.querySelector(".gm-read");
  const sorted = stops.slice().sort((a, b) => a.h - b.h);
  const cols = sorted.map((s) => hex(s.c));
  function colourAt(x) {
    // interpolation between the stones' own colours, wrapping round from pink back to red
    const n = sorted.length; if (!n) return [0, 0, 0];
    let i = sorted.findIndex((s) => s.h > x), a, b, ta, tb;
    if (i === -1) { a = n - 1; b = 0; ta = sorted[a].h; tb = sorted[0].h + 1; }
    else if (i === 0) { a = n - 1; b = 0; ta = sorted[a].h - 1; tb = sorted[0].h; }
    else { a = i - 1; b = i; ta = sorted[a].h; tb = sorted[b].h; }
    const t = Math.max(0, Math.min(1, (x - ta) / (tb - ta || 1))), s = t * t * (3 - 2 * t);
    return mixA(cols[a], cols[b], s);
  }
  // the colour as light: the same hue, lifted so that the deep stones (garnet, indicolite) still glow
  const lum = (c) => { const L = lin(c), y = 0.2126 * L[0] + 0.7152 * L[1] + 0.0722 * L[2], g = Math.min(2.6, Math.max(1, 0.2 / Math.max(y, 1e-3))); return L.map((v) => v * g); };
  const enc = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055);
  function paint() {
    const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), w = Math.max(2, Math.round(r.width * d)), h = Math.max(2, Math.round(r.height * d));
    cv.width = w; cv.height = h; const c = cv.getContext("2d"), img = c.createImageData(w, h), px = img.data;
    const mid = (h - 1) / 2, core = Math.max(1, 1.1 * d), halo = h * 0.2;
    const prof = new Float32Array(h);
    for (let y = 0; y < h; y++) { const t = Math.abs(y - mid); prof[y] = Math.exp(-(t * t) / (2 * core * core)) * 1.15 + Math.exp(-(t * t) / (2 * halo * halo)) * 0.11; }
    for (let x = 0; x < w; x++) {
      const L = lum(colourAt(x / (w - 1)));
      // the ends dissolve rather than stop
      const e = Math.min(1, x / (w * 0.035), (w - 1 - x) / (w * 0.035));
      for (let y = 0; y < h; y++) {
        const k = prof[y] * e, i = (y * w + x) * 4;
        // a touch of white in the core, as a lit filament has
        const wcore = Math.max(0, prof[y] - 0.9) * 0.6;
        px[i] = 255 * enc(Math.min(1, L[0] * k + wcore)); px[i + 1] = 255 * enc(Math.min(1, L[1] * k + wcore)); px[i + 2] = 255 * enc(Math.min(1, L[2] * k + wcore)); px[i + 3] = 255;
      }
    }
    c.putImageData(img, 0, 0);
  }
  track.innerHTML = sorted.map((s, i) => `<i data-i="${i}" style="left:${(s.h * 100).toFixed(2)}%"></i>`).join("");
  const ticks = [...track.children];
  const labels = wrap.querySelector(".gm-labels"), labelEls = labels ? [...labels.children] : [];
  let pos = 0, sel = null, hovering = false, dragging = false, anim = 0, shown = null;
  const nearest = (x) => { let best = sorted[0], bd = 9; for (const s of sorted) { const d = Math.min(Math.abs(s.h - x), 1 - Math.abs(s.h - x)); if (d < bd) { bd = d; best = s; } } return best; };
  function show(x, s) {
    hand.style.transform = `translateX(${(x * cv.clientWidth).toFixed(2)}px)`;
    hand.style.setProperty("--c", rgbCss(colourAt(x)));
    hand.classList.toggle("gm-l", x < 0.12); hand.classList.toggle("gm-r", x > 0.88);
    if (shown !== s) {
      shown = s;
      if (read) read.textContent = s.label;
      const i = sorted.indexOf(s); ticks.forEach((t, j) => t.classList.toggle("on", j === i));
      labelEls.forEach((l) => l.classList.toggle("on", l.dataset.s === s.slug));
      wrap.setAttribute("aria-valuetext", s.label);
    }
    wrap.setAttribute("aria-valuenow", String(Math.round(x * 360)));
  }
  function travel(x) { pos = (x + 1) % 1; const s = nearest(pos); show(pos, s); onTravel(s, rgbHex(colourAt(pos))); }
  function snap(s, quiet) {
    sel = s; cancelAnimationFrame(anim);
    const from = pos, to = s.h, t0 = performance.now(), dur = RM || quiet ? 0 : 640;
    const tick = (now) => { const t = dur ? Math.min(1, (now - t0) / dur) : 1, e = 1 - Math.pow(1 - t, 3); pos = from + (to - from) * e; show(pos, s); if (t < 1) anim = requestAnimationFrame(tick); };
    tick(performance.now()); onSelect(s);
  }
  const xOf = (e) => { const r = cv.getBoundingClientRect(); return Math.max(0, Math.min(0.9999, (e.clientX - r.left) / r.width)); };
  let down = null;
  const pd = (e) => { if (e.button > 0) return; down = { x: e.clientX, y: e.clientY, id: e.pointerId, t: e.pointerType }; if (e.pointerType === "mouse") { dragging = true; try { wrap.setPointerCapture(e.pointerId); } catch (_) {} travel(xOf(e)); } };
  const pm = (e) => {
    if (down && e.pointerId === down.id && !dragging) {
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) { dragging = true; try { wrap.setPointerCapture(e.pointerId); } catch (_) {} }
      else if (Math.abs(dy) > 8) down = null;
    }
    if (dragging) { travel(xOf(e)); return; }
    if (e.pointerType === "mouse" && !down) { hovering = true; travel(xOf(e)); }
  };
  const pu = (e) => {
    if (down && !dragging && e.type === "pointerup") travel(xOf(e));   // a tap
    if (down || dragging) { dragging = false; down = null; snap(nearest(pos)); }
  };
  const pl = () => { if (hovering && !dragging) { hovering = false; if (sel) snap(sel); } };
  const kd = (e) => {
    const i = sorted.indexOf(sel || nearest(pos)), rtl = document.documentElement.dir === "rtl"; let j = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") j = (i + (rtl && e.key === "ArrowRight" ? -1 : 1) + sorted.length) % sorted.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") j = (i + (rtl && e.key === "ArrowLeft" ? 1 : -1) + sorted.length) % sorted.length;
    else if (e.key === "Home") j = 0; else if (e.key === "End") j = sorted.length - 1;
    if (j < 0) return; e.preventDefault(); snap(sorted[j]);
  };
  wrap.addEventListener("pointerdown", pd); wrap.addEventListener("pointermove", pm); wrap.addEventListener("pointerup", pu);
  wrap.addEventListener("pointercancel", pu); wrap.addEventListener("pointerleave", pl); wrap.addEventListener("keydown", kd);
  // stone names above the ribbon: each on the lowest row where it does not touch its neighbour
  function layoutLabels() {
    if (!labels || getComputedStyle(labels).display === "none") { wrap.style.paddingTop = ""; return; }
    const W = labels.clientWidth, ends = [-1e9, -1e9, -1e9]; let used = 0;
    const items = labelEls.map((el) => ({ el, x: (parseFloat(el.style.getPropertyValue("--x")) / 100) * W, w: el.offsetWidth })).sort((a, b) => a.x - b.x);
    for (const it of items) {
      const left = it.x - it.w / 2; let r = ends.findIndex((e) => e + 14 < left); if (r < 0) r = ends.indexOf(Math.min(...ends));
      it.el.style.bottom = 4 + r * 16 + "px"; ends[r] = it.x + it.w / 2; used = Math.max(used, r);
    }
    labels.style.height = 24 + used * 16 + "px"; wrap.style.paddingTop = 30 + used * 16 + "px";
  }
  document.fonts && document.fonts.ready.then(() => { if (wrap.isConnected) layoutLabels(); });
  let rw = 0;
  const ro = new ResizeObserver(() => { const w = cv.clientWidth; layoutLabels(); if (w !== rw) { rw = w; paint(); } show(pos, sel || nearest(pos)); }); ro.observe(cv);
  return {
    select(s, quiet) { snap(s, quiet); },
    find: (slug, vk) => sorted.find((s) => s.slug === slug && (!vk || s.vk === vk)) || sorted.find((s) => s.slug === slug),
    destroy() { cancelAnimationFrame(anim); ro.disconnect(); wrap.removeEventListener("pointerdown", pd); wrap.removeEventListener("pointermove", pm); wrap.removeEventListener("pointerup", pu); wrap.removeEventListener("pointercancel", pu); wrap.removeEventListener("pointerleave", pl); wrap.removeEventListener("keydown", kd); }
  };
}

/* ───────────── mounting ───────────── */
export function mount(main, ctx) {
  const dataEl = main.querySelector("#gm-data"); if (!dataEl) return () => {};
  let D; try { D = JSON.parse(dataEl.textContent); } catch (e) { return () => {}; }
  const L = ctx.lang === "he" ? "he" : "en", offs = [];
  const bySlug = Object.fromEntries(D.stones.map((s) => [s.s, s]));
  const stage = main.querySelector(".gm-stage"); if (!stage) return () => {};
  const host = stage.querySelector(".gm-view");
  const range = stage.querySelector(".gm-turn input");
  let rangeBusy = 0;
  const viewer = createViewer(host, (yaw) => { if (range && !rangeBusy) range.value = String(Math.round((((yaw % TAU) + TAU) % TAU) / TAU * 360)); });
  offs.push(() => viewer.destroy());
  if (range) {
    const onRange = () => { clearTimeout(rangeBusy); rangeBusy = setTimeout(() => { rangeBusy = 0; }, 400); viewer.yaw((+range.value / 360) * TAU); };
    range.addEventListener("input", onRange); offs.push(() => { range.removeEventListener("input", onRange); clearTimeout(rangeBusy); });
  }

  // the words beside the stone: crossfaded as the selection changes
  const info = stage.querySelector(".gm-info"), hv = stage.querySelector("[data-f='hvar']");
  let infoT = 0;
  function writeInfo(stone, v) {
    if (hv) hv.textContent = v.n[L];
    if (!info) return;
    const fill = () => {
      const q = (k) => info.querySelector(`[data-f="${k}"]`);
      const set = (k, t) => { const n = q(k); if (n) n.textContent = t; };
      set("name", stone.n[L]); set("min", stone.min[L]); set("var", v.n[L]);
      set("ri", stone.ri); set("mohs", stone.mohs); set("disp", stone.dispS);
      const a = q("link"); if (a) { a.setAttribute("href", stone.s + "/"); const t = a.querySelector("span"); if (t) t.textContent = D.ui.read + " " + (L === "he" ? stone.n.he : stone.n.en.toLowerCase()); }
      info.classList.remove("gm-fade");
    };
    clearTimeout(infoT);
    if (RM || !info.dataset.on) { info.dataset.on = "1"; fill(); return; }
    info.classList.add("gm-fade"); infoT = setTimeout(fill, 260);
  }

  // light: daylight or incandescent
  const lightBtns = [...stage.querySelectorAll("[data-light]")];
  let light = 0, current = null;
  const setLight = (l) => { light = l; lightBtns.forEach((x) => x.setAttribute("aria-pressed", String((x.dataset.light === "inc") === (l === 1)))); viewer.light(l); if (current) push(current.stone, current.v); };
  const onLight = (e) => setLight(e.currentTarget.dataset.light === "inc" ? 1 : 0);
  lightBtns.forEach((b) => b.addEventListener("click", onLight)); offs.push(() => lightBtns.forEach((b) => b.removeEventListener("click", onLight)));

  function push(stone, v, instant) { viewer.set({ t: "set", P: params(v, stone, light), shape: shapeOf(v, stone), instant: !!instant }); }
  function choose(stone, v, quiet) {
    current = { stone, v };
    push(stone, v, quiet);
    writeInfo(stone, v);
    // the page takes on the stone's colour (hairlines, the needle's ring) as the light changes
    stage.style.setProperty("--sc", v.c || v.body || "#888");
    stage.querySelectorAll("[data-var]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.var === v.k && (!b.dataset.stone || b.dataset.stone === stone.s))));
    const lightBox = stage.querySelector(".gm-light"); if (lightBox) lightBox.classList.toggle("gm-alex", !!v.alex);
  }

  const ribEl = stage.querySelector(".gm-spec");
  if (ribEl) {
    // the library: the ribbon and the stones beyond it
    const stops = [];
    for (const s of D.stones) for (const v of s.v) if (v.h != null) {
      stops.push({ slug: s.s, vk: v.k, h: v.h, c: v.c, label: s.n[L] + (s.v.length > 1 ? " · " + v.n[L] : ""), stone: s, v });
      if (v.alex && v.h2 != null) stops.push({ slug: s.s, vk: v.k, h: v.h2, c: v.alex, label: s.n[L] + " · " + (L === "he" ? "באור נורת להט" : "in incandescent light"), stone: s, v, inc: true });
    }
    const beyond = [...stage.querySelectorAll("[data-pick]")];
    const clearBeyond = () => beyond.forEach((x) => x.setAttribute("aria-pressed", "false"));
    const rib = createRibbon(ribEl, stops,
      (s, colHex) => { if (!current || current.v !== s.v) choose(s.stone, s.v); viewer.colour(toSig(colHex).concat(toSig(colHex), toSig(colHex))); clearBeyond(); },
      (s) => { if (s.inc !== undefined || s.v.alex) setLight(s.inc ? 1 : (s.v.alex ? 0 : light)); choose(s.stone, s.v); clearBeyond(); });
    offs.push(() => rib.destroy());
    const onPick = (e) => {
      const b = e.currentTarget, s = bySlug[b.dataset.pick]; if (!s) return;
      const v = s.v.find((x) => x.k === b.dataset.v) || s.v[0], st = rib.find(s.s, v.k);
      if (st && v.h != null) rib.select(st); else choose(s, v);
      beyond.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    };
    beyond.forEach((b) => b.addEventListener("click", onPick)); offs.push(() => beyond.forEach((b) => b.removeEventListener("click", onPick)));
    const first = bySlug[stage.dataset.stone] || D.stones[0];
    rib.select(rib.find(first.s), true);
  } else {
    const s = bySlug[stage.dataset.stone] || D.stones[0];
    choose(s, s.v[0], true);
    const vb = [...stage.querySelectorAll("[data-var]")];
    const onVar = (e) => { const v = s.v.find((x) => x.k === e.currentTarget.dataset.var); if (v) choose(s, v); };
    vb.forEach((b) => b.addEventListener("click", onVar)); offs.push(() => vb.forEach((b) => b.removeEventListener("click", onVar)));
  }

  // WebGL only once the stage is near, the reader has paused and the page is idle
  if (!window.WebGL2RenderingContext) host.classList.add("gm-nogl");
  else offs.push(whenNear(host, () => viewer.start()));

  return () => { clearTimeout(infoT); for (const f of offs.splice(0)) { try { f(); } catch (e) { console.error(e); } } };
}
