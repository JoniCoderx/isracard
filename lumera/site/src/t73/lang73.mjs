/* The language menu of test73 and guide73 (the house, 21 Dec 2026: "a bespoke, understated luxury dropdown":
   English, العربية, עברית; smoked glass, a fine border, a small champagne diamond on the language in use).
   - The round language button of the desktop header stays as it is; on a phone the two-letter switch becomes the code of
     the language in use with a small chevron. Both open the same menu.
   - Each language has its own address (…/, …/ar/, …/he/). Picking one opens the same page there and is remembered;
     nothing is decided by country or by the browser's language. What the visitor chose or typed travels with them
     (it is kept in the browser's session, which all three addresses share), and so do the query and the anchor.
   - Keyboard: Enter/Space/ArrowDown open, arrows move, Home/End, Escape closes and gives the focus back, Tab leaves.
   The menu is one small script and one small style block; the Arabic word in it is drawn with seven letters of
   IBM Plex Sans Arabic (4 KB), fetched only when the menu is first opened. */
export const LANGS73 = [["en", "English", "EN"], ["ar", "العربية", "AR"], ["he", "עברית", "HE"]];

/* the head of every page: which language this address is, and where the site and the guide begin */
export const langHead = (me) => `<script id="lg73h">window.__lang73={me:${JSON.stringify(me)},roots:["test73/","guide73/"]};${me !== "en" ? `window.__pageLang=${JSON.stringify(me)};` : ""}(function(){var L=window.__lang73;
L.to=function(c){var m=location.pathname.match(new RegExp("^(.*/(?:"+L.roots.join("|").replace(/\\//g,"\\\\/")+"))(?:(?:he|ar)/)?(.*)$"));return m?m[1]+(c==="en"?"":c+"/")+m[2]+location.search+location.hash:null};
/* only a language the visitor picked in the menu is followed from an English address; an address they open is never overruled */
try{if(!/[?&]for=|#(?:concierge|enquire)/.test(location.search+location.hash))sessionStorage.removeItem("silavu-langnav")}catch(e){}
try{var s=localStorage.getItem("silavu-lang-pick");if(L.me==="en"&&(s==="he"||s==="ar")){var u=L.to(s);if(u){location.replace(u);return}}
/* the pages' own scripts read the language from here: it is the language of the address */
localStorage.setItem("silavu-lang",L.me)}catch(e){}})();</script>`;

const DIAMOND = '<svg class="lg73d" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 0c.5 3.4 2.6 5.5 6 6-3.4.5-5.5 2.6-6 6-.5-3.4-2.6-5.5-6-6 3.4-.5 5.5-2.6 6-6z"/></svg>';
const CHEV = '<svg class="lg73c" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"/></svg>';

