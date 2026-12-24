/* the five animals of the home page: one pinned stage, five photographs. Out of the dark first the eyes, then the light finds
   the edges, then the whole animal and the jewel; at the end the light closes in on the jewel, and its last spark is the way
   to the next pair of eyes. Every photograph has its depth, so the camera really moves in it (public/p74/h: <k>-plate,
   -jewel, -depth). Without WebGL, with reduced motion or with the effects paused, the five cards (.fi74) stay instead. */
import fs from "node:fs";
const INFO = JSON.parse(fs.readFileSync(new URL("./wild74.json", import.meta.url), "utf8"));
/* where the eye goes (x), the water's line, how large an eye is, the dust's colour */
const MORE = {
  icon: { x: .5, w: .6, e: [.036, .017], c: [1, .72, .34] }, duet: { x: .505, w: .455, e: [.03, .02], c: [.55, .76, 1] },
  tria: { x: .57, w: 2, e: [.062, .042], c: [1, .3, .2] }, sillage: { x: .47, w: 2, e: [.048, .032], c: [.55, 1, .7] },
  eclipse: { x: .505, w: 2, e: [.032, .018], c: [.82, .66, 1] } };
const DATA = Object.keys(MORE).map(k => ({ k, ...INFO[k], ...MORE[k] }));

const FS = `#version 300 es
precision highp float;in vec2 v;out vec4 o;
uniform sampler2D P,J,D;uniform vec4 V,B;uniform vec3 E[2],C;uniform vec2 S[3],ez,mv;uniform float t,open,rv,cl,zm,jd,wl,side,as;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float dp(vec2 u){return texture(D,clamp(u,.002,.998)).r;}
vec2 cam(vec2 u,float d){vec2 c=vec2(.5,.40);return c+(u-c)/(1.+zm*(.30+d))+mv*(d-.45);}
void main(){
 vec2 u=(v-V.xy)/V.zw,q=u;
 q=cam(u,dp(u));q=cam(u,dp(q));
 float wa=smoothstep(wl,wl+.10,q.y);
 q.x+=wa*(sin(q.y*150.-t*1.7+3.*sin(q.x*9.+t*.4))*.0016+sin(q.y*61.+t*1.1)*.0013);
 vec3 c=texture(P,clamp(q,.001,.999)).rgb;
 vec3 bl=textureLod(P,clamp(q,.001,.999),1.8).rgb;float l=max(c.r,max(c.g,c.b)),a=sqrt(max(bl.r,max(bl.g,bl.b))),th=mix(1.12,-.32,rv),m=smoothstep(th,th+.30,a);
 vec3 col=c*m+c*exp(-pow((a-th-.10)/.085,2.))*1.5*step(.012,l)*smoothstep(0.,.12,rv)*smoothstep(1.,.75,rv);
 float eg=0.;for(int i=0;i<2;i++){if(E[i].z<.5)continue;vec2 e=(q-E[i].xy)/vec2(ez.x,ez.y*max(open,.04));eg+=exp(-pow(dot(e,e),2.));}
 eg*=smoothstep(0.,.2,open);col=max(col,c*eg*mix(1.75,1.06,rv));
 vec2 je=cam(u,jd),jc=B.xy+B.zw*.5;float r=length((je-jc)*vec2(1.,1.389));
 float R=mix(1.5,.05,cl);col*=1.-smoothstep(R,R+.30,r)*step(.0001,cl);
 vec2 ju=(je-B.xy)/B.zw;vec4 j=vec4(0);
 if(ju.x>0.&&ju.x<1.&&ju.y>0.&&ju.y<1.)j=texture(J,ju);
 float li=smoothstep(.42,.86,rv),sw=dot(ju,vec2(.62,.38)),sh=exp(-pow((sw-mix(-.3,1.35,smoothstep(.45,1.,rv)))/.10,2.))+exp(-pow((sw-(fract(t*.105)*3.2-.6))/.085,2.))*.55*li;
 vec3 g=j.rgb*(.035*smoothstep(.05,.4,rv)+.965*li)+j.rgb*sh*1.25+j.rgb*cl*.35;
 col=mix(col,g,j.a);
 float f=0.;for(int i=0;i<3;i++){vec2 d=(je-S[i])*vec2(1.,1.389);float k=pow(max(0.,sin(t*(.9+.23*float(i))+float(i)*2.3)),14.)*li+pow(sin(3.1416*clamp(cl*1.25-.25,0.,1.)),2.)*(i==0?2.2:0.);
  f+=k*(exp(-abs(d.x)*70.-abs(d.y)*900.)+exp(-abs(d.y)*70.-abs(d.x)*900.)+.8*exp(-dot(d,d)*9000.));}
 col+=f*mix(C,vec3(1),.72);
 for(int i=0;i<2;i++){float z=i==0?9.:16.;vec2 s=vec2(u.x,u.y*1.389)*z+mv*float(i+1)*-14.+vec2(t*.05,-t*(.10+.05*float(i))),n=floor(s);float w=h(n+float(i)*17.);
  if(w>.80){vec2 y=fract(s)-.5-(vec2(h(n+3.1),h(n+7.7))-.5)*.6;col+=C*exp(-dot(y,y)*(i==0?900.:500.))*max(0.,.35+.65*sin(t*.8+w*40.))*.32*rv*(1.-cl);}}
 float ed=smoothstep(0.,side,u.x)*smoothstep(1.,1.-side,u.x)*smoothstep(1.,.93,u.y)*smoothstep(-.001,.03,u.y);
 col*=side>0.?ed:smoothstep(1.,.93,u.y)*step(0.,u.y);
 float gr=h(v*913.7+fract(t)*vec2(3.7,9.1))-.5;o=vec4(col+gr*.016,1.);}`;
const VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}";

export const WILD_CSS = `
.be74{display:none;position:relative;background:#000}.live74 .be74{display:block;height:calc(100svh + 5*var(--pin,78svh))}.live74>.fi74{display:none}
.bs74{position:sticky;top:0;height:100svh;overflow:hidden;direction:ltr;background:#000}.bs74 canvas,.bs74>img{position:absolute;inset:0;width:100%;height:100%}
.bt74{position:absolute;z-index:1;right:clamp(28px,8.5vw,150px);top:50%;width:min(36%,520px);transform:translate3d(0,-50%,0);display:grid;justify-items:start;text-align:start;color:#fff;visibility:hidden;transition:visibility 0s .4s}.bt74.on{visibility:visible;transition-delay:0s}
[dir=rtl] .bt74{direction:rtl}
.bt74 svg{width:clamp(62px,4.6vw,104px);height:clamp(62px,4.6vw,104px);stroke-width:1.6;margin-bottom:16px}.bt74 svg.kn{width:clamp(46px,3.4vw,76px);height:clamp(53px,3.9vw,87px)}.bt74 .gem{fill:#050505}
.bt74 b{direction:ltr;font:300 clamp(44px,5.6vw,128px)/1 Jost,sans-serif;letter-spacing:.1em;display:block;white-space:nowrap}
.bt74 b i{display:inline-block;font-style:normal}
.bt74 em{font-style:normal;font-weight:300;font-size:clamp(18px,1.6vw,32px);line-height:1.4;margin-top:14px}
.bt74 a{display:inline-flex;align-items:center;min-height:48px;padding:8px 28px;margin-top:24px;border:1px solid rgba(255,255,255,.7);border-radius:14px;font-size:16px;transition:background-color .15s ease,color .15s ease}.bt74 a:active{transform:scale(.97)}
.bt74 [pathLength]{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .3s ease}.bt74.on [pathLength]{stroke-dashoffset:0;transition:stroke-dashoffset 1.5s cubic-bezier(.3,.6,.2,1) .05s}
.bt74 svg.kn{clip-path:circle(0% at 50% 46%);transition:clip-path .3s ease}.bt74.on svg.kn{clip-path:circle(80% at 50% 46%);transition:clip-path 1.2s cubic-bezier(.4,.1,.2,1)}
.bt74 svg:not(.kn) .gem,.bt74 svg{opacity:0;transition:opacity .3s ease}.bt74.on svg,.bt74.on .gem{opacity:1!important}
.bt74 b i{opacity:0;transform:translate3d(0,.3em,0);transition:opacity .2s ease,transform .2s ease}.bt74.on b i{opacity:1;transform:none;transition:opacity .5s ease calc(.2s + var(--i)*75ms),transform .8s cubic-bezier(.2,.8,.2,1) calc(.2s + var(--i)*75ms)}
.bt74 :is(em,a){opacity:0;transition:opacity .2s ease}.bt74.on em{opacity:1;transition:opacity .6s ease .6s}.bt74.on a{opacity:1;transition:opacity .5s ease .85s,background-color .15s ease,color .15s ease}
.bn74{position:absolute;z-index:2;left:0;right:0;bottom:10px;display:flex;justify-content:center;gap:2px}
@media(min-width:901px) and (min-aspect-ratio:1/1),(max-height:480px) and (orientation:landscape){.bn74{left:auto;right:calc(clamp(28px,8.5vw,150px) - 12px);bottom:22px}}
.bn74 button{width:48px;height:48px;display:grid;place-items:center;background:none;border:0;padding:0;color:#fff;opacity:.38;cursor:pointer;transition:opacity .25s ease}.bn74 svg{width:26px;height:26px;stroke-width:2}.bn74 svg.kn{width:18px;height:21px}.bn74 .gem{fill:#000}.bn74 [aria-current]{opacity:1}
.bq74{position:absolute;z-index:2;left:22px;bottom:12px;width:44px;height:44px;display:grid;place-items:center;border:1px solid rgba(255,255,255,.36);border-radius:50%;background:rgba(8,7,11,.4);color:#fff;padding:0;cursor:pointer}.bq74 svg{width:21px;height:21px;stroke-width:1.7}
.bp74{display:none;margin:18px auto 0;min-height:46px;padding:8px 26px;border:1px solid rgba(255,255,255,.5);border-radius:14px;background:none;color:#fff;font:400 16px/1.2 inherit;font-family:inherit;cursor:pointer}.can74:not(.live74) .bp74{display:block}
@media(hover:hover) and (pointer:fine){.bt74 a:hover{background:#fff;color:#0b0a0d}.bn74 button:hover{opacity:1}}
@media(max-width:900px) and (min-height:481px),(max-aspect-ratio:1/1){
.live74 .be74{--pin:62svh}
.bs74:after{content:"";position:absolute;inset:auto 0 0;height:46%;background:linear-gradient(0deg,rgba(0,0,0,.92) 22%,rgba(0,0,0,.6) 55%,rgba(0,0,0,0));pointer-events:none}
.bt74{inset:auto 0 calc(66px + env(safe-area-inset-bottom,0px));width:auto;transform:none;justify-items:center;text-align:center;padding:0 16px}
.bt74 svg{width:40px;height:40px;margin-bottom:2px}.bt74 svg.kn{width:29px;height:33px;margin-bottom:7px}.bt74 b{font-size:clamp(32px,9.6vw,64px);margin-inline-end:-.1em}.bt74 em{margin-top:6px;font-size:18px}.bt74 a{margin-top:12px;min-height:46px}
.bq74{left:10px;bottom:8px}.bn74{bottom:6px}.bn74 button{width:44px}}
@media(max-height:480px) and (orientation:landscape){.bt74>svg{display:none}.bt74{margin-top:8px}.bt74 b{font-size:40px}.bn74{bottom:4px}.bt74 a{margin-top:10px}.bt74 em{margin-top:6px;font-size:16px}}
`;

