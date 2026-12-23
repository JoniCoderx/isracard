import fs from "node:fs";
import path from "node:path";
/* /test69/ (17 Dec 2026): /test68/ with one set of routes and one chrome for every page (the house's review: the
   product pages and the collection still sent readers to /test14/, in an older header and menu).
   - Every link comes from routes69.mjs. The signature collections, the kinds and the pieces are three different
     destinations: MOMENT opens the MOMENT collection, Bracelets opens every bracelet, a piece opens its own page.
   - The inner pages (the jewellery, each piece, About) wear the home page's own header, phone menu and footer,
     cut from this page at build time (chrome69.mjs), so they cannot drift again.
   - A Collections panel on a computer and a Jewellery row in the phone menu (nav69.mjs).
   /test68/ untouched. */
import { routes, navData, COLLECTIONS } from "./routes69.mjs";
import { megaHtml, sheetHtml, NAV_CSS, NAV_JS } from "./nav69.mjs";
import { buildChrome, chromeFiles, innerJs, collectionsButton } from "./chrome69.mjs";
import { cataloguePage } from "./catalogue69.mjs";
import { piecePages } from "./piece69.mjs";
import { aboutPage } from "./about69.mjs";
import { designerPage } from "./designer69.mjs";
import { guide69 } from "./guide69.mjs";
import { prune } from "./prune69.mjs";
import { builder69 } from "./builder69.mjs";
import { perf69 } from "./perf69.mjs";
import { crit69 } from "./crit69.mjs";
import { has69 } from "./has69.mjs";
import { WM_CSS } from "./wm69.mjs";
import { CANON, ROBOTS, PAGE, SLUG, slug, orgGraph, ld, forward, lpath } from "./seo69.mjs";
import { heText, heHtmlTag, langScript, hreflang } from "./he69.mjs";
import { setLang } from "./routes69.mjs";

