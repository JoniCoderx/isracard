/* the home page of test74, the page as it stands with its thin places filled: it opens with the five living worlds of the collections page
   (the same engine, js74, playing by itself), then one worn photograph from each collection at full height, then the categories. The box, the
   studio, the gallery, the panther, the form and the foot stay as they are; only the empty black between them is taken in.
   Its words come from the finished pages, in their own language; nothing is invented here. */
import { CSS_PAGES } from "./css74.mjs";
import { JS_F74 } from "./js74.mjs";
const need = (m, what) => { if (!m) throw new Error("up74: " + what); return m; };
const WORN = [["icon", "worn"], ["dneck", "close"], ["tear", "worn"], ["lear", "worn"], ["eneck", "worn"]];

export function up74(x, list, { COLS, src }) {
  const root = u => u.replace(/^(?:\.\.\/)+/, ""), up = s => s.replace(/(href|src|srcset|data-b)="(?:\.\.\/)+/g, '$1="');
  const hero = need(x.match(/<section id="hero"[\s\S]*?<\/section>/), "hero")[0], col = need(x.match(/<section id="collection"[\s\S]*?<\/section>/), "collection")[0];
  const stages = COLS.map(([k], i) => { const li = need(list.match(new RegExp(`<li class="oth f74" data-k="${k}">[\\s\\S]*?</li>`)), "stage " + k)[0];
    const f = need(li.match(/<div class="fr74"[\s\S]*?<\/canvas><\/div>/), "film " + k)[0], w = need(li.match(/<div class="ft74">[\s\S]*?<\/a><\/div>/), "words " + k)[0];
    return `<div data-h="${k}" class="h74" ${i ? "hidden" : ""}>${up(i ? f : f.replace('loading="lazy"', 'fetchpriority="high"'))}${up(w).replace(/ id="art-\w+"/, "")}</div>`; }).join("");
  const bar = up(need(list.match(/<nav class="j74"[\s\S]*?<\/nav>/), "bar")[0]).replace('data-j="icon"', 'data-j="icon" aria-current="true"');
  const h1 = need(hero.match(/<h1 class="h sp[^"]*"([^>]*)>([\s\S]*?)<\/h1>/), "h1"), line = need(hero.match(/<p class="p rv late d2"([^>]*)>([\s\S]*?)<\/p>/), "line");
  /* the old film's parts stay, unseen and unloaded, because the page's scripts look for them */
  const inner = hero.slice(hero.indexOf(">") + 1, hero.lastIndexOf("</section>")).replace(/<h1[\s\S]*?<\/h1>/, "").replace(/\s(?:src|srcset|data-src[\w-]*|poster)="[^"]*"/g, "").replace(/<script[\s\S]*?<\/script>/g, "");
  const top = hero.slice(0, hero.indexOf(">") + 1) + `<div class="rg up74"><div class="us74">${stages}<div class="ut74"><h1${h1[1]}>${h1[2]}</h1><p${line[1].replace(/(&lt;|<)br/g, " $1br")}>${line[2].replace(/<br/g, " <br")}</p></div></div>${bar}</div><div hidden>${inner}</div></section>`;
  const cards = id => { const c = need(list.match(new RegExp(`<li class="c" data-id="${id}"[\\s\\S]*?</li>`)), "piece " + id)[0], a = need(c.match(/<h2 class="nm"><a href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/), "name " + id); return { href: root(a[1]).split("#")[0], name: a[2], kind: need(c.match(/<p class="ds"[^>]*>([\s\S]*?)<\/p>/), "kind")[1] }; };
  const worn = WORN.map(([id, v]) => { const c = cards(id), u = src(id, "y", v); return `<li><a href="${c.href}#yellow"><img src="${u}-900.webp" srcset="${u}-640.webp 640w, ${u}-900.webp 900w, ${u}-1254.webp 1254w" sizes="(min-width:761px) max(20vw,68svh), 78vw" width="1254" height="1254" alt="${c.name.replace(/<[^>]+>/g, "")}" loading="lazy" decoding="async"><span><b>${c.name}</b><small>${c.kind}</small></span></a></li>`; }).join("");
  const cat = need(col.match(/<nav class="c16nav"[\s\S]*?<\/nav>/) || col.match(/<div class="c16nav"[\s\S]*?<\/div>\s*(?=<a class="c15all")/) || [""], "categories")[0];
  const cats = [...col.matchAll(/<a class="c16it" href="([^"]*)"><span class="c73iw">(<svg[\s\S]*?<\/svg>)[\s\S]*?<span class="c16w"([^>]*)>([\s\S]*?)<\/span>/g)]; if (cats.length !== 5) throw new Error("up74: categories " + cats.length);
  const all = need(col.match(/<a class="c15all" href="([^"]*)"><span([^>]*)>([\s\S]*?)<\/span>/), "all");
  const mid = col.slice(0, col.indexOf(">") + 1).replace(/class="[^"]*"/, 'class="uc74"').replace(/aria-labelledby="[^"]*"/, `aria-label="${need(col.match(/<span class="c73d"[^>]*>([\s\S]*?)<\/span>/), "heading")[1]}"`)
    + `<ul class="uw74">${worn}</ul><nav class="un74">${cats.map(c => `<a href="${c[1]}">${c[2]}<span${c[3]}>${c[4]}</span></a>`).join("")}<a class="all" href="${all[1]}"><span${all[2]}>${all[3]}</span></a></nav></section>`;
  x = x.replace(hero, () => top).replace(col, () => mid).replace(/<link rel="preload" as="image"[^>]*lumiere[^>]*>/g, "");
  const a = CSS_PAGES.indexOf("/* one order in every language"), b = CSS_PAGES.indexOf("/* hovers: the worn picture"); if (a < 0 || b < a) throw new Error("up74: css");
  let css = CSS_PAGES.slice(a, b).replace(/^@supports not \(-webkit-touch-callout[^\n]*\n/m, "").replace(/^html body\.rgp[^\n]*\n/gm, "");
  return x.replace(/<\/head>/, () => `<style id="ucss74">${css}${CSS}</style></head>`).replace(/<\/body>/, () => `<script id="ujs74">${JS}</script><script id="js74">${JS_F74}</script></body>`);
}

const U = "html body section#hero#hero#hero";
const CSS = `
${U}{height:100svh!important;min-height:560px!important;max-height:none!important;padding:0!important;margin:0;background:#000;overflow:hidden}${U}:before,${U}:after{content:none!important}
.up74{--gut:0px;--ink:#fff;--bg:#000;--b:78px;position:absolute;inset:0;display:grid;grid-template-rows:minmax(0,1fr) var(--b);color:#fff;background:#000}
.us74{position:relative;overflow:hidden;isolation:isolate;background:#07060a}
html body .up74 .us74 .h74,html body .up74 .us74 .h74 .fr74{--H:calc(100svh - 78px);--rd:0px;position:absolute;inset:0;height:auto;margin:0;border-radius:0;corner-shape:round}html body .up74 .us74 .h74 .fr74{inset:0 0 -1px}
.us74 .h74.out74{z-index:0}.us74 .h74.in74{z-index:1}
/* the bar of the page needs a quiet ground */
.us74:after{content:"";position:absolute;z-index:2;inset:0 0 auto;height:150px;pointer-events:none;background:linear-gradient(rgba(0,0,0,.62),rgba(0,0,0,.3) 46%,rgba(0,0,0,0))}
.ut74{position:absolute;z-index:3;inset:0;display:grid;align-content:center;justify-items:center;gap:22px;text-align:center;pointer-events:none;color:#fff;background:radial-gradient(60% 46% at 50% 50%,rgba(24,9,0,.46),rgba(24,9,0,0));transition:opacity .9s ease,transform 1.1s cubic-bezier(.2,.8,.2,1)}
html body .ut74 h1{direction:ltr;margin:0;font:300 clamp(60px,9.4vw,190px)/.98 Jost,sans-serif;letter-spacing:-.015em;text-transform:none;color:#fff;text-shadow:0 2px 60px rgba(30,14,0,.45)}html body .ut74 h1 em{font-style:normal;color:inherit;-webkit-text-fill-color:currentColor;background:none}
html body .ut74 p{margin:0;font:300 clamp(20px,1.9vw,34px)/1.4 Jost,Assistant,sans-serif;color:#fff;max-width:none;text-shadow:0 1px 24px rgba(30,14,0,.6)}.ut74 p br{display:none}.ut74.gone{opacity:0;transform:scale(1.04)}
.us74 .ft74 a,.us74 .ft74 a:after{text-decoration:none!important}.up74 .j74{align-self:stretch;justify-content:center;gap:clamp(10px,3.4vw,68px);background:#000}.up74 .j74 a{min-height:78px;padding-inline:14px;gap:14px;color:#fff;text-decoration:none}.up74 .j74 i{top:0;bottom:auto}
/* one worn photograph from each collection, edge to edge */
html body section#collection.uc74{display:block;padding:0!important;margin:0;background:#000;color:#fff;overflow:hidden;min-height:0}
.uw74{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));height:clamp(460px,74svh,900px)}
.uw74 a{position:relative;display:block;height:100%;overflow:hidden;color:#fff;text-decoration:none}.uw74 li{min-width:0;height:100%;overflow:hidden}.uw74 img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;transition:transform 1.4s cubic-bezier(.2,.8,.2,1)}
.uw74 li:nth-child(1) img{object-position:36% 50%}.uw74 li:nth-child(2) img{object-position:50% 50%}.uw74 li:nth-child(3) img{object-position:26% 50%}.uw74 li:nth-child(4) img{object-position:38% 50%}.uw74 li:nth-child(5) img{object-position:48% 50%}
.uw74 span{position:absolute;inset:auto 0 0;display:grid;gap:4px;padding:120px 24px 26px;background:linear-gradient(0deg,rgba(0,0,0,.74),rgba(0,0,0,0))}.uw74 b{font-weight:400;font-size:clamp(18px,1.5vw,26px);line-height:1.2}.uw74 small{font-size:15px;color:#e9e2d8}
@media(hover:hover) and (pointer:fine){.uw74{display:flex}.uw74 li{flex:1 1 0;transition:flex-grow .8s cubic-bezier(.2,.8,.2,1)}.uw74 li:hover{flex-grow:1.7}.uw74 a:hover img{transform:scale(1.03)}}
.un74{display:grid;grid-template-columns:repeat(5,minmax(0,1fr)) auto;align-items:stretch;border-bottom:1px solid rgba(255,255,255,.12)}.un74 a{display:flex;align-items:center;justify-content:center;gap:14px;min-height:104px;color:#fff;text-decoration:none;font-size:19px;transition:background-color .2s ease,color .2s ease}.un74 svg{width:36px;height:36px;fill:none;stroke:currentColor;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round}.un74 .all{padding:0 clamp(28px,4vw,72px);background:#fff;color:#0a0a0a}
@media(hover:hover) and (pointer:fine){.un74 a:hover{background:#fff;color:#0a0a0a}.un74 .all:hover{background:#d9c08e}}.un74 a:focus-visible,.uw74 a:focus-visible{outline:2px solid #d9c08e;outline-offset:-4px}
/* the empty black between the parts is taken in */
@media(min-width:761px){html body section#noir42#noir42{padding-bottom:0!important}html body #noir42#noir42 .n42c{height:min(78svh,860px)}
html body section#pan54#pan54{margin-top:-30svh!important}html body section#enquire#enquire{margin-top:-8svh;padding-top:0!important}}
@media(max-width:760px){.up74{--b:68px}html body .up74 .us74 .h74{--H:calc(100svh - 68px)}html body .up74 .us74 .h74{--e:70px;--fb:34px}.up74 .j74 a{min-height:68px;padding-inline:0}.up74 .j74{gap:0;padding-inline:10px}.up74 .j74 a{max-width:none}
html body .ut74 h1{font-size:21vw;max-width:86vw;text-wrap:balance}html body .ut74 p{font-size:21px;font-weight:400}
.uw74{display:flex;height:auto;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:10px 16px 0}.uw74::-webkit-scrollbar{display:none}.uw74 li{flex:0 0 78vw;height:104vw;scroll-snap-align:center;border-radius:26px}
.un74{grid-template-columns:repeat(5,minmax(0,1fr));padding:14px 6px 22px;border:0}.un74 a{flex-direction:column;gap:8px;min-height:92px;font-size:15px}.un74 .all{grid-column:1/-1;margin:10px 10px 0;min-height:56px;border-radius:999px;font-size:17px}
html body section#pan54#pan54{margin-top:-26svh!important}html body section#enquire#enquire{padding-top:0!important}}
@media(prefers-reduced-motion:reduce){.uw74 *,.ut74{transition:none!important}}`;

/* who plays, and what comes next. The worlds themselves belong to js74, which answers "play74" and says "end74" */
const JS = `(function(){"use strict";var A=function(s){return[].slice.call(document.querySelectorAll(s))},S=A(".us74 .h74"),B=A(".up74 .j74 a"),T=document.querySelector(".ut74"),box=document.querySelector(".us74"),at=0,busy=false,held=false,seen=true,timer=0,calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function say(k){dispatchEvent(new CustomEvent("play74",{detail:k}))}
function mark(){B.forEach(function(b){b.getAttribute("data-j")===S[at].getAttribute("data-h")?b.setAttribute("aria-current","true"):b.removeAttribute("aria-current")})}
function go(n){if(busy||n===at)return;var o=S[at],s=S[n];busy=true;at=n;T.classList.add("gone");clearTimeout(timer);o.classList.add("out74");s.classList.add("in74");s.hidden=false;mark();say(s.getAttribute("data-h"));
var end=function(){o.hidden=true;o.classList.remove("out74");s.classList.remove("in74");s.style.clipPath="";busy=false;arm()};
if(calm||!s.animate)return end();var a=s.animate([{clipPath:"inset(0 0 100% 0)"},{clipPath:"inset(0 0 0 0)"}],{duration:1050,easing:"cubic-bezier(.7,0,.2,1)"});a.onfinish=a.oncancel=end}
function next(){if(!seen||document.hidden)return wait(1500);go((at+1)%S.length)}
function wait(ms){clearTimeout(timer);if(!calm&&!held)timer=setTimeout(next,ms)}
/* without the drawing the pictures change by themselves */
function arm(){if(document.documentElement.classList.contains("still74"))wait(6000)}
addEventListener("end74",function(e){if(e.detail===S[at].getAttribute("data-h"))wait(3600)});
function ready(s){var i=s&&s.querySelector("img");if(i)i.loading="eager"}
addEventListener("name74",function(){T.classList.add("gone");ready(S[(at+1)%S.length])});
B.forEach(function(b,i){["pointerenter","touchstart","focus"].forEach(function(n){b.addEventListener(n,function(){ready(S[i])},{passive:true})})});
B.forEach(function(b){b.addEventListener("click",function(e){if(e.metaKey||e.ctrlKey)return;e.preventDefault();e.stopImmediatePropagation();var k=b.getAttribute("data-j");for(var i=0;i<S.length;i++)if(S[i].getAttribute("data-h")===k)go(i)})});
box.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse"&&e.target.closest&&e.target.closest(".ft74 a"))held=true},true);
if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[0].intersectionRatio>.35},{threshold:[0,.35,.7]}).observe(box);
/* a finger across the picture brings the next world */
var x0=null,y0=0;box.addEventListener("touchstart",function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});box.addEventListener("touchend",function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0,v=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(d)>56&&Math.abs(d)>Math.abs(v)*1.6)go((at+(d<0?1:S.length-1))%S.length)},{passive:true});
setTimeout(arm,800);mark()})();`;
