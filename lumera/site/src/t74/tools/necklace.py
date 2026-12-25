# the necklace of the photograph, taken apart for the hand to play with: two chains laid straight, and the pendant
import numpy as np, cv2
from PIL import Image
P='/home/user/isracard/lumera/site/public/p74/'
im=np.asarray(Image.open(P+'z/dneck-w-front.webp').convert('RGB')).astype('f4');Z=2.0  # 2508 / 1254
E={'l':(425.,668.33),'r':(831.67,695.)}
box={'l':(1.595,0,35.088,55.821),'r':(63.796,0,36.204,58.214)}
HWID=25 # half width kept, in units
for k in 'lr':
    a=np.asarray(Image.open(P+f'f/sw-{k}.webp').convert('RGBA'))[...,3].astype('f4')/255;h,w=a.shape;x0,y0,bw,bh=box[k];sx=bw*12.54/w;sy=bh*12.54/h
    ys,xs=[],[]
    for r in range(10,h-120,8):
        m=a[r-6:r+7].sum(0);m[m<3]=0
        if m.sum()>20: xs.append((m*np.arange(w)).sum()/m.sum()*sx+x0*12.54);ys.append(r*sy+y0*12.54)
    xs=np.array(xs);ys=np.array(ys);ex,ey=E[k];wt=np.ones_like(xs)
    c=np.polyfit(np.append(ys,[ey]*40),np.append(xs,[ex]*40),3);res=np.abs(np.polyval(c,ys)-xs);print(k,'residual',res.mean().round(2),res.max().round(2),'top x',np.polyval(c,0).round(1))
    # walk up from the pendant's end
    dr=(np.polyval(c,ey)-np.polyval(c,ey-30))/30;Y=np.append(np.linspace(ey+11,ey,60,endpoint=False),np.linspace(ey,0,4000));X=np.where(Y>ey,ex+(Y-ey)*dr,np.polyval(c,np.minimum(Y,ey)));s=np.append(0,np.cumsum(np.hypot(np.diff(X),np.diff(Y))));L=s[-1];n=int(L*2)
    si=(np.arange(n)+.5)/2;Xi=np.interp(si,s,X);Yi=np.interp(si,s,Y);tx=np.gradient(Xi);ty=np.gradient(Yi);l=np.hypot(tx,ty);tx/=l;ty/=l
    u=(np.arange(HWID*4)+.5)/2-HWID  # across; positive = to the right when the chain is seen hanging with its end down
    mx=(Xi[:,None]+(-ty)[:,None]*u[None])*Z-.5;my=(Yi[:,None]+tx[:,None]*u[None])*Z-.5
    st=cv2.remap(im,mx.astype('f4'),my.astype('f4'),cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REPLICATE)
    st=st[::-1] # top of the picture = far end
    np.save(k+'.npy',st);print(k,'length',L,st.shape,'end at',np.hypot(11,11*dr));CL=globals().setdefault('CL',{});CL[k]=(np.hypot(11,11*dr),[(round(float(np.polyval(c,y)),2),round(float(y),2)) for y in np.linspace(ey,0,18)])
    Image.fromarray(np.clip(st,0,255).astype('u1')).rotate(90,expand=True).save(k+'.png')
o=Image.new('RGB',(1640,230),'red');o.paste(Image.open('l.png'),(0,0));o.paste(Image.open('r.png'),(0,115));o.save('t.png')
from scipy.ndimage import gaussian_filter as gf, maximum_filter1d, uniform_filter1d
EXT=16; BG=246.
def rgba(col,al): return Image.fromarray(np.dstack([np.clip(col,0,255),np.clip(al,0,1)*255+.5]).astype('u1'),'RGBA')
meta={}
for k in 'lr':
    ex,ey=E[k];st=np.load(k+'.npy')
    # a little further, past the ring it hangs in
    a=np.asarray(Image.open(P+f'f/sw-{k}.webp').convert('RGBA'))
    n=st.shape[0];top=st
    lum=st.mean(2);sm=gf(lum,(9,9));e=np.abs(lum-gf(lum,5))>9;m=e.shape[1]//2;lo=np.full(n,0.);hi=np.full(n,0.)
    for i in range(n):
        w=np.where(e[i,m-24:m+25])[0]
        lo[i],hi[i]=(w.min()-24,w.max()-24) if len(w) else (-12,12)
    lo=-uniform_filter1d(maximum_filter1d(np.clip(-lo,10,23),15),9)-1.5;hi=uniform_filter1d(maximum_filter1d(np.clip(hi,10,23),15),9)+1.5
    u=np.arange(e.shape[1])-m+.5;al=np.clip((u[None]-lo[:,None])/1.6+.5,0,1)*np.clip((hi[:,None]-u[None])/1.6+.5,0,1)
    sh=np.clip((BG-gf(lum,(3,3))-1.5)/BG,0,1)*np.clip((HWID*2-np.abs(u))/16,0,1)[None]
    A=al+(1-al)*sh;C=st*(al/np.maximum(A,1e-4))[...,None]+np.array([26,24,22])*(((1-al)*sh)/np.maximum(A,1e-4))[...,None]
    im_=rgba(C,A);im_.save(k+'s.png')
    # its own rhythm, for the length that comes from behind the neck
    f=lum[:900]-lum[:900].mean();f=f.reshape(900,-1);best=max(range(70,120),key=lambda d:(f[:-d]*f[d:]).mean()/np.sqrt((f[:-d]**2).mean()*(f[d:]**2).mean()));print(k,'period',best,'px')
    c5=min(range(best*5-12,best*5+13),key=lambda d:np.abs(st[:60]-st[d:d+60]).mean());print('five',c5,np.abs(st[:60]-st[c5:c5+60]).mean());meta[k]=(n/2,c5/2)
