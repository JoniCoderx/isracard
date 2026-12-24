import cv2,numpy as np
K=3
src=open('comp.py').read();src=src.replace('return F\n','return F\n\n#CUT\n')
B=cv2.imread('c.jpg')
m=np.zeros(B.shape[:2],np.uint8);cv2.circle(m,(674,310),7,255,-1);B=cv2.inpaint(B,m,5,cv2.INPAINT_TELEA)
D=cv2.fastNlMeansDenoisingColored(B,None,7,8,5,17);
# the light areas keep their pores, the dark ones lose the noise
l=cv2.GaussianBlur(B.max(2).astype(np.float32),(0,0),5);w=np.clip((l-60)/90,0,1)[...,None]*.38;B=(D*(1-w)+B*w).astype(np.uint8)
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
for P in([(489,646),(503,674),(527,703)],[(677,573),(652,622),(615,674),(579,710)]):lay(chain(P,4.2),I,expo=.72,con=1.7,sh=(3,6),ss=3,sk=.55,warm=(1.,1.,1.))
d3=cv2.imread('d3.png',-1)[1350:2112,150:1720];lay(d3,mat(d3,552,717,64,0,1),expo=1.12,con=1.3,sh=(4,11),ss=7,sk=.62,warm=(1.02,1.,.99))
# necklace TRIA
s2=cv2.imread('strip2.png',-1);use(s2,158*5,78,120,30)
for P in([(496,694),(498,736),(501,780),(507,820)],[(695,605),(668,662),(633,728),(591,795)]):lay(chain(P,5.4),I,expo=1.25,con=1.7,sh=(3,7),ss=3.5,sk=.55,warm=WARM)
pd=cv2.imread('pend2.png',-1);h0,w0=pd.shape[:2];yy,xx=np.mgrid[0:h0,0:w0];pd[(xx<w0*.05)&(yy<h0*.60),3]=0
lay(pd,mat(pd,549,813,94,2,1),expo=1.05,con=1.3,sh=(4,13),ss=8,sk=.62,warm=WARM)
# earring TRIA
e=cv2.imread('ear2.png',-1);h0=e.shape[0];lay(e,mat(e,633,434,27,-2,1),expo=1.08,con=1.3,sh=(-7,5),ss=6,sk=.6,warm=(.95,.99,1.03))
# the wrist: a line of diamonds and the TRIA bangle; both go on behind the arm
T=cv2.imread('../dl/tennis-1200.jpg');px=np.interp(np.arange(480),[0,240,480],[470,700,950]);py=np.interp(np.arange(480),[0,240,480],[365,418,465]);v=np.arange(-128,118)
mx=(140+px/3)[None]-0*v[:,None];my=(760+(py[None]+v[:,None])/3);t=cv2.remap(T,mx.astype(np.float32),my.astype(np.float32),cv2.INTER_CUBIC);al=np.clip(np.minimum(v+128,117-v)/14,0,1)[:,None]*np.ones((1,480));lum=cv2.GaussianBlur(t.max(2).astype(np.float32),(0,0),9);al=al*np.clip((lum-14)/30,0,1)
ts=np.dstack([np.clip(t*1.25,0,255),al*255]).astype(np.uint8);ts=cv2.rotate(ts,cv2.ROTATE_90_CLOCKWISE)
def arm(cx,cy,hw,dep):return [(cx+hw*np.sin(q),cy+dep*(np.cos(q)-1)) for q in np.linspace(-1.3,1.3,9)]
use(ts,480,ts.shape[1]//2,ts.shape[1],0)
lay(chain(arm(287,679,46.5,13),8.6),I,expo=1.25,con=1.05,sh=(1,7),ss=4,sk=.6,warm=(1.,1.,1.))
b=cv2.imread('ban2.png',-1);h0,w0=b.shape[:2];yy,xx=np.mgrid[0:h0,0:w0];b[...,3]=(b[...,3]*np.clip((yy-h0*.40)/(h0*.08),0,1)).astype(np.uint8)
lay(b,mat(b,283,700,101,2,1),expo=1.0,con=1.35,sh=(1,8),ss=5,sk=.62,warm=(.95,.99,1.03))
def star(cx,cy,z,p):
    global C
    r=int(z*K);X,Y=int(cx*K),int(cy*K);yy,xx=np.mgrid[-r:r+1,-r:r+1].astype(np.float32)/r;a=.26;dx,dy=xx*np.cos(a)-yy*np.sin(a),xx*np.sin(a)+yy*np.cos(a);r2=dx*dx+dy*dy
    C[Y-r:Y+r+1,X-r:X+r+1]+=((.0010/(np.abs(dx*dy)*40+r2*.9+.0010))*np.clip(1-np.sqrt(r2),0,1)**1.5+np.exp(-r2*500)*.7)[...,None]*p*np.array([.9,.96,1.])
star(551,806,26,1.1);star(632,386,20,1.);star(636,438,16,.7);star(537,712,20,.9);star(572,722,14,.6);star(300,678,19,.9);star(262,676,13,.7);star(283,711,15,.7)
rs=np.random.RandomState(3);out=np.sqrt(np.clip(C,0,1))+cv2.GaussianBlur(rs.randn(H*K,W*K).astype(np.float32),(0,0),.8)[...,None]*.018
O=cv2.resize(out,(W*2,H*2),interpolation=cv2.INTER_AREA);cv2.imwrite('o2.png',np.clip(O*255,0,255).astype(np.uint8))
