"""The other collections go into their own element, as DUET goes into water (film_water.py): ICON lands on liquid gold, TRIA in rose sand,
SILLAGE cuts through smoke, ECLIPSE goes into the dark until the light breaks out around its circle. Two films each: the entry (once) and
a loop that begins on its last picture. The sand and the smoke are real footage (Mixkit Stock Video Free License): 51802 "Blue and pink
powders exploding on a black background", 51804 "Colored powders jumping on a dark background", 50950 "Smoke slowly flows and floats on a
dark environment", 50947 "A light smoke rapidly scapes from the left side". The liquid gold and the eclipse are drawn here.
usage: python film_elements.py <icon|tria|sillage|eclipse> <d|m> <folder of the clips> <out dir> [in|loop | frame numbers: stills only]"""
import sys,cv2,subprocess,numpy as np
A=sys.argv[1:];sys.argv=['x','.','.']
import art_collections as art;from art_collections import G,noise,cut
cv2.setNumThreads(1);who,k,CL,OUT=A[:4];PART=A[4] if A[4:] and not A[4].isdigit() else '';ST_=[] if PART else [int(q) for q in A[4:]]
#        piece gold view  anchor       wide (x,y,scale)  phone            ground BGR    dust begins
C=dict(icon=("soul","yg","macro",(1010,1060),(.35,.50,1.20),(.5,.30,.84),(10,16,24),190),tria=("tneck","rg","front",(1035,1258),(.35,.50,2.50),(.5,.31,1.62),(16,16,30),170),
 sillage=("lneck","yg","front",(1030,1285),(.35,.50,2.45),(.5,.31,1.56),(17,19,19),170),eclipse=("eneck","rg","macro",(1040,1120),(.35,.47,.96),(.5,.30,.74),(13,12,20),215))
p_,g_,v_,(ax,ay),Dd,Dm,gr,DUST=C[who];NI=400;NL=480;HIT=26;W,H=(2400,812) if k=='d' else (1080,1124);cx,cy,s=Dd if k=='d' else Dm;R=H/812 if k=='d' else W/1200
im,a0=cut(p_,g_,v_);q=s*(H if k=='d' else W)/2048;sm=lambda z:G(z,.42/q) if q<1 else z;im=sm(im);a0=sm(a0);yy,xx=np.mgrid[0:H,0:W].astype(np.float32);tone=lambda o:(o.clip(0,255)/255)**2.05*1.02
def place(dx=0,dy=0,rot=0,z=1):
    c,s_=np.cos(rot),np.sin(rot);px,py=cx*W,-.55*H;Z=q*z;M=np.float32([[Z,0,cx*W-Z*ax+dx],[0,Z,cy*H-Z*ay+dy],[0,0,1]]);Q=np.float32([[c,-s_,px-c*px+s_*py],[s_,c,py-s_*px-c*py],[0,0,1]]);T=(Q@M)[:2];return cv2.warpAffine(im,T,(W,H),flags=cv2.INTER_CUBIC),cv2.warpAffine(a0,T,(W,H),flags=cv2.INTER_CUBIC).clip(0,1)
