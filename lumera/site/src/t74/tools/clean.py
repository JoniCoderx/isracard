# what was left of the white studio inside the pieces' openings is taken out; pale metal is given its gold back
import cv2,numpy as np,sys
sys.path.insert(0,'fx');import find
G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
def poly(s,p,f=.8):
    m=np.zeros(s,np.uint8);cv2.fillPoly(m,[np.int32(np.float32(p)*16)],255,cv2.LINE_AA,4);return G(m,f)/255
def white(c,lo=165,hi=205,ch=26):return np.clip((c.min(2)-lo)/(hi-lo),0,1)*np.clip((ch+10-(c.max(2)-c.min(2)))/10,0,1)
CUT=dict(icon=[('P',[(2120,2679),(2138,2697),(2150,2709.5),(2160,2719.5),(2168.5,2728),(2171.5,2715),(2170.5,2700),(2166.5,2680),(2160.5,2661),(2154,2646),(2140,2650),(2125,2660)]),('P',[(2096,2651),(2110,2651),(2110,2672),(2104,2668),(2097,2662)])],
 tria=[('P',[(3291,2040),(3306,2038),(3303,2061),(3291,2061)]),('P',[(3327,2115),(3331,2112),(3343,2121),(3351.5,2138),(3354,2159),(3333.5,2157),(3297.6,2134),(3304,2128),(3317,2124)]),('S',829,2901,46),('S',891,2911,40),('S',585,2329,44)],
 sillage=[('S',2638,2750,44),('S',1639,2952,40),('S',2458,2832,40),('S',3417,1327,40)])
GOLD=dict(icon=[[(2160,2640),(2176,2680),(2183,2700),(2184,2722),(2200,2732),(2205,2738),(2172,2772),(2156,2764),(2168,2735),(2173,2712),(2170,2685),(2158,2650)],[(2154,2706),(2170,2726),(2166,2752),(2154,2752)],[(2200,2255),(2222,2262),(2218,2300),(2235,2305),(2222,2490),(2186,2480)]])
EDGE=('sillage','tria')
for n in('icon','tria','sillage'):
    i=cv2.imread(f'fx/orig/{n}-p.webp',-1).astype(np.float32);c=i[...,:3].copy();a=i[...,3]/255;s=a.shape;hole=np.zeros(s,np.float32)
    for t in CUT[n]:
        if t[0]=='P':hole=np.maximum(hole,poly(s,t[1]))
        else:
            _,x,y,r=t;w=c[y-r:y+r,x-r:x+r];W=white(G(w,.6));l=cv2.connectedComponents((W>.35).astype(np.uint8),connectivity=4)[1]
            k=l[r-3:r+4,r-3:r+4];k=np.bincount(k[k>0]).argmax();R=cv2.dilate((l==k).astype(np.uint8),np.ones((3,3),np.uint8),iterations=2);R=G(R,.9)
            hole[y-r:y+r,x-r:x+r]=np.maximum(hole[y-r:y+r,x-r:x+r],R);print(n,x,y,int((l==k).sum()))
    a2=a*(1-hole)
    # the metal beside a hole keeps no white of the studio on it
    m=((cv2.dilate((hole>.3).astype(np.uint8),np.ones((3,3)))>0)).astype(np.uint8);ys,xs=np.where(m>0)
    ncomp,lb,st,_=cv2.connectedComponentsWithStats(m)
    for j in range(1,ncomp):
        x,y,w,h=st[j,:4];x0,y0=x-14,y-14;q=slice(y0,y+h+14),slice(x0,x+w+14);c[q]=np.where((lb[q]==j)[...,None],cv2.inpaint(c[q].astype(np.uint8),(lb[q]==j).astype(np.uint8),4,cv2.INPAINT_TELEA),c[q])
    if n in GOLD:
        L=c.mean(2);sel=((c.max(2)-c.min(2))>38)&(a>.98);LUT=np.zeros((256,3),np.float32);v=L[sel].astype(int);
        for ch in range(3):
            su=np.bincount(v,c[...,ch][sel],256);ct=np.bincount(v,minlength=256);ok=ct>40;LUT[:,ch]=np.interp(np.arange(256),np.arange(256)[ok],su[ok]/ct[ok])
        LUT=cv2.GaussianBlur(LUT,(1,0) if 0 else (1,31),6)
        M=np.zeros(s,np.float32)
        for p in GOLD[n]:M=np.maximum(M,poly(s,p,2.2))
        M*=np.clip((34-(c.max(2)-c.min(2)))/14,0,1);M=G(M,1.);t=LUT[np.clip(L*.93,0,255).astype(int)];c=c*(1-M[...,None])+t*M[...,None]
    if n in EDGE:
        st_=cv2.dilate(find.core(n,s),np.ones((25,25)));solid=cv2.erode((a2>.97).astype(np.uint8),np.ones((3,3),np.uint8),iterations=4).astype(np.float32)
        rim=(a2>.01)&(solid<.5)&(st_==0);inn=G(c*solid[...,None],4.);d=G(solid,4.);inn/=np.maximum(d,1e-3)[...,None]
        ex=np.clip((c.min(2)-inn.min(2)-14)/40,0,1)*np.clip((inn.max(2)-inn.min(2)-(c.max(2)-c.min(2))-4)/16,0,1)*rim*(d>.02);ex=G(ex,.8)*rim
        c=c*(1-ex[...,None])+inn*ex[...,None];a2=np.where(st_>0,a2,np.clip((a2-.16)/.80,0,1));print(n,'rim',int((ex>.3).sum()))
    if n=='sillage':   # the long line of the metal runs without a step
        B=np.zeros(s,np.float32);B[2600:3240,800:3240]=1;B[2560:2700,2380:2560]=B[2560:2700,2380:2560];cv2.rectangle(B,(2990,2500),(3170,2640),0,-1);cv2.rectangle(B,(820,2500),(990,2640),0,-1)
        B*=1-cv2.dilate(find.core(n,s),np.ones((9,9)));B=G(B,7);g=G(a2,7.);sm_=np.clip((g-.5)*8.5+.5,0,1);solid=cv2.erode((a2>.97).astype(np.uint8),np.ones((3,3),np.uint8),iterations=6).astype(np.float32);d=G(solid,6.);inn=G(c*solid[...,None],6.)/np.maximum(d,1e-3)[...,None]
        gold=np.float32([112,166,196]);w=(1-np.clip(a2*1.5-.45,0,1))*B;c=c*(1-w[...,None])+gold*w[...,None];new=a2*(1-B)+sm_*B
        e=np.clip(1-G(cv2.erode(np.clip(new,0,1).astype(np.float32),np.ones((3,3)),iterations=2),1.3),0,1)*B*np.clip((c.mean(2)-120)/70,0,1);c=c*(1-.72*e[...,None])+gold*.72*e[...,None];a2=new
    o=np.dstack([c,a2*255]).clip(0,255).round().astype(np.uint8);cv2.imwrite(f'fx/new/{n}-p.png',o)
    al=o[...,3:]/255.;cv2.imwrite(f'fx/new/{n}.png',np.uint8(o[...,:3]*al+np.array([60,20,60])*(1-al)))
