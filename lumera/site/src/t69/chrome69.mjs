/* The chrome of every /test69/ page (the house, 17 Dec 2026: "the product pages use an outdated menu, a different
   logo and different buttons"): the header, the phone menu and the footer are cut out of the /test69/ home page as
   it is built, with their own CSS (extract69.mjs), and written once to test69/chrome69.css and chrome69.js, which
   every inner page links. Change the home page's header and every page follows on the next build. */
import { chromeCss, cut } from "./extract69.mjs";
import { routes, navData, LANG, HOME, LP } from "./routes69.mjs";
import { megaHtml, sheetHtml, NAV_CSS, NAV_JS } from "./nav69.mjs";

/* a link written for the home page ("#build", "about14/", "privacy/") made right for a page R away from the root */
export function relink(html, R) {
  const r = routes(R);
  return html.replace(/(href|data-href)="([^"]*)"/g, (m, a, h, at, all) => {
    if (/<use\s+$/.test(all.slice(Math.max(0, at - 12), at))) return m;
    if (/^(https?:|mailto:|tel:|data:|\/\/|javascript:)/.test(h) || (R && h.startsWith(R))) return m;
    let to = h;
    if (h === "#hero" || h === "./" || h === "") to = r.home;
    else if (h === "#concierge") to = r.viewing;
    else if (h.startsWith("#")) to = r.section(h.slice(1));
    else if (/^about1[34]\/$/.test(h)) to = r.about;
    else if (/^collection1[46]\/$/.test(h)) to = r.jewellery;
    else if (HOME && h.startsWith(HOME) && !h.startsWith(HOME + "he/")) to = R + HOME + LP() + h.slice(HOME.length);
    else to = R + h;
    return `${a}="${to}"`;
  });
}

