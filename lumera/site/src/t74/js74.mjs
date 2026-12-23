import { RENDER } from "./render74.mjs";
/* the collections' stages. Nothing here is a film: each frame is computed for the place the scroll is at, at the screen's own
   resolution, by one shared graphics context that draws for whichever stage is on the screen */
export const JS_F74 = `(function(){"use strict";
var A=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},M=function(q){return matchMedia(q).matches},small=M("(max-width:760px)"),TOP=small?127:150,J=A(".j74 a"),hold=0,
calm=M("(prefers-reduced-motion:reduce)"),still=!("IntersectionObserver"in window),
/* ?why on the address says on the page itself what the phone could and could not do */
Y_=/[?&]why/.test(location.search)?document.body.appendChild(document.createElement("pre")):null,why=function(t){if(Y_){Y_.style.cssText="position:fixed;z-index:99999;left:8px;right:8px;bottom:70px;margin:0;padding:10px;background:#000c;color:#fff;font:12px/1.4 monospace;white-space:pre-wrap;pointer-events:none;direction:ltr;text-align:left";Y_.textContent+=t+"\\n"}};
/* which collection is on the screen */
var at="",where=function(){var v=innerHeight,k="";A(".h74").forEach(function(h){if(h.offsetParent)k=h.getAttribute("data-h")});if(!k)A(".gr>.oth").forEach(function(l){if(l.offsetParent&&l.getBoundingClientRect().top<v*.55)k=l.getAttribute("data-k")||""});if(hold)k=hold;if(k===at)return;at=k;J.forEach(function(a){a.getAttribute("data-j")===k?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")})};
where();addEventListener("scroll",where,{passive:true});document.addEventListener("click",function(){setTimeout(where,60)});
var ride=function(l){scrollTo({top:l.getBoundingClientRect().top+scrollY-TOP,behavior:"auto"})};
J.forEach(function(a){a.addEventListener("click",function(e){var l=document.querySelector('.f74[data-k="'+a.getAttribute("data-j")+'"]');if(!l||!l.offsetParent||e.metaKey||e.ctrlKey)return;e.preventDefault();ride(l)})});
function settle(f){f.classList.remove("ok");var b=f.getAttribute("data-b");f.querySelector("source").srcset=b+"m-s.webp";f.querySelector("img").src=b+"d-s.webp"}
var G=null,g=null,R=null,dead=false;${RENDER}
if(!still){G=document.createElement("canvas");g=G.getContext("webgl2",{alpha:false,preserveDrawingBuffer:true,antialias:false,depth:false,stencil:false,powerPreference:"high-performance"});if(!g||g.getParameter(g.MAX_TEXTURE_SIZE)<3400)still=true;why(g?"webgl2 ok, max "+g.getParameter(g.MAX_TEXTURE_SIZE):"no webgl2")}
if(still){document.documentElement.classList.add("still74");A(".fr74").forEach(settle);return}
var af=g.getExtension("EXT_texture_filter_anisotropic"),big=!small&&g.getParameter(g.MAX_TEXTURE_SIZE)>=4096,BAD={};
function lost(k,m){why(k+" "+m);BAD[k]=1;all.forEach(function(q){if(q.k===k)settle(q.f)})}
R=Renderer(g,small,lost);
G.addEventListener("webglcontextlost",function(e){e.preventDefault();dead=true;why("context lost");A(".fr74").forEach(settle)});
/* a picture is unpacked off the page's own thread */
function pic(x){return new Promise(function(ok,no){var m=new Image;m.onload=function(){ok(m)};m.onerror=no;m.src=URL.createObjectURL(x)})}
function unpack(x,a){if(!window.createImageBitmap)return pic(x);try{return createImageBitmap(x,a?{premultiplyAlpha:"none"}:undefined).catch(function(){return pic(x)})}catch(e){return pic(x)}}
function file(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.blob()})}
/* the pieces' photographs. A large one goes to the graphics chip a strip at a time, one strip to a frame, so no frame waits for it */
var PH={};
function photo(k,b){var w=PH[k];if(w||BAD[k]||dead)return;w=PH[k]={ok:0,t:null};file(b+(big?"p":"p-m")+".webp").then(function(x){return unpack(x,1)}).then(function(m){if(dead)return;var X=m.width||m.naturalWidth,Y=m.height||m.naturalHeight,t=w.t=g.createTexture(),y=0,N=m.close?256:Y;
g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,Math.floor(Math.log2(Math.max(X,Y)))+1,g.RGBA8,X,Y);
return new Promise(function(ok){(function strip(){if(dead||PH[k]!==w){if(m.close)m.close();return}if(y>=Y){if(m.close)m.close();g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);if(af)g.texParameterf(g.TEXTURE_2D,af.TEXTURE_MAX_ANISOTROPY_EXT,small?2:4);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);w.ok=1;why(k+" photo ok");kick();return ok()}
var h=Math.min(N,Y-y),put=function(s){if(PH[k]===w&&!dead){g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t);g.texSubImage2D(g.TEXTURE_2D,0,0,y,g.RGBA,g.UNSIGNED_BYTE,s)}if(s!==m&&s.close)s.close();y+=h;requestAnimationFrame(strip)};
if(h===Y)return put(m);var one;try{one=createImageBitmap(m,0,y,X,h,{premultiplyAlpha:"none"})}catch(e){one=createImageBitmap(m,0,y,X,h)}one.catch(function(){return createImageBitmap(m,0,y,X,h)}).then(put)})()})}).catch(function(e){lost(k,"photo: "+e)})}
function drop(k){var w=PH[k];if(!w||!w.ok||all.some(function(q){return q.k===k&&q.near}))return;g.deleteTexture(w.t);delete PH[k]}
/* the plunge: 45 moments of a fluid that was solved in full, and a map of how each flows into the next. Small files; only the few around
   the scroll are unpacked, and a frame sends the graphics chip one new moment at the most */
var W0=4,W1=48,fall=function(p){if(p<.26)return W0;var x=(p-.26)/.48;return W0+(W1-W0)*Math.min(1,x*x/(x+.08)*1.08)},FL=null;
function fluid(b){if(FL||dead)return;var d=b.replace(/[^\\/]*$/,"")+(small?"dive-m/":"dive/"),B={},U={},busy={},n=0,bad={},want=W0,dir=1,SL=[],map=null,ord=[],i,win=small?4:6;for(i=W0;i<=W1;i++)ord.push(i);
/* first every fourth moment, then those between: something true to show from early on */
ord.sort(function(a,b){var x=(a-W0)%4?1:0,y=(b-W0)%4?1:0;return x-y||a-b});
function get(){while(n<4&&ord.length){(function(k){n++;file(d+(k<10?"0":"")+k+".webp").then(function(x){B[k]=x;n--;get();open();kick()},function(){n--;bad[k]=(bad[k]||0)+1;if(bad[k]<4)ord.push(k);setTimeout(get,900)})})(ord.shift())}}
function open(){var go=[],s;for(s=0;s<=win;s++)[want+s*dir,want+(s+1)*dir,want-s*dir].forEach(function(k){if(B[k]&&!U[k]&&!busy[k]&&!on(k)&&go.indexOf(k)<0)go.push(k)});var free=2-Object.keys(busy).length;go.slice(0,Math.max(0,free)).forEach(function(k){busy[k]=1;unpack(B[k]).then(function(m){delete busy[k];U[k]=m;for(var z in U)if(Math.abs(z-want)>win+3){if(U[z].close)U[z].close();delete U[z]}kick();open()},function(){delete busy[k]})})}
function on(k){for(var i=0;i<SL.length;i++)if(SL[i].k===k)return SL[i];return null}
function tex(w,h){var t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA8,w,h);[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]].forEach(function(z){g.texParameteri(g.TEXTURE_2D,z[0],z[1])});return t}
function load(k){var m=U[k],s=null,X=m.width,Y=m.height;if(SL.length<(small?5:7)){g.activeTexture(g.TEXTURE1);s={t:tex(X,Y)};SL.push(s)}else SL.forEach(function(q){if(!s||Math.abs(q.k-want-dir)>Math.abs(s.k-want-dir))s=q});g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,s.t);g.texSubImage2D(g.TEXTURE_2D,0,0,0,g.RGBA,g.UNSIGNED_BYTE,m);s.k=k;if(m.close)m.close();delete U[k]}
get();file(d+"flow.webp").then(function(x){return unpack(x)}).then(function(m){g.activeTexture(g.TEXTURE3);map=tex(m.width,m.height);g.texSubImage2D(g.TEXTURE_2D,0,0,0,g.RGBA,g.UNSIGNED_BYTE,m);kick()}).catch(function(){});
FL={at:function(f,o){var a=Math.min(W1-1,Math.floor(f)),b=a+1;if(a!==want){dir=a>want?1:-1;want=a;open()}var sent=0;[a,b,dir>0?b+1:a-1,dir>0?b+2:a-2].forEach(function(k){if(sent<1&&!on(k)&&U[k]){load(k);sent++}});if(sent)open();
var x=on(a),y=on(b);if(x&&y&&map){o.P=x.t;o.P2=y.t;o.FW=map;o.fw=[f-a,0,(a-W0)%8,Math.floor((a-W0)/8)];return true}
var z=null;SL.forEach(function(q){if(!z||Math.abs(q.k-f)<Math.abs(z.k-f))z=q});if(!z)return false;o.P=o.P2=z.t;o.FW=map;o.fw=[0,0,0,0];return true}}}
/* how sharply to draw. Q while the page moves, Z while it rests. Sharpness is given up only if that truly buys smoothness */
var Q=1,Z=1,top_=(devicePixelRatio||1)<1.5&&!small?1.4:1,sum=0,cnt=0,before=0,vain=0,mv=0,rs=0,rc=0,lock=0,ld=0,tg=0;
function size(q){var W=q.f.clientWidth,h=q.f.clientHeight;if(!W||!h)return false;var d=Math.min(devicePixelRatio||1,small?3:2)*(rs&&(!small||tg<12)?Z:Q),m=small?2.4e6:rs&&Z>1?8.8e6:4.6e6;d=Math.min(d,Math.sqrt(m/(W*h)));q.X=Math.round(W*d);q.Y=Math.round(h*d);return true}
function can(k){return !dead&&!BAD[k]&&PH[k]&&PH[k].ok&&R.ready(k)}
var hand=[0,0,0],hot=0,K=0;
function paint(q,C,t){if(!can(q.k)||!size(q))return false;var p=Math.max(0,Math.min(1,(C-.06)/.80)),o={C:C,p:p,T:3+p*5+(calm?0:(t||0)/1000%600),M:small?1:0,J:PH[q.k].t,X:q.X,Y:q.Y,K:q===act?K:0,H:q===act?hand:null};
if(q.k==="duet"){if(!FL)return false;o.fr=fall(p);if(!FL.at(o.fr,o))return false}
if(G.width!==q.X||G.height!==q.Y){G.width=q.X;G.height=q.Y}if(!R.draw(q.k,o))return false;q.C=C;if(!q.on){q.on=1;why(q.k+" drawn "+q.X+"x"+q.Y+" gl "+g.getError())}return true}
/* the one drawing surface sits in the stage that is being watched. A stage that is only passing keeps a still of its last moment */
var act=null,shown=0;
function keep(q){var c=q.c;if(c.width!==q.X||c.height!==q.Y){c.width=q.X;c.height=q.Y}q.x.drawImage(G,0,0);q.f.classList.add("ok")}
function stage(f,k){var c=f.querySelector("canvas");return{f:f,k:k,c:c,x:c.getContext("2d",{alpha:false}),near:false,seen:false,C:-1}}
var S=A(".f74").map(function(l){var q=stage(l.querySelector(".fr74"),l.getAttribute("data-k"));q.l=l;q.st=l.querySelector(".st74");q.cur=-1;return q}),H=A(".h74").map(function(h){var q=stage(h.querySelector(".fr74"),h.getAttribute("data-h"));q.t=0;q.h=h;return q}),all=S.concat(H);
/* how far the scroll has brought each stage: it plays while its top goes from a to b */
function span(s){var r=s.l.getBoundingClientRect();if(!r.height)return null;var a=TOP+(small?70:90),b=TOP-(r.height-s.st.offsetHeight)*.88,y=r.top+scrollY;if(y<a)a=Math.max(y,TOP+20);return{a:a,b:b,t:r.top,y:y,h:r.height}}
function goal(s){var r=span(s);if(!r)return-1;s.vis=Math.min(innerHeight,r.t+r.h)-Math.max(TOP,r.t);return Math.max(0,Math.min(1,(r.a-r.t)/(r.a-r.b)))}
/* a symbol leads to the first moment of its stage and then plays it, by scrolling. A finger, a wheel or a key takes the page back */
var trip=0;function halt(){trip++;hold=0}["wheel","touchstart","keydown","pointerdown"].forEach(function(n){addEventListener(n,halt,{passive:true})});
function call(q){var b=q.f.getAttribute("data-b");R.make(q.k);photo(q.k,b);if(q.k==="duet")fluid(b)}
var jump=ride;ride=calm?jump:function(l){var s=S.filter(function(q){return q.l===l})[0],id=++trip,E=function(t){return t<.5?2*t*t:1-Math.pow(2-2*t,2)/2};call(s);hold=s.k;where();
function go(to,ms,then){var y0=scrollY,t0=0;function f(t){if(id!==trip)return;t0=t0||t;var q=Math.min(1,(t-t0)/ms);scrollTo({top:y0+(to()-y0)*E(q),behavior:"instant"});q<1?requestAnimationFrame(f):then()}requestAnimationFrame(f)}
go(function(){return Math.max(0,span(s).y-TOP)},700,function(){var n=0;(function z(){if(id!==trip)return;if(!can(s.k)&&!BAD[s.k]&&++n<60)return setTimeout(z,50);go(function(){var r=span(s);return r.y-r.b},8500,function(){hold=0;where()})})()})};
var raf=0,last=0;function kick(){if(!raf&&!dead){last=0;raf=requestAnimationFrame(tick)}}
function tick(t){raf=0;var dt=last?t-last:16,go=false,was=rs;
if(last&&dt<400&&!rs){sum+=dt;if(++cnt>=20){var av=sum/cnt;sum=cnt=0;if(Y_)why((act?act.k:"")+" "+Math.round(1000/av)+" fps, sharpness "+Math.round(Q*100)+"%");
/* a slower picture that did not become faster with fewer points was never held up by them: the points come back */
if(before){if(av>before*.9){if(++vain>1){Q=1;lock=2}}else vain=0;before=0}if(av>21&&Q>.62&&lock<2){before=av;Q*=.84}}}last=t;dt=Math.min(60,dt);
/* at rest nothing moves fast: thirty pictures a second look the same and spare the battery */
rs=t-mv>260&&!H.some(function(h){return h.seen&&h.t<1})?1:0;if(rs!==was){if(Q!==Z)tg++;ld=0;sum=cnt=rc=before=0}
if(rs&&ld){var g_=t-ld;if(g_<(hot||K>0?14:31)){raf=requestAnimationFrame(tick);return}if(g_<500&&!hot&&!K){rc=rc?rc*.9+g_*.1:g_;if(++cnt>=26){cnt=0;if(rc>46&&Z>.8){Z=Math.max(.8,Z>1?1:Z*.86);lock=lock||1}else if(rc<37&&Z<top_&&!lock)Z=Math.min(top_,Z+.2)}}}var el=ld?Math.min(80,t-ld):dt;ld=t;
/* the reader's own light, and what a touch set off */
if(K>0)K=Math.max(0,K-el/1700);hand[2]+=((hot?1:0)-hand[2])*(1-Math.exp(-el/180));if(hand[2]<.004&&!hot)hand[2]=0;if(K||hand[2])go=true;
var best=null;S.map(function(s){return s.near?goal(s):-1}).forEach(function(v,i){var s=S[i];if(v<0)return;if(s.cur<0)s.cur=v;else s.cur+=(v-s.cur)*(1-Math.exp(-dt/(small?95:130)));if(Math.abs(v-s.cur)<.0004)s.cur=v;else{go=true;mv=t}
if(s.qv!==s.cur){s.qv=s.cur;var a=Math.max(0,Math.min(1,s.k==="duet"?(s.cur-.68)/.28:(s.cur-.52)/.40)).toFixed(3),b=s.cur.toFixed(3);if(a!==s.qa)s.st.style.setProperty("--q",s.qa=a);if(J[i]&&b!==s.qb)J[i].style.setProperty("--q",s.qb=b)}
if(s.seen&&(!best||s.vis>best.vis))best=s});
H.forEach(function(h){if(!h.seen)return;best=h;if(!can(h.k)){go=true;return}h.t=Math.min(1,h.t+el/9000);if(h.t<1)go=true;var x=h.t;h.cur=x*x*(3-2*x);h.h.style.setProperty("--q",Math.max(0,Math.min(1,(x-.45)/.4)).toFixed(3))});
all.forEach(function(s){if((s.seen||s.near)&&s!==best&&s!==act&&s.cur>=0&&(s.C<0||s.seen&&Math.abs(s.C-s.cur)>.004)&&paint(s,s.cur,t))keep(s)});
if(best&&best!==act){if(act&&act.on&&act.near&&paint(act,act.cur,t))keep(act);if(can(best.k)){act=best;K=0}}
if(act&&act===best){if(paint(act,act.cur,t)){if(G.parentNode!==act.f){keep(act);G.style.visibility="hidden";act.f.appendChild(G);shown=0}else if(++shown===3)G.style.visibility="";act.f.classList.add("ok")}if(!calm)go=true}else if(best&&!BAD[best.k])go=true;
if(go)raf=requestAnimationFrame(tick)}
addEventListener("scroll",kick,{passive:true});addEventListener("resize",function(){small=M("(max-width:760px)");kick()});
/* the light of the pointer, and the touch */
all.forEach(function(q){var at=function(e){var r=q.f.getBoundingClientRect();hand[0]=(e.clientX-r.left-r.width/2)/r.height;hand[1]=-(e.clientY-r.top-r.height/2)/r.height},b=q.st||q.h;
b.addEventListener("pointermove",function(e){if(q===act){at(e);hot=1;kick()}},{passive:true});b.addEventListener("pointerdown",function(e){if(q===act){at(e);hot=1;kick()}},{passive:true});["pointerleave","pointercancel","pointerup"].forEach(function(n){b.addEventListener(n,function(e){if(n!=="pointerup"||e.pointerType!=="mouse"){hot=0;kick()}},{passive:true})});
b.addEventListener("click",function(e){if(q!==act||calm||e.target.closest("a"))return;at(e);K=1;kick()})});
var O=new IntersectionObserver(function(es){es.forEach(function(e){all.forEach(function(q){if(q.f===e.target){q.near=e.isIntersecting;if(q.near){call(q);kick()}else{q.C=-1;drop(q.k)}}})})},{rootMargin:"160% 0px"}),V=new IntersectionObserver(function(es){es.forEach(function(e){all.forEach(function(q){if(q.f===e.target){q.seen=e.isIntersecting;if(q.seen)kick()}})})},{rootMargin:"4% 0px"});
all.forEach(function(q){O.observe(q.f);V.observe(q.f)});
/* while the page is quiet: the other worlds are compiled, and what they will need is brought closer */
var rest=["icon","duet","tria","sillage","eclipse"],thrift=navigator.connection&&navigator.connection.saveData;(function next(){if(!rest.length||dead)return;(window.requestIdleCallback||setTimeout)(function(){var k=rest.shift(),s=S.filter(function(q){return q.k===k&&q.l.offsetParent})[0];if(s){R.make(k);var n=0;(function warm(){if(!R.ready(k)&&!BAD[k]&&n++<200)setTimeout(warm,60)})();if(!thrift){var b=s.f.getAttribute("data-b");if(k==="duet")setTimeout(function(){fluid(b)},1200);else file(b+(big?"p":"p-m")+".webp").catch(function(){})}}setTimeout(next,700)},{timeout:4000})})();
})();`;