o,a=place();x=tone(o);L=x.mean(2);u=(xx/W-(cx-.02))/.30 if k=='d' else (yy/H-(cy+.02))/.26;nz=noise(H,W,7,90*R)
dis=lambda e:np.maximum(np.clip((nz*.9+.35-u*.95+(1-e)*2.4)*3.2,0,1),np.clip(-u*4,0,1))
D1=dis(1);r=np.random.default_rng(11);w=(a*(1-D1)*(.25+L)*np.where(yy>(cy*H-.17*H),1,.22)+a*.05*np.clip(u+.6,0,1)).ravel();N=160000 if k=='d' else 110000;ix=r.choice(w.size,N,p=w/w.sum());px=(ix%W).astype(np.float32);py=(ix//W).astype(np.float32)
MET=dict(yg=(.42,.72,1.),rg=(.52,.66,1.))[g_];col=x.reshape(-1,3)[ix];col=.55*col/(col.max(1,keepdims=True)+.05)+.45*np.array(MET);f1=noise(H,W,21,420*R)*2-1;f2=noise(H,W,22,420*R)*2-1;fine=noise(H,W,23,120*R)*2-1
S=105;TR=np.zeros((S+1,N,2),np.float32);TR[0]=np.stack([px,py],1)
for i in range(S):
    X=np.clip(px,0,W-1).astype(int);Y=np.clip(py,0,H-1).astype(int);a1,b1,c1=f1[Y,X],f2[Y,X],fine[Y,X]
    if k=='d':px=px+(8+6*a1)*R;py=py+(5.5*b1+4*c1-1.2)*R
    else:py=py+(6+5*a1)*R;px=px+(4.5*b1+3.4*c1)*R
    TR[i+1]=np.stack([px,py],1)
life=np.clip(np.minimum(r.gamma(1.2,.27,N),r.uniform(.75,1.5,N))*1.9,.12,1);ph=r.random(N);pw=(r.pareto(2.2,N)*.22+.10)*1.75
lig=np.exp(-(((xx/W-cx)/.42)**2+((yy/H-cy)/.75)**2)*1.6);ground=np.array(gr,np.float32)/255*lig[...,None]*1.7+np.array((7,7,8),np.float32)/255
small=lambda z,s_:cv2.resize(G(cv2.resize(z,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA),s_/4),(W,H))
class Clip:                  # one frame of footage for one of ours: its slow motion becomes real speed
    def __init__(c,n):c.v=cv2.VideoCapture(f'{CL}/{n}-1080.mp4');c.i=-1;c.n=int(c.v.get(7));c.l=None
    def at(c,f):
        f=int(min(max(f,0),c.n-2))
        if f<c.i or f>c.i+40:c.v.set(1,f);c.i=f-1
        while c.i<f:ok,l=c.v.read();c.i+=1;c.l=l if ok else c.l
        g=c.l.astype(np.float32).mean(2)/255;e=np.minimum(np.arange(g.shape[1]),np.arange(g.shape[1])[::-1])/(460. if who=='sillage' else 170.);e=np.clip(e,0,1);v=np.arange(g.shape[0]);v=np.clip((np.minimum(v,v[::-1]) if who=='sillage' else v)/220.,0,1);return g*(e*e*(3-2*e))[None].astype(np.float32)*(v*v*(3-2*v))[:,None].astype(np.float32)
def lay(g,z,fx,fy,X=None,Y=None):return cv2.warpAffine(g,np.float32([[z,0,(cx*W if X is None else X)-fx*g.shape[1]*z],[0,z,(cy*H if Y is None else Y)-fy*g.shape[0]*z]]),(W,H),flags=cv2.INTER_LINEAR).clip(0,1)
over=lambda c,g,t:1-(1-np.clip(c,0,1))*(1-np.clip(g,0,.97)[...,None]*np.array(t,np.float32))
if who=='tria':B1,B2=Clip(51802),Clip(51804)
if who=='sillage':
    B1=Clip(50950);v=cv2.VideoCapture(f'{CL}/50947-1080.mp4');AM=[]
    while len(AM)<550:
        ok,f=v.read()
        if not ok:break
        AM.append(cv2.resize(cv2.cvtColor(f,cv2.COLOR_BGR2GRAY),(640,360),interpolation=cv2.INTER_AREA))
def ambient(F):              # the smoke that stays: its end is melted into its beginning
    F=F%NL;g=AM[F+60].astype(np.float32)
    if F>NL-60:m=(F-NL+60)/60;g=g*(1-m)+AM[F-NL+60].astype(np.float32)*m
    return lay(cv2.resize(g,None,fx=3,fy=3,interpolation=cv2.INTER_CUBIC)/255,1.36 if k=='d' else 1.25,.5,.5,W*.5,H*.5)
# ---- liquid gold: a pool seen from above, its surface a sum of slow waves that close in one loop, and rings where the piece falls
def pool(t8,n):
    h=np.zeros((H,W),np.float32);sc=R*235
    for kx,ky,m,g,p in((1.1,.5,1,1.,.3),(-.7,1.2,-1,.9,1.9),(1.9,-1.1,2,.42,4.),(-2.3,-.9,-1,.34,.8),(.5,2.7,1,.20,2.2)):
        b=kx*xx/sc+ky*yy/sc+p;h+=g*np.sin(b+2*np.pi*m*t8+.9*np.sin(.6*ky*xx/sc-.5*kx*yy/sc+2*np.pi*m*t8+p))
    h*=30*R
    if n>0:
        rr=np.hypot(xx-cx*W,(yy-cy*H))/R
        for t0,A_ in((0,1.),(.22,.6),(.52,.35)):
            t=n-t0
            if t>0:f=rr-430*t-70;h+=R*A_*46*np.exp(-t/1.05)*np.exp(-(f/(60+70*t))**2)*np.cos(f/(17+9*t))
    gx=cv2.Sobel(h,cv2.CV_32F,1,0,scale=1/8);gy=cv2.Sobel(h,cv2.CV_32F,0,1,scale=1/8);gx=G(gx,1.6*R);gy=G(gy,1.6*R)
    y_=gy*3.1+gx*.9;x_=gx*3.1-gy*.7;lam=lambda v,c_,w_:1/(1+np.exp(-(v-c_+w_)/.045))-1/(1+np.exp(-(v-c_-w_)/.045))
    e=.040+.17*np.clip(.55-y_*.8,0,1)**2+.95*lam(y_,-.50,.12)+.42*lam(y_,.36,.07)+.60*lam(x_,.60,.09)*(y_<.6)+.30*lam(x_,-.62,.10)+1.5*np.exp(-((y_+.95)/.10)**2)
    fall=np.exp(-(((xx/W-cx)/(.37 if k=='d' else .80))**2+((yy/H-cy)/(1.2 if k=='d' else .60))**2)*1.05);e=e*(.04+.96*fall);t=np.clip(G(e.astype(np.float32),.7*R),0,1.8)[...,None]
    return np.array((.09,.40,.76),np.float32)*t**1.15*.92+np.array((.52,.50,.27),np.float32)*np.clip(t-.55,0,2)**1.5*.95+np.array((4,5,8),np.float32)/255
# ---- the eclipse: light that breaks out around the circle
if who=='eclipse':
    ex,ey=cx*W+(1036-ax)*q,cy*H+(1120-ay)*q;rr=np.hypot((xx-ex)/(739*q),(yy-ey)/(761*q));th=np.arctan2(yy-ey,xx-ex);fxs,fys=cx*W+(1410-ax)*q,cy*H+(1450-ay)*q
def corona(t8,p):
    T=2*np.pi*t8;st=sum(np.sin(th*n+m_*T+c)*g for n,m_,c,g in((3,1,.4,.5),(5,-1,2.,.42),(9,1,1.1,.30),(17,-2,3.,.20),(31,2,.7,.13),(53,-1,5.,.09)));st=np.clip(.55+st*.5,0.05,2);out=np.clip(rr-1,0,9)
    c=np.exp(-out/.05)*1.15+st*np.exp(-out/(.20+.30*st))*.78+np.exp(-out/.95)*.20;c=np.where(rr<1,np.exp(-np.clip(1-rr,0,1)/.022)*1.1,c);w_=np.clip((p*1.25-np.abs(np.angle(np.exp(1j*(th-.72))))/np.pi)*5,0,1);return c*w_
def frame(F):
    f=F+NI;t8=(F/NL)%1;n=(f-HIT)/FPS_
    if F>=0:tau=F/NL;e=1.;born=-9.
    elif f>=DUST:v=(f-DUST)/(NI-DUST);m1=(NI-DUST)/NL;tau=(v**3-2*v**2+v)*1.2+(-2*v**3+3*v**2)+(v**3-v**2)*m1-1;born=-1.;e=min(1,(f-DUST)/170);e=e*e*(3-2*e)
    else:tau=-9.;born=9.;e=0.
    dx=dy=rot=0.;z=1.;sh=0.;lum=1.;vel=0.;fin=1-np.clip((f-(NI-70))/60,0,1) if F<0 else 0.
    if who=='icon':
        c=pool(t8,(f-58)/FPS_*1. if F<0 and f<NI-1 else -1)
        if F<0:
            nn=np.clip((f-14)/44,0,1);fall=1-nn**2.1;z=1+1.5*fall;dy=-H*.62*fall;sh=fall;af=max((f-58)/FPS_,0);z*=1-.035*np.exp(-af/.5)*np.sin(af*9)*fin if f>58 else 1;vel=26*nn*(f<58)
    else:
        c=ground.copy()
        if F<0:
            nn=max(n+.2,0);soft=dict(tria=.30,sillage=.55,eclipse=.75)[who];dy=-(1.15*H)*np.exp(-nn/soft)*fin;rot=(.026 if who!='eclipse' else .012)*np.exp(-nn/.9)*np.sin(nn*3.4)*fin;vel=abs(dy)/soft/FPS_
            if who=='sillage':dx=-(.55*W if k=='d' else .5*W)*np.exp(-nn/.55)*fin;rot+=-.16*np.exp(-nn/.5)*fin
            if who=='tria':dy+=-.035*H*np.exp(-max(nn-.75,0)/.35)*abs(np.sin(max(nn-.75,0)*7))*fin   # it touches the sand and gives
    if who=='eclipse':
        p=1. if F>=0 else np.clip((f-105)/105,0,1);p=p*p*(3-2*p);lum=.10+.90*p;cc=corona(t8,p);sun=np.array((.60,.80,1.),np.float32);c=c*(.25+.75*p)+cc[...,None]*sun*.95+small(cc,60*R)[...,None]*np.array((.24,.40,.62))*1.1
    if who=='sillage':
        vis=1. if F>=0 else np.clip((f-150)/200,0,1);sg=ambient(F)*vis
        c=c+(np.clip(sg-.30,0,1)**1.3*(.10+.90*lig)*.80)[...,None]*np.array((.62,.78,.88))
    if F>=0 or f>=6:
        still=F>=0 or (abs(dy)<.02 and abs(dx)<.02 and abs(rot)<1e-5 and abs(z-1)<1e-4);oo,aa=(o,a) if still else place(dx,dy,rot,z)
        if vel>2.5:K=np.ones((max(3,int(vel*.5))|1,1),np.float32);K/=K.sum();oo=cv2.filter2D(oo*aa[...,None],-1,K,borderType=cv2.BORDER_REPLICATE);aa=cv2.filter2D(aa,-1,K,borderType=cv2.BORDER_REPLICATE);oo=oo/np.maximum(aa,.02)[...,None]
        if sh>.02:B=1+sh*13*R;oo=G(oo*aa[...,None],B);aa=G(aa,B);oo=oo/np.maximum(aa,.02)[...,None]
        keep=aa*(dis(e) if e<1 else D1) if e>0 else aa;xo=tone(oo)*lum
        if who=='icon':      # its shadow comes to meet it, and the gold below shines up into it
            off=(10+190*sh)*R;s2=small(np.roll(np.roll(keep,int(off*.5),1),int(off),0),(9+60*sh)*R*1.);c=c*(1-.72*(1-.6*sh)*s2[...,None]);xo=xo*(1.04+.0*t8)+np.array((.01,.035,.06))
        if who=='eclipse' and p<1:xo=xo+np.clip(cc,0,1)[...,None]*np.array((.3,.45,.6))*.25
        c=c*(1-keep[...,None])+xo*keep[...,None];zb=((F/NL)%1) if F>=0 else (np.clip((f-(95 if who!='eclipse' else 160))/85,0,1));band=np.exp(-(((xx/W*(.8 if k=='d' else .5)+yy/H*.35)-(-.3+zb*1.9))/.055)**2);xb=np.clip((L-.45)*2.4,0,1)*band*(keep if still else 0)
        if who=='eclipse' and F<0 and f>150:     # the last bead of light, on the stone itself
            fl=np.exp(-((f-198)/20.)**2)*1.0;ddx=(xx-fxs)/R;ddy=(yy-fys)/R;d2=np.hypot(ddx,ddy);st_=np.exp(-d2/26)*1.5+np.exp(-d2/120)*.42+np.exp(-np.abs(ddy)/2.2)*np.exp(-np.abs(ddx)/330)*.85+np.exp(-np.abs(ddx)/2.2)*np.exp(-np.abs(ddy)/170)*.6;c=c+(st_*fl)[...,None]*np.array((.80,.92,1.))
        hi=np.clip(xo-.78,0,1)*keep[...,None]+xb[...,None]*.12;c=c*(1+band[...,None]*keep[...,None]*.18*(1 if still else 0))+G(hi,5*R)*.9+small(hi,32*R)*1.
    if born<9:
        t=(tau+ph)%1;st_=t*life;i=st_*S;i0=np.minimum(i.astype(int),S-1);fa=(i-i0)[:,None];pos=TR[i0,np.arange(N)]*(1-fa)+TR[i0+1,np.arange(N)]*fa;fade=np.clip(t/.05,0,1)*np.clip((1-t)/.35,0,1)*((tau-t)>=born);b=pw*np.exp(-st_*1.5)*fade
        X,Y=pos[:,0],pos[:,1];ok=(X>=0)&(X<W-2)&(Y>=0)&(Y<H-2)&(b>0);Xo=X[ok];Yo=Y[ok];xi=Xo.astype(int);yi=Yo.astype(int);fx=Xo-xi;fy=Yo-yi;cb=col[ok]*b[ok][:,None];ix4=np.concatenate([yi*W+xi,yi*W+xi+1,(yi+1)*W+xi,(yi+1)*W+xi+1]);w4=np.concatenate([(1-fx)*(1-fy),fx*(1-fy),(1-fx)*fy,fx*fy]);acc=np.zeros((H,W,3),np.float32)
        for ch in range(3):acc[...,ch]=np.bincount(ix4,w4*np.tile(cb[:,ch],4),H*W).reshape(H,W)
        d=G(acc,.55)*1.5+G(acc,2.2*R)*2.0+small(acc,14*R)*2.6;lo=small(d,16*R).max(2,keepdims=True);d=d*(1.0*(1-np.exp(-lo/1.0))+.02)/(lo+.02);c=1-(1-np.clip(c,0,1))*np.exp(-d*1.1)
    if F<0 and who=='tria' and f>30:
        out=np.clip((NI-40-f)/120,0,1);z1=1.36 if k=='d' else 1.02;yb=H*1.02
        g=lay(np.clip(B1.at(16+(f-34)*.80)-.02,0,1),z1,.545,1.,cx*W,yb)*1.9*out;g2=lay(np.clip(B2.at((f-46)*.86)-.055,0,1),z1*.92,.50,1.,cx*W,yb+30*R)*1.25*out*np.clip((f-46)/10,0,1)
        g=np.clip(g,0,1)+g2*.8;c=over(c,g,(.60,.71,1.));c=c+small(np.clip(g,0,1),30*R)[...,None]*np.array((.05,.07,.13))
    if F<0 and who=='sillage' and f>14:
        out=np.clip((NI-30-f)/190,0,1);wave=np.clip((f-14)/70,0,1);rx=(xx-(cx*W+dx*.6))/W;m_=np.exp(-(rx/(.10+.42*wave))**2-((yy/H-cy-dy/H*.5)/(.30+.6*wave))**2)
        g=B1.at(4+(f-14)*1.0);g=np.clip(g-.55*G(cv2.resize(g,(480,270)),42).clip(0,1).mean()-.10,0,1)*1.75;g=lay(g,1.52 if k=='d' else 1.45,.45,.42)*m_*out*np.clip((f-14)/16,0,1);c=over(c,g*1.02,(.74,.86,.93))
    return ((c.clip(0,1)**(1/1.05)+gn).clip(0,1)*255).astype(np.float32)
FPS_=60;gn=np.random.default_rng(3).normal(0,.004,(H,W,1)).astype(np.float32)
if ST_:
    for f in ST_:cv2.imwrite(f'{OUT}/s-{who}-{k}-{f}.png',frame(f-NI).astype(np.uint8))
else:
    for n,fr in((k+'-in',range(-NI,0)),(k,[*range(NL-60,NL),*range(NL-60)])):      # the loop's file begins a second before the entry ends: the page melts the one into the other
        if PART and (PART=='in')!=n.endswith('-in'):continue
        o_=f'{OUT}/{who}-{n}';cr=('26','27') if n.endswith('in') else ('23','25');pr=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr48le','-s',f'{W}x{H}','-r','60','-i','-','-map','0','-c:v','libx265','-preset','medium','-crf',cr[0],'-x265-params','log-level=error:aq-mode=3:pools=1','-pix_fmt','yuv420p10le','-tag:v','hvc1','-movflags','+faststart',o_+'-hevc.mp4','-map','0','-c:v','libx264','-preset','medium','-threads','1','-crf',cr[1],'-x264-params','aq-mode=3','-pix_fmt','yuv420p','-movflags','+faststart',o_+'.mp4'],stdin=subprocess.PIPE)
        for F in fr:
            c=frame(F);pr.stdin.write((c*257).astype(np.uint16).tobytes())
            if F in(0,-NI) and (F or not n.endswith('in')):cv2.imwrite(f'{OUT}/{who}-{n}.png',c.astype(np.uint8))
        pr.stdin.close();pr.wait()
