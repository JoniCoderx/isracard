// a faceted stone, ray traced: gem <planes> <out.raw> <size> <spp> <ior> <disp> <aR> <aG> <aB> <tiltx> <tiltz> <env> <zoomspan>
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
typedef struct{double x,y,z;}V;typedef struct{V n;double d;int tag;}Pl;
static V v(double x,double y,double z){V r={x,y,z};return r;}static V ad(V a,V b,double k){return v(a.x+b.x*k,a.y+b.y*k,a.z+b.z*k);}static double dt(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}static V nz(V a){double l=1/sqrt(dt(a,a));return v(a.x*l,a.y*l,a.z*l);}
static Pl P[256];static int N,M;static int ENV;static unsigned long long rs=88172645463325252ULL;static double rn(){rs^=rs<<13;rs^=rs>>7;rs^=rs<<17;return (rs>>11)*(1.0/9007199254740992.0);}
static double sm(double a,double b,double x){double t=(x-a)/(b-a);t=t<0?0:t>1?1:t;return t*t*(3-2*t);}
// the studio: a tent of soft light, a dark place where the camera stands, black cards for contrast, small lamps for fire, a pale table below
static V L[16];static double LR[16],LP[16];static int NL;
static double env(V d){double y=d.y,az=atan2(d.x,d.z),el=acos(y>1?1:y<-1?-1:y)*57.29578;double e;
 if(ENV==1){ /* a room of soft lights: every facet holds a gradient, none is one flat tone */
  if(el>90)return .05+.10*sm(120,90,el);
  static const double B[11][4]={{24,20,8,1.9},{31,95,11,1.35},{27,170,9,1.7},{36,238,13,1.25},{25,300,8,1.8},{52,48,14,1.15},{57,132,12,.95},{50,205,15,1.1},{58,280,13,1.0},{54,342,11,1.2},{76,10,10,.6}};
  e=.10;for(int i=0;i<11;i++){double t=B[i][0]/57.29578,p=B[i][1]/57.29578;V b=v(sin(t)*sin(p),cos(t),sin(t)*cos(p));double g=acos(fmin(1,dt(d,b)))*57.29578/B[i][2];e+=B[i][3]*exp(-g*g*.5);}
  for(int i=0;i<NL;i++)if(dt(d,L[i])>LR[i])e+=LP[i];return e;}
 if(el>90){e=ENV==1?.30:.80;e*=1-.25*sm(90,130,180-el+90);return e;}
 double cards=.5+.5*cos(az*3+.7),c2=.5+.5*cos(az*5-1.1);
 double tent=1.18;double band=ENV==1?sm(6,10,el):sm(9,15,el);                       // the camera's own shadow
 e=(ENV==1?.22:.05)+band*tent;
 double dark=sm(.62,.86,cards)*sm(20,27,el)*(1-sm(48,56,el));e*=1-(ENV==1?.72:.86)*dark;      // three black cards
 double d2=sm(.72,.9,c2)*sm(56,60,el)*(1-sm(76,80,el));e*=1-.75*d2;
 e*=1-.30*sm(62,90,el);
 for(int i=0;i<NL;i++){double a=dt(d,L[i]);if(a>LR[i])e+=LP[i];}
 return e;}
