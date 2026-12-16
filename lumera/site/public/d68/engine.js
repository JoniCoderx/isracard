/* test31's copy of d21/engine.js (14 Dec 2026): on phones the piece is drawn at the screen's own sharpness (up to 2.5x,
   never under 1.75x) with the stones' fire on; the device still steps the fire and bounces down if it is slow. */
/* SILAVU bracelet engine: real-time diamonds (each stone ray-traced against its own facets, with dispersion),
   white/yellow/rose gold and platinum in a black studio, a tennis bracelet laid out to the wrist in real millimetres. */
import * as THREE from "three";
import { ConvexGeometry } from "three/addons/geometries/ConvexGeometry.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export const CUTS = ["round", "oval", "cushion", "princess", "emerald", "marquise", "pear", "baguette"];
export const CUT_NAMES = {
  round: ["Round brilliant", "בריליאנט עגול"], oval: ["Oval", "אובל"], cushion: ["Cushion", "קושן"], princess: ["Princess", "פרינסס"],
  emerald: ["Emerald", "אמרלד"], marquise: ["Marquise", "מרקיזה"], pear: ["Pear", "טיפה"], baguette: ["Baguette", "באגט"]
};
export const METALS = {
  white: { c: 0xe6e7ea, en: "White gold", he: "זהב לבן", rough: 0.11 },
  yellow: { c: 0xf2c46f, en: "Yellow gold", he: "זהב צהוב", rough: 0.12 },
  rose: { c: 0xf0ae95, en: "Rose gold", he: "זהב אדום", rough: 0.12 },
  platinum: { c: 0xd6d7da, en: "Platinum", he: "פלטינה", rough: 0.14 }
};
/* each cut: its outline (x along the line, z across, unit width across = 1), whether the long axis runs along the line,
   the width a stone of one carat has across (mm), and its family */
const TAU = Math.PI * 2;
function sampleRound(rx, rz, n, phase = 0) { const p = []; for (let i = 0; i < n; i++) { const a = phase + (i / n) * TAU; p.push([Math.cos(a) * rx, Math.sin(a) * rz]); } return p; }
const OUT = {
  round: (n, ph) => sampleRound(0.5, 0.5, n, ph),
  oval: (n, ph) => sampleRound(0.5, 0.7, n, ph),
  cushion: (n, ph) => { const p = []; for (let i = 0; i < n; i++) { const a = ph + (i / n) * TAU, c = Math.cos(a), s = Math.sin(a), e = 0.5; p.push([Math.sign(c) * Math.pow(Math.abs(c), e) * 0.5, Math.sign(s) * Math.pow(Math.abs(s), e) * 0.52]); } return p; },
  marquise: (n, ph) => { const p = []; for (let i = 0; i < n; i++) { const a = ph + (i / n) * TAU, c = Math.cos(a), s = Math.sin(a); p.push([c * 0.95, s * 0.5 * Math.pow(1 - Math.abs(c), 0.62)]); } return p; },
  pear: (n, ph) => { const p = []; for (let i = 0; i < n; i++) { const a = ph + (i / n) * TAU, u = Math.cos(a), s = Math.sin(a); const h = u < 0 ? Math.sqrt(Math.max(0, 1 - u * u)) : (1 - u) * (1 + 0.55 * u); p.push([s >= 0 ? h * 0.5 : -h * 0.5, u * 0.72]); } return p; },
  princess: () => [[-0.5, -0.5], [0, -0.5], [0.5, -0.5], [0.5, 0], [0.5, 0.5], [0, 0.5], [-0.5, 0.5], [-0.5, 0]],
  emerald: () => { const x = 0.5, z = 0.7, k = 0.13; return [[-x + k, -z], [x - k, -z], [x, -z + k], [x, z - k], [x - k, z], [-x + k, z], [-x, z - k], [-x, -z + k]]; },
  baguette: () => { const x = 0.5, z = 0.75, k = 0.02; return [[-x + k, -z], [x - k, -z], [x, -z + k], [x, z - k], [x - k, z], [-x + k, z], [-x, z - k], [-x, -z + k]]; }
};
export const CUT_INFO = {
  round: { family: "brilliant", along: 1, oneCt: 6.5 }, oval: { family: "brilliant", along: 1, oneCt: 7.7 }, cushion: { family: "brilliant", along: 1.0, oneCt: 5.9 },
  princess: { family: "princess", along: 1, oneCt: 5.5 }, emerald: { family: "step", along: 1, oneCt: 7.0 }, marquise: { family: "brilliant", along: 1.9, oneCt: 5.0 },
  pear: { family: "brilliant", along: 1, oneCt: 7.7 }, baguette: { family: "step", along: 1, oneCt: 10.5 }
};
/* the outline the setting follows (girdle), and the stone's length along the line, both for unit width across */
export function outline(cut, n = 48) { return OUT[cut](n, 0); }
function alongLen(cut) { const o = outline(cut, 64); let a = 1e9, b = -1e9; for (const [x] of o) { a = Math.min(a, x); b = Math.max(b, x); } return b - a; }
function acrossLen(cut) { const o = outline(cut, 64); let a = 1e9, b = -1e9; for (const [, z] of o) { a = Math.min(a, z); b = Math.max(b, z); } return b - a; }

/* ───────── the stones' geometry: a convex hull of the cut's own facet corners ───────── */
function stonePoints(cut) {
  const f = CUT_INFO[cut].family, P = [], ring = (pts, s, y) => { for (const [x, z] of pts) P.push(new THREE.Vector3(x * s, y, z * s)); };
  const scale = 1 / acrossLen(cut);   /* unit width across */
  if (f === "brilliant") {
    const G = OUT[cut](16, 0);
    ring(G, 1, 0.014); ring(G, 1, -0.014);
    ring(OUT[cut](8, TAU / 16), 0.8, 0.085);          /* bezel corners */
    ring(OUT[cut](8, 0), 0.55, 0.162);                /* table */
    ring(OUT[cut](16, TAU / 32), 0.93, 0.045);        /* upper girdle */
    ring(OUT[cut](8, TAU / 16), 0.55, -0.24);         /* pavilion mains */
    ring(OUT[cut](16, TAU / 32), 0.86, -0.08);        /* lower girdle */
    if (cut === "marquise" || cut === "oval" || cut === "pear") { const c = OUT[cut](64, 0); let ax = 0, az = 0; for (const [x, z] of c) { if (Math.abs(x) > ax) ax = Math.abs(x); if (Math.abs(z) > az) az = Math.abs(z); }
      const kx = ax > az ? 0.14 : 0, kz = az > ax ? 0.14 : 0; P.push(new THREE.Vector3(kx, -0.43, kz), new THREE.Vector3(-kx, -0.43, -kz)); }
    else P.push(new THREE.Vector3(0, -0.43, 0));
  } else if (f === "princess") {
    const G = OUT.princess();
    ring(G, 1, 0.012); ring(G, 1, -0.012); ring(G, 0.86, 0.06); ring(G, 0.7, 0.11);
    ring([[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]], 0.62, -0.28); ring([[0, -0.5], [0.5, 0], [0, 0.5], [-0.5, 0]], 0.45, -0.3);
    P.push(new THREE.Vector3(0, -0.52, 0));
  } else {
    const G = OUT[cut]();
    ring(G, 1, 0.012); ring(G, 1, -0.012);
    ring(G, 0.92, 0.045); ring(G, 0.83, 0.09); ring(G, 0.74, 0.13);   /* three crown steps, then the table */
    ring(G, 0.86, -0.1); ring(G, 0.66, -0.22); ring(G, 0.44, -0.32);  /* three pavilion steps */
    const kz = cut === "emerald" ? 0.22 : 0.4; P.push(new THREE.Vector3(0, -0.4, kz), new THREE.Vector3(0, -0.4, -kz));
  }
  for (const v of P) v.multiplyScalar(scale);
  return P;
}
const stoneCache = {};
export function stoneData(cut) {
  if (stoneCache[cut]) return stoneCache[cut];
  const geo = new ConvexGeometry(stonePoints(cut));
  /* the facets as planes (normal, distance): triangles that face almost the same way are one facet; the plane keeps
     every corner of the stone inside it, so the light always finds a way out */
  const pos = geo.attributes.position, tris = [], a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i < pos.count; i += 3) {
    a.fromBufferAttribute(pos, i); b.fromBufferAttribute(pos, i + 1); c.fromBufferAttribute(pos, i + 2);
    const n = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a)); const area = n.length(); if (area < 1e-9) continue; tris.push({ n: n.divideScalar(area), w: area });
  }
  const verts = []; for (let i = 0; i < pos.count; i++) verts.push(new THREE.Vector3().fromBufferAttribute(pos, i));
  let planes = [], thr = 0.9998;
  for (let pass = 0; pass < 40; pass++) {
    const cl = [];
    for (const t of tris) { const k = cl.find((q) => q.n.clone().normalize().dot(t.n) > thr); if (k) k.n.addScaledVector(t.n, t.w); else cl.push({ n: t.n.clone().multiplyScalar(t.w) }); }
    planes = cl.map((q) => { const n = q.n.normalize(); let d = -1e9; for (const v of verts) d = Math.max(d, n.dot(v)); return { n, d }; });
    if (planes.length <= 60) break; thr -= 0.0012;
  }
  if (planes.length > 64) console.warn("facets", cut, planes.length);
  const arr = new Float32Array(64 * 4);
  planes.slice(0, 64).forEach((p, i) => arr.set([p.n.x, p.n.y, p.n.z, p.d], i * 4));
  const edges = new THREE.EdgesGeometry(geo, 6);
  return (stoneCache[cut] = { geo, planes: arr, count: Math.min(64, planes.length), edges });
}

