import fs from "node:fs";
import path from "node:path";
/* /test68/ (16 Dec 2026): /test67/ made for the phone, where most visitors are.
   - The opening film on a phone is its own upright cut, 1080×2338 (the same size as LUMIÈRE's phone film), taken from the
     true-4K master shot by shot: each shot is framed on what matters (her, her face, the knot, a slow pan from her face to
     the raised wrist, the bracelet, the dunes). Before, a 1280×720 film was cropped and stretched about 3.5× on a phone.
     On a 3G line the lighter 720p film is kept. The still shown before it is the upright first frame.
   - The campaign films and the piece films on a phone use the larger files the desktop already uses (856 and 1080).
   /test67/ untouched. */
export function preview68(outDir) {
  const base = path.join(outDir, "test67/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const R = [
    ['window.__route="test67/"', 'window.__route="test68/"'],
    ['data-src-m="v/hero-desire4k-720.mp4"', 'data-src-m="v68/desert-v.mp4" data-src-m-lite="v/hero-desire4k-720.mp4"'],
    ['v.src=d?s:(v.getAttribute("data-src-m")||s);', 'v.src=d?s:(/3g$/.test(c.effectiveType||"")?v.getAttribute("data-src-m-lite"):v.getAttribute("data-src-m"))||s;'],
    ['<link rel="preload" as="image" fetchpriority="high" media="(max-width: 899px)" href="img/hero-desire4k-1600.jpg" imagesrcset="img/hero-desire4k-1600.jpg 1600w, img/hero-desire4k-1920.jpg 1920w" imagesizes="100vw">', '<link rel="preload" as="image" fetchpriority="high" media="(max-width: 899px)" href="v68/desert-v-poster.jpg">'],
    ['<source media="(max-width:899px)" srcset="img/hero-desire4k-1600.jpg 1600w, img/hero-desire4k-1920.jpg 1920w" sizes="100vw">', '<source media="(max-width:899px)" srcset="v68/desert-v-poster.jpg">'],
  ];
  for (const [x, y] of R) { if (h.indexOf(x) < 0) { console.warn("test68: not found " + x.slice(0, 80)); return; } h = h.split(x).join(y); }
  /* the phone builder: its own copy of the builder script (public/d68, the piece takes every touch on it) and the larger stage */
  for (const [x, y] of [['src="d60/design21.js"', 'src="d68/design21.js"'], ['"d60/engine.js", "d60/ui.js", "d60/design21.js"', '"d68/engine.js", "d68/ui.js", "d68/design21.js"']]) {
    if (h.indexOf(x) < 0) { console.warn("test68: not found " + x); return; } h = h.split(x).join(y); }
  if (h.split("</head>").length !== 2) { console.warn("test68: head"); return; }
  h = h.replace("</head>", "<style>" + fs.readFileSync(new URL("./v68.css", import.meta.url), "utf8") + "</style></head>");
  /* the enquiry's line in two sentences, each on its own line (a line break the language switch keeps) */
  { const x = `data-en="Tell us what you envision. We'll take care of the rest." data-he="ספרו לנו מה אתם מדמיינים. את השאר נעשה אנחנו.">Tell us what you envision. We'll take care of the rest.<`;
    if (h.indexOf(x) < 0) { console.warn("test68: concierge line"); return; }
    h = h.split(x).join(`data-en="Tell us what you envision.&#10;We'll take care of the rest." data-he="ספרו לנו מה אתם מדמיינים.&#10;את השאר נעשה אנחנו.">Tell us what you envision.\nWe'll take care of the rest.<`); }
  /* the social icons' one light, when the footer first comes into view */
  if (h.split("</body>").length !== 2) { console.warn("test68: body"); return; }
  h = h.replace("</body>", '<script>(function(){if(!("IntersectionObserver" in window))return;var l=[].slice.call(document.querySelectorAll("#end .f13soc"));var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("s68in");io.unobserve(e.target);}});},{threshold:.6});l.forEach(function(u){io.observe(u);});})();</script></body>');
  h = h.replace(/data-film-m="noir47\/([0-9a-z-]+)-640\.mp4"/g, 'data-film-m="noir47/$1-856.mp4"').replace(/v\/(moment|icon|soul)-film-720\.mp4/g, "v/$1-film.mp4");
  if (/-640\.mp4|-film-720\.mp4/.test(h)) console.warn("test68: a small phone film is still referenced");
  const dir = path.join(outDir, "test68"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test68");
}
