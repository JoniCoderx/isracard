/* The Hebrew pages of /test69/ (the house, 17 Dec 2026: "separate /he/ URLs with complete Hebrew SEO").
   - heText: every element that carries data-he gets it as its content in the markup itself, exactly what the page's
     own script does when Hebrew is picked, so a search engine reads Hebrew without running anything. Scripts, styles
     and SVG are left as they are (the same method as gen-static's writeHebrew, which built the old /he/ page).
   - LANG_JS: each page knows its other-language address. Picking the other language opens that address (the
     choice is remembered as before); a reader who chose Hebrew earlier and lands on an English address is taken to
     its Hebrew one. Nothing is decided by country or by the browser's language, and search engines (which keep no
     choice) always get the address they asked for. French, Arabic and Russian stay as they were: the English page,
     translated in place. */
const unA = v => v.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);

export function heText(html) {
  const masked = html.replace(/<(script|style|svg|template)\b[\s\S]*?<\/\1>/gi, m => " ".repeat(m.length));
  const stack = [], cuts = [];
  const re = /<(\/?)([a-zA-Z][\w-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g;
  let m;
  while ((m = re.exec(masked))) {
    const close = m[1] === "/", name = m[2].toLowerCase(), attrs = m[3];
    if (!close) {
      if (VOID.has(name) || /\/\s*$/.test(attrs)) continue;
      const he = attrs.match(/\sdata-he="([^"]*)"/), en = attrs.match(/\sdata-en="([^"]*)"/);
      /* <title> and the language buttons are handled by the head and by the page's script */
      stack.push({ name, from: re.lastIndex, he: he && en && name !== "title" && !/\sid="langBtn/.test(attrs) ? unA(he[1]) : null });
    } else {
      let i = stack.length - 1;
      while (i >= 0 && stack[i].name !== name) i--;
      if (i < 0) continue;
      const el = stack[i]; stack.length = i;
      if (el.he != null) cuts.push([el.from, m.index, el.he]);
    }
  }
  cuts.sort((x, y) => x[0] - y[0] || y[1] - x[1]);
  let out = "", at = 0, end = -1;
  for (const [from, to, he] of cuts) { if (from < end) continue; out += html.slice(at, from) + he; at = to; end = to; }
  return (out + html.slice(at))
    .replace(/alt="([^"]*)" data-alt-he="([^"]*)"/g, 'alt="$2" data-alt-en="$1" data-alt-he="$2"');
}

/* the <html> element of a Hebrew page */
export const heHtmlTag = h => h.replace(/<html\b[^>]*>/, '<html lang="he" dir="rtl" data-lang="he" data-ns="">');

/* both addresses of a page, from the root of the site ("test69/jewellery/" and "test69/he/jewellery/") */
export function langScript(me, enPath, hePath, R) {
  const A = { me, en: enPath, he: hePath, r: R };
  return `<script>window.__alt69=${JSON.stringify(A)};${me === "he" ? 'window.__pageLang="he";' : ""}(function(){var A=window.__alt69;function to(c){return new URL(A.r+(c==="he"?A.he:A.en),document.baseURI).href+location.search+location.hash}
try{var s=localStorage.getItem("silavu-lang");if(A.me==="he")localStorage.setItem("silavu-lang","he");else if(s==="he"){location.replace(to("he"));return}}catch(e){}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("button[data-l],#langmenu [data-lang]");if(!b)return;var c=b.getAttribute("data-l")||b.getAttribute("data-lang");if(!c||(c==="he")===(A.me==="he"))return;e.preventDefault();e.stopImmediatePropagation();try{localStorage.setItem("silavu-lang",c)}catch(x){}location.href=to(c)},true)})();</script>`;
}

/* the head lines every page of both languages carries: the two addresses and the default */
export const hreflang = (CANON, path) => `<link rel="alternate" hreflang="en" href="${CANON}${path}">
<link rel="alternate" hreflang="he" href="${CANON}/he${path}">
<link rel="alternate" hreflang="x-default" href="${CANON}${path}">`;
