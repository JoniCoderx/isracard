# the opening as one photograph: she and the panther before a light wall, with more of that wall above them (the header lies there)
# usage: python white.py <the photograph enlarged to 6000 x 3375> ; writes p74/f/white-{d,d-1440,m,m-720}.webp
import cv2,numpy as np,sys
from PIL import Image
P='/home/user/isracard/lumera/site/public/p74/f/';B=cv2.imread(sys.argv[1]).astype(np.float32);H,W=B.shape[:2]
# the wall is made light and even (its own shadows stay): the corners of the photograph were dark and cold. argv: the wall alone (its light), and how much of each point is they
L=cv2.GaussianBlur(cv2.imread(sys.argv[2]).astype(np.float32),(0,0),40);L[1960:]=L[1959];L=cv2.resize(L,(W,H),interpolation=cv2.INTER_CUBIC);a=cv2.resize(cv2.imread(sys.argv[3],-1)[...,3],(W,H)).astype(np.float32)/255
Y,X=np.mgrid[0:H,0:W].astype(np.float32);X/=W;Y/=H;t=np.float32([229,234,238])*(1-.075*np.clip(np.hypot((X-.62)*.9,(Y-.35)*.8)-.12,0,1))[...,None]
B=B*((1-a)[...,None]*(t/L)+a[...,None]*1.07);q=cv2.resize(B,(750,422),interpolation=cv2.INTER_AREA);aq=cv2.resize(a,(750,422),interpolation=cv2.INTER_AREA);M=((cv2.dilate(aq,np.ones((9,9)))<.02)&(q.mean(2)>205)).astype(np.float32);M[372:]=0;bl=lambda z:cv2.GaussianBlur(z,(0,0),22);lo=(bl(q*M[...,None])+1e-3*t[::8,::8][:422,:750].mean((0,1)))/(bl(M)[...,None]+1e-3);lo=cv2.resize(lo,(W,H),interpolation=cv2.INTER_CUBIC);B=B*((1-a)[...,None]*(t/lo)+a[...,None])       # what is left of the corners' colour
B=np.where(B>232,232+(B-232)*.6,B)
g=B[300:1700,200:2600];g=g-cv2.GaussianBlur(g,(0,0),30)          # the grain of the open wall
def up(I,n,x0):
  h,w=I.shape[:2];r=cv2.GaussianBlur(I[4:44].mean(0)[None],(0,0),90)[0];k=np.linspace(1,0,n)[:,None,None];e=r[None]*(1-.03*k**1.4);G=np.hstack([g,g[:,::-1],g])[:,x0%2400:x0%2400+w] if w<4000 else np.hstack([g,g[:,::-1],g]);G=np.vstack([g_ for g_ in(G,G[::-1],G,G[::-1])])[-n:,:w]
  e=e+G;f=np.linspace(0,1,40)[:,None,None];J=I.copy();return np.vstack([e,J])
D=cv2.resize(cv2.imread(sys.argv[3],-1),(W,H),interpolation=cv2.INTER_CUBIC).astype(np.float32);D[...,:3]*=1.07      # the two of them alone, to lie over the words
def save(a,ws,n):
  for w,s in ws:Image.fromarray(cv2.cvtColor(a.clip(0,255).astype(np.uint8),4 if a.shape[2]==3 else cv2.COLOR_BGRA2RGBA)).resize((w,round(a.shape[0]*w/a.shape[1])),Image.LANCZOS).save(P+f'white-{n}{s}.webp',quality=86,method=6)
d=up(B[:,:],330,0);t=d.shape[0];w=round(t*16/9);d=d[:,:] if w>=W else d[:,W-w:];d=d[:round(d.shape[1]*9/16)];save(d,((2560,''),(1440,'-1440')),'d');Image.fromarray(cv2.cvtColor(d.clip(0,255).astype(np.uint8),4)).resize((3840,2160),Image.LANCZOS).save(P+'white-d-3840.webp',quality=84,method=6)
x0,x1=2830,5790;c=B[:,x0:x1];m=up(c,(x1-x0)*2-H,x0-2800);save(m,((1080,''),(720,'-720')),'m');save(m,((1440,'-1440'),),'m')
o=np.zeros((330+H,W,4),np.float32);o[330:]=D;w=round(o.shape[0]*16/9);o=o[:round(W*9/16)];save(o,((2560,'-duo'),(1440,'-duo-1440')),'d')
o=np.zeros((m.shape[0],m.shape[1],4),np.float32);o[-H:]=D[:,x0:x1];save(o,((1080,'-duo'),(720,'-duo-720')),'m')
print(d.shape,m.shape)
