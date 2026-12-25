# four of the five screens: a real piece of the collection (our own product photograph, without its grey) in a world of its own colour
# usage: python worlds.py <duet|tria|sillage|eclipse> <folder> [frame number: one picture only]      150 pictures, 30 a second, they close on themselves
import cv2,numpy as np,sys,os
k,out=sys.argv[1:3];one=int(sys.argv[3]) if len(sys.argv)>3 else None;os.makedirs(out,exist_ok=True)
G='/home/user/isracard/lumera/site/public/p73/g/';W,H,N=1000,906,150;rng=np.random.default_rng(11);E=lambda n:cv2.getStructuringElement(2,(n,n))
def smooth(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def cut(n,v,g):   # what differs between the three golds is metal; what glitters between it is stone; the shadow is neither
  I={c:cv2.imread(f'{G}{n}-{c}-{v}-1254.webp').astype(np.float32) for c in 'ywr'};y=I['y'];m=(np.maximum(np.abs(I['w']-y).max(2),np.abs(I['r']-y).max(2))>11).astype(np.uint8)
  c,l,s,_=cv2.connectedComponentsWithStats(m)
  for i in range(1,c):
    if s[i,4]<50:m[l==i]=0
  q=cv2.cvtColor(y,6);sd=np.sqrt(np.maximum(cv2.blur(q*q,(5,5))-cv2.blur(q,(5,5))**2,0));bg=np.median(y[:30].reshape(-1,3),0);d=np.abs(y-bg).max(2)
  low=np.where(m.any(0),1253-np.argmax(cv2.erode(m,E(3))[::-1],0),0);up=np.arange(1254)[:,None]<=low[None]-2      # under the lowest metal there is only shadow
  tx=((sd>7)&(d>10)&(cv2.dilate(m,E(45))>0)&up).astype(np.uint8);a=cv2.morphologyEx(m|tx,cv2.MORPH_CLOSE,E(17 if k in('duet','tria') else 9))
  # the open places of the design stay open: only holes that metal surrounds, and large ones; what facets surround is a stone
  global HOLES;HOLES=[];c,l,s,_=cv2.connectedComponentsWithStats(1-a,connectivity=4)
  for i in range(1,c):
    q=(l==i).astype(np.uint8);x0,y0,w0,h0=s[i,:4]
    if x0==0 and y0==0 or s[i,4]>200000:continue
    ed=cv2.dilate(q,E(9))-q;opened=k in('sillage','eclipse') and s[i,4]>700 and (np.abs(cv2.blur(y,(3,3))-bg).max(2)[q>0]<9).mean()>.8
    if opened:HOLES.append((s[i,4],_[i]))
    else:a[q>0]=1
  a=cv2.morphologyEx(a,cv2.MORPH_OPEN,E(5));c,l,s,_=cv2.connectedComponentsWithStats(a)
  for i in range(1,c):
    if s[i,4]<400:a[l==i]=0
  if k=='sillage':   # read off an enlarged print: the marquise whole, and the shadow under the gold away
    f=lambda L:np.int32(np.float64(L)/3+[480,540]);cv2.fillPoly(a,[f([(505,480),(520,420),(590,350),(660,315),(790,312),(808,360),(790,430),(720,500),(630,530),(545,530),(500,500)])],1)
    cv2.fillPoly(a,[f([(130,592),(250,612),(340,630),(430,633),(520,622),(610,600),(640,690),(130,690)])],0)
  st=(a>0)&(cv2.erode(m,E(3))==0)&(cv2.dilate((sd>12).astype(np.uint8),E(9))>0)
  e_=cv2.GaussianBlur(a.astype(np.float32),(0,0),3.2);A=smooth(.50,.78,e_);i=I[g];C=np.clip((i-(1-A[...,None])*bg)/np.maximum(A[...,None],.08),0,255)/255
  yy,xx=np.where(A>.2);HOLES=[(n_,c_-[xx.min()-6,yy.min()-6]) for n_,c_ in HOLES];b=(slice(yy.min()-6,yy.max()+7),slice(xx.min()-6,xx.max()+7));return C[b],A[b],cv2.GaussianBlur(st.astype(np.float32),(0,0),1.5)[b]
X,Y=np.meshgrid(np.arange(W,dtype=np.float32)/W,np.arange(H,dtype=np.float32)/H);col=lambda h:np.float32([int(h[i:i+2],16) for i in(5,3,1)])/255
def mix(a,b,t):return a+(b-a)*np.clip(t,0,1)[...,None]
# piece, view, gold, its width in the picture, its middle, how it stands, colours: deep, ground, light, dust
P={'duet':('duet','34','w',.40,(.5,.385),'float','#020a1e','#0a3478','#3f8fe6','#cfe8ff'),'tria':('tear','front','r',.40,(.5,.40),'hang','#1a0206','#6e1020','#d8485a','#ffd9c4'),
'sillage':('lbangle','34','y',.60,(.5,.40),'float','#01140e','#075440','#26a87d','#ffeeb4'),'eclipse':('eclipse','34','r',.44,(.5,.395),'float','#05030f','#1d1144','#7a56c8','#ffe6cf')}[k]
C,A,S=cut(*P[:3]);z=P[3]*W/C.shape[1];ph,pw=C.shape[:2];deep,ground,light,dust=map(col,P[6:])
if ph*z>H*.56:z=H*.56/ph
FL=P[4][1]+ph*z/H/2+.035     # where the ground is
# dust of light: far and still, near and large, and a carpet of it on the ground
def cloud(n,y0,y1,p=1):return np.stack([rng.random(n)*1.04-.02,y0+(y1-y0)*rng.random(n)**p,rng.random(n)*2*np.pi,rng.integers(1,5,n),rng.random(n)**3],1)
far=cloud(420,-.02,FL);near=cloud(80,0,.95);floor=cloud(7600,FL-.03,1.02,1.15);floor[:,4]*=smooth(FL-.03,FL+.10,floor[:,1])
def dots(P_,t,dx=0,dy=0):
  o=np.zeros((H,W),np.float32);a=2*np.pi*t;tw=np.clip(np.sin(P_[:,2]+P_[:,3]*a),0,1)**6*(.25+P_[:,4]*1.6);x=((P_[:,0]+dx)%1.04)*W;y=(P_[:,1]+dy*P_[:,3])
  if dy:y=(y%.97)
  y=y*H;i=(x>=0)&(x<W-1)&(y>=0)&(y<H-1);np.add.at(o,(y[i].astype(int),x[i].astype(int)),tw[i]);return o
def glow(o,s,g):return cv2.GaussianBlur(o,(0,0),s)*(2*np.pi*s*s)*g
if k=='duet':bub=np.stack([rng.random(26),rng.random(26),3+rng.random(26)**2*15,rng.random(26)*6.28,rng.integers(1,3,26)],1)
if k=='tria':pr=[(rng.random()*1.1-.05,rng.random()*.75,rng.uniform(-.5,.5),rng.uniform(.05,.12),rng.random()*6.28,rng.integers(1,3)) for _ in range(13)]
floorfade=smooth(FL-.03,FL+.10,Y)
def world(t):
  a=2*np.pi*t;r=np.hypot((X-.5)*1.05,(Y-P[4][1])*.95);f=mix(ground*1.0,deep,smooth(.06,.66,r));f=f+light*(np.exp(-(r/.25)**2)*.42)[...,None]
  if k=='duet':
    s=0
    for j,(c0,w,sp) in enumerate([(-.30,.05,1),(-.12,.09,2),(.07,.045,1),(.2,.08,1),(.42,.05,2)]):
      u=(X-.5-c0*.6)-(Y+.25)*(c0*.9)+.018*np.sin(a*sp+j*1.7);s=s+np.exp(-(u/(w*(.35+Y)))**2)*(.75+.25*np.sin(a*sp+j*2.1))
    f=f+light*(s*np.clip(1.05-Y*1.05,0,1)*.30)[...,None]
    c=sum(np.abs(np.sin((X*q+Y*p)*9+np.sin((X*p-Y*q)*7+a)*1.3+a*v)) for q,p,v in((1.1,2.3,1),(-1.5,2.1,-1),(.4,3.1,1)))/3;f=f+light*((1-c)**5*smooth(FL-.03,1,Y)*1.5)[...,None]
  if k=='tria':
    for x,y,an,le,p0,sp in pr:
      b=max(0,np.sin(p0+sp*a))**2
      if b<.02:continue
      an+=1.2;u=(X-x)*np.cos(an)+(Y-y)*np.sin(an);v=-(X-x)*np.sin(an)+(Y-y)*np.cos(an);e=np.exp(-(u/le)**2)
      f=f+np.dstack([np.exp(-((v-d)/.0035)**2)*e*b*g for d,g in((-.0045,.55),(0,.42),(.0045,.62))])
    f=f*(1+.35*np.exp(-((X-.5-.4*np.sin(a))/.18)**2))[...,None]
  if k=='sillage':   # silk that flows
    h=0
    for q,am,sp,p0 in((5.2,.055,1,0),(8.7,.030,-1,1.3),(3.1,.075,1,2.2)):h=h+am*np.sin(X*q+Y*3.2+a*sp+p0)
    v=(Y+h)*21;w=np.cos(v+1.3*np.sin(X*4+a));sh=(w*.5+.5)**2.2;f=f*(.34+.95*sh)[...,None]+light*(np.clip(w,0,1)**16*.22*(.35+.65*np.exp(-(r/.5)**2)))[...,None]
    f=f+dust*(np.clip(w,0,1)**60*.10*np.exp(-(r/.45)**2))[...,None]
  if k=='eclipse':
    cx,cy=RC;an=np.arctan2(Y-cy,(X-cx)*W/H);rr=np.hypot((X-cx)*W/H,Y-cy);q=RR
    ray=sum(np.clip(np.sin(an*m+p0+sp*a),0,1)**8*g for m,p0,sp,g in((5,.4,1,.6),(9,2,-1,.5),(14,1,1,.35)));cor=np.exp(-np.clip(rr-q,0,9)/.16)*smooth(q*.86,q*1.02,rr)
    f=f+(light*1.1+dust*.35)*((cor*(.55+.9*ray)))[...,None]*.85;f=f*(1-.72*(1-smooth(q*.80,q*1.0,rr)))[...,None]
  return f*(1-.35*smooth(.45,.8,np.hypot(X-.5,Y-.5)))[...,None]
def place(t):
  a=2*np.pi*t
  if P[5]=='hang':g=2.2*np.sin(a);c0=(pw/2,-ph*.35);an=np.deg2rad(g);to=(P[4][0]*W,P[4][1]*H-ph*z/2-ph*.35*z)
  else:an=np.deg2rad(1.5*np.sin(a));c0=(pw/2,ph/2);to=(P[4][0]*W,P[4][1]*H+5*np.sin(a+.9))
  R=np.float64([[np.cos(an),-np.sin(an)],[np.sin(an),np.cos(an)]])*z;return np.hstack([R,(np.float64(to)-R@np.float64(c0))[:,None]])
pre=np.dstack([C*A[...,None],A,S]).astype(np.float32)
if z<1:pre=cv2.GaussianBlur(pre,(0,0),.34/z)
# the points that may flash
q=(C.min(2)*S)[::1].copy();spots=[]
for _ in range(9):
  y,x=np.unravel_index(q.argmax(),q.shape)
  if q[y,x]<.4:break
  spots.append((x,y,rng.random(),.10+rng.random()*.08,.6+rng.random()*.7));cv2.circle(q,(int(x),int(y)),int(pw*.05),0,-1)
if k=='eclipse':   # the circle of the ring is the sun: found from its own windows (read off the photograph)
  M0=place(0);u=sorted(HOLES,key=lambda h:h[1][0]+h[1][1])[0];c=M0@np.float64([*u[1],1]);RC=(c[0]/W,c[1]/H);RR=np.sqrt(u[0]/np.pi)*z/H*1.12;print(HOLES,RC,RR)
def star(f,x,y,g,L=46):
  x0,x1,y0,y1=int(max(0,x-L)),int(min(W,x+L+1)),int(max(0,y-L)),int(min(H,y+L+1));yy,xx=np.mgrid[y0:y1,x0:x1].astype(np.float32);xx-=x;yy-=y;r=np.hypot(xx,yy)
  s=np.exp(-np.abs(yy)/.8)*np.exp(-np.abs(xx)/(L*.22))+np.exp(-np.abs(xx)/.8)*np.exp(-np.abs(yy)/(L*.28))+np.exp(-(r/3)**2)+.2*np.exp(-r/(L*.16));p=f[y0:y1,x0:x1];p+=(1-np.clip(p,0,1))*np.clip(s*np.clip(1-r/L,0,1)*g,0,1)[...,None]
def frame(n):
  t=n/N;a=2*np.pi*t;f=world(t);gl=smooth(FL-.02,FL+.05,Y)
  # the ground: it takes the light, and glitters
  o=dots(floor,t);f=f*(1-.30*gl)[...,None];pool=np.exp(-(((X-.5)/.42)**2+((Y-FL-.06)/.12)**2));f=f+light*(pool*gl*.30)[...,None]
  M_=place(t);p=cv2.warpAffine(pre,M_,(W,H),flags=cv2.INTER_AREA if z<1 else cv2.INTER_CUBIC);pa=np.clip(p[...,3],0,1);fl=int(FL*H)
  if P[5]=='float' or 1:   # what stands above it is seen in it
    m=np.zeros_like(p);h=min(fl,H-fl);m[fl:fl+h]=p[fl-h:fl][::-1];m=cv2.GaussianBlur(m,(0,0),2.2);fade=(np.clip(1-(Y-FL)/.24,0,1)**1.6*.34*gl)[...,None];f=f*(1-m[...,3:4]*fade)+m[...,:3]*fade*(.35+.65*light)
  f=f+dust*(glow(o*floorfade,.75,.62)+glow(o*floorfade,2.6,.10))[...,None]*(.45+1.1*pool)[...,None]
  o=dots(far,t);f=f+dust*(glow(o,.8,.34)+glow(o,3,.05))[...,None]
  sh=cv2.GaussianBlur(np.roll(pa,16,0),(0,0),20);f=f*(1-.42*sh)[...,None]
  # the piece: the white room it was photographed in goes, this one comes; a light passes over it
  c=np.clip(p[...,:3]/np.maximum(pa,1e-3)[...,None],0,1);st=np.clip(p[...,4],0,1)[...,None];lu=c.mean(2,keepdims=True);c=np.clip((c-.10)/.90,0,1)**1.42;env=mix(light*.42+.34,np.float32([1,1,1]),lu[...,0]**.9);c=c*env*1.16
  sw=np.exp(-(((X-.5)+(Y-.4)*.45-.75*np.sin(a))/.085)**2)[...,None];c=c*(1.02+.42*sw)+st*.10*(1+sw);f=f*(1-pa[...,None])+c*pa[...,None]
  for x,y,t0,du,g in spots:
    u=((t-t0)%1)/du
    if u<1:x,y=M_@np.float64([x,y,1]);star(f,x,y,np.sin(np.pi*u)**2*g)
  # nearer than the piece
  o=dots(near,t);f=f+dust*(glow(o,1.6,.20)+glow(o,6,.030))[...,None]
  if k=='duet':
    for x,y,r,p0,sp in bub:
      yb=((y-t*sp)%1*1.15-.08)*H;xb=(x+.012*np.sin(p0+a*2))*W;L=int(r+3);x0,x1,y0,y1=int(max(0,xb-L)),int(min(W,xb+L+1)),int(max(0,yb-L)),int(min(H,yb+L+1))
      if x1<=x0 or y1<=y0:continue
      yy,xx=np.mgrid[y0:y1,x0:x1].astype(np.float32);rr=np.hypot(xx-xb,yy-yb)/r;b=np.clip(1-(rr-.9)*r*.6,0,1)*(np.clip(rr,0,1)**5*.62+.05)+np.exp(-(((xx-xb)/r+.36)**2+((yy-yb)/r+.4)**2)/.025)*.9;f[y0:y1,x0:x1]+=(dust*.8)*b[...,None]*.75
  f=1-np.exp(-f*1.32);f=np.clip(f*1.13,0,1);return (f*255+rng.random((H,W,1))*1.4-.2).clip(0,255).astype(np.uint8)
S_,T_=int(os.environ.get('STEP',1)),int(os.environ.get('AT',0))
for n in([one] if one is not None else range(T_,N,S_)):cv2.imwrite(f'{out}/{n:04d}.jpg',frame(n),[cv2.IMWRITE_JPEG_QUALITY,97])
