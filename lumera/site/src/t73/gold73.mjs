/* The rings in three golds (the house, 22 Dec 2026: "לבן עם כפתור לשחור"). test73 only.
   - jewellery/rings/ : the seven rings on light tiles, the gold chosen under each one, a filter by gold and stone;
   - the seven ring pages: the same new photographs, a gold selector, and everything the page already said (story,
     facts, reference, sizes, inquiry, share, private viewing). Only the words that named one gold now name three.
   The pages are white; a button turns them black and the choice is remembered (html[data-rg="dark"]).
   Photographs: public/p73/g/<ring>-<w|y|r>-<view>-<640|900|1254>.webp, made in media/packshots (free recolouring of
   one white-gold photograph per view, so shape, light and background are the same in the three golds).
   The gold a visitor picked travels with the inquiry (inq73.mjs reads silavu-gold73). */
import fs from "node:fs";
import path from "node:path";

const L = (en, he) => ({ en, he });
const LIVE = "https://jonicoderx.github.io/isracard/", CANON = "https://silavu.com";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const de = (o) => `data-en="${esc(o.en)}" data-he="${esc(o.he)}"`;
const must = (x, re, to, what) => { if (!re.test(x)) throw new Error("test73 gold: " + what); return x.replace(re, to); };
const GOLD = [["w", L("White gold", "זהב לבן"), L("18K white gold", "זהב לבן 18K")], ["y", L("Yellow gold", "זהב צהוב"), L("18K yellow gold", "זהב צהוב 18K")], ["r", L("Rose gold", "זהב ורוד"), L("18K rose gold", "זהב ורוד 18K")]];
const VIEW = { "34": L("three-quarter view", "מבט שלושה רבעים"), worn: L("worn on the hand", "ענודה על היד"), top: L("from above", "מבט מלמעלה"), macro: L("close up", "מקרוב"), side: L("side view", "מבט מהצד"), signed: L("the SILAVU engraving inside the band", "חריטת SILAVU בתוך הטבעת") };
const V5 = ["34", "worn", "top", "macro", "side"];
/* was: the gold of the photographs the ring had until now (the catalogue's card still shows it, so its link opens on it) */
export const GOLD_RINGS = [   /* ICON first: it is the house's symbol (22 Dec 2026) */
  { id: "icon", sel: "ring", slug: "icon-diamond-ring", name: "ICON", stone: "round", was: "w", kind: L("Diamond knot ring", "טבעת הקשר ביהלומים"), views: [...V5, "signed"], film: ["v/icon-film.mp4", "img/icon-film-poster.jpg", "w", "v/icon-film-720.mp4"],
    desc: L("A sculptural 18K gold ring with the SILAVU signature set in pavé diamonds.", "טבעת פיסולית מזהב 18K, עם חתימת SILAVU משובצת ביהלומי פאווה.") },
  { id: "vow", slug: "vow-oval-diamond-ring", name: "VOW", stone: "oval", was: "y", kind: L("Oval diamond ring", "טבעת יהלום אובלי"), film: ["p73/vow/loop.mp4", "p73/vow/05-1254.webp", "y"],
    desc: L("An oval diamond solitaire.", "טבעת סוליטר עם יהלום אובלי.") },
  { id: "duet", slug: "duet-pear-diamond-ring", name: "DUET", stone: "pear", was: "w", kind: L("Two pear diamonds", "שני יהלומי טיפה"), film: ["p73/duet/loop.mp4", "p73/duet/05-1254.webp", "w"],
    desc: L("Two pear-shaped diamonds face each other on a slender band. Their tips almost meet, one just above the other.", "שני יהלומים בצורת טיפה פונים זה אל זה על חישוק דק. קצותיהם כמעט נוגעים, האחד מעט מעל השני.") },
  { id: "muse", slug: "muse-marquise-diamond-ring", name: "MUSE", stone: "marquise", was: "r", kind: L("Marquise diamond ring", "טבעת יהלום מרקיזה"), film: ["p73/muse/loop.mp4", "p73/muse/05-1254.webp", "r"],
    desc: L("A marquise diamond sits at a gentle angle on a slender band. Two round diamonds on each side taper in size toward the band.", "יהלום מרקיזה משובץ באלכסון עדין על חישוק דק. מכל צד משובצים שני יהלומים עגולים, כשהקטן מביניהם בקצה.") },
  { id: "promise", slug: "promise-baguette-engagement-ring", name: "PROMISE", stone: "baguette", was: "y", kind: L("Baguette diamond ring", "טבעת יהלום בגט"),
    desc: L("A sculpted 18K gold band that folds open along its crown to hold a single baguette diamond.", "טבעת פיסולית מזהב 18K, שנפתחת לאורך הכתר שלה ומחזיקה יהלום בגט יחיד."),
    story: [["18K yellow gold", "18K gold"], ["הזהב הצהוב 18K המלוטש", "זהב 18K המלוטש"]] },
  { id: "arc", slug: "arc-diamond-ring", name: "ARC", stone: "round", was: "w", kind: L("Curved diamond ring", "טבעת יהלומים בקשת"), film: ["p73/arc/loop.mp4", "p73/arc/05-1254.webp", "w"],
    desc: L("Nine round diamonds trace a shallow curve. A slightly larger diamond sits at its lowest point.", "תשעה יהלומים עגולים משובצים בקשת עדינה. במרכז הקשת יהלום מעט גדול יותר.") },
  { id: "blush", slug: "blush-pink-sapphire-eternity-ring", name: "BLUSH", stone: "sapphire", was: "r", kind: L("Pink sapphire ring", "טבעת ספירים ורודים"),
    desc: L("An 18K gold eternity band of radiant-cut pink sapphires, edged on both sides in diamond pavé.", "טבעת נצח מזהב 18K, משובצת ספירים ורודים בליטוש רדיאנט, ומשני צדיה שיבוץ יהלומי פאווה."),
    story: [["18K rose gold", "18K gold"], ["בזהב ורוד 18K", "בזהב 18K"]] },
];
const STONE = [["oval", L("Oval", "אובל")], ["pear", L("Pear", "טיפה")], ["marquise", L("Marquise", "מרקיזה")], ["round", L("Round", "עגול")], ["baguette", L("Baguette", "בגט")], ["sapphire", L("Pink sapphire", "ספיר ורוד")]];
const W = { rings: L("Rings", "טבעות"), jew: L("Jewelry", "תכשיטים"), gold: L("Gold", "זהב"), stone: L("Stone", "אבן"), filter: L("Filter", "סינון"), clear: L("Clear", "ניקוי"), show: L("Show the rings", "הצגת הטבעות"), por: L("Price on request", "מחיר לפי בקשה"),
  lead: L("The SILAVU signature, engagement rings and diamond bands, in 18K white, yellow and rose gold. Each one is made to order.", "חתימת SILAVU, טבעות אירוסין וטבעות יהלומים, בזהב לבן, צהוב וורוד 18K. כל טבעת נוצרת לפי הזמנה."),
  title: L("SILAVU Rings · White, Yellow and Rose Gold", "טבעות SILAVU · זהב לבן, צהוב וורוד"), black: L("Black", "שחור"), white: L("White", "לבן"), theme: L("Change the background", "החלפת הרקע"),
  muse: L("MUSE, in rose gold", "MUSE, בזהב ורוד"), disc: L("Discover", "לגלות"), mk: L("Or one made only for you", "או אחת שנוצרת רק בשבילכם"), mkn: L("A ring of your own", "טבעת משלכם"), book: L("Book a private viewing", "לתיאום פגישה פרטית"), viewing: L("Viewing", "פגישה"), menu: L("Menu", "תפריט"),
  none: L("No ring matches this choice yet.", "אין עדיין טבעת שמתאימה לבחירה."), more: L("Also in the collection", "עוד בקולקציה"), all: L("All the rings", "לכל הטבעות"), close: L("Close", "סגירה"), enlarge: L("Enlarge", "הגדלה") };