/* ───────── the diamond material: refract in, bounce inside against the facets, out into the studio ───────── */
/* the stones' quality, shared by every cut and stepped down on a slow device */
const QU = { disp: { value: 1 }, bounces: { value: 4 }, envRot: { value: new THREE.Matrix3() } };
function diamondMaterial(env, data, quality) {
  /* test55: without the fire (phones), the three per-colour traces are not even compiled: the shader the phone has to
     translate is a quarter of the size, which is most of the second it used to freeze for on first sight */
  return new THREE.ShaderMaterial({ defines: quality > 0 ? {} : { NODISP: 1 },
    uniforms: { uEnv: { value: env }, uPlanes: { value: data.planes }, uN: { value: data.count }, uBright: { value: 1.72 }, uTint: { value: new THREE.Color(1, 1, 1) }, uDisp: QU.disp, uB: QU.bounces, uEnvRot: QU.envRot },
    vertexShader: /* glsl */`
      varying vec3 vPos; varying vec3 vEye; varying mat3 vRot;
      void main(){
        mat4 M = modelMatrix;
        #ifdef USE_INSTANCING
          M = modelMatrix * instanceMatrix;
        #endif
        vPos = position;
        vEye = (inverse(M) * vec4(cameraPosition, 1.0)).xyz;
        vRot = mat3(M);
        gl_Position = projectionMatrix * viewMatrix * M * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */`
      uniform samplerCube uEnv; uniform vec4 uPlanes[64]; uniform int uN; uniform float uBright; uniform vec3 uTint; uniform float uDisp; uniform int uB; uniform mat3 uEnvRot;
      varying vec3 vPos; varying vec3 vEye; varying mat3 vRot;
      vec3 envAt(vec3 d){ return texture(uEnv, uEnvRot * normalize(vRot * d)).rgb; }
      float fres(float c, float f0){ c = clamp(c, 0.0, 1.0); return f0 + (1.0 - f0) * pow(1.0 - c, 5.0); }
      #ifndef NODISP
      float traceCh(vec3 p, vec3 d, float ior, int ch){
        float col = 0.0, thr = 1.0;
        for (int b = 0; b < 5; b++){ if (b >= uB) break;
          float tm = 1e9; vec3 nm = vec3(0.0, 1.0, 0.0);
          for (int i = 0; i < 64; i++){ if (i >= uN) break; vec3 n = uPlanes[i].xyz; float dn = dot(d, n);
            if (dn > 1e-5){ float t = (uPlanes[i].w - dot(p, n)) / dn; if (t < tm){ tm = t; nm = n; } } }
          p += d * tm;
          float c = dot(d, nm);
          vec3 r = refract(d, -nm, ior);
          if (dot(r, r) < 1e-6){ d = reflect(d, nm); continue; }
          float F = fres(c, 0.172);
          col += thr * (1.0 - F) * envAt(r)[ch];
          thr *= F; d = reflect(d, nm);
          if (thr < 0.02) break;
        }
        return col + thr * envAt(d)[ch] * 0.9;
      }
      #endif
      vec3 traceAll(vec3 p, vec3 d, float ior){
        vec3 col = vec3(0.0); float thr = 1.0;
        for (int b = 0; b < 5; b++){ if (b >= uB) break;
          float tm = 1e9; vec3 nm = vec3(0.0, 1.0, 0.0);
          for (int i = 0; i < 64; i++){ if (i >= uN) break; vec3 n = uPlanes[i].xyz; float dn = dot(d, n);
            if (dn > 1e-5){ float t = (uPlanes[i].w - dot(p, n)) / dn; if (t < tm){ tm = t; nm = n; } } }
          p += d * tm; float c = dot(d, nm); vec3 r = refract(d, -nm, ior);
          if (dot(r, r) < 1e-6){ d = reflect(d, nm); continue; }
          float F = fres(c, 0.172);
          #ifdef NODISP
          /* test68 (phones): the fire, cheaply and steadily: one path through the stone, and only where the light leaves
             it are red and blue bent a little apart, as a diamond's dispersion does. Two more looks at the studio per
             exit, no extra traces, so nothing can drift into flares. */
          vec3 ex = envAt(r);
          if (uDisp > 0.5) { vec3 rr = refract(d, -nm, ior * 0.9935), rb = refract(d, -nm, ior * 1.0085);
            if (dot(rr, rr) > 1e-6) ex.r = envAt(rr).r; if (dot(rb, rb) > 1e-6) ex.b = envAt(rb).b; }
          col += thr * (1.0 - F) * ex;
          #else
          col += thr * (1.0 - F) * envAt(r);
          #endif
          thr *= F; d = reflect(d, nm); if (thr < 0.02) break;
        }
        return col + thr * envAt(d) * 0.9;
      }
      void main(){
        vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
        vec3 rd = normalize(vPos - vEye);
        if (dot(n, rd) > 0.0) n = -n;
        float Fr = fres(dot(-rd, n), 0.172);
        vec3 refl = envAt(reflect(rd, n));
        vec3 p = vPos - n * 1e-4;
        vec3 tr;
        #ifndef NODISP
        if (uDisp > 0.5) {
          tr.r = traceCh(p, refract(rd, n, 1.0 / 2.413), 2.413, 0);
          tr.g = traceCh(p, refract(rd, n, 1.0 / 2.424), 2.424, 1);
          tr.b = traceCh(p, refract(rd, n, 1.0 / 2.437), 2.437, 2);
        } else
        #endif
        { tr = traceAll(p, refract(rd, n, 1.0 / 2.42), 2.42); }
        vec3 col = (Fr * refl + (1.0 - Fr) * tr) * uBright * uTint;
        /* test55: a real stone reads as crisp light and dark facets (extinction), not an even glow: the mid-tones are
           pressed down a little, the brightest flashes left as they are */
        float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
        col *= mix(0.62, 1.0, smoothstep(0.08, 0.9, lum));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
}

/* ───────── the studio the stones see: black, with softboxes and small hard lights for fire ───────── */
function studioScene(light) {
  const s = new THREE.Scene(); s.background = light ? new THREE.Color(0.1, 0.1, 0.104) : new THREE.Color(0x000000);
  const box = (w, h, x, y, z, I, col = [1, 1, 1]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col[0] * I, col[1] * I, col[2] * I), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); return m; };
  box(9, 9, 0, 9, 0, 2.6);                                 /* the big overhead softbox */
  box(2.2, 10, -9, 2.5, 2, 3.2, [1, 0.97, 0.92]);          /* strips left and right */
  box(2.2, 10, 9, 2.5, -2, 3.2, [0.94, 0.97, 1]);
  box(10, 1.2, 0, 1.5, -9, 2.2);                           /* a long back strip */
  box(6, 2, 0, -2.5, 9, 0.9, [1, 0.95, 0.88]);             /* a low warm bounce in front */
  /* a scatter of small hard lights, the sparkle */
  let seed = 3; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 96; i++) { /* test48: twice the hard lights, more fire */ const u = rnd() * TAU, v = Math.acos(rnd() * 1.6 - 0.6), r = 8; const sz = 0.18 + rnd() * 0.35;
    box(sz, sz, Math.sin(v) * Math.cos(u) * r, Math.cos(v) * r, Math.sin(v) * Math.sin(u) * r, 5.5 + rnd() * 8); }
  /* a dim floor so the pavilions are not pure black */
  const fl = new THREE.Mesh(new THREE.CircleGeometry(14, 48), new THREE.MeshBasicMaterial({ color: light ? new THREE.Color(0.05, 0.05, 0.05) : new THREE.Color(0.035, 0.034, 0.033) })); fl.rotation.x = -Math.PI / 2; fl.position.y = -4; s.add(fl);
  return s;
}

