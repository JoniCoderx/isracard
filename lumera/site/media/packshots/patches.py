"""Places where the old masks had left white metal in the yellow and rose pictures: half the links of DUET's necklace close up, and
the back wall of CADENCE from the side. usage: python patches.py <scratch dir> <public/p73/g>"""
import sys,os,cv2,subprocess,numpy as np
S,OUT=sys.argv[1:3];H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H);from tones import LV,TONES;from mains import src
G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s);EL=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
tone=lambda L,m:np.stack([np.interp(L,LV,[q[i] for q in TONES[m]]) for i in(2,1,0)],-1).astype(np.float32)
def put(o,n):
    for z in(640,900,1254):
        b=cv2.resize(o.clip(0,255),(z,z),interpolation=cv2.INTER_AREA).astype(np.uint8);subprocess.run(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","bgr24","-s",f"{z}x{z}","-i","-","-c:v","libwebp","-quality","90",f"{OUT}/{n}-{z}.webp"],input=b.tobytes(),check=True)
if __name__=="__main__":
    w=src("dneck","wg","macro");L=w.mean(2);z=np.zeros(L.shape,np.uint8)
    for q in([(1700,960),(1722,944),(1785,809),(1857,674),(1930,540),(2060,320)],[(370,790),(300,560),(240,330),(170,-20)]):cv2.polylines(z,[np.array(q,np.int32)],False,1,150)
    p=(L>236).astype(np.float32);bg=G(L*p,25)/(G(p,25)+1e-3);m=((bg-L>9)&(z>0)).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,EL(9));n,l,st,_=cv2.connectedComponentsWithStats(m);m=((st[:,4]>250)[l]&(l>0)).astype(np.uint8);a=G(m,1.1)[...,None]
    for c in("yg","rg"):o=src("dneck",c,"macro");put(o*(1-a)+tone(L,c)*a,f"dneck-{c[0]}-macro")
    w=src("cadence","wg","side");L=w.mean(2);y=src("cadence","yg","side");a0=np.clip((y[...,2]-y[...,0])/np.maximum(np.interp(L,LV,[t[0]-t[2] for t in TONES["yg"]])*.8,6),0,1)
    ys,xs=np.where(G(a0,2)>.4);cx,x0,x1=(xs.min()+xs.max())/2,xs.min(),xs.max();Y,X=np.mgrid[0:2048,0:2048];top=ys.min()
    back=np.clip(((ys.min()+(ys.max()-ys.min())*.5)-Y)/60+.5,0,1)   # the far half of the bracelet
    ob=G(cv2.morphologyEx((246-L>7).astype(np.uint8),cv2.MORPH_OPEN,EL(5)),1);glass=np.clip((L-212)/18,0,1)
    a=np.clip(G(a0,22)*2.8-.3,0,1)*back*ob*(1-.8*glass);a=(a*(1-a0))[...,None]
    for c in("yg","rg"):o=src("cadence",c,"side");put(o*(1-a)+tone(L,c)*a,f"cadence-{c[0]}-side")
