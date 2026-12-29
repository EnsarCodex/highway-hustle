# pictures on the screens, leather grain, carbon weave, evening highway outside
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from brand import font,SH,field,sunm,metal
from scipy.ndimage import gaussian_filter
def logo(n):
    a=np.zeros(SH.shape+(4,)); 
    for m,c in ((SH,(28,29,33)),(field,(150,10,16)),(sunm,(255,186,40)),(metal,(236,239,244))): a[m]=(*c,255)
    return Image.fromarray(a.astype(np.uint8)).resize((n,n),3)
def ctext(d,x,y,s,f,c): d.text((x-f.getlength(s)/2,y),s,font=f,fill=c)
def glow(im,r=10,k=.6): b=im.filter(ImageFilter.GaussianBlur(r)); return Image.fromarray(np.clip(np.array(im)+np.array(b)*k,0,255).astype(np.uint8))
W,H=1908,531; im=Image.new('RGB',(W,H),(4,5,8)); d=ImageDraw.Draw(im)
for cx,mx,lab,val,u,n in ((330,8,'x1000 rpm',4.2,'',8),(W-330,320,'km/h',128,'',8)):
    R=235; cy=275
    for k in range(81):
        a=np.radians(140+260*k/80); maj=k%10==0; r1=R-(34 if maj else 16); c=(255,60,50) if (k>=65 and mx==8) else (225,230,240); d.line([(cx+R*np.cos(a),cy+R*np.sin(a)),(cx+r1*np.cos(a),cy+r1*np.sin(a))],fill=c,width=6 if maj else 2)
        if maj: v=mx*k/80; ctext(d,cx+(R-66)*np.cos(a),cy+(R-66)*np.sin(a)-17,str(int(v)),font(30,600,False),c)
    a1=140+260*val/mx; d.arc([cx-R-14,cy-R-14,cx+R+14,cy+R+14],140,a1,fill=(255,40,40),width=9); a=np.radians(a1); d.line([(cx+80*np.cos(a),cy+80*np.sin(a)),(cx+(R-8)*np.cos(a),cy+(R-8)*np.sin(a))],fill=(255,50,40),width=9); d.ellipse([cx-78,cy-78,cx+78,cy+78],outline=(120,126,140),width=3)
    ctext(d,cx,cy-44,('4.2' if mx==8 else '128'),font(66,800,False),(255,255,255)); ctext(d,cx,cy+30,lab,font(22,600,False),(150,156,170))
