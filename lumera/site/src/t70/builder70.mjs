/* test70: the builder's code is evaluated when it is about to be needed, not while the page loads.
   In test69, d69/design21.js imports d68/engine.js and d68/ui.js, and with them three.js and eight of its addons (from
   the CDN): all of it was downloaded AND run at page load, although the studio itself is built only when the reader
   comes near (Lighthouse phone trace: a 174 ms module task, unthrottled, the second longest of the load).
   d70/design21.js is the same file with those two imports made dynamic:
   - the files are still fetched early (module preloads added once the page has loaded and the browser is idle), so
     nothing waits for the network later, but nothing of them runs yet;
   - they run when the reader is within about three screens AND has paused scrolling (the same rule the studio already
     follows for being built, one step earlier), or at once when the studio is asked for (a link to #build, a touch,
     the page opened on #build), and start() waits for them before building, so the studio is unchanged.
   Nothing else in the file changes. */
import fs from "node:fs";
import path from "node:path";

export function builder70(h, outDir, root) {
  const src = [path.join(outDir, "d69", "design21.js"), path.join(root, "public", "d69", "design21.js")].find(f => fs.existsSync(f));
  if (!src) throw new Error("builder70: d69/design21.js not found");
  let s = fs.readFileSync(src, "utf8");
  const must = (a, b) => { const k = s.split(a).length - 1; if (k !== 1) throw new Error("builder70: expected 1 of " + a.slice(0, 60) + ", found " + k); s = s.replace(a, b); };
  must('import { createStudio, layout, CUTS, METALS, CUT_INFO } from "../d68/engine.js";\n', "");
  must('import { T, fmt, onLang, followDocLang, cutIcon, cutName, metalName, metalShort, seg, watchPanel } from "../d68/ui.js";\n',
    `/* test70: the studio's code, loaded on demand (see src/t70/builder70.mjs) */
let createStudio, layout, CUTS, METALS, CUT_INFO, fmt, onLang, followDocLang, cutIcon, cutName, metalName, metalShort, seg, watchPanel;
let T = (en, he) => (document.documentElement.lang === "he" ? he : en);
let libP = null;
const lib = () => libP || (libP = Promise.all([import("../d68/engine.js"), import("../d68/ui.js")]).then(([e, u]) => {
  ({ createStudio, layout, CUTS, METALS, CUT_INFO } = e); ({ T, fmt, onLang, followDocLang, cutIcon, cutName, metalName, metalShort, seg, watchPanel } = u); }));
`);
  must("async function start() {\n  try {\n", "async function start() {\n  try {\nawait lib();\n");
  /* one step before the studio's own rule: near = three screens, after a pause in the scroll */
  must("/* wake when near, after the reader pauses */", `/* test70: the studio's code runs a step before the studio is built: within about three screens, once the reader pauses */
if (sec) { let t2 = 0, n2 = false, io2 = null; const ric = window.requestIdleCallback || ((f) => setTimeout(f, 50));
  const g2 = () => { clearTimeout(t2); if (!n2 || libP) return; t2 = setTimeout(() => { if (n2 && !libP) ric(() => { lib(); if (io2) io2.disconnect(); removeEventListener("scroll", g2); }, { timeout: 600 }); }, 300); };
  io2 = new IntersectionObserver((es) => { n2 = es.some((e) => e.isIntersecting); g2(); }, { rootMargin: Math.round(innerHeight * 3) + "px 0px" });
  io2.observe(sec); addEventListener("scroll", g2, { passive: true }); }
/* wake when near, after the reader pauses */`);
  const out = path.join(outDir, "d70"); fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(path.join(out, "design21.js"), s);
  /* the files fetched (not run) once the page has loaded: the module graph as the import map resolves it */
  const map = JSON.parse((h.match(/<script type="importmap">([\s\S]*?)<\/script>/) || [])[1] || "{}").imports || {};
  const eng = fs.readFileSync([path.join(outDir, "d68", "engine.js"), path.join(root, "public", "d68", "engine.js")].find(f => fs.existsSync(f)), "utf8");
  const deps = [...eng.matchAll(/^import[^;]*?from\s*"([^"]+)"/gm)].map(m => m[1]).map(x => map[x] || (Object.keys(map).find(k => k.endsWith("/") && x.startsWith(k)) ? map[Object.keys(map).find(k => k.endsWith("/") && x.startsWith(k))] + x.slice(Object.keys(map).find(k => k.endsWith("/") && x.startsWith(k)).length) : null)).filter(Boolean);
  const pre = ["d68/engine.js", "d68/ui.js", ...deps];
  const tag = `<script>addEventListener("load",function(){(window.requestIdleCallback||function(f){setTimeout(f,200)})(function(){${JSON.stringify(pre)}.forEach(function(u){var l=document.createElement("link");l.rel="modulepreload";l.href=u;if(/^https?:/.test(u))l.crossOrigin="anonymous";document.head.appendChild(l)})},{timeout:3000})},{once:true});</script>`;
  /* a page opened on the studio (#build, ?wrist=) wants it at once: there the files are asked for from the head, as
     early as the static imports used to be */
  const early = `<script>(function(){if(location.hash!=="#build"&&!/[?&]wrist=/.test(location.search))return;${JSON.stringify(pre)}.forEach(function(u){var l=document.createElement("link");l.rel="modulepreload";l.href=u;if(/^https?:/.test(u))l.crossOrigin="anonymous";document.head.appendChild(l)})})();</script>`;
  const im = h.match(/<script type="importmap">[\s\S]*?<\/script>/); if (!im) throw new Error("builder70: no import map");
  h = h.replace(im[0], im[0] + early);
  const a = '<script type="module" src="d69/design21.js">';
  if (h.split(a).length !== 2) throw new Error("builder70: the builder's script tag was not found");
  return h.replace(a, tag + '<script type="module" src="d70/design21.js">');
}
