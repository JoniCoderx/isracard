import cv2,numpy as np
K=3
src=open('comp.py').read();src=src.replace('return F\n','return F\n\n#CUT\n')
B=cv2.imread('w.jpg');B=cv2.fastNlMeansDenoisingColored(B,None,2,3,5,13);B=np.where(cv2.GaussianBlur(B.min(2),(0,0),2)[...,None]>247,255,B).astype(np.uint8)
H,W=B.shape[:2];B=cv2.resize(B,(W*K,H*K),interpolation=cv2.INTER_LANCZOS4);C=(B.astype(np.float32)/255)**2
a=src.index('def lay(');b=src.index('# chain\n');exec(src[a:b])
a=src.index('def chain(');b=src.index('#CUT');body=src[a:b]
def use(strip,L,half,wsrc,off=0):
    global st
    st=strip.astype(np.float32);t=body.replace('sc=48/(w*K)',f'sc={wsrc}/(w*K)').replace('24+n_*sc',f'{half}+n_*sc').replace('20+np.mod(s*sc,L)',f'{off}+np.mod(s*sc,{L})');exec(t,globals())
I=np.float32([[1,0,0],[0,1,0]])
base=C.copy()
WARM=(.93,.98,1.03)
# necklace DUET, the short one
s3=cv2.imread('strip3.png',-1);use(s3,261,60,96,20)
for P in([(476,535),(492,556),(511,570),(531,578)],[(648,452),(636,503),(613,552),(583,586)]):lay(chain(P,4.4),I,expo=.72,con=1.7,sh=(3,6),ss=3,sk=.55,warm=(1.,1.,1.))
d3=cv2.imread('d3.png',-1)[1350:2112,150:1720];lay(d3,mat(d3,556,593,66,0,1),expo=1.1,con=1.35,sh=(4,11),ss=7,sk=.55,warm=(1.02,1.,.99))
# necklace TRIA
s2=cv2.imread('strip2.png',-1);use(s2,158*5,78,120,30)
for P in([(469,590),(483,618),(500,644),(518,664)],[(672,474),(661,528),(638,586),(603,638)]):lay(chain(P,5.4),I,expo=1.05,con=1.8,sh=(3,7),ss=3.5,sk=.5,warm=WARM)
pd=cv2.imread('pend2.png',-1);h0,w0=pd.shape[:2];yy,xx=np.mgrid[0:h0,0:w0];pd[(xx<w0*.05)&(yy<h0*.60),3]=0
lay(pd,mat(pd,561,656,94,2,1),expo=1.05,con=1.35,sh=(4,11),ss=8,sk=.55,warm=WARM)
# earring TRIA
e=cv2.imread('ear2.png',-1);h0=e.shape[0];lay(e,mat(e,630,358,27,1,1),expo=1.05,con=1.45,sh=(-5,4),ss=5,sk=.42,warm=WARM)
# the wrist: a line of diamonds and the TRIA bangle; both go on behind the arm
T=cv2.imread('../dl/tennis-1200.jpg');px=np.interp(np.arange(480),[0,240,480],[470,700,950]);py=np.interp(np.arange(480),[0,240,480],[365,418,465]);v=np.arange(-128,118)
mx=(140+px/3)[None]-0*v[:,None];my=(760+(py[None]+v[:,None])/3);t=cv2.remap(T,mx.astype(np.float32),my.astype(np.float32),cv2.INTER_CUBIC);al=np.clip(np.minimum(v+128,117-v)/14,0,1)[:,None]*np.ones((1,480));lum=cv2.GaussianBlur(t.max(2).astype(np.float32),(0,0),9);al=al*np.clip((lum-14)/30,0,1)
ts=np.dstack([np.clip(t*1.25,0,255),al*255]).astype(np.uint8);ts=cv2.rotate(ts,cv2.ROTATE_90_CLOCKWISE)
def arm(cx,cy,hw,dep):return [(cx+hw*np.sin(q),cy+dep*(np.cos(q)-1)) for q in np.linspace(-1.3,1.3,9)]
use(ts,480,ts.shape[1]//2,ts.shape[1],0)
r=np.deg2rad(25.3)
def tilt(P,cx,cy):return [(cx+(x-cx)*np.cos(r)-(y-cy)*np.sin(r),cy+(x-cx)*np.sin(r)+(y-cy)*np.cos(r)) for x,y in P]
lay(chain(tilt(arm(110,473,49,11),110,473),8.8),I,expo=1.12,con=1.15,sh=(-1,7),ss=4,sk=.5,warm=(1.,1.,1.))
b=cv2.imread('ban2.png',-1);h0,w0=b.shape[:2];yy,xx=np.mgrid[0:h0,0:w0];b[...,3]=(b[...,3]*np.clip((yy-h0*.40)/(h0*.08),0,1)).astype(np.uint8)
lay(b,mat(b,97,499,103,25.3,1),expo=.98,con=1.5,sh=(-1,8),ss=5,sk=.5,warm=WARM)
# VOW
v=cv2.imread('vow2.png',-1);vw=v.shape[1];xx=np.arange(vw)[None];v[...,3]=(v[...,3]*np.clip(np.minimum(xx-vw*.055,vw*.945-xx)/(vw*.03),0,1)).astype(np.uint8);lay(v,mat(v,212,238,43,73,1),expo=1.05,con=1.35,sh=(2,6),ss=4,sk=.55,warm=WARM)
def star(cx,cy,z,p):
    global C
    r=int(z*K);X,Y=int(cx*K),int(cy*K);yy,xx=np.mgrid[-r:r+1,-r:r+1].astype(np.float32)/r;a=.26;dx,dy=xx*np.cos(a)-yy*np.sin(a),xx*np.sin(a)+yy*np.cos(a);r2=dx*dx+dy*dy
    C[Y-r:Y+r+1,X-r:X+r+1]+=((.0010/(np.abs(dx*dy)*40+r2*.9+.0010))*np.clip(1-np.sqrt(r2),0,1)**1.5+np.exp(-r2*500)*.7)[...,None]*p*np.array([.9,.96,1.])
rs=np.random.RandomState(3);out=np.sqrt(np.clip(C,0,1))+cv2.GaussianBlur(rs.randn(H*K,W*K).astype(np.float32),(0,0),.8)[...,None]*.008
O=cv2.resize(out,(W*2,H*2),interpolation=cv2.INTER_AREA);cv2.imwrite('o3.png',np.clip(O*255,0,255).astype(np.uint8))
