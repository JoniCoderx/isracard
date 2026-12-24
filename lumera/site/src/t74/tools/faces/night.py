# the woman of the opening without her wall, to stand in the dark
# usage: python night.py <folder with w4.png of wear.py>
import cv2,numpy as np,sys
F=sys.argv[1]+'/';g=cv2.imread(F+'w4.png');h,w=g.shape[:2];K=2
s=cv2.resize(g,(w//2,h//2),interpolation=cv2.INTER_AREA);H,W=s.shape[:2]
# a first outline by hand, then the cut finds the edge by itself
P=lambda a:np.int32([a])
near=P([(0,1120),(0,690),(36,618),(150,592),(272,562),(262,420),(256,230),(268,120),(330,30),(400,2),(500,2),(575,40),(622,130),(640,240),(636,420),(634,560),(720,590),(862,618),(896,690),(896,1120)])
sure=P([(40,1118),(30,740),(60,650),(180,612),(290,585),(290,420),(284,230),(300,130),(350,55),(410,20),(490,20),(555,60),(598,140),(614,240),(614,420),(612,575),(700,606),(840,636),(872,740),(880,1118)])
m=np.full((H,W),cv2.GC_BGD,np.uint8);cv2.fillPoly(m,near,cv2.GC_PR_FGD);cv2.fillPoly(m,sure,cv2.GC_FGD)
b=np.zeros((1,65));f=np.zeros((1,65));cv2.grabCut(s,m,None,b,f,6,cv2.GC_INIT_WITH_MASK)
a=((m==1)|(m==3)).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(a);a=(l==1+st[1:,4].argmax()).astype(np.uint8)
a=cv2.morphologyEx(a,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(7,7)))
cv2.imwrite(F+'m4.png',a*255);k=s*a[...,None]+(np.uint8([90,20,160])*(1-a[...,None])).astype(np.uint8);cv2.imwrite(F+'m4v.jpg',k)
from PIL import Image
O='/home/user/isracard/lumera/site/public/p74/f/'
A=cv2.resize(a.astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC);A=cv2.GaussianBlur(A,(0,0),2.2);A=np.clip((A-.52)/.36,0,1)
x=np.linspace(0,1,w)[None];y=np.linspace(0,1,h)[:,None];S=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
c=g.astype(np.float32)/255;c=c**1.16
# one lamp, from her left: her other shoulder goes into the dark, and so does everything low
L=(.2+.8*S((x-.02)/.46))*(1-.35*S((x-.78)/.22))*(1-.55*S((y-.62)/.38));c=c*L[...,None]*np.float32([.93,.98,1.03])
A=A*S(x/.13)*S((1-x)/.13)      # her arms end in the dark and not at the edge of the photograph
o=np.dstack([c[...,::-1]*255,A*255]).clip(0,255).astype(np.uint8)
for s in(800,1200,1792):Image.fromarray(o).resize((s,round(h*s/w)),Image.LANCZOS).save(f'{O}her-n-{s}.webp',quality=82,alpha_quality=90,method=6)
# the first picture for a camera: she alone on black, sixteen by nine
f=np.zeros((1080,1920,3),np.float32);z=1200/h;q=cv2.resize(np.dstack([c*A[...,None]*255,A]),None,fx=z,fy=z,interpolation=cv2.INTER_AREA)[:1060];f[20:20+q.shape[0],480+(960-q.shape[1])//2:480+(960-q.shape[1])//2+q.shape[1]]=q[...,:3]
cv2.imwrite(F+'first.png',(f+np.random.default_rng(2).normal(0,1.2,f.shape)).clip(0,255).astype(np.uint8))
# the pieces that float behind her: some near and sharp, some far and soft
C='/home/user/isracard/lumera/site/public/p74/c/'
for n,cr,bl in[('vow',None,0),('cadence',None,0),('icon',None,0),('eclipse',None,1.6),('tear',(0,.42,.982),0),('lear',(0,.5,.962),1.2),('aura',(0,.5,1),2.2),('tbangle',None,2.6),('sillage',None,3)]:
  i=np.float32(Image.open(f'{C}{n}-y-840.webp').convert('RGBA'));H,W=i.shape[:2]
  if cr:i=i[:int(H*cr[2]),int(W*cr[0]):int(W*cr[1])]
  i=np.pad(i,((16,16),(16,16),(0,0)));k=i[...,3:]/255;r=255*(i[...,:3]/255)**1.38*np.float32([1.05,.98,.9]);p=np.dstack([r*k,k*255])
  if n=='sillage':  # the window of the ring is open
    v=(i[...,:3].min(2)>232)&(i[...,:3].max(2)-i[...,:3].min(2)<9);v=cv2.morphologyEx(v.astype(np.uint8),cv2.MORPH_OPEN,np.ones((9,9),np.uint8));v[int(v.shape[0]*.5):]=0;p*=1-cv2.GaussianBlur(v.astype(np.float32),(0,0),1)[...,None]
  if bl:p=cv2.GaussianBlur(p,(0,0),bl)
  t=np.maximum(p[...,3:]/255,.02);p[...,:3]/=t;j=Image.fromarray(p.clip(0,255).astype(np.uint8));print(n,j.size)
  for s in(360,720):
    e=s/max(j.size);j.resize((round(j.size[0]*e),round(j.size[1]*e)),Image.LANCZOS).save(f'{O}n-{n}-{s}.webp',quality=82,alpha_quality=88,method=6)