export const WILD_JS = words => `(function(){var S=document.getElementById("collection"),F=S&&S.querySelector(".fi74");if(!F)return;var N=${JSON.stringify(DATA)},T=${JSON.stringify(words)},R=document.documentElement;
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;var cv=document.createElement("canvas"),gl;try{gl=cv.getContext("webgl2",{alpha:true,antialias:false,depth:false,powerPreference:"high-performance"})}catch(e){}if(!gl)return;
function sh(k,s){var x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);return x}var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,${JSON.stringify(VS)}));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,${JSON.stringify(FS)}));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){if(window.console)console.warn("wild74",gl.getProgramInfoLog(pr));return}
gl.useProgram(pr);var bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var lo=gl.getAttribLocation(pr,"a");gl.enableVertexAttribArray(lo);gl.vertexAttribPointer(lo,2,gl.FLOAT,false,0,0);
var U={};["P","J","D","V","B","E","C","S","ez","mv","t","open","rv","cl","zm","jd","wl","side","as"].forEach(function(n){U[n]=gl.getUniformLocation(pr,n)});gl.uniform1i(U.P,0);gl.uniform1i(U.J,1);gl.uniform1i(U.D,2);
function el(t,c,p){var e=document.createElement(t);if(c)e.className=c;if(p)p.appendChild(e);return e}
var be=document.createElement("div");be.className="be74";var st=el("div","bs74",be),ps=el("img","",st);ps.alt="";ps.style.display="none";cv.setAttribute("aria-hidden","true");st.appendChild(cv);
var L=[].slice.call(F.children),X=N.map(function(n,i){var a=L[i],d=el("div","bt74",st);d.appendChild(a.querySelector("svg").cloneNode(true));var b=el("b","",d),nm=a.querySelector("b").textContent;b.setAttribute("aria-label",nm);b.setAttribute("role","heading");b.setAttribute("aria-level","3");nm.split("").forEach(function(c,k){var s=el("i","",b);s.textContent=c;s.setAttribute("aria-hidden","true");s.style.setProperty("--i",k)});el("em","",d).textContent=a.querySelector("em").textContent;var l=el("a","",d);l.href=a.getAttribute("href");l.textContent=a.querySelector("u").textContent;l.setAttribute("aria-label",l.textContent+", "+nm);return d});
var nv=el("nav","bn74",st);nv.setAttribute("aria-label",T.tabs);var Q=N.map(function(n,i){var b=el("button","",nv);b.type="button";b.setAttribute("aria-label",L[i].querySelector("b").textContent);b.appendChild(L[i].querySelector("svg").cloneNode(true));b.addEventListener("click",function(){jump(i)});return b});
var pa=el("button","bq74",st);pa.type="button";pa.setAttribute("aria-label",T.pause);pa.title=T.pause;pa.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6.5v11M15 6.5v11"/></svg>';
var pl=el("button","bp74");pl.type="button";pl.textContent=T.play;F.parentNode.insertBefore(be,F);F.parentNode.insertBefore(pl,F.nextSibling);
var w=0,h=0,dpr=1,small=false,TX=[],near=false,seen=false,raf=0,last=0,cur=-1,sp=null,mx=0,my=0,tx=0,ty=0,T0=performance.now(),slow=0,q=1,live=false;
function size(){w=st.clientWidth;h=st.clientHeight;small=w<=h||w<=900&&h>480;var d=Math.min(devicePixelRatio||1,small?2:1.5),c=Math.sqrt((small?1.9e6:2.3e6)/(w*h*d*d));dpr=d*Math.min(1,c)*q;var W=Math.round(w*dpr),H=Math.round(h*dpr);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}}
function pic(u){return new Promise(function(ok,no){var i=new Image;i.decoding="async";i.onload=function(){(i.decode?i.decode():Promise.resolve()).catch(function(){}).then(function(){return self.createImageBitmap?createImageBitmap(i).catch(function(){return i}):i}).then(ok,no)};i.onerror=no;i.src=self.W74F&&W74F[u]||u})}
function tex(i,m){var t=gl.createTexture();gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,i);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,m?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);if(m)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(i.close)i.close();return t}
var asked=false,bad=0;function load(){if(asked)return;asked=true;var i=Math.max(0,Math.min(4,Math.floor(pos()))),o=[0,1,2,3,4].sort(function(a,b){return Math.abs(a-i)-Math.abs(b-i)});
(function next(){var k=o.shift();if(k===undefined)return;var u="p74/h/"+N[k].k;Promise.all([pic(u+"-plate.webp"),pic(u+"-jewel.webp"),pic(u+"-depth.webp")]).then(function(a){var t=[];function one(){var n=t.length;if(n<3){t.push(tex(a[n],n<2));requestAnimationFrame(one)}else{TX[k]=t;kick();next()}}one()},function(){if(++bad===5){S.classList.remove("can74");set(false)}else next()})})()}
function pos(){var r=be.getBoundingClientRect(),p=(be.offsetHeight-h)/5;return p>0?-r.top/p:0}
function jump(i){var p=(be.offsetHeight-h)/5;scrollTo({top:be.getBoundingClientRect().top+scrollY+p*(i+.58),behavior:"smooth"})}
function ss(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}
function draw(now){raf=0;if(!live||!seen)return;var dt=Math.min(80,now-last||16);last=now;var g=pos();if(sp===null||Math.abs(g-sp)>1.6)sp=g;sp+=(g-sp)*(1-Math.exp(-dt/110));if(Math.abs(g-sp)<.0004)sp=g;
var i=Math.max(0,Math.min(4,Math.floor(sp))),f=sp-i,n=N[i];if(i!==cur){cur=i;Q.forEach(function(b,k){if(k===i)b.setAttribute("aria-current","true");else b.removeAttribute("aria-current")})}
var end=i===4,on=f>.30&&(end||f<.86);X.forEach(function(d,k){d.classList.toggle("on",k===i&&on)});
var t=(now-T0)/1000;tx+=(mx-tx)*.06;ty+=(my-ty)*.06;var tt=TX[i];ps.style.display=tt?"none":"";cv.style.visibility=tt?"":"hidden";if(!tt){if(ps.getAttribute("data-i")!==""+i){ps.setAttribute("data-i",i);var c=L[i].querySelector("img");ps.src=c.currentSrc||c.src;ps.style.objectFit="contain"}ps.style.opacity=ss(.08,.4,f)}
else{gl.viewport(0,0,cv.width,cv.height);for(var k=0;k<3;k++){gl.activeTexture(gl.TEXTURE0+k);gl.bindTexture(gl.TEXTURE_2D,tt[k])}
var ih,iw,x,y;if(small){var jb=n.box[1]+n.box[3];y=Math.min(58,h*.07);ih=Math.max(h*.60,Math.min(h*.93,w*1.389*1.28,(h-X[i].offsetHeight-(h-X[i].offsetTop-X[i].offsetHeight)-6-y)/jb));iw=ih/1.389;x=w/2-iw*n.x;x=Math.min(0,Math.max(w-iw,x));if(iw<w)x=(w-iw)/2}else{ih=h*1.16;iw=ih/1.389;x=w*.37-iw*.5;y=h*.055}
var rv=ss(.10,.44,f),cl=end?0:ss(.80,.985,f),op=n.eyes.length?ss(-.10,.05,i?f-.02:f+.05):0,bl=Math.max(0,1-Math.abs((t+i*1.7)%5.3-4.9)/.11);op*=1-bl*.95*(rv<.9?1:.9);
gl.uniform4f(U.V,x/w,y/h,iw/w,ih/h);gl.uniform4fv(U.B,n.box);var e=n.eyes,E=[0,0,0,0,0,0];e.forEach(function(p,k){E[k*3]=p[0];E[k*3+1]=p[1];E[k*3+2]=1});gl.uniform3fv(U.E,E);gl.uniform3fv(U.C,n.c);gl.uniform2fv(U.S,n.sp[0].concat(n.sp[1],n.sp[2]));gl.uniform2fv(U.ez,n.e);
gl.uniform2f(U.mv,tx*.030+Math.sin(t*.43)*.006,ty*.018+Math.sin(t*1.15)*.0028+(f-.5)*-.012);gl.uniform1f(U.t,t);gl.uniform1f(U.open,op);gl.uniform1f(U.rv,rv);gl.uniform1f(U.cl,cl);gl.uniform1f(U.zm,.02+.17*Math.max(0,Math.min(1,f)));gl.uniform1f(U.jd,n.k==="tria"?.62:n.jd);gl.uniform1f(U.wl,n.w);gl.uniform1f(U.side,small?(iw>w+2?0:.13):.20);gl.uniform1f(U.as,w/h);gl.drawArrays(gl.TRIANGLES,0,3);
if(dt>30){if(++slow>40&&q>.6){q*=.8;slow=0;size()}}else if(slow>0)slow-=.5}
kick()}
function kick(){if(!raf&&live&&seen)raf=requestAnimationFrame(draw)}
function set(v,save){live=v;S.classList.toggle("live74",v);if(v){size();kick()}if(save)try{localStorage.setItem("fx74",v?"1":"0")}catch(e){}}
function flip(v){set(v,1);S.querySelector(v?".be74":".fi74").scrollIntoView({block:"start",behavior:"instant"});(v?pa:pl).focus({preventScroll:true})}
pa.addEventListener("click",function(){flip(false)});pl.addEventListener("click",function(){flip(true)});S.classList.add("can74");var hu=false;try{hu=localStorage.getItem("fx74")==="0"}catch(e){}set(!hu);
cv.addEventListener("webglcontextlost",function(e){e.preventDefault();S.classList.remove("can74");set(false)});
if("IntersectionObserver"in window){new IntersectionObserver(function(e){if(e[0].isIntersecting)load()},{rootMargin:"160% 0px"}).observe(S);new IntersectionObserver(function(e){seen=e[0].isIntersecting;kick()},{rootMargin:"5% 0px"}).observe(be)}else{seen=true;load();kick()}
if(matchMedia("(hover:hover) and (pointer:fine)").matches)st.addEventListener("pointermove",function(e){mx=e.clientX/w*2-1;my=e.clientY/h*2-1},{passive:true});
var lw=innerWidth;addEventListener("resize",function(){if(innerWidth!==lw||!small){lw=innerWidth;size();kick()}});addEventListener("orientationchange",function(){setTimeout(function(){size();kick()},250)});addEventListener("pageshow",kick)})();`;