/* ───────── settings: a basket that follows the stone's girdle, and four claws ───────── */
function settingGeometry(cut) {
  const parts = [], o = outline(cut, 64), sc = 1 / acrossLen(cut);
  const loop = (s, y, r) => { const pts = o.map(([x, z]) => new THREE.Vector3(x * sc * s, y, z * sc * s)); const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 64, r, 6, true); parts.push(g); };
  loop(1.0, -0.07, 0.052); loop(0.86, -0.2, 0.05); loop(0.66, -0.33, 0.046);
  /* the claws: at the four corners of square and step cuts, at 45° on rounded ones, at the tips of a marquise or pear */
  const fam = CUT_INFO[cut].family, claws = [];
  if (fam !== "brilliant") { const G = OUT[cut](); const corners = [G[0], G[2], G[4], G[6]].map(([x, z]) => [x * 0.97, z * 0.97]); claws.push(...corners); }
  else if (cut === "marquise") claws.push([0.93, 0], [-0.93, 0], [0, 0.48], [0, -0.48]);
  else if (cut === "pear") claws.push([0, 0.7], [0.45, -0.25], [-0.45, -0.25], [0, -0.7]);
  else for (let k = 0; k < 4; k++) { const a = TAU / 8 + (k * TAU) / 4; const q = OUT[cut](1, a)[0]; claws.push(q); }
  for (const [x, z] of claws) {
    const tx = x * sc, tz = z * sc, b = new THREE.Vector3(tx * 0.62, -0.35, tz * 0.62), t = new THREE.Vector3(tx * 1.02, 0.11, tz * 1.02);
    const c = new THREE.CylinderGeometry(0.058, 0.07, b.distanceTo(t), 10); c.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), t.clone().sub(b).normalize())); c.translate((b.x + t.x) / 2, (b.y + t.y) / 2, (b.z + t.z) / 2); parts.push(c);
    const tip = new THREE.SphereGeometry(0.072, 12, 10); tip.scale(1, 0.75, 1); tip.translate(tx * 0.96, 0.115, tz * 0.96); parts.push(tip);
  }
  /* the hinge lugs underneath, along the line */
  const al = alongLen(cut) * sc;
  for (const s of [-1, 1]) { const g = new THREE.BoxGeometry(0.22, 0.16, 0.5); g.translate(s * (al * 0.5 - 0.02), -0.3, 0); parts.push(g); }
  return mergeGeometries(parts.map((g) => { const n = g.index ? g.toNonIndexed() : g; n.deleteAttribute("uv"); return n; }));
}
const setCache = {};
const settingGeo = (cut) => setCache[cut] || (setCache[cut] = settingGeometry(cut));

/* ───────── layout: a tennis bracelet on the wrist, in centimetres ───────── */
const RATIO = 0.82;
export function caratSolve(cut, totalCt, wrist) {
  /* every stone the same: find the size whose count round the wrist carries the total weight */
  const L = (wrist + 1.5) * 10, info = CUT_INFO[cut], al = alongLen(cut) / acrossLen(cut);
  let ct = 0.1, W = 3, N = 50;
  for (let i = 0; i < 40; i++) { W = info.oneCt * Math.cbrt(ct); N = Math.max(12, Math.floor(L / (W * al + 0.45))); ct = totalCt / N; }
  return { W, N, ct, L };
}
export function layout(slots, wrist) {
  /* slots: [{cut, W (mm across)}] repeating; returns each stone placed on the ellipse */
  const Lmm = (wrist + 1.5) * 10, P1 = Math.PI * (3 * (1 + RATIO) - Math.sqrt((3 + RATIO) * (1 + 3 * RATIO))), A = Lmm / 10 / P1, B = A * RATIO;
  const pitch = (s) => (s.W * alongLen(s.cut) / acrossLen(s.cut) + 0.28) / 10;
  const list = []; let used = 0, k = 0;
  while (true) { const s = typeof slots === "function" ? slots(k, used / (Lmm / 10)) : slots[k % slots.length]; const p = pitch(s); if (used + p > Lmm / 10 + p * 0.5) break; list.push({ ...s, p }); used += p; k++; if (k > 400) break; }
  const fit = Lmm / 10 / used;
  /* arc-length table of the ellipse, starting at the back (the clasp) */
  const S = 3000, at = (t) => new THREE.Vector3(A * Math.cos(t), 0, B * Math.sin(t)), cum = [0]; let Lp = 0;
  for (let i = 1; i <= S; i++) { Lp += at(Math.PI + (i / S) * TAU).distanceTo(at(Math.PI + ((i - 1) / S) * TAU)); cum.push(Lp); }
  const thAt = (len) => { let lo = 0, hi = S; while (lo < hi) { const m = (lo + hi) >> 1; if (cum[m] < len) lo = m + 1; else hi = m; } return Math.PI + (lo / S) * TAU; };
  let acc = 0;
  for (const s of list) { const c = acc + (s.p * fit) / 2; acc += s.p * fit; s.th = thAt((c / (Lmm / 10)) * Lp); s.f = frameAt(A, B, s.th); }
  return { A, B, list, Lmm };
}
function frameAt(A, B, th) {
  const T = new THREE.Vector3(-A * Math.sin(th), 0, B * Math.cos(th)).normalize(), U = new THREE.Vector3(B * Math.cos(th), 0, A * Math.sin(th)).normalize();
  const Z = new THREE.Vector3().crossVectors(T, U), p = new THREE.Vector3(A * Math.cos(th), 0, B * Math.sin(th));
  return { T, U, Z, p, th };
}

