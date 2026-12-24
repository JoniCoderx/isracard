/* the opening of the home page: a storm of diamonds in the dark that falls together into a jewel, and out of it into the next one.
   The stones in the air are real solids: each pixel sends a ray into a brilliant of 41 facets and follows it until it comes out. The jewels are
   their photographs (public/p74/w): broken into thousands of tiles in flight, whole at rest. The great name behind them is ordinary text */
import { JW74 } from "./mat74.mjs";
const H = `#version 300 es
precision highp float;precision highp sampler2D;
`;
const HASH = `float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}`;
const FULL = H + `void main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0,1);}`;
/* the air: a low light behind the jewel, and rays when it comes together */
const AIR = H + `uniform vec2 R,lp,O0;uniform float T,F,G;out vec4 O;
${HASH}
void main(){vec2 q=(gl_FragCoord.xy-.5*R)/R.y,d=q-O0;float r=length(d);vec2 n=d/(r+1e-4);
 float ray=n2(n*5.+vec2(T*.10,2.))*n2(n*13.-vec2(T*.13,7.));ray=ray*ray*5.;
 vec3 c=vec3(.95,.62,.30)*(exp(-r*r*9.)*.0045*G+ray*smoothstep(.02,.22,r)*exp(-r*3.1)*(.004*G+.42*F))+vec3(1.,.93,.82)*exp(-r*r*(26.-14.*F))*F*.42;
 c=sqrt(1.-exp(-c*1.6));c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)/255.;O=vec4(max(c,0.),max(c.r,c.b)*.35);}`;
/* the stones */
const GV = H + `layout(location=0)in vec4 a0;layout(location=1)in vec4 a1;layout(location=2)in vec4 a2;layout(location=3)in float a3;uniform vec2 R;out vec2 uv;flat out mat3 M;flat out float br;flat out float px;
void main(){vec2 v=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;uv=v*1.08;M=mat3(a1.xyz,vec3(a1.w,a2.xy),vec3(a2.zw,a3));br=a0.w;px=a0.z*R.y;gl_Position=vec4((a0.xy+v*1.08*a0.z)*2.*vec2(R.y/R.x,1.),0.,1.);}`;
const GF = H + `in vec2 uv;flat in mat3 M;flat in float br;flat in float px;uniform vec2 lp;uniform vec4 PL[41];uniform float F;out vec4 O;
vec3 env(vec3 d){float a=max(0.,dot(d,normalize(vec3(lp.x*1.3-.35,.75,.75)))),b=max(0.,dot(d,normalize(vec3(.85,.10+lp.y*.5,.50)))),c=max(0.,dot(d,normalize(vec3(-.8,-.35,.45)))),e=max(0.,dot(d,normalize(vec3(.1,-.9,.25)))),k=max(0.,dot(d,normalize(vec3(-.25,.35,-.9))));
 float s=smoothstep(.07,.03,abs(d.x*.8+d.y*.45-.28))+.8*smoothstep(.05,.02,abs(d.x*.5-d.y*.8+.42));
 return vec3(1.,.98,.95)*(pow(a,16.)*4.6+pow(b,34.)*3.8+s*.95+.035+.10*max(0.,d.y))+vec3(1.,.80,.55)*(pow(c,22.)*2.4+pow(e,12.)*.9)+vec3(.75,.86,1.)*pow(k,10.)*1.5;}
float hit(vec3 p,vec3 d,out vec3 n){float t=9.;n=vec3(0,0,1);for(int i=0;i<41;i++){float c=dot(PL[i].xyz,d);if(c>1e-4){float x=(PL[i].w-dot(PL[i].xyz,p))/c;if(x<t){t=x;n=PL[i].xyz;}}}return max(t,0.);}
void main(){if(dot(uv,uv)>1.16)discard;vec3 o=vec3(uv,4.)*M,d=vec3(0,0,-1)*M;float a=-9.,b=9.;vec3 n=vec3(0,0,1);
 for(int i=0;i<41;i++){float c=dot(PL[i].xyz,d),x=(PL[i].w-dot(PL[i].xyz,o))/c;if(c<0.){if(x>a){a=x;n=PL[i].xyz;}}else b=min(b,x);}
 float e=(b-a),al=clamp(e*px*.22+.0,0.,1.);if(e<=0.)discard;
 vec3 p=o+d*a;float f0=.17+.83*pow(1.-max(0.,-dot(d,n)),5.);vec3 c=env(M*reflect(d,n))*f0*.75;vec3 r=refract(d,n,1./2.42);float w=1.-f0;
 for(int i=0;i<4;i++){vec3 m;float t=hit(p,r,m);p+=r*t;vec3 g=refract(r,-m,2.418);if(dot(g,g)>.01){float f=.17+.83*pow(1.-clamp(dot(g,m),0.,1.),5.);vec3 gr=refract(r,-m,2.385),gb=refract(r,-m,2.462);if(dot(gb,gb)<.01)gb=g;if(dot(gr,gr)<.01)gr=g;c+=vec3(env(M*gr).r,env(M*g).g,env(M*gb).b)*w*(1.-f);w*=f;}r=reflect(r,m);w*=.965;}
 c+=env(M*r)*w*.35;c*=br*(1.+F*1.2);c*=.55+.75*dot(c,vec3(.4));c=sqrt(1.-exp(-c*1.5));O=vec4(c*al,al*clamp(br*1.6,0.,1.));}`;
