# the pieces that stand on the stones: our own product photographs without their grey, in the three golds
import cv2,numpy as np,sys,os
sys.argv=[sys.argv[0],'.'];sys.path.insert(0,os.path.dirname(__file__))
import wear as W
from PIL import Image
O='/home/user/isracard/lumera/site/public/p74/c/';os.makedirs(O,exist_ok=True)
for n,v in[('vow','34'),('icon','34'),('tear','front'),('tbangle','34'),('eclipse','34'),('aura','pair'),('lear','front'),('cadence','side'),('sillage','34')]:
  I=[cv2.imread(W.D+f'{n}-{g}-{v}-1254.webp').astype(np.float32) for g in 'ywr'];y,w,r=I;E=lambda k:cv2.getStructuringElement(2,(k,k))
  m=(np.maximum(np.abs(w-y).max(2),np.abs(w-r).max(2))>10).astype(np.uint8)
  c,l,s,_=cv2.connectedComponentsWithStats(m)
  for k in range(1,c):
    if s[k,4]<60:m[l==k]=0
  a=cv2.morphologyEx(m,cv2.MORPH_CLOSE,E(11 if n in('icon','aura') else 19))
  if n in('sillage','cadence'):   # small stones between their claws: what glitters near the gold belongs to it
    q=cv2.cvtColor(y,6);sd=np.sqrt(np.maximum(cv2.blur(q*q,(5,5))-cv2.blur(q,(5,5))**2,0));a=cv2.morphologyEx(a|((sd>7)&(cv2.dilate(m,E(31))>0)).astype(np.uint8),cv2.MORPH_CLOSE,E(27 if n=='cadence' else 9));a=cv2.erode(a,E(3))
  if n in('tear','lear'):a=W.src(n,v)[1]>.5;a=a.astype(np.uint8)
  if n=='vow':   # the claw-set stones: everything between their claws
    ys,xs=np.where(m);X,Y=xs.min(),ys.min();z=np.zeros_like(m)
    cv2.ellipse(z,(X+235,Y+206),(222,150),53,0,360,1,-1)
    d=(np.abs(y-np.median(y[:30].reshape(-1,3),0)).max(2)>7).astype(np.uint8)
    a|=cv2.morphologyEx((d|m)&z,cv2.MORPH_CLOSE,E(61))&z
  else:   # stones in their settings: closed by the gold around them
    c,l,s,_=cv2.connectedComponentsWithStats(1-a,connectivity=4)
    for k in range(1,c):
      q=l==k
      if n in('icon','eclipse','sillage') and s[k,4]<2600 and np.where(q)[1].mean()>np.where(m)[1].min()+.62*np.ptp(np.where(m)[1]):a[q]=1;continue   # light on the inside of the band
      if s[k,4]<6000 and cv2.Laplacian(y,cv2.CV_32F).std(2)[q].mean()+np.abs(cv2.Laplacian(cv2.cvtColor(y,6),cv2.CV_32F))[q].mean()>9:a[q]=1
  if n=='lear':   # the left one is the right one turned round
    u=1254/440.;X=np.where(m)[1];c0=X.min()+X.max();cv2.fillConvexPoly(a,np.int32([(c0-(px-895)*u,(py-3)*u) for px,py in[(1156,186),(1171,191),(1186,214),(1187,246),(1170,240),(1155,214)]]),1)
  c,l,s,_=cv2.connectedComponentsWithStats(1-a,connectivity=4)
  for k in range(1,c):
    if s[k,4]<{'aura':420,'lear':1500,'cadence':4000}.get(n,60):a[l==k]=1
  a=cv2.GaussianBlur(cv2.erode(a,np.ones((2,2),np.uint8)).astype(np.float32),(0,0),.8);ys,xs=np.where(a>.2);y0,y1,x0,x1=ys.min()-6,ys.max()+7,xs.min()-6,xs.max()+7
  for g,i in zip('ywr',I):
    bg=np.median(i[:30].reshape(-1,3),0);A=a[...,None];c=np.clip((i-(1-A)*bg)/np.maximum(A,.05),0,255);q=np.dstack([c[...,::-1],a*255])[y0:y1,x0:x1]
    p=q.copy();p[...,:3]*=p[...,3:]/255
    for s in(420,840):
      z=s/max(q.shape[:2]);r=cv2.resize(p,None,fx=z,fy=z,interpolation=cv2.INTER_AREA);r[...,:3]/=np.maximum(r[...,3:]/255,.02);Image.fromarray(r.clip(0,255).astype(np.uint8)).save(f'{O}{n}-{g}-{s}.webp',quality=84,alpha_quality=90,method=6)
  print(n,q.shape[1],q.shape[0])