static double fres(double ci,double n1,double n2,double*ct){double s2=n1/n2;s2=s2*s2*(1-ci*ci);if(s2>=1)return 1;double c=sqrt(1-s2);*ct=c;double a=(n1*ci-n2*c)/(n1*ci+n2*c),b=(n1*c-n2*ci)/(n1*c+n2*ci);return .5*(a*a+b*b);}
static int first(V o,V d,V*p,int*id){double t0=-1e9,t1=1e9;int k=-1;for(int i=0;i<N;i++){double nd=dt(P[i].n,d),h=P[i].d-dt(P[i].n,o);if(fabs(nd)<1e-12){if(h<0)return 0;continue;}double t=h/nd;if(nd<0){if(t>t0){t0=t;k=i;}}else if(t<t1)t1=t;}if(t0>=t1||k<0)return 0;*p=ad(o,d,t0);*id=k;return 1;}
int main(int c,char**a){FILE*f=fopen(a[1],"r");double w,h,l;if(fscanf(f,"%d %d %lf %lf %lf",&N,&M,&w,&h,&l)!=5)return 1;for(int i=0;i<N;i++)if(fscanf(f,"%lf %lf %lf %lf %d",&P[i].n.x,&P[i].n.y,&P[i].n.z,&P[i].d,&P[i].tag)!=5)return 1;fclose(f);double ST=c>15?atof(a[15]):1;if(ST!=1)for(int i=0;i<N;i++)if(P[i].n.y<-.01){P[i].n.y/=ST;double l=1/sqrt(dt(P[i].n,P[i].n));P[i].n=v(P[i].n.x*l,P[i].n.y*l,P[i].n.z*l);P[i].d*=l;}
 int S=atoi(a[3]),spp=atoi(a[4]);double ior=atof(a[5]),disp=atof(a[6]),ab[3]={atof(a[7]),atof(a[8]),atof(a[9])},tx=atof(a[10]),tz=atof(a[11]);ENV=atoi(a[12]);double span=atof(a[13]);
 NL=c>14?atoi(a[14]):7;for(int i=0;i<NL;i++){double az=i*2.399963+.4,el=(17+i*5.1)/57.29578;L[i]=v(sin(el)*sin(az),cos(el),sin(el)*cos(az));LR[i]=cos((1.5+.4*(i%3))/57.29578);LP[i]=ENV==1?14:16;}
 V d=nz(v(tx,-1,tz)),u=nz(v(1,tx,0)),q=v(u.y*d.z-u.z*d.y,u.z*d.x-u.x*d.z,u.x*d.y-u.y*d.x);if(q.z<0)q=v(-q.x,-q.y,-q.z);
 float*O=calloc((size_t)S*S*4,4);int g=(int)sqrt(spp);
 for(int y=0;y<S;y++)for(int x=0;x<S;x++){double R[3]={0,0,0},A=0;
  for(int s=0;s<g*g;s++){double px=((x+((s%g)+rn())/g)/S-.5)*span,py=(.5-(y+((s/g)+rn())/g)/S)*span;V o=ad(ad(ad(v(0,0,0),u,px),q,py),d,-5);V p;int id;int fl=0;V oo=o,dd=d;
   if(M&&px>0){oo.x=-oo.x;dd.x=-dd.x;fl=1;}
   if(!first(oo,dd,&p,&id)||(M&&P[id].tag==1))continue;A+=1;
   for(int ch=0;ch<3;ch++){double jit=(rn()-.5),nn=ior+disp*((ch-1)*.5+jit*.5);double ct,ci=-dt(P[id].n,dd);double F=fres(ci,1,nn,&ct);V r=ad(dd,P[id].n,2*ci);if(fl)r.x=-r.x;double er=env(r);double sum=F*(ENV==1&&er<4?er*.42:er);double T=1-F;V D=nz(v(dd.x/nn+P[id].n.x*(ci/nn-ct),dd.y/nn+P[id].n.y*(ci/nn-ct),dd.z/nn+P[id].n.z*(ci/nn-ct)));V X=p;int fx=fl,last=id;
    for(int b=0;b<48&&T>.004;b++){double t=1e9;int k=-1;for(int i=0;i<N;i++)if(i!=last){double nd=dt(P[i].n,D);if(nd>1e-12){double tt=(P[i].d-dt(P[i].n,X))/nd;if(tt<t){t=tt;k=i;}}}if(k<0)break;if(t<0)t=0;X=ad(X,D,t);T*=exp(-ab[ch]*t);
     if(P[k].tag==1){D.x=-D.x;X.x=-X.x;fx=!fx;last=k;continue;}
     double ci2=dt(P[k].n,D),ct2=0,F2=fres(ci2,nn,1,&ct2);if(F2<1){V e=nz(v(D.x*nn+P[k].n.x*(ct2-ci2*nn),D.y*nn+P[k].n.y*(ct2-ci2*nn),D.z*nn+P[k].n.z*(ct2-ci2*nn)));if(fx)e.x=-e.x;sum+=T*(1-F2)*env(e);}
     T*=F2;D=ad(D,P[k].n,-2*ci2);last=k;}
    R[ch]+=sum>6?6:sum;}
  }
  float*z=O+(y*(size_t)S+x)*4;if(A>0){z[0]=R[0]/A;z[1]=R[1]/A;z[2]=R[2]/A;}z[3]=A/(g*g);}
 f=fopen(a[2],"wb");fwrite(O,16,(size_t)S*S,f);fclose(f);return 0;}