/* the jewel at rest, its chain going on without end */
const PLACE = `uniform vec4 A0,D0;
vec2 place(vec2 q){vec2 P=vec2(0.,1.25);q-=P;float c=cos(D0.z),z=sin(D0.z);q=mat2(c,-z,z,c)*q+P;q-=D0.xy;return vec2(q.x,-q.y)/A0.x+A0.zw;}
vec2 back(vec2 u){vec2 q=(u-A0.zw)*A0.x;q=vec2(q.x,-q.y)+D0.xy;vec2 P=vec2(0.,1.25);q-=P;float c=cos(D0.z),z=sin(D0.z);return mat2(c,z,-z,c)*q+P;}`;
const JF = H + `uniform vec2 R,lp;uniform float T,W,LW;uniform vec4 a0[2];uniform vec3 st[7];uniform sampler2D J;out vec4 O;
${HASH}
${PLACE}
vec2 lace(vec2 u,vec4 a){vec2 x=normalize(a.zw);float L=length(a.zw),t=dot(u-a.xy,x);if(t<0.&&abs(dot(u-a.xy,vec2(x.y,-x.x)))<.05)u+=a.zw*ceil(-t/L);return u;}
float star(vec2 d,float z){d=mat2(.966,-.259,.259,.966)*d;float r=length(d);return (.0009/(abs(d.x*d.y)*38.+r*r*1.3+.0011))*smoothstep(z,0.,r)+exp(-r*r*2600.)*.9;}
void main(){vec2 q=(gl_FragCoord.xy-.5*R)/R.y,u=place(q);float l=max(0.,LW-log2(A0.x*R.y))-.35;vec2 v=lace(u,a0[0]);if(v==u)v=lace(u,a0[1]);v.y/=A0.y;vec4 j=(v.x<0.||v.x>1.||v.y<0.||v.y>1.)?vec4(0):textureLod(J,v,l);
 vec3 m=j.rgb;m*=m*(.25+.75*m);m=mix(j.rgb*j.rgb,m,.35);float g=dot(m,vec3(.3,.6,.1));vec2 e=q-lp*.55;m*=.82+.55*exp(-dot(e,e)*3.2);m=mix(m,m*m*1.25+m*.12,.30);
 float f=smoothstep(.62,1.,g);vec2 cl=floor(u*A0.x*R.y/3.2);float tw=h1(cl);m+=f*pow(.5+.5*sin(tw*40.+D0.z*60.+T*1.1+dot(lp,vec2(9.,7.))),24.)*vec3(1.6,1.5,1.35)*j.a;
 vec3 c=m;for(int i=0;i<7;i++){vec2 d=(u-st[i].xy)*A0.x;float w=pow(.5+.5*sin(st[i].z+D0.z*34.+T*.55+lp.x*5.+lp.y*3.),26.);c+=star(d,.15)*w*vec3(1.,.95,.86)*1.25*W;}
 float up=smoothstep(0.,.25,W*1.9-(A0.w-u.y)*A0.x*.9-length(u-A0.zw)*.15);c=sqrt(1.-exp(-c*1.45));O=vec4(c,j.a)*up*smoothstep(0.,.35,W);}`;
