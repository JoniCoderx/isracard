/* test73: the About page, as one campaign (the owner, 23 Dec 2026): the house, the vision, a word from the founder, the
   making, the two cities, and the way on to the collections. Black and white until the making, where the gold brings the
   colour in. Facts are only those the site already stated (made in Dubai by hand; seen in private in Dubai and Tel Aviv).
   The founder is not named and their face is not shown. Pictures: public/p73/about/README.txt. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const SIG = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "signature.svg"), "utf8");
const L = (en, he) => ({ en, he });
const COL = [["icon", "ICON"], ["duet", "DUET"], ["tria", "TRIA"], ["sillage", "SILLAGE"], ["eclipse", "ÉCLIPSE"]];
const W = {
  h1: L("The House of", "הבית של"), lead: L("A single line folds back on itself to form the SILAVU knot.", "קו אחד מתקפל וחוזר אל עצמו ויוצר את הקשר של SILAVU."),
  house: L("A figure walks along the crest of a dune, black silk in the wind", "דמות על קו הרכס של דיונה, משי שחור ברוח"),
  v: L("Some things are meant to be kept forever.", "יש דברים שנועדו להישמר לתמיד."), v2: L("We consider how each piece sits on the body and how the stones catch the light as you move.", "אנחנו בוחנים איך כל תכשיט מונח על הגוף ואיך האבנים תופסות את האור בתנועה."),
  f: L("From the founder", "מאת המייסד"), q1: L("SILAVU began with something deeply personal.", "SILAVU התחיל ממשהו אישי מאוד."), q2: L("A name, a vision, and a desire to create something that would outlive me.", "שם, חזון, ורצון ליצור משהו שיישאר גם אחריי."),
  fa: L("The founder of SILAVU in a dark suit, high above Dubai", "מייסד SILAVU בחליפה כהה, מעל דובאי"),
  m: L("The art of making", "אמנות היצירה"), m2: L("SILAVU designs are brought to life by skilled artisans in Dubai, combining precise production with careful hand-finishing.", "עיצובי SILAVU קמים לחיים בידי בעלי מלאכה מיומנים בדובאי, בשילוב של ייצור מדויק וגימור קפדני בעבודת יד."),
  m3: L("A pencil draws the ICON ring on paper", "עיפרון מצייר את טבעת ICON על נייר"), m4: L("A line of diamonds on the wrist, close", "שורת יהלומים על פרק היד, מקרוב"), m5: L("The ICON pendant on the skin, close", "תליון ICON על העור, מקרוב"),
  dubai: L("Dubai", "דובאי"), ta: L("Tel Aviv", "תל אביב"), c1: L("Where our jewelry is made, by hand.", "כאן התכשיטים שלנו נוצרים, בעבודת יד."), c2: L("Where we also meet you in private, by appointment.", "גם כאן אנחנו נפגשים אתכם, בפגישה פרטית ובתיאום מראש."),
  da: L("The Dubai skyline at night, mirrored in the water", "קו הרקיע של דובאי בלילה, משתקף במים"), ta2: L("The round balconies of a White City building in Tel Aviv", "המרפסות העגולות של בניין בעיר הלבנה בתל אביב"),
  d: L("Discover SILAVU", "להכיר את SILAVU"), d2: L("Book a private viewing", "קביעת פגישה פרטית"), still: L("Pause the films", "עצירת הסרטים"),
};
export const isAbout = (x) => /<section class="open" aria-labelledby="ah">/.test(x) && /<section class="vision"/.test(x);

export function about73(x, { lang, R }) {
  const he = lang === "he", t = (w) => he ? w.he : w.en, de = (w) => `data-en="${w.en}" data-he="${w.he}"`, s = (w, tag = "p", c = "") => `<${tag}${c ? ` class="${c}"` : ""} ${de(w)}>${t(w)}</${tag}>`;
  const site = `${R}test73/${he ? "he/" : ""}`, P = `${R}p73/about/`;
  const img = (n, a, b, w, h, sizes, alt, lazy = 1) => `<img src="${P}${n}-${a}.webp" srcset="${P}${n}-${b}.webp ${b}w, ${P}${n}-${a}.webp ${a}w" sizes="${sizes}" width="${w}" height="${h}" alt="${t(alt)}" data-alt-en="${alt.en}" data-alt-he="${alt.he}"${lazy ? ' loading="lazy"' : ""} decoding="async">`;
  const main = `<main class="ab">
<section class="ab1" aria-labelledby="ah"><div class="abf"><picture><source media="(max-width:760px)" srcset="${P}house-m.webp" width="720" height="1280"><img src="${P}house-d.webp" width="1920" height="1080" alt="${t(W.house)}" data-alt-en="${W.house.en}" data-alt-he="${W.house.he}" fetchpriority="high"></picture><video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-d="${P}house-d.mp4" data-m="${P}house-m.mp4"></video></div>
<div class="abh"><h1 id="ah"><span ${de(W.h1)}>${t(W.h1)}</span> <b dir="ltr">SILAVU</b></h1>${s(W.lead)}</div>
<button type="button" class="abp" aria-pressed="false" hidden aria-label="${t(W.still)}" data-aria-en="${W.still.en}" data-aria-he="${W.still.he}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p" d="M9 6v12M15 6v12"/><path class="q" d="M9 6l9 6-9 6z"/></svg></button></section>
<section class="ab2" aria-labelledby="avh">${s(W.v, "h2", "").replace("<h2", '<h2 id="avh"')}${s(W.v2)}</section>
<section class="ab3" aria-labelledby="afh"><figure class="abr">${img("founder", 1040, 640, 1040, 1300, "(max-width:860px) 100vw, 46vw", W.fa)}</figure>
<div class="abl"><h2 id="afh" ${de(W.f)}>${t(W.f)}</h2><blockquote>${s(W.q1)}${s(W.q2)}</blockquote><div class="abs">${SIG}</div></div></section>
<section class="ab4" aria-labelledby="amh"><figure class="abr abk"><img src="${R}noir42/05-atelier-1120.webp" srcset="${R}noir42/05-atelier-640.webp 640w, ${R}noir42/05-atelier-1120.webp 1120w" sizes="(max-width:860px) 100vw, 46vw" width="1120" height="1400" alt="${t(W.m3)}" data-alt-en="${W.m3.en}" data-alt-he="${W.m3.he}" loading="lazy" decoding="async"><video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-d="${R}noir47/05-atelier-856.mp4" data-m="${R}noir47/05-atelier-856.mp4"></video></figure>
<div class="abm"><h2 id="amh" ${de(W.m)}>${t(W.m)}</h2>${s(W.m2)}</div>
<figure class="abr abn">${img("stones", 1100, 640, 1100, 1100, "(max-width:860px) 62vw, 30vw", W.m4)}</figure><figure class="abr abo">${img("pendant", 1100, 640, 1100, 1100, "(max-width:860px) 46vw, 20vw", W.m5)}</figure></section>
<section class="ab5"><article>${img("dubai", 1200, 720, 1200, 1200, "(max-width:860px) 100vw, 50vw", W.da)}<div>${s(W.dubai, "h2")}${s(W.c1)}</div></article><article>${img("telaviv", 1200, 720, 1200, 1126, "(max-width:860px) 100vw, 50vw", W.ta2)}<div>${s(W.ta, "h2")}${s(W.c2)}</div></article></section>
<section class="ab6" aria-labelledby="adh"><h2 id="adh" ${de(W.d)}>${t(W.d)}</h2><ul>${COL.map(([k, n]) => `<li><a id="ab-${k}" href="${site}jewellery/?collection=${k}"><img src="${R}p73/art/${k}-m.webp" width="1080" height="1296" alt="" loading="lazy" decoding="async"><span dir="ltr">${n}</span></a></li>`).join("")}</ul>
<a class="abv" href="${site}?for=viewing#concierge"><span ${de(W.d2)}>${t(W.d2)}</span><svg viewBox="0 0 22 10" aria-hidden="true"><path d="M0 5h21M16.5 .8 21 5l-4.5 4.2"/></svg></a></section>
</main>`;
  const once = (re, to, what) => { if (!re.test(x)) throw new Error("test73: about: " + what); x = x.replace(re, () => to); };
  once(/<main>[\s\S]*?<\/main>/, main, "main");
  once(/<link rel="preload" as="image" href="[^"]*ring-worn-1254\.jpg"[^>]*>/, `<link rel="preload" as="image" href="${P}house-d.webp" media="(min-width:761px)" fetchpriority="high"><link rel="preload" as="image" href="${P}house-m.webp" media="(max-width:760px)" fetchpriority="high">`, "preload");
  once(/<script>\/\* \/[^*]*about\/: each section[\s\S]*?<\/script>/, `<script id="ab73js">${JS}</script>`, "script");
  once(/<\/head>/, `<style id="ab73">${CSS.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n+/g, "")}</style></head>`, "head");
  return x;
}

const JS = `(function(){var A=[].slice.call(document.querySelectorAll(".ab video")),b=document.querySelector(".abp"),stop=false,rm=matchMedia("(prefers-reduced-motion:reduce)"),c=navigator.connection;
if(!A.length||rm.matches||(c&&c.saveData)||!window.IntersectionObserver)return;b.hidden=false;
A.forEach(function(v){v.addEventListener("playing",function(){v.classList.add("ok")})});
function play(v){var p=v.play();if(p)p.catch(function(){})}
new IntersectionObserver(function(){},{});var O=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;v.seen=e.isIntersecting;if(!v.seen){v.pause();return}if(!v.getAttribute("src")){v.muted=true;v.src=v.getAttribute(matchMedia("(max-width:760px)").matches?"data-m":"data-d")}if(!stop)play(v)})},{rootMargin:"30% 0px"});
A.forEach(function(v){O.observe(v)});
b.addEventListener("click",function(){stop=!stop;b.setAttribute("aria-pressed",String(stop));A.forEach(function(v){if(stop)v.pause();else if(v.seen)play(v)})})})();`.replace("new IntersectionObserver(function(){},{});", "");

const CSS = `
.ab{--ab-ink:#f4efe6;--ab-soft:#cfc6b6;--ab-pad:max(20px,5vw);display:block;color:var(--ab-ink);background:#050505;font-family:Jost,Assistant,sans-serif;font-weight:300}
.ab h1,.ab h2,.ab p,.ab figure,.ab ul,.ab blockquote{margin:0;padding:0}
.ab h1,.ab h2{font-family:inherit;font-weight:300;letter-spacing:0;text-transform:none;color:var(--ab-ink);text-wrap:balance}
.ab img,.ab video{display:block}
.ab1{position:relative;height:calc(100svh - 78px);min-height:540px;overflow:hidden;overflow:clip;view-timeline:--ab1 block}
.abf,.abf img,.abf video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ab video{opacity:0;transition:opacity .8s ease}.ab video.ok{opacity:1}
.ab1:after{content:"";position:absolute;inset:40% 0 0;background:linear-gradient(transparent,rgba(5,5,5,.55) 55%,#050505);pointer-events:none}
.abh{position:absolute;z-index:1;inset-inline:var(--ab-pad);bottom:clamp(56px,10svh,110px);display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px 48px}
.ab .abh h1{font-size:clamp(46px,8.2vw,148px);line-height:.98}
.abh b{font-weight:300;letter-spacing:.06em}html[dir=rtl] .abh b{text-align:right}
html[lang=ar] .ab .abh h1{line-height:1.2}
.abh p{max-width:25ch;font-size:clamp(18px,1.5vw,23px);line-height:1.45;color:var(--ab-ink)}
.abp{position:absolute;z-index:2;inset-inline-end:14px;bottom:8px;width:44px;height:44px;padding:0;border:0;background:none;color:#f6f0e4;opacity:.7;cursor:pointer}.abp:hover{opacity:1}
.abp svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linejoin:round;vertical-align:middle}.abp .q,.abp[aria-pressed=true] .p{display:none}.abp[aria-pressed=true] .q{display:inline}
.ab2{padding:clamp(120px,21vh,240px) var(--ab-pad);text-align:center;view-timeline:--ab2 block}
.ab .ab2 h2{max-width:17ch;margin-inline:auto;font-size:clamp(40px,6.4vw,112px);line-height:1.08}
.ab2 p{max-width:44ch;margin:clamp(28px,4vh,48px) auto 0;font-size:clamp(18px,1.45vw,22px);line-height:1.6;color:var(--ab-soft)}
.abr{position:relative;overflow:hidden;overflow:clip;background:#0b0a0a;view-timeline:--abr block}
.abr img,.abr video{width:100%;height:100%;object-fit:cover}
.abr video{position:absolute;inset:0}
.ab3{display:grid;grid-template-columns:minmax(0,46fr) minmax(0,54fr);align-items:center;gap:clamp(36px,7vw,130px);padding-inline-end:var(--ab-pad)}
.ab3 .abr{aspect-ratio:4/5;max-height:1040px;width:100%}
.ab .abl h2{font-size:clamp(17px,1.3vw,20px);line-height:1.4;color:#d8c39a}
.abl blockquote{border:0}.abl blockquote p{text-wrap:balance}.ab .abv span{color:#17120a;font-weight:400}
.abl blockquote p{margin-top:clamp(20px,2.4vw,34px);max-width:21ch;font-size:clamp(28px,3.1vw,54px);line-height:1.24;color:var(--ab-ink);font-style:normal}
.abl blockquote p+p{max-width:32ch;font-size:clamp(20px,1.75vw,28px);line-height:1.5;color:var(--ab-soft)}
.abs{margin-top:clamp(30px,4vw,56px);width:min(230px,56vw)}
.abs svg{display:block;width:100%;height:auto;overflow:visible}
.abs path{fill:none;stroke:#e9dcc0;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
.ab4{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:clamp(16px,2vw,34px);padding:clamp(110px,17vh,200px) var(--ab-pad) 0}
.abm{grid-column:1/6;grid-row:1;align-self:end;padding-bottom:clamp(36px,5vw,84px)}
.ab .abm h2{font-size:clamp(40px,5vw,86px);line-height:1.05}
.abm p{margin-top:24px;max-width:38ch;font-size:clamp(18px,1.4vw,21px);line-height:1.6;color:var(--ab-soft)}
.abk{grid-column:7/13;grid-row:1/3;aspect-ratio:4/5;align-self:start}
.abn{grid-column:1/4;grid-row:2;aspect-ratio:4/5;align-self:end}
.abo{grid-column:4/6;grid-row:2;aspect-ratio:4/5;align-self:end}
.ab5{display:grid;grid-template-columns:1fr 1fr;margin-top:clamp(110px,17vh,200px)}
.ab5 article{position:relative;overflow:hidden;overflow:clip;height:min(100svh,62vw);min-height:460px;view-timeline:--abr block}
.ab5 img{width:100%;height:100%;object-fit:cover}
.ab5 article:after{content:"";position:absolute;inset:45% 0 0;background:linear-gradient(transparent,rgba(5,5,5,.86));pointer-events:none}
.ab5 div{position:absolute;z-index:1;inset-inline:var(--ab-pad);bottom:clamp(30px,5vw,72px)}
.ab .ab5 h2{font-size:clamp(44px,6vw,108px);line-height:1}
.ab5 p{margin-top:16px;max-width:30ch;font-size:clamp(17px,1.35vw,21px);line-height:1.5;color:var(--ab-ink)}
.ab6{padding:clamp(110px,17vh,200px) 0 clamp(100px,15vh,170px);text-align:center}
.ab .ab6 h2{padding-inline:var(--ab-pad);font-size:clamp(40px,5vw,86px);line-height:1.05}
.ab6 ul{list-style:none;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px;margin-top:clamp(36px,5vw,72px)}
.ab6 li{list-style:none;margin:0;padding:0}
.ab6 li a{position:relative;display:block;aspect-ratio:3/5;overflow:hidden;color:#f6f0e4;text-decoration:none}
.ab6 li img{width:100%;height:100%;object-fit:cover;transition:transform .9s cubic-bezier(.2,.8,.2,1)}
.ab6 li a:after{content:"";position:absolute;inset:55% 0 0;background:linear-gradient(transparent,rgba(5,5,5,.8))}
.ab6 li span{position:absolute;z-index:1;inset-inline:0;bottom:26px;font-size:clamp(20px,2vw,34px);letter-spacing:.14em;padding-left:.14em}
@media(hover:hover){.ab6 li a:hover img{transform:scale(1.04)}}
.abv{display:inline-flex;align-items:center;gap:16px;min-height:54px;margin-top:clamp(40px,5vw,72px);padding:0 34px;border-radius:999px;background:linear-gradient(100deg,#f3e3c0,#d9b67c);color:#17120a;font-size:16px;text-decoration:none;transition:transform .12s ease}
.abv:active{transform:scale(.97)}
.abv svg{width:22px;height:10px;fill:none;stroke:currentColor;stroke-width:1.1}html[dir=rtl] .abv svg{transform:scaleX(-1)}
.ab a:focus-visible,.ab button:focus-visible{outline:2px solid #e9cf98;outline-offset:3px}
@media(max-width:860px){
.ab1{height:calc(100svh - 60px)}.abh{display:block;bottom:60px}.ab .abh h1{font-size:clamp(44px,14.4vw,76px)}.abh b{display:block}.abh p{margin-top:18px;max-width:27ch}
.ab2{padding-block:112px}
.ab3{display:block;padding:0}.ab3 .abr{aspect-ratio:4/5}.abl{padding:44px 20px 0}
.ab4{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));padding:112px 0 0;column-gap:0}
.abm{grid-column:1/-1;grid-row:1;padding:0 20px 36px}.abk{grid-column:1/-1;grid-row:2}
.abn{grid-column:1/5;grid-row:3;aspect-ratio:1;margin-top:3px}.abo{grid-column:5/7;grid-row:3;margin:3px 0 0 3px;aspect-ratio:auto;align-self:stretch}html[dir=rtl] .abo{margin:3px 3px 0 0}
.ab5{display:block;margin-top:3px}.ab5 article{height:112vw;min-height:0;margin-bottom:3px}.ab5 div{inset-inline:20px;bottom:30px}
.ab6{padding-top:104px}
.ab6 ul{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:20px;padding-inline:20px;gap:10px;scrollbar-width:none}.ab6 ul::-webkit-scrollbar{display:none}
.ab6 li{flex:0 0 68vw;scroll-snap-align:start}.ab6 li a{aspect-ratio:3/4;border-radius:16px}.ab6 li span{font-size:26px}}
/* the scroll moves the pictures inside their frames; everything is readable without it */
@supports (animation-timeline:view()){@media(prefers-reduced-motion:no-preference){
.abf{animation:abz linear both;animation-timeline:--ab1;animation-range:exit 0% exit 100%}
.abh{animation:abu linear both;animation-timeline:--ab1;animation-range:exit 0% exit 80%}
.ab2 h2{animation:abl linear both;animation-timeline:--ab2;animation-range:entry 20% cover 45%}
.abr img,.abr video,.ab5 article img{animation:abm linear both;animation-timeline:--abr}}}
@keyframes abz{to{transform:scale(1.12)}}
@keyframes abu{to{transform:translateY(-70px);opacity:0}}
@keyframes abl{from{color:#6f685c}to{color:#f4efe6}}
@keyframes abm{from{transform:scale(1.14) translateY(-4%)}to{transform:scale(1.14) translateY(4%)}}
`;
