import cv2,numpy as np
G='/home/user/isracard/lumera/site/public/p73/g/'
v=cv2.imread(G+'vow-y-top-1254.webp')[330:890,350:910].astype(np.float32);h,w=v.shape[:2];Y,X=np.mgrid[0:h,0:w].astype(np.float32)
hsv=cv2.cvtColor(v.astype(np.uint8),cv2.COLOR_BGR2HSV);sat=hsv[...,1]/255.
st=np.clip((1-((X-270)/113.5)**2-((Y-274)/183)**2)*30,0,1)            # the stone
gold=np.clip((sat-.20)/.10,0,1)
# the front of the band and the shoulders, and the four claws; the far side of the band is behind the finger
low=np.clip((Y-(178+.10*np.abs(X-270)*0))/6,0,1);claw=np.zeros_like(st)
for cx,cy in((180,152),(355,152),(178,408),(355,406)):claw=np.maximum(claw,np.clip((1-((X-cx)/32)**2-((Y-cy)/34)**2)*8,0,1))
g=gold*np.maximum(low,claw)*(Y<450);g=cv2.morphologyEx(g,cv2.MORPH_CLOSE,np.ones((5,5)))
A=np.maximum(st,g);A=cv2.GaussianBlur(A,(0,0),.8)
def put(I,c,L,ang,reach,ends,gain,clean):
    """c centre of the stone, L its length, ang the finger's axis from vertical (deg, clockwise), reach how far the band is seen to its two sides"""
    H,W=I.shape[:2];I=I.astype(np.float32)
    m=np.zeros((H,W),np.uint8)
    for p in clean:cv2.ellipse(m,p[:2],p[2:4],p[4],0,360,255,-1)
    b=cv2.inpaint(I.astype(np.uint8),m,9,cv2.INPAINT_TELEA).astype(np.float32);rng=np.random.default_rng(1);n=cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),1.3);n/=n.std();mf=cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),4)[...,None]
    I=I*(1-mf)+(b+n[...,None]*3.2)*mf
    s=L/366.;a=np.deg2rad(ang);R=np.float32([[s*np.cos(a),-s*np.sin(a),0],[s*np.sin(a),s*np.cos(a),0]]);R[:,2]=np.float32(c)-R[:,:2]@np.float32([270,274])
    f=.5/s if s<.5 else 0;src=cv2.GaussianBlur(v,(0,0),max(.01,.42/s*.6)) if s<1 else v
    # ends of the band fade into the turn of the finger
    e=np.clip((reach[0]-(270-X)*s)/ends,0,1)*np.clip((reach[1]-(X-270)*s)/ends,0,1);al=A*e;sd=np.minimum(1,.35+.65*e)[...,None]
    fg=cv2.warpAffine(src*sd,R,(W,H),flags=cv2.INTER_AREA if s<.6 else cv2.INTER_CUBIC);al=cv2.warpAffine(al,R,(W,H),flags=cv2.INTER_AREA)
    fg=np.clip(128+(fg/ 255*1.0-.5)*255*gain+10,0,255);fg=fg*np.float32([.985,.992,1.0])
    sh=1-.62*cv2.GaussianBlur(np.roll(al,(int(L*.06),int(L*.05)),(0,1)),(0,0),L*.045)-.18*cv2.GaussianBlur(np.roll(al,(int(L*.16),int(L*.12)),(0,1)),(0,0),L*.14)
    I=I*np.clip(sh,.2,1)[...,None]**np.float32([1.15,1.08,1.0]);return I*(1-al[...,None])+fg*al[...,None],R
