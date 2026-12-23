import { HEAD, DUET, ECLIPSE, SILLAGE, TRIA, ICON, GROUND } from "./shaders74.mjs";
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
var G=null,g=null,par=null,K={},SH=${JSON.stringify({ h: pack(HEAD), duet: pack(DUET), eclipse: pack(ECLIPSE), sillage: pack(SILLAGE), tria: pack(TRIA), icon: pack(ICON), ground: pack(HEAD).split("fin(vec3")[0].replace("out vec4 O;", "out highp uvec4 O;").replace(/void $/, "") + pack(GROUND) }).replace(/<\//g, "<\\/")};
if(!still){G=document.createElement("canvas");g=G.getContext("webgl2",{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:"high-performance"});if(!g||g.getParameter(g.MAX_TEXTURE_SIZE)<2700)still=true;why(g?"webgl2 ok, max "+g.getParameter(g.MAX_TEXTURE_SIZE):"no webgl2")}
if(still){document.documentElement.classList.add("still74");A(".fr74").forEach(settle);return}
par=g.getExtension("KHR_parallel_shader_compile");
/* a world is built away from the scroll: its program compiles on the driver's own threads, its photograph unpacks off the main one */
function world(k){if(K[k])return K[k];var w=K[k]={ok:0,k:k},P=w.P=g.createProgram(),sh=function(t,s){var x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);g.attachShader(P,x);return x};
sh(g.VERTEX_SHADER,"#version 300 es\\nvoid main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0,1);}");w.s=sh(g.FRAGMENT_SHADER,(k==="ground"?"":SH.h)+SH[k]);g.linkProgram(P);
(function wait(){if(dead)return;if(par&&!g.getProgramParameter(P,par.COMPLETION_STATUS_KHR))return setTimeout(wait,40);if(!g.getProgramParameter(P,g.LINK_STATUS)){if(window.console)console.warn("stage "+k,g.getShaderInfoLog(w.s));why(k+" program: "+g.getShaderInfoLog(w.s)+g.getProgramInfoLog(P));w.bad=1;S.concat(H).forEach(function(q){if(q.k===k)settle(q.f)});return}
w.u={};["R","V","p","T","M","C","J","N"].forEach(function(n){w.u[n]=g.getUniformLocation(P,n)});if(k==="icon"&&!K.ground)world("ground");w.ok|=1;kick()})();return w}
function photo(w,b){if(w.t||w.bad)return;w.t=g.createTexture();fetch(b+"p"+".webp").then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){return new Promise(function(ok,no){function old(){var m=new Image;m.onload=function(){ok(m)};m.onerror=no;m.src=URL.createObjectURL(b)}if(!window.createImageBitmap)return old();try{createImageBitmap(b,{premultiplyAlpha:"none"}).then(ok,old)}catch(e){old()}})}).then(function(i){if(dead)return;g.bindTexture(g.TEXTURE_2D,w.t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,i);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);if(i.close)i.close();w.ok|=2;why(w.k+" photo ok");kick()}).catch(function(e){why(w.k+" photo: "+e);w.t=null;w.bad=1;S.concat(H).forEach(function(q){if(q.k===w.k)settle(q.f)})})}
var dead=false,Q=1,slow=0,cnt=0;G.addEventListener("webglcontextlost",function(e){e.preventDefault();dead=true;why("context lost");A(".fr74").forEach(settle)});
/* draw one stage: as sharp as the screen, unless the machine cannot keep up */
/* ICON's dunes stand still: where each point of the ground is, is worked out once for a size and kept */
var B={X:0,Y:0};function ground(X,Y){var w=K.ground;if(!w||w.ok!==1)return false;if(B.X===X&&B.Y===Y)return true;if(B.t)g.deleteTexture(B.t);B.t=g.createTexture();B.f=B.f||g.createFramebuffer();g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,B.t);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA32UI,X,Y);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST);g.bindTexture(g.TEXTURE_2D,null);g.activeTexture(g.TEXTURE0);
g.bindFramebuffer(g.FRAMEBUFFER,B.f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,B.t,0);g.viewport(0,0,X,Y);g.useProgram(w.P);g.uniform2f(w.u.R,X,Y);g.drawArrays(g.TRIANGLES,0,3);g.bindFramebuffer(g.FRAMEBUFFER,null);B.X=X;B.Y=Y;return true}
function draw(q,p,t){var C=p;p=Math.max(0,Math.min(1,(p-.06)/.80));var o=L0[q.k]||0;p=o+(1-o)*p;var w=K[q.k];if(!w||w.ok!==3||dead)return false;var c=q.c,W=q.f.clientWidth,h=q.f.clientHeight;if(!W||!h)return false;var d=Math.min(devicePixelRatio||1,small?3:2)*Q,m=small?2.2e6:4.6e6;d=Math.min(d,Math.sqrt(m/(W*h)));var X=Math.round(W*d),Y=Math.round(h*d);
if(q.k==="icon"&&!ground(X,Y))return false;q.p=p;if(q.X!==X||q.Y!==Y){c.width=X;c.height=Y;q.X=X;q.Y=Y}if(G.width<X||G.height<Y){G.width=Math.max(G.width,X);G.height=Math.max(G.height,Y)}
g.viewport(0,G.height-Y,X,Y);g.useProgram(w.P);g.bindTexture(g.TEXTURE_2D,w.t);g.uniform2f(w.u.R,X,Y);if(w.u.V)g.uniform2f(w.u.V,0,G.height-Y);if(w.u.N){g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,B.t);g.uniform1i(w.u.N,1);g.activeTexture(g.TEXTURE0)}if(w.u.p)g.uniform1f(w.u.p,p);if(w.u.C)g.uniform1f(w.u.C,C);if(w.u.T)g.uniform1f(w.u.T,3+p*5+(calm?0:(t||0)/1000%600));if(w.u.M)g.uniform1f(w.u.M,small?1:0);g.drawArrays(g.TRIANGLES,0,3);
q.x.drawImage(G,0,0,X,Y,0,0,X,Y);if(!q.on){q.on=1;why(q.k+" drawn "+X+"x"+Y+" gl "+g.getError());q.f.classList.add("ok")}return true}
function stage(f,k){var c=f.querySelector("canvas");return{f:f,k:k,c:c,x:c.getContext("2d",{alpha:false}),near:false,seen:false,p:-1}}
var S=A(".f74").map(function(l){var q=stage(l.querySelector(".fr74"),l.getAttribute("data-k"));q.l=l;q.st=l.querySelector(".st74");q.cur=-1;return q}),H=A(".h74").map(function(h){var q=stage(h.querySelector(".fr74"),h.getAttribute("data-h"));q.t=0;q.h=h;return q}),L0={icon:.10};
/* how far the scroll has brought each stage: it plays while its top goes from a to b */
function span(s){var r=s.l.getBoundingClientRect(),v=innerHeight;if(!r.height)return null;var a=TOP+(small?70:90),b=TOP-(r.height-s.st.offsetHeight)*.88,y=r.top+scrollY;if(y<a)a=Math.max(y,TOP+20);return{a:a,b:b,t:r.top,y:y}}
function goal(s){var r=span(s);return r?Math.max(0,Math.min(1,(r.a-r.t)/(r.a-r.b))):-1}
/* a symbol leads to the first moment of its stage and then plays it, by scrolling. A finger, a wheel or a key takes the page back */
var trip=0;function halt(){trip++;hold=0}["wheel","touchstart","keydown","pointerdown"].forEach(function(n){addEventListener(n,halt,{passive:true})});
var jump=ride;ride=calm?jump:function(l){var s=S.filter(function(q){return q.l===l})[0],id=++trip,E=function(t){return t<.5?2*t*t:1-Math.pow(2-2*t,2)/2},w=world(s.k);photo(w,s.f.getAttribute("data-b"));hold=s.k;where();
function go(to,ms,then){var y0=scrollY,t0=0;function f(t){if(id!==trip)return;t0=t0||t;var q=Math.min(1,(t-t0)/ms);scrollTo({top:y0+(to()-y0)*E(q),behavior:"instant"});q<1?requestAnimationFrame(f):then()}requestAnimationFrame(f)}
go(function(){return Math.max(0,span(s).y-TOP)},700,function(){var n=0;(function z(){if(id!==trip)return;if(w.ok!==3&&!w.bad&&++n<60)return setTimeout(z,50);go(function(){var r=span(s);return r.y-r.b},8500,function(){hold=0;where()})})()})};
var raf=0,last=0;function kick(){if(!raf&&!dead){last=0;raf=requestAnimationFrame(tick)}}
function tick(t){raf=0;var dt=last?t-last:16,go=false,did=0;if(last&&dt<400){if(dt>24)slow++;if(++cnt>=24){if(slow>11&&Q>.5){Q*=.82}cnt=slow=0}}last=t;dt=Math.min(60,dt);
S.map(function(s){return s.near?goal(s):-1}).forEach(function(v,i){var s=S[i];if(v<0)return;if(s.cur<0)s.cur=v;else s.cur+=(v-s.cur)*(1-Math.exp(-dt/230));if(Math.abs(v-s.cur)<.0004)s.cur=v;else go=true;
if(s.qv!==s.cur){s.qv=s.cur;s.st.style.setProperty("--q",Math.max(0,Math.min(1,(s.cur-.52)/.40)).toFixed(3));if(J[i])J[i].style.setProperty("--q",s.cur.toFixed(3))}if(s.seen&&!calm)go=true;if(s.seen||!s.on)draw(s,s.cur,t)});
/* a collection's own page: the same moment, played once, and it stays */
H.forEach(function(h){if(!h.seen||!K[h.k]||K[h.k].ok!==3)return;h.t=Math.min(1,h.t+dt/9000);if(h.t<1||!calm)go=true;var x=h.t;draw(h,x*x*(3-2*x),t);h.h.style.setProperty("--q",Math.max(0,Math.min(1,(x-.45)/.4)).toFixed(3))});if(go)raf=requestAnimationFrame(tick)}
addEventListener("scroll",kick,{passive:true});addEventListener("resize",function(){small=M("(max-width:760px)");kick()});
var all=S.concat(H),O=new IntersectionObserver(function(es){es.forEach(function(e){all.forEach(function(q){if(q.f===e.target){q.near=e.isIntersecting;if(q.near){photo(world(q.k),q.f.getAttribute("data-b"));kick()}}})})},{rootMargin:"140% 0px"}),V=new IntersectionObserver(function(es){es.forEach(function(e){all.forEach(function(q){if(q.f===e.target){q.seen=e.isIntersecting;if(q.seen)kick()}})})},{rootMargin:"4% 0px"});
all.forEach(function(q){O.observe(q.f);V.observe(q.f)});
/* the other worlds are compiled while the page is quiet */
var rest=["icon","duet","tria","sillage","eclipse"];(function next(){if(!rest.length||dead)return;(window.requestIdleCallback||setTimeout)(function(){if(S.length&&S[0].l.offsetParent)world(rest.shift());setTimeout(next,500)},{timeout:4000})})();
})();`;
