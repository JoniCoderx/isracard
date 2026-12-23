# small repairs to the product photos; the jewel's design is not touched
import cv2,numpy as np,glob,os
D='/home/user/isracard/lumera/site/public/p73/g/'
def lift(a,p=.7):
  bg=246.;x=a/bg;return np.where(x<1,bg*np.clip(x,0,1)**p,a)
def smudge(a):
  g=np.zeros(a.shape[:2],np.float32);g[60:225,370:680]=1;g=cv2.GaussianBlur(g,(0,0),12)[...,None];a=a*(1-g)+np.median(a[20:50,500:800],(0,1))*g
  c=a.max(2)-a.min(2);q=((a.min(2)>196)&(c<14)).astype(np.float32);q[:780]=0;q=cv2.erode(q,np.ones((7,7)));q=cv2.GaussianBlur(q,(0,0),4)[...,None]
  return a*(1-q)+cv2.GaussianBlur(a,(0,0),13)*q
def band(a,lim):
  g=np.zeros(a.shape[:2],np.float32)
  g[395:lim]=1;g=cv2.GaussianBlur(g,(1,31),0,sigmaY=5)[...,None]
  p=cv2.copyMakeBorder(a,0,0,200,200,cv2.BORDER_REPLICATE);s=cv2.GaussianBlur(p,(0,0),sigmaX=34,sigmaY=5)[:,200:-200]
  return a*(1-g)+s*g
out=[]
for v in 'wyr':
  for k,f in [('eear-%s-front',lift),('eear-%s-macro',lift),('eear-%s-34',lambda a:lift(a,.84)),('eear-%s-side',lambda a:lift(a,.84)),('lneck-%s-macro',smudge),('tria-%s-macro',lambda a:band(a,530)),('tbangle-%s-macro',lambda a:band(a,518))]:
    a=cv2.imread(D+k%v+'-1254.webp').astype(np.float32);b=np.clip(f(a),0,255).astype(np.uint8);cv2.imwrite('vt/fin/P-'+k%v+'.png',b,[16,1])
    if v in 'wy' and k[-4:]!='side':out.append(cv2.resize(b,(620,620),interpolation=cv2.INTER_AREA))
cv2.imwrite('vt/p.jpg',np.vstack([np.hstack(out[i:i+4]) for i in range(0,12,4)]))
