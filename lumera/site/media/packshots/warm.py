"""Worn photographs made before rose2.py: yellow gold leaned to green and white gold to blue on warm skin. The metal (found as the
part that changes between white and yellow) takes the light of the photograph; skin, cloth and stones are not touched.
usage: python warm.py <scratch dir> <public/p73/g> [ids]"""
import sys,os,cv2,subprocess,numpy as np,concurrent.futures as F
S,OUT=sys.argv[1:3];H=os.path.dirname(os.path.abspath(__file__));sys.argv[1:]=[S,OUT];sys.path.insert(0,H);sys.dont_write_bytecode=True
IDS=("arc","aura","blush","cadence","dbangle","duet","icon","icon-plain","moment","muse","promise","soul","vow")
K=dict(y=(1.075,.978,.84),w=(1.035,1,.95),r=(1.03,.98,.94))   # r, g, b
G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
def job(i):
    from mains import src
    I={c:src(i,c+"g","worn") for c in "wyr"};w,y=I["w"],I["y"];c=((y[...,2]-y[...,0])-(w[...,2]-w[...,0]))/(y.mean(2)+18);a=np.clip((G(c,1)-.05)/.17,0,1)[...,None]
    e=[]
    for m,im in I.items():
        k=np.array(K[m][::-1],np.float32);k=k/(k@np.array([.114,.587,.299],np.float32));o=im*(1+(k-1)*a)
        old=cv2.imdecode(np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f"{OUT}/{i}-{m}-worn-900.webp","-f","image2pipe","-c:v","png","-"],capture_output=True).stdout,np.uint8),1).astype(np.float32);e.append(np.abs(cv2.resize(im,(900,900),interpolation=3)-old).mean())
        if e[-1]>4:continue
        for z in (640,900,1254):
            q=cv2.resize(o,(z,z),interpolation=cv2.INTER_AREA);b=G(q,.7);q=(q+(q-b)*.35).clip(0,255).astype(np.uint8);subprocess.run(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","bgr24","-s",f"{z}x{z}","-i","-","-c:v","libwebp","-quality","90",f"{OUT}/{i}-{m}-worn-{z}.webp"],input=q.tobytes(),check=True)
    return i,[round(float(x),2) for x in e]
if __name__=="__main__":
    with F.ProcessPoolExecutor(4) as e:print(*e.map(job,IDS),sep="\n")
