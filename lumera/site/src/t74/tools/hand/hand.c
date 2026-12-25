// jewels: faceted stones (convex, ray traced through) and round metal (capsules), under one studio.  rt scene out.raw W H spp
// scene lines:  view cx cy cz  ux uy uz  vx vy vz  spanx spany    (centre, right, up; looks along -(u x v))
//               metal r g b rough | env id rot below_r below_g below_b | cap x y z x y z r0 r1 | end (closes a group) | gem file ior disp  ax ay az  bx by bz  cx cy cz  tx ty tz (columns are the stone's x,y(up),z axes, scaled)
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
typedef double D;typedef struct{D x,y,z;}V;
static inline V v(D x,D y,D z){V r={x,y,z};return r;}static inline V ad(V a,V b,D k){return v(a.x+b.x*k,a.y+b.y*k,a.z+b.z*k);}static inline D dt(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}static inline V nz(V a){D l=1/sqrt(dt(a,a));return v(a.x*l,a.y*l,a.z*l);}static inline V cr(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
typedef struct{V a,b;D r;}Cap;typedef struct{V c;D r;int i0,n;}Grp;static Cap*C;static int nC;static Grp*G;static int nG;static int g0;
typedef struct{V n;D d;int tag;}Pl;typedef struct{Pl p[200];int N,M;D ior,disp;V X,Y,Z,T;D s;V c;D R;}Gem;static Gem*J;static int nJ;
static V MC={.93,.925,.915};static D RO=.02;static int EN=0;static D ER=0;static V BL={.8,.8,.8};
static unsigned long long rs=88172645463325252ULL;static inline D rn(){rs^=rs<<13;rs^=rs>>7;rs^=rs<<17;return(rs>>11)*(1.0/9007199254740992.0);}
static D sm(D a,D b,D x){D t=(x-a)/(b-a);t=t<0?0:t>1?1:t;return t*t*(3-2*t);}
// light comes from +Y in the "studio" frame (the camera's side), rotated by ER about Y
static V env(V d,int metal){D y=d.y,az=atan2(d.x,d.z)+ER,el=acos(y>1?1:y<-1?-1:y)*57.29578,e;
 if(el>92&&!metal){D k=1-.3*sm(92,150,el);return v(BL.x*k,BL.y*k,BL.z*k);}
 if(EN==1){ /* round metal photographed on white: broad white light, a black card round the set that draws its edges, a pale floor */
  D c=.5+.5*cos(az*2+.5),c3=.5+.5*cos(az*3-1.3);e=1.16-.50*sm(14,66,el)*(.35+.65*c3);
  e*=1-.95*sm(72,82,el)*(1-sm(116,130,el))*(.42+.58*sm(.10,.42,c));
  e*=1-.90*sm(.74,.86,c)*sm(26,31,el)*(1-sm(43,49,el));if(el>118)e*=.62+.2*c;return v(e,e,e);}
 if(EN==2){ /* worn, in the photograph's room: one big soft window up and to the left, a weaker one opposite, dark cloth low around the hand */
  D k=.5+.5*cos(az-ER+.95),k2=.5+.5*cos(az-ER+.95+3.14159),c3=.5+.5*cos(az*3+.7),c5=.5+.5*cos(az*5-1.1);e=.05+sm(8,15,el)*(.62+.72*sm(.25,.8,k)+.22*sm(.6,1,k2));e*=1-.88*sm(.60,.84,c3)*sm(19,26,el)*(1-sm(47,56,el));e*=1-.8*sm(.70,.88,c5)*sm(54,59,el)*(1-sm(75,80,el));e*=1-.62*sm(58,86,el);
  for(int i=0;i<5;i++){D a=i*2.399963+.9,t=(16+i*6.3)/57.29578;V l=v(sin(t)*sin(a),cos(t),sin(t)*cos(a));if(dt(d,l)>cos((1.4+.4*(i%3))/57.29578))e+=9;}return v(e,e,e);}
 D cards=.5+.5*cos(az*3+.7),c2=.5+.5*cos(az*5-1.1);e=.05+sm(9,15,el)*1.18;D dark=sm(.62,.86,cards)*sm(20,27,el)*(1-sm(48,56,el));e*=1-.86*dark;D d2=sm(.72,.9,c2)*sm(56,60,el)*(1-sm(76,80,el));e*=1-.75*d2;e*=1-.30*sm(62,90,el);
 for(int i=0;i<7;i++){D a=i*2.399963+.4+ER,t=(17+i*5.1)/57.29578;V l=v(sin(t)*sin(a),cos(t),sin(t)*cos(a));if(dt(d,l)>cos((1.5+.4*(i%3))/57.29578))e+=metal?5:16;}
 if(metal&&el>90)e=.55-.25*sm(95,170,el);
 return v(e,e,e);}
static inline int hsph(V o,V d,V c,D r,D tmax){V m=ad(o,c,-1);D b=dt(m,d),q=dt(m,m)-r*r;if(q>0&&b>0)return 0;D h=b*b-q;if(h<0)return 0;return -b-sqrt(h)<tmax;}
static int metal(V o,V d,D tmin,D*T,V*n){D best=*T;int hit=-1;
 for(int g=0;g<nG;g++){if(!hsph(o,d,G[g].c,G[g].r,best))continue;for(int i=G[g].i0;i<G[g].i0+G[g].n;i++){Cap*c=&C[i];V ba=ad(c->b,c->a,-1),oa=ad(o,c->a,-1);D baba=dt(ba,ba),bard=dt(ba,d),baoa=dt(ba,oa),rdoa=dt(d,oa),oaoa=dt(oa,oa),a=baba-bard*bard,b=baba*rdoa-baoa*bard,cc=baba*oaoa-baoa*baoa-c->r*c->r*baba,h=b*b-a*cc;D t=-1;
   if(h>=0&&a>1e-14){t=(-b-sqrt(h))/a;D y=baoa+t*bard;if(!(y>0&&y<baba)){V oc=y<=0?oa:ad(o,c->b,-1);D b2=dt(d,oc),c2=dt(oc,oc)-c->r*c->r;h=b2*b2-c2;t=h>0?-b2-sqrt(h):-1;}}
   else if(a<=1e-14){D b2=dt(d,oa),c2=dt(oa,oa)-c->r*c->r;h=b2*b2-c2;t=h>0?-b2-sqrt(h):-1;}
   if(t>tmin&&t<best){best=t;hit=i;}}}
 if(hit<0)return 0;Cap*c=&C[hit];V p=ad(o,d,best),ba=ad(c->b,c->a,-1);D k=dt(ad(p,c->a,-1),ba)/dt(ba,ba);k=k<0?0:k>1?1:k;*n=nz(ad(p,ad(c->a,ba,k),-1));*T=best;return 1;}
static int gfirst(Gem*g,V o,V d,D*T,int*id,int*fl){ /* in the stone's own frame */
 for(int m=0;m<=g->M;m++){V oo=o,dd=d;if(m){oo.x=-oo.x;dd.x=-dd.x;}D t0=-1e9,t1=1e9;int k=-1,ok=1;for(int i=0;i<g->N;i++){D nd=dt(g->p[i].n,dd),h=g->p[i].d-dt(g->p[i].n,oo);if(fabs(nd)<1e-12){if(h<0){ok=0;break;}continue;}D t=h/nd;if(nd<0){if(t>t0){t0=t;k=i;}}else if(t<t1)t1=t;}if(!ok||t0>=t1||k<0||t0<1e-6||(g->M&&g->p[k].tag==1))continue;if(t0<*T){*T=t0;*id=k;*fl=m;}}
 return *id>=0;}
static inline V loc(Gem*g,V a){return v(dt(a,g->X)/g->s,dt(a,g->Y)/g->s,dt(a,g->Z)/g->s);}static inline V glo(Gem*g,V a){return v(g->X.x*a.x+g->Y.x*a.y+g->Z.x*a.z,g->X.y*a.x+g->Y.y*a.y+g->Z.y*a.z,g->X.z*a.x+g->Y.z*a.y+g->Z.z*a.z);}
static D fres(D ci,D n1,D n2,D*ct){D s2=n1/n2;s2=s2*s2*(1-ci*ci);if(s2>=1)return 1;D c=sqrt(1-s2);*ct=c;D a=(n1*ci-n2*c)/(n1*ci+n2*c),b=(n1*c-n2*ci)/(n1*c+n2*ci);return .5*(a*a+b*b);}
static V shade(V o,V d,int depth,D tm){D T=1e9;V n;V thr=v(1,1,1);for(int b=0;b<4;b++){T=1e9;D tg=1e9;int hm=metal(o,d,tm,&T,&n);
  for(int j=0;j<nJ&&b;j++){Gem*g=&J[j];if(!hsph(o,d,g->c,g->R,T))continue;V lo=loc(g,ad(o,g->T,-1)),ld=nz(loc(g,d));D q=1e9;int id=-1,fl=0;if(gfirst(g,lo,ld,&q,&id,&fl)&&q*g->s<T&&q*g->s<tg)tg=q*g->s;}
  if(tg<T){return v(thr.x*.62,thr.y*.63,thr.z*.64);}
  if(!hm){V e=env(d,1);return v(thr.x*e.x,thr.y*e.y,thr.z*e.z);}
  o=ad(ad(o,d,T),n,1e-5);D c=-dt(d,n);V r=ad(d,n,2*c);if(RO>0)r=nz(ad(r,v(rn()-.5,rn()-.5,rn()-.5),RO*2));if(dt(r,n)<0)r=ad(r,n,-2*dt(r,n));D f=pow(1-(c<0?0:c),5);thr.x*=MC.x+(1-MC.x)*f;thr.y*=MC.y+(1-MC.y)*f;thr.z*=MC.z+(1-MC.z)*f;d=r;tm=1e-6;}
 return v(thr.x*.25,thr.y*.25,thr.z*.25);}
static D pick(V a,int c){return c==0?a.x:c==1?a.y:a.z;}
static V out(V o,V d){D T=1e9;V n;if(nC&&metal(o,d,1e-5,&T,&n)){ /* the claw, seen from inside the stone */ V p=ad(o,d,T);D c=-dt(d,n);V r=ad(d,n,2*c),e=env(r,1);return v(MC.x*e.x*.8,MC.y*e.y*.8,MC.z*e.z*.8);(void)p;}return env(d,0);}
static V stone(Gem*g,V lo,V ld,D t,int id,int fl){V R=v(0,0,0);V dd=ld,oo=lo;if(fl){dd.x=-dd.x;oo.x=-oo.x;}V p=ad(oo,dd,t);
 for(int ch=0;ch<3;ch++){D nn=g->ior+g->disp*((ch-1)*.5+(rn()-.5)*.5),ct=0,ci=-dt(g->p[id].n,dd),F=fres(ci,1,nn,&ct);V r=ad(dd,g->p[id].n,2*ci);if(fl)r.x=-r.x;D sum=F*pick(env(glo(g,r),0),ch),T=1-F;V Dn=nz(v(dd.x/nn+g->p[id].n.x*(ci/nn-ct),dd.y/nn+g->p[id].n.y*(ci/nn-ct),dd.z/nn+g->p[id].n.z*(ci/nn-ct)));V X=p;int fx=fl,last=id;
  for(int b=0;b<40&&T>.006;b++){D tt=1e9;int k=-1;for(int i=0;i<g->N;i++)if(i!=last){D nd=dt(g->p[i].n,Dn);if(nd>1e-12){D q=(g->p[i].d-dt(g->p[i].n,X))/nd;if(q<tt){tt=q;k=i;}}}if(k<0)break;if(tt<0)tt=0;X=ad(X,Dn,tt);
   if(g->p[k].tag==1){Dn.x=-Dn.x;X.x=-X.x;fx=!fx;last=k;continue;}
   D c2=dt(g->p[k].n,Dn),t2=0,F2=fres(c2,nn,1,&t2);if(F2<1&&T*(1-F2)>.002){V e=nz(v(Dn.x*nn+g->p[k].n.x*(t2-c2*nn),Dn.y*nn+g->p[k].n.y*(t2-c2*nn),Dn.z*nn+g->p[k].n.z*(t2-c2*nn))),q=X;if(fx){e.x=-e.x;q.x=-q.x;}V we=glo(g,e),wq=glo(g,q);wq=v(wq.x*g->s+g->T.x,wq.y*g->s+g->T.y,wq.z*g->s+g->T.z);sum+=T*(1-F2)*pick(T*(1-F2)>.03?out(wq,we):env(we,0),ch);}
   T*=F2;Dn=ad(Dn,g->p[k].n,-2*c2);last=k;}
  if(sum>6)sum=6;if(ch==0)R.x=sum;else if(ch==1)R.y=sum;else R.z=sum;}
 return R;}
static void close_(){if(nC==g0)return;V c=v(0,0,0);for(int i=g0;i<nC;i++){c=ad(c,C[i].a,.5/(nC-g0));c=ad(c,C[i].b,.5/(nC-g0));}D r=0;for(int i=g0;i<nC;i++){V a=ad(C[i].a,c,-1),b=ad(C[i].b,c,-1);D q=sqrt(fmax(dt(a,a),dt(b,b)))+C[i].r;if(q>r)r=q;}G[nG].c=c;G[nG].r=r;G[nG].i0=g0;G[nG].n=nC-g0;nG++;g0=nC;}
int main(int ac,char**av){FILE*f=fopen(av[1],"r");if(!f)return 1;C=malloc(sizeof(Cap)*20000);G=malloc(sizeof(Grp)*20000);J=calloc(120,sizeof(Gem));char L[2048],w[32];V vc={0,0,0},vu={1,0,0},vv={0,0,1};D sx=1,sy=1;
 while(fgets(L,2048,f)){if(sscanf(L,"%31s",w)!=1)continue;char*q=L+strlen(w)+strspn(L," ");if(!strcmp(w,"view"))sscanf(q,"%lf%lf%lf%lf%lf%lf%lf%lf%lf%lf%lf",&vc.x,&vc.y,&vc.z,&vu.x,&vu.y,&vu.z,&vv.x,&vv.y,&vv.z,&sx,&sy);
  else if(!strcmp(w,"metal"))sscanf(q,"%lf%lf%lf%lf",&MC.x,&MC.y,&MC.z,&RO);else if(!strcmp(w,"env"))sscanf(q,"%d%lf%lf%lf%lf",&EN,&ER,&BL.x,&BL.y,&BL.z);
  else if(!strcmp(w,"cap")){Cap*c=&C[nC++];sscanf(q,"%lf%lf%lf%lf%lf%lf%lf",&c->a.x,&c->a.y,&c->a.z,&c->b.x,&c->b.y,&c->b.z,&c->r);if(nC-g0>=8)close_();}else if(!strcmp(w,"end"))close_();
  else if(!strcmp(w,"gem")){Gem*g=&J[nJ++];char fn[512];sscanf(q,"%511s%lf%lf%lf%lf%lf%lf%lf%lf%lf%lf%lf%lf%lf%lf",fn,&g->ior,&g->disp,&g->X.x,&g->X.y,&g->X.z,&g->Y.x,&g->Y.y,&g->Y.z,&g->Z.x,&g->Z.y,&g->Z.z,&g->T.x,&g->T.y,&g->T.z);g->s=sqrt(dt(g->X,g->X));g->X=nz(g->X);g->Y=nz(g->Y);g->Z=nz(g->Z);FILE*h=fopen(fn,"r");D a,b,c;if(!h||fscanf(h,"%d %d %lf %lf %lf",&g->N,&g->M,&a,&b,&c)!=5)return 2;for(int i=0;i<g->N;i++)if(fscanf(h,"%lf %lf %lf %lf %d",&g->p[i].n.x,&g->p[i].n.y,&g->p[i].n.z,&g->p[i].d,&g->p[i].tag)!=5)return 3;fclose(h);g->c=g->T;g->R=g->s*.5*sqrt(a*a+b*b+c*c)*1.01;}}
 close_();fclose(f);int W=atoi(av[3]),H=atoi(av[4]),gq=(int)sqrt(atoi(av[5]));vu=nz(vu);vv=nz(vv);V d=nz(cr(vu,vv));float*O=calloc((size_t)W*H*4,4);
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){D R[3]={0,0,0},A=0;for(int s=0;s<gq*gq;s++){D px=((x+((s%gq)+rn())/gq)/W-.5)*sx,py=(.5-(y+((s/gq)+rn())/gq)/H)*sy;V o=ad(ad(ad(vc,vu,px),vv,py),d,-60);D T=1e9;V n;int hm=metal(o,d,0,&T,&n);Gem*bg=0;D bt=0;int bi=0,bf=0;V bo={0,0,0},bd={0,0,0};
   for(int j=0;j<nJ;j++){Gem*g=&J[j];if(!hsph(o,d,g->c,g->R,T))continue;V lo=loc(g,ad(o,g->T,-1)),ld=nz(loc(g,d));D q=1e9;int id=-1,fl=0;if(gfirst(g,lo,ld,&q,&id,&fl)&&q*g->s<T){T=q*g->s;bg=g;bt=q;bi=id;bf=fl;bo=lo;bd=ld;}}
   if(!bg&&!hm)continue;V c=bg?stone(bg,bo,bd,bt,bi,bf):shade(o,d,0,0);A++;R[0]+=c.x;R[1]+=c.y;R[2]+=c.z;}
  float*z=O+(y*(size_t)W+x)*4;if(A>0){z[0]=R[0]/A;z[1]=R[1]/A;z[2]=R[2]/A;}z[3]=A/(gq*gq);}
 f=fopen(av[2],"wb");fwrite(O,16,(size_t)W*H,f);fclose(f);return 0;}