const I = (p) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const IC = { filter: I('<path d="M3 7h10M17 7h4M3 17h4M11 17h10"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'), x: I('<path d="M5 5l14 14M19 5L5 19"/>'), menu: I('<path d="M3 7h18M3 12h18M3 17h18"/>'), wa: I('<path d="M4 20l1.2-4A8 8 0 1 1 8.300 19z"/><path d="M9 9.500c.3 2.600 2.600 4.900 5.300 5.200"/>'), cal: I('<rect x="4" y="5.500" width="16" height="14.500" rx="1.500"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4"/>'), tick: I('<path d="M5 12.500l4.200 4.200L19 7"/>').replace('class="ic"', 'class="ic tk"'), half: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path class="f" d="M12 4a8 8 0 0 1 0 16z"/></svg>' };

/* the page's own rules, each one kept inside the rings' <main> (or the filter sheet) */
const CSS = `
&{--bg:#fff;--ink:#0d0c0b;--soft:#2c2926;--mut:#6a655f;--line:#e4e1dd;--btn:#0d0c0b;--btnt:#fff;--ring:#0d0c0b;--gut:max(5.5vw,16px);display:block;margin:0;max-width:none;background:var(--bg);color:var(--ink);font:400 16px/1.5 Jost,Assistant,system-ui,sans-serif;text-align:start;letter-spacing:0;-webkit-font-smoothing:antialiased}
*{box-sizing:border-box;min-width:0}
button{font:inherit;color:inherit;letter-spacing:inherit;text-transform:none;background:none;border:0;border-radius:0;padding:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
a{color:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent}
[hidden]{display:none!important}
:focus-visible{outline:1.5px solid var(--ink);outline-offset:3px}
.g{padding-left:max(var(--gut),env(safe-area-inset-left,0px));padding-right:max(var(--gut),env(safe-area-inset-right,0px))}
.ic{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round;display:block;flex:none}
.ic .f{fill:currentColor;stroke:none}
h1,h2,p{letter-spacing:0;text-transform:none}
h1{font:400 clamp(34px,4vw,50px)/1.08 Jost,Assistant,sans-serif;margin:0 0 14px;color:var(--ink)}
.cr{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:14px;color:var(--mut)}
.cr i{width:1px;background:#a9a49d;margin-block:4px}
.cr a{padding-block:4px}.cr a:hover{color:var(--ink)}
.cr b{font-weight:400;color:var(--ink);padding-block:4px}
.th{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-size:15px;color:var(--ink)}
.th .tw{display:none}
.w{background:linear-gradient(100deg,#cfd1d3,#f6f6f6 45%,#c3c5c8)}.y{background:linear-gradient(100deg,#c8a86b,#f4dbab 45%,#c5a264)}.r{background:linear-gradient(100deg,#d09e81,#f7d5c0 45%,#cb977a)}
.bt{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:8px 24px;background:#fff;color:#0d0c0b;white-space:nowrap;transition:background-color .2s ease,color .2s ease}
.bt.k{background:var(--btn);color:var(--btnt)}
[data-is]{display:none}
.in{padding-block:52px 34px}
.in p{margin:0;max-width:56ch;color:var(--soft);font-size:17px}
.in .cr{margin-top:22px}
.fbar{border-block:1px solid var(--line);background:var(--bg);position:sticky;top:78px;z-index:10}
.fbar>div{display:flex;align-items:center;justify-content:space-between;min-height:62px;gap:16px}
.fb{display:flex;align-items:center;gap:14px;min-height:44px;font-weight:500}
.fb em{font-style:normal;background:var(--ink);color:var(--bg);border-radius:99px;font-size:13px;min-width:21px;height:21px;display:grid;place-items:center;padding-inline:6px}
.be{display:flex;align-items:center;gap:24px}
.ct{color:var(--mut);font-size:15px}
.gr{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:44px 18px;padding-block:28px 90px;list-style:none;margin:0}
.c{text-align:center;display:flex;flex-direction:column}
.ph{position:relative;display:block;aspect-ratio:1;background:#f5f5f5;overflow:hidden}
.ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .28s ease;border-radius:0}
.ph .on,.ph img.go{opacity:0}
.nm{margin:14px 0 -3px;font:400 18px/1.3 Jost,Assistant,sans-serif;color:var(--ink)}
.nm a{display:block;letter-spacing:.06em;padding-block:3px}
.ds{margin:2px 0 0;font-size:15.5px;color:var(--soft)}
.mt{color:var(--mut);font-size:14px;margin:3px 0 0;min-height:1.5em}
.sw{display:flex;justify-content:center;margin-top:8px;height:44px}
.sw button{width:44px;height:44px;display:grid;place-items:center}
.sw i{width:21px;height:21px;border-radius:50%;transition:box-shadow .16s ease,transform .16s ease}
.sw [aria-pressed=true] i{box-shadow:0 0 0 3px var(--bg),0 0 0 4px var(--ring)}
.sw button:active i{transform:scale(.92)}
.pr{margin:2px 0 0;font-size:15px}
.ed{grid-column:span 2;grid-row:span 2;position:relative;overflow:hidden;background:#120d0a;min-height:100%}
.ed img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:0}
.ed div{position:absolute;inset-inline:0;bottom:0;padding:120px 28px 28px;color:#fff;display:flex;justify-content:space-between;align-items:end;gap:18px;background:linear-gradient(transparent,rgba(0,0,0,.62))}
.ed h2{font:300 clamp(28px,3vw,40px)/1.1 Jost,Assistant,sans-serif;margin:0;color:#fff}
.mk .ph{background:#000;color:#f3ece0;display:grid;place-items:center;align-content:center;gap:20px;padding:20px}
.mk .ph svg{width:32%;max-width:88px;aspect-ratio:875/1000;fill:currentColor}
.mk .ph span{font-size:clamp(17px,1.5vw,21px);font-weight:300;line-height:1.35}
.mk .go{margin:14px 0 0}
.no{grid-column:1/-1;text-align:center;padding-block:70px;color:var(--mut)}
.no button{color:var(--ink);text-decoration:underline;text-underline-offset:4px;min-height:44px}
.mb{display:none}
.pg{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(320px,1fr);gap:64px;padding-block:26px 70px;align-items:start}
.gal{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;list-style:none;margin:0;padding:0}
.sl{position:relative;aspect-ratio:1;background:#f5f5f5;overflow:hidden}
.sl.wide{grid-column:1/-1;aspect-ratio:2/1}
.sl.wide img{object-fit:contain}.sl.film.wide{aspect-ratio:16/9}
.sl button{position:absolute;inset:0;width:100%;height:100%;cursor:zoom-in}
.sl img,.sl video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .28s ease;border-radius:0;display:block}
.sl img.go{opacity:0}
.sl.film{background:#000}
.sl.film span{position:absolute;inset-inline-start:16px;bottom:14px;color:#f3ece0;font-size:14px;text-shadow:0 1px 6px #000}
.dots{display:none}
.nf{position:sticky;top:104px}
.cx{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px}
.nf h1{margin:0 0 4px;letter-spacing:.03em}
.d1{margin:0;font-size:19px;color:var(--soft)}
.d2{margin:14px 0 0;color:var(--soft)}
.gd{border-top:1px solid var(--line);margin-top:26px;padding-top:20px}
.gd p{margin:0 0 12px}.gd p b{font-weight:500}
.g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.g3 button{border:1px solid var(--line);padding:12px 4px 10px;display:grid;justify-items:center;gap:8px;min-height:78px;font-size:15px;line-height:1.25;transition:border-color .16s ease}
.g3 button[aria-pressed=true]{border-color:var(--ink)}.g3 i{width:24px;height:24px;border-radius:50%}
.sp{margin:22px 0 0;display:grid}
.sp div{display:flex;justify-content:space-between;gap:20px;padding-block:11px;border-bottom:1px solid var(--line)}
.sp dt{color:var(--mut);flex:none}.sp dd{margin:0;text-align:end}
.st{padding-block:64px;border-top:1px solid var(--line);text-align:center}
.st svg{width:30px;height:34px;fill:var(--ink);margin:0 auto 22px;display:block}
.st p{max-width:62ch;margin:0 auto;font-size:18px;line-height:1.65;color:var(--soft)}
.mo{padding-block:56px 80px;border-top:1px solid var(--line)}
.mo h2{font:400 26px/1.2 Jost,Assistant,sans-serif;margin:0 0 26px;color:var(--ink)}
.mo ul{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:18px;list-style:none;margin:0;padding:0}
.mo .nm{font-size:16.5px;margin-top:12px}
.mo .ds{font-size:14.5px}
.mo .go{margin:34px 0 0;text-align:center}
#ppcta{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;margin:26px 0 0;align-items:center}
#ppcta .btn,.pp69alt a{font:400 16px/1.2 Jost,Assistant,sans-serif!important;letter-spacing:0!important;text-transform:none!important;border-radius:0!important;min-height:54px!important;height:auto!important;box-shadow:none!important;display:inline-flex!important;align-items:center;justify-content:center;gap:10px;padding:8px 20px!important;width:100%;max-width:none!important;margin:0!important;overflow:hidden;transition:background-color .2s ease,color .2s ease}
#ppcta .btn:before,#ppcta .btn:after,.pp69alt a:before,.pp69alt a:after{display:none!important}
#ppcta .btn.solid{grid-column:1/-1;background:var(--btn)!important;color:var(--btnt)!important;border:1px solid var(--btn)!important}
.pp69alt{margin:0 0 10px!important;order:2;grid-column:1/-1;max-width:none!important}
.pp69alt a,#ppcta .sh69b{background:none!important;color:var(--ink)!important;border:1px solid var(--ink)!important}
#ppcta .sh69{order:4;position:relative;margin:0}
#ppcta .sh69b{border-color:var(--line)!important;min-height:46px!important;font-size:15px!important}
#ppcta .sh69b svg{width:18px;height:18px}
#ppcta .rs73{order:3;color:var(--ink)!important;text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px;border:0!important;font-size:15px!important;letter-spacing:0!important;padding:11px 0!important;margin:0!important;justify-self:start}
.ppnote{margin:16px 0 0!important;color:var(--mut)!important;font-size:14px!important;letter-spacing:0!important;text-align:start!important}
@media(hover:hover){.c:hover .on.ok{opacity:1}.bt:hover{background:#e9dfcc}.bt.k:hover,#ppcta .btn.solid:hover{background:#3a332a!important;color:#fff!important}.g3 button:hover{border-color:var(--mut)}.pp69alt a:hover{background:var(--ink)!important;color:var(--bg)!important}#ppcta .sh69b:hover{border-color:var(--ink)!important}}
@media(max-width:1100px){.gr{grid-template-columns:repeat(2,minmax(0,1fr))}.ed{grid-column:1/-1;grid-row:auto;aspect-ratio:16/10;min-height:0}.mo ul{grid-template-columns:repeat(3,minmax(0,1fr))}.pg{gap:36px}}
@media(max-width:999px){.fbar{top:62px}}
@media(max-width:860px){
.pg{grid-template-columns:minmax(0,1fr);gap:18px;padding:0 0 56px}
.gal{display:flex;gap:0;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}.gal::-webkit-scrollbar{display:none}
.sl,.sl.wide,.sl.film.wide{flex:0 0 100%;aspect-ratio:1;scroll-snap-align:start}
.dots{display:flex;justify-content:center;margin-top:2px}.dots button{width:28px;height:44px;display:grid;place-items:center}.dots i{width:7px;height:7px;border-radius:50%;background:var(--mut);opacity:.4}.dots .cur i{background:var(--ink);opacity:1}
.nf{position:static;padding-inline:16px}}
@media(max-width:760px){
&{--gut:16px}
.in{padding-block:28px 26px}.in p{font-size:16px}
.fbar>div{min-height:56px}.be{gap:16px}
.gr{gap:32px 14px;padding-block:18px 56px}
.ed{aspect-ratio:4/5}.ed div{padding:120px 18px 18px}
.nm{font-size:16.5px;margin-top:13px}.ds{font-size:15px}
.sw button{width:42px}
.mk .bt{white-space:normal;padding:8px 12px;line-height:1.25}
.mo ul{grid-template-columns:repeat(2,minmax(0,1fr));gap:26px 14px}.st{padding-block:48px}.mo{padding-block:44px 56px}
.mb{position:fixed;inset-inline:0;bottom:0;z-index:20;background:var(--bg);border-top:1px solid var(--line);display:grid;grid-template-columns:repeat(4,1fr);padding-bottom:env(safe-area-inset-bottom,0px)}
.mb a,.mb button{height:58px;display:grid;place-items:center;align-content:center;gap:3px;font-size:13px;line-height:1.2}}
@media(prefers-reduced-motion:reduce){*{transition-duration:.01s!important}}
`;
const SHEET = `
&{--bg:#fff;--ink:#0d0c0b;--mut:#6a655f;--line:#e4e1dd;--btn:#0d0c0b;--btnt:#fff;position:fixed;inset:0;z-index:60;visibility:hidden;transition:visibility 0s .24s;font:400 16px/1.5 Jost,Assistant,system-ui,sans-serif;color:var(--ink);letter-spacing:0}
&.op{visibility:visible;transition:none}
&:before{content:"";position:absolute;inset:0;background:rgba(0,0,0,.5);opacity:0;transition:opacity .24s ease}
&.op:before{opacity:1}
*{box-sizing:border-box}
button{font:inherit;color:inherit;letter-spacing:0;text-transform:none;background:none;border:0;border-radius:0;padding:0;cursor:pointer}
:focus-visible{outline:1.5px solid var(--ink);outline-offset:-3px}
.ic{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round;display:block}
.pn{position:absolute;inset-block:0;inset-inline-start:0;width:min(420px,100%);background:var(--bg);transform:translateX(-102%);transition:transform .24s cubic-bezier(.2,.8,.2,1);display:flex;flex-direction:column;padding:20px 28px calc(22px + env(safe-area-inset-bottom,0px));overflow-y:auto}
&:dir(rtl) .pn{transform:translateX(102%)}
&.op .pn{transform:none!important}
.hh{display:flex;justify-content:space-between;align-items:center;font-size:22px;margin-bottom:12px}
.x{width:44px;height:44px;display:grid;place-items:center;margin-inline-end:-11px}
h3{font:500 16px/1.4 Jost,Assistant,sans-serif;letter-spacing:0;text-transform:none;margin:26px 0 6px;color:var(--ink)}
.op1{display:flex;align-items:center;gap:14px;width:100%;min-height:46px;text-align:start;border-bottom:1px solid var(--line)}
.op1 .d{width:20px;height:20px;border-radius:50%}.op1 .tk{margin-inline-start:auto;opacity:0}.op1[aria-pressed=true] .tk{opacity:1}.op1 small{color:var(--mut);font-size:14px}
.w{background:linear-gradient(100deg,#cfd1d3,#f6f6f6 45%,#c3c5c8)}.y{background:linear-gradient(100deg,#c8a86b,#f4dbab 45%,#c5a264)}.r{background:linear-gradient(100deg,#d09e81,#f7d5c0 45%,#cb977a)}
.ff{margin-top:auto;padding-block:16px;position:sticky;bottom:calc(-22px - env(safe-area-inset-bottom,0px));background:var(--bg);display:grid;grid-template-columns:auto 1fr;gap:12px}
.ff button{min-height:48px;padding-inline:18px}.ff .cl{text-decoration:underline;text-underline-offset:4px}.ff .sw1{background:var(--btn);color:var(--btnt)}
@media(max-width:760px){.pn{inset-block:auto 0;width:100%;max-height:88%;transform:translateY(102%);border-radius:16px 16px 0 0;padding-top:14px}&:dir(rtl) .pn{transform:translateY(102%)}}
@media(prefers-reduced-motion:reduce){*{transition-duration:.01s!important}}
`;
/* ── the house's own look (measured on the site's product and catalogue pages, 22 Dec 2026): light capitals with wide
   tracking for headings and names, small tracked capitals for labels and buttons, 13 px buttons, 18 px pictures.
   Hebrew and Arabic keep their letters together, as everywhere on the site. */
const HOUSE = `
&{--t1:.16em;--t2:.2em;--t3:.24em;--tb:.124em;--em:#86703f;font-weight:300}
&:lang(he),&:lang(ar){--t1:.01em;--t2:.01em;--t3:.01em;--tb:.01em}
h1{font-weight:300;font-size:clamp(28px,3vw,44px);line-height:1.12;letter-spacing:var(--t1);text-transform:uppercase}
h1 em{font-style:normal;color:var(--em)}
.cr{font-size:11px;letter-spacing:var(--t3);text-transform:uppercase;gap:4px 10px;align-items:center}
.cr i{width:auto;background:none;margin:0;font-style:normal}.cr i:before{content:"/"}
.cr b{color:var(--mut)}
.in{padding-block:58px 44px;text-align:center}
.in .cr{margin:0 0 18px;justify-content:center}
.in h1{font-size:clamp(28px,3.8vw,54px);margin:0 0 16px}
.in p{font-size:16px;line-height:1.65;margin-inline:auto;max-width:52ch;text-wrap:balance}
.fb,.th,.ct{font-size:12px;letter-spacing:var(--t2);text-transform:uppercase;font-weight:400}
.th .ic{width:18px;height:18px}
.ph,.ed{border-radius:18px}
.nm{font-size:17px;font-weight:400;text-transform:uppercase}.nm a{letter-spacing:var(--t3);margin-inline-end:calc(var(--t3)*-1)}
.ds{font-size:14.5px;font-weight:300}.mt{font-size:13px;font-weight:300}
.pr{font-size:11px;letter-spacing:var(--t2);text-transform:uppercase;color:var(--mut);font-weight:400;margin-top:4px}
.ed h2{font-weight:300;font-size:clamp(22px,2.4vw,34px);letter-spacing:var(--t1);text-transform:uppercase}
.bt{border-radius:13px;font-size:12px;font-weight:500;letter-spacing:var(--tb);text-transform:uppercase;line-height:1.3}
.mk .ph span{font-weight:300;letter-spacing:0}
.mk .nm{letter-spacing:var(--t1);font-size:15px}
.sl{border-radius:18px}.sl button{border-radius:inherit}
.sl.film span{font-size:11px;letter-spacing:var(--t2);text-transform:uppercase}
.nf h1{margin:10px 0 0;letter-spacing:var(--t1);font-size:clamp(28px,2.7vw,40px)}
.d1{font-size:11.5px;letter-spacing:var(--t3);text-transform:uppercase;color:var(--mut);font-weight:400;margin-top:20px}
.d2{font-size:17px;line-height:1.7}
.gd p{font-size:14.5px}.gd p b,.sp dt{font-size:11px;letter-spacing:var(--t2);text-transform:uppercase;font-weight:400;color:var(--mut)}
.g3 button{border-radius:13px;font-size:14px}
.sp div{align-items:baseline}.sp dd{font-size:15px;font-weight:300}
#ppcta .btn,.pp69alt a{font-size:12px!important;font-weight:500!important;letter-spacing:var(--tb)!important;text-transform:uppercase!important;border-radius:13px!important;min-height:50px!important}
#ppcta .sh69b{font-size:11.5px!important}
#ppcta .rs73{font-size:14.5px!important}
.ppnote{font-size:13px!important}
.st p{font-weight:300;font-size:clamp(20px,2vw,28px);line-height:1.6;max-width:44ch;text-wrap:pretty}
.mo h2{font-size:12px;font-weight:400;letter-spacing:calc(var(--t3)*1.8);text-transform:uppercase;text-align:center;margin-bottom:32px}
.mo .nm{font-size:14.5px}.mo .ds{font-size:13.5px}
.mb a,.mb button{font-size:10.5px;letter-spacing:calc(var(--tb)*.5);text-transform:uppercase}
&:lang(he) .cr,&:lang(ar) .cr{font-size:13px}&:lang(he) .fb,&:lang(ar) .fb,&:lang(he) .th,&:lang(ar) .th,&:lang(he) .ct,&:lang(ar) .ct,&:lang(he) .d1,&:lang(ar) .d1{font-size:14px}
&:lang(he) .bt,&:lang(ar) .bt{font-size:14px}&:lang(he) .pr,&:lang(ar) .pr,&:lang(he) .sp dt,&:lang(ar) .sp dt,&:lang(he) .gd p b,&:lang(ar) .gd p b,&:lang(he) .sl.film span,&:lang(ar) .sl.film span{font-size:13px}
&:lang(he) .mo h2,&:lang(ar) .mo h2{font-size:17px}&:lang(he) .mb a,&:lang(ar) .mb a,&:lang(he) .mb button,&:lang(ar) .mb button{font-size:12.5px}
&:lang(he) #ppcta .btn,&:lang(ar) #ppcta .btn,&:lang(he) .pp69alt a,&:lang(ar) .pp69alt a{font-size:14.5px!important}
@media(max-width:860px){.sl{border-radius:0}.nf h1{font-size:29px}.d1{margin-top:14px}}
@media(max-width:760px){.in{padding-block:36px 30px}.in h1{font-size:28px}.in p{font-size:15px}.ph{border-radius:14px}.nm{font-size:15px}.nm a{letter-spacing:calc(var(--t3)*.8)}.ds{font-size:13.5px}.fb,.th,.ct{letter-spacing:calc(var(--t2)*.7);font-size:11px}.be{gap:14px}}
`;
const SHEETH = `
&{--t2:.2em;--tb:.124em}&:lang(he),&:lang(ar){--t2:.01em;--tb:.01em}
.hh>span{font-size:18px;font-weight:300;letter-spacing:var(--t2);text-transform:uppercase}
h3{font-size:12px;font-weight:400;letter-spacing:var(--t2);text-transform:uppercase;color:var(--mut)}
.op1{font-weight:300}
.ff button{font-size:12px;font-weight:500;letter-spacing:var(--tb);text-transform:uppercase;border-radius:13px}
&:lang(he) h3,&:lang(ar) h3,&:lang(he) .ff button,&:lang(ar) .ff button{font-size:14px}
`;
/* a small nester: every selector is put under the root (& is the root itself) */
function scope(css, root) {
  let out = "", i = 0;
  const block = (src) => src.replace(/([^{}]+)\{([^{}]*)\}/g, (m, sel, body) => sel.trim().split(/,(?![^(]*\))/).map((s) => { s = s.trim(); return s.startsWith("&") ? root + s.slice(1) : root + " " + s; }).join(",") + "{" + body + "}");
  const re = /@media[^{]*\{/g; let m;
  while ((m = re.exec(css))) { out += block(css.slice(i, m.index)); let d = 1, j = re.lastIndex; while (d) { const c = css[j++]; if (c === "{") d++; else if (c === "}") d--; } out += m[0] + block(css.slice(re.lastIndex, j - 1)) + "}"; i = re.lastIndex = j; }
  return (out + block(css.slice(i))).replace(/\n+/g, "");
}
const PAGE_CSS = scope(CSS + HOUSE, "html body .rg") + scope(SHEET + SHEETH, "html body .rgs")
  + "html body.rgp{background:#fff}html body.rgp:before,html body.rgp:after{display:none}"
  + "html[data-rg=dark] body.rgp{background:#000}html[data-rg=dark] body .rg{--bg:#000;--ink:#f3eee4;--soft:#d9d2c5;--mut:#a59e92;--line:#2b2825;--btn:#f6f1e7;--btnt:#0d0c0b;--ring:#f3eee4;--em:#e6e0d2}html[data-rg=dark] body .rgs{--bg:#0d0c0b;--ink:#f3eee4;--mut:#a59e92;--line:#2b2825;--btn:#f6f1e7;--btnt:#0d0c0b}"
  + "html[data-rg=dark] body .rg .th .tb{display:none}html[data-rg=dark] body .rg .th .tw{display:inline}html[data-rg=dark] body .rg .mk .ph{background:#12100e}"
  + GOLD.map(([g]) => `html body .rg .c[data-g=${g}] [data-is=${g}],html body .rg[data-g=${g}] .nf [data-is=${g}]{display:inline}`).join("")
  /* the site's own header is transparent over dark pictures: on these pages it is solid */
  + "html body.rgp header#header.sh,html body.rgp header#header.sh.scrolled{background:#000!important}html body.rgp header#header.sh:before{display:none!important}html body.rgp header.sh *{text-shadow:none!important}"
  + "html body .rg{padding-top:78px}@media(max-width:999px){html body .rg{padding-top:62px}}"
  + "@media(max-width:760px){html body.rgl #end{padding-bottom:calc(58px + env(safe-area-inset-bottom,0px))}}";
const HEAD = `<script id="rg73h">try{if(localStorage.getItem("silavu-rings-bg")==="dark")document.documentElement.setAttribute("data-rg","dark")}catch(e){}</script><style id="rg73css">${PAGE_CSS}</style>`;

/* what runs on the pages. No words are written by it: every language's words are already in the page */
const JS_THEME = `var H=document.documentElement;document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".rg .th");if(!b)return;var d=H.getAttribute("data-rg")!=="dark";d?H.setAttribute("data-rg","dark"):H.removeAttribute("data-rg");b.setAttribute("aria-pressed",d);try{localStorage.setItem("silavu-rings-bg",d?"dark":"light")}catch(x){}});[].forEach.call(document.querySelectorAll(".rg .th"),function(b){b.setAttribute("aria-pressed",H.getAttribute("data-rg")==="dark")});`;
const JS_LIST = `(function(){${JS_THEME}
var A=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},Q=function(s){return document.querySelector(s)},cards=A(".rg .c[data-id]"),F={gold:"",stone:[]},sheet=Q(".rgs"),back=null;
function src(im,p,g,v){im.srcset=[640,900,1254].map(function(w){return p+g+"-"+v+"-"+w+".webp "+w+"w"}).join(", ");im.src=p+g+"-"+v+"-900.webp"}
/* a colour is loaded before it is shown, then the two pictures cross-fade */
function paint(c,g){if(c.getAttribute("data-g")===g)return;c.setAttribute("data-g",g);var p=c.getAttribute("data-p"),ph=c.querySelector(".ph"),old=ph.querySelector(".a"),im=new Image;im.alt="";im.width=im.height=1254;im.sizes=old.sizes;im.className="a go";src(im,p,g,"34");
A("[data-m]",c).forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-m")===g)});A("a",c).forEach(function(a){a.href=a.href.split("#")[0]+"#"+NAME[g]});src(c.querySelector(".on"),p,g,"worn");
function done(){if(c.getAttribute("data-g")!==g)return;old=ph.querySelector(".a:not(.go)");(old||ph.firstChild).after(im);im.offsetWidth;im.classList.remove("go");setTimeout(function(){if(c.getAttribute("data-g")===g)A(".a",ph).forEach(function(x){if(x!==im)x.remove()})},320)}
(im.decode?im.decode():Promise.resolve()).then(done,done)}
var NAME={w:"white",y:"yellow",r:"rose"};
function apply(){var n=0;cards.forEach(function(c){var ok=!F.stone.length||F.stone.indexOf(c.getAttribute("data-stone"))>-1;c.hidden=!ok;if(ok){n++;if(F.gold)paint(c,F.gold)}});var on=(F.gold?1:0)+F.stone.length;
A(".rg .ed,.rg .mk").forEach(function(x){x.hidden=!!F.stone.length});A(".rgn").forEach(function(x){x.textContent=n});Q(".rg .c1").hidden=n!==1;Q(".rg .c2").hidden=n===1;var e=Q(".rg .fb em");e.hidden=!on;e.textContent=on;
A(".rgs [data-k]").forEach(function(b){var v=b.getAttribute("data-v");b.setAttribute("aria-pressed",b.getAttribute("data-k")==="gold"?F.gold===v:F.stone.indexOf(v)>-1)})}
function open(){back=document.activeElement;sheet.classList.add("op");sheet.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";sheet.querySelector(".x").focus({preventScroll:true})}
function close(){if(!sheet.classList.contains("op"))return;sheet.classList.remove("op");sheet.setAttribute("aria-hidden","true");document.body.style.overflow="";if(back)back.focus({preventScroll:true})}
document.addEventListener("click",function(e){var q=function(s){return e.target.closest(s)},b;if(b=q(".rg [data-m]"))paint(b.closest(".c"),b.getAttribute("data-m"));
else if(b=q(".rgs [data-k]")){var v=b.getAttribute("data-v");if(b.getAttribute("data-k")==="gold")F.gold=F.gold===v?"":v;else{var i=F.stone.indexOf(v);i>-1?F.stone.splice(i,1):F.stone.push(v)}apply()}
else if(q("[data-rgopen]"))open();else if(q(".rgs .cl")){F={gold:"",stone:[]};apply()}else if(q(".rgs [data-close]")||e.target===sheet)close();
else if(q("[data-rgmenu]")){var m=document.getElementById("menuBtn");if(m)m.click()}});
document.addEventListener("keydown",function(e){if(!sheet.classList.contains("op"))return;if(e.key==="Escape")close();if(e.key==="Tab"){var f=A("button",sheet),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
})();`;
const JS_RING = `(function(){${JS_THEME}
var A=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},Q=function(s){return document.querySelector(s)},M=Q(".rg"),gal=Q(".rg .gal"),sl=A(".sl",gal),dots=A(".rg .dots button"),P=M.getAttribute("data-p"),ID=M.getAttribute("data-sel"),N={white:"w",yellow:"y",rose:"r"},NAME={w:"white",y:"yellow",r:"rose"},turn=0;
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
function set(im,g,v){im.srcset=[640,900,1254].map(function(w){return P+g+"-"+v+"-"+w+".webp "+w+"w"}).join(", ");im.src=P+g+"-"+v+"-900.webp"}
/* the whole gallery changes gold together, and the reader stays on the same view */
function gold(g,quiet){if(M.getAttribute("data-g")===g)return;M.setAttribute("data-g",g);A(".g3 button",M).forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-m")===g)});
if(!quiet)try{history.replaceState(history.state,"",location.pathname+location.search+(g==="w"?"":"#"+NAME[g]))}catch(e){}
var me=++turn,pics=sl.filter(function(s){return s.hasAttribute("data-v")}).map(function(s){var o=s.querySelector("img:not(.go)"),n=new Image;n.alt=o.alt;n.width=n.height=1254;n.sizes=o.sizes;n.className="go";set(n,g,s.getAttribute("data-v"));return[s,n]});
Promise.all(pics.map(function(p){return p[1].decode?p[1].decode().catch(function(){}):0})).then(function(){if(me!==turn)return;pics.forEach(function(p){p[0].querySelector("button").append(p[1]);p[1].offsetWidth;p[1].classList.remove("go")});setTimeout(function(){if(me===turn)pics.forEach(function(p){A("img",p[0]).forEach(function(x){if(x!==p[1])x.remove()})})},320)})}
function at(){var c=gal.getBoundingClientRect(),n=0;sl.forEach(function(s,i){if(Math.abs(s.getBoundingClientRect().left-c.left)<c.width/2&&gal.scrollWidth>gal.clientWidth+4)n=i});dots.forEach(function(b,i){b.classList.toggle("cur",i===n);b.setAttribute("aria-current",i===n)})}
gal.addEventListener("scroll",at,{passive:true});at();
/* the enlarged picture */
var box=Q(".ppbox"),pics=sl.filter(function(s){return s.hasAttribute("data-v")}),bi=0,back=null;
function show(i){bi=(i+pics.length)%pics.length;var im=pics[bi].querySelector("img:not(.go)"),b=box.querySelector("img");b.removeAttribute("srcset");b.src=P+M.getAttribute("data-g")+"-"+pics[bi].getAttribute("data-v")+"-1254.webp";b.alt=im.alt}
function shut(){if(box.hidden)return;box.hidden=true;document.documentElement.classList.remove("ppopen");if(back)back.focus({preventScroll:true})}
if(box){box.querySelector(".ppx").addEventListener("click",shut);box.querySelector(".prev").addEventListener("click",function(){show(bi-1)});box.querySelector(".next").addEventListener("click",function(){show(bi+1)});box.addEventListener("click",function(e){if(e.target===box)shut()});
var sx=0;box.addEventListener("pointerdown",function(e){sx=e.clientX});box.addEventListener("pointerup",function(e){if(e.pointerType==="mouse")return;var d=e.clientX-sx;if(Math.abs(d)>40)show(bi+(d<0?1:-1))});
document.addEventListener("keydown",function(e){if(box.hidden)return;if(e.key==="Escape")shut();else if(e.key==="ArrowRight")show(bi+1);else if(e.key==="ArrowLeft")show(bi-1)})}
document.addEventListener("click",function(e){var q=function(s){return e.target.closest(s)},b;if(b=q(".rg .g3 button"))gold(b.getAttribute("data-m"));else if(b=q(".rg .dots button")){var s=sl[+b.getAttribute("data-i")];gal.scrollBy({left:s.getBoundingClientRect().left-gal.getBoundingClientRect().left,behavior:reduce?"auto":"smooth"})}
else if((b=q(".rg .sl button"))&&box){back=b;show(pics.indexOf(b.closest(".sl")));box.hidden=false;document.documentElement.classList.add("ppopen");box.querySelector(".ppx").focus()}
/* the gold chosen here goes with the inquiry */
if(q('a[href*="#concierge"]'))try{sessionStorage.setItem("silavu-gold73",JSON.stringify({id:ID,g:M.getAttribute("data-g")}))}catch(x){}},true);
/* the film loads and plays only while it is on screen */
var v=gal.querySelector("video");if(v&&"IntersectionObserver"in window)new IntersectionObserver(function(es){var on=es[es.length-1].isIntersecting;if(on&&!v.getAttribute("src"))v.src=v.getAttribute(innerWidth<900?"data-src-sm":"data-src");if(on&&!reduce){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()},{threshold:.4}).observe(v);
function hash(){var g=N[location.hash.slice(1)];if(g)gold(g,true)}hash();addEventListener("hashchange",hash);
})();`;

function tools(he, up) {
  const t = (o) => (he ? o.he : o.en), s = (o, tag = "span", c = "") => `<${tag}${c ? ` class="${c}"` : ""} ${de(o)}>${esc(t(o))}</${tag}>`;
  const site = `${up}test73/${he ? "he/" : ""}`, a = (o) => `aria-label="${esc(t(o))}" data-he-label="${esc(o.he)}"`;
  const set = (id, g, v) => `src="${up}p73/g/${id}-${g}-${v}-900.webp" srcset="${[640, 900, 1254].map((w) => `${up}p73/g/${id}-${g}-${v}-${w}.webp ${w}w`).join(", ")}"`;
  const theme = `<button type="button" class="th" ${a(W.theme)}>${IC.half}${s(W.black, "span", "tb")}${s(W.white, "span", "tw")}</button>`;
  const golds = (long) => GOLD.map(([g, n, n18]) => `<span data-is="${g}" ${de(long ? n18 : n)}>${esc(t(long ? n18 : n))}</span>`).join("");
  return { t, s, site, a, set, theme, golds };
}
function card(r, i, he, up, small) {
  const { t, s, site, a, set, golds } = tools(he, up), url = `${site}jewellery/${r.slug}/`, sz = small ? "(min-width: 1101px) 15vw, (min-width: 761px) 30vw, 46vw" : "(min-width: 1101px) 22vw, 46vw";
  const nm = (n) => L(`${r.name}, ${n.en.toLowerCase()}`, `${r.name}, ${n.he}`);
  return `<li class="c" data-id="${r.id}" data-stone="${r.stone}" data-g="w" data-p="${up}p73/g/${r.id}-"><a class="ph" href="${url}" tabindex="-1" aria-hidden="true"><img class="a" ${set(r.id, "w", "34")} sizes="${sz}" alt="" width="1254" height="1254"${i > 1 || small ? ' loading="lazy"' : ""} decoding="async"><img class="on ok" ${set(r.id, "w", "worn")} sizes="${sz}" alt="" width="1254" height="1254" loading="lazy" decoding="async"></a><h${small ? 3 : 2} class="nm"><a href="${url}">${r.name}</a></h${small ? 3 : 2}>${s(r.kind, "p", "ds")}`
    + (small ? "</li>" : `<p class="mt">${golds()}</p><div class="sw" role="group" ${a(W.gold)}>${GOLD.map(([g, n]) => `<button type="button" data-m="${g}" aria-pressed="${g === "w"}" ${a(nm(n))}><i class="${g}"></i></button>`).join("")}</div>${s(W.por, "p", "pr")}</li>`);
}
/* a heading in the site's own way: a word of it in <em> (data-en carries the tag, as elsewhere on the site) */
const hd = (o, he, attrs) => `<h1${attrs} data-en="${o.en.replace(/</g, "&lt;")}" data-he="${o.he.replace(/</g, "&lt;")}">${he ? o.he : o.en}</h1>`;
const upOf = (x) => { const u = (x.match(/<link rel="icon" href="((?:\.\.\/)+)favicon/) || [])[1]; if (!u) throw new Error("test73 gold: page depth"); return u; };
function head(x, { title, d, img, alt, ld }) {
  x = must(x, /<title>[^<]*<\/title>/, () => `<title>${esc(title)}</title>`, "title");
  x = x.replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*"/g, (m, a) => a + esc(d) + '"')
    .replace(/(<meta (?:property|name)="(?:og:title|twitter:title)" content=")[^"]*"/g, (m, a) => a + esc(title) + '"')
    .replace(/(<meta (?:property|name)="(?:og:image|twitter:image)" content=")[^"]*"/g, (m, a) => a + img + '"')
    .replace(/(<meta property="og:image:alt" content=")[^"]*"/, (m, a) => a + esc(alt) + '"');
  x = must(x, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (m, j) => `<script type="application/ld+json">${JSON.stringify(ld(JSON.parse(j)))}</script>`, "structured data");
  return must(x, /<\/head>/, () => HEAD + "</head>", "head");
}

/* the rings page, made from a ring's page (the same header, menu and footer) */
function listPage(x, he) {
  const up = upOf(x), { t, s, site, a, set, theme } = tools(he, up);
  x = x.split("jewellery/icon-diamond-ring/").join("jewellery/rings/").replace(/&(?:amp;)?piece=ring(?=#concierge)/g, "");
  const url = `${CANON}${he ? "/he" : ""}/jewellery/rings/`;
  x = head(x, { title: t(W.title), d: t(W.lead), img: `${LIVE}p73/g/icon-w-34-1254.webp`, alt: "SILAVU ICON, " + t(VIEW["34"]), ld: () => ({ "@context": "https://schema.org", "@graph": [
    { "@type": "CollectionPage", "@id": url, url, name: t(W.title), description: t(W.lead), inLanguage: he ? "he" : "en-US", isPartOf: { "@id": CANON + "/#website" }, publisher: { "@id": CANON + "/#organization" }, breadcrumb: { "@id": url + "#breadcrumb" },
      mainEntity: { "@type": "ItemList", numberOfItems: GOLD_RINGS.length, itemListElement: GOLD_RINGS.map((r, i) => ({ "@type": "ListItem", position: i + 1, url: `${CANON}${he ? "/he" : ""}/jewellery/${r.slug}/`, name: `SILAVU ${r.name} · ${t(r.kind)}` })) } },
    { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: [["SILAVU", he ? "/he/" : "/"], [t(W.jew), (he ? "/he" : "") + "/jewellery/"], [t(W.rings), (he ? "/he" : "") + "/jewellery/rings/"]].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: CANON + p })) }] }) });
  x = x.replace(/<meta property="og:type" content="product">/, '<meta property="og:type" content="website">');
  const view = `${site}?for=viewing#concierge`, cards = GOLD_RINGS.map((r, i) => card(r, i, he, up));
  cards.splice(2, 0, `<li class="ed"><img src="${up}p73/g/hero-900.webp" srcset="${up}p73/g/hero-900.webp 900w, ${up}p73/g/hero-1254.webp 1254w" sizes="(min-width: 1101px) 45vw, 100vw" alt="" width="1254" height="1254" loading="lazy" decoding="async"><div>${s(W.muse, "h2")}<a class="bt" href="${site}jewellery/muse-marquise-diamond-ring/#rose" ${de(W.disc)}>${esc(t(W.disc))}</a></div></li>`);
  cards.push(`<li class="c mk"><a class="ph" href="${view}" tabindex="-1" aria-hidden="true"><svg viewBox="0 0 875 1000"><use href="#symb"/></svg>${s(W.mk)}</a>${s(W.mkn, "h2", "nm")}<p class="go"><a class="bt k" href="${view}" ${de(W.book)}>${esc(t(W.book))}</a></p></li>`);
  const main = `<main class="rg" id="main">
<section class="in g"><nav class="cr" aria-label="Breadcrumb"><a href="${site}">SILAVU</a><i></i><a href="${site}jewellery/" ${de(W.jew)}>${esc(t(W.jew))}</a><i></i>${s(W.rings, "b")}</nav>${hd(L("SILAVU <em>Rings</em>", "טבעות <em>SILAVU</em>"), he, "")}${s(W.lead, "p")}</section>
<div class="fbar g"><div><button type="button" class="fb" data-rgopen aria-haspopup="dialog">${s(W.filter)}${IC.filter}<em hidden></em></button><div class="be"><span class="ct" aria-live="polite"><span class="rgn">${GOLD_RINGS.length}</span> ${s(L("ring", "טבעת"), "span", "c1").replace("<span", "<span hidden")}${s(L("rings", "טבעות"), "span", "c2")}</span>${theme}</div></div></div>
<ul class="gr g">${cards.join("\n")}</ul>
<nav class="mb" ${a(W.rings)}><button type="button" data-rgmenu>${IC.menu}${s(W.menu)}</button><button type="button" data-rgopen aria-haspopup="dialog">${IC.filter}${s(W.filter)}</button><a href="https://wa.me/972534308866" target="_blank" rel="noopener noreferrer" class="rgwa">${IC.wa}<span>WhatsApp</span></a><a href="${view}">${IC.cal}${s(W.viewing)}</a></nav>
</main>
<div class="rgs" role="dialog" aria-modal="true" aria-hidden="true" ${a(W.filter)}><div class="pn"><div class="hh">${s(W.filter)}<button type="button" class="x" data-close ${a(W.close)}>${IC.x}</button></div>
${s(W.gold, "h3")}${GOLD.map(([g, n]) => `<button type="button" class="op1" data-k="gold" data-v="${g}" aria-pressed="false"><i class="d ${g}"></i>${s(n)}${IC.tick}</button>`).join("")}
${s(W.stone, "h3")}${STONE.map(([k, n]) => `<button type="button" class="op1" data-k="stone" data-v="${k}" aria-pressed="false">${s(n)}<small>${GOLD_RINGS.filter((r) => r.stone === k).length}</small>${IC.tick}</button>`).join("")}
<div class="ff"><button type="button" class="cl" ${de(W.clear)}>${esc(t(W.clear))}</button><button type="button" class="sw1" data-close ${de(W.show)}>${esc(t(W.show))}</button></div></div></div>
`;
  x = must(x, /<main\b[\s\S]*?<\/main>\s*<div class="ppbox"[\s\S]*?<\/div>\s*<div class="pp69bar"[\s\S]*?<\/a><\/div>/, () => main, "the list's main");
  x = must(x, /<body class="/, '<body class="rgp rgl ', "body");
  return must(x, /<\/body>/, () => `<script id="rg73js">${JS_LIST}</script></body>`, "script");
}

/* a ring's page: its own facts, the new photographs, the gold */
function ringPage(x, r, he) {
  const up = upOf(x), { t, s, site, a, set, theme, golds } = tools(he, up), views = r.views || V5, d2 = t(r.desc) + (he ? " מחיר לפי בקשה." : " Price on request."), url = `${CANON}${he ? "/he" : ""}/jewellery/${r.slug}/`;
  const old = (x.match(/<main\b[\s\S]*?<\/main>/) || [])[0]; if (!old) throw new Error("test73 gold: main of " + r.id);
  const get = (re, what) => { const m = old.match(re); if (!m) throw new Error(`test73 gold: ${what} of ${r.id}`); return m; };
  const rows = (c) => [...get(c, "facts")[1].matchAll(/<div><dt data-en="([^"]*)"[^>]*>[\s\S]*?<\/dd><\/div>/g)].map((m) => [m[1], m[0]]);
  const key = rows(/<dl class="ppkey">([\s\S]*?)<\/dl>/), spec = rows(/<section class="ppspec"[\s\S]*?<dl>([\s\S]*?)<\/dl>/), of = (l, re) => l.filter(([k]) => re.test(k)).map((e) => e[1]);
  const metal = L("Metal", "מתכת");
  const facts = [...of(key, /^(Diamonds?|Stones?)$/), `<div><dt ${de(metal)}>${esc(t(metal))}</dt><dd>${golds(true)}</dd></div>`, ...of(spec, /^(?!(?:Metal|Stones?|Price)$)/), ...of(key, /^Availability$/), ...of(spec, /^Price$/)].join("");
  const kind = s(r.kind, "p", "d1"), cta = get(/<div class="cca pp69a" id="ppcta">[\s\S]*?<span class="sh69ok"[^>]*><\/span><\/div>\s*<\/div>/, "inquiry")[0], alt = get(/<p class="pp69alt">[\s\S]*?<\/p>/, "viewing")[0], note = get(/<p class="ppnote"[\s\S]*?<\/p>/, "note")[0];
  let story = (old.match(/<section class="ppstory"[\s\S]*?(<p data-en=[\s\S]*?<\/p>)\s*<\/section>/) || [])[1] || "";
  for (const [f, to] of r.story || []) { if (story && !story.includes(f)) throw new Error(`test73 gold: story of ${r.id}: ${f}`); story = story.split(f).join(to); }
  const al = (v) => L(`SILAVU ${r.name}, ${VIEW[v].en}`, `SILAVU ${r.name}, ${VIEW[v].he}`), n = views.length + (r.film ? 1 : 0), odd = n % 2;
  const slides = views.map((v, i) => `<li class="sl${odd && i === n - 1 ? " wide" : ""}" data-v="${v}"><button type="button" ${a(W.enlarge)}><img ${set(r.id, "w", v)} sizes="(min-width: 861px) 30vw, 100vw" width="1254" height="1254" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async" alt="${esc(t(al(v)))}" data-alt-he="${esc(al(v).he)}"></button></li>`);
  if (r.film) { const g = GOLD.find((q) => q[0] === r.film[2])[1], cap = L(`Film, in ${g.en.toLowerCase()}`, `סרט, ב${g.he}`); slides.push(`<li class="sl film${odd ? " wide" : ""}"><video muted loop playsinline preload="none" poster="${up}${r.film[1]}" data-src="${up}${r.film[0]}" data-src-sm="${up}${r.film[3] || r.film[0]}" aria-label="SILAVU ${r.name}"></video>${s(cap)}</li>`); }
  const pill = s(W.gold, "b");
  const main = `<main class="rg" id="main" data-g="w" data-sel="${r.sel || r.id}" data-p="${up}p73/g/${r.id}-">
<div class="pg g"><div><ul class="gal" tabindex="0" aria-label="SILAVU ${r.name}">${slides.join("")}</ul><div class="dots">${slides.map((_, i) => `<button type="button" data-i="${i}" aria-label="${i + 1}"${i ? "" : ' class="cur"'}><i></i></button>`).join("")}</div></div>
<div class="nf"><div class="cx"><nav class="cr" aria-label="Breadcrumb"><a href="${site}">SILAVU</a><i></i><a href="${site}jewellery/rings/" ${de(W.rings)}>${esc(t(W.rings))}</a><i></i><b>${r.name}</b></nav>${theme}</div>
${kind}${hd(L(`SILAVU <em>${r.name}</em>`, `SILAVU <em>${r.name}</em>`), he, ' id="pn"')}${s(r.desc, "p", "d2")}
<div class="gd"><p>${pill} · <span aria-live="polite">${golds()}</span></p><div class="g3" role="group" ${a(W.gold)}>${GOLD.map(([g, q]) => `<button type="button" data-m="${g}" aria-pressed="${g === "w"}"><i class="${g}"></i>${s(q)}</button>`).join("")}</div></div>
<dl class="sp">${facts}</dl>
${cta.replace(/<\/a><a class="rs73"/, () => `</a>${alt}<a class="rs73"`)}
${note}</div></div>
${story ? `<section class="st g"><svg viewBox="0 0 875 1000" aria-hidden="true"><use href="#symb"/></svg>${story}</section>` : ""}
<section class="mo g">${s(W.more, "h2")}<ul>${GOLD_RINGS.filter((q) => q !== r).map((q, i) => card(q, i, he, up, true)).join("")}</ul><p class="go"><a class="bt k" href="${site}jewellery/rings/" ${de(W.all)}>${esc(t(W.all))}</a></p></section>
</main>`;
  if (!main.includes('class="pp69alt"')) throw new Error("test73 gold: private viewing of " + r.id);
  const img = `${LIVE}p73/g/${r.id}-w-34-1254.webp`;
  x = head(x, { title: (x.match(/<title>([^<]*)<\/title>/) || [])[1].replace(/&amp;/g, "&"), d: d2, img, alt: t(al("34")), ld: (j) => { const p = j["@graph"].find((e) => e["@type"] === "Product");
    p.image = views.map((v) => `${LIVE}p73/g/${r.id}-w-${v}-1254.webp`); p.description = t(r.desc); p.material = he ? "זהב לבן, צהוב או ורוד 18K" : "18K white, yellow or rose gold";
    const crumbs = j["@graph"].find((e) => e["@type"] === "BreadcrumbList"); if (crumbs && crumbs.itemListElement[2] && !crumbs.itemListElement[3]) { const l = crumbs.itemListElement, me = l.pop(); l.push({ "@type": "ListItem", position: 3, name: t(W.rings), item: `${CANON}${he ? "/he" : ""}/jewellery/rings/` }, { ...me, position: 4 }); }
    return j; } });
  x = x.replace(old, () => main);
  x = must(x, /(<button type="button" class="sh69b btn"[^>]*?)data-text="[^"]*" data-img="[^"]*"/, (m, b) => `${b}data-text="${esc(d2)}" data-img="${img}"`, "share");
  x = must(x, /<body class="/, '<body class="rgp ', "body");
  x = must(x, /<\/body>/, () => `<script id="rg73js">${JS_RING}</script></body>`, "script");
  const m = x.slice(x.indexOf("<main"), x.indexOf("</main>"));
  if (/18K (?:yellow|rose|white)-gold|זהב צהוב 18K, ש|מזהב (?:צהוב|לבן|ורוד)/.test(m)) throw new Error("test73 gold: one gold still named on " + r.id);
  return x;
}

export function gold73(site) {
  for (const he of [false, true]) {
    const base = path.join(site, he ? "he" : "", "jewellery"), f = (s) => path.join(base, s, "index.html");
    fs.mkdirSync(path.join(base, "rings"), { recursive: true });
    fs.writeFileSync(f("rings"), listPage(fs.readFileSync(f("icon-diamond-ring"), "utf8"), he));
    for (const r of GOLD_RINGS) fs.writeFileSync(f(r.slug), ringPage(fs.readFileSync(f(r.slug), "utf8"), r, he));
    /* the catalogue's cards keep their photographs; each opens its ring in the gold it shows */
    const cf = path.join(base, "index.html"); let c = fs.readFileSync(cf, "utf8"); const cut = c.indexOf("<main"), to = c.indexOf("</main>"); let m = c.slice(cut, to);
    for (const r of GOLD_RINGS) if (r.was !== "w") m = m.split(`jewellery/${r.slug}/"`).join(`jewellery/${r.slug}/#${r.was === "y" ? "yellow" : "rose"}"`);
    fs.writeFileSync(cf, c.slice(0, cut) + m + c.slice(to));
  }
  console.log(`test73: the rings page and ${GOLD_RINGS.length} ring pages in three golds, English and Hebrew; the Arabic follows`);
}
/* every "Rings" of the menus leads to the rings page */
export const goldLinks = (x) => x.replace(/(test73\/(?:he\/)?jewellery\/)\?c=rings(?=")/g, "$1rings/");
