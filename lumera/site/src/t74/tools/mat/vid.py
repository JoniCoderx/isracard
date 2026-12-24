import cv2,numpy as np,subprocess
n=213;M=[cv2.imread(f'am/{i:03d}.png',0) for i in range(1,n+1)];O='/home/user/isracard/lumera/site/public/p74/w/'
def ff(w,h,out,crf):return subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{w}x{h}','-r','24','-i','-','-an','-c:v','libx264','-preset','medium','-crf',str(crf),'-g','48','-pix_fmt','yuv420p','-movflags','+faststart',out],stdin=subprocess.PIPE)
d=ff(1920,1620,O+'panther-d.mp4',21);m=ff(900,1620,O+'panther-m.mp4',22)
yy=np.arange(1080)[:,None]/1080.;fl=np.clip((yy-.60)/.12,0,1)
for i in range(n):
    a=np.median(np.stack([M[(i+k)%n] for k in(-3,-2,-1,0,1,2,3)]),0).astype(np.uint8);I=cv2.imread(f'lf/{i+1:03d}.png').astype(np.float32)
    k=np.maximum(cv2.resize(cv2.dilate(a,np.ones((25,25))),(1920,1080)).astype(np.float32)/255,fl);J=(I*k[...,None])
    J=np.clip(J*1.12,0,255).astype(np.uint8)
    F=np.zeros((1620,1920,3),np.uint8);F[:1080]=J;F[1080:,:960]=a[...,None];d.stdin.write(F.tobytes())
    G=np.zeros((1620,900,3),np.uint8);G[:1080]=J[:,506:1406];G[1080:,:450]=a[:,253:703,None];m.stdin.write(G.tobytes())
for p in(d,m):p.stdin.close();p.wait()
