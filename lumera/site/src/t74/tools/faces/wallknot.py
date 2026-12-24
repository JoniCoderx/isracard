# the house's knot on the red wall behind them: the wall is told from the two by its colour, so it stays behind every hair as they move
# functions: matte(frame) -> how much of each point is wall; knot(frame, matte, sym, cx, cy, height, zoom, kind) -> frame
import cv2,numpy as np
def matte(g):
  f=g.astype(np.float32);R=f[...,2];o=np.maximum(f[...,0],f[...,1]);q=(R-o)/(R+6);h,w=q.shape;k=w/720
  m=np.clip((q-.36)/.18,0,1)*np.clip((R-26)/16,0,1);b=(m>.5).astype(np.uint8);n,l=cv2.connectedComponents(b);keep=np.unique(np.concatenate([l[0],l[:h//3,0],l[:h//3,-1]]));keep=keep[keep>0]
  c=np.isin(l,keep).astype(np.uint8);c=cv2.morphologyEx(c,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8));c=cv2.morphologyEx(c,cv2.MORPH_CLOSE,np.ones((1,2*round(9*k)+1),np.uint8));c=cv2.dilate(c,np.ones((3,3),np.uint8),iterations=max(1,round(k)));return cv2.GaussianBlur(np.maximum(m,cv2.erode(c,np.ones((5,5),np.uint8)))*c,(0,0),.7*k)
def knot(g,m,sym,cx,cy,hh,z=1.,kind='light'):
  H,W=g.shape[:2];s=hh*z/sym.shape[0];c=lambda a,b:(W/2+(a-W/2)*z,H*.5+(b-H*.5)*z);x,y=c(cx,cy);M=np.float32([[s,0,x-sym.shape[1]*s/2],[0,s,y-hh*z/2]]);v=cv2.warpAffine(sym,M,(W,H),flags=cv2.INTER_AREA);k=W/720
  soft=cv2.GaussianBlur(v,(0,0),1.6*k)*.75+cv2.GaussianBlur(v,(0,0),9*k)*.25;f=g.astype(np.float32)
  if kind=='light':                       # light through a cut-out, falling on the wall
    f=f+(f*np.float32([.55,.62,.82])+np.float32([4,5,14]))*(soft*m)[...,None]
  else:                                   # the knot raised out of the wall itself: lit from the upper left, in shadow at the lower right
    a=cv2.GaussianBlur(v,(0,0),2.2*k);d=5*k;sh=lambda q:cv2.warpAffine(a,np.float32([[1,0,q],[0,1,q]]),(W,H));e=np.clip(sh(d)-sh(-d),-1,1);cast=cv2.GaussianBlur(cv2.warpAffine(v,np.float32([[1,0,13*k],[0,1,16*k]]),(W,H)),(0,0),9*k)*(1-a)
    f=f*(1+(a*.10+np.clip(-e,0,1)*.62-np.clip(e,0,1)*.36-cast*.36)*m)[...,None]
  return f.clip(0,255).astype(np.uint8)
