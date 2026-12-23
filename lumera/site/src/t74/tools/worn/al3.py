import cv2,numpy as np,json
from scipy.optimize import minimize
D='/home/user/isracard/lumera/site/public/p73/g/'
I={'tria':(1,0,0),'tbangle':(1,0,0),'lear':(1,0,0),'tear':(1,0,0),'lbangle':(1,0,0),'eneck':(1,0,0),'ebrac':(.985,-6,0),'lneck':(.711,200,136)}
R={}
def f(a):a=a.astype(np.float32);return np.clip(90-(a.max(2)-a.min(2)),0,90)*(a.max(2)>70)+a.max(2)*.3
for k,(s0,tx,ty) in I.items():
  w,y,r=[cv2.imread(D+f'{k}-{v}-worn-1254.webp') for v in 'wyr'];n=cv2.imread(f'vt/real/{k}@.png')
  d=np.maximum(np.abs(w.astype(int)-y).max(2),np.abs(w.astype(int)-r).max(2));m=(d>14).astype(np.uint8)
  if 'neck' in k:   # the pendant and its chain near it lead
    m[:int(np.percentile(np.where(m)[0],35))]=0
  ys,xs=np.where(m);c=np.array([xs.mean(),ys.mean()]);mk=cv2.dilate(m,np.ones((23,23),np.uint8));W,Nn=f(w),f(n)
  def M(p):a=p[0]/57.3;s=s0*(1+p[1]/100);A=np.array([[np.cos(a),-np.sin(a)],[np.sin(a),np.cos(a)]])*s;b=c*s0+np.array([tx,ty])+p[2:4];return np.hstack([A,(b-A@c)[:,None]])
  best=None
  for sg in(5,1.6):
    A_,B_=[cv2.GaussianBlur(i,(0,0),sg) for i in(W,Nn)]
    q=np.where(mk)[0].size;yy,xx=np.where(mk);j=np.random.default_rng(0).permutation(len(yy))[:9000];P=np.stack([xx[j],yy[j]],0).astype(float);a=A_[yy[j],xx[j]];a=(a-a.mean())/a.std()
    def cost(p):
      T=M(p);u=(T[:,:2]@P+T[:,2:]).astype(np.float32);b=cv2.remap(B_,u[0][None],u[1][None],1)[0];return -((b-b.mean())/(b.std()+1e-6)*a).mean()+.002*(p[0]**2+p[1]**2/4)
    st=[np.zeros(4)]+[np.array([0,0,dx,dy.__float__()]) for dx in(-14,14,0) for dy in(-14,0,14)] if best is None else [best]
    rs=[minimize(cost,x0,method='Nelder-Mead',options=dict(initial_simplex=np.vstack([x0]+[x0+e for e in np.diag([2,3,5,5])]),maxiter=250)) for x0 in st];z=min(rs,key=lambda t:t.fun);best=z.x
  print(k,round(-z.fun,3),np.round(best,2));R[k]=M(best).tolist()
json.dump(R,open('vt/al2.json','w'))
