# the real jewels (our own product photographs) worn by the six women of the opening
# usage: python wear.py <folder with f1..f6.jpg> ; writes w1..w6.png at twice the size
import cv2,numpy as np,sys,os
D='/home/user/isracard/lumera/site/public/p73/g/';F=sys.argv[1]+'/';K=2
def src(n,view,all3=0):
  I=[cv2.imread(D+f'{n}-{v}-{view}-1254.webp').astype(np.float32) for v in 'ywr'];y,w,r=I
  bg=np.median(y[:30].reshape(-1,3),0);d=np.abs(y-bg).max(2)
  metal=(np.maximum(np.abs(w-y).max(2),np.abs(w-r).max(2))>11).astype(np.uint8)
  g=cv2.cvtColor(y,cv2.COLOR_BGR2GRAY);sd=np.sqrt(np.maximum(cv2.blur(g*g,(5,5))-cv2.blur(g,(5,5))**2,0))
  near=cv2.dilate(metal,np.ones((25,25),np.uint8));stone=((d>16)&(sd>5)&(near>0)).astype(np.uint8)
  a=cv2.morphologyEx(metal|stone,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
  n_,l,s,_=cv2.connectedComponentsWithStats(1-a,connectivity=4)      # facets close, the open windows of the design stay open
  for i in range(1,n_):
    q=l==i
    if s[i,4]<40 or(s[i,4]<9000 and(sd[q]>6).mean()>.4):a[q]=1
  n_,l,s,_=cv2.connectedComponentsWithStats(a)
  for i in range(1,n_):
    if s[i,4]<30:a[l==i]=0
  u=1254/440.
  if n=='dneck':
    # the two pears, claw to claw (read off an enlarged print)
    for P in([(1470,935),(1500,908),(1545,900),(1585,912),(1632,935),(1612,965),(1575,990),(1520,1000),(1485,985),(1467,960)],[(1612,988),(1650,950),(1700,930),(1750,935),(1782,960),(1780,990),(1755,1008),(1710,1010),(1660,1003)]):
      P=np.float64(P);P=np.stack([(810+(P[:,0]-1300)/3.2-912)/.7576+222,(1430+(P[:,1]-716)/3.2-1504)/.7576+267],1);cv2.fillPoly(a,[np.int32(P*u)],1)
  if n=='lear':cv2.fillConvexPoly(a,np.int32((np.float64([(1156,186),(1171,191),(1186,214),(1187,246),(1170,240),(1155,214)])-[895,3])*u),1)
  if n=='tear':a[int(338.5*u):]=0
  a=cv2.GaussianBlur(cv2.erode(a,np.ones((2,2),np.uint8)).astype(np.float32),(0,0),.8)
  return (I,a) if all3 else (y,a)
def lay(base,rgb,al,M,tone,sh,skin=None):
  h,w=base.shape[:2];z=np.sqrt(abs(np.linalg.det(M[:,:2])));p=np.dstack([rgb*al[...,None],al*255])
  if z<1:p=cv2.GaussianBlur(p,(0,0),.42/z)
  p=cv2.warpAffine(p,M,(w,h),flags=cv2.INTER_LINEAR);return put(base,p,tone,sh,skin)
def put(base,p,tone,sh,skin):
  a=np.clip(p[...,3]/255,0,1)
  if skin is not None:a=a*skin;p=p*skin[...,None]
  c=p[...,:3]/np.maximum(a,1e-3)[...,None]*(a>.004)[...,None];c=np.clip(c,0,255)/255
  hi=(np.clip((c.min(2)-.74)/.2,0,1)*.75)[...,None];c=np.clip(c,0,1)**tone[0]*np.float32(tone[1]);c=np.clip(c*(1-hi)+hi*np.float32([.96,.98,1]),0,1)*255
  dx,dy,bl,op=sh;S=cv2.GaussianBlur(cv2.warpAffine(a,np.float32([[1,0,dx],[0,1,dy]]),a.shape[::-1]),(0,0),bl)*op
  if skin is not None:S*=skin
  o=base*(1-S[...,None]);return o*(1-a[...,None])+c*a[...,None]
def M(s,deg,frm,to,flip=False):
  t=np.deg2rad(deg);A=np.float64([[np.cos(t),-np.sin(t)],[np.sin(t),np.cos(t)]])*s
  if flip:A=A@np.diag([-1.,1.])
  return np.hstack([A,(np.float64(to)-A@np.float64(frm))[:,None]])
def bez(P,n=900):
  t=np.linspace(0,1,n)[:,None];P=np.float64(P);return (1-t)**3*P[0]+3*(1-t)**2*t*P[1]+3*(1-t)*t*t*P[2]+t**3*P[3]
def chain(shape,rgb,al,A,B,path,s):   # a straight piece of the real chain (A to B in the photograph) laid along a curve
  h,w=shape[:2];C=bez(path);L=np.r_[0,np.cumsum(np.hypot(*np.diff(C,axis=0).T))];x0,y0=np.floor(C.min(0)-12).astype(int).clip(0);x1,y1=np.ceil(C.max(0)+12).astype(int)
  yy,xx=np.mgrid[y0:y1,x0:x1];P=np.stack([xx.ravel(),yy.ravel()],1).astype(np.float64);j=np.empty(len(P),int)
  for k in range(0,len(P),20000):j[k:k+20000]=((P[k:k+20000,None]-C[None])**2).sum(2).argmin(1)
  T=np.gradient(C,axis=0);T/=np.linalg.norm(T,axis=1)[:,None];d=P-C[j];u=L[j]+(d*T[j]).sum(1);v=d[:,0]*-T[j][:,1]+d[:,1]*T[j][:,0]
  A,B=np.float64(A),np.float64(B);ln=np.linalg.norm(B-A);t=(B-A)/ln;nr=np.array([-t[1],t[0]]);q=A+((u/s)%ln)[:,None]*t+(v/s)[:,None]*nr
  p=np.dstack([rgb*al[...,None],al*255]);p=cv2.GaussianBlur(p,(0,0),max(.42/s,.3));r=cv2.remap(p,q[:,0].astype(np.float32).reshape(yy.shape),q[:,1].astype(np.float32).reshape(yy.shape),cv2.INTER_LINEAR)
  r[(np.abs(v)>9).reshape(yy.shape)]=0;o=np.zeros((h,w,4),np.float32);o[y0:y1,x0:x1]=r;return o
def big(i,fix=None):
  g=cv2.imread(F+f'f{i}.jpg');g=fix(g) if fix else g;h,w=g.shape[:2];u=cv2.resize(g,(w*K,h*K),interpolation=cv2.INTER_LANCZOS4).astype(np.float32)
  u+=(u-cv2.GaussianBlur(u,(0,0),1.6))*.35;rn=cv2.GaussianBlur(np.random.default_rng(i).normal(0,1,u.shape[:2]).astype(np.float32),(0,0),.8);return u+rn[...,None]*5*(1-np.abs(u.mean(2,keepdims=True)/255-.5))
def skinm(b,th):
  c=cv2.GaussianBlur(b,(0,0),3);m=((c[...,2]-c[...,0]>th)&(c[...,2]>34)).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((41,41),np.uint8));m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((21,21),np.uint8));return cv2.GaussianBlur(m.astype(np.float32),(0,0),1.2)
