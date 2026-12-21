/* Two refinements of the Collections menu (the house, 21 Dec 2026), test73 only:
   1. the desktop panel is smoked glass, not black: rgba(8,8,8,.72) over a 28px blur, so the film behind stays faintly
      there; a champagne hairline along the bottom, the bottom corners rounded, 320ms to open and close. The header
      above it takes the same glass so the two read as one sheet. Where a browser cannot blur, it is near-opaque.
      The words and the photograph sit on the glass, not under it, and stay sharp.
   2. The Jewelry Guide is an invitation, not one more link: an open book drawn in one thin line, its name, what it
      holds, and an arrow; a little warmth and a moving arrow on hover. Same place in the Discover column, same address.
   The layout, the links, the spacing and the header clearance are the menu's own (nav69, untouched). */
const BOOK = '<svg class="g73fi" viewBox="0 0 32 26" aria-hidden="true" focusable="false"><path d="M16 5.6C13.2 3.7 9.6 2.9 4.5 3.1v17.1c5-.2 8.6.7 11.5 2.6 2.9-1.9 6.5-2.8 11.5-2.6V3.1c-5.1-.2-8.7.6-11.5 2.5z"/><path d="M16 5.6v17.2"/><path d="M8.2 8.3c1.9.1 3.4.5 4.7 1.1M8.2 12.1c1.9.1 3.4.5 4.7 1.1M23.8 8.3c-1.9.1-3.4.5-4.7 1.1M23.8 12.1c-1.9.1-3.4.5-4.7 1.1"/></svg>';
const ARROW = '<svg class="g73fa" viewBox="0 0 22 8" aria-hidden="true" focusable="false"><path d="M0 4h21M17.5.8L21 4l-3.5 3.2"/></svg>';
const T = { t: ["The Jewelry Guide", "מדריך התכשיטים"], s: ["Diamonds, gemstones &amp; craftsmanship", "יהלומים, אבני חן ואומנות"] };
const inner = (he) => `${BOOK}<span class="g73ft"><span class="g73fn" data-en="${T.t[0]}" data-he="${T.t[1]}">${T.t[he ? 1 : 0]}</span><span class="g73fs" data-en="${T.s[0]}" data-he="${T.s[1]}">${T.s[he ? 1 : 0]}</span></span>${ARROW}`;

export function feat73(x, he) {
  let n = 0;
  /* desktop panel: the Discover column's guide link */
  x = x.replace(/<li><a href="([^"]*guide73\/(?:he\/)?)"( data-img="[^"]*")><span class="n69n" data-en="The jewel(?:le)?ry guide"[^>]*>[^<]*<\/span><\/a><\/li>/g,
    (m, href, img) => { n++; return `<li class="g73fl"><a class="g73f" href="${href}"${img}>${inner(he)}</a></li>`; });
  return x;
}

/* the phone menu builds its rows in script: its "The guide" row is given the same invitation once it exists */
export const featJs = () => `<script id="g73fjs">(function(){var n=0;(function up(){var a=document.querySelector('#menu a[href*="guide73/"][data-en="The guide"]');
if(!a){if(++n<60)setTimeout(up,200);return}var he=document.documentElement.lang==="he";a.removeAttribute("data-en");a.removeAttribute("data-he");a.classList.add("g73f","g73fm");
a.innerHTML=${JSON.stringify(inner(false))}.replace(/data-en="([^"]*)" data-he="([^"]*)">[^<]*/g,function(m,e,h){return 'data-en="'+e+'" data-he="'+h+'">'+(he?h:e)})})()})();</script>`;

