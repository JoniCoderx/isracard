# round metal seen straight from above, worn: every wire is a run of spheres, the nearest one gives the surface and its direction, and the
# direction is lit by the photograph's own room (a soft window up on the left, black cloth around, warm skin below)
import numpy as np,math,sys
sys.path.insert(0,'.')
from ring import *
from scipy.interpolate import CubicSpline
from scipy.ndimage import gaussian_filter as gf
F0=dict(w=(.90,.885,.86),y=(1.0,.725,.34),r=(1.0,.66,.50))
SK=np.array([.60,.41,.33])
def wires(shape,ct):
    s=ct**(1/3);L,W=SZ[shape];L*=s;W*=s;hw,hl=W/2,L/2;R=9.05;yg=1.0+.43*W*.9+.35;at=outline(shape,L,W);O=np.array([at(d) for d in range(-90,91,3)])
    lo,hi=[],[]                                  # what lies under the stone, what lies over it
    x0=min(8.0,hw+2.5);t0=math.asin(x0/R);P=lambda t:np.array([R*math.sin(t),-R+R*math.cos(t),0])
    for sg in (1,-1):
        S=np.array([sg,1,1]);ts=np.linspace(t0-.03,math.radians(97),160);lo.append((np.array([P(t)*S for t in ts]),np.array([.80+.17*min(1,max(0,t-t0)/.45) for t in ts])))
        for sz in (1,-1):
            ez=sz*min(hl*.40,hl-1.0);ex=float(np.interp(ez,O[:,1],O[:,0]));a=P(t0+.10);e=np.array([ex-.42,yg-.35,ez]);b=P(t0-.12)+[0,.25,sz*.18];d=np.array([ex+.75,yg-1.5,ez-sz*.25])
            t=np.linspace(0,1,150)[:,None];q=(1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*d+t**3*e;lo.append((q*S,.80-.42*np.clip(t[:,0]/.62,0,1)**.8))
    ts=np.linspace(-t0,t0,160);lo.append((np.array([P(t)-[0,.25,0] for t in ts]),np.full(160,.42)))
    rail=np.array([(at(d)[0]*.86,yg-.9,at(d)[1]*.86) for d in range(0,361,6)]);lo.append((np.repeat(rail,3,0),np.full(len(rail)*3,.26)))
    cr=.27+.075*s
    for d in CLAWS[shape]:
        x,z=at(d);n=math.hypot(x,z);f=lambda q,y:(x*q/n,yg+y,z*q/n)
        K=np.array([f(n*.86,-1.0),f(n+.02,-.35),f(n+.09,.14),f(n-.14,.48),f(n-.52-.10*s,.62+.03*s)]);u=np.linspace(0,1,70);q=CubicSpline(np.linspace(0,1,5),K)(u);r=cr*(.80+.30*np.sin(np.pi*np.clip(u*.7+.2,0,1)));r[-6:]*=np.linspace(1,.80,6)
        lo.append((q[:30],r[:30]));hi.append((q[18:],r[18:]))
    return lo,hi,(L,W,yg)
def raster(ws,n,span,step=1):
    H=np.full((n,n),-99.,np.float32);N=np.zeros((n,n,3),np.float32);px=n/span;c,s=math.cos(math.radians(TILT)),math.sin(math.radians(TILT))
    for q,r in ws:
        T=np.gradient(q,axis=0);T/=np.maximum(np.linalg.norm(T,axis=1,keepdims=True),1e-6)
        for (x,y,z),rr,t in zip(q,r,T):
            X=(x*c-z*s*-1*1 if 0 else x*c+z*s);Z=(-x*s+z*c)                 # the finger leans in the picture
            u,v=(X/span+.5)*n,(.5-Z/span)*n;R=rr*px;a0,a1,b0,b1=max(0,int(u-R-1)),min(n,int(u+R+2)),max(0,int(v-R-1)),min(n,int(v+R+2))
            if a0>=a1 or b0>=b1: continue
            gx,gy=np.meshgrid((np.arange(a0,a1)+.5-u)/R,(np.arange(b0,b1)+.5-v)/R);d=gx*gx+gy*gy;up=np.sqrt(np.clip(1-d,0,1));h=y+rr*up;w=(d<1)&(h>H[b0:b1,a0:a1]);H[b0:b1,a0:a1][w]=h[w];t=np.array([t[0]*c+t[2]*s,-t[0]*s+t[2]*c,t[1]]);hz=math.hypot(t[0],t[1])
            nn=np.stack([gx,-gy,up],-1)
            if hz>.12: # the light a wire shows runs with it: where it bends down round the finger it keeps most of its shine
                sd=np.array([-t[1],t[0],0])/hz;bu=np.array([0,0,1])-t[2]*t;bu/=np.linalg.norm(bu);co,si=nn@bu,nn@sd;al=nn@t;st=np.stack([si*sd[0]+al*t[0]/hz,si*sd[1]+al*t[1]/hz,np.maximum(co,0)],-1);nn=nn*.18+st*.82;nn/=np.maximum(np.linalg.norm(nn,axis=-1,keepdims=True),1e-4)
            N[b0:b1,a0:a1][w]=nn[w]
    return H,N
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def light(N):
    """what a mirror facing N (right, up in the picture, toward us) sees"""
    r=np.stack([2*N[...,2]*N[...,0],2*N[...,2]*N[...,1],2*N[...,2]**2-1],-1)
    def box(ax,ay,wx,wy,soft):                                         # a window, by the angles to its middle
        X=np.degrees(np.arctan2(r[...,0],np.maximum(r[...,2],.02)))-ax;Y=np.degrees(np.arctan2(r[...,1],np.maximum(r[...,2],.02)))-ay
        return (1-sm(wx-soft,wx+soft,np.abs(X)))*(1-sm(wy-soft,wy+soft,np.abs(Y)))*(r[...,2]>0)
    el=np.degrees(np.arccos(np.clip(r[...,2],-1,1)));e=.78-.60*sm(46,84,el)
    e=e+.80*box(-24,34,34,26,12)+.35*box(38,-26,20,18,10)-.16*box(4,-4,60,6,6)-.20*box(-60,-10,14,60,10)
    e=np.maximum(e,.05);sk=sm(92,128,el)
    return e[...,None]*(1-sk[...,None])+SK*sk[...,None]*(.62-.35*sm(130,176,el))[...,None]
def shade(H,N,g,n):
    a=(H>-90).astype(np.float32);M=N.copy()
    for k in range(3): M[...,k]=gf(N[...,k]*a,1.1)/np.maximum(gf(a,1.1),1e-3)
    M/=np.maximum(np.linalg.norm(M,axis=-1,keepdims=True),1e-4);c=light(M);f=np.array(F0[g]);fr=(1-np.clip(M[...,2],0,1))[...,None]**5;c=c*(f+(1-f)*fr);return c,a
