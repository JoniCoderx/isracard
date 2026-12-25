# a worn photograph of the owner becomes the picture of its collection: the sizes, the near crop and three sets of facets
# usage: near.py <id> <collection> <photograph> <near crop, enlarged> <x y w of the crop in % > <facet box x y w h in %> <polygons in % : x,y x,y / x,y ...>
import cv2,numpy as np,sys
from PIL import Image
from scipy.spatial import cKDTree
O='/home/user/isracard/lumera/site/public/p74/';n,co,ph,nr=sys.argv[1:5];cx,cy,cw=map(float,sys.argv[5:8]);bx,by,bw,bh=map(float,sys.argv[8:12]);pol=[[tuple(map(float,p.split(','))) for p in q.split()] for q in ' '.join(sys.argv[12:]).split('/')]
i=Image.open(ph).convert('RGB')
for w,q in((640,82),(900,82),(1254,82),(1800,78)):i.resize((w,w),Image.LANCZOS).save(O+f'm/{n}-{w}.webp',quality=q,method=6)
z=Image.open(nr).convert('RGB');z.resize((1500,1500),Image.LANCZOS).save(O+f'f/zb-{co}.webp',quality=80,method=6);k=z.width/cw
c=np.asarray(z.crop([round(v) for v in((bx-cx)*k,(by-cy)*k,(bx-cx+bw)*k,(by-cy+bh)*k)])).astype(np.float32)/255;s=720/c.shape[1];c=cv2.resize(c,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);h,w=c.shape[:2];lum=c.max(2);m=np.zeros((h,w),np.uint8)
for q in pol:cv2.fillPoly(m,[np.int32([((x-bx)*k*s,(y-by)*k*s) for x,y in q])],255)
m=cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),2.5)*np.clip((.30-(c.max(2)-c.min(2)))/.12,0,1);rg=np.random.default_rng(4);ce=11;N=int(1.7*h*w/ce/ce);p=np.c_[rg.uniform(0,w,N),rg.uniform(0,h,N)];l0=lum[p[:,1].astype(int),p[:,0].astype(int)];yy,xx=np.mgrid[0:h,0:w].astype(np.float32);j=cKDTree(np.c_[p,l0*ce*4]).query(np.c_[xx.ravel(),yy.ravel(),lum.ravel()*ce*4])[1].reshape(h,w)
G=rg.integers(0,5,N);pw=rg.uniform(.4,1,N);tn=np.ones((N,3),np.float32);f=rg.random(N)<.22;tn[f]=np.float32([[1,.9,.7],[.7,.87,1],[1,.86,.94],[.82,.97,.9]])[rg.integers(0,4,f.sum())]
for g in range(3):
    a=cv2.GaussianBlur(((G[j]==g)*pw[j]*m).astype(np.float32),(0,0),.8);Image.fromarray((np.dstack([tn[j],a])*255).clip(0,255).astype(np.uint8)).save(O+f'f/zb-{co}-{g+1}.webp',quality=86,method=6)
cv2.imwrite('near.jpg',(c[...,::-1]*(.35+.65*m[...,None])*255))
