/* test70: a copy of src/t69/crit69.mjs (test69 keeps its own, untouched), for the /test70/ home; its additions: the
   folder (sub), and css(parts), the consolidation (cascade70), run on all the home's rules in their order.
   The /test69/ home's CSS (the house, 17 Dec 2026: "externalize the CSS with proper caching, versioning and minimal
   critical inline CSS; preserve cascade order, prevent FOUC"). About 1 MB of CSS reached the reader before anything
   could be drawn: the site bundle (assets/silavu.*.css, render-blocking) and 580 KB of rules written into the head.
   - the whole of it, in its original order (bundle first, then every head rule), becomes one file,
     test69/site70.<hash>.css: cached for good, its name changing whenever its content does;
   - the head keeps only the rules that style the first screen (crit69.json: the selectors that match anything on the
     first screen, fixed or sticky, or an ancestor of those, measured in a browser at six sizes in both languages),
     plus every @font-face, @keyframes and @property, in their original order;
   - the full file is linked right after the hero (a stylesheet in the body holds back only what comes after it, and
     every script after it waits for it), so the first screen is drawn from the inline rules while the rest arrives,
     and no script measures the page before all of its rules are there. Because the full file repeats the inline
     rules in their original order, the cascade once it has loaded is exactly the one before. */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

