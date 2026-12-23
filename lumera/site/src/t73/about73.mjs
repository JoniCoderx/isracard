/* test73: the About page as one stage (the owner, 23 Dec 2026: a show, smooth, the words written, buttons, hover). Six full
   screens held in place while the scroll plays them into each other; words come letter by letter out of gold dust (dust73.mjs);
   then the five collections on white. Only transforms and fades, tied to the scroll by the browser (ViewTimeline) or, where it
   lacks that, by one frame callback. Reduced motion: the six scenes simply follow each other, written out.
   Facts are only those the site already stated. The founder is a silhouette and is not named. Pictures: public/p73/about/README.txt */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const SIG = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "signature.svg"), "utf8");
import { DUST } from "./dust73.mjs";
const L = (en, he) => ({ en, he });
const COL = [["icon", "ICON"], ["duet", "DUET"], ["tria", "TRIA"], ["sillage", "SILLAGE"], ["eclipse", "ÉCLIPSE"]];
const W = {
  h1: L("The House of", "הבית של"), lead: L("A single line folds back on itself to form the SILAVU knot.", "קו אחד מתקפל וחוזר אל עצמו ויוצר את הקשר של SILAVU."),
  house: L("A figure on the crest of a dune, black silk in the wind", "דמות על קו הרכס של דיונה, משי שחור ברוח"),
  v: L("Some things are meant to be kept forever.", "יש דברים שנועדו להישמר לתמיד."), va: L("A face in the last light, a fine diamond necklace", "פנים באור האחרון, שרשרת יהלומים עדינה"),
  f: L("From the founder", "מאת המייסד"), q1: L("SILAVU began with something deeply personal.", "SILAVU התחיל ממשהו אישי מאוד."), q2: L("A name, a vision, and a desire to create something that would outlive me.", "שם, חזון, ורצון ליצור משהו שיישאר גם אחריי."),
  fa: L("The founder of SILAVU in silhouette at a window high above Dubai", "מייסד SILAVU בצללית, מול חלון גבוה מעל דובאי"),
  m: L("The art of making", "אמנות היצירה"), m2: L("SILAVU designs are brought to life by skilled artisans in Dubai, combining precise production with careful hand-finishing.", "עיצובי SILAVU קמים לחיים בידי בעלי מלאכה מיומנים בדובאי, בשילוב של ייצור מדויק וגימור קפדני בעבודת יד."),
  m3: L("A pencil draws the ICON ring on paper", "עיפרון מצייר את טבעת ICON על נייר"), m4: L("A line of diamonds on the wrist, close", "שורת יהלומים על פרק היד, מקרוב"),
  dubai: L("Dubai", "דובאי"), ta: L("Tel Aviv", "תל אביב"), c1: L("Where our jewelry is made, by hand.", "כאן התכשיטים שלנו נוצרים, בעבודת יד."), c2: L("Where we also meet you in private, by appointment.", "גם כאן אנחנו נפגשים אתכם, בפגישה פרטית ובתיאום מראש."),
  da: L("The Dubai skyline at night, mirrored in the water", "קו הרקיע של דובאי בלילה, משתקף במים"), ta2: L("The round balconies of a White City building in Tel Aviv", "המרפסות העגולות של בניין בעיר הלבנה בתל אביב"),
  d: L("Discover SILAVU", "להכיר את SILAVU"), d2: L("Book a private viewing", "קביעת פגישה פרטית"), still: L("Pause the films", "עצירת הסרטים"),
  b2: L("The ICON necklace", "לשרשרת ICON"), b4: L("Design your bracelet", "עצבו צמיד משלכם"),
};
export const isAbout = (x) => /<section class="open" aria-labelledby="ah">/.test(x) && /<section class="vision"/.test(x);