def gems(g):   # the stones the generator glued on her face are not ours: skin again
  m=np.zeros(g.shape[:2],np.uint8);cv2.ellipse(m,(505,300),(34,66),-38,0,360,255,-1);cv2.circle(m,(533,263),24,255,-1);cv2.circle(m,(470,333),26,255,-1);cv2.ellipse(m,(494,273),(22,18),0,0,360,255,-1);cv2.ellipse(m,(505,345),(20,14),30,0,360,255,-1)
  m=cv2.dilate(m,np.ones((5,5),np.uint8));ys,xs=np.where(m);s=np.roll(g,(-112,52),(0,1));c=(int((xs.min()+xs.max())/2),int((ys.min()+ys.max())/2));return cv2.seamlessClone(s,g,m,c,cv2.NORMAL_CLONE)
def patch(g):   # the hard patch of light on her neck goes: her other side, turned round, lies over it
  t=np.zeros(g.shape[:2],np.uint8);cv2.fillConvexPoly(t,np.int32([(430,604),(452,585),(490,560),(490,640),(470,640)]),255);t=cv2.dilate(t,np.ones((5,5),np.uint8))
  a=cv2.inpaint(g,t,9,cv2.INPAINT_TELEA).astype(np.float32);n=cv2.GaussianBlur(np.random.default_rng(5).normal(0,1,g.shape[:2]).astype(np.float32),(0,0),.7)[...,None]*6;a+=n*(t[...,None]>0)
  s=np.roll(a[:,::-1],902-895,1)
  m=np.zeros(g.shape[:2],np.float32);cv2.fillConvexPoly(m,np.int32([(462,540),(516,500),(552,522),(566,560),(570,640),(560,706),(520,700),(462,650)]),1);m=cv2.GaussianBlur(m,(0,0),7)[...,None]
  return np.clip(a*(1-m)+s*m,0,255).astype(np.uint8)