/* ───────── the studio itself ───────── */
export function createStudio(canvas, opt = {}) {
  const phone = matchMedia("(max-width: 700px)").matches;
  const qp = new URLSearchParams(location.search).get("q"); const quality = qp !== null ? +qp : (opt.quality ?? (phone ? 0 : 1)); /* the fire stays off on phones: iPhone draws it as green flares */
  QU.disp.value = 1; /* test68: phones get the light fire too */ QU.bounces.value = quality > 0 ? 4 : 3;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance", preserveDrawingBuffer: false });
  const DPR = Math.min(devicePixelRatio || 1, 2), MIN = phone ? Math.min(DPR, 1.5) : Math.min(DPR, 1.25); /* test55: phones start at 2x (2.5x cost 56% more pixels for detail a phone cannot show) */ /* test48: sharper on desktop, never below 1.25 */
  renderer.setPixelRatio(DPR); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08; renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  /* the studio's back wall (opt.backdrop): a soft light from above, warm, falling to dark at the sides, grain against banding */
  const LIGHT = opt.backdrop === "light" || (typeof window !== "undefined" && window.__d21Light);
  if (LIGHT) opt.backdrop = "light";
  const backTex = LIGHT ? (() => { const W = 1024, H = 640, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
    let g = x.createRadialGradient(W * 0.5, H * 0.3, 0, W * 0.5, H * 0.3, W * 0.75); g.addColorStop(0, "#ffffff"); g.addColorStop(1, "#ffffff"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    const im = x.getImageData(0, 0, W, H), d = im.data; for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - 0.5) * 3; d[i] += n; d[i + 1] += n; d[i + 2] += n; } x.putImageData(im, 0, 0);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })() : opt.backdrop ? (() => { const W = 1024, H = 640, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
    x.fillStyle = "#000"; x.fillRect(0, 0, W, H); const t0 = new THREE.CanvasTexture(c); t0.colorSpace = THREE.SRGBColorSpace; if (true) return t0;
    let g = x.createRadialGradient(W * 0.5, -H * 0.15, 0, W * 0.5, -H * 0.15, H * 1.25); g.addColorStop(0, "rgba(92,82,70,.62)"); g.addColorStop(0.45, "rgba(46,41,36,.42)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    g = x.createRadialGradient(W * 0.5, H * 0.78, 0, W * 0.5, H * 0.78, W * 0.42); g.addColorStop(0, "rgba(60,54,48,.55)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.save(); x.scale(1, 0.42); x.translate(0, H * 0.78 / 0.42 - H * 0.78); x.fillStyle = g; x.fillRect(0, 0, W, H / 0.42); x.restore();
    g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, "rgba(0,0,0,.7)"); g.addColorStop(0.22, "rgba(0,0,0,0)"); g.addColorStop(0.78, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.7)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    const im = x.getImageData(0, 0, W, H), d = im.data; for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - 0.5) * 3; d[i] += n; d[i + 1] += n; d[i + 2] += n; } x.putImageData(im, 0, 0);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })() : null;
  const homeBg = () => (LIGHT ? new THREE.Color(8, 8, 8) : backTex) || new THREE.Color(opt.bg ?? 0x060606);
  scene.background = homeBg();
  const studio = studioScene(LIGHT);
  const cubeRT = new THREE.WebGLCubeRenderTarget(512, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const cubeCam = new THREE.CubeCamera(0.1, 50, cubeRT); cubeCam.update(renderer, studio);
  const pmrem = new THREE.PMREMGenerator(renderer); const envPM = pmrem.fromScene(studio, 0.02).texture;
  scene.environment = envPM;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.02, 200); camera.position.set(0, 6.5, 13);
  const controls = new OrbitControls(camera, canvas); controls.enabled = false; /* test57: no turning an unseen piece */ controls.enableDamping = true; controls.dampingFactor = 0.045; controls.zoomToCursor = true; controls.enablePan = false;
  controls.minDistance = 1.1; controls.maxDistance = 30; controls.autoRotate = true; controls.autoRotateSpeed = 0.5; controls.target.set(0, -0.2, 0);
  controls.maxPolarAngle = Math.PI * 0.62;

  /* the floor: a pool of dark under the piece, and its soft shadow */
  const shTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"); const g = x.createRadialGradient(128, 128, 60, 128, 128, 128);
    g.addColorStop(0, "rgba(0,0,0,.85)"); g.addColorStop(0.55, "rgba(0,0,0,.5)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); return t; })();
  const poolTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 512; const x = c.getContext("2d"); const g = x.createRadialGradient(256, 256, 0, 256, 256, 256);
    if (LIGHT) { g.addColorStop(0, "rgba(255,255,255,.35)"); g.addColorStop(0.5, "rgba(255,255,255,.12)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 512, 512); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; } /* test50: a polished dark floor, lit in a soft pool under the piece and falling to pure black long before the frame's edge */ g.addColorStop(0, "rgba(104,99,94,1)"); g.addColorStop(0.16, "rgba(70,67,63,.95)"); g.addColorStop(0.36, "rgba(30,29,27,.7)"); g.addColorStop(0.62, "rgba(8,8,8,.25)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, 512, 512); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  /* test51: a floor of polished black marble (Nero Marquina, drawn for the house), clear-coated so it holds the studio's
     lights, lit a little where the piece rests and falling to pure black long before the frame's edge */
  const fadeTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 512; const x = c.getContext("2d"); const g = x.createRadialGradient(256, 256, 0, 256, 256, 256);
    g.addColorStop(0, "#fff"); g.addColorStop(0.28, "#d8d8d8"); g.addColorStop(0.55, "#555"); g.addColorStop(0.8, "#111"); g.addColorStop(1, "#000"); x.fillStyle = g; x.fillRect(0, 0, 512, 512); return new THREE.CanvasTexture(c); })();
  const marbleTex = new THREE.TextureLoader().load(phone ? "p51/marble-1024.webp" : "p51/marble-2048.webp", () => { needRender = true; });
  marbleTex.colorSpace = THREE.SRGBColorSpace; marbleTex.wrapS = marbleTex.wrapT = THREE.RepeatWrapping; marbleTex.repeat.set(2.2, 2.2); marbleTex.anisotropy = 8;
  const floorMat = new THREE.MeshBasicMaterial({ color: 0x8e8e8e, map: marbleTex, alphaMap: fadeTex, transparent: true, depthWrite: false }); /* the studio's hard lights would bloom on a glossy floor: the marble is shown as lit, its pool below gives the sheen */
  const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 96), floorMat); floor.rotation.x = -Math.PI / 2; scene.add(floor); floor.scale.setScalar(0.42);
  const pool = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.MeshBasicMaterial({ map: poolTex, toneMapped: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.35 })); pool.rotation.x = -Math.PI / 2; pool.scale.setScalar(0.3); scene.add(pool);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false, opacity: 0.9 })); shadow.rotation.x = -Math.PI / 2; scene.add(shadow); if (LIGHT) { shadow.material.opacity = 0.1; }

  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: phone ? 0 : 4 })  /* test55: no multisampling on phones (on an iPhone it made every frame far slower) */);
  const rpass = new RenderPass(scene, camera); composer.addPass(rpass);
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.13, 0.24, 0.975); composer.addPass(bloom); if (LIGHT) bloom.enabled = false;
  composer.addPass(new OutputPass());

  const root = new THREE.Group(); scene.add(root);
  const metalMat = new THREE.MeshPhysicalMaterial({ color: METALS.white.c, metalness: 1, roughness: 0.11, envMapIntensity: 1.25, clearcoat: 0.3, clearcoatRoughness: 0.08 });
  const metalTarget = new THREE.Color(METALS.white.c);
  /* the clasp's broad flat faces read better a touch satin */
  const claspMat = new THREE.MeshPhysicalMaterial({ color: METALS.white.c, metalness: 1, roughness: 0.32, envMapIntensity: 1.6 });
  /* test57: the SILAVU knot engraved on the clasp, both faces (the outer one and, read the right way round, the inner one).
     Nothing is downloaded: the house's own knot path (#symb on the page) is drawn into a small height map at run time.
     The cut is recessed: its walls catch the light as fine bright and dark edges, its floor is matt (rougher) and a
     little deeper in tone, as a laser-cut mark in polished gold. */
  const engraveTex = (() => { try {
    const el = document.querySelector("#symb path"), d = el && el.getAttribute("d"); if (!d || !window.Path2D) return null;
    const W = 1024, H = 1024, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
    x.fillStyle = "#000"; x.fillRect(0, 0, W, H);
    const k = (H * 0.8) / 1000; x.filter = "blur(2.2px)"; x.setTransform(k, 0, 0, k, W / 2 - (875 * k) / 2, H / 2 - (1000 * k) / 2);
    x.fillStyle = "#fff"; x.fill(new Path2D(d)); x.setTransform(1, 0, 0, 1, 0, 0); x.filter = "none";
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.flipY = true; return t;
  } catch (e) { return null; } })();
  if (engraveTex) {
    claspMat.customProgramCacheKey = () => "silavu-engrave-1";
    claspMat.onBeforeCompile = (sh) => {
      sh.uniforms.uEng = { value: engraveTex };
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vEP; varying vec3 vEN; varying vec3 vET; varying vec3 vEB;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvEP = position; vEN = normal; vET = normalize(normalMatrix * vec3(1.0, 0.0, 0.0)); vEB = normalize(normalMatrix * vec3(0.0, 0.0, 1.0));");
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>
uniform sampler2D uEng; varying vec3 vEP; varying vec3 vEN; varying vec3 vET; varying vec3 vEB;
float engM = 0.0; vec2 engG = vec2(0.0); float engS = 1.0;`)
        .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
/* the top of the clasp, on the part the tongue leaves clear (x from -0.575 to 0.11): a square 0.62 across, centred */
if (vEN.y > 0.9 && vEP.y < 0.335 && vEP.x < 0.1) {
  vec2 euv = vec2(0.5 - (vEP.x + 0.235) / 0.62, vEP.z / 0.62 + 0.5); /* read from outside the bracelet: never mirrored */
  vec2 e = vec2(1.8 / 1024.0);
  engM = texture2D(uEng, euv).r;
  engG = vec2(texture2D(uEng, euv + vec2(e.x, 0.0)).r - texture2D(uEng, euv - vec2(e.x, 0.0)).r, texture2D(uEng, euv + vec2(0.0, e.y)).r - texture2D(uEng, euv - vec2(0.0, e.y)).r);
  roughnessFactor = mix(roughnessFactor, 0.58, engM);
  diffuseColor.rgb *= mix(1.0, 0.62, engM);
}`)
        .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
if (engM > 0.0 || dot(engG, engG) > 0.0) { normal = normalize(normal + (-engG.x * vET + engG.y * vEB) * 2.4); }`);
    };
  }
  const diaMats = {};
  const diaMat = (cut) => diaMats[cut] || (diaMats[cut] = diamondMaterial(cubeRT.texture, stoneData(cut), quality));

  let tryOn = null, occ = null, shade = null, placing = false, fitted = false, built = null, born = 0, explode = 0, explodeT = 0, blue = false;
  const M = new THREE.Matrix4(), S = new THREE.Matrix4(), V = new THREE.Vector3();
  const lineMat = new THREE.LineBasicMaterial({ color: 0x9fd0ff, transparent: true, opacity: 0.85 });
  const lineMat2 = new THREE.LineBasicMaterial({ color: 0x5d8fbf, transparent: true, opacity: 0.6 });

  function build(stones, wrist) {
    /* stones: list from layout(); groups per cut; settings per cut; links between; a box clasp at the back */
    if (built) { root.remove(built.group); built.group.traverse((o) => { if (o.isInstancedMesh) o.dispose(); }); }
    const group = new THREE.Group(), byCut = {};
    stones.list.forEach((s, i) => { (byCut[s.cut] = byCut[s.cut] || []).push(i); });
    const stoneMeshes = [], setMeshes = [], baseMats = [];
    for (const cut in byCut) {
      const idx = byCut[cut], d = stoneData(cut);
      const sm = new THREE.InstancedMesh(d.geo, diaMat(cut), idx.length), tm = new THREE.InstancedMesh(settingGeo(cut), metalMat, idx.length);
      sm.frustumCulled = tm.frustumCulled = false;
      group.add(sm, tm); stoneMeshes.push({ mesh: sm, idx }); setMeshes.push({ mesh: tm, idx });
    }
    /* the base matrix of every stone: its frame, scaled to its width (cm), the table outward */
    stones.list.forEach((s) => { const w = s.W / 10, f = s.f; s.w = w; s.base = new THREE.Matrix4().makeBasis(f.T, f.U, f.Z).multiply(new THREE.Matrix4().makeScale(w, w, w)); s.base.setPosition(f.p); });
    /* links */
    const linkGeo = new THREE.CapsuleGeometry(0.5, 1, 4, 10); linkGeo.rotateZ(Math.PI / 2);
    const links = new THREE.InstancedMesh(linkGeo, metalMat, stones.list.length); links.frustumCulled = false; group.add(links);
    const n = stones.list.length;
    stones.list.forEach((s, i) => { const t = stones.list[(i + 1) % n]; const a = s.f.p.clone().addScaledVector(s.f.U, -s.w * 0.33), b = t.f.p.clone().addScaledVector(t.f.U, -t.w * 0.33);
      const mid = a.clone().add(b).multiplyScalar(0.5), dir = b.clone().sub(a), len = Math.max(0.01, dir.length() * 0.9); dir.normalize();
      const U = s.f.U.clone().add(t.f.U).normalize(), Z = new THREE.Vector3().crossVectors(dir, U).normalize(), U2 = new THREE.Vector3().crossVectors(Z, dir);
      const th = Math.min(s.w, t.w) * 0.2; s.link = new THREE.Matrix4().makeBasis(dir, U2, Z).multiply(new THREE.Matrix4().makeScale(len, th, th * 2.2)); s.link.setPosition(mid); });
    /* the clasp: a box under the back, its tongue and the safety latch */
    const back = stones.list[0], cw = back.w;
    const claspG = mergeGeometries([new RoundedBoxGeometry(1.15, 0.62, 0.78, 3, 0.08), (() => { const g = new THREE.BoxGeometry(0.5, 0.06, 0.6); g.translate(0.36, 0.33, 0); return g; })(), (() => { const g = new THREE.TorusGeometry(0.16, 0.035, 6, 16, Math.PI); g.rotateY(Math.PI / 2); g.translate(0.6, -0.05, 0); return g; })()].map((g) => { const x = g.index ? g.toNonIndexed() : g; x.deleteAttribute("uv"); return x; }));
    const clasp = new THREE.Mesh(claspG, claspMat); clasp.matrixAutoUpdate = false; group.add(clasp);
    const cf = frameAt(stones.A, stones.B, Math.PI); const claspBase = new THREE.Matrix4().makeBasis(cf.T, cf.U, cf.Z).multiply(new THREE.Matrix4().makeScale(cw, cw, cw)); claspBase.setPosition(cf.p.clone().addScaledVector(cf.U, -cw * 0.08));
    root.add(group);
    shadow.scale.set(stones.A * 2.6, stones.B * 2.6, 1);
    const minY = -Math.max(...stones.list.map((s) => s.w)) * 0.62; floor.position.y = minY - 0.012; shadow.position.y = minY - 0.004; pool.position.y = minY - 0.008;
    built = { group, stones, stoneMeshes, setMeshes, links, clasp, claspBase, blueGroup: null };
    born = performance.now() / 1000;
    if (!fitted) { fitted = true; const p = fitPose(); camera.position.copy(p.pos); controls.target.copy(p.target); }
    if (blue) makeBlue();
    place(true); needRender = true; placing = true;
    return built;
  }
  function makeBlue() {
    if (!built) return; if (built.blueGroup) { built.group.remove(built.blueGroup); }
    const g = new THREE.Group(); built.blueGroup = g; built.group.add(g);
    built.stones.list.forEach((s) => { const e = new THREE.LineSegments(stoneData(s.cut).edges, lineMat); e.matrixAutoUpdate = false; s.blueStone = e;
      const se = new THREE.LineSegments(new THREE.EdgesGeometry(settingGeo(s.cut), 30), lineMat2); se.matrixAutoUpdate = false; s.blueSet = se; g.add(e, se); });
  }
  /* where everything sits this frame: the entrance wave, the exploded view */
  let show = 0, showT0 = 0; const SHOW = 4.8, UPV = new THREE.Vector3(0, 1, 0);
  const ord = (i, n) => { const a = i / n; return Math.min(a, 1 - a) * 2; };
  const smooth = (x) => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
  function place(force) {
    if (!built) return false;
    const t = show === 2 ? 0 : performance.now() / 1000 - (show ? showT0 : born), L = built.stones.list, n = L.length; let moving = show > 0;
    if (show === 1 && t > SHOW + 0.8) { show = 0; born = performance.now() / 1000 - 10; }
    const e = explode;
    for (const { mesh, idx } of built.stoneMeshes) {
      idx.forEach((i, k) => { const s = L[i];
        if (show) { const d0 = 1.4 + ord(i, n) * 2.6, u = Math.min(1, Math.max(0, (t - d0) / 0.7)), f = 1 - Math.pow(1 - u, 3), sc = u <= 0 ? 0.0001 : 1;
          M.copy(s.base); if (sc !== 1) { S.makeScale(sc, sc, sc); M.multiply(S); }
          const drop = (1 - f) * s.w * 9, bounce = u > 0.7 ? Math.sin((u - 0.7) / 0.3 * Math.PI) * s.w * 0.12 : 0; M.elements[13] += drop + bounce;
          mesh.setMatrixAt(k, M); if (s.blueStone) s.blueStone.matrix.copy(M); return; }
        const delay = (Math.abs(((i / n) * 2 + 1) % 2 - 1)) * 0.0 + (1 - Math.abs((i / n) * 2 - 1)) * 0.9;
        const u = Math.min(1, Math.max(0, (t - delay) / 0.45)); if (u < 1) moving = true; const ee = u <= 0 ? 0.0001 : 1 + 2.4 * Math.pow(u - 1, 3) + 1.4 * Math.pow(u - 1, 2);
        M.copy(s.base); if (ee !== 1) { S.makeScale(ee, ee, ee); M.multiply(S); }
        V.copy(s.f.U).multiplyScalar(e * s.w * 5.5 + (1 - Math.min(1, u * 1.4)) * s.w * 2.5); M.elements[12] += V.x; M.elements[13] += V.y + e * s.w * 1.2; M.elements[14] += V.z;
        mesh.setMatrixAt(k, M); if (s.blueStone) s.blueStone.matrix.copy(M); });
      mesh.instanceMatrix.needsUpdate = true;
    }
    for (const { mesh, idx } of built.setMeshes) {
      idx.forEach((i, k) => { const s = L[i]; M.copy(s.base);
        if (show) { const g = smooth((t - ord(i, n) * 2.0) / 0.5), sc = Math.max(0.0001, g); S.makeScale(sc, sc, sc); M.multiply(S); M.elements[13] += (1 - g) * s.w * 0.6; mesh.setMatrixAt(k, M); if (s.blueSet) s.blueSet.matrix.copy(M); return; }
        V.copy(s.f.U).multiplyScalar(e * s.w * 2.4); M.elements[12] += V.x; M.elements[13] += V.y + e * s.w * 0.5; M.elements[14] += V.z; mesh.setMatrixAt(k, M); if (s.blueSet) s.blueSet.matrix.copy(M); });
      mesh.instanceMatrix.needsUpdate = true;
    }
    L.forEach((s, i) => { if (show) { const g = smooth((t - ord(i, n) * 2.0 - 0.25) / 0.45); M.copy(s.link); S.makeScale(Math.max(0.0001, g), Math.max(0.0001, g), Math.max(0.0001, g)); M.multiply(S); built.links.setMatrixAt(i, M); } else built.links.setMatrixAt(i, s.link); });
    built.links.instanceMatrix.needsUpdate = true;
    M.copy(built.claspBase); V.set(0, -e * 1.2, 0); M.elements[13] += V.y; if (show) { const g = Math.max(0.0001, smooth((t - 0.1) / 0.5)); S.makeScale(g, g, g); M.multiply(S); } built.clasp.matrix.copy(M);
    return moving;
  }

  /* the piece is centred in the part of the screen the panels leave free */
  let free = { left: 0, right: 0, top: 0, bottom: 0 };
  function applyOffset() { if (tryOn) return placeTry(); const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight; camera.aspect = w / h;
    const dx = (free.right - free.left) / 2, dy = (free.bottom - free.top) / 2; if (dx || dy) camera.setViewOffset(w, h, dx, dy, w, h); else camera.clearViewOffset(); camera.updateProjectionMatrix(); }
  let fitK = 1;
  function fitPose(dir = new THREE.Vector3(0.14, 0.4, 0.9)) { /* test31: a little lower and turned, so the front stones face the light */
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight, tv = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const fw = Math.max(120, w - free.left - free.right), fh = Math.max(120, h - free.top - free.bottom), A = built ? built.stones.A : 3, B = built ? built.stones.B : 2.5;
    const d1 = (A * 1.14) / (tv * fw / h), d2 = (B * dir.clone().normalize().y * 1.2 + 0.7) / (tv * fh / h);
    const d = Math.max(Math.max(d1, d2) * fitK, d1 * 0.92); return { pos: dir.clone().normalize().multiplyScalar(d).add(new THREE.Vector3(0, -0.15, 0)), target: new THREE.Vector3(0, -0.15, 0) };
  }
  function resize() { const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight; renderer.setSize(w, h, false); composer.setSize(w, h); bloom.resolution.set(w / 2, h / 2); applyOffset(); }
  addEventListener("resize", resize); resize();

  /* camera moves the house's way: eased, interruptible */
  let fly = null;
  function flyTo(pos, target, dur = 1.2) { fly = { t0: performance.now() / 1000, dur, p0: camera.position.clone(), p1: pos.clone(), q0: controls.target.clone(), q1: target.clone() }; }
  /* while a finger is turning it on a phone, the piece is drawn at a lower resolution; full again the moment it rests */
  let dragLow = false, restT = 0;
  controls.addEventListener("start", () => { fly = null; if (phone && !dragLow && dpr > MIN + .01) { dragLow = true; renderer.setPixelRatio(MIN); resize(); } clearTimeout(restT); });
  controls.addEventListener("end", () => { if (!dragLow) return; clearTimeout(restT); restT = setTimeout(() => { dragLow = false; renderer.setPixelRatio(dpr); resize(); needRender = true; }, 260); });

  const hooks = [];
  /* the loop runs only while the page is visible and, inside a longer page, only while the studio is on screen */
  let running = true, active = true, looping = false;
  const kick = () => { if (running && active && !looping) { looping = true; lastT = 0; needRender = true; requestAnimationFrame(loop); } };
  document.addEventListener("visibilitychange", () => { running = !document.hidden; kick(); });
  /* the device decides: if frames come slower than ~40 a second, first the resolution steps down, then the colours of
     the fire, then a bounce; if it is fast again, they come back. Nothing is touched while the piece is still. */
  let dpr = DPR, fts = [], lastT = 0, still = 0, settleUp = 0;
  function adapt(now) {
    /* test55: frames slower than a quarter second used to be ignored, so a device that slow never stepped down at all
       (the builder looked frozen); now a very slow start is answered within a few frames, straight to the floor */
    const dt = lastT ? now - lastT : 0; lastT = now; if (!dt || dt > 2) return;
    fts.push(dt);
    if (fts.length >= 6) { const a6 = fts.reduce((a, b) => a + b, 0) / fts.length;
      if (a6 > 0.055) { fts = [];
        if (dpr > MIN + .01) { dpr = MIN; renderer.setPixelRatio(dpr); resize(); }
        else if (QU.disp.value > 0) QU.disp.value = 0;
        else if (QU.bounces.value > 2) QU.bounces.value = 2;
        else if (dpr > 1.01) { dpr = 1; renderer.setPixelRatio(dpr); resize(); }
        return; } }
    if (fts.length < 40) return; const avg = fts.reduce((a, b) => a + b, 0) / fts.length; fts = [];
    if (avg > 0.026) {
      /* test47: the stones' fire is what makes them read as diamonds; a slow device gives up sharpness and a bounce first */
      if (dpr > Math.max(1.26, MIN + .01)) { dpr = Math.max(Math.max(1.25, MIN), dpr - 0.25); renderer.setPixelRatio(dpr); resize(); }
      else if (QU.bounces.value > 3) QU.bounces.value--;
      else if (QU.disp.value > 0) QU.disp.value = 0;
      else if (QU.bounces.value > 2) QU.bounces.value--;
      else if (dpr > 1.01 && MIN < 1.01) { dpr = 1; renderer.setPixelRatio(dpr); resize(); }
    } else if (avg < 0.0135 && ++settleUp > 2) { settleUp = 0;
      if (QU.bounces.value < (quality > 0 ? 4 : 3)) QU.bounces.value++;
      else if (dpr < DPR - 0.01 && (QU.disp.value > 0 || quality === 0)) { dpr = Math.min(DPR, dpr + 0.125); renderer.setPixelRatio(dpr); resize(); }
      else if (QU.disp.value === 0) QU.disp.value = 1;
    }
  }
  function placeTry() {
    if (!tryOn || !built) return;
    const Wc = canvas.clientWidth || innerWidth, Hc = canvas.clientHeight || innerHeight, im = tryOn.img, pw = im.naturalWidth, ph = im.naturalHeight, P = tryOn.plate;
    const fw = Math.max(120, Wc - free.left - free.right), fh = Math.max(120, Hc - free.top - free.bottom), fcx = free.left + fw / 2, fcy = free.top + fh / 2;
    /* the photograph: tall enough that the wrist reads, the wrist at the middle of the free part of the screen */
    const sc = P.fit ? Math.max(fh / ph, fw / pw) * P.fit : Math.max(fh / ph * 1.5, fw / pw), PW = pw * sc, PH = ph * sc, px = P.whole ? fcx - PW * (P.ox ?? 0.5) : fcx - P.cx * PW, py = P.whole ? fcy - PH / 2 : fcy - (P.cy - 0.04) * PH;
    const t = tryOn.tex; t.repeat.set(Wc / PW, Hc / PH); t.offset.set(-px / PW, 1 - (Hc - py) / PH);
    const sx = px + P.cx * PW, sy = py + P.cy * PH, rb = P.r * PH * (tryOn.wrist + 1) / tryOn.wrist;
    /* the camera: looking at the ring from just above its plane (the photograph's foreshortening), turned to the wrist's axis */
    camera.clearViewOffset(); camera.fov = 18; camera.aspect = Wc / Hc; camera.updateProjectionMatrix();
    const A = built.stones.A, d = (A * (Hc / 2)) / (rb * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))), e = Math.asin(P.k) + 0.14;
    camera.position.set(0, Math.sin(e) * d, Math.cos(e) * d); camera.up.set(0, 1, 0); camera.lookAt(0, 0, 0); camera.rotateZ(-Math.atan2(P.u[1], P.u[0]));
    camera.setViewOffset(Wc, Hc, Wc / 2 - sx, Hc / 2 - sy, Wc, Hc); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); needRender = true;
  }
  let lastCam = new THREE.Matrix4(), needRender = true, spinV = 0, spinKeep = true;
  /* test54 (the house, 16 Dec: "the builder freezes, you can't touch it, then it loads"): the first frame used to compile
     the diamonds' shader on the main thread, a second or more of a frozen page. Now every program (the scene as the
     composer draws it, into its half-float target, and the bloom and output passes) is compiled with the browser's
     parallel compile; the first frame waits for it without blocking anything. */
  let warm = false, firstAt = 0;
  function warmUp() {
    const done = () => { if (warm) return; warm = true; needRender = true; kick(); };
    try {
      const jobs = [], prev = renderer.getRenderTarget();
      renderer.setRenderTarget(composer.readBuffer); jobs.push(renderer.compileAsync(scene, camera)); renderer.setRenderTarget(prev);
      const fx = new THREE.Scene(), g = new THREE.PlaneGeometry(2, 2);
      const mats = [bloom.materialHighPassFilter, bloom.compositeMaterial, bloom.blendMaterial || bloom.copyMaterial].concat(bloom.separableBlurMaterials || []);
      composer.passes.forEach((p) => { if (p.material) mats.push(p.material); });
      mats.filter(Boolean).forEach((m) => fx.add(new THREE.Mesh(g, m)));
      jobs.push(renderer.compileAsync(fx, camera));
      Promise.all(jobs).then(done, done); setTimeout(done, 6000);
    } catch (e) { done(); }
  }
  const ray = new THREE.Raycaster();
  function loop() {
    if (!running || !active) { looping = false; return; }
    const now = performance.now() / 1000;
    adapt(now);
    if (spinV > 0.6) { spinV *= 0.965; controls.autoRotateSpeed = spinV; if (spinV <= 0.6) { controls.autoRotateSpeed = 0.5; controls.autoRotate = spinKeep; } }
    if (fly) { const u = Math.min(1, (now - fly.t0) / fly.dur), e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; camera.position.lerpVectors(fly.p0, fly.p1, e); controls.target.lerpVectors(fly.q0, fly.q1, e); if (u >= 1) fly = null; }
    const exMoving = Math.abs(explodeT - explode) > 1e-4; explode += (explodeT - explode) * 0.1; if (!exMoving) explode = explodeT;
    if (built && (exMoving || placing)) { placing = place() || exMoving; needRender = true; }
    metalMat.color.lerp(metalTarget, 0.1); claspMat.color.copy(metalMat.color);
    if (!tryOn) controls.update(); else if (tryOn.spinV) { root.rotation.y += tryOn.spinV; tryOn.spinV *= 0.93; if (Math.abs(tryOn.spinV) < 1e-4) tryOn.spinV = 0; needRender = true; }
    if (!lastCam.equals(camera.matrixWorld)) { lastCam.copy(camera.matrixWorld); needRender = true; }
    if (Math.abs(metalMat.color.r - metalTarget.r) + Math.abs(metalMat.color.g - metalTarget.g) + Math.abs(metalMat.color.b - metalTarget.b) > 0.002) needRender = true;
    for (const h of hooks) h(now);
    if (!warm) { lastT = 0; requestAnimationFrame(loop); return; } /* test54: nothing is drawn until every program is linked, off the main thread */
    if (needRender || fly) { needRender = false; if (blue) renderer.render(scene, camera); else composer.render();
      /* test57: the first complete frame of the piece is on the canvas: say so (the still above it can go, the hand can turn it) */
      if (!firstAt && built) { firstAt = performance.now(); controls.enabled = true; try { dispatchEvent(new CustomEvent("d21frame", { detail: { at: firstAt } })); } catch (e) {} } } else lastT = 0;
    requestAnimationFrame(loop);
  }
  kick();

  return {
    warmUp,
    get firstFrame() { return firstAt; },
    /* test57: without the entrance, the first build is shown complete (no pop-in on the first frame); later rebuilds keep theirs */
    settleNow() { born = performance.now() / 1000 - 10; if (built) { place(true); placing = false; } needRender = true; kick(); },
    setActive(v) { active = v; kick(); },
    THREE, scene, camera, controls, renderer, root, floor, shadow,
    build, flyTo, onFrame: (f) => hooks.push(f),
    get built() { return built; },
    holdShow() { show = 2; placing = true; needRender = true; kick(); },
    playShow() { show = 1; showT0 = performance.now() / 1000; placing = true; needRender = true; kick(); },
    get showing() { return show > 0; },
    setMetal(k) { metalTarget.set(METALS[k].c); metalMat.roughness = METALS[k].rough; needRender = true; },
    /* play: a spin that slows on its own, the studio light turned by hand, a stone picked to look at */
    spin() { spinKeep = controls.autoRotate; spinV = 26; controls.autoRotate = true; controls.autoRotateSpeed = spinV; },
    setLight(a) { QU.envRot.value.setFromMatrix4(new THREE.Matrix4().makeRotationY(a)); scene.environmentRotation.y = -a; needRender = true; },
    zoom(f) { const off = camera.position.clone().sub(controls.target); off.multiplyScalar(f); const d = THREE.MathUtils.clamp(off.length(), controls.minDistance, controls.maxDistance); off.setLength(d); fly = null; flyTo(controls.target.clone().add(off), controls.target.clone(), 0.45); },
    pick(cx, cy) {
      if (!built) return -1; const r = canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1), camera);
      let best = null; for (const { mesh, idx } of built.stoneMeshes) { const h = ray.intersectObject(mesh, false)[0]; if (h && (!best || h.distance < best.d)) best = { d: h.distance, i: idx[h.instanceId] }; }
      return best ? best.i : -1;
    },
    focus(i, dist = 1.35) { const s = built.stones.list[i]; if (!s) return; controls.autoRotate = false; const f = s.f; flyTo(f.p.clone().addScaledVector(f.U, dist * s.w / 0.32).add(new THREE.Vector3(0, 0.42 * s.w / 0.32, 0)), f.p.clone(), 1.0); },
    /* test33: has everything come to rest (stones placed, metal colour reached, camera still)? */
    get settled() { return warm && !placing && !fly && spinV <= 0.6 && Math.abs(metalMat.color.r - metalTarget.r) + Math.abs(metalMat.color.g - metalTarget.g) + Math.abs(metalMat.color.b - metalTarget.b) < 0.004; },
    /* test33: a portrait card of the whole piece, from its own fitted camera, whatever the view on screen */
    card(W, H, dir = new THREE.Vector3(0.1, 0.62, 0.78), fill = 0.8) {
      if (!built) return null;
      const cam = new THREE.PerspectiveCamera(camera.fov, W / H, camera.near, camera.far), tv = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
      const A = built.stones.A, B = built.stones.B, nd = dir.clone().normalize(), target = new THREE.Vector3(0, -0.15, 0);
      const d1 = (A * 1.08) / (tv * cam.aspect * fill), d2 = (B * Math.abs(nd.y) * 1.08 + 0.8) / (tv * fill);
      cam.position.copy(nd.multiplyScalar(Math.max(d1, d2)).add(target)); cam.lookAt(target); cam.updateProjectionMatrix();
      const keep = { dpr, disp: QU.disp.value, b: QU.bounces.value, auto: controls.autoRotate };
      QU.disp.value = 1; QU.bounces.value = 5; renderer.setPixelRatio(1); renderer.setSize(W, H, false); composer.setSize(W, H); bloom.resolution.set(W / 2, H / 2);
      rpass.camera = cam; if (blue) renderer.render(scene, cam); else composer.render();
      const out = document.createElement("canvas"); out.width = W; out.height = H; out.getContext("2d").drawImage(canvas, 0, 0, W, H);
      rpass.camera = camera; QU.disp.value = keep.disp; QU.bounces.value = keep.b; renderer.setPixelRatio(keep.dpr); resize(); needRender = true; kick(); return out;
    },
    /* a still at full quality: everything up for one frame, the canvas read straight after */
    snapshot() {
      const keep = { dpr, disp: QU.disp.value, b: QU.bounces.value }; QU.disp.value = 1; QU.bounces.value = 5;
      renderer.setPixelRatio(Math.max(2, keep.dpr)); resize(); if (blue) renderer.render(scene, camera); else composer.render();
      const out = document.createElement("canvas"); out.width = canvas.width; out.height = canvas.height; out.getContext("2d").drawImage(canvas, 0, 0);
      QU.disp.value = keep.disp; QU.bounces.value = keep.b; renderer.setPixelRatio(keep.dpr); resize(); needRender = true; return out;
    },
    /* on the wrist: one of the house's photographs of a bare arm behind the piece, the ring turned and sized to that
       wrist (its centre, half width and axes were measured off each photograph), the far side hidden by the arm */
    wear(o) {
      if (!built) return; const keep = tryOn && tryOn.keep;
      tryOn = { ...o, spinV: 0, keep: keep || { pos: camera.position.clone(), target: controls.target.clone(), fov: camera.fov, rot: root.rotation.y, auto: controls.autoRotate } };
      controls.enabled = false; controls.autoRotate = false; fly = null;
      /* the photograph's edges fade to the studio's black, so wherever the frame ends no hard edge shows */
      const fc = document.createElement("canvas"), iw = o.img.naturalWidth, ih = o.img.naturalHeight; fc.width = iw; fc.height = ih; const g = fc.getContext("2d"); g.drawImage(o.img, 0, 0);
      const fade = (x0, y0, x1, y1) => { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, "#000"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(0, 0, iw, ih); };
      fade(0, 0, 0, ih * 0.16); fade(0, ih, 0, ih * 0.84); fade(0, 0, iw * 0.1, 0); fade(iw, 0, iw * 0.9, 0);
      g.fillStyle = "#000"; g.fillRect(0, 0, iw, 2); g.fillRect(0, ih - 2, iw, 2); g.fillRect(0, 0, 2, ih); g.fillRect(iw - 2, 0, 2, ih);
      renderer.toneMappingExposure = o.plate && o.plate.exp ? o.plate.exp : 1.3;
      const tex = new THREE.Texture(fc); tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true; tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping; tex.matrixAutoUpdate = true;
      if (tryOn.tex) tryOn.tex.dispose(); tryOn.tex = tex; scene.background = tex; floor.visible = pool.visible = shadow.visible = false;
      /* the arm, drawn into depth only */
      if (!occ) { occ = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 48, 1, true), new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide })); occ.renderOrder = -1; scene.add(occ); }
      const st = built.stones, w = Math.max(...st.list.map((x) => x.w)); occ.scale.set(st.A - w * 0.75, st.A * 8, st.B - w * 0.75); occ.visible = true;
      /* test34: the piece's shadow on the skin, so it sits on the wrist instead of floating over the photograph */
      if (!shade) { shade = new THREE.Group(); [[1.0, 0.5], [1.8, 0.3], [2.8, 0.15]].forEach(([k, o]) => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 1, 10, 160), new THREE.MeshBasicMaterial({ color: 0x140904, transparent: true, opacity: o, depthWrite: false })); m.userData.k = k; m.rotation.x = Math.PI / 2; m.renderOrder = 1; shade.add(m); }); root.add(shade); }
      shade.children.forEach((m) => { const t = w * 0.5 * m.userData.k; m.geometry.dispose(); m.geometry = new THREE.TorusGeometry(1, t / ((st.A + st.B) / 2), 10, 160); m.scale.set(st.A - w * 0.55, st.B - w * 0.55, 1); });
      shade.position.y = -w * 0.85; shade.visible = true;
      placeTry(); needRender = true;
    },
    unwear() {
      if (!tryOn) return; const k = tryOn.keep; if (tryOn.tex) tryOn.tex.dispose(); tryOn = null; renderer.toneMappingExposure = 1.08; scene.background = homeBg(); floor.visible = pool.visible = shadow.visible = true; if (occ) occ.visible = false; if (shade) shade.visible = false;
      camera.fov = k.fov; camera.up.set(0, 1, 0); root.rotation.y = k.rot; camera.position.copy(k.pos); controls.target.copy(k.target); camera.lookAt(k.target); applyOffset(); controls.enabled = true; controls.autoRotate = k.auto; needRender = true;
    },
    turnOnWrist(d) { if (tryOn) { root.rotation.y += d; tryOn.spinV = d; needRender = true; } },
    get wearing() { return !!tryOn; },
    setExplode(v) { explodeT = v; needRender = true; },
    setFree(f) { free = { left: 0, right: 0, top: 0, bottom: 0, ...f }; applyOffset(); needRender = true; },
    get quality() { return { dpr, disp: QU.disp.value, bounces: QU.bounces.value }; },
    fitPose, setFitScale(k) { fitK = k; },
    setBlueprint(on) {
      blue = on; if (!built) return;
      if (on && !built.blueGroup) makeBlue();
      if (built.blueGroup) built.blueGroup.visible = on;
      for (const { mesh } of built.stoneMeshes) mesh.visible = !on;
      for (const { mesh } of built.setMeshes) mesh.visible = !on;
      const wm = new THREE.MeshBasicMaterial({ color: 0x1d3550, wireframe: true }); built.links.material = on ? wm : metalMat; built.clasp.material = on ? wm : claspMat;
      needRender = true; floor.visible = pool.visible = shadow.visible = !on; scene.background = on ? new THREE.Color(0x07111d) : homeBg();
    },
    project(v) { const p = v.clone().applyMatrix4(root.matrixWorld).project(camera); return { x: (p.x * 0.5 + 0.5) * canvas.clientWidth, y: (-p.y * 0.5 + 0.5) * canvas.clientHeight, behind: p.z > 1 }; },
  };
}
