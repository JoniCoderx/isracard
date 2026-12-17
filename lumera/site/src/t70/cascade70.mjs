/* test70: the home's stylesheet without the declarations the cascade proves can never apply (the house, 17 Dec 2026:
   "Consolidate the accumulated CSS from test13–test69. Remove proven redundant overrides, obsolete rules, duplicate
   declarations … Do not blindly remove CSS based on coverage alone.")
   Nothing here looks at which elements are on the page. A declaration L is removed only when another declaration W
   wins over it on every element and in every browser where L could apply:
   - same property (exact name; a shorthand and its longhands are never compared), and every selector of L's rule
     appears, written identically, in W's rule (same elements, same specificity);
   - W wins the cascade: W is !important and L is not, or both are alike and W comes later;
   - W applies whenever L does: W's @media/@supports/@container conditions are a leading part of L's (W unconditional,
     or the same conditions);
   - W is certainly valid wherever L is read, so L is not a fallback: W has L's exact value, or W's value is accepted
     by Chromium (valid70.json, made by a browser, kept in the repository so every build decides the same) and uses
     nothing that some browsers this site supports may not know (newer viewport and container units, newer colour
     functions, and so on), or W is a custom property (always valid, unless registered with @property).
   Rules inside @keyframes, @font-face, @property and any other at-rule are left exactly as they are. A rule left with no
   declarations is removed (and an @media left empty). The order of everything that remains is unchanged. */
import fs from "node:fs";
import path from "node:path";

const RISKY = /\b\d*\.?\d+(svh|lvh|dvh|svw|lvw|dvw|svi|lvi|dvi|svb|lvb|dvb|vi|vb|cqw|cqh|cqi|cqb|cqmin|cqmax|lh|rlh|ic|cap|rcap|rch|rex|ric)\b|color-mix\(|oklch\(|oklab\(|\blab\(|\blch\(|light-dark\(|\bround\(|\bmod\(|\brem\(|\b(sin|cos|tan|asin|acos|atan|atan2|pow|sqrt|hypot|log|exp|abs|sign)\(|anchor|\bstretch\b|\bclip\b|\bbalance\b|\bpretty\b|-webkit-fill-available|\bcontents\b|\bsubgrid\b|\bmasonry\b|from\s+(rgb|hsl|var)|\bcontext-fill\b/i;
const COND = /^(media|supports|container)$/i;

export function consolidate(parts, { postcss, validFile }) {
  const valid = fs.existsSync(validFile) ? JSON.parse(fs.readFileSync(validFile, "utf8")) : {};
  const roots = parts.map(css => postcss.parse(css));
  const registered = new Set(); roots.forEach(r => r.walkAtRules(/^property$/i, a => registered.add(a.params.trim())));
  const norm = s => s.replace(/\s+/g, " ").trim();
  /* every declaration of every plain style rule, in cascade order */
  const D = []; let order = 0;
  roots.forEach(root => root.walkRules(rule => {
    const ctx = []; let p = rule.parent, plain = true;
    while (p && p.type !== "root") { if (p.type === "atrule" && COND.test(p.name)) ctx.unshift(p.name.toLowerCase() + " " + norm(p.params)); else plain = false; p = p.parent; }
    if (!plain) return;
    const sels = rule.selectors.map(norm);
    rule.each(n => { if (n.type !== "decl") return; const prop = n.prop.startsWith("--") ? n.prop : n.prop.toLowerCase();
      D.push({ n, rule, prop, value: n.value.trim(), imp: !!n.important, order: order++, ctx, sels }); });
  }));
  /* by property and selector: the declarations that could win over another */
  const by = new Map(); for (const d of D) for (const s of d.sels) { const k = d.prop + "\u0000" + s; if (!by.has(k)) by.set(k, []); by.get(k).push(d); }
  const need = new Set();
  const sure = (w, l) => { if (w.value === l.value) return true;
    if (w.prop.startsWith("--")) return !registered.has(w.prop);
    if (RISKY.test(w.value)) return false;
    const k = w.prop + ":" + w.value; if (!(k in valid)) { need.add(k); return false; } return valid[k] === true; };
  const beats = (w, l) => (w.imp && !l.imp) || (w.imp === l.imp && w.order > l.order);
  const covers = (w, l) => w.ctx.length <= l.ctx.length && w.ctx.every((c, i) => c === l.ctx[i]);
  let removed = 0;
  for (const l of D) {
    const dead = l.sels.every(s => (by.get(l.prop + "\u0000" + s) || []).some(w => w !== l && beats(w, l) && covers(w, l) && sure(w, l)));
    if (dead) { l.dead = true; removed++; } }
  for (const l of D) if (l.dead) l.n.remove();
  let rulesOut = 0;
  roots.forEach(root => { root.walkRules(r => { if (!r.nodes.length && !(r.parent && r.parent.type === "atrule" && /keyframes/i.test(r.parent.name))) { r.remove(); rulesOut++; } });
    let again = true; while (again) { again = false; root.walkAtRules(a => { if (a.nodes && !a.nodes.length && COND.test(a.name)) { a.remove(); again = true; } }); } });
  return { parts: roots.map(r => r.toString()), removed, total: D.length, rulesOut, need: [...need] };
}
