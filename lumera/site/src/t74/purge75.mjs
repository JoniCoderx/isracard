/* the home page's style sheets were gathered over seventy versions, and most of their rules speak of things that are no longer on it. A rule stays if
   every class and id it names is written anywhere in the page or in any script the page can load, as a word or as the end or beginning of one
   that a script puts together (an id: only if some element is really given it); everything else is left out. Values and order never change, so what is on the page looks exactly as it did */
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
const postcss = createRequire(new URL("../../../package.json", import.meta.url))("postcss");
/* the classes and ids a selector needs in order to match; what stands inside :not(), :is() or :where() is not needed */
const needs = s => { let d = 0, o = ""; for (const c of s) { if (c === "(") d++; if (!d) o += c; if (c === ")") d--; } return [...o.replace(/\[[^\]]*\]/g, "").matchAll(/([.#])((?:[\w-]|[^\x00-\x7f]|\\.)+)/g)].map(m => (m[1] === "#" ? "#" : "") + m[2].replace(/\\/g, "")); };
export function words(texts) { const w = new Set(), made = new Set(); for (const t of texts) { for (const m of t.matchAll(/\bid\s*[=:]\s*\\?["'`]?([\w-]+)|["'`]id["'`]\s*,\s*["'`]([\w-]+)/g)) w.add("#" + (m[1] || m[2])); for (const m of t.matchAll(/[\w-]*[A-Za-z_][\w-]*/g)) w.add(m[0]);
    /* "g" + n, `s-${k}`: the written part of a name that is finished while the page runs */
    for (const m of t.matchAll(/(["'`\s])([A-Za-z][\w-]*)(?:["'`]\s*\+|\$\{)/g)) if (m[2].length > 1 || /["'`]/.test(m[1])) made.add(m[2]); } return { w, made: [...made].filter(p => p.length > 1) }; }
export function purge(css, { w, made }) { const known = new Map(), has = t => { if (!known.has(t)) known.set(t, w.has(t) || made.some(p => t.replace("#", "").startsWith(p) && t.length - p.length < (p.endsWith("-") ? 30 : 6))); return known.get(t); }, root = postcss.parse(css);
  root.walkRules(r => { if (r.parent.type === "atrule" && /keyframes$/.test(r.parent.name)) return; const s = r.selectors.filter(q => needs(q).every(has)); if (!s.length) r.remove(); else if (s.length < r.selectors.length) r.selectors = s; });
  /* films of movement nobody plays any more, and empty shells */
  const text = root.toString(); root.walkAtRules(/keyframes$/, a => { const n = a.params.replace(/["']/g, ""); if (!w.has(n) && !new RegExp(`animation[\\w-]*:[^;}]*(?:^|[\\s,:])${n.replace(/[$.]/g, "\\$&")}(?:[\\s,;}!]|$)`).test(text)) a.remove(); });
  let again = 1; while (again) { again = 0; root.walkAtRules(a => { if (a.nodes && !a.nodes.length && !/^layer$/.test(a.name)) { a.remove(); again = 1; } }); }
  root.walkComments(c => c.remove()); return root.toString(); }

/* the home pages, once everything they load is written: their long shared sheet becomes a shorter one of their own (test74/home75.<mark>.css) */
export function lighten(outDir) { const PUB = new URL("../../public", import.meta.url).pathname, said = [];
  for (const l of ["", "he/", "ar/"]) { const f = path.join(outDir, "test75", l, "index.html"); if (!fs.existsSync(f)) continue; let x = fs.readFileSync(f, "utf8"); const seen = new Map(), JS = /["'`]((?:\.\.?\/)*[\w./-]+\.m?js)(?:\?[^"'`]*)?["'`]/g;
    const add = (u, from) => { for (const p of [path.posix.join(from, u), u.replace(/^(?:\.\.?\/)+/, "")]) { if (seen.has(p)) return; if (/^vendor/.test(p)) return; for (const b of [outDir, PUB]) { const g = path.join(b, p); if (!p.startsWith("..") && fs.existsSync(g)) { const t = fs.readFileSync(g, "utf8"); seen.set(p, t); for (const m of t.matchAll(JS)) add(m[1], path.posix.dirname(p)); return; } } } };
    for (const m of x.matchAll(JS)) add(m[1], ".");
    const link = x.match(/<link rel="stylesheet" href="(test73\/((?:ar\/)?)site73\.\w+\.css)">/); if (!link) throw new Error("purge75: the home's sheet"); if (seen.size < 15) throw new Error("purge75: the home's scripts");
    const W = words([x.replace(/<style\b[\s\S]*?<\/style>/g, ""), ...seen.values()]), was = fs.readFileSync(path.join(outDir, link[1]), "utf8"), css = purge(was, W), name = `test74/${link[2]}home75.${createHash("md5").update(css).digest("hex").slice(0, 10)}.css`;
    fs.mkdirSync(path.dirname(path.join(outDir, name)), { recursive: true }); fs.writeFileSync(path.join(outDir, name), css); const n = x.length;
    x = x.replace(link[1], name).replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/g, (m, a, b, c) => a + purge(b, W) + c); fs.writeFileSync(f, x); said.push(`${was.length >> 10}+${n >> 10} -> ${css.length >> 10}+${x.length >> 10} KB`); }
  return said; }
