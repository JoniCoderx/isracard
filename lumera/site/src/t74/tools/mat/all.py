
import cv2,sys
cv2.setNumThreads(1)
from mat import matte
k,n=int(sys.argv[1]),int(sys.argv[2])
for i in range(1+k,214,n):
    a=matte(i,cv2.imread(f'lf/{i:03d}.png'));cv2.imwrite(f'am/{i:03d}.png',cv2.resize(a*255,(960,540),interpolation=cv2.INTER_AREA))