/* the jewel in pieces */
const TV = H + `layout(location=0)in vec4 p;uniform vec2 R,Hp;uniform float T,B,S,CS,X;uniform vec4 Q;
${PLACE}
out vec2 c0;out float fl;flat out vec2 rt;flat out float sd;
void main(){vec2 r=p.zw,b=back(vec2(p.x,p.y*A0.y)),o=b-D0.xy;float late=r.x*.45+length(o)*.35,k=clamp((B*(1.8)-late*.8)/1.,0.,1.);k=k*k*(3.-2.*k);
 float an=r.y*6.2832+k*2.4*(1.+r.x)+T*.25,ra=(.14+r.x*.95)*(.55+.45*Q.x);vec3 d=vec3(cos(an)*ra*Q.y,sin(an)*ra*.62+cos(an)*.16*Q.y,sin(an+1.)*.75);
 vec2 h=b-Hp;float hd=length(h),hp=exp(-pow((hd-(1.-X)*1.4)*4.,2.))*X;d*=k;d.xy+=h/(hd+.02)*hp*(.10+.16*r.x);d.z+=hp*r.y*.8;k=max(k,hp);
 vec2 q=mix(b,D0.xy+d.xy+o*.25,k);if(X>0.)q=mix(q,b+d.xy,step(B,.001));float z=1./(1.-.45*d.z*k);q*=mix(1.,z,k);
 float rest=CS*A0.x*R.y,fly=(1.5+4.2*pow(r.y,3.))*R.y/900.*z;gl_PointSize=max(1.,mix(rest+1.,fly*1.7,smoothstep(0.,.35,k)));fl=smoothstep(0.,.30,k);
 float g=r.x*7.+k*9.+T*2.;rt=vec2(cos(g),sin(g));sd=pow(.5+.5*sin(r.y*50.+T*(3.+r.x*5.)+k*20.),6.);c0=p.xy;gl_Position=vec4(q*2.*vec2(R.y/R.x,1.),0.,1.);}`;
const TF = H + `in vec2 c0;in float fl;flat in vec2 rt;flat in float sd;uniform sampler2D J;uniform float CS,AR,LV,Z;out vec4 O;
void main(){vec2 g=gl_PointCoord-.5;vec4 j=textureLod(J,c0+g*vec2(CS,CS/AR),LV);vec3 m=j.rgb*j.rgb;m=sqrt(1.-exp(-m*1.45));vec4 a=vec4(m*j.a,j.a);
 vec2 e=mat2(rt.x,rt.y,-rt.y,rt.x)*g;float s=smoothstep(.5,.30,abs(e.x)+abs(e.y)),k=max(m.r,max(m.g,m.b));vec3 t=mix(m/(k+.05)*vec3(1.,.86,.62),vec3(1.),.12+.5*sd);vec4 b=vec4(t*(.42+.5*k+1.5*sd),1.)*s;b=min(b,vec4(1.));O=mix(a,b,fl)*Z;}`;
export const SR = { FULL, AIR, GV, GF, JF, TV, TF };

