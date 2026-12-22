"""Worn photographs, last pass: silver left in the yellow and rose pictures (the rails and claws of CADENCE, BLUSH's pavé and band,
the ends of ICON's earring and ARC), and white gold that leaned to blue on warm skin. Only colour changes, never light or shape.
usage: python worn_fix.py <folder with the 1254 pictures before this pass> <public/p73/g>"""
import sys,os,cv2,glob,subprocess,numpy as np,concurrent.futures as F
IN,OUT=sys.argv[1:3];H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H);from tones import LV,TONES
G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s);EL=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n));Q=1254/2048
rd=lambda f:cv2.imdecode(np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-f","image2pipe","-c:v","png","-"],capture_output=True).stdout,np.uint8),1).astype(np.float32)
BOX=dict(cadence=(885,1220,1400,1625),blush=(838,785,1110,1015),aura=(1028,705,1240,945),arc=(1178,1078,1235,1135))   # where the piece lies, in 2048ths
CAST=dict(y=(1.08,.975,.84),r=(1.04,.975,.92))
def put(o,n):
    for z in(640,900,1254):
        b=cv2.resize(o.clip(0,255),(z,z),interpolation=cv2.INTER_AREA).astype(np.uint8);subprocess.run(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","bgr24","-s",f"{z}x{z}","-i","-","-c:v","libwebp","-quality","93",f"{OUT}/{n}-{z}.webp"],input=b.tobytes(),check=True)
def job(k):
    i,v=k;I={m:rd(f"{IN}/{i}-{m}-{v}-1254.webp") for m in "wyr"};w=I["w"];L=w@np.array([.114,.587,.299],np.float32);d=np.abs(w-I["y"]).max(2)
    m=np.clip((G(d,.7)-5)/8,0,1);cold=np.clip((w[...,0]-w[...,2]*.985)/6,0,1);a=(G(m*cold,.6))[...,None];o=w*(1-a)+np.stack([L*.955,L,L*1.025],-1)*a;put(o,f"{i}-w-{v}")
    if i not in BOX or v!="worn":return i,round(float(a.max()),2)
    x0,y0,x1,y1=[int(q*Q) for q in BOX[i]];z=np.zeros(L.shape,np.float32);z[y0:y1,x0:x1]=1
    c=w[...,2]-w[...,0];neu=np.clip((np.maximum(34,L*.13)-c)/10,0,1)*np.clip((L-48)/20,0,1)*z   # neither skin nor pink stone
    ob=(neu>.5).astype(np.uint8);near=cv2.dilate((d>12).astype(np.uint8),EL(15));n,l,st,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(ob,cv2.MORPH_CLOSE,EL(3)));ok=np.zeros(n,bool);ok[np.unique(l[(near>0)&(ob>0)])]=1;ok[0]=0;ob=ok[l].astype(np.uint8)
    edge=ob-cv2.erode(cv2.morphologyEx(ob,cv2.MORPH_CLOSE,EL(5)),EL(5 if i=="cadence" else 3)).clip(0,1);edge=(edge==1)
    k_=np.maximum(G(edge,.8),np.clip((178-L)/50,0,1))*neu*G(ob,.6)
    if i=="blush":hx=slice(int(912*Q),int(955*Q)),slice(int(838*Q),int(858*Q));k_[hx]=np.maximum(k_[hx],neu[hx])
    for g in "yr":
        t=np.stack([np.interp(L,LV,[p[j] for p in TONES[g+"g"]]) for j in(2,1,0)],-1);f=np.array(CAST[g][::-1],np.float32);f/=f@np.array([.114,.587,.299],np.float32);t=t*f
        have=np.clip((G(np.abs(I[g]-w).max(2),.7)-10)/14,0,1);a=(np.clip(k_,0,1)*(1-have))[...,None];put(I[g]*(1-a)+t*a,f"{i}-{g}-worn")
    return i,"gold added",int((k_>.5).sum())
if __name__=="__main__":
    K=[tuple(os.path.basename(f)[:-10].rsplit("-w-",1)) for f in sorted(glob.glob(IN+"/*-w-*-1254.webp"))]
    with F.ProcessPoolExecutor(4) as e:print(*e.map(job,K))
