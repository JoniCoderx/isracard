# pictures of shoot.cjs at 60 a second -> the film of one screen of the five, and the still it ends on (the same picture, so nothing jumps)
# usage: python tile.py <folder> <world> <out name> <width> <quality> [still]
import cv2,sys,subprocess,glob
from PIL import Image
d,k,out,w,crf=sys.argv[1:6];w=int(w);P='/home/user/isracard/lumera/site/public/p74/';L=sorted(glob.glob(d+'/*.jpg'));H,W=cv2.imread(L[0]).shape[:2]
x=round(W*.1);cw=W-2*x;ch=round(H*.8);h=round(ch*w/cw/2)*2           # nearer to the piece: the sides and the empty lower part go
p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{w}x{h}','-r','60','-i','-','-c:v','libx264','-preset','slower','-crf',crf,'-maxrate','9M','-bufsize','12M','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart','-an',P+f'v/{out}.mp4'],stdin=subprocess.PIPE)
for f in L:
  a=cv2.resize(cv2.imread(f)[:ch,x:x+cw],(w,h),interpolation=cv2.INTER_AREA);p.stdin.write(a.tobytes())
p.stdin.close();p.wait()
if len(sys.argv)>6:
  g=Image.fromarray(cv2.cvtColor(a,cv2.COLOR_BGR2RGB));g.save(P+f'f/q-{k}.webp',quality=80 if k!='icon' else 62,method=6)
print(out,w,h,len(L))
