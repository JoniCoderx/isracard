import { HEAD, DUET, ECLIPSE, SILLAGE, TRIA, ICON } from "./shaders74.mjs";
const pack = s => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n+/g, "\n");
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
var G=null,g=null,par=null,K={},SH=${JSON.stringify({ h: pack(HEAD), duet: pack(DUET), eclipse: pack(ECLIPSE), sillage: pack(SILLAGE), tria: pack(TRIA), icon: pack(ICON) }).replace(/<\//g, "<\\/")};
if(!still){G=document.createElement("canvas");g=G.getContext("webgl2",{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:"high-performance"});if(!g||g.getParameter(g.MAX_TEXTURE_SIZE)<3400)still=true;why(g?"webgl2 ok, max "+g.getParameter(g.MAX_TEXTURE_SIZE):"no webgl2")}
if(still){document.documentElement.classList.add("still74");A(".fr74").forEach(settle);return}
par=g.getExtension("KHR_parallel_shader_compile");var af=g.getExtension("EXT_texture_filter_anisotropic");
/* a world is built away from the scroll: its program compiles on the driver's own threads, its photograph unpacks off the main one */
function world(k){if(K[k])return K[k];var w=K[k]={ok:0,k:k},P=w.P=g.createProgram(),sh=function(t,s){var x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);g.attachShader(P,x);return x};
sh(g.VERTEX_SHADER,"#version 300 es\\nvoid main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0,1);}");w.s=sh(g.FRAGMENT_SHADER,SH.h+SH[k]);g.linkProgram(P);
(function wait(){if(dead)return;if(par&&!g.getProgramParameter(P,par.COMPLETION_STATUS_KHR))return setTimeout(wait,40);if(!g.getProgramParameter(P,g.LINK_STATUS)){if(window.console)console.warn("stage "+k,g.getShaderInfoLog(w.s));why(k+" program: "+g.getShaderInfoLog(w.s)+g.getProgramInfoLog(P));w.bad=1;S.concat(H).forEach(function(q){if(q.k===k)settle(q.f)});return}
w.u={};["R","V","p","T","M","C","J","P","fr"].forEach(function(n){w.u[n]=g.getUniformLocation(P,n)});w.ok|=1;kick()})();return w}
/* the plunge: 45 moments of a fluid that was solved in full. They travel as small files, and only the few around the scroll are kept unpacked */
var W0=4,W1=48,fall=function(p){if(p<.26)return W0;var x=(p-.26)/.48;return W0+(W1-W0)*Math.min(1,x*x/(x+.08)*1.08)},FL=null;
function fluid(b){if(FL)return;var d=b.replace(/[^\/]*$/,"")+(small?"dive-m/":"dive/"),B={},U={},busy={},n=0,want=W0,tex=null,on=-1,ord=[],i;for(i=0;i<=W1-W0;i++)ord.push(W0+i);
/* first every fourth moment, then those between: something true to show from early on */
ord.sort(function(a,b){var x=(a-W0)%4?1:0,y=(b-W0)%4?1:0;return x-y||a-b});
function get(){while(n<4&&ord.length){(function(k){n++;fetch(d+(k<10?"0":"")+k+".webp").then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(x){B[k]=x;n--;get();open();kick()}).catch(function(){n--;if(!(U["e"+k]=(U["e"+k]||0)+1)||U["e"+k]<3)ord.push(k);setTimeout(get,900)})})(ord.shift())}}
function open(){var c=small?4:6,k,s,go=[];for(s=0;s<=c;s++)[want+s,want-s].forEach(function(k){if(B[k]&&!U[k]&&!busy[k]&&go.indexOf(k)<0)go.push(k)});go.slice(0,3).forEach(function(k){busy[k]=1;(window.createImageBitmap?createImageBitmap(B[k]).catch(function(){return pic(B[k])}):pic(B[k])).then(function(i){busy[k]=0;U[k]=i;shut();kick();open()})});function shut(){for(k in U)if(U[k]&&U[k].width&&Math.abs(k-want)>c+2){if(U[k].close)U[k].close();delete U[k]}}}
function pic(x){return new Promise(function(ok,no){var m=new Image;m.onload=function(){ok(m)};m.onerror=no;m.src=URL.createObjectURL(x)})}
get();FL={at:function(f){var k,s,h=-1;f=Math.round(f);if(f!==want){want=f;open()}for(s=0;s<=W1&&h<0;s++)[f-s,f+s].forEach(function(k){if(h<0&&U[k]&&U[k].width)h=k});g.activeTexture(g.TEXTURE1);
if(!tex){tex=g.createTexture();g.bindTexture(g.TEXTURE_2D,tex);[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]].forEach(function(z){g.texParameteri(g.TEXTURE_2D,z[0],z[1])})}else g.bindTexture(g.TEXTURE_2D,tex);
if(h>=0&&h!==on){g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,U[h]);on=h}g.activeTexture(g.TEXTURE0);return on>=0}}}
function drop(k){var w=K[k];if(!w||!w.t||!(w.ok&2)||S.concat(H).some(function(q){return q.k===k&&q.near}))return;g.deleteTexture(w.t);w.t=null;w.ok&=1}
function photo(w,b){if(w.t||w.bad)return;w.t=g.createTexture();fetch(b+(small||g.getParameter(g.MAX_TEXTURE_SIZE)<4096?"p-m":"p")+".webp").then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){return new Promise(function(ok,no){function old(){var m=new Image;m.onload=function(){ok(m)};m.onerror=no;m.src=URL.createObjectURL(b)}if(!window.createImageBitmap)return old();try{createImageBitmap(b,{premultiplyAlpha:"none"}).then(ok,old)}catch(e){old()}})}).then(function(i){if(dead)return;g.bindTexture(g.TEXTURE_2D,w.t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,i);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);if(af)g.texParameterf(g.TEXTURE_2D,af.TEXTURE_MAX_ANISOTROPY_EXT,4);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);if(i.close)i.close();w.ok|=2;why(w.k+" photo ok");kick()}).catch(function(e){why(w.k+" photo: "+e);w.t=null;w.bad=1;S.concat(H).forEach(function(q){if(q.k===w.k)settle(q.f)})})}
/* two measures of sharpness: Q while the page moves, where smoothness comes first, and Z while it rests, where the picture does:
   on an ordinary screen a machine with strength to spare even draws finer than the screen, and the eye gets the average */
