"""ÉCLIPSE for the site: rose photographs (eclipse/) -> three golds (paper.py; rose2.py on skin) -> one size per kind of view ->
public/p73/g. The main photographs and the set picture: mains.py. usage: python eclipse_site.py <scratch dir> <public/p73/g>"""
import sys,os,cv2,subprocess,numpy as np,concurrent.futures as F
S,OUT=sys.argv[1:3];only=sys.argv[3:];H=os.path.dirname(os.path.abspath(__file__));W=S+"/sil";N=2048;O=H+"/eclipse/original/eclipse-rg-"
# piece, view on the site: photograph, how it is worked, how much of the frame it fills (0: mains.py, None: as it is, a tuple: crop)
V=[("eclipse","34","34","s",0),("eclipse","top","top","s",.56),("eclipse","side","side","s",.5),("eclipse","macro","macro","1s",None),("eclipse","worn","","",(420,560,1300)),
("ebrac","34","bracelet-34","s",0),("ebrac","macro","bracelet-macro","1s",None),("ebrac","worn","bracelet-","",(400,330,1200)),
("eear","front","earrings-front","s",0),("eear","34",None,"s",.6),("eear","side","earrings-side","s",.5),("eear","macro","earrings-macro","1s",None),("eear","worn","earrings-","",(500,520,1050)),
("eneck","front","necklace-front","s",0),("eneck","full","necklace-full","s",None),("eneck","macro","necklace-macro","1s",None),("eneck","angle","necklace-side","s",None),("eneck","worn","necklace-","",(420,430,1250))]
def job(j):
    p,v,f,how,c=j
    if v=="worn":subprocess.run([sys.executable,H+"/rose2.py",f"{H}/eclipse/eclipse-rg-{f}worn-lightbg-2048.png",W,p,v,H+"/masks_eclipse.py"],check=True)
    else:subprocess.run([sys.executable,H+"/paper.py",O+f+".jpg" if f else H+"/eclipse/eclipse-rg-earrings-34-2048.jpg",W,p,v,how],check=True)   # the pair as mirrored by the other session
    if c==0:return
    I={m:cv2.imread(f"{W}/{p}-{m}-{v}.png").astype(np.float32) for m in("wg","yg","rg")}
    if isinstance(c,float):y,x=np.where(np.abs(I["yg"]-246).max(2)>60);q=c*N/max(np.ptp(x),np.ptp(y));M=np.array([[q,0,N/2-q*(x.min()+x.max())/2],[0,q,N*.49-q*(y.min()+y.max())/2]])
    for m,a in I.items():
        if isinstance(c,float):a=cv2.warpAffine(a,M,(N,N),flags=cv2.INTER_CUBIC,borderValue=(246,)*3)
        elif c:x,y,s=c;a=a[y:y+s,x:x+s]
        for z in(640,900,1254):b=cv2.resize(a.clip(0,255),(z,z),interpolation=cv2.INTER_AREA if len(a)>z else cv2.INTER_CUBIC).clip(0,255).astype(np.uint8);subprocess.run(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","bgr24","-s",f"{z}x{z}","-i","-","-c:v","libwebp","-quality","90",f"{OUT}/{p}-{m[0]}-{v}-{z}.webp"],input=b.tobytes(),check=True)
if __name__=="__main__":
    os.makedirs(W,exist_ok=True)
    with F.ProcessPoolExecutor(4) as e:list(e.map(job,[j for j in V if not only or f"{j[0]}-{j[1]}" in only]))
