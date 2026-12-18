/* /test70/: the test69 home (English and Hebrew), the same page with a cleaner, faster build (the house, 17 Dec 2026:
   "Create test70 as an isolated performance optimisation version based on test69. Preserve test69 exactly as it is.
   Same website, same appearance, same behaviour, significantly cleaner and faster architecture.")
   It is given the two home pages as test69 has them just before its CSS split (hEn, hHe), so everything test69 does
   is kept, and test69's own files are never written. Only the home moves: its links to itself (the page, its Hebrew
   twin, #build) point to /test70/; every inner page (catalogue, pieces, about, guide, designer) is test69's, shared.
   Each change is its own step, switched off by its env flag to measure it against test69. */
import fs from "node:fs";
import path from "node:path";
import { has69 } from "../t69/has69.mjs";
import { crit70 } from "./crit70.mjs";
import { consolidate } from "./cascade70.mjs";

export async function preview70({ hEn, hHe, outDir, root }) {
  const dir = path.join(outDir, "test70"); fs.mkdirSync(dir, { recursive: true });
  /* the page's links to itself */
  const self = x => x.replace(/window\.__route="test69\//, 'window.__route="test70/').replace(/(["'])test69\/((?:he\/)?(?:#[^"']*)?)\1/g, "$1test70/$2$1");
  const steps = [];
  /* 1: the WebGL probe (src/t31/build31.js) made a whole WebGL context at DOMContentLoaded only to see that one could
     be made, and never released it: 9–17 ms inside the page's longest DOMContentLoaded task (phone, 4x CPU), and a
     GPU context held for nothing. The builder makes its own context when it wakes, and when that fails it already
     shows the same fallback (design21.js sets d21fail, which build31.js watches), so the probe is left out; the
     check that WebGL exists at all stays. (It is not the cause of the ~400 ms "Commit" Lighthouse counts: that one
     stays without the probe, without canvases, video, images or CSS filters; see the report.) */
  /* 3 (measured and dropped): asking for the hero film one frame after the first paint did not move it after the
     largest paint (the headline's entrance paints later), so Lighthouse's LCP did not change (5 live runs each); starting
     it later still would show the film later to real readers, so test70 starts it as test69 does. */
  /* 4 (measured and dropped): running the builder's code (three.js and its addons) only when the reader comes near,
     instead of at load, did not lower Lighthouse's TBT (5 live runs each) and, on a phone trace (4x CPU, 5 pairs),
     made the load slightly busier (fetching and compiling it after load) and the studio a little later to be ready,
     so test70 loads it as test69 does (commit b7ecede has the attempt). */
  if (!process.env.T70_PROBE) steps.push(x => { const a = 'else { var tc = document.createElement("canvas"); if (!(tc.getContext("webgl2") || tc.getContext("webgl"))) fallback(); }';
    const k = x.split(a).length - 1; if (k !== 1) throw new Error("test70: the WebGL probe was not found (" + k + ")"); return x.replace(a, ""); });
  /* 2: the consolidation (cascade70), on all the home's rules in their order */
  const postcss = (await import(path.join(root, "..", "node_modules", "postcss", "lib", "postcss.js"))).default;
  const validFile = new URL("./valid70.json", import.meta.url).pathname;
  const cascade = parts => { const before = parts.reduce((a, p) => a + p.length, 0); const r = consolidate(parts, { postcss, validFile });
    const after = r.parts.reduce((a, p) => a + p.length, 0);
    console.log(`test70: ${r.removed} of ${r.total} declarations never apply, ${r.rulesOut} rules left empty; CSS ${(before / 1024) | 0} KB → ${(after / 1024) | 0} KB` + (r.need.length ? `; ${r.need.length} values not yet checked (kept)` : ""));
    if (process.env.T70_NEED) fs.writeFileSync(process.env.T70_NEED, JSON.stringify(r.need));
    return r.parts; };
  const page = async (x, out) => {
    x = self(x); for (const s of steps) x = await s(x);
    const hx = has69(x);
    x = (await crit70(hx.h, { outDir, root, dir, sub: "test70", mode: "body", rewrite: hx.rewrite, css: process.env.T70_NOCASCADE ? null : cascade })).h;
    fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, x); };
  await page(hEn, path.join(dir, "index.html"));
  await page(hHe, path.join(dir, "he", "index.html"));
  console.log("preview written: test70 (home, English and Hebrew)");
}
