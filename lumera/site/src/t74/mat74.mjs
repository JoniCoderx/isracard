/* six worlds for the home page, each a rare material with a jewel on it: a panther on burgundy, black silk, lapis, liquid gold, malachite and
   mother-of-pearl. The jewels are their photographs; the stones are computed once, offline, and only lit here, so that a phone has little to do.
   One canvas, one world at a time: it opens, says its name, answers the finger, and gives way to the next */
const NOISE = `float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
/* a drape: cloth hung from two shoulders, so its folds are the curves a chain makes */
float fold(float x,float k){float a=.5+.5*sin(x);return pow(a,k);}
/* one side of a fold leans over the other */
float lean(float x,float k){return atan(k*sin(x),1.-k*cos(x));}
float H(vec2 q){
  float t=T*.10+s*.55;
  vec2 w=vec2(n2(q*1.15+vec2(t*.6,-t*.3)),n2(q*1.05+vec2(7.3-t*.4,t*.5)))-.5;
  vec2 w2=vec2(n2(q*2.6+w*2.+vec2(3.1,t*.4)),n2(q*2.4-w*2.+vec2(t*.3,9.7)))-.5;
  float x=q.x+.10+w.x*.55;
  float c=sqrt(x*x+.055)*1.12;                       /* the fall of the drape */
  float u=(q.y-c)+w.y*.62+w2.y*.07;
  float v=q.x*.8+q.y*.35+w2.x*.08;
  float g=.45+.55*n2(vec2(v*1.6,u*1.2+t));
  float h=lean(u*7.2+w.x*3.4+gust*.8,.80)*.085*g;
  h+=lean(-u*15.5+w.y*6.+v*2.7,.72)*.030*(1.25-g);
  h+=lean(u*29.+w2.x*7.+v*5.,.6)*.0085*g;
  h+=fold(u*3.1-v*1.4+1.3,1.2)*.13;
  h+=(n2(q*6.+w2*4.)-.5)*.008;
  return h+.07;}`;
const LIB = `vec2 place(vec2 q,vec4 A,vec4 D){vec2 P=vec2(0.,1.25);q-=P;float c=cos(D.z),z=sin(D.z);q=mat2(c,-z,z,c)*q+P;q-=D.xy;return vec2(q.x,-q.y)/A.x+A.zw;}
/* the chain goes on without end: above its joint it repeats by its own step */
vec2 lace(vec2 u,vec4 a){vec2 x=normalize(a.zw);float L=length(a.zw),t=dot(u-a.xy,x);if(t<0.&&abs(dot(u-a.xy,vec2(x.y,-x.x)))<.05)u+=a.zw*ceil(-t/L);return u;}
vec4 tex(sampler2D J,vec2 u,vec4 A,vec4 a[2],float l){vec2 v=lace(u,a[0]);if(v==u)v=lace(u,a[1]);v.y/=A.y;if(v.x<0.||v.x>1.||v.y<0.||v.y>1.)return vec4(0);return textureLod(J,v,l);}
float star(vec2 d,float z){d=mat2(.966,-.259,.259,.966)*d;float r=length(d);return (.0009/(abs(d.x*d.y)*38.+r*r*1.3+.0011))*smoothstep(z,0.,r)+exp(-r*r*2600.)*.9;}
void jewel(inout vec3 col,vec2 q,sampler2D J,vec4 A,vec4 D,vec4 a[2],vec3 st[7],float LW,vec3 tint,float slope){
  vec2 u=place(q,A,D);if(u.y>A.y+.25||abs(u.x-.5)>.75)return;
  float l=max(0.,LW-log2(A.x*R.y))-.35;
  /* its shadow on the cloth, close and sharp under the metal, wide and soft further off */
  vec2 o=vec2(.020,-.030)/A.x*D.w;float w=0.,k;for(int i=0;i<6;i++){float g=float(i)*1.0472;w+=tex(J,u-vec2(o.x,o.y)*1.+vec2(cos(g),sin(g))*.013,A,a,l+4.2).a;}
  k=tex(J,u-o*.34,A,a,l+2.6).a;float sw=.25+.75*slope;col*=1.-.60*sw*w/6.;col*=1.-.52*sw*k;col+=vec3(.9,.62,.30)*w/6.*.020*(1.-slope);
  vec4 j=tex(J,u,A,a,l);vec3 m=j.rgb;m*=m*(.25+.75*m);/* towards light, not towards pixels */m=mix(j.rgb*j.rgb,m,.35);
  float g=dot(m,vec3(.3,.6,.1));
  /* the light moves over it, and the cloth is reflected in its dark side */
  vec2 e=q-lp*.55;float sp=exp(-dot(e,e)*3.2);
  m*=.80+.48*sp;m+=tint*(1.-g)*.10*j.a;m=mix(m,m*m*1.25+m*.12,.30);
  /* pave: a grain of fire that turns with the piece */
  float f=smoothstep(.62,1.,g);vec2 cl=floor(u*A.x*R.y/3.2);float tw=h1(cl);m+=f*pow(.5+.5*sin(tw*40.+D.z*60.+T*1.1+dot(lp,vec2(9.,7.))),24.)*vec3(1.6,1.5,1.35);
  col=mix(col,m,j.a);
  for(int i=0;i<7;i++){vec2 d=(u-st[i].xy)*A.x;float w=pow(.5+.5*sin(st[i].z+D.z*34.+T*.55+lp.x*5.+lp.y*3.),26.);col+=star(d,.15)*w*vec3(1.,.95,.86)*1.25;}}`;
