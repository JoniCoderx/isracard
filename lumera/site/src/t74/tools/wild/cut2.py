import cv2,numpy as np
D='/home/user/isracard/lumera/site/public/p73/g/';E=lambda n:cv2.getStructuringElement(2,(n,n));G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
J={'sring':('sillage','34','y'),'epend':('eneck','front','r')}
KEEP={'icon':[(190,145),(150,355),(60,245),(285,265),(165,250),(265,430),(300,150)],'duet':[(300,300)],'duet2':[(300,90)],'tria':[],'sillage':[(158,176),(98,372),(438,172),(500,372)],'eclipse':[(150,115),(300,330)]}
HULL={'duet':[(176,0,297,90),(302,0,422,90)]}
out=[]
for k,(p,v,g) in J.items():
  I={c:cv2.imread(f'{D}{p}-{c}-{v}-1254.webp').astype(np.float32) for c in 'wyr'};w=I['w'];L=w.mean(2)
  d=G(np.maximum(np.abs(w-I['y']).max(2),np.abs(w-I['r']).max(2)),.6);s=np.clip((d-9)/20,0,1)
  core=(s>.5).astype(np.uint8);n,l,t,_=cv2.connectedComponentsWithStats(core)
  for i in range(1,n):
    if t[i,4]<60:core[l==i]=0
  near=cv2.dilate(core,E(7));dark=np.clip((150-L)/50,0,1)*near;s=np.maximum(s*cv2.dilate(core,E(5)),dark)
  sd=np.sqrt(np.maximum(cv2.blur(L*L,(9,9))-cv2.blur(L,(9,9))**2,0))
  big=cv2.morphologyEx(core,cv2.MORPH_CLOSE,E(75 if p in('dbangle',) else 21));tx=((sd>5)&(big>0)).astype(np.uint8);tx=cv2.morphologyEx(cv2.morphologyEx(tx,cv2.MORPH_CLOSE,E(9)),cv2.MORPH_OPEN,E(5))
  if p=='dbangle':
    n,l,t,_=cv2.connectedComponentsWithStats(tx);z=tx*0
    for i in range(1,n):
      if t[i,4]>900 and min(t[i,2:4])>24:z|=(l==i).astype(np.uint8)
    tx=z
  b=((s>.45)|(tx>0)).astype(np.uint8);b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,E(3))
  n,l,t,_=cv2.connectedComponentsWithStats(1-b,connectivity=4)
  for i in range(1,n):
    q=l==i
    if t[i,4]<2600 and (L[q].std()>5 or t[i,4]<30 or L[q].mean()<226):b[q]=1
  # the openings that are really open are named; every other gap belongs to the piece
  if k in KEEP:
    ys,xs=np.where(b&(cv2.erode(cv2.dilate(b,E(9)),E(9))));nn,ll,tt,_=cv2.connectedComponentsWithStats(b);bg=np.isin(ll,[i for i in range(1,nn) if tt[i,4]>220]);ys,xs=np.where(bg);X0,Y0=xs.min()-4,ys.min()-4;f=max(xs.max()+5-X0,ys.max()+5-Y0)/600
    P=lambda x,y:(int(X0+x*f),int(Y0+y*f))
    for box in HULL.get(k,[]):
      (xa,ya),(xb,yb)=P(*box[:2]),P(*box[2:]);z=b*0;z[max(ya,0):yb,xa:xb]=bg[max(ya,0):yb,xa:xb];cv2.fillConvexPoly(z,cv2.convexHull(cv2.findNonZero(z)),1);u=b*0;k=='duet' and u.__setitem__((slice(0,0),slice(0,0)),0);u[max(ya-34,0):yb-30,xa:xb]=((sd>4)&(k=='duet'))[max(ya-34,0):yb-30,xa:xb];u=cv2.erode(cv2.morphologyEx(u,cv2.MORPH_CLOSE,E(15)),E(7));z|=u;z=cv2.morphologyEx(z,cv2.MORPH_OPEN,E(5));cv2.fillConvexPoly(z,cv2.convexHull(cv2.findNonZero(z)),1);b|=z
    if k=='duet2':
      for pg in([(176,134),(195,128),(232,138),(272,153),(302,174),(298,183),(262,205),(225,218),(180,222),(165,206),(158,175),(165,150)],[(290,209),(300,198),(340,172),(385,155),(415,152),(432,165),(435,200),(428,240),(400,247),(360,241),(312,224)]):cv2.fillPoly(b,[np.int32([P(*q) for q in pg])],1)
    n,l,t,_=cv2.connectedComponentsWithStats(1-b,connectivity=4);op={l[5,5]}|{l[P(*q)[1],P(*q)[0]] for q in KEEP[k]}
    if k=='sillage':
      for q in KEEP[k]:
        c=l==l[P(*q)[1],P(*q)[0]];st=((sd>4.5)&(cv2.erode(c.astype(np.uint8),E(3))>0)).astype(np.uint8);st=cv2.morphologyEx(cv2.morphologyEx(st,cv2.MORPH_CLOSE,E(17)),cv2.MORPH_OPEN,E(21));b|=st
      n,l,t,_=cv2.connectedComponentsWithStats(1-b,connectivity=4);op={l[5,5]}|{l[P(*q)[1],P(*q)[0]] for q in KEEP[k]}
      ya_=P(0,556)[1];h_=26*f
      nn,ll,tt,_=cv2.connectedComponentsWithStats(b[ya_:ya_+1])
      for j in range(1,nn):
        if tt[j,2]<8:continue
        xc=tt[j,0]+tt[j,2]/2;wd=tt[j,2]/2+1
        for y in range(ya_,b.shape[0]):
          q=(y-ya_)/h_;hw=wd*np.sqrt(max(0,1-q**2.6));xs_=np.arange(b.shape[1]);b[y,(np.abs(xs_-xc)>hw)&(np.abs(xs_-xc)<130)]=0
      b[int(ya_+h_)+1:]=0
    for i in range(1,n):
      if i not in op:b[l==i]=1
  n,l,t,_=cv2.connectedComponentsWithStats(b)
  for i in range(1,n):
    if t[i,4]<220:b[l==i]=0
  ys,xs=np.where(b);X0,Y0=max(xs.min()-4,0),max(ys.min()-4,0);f=max(xs.max()+5-X0,ys.max()+5-Y0)/600
  P=lambda x,y:(int(X0+x*f),int(Y0+y*f))
  if k=='sring':
    cv2.fillPoly(b,[np.int32([P(*q) for q in [(256,86),(270,108),(270,140),(252,172),(226,192),(210,188),(217,155),(236,112)]])],1);cv2.circle(b,P(196,236),int(19*f),1,-1)
    (xa,ya),(xb,yb)=P(165,255),P(410,535);z=b*0;z[ya:yb,xa:xb]=b[ya:yb,xa:xb];z=cv2.morphologyEx(z,cv2.MORPH_CLOSE,E(95));z[:ya]=0;b|=z;b[P(0,580)[1]:]=0
  else:
    cv2.circle(b,P(287,522),int(34*f),1,-1);cv2.circle(b,P(181,342),int(13*f),1,-1);b[P(0,589)[1]:]=0
  s=s*cv2.dilate(b,E(3))
  a=np.maximum(G(cv2.erode(b,E(3)),.8),s*cv2.dilate(b,E(3)));a=np.clip(a*1.15-.08,0,1)
  ys,xs=np.where(a>.4);x0,x1,y0,y1=max(xs.min()-4,0),xs.max()+5,max(ys.min()-4,0),ys.max()+5
  im=I[g]
  # edge colour from inside
  from scipy.ndimage import distance_transform_edt as DT
  ix=DT(a<.96,return_indices=True)[1];c=im[ix[0],ix[1]];im=np.where(a[...,None]>.96,im,c)
  o=np.dstack([im,a*255]).clip(0,255).astype(np.uint8)[y0:y1,x0:x1];cv2.imwrite(f'wild/{k}.png',o);print(k,o.shape)
  A=o[...,3:]/255.;pv=(o[...,:3]*A+np.float32([60,30,20])*(1-A)).astype(np.uint8);f=600/max(pv.shape[:2]);pv=cv2.resize(pv,None,fx=f,fy=f);z=np.zeros((620,620,3),np.uint8);z[:pv.shape[0],:pv.shape[1]]=pv;out.append(z)
cv2.imwrite('vt/v.jpg',np.hstack(out))
