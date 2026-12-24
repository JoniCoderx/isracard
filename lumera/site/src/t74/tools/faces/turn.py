# the pieces of the turning display: our own photographs without their grey, on white, as large as the originals allow
import cv2,numpy as np,os
from PIL import Image
R='/home/user/isracard/lumera/site/';C=R+'public/p74/c/';O=R+'public/p74/r/';M=R+'media/packshots/';os.makedirs(O,exist_ok=True)
BIG={'vow':'vow-gold/vow-yg-34','icon':'icon-gold/icon-yg-34','tear':'tria-gold/tria-earrings-yg-front','tbangle':'tria-gold/tria-bangle-yg-34'}
S=[]
for n in('vow','cadence','icon','tear','eclipse','tbangle'):
  i=np.float32(Image.open(f'{C}{n}-y-840.webp').convert('RGBA'));h,w=i.shape[:2];src='840'
  if n in BIG:   # the same piece in the large original: found by its own picture, then the outline is carried over
    b=np.float32(Image.open(M+BIG[n]+'-2048.jpg').convert('RGB'));g=cv2.cvtColor(b,cv2.COLOR_RGB2GRAY);best=(-1,)
    a0=i[...,3:]/255;t0=cv2.cvtColor(i[...,:3]*a0+245*(1-a0),cv2.COLOR_RGB2GRAY)
    for k in(.5,):
      G=cv2.resize(g,None,fx=k,fy=k,interpolation=cv2.INTER_AREA)
      for z in np.arange(.5,1.25,.01):
        t=cv2.resize(t0,None,fx=z*k,fy=z*k,interpolation=cv2.INTER_AREA)
        if t.shape[0]>=G.shape[0] or t.shape[1]>=G.shape[1]:continue
        r=cv2.matchTemplate(G,t,cv2.TM_CCOEFF_NORMED);_,v,_,p=cv2.minMaxLoc(r)
        if v>best[0]:best=(v,z,p[0]/k,p[1]/k)
    z0=best[1];best=(-1,)
    for z in np.arange(z0-.012,z0+.0121,.002):
      t=cv2.resize(t0,None,fx=z,fy=z,interpolation=cv2.INTER_AREA);r=cv2.matchTemplate(g,t,cv2.TM_CCOEFF_NORMED);_,v,_,p=cv2.minMaxLoc(r)
      if v>best[0]:best=(v,z,p[0],p[1])
    v,z,x,y=best;W,H=round(w*z),round(h*z);src=f'2048 x{z:.3f} fit {v:.3f}'
    if v>.93 and z>1.0:
      c=b[y:y+H,x:x+W];A=cv2.resize(i[...,3],(W,H),interpolation=cv2.INTER_CUBIC);A=np.clip((A-20)/215,0,1)*255;bg=np.median(b[:40].reshape(-1,3),0);q=A[...,None]/255;c=np.clip((c-(1-q)*bg)/np.maximum(q,.05),0,255);i=np.dstack([c,A])
    else:src+=' (840 kept)'
  h,w=i.shape[:2]
  if n in('tear','lear'):i=i[:int(h*(.982 if n=='tear' else .962))]
  i=np.pad(i,((14,14),(14,14),(0,0)));k=i[...,3:]/255;r=i[...,:3]
  p=np.dstack([r*k,k*255]);print(n,src,p.shape[1],p.shape[0])
  for s in(480,1080):
    e=min(1.3,s/max(p.shape[:2]));q=cv2.resize(p,None,fx=e,fy=e,interpolation=cv2.INTER_AREA if e<1 else cv2.INTER_CUBIC);q[...,:3]/=np.maximum(q[...,3:]/255,.02);Image.fromarray(q.clip(0,255).astype(np.uint8)).save(f'{O}{n}-{s}.webp',quality=86,alpha_quality=90,method=6)