const HEAD = `#version 300 es
precision highp float;precision highp sampler2D;
uniform vec2 R,lp;uniform float T,P,K,D_,s,gust;uniform vec2 Hp;`;
export const JW74 = {"eclipse":{"ar":0.9617,"ch":[[0.0367,0.1914,0.0368,0.0471],[0.9758,0.0026,-0.0573,0.1111]],"pend":[0.3498,0.9555],"pc":0.4806,"pw":0.6634,"st":[[0.6499,0.769],[0.2965,0.6308],[0.2926,0.7491],[0.3131,0.5065],[0.5653,0.3752],[0.4298,0.8822],[0.4197,0.4078]]},"icon":{"ar":0.8902,"ch":[[0.0183,0.0027,0.0168,0.0346],[0.9781,0.0731,-0.0729,0.1112]],"pend":[0.367,0.8555],"pc":0.495,"pw":0.6292,"st":[[0.4936,0.6686],[0.3646,0.5928],[0.3744,0.7454],[0.7829,0.367],[0.2814,0.6876],[0.6009,0.6256],[0.4985,0.7585]]},"duet":{"ar":0.9182,"ch":[[0.0181,0.003,0.019,0.1119],[0.9821,0.215,-0.0625,0.1096]],"pend":[0.5242,0.9019],"pc":0.4594,"pw":0.7388,"st":[[0.212,0.7014],[0.6196,0.7047],[0.1537,0.6301],[0.5305,0.7908],[0.4242,0.7772],[0.1784,0.7899],[0.6168,0.8569]]},"sillage":{"ar":0.8775,"ch":[[0.0138,0.0027,0.0242,0.0812],[0.9869,0.0027,-0.0189,0.0763]],"pend":[0.7078,0.8691],"pc":0.5142,"pw":0.6473,"st":[[0.5437,0.7756],[0.4035,0.8417],[0.4937,0.8554],[0.2094,0.7269],[0.8051,0.7348],[0.6077,0.7121],[0.2999,0.7933]]},"tria":{"ar":0.9132,"ch":[[0.0299,0.0029,0.0067,0.0684],[0.9734,0.0029,-0.011,0.0628]],"pend":[0.4021,0.9022],"pc":0.4837,"pw":0.8786,"st":[[0.5229,0.711],[0.246,0.8027],[0.4606,0.786],[0.8367,0.6475],[0.7292,0.6556],[0.6325,0.7329],[0.3654,0.7678]]}};
/* the soft pass: the lie of the cloth, or of the gold, at half the size */
const LOW = {
  silk: `out vec4 O;
\${"NOISE"}
\/* where the cloth still lies over the jewel: it is drawn off to the lower corner */
float hem(vec2 q){float e=mix(-1.25,1.75,P*P*(3.-2.*P));return dot(q,normalize(vec2(-.55,.83)))+.10*sin(q.x*3.1+q.y*2.3+P*5.)+.05*sin(q.x*7.3-P*9.)-(e-.35);}
float HH(vec2 q,float c){float h=c>0.?H(q*1.12+vec2(P*.55,-P*.45)):H(q);
 float r=length(q-Hp),w=(1.-K)*1.35;h+=K*K*.030*sin((r-w)*34.)*exp(-pow((r-w)*5.,2.));return h;}
void main(){vec2 q=(gl_FragCoord.xy-.5*R)/R.y;float e=.0026,m=hem(q),c=step(0.,m);float h=HH(q,c),hx=HH(q+vec2(e,0),c)-h,hy=HH(q+vec2(0,e),c)-h;vec3 n=normalize(vec3(-hx/e,-hy/e,1.05)),L=normalize(vec3(lp*1.1-q*.55+vec2(-.35,.62),.78));
 float d=clamp(dot(n,L),0.,1.),nh=clamp(dot(n,normalize(L+vec3(0,0,1))),0.,1.);O=vec4(sqrt(d*(.35+.65*smoothstep(-.02,.30,h))),sqrt(clamp((pow(nh,11.)*.34+pow(nh,70.)*.80)*.8,0.,1.)),h*2.6,clamp(m*1.6+.5,0.,1.));}`,
  gold: `out vec4 O;
\${"NOISE"}
float HG(vec2 q){float t=T*.16;vec2 w=vec2(n2(q*1.3+t),n2(q*1.2+vec2(5.2-t,t*.7)))-.5;vec2 p=q+w*1.05;vec2 v=vec2(n2(p*2.1+vec2(1.7,t*1.3)),n2(p*2.3+vec2(-t,8.1)))-.5;float h=n2(p*1.5+v*1.5+t*.6)*.30+n2(p*3.4+v*1.2-t)*.075;float r=length(q-Hp),k=(1.-K)*1.5;return h+K*K*.034*sin((r-k)*30.)*exp(-pow((r-k)*4.5,2.));}
void main(){vec2 q=(gl_FragCoord.xy-.5*R)/R.y;float e=.004,h=HG(q);vec2 g=vec2(HG(q+vec2(e,0))-h,HG(q+vec2(0,e))-h)/e;O=vec4(g*.18+.5,h*2.,1.);}` };
const V = `float wave(vec2 q,out vec2 o){float r=length(q-Hp)+1e-4,w=(1.-K)*1.6,e=exp(-pow((r-w)*6.5,2.))*K;o=(q-Hp)/r*e;return e;}
float soft(vec2 q,vec2 l,float z){vec2 e=q-l;return exp(-dot(e,e)*z);}
/* a stone's square picture laid so that its heart is under the jewel */
vec2 lay(vec2 q,vec2 c,float z){float a=max(R.x/R.y,1.);return vec2(q.x-c.x,-(q.y-c.y))/(a*z)+.5;}`;
const FIN = `c*=1.-smoothstep(.40,1.25,length(q*vec2(.62,.95)))*.55;c=1.-exp(-c*1.32);c=sqrt(clamp(c,0.,1.));c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)/200.;O=vec4(c,1);`;
const MAIN = {
  vow: `uniform sampler2D C;uniform vec4 B;uniform vec2 crop;out vec4 O;
\${"NOISE"}
\${"LIB"}
\${"V"}
/* a black panther, alive, on burgundy. First only the eyes */
void main(){vec2 q=(gl_FragCoord.xy-.5*R)/R.y;vec2 u=vec2((q.x-B.x)/B.z,1.-(q.y-B.y)/B.w-.5);u.x+=.5;vec3 f=vec3(0);float a=0.;
 vec2 full=vec2(u.x*crop.x+crop.y,u.y);if(u.x>.002&&u.x<.998&&u.y>.002&&u.y<.998){f=texture(C,vec2(u.x,u.y*.6666)).rgb;a=texture(C,vec2(u.x*.5,.6666+u.y*.3333)).r;}
 a=smoothstep(.08,.92,a);f*=f;float l=dot(f,vec3(.33));
 float rise=smoothstep(.28,1.,P),fl=smoothstep(.50,.735,u.y);
 vec2 l0=vec2(B.x+.10*lp.x,.20+B.y+.12*lp.y);float t=T*.05;float sm=n2(q*1.7+vec2(t,-t*2.))*.6+n2(q*3.9+vec2(-t*2.,t*3.)+3.)*.4;
 vec2 w;float wv=wave(q,w);
 float g=soft(q,l0,1.15)*(.62+.75*sm)+soft(q,lp*.7,3.)*.35*D_+wv*.55;vec3 bg=(vec3(.125,.0014,.0095)*g+vec3(.0085,.0004,.0016))*rise;bg*=1.-fl;
 /* the wall is mirrored, dimly, in the black floor */
 bg+=vec3(.016,.0003,.0014)*fl*exp(-(u.y-.70)*9.)*rise*(.5+sm);
 float keep=max(a,max(fl,smoothstep(.0035,.02,l)));vec3 c=bg*(1.-a);
 float at=texture(C,vec2(clamp(u.x*.5+.0016,0.,.499),.6666+clamp(u.y-.0045,0.,1.)*.3333)).r,rim=clamp(a-at,0.,1.);
 vec3 fur=f*keep*(1.1+.9*soft(q,lp*.6,2.6)*D_+wv*2.2);c+=fur*mix(.0,1.,smoothstep(.34,.95,P))+rim*a*vec3(.42,.010,.040)*rise*(1.-fl)*.55;
 vec2 e1=(full-vec2(.4552,.2167))*vec2(1.778,1.),e2=(full-vec2(.5437,.2167))*vec2(1.778,1.);float ey=exp(-dot(e1,e1)*2600.)+exp(-dot(e2,e2)*2600.),op=smoothstep(.04,.20,P);
 c+=f*ey*op*(1.6+2.4*K)*vec3(1.25,.95,.55)+vec3(.55,.20,.03)*(exp(-dot(e1,e1)*300.)+exp(-dot(e2,e2)*300.))*op*.035*(1.+3.*K);
 for(int i=0;i<4;i++){vec2 p=vec2(i==0?.482:i==1?.523:i==2?.497:.512,i==0?.560:i==1?.640:i==2?.735:.505),d=(full-p)*vec2(1.778,1.)*B.w;d.y=-d.y;float w=pow(.5+.5*sin(float(i)*2.1+T*.9+lp.x*6.),22.);c+=star(d,.15)*w*vec3(1.,.95,.88)*rise;}
 vec2 dq=q*vec2(26.)+vec2(T*.22,-T*.33),id=floor(dq);float h=h1(id);if(h>.94){vec2 o=fract(dq)-.5;c+=vec3(1.,.32,.22)*exp(-dot(o,o)*90.)*(h-.94)*2.4*rise*(.5+.5*sin(T*1.4+h*90.))*(1.-a);}
 c=1.-exp(-c*1.5);c=sqrt(clamp(c,0.,1.));c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)/200.;O=vec4(c,1);}`,
  icon: `uniform sampler2D C,J0;uniform vec4 A0,D0,a0[2];uniform vec3 st0[7];uniform float r0;out vec4 O;
\${"NOISE"}
\${"LIB"}
void main(){vec2 q=(gl_FragCoord.xy-.5*R)/R.y;vec4 z=texture(C,gl_FragCoord.xy/R);float d=z.r*z.r,sh=z.g*z.g,m=(z.a-.5)/1.6;vec3 c=vec3(.0012)+vec3(1.,.96,.92)*(d*d*.013+pow(sh,1.35)*.62);
 float on=smoothstep(.004,-.004,m);if(on>0.){vec3 b=c;jewel(b,q,J0,A0,D0,a0,st0,r0,vec3(.02),1.);b*=1.-.75*exp(min(0.,m)*14.)*step(m,0.);c=mix(c,b,on);}
 c+=vec3(1.,.95,.9)*exp(-pow((m-.012)*85.,2.))*.10*step(.002,1.-P);
 \${"FIN"}}`,
  duet: `uniform sampler2D C,J0;uniform vec4 A0,D0,a0[2];uniform vec3 st0[7];uniform float r0;out vec4 O;
\${"NOISE"}
\${"LIB"}
\${"V"}
/* lapis: at first only its grains of gold, like a night sky; then the light finds the stone */
void main(){vec2 q=(gl_FragCoord.xy-.5*R)/R.y,w;float wv=wave(q,w);vec2 u=lay(q-w*.05,D0.xy,1.02);vec4 x=texture(C,u);vec3 b=x.rgb*x.rgb;float py=clamp((x.a-.505)*2.02,0.,1.);
 float dist=length(q-D0.xy),li=smoothstep(.30,1.,P),o=smoothstep(dist*.75-.25,dist*.75+.35,li*1.6);
 float lg=.34+1.15*soft(q,lp*.62,1.9);vec3 c=b*(1.-py)*lg*o*1.25;
 vec2 id=floor(u*420.);float h=h1(id),tw=pow(.5+.5*sin(h*50.+T*(.5+h)+dot(lp,vec2(11.,8.))),7.);c+=py*vec3(1.,.70,.30)*(b.r*.9+.10)*(.25+lg*.6+tw*2.6+wv*5.)*smoothstep(0.,.16,P);
 c+=vec3(.02,.06,.30)*wv*.5;c+=vec3(.75,.85,1.)*exp(-pow((q.x*.78+q.y*.62-mix(-1.6,.42,li)-lp.x*.2)*3.2,2.))*.030*o;
 float on=smoothstep(.42,.86,P);if(on>0.){vec3 j=c;jewel(j,q,J0,A0,D0,a0,st0,r0,vec3(.02,.05,.25),1.);c=mix(c,j,on);}
 \${"FIN"}}`,
  tria: `uniform sampler2D C,J0;uniform vec4 A0,D0,a0[2];uniform vec3 st0[7];uniform float r0;out vec4 O;
\${"NOISE"}
\${"LIB"}
/* gold before it is a jewel: the piece rises out of the melt */
vec3 env(vec3 r){float a=smoothstep(-.25,.95,r.y+.35*r.x),b=smoothstep(.10,.0,abs(r.x*1.3-r.y*.8-.42+lp.x*.4)-.10),k=smoothstep(.07,.0,abs(r.y+.38+lp.y*.3)-.045),h=smoothstep(.05,.0,abs(r.x*.9+r.y*1.2-1.02)-.03);
 vec3 c=mix(vec3(.050,.0115,.0008),vec3(.98,.40,.045),a*sqrt(a));return c+vec3(1.7,1.02,.36)*b*.95+vec3(1.1,.48,.09)*k*.55+vec3(1.9,1.35,.70)*h*.8;}
void main(){vec2 q=(gl_FragCoord.xy-.5*R)/R.y;vec4 z=texture(C,gl_FragCoord.xy/R);vec2 g=(z.xy-.5)/.18;vec3 n=normalize(vec3(-g,.95)),r=reflect(vec3(q*.35,-1.),n);vec3 c=env(r)*(.50+.55*z.z)*smoothstep(-.1,.35,P);
 vec2 u=place(q,A0,D0);float lv=smoothstep(.30,1.,P)*1.9-.35,m=lv-(z.z*.8+length((q-D0.xy)*vec2(.8,1.4))*.9),on=smoothstep(-.03,.03,m);
 if(on>0.){vec3 j=c;jewel(j,q,J0,A0,D0,a0,st0,r0,vec3(.55,.24,.05),1.);c=mix(c,j,on);}
 float al=tex(J0,u,A0,a0,2.).a;c+=vec3(1.,.72,.3)*exp(-m*m*900.)*al*.9*step(P,.99);
 \${"FIN"}}`,
  sillage: `uniform sampler2D C,J0;uniform vec4 A0,D0,a0[2];uniform vec3 st0[7];uniform float r0;out vec4 O;
\${"NOISE"}
\${"LIB"}
\${"V"}
/* malachite: it is still flowing, ring after ring, and then it is stone */
void main(){vec2 q=(gl_FragCoord.xy-.5*R)/R.y,w;float wv=wave(q,w);float f=1.-smoothstep(.0,.92,P);vec2 u=lay(q-w*.085,D0.xy,1.0);u+=vec2(-.145,.02);
 vec2 fl=vec2(sin(u.y*9.+T*.7+sin(u.x*7.)),cos(u.x*8.-T*.6+sin(u.y*6.)));u+=fl*.075*f*f;vec2 cc=vec2(.355,.52);u=cc+(u-cc)*(1.-.35*f);
 vec4 x=texture(C,u);vec3 b=x.rgb*x.rgb;float dist=length(q-D0.xy),o=smoothstep(dist*.8-.2,dist*.8+.3,P*1.9);
 float lg=.40+1.05*soft(q,lp*.62,1.8);vec3 c=b*lg*o*1.18;c*=1.+wv*1.4;
 /* the polish: a long window slides over it */
 float s0=q.x*.80+q.y*.60-mix(-1.7,.46,smoothstep(.2,1.,P))-lp.x*.25;c+=vec3(.86,1.,.93)*(exp(-pow(s0*3.,2.))*.040+exp(-pow((s0-.34)*9.,2.))*.022)*o;
 float on=smoothstep(.46,.88,P);if(on>0.){vec3 j=c;jewel(j,q,J0,A0,D0,a0,st0,r0,vec3(.01,.12,.07),1.);c=mix(c,j,on);}
 \${"FIN"}}`,
  eclipse: `uniform sampler2D C,J0;uniform vec4 A0,D0,a0[2];uniform vec3 st0[7];uniform float r0;out vec4 O;
\${"NOISE"}
\${"LIB"}
\${"V"}
/* mother-of-pearl: the colour is not in it but in the angle, so it moves with whoever looks */
void main(){vec2 q=(gl_FragCoord.xy-.5*R)/R.y,w;float wv=wave(q,w);vec2 u=lay(q-w*.03,D0.xy,1.0);float h=texture(C,u).r,e=.012;vec2 g=vec2(texture(C,u+vec2(e,0)).r-texture(C,u-vec2(e,0)).r,texture(C,u+vec2(0,e)).r-texture(C,u-vec2(0,e)).r)/(2.*e);
 vec3 n=normalize(vec3(-g*.13,1.));float an=dot(q-lp*.9,vec2(.7,.5)),ph=h*5.2+an*1.5+dot(n.xy,vec2(1.,.7))*.55+T*.06+wv*2.6-(1.-P)*3.;
 vec3 ir=.5+.5*cos(6.28318*(ph*.42+vec3(0.,.33,.67)));vec3 b=mix(vec3(.70,.60,.585),vec3(.90,.845,.835),h)+(ir-.5)*vec3(.115,.100,.150)*(.5+.8*soft(q,lp*.6,1.5)+wv*1.6);
 float d=.52+.62*soft(q,lp*.65,1.35)+dot(n.xy,normalize(vec2(-.5,.7)))*.55;float dist=length(q-D0.xy),o=smoothstep(dist*.7-.35,dist*.7+.35,P*1.8);
 vec3 c=b*b*d*o*.92;c+=vec3(1.,.96,.93)*pow(clamp(dot(normalize(vec3(lp*.8-q*.7+vec2(-.2,.45),1.)),n),0.,1.),26.)*.16*o;
 float on=smoothstep(.40,.84,P);if(on>0.){vec3 j=c;jewel(j,q,J0,A0,D0,a0,st0,r0,vec3(.4,.34,.33),1.);c=mix(c,j,on);}
 \${"FIN"}}` };
