"""A clean cut of the five banner pieces. The same photograph exists in three golds: what changes colour between them is metal, to the
pixel, and paper never does; so the edge comes from that difference. Stones do not change either: those that touch the paper are outlined
by hand, those set in metal are closed in by it. Paper seen through the piece (links, openings) is named or lies in the chain.
cut2(who) -> photograph (float, BGR), alpha 0..1"""
import cv2,numpy as np
from mains import src
G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s);EL=lambda n:cv2.getStructuringElement(2,(n,n))
#      piece gold view   stones that touch paper, openings (a point in each), below this line of the picture nothing is the piece's, the body's box
Q=dict(
 sillage=("lneck","yg","front",[[(1029,1308),(1029,1300),(1034,1287),(1040,1275),(1050,1262),(1062,1250),(1077,1239),(1093,1231),(1110,1227),(1132,1225),(1150,1226),(1157,1237),(1161,1252),(1157,1265),(1148,1280),(1135,1297),(1120,1310),(1103,1322),(1083,1331),(1062,1333),(1045,1332),(1040,1317)]],[(960,1270),(1190,1230),(1379,1182)],
  [(640,1235),(760,1315),(800,1330),(820,1333),(840,1339.5),(860,1346),(880,1352),(900,1358.5),(920,1366),(940,1372),(960,1376),(980,1378),(1000,1376.5),(1020,1373),(1040,1368),(1060,1363),(1080,1356),(1100,1347),(1120,1337),(1160,1312),(1300,1260),(1500,1260)],(636,1165,1440,1390)),
 tria=("tneck","rg","front",[],[],[(300,1290),(741,1290),(742,1257),(746,1273),(755,1291),(768,1304),(785,1312.5),(802,1315.5),(820,1312.5),(837,1304),(850,1291),(859,1278),(926,1278),(927,1290),(957,1320),(1083,1320),(1115,1290),(1117,1278),(1177,1278),(1183,1286),(1195,1300),(1210,1310),(1230,1314),(1255,1309),(1280,1296),(1305,1279),(1325,1266),(1338,1256),(1350,1290),(1700,1290)],(740,1180,1330,1340)),
 icon=("soul","yg","macro",[[(1135,1130),(1190,1130),(1188,1170),(1178,1200),(1168,1220),(1155,1215),(1150,1180),(1143,1155)]],[(987,737),(694,1030),(1326,1018),(987,1335),(1000,1050)],None,(500,520,1500,1620)),
 duet=("dneck","wg","macro",[[(500,800),(545,808),(587,832),(640,833),(700,847),(755,867),(805,895),(850,924),(905,965),(955,1030),(895,1100),(800,1150),(700,1185),(600,1200),(500,1200),(445,1190),(390,1130),(372,1120),(358,1090),(351,1050),(356,1000),(370,962),(393,928),(425,893),(450,868)],
  [(1010,1125),(1045,1101),(1100,1063),(1150,1034),(1200,1014),(1250,999),(1300,986),(1350,978),(1400,977),(1450,986),(1475,990),(1540,1040),(1580,1075),(1600,1130),(1604,1180),(1595,1240),(1570,1290),(1540,1320),(1440,1350),(1350,1367),(1250,1352),(1150,1325),(1060,1280),(1010,1245),(960,1190)]],[],None,(345,790,1660,1440)),
 eclipse=("eneck","rg","macro",[[(int(704+54*np.cos(t)),int(504+54*np.sin(t))) for t in np.linspace(0,6.28,40)]],[(1000,1000),(357,650),(1641,566)],[(int(1036-746*np.cos(t)),int(1120+763*np.sin(t))) for t in np.linspace(.02,np.pi-.02,60)],(290,350,1790,1890)))
