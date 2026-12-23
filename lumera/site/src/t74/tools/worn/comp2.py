# the real jewel (from the worn photos already on the site) laid over the new model photo
import cv2,numpy as np,json,sys,os
D='/home/user/isracard/lumera/site/public/p73/g/';N=1254
P={'tneck-close':'tneck-%s-close','tneck-worn':'tneck-%s-worn','dneck-worn':'dneck-%s-worn','dneck-close':'dneck-%s-close'}
AL=json.load(open('vt/al2.json'))
def sim(s,deg,src,dst,flip=False):   # source point -> target point, scale, turn, mirrored
  a=np.deg2rad(deg);A=np.float64([[np.cos(a),-np.sin(a)],[np.sin(a),np.cos(a)]])*s
  if flip:A=A@np.diag([-1.,1.])
  return np.hstack([A,(np.float64(dst)-A@np.float64(src))[:,None]])
CROP={'eear':(318,140,600),'eclipse':(190,250,700),'dear':(330,130,680)}
NEW=json.load(open('vt/new.json')) if os.path.exists('vt/new.json') else {}
def mask(w,y,r,k):
  d=np.maximum(np.abs(w-y).max(2),np.abs(w-r).max(2));m=(d>14).astype(np.uint8)
  n,l,s,_=cv2.connectedComponentsWithStats(cv2.dilate(m,np.ones((5,5),np.uint8)))
  for i in range(1,n):
    if s[i,4]<90:m[l==i]=0
  e=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(75,75) if k in('dbangle','dear') else (45,45)))
  if k in('dear','dbangle','dneck-worn','dneck-close'):   # large claw-set stones: everything between the claws
    e=e*0;pts=cv2.findNonZero(m)
    if k[:5]=='dneck':
      t=m.copy();yy=np.where(m)[0];t[:int(yy.max()-(62 if k=='dneck-worn' else 135))]=0;cv2.fillConvexPoly(e,cv2.convexHull(cv2.findNonZero(t)),1)
    elif k=='dear':cv2.fillConvexPoly(e,cv2.convexHull(pts),1)
    else:e[545:745,585:695]=1
  c=w.max(2)-w.min(2);st=((c<24)&(e>0)&((w.max(2)>95)|(cv2.erode(cv2.dilate(m,np.ones((9,9),np.uint8)),np.ones((5,5),np.uint8))>0))).astype(np.uint8)
  if k in('dbangle','dneck-worn'):
    # only the two stones, never the knit behind them
    st[(cv2.dilate(m,np.ones((3,3),np.uint8))==0)&(w.max(2)<0)]=0
  a=m|st;a=cv2.morphologyEx(a,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))
  # fill the small gaps (stones), keep the open windows
  n,l,s,_=cv2.connectedComponentsWithStats(1-a,connectivity=4)
  for i in range(1,n):
    q=l==i
    if s[i,4]<(9000 if k in('dear','dneck-close') else 1500) and (c[q].mean()<30 or s[i,4]<12):a[q]=1
  n,l,s,_=cv2.connectedComponentsWithStats(a)
  for i in range(1,n):
    if s[i,4]<14:a[l==i]=0
  return a
SK=lambda b:cv2.morphologyEx(((b[...,2].astype(int)-b[...,0]>30)&(b[...,2]>70)).astype(np.float32),cv2.MORPH_CLOSE,np.ones((45,45)))
def base(k):
  f=f'vt/out/{k}@2.png';g=cv2.imread(f) if os.path.exists(f) else cv2.resize(cv2.imread(f'vt/out/{k}.jpg'),None,fx=2,fy=2,interpolation=cv2.INTER_LANCZOS4)
  if os.path.exists(f):   # the enlarger shifts the tone a little from tile to tile: put the photograph's own tone back
    c=cv2.resize(cv2.imread(f'vt/out/{k}.jpg'),(g.shape[1],g.shape[0]),interpolation=cv2.INTER_CUBIC).astype(np.float32);u=g.astype(np.float32)
    dark=lambda q:q.max(2)<60
    for y in range(0,g.shape[0],512):
      for x in range(0,g.shape[1],512):
        q=(slice(y,y+512),slice(x,x+512));d=c[q]-u[q];K=dark(c[q]);L=cv2.GaussianBlur(K.astype(np.float32),(0,0),6)[...,None]
        u[q]+=(np.median(d[K],0) if K.sum()>400 else 0)*L+(np.median(d[~K],0) if (~K).sum()>400 else 0)*(1-L)
    u+=cv2.GaussianBlur(c,(0,0),4)-cv2.GaussianBlur(u,(0,0),4);g=np.clip(u,0,255).astype(np.uint8)
  if k in CROP:x,y,s=[2*v for v in CROP[k]];g=g[y:y+s,x:x+s]
  return cv2.resize(g,(N,N),interpolation=cv2.INTER_AREA if g.shape[0]>N else cv2.INTER_LANCZOS4)
