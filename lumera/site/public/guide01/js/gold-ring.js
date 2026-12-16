/* SILAVU Guide, chapter 04: the atelier ring. One solitaire, modelled in code (a knife-edge band with a comfort-fit
   inside that tapers towards the head, a gallery and four claws holding a round brilliant), shown in yellow gold,
   rhodium-plated white gold, rose gold and platinum. The metal changes as a pour from the head down the shank, never a
   hard swap. The light is a studio, daylight or candlelight environment drawn in code and prefiltered (PMREM); the reader
   can turn it round the ring. The diamond is traced against its own facets (the technique of the house's bracelet engine,
   copied here, not imported). Rendering happens only when something changed. */
import * as THREE from "three";
import { ConvexGeometry } from "three/addons/geometries/ConvexGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const TAU = Math.PI * 2;
/* the metals' reflectance (linear RGB) and polish; measured-ish F0 values, tuned by eye against photographs */
export const METAL = {
  yellow: { c: [1.0, 0.76, 0.4], r: 0.12 },
  white: { c: [0.8, 0.805, 0.82], r: 0.1 },     /* rhodium plate: bright, very slightly cool */
  rose: { c: [0.98, 0.62, 0.5], r: 0.12 },
  platinum: { c: [0.66, 0.64, 0.61], r: 0.17 },  /* greyer and a touch softer in its polish than rhodium */
};

