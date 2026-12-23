import cv2,numpy as np,sys,json
sys.path.insert(0,'vt');N=1254
JOB={ # photo, crop (x,y,size), mirrored, spots off
 'dneck-worn':('neck',(0,0,1024),0),'dneck-close':('neck',(262,300,570),0),'dear':('ear',(270,0,600),0),'eear':('ear',(105,15,765),1),
 'tbangle':('tbangle',(0,0,1024),0),'tria':('tria',(0,0,1024),0),'tear':('tear',(0,0,1024),0),'lear':('lear',(0,0,1024),0),'lbangle':('lbangle',(0,0,1024),0),
 'eneck':('eneck',(0,0,1024),0),'lneck':('lneck',(0,0,1024),0),'ebrac':('ebrac',(0,0,1024),0),'dbangle':('dbangle',(0,0,1024),0),'eclipse':('eclipse',(150,30,780),0)}
def clean(g,k):   # moles and red dots go, pores and small hairs stay
  L=cv2.cvtColor(g,cv2.COLOR_BGR2LAB);l=L[...,0].astype(np.float32);f=g.astype(np.float32)
  skin=((f[...,2]-f[...,0]>24)&(f[...,2]>95)).astype(np.uint8);skin=cv2.morphologyEx(skin,cv2.MORPH_CLOSE,np.ones((25,25) if k!='neck' else (7,7),np.uint8));skin=cv2.erode(skin,np.ones((9,9) if k!='neck' else (15,15),np.uint8))
  s=cv2.GaussianBlur(l,(0,0),1.3);bh=cv2.morphologyEx(s,cv2.MORPH_BLACKHAT,cv2.getStructuringElement(2,(21,21)))
  a=cv2.GaussianBlur(L[...,1].astype(np.float32),(0,0),1.3);th=cv2.morphologyEx(a,cv2.MORPH_TOPHAT,cv2.getStructuringElement(2,(21,21)))
  m=((bh+1.2*th>(10 if k=='neck' else 17))&(skin>0)).astype(np.uint8);n,lb,st,ce=cv2.connectedComponentsWithStats(m);q=np.zeros_like(m)
  for i in range(1,n):
    x,y,w,h,A=st[i]
    if A<6 or A>330 or max(w,h)>2.3*min(w,h) or A<.42*w*h:continue
    if any((ce[i][0]-u)**2+(ce[i][1]-v)**2<r*r for u,v,r in KEEP.get(k,[])):continue
    cv2.circle(q,(int(ce[i][0]),int(ce[i][1])),int(max(w,h)/2+4),1,-1)
  if k=='neck':
    t=cv2.morphologyEx(s,cv2.MORPH_TOPHAT,cv2.getStructuringElement(2,(9,9)));t=((t>7)&(cv2.erode(skin,np.ones((9,9),np.uint8))>0)).astype(np.uint8);t[:460]=0;n,lb,st,ce=cv2.connectedComponentsWithStats(t)
    for i in range(1,n):
      if max(st[i][2:4])>8:q|=cv2.dilate((lb==i).astype(np.uint8),np.ones((5,5),np.uint8))
  for u,v,r in SPOT.get(k,[]):cv2.circle(q,(u,v),r,1,-1)
  o=cv2.inpaint(g,q,4,cv2.INPAINT_TELEA).astype(np.float32);hf=f-cv2.GaussianBlur(f,(0,0),1.6);hf=np.roll(hf,(26,17),(0,1))
  w=cv2.GaussianBlur(q.astype(np.float32),(0,0),1)[...,None];return np.clip(f*(1-w)+(o+np.clip(hf,-7,7)*.9)*w,0,255).astype(np.uint8),int(q.sum())
KEEP={'neck':[(520,100,75)],'ear':[(1000,110,70),(548,190,95),(1000,395,45)],'lear':[(990,230,110),(330,300,150),(1000,545,60),(422,490,70)],'tear':[(960,210,60),(320,20,80),(348,230,130)],'tria':[(560,620,70),(740,300,330)],'tbangle':[(480,715,120),(775,50,90),(430,215,80)],'lbangle':[(415,625,130),(880,230,170)],'eneck':[(495,850,70)],'lneck':[(530,665,100),(690,90,100),(300,40,60)],'ebrac':[(500,520,150),(1010,120,50)],'eclipse':[(521,490,60),(410,100,60),(700,560,220)],'dbangle':[(900,700,260)]}
SPOT={'ear':[(585,270,8),(611,288,9),(598,284,8),(815,372,26),(775,376,14)],'eclipse':[(791,20+i,10) for i in range(0,165,5)],'tbangle':[(553,914,11)],'ebrac':[(718,167,10)],'lear':[(828,108,10)],'tear':[(662,102,13),(770,157,14)]}
# colour and larger shapes of the calmer twin of the same frame, texture of this one
TWIN={'eneck':('eneck',.85),'dbangle':('dbangle',.8)}
def neutral(g):   # blacks without a green cast; warm browns stay
  L=cv2.cvtColor(g,cv2.COLOR_BGR2LAB).astype(np.float32);w=np.clip((110-L[...,0])/50,0,1)*.8;a=L[...,1];b=L[...,2]
  L[...,1]=np.where(a<128,a*(1-w)+128.5*w,a);L[...,2]=np.where(b<128,b*(1-w)+128*w,b);return cv2.cvtColor(np.clip(L,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
def pic(k):
  n,(x,y,s),fl=JOB[k];g=cv2.imread(f'vt/real/{n}.jpg');c=0
  if n in TWIN:
    t=cv2.imread(f'vt/out/{TWIN[n][0]}.jpg').astype(np.float32);f=g.astype(np.float32);b=lambda i,r:cv2.GaussianBlur(i,(0,0),r)
    sk=lambda i:((i[...,2]-i[...,0]>26)&(i[...,2]>80)).astype(np.uint8)
    m=cv2.morphologyEx(sk(f)&sk(t),cv2.MORPH_OPEN,np.ones((9,9),np.uint8));m=cv2.GaussianBlur(cv2.erode(m,np.ones((7,7),np.uint8)).astype(np.float32),(0,0),5)[...,None]*TWIN[n][1]
    # tone of the twin brought to this picture's own
    M=m[...,0]>.4;tt=t-b(t,60)+b(f,60);g=np.clip(f*(1-m)+(b(tt,3)+(f-b(f,3)))*m,0,255).astype(np.uint8)
  g,c=clean(g,n);g=neutral(g)[y:y+s,x:x+s]
  if fl:g=g[:,::-1]
  g=cv2.resize(g,(N,N),interpolation=cv2.INTER_CUBIC).astype(np.float32);z=N/s
  g+=(g-cv2.GaussianBlur(g,(0,0),1.1*z))*(.25 if z>1.4 else .1)
  r=np.random.default_rng(3);n1=cv2.GaussianBlur(r.normal(0,1,(N,N,1)).astype(np.float32),(0,0),.75);g+=n1[...,None]*(7 if z>1.4 else 3.5)*(1-np.abs(g.mean(2,keepdims=True)/255-.5))
  return np.clip(g,0,255).astype(np.uint8),c
if __name__=='__main__':
  r=[]
  for k in JOB:
    g,c=pic(k);cv2.imwrite(f'vt/real/{k}@.png',g,[16,1]);print(k,c);r.append(cv2.resize(g,(620,620),interpolation=cv2.INTER_AREA))
  r+=[r[0]*0]*2;cv2.imwrite('vt/v.jpg',np.vstack([np.hstack(r[i:i+4]) for i in range(0,16,4)]))
