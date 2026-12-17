// Turn silavu-page.html into a self-contained static index.html (for GitHub Pages or any static host).
// Usage: node gen-static.mjs <silavu-page.html> <out dir> [public base URL for OG tags]
import fs from "node:fs";
import path from "node:path";
import { drawer14 } from "./src/t14/drawer14.mjs";
import { archive15, archive15Still } from "./src/t14/archive15.mjs";
import { PIECES, PREVIEW, POLICIES, ABOUT, DOCPAGES, FOOTER_DOCS, SEO, SETTINGS, TRANSLATIONS, CONTENT_INFO, FUNCTIONS_URL, ANALYTICS, REDIRECTS, publicRelease } from "./src/content/load.mjs";
import { toInline, safeHref, safeInline, HOUSE_EMAIL } from "./src/content/apply.mjs";
import { priceWords, baseCurrency } from "./src/content/money.mjs";
import { policyMain, docpageMain, aboutText, aboutCaption } from "./src/content/templates.mjs";
/* a piece with a set price carries an Offer; a piece quoted on request carries none */
const offerOf = (p, url) => { const pr = p.price || {}, cur = baseCurrency(pr);
  if (pr.mode !== "exact" || !cur) return undefined;
  return { "@type": "Offer", "url": url, "price": (pr.amounts[cur] / 100).toFixed(2), "priceCurrency": cur, "availability": "https://schema.org/MadeToOrder", "seller": { "@type": "Organization", "name": "SILAVU" } }; };
const [src, outDir, baseArg = "https://jonicoderx.github.io/isracard"] = process.argv.slice(2);
/* Canonical, og:url, og:image and the sitemap have to be absolute — a share
   scraper cannot resolve a relative image and a crawler cannot resolve a
   relative <loc>. A wrong third argument used to sail straight through and
   produce "/isracard//", which looks fine in a diff and is silently useless.
   A path is repaired against the host, the host is lower-cased because that
   is what GitHub Pages actually serves, and trailing slashes go. */
