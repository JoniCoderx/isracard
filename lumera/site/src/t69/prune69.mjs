/* The /test69/ home is 1.3 MB of HTML, most of it the CSS and scripts carried from earlier tests (the house, 17 Dec
   2026: "investigate the 1.3MB homepage HTML and safely optimise redundant code without visual regressions").
   Only what can be shown to do nothing is removed:
   - CSS comments, and the spaces the stylesheet does not need;
   - CSS rules that can never match: every selector of the rule names a class or id that appears nowhere in the page's
     markup and nowhere in any script the page runs (the inline ones, assets/, d68/, t68/ and what they import),
     not even as the stem a script could build it from ("v44" + …, "d21-cut-" + …). Three more were checked by hand:
     the builder lab's layouts v44a and v44b and its switch v44sw (the page only ever adds v44c);
   - JS comments (found by a real JavaScript parser, never by a pattern); a line comment leaves its line break, and
     nothing else in a script is touched (strings and templates keep every space).
   The inner pages' chrome is cut from the page before this, so nothing they use is touched. */
import fs from "node:fs";
import path from "node:path";

export async function prune(h, { outDir, root }) {
  const nm = path.join(root, "..", "node_modules");
  const postcss = (await import(path.join(nm, "postcss/lib/postcss.js"))).default;
  const acorn = await import(path.join(nm, "acorn/dist/acorn.mjs"));
  /* every script the page can run */
  let js = [...h.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]).join("\n");
  const seen = new Set(), add = f => { if (seen.has(f) || !fs.existsSync(f)) return; seen.add(f); const t = fs.readFileSync(f, "utf8"); js += "\n" + t;
    for (const m of t.matchAll(/(?:import\s*(?:[^'"]*from\s*)?|import\()\s*["']([^"']+\.m?js)["']/g)) add(path.resolve(path.dirname(f), m[1])); };
  /* every script the page links must be read, from the build or from public/ (on the build server public/ is copied
     after the previews); one that cannot be found stops the trimming rather than guessing */
  const pub = path.join(root, "public");
  for (const m of h.matchAll(/<script[^>]*src="([^"]+)"/g)) { const rel = m[1].replace(/^\//, "").split("?")[0]; if (/^https?:/.test(rel)) continue;
    const f = [path.join(outDir, rel), path.join(pub, rel)].find(x => fs.existsSync(x)); if (!f) { console.warn("test69: not trimmed, script not found: " + rel); return h; } add(f); }
  for (const d of ["assets", "d68", "d69", "t68"]) for (const base of [outDir, pub]) { const D = path.join(base, d); if (fs.existsSync(D)) for (const f of fs.readdirSync(D)) if (/\.m?js$/.test(f)) add(path.join(D, f)); }
  const markup = h.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, "");
  const HAND = new Set(["v44a", "v44b", "v44sw"]);
  const used = tok => { if (HAND.has(tok)) return false; if (markup.includes(tok) || js.includes(tok)) return true;
    const stem = (tok.match(/^[A-Za-z]+\d+/) || [])[0]; if (stem && js.includes(stem)) return true;
    const parts = tok.split(/(?<=[-_])/); for (let k = parts.length - 1; k >= 1; k--) { const pre = parts.slice(0, k).join(""); if (pre.length >= 3 && js.includes(pre)) return true; }
    return false; };
  const deadSel = s => { const s2 = s.replace(/\[[^\]]*\]/g, "").replace(/:not\([^)]*\)/g, "");
    const toks = [...s2.matchAll(/[#.]([A-Za-z][\w-]*)/g)].map(x => x[1]); return toks.some(t => !used(t)); };
  let rulesOut = 0;
  const css = src => {
    let c = src, rootN = null;
    for (let t = 0; t < 20 && !rootN; t++) { try { rootN = postcss.parse(c); } catch (e) { if (!e.line) return src; const L = c.split("\n"); L[e.line - 1] = L[e.line - 1].slice(0, e.column - 1) + " " + L[e.line - 1].slice(e.column); c = L.join("\n"); } }
    if (!rootN) return src;
    rootN.walkComments(n => n.remove());
    rootN.walkRules(r => { if (r.parent && r.parent.type === "atrule" && /keyframes/i.test(r.parent.name)) return; if (r.selectors.every(deadSel)) { r.remove(); rulesOut++; } });
    rootN.walkAtRules(a => { if (a.nodes && !a.nodes.length && /media|supports|container/i.test(a.name)) a.remove(); });
    rootN.walk(n => { if (n.raws) { if ("before" in n.raws) n.raws.before = n.type === "decl" || n.type === "rule" || n.type === "atrule" ? "" : n.raws.before; if ("after" in n.raws) n.raws.after = ""; if (n.type === "decl") n.raws.between = ":"; if (n.type === "rule") n.raws.between = ""; if (n.type === "atrule") { n.raws.afterName = n.params ? " " : ""; n.raws.between = ""; } } });
    rootN.raws.after = "";
    return rootN.toString();
  };
  const script = src => {
    const cuts = [];
    try { acorn.parse(src, { ecmaVersion: "latest", sourceType: "script", allowReturnOutsideFunction: true, onComment: (block, text, start, end) => cuts.push([start, end, block]) }); }
    catch (e) { try { cuts.length = 0; acorn.parse(src, { ecmaVersion: "latest", sourceType: "module", onComment: (block, text, start, end) => cuts.push([start, end, block]) }); } catch (e2) { return src; } }
    let out = "", at = 0; for (const [s, e, block] of cuts) { out += src.slice(at, s) + (block ? (/\n/.test(src.slice(s, e)) ? "\n" : " ") : ""); at = e; }
    return out + src.slice(at);
  };
  const before = h.length;
  h = h.replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/g, (m, a, b, c) => a + css(b) + c)
    .replace(/(<script(?![^>]*src)(?![^>]*type="application\/ld\+json")(?![^>]*type="importmap")[^>]*>)([\s\S]*?)(<\/script>)/g, (m, a, b, c) => a + script(b) + c);
  console.log(`test69: home trimmed ${(before / 1024) | 0} KB → ${(h.length / 1024) | 0} KB (${rulesOut} CSS rules that cannot match removed)`);
  return h;
}
