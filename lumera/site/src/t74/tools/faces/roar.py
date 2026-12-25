# the opening's film: the two before the red wall (KNOT=1: with the house's knot raised out of it behind them). The end melts into the beginning
# usage: python roar.py <folder of frames 0000.png ..> <d|m> <symb.png> [frame number: one picture into preview.png]
import sys,subprocess,os,glob;from PIL import Image
from wallknot import *
d,kind,sy=sys.argv[1:4];P='/home/user/isracard/lumera/site/public/p74/';sym=cv2.imread(sy,0).astype(np.float32)/255
A,B,cx,cy,hh=(0,236,270,330,540) if kind=='d' else (0,208,352,292,560);Q=12;base=1280 if kind=='d' else 720
def one(g,i):
  if not os.environ.get('KNOT'):return g
  k=g.shape[1]/base;z=1+(.0002 if kind=='d' else .0007)*i;H,W=g.shape[:2];x=cx*k+(cx*k-W/2)*(z-1)*.25;y=cy*k-(H*.5-cy*k)*(z-1)*.5
  x,y=W/2+(x-W/2)/z,H/2+(y-H/2)/z;return knot(g,matte(g),sym,x,y,hh*k,z,'relief')
def big(g):                                # half as large again, and as crisp as it was
  if max(g.shape)>1900:return g            # already enlarged with care
  g=cv2.resize(g,None,fx=1.5,fy=1.5,interpolation=cv2.INTER_LANCZOS4).astype(np.float32);return np.clip(g+(g-cv2.GaussianBlur(g,(0,0),1.5))*.55,0,255).astype(np.uint8)
# the wall as it is when no patch of light jumps over it: such patches (they come with a film made by a machine) are painted out of the wall alone
MED=None
if kind=='d':
  F=[cv2.imread(glob.glob(f'{d}/{i:04d}.*')[0]) for i in range(A,B,8)];K=np.stack([cv2.erode(matte(f),np.ones((9,9)))>.95 for f in F]);V=np.stack(F).astype(np.float32);V[~K]=np.nan
  import warnings;warnings.simplefilter('ignore');MED=np.nan_to_num(np.nanmedian(V,0));OK=cv2.GaussianBlur((K.mean(0)>.6).astype(np.float32),(0,0),3)  # only where the wall is nearly always seen
def calm(g):
  if MED is None:return g
  f=g.astype(np.float32);m=matte(g);e=cv2.GaussianBlur(np.clip((np.abs(f-MED).max(2)-9)/12,0,1),(0,0),6);k=(np.clip(e*2,0,1)*m*np.clip(OK*2-1,0,1))[...,None];return (f*(1-k)+MED*k).clip(0,255).astype(np.uint8)
# BIG=<folder>: the same frames enlarged to 4K beforehand; what is calmed on the small one is carried over to the large one
# a flare of the lens (pictures 120 to 168 of the wide film) lays a pale patch over the wall and a brown veil over her sweater: the wall is taken from the clean pictures on both sides, the veil is only light, so only its softness is taken away
f0_,f1_=119,169;FR=None;WIDE=kind=='d'   # the upright film is cut out of the wide one, so it is cleaned as well
def flare(g,i):
  global FR
  if not WIDE or not f0_<i<f1_ or not os.path.exists(f'{d}/{f1_:04d}.png'):return g,None,None
  if FR is None:
    a,b=[cv2.imread(f'{d}/{j:04d}.png').astype(np.float32) for j in(f0_,f1_)];h,w=a.shape[:2];Y,X=np.mgrid[0:h,0:w].astype(np.float32);X/=w;Y/=h
    ramp=lambda x,u,v:np.clip((x-u)/(v-u),0,1);w_=(cv2.erode(np.minimum(matte(a.astype(np.uint8)),matte(b.astype(np.uint8))),np.ones((7,7)))>.93).astype(np.float32);W_=cv2.GaussianBlur(w_,(0,0),1.6)*ramp(X,.70,.76)
    V_=np.maximum(np.maximum(ramp(X,.595,.65)*ramp(Y,.50,.60),ramp(X,.565,.61)*ramp(Y,.66,.74)),ramp(X,.80,.86));FR=(a,b,W_,V_)
  a,b,W_,V_=FR;t=(i-f0_)/(f1_-f0_);q=a+(b-a)*t;f=g.astype(np.float32)
  e=cv2.GaussianBlur(f,(0,0),6)-cv2.GaussianBlur(q,(0,0),6);e=np.clip(e,0,None);f=np.clip(f-e*V_[...,None],0,255);k=W_[...,None];return (f*(1-k)+q*k).clip(0,255).astype(np.uint8),W_,q