export function about73(x, { lang, R }) {
  const he = lang === "he", t = (w) => he ? w.he : w.en, de = (w) => `data-en="${w.en}" data-he="${w.he}"`, s = (w, tag = "p", c = "") => `<${tag}${c ? ` class="${c}"` : ""} ${de(w)}>${t(w)}</${tag}>`;
  const site = `${R}test73/${he ? "he/" : ""}`, P = `${R}p73/about/`;
  /* one picture, or one film over its first frame: d wide, m upright */
  const lean = { house: 14, face: 16, city: 6, dubai: 10, telaviv: 14, wrist: 10 };
  const pic = (n, alt, first, film) => `<div class="abf"><div class="abmx" data-z="${lean[n]}"><picture><source media="(max-width:760px)" srcset="${P}${n}-m.webp" width="810" height="1440"><img src="${P}${n}-d.webp" width="1920" height="1080" alt="${t(alt)}" data-alt-en="${alt.en}" data-alt-he="${alt.he}" ${first ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>${film ? `<video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-d="${P}${n}-d" data-m="${P}${n}-m"></video>` : ""}</div></div>`;
  const go = (href, w, id) => `<a class="abg" id="${id}" href="${href}"><span ${de(w)}>${t(w)}</span></a>`;
  const sc = (k, id, media, words) => `<section class="sc ${k}" data-k="${k}" aria-labelledby="${id}"><div class="scm">${k === "s2" ? `<div class="abfd">${media}<div class="abshd"></div></div>` : media + '<div class="abshd"></div>'}</div><div class="abtx">${words}</div></section>`;
  const door = (n, side) => `<div class="dr ${side}"><picture><source media="(max-width:760px)" srcset="${P}${n}-m.webp"><img src="${P}${n}-d.webp" alt="" loading="lazy" decoding="async"></picture></div>`;
  const main = `<main class="ab"><div class="stage"><div class="pin">
${sc("s1", "ah", pic("house", W.house, 1, 1), `<h1 id="ah" data-w><span ${de(W.h1)}>${t(W.h1)}</span> <b dir="ltr">SILAVU</b></h1>${s(W.lead)}`)}
${sc("s2", "avh", pic("face", W.va, 0, 1), `<h2 id="avh" data-w><span ${de(W.v)}>${t(W.v)}</span></h2>${go(`${site}jewellery/icon-diamond-necklace/`, W.b2, "ab-necklace")}`)}
${sc("s3", "afh", `${pic("city", W.fa).replace('class="abf"', 'class="abf far"')}<div class="abf near"><div class="abmx" data-z="24"><picture><source media="(max-width:760px)" srcset="${P}figure-m.webp"><img src="${P}figure-d.webp" alt="" loading="lazy" decoding="async"></picture></div></div>`, `<h2 id="afh" class="sm" ${de(W.f)}>${t(W.f)}</h2><blockquote><p class="q" data-w><span ${de(W.q1)}>${t(W.q1)}</span></p>${s(W.q2)}</blockquote><div class="abs">${SIG}</div>`)}
${sc("s4", "amh", `<div class="abf abk"><img src="${P}sketch.webp" width="1440" height="1804" alt="${t(W.m3)}" data-alt-en="${W.m3.en}" data-alt-he="${W.m3.he}" loading="lazy" decoding="async"><video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-d="${P}sketch" data-m="${P}sketch"></video></div>${pic("wrist", W.m4, 0, 1).replace('class="abf"', 'class="abf abw"')}`, `<h2 id="amh" data-w><span ${de(W.m)}>${t(W.m)}</span></h2>${s(W.m2)}${go(`${site}design-your-tennis-bracelet/`, W.b4, "ab-design")}`)}
${sc("s5", "adb", `${pic("dubai", W.da).replace('class="abf"', 'class="abf whole"')}${door("dubai", "dl")}${door("dubai", "dq")}`, `<h2 id="adb" data-w><span ${de(W.dubai)}>${t(W.dubai)}</span></h2>${s(W.c1)}`)}
${sc("s6", "atv", pic("telaviv", W.ta2), `<h2 id="atv" data-w><span ${de(W.ta)}>${t(W.ta)}</span></h2>${s(W.c2)}${go(`${site}?for=viewing#concierge`, W.d2, "ab-view")}`)}
<div class="tint" aria-hidden="true"></div></div></div>
<section class="ab6" aria-labelledby="adh"><h2 id="adh" ${de(W.d)}>${t(W.d)}</h2><ul>${COL.map(([k, n]) => `<li><a id="ab-${k}" href="${site}jewellery/?collection=${k}"><img src="${R}p73/art/${k}-m.webp" width="1080" height="1296" alt="" loading="lazy" decoding="async"><video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-d="${R}p73/art/${k}-m" data-m="${R}p73/art/${k}-m"></video><span dir="ltr">${n}</span></a></li>`).join("")}</ul>
<a class="abg dk" href="${site}?for=viewing#concierge"><span ${de(W.d2)}>${t(W.d2)}</span></a></section>
<button type="button" class="abp" aria-pressed="false" hidden aria-label="${t(W.still)}" data-aria-en="${W.still.en}" data-aria-he="${W.still.he}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p" d="M9 6v12M15 6v12"/><path class="q" d="M9 6l9 6-9 6z"/></svg></button>
</main>`;
  const once = (re, to, what) => { if (!re.test(x)) throw new Error("test73: about: " + what); x = x.replace(re, () => to); };
  once(/<main>[\s\S]*?<\/main>/, main, "main");
  once(/<link rel="preload" as="image" href="[^"]*ring-worn-1254\.jpg"[^>]*>/, `<link rel="preload" as="image" href="${P}house-d.webp" media="(min-width:761px)" fetchpriority="high"><link rel="preload" as="image" href="${P}house-m.webp" media="(max-width:760px)" fetchpriority="high">`, "preload");
  once(/<script>\/\* \/[^*]*about\/: each section[\s\S]*?<\/script>/, `<script id="ab73js">${JS}</script>`, "script");
  once(/<\/head>/, `<style id="ab73">${CSS.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n+/g, "")}</style></head>`, "head");
  return x;
}