export async function crit70(h, { outDir, root, dir, sub = "test70", mode = "body", rewrite = null, css = null, prefix = "site70" }) {
  const postcss = (await import(path.join(root, "..", "node_modules", "postcss", "lib", "postcss.js"))).default;
  const needed = new Set(JSON.parse(fs.readFileSync(new URL("../t69/crit69.json", import.meta.url), "utf8")));
  const i1 = h.indexOf("</head>"); let head = h.slice(0, i1); const rest = h.slice(i1);
  const lm = head.match(/<link rel="stylesheet" href="(assets\/silavu\.[0-9a-f]+\.css)">\n?/);
  if (!lm) throw new Error("crit69: the site bundle link was not found");
  const bundleFile = [path.join(outDir, lm[1]), path.join(root, "public", lm[1])].find(f => fs.existsSync(f));
  if (!bundleFile) throw new Error("crit69: " + lm[1] + " not found");
  const styles = [...head.matchAll(/<style[^>]*>([\s\S]*?)<\/style>\n?/g)];
  if (styles.length < 5) throw new Error("crit69: head styles not found");
  /* rewrite: the home's own changes to its rules (has69), applied to every part before anything is read from it */
  let parts = [fs.readFileSync(bundleFile, "utf8"), ...styles.map(m => m[1])].map(x => rewrite ? rewrite.css(x) : x);
  if (css) parts = await css(parts);
  /* the file lives in test69/: every relative url() is re-pointed from where its rule used to be read (the bundle in
     assets/, the head rules from the site root, through the page's <base>) */
  const rebase = (css, from) => css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (m, q, u) => {
    if (/^(data:|https?:|\/\/|\/|#|about:|blob:)/i.test(u)) return m;
    const abs = path.posix.normalize(path.posix.join(from, u)); return "url(" + q + path.posix.relative(sub, abs) + q + ")"; });
  const full = [rebase(parts[0], path.posix.dirname(lm[1])), ...parts.slice(1).map(p => rebase(p, "."))].join("\n");
  const parse = css => { for (let t = 0; t < 30; t++) { try { return postcss.parse(css); } catch (e) { if (!e.line) throw e; const L = css.split("\n"); L[e.line - 1] = L[e.line - 1].slice(0, e.column - 1) + " " + L[e.line - 1].slice(e.column); css = L.join("\n"); } } throw new Error("crit69: unparsable CSS"); };
  const used = new Set();
  /* the inline rules are read through the page's <base> (the site root): the bundle's own relative urls (written from
     assets/) are re-pointed from there too */
  const toRoot = (css, from) => css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (m, q, u) => /^(data:|https?:|\/\/|\/|#|about:|blob:)/i.test(u) ? m : "url(" + q + path.posix.normalize(path.posix.join(from, u)) + q + ")");
  parts[0] = toRoot(parts[0], path.posix.dirname(lm[1]));
  const roots = parts.map(css => { const r = parse(css);
    r.walkRules(x => { if (x.parent && x.parent.type === "atrule" && /keyframes/i.test(x.parent.name)) return; const keep = x.selectors.filter(s => needed.has(s.trim()));
      if (!keep.length) { x.remove(); return; } if (keep.length < x.selectors.length) x.selectors = keep;
      x.walkDecls(/^(-webkit-)?animation(-name)?$/, d => d.value.split(/[\s,]+/).forEach(w => used.add(w))); });
    return r; });
  /* custom properties: only those the first screen's rules use (and those they use in turn) stay inline */
  const vars = new Set(), defs = new Map(); const take = v => (v.match(/--[\w-]+/g) || []).forEach(n => vars.add(n));
  roots.forEach(r => r.walkDecls(d => { if (d.prop.startsWith("--")) { (defs.get(d.prop) || defs.set(d.prop, []).get(d.prop)).push(d.value); } else take(d.value); }));
  for (let grew = true; grew;) { grew = false; for (const n of [...vars]) for (const v of defs.get(n) || []) (v.match(/--[\w-]+/g) || []).forEach(m => { if (!vars.has(m)) { vars.add(m); grew = true; } }); }
  roots.forEach(r => r.walkDecls(/^--/, d => { if (!vars.has(d.prop)) d.remove(); }));
  roots.forEach(r => r.walkRules(x => { if (!x.nodes.length) x.remove(); }));
  /* only the keyframes the first screen's rules name */
  const crit = roots.map(r => { r.walkAtRules(/keyframes$/i, a => { if (!used.has(a.params.trim())) a.remove(); });
    r.walkAtRules(a => { if (a.nodes && !a.nodes.length && /media|supports|container|layer/i.test(a.name)) a.remove(); });
    r.walkComments(c => c.remove()); return r.toString(); }).join("\n");
  if (rewrite) rewrite.done(full);
  const hash = crypto.createHash("sha256").update(full).digest("hex").slice(0, 10);
  const name = `${prefix}.${hash}.css`; fs.writeFileSync(path.join(dir, name), full);
  head = head.replace(lm[0], "");
  let first = true; head = head.replace(/<style[^>]*>[\s\S]*?<\/style>\n?/g, () => { if (!first) return ""; first = false; return "<style>" + crit + "</style>\n"; });
  const href = (/<base href="(\.\.\/)+">/.test(h) ? sub + "/" : "") + name;
  let out = head + rest;
  /* a url() set from a script into a custom property is read where the property is used, now the external file:
     written absolute, so it still finds the image */
  const cu = '"url(cuts13/" + cut + "-240.webp)"';
  if (out.split(cu).length !== 2) throw new Error("crit69: the cut-image custom property was not found");
  out = out.replace(cu, '"url(" + new URL("cuts13/" + cut + "-240.webp", document.baseURI).href + ")"');
  if (mode === "preload") out = out.replace("</head>", `<link rel="preload" as="style" href="${href}" onload="this.onload=null;this.rel='stylesheet'"><noscript><link rel="stylesheet" href="${href}"></noscript>\n</head>`);
  else { const he = out.indexOf("</section>", out.indexOf('id="hero"')); if (he < 0) throw new Error("crit69: hero not found");
    /* the opening's own entrance (header, the line under it, the headline) starts as soon as the hero is there, as the
       page's script would start it a moment later; the same classes, the same transitions */
    const early = `<script>(function(){var h=document.getElementById("header"),w=document.getElementById("where");if(h)h.classList.add("show");if(w)w.classList.add("show");[].forEach.call(document.querySelectorAll(".late"),function(e){e.classList.add("in")})})();</script>`;
    out = out.slice(0, he + 10) + `\n${early}\n<link rel="stylesheet" href="${href}">` + out.slice(he + 10); }
  console.log(`${sub}: CSS ${(full.length / 1024) | 0} KB to ${name}; ${(crit.length / 1024) | 0} KB kept inline for the first screen`);
  return { h: out, name, href };
}
