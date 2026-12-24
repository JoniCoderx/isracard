/* five worlds, computed on the reader's own graphics chip at the screen's own resolution. The piece is its photograph */
export const HEAD = `#version 300 es
precision highp float;precision highp sampler2D;
uniform vec2 R,V;uniform float p,T,M,C;uniform sampler2D J,P,P2,Q1,Q2,FW,B0,B1;uniform float fr,K;uniform vec3 H;uniform vec4 fw;
/* each world is drawn in two goes. LOW: everything soft (haze, corona, currents, the lie of the sand) on a small sheet. Then the
   screen itself, at its full sharpness: the piece, the grains, the lines */
#ifdef LOW
layout(location=0) out vec4 O;layout(location=1) out vec4 O1;
#else
out vec4 O;
#endif
#define sm(a,b,x) smoothstep(a,b,x)
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float n2(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 q){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(q);q=mat2(1.6,1.2,-1.2,1.6)*q+7.;a*=.5;}return s;}
/* the photograph: A its own centre, c where that is on the stage, S its size in stage heights */
vec2 uvj(vec2 q,vec2 c,vec2 A,float S){return A+vec2(q.x-c.x,c.y-q.y)/S;}
/* the piece hangs: it comes nearer and swings on its chain, less and less, until it is still */
vec2 hang(vec2 q,vec2 c,float a){float t=a*sin(p*8.+.9)*pow(1.-p,1.35),k=1.;vec2 v=c+vec2(0.,.95);q=c+(q-c)*k;float C=cos(t),N_=sin(t);q-=v;return v+vec2(C*q.x+N_*q.y,C*q.y-N_*q.x);}
vec4 jw(vec2 u,float b){u=(u*2048.+vec2(300,600))/2648.;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0);vec4 t=texture(J,u,b);t.rgb/=max(t.a,.004);return t;}
/* the camera begins inside the stone and draws back, slowly, until the whole piece and its world are there */
float zE=.80;float zm(){float e=1.-sm(0.,zE,C);return 1.+mix(2.1,1.7,M)*e*e*(.55+.45*e);}
vec2 cam(vec2 q,vec2 F){float Z=zm(),k=clamp((Z-1.)/1.7,0.,1.);k=k*k*(3.-2.*k);vec2 P=mix(F,vec2(mix(-.10*min(R.x/R.y,2.15),0.,M),mix(0.,.10,M)),k);return F+(q-P)/Z;}
/* what is away from the point in focus is a little soft, as with a real lens close to its subject */
float dof(vec2 q,vec2 F){return -.5+min(2.3,max(0.,length(q-F)*zm()-.34)*2.6)*clamp((zm()-1.)*1.1,0.,1.);}
/* close up, the world behind is only soft lights in the dark */
float near_(){return clamp((zm()-1.)*1.05,0.,1.);}
vec3 bokeh(vec3 c,vec2 q,vec3 t){float n=near_();if(n<.002)return c;vec3 a=vec3(0);float W=R.x/R.y;for(int i=0;i<9;i++){float k=float(i),z=.4+h1(k+2.)*.9;vec2 o=vec2((h1(k)-.5)*(W+.2),(h1(k+31.)-.5)*1.1)+vec2(.10*sin(T*.07*z+k),-C*.55*z+.12);float ra=(.10+.20*h1(k+5.)),d=length(q-o);a+=t*mix(vec3(1),vec3(1.2,.95,.75),h1(k+9.))*exp(-d*d/(ra*ra)*2.6)*(.10+.34*h1(k+17.))*(.75+.25*sin(T*.5+k*2.));}return c*mix(1.,.30,n)+a*n;}
/* the fire: here and there one real facet, brighter than its neighbours, answers the light and splits it */
vec3 fire(vec2 u,float ph,float s){vec4 t=jw(u,1.),b=jw(u,4.6);float L=dot(t.rgb,vec3(.33)),B=dot(b.rgb,vec3(.33)),a=max(t.r,max(t.g,t.b))-min(t.r,min(t.g,t.b)),g=sm(.16,.05,a)*sm(.05,.24,L-B)*sm(.30,.60,L)*t.a;if(g<.004)return vec3(0);vec3 o=vec3(0);vec2 x=u*46.,id=floor(x),f=fract(x);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 k=vec2(i,j),c=id+k;float h=h2(c+3.);if(h<.62)continue;vec2 r=k+vec2(h2(c+17.),h2(c+29.))-f;float w=pow(max(sin(ph*.5+h*97.),0.),10.);float an=h2(c+41.)*6.28,v=dot(r,vec2(cos(an),sin(an)));o+=mix(vec3(1.),clamp(vec3(.7+v*1.3,.95-abs(v)*.9,.75-v*1.3),0.,1.3),.62)*w*exp(-dot(r,r)*3.2);}return o*g*s*.85;}
float hand(vec2 q){return H.z*exp(-dot(q-H.xy,q-H.xy)*11.);}
/* a clean star of light */
float star(vec2 d,float s){d/=s;float r=length(d);return exp(-r*r*9.)*1.2+.05/(.05+r*r*14.)*exp(-r*1.6)+(exp(-abs(d.y)*46.)*exp(-abs(d.x)*2.6)+exp(-abs(d.x)*46.)*exp(-abs(d.y)*3.4))*.55;}
vec3 tone(vec3 c){c=max(c,0.);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(c,vec3(1./2.2));}
vec3 lay(vec3 c,vec4 j,vec3 l,vec3 g){c=tone(c);vec3 k=j.rgb;k=mix(k,k*k*(3.-2.*k),.45);return mix(c,k*pow(max(l,0.),vec3(.4545))+g,j.a);}
vec3 scr(vec3 c,vec3 a){a=max(a,0.);return c+a*(1.-min(c,1.)*.75);}
void fin(vec3 c,vec2 f){c+=(h2(f+fract(T)*7.)+h2(f+3.7)-1.)/255.;O=vec4(c,1);}
`;
/* DUET: the plunge. The piece falls into still water and the water throws up its crown: that moment is a true fluid, solved and
   traced in 3D (tools/dive), sampled here frame by frame. The piece itself is always the photograph, live. Then the lens goes under after it */
