import cv2,numpy as np,sys,glob,os
from PIL import Image
src,dst,W,q=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);os.makedirs(dst,exist_ok=True);rng=np.random.default_rng(1)
H=round(W*2.8/4.9/2)*2;crop=len(sys.argv)>5 and [float(v) for v in sys.argv[5].split(',')]
for f in sorted(glob.glob(src+'/f*.png')):
    n=int(os.path.basename(f)[1:5]);a=cv2.imread(f).astype('f');m=cv2.imread(f.replace('/f','/m'),0).astype('f')
    a=cv2.resize(a,(W,H),interpolation=cv2.INTER_AREA if a.shape[1]>=W else cv2.INTER_CUBIC);m=cv2.resize(m,(W,H//2),interpolation=cv2.INTER_AREA)
    a+=rng.random(a.shape)-.5;c=np.vstack([a,np.repeat(m[...,None],3,2)]).clip(0,255).round().astype('uint8')
    Image.fromarray(c[...,::-1]).save(f'{dst}/{n:02d}.webp',quality=q,method=6)
