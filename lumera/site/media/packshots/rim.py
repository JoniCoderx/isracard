"""The thin grey line that ran along the edge of the yellow and rose metal (the old masks were two pixels short) takes the gold.
usage: python rim.py <folder with the 1254 pictures before this pass> <public/p73/g>"""
import sys,os,glob,cv2,numpy as np,concurrent.futures as F
import worn_fix as W;from worn_fix import G,EL,rd,put,LV,TONES
IN=sys.argv[1]
def job(k):
    i,v=k;w=rd(f"{IN}/{i}-w-{v}-1254.webp");L=w@np.array([.114,.587,.299],np.float32);out=[]
    for g in "yr":
        a=rd(f"{IN}/{i}-{g}-{v}-1254.webp");c=a[...,2]-a[...,0];want=np.interp(L,LV,[t[0]-t[2] for t in TONES[g+"g"]]);gold=((c>.45*want)&(c>12)).astype(np.uint8);gold=cv2.morphologyEx(gold,cv2.MORPH_OPEN,EL(3))
        paper=cv2.morphologyEx((L>236).astype(np.uint8),cv2.MORPH_OPEN,EL(9));hf=G(np.abs(L-G(L,2))*(1-cv2.dilate(gold,EL(5))),3)
        r=cv2.dilate(gold,EL(9))*(1-gold)*cv2.dilate(paper,EL(13));m=G(r,.7)*np.clip((236-L)/14,0,1)*np.clip((7-hf)/3,0,1)*(1-np.clip(c/np.maximum(want*.8,8),0,1));m=np.clip(m*1.25,0,1)[...,None]
        t=np.stack([np.interp(L,LV,[q[j] for q in TONES[g+"g"]]) for j in(2,1,0)],-1);put(a*(1-m)+t*m,f"{i}-{g}-{v}");out.append(int((m>.5).sum()))
    return i,v,out
if __name__=="__main__":
    with F.ProcessPoolExecutor(4) as e:print(*e.map(job,[tuple(os.path.basename(f)[:-10].rsplit("-w-",1)) for f in sorted(glob.glob(IN+"/*-w-*"))]))