export const DUET = `
const vec2 A=vec2(.487,.53);
vec3 sky(vec2 q,vec2 c){float g=exp(-pow(length((q-c-vec2(0,.02))*vec2(.62,1.)),2.)*3.4);return vec3(.0010,.0022,.0052)+vec3(.0055,.0165,.0400)*g+vec3(.020,.048,.090)*pow(g,4.)*.55;}
/* the net of light that water throws on what is under it */
float net(vec2 u,float t){vec2 a=mod(u*6.28318,6.28318)-250.,i=a;float c=1.;for(int n=0;n<4;n++){float k=t*(1.-3.5/float(n+1));i=a+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x));c+=1./length(vec2(a.x*.005/sin(i.x+k),a.y*.005/cos(i.y+k)));}c=1.17-pow(c/4.,1.4);return clamp(pow(abs(c),8.),0.,1.6);}
/* where the piece is above the water, in the fluid's own measure, at frame f */
float zc(float f){float t=(max(f,4.)-8.)*.0125;return t<0.?.36-9.5*t:.36-1.4567*(1.-exp(-6.*t));}
float S;
/* the chain goes on past the photograph, link after link */
vec4 jx(vec2 u,float b){if(u.x<.42)u+=ceil(max(-.20-u.y,0.)/.06035025)*vec2(.0102344,.06035025);else if(u.x>.80)u+=ceil(max(max(-.20-u.y,0.)/.05908203,(u.x-1.08)/.03369141))*vec2(-.03369141,.05908203);
 vec2 v=(u*2048.+vec2(300,600))/2648.;if(v.x<0.||v.x>1.||v.y<0.||v.y>1.)return vec4(0);
 /* how fine a copy to read is known from the camera, so the joins of the chain leave no trace */
 float l=log2(float(textureSize(J,0).x)*.773414/(S*zm()*R.y));vec4 t=textureLod(J,v,max(l+b*.9-.05,0.));t.rgb/=max(t.a,.004);return t;}
/* a moment of water: its light at full size, its colour at half, and which water stands before the piece */
vec4 moment(sampler2D y,sampler2D c,vec2 v){float l=texture(y,v).r;vec3 q=texture(c,v).rgb;q.rg-=.50196;return vec4(l+1.402*q.g,l-.344136*q.r-.714136*q.g,l+1.772*q.r,q.b);}
float w0,cx;
/* the line of the water on the lens */
float edge(float x){float a=sm(21.,33.,fr),n=x-cx;float w=.012*sin(x*4.3+T*1.1+fr*.12)+.008*sin(x*9.7-T*1.7-fr*.2)+.004*sin(x*21.+T*2.6)+.014*(n2(vec2(x*3.+fr*.05,T*.5))-.5);
 return mix(-.66,w0,a)+.17*sm(.64,.74,p)+w*(1.+1.2*sm(22.,28.,fr)*sm(46.,34.,fr))+.10*a*(1.-a)*cos(n*3.4+fr*.1);}
void main(){vec2 f=gl_FragCoord.xy-V,q=(f-.5*R)/R.y;float W=R.x/R.y;zE=.30;S=mix(1.02,.76*min(1.,W/.75),M);cx=mix(-.16*min(W,2.15),0.,M);
float z=zc(fr),dive=sm(19.,47.,fr);w0=mix(mix(-.25,-.15,M),mix(.08,mix(.045,.165,sm(.70,.84,p)),M)+.5483*S,dive);
vec2 c=vec2(cx,w0+z*S*.5),F=c+vec2(.004,-.002)*S,q0=q;q=cam(q,F);
float yn=edge(q0.x),s=q0.y-yn,wet=sm(.0025,-.0025,s);if(fr<20.)wet=0.;float lens=exp(-s*s*2600.)*sm(20.,24.,fr);vec2 bend=vec2(0.,-s*lens*1.35);q+=bend;
vec3 over=vec3(0),un_=vec3(0);float front=0.;
#ifndef LOW
if(wet<1.){vec2 b=vec2((q.x-cx)*2./S,(q.y-w0)*2./S),v;/* on a very wide screen the calm water at both sides is drawn out to the edge */if(fw.y<.5){float hr=(.5*W-cx)*2./S,hl=(.5*W+cx)*2./S;if(hr>3.&&b.x>1.2)b.x=1.2+(b.x-1.2)*1.8/(hr-1.2);if(hl>1.82&&b.x<-1.)b.x=-1.+(b.x+1.)*.82/(hl-1.);}v=vec2(fw.y>.5?b.x/2.5+.5:(b.x-.588)/4.9+.5,.5-(b.y-.35)/2.8);vec2 vc=clamp(v,vec2(.0015),vec2(.9985));
 /* between two solved moments the water is carried along its own flow, so it runs without a step however slow the scroll */
 vec2 ft=(floor(fw.zw+.5)+clamp(vc,vec2(.012,.02),vec2(.988,.98)))/vec2(8.,6.);vec2 mv=(texture(FW,ft).rg-.50196)*mix(.12,.24,fw.y);mv.x*=mix(1.,1.9617,fw.y);float t=fw.x;vec2 va=clamp(vc-mv*t,vec2(.0015),vec2(.9985)),vb=clamp(vc+mv*(1.-t),vec2(.0015),vec2(.9985));
 vec4 mw=mix(moment(P,Q1,va),moment(P2,Q2,vb),t);over=mw.rgb;front=mw.a;
 {float nk=sm(.05,.75,near_());if(nk>0.)over=mix(over,texture(B0,f/R).rgb,nk);}}
#endif
/* under the surface */
float dp=max(yn-q0.y,0.),ct=0.,clear=sm(.72,.93,p);vec2 u=uvj(q,c,A,S);
#ifdef LOW
if(fr<20.){O=vec4(tone(bokeh(sky(q,c),q0,vec3(.05,.13,.30))*1.25),1);O1=vec4(0);return;}
{float y=q0.y;un_=mix(vec3(.0006,.0024,.0085),vec3(.0040,.0270,.0720),sm(-.62,.80,y+.10*sin(q0.x*1.4)));un_+=vec3(.010,.052,.105)*exp(-length((q0-vec2(cx-.05,.42))*vec2(.75,1.))*2.6);
 vec2 L=q0-vec2(cx-.22,1.25);float an=L.x/max(-L.y,.05);float ray=n2(vec2(an*7.+T*.05,T*.11))*n2(vec2(an*17.-T*.07,3.+T*.08));ray=pow(ray,1.5)*2.6;un_+=vec3(.028,.105,.170)*ray*sm(-.75,.55,y)*exp(-abs(an)*.9);
 un_+=vec3(.045,.15,.24)*net(vec2(q0.x*.34+2.,exp(-dp*2.2)*.9)+.03*T*.2,T*.35)*exp(-dp*7.)*.8;un_*=mix(1.,.55,sm(.25*W,.5*W,q0.x)*(1.-M));
 /* the air it dragged down: a white storm that boils up to the surface and thins out */
 float up=(fr-20.)*.016+max(p-.74,0.)*2.6;vec2 a=q0-c;float wd=(.36+.10*sin(a.y*5.+up*3.))*S+.10*max(a.y,0.);float env=exp(-pow(a.x/wd,2.)*1.3)*sm(-.34*S-.05,.02,a.y+.12*clear)*(1.-clear);
 vec2 g=vec2(a.x*3.4,a.y*2.5-up*2.4);g+=1.1*vec2(fb(g*1.2+up*.6)-.5,fb(g*1.2+9.-up*.5)-.5);float m=fb(g*1.6),m2=fb(g*4.1+m*2.);float cl=sm(.34,.86,m*.72+m2*.42)*env;
 ct=net(q*vec2(.85,.85)/S*1.05+vec2(T*.012,T*.02),T*.45);float li=.45+.75*sm(-.30,.45,a.y)+.35*(m2-m);un_=mix(un_,vec3(.075,.215,.320)*li,cl*.62);O=vec4(tone(un_),1);O1=vec4(ct*.6,cl,li*.6,1);}}
#else
float cl=0.;
if(wet>0.){vec4 b1=texture(B1,f/R);un_=texture(B0,f/R).rgb;ct=b1.r/.6;cl=b1.g;float li=b1.b/.6,up=(fr-20.)*.016+max(p-.74,0.)*2.6;
 if(cl>.01){vec2 mg=(q0-vec2(.02*sin(q0.y*9.+up*7.),up*.42))*190.;float gr=0.;for(int l=0;l<3;l++){vec2 id=floor(mg),b=fract(mg)-.5;float h=h2(id+float(l)*13.);b-=(vec2(h2(id+3.),h2(id+8.))-.5)*.7;gr+=step(h,cl*1.15)*exp(-dot(b,b)*26.)*(.4+1.1*h2(id+21.));mg=mat2(.8,.6,-.6,.8)*mg*.62+17.;}
 un_=scr(un_,vec3(.50,.70,.80)*gr*li*.62);}un_+=vec3(.16,.30,.34)*exp(-dp*60.);
 vec2 wb=vec2(sin(q.y*26.+T*1.6),cos(q.x*22.-T*1.3))*.0011*(1.+3.*exp(-dp*9.)+3.*(1.-clear));u=mix(u,uvj(q+wb,c,A,S),wet);}
vec4 j=jx(u,dof(q,F));float Lm=dot(j.rgb,vec3(.33));float sw=exp(-pow((q.x-cx+.60-1.35*sm(.02,.98,p))*2.0+(q.y-c.y)*.7,2.)*2.2);
un_*=1.-.38*jw(u+vec2(-.02,-.05),4.6).a;
vec3 col=mix(over,un_,wet);
vec3 dry=vec3(.88,.95,1.06)*(.62+.21*sw+.06*sm(.1,.4,p)),wat=vec3(.70,.93,1.08)*(.40+.20*sm(.3,-.35,-(q.y-c.y))+1.5*ct*exp(-dp*.25)+.16*sw);
float st=max(sm(1.15,.85,length(mat2(.966,-.259,.259,.966)*(u-vec2(.31,.515))/vec2(.150,.088))),sm(1.15,.85,length(mat2(.985,-.174,.174,.985)*(u-vec2(.63,.583))/vec2(.165,.105))));
vec3 k=j.rgb;k=mix(k,k*k*(3.-2.*k),.45);k=k*pow(mix(dry,wat,wet),vec3(.4545))+mix(vec3(.95,1.,1.08)*pow(Lm,7.)*sw*.40,vec3(.62,.92,1.)*pow(Lm,4.)*(ct*.55+.05),wet)+fire(u,p*22.+T*1.15,(.45+.5*sw+hand(q))*st)+j.rgb*hand(q)*.12;
/* dry, the piece is seen where no water stands before it, and only above the line where it enters */
float vis=mix((1.-front)*sm(-.002,.002,q.y-w0+.012),1.,wet);col=mix(col,k,j.a*vis);
/* the line itself: thin, bright, dark just beneath */
if(fr>20.&&yn<.7){float ln=exp(-pow(s/.0022,2.));col=scr(col,vec3(.55,.80,.95)*ln*.55*(.5+.5*exp(-pow((q0.x-cx)*1.3,2.))));col*=1.-.42*exp(-pow((s+.0095)/.0060,2.));}
/* light */
vec2 g1=c+vec2(-.17,.05)*S,g2=c+vec2(.12,-.045)*S;col=scr(col,vec3(.9,1.,1.15)*.8*(star(q-g1,.075)*pow(sw,2.)*sm(.08,.15,p)*(1.-sm(.20,.25,p))+star(q-g2,.105)*sm(.88,.98,p)*(.75+.25*sin(T*1.3))));
fin(col,f);}
#endif
`;
/* the air: two thousand bubbles, each a small disc of its own, drawn over the finished picture. Only the pixels they cover cost anything */
export const AIRV = `#version 300 es
precision highp float;uniform vec2 R;uniform float p,T,M,fr,K;uniform vec3 H;
#define sm(a,b,x) smoothstep(a,b,x)
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float n2(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
/* where the piece is above the water, in the fluid's own measure, at frame f */
float zc(float f){float t=(max(f,4.)-8.)*.0125;return t<0.?.36-9.5*t:.36-1.4567*(1.-exp(-6.*t));}
float w0,cx,S;
/* the line of the water on the lens */
float edge(float x){float a=sm(21.,33.,fr),n=x-cx;float w=.012*sin(x*4.3+T*1.1+fr*.12)+.008*sin(x*9.7-T*1.7-fr*.2)+.004*sin(x*21.+T*2.6)+.014*(n2(vec2(x*3.+fr*.05,T*.5))-.5);
 return mix(-.66,w0,a)+.17*sm(.64,.74,p)+w*(1.+1.2*sm(22.,28.,fr)*sm(46.,34.,fr))+.10*a*(1.-a)*cos(n*3.4+fr*.1);}
out vec3 vq;out float va;
void main(){float k=float(gl_InstanceID),W=R.x/R.y;S=mix(1.02,.76*min(1.,W/.75),M);cx=mix(-.16*min(W,2.15),0.,M);w0=mix(mix(-.25,-.15,M),mix(.08,mix(.045,.165,sm(.70,.84,p)),M)+.5483*S,sm(19.,47.,fr));vec2 c=vec2(cx,w0+zc(fr)*S*.5),o=vec2(0);float r=0.;va=1.;float lf=max(p-.72,0.),up=(fr-20.)*.010+lf*1.5;
if(k<1700.){float s_=h1(k*.37+5.),h=h1(k*.71+2.),sp=.70+.65*h1(k*.13+8.);r=(.0012+.0066*pow(s_,2.)+.015*pow(s_,11.))*mix(1.,.9,M);float x=(h1(k*.53+1.)+h1(k*.91+3.)-1.);o.x=c.x+x*(.86*S+.10);
 float y=fract(h1(k*.29+7.)+up*sp*.62+T*(.020+r*3.));o.y=-.56+y*1.2;o.x+=.014*sin(o.y*14.+T*.7+k)+.02*sin(o.y*5.+up*9.+k);vec2 z=(o-c-vec2(0.,.06+lf*.55))/vec2(.46*S+.06,.40+lf*.7);float ms=exp(-dot(z,z)*1.4)*sm(23.,30.,fr)*mix(1.25,.30,sm(.74,1.,p))+K*.7*exp(-dot(o-c,o-c)*7.);r*=sm(h,h+.10,ms);}
else if(k<1776.){k-=1700.;float x=(h1(k+1.)-.5)*.80,hh=h1(k+13.);r=(.0036+.0095*hh+.032*pow(hh,7.))*mix(1.,.85,M);float ti=k<50.?.55+.12*h1(k+3.):.72+.26*h1(k+3.),t=max(p-ti,0.),drag=(k<50.?1.:.25)*(.06+.24*h1(k+33.))*(1.-exp(-t*30.)),u_=t*(.55+r*40.)+t*t*(1.6+r*30.)-drag;
 o=c+vec2(x*(1.+.45*(1.-exp(-t*22.))),-.17*x+(h1(k+7.)-.30)*.30)*S+vec2(sin(t*(9.+30.*h1(k+5.))+k*2.1+T*.5)*(.006+r*.7)*min(t*16.,1.)+(h1(k+23.)-.5)*t*.20,u_);r*=sm(0.,.02,t);}
else if(k<1812.){k-=1700.;float v=.045+.05*h1(k+2.);r=.0018+.0070*pow(h1(k+4.),2.);float ph=fract(h1(k)+T*v);o=vec2(c.x+(h1(k+9.)-.5)*.66*S+sin(ph*26.+k)*.008,c.y+(h1(k+12.)-.5)*.10*S+ph*.9);r*=sm(0.,.06,ph)*sm(.70,.84,p);}
else{k-=1812.;/* the answer to a touch: a burst from where the finger was */
 float t=1.-K,an=h1(k+3.)*6.283,v=.05+.20*h1(k+7.);r=(.002+.011*pow(h1(k+5.),3.))*sm(0.,.06,K)*sm(0.,.03,t);o=H.xy+vec2(cos(an),sin(an))*v*(1.-exp(-t*5.))+vec2(sin(t*20.+k)*.006,t*t*(.30+r*22.));}
r*=sm(.6,1.6,(edge(o.x)-o.y)/max(r,1e-4));float mn=.9/R.y;if(r<mn*.35||fr<21.){gl_Position=vec4(2,2,0,1);return;}va=min(1.,r/mn);r=max(r,mn);
vec2 e=vec2((gl_VertexID&1)*2-1,(gl_VertexID>>1)*2-1)*(1.+1.5/(r*R.y));vq=vec3(e,1.5/(r*R.y));o+=e*r;gl_Position=vec4(o.x*2./W,o.y*2.,0,1);}`;
/* air in water: dark at its rim, the light of the surface gathered above and below */
export const AIRF = `#version 300 es
precision highp float;in vec3 vq;in float va;out vec4 O;
#define sm(a,b,x) smoothstep(a,b,x)
void main(){vec2 n=vq.xy;float l=length(n),w=min(vq.z,.6),a=sm(1.+w*.3,1.-w,l)*va;if(a<.004)discard;float e=sm(.55,1.,l);vec3 c=vec3(.020,.055,.10)*(1.-e)*.6+vec3(.75,.92,1.)*(pow(max(dot(n,vec2(-.38,.925)),0.),7.)*sm(.62,.86,l)*sm(1.02,.93,l)*.85+pow(max(dot(n,vec2(.30,-.954)),0.),5.)*sm(.70,.92,l)*sm(1.02,.95,l)*.30)+vec3(1.)*exp(-dot(n-vec2(-.34,.42),n-vec2(-.34,.42))*46.)*.85+vec3(.16,.26,.32)*sm(.5,1.,w*1.7);O=vec4(c*a,1.-a+a*min(1.,1.10-.62*e));}`;
/* ÉCLIPSE: the sky happens inside the ring. The last light breaks out exactly at the diamond */
export const ECLIPSE = `
const vec2 A=vec2(.527,.542);const vec2 ST=vec2(.685,.713);
void main(){vec2 f=gl_FragCoord.xy-V,q=(f-.5*R)/R.y;float up=sm(.66,.84,p),S=mix(1.12,mix(.74,.54,up)*min(1.,R.x/R.y/.75),M);vec2 c=vec2(mix(-.16*min(R.x/R.y,2.15),0.,M),mix(0.,mix(.05,.235,up),M));
vec2 F=c+vec2(ST.x-A.x,A.y-ST.y)*S,q0=q;q=cam(q,F);float rs=.185*S,cv=sm(.0,.66,p),out_=sm(.74,1.,p);vec2 dg=normalize(vec2(ST.x-A.x,A.y-ST.y));vec2 sc=c,mc=c+mix(dg*-2.25*rs,vec2(0),1.-pow(1.-cv,1.55))-dg*rs*.055*out_;
vec2 d=q-sc;float r=length(d),rm=length(q-mc);float dk=sm(1.9*rs,.0,length(mc-sc));float tot=sm(.985,1.,dk);
/* sky: dusk falls as the moon covers the sun */
float gl=exp(-r*mix(1.9,3.2,dk));vec3 day=mix(vec3(.012,.0035,.0055),vec3(.40,.115,.036),gl*gl*.55+gl*.45)+vec3(1.,.42,.12)*exp(-r*7.)*.55,ni=vec3(.0035,.0045,.011)+vec3(.030,.030,.058)*exp(-r*2.4);vec3 col=mix(day,ni,pow(dk,1.6));
vec2 sg=q*R.y/ mix(9.,7.,M);vec2 id=floor(sg);float sr=h2(id+11.);if(sr>.985){vec2 o=fract(sg)-.5-(vec2(h1(sr*91.),h1(sr*37.))-.5)*.6;col+=vec3(.75,.85,1.)*exp(-dot(o,o)*60.)*(sr-.985)*46.*(.62+.38*sin(T*1.6+sr*9e3))*pow(dk,6.)*sm(rs*1.5,rs*3.,r);}
/* corona */
float an=atan(d.y,d.x);vec2 v=d/max(r,1e-4);float x=r/rs,ex=max(x-1.,0.);
#ifdef LOW
float s1=fb(v*2.1+vec2(3.+T*.035,x*.30-T*.10)),s2=fb(v*7.+vec2(x*.34-T*.17,9.+T*.05)),s3=fb(v*23.+vec2(1.-T*.06,x*.40-T*.30));float pr=pow(n2(vec2(an*5.+T*.06,T*.13)),4.)*2.2,fl_=fb(vec2(an*16.-T*.12,ex*13.-T*.42)),tex=fb((q-mc)/rs*3.2+4.)*.6+fb((q-mc)/rs*9.)*.4;
O=vec4((s1*1.25)*(.55+.9*s2)*(.72+.56*s3)*.6,s2,sqrt(sm(pr*.34+.012,0.,ex)*pow(fl_*1.55,3.)*.4),1);O1=vec4(tex);}
#else
vec4 b0=texture(B0,f/R);float s2=b0.g,tex=texture(B1,f/R).r;
/* a touch is a cause and has its effect. t: since the touch. wv: the light that runs round the ring both ways, from the place where it was hit */
float t=1.-K,wv=0.,wd_=0.,ans=0.,dm=0.,dd_=0.;vec2 hd=H.xy-sc;float ha=atan(hd.y,hd.x);if(K>0.){float fr_=mix(-.45,3.7,sm(.265,.72,t)),on=sm(.25,.30,t)*sm(0.,.20,K),da=abs(mod(an-ha+3.14159,6.28318)-3.14159);wv=(exp(-pow((da-fr_)/.24,2.))+.42*sm(.05,-.05,da-fr_)*exp(-max(fr_-da,0.)*1.3))*on;dm=sm(.02,.17,t)*(1.-sm(-.30,.10,fr_-da));
 float dd=abs(mod(atan(dg.y,dg.x)-ha+3.14159,6.28318)-3.14159);wd_=(exp(-pow((dd-fr_)/.30,2.))+.5*sm(.05,-.05,dd-fr_)*exp(-max(fr_-dd,0.)*1.6))*on;dd_=sm(.02,.17,t)*(1.-sm(-.30,.10,fr_-dd));ans=sm(.25,.36,t)*pow(K,1.2);}float lob=.62+.75*pow(abs(cos(an-.5)),1.6);
float str=mix(1.,b0.r*3.3333,sm(1.,1.5,x))*lob*(1.+.8*wv);float cr=(exp(-ex*9.)*1.9+exp(-ex*2.7)*.62+.10/(.35+ex*ex*2.2)*exp(-ex*.55))*mix(1.,str,.92)*(1.+.30*wv)*(1.-.62*dm);float mask=sm(rs*.988,rs*1.004,rm);
col+=cr*vec3(1.,.93,.84)*pow(dk,11.)*mask*1.25;col+=vec3(1.,.28,.20)*exp(-ex*34.)*pow(dk,9.)*mask*.9*(.5+s2);
/* tongues of fire that rise from the rim, lean over and sink */
{float fk=min(1.,wv*1.1);col+=vec3(1.,.34+.22*fk,.16+.10*fk)*b0.b*b0.b*2.5*pow(dk,9.)*mask*(2.6+13.*fk)*sm(.0,.02,ex+.01);}
/* sparks carried away from it */
if(dk>.7){for(int l=0;l<2;l++){float lk=float(l);vec2 pg=vec2((an+3.1416)*(14.+lk*10.)/6.28318,x*(3.2+lk*1.5)-T*(.34+.16*lk));vec2 pi_=floor(pg);pi_.x=mod(pi_.x,14.+lk*10.);float ph=h2(pi_+lk*37.+5.);if(ph>.70){vec2 po=fract(pg)-.5-(vec2(h2(pi_+11.),h2(pi_+23.))-.5)*.6;po*=vec2(6.28318*r/(14.+lk*10.),rs/(3.2+lk*1.5));col+=vec3(1.,.66,.36)*exp(-dot(po,po)*9.e4)*mask*pow(dk,8.)*exp(-ex*.55)*sm(1.02,1.25,x)*(1.1+.9*sin(T*2.4+ph*60.));}}}
/* the sun itself */
float sd=sm(rs*1.004,rs*.992,r);float ld=.62+.38*sqrt(max(1.-x*x,0.));col=mix(col,vec3(9.,6.6,4.1)*ld,sd);col+=vec3(1.,.62,.30)*exp(-ex*4.)*.9*(1.-sd)*(1.-pow(dk,2.));
/* the moon */
float mo=1.-mask;vec3 mn=vec3(.006,.006,.009)*(.6+tex*1.6)*mix(1.,1.8,dk);col=mix(col,mn,mo*max(max(sd,exp(-ex*40.)*.92),sm(.82,.97,dk)));
/* the piece, lit by whatever light is left */
vec2 u=uvj(q,c,A,S);vec4 j=jw(u,dof(q,F));float L=dot(j.rgb,vec3(.33));float amb=mix(.86,.16,pow(dk,1.4));float rim=pow(dk,3.)*exp(-abs(r-rs*1.55)*7.);vec2 st=c+vec2(ST.x-A.x,A.y-ST.y)*S;float ds=length(q-st);
vec3 li=vec3(amb)*mix(vec3(1.10,.96,.88),vec3(.94,.94,1.),dk)+rim*vec3(1.10,1.02,.96)*.85+out_*vec3(1.12,1.04,.96)*(.16+.50*exp(-ds*5.)+.42*exp(-pow((q.x*.8+q.y*.6-c.x*.8-c.y*.6-1.15*sin(T*.36))*3.4,2.)));
vec2 bp=sc+dg*rs*.995;vec2 b=q-bp;float bl=out_;float br=length(b);
col+=vec3(1.,.90,.74)*bl*.0011/(br*br+.0011);
li*=1.-.42*dm;li+=vec3(1.45,1.08,.80)*wv*(.35+1.25*exp(-pow((r/rs-1.55)*2.6,2.)));
col=lay(col,j,li,vec3(1.,.95,.88)*pow(L,6.)*(rim*.35+out_*.8*exp(-ds*4.))+fire(u,p*22.+T*1.15,.30+.45*out_+hand(q))+j.rgb*hand(q)*.12);
/* the diamond ring */
float ry=0.;float ba=atan(b.y,b.x)+.10*sin(T*.21);bl*=1.+.10*sin(T*1.3)*sin(T*.47)+.38*wd_;bl*=1.-.62*dd_;ry=pow(abs(sin(ba*3.+.6)),26.)+.55*pow(abs(sin(ba*4.+1.9)),44.)+.35*pow(abs(cos(ba*7.)),60.);
col=scr(col,vec3(1.,.93,.82)*bl*(exp(-br*br*900.*max(.42,1.7-bl))*3.4+.0022/(br*br+.0022)*.95+ry*exp(-br*3.4)*.62*sm(0.,.05,br)));
if(K>0.){vec2 x=q0-H.xy;float rr=length(x),af_=atan(x.y,x.x);
/* first, under the finger: a small eclipse of its own, a dark disc with its corona */
 float g0=exp(-t*5.)*sm(0.,.012,t)*sm(.25,.13,t),r0=(.010+.034*(1.-exp(-t*16.)))*mix(.35,1.,sm(.25,.12,t)),ex0=max(rr-r0,0.)/r0,tn0=.55+.45*n2(vec2(af_*2.6+3.,rr*26.-T*2.4-t*22.))+.55*pow(n2(vec2(af_*5.+9.,rr*9.-t*14.)),3.);
 col*=1.-.80*sm(r0*1.04,r0*.94,rr)*min(1.,g0*1.6);col=scr(col,(vec3(1.,.94,.84)*exp(-pow((rr-r0)/(r0*.10),2.))*1.7+mix(vec3(1.,.62,.30),vec3(1.,.90,.76),exp(-ex0*3.))*(exp(-ex0*2.1)*1.15+.16/(.4+ex0*ex0))*tn0*sm(r0*.93,r0*1.03,rr))*g0);
/* then its light leaves for the ring: three strands that bow, meet at the rim and are gone */
 vec2 hit=sc+normalize(hd+1e-5)*rs*1.55,D=hit-H.xy;float dl=max(length(D),.02),hh=sm(.045,.285,t)*1.06,gone=sm(.42,.27,t);vec2 dn=D/dl;float u_=dot(x,dn)/dl,w_=dot(x,vec2(-dn.y,dn.x));
 if(gone>0.&&u_>-.1&&u_<1.1){vec3 st_=vec3(0);for(int i=0;i<3;i++){float k=float(i)-1.,bw_=(k*.17+.05*sin(t*9.+k*2.))*dl*sin(3.1416*clamp(u_,0.,1.))+.010*(n2(vec2(u_*7.+k*5.,T*2.5+t*9.))-.5)*sm(0.,.2,u_)*sm(1.,.8,u_),z=(w_-bw_)/(.0016+.0034*sm(1.,0.,abs(hh-u_)*2.2));float tr=sm(hh+.012,hh-.02,u_)*exp(-max(hh-u_,0.)*3.)*sm(r0*.92,r0*1.10,rr);st_+=(vec3(1.,.93,.82)*exp(-z*z)+vec3(1.,.50,.20)*.16*exp(-abs(z)*.42))*tr;}
  col=scr(col,st_*gone*1.25);vec2 hx=x-dn*dl*min(hh,1.);col=scr(col,vec3(1.,.90,.74)*exp(-dot(hx,hx)*5200.)*1.1*gone*sm(.04,.08,t)*sm(r0*.9,r0*1.2,rr));}
/* the place where it lands */
 vec2 lx=q0-hit;float lg=sm(.255,.29,t)*exp(-max(t-.28,0.)*10.);col=scr(col,vec3(1.,.90,.76)*(exp(-dot(lx,lx)*1500.)*1.5+.0016/(dot(lx,lx)+.0016)*.55)*lg);
/* and the ring's own breath: the corona torn away as smoke is, thinning out into the dark */
 float t3=max(t-.30,0.)/.70,e2=pow(1.-t3,1.4)*sm(0.,.10,t3)*sm(.26,.30,t),R1=1.+3.4*(1.-exp(-t3*1.8)),wdt=.16+1.1*t3,z=(r/rs-R1)/wdt,tn=pow(clamp(b0.r*1.9,0.,1.6),1.6)*(.45+.9*s2),sh_=exp(-z*z)*(z<0.?1.:exp(-z*2.));
 col+=mix(vec3(1.,.72,.46),vec3(1.,.34,.16),sm(0.,.5,t3))*sh_*tn*e2*mask*.95*(1.-.6*j.a);col+=fire(u,t*30.,(1.1*wv+.7*ans));}
fin(col,f);}
#endif
`;
/* SILLAGE: a trail of light passes and leaves the piece behind it */
export const SILLAGE = `
const vec2 A=vec2(.503,.662);
float cur(float x,float k){return (.012*sin(x*2.6-T*.46+k*2.2)+.006*sin(x*5.8-T*.83+k*5.))*sm(.12,.9,abs(x))+.058*sin(x*4.6-.55)*exp(-x*x*1.1)+k*(.030+.26*pow(abs(x),1.55))*(1.+.12*sin(x*3.+k*4.))+.05*x*sm(.2,1.6,abs(x));}
void main(){vec2 f=gl_FragCoord.xy-V,q=(f-.5*R)/R.y;float up=sm(.44,.62,p),S=mix(1.42,.735*min(1.,R.x/R.y/.75),M),W=R.x/R.y;vec2 c=vec2(mix(-.16*min(W,2.15),0.,M),mix(-.005,mix(.035,.165,up),M));vec2 F=c+vec2(.093,.022)*S;vec2 q0=q;q=cam(q,F);vec2 d=q-c;d/=mix(vec2(1.),vec2(.40,.74),M);
float hd=mix(-1.25,2.6,sm(.02,.92,p)*.5+.5*p),af=sm(.45,1.,p),pl=0.;
/* a touch plucks them: a wave runs along the threads both ways, with light on its crest */
if(K>0.){float t=1.-K,x=abs(q0.x-H.x)/mix(1.,.55,M),y=q0.y-H.y,go=t*2.6,en=exp(-pow((x-go)/(.16+.34*t),2.)),near=exp(-y*y*mix(7.,16.,M));d.y-=(sin((x-go)*17.)*.085*en*sm(0.,.06,t)+.075*exp(-x*x*22.)*sin(t*30.)*exp(-t*6.))*pow(K,1.1)*near;pl=(en*1.5+.8*exp(-x*x*9.)*exp(-t*5.))*pow(K,.8)*near;}
vec3 col=mix(vec3(.0025,.0065,.0055),vec3(.0030,.0120,.0100),M)+mix(vec3(.010,.042,.034),vec3(.018,.082,.064),M)*exp(-dot(d*vec2(.75,1.25),d*vec2(.75,1.25))*2.2)*(.35+.65*sm(0.,.6,p));
float fd=sm(hd+.02,hd-.10,d.x),tl=exp(-max(hd-d.x,0.)*1.15);float br=fd*(tl*1.+.20*af),rn=af*(exp(-pow(mod(d.x-T*.30,2.9)-1.45,2.)*9.)+.6*exp(-pow(mod(d.x-T*.47+1.1,3.7)-1.85,2.)*26.));br+=rn*.85+pl*2.2;vec3 g=vec3(1.,.80,.50),w=vec3(1.,.95,.86);
float px=1.2/R.y/mix(1.,.74,M),acc=0.,soft=0.;
#ifdef LOW
for(int i=0;i<34;i++){float a=float(i),k=(a-16.5)/16.5;float y=cur(d.x,k);float dy=(cur(d.x+.004,k)-y)/.004;float ds=abs(d.y-y)/sqrt(1.+dy*dy);float th=px*(.55+.5*h1(a));float it=.25+.75*h1(a+7.);it*=.62+.38*sin(d.x*(2.+3.*h1(a+3.))+a*2.);soft+=it*.0011/(ds*ds*9.+.0016);}O=vec4(vec3(sqrt(soft/26.)),1);O1=vec4(sqrt(bokeh(vec3(0),q0,vec3(.16,.13,.055))),1);}
#else
soft=texture(B0,f/R).r;soft*=soft*26.;
/* which of the threads are near this point: found by working back from the height, not by asking all of them */
{float wd=(.030+.26*pow(abs(d.x),1.55)),k=0.;for(int i=0;i<3;i++)k=clamp(k+(d.y-cur(d.x,k))/wd,-1.1,1.1);float i0=floor(k*16.5+16.5),sl=(cur(d.x+.004,k)-cur(d.x,k))/.004,inv=1./(1.+sl*sl);
 for(int i=-1;i<=2;i++){float a=i0+float(i);if(a<0.||a>33.)continue;float y=d.y-cur(d.x,(a-16.5)/16.5),th=px*(.55+.5*h1(a)),it=.25+.75*h1(a+7.);it*=.62+.38*sin(d.x*(2.+3.*h1(a+3.))+a*2.);acc+=it*th*th/(y*y*inv+th*th);}}
col+=g*(acc*.62+soft*.040)*br;float hy=cur(hd,0.);vec2 hp=vec2(d.x-hd,(d.y-hy));float hv=1.-sm(1.9,2.5,hd);
col+=g*hv*(.0011/(dot(hp*vec2(.42,1.7),hp*vec2(.42,1.7))+.0011)+.045*exp(-length(hp)*4.))*sm(-1.2,-.9,hd);
/* fine dust carried along */
vec2 dg=vec2(d.x-hd*.12-T*.022,d.y)*R.y/16.;vec2 id=floor(dg);float s=h2(id);if(s>.955){vec2 o=fract(dg)-.5-(vec2(h1(s*71.),h1(s*33.))-.5)*.7;float yy=abs(d.y)/(.05+.26*pow(abs(d.x),1.55));col+=g*exp(-dot(o,o)*130.)*(s-.955)*26.*br*(.7+.5*sin(T*1.9+s*900.))*sm(1.25,.4,yy);}
vec2 hq=hang(q,c,.05),u=uvj(hq,c,A,S);vec4 j=jw(u,dof(q,F));float L=dot(j.rgb,vec3(.33));float near=exp(-pow((d.x-hd)*2.1,2.)),lit=sm(hd+.30,hd-.35,d.x);
{vec3 bk=texture(B1,f/R).rgb;col=col*mix(1.,.30,near_())+bk*bk;}
{vec2 m=vec2(u.x,2.*(A.y+.17)-u.y);if(m.y<u.y){float mf=exp(-(u.y-A.y-.17)*3.4)*sm(0.,.05,u.y-A.y-.17);vec2 wv=vec2(.004*sin(u.y*70.+T*.9),0.);vec4 rm=jw(m+wv,2.6);col+=pow(rm.rgb,vec3(2.2))*rm.a*mf*af*M*.20*mix(1.,.28,up);}}
col=lay(col*1.25,j,vec3(1.04,1.,.95)*(.62*near_()+.030+.70*lit+.55*near+.10*af+.34*rn*exp(-abs(d.y)*2.)),vec3(1.,.95,.86)*pow(L,6.)*near*.6+fire(u,p*22.+T*1.15,.06+.55*near_()+.5*lit+.4*near+hand(q))+j.rgb*hand(q)*.12);
vec2 m=vec2(.097,.0)*S;float gl=sm(.62,.80,p);col=scr(col,w*.85*(star(hq-c-m,.11)*gl*(.8+.2*sin(p*38.+T*1.1))+star(hq-c-vec2(-.085,-.052)*S,.05)*sm(.5,.6,p)*(1.-sm(.72,.86,p))));
if(K>0.){float t=1.-K,e2=pow(K,1.4);col+=fire(u,t*28.,1.8*e2)+j.rgb*j.a*(pl*.22+e2*.10);}
fin(col,f);}
#endif
`;
/* TRIA: a flight through the inside of a diamond. The hall is round, then emerald, then pear; at its end, the three together */
export const TRIA = `
const vec2 A=vec2(.5466,.560);
float circ(vec2 d,float r){return length(d)-r;}
float oct(vec2 d,vec2 b,float k){d=abs(d);float a=max(d.x-b.x,d.y-b.y),e=(d.x+d.y-(b.x+b.y-k))*.7071;return max(a,e);}
float pear(vec2 d,float r){d.x=-d.x;d.y=abs(d.y);float h=r*1.95;vec2 t=vec2(-h,0.);float sn=r/h,cs=sqrt(1.-sn*sn);vec2 n=vec2(-sn,cs);float a=dot(d-t,n);float pr=dot(d-t,vec2(cs,sn));return pr>h*cs?length(d)-r:a;}
/* how far the wall is in a direction, for each of the three outlines */
float rho(float th,float w){float c=cos(th),s=sin(th);float o=1./max(max(abs(c)/1.30,abs(s)/.92),(abs(c)+abs(s))/1.66);float al=1.032,a=abs(atan(s,c));float pe=a<al?.86/cos(al-a):.86;float m1=sm(.0,1.,w),m2=sm(1.,2.,w);return mix(mix(1.06,o,m1),pe,m2);}
/* a small studio around the reader: three soft windows and a warm floor */
vec3 room(vec3 r){float a=sm(.55,.98,dot(r,normalize(vec3(-.5,.8,.35)))),b=sm(.72,.97,dot(r,normalize(vec3(.85,.25,.45)))),d=sm(.80,.99,dot(r,normalize(vec3(-.2,-.75,.6))));return vec3(.030,.011,.012)+vec3(1.,.90,.84)*a*1.5+vec3(1.,.64,.50)*b*1.1+vec3(1.,.42,.34)*d*.7+vec3(.16,.050,.045)*(.5+.5*r.y);}
vec3 band(float sd,vec2 dir,float w,float lt,float tw){float t=clamp(sd/w,-1.,1.);if(abs(sd)>w)return vec3(0);vec3 n=normalize(vec3(dir*t*1.15,sqrt(max(1.-t*t,0.))+.12));vec3 r=reflect(vec3(0,0,-1),n);float c=cos(tw),s=sin(tw);r.xy=mat2(c,-s,s,c)*r.xy;return (room(r)*vec3(1.,.66,.53)+vec3(.050,.022,.017))*lt;}
void main(){vec2 f=gl_FragCoord.xy-V,q=(f-.5*R)/R.y,q0=q;float W=R.x/R.y,up=sm(.60,.80,p),S=mix(.98,.625*min(1.,W/.75),M);vec2 c=vec2(mix(-.16*min(W,2.15),-.018,M),mix(-.01,mix(.05,.185,up),M));
float fl=sm(.0,.66,p),arr=sm(.44,.70,p);vec2 vp=mix(vec2(0.,mix(0.,.08,M)),c,sm(.10,.62,p));vec3 col=vec3(0);float px=1.5/R.y;
#ifdef LOW
{vec2 d=(q-c)/S;vec3 sp=vec3(0);for(int i=0;i<14;i++){float n=float(i),an=h1(n+3.)*6.28+T*(.05+.05*h1(n+9.))*(h1(n)>.5?1.:-1.),rr=.30+.75*h1(n+21.);vec2 x=d-vec2(cos(an)*mix(1.,.62,M),sin(an)*mix(.62,1.05,M)-.12*M)*rr;float t2=an+.9*sin(T*.11+n);x=mat2(cos(t2),-sin(t2),sin(t2),cos(t2))*x;vec2 z=vec2(.050+.075*h1(n+5.),.009+.014*h1(n+6.));float w=exp(-pow(abs(x.x/z.x),4.));vec3 o=vec3((x.y+z.y*.75)/z.y,x.y/z.y,(x.y-z.y*.75)/z.y);sp+=exp(-o*o*1.6)*w*(.35+.65*pow(.5+.5*sin(T*.5+n*2.4),2.));}O=vec4(sqrt(min(sp,4.)*.25),1);O1=vec4(0);
 /* a touch: the stones break the light, and its pieces fly over the wall from under the finger */
 if(K>0.){float t=1.-K;vec3 b=vec3(0);for(int i=0;i<26;i++){float n=float(i),an=n*2.39996+h1(n+51.)*.9,go=1.-exp(-t*(2.2+1.6*h1(n+63.))),rr=.10+(.35+.95*h1(n+57.))*go;vec2 x=q0-H.xy-vec2(cos(an),sin(an))*rr;float t2=an+.5*(h1(n+71.)-.5);x=mat2(cos(t2),-sin(t2),sin(t2),cos(t2))*x;vec2 z=vec2(.040+.120*h1(n+75.)*go,.007+.013*h1(n+76.))*(.6+.6*go);vec3 o=vec3(x.y+z.y*.8,x.y,x.y-z.y*.8)/z.y;b+=exp(-o*o*1.5)*exp(-pow(abs(x.x/z.x),3.))*(.35+.65*h1(n+81.));}O1=vec4(sqrt(min(b,4.)*.25*pow(K,1.2)*sm(0.,.05,t)),1);}}}
#else
/* the hall */
float hall=1.-sm(.55,.74,p);vec2 h=q-vp;float r0=length(h),th=atan(h.y,h.x)+.30*(1.-fl)*sin(p*5.);float tv=fl*fl*(3.-2.*fl)*15.+p*4.+T*.06;
if(hall>0.){float D=.46,w=0.,z=1.,ro=1.;for(int i=0;i<4;i++){ro=rho(th,w);z=D*ro/max(r0,.004);w=(z+tv-4.6)/5.2;}
 float y=z+tv,rg=floor(y),v=fract(y),fz=exp(-z*.135);float N=16.;float an=th/6.28318*N,ai=floor(an),ax=fract(an);
 /* every ring of the wall is cut into facets, and every facet into two */
 float di=step(v,h1(ai+rg*7.)>.5?ax:1.-ax);float id=mod(ai,N)+rg*17.+di*131.;float t1=h1(id),t2=h1(id+7.7),t3=h1(id+3.1);
 vec3 nn=normalize(vec3(-cos(th+(t1-.5)*1.5),-sin(th+(t1-.5)*1.5),(t2-.5)*1.5));vec3 rd=normalize(vec3(h,.62));vec3 rf=reflect(rd,nn);vec3 e1=room(vec3(rf.xy,abs(rf.z)));
 float g=sin(t3*40.+tv*(1.2+t1)+T*.5+rf.x*5.),g3=pow(max(g,0.),14.);vec3 sp=pow(max(sin(t3*40.+tv*(1.2+t1)+T*.5+rf.x*5.+vec3(0.,.35,.7)),0.),vec3(11.));
 float lum=pow(t2,3.2),pick=step(.60,h1(id+13.));col=e1*e1*vec3(.40,.17,.155)*(.05+.95*lum)+(mix(vec3(dot(sp,vec3(.33))),sp,.62)*vec3(1.,.90,.86))*pick*1.25*(.2+t1)+vec3(.0110,.0032,.0040);
 /* fine bright joins between the facets */
 float ew=px*z*1.4;float jn=max(sm(ew*2.,0.,min(ax,1.-ax)*6.28318/N*ro*D/.46*1.),sm(ew*7.,0.,abs(v-(h1(ai+rg*7.)>.5?ax:1.-ax))*.7));col+=vec3(1.,.62,.48)*jn*.075;
 /* rose gold rings hold the hall */
 float bw=.105,bv=abs(v-.5)-.5+bw;if(bv>0.){float t=1.-bv/bw;vec3 n=normalize(vec3(-cos(th),-sin(th),0.)*sqrt(max(1.-t*t,0.))+vec3(0,0,v>.5?-t:t)+vec3(0,0,.0));vec3 r=reflect(rd,n);col=(room(vec3(r.xy,abs(r.z)))*vec3(1.,.60,.46)*.85*(.55+.45*sin(th*2.+tv*.6+rg))+vec3(.016,.006,.0045))*sm(0.,.12,bv/bw);}
 col*=mix(.30,1.,exp(-z*.10))*sm(.05,.8,z)*1.3;
 /* the light at the end */
 float lg=exp(-r0*mix(9.,3.2,fl));col+=vec3(1.,.80,.70)*(pow(lg,1.5)*mix(.75,.62,sm(.0,.45,p)));col*=mix(1.,1.-sm(.55,.74,p),1.);}
/* the end of the hall: a quiet rose room */
float k=S;vec2 d=(q-c)/S;vec3 wall=vec3(.0070,.0024,.0028)+mix(vec3(.066,.0205,.0205),vec3(.105,.0300,.0280),M)*exp(-dot(d*vec2(.7,1.),d*vec2(.7,1.))*1.5);col+=wall*sm(.50,.76,p);
/* three rings come from behind the reader and settle around the three stones */
float a=sm(.50,.76,p),b=sm(.56,.83,p),e=sm(.62,.90,p);vec3 gl=vec3(0);
/* a stone in the light throws its colours on the wall; they wander */
{float en=sm(.66,.92,p);if(en>0.){vec3 sp=texture(B0,f/R).rgb;sp*=sp*4.;col+=sp*vec3(1.,.72,.86)*mix(.070,.105,M)*en;}}
{float z1=1.+pow(1.-a,2.2)*9.,z2=1.+pow(1.-b,2.2)*9.,z3=1.+pow(1.-e,2.2)*9.;vec2 p1=vec2(-.295,-.072),p2=vec2(0.,-.011),p3=vec2(.292,.100);mat2 rt=mat2(.945,-.326,.326,.945);vec2 x1=rt*(d-p1)/z1,x2=rt*(d-p2)/z2,x3=rt*(d-p3)/z3;
 #define SD1(v) circ(v,.152)
 #define SD2(v) oct(v,vec2(.205,.150),.068)
 #define SD3(v) pear(v,.138)
 vec2 E=vec2(.002,0.);float s1=SD1(x1),s2=SD2(x2),s3=SD3(x3);vec2 g1=normalize(vec2(SD1(x1+E.xy)-SD1(x1-E.xy),SD1(x1+E.yx)-SD1(x1-E.yx))+1e-6),g2=normalize(vec2(SD2(x2+E.xy)-SD2(x2-E.xy),SD2(x2+E.yx)-SD2(x2-E.yx))+1e-6),g3=normalize(vec2(SD3(x3+E.xy)-SD3(x3-E.xy),SD3(x3+E.yx)-SD3(x3-E.yx))+1e-6);
 float bw=.0088;g1=g1*rt;g2=g2*rt;g3=g3*rt;vec3 k1=band(s1,g1,bw,1.25,p*5.+T*.42),k2=band(s2,g2,bw,1.25,p*5.+1.-T*.36),k3=band(s3,g3,bw,1.25,p*5.+2.+T*.39);
 gl+=vec3(1.,.52,.42)*(exp(-abs(s1)*22.)*a+exp(-abs(s2)*22.)*b+exp(-abs(s3)*22.)*e)*(.052+.016*sin(T*.8))+vec3(1.,.60,.50)*.020*(sm(.0,-.06,s1)*a+sm(.0,-.06,s2)*b+sm(.0,-.06,s3)*e);
 col+=gl;float w1=px/k/z1*1.2,w2=px/k/z2*1.2,w3=px/k/z3*1.2;col=mix(col,k3,sm(bw,bw-w3,abs(s3))*sm(0.,.12,e));col=mix(col,k2,sm(bw,bw-w2,abs(s2))*sm(0.,.12,b));col=mix(col,k1,sm(bw,bw-w1,abs(s1))*sm(0.,.12,a));
 vec3 hu=vec3(1.,.86,.78);float v1=pow(.5+.5*cos(atan(x1.y,x1.x)-T*.9),60.),v2=pow(.5+.5*cos(atan(x2.y,x2.x)+T*.7+2.),60.),v3=pow(.5+.5*cos(atan(x3.y,x3.x)-T*.8-1.),60.);col=scr(col,hu*(v1*exp(-abs(s1)*150.)*a*a+v2*exp(-abs(s2)*150.)*b*b+v3*exp(-abs(s3)*150.)*e*e)*sm(.72,.95,p)*(1.1+3.*K));}
/* the piece waits in the light, far away, and comes to meet the reader */
float zj=1.+pow(1.-sm(.02,.70,p),2.4)*11.;vec2 qj=c+(q-vp-(c-vp)*0.)*zj;if(zj<1.0001)qj=q;vec2 hq=hang(qj,c,.035),u=uvj(hq,c,A,S);
vec4 j=jw(u,-.5+log2(zj)*0.);j.a*=mix(1.,sm(-.27,.06,u.y),sm(1.0,1.5,zj));float L=dot(j.rgb,vec3(.33));float near=sm(12.,2.,zj);col*=1.-.45*sm(.55,.85,p)*jw(u+vec2(-.016,-.034),4.4).a;
float sw=exp(-pow((u.x-mix(-.2,1.25,sm(.62,1.,p)))*4.5,2.))+.62*sm(.9,1.,p)*exp(-pow((mod(u.x-T*.16,2.4)-1.2)*4.5,2.));
{vec2 m=vec2(u.x,2.*(A.y+.30)-u.y);if(m.y<u.y){float mf=exp(-(u.y-A.y-.30)*3.4)*sm(0.,.05,u.y-A.y-.30);vec2 wv=vec2(.004*sin(u.y*70.+T*.9),0.);vec4 rm=jw(m+wv,2.6);col+=pow(rm.rgb,vec3(2.2))*rm.a*mf*sm(.62,.80,p)*M*.20*mix(1.,.28,up);}}
col=lay(col*1.2,j,vec3(1.04,1.,.97)*(mix(.30,.74,near)+.30*sw),vec3(1.,.95,.90)*pow(L,6.)*(sw*.6+.06)+fire(u,p*22.+T*1.15,.40*near+.5*sw+hand(q))+j.rgb*hand(q)*.12);
col=scr(col,vec3(1.,.95,.90)*.85*(star(hq-c-vec2(-.10,.045)*S,.13)*sm(.30,.42,p)*(1.-sm(.54,.68,p))+star(hq-c-vec2(-.33,-.045)*S,.09)*sm(.70,.76,p)*(1.-sm(.80,.88,p))+star(hq-c-vec2(.27,.135)*S,.09)*sm(.80,.86,p)*(1.-sm(.90,.97,p))+star(hq-c-vec2(.095,.055)*S,.13)*sm(.92,1.,p)));
/* a touch: the broken light, and one slow wave of the three outlines behind it */
if(K>0.){float t=1.-K,e2=pow(K,1.5),R1=1.15*(1.-exp(-t*2.2)),wd=.010+.050*t;vec2 x=q0-H.xy;vec3 b=texture(B1,f/R).rgb;b*=b*4.;float s1=circ(x,R1*.62),s2=oct(x,vec2(1.,.74)*R1*.80,.34*R1*.80);
 col+=(b*vec3(1.,.80,.90)*.75+vec3(1.,.52,.44)*(exp(-pow(s1/wd,2.))+exp(-pow(s2/wd,2.)))*.10*e2*sm(0.,.08,t))*(1.-.55*j.a);
 col+=fire(u,t*30.,2.2*e2)+j.rgb*j.a*e2*.16;}
fin(col,f);}
#endif
`;
/* ICON: real sand, grain by grain. The knot lies under it; the wind takes the sand away */
export const ICON = `
const vec2 A=vec2(.488,.521);
/* wind ripples: a long back, a short steep face, never two alike */
float rip(vec2 x){vec2 w=x+vec2(n2(x*1.9+3.),n2(x*2.3+11.))*.30+vec2(n2(x*6.),n2(x*6.4+5.))*.035;float a=(w.y*.93-w.x*.37)*7.0+1.0*n2(x*1.2+20.)+T*.018,t=fract(a),f=t<.72?sm(0.,1.,t/.72):1.-sm(0.,1.,(t-.72)/.28);return f*(.35+.65*n2(x*2.1+7.));}
float low(vec2 x){return .0165*rip(x)+.026*n2(x*1.4+2.);}
/* the grains: a tile of sand made once (GRAIN), each stone with its own colour, tilt and glint */
vec4 grain(vec2 x,out vec3 tl){vec4 t=texture(P,x*mix(400.,540.,M)/80.,-.9);tl=vec3((t.xy-.5)*4.,t.z*1.25);float h=t.a;vec3 c=mix(vec3(.47,.290,.170),vec3(.66,.455,.290),fract(h*7.));c=mix(c,vec3(.82,.72,.60),sm(.92,.97,h));c=mix(c,vec3(.27,.165,.11),sm(.08,.03,h));return vec4(c*(.70+.30*sm(.85,.15,tl.z)),h);}
void main(){vec2 f=gl_FragCoord.xy-V,q=(f-.5*R)/R.y;float W=R.x/R.y,up=sm(.42,.60,p),S=mix(1.16,mix(.90,.66,up)*min(1.,W/.75),M);vec2 c=vec2(mix(-.16*min(W,2.15),0.,M),mix(.005,mix(.045,.226,up),M)),F=c+vec2(.0,.018)*S,q0=q;q=cam(q,F);
vec2 u=uvj(q,c,A,S);float op=sm(.03,.70,p);
/* how much sand is still on it: the wind works from the left */

#ifdef LOW
float nz=.16*(n2(q*5.+3.)-.5)+.10*(n2(q*17.)-.5);
#else
vec4 b0=texture(B0,f/R),b1=texture(B1,f/R);float nz=(b1.a-.5)/3.,lo=b1.r/14.;
/* a touch presses the sand: a hollow under the finger that fills again, and a low wave that runs from it. qg: where the grains were carried */
vec2 qg=q,kh=vec2(0);if(K>0.){float t=1.-K;vec2 x=q0-H.xy;float r_=max(length(x),1e-3);x/=r_;r_*=1.+.14*(n2(q0*13.)-.5);float R1=.06+.95*(1.-exp(-t*2.1)),w=.030+.050*t,e_=pow(K,1.25)*sm(0.,.035,t),g1=(r_-R1)/w,wv=exp(-g1*g1),g2=r_/.085,cr=exp(-g2*g2);kh=x*(-2.*g1/w*wv*.0125*e_*exp(-R1*.9)+2.*g2/.085*cr*.030*e_-2.*((r_-.13)/.045)/.045*exp(-pow((r_-.13)/.045,2.))*.0085*e_);qg=q-x*(wv*.020+cr*.030)*e_;}
#endif
float fz=(q.x-c.x)*.62+(q.y-c.y)*.22+nz;float cv=mix(.108,-.020,sm(-.34,.34,op*1.62-.52-fz));
vec3 sun=normalize(vec3(-.78,.40,mix(.20,.40,op)));
#ifdef LOW
float A5=jw(u,3.6).a;
/* sand laid over the piece still shows its shape */
float e=.0045;vec2 dh;{float a=0.,b=0.;vec2 ex=vec2(e,0),ey=vec2(0,e);float d5x=jw(uvj(q+ex*3.,c,A,S),2.3).a-jw(uvj(q-ex*3.,c,A,S),2.3).a,d5y=jw(uvj(q+ey*3.,c,A,S),2.3).a-jw(uvj(q-ey*3.,c,A,S),2.3).a;dh=vec2(low(q+ex)-low(q-ex),low(q+ey)-low(q-ey))/(2.*e)*(1.-.62*sm(.02,.09,cv)*A5)+vec2(d5x,d5y)*(.011+.011*sm(.0,.09,cv))/(6.*e);}
float sh=1.;{float h0=low(q);for(int i=1;i<=9;i++){float t=float(i)*.0125;float o=low(q+sun.xy/length(sun.xy)*t)-h0-t*sun.z/length(sun.xy)*.62;sh=min(sh,1.-sm(-.0015,.0065,o));}}
vec2 v=vec2(q.x*.95+q.y*.30,q.y*.95-q.x*.30);float tt=T*1.15+p*30.,na=n2(vec2(v.x*2.2-tt*1.4,v.y*9.+n2(v*3.)*2.))*n2(vec2(v.x*5.-tt*2.6,v.y*26.)),nb=n2(vec2(v.x*9.-tt*5.,v.y*90.));
float sl=pow(n2(vec2(v.x*3.2-tt*2.1,v.y*15.+n2(v*4.+tt*.2)*2.4)),2.6)*n2(vec2(v.x*13.-tt*8.,v.y*150.));
O=vec4(dh*.5+.5,sh,1);O1=vec4(low(q)*14.,pow(na,1.8)*(.45+1.1*nb*nb),sl,nz*3.+.5);}
#else
float A3=jw(u,3.4).a,al=jw(u,1.).a;float jh=.088*sm(.0,.80,A3);vec2 dh=(b0.xy-.5)*2.+kh;float sh=b0.z;vec3 tl;vec4 gr=grain(qg,tl);
vec3 n=normalize(vec3(-dh*1.55+tl.xy*.62,1.));vec3 n0=normalize(vec3(-dh*1.55,1.));
/* the shade the piece throws, soft with distance */
vec2 so=vec2(-.030,-.017)*sm(.05,-.02,cv);float js=max(jw(u+so*.45,2.2).a*.95,max(jw(u+so,3.0).a*.85,jw(u+so*1.7,3.8).a*.55));js*=sm(.075,-.005,cv);
float df=max(dot(n,sun),0.)*mix(.10,1.,sh)*(1.-.88*js),dw=.5+.5*n0.z;vec3 sc=mix(vec3(2.15,1.30,.70),vec3(1.86,1.32,.86),op);
vec3 col=gr.rgb*(sc*df+mix(vec3(.150,.098,.082),vec3(.135,.100,.096),op)*dw*(1.-.55*js));
/* here and there a grain catches the sun */
vec3 hv=normalize(sun+vec3(.12*sin(T*.4+gr.w*40.),0.,1.));col+=vec3(1.,.86,.62)*pow(max(dot(n,hv),0.),60.)*step(.80,gr.w)*sh*(1.-js)*(.7+.8*op);
col+=gr.rgb*vec3(.5,.26,.11)*pow(1.-n0.z,1.5)*.25;
float vg=dot((q0-vec2(mix(-.16*min(W,2.15),0.,M),.05))*vec2(.62,.9),(q0-vec2(mix(-.16*min(W,2.15),0.,M),.05))*vec2(.62,.9));col*=mix(1.,.10,sm(.08,1.05,vg))*.80;
/* the wind: veils of sand low over the ground, and single grains in flight */
float wi=.35*K*K+sm(.02,.12,p)*(1.-sm(.60,.86,p)*(.52+.22*sin(T*.43)+.12*sin(T*1.07+1.)));if(wi>0.){vec2 v=vec2(q.x*.95+q.y*.30,q.y*.95-q.x*.30);float tt=T*1.15+p*30.,ve=b1.g*1.35;col+=gr.rgb*vec3(1.5,1.12,.78)*b1.b*wi*1.05*(.35+.65*op);col=mix(col,vec3(.62,.42,.26)*(.30+.55*op)*mix(1.,.3,sm(.2,1.1,vg)),clamp(ve*wi*.85,0.,.85));
 for(int l=0;l<3;l++){float k=float(l);vec2 g=vec2(v.x*(26.+k*14.)-tt*(9.+k*4.),v.y*(88.+k*46.));vec2 id=floor(g),b2=fract(g)-.5;float h=h2(id+k*19.);if(h>.90){b2-=vec2(h2(id+3.)-.5,h2(id+8.)-.5)*.5;float d=exp(-b2.x*b2.x*26.-b2.y*b2.y*60.);col+=vec3(1.,.70,.40)*d*wi*(h-.90)*4.2*(.5+.5*op);}}}
/* the piece: seen where it stands higher than the sand; grains creep over its edge and some stay on it */
float jit=(gr.w-.5)*.026*(1.-tl.z*.6)*sm(-.02,.03,cv+.012);float vis=al*sm(-.0025,.0025,jh-(cv+.012+.35*(lo-.030))+jit);float stay=step(.5,gr.w)*step(gr.w,.6)*sm(.62,.40,tl.z)*(1.-sm(.20,.40,p));vis*=1.-stay*sm(.2,.8,.5+nz*2.4+.25*(1.-op));
vec4 j=jw(u,dof(q,F));j.a=vis;float L=dot(j.rgb,vec3(.33));float ln=sm(-.35,.35,(q.y-c.y)-(q.x-c.x)*.35+mix(-.55,.95,sm(.10,.66,p)));float ed=ln*(1.-ln)*4.;float ao=sm(.0,.055,jh-cv);
col=lay(col*1.10,j,mix(vec3(.60,.48,.36),vec3(.94,.86,.76),ln)*mix(.55,1.,ao)+ed*vec3(.40,.26,.13),vec3(1.,.88,.66)*pow(L,6.)*(ed*.6+.14*ln)+fire(u,p*22.+T*1.15,.20+.42*ln+.3*ed+hand(q))*ao+j.rgb*hand(q)*.12);
col=scr(col,vec3(1.,.93,.80)*.85*(star(q-c-vec2(-.10,.17)*S,.09)*sm(.60,.68,p)*(1.-sm(.74,.86,p))+star(q-c-vec2(.062,.062)*S,.12)*sm(.80,.95,p)*(.8+.2*sin(T*1.3))));
if(K>0.)col+=fire(u,(1.-K)*28.,1.2*pow(K,1.4));
fin(col,f);}
#endif
`;
/* the sand a finger throws up: each grain a small stone of its own, that rises toward the eye, falls back and leaves a shade where it lands */
export const SANDV = `#version 300 es
precision highp float;uniform vec2 R;uniform float p,T,M,K;uniform vec3 H;out vec4 q_;out vec3 c_;out float a_;
#define sm(a,b,x) smoothstep(a,b,x)
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
void main(){float N=1100.,k=float(gl_InstanceID),shade=k<N?1.:0.;k=mod(k,N);float W=R.x/R.y,t=(1.-K)*1.7,big=pow(h1(k+1.3),7.),an=h1(k+2.1)*6.28318,up=.35+.65*h1(k+3.7),life=(.38+.62*h1(k+4.9))*(1.-.25*big),x=t/life;
if(x>=1.||x<=0.){gl_Position=vec4(2,2,0,1);return;}
float far=(.05+.62*pow(h1(k+6.1),1.6))*mix(1.,.72,M),z=up*life*4.*x*(1.-x)*.30;vec2 dir=vec2(cos(an),sin(an))*(1.+.25*sin(an*5.+3.)),g=H.xy+dir*(.012+far*(1.-pow(1.-x,1.7)));
float s=(.0011+.0016*h1(k+8.3)+.0042*big)*mix(1.,.95,M)*(1.+z*3.2);vec2 v=dir*far;float ln=1.+min(1.6,length(v)*1.4)*(1.-x);
vec2 o=shade>.5?g+vec2(.78,-.40)*z*.55:g+vec2(0.,z*.55);float px=1./R.y;s=max(s,px*.75);
vec2 e=vec2((gl_VertexID&1)*2-1,(gl_VertexID>>1)*2-1)*(shade>.5?1.6+z*9.:1.25),d=normalize(v+1e-5);if(shade>.5)ln=1.;vec2 w=d*e.x*ln+vec2(-d.y,d.x)*e.y;
q_=vec4(e,shade,h1(k+9.9)*6.28);float h=h1(k+11.7);c_=mix(vec3(.40,.245,.140),vec3(.70,.49,.31),fract(h*7.));if(h>.90)c_=vec3(.86,.76,.62);if(h<.07)c_=vec3(.22,.135,.09);c_*=1.+.35*sm(0.,.25,z);
a_=(shade>.5?.34/(1.+z*20.):1.)*sm(0.,.03,x)*sm(1.,.94,x);o+=w*s;gl_Position=vec4(o.x*2./W,o.y*2.,0,1);}`;
export const SANDF = `#version 300 es
precision highp float;in vec4 q_;in vec3 c_;in float a_;out vec4 O;
void main(){vec2 n=q_.xy;float l=length(n);if(q_.z>.5){float a=exp(-l*l*1.5)*a_;O=vec4(vec3(.035,.018,.008)*a,1.-a);return;}
float an=atan(n.y,n.x)+q_.w;l*=1.+.10*sin(an*3.)+.06*sin(an*5.+1.);float w=fwidth(l),a=smoothstep(1.+w,1.-w,l)*a_;if(a<.01)discard;vec3 m=normalize(vec3(n+.25*vec2(sin(q_.w),cos(q_.w)),.75));float d=max(dot(m,normalize(vec3(-.78,.40,.55))),0.);vec3 c=c_*(vec3(.20,.15,.12)+vec3(1.65,1.36,1.02)*d)+vec3(1.,.88,.66)*pow(max(dot(m,normalize(vec3(-.45,.25,1.))),0.),40.)*.35;c=pow(c*1.05,vec3(1./1.9));O=vec4(c*a,1.-a);}`;
/* the sand itself, made once: 80 by 80 stones on a tile that repeats without a seam */
export const GRAIN = `#version 300 es
precision highp float;out vec4 O;uniform float N;
float h2(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
void main(){vec2 g=gl_FragCoord.xy/N*80.;g+=vec2(sin(g.y*.0785398*3.),sin(g.x*.0785398*4.))*.8;vec2 id=floor(g),b=fract(g);float d1=9.,h=0.;vec2 bd=vec2(0);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 o=vec2(i,j),c=mod(id+o,80.),r=o+vec2(h2(c),h2(c+47.))*.9+.05-b;float k=h2(c+91.);float d=dot(r,r)*(.75+.6*k);if(d<d1){d1=d;h=k;bd=r;}}
 vec2 t=-bd*1.55+(vec2(h2(vec2(h*77.,3.)),h2(vec2(h*31.,9.)))-.5)*.95;O=vec4(t*.25+.5,sqrt(d1)/1.25,h);}`;