a=cv2.imread('oa/0000.jpg');b=cv2.imread('ob/0000.jpg')
# the tall hand: the dark specks on the skin go, the skin stays
bh=cv2.cvtColor(b,cv2.COLOR_BGR2HSV);sk0=((bh[...,1]>55)&(bh[...,2]>85)&((bh[...,0]<24)|(bh[...,0]>170))).astype(np.uint8);sk0=cv2.morphologyEx(sk0,cv2.MORPH_CLOSE,np.ones((41,41)));skin=cv2.erode(sk0,np.ones((21,21)));c=b
for t,kz in((13,27),(8,31),(7,41),(7,41)):
    l=cv2.GaussianBlur(cv2.cvtColor(c,cv2.COLOR_BGR2GRAY),(0,0),1);d=cv2.morphologyEx(l,cv2.MORPH_BLACKHAT,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(kz,kz)));q=((d>t)&(skin>0)).astype(np.uint8);n,lab,stt,_=cv2.connectedComponentsWithStats(q);ok=np.zeros(n,bool)
    for i in range(1,n):
        x,y,ww,hh,ar=stt[i];low=y>2050;ok[i]=ar>=4 and max(ww,hh)<(90 if low else 46) and ar<(2600 if low else 900)
    q=ok[lab].astype(np.uint8);q[1500:2060,260:620]=0;q=cv2.dilate(q,np.ones((9,9)));c=cv2.inpaint(c,q*255,6,cv2.INPAINT_TELEA)
# a little calmer skin: the middle scale is softened, pores stay
f=c.astype(np.float32);sm=cv2.GaussianBlur(f,(0,0),3);md=cv2.bilateralFilter(sm,0,26,14);sk=cv2.GaussianBlur((cv2.erode(skin,np.ones((9,9)))).astype(np.float32),(0,0),9)[...,None];f=f+(md-sm)*.75*sk;yy=np.clip((np.arange(f.shape[0],dtype=np.float32)-1950)/250,0,1)[:,None,None];wd=cv2.bilateralFilter(cv2.GaussianBlur(f,(0,0),5),0,34,24);g_=np.random.default_rng(2).normal(0,1,f.shape[:2]).astype(np.float32);g_=cv2.GaussianBlur(g_,(0,0),1.2);g_/=g_.std();f=f+(wd+g_[...,None]*2.6-f)*.86*sk*yy;b=f.clip(0,255)
A1,Ra=put(a,(2458,1168),238,-58,(128,108),18,1.12,[(2458,1170,100,92,20),(2392,1245,46,30,-40),(2480,1090,34,34,0)])
B1,Rb=put(b,(1000-712+150,1750+282),196,-6,(74,118),12,1.12,[(435,2030,52,72,0),(392,2005,30,40,0),(500,2038,40,34,0)])

def grade(I,eyes,r):
    I=I.clip(0,255);H,W=I.shape[:2];Y,X=np.mgrid[0:H,0:W].astype(np.float32);L=I.mean(2);sat=I.max(2)-I.min(2)
    # the grey of the studio behind it goes to black; skin and eyes are left as they are
    w=np.clip(1-sat/34,0,1)*np.clip((95-L)/50,0,1);w=cv2.GaussianBlur(w,(0,0),2);O=np.clip((L-13)/242,0,1)*255;I=I*(1-w[...,None])+I*(O/(L+1e-3))[...,None]*w[...,None]
    o=np.zeros((H,W),np.float32)
    for x,y in eyes:o=np.maximum(o,np.clip((1-((X-x)/r)**2-((Y-y)/(r*.9))**2)*5,0,1))
    m=(o*np.clip((L-40)/60,0,1)*np.clip((226-L)/30,0,1))[...,None];g=L[...,None];E=(g+(I-g)*1.6)*np.float32([.84,1.0,1.03]);I=I*(1-m)+E*m
    return I
def edge(I,ey):
    H,W=I.shape[:2];Y,X=np.mgrid[0:H,0:W].astype(np.float32);d=np.hypot((X/W-.5)/.62,(Y/H-.52)/.66);return I*(1-.62*np.clip((d-.62)/.5,0,1)**1.5)[...,None]
A1=grade(A1,[(1045,335),(2025,335)],150);H,W=A1.shape[:2];Y,X=np.mgrid[0:H,0:W].astype(np.float32);k=np.clip((np.abs(X/W-.5)-.33)/.12,0,1)*np.clip((.42-Y/H)/.14,0,1);sa=A1.max(2)-A1.min(2);k=k*np.clip(1-sa/60,0,1);A1=A1*(1-.93*cv2.GaussianBlur(k,(0,0),14))[...,None]
A1=edge(A1,0);B1=edge(grade(B1,[(435,855),(1333,855)],140),0)
np.savez('R.npz',a=Ra,b=Rb);cv2.imwrite('A.png',A1.clip(0,255).astype(np.uint8));cv2.imwrite('B.png',B1.clip(0,255).astype(np.uint8))