const fill = (t, m) => HEAD + "\n" + t.replace(/\$\{"(\w+)"\}/g, (_, k) => m[k]);
export const GL74 = (() => { const lib = LIB.replace(/^/, ""), m = { NOISE, LIB: lib, V, FIN }, o = { LOW: {}, MAIN: {} };
  for (const k in LOW) o.LOW[k] = fill(LOW[k], m).replace(/\$\{"(\w+)"\}/g, ""); for (const k in MAIN) o.MAIN[k] = fill(MAIN[k], m); return o; })();

/* runs in the page */
export const JS_M74 = '(function(){"use strict";var GL_=' + JSON.stringify(GL74).replace(/</g, "\\x3c") + ',JW=' + JSON.stringify(JW74) + `;
var $=function(q){return document.querySelector(q)},A=function(q){return[].slice.call(document.querySelectorAll(q))},box=$(".m74");if(!box)return;
var small=matchMedia("(max-width:760px)").matches,calm=matchMedia("(prefers-reduced-motion:reduce)").matches,Z=small?"m":"d",base=box.getAttribute("data-b"),
KS=["vow","icon","duet","tria","sillage","eclipse"],TEX={duet:"lapis-"+Z,sillage:"malachite-"+Z,eclipse:"pearl"},INTRO={vow:4.2,icon:3.6,duet:3.6,tria:4.2,sillage:3.8,eclipse:3.2},HOLD=5.4,
G=$("#mg74"),still=$("#ms74"),pic=$("#mp74"),W=A(".mw74"),B=A(".mb74 a"),T1=$(".mt74"),
g=G.getContext("webgl2",{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:"high-performance"}),ok=!!g,
at=0,t=0,clk=3,K=0,Hp=[9,9],hot=0,lp=[-.2,.16],lt=[-.2,.16],ang=0,va=0,sy=scrollY,seen=true,held=false,raf=0,last=0,Q=1,sum=0,cnt=0,bad=0,said=false,auto=!calm,drawn=false,fix=/[?&]q74/.test(location.search);
/* ---- without the drawing: the last moment of each world, as a picture ---- */
function picture(k){var s=pic.parentNode.querySelector("source");if(s)s.remove();pic.src=base+"s-"+k+"-"+Z+".webp"}
function flat(){if(!ok)return;ok=false;G.style.display="none";pic.style.display="";picture(KS[at]);try{var x=g.getExtension("WEBGL_lose_context");x&&x.loseContext()}catch(e){}}
/* ---- programs, made one at a time, the next one while this one plays ---- */
var VS="#version 300 es\\nvoid main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0,1);}",PR={},par=g&&g.getExtension("KHR_parallel_shader_compile"),hf=g&&(g.getExtension("EXT_color_buffer_float")||g.getExtension("EXT_color_buffer_half_float"));
function prog(id,fs){var p=PR[id];if(p)return p;p=PR[id]={p:g.createProgram(),u:{},ok:0};[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,fs]].forEach(function(z){var s=g.createShader(z[0]);g.shaderSource(s,z[1]);g.compileShader(s);g.attachShader(p.p,s);p.s=s});g.linkProgram(p.p);return p}
function done(p){if(p.ok)return true;if(par&&!g.getProgramParameter(p.p,par.COMPLETION_STATUS_KHR))return false;if(!g.getProgramParameter(p.p,g.LINK_STATUS)){console.error("m74 "+g.getShaderInfoLog(p.s));flat();return false}p.ok=1;return true}
function u(p,n){return n in p.u?p.u[n]:p.u[n]=g.getUniformLocation(p.p,n)}
var TX={};function tex(n,pm){var x=TX[n];if(x)return x;x=TX[n]={ok:0,w:1};fetch(base+n+".webp").then(function(r){if(!r.ok)throw r.status;return r.blob()}).then(function(b){return createImageBitmap(b,{premultiplyAlpha:pm?"premultiply":"none",colorSpaceConversion:"none"})}).then(function(i){if(!ok||TX[n]!==x)return i.close();x.t=g.createTexture();g.activeTexture(g.TEXTURE5);g.bindTexture(g.TEXTURE_2D,x.t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!pm);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,i);g.generateMipmap(g.TEXTURE_2D);par2(g.LINEAR_MIPMAP_LINEAR,!pm);x.w=i.width;i.close();x.ok=1;kick()}).catch(function(e){x.bad=1});return x}
function par2(m,mir){g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,m);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);var w_=mir?g.MIRRORED_REPEAT:g.CLAMP_TO_EDGE;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,w_);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,w_)}
function free(k){[k+"-"+Z,TEX[k]].forEach(function(n){var x=n&&TX[n];if(x&&x.t){g.deleteTexture(x.t)}delete TX[n]})}
/* the panther is a film with its own outline under it */
var V=null,vt=null,vn=-1;function film(){if(V)return V;V=document.createElement("video");V.muted=V.playsInline=V.loop=true;V.setAttribute("muted","");V.setAttribute("playsinline","");V.preload="auto";V.src=base+"panther-"+Z+".mp4";V.style.cssText="position:absolute;width:2px;height:2px;opacity:.01;pointer-events:none;left:0;top:0";box.appendChild(V);V.addEventListener("loadeddata",kick);return V}
function ready(k){prog("m-"+k,GL_.MAIN[k]);var l=k==="icon"?"silk":k==="tria"?"gold":0;if(l)prog("l-"+l,GL_.LOW[l]);var r=done(PR["m-"+k])&&(!l||done(PR["l-"+l]));if(k==="vow"){film();return r&&V.readyState>=2}var j=tex(k+"-"+Z,1),s=TEX[k]?tex(TEX[k],0):null;return r&&j.ok&&(!s||s.ok)}
/* ---- where things lie ---- */
var wide={icon:.60,tria:.98,sillage:1.06,duet:.86,eclipse:.72},slim={icon:.74,tria:.90,sillage:.92,duet:.88,eclipse:.76};
function pend(k){var d=JW[k],a=G.width/G.height,ph=a<.9,v=ph?Math.min(slim[k]*a,.52):Math.min(wide[k],a*.46),w=v/d.pw;return{d:d,A:[w,d.ar,d.pc,(d.pend[0]+d.pend[1])/2],D:[ph?0:-Math.min(a*.135,.30),ph?.165:.015,ang,1.15]}}
var lo={w:0,h:0,f:null,t:null};
function size(){var w=G.clientWidth,h=G.clientHeight;if(!w||!h)return false;var d=Math.min(devicePixelRatio||1,small?2.4:2)*Q,m=small?2.1e6:4.2e6;d=Math.min(d,Math.sqrt(m/(w*h)));var X=Math.round(w*d),Y=Math.round(h*d);if(G.width!==X||G.height!==Y){G.width=X;G.height=Y}return true}
function common(p,X,Y,P){g.useProgram(p.p);g.uniform2f(u(p,"R"),X,Y);g.uniform2f(u(p,"lp"),lp[0],lp[1]);g.uniform1f(u(p,"T"),clk);g.uniform1f(u(p,"P"),P);g.uniform1f(u(p,"K"),K);g.uniform1f(u(p,"D_"),1);g.uniform1f(u(p,"s"),.35);g.uniform1f(u(p,"gust"),ang*3);g.uniform2f(u(p,"Hp"),Hp[0],Hp[1])}
function jewel(p,k,q,un){var x=TX[k+"-"+Z];g.uniform4fv(u(p,"A0"),q.A);g.uniform4fv(u(p,"D0"),q.D);g.uniform4fv(u(p,"a0"),[].concat.apply([],q.d.ch));var s=[];q.d.st.forEach(function(e,i){s.push(e[0],e[1],i*2.3)});var l=u(p,"st0");if(l)g.uniform3fv(l,s);l=u(p,"r0");if(l)g.uniform1f(l,Math.log2(x.w));g.activeTexture(g.TEXTURE0+un);g.bindTexture(g.TEXTURE_2D,x.t);g.uniform1i(u(p,"J0"),un)}
function draw(k){if(!size())return false;var X=G.width,Y=G.height,P=calm?1:Math.min(1,t/INTRO[k]),p=PR["m-"+k],l=k==="icon"?"silk":k==="tria"?"gold":0,q=k==="vow"?null:pend(k);g.disable(g.BLEND);
if(l){var w=X>>1,h=Y>>1,z=PR["l-"+l];if(lo.w!==w||lo.h!==h){if(lo.t)g.deleteTexture(lo.t);lo.t=g.createTexture();lo.f=lo.f||g.createFramebuffer();lo.w=w;lo.h=h;g.activeTexture(g.TEXTURE4);g.bindTexture(g.TEXTURE_2D,lo.t);if(hf)g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,w,h,0,g.RGBA,g.HALF_FLOAT,null);else g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);par2(g.LINEAR);g.bindFramebuffer(g.FRAMEBUFFER,lo.f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,lo.t,0)}
g.activeTexture(g.TEXTURE4);g.bindTexture(g.TEXTURE_2D,null);g.bindFramebuffer(g.FRAMEBUFFER,lo.f);g.viewport(0,0,w,h);common(z,w,h,P);g.drawArrays(g.TRIANGLES,0,3);g.bindFramebuffer(g.FRAMEBUFFER,null)}
g.viewport(0,0,X,Y);common(p,X,Y,P);
if(k==="vow"){var a=X/Y,ph=a<.9;if(!vt){vt=g.createTexture();g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,vt);par2(g.LINEAR)}if(V.currentTime!==vn){vn=V.currentTime;g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,vt);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,V)}
var H=ph?a/.585:Math.max(1.03,Math.min(1.16,a/1.95)),ww=H*(small?900/1080:1920/1080);g.uniform4f(u(p,"B"),ph?0:-Math.min(a*.135,.30),ph?.135:-.02,ww,H);g.uniform2f(u(p,"crop"),small?.46875:1,small?.26354:0);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,vt);g.uniform1i(u(p,"C"),1)}
else{jewel(p,k,q,0);var s=l?lo.t:TX[TEX[k]].t;g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,s);g.uniform1i(u(p,"C"),1)}
g.drawArrays(g.TRIANGLES,0,3);return true}
/* ---- words, bar ---- */
function mark(){var k=KS[at];B.forEach(function(b){b.getAttribute("data-j")===k?b.setAttribute("aria-current","true"):b.removeAttribute("aria-current")})}
function say(on){if(on===said)return;said=on;W.forEach(function(w,i){w.classList.toggle("on",on&&i===at)});box.classList.toggle("say",on);if(on&&T1)T1.classList.add("gone")}
var wait_=0;function go(n){n=(n+KS.length)%KS.length;if(n===at)return;
/* what is on the screen is kept for a moment, and drawn aside like a curtain */
if(ok&&drawn&&still.animate&&!calm&&seen&&draw(KS[at])){still.width=G.width;still.height=G.height;still.getContext("2d",{alpha:false}).drawImage(G,0,0);still.style.display="";var a=still.animate([{clipPath:"polygon(-30% -5%,130% -5%,100% 105%,-60% 105%)"},{clipPath:"polygon(-30% -5%,-30% -5%,-60% 105%,-60% 105%)"}],{duration:1050,easing:"cubic-bezier(.65,0,.2,1)"});a.onfinish=a.oncancel=function(){still.style.display="none";still.width=still.height=1}}
var old=KS[at];at=n;t=0;K=0;drawn=false;wait_=0;say(false);if(T1)T1.classList.add("gone");mark();if(ok){if(small)KS.forEach(function(k,i){if(i!==at&&i!==(at+1)%KS.length&&k!==old)free(k)})}else picture(KS[at]);if(V)KS[at]==="vow"?V.play().catch(function(){}):V.pause();kick()}
function kick(){if(!raf)raf=requestAnimationFrame(tick)}
function tick(now){raf=0;if(!seen||document.hidden){last=0;if(V)V.pause();return}var dt=last?Math.min(60,now-last):16,real=last?now-last:16;last=now;var k=KS[at],r=ok?ready(k):true,s=dt/1000;
if(!r&&ok){wait_+=real;if(wait_>9000&&!fix){flat();r=true}}
if(r){if(k==="vow"&&V&&V.paused&&ok)V.play().catch(function(){});
clk+=s;t+=s;if(K>0)K=Math.max(0,K-s/1.7);
var dy=Math.max(-50,Math.min(50,scrollY-sy));sy=scrollY;va+=dy*.000018;va+=-ang*.00003*dt-va*.0017*dt;ang=Math.max(-.06,Math.min(.06,ang+va*dt/16));
var P=Math.min(1,t/INTRO[k]);for(var i=0;i<2;i++){var to=hot?lt[i]:[-.12+.42*Math.sin(clk*.33),.14+.16*Math.cos(clk*.27)][i]*(small?.7:1);lp[i]+=(to-lp[i])*(1-Math.exp(-dt/(hot?160:700)))}
if(ok&&draw(k)&&!drawn){drawn=true;if(pic.style.display!=="none"){pic.style.display="none"}box.classList.add("ok")}
say(P>=(k==="vow"&&T1&&!T1.classList.contains("gone")?.9:.66)||!ok);var all=INTRO[k]+HOLD,b=B[at];if(b)b.lastElementChild.style.setProperty("--w",Math.min(1,t/all).toFixed(3));
/* what comes next is brought while this one plays */
if(ok&&t>1.6&&!(small&&t<2.6))ready(KS[(at+1)%KS.length]);
if(auto&&!held&&t>=all&&K===0&&!hot_()){go(at+1);return}
if(ok&&!fix&&real<1500){sum+=Math.min(real,300);if(++cnt>=(bad?16:12)){var av=sum/cnt;sum=cnt=0;if(av>23&&Q>.66)Q=Math.max(.66,Q*(av>45?.7:.84));else if(av>36&&++bad>1)flat()}}}
kick()}
var hotT=0;function hot_(){return performance.now()-hotT<2600}
/* ---- the reader ---- */
function pt(e){var r=G.parentNode.getBoundingClientRect();return[(e.clientX-r.left-r.width/2)/r.height,(r.top+r.height/2-e.clientY)/r.height]}
box.addEventListener("pointermove",function(e){if(e.pointerType==="touch")return;lt=pt(e);hot=1},{passive:true});box.addEventListener("pointerleave",function(){hot=0});
function press(e){if(e.target.closest("a,button"))return;Hp=pt(e);lt=Hp.slice();K=1;hotT=performance.now();if(e.pointerType==="touch"||small){hot=1;clearTimeout(press.t);press.t=setTimeout(function(){hot=0},1400)}kick()}
var x0=null,y0=0,mv_=0;$(".ma74").addEventListener("click",function(e){if(!mv_)press(e)});
box.addEventListener("touchstart",function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY;mv_=0},{passive:true});box.addEventListener("touchend",function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0,v=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(d)>48&&Math.abs(d)>Math.abs(v)*1.5){mv_=1;go(at+(d<0?1:-1));setTimeout(function(){mv_=0},400)}},{passive:true});
B.forEach(function(b,i){b.addEventListener("click",function(e){if(e.metaKey||e.ctrlKey)return;e.preventDefault();e.stopImmediatePropagation();go(i)})});
W.forEach(function(w){var a=w.querySelector("a");if(!a)return;a.addEventListener("pointerenter",function(){held=true});a.addEventListener("pointerleave",function(){held=false});a.addEventListener("focus",function(){held=true});a.addEventListener("blur",function(){held=false})});
var ps=$("#mq74");if(ps)ps.addEventListener("click",function(){auto=!auto;ps.setAttribute("aria-pressed",String(!auto));ps.setAttribute("aria-label",ps.getAttribute(auto?"data-a":"data-b"));kick()});
new IntersectionObserver(function(e){var z=e[e.length-1];seen=z.isIntersecting&&z.intersectionRatio>.06;last=0;kick()},{threshold:[0,.07,.5]}).observe(box);document.addEventListener("visibilitychange",function(){last=0;kick()});
if(!g){G.style.display="none";picture("vow")}else G.addEventListener("webglcontextlost",function(e){e.preventDefault();ok=false;G.style.display="none";pic.style.display="";picture(KS[at])});
if(fix)window.__m={go:function(k,s){var n=KS.indexOf(k);if(n!==at){still.animate=null;said=true;at=n;say(false);drawn=false;mark();if(T1)T1.classList.add("gone")}t=s;auto=false;kick()},st:function(){return{at:KS[at],t:t,drawn:drawn,ok:ok,Q:Q,err:g&&g.getError()}},t:function(v){t=v},ms:function(k){var p=new Uint8Array(4),b=1e9;for(var i=0;i<5;i++){var a=performance.now();draw(k);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,p);b=Math.min(b,performance.now()-a)}return Math.round(b)}};
mark();kick()})();`;
