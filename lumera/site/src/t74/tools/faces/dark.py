# the four women who stand in the dark, cut free of it: one can stand beside the other in the same darkness
# usage: python dark.py <folder with w1..w6.png of wear.py>
import cv2,numpy as np,sys,os
from PIL import Image
F=sys.argv[1]+'/';O='/home/user/isracard/lumera/site/public/p74/f/'
for i,n in[(1,'tria'),(2,'icon'),(5,'sillage'),(6,'eclipse')]:
  g=cv2.imread(F+f'w{i}.png').astype(np.float32);h,w=g.shape[:2]
  bk=np.median(g[:120,:120].reshape(-1,3),0);g=np.clip((g-bk*.9)*255/(255-bk*.9),0,255)
  m=cv2.GaussianBlur(g.max(2),(0,0),2.2);a=np.clip((m-3)/26,0,1);a=a*a*(3-2*a)
  x=np.linspace(0,1,w)[None];f=np.clip(np.minimum(x,1-x)/.13,0,1);f=f*f*(3-2*f);a=a*f
  y=np.linspace(0,1,h)[:,None];e=np.clip((.95-y)/(.24 if i==6 else .2),0,1);a=a*e*e*(3-2*e)      # nobody ends in a straight edge
  o=np.dstack([g,a*255]).astype(np.uint8)
  for s in(720,1200):
    q=cv2.resize(o,(s,int(s*1.25)),interpolation=cv2.INTER_AREA);q[...,3]=cv2.GaussianBlur(q[...,3],(0,0),1.5)//2*2;q[q[...,3]==0]=0
    Image.fromarray(cv2.cvtColor(q,cv2.COLOR_BGRA2RGBA)).save(f'{O}{n}-n-{s}.webp',quality=78 if s<900 else 74,alpha_quality=82,method=6)
