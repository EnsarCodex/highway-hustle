import numpy as np,cv2
from scipy.ndimage import gaussian_filter,map_coordinates
W,H=8192,4096; ph=(np.arange(W)+.5)/W*2*np.pi; th=(np.arange(H)+.5)/H*np.pi

def part(th_):
    global img,rng; rng=np.random.default_rng(3)
    PH,TH=np.meshgrid(ph,th_); dx,dy,dz=np.sin(PH)*np.sin(TH),np.cos(PH)*np.sin(TH),np.cos(TH)
    def noise(u,v,s,o=5):
        r=0; a=1; t=0
        for k in range(o): g=rng.random((128,128)).astype(np.float32); r=r+a*map_coordinates(g,[(v*s)%128,(u*s)%128],order=1,mode='grid-wrap'); t+=a; a*=.5; s*=2.03
        return r/t
    az=np.arctan2(dy,dx); el=np.arcsin(dz); sun=np.array([np.cos(.30)*np.cos(.085),np.sin(.30)*np.cos(.085),np.sin(.085)]); c=dx*sun[0]+dy*sun[1]+dz*sun[2]; ang=np.arccos(np.clip(c,-1,1)); near=np.exp(-ang/.75)
    def mix(a,b,t): return a+(b-a)*t[...,None]
    e=np.clip(el/1.2,0,1); hz=np.array([1.9,.86,.40]); up=np.array([.30,.46,.92]); sky=mix(np.array([1.15,.80,.72]),up,np.clip(e*2.0,0,1)**.55); sky=mix(sky,hz*1.3,np.exp(-np.clip(el,0,9)/.16)*(.25+.75*near)); sky+=near[...,None]**1.6*np.array([1.6,.75,.28])+np.exp(-(ang/.045)**2)[...,None]*np.array([60,40,20.])+np.exp(-ang/.07)[...,None]*np.array([4,2.2,.9])
    q=1/np.clip(dz+.05,.05,9); cl=noise(dx*q*1.0+7,dy*q*.55+3,2.2); cl=np.clip((cl-.50)/.16,0,1)*np.clip(el/.05,0,1)*np.exp(-np.clip(el-.6,0,2)*1.2); lit=np.array([2.3,1.15,.72])*(.35+near[...,None]*1.6)+np.array([.10,.10,.18]); sky=sky*(1-.8*cl[...,None])+lit*.8*cl[...,None]
    m1=np.interp(PH[0],ph,.020+.055*noise(ph*3.2,ph*0,2.0)); m2=.006+.040*noise(ph*5,ph*0+3,3.); fog=hz*.55
    s=lambda h:np.clip((h[None]-el)/.0009+.5,0,1); sky=mix(sky,mix(np.array([.30,.24,.34])*np.ones(3),fog,.35+.6*near),s(m1)); sky=mix(sky,mix(np.array([.09,.085,.10])*np.ones(3),fog*.6,.10+.5*near),s(m2))
    # road, seen from 1.0 m above the ground
    t=1.02/np.clip(-dz,2e-4,9); gx=dx*t; gy=dy*t; far=np.exp(-t/420); aa=np.clip(t*.00045,.004,.6); 
    band=lambda c,w:np.clip((w/2-abs(gy-c))/aa+.5,0,1)*np.clip(w/aa,0,1)
    nz=noise(gx*.9,gy*3.,8.,4); nz=.5+(nz-.5)*np.exp(-t/25); as_=np.array([.105,.100,.105])*(0.75+.5*nz)[...,None]; as_=as_+np.exp(-((dy/dx.clip(1e-3)-.30)/.10)**2)[...,None]*(dx>0)[...,None]*np.array([1.5,.75,.33])*np.clip(1-abs(dz)*3.0,0,1)[...,None]**4*.55
    gr=np.array([.20,.145,.07])*(.5+noise(gx*.35+9,gy*.35,5.))[...,None]; onr=np.clip((7.6-abs(gy))/aa+.5,0,1); g=mix(gr,as_,onr); wh=np.array([1.15,.98,.85])*.8; dsh=np.clip((np.abs(((gx+1.)%12)-6)-3)/np.clip(t*t*.0008,.03,3)+.5,0,1); 
    for y0 in (-1.85,1.85): g=mix(g,wh,band(y0,.15)*dsh)
    g=mix(g,np.array([1.2,.75,.16])*.8,band(5.5,.16)); g=mix(g,wh,band(-5.5,.16)); g=mix(fog*np.ones(3),g,far); img=np.where((el<0)[...,None],g,sky)
    def rail(y0,z0,z1,col):                                   # guard rails on both sides
        global img
        tt=y0/np.where(abs(dy)<1e-4,1e-4,dy); z=1.02+dz*tt; X_=dx*tt; k=((tt>0)&(z>z0)&(z<z1)); sh=.6+.5*np.sin((z-z0)/(z1-z0)*2*np.pi*1.5); f=np.exp(-np.clip(tt,0,1e5)/300); post=(abs((X_%4)-2)<.07)&(tt>0)&(z>0)&(z<z0); img[k]=(np.array(col)*sh[k][:,None])*f[k][:,None]+fog*(1-f[k][:,None]); img[post]=np.array([.12,.11,.12])*f[post][:,None]+fog*(1-f[post][:,None])
    rail(7.4,.48,.78,[.55,.46,.44]); rail(-7.4,.48,.78,[.85,.55,.38])
    return np.clip(img,0,70).astype(np.float32)
img=np.concatenate([part(t) for t in np.array_split(th,16)])
np.save('b/env.npy',img)
f=np.clip(cv2.resize(img,(2048,1024),interpolation=cv2.INTER_AREA)*.7,0,1)**(1/2.2); cv2.imwrite('b/env.jpg',f[...,::-1]*255)
