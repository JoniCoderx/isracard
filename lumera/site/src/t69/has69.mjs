/* :has() on the page's outer elements (the house, 17 Dec 2026: "investigate … rendering and main-thread bottlenecks
   using performance traces"). A rule such as body:has(.x) makes the browser re-check the whole page whenever anything
   inside it is added, removed or re-classed, and re-style what it re-checks. On the /test69/ home that happened on
   almost every frame of the first seconds (the hidden old builder and the opening's scripts keep changing the page):
   with these rules, 2.2–2.6 s of style work in the first 5 s of a phone load (4x CPU); without them, 0.7–1.1 s.
   Each is replaced by something that styles exactly the same elements in the same way:
   - body:has(.doc), html:has(.doc), body:has(.dpage), html:has(.dpage): the document pages' background; nothing on the
     home is, or is ever made, .doc or .dpage (checked: no such class in its markup or scripts), so on the home they can
     never match and are left out of the home's own stylesheet (the bundle, used by the document pages, keeps them);
   - html body:has(#pan54.lit) #fab (the floating button steps aside during the panther scene): the button gets the
     class p69lit while #pan54 is .lit, set in the same moment by a MutationObserver; same specificity, same place;
   - html body section:has(.chap) …: .chap is in the markup once and never added by a script, so the sections that
     hold it are marked chap69 when the page is built; same specificity, same place.
   Only the home's stylesheet (written by crit69) is rewritten; the rewrite fails the build if a rule is not found or
   one of these :has() is left. */
export function has69(h) {
  const at = h.split('class="chap"').length - 1;
  if (at !== 1) throw new Error("has69: expected 1 .chap, found " + at);
  const i = h.indexOf('class="chap"'), open = [];
  for (const m of h.slice(0, i).matchAll(/<section\b[^>]*>|<\/section>/g)) if (m[0][1] === "/") open.pop(); else open.push(m.index);
  if (!open.length) throw new Error("has69: .chap is in no section");
  for (const s of open.reverse()) { const tag = h.slice(s, h.indexOf(">", s) + 1);
    const t2 = /\bclass="/.test(tag) ? tag.replace(/\bclass="/, 'class="chap69 ') : tag.replace("<section", '<section class="chap69"');
    h = h.slice(0, s) + t2 + h.slice(s + tag.length); }
  h = h.replace("</body>", `<script>(function(){var s=document.getElementById("pan54"),f=document.getElementById("fab");if(!s||!f)return;var u=function(){f.classList.toggle("p69lit",s.classList.contains("lit"))};new MutationObserver(u).observe(s,{attributes:true,attributeFilter:["class"]});u()})();</script></body>`);
  const hit = { gone: 0, fab: 0, chap: 0 };
  /* top-level commas only (a selector can hold :is(a, b)) */
  const list = s => { const out = []; let d = 0, b = 0; for (let k = 0; k < s.length; k++) { const c = s[k]; if (c === "(") d++; else if (c === ")") d--; else if (c === "," && !d) { out.push(s.slice(b, k)); b = k + 1; } } out.push(s.slice(b)); return out; };
  const css = src => src.replace(/([^{}]+)\{([^{}]*)\}/g, (m, sel, body) => {
    if (!sel.includes(":has(")) return m;
    const keep = list(sel).filter(x => { if (/^\s*(body|html):has\(\.(doc|dpage)\)\s*$/.test(x)) { hit.gone++; return false; } return true; })
      .map(x => { if (/^\s*html body:has\(#pan54\.lit\) #fab\s*$/.test(x)) { hit.fab++; return "html body #fab#fab.p69lit"; }
        if (x.includes("section:has(.chap)")) { hit.chap++; return x.replace("section:has(.chap)", "section.chap69"); } return x; });
    return keep.length ? keep.join(",") + "{" + body + "}" : ""; });
  const done = all => { if (hit.gone < 4 || !hit.fab || !hit.chap) throw new Error("has69: rules not found " + JSON.stringify(hit));
    const left = all.match(/(^|[\s,}>])(html|body|section):has\(/g); if (left) throw new Error("has69: left " + left.join(" ")); };
  return { h, rewrite: { css, done } };
}