export const JS_S74 = '(function(){"use strict";var SR=' + JSON.stringify(SR).replace(/</g, "\\x3c") + ',JW=' + JSON.stringify(JW74) + `;
var $=function(q){return document.querySelector(q)},A=function(q){return[].slice.call(document.querySelectorAll(q))},box=$(".m74");if(!box)return;
var small=matchMedia("(max-width:760px)").matches,calm=matchMedia("(prefers-reduced-motion:reduce)").matches,Z=small?"m":"d",base=box.getAttribute("data-b"),KS=["icon","duet","tria","sillage","eclipse"],HOLD=6.4,
G=$("#mg74"),pic=$("#mp74"),W=A(".mw74"),B=A(".mb74 a"),N=A(".gn74 b"),T1=$(".mt74"),g=G.getContext("webgl2",{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,powerPreference:"high-performance"}),ok=!!g&&!calm,
at=0,was=-1,t=0,clk=2,X=0,Hp=[9,9],hot=0,lp=[-.2,.16],lt=[-.2,.16],ang=0,va=0,sy=scrollY,seen=true,held=false,raf=0,last=0,Q=1,sum=0,cnt=0,bad=0,said=false,auto=!calm,drawn=false,first=true,flash=0,fired=false,wait_=0,fix=/[?&]q74/.test(location.search),hotT=0;
function picture(k){pic.src=base+"h-"+k+"-"+Z+".webp";pic.style.display=""}
function flat(){ok=false;G.style.display="none";box.classList.add("flat");picture(KS[at]);first=false;try{var x=g&&g.getExtension("WEBGL_lose_context");x&&x.loseContext()}catch(e){}}
/* ---- programs ---- */
var PR={},par=g&&g.getExtension("KHR_parallel_shader_compile");
function prog(n,v,f){var p=PR[n]={p:g.createProgram(),u:{},s:[]};[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]].forEach(function(z){var s=g.createShader(z[0]);g.shaderSource(s,z[1]);g.compileShader(s);g.attachShader(p.p,s);p.s.push(s)});g.linkProgram(p.p)}
function done(){for(var n in PR){var p=PR[n];if(p.ok)continue;if(par&&!g.getProgramParameter(p.p,par.COMPLETION_STATUS_KHR))return false;if(!g.getProgramParameter(p.p,g.LINK_STATUS)){console.error("s74 "+n+" "+p.s.map(function(s){return g.getShaderInfoLog(s)}).join(" "));flat();return false}p.ok=1}return true}
function use(n){var p=PR[n];g.useProgram(p.p);return function(k){return k in p.u?p.u[k]:p.u[k]=g.getUniformLocation(p.p,k)}}
/* ---- a jewel: its picture, and the tiles it breaks into ---- */
var TX={};function jewel(k){var x=TX[k];if(x)return x;x=TX[k]={ok:0};fetch(base+k+"-"+Z+".webp").then(function(r){if(!r.ok)throw r.status;return r.blob()}).then(function(b){return createImageBitmap(b,{premultiplyAlpha:"premultiply",colorSpaceConversion:"none"})}).then(function(i){if(!ok||TX[k]!==x)return i.close();
var d=JW[k],w=small?210:300,h=Math.round(w*i.height/i.width),c=document.createElement("canvas");c.width=w;c.height=h;var y=c.getContext("2d",{willReadFrequently:true});y.drawImage(i,0,0,w,h);var a=y.getImageData(0,0,w,h).data,o=[];for(var r=0;r<h;r++)for(var s=0;s<w;s++)if(a[(r*w+s)*4+3]>12)o.push((s+.5)/w,(r+.5)/h,Math.random(),Math.random());
x.n=o.length/4;x.cs=1/w;x.ar=i.height/i.width;x.v=g.createVertexArray();g.bindVertexArray(x.v);x.b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,x.b);g.bufferData(g.ARRAY_BUFFER,new Float32Array(o),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,0,0);g.bindVertexArray(null);
x.t=g.createTexture();g.bindTexture(g.TEXTURE_2D,x.t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,i);g.generateMipmap(g.TEXTURE_2D);[[g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]].forEach(function(z){g.texParameteri(g.TEXTURE_2D,z[0],z[1])});x.w=i.width;i.close();x.ok=1;kick()}).catch(function(e){x.bad=1});return x}
function free(k){var x=TX[k];if(x&&x.ok){g.deleteTexture(x.t);g.deleteBuffer(x.b);g.deleteVertexArray(x.v);delete TX[k]}}
/* ---- the stones in the air ---- */
var M_=small?58:128,SS=[],IB,VA,DA=new Float32Array(M_*14);function rnd(a,b){return a+Math.random()*(b-a)}
for(var i=0;i<M_;i++){var z=i<(small?4:7)?1:0,q=Math.pow(Math.random(),2.2);SS.push({r:z?rnd(.70,.98):rnd(.56,1.04),th:i*2.39996+rnd(-.2,.2),w:rnd(.75,1.25),y:rnd(-.05,.05)*(z?1.8:1),s:z?(small?rnd(.026,.040):rnd(.030,.050)):.0065+.021*q,wx:rnd(-1,1),wy:rnd(-.62,.62),wz:rnd(-.9,.9),a:rnd(0,6.28),b:rnd(0,6.28),c:rnd(0,6.28),va:rnd(-.7,.7),vb:rnd(-.8,.8),vc:rnd(-.5,.5),ox:0,oy:0})}
function facets(){var o=[],pi=Math.PI;function ring(n,off,deg,sgn,x,z){for(var i=0;i<n;i++){var f=off+i*2*pi/n,a=deg*pi/180,s=Math.sin(a),c=Math.cos(a)*sgn;o.push(s*Math.cos(f),s*Math.sin(f),c,s*x+c*z)}}
o.push(0,0,1,.345);ring(8,0,34.5,1,1,.02);ring(8,pi/8,23,1,.68,.252);ring(8,pi/8,41.5,1,.955,.045);ring(8,0,40.9,-1,1,-.02);ring(8,pi/8,42.3,-1,.955,-.06);return new Float32Array(o)}
var FP=facets();
/* ---- where things lie ---- */
var wide={icon:.66,tria:1.02,sillage:1.10,duet:.92,eclipse:.76},slim={icon:.66,tria:.88,sillage:.90,duet:.84,eclipse:.72};
function pend(k){var d=JW[k],a=G.width/G.height,ph=a<.9,v=ph?Math.min(slim[k]*a,.52):Math.min(wide[k]*.92,a*.60),w=v/d.pw;return{d:d,A:[w,d.ar,d.pc,(d.pend[0]+d.pend[1])/2],D:[0,ph?.105:.085,ang,1.15]}}
function size(){var w=G.clientWidth,h=G.clientHeight;if(!w||!h)return false;var d=Math.min(devicePixelRatio||1,small?2.4:2)*Q;d=Math.min(d,Math.sqrt((small?2.0e6:4.0e6)/(w*h)));var X_=Math.round(w*d),Y=Math.round(h*d);if(G.width!==X_||G.height!==Y){G.width=X_;G.height=Y}return true}
var sm=function(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
function lay(u,p){g.uniform4fv(u("A0"),p.A);g.uniform4fv(u("D0"),p.D)}
function tiles(k,b,zz){var x=TX[k],p=pend(k),u=use("tile"),a=G.width/G.height;g.bindVertexArray(x.v);g.uniform2f(u("R"),G.width,G.height);g.uniform2f(u("Hp"),Hp[0],Hp[1]);g.uniform1f(u("T"),clk);g.uniform1f(u("B"),b);g.uniform1f(u("X"),X);g.uniform1f(u("CS"),x.cs);g.uniform1f(u("AR"),x.ar);g.uniform1f(u("LV"),Math.max(0,Math.log2(x.w/(p.A[0]*G.height))));g.uniform1f(u("Z"),zz);g.uniform4f(u("Q"),1,Math.min(1.45,Math.max(.62,a*.72)),0,0);lay(u,p);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,x.t);g.uniform1i(u("J"),0);g.drawArrays(g.POINTS,0,x.n)}
function whole(k,w){if(w<=0)return;var x=TX[k],p=pend(k),u=use("whole");g.bindVertexArray(null);g.uniform2f(u("R"),G.width,G.height);g.uniform2f(u("lp"),lp[0],lp[1]);g.uniform1f(u("T"),clk);g.uniform1f(u("W"),w);g.uniform1f(u("LW"),Math.log2(x.w));lay(u,p);g.uniform4fv(u("a0"),[].concat.apply([],p.d.ch));var s=[];p.d.st.forEach(function(e,i){s.push(e[0],e[1],i*2.3)});g.uniform3fv(u("st"),s);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,x.t);g.uniform1i(u("J"),0);
var H_=G.height,hw=p.A[0]*H_*.62+H_*.16,cx=G.width/2+p.D[0]*H_,y0=Math.max(0,Math.floor(H_*(.5+p.D[1]-(p.A[1]-p.A[3])*p.A[0]-.17)));g.enable(g.SCISSOR_TEST);g.scissor(Math.max(0,Math.floor(cx-hw)),y0,Math.ceil(hw*2),H_-y0);g.drawArrays(g.TRIANGLES,0,3);g.disable(g.SCISSOR_TEST)}
function stones(front){var u=use("gem"),n=0;SS.forEach(function(s){if((s.Z>0)!==front||n>=M_)return;DA.set([s.X,s.Y,s.R,s.L],n*14);DA.set(s.m,n*14+4);n++});if(!n)return;g.bindVertexArray(VA);g.bindBuffer(g.ARRAY_BUFFER,IB);g.bufferSubData(g.ARRAY_BUFFER,0,DA);g.uniform2f(u("R"),G.width,G.height);g.uniform2f(u("lp"),lp[0],lp[1]);g.uniform1f(u("F"),flash);g.uniform4fv(u("PL"),FP);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,n)}
/* the score: where in the storm we are */
var out=0,inn=1,wd=1,pull=0;
function score(){var s=Math.max(0,Math.min(1,scrollY/(innerHeight*.85)));if(first){inn=1-sm(1.5,3.5,t);wd=1-sm(1.0,2.5,t);pull=sm(1.0,2.3,t)*(1-sm(2.5,4.1,t));out=0}else{out=sm(0,1.25,t);inn=1-sm(.65,2.35,t);wd=0;pull=sm(.1,.95,t)*(1-sm(1.35,3.,t))}var tt=first?2.95:1.95;if(!fired&&t>tt){fired=true;flash=1}return Math.pow(s,1.4)}
function move(dt,sc){var a=G.width/G.height,ex=a<.9?a*1.02:Math.min(a*.52,.92),k=dt/1000,sp=(.11+2.6*pull)*k;SS.forEach(function(s){s.th+=sp*s.w;s.a+=s.va*k*(1+4*pull);s.b+=s.vb*k*(1+4*pull);s.c+=s.vc*k;
var r=s.r*(1-.74*pull)+sc*.9,c=Math.cos(s.th),d=Math.sin(s.th),x=c*r*ex,y=-d*r*.345+c*r*ex*.16+s.y+.045,z=d;if(a<.9){y=-d*r*.31+c*r*ex*.24+s.y+.075}
x+=(s.wx*a*.56-x)*wd;y+=(s.wy*.78-y)*wd;z+=(s.wz-z)*wd;x*=1+sc*.8;y*=1+sc*1.4;
var P=1/(1-.42*z),hx=x*P-lp[0]*.0,hy=y*P,dx=hx-Hp[0],dy=hy-Hp[1],q=Math.sqrt(dx*dx+dy*dy)+.02,f=0;if(hot||X>0){f=X>0?Math.exp(-Math.pow((q-(1-X)*1.4)*4,2))*X*.22:0;var px=hx-lt[0],py=hy-lt[1],pq=Math.sqrt(px*px+py*py)+.02;if(hot&&!small){var e=Math.exp(-pq*pq*26)*.055;s.ox+=(px/pq*e-s.ox)*Math.min(1,k*5);s.oy+=(py/pq*e-s.oy)*Math.min(1,k*5)}}else{s.ox*=1-Math.min(1,k*3);s.oy*=1-Math.min(1,k*3)}
s.X=hx+s.ox+dx/q*f-lp[0]*z*.05;s.Y=hy+s.oy+dy/q*f-lp[1]*z*.04;s.Z=z;s.R=s.s*P*(1+sc*1.2);s.L=(.50+.62*sm(-1,.8,z))*sm(0,.9,clk-2+s.r*.4);
var ca=Math.cos(s.a),sa=Math.sin(s.a),cb=Math.cos(s.b),sb=Math.sin(s.b),cc=Math.cos(s.c),sc_=Math.sin(s.c);s.m=[cb*cc,cb*sc_,-sb,sa*sb*cc-ca*sc_,sa*sb*sc_+ca*cc,sa*cb,ca*sb*cc+sa*sc_,ca*sb*sc_-sa*cc,ca*cb]});SS.sort(function(p,q){return p.Z-q.Z})}
function draw(dt){if(!size())return false;var k=KS[at],sc=score();move(dt,sc);g.viewport(0,0,G.width,G.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);var p=pend(k),u=use("air");g.bindVertexArray(null);g.uniform2f(u("R"),G.width,G.height);g.uniform2f(u("lp"),lp[0],lp[1]);g.uniform2f(u("O0"),p.D[0],p.D[1]);g.uniform1f(u("T"),clk);g.uniform1f(u("F"),flash*flash);g.uniform1f(u("G"),1-inn*.7);g.drawArrays(g.TRIANGLES,0,3);
stones(false);var o=was>=0&&KS[was],b=Math.max(inn,sc);if(o&&out<1&&TX[o]&&TX[o].ok){tiles(o,out,1-sm(.72,1,out));if(out<.03)whole(o,1-out*30)}
if(TX[k].ok&&(first?t>1.3:t>.5)){var br=b>.004||X>.02,al=first?sm(1.3,2.,t):sm(.5,1.,t);if(br)tiles(k,b,al);whole(k,(1-sm(0,.10,b))*(1-sm(0,.12,X)))}
stones(true);return true}
/* ---- words, bar ---- */
function mark(){var k=KS[at];B.forEach(function(b){b.getAttribute("data-j")===k?b.setAttribute("aria-current","true"):b.removeAttribute("aria-current")})}
function say(on){if(on===said)return;said=on;W.forEach(function(w,i){w.classList.toggle("on",on&&i===at)});N.forEach(function(w,i){w.classList.toggle("on",on&&i===at)})}
function go(n){n=(n+KS.length)%KS.length;if(n===at)return;first=false;was=at;at=n;t=0;X=0;fired=false;wait_=0;say(false);if(T1)T1.classList.add("gone");mark();if(ok){if(small)KS.forEach(function(k,i){if(i!==at&&i!==was&&i!==(at+1)%KS.length)free(k)})}else picture(KS[at]);kick()}
function kick(){if(!raf)raf=requestAnimationFrame(tick)}
function tick(now){raf=0;if(!seen||document.hidden){last=0;return}var dt=last?Math.min(50,now-last):16,real=last?now-last:16,s=dt/1000;last=now;
if(ok){if(!PR.gem){prog("gem",SR.GV,SR.GF);prog("air",SR.FULL,SR.AIR);prog("whole",SR.FULL,SR.JF);prog("tile",SR.TV,SR.TF);VA=g.createVertexArray();g.bindVertexArray(VA);IB=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,IB);g.bufferData(g.ARRAY_BUFFER,DA,g.DYNAMIC_DRAW);[[0,4,0],[1,4,16],[2,4,32],[3,1,48]].forEach(function(z){g.enableVertexAttribArray(z[0]);g.vertexAttribPointer(z[0],z[1],g.FLOAT,false,56,z[2]);g.vertexAttribDivisor(z[0],1)});g.bindVertexArray(null)}
var j=jewel(KS[at]);if(!done())return ok?kick():void 0;
/* the storm goes on until the next jewel has come */
if(!j.ok){wait_+=real;if((wait_>9000||j.bad)&&!fix){flat();return kick()}if(t>(first?1.2:.45))t=first?1.2:.45}}
clk+=s;t+=s;if(X>0)X=Math.max(0,X-s/1.8);flash*=Math.exp(-s*1.5);if(flash<.004)flash=0;
var dy=Math.max(-50,Math.min(50,scrollY-sy));sy=scrollY;va+=dy*.000018;va+=-ang*.00003*dt-va*.0017*dt;ang=Math.max(-.06,Math.min(.06,ang+va*dt/16));
for(var i=0;i<2;i++){var to=hot?lt[i]:[-.12+.42*Math.sin(clk*.33),.14+.16*Math.cos(clk*.27)][i]*(small?.7:1);lp[i]+=(to-lp[i])*(1-Math.exp(-dt/(hot?160:700)))}
if(ok&&draw(dt)&&!drawn){drawn=true;box.classList.add("ok")}
if(T1&&first&&t>2.2)T1.classList.add("gone");say(ok?t>(first?3.1:1.75):true);var all=(first?3.6:2.4)+HOLD,b=B[at];if(b)b.lastElementChild.style.setProperty("--w",Math.min(1,t/all).toFixed(3));
if(ok&&t>(small?3.6:2.8))jewel(KS[(at+1)%KS.length]);
if(auto&&!held&&t>=all&&X===0&&performance.now()-hotT>2600)return go(at+1);
if(ok&&!fix&&real<1500&&drawn){sum+=Math.min(real,300);if(++cnt>=14){var av=sum/cnt;sum=cnt=0;if(av>23&&Q>.60)Q=Math.max(.60,Q*(av>45?.7:.84));else if(av>40&&++bad>1)flat()}}
if(ok||auto)kick()}
/* ---- the reader ---- */
function pt(e){var r=G.parentNode.getBoundingClientRect();return[(e.clientX-r.left-r.width/2)/r.height,(r.top+r.height/2-e.clientY)/r.height]}
box.addEventListener("pointermove",function(e){if(e.pointerType==="touch")return;lt=pt(e);hot=1},{passive:true});box.addEventListener("pointerleave",function(){hot=0});
var x0=null,y0=0,mv_=0;$(".ma74").addEventListener("click",function(e){if(mv_||!ok)return;Hp=pt(e);lt=Hp.slice();X=1;hotT=performance.now();if(small){hot=1;clearTimeout(x0&&x0.t);setTimeout(function(){hot=0},1400)}kick()});
box.addEventListener("touchstart",function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY;mv_=0},{passive:true});box.addEventListener("touchend",function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0,v=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(d)>48&&Math.abs(d)>Math.abs(v)*1.5){mv_=1;go(at+(d<0?1:-1));setTimeout(function(){mv_=0},400)}},{passive:true});
B.forEach(function(b,i){b.addEventListener("click",function(e){if(e.metaKey||e.ctrlKey)return;e.preventDefault();e.stopImmediatePropagation();go(i)})});
W.forEach(function(w){var a=w.querySelector("a");if(!a)return;a.addEventListener("pointerenter",function(){held=true});a.addEventListener("pointerleave",function(){held=false});a.addEventListener("focus",function(){held=true});a.addEventListener("blur",function(){held=false})});
var ps=$("#mq74");if(ps)ps.addEventListener("click",function(){auto=!auto;ps.setAttribute("aria-pressed",String(!auto));ps.setAttribute("aria-label",ps.getAttribute(auto?"data-a":"data-b"));kick()});
new IntersectionObserver(function(e){var z=e[e.length-1];seen=z.isIntersecting&&z.intersectionRatio>.04;last=0;kick()},{threshold:[0,.05,.5]}).observe(box);document.addEventListener("visibilitychange",function(){last=0;kick()});
if(!ok){first=false;flat();if(T1)T1.classList.add("gone")}else G.addEventListener("webglcontextlost",function(e){if(!ok)return;e.preventDefault();flat()});
if(fix)window.__m={go:function(k,s){var n=KS.indexOf(k);if(n!==at){was=at;at=n;said=true;say(false);mark();first=false;if(T1)T1.classList.add("gone")}t=s;auto=false;fired=s>3;kick()},st:function(){return{at:KS[at],t:t,drawn:drawn,ok:ok,Q:Q,j:TX[KS[at]]&&TX[KS[at]].ok,n:TX[KS[at]]&&TX[KS[at]].n,err:g&&g.getError()}},t:function(v){t=v},first:function(v){first=true;was=-1;at=0;t=v},ms:function(){var p=new Uint8Array(4),b=1e9;for(var i=0;i<4;i++){var a=performance.now();draw(16);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,p);b=Math.min(b,performance.now()-a)}return Math.round(b)}};
mark();kick()})();`;