def go(k):
  p=P.get(k,k+'-%s-worn');I=[cv2.imread(D+p%v+'-1254.webp').astype(np.float32) for v in 'wyr']
  a=mask(*I,k);b=cv2.imread(f'vt/real/{k}@.png');M=np.float64(NEW[k] if k in NEW else sim(*[v for v in NEWS[k]]) if k in NEWS else AL[k])
  w2=lambda im,f:cv2.warpAffine(im,M,(N,N),flags=f)
  z=np.sqrt(abs(np.linalg.det(M[:,:2])))
  if z<.75:I=[cv2.GaussianBlur(i,(0,0),.42/z) for i in I]
  A=cv2.GaussianBlur(a.astype(np.float32),(0,0),.7 if z>.75 else .42/z);A=np.clip(w2(A,1)*1.25-.12,0,1)
  if k in TONE:
    L=cv2.cvtColor(b,cv2.COLOR_BGR2LAB).astype(np.float32);L[...,1]=128+(L[...,1]-128)*TONE[k];L[...,2]=128+(L[...,2]-128)*(.8 if k=='eneck' else 1);b=cv2.cvtColor(np.clip(L,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
  if k in('tneck-worn','ebrac','dneck-worn','dneck-close'):   # the chain goes round the wrist, not over the sleeve
    t=cv2.GaussianBlur(cv2.morphologyEx(SK(b),cv2.MORPH_OPEN,np.ones((25,25))),(0,0),1.5);A=A*t
  h=ERASE.get(k)
  if k not in('dbangle','dneck-worn','dneck-close','dear','eear','tneck-worn','tneck-close'):
    q=(cv2.dilate(A,np.ones((9,9) if k!='eclipse' else (5,5)))>.3).astype(np.uint8)
    grey=((b.max(2).astype(int)-b.min(2)<34)).astype(np.uint8)*(cv2.dilate(A,np.ones((37,37)))>.3)*(cv2.blur(SK(b),(41,41))>.72);q|=cv2.dilate(grey.astype(np.uint8),np.ones((7,7),np.uint8))   # what is left of the drawn jewel
    if h is not None:
      t=np.zeros((N,N),np.uint8);cv2.ellipse(t,h[:2],h[2:4],h[4] if len(h)>4 else 0,0,360,1,-1)
      if k=='eclipse':cv2.line(t,(713,722),(717,760),1,30);cv2.line(t,(720,820),(718,872),1,30)
      q|=t
    s=cv2.inpaint(b,q,5,cv2.INPAINT_TELEA);s=np.where(q[...,None]>0,cv2.GaussianBlur(s,(0,0),1.6),s).astype(np.float32)
    s+=cv2.GaussianBlur(np.random.default_rng(4).normal(0,1,(N,N,1)).astype(np.float32),(0,0),.8)[...,None]*4.5*q[...,None]
  else:s=b.astype(np.float32)
  if k=='dbangle':
    # knuckles: the red calmed down to the tone of the wrist
    L=cv2.cvtColor(np.clip(s,0,255).astype(np.uint8),cv2.COLOR_BGR2LAB).astype(np.float32);L[...,1]=np.minimum(L[...,1],141+(L[...,1]-141)*.35);s=cv2.cvtColor(np.clip(L,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR).astype(np.float32)
  sh=cv2.GaussianBlur(np.roll(A,(5,-2),(0,1)),(0,0),4.5)*(.42 if k in('dbangle','dear','eear','eclipse') else .25)
  s*=(1-sh[...,None]*np.float32([1,.93,.86]))
  o=[];gr=cv2.GaussianBlur(np.random.default_rng(9).normal(0,1,(N,N)).astype(np.float32),(0,0),.75)[...,None]*4
  for i in I:o.append(np.clip(s*(1-A[...,None])+(cv2.GaussianBlur(w2(i,2).clip(0,255),(0,0),.55)*.97+4+gr)*A[...,None],0,255).astype(np.uint8))
  return b,o,A
TONE={} and {'dneck-worn':.78,'eneck':.97,'eear':.84,'dear':.9,'tear':.85,'tria':.92,'lear':.9}
NEWS={'tneck-worn':(1.15,4,(679,766),(600,770)),'tneck-close':(1.45,4,(622,692),((600-360)*1254/480,(770-450)*1254/480)),'dbangle':(1,0,(660,670),(655,668)),
 'dneck-worn':(.715,0,(650,880),(686,790)),'dneck-close':(1.06,0,(690,700),(600,800)),
 'dear':(.31,0,(637,797),((604-270)*2.09,(284-0)*2.09),True),
 'eear':(.4,0,(661,644),((870-606)*1254/765,(284-15)*1254/765)),
 'eclipse':(.6,-68,(632,664),((521-150)*1254/780,(481-30)*1254/780))}
ERASE={}
if __name__=='__main__':
  os.makedirs('vt/fin2',exist_ok=True)
  for k in sys.argv[1:]:
    b,o,A=go(k)
    for v,i in zip('wyr',o):cv2.imwrite(f'vt/fin2/{k}-{v}.png',i,[16,1])
    ys,xs=np.where(A>.5);print(k,xs.min(),ys.min(),xs.max(),ys.max())
