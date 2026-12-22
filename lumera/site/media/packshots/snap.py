"""A roughly drawn chain finds the real one: along every stroke, the line of strongest fine detail nearby (dynamic programming)."""
import cv2,numpy as np
def snap(g,path,reach=48,step=6):
    P=np.array(path,float);d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];t=np.arange(0,d[-1],step);X=np.interp(t,d,P[:,0]);Y=np.interp(t,d,P[:,1])
    tx=cv2.GaussianBlur(np.gradient(X)[None].astype(np.float32),(0,0),6)[0];ty=cv2.GaussianBlur(np.gradient(Y)[None].astype(np.float32),(0,0),6)[0];n=np.hypot(tx,ty);nx,ny=-ty/n,tx/n
    f=g.astype(np.float32);e=np.abs(f-cv2.GaussianBlur(f,(0,0),7));e=cv2.GaussianBlur(np.minimum(e,60),(0,0),6);o=np.arange(-reach,reach+1,2);H,W=g.shape
    C=e[np.clip(Y[:,None]+ny[:,None]*o,0,H-1).astype(int),np.clip(X[:,None]+nx[:,None]*o,0,W-1).astype(int)];S=C.copy();B=np.zeros(C.shape,int)
    for i in range(1,len(C)):
        k=np.stack([np.roll(S[i-1],j)-abs(j)*.25 for j in range(-3,4)]);b=k.argmax(0);S[i]+=k.max(0);B[i]=b-3
    j=S[-1].argmax();q=[]
    for i in range(len(C)-1,-1,-1):q.append((X[i]+nx[i]*o[j],Y[i]+ny[i]*o[j]));j=np.clip(j-B[i][j],0,len(o)-1)
    return q[::-1]
