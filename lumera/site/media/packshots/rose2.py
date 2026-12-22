"""White and yellow gold (and the site's own rose) from a ROSE-gold photo, by code only: no AI, no cost, nothing redrawn.
On neutral paper the metal says where it is by its own colour, so every pixel gives up exactly the rose it holds: reflections,
soft edges and the glow in the shadow change with the metal, stones and highlights stay. On skin the metal must be traced.
usage: python rose2.py <rose 2048> <out dir> <piece> <view> [masks file]   (needs opencv)"""
import sys,cv2,runpy,os,numpy as np
src,out,piece,view=sys.argv[1:5];V=runpy.run_path(sys.argv[5])["VIEWS"].get(f"{piece}-{view}",{}) if len(sys.argv)>5 else {}
T=runpy.run_path(os.path.dirname(os.path.abspath(__file__))+"/tones.py");LV=T["LV"]
im=cv2.imread(src)[...,::-1].astype(np.float32);N=im.shape[0];W3=np.array([.299,.587,.114],np.float32);g=im@W3
G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
# the rose of these photographs, by brightness, and the same metal's brightness as white gold
RL=[0,15,39,63,87,111,135,159,183,207,231,255]
RC=np.array([(0,0,0),(34,12,7),(72,29,17),(107,48,28),(138,70,45),(165,95,64),(188,118,85),(211,144,109),(230,168,132),(242,195,168),(253,224,205),(255,254,252)],np.float32)
curve=lambda x,xs,c:np.stack([np.interp(x,xs,[q[i] for q in c]) for i in range(3)],-1).astype(np.float32)
rose=curve(g,RL,RC);want=rose[...,0]-rose[...,2]
c=G(im[...,0]-im[...,2],1.1)
zone=np.ones((N,N),np.float32)
if "worn" in V:   # on skin: only inside the traced parts; a chain only where its links stand out from the skin
    m=np.zeros((N,N),np.uint8);P=lambda p:[np.round(np.array(p)*16).astype(np.int32)]
    for p in V["fill"]:cv2.fillPoly(m,P(p),255,cv2.LINE_AA,4)
    zone=G(m/255,.7);m[:]=0
    if V.get("snap"):sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from snap import snap;V["chain"]=[(w,snap(g,p)) for w,p in V["chain"]]
    for w,p in V.get("chain",[]):cv2.polylines(m,P(p),False,255,max(1,round(2*w)),cv2.LINE_AA,4)
    if "chain" in V:
        z=G(m/255,.8);w=G(1-z,9)+1e-4;d=g-G(g*(1-z),9)/w;zone=np.maximum(zone,z*np.clip((np.abs(d)-6)/16,0,1))
a=np.clip((c-5)/np.maximum(want*.92-5,6),0,1)
if "worn" not in V:   # light rose on the paper beside the metal is its shadow: it keeps only a breath of the gold
    core=cv2.dilate((a>.75).astype(np.uint8),np.ones((9,9))).astype(np.float32);a*=.45+.55*G(core,2)
L0=np.interp(g,[0,39,87,135,159,183,207,231,255],[0,42,99,160,190,214,232,245,255]).astype(np.float32)
A=a[...,None];Z=zone[...,None];rest=im-A*rose                 # what is not metal: paper, stone, light
rl=(rest@W3)[...,None];rest=rl+(rest-rl)*(0 if 'worn' in V else .3*(1-.8*A))
# worn photographs are lit warmly: the new metal stands in the same light
CAST={"wg":(1.045,1,.945),"yg":(1.10,.972,.82),"rg":(1.05,.97,.9)}
if "worn" in V:L0=np.minimum(L0*1.07,255)
def lit(m,x):
    if "worn" not in V:return x
    k=np.array(CAST[m],np.float32);k=k/(k@W3);return x*(1+(k-1)*(A if m!="wg" else .6+.4*A))
def save(m,x):cv2.imwrite(f"{out}/{piece}-{m}-{view}.png",(x+.5).clip(0,255).astype(np.uint8)[...,::-1])
save("wg",im*(1-Z)+Z*lit("wg",rest+A*L0[...,None]))
for m,t in T["TONES"].items():save(m,im*(1-Z)+Z*lit(m,rest+A*curve(L0,LV,t)))
