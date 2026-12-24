# a wide picture of the opening for a computer and for a phone: on the phone the plain wall goes on over their heads
# usage: python open.py <wide picture> <name> <left edge of the phone's part, 0..1> <its width, 0..1> [dark: it goes on downwards into black instead]
import cv2,numpy as np,sys
from PIL import Image
g=cv2.imread(sys.argv[1]).astype(np.float32);n=sys.argv[2];x,wd=map(float,sys.argv[3:5]);O='/home/user/isracard/lumera/site/public/p74/f/';h,w=g.shape[:2]
def save(a,name,s,q=82):Image.fromarray(cv2.cvtColor(cv2.resize(a.clip(0,255).astype(np.uint8),(s,round(a.shape[0]*s/a.shape[1])),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2RGB)).save(O+name+'.webp',quality=q,method=6)
save(g,n+'-d',2560);save(g,n+'-d-1440',1440)
x0,W=int(x*w),int(wd*w);p=g[:,x0:x0+W];T=W*2-h
if T>0 and len(sys.argv)>5:
  k=int(h*.24);p=p.copy();a=np.linspace(1,0,k)[:,None,None];p[-k:]=p[-k:]*(a*a*(3-2*a))+np.float32([5,4,4])*(1-a*a*(3-2*a));p=np.concatenate([p,np.full((T,W,3),(5,4,4),np.float32)],0)
elif T>0:
  k=int(h*.035);row=cv2.GaussianBlur(np.median(p[2:k],0)[None],(0,0),sigmaX=W*.03)[0];up=np.repeat(row[None],T,0)*(1-.05*np.linspace(1,0,T)[:,None,None]**1.5)
  c=g[int(h*.06):int(h*.5),int(w*.05):int(w*.42)];t=c-cv2.GaussianBlur(c,(0,0),40);t=np.concatenate([t,t[::-1]],0);t=np.concatenate([t,t[:,::-1]],1);t=np.tile(t,(T//t.shape[0]+1,W//t.shape[1]+1,1))[:T,:W]
  up+=t*.9;a=np.linspace(0,1,k)[:,None,None];j=p.copy();j[:k]=(row[None]+t[:k]*.9)*(1-a)+p[:k]*a;p=np.concatenate([up,j],0)
else:p=p[:W*2]
save(p,n+'-m',1080);save(p,n+'-m-720',720);print(p.shape)
