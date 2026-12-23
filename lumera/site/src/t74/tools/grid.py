import cv2,numpy as np,sys
def cr(g,x,y,w,h,s=2):
  a=np.ascontiguousarray(cv2.resize(g[y:y+h,x:x+w].clip(0,255).astype('uint8'),None,fx=s,fy=s,interpolation=3))
  for i in range(0,w,50):
    cv2.line(a,(i*s,0),(i*s,h*s),(0,0,255) if (x+i)%100==0 else (0,120,0),1)
    if (x+i)%100==0:cv2.putText(a,str(x+i),(i*s+2,14),0,.5,(0,200,255),1)
  for j in range(0,h,50):
    cv2.line(a,(0,j*s),(w*s,j*s),(0,0,255) if (y+j)%100==0 else (0,120,0),1)
    if (y+j)%100==0:cv2.putText(a,str(y+j),(2,j*s+14),0,.5,(0,200,255),1)
  return a
def on(im):return im[...,:3]*(im[...,3:]/255)+np.array([90,40,20])*(1-im[...,3:]/255)
if __name__=='__main__':
  g=on(cv2.imread('gl/hi/duet.png',-1).astype('f'));cv2.imwrite('gl/hi/ch.png',np.hstack([cr(g,650,1250,500,600),cr(g,3150,1500,500,600)]))
