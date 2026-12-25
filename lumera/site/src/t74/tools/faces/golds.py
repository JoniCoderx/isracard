# the owner's worn photographs in the three golds. Only the metal is touched: its outline is given by hand, stones and skin stay out, and the colour is read from the product photographs of the same house in white, yellow and rose
# usage: golds.py <folder with <id>.png at 2000 px> <out folder> <id>...
import cv2,numpy as np,sys
D='/home/user/isracard/lumera/site/public/p73/g/';F,O=sys.argv[1:3];q=lambda *p:np.float32(p);s=2000/1932
C={'duet':dict(o='w',fill=[q((858,932),(870,926),(900,931),(926,935),(926,953),(900,952),(870,951),(860,946)),q((930,914),(936,909),(943,911),(947,922),(942,927),(934,921)),q((930,975),(936,967),(944,967),(947,974),(941,983),(932,982)),q((1016,931),(1032,939),(1035,943),(1018,955),(1019,949),(1028,943),(1018,938)),q((1008,984),(1019,981),(1033,999),(1026,998),(1011,991)),q((1094,952),(1106,950),(1112,958),(1106,967),(1100,966),(1095,958)),q((1090,1007),(1098,1000),(1105,1009),(1103,1020),(1096,1020))]),
'dear':dict(o='w',fill=[q((759,277),(766,274),(772,285),(771,290),(764,287)),q((760,335),(766,324),(772,327),(770,338),(764,342)),q((834,291),(838,287),(848,291),(854,297),(851,305),(846,309),(840,312),(836,310),(846,298)),q((843,308),(850,307),(866,308),(866,312),(853,316),(857,331),(850,327),(846,316)),q((921,338),(928,330),(936,325),(943,331),(941,339),(934,340)),q((898,376),(904,374),(912,380),(912,388),(905,391),(899,384))]),
'dneck':dict(o='w',fill=[q((933,1316),(939,1313),(944,1324),(948,1334),(942,1332),(935,1324)),q((932,1388),(938,1375),(944,1377),(944,1391),(938,1398),(931,1397)),q((1028,1336),(1048,1343),(1053,1349),(1032,1366),(1030,1362),(1044,1348)),q((1027,1384),(1044,1367),(1048,1368),(1038,1380),(1057,1392),(1050,1396)),q((1140,1342),(1144,1326),(1152,1322),(1155,1330),(1146,1342)),q((1143,1388),(1156,1398),(1157,1410),(1147,1409))],rings=[(917,1308,13,8),(1165,1326,13.5,8)],line=[q((555,528),(520,585),(516,640),(524,715),(560,805),(620,902),(700,1020),(770,1122),(835,1208),(888,1262))*s,q((1437,563),(1468,600),(1476,650),(1458,735),(1405,850),(1335,980),(1262,1095),(1190,1203),(1130,1272))*s],wd=30),
'dbangle':dict(o='w',fill=[q((956,1240),(964,1234),(1000,1239),(1049,1249),(1046,1271),(1010,1265),(975,1258),(960,1253)),q((1058,1229),(1067,1224),(1075,1232),(1071,1241),(1062,1239)),q((1050,1288),(1058,1282),(1064,1286),(1056,1295)),q((1134,1263),(1149,1272),(1136,1281),(1142,1273)),q((1144,1305),(1162,1297),(1154,1308),(1161,1321),(1150,1313)),q((1226,1290),(1234,1286),(1242,1288),(1236,1300),(1228,1299)),q((1222,1341),(1232,1342),(1237,1350),(1226,1351)),q((1248,1309),(1290,1314),(1340,1321),(1355,1328),(1353,1339),(1330,1341),(1290,1336),(1247,1329))]),
'lneck':dict(o='y',fill=[q((716,930),(745,940),(800,958),(835,972),(862,994),(866,1004),(840,1004),(790,992),(745,968),(718,944)),q((940,930),(955,931),(958,940),(948,947),(938,940)),q((868,982),(876,975),(886,976),(884,988),(874,996),(868,991))],find=[q((680,902),(692,904),(722,922),(762,942),(800,949),(828,945),(868,922),(904,904),(950,901),(988,905),(1022,915),(1060,917),(1092,913),(1093,924),(1070,934),(1022,936),(988,944),(964,964),(938,990),(902,1007),(870,1016),(828,1012),(778,990),(728,955),(696,928))],line=[q((443,255),(424,330),(434,440),(470,545),(540,665),(600,765),(640,825),(678,882))*s,q((1570,258),(1520,345),(1440,450),(1340,570),(1240,690),(1140,780),(1080,840),(1030,885))*s],wd=34,st=[(726,936,6.5),(740,946,7),(755,954,8),(775,963,11),(797,973,12.5),(824,982,13.5),(849,994,10.5)],sp=[q((880,975),(885,958),(900,940),(920,930),(938,933),(947,945),(941,965),(926,981),(900,989),(886,987))]),
'lbangle':dict(o='y',fill=[q((1199,1406),(1214,1389),(1240,1359),(1262,1327),(1284,1312),(1318,1296),(1323,1306),(1300,1333),(1262,1366),(1224,1399),(1204,1415)),q((1320,1205),(1334,1205),(1337,1218),(1322,1219)),q((1310,1273),(1325,1278),(1327,1293),(1311,1295))],find=[q((1200,1425),(1236,1370),(1258,1325),(1264,1270),(1270,1218),(1296,1170),(1338,1134),(1398,1100),(1450,1074),(1492,1076),(1518,1105),(1514,1150),(1492,1140),(1466,1114),(1430,1124),(1374,1160),(1357,1192),(1360,1250),(1350,1304),(1314,1346),(1254,1400),(1206,1458),(1196,1500),(1204,1522),(1254,1506),(1256,1534),(1210,1554),(1176,1540),(1156,1490),(1166,1440))],st=[(1210,1400,7.5),(1224,1387,8),(1235,1374,8.5),(1250,1359,10),(1270,1341,12.5),(1290,1327,12.5),(1311,1311,9.5)],sp=[q((1302,1250),(1310,1224),(1322,1214),(1338,1224),(1341,1250),(1329,1273),(1318,1279),(1306,1269))])}
# what one gold becomes in another, by its brightness: read from the same ring photographed in the three
im={g:cv2.imread(D+f'lbangle-{g}-34-1254.webp').astype(np.float32) for g in 'ywr'};met=(np.abs(im['y']-im['w']).max(2)>14)|(np.abs(im['r']-im['w']).max(2)>14);met=cv2.erode(met.astype(np.uint8),np.ones((3,3)))>0
def lut(a,b):
    l=im[a][met].mean(1);v=im[b][met];x=np.arange(0,256,8);t=np.array([v[np.abs(l-c)<9].mean(0) if (np.abs(l-c)<9).sum()>40 else [np.nan]*3 for c in x]);ok=~np.isnan(t[:,0]);t=np.stack([np.interp(np.arange(256),np.r_[0,x[ok],255],np.r_[4,t[ok,k],252]) for k in range(3)],1);return cv2.GaussianBlur(t.astype(np.float32),(1,0),0,sigmaX=.01,sigmaY=5) if 0 else np.stack([np.convolve(np.pad(t[:,k],6,'edge'),np.ones(13)/13,'valid') for k in range(3)],1).astype(np.float32)