BIG=os.environ.get('BIG');K4=BIG and not os.environ.get('UP')
def rd(i):
  g=cv2.imread(glob.glob(f'{d}/{i:04d}.*')[0]);g0=g;g,kw,q=flare(g,i);c=calm(g)
  if not BIG:return one(big(c),i)
  b=cv2.imread(glob.glob(f'{BIG}/{i:04d}.*')[0]).astype(np.float32);u=lambda z:cv2.resize(z,(b.shape[1],b.shape[0]),interpolation=cv2.INTER_CUBIC);e=u(cv2.GaussianBlur(c.astype(np.float32)-g0,(0,0),2))
  if kw is not None:k=np.clip(u(kw),0,1)[...,None];return one(((b+e)*(1-k)+u(c.astype(np.float32))*k).clip(0,255).astype(np.uint8),i)
  return one((b+e).clip(0,255).astype(np.uint8),i)
# UP=<left edge 0..1>: the upright film for a phone, out of the wide one: the two of them, and the plain wall goes on above their heads
if os.environ.get('UP'):
  wide=rd;X0=float(os.environ['UP']);f0=wide(A);h_,w_=f0.shape[:2];x0=int(X0*w_);cw=int(w_*.5);sc=1080/cw;hh_=round(h_*sc);T=1920-hh_
  ref=cv2.resize(MED if MED is not None else f0.astype(np.float32),(w_,h_))[:,x0:x0+cw];row=np.median(ref[2:int(h_*.02)],0)[None];row=cv2.GaussianBlur(row,(0,0),sigmaX=cw*.05);row=cv2.resize(row,(1080,1))
  v=np.linspace(0,1,T)[:,None,None];wallup=np.repeat(row,T,0)*(.62+.38*v**.7);gr=np.random.default_rng(3).normal(0,.9,(T,1080,1)).astype(np.float32);wallup=wallup+cv2.GaussianBlur(gr,(0,0),.8)[...,None]*1.6
  kind='m';J_=int(hh_*.022);ra=np.linspace(0,1,J_)[:,None,None]
  def rd(i):
    f=cv2.resize(wide(i)[:,x0:x0+cw],(1080,hh_),interpolation=cv2.INTER_AREA).astype(np.float32);f[:J_]=row*(1-ra)+f[:J_]*ra;return np.concatenate([wallup,f]).clip(0,255).astype(np.uint8)
if len(sys.argv)>4:cv2.imwrite('preview.png',rd(int(sys.argv[4])));sys.exit()
h,w=rd(A).shape[:2]
p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{w}x{h}','-r','24','-i','-','-c:v','libx264','-preset','slower','-crf','25' if K4 else '24' if kind=='d' else '25','-maxrate','11M' if K4 else '5M','-bufsize','18M' if K4 else '8M','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart','-an',P+f'v/a-roar-{"4k" if K4 else kind}.mp4'],stdin=subprocess.PIPE)
n=0;first=None
for i in range(A+Q,B):
  f=rd(i);j=i-(B-Q)
  if first is None:first=f
  if j>=0:f=cv2.addWeighted(f,1-(j+1)/(Q+1),rd(A+j),(j+1)/(Q+1),0)
  p.stdin.write(f.tobytes());n+=1
p.stdin.close();p.wait();print(kind,n/24,'s')
g=Image.fromarray(cv2.cvtColor(first,cv2.COLOR_BGR2RGB))
for s,m in((w if not K4 else 2560,''),(720 if kind=='m' else 1440,'-720' if kind=='m' else '-1440')):g.resize((s,round(h*s/w)),Image.LANCZOS).save(P+f'f/roar-{kind}{m}.webp',quality=84,method=6)
