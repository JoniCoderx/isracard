# a pearl and an opal, which are not faceted: light on nacre, and colour living inside a cabochon
import numpy as np
from PIL import Image
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter as gf
N=1120
def grid(): 
    y,x=np.mgrid[0:N,0:N];return (x+.5)/N*2-1,1-(y+.5)/N*2
def ss(a,b,t): t=np.clip((t-a)/(b-a),0,1);return t*t*(3-2*t)
def out(c,a,name):
    c=np.clip(c,0,1)**(1/2.2);im=Image.fromarray((np.dstack([c,np.clip(a,0,1)])*255+.5).astype('u1'),'RGBA').resize((560,560),Image.LANCZOS);im.save(name)
def soft(R,az,el,w,p=2):  # a softbox seen in the surface
    d=np.array([np.cos(el)*np.cos(az),np.sin(el),np.cos(el)*np.sin(az)]);return np.exp(-(np.arccos(np.clip(R@d,-1,1))/w)**p)
x,y=grid();rng=np.random.default_rng(7)
# pearl
r=.86;q=(x*x+y*y)/r**2;z=np.sqrt(np.clip(1-q,0,1));n=np.dstack([x/r,y/r,z]);R=np.dstack([2*z*n[...,0],2*z*n[...,1],2*z*z-1])
dif=np.clip(n@np.array([-.42,.62,.66]),0,1);fr=1-z
base=np.array([.80,.765,.72])*(.20+.86*(dif[...,None]**.9))
rose=np.array([1.0,.80,.80]);green=np.array([.78,.93,.88])
ov=ss(.15,.75,z)[...,None];base=base*(ov*rose*.35+(1-ov)*green*.3+.68)
low=np.clip(-n@np.array([-.42,.62,.66]),0,1);base+=.23*(low[...,None]**1.4)*np.array([.95,.92,.95])*(.4+.6*fr[...,None])   # light returned by the table
hl=1.15*soft(R,2.25,.86,.23,4)+.50*soft(R,.65,.62,.17,4)+.22*soft(R,2.2,.8,.62)
c=base+hl[...,None]*np.array([1,.985,.97])*(.62+.38*fr[...,None])
c=c*(1-.55*ss(.86,1,np.sqrt(np.clip(q,0,1)))[...,None]*.5);out(c,ss(1,1-.006,np.sqrt(q)),'g-pearl.png')
# opal: patches of pure colour that turn with the light
a,b=.66,.88;q=(x/a)**2+(y/b)**2;z=np.sqrt(np.clip(1-q,0,1));n=np.dstack([x/a*.8,y/b*.8,z+.25]);n/=np.linalg.norm(n,axis=2,keepdims=True);R=np.dstack([2*n[...,2]*n[...,0],2*n[...,2]*n[...,1],2*n[...,2]**2-1])
def noise(s): 
    g=gf(rng.standard_normal((N,N)),s);return g/g.std()
body=np.array([.80,.83,.86])*(.62+.38*z[...,None])*(1+.05*noise(60)[...,None])
hue=lambda h:np.clip(np.dstack([1.35-abs(h-.02)*4.2+np.clip((h-.82)*4,0,1),1.25-abs(h-.38)*3.6,1.35-abs(h-.68)*4.0]),0,1)**1.5
c=body.copy()
for cells,k,seed in ((150,.95,1),(420,.62,2)):
    g=np.random.default_rng(seed);P=g.uniform(-1,1,(cells,2));wx,wy=.05*noise(26),.05*noise(26);d,i=cKDTree(P).query(np.dstack([x*1.0+wx,y*1.0+wy]).reshape(-1,2),k=2);i0=i[:,0].reshape(N,N);edge=(d[:,1]-d[:,0]).reshape(N,N)
    tilt=g.uniform(-.55,.55,(cells,2));h=g.beta(1.1,1.0,cells)*.86;am=g.uniform(0,1,cells)**1.5
    t=tilt[i0];ph=(n[...,0]*t[...,0]+n[...,1]*t[...,1])*1.1;H=np.clip(h[i0]+ph*.5+.03*noise(12),0,1)
    stripes=.72+.28*np.sin((x*t[...,1]+y*t[...,0])*70+h[i0]*40)
    A=am[i0]*ss(0,.035,edge)*stripes*k*ss(0,.32,z)
    c=c*(1-A[...,None]*.80)+hue(H)*A[...,None]*1.05
c=gf(c,(1.1,1.1,0));c*=(.55+.5*ss(0,.55,z))[...,None]
hl=.95*soft(R,2.3,.80,.17,4)+.30*soft(R,.7,.55,.12,4)+.10*soft(R,2.2,.8,.6);c=c+hl[...,None];out(c,ss(1,1-.008,np.sqrt(q)),'g-opal.png')
