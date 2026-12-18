/* test71: the hidden old builder (test21's #build-old) taken out of the home (the house, 18 Dec 2026: "Safely remove
   the obsolete hidden builder, including its unused DOM, CSS, JavaScript, listeners and initialization work. Map every
   dependency before removal.")
   What it was: 191 elements in a section that is display:none (perf69), filled further by its scripts, ~1,150 CSS rules
   of its own, and its wiring in s1.js. Nothing visible uses it. The dependency map (src/t71/README.md) found three things
   that read its state and must keep working exactly:
   - the photo try-on (s3.js, opened from the piece window's "Try it on"), which draws window.__lineSpec, computed by
     s1's $e() from window.__build (the default line: round, 6 ct, white gold);
   - the try-on's "send", which writes that line into the enquiry, with its estimate read from #est;
   - the enquiry's "selection" (s1: lt/st/tt), which can show that line.
   So in test71's copy of s1.js the old builder's summary fields (est, sumStones, …) are detached elements, never in the
   page: $e() still writes the same text and the same __lineSpec, and the try-on and the enquiry read the same values.
   What goes: the section itself; s1's wiring of its options (#opts listeners and decoration), of its phone bar
   (#cbar, always display:none) and of its "Reserve" button; the CSS rules that cannot match without its elements (each
   selector needs one of its ids, outside :not/:is/:where); and s7.js, which only draws in #macro, not on this page. */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

export const OLD_IDS = "build-old configure stripwrap bcv stripcv handbar opts lsum est reserve carat sumStones sumOrigin sumMetal sumWrist eachMm stone1 lineLen eachCt eachLbl saveImg sendSpec tryonBtn2".split(" ");
/* the summary fields s1 writes and reads back: kept as detached elements */
const KEEP = ["est", "sumStones", "sumMetal", "sumOrigin", "sumWrist", "eachMm", "eachCt", "eachLbl", "lineLen", "stone1", "carat", "lsum"];

/* the section, by its balanced <section> tags */
export function dropSection(h) {
  const i = h.indexOf('<section id="build-old"'); if (i < 0) throw new Error("old71: #build-old not found");
  const re = /<section\b|<\/section>/g; re.lastIndex = i; let d = 0, m, j = -1;
  while ((m = re.exec(h))) { if (m[0] === "<section") d++; else if (--d === 0) { j = m.index + 10; break; } }
  if (j < 0) throw new Error("old71: #build-old not closed");
  const out = h.slice(0, i) + h.slice(j);
  for (const id of OLD_IDS) if (new RegExp(`\\sid="${id}"`).test(out)) throw new Error("old71: id " + id + " still in the page");
  return out;
}

/* the old builder's option names (EN/HE), read from its buttons before they go: s1's rt() names a choice (the cut in
   the try-on's line, "Round") from those buttons, so test71's copy finds the same names in this table instead */
export function chipLabels(h) {
  const L = {}; for (const m of h.matchAll(/<button([^>]*class="chip[^"]*"[^>]*)>([\s\S]*?)<\/button>/g)) {
    const at = m[1], k = (at.match(/data-k="([^"]+)"/) || [])[1], v = (at.match(/data-v="([^"]+)"/) || [])[1]; if (!k || !v) continue;
    const inner = m[2].match(/<[^>]*data-en="([^"]*)"[^>]*>/), tag = inner ? inner[0] : at;
    const en = (tag.match(/data-en="([^"]*)"/) || [])[1] || m[2].replace(/<[^>]+>/g, "").trim(), he = (tag.match(/data-he="([^"]*)"/) || [])[1] || "";
    L[k + ":" + v] = { en, he }; }
  if (!L["cut:round"]) throw new Error("old71: the option names were not found"); return L;
}

