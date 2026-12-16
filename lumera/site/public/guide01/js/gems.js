/* SILAVU — The Jewellery Guide, chapter 03: the gemstone library.
   One small WebGL2 renderer, no library: each stone is ray-traced against its own facets (a convex cut described as
   planes), with its own refractive index, dispersion and body colour; the colour is absorbed along the path the light
   travels inside the stone, and for pleochroic stones the absorption depends on the direction of travel through the
   crystal, so turning the stone changes its colour as it does in the hand. Opal is a cabochon whose play-of-colour is
   a field of diffracting patches that change with the angle of view; pearl is a sphere with lustre and orient;
   alexandrite swaps body colour with the light. The page carries the stones' data as JSON (#gm-data).
   It renders only when something changes (a drag, a choice, a transition), starts near the viewport once scrolling has
   settled, and gives everything back on cleanup. */

const TAU = Math.PI * 2;
const RM = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ───────────── the cuts: convex stones as planes (normal, distance) ───────────── */
function outlineH(kind) {
  // support function of the girdle outline in round space (unit width across): H(u) = max p·u
  if (kind === "emerald") {
    const x = 0.5, z = 0.5, k = 0.13, P = [[-x + k, -z], [x - k, -z], [x, -z + k], [x, z - k], [x - k, z], [-x + k, z], [-x, z - k], [-x, -z + k]];
    return { pts: P, H: (ux, uz) => Math.max(...P.map(([a, b]) => a * ux + b * uz)) };
  }
  const pts = [];
  for (let i = 0; i < 96; i++) {
    const a = (i / 96) * TAU, c = Math.cos(a), s = Math.sin(a);
    if (kind === "cushion") { const e = 0.72; pts.push([Math.sign(c) * Math.pow(Math.abs(c), e) * 0.5, Math.sign(s) * Math.pow(Math.abs(s), e) * 0.5]); }
    else pts.push([c * 0.5, s * 0.5]);
  }
  return { pts, H: (ux, uz) => { let m = -1e9; for (const [a, b] of pts) m = Math.max(m, a * ux + b * uz); return m; } };
}
const CUTS = {
  // rings: [scale of the outline, height]; tiers: [ring a, ring b, facet count, azimuth offset (fraction of a step)]
  oval: { stretch: [1, 1, 1.34], crown: [[1, 0.025], [0.82, 0.095], [0.56, 0.165]], pav: [[1, -0.025], [0.76, -0.2], [0.44, -0.37], [0.04, -0.54]],
    girdle: 16, ct: [[0, 1, 16, 0], [1, 2, 8, 0.5]], pt: [[0, 1, 16, 0.5], [1, 2, 16, 0], [2, 3, 8, 0.5]] },
  cushion: { stretch: [1, 1, 1.08], crown: [[1, 0.025], [0.82, 0.1], [0.55, 0.17]], pav: [[1, -0.025], [0.74, -0.2], [0.42, -0.38], [0.04, -0.56]],
    girdle: 24, ct: [[0, 1, 16, 0], [1, 2, 8, 0.5]], pt: [[0, 1, 16, 0.5], [1, 2, 16, 0], [2, 3, 8, 0.5]] },
  round: { stretch: [1, 1, 1], crown: [[1, 0.02], [0.8, 0.09], [0.56, 0.16]], pav: [[1, -0.02], [0.72, -0.19], [0.4, -0.33], [0.02, -0.45]],
    girdle: 16, ct: [[0, 1, 16, 0], [1, 2, 8, 0.5]], pt: [[0, 1, 16, 0.5], [1, 2, 16, 0], [2, 3, 8, 0.5]] },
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
  const arr = new Float32Array(96 * 4);
  planes.forEach(([x, y, z, d], i) => { const m = [x / sx, y / sy, z / sz], l = Math.hypot(...m); arr.set([m[0] / l, m[1] / l, m[2] / l, d / l / R], i * 4); });
  return (shapeCache[name] = { arr, n: planes.length });
}

