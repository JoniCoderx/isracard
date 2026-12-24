import { RENDER, WORK } from "./render74.mjs";
/* the collections' stages. Nothing here is a film: each frame is computed for the place the scroll is at, at the screen's own
   resolution, by one shared graphics context that draws for whichever stage is on the screen */
export const JS_F74 = `(function(){"use strict";
var A=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},M=function(q){return matchMedia(q).matches},small=M("(max-width:760px)"),TOP=small?138:150,J=A(".j74 a"),hold=0,
calm=M("(prefers-reduced-motion:reduce)"),still=!("IntersectionObserver"in window),
/* ?why on the address says on the page itself what the phone could and could not do */
Y_=/[?&]why/.test(location.search)?document.body.appendChild(document.createElement("pre")):null,why=function(t){if(Y_){Y_.style.cssText="position:fixed;z-index:99999;left:8px;right:8px;bottom:70px;margin:0;padding:10px;background:#000c;color:#fff;font:12px/1.4 monospace;white-space:pre-wrap;pointer-events:none;direction:ltr;text-align:left";Y_.appendChild(document.createTextNode(t+"\\n"))}};
/* which collection is on the screen */
var at="",where=function(){var v=innerHeight,k="";A(".h74").forEach(function(h){if(h.offsetParent)k=h.getAttribute("data-h")});if(!k)A(".gr>.oth").forEach(function(l){if(l.offsetParent&&l.getBoundingClientRect().top<v*.55)k=l.getAttribute("data-k")||""});if(hold)k=hold;if(k===at)return;at=k;J.forEach(function(a){a.getAttribute("data-j")===k?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")})};
where();addEventListener("scroll",where,{passive:true});document.addEventListener("click",function(){setTimeout(where,60)});
/* where the pointer comes into a button and where it leaves it */
A(".ft74 a").forEach(function(a){var t=function(){a.setAttribute("data-t",a.textContent.trim())};t();a.addEventListener("pointerenter",t);["pointerenter","pointerleave"].forEach(function(n){a.addEventListener(n,function(e){if(e.pointerType==="touch")return;var on=n==="pointerenter";if(on)a.classList.add("z74");var r=a.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;a.style.setProperty("--mx",x+"px");a.style.setProperty("--my",y+"px");a.style.setProperty("--md",Math.hypot(Math.max(x,r.width-x),Math.max(y,r.height-y))+4+"px");if(on){getComputedStyle(a,":after").clipPath;a.classList.remove("z74")}a.classList.toggle("lit",on)},{passive:true})})});
/* banners only, for whoever asks: remembered on this device */
var hush=false;try{hush=localStorage.getItem("fx74")==="0"}catch(e){}
var ride=function(l){scrollTo({top:l.getBoundingClientRect().top+scrollY-TOP,behavior:"auto"})};
J.forEach(function(a){a.addEventListener("click",function(e){var l=document.querySelector('.f74[data-k="'+a.getAttribute("data-j")+'"]');if(!l||!l.offsetParent||e.metaKey||e.ctrlKey)return;e.preventDefault();ride(l)})});
function settle(f){f.classList.remove("ok");var b=f.getAttribute("data-b");f.querySelector("source").srcset=b+"m-s.webp";f.querySelector("img").src=b+"d-s.webp"}
var G=null,g=null,R=null,dead=false;${RENDER}
${WORK}
if(!still){G=document.createElement("canvas");g=G.getContext("webgl2",{alpha:false,preserveDrawingBuffer:true,antialias:false,depth:false,stencil:false,powerPreference:"high-performance"});if(!g||g.getParameter(g.MAX_TEXTURE_SIZE)<3400)still=true;why(g?"webgl2 ok, max "+g.getParameter(g.MAX_TEXTURE_SIZE):"no webgl2")}
if(still){document.documentElement.classList.add("still74");A(".fr74").forEach(settle);return}
var af=g.getExtension("EXT_texture_filter_anisotropic"),big=!small&&g.getParameter(g.MAX_TEXTURE_SIZE)>=4096,BAD={};
function lost(k,m){why(k+" "+m);BAD[k]=1;all.forEach(function(q){if(q.k===k)settle(q.f)})}
R=Renderer(g,small,lost);
G.addEventListener("webglcontextlost",function(e){e.preventDefault();lite("context lost")});
/* when the chip is lost, or a phone cannot keep the scroll smooth, the drawing ends for good and gives its memory back. The stages go on
   with their own two pictures, the first moment and the last, one laid over the other by the scroll: nothing is lighter than that */
var lt=false;function lite(m){if(lt)return;lt=true;why("pictures only: "+m);if(G.parentNode)G.parentNode.removeChild(G);act=null;K=0;all.forEach(function(q){q.f.classList.remove("ok");var i=new Image;i.alt="";i.className="l74";i.decoding="async";q.im=i;q.f.appendChild(i)});for(var k in PH)delete PH[k];jobs.length=0;
if(small&&!S.some(function(s){return s.l.getBoundingClientRect().top<TOP}))document.documentElement.classList.add("lite74");try{var x=g.getExtension("WEBGL_lose_context");if(x)x.loseContext()}catch(e){}kick()}
/* asking for a picture: the worker answers with pieces, and each frame hands the graphics chip one piece at the most */
var WK=null,ask={},nid=0,jobs=[],pumping=0;
try{if(window.Worker&&window.OffscreenCanvas&&new OffscreenCanvas(1,1).getContext("2d")){WK=new Worker(URL.createObjectURL(new Blob([unpack74.toString()+";onmessage=function(e){var m=e.data;unpack74(m,function(o,t){postMessage(o,t)},function(w,h){return new OffscreenCanvas(w,h)}).then(function(){postMessage({id:m.id,end:1})},function(x){postMessage({id:m.id,bad:String(x)})})}"],{type:"text/javascript"})));WK.onmessage=function(e){tell(e.data)};WK.onerror=function(){var o=ask;WK=null;why("no worker");ask={};for(var k in o)send(o[k].m,o[k].f)}}}catch(e){WK=null}
function tell(o){var a=ask[o.id];if(!a)return;if(o.end||o.bad)delete ask[o.id];jobs.push(function(){a.f(o)});if(!pumping){pumping=1;requestAnimationFrame(pump)}}
function pump(){var f=jobs.shift();if(f&&!dead)f();if(jobs.length)requestAnimationFrame(pump);else pumping=0}
function send(m,f){m.id=++nid;m.u=new URL(m.u,document.baseURI).href;ask[m.id]={m:m,f:f};if(WK)return WK.postMessage(m);unpack74(m,tell,function(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;return c}).then(function(){tell({id:m.id,end:1})},function(x){tell({id:m.id,bad:String(x)})})}
function sheet(u,f,w,h,lv){var t=g.createTexture();g.activeTexture(g.TEXTURE0+u);g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,lv||1,f,w,h);[[g.TEXTURE_MIN_FILTER,lv?g.LINEAR_MIPMAP_LINEAR:g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]].forEach(function(z){g.texParameteri(g.TEXTURE_2D,z[0],z[1])});return t}
function fill(u,t,y,w,h,f,d){g.activeTexture(g.TEXTURE0+u);g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texSubImage2D(g.TEXTURE_2D,0,0,y,w,h,f,g.UNSIGNED_BYTE,d)}
/* the pieces' photographs */
var PH={};
function photo(k,b){var w=PH[k];if(w||BAD[k]||dead||lt)return;w=PH[k]={ok:0,t:null};send({k:"photo",u:b+(big?"p":"p-m")+".webp"},function(o){if(PH[k]!==w){if(w.t){g.deleteTexture(w.t);w.t=null}return}if(o.bad)return lost(k,"photo: "+o.bad);
if(o.end){g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,w.t);g.generateMipmap(g.TEXTURE_2D);if(af)g.texParameterf(g.TEXTURE_2D,af.TEXTURE_MAX_ANISOTROPY_EXT,small?2:4);w.ok=1;why(k+" photo ok");return kick()}
if(!w.t)w.t=sheet(0,g.RGBA8,o.w,o.h,Math.floor(Math.log2(Math.max(o.w,o.h)))+1);fill(0,w.t,o.y,o.w,o.n,g.RGBA,o.d)})}
function drop(k){if(k==="duet"&&small&&FL&&!all.some(function(q){return q.k===k&&q.near}))FL.free();var w=PH[k];if(!w||!w.ok||all.some(function(q){return q.k===k&&q.near}))return;g.deleteTexture(w.t);delete PH[k]}
/* the plunge: moments of a fluid that was solved in full, and a map of how each flows into the next. All of them wait on the graphics chip
   before the scroll arrives, so the scroll itself loads nothing. A phone keeps every second one: the map fills the rest */
var W0=4,W1=48,ST=small?2:1,fall=function(p){if(p<.26)return W0;var x=(p-.26)/.48;return W0+(W1-W0)*Math.min(1,x*x/(x+.08)*1.08)},FL=null;
function fluid(b){if(FL||dead||lt)return;var gone=false,d=b.replace(/[^\\/]*$/,"")+(small?"dive-m/":"dive/"),F={},map=null,ord=[],n=0,i;for(i=W0;i<=W1;i+=ST)ord.push(i);
/* first every fourth moment, then those between: something true to show from early on */
ord.sort(function(a,b){var x=(a-W0)%4?1:0,y=(b-W0)%4?1:0;return x-y||a-b});
function next(){if(!ord.length||dead||gone||lt)return;var k=ord.shift();send({k:"water",u:d+(k<10?"0":"")+k+".webp"},function(o){if(o.end||gone||lt)return;if(o.bad){if(++n<12)ord.push(k);return setTimeout(next,700)}var a=sheet(1,g.R8,o.w,o.h),c=sheet(6,g.RGBA8,o.cw,o.ch);fill(1,a,0,o.w,o.h,g.RED,o.Y);jobs.unshift(function(){if(gone||lt)return;fill(6,c,0,o.cw,o.ch,g.RGBA,o.C);F[k]=[a,c];if(Object.keys(F).length===(W1-W0)/ST+1)why("water ready");kick()});next()})}
send({k:"map",u:d+"flow.webp"},function(o){if(o.d&&!gone&&!lt){map=sheet(3,g.RGBA8,o.w,o.h);fill(3,map,0,o.w,o.h,g.RGBA,o.d)}});next();next();
FL={free:function(){gone=true;for(var q in F)F[q].forEach(function(t){g.deleteTexture(t)});F={};if(map)g.deleteTexture(map);map=null;FL=null},at:function(f,o){var i=Math.min((W1-W0)/ST-1,Math.floor((f-W0)/ST)),k=W0+i*ST,x=F[k],y=F[k+ST];o.FW=map;if(x&&y&&map)o.fw=[(f-k)/ST,ST-1,i%8,Math.floor(i/8)];
else{var z=null,e=1e9;for(var q in F)if(Math.abs(q-f)<e){e=Math.abs(q-f);z=F[q]}if(!z)return false;x=y=z;o.fw=[0,ST-1,0,0]}o.P=x[0];o.Q1=x[1];o.P2=y[0];o.Q2=y[1];return true}}}
/* how sharply to draw. Q while the page moves, Z while it rests. Sharpness is given up only if that truly buys smoothness */
var top_=(devicePixelRatio||1)<1.5&&!small&&innerWidth*innerHeight<2.3e6?1.3:1,Q=top_,Z=top_,sum=0,cnt=0,before=0,vain=0,mv=0,rs=0,rc=0,lock=0,ld=0,tg=0;
function size(q){if(!q.w||q.sm!==small){q.w=q.f.clientWidth;q.h_=q.f.clientHeight;q.sm=small}var W=q.w,h=q.h_;if(!W||!h)return false;var d=Math.min(devicePixelRatio||1,small?2.6:2)*(small?FIX:rs?Z:Q),m=small?2.4e6:4.6e6;d=Math.min(d,Math.sqrt(m/(W*h)));q.X=Math.round(W*d);q.Y=Math.round(h*d);return true}
function can(k){return !dead&&!lt&&(!small||set_)&&!BAD[k]&&PH[k]&&PH[k].ok&&R.ready(k)}
var hand=[0,0,0],hot=0,K=0;
/* a phone measures itself once, before anything moves, and then nothing changes under the finger: every world is compiled, drawn out of
   sight and timed; the sharpness that leaves room for sixty pictures a second is set for good */
var FIX=1,FULL=false,set_=false;
var warm_=0,base=0,ms_=0,mc_=0,strike=0,clk=0,sp_=1;if(small)(function(){var a=[],p=0;requestAnimationFrame(function f(t){if(p)a.push(t-p);p=t;if(a.length<16)requestAnimationFrame(f);else base=a.sort(function(x,y){return x-y})[7]})})();
function tune(){var ks=["icon","duet","tria","sillage","eclipse"],q=S.filter(function(s){return s.l.offsetParent})[0]||H.filter(function(h){return h.h.offsetParent})[0],worst=0,t0=performance.now(),i=0;ks.forEach(function(k){R.make(k)});
function end(){if(set_)return;FIX=worst>8?Math.max(worst>16?.55:.72,Math.sqrt(8/worst)):1;FULL=worst*FIX*FIX<7;set_=true;if(worst*FIX*FIX>14&&!/[?&]draw/.test(location.search))return lite("too heavy, "+worst.toFixed(0)+" ms");why("one picture costs "+worst.toFixed(1)+" ms at most, sharpness "+Math.round(FIX*100)+"%, "+(FULL?60:30)+" a second at rest, ready after "+Math.round(performance.now()-t0)+" ms");kick()}
function measure(){if(dead||set_)return;if(i>=ks.length||performance.now()-t0>5000)return end();var k=ks[i];if(BAD[k]||!R.ready(k)||!q||!size(q)){i++;return measure()}
/* a slow reading is taken again: something else may have been in its way */
R.cost(k,q.X,q.Y,function(a){if(a<=7)return done(a);R.cost(k,q.X,q.Y,function(b){done(Math.min(a,b))})});function done(ms){why(k+" "+ms.toFixed(1)+" ms");worst=Math.max(worst,ms);i++;setTimeout(measure,0)}}
(function wait(){if(dead)return;if(ks.every(function(k){return BAD[k]||R.ready(k)})||performance.now()-t0>4000)return setTimeout(measure,60);setTimeout(wait,30)})()}
function paint(q,C,t){if(!can(q.k)||!size(q))return false;var p=Math.max(0,Math.min(1,(C-.06)/.80)),o={C:C,p:p,T:3+p*5+(calm?0:clk/1000%600),M:q.w<q.h_*1.12?1:0,J:PH[q.k].t,X:q.X,Y:q.Y,K:q===act?K:0,H:q===act?hand:null,z:small?3.5:3};
if(q.k==="duet"){if(!FL)return false;o.fr=fall(p);if(!FL.at(o.fr,o))return false}
if(G.width!==q.X||G.height!==q.Y){G.width=q.X;G.height=q.Y}if(!R.draw(q.k,o))return false;q.C=C;if(!q.on){q.on=1;why(q.k+" drawn "+q.X+"x"+q.Y+" gl "+g.getError())}return true}
/* the one drawing surface sits in the stage that is being watched. A stage that is only passing keeps a still of its last moment */
var act=null,shown=0;
/* a phone copies nothing: under the drawing lies the stage's own picture, of its first moment or of its last, already unpacked */
function under(q){if(q.c.style.display!=="none")q.c.style.display="none";var e=q.cur>.55?"-s":"";if(q.un===e||q.un===undefined&&!e)return;q.un=e;var b=q.f.getAttribute("data-b");q.f.querySelector("source").srcset=b+"m"+e+".webp"}
function keep(q){if(small)return under(q);var c=q.c;if(c.width!==q.X||c.height!==q.Y){c.width=q.X;c.height=q.Y}q.x.drawImage(G,0,0);q.kc=q.cur;q.f.classList.add("ok")}
function stage(f,k){var c=f.querySelector("canvas");return{f:f,k:k,c:c,x:c.getContext("2d",{alpha:false}),near:false,seen:false,C:-1}}
var S=A(".f74").map(function(l){var q=stage(l.querySelector(".fr74"),l.getAttribute("data-k"));q.l=l;q.st=l.querySelector(".st74");q.sk=l.querySelector(".sk74");q.cur=-1;return q}),H=A(".h74").map(function(h){var q=stage(h.querySelector(".fr74"),h.getAttribute("data-h"));q.t=0;q.h=h;return q}),all=S.concat(H);
/* how far the scroll has brought each stage: it plays while its top goes from a to b */
function span(s){var r=s.l.getBoundingClientRect();if(!r.height)return null;var a=TOP+(small?70:90),b=TOP-(r.height-s.sk.offsetHeight)*(small?.94:.88),y=r.top+scrollY;if(y<a)a=Math.max(y,TOP+20);return{a:a,b:b,t:r.top,y:y,h:r.height}}
function goal(s){var r=span(s);if(!r)return-1;s.vis=Math.min(innerHeight,r.t+r.h)-Math.max(TOP,r.t);/* how far the card is open: closed while it arrives, open while the film plays, closed again over the last of its stay */
if(!small&&!hush){var vh=innerHeight,p0=Math.min(TOP+vh*.34,r.y-6),p1=TOP-vh*.06,left=r.t+r.h-TOP-s.sk.offsetHeight+8,k=Math.min(Math.max(0,Math.min(1,(p0-r.t)/(p0-p1))),Math.max(0,Math.min(1,left/(vh*.24))));s.go=k*k*(3-2*k)}else s.go=0;
var o=r.t+r.h<=TOP-8+s.sk.offsetHeight;if(s.pk&&o!==s.off){s.off=o;if(!o)peek(s);s.pk.classList.toggle("off",o)}return hush?1:Math.max(0,Math.min(1,(r.a-r.t)/(r.a-r.b)))}
/* a symbol leads to the first moment of its stage and then plays it, by scrolling. A finger, a wheel or a key takes the page back */
var trip=0;function halt(){trip++;hold=0}["wheel","touchstart","keydown","pointerdown"].forEach(function(n){addEventListener(n,halt,{passive:true})});
/* a card whose straight sides flow into its corners with no visible joint: the curvature grows and falls evenly, unlike a quarter of a circle */
function card(l,r,h,k){var F=function(v){return v.toFixed(2)},a=[1.52866,1.08849,.86841,.63149,.37282,.16906,.07491],m=Math.min(1,h/2/(1.53*k||1)),c=a.map(function(v){return v*k*m}),P=function(x,y){return F(x)+" "+F(y)},q=function(X,Y,u,v,w){/* one corner, from side to side; w: first along x */
var p=function(i,j){return w?P(X+u*c[i],Y+v*(j<0?0:c[j])):P(X+u*(j<0?0:c[j]),Y+v*c[i])};return p(0,-1)+"C"+p(1,-1)+" "+p(2,-1)+" "+p(3,6)+"C"+p(4,5)+" "+p(5,4)+" "+p(6,3)+"C"+(w?P(X,Y+v*c[2])+" "+P(X,Y+v*c[1])+" "+P(X,Y+v*c[0]):P(X+u*c[2],Y)+" "+P(X+u*c[1],Y)+" "+P(X+u*c[0],Y))};
/* half a point past the edge, so that the edge itself stays the element's own, sharp */h+=.5;return"M"+q(r,-.5,-1,1,1)+"L"+q(r,h,-1,-1,0)+"L"+q(l,h,1,-1,1)+"L"+q(l,-.5,1,1,0)+"Z"}
function call(q){var b=q.f.getAttribute("data-b");if(lt)return;if(small&&!q.pre){q.pre=new Image;q.pre.src=b+"m-s.webp"}R.make(q.k);photo(q.k,b);if(q.k==="duet")fluid(b)}
var jump=ride;ride=calm?jump:function(l){var s=S.filter(function(q){return q.l===l})[0],id=++trip,E=function(t){return t<.5?2*t*t:1-Math.pow(2-2*t,2)/2};if(hush)return scrollTo({top:l.getBoundingClientRect().top+scrollY-TOP+8,behavior:"smooth"});call(s);hold=s.k;where();
function go(to,ms,then){var y0=scrollY,t0=0;function f(t){if(id!==trip)return;t0=t0||t;var q=Math.min(1,(t-t0)/ms);scrollTo({top:y0+(to()-y0)*E(q),behavior:"instant"});q<1?requestAnimationFrame(f):then()}requestAnimationFrame(f)}
go(function(){return Math.max(0,span(s).y-TOP)},700,function(){var n=0;(function z(){if(id!==trip)return;if(!can(s.k)&&!BAD[s.k]&&++n<60)return setTimeout(z,50);go(function(){var r=span(s);return r.y-r.b},8500,function(){hold=0;where()})})()})};
/* when each name is written: after its piece has had its moment. Going back up it leaves a little later than it came, so it never flickers */
var WHEN={icon:.57,duet:.72,tria:.70,sillage:.58,eclipse:.76};document.documentElement.classList.add("go74");
function say(s,e,v){var w=WHEN[s.k],on=v>(s.in?w-.05:w);if(on!==!!s.in){s.in=on;e.classList.toggle("on74",on);if(on)hint(s,0);else if(s.l)clearTimeout(ht);if(on&&s.h)dispatchEvent(new CustomEvent("name74",{detail:s.k}));
/* with the name comes the world's own answer, once, from the piece itself: nobody has to find it by touching */
if(on&&s===act&&!calm&&!hush&&s.l&&!K&&s.k!=="duet"&&s.k!=="eclipse"){var W=s.f.clientWidth/s.f.clientHeight,m=W<1.12;hand[0]=m?0:-.16*Math.min(W,2.15);hand[1]=m?.19:0;K=1}}}
/* the hand: once in a lifetime of this device, when a first scene has come to rest and nobody has touched it. It comes, presses, and the
   true answer of the scene plays from under its finger; then it goes. It never catches a touch, and the reader's own touch sends it away */
var met=false,ht=0,hn=null;try{var n_=+localStorage.getItem("hand74")||0;met=n_>2||!!sessionStorage.getItem("hand74")}catch(e){}
function known(){met=true;clearTimeout(ht);try{localStorage.setItem("hand74","9")}catch(e){}if(hn){var h=hn;hn=null;h.animate([{opacity:1},{opacity:0}],{duration:180,fill:"forwards"}).onfinish=function(){h.remove()}}}
function hint(s,n){clearTimeout(ht);if(met||calm||hush||!s.l||!document.body.animate)return;ht=setTimeout(function(){if(met||hush||!s.in)return;if(act!==s||K>0||!rs||document.hidden)return n<40&&hint(s,n+1);show(s)},n?500:1500)}
function show(s){var m=s.f.clientWidth<s.f.clientHeight*1.12,x=m?.73:.55,y=m?.40:.60,h=hn=document.createElement("div"),E="cubic-bezier(.25,.8,.25,1)";h.className="hn74";h.setAttribute("aria-hidden","true");h.style.left=x*100+"%";h.style.top=y*100+"%";
h.innerHTML='<i></i><svg viewBox="0 0 48 60"><path fill="#fff" stroke="rgba(20,14,8,.28)" stroke-width=".7" stroke-linejoin="round" d="M17 34V8.5a4.2 4.2 0 0 1 8.4 0V25c0-2.3 1.7-3.9 3.8-3.9s3.8 1.6 3.8 3.9v1.4c0-2.2 1.6-3.7 3.6-3.7s3.7 1.5 3.7 3.8v1.9c.2-1.8 1.5-2.9 3.1-2.9 1.9 0 3.3 1.4 3.3 3.6V42c0 9.5-5.8 15.5-14.8 15.5-7 0-10.4-2.6-13.7-7.6L7.6 36.8c-1.3-2.1-.9-4.2.8-5.3 1.8-1.1 4-.6 5.4 1z"/><path fill="none" stroke="rgba(20,14,8,.26)" stroke-width=".9" stroke-linecap="round" d="M25.4 25v8.6M33 26.6v7.2M40.3 28.6v5.8"/></svg>';s.st.appendChild(h);
var v=h.lastChild,T=function(a,b,z,o){return{transform:"translate("+a+"px,"+b+"px) rotate(-14deg) scale("+z+")",opacity:o}};
v.animate([Object.assign(T(46,96,1.06,0),{easing:E}),Object.assign(T(5,13,1.05,1),{offset:.34,easing:"ease-in-out"}),Object.assign(T(5,13,1.05,1),{offset:.44,easing:"cubic-bezier(.5,0,.6,1)"}),Object.assign(T(0,0,.93,1),{offset:.52,easing:"ease-out"}),Object.assign(T(0,0,.93,1),{offset:.57,easing:E}),Object.assign(T(4,11,1.03,1),{offset:.70,easing:"ease-in"}),T(40,84,1.05,0)],{duration:2500,fill:"forwards"}).onfinish=function(){h.remove();if(hn===h)hn=null};
setTimeout(function(){if(hn!==h)return;met=true;try{localStorage.setItem("hand74",(+localStorage.getItem("hand74")||0)+1);sessionStorage.setItem("hand74","1")}catch(e){}h.firstChild.animate([{transform:"scale(.25)",opacity:.95},{transform:"scale(1.5)",opacity:0}],{duration:760,easing:"cubic-bezier(.2,.7,.3,1)"});if(act===s&&!hush){hand[0]=(x-.5)*s.f.clientWidth/s.f.clientHeight;hand[1]=.5-y;K=1;kick()}},1290)}
/* how wide the button beside the pause is (css: --cw) */
function pair(){A(".st74").forEach(function(t){var a=t.querySelector(".ft74>a");if(a&&a.offsetWidth)t.style.setProperty("--cw",a.offsetWidth+"px")})}pair();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(pair);
/* the likeness of the first pieces, under each film */
function peek(s){if(hush||still)return;var G_=getComputedStyle(s.l.parentNode),n=G_.gridTemplateColumns.split(" ").length,c=[],e=s.l.nextElementSibling;for(;e&&c.length<n&&e.classList.contains("c");e=e.nextElementSibling)if(!e.hidden)c.push(e);var key=c.map(function(e){return e.getAttribute("data-id")+e.getAttribute("data-g")}).join()+n;if(key===s.key)return;s.key=key;
if(!s.pk){s.pk=document.createElement("div");s.pk.className="pk74";s.pk.setAttribute("aria-hidden","true");s.pk.inert=false;s.sk.appendChild(s.pk);s.pk.addEventListener("click",function(v){var b=s.pk.firstChild.children,i=0;for(;i<b.length;i++){var r=b[i].getBoundingClientRect();if(v.clientX>=r.left&&v.clientX<=r.right&&s.row[i])return s.row[i].querySelector("a").click()}})}
s.row=c;var d=document.createElement("div");d.style.gridTemplateColumns="repeat("+n+",minmax(0,1fr))";d.style.columnGap=G_.columnGap;s.pk.style.paddingTop=G_.rowGap;c.forEach(function(e){var x=e.cloneNode(true);x.removeAttribute("data-id");[].forEach.call(x.querySelectorAll("[id]"),function(y){y.removeAttribute("id")});[].forEach.call(x.querySelectorAll("a,button"),function(y){y.tabIndex=-1});[].forEach.call(x.querySelectorAll(".on"),function(y){y.remove()});d.appendChild(x)});s.pk.textContent="";s.pk.appendChild(d)}
function quiet(v,by){hush=v;halt();var q=by&&by.closest(".st74"),y=q&&q.getBoundingClientRect().top;document.documentElement.classList.toggle("quiet74",v);A(".q74").forEach(function(b){var t=b.getAttribute(v?"data-b":"data-a");b.setAttribute("aria-pressed",v);b.setAttribute("aria-label",t);b.lastElementChild.textContent=t});
S.forEach(function(s){s.cur=v?.80:-1;s.qv=null;s.C=-1});if(q){var l=q.parentNode,t=l.getBoundingClientRect().top+scrollY;scrollTo({top:Math.max(0,v?t-(y||TOP):t-TOP+(small?8:8)),behavior:"instant"})}try{localStorage.setItem("fx74",v?"0":"1")}catch(e){}kick()}
A(".q74").forEach(function(b){b.addEventListener("click",function(e){e.stopPropagation();quiet(!hush,b)})});
addEventListener("play74",function(e){H.forEach(function(h){if(h.k===e.detail){h.t=0;h.cur=0;h.C=-1;h.nx=0;h.in=false;h.h.classList.remove("on74")}});kick()});
var raf=0,last=0;function kick(){if(!raf&&!dead){last=0;raf=requestAnimationFrame(tick)}}
var ST_={},tl=0;function note(k,d){var o=ST_[k]=ST_[k]||{n:0,ms:0,slow:0,max:0};o.n++;o.ms+=d;if(d>25)o.slow++;o.max=Math.max(o.max,d);if(performance.now()-tl>700){tl=performance.now();var b=Y_.b=Y_.b||Y_.insertBefore(document.createElement("b"),Y_.firstChild);b.textContent=Object.keys(ST_).map(function(k){var o=ST_[k];return k+": "+Math.round(1000*o.n/o.ms)+" fps, slow "+o.slow+"/"+o.n+", worst "+Math.round(o.max)+" ms"}).join("\\n")+"\\n\\n"}}
function tick(t){raf=0;/* a screen of 120 a second is drawn 60 times */if(small&&last&&t-last<10.5){raf=requestAnimationFrame(tick);return}var dt=last?t-last:16,go=false,was=rs;if(Y_&&act&&!rs&&last&&dt<900)note(act.k,dt);
/* a phone that was quick when cold can tire. While the page moves its true pace is watched against its own best; twice it is given a
   lighter picture, and if that is not enough, the pictures alone */
if(small&&last&&dt<250&&!rs&&act&&set_&&!lt){ms_+=dt;if(++mc_>=22){var av_=ms_/mc_;ms_=mc_=0;if(av_>Math.max(23,(base||16.7)*1.45+2)){why("slow: "+av_.toFixed(0)+" ms");if((++strike>2||FIX*.8<.55)&&!/[?&]draw/.test(location.search))/* never a coarse picture: a sharp still one is better */lite("the scroll was not smooth");else FIX=Math.max(.55,FIX*.8)}else strike=Math.max(0,strike-.2)}}
if(!small&&last&&dt<1600&&!rs&&act&&!lt){sum+=Math.min(dt,300);if(++cnt>=(warm_?20:8)||cnt>3&&sum>700){var av=sum/cnt;sum=cnt=0;warm_=1;if(av>34&&(Q<=.66||lock>1||av>70)&&!/[?&]draw/.test(location.search)){if((strike+=av>110?1.5:1)>2)lite("this computer draws slowly, "+av.toFixed(0)+" ms")}else strike=Math.max(0,strike-.5);if(Y_)why((act?act.k:"")+" "+Math.round(1000/av)+" fps, sharpness "+Math.round(Q*100)+"%");
/* a slower picture that did not become faster with fewer points was never held up by them: the points come back */
if(before){if(av>before*.9){if(++vain>1){Q=Z;lock=2}}else vain=0;before=0}if(av>21&&Q>.62&&lock<2){before=av;Q=Math.max(.62,Q*(av>42?.62:av>29?.74:.84))}}}last=t;dt=Math.min(60,dt);
/* at rest nothing moves fast: thirty pictures a second look the same and spare the battery */
rs=t-mv>260&&!H.some(function(h){return h.seen&&h.t<1})?1:0;if(rs!==was){if(Q!==Z)tg++;ld=0;sum=cnt=rc=before=0}
if(rs&&ld){var g_=t-ld;if(g_<(hot||K>0||FULL&&!small?12:31)){raf=requestAnimationFrame(tick);return}if(!small&&g_<500&&!hot&&!K){rc=rc?rc*.9+g_*.1:g_;if(++cnt>=26){cnt=0;if(rc>46&&Z>.8){Z=Math.max(.8,Z>1?1:Z*.86);lock=lock||1}else if(rc<37&&Z<top_&&!lock)Z=Math.min(top_,Z+.2)}}}var el=ld?Math.min(80,t-ld):dt;ld=t;
/* nobody touches the phone: after a while the world comes to rest too, slowly, and the phone cools */
var idle=small&&t-mv>8000&&!hot&&!K;sp_+=((idle?0:1)-sp_)*(1-Math.exp(-el/600));clk+=el*sp_;
/* the reader's own light, and what a touch set off */
if(K>0)K=Math.max(0,K-el/(act&&act.k==="eclipse"?2500:1700));hand[2]+=((hot?1:0)-hand[2])*(1-Math.exp(-el/180));if(hand[2]<.004&&!hot)hand[2]=0;if(K||hand[2])go=true;
var best=null;S.map(function(s){return s.near?goal(s):-1}).forEach(function(v,i){var s=S[i];if(v<0)return;if(s.cur<0)s.cur=hush?.80:v;else s.cur+=(v-s.cur)*(1-Math.exp(-dt/(hush?900:small?80:130)));if(Math.abs(v-s.cur)<.0004)s.cur=v;else{go=true;mv=t}
if(!small){if(s.o==null||hush)s.o=s.go;else s.o+=(s.go-s.o)*(1-Math.exp(-dt/90));if(Math.abs(s.go-s.o)<.0008)s.o=s.go;else go=true;if(s.o!==s.oq||!s.gut){s.oq=s.o;var W=s.st.offsetWidth,H_=s.st.offsetHeight;if(W){s.gut=Math.max(innerWidth*.055,16);var x=s.gut*(1-s.o);s.st.style.clipPath='path("'+card(x,W-x,H_,Math.max(40,Math.min(84,innerWidth*.03))*Math.pow(1-s.o,.7))+'")'}}}else if(s.oq!=null){s.oq=s.o=null;s.st.style.clipPath=""}
if(s.qv!==s.cur){s.qv=s.cur;say(s,s.st,s.cur);var b=(hush?1:s.cur).toFixed(3);if(J[i]&&b!==s.qb)J[i].lastElementChild.style.setProperty("--w",s.qb=b)}
if(s.seen&&(!best||s.vis>best.vis))best=s});
H.forEach(function(h){if(!h.seen||h.h.classList.contains("out74"))return;best=h;if(!can(h.k)&&!lt&&!BAD[h.k]){go=true;return}var t_=h.t;h.t=Math.min(1,h.t+el/9000);if(t_<1&&h.t>=1)dispatchEvent(new CustomEvent("end74",{detail:h.k}));if(h.t>.6&&!h.nx){h.nx=1;var n_=H[(H.indexOf(h)+1)%H.length];if(n_!==h&&!lt&&H.length>1&&n_.h.parentNode===h.h.parentNode)call(n_)}J.forEach(function(a){if(a.getAttribute("data-j")===h.k)a.lastElementChild.style.setProperty("--w",h.t.toFixed(3))});if(lt&&h.im){if(!h.im.src)h.im.src=h.f.getAttribute("data-b")+(small?"m-s":"d-s")+".webp";var l_=Math.max(0,Math.min(1,(h.t-.3)/.3));h.im.style.opacity=l_}if(h.t<1)go=true;var x=h.t;h.cur=x*x*(3-2*x);say(h,h.h,h.cur)});
/* a still of a stage that waits off the screen is a large copy: it is made while the page rests, one at a time, never under a moving scroll */
if(!small){var one=0;all.forEach(function(s){if(one&&!s.seen||!(s.seen||rs&&s.near)||s===best||s===act||s.cur<0)return;if((s.C<0||s.seen&&Math.abs(s.C-s.cur)>.004)&&paint(s,s.cur,t)){keep(s);one=1}else if(!s.seen&&s.C<0&&can(s.k))go=true})}
if(best&&best!==act){if(act&&act.on&&act.near){if(small||act.seen&&paint(act,act.cur,t))keep(act);else act.C=-1}if(can(best.k)){act=best;K=0}}
if(act&&act===best){if(small&&rs&&act.cur>=0)under(act);if(paint(act,act.cur,t)){if(G.parentNode!==act.f){if(small||act.kc==null||Math.abs(act.kc-act.cur)>.015)keep(act);G.style.visibility="hidden";act.f.appendChild(G);shown=0}else if(++shown===3)G.style.visibility="";act.f.classList.add("ok")}if(!calm&&!(idle&&sp_<.02))go=true}else if(best&&!BAD[best.k]&&!lt)go=true;
if(lt)S.forEach(function(s){if(!s.near||s.cur<0)return;if(!s.im.src)s.im.src=s.f.getAttribute("data-b")+(small?"m-s":"d-s")+".webp";var x=Math.max(0,Math.min(1,(s.cur-.22)/.34));x=(x*x*(3-2*x)).toFixed(3);if(x!==s.lx)s.im.style.opacity=s.lx=x});
if(go)raf=requestAnimationFrame(tick)}
addEventListener("scroll",function(){mv=performance.now();rs=0;kick()},{passive:true});/* the phone's own bars come and go with the scroll: that is not a new size */var wide=innerWidth;addEventListener("resize",function(){if(small&&innerWidth===wide)return;wide=innerWidth;pair();small=M("(max-width:760px)");all.forEach(function(q){q.w=0;q.gut=0;if(q.sk&&q.near)peek(q)});kick()});if(window.ResizeObserver){var RO=new ResizeObserver(function(es){es.forEach(function(e){all.forEach(function(q){if(q.f===e.target)q.w=0})});kick()});all.forEach(function(q){RO.observe(q.f)})}
/* the light of the pointer, and the touch */
all.forEach(function(q){var at=function(e){if(K>0&&e.type!=="click")return;var r=q.f.getBoundingClientRect();hand[0]=(e.clientX-r.left-r.width/2)/r.height;hand[1]=-(e.clientY-r.top-r.height/2)/r.height},b=q.st||q.h;
b.addEventListener("pointermove",function(e){if(q===act){at(e);hot=1;kick()}},{passive:true});b.addEventListener("pointerdown",function(e){mv=performance.now();if(q===act){at(e);hot=1;kick()}},{passive:true});["pointerleave","pointercancel","pointerup"].forEach(function(n){b.addEventListener(n,function(e){if(n!=="pointerup"||e.pointerType!=="mouse"){hot=0;kick()}},{passive:true})});
b.addEventListener("click",function(e){if(q!==act||calm||e.target.closest("a,button"))return;known();at(e);K=1;kick()})});
var O=new IntersectionObserver(function(es){es.forEach(function(e){all.forEach(function(q){if(q.f===e.target){q.near=e.isIntersecting;if(q.near){call(q);if(q.sk)peek(q);kick()}else{q.C=-1;drop(q.k)}}})})},{rootMargin:"160% 0px"}),V=new IntersectionObserver(function(es){es.forEach(function(e){all.forEach(function(q){if(q.f===e.target){q.seen=e.isIntersecting;if(q.seen)kick()}})})},{rootMargin:"4% 0px"});
all.forEach(function(q){O.observe(q.f);V.observe(q.f)});if(hush)quiet(true);
/* while the page is quiet: the other worlds are compiled, and what they will need is brought closer */
var rest=["icon","duet","tria","sillage","eclipse"],thrift=navigator.connection&&navigator.connection.saveData;
if(small){tune();/* the others are only brought to the phone, not unpacked: what is far weighs nothing */if(!thrift)setTimeout(function(){if(!lt)rest.slice(1).forEach(function(k){var s=S.filter(function(q){return q.k===k&&q.l.offsetParent})[0];if(s)fetch(s.f.getAttribute("data-b")+"p-m.webp").then(function(r){return r.blob()}).catch(function(){})})},2500)}
else (function next(){if(!rest.length||dead)return;(window.requestIdleCallback||setTimeout)(function(){var k=rest.shift(),s=S.filter(function(q){return q.k===k&&q.l.offsetParent})[0];if(s){R.make(k);var n=0;(function warm(){if(!R.ready(k)&&!BAD[k]&&n++<200)setTimeout(warm,60)})();if(!thrift){var b=s.f.getAttribute("data-b");if(k==="duet")fluid(b);else fetch(b+(big?"p":"p-m")+".webp").then(function(r){return r.blob()}).catch(function(){})}}setTimeout(next,700)},{timeout:4000})})();
})();`;
