"""Yellow and rose gold (and a clean white) from a white-gold photograph whose metal and stones were traced (masks_duet2.py).
No AI, no cost, nothing redrawn. usage: python white2.py <2048 png> <out dir> <piece> <view> <masks file>"""
import sys,cv2,runpy,os,numpy as np
src,out,piece,view,mf=sys.argv[1:6];V=runpy.run_path(mf)["VIEWS"][f"{piece}-{view}"];T=runpy.run_path(os.path.dirname(os.path.abspath(__file__))+"/tones.py")
im=cv2.imread(src)[...,::-1].astype(np.float32);N=2048;W3=np.array([.299,.587,.114],np.float32);g=im@W3;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from snap import snap;worn="worn" in V
G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
def poly(ps,s=.8):
    m=np.zeros((N,N),np.uint8)
    for p in ps:cv2.fillPoly(m,[np.round(np.array(p)*16).astype(np.int32)],255,cv2.LINE_AA,4)
    return G(m/255,s)
def strokes(ps,soft=2):
    m=np.zeros((N,N),np.uint8)
    for w,p in ps:cv2.polylines(m,[np.round(np.array(p)*16).astype(np.int32)],False,255,round(2*w),cv2.LINE_AA,4)
    return G(m/255,soft)
if (worn or "snap" in V) and "chain" in V:V["chain"]=[(w,snap(g,p)) for w,p in V["chain"]]
st=poly(V["stones"]);fill=poly(V["out"])*(1-poly(V.get("holes",[])));fill=np.maximum(fill,strokes(V.get("lines",[]),.8));a=fill.copy()
if not worn:
    # the paper behind, shadow included, from what is surely not the piece
    z=np.maximum(cv2.dilate(fill,np.ones((25,25))),cv2.dilate(strokes(V.get("chain",[])),np.ones((9,9))));z=np.maximum(z,cv2.dilate(poly(V.get("auto",[])),np.ones((9,9))));k=(z<.02).astype(np.float32)
    B=np.zeros((N,N),np.float32);W=B.copy()
    for s,q in((9,1),(30,.02),(90,.0004),(200,1e-6)):w=G(k,s);B+=G(g*k,s)*q;W+=w*q
    B/=W+1e-12
    gx=np.hypot(cv2.Sobel(G(g,1),5,1,0),cv2.Sobel(G(g,1),5,0,1));sh=cv2.morphologyEx((gx>V.get("sharp",55)).astype(np.uint8),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(V.get("close",9),)*2));sh=G(cv2.erode(sh,np.ones((3,3))),.8)
    dk=np.clip((B-G(g,.6)-V.get("dlo",38))/20,0,1);q=np.maximum(sh,dk)
    zone=np.maximum(strokes(V.get("chain",[])),poly(V.get("auto",[])));a=np.maximum(a,zone*q)
else:
    c=G(im[...,0]-im[...,2],.9);z=strokes(V.get("chain",[]));far=G(1-z,12)+1e-3;sk=G(c*(1-z),12)/far;gs=G(g*(1-z),12)/far
    q=np.clip((sk-c-9)/20,0,1)+np.clip((np.abs(G(g,.6)-gs)-15)/20,0,1);a=np.maximum(a,z*np.clip(q,0,1))
a=np.clip(a*(1-st),0,1);A=a[...,None]
L0=np.clip(g/255*V.get("gain",1.03),0,1);L=np.interp(L0,*T["LIFT"]).astype(np.float32);L=L0+(L-L0)*.9
base=g[...,None]+(im-g[...,None])*(1 if worn else .3)
if worn:base=base*(1-st[...,None])+st[...,None]*(g[...,None]+(im-g[...,None])*.35)
CAST={"wg":(1.03,1,.965),"yg":(1.08,.98,.85),"rg":(1.05,.97,.9)} if worn else {}
def save(m,t):
    if m in CAST:k=np.array(CAST[m],np.float32);t=t*(1+(k/(k@W3)-1))
    x=base
    if m!="wg":   # the stones take a breath of the metal beside them
        k=t/(np.maximum(t@W3,1)[...,None]);b=np.array(T["TONES"][m][6],np.float32);b/=b@W3;gl=(G(a,7)*st*.35*np.clip(1.25-L,0,1))[...,None];x=base*(1+(b-1)*gl)
    r=x*(1-A)+t*A
    cv2.imwrite(f"{out}/{piece}-{m}-{view}.png",(r+.5).clip(0,255).astype(np.uint8)[...,::-1])
save("wg",(L*255)[...,None]*np.ones(3,np.float32))
for m,t in T["TONES"].items():save(m,np.stack([np.interp(L*255,T["LV"],[q[i] for q in t]) for i in range(3)],-1).astype(np.float32))
cv2.imwrite(f"{out}/{piece}-mask-{view}.png",np.dstack([st*255,a*255,a*255]).astype(np.uint8))
