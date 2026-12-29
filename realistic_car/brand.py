# Highway Hustle brand: badge = an H made by a highway (below) and a rising sun (above)
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from scipy.ndimage import distance_transform_edt as edt, gaussian_filter
FD='/usr/share/fonts/truetype/google-fonts/ofl/montserrat/Montserrat%s[wght].ttf'
def font(px,w=900,it=True):
    f=ImageFont.truetype(FD%('-Italic' if it else ''),px); f.set_variation_by_axes([w]); return f
N=1600
def P(*p): return [((x+1)*N/2,(1-(y+1)/2)*N) for x,y in p]
def shield(k=1.,n=200):                              # outline, half width as a function of height
    t=np.linspace(0,1,n); r=[]
    for a in t: y=.92-1.86*a; w=.80*(1-np.clip((a-.42)/.58,0,1)**2.1)**.62+.03*np.sin(a*3.1); r.append((w,y))
    top=[(x,.92+.07*(1-(x/.8)**2)*1.0) for x in np.linspace(-.80,.80,60)]
    o=top+r[1:]+[(-w,y) for w,y in r[::-1][:-1]]; return [(x*k,y*k) for x,y in o]
def draw(fn): im=Image.new('L',(N,N),0); fn(ImageDraw.Draw(im)); return np.array(im)>127
SH=draw(lambda d:d.polygon(P(*shield()),fill=255)); D=edt(SH)/(N/2)
ring=SH&(D<.075); field=SH&(D>=.075)
def H(d):
    d.polygon(P((-.52,.60),(-.27,.60),(-.27,-.52),(-.52,-.30)),fill=255); d.polygon(P((.27,.60),(.52,.60),(.52,-.30),(.27,-.52)),fill=255); d.rectangle([*P((-.30,.13))[0],*P((.30,-.0))[0]],fill=255)
def cutr(d): pass
h=draw(H)
sun=draw(lambda d:d.pieslice([*P((-.185,.375))[0],*P((.185,.005))[0]],180,360,fill=255))
rays=draw(lambda d:[d.polygon(P(*[(np.cos(a+da)*r,.19+np.sin(a+da)*r) for r,da in ((.235,-.10),(.40,-.085),(.40,.085),(.235,.10))]),fill=255) for a in np.linspace(np.pi*.5-.62,np.pi*.5+.62,3)])
road=draw(lambda d:d.polygon(P((-.055,-.045),(.055,-.045),(.225,-.80),(-.225,-.80)),fill=255))&(D>.13)
dash=draw(lambda d:[d.polygon(P((-.011-.0*a,a),(.011,a),(.011+.018*(a-b)/.15+.012*(-a),b),(-.011-.018*(a-b)/.15-.012*(-a),b)),fill=255) for a,b in ((-.10,-.17),(-.23,-.34),(-.42,-.58),(-.67,-.86))])
road=road&~dash
metal=ring|(h&field)|road; sunm=(sun|rays)&field&~h
def sd(m): return (edt(m)-edt(~m))/(N/2)             # signed distance in half widths
np.savez_compressed('b/logo.npz',metal=sd(metal).astype(np.float32),sun=sd(sunm).astype(np.float32),shield=sd(SH).astype(np.float32),field=sd(field).astype(np.float32))
def word(s,px=360,w=900,it=True,track=.06):
    f=font(px,w,it); xs=0; W=[]; 
    for c in s: W.append(xs); xs+=f.getlength(c)+px*track
    im=Image.new('L',(int(xs+px*.5),int(px*1.2)),0); d=ImageDraw.Draw(im)
    for c,x in zip(s,W): d.text((px*.2+x,px*.02),c,font=f,fill=255)
    a=np.array(im)>127; yy,xx=np.where(a); a=a[yy.min()-6:yy.max()+7,xx.min()-6:xx.max()+7]; cap=yy.max()-yy.min(); return ((edt(a)-edt(~a))/cap).astype(np.float32)   # units of letter height
np.savez_compressed('b/words.npz',**{k:word(*a) for k,a in dict(hustle=('HUSTLE',360,900,True,.30),hustle2=('HUSTLE',360,900,True,.06),full=('HIGHWAY HUSTLE',300,900,True,.05),gt=('GT',360,900,True,.02),r1=('R1',360,900,True,.02)).items()})
if __name__=='__main__':                             # flat logo picture
    S=1; bg=np.array([14,15,18.]); a=np.zeros((N,N,3))+bg; y=np.linspace(0,1,N)[:,None,None]
    fl=np.array([150,8,14.])*(1.15-.75*y); met=np.array([236,239,244.])*(1-.40*y)-26*np.exp(-((y-.5)/.03)**2); go=np.array([255,186,40.])*(1.05-.25*y)
    for m,c in ((SH,np.array([26,27,31.])),(field,fl),(sunm,go),(metal,met)): s=gaussian_filter(m.astype(float),1.2)[...,None]; a=a*(1-s)+c*s
    Image.fromarray(a.clip(0,255).astype(np.uint8)).resize((800,800),3).save('b/logo.png')
