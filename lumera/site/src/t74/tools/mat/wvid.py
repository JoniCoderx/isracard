import cv2,numpy as np,subprocess
n=141;M=[cv2.imread(f'wm/{i:03d}.png',0) for i in range(1,n+1)];M=[cv2.resize(m,(960,540),interpolation=cv2.INTER_AREA) for m in M];O='/home/user/isracard/lumera/site/public/p74/w/'
for i in range(26):M[i][:]=0
def ff(w,h,out,crf):return subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{w}x{h}','-r','24','-i','-','-an','-c:v','libx264','-preset','medium','-crf',str(crf),'-g','48','-pix_fmt','yuv420p','-movflags','+faststart',out],stdin=subprocess.PIPE)
d=ff(1920,1620,O+'walk-d.mp4',21);m=ff(900,1620,O+'walk-m.mp4',22);yy=np.arange(1080)[:,None]/1080.;fl=np.clip((yy-.56)/.10,0,1);Y,X=np.mgrid[0:1080,0:1920].astype(np.float32);gem=cv2.GaussianBlur(np.clip((1.09-np.hypot((X-956)/125,(Y-705)/195))*20,0,1),(0,0),3);cut=(np.clip((X[::2,::2]-1040)/60,0,1)*np.clip((Y[::2,::2]-640)/50,0,1))
for i in range(n):
    a=np.median(np.stack([M[min(n-1,max(0,i+k))] for k in(-1,0,1)]),0).astype(np.float32);a=(a*(1-cut*np.clip((84-i)/8,0,1))).astype(np.uint8);I=cv2.imread(f'wf/{i+1:03d}.png').astype(np.float32);g=cv2.GaussianBlur(I.max(2),(0,0),3)
    # before he has an outline he is only what the light touches
    free=np.clip((g-5)/8,0,1)*(1 if i<50 else 0);k=np.maximum(np.maximum(cv2.resize(cv2.dilate(a,np.ones((25,25))),(1920,1080)).astype(np.float32)/255,np.maximum(fl,gem)),free);J=np.clip(I*k[...,None]*1.12,0,255).astype(np.uint8)
    F=np.zeros((1620,1920,3),np.uint8);F[:1080]=J;F[1080:,:960]=a[...,None];d.stdin.write(F.tobytes());G=np.zeros((1620,900,3),np.uint8);G[:1080]=J[:,506:1406];G[1080:,:450]=a[:,253:703,None];m.stdin.write(G.tobytes())
for p in(d,m):p.stdin.close();p.wait()