/* legacy addresses anywhere in a page (test14's side pages wrote them): to the preview's own */
export function legacy(html, R) {
  const r = routes(R);
  return html
    .replace(/(?:\.\.\/)*test1[3-9]\/\?for=viewing#concierge/g, r.viewing)
    .replace(/(?:\.\.\/)*test1[3-9]\/#([a-z0-9-]+)/g, (m, s) => s === "concierge" ? r.viewing : r.section(s))
    .replace(/(?:\.\.\/)*test1[3-9]\//g, r.home)
    .replace(/(?:\.\.\/)*collection1[46]\//g, r.jewellery)
    .replace(/(?:\.\.\/)*pieces1[46]\/([a-z0-9-]+)\//g, (m, id) => r.piece(id))
    .replace(/(?:\.\.\/)*about1[34]\//g, r.about);
}

export function buildChrome(home, PIECES) {
  const header = cut(home, '<header class="sh" id="header"', "header");
  const menu = cut(home, '<div id="menu"', "div");
  const footer = cut(home, '<section id="end"', "section");
  if (!header || !menu || !footer) return null;
  /* the phone sheet is built by one inline script of the home page (it reads #menu): taken as it is */
  const scripts = [...home.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  const sheet = scripts.find(s => s.includes('menu.classList.add("m14c")'));
  const copy = scripts.find(s => s.includes("f68copy"));
  if (!sheet) return null;
  const styles = [...home.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1]);
  return { header, menu, footer, sheet, copy, styles, PIECES };
}

/* the shared files, written once into test69/ */
export function chromeFiles(c, bundleCss) {
  const css = chromeCss([bundleCss, ...c.styles]) + NAV_CSS + INNER_CSS;
  return { css };
}

/* what an inner page needs that the home page gets from its own large script: the menu opening and closing, the
   header's height, the scroll lock, the language (lang14.js, given the header's two buttons) */
const INNER_CSS = `
/* inner pages (src/t69/chrome69.mjs) */
html.locked, html.locked body { overflow: hidden; }
body.c69 { margin: 0; background: #000; }
body.c69 header#header.sh { position: fixed; top: 0; left: 0; right: 0; }
body.c69 main { padding-top: var(--hh, 64px); }
body.c69 #end { position: relative; }
.c69share { position: relative; }
/* the builder's shape card (t14.js, carried in with the home page's scripts) is not used on these pages: hidden, as on the home page */
.dd14 { display: none !important; }
/* EN / HE in the phone sheet: the home page's own rules (test32) */
#menu .lang32 { display: flex; align-items: center; direction: ltr; }
#menu .lang32 button { min-width: 44px; height: 44px; padding: 0 4px; border: 0; background: none; font: 500 11px/1 "Jost", sans-serif; letter-spacing: .16em; color: rgba(244, 239, 230, .42); cursor: pointer; -webkit-tap-highlight-color: transparent; transition: color .15s ease; }
#menu .lang32 button[aria-pressed="true"] { color: #f4efe6; }
#menu .lang32 i { width: 1px; height: 10px; background: rgba(244, 239, 230, .25); transform: skewX(-16deg); }
#menu .lang32 button:last-child { margin-right: -8px; }
#menu .lang32 button:first-child { margin-left: -8px; }
@media (min-width: 900px) { #menu .lang32 { display: none !important; } }
`;

export function innerJs(c, R, lang14) {
  const r = routes(R);
  const fix = h => relink(`href="${h}"`, R).slice(6, -1);
  const sheet = c.sheet
    .replace(/card\("([^"]+)"/g, (m, h) => `card(${JSON.stringify(fix(h))}`)
    .replace(/src="models\//g, `src="${R}models/`)
    .replace(/\["([^"]+)", "([^"]+)", "/g, (m, h, en) => `[${JSON.stringify(fix(h))}, "${en}", "`);
  const langFix = lang14.replace('btn = document.querySelector(".lng")', 'btn = document.querySelector("#langBtn")');
  return `(function () {
  var html = document.documentElement, menu = document.getElementById("menu"), btn = document.getElementById("menuBtn"), hd = document.getElementById("header");
  function hh() { if (hd) html.style.setProperty("--hh", Math.round(hd.getBoundingClientRect().height) + "px"); }
  hh(); addEventListener("resize", hh, { passive: true }); if (window.ResizeObserver && hd) new ResizeObserver(hh).observe(hd);
  window.__lock = window.__lock || function () { html.classList.add("locked"); document.body.classList.add("locked"); };
  window.__unlock = window.__unlock || function () { html.classList.remove("locked"); document.body.classList.remove("locked"); };
  function set(o) { if (!menu) return; var was = menu.classList.contains("open"); menu.classList.toggle("open", o); menu.setAttribute("aria-hidden", o ? "false" : "true"); if (btn) btn.setAttribute("aria-expanded", o ? "true" : "false"); if (o && !was) window.__lock(); else if (!o && was) window.__unlock(); }
  if (btn) btn.addEventListener("click", function () { set(!menu.classList.contains("open")); });
  var x = document.getElementById("menuClose"); if (x) x.addEventListener("click", function () { set(false); });
  addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
  if (menu) menu.addEventListener("click", function (e) { if (e.target.closest("a[href]")) set(false); });
  /* the header turns to glass once the page moves, as on the home page */
  if (hd) hd.classList.add("show");
  function sc() { var on = scrollY > 8; html.classList.toggle("scrolled", on); if (hd) hd.classList.toggle("scrolled", on); } sc(); addEventListener("scroll", sc, { passive: true });
  /* back to the top, from the footer */
  [].forEach.call(document.querySelectorAll('#end a[href="#top"]'), function (a) { a.addEventListener("click", function (e) { e.preventDefault(); scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }); });
  /* the language button in the sheet opens the same choice */
  var b3 = document.getElementById("langBtn3"), b1 = document.getElementById("langBtn"); if (b3 && b1) b3.addEventListener("click", function (e) { e.stopPropagation(); set(false); setTimeout(function () { b1.click(); }, 60); });
  /* EN / HE in the phone sheet, as on the home page: each opens the page in that language (he69.mjs) */
  (function () {
    function make() { var g = document.createElement("div"); g.className = "lang32"; g.setAttribute("role", "group"); g.setAttribute("aria-label", "Language");
      g.innerHTML = '<button type="button" data-l="en" lang="en" aria-label="English">EN</button><i aria-hidden="true"></i><button type="button" data-l="he" lang="he" aria-label="עברית">HE</button>';
      return g; }
    function sync() { var he = html.lang === "he"; [].forEach.call(document.querySelectorAll(".lang32 button"), function (b) { b.setAttribute("aria-pressed", String((b.getAttribute("data-l") === "he") === he)); }); }
    var n = 0; (function inMenu() { var top = menu && menu.querySelector(".m14top"); if (!top) { if (++n < 40) setTimeout(inMenu, 150); return; } if (!top.querySelector(".lang32")) top.appendChild(make()); sync(); })();
    sync(); new MutationObserver(sync).observe(html, { attributes: true, attributeFilter: ["lang"] });
  })();
})();
${langFix}
${sheet}
${c.copy || ""}
${NAV_JS}`;
}

/* an inner page: its own <main>, in the home page's header, menu and footer */
export function wrap({ c, R, title, head, main, extraCss = "", extraJs = "", bodyTop = "", PIECES }) {
  const groups = navData(PIECES, R);
  const header = relink(c.header, R).replace(/<a href="[^"]*" data-en="Collection" data-he="הקולקציה">Collection<\/a>/, collectionsButton);
  const menu = relink(c.menu, R);
  const footer = relink(c.footer, R).replace(`href="${routes(R).home}" data-en="Back to the top"`, 'href="#top" data-en="Back to the top"');
  return `<!doctype html>
<html lang="en" dir="ltr">
<head>
${head}
<link rel="stylesheet" href="${R}test69/chrome69.css">
<style>${extraCss}</style>
</head>
<body class="c69" id="top">
${bodyTop}
${header}
${megaHtml(groups)}
${menu}
<template id="n69mt">${sheetHtml(groups)}</template>
${main}
${footer}
<script src="${R}test69/chrome69${R.length / 3 | 0}${LANG === "he" ? "he" : ""}.js"></script>
${extraJs ? `<script>${extraJs}</script>` : ""}
</body>
</html>
`;
}

export const collectionsButton = '<button type="button" class="n69t" aria-expanded="false" aria-controls="n69" data-en="Collections" data-he="קולקציות">Collections</button>';