/* R: the way from the page's base to the root of the site ("" on a page with <base>, "../../" two folders down) */
export const langCss = (R) => `<style id="lg73css">
@font-face{font-family:"Plex Arabic Label";font-weight:400;font-display:swap;src:url(${R}fonts/plex-arabic/plex-arabic-label.woff2) format("woff2");unicode-range:u+0600-06ff}
#langmenu{display:none!important}
html body div#lg73{display:block!important;padding:4px!important;gap:0!important;grid-template:none!important;width:156px!important;height:auto!important;min-height:0!important;max-width:none!important;margin:0!important;border-radius:14px!important;text-align:start}
#lg73::before{display:none!important}
#lg73{position:fixed;z-index:2147483000;top:0;left:0;right:auto;bottom:auto;width:184px;height:auto;min-height:0;max-height:none;margin:0;padding:6px;box-sizing:border-box;border-radius:16px;direction:ltr;
background:rgba(24,21,18,.62);-webkit-backdrop-filter:blur(18px) saturate(1.15);backdrop-filter:blur(18px) saturate(1.15);
border:1px solid rgba(233,211,166,.2);box-shadow:0 14px 34px rgba(0,0,0,.34);
opacity:0;visibility:hidden;transform:translateY(-6px) scale(.97);transform-origin:var(--lgx,80%) 0;
transition:opacity .22s ease-out,transform .22s cubic-bezier(.2,.8,.2,1),visibility 0s linear .22s}
#lg73.up{transform:translateY(6px) scale(.97);transform-origin:var(--lgx,80%) 100%}
#lg73.open{opacity:1;visibility:visible;transform:none;transition:opacity .28s ease-out,transform .28s cubic-bezier(.2,.8,.2,1),visibility 0s}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){#lg73{background:rgba(24,21,18,.94)}}
#lg73::before{content:"";position:absolute;top:-5px;left:var(--lgx,80%);width:9px;height:9px;margin-left:-5px;transform:rotate(45deg);
background:rgba(24,21,18,.62);-webkit-backdrop-filter:blur(18px) saturate(1.15);backdrop-filter:blur(18px) saturate(1.15);border-left:1px solid rgba(233,211,166,.2);border-top:1px solid rgba(233,211,166,.2);border-top-left-radius:2px}
#lg73.up::before{top:auto;bottom:-5px;transform:rotate(225deg)}
#lg73 a{position:relative;display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:44px;height:44px;margin:0;box-sizing:border-box;padding:0 12px;border-radius:10px;border:0;
font:400 15px/1.2 "Jost","Heebo","Plex Arabic Label","IBM Plex Sans Arabic",system-ui,sans-serif;letter-spacing:0;text-transform:none;text-decoration:none;
color:rgba(244,239,230,.84);-webkit-tap-highlight-color:transparent;outline:0;transition:background-color .15s ease,color .15s ease}
#lg73 a+a{margin-top:0}
#lg73 a span{display:inline;margin:0;padding:0;font:inherit;letter-spacing:0;color:inherit}
#lg73 a[lang="ar"]{font-size:16px}
@media (hover:hover){#lg73 a:hover{background:rgba(255,255,255,.055);color:#fbf6ea}}
#lg73 a:focus-visible{box-shadow:inset 0 0 0 1px rgba(233,211,166,.55);color:#fbf6ea}
#lg73 a:active{background:rgba(255,255,255,.08)}
#lg73 a[aria-checked="true"]{color:#ecd9b0;background:linear-gradient(180deg,rgba(233,211,166,.13),rgba(233,211,166,.06))}
#lg73 .lg73d{width:10px;height:10px;flex:none;fill:#e6cf9f;opacity:0;transform:scale(.6);transition:opacity .2s ease,transform .25s cubic-bezier(.2,.8,.2,1)}
#lg73 a[aria-checked="true"] .lg73d{opacity:1;transform:none}
.lg73t{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:44px;height:44px;padding:0 2px;margin:0;border:0;background:none;cursor:pointer;
font:500 12px/1 "Jost",system-ui,sans-serif;letter-spacing:.14em;color:#f4efe6;direction:ltr;-webkit-tap-highlight-color:transparent}
.lg73t .lg73c{width:9px;height:6px;flex:none;fill:none;stroke:currentColor;stroke-width:1.1;stroke-linecap:round;stroke-linejoin:round;opacity:.8;transition:transform .28s cubic-bezier(.2,.8,.2,1)}
.lg73t[aria-expanded="true"] .lg73c{transform:rotate(180deg)}
.lg73t:focus-visible{outline:1px solid rgba(233,211,166,.7);outline-offset:-6px;border-radius:10px}
.lang32>:not(.lg73t){display:none!important}
.g-lang[data-lg73]{display:none!important}
.lg73t.lg73g{height:34px;min-width:52px;padding:0 12px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:11px}
@media (prefers-reduced-motion:reduce){#lg73,#lg73.open,.lg73t .lg73c,#lg73 .lg73d{transition:opacity .01s linear,visibility 0s!important;transform:none!important}.lg73t[aria-expanded="true"] .lg73c{transform:rotate(180deg)!important}}
</style>`;

