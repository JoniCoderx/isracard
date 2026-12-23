/* five worlds, computed on the reader's own graphics chip at the screen's own resolution. The piece is its photograph */
export const HEAD = `#version 300 es
precision highp float;precision highp sampler2D;
uniform vec2 R,V;uniform float p,T,M,C;uniform sampler2D J;out vec4 O;
#define sm(a,b,x) smoothstep(a,b,x)
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float n2(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 q){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(q);q=mat2(1.6,1.2,-1.2,1.6)*q+7.;a*=.5;}return s;}
/* the photograph: A its own centre, c where that is on the stage, S its size in stage heights */
vec2 uvj(vec2 q,vec2 c,vec2 A,float S){return A+vec2(q.x-c.x,c.y-q.y)/S;}
/* the piece hangs: it comes nearer and swings on its chain, less and less, until it is still */
vec2 hang(vec2 q,vec2 c,float a){float t=a*sin(p*8.+.9)*pow(1.-p,1.35),k=1.;vec2 v=c+vec2(0.,.95);q=c+(q-c)*k;float C=cos(t),N_=sin(t);q-=v;return v+vec2(C*q.x+N_*q.y,C*q.y-N_*q.x);}
vec4 jw(vec2 u,float b){u=(u*2048.+vec2(300,600))/2648.;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0);return texture(J,u,b);}
/* the camera begins inside the stone and draws back, slowly, until the whole piece and its world are there */
float zm(){float e=1.-sm(0.,.80,C);return 1.+mix(2.1,1.7,M)*e*e*(.55+.45*e);}
vec2 cam(vec2 q,vec2 F){float Z=zm(),k=clamp((Z-1.)/1.7,0.,1.);k=k*k*(3.-2.*k);vec2 P=mix(F,vec2(mix(-.10*R.x/R.y,0.,M),mix(0.,.10,M)),k);return F+(q-P)/Z;}
/* what is away from the point in focus is a little soft, as with a real lens close to its subject */
float dof(vec2 q,vec2 F){return -.5+min(2.3,max(0.,length(q-F)*zm()-.34)*2.6)*clamp((zm()-1.)*1.1,0.,1.);}
/* close up, the world behind is only soft lights in the dark */
float near_(){return clamp((zm()-1.)*1.05,0.,1.);}
vec3 bokeh(vec3 c,vec2 q,vec3 t){float n=near_();if(n<.002)return c;vec3 a=vec3(0);float W=R.x/R.y;for(int i=0;i<9;i++){float k=float(i),z=.4+h1(k+2.)*.9;vec2 o=vec2((h1(k)-.5)*(W+.2),(h1(k+31.)-.5)*1.1)+vec2(.10*sin(T*.07*z+k),-C*.55*z+.12);float ra=(.10+.20*h1(k+5.)),d=length(q-o);a+=t*mix(vec3(1),vec3(1.2,.95,.75),h1(k+9.))*exp(-d*d/(ra*ra)*2.6)*(.10+.34*h1(k+17.))*(.75+.25*sin(T*.5+k*2.));}return c*mix(1.,.30,n)+a*n;}
/* the fire: each facet answers the light at its own angle, and splits it */
vec3 fire(vec2 u,float ph,float s){vec4 t=jw(u,1.2);float L=dot(t.rgb,vec3(.33)),a=max(t.r,max(t.g,t.b))-min(t.r,min(t.g,t.b)),g=sm(.20,.07,a)*sm(.18,.55,L)*t.a;float w=L*19.+(u.x*1.25+u.y)*118.+sin(u.x*61.)*1.7+cos(u.y*53.)*1.7;vec3 x=max(sin(w+ph+vec3(0.,.42,.84)),0.);x*=x;x*=x;x*=x;x*=x;vec3 y=max(sin(w*.61-ph*.7+2.+vec3(.8,.4,0.)),0.);y*=y;y*=y;y*=y;y*=y;return (x*.85+y*.6)*g*s;}
/* a clean star of light */
float star(vec2 d,float s){d/=s;float r=length(d);return exp(-r*r*9.)*1.2+.05/(.05+r*r*14.)*exp(-r*1.6)+(exp(-abs(d.y)*46.)*exp(-abs(d.x)*2.6)+exp(-abs(d.x)*46.)*exp(-abs(d.y)*3.4))*.55;}
vec3 tone(vec3 c){c=max(c,0.);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(c,vec3(1./2.2));}
vec3 lay(vec3 c,vec4 j,vec3 l,vec3 g){c=tone(c);vec3 k=j.rgb;k=mix(k,k*k*(3.-2.*k),.45);return mix(c,k*pow(max(l,0.),vec3(.4545))+g,j.a);}
vec3 scr(vec3 c,vec3 a){a=max(a,0.);return c+a*(1.-min(c,1.)*.75);}
void fin(vec3 c,vec2 f){c+=(h2(f+fract(T)*7.)+h2(f+3.7)-1.)/255.;O=vec4(c,1);}
`;
/* DUET: still black water. The piece comes down, touches it, and the water closes over it: we go under with it, into bubbles and light */
export const DUET = `
const vec2 A=vec2(.487,.53);const vec2 TIP=vec2(.735,.704);
vec3 sky(vec2 q,vec2 c){float g=exp(-pow(length((q-c-vec2(0,.02))*vec2(.62,1.)),2.)*3.4);return vec3(.0010,.0022,.0052)+vec3(.0055,.0165,.0400)*g+vec3(.020,.048,.090)*pow(g,4.)*.55;}
/* the net of light that water throws on what is under it */
float net(vec2 u,float t){vec2 a=mod(u*6.28318,6.28318)-250.,i=a;float c=1.;for(int n=0;n<4;n++){float k=t*(1.-3.5/float(n+1));i=a+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x));c+=1./length(vec2(a.x*.005/sin(i.x+k),a.y*.005/cos(i.y+k)));}c=1.17-pow(c/4.,1.4);return clamp(pow(abs(c),8.),0.,1.6);}
float edge(float x,float cx){float hit=clamp((p-.40)/.34,0.,1.);float w=.010*sin(x*4.3+T*1.1)+.006*sin(x*9.7-T*1.7)+.003*sin(x*21.+T*2.6);float n=x-cx;float t=clamp((p-.36)/.46,0.,1.),y=t+.13*sin(6.2832*(t-.43)+3.1416)-.055,m=sqrt(n*n+.006);return mix(-.70,.92,y)+w*(.4+.6*sm(0.,.12,t))+.050*exp(-n*n*9.)*sin(hit*17.)*(1.-hit)*(1.-hit)-.022*exp(-m*4.)*sin(m*24.-hit*30.)*(1.-hit)*sm(0.,.08,hit);}
/* air in water: dark at its rim, the light of the surface gathered above and below */
void bub(inout vec3 col,vec2 q,vec2 o,float r,float a){vec2 n=(q-o)/r;float l=length(n);if(l>1.)return;float e=sm(.55,1.,l);float w=fwidth(l)*1.5+.02;vec3 c=col*(1.10-.62*e)+vec3(.020,.055,.10)*(1.-e)*.6;
c+=vec3(.75,.92,1.)*(pow(max(dot(n,vec2(-.38,.925)),0.),7.)*sm(.62,.86,l)*sm(1.,.93,l)*.85+pow(max(dot(n,vec2(.30,-.954)),0.),5.)*sm(.70,.92,l)*sm(1.,.95,l)*.30);c+=vec3(1.)*exp(-dot(n-vec2(-.34,.42),n-vec2(-.34,.42))*46.)*.85;col=mix(col,c,sm(1.,1.-w,l)*a);}
void main(){vec2 f=gl_FragCoord.xy-V,q=(f-.5*R)/R.y;float S=mix(1.02,.76*min(1.,R.x/R.y/.75),M),W=R.x/R.y,cx=mix(-.16*W,0.,M),yh=mix(-.02,.02,M),yc=mix(-.185,-.055,M);
float dn=sm(0.,.42,p),un=sm(.42,.74,p),gap=mix(mix(.30,.20,M),-.012,dn)+mix(.10,.085,M)*un;vec2 tip=vec2((TIP.x-A.x)*S,-(TIP.y-A.y)*S);vec2 c=vec2(cx,yc+gap-tip.y);
vec2 F=c+vec2(.004,-.002)*S,q0=q;q=cam(q,F);vec2 lc=vec2(cx,mix(.16,.22,M));vec2 w=vec2(cx+tip.x,yc);
/* the line of the water on the lens */
float yn=edge(q0.x,cx),s=q0.y-yn,wet=sm(.0025,-.0025,s),px=1.5/R.y;float lens=exp(-s*s*2600.);vec2 bend=vec2(0.,-s*lens*1.35);q+=bend/zm();
vec3 col=vec3(0);float tr=clamp((p-.375)/.42,0.,1.);
if(wet<1.){col=sky(q,lc);if(q.y<yh){float d=max(yh-q.y,1e-4),z=1./d,zc=1./(yh-yc);vec2 P=vec2((q.x-w.x)*z,(z-zc)*.55)/zc;float r=length(P);vec2 dir=P/max(r,1e-3);
 float front=2.6*pow(tr,.7),g=0.;if(tr>0.){float k=mix(46.,24.,tr);float env=exp(-pow((r-front*.72)/(.08+front*.42),2.))*sm(front+.10,front-.02,r)*(1.-.45*tr)/(1.+r*.7);g=sin((r-front)*k)*env*1.5;}
 float am=(n2(vec2(q.x*z*1.1+T*.05,z*2.2-T*.12))-.5)*.10+(n2(vec2(q.x*z*2.7-T*.07,z*5.-T*.2))-.5)*.05;
 vec2 n=dir*g*1.15+vec2(am*.5,am);float fr=mix(.92,.42,sm(0.,.34,d));vec2 o=vec2(n.x*.055,n.y*.080)*(.35+d*2.2);
 vec3 rf=sky(vec2(q.x+o.x*1.5,2.*yh-q.y+o.y*2.6),lc);rf+=vec3(.10,.19,.32)*pow(max(n.y*.9+.02,0.),1.6)*exp(-pow((q.x-lc.x)*1.05,2.)*2.)*1.6;rf*=1.-.75*max(-n.y,0.)*sm(.0,.1,d);
 vec2 m=vec2(q.x+o.x*.42,2.*yc-q.y+o.y*.42);vec4 k=vec4(0);float bl=(.0015+.020*sm(.02,.36,yc-q.y));for(int i=0;i<9;i++){float a=(float(i)-4.)/4.;vec4 e=jw(uvj(m+vec2(a*bl*.22*(fract(a*7.3)-.5)*2.,a*bl),c,A,S),1.);k+=vec4(e.rgb*e.a,e.a)/9.;}k.rgb=pow(k.rgb/max(k.a,1e-3),vec3(2.2));float fall=exp(-max(yc-q.y,0.)*1.6);
 col=mix(col,rf*vec3(.86,.95,1.05)*fr,sm(0.,.012,d));col=mix(col,k.rgb*vec3(.46,.66,.95)*.36*fall+col*.4,k.a*.92*fall*sm(-.004,.004,yc-q.y+max(gap,0.)));}
 col=bokeh(col,q0,vec3(.05,.13,.30))*1.25;}
/* under the surface */
float dp=max(yn-q0.y,0.);vec2 u=uvj(q,c,A,S);float ct=0.;
if(wet>0.){float y=q0.y;vec3 un_=mix(vec3(.0006,.0024,.0085),vec3(.0040,.0270,.0720),sm(-.62,.80,y+.10*sin(q0.x*1.4)));un_+=vec3(.010,.052,.105)*exp(-length((q0-vec2(cx-.05,.42))*vec2(.75,1.))*2.6);
 vec2 L=q0-vec2(cx-.22,1.25);float an=L.x/max(-L.y,.05);float ray=n2(vec2(an*7.+T*.05,T*.11))*n2(vec2(an*17.-T*.07,3.+T*.08));ray=pow(ray,1.5)*2.6;un_+=vec3(.020,.078,.135)*ray*sm(-.75,.55,y)*exp(-abs(an)*.9);
 un_+=vec3(.045,.15,.24)*net(vec2(q0.x*.34+2.,exp(-dp*2.2)*.9)+.03*T*.2,T*.35)*exp(-dp*7.)*.8;un_*=mix(1.,.55,sm(.25*W,.5*W,q0.x)*(1.-M));
 un_+=vec3(.10,.30,.38)*exp(-dp*60.)*.55;vec2 wb=vec2(sin(q.y*26.+T*1.6),cos(q.x*22.-T*1.3))*.0011*(1.+3.*exp(-dp*9.));u=mix(u,uvj(q+wb,c,A,S),wet);ct=net(q*vec2(.85,.85)/S*1.05+vec2(T*.012,T*.02),T*.45);col=mix(col,un_,wet);}
vec4 j=jw(u,dof(q,F));float Lm=dot(j.rgb,vec3(.33));float sw=exp(-pow((q.x-cx+.60-1.35*sm(.02,.98,p))*2.0+(q.y-c.y)*.7,2.)*2.2);
/* the shade of the piece in the water behind it */
col*=1.-.38*wet*jw(u+vec2(-.02,-.05),4.6).a;
vec3 dry=vec3(.88,.95,1.06)*(.42+.30*sw+.12*dn),wat=vec3(.70,.93,1.08)*(.34+.20*sm(.3,-.35,-(q.y-c.y))+1.5*ct*exp(-dp*.25)+.10*sw);
float st=max(sm(1.15,.85,length(mat2(.966,-.259,.259,.966)*(u-vec2(.31,.515))/vec2(.150,.088))),sm(1.15,.85,length(mat2(.985,-.174,.174,.985)*(u-vec2(.63,.583))/vec2(.165,.105))));
col=lay(col,j,mix(dry,wat,wet),mix(vec3(.95,1.,1.08)*pow(Lm,7.)*sw*.40,vec3(.62,.92,1.)*pow(Lm,4.)*(ct*.55+.05),wet)+fire(u,p*22.+T*.55,(.45+.5*sw)*st*mix(1.,.85,wet)));
/* bubbles. The plunge drags air down with it: it spreads all around the piece, hangs for a moment, and climbs */
if(p>.40){float pl=sm(.55,.66,p),lf=max(p-.60,0.);
 /* the veil: hundreds of fine ones */
 if(pl>0.&&s<0.){vec2 z=(q0-c-vec2(0.,.02+lf*.55))/vec2(.43*S+.06,.25+lf*.75);float ms=exp(-dot(z,z)*1.5)*pl*(1.-.58*sm(.76,.98,p))*sm(0.,-.05,s);
  for(int l=0;l<4;l++){float k=float(l),sc=17.+k*15.;vec2 g=(q0-vec2(.012*sin(q0.y*14.+T*.7+k*2.),lf*(1.35-.16*k)+T*(.040-.006*k)))*sc+k*17.3;vec2 id=floor(g),b=fract(g);float h=h2(id+k*31.);if(h<ms*1.05){float r=(.08+.30*pow(h2(id+5.),2.2));vec2 o=.5+(vec2(h2(id+9.),h2(id+13.))-.5)*(1.-2.*r-.06);bub(col,b,o,r,.92);}}}
 /* the ones you can follow with the eye */
 for(int i=0;i<76;i++){float k=float(i),x=(h1(k+1.)-.5)*.74,hh=h1(k+13.);float r=(.0034+.0085*hh+.026*pow(hh,8.))*mix(1.,.85,M),ti=(i<52?.545+.11*h1(k+3.):.66+.34*h1(k+3.)),t=max(p-ti,0.);
  float drag=(i<52?1.:.25)*(.05+.20*h1(k+33.))*(1.-exp(-t*34.)),up_=t*(.55+r*40.)+t*t*(1.6+r*30.)-drag;
  vec2 o=c+vec2(x*(1.+.45*(1.-exp(-t*22.))*(i<52?1.:0.)),-.17*x+(h1(k+7.)-.45)*.15)*S+vec2(sin(t*(9.+30.*h1(k+5.))+k*2.1+T*.5)*(.006+r*.7)*min(t*16.,1.)+(h1(k+23.)-.5)*t*.20,up_);
  if(abs(q0.x-o.x)>r*1.15||abs(q0.y-o.y)>r*1.15)continue;float yy=edge(o.x,cx);if(p<ti)r*=sm(-.01,-.07,o.y-yy)*sm(.44,.55,p)*(.35+.65*sm(ti-.12,ti,p))+.0001;if(o.y>yy-r*.6||r<.0009)continue;bub(col,q0,o,r,1.);}
 /* and a fine stream that never quite stops */
 float on=sm(.56,.72,p);for(int i=0;i<22;i++){float k=float(i)+90.,v=.045+.05*h1(k+2.),r=.0018+.0062*pow(h1(k+4.),2.);float ph=fract(h1(k)+T*v);vec2 o=vec2(c.x+(h1(k+9.)-.5)*.62*S+sin(ph*26.+k)*.008,c.y+(h1(k+12.)-.5)*.10*S+ph*.9);if(o.y<.6)bub(col,q0,o,r*sm(0.,.06,ph),on);}}
/* the line itself: thin, bright, dark just beneath */
if(p>.34&&yn<.7){float ln=exp(-pow(s/.0022,2.));col=scr(col,vec3(.55,.80,.95)*ln*.55*(.5+.5*exp(-pow((q0.x-cx)*1.3,2.))));col*=1.-.42*exp(-pow((s+.0095)/.0060,2.));}
/* light */
vec2 g1=c+vec2(-.17,.05)*S,g2=c+vec2(.12,-.045)*S;col=scr(col,vec3(.9,1.,1.15)*.8*(star(q-g1,.075)*pow(sw,2.)*sm(.2,.32,p)*(1.-sm(.40,.5,p))+star(q-g2,.105)*sm(.80,.95,p)*(.75+.25*sin(T*1.3))));
fin(col,f);}`;
/* ÉCLIPSE: the sky happens inside the ring. The last light breaks out exactly at the diamond */
export const ECLIPSE = `
const vec2 A=vec2(.527,.542);const vec2 ST=vec2(.685,.713);
void main(){vec2 f=gl_FragCoord.xy-V,q=(f-.5*R)/R.y;float S=mix(1.12,.68*min(1.,R.x/R.y/.75),M);vec2 c=vec2(mix(-.16*R.x/R.y,0.,M),mix(0.,.185,M));
vec2 F=c+vec2(ST.x-A.x,A.y-ST.y)*S;q=cam(q,F);float rs=.185*S,cv=sm(.0,.66,p),out_=sm(.74,1.,p);vec2 dg=normalize(vec2(ST.x-A.x,A.y-ST.y));vec2 sc=c,mc=c+mix(dg*-2.25*rs,vec2(0),1.-pow(1.-cv,1.55))-dg*rs*.055*out_;
vec2 d=q-sc;float r=length(d),rm=length(q-mc);float dk=sm(1.9*rs,.0,length(mc-sc));float tot=sm(.985,1.,dk);
/* sky: dusk falls as the moon covers the sun */
float gl=exp(-r*mix(1.9,3.2,dk));vec3 day=mix(vec3(.012,.0035,.0055),vec3(.40,.115,.036),gl*gl*.55+gl*.45)+vec3(1.,.42,.12)*exp(-r*7.)*.55,ni=vec3(.0035,.0045,.011)+vec3(.030,.030,.058)*exp(-r*2.4);vec3 col=mix(day,ni,pow(dk,1.6));
vec2 sg=q*R.y/ mix(9.,7.,M);vec2 id=floor(sg);float sr=h2(id+11.);if(sr>.985){vec2 o=fract(sg)-.5-(vec2(h1(sr*91.),h1(sr*37.))-.5)*.6;col+=vec3(.75,.85,1.)*exp(-dot(o,o)*60.)*(sr-.985)*46.*pow(dk,6.)*sm(rs*1.5,rs*3.,r);}
/* corona */
float an=atan(d.y,d.x);vec2 v=d/max(r,1e-4);float x=r/rs;float s1=fb(v*2.1+vec2(3.,x*.16)),s2=fb(v*7.+vec2(x*.10,9.)),s3=fb(v*23.+vec2(1.,x*.05));float lob=.62+.75*pow(abs(cos(an-.5)),1.6);
float str=mix(1.,(s1*1.25)*(.55+.9*s2)*(.72+.56*s3)*2.0,sm(1.,1.5,x))*lob;float ex=max(x-1.,0.);float cr=(exp(-ex*9.)*1.9+exp(-ex*2.7)*.62+.10/(.35+ex*ex*2.2)*exp(-ex*.55))*mix(1.,str,.92);float mask=sm(rs*.988,rs*1.004,rm);
col+=cr*vec3(1.,.93,.84)*pow(dk,11.)*mask*1.25;col+=vec3(1.,.28,.20)*exp(-ex*34.)*pow(dk,9.)*mask*.9*(.5+s2);
/* the sun itself */
float sd=sm(rs*1.004,rs*.992,r);float ld=.62+.38*sqrt(max(1.-x*x,0.));col=mix(col,vec3(9.,6.6,4.1)*ld,sd);col+=vec3(1.,.62,.30)*exp(-ex*4.)*.9*(1.-sd)*(1.-pow(dk,2.));
/* the moon */
float mo=1.-mask;float tex=fb((q-mc)/rs*3.2+4.)*.6+fb((q-mc)/rs*9.)*.4;vec3 mn=vec3(.006,.006,.009)*(.6+tex*1.6)*mix(1.,1.8,dk);col=mix(col,mn,mo*max(max(sd,exp(-ex*40.)*.92),sm(.82,.97,dk)));
/* the piece, lit by whatever light is left */
vec2 u=uvj(q,c,A,S);vec4 j=jw(u,dof(q,F));float L=dot(j.rgb,vec3(.33));float amb=mix(.86,.16,pow(dk,1.4));float rim=pow(dk,3.)*exp(-abs(r-rs*1.55)*7.);vec2 st=c+vec2(ST.x-A.x,A.y-ST.y)*S;float ds=length(q-st);
vec3 li=vec3(amb)*mix(vec3(1.10,.96,.88),vec3(.94,.94,1.),dk)+rim*vec3(1.10,1.02,.96)*.85+out_*vec3(1.12,1.04,.96)*(.16+.50*exp(-ds*5.));
vec2 bp=sc+dg*rs*.995;vec2 b=q-bp;float bl=out_;float br=length(b);
col+=vec3(1.,.90,.74)*bl*.0011/(br*br+.0011);
col=lay(col,j,li,vec3(1.,.95,.88)*pow(L,6.)*(rim*.35+out_*.8*exp(-ds*4.))+fire(u,p*22.+T*.55,.30+.45*out_));
/* the diamond ring */
float ry=0.;float ba=atan(b.y,b.x);ry=pow(abs(sin(ba*3.+.6)),26.)+.55*pow(abs(sin(ba*4.+1.9)),44.)+.35*pow(abs(cos(ba*7.)),60.);
col=scr(col,vec3(1.,.93,.82)*bl*(exp(-br*br*900.*(1.7-bl))*3.4+.0022/(br*br+.0022)*.95+ry*exp(-br*3.4)*.62*sm(0.,.05,br)));
fin(col,f);}`;
/* SILLAGE: a trail of light passes and leaves the piece behind it */
export const SILLAGE = `
const vec2 A=vec2(.503,.662);
float cur(float x,float k){return .058*sin(x*4.6-.55)*exp(-x*x*1.1)+k*(.030+.26*pow(abs(x),1.55))*(1.+.12*sin(x*3.+k*4.))+.05*x*sm(.2,1.6,abs(x));}
void main(){vec2 f=gl_FragCoord.xy-V,q=(f-.5*R)/R.y;float S=mix(1.42,.93*min(1.,R.x/R.y/.75),M),W=R.x/R.y;vec2 c=vec2(mix(-.16*W,0.,M),mix(-.005,.155,M));vec2 F=c+vec2(.093,.022)*S;vec2 q0=q;q=cam(q,F);vec2 d=q-c;d/=mix(1.,.62,M);
float hd=mix(-1.25,2.6,sm(.02,.92,p)*.5+.5*p),af=sm(.45,1.,p);
vec3 col=vec3(.0025,.0065,.0055)+vec3(.010,.042,.034)*exp(-dot(d*vec2(.75,1.25),d*vec2(.75,1.25))*2.2)*(.35+.65*sm(0.,.6,p));
float fd=sm(hd+.02,hd-.10,d.x),tl=exp(-max(hd-d.x,0.)*1.15);float br=fd*(tl*1.+.20*af);vec3 g=vec3(1.,.80,.50),w=vec3(1.,.95,.86);
float px=1.2/R.y/mix(1.,.62,M),acc=0.,soft=0.;
for(int i=0;i<34;i++){float a=float(i),k=(a-16.5)/16.5;float y=cur(d.x,k);float dy=(cur(d.x+.004,k)-y)/.004;float ds=abs(d.y-y)/sqrt(1.+dy*dy);float th=px*(.55+.5*h1(a));float it=.25+.75*h1(a+7.);it*=.62+.38*sin(d.x*(2.+3.*h1(a+3.))+a*2.);acc+=it*th*th/(ds*ds+th*th);soft+=it*.0011/(ds*ds*9.+.0016);}
col+=g*(acc*.62+soft*.040)*br;float hy=cur(hd,0.);vec2 hp=vec2(d.x-hd,(d.y-hy));float hv=1.-sm(1.9,2.5,hd);
col+=g*hv*(.0011/(dot(hp*vec2(.42,1.7),hp*vec2(.42,1.7))+.0011)+.045*exp(-length(hp)*4.))*sm(-1.2,-.9,hd);
/* fine dust carried along */
vec2 dg=vec2(d.x-hd*.12,d.y)*R.y/16.;vec2 id=floor(dg);float s=h2(id);if(s>.955){vec2 o=fract(dg)-.5-(vec2(h1(s*71.),h1(s*33.))-.5)*.7;float yy=abs(d.y)/(.05+.26*pow(abs(d.x),1.55));col+=g*exp(-dot(o,o)*130.)*(s-.955)*26.*br*sm(1.25,.4,yy);}
vec2 hq=hang(q,c,.05),u=uvj(hq,c,A,S);vec4 j=jw(u,dof(q,F));float L=dot(j.rgb,vec3(.33));float near=exp(-pow((d.x-hd)*2.1,2.)),lit=sm(hd+.30,hd-.35,d.x);
col=bokeh(col,q0,vec3(.16,.13,.055));
col=lay(col*1.25,j,vec3(1.04,1.,.95)*(.62*near_()+.030+.70*lit+.55*near+.10*af),vec3(1.,.95,.86)*pow(L,6.)*near*.6+fire(u,p*22.+T*.55,.06+.55*near_()+.5*lit+.4*near));
vec2 m=vec2(.097,.0)*S;float gl=sm(.62,.80,p);col=scr(col,w*.85*(star(hq-c-m,.11)*gl*(.8+.2*sin(p*38.))+star(hq-c-vec2(-.085,-.052)*S,.05)*sm(.5,.6,p)*(1.-sm(.72,.86,p))));
fin(col,f);}`;
/* TRIA: three shapes of light, one after another, and then one story */
export const TRIA = `
const vec2 A=vec2(.507,.641);
float circ(vec2 d,float r){return length(d)-r;}
float oct(vec2 d,vec2 b,float k){d=abs(d);float a=max(d.x-b.x,d.y-b.y),e=(d.x+d.y-(b.x+b.y-k))*.7071;return max(a,e);}
float pear(vec2 d,float r){d.x=-d.x;d.y=abs(d.y);float h=r*1.95;vec2 t=vec2(-h,0.);float sn=r/h,cs=sqrt(1.-sn*sn);vec2 n=vec2(-sn,cs);float a=dot(d-t,n);float pr=dot(d-t,vec2(cs,sn));return pr>h*cs?length(d)-r:a;}
float fac(vec2 d,float r,float n,float tb){float a=atan(d.y,d.x)/6.28318*n;float rr=length(d)/r;float f1=floor(a+.5),x=(a-f1)*6.28318/n;float pt=rr*cos(x)/cos(3.14159/n);float w=fwidth(rr)*1.2;
float in_=sm(tb+w,tb-w,pt);float k=floor(a*2.);float s2=.66+.50*h1(mod(k,n*2.)+n);float sr=.86+.3*h1(mod(f1,n)+3.);float x2=(abs(x)-3.14159/n);float st=sm(-w,w,rr*cos(x2)/cos(3.14159/n)-(tb+1.)*.56);return mix(mix(sr,s2,st),1.06,in_);}
float lit(float d,float s){return sm(s,-s,d);}
void main(){vec2 f=gl_FragCoord.xy-V,q=(f-.5*R)/R.y;float S=mix(1.36,.90*min(1.,R.x/R.y/.75),M),W=R.x/R.y;vec2 c=vec2(mix(-.16*W,0.,M),mix(-.01,.15,M));vec2 F=c+vec2(-.022,.0)*S;vec2 q0=q;q=cam(q,F);float k=mix(1.,.60*min(1.,W/.75),M);vec2 d=(q-c)/k;
float a=sm(.04,.30,p),b=sm(.24,.52,p),e=sm(.46,.74,p),j1=sm(.72,1.,p);
float gx=mix(1.,.80,j1),sf=mix(.012,.0035,j1);vec2 p1=vec2(-.46*gx,.0)+vec2(-.25,.10)*(1.-a),p2=vec2(0.,.0)+vec2(0,.26)*(1.-b),p3=vec2(.46*gx,.0)+vec2(.25,.10)*(1.-e);
float s1=circ(d-p1,.215),s2=oct(d-p2,vec2(.275,.20),.085),s3=pear(d-p3+vec2(.02,0),.195);
vec3 wall=vec3(.0055,.0022,.0026)+vec3(.030,.0105,.0115)*exp(-dot(d*vec2(.7,1.),d*vec2(.7,1.))*1.6);vec3 al=vec3(.62,.30,.27);
vec2 e2=abs(d-p2);float sd2=step(e2.y-.20,e2.x-.275);float b1=sm(-.0025,.0025,-s2-.045),b2=sm(-.0025,.0025,-s2-.092);float st=mix(mix(.72+.30*sd2,.98-.22*sd2,b1),1.08,b2);
float l1=lit(s1,sf)*a*fac(d-p1,.215,8.,.52),l2=lit(s2,sf)*b*st,l3=lit(s3,sf)*e*(d.x-p3.x>.0?mix(fac(vec2((d.x-p3.x)*.55,d.y-p3.y),.195,8.,.50),1.,0.):fac(d-p3,.195,8.,.50));float fall=1.-.30*dot(d*vec2(.7,1.),d*vec2(.7,1.));
vec3 li=(vec3(1.,.80,.68)*l1+vec3(1.,.74,.62)*l2+vec3(1.,.68,.58)*l3)*.62*fall;
li+=(vec3(1.,.7,.58)*(exp(-max(s1,0.)*9.)*a+exp(-max(s2,0.)*9.)*b+exp(-max(s3,0.)*9.)*e))*.045;
/* a bright, thin edge, as a lens leaves */
li+=vec3(1.,.86,.74)*(exp(-abs(s1+sf)/.003)*a+exp(-abs(s2+sf)/.003)*b+exp(-abs(s3+sf)/.003)*e)*.34;
/* the shadow of the piece on the wall behind it */
vec2 hq=hang(q,c,.05),u=uvj(hq,c,A,S);float sh=0.;sh+=jw(u+vec2(-.022,-.040),4.2).a*.55+jw(u+vec2(-.022,-.040),5.6).a*.45;li*=1.-.72*sh;
vec3 col=wall*(1.-.5*sh)+al*li;
vec4 j=jw(u,dof(q,F));float L=dot(j.rgb,vec3(.33));float x=(u.x-A.x);float w1=exp(-pow((x+.235)*6.5,2.)),w2=exp(-pow((x+.022)*6.5,2.)),w3=exp(-pow((x-.195)*6.5,2.));float on=w1*a+w2*b+w3*e;float al_=(a+b+e)/3.;
float fl=w1*sm(.16,.26,p)*(1.-sm(.30,.44,p))+w2*sm(.38,.48,p)*(1.-sm(.52,.66,p))+w3*sm(.60,.70,p)*(1.-sm(.74,.88,p));
col=bokeh(col,q0,vec3(.26,.10,.075));
col=lay(col*1.35,j,vec3(1.04,1.,.97)*(.66*near_()+.045+.52*al_+.34*min(on,1.)+.35*fl),vec3(1.,.95,.90)*pow(L,6.)*(fl*.55+.12*j1)+fire(u,p*22.+T*.55,.05+.6*near_()+.45*min(on,1.)+.4*fl));
col=scr(col,vec3(1.,.95,.90)*.85*(star(hq-c-vec2(-.245,.012)*S,.08)*fl*w1+star(hq-c-vec2(-.045,.028)*S,.09)*fl*w2+star(hq-c-vec2(.18,.015)*S,.08)*fl*w3+star(hq-c-vec2(.055,-.022)*S,.11)*sm(.86,1.,p)));
fin(col,f);}`;
/* ICON, the ground alone: it does not change, so it is found once for a size, and each frame only lights it */
export const GROUND = `
float dune(vec2 x){vec2 w=x+vec2(.55*n2(x*.42+3.),.35*n2(x*.37+9.));float a=w.x*.62+w.y*.86;float t=fract(a*.30+.35*n2(x*.21));float r=t<.70?sm(0.,1.,t/.70):1.-sm(0.,1.,(t-.70)/.30);r=mix(r,r*r,.4);float amp=.35+.65*n2(x*.23+5.);return r*amp*.62+.35*n2(x*.16+2.);}
float hgt(vec2 x){return dune(x);}
void main(){vec2 f=gl_FragCoord.xy-V,q=(f-.5*R)/R.y;vec3 ro=vec3(1.75,1.46,.70),rd=normalize(vec3(q.x,q.y-.10,1.25));O=uvec4(0u);float t=.6,hit=0.,lt=t;vec3 P;float dh=0.;
if(rd.y<.10){for(int i=0;i<96;i++){P=ro+rd*t;dh=P.y-hgt(P.xz);if(dh<.0007*t){hit=1.;break;}lt=t;t+=max(dh*.42,.004*t);if(t>26.)break;}
if(hit>0.){for(int i=0;i<6;i++){float m=.5*(lt+t);P=ro+rd*m;if(P.y<hgt(P.xz))t=m;else lt=m;}P=ro+rd*t;
 float e=.0016*t+.003;vec3 n=normalize(vec3(hgt(P.xz-vec2(e,0))-hgt(P.xz+vec2(e,0)),2.*e,hgt(P.xz-vec2(0,e))-hgt(P.xz+vec2(0,e))));
 O=floatBitsToUint(vec4(n,t));}}}`;