for n in sys.argv[3:]:
    c=C[n];g=cv2.imread(f'{F}/{n}.png').astype(np.float32);H,W=g.shape[:2];Z=4;m=np.zeros((H,W),np.float32)
    def poly(P):
        x0,y0=np.floor(P.min(0)-6).astype(int);x1,y1=np.ceil(P.max(0)+6).astype(int);x0,y0=max(x0,0),max(y0,0);t=np.zeros(((y1-y0)*Z,(x1-x0)*Z),np.uint8);cv2.fillPoly(t,[np.int32((P-[x0,y0])*Z)],255);t=cv2.GaussianBlur(t,(0,0),Z*.7);r=np.zeros((H,W),np.float32);t=cv2.resize(t,(x1-x0,y1-y0),interpolation=cv2.INTER_AREA)[:H-y0,:W-x0];r[y0:y0+t.shape[0],x0:x0+t.shape[1]]=t/255.;return r
    for P in c.get('fill',[]):m=np.maximum(m,poly(P))
    for x,y,a,b in c.get('rings',[]):
        yy,xx=np.mgrid[0:H,0:W];d=np.hypot(xx-x,yy-y);m=np.maximum(m,np.clip(a-d+.5,0,1)*np.clip(d-b+.5,0,1))
    zone=np.zeros((H,W),np.uint8)
    for P in c.get('line',[]):cv2.polylines(zone,[np.int32(P)],False,1,int(c['wd']))
    for P in c.get('find',[]):cv2.fillPoly(zone,[np.int32(P)],1)
    if zone.any():
        L=cv2.cvtColor(g/255,cv2.COLOR_BGR2LAB);near=cv2.dilate(zone,np.ones((61,61)))&(1-cv2.dilate(zone,np.ones((9,9))));k=near.astype(np.float32);bl=lambda v:cv2.GaussianBlur(v,(0,0),26);bg=np.dstack([bl(L[...,j]*k)/(bl(k)+1e-4) for j in range(3)])
        dL,da,db=[L[...,j]-bg[...,j] for j in range(3)];ch=np.hypot(bg[...,1],bg[...,2])+1e-3;rel=np.clip(L[...,0]/(bg[...,0]+1),.2,1.6)
        # skin in shade keeps its own tint; metal turns away from it: greyer (white gold), or yellower and less red (yellow gold)
        ex,ey=L[...,1]-bg[...,1]*np.minimum(rel,1.1),L[...,2]-bg[...,2]*np.minimum(rel,1.1)
        e=np.clip((-ex-4)/6,0,1) if c['o']=='w' else np.clip((ey*.8-ex*1.1-5)/7,0,1)
        e=np.maximum(e,np.clip((dL-14)/8,0,1)) if c['o']=='w' else np.maximum(e,np.clip((dL-24)/8,0,1)*np.clip((bg[...,1]-L[...,1]-1)/4,0,1));e=cv2.morphologyEx(e.astype(np.float32),cv2.MORPH_CLOSE,np.ones((5,5) if 'find' in c else (3,3)));z=cv2.GaussianBlur(zone.astype(np.float32),(0,0),1.5);m=np.maximum(m,cv2.GaussianBlur(e*z,(0,0),.6))
    for x,y,r in c.get('st',[]):yy,xx=np.mgrid[0:H,0:W];m*=np.clip(np.hypot(xx-x,yy-y)-r*.9+.5,0,1)
    k=m.copy()
    for P in c.get('sp',[]):m*=1-poly(P)
    for P in c.get('fill',[])[1:3] if 'sp' in c else []:m=np.maximum(m,poly(P))   # the claws lie over the stone
    l=np.clip(g.mean(2),0,255);cv2.imwrite(f'{O}/{n}-{c["o"]}.png',g)
    own=np.dstack([np.interp(l,np.arange(256),lut(c['o'],c['o'])[:,j]) for j in range(3)])
    for t in 'ywr':
        if t==c['o']:continue
        T=lut(c['o'],t);v=np.dstack([np.interp(l,np.arange(256),T[:,j]) for j in range(3)])+(g-own)*.22;v=v*np.float32({'y':[.93,.975,1.03],'r':[.97,.99,1.01],'w':[.975,.99,1.0]}[t]);cv2.imwrite(f'{O}/{n}-{t}.png',np.clip(g*(1-m[...,None])+v*m[...,None],0,255))
    from PIL import Image
    for t in 'ywr':
        i=Image.fromarray(cv2.cvtColor(cv2.imread(f'{O}/{n}-{t}.png'),cv2.COLOR_BGR2RGB))
        for w,Q in((640,82),(900,82),(1254,82)):i.resize((w,w),Image.LANCZOS).save(f'/home/user/isracard/lumera/site/public/p74/g/{n}-{t}-worn-{w}.webp',quality=Q,method=6)
    cv2.imwrite(f'{O}/{n}-mask.png',m*255);print(n,int(m.sum()))