const ORIGIN = "https://jonicoderx.github.io";
let base = String(baseArg || "").trim().replace(/\/+$/, "");
if (!/^https?:\/\//i.test(base)) base = ORIGIN + "/" + base.replace(/^\/+/, "");
base = base.replace(/^(https?:\/\/)([^/]+)/i, (m, p, h) => p + h.toLowerCase()).replace(/\/+$/, "");
/* The address is set in one place. When the house's own domain is written
   into lumera/site/CNAME, it becomes the base for everything absolute — the
   canonical links, hreflang, og:url, the sitemap, robots.txt and the
   structured data — whatever the workflow passes, so a move to the domain is
   one file and one deploy rather than a search through the generator. */
{
  const cn = path.join(path.dirname(path.resolve(src)), "CNAME");
  if (fs.existsSync(cn)) { const d = fs.readFileSync(cn, "utf8").trim().split(/\s+/)[0]; if (d) base = "https://" + d.toLowerCase().replace(/^https?:\/\//, "").replace(/\/+$/, ""); }
}
/* the social profiles live in one place, the page itself, so the ones the
   schema claims are the ones a reader can click */
const pageSrc = fs.readFileSync(src, "utf8");
const sameAs = [...new Set((pageSrc.match(/https:\/\/(?:www\.)?(?:instagram|tiktok|youtube|pinterest|facebook|linkedin|x)\.com\/[^"'\s\\]+/g) || []))].sort();
let html = fs.readFileSync(src, "utf8").replace(/<title>[\s\S]*?<\/title>/, "").replace(/<meta name="viewport"[^>]*>\s*/g, "").replace(/<meta charset=[^>]*>\s*/gi, "");
/* the font tags belong in the head, where the browser meets them before the
   half-megabyte of inline CSS; build.mjs writes them at the top of the page
   so the preview works on its own, and they are lifted out of the body here */
let fontLinks = "";
html = html.replace(/<link rel="preconnect" href="https:\/\/fonts\.[^>]*>\s*/g, "")
           .replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>\s*/g, m => {
             /* the Arabic face is the only one fetched from outside, and only an
                Arabic page needs it: it no longer holds up the first paint of
                every page in every language (Lighthouse measured 600ms on a
                phone). It arrives in the background and swaps in. */
             const href = /href="([^"]+)"/.exec(m)[1];
             fontLinks = `<link rel="stylesheet" href="${href}" media="print" onload="this.media='all'"><noscript><link rel="stylesheet" href="${href}"></noscript>`; return ""; });
/* every asset path becomes relative, so the page works under a sub-path such as /isracard/ */
html = html.replace(/(["'(=,\s])\/(img\/|f\/|v\/|icon-|favicon\.|og\.jpg|site\.webmanifest)/g, "$1$2");
/* The stylesheet and the large scripts leave the page and become files with
   their content's hash in the name. The home page, the Hebrew page and every
   document then share one cached copy instead of each carrying half a
   megabyte inline, and a returning reader downloads only what changed. The
   scripts keep their order and stay synchronous at the end of the body, so
   they run exactly as they did inline. */

const crypto = await import("node:crypto");
const ASSETS = path.join(outDir, "assets");
fs.rmSync(ASSETS, { recursive: true, force: true }); fs.mkdirSync(ASSETS, { recursive: true });
const hashOf = t => crypto.createHash("sha1").update(t).digest("hex").slice(0, 10);
let cssLink = "";
/* the two faces every page sets first, asked for before the stylesheet is read */
const fontPreload = ["jost-normal-latin"].map(k => { const f = fs.readdirSync(path.join(path.dirname(path.resolve(src)), "public/fonts")).find(x => x.startsWith(k + "-") && x.endsWith(".woff2"));
  return f ? `<link rel="preload" as="font" type="font/woff2" href="fonts/${f}" crossorigin>` : ""; }).filter(Boolean).join("\n");
html = html.replace(/<style>([\s\S]*?)<\/style>\s*/, (m0, css) => { css = css.replace(/url\(fonts\//g, "url(../fonts/"); const n = "silavu." + hashOf(css) + ".css"; fs.writeFileSync(path.join(ASSETS, n), css); cssLink = '<link rel="stylesheet" href="assets/' + n + '">'; return ""; });
let jsN = 0;
html = html.replace(/<script>([\s\S]*?)<\/script>/g, (m0, code) => {
  if (code.length < 4000) return m0;
  const n = "s" + (++jsN) + "." + hashOf(code) + ".js"; fs.writeFileSync(path.join(ASSETS, n), code);
  return '<script src="assets/' + n + '"></script>';
});
const BUILD = (process.env.GITHUB_SHA || "dev").slice(0, 12);
/* What the tab and a search result say. Short, in the form the established
   houses use: the name, then what it is. The Hebrew page has its own. */
const TITLE = SEO.home.title;
/* the sharing picture: the one chosen in the admin (a library picture, made
   1254 pixels on its long side at publish), or the designed og.jpg */
const SHARE = (() => {
  const im = SEO.home && SEO.home.image, m = im && /^media:([0-9a-f-]{36})$/.exec(im.media || "");
  if (!m || !(im.w > 0 && im.h > 0)) return null;
  const k = Math.min(1, 1254 / Math.max(im.w, im.h));
  return { url: `${base}/img/m-${m[1]}-1254.jpg`, w: Math.round(im.w * k), h: Math.round(im.h * k), alt: String((im.alt && im.alt.en) || "SILAVU").replace(/"/g, "&quot;").replace(/</g, "&lt;") };
})();
const OG_IMG = SHARE ? SHARE.url : `${base}/og.jpg?v=7`;
const DESC = SEO.home.description;
const head = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">${/^https:/.test(base) ? '\n<meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests; object-src \'none\'; base-uri \'self\'">' : ""}
<title data-en="${TITLE.en}" data-he="${TITLE.he}">${TITLE.en}</title>
<meta name="description" content="${DESC.en}">
<link rel="canonical" href="${base}/">
<meta name="theme-color" content="#000000">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="SILAVU">
<meta name="silavu-build" content="${BUILD}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<meta name="author" content="SILAVU">
<meta name="format-detection" content="telephone=no">
<link rel="alternate" hreflang="en" href="${base}/">
<link rel="alternate" hreflang="he" href="${base}/he/">
<link rel="alternate" hreflang="x-default" href="${base}/">
<meta property="og:locale" content="en_US">
<meta property="og:locale:alternate" content="he_IL">
<meta property="og:locale:alternate" content="fr_FR">
<meta property="og:locale:alternate" content="ar_AE">
<meta property="og:locale:alternate" content="ru_RU">
<meta property="og:type" content="website">
<meta property="og:site_name" content="SILAVU">
<meta property="og:title" content="SILAVU | The Line of Desire">
<meta property="og:description" content="${DESC.en}">
<meta property="og:image" content="${OG_IMG}">
<meta property="og:image:secure_url" content="${OG_IMG}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="${SHARE ? SHARE.w : 1200}">
<meta property="og:image:height" content="${SHARE ? SHARE.h : 630}">
<meta property="og:image:alt" content="${SHARE ? SHARE.alt : "The SILAVU mark in white on black, above the words Private high jewellery, Dubai and Tel Aviv"}">
<meta property="og:url" content="${base}/">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="SILAVU | The Line of Desire">
<meta name="twitter:description" content="${DESC.en}">
<meta name="twitter:image" content="${OG_IMG}">
<meta name="twitter:image:alt" content="${SHARE ? SHARE.alt : "The SILAVU mark in white on black, above the words Private high jewellery, Dubai and Tel Aviv"}">
<link rel="icon" href="favicon.ico?v=6" sizes="48x48 32x32 16x16">
<link rel="icon" href="icon-32.png?v=6" type="image/png" sizes="32x32">
<link rel="icon" href="icon-16.png?v=6" type="image/png" sizes="16x16">
<link rel="icon" href="favicon.svg?v=6" type="image/svg+xml" sizes="any">
<link rel="apple-touch-icon" href="icon-180.png?v=6" sizes="180x180">
<link rel="manifest" href="site.webmanifest?v=6">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${fontLinks}
${fontPreload}
${cssLink}
<link rel="preload" as="image" fetchpriority="high" media="(min-width: 900px)" href="img/hero-1600.jpg" imagesrcset="img/hero-1600.jpg 1600w, img/hero-2560.jpg 2560w, img/hero-3840.jpg 3840w" imagesizes="100vw">
<link rel="preload" as="image" fetchpriority="high" media="(max-width: 899px)" href="img/herov-1080.jpg" imagesrcset="img/herov-1080.jpg 1080w, img/herov-1440.jpg 1440w" imagesizes="100vw">
<script type="application/ld+json">${JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "JewelryStore"],
      "@id": base + "/#house",
      "name": "SILAVU",
      "alternateName": ["Silavu", "SILAVU Jewellery", "SILAVU Fine Jewellery"],
      "slogan": "The Line of Desire",
      "description": "A private high-jewellery house in Dubai and Tel Aviv. House collection, bespoke commissions and the SILAVU Line, by appointment.",
      "url": base + "/",
      ...(sameAs.length ? { "sameAs": sameAs } : {}),
      "address": [
        { "@type": "PostalAddress", "addressLocality": "Dubai", "addressCountry": "AE" },
        { "@type": "PostalAddress", "addressLocality": "Tel Aviv", "addressCountry": "IL" }
      ],
      "logo": base + "/icon-512.png",
      "image": base + "/og.jpg",
      "email": "concierge@silavu.com",
      "priceRange": "$$$$",
      "currenciesAccepted": "AED, ILS, USD, EUR",
      "knowsLanguage": ["en", "he", "fr", "ar", "ru"],
      "areaServed": [{ "@type": "Country", "name": "United Arab Emirates" }, { "@type": "Country", "name": "Israel" }],
      "location": [
        { "@type": "Place", "name": "SILAVU Dubai", "address": { "@type": "PostalAddress", "addressLocality": "Dubai", "addressCountry": "AE" } },
        { "@type": "Place", "name": "SILAVU Tel Aviv", "address": { "@type": "PostalAddress", "addressLocality": "Tel Aviv", "addressCountry": "IL" } }
      ],
      "makesOffer": { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Private viewing", "serviceType": "By appointment" } }
    },
    {
      "@type": "WebSite",
      "@id": base + "/#site",
      "url": base + "/",
      "name": "SILAVU",
      "inLanguage": ["en", "he", "fr", "ar", "ru"],
      "publisher": { "@id": base + "/#house" }
    },
    /* The collection, straight out of pieces.mjs. It used to be typed in here
       by hand and had drifted: it advertised three Monogram pieces and gave
       every one of them a price of zero, which is both untrue and the kind of
       thing a search engine holds against you. Now it cannot drift, and a
       piece quoted to its stones simply carries no price. */
    {
      "@type": "ItemList",
      "@id": base + "/#collection",
      "name": "The SILAVU Collection",
      "itemListOrder": "https://schema.org/ItemListOrderAscending",
      "numberOfItems": PIECES.filter(p => !p.exceptional).length,
      "itemListElement": PIECES.filter(p => !p.exceptional).map(function (p, i) {
        const plain = s => String(s).replace(/<[^>]+>/g, "");
        return {
          "@type": "ListItem", "position": i + 1,
          "item": {
            "@type": "Product",
            "@id": base + "/pieces/" + p.id + "/#product",
            "url": base + "/pieces/" + p.id + "/",
            "name": plain(p.name.en),
            "sku": p.ref.replace(/·/g, "-"),
            "description": plain(p.line.en) + (p.story ? " " + plain(p.story.en) : ""),
            "material": (p.specs.find(function (r) { return /Metal|Centre stone/.test(r[0].en); }) || [, { en: "" }])[1].en,
            "image": p.shots.map(function (sh) { return base + "/img/" + sh.img + "-" + p.widths[p.widths.length - 1] + ".jpg"; }).slice(0, 3),
            "brand": { "@id": base + "/#house" },
            "category": p.cat,
            "additionalProperty": p.specs.map(function (r) {
              return { "@type": "PropertyValue", "name": r[0].en, "value": plain(r[1].en) };
            }),
            "offers": offerOf(p, base + "/pieces/" + p.id + "/")
            /* no "offers": an Offer without a price is not valid for product
               results, and the house does not publish prices; the pieces are
               quoted on request, which the page itself says in words */
          }
        };
      })
    }
  ]
})}</script>
<script>window.__silavuBuild="${BUILD}";</script>
</head>
<body>
`;
const SRCDIR = path.dirname(path.resolve(src));
fs.mkdirSync(outDir, { recursive: true });
const INK = `html body #hero .hshade{background:linear-gradient(to top,rgba(255,255,255,.72) 0%,rgba(255,255,255,.34) 32%,rgba(255,255,255,0) 60%),linear-gradient(to bottom,rgba(255,255,255,.6),rgba(255,255,255,0) 26%)!important}
@media (min-width:900px){html body #hero .hshade{background:linear-gradient(90deg,rgba(255,255,255,.62) 0%,rgba(255,255,255,.3) 28%,rgba(255,255,255,0) 48%),linear-gradient(to bottom,rgba(255,255,255,.5),rgba(255,255,255,0) 22%)!important}}
html body #hero .hcap::before{background:radial-gradient(ellipse 60% 58% at 50% 55%,rgba(255,255,255,.5) 0%,rgba(255,255,255,.3) 46%,rgba(255,255,255,0) 100%)!important}
#hero .hlight,#hero .hseam{display:none}
#hero .hcap .h em,#hero .hcap .h em *{background:none!important;-webkit-text-fill-color:#16130f!important;filter:none!important}
#header:not(.scrolled)::before{opacity:0!important}
#header:not(.scrolled) .lang,#header:not(.scrolled) .btn{background:rgba(255,255,255,.55)!important}
#hero .hcap,#hero .hcap *,#hero .hfacts,#hero .hfacts *{color:#16130f!important;text-shadow:none!important}
#hero .hcap .btn{border-color:rgba(22,19,15,.45)!important}
#hero .hcap .btn:first-child{background:#16130f!important;color:#f6f2ea!important;border-color:#16130f!important}
#hero .hcap .btn:first-child *{color:#f6f2ea!important}
#header:not(.scrolled),#header:not(.scrolled) *{color:#16130f!important;text-shadow:none!important}
#header:not(.scrolled) a,#header:not(.scrolled) button{border-color:rgba(22,19,15,.35)!important}`;
/* On a screen wider than the film, filling it cut the film's top and bottom
   away (on a 4:1 window, the pendant itself): there the whole frame is shown
   instead, at the right, its left edge fading into the white, and the words
   stand on the white beside it (the film is as wide as 16/9 of the opening's
   height, which is the screen's but never under 640 px; on a narrower screen,
   a phone on its side, the opening is not that wide and the film fills it) */
const WHOLE = `@media (min-aspect-ratio:16/9) and (max-aspect-ratio:14/5) and (min-width:1138px){html body #hero{background:#f3f3f5}
html body #hero .hv{--fw:max(177.78svh,1138px);object-fit:contain!important;object-position:100% 50%!important;-webkit-mask-image:linear-gradient(90deg,transparent calc(100% - var(--fw)),#000 calc(100% - var(--fw) * .9));mask-image:linear-gradient(90deg,transparent calc(100% - var(--fw)),#000 calc(100% - var(--fw) * .9))}}`;
/* Screens of 2.8:1 and wider (a 49" ultrawide is 32:9): the whole frame
   would leave half the opening empty, so the film has a cut of its own
   (hero-lumiere-assets.sh, "-uw"), filling the width; the words get room to
   stand on two lines, sized by the screen's height */
const ULTRA_MQ = "(min-aspect-ratio: 14/5) and (min-width: 1800px)";
const ULTRA = `@media ${ULTRA_MQ}{html body #hero .hv{object-fit:cover!important;object-position:100% 50%!important;-webkit-mask-image:none!important;mask-image:none!important}}
@media (min-aspect-ratio:2/1) and (min-width:1800px){html body #hero .hcap{max-width:min(680px,34vw)!important}html body #hero .hcap .h{font-size:clamp(2.6rem,6.2vh,5.6rem)!important}html body #hero .hcap .k{white-space:nowrap}}`;
/* the film's ultrawide cut, where the film has one: its first frame in the
   opening picture, and the film itself chosen before the page asks for it */
const ultraCut = film => film === "hero-lumiere" ? h => h
  .replace(/<source media="\(max-width:899px\)"/, `<source media="${ULTRA_MQ}" srcset="img/${film}-uw-2560.jpg 2560w, img/${film}-uw-3840.jpg 3840w" sizes="100vw">\n      $&`)
  .replace(/(<video class="hv" id="herovid"[^>]*?)( aria-hidden="true">)/, `$1 data-src-uw="v/${film}-uw.mp4"$2`)
  .replace(/(<video class="hv" id="herovid"[^>]*>\s*<\/video>)/, `$1<script>(function(v){if(v&&matchMedia("${ULTRA_MQ}").matches){v.setAttribute("data-src",v.getAttribute("data-src-uw"));v.removeAttribute("data-src-4k")}})(document.getElementById("herovid"))</script>`) : h => h;
/* The opening film of the live pages (18 Oct 2026): "LUMIÈRE", tried on
   /test3/ (hero-lumiere-assets.sh), with the words in ink. The test pages are
   made from the page as it was built, before this. */
const LIVE_FILM = "hero-lumiere";
/* the words to the left, as on /test3/ (src/test3.css), so the pieces and
   her hand stay in view */
const LEFT = `@media (min-width:900px){#hero .hcap{left:clamp(32px,5vw,88px)!important;right:auto!important;bottom:auto!important;top:50%!important;transform:translateY(-38%)!important;max-width:min(360px,23vw)!important;align-items:flex-start!important;text-align:start!important}
#hero .hcap .h{font-size:clamp(2.4rem,3.6vw,4rem)!important;line-height:1.02!important;text-wrap:balance}
#hero .hcap .p{max-width:30ch!important;margin-inline:0!important}
#hero .hcap .hacts{justify-content:flex-start!important;flex-wrap:wrap}
#hero .hcap>*,#hero .hcap .h,#hero .hcap .p,#hero .hcap .k{text-align:start!important;margin-inline:0!important;align-self:flex-start!important}
#hero .hv{object-position:0% 50%!important}
html[dir] #hero .hcap{left:clamp(32px,5vw,88px)!important;right:auto!important}}`;
const liveHead = head
  .replace(/<link rel="preload" as="image"[^>]*herov?-[^>]*>\n/g, "")
  .replace("</head>", `<link rel="preload" as="image" fetchpriority="high" media="(min-width: 900px)" href="img/${LIVE_FILM}-1920.jpg" imagesrcset="${[1600, 1920, 2560, 3840].map(w => `img/${LIVE_FILM}-${w}.jpg ${w}w`).join(", ")}" imagesizes="100vw">
<link rel="preload" as="image" fetchpriority="high" media="(max-width: 899px)" href="img/${LIVE_FILM}-v-1080.jpg" imagesrcset="img/${LIVE_FILM}-v-1080.jpg 1080w, img/${LIVE_FILM}-v-1216.jpg 1216w" imagesizes="100vw">
<style>@media (max-width:899px){#hero .hv{object-position:50% 50%}}${LEFT}\n${INK}\n${WHOLE}\n${ULTRA}</style>
</head>`);
const liveHtml = ultraCut(LIVE_FILM)(html
  .replace(/<source media="\(max-width:899px\)" srcset="img\/herov-[^>]*>/, `<source media="(max-width:899px)" srcset="img/${LIVE_FILM}-v-1080.jpg 1080w, img/${LIVE_FILM}-v-1216.jpg 1216w" sizes="100vw">`)
  .replace(/(<img class="hv" id="heroimg") src="[^"]*" srcset="[^"]*"/, `$1 src="img/${LIVE_FILM}-1920.jpg" srcset="${[1600, 1920, 2560, 3840].map(w => `img/${LIVE_FILM}-${w}.jpg ${w}w`).join(", ")}"`)
  .replace(/(<img class="hv" id="heroimg"[^>]*?) alt="[^"]*" data-alt-he="[^"]*"/, `$1 alt="The SILAVU SOUL pendant on a woman's skin, above the neckline of a black silk dress, its pavé diamonds catching the light" data-alt-he="תליון SILAVU SOUL על עורה של אישה, מעל מחשוף שמלת משי שחורה, יהלומי הפאווה שלו תופסים את האור"`)
  .replace(/<video class="hv" id="herovid"[^>]*>/, `<video class="hv" id="herovid" muted playsinline loop autoplay preload="metadata" data-src="v/${LIVE_FILM}.mp4" data-src-m="v/${LIVE_FILM}-v.mp4" data-src-4k="v/${LIVE_FILM}-4k.mp4" aria-hidden="true">`));
if (!liveHtml.includes(`data-src="v/${LIVE_FILM}.mp4"`) || !liveHtml.includes(`${LIVE_FILM}-v-1080.jpg`) || !liveHtml.includes(`src="img/${LIVE_FILM}-1920.jpg"`) || !liveHead.includes(`${LIVE_FILM}-v-1080.jpg`)) throw new Error("the live opening film could not be set: the hero markup has changed");
fs.writeFileSync(path.join(outDir, "index.html"), liveHead + liveHtml + "\n</body>\n</html>\n");

/* The Hebrew page. Same page, at its own address, so a search engine can find
   and show the Hebrew: the text is written into the markup here rather than
   swapped in by the script after load, the head speaks Hebrew, and both pages
   name each other. Every element that carries data-he gets that as its
   content, which is exactly what the script does when someone picks Hebrew.
   Written for the page as built here, and again for the home page that takes
   /test3/'s chapters (below), so the two languages stay one page. */
writeHebrew(liveHtml, liveHead);
function writeHebrew(html, head) {
  const unA = v => v.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
  /* scripts, styles and SVG text are left exactly as they are */
  const masked = html.replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/gi, m => " ".repeat(m.length));
  const stack = [], cuts = [];
  const re = /<(\/?)([a-zA-Z][\w-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g;
  let m;
  while ((m = re.exec(masked))) {
    const close = m[1] === "/", name = m[2].toLowerCase(), attrs = m[3];
    if (!close) {
      if (VOID.has(name) || /\/\s*$/.test(attrs)) continue;
      const he = attrs.match(/\sdata-he="([^"]*)"/);
      stack.push({ name, from: re.lastIndex, he: he ? unA(he[1]) : null });
    } else {
      let i = stack.length - 1;
      while (i >= 0 && stack[i].name !== name) i--;
      if (i < 0) continue;
      const el = stack[i]; stack.length = i;
      if (el.he != null) cuts.push([el.from, m.index, el.he]);
    }
  }
  /* the outermost element wins: its new content replaces whatever was inside */
  cuts.sort((x, y) => x[0] - y[0] || y[1] - x[1]);
  let out = "", at = 0, end = -1;
  for (const [from, to, he] of cuts) {
    if (from < end) continue;
    out += html.slice(at, from) + (/[\u0590-\u05ff]/.test(he) ? '<bdi dir="rtl">' + he.replace(/[0-9][0-9.,]*(?: *[–—-] *[0-9][0-9.,]*)+(?: +[A-Za-z]+)?|[0-9][0-9.,]*(?: *[×=] *[0-9][0-9.,]*)* +[A-Za-z]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+[.][A-Za-z]{2,}/g, '<bdi dir="ltr">$&</bdi>') + "</bdi>" : (/[A-Za-z]/.test(he) ? '<bdi dir="ltr">' + he + "</bdi>" : he)); at = to; end = to;
  }
  const heHtml = (out + html.slice(at)).replace(/alt="([^"]*)" data-alt-he="([^"]*)"/g, 'alt="$2" data-alt-en="$1" data-alt-he="$2"')
    /* a piece's own page, from the Hebrew page, is its Hebrew page */
    .replace(/href="pieces\//g, 'href="he/pieces/')
    .replace(/href="collection\//g, 'href="he/collection/');
  const heHead = head
    .replace('<html lang="en">', '<html lang="he" dir="rtl" data-lang="he" data-ns="1">')
    .replace(/<head>\n/, '<head>\n<base href="../">\n')
    .replace(/<title[^>]*>[^<]*<\/title>/, m => m.replace(/>[^<]*</, ">" + TITLE.he + "<"))
    .replace(/(<meta name="description" content=")[^"]*/, "$1" + DESC.he)
    .replace(`<link rel="canonical" href="${base}/">`, `<link rel="canonical" href="${base}/he/">`)
    .replace('<meta property="og:locale" content="en_US">', '<meta property="og:locale" content="he_IL">')
    .replace('<meta property="og:locale:alternate" content="he_IL">', '<meta property="og:locale:alternate" content="en_US">')
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${base}/he/`)
    .replace(/(<meta property="og:title" content=")[^"]*/, "$1SILAVU | The Line of Desire")
    .replace(/(<meta name="twitter:title" content=")[^"]*/, "$1SILAVU | The Line of Desire")
    .replace(/(<meta property="og:description" content=")[^"]*/, "$1" + DESC.he)
    .replace(/(<meta name="twitter:description" content=")[^"]*/, "$1" + DESC.he)
    .replace('<script>window.__silavuBuild', '<script>window.__pageLang="he";window.__silavuBuild');
  fs.mkdirSync(path.join(outDir, "he"), { recursive: true });
  fs.writeFileSync(path.join(outDir, "he", "index.html"), heHead + heHtml + "\n</body>\n</html>\n");
  console.log("hebrew page:", cuts.length, "strings written in");
}
/* /test/ and /test-white/: the home page with a candidate hero loop, for the
   house to look at before it replaces the one on the live page. Not listed,
   not indexed, not counted; the films and their stills come from
   hero-test-assets.sh (the dark one) and hero-white.py (the white one). The
   white one sets the hero's words in ink, since they are white on the film. */
/* the emblem in metal (src/emb3d.js), tried on /test/ only: the library and
   its two helpers are copied from node_modules, their imports pointed at
   each other, and the module is loaded when the chapter comes near */
const EMB3D = (() => {
  const nm = path.join(path.dirname(path.resolve(src)), "..", "node_modules", "three");
  if (!fs.existsSync(path.join(nm, "build", "three.module.min.js"))) { console.warn("emblem 3D skipped: three is not installed"); return null; }
  const d3 = path.join(outDir, "3d"); fs.mkdirSync(d3, { recursive: true });
  const local = f => fs.readFileSync(f, "utf8").replace(/from\s*['"]three['"]/g, "from './three.module.min.js'");
  fs.copyFileSync(path.join(nm, "build", "three.module.min.js"), path.join(d3, "three.module.min.js"));
  fs.writeFileSync(path.join(d3, "SVGLoader.js"), local(path.join(nm, "examples", "jsm", "loaders", "SVGLoader.js")));
  fs.writeFileSync(path.join(d3, "RoomEnvironment.js"), local(path.join(nm, "examples", "jsm", "environments", "RoomEnvironment.js")));
  const js = fs.readFileSync(path.join(path.dirname(path.resolve(src)), "src", "emb3d.js"), "utf8"), v = hashOf(js);
  fs.writeFileSync(path.join(d3, "emb3d.js"), js);
  return {
    css: `#enquire .embpave{display:none!important}
#enquire .embart canvas.emb3d{position:absolute;left:-30%;top:-15%;width:160%;height:130%;pointer-events:none;opacity:0;transform:scale(.94);transition:opacity 1.6s ease,transform 2.2s cubic-bezier(.2,.8,.2,1)}
#enquire .emb.e3d .embart canvas.emb3d{opacity:1;transform:none}
#enquire .emb.e3d .embsvg,#enquire .emb.e3d .embshine,#enquire .emb.e3d .embart::after{opacity:0!important;transition:opacity 1.2s ease}
#enquire .emb.e3d .embtilt{transform:scale(var(--sc,1))!important}`,
    /* The emblem is built (the outline extruded, the metal's shader compiled:
       about a second of work on a phone) only while the reader has stopped
       scrolling, and once it is within a few screens; the library itself is
       fetched when the page is idle. Built on the way past, as it was, it froze
       the scroll into the enquiry. Until it is built the drawn emblem shows. */
    js: `<script type="module">(function(){var emb=document.getElementById("emb"),host=emb&&emb.querySelector(".embart"),p=emb&&emb.querySelector(".embfill");if(!host||!p||matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window))return;var w=parseFloat((emb.querySelector(".embsvg").getAttribute("viewBox")||"0 0 872 1000").split(" ")[2]);var ric=window.requestIdleCallback||function(f){return setTimeout(f,200)},mod=null,near=false,done=false,last=0,wait=0;function lib(){return mod||(mod=import("./3d/emb3d.js?v=${v}"))}function quiet(){wait=0;if(done||!near)return;if(performance.now()-last<450){wait=setTimeout(quiet,250);return}done=true;ric(function(){lib().then(function(m){m.start(emb,host,p.getAttribute("d"),w)}).catch(function(){})},{timeout:1500})}addEventListener("scroll",function(){last=performance.now();if(near&&!done&&!wait)wait=setTimeout(quiet,450)},{passive:true});var go=function(){ric(function(){lib().catch(function(){})},{timeout:5000})};if(document.readyState==="complete")go();else addEventListener("load",go,{once:true});var io=new IntersectionObserver(function(es){if(!es.some(function(e){return e.isIntersecting}))return;io.disconnect();near=true;quiet()},{rootMargin:"250% 0px"});io.observe(emb)})();</script>`,
  };
})();
/* /test2/: the next round, all at once (src/test2.css, src/test2.js): "Find
   her piece", and the buttons' hover on a computer */
const T2 = (() => {
  const q = v => String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const E = (en, he) => `data-en="${q(en)}" data-he="${q(he)}"`;
  const t = (tag, cls, en, he, extra = "") => `<${tag}${cls ? ` class="${cls}"` : ""}${extra}><span ${E(en, he)}>${en}</span></${tag}>`;
  const opt = (v, en, he) => `<button type="button" class="chip gq" data-v="${v}"><span ${E(en, he)}>${en}</span></button>`;
  const step = (k, qen, qhe, opts) => `<div class="gstep" data-k="${k}" role="group" aria-labelledby="gq-${k}">${t("p", "gq-t", qen, qhe, ` id="gq-${k}"`)}<div class="gopts">${opts.map(o => opt(...o)).join("")}</div></div>`;
  const html = `<section id="guide" data-n="" data-title-en="Find her piece" data-title-he="מצאו את התכשיט שלה" aria-label="Find her piece">
  <div class="gin">
    ${t("div", "gk", "A private guide · Three questions", "מדריך פרטי · שלוש שאלות")}
    ${t("h2", "", "Find her piece", "מצאו את התכשיט שלה")}
    ${t("p", "gsub", "Three short questions, and the house suggests the piece that suits her.", "שלוש שאלות קצרות, ונציע לכם את התכשיט שמתאים לה.")}
    <div class="gbar" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="gqnav"><button type="button" class="gback" hidden><span ${E("Back", "חזרה")}>Back</span></button><span class="gprog" aria-live="polite" ${E("Question 1 of 3", "שאלה 1 מתוך 3")}>Question 1 of 3</span></div>
    <div class="gstage">
      ${step("moment", "What is the occasion?", "מה האירוע?", [["anniversary", "An anniversary", "יום נישואין"], ["birthday", "A birthday", "יום הולדת"], ["promise", "A promise", "הבטחה"], ["because", "Just because", "סתם כי מתחשק"]])}
      ${step("how", "How does she wear jewellery?", "איך היא אוהבת לענוד תכשיטים?", [["quiet", "Every day, quietly", "כל יום, בעדינות"], ["layered", "Layered, piece on piece", "בשכבות, כמה יחד"], ["noticed", "One piece that is noticed", "תכשיט אחד שבולט"]])}
      ${step("where", "Where would she wear it?", "איפה היא תענוד אותו?", [["neck", "At her neck", "על הצוואר"], ["wrist", "On her wrist", "על פרק היד"], ["hand", "On her hand", "על האצבע"]])}
      <div class="gstep gres-in" data-k="result"><div class="gres">
        <div class="gpic"><img alt="" loading="lazy" decoding="async"></div>
        <div><div class="gfor"></div><div class="gname"></div><p class="gwhy"></p>
          <div class="gacts"><a class="btn solid gbook" href="#concierge"><span ${E("Book a private viewing", "קביעת פגישה פרטית")}>Book a private viewing</span></a><a class="btn gview" href="#collection"><span ${E("View the piece", "לצפייה בתכשיט")}>View the piece</span></a></div>
          <button type="button" class="gagain"><span ${E("Start again", "להתחיל מחדש")}>Start again</span></button></div>
      </div></div>
    </div>
  </div>
</section>
`;
  const dir = path.join(path.dirname(path.resolve(src)), "src");
  return {
    css: fs.readFileSync(path.join(dir, "test2.css"), "utf8"),
    js: "<script>" + fs.readFileSync(path.join(dir, "test2.js"), "utf8") + "</script>",
    inject: [['<section id="enquire"', html]],
  };
})();
/* /test2/: the page recomposed around the jewellery (QA brief, 11 Oct 2026).
   The collection follows the opening and the handwritten signature that leads
   into it; the signature statement, the box and the stone become one story of
   how a piece is made, after the pieces. Nothing is rewritten: the same sections, in a different order. */
const LAYOUT = (() => {
  /* the guide sits beside the pieces, for the reader who has not chosen yet;
     the signature statement is no longer a section of its own: it becomes the
     box's first line, over the closed box with the mark on its lid */
  const ORDER = ["hero", "craft", "collection", "guide", "inside", "details", "macro", "build", "enquire", "end"], OPTIONAL = ["details"];
  const NUM = { collection: "01", inside: "02", build: "03", enquire: "04" };
  const edit = html => {
    const re = /<section id="([a-z]+)"/g, at = [];
    let m; while ((m = re.exec(html))) at.push({ id: m[1], i: m.index });
    const main0 = at.find(x => x.id === "hero"), endAt = html.indexOf("</main>");
    if (!main0 || endAt < 0) return null;
    const top = at.filter(x => x.i >= main0.i && x.i < endAt);
    const chunk = {};
    top.forEach((x, k) => { chunk[x.id] = html.slice(x.i, k + 1 < top.length ? top[k + 1].i : endAt); });
    const sig = chunk.house && chunk.house.match(/<h2 class="h2[^"]*" (data-en="[^"]*" data-he="[^"]*")>([\s\S]*?)<\/h2>/);
    if (!sig || !chunk.inside) return null;
    chunk.inside = chunk.inside.replace(/<h2 class="h2 bt" data-en="[^"]*" data-he="[^"]*">[\s\S]*?<\/h2>/, `<h2 class="h2 bt" ${sig[1]}>${sig[2]}</h2>`);
    if (ORDER.some(id => !chunk[id] && !OPTIONAL.includes(id))) return null;
    const body = ORDER.filter(id => chunk[id]).map(id => chunk[id].replace(/^(<section id="[a-z]+"[^>]*?) data-n="[^"]*"/, (s0, h) => NUM[id] ? `${h} data-n="${NUM[id]}"` : s0)).join("");
    return html.slice(0, main0.i) + body + html.slice(endAt);
  };
  return { edit };
})();
/* /test3/: /test2/ refined by the motion rules (12 Oct 2026): src/test3.css
   and src/test3.js, the close-up strip between the box and the stones, one
   name for the booking button, and the signature written without stones */
const T3 = (() => {
  const q = v => String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const E = x => `data-en="${q(x.en)}" data-he="${q(x.he)}"`;
  /* Up close, worn: one campaign photograph for each piece, the piece itself
     reproduced from the house's own product photographs onto a model
     (public/models). Each links to the piece's page. */
  const W = [900, 1400, 2000];
  const looks = [
    { id: "ring", img: "ring", alt: { en: "A woman wearing the SILAVU ICON ring, her hand resting at her jaw", he: "אישה עונדת את טבעת SILAVU ICON, ידה מונחת על קו הלסת" } },
    { id: "pave", img: "necklace", alt: { en: "A woman wearing the SILAVU SOUL necklace, the pendant below her collarbones", he: "אישה עונדת את שרשרת SILAVU SOUL, התליון מתחת לעצמות הבריח" } },
    { id: "knot", img: "bracelet", alt: { en: "A woman wearing the SILAVU MOMENT bracelet, her hand on her shoulder", he: "אישה עונדת את צמיד SILAVU MOMENT, ידה על כתפה" } }
  ].map(l => ({ ...l, p: PIECES.find(x => x.id === l.id) })).filter(l => l.p);
  const look = l => `<figure class="wlk"><a class="wlkpic" href="pieces/${l.p.id}/"><img src="models/${l.img}-1400.jpg" srcset="${W.map(w => `models/${l.img}-${w}.jpg ${w}w`).join(", ")}" sizes="(min-width:760px) 33vw, 84vw" width="2000" height="2500" loading="lazy" decoding="async" alt="${q(l.alt.en)}" data-alt-he="${q(l.alt.he)}"></a>
      <figcaption><span class="k" ${E(l.p.kind)}>${l.p.kind.en}</span><a class="wlknm" href="pieces/${l.p.id}/" ${E(l.p.name)}>${l.p.name.en}</a></figcaption></figure>`;
  const html = looks.length === 3 ? `<section id="details" data-n="" data-title-en="Up close" data-title-he="מקרוב" aria-label="Up close">
  <div class="dthd"><div class="k" ${E({ en: "Worn", he: "ענוד" })}>Worn</div><h2 class="h2" ${E({ en: "Up <em>close.</em>", he: "<em>מקרוב.</em>" })}>Up <em>close.</em></h2></div>
  <div class="wlkrow">${looks.map(look).join("")}</div>
</section>
` : "";
  /* Build your bracelet: the 3D opens the chapter, and a photograph of the
     bracelet in the cut and metal chosen is the second view (public/line,
     one for each of 8 cuts x 4 metals, made from the configurator's own
     render at 6 ct); the 3D sleeps while the photograph is showing */
  const VT = 'class="vtb" type="button" role="tab"';
  const ph = { en: "Photographed at 6 carats. In 3D, at yours.", he: "צולם ב־6 קראט. בתלת־ממד, במשקל שבחרתם." };
  const lineSwap = [
    ['<button class="vtb on" type="button" role="tab" aria-selected="true" data-view="line" data-en="The Line" data-he="הקו">The Line</button>',
     `<button class="vtb on" type="button" role="tab" aria-selected="true" data-view="line" data-en="In 3D" data-he="בתלת־ממד">In 3D</button><button ${VT} aria-selected="false" data-view="photo" data-en="Photograph" data-he="צילום">Photograph</button>`],
    ['<canvas id="bcv"', `<div class="bph"><img alt="" decoding="async"><img alt="" decoding="async"></div><p class="bphnote k" ${E(ph)} hidden>${ph.en}</p><canvas id="bcv"`],
    /* the drawing (minified) learns the third view, and the 3D sleeps behind it */
    [/(\w+)\.classList\.toggle\("wrist","wrist"===(\w+)\)/, '$1.classList.toggle("wrist","wrist"===$2),$1.classList.toggle("photo","photo"===$2)'],
    [/if\((\w+)\.classList\.contains\("wrist"\)\|\|document\.hidden\)return (\w+)\(\)/, 'if($1.classList.contains("wrist")||$1.classList.contains("photo")&&!document.querySelector(".bstage.open")&&!document.documentElement.classList.contains("silavu-play")||document.hidden)return $2()']
  ];
  /* SOUL, in three dimensions: the house's model rendered as 96 frames
     (website/tools/soul-seq.py, in public/soul3d) that the scroll plays
     (src/test3.js), between the signature and the collection */
  const w3 = (from, to, inner) => `<div class="s3w" data-from="${from}" data-to="${to}">${inner}</div>`;
  const soul = PIECES.find(x => x.id === "pave");
  const s3 = soul && fs.existsSync(path.join(path.dirname(path.resolve(src)), "public/soul3d/864/f095.webp")) ? `<section id="soul3d" class="ivory paper" data-n="" data-title-en="SOUL" data-title-he="SOUL" aria-label="SOUL, the SILAVU knot in diamonds">
  <div class="s3hold">
    <div class="s3ring" aria-hidden="true"></div>
    <canvas role="img" aria-label="The SILAVU SOUL necklace, the knot in 18K white gold and pavé diamonds, turning in the light" data-alt-he="שרשרת SILAVU SOUL, הקשר בזהב לבן 18K ויהלומי פאווה, מסתובבת באור"></canvas>
    ${w3(0, .22, `<div class="k" ${E({ en: "The signature, in diamonds", he: "החתימה, ביהלומים" })}>The signature, in diamonds</div><h2 class="h2" ${E({ en: "The knot, <em>in diamonds.</em>", he: "הקשר, <em>ביהלומים.</em>" })}>The knot, <em>in diamonds.</em></h2>`)}
    ${w3(.26, .46, `<span class="h2 s3n">163</span><h2 class="h2" ${E({ en: "Diamonds, <em>matched by eye.</em>", he: "יהלומים, <em>מותאמים בעין.</em>" })}>Diamonds, <em>matched by eye.</em></h2><p ${E({ en: "Every brilliant in the pavé is chosen for its size and fire, then set by hand.", he: "כל בריליאנט בפאווה נבחר לפי גודלו והאש שבו, ומשובץ ביד." })}>Every brilliant in the pavé is chosen for its size and fire, then set by hand.</p>`)}
    ${w3(.5, .72, `<div class="k" ${E({ en: "The signature", he: "החתימה" })}>The signature</div><h2 class="h2" ${E({ en: "Two loops, <em>two open arcs.</em>", he: "שתי לולאות, <em>שתי קשתות פתוחות.</em>" })}>Two loops, <em>two open arcs.</em></h2><p ${E({ en: "The SILAVU knot runs through every piece the house makes.", he: "הקשר של SILAVU עובר בכל תכשיט שהבית יוצר." })}>The SILAVU knot runs through every piece the house makes.</p>`)}
    ${w3(.8, 1.01, `<div class="k" ${E(soul.kind)}>${soul.kind.en}</div><h2 class="h2" ${E({ en: "SILAVU <em>SOUL.</em>", he: "SILAVU <em>SOUL.</em>" })}>SILAVU <em>SOUL.</em></h2><p ${E({ en: "18K white gold and pavé diamonds, on a fine chain of 42 cm.", he: "זהב לבן 18K ויהלומי פאווה, על שרשרת עדינה באורך 42 ס״מ." })}>18K white gold and pavé diamonds, on a fine chain of 42 cm.</p><a class="lnk" href="pieces/${soul.id}/" ${E({ en: "View the piece", he: "לתכשיט" })}>View the piece</a>`)}
    <div class="s3bar" aria-hidden="true"><i></i></div>
  </div>
</section>
` : "";
  const dir = path.join(path.dirname(path.resolve(src)), "src");
  return {
    css: fs.readFileSync(path.join(dir, "test3.css"), "utf8"),
    js: "<script>" + fs.readFileSync(path.join(dir, "test3.js"), "utf8") + "</script>",
    inject: [['<header class="sh"', '<script>window.__sgOff = 1; window.__calmBtn = 1; window.__wear3d = 1; window.__neatHeads = 1; window.__phone3d = 1;</script>\n'], ...(html ? [['<section id="macro"', html]] : []), ...(s3 ? [['<section id="collection"', s3]] : [])],
    swap: [['data-en="Private appointment" data-he="פגישה פרטית">Private appointment</a>', 'data-en="Book a private viewing" data-he="פגישה פרטית">Book a private viewing</a>'], ...lineSwap],
  };
})();
const HERO_ALT = {
  "hero-cloche": { en: "The SILAVU necklace, ring and bracelet under a glass cloche on black marble, the Dubai skyline at night behind, a woman's hand resting beside them",
                   he: "שרשרת, טבעת וצמיד של SILAVU תחת פעמון זכוכית על שיש שחור, ברקע קו הרקיע של דובאי בלילה, ויד של אישה מונחת לצידם" },
  "hero-choice": { en: "The SILAVU bracelet, ring and earrings on white marble in morning light, as a woman's hand lifts the SOUL necklace",
                   he: "צמיד, טבעת ועגילים של SILAVU על שיש לבן באור בוקר, ויד של אישה מרימה את שרשרת SOUL" },
  "hero-lumiere": { en: "The SILAVU SOUL pendant on a woman's skin, above the neckline of a black silk dress, its pavé diamonds catching the light",
                    he: "תליון SILAVU SOUL על עורה של אישה, מעל מחשוף שמלת משי שחורה, יהלומי הפאווה שלו תופסים את האור" },
  "hero-dunes": { en: "A woman in a long black silk gown on the crest of a desert dune at sunset, the silk lifted by the wind, the SILAVU SOUL pendant at her throat",
                  he: "אישה בשמלת משי שחורה ארוכה על רכס דיונה במדבר בשקיעה, הרוח מרימה את המשי, תליון SILAVU SOUL על צווארה" },
  "hero-desire": { en: "A woman in a black gown and a long silk cape walks a desert dune at sunset, raises her wrist to the sun, and a line of round diamonds catches the light",
                 he: "אישה בשמלה שחורה ובגלימת משי ארוכה הולכת על דיונה במדבר בשקיעה, מרימה את פרק ידה אל השמש, ושורה של יהלומים עגולים תופסת את האור" },
  "hero-desire4k": { en: "A woman in a black gown and a long silk cape walks a desert dune at sunset, raises her wrist to the sun, and a line of round diamonds catches the light",
                 he: "אישה בשמלה שחורה ובגלימת משי ארוכה הולכת על דיונה במדבר בשקיעה, מרימה את פרק ידה אל השמש, ושורה של יהלומים עגולים תופסת את האור" },
  "hero-desire-hd": { en: "A woman in a black gown and a long silk cape walks a desert dune at sunset, raises her wrist to the sun, and a line of round diamonds catches the light",
                 he: "אישה בשמלה שחורה ובגלימת משי ארוכה הולכת על דיונה במדבר בשקיעה, מרימה את פרק ידה אל השמש, ושורה של יהלומים עגולים תופסת את האור" }
};
/* a test page's chapters (extras: css, js, inject, swap, edit) applied to a
   page. A swap is made in the page, or in the page's own script file that
   holds it: that file is copied under a name of its own, so the live page
   keeps the original */
function withExtras(dir, tHtml, extras) {
  const extra = { css: extras.map(x => x.css).join("\n"), js: extras.map(x => x.js).join(""), inject: extras.flatMap(x => x.inject || []), swap: extras.flatMap(x => x.swap || []), edit: extras.map(x => x.edit).filter(Boolean) };
  tHtml = tHtml.replace(/<\/body>\s*$/, "") + extra.js;
  const has = (t, f) => f.test ? f.test(t) : t.includes(f);
  for (const [from, to] of extra.swap) {
    if (has(tHtml, from)) { tHtml = tHtml.replace(from, to); continue; }
    const ref = [...tHtml.matchAll(/assets\/(s\d+\.[0-9a-f]+\.js)/g)].map(m => m[1]).find(n => has(fs.readFileSync(path.join(ASSETS, n), "utf8"), from));
    if (!ref) { console.warn(`${dir}: ${from} not found`); return null; }
    const code = fs.readFileSync(path.join(ASSETS, ref), "utf8").replace(from, to), n = ref.replace(/\.[0-9a-f]+\.js$/, "." + dir + "." + hashOf(code) + ".js");
    fs.writeFileSync(path.join(ASSETS, n), code); tHtml = tHtml.split("assets/" + ref).join("assets/" + n);
  }
  for (const [mark, add] of extra.inject) { if (!tHtml.includes(mark)) { console.warn(`${dir}: ${mark} not found`); return null; } tHtml = tHtml.replace(mark, add + mark); }
  for (const f of extra.edit) { const t2 = f(tHtml); if (!t2) { console.warn(`${dir}: the layout could not be applied`); return null; } tHtml = t2; }
  return { html: tHtml, css: extra.css };
}
function heroTest(dir, film, css, big, extras) {
  extras = (extras || []).filter(Boolean);
  const extra = extras.length ? { css: extras.map(x => x.css).join("\n"), js: extras.map(x => x.js).join(""), attrs: extras.map(x => x.attrs || "").join(""), inject: extras.flatMap(x => x.inject || []), swap: extras.flatMap(x => x.swap || []), edit: extras.map(x => x.edit).filter(Boolean) } : null;
  const W = big ? [1600, 1920, 2560, 3840] : [1600, 1920], set = W.map(w => `img/${film}-${w}.jpg ${w}w`).join(", ");
  const tHead = head
    .replace(/<head>\n/, `<head>\n<base href="../">\n<script>window.__route="${dir}/"</script>\n`)
    .replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex,nofollow">')
    .replace(/<title[^>]*>[^<]*<\/title>/, m => m.replace(/>[^<]*</, ">SILAVU · hero test<"))
    .replace(/<link rel="preload" as="image"[^>]*herov?-[^>]*>\n/g, "")
    .replace("</head>", `<link rel="preload" as="image" fetchpriority="high" media="(min-width: 900px)" href="img/${film}-1920.jpg" imagesrcset="${set}" imagesizes="100vw">\n` + (big
      ? `<link rel="preload" as="image" fetchpriority="high" media="(max-width: 899px)" href="img/${film}-v-1080.jpg" imagesrcset="img/${film}-v-1080.jpg 1080w, img/${film}-v-1216.jpg 1216w" imagesizes="100vw">`
      : `<link rel="preload" as="image" fetchpriority="high" media="(max-width: 899px)" href="img/${film}-1600.jpg" imagesrcset="img/${film}-1600.jpg 1600w, img/${film}-1920.jpg 1920w" imagesizes="100vw">`) + `\n<style>@media (max-width:899px){#hero .hv{object-position:${big ? 50 : 42}% 50%}}${css}${extra ? extra.css : ""}</style>\n</head>`);
  let tHtml = html
    .replace(/<source media="\(max-width:899px\)" srcset="img\/herov-[^>]*>/, big
      ? `<source media="(max-width:899px)" srcset="img/${film}-v-1080.jpg 1080w, img/${film}-v-1216.jpg 1216w" sizes="100vw">`
      : `<source media="(max-width:899px)" srcset="img/${film}-1600.jpg 1600w, img/${film}-1920.jpg 1920w" sizes="100vw">`)
    .replace(/(<img class="hv" id="heroimg") src="[^"]*" srcset="[^"]*"/, `$1 src="img/${film}-1920.jpg" srcset="${set}"`)
    /* the opening picture is described as what it shows, not as the film it replaced */
    .replace(/(<img class="hv" id="heroimg"[^>]*?) alt="[^"]*" data-alt-he="[^"]*"/, (m, a) => HERO_ALT[film] ? `${a} alt="${HERO_ALT[film].en}" data-alt-he="${HERO_ALT[film].he}"` : m)
    .replace(/<video class="hv" id="herovid"[^>]*>/, `<video class="hv" id="herovid" muted playsinline loop autoplay preload="metadata" data-src="v/${film}.mp4" data-src-m="v/${film}-${big ? "v" : "720"}.mp4"${big ? ` data-src-4k="v/${film}-4k.mp4"` : ""}${extra ? extra.attrs : ""} aria-hidden="true">`)
    .replace(/window\.SILAVU_TRACK = (?=\{)/, "window.SILAVU_TRACK_OFF = ")
    .replace(/<\/body>\s*$/, "");
  if (extra) { const w = withExtras(dir, tHtml, extras); if (!w) return; tHtml = w.html; }
  if (!tHtml.includes(`data-src="v/${film}.mp4"`) || !tHtml.includes(`${film}-1920.jpg`)) { console.warn(`hero test page ${dir} skipped: the hero markup has changed`); return; }
  fs.mkdirSync(path.join(outDir, dir), { recursive: true });
  fs.writeFileSync(path.join(outDir, dir, "index.html"), tHead + tHtml + "\n</body>\n</html>\n");
  console.log("hero test page written:", dir);
}
heroTest("test", "hero-cloche", "", true, [EMB3D]);
heroTest("test-white", "hero-white", INK);
heroTest("test2", "hero-cloche", "", true, [EMB3D, T2, LAYOUT]);
/* /test3/ tries "LUMIÈRE" (hero-lumiere-assets.sh; "The Choice",
   hero-choice-assets.sh, came before it), with the words in ink (INK, WHOLE) */
heroTest("test3", "hero-lumiere", INK + "\n" + WHOLE + "\n" + ULTRA, true, [EMB3D, T2, LAYOUT, T3, { edit: ultraCut("hero-lumiere") }]);
/* /test13/: the page of /test3/ with "Golden dunes" as its opening film, to
   see how the film sits under the words, the mark and the menu (3 Nov 2026).
   The film is the draft (854x480, in lumera/site/public/v/), not yet the
   finished one; the words stand in white on the film's own light. */
/* the shade behind the words fades to nothing inside its own box, so no edge shows on the sand */
const DUNES = `html body #hero .hcap::before{inset:-110px -170px -110px -150px!important;background:radial-gradient(closest-side,rgba(0,0,0,.5) 0%,rgba(0,0,0,.3) 50%,rgba(0,0,0,0) 100%)!important}`;
/* the house's notes on /test13/ (3 Nov 2026): the turning SOUL and "Find her
   piece" leave the page, the special pieces' row is completed with places
   still to come, and the type and the sections are calmer (src/t13/t13.css) */
const { markUse } = await import("./src/body.mjs");
const T13 = (() => {
  const dir = path.join(path.dirname(path.resolve(src)), "src", "t13");
  const cut = (h, id) => { const i = h.indexOf(`<section id="${id}"`); if (i < 0) return h; const j = h.indexOf("</section>", i); return j < 0 ? h : h.slice(0, i) + h.slice(j + "</section>".length); };
  const soon = n => `<article class="piece soon spc" data-cat="all" aria-disabled="true"><div class="fig r11 sfig"><div class="sm" aria-hidden="true">${markUse("")}</div></div><div class="bd"><div class="t"><span class="nm" data-en="Coming soon" data-he="בקרוב">Coming soon</span></div><p class="p" data-en="A new special piece, now in the making." data-he="פריט מיוחד חדש, בעבודה בימים אלה.">A new special piece, now in the making.</p></div></article>`;
  /* the footer, new: the house, its pages, its documents, and its channels.
     A channel without a confirmed address is a quiet place marked "soon",
     not a link (the icons are the first script's own, src/script1.html) */
  const q = v => String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const S1 = fs.readFileSync(path.join(path.dirname(dir), "script1.html"), "utf8");
  const icon = n => { const m = S1.match(new RegExp(`\\["${n}", "[^"]*", "([^"]+)"`)); return m ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${m[1]}"/></svg>` : ""; };
  const SOC = ["Instagram", "TikTok", "Pinterest", "YouTube", "WhatsApp"];
  const a2 = (href, en, he) => `<a href="${href}" data-en="${q(en)}" data-he="${q(he)}">${en}</a>`;
  const foot = `<section id="end" data-n="" aria-label="Footer"><div class="f13">
  <div class="f13top">
    <div class="f13house"><a class="f13brand" href="#hero" aria-label="SILAVU, back to the top">${markUse("f13mk")}</a>
      <p class="f13line" data-en="Diamond jewellery and bespoke bracelets, designed around you and finished by hand. Seen in private, by appointment, in Dubai and Tel Aviv." data-he="תכשיטי יהלומים וצמידים בעיצוב אישי, מעוצבים סביבכם ומוגמרים בעבודת יד. בפגישה פרטית, בתיאום מראש, בדובאי ובתל אביב.">Diamond jewellery and bespoke bracelets, designed around you and finished by hand. Seen in private, by appointment, in Dubai and Tel Aviv.</p>
      <a class="f13cta" href="#concierge" data-en="Book a private viewing" data-he="קביעת פגישה פרטית">Book a private viewing</a></div>
    <nav class="f13col" aria-label="Explore"><p class="k24" data-en="Explore" data-he="גלו">Explore</p>${a2("#collection", "Collection", "הקולקציה")}${a2("#build", "Design your bracelet", "עצבו את הצמיד שלכם")}${a2("#inside", "The box", "הקופסה")}${a2("about/", "About SILAVU", "אודות SILAVU")}</nav>
    <nav class="f13col" aria-label="Client care"><p class="k24" data-en="Client care" data-he="שירות לקוחות">Client care</p>${FOOTER_DOCS.map(d => a2(d.slug + "/", d.title.en, d.title.he)).join("")}</nav>
    <div class="f13col"><p class="k24" data-en="Contact" data-he="יצירת קשר">Contact</p><a href="mailto:concierge@silavu.com">concierge@silavu.com</a><span class="f13city" data-en="Dubai · Tel Aviv · By appointment" data-he="דובאי · תל אביב · בתיאום מראש">Dubai · Tel Aviv · By appointment</span>
      <p class="k f13fk" data-en="Follow" data-he="עקבו">Follow</p>
      <ul class="f13soc">${SOC.map(n => `<li class="soon" title="${n} · soon">${icon(n)}<span class="vh">${n}, coming soon</span></li>`).join("")}</ul>
      <p class="f13soon" data-en="Our channels open soon." data-he="הערוצים שלנו ייפתחו בקרוב.">Our channels open soon.</p></div>
  </div>
  <div class="f13word" aria-hidden="true"><svg viewBox="0 0 1200 200" focusable="false"><defs><linearGradient id="f13g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ece8df" stop-opacity=".2"/><stop offset=".92" stop-color="#ece8df" stop-opacity="0"/></linearGradient></defs><text x="600" y="178" text-anchor="middle" textLength="1176" lengthAdjust="spacing" fill="url(#f13g)" font-family="'Silavu Name', Jost, sans-serif" font-weight="500" font-size="220">SILAVU</text></svg></div>
  <div class="f13bot"><span dir="ltr">© SILAVU ${new Date().getFullYear()}</span><a href="#hero" data-en="Back to the top" data-he="חזרה למעלה">Back to the top</a></div>
</div></section>`;
  /* the bracelet and its signature: the house's emerald-cut line in white
     gold (public/line, the builder's own photograph on black), the name
     written by hand in one line inside it (the signature chapter's own
     line, its long approach trimmed), and a white tide that rises at the end
     and takes the bracelet into the collection */
  const SIGP = fs.readFileSync(path.join(dir, "sig13-path.txt"), "utf8").trim();
  const SIG13 = `<section id="sig13" aria-label="The SILAVU line, signed">
  <div class="s13pin"><div class="s13stage">
    <div class="s13light" aria-hidden="true"></div>
    <div class="s13view">
      <img class="s13first" src="line13/d/f000.webp" srcset="line13/m/f000.webp 720w, line13/d/f000.webp 1120w" sizes="(max-width: 760px) 100vw, min(94vw, 1240px)" width="1120" height="840" alt="The SILAVU line bracelet: emerald-cut diamonds in white gold, with the name SILAVU written by hand inside it" data-alt-he="צמיד SILAVU: יהלומים בליטוש אמרלד בזהב לבן, והשם SILAVU כתוב בכתב יד בתוכו" decoding="async" loading="lazy">
      <canvas class="s13cv" aria-hidden="true"></canvas>
      <svg class="s13sig" style="--sl:22%;--st:39%;--sw:56%" viewBox="80 10 1150 380" aria-hidden="true" focusable="false"><defs><linearGradient id="s13ink" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9dbe0" stop-opacity="0"/><stop offset=".12" stop-color="#eef0f3"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd2d8"/></linearGradient></defs>
        <path class="s13line" d="${SIGP}"/><circle class="s13dot" cx="473" cy="187" r="4.2"/><circle class="s13tip" r="3"/></svg>
    </div>
  </div></div>
</section>
<div class="s13fade" aria-hidden="true"></div>`;
  const edit = h => {
    /* the drawn stones on leather ("Light goes in") are taken out too: the weakest, most illustrated screen of the page */
    h = cut(cut(cut(h, "soul3d"), "guide"), "macro");
    /* the signature, written inside the bracelet: replaces the signature
       chapter under the film (the house's brief of 3 Nov 2026) */
    { const i = h.indexOf('<section id="craft"'), j = i < 0 ? -1 : h.indexOf("</section>", i);
      /* the house's note of 3 Nov 2026: the falling bracelet is taken out. The film runs straight into the
         collection through one soft fade, black into ivory (SIG13 is kept above, unused, for reference) */
      if (i >= 0 && j > 0) h = h.slice(0, i) + '<div class="h13fade" aria-hidden="true"></div>' + h.slice(j + "</section>".length); }
    /* the opening's line says what the house makes; the film's piece is named at the other corner */
    h = h.replace(/(<p class="p rv late d2") data-en="Crafted with intention\. Made to leave an impression\." data-he="[^"]*">[^<]*<\/p>/, `$1 data-en="Diamond bracelets and fine jewellery, designed around you and made to order by hand." data-he="צמידי יהלומים ותכשיטי יוקרה, מעוצבים סביבכם ונוצרים בהזמנה אישית, בעבודת יד.">Diamond bracelets and fine jewellery, designed around you and made to order by hand.</p>`)
      .replace('<div class="hseam"', `<a class="h13tag rv late d4" href="#build"><span class="k" data-en="In the film" data-he="בסרט">In the film</span><b data-en="The tennis line" data-he="צמיד הטניס">The tennis line</b><span class="k" data-en="Round brilliant diamonds" data-he="יהלומי בריליאנט עגולים">Round brilliant diamonds</span></a>\n<div class="hseam"`);
    const e = h.indexOf('<section id="end"'), ee = e < 0 ? -1 : h.indexOf("</section>", e);
    if (e >= 0 && ee > 0) h = h.slice(0, e) + foot + h.slice(ee + "</section>".length);
    /* "About" leads to the About page redesigned with this one (/about13/) */
    h = h.replace(/href="about\/"/g, 'href="about13/"');
    /* the collection's ivory turns to the box's black without an edge */
    h = h.replace('<section id="inside"', '<div class="c13fade" aria-hidden="true"></div>\n<section id="inside"');
    /* the builder's heading, as the house wrote it for the bench */
    h = h.replace(/(<h2 class="h2 sp rv") data-en="Design <em>your bracelet\.<\/em>" data-he="[^"]*">Design <em>your bracelet\.<\/em><\/h2>/, '$1 data-en="Design your bracelet" data-he="עצבו את הצמיד שלכם">Design your bracelet</h2>')
      .replace(/(<p class="p rv d2" data-en-no3d="[^"]*" data-he-no3d="[^"]*") data-en="Choose the shape, the carat weight[^"]*" data-he="[^"]*">[^<]*<\/p>/, '$1 data-en="Create a piece tailored to you." data-he="תכשיט שנוצר במיוחד עבורכם.">Create a piece tailored to you.</p>');
    /* the builder's place in the menu, said as what it is */
    h = h.replace(/(<a href="#build"[^>]*?) data-en="The Line" data-he="[^"]*">The Line<\/a>/g, '$1 data-en="Design yours" data-he="עצבו בעצמכם">Design yours</a>');
    h = h.replace('<section id="build" data-n="03" data-title-en="The Line" data-title-he="הקו" aria-label="The Line">', '<section id="build" data-n="03" data-title-en="Design yours" data-title-he="עצבו בעצמכם" aria-label="Design your bracelet">');
    /* the phone menu in the page's own order, with the builder's new name */
    h = h.replace('<a href="#inside"><span class="k">01</span><span data-en="The box" data-he="הקופסה">The box</span></a>\n    <a href="#collection"><span class="k">02</span><span data-en="Collection" data-he="הקולקציה">Collection</span></a>\n    <a href="#build"><span class="k">03</span><span data-en="The Line" data-he="הקו">The Line</span></a>',
      '<a href="#collection"><span class="k">01</span><span data-en="Collection" data-he="הקולקציה">Collection</span></a>\n    <a href="#inside"><span class="k">02</span><span data-en="The box" data-he="הקופסה">The box</span></a>\n    <a href="#build"><span class="k">03</span><span data-en="Design yours" data-he="עצבו בעצמכם">Design yours</span></a>');
    return h.replace('<div class="allc">', [1, 2, 3].map(soon).join("\n") + '<div class="allc">');
  };
  return { css: fs.readFileSync(path.join(dir, "t13.css"), "utf8"), js: "<script>" + fs.readFileSync(path.join(dir, "t13.js"), "utf8") + "</script>", edit, inject: [['<header class="sh"', "<script>window.__boxBlend = 1; window.__assemble = 1; /* no logo screen on the way in: the film and the words are the first thing seen */ try { localStorage.setItem(\"silavu-seen\", \"1\"); } catch (e) {}</script>\n"]] };
})();
heroTest("test13", "hero-desire", LEFT + "\n" + DUNES, false, [EMB3D, T2, LAYOUT, T3, T13]);
/* /test14/: the house's reference of 3 Nov 2026 (five phone screens: the film, the signature collections as three
   large cards, the builder, the craft, the enquiry), built on /test13/ with the box, Up close and the full grid taken
   out. Every picture is the house's own; src/t14/ holds the look and the film's play button. */
const T14 = (() => {
  const dir = path.join(path.dirname(path.resolve(src)), "src", "t14");
  const grab = (h, id) => { const i = h.indexOf(`<section id="${id}"`); if (i < 0) return ["", h]; const j = h.indexOf("</section>", i); if (j < 0) return ["", h]; return [h.slice(i, j + 10), h.slice(0, i) + h.slice(j + 10)]; };
  const swap = (h, id, html) => { const [x, rest] = grab(h, id); if (!x) return h; const i = h.indexOf(`<section id="${id}"`); return h.slice(0, i) + html + h.slice(i + x.length); };
  const card = (id, img, name, en, he, alt) => `<a class="c14card" href="pieces/${id}/"><span class="c14pic"><img src="${img.startsWith("models/") ? img + "-1400.jpg" : "img/" + img + "-1254.jpg"}" srcset="${img.startsWith("models/") ? img + "-900.jpg 900w, " + img + "-1400.jpg 1400w" : "img/" + img + "-900.jpg 900w, img/" + img + "-1254.jpg 1254w"}" sizes="(min-width: 900px) 33vw, 94vw" width="1254" height="1254" loading="lazy" decoding="async" alt="${alt}"></span><span class="c14t"><b>${name}</b><span data-en="${en}" data-he="${he}">${en}</span></span><i class="c14go" aria-hidden="true"></i></a>`;
  /* a glimpse of every kind the house makes, below the three collections (the house, 5 Nov 2026): each is the house's
     own cut-out photograph of a real piece; a kind the house has not yet shown (bangles) is a drawn outline marked
     "Coming soon" until the house's own design arrives. Nothing is presented as a piece that does not exist. */
  const STRIP = [
    { en: "Rings", he: "טבעות", id: "ring", img: "cut8/ring", w: 700, h: 315, name: "ICON" },
    { en: "Earrings", he: "עגילים", id: "aura", img: "cut8/aura", w: 700, h: 396, name: "AURA" },
    { en: "Bracelets", he: "צמידים", id: "knot", img: "cut8/knot", w: 700, h: 464, name: "MOMENT" },
    { en: "Necklaces", he: "שרשראות", id: "pave", img: "cut8/pave-hero", w: 700, h: 604, name: "SOUL" },
    { en: "Bangles", he: "צמידים קשיחים", soon: true },
    { en: "Tennis", he: "טניס", id: "cadence", img: "cut8/cadence-clean", w: 700, h: 316, name: "CADENCE" }
  ];
  const BANGLE = `<svg class="c15ph" viewBox="0 0 240 120" aria-hidden="true"><defs><linearGradient id="c15m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5d5952"/><stop offset=".22" stop-color="#d9d5cd"/><stop offset=".42" stop-color="#8b867d"/><stop offset=".6" stop-color="#f4f1ea"/><stop offset=".8" stop-color="#9a958c"/><stop offset="1" stop-color="#4c4842"/></linearGradient></defs><ellipse cx="120" cy="62" rx="98" ry="34" fill="none" stroke="url(#c15m)" stroke-width="9"/><ellipse cx="120" cy="62" rx="98" ry="34" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1" transform="translate(0 -3.5)"/></svg>`;
  /* the kinds as words only (owner, 10 Nov 2026): a hairline of light under the word follows the pointer; a kind the house
     has not yet shown is said, marked "Coming soon", and leads nowhere */
  const word = s => s.soon
    ? `<span class="c16it c16soon"><span class="c16w" data-en="${s.en}" data-he="${s.he}">${s.en}</span><small data-en="Coming soon" data-he="בקרוב">Coming soon</small></span>`
    : `<a class="c16it" href="pieces/${s.id}/"><span class="c16w" data-en="${s.en}" data-he="${s.he}">${s.en}</span><i class="c16ln" aria-hidden="true"></i></a>`;
  const peek = s => s.soon
    ? `<span class="c15it c15soon" role="group" aria-label="${s.en}, coming soon" data-aria-he="${s.he}, בקרוב"><span class="c15pic">${BANGLE}</span><b data-en="${s.en}" data-he="${s.he}">${s.en}</b><small data-en="Coming soon" data-he="בקרוב">Coming soon</small></span>`
    : `<a class="c15it" href="pieces/${s.id}/"><span class="c15pic"><img src="${s.img}-700.webp" width="${s.w}" height="${s.h}" loading="lazy" decoding="async" alt="SILAVU ${s.name}"></span><b data-en="${s.en}" data-he="${s.he}">${s.en}</b><small>SILAVU ${s.name}</small></a>`;
  const COL = `<section id="collection" class="c14col c15" data-n="01" data-title-en="Collection" data-title-he="הקולקציה" aria-labelledby="c14h">
  <div class="c14wrap">
    <div class="c14intro">
      <p class="c14eyb"><span>SILAVU</span><i>/</i><span data-en="Collections" data-he="קולקציות">Collections</span></p>
      <h2 class="c14h" id="c14h" data-en="Our signature collections" data-he="קולקציות החתימה שלנו">Our signature collections</h2>
      <i class="c14rule" aria-hidden="true"></i>
      <p class="c14lead" data-en="One signature. Three expressions.<br>Discover MOMENT, ICON and SOUL.<br>Find the piece that feels like you." data-he="חתימה אחת. שלושה ביטויים.<br>גלו את MOMENT, ICON ו־SOUL.<br>מצאו את התכשיט שמרגיש כמוכם.">One signature. Three expressions.<br>Discover MOMENT, ICON and SOUL.<br>Find the piece that feels like you.</p>
      <p class="c14more" data-en="MOMENT for every day, ICON for the pieces that define you, SOUL for a more personal expression. Each is drawn from the same knot and finished by hand, made to become the one you never take off." data-he="MOMENT לכל יום, ICON לתכשיטים שמגדירים אתכם, SOUL לביטוי אישי יותר. כולם נולדים מאותו קשר ומקבלים גימור בעבודת יד, כדי להפוך לתכשיט שלא מורידים.">MOMENT for every day, ICON for the pieces that define you, SOUL for a more personal expression. Each is drawn from the same knot and finished by hand, made to become the one you never take off.</p>
  <span class="c14sym" aria-hidden="true"><span class="c14symin"><svg viewBox="0 0 875 1000"><defs><linearGradient id="c14gold" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8e7046"/><stop offset=".38" stop-color="#d9c08e"/><stop class="g1" offset=".5" stop-color="#fff6df"/><stop offset=".62" stop-color="#d4b884"/><stop offset="1" stop-color="#8a6b42"/></linearGradient></defs><use href="#symb" fill="url(#c14gold)"/></svg></span></span>
    </div>
    <div class="c14cards">
      ${card("knot", "models/bracelet", "MOMENT", "Everyday icons", "אייקונים לכל יום", "SILAVU MOMENT, the signature bracelet, worn")}
      ${card("ring", "ring-worn", "ICON", "Signature pieces", "תכשיטי חתימה", "SILAVU ICON, the signature ring, worn")}
      ${card("pave", "necklace-worn", "SOUL", "Personal expressions", "ביטוי אישי", "SILAVU SOUL, the signature pendant, worn")}
    </div>
    <a class="c15all" href="collection14/"><span data-en="Discover the collection" data-he="לגלות את הקולקציה">Discover the collection</span><i aria-hidden="true"></i></a>
    <nav class="c16nav" aria-label="The house's jewellery, by kind" data-aria-he="התכשיטים של הבית, לפי סוג">
      ${STRIP.map(word).join("\n      ")}
    </nav>
  </div>
</section>`;
  const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  /* Craftsmanship (the house's brief of 5 Nov 2026): SOUL in true 3D, built in the page from the house's own mark and
     pavé map (public/craft15/soul.json, the same data the house's Blender model is built from). The scroll draws the
     technical sketch and turns it, line for line, into the finished necklace; the pointer tilts the piece, which
     follows with weight and comes slowly back to rest. Without WebGL the house's render of SOUL stands in. */
  /* Craftsmanship as a macro (owner, 10 Nov 2026): SOUL full-bleed and close, path traced from the house's own model
     (website/tools/soul-seq.py, SOUL_STILL), the oversized SIGNATURE set translucent over it; on scroll the piece and the
     word move at different speeds and the word fades (src/t14/t14.js, "sg16") */
  const CRAFT = `<section id="craft14" class="sg16" data-n="03" data-title-en="Craftsmanship" data-title-he="אומנות" aria-label="SOUL, worn" data-aria-he="SOUL, על העור">
  <figure class="sg16reel">
    <video muted loop playsinline preload="none" poster="img/hero-lumiere-1920.jpg" data-src="v14/lumiere-1280.mp4" data-src-m="v14/lumiere-v-720.mp4" data-poster-m="img/hero-lumiere-v-1080.jpg" aria-label="SOUL, worn" data-aria-he="SOUL, על העור"></video>
    <div class="sg16glass" aria-hidden="true"><canvas></canvas></div>
    <svg class="sg16lens" aria-hidden="true" focusable="false"><defs>
      <clipPath id="sg16clip"><text class="sg16t">SILAVU</text></clipPath>
      <linearGradient id="sg16sheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".22" stop-color="#fff" stop-opacity=".12"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".22"/></linearGradient>
      <filter id="sg16soft" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="6"/></filter>
    </defs>
      <text class="sg16t sg16shadow">SILAVU</text>
      <text class="sg16t sg16edge">SILAVU</text>
    </svg>
    <figcaption><span data-en="SOUL, worn" data-he="SOUL, על העור">SOUL, worn</span></figcaption>
  </figure>
</section>
`;
  const edit = h => {
    h = h.replace('<div class="h13fade" aria-hidden="true"></div>', "").replace('<div class="c13fade" aria-hidden="true"></div>', "");
    /* the reference's order: the film, the collections, the builder, the box, the craft, up close, the founder, the enquiry */
    let box, up; [box, h] = grab(h, "inside"); [up, h] = grab(h, "details");
    h = swap(h, "collection", COL);
    /* the founder lives on the About page (the house's note of 4 Nov 2026), not on the home page */
    /* Up close becomes the private drawer (the house's brief of 5 Nov 2026) */
    /* …and then the private archive, its proof frame first (the house, 5 Nov 2026); drawer14 stays in the tree */
    /* the scroll-driven archive once its renders are packed (website/tools/archive-build.py); until then the approved stills */
    const ARCH = ["d", "m"].every(l => fs.existsSync(path.join(path.dirname(path.resolve(src)), "public", "archive15", l, "manifest.json")));
    const DRAWER = (ARCH ? archive15(PIECES) : archive15Still()) || drawer14(PIECES) || up;
    h = h.replace('<section id="enquire"', box + "\n" + CRAFT + DRAWER + "\n" + '<section id="enquire"');
    h = h.replace(/href="about13\//g, 'href="about14/');
    /* the opening: the name, one line, and the way down */
    h = h.replace(/(<p class="p rv late d2") data-en="[^"]*" data-he="[^"]*">[^<]*<\/p>/, '$1 data-en="Fine jewellery,<br>made to be lived in." data-he="תכשיטי יוקרה,<br>שנולדו להיענד.">Fine jewellery,<br>made to be lived in.</p>');
    h = h.replace(/<div class="hacts rv late d3">[\s\S]*?<\/div>/, "");
    h = h.replace('<div class="hseam"', '<a class="h14down" href="#collection" aria-label="To the collections" data-aria-he="אל הקולקציות"></a>\n<div class="hseam"');
    /* the builder's name in the reference */
    h = h.replace(/data-en="Design your bracelet" data-he="([^"]*)">Design your bracelet</, 'data-en="Build your bracelet" data-he="$1">Build your bracelet<');
    /* the enquiry: one word, one line, four fields */
    h = h.replace('data-en="Tell us what <em>you have in mind.</em>" data-he="ספרו לנו <em>על מה חשבתם.</em>">Tell us what <em>you have in mind.</em>', 'data-en="Enquire" data-he="פנייה">Enquire');
    h = h.replace(/(<p class="fine rv d3"[^>]*) data-en="Every message[^"]*" data-he="[^"]*">[^<]*<\/p>/, `$1 data-en="Tell us what you envision. We'll take care of the rest." data-he="ספרו לנו מה אתם מדמיינים. את השאר נעשה אנחנו.">Tell us what you envision. We'll take care of the rest.</p>`);
    h = h.replace('<label for="fName" data-en="Name" data-he="שם">Name</label>', '<label for="fName" data-en="Full name" data-he="שם מלא">Full name</label>');
    h = h.replace('<label for="fContact" data-en="Phone or email" data-he="טלפון או אימייל">Phone or email</label>', '<label for="fContact" data-en="Email or phone" data-he="אימייל או טלפון">Email or phone</label>');
    /* the enquiry and the footer (the house's reference of 4 Nov 2026): a private-concierge line, fields with their
       icons, and on the right the SILAVU signature writing itself above the wordmark */
    { const SIGP = fs.readFileSync(path.join(path.dirname(path.resolve(src)), "src", "t13", "sig13-path.txt"), "utf8").trim();
      const SIG = `<div class="sg14" aria-hidden="true"><svg class="sg14svg" viewBox="80 10 1150 380" focusable="false"><defs><linearGradient id="sg14ink" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9a98c"/><stop offset=".45" stop-color="#f6efe0"/><stop offset=".7" stop-color="#d9c8a6"/><stop offset="1" stop-color="#f3ecdd"/></linearGradient><filter id="sg14glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter></defs><path class="sg14glowp" d="${SIGP}"/><path class="sg14line" d="${SIGP}"/><circle class="sg14dot" cx="473" cy="187" r="4.4"/><circle class="sg14tip" r="5"/></svg><p class="sg14tag" data-en="Every piece begins with a conversation." data-he="כל תכשיט מתחיל בשיחה.">Every piece begins with a conversation.</p><i class="sg14rule"></i></div>`;
      h = h.replace('<div class="emb" id="emb" aria-hidden="true">', SIG + '\n<div class="emb" id="emb" aria-hidden="true">');
      h = h.replace(/(<section id="enquire"[\s\S]*?)<div class="k gold rv ol" data-en="Enquire" data-he="פנייה">Enquire<\/div>/, '$1<div class="k gold rv ol eq14k" data-en="Private concierge" data-he="קונסיירז׳ פרטי">Private concierge</div>'); }
    /* the builder, round 16 (owner, 10 Nov 2026): fewer words on its actions */
    h = h.replace('data-en="Save the image" data-he="שמרו את התמונה">Save the image<', 'data-en="Save design" data-he="שמירת העיצוב">Save design<')
      .replace('data-en="Try it on your photo" data-he="נסו על תמונה שלכם">Try it on your photo<', 'data-en="Try on" data-he="מדידה">Try on<')
      .replace('data-en="Reserve this bracelet" data-he="שריינו את הצמיד">Reserve this bracelet<', 'data-en="Enquire about this design" data-he="פנייה על העיצוב הזה">Enquire about this design<');
    /* the builder's views, said shortly */
    h = h.replace('data-view="line" data-en="In 3D" data-he="בתלת־ממד">In 3D<', 'data-view="line" data-en="3D" data-he="תלת־ממד">3D<')
      .replace('data-view="photo" data-en="Photograph" data-he="צילום">Photograph<', 'data-view="photo" data-en="Photo" data-he="צילום">Photo<')
      .replace('data-view="wrist" data-en="On a wrist" data-he="על פרק היד">On a wrist<', 'data-view="wrist" data-en="Try on" data-he="על היד">Try on<');
    /* the menu: the founder's page by its name */
    h = h.replace('<a href="#build"><span class="k">03</span><span data-en="Design yours" data-he="עצבו בעצמכם">Design yours</span></a>', '<a href="#build"><span class="k">03</span><span data-en="Build your bracelet" data-he="בנו את הצמיד">Build your bracelet</span></a>');
    /* every piece opens on its own page in this page's black (pieces14), not the live site's (the house, 15 Nov 2026) */
    h = h.replace(/(href|data-href)="pieces\//g, '$1="pieces14/');
    return h;
  };
  return { css: fs.readFileSync(path.join(dir, "t14.css"), "utf8"), js: "<script>" + fs.readFileSync(path.join(dir, "t14.js"), "utf8") + "</script>", edit,
    /* the builder's camera for this page (src/script8.html reads it): the line seen low and large */
    inject: [['<header class="sh"', "<script>window.__frame14 = 1</script>"]] };
})();
heroTest("test14", "hero-desire", LEFT + "\n" + DUNES, false, [EMB3D, T2, LAYOUT, T3, T13, T14]);
/* /test15/: test14 with three more things the builder can do (the house, 23 Nov 2026): the stones in a moving light,
   a hint sent on WhatsApp, and the stones at their true size (src/t15) */
{ const dir15 = path.join(path.dirname(path.resolve(src)), "src", "t15");
  const T15 = { css: fs.readFileSync(path.join(dir15, "t15.css"), "utf8") + fs.readFileSync(path.join(dir15, "clasp.css"), "utf8"),
    js: "<script>" + fs.readFileSync(path.join(dir15, "t15.js"), "utf8") + fs.readFileSync(path.join(dir15, "clasp.js"), "utf8") + '\nwindow.__clasp(document.querySelector("#enquire h2.h2"));' + "</script>" };
  /* the opening film in 4K (the house, 24 Nov 2026): the same film, its shots re-rendered in 4K, with the house's own
     footage kept wherever the jewellery is seen up close; the 4K cut only for a large screen on a fast line */
  /* (24 Nov 2026) the house did not accept the 4K cut: test15 is back on the original film; the files stay for reference */
  /* (24 Nov 2026) the house's own original film, every frame enlarged 2x (Real-ESRGAN, no redraw): 1920 by default,
     2560 for a large screen on a fast line, 720 on a phone */
  T15.attrs = ' data-src-4k="v/hero-desire-hd-4k.mp4"';
  heroTest("test15", "hero-desire-hd", LEFT + "\n" + DUNES, false, [EMB3D, T2, LAYOUT, T3, T13, T14, T15]);
  /* /test16/: the same home page in white (the house, 26 Nov 2026: "an option for the home page in white"): test15 with
     src/t16/white16.css (+ white16.js) laid over it; skipped until those exist */
  const w16 = path.join(path.dirname(path.resolve(src)), "src", "t16");
  if (fs.existsSync(path.join(w16, "white16.css"))) {
    const W16 = { css: fs.readFileSync(path.join(w16, "white16.css"), "utf8"),
      js: fs.existsSync(path.join(w16, "white16.js")) ? "<script>" + fs.readFileSync(path.join(w16, "white16.js"), "utf8") + "</script>" : "",
      inject: [['<header class="sh"', '<script>document.documentElement.classList.add("w16")</script>\n']] };
    heroTest("test16", "hero-desire-hd", LEFT + "\n" + DUNES, false, [EMB3D, T2, LAYOUT, T3, T13, T14, T15, W16]); }
  /* /test17/ (the house, 26 Nov 2026): test15 with the SILAVU film on half the screen and the four pieces, worn, on the
     other half (src/t17) */
  const t17 = path.join(path.dirname(path.resolve(src)), "src", "t17");
  if (fs.existsSync(path.join(t17, "split17.css"))) heroTest("test17", "hero-desire-hd", LEFT + "\n" + DUNES, false, [EMB3D, T2, LAYOUT, T3, T13, T14, T15,
    { css: fs.readFileSync(path.join(t17, "split17.css"), "utf8"), js: "<script>" + fs.readFileSync(path.join(t17, "split17.js"), "utf8") + "</script>" }]);
  /* /test18/ (the house, 26 Nov 2026): the film across the width, the glass word on the left, the pieces floating on the right (src/t18) */
  const t18 = path.join(path.dirname(path.resolve(src)), "src", "t18");
  if (fs.existsSync(path.join(t18, "float18.css"))) heroTest("test18", "hero-desire-hd", LEFT + "\n" + DUNES, false, [EMB3D, T2, LAYOUT, T3, T13, T14, T15,
    { css: fs.readFileSync(path.join(t18, "float18.css"), "utf8"), js: "<script>" + fs.readFileSync(path.join(t18, "float18.js"), "utf8") + "</script>" }]);
  /* /test19/ (the house, 26 Nov 2026): the film on one half, a daylight studio with the four pieces on a stone ledge on the other (src/t19) */
  const t19 = path.join(path.dirname(path.resolve(src)), "src", "t19");
  if (fs.existsSync(path.join(t19, "stage19.css"))) heroTest("test19", "hero-desire-hd", LEFT + "\n" + DUNES, false, [EMB3D, T2, LAYOUT, T3, T13, T14, T15,
    { css: fs.readFileSync(path.join(t19, "stage19.css"), "utf8"), js: "<script>" + fs.readFileSync(path.join(t19, "stage19.js"), "utf8") + "</script>" }]);
  /* /test21/ (the house, 30 Nov 2026: "put it in the home page"): test15 whose "Design yours" is the 3D Line Designer
     (public/d21: the engine, its helpers and the section's own script; src/t21: the section and its styles). The old
     builder's section is replaced whole; the rest of the page is test15's. */
  const t21 = path.join(path.dirname(path.resolve(src)), "src", "t21");
  if (fs.existsSync(path.join(t21, "section21.html"))) {
    const sec21 = fs.readFileSync(path.join(t21, "section21.html"), "utf8");
    heroTest("test21", "hero-desire-hd", LEFT + "\n" + DUNES, false, [EMB3D, T2, LAYOUT, T3, T13, T14, T15, {
      css: fs.readFileSync(path.join(t21, "design21.css"), "utf8") + "\n#build-old.old21 { position: absolute !important; left: 0; top: -200000px; width: 1200px; height: 900px; visibility: hidden; pointer-events: none; overflow: hidden; contain: strict; }",
      js: '<script type="importmap">{ "imports": { "three": "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js", "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/" } }</script>\n<script type="module" src="d21/design21.js"></script>\n',
      /* the old builder stays in the page, out of sight, inert and asleep (its scripts still find what they expect
         and stay quiet); the new section takes its place and its name */
      edit: (h) => { const a = h.indexOf('<section id="build" data-n'); if (a < 0) return null; const open = h.slice(a, h.indexOf(">", a) + 1);
        h = h.slice(0, a) + '<section id="build-old" class="old21" aria-hidden="true" inert>' + h.slice(a + open.length);
        /* the house, 1 Dec 2026: the box of diamonds comes first, then the designer ("then made to your measure") */
        const b = h.indexOf('<section id="inside"'), n = b < 0 ? -1 : h.indexOf('<section', b + 10);
        h = n < 0 ? null : h.slice(0, n) + sec21 + h.slice(n); if (!h) return null;
        /* the house, 13 Dec 2026: the drawer out; "The anatomy of a line" in its place (src/t21x) */
        const x21 = path.join(t21, "..", "t21x"); if (!fs.existsSync(path.join(x21, "anat.html"))) return h;
        const d = h.indexOf('<section id="details"'), e = d < 0 ? -1 : h.indexOf('<section', d + 10);
        return e < 0 ? h : h.slice(0, d) + fs.readFileSync(path.join(x21, "anat.html"), "utf8") + h.slice(e); }
    }, ...(fs.existsSync(path.join(t21, "..", "t21x", "x21.css")) ? [{ css: fs.readFileSync(path.join(t21, "..", "t21x", "x21.css"), "utf8"),
      js: "<script>addEventListener('DOMContentLoaded',function(){" + fs.readFileSync(path.join(t21, "..", "t21x", "x21.js"), "utf8") + "})</script>" }] : [])]); }
  /* /test24/ (the house, 4 Dec 2026: "something is missing; maybe too messy with the effects"): /test21/ calmer and fuller.
     Three new sections from the house's own content (the pieces from PIECES, the house from ABOUT's letter, how it works);
     no moving stars, the SILAVU word still, the builder opening ready. src/t24. */
  const t24 = path.join(path.dirname(path.resolve(src)), "src", "t24");
  if (fs.existsSync(path.join(t24, "s24.css")) && fs.existsSync(path.join(t21, "section21.html"))) {
    const sec21 = fs.readFileSync(path.join(t21, "section21.html"), "utf8");
    const q = v => String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    const B = (o, tag = "span", cls = "") => `<${tag}${cls ? ` class="${cls}"` : ""} data-en="${q(o.en)}" data-he="${q(o.he)}">${o.en}</${tag}>`;
    const cards = PIECES.filter(p => !p.exceptional && p.shots && p.shots.length).map(p => { const a = p.shots[0], b = p.shots[1] || p.shots[0];
      return `<a class="card" href="pieces14/${p.id}/"><div class="ph"><img src="img/${a.img}-900.jpg" alt="${q(a.alt.en)}" data-alt-he="${q(a.alt.he)}" width="900" height="1125" loading="lazy" decoding="async"><img class="b" src="img/${b.img}-900.jpg" alt="" width="900" height="1125" loading="lazy" decoding="async"></div>${B(p.name, "span", "nm")}${B(p.sub, "span", "sb")}<span class="pr" data-en="Price on request" data-he="מחיר לפי פנייה">Price on request</span></a>`; }).join("");
    const PIE = `<section id="pieces24" class="s24" data-title-en="The pieces" data-title-he="התכשיטים" aria-labelledby="p24h"><div class="in">
  <div class="top"><div><p class="k24" data-en="The pieces" data-he="התכשיטים">The pieces</p><h2 id="p24h" data-en="Every piece, one signature" data-he="כל תכשיט, חתימה אחת">Every piece, one signature</h2></div>
  <div class="arr"><button type="button" data-d="-1" aria-label="Previous">&#8592;</button><button type="button" data-d="1" aria-label="Next">&#8594;</button></div></div>
  <div class="row">${cards}</div></div></section>`;
    const L = ABOUT.letter || [];
    const quote = { en: "Jewellery with a strong identity, designed to feel as good on the body as it looks.", he: "תכשיטים בעלי זהות חזקה, שמעוצבים להרגיש על הגוף טוב כפי שהם נראים." };
    const HOUSE = `<section id="house24" class="s24" data-title-en="The house" data-title-he="הבית" aria-labelledby="h24h"><div class="in">
  <figure><img src="models/bracelet-1400.jpg" srcset="models/bracelet-900.jpg 900w, models/bracelet-1400.jpg 1400w" sizes="(max-width: 760px) 100vw, 50vw" width="1400" height="1750" loading="lazy" decoding="async" alt="The SILAVU MOMENT bracelet, worn" data-alt-he="צמיד SILAVU MOMENT, על היד"></figure>
  <div><p class="k24" data-en="The house" data-he="הבית">The house</p><h2 id="h24h" data-en="Brought to life in Dubai" data-he="קמים לחיים בדובאי">Brought to life in Dubai</h2>
  ${L[2] ? B(L[2], "p", "lead") : ""}${L[3] ? B(L[3], "p", "lead") : ""}
  <blockquote data-en="${q(quote.en)}" data-he="${q(quote.he)}">${quote.en}</blockquote>
  <a class="more" href="about14/" data-en="About SILAVU" data-he="אודות SILAVU">About SILAVU</a></div></div></section>`;
    const step = (n, t, d) => `<li><span class="n">${n}</span>${B(t, "h3")}${B(d, "p")}</li>`;
    const HOW = `<section id="how24" class="s24" data-title-en="How it works" data-title-he="איך זה עובד" aria-labelledby="w24h"><div class="in">
  <p class="k24" data-en="How it works" data-he="איך זה עובד">How it works</p><h2 id="w24h" data-en="From the first look to your wrist" data-he="מהמבט הראשון ועד היד שלכם">From the first look to your wrist</h2>
  <ol>${step(1, { en: "Choose", he: "בוחרים" }, { en: "A piece from the collections, or a tennis bracelet you design yourself.", he: "תכשיט מהקולקציות, או צמיד טניס שאתם מעצבים בעצמכם." })}${step(2, { en: "Enquire", he: "פונים" }, { en: "Send us a few words. Every price is given on request.", he: "שולחים לנו כמה מילים. כל מחיר נמסר לפי פנייה." })}${step(3, { en: "See it in private", he: "רואים בפרטיות" }, { en: "Book a private viewing and see the piece up close.", he: "קובעים צפייה פרטית ורואים את התכשיט מקרוב." })}</ol>
  <div class="go"><a class="p" href="#concierge" data-book data-en="Book a private viewing" data-he="לקביעת צפייה פרטית">Book a private viewing</a><a class="g" href="#enquire" data-en="Enquire" data-he="פנייה">Enquire</a></div></div></section>`;
    const mk24 = (NAME, PIE, xcss, xjs, post) => heroTest(NAME, "hero-desire-hd", LEFT + "\n" + DUNES, false, [EMB3D, T2, LAYOUT, T3, T13, T14, T15, {
      css: fs.readFileSync(path.join(t21, "design21.css"), "utf8") + "\n#build-old.old21 { position: absolute !important; left: 0; top: -200000px; width: 1200px; height: 900px; visibility: hidden; pointer-events: none; overflow: hidden; contain: strict; }\n" + fs.readFileSync(path.join(t24, "s24.css"), "utf8") + xcss,
      js: "<script>" + fs.readFileSync(path.join(t24, "s24.js"), "utf8") + "</script>" + xjs + '<script type="importmap">{ "imports": { "three": "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js", "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/" } }</script>\n<script type="module" src="d21/design21.js"></script>\n',
      edit: (h) => { const a = h.indexOf('<section id="build" data-n'); if (a < 0) return null; const open = h.slice(a, h.indexOf(">", a) + 1);
        h = h.slice(0, a) + PIE + '\n<section id="build-old" class="old21" aria-hidden="true" inert>' + h.slice(a + open.length);
        const b = h.indexOf('<section id="inside"'), n = b < 0 ? -1 : h.indexOf('<section', b + 10); if (n < 0) return null;
        h = h.slice(0, n) + sec21 + HOUSE + h.slice(n);
        if (!h.includes('<section id="enquire"')) return null; h = h.replace('<section id="enquire"', HOW + '\n<section id="enquire"'); return post ? post(h) : h; }
    }]); 
    mk24("test24", PIE, "", "");
    /* /test25/ (the house, 4 Dec 2026: "a better idea, something amazing"): the pieces as a vitrine with a jeweller's loupe (src/t25) */
    const t25 = path.join(path.dirname(path.resolve(src)), "src", "t25");
    if (fs.existsSync(path.join(t25, "v25.css"))) {
      const ps = PIECES.filter(p => !p.exceptional && p.shots && p.shots.length);
      const plain = h => String(h).replace(/<[^>]+>/g, "");
      const word = p => plain(p.name.en).replace(/^SILAVU\s*/, "");
      const slides = ps.map((p, i) => { const a = p.shots[0];
        return `<div class="sl" data-nm-en="${q(p.name.en)}" data-nm-he="${q(p.name.he)}" data-ln-en="${q(p.line.en)}" data-ln-he="${q(p.line.he)}" data-href="pieces14/${p.id}/" role="group" aria-roledescription="slide" aria-label="${i + 1} / ${ps.length}"><p class="big" aria-hidden="true">${q(word(p))}</p><div class="pic"><img src="img/${a.img}-1254.jpg" width="1254" height="1254" alt="${q(a.alt.en)}" data-alt-he="${q(a.alt.he)}" ${i > 1 ? 'loading="lazy" ' : ""}decoding="async" draggable="false"></div></div>`; }).join("");
      const thumbs = ps.map((p, i) => `<button type="button" aria-label="${q(plain(p.name.en))}" aria-current="${i === 0}"><img src="img/${p.shots[0].img}-900.jpg" alt="" loading="lazy" decoding="async"></button>`).join("");
      const VIT = `<section id="vit25" data-title-en="The pieces" data-title-he="התכשיטים" aria-labelledby="v25h"><div class="in">
  <div class="hd"><div><p class="k" data-en="The pieces" data-he="התכשיטים">The pieces</p><h2 id="v25h" data-en="Look closer" data-he="הביטו מקרוב">Look closer</h2></div><span class="count"><b>01</b> / ${String(ps.length).padStart(2, "0")}</span></div>
  <div class="track" tabindex="0" aria-label="The pieces">${slides}</div>
  <div class="foot"><div class="txt"><p class="nm"></p><p class="ln"></p><div class="row2"><span class="pr" data-en="Price on request" data-he="מחיר לפי פנייה">Price on request</span><a class="go" href="pieces14/knot/" data-en="Discover" data-he="לגלות">Discover</a></div></div>
  <div class="nav"><button type="button" class="arr" data-d="-1" aria-label="Previous">&#8592;</button><div class="strip">${thumbs}</div><button type="button" class="arr" data-d="1" aria-label="Next">&#8594;</button></div></div>
  </div><i class="loupe" aria-hidden="true"></i><span class="hint" data-en="Move over the piece to look closer" data-he="העבירו מעל התכשיט כדי להתקרב">Move over the piece to look closer</span></section>`;
      mk24("test25", VIT, "\n" + fs.readFileSync(path.join(t25, "v25.css"), "utf8"), "<script>" + fs.readFileSync(path.join(t25, "v25.js"), "utf8") + "</script>");
      /* /test26/ (the house, 6 Dec 2026: "do what you said"): test25 with the house's word (its own care pages, in four lines)
         and the house section. src/t26 */
      const t26 = path.join(path.dirname(path.resolve(src)), "src", "t26");
      if (fs.existsSync(path.join(t26, "w26.css"))) {
        const w = (t, d, href, ic) => `<a class="w26i" href="${href}/"><span class="w26ic" aria-hidden="true">${ic}</span>${B(t, "h3")}${B(d, "p")}<span class="w26go" data-en="Read more" data-he="לקריאה">Read more</span></a>`;
        const IC = { gem: '<svg viewBox="0 0 32 32"><path d="M9 6h14l5 7-12 14L4 13z M4 13h24 M12 6l-2 7 6 14 6-14-2-7"/></svg>', shield: '<svg viewBox="0 0 32 32"><path d="M16 4l10 4v7c0 7-4.5 11-10 13C10.5 26 6 22 6 15V8z M11 16l3.5 3.5L21 13"/></svg>', hand: '<svg viewBox="0 0 32 32"><path d="M5 13h22v14H5z M3 8h26v5H3z M16 8v19 M16 8c-3-5-8-4-7-1s7 1 7 1c0-0 6 2 7-1s-4-4-7 1"/></svg>', loupe: '<svg viewBox="0 0 32 32"><circle cx="13" cy="13" r="8"/><path d="M19 19l9 9"/></svg>' };
        const TRUST = `<section id="word26" data-title-en="The house's word" data-title-he="ההתחייבות שלנו" aria-labelledby="w26h"><div class="in">
  <p class="k24" data-en="The house's word" data-he="ההתחייבות שלנו">The house's word</p><h2 id="w26h" data-en="What comes with every piece" data-he="מה מגיע עם כל תכשיט">What comes with every piece</h2>
  <div class="w26g">${w({ en: "Graded by GIA or IGI", he: "אבנים מדורגות ב־GIA או IGI" }, { en: "Every stone is graded independently, and you see the report before it is set.", he: "כל אבן מדורגת באופן עצמאי, ואתם רואים את הדוח לפני השיבוץ." }, "authenticity", IC.gem)}${w({ en: "Guaranteed for as long as you own it", he: "אחריות כל עוד הוא בבעלותכם" }, { en: "Any fault in the making or the materials is repaired, at no charge.", he: "כל פגם בייצור או בחומר יתוקן, ללא תשלום." }, "warranty", IC.shield)}${w({ en: "Brought by hand", he: "נמסר ביד" }, { en: "In Dubai and Tel Aviv, by appointment. Everywhere else, insured door to door.", he: "בדובאי ובתל אביב, בתיאום מראש. בכל מקום אחר, במשלוח מבוטח עד הדלת." }, "delivery", IC.hand)}${w({ en: "Cared for, on the house", he: "טיפול על חשבון הבית" }, { en: "Cleaning, polishing and a check of every setting, with no charge and no time limit.", he: "ניקוי, ליטוש ובדיקת כל שיבוץ, ללא תשלום וללא הגבלת זמן." }, "care", IC.loupe)}</div></div></section>`;
        mk24("test26", VIT, "\n" + fs.readFileSync(path.join(t25, "v25.css"), "utf8") + "\n" + fs.readFileSync(path.join(t26, "w26.css"), "utf8") + "\n" + fs.readFileSync(path.join(t26, "r26.css"), "utf8"), "<script>" + fs.readFileSync(path.join(t25, "v25.js"), "utf8") + "</script><script>" + fs.readFileSync(path.join(t26, "r26.js"), "utf8") + "</script>",
          h => { h = h.replace('<section id="enquire"', TRUST + '\n<section id="enquire"');
            /* lighter (QA 6 Dec): one copy of three.js for the emblem and the builder, and every picture below the opening loaded only when near */
            h = h.replace('"three": "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js", "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/"', '"three": "./3d/three.module.min.js", "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.161.0/examples/jsm/"');
            /* In the round: the 360° player before the designer (placeholder frames until the workshop's arrive) */
            const R = `<section id="round26" data-title-en="In the round" data-title-he="מכל הכיוונים" aria-labelledby="r26h"><p class="k24" data-en="In the round" data-he="מכל הכיוונים">In the round</p><h2 id="r26h" data-en="The tennis bracelet, turned in your hand" data-he="צמיד הטניס, מסתובב ביד שלכם">The tennis bracelet, turned in your hand</h2><br><span class="ph26" data-en="Preview render · final 360° to come" data-he="הדמיה זמנית · ה־360° הסופי בקרוב">Preview render · final 360° to come</span>
  <div class="stage" data-n="36" data-src="turn26/round-white/f{i}.webp" tabindex="0" role="img" aria-label="A tennis bracelet of round diamonds in white gold, turning" data-aria-he="צמיד טניס של יהלומים עגולים בזהב לבן, מסתובב"><img src="turn26/round-white/f00.webp" width="1000" height="667" alt="" loading="lazy" decoding="async"><canvas aria-hidden="true"></canvas><span class="bar" aria-hidden="true"><i></i></span><span class="ph26" data-en="Preview render · final 360° to come" data-he="הדמיה זמנית · ה־360° הסופי בקרוב">Preview render · final 360° to come</span></div>
  <p class="dial"><svg viewBox="0 0 34 12" aria-hidden="true"><path d="M1 6h32M5 2L1 6l4 4M29 2l4 4-4 4"/></svg><span data-en="Drag to turn" data-he="גררו כדי לסובב">Drag to turn</span><span class="deg">0°</span></p>
  <a class="go26" href="#build" data-en="Design your own" data-he="עצבו משלכם">Design your own</a></section>`;
            /* the 360° section was removed (the house, 6 Dec 2026) */
            const hs = h.indexOf('<section id="collection"'); if (hs > 0) h = h.slice(0, hs) + h.slice(hs).replace(/<img(?![^>]*\bloading=)/g, '<img loading="lazy"'); return h; });
        /* /test27/ (the house, 6 Dec 2026: "would the builder be prettier in white?"): test26 with the designer on pale paper (src/t27) */
        const t27 = path.join(path.dirname(path.resolve(src)), "src", "t27");
        if (fs.existsSync(path.join(t27, "l27.css"))) mk24("test27", VIT, "\n" + fs.readFileSync(path.join(t25, "v25.css"), "utf8") + "\n" + fs.readFileSync(path.join(t26, "w26.css"), "utf8") + "\n" + fs.readFileSync(path.join(t27, "l27.css"), "utf8") + "\n" + fs.readFileSync(path.join(t26, "r26.css"), "utf8"), "<script>window.__d21Light = 1</script><script>" + fs.readFileSync(path.join(t25, "v25.js"), "utf8") + "</script><script>" + fs.readFileSync(path.join(t26, "r26.js"), "utf8") + "</script>",
          h => { h = h.replace('<section id="enquire"', TRUST + '\n<section id="enquire"');
            /* lighter (QA 6 Dec): one copy of three.js for the emblem and the builder, and every picture below the opening loaded only when near */
            h = h.replace('"three": "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js", "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/"', '"three": "./3d/three.module.min.js", "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.161.0/examples/jsm/"');
            /* In the round: the 360° player before the designer (placeholder frames until the workshop's arrive) */
            const R = `<section id="round26" data-title-en="In the round" data-title-he="מכל הכיוונים" aria-labelledby="r26h"><p class="k24" data-en="In the round" data-he="מכל הכיוונים">In the round</p><h2 id="r26h" data-en="The tennis bracelet, turned in your hand" data-he="צמיד הטניס, מסתובב ביד שלכם">The tennis bracelet, turned in your hand</h2><br><span class="ph26" data-en="Preview render · final 360° to come" data-he="הדמיה זמנית · ה־360° הסופי בקרוב">Preview render · final 360° to come</span>
  <div class="stage" data-n="36" data-src="turn26/round-white/f{i}.webp" tabindex="0" role="img" aria-label="A tennis bracelet of round diamonds in white gold, turning" data-aria-he="צמיד טניס של יהלומים עגולים בזהב לבן, מסתובב"><img src="turn26/round-white/f00.webp" width="1000" height="667" alt="" loading="lazy" decoding="async"><canvas aria-hidden="true"></canvas><span class="bar" aria-hidden="true"><i></i></span><span class="ph26" data-en="Preview render · final 360° to come" data-he="הדמיה זמנית · ה־360° הסופי בקרוב">Preview render · final 360° to come</span></div>
  <p class="dial"><svg viewBox="0 0 34 12" aria-hidden="true"><path d="M1 6h32M5 2L1 6l4 4M29 2l4 4-4 4"/></svg><span data-en="Drag to turn" data-he="גררו כדי לסובב">Drag to turn</span><span class="deg">0°</span></p>
  <a class="go26" href="#build" data-en="Design your own" data-he="עצבו משלכם">Design your own</a></section>`;
            /* the 360° section was removed (the house, 6 Dec 2026) */
            const hs = h.indexOf('<section id="collection"'); if (hs > 0) h = h.slice(0, hs) + h.slice(hs).replace(/<img(?![^>]*\bloading=)/g, '<img loading="lazy"'); return h; });
        /* /test28/ (the house, 7 Dec 2026): test26 in the ivory direction (src/t28) */
        const t28 = path.join(path.dirname(path.resolve(src)), "src", "t28");
        if (fs.existsSync(path.join(t28, "i28.css"))) mk24("test28", VIT, "\n" + fs.readFileSync(path.join(t25, "v25.css"), "utf8") + "\n" + fs.readFileSync(path.join(t26, "w26.css"), "utf8") + "\n" + fs.readFileSync(path.join(t27, "l27.css"), "utf8") + "\n" + fs.readFileSync(path.join(t28, "i28.css"), "utf8") + "\n" + fs.readFileSync(path.join(t26, "r26.css"), "utf8"), '<script>window.__d21Light = 1</script><script>' + fs.readFileSync(path.join(t28, "s28.js"), "utf8") + '</script><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Frank+Ruhl+Libre:wght@300;400&display=swap">' + "<script>" + fs.readFileSync(path.join(t25, "v25.js"), "utf8") + "</script><script>" + fs.readFileSync(path.join(t26, "r26.js"), "utf8") + "</script>",
          h => { h = h.replace('<section id="enquire"', TRUST + '\n<section id="enquire"');
            /* lighter (QA 6 Dec): one copy of three.js for the emblem and the builder, and every picture below the opening loaded only when near */
            h = h.replace('"three": "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js", "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/"', '"three": "./3d/three.module.min.js", "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.161.0/examples/jsm/"');
            /* In the round: the 360° player before the designer (placeholder frames until the workshop's arrive) */
            const R = `<section id="round26" data-title-en="In the round" data-title-he="מכל הכיוונים" aria-labelledby="r26h"><p class="k24" data-en="In the round" data-he="מכל הכיוונים">In the round</p><h2 id="r26h" data-en="The tennis bracelet, turned in your hand" data-he="צמיד הטניס, מסתובב ביד שלכם">The tennis bracelet, turned in your hand</h2><br><span class="ph26" data-en="Preview render · final 360° to come" data-he="הדמיה זמנית · ה־360° הסופי בקרוב">Preview render · final 360° to come</span>
  <div class="stage" data-n="36" data-src="turn26/round-white/f{i}.webp" tabindex="0" role="img" aria-label="A tennis bracelet of round diamonds in white gold, turning" data-aria-he="צמיד טניס של יהלומים עגולים בזהב לבן, מסתובב"><img src="turn26/round-white/f00.webp" width="1000" height="667" alt="" loading="lazy" decoding="async"><canvas aria-hidden="true"></canvas><span class="bar" aria-hidden="true"><i></i></span><span class="ph26" data-en="Preview render · final 360° to come" data-he="הדמיה זמנית · ה־360° הסופי בקרוב">Preview render · final 360° to come</span></div>
  <p class="dial"><svg viewBox="0 0 34 12" aria-hidden="true"><path d="M1 6h32M5 2L1 6l4 4M29 2l4 4-4 4"/></svg><span data-en="Drag to turn" data-he="גררו כדי לסובב">Drag to turn</span><span class="deg">0°</span></p>
  <a class="go26" href="#build" data-en="Design your own" data-he="עצבו משלכם">Design your own</a></section>`;
            /* the 360° section was removed (the house, 6 Dec 2026) */
            const hs = h.indexOf('<section id="collection"'); if (hs > 0) h = h.slice(0, hs) + h.slice(hs).replace(/<img(?![^>]*\bloading=)/g, '<img loading="lazy"'); return h; });
      }
    } }
  const { preview30 } = await import("./src/t30/page30.mjs");
  preview30(outDir);
  const { preview31 } = await import("./src/t31/page31.mjs");
  preview31(outDir);
  const { preview32 } = await import("./src/t32/page32.mjs");
  preview32(outDir);
  const { preview33 } = await import("./src/t33/page33.mjs");
  preview33(outDir);
  const { preview34 } = await import("./src/t34/page34.mjs");
  preview34(outDir);
  const { preview35 } = await import("./src/t35/page35.mjs");
  preview35(outDir);
  const { preview36 } = await import("./src/t36/page36.mjs");
  preview36(outDir);
  const { preview37 } = await import("./src/t37/page37.mjs");
  preview37(outDir);
  const { preview38 } = await import("./src/t38/page38.mjs");
  preview38(outDir);
  const { preview39 } = await import("./src/t39/page39.mjs");
  preview39(outDir);
  const { preview40 } = await import("./src/t40/page40.mjs");
  preview40(outDir);
  const { preview41 } = await import("./src/t41/page41.mjs");
  preview41(outDir);
  const { preview42 } = await import("./src/t42/page42.mjs");
  preview42(outDir);
  const { preview43 } = await import("./src/t43/page43.mjs");
  preview43(outDir);
  const { preview44 } = await import("./src/t44/page44.mjs");
  preview44(outDir);
  const { preview45 } = await import("./src/t45/page45.mjs");
  preview45(outDir);
  const { preview46 } = await import("./src/t46/page46.mjs");
  preview46(outDir);
  const { preview47 } = await import("./src/t47/page47.mjs");
  preview47(outDir);
  const { preview48 } = await import("./src/t48/page48.mjs");
  preview48(outDir);
  const { preview49 } = await import("./src/t49/page49.mjs");
  preview49(outDir);
  const { preview50 } = await import("./src/t50/page50.mjs");
  preview50(outDir);
  const { preview51 } = await import("./src/t51/page51.mjs");
  preview51(outDir);
  const { preview52 } = await import("./src/t52/page52.mjs");
  preview52(outDir);
  const { preview53 } = await import("./src/t53/page53.mjs");
  preview53(outDir);
  const { preview54 } = await import("./src/t54/page54.mjs");
  preview54(outDir);
  const { preview55 } = await import("./src/t55/page55.mjs");
  preview55(outDir);
  const { preview56 } = await import("./src/t56/page56.mjs");
  preview56(outDir);
  const { preview57 } = await import("./src/t57/page57.mjs");
  preview57(outDir);
  const { preview58 } = await import("./src/t58/page58.mjs");
  preview58(outDir);
  const { preview59 } = await import("./src/t59/page59.mjs");
  preview59(outDir);
  const { preview60 } = await import("./src/t60/page60.mjs");
  preview60(outDir);
  const { preview61 } = await import("./src/t61/page61.mjs");
  preview61(outDir);
  const { preview62 } = await import("./src/t62/page62.mjs");
  preview62(outDir);
  const { preview63 } = await import("./src/t63/page63.mjs");
  preview63(outDir);
  const { preview64 } = await import("./src/t64/page64.mjs");
  preview64(outDir);
  const { preview65 } = await import("./src/t65/page65.mjs");
  preview65(outDir);
  const { preview66 } = await import("./src/t66/page66.mjs");
  preview66(outDir);
  const { preview67 } = await import("./src/t67/page67.mjs");
  preview67(outDir);
  const { preview68 } = await import("./src/t68/page68.mjs");
  preview68(outDir);
  /* /test69/: one set of routes and the home page's chrome on every inner page (src/t69) */
  { const { markDefs } = await import("./src/body.mjs");
    const { preview69 } = await import("./src/t69/page69.mjs");
    try { await preview69({ outDir, PIECES, ABOUT, markDefs, markUse, root: path.dirname(path.resolve(src)), base }); }
    catch (e) { console.warn("test69 skipped: " + e.message); } }
  /* /test22/ (the house, 1 Dec 2026: "something that has never been"): test15 with the box first, then "Design yours" as
     the house's own photographs of the tennis bracelet (public/line, every shape in every metal; src/t22). The old
     builder stays in the page, hidden and inert, as on /test21/. */
  const t22 = path.join(path.dirname(path.resolve(src)), "src", "t22");
  if (fs.existsSync(path.join(t22, "line22.html"))) {
    const sec22 = fs.readFileSync(path.join(t22, "line22.html"), "utf8");
    heroTest("test22", "hero-desire-hd", LEFT + "\n" + DUNES, false, [EMB3D, T2, LAYOUT, T3, T13, T14, T15, {
      css: fs.readFileSync(path.join(t22, "line22.css"), "utf8") + "\n#build-old.old21 { position: absolute !important; left: 0; top: -200000px; width: 1200px; height: 900px; visibility: hidden; pointer-events: none; overflow: hidden; contain: strict; }",
      js: "<script>" + fs.readFileSync(path.join(t22, "line22.js"), "utf8") + "</script><script>" + fs.readFileSync(path.join(t22, "live22.js"), "utf8") + "</script>",
      edit: (h) => { const a = h.indexOf('<section id="build" data-n'); if (a < 0) return null; const open = h.slice(a, h.indexOf(">", a) + 1);
        h = h.slice(0, a) + '<section id="build-old" class="old21" aria-hidden="true" inert>' + h.slice(a + open.length);
        const b = h.indexOf('<section id="inside"'), n = b < 0 ? -1 : h.indexOf('<section', b + 10);
        return n < 0 ? null : h.slice(0, n) + sec22 + h.slice(n); }
    }]); }
  /* /test20/ (the house, 28 Nov 2026: "another simulation of building the bracelet"): test15 whose builder makes the
     bracelet from nothing in front of the reader (src/t20; the engine's part is window.__build20 in script8.html) */
  const t20 = path.join(path.dirname(path.resolve(src)), "src", "t20");
  if (fs.existsSync(path.join(t20, "build20.css"))) heroTest("test20", "hero-desire-hd", LEFT + "\n" + DUNES, false, [EMB3D, T2, LAYOUT, T3, T13, T14, T15,
    { css: fs.readFileSync(path.join(t20, "build20.css"), "utf8"), js: "<script>" + fs.readFileSync(path.join(t20, "build20.js"), "utf8") + "</script>",
      inject: [['<header class="sh"', "<script>window.__build20 = 1</script>"]] }]); }
/* /about13/: "Behind SILAVU" redesigned with /test13/ (src/t13/about13.mjs) */
{ const { markDefs } = await import("./src/body.mjs");
  const { about13Page } = await import("./src/t13/about13.mjs");
  const page = about13Page({ ABOUT, PIECES, markDefs, markUse, root: path.dirname(path.resolve(src)) });
  if (page) { fs.mkdirSync(path.join(outDir, "about13"), { recursive: true }); fs.writeFileSync(path.join(outDir, "about13", "index.html"), page); console.log("test page written: about13"); }
  else console.warn("about13 skipped: its fonts, portrait or pieces are missing"); }
/* /collection14/: the whole collection in /test14/'s black, built for search (src/t14/collection14.mjs) */
{ const { markDefs } = await import("./src/body.mjs");
  const { collection14Page } = await import("./src/t14/collection14.mjs");
  const page = collection14Page({ PIECES, markDefs, markUse, root: path.dirname(path.resolve(src)), base });
  if (page) { fs.mkdirSync(path.join(outDir, "collection14"), { recursive: true }); fs.writeFileSync(path.join(outDir, "collection14", "index.html"), page); console.log("test page written: collection14"); } }
/* /pieces14/<id>/: each piece on a page of its own in /test14/'s black (src/t14/piece14.mjs) */
{ const { markDefs } = await import("./src/body.mjs");
  const { piece14Pages } = await import("./src/t14/piece14.mjs");
  const pages = piece14Pages({ PIECES, markDefs, markUse, root: path.dirname(path.resolve(src)), base });
  if (pages) { for (const pg of pages) { fs.mkdirSync(path.join(outDir, "pieces14", pg.id), { recursive: true }); fs.writeFileSync(path.join(outDir, "pieces14", pg.id, "index.html"), pg.html); } console.log("test pages written: pieces14 (" + pages.length + ")"); }
  else console.warn("pieces14 skipped: its fonts are missing"); }
/* /collection16a|b|c/ and /pieces16/<id>/ (the house, 25 Nov 2026): three proposals for a far more striking collection page,
   for the house to choose from, and a more seductive page for each piece (src/t16). A proposal not yet written is skipped */
for (const v of ["a", "b", "c"]) { const f = path.join(path.dirname(path.resolve(src)), "src", "t16", "collection16" + v + ".mjs"); if (!fs.existsSync(f)) continue;
  const { markDefs } = await import("./src/body.mjs"); let page = null;
  try { const { page: mk } = await import("./src/t16/collection16" + v + ".mjs"); page = mk({ PIECES, markDefs, markUse, root: path.dirname(path.resolve(src)), base }); }
  catch (e) { console.warn("collection16" + v + " skipped: " + e.message); }
  if (page) { fs.mkdirSync(path.join(outDir, "collection16" + v), { recursive: true }); fs.writeFileSync(path.join(outDir, "collection16" + v, "index.html"), page); console.log("test page written: collection16" + v); } }
{ const f = path.join(path.dirname(path.resolve(src)), "src", "t16", "piece16.mjs");
  if (fs.existsSync(f)) { const { markDefs } = await import("./src/body.mjs"); let pages = null;
    try { const { pages: mk } = await import("./src/t16/piece16.mjs"); pages = mk({ PIECES, markDefs, markUse, root: path.dirname(path.resolve(src)), base }); }
    catch (e) { console.warn("pieces16 skipped: " + e.message); }
    if (pages) { for (const pg of pages) { fs.mkdirSync(path.join(outDir, "pieces16", pg.id), { recursive: true }); fs.writeFileSync(path.join(outDir, "pieces16", pg.id, "index.html"), pg.html); } console.log("test pages written: pieces16 (" + pages.length + ")"); } } }
/* /about14/: the same page in /test14/'s black, made the best it can be (the house's note of 4 Nov 2026) */
{ const { markDefs } = await import("./src/body.mjs");
  const { about13Page } = await import("./src/t13/about13.mjs");
  const page = about13Page({ ABOUT, PIECES, markDefs, markUse, root: path.dirname(path.resolve(src)), v14: true });
  if (page) { fs.mkdirSync(path.join(outDir, "about14"), { recursive: true }); fs.writeFileSync(path.join(outDir, "about14", "index.html"), page); console.log("test page written: about14"); } }
/* The home page takes /test3/'s chapters (the house's choice, 1 Nov 2026):
   the live page as built above (its film, its words, its tracking, its
   address), with the 3D emblem, the layout, the close-ups, SOUL in three
   dimensions and the motion of /test3/. The Hebrew page follows it. If a
   chapter no longer fits the page, the home page stays as it was. */
{
  const home = withExtras("home", liveHtml, [EMB3D, T2, LAYOUT, T3]);
  if (home) {
    const hHead = liveHead.replace("</head>", `<style>${home.css}</style>\n</head>`);
    fs.writeFileSync(path.join(outDir, "index.html"), hHead + home.html + "\n</body>\n</html>\n");
    writeHebrew(home.html, hHead);
    console.log("home page: /test3/'s chapters");
  } else console.warn("home page: /test3/'s chapters could not be applied; the page stays as built");
}
/* /test10/: the home page as it is (/test3/'s chapters on the live page),
   with the fixes of a measured review (src/test10.css, 2 Nov 2026). It
   becomes the home page only when the house says so. */
{
  const T10 = { css: fs.readFileSync(path.join(path.dirname(path.resolve(src)), "src", "test10.css"), "utf8") };
  const t10 = withExtras("test10", liveHtml, [EMB3D, T2, LAYOUT, T3, T10]);
  if (t10) {
    const tHead = liveHead
      .replace(/<head>\n/, `<head>\n<base href="../">\n<script>window.__route="test10/"</script>\n`)
      .replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex,nofollow">')
      .replace("</head>", `<style>${t10.css}</style>\n</head>`);
    fs.mkdirSync(path.join(outDir, "test10"), { recursive: true });
    fs.writeFileSync(path.join(outDir, "test10", "index.html"), tHead + t10.html + "\n</body>\n</html>\n");
    console.log("test page written: test10");
  } else console.warn("test10 skipped: a chapter no longer fits the page");
}
/* /test4/: the redesign, a page of its own, built from zero (src/t4/page.mjs) */
{
  const { mark, markDefs, markUse, logo } = await import("./src/body.mjs");
  const { test4Page } = await import("./src/t4/page.mjs");
  const root = path.dirname(path.resolve(src));
  const page = test4Page({ PIECES, FOOTER_DOCS, mark, markDefs, markUse, logo, CX: fs.readFileSync(path.join(root, "soul-cx.txt"), "utf8").trim(), root });
  if (page) { fs.mkdirSync(path.join(outDir, "test4"), { recursive: true }); fs.writeFileSync(path.join(outDir, "test4", "index.html"), page); console.log("test page written: test4"); }
  else console.warn("test4 skipped: the pieces it names have changed");
}
/* /test5/: the full redesign around SOUL (src/t5/page5.mjs; its film is
   soul5-frames.mjs, its gallery studio5.py) */
{
  const { mark, markDefs, markUse, logo } = await import("./src/body.mjs");
  const { test5Page } = await import("./src/t5/page5.mjs");
  const root = path.dirname(path.resolve(src));
  const META = JSON.parse(fs.readFileSync(path.join(root, "soul5-meta.json"), "utf8"));
  const page = test5Page({ PIECES, FOOTER_DOCS, mark, markDefs, markUse, logo, META, root });
  if (page) { fs.mkdirSync(path.join(outDir, "test5"), { recursive: true }); fs.writeFileSync(path.join(outDir, "test5", "index.html"), page); console.log("test page written: test5"); }
  else console.warn("test5 skipped: the pieces it names have changed");
}
/* /test6/: SILAVU in white, with the house's films (src/t6/page6.mjs; its
   frames are soul6-frames.mjs then soul6-compose.mjs, its gallery studio6.py) */
{
  const { markDefs, markUse, logo } = await import("./src/body.mjs");
  const { test6Page } = await import("./src/t6/page6.mjs");
  const root = path.dirname(path.resolve(src));
  const META = JSON.parse(fs.readFileSync(path.join(root, "soul6-meta.json"), "utf8"));
  const page = test6Page({ PIECES, FOOTER_DOCS, markDefs, markUse, logo, META, root });
  if (page) { fs.mkdirSync(path.join(outDir, "test6"), { recursive: true }); fs.writeFileSync(path.join(outDir, "test6", "index.html"), page); console.log("test page written: test6"); }
  else console.warn("test6 skipped: the pieces it names have changed");
}
/* /test7/: SILAVU in real footage only (src/t7/page7.mjs; its films are
   film7-assets.sh, its gallery studio6.py) */
{
  const { markDefs, markUse, logo } = await import("./src/body.mjs");
  const { test7Page } = await import("./src/t7/page7.mjs");
  const root = path.dirname(path.resolve(src));
  const page = test7Page({ PIECES, FOOTER_DOCS, markDefs, markUse, logo, root });
  if (page) { fs.mkdirSync(path.join(outDir, "test7"), { recursive: true }); fs.writeFileSync(path.join(outDir, "test7", "index.html"), page); console.log("test page written: test7"); }
  else console.warn("test7 skipped: the pieces it names have changed");
}
/* /test8/: SILAVU as a product reel (src/t8/page8.mjs; its pictures are the
   house's studio photographs cut out by cut8.py) */
{
  const { markDefs, markUse, logo } = await import("./src/body.mjs");
  const { test8Page } = await import("./src/t8/page8.mjs");
  const root = path.dirname(path.resolve(src));
  const page = test8Page({ PIECES, FOOTER_DOCS, markDefs, markUse, logo, root });
  if (page) { fs.mkdirSync(path.join(outDir, "test8"), { recursive: true }); fs.writeFileSync(path.join(outDir, "test8", "index.html"), page); console.log("test page written: test8"); }
  else console.warn("test8 skipped: the pieces it names have changed");
}
/* /test9/: SILAVU as a maison, from the house's own films and photographs
   (src/t9/page9.mjs) */
{
  const { markDefs, markUse, logo } = await import("./src/body.mjs");
  const { test9Page } = await import("./src/t9/page9.mjs");
  const root = path.dirname(path.resolve(src));
  const page = test9Page({ PIECES, FOOTER_DOCS, markDefs, markUse, logo, root });
  if (page) { fs.mkdirSync(path.join(outDir, "test9"), { recursive: true }); fs.writeFileSync(path.join(outDir, "test9", "index.html"), page); console.log("test page written: test9"); }
  else console.warn("test9 skipped: the pieces it names have changed");
}
/* /test11/: SILAVU as a dark room, a redesign from zero by the taste-skill
   run (src/t11/page11.mjs) */
{
  const { markDefs, MARK_B, MARK_BW } = await import("./src/body.mjs");
  const { test11Page } = await import("./src/t11/page11.mjs");
  const root = path.dirname(path.resolve(src));
  const page = test11Page({ PIECES, markDefs, root, MARK_B, MARK_BW });
  if (page) { fs.mkdirSync(path.join(outDir, "test11"), { recursive: true }); fs.writeFileSync(path.join(outDir, "test11", "index.html"), page); console.log("test page written: test11"); }
  else console.warn("test11 skipped: the pieces or the wordmark font it names have changed");
}
/* /test12/: SILAVU on white, SOUL on its box (src/t12/page12.mjs; the
   picture is website/tools/soul-box.py) */
{
  const { markDefs, markUse } = await import("./src/body.mjs");
  const { test12Page } = await import("./src/t12/page12.mjs");
  const root = path.dirname(path.resolve(src));
  const page = test12Page({ PIECES, markDefs, markUse, root });
  if (page) { fs.mkdirSync(path.join(outDir, "test12"), { recursive: true }); fs.writeFileSync(path.join(outDir, "test12", "index.html"), page); console.log("test page written: test12"); }
  else console.warn("test12 skipped: the pieces, the fonts or the hero picture it names are missing");
}
let POLICY_SLUGS = [], PIECE_URLS = [];
/* the counter as a file of its own for the other pages (the home page carries it inline) */
let TRACK_HASH = "";
if (FUNCTIONS_URL && ANALYTICS !== "off") { const t = fs.readFileSync(path.join(SRCDIR, "src", "track.js"), "utf8"); TRACK_HASH = hashOf(t); fs.mkdirSync(ASSETS, { recursive: true }); fs.writeFileSync(path.join(ASSETS, "track." + TRACK_HASH + ".js"), t); }
const escA = v => String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
fs.writeFileSync(path.join(outDir, ".nojekyll"), "");

/* The house documents and the About page. Real pages at real addresses, so a
   reader can link to the answer and a crawler can find it. They are part of
   the site, not print-outs of it: black like the rest of the house, the mark
   at the top leading home, the same chapters one click away, every document
   in the footer, and the language the reader chose on the site. */
{
  const { mark, logo } = await import("./src/body.mjs");
  POLICY_SLUGS = [ABOUT.slug, ...POLICIES.map(d => d.slug), ...DOCPAGES.map(d => d.slug)];
  const A = x => `data-en="${escA(x.en)}" data-he="${escA(x.he)}"`;
  const T = (tag, x, cls = "") => `<${tag}${cls ? ` class="${cls}"` : ""} ${A(x)}>${x.en}</${tag}>`;
  const S = (en, he) => ({ en, he });
  /* the documents get the site's own type and palette: the stylesheet lives
     in a <style> block inside the page body, not in the shared head */
  const styleBlock = ""; /* the documents load the shared stylesheet from the head */
  /* the same menu as the home page, as the admin left it: its words, the
     links it removed and the ones it added; a chapter link points home */
  const unA = v => v.replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  const topnav = (pageSrc.match(/<nav id="topnav">([\s\S]*?)<\/nav>/) || [])[1] || "";
  const parsed = [...topnav.matchAll(/<a href="([^"]*)" data-en="([^"]*)" data-he="([^"]*)">/g)].map(m => [m[1].startsWith("#") ? "./" + m[1] : unA(m[1]), S(unA(m[2]), unA(m[3]))]);
  const NAV = parsed.length ? parsed : [
    ["./#collection", S("Collection", "הקולקציה")],
    ["./#build", S("The Line", "הקו")],
    ["about/", S("About", "אודות")]
  ];
  const LANGS = [["en", "EN"], ["he", "עב"], ["fr", "FR"], ["ar", "AR"], ["ru", "RU"]];
  const header = here => `<header class="dhd">
<a class="dhome" href="./" aria-label="SILAVU, home" data-aria-he="SILAVU, דף הבית">${mark("dmk", "b")}${logo("dlg")}</a>
<nav class="dnav" aria-label="Site" data-aria-he="ניווט באתר">${NAV.map(([h, t]) => `<a href="${h}"${h === here + "/" ? ' aria-current="page"' : ""} ${A(t)}>${t.en}</a>`).join("")}</nav>
<div class="dact"><div class="dlang" role="group" aria-label="Language" data-aria-he="שפה">${LANGS.map(([c, l]) => `<button type="button" data-lang="${c}" lang="${c}">${l}</button>`).join("")}</div>
<a class="dbook" href="./#concierge" ${A(S("Private appointment", "פגישה פרטית"))}>Private appointment</a></div>
</header>`;
  const footer = here => `<footer class="dft">
<a class="dhome" href="./" aria-label="SILAVU, home" data-aria-he="SILAVU, דף הבית">${mark("dmk", "b")}${logo("dlg")}</a>
<div class="dfcols">
<div><div class="k" ${A(S("The house", "בית התכשיטים"))}>The house</div>${NAV.map(([h, t]) => `<a href="${h}" ${A(t)}>${t.en}</a>`).join("")}</div>
<details class="dfcare" open data-fold><summary class="k" ${A(S("Client care", "שירות לקוחות"))}>Client care</summary><div class="dfcarel">${FOOTER_DOCS.map(o => `<a href="${o.slug}/"${o.slug === here ? ' aria-current="page"' : ""} ${A(o.title)}>${o.title.en}</a>`).join("")}</div></details>
<div><div class="k" ${A(S("Contact", "יצירת קשר"))}>Contact</div><a href="mailto:concierge@silavu.com" dir="ltr">concierge@silavu.com</a><a href="./#concierge" ${A(S("Book a private viewing", "קביעת פגישה פרטית"))}>Book a private viewing</a><span class="k dfwhere" ${A(S("Dubai · Tel Aviv · By appointment", "דובאי · תל אביב · בתיאום מראש"))}>Dubai · Tel Aviv · By appointment</span></div>
</div>
<div class="dfbot k"><span dir="ltr">© SILAVU&nbsp;<span class="fyr">${new Date().getFullYear()}</span></span><a href="${here}/#top" ${A(S("Back to the top", "חזרה למעלה"))}>Back to the top</a></div>
</footer>`;
  /* the reader's language, applied before the first paint where it can be:
     Hebrew is in the page, the others come from the site's dictionaries */
  const langScript = titleOf => `<script>(function () {
  var h = document.documentElement, cache = {}, orig = document.title;
  /* on a phone the service documents fold under one heading; open everywhere else */
  if (matchMedia("(max-width:899px)").matches) document.querySelectorAll("details[data-fold]").forEach(function (d) { d.open = false; });
  document.querySelectorAll(".fyr").forEach(function (e) { e.textContent = new Date().getFullYear(); });
  function apply(l, dict) {
    var rtl = l === "he" || l === "ar";
    h.lang = l; h.dir = rtl ? "rtl" : "ltr";
    if (rtl) h.setAttribute("data-ns", "1"); else h.removeAttribute("data-ns");
    document.querySelectorAll("[data-en]").forEach(function (el) {
      var en = el.getAttribute("data-en"), t = l === "en" ? en : l === "he" ? el.getAttribute("data-he") : dict && dict[en];
      el.innerHTML = rtl && t && /[\u0590-\u06ff]/.test(t) ? '<bdi dir="rtl">' + t.replace(/[0-9][0-9.,]*(?: *[–—-] *[0-9][0-9.,]*)+(?: +[A-Za-z]+)?|[0-9][0-9.,]*(?: *[×=] *[0-9][0-9.,]*)* +[A-Za-z]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+[.][A-Za-z]{2,}/g, '<bdi dir="ltr">$&</bdi>') + "</bdi>" : (rtl && t && /[A-Za-z]/.test(t) ? '<bdi dir="ltr">' + t + "</bdi>" : (t || en));
    });
    document.querySelectorAll(".dlang button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-lang") === l ? "true" : "false"); });
    /* the way home follows the language: in Hebrew the house, its chapters and
       its pieces open at their Hebrew address directly, not by way of the
       English page and a redirect */
    document.querySelectorAll("a[href]").forEach(function (x) { var hr = x.getAttribute("href"), m = hr.match(/^(?:he\\/|\\.\\/)?(\\?[^#]*)?(#.*)?$|^(?:he\\/)?(pieces\\/.*)$/); if (!m) return;
      x.setAttribute("href", m[3] ? (l === "he" ? "he/" : "") + m[3] : (l === "he" ? "he/" : "./") + (m[1] || "") + (m[2] || "")); });
    /* what a screen reader hears follows the language too: photographs'
       descriptions and the names of buttons, in all five */
    document.querySelectorAll("img[data-alt-he]").forEach(function (im) { if (!im.hasAttribute("data-alt-en")) im.setAttribute("data-alt-en", im.alt); var en = im.getAttribute("data-alt-en"); im.alt = l === "he" ? im.getAttribute("data-alt-he") : l === "en" ? en : (dict && dict[en]) || en; });
    document.querySelectorAll("[data-aria-he]").forEach(function (el) { if (!el.hasAttribute("data-aria-en")) el.setAttribute("data-aria-en", el.getAttribute("aria-label") || ""); var en = el.getAttribute("data-aria-en"); el.setAttribute("aria-label", l === "he" ? el.getAttribute("data-aria-he") : l === "en" ? en : (dict && dict[en]) || en); });
    if (window.__ppLang) window.__ppLang(l, dict);
    var t1 = document.querySelector("[data-doc-title]");
    /* a page without a document title of its own (a piece) keeps the title it was written with */
    document.title = l === "en" || !t1 ? orig : t1.textContent ${titleOf};
  }
  /* The address says which language a page is in, so a copied link opens in
     the same one. A page with a Hebrew address of its own (a piece) moves
     between its two addresses; French, Russian and Arabic, and Hebrew on the
     documents, ride on ?lang= at the same address. */
  var qs = new URLSearchParams(location.search), qp = qs.get("lang"), fixed = window.__pageLang, alt = window.__alt;
  if (qp && !/^(en|he|fr|ar|ru)$/.test(qp)) qp = null;
  /* every relative address resolves from the site's root whatever the
     address bar says, so the address can change without the page reloading */
  try { var bs = document.querySelector("base"); if (bs) bs.href = bs.href; } catch (e) {}
  function go(l, first) {
    /* a piece moves between its two addresses in place: no reload, and the
       reader stays exactly where they were */
    if (alt && !first && (l === "he") !== (fixed === "he")) {
      var y = scrollY; fixed = l === "he" ? "he" : "en";
      try { var a = new URL(l === "he" ? alt.he : alt.en, document.baseURI); if (l !== "he" && l !== "en") a.searchParams.set("lang", l); a.hash = location.hash;
        history.replaceState(null, "", a.pathname + a.search + a.hash); } catch (e) {}
      /* and the links follow: home, its chapters and the other pieces open in
         the language now showing */
      document.querySelectorAll("a[href]").forEach(function (x) { var hr = x.getAttribute("href"), m = hr.match(/^(?:he\\/|\\.\\/)?(\\?[^#]*)?(#.*)?$|^(?:he\\/)?(pieces\\/.*)$/); if (!m) return;
        x.setAttribute("href", m[3] ? (l === "he" ? "he/" : "") + m[3] : (l === "he" ? "he/" : "./") + (m[1] || "") + (m[2] || "")); });
      requestAnimationFrame(function () { scrollTo({ top: y, behavior: "instant" }); });
    }
    try { localStorage.setItem("silavu-lang", l); } catch (e) {}
    try { var u = new URL(location.href); if (l === "en" || (alt && l === "he")) u.searchParams.delete("lang"); else u.searchParams.set("lang", l);
      if (u.href !== location.href) history.replaceState(null, "", u.pathname + u.search + u.hash); } catch (e) {}
    if (l === "en" || l === "he" || cache[l]) return apply(l, cache[l]);
    fetch("lang/" + l + ".json", { cache: "force-cache" }).then(function (r) { return r.json(); })
      .then(function (d) { cache[l] = d; apply(l, d); }).catch(function () { apply("en"); });
  }
  /* on a phone the switch is one button: the language you are in opens the
     others, any other choice switches and closes it */
  var dl = document.querySelector(".dlang"), narrow = { matches: true };
  document.querySelectorAll(".dlang button").forEach(function (b) { b.addEventListener("click", function (e) {
    if (narrow.matches && b.getAttribute("aria-pressed") === "true" && !dl.classList.contains("open")) { dl.classList.add("open"); e.stopPropagation(); return; }
    if (dl) dl.classList.remove("open"); go(b.getAttribute("data-lang")); }); });
  document.addEventListener("click", function (e) { if (dl && !dl.contains(e.target)) dl.classList.remove("open"); });
  var l = "en"; try { l = localStorage.getItem("silavu-lang") || "en"; } catch (e) {}
  if (fixed === "he") l = "he"; else if (alt) l = qp && qp !== "he" ? qp : "en"; else if (qp) l = qp;
  go(l, true);
})();</script>`;
  const page = (slug, title, desc, inner, titleOf, o = {}) => {
    const dir = path.join(outDir, slug);
    fs.mkdirSync(dir, { recursive: true });
    const up = "../".repeat(slug.split("/").length);
    let dhead = head
      .replace(/<title[^>]*>[^<]*<\/title>/, `<title>${title}</title>`)
      .replace(/(<meta name="description" content=")[^"]*/, `$1${escA(desc)}`)
      .replace(`<link rel="canonical" href="${base}/">`, `<link rel="canonical" href="${base}/${slug}/">`)
      /* the site lives under a sub-path on Pages: every relative address in
         the shared head and in the documents resolves from the site root */
      .replace(/<head>\n/, `<head>\n<base href="${up}">\n`)
      /* the documents never show the opening photograph */
      .replace(/<link rel="preload" as="image"[^>]*>\n/g, "")
      .replace(/<link rel="alternate" hreflang[^>]*>\n/g, "")
      .replace(/(<meta property="og:url" content=")[^"]*/, `$1${base}/${slug}/`)
      .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
      .replace(/(<meta property="og:description" content=")[^"]*/, `$1${escA(desc)}`)
      .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${title}`)
      .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${escA(desc)}`);
    if (o.he) dhead = dhead.replace('<html lang="en">', '<html lang="he" dir="rtl" data-lang="he" data-ns="1">');
    if (o.alt) dhead = dhead.replace(/(<meta property="og:locale")/, `<link rel="alternate" hreflang="en" href="${base}/${o.alt.en}">\n<link rel="alternate" hreflang="he" href="${base}/${o.alt.he}">\n<link rel="alternate" hreflang="x-default" href="${base}/${o.alt.en}">\n$1`);
    if (o.image) dhead = dhead.replace(/(<meta property="og:image" content=")[^"]*/, `$1${o.image}`).replace(/(<meta name="twitter:image" content=")[^"]*/, `$1${o.image}`);
    /* a piece shares as itself: its own photograph, its real size, its own words */
    if (o.imageAlt) dhead = dhead.replace(/(<meta property="og:image:alt" content=")[^"]*/, `$1${escA(o.imageAlt)}`).replace(/(<meta name="twitter:image:alt" content=")[^"]*/, `$1${escA(o.imageAlt)}`);
    if (o.imageSize) dhead = dhead.replace(/(<meta property="og:image:width" content=")[^"]*/, `$1${o.imageSize}`).replace(/(<meta property="og:image:height" content=")[^"]*/, `$1${o.imageSize}`);
    if (o.product) dhead = dhead.replace(/(<meta property="og:type" content=")[^"]*/, "$1product");
    if (o.noindex) dhead = dhead.replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex,nofollow">');
    /* a white page is white up to the top of the phone: the browser paints its
       bar from the theme colour and from the page's own background, so both
       are white, and the home-screen status bar is dark text on white */
    if (o.light) dhead = dhead.replace(/(<meta name="theme-color" content=")[^"]*/, "$1#ffffff")
      .replace(/(<meta name="apple-mobile-web-app-status-bar-style" content=")[^"]*/, "$1default")
      .replace(/<html /, '<html class="lightpg" ')
      .replace(/(<meta name="theme-color"[^>]*>)/, '$1\n<meta name="color-scheme" content="light">\n<style>html.lightpg,html.lightpg body{background:#fff!important}</style>');
    if (o.schema) dhead = dhead.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => `<script type="application/ld+json">${JSON.stringify(o.schema)}</script>`);
    let chrome = `<div class="dpage${o.light ? " light" : ""}" id="top">\n${header(slug)}\n${inner}\n${footer(slug)}\n</div>\n`;
    /* the Hebrew address keeps a reader on Hebrew addresses */
    if (o.he) chrome = chrome.replace(/href="\.\/(\?[^"#]*)?(#[^"]*)?"/g, (m, q, h) => `href="he/${q || ""}${h || ""}"`).replace(/href="(pieces\/[^"]*)"/g, 'href="he/$1"');
    const pre = o.alt ? `<script>window.__alt=${JSON.stringify(o.alt)};${o.he ? 'window.__pageLang="he";' : 'window.__pageLang="en";'}</script>` : "";
    /* the visit counter, on every page, when the backend is connected */
    const track = FUNCTIONS_URL && ANALYTICS !== "off" ? `<script>window.SILAVU_TRACK=${JSON.stringify({ url: FUNCTIONS_URL + "/collect", mode: ANALYTICS, privacy: "privacy/" })};</script><script src="assets/track.${TRACK_HASH}.js" defer></script>` : "";
    const body = styleBlock + chrome + pre + langScript(titleOf) + (o.script || "") + track;
    fs.writeFileSync(path.join(dir, "index.html"), dhead + body + "\n</body>\n</html>\n");
  };
  for (const d of POLICIES) {
    const inner = policyMain(d);
    /* the description is the page's own words: its lede and the first
       sentence of what follows, kept to what a results page shows */
    const first = (d.body[0][1].en.match(/^[^.!?]+[.!?]/) || [""])[0];
    const ddesc = (d.lede.en + " " + first).length <= 160 ? d.lede.en + " " + first : d.lede.en;
    page(d.slug, `${d.title.en} | SILAVU`, ddesc, inner, '+ " | SILAVU"');
  }
  /* pages the owner made in the admin, from the same document template.
     Their text is plain, with *emphasis*; nothing in them can carry markup. */
  for (const d of DOCPAGES) {
    const inner = docpageMain(d);
    const st = (d.seo && d.seo.title && d.seo.title.en) || `${d.title.en.replace(/\*/g, "")} | SILAVU`;
    const sd = (d.seo && d.seo.description && d.seo.description.en) || (d.lede && d.lede.en) || "";
    page(d.slug, st, sd, inner, '+ " | SILAVU"');
  }
  {
    const a = ABOUT;
    const portrait = `<img src="img/ring-worn-900.jpg" srcset="img/ring-worn-640.jpg 640w, img/ring-worn-900.jpg 900w, img/ring-worn-1254.jpg 1254w" sizes="(min-width:900px) 38vw, 92vw" width="1254" height="1254" fetchpriority="high" alt="The SILAVU ICON ring worn on the hand" data-alt-he="טבעת SILAVU ICON על היד">`;
    const inner = `<main class="doc about">
<span data-doc-title hidden ${A(a.seo)}>${a.seo.en}</span>
<section class="ahero2 aletterpage">
${aboutText(a)}
<div class="acol"><figure class="aport">${portrait}${aboutCaption(a)}</figure>${(() => { const r = PIECES.find(x => x.id === "ring"), sh = r && r.shots.find(x => x.img === "ring-macro"); if (!sh) return "";
  /* one detail of the house's own work, from the approved photography: the
     pavé signature of ICON, close. It sits under the portrait on a wide
     screen and is left out on a phone, so the page grows no longer. */
  return `<figure class="adetail"><img src="img/${sh.img}-900.jpg" srcset="img/${sh.img}-640.jpg 640w, img/${sh.img}-900.jpg 900w, img/${sh.img}-1254.jpg 1254w" sizes="(min-width:1000px) 30vw, 1px" width="1254" height="1254" loading="lazy" decoding="async" alt="${escA(sh.alt.en)}" data-alt-he="${escA(sh.alt.he)}"><figcaption class="k" ${A(S("SILAVU ICON, the pavé signature", "SILAVU ICON, חתימת הפאווה"))}>SILAVU ICON, the pavé signature</figcaption></figure>`; })()}</div>
</section>
</main>`;
    /* the tab reads the same in every language; the heading carries markup */
    page(a.slug, a.seo.en, a.desc.en, inner, "");
  }
  /* Every piece has its own address, in English and in Hebrew: the whole
     piece written into the page (name, description, story, specification,
     every photograph described), its own title and description, and its own
     structured data. The window on the home page stays as the quick view. */
  {
    const plain = x => String(x).replace(/<[^>]+>/g, "");
    const shown = PIECES.filter(p => p.id && !p.exceptional);
    const img = (sh, p, i) => { const w = p.widths || [800, 1200]; return `<img src="img/${sh.img}-${w[Math.min(1, w.length - 1)]}.jpg" srcset="${w.map(x => `img/${sh.img}-${x}.jpg ${x}w`).join(", ")}" sizes="(min-width:900px) 52vw, 100vw" alt="${escA(sh.alt.en)}" data-alt-he="${escA(sh.alt.he)}"${i ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'}>`; };
    /* The piece's gallery: one photograph at a time in a stage that scrolls
       sideways (a finger swipes it natively; the page still scrolls up and
       down), arrows and thumbnails for a mouse and the keyboard, a count of
       where you are, and an enlarged view at the photograph's own size. */
    const galScript = `<script>(function () {
  var g = document.querySelector(".ppgal"); if (!g) return;
  var track = g.querySelector(".pptrack"), slides = [].slice.call(track.children), n = slides.length, cur = 0;
  /* a film, when the piece has one, is the first slide: it plays only while
     it is the slide in view, and never with reduced motion */
  var film = g.querySelector(".ppvid");
  function filmPlay(on) { if (!film) return;
    /* the film is fetched when it is first wanted, at the size the screen needs */
    if (on && !film.getAttribute("src")) { film.src = film.getAttribute(innerWidth < 900 ? "data-src-sm" : "data-src"); } if (on && !matchMedia("(prefers-reduced-motion: reduce)").matches) { var pr = film.play(); if (pr && pr.catch) pr.catch(function () {}); } else film.pause(); }
  if (film && "IntersectionObserver" in window) new IntersectionObserver(function (es) { es.forEach(function (e) { filmPlay(e.isIntersecting && cur === 0); }); }, { threshold: 0.4 }).observe(film);
  var dots = [].slice.call(g.querySelectorAll(".ppdots i")), ths = [].slice.call(g.querySelectorAll(".ppth")), cnt = g.querySelector(".ppcur");
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function mark(i) { cur = i; dots.forEach(function (d, k) { d.classList.toggle("on", k === i); });
    ths.forEach(function (t, k) { t.classList.toggle("on", k === i); t.setAttribute("aria-current", k === i ? "true" : "false"); });
    if (cnt) cnt.textContent = i + 1; filmPlay(i === 0); }
  function go(i) { i = (i + n) % n; mark(i); track.scrollTo({ left: i * track.clientWidth, behavior: still ? "auto" : "smooth" }); }
  var raf = 0; track.addEventListener("scroll", function () { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; var i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); if (i !== cur && i >= 0 && i < n) mark(i); }); }, { passive: true });
  g.querySelectorAll(".ppstage .ppprev").forEach(function (b) { b.addEventListener("click", function () { go(cur - 1); }); });
  g.querySelectorAll(".ppstage .ppnext").forEach(function (b) { b.addEventListener("click", function () { go(cur + 1); }); });
  ths.forEach(function (t) { t.addEventListener("click", function () { go(+t.getAttribute("data-i")); }); });
  track.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); } else if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); } });
  addEventListener("resize", function () { track.scrollTo({ left: cur * track.clientWidth }); });
  /* the enlarged view: the photograph as it was shot, never stretched past it */
  var box = document.getElementById("ppbox"), bimg = box.querySelector("img"), bcnt = box.querySelector(".ppcount"), back = null, bi = 0;
  /* the enlarged view walks the photographs only; the film is not one */
  var pics = slides.filter(function (sl) { return sl.querySelector(".ppzoom img"); }), pn = pics.length;
  function show(i) { bi = (i + pn) % pn; var im = pics[bi].querySelector("img"); box.classList.remove("zoom"); bimg.style.transformOrigin = "";
    bimg.src = im.getAttribute("data-full"); bimg.alt = im.alt; bcnt.textContent = (bi + 1) + " / " + pn; }
  function open(i) { back = document.activeElement; show(i); box.hidden = false; document.documentElement.classList.add("ppopen"); box.querySelector(".ppx").focus(); }
  function close() { box.hidden = true; document.documentElement.classList.remove("ppopen"); go(slides.indexOf(pics[bi])); if (back && back.focus) back.focus(); }
  pics.forEach(function (sl, i) { sl.querySelector(".ppzoom").addEventListener("click", function () { open(i); }); });
  box.querySelector(".ppx").addEventListener("click", close);
  box.querySelector(".ppprev").addEventListener("click", function () { show(bi - 1); });
  box.querySelector(".ppnext").addEventListener("click", function () { show(bi + 1); });
  box.addEventListener("click", function (e) { if (e.target === box) close(); });
  /* on a fine pointer the photograph can be looked into at its own size */
  bimg.addEventListener("click", function (e) { if (!matchMedia("(pointer:fine)").matches) return; var r = bimg.getBoundingClientRect(), k = bimg.naturalWidth / Math.max(1, r.width);
    if (box.classList.contains("zoom")) { box.classList.remove("zoom"); return; } if (k < 1.15) return;
    bimg.style.setProperty("--zk", k.toFixed(3)); bimg.style.transformOrigin = ((e.clientX - r.left) / r.width * 100).toFixed(1) + "% " + ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%"; box.classList.add("zoom"); });
  bimg.addEventListener("mousemove", function (e) { if (!box.classList.contains("zoom")) return; var r = box.getBoundingClientRect(); bimg.style.transformOrigin = ((e.clientX - r.left) / r.width * 100).toFixed(1) + "% " + ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%"; });
  var sx = 0; box.addEventListener("pointerdown", function (e) { sx = e.clientX; }); box.addEventListener("pointerup", function (e) { if (e.pointerType === "mouse") return; var dx = e.clientX - sx; if (Math.abs(dx) > 40) show(bi + (dx < 0 ? 1 : -1)); });
  document.addEventListener("keydown", function (e) { if (box.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); close(); } else if (e.key === "ArrowRight") show(bi + 1); else if (e.key === "ArrowLeft") show(bi - 1);
    else if (e.key === "Tab") { var f = [].slice.call(box.querySelectorAll("button")), a = f.indexOf(document.activeElement); e.preventDefault(); f[(a + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); } });
})();</script>`;
    const pick = (x, he) => he ? x.he : x.en;
    const AT = (x, he) => `${A(x)}>${pick(x, he)}`;
    for (const he of [false, true]) for (const p of shown.concat(PREVIEW)) {
      const slug = (he ? "he/" : "") + "pieces/" + p.id;
      const alt = { en: "pieces/" + p.id + "/", he: "he/pieces/" + p.id + "/" };
      const others = shown.filter(q => q !== p);
      const F = p.film, n = p.shots.length + (F ? 1 : 0), W = p.widths || [800, 1200], big = W[W.length - 1];
      const filmSlide = F ? `<li class="ppslide ppfilm" aria-roledescription="slide" aria-label="1 / ${n}"><video class="ppvid" data-src="${F.src}.mp4" data-src-sm="${F.src}-720.mp4" poster="${F.poster}" muted loop playsinline preload="none" width="1080" height="1080" aria-label="${escA(F.alt.en)}" data-aria-he="${escA(F.alt.he)}"></video></li>` : "";
      const filmThumb = F ? `<button type="button" class="ppth ppthfilm on" data-i="0" aria-current="true" aria-label="${escA(F.alt.en)}" data-aria-he="${escA(F.alt.he)}"><img src="${F.poster}" alt="" loading="lazy" decoding="async" width="240" height="240"><i aria-hidden="true"></i></button>` : "";
      const o = F ? 1 : 0;
      const nm = plain(pick(p.name, he));
      /* the photograph in the stage: the piece whole, never cropped (contain),
         in the width the screen and its pixel density ask for; the largest
         width is the photograph as it was shot, and is what the enlarged view
         shows. Nothing is upscaled past it. */
      const stageImg = (sh, i) => `<img src="img/${sh.img}-${W[Math.min(1, W.length - 1)]}.jpg" srcset="${W.map(x => `img/${sh.img}-${x}.jpg ${x}w`).join(", ")}" sizes="(min-width:1240px) 700px, (min-width:900px) 56vw, 100vw" width="${big}" height="${big}" alt="${escA(sh.alt.en)}" data-alt-he="${escA(sh.alt.he)}" data-full="img/${sh.img}-${big}.jpg"${i ? ' loading="lazy" decoding="async"' : ' fetchpriority="high" decoding="async"'}>`;
      const thumb = (sh, i) => `<button type="button" class="ppth${i + o ? "" : " on"}" data-i="${i + o}" aria-current="${i + o ? "false" : "true"}" aria-label="${escA(sh.alt.en)}" data-aria-he="${escA(sh.alt.he)}"><img src="img/${sh.img}-${W[0]}.jpg" alt="" loading="lazy" decoding="async" width="${W[0]}" height="${W[0]}"></button>`;
      const careLinks = ["care", "warranty", "delivery", "authenticity"].map(sl => POLICIES.find(d => d.slug === sl)).filter(Boolean);
      const specs = p.specs.filter(r => !/^Price$/.test(r[0].en));
      const enq = `./?piece=${p.id}#concierge`;
      const inner = `<main class="doc ppage">
<nav class="crumbs k" aria-label="${he ? "מיקום" : "Breadcrumb"}" data-aria-he="מיקום"><a href="./#collection" ${AT(S("The collection", "הקולקציה"), he)}</a><i aria-hidden="true">/</i><span aria-current="page">${nm}</span></nav>
<div class="ppgrid">
<section class="ppgal" aria-roledescription="carousel" aria-label="${escA(nm)}" data-n="${n}">
<div class="ppstage">
<ul class="pptrack" tabindex="0" aria-label="${escA(nm)}">${filmSlide}${p.shots.map((sh, i) => `<li class="ppslide" aria-roledescription="slide" aria-label="${i + 1 + o} / ${n}"><button type="button" class="ppzoom" data-i="${i}" aria-label="Enlarge the photograph" data-aria-he="הגדלת התמונה">${stageImg(sh, i)}</button></li>`).join("")}</ul>
${n > 1 ? `<button type="button" class="ppnav ppprev" aria-label="Previous photograph" data-aria-he="התמונה הקודמת"></button><button type="button" class="ppnav ppnext" aria-label="Next photograph" data-aria-he="התמונה הבאה"></button>
<div class="ppcount k" aria-hidden="true"><span class="ppcur">1</span> / ${n}</div>
<div class="ppdots" aria-hidden="true">${(F ? [0] : []).concat(p.shots).map((sh, i) => `<i${i ? "" : ' class="on"'}></i>`).join("")}</div>` : ""}
</div>
${n > 1 ? `<div class="ppthumbs">${filmThumb}${p.shots.map(thumb).join("")}</div>` : ""}
</section>
<div class="pptext">
<div class="k gold" ${AT(p.kind || S("", ""), he)}</div>
<h1 ${AT(p.name, he)}</h1>
${p.sub ? `<p class="ppsub" ${AT(p.sub, he)}</p>` : ""}
<p class="lede" ${AT(p.line, he)}</p>
<dl class="ppkey">${(p.key || []).map(r => `<div><dt ${AT(r[0], he)}</dt><dd ${AT(r[1], he)}</dd></div>`).join("")}</dl>
<p class="pprice"><span ${AT(S("Price on request", "מחיר לפי בקשה"), he)}</span></p>
<div class="acta"><a class="btn solid ppenq" href="${enq}" data-piece-id="${p.id}" data-ref="${escA(p.ref)}" ${AT(S("Enquire about this piece", "פנייה לגבי התכשיט"), he)}</a><a class="lnk ppback" href="./#collection" ${AT(S("Back to the collection", "חזרה לקולקציה"), he)}</a></div>
<div class="ppacc">
${p.story ? `<details><summary ${AT(S("The story", "הסיפור"), he)}</summary><p class="p" ${AT(p.story, he)}</p></details>` : ""}
<details><summary ${AT(S("Specification", "מפרט"), he)}</summary><dl class="ppspecs">${specs.map(r => `<div><dt ${AT(r[0], he)}</dt><dd ${AT(r[1], he)}</dd></div>`).join("")}</dl></details>
<details><summary ${AT(S("Care and service", "טיפול ושירות"), he)}</summary><ul class="ppcare">${careLinks.map(d => `<li><a href="${d.slug}/" ${AT(d.title, he)}</a></li>`).join("")}</ul></details>
</div>
</div>
</div>
${others.length ? `<section class="ppmore"><h2 class="k" ${AT(S("Also in the collection", "עוד בקולקציה"), he)}</h2><ul>${others.map(q => `<li><a href="pieces/${q.id}/"><img src="img/${q.shots[0].img}-${(q.widths || [800])[0]}.jpg" alt="" loading="lazy" decoding="async"><span ${AT(q.name, he)}</span></a></li>`).join("")}</ul></section>` : ""}
<div class="ppbox" id="ppbox" role="dialog" aria-modal="true" aria-label="${escA(nm)}" hidden><button type="button" class="ppx" aria-label="Close" data-aria-he="סגירה"></button><button type="button" class="ppnav ppprev" aria-label="Previous photograph" data-aria-he="התמונה הקודמת"></button><figure><img alt=""></figure><button type="button" class="ppnav ppnext" aria-label="Next photograph" data-aria-he="התמונה הבאה"></button><div class="ppcount k" aria-live="polite"></div></div>
</main>`;
      /* the search title names the model, the metal and what it is; the
         description the piece in one sentence, its size, made to order */
      const title = p.seo ? pick(p.seo, he) : ((he ? (p.title && p.title.he) : (p.title && p.title.en)) || (plain(pick(p.name, he)) + " | SILAVU"));
      const size = (p.specs.find(r => /^(Length|Sizes?|Dimensions)$/.test(r[0].en)) || [])[1];
      const desc = (plain(pick(p.line, he)) + (size ? (he ? " " + plain(size.he) + "." : " " + plain(size.en) + ".") : "") + (he ? " מיוצר לפי הזמנה. " + plain(priceWords(p.price).he).replace(/[\u2066\u2069]/g, "") + "." : " Made to order. " + plain(priceWords(p.price).en) + ".")).replace(/\s+/g, " ");
      const image = base + "/img/" + p.shots[0].img + "-" + (p.widths || [1200]).slice(-1)[0] + ".jpg";
      const schema = { "@context": "https://schema.org", "@graph": [
        { "@type": "Product", "@id": base + "/pieces/" + p.id + "/#product", "url": base + "/" + alt.en, "name": p.plain || plain(p.name.en),
          "sku": p.ref.replace(/·/g, "-"), "description": plain(p.line.en) + (p.story ? " " + plain(p.story.en) : ""), "category": p.cat,
          "image": p.shots.map(sh => base + "/img/" + sh.img + "-" + (p.widths || [1200]).slice(-1)[0] + ".jpg"),
          "brand": { "@type": "Brand", "name": "SILAVU" },
          "material": plain(((p.specs.find(r => r[0].en === "Metal") || [])[1] || S("18K white gold", "")).en),
          "alternateName": p.plainHe || undefined,
          "additionalProperty": p.specs.filter(r => !/^Price$/.test(r[0].en)).map(r => ({ "@type": "PropertyValue", "name": r[0].en, "value": plain(r[1].en) })),
          "offers": offerOf(p, base + "/" + alt.en) },
        { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "SILAVU", "item": base + "/" + (he ? "he/" : "") },
          { "@type": "ListItem", "position": 2, "name": plain(pick(p.name, he)), "item": base + "/" + (he ? alt.he : alt.en) } ] } ] };
      page(slug, title, desc, inner, "", { he, alt, image, schema, script: galScript, light: true, imageAlt: pick(p.shots[0].alt, he), imageSize: big, product: true, noindex: !!p.preview });
    }
    /* The whole collection on one page: the Signature first, then the
       special pieces, each a photograph, its name and a way in. */
    for (const he of [false, true]) {
      const slug = (he ? "he/" : "") + "collection";
      const card = p => { const W = p.widths || [800, 1200]; return `<li><a href="pieces/${p.id}/"><img src="img/${p.shots[0].img}-${W[Math.min(1, W.length - 1)]}.jpg" srcset="${W.map(x => `img/${p.shots[0].img}-${x}.jpg ${x}w`).join(", ")}" sizes="(min-width:900px) 25vw, 50vw" alt="${escA(pick(p.shots[0].alt, he))}" loading="lazy" decoding="async"><span class="ccnm">${pick(p.name, he)}</span><span class="cckd k">${pick(p.kind, he)}</span></a></li>`; };
      const all = shown.concat(PREVIEW), sig = all.filter(p => p.group !== "special"), sp = all.filter(p => p.group === "special");
      const inner = `<main class="doc ccpage">
<nav class="crumbs k" aria-label="${he ? "מיקום" : "Breadcrumb"}"><a href="./#collection" ${AT(S("Home", "דף הבית"), he)}</a><i aria-hidden="true">/</i><span aria-current="page" ${AT(S("The collection", "הקולקציה"), he)}</span></nav>
<h1 ${AT(S("The collection", "הקולקציה"), he)}</h1>
<section><h2 class="k" ${AT(S("The Signature", "החתימה"), he)}</h2><ul class="ccgrid">${sig.map(card).join("")}</ul></section>
${sp.length ? `<section><h2 class="k" ${AT(S("Special pieces", "פריטים מיוחדים"), he)}</h2><ul class="ccgrid ccsm">${sp.map(card).join("")}</ul></section>` : ""}
</main>
<style>main.doc.ccpage{max-width:min(1240px,92vw)}.ccpage .crumbs a{color:inherit;text-decoration:none}.ccpage h1{margin:.2em 0 .8em}.ccpage section{margin:0 0 clamp(36px,5vw,64px)}.ccpage h2{margin:0 0 18px;color:#777}.ccgrid{list-style:none;padding:0;margin:0;display:grid;gap:clamp(14px,2vw,26px);grid-template-columns:repeat(2,minmax(0,1fr))}@media(min-width:900px){.ccgrid{grid-template-columns:repeat(4,minmax(0,1fr))}.ccgrid.ccsm{grid-template-columns:repeat(6,minmax(0,1fr))}}.ccgrid a{display:flex;flex-direction:column;gap:6px;text-decoration:none;color:inherit}.ccgrid img{width:100%;aspect-ratio:1/1;object-fit:cover;background:#f7f5f1;border-radius:10px}.ccnm{font-size:1rem;letter-spacing:.04em}.cckd{font-size:.62rem;color:#777}</style>`;
      page(slug, (he ? "הקולקציה" : "The collection") + " | SILAVU", he ? "כל התכשיטים של SILAVU." : "Every SILAVU piece.", inner, "", { he, alt: { en: "collection/", he: "he/collection/" }, light: true });
    }
    PIECE_URLS = shown.map(p => p.id);
    console.log("pieces:", PIECE_URLS.join(" "), "(en + he)");
  }
  console.log("documents:", POLICY_SLUGS.join(" "));
}
/* the extra languages travel as data, fetched only when someone picks one */
{
  const from = path.join(SRCDIR, "lang");
  if (fs.existsSync(from)) {
    const to = path.join(outDir, "lang");
    fs.mkdirSync(to, { recursive: true });
    /* the owner's translations (content: translations) are laid over the files */
    for (const f of fs.readdirSync(from)) if (f.endsWith(".json")) {
      const l = f.replace(/\.json$/, ""), extra = (TRANSLATIONS && TRANSLATIONS[l]) || {};
      if (!Object.keys(extra).length) { fs.copyFileSync(path.join(from, f), path.join(to, f)); continue; }
      const dict = JSON.parse(fs.readFileSync(path.join(from, f), "utf8"));
      for (const [k, v] of Object.entries(extra)) if (typeof v === "string" && v.trim()) dict[k] = safeInline(v);
      fs.writeFileSync(path.join(to, f), JSON.stringify(dict, null, 1) + "\n");
    }
    console.log("languages:", fs.readdirSync(to).join(" "));
  }
}
fs.writeFileSync(path.join(outDir, "robots.txt"),
  "User-agent: *\nAllow: /\nDisallow: " + new URL(base + "/").pathname + "admin/\n\nSitemap: " + base + "/sitemap.xml\n");
/* English and Hebrew each have an address and name each other. French,
   Russian and Arabic are switched inside the page and have none, so they are
   not claimed here. */
fs.writeFileSync(path.join(outDir, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?>\n'
  + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
  + ["/", "/he/"].map(u => "  <url>\n    <loc>" + base + u + "</loc>\n"
      + "    <xhtml:link rel=\"alternate\" hreflang=\"en\" href=\"" + base + "/\"/>\n"
      + "    <xhtml:link rel=\"alternate\" hreflang=\"he\" href=\"" + base + "/he/\"/>\n"
      + "    <xhtml:link rel=\"alternate\" hreflang=\"x-default\" href=\"" + base + "/\"/>\n"
      + "    <lastmod>" + new Date().toISOString().slice(0, 10) + "</lastmod>\n"
      + "    <changefreq>weekly</changefreq>\n    <priority>" + (u === "/" ? "1.0" : "0.9") + "</priority>\n  </url>\n").join("")
  + ["/collection/", "/he/collection/"].map(u => "  <url>\n    <loc>" + base + u + "</loc>\n"
      + "    <xhtml:link rel=\"alternate\" hreflang=\"en\" href=\"" + base + "/collection/\"/>\n"
      + "    <xhtml:link rel=\"alternate\" hreflang=\"he\" href=\"" + base + "/he/collection/\"/>\n"
      + "    <lastmod>" + new Date().toISOString().slice(0, 10) + "</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n").join("")
  + PIECE_URLS.flatMap(id => ["/pieces/" + id + "/", "/he/pieces/" + id + "/"].map(u => "  <url>\n    <loc>" + base + u + "</loc>\n"
      + "    <xhtml:link rel=\"alternate\" hreflang=\"en\" href=\"" + base + "/pieces/" + id + "/\"/>\n"
      + "    <xhtml:link rel=\"alternate\" hreflang=\"he\" href=\"" + base + "/he/pieces/" + id + "/\"/>\n"
      + "    <xhtml:link rel=\"alternate\" hreflang=\"x-default\" href=\"" + base + "/pieces/" + id + "/\"/>\n"
      + "    <lastmod>" + new Date().toISOString().slice(0, 10) + "</lastmod>\n"
      + "    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n")).join("")
  + POLICY_SLUGS.map(sl => "  <url>\n    <loc>" + base + "/" + sl + "/</loc>\n"
      + "    <lastmod>" + new Date().toISOString().slice(0, 10) + "</lastmod>\n"
      + "    <changefreq>yearly</changefreq>\n    <priority>0.3</priority>\n  </url>\n").join("")
  + "</urlset>\n");
/* A custom domain is one file away. Drop the bought domain into
   lumera/site/CNAME and GitHub Pages serves the site from it; everything
   above then needs the origin passed to match, which the workflow does. */
/* A page that does not exist answers in the house's own voice, in both
   languages, and leads back home. GitHub Pages serves 404.html for any
   missing address, from any depth, so everything in it is absolute. */
{ const root = (new URL(base + "/")).pathname, jost = fs.readdirSync(path.join(path.dirname(path.resolve(src)), "public/fonts")).find(f => /^jost-normal-latin-[0-9a-f]+\.woff2$/.test(f));
  fs.writeFileSync(path.join(outDir, "404.html"), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Not found · SILAVU</title><meta name="robots" content="noindex"><link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<style>@font-face{font-family:Jost;font-weight:300 600;font-display:swap;src:url(${root}fonts/${jost}) format("woff2")}
html,body{margin:0;height:100%;background:#000;color:#f6f3ed}body{display:grid;place-items:center;padding:24px;box-sizing:border-box;font-family:Jost,system-ui,sans-serif;text-align:center}
main{display:grid;gap:18px;justify-items:center;max-width:520px}.k{font-size:.78rem;letter-spacing:.16em;color:#b3b0a8}
h1{margin:0;font-weight:400;text-transform:uppercase;letter-spacing:.035em;font-size:clamp(2rem,6vw,3.2rem);line-height:1.08}
p{margin:0;color:#dcd9d2;line-height:1.6}p[dir=rtl]{font-family:Assistant,Jost,system-ui,sans-serif}
a{margin-top:10px;display:inline-block;padding:14px 26px;border-radius:12px;background:#f6f3ed;color:#111;text-decoration:none;font-size:.82rem;letter-spacing:.1em;text-transform:uppercase}
a:focus-visible{outline:2px solid #e6d6b0;outline-offset:3px}</style></head>
<body><main><span class="k">SILAVU · 404</span><h1>This page is not here</h1>
<p>The address may have changed, or the piece has moved.</p><p dir="rtl" lang="he">העמוד הזה לא נמצא. אולי הכתובת השתנתה.</p>
<a href="${root}">Back to SILAVU</a></main></body></html>
`); }
const cnameSrc = path.join(path.dirname(src), "CNAME");
if (fs.existsSync(cnameSrc)) fs.copyFileSync(cnameSrc, path.join(outDir, "CNAME"));
console.log("static index written:", path.join(outDir, "index.html"), ((head.length + html.length) / 1024).toFixed(0) + " KB");

/* moved pages: a page at the old address that forwards (never over a real page) */
for (const r of REDIRECTS) {
  const dir = path.join(outDir, r.from);
  if (fs.existsSync(path.join(dir, "index.html"))) { console.warn("redirect skipped, a page exists at", r.from); continue; }
  const to = base + "/" + r.to;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved · SILAVU</title><meta name="robots" content="noindex"><link rel="canonical" href="${to}"><meta http-equiv="refresh" content="0; url=${to}"></head><body><p>This page has moved: <a href="${to}">${to}</a></p></body></html>\n`);
}
if (REDIRECTS.length) console.log("redirects:", REDIRECTS.length);

/* the public copy of what this build rendered: every field in it is already
   on the site. The next build falls back to it if the backend is unreachable. */
{
  fs.mkdirSync(path.join(outDir, "_content"), { recursive: true });
  fs.writeFileSync(path.join(outDir, "_content", "release.json"), JSON.stringify(publicRelease()));
  console.log("content:", CONTENT_INFO.source, CONTENT_INFO.release ? "release " + CONTENT_INFO.release : "");
}
/* the house address, wherever a page names it, is the one in the settings */
{
  const email = SETTINGS && SETTINGS.contact && SETTINGS.contact.email;
  if (email && email !== HOUSE_EMAIL && /^[^\s@"<>]+@[^\s@"<>]+\.[^\s@"<>]{2,}$/.test(email)) {
    const walk = d => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name);
      if (f.isDirectory()) walk(p); else if (f.name.endsWith(".html")) { const t = fs.readFileSync(p, "utf8"); if (t.includes(HOUSE_EMAIL)) fs.writeFileSync(p, t.split(HOUSE_EMAIL).join(email)); } } };
    walk(outDir);
  }
}
