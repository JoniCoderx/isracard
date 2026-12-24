/* the panther's own hour. He walks out of the dark to the ring and lies down behind it; a burgundy light stands behind him, his outline cuts
   it into beams, embers rise, and at the end the stone answers. The film (public/p74/w/walk, panther) carries his outline under its picture;
   light, smoke, embers and floor are computed */
import { NOISE74 } from "./mat74.mjs";
const NOISE = NOISE74.slice(0, NOISE74.indexOf("/* a drape"));
const HEAD = `#version 300 es
precision highp float;precision highp sampler2D;
uniform vec2 R,lp;uniform float T,G,E,S_,K,Z;uniform vec2 Hp,crop;uniform vec4 B;uniform sampler2D C;`;
const FILM = `vec2 at(vec2 q){return vec2((q.x-B.x)/B.z+.5,.5-(q.y-B.y)/B.w);}
float mt(vec2 u){if(u.x<.002||u.x>.998||u.y<.002||u.y>.998)return 0.;return smoothstep(.08,.92,texture(C,vec2(u.x*.5,.6667+u.y*.3333)).r);}
vec3 fm(vec2 u){if(u.x<.002||u.x>.998||u.y<.001||u.y>.998)return vec3(0);vec3 f=texture(C,vec2(u.x,u.y*.6666)).rgb;return f*f*smoothstep(1.,.86,u.y)*mix(1.,smoothstep(0.,.05,u.x)*smoothstep(1.,.95,u.x),smoothstep(.60,.66,u.y));}
vec2 lamp(){return vec2(B.x+.17*B.w+.10*lp.x,B.y+.235*B.w+.05*lp.y);}`;
export const LOWP = `${HEAD}out vec4 O;
${NOISE}
${FILM}
void main(){vec2 q=(gl_FragCoord.xy-.5*R)/R.y/Z;vec2 L=lamp(),d=(L-q)/20.,p=q+d*h1(gl_FragCoord.xy+fract(T)*17.);float r=0.,w=1.;
 for(int i=0;i<20;i++){float hz=B.y-.13*B.w;r+=(1.-mt(at(p)))*w*exp(-dot(p-L,p-L)*5.5)*smoothstep(hz-.05,hz+.03,p.y);w*=.965;p+=d;}
 r/=20.;r*=1.55;float t=T*.06;vec2 v=q*1.6+vec2(t*.8,-t*2.2);float s=n2(v)*.55+n2(v*2.3+vec2(n2(v*1.3)*1.6,-t*3.))*.30+n2(v*5.1-t)*.15;O=vec4(r,s,0.,1.);}`;