d.polygon([(W/2-40,150),(W/2+40,150),(W/2+230,430),(W/2-230,430)],fill=(22,25,33)); 
for y0,y1 in ((165,190),(210,250),(275,330),(360,430)): w=lambda y:2+(y-150)*.03; d.polygon([(W/2-w(y0),y0),(W/2+w(y0),y0),(W/2+w(y1),y1),(W/2-w(y1),y1)],fill=(240,240,245))
for s in (-1,1): d.line([(W/2+s*40,150),(W/2+s*230,430)],fill=(255,50,40),width=7)
im.paste(logo(120),(W//2-60,20),logo(120)); ctext(d,W/2,445,'D4',font(58,800,False),(255,255,255)); d.text((W/2+130,462),'23°C',font=font(28,600,False),fill=(170,176,190)); d.text((W/2-215,462),'412 km',font=font(28,600,False),fill=(170,176,190)); glow(im,9,.5).save('b/scr1.png')
W,H=1716,996; y,x=np.mgrid[0:H,0:W]; bg=np.stack([10+16*(y/H),12+10*(y/H),18+14*(1-y/H)],-1); im=Image.fromarray(bg.astype(np.uint8)); d=ImageDraw.Draw(im)
d.rounded_rectangle([640,110,W-40,H-190],30,fill=(18,22,30)); rng=np.random.default_rng(4); m=Image.new('RGB',(W,H),(18,22,30)); q=ImageDraw.Draw(m)
for k in range(26): a=rng.uniform(0,W);b=rng.uniform(0,H); q.line([(a,-20),(a+rng.uniform(-200,200),H+20)],fill=(36,42,54),width=int(rng.integers(3,9))); q.line([(0,b),(W,b+rng.uniform(-150,150))],fill=(36,42,54),width=int(rng.integers(3,9)))
t=np.linspace(0,1,80); rt=[(700+920*u,720-420*u+130*np.sin(u*6)) for u in t]; q.line(rt,fill=(70,76,92),width=44,joint='curve'); q.line(rt[:56],fill=(255,52,44),width=20,joint='curve'); px,py=rt[14]; q.ellipse([px-26,py-26,px+26,py+26],fill=(255,255,255)); q.ellipse([px-16,py-16,px+16,py+16],fill=(255,52,44)); mk=Image.new('L',(W,H),0); ImageDraw.Draw(mk).rounded_rectangle([640,110,W-40,H-190],30,fill=255); im.paste(m,(0,0),mk); d=ImageDraw.Draw(im)
im.paste(logo(330),(165,130),logo(330)); ctext(d,330,480,'HIGHWAY',font(66,900),(255,255,255)); ctext(d,330,552,'HUSTLE',font(66,900),(255,60,50)); ctext(d,330,650,'SPORT MODE',font(34,700,False),(180,186,200)); d.rounded_rectangle([150,715,510,728],6,fill=(50,54,64)); d.rounded_rectangle([150,715,400,728],6,fill=(255,60,50))
d.text((60,34),'19:24',font=font(46,700,False),fill=(255,255,255)); d.text((1500,40),'23°C',font=font(40,600,False),fill=(190,196,210)); d.rounded_rectangle([690,150,1010,250],20,fill=(8,10,14)); d.text((715,165),'4.8 km',font=font(56,800,False),fill=(255,255,255))
for k,s in enumerate(('HOME','MAP','MUSIC','CAR','GARAGE')): x0=60+k*325; d.rounded_rectangle([x0,H-150,x0+295,H-45],24,fill=(150,14,18) if k==1 else (28,32,42)); ctext(d,x0+147,H-125,s,font(38,800,False),(255,255,255))
glow(im,8,.35).save('b/scr2.png')
im=Image.new('RGB',(400,400),(120,4,8)); d=ImageDraw.Draw(im); ctext(d,200,215,'START',font(88,900,False),(255,255,255)); d.arc([145,75,255,185],-60,240,fill=(255,255,255),width=14); d.line([(200,60),(200,125)],fill=(255,255,255),width=14); im.save('b/scr3.png')
# leather grain: small cells
r=np.random.default_rng(2); n=1024; p=r.uniform(0,n,(5200,2)); from scipy.spatial import cKDTree
pp=np.concatenate([p+[i*n,j*n] for i in(-1,0,1) for j in(-1,0,1)]); yy,xx=np.mgrid[0:n,0:n]; dd,_=cKDTree(pp).query(np.stack([yy,xx],-1).reshape(-1,2),k=2); g=(dd[:,1]-dd[:,0]).reshape(n,n); g=np.clip(g/7,0,1)**.6; g=gaussian_filter(g,1.,mode='wrap')*.85+.15*gaussian_filter(r.normal(0,1,(n,n)),2,mode='wrap'); g=(g-g.min())/(g.max()-g.min()); Image.fromarray((g*255).astype(np.uint8)).save('b/grain.png')
f=gaussian_filter(r.normal(0,1,(n,n)),1.1,mode='wrap'); f=(f-f.min())/(f.max()-f.min()); Image.fromarray((f*255).astype(np.uint8)).save('b/fuzz.png')
# carbon 2x2 twill
n=512; c=64; yy,xx=np.mgrid[0:n,0:n]; up=((xx//c+yy//c)%4)<2; u=(xx%c)/c-.5; v=(yy%c)/c-.5; th=.5+.5*np.sin(np.where(up,v,u)*c*1.0); sh=np.where(up,1-1.5*abs(v),.40*(1-1.3*abs(u))); Image.fromarray((np.clip(sh*(.75+.25*th),0,1)*255).astype(np.uint8)).save('b/carbon.png')
