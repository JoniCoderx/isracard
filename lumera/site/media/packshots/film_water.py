"""The five collections go into water: one world, one real plume, each in its own light. A clean deep, the piece drops in through the
surface, sinks to rest inside its bubbles, light plays on it, and only then a little of its own dust is carried off by the current. The
piece stays whole. Two films: the entry (once) and a loop that begins a second before the entry ends (the page melts one into the other).
The plume is real: "Bubbles underwater with black background", Mixkit Stock Video Free License (argument: the file).
usage: python film_water.py <duet|icon|tria|sillage|eclipse> <d|m> <plume.mp4> <out dir> [in|loop | frame numbers: stills only]"""
import sys,cv2,subprocess,numpy as np
A=sys.argv[1:];sys.argv=['x','.','.']
from art_collections import G,noise
from cutout import cut2
cv2.setNumThreads(1)
who,k,PL,OUT=A[:4];PART=A[4] if A[4:] and not A[4].isdigit() else '';ST_=[] if PART else [int(q) for q in A[4:]]
#        anchor in the picture, wide (x, y, scale), phone, the deep (BGR), its floor, the light from above, the bubbles' tint, light on the piece, plume: mirrored?, where, first frame, dust
SEA=dict(duet=((1020,1090),(.36,.49,1.30),(.5,.30,.96),(40,25,10),(8,6,5),(.22,.16,.09),(1.,.93,.86),(1.05,.99,.93),0,.335,96,(1.,.93,.86)),
 icon=((1010,1060),(.35,.50,1.16),(.5,.30,.84),(13,21,30),(6,6,7),(.075,.135,.20),(.80,.92,1.),(.97,1.,1.04),0,.300,96,(.50,.78,1.)),
 tria=((1035,1258),(.35,.50,2.45),(.5,.31,1.62),(25,17,27),(8,6,7),(.150,.120,.175),(.95,.94,1.),(.99,.98,1.03),0,.385,96,(.66,.76,1.)),
 sillage=((1030,1285),(.35,.50,2.40),(.5,.31,1.56),(29,31,14),(7,7,5),(.145,.165,.085),(.95,1.,.92),(1.,1.01,.98),0,.350,96,(.55,.82,1.)),
 eclipse=((1036,1120),(.35,.50,.90),(.5,.295,.70),(17,14,16),(5,4,5),(.17,.16,.19),(.96,.97,1.),(1.,.99,1.02),0,.315,96,(.66,.76,1.)))
(ax,ay),PD,PM,DEEP,FLOOR,RAY,TINT,LIT,FLIP,PX,PF,DTINT=SEA[who];SPD=dict(duet=1.,icon=.90,tria=1.08,sillage=.95,eclipse=.84)[who]
FPS=60;NI=400;NL=480;HIT=26;DUST=150          # frames: the entry, the loop, the piece meets the water, its dust begins
W,H=(2400,812) if k=='d' else (1080,1124);cx,cy,s=PD if k=='d' else PM;R=H/812 if k=='d' else W/1200
im,a0=cut2(who);q=s*(H if k=='d' else W)/2048;sm=lambda z:G(z,.42/q) if q<1 else z;im=sm(im);a0=sm(a0)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32);tone=lambda o:(o.clip(0,255)/255)**2.05*1.02
def place(dy,rot):          # the photograph at a depth, turned a little around the top of its chain
    c,s_=np.cos(rot),np.sin(rot);px,py=cx*W,-.55*H;M=np.float32([[q,0,cx*W-q*ax],[0,q,cy*H-q*ay+dy]]);Q=np.float32([[c,-s_,px-c*px+s_*py],[s_,c,py-s_*px-c*py],[0,0,1]]);T=(Q@np.vstack([M,[0,0,1]]))[:2]
    return cv2.warpAffine(im,T,(W,H),flags=cv2.INTER_CUBIC),cv2.warpAffine(a0,T,(W,H),flags=cv2.INTER_CUBIC).clip(0,1)