var dead=false,Q=1,Z=1,top_=(devicePixelRatio||1)<1.5&&!small?1.4:1,slow=0,cnt=0,mv=0,rs=0,rc=0,lock=0,ld=0,tg=0;G.addEventListener("webglcontextlost",function(e){e.preventDefault();dead=true;why("context lost");A(".fr74").forEach(settle)});
/* draw one stage: as sharp as the screen, unless the machine cannot keep up */
function draw(q,p,t){var C=p;p=Math.max(0,Math.min(1,(p-.06)/.80));var w=K[q.k];if(!w||w.ok!==3||dead)return false;var c=q.c,W=q.f.clientWidth,h=q.f.clientHeight;if(!W||!h)return false;var d=Math.min(devicePixelRatio||1,small?3:2)*(rs&&(!small||tg<12)?Z:Q),m=small?2.6e6:rs&&Z>1?8.8e6:4.6e6;d=Math.min(d,Math.sqrt(m/(W*h)));var X=Math.round(W*d),Y=Math.round(h*d);
q.p=p;if(q.X!==X||q.Y!==Y){c.width=X;c.height=Y;q.X=X;q.Y=Y}if(G.width<X||G.height<Y){G.width=Math.max(G.width,X);G.height=Math.max(G.height,Y)}
if(q.k==="duet"){if(!FL)return false;if(!FL.at(fall(p)))return false}g.viewport(0,G.height-Y,X,Y);g.useProgram(w.P);if(w.u.P)g.uniform1i(w.u.P,1);if(w.u.fr)g.uniform1f(w.u.fr,fall(p));g.bindTexture(g.TEXTURE_2D,w.t);g.uniform2f(w.u.R,X,Y);if(w.u.V)g.uniform2f(w.u.V,0,G.height-Y);if(w.u.p)g.uniform1f(w.u.p,p);if(w.u.C)g.uniform1f(w.u.C,C);if(w.u.T)g.uniform1f(w.u.T,3+p*5+(calm?0:(t||0)/1000%600));if(w.u.M)g.uniform1f(w.u.M,small?1:0);g.drawArrays(g.TRIANGLES,0,3);
q.x.drawImage(G,0,0,X,Y,0,0,X,Y);if(!q.on){q.on=1;why(q.k+" drawn "+X+"x"+Y+" gl "+g.getError());q.f.classList.add("ok")}return true}
function stage(f,k){var c=f.querySelector("canvas");return{f:f,k:k,c:c,x:c.getContext("2d",{alpha:false}),near:false,seen:false,p:-1}}
var S=A(".f74").map(function(l){var q=stage(l.querySelector(".fr74"),l.getAttribute("data-k"));q.l=l;q.st=l.querySelector(".st74");q.cur=-1;return q}),H=A(".h74").map(function(h){var q=stage(h.querySelector(".fr74"),h.getAttribute("data-h"));q.t=0;q.h=h;return q}),L0={};
/* how far the scroll has brought each stage: it plays while its top goes from a to b */
function span(s){var r=s.l.getBoundingClientRect(),v=innerHeight;if(!r.height)return null;var a=TOP+(small?70:90),b=TOP-(r.height-s.st.offsetHeight)*.88,y=r.top+scrollY;if(y<a)a=Math.max(y,TOP+20);return{a:a,b:b,t:r.top,y:y}}
function goal(s){var r=span(s);return r?Math.max(0,Math.min(1,(r.a-r.t)/(r.a-r.b))):-1}
/* a symbol leads to the first moment of its stage and then plays it, by scrolling. A finger, a wheel or a key takes the page back */
var trip=0;function halt(){trip++;hold=0}["wheel","touchstart","keydown","pointerdown"].forEach(function(n){addEventListener(n,halt,{passive:true})});
var jump=ride;ride=calm?jump:function(l){var s=S.filter(function(q){return q.l===l})[0],id=++trip,E=function(t){return t<.5?2*t*t:1-Math.pow(2-2*t,2)/2},w=world(s.k);photo(w,s.f.getAttribute("data-b"));if(s.k==="duet")fluid(s.f.getAttribute("data-b"));hold=s.k;where();
function go(to,ms,then){var y0=scrollY,t0=0;function f(t){if(id!==trip)return;t0=t0||t;var q=Math.min(1,(t-t0)/ms);scrollTo({top:y0+(to()-y0)*E(q),behavior:"instant"});q<1?requestAnimationFrame(f):then()}requestAnimationFrame(f)}
go(function(){return Math.max(0,span(s).y-TOP)},700,function(){var n=0;(function z(){if(id!==trip)return;if(w.ok!==3&&!w.bad&&++n<60)return setTimeout(z,50);go(function(){var r=span(s);return r.y-r.b},8500,function(){hold=0;where()})})()})};
var raf=0,last=0;function kick(){if(!raf&&!dead){last=0;raf=requestAnimationFrame(tick)}}
function tick(t){raf=0;var dt=last?t-last:16,go=false,was=rs;if(last&&dt<400){if(!rs){if(dt>24)slow++;if(++cnt>=24){if(slow>11&&Q>.5)Q*=.82;cnt=slow=0}}}last=t;dt=Math.min(60,dt);
/* at rest nothing moves fast: thirty pictures a second look the same and spare the battery */
rs=t-mv>260&&!H.some(function(h){return h.seen&&h.t<1})?1:0;if(rs!==was){if(Q!==Z)tg++;ld=0;cnt=slow=rc=0}if(rs&&ld){var g_=t-ld;if(g_<31){raf=requestAnimationFrame(tick);return}if(g_<500){rc=rc*.9+g_*.1;if(++cnt>=26){cnt=0;if(rc>46&&Z>.72){Z=Math.max(.72,Z>1?1:Z*.86);lock=1}else if(rc<37&&Z<top_&&!lock)Z=Math.min(top_,Z+.2)}}}ld=t;
S.map(function(s){return s.near?goal(s):-1}).forEach(function(v,i){var s=S[i];if(v<0)return;if(s.cur<0)s.cur=v;else s.cur+=(v-s.cur)*(1-Math.exp(-dt/230));if(Math.abs(v-s.cur)<.0004)s.cur=v;else{go=true;mv=t}
if(s.qv!==s.cur){s.qv=s.cur;s.st.style.setProperty("--q",Math.max(0,Math.min(1,(s.k==="duet"?(s.cur-.68)/.28:(s.cur-.52)/.40))).toFixed(3));if(J[i])J[i].style.setProperty("--q",s.cur.toFixed(3))}if(s.seen&&!calm)go=true;if(s.seen||!s.on)draw(s,s.cur,t)});
/* a collection's own page: the same moment, played once, and it stays */
H.forEach(function(h){if(!h.seen||!K[h.k]||K[h.k].ok!==3)return;h.t=Math.min(1,h.t+dt/9000);if(h.t<1||!calm)go=true;var x=h.t;draw(h,x*x*(3-2*x),t);h.h.style.setProperty("--q",Math.max(0,Math.min(1,(x-.45)/.4)).toFixed(3))});if(go)raf=requestAnimationFrame(tick)}
addEventListener("scroll",kick,{passive:true});addEventListener("resize",function(){small=M("(max-width:760px)");kick()});
var all=S.concat(H),O=new IntersectionObserver(function(es){es.forEach(function(e){all.forEach(function(q){if(q.f===e.target){q.near=e.isIntersecting;if(q.near){photo(world(q.k),q.f.getAttribute("data-b"));if(q.k==="duet")fluid(q.f.getAttribute("data-b"));kick()}else drop(q.k)}})})},{rootMargin:"140% 0px"}),V=new IntersectionObserver(function(es){es.forEach(function(e){all.forEach(function(q){if(q.f===e.target){q.seen=e.isIntersecting;if(q.seen)kick()}})})},{rootMargin:"4% 0px"});
all.forEach(function(q){O.observe(q.f);V.observe(q.f)});
/* the other worlds are compiled while the page is quiet */
var rest=["icon","duet","tria","sillage","eclipse"];(function next(){if(!rest.length||dead)return;(window.requestIdleCallback||setTimeout)(function(){if(S.length&&S[0].l.offsetParent)world(rest.shift());setTimeout(next,500)},{timeout:4000})})();
})();`;
