# the opening's film: the two before the wall, with the house's knot raised out of it behind them. The end melts into the beginning
# usage: python roar.py <folder of frames 0000.png ..> <d|m> <symb.png> [frame number: one picture into preview.png]
import sys,subprocess;from PIL import Image
from wallknot import *
d,kind,sy=sys.argv[1:4];P='/home/user/isracard/lumera/site/public/p74/';sym=cv2.imread(sy,0).astype(np.float32)/255
A,B,cx,cy,hh=(0,236,270,330,540) if kind=='d' else (0,208,352,292,560);Q=12;base=1280 if kind=='d' else 720
def one(g,i):
  k=g.shape[1]/base;z=1+.0007*i;H,W=g.shape[:2];x=cx*k+(cx*k-W/2)*(z-1)*.25;y=cy*k-(H*.5-cy*k)*(z-1)*.5
  x,y=W/2+(x-W/2)/z,H/2+(y-H/2)/z;return knot(g,matte(g),sym,x,y,hh*k,z,'relief')
def big(g):                                # half as large again, and as crisp as it was
  g=cv2.resize(g,None,fx=1.5,fy=1.5,interpolation=cv2.INTER_LANCZOS4).astype(np.float32);return np.clip(g+(g-cv2.GaussianBlur(g,(0,0),1.5))*.55,0,255).astype(np.uint8)
rd=lambda i:one(big(cv2.imread(f'{d}/{i:04d}.png')),i)
if len(sys.argv)>4:cv2.imwrite('preview.png',rd(int(sys.argv[4])));sys.exit()
h,w=rd(A).shape[:2]
p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{w}x{h}','-r','24','-i','-','-c:v','libx264','-preset','slower','-crf','27','-maxrate','5M','-bufsize','8M','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart','-an',P+f'v/a-roar-{kind}.mp4'],stdin=subprocess.PIPE)
n=0;first=None
for i in range(A+Q,B):
  f=rd(i);j=i-(B-Q)
  if first is None:first=f
  if j>=0:f=cv2.addWeighted(f,1-(j+1)/(Q+1),rd(A+j),(j+1)/(Q+1),0)
  p.stdin.write(f.tobytes());n+=1
p.stdin.close();p.wait();print(kind,n/24,'s')
g=Image.fromarray(cv2.cvtColor(first,cv2.COLOR_BGR2RGB))
for s,m in((w,''),(720 if kind=='m' else 1440,'-720' if kind=='m' else '-1440')):g.resize((s,round(h*s/w)),Image.LANCZOS).save(P+f'f/roar-{kind}{m}.webp',quality=84,method=6)
