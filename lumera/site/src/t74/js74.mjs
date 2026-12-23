/* the slider: a film loads and plays only while it is the chosen one and on the screen */
export const JS_D74 = `(function(){"use strict";
var A=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},M=function(q){return matchMedia(q).matches},N=navigator.connection,small=M("(max-width:760px)"),still=M("(prefers-reduced-motion:reduce)")||!!(N&&N.saveData),stop=false,H=A(".ho74");
/* where films do not play, the piece is shown settled, not the first moment of its film */
function settle(v){if(v.st)return;v.st=1;var p=v.previousElementSibling,b=v.getAttribute("data-v");p.querySelector("source").srcset=b+"m-s.jpg";p.querySelector("img").src=b+"d-s.jpg";v.classList.remove("ok")}
function go(v){if(!v.want||!v.seen||stop){v.pause();return}if(!v.getAttribute("src")){v.muted=true;v.preload="auto";v.src=v.getAttribute("data-v")+(small?"m":"d")+".mp4"}var p=v.play();if(p&&p.catch)p.catch(function(e){if(e.name==="NotAllowedError"&&!v.classList.contains("ok"))settle(v)})}
var V=A(".s74 video");V.forEach(function(v){v.want=v.parentNode.classList.contains("on");if(still)settle(v);else v.addEventListener("playing",function(){v.classList.add("ok")})});
if(!still&&"IntersectionObserver"in window){var O=new IntersectionObserver(function(es){es.forEach(function(e){A("video",e.target).forEach(function(v){v.seen=e.isIntersecting&&e.intersectionRatio>=.3;go(v)})})},{threshold:[0,.3]});A(".fi74,.h74").forEach(function(f){O.observe(f)});
H.forEach(function(b){b.hidden=false;b.addEventListener("click",function(){stop=!stop;H.forEach(function(h){h.setAttribute("aria-pressed",stop)});V.forEach(go)})})}
A(".d74").forEach(function(R){var d=R.querySelector(".di74"),F=R.querySelector(".fi74"),B=A("button",d),S=A(".s74",R),T=A(".tx74>div",R),at=S.map(function(s){return s.classList.contains("on")}).indexOf(true),raf=0,tm=0,aim=-1,dial=function(){return d.scrollWidth>d.clientWidth+4};
function pick(i){if(i===at||!S[i])return;var o=at;at=i;R.classList.add("rdy");
B.forEach(function(b,j){j===i?b.setAttribute("aria-current","true"):b.removeAttribute("aria-current")});T.forEach(function(t,j){t.classList.toggle("on",j===i)});
var n=S[i].querySelector("video");S.forEach(function(s,j){s.classList.remove("was");if(j===o)s.classList.add("was");s.classList.toggle("on",j===i)});
clearTimeout(tm);tm=setTimeout(function(){S.forEach(function(s,j){s.classList.remove("was");if(j!==at)s.querySelector("video").pause()})},560);
S.forEach(function(s,j){s.querySelector("video").want=j===i});if(!still){try{if(n.getAttribute("src"))n.currentTime=0}catch(e){}go(n)}}
function paint(){raf=0;if(!dial())return;var r=d.getBoundingClientRect(),c=r.left+r.width/2,best=0,m=1e9;B.map(function(b){return b.getBoundingClientRect()}).forEach(function(q,j){var x=Math.abs(q.left+q.width/2-c),p=Math.max(0,1-x/q.width);B[j].style.setProperty("--p",(p*p*(3-2*p)).toFixed(3));if(x<m){m=x;best=j}});if(m<44&&(aim<0||aim===best)){aim=-1;pick(best)}}
function to(i,now){i=Math.max(0,Math.min(B.length-1,i));if(!dial()){pick(i);return}aim=i;var r=d.getBoundingClientRect(),q=B[i].getBoundingClientRect();d.scrollBy({left:q.left+q.width/2-r.left-r.width/2,behavior:now||still?"instant":"smooth"})}
d.addEventListener("scroll",function(){raf=raf||requestAnimationFrame(paint)},{passive:true});B.forEach(function(b,i){b.addEventListener("click",function(){to(i)})});
["touchstart","pointerdown","wheel"].forEach(function(t){d.addEventListener(t,function(){aim=-1},{passive:true})});d.addEventListener("keydown",function(e){var s={ArrowLeft:-1,ArrowRight:1}[e.key];if(!s)return;e.preventDefault();if(getComputedStyle(d).direction==="rtl")s=-s;var i=Math.max(0,Math.min(B.length-1,at+s));to(i);B[i].focus({preventScroll:true})});
/* a swipe on the film itself also moves to the next one */
var x0=null,y0=0;F.addEventListener("touchstart",function(e){x0=e.touches.length===1?e.touches[0].clientX:null;y0=e.touches[0].clientY},{passive:true});F.addEventListener("touchend",function(e){if(x0===null)return;var t=e.changedTouches[0],x=t.clientX-x0,y=t.clientY-y0;x0=null;if(Math.abs(x)<44||Math.abs(x)<1.4*Math.abs(y))return;var s=x<0?1:-1;if(getComputedStyle(d).direction==="rtl")s=-s;to(at+s)},{passive:true});
function home(){to(at,true);paint()}home();requestAnimationFrame(home);var w=innerWidth;addEventListener("resize",function(){if(innerWidth!==w){w=innerWidth;home()}});addEventListener("load",home);
/* a hidden slider (a collection is open) is centred again when it comes back */if("ResizeObserver"in window)new ResizeObserver(function(){if(d.clientWidth)home()}).observe(d)});
})();`;