/* ───────────── colour helpers ───────────── */
const hex = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
const lin = (c) => c.map((v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
const toSig = (h, k = 0.7) => lin(hex(h)).map((v) => -Math.log(Math.min(0.985, Math.max(0.006, v))) * k);
const mixA = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const rgbCss = (c) => `rgb(${c.map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255)).join(",")})`;

/* ───────────── shaders ───────────── */
const VS = `#version 300 es
in vec2 aP; void main(){ gl_Position = vec4(aP, 0.0, 1.0); }`;
const FS = (Q) => `#version 300 es
precision highp float;
#define MAXB ${Q.bounces}
${Q.fire ? "#define FIRE 1" : ""}
uniform sampler2D uPl; uniform int uNA, uNB, uKA, uKB; uniform float uMix;
uniform mat3 uM; uniform vec2 uRes; uniform float uZoom;
uniform float uIor, uDisp, uLight, uExp; uniform vec3 uS0, uS1, uS2;
uniform vec3 uBody, uOver; uniform vec4 uOp; uniform vec2 uHue;
out vec4 oC;
const vec3 SP[9] = vec3[9](vec3(0.55,0.72,0.42), vec3(-0.62,0.66,0.42), vec3(0.2,0.55,0.81), vec3(-0.3,0.82,-0.48), vec3(0.78,0.4,-0.48),
  vec3(-0.8,0.35,-0.48), vec3(0.05,0.93,0.36), vec3(0.42,0.3,0.86), vec3(-0.45,0.25,0.86));
vec3 lcol(){ return mix(vec3(1.0,0.995,1.01), vec3(1.0,0.86,0.68), uLight); }
vec3 env(vec3 d, float sp){
  // a light tent: a soft bright dome, a pale floor, two strips and a back strip, and small hard lights for sparkle
  float v = 0.03;
  v += 0.3 * smoothstep(-0.45, 0.05, d.y);                                    // floor and walls
  v += 0.5 * smoothstep(0.0, 0.75, d.y);                                      // the dome
  v += 1.5 * smoothstep(0.9, 0.95, d.y);                                       // the overhead softbox
  vec2 h = normalize(d.xz + 1e-5);
  float band = smoothstep(0.5, 0.38, abs(d.y - 0.22));
  v += 1.5 * band * smoothstep(0.982, 0.993, dot(h, normalize(vec2(-0.9, 0.42))));   // strip, left
  v += 1.3 * band * smoothstep(0.982, 0.993, dot(h, normalize(vec2(0.92, 0.36))));   // strip, right
  v += 1.0 * smoothstep(0.16, 0.1, abs(d.y - 0.32)) * smoothstep(0.94, 0.97, dot(h, vec2(0.0, -1.0)));  // a long back strip
  if (sp > 0.5) for (int i = 0; i < 9; i++) v += 9.0 * pow(max(dot(d, normalize(SP[i])), 0.0), 2600.0);      // small hard lights: the sparkle
  return v * lcol();
}
vec3 envW(vec3 d){ return env(uM * d, 1.0); }
vec3 envS(vec3 d){ return env(uM * d, 0.0); }
float fres(float c, float f0){ c = clamp(c, 0.0, 1.0); return f0 + (1.0 - f0) * pow(1.0 - c, 5.0); }
vec4 PL(int row, int i){ return texelFetch(uPl, ivec2(i, row), 0); }
vec3 sig(vec3 d){ return uS0 * d.x * d.x + uS1 * d.y * d.y + uS2 * d.z * d.z; }
vec3 inner(int row, int N, vec3 p, vec3 d, float ior, float f0){
  vec3 col = vec3(0.0), thr = vec3(1.0);
  for (int b = 0; b < MAXB; b++){
    float tm = 1e9; vec3 nm = vec3(0.0, 1.0, 0.0);
    for (int i = 0; i < 96; i++){ if (i >= N) break; vec4 q = PL(row, i); float dn = dot(d, q.xyz);
      if (dn > 1e-5){ float t = (q.w - dot(p, q.xyz)) / dn; if (t < tm){ tm = t; nm = q.xyz; } } }
    tm = max(tm, 0.0);
    thr *= exp(-sig(d) * tm);
    p += d * tm;
    vec3 r = refract(d, -nm, ior);
    if (dot(r, r) < 1e-6){ d = reflect(d, nm); continue; }
    float F = fres(dot(d, nm), f0);
    col += thr * (1.0 - F) * envW(r);
    thr *= F; d = reflect(d, nm);
    if (max(thr.r, max(thr.g, thr.b)) < 0.015) break;
  }
  return col + thr * envW(d) * 0.4;
}
vec4 facet(int row, int N, vec3 ro, vec3 rd){
  float tn = -1e9, tf = 1e9; vec3 nn = vec3(0.0);
  for (int i = 0; i < 96; i++){ if (i >= N) break; vec4 q = PL(row, i); float dn = dot(q.xyz, rd), dist = q.w - dot(q.xyz, ro);
    if (abs(dn) < 1e-7){ if (dist < 0.0){ tf = -1.0; break; } continue; }
    float t = dist / dn; if (dn < 0.0){ if (t > tn){ tn = t; nn = q.xyz; } } else tf = min(tf, t); }
  if (tn > tf || tf < 0.0) return vec4(0.0);
  vec3 p = ro + rd * tn, n = nn;
  float f0 = pow((uIor - 1.0) / (uIor + 1.0), 2.0);
  float Fr = fres(dot(-rd, n), f0);
  vec3 refl = envW(reflect(rd, n));
  vec3 q = p - n * 1e-4, tr;
#ifdef FIRE
  if (uDisp > ${Q.fireMin.toFixed(3)}){
    float a = uIor - uDisp * 0.5, b = uIor, c = uIor + uDisp * 0.5;
    tr.r = inner(row, N, q, refract(rd, n, 1.0 / a), a, f0).r;
    tr.g = inner(row, N, q, refract(rd, n, 1.0 / b), b, f0).g;
    tr.b = inner(row, N, q, refract(rd, n, 1.0 / c), c, f0).b;
  } else
#endif
  tr = inner(row, N, q, refract(rd, n, 1.0 / uIor), uIor, f0);
  vec3 col = Fr * refl + (1.0 - Fr) * tr;
  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col *= mix(0.7, 1.0, smoothstep(0.05, 0.8, lum));
  return vec4(col, 1.0);
}
/* opal's play-of-colour: patches of ordered silica spheres, each a little diffraction grating with its own direction */
float h31(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
vec3 h33(vec3 p){ return vec3(h31(p), h31(p + 17.1), h31(p + 41.7)); }
vec3 hue(float h){ return clamp(abs(fract(h + vec3(0.0, 2.0/3.0, 1.0/3.0)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); }
vec3 poc(vec3 p, vec3 hv){
  p += 0.32 * sin(p.yzx * 1.9 + 1.3);                                  // patches with soft, irregular boundaries
  vec3 g = floor(p), f = fract(p); float d1 = 9.0, d2 = 9.0; vec3 id = vec3(0.0);
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++){
    vec3 o = vec3(x, y, z), r = o + h33(g + o) * 0.85 - f; float d = dot(r, r);
    if (d < d1){ d2 = d1; d1 = d; id = g + o; } else if (d < d2) d2 = d; }
  vec3 rn = h33(id * 1.7 + 3.0), ax = normalize(rn * 2.0 - 1.0);
  float c = dot(hv, ax);
  float flash = pow(max(0.0, sin(TAU_ * (c * 1.1 + rn.x))), 7.0);    // each patch lights up only at its own angle
  float edge = smoothstep(0.0, 0.5, sqrt(d2) - sqrt(d1));
  float hh = mix(uHue.x, uHue.y, fract(rn.y + c * 0.7));
  return mix(vec3(1.0), hue(hh), 0.68) * flash * edge * (0.35 + 0.65 * rn.z);
}
vec4 cab(vec3 ro, vec3 rd, int pearl){
  vec3 E = pearl == 1 ? vec3(0.8) : vec3(0.64, 0.4, 0.84);
  vec3 o = ro / E, d = rd / E; float a = dot(d, d), b = dot(o, d), c = dot(o, o) - 1.0, D = b * b - a * c;
  if (D < 0.0) return vec4(0.0);
  float t = (-b - sqrt(D)) / a; vec3 p = ro + rd * t;
  if (pearl == 0 && p.y < 0.0){
    float tp = -ro.y / rd.y; vec3 pp = ro + rd * tp;
    if (rd.y > 0.0 && dot(pp / E, pp / E) < 1.0) return vec4(vec3(0.004), 1.0);
    return vec4(0.0);
  }
  vec3 n = normalize(p / (E * E)), v = -rd;
  float nv = max(dot(n, v), 0.0);
  vec3 up = transpose(uM) * vec3(0.0, 1.0, 0.0);
  vec3 rf = reflect(rd, n);
  vec3 refl = envW(rf);
  if (pearl == 1){
    // nacre is not a mirror: the broad surroundings blur, the small hard lights stay sharp
    vec3 t1 = normalize(cross(rf, vec3(0.31, 0.95, 0.07))), t2 = cross(rf, t1);
    vec3 soft = (envS(normalize(rf + 0.32 * t1)) + envS(normalize(rf - 0.32 * t1)) + envS(normalize(rf + 0.32 * t2)) + envS(normalize(rf - 0.32 * t2))) * 0.25;
    refl = mix(soft, refl, 0.3);
  }
  float dif = 0.12 + 0.75 * pow(0.5 + 0.5 * dot(n, up), 2.0);
  vec3 L = lcol();
  if (pearl == 1){
    float F = fres(nv, 0.05);
    vec3 body = uBody * dif * L;
    body = mix(body, uOver * dif * L, 0.55 * pow(1.0 - nv, 1.4));       // the overtone, strongest towards the edge
    body += hue(fract(nv * 1.6 + 0.55)) * 0.05 * uOp.y * pow(1.0 - nv, 2.0) * L;   // a little orient
    vec3 col = body + refl * (0.05 + F * 0.75) * uOp.x;                 // lustre: sharp reflections on a soft body
    return vec4(col, 1.0);
  }
  float F = fres(nv, 0.034);
  vec3 body = uBody * dif * L;
  vec3 hv = normalize(v + up);
  vec3 rr = refract(rd, n, 1.0 / 1.45);
  vec3 pc = poc((p + rr * 0.08) * uOp.x, hv) + 0.7 * poc((p + rr * 0.22) * uOp.x * 1.3 + 7.0, hv);
  vec3 col = body + pc * uOp.y * (0.55 + 0.45 * dif) * L;
  col = (1.0 - F) * col + F * refl;
  return vec4(col, 1.0);
}
vec4 shade(int kind, int row, int N, vec3 ro, vec3 rd){
  if (kind == 0) return facet(row, N, ro, rd);
  return cab(ro, rd, kind == 2 ? 1 : 0);
}
vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);
  vec3 roW = vec3(0.0, 0.0, 4.6), rdW = normalize(vec3(uv * 2.0 * 0.268 / uZoom, -1.0));
  mat3 Mt = transpose(uM);
  vec3 ro = Mt * roW, rd = Mt * rdW;
  float b = dot(ro, rd), c = dot(ro, ro) - 1.08; if (b * b - c < 0.0){ oC = vec4(0.0, 0.0, 0.0, 1.0); return; }
  vec4 A = uMix < 0.999 ? shade(uKA, 0, uNA, ro, rd) : vec4(0.0);
  vec4 B = uMix > 0.001 ? shade(uKB, 1, uNB, ro, rd) : vec4(0.0);
  vec4 C = mix(A, B, uMix);
  vec3 col = aces(C.rgb * uExp);
  col = pow(col, vec3(1.0 / 2.2));
  oC = vec4(col * C.a, 1.0);
}`.replace(/TAU_/g, "6.2831853");

/* ───────────── the viewer ───────────── */
const QUALITY = () => {
  const small = Math.min(screen.width, screen.height) < 600, cores = navigator.hardwareConcurrency || 4;
  if (small || cores <= 4) return { dpr: Math.min(devicePixelRatio || 1, 1.6), bounces: 5, fire: true, fireMin: 0.03, tier: 1 };   // phones: three-colour tracing only where fire is visible (demantoid)
  return { dpr: Math.min(devicePixelRatio || 1, 2), bounces: 7, fire: true, fireMin: 0.004, tier: 2 };
};

function createViewer(host, opts) {
  const canvas = host.querySelector("canvas.gm-cv");
  const state = {
    yaw: 0.5, tilt: 1.12, tYaw: 0.5, tTilt: 1.12,
    p: null,            // current optical parameters (lerped)
    t: null,            // target parameters
    shapeA: null, shapeB: null, mix: 0, mixT: 0, light: 0, tLight: 0,
    alive: true, needs: true, raf: 0, ready: false, visible: false, intro: !RM
  };
  let gl, prog, U = {}, tex, vao, buf, Q = QUALITY(), slow = 0, lastT = 0;

  function params(v, stone, light) {
    // everything the shader needs for one stone and variety, at a given light (0 daylight, 1 incandescent)
    const c0 = v.c || "#d0d0d0";
    const pleo = v.alex ? (light > 0.5 ? [v.alex, v.alex, v.alexP || v.alex] : [c0, c0, v.cP || c0]) : (v.p || [c0, c0, c0]);
    const k = v.ab || 0.7;
    return {
      ior: v.ior || stone.ior, disp: v.disp != null ? v.disp : stone.disp,
      s0: toSig(pleo[0], k), s1: toSig(pleo[1], k), s2: toSig(pleo[2], k),
      body: lin(hex(v.body || "#cccccc")), over: lin(hex(v.over || v.body || "#cccccc")),
      op: v.op || [5.5, 1, 0, 0], hue: v.hue || [0, 1], exp: v.exp || 1.0
    };
  }
  function shapeOf(v, stone) { const cut = v.cut || stone.cut; return cut === "cab" ? { kind: 1, n: 0, cut } : cut === "pearl" ? { kind: 2, n: 0, cut } : { kind: 0, ...buildCut(cut), cut }; }

  let cur = null; // { stone, v }
  function set(stone, v, instant) {
    const light = state.tLight;
    const P = params(v, stone, light);
    const sh = shapeOf(v, stone);
    cur = { stone, v };
    if (!state.p || instant || RM) { state.p = P; state.t = P; state.shapeA = sh; state.mix = 0; state.mixT = 0; state.shapeB = null; uploadShapes(); }
    else {
      state.t = P;
      if (sh.cut !== (state.mixT > 0.5 ? state.shapeB : state.shapeA).cut) {
        // a new cut: crossfade the two renders
        if (state.mixT > 0.5) { state.shapeA = state.shapeB; state.mix = 0; }
        state.shapeB = sh; state.mixT = 1; state.mix = Math.min(state.mix, 0); uploadShapes();
      }
    }
    kick();
  }
  function setColour(sigHex, stone, v) {
    // continuous travel along the ribbon: same stone, the colour of the light at that point
    if (!state.p) return;
    const P = params({ ...v, c: sigHex, p: null, alex: null }, stone, state.tLight);
    state.t = { ...state.t, s0: P.s0, s1: P.s1, s2: P.s2 };
    kick();
  }
  function setLight(l) { state.tLight = l; if (cur) set(cur.stone, cur.v); kick(); }

  function uploadShapes() {
    if (!gl) return;
    const data = new Float32Array(96 * 4 * 2);
    if (state.shapeA && state.shapeA.arr) data.set(state.shapeA.arr, 0);
    if (state.shapeB && state.shapeB.arr) data.set(state.shapeB.arr, 96 * 4);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 96, 2, 0, gl.RGBA, gl.FLOAT, data);
  }

  function initGL() {
    try {
      gl = canvas.getContext("webgl2", { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: "high-performance", premultipliedAlpha: false });
    } catch (e) { gl = null; }
    if (!gl) return fail();
    canvas.addEventListener("webglcontextlost", onLost, false);
    const par = gl.getExtension("KHR_parallel_shader_compile");
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS(Q));
    prog = gl.createProgram(); gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    const finish = () => {
      if (!state.alive) return;
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn("gems: shader", gl.getShaderInfoLog(fs), gl.getProgramInfoLog(prog)); return fail(); }
      gl.useProgram(prog);
      for (const n of ["uPl", "uNA", "uNB", "uKA", "uKB", "uMix", "uM", "uRes", "uZoom", "uIor", "uDisp", "uLight", "uExp", "uS0", "uS1", "uS2", "uBody", "uOver", "uOp", "uHue"]) U[n] = gl.getUniformLocation(prog, n);
      vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, "aP"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      uploadShapes(); gl.uniform1i(U.uPl, 0);
      state.ready = true; resize(); kick();
    };
    if (par) {
      const poll = () => { if (!state.alive) return; if (gl.getProgramParameter(prog, par.COMPLETION_STATUS_KHR)) finish(); else setTimeout(poll, 40); };
      poll();
    } else setTimeout(finish, 0);
  }
  function fail() { host.classList.add("gm-nogl"); state.ready = false; }
  function onLost(e) { e.preventDefault(); state.ready = false; host.classList.remove("gm-live"); }

  function resize() {
    if (!gl) return;
    const r = canvas.getBoundingClientRect(), d = Q.dpr * (slow > 3 ? 0.75 : 1);
    const w = Math.max(2, Math.round(r.width * d)), h = Math.max(2, Math.round(r.height * d));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl && gl.viewport(0, 0, w, h); kick();
  }

  function rotM() {
    const cy = Math.cos(state.yaw), sy = Math.sin(state.yaw), cx = Math.cos(state.tilt), sx = Math.sin(state.tilt);
    // M = Rx(tilt) · Ry(yaw), column-major for GL
    const Ry = [cy, 0, -sy, 0, 1, 0, sy, 0, cy];
    const Rx = [1, 0, 0, 0, cx, sx, 0, -sx, cx];
    const m = new Float32Array(9);
    for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) { let s = 0; for (let k = 0; k < 3; k++) s += Rx[k * 3 + r] * Ry[c * 3 + k]; m[c * 3 + r] = s; }
    return m;
  }

  function step(dt) {
    // lerp everything towards its target: light crossfades, not jumps
    const k = RM ? 1 : 1 - Math.exp(-dt * 5.2), kl = RM ? 1 : 1 - Math.exp(-dt * 3.6);
    let moving = false;
    const lerpArr = (a, b) => { let d = 0; const r = a.map((v, i) => { const n = v + (b[i] - v) * k; d = Math.max(d, Math.abs(b[i] - n)); return n; }); if (d > 1e-3) moving = true; return r; };
    const P = state.p, T = state.t;
    for (const key of ["s0", "s1", "s2", "body", "over", "op", "hue"]) P[key] = lerpArr(P[key], T[key]);
    for (const key of ["ior", "disp", "exp"]) { P[key] += (T[key] - P[key]) * k; if (Math.abs(T[key] - P[key]) > 1e-4) moving = true; }
    if (state.mixT !== state.mix) {
      state.mix = Math.min(1, state.mix + dt / (RM ? 0.001 : 0.62)); moving = true;
      if (state.mix >= 1) { state.shapeA = state.shapeB; state.shapeB = null; state.mix = 0; state.mixT = 0; uploadShapes(); }
    }
    const nl = state.light + (state.tLight - state.light) * kl; if (Math.abs(nl - state.tLight) > 1e-3) moving = true; state.light = Math.abs(nl - state.tLight) > 1e-3 ? nl : state.tLight;
    if (state.intro) { state.tYaw += dt * 0.55; if (state.tYaw > 0.5 + 1.15) state.intro = false; }
    const ky = 1 - Math.exp(-dt * 9);
    const dy = state.tYaw - state.yaw, dtl = state.tTilt - state.tilt;
    if (Math.abs(dy) > 1e-4 || Math.abs(dtl) > 1e-4) { state.yaw += dy * ky; state.tilt += dtl * ky; moving = true; }
    if (state.intro) moving = true;
    return moving;
  }

  function draw() {
    const P = state.p;
    gl.uniform1i(U.uNA, state.shapeA.n || 0); gl.uniform1i(U.uKA, state.shapeA.kind);
    gl.uniform1i(U.uNB, state.shapeB ? state.shapeB.n || 0 : 0); gl.uniform1i(U.uKB, state.shapeB ? state.shapeB.kind : 0);
    gl.uniform1f(U.uMix, state.shapeB ? (RM ? 1 : easeIO(state.mix)) : 0);
    gl.uniformMatrix3fv(U.uM, false, rotM());
    gl.uniform2f(U.uRes, canvas.width, canvas.height);
    gl.uniform1f(U.uZoom, canvas.width / canvas.height > 1.25 ? 1.0 : 0.94);
    gl.uniform1f(U.uIor, P.ior); gl.uniform1f(U.uDisp, P.disp); gl.uniform1f(U.uLight, state.light); gl.uniform1f(U.uExp, 1.05 * P.exp);
    gl.uniform3fv(U.uS0, P.s0); gl.uniform3fv(U.uS1, P.s1); gl.uniform3fv(U.uS2, P.s2);
    gl.uniform3fv(U.uBody, P.body); gl.uniform3fv(U.uOver, P.over); gl.uniform4fv(U.uOp, P.op); gl.uniform2fv(U.uHue, P.hue);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  const easeIO = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

  function frame(now) {
    state.raf = 0;
    if (!state.alive || !state.ready || !state.visible || document.hidden) return;
    const dt = Math.min(0.05, lastT ? (now - lastT) / 1000 : 0.016); lastT = now;
    const moving = step(dt) || state.drag;
    draw();
    if (!host.classList.contains("gm-live")) { gl.finish && gl.finish(); host.classList.add("gm-live"); host.dispatchEvent(new CustomEvent("gm:first")); }
    // adapt: if frames are slow while moving, lower the resolution once
    if (moving && dt > 0.045) { slow++; if (slow === 4) resize(); }
    if (moving || state.needs) { state.needs = false; state.raf = requestAnimationFrame(frame); } else lastT = 0;
  }
  function kick() { state.needs = true; if (!state.raf && state.ready && state.visible && state.alive) state.raf = requestAnimationFrame(frame); }

  // turning the stone: horizontal drags turn it (vertical scroll stays with the page on touch); a mouse may also tilt
  let drag = null;
  const pd = (e) => { if (e.button > 0) return; drag = { x: e.clientX, y: e.clientY, yaw: state.tYaw, tilt: state.tTilt, id: e.pointerId, type: e.pointerType }; state.intro = false; };
  const pm = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!state.drag) { if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return; if (drag.type !== "mouse" && Math.abs(dy) > Math.abs(dx)) { drag = null; return; } state.drag = true; try { canvas.setPointerCapture(e.pointerId); } catch (_) {} host.classList.add("gm-drag"); }
    const w = canvas.clientWidth || 300;
    state.tYaw = drag.yaw + (dx / w) * 3.4;
    if (drag.type === "mouse") state.tTilt = Math.max(0.35, Math.min(1.55, drag.tilt + (dy / w) * 2.4));
    syncRange(); kick();
  };
  const pu = () => { if (state.drag) { state.drag = false; host.classList.remove("gm-drag"); kick(); } drag = null; };
  canvas.addEventListener("pointerdown", pd); canvas.addEventListener("pointermove", pm);
  canvas.addEventListener("pointerup", pu); canvas.addEventListener("pointercancel", pu); canvas.addEventListener("lostpointercapture", pu);

  const range = host.querySelector(".gm-turn input");
  const syncRange = () => { if (range) range.value = String(Math.round((((state.tYaw % TAU) + TAU) % TAU) / TAU * 360)); };
  const onRange = () => { state.intro = false; const v = (+range.value / 360) * TAU, base = Math.floor(state.tYaw / TAU) * TAU; state.tYaw = base + v; kick(); };
  range && range.addEventListener("input", onRange);

  const ro = new ResizeObserver(() => resize()); ro.observe(canvas);
  const io = new IntersectionObserver((es) => { for (const e of es) { state.visible = e.isIntersecting; if (state.visible) kick(); } }, { rootMargin: "80px" });
  io.observe(canvas);
  const vis = () => { if (!document.hidden) kick(); };
  document.addEventListener("visibilitychange", vis);

  return {
    start() { if (!gl) initGL(); },
    set, setColour, setLight,
    get light() { return state.tLight; },
    destroy() {
      state.alive = false; cancelAnimationFrame(state.raf); ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", vis);
      canvas.removeEventListener("pointerdown", pd); canvas.removeEventListener("pointermove", pm); canvas.removeEventListener("pointerup", pu);
      canvas.removeEventListener("pointercancel", pu); canvas.removeEventListener("lostpointercapture", pu); canvas.removeEventListener("webglcontextlost", onLost);
      range && range.removeEventListener("input", onRange);
      if (gl) { try { gl.deleteProgram(prog); gl.deleteTexture(tex); gl.deleteBuffer(buf); gl.deleteVertexArray(vao); const l = gl.getExtension("WEBGL_lose_context"); l && l.loseContext(); } catch (_) {} }
      gl = null;
    }
  };
}

