"""A slow film that goes there and back on an eased clock, so it loops with no seam and no double image.
usage: python about_films.py <slowed.mp4> <out name> <ffmpeg filter> <crf h264> <crf hevc> <work folder> [seconds]"""
import sys,cv2,subprocess,math
src,name,vf,c1,c2,W=sys.argv[1:7];T=float(sys.argv[7]) if len(sys.argv)>7 else 12
O='public/p73/about/'+name;fw=f'{W}/fw-{name}.mp4';H=int(T*60/2)
c=cv2.VideoCapture(src);n=int(c.get(7));w,h=int(c.get(3)),int(c.get(4))
E=lambda a,o:subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{w}x{h}','-r','60','-i','-']+a+o,stdin=subprocess.PIPE)
p=E(['-an','-c:v','libx264','-g','1','-crf','8','-preset','ultrafast','-pix_fmt','yuv420p'],[fw]);k=0;_,a=c.read();_,b=c.read()
for i in range(H+1):
    x=(1-math.cos(math.pi*i/H))/2*(n-2.01);j=int(x)
    while k<j:
        a=b;ok,b=c.read();k+=1
        if not ok:b=a
    f=x-j;p.stdin.write((cv2.addWeighted(a,1-f,b,f,0) if f>.02 else a).tobytes())
p.stdin.close();p.wait();c=cv2.VideoCapture(fw)
q=E(['-filter_complex',f'[0:v]{vf},split[x][y];[x]format=yuv420p[u];[y]format=yuv420p10le[v]'],['-map','[u]','-an','-c:v','libx264','-preset','fast','-crf',c1,'-movflags','+faststart',O+'.mp4','-map','[v]','-an','-c:v','libx265','-preset','fast','-crf',c2,'-x265-params','log-level=error','-tag:v','hvc1','-movflags','+faststart',O+'-hevc.mp4'])
for i in range(H):
    _,x=c.read()
    if i==0:first=x
    q.stdin.write(x.tobytes())
for i in range(H,0,-1):
    c.set(cv2.CAP_PROP_POS_FRAMES,i);_,x=c.read();q.stdin.write(x.tobytes())
q.stdin.close();q.wait()
c=cv2.VideoCapture(O+'.mp4');_,x=c.read();cv2.imwrite(O+'.webp',x,[64,82])
