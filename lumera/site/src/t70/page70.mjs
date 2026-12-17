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