o,a=place(0,0);x=tone(o);L=x.mean(2);u=(xx/W-(cx-.02))/.30 if k=='d' else (yy/H-(cy+.02))/.26;nz=noise(H,W,7,90*R)
def dis(e):return np.maximum(np.clip((nz*.9+.35-u*.95+(1-e)*2.4)*3.2,0,1),np.clip(-u*4,0,1))
D1=dis(1);r=np.random.default_rng(11);w=(a*(1-D1)*(.25+L)*np.where(yy>(cy*H-.17*H),1,.22)+a*.05*np.clip(u+.6,0,1)).ravel();N=160000 if k=='d' else 110000;ix=r.choice(w.size,N,p=w/w.sum());px=(ix%W).astype(np.float32);py=(ix//W).astype(np.float32)
col=x.reshape(-1,3)[ix];col=.55*col/(col.max(1,keepdims=True)+.05)+.45*np.array(DTINT);f1=noise(H,W,21,420*R)*2-1;f2=noise(H,W,22,420*R)*2-1;fine=noise(H,W,23,120*R)*2-1
S=105;TR=np.zeros((S+1,N,2),np.float32);TR[0]=np.stack([px,py],1)
for i in range(S):
    X=np.clip(px,0,W-1).astype(int);Y=np.clip(py,0,H-1).astype(int);a1,b1,c1=f1[Y,X],f2[Y,X],fine[Y,X]
    if k=='d':px=px+(8+6*a1)*R;py=py+(5.5*b1+4*c1-1.2)*R
    else:py=py+(6+5*a1)*R;px=px+(4.5*b1+3.4*c1)*R
    TR[i+1]=np.stack([px,py],1)
life=np.clip(np.minimum(r.gamma(1.2,.27,N),r.uniform(.75,1.5,N))*1.9,.12,1);ph=r.random(N);pw=(r.pareto(2.2,N)*.22+.10)*.80;NB=70 if k=='d' else 46
bub=dict(x=r.random(NB)*W,z=r.random(NB),p=r.random(NB),n=r.integers(1,3,NB),w=r.random(NB)*6.28)   # a few bubbles that keep rising
# the deep: light falls in from the surface above
top=np.exp(-yy/H*1.9);side=np.exp(-((xx/W-cx)/.40)**2);ground=np.array(DEEP,np.float32)/255*(.10+.95*top*(.30+.70*side))[...,None]+np.array(FLOOR,np.float32)/255
sx,sy=cx*W,-.75*H;ang=np.arctan2(xx-sx,yy-sy);dist=np.hypot(xx-sx,yy-sy)/H
def rays(t):
    v=sum(np.sin(ang*f+p+2*np.pi*t*n)*g for f,p,n,g in((19,.3,1,1),(31,2.1,-1,.8),(47,4.4,2,.6),(73,1.2,-2,.4)));return np.clip(v*.42,0,1.3)**1.5*np.exp(-(dist-.75)*1.25)*np.exp(-((xx/W-cx)/.36)**2)
def caustic(t):             # the net of light that water throws, seamless in t
    p=6.283*np.stack([xx,yy],-1)/(520*R);p0=p.copy();c=np.zeros((H,W),np.float32);ii=p0.copy();T=2*np.pi*t
    for n in range(4):
        z=(1,-1,2,-2)[n];tt=z*T+n*1.7;ii=p0+np.stack([np.cos(tt-ii[...,0])+np.sin(tt+ii[...,1]),np.sin(tt-ii[...,1])+np.cos(tt+ii[...,0])],-1);c+=1/np.maximum(np.hypot(np.sin(ii[...,0]+tt)/.007,np.cos(ii[...,1]+tt)/.007)*.0055,.06)
    c=c/4;return G(np.clip(1.25-np.abs(c)**.0-0+c*.22-.35,0,1.6),1.2*R)
stone=np.clip((L-.45)*2.4,0,1)
cap=cv2.VideoCapture(PL);cf=-1;last=None
def plume(f):               # one frame of the footage for one of ours: its slow motion becomes real speed
    global cf,last
    f=int(f)
    if len(ST_):cap.set(cv2.CAP_PROP_POS_FRAMES,f);ok,last=cap.read()
    else:
        while cf<f:ok,last=cap.read();cf+=1
    z=max(1.36,1.02*cx*W/(((1-PX) if FLIP else PX)*1920)) if k=='d' else 1.06;g=last.astype(np.float32).mean(2)/255;g=np.clip(g-.035,0,1);g=g[:,::-1] if FLIP else g
    g*=np.clip(np.arange(1920)/90,0,1)[None];return cv2.warpAffine(g,np.float32([[z,0,cx*W-((1-PX) if FLIP else PX)*1920*z],[0,z,0]]),(W,H),flags=cv2.INTER_CUBIC).clip(0,1)
def sprite(c,X,Y,rad,b):
    if rad<1.2:cv2.circle(c,(int(X*16),int(Y*16)),int(max(rad,.7)*16),(b*.8,)*3,-1,cv2.LINE_AA,4);return
    cv2.circle(c,(int(X*16),int(Y*16)),int(rad*16),(b*.30,b*.27,b*.24),-1,cv2.LINE_AA,4);cv2.circle(c,(int(X*16),int(Y*16)),int(rad*16),(b*.75,b*.7,b*.65),max(1,int(rad*.22)),cv2.LINE_AA,4);cv2.circle(c,(int((X-rad*.35)*16),int((Y-rad*.4)*16)),int(max(rad*.2,.6)*16),(b*1.5,)*3,-1,cv2.LINE_AA,4)
def frame(F):               # F<0 is the entry, F>=0 the loop
    f=F+NI;lt=F/NL;t8=lt%1
    if F>=0:tau=lt;e=1.;born=-9.
    elif f>=DUST:v=(f-DUST)/(NI-DUST);m1=(NI-DUST)/NL;g_=(v**3-2*v**2+v)*1.2+(-2*v**3+3*v**2)+(v**3-v**2)*m1;tau=g_-1;born=-1.;e=min(1,(f-DUST)/170);e=e*e*(3-2*e)
    else:tau=-9.;born=9.;e=0.
    # the fall: water takes its speed, it swings a little and rests
    n=(f-HIT)/FPS;c=ground+rays(t8)[...,None]*np.array(RAY)
    g=None
    if F<0:
        ff=PF+((f-HIT)+6)*SPD
        if ff>=PF-4 and ff<900:
            g=plume(ff)*np.clip((NI-20-f)/110,0,1);gb=G(g,9*R);c=1-(1-np.clip(c,0,1))*(1-np.clip(g*1.5,0,.96)[...,None]*np.array(TINT))*(1-gb[...,None]*np.array(RAY)*1.5)
    if n>-.2 or F>=0:
        nn=max(n+.2,0);dy=-(1.15*H)*np.exp(-nn/.42);rot=.030*np.exp(-nn/.95)*np.sin(nn*3.1) if F<0 else 0;dy=dy if F<0 else 0
        if F<0 and f>NI-60:z=(NI-f)/60;dy*=z;rot*=z
        still=F>=0 or (abs(dy)<.02 and abs(rot)<1e-5);oo,aa=(o,a) if still else place(dy,rot)
        vel=abs(dy)/.42/FPS
        if vel>2.5:K=np.ones((max(3,int(vel*.55))|1,1),np.float32);K/=K.sum();oo=cv2.filter2D(oo*aa[...,None],-1,K,borderType=cv2.BORDER_REPLICATE);aa=cv2.filter2D(aa,-1,K,borderType=cv2.BORDER_REPLICATE);oo=oo/np.maximum(aa,.02)[...,None]
        wob=(5*np.exp(-nn/1.1) if F<0 else 0)*R
        if wob>.15:mx=(xx+wob*np.sin(yy/(46*R)+f*.13)).astype(np.float32);my=(yy+wob*.6*np.cos(xx/(58*R)+f*.11)).astype(np.float32);oo=cv2.remap(oo,mx,my,cv2.INTER_LINEAR);aa=cv2.remap(aa,mx,my,cv2.INTER_LINEAR)
        keep=aa;xo=tone(oo);ca=caustic(t8);xo=xo*(np.array(LIT)*((.68 if who=='duet' else .78)+.50*ca[...,None]))+np.array(RAY)*.10
        c=c*(1-keep[...,None])+xo*keep[...,None];hi=np.clip(xo-.80,0,1)*keep[...,None];c=c+G(hi,5*R)*.9+cv2.resize(G(cv2.resize(hi,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA),8*R),(W,H))*1.0
    if born<9:
        t=(tau+ph)%1;st_=t*life;i=st_*S;i0=np.minimum(i.astype(int),S-1);fa=(i-i0)[:,None];pos=TR[i0,np.arange(N)]*(1-fa)+TR[i0+1,np.arange(N)]*fa;fade=np.clip(t/.05,0,1)*np.clip((1-t)/.35,0,1)*((tau-t)>=born);b=pw*np.exp(-st_*1.5)*fade
        X,Y=pos[:,0],pos[:,1];ok=(X>=0)&(X<W-2)&(Y>=0)&(Y<H-2)&(b>0);Xo=X[ok];Yo=Y[ok];xi=Xo.astype(int);yi=Yo.astype(int);fx=Xo-xi;fy=Yo-yi;cb=col[ok]*b[ok][:,None];ix4=np.concatenate([yi*W+xi,yi*W+xi+1,(yi+1)*W+xi,(yi+1)*W+xi+1]);w4=np.concatenate([(1-fx)*(1-fy),fx*(1-fy),(1-fx)*fy,fx*fy]);acc=np.zeros((H,W,3),np.float32)
        for ch in range(3):acc[...,ch]=np.bincount(ix4,w4*np.tile(cb[:,ch],4),H*W).reshape(H,W)
        d=G(acc,.55)*1.5+G(acc,2.2*R)*2.0+cv2.resize(G(cv2.resize(acc,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA),3.5*R),(W,H))*2.6;lo=cv2.resize(G(cv2.resize(d,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA),4*R),(W,H)).max(2,keepdims=True);d=d*(.85*(1-np.exp(-lo/.85))+.02)/(lo+.02)*np.array((1.16,1.03,.90));c=1-(1-np.clip(c,0,1))*np.exp(-d*1.05)   # where it is thick it is held back, and its grains stay grains
    if g is not None:
        front=np.clip(np.clip(f-(HIT+34),0,40)/40,0,1)*.62+.18;g=np.clip(g*1.5,0,.96)*np.where(keep>.02,front,0)*keep if n>-.2 else g*0;c=1-(1-np.clip(c,0,1))*(1-g[...,None]*np.array(TINT))
    vis=1. if F>=0 else np.clip((f-110)/200,0,1)
    if vis>0:
        l_=np.zeros((H,W,3),np.float32)
        for i in range(NB):
            t=(bub['p'][i]+bub['n'][i]*t8)%1;z=bub['z'][i];Y=H*(1.05-1.12*t);X=bub['x'][i]+np.sin(t*18+bub['w'][i])*7*R*(1+z);sprite(l_,X,Y,(.7+3.6*z**3)*R,(.10+.42*z)*min(1,(1-t)*5))
        c=1-(1-np.clip(c,0,1))*(1-np.clip(G(l_,.6)*vis,0,1))
    return ((c.clip(0,1)**(1/1.05)+gn).clip(0,1)*255).astype(np.float32)
gn=np.random.default_rng(3).normal(0,.004,(H,W,1)).astype(np.float32)
if ST_:
    for f in ST_:cv2.imwrite(f'{OUT}/s-{who}-{k}-{f}.png',frame(f-NI).astype(np.uint8))
else:
    def enc(n):
        o=f'{OUT}/{who}-{n}';return subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr48le','-s',f'{W}x{H}','-r','60','-i','-','-map','0','-c:v','libx265','-preset','medium','-crf','23','-x265-params','log-level=error:aq-mode=3:pools=1','-pix_fmt','yuv420p10le','-tag:v','hvc1','-movflags','+faststart',o+'-hevc.mp4','-map','0','-c:v','libx264','-preset','medium','-threads','1','-crf','25','-x264-params','aq-mode=3','-pix_fmt','yuv420p','-movflags','+faststart',o+'.mp4'],stdin=subprocess.PIPE)
    for n,fr in((k+'-in',range(-NI,0)),(k,[*range(NL-60,NL),*range(NL-60)])):
        if PART and (PART=='in')!=n.endswith('-in'):continue
        p=enc(n)
        for F in fr:
            c=frame(F);p.stdin.write((c*257).astype(np.uint16).tobytes())
            if F in(0,-NI):cv2.imwrite(f'{OUT}/{who}-{n}.png',c.astype(np.uint8))
        p.stdin.close();p.wait()