U=1254/440.
def k2(p):return (p[0]*K,p[1]*K)
WARM=(1.28,(.80,.93,1.04));SUN=(1.12,(.90,.97,1.03));SOFT=(1.02,(.92,.96,1.0))
def run():
  y,a=src('tear','front');a[:,int(220*U):]=0;b=big(1);s=82*K/(245*U);b=lay(b,y,a,M(s,-1.5,(141*U,120*U),k2((621,398))),WARM,(6,5,6,.5));cv2.imwrite(F+'w1.png',b)
  y,a=src('soul','front');b=big(2,patch);sk=skinm(b,16);sk[:1306]=0;s=262*K/(390*U);b=lay(b,y,a,M(s,0,(219*U,357*U),k2((452,786))),WARM,(3,7,5,.5),sk);cv2.imwrite(F+'w2.png',b)
  y,a=src('aura','pair');a[:,int(219*U):]=0;b=big(3);s=50*K/(172*U);b=lay(b,y,a,M(s,3,(132*U,195*U),k2((372,401))),SUN,(-7,7,5,.45));cv2.imwrite(F+'w3.png',b)
  for i,n,w,pc,c0,L,R,pl,pr,TN,th,cl,cr in [
    (4,'dneck',50,(456,752),(222,267),(345,606),(573,600),(154,242),(290,242),SUN,34,((150,238),(48,48)),((292,238),(396,48))),
    (6,'eneck',40,(462,738),(222,260),(350,578),(576,580),(155,207),(287,207),SOFT,20,((152,196),(108,40)),((290,196),(338,40)))]:
    y,a=src(n,'front');b=big(i);sk=skinm(b,th);bw={'dneck':132,'eneck':146}[n];s=w*K/(bw*U);m=M(s,0,(c0[0]*U,c0[1]*U),k2(pc));pend=a.copy();top={'dneck':236,'eneck':190}[n];
    yy,xx=np.mgrid[0:1254,0:1254]/U;pend[(yy<top)|(xx<pl[0]-8)|(xx>pr[0]+8)]=0
    for e,(A,B),side in((pl,cl,L),(pr,cr,R)):
      E=(m[:,:2]@(np.float64(e)*U)+m[:,2]);S=np.float64(k2(side));path=[E,E+(S-E)*[.36,.28],E+(S-E)*[.78,.66],S]
      b=put(b,chain(b.shape,y,a,np.float64(A)*U,np.float64(B)*U,path,s),TN,(2,4,3,.42),sk)
    b=lay(b,y,pend,m,TN,(3,7,5,.5),sk);cv2.imwrite(F+f'w{i}.png',b)
  y,a=src('lear','front');a[:,:int(220*U)]=0;b=big(5,gems);s=56*K/(240*U);b=lay(b,y,a,M(s,-6,(296*U,170*U),k2((567,478))),SOFT,(-5,6,5,.5));cv2.imwrite(F+'w5.png',b)
def save():   # cut to the four by five of the page; the two open jackets end above the button
  O='/home/user/isracard/lumera/site/public/p74/f/';os.makedirs(O,exist_ok=True)
  for i,n,(x,y,w) in[(1,'tria',(80,0,800)),(2,'icon',(78,0,740)),(3,'aura',(96,0,800)),(4,'duet',(76,0,744)),(5,'sillage',(60,0,836)),(6,'eclipse',(0,0,896))]:
    g=cv2.imread(F+f'w{i}.png')[y*K:int(y+w*1.25)*K,x*K:(x+w)*K]
    for s in(480,800,1200):cv2.imwrite(f'{O}{n}-{s}.webp',cv2.resize(g,(s,int(s*1.25)),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,{480:82,800:80,1200:78}[s]])
if __name__=='__main__':run();save()
