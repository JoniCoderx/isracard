/* The shared chrome (header, phone menu, footer) for every /test69/ page, taken from the home page itself at build
   time, so the inner pages can never drift from it again: the markup is cut out of the built home page and the
   styles are every rule of the home page's CSS whose selector names one of the chrome's own classes or ids. */
import postcss from "../../../node_modules/postcss/lib/postcss.js";

const TOK = /(#header\b|#topnav\b|#menuBtn\b|#menuClose\b|#menu\b|#mlist\b|#langBtn\d?\b|#end\b|\.sh\b|\.menubtn\b|\.mark\b|\.lk\b|\.lg\b|\.sy\b|\.hr\b|\.lang\b|\.hbook\b|\.msheet\b|\.m14[a-z]*\b|\.mclose\b|\.mbrand\b|\.mlist\b|\.mfoot\b|\.f13[a-z]*\b|\.f55[a-z]*\b|\.f68[a-z]*\b|\.k24\b|\.btn\b|\.solid\b)/;
const ROOTY = /^(:root|html|body|html\[[^\]]*\]|:root\[[^\]]*\])$/;

/* parse as a browser would: a stray closing brace in one hand-written block is dropped, not fatal */
function parse(css) {
  for (let n = 0; n < 50; n++) {
    try { return postcss.parse(css); }
    catch (e) { if (e.reason !== "Unexpected }" || e.line == null) throw e;
      const L = css.split("\n"); const l = L[e.line - 1]; L[e.line - 1] = l.slice(0, e.column - 1) + l.slice(e.column); css = L.join("\n"); }
  }
  throw new Error("chrome css: too many stray braces");
}

export function chromeCss(blocks) {
  const root = postcss.root();
  for (const b of [].concat(blocks)) root.append(parse(b).nodes);
  const out = postcss.root();
  const CHROME_ID = /^#(header|topnav|menuBtn|menuClose|menu|mlist|langBtn\d?|end|symb)$/;
  const own = s => TOK.test(s) && (s.match(/#[\w-]+/g) || []).every(id => CHROME_ID.test(id));
  const keep = (rule) => {
    const sels = rule.selectors || [];
    if (sels.some(own)) { try { rule.selectors = sels.filter(own); } catch (e) {} return true; }
    /* custom properties set on the root (the colours and sizes the chrome reads) */
    if (sels.some(s => ROOTY.test(s.trim())) && rule.nodes.some(d => d.type === "decl" && d.prop.startsWith("--"))) return true;
    return false;
  };
  const walk = (container, target) => {
    container.each(n => {
      if (n.type === "rule") { if (keep(n)) target.append(n.clone()); }
      else if (n.type === "atrule") {
        if (/^(font-face|keyframes|-webkit-keyframes|property)$/.test(n.name)) { target.append(n.clone()); return; }
        if (/^(media|supports|layer|container)$/.test(n.name) && n.nodes) {
          const a = n.clone({ nodes: [] }); walk(n, a); if (a.nodes.length) target.append(a);
        }
      }
    });
  };
  walk(root, out);
  /* only root custom properties survive from the root rules, not the home page's own body styles */
  /* root custom properties: only the small ones (a 90KB drawing held in a variable is the home page's business) */
  out.walkDecls(d => { if (d.prop.startsWith("--") && d.value.length > 2000 && d.parent.selectors && d.parent.selectors.every(x => ROOTY.test(x.trim()))) d.remove(); });
  out.walkRules(r => { if (r.selectors.every(s => ROOTY.test(s.trim())) && !r.selectors.some(s => TOK.test(s))) r.walkDecls(d => { if (!d.prop.startsWith("--")) d.remove(); }); });
  return out.toString();
}

/* cut an element out of the built page: from the first `open` to its matching end tag */
export function cut(h, open, tag) {
  const i = h.indexOf(open); if (i < 0) return null;
  const re = new RegExp(`<${tag}\\b|</${tag}>`, "g"); re.lastIndex = i + 1; let d = 1, m;
  while ((m = re.exec(h))) { d += m[0][1] === "/" ? -1 : 1; if (!d) return h.slice(i, m.index + m[0].length); }
  return null;
}