THIN=dict(sillage=2.2,tria=2.2,icon=5,duet=7,eclipse=7)      # a gap in a link narrower than this is the shine of its metal, not paper
DUETR=((1655,990),(436,788),-17.,1.)      # the ring on the right, the ring on the left, how much the chain leans, size
KEEP=dict(icon=[(337,266),(1814,318)],eclipse=[(703,509)])      # small stones that stand alone in their setting
def cut2(who):
    p,g,v,stones,seeds,low,(x0,y0,x1,y1)=Q[who];w,y,r=[src(p,m,v) for m in('wg','yg','rg')];im=dict(wg=w,yg=y,rg=r)[g];L=w.mean(2);H,W=L.shape
    d=G(np.maximum(np.abs(w-y).max(2),np.abs(w-r).max(2)*1.05),.7);s=np.clip((d-11)/24,0,1);s=s*s*(3-2*s);near=cv2.dilate((s>.6).astype(np.uint8),EL(9));k=np.clip((112-L)/36,0,1)*near;s=np.maximum(s,k)
    yy,xx=np.mgrid[0:H,0:W];body=(xx>=x0)&(xx<=x1)&(yy>=y0)&(yy<=y1)
    if low:lx=np.array(low,float);s=s*np.clip(np.interp(xx[0],lx[:,0],lx[:,1])[None]-yy+.5,0,1)
    st=np.zeros((H*4,W*4),np.uint8)
    for q in stones:cv2.fillPoly(st,[np.array(q,np.int32)*4+2],255)
    st=cv2.resize(st,(W,H),interpolation=cv2.INTER_AREA)/255.;s=np.maximum(s,G(st,.8))
    if who=='duet':      # the right chain: white metal's shine is closed in, the openings (wider) stay
        c_=(xx>1600)&(yy<985);bb=cv2.morphologyEx((s>.30).astype(np.uint8),cv2.MORPH_CLOSE,EL(13));s=np.where(c_,np.maximum(s,G(cv2.erode(bb,EL(3)),.8)),s)
    b=(s>.42).astype(np.uint8);bc=np.where(body,cv2.morphologyEx(b,cv2.MORPH_CLOSE,EL(7)),cv2.morphologyEx(b,cv2.MORPH_CLOSE,EL(3))).astype(np.uint8)
    n,l,t,_=cv2.connectedComponentsWithStats(1-bc,connectivity=4);paper=np.zeros(n,bool);paper[l[0,W//2]]=1
    for c in np.unique(np.r_[l[0],l[-1],l[:,0],l[:,-1]]):paper[c]=1
    for X,Y in seeds:paper[l[Y,X]]=1
    dt=cv2.distanceTransform(1-bc,cv2.DIST_L2,5);thick=np.zeros(n);np.maximum.at(thick,l.ravel(),dt.ravel())
    for c in range(1,n):
        X,Y,ww,hh,ar=t[c]
        if not paper[c] and ar>26 and thick[c]>THIN[who] and not(X>=x0 and Y>=y0 and X+ww<=x1 and Y+hh<=y1):   # a hole in the chain is paper, unless it is dark or metal
            paper[c]=L[l==c].mean()>200
    for X,Y in KEEP.get(who,[]):
        for c in np.unique(l[Y-12:Y+13,X-12:X+13]):
            if t[c,4]<4000:paper[c]=0
    paper[0]=False;solid=((~paper[l])).astype(np.float32);solid=solid*(1-(1-bc)*paper[l]);inner=cv2.erode(solid,EL(3));a=np.maximum(s*solid.clip(0,1)+s*(1-solid),G(inner,.7)*(inner>0))
    n,l,t,_=cv2.connectedComponentsWithStats((a>.3).astype(np.uint8));a=a*G((t[:,4]>900)[l]&(l>0),.6).clip(0,1)
    if who=='duet':      # the left chain was photographed out of focus, white on white, and has no edge to cut: the right one, sharp, stands in its place, mirrored
        zone=np.zeros((H,W),np.uint8);cv2.fillPoly(zone,[np.array([(180,-1),(560,-1),(560,772),(507,787),(472,796),(449,815),(438,850),(432,874),(400,884),(180,884)],np.int32)],1);zone=G(zone,1.)
        right=np.zeros((H,W),np.uint8);cv2.fillPoly(right,[np.array([(1580,-1),(2047,-1),(2047,1060),(1700,1062),(1640,1056),(1612,1030),(1598,1000),(1600,950)],np.int32)],1);ra=a*G(right,1.)
        t=np.deg2rad(DUETR[2]);k=DUETR[3];M=np.float32([[-k*np.cos(t),k*np.sin(t),0],[k*np.sin(t),k*np.cos(t),0]]);M[:,2]=np.array(DUETR[1])-M[:,:2]@np.array(DUETR[0]);la=cv2.warpAffine(ra,M,(W,H),flags=cv2.INTER_CUBIC).clip(0,1);li=cv2.warpAffine(im,M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
        a=a*(1-zone);al=la*(1-a);im=im*a[...,None]+li*al[...,None]+im*(1-a-al)[...,None];n_=a+al;im=np.where(n_[...,None]>.02,(im-im*(1-n_)[...,None])/np.maximum(n_,.02)[...,None],im).clip(0,255);a=n_
        e=G(a,3.2);e=np.clip((e-.36)/.28,0,1);e=e*e*(3-2*e);m=np.clip((yy-(1090+.17*(xx-350)))/40,0,1);a=a*(1-m)+e*m      # one calm line under the baskets
        e=np.clip((G(a,1.5)-.34)/.32,0,1);m=np.clip((985-yy)/20,0,1)*((xx>1600)|(xx<430));a=a*(1-m)+e*m
    return im,a.astype(np.float32)
