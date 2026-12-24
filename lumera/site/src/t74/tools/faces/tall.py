# a picture made upright for the phone's opening: cut to 1:2
# usage: python tall.py <upright picture> <name> <left edge of the part kept, 0..1>
import sys
from PIL import Image
g=Image.open(sys.argv[1]).convert('RGB');w,h=g.size;W=min(w,h//2);x=min(int(float(sys.argv[3])*w),w-W);g=g.crop((x,0,x+W,h));O='/home/user/isracard/lumera/site/public/p74/f/'
for s,n in((1080,'-m'),(720,'-m-720')):g.resize((s,s*2),Image.LANCZOS).save(O+sys.argv[2]+n+'.webp',quality=82,method=6)