export async function preview69({ outDir, PIECES, ABOUT, markDefs, markUse, root, base }) {
  const src = path.join(outDir, "test68/index.html");
  if (!fs.existsSync(src)) return;
  let h = fs.readFileSync(src, "utf8");
  const r = routes("");
  const must = (x, y, n = 1) => { const k = h.split(x).length - 1; if (k !== n) throw new Error("test69: expected " + n + " of " + x.slice(0, 70) + ", found " + k); h = h.split(x).join(y); };
  must('window.__route="test68/"', 'window.__route="test69/"');
  /* the kinds under the collections: each to its own list, not to one piece */
  for (const [id, cat, en] of [["ring", "rings", "Rings"], ["aura", "earrings", "Earrings"], ["knot", "bracelets", "Bracelets"], ["pave", "necklaces", "Necklaces"], ["cadence", "tennis", "Tennis"]])
    must(`<a class="c16it" href="pieces14/${id}/"><span class="c16w" data-en="${en}"`, `<a class="c16it" href="${r.category(cat)}"><span class="c16w" data-en="${en}"`);
  /* the three signature photographs (and the phone sheet's three cards, and the CSS that frames them): the collection */
  for (const c of COLLECTIONS) { const id = c.pieces[0]; if (!h.includes(`pieces14/${id}/`)) throw new Error("test69: " + id); h = h.split(`pieces14/${id}/`).join(r.collection(c.id)); }
  h = h.split('href="collection14/"').join(`href="${r.jewellery}"`).split('"about14/"').join(`"${r.about}"`);
  { const L = /["'](?:\.\.\/)*(?:pieces1[46]|collection1[46]|about1[34]|test1[3-9])\//; const m = h.match(L); if (m) throw new Error("test69: a legacy address is left: " + h.slice(h.indexOf(m[0]) - 60, h.indexOf(m[0]) + 30)); }
  /* the kinds (the house, 17 Dec 2026): Rings, Earrings, Necklaces, Bracelets, Tennis, then Bangles (coming soon) last,
     under a "Shop by category" line */
  { const nav = h.slice(h.indexOf('<nav class="c16nav"'), h.indexOf("</nav>", h.indexOf('<nav class="c16nav"')) + 6);
    const body = nav.slice(nav.indexOf(">") + 1, nav.lastIndexOf("</nav>"));
    const items = body.split(/(?=<(?:a|span) class="c16it)/).map(x => x.trim()).filter(x => x.startsWith("<"));
    const it = k => items.find(x => x.includes(`data-en="${k}"`));
    const parts = ["Rings", "Earrings", "Necklaces", "Bracelets", "Tennis", "Bangles"].map(it);
    if (parts.some(x => !x)) throw new Error("test69: a kind is missing from the collection's list");
    const open = nav.slice(0, nav.indexOf(">") + 1);
    const nav2 = open + "\n" + parts.join("\n") + "\n</nav>";
    h = h.replace(nav, '<p class="c69cat" aria-hidden="true"><span data-en="Shop by category" data-he="לפי קטגוריה">Shop by category</span></p>\n' + nav2); }
  /* VOW's card on a computer (the house, 17 Dec 2026, on a 34-inch screen): centred in the dark between the panther
     and the words, wider, one line less; the line from the stone still reaches it */
  must("cx = Math.max(sx + sw + 18, Math.min(lim - cw, ax + Math.max(90, sw * .9))); if (cx + cw > lim) cx = Math.max(sx + sw + 16, lim - cw);",
    "var pr = sx + sw * 2.85; cx = Math.max(sx + sw + 18, Math.min(lim - cw, (pr + lim) / 2 - cw / 2));");
  /* the house's drawing (17 Dec 2026): the card sits higher, in the dark beside the panther's head; the line leaves the
     stone level, runs straight, then turns up into the card's lower corner */
  must("cy = Math.max(geo.top + 12, sy - chh * .45); bx = cx; by = cy + chh - 22;", "ay = sy + sh * .2; cy = Math.max(geo.top + 16, ay - chh - 76); bx = cx + 18; by = cy + chh; window.__v69l = 1;");
  must('path.setAttribute("d", "M" + ax.toFixed(1) + " " + ay.toFixed(1) + " Q" + mx.toFixed(1) + " " + my.toFixed(1) + " " + bx.toFixed(1) + " " + by.toFixed(1));',
    'var dd = "M" + ax.toFixed(1) + " " + ay.toFixed(1) + " Q" + mx.toFixed(1) + " " + my.toFixed(1) + " " + bx.toFixed(1) + " " + by.toFixed(1); if (!phone && window.__v69l && bx - ax > 120 && by < ay) { var kx = bx - Math.min(60, (bx - ax) * .3); var dx = bx - ax, dy = ay - by; dd = "M" + ax.toFixed(1) + " " + ay.toFixed(1) + " C" + (ax + dx * .62).toFixed(1) + " " + (ay + dy * .06).toFixed(1) + " " + (bx - dx * .02).toFixed(1) + " " + (ay - dy * .12).toFixed(1) + " " + bx.toFixed(1) + " " + by.toFixed(1); } window.__v69l = 0; path.setAttribute("d", dd); var ce = line.querySelector(".v69end"); if (ce) { ce.setAttribute("cx", bx.toFixed(1)); ce.setAttribute("cy", by.toFixed(1)); }');
  /* the house's channels, in its order (17 Dec 2026): Instagram, Pinterest, Facebook, TikTok, WhatsApp. Pinterest is
     live; the others open when their accounts do. YouTube is gone. */
  { const FB = '<li><a class="soon" data-soc="facebook" href="#" aria-label="Facebook, coming soon" data-aria-he="פייסבוק, בקרוב" title="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21.5v-8h2.7l.4-3.2h-3.1V8.3c0-.9.3-1.5 1.6-1.5h1.7V4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.3H7.7v3.2h2.7v8h3.1z"/></svg></a></li>';
    let n = 0;
    h = h.replace(/<ul class="f13soc">([\s\S]*?)<\/ul>/g, (m, body) => {
      const li = {}; for (const x of body.split(/(?=<li>)/)) { const k = (x.match(/data-soc="([a-z]+)"/) || [])[1]; if (k) li[k] = x; }
      if (!li.instagram || !li.pinterest || !li.tiktok || !li.whatsapp) return m;
      n++; return '<ul class="f13soc">' + [li.instagram, li.pinterest, FB, li.tiktok, li.whatsapp].join("") + "</ul>"; });
    if (!n) throw new Error("test69: the footer's channels were not found"); }
  /* a link straight to the form for one piece (?piece=ring) names the piece, as a click from its page does */
  { const P = Object.fromEntries(PIECES.filter(p => p.id && !p.exceptional).map(p => [p.id, { p: p.plain || String(p.name.en).replace(/<[^>]+>/g, ""), ph: p.plainHe || String(p.name.he || p.name.en).replace(/<[^>]+>/g, ""), r: (p.specs || []).map(x => x[1].en).find(v => /^SLV/.test(v)) || "" }]));
    const pre = `<script>(function(){try{var q=new URLSearchParams(location.search),id=q.get("piece"),P=${JSON.stringify(P).replace(/</g, "\\u003c")};if(id&&P[id]){var x=P[id];sessionStorage.setItem("silavu-sel",JSON.stringify({k:"piece",a:q.get("act")==="reserve"?"reserve":"viewing",p:x.p,ph:x.ph,r:x.r}));}}catch(e){}})();</script>`;
    h = h.replace("<head>", "<head>" + pre); }
  /* on a phone the builder's three choices start folded, so the whole builder and its enquiry fit the screen */
  h = h.replace("</body>", '<script>(function(){if(!matchMedia("(max-width: 760px)").matches)return;var n=0;(function f(){var a=document.querySelector("#build .b32acc");if(!a){if(++n<80)setTimeout(f,150);return;}[].forEach.call(a.querySelectorAll(".b32i.open"),function(x){x.classList.remove("open");var h=x.querySelector(".b32h");if(h)h.setAttribute("aria-expanded","false");var b=x.querySelector(".b32b");if(b)b.setAttribute("inert","");});})();})();</script></body>');
  /* the line itself (the house: "rounded, shaped, not just a stroke"): a soft champagne gradient, round ends, a faint glow */
  must('<svg class="v68line" aria-hidden="true"><path pathLength="1"/></svg>', '<svg class="v68line" aria-hidden="true"><defs><linearGradient id="v69g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9cf98" stop-opacity=".25"/><stop offset=".55" stop-color="#e9cf98" stop-opacity=".85"/><stop offset="1" stop-color="#f6e6c4" stop-opacity="1"/></linearGradient></defs><path pathLength="1"/><circle class="v69end" r="2.6"/></svg>');
  /* the clocks of Dubai and Tel Aviv (the house, 17 Dec 2026: "bring them back, under the SILAVU signature on a
     computer and on one line on a phone, the hours updating by themselves"). The old pair stayed in the page, hidden;
     it is taken out and drawn again under the signature, live to the minute, in the reader's language. */
  { const re = /<div class="clocks[^"]*"[^>]*>[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<script>!function\(\)\{try\{\[\["clkDXB"[\s\S]*?<\/script>/;
    if (!re.test(h)) throw new Error("test69: the old clocks were not found"); h = h.replace(re, "");
    must('<div class="sg14" aria-hidden="true"><svg class="sg14svg"', '<div class="sg14"><svg class="sg14svg" aria-hidden="true"');
    h = h.replace(/(<p class="sg14tag")/, '$1 aria-hidden="true"');
    must('<i class="sg14rule"></i></div>', `<i class="sg14rule" aria-hidden="true"></i><div class="clk69" role="group" aria-label="Local time" data-aria-he="השעה המקומית"><p><time id="clkDXB" data-tz="Asia/Dubai">--:--</time><span data-en="Dubai" data-he="דובאי">Dubai</span></p><i aria-hidden="true"></i><p><time id="clkTLV" data-tz="Asia/Jerusalem">--:--</time><span data-en="Tel Aviv" data-he="תל אביב">Tel Aviv</span></p></div></div>`);
    h = h.replace("</body>", `<script>(function(){var t=[].slice.call(document.querySelectorAll(".clk69 time"));if(!t.length)return;function tick(){var d=new Date();t.forEach(function(e){try{var s=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hour12:false,timeZone:e.getAttribute("data-tz")}).format(d);if(e.textContent!==s){e.textContent=s;e.setAttribute("datetime",s)}}catch(x){}});setTimeout(tick,60500-d.getSeconds()*1000-d.getMilliseconds())}tick();document.addEventListener("visibilitychange",function(){if(!document.hidden)tick()})})();</script></body>`); }
  /* the top bar: Collection opens the panel */
  must('<a href="#collection" data-en="Collection" data-he="הקולקציה">Collection</a>\n    <a href="#build"', collectionsButton + '\n    <a href="#build"');
  const groups = navData(PIECES, "");
  h = h.replace("</head>", "<style>" + NAV_CSS + fs.readFileSync(new URL("./v69.css", import.meta.url), "utf8") + WM_CSS("") + "</style></head>");
  h = h.replace("</body>", megaHtml(groups) + `<template id="n69mt">${sheetHtml(groups)}</template><script>${NAV_JS}</script></body>`);
  /* search and sharing (seo69.mjs): the approved title and words, the permanent address, one house entity */
  { const P = PAGE.home, i0 = h.indexOf("<head>"), i1 = h.indexOf("</head>"); let hd = h.slice(i0, i1); const was = hd;
    const set = (re, val, what) => { if (!re.test(hd)) throw new Error("test69 seo: " + what); hd = hd.replace(re, val); };
    set(/<title[^>]*>[^<]*<\/title>/, `<title data-en="${P.title}" data-he="${P.titleHe}">${P.title}</title>`, "title");
    set(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${P.desc}">`, "description");
    set(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${CANON}/">`, "canonical");
    set(/<base href="\.\.\/">/, m => m + "\n" + langScript("en", "test69/", "test69/he/", ""), "base");
    set(/<meta name="robots" content="[^"]*">/, `<meta name="robots" content="${ROBOTS}">`, "robots");
    /* one language per address is not built yet: no hreflang until /he/ exists (it pointed at a page that does not) */
    hd = hd.replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*">\s*/g, "").replace(/<link rel="canonical"[^>]*>/, m => m + "\n" + hreflang(CANON, "/"));
    hd = hd.replace(/<meta property="og:locale(?::alternate)?" content="[^"]*">\s*/g, "");
    set(/<meta property="og:type"/, `<meta property="og:locale" content="en_GB">\n<meta property="og:type"`, "og:type");
    set(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${P.ogTitle}">`, "og:title");
    set(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${P.ogDesc}">`, "og:description");
    set(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${CANON}/">`, "og:url");
    set(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${P.ogTitle}">`, "twitter:title");
    set(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${P.ogDesc}">`, "twitter:description");
    const img = (hd.match(/<meta property="og:image" content="([^"]*)"/) || [])[1];
    const list = { "@type": "ItemList", "@id": CANON + "/#jewellery", "name": "SILAVU jewellery", "itemListElement":
      Object.keys(SLUG).map((id, i) => ({ "@type": "ListItem", "position": i + 1, "url": CANON + "/jewellery/" + slug(id) + "/" })) };
    set(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, ld([...orgGraph(img), list]), "json-ld");
    if (hd === was) throw new Error("test69 seo: nothing changed");
    h = h.slice(0, i0) + hd + h.slice(i1); }
  const dir = path.join(outDir, "test69"); fs.mkdirSync(dir, { recursive: true });
  if (!process.env.T69_OLDBUILDER) h = builder69(h, outDir, root);
  if (!process.env.T69_NOPERF) h = perf69(h);
  const hOut = process.env.T69_NOPRUNE ? h : await prune(h, { outDir, root });
  /* the CSS split (crit69): measured on the live preview, LCP 3.9 s to 3.4 s (median of 3), TBT unchanged */
  /* has69 (the :has() on the outer elements, rewritten in the home's own stylesheet): style work in the first 5 s of a
     phone load 2.2–2.6 s to 0.7–1.1 s (local traces, 4x CPU) */
  const split = x => { if (process.env.T69_NOCRIT) return x; const hx = process.env.T69_NOHAS ? { h: x, rewrite: null } : has69(x);
    return crit69(hx.h, { outDir, root, dir, mode: "body", rewrite: hx.rewrite }).then(r => r.h); };
  fs.writeFileSync(path.join(dir, "index.html"), await split(hOut)); console.log("preview written: test69");


  let hHe70 = null;
  /* the Hebrew home (/test69/he/): the same page one folder down, its words written in, its links to Hebrew pages */
  { setLang("he"); const P = PAGE.home.he;
    let x = hOut.replace('<base href="../">', '<base href="../../">').replace('window.__route="test69/"', 'window.__route="test69/he/"')
      .replace(/(href|data-href)="test69\//g, '$1="test69/he/').replace(/(["'])test69\/(?!he\/)/g, "$1test69/he/");
    const i0 = x.indexOf("<head>"), i1 = x.indexOf("</head>"); let hd = x.slice(i0, i1);
    const set = (re, val, what) => { if (!re.test(hd)) throw new Error("test69 he: " + what); hd = hd.replace(re, val); };
    set(/<script>window.__alt69=[\s\S]*?<\/script>/, langScript("he", "test69/", "test69/he/", ""), "lang");
    set(/(<title[^>]*>)[^<]*(<\/title>)/, `$1${P.title}$2`, "title");
    set(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${P.desc}">`, "description");
    set(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${CANON}/he/">`, "canonical");
    set(/<meta property="og:locale" content="[^"]*">/, '<meta property="og:locale" content="he_IL"><meta property="og:locale:alternate" content="en_GB">', "locale");
    set(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${P.ogTitle}">`, "og:title");
    set(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${P.ogDesc}">`, "og:description");
    set(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${CANON}/he/">`, "og:url");
    set(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${P.ogTitle}">`, "twitter:title");
    set(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${P.ogDesc}">`, "twitter:description");
    const img = (hd.match(/<meta property="og:image" content="([^"]*)"/) || [])[1];
    const list = { "@type": "ItemList", "@id": CANON + "/he/#jewellery", "name": "התכשיטים של SILAVU", "itemListElement":
      Object.keys(SLUG).map((id, i) => ({ "@type": "ListItem", "position": i + 1, "url": CANON + lpath("/jewellery/" + slug(id) + "/") })) };
    set(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, ld([...orgGraph(img), list]), "json-ld");
    x = heHtmlTag(x.slice(0, i0) + hd + heText(x.slice(i1)));
    fs.mkdirSync(path.join(dir, "he"), { recursive: true }); fs.writeFileSync(path.join(dir, "he", "index.html"), await split(x)); setLang("en"); hHe70 = x; }
  /* /test70/ (src/t70): the same two home pages before their split, built on separately; test69's files are not touched */
  if (!process.env.T70_SKIP) try { const { preview70 } = await import("../t70/page70.mjs"); await preview70({ hEn: hOut, hHe: hHe70, outDir, root }); }
  catch (e) { console.warn("test70 skipped: " + e.message); }
  if (!process.env.T71_SKIP) try { const { preview71 } = await import("../t71/page71.mjs"); await preview71({ hEn: hOut, hHe: hHe70, outDir, root }); }
  catch (e) { console.warn("test71 skipped: " + e.message); }
  if (!process.env.T72_SKIP) try { const { preview72 } = await import("../t72/page72.mjs"); await preview72({ hEn: hOut, hHe: hHe70, outDir, root }); }
  catch (e) { console.warn("test72 skipped: " + e.message); }
  if (!process.env.T73_SKIP) try { const { preview73 } = await import("../t73/page73.mjs"); await preview73({ hEn: hOut, hHe: hHe70, outDir, root }); }
  catch (e) { console.warn("test73 skipped: " + e.message); }

  /* the shared chrome, then the inner pages */
  const c = buildChrome(h, PIECES); if (!c) throw new Error("test69: the chrome could not be cut from the home page");
  const bundle = h.match(/assets\/silavu\.[0-9a-f]+\.css/); const bundleCss = bundle ? fs.readFileSync(path.join(outDir, bundle[0]), "utf8") : "";
  const { css } = chromeFiles(c, bundleCss);
  fs.writeFileSync(path.join(dir, "chrome69.css"), css + WM_CSS("../"));
  const lang14 = fs.readFileSync(path.join(root, "src/t14/lang14.js"), "utf8");
  const ctx = { c, PIECES, ABOUT, markDefs, markUse, root, base, outDir };
  /* every inner page twice: English at its address, Hebrew under he/ (one folder deeper, its own chrome script) */
  for (const L of ["en", "he"]) { setLang(L); const sub = L === "he" ? "he" : "", D = path.join(dir, sub), up = L === "he" ? 1 : 0;
  for (const depth of [2, 3]) fs.writeFileSync(path.join(dir, `chrome69${depth + up}${sub}.js`), innerJs(c, "../".repeat(depth + up), lang14));
  const cat = cataloguePage(ctx); fs.mkdirSync(path.join(D, "jewellery"), { recursive: true }); fs.writeFileSync(path.join(D, "jewellery/index.html"), cat);
  for (const pg of piecePages(ctx)) { const d = path.join(D, "jewellery", slug(pg.id)); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, "index.html"), pg.html);
    if (L === "he") continue;
    /* the old address forwards (links already shared keep working) */
    const o = path.join(dir, "pieces", pg.id); fs.mkdirSync(o, { recursive: true });
    fs.writeFileSync(path.join(o, "index.html"), forward("../../jewellery/" + slug(pg.id) + "/", CANON + "/jewellery/" + slug(pg.id) + "/")); }
  { const d = path.join(D, "design-your-tennis-bracelet"); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, "index.html"), designerPage(ctx)); }
  const ab = await aboutPage(ctx); if (ab) { fs.mkdirSync(path.join(D, "about"), { recursive: true }); fs.writeFileSync(path.join(D, "about/index.html"), ab); }
  }
  setLang("en");
  await guide69({ root, outDir, PIECES });
  /* test73: the pages around its home, and its guide preview, from what was just written (test69's files untouched) */
  if (!process.env.T73_SKIP) try { const { post73 } = await import("../t73/page73.mjs"); await post73({ outDir, root }); }
  catch (e) { console.warn("test73 pages skipped: " + e.message); }
  /* test74: test73's finished pages with the collections' slider (src/t74); test73 is only read */
  if (!process.env.T74_SKIP) try { const { t74 } = await import("../t74/t74.mjs"); await t74({ outDir }); }
  catch (e) { console.warn("test74 skipped: " + e.message); }
  console.log("preview written: test69 jewellery, pieces, about (" + (css.length / 1024 | 0) + " KB of shared chrome)");
}
