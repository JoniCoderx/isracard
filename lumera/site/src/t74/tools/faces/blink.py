import cv2,numpy as np
from scipy.interpolate import PchipInterpolator as P
EYES=[dict(x=(672,836),L=[(672,556),(700,551),(725,547),(760,546),(790,549),(812,562),(836,576)],B=[(672,560),(700,566),(730,575),(760,576),(800,574),(836,577)],C=[(672,545),(700,531),(740,519),(780,521),(810,539),(836,570)]),
 dict(x=(964,1122),L=[(964,573),(990,558),(1010,547),(1040,546),(1070,548),(1095,556),(1122,560)],B=[(964,574),(990,572),(1020,574),(1045,576),(1080,569),(1122,561)],C=[(964,566),(990,536),(1010,521),(1040,515),(1070,519),(1100,532),(1122,550)])]
def blink(g,b):
  """g float image 1792 wide, b 0 open .. 1 shut"""
  if b<=0:return g
  o=g.copy();Y=np.arange(480,600);g=g.copy()
  for x,y in((762,541),(763,569),(1043,540),(1044,569)):   # the small lights of the eye do not lie on the lid
    q=g[y-9:y+10,x-9:x+10];v=q.max(2);q[v>70]=np.float32([10,14,24]) if y<560 else q[v>70]*.35
  for e in EYES:
    x0,x1=e['x'];X=np.arange(x0,x1);f=lambda k:P(*zip(*e[k]))(X)
    L,B,C=f('L'),f('B'),f('C');yy=Y[:,None].astype(np.float32);E=L+b*(B-L)*1.02
    # skin of the lid: taken from above the crease, smoothed along the lid, darker near the lashes
    t=np.clip((yy-C)/(E-C+1e-3),0,1)
    sy=(C-13+t*9).astype(np.float32);mx=np.broadcast_to(X[None].astype(np.float32),sy.shape)
    skin=cv2.remap(cv2.GaussianBlur(g,(0,0),1.6),mx.copy(),sy,cv2.INTER_LINEAR);skin=cv2.GaussianBlur(skin,(0,0),sigmaX=11,sigmaY=3);gr=g[640:760,1000:1000+(x1-x0)] if x1-x0<=180 else 0;gr=gr-cv2.GaussianBlur(gr,(0,0),4);skin=skin+gr[:skin.shape[0]]*.8
    dome=1.06+.16*np.sin(np.pi*np.clip(t*.9,0,1))-.42*np.clip((t-.72)/.28,0,1)**2
    skin=skin*dome[...,None]
    # lashes and the dark line ride on the edge of the lid
    ly=(yy-(E-L)).astype(np.float32);lash=cv2.remap(g,mx.copy(),ly,cv2.INTER_LINEAR)
    lum=lash.mean(2);d=yy-E
    a=np.clip((d+13)/8,0,1)*np.clip((3.5-d)/3,0,1)*np.clip((95-lum)/60,0,1)
    n=skin*(1-a[...,None])+lash*a[...,None]
    # where the lid is
    m=np.clip((yy-C-1)/3,0,1)*np.clip((E+2.5-yy)/2.5,0,1)
    ed=np.clip((X-x0)/16,0,1)*np.clip((x1-X)/16,0,1);m=m*ed*min(1,b*3)
    r=o[480:600,x0:x1];r[:]=r*(1-m[...,None])+n*m[...,None]
  return o
if __name__=='__main__':
  g=cv2.imread('../fc/w4.png').astype(np.float32);out=[]
  for b in(0,.35,.7,1):
    q=blink(g,b);out.append(cv2.resize(q[430:640,600:1180],None,fx=1.6,fy=1.6,interpolation=3))
  cv2.imwrite('bl.jpg',np.vstack([np.hstack(out[:2]),np.hstack(out[2:])]))