/* ───────── the band: a knife edge outside, a comfort dome inside, tapering to the head ───────── */
function bandGeometry() {
  const NT = 300, NP = 88, Ri = 8.6, pos = [], idx = [];
  const sab = (x, e) => Math.sqrt(x * x + e * e) - e;
  for (let i = 0; i < NT; i++) {
    const th = (i / NT) * TAU, top = (Math.sin(th) + 1) / 2;   // 1 at the head (θ = 90°), 0 underneath
    const tq = Math.pow(top, 3);
    const a = (2.25 - 0.55 * tq) / 2;                           // half width along the finger: 2.25 mm under, 1.7 at the head
    const bo = 1.22 + 0.25 * tq, bi = 0.34;                     // outer and inner heights
    const c = Math.cos(th), s = Math.sin(th);
    for (let j = 0; j < NP; j++) {
      const ph = (j / NP) * TAU, cp = Math.cos(ph), sp = Math.sin(ph), n = 4.2;
      const zz = a * Math.sign(cp) * Math.pow(Math.abs(cp), 2 / n);
      let yy = Math.sign(sp) * Math.pow(Math.abs(sp), 2 / n), u = zz / a;
      if (yy >= 0) yy *= bo * (1 - 0.42 * sab(u, 0.07) / (1 - 0.07 + 0.0025));   // the knife edge: two flanks to a softened ridge
      else yy *= bi * (1 - 0.55 * u * u);                                          // the comfort dome inside
      const r = Ri + bi + yy;
      pos.push(r * c, r * s, zz);
    }
  }
  for (let i = 0; i < NT; i++) for (let j = 0; j < NP; j++) {
    const a = i * NP + j, b = ((i + 1) % NT) * NP + j, c2 = ((i + 1) % NT) * NP + ((j + 1) % NP), d = i * NP + ((j + 1) % NP);
    idx.push(a, d, b, b, d, c2);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

/* ───────── the round brilliant (unit width), and its facets as planes for the tracer ───────── */
function roundPoints() {
  const P = [], ring = (n, ph, s, y) => { for (let i = 0; i < n; i++) { const a = ph + (i / n) * TAU; P.push(new THREE.Vector3(Math.cos(a) * 0.5 * s, y, Math.sin(a) * 0.5 * s)); } };
  ring(16, 0, 1, 0.014); ring(16, 0, 1, -0.014);
  ring(8, TAU / 16, 0.8, 0.085); ring(8, 0, 0.55, 0.162); ring(16, TAU / 32, 0.93, 0.045);
  ring(8, TAU / 16, 0.55, -0.24); ring(16, TAU / 32, 0.86, -0.08);
  P.push(new THREE.Vector3(0, -0.43, 0));
  return P;
}
function stoneData() {
  const geo = new ConvexGeometry(roundPoints());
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
  const arr = new Float32Array(64 * 4); planes.slice(0, 64).forEach((p, i) => arr.set([p.n.x, p.n.y, p.n.z, p.d], i * 4));
  return { geo, planes: arr, count: Math.min(64, planes.length) };
}
function diamondMaterial(env, data, disp, envRot) {
  return new THREE.ShaderMaterial({
    defines: disp ? {} : { NODISP: 1 },
    uniforms: { uEnv: { value: env }, uPlanes: { value: data.planes }, uN: { value: data.count }, uBright: { value: 1.6 }, uB: { value: disp ? 4 : 3 }, uEnvRot: { value: envRot } },
    vertexShader: /* glsl */`
      varying vec3 vPos; varying vec3 vEye; varying mat3 vRot;
      void main(){ vPos = position; vEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz; vRot = mat3(modelMatrix);
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */`
      uniform samplerCube uEnv; uniform vec4 uPlanes[64]; uniform int uN; uniform float uBright; uniform int uB; uniform mat3 uEnvRot;
      varying vec3 vPos; varying vec3 vEye; varying mat3 vRot;
      vec3 envAt(vec3 d){ return texture(uEnv, uEnvRot * normalize(vRot * d)).rgb; }
      float fres(float c, float f0){ c = clamp(c, 0.0, 1.0); return f0 + (1.0 - f0) * pow(1.0 - c, 5.0); }
      vec3 trace(vec3 p, vec3 d, float ior, vec3 mask){
        vec3 col = vec3(0.0); float thr = 1.0;
        for (int b = 0; b < 5; b++){ if (b >= uB) break;
          float tm = 1e9; vec3 nm = vec3(0.0, 1.0, 0.0);
          for (int i = 0; i < 64; i++){ if (i >= uN) break; vec3 n = uPlanes[i].xyz; float dn = dot(d, n);
            if (dn > 1e-5){ float t = (uPlanes[i].w - dot(p, n)) / dn; if (t < tm){ tm = t; nm = n; } } }
          p += d * tm; float c = dot(d, nm); vec3 r = refract(d, -nm, ior);
          if (dot(r, r) < 1e-6){ d = reflect(d, nm); continue; }
          float F = fres(c, 0.172); col += thr * (1.0 - F) * envAt(r); thr *= F; d = reflect(d, nm); if (thr < 0.02) break;
        }
        return (col + thr * envAt(d) * 0.9) * mask;
      }
      void main(){
        vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
        vec3 rd = normalize(vPos - vEye); if (dot(n, rd) > 0.0) n = -n;
        float Fr = fres(dot(-rd, n), 0.172); vec3 refl = envAt(reflect(rd, n)); vec3 p = vPos - n * 1e-4; vec3 tr;
        #ifndef NODISP
          tr = trace(p, refract(rd, n, 1.0 / 2.413), 2.413, vec3(1,0,0)) + trace(p, refract(rd, n, 1.0 / 2.424), 2.424, vec3(0,1,0)) + trace(p, refract(rd, n, 1.0 / 2.437), 2.437, vec3(0,0,1));
        #else
          tr = trace(p, refract(rd, n, 1.0 / 2.42), 2.42, vec3(1.0));
        #endif
        vec3 col = (Fr * refl + (1.0 - Fr) * tr) * uBright;
        float lum = dot(col, vec3(0.2126, 0.7152, 0.0722)); col *= mix(0.62, 1.0, smoothstep(0.08, 0.9, lum));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

/* ───────── the head: a gallery and four claws rising from the shoulders ───────── */
const STONE_D = 6.4, GIRDLE_Y = 13.25;
function headGeometry() {
  const parts = [], R = STONE_D / 2;
  const tor = new THREE.TorusGeometry(R * 0.78, 0.3, 14, 72); tor.rotateX(Math.PI / 2); tor.translate(0, GIRDLE_Y - 1.05, 0); parts.push(tor);
  const tor2 = new THREE.TorusGeometry(R * 0.42, 0.26, 12, 48); tor2.rotateX(Math.PI / 2); tor2.translate(0, GIRDLE_Y - 2.45, 0); parts.push(tor2);
  for (let k = 0; k < 4; k++) {
    const al = TAU / 8 + (k * TAU) / 4, cx = Math.cos(al), cz = Math.sin(al), sx = Math.sign(cx), sz = Math.sign(cz);
    const th = Math.PI / 2 - sx * 0.2, rb = 9.9;
    const pts = [
      new THREE.Vector3(rb * Math.cos(th), rb * Math.sin(th) - 0.15, sz * 0.32),
      new THREE.Vector3(cx * R * 0.5, GIRDLE_Y - 2.55, cz * R * 0.5),
      new THREE.Vector3(cx * R * 0.86, GIRDLE_Y - 1.0, cz * R * 0.86),
      new THREE.Vector3(cx * (R + 0.18), GIRDLE_Y + 0.05, cz * (R + 0.18)),
      new THREE.Vector3(cx * (R - 0.18), GIRDLE_Y + 0.62, cz * (R - 0.18)),
    ];
    const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, "centripetal"), 64, 0.36, 12, false); parts.push(tube);
    const tip = new THREE.SphereGeometry(0.44, 18, 14); tip.scale(1, 0.72, 1); tip.translate(cx * (R - 0.22), GIRDLE_Y + 0.66, cz * (R - 0.22)); parts.push(tip);
    const foot = new THREE.SphereGeometry(0.36, 12, 10); foot.translate(pts[0].x, pts[0].y, pts[0].z); parts.push(foot);
  }
  return mergeGeometries(parts.map((g) => { const n = g.index ? g.toNonIndexed() : g; n.deleteAttribute("uv"); return n; }));
}

/* ───────── the three lights, drawn as scenes of glowing shapes and prefiltered ───────── */
function box(s, w, h, x, y, z, rgb, I) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(rgb[0] * I, rgb[1] * I, rgb[2] * I), side: THREE.DoubleSide }));
  m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); return m;
}
function dome(s, top, mid, low) {
  const g = new THREE.SphereGeometry(20, 48, 24), col = [], p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 20, c = y > 0 ? new THREE.Color().lerpColors(mid, top, Math.pow(y, 0.6)) : new THREE.Color().lerpColors(mid, low, Math.pow(-y, 0.5)); col.push(c.r, c.g, c.b); }
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
}
function lightScene(kind) {
  const s = new THREE.Scene(); s.background = new THREE.Color(0, 0, 0);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  if (kind === "studio") {
    /* a black studio with large softboxes all round: the metal reads by its bright reflections and the dark gaps between */
    dome(s, new THREE.Color(0.5, 0.49, 0.47), new THREE.Color(0.1, 0.098, 0.095), new THREE.Color(0.03, 0.029, 0.028));
    box(s, 12, 12, 0, 9, 0, [1, 1, 1], 3.0);
    box(s, 4, 13, -9, 2, 2.5, [1, 0.97, 0.93], 4.2);
    box(s, 4, 13, 9, 2, -2.5, [0.95, 0.97, 1], 4.2);
    box(s, 9, 5, 0, 2, -9, [1, 1, 1], 2.4);
    box(s, 12, 4, 0, -1.5, 9, [1, 0.97, 0.92], 1.7);
    box(s, 2.2, 9, 6.5, 3, 6.5, [1, 1, 1], 3.4);
    for (let i = 0; i < 48; i++) { const u = rnd() * TAU, v = Math.acos(rnd() * 1.6 - 0.6), r = 8, z = 0.18 + rnd() * 0.3; box(s, z, z, Math.sin(v) * Math.cos(u) * r, Math.cos(v) * r, Math.sin(v) * Math.sin(u) * r, [1, 1, 1], 5 + rnd() * 7); }
  } else if (kind === "day") {
    /* an open sky through a tall window: cool above, bright at the horizon, warm stone below, and the sun */
    dome(s, new THREE.Color(0.34, 0.47, 0.78).multiplyScalar(0.9), new THREE.Color(0.85, 0.85, 0.84).multiplyScalar(0.5), new THREE.Color(0.2, 0.17, 0.14).multiplyScalar(0.3));
    box(s, 6, 13, -10, 3, 3, [1, 1, 1], 3.6);
    box(s, 3, 13, 9, 2, -5, [0.9, 0.95, 1], 1.6);
    const sun = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.94, 0.84).multiplyScalar(80) }));
    sun.position.set(7, 9, 6); s.add(sun);
  } else {
    /* candlelight: a dark room, three small flames low on the table, a warm glow on the walls */
    dome(s, new THREE.Color(0.012, 0.008, 0.005), new THREE.Color(0.03, 0.017, 0.008), new THREE.Color(0.018, 0.011, 0.006));
    const flame = (x, y, z, I) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.68, 0.36).multiplyScalar(I * 1.6) })); m.scale.set(0.7, 1.6, 0.7); m.position.set(x, y, z); s.add(m); };
    flame(-5.5, 0.6, 5, 80); flame(-4.6, 0.9, 6, 70); flame(6.2, 0.3, 4.2, 60); flame(1.5, 0.2, 7.5, 50);
    box(s, 9, 6, -8, 2, -6, [1, 0.6, 0.3], 0.22);
    box(s, 7, 4, 7, 4, -5, [1, 0.62, 0.32], 0.1);
    box(s, 10, 3, 0, -1, 9, [1, 0.6, 0.3], 0.12);
    flame(-1.5, 3.5, -7, 40); flame(4, 1.2, -6.5, 45);
  }
  return s;
}
const EXPO = { studio: 1.0, day: 1.0, candle: 1.9 };

