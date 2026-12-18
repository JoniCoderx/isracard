/* /test71/: test70 (its CSS consolidation and the WebGL probe left out) with the hidden old builder taken out
   (src/t71/old71.mjs; the dependency map is in src/t71/README.md). Built from the same two home pages test69 has
   before its CSS split; test69's and test70's files are not touched. The inner pages are test69's, shared. */
import fs from "node:fs";
import path from "node:path";
import { has69 } from "../t69/has69.mjs";
import { crit70 } from "../t70/crit70.mjs";
import { consolidate } from "../t70/cascade70.mjs";
import { dropSection, s1copy, dropS7, dropOldRules, loadAcorn, chipLabels } from "./old71.mjs";

export async function preview71({ hEn, hHe, outDir, root }) {
  const sub = "test71", dir = path.join(outDir, sub); fs.mkdirSync(dir, { recursive: true });
  await loadAcorn(root);
  const postcss = (await import(path.join(root, "..", "node_modules", "postcss", "lib", "postcss.js"))).default;
  const validFile = new URL("../t70/valid70.json", import.meta.url).pathname;
  const self = x => x.replace(/window\.__route="test69\//, 'window.__route="test71/').replace(/(["'])test69\/((?:he\/)?(?:#[^"']*)?)\1/g, "$1test71/$2$1");
  const OLD = !process.env.T71_KEEPOLD;
  /* test70's two steps */
  const probe = x => { const a = 'else { var tc = document.createElement("canvas"); if (!(tc.getContext("webgl2") || tc.getContext("webgl"))) fallback(); }';
    if (x.split(a).length !== 2) throw new Error("test71: the WebGL probe was not found"); return x.replace(a, ""); };
  const css = parts => { let r = parts, oldOut = 0;
    if (OLD) { const o = dropOldRules(r, postcss); r = o.parts; oldOut = o.out; }
    const before = r.reduce((a, p) => a + p.length, 0); const c = consolidate(r, { postcss, validFile }); const after = c.parts.reduce((a, p) => a + p.length, 0);
    console.log(`test71: ${oldOut} rules of the old builder; ${c.removed} declarations never apply, ${c.rulesOut} rules left empty; CSS → ${(after / 1024) | 0} KB` + (c.need.length ? `; ${c.need.length} values not checked (kept)` : ""));
    return c.parts; };
  const page = async (x, out) => {
    x = probe(self(x));
    const hx = has69(x); let y = hx.h;
    if (OLD) { const labels = chipLabels(y); y = dropSection(y); y = s1copy(y, { outDir, root, sub, labels }); y = dropS7(y); }
    y = (await crit70(y, { outDir, root, dir, sub, mode: "body", rewrite: hx.rewrite, css, prefix: "site71" })).h;
    fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, y); };
  await page(hEn, path.join(dir, "index.html"));
  await page(hHe, path.join(dir, "he", "index.html"));
  console.log("preview written: test71 (home, English and Hebrew)");
}