export const MAINP = `${HEAD}uniform sampler2D W;out vec4 O;
${NOISE}
${FILM}
float beam(vec2 d,float a0){float a=atan(d.y,d.x)+a0;float n=n2(vec2(a*7.5,T*.4))*n2(vec2(a*19.+4.,-T*.3));return n*n*n*7.;}
void main(){vec2 q=(gl_FragCoord.xy-.5*R)/R.y/Z,u=at(q),uv=gl_FragCoord.xy/R;float hz=B.y-.13*B.w,a=mt(u);vec3 f=fm(u);float l=dot(f,vec3(.33));vec2 so=(q-vec2(B.x-.0021*B.z,B.y-.1528*B.w))/B.w/vec2(.1175,.183);float gem=smoothstep(1.03,.97,length(so)),under=smoothstep(hz+.30,hz+.05,q.y);a=max(a,gem);
 vec4 w=texture(W,uv);float fl=smoothstep(hz+.02,hz-.16,q.y),k0=length(q-Hp),kw=(1.-K)*1.9,ring=exp(-pow((k0-kw)*5.,2.))*K;
 vec2 L=lamp();vec2 ld=q-L;
 /* the wall of light, the smoke in it, the beams */
 vec3 deep=vec3(.034,.0003,.0026),hot=vec3(.46,.0065,.0145);
 vec3 bg=deep*(.35+1.3*w.g)*exp(-dot(ld,ld)*.9)+hot*w.r*(.18+1.35*w.g*w.g*1.6)*.95+vec3(1.,.05,.035)*pow(w.r,3.2)*.30*(.35+w.g);bg*=G*(1.+ring*2.2);
 vec2 nd=normalize(ld+1e-4);float ray=n2(nd*4.2+vec2(T*.05,3.))*.6+n2(nd*11.-vec2(T*.07,9.))*.4;ray=mix(.52,ray,smoothstep(.03,.34,length(ld)));bg*=.30+1.5*ray*ray*1.6;bg*=(1.-fl)*(1.-.93*under*exp(-pow((q.x-B.x)/(.62*B.w),4.)));
 /* the floor gives it back, broken */
 vec2 m=vec2(q.x+(n2(vec2(q.x*9.,q.y*60.+T*.4))-.5)*.022*fl,2.*hz-q.y);vec4 wm=texture(W,clamp((m*Z*R.y+.5*R)/R,0.,1.));float dn=max(0.,hz-q.y);
 bg+=(hot*wm.r*.62+deep*.45)*fl*exp(-dn*9.)*G*.7*(1.-.35*mt(at(m)));
 float keep=max(a,max(fl,smoothstep(.003,.02,l)));
 vec3 c=bg*(1.-max(a,smoothstep(.03,.12,l)*under));
 /* his coat takes the light on the side it comes from */
 vec2 e=normalize(L-q)*.0055;float r1=clamp(a-mt(at(q+e)),0.,1.),r2=clamp(a-mt(at(q+e*3.2)),0.,1.);
 c+=f*keep*(1.05+.7*exp(-dot(q-lp*.6,q-lp*.6)*2.6)+ring*3.);c+=a*(vec3(1.,.10,.06)*r1*.85+vec3(.62,.018,.030)*r2*.40)*G*(1.-under)*(1.-gem)*(1.+ring*2.);
 c+=hot*w.r*w.g*a*.10*G;
 /* eyes: only what is already amber, high in the picture */
 float am=smoothstep(.10,.32,(f.r-f.b)/(f.r+.02))*smoothstep(.02,.12,f.r)*smoothstep(.50,.40,u.y)*step(.05,u.y);c+=f*am*(1.4+E*3.2+K*4.)*vec3(1.35,.92,.42);
 /* the stone answers */
 vec2 st=vec2(B.x-.0021*B.z,B.y-.145*B.w),sd=q-st;float sr=length(sd);float bm=beam(sd,.0)*mix(.12,1.,smoothstep(-.12,.10,sd.y))*exp(-sr*3.6)*smoothstep(.03,.16,sr);c+=(vec3(1.,.80,.58)*bm*.085*(1.+ring*4.)+vec3(1.,.93,.82)*exp(-sr*sr*30.)*.030)*S_;
 float gls=0.;for(int i=0;i<4;i++){vec2 o=vec2(i==0?-.052:i==1?.030:i==2?.004:-.018,i==0?.058:i==1?.090:i==2?-.090:.004)*B.w;vec2 dd=q-st-o;dd=mat2(.966,-.259,.259,.966)*dd;float rr=length(dd),pw=pow(.5+.5*sin(float(i)*2.3+T*1.1+lp.x*7.),14.);gls+=((.0009/(abs(dd.x*dd.y)*38.+rr*rr*1.3+.0011))*smoothstep(.20,0.,rr)+exp(-rr*rr*2600.)*.9)*pw;}c+=vec3(1.,.95,.88)*gls*(.55+S_*.9);
 /* a ring of light runs over the floor as he lies down */
 float fr=length(vec2(sd.x,(q.y-hz+.10)*4.2)),fk=(1.-exp(-S_*0.))+0.;c+=vec3(1.,.16,.06)*exp(-pow((fr-S_*1.7)*4.5,2.))*fl*(1.-S_)*smoothstep(0.,.2,S_)*.16*(1.-gem);
 /* embers */
 for(int i=0;i<3;i++){float z=float(i),sc=9.+z*8.;vec2 g=q*sc+vec2(sin(T*.5+q.y*3.+z)*.5+z*7.,-T*(1.1-.22*z)*1.35-K*(1.-K)*3.);vec2 id=floor(g);float h=h1(id+z*31.);if(h>.80){vec2 o=fract(g)-.5-vec2(h1(id+3.),h1(id+8.))*.6+.3;float tw=.4+.6*sin(T*(3.+h*6.)+h*40.);float ln=exp(-(o.x*o.x*7.+o.y*o.y*3.)*(38.+z*20.));c+=vec3(1.,.30,.075)*ln*(h-.80)*7.*max(0.,tw)*G*(1.+ring*3.+K)*(1.-.75*a)*smoothstep(-.52,.10,q.y+.25);}}
 c*=1.-smoothstep(.45,1.30,length((q*Z)*vec2(.60,.95)))*.62;
 c=1.-exp(-c*1.55);c=sqrt(clamp(c,0.,1.));c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)/190.;O=vec4(c,1);}`;