export const CSS_FEAT = `
/* smoked glass */
@media (min-width:900px){
html body div#n69.n69{background:rgba(8,8,8,.72);-webkit-backdrop-filter:blur(28px) saturate(1.12);backdrop-filter:blur(28px) saturate(1.12);border-top:0;border-bottom:1px solid rgba(233,211,166,.24);
border-radius:0 0 18px 18px;box-shadow:0 18px 40px rgba(0,0,0,.28);transform:translateY(-10px);
transition:opacity .3s ease,transform .3s cubic-bezier(.2,.8,.2,1),visibility 0s linear .3s}
html.n69open body div#n69.n69{transform:none;transition:opacity .34s ease-out,transform .34s cubic-bezier(.2,.8,.2,1),visibility 0s}
html.n69open body header#header.sh,html.n69open body header.sh,html.n69open body header#header{background:rgba(8,8,8,.72)!important;-webkit-backdrop-filter:blur(28px) saturate(1.12)!important;backdrop-filter:blur(28px) saturate(1.12)!important;border-bottom-color:rgba(233,211,166,.1)!important}
html body .n69veil{background:rgba(0,0,0,.34);transition:opacity .3s ease}
html body .n69 .n69s{color:rgba(244,239,230,.74)}
html body .n69 .n69k{color:#d9c59c}
html body .n69 .n69g a{color:rgba(244,239,230,.88)}
html body .n69 .n69pic{border-radius:6px;box-shadow:0 0 0 1px rgba(233,211,166,.12)}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){html body div#n69.n69,html.n69open body header#header.sh,html.n69open body header.sh,html.n69open body header#header{background:rgba(8,8,8,.96)!important}}
}
@media (prefers-reduced-motion:reduce){html body div#n69.n69,html body .n69veil{transition:none!important;transform:none!important}}
/* Hebrew and Arabic: the line under a collection's name stays on one line, the same size on the three cards */
html[data-ns] body section#collection.c14col .c14card .c14t>span{white-space:nowrap;font-size:clamp(13px,1.05vw,15.5px);letter-spacing:0}
@media (max-width:767px){html[data-ns] body section#collection.c14col .c14card .c14t>span{font-size:15px}}
/* the guide's invitation */
html body .n69g li.g73fl{margin:12px 0 6px}
html body a.g73f{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;column-gap:11px;padding:13px 13px;max-width:330px;
border:1px solid rgba(233,211,166,.26);border-radius:12px;text-decoration:none;color:#f4efe6;background:radial-gradient(120% 140% at 0% 0%,rgba(233,211,166,.045),rgba(233,211,166,0) 60%);
outline:0;-webkit-tap-highlight-color:transparent;transition:border-color .3s ease,background-color .3s ease,box-shadow .3s ease}
html[dir="rtl"] body a.g73f{background:radial-gradient(120% 140% at 100% 0%,rgba(233,211,166,.045),rgba(233,211,166,0) 60%)}
html body a.g73f .g73fi{width:27px;height:22px;fill:none;stroke:#dcc594;stroke-width:1;stroke-linecap:round;stroke-linejoin:round;transition:stroke .3s ease}
html body a.g73f .g73ft{display:block;min-width:0}
html body a.g73f .g73fn{display:block;font:400 .68rem/1.25 Jost,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#ecdcb8;white-space:nowrap}
html body a.g73f .g73fs{display:block;margin-top:5px;font:300 .875rem/1.35 Jost,system-ui,sans-serif;letter-spacing:.02em;color:rgba(244,239,230,.66);text-transform:none}
html[data-ns] body a.g73f .g73fn{font-size:.92rem;letter-spacing:0;text-transform:none;font-weight:400;white-space:normal}
html[data-ns] body a.g73f .g73fs{font-size:.9rem;letter-spacing:0}
html body a.g73f .g73fa{width:20px;height:8px;fill:none;stroke:#dcc594;stroke-width:.9;stroke-linecap:round;stroke-linejoin:round;opacity:.8;transition:transform .3s cubic-bezier(.2,.8,.2,1),opacity .3s ease}
html[dir="rtl"] body a.g73f .g73fa{transform:scaleX(-1)}
@media (hover:hover){html body a.g73f:hover{border-color:rgba(233,211,166,.52);background-color:rgba(233,211,166,.05);box-shadow:0 0 22px rgba(233,211,166,.06)}
html body a.g73f:hover .g73fa{transform:translateX(4px);opacity:1}html[dir="rtl"] body a.g73f:hover .g73fa{transform:scaleX(-1) translateX(4px)}
html body a.g73f:hover .g73fi{stroke:#f0e0b8}}
html body a.g73f:focus-visible{border-color:rgba(233,211,166,.8);box-shadow:0 0 0 1px rgba(233,211,166,.5)}
html body a.g73f:focus-visible .g73fa{transform:translateX(4px);opacity:1}html[dir="rtl"] body a.g73f:focus-visible .g73fa{transform:scaleX(-1) translateX(4px)}
html body a.g73f:active{background-color:rgba(233,211,166,.08)}
html body #menu a.g73f.g73fm{display:grid!important;grid-column:1/-1;max-width:none;width:auto;margin:14px 0 4px;padding:13px 15px;min-height:60px;border:1px solid rgba(233,211,166,.3)!important;border-radius:12px;text-transform:none;letter-spacing:0;opacity:1}
html body #menu a.g73f.g73fm::after,html body #menu a.g73f.g73fm::before{content:none!important;display:none!important}
html body #menu a.g73f.g73fm .g73fn{font-size:.74rem}
html body #menu a.g73f.g73fm .g73fs{font-size:.9rem}
html[data-ns] body #menu a.g73f.g73fm .g73fn{font-size:.95rem}
@media (prefers-reduced-motion:reduce){html body a.g73f,html body a.g73f .g73fa,html body a.g73f .g73fi{transition:none!important}html body a.g73f:hover .g73fa,html body a.g73f:focus-visible .g73fa{transform:none}html[dir="rtl"] body a.g73f:hover .g73fa,html[dir="rtl"] body a.g73f:focus-visible .g73fa{transform:scaleX(-1)}}
`;
