/* /test71/: test70 (its CSS consolidation and the WebGL probe left out) with the hidden old builder taken out
   (src/t71/old71.mjs; the dependency map is in src/t71/README.md). Built from the same two home pages test69 has
   before its CSS split; test69's and test70's files are not touched. The inner pages are test69's, shared. */
import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";
import { has69 } from "../t69/has69.mjs";
import { crit70 } from "../t70/crit70.mjs";
import { consolidate } from "../t70/cascade70.mjs";
import { dropSection, s1copy, dropS7, dropOldRules, loadAcorn, chipLabels } from "./old71.mjs";

export async function preview71({ hEn, hHe, outDir, root }) { return buildHome({ hEn, hHe, outDir, root, sub: "test71", prefix: "site71" }); }
/* test72 (src/t72) builds on this with its own steps: s1Extra (a change to the s1 copy), htmlExtra (to the page, after
   the old builder is out), cssExtra (to the rules, after the consolidation) */
export async function buildHome({ hEn, hHe, outDir, root, sub, prefix, s1Extra = null, htmlExtra = null, cssExtra = null }) {
  const dir = path.join(outDir, sub); fs.mkdirSync(dir, { recursive: true });
  await loadAcorn(root);
  const postcss = (await import(path.join(root, "..", "node_modules", "postcss", "lib", "postcss.js"))).default;
  const validFile = new URL("../t70/valid70.json", import.meta.url).pathname;
  const self = x => x.replace(/window\.__route="test69\//, `window.__route="${sub}/`).replace(/(["'])test69\/((?:he\/)?(?:#[^"']*)?)\1/g, `$1${sub}/$2$1`);
  const OLD = !process.env.T71_KEEPOLD;
  /* test70's two steps */
  const probe = x => { const a = 'else { var tc = document.createElement("canvas"); if (!(tc.getContext("webgl2") || tc.getContext("webgl"))) fallback(); }';
    if (x.split(a).length !== 2) throw new Error(sub + ": the WebGL probe was not found"); return x.replace(a, ""); };
  const css = parts => { let r = parts, oldOut = 0;
    if (OLD) { const o = dropOldRules(r, postcss); r = o.parts; oldOut = o.out; }
    const before = r.reduce((a, p) => a + p.length, 0); const c = consolidate(r, { postcss, validFile }); const after = c.parts.reduce((a, p) => a + p.length, 0);
    if (cssExtra) c.parts = cssExtra(c.parts);
    console.log(`${sub}: ${oldOut} rules of the old builder; ${c.removed} declarations never apply, ${c.rulesOut} rules left empty; CSS → ${(after / 1024) | 0} KB` + (c.need.length ? `; ${c.need.length} values not checked (kept)` : ""));
    return c.parts; };
  /* the large scripts after the hero (the first screen's stylesheet link marks it) as files of their own, each where it
     was, without async or defer: the same order and the same moment of running (a script after a stylesheet waits for
     it, inline or not), a smaller document to fetch before anything is painted, and files a return visit has cached */
  const external = h => { const mark = h.indexOf(`<link rel="stylesheet" href="${sub}/${prefix}.`); if (mark < 0) throw new Error("test71: the stylesheet link was not found");
    let n = 0, bytes = 0; const head = h.slice(0, mark), tail = h.slice(mark).replace(/<script>([\s\S]*?)<\/script>/g, (m, js) => {
      if (js.length < 8000 || /document\.currentScript|document\.write/.test(js)) return m;
      /* import("./x") resolves from the script's own address in a file, from the page's <base> inline: kept as it was */
      js = js.replace(/import\(\s*(["'])(\.{1,2}\/[^"']+)\1\s*\)/g, (m, q, u) => `import(new URL(${q}${u}${q}, document.baseURI).href)`);
      if (/import\(\s*["'](?!https?:)/.test(js)) throw new Error("test71: a relative import() left in a moved script");
      const name = `x71.${crypto.createHash("sha256").update(js).digest("hex").slice(0, 10)}.js`; fs.writeFileSync(path.join(dir, name), js); n++; bytes += js.length;
      return `<script src="${sub}/${name}"></script>`; });
    console.log(`${sub}: ${n} scripts (${(bytes / 1024) | 0} KB) moved out of the page into files`); return head + tail; };
  const page = async (x, out) => {
    x = probe(self(x));
    const hx = has69(x); let y = hx.h;
    if (OLD) { const labels = chipLabels(y); y = dropSection(y); y = s1copy(y, { outDir, root, sub, labels, extra: s1Extra }); y = dropS7(y); }
    if (htmlExtra) y = await htmlExtra(y, out);
    y = (await crit70(y, { outDir, root, dir, sub, mode: "body", rewrite: hx.rewrite, css, prefix })).h;
    if (!process.env.T71_INLINE) y = external(y);
    fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, y); };
  await page(hEn, path.join(dir, "index.html"));
  await page(hHe, path.join(dir, "he", "index.html"));
  console.log(`preview written: ${sub} (home, English and Hebrew)`);
}