/* ───────────── starting only near the viewport, after scrolling has settled ───────────── */
function whenNear(el, cb) {
  let near = false, timer = 0, done = false;
  const go = () => { if (done || !near) return; clearTimeout(timer); timer = setTimeout(() => { if (!done && near) { done = true; off(); cb(); } }, 450); };
  const onScroll = () => { if (near) go(); };
  const io = new IntersectionObserver((es) => { for (const e of es) near = e.isIntersecting; go(); }, { rootMargin: "600px 0px" });
  io.observe(el); addEventListener("scroll", onScroll, { passive: true });
  const off = () => { io.disconnect(); removeEventListener("scroll", onScroll); clearTimeout(timer); };
  return () => { done = true; off(); };
}

/* ───────────── the spectrum ribbon ───────────── */
function createRibbon(wrap, stops, onTravel, onSelect, lang) {
  const cv = wrap.querySelector("canvas.gm-rib"), track = wrap.querySelector(".gm-track"), hand = wrap.querySelector(".gm-hand"), read = wrap.querySelector(".gm-read");
  const sorted = stops.slice().sort((a, b) => a.h - b.h);
  const cols = sorted.map((s) => hex(s.c));
  function colourAt(x) {
    // linear interpolation between the stones' own colours, wrapping round from pink back to red
    const n = sorted.length; if (!n) return [0, 0, 0];
    let i = sorted.findIndex((s) => s.h > x);
    let a, b, ta, tb;
    if (i === -1) { a = n - 1; b = 0; ta = sorted[a].h; tb = sorted[0].h + 1; }
    else if (i === 0) { a = n - 1; b = 0; ta = sorted[a].h - 1; tb = sorted[0].h; }
    else { a = i - 1; b = i; ta = sorted[a].h; tb = sorted[b].h; }
    const t = Math.max(0, Math.min(1, (x - ta) / (tb - ta || 1)));
    const s = t * t * (3 - 2 * t);
    return mixA(cols[a], cols[b], s);
  }
  function paint() {
    const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), w = Math.max(2, Math.round(r.width * d)), h = Math.max(2, Math.round(r.height * d));
    cv.width = w; cv.height = h; const c = cv.getContext("2d");
    for (let x = 0; x < w; x++) {
      const col = colourAt(x / (w - 1));
      for (let k = 0; k < 4; k++) {
        // a lit silk ribbon: a little brighter along its middle, darker at its edges
        const y0 = Math.round((k / 4) * h), y1 = Math.round(((k + 1) / 4) * h), m = [0.78, 1, 0.94, 0.7][k];
        c.fillStyle = rgbCss(col.map((v) => v * m)); c.fillRect(x, y0, 1, y1 - y0);
      }
    }
  }
  // ticks for every stone variety
  track.innerHTML = sorted.map((s) => `<i style="left:${(s.h * 100).toFixed(2)}%"></i>`).join("");
  let pos = 0, sel = null, hovering = false, dragging = false, anim = 0;
  const nearest = (x) => { let best = sorted[0], bd = 9; for (const s of sorted) { const d = Math.min(Math.abs(s.h - x), 1 - Math.abs(s.h - x)); if (d < bd) { bd = d; best = s; } } return best; };
  function show(x, s) {
    hand.style.transform = `translateX(${x * cv.clientWidth}px)`;
    hand.style.setProperty("--c", rgbCss(colourAt(x)));
    hand.classList.toggle("gm-l", x < 0.12); hand.classList.toggle("gm-r", x > 0.88);
    if (read) read.textContent = s.label;
    wrap.setAttribute("aria-valuenow", String(Math.round(x * 360)));
    wrap.setAttribute("aria-valuetext", s.label);
  }
  function travel(x) { pos = (x + 1) % 1; const s = nearest(pos); show(pos, s); onTravel(s, rgbHex(colourAt(pos))); }
  function snap(s, quiet) {
    sel = s; cancelAnimationFrame(anim);
    const from = pos, to = s.h, t0 = performance.now(), dur = RM || quiet ? 0 : 480;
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
    const i = sorted.indexOf(sel || nearest(pos)); let j = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") j = (i + (document.documentElement.dir === "rtl" && e.key === "ArrowRight" ? -1 : 1) + sorted.length) % sorted.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") j = (i + (document.documentElement.dir === "rtl" && e.key === "ArrowLeft" ? 1 : -1) + sorted.length) % sorted.length;
    else if (e.key === "Home") j = 0; else if (e.key === "End") j = sorted.length - 1;
    if (j < 0) return; e.preventDefault(); snap(sorted[j]);
  };
  wrap.addEventListener("pointerdown", pd); wrap.addEventListener("pointermove", pm); wrap.addEventListener("pointerup", pu);
  wrap.addEventListener("pointercancel", pu); wrap.addEventListener("pointerleave", pl); wrap.addEventListener("keydown", kd);
  // stone names above the ribbon: each on the lowest row where it does not touch its neighbour
  const labels = wrap.querySelector(".gm-labels");
  function layoutLabels() {
    if (!labels || getComputedStyle(labels).display === "none") { wrap.style.paddingTop = ""; return; }
    const W = labels.clientWidth, ends = [-1e9, -1e9, -1e9]; let used = 0;
    const items = [...labels.children].map((el) => ({ el, x: (parseFloat(el.style.getPropertyValue("--x")) / 100) * W, w: el.offsetWidth })).sort((a, b) => a.x - b.x);
    for (const it of items) {
      const left = it.x - it.w / 2; let r = ends.findIndex((e) => e + 12 < left); if (r < 0) r = ends.indexOf(Math.min(...ends));
      it.el.style.bottom = 6 + r * 15 + "px"; ends[r] = it.x + it.w / 2; used = Math.max(used, r);
    }
    labels.style.height = 26 + used * 15 + "px"; wrap.style.paddingTop = 32 + used * 15 + "px";
  }
  document.fonts && document.fonts.ready.then(() => { if (wrap.isConnected) layoutLabels(); });
  const ro = new ResizeObserver(() => { layoutLabels(); paint(); show(pos, sel || nearest(pos)); }); ro.observe(cv);
  return {
    select(s, quiet) { snap(s, quiet); },
    find: (slug, vk) => sorted.find((s) => s.slug === slug && (!vk || s.vk === vk)) || sorted.find((s) => s.slug === slug),
    destroy() { cancelAnimationFrame(anim); ro.disconnect(); wrap.removeEventListener("pointerdown", pd); wrap.removeEventListener("pointermove", pm); wrap.removeEventListener("pointerup", pu); wrap.removeEventListener("pointercancel", pu); wrap.removeEventListener("pointerleave", pl); wrap.removeEventListener("keydown", kd); }
  };
}
const rgbHex = (c) => "#" + c.map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, "0")).join("");

