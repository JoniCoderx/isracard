/* the collections' films, drawn frame by frame. A .bin holds one film: the number of frames, each frame's length, each
   frame's place in the film's own time (all 32-bit), then the pictures (webp). Pictures are unpacked off the main thread, a few
   before and after the one on screen, and let go behind it, so a phone never holds a whole film unpacked */
export const JS_F74 = `(function(){"use strict";
var A=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},M=function(q){return matchMedia(q).matches},N=navigator.connection,small=M("(max-width:760px)"),k=small?"m":"d",
still=M("(prefers-reduced-motion:reduce)")||!!(N&&N.saveData)||!window.createImageBitmap||!("IntersectionObserver"in window),F={};
var J=A(".j74 a"),hold=0,
/* which collection is on the screen */
at="",where=function(){var v=innerHeight,k="";A(".h74").forEach(function(h){if(h.offsetParent)k=h.getAttribute("data-h")});if(!k)A(".gr>.oth").forEach(function(l){if(l.offsetParent&&l.getBoundingClientRect().top<v*.55)k=l.getAttribute("data-k")||""});if(hold)k=hold;if(k===at)return;at=k;J.forEach(function(a){a.getAttribute("data-j")===k?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")})};
where();addEventListener("scroll",where,{passive:true});document.addEventListener("click",function(){setTimeout(where,60)});
var ride=function(l){scrollTo({top:l.getBoundingClientRect().top+scrollY-(small?127:158),behavior:"auto"})};
J.forEach(function(a){a.addEventListener("click",function(e){var l=document.querySelector('.f74[data-k="'+a.getAttribute("data-j")+'"]');if(!l||!l.offsetParent||e.metaKey||e.ctrlKey)return;e.preventDefault();ride(l)})});
function settle(f){var b=f.getAttribute("data-b");f.querySelector("source").srcset=b+"m-s.webp";f.querySelector("img").src=b+"d-s.webp"}
if(still){document.documentElement.classList.add("still74");A(".fr74").forEach(settle);return}
/* one film */
function Film(f){var c=f.querySelector("canvas"),x=c.getContext("2d",{alpha:false}),P=[],T=[],n=0,want=0,dir=1,shown=-1,B={},busy={},run=0,asked=0,o={el:f,near:false,n:0,T:T};
function draw(){if(!n)return;var best=-1,d=1e9;for(var i in B){var q=Math.abs(i-want);if(q<d){d=q;best=+i}}if(best<0||best===shown)return;var b=B[best];if(c.width!==b.width){c.width=b.width;c.height=b.height}x.drawImage(b,0,0);shown=best;if(!o.ok){o.ok=1;f.classList.add("ok")}}
function fill(){if(!n||!o.near)return;for(var s=0;s<=14&&run<4;s++){[want+s*dir,s<=6?want-s*dir:-1].forEach(function(i){if(i<0||i>=n||B[i]||busy[i]||run>=4)return;busy[i]=1;run++;createImageBitmap(P[i]).then(function(b){run--;delete busy[i];if(Math.abs(i-want)>18||!o.near){b.close();fill();return}B[i]=b;draw();fill()},function(){run--;delete busy[i]})})}
for(var i in B)if(Math.abs(i-want)>18&&+i!==shown){B[i].close();delete B[i]}}
o.at=function(i){i=Math.max(0,Math.min(n-1,Math.round(i)));if(i!==want){dir=i>want?1:-1;want=i}draw();fill()};
o.load=function(){if(asked)return;asked=1;fetch(f.getAttribute("data-b")+k+".bin").then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){return b.slice(0,4).arrayBuffer().then(function(h){var m=new Uint32Array(h)[0];return b.slice(4,4+8*m).arrayBuffer().then(function(h){var u=new Uint32Array(h),y=4+8*m;for(var i=0;i<m;i++){P.push(b.slice(y,y+u[i],"image/webp"));y+=u[i];T.push(u[m+i]/100)}n=o.n=m;kick()})})}).catch(function(){settle(f)})};
o.free=function(){for(var i in B)if(+i!==shown){B[i].close();delete B[i]}};return o}
var S=A(".f74").map(function(l,i){return{l:l,st:l.querySelector(".st74"),f:Film(l.querySelector(".fr74")),cur:-1,to:0,first:!i}}),H=A(".h74").map(function(h){return{h:h,f:Film(h.querySelector(".fr74")),t:0,on:false}});
/* how far the scroll has brought each film: it plays while its top goes from a to b */
function span(s){var r=s.l.getBoundingClientRect(),v=innerHeight,a,b;if(!r.height)return null;
if(small){a=v*.5;b=127-(r.height-s.st.offsetHeight)*.86}else{a=v*.74;b=Math.max(150,(v-r.height)*.34)}
var y=r.top+scrollY;if(y<a)a=Math.max(y,b+140);return{a:a,b:b,t:r.top,y:y}}
function goal(s){var r=span(s);return r?Math.max(0,Math.min(1,(r.a-r.t)/(r.a-r.b))):-1}
/* a symbol leads to the first moment of its film and then plays it, by scrolling. A finger, a wheel or a key takes the page back */
var trip=0;function halt(){trip++;hold=0}["wheel","touchstart","keydown","pointerdown"].forEach(function(n){addEventListener(n,halt,{passive:true})});
ride=function(l){var s=S.filter(function(q){return q.l===l})[0],id=++trip,E=function(t){return t<.5?2*t*t:1-Math.pow(2-2*t,2)/2};s.f.load();hold=l.getAttribute("data-k");where();
function go(to,ms,then){var y0=scrollY,t0=0;function f(t){if(id!==trip)return;t0=t0||t;var q=Math.min(1,(t-t0)/ms);scrollTo({top:y0+(to()-y0)*E(q),behavior:"instant"});q<1?requestAnimationFrame(f):then()}requestAnimationFrame(f)}
go(function(){var r=span(s);return Math.max(0,r.y-r.a*(small?.62:.8))},650,function(){var n=0;(function w(){if(id!==trip)return;if(!s.f.n&&++n<40)return setTimeout(w,50);go(function(){var r=span(s);return r.y-r.b},2900,function(){hold=0;where()})})()})};
var raf=0,last=0;function kick(){if(!raf){last=0;raf=requestAnimationFrame(tick)}}
function tick(t){raf=0;var dt=last?Math.min(60,t-last):16,go=false;last=t;
S.map(function(s){return s.f.near?goal(s):-1}).forEach(function(g,i){var s=S[i];if(g<0)return;if(s.cur<0)s.cur=g;else s.cur+=(g-s.cur)*(1-Math.exp(-dt/70));if(Math.abs(g-s.cur)<.0015)s.cur=g;else go=true;
s.st.style.setProperty("--q",Math.min(1,s.cur*1.25).toFixed(3));if(J[i])J[i].style.setProperty("--q",s.cur.toFixed(3));if(s.f.n)s.f.at((s.first?.16+.84*s.cur:s.cur)*(s.f.n-1))});
/* a collection's own page has nothing to scroll past: there the film runs by itself, stays, and runs back */
H.forEach(function(h){if(!h.on||!h.f.n)return;go=true;h.t+=dt/1000;var T=h.f.T,a=T[0],L=(T[T.length-1]-a)/24,w=2.6,c=h.t%(2*L+w+.7),e=c<L?c:c<L+w?L:c<2*L+w?2*L+w-c:0,q=a+e*24,i=0;while(i<T.length-1&&T[i+1]<=q)i++;h.f.at(i)});
if(go)raf=requestAnimationFrame(tick)}
addEventListener("scroll",kick,{passive:true});addEventListener("resize",kick);
var O=new IntersectionObserver(function(es){es.forEach(function(e){var f=S.concat(H).filter(function(q){return q.f.el===e.target})[0].f;f.near=e.isIntersecting;if(f.near){f.load();kick()}else f.free()})},{rootMargin:"110% 0px"});
S.concat(H).forEach(function(q){O.observe(q.f.el)});
var V=new IntersectionObserver(function(es){es.forEach(function(e){H.forEach(function(h){if(h.h===e.target){h.on=e.isIntersecting;if(h.on)kick()}})})},{threshold:.2});H.forEach(function(h){V.observe(h.h)});
})();`;
