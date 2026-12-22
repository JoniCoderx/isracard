"""The added views of 22 Dec 2026 (the owner's free generations): originals2/ -> one frame each on the house paper -> three golds ->
public/p73/g. usage: python views2.py <work dir> <public/p73/g>"""
import sys,cv2,subprocess,os,numpy as np,concurrent.futures as F
W,OUT=sys.argv[1:3];H=os.path.dirname(os.path.abspath(__file__));os.makedirs(W,exist_ok=True)
# id, view: file, how it is coloured, crop in 620ths of the photograph (x,y,size) or how much of the frame the piece fills
J=[("tbangle","stand","tria-bracelet-stand","rose",.74),("tbangle","side","tria-bracelet-side","rose",.66),("dbangle","stand","duet-bracelet-stand","rose",.74),("dbangle","side","duet-bracelet-side","rose",.66),("tneck","angle","tria-necklace-angle","rose",(40,60,560)),("tneck","flat","tria-necklace-flat","rose",(105,90,430)),
("tneck","close","tria-necklace-close","skin",(115,135,440)),("dneck","angle","duet-necklace-angle","white",(0,0,620)),("dneck","full","duet-necklace-full","white",(95,165,430)),("dneck","close","duet-necklace-close","white",(90,150,430)),
("dear","34","duet-earrings-34","white",(38,48,540)),("dear","side","duet-earrings-side","white",(50,40,540)),("dear","worn","duet-earrings-close","white",(95,190,360))]
def flat(im,how):   # the soft mask is worked out small (it is soft), the picture itself is touched only on the paper
    bg=np.median(np.concatenate([im[:90].reshape(-1,3),im[-90:].reshape(-1,3)]),0);d=np.abs(im-bg).max(2);t=cv2.resize(d,(1024,1024),interpolation=cv2.INTER_AREA)
    e=np.clip((cv2.GaussianBlur(t,(0,0),2.5)-5)/9,0,1);e=e*e*(3-2*e);m=cv2.dilate((cv2.resize(d,(512,512),interpolation=cv2.INTER_AREA)>40).astype(np.float32),np.ones((31,31)));e*=cv2.resize(cv2.GaussianBlur(m,(0,0),6),(1024,1024));e=cv2.resize(e,im.shape[1::-1])
    return (bg+(im-bg)*e[...,None])*(246/bg),d
def job(j):
    p,v,f,how,c=j;im=cv2.imread(f"{H}/originals2/{f}.jpg").astype(np.float32);N=2048
    if how=="rose":im,d=flat(im,how)
    if f=="duet-bracelet-stand":h=im.shape[0];im=246+(im-246)*(1-np.clip((np.arange(h)/h-.86)/.13,0,1)**1.3)[:,None,None]   # its shadow ran out of the photograph
    if isinstance(c,tuple):
        q=im.shape[0]/620;x,y,s=c;o=cv2.resize(im[round(y*q):round((y+s)*q),round(x*q):round((x+s)*q)],(N,N),interpolation=cv2.INTER_AREA)
    else:
        y,x=np.where(d>55);s=max(np.ptp(x),np.ptp(y))/c;cx,cy=(x.min()+x.max())/2,(y.min()+y.max())/2+s*.02;q=N/s;o=cv2.warpAffine(cv2.GaussianBlur(im,(0,0),max(.01,.45*(1/q-1)+.01)),np.array([[q,0,N/2-cx*q],[0,q,N/2-cy*q]]),(N,N),flags=cv2.INTER_CUBIC,borderValue=(246,)*3)
    if f=="tria-necklace-angle":cv2.fillPoly(o,[np.array(NUB,np.int32)],(246,)*3) if NUB else 0
    r=f"{W}/in-{p}-{v}.png";cv2.imwrite(r,o.clip(0,255).astype(np.uint8));n="tria2necklace" if how=="skin" else p
    subprocess.run([sys.executable,H+("/white2.py" if how=="white" else "/rose2.py"),r,W,n,v,H+("/masks_duet2.py" if how=="white" else "/masks_tria.py")],check=True)
    for m in ("wg","yg","rg"):
        a=cv2.imread(f"{W}/{n}-{m}-{v}.png")
        if how=="white" and v not in("close","worn"):a=flat(a.astype(np.float32),how)[0].clip(0,255).astype(np.uint8)
        cv2.imwrite(f"{W}/out-{p}-{m}-{v}.png",a)
        for w in (640,900,1254):
            b=cv2.resize(a,(w,w),interpolation=cv2.INTER_AREA);subprocess.run(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","bgr24","-s",f"{w}x{w}","-i","-","-c:v","libwebp","-quality","90",f"{OUT}/{p}-{m[0]}-{v}-{w}.webp"],input=b.tobytes(),check=True)
NUB=[(236,934),(265,934),(262,942),(255,960),(249,980),(245,1003),(236,1003)]   # half a loop that belongs to nothing
if __name__=="__main__":
    only=sys.argv[3:]
    with F.ProcessPoolExecutor(4) as e:list(e.map(job,[j for j in J if not only or f"{j[0]}-{j[1]}" in only]))