/* ───────────── mounting ───────────── */
export function mount(main, ctx) {
  const dataEl = main.querySelector("#gm-data"); if (!dataEl) return () => {};
  let D; try { D = JSON.parse(dataEl.textContent); } catch (e) { return () => {}; }
  const L = ctx.lang === "he" ? "he" : "en", offs = [];
  const bySlug = Object.fromEntries(D.stones.map((s) => [s.s, s]));
  const stage = main.querySelector(".gm-stage"); if (!stage) return () => {};
  const host = stage.querySelector(".gm-view");
  const viewer = createViewer(host, {});
  offs.push(() => viewer.destroy());

  // the information beside the stone (library page): crossfaded as the selection changes
  const info = stage.querySelector(".gm-info");
  let infoT = 0;
  function writeInfo(stone, v) {
    if (!info) return;
    const fill = () => {
      const q = (k) => info.querySelector(`[data-f="${k}"]`);
      const set = (k, t) => { const n = q(k); if (n) n.textContent = t; };
      set("name", stone.n[L]); set("min", stone.min[L]); set("var", v.n[L]);
      set("ri", stone.ri); set("mohs", stone.mohs); set("disp", stone.dispS);
      const a = q("link"); if (a) { a.setAttribute("href", stone.s + "/"); const t = a.querySelector("span"); if (t) t.textContent = D.ui.read + " " + (L === "he" ? stone.n.he : stone.n.en.toLowerCase()); }
      const note = q("note"); if (note) note.textContent = (stone.note && stone.note[L]) || "";
      info.classList.remove("gm-fade");
    };
    clearTimeout(infoT);
    if (RM || !info.dataset.on) { info.dataset.on = "1"; fill(); return; }
    info.classList.add("gm-fade"); infoT = setTimeout(fill, 170);
  }

  // light: daylight or incandescent
  const lightBtns = [...stage.querySelectorAll("[data-light]")];
  const onLight = (e) => { const b = e.currentTarget, l = b.dataset.light === "inc" ? 1 : 0; lightBtns.forEach((x) => x.setAttribute("aria-pressed", String(x === b))); viewer.setLight(l); };
  lightBtns.forEach((b) => b.addEventListener("click", onLight)); offs.push(() => lightBtns.forEach((b) => b.removeEventListener("click", onLight)));

  let current = null;
  function choose(stone, v, quiet) {
    current = { stone, v };
    viewer.set(stone, v, quiet);
    writeInfo(stone, v);
    const vb = [...stage.querySelectorAll("[data-var]")];
    vb.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.var === v.k && (!b.dataset.stone || b.dataset.stone === stone.s))));
    const lightBox = stage.querySelector(".gm-light"); if (lightBox) lightBox.classList.toggle("gm-alex", !!v.alex);
  }

  // the library: the ribbon and the stones beyond it
  const ribEl = stage.querySelector(".gm-spec");
  let rib = null;
  if (ribEl) {
    const stops = [];
    for (const s of D.stones) for (const v of s.v) if (v.h != null) {
      stops.push({ slug: s.s, vk: v.k, h: v.h, c: v.c, label: s.n[L] + (s.v.length > 1 ? " · " + v.n[L] : ""), stone: s, v });
      if (v.alex && v.h2 != null) stops.push({ slug: s.s, vk: v.k, h: v.h2, c: v.alex, label: s.n[L] + " · " + (L === "he" ? "באור נורת להט" : "in incandescent light"), stone: s, v, inc: true });
    }
    let lastSlug = null;
    rib = createRibbon(ribEl, stops,
      (s, colHex) => { if (s.slug !== lastSlug || !current || current.v !== s.v) { lastSlug = s.slug; choose(s.stone, s.v); } viewer.setColour(colHex, s.stone, s.v); },
      (s) => { lastSlug = s.slug; if (s.inc) { lightBtns.forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.light === "inc"))); viewer.setLight(1); } choose(s.stone, s.v); },
      L);
    offs.push(() => rib.destroy());
    const beyond = [...stage.querySelectorAll("[data-pick]")];
    const onPick = (e) => { const b = e.currentTarget, s = bySlug[b.dataset.pick]; if (!s) return; const v = s.v.find((x) => x.k === b.dataset.v) || s.v[0]; const st = rib.find(s.s, v.k); if (st && v.h != null) rib.select(st); else choose(s, v); beyond.forEach((x) => x.setAttribute("aria-pressed", String(x === b))); };
    beyond.forEach((b) => b.addEventListener("click", onPick)); offs.push(() => beyond.forEach((b) => b.removeEventListener("click", onPick)));
    const first = bySlug[stage.dataset.stone] || D.stones[0];
    const st = rib.find(first.s); rib.select(st, true);
  } else {
    const s = bySlug[stage.dataset.stone] || D.stones[0];
    choose(s, s.v[0], true);
    const vb = [...stage.querySelectorAll("[data-var]")];
    const onVar = (e) => { const v = s.v.find((x) => x.k === e.currentTarget.dataset.var); if (v) choose(s, v); };
    vb.forEach((b) => b.addEventListener("click", onVar)); offs.push(() => vb.forEach((b) => b.removeEventListener("click", onVar)));
  }

  // WebGL only once the stage is near and the reader has paused
  if (!window.WebGL2RenderingContext) host.classList.add("gm-nogl");
  else offs.push(whenNear(host, () => viewer.start()));

  return () => { clearTimeout(infoT); for (const f of offs.splice(0)) { try { f(); } catch (e) { console.error(e); } } };
}
