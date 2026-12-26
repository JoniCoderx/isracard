/* The house's site as it will stand on silavu.com, put together from the preview (not run by any deploy; nothing is published by it).
     node src/t74/tools/prod.mjs <built folder> <new empty folder>
   test75 becomes /, test74/* becomes /*, guide73/* becomes /guide/* (the new guide's pages win), the shared scripts of test73 become /house/*.
   Here, and only here, the pages are opened to search: robots, sitemap.xml and robots.txt are written, and every address and picture a page
   names is checked. The pictures themselves are the repository's public/ folder, copied beside the result on the day. */
import fs from "node:fs";
import path from "node:path";
const [, , IN, OUT] = process.argv, SITE = "https://silavu.com/", HOST = "https://jonicoderx.github.io/isracard/", PUB = new URL("../../../public/", import.meta.url).pathname;
if (!IN || !OUT || (fs.existsSync(OUT) && fs.readdirSync(OUT).length)) throw new Error("prod: a built folder and a new empty folder, please");
const OPEN = "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1", LEGAL = ["privacy", "terms", "warranty", "care", "delivery", "accessibility", "authenticity"], L = ["", "he/", "ar/"];
const has = p => fs.existsSync(p), walk = d => has(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]) : [];
/* where the earlier piece addresses lead now */
const MOVED = Object.fromEntries(walk(path.join(IN, "test74/pieces")).filter(f => f.endsWith(".html")).map(f => [path.basename(path.dirname(f)), (fs.readFileSync(f, "utf8").match(/jewellery\/([\w-]+)\//) || [])[1]]));
const map = p => { p = p.replace(/^test7[45]\//, "").replace(/^guide73\//, "guide/").replace(/^test73\/(?=[\w./-]*\.\w+$)/, "house/").replace(/^test73\//, "").replace(/^guide\/(he|ar)\//, "$1/guide/"); p = p.replace(/^((?:he|ar)\/)?collection\//, "$1jewellery/").replace(/^((?:he|ar)\/)?pieces\/([\w-]+)\//, (m, l, id) => MOVED[id] ? `${l || ""}jewellery/${MOVED[id]}/` : m); return p; };
/* every way of writing an address becomes one: from the root of the domain */
function move(x, dir, keep) {
  x = x.replace(/roots:\["test7\d\/","[\w/]+"\]/g, 'roots:[""]').split('"^(.*/(?:"').join('"^(/(?:"').replace(/\/\(test74\\\/\)\(he\\\/\|ar\\\/\)\?\.\*\$\//g, "/^(\\/)(he\\/|ar\\/)?.*$/");
  x = x.replace(/\/\*[^*]*test7[345][^*]*\*\//g, "");
  x = x.replace(/https:\/\/jonicoderx\.github\.io\/isracard\/([\w./-]*)/g, (m, r) => SITE + map(r));
  x = x.replace(/https:\/\/silavu\.com\/guide\/(he|ar)\//g, SITE + "$1/guide/");
  if (!keep) x = x.replace(/(^|[^\w./])((?:\.\.\/)+)([\w][\w./-]*)?/g, (m, a, up, rest) => { const at = path.posix.join("/", dir, up).replace(/\/?$/, "/"); return a + "/" + map(at.slice(1) + (rest || "")); });
  x = x.replace(/(["'=])\/isracard\//g, "$1/").split('href*="guide73"').join('href*="/guide/"');
  x = x.replace(/(["'(,\s])((?:test7[345]|guide73)\/[\w./-]*)/g, (m, a, r) => a + "/" + map(r));
  x = x.replace(/ret=test75%2F/g, "ret=%2F");
  return x; }
const out = new Map(), put = (r, x) => out.set(r, x);
const page = (f, dir, r) => { let x = fs.readFileSync(f, "utf8"); if (/http-equiv="refresh"/.test(x) && !/\/s\//.test("/" + r)) return; x = x.replace(/<base href="[^"]*">/, '<base href="/">'); x = move(x, /<base /.test(x) ? "" : dir);
  const shut = /(?:^|\/)s\/|\/printable\//.test(r); x = x.replace(/<meta name="robots" content="[^"]*">/, `<meta name="robots" content="${shut ? "noindex,follow" : OPEN}">`); put(r, x); };
for (const [from, to] of [["guide73", "guide/"], ["test74", ""], ["test75", ""]]) for (const f of walk(path.join(IN, from))) { const r = path.relative(path.join(IN, from), f).replace(/\\/g, "/"); if (!r.endsWith("index.html") || (from === "test74" && /^(?:he\/|ar\/)?(?:index\.html|pieces\/)/.test(r))) continue; const l = (r.match(/^(?:he|ar)\//) || [""])[0]; page(f, path.posix.dirname(`${from}/${r}`), to ? l + to + r.slice(l.length) : r); }
for (const l of L) for (const k of LEGAL) { const f = path.join(IN, l, k, "index.html"); if (has(f)) page(f, l + k, `${l}${k}/index.html`); }
if (has(path.join(IN, "404.html"))) put("404.html", move(fs.readFileSync(path.join(IN, "404.html"), "utf8"), ""));
/* the scripts and style sheets the pages ask for that live in the preview folders */
for (const from of ["test73", "test74", "guide73"]) for (const base of [IN, PUB]) for (const f of walk(path.join(base, from))) { const r = path.relative(base, f).replace(/\\/g, "/"); if (r.endsWith(".html") || out.has(map(r))) continue; if (/\.(?:js|css|json|webmanifest)$/.test(r)) { const x = fs.readFileSync(f, "utf8"), n = Math.max(0, ...[...x.matchAll(/(?:\.\.\/)+/g)].map(m => m[0].length / 3)); if (from === "guide73" && /\.js$/.test(r)) put(map(r), move(x, "", 1).split('${ctx.root}${he ? "he/" : ""}diamonds/').join('${ctx.site}${he ? "he/" : ""}guide/diamonds/').split('ctx.root + (he ? "he/" : "")').join('ctx.site + (he ? "he/" : "") + "guide/"')); /* these count their folders from their own place, which they keep */
      else put(map(r), /\.css$/.test(r) || !n ? move(x, path.posix.dirname(r)) : move(x, Array(n).fill("x").join("/"))); } else if (from === "guide73") put(map(r), fs.readFileSync(f)); }

for (const f of walk(path.join(IN, "assets"))) put("assets/" + path.relative(path.join(IN, "assets"), f).replace(/\\/g, "/"), fs.readFileSync(f));

/* the map for the search engines: only pages that are open, each with its other languages */
const pages = [...out].filter(([r, x]) => r.endsWith("index.html") && /name="robots" content="index/.test(x)), addr = r => SITE + r.replace(/index\.html$/, ""), bad = [], day = new Date().toISOString().slice(0, 10);
const alt = x => [...x.matchAll(/<link rel="alternate" hreflang="([\w-]+)" href="([^"]*)"/g)].map(m => [m[1], m[2]]), live = new Set(pages.map(([r]) => addr(r)));
for (const [r, x] of pages) { const c = (x.match(/<link rel="canonical" href="([^"]*)"/) || [])[1]; if (c !== addr(r)) bad.push(`${r}: canonical ${c}`); for (const [l, u] of alt(x)) if (!live.has(u)) bad.push(`${r}: hreflang ${l} ${u}`); }
put("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${pages.sort((a, b) => a[0].split("/").length - b[0].split("/").length || (a[0] < b[0] ? -1 : 1)).map(([r, x]) => `<url><loc>${addr(r)}</loc><lastmod>${day}</lastmod>${alt(x).map(([l, u]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${u}"/>`).join("")}${[...new Set([...x.matchAll(/<meta property="og:image" content="([^"]*)"/g)].map(m => m[1].split("?")[0]))].map(u => `<image:image><image:loc>${u}</image:loc></image:image>`).join("")}</url>`).join("\n")}\n</urlset>\n`);
put("robots.txt", `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${SITE}sitemap.xml\n`);
/* no page may ask for something that will not be there */
const FETCHED = new Set(fs.readFileSync(new URL("../../../static-assets.txt", import.meta.url), "utf8").split("\n").map(s => s.trim())); /* these the deploy brings from the older host */
const there = p => FETCHED.has(p) || /^img\/[\w-]+-(?:640|900|1254|poster)\.jpg$/.test(p) /* cut by the deploy from those */ || out.has(p) || out.has(p.replace(/\/?$/, "/index.html").replace(/^\//, "")) || (has(PUB + p) && !fs.statSync(PUB + p).isDirectory()), miss = new Map();
for (const [r, x] of out) if (r.endsWith(".html")) { for (const m of x.matchAll(/(?:property="og:image" content|"image":|"url":)"?=?"(https:\/\/silavu\.com\/[^"]+\.(?:webp|jpe?g|png))/g)) { const u = m[1].slice(SITE.length); if (!there(u)) miss.set(u, [...(miss.get(u) || []), r]); } if (/test7[345]|guide73(?!\\)|github\.io/.test(x.replace(/<!--[\s\S]*?-->/g, ""))) bad.push(`${r}: still names the preview: ${x.match(/.{30}(?:test7[345]|guide73(?!\\)|github\.io).{30}/s)?.[0].replace(/\s+/g, " ")}`);
  for (const m of x.replace(/<script\b[\s\S]*?<\/script>/g, "").matchAll(/\s(?:href|src|poster|srcset|imagesrcset)="([^"]+)"/g)) for (let u of m[0].includes("srcset") ? m[1].split(",").map(q => q.trim().split(" ")[0]) : [m[1]]) { if (/^(?:https?:|mailto:|tel:|data:|#|\?|javascript:)/.test(u)) { if (!u.startsWith(SITE)) continue; u = u.slice(SITE.length - 1); } u = u.split(/[?#]/)[0]; u = path.posix.join("/", u.startsWith("/") || /<base /.test(x) ? "" : path.posix.dirname(r), u).slice(1); if (!there(u)) miss.set(u, [...(miss.get(u) || []), r]); } }
for (const [r, x] of out) { const d = path.join(OUT, r); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, x); }
console.log(`${pages.length} pages open to search, ${[...out.keys()].filter(r => r.endsWith("index.html")).length} in all`); console.log(`${bad.length} addresses wrong`, bad.slice(0, 12)); console.log(`${miss.size} things missing`, [...miss].slice(0, 25).map(([u, a]) => `${u} (${a.length}: ${a[0]})`));
