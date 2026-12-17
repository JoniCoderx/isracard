/* /test69/about/: About as /about14/ has it (about13.mjs, the house's words and portrait), in the home page's chrome.
   Its own header, phone menu and footer are taken off; its links go through routes69; it sits one folder deeper,
   so every path back to the root gains a step. */
import { wrap, legacy } from "./chrome69.mjs";
import { cut } from "./extract69.mjs";
import { CANON, ROBOTS, ORG_ID, SITE_ID, PAGE, crumbs, ld, isHe, lpath, inLang, ogLocale } from "./seo69.mjs";
import { heText, heHtmlTag, langScript, hreflang } from "./he69.mjs";
import { UP, HOME } from "./routes69.mjs";

export async function aboutPage({ c, PIECES, ABOUT, markDefs, markUse, root, base }) {
  let about13Page;
  try { ({ about13Page } = await import("../t13/about13.mjs")); } catch (e) { return null; }
  let h = about13Page({ ABOUT, PIECES, markDefs, markUse, root, v14: true });
  if (!h) return null;
  const R = "../../" + UP(), he = isHe();
  /* one step deeper: "../x" becomes "../../x" wherever a path is written (one more for the Hebrew page) */
  h = h.replace(/(["'(,\s])\.\.\/(?!\.\.\/)/g, "$1" + R);
  h = legacy(h, R);
  let head = h.slice(h.indexOf("<head>") + 6, h.indexOf("</head>"));
  /* search and sharing: the page's own description stays; the title, canonical, share card and the house entity are added */
  const url = CANON + lpath(PAGE.about.path), title = he ? PAGE.about.he.title : PAGE.about.title;
  const desc = he ? PAGE.about.he.desc : ((head.match(/<meta name="description" content="([^"]*)"/) || [])[1]) || "";
  const og = String(base || "") + "/og.jpg?v=8";
  head = head.replace(/<title>[\s\S]*?<\/title>/, "<title>" + title + "</title>")
    .replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="' + ROBOTS + '">')
    .replace(/<link rel="canonical"[^>]*>\s*/g, "").replace(/<meta (?:property|name)="(?:og|twitter):[^"]*" content="[^"]*">\s*/g, "")
    + `<link rel="canonical" href="${url}">
${hreflang(CANON, PAGE.about.path)}
<meta property="og:type" content="website"><meta property="og:site_name" content="SILAVU">${ogLocale()}<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="The SILAVU knot and name in white on black">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${desc}"><meta name="twitter:image" content="${og}">
` + ld([{ "@type": "AboutPage", "@id": url, "url": url, "name": title, "inLanguage": inLang(),
      "isPartOf": { "@id": SITE_ID }, "about": { "@id": ORG_ID }, "breadcrumb": { "@id": url + "#breadcrumb" } },
      Object.assign(crumbs([["SILAVU", "/"], [["About", "אודות"], "/about/"]]), { "@id": url + "#breadcrumb" })]);
  { const LS = langScript(he ? "he" : "en", HOME + "about/", HOME + "he/about/", R); head = /<meta charset="utf-8">/i.test(head) ? head.replace(/<meta charset="utf-8">/i, m => m + "\n" + LS) : LS + head; }
  const main = cut(h, "<main", "main");
  if (!main) return null;
  const scripts = [...h.slice(h.lastIndexOf("</main>")).matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1])
    .filter(s => !/pm14|\.lng14|querySelector\("\.lng"\)/.test(s));
  const defs = h.match(/<svg[^>]*style="[^"]*display:\s*none[^"]*"[\s\S]*?<\/svg>|<svg[^>]*width="0"[\s\S]*?<\/svg>/);
  const page = wrap({ c, R, head, main: (defs ? defs[0] : markDefs()) + "\n" + main, extraJs: scripts.join("\n"), PIECES });
  return he ? heHtmlTag(heText(page)) : page;
}