/* the menu's own script: test73/lang73.js, the same file for every page of the site and the guide */
export const LANG_JS = `(function(){var L=window.__lang73;if(!L||window.__lg73)return;window.__lg73=1;
var LS=${JSON.stringify(LANGS73)},menu=null,cur=null,D=document;
function code(){for(var i=0;i<LS.length;i++)if(LS[i][0]===L.me)return LS[i][2];return"EN"}
function name(){for(var i=0;i<LS.length;i++)if(LS[i][0]===L.me)return LS[i][1];return"English"}
function trig(t){return t&&t.closest&&t.closest("#langBtn,#langBtn2,#langBtn3,.lg73t")}
function build(){menu=D.createElement("div");menu.id="lg73";menu.setAttribute("role","menu");menu.setAttribute("aria-label","Language");
menu.innerHTML=LS.map(function(l){var u=L.to(l[0])||"#";return'<a role="menuitemradio" href="'+u.replace(/"/g,"%22")+'" lang="'+l[0]+'" hreflang="'+l[0]+'" data-c="'+l[0]+'" aria-checked="'+(l[0]===L.me)+'" tabindex="-1"><span>'+l[1]+'</span>${DIAMOND}</a>'}).join("");
D.body.appendChild(menu);
menu.addEventListener("click",function(e){var a=e.target.closest("a");if(!a)return;var c=a.getAttribute("data-c");if(c===L.me){e.preventDefault();close(true);return}
try{localStorage.setItem("silavu-lang",c);localStorage.setItem("silavu-lang-pick",c)}catch(x){}carry();var u=L.to(c);if(u)a.setAttribute("href",u)});
menu.addEventListener("keydown",function(e){var it=[].slice.call(menu.querySelectorAll("a")),i=it.indexOf(D.activeElement),k=e.key;
if(k==="ArrowDown"||k==="ArrowUp"){e.preventDefault();it[(i+(k==="ArrowDown"?1:it.length-1))%it.length].focus()}
else if(k==="Home"||k==="End"){e.preventDefault();it[k==="Home"?0:it.length-1].focus()}
else if(k==="Tab"){close(false)}
else if(k===" "){e.preventDefault();D.activeElement.click()}})}
/* what the visitor has chosen travels with them: the form and the chosen piece are in the session already; the
   bracelet they designed is written down here and set again on the page they arrive at */
function carry(){try{sessionStorage.setItem("silavu-langnav","1");var d=(window.__d21||window.__d21f||{}).D;if(d&&d.pattern)sessionStorage.setItem("silavu-d21",JSON.stringify({t:Date.now(),pattern:d.pattern,base:d.base,grad:d.grad,metal:d.metal,wrist:d.wrist,wristSet:!!d.wristSet,wristExact:d.wristExact||0,preset:d.preset}))}catch(e){}}
function bring(){var s=null;try{s=JSON.parse(sessionStorage.getItem("silavu-d21")||"null")}catch(e){}if(!s||!D.getElementById("build")||Date.now()-s.t>6e5)return;var n=0;(function go(){var a=window.__d21||window.__d21f;if(!a||!a.D||(window.__d21&&!window.__d21.st)){if(++n<300)setTimeout(go,300);return}
try{sessionStorage.removeItem("silavu-d21");var d=a.D,sec=D.getElementById("build"),click=function(e){if(e&&e.getAttribute("aria-pressed")!=="true")e.click()},byText=function(q,re){return[].filter.call(sec.querySelectorAll(q),function(b){return re.test(b.textContent.trim())})[0]};
var one=s.pattern.every(function(x){return x.cut===s.pattern[0].cut&&(x.size||"M")==="M"});
if(one)click(D.getElementById("d21-cut-"+s.pattern[0].cut));else{d.pattern=s.pattern;d.preset=s.preset}
click(D.getElementById("d21-metal-"+s.metal));click(byText("#d21-base button,#build button",new RegExp("^"+(+s.base).toFixed(1).replace(".","\\."))));
if(s.wristSet)click(byText("#d21-wrist button",new RegExp("^"+s.wrist+"(\\D|$)")));if(s.wristExact)d.wristExact=s.wristExact;d.grad=s.grad||0;if(!one&&a.rebuild)a.rebuild()}catch(e){}})()}
function place(){if(!cur||!menu)return;var r=cur.getBoundingClientRect(),w=menu.offsetWidth,h=menu.offsetHeight,cx=r.left+r.width/2;
var left=Math.min(Math.max(8,cx-w+34),innerWidth-w-8),up=r.bottom+8+h>innerHeight&&r.top-8-h>0,top=up?r.top-8-h:r.bottom+6;
menu.classList.toggle("up",up);menu.style.left=Math.round(left)+"px";menu.style.top=Math.round(top)+"px";
menu.style.setProperty("--lgx",Math.round(Math.min(Math.max(16,cx-left),w-16))+"px")}
function open(b,key){if(!menu)build();[].forEach.call(menu.querySelectorAll("a"),function(a){var u=L.to(a.getAttribute("data-c"));if(u)a.setAttribute("href",u)});
cur=b;place();menu.classList.add("open");b.setAttribute("aria-expanded","true");
if(key){var a=menu.querySelector('[aria-checked="true"]')||menu.querySelector("a");setTimeout(function(){a.focus()},30)}}
function close(back){if(!menu||!cur)return;menu.classList.remove("open");cur.setAttribute("aria-expanded","false");var b=cur;cur=null;if(back)try{b.focus()}catch(e){}}
function prep(){[].forEach.call(D.querySelectorAll(".lang32"),function(m){if(m.querySelector(".lg73t"))return;var b=D.createElement("button");b.type="button";b.className="lg73t";b.innerHTML="<span>"+code()+'</span>${CHEV}';m.appendChild(b)});
var g=D.querySelector(".g-lang:not([data-lg73])");if(g){g.setAttribute("data-lg73","");g.setAttribute("aria-hidden","true");g.setAttribute("tabindex","-1");var gb=D.createElement("button");gb.type="button";gb.className="lg73t lg73g";gb.innerHTML="<span>"+code()+'</span>${CHEV}';g.parentNode.insertBefore(gb,g.nextSibling)}
[].forEach.call(D.querySelectorAll("#langBtn,#langBtn2,#langBtn3,.lg73t"),function(b){b.setAttribute("aria-haspopup","menu");if(!b.hasAttribute("aria-expanded"))b.setAttribute("aria-expanded","false");if(b.getAttribute("aria-label")!==name())b.setAttribute("aria-label",name())})}
D.addEventListener("click",function(e){var b=trig(e.target);if(b){e.preventDefault();e.stopImmediatePropagation();prep();if(cur===b)close(false);else{if(cur)close(false);open(b,e.detail===0)}return}
if(cur&&!(menu&&menu.contains(e.target)))close(false)},true);
D.addEventListener("keydown",function(e){if(e.key==="Escape"&&cur){e.stopPropagation();close(true);return}
var b=trig(e.target);if(b&&e.key==="ArrowDown"){e.preventDefault();prep();if(!cur)open(b,true)}},true);
addEventListener("resize",function(){close(false)},{passive:true});
addEventListener("scroll",function(){if(cur){var r=cur.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)close(false);else place()}},{passive:true});
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",prep);else prep();bring();
addEventListener("load",function(){prep();setTimeout(prep,1200)});
var pt=0;try{new MutationObserver(function(){if(!pt)pt=setTimeout(function(){pt=0;var need=D.querySelector(".g-lang:not([data-lg73])");[].forEach.call(D.querySelectorAll(".lang32"),function(m){if(!m.querySelector(".lg73t"))need=1});if(need)prep()},120)}).observe(D.body||D.documentElement,{childList:true,subtree:true})}catch(e){}
})();`;
