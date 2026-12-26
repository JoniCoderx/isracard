import cv2,numpy as np
P='/home/user/isracard/lumera/site/public/';W,H=1500,820
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
sm=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
mask=sm(xx/90)*sm((W-1-xx)/90)*sm(yy/60)*sm((H-1-yy)/170)
T=[]
for c in('round','oval','cushion','princess','emerald','marquise','pear','baguette'):
    row=[]
    for m in('white','yellow','rose','platinum'):
        i=cv2.imread(f'{P}line/{c}-{m}-1600.jpg');g=cv2.cvtColor(i,cv2.COLOR_BGR2GRAY).astype(np.float32)
        d=cv2.blur((np.abs(cv2.Laplacian(cv2.GaussianBlur(g,(0,0),1.2),cv2.CV_32F))>7).astype(np.float32),(9,9))>.22
        n,l,s,_=cv2.connectedComponentsWithStats(cv2.dilate(d.astype(np.uint8),np.ones((25,25))));k=1+np.argmax(s[1:,4]);x,y,w,h=s[k][:4];x+=12;y+=12;w-=24;h-=24
        z=1250/w;M=np.float32([[z,0,W/2-(x+w/2)*z],[0,z,372-(y+h/2)*z]])
        o=cv2.warpAffine(i,M,(W,H),flags=cv2.INTER_AREA if z<1 else cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
        lum=o.max(2,keepdims=True);o=o*sm((lum-7)/26)*mask[...,None]
        o=np.clip(o,0,255).astype(np.uint8);u=cv2.addWeighted(o,1.2,cv2.GaussianBlur(o,(0,0),1),-.2,0)
        cv2.imwrite(f'{P}p74/ow/{c}-{m}-1500.webp',u,[cv2.IMWRITE_WEBP_QUALITY,82]);v=cv2.resize(o,(900,492),interpolation=cv2.INTER_AREA);v=cv2.addWeighted(v,1.2,cv2.GaussianBlur(v,(0,0),.8),-.2,0)
        cv2.imwrite(f'{P}p74/ow/{c}-{m}-900.webp',v,[cv2.IMWRITE_WEBP_QUALITY,82]);row.append(cv2.resize(o,(420,230),interpolation=cv2.INTER_AREA));print(c,m,round(z,2),h,end=' | ')
    T.append(np.vstack(row))
cv2.imwrite('/tmp/claude-0/-home-user-isracard/cbce1d7f-fb80-59fc-b523-1be1a454b815/scratchpad/w6/ow.jpg',np.vstack([np.hstack(T[:4]),np.hstack(T[4:])]))