/* ICON: clean dunes at the first light of day */
export const ICON = `
const vec2 A=vec2(.488,.521);
float dune(vec2 x){vec2 w=x+vec2(.55*n2(x*.42+3.),.35*n2(x*.37+9.));float a=w.x*.62+w.y*.86;float t=fract(a*.30+.35*n2(x*.21));float r=t<.70?sm(0.,1.,t/.70):1.-sm(0.,1.,(t-.70)/.30);r=mix(r,r*r,.4);float amp=.35+.65*n2(x*.23+5.);return r*amp*.62+.35*n2(x*.16+2.);}
float hgt(vec2 x){return dune(x);}
uniform highp usampler2D N;
float rip(vec2 x){vec2 w=x+vec2(n2(x*1.7),n2(x*1.9+4.))*.28;float a=(w.x*.95+w.y*.32)*46.;return sin(a+1.4*sin(a*.5+n2(x*3.)*4.));}
void main(){vec2 f=gl_FragCoord.xy-V,q=(f-.5*R)/R.y;float S=mix(1.16,.80*min(1.,R.x/R.y/.75),M),W=R.x/R.y;vec2 c=vec2(mix(-.16*W,0.,M),mix(.005,.185,M));
float up=sm(.0,.82,p);float el=mix(-.05,.165,up);vec3 sun=normalize(vec3(mix(-.66,-.58,up),el,.80));
vec3 ro=vec3(1.75,1.46,.70),rd=normalize(vec3(q.x,q.y-.10,1.25));
float hz=max(rd.y,0.);float sa=max(dot(rd,sun),0.);vec3 lo=mix(vec3(.050,.013,.010),vec3(.62,.235,.085),up),hi=mix(vec3(.004,.004,.009),vec3(.060,.048,.060),up);
vec3 sky=mix(lo,hi,1.-exp(-hz*5.5))*.62;sky+=vec3(1.,.50,.18)*pow(sa,14.)*.42*(.25+up)+vec3(1.,.78,.48)*(sm(.0355,.0300,length(q-vec2(0,.10)-sun.xy/sun.z*1.25))*7.+pow(sa,900.)*1.1)*sm(-.05,-.02,el);
vec3 col=sky;vec4 gb=uintBitsToFloat(texelFetch(N,ivec2(f),0));
if(gb.w>0.){float t=gb.w;vec3 n=gb.xyz,P=ro+rd*t;{
 float rf=exp(-t*.42)*sm(.35,.9,n.y);float g=rip(P.xz)*.17*rf;n=normalize(n+vec3(g*.95,0,g*.32));
 float sd=1.;float s=.03;for(int i=0;i<26;i++){vec3 q2=P+sun*s;float h=q2.y-hgt(q2.xz);sd=min(sd,14.*h/s);if(h<0.||s>5.)break;s+=clamp(h*.6,.03,.35);}sd=sm(0.,1.,clamp(sd,0.,1.));
 float df=max(dot(n,sun),0.)*sd;vec3 al=vec3(.80,.47,.235);vec3 amb=mix(vec3(.020,.012,.016),vec3(.055,.034,.034),up)*(.45+.55*n.y);
 vec3 lc=mix(vec3(1.5,.50,.16),vec3(1.75,1.02,.56),up);col=al*(amb+lc*df*sm(-.05,.05,el));col+=al*vec3(1.,.55,.3)*pow(max(1.-dot(n,-rd),0.),4.)*.10*up;
 float gr=h2(floor(P.xz*900./(1.+t*2.)));col+=vec3(1.,.8,.5)*step(.9975,gr)*df*.5*exp(-t*.9);
 col=mix(col,sky,1.-exp(-pow(t*.062,2.)*1.5));}}
vec2 F=c+vec2(.0,.018)*S;vec2 q0=q;q=cam(q,F);vec2 hq=hang(q,c,.075),u=uvj(hq,c,A,S);
/* a quiet, darker air behind the piece, so nothing competes with it */
float ha=exp(-dot(q-c,q-c)*7.);col*=1.-.30*ha*up;
vec4 j=jw(u,dof(q,F));float L=dot(j.rgb,vec3(.33));float ln=sm(-.35,.35,(q.y-c.y)+(-(q.x-c.x))*.35+mix(-.75,.85,sm(.08,.70,p)));float ed=ln*(1.-ln)*4.;
col=bokeh(col,q0,vec3(.34,.17,.055));
col=lay(col*1.12,j,vec3(.66,.60,.54)*near_()*(1.-ln)+mix(vec3(.050,.040,.046),vec3(.90,.86,.82),ln)*mix(.85,1.,up)+ed*vec3(.55,.34,.18),vec3(1.,.88,.66)*pow(L,6.)*(ed*.7+.10*ln*up)+fire(u,p*22.+T*.55,.04+.5*near_()+.42*ln+.4*ed));
col=scr(col,vec3(1.,.93,.80)*.85*(star(hq-c-vec2(-.10,.17)*S,.09)*sm(.42,.52,p)*(1.-sm(.62,.78,p))+star(hq-c-vec2(.062,.062)*S,.12)*sm(.70,.88,p)+star(hq-c-vec2(-.079,-.145)*S,.06)*sm(.56,.66,p)*(1.-sm(.80,.92,p))));
fin(col,f);}`;