const JS = String.raw`(function(){var D=document,Q=function(s,b){return(b||D).querySelector(s)},A=function(s,b){return[].slice.call((b||D).querySelectorAll(s))};
var ab=Q(".ab"),stage=Q(".stage"),pin=Q(".pin"),rm=matchMedia("(prefers-reduced-motion:reduce)").matches,nc=navigator.connection,save=!!(nc&&nc.saveData),still=rm||save,stop=false,small=matchMedia("(max-width:760px)").matches,rtl=D.documentElement.dir==="rtl";
if(!ab||!stage||!window.IntersectionObserver||!Element.prototype.animate)return;
/* films: the finer file where the machine unpacks it by itself, the common one elsewhere */
var X=D.createElement("video").canPlayType('video/mp4; codecs="hvc1.2.4.L153.B0"')==="probably"?"-hevc":"";
function load(v){if(v.getAttribute("src"))return;var b=v.getAttribute(small?"data-m":"data-d");v.muted=true;v.preload="auto";v.addEventListener("playing",function(){v.classList.add("ok")});v.addEventListener("error",function(){if(/-hevc/.test(v.src)){v.src=b+".mp4";if(v.want&&!stop)run(v)}});v.src=b+X+".mp4"}
function run(v){var p=v.play();if(p)p.catch(function(){})}
function want(v,y){if(still)return;if(y&&!v.want){v.want=1;load(v);if(!stop)run(v)}else if(!y&&v.want){v.want=0;v.pause()}}
/* words, letter by letter (whole words in Arabic, whose letters are joined) */
A("[data-w]").forEach(function(h){var n=0,ar=D.documentElement.lang==="ar",name=h.textContent.replace(/\s+/g," ").trim();if(h.tagName==="P"){var c=D.createElement("span");c.className="abvh";c.textContent=name}else h.setAttribute("aria-label",name);
A("span,b",h).forEach(function(e){var t=e.textContent;["data-en","data-he"].forEach(function(z){e.removeAttribute(z)});e.setAttribute("aria-hidden","true");e.textContent="";t.split(/(\s+)/).forEach(function(w){if(!w)return;if(/^\s+$/.test(w)){e.appendChild(D.createTextNode(" "));return}var o=D.createElement("i");o.className="abwd";o.dir=/[A-Za-z\u00c0-\u024f]/.test(w)?"ltr":rtl?"rtl":"ltr";(ar?[w]:Array.from(w)).forEach(function(l){var i=D.createElement("i");i.className="abc1";i.style.setProperty("--i",n++);i.textContent=l;o.appendChild(i)});e.appendChild(o)})});if(c)h.insertBefore(c,h.firstChild)});
var sig=A(".abs path");sig.forEach(function(p){p.setAttribute("pathLength","1")});
${DUST}
var puff=still?function(){}:dust(pin,[1,.78,.42],Q(".tint"),function(){return stop});
/* the lines are written once their scene has arrived, each letter out of a little gold */
function write(s,y){if(s.on===y)return;s.on=y;s.classList.toggle("on",y);if(!y||still)return;var id=s.run=(s.run||0)+1;setTimeout(function(){if(s.run!==id||!s.on)return;var P=pin.getBoundingClientRect();A(".abc1",s).forEach(function(l,i){var w=l.offsetWidth,q=l.getBoundingClientRect(),z=q.height;setTimeout(function(){if(s.on&&s.run===id)puff(q.left-P.left+w/2,q.top-P.top+z*.5,small?16:30,w*1.1,z*.62)},i*34)})},40)}
var S=A(".sc"),K={};S.forEach(function(s){K[s.getAttribute("data-k")]=s});
if(still){S.forEach(function(s){s.classList.add("on")});return}
/* one stage: it holds still and the scroll plays it. u counts screens scrolled; every move is a transform or a fade, tied to
   the scroll itself (a ViewTimeline, run off the main thread) where the browser has it */
var T=8.7,E="cubic-bezier(.45,0,.2,1)",O="cubic-bezier(.3,0,.7,1)",N=[],full=typeof ViewTimeline==="function";ab.classList.add("go");stage.style.setProperty("--t",T+1);
function mv(e,k){if(!e)return;var a=k.map(function(p){var o={offset:Math.max(0,Math.min(1,p[0]/T)),easing:p[2]||"linear"};for(var q in p[1])o[q]=p[1][q];return o});if(a[0].offset>0)a.unshift(Object.assign({},a[0],{offset:0,easing:"linear"}));if(a[a.length-1].offset<1)a.push(Object.assign({},a[a.length-1],{offset:1}));
if(full){try{e.animate(a,{timeline:tl,fill:"both",rangeStart:"contain 0%",rangeEnd:"contain 100%"});return}catch(x){full=false}}var m=e.animate(a,{duration:1000,fill:"both"});m.pause();N.push(m)}
var tl=full?new ViewTimeline({subject:stage,axis:"block"}):null;
function t(x,y,s){return{transform:"translate3d("+x+","+y+",0) scale("+(s||1)+")"}}
var W=function(k){return Q(".scm",K[k])},TX=function(k){return Q(".abtx",K[k])};
function words(k,a,b){mv(TX(k),[[a-.3,{opacity:0,transform:"translate3d(0,40px,0)"}],[a,{opacity:1,transform:"none"}],[b,{opacity:1,transform:"none"}],[b+.3,{opacity:0,transform:"translate3d(0,-70px,0)"}]])}
mv(W("s1"),[[0,t(0,0,1)],[1.3,t(0,0,1.3)]]);mv(TX("s1"),[[0,{opacity:1,transform:"none"}],[.2,{opacity:1,transform:"none"}],[.75,{opacity:0,transform:"translate3d(0,-120px,0) scale(1.06)"}]]);
mv(W("s2"),[[.5,t(0,"101%",.84),E],[1.25,t(0,0,1)],[1.95,t(0,0,1.05),O],[2.65,t(0,0,1.7)]]);mv(Q(".abfd",K.s2),[[2.08,{opacity:1}],[2.6,{opacity:0}]]);words("s2",1.2,1.85);
mv(W("s3"),[[1.9,t(0,0,1.22),"cubic-bezier(.1,.6,.3,1)"],[2.9,t(0,0,1.05)],[4.2,t(0,0,1.02)]]);mv(Q(".far",K.s3),[[1.9,t("-2.6%",0,1.07)],[4.2,t("2.6%",0,1.07)]]);mv(Q(".near",K.s3),[[1.9,t("4%",0,1.03)],[4.2,t("-1.5%",0,1)]]);words("s3",2.55,3.45);
var hx=small;mv(Q(".abk",K.s4),[[3.5,hx?t("-101%",0):t(0,"-101%"),E],[4.2,t(0,0)],[5.05,t(0,0),E],[5.75,hx?t("101%",0):t(0,"101%")]]);mv(Q(".abw",K.s4),[[3.5,hx?t("101%",0):t(0,"101%"),E],[4.2,t(0,0)],[5.05,t(0,0),E],[5.75,hx?t("-101%",0):t(0,"-101%")]]);words("s4",4.15,4.98);
mv(W("s5"),[[5,t(0,0,1.18)],[6.2,t(0,0,1)]]);words("s5",5.65,6.2);
mv(Q(".dl",K.s5),[[6.25,t(0,0),E],[7.05,t("-101%",0)]]);mv(Q(".dq",K.s5),[[6.25,t(0,0),E],[7.05,t("101%",0)]]);
mv(W("s6"),[[6.2,t(0,0,1.28)],[7.5,t(0,0,1.02)],[8.7,t(0,0,1)]]);mv(TX("s6"),[[6.8,{opacity:0,transform:"translate3d(0,40px,0)"}],[7.1,{opacity:1,transform:"none"}],[8.2,{opacity:1,transform:"none"}],[8.7,{opacity:0,transform:"translate3d(0,-60px,0)"}]]);
/* what is on the stage now: only that is drawn, and only its film runs */
var R={s1:[-9,1.27,-9,.55],s2:[.48,2.66,1.1,1.95],s3:[1.26,4.21,2.45,3.6],s4:[3.48,5.76,4.05,5.1],s5:[4.22,7.06,5.5,6.35],s6:[4.6,99,6.85,8.5]},H=1,top=0,q=0,last=-1;
function measure(){H=pin.offsetHeight||innerHeight;top=stage.getBoundingClientRect().top+scrollY;tick()}
function tick(){q=0;var u=(scrollY-top)/H;if(u===last)return;last=u;for(var k in R){var s=K[k],r=R[k],v=u>=r[0]&&u<=r[1];if(s.v!==v){s.v=v;s.classList.toggle("v",v)}write(s,u>=r[2]&&u<=r[3]);var near=u>r[0]-.6&&u<r[1]&&u<T+.2;A("video",s).forEach(function(f){if(near)load(f);want(f,v&&u<T+.1)})}
K.s5.classList.toggle("open",u>6.2);if(!full)N.forEach(function(a){a.currentTime=Math.max(0,Math.min(1,u/T))*1000})}
addEventListener("scroll",function(){if(!q)q=requestAnimationFrame(tick)},{passive:true});addEventListener("resize",function(){last=-1;measure()});addEventListener("load",measure);measure();
/* every picture is unpacked while the reader is still on the first scene, so none is unpacked in the middle of a scroll */
var warm=function(){var I=A(".stage img");(function next(){var i=I.shift();if(!i)return;i.loading="eager";(i.decode?i.decode():Promise.resolve()).catch(function(){}).then(next)})()};if(D.readyState==="complete")setTimeout(warm,300);else addEventListener("load",function(){setTimeout(warm,300)});
/* a link reached with the keyboard brings its scene */
var AT={s2:1.5,s4:4.6,s6:7.6};A(".sc a").forEach(function(a){a.addEventListener("focus",function(){if(!a.matches(":focus-visible"))return;var k=a.closest(".sc").getAttribute("data-k");scrollTo({top:top+AT[k]*H,behavior:"instant"})})});
/* the mouse: the pictures lean a little, the near ones more; a button leans towards the hand */
if(matchMedia("(hover:hover) and (pointer:fine)").matches){var px=0,py=0,cx=0,cy=0,mo=0,L=A(".abmx").map(function(e){return[e,+e.getAttribute("data-z")]}),lt=0;
var step=function(n){var d=Math.min(.05,(n-lt)/1000)||.016;lt=n;var f=1-Math.exp(-d*5);cx+=(px-cx)*f;cy+=(py-cy)*f;L.forEach(function(m){m[0].style.transform="translate3d("+(-cx*m[1]).toFixed(2)+"px,"+(-cy*m[1]*.6).toFixed(2)+"px,0)"});if(Math.abs(px-cx)+Math.abs(py-cy)>.002)requestAnimationFrame(step);else mo=0};
pin.addEventListener("pointermove",function(e){if(stop)return;px=e.clientX/innerWidth*2-1;py=e.clientY/innerHeight*2-1;if(!mo){mo=1;lt=performance.now();requestAnimationFrame(step)}});
A(".abg").forEach(function(b){var i=Q("span",b);b.addEventListener("pointermove",function(e){var r=b.getBoundingClientRect();i.style.transform="translate3d("+((e.clientX-r.left-r.width/2)*.12).toFixed(1)+"px,"+((e.clientY-r.top-r.height/2)*.18).toFixed(1)+"px,0)"});b.addEventListener("pointerleave",function(){i.style.transform=""})});
A(".ab6 li a").forEach(function(a){var v=Q("video",a);a.addEventListener("pointerenter",function(){want(v,true)});a.addEventListener("pointerleave",function(){want(v,false)})})}
else{var IO=new IntersectionObserver(function(es){es.forEach(function(e){want(Q("video",e.target),e.isIntersecting)})},{threshold:.6});A(".ab6 li").forEach(function(l){IO.observe(l)})}
var six=Q(".ab6");new IntersectionObserver(function(es,o){if(es[0].isIntersecting){six.classList.add("on");o.disconnect()}},{threshold:.12}).observe(six);
var b=Q(".abp");b.hidden=false;b.addEventListener("click",function(){stop=!stop;b.setAttribute("aria-pressed",String(stop));A(".ab video").forEach(function(v){if(stop)v.pause();else if(v.want)run(v)})})})();`.replace("${DUST}", () => DUST);