/* test71's s1.js */
export function s1copy(h, { outDir, root, sub, labels, extra = null }) {
  const m = h.match(/<script src="(assets\/s1\.[0-9a-f]+\.js)">/); if (!m) throw new Error("old71: s1.js not linked");
  const f = [path.join(outDir, m[1]), path.join(root, "public", m[1])].find(x => fs.existsSync(x)); if (!f) throw new Error("old71: " + m[1] + " not found");
  let s = fs.readFileSync(f, "utf8");
  const acorn = awaitAcorn(root);
  const must = (a, b) => { const k = s.split(a).length - 1; if (k !== 1) throw new Error("old71: expected 1 of " + a.slice(0, 50) + " in s1, found " + k); s = s.replace(a, b); };
  /* the summary fields, detached */
  must('var i=function(e){return document.getElementById(e)}',
    `var o71=${JSON.stringify(Object.fromEntries(KEEP.map(k => [k, 1])))},d71={},i=function(e){return document.getElementById(e)||(o71[e]?d71[e]||(d71[e]=document.createElement("span")):null)}`);
  /* sub-expressions of a comma sequence, found with a parser and cut with their comma */
  const cutParts = (startsWith, keep) => {
    const ast = acorn.parse(s, { ecmaVersion: "latest" }); let hit = null;
    const visit = n => { if (hit || !n || typeof n.type !== "string") return; if (n.type === "SequenceExpression" && n.expressions.some(e => s.startsWith(startsWith, e.start))) { hit = n; return; }
      for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach(visit); else if (v && typeof v === "object" && v.type) visit(v); } };
    visit(ast); if (!hit) throw new Error("old71: sequence not found: " + startsWith.slice(0, 50));
    const kept = hit.expressions.filter((e, ix) => keep(s.slice(e.start, e.end), ix));
    s = s.slice(0, hit.start) + kept.map(e => s.slice(e.start, e.end)).join(",") + s.slice(hit.end); return hit.expressions.length - kept.length; };
  /* the options' wiring (everything on #opts, its decoration, the #cbar bar): only $e() stays, which computes __lineSpec */
  const a = cutParts('Ge.addEventListener("click",(function(e){var t=e.target.closest(".chip")', t => t === "$e()");
  if (a !== 5) throw new Error("old71: expected 5 parts of the options' wiring, cut " + a);
  /* rt(): the names from the table when the buttons are not there */
  must('if(!n)return String(t);var i=n.querySelector("[data-en]")', `if(!n){var q=${JSON.stringify(labels)}[e+":"+t];return q?"he"===pe?q.he||q.en:Se(q.en)||q.en:String(t)}var i=n.querySelector("[data-en]")`);
  /* the old "Reserve" button */
  const b = cutParts('i("reserve").addEventListener("click"', t => !t.startsWith('i("reserve").addEventListener("click"'));
  if (b !== 1) throw new Error("old71: the Reserve wiring was not cut");
  if (extra) s = extra(s);
  const name = `s1.${crypto.createHash("sha256").update(s).digest("hex").slice(0, 10)}.js`;
  fs.writeFileSync(path.join(outDir, sub, name), s);
  return h.replace(m[0], `<script src="${sub}/${name}">`);
}
let ACORN = null;
function awaitAcorn() { if (!ACORN) throw new Error("old71: acorn not loaded"); return ACORN; }
export async function loadAcorn(root) { ACORN = await import(path.join(root, "..", "node_modules", "acorn", "dist", "acorn.mjs")); }

/* s7.js draws only in #macro, which this page does not have */
export function dropS7(h) {
  if (/id="macro"/.test(h)) throw new Error("old71: #macro is on the page, s7.js is needed");
  const m = h.match(/<script src="assets\/s7\.[0-9a-f]+\.js"><\/script>\n?/); if (!m) throw new Error("old71: s7.js not linked");
  return h.replace(m[0], "");
}

/* CSS rules that need one of the old builder's elements: a selector that names one of its ids outside :not(), :is(),
   :where() (and their -webkit- forms) cannot match once those elements are gone; a rule goes only if every selector
   of its list is such a selector */
export function dropOldRules(parts, postcss) {
  const ids = new Set(OLD_IDS); let out = 0;
  const needs = sel => { let x = sel, prev; do { prev = x; x = x.replace(/:(not|is|where|matches|-webkit-any|-moz-any)\((?:[^()]|\([^()]*\))*\)/g, ""); } while (x !== prev);
    return [...x.matchAll(/#([A-Za-z][\w-]*)/g)].some(m => ids.has(m[1])); };
  const res = parts.map(css => { const r = postcss.parse(css);
    r.walkRules(rule => { if (rule.parent && rule.parent.type === "atrule" && /keyframes/i.test(rule.parent.name)) return; if (rule.selectors.every(needs)) { rule.remove(); out++; } });
    let again = true; while (again) { again = false; r.walkAtRules(a => { if (a.nodes && !a.nodes.length && /^(media|supports|container)$/i.test(a.name)) { a.remove(); again = true; } }); }
    return r.toString(); });
  return { parts: res, out };
}
