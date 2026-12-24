# the woman of the opening on a wider and a higher wall: the wall, the shadow and the end of the sleeve go on where her photograph stops
# usage: python wall.py <folder with w4.png of wear.py>
import cv2,numpy as np,sys
from PIL import Image
F=sys.argv[1]+'/';O='/home/user/isracard/lumera/site/public/p74/f/';K=2
g=cv2.imread(F+'w4.png').astype(np.float32);h,w=g.shape[:2];B=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
rng=np.random.default_rng(7)
def grain(H,W):  # the wall's own grain, taken from a clean piece of it
  p=g[40:340,20:260]-B(g[40:340,20:260],14);o=np.zeros((H,W,3),np.float32)
  for y in range(0,H,150):
    for x in range(0,W,120):
      a,b=rng.integers(0,150),rng.integers(0,120);q=p[a:a+150,b:b+120];q=q[::rng.choice([1,-1]),::rng.choice([1,-1])];hh,ww=o[y:y+150,x:x+120].shape[:2];o[y:y+hh,x:x+ww]=q[:hh,:ww]
  return o
def save(a,n,ws):
  a=np.clip(a,0,255).astype(np.uint8)
  for s in ws:Image.fromarray(cv2.cvtColor(cv2.resize(a,(s,round(a.shape[0]*s/a.shape[1])),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2RGB)).save(f'{O}{n}-{s}.webp',quality=80,method=6)
# ---- wide: she stands on the right, the wall goes on to the left
L=960*K;H=872*K;c=np.zeros((H,L+w,3),np.float32);c[:,L:]=g[:H]
col=np.median(g[:H,6:40],1);wall=np.where((np.arange(H)<640*K)[:,None],col,0);last=col[560*K:636*K].mean(0);wall[640*K:]=last;wall=cv2.GaussianBlur(wall[:,None],(1,361),1,sigmaY=60)[:,0]
x=np.linspace(0,1,L)[None,:,None];ext=wall[:,None]*(1+.0*x)*(.955+.045*x);c[:,:L]=ext+grain(H,L)
# her shadow on the wall goes on past the edge of the photograph, and so does the sleeve
m=np.zeros((H,L+w),np.float32);E=lambda P:np.int32([(L+a*K,b*K) for a,b in P])
sh=np.median(g[704*K:716*K,2*K:9*K].reshape(-1,3),0);cv2.fillPoly(m,[E([(24,690),(2,695),(-62,710),(-88,722),(-104,752),(-122,872),(60,872),(60,720)])],1);m=B(m,2.2*K);m[:,L+4*K:]=0;m[:,L:L+4*K]=0
c=c*(1-m[...,None])+(sh+grain(H,L+w)*.35)*m[...,None]
s=np.zeros((H,L+w),np.float32);cv2.fillPoly(s,[E([(3,744),(0,748),(-10,780),(-19,816),(-30,872),(6,872),(6,744)])],1);s=B(s,.9*K);s[:,L+2*K:]=0
fab=g[:H,2*K:34*K];tile=np.concatenate([fab[:,::-1]]*2,1)[:,-40*K:];f=np.zeros_like(c);f[:,L-40*K:L]=tile;f[:,L:L+2*K]=c[:,L:L+2*K];c=c*(1-s[...,None])+f*s[...,None]
# no seam
j=L;d=(B(c[:640*K,j+2*K:j+22*K],8).mean(1)-B(c[:640*K,j-22*K:j-2*K],8).mean(1));d=cv2.GaussianBlur(d[:,None],(1,241),1,sigmaY=40)[:,0];r=np.linspace(0,1,260*K)[None,:,None]**2;d=np.vstack([d,np.repeat(d[-1:],H-len(d),0)]);n=(1-np.maximum(m,s)[:,j-260*K:j,None]);c[:,j-260*K:j]+=d[:,None]*r*n
cv2.imwrite(F+'wide.png',c.clip(0,255).astype(np.uint8));save(c,'her-d',(1280,1920,2560))
# ---- high: more wall over her head, for the words
T=330*K;H2=1010*K;x0,x1=40*K,856*K;t=np.zeros((T+H2,x1-x0,3),np.float32);t[T:]=g[:H2,x0:x1];row=np.median(g[2:10,x0:x1],0);bg=np.interp(np.arange(x1-x0),[0,150*K,(x1-x0)-150*K,x1-x0-1],[0,1,2,3]);A=[row[:60*K].mean(0),row[60*K:180*K].mean(0),row[-180*K:-60*K].mean(0),row[-60*K:].mean(0)]
flat=np.stack([np.interp(bg,[0,1,2,3],[a[k] for a in A]) for k in range(3)],1).astype(np.float32);t[:T]=flat[None]*np.linspace(.965,1,T)[:,None,None]+grain(T,x1-x0)
z=6*K;a=np.linspace(0,1,z)[:,None,None];hair=(g[0:z,x0:x1].max(2)<150)[...,None];t[T:T+z]=np.where(hair,t[T:T+z],t[T:T+z]*a+(flat[None]+grain(z,x1-x0))*(1-a))
cv2.imwrite(F+'high.png',t.clip(0,255).astype(np.uint8));save(t,'her-m',(780,1170,1500))
print(c.shape,t.shape)
