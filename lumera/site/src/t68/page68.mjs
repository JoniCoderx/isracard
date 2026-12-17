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
  /* the footer: the city line first, then the address with a copy button beside it (phone and desktop) */
  { const CP = '<button type="button" class="f68copy" data-copy="concierge@silavu.com" aria-label="Copy the email address" data-aria-he="העתקת כתובת המייל"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M15.5 8.5V6.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" fill="none" stroke="currentColor" stroke-width="1.3"/></svg><svg class="ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="tip" data-en="Copied" data-he="הועתק">Copied</span></button>';
    const m1 = '<a class="f55mail" href="mailto:concierge@silavu.com">concierge@silavu.com</a>\n    <p class="f55city" data-en="Dubai · Tel Aviv · By appointment" data-he="דובאי · תל אביב · בתיאום מראש">Dubai · Tel Aviv · By appointment</p>';
    const m2 = '<p class="f55city" data-en="Dubai · Tel Aviv · By appointment" data-he="דובאי · תל אביב · בתיאום מראש">Dubai · Tel Aviv · By appointment</p>\n    <div class="f68mail"><a class="f55mail" href="mailto:concierge@silavu.com">concierge@silavu.com</a>' + CP + '</div>';
    const d1 = '<p class="k24" data-en="Contact" data-he="יצירת קשר">Contact</p><a href="mailto:concierge@silavu.com">concierge@silavu.com</a>';
    const d2 = '<p class="k24" data-en="Contact" data-he="יצירת קשר">Contact</p><div class="f68mail f68d"><a href="mailto:concierge@silavu.com">concierge@silavu.com</a>' + CP + '</div>';
    for (const [x, y] of [[m1, m2], [d1, d2]]) { if (h.split(x).length !== 2) { console.warn("test68: footer contact"); return; } h = h.replace(x, y); }
    h = h.replace("</body>", '<script>(function(){function cp(t){if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(t);return new Promise(function(r,j){var a=document.createElement("textarea");a.value=t;a.setAttribute("readonly","");a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();try{document.execCommand("copy")?r():j()}catch(e){j(e)}a.remove();});}[].forEach.call(document.querySelectorAll(".f68copy"),function(b){b.addEventListener("click",function(e){e.preventDefault();cp(b.getAttribute("data-copy")).then(function(){b.classList.add("done");clearTimeout(b._t);b._t=setTimeout(function(){b.classList.remove("done")},1800);},function(){location.href="mailto:"+b.getAttribute("data-copy");});});});})();</script></body>'); }
  /* the menu: the new guide, as its own row */
  { const x = '["#concierge", "Enquire", "פנייה"]];';
    if (h.split(x).length !== 2) { console.warn("test68: menu list"); return; }
    h = h.replace(x, '["#concierge", "Enquire", "פנייה"], ["guide02/", "The guide", "המדריך"]];');
    /* "Up close" pointed at #details, a section the page no longer has (a tap did nothing): it is now the campaign */
    const y = '["#details", "Up close", "מקרוב"]'; if (h.split(y).length !== 2) { console.warn("test68: up close"); return; }
    h = h.replace(y, '["#noir42", "The campaign", "הקמפיין"]'); }
  /* the gallery (owner, 16 Dec 2026: "the carousel pauses when you scroll, even on a computer; make it super smooth"):
     - a mouse wheel over the row stopped it for 1.8s even when it only scrolled the page down: now only a sideways
       wheel (a trackpad swipe along the row) rests it;
     - a finger that landed on the row while scrolling the page held it until a second after it lifted: now only a
       sideways finger holds it; an up-or-down one lets it glide on;
     - each frame measured a card and restyled it, card after card (sixteen forced layouts a frame): now every card is
       measured first, then all are restyled, and a value that has not changed is not written again;
     - the older per-scroll pass over the same cards stands down while the glide is running (it did the same work twice). */
  { const R = [
      ['track.addEventListener("wheel", function () { rest = performance.now() + 1800; }, { passive: true });',
       'track.addEventListener("wheel", function (e) { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) rest = performance.now() + 1800; }, { passive: true });'],
      ['track.addEventListener("touchstart", pause, { passive: true }); track.addEventListener("touchend", release, { passive: true });',
       'var tx = 0, ty = 0, tk = 0; track.addEventListener("touchstart", function (e) { var t = e.touches[0]; tx = t.clientX; ty = t.clientY; tk = 0; }, { passive: true });' +
       ' track.addEventListener("touchmove", function (e) { if (tk) return; var t = e.touches[0], dx = Math.abs(t.clientX - tx), dy = Math.abs(t.clientY - ty); if (dx + dy < 8) return; tk = dx > dy ? 1 : 2; if (tk === 1) pause(); }, { passive: true });' +
       ' track.addEventListener("touchend", function () { if (tk === 1) release(); tk = 0; }, { passive: true }); track.addEventListener("touchcancel", function () { if (tk === 1) release(); tk = 0; }, { passive: true });'],
      ['  function breathe() { var mid = innerWidth / 2, half = innerWidth / 2;\n    all.forEach(function (c) { var r = c.getBoundingClientRect(); if (r.right < -200 || r.left > innerWidth + 200) return; var d = (r.left + r.width / 2 - mid) / half; d = Math.max(-1.4, Math.min(1.4, d)); var a = Math.abs(d);\n      c.style.setProperty("--s", (1 - Math.min(.05, a * .05)).toFixed(4)); c.style.setProperty("--d", d.toFixed(3)); c.style.setProperty("--a", (a * .3).toFixed(3)); }); }',
       '  function breathe() { var mid = innerWidth / 2, half = innerWidth / 2, W = innerWidth;\n    var rs = all.map(function (c) { return c.getBoundingClientRect(); });\n    all.forEach(function (c, i) { var r = rs[i]; if (r.right < -200 || r.left > W + 200) return; var d = (r.left + r.width / 2 - mid) / half; d = Math.max(-1.4, Math.min(1.4, d)); var a = Math.abs(d);\n      var ds = d.toFixed(2); if (c.__d === ds) return; c.__d = ds; c.style.setProperty("--s", (1 - Math.min(.05, a * .05)).toFixed(4)); c.style.setProperty("--d", ds); c.style.setProperty("--a", (a * .3).toFixed(3)); }); }'],
      ['function step(t) { if (!on) { last = 0; return; } requestAnimationFrame(step);',
       'function step(t) { window.__n68glide = on; if (!on) { last = 0; return; } requestAnimationFrame(step);'],
      ['  function kick() { if (near && !raf) raf = requestAnimationFrame(frame); }',
       '  function kick() { if (window.__n68glide) return; if (near && !raf) raf = requestAnimationFrame(frame); }'],
    ];
    for (const [x, y] of R) { if (h.split(x).length !== 2) { console.warn("test68: gallery " + x.slice(0, 60)); return; } h = h.replace(x, y); } }
  /* the campaign gallery (owner, 16 Dec 2026: "the Monaco frame screams AI, take it down until we find another"):
     the Monaco frame is gone from the row and from the whole-screen view */
  { const n0 = h.length;
    h = h.replace(/<button class="n42c"[^>]*data-film="noir47\/02-monaco[^"]*"[\s\S]*?<\/button>/, "").replace(/<figure data-film="noir47\/02-monaco[^"]*"[\s\S]*?<\/figure>/, "");
    if (h.length === n0 || /noir42\/02-monaco|noir47\/02-monaco/.test(h)) { console.warn("test68: monaco"); return; } }
  /* the enquiry's button runs the builder button's light (the same Halo: its thread of light round the edge, quicker
     under the hand, the warm light following the pointer, only while on screen) */
  h = h.replace("</body>", '<script>(function(){var b=document.getElementById("csend");if(!b||matchMedia("(prefers-reduced-motion: reduce)").matches)return;var a=200,v=60,want=60,x=50,tx=50,last=0,raf=0,seen=false;function f(t){raf=0;if(!seen){last=0;return}var dt=last?Math.min(.05,(t-last)/1000):0;last=t;v+=(want-v)*(1-Math.exp(-dt/.35));a=(a+v*dt)%360;x+=(tx-x)*(1-Math.exp(-dt/.12));b.style.setProperty("--h57a",a.toFixed(1)+"deg");b.style.setProperty("--x",x.toFixed(1)+"%");raf=requestAnimationFrame(f)}new IntersectionObserver(function(es){seen=es[0].isIntersecting;if(seen&&!raf)raf=requestAnimationFrame(f)}).observe(b);var on=function(){want=230},off=function(){want=60;tx=50};b.addEventListener("pointerenter",on);b.addEventListener("pointerleave",function(){off();b.classList.remove("h57on")});b.addEventListener("pointermove",function(e){var r=b.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*100});b.addEventListener("pointerdown",function(e){if(e.pointerType!=="mouse"){on();b.classList.remove("h57on");void b.offsetWidth;b.classList.add("h57on");setTimeout(function(){off();b.classList.remove("h57on")},1100)}})})();</script></body>');
  /* the box's words stay bright to the end of the opening (its own copy of the box script, public/t68/s6.js) */
  if (h.split('src="t55/s6.js"').length !== 2) { console.warn("test68: s6"); return; }
  h = h.replace('src="t55/s6.js"', 'src="t68/s6.js"');
  /* the collection's sky (owner, 17 Dec 2026: "sometimes the background stops; it feels heavy; make it smooth for
     everyone"):
     - after the tab or the app was left and come back to, the sky stayed frozen (it marked itself hidden and nothing
       woke it): now it wakes on return when it is on screen;
     - each of its ~900 stars built a new colour string every frame: the stars are now grouped by colour, the colour is
       set once per group, and the smallest are drawn as squares (no path); the same picture for less work. */
  { const R = [
      ['      S.push({ x: Math.random() * W, y: Math.random() * H, z: z, r: .4 + z * .9, a: .1 + z * .26 + Math.random() * .06, tw: .4 + Math.random() * 1.4, ph: Math.random() * 6.28, tint: TINT[(Math.random() * TINT.length) | 0], lit: 0 }); }',
       '      var tn = TINT[(Math.random() * TINT.length) | 0]; S.push({ x: Math.random() * W, y: Math.random() * H, z: z, r: .4 + z * .9, a: .1 + z * .26 + Math.random() * .06, tw: .4 + Math.random() * 1.4, ph: Math.random() * 6.28, tint: tn, fs: "rgb(" + tn + ")", lit: 0 }); }\n    S.sort(function (p, q) { return p.fs < q.fs ? -1 : p.fs > q.fs ? 1 : 0; });'],
      ['    var R = 88, best = null, bd = 1e9;', '    var R = 88, best = null, bd = 1e9, lfs = "";'],
      ['      g.globalAlpha = a; g.fillStyle = "rgb(" + s.tint + ")";\n      if (r < 1.05) g.fillRect',
       '      g.globalAlpha = a; if (s.fs !== lfs) { g.fillStyle = s.fs; lfs = s.fs; }\n      if (r < 1.3) g.fillRect'],
      ['  document.addEventListener("visibilitychange", function () { if (document.hidden) vis = false; });',
       '  document.addEventListener("visibilitychange", function () { if (document.hidden) { vis = false; return; } var r = sec.getBoundingClientRect(); vis = r.bottom > -100 && r.top < innerHeight + 100; last = 0; kick(); });'],
    ];
    for (const [x, y] of R) { if (h.split(x).length !== 2) { console.warn("test68: sky " + x.slice(0, 50)); return; } h = h.replace(x, y); } }
  /* the panther's ring (owner, 17 Dec 2026: "on hover over the ring, an arrow opens with a floating animation, only with
     the ring's information"; its name, "something nice for a wedding": VOW). The panther script tells this page where
     it drew the frame; a hotspot sits on the stone. On a computer the pointer over the stone draws a fine gold line out
     to a small glass card; on a phone a quiet pulsing point on the stone opens it with a tap. It appears only once the
     panther has settled and the words are in. */
  { const x1 = 'if (capped) y = ch - h; return { x: x, y: y, w: w, h: h, capped: capped, hb: hb };';
    if (h.split(x1).length !== 2) { console.warn("test68: pan place"); return; }
    h = h.replace(x1, 'if (capped) y = ch - h; var G68 = { x: x, y: y, w: w, h: h, capped: capped, hb: hb }; if (window.__v68) window.__v68(G68, cw, cv); return G68;');
    h = h.split('aria-label="ICON, and a panther" data-aria-he="ICON, ופנתר"').join('aria-label="VOW, and a panther" data-aria-he="VOW, ופנתר"');
    h = h.split('aria-label="A black panther walks past the ICON ring." data-aria-he="פנתר שחור חולף ליד טבעת ICON."').join('aria-label="A black panther lies behind VOW, an oval diamond solitaire in yellow gold." data-aria-he="פנתר שחור שוכב מאחורי VOW, סוליטר יהלום אובלי בזהב צהוב."');
    const ov = '<div class="v68" aria-hidden="false"><button type="button" class="v68hot" aria-expanded="false" aria-controls="v68card" aria-label="VOW, the ring" data-aria-he="VOW, הטבעת"><i class="v68dot"></i></button>' +
      '<svg class="v68line" aria-hidden="true"><path pathLength="1"/></svg>' +
      '<div class="v68card" id="v68card" role="dialog" aria-label="VOW">' +
      '<p class="v68k" data-en="Bridal · Made to order" data-he="כלות · לפי הזמנה">Bridal · Made to order</p>' +
      '<h3 class="v68n">VOW</h3>' +
      '<p class="v68d" data-en="An oval diamond solitaire, set in yellow gold." data-he="סוליטר יהלום אובלי, משובץ בזהב צהוב.">An oval diamond solitaire, set in yellow gold.</p>' +
      '<p class="v68s" data-en="Every stone, metal and size, made to your choice." data-he="כל אבן, מתכת ומידה, לפי בחירתכם.">Every stone, metal and size, made to your choice.</p>' +
      '<p class="v68p" data-en="Price on request" data-he="מחיר לפי פנייה">Price on request</p>' +
      '<a class="v68go" href="#concierge"><span data-en="Book a private viewing" data-he="קביעת פגישה פרטית">Book a private viewing</span><i aria-hidden="true"></i></a></div></div>';
    const x2 = '<div class="q54pin"><canvas role="img"';
    if (h.split(x2).length !== 2) { console.warn("test68: q54pin"); return; }
    h = h.replace(x2, '<div class="q54pin">' + ov + '<canvas role="img"');
    h = h.replace("</body>", '<script>' + fs.readFileSync(new URL("./v68.js", import.meta.url), "utf8") + '</script></body>'); }
  /* the enquiry's title (owner, 17 Dec 2026: "Request a private viewing" as the title "is not professional"): the title
     stays ENQUIRE whatever brought the reader here; the purpose is named in the small line above it. Rewriting the
     title also broke its drawn letters (fine lines through them). */
  { const x = 'viewing: { k: ["Private concierge", "קונסיירז׳ פרטי"], h: ["Request a private viewing", "בקשה לפגישה פרטית"] },\n    design: { k: ["Your design", "העיצוב שלכם"], h: ["Enquire about your bracelet", "פנייה על הצמיד שלכם"] },';
    if (h.split(x).length !== 2) { console.warn("test68: enquiry modes"); return; }
    h = h.replace(x, 'viewing: { k: ["Private viewing", "פגישה פרטית"], h: ["Enquire", "פנייה"] },\n    design: { k: ["Your design", "העיצוב שלכם"], h: ["Enquire", "פנייה"] },'); }
  /* the stage's two pills on a computer: Save design stands just left of Explore in 3D, whatever the words' length
     (it had a fixed place and ran into it once the pills grew) */
  h = h.replace("</body>", '<script>(function(){function f(){if(innerWidth<761)return;var s=document.querySelector("#build .b32stage"),a=s&&s.querySelector(".b33save"),z=s&&s.querySelector(".b32fs");if(!a||!z||document.querySelector("#build.play33"))return;var sr=s.getBoundingClientRect(),zr=z.getBoundingClientRect();if(zr.left+zr.width/2>sr.left+sr.width/2){a.style.setProperty("right",(sr.right-zr.left+10)+"px","important");a.style.setProperty("left","auto","important")}else{a.style.setProperty("left",(zr.right-sr.left+10)+"px","important");a.style.setProperty("right","auto","important")}}addEventListener("load",f);addEventListener("resize",f);new MutationObserver(f).observe(document.documentElement,{attributes:true,attributeFilter:["lang","dir","data-lang"]});setTimeout(f,1500);setTimeout(f,4000)})();</script></body>');
  /* the house's Pinterest (17 Dec 2026): a real link now, in both footers */
  h = h.split('<a class="soon" data-soc="pinterest" href="#" aria-label="Pinterest, coming soon" title="Pinterest">').join('<a data-soc="pinterest" href="https://www.pinterest.com/silavu/" target="_blank" rel="noopener" aria-label="SILAVU on Pinterest" title="Pinterest">');
  h = h.replace(/data-film-m="noir47\/([0-9a-z-]+)-640\.mp4"/g, 'data-film-m="noir47/$1-856.mp4"').replace(/v\/(moment|icon|soul)-film-720\.mp4/g, "v/$1-film.mp4");
  if (/-640\.mp4|-film-720\.mp4/.test(h)) console.warn("test68: a small phone film is still referenced");
  const dir = path.join(outDir, "test68"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test68");
}
