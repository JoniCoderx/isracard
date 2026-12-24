# the woman of the opening, alive: the photograph stands before a white plaster wall, the sun moves, she breathes, turns a little and blinks
# usage: FACES=<folder with w4.png, m4.png, wide.png of wear.py, night.py and wall.py> python live.py d|m out.mkv [second -> picture] (out.webp: the bare wall). symb.png beside it: the house's knot, white on black
import cv2,numpy as np,sys,os,subprocess
from multiprocessing import Pool
from blink import blink
cv2.setNumThreads(1)
kind,out=sys.argv[1:3];one=float(sys.argv[3]) if len(sys.argv)>3 else None;F=os.environ.get('FACES','.')+'/'
FPS,T=30,10.;W,H,s,X0,Y0={'d':(2560,1440,.79,1160,76),'m':(1080,2160,.80,-158,372)}[kind]
PAD=200;rng=np.random.default_rng(5);B=lambda a,q:cv2.GaussianBlur(a,(0,0),q);S=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
# ---- her photograph, with the sleeve that goes on past its edge
g=cv2.imread(F+'w4.png').astype(np.float32);h,w=g.shape[:2];wide=cv2.imread(F+'wide.png').astype(np.float32)
p=np.zeros((h,w+PAD,3),np.float32);p[:,PAD:]=g;p[:1744,:PAD]=wide[:1744,1920-PAD:1920];p[1744:,:PAD]=p[1743:1744,:PAD]
a=np.zeros((h,w+PAD),np.float32);a[:,PAD:]=cv2.resize((cv2.imread(F+'m4.png',0)>127).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC)
q=np.zeros_like(a);cv2.fillPoly(q,[np.int32([(PAD+x*2,y*2) for x,y in[(8,730),(0,748),(-10,780),(-19,816),(-30,872),(-60,1120),(8,1120)]])],1);a=np.maximum(a,q)
q=np.zeros_like(a);cv2.fillPoly(q,[np.int32([(PAD+x*2,y*2) for x,y in[(780,640),(842,621),(858,625),(870,640),(880,662),(888,690),(897,728),(897,900),(780,900)]])],1);a=np.maximum(a,q)
# a quiet outline first, then the edge is looked for in the photograph itself
a=B(a,6.5);a=np.clip((a-.5)/.16+.5,0,1);I=B(p,.8).mean(2)/255;r=9;bx=lambda v:cv2.blur(v,(2*r+1,2*r+1));mi,ma=bx(I),bx(a);va=bx(I*I)-mi*mi;co=bx(I*a)-mi*ma;k1=co/(va+4e-4);k0=ma-k1*mi;gf=np.clip(bx(k1)*I+bx(k0),0,1)
hy,hx=np.mgrid[0:h,0:w+PAD];top=((hy<1120)&~((hx<PAD+560)&(hy>300)))|((hx<PAD+560)&(hy<300));top=B(top.astype(np.float32),8);a=a*(1-top)+np.clip((gf-.18)/.7,0,1)*top;a=np.clip((B(a,1.)-.3)/.6,0,1)
# whiter cloth, her skin stays warm
mx,mn=p.max(2),p.min(2);sat=(mx-mn)/(mx+1);lim=np.where(np.arange(h)[:,None]>1150,.44,.24).astype(np.float32);cl=S((lim-sat)/.12)*S((mx-np.where(np.arange(h)[:,None]>1150,20,70))/90);cl=B(cl,1.5)[...,None]
lum=p.mean(2,keepdims=True);cloth=(lum+(p-lum)*.35)*np.float32([1.0,1.0,1.0]);cloth=255*(cloth/255)**.80*1.0;p=p*(1-cl)+cloth*cl;skin=255*(np.clip(p,0,255)/255)**.93;p=skin*(1-cl)+p*cl
# ---- the wall: plaster, seen in a low sun
def noise(sig,seed):
  n=np.random.default_rng(seed).normal(0,1,(H//2+8,W//2+8)).astype(np.float32);n=B(n,sig/2);n/=n.std();return cv2.resize(n,(W+16,H+16),interpolation=cv2.INTER_CUBIC)[:H,:W]
hm=noise(3,1)*.35+noise(9,2)*.9+noise(34,3)*2.1+noise(90,4)*3.5
li=cv2.Sobel(B(hm,1.2),cv2.CV_32F,1,0,ksize=3)*-.8+cv2.Sobel(B(hm,1.2),cv2.CV_32F,0,1,ksize=3)*.6;li=np.clip(li/li.std(),-3,3)*.0055+noise(1.6,6)*.0035+noise(160,7)*.006
yy,xx=np.mgrid[0:H,0:W].astype(np.float32);fall=1-.10*S(1-xx/W*1.25)-.05*S(yy/H-.35)
wall=np.float32([232,236,239])*(fall*(1+li))[...,None]
amb=np.float32([.555,.54,.53])   # what is left of the light where the sun does not come (blue sky light)
sym=cv2.imread('symb.png',0).astype(np.float32)/255 if os.path.exists('symb.png') else None
def knot(t):
  if sym is None:return None
  hh={'d':1080,'m':1180}[kind];cx,cy={'d':(560,720),'m':(556,760)}[kind];k=hh/sym.shape[0];u=np.sin(2*np.pi*t/T)
  M=np.float32([[k,0,cx-sym.shape[1]*k/2+u*16],[0,k,cy-hh/2-np.cos(2*np.pi*t/T)*8]]);v=cv2.warpAffine(sym,M,(W,H),flags=cv2.INTER_AREA);return B(v,5)*.55+B(v,16)*.45
Y,X=np.mgrid[0:H,0:W].astype(np.float32);sx=(X-X0)/s;sy=(Y-Y0)/s      # where each point of the frame is in the photograph
wh=1-S((sy-1000)/380);z=np.sqrt(np.clip(1-((sx-895)/400)**2-((sy-600)/620)**2,0,1))+.22*np.exp(-((sx-893)/60)**2-((sy-690)/100)**2)
bd=S((sy-900)/420)
st=((np.arange(h*1)[:,None]>1482)&(np.arange(h)[:,None]<1530)&(np.arange(w+PAD)[None]>PAD+858)&(np.arange(w+PAD)[None]<PAD+966)).astype(np.float32)
fac=[B(rng.normal(0,1,(48,108)).astype(np.float32),2.4) for _ in range(3)];fac=[f/f.std() for f in fac]
def bl(t):
  v=0
  for c in(2.9,7.6):
    d=t-c;v=max(v,S(d/.10+1) if -.10<=d<0 else 1. if 0<=d<.034 else S(1-(d-.034)/.17) if 0<=d<.21 else 0)
  return float(v)
def frame(t):
  o=2*np.pi*t/T;yaw=18*np.sin(o)+3*np.sin(2*o+.8);pit=4*np.sin(o+1.2);roll=.0068*np.sin(o+.5);br=np.sin(2*o)
  dx=wh*(yaw*z-roll*(sy-1300))+2.0*br*(sx-895)/900*bd;dy=wh*(pit*z+roll*(sx-895))-3.4*br*bd*(1-.4*S((sy-1500)/700))
  mx,my=np.float32(sx-dx+PAD),np.float32(sy-dy)
  src=p
  b=bl(t)
  if b>0:src=p.copy();src[:,PAD:]=blink(p[:,PAD:],b)
  src=src.copy();r=src[1482:1530,PAD+858:PAD+966];f=fac[0]*np.cos(3*o)+fac[1]*np.sin(4*o)+fac[2]*np.cos(5*o+1);wt=(S((r.min(2)-110)/70))[...,None];r[:]=np.clip(r*(1+wt*np.clip(f,-1.2,2.4)[...,None]*.20),0,255)
  hr=cv2.remap(src,mx,my,cv2.INTER_AREA if 0 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);al=cv2.remap(a,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT);al[(sx>w-3)]=al[(sx>w-3)]
  # her shadow follows her, and the sun goes a little higher and lower
  ox,oy=-272-48*np.sin(o+.3),300+26*np.cos(o+.3);sh=cv2.remap(a,np.float32(mx-ox),np.float32(my-oy),cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT);sh=B(sh,3.2)*.62+B(sh,13)*.38
  dark=sh
  k=knot(t);lt=1+0*sh
  if k is not None:dark=1-(1-sh)*(1-k*.24)
  c=wall*(1-dark[...,None]*(1-amb*np.float32([1,1,1])*.86))
  # where she touches the wall's light: a soft closeness
  c=c*(1-al[...,None])+hr*al[...,None]
  return np.clip(c,0,255).astype(np.uint8)
def job(i):return frame(i/FPS).tobytes()
if out.endswith('.webp'):
  from PIL import Image;Image.fromarray(np.clip(wall,0,255).astype(np.uint8)[...,::-1]).save(out,quality=80,method=6)
elif one is not None:cv2.imwrite(out,frame(one))
else:
  n=int(FPS*T);f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-qp','0','-preset','ultrafast','-pix_fmt','yuv444p',out],stdin=subprocess.PIPE)
  with Pool(4) as P:
    for r in P.imap(job,range(n),chunksize=2):f.stdin.write(r)
  f.stdin.close();f.wait()
