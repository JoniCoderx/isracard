import cv2,numpy as np,sys
w,r,o=sys.argv[1:4];W=cv2.imread(w);R=cv2.imread(r)
print(W.shape,R.shape)
s=cv2.SIFT_create(8000);kw,dw=s.detectAndCompute(cv2.cvtColor(W,6),None)
best=None
for fl in(0,1):
    Q=R[:,::-1] if fl else R
    kr,dr=s.detectAndCompute(cv2.cvtColor(np.ascontiguousarray(Q),6),None)
    m=[a for a,b in cv2.BFMatcher().knnMatch(dr,dw,k=2) if a.distance<.75*b.distance]
    if len(m)<8:print(fl,len(m));continue
    A,i=cv2.findHomography(np.float32([kr[a.queryIdx].pt for a in m]),np.float32([kw[a.trainIdx].pt for a in m]),cv2.RANSAC,6)
    n=int(i.sum());print("flip",fl,"matches",len(m),"inliers",n)
    if best is None or n>best[0]:best=(n,A,Q)
V=cv2.warpPerspective(best[2],best[1],(W.shape[1],W.shape[0]),flags=2,borderMode=1);cv2.imwrite(o+".png",V)
cv2.imwrite(o+"-mix.jpg",cv2.resize(np.where((np.indices(W.shape[:2]).sum(0)//128%2)[...,None],W,V).astype(np.uint8),(900,900)))