export const JS_P74 = '(function(){"use strict";var LS=' + JSON.stringify(LOWP).replace(/</g, "\\x3c") + ',MS=' + JSON.stringify(MAINP).replace(/</g, "\\x3c") + `;
var $=function(q){return document.querySelector(q)},sec=$("#pn74");if(!sec)return;var box=sec.querySelector(".pb74"),G=sec.querySelector("canvas"),pic=sec.querySelector("img"),txt=sec.querySelector(".pt74"),ttl=sec.querySelector(".mt74"),ps=sec.querySelector("#mq74"),still=false,base=sec.getAttribute("data-b"),
small=matchMedia("(max-width:760px)").matches,calm=matchMedia("(prefers-reduced-motion:reduce)").matches,Z_=small?"m":"d",g=null,ok=false,V1,V2,P1,P2,vt,lo={w:0,h:0},near=false,seen=false,raf=0,last=0,T=0,t=0,K=0,Hp=[9,9],lp=[0,.1],lt=[0,.1],hot=0,Q=1,sum=0,cnt=0,bad=0,lay=0,drawn=false,cam=0,fix=/[?&]q74/.test(location.search);
function flat(){ok=false;[V1,V2].forEach(function(v){if(v){v.pause();v.removeAttribute("src");v.load()}});G.style.display="none";pic.style.opacity=1;words(true);try{var x=g&&g.getExtension("WEBGL_lose_context");x&&x.loseContext()}catch(e){}}
function words(on){txt.classList.toggle("on",on);if(ttl)ttl.classList.toggle("gone",on)}
function vid(n,loop){var v=document.createElement("video");v.muted=v.playsInline=true;v.loop=loop;v.setAttribute("muted","");v.setAttribute("playsinline","");v.preload="auto";v.src=base+n+"-"+Z_+".mp4";v.style.cssText="position:absolute;width:2px;height:2px;opacity:.01;pointer-events:none;left:0;top:0";box.appendChild(v);return v}
function mk(fs){var p=g.createProgram(),u={};[[g.VERTEX_SHADER,"#version 300 es\\nvoid main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0,1);}"],[g.FRAGMENT_SHADER,fs]].forEach(function(z){var s=g.createShader(z[0]);g.shaderSource(s,z[1]);g.compileShader(s);g.attachShader(p,s);p.s=s});g.linkProgram(p);return{p:p,u:function(n){return n in u?u[n]:u[n]=g.getUniformLocation(p,n)}}}
function prep(){if(g||calm)return;g=G.getContext("webgl2",{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:"high-performance"});if(!g)return flat();ok=true;P1=mk(LS);P2=mk(MS);V1=vid("walk",false);V2=vid("panther",true);vt=tx();G.addEventListener("webglcontextlost",function(e){e.preventDefault();flat()});[V1,V2].forEach(function(v){v.addEventListener("loadeddata",function(){/* the ring already stands there, in the dark, before he comes */if(ok&&v===V1&&!t)draw(V1);kick()})});kick()}
function tx(){var x=g.createTexture();g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,x);[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]].forEach(function(z){g.texParameteri(g.TEXTURE_2D,z[0],z[1])});return x}
var E3=function(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
function set(p,X,Y,z){g.useProgram(p.p);var a=X/Y,ph=a<.9,H=ph?a/.60:Math.max(.98,Math.min(1.16,a/1.80)),W=H*(small?900/1080:1920/1080),f=t*24;
g.uniform2f(p.u("R"),X,Y);g.uniform2f(p.u("lp"),lp[0],lp[1]);g.uniform1f(p.u("T"),T);g.uniform1f(p.u("G"),E3((f-32)/64)*(.86+.14*Math.sin(T*1.7)*Math.sin(T*.9)));g.uniform1f(p.u("E"),1-E3((f-60)/60));g.uniform1f(p.u("S_"),E3((t-5.2)/1.9));g.uniform1f(p.u("K"),K);g.uniform1f(p.u("Z"),z);g.uniform2f(p.u("Hp"),Hp[0]/z,Hp[1]/z);g.uniform2f(p.u("crop"),1,0);
g.uniform4f(p.u("B"),ph?0:-Math.min(a*.135,.30)+lp[0]*.006,.5/z-H/2-(ph?.034:.062),W,H)}
function draw(v){var w=G.clientWidth,h=G.clientHeight;if(!w||!h)return false;var d=Math.min(devicePixelRatio||1,small?2.2:2)*Q;d=Math.min(d,Math.sqrt((small?1.9e6:3.8e6)/(w*h)));var X=Math.round(w*d),Y=Math.round(h*d);if(G.width!==X||G.height!==Y){G.width=X;G.height=Y}
g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,vt);if(v.ct!==v.currentTime||v!==draw.v){v.ct=v.currentTime;draw.v=v;g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,v)}
var lw=Math.ceil(X/(small?3:4)),lh=Math.ceil(Y/(small?3:4));if(lo.w!==lw||lo.h!==lh){if(lo.t)g.deleteTexture(lo.t);lo.t=tx();lo.f=lo.f||g.createFramebuffer();lo.w=lw;lo.h=lh;g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,lw,lh,0,g.RGBA,g.UNSIGNED_BYTE,null);g.bindFramebuffer(g.FRAMEBUFFER,lo.f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,lo.t,0);g.bindTexture(g.TEXTURE_2D,vt)}
var z=1+cam*.10+.05*(1-E3(t/6));g.disable(g.BLEND);g.bindFramebuffer(g.FRAMEBUFFER,lo.f);g.viewport(0,0,lw,lh);set(P1,lw,lh,z);g.uniform1i(P1.u("C"),0);g.drawArrays(g.TRIANGLES,0,3);g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,X,Y);set(P2,X,Y,z);g.uniform1i(P2.u("C"),0);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,lo.t);g.uniform1i(P2.u("W"),1);g.drawArrays(g.TRIANGLES,0,3);
if(!drawn){drawn=true;var er=g.getProgramParameter(P2.p,g.LINK_STATUS)&&g.getProgramParameter(P1.p,g.LINK_STATUS);if(!er){console.error("p74 "+g.getShaderInfoLog(P1.p.s)+g.getShaderInfoLog(P2.p.s));flat();return false}pic.style.opacity=0}return true}
function play(v){var q=v.play();if(q&&q.catch)q.catch(function(){v.no=(v.no||0)+1;if(v.no>2)flat()})}
function kick(){if(!raf&&ok)raf=requestAnimationFrame(tick)}
function tick(now){raf=0;if(!ok)return;if(!seen||still||document.hidden){last=0;V1.pause();V2.pause();return}var dt=last?Math.min(60,now-last):16,real=last?now-last:16;last=now;
if(!lay){if(V1.readyState<2)return kick();if(V1.paused&&!V1.ended&&!fix)play(V1);t=V1.currentTime;if(V1.ended||t>5.83&&V2.readyState>=2){lay=1;play(V2)}}else{t+=dt/1000;if(V2.paused&&!fix)play(V2)}
T+=dt/1000;if(K>0)K=Math.max(0,K-dt/1900);for(var i=0;i<2;i++){var to=hot?lt[i]:[.30*Math.sin(T*.3),.10+.12*Math.cos(T*.23)][i];lp[i]+=(to-lp[i])*(1-Math.exp(-dt/(hot?160:700)))}
var r=sec.getBoundingClientRect(),run=Math.max(innerHeight*.8,r.height-innerHeight),to2=Math.max(0,Math.min(1,-r.top/run));cam+=(to2-cam)*(1-Math.exp(-dt/160));
if(!draw(lay&&V2.readyState>=2?V2:V1))return;words(t>4.6);
if(!fix&&real<1500){sum+=Math.min(real,300);if(++cnt>=14){var av=sum/cnt;sum=cnt=0;if(av>23&&Q>.62)Q=Math.max(.62,Q*(av>45?.7:.84));else if(av>36&&++bad>1)return flat()}}kick()}
function pt(e){var r=G.getBoundingClientRect();return[(e.clientX-r.left-r.width/2)/r.height,(r.top+r.height/2-e.clientY)/r.height]}
box.addEventListener("pointermove",function(e){if(e.pointerType==="touch")return;lt=pt(e);hot=1},{passive:true});box.addEventListener("pointerleave",function(){hot=0});box.addEventListener("click",function(e){if(e.target.closest("a"))return;Hp=pt(e);lt=Hp.slice();K=1;if(small){hot=1;setTimeout(function(){hot=0},1500)}kick()});
if(ps)ps.addEventListener("click",function(){still=!still;ps.setAttribute("aria-pressed",String(still));ps.setAttribute("aria-label",ps.getAttribute(still?"data-b":"data-a"));last=0;kick()});
if(calm){pic.style.opacity=1;words(true);if(ps)ps.hidden=true;return}
/* it is brought a screen and a half before it is needed; he sets out only when the reader is there, and once */
new IntersectionObserver(function(e){if(e[e.length-1].isIntersecting){prep()}},{rootMargin:"150% 0px"}).observe(sec);
new IntersectionObserver(function(e){var z=e[e.length-1];seen=z.isIntersecting&&(seen||z.intersectionRatio>=.42);last=0;kick()},{threshold:[0,.1,.42,.6]}).observe(box);
document.addEventListener("visibilitychange",function(){last=0;kick()});
if(fix)window.__p={at:function(s,k){prep();seen=true;lay=s>5.85?1:0;if(!lay)V1.currentTime=s;t=s;T=s+4;K=k||0;Hp=[.1,-.1];kick()},st:function(){return{t:t,lay:lay,ok:ok,drawn:drawn,r:V1&&V1.readyState,r2:V2&&V2.readyState,err:g&&g.getError()}}};})();`;
