# the owner's three worn photographs of DUET (ring, necklace, bangle) in the sizes the page asks for, and the bangle's near crop with three sets of facets
# usage: worn3.py <ring.jpg> <necklace.jpg> <bangle x3> <earrings>
import cv2,numpy as np,sys
from PIL import Image
from scipy.spatial import cKDTree
O='/home/user/isracard/lumera/site/public/p74/'
for n,f in zip(('duet','dneck','dbangle','dear'),sys.argv[1:5]):
    i=Image.open(f).convert('RGB')
    for w,q in((640,82),(900,82),(1254,82),(1800,78)):i.resize((w,w),Image.LANCZOS).save(O+f'm/{n}-{w}.webp',quality=q,method=6)
i=Image.open(sys.argv[3]).convert('RGB');k=i.width/1024;i.crop([round(v*k) for v in(360,430,821,891)]).resize((1383,1383),Image.LANCZOS).save(O+'f/zb-duet.webp',quality=80,method=6)
b=(528,620,120,80);c=np.asarray(i.crop([round(v*k) for v in(b[0],b[1],b[0]+b[2],b[1]+b[3])])).astype(np.float32)/255;h,w=c.shape[:2];lum=c.max(2)
m=np.zeros((h,w),np.uint8)
for q in([(539,640),(546,632),(556,629),(568,634),(583,653),(570,660),(556,663),(544,660),(539,651)],[(590,668),(604,660),(618,658),(631,661),(637,669),(637,680),(630,688),(619,690),(606,684)]):cv2.fillPoly(m,[np.int32((np.float32(q)-b[:2])*k)],255)
m=cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),2.5);rg=np.random.default_rng(4);ce=9;N=int(1.7*h*w/ce/ce);p=np.c_[rg.uniform(0,w,N),rg.uniform(0,h,N)];l0=lum[p[:,1].astype(int),p[:,0].astype(int)];yy,xx=np.mgrid[0:h,0:w].astype(np.float32);j=cKDTree(np.c_[p,l0*ce*4]).query(np.c_[xx.ravel(),yy.ravel(),lum.ravel()*ce*4])[1].reshape(h,w)
G=rg.integers(0,5,N);pw=rg.uniform(.4,1,N);tn=np.ones((N,3),np.float32);f=rg.random(N)<.22;tn[f]=np.float32([[1,.9,.7],[.7,.87,1],[1,.86,.94],[.82,.97,.9]])[rg.integers(0,4,f.sum())]
for g in range(3):
    a=((G[j]==g)*pw[j]*m).astype(np.float32);a=cv2.GaussianBlur(a,(0,0),.8);Image.fromarray((np.dstack([tn[j],a])*255).clip(0,255).astype(np.uint8)).save(O+f'f/zb-duet-{g+1}.webp',quality=86,method=6)
v=c*(1-.0);t=np.dstack([v[...,::-1]*255]);cv2.imwrite('fz.jpg',np.hstack([t,(t*(.4+.6*m[...,None]))]))
