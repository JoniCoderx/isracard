# pictures of shoot.cjs -> one film (4.6 s of story, then a rest from 5.2 s to the end that closes on itself) and the still that lies under it
# usage: python bind.py <folder of pictures> <world> <d|m> [quality] [width]
import cv2,numpy as np,sys,subprocess,glob
from PIL import Image
d,k,f=sys.argv[1:4];crf=sys.argv[4] if len(sys.argv)>4 else '24';W=int(sys.argv[5]) if len(sys.argv)>5 else 0;P='/home/user/isracard/lumera/site/public/p74/';L=sorted(glob.glob(d+'/*.jpg'));N=len(L);assert N==261,N
g=cv2.imread(L[0]);h,w=g.shape[:2];Q=18;S=156
p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{w}x{h}','-r','30','-i','-','-c:v','libx264','-preset','slower','-crf',crf,'-maxrate','4.5M','-bufsize','7M','-force_key_frames','5.2','-vf',f'scale={W or w}:-2:flags=lanczos:out_color_matrix=bt709','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart','-an',P+f'v/c-{k}-{f}.mp4'],stdin=subprocess.PIPE)
for i in range(N):
  a=cv2.imread(L[i]);j=i-(N-Q)
  if j>=0:u=(j+1)/(Q+1);a=cv2.addWeighted(a,1-u,cv2.imread(L[S-Q+j]),u,0)
  p.stdin.write(a.tobytes())
p.stdin.close();p.wait();Image.fromarray(cv2.cvtColor(cv2.imread(L[S]),cv2.COLOR_BGR2RGB)).save(P+f'f/c-{k}-{f}.webp',quality=76 if k!='icon' else 42,method=6)
