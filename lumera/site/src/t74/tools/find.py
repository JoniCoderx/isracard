import cv2,numpy as np
P='/home/user/isracard/lumera/site/public/p74/'
ST=dict(tria=[('e',(1221,2843),(232,232),0),('p',[(1735,2540),(2330,2260),(2480,2300),(2570,2620),(2500,2720),(1960,2920),(1840,2860),(1760,2640)]),('p',[(2820,2230),(2960,2110),(3100,2115),(3392,2200),(3330,2300),(3200,2420),(3050,2530),(2900,2500),(2815,2350)])],
 sillage=[('p',[(1030,2760),(1250,2760),(1500,2930),(1850,3080),(1900,3190),(1700,3230),(1250,3060)]),('p',[(1990,3060),(2080,2880),(2200,2780),(2360,2760),(2400,2830),(2330,2960),(2200,3080),(2060,3110)])],icon=[],eclipse=[])
def core(k,s):
    m=np.zeros(s,np.uint8)
    for t in ST[k]:
        if t[0]=='e':cv2.ellipse(m,t[1],t[2],t[3],0,360,1,-1)
        else:cv2.fillPoly(m,[np.int32(t[1])],1)
    return m
if __name__=='__main__':
    for k in('tria','sillage','eclipse'):
        i=cv2.imread(P+k+'-p.webp',-1);c=cv2.GaussianBlur(i[...,:3],(3,3),0).astype(int);a=i[...,3]
        w=((c.min(2)>178)&(c.max(2)-c.min(2)<17)&(a>120)).astype(np.uint8);w&=1-core(k,w.shape);w=cv2.morphologyEx(w,cv2.MORPH_OPEN,np.ones((3,3)))
        n,l,s,ce=cv2.connectedComponentsWithStats(w,connectivity=4);L=[j for j in range(1,n) if s[j,4]>50];L.sort(key=lambda j:-s[j,4]);print(k,len(L),[(int(s[j,4]),[int(v) for v in ce[j]]) for j in L[:45]])
        r=[]
        for j in L[:40]:
            x,y=[int(v) for v in ce[j]];x0,y0=max(0,min(3972-120,x-60)),max(0,min(3972-120,y-60));t=cv2.imread(f'fx/{k}.png')[y0:y0+120,x0:x0+120].copy();q=(l[y0:y0+120,x0:x0+120]==j).astype(np.uint8);t=cv2.resize(t,(240,240),interpolation=cv2.INTER_NEAREST);cs,_=cv2.findContours(cv2.resize(q,(240,240),interpolation=cv2.INTER_NEAREST),0,1);cv2.drawContours(t,cs,-1,(0,255,0),1);cv2.putText(t,f'{x},{y}',(4,14),0,.45,(255,255,0),1);r.append(t)
        r+=[np.zeros((240,240,3),np.uint8)]*(-len(r)%10)
        cv2.imwrite(f'fx/find-{k}.jpg',np.vstack([np.hstack(r[z:z+10]) for z in range(0,len(r),10)]))