const CSS = `
.ab{display:block;position:relative;background:#050505;color:#f6f1e7;font-family:Jost,Assistant,sans-serif;font-weight:300}
.ab h1,.ab h2,.ab p,.ab ul,.ab blockquote{margin:0;padding:0;border:0}
.ab h1,.ab h2{font-family:inherit;font-weight:300;letter-spacing:0;text-transform:none;color:inherit;text-wrap:balance}
.ab img,.ab video{display:block}.ab i{font-style:normal}
.abvh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.stage{position:relative;margin-top:-78px}
/* without the stage (reduced motion, older browsers) the six scenes simply follow each other */
.sc{position:relative;height:100svh;min-height:520px;overflow:hidden;overflow:clip;background:#050505}
.go .stage{height:calc(var(--t)*100svh)}
.go .pin{position:sticky;top:0;height:100svh;overflow:hidden;overflow:clip;background:#050505;contain:layout paint}
.go .sc{position:absolute;inset:0;height:auto;min-height:0;background:none;pointer-events:none;overflow:visible}.go .sc .scm{visibility:hidden}.go .sc.v .scm{visibility:visible;pointer-events:auto}
.go .s1{z-index:1}.go .s3{z-index:2}.go .s2{z-index:3}.go .s6{z-index:4}.go .s5{z-index:5}.go .s4{z-index:6}
.pin canvas{position:absolute;inset:0;z-index:9;width:100%;height:100%;pointer-events:none}
.scm,.abf,.abfd,.abmx{position:absolute;inset:0}
.scm{transform-origin:50% 46%}.go .scm,.go .dr,.go .s4 .abf,.go .s3 .abf{will-change:transform}
.abf{overflow:hidden;overflow:clip}.s3 .abf{overflow:visible}.s3 .abf img{object-position:50% 12%}
.abmx{inset:-22px}
.abf img,.abf video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ab video{opacity:0;transition:opacity .7s ease}.ab video.ok{opacity:1}
.abshd{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 80% 62% at 50% 74%,rgba(5,5,5,.72),transparent 74%),linear-gradient(transparent 46%,rgba(5,5,5,.7))}
.abtx{position:absolute;z-index:2;inset-inline:max(20px,6vw);bottom:clamp(54px,11svh,128px);display:flex;flex-direction:column;align-items:center;text-align:center;pointer-events:none}
.abtx a{pointer-events:none}.on .abtx a,.ab:not(.go) .abtx a{pointer-events:auto}
.ab .abtx h1{font-size:clamp(56px,10.4vw,196px);line-height:1}
.ab .abtx h2{font-size:clamp(50px,8vw,150px);line-height:1.02}.ab .s2 .abtx h2{font-size:clamp(44px,5.4vw,104px)}.s2 .abtx{bottom:clamp(40px,7svh,88px)}
.abtx b{font-weight:300;letter-spacing:.05em}
.abtx p{max-width:46ch;margin-top:clamp(14px,1.6vw,26px);font-size:clamp(18px,1.6vw,26px);line-height:1.5;text-wrap:balance}
.abwd{display:inline-block;white-space:nowrap}.abc1{display:inline-block}
@media(hover:hover){.abc1{transition:color .5s ease}.abc1:hover{color:#f2cd83;transition-duration:.05s}}
.go .abc1{opacity:0}
.go .on .abc1{animation:abw 1.05s cubic-bezier(.2,.75,.2,1) calc(var(--i)*34ms) both}
.go .sc .abtx>p,.go .sc .abg,.go .sc blockquote>p:not(.q),.go .sc .sm{opacity:0;transform:translate3d(0,18px,0);transition:opacity .35s ease,transform .35s ease,background-color .25s ease,border-color .25s ease}
.go .sc.on .abtx>p,.go .sc.on .abg,.go .sc.on blockquote>p:not(.q),.go .sc.on .sm{opacity:1;transform:none;transition:opacity .9s ease .55s,transform .9s cubic-bezier(.2,.8,.2,1) .55s,background-color .25s ease,border-color .25s ease}
.go .sc.on .abg{transition-delay:.85s,.85s,0s,0s}.go .sc.on .sm{transition-delay:.05s}
@keyframes abw{0%{opacity:0;transform:translate3d(0,.34em,0) scale(.94);color:#ffe6ad}45%{opacity:1;color:#f3cd84}100%{opacity:1;transform:none;color:#f6f1e7}}
.abg{position:relative;display:inline-flex;align-items:center;justify-content:center;min-height:56px;margin-top:clamp(22px,2.4vw,38px);padding:0 38px;overflow:hidden;overflow:clip;border:1px solid rgba(240,214,160,.7);border-radius:999px;background:rgba(8,7,6,.35);color:#f6f1e7;font-size:17px;text-decoration:none}
.abg:before{content:"";position:absolute;inset:-2px;background:linear-gradient(100deg,#f6e6c2,#d8b377);transform:translate3d(0,102%,0);transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.ab .abg span{position:relative;font-weight:400;color:inherit;transition:transform .35s cubic-bezier(.2,.8,.2,1),color .3s ease}
@media(hover:hover){.abg:hover:before{transform:none}.ab .abg:hover span{color:#17120a}}
.abg:active{scale:.97}
.abg.dk{border-color:#141210;background:#141210;color:#fff}
.s3 .abshd{background:linear-gradient(to right,rgba(5,5,5,.86),rgba(5,5,5,.62) 44%,transparent 68%)}
.s3 .abtx{left:max(20px,4vw);right:auto;width:min(56vw,1040px);top:78px;bottom:0;justify-content:center}
.ab .s3 .abtx .sm{font-size:clamp(18px,1.5vw,24px);line-height:1.4;color:#ecd3a0}
.s3 blockquote{display:flex;flex-direction:column;align-items:center}
.s3 .q{max-width:none;margin-top:clamp(12px,1.4vw,22px);font-size:clamp(36px,5.2vw,98px);line-height:1.08}
.s3 .q+p{font-size:clamp(20px,1.9vw,32px);line-height:1.45;color:#e8e0d1}
.abs{width:min(300px,52vw);margin-top:clamp(18px,2.4vw,38px)}
.abs svg{display:block;width:100%;height:auto;overflow:visible}.abs .sg14glowp{display:none}
.abs path{fill:none;stroke:#f0dcae;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
.go .abs path{stroke-dasharray:1 1.02;stroke-dashoffset:1.01;transition:stroke-dashoffset .3s linear}.go .on .abs path{stroke-dashoffset:0;transition:stroke-dashoffset 2.6s cubic-bezier(.5,.05,.3,1) 1.05s}
.s4 .abk{right:50%}.s4 .abw{left:50%}
.s4 .abf:after{content:"";position:absolute;inset:0;background:rgba(10,6,3,.36);transition:opacity .6s ease}@media(hover:hover){.s4 .abf:hover:after{opacity:.55}}
.s4 .abshd{background:radial-gradient(ellipse 56% 58% at 50% 50%,rgba(8,5,3,.8),transparent 76%);z-index:1}
.s4 .abtx{top:78px;bottom:0;justify-content:center}
.s5 .dr{position:absolute;inset-block:0;width:50.05%;overflow:hidden;overflow:clip}.s5 .dl{left:0}.s5 .dq{right:0}
.s5 .dr img{position:absolute;top:0;width:200%;max-width:none;height:100%;object-fit:cover}.s5 .dl img{left:0}.s5 .dq img{right:0}
.s5 .whole{display:none}.ab:not(.go) .s5 .dr{display:none}.ab:not(.go) .s5 .whole{display:block}
.go .s5.open .abshd{opacity:0;transition:opacity .3s ease}.s5 .abtx{bottom:clamp(54px,12svh,140px)}
.tint{position:absolute;inset:0;z-index:8;pointer-events:none}
.ab6{position:relative;z-index:10;background:#fff;color:#141210;padding:clamp(84px,13vh,150px) 0;text-align:center}
.go .ab6{margin-top:-100svh;border-radius:36px 36px 0 0}
.ab .ab6 h2{padding-inline:20px;font-size:clamp(48px,7vw,130px);line-height:1.02}
.ab6 ul{list-style:none;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin-top:clamp(34px,4.4vw,68px);padding-inline:max(20px,4vw)}
.ab6 li{list-style:none;margin:0;padding:0}
.go .ab6 li{opacity:0;transform:translate3d(0,90px,0) scale(.95)}.go .ab6.on li{opacity:1;transform:none;transition:opacity .8s ease,transform 1.1s cubic-bezier(.2,.8,.2,1)}
.ab6.on li:nth-child(2){transition-delay:.08s!important}.ab6.on li:nth-child(3){transition-delay:.16s!important}.ab6.on li:nth-child(4){transition-delay:.24s!important}.ab6.on li:nth-child(5){transition-delay:.32s!important}
.ab6 li a{position:relative;display:block;aspect-ratio:3/5;overflow:hidden;border-radius:18px;color:#f6f0e4;text-decoration:none;transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.ab6 li img,.ab6 li video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.02);transition:transform 1.2s cubic-bezier(.2,.8,.2,1),opacity .7s ease}
.ab6 li a:after{content:"";position:absolute;inset:55% 0 0;background:linear-gradient(transparent,rgba(5,5,5,.8))}
.ab6 li a:before{content:"";position:absolute;inset:0;z-index:1;background:#fff;opacity:0;transition:opacity .5s ease}
.ab6 li span{position:absolute;z-index:2;inset-inline:0;bottom:26px;font-size:clamp(20px,1.9vw,32px);letter-spacing:.14em;padding-left:.14em;transition:transform .5s cubic-bezier(.2,.8,.2,1)}
@media(hover:hover){.ab6 li a:hover{transform:translate3d(0,-14px,0)}.ab6 li a:hover :is(img,video){transform:scale(1.1)}.ab6 ul:hover a:not(:hover):before{opacity:.42}.ab6 li a:hover span{transform:translate3d(0,-8px,0)}}
.abp{position:sticky;z-index:11;float:left;bottom:10px;width:44px;height:44px;margin:-54px 10px 10px;padding:0;border:0;border-radius:50%;background:rgba(5,5,5,.5);color:#f6f0e4;cursor:pointer}
.abp svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linejoin:round;vertical-align:middle}.abp .q,.abp[aria-pressed=true] .p{display:none}.abp[aria-pressed=true] .q{display:inline}
.ab a:focus-visible,.ab button:focus-visible{outline:2px solid #e9cf98;outline-offset:3px}
@media(max-width:760px){
.stage{margin-top:-60px}.abmx{inset:0}
.abtx,.s3 .abtx,.s4 .abtx,.s5 .abtx{left:20px;right:20px;width:auto;top:auto;bottom:clamp(40px,8svh,72px);justify-content:flex-end}
.ab .abtx h1{font-size:clamp(54px,18.6vw,96px)}.abtx b{display:block}
.ab .abtx h2{font-size:clamp(48px,15vw,80px)}.ab .s2 .abtx h2{font-size:clamp(42px,12.6vw,66px)}
.abtx p{font-size:18px;max-width:30ch}.abshd,.s3 .abshd{background:linear-gradient(transparent 30%,rgba(5,5,5,.88) 80%)}
.ab .s3 .abtx .sm{font-size:18px}.s3 .q{font-size:clamp(34px,10vw,54px)}.s3 .q+p{font-size:19px}.abs{width:170px}
.s4 .abk{right:0;bottom:44%}.s4 .abw{left:0;top:56%}.s4 .abshd{background:linear-gradient(transparent 30%,rgba(8,5,3,.9) 78%)}.s4 .abf:after{background:rgba(10,6,3,.12)}
.go .ab6{border-radius:26px 26px 0 0}
.ab6 ul{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:20px;padding-inline:20px;gap:10px;scrollbar-width:none}.ab6 ul::-webkit-scrollbar{display:none}
.ab6 li{flex:0 0 74vw;scroll-snap-align:center}.ab6 li a{aspect-ratio:3/4}.ab6 li span{font-size:26px}}
html[lang=ar] .ab .abtx h1,html[lang=ar] .ab .abtx h2,html[lang=ar] .s3 .q{line-height:1.3}
`;