# the pendant
def ell(cx,cy,rx,ry): return [(cx+rx*np.cos(t),cy+ry*np.sin(t)) for t in np.linspace(0,2*np.pi,72,endpoint=False)]
B=[(906,1410),(912,1386),(926,1376),(943,1373),(960,1376),(975,1385),(988,1396),(1000,1398),(1015,1395),(1035,1395),(1060,1398),(1090,1405),(1120,1415),(1150,1429),(1180,1444),(1205,1457),(1212,1454),(1230,1456),(1250,1464),(1270,1474),(1281,1483),(1281,1491),(1274,1505),(1262,1520),(1247,1533),(1243,1543),(1250,1553),(1262,1549),(1272,1547),(1279,1548),(1285,1541),(1310,1520),(1340,1499),(1370,1480),(1400,1463),(1425,1450),(1450,1440),(1470,1434),(1495,1433),(1512,1434),(1525,1424),(1540,1416),(1553,1411),(1567,1410),(1578,1413),(1588,1424),(1595,1440),(1600,1458),(1606,1476),(1613,1490),(1622,1512),(1627,1535),(1627,1560),(1624,1585),(1616,1608),(1607,1627),(1611,1645),(1614,1660),(1611,1675),(1602,1690),(1590,1697),(1575,1696),(1560,1688),(1549,1676),(1530,1672),(1505,1678),(1470,1678),(1440,1675),(1410,1669),(1380,1661),(1350,1651),(1320,1641),(1290,1631),(1286,1635),(1278,1640),(1266,1640),(1248,1634),(1228,1625),(1212,1614),(1205,1604),(1206,1596),(1215,1584),(1228,1569),(1235,1563),(1222,1556),(1208,1549),(1200,1553),(1170,1573),(1140,1589),(1110,1602),(1080,1616),(1050,1626),(1020,1631),(1002,1633),(992,1639),(980,1649),(966,1658),(955,1661),(935,1662),(917,1657),(906,1651),(896,1640),(892,1628),(895,1618),(897,1605),(904,1592),(895,1577),(886,1555),(881,1530),(880,1505),(883,1480),(892,1455),(904,1437)]
X0,Y0,X1,Y1=800,1290,1710,1740;q=4;M=np.zeros(((Y1-Y0)*q,(X1-X0)*q),'u1')
def fill(p): cv2.fillPoly(M,[np.round((np.array(p)-[X0,Y0])*q).astype('i4')],255)
def smooth(p,n=6):
    p=np.array(p,'f8');N=len(p);o=[]
    for i in range(N):
        a,b,c,d=p[i-1],p[i],p[(i+1)%N],p[(i+2)%N]
        sharp=np.linalg.norm(c-b)<9
        for t in np.linspace(0,1,n,endpoint=False): o.append(b+(c-b)*t if sharp else .5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3))
    return o
fill(smooth(B));fill(ell(884,1377,43.5,45.5));fill(ell(1625.5,1428,43.5,45.5))
m=cv2.resize(cv2.GaussianBlur(M,(0,0),3.2),(X1-X0,Y1-Y0),interpolation=cv2.INTER_AREA).astype('f4')/255;m=np.clip((m-.12)/.76,0,1)
c=im[Y0:Y1,X0:X1];rgba(c,m).save('ps.png')
pad=120;mp=np.pad(m,pad);s1=gf(mp,26);s2=gf(mp,9);sh=.34*s1+.20*s2;Image.fromarray(np.dstack([np.full_like(sh,24)]*3+[np.clip(sh,0,1)*255]).astype('u1'),'RGBA').resize(((X1-X0+2*pad)//2,(Y1-Y0+2*pad)//2),Image.LANCZOS).save('sh.png')
O=P+'n/';import os;os.makedirs(O,exist_ok=True)
for k in 'lr': Image.open(k+'s.png').save(O+f'chain-{k}.webp',quality=88,alpha_quality=95,method=6)
Image.open('ps.png').save(O+'pendant.webp',quality=90,alpha_quality=97,method=6);Image.open('sh.png').save(O+'shadow.webp',quality=70,alpha_quality=80,method=6)
import json;print(json.dumps({k:{'end':round(float(CL[k][0]),2),'len':meta[k][0],'five':meta[k][1],'line':CL[k][1]} for k in 'lr'}))
