/* The name, SILAVU, in Jost Light (the house's choice, 17 Dec 2026, between Jost Light and Josefin Sans Light): the
   face the rest of the site is set in, so the name and the words are one family. Every place the name is set
   ('Silavu Name') now draws it from Jost, light; on a phone the header's smaller name is a touch heavier to stay crisp.
   P is the path from the stylesheet to the root. */
export const WM_CSS = P => `
@font-face { font-family: 'Silavu Name'; font-style: normal; font-weight: 100 900; font-display: swap; src: url(${P}fonts/jost-normal-latin-b58a58.woff2) format('woff2'); }
html body header#header.sh a.mark .lk .lg, html body #menu.m14c .m14mk b, html body .sg14wm, .n69g.big .n69n, .col69n, html body #details.atl13 .env b { font-weight: 300 !important; }
#end .f13word text { font-weight: 300; }
@media (max-width: 899px) { html body header#header.sh a.mark .lk .lg, html body #menu.m14c .m14mk b { font-weight: 400 !important; } }
`;