/* ───────── the studio ───────── */
export function createRing(canvas, opt = {}) {
  const small = Math.min(innerWidth, innerHeight) < 700;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  let dpr = Math.min(devicePixelRatio || 1, small ? 2 : 1.75);
  renderer.setPixelRatio(dpr); renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1; renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 1);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0, 0, 0);
  const camera = new THREE.PerspectiveCamera(26, 1, 1, 400);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envs = {}; const envRot = new THREE.Matrix3();
  function env(kind) {
    if (envs[kind]) return envs[kind];
    const ls = lightScene(kind);
    const pm = pmrem.fromScene(ls, 0.02).texture;
    const cubeRT = new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    new THREE.CubeCamera(0.1, 50, cubeRT).update(renderer, ls);
    ls.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
    return (envs[kind] = { pm, cubeRT });
  }

  /* the metal, with the pour between two metals done in the shader */
  const U = { uA: { value: new THREE.Color() }, uB: { value: new THREE.Color() }, uRA: { value: 0.12 }, uRB: { value: 0.12 }, uP: { value: 0 } };
  const metal = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: 0.12, envMapIntensity: 1 });
  metal.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vObj;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvObj = position;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vObj; uniform vec3 uA; uniform vec3 uB; uniform float uRA; uniform float uRB; uniform float uP;\nfloat pourF(){ float u = clamp((14.5 - vObj.y) / 25.0, 0.0, 1.0); float e = uP * 1.44 - 0.22; return 1.0 - smoothstep(e - 0.22, e, u); }")
      .replace("#include <color_fragment>", "#include <color_fragment>\nfloat pf = pourF(); diffuseColor.rgb = mix(uA, uB, pf);")
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nfloat pe = pf * (1.0 - pf) * 4.0; roughnessFactor = mix(uRA, uRB, pf) * (1.0 - 0.55 * pe);");
  };
  const ring = new THREE.Group(); scene.add(ring);
  const bandGeo = bandGeometry(), headGeo = headGeometry();
  const bandMesh = new THREE.Mesh(bandGeo, metal), headMesh = new THREE.Mesh(headGeo, metal);
  ring.add(bandMesh, headMesh);
  const sd = stoneData(), disp = !small && opt.quality !== 0;
  const dMat = diamondMaterial(null, sd, disp, envRot);
  const stone = new THREE.Mesh(sd.geo, dMat); stone.scale.setScalar(STONE_D); stone.position.y = GIRDLE_Y; ring.add(stone);
  ring.position.y = -1.6;

  /* a soft pool of light on an unseen floor, and the ring's shadow in it */
  const radial = (stops) => { const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"); const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); stops.forEach(([o, s]) => g.addColorStop(o, s)); x.fillStyle = g; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const poolTex = radial([[0, "rgba(255,255,255,1)"], [0.35, "rgba(255,255,255,.45)"], [0.7, "rgba(255,255,255,.08)"], [1, "rgba(255,255,255,0)"]]);
  const shTex = radial([[0, "rgba(0,0,0,.9)"], [0.5, "rgba(0,0,0,.55)"], [1, "rgba(0,0,0,0)"]]);
  const FLOOR = -1.6 - 8.6 - 0.05;
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, depthWrite: false, color: 0x2a2724, toneMapped: false })); pool.rotation.x = -Math.PI / 2; pool.position.y = FLOOR; pool.scale.set(54, 34, 1); scene.add(pool);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false, opacity: 0.85 })); shadow.rotation.x = -Math.PI / 2; shadow.position.y = FLOOR + 0.02; shadow.scale.set(20, 7, 1); scene.add(shadow);
  const POOL = { studio: 0x1f1d1b, day: 0x2a2d31, candle: 0x170c05 };

  /* small hard lights for the crisp glints a prefiltered environment softens: the sun by day, the flames by night.
     They are always in the scene (so switching never recompiles a shader); only their intensity changes. */
  const sunL = new THREE.DirectionalLight(0xfff1dc, 0), fl1 = new THREE.PointLight(0xffa860, 0, 0, 0), fl2 = new THREE.PointLight(0xffb474, 0, 0, 0);
  const LBASE = [[sunL, new THREE.Vector3(70, 90, 60)], [fl1, new THREE.Vector3(-55, 8, 50)], [fl2, new THREE.Vector3(62, 4, 42)]];
  const LSET = { studio: [0, 0, 0], day: [2.4, 0, 0], candle: [0, 2.6, 1.8] };
  scene.add(sunL, fl1, fl2);
  let light = "studio", lightA = 0.6, metalKey = opt.metal || "yellow";
  const setColor = (col, k) => col.setRGB(METAL[k].c[0], METAL[k].c[1], METAL[k].c[2], THREE.LinearSRGBColorSpace);
  setColor(U.uA.value, metalKey); setColor(U.uB.value, metalKey); U.uRA.value = U.uRB.value = METAL[metalKey].r;
  function applyLight() {
    const e = env(light); scene.environment = e.pm; dMat.uniforms.uEnv.value = e.cubeRT.texture;
    scene.environmentRotation.y = lightA; envRot.setFromMatrix4(new THREE.Matrix4().makeRotationY(-lightA));
    const rot = new THREE.Matrix4().makeRotationY(-lightA);
    LBASE.forEach(([l, p], i) => { l.intensity = LSET[light][i]; l.position.copy(p).applyMatrix4(rot); });
    renderer.toneMappingExposure = EXPO[light]; dMat.uniforms.uBright.value = light === "candle" ? 2.4 : 1.6; pool.material.color.set(POOL[light]);
    shadow.rotation.z = 0; need = true;
  }

  /* pose: the reader turns the ring by dragging sideways (vertical drags stay with the page) */
  let yaw = -0.62, yawV = 0, pitch = 0.0, need = true, active = true, running = true, raf = 0, firstAt = 0, built = false;
  let intro = opt.reduced ? null : { t0: 0, from: -1.5, to: -0.62 };
  if (intro) yaw = intro.from;
  let pour = null;
  function size() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1; renderer.setSize(w, h, false); camera.aspect = w / h;
    const fitH = 34, fitW = 30, d = Math.max(fitH / (2 * Math.tan((camera.fov * Math.PI) / 360)), fitW / (2 * Math.tan((camera.fov * Math.PI) / 360) * camera.aspect));
    camera.position.set(0, d * 0.3, d * 0.954); camera.lookAt(0, 0.4, 0); camera.updateProjectionMatrix(); need = true;
  }
  const ro = new ResizeObserver(size); ro.observe(canvas); size();

  let drag = null;
  const onDown = (e) => { if (e.button !== undefined && e.button !== 0) return; drag = { x: e.clientX, y: e.clientY, id: e.pointerId, t: performance.now(), on: false }; intro = null; };
  const onMove = (e) => {
    if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.on) { if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) { drag.on = true; try { canvas.setPointerCapture(e.pointerId); } catch (er) {} canvas.classList.add("grab"); } else if (Math.abs(dy) > 8) { drag = null; return; } else return; }
    const now = performance.now(), dt = Math.max(8, now - drag.t), k = 0.0075;
    yaw += dx * k; yawV = (dx * k) / dt * 16; pitch = THREE.MathUtils.clamp(pitch + dy * 0.004, -0.25, 0.35);
    drag.x = e.clientX; drag.y = e.clientY; drag.t = now; need = true; kick();
  };
  const onUp = () => { if (drag && drag.on) canvas.classList.remove("grab"); drag = null; kick(); };
  canvas.addEventListener("pointerdown", onDown); canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp); canvas.addEventListener("pointercancel", onUp); canvas.addEventListener("lostpointercapture", onUp);
  const onKey = (e) => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); intro = null; yaw += (e.key === "ArrowLeft" ? -1 : 1) * 0.26; need = true; kick(); } };
  canvas.addEventListener("keydown", onKey);

  let slow = 0, lastT = 0;
  function frame(now) {
    raf = 0; if (!running || !active) return;
    const t = now / 1000;
    if (intro) { if (!intro.t0) intro.t0 = t; const u = Math.min(1, (t - intro.t0) / 1.8), e = 1 - Math.pow(1 - u, 3); yaw = intro.from + (intro.to - intro.from) * e; need = true; if (u >= 1) intro = null; }
    if (!drag && Math.abs(yawV) > 0.0004) { yaw += yawV; yawV *= 0.93; need = true; }
    if (pour) { const u = Math.min(1, (now - pour.t0) / pour.dur), e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; U.uP.value = e; need = true;
      if (u >= 1) { U.uA.value.copy(U.uB.value); U.uRA.value = U.uRB.value; U.uP.value = 0; pour = null; } }
    if (need && built) {
      ring.rotation.set(pitch * 0.5, yaw, 0);
      shadow.rotation.z = -yaw; renderer.render(scene, camera); need = false;
      if (lastT) { const dt = now - lastT; slow = dt > 45 ? slow + 1 : Math.max(0, slow - 1); if (slow > 12 && dpr > 1) { dpr = Math.max(1, dpr - 0.5); renderer.setPixelRatio(dpr); size(); slow = 0; } }
      lastT = now;
      if (!firstAt) { firstAt = now; opt.onFirstFrame && opt.onFirstFrame(); }
    } else lastT = 0;
    if (intro || pour || drag || Math.abs(yawV) > 0.0004 || need) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && running && active) raf = requestAnimationFrame(frame); }

  /* compile off the main thread where the browser can, then draw the first frame */
  applyLight();
  if (opt.debug) window.__gdRing = { U, get pour() { return pour; } };
  const ready = renderer.compileAsync(scene, camera).catch(() => {}).then(() => { if (!running) return; built = true; need = true; kick(); });

  return {
    ready,
    setMetal(k, instant) {
      if (!METAL[k] || k === metalKey) return; metalKey = k;
      if (pour) { U.uA.value.lerpColors(U.uA.value, U.uB.value, U.uP.value); U.uRA.value = U.uRA.value + (U.uRB.value - U.uRA.value) * U.uP.value; }
      setColor(U.uB.value, k); U.uRB.value = METAL[k].r;
      if (instant || opt.reduced) { U.uA.value.copy(U.uB.value); U.uRA.value = U.uRB.value; U.uP.value = 0; pour = null; need = true; }
      else { U.uP.value = 0; pour = { t0: performance.now(), dur: opt.pourDur || 1100 }; }
      kick();
    },
    setLight(k) { if (!EXPO[k]) return; light = k; applyLight(); kick(); },
    setLightAngle(a) { lightA = a; applyLight(); kick(); },
    setActive(v) { active = v; if (v) { need = true; kick(); } },
    get firstFrame() { return firstAt; },
    dispose() {
      running = false; if (raf) cancelAnimationFrame(raf); ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown); canvas.removeEventListener("pointermove", onMove); canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp); canvas.removeEventListener("lostpointercapture", onUp); canvas.removeEventListener("keydown", onKey);
      bandGeo.dispose(); headGeo.dispose(); sd.geo.dispose(); metal.dispose(); dMat.dispose();
      pool.geometry.dispose(); pool.material.dispose(); shadow.geometry.dispose(); shadow.material.dispose(); poolTex.dispose(); shTex.dispose();
      for (const k in envs) { envs[k].pm.dispose(); envs[k].cubeRT.dispose(); }
      pmrem.dispose(); renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss();
    },
  };
}
