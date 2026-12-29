# everything inside the car: seats, dashboard, wheel, screens, console, door card
import numpy as np
from car import *; from quick import ply
from skimage.measure import marching_cubes
P={}
def put(k,m): P.setdefault(k,[]).append(m)
nrm=lambda a:a/np.linalg.norm(a,axis=-1,keepdims=True).clip(1e-12)
def rotm(ax,a): c,s=np.cos(a),np.sin(a); return np.array({'x':[[1,0,0],[0,c,-s],[0,s,c]],'y':[[c,0,s],[0,1,0],[-s,0,c]],'z':[[c,-s,0],[s,c,0],[0,0,1]]}[ax])
def smax(a,b,k): h=np.maximum(k-abs(a-b),0)/k; return np.maximum(a,b)+h*h*h*k/6
def smin(a,b,k): return -smax(-a,-b,k)
def box(p,c,h,r,R=None):                              # soft box
    q=p-np.array(c); q=q@R if R is not None else q; q=abs(q)-(np.array(h)-r); return np.linalg.norm(np.maximum(q,0),axis=-1)+np.minimum(q.max(-1),0)-r
def cap(p,a,b,r): a=np.array(a,float);e=np.array(b,float)-a; t=np.clip(((p-a)@e)/(e@e),0,1); return np.linalg.norm(p-a-t[...,None]*e,axis=-1)-r
def sdfm(fn,lo,hi,h,it=3):
    ax=[np.arange(a,b+h,h) for a,b in zip(lo,hi)]; G=np.empty([len(a) for a in ax],np.float32)
    for i in range(0,len(ax[0]),16): q=np.stack(np.meshgrid(ax[0][i:i+16],ax[1],ax[2],indexing='ij'),-1); G[i:i+16]=fn(q)
    G=np.pad(G,1,constant_values=1.); v,f,_,_=marching_cubes(G,0,spacing=(h,)*3); v=v+np.array(lo)-h; return (*snap(fn,v,it),f[:,::-1].copy())
def gradn(fn,v,e=5e-4): return np.stack([fn(v+d)-fn(v-d) for d in np.eye(3)*e],-1)/(2*e)
def snap(fn,v,it=6,off=0.):
    v=v.copy()
    for _ in range(it): g=gradn(fn,v); l=np.linalg.norm(g,axis=1,keepdims=True).clip(.2); v-=g/l**2*np.clip(fn(v)-off,-.01,.01)[:,None]
    return v,nrm(gradn(fn,v,8e-4))
def clip(m,g):
    v,n,f=m; s=g[f]>0; c=s.sum(1); V=[v];N=[n];F=[f[c==3]]; k=len(v)
    for cnt in (1,2):
        t=f[c==cnt]; q=s[c==cnt]
        if not len(t): continue
        a=np.argmax(q if cnt==1 else ~q,1); r=np.arange(len(t)); A=t[r,a];B=t[r,(a+1)%3];C=t[r,(a+2)%3]
        def e(i,j): w=(g[i]/(g[i]-g[j]))[:,None]; return v[i]+(v[j]-v[i])*w,n[i]+(n[j]-n[i])*w
        p1,n1=e(A,B);p2,n2=e(A,C); i1=k+r; i2=k+len(t)+r; k+=2*len(t); V+=[p1,p2];N+=[n1,n2]; F+=[np.stack([A,i1,i2],1)] if cnt==1 else [np.stack([i1,B,C],1),np.stack([i1,C,i2],1)]
    F=np.concatenate(F);V=np.concatenate(V);N=np.concatenate(N); u,inv=np.unique(F,return_inverse=True); return V[u],nrm(N[u]),inv.reshape(-1,3)
def split(m,g,a,b,gap=.0): v=g(m[0]) if callable(g) else g; put(a,clip(m,v-gap)); put(b,clip(m,-v-gap))
def grid2(Q,wrap=False):
    a,b,_=Q.shape; i=np.arange(a*b).reshape(a,b); q=np.stack([i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:]],-1).reshape(-1,4); f=np.concatenate([q[:,[0,1,2]],q[:,[0,2,3]]]); v=Q.reshape(-1,3); c=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); n=np.zeros_like(v); [np.add.at(n,f[:,k],c) for k in range(3)]
    if wrap: n=n.reshape(a,b,3); e=n[:,0]+n[:,-1]; n[:,0]=n[:,-1]=e; n=n.reshape(-1,3)
    return v,nrm(n),f
def tube(path,r,seg=14):
    p=np.array(path,float); r=np.broadcast_to(r,len(p)); t=nrm(np.gradient(p,axis=0)); up=np.where(abs(t[:,2:])>.9,[[1.,0,0]],[[0,0,1.]]); a=nrm(np.cross(up,t)); b=np.cross(t,a); w=np.linspace(0,2*np.pi,seg); d=a[:,None]*np.cos(w)[:,None]+b[:,None]*np.sin(w)[:,None]; m=grid2(p[:,None]+d*r[:,None,None],True); return m[0],d.reshape(-1,3),m[2]
def xf(m,R=np.eye(3),c=(0,0,0),k=(1,1,1)): R=np.array(R,float); return (m[0]*k)@R.T+np.array(c),nrm((m[1]/np.array(k,float))@R.T),m[2]
def lathe(pr,seg=96):                                 # turn around z
    p=np.array(pr,float); q=[]; 
    for a,b in zip(p[:-1],p[1:]): q+=[a+(b-a)*t for t in (0,.04,.96)]
    p=np.array(q+[p[-1]]); a=np.linspace(0,2*np.pi,seg); m=grid2(np.stack([p[:,None,0]*np.cos(a),p[:,None,0]*np.sin(a),np.broadcast_to(p[:,None,1],(len(p),seg))],-1),True); return m
def resample(p,ds):
    p=np.array(p,float); s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))]; t=np.arange(0,s[-1],ds); return np.stack([np.interp(t,s,p[:,k]) for k in range(3)],1)
def stitch(k,path,fn=None,ds=.0068,L=.0023,r=.00085):  # a row of threads
    p=resample(path,ds/2); 
    if fn is not None: p,n=snap(fn,p,6,.0003)
    else: n=np.tile([0,0,1.],(len(p),1))
    c=p[0::2]; t=nrm(np.gradient(p,axis=0))[0::2]; n=n[0::2]; b=np.cross(n,t); a=np.linspace(-np.pi/2,np.pi/2,7); w=np.linspace(0,2*np.pi,9); A,W=np.meshgrid(a,w,indexing='ij'); u=np.stack([np.sin(A)*L,np.cos(A)*np.cos(W)*r,np.cos(A)*np.sin(W)*r],-1).reshape(-1,3); _,_,f=grid2(np.stack([np.sin(A),np.cos(A)*np.cos(W),np.cos(A)*np.sin(W)],-1),True); un=nrm(u/np.array([L,r,r])**2)
    M=np.stack([t,b,n],-1); V=np.einsum('kij,mj->kmi',M,u)+c[:,None]; N_=np.einsum('kij,mj->kmi',M,un); F=f[None]+np.arange(len(c))[:,None,None]*len(u); put(k,(V.reshape(-1,3),N_.reshape(-1,3),F.reshape(-1,3)))
BL=np.load('b/logo.npz'); BW=np.load('b/words.npz')
def art(key,size,step,dep,bev,base=0.):
    import cv2; logo=key in BL.files; sd=(BL if logo else BW)[key]; px=size/(800 if logo else sd.shape[0]-13); h,w=sd.shape; W_,H_=w*px,h*px; nx,ny=int(W_/step),int(H_/step); a=cv2.resize(sd,(nx,ny),interpolation=cv2.INTER_AREA)*size
    U,V=np.meshgrid((np.arange(nx)+.5)/nx*W_-W_/2,H_/2-(np.arange(ny)+.5)/ny*H_); m=grid2(np.stack([U,V,base+dep*np.sin(np.clip(a/bev,0,1)*np.pi/2)],-1)); n=np.where(m[1][:,2:]<0,-m[1],m[1]); return clip((m[0],n,m[2]),a.ravel())
def badge(size,R,c,base=0.):
    for k,g,d in (('chrome','metal',.075),('gold','sun',.06),('enamel','shield',.018)): put(k,xf(art(g,size,size/(150 if k!='enamel' else 60),size*d,size*.035,base),R,c))
def quad(w,h,R,c,name,n=2):                           # a screen with a picture on it
    v=np.array([[-w/2,-h/2,0],[w/2,-h/2,0],[w/2,h/2,0],[-w/2,h/2,0]]); ply(name,v@np.array(R).T+np.array(c),np.tile(np.array(R)[:,2],(4,1)),np.array([[0,1,2],[0,2,3]]),[[0,1],[1,1],[1,0],[0,0]])
face=lambda tilt:np.stack([[0,-1.,0],[np.sin(tilt),0,np.cos(tilt)],[-np.cos(tilt),0,np.sin(tilt)]],1)   # right, up, out: looks at the driver
B=ct.CDLL('/home/claude/real/bv.so')
for k_,c_ in enumerate((T0,TS,WW,UU,RF,GG)): B.setcurve(k_,c_.ctypes.data_as(D))
def bodyv(p): q=np.ascontiguousarray(p,float).reshape(-1,3).copy(); q[:,1]=abs(q[:,1]); o=np.empty(len(q)); B.bodyv(q.ctypes.data_as(D),len(q),o.ctypes.data_as(D)); return o.reshape(np.shape(p)[:-1])
# ================= seat (made once, used twice)
Rb=rotm('y',-.33); bc=np.array([-.335,0,.50])         # back leans; bc = hinge
def seat(p,det=True):
    y=abs(p[...,1]); q=np.stack([p[...,0],y,p[...,2]],-1)
    cu=box(q,(-.10,0,.405),(.265,.175,.075),.055,rotm('y',-.07)); cb_=smax(box(q,(-.10,.205,.425),(.275,.052,.105),.045,rotm('y',-.05)@rotm('x',.16)),-9.,.01)
    b=(q-bc)@Rb; u,v,w=b[...,0],b[...,1],b[...,2]                                                     # u forward, w up the back
    wd=.165+.03*np.clip((w-.1)/.35,0,1); bk=box(np.stack([u+.012,v,w-.265],-1),(0,0,0),(.050,.20,.30),.045)
    bow=.205+.045*np.sin(np.clip(w/.5,0,1)*np.pi)**1.0; bo=box(np.stack([u-.035*(1-abs(w-.2)/.4),v-bow+.35*u,w-.235],-1),(0,0,0),(.070,.042,.225),.036)
    sh=box(np.stack([u+.005,v-.12,w-.530],-1),(0,0,0),(.045,.085,.050),.036); hd=box(np.stack([u+.002,v,w-.640],-1),(0,0,0),(.045,.125,.080),.042); nk=box(np.stack([u+.022,v,w-.57],-1),(0,0,0),(.03,.085,.08),.028)
    d=smin(smin(cu,cb_,.022),smin(smin(bk,bo,.020),smin(sh,smin(hd,nk,.02),.02),.03),.03)
    if det:
        # diamonds in the middle parts
        def quilt(a,b_,m): s=.052; g=np.minimum(abs((a+b_)/s-np.round((a+b_)/s)),abs((a-b_)/s-np.round((a-b_)/s)))*s*.7071; return -.0050*np.exp(-(g/.0045)**1.5)*m+.0030*m*np.clip(g/.013,0,1)
        mc=np.clip((.143-y)/.006,0,1)*np.clip((p[...,0]+.285)/.01,0,1)*np.clip((.115-p[...,0])/.01,0,1)*(p[...,2]>.40)*(w<.10+.0*w)
        mb=np.clip((.150-y)/.006,0,1)*np.clip((w-.09)/.01,0,1)*np.clip((.475-w)/.01,0,1)*(u>.0)
        d=d-quilt(p[...,0]*1.0,p[...,1],mc)*1.-quilt(w,p[...,1],mb)
        for ln in (abs(y-.148)+9*(p[...,2]<.4)*(w<0.08),): d=d+.0045*np.exp(-(ln/.003)**2)
        d=d+.004*np.exp(-((w-.49)/.0035)**2)*(u>-.02)*(y<.15)+.004*np.exp(-((p[...,0]-.125)/.0035)**2)*(y<.148)*(p[...,2]>.40)
        d=d+.003*np.exp(-((u-.0)/.003)**2)*(w>.60)
    return d
S=sdfm(seat,(-.80,-.31,.30),(.21,.31,1.28),.0036); v=S[0]; b=np.stack([v[:,0],abs(v[:,1]),v[:,2]],1); bb=(b-bc)@Rb; y=abs(v[:,1])
ins=np.maximum(np.minimum.reduce([.1465-y,bb[:,0]-.0,bb[:,2]-.075,.489-bb[:,2]]),np.minimum.reduce([.1465-y,v[:,0]+.30,.124-v[:,0],v[:,2]-.42,.10-bb[:,2]]))
red=clip(S,ins); blk=clip(S,-ins); seats=[]
for sy in (.36,-.36):
    o=[0,sy,-.05]; put('redleather',xf(red,c=o)); put('leather',xf(blk,c=o))
    fn=lambda p,sy=sy:seat(p-np.array([0,sy,-.05]))
    toW=lambda pts:np.array([(Rb@np.array([.09,a,w]))+bc+[0,sy,-.05] for a,w in pts])
    for s in (1,-1):
        stitch('thread',toW([(s*.157,w) for w in np.linspace(.10,.485,30)]),fn); stitch('thread',np.array([[x,sy+s*.157,.45] for x in np.linspace(-.27,.12,30)]),fn); stitch('thread',toW([(s*(.205+.045*np.sin(min(w/.5,1)*np.pi)),w) for w in np.linspace(.06,.44,30)]),fn)
    stitch('thread',toW([(a,.500) for a in np.linspace(-.145,.145,30)]),fn)
    hc=Rb@np.array([.10,0,.645])+bc+[0,sy,-.05]; h2,n2=snap(fn,hc[None],10); nn=n2[0]; uu=nrm(np.cross([0,0,1.],nn)); badge(.036,np.stack([uu,np.cross(nn,uu),nn],1),h2[0]+nn*.0022,.0)
    # red belts through the shoulders
    for s in (1,):
        so=s if sy>0 else -s; path=[(-.60,sy+so*.235,.98),(-.575,sy+so*.232,1.02),(-.52,sy+so*.225,1.035),(-.455,sy+so*.215,.99),(-.42,sy+so*.20,.86),(-.345,sy+so*.13,.72),(-.25,sy+so*.0,.575)]
    put('black',tube([(-.12,sy-.20*np.sign(sy)*1.0,.33),(-.18,sy-.245*np.sign(sy),.47)],.012)); R_=rotm('y',-.35)
    def bk(p,sy=sy): return box(p,(-.185,sy-.250*np.sign(sy),.50),(.022,.011,.038),.006,rotm('y',-.35))
    put('black',sdfm(bk,(-.25,sy-.25*np.sign(sy)-.03,.44),(-.12,sy-.25*np.sign(sy)+.03,.56),.003)); put('redplastic',xf(sdfm(lambda p:box(p,(0,0,0),(.013,.008,.006),.003),(-.02,-.02,-.02),(.02,.02,.02),.0015),rotm('y',-.35),(-.172,sy-.250*np.sign(sy),.538)))
    for s in (1,-1): put('metal',tube([(-.36,sy+s*.19,.275),(.12,sy+s*.19,.275)],.014))
    def bs(p,sy=sy): return box(p,(-.12,sy,.32),(.25,.20,.04),.02)
    put('black',sdfm(bs,(-.40,sy-.24,.26),(.16,sy+.24,.38),.008))
# ================= dashboard
fx=lambda y:.47+.10*np.clip((abs(y)-.30)/.5,0,1)**2                                     # front edge
def dash(p,part=None):
    x,y,z=p[...,0],p[...,1],p[...,2]; X_=x-fx(y)
    top=box(np.stack([X_,y,z],-1),(.26,0,.795),(.262,.80,.052),.040,rotm('y',-.05)); low=box(np.stack([X_,y,z],-1),(.27,0,.655),(.235,.80,.075),.045,rotm('y',.10)); core=box(np.stack([X_,y,z],-1),(.28,0,.72),(.243,.80,.10),.012)
    hood=box(p,(.60,.36,.872),(.115,.195,.042),.040); cut=box(p,(.47,.36,.876),(.095,.170,.0465),.012,rotm('y',.0)); hood=smax(hood,-cut,.006)
    d=np.minimum(np.minimum(top,low),core); d=smin(d,hood,.03); d=np.maximum(d,-box(p,(.45,.36,.900),(.080,.168,.0245),.010))
    kn=box(np.stack([X_,abs(y),z],-1),(.30,.36,.56),(.20,.27,.05),.03); d=smin(d,kn,.02)
    for yy in (.215,.655):                                                                     # round air vents
        r=np.hypot(abs(y)-yy,z-.765); c=np.maximum(r-.041,abs(X_)-.045-.0*x); d=smin(d,np.maximum(r-.052,abs(X_-.02)-.034),.010); d=smax(d,-c,.004)
    return d
Dm=sdfm(dash,(.40,-.84,.46),(.99,.84,.95),.0045); q=Dm[0]; X_=q[:,0]-fx(q[:,1]); core=np.minimum(np.minimum(.735-q[:,2],q[:,2]-.7155),.10-X_)
vent=np.minimum.reduce([.0455-np.hypot(abs(q[:,1])-yy,q[:,2]-.765)*1. for yy in (.215,)]+[9+0*X_]); vv=np.max([.0425-np.hypot(abs(q[:,1])-yy,q[:,2]-.765) for yy in (.215,.655)],0); vv=np.minimum(vv,.10-X_)
put('black',clip(Dm,vv)); D1=clip(Dm,-vv); q=D1[0]; X_=q[:,0]-fx(q[:,1]); lowr=np.minimum(.722-q[:,2],.40-X_); mid=np.minimum(np.minimum(.745-q[:,2],q[:,2]-.7),np.minimum(.12-X_,X_-.0265)); put('carbon',clip(D1,mid)); D2=clip(D1,-mid); lowr=.722-D2[0][:,2]; put('leather',clip(D2,-lowr)); L_=clip(D2,lowr); rd=L_[0][:,2]-.602; put('redleather',clip(L_,rd)); put('leather',clip(L_,-rd))
for a,b_ in ((-.80,.12),(.0,.80)): stitch('thread',[(fx(y)+.010,y,.835) for y in np.linspace(a,b_,120) if abs(y)<.80],dash); stitch('thread',[(fx(y)+.006,y,.698) for y in np.linspace(a,b_,120)],dash)
put('ambient',tube([(fx(y)+.024,y,.7135) for y in np.linspace(-.78,-.12,80)],.0019,8)); put('ambient',tube([(fx(y)+.024,y,.7135) for y in np.linspace(.12,.78,80)],.0019,8))
put('chrome',xf(art('full',.0155,.0004,.0022,.0012,0.),face(.0),(fx(-.43)+.026,-.425,.7275))) if False else put('chrome',xf(art('full',.0175,.0004,.0025,.0014,0.),face(-.35)@rotm('y',.0),(fx(-.42)-.012,-.42,.762)))
for s in (1,-1):
    for yy in (.215,.655):
        c=(fx(yy)-.013,s*yy,.765); Rv=np.stack([[0,-1.,0],[0,0,1.],[-1.,0,0]],1); put('chrome',xf(lathe([(.0385,-.03),(.0385,0),(.040,.0025),(.0435,.0030),(.0465,.0015),(.047,-.012)]),Rv,c)); put('metal',xf(lathe([(0,.0005),(.009,.0005),(.0105,-.001),(.0105,-.02)],40),Rv,c)); put('redplastic',xf(lathe([(.0362,-.004),(.0385,-.0035),(.0385,-.006)]),Rv,c))
        for k in range(9): a=k*2*np.pi/9; g=lambda t:np.array([np.cos(a+t)*.0,0,0]); r=np.linspace(.009,.0385,6); T=np.array([[ [rr*np.cos(a+.25*(rr/.0385)),rr*np.sin(a+.25*(rr/.0385)),zz] for zz in (-.003,-.028)] for rr in r]); T[:,1,:2]=T[:,1,:2]@np.array([[np.cos(.3),np.sin(.3)],[-np.sin(.3),np.cos(.3)]]); m=grid2(T); put('satin',xf(m,Rv,c))
# screens
quad(.318,.0885,face(-.10),(.455+.045,.36,.8745),'scr1'); put('blackgloss',xf(sdfm(lambda p:box(p,(0,0,-.006),(.164,.0475,.0055),.004),(-.18,-.06,-.02),(.18,.06,.01),.003),face(-.10),(.501,.36,.8745)))
Rs=rotm('z',.0)@face(.13); sc=np.array([.428,.0,.868]); put('blackgloss',xf(sdfm(lambda p:box(p,(0,0,-.0075),(.150,.093,.007),.0065),(-.17,-.11,-.02),(.17,.11,.01),.0024),Rs,sc)); quad(.286,.166,Rs,sc+Rs[:,2]*.0004,'scr2'); put('chrome',xf(sdfm(lambda p:np.maximum(box(p,(0,0,-.0085),(.1515,.0945,.0035),.003),-box(p,(0,0,-.0085),(.1500,.0930,.02),.003)),(-.17,-.11,-.02),(.17,.11,.01),.0015),Rs,sc)); put('black',sdfm(lambda p:box(p,(.49,0,.84),(.055,.05,.03),.01),(.42,-.07,.79),(.56,.07,.89),.006))
# ================= steering wheel
sw=np.array([.205,.36,.775]); Rw=np.stack([[0,-1.,0],[np.sin(.40),0,np.cos(.40)],[-np.cos(.40),0,np.sin(.40)]],1)
def rimd(p):
    r=np.hypot(p[...,0],p[...,1]); a=np.arctan2(p[...,1],p[...,0]); R=np.full_like(r,.176); fl=np.maximum(-p[...,1]-.150,0); d0=r-R; flat=-p[...,1]-.150; g=smax(d0,flat,.05); t=.0150+.0035*np.exp(-((abs(abs(a)-.45)-.0)/.33)**2)*(p[...,1]>-.02)
    return np.hypot(g,p[...,2]*1.05)-t+.0012*np.exp(-((abs(a-np.pi/2)-.10)/.006)**2)
def hubd(p):
    x,y,z=p[...,0],p[...,1],p[...,2]; hub=box(p,(0,-.004,-.006),(.060,.052,.020),.018); s1=box(np.stack([abs(x),y,z],-1),(.105,.006,-.012),(.066,.0165+.0,.009),.007,rotm('z',.05)); s2=box(p,(0,-.105,-.014),(.020,.050,.008),.006); return smin(smin(hub,s1,.025),s2,.03)
Rm=sdfm(rimd,(-.21,-.19,-.03),(.21,.21,.03),.0026); a=np.arctan2(Rm[0][:,1],Rm[0][:,0]); mk=.10-abs(a-np.pi/2); put('redleather',xf(clip(Rm,mk),Rw,sw)); m=clip(Rm,-mk); a=np.arctan2(m[0][:,1],m[0][:,0]); al=.42-abs(abs(np.abs(a)-np.pi/2)-np.pi/2+.18); put('alcantara',xf(clip(m,al),Rw,sw)); put('leather',xf(clip(m,-al),Rw,sw))
th=np.linspace(-np.pi,np.pi,400); r0=.176-.0145; pp=np.stack([r0*np.cos(th),np.maximum(r0*np.sin(th),-.150+.0145),0*th+.004],1); n0=len(P.get('thread',[])); stitch('thread',pp,rimd); P['thread'][-1]=xf(P['thread'][-1],Rw,sw)
Hb=sdfm(hubd,(-.19,-.17,-.04),(.19,.08,.03),.0026); g=np.minimum(.056-abs(Hb[0][:,0]),np.minimum(.046-abs(Hb[0][:,1]+.004),Hb[0][:,2]+.004)); put('leather',xf(clip(Hb,g-.0008),Rw,sw)); put('satin',xf(clip(Hb,-g-.0008),Rw,sw)); badge(.030,Rw,sw+Rw@np.array([0,-.004,.0142]))
for s in (1,-1):
    put('blackgloss',xf(sdfm(lambda p:box(p,(0,0,0),(.026,.0135,.005),.0045),(-.04,-.03,-.01),(.04,.03,.01),.0013),Rw@rotm('z',s*.05),sw+Rw@np.array([s*.098,.008,-.0035])))
    for dx in (-.014,.0,.014): put('icon',xf(lathe([(0,.0062),(.0026,.0062),(.0028,.0055),(.0028,0)],20),Rw,sw+Rw@np.array([s*.098+dx,.008+s*dx*.05*s,-.0040])))
    def pad(p): return box(p,(s*.125,.040,-.045),(.034,.040,.0022),.002,rotm('z',s*.25))
    put('carbon',xf(sdfm(pad,(-.20,-.03,-.055),(.20,.11,-.035),.0016),Rw,sw)); put('satin',xf(tube([(s*.04,.03,-.045),(s*.11,.035,-.045)],.006),Rw,sw))
kn=xf(lathe([(0,.012),(.011,.012),(.0135,.010),(.014,-.004)],50),Rw,sw+Rw@np.array([.040,-.060,-.004])); put('redplastic',kn); put('chrome',xf(lathe([(.014,.008),(.0155,.0085),(.016,-.004)],50),Rw,sw+Rw@np.array([.040,-.060,-.004])))
put('black',tube([sw+Rw@np.array([0,-.005,-.02]),sw+Rw@np.array([0,-.005,-.30])],.034,40))
for s in (1,-1): put('black',xf(tube([(s*.03,.012,-.075),(s*.10,.020,-.075),(s*.155,.030,-.070)],[.008,.0075,.009]),Rw,sw))
# ================= centre console
tz=lambda x:.545+.13*np.clip((x-.05)/.40,0,1)**1.4
def cons(p):
    x,y,z=p[...,0],p[...,1],p[...,2]; q=np.stack([x,y,z-tz(x)],-1); d=box(q,(.06,0,-.13),(.56,.098,.13),.022); arm=box(p,(-.33,0,.560),(.150,.090,.040),.028); d=smin(d,arm,.008)
    for cx in (-.105,): 
        for cy in (.040,-.040): d=smax(d,-np.maximum(np.hypot(x-cx,y-cy)-.0345,.485-z),.003)
    return d
C=sdfm(cons,(-.52,-.12,.27),(.64,.12,.72),.0042); q=C[0]; topf=np.minimum.reduce([.084-abs(q[:,1]),q[:,0]+.165,.42-q[:,0],q[:,2]-tz(q[:,0])+.012]); hole=np.max([.0365-np.hypot(q[:,0]+.105,q[:,1]-cy) for cy in (.04,-.04)],0); put('black',clip(C,hole)); C=clip(C,-hole); q=C[0]; topf=np.minimum.reduce([.084-abs(q[:,1]),q[:,0]+.165,.42-q[:,0],q[:,2]-tz(q[:,0])+.012]); put('carbon',clip(C,topf)); C=clip(C,-topf); q=C[0]; put('redleather',clip(C,np.minimum(-.172-q[:,0],q[:,2]-.548))); put('leather',clip(C,-np.minimum(-.172-q[:,0],q[:,2]-.548)))
for s in (1,-1):
    stitch('thread',[(x,s*.0905,tz(x)+.003) for x in np.linspace(-.16,.42,90)],cons); stitch('thread',[(x,s*.066,.602) for x in np.linspace(-.46,-.20,40)],cons); put('satin',tube([(x,s*.0845,tz(x)+.0005) for x in np.linspace(-.165,.42,60)],.0016,8)); put('ambient',tube([(x,s*.0995,tz(x)-.045) for x in np.linspace(-.15,.42,50)],.0017,8))
for cy in (.04,-.04): put('chrome',xf(lathe([(.0345,-.03),(.0345,.0015),(.036,.0025),(.0385,.001)]),np.eye(3),(-.105,cy,tz(-.105))))
# gear lever
gx=.085; gz=tz(gx); put('leather',xf(lathe([(.041,0),(.036,.012),(.031,.018),(.027,.030),(.021,.036),(.018,.050),(.013,.056)],60),np.eye(3),(gx,0,gz),(1.15,.85,1))); put('chrome',xf(lathe([(.046,-.002),(.046,.003),(.042,.0045),(.039,.001)],80),np.eye(3),(gx,0,gz),(1.15,.85,1))); put('satin',tube([(gx,0,gz+.03),(gx-.006,0,gz+.085)],[.0085,.0075],24))
def knob(p): return smin(box(p,(0,0,.022),(.021,.019,.026),.0185),box(p,(.0,0,.0),(.011,.011,.012),.008),.014)
R_=rotm('y',-.12); K=sdfm(knob,(-.04,-.04,-.03),(.04,.04,.06),.0016); put('leather',xf(clip(K,.034-K[0][:,2]),R_,(gx-.007,0,gz+.092))); put('satin',xf(clip(K,K[0][:,2]-.034),R_,(gx-.007,0,gz+.092))); badge(.0125,R_@np.stack([[0,-1.,0],[1,0,0],[0,0,1.]],1),np.array([gx-.007,0,gz+.092])+R_@np.array([0,0,.0482]))
# start button, turning knobs, small switches on the sloping part
def on(x): s=np.arctan2(tz(x+.01)-tz(x-.01),.02); return np.stack([[0,-1.,0],[np.cos(s),0,np.sin(s)],[-np.sin(s),0,np.cos(s)]],1),np.array([x,0,tz(x)])
R1,c1=on(.225); put('redplastic',xf(lathe([(0,.0045),(.0165,.0045),(.0185,.0030),(.019,-.002)],80),R1,c1)); put('chrome',xf(lathe([(.0190,.000),(.0195,.0042),(.0215,.0050),(.0240,.0030),(.0245,-.002)],80),R1,c1))
R1,c1=on(.225); quad(.026,.026,R1,c1+R1[:,2]*.0047,'scr3')
for sy in (.052,-.052): 
    R1,c1=on(.225); c1=c1+np.array([0,sy,0]); put('satin',xf(lathe([(0,.017),(.0135,.017),(.0150,.0155),(.0158,.002),(.0185,.001),(.019,-.002)],80),R1,c1)); put('redplastic',xf(tube([(0,.004,.0172),(0,.0125,.0172)],.0009,8),R1,c1))
    for k in range(36): a=k*2*np.pi/36; put('black',xf(tube([(.0155*np.cos(a),.0155*np.sin(a),.003),(.0152*np.cos(a),.0152*np.sin(a),.0145)],.00045,5),R1,c1))
for k in range(5): R1,c1=on(.335); c1=c1+[0,-.056+.028*k,0]; put('satin' if k!=2 else 'redplastic',xf(sdfm(lambda p:box(p,(0,0,.0),(.0105,.017,.005),.0025),(-.02,-.03,-.01),(.02,.03,.01),.0014),R1,c1)); put('icon',xf(tube([(-.004,.009,.0052),(.004,.009,.0052)],.0006,6),R1,c1))
# pedals
for y0,w,h in ((.24,.028,.075),(.33,.040,.045),(.47,.030,.06)): Rp=face(-.75); put('metal',xf(sdfm(lambda p:box(p,(0,0,0),(w,h,.004),.004),(-.05,-.09,-.01),(.05,.09,.01),.003),Rp,(.62,y0,.33))); [put('black',xf(tube([(-w*.75,j,.005),(w*.75,j,.005)],.0035,8),Rp,(.62,y0,.33))) for j in np.linspace(-h*.75,h*.75,5)]
# mirror inside
put('blackgloss',xf(sdfm(lambda p:box(p,(0,0,-.012),(.118,.033,.014),.012),(-.14,-.05,-.04),(.14,.05,.01),.003),rotm('z',-.12)@face(-.12),(.395,0,1.085))); put('mirror',xf(sdfm(lambda p:box(p,(0,0,0),(.110,.026,.0015),.0012),(-.12,-.04,-.004),(.12,.04,.004),.002),rotm('z',-.12)@face(-.12),(.392,0,1.085))); put('black',tube([(.405,0,1.09),(.45,0,1.13)],.009))
# ================= doors: the card. drawn for +y, mirrored for the other side
yb=lambda x:.768+0*x
def card(p):
    x,y,z=p[...,0],p[...,1],p[...,2]; sh=.012*np.sin((x+.4)*2.3); d=box(p,(.15,.80,.545),(.625,.050,.295),.022); d=smin(d,box(p,(.15,.775,.822),(.62,.055,.024),.020),.02)              # panel, shoulder
    arm=box(p,(.06,.715,.600+0*.1),(.29,.058,.030),.026,rotm('y',-.10)); d=smin(d,arm,.028); pk=box(p,(.18,.735,.30),(.34,.030,.050),.020); d=smin(d,pk,.012); d=smax(d,-box(p,(.18,.735,.345),(.32,.018,.050),.012),.004)
    d=smax(d,-box(p,(.12,.700,.640),(.075,.018,.045),.014,rotm('y',-.10)),.006)
    r=np.hypot(x-.50,z-.42); d=smin(d,np.maximum(r-.082,abs(y-.748)-.008),.006); d=smax(d,-np.maximum(r-.074,abs(y-.738)-.012),.002); return np.maximum(d,bodyv(p)+.014)
K=sdfm(card,(-.50,.62,.235),(.80,.87,.86),.0046); q=K[0]; insr=np.minimum.reduce([q[:,2]-.665,.785-q[:,2],q[:,0]+.42,.70-q[:,0],.78-q[:,1]]); side={}
def dput(k,m): side.setdefault(k,[]).append(m)
spk=np.minimum(.075-np.hypot(q[:,0]-.50,q[:,2]-.42),.76-q[:,1]); dput('grillb',clip(K,spk)); K=clip(K,-spk); q=K[0]; insr=np.minimum.reduce([q[:,2]-.640-.10*(q[:,0]-.06),.790-q[:,2],q[:,0]+.45,.74-q[:,0],.775-q[:,1]]); insr=np.maximum(insr,-9); dput('redleather',clip(K,insr)); dput('leather',clip(K,-insr))
def dst(path,fn=card): stitch('tmp',path,fn); dput('thread',P.pop('tmp')[0])
dst([(x,.70,.842) for x in np.linspace(-.44,.74,100)]); dst([(x,.70,.632+.10*(x-.06)) for x in np.linspace(-.20,.32,60)]) ; dput('ambient',tube([(x,.7475,.798) for x in np.linspace(-.44,.73,60)],.0019,8)); dput('chrome',xf(lathe([(.074,-.001),(.0745,.0025),(.079,.003),(.082,0)]),np.stack([[1.,0,0],[0,0,1.],[0,-1.,0]],1),(.50,.7385,.42)))
gr=[(x,z) for x in np.arange(-.07,.071,.0058) for z in np.arange(-.07,.071,.0058) if x*x+z*z<.069**2]
dl=lathe([(0,.0012),(.0017,.001),(.0019,0)],9); dput('satin',(np.concatenate([xf(dl,np.stack([[1.,0,0],[0,0,1.],[0,-1.,0]],1),(.50+x,.7495,.42+z))[0] for x,z in gr]),np.concatenate([xf(dl,np.stack([[1.,0,0],[0,0,1.],[0,-1.,0]],1))[1] for _ in gr]),np.concatenate([dl[2]+i*len(dl[0]) for i in range(len(gr))])))
dput('chrome',sdfm(lambda p:np.maximum(box(p,(.36,.742,.725),(.060,.010,.013),.009),-box(p,(.36,.735,.725),(.050,.010,.0075),.006)),(.28,.72,.70),(.44,.76,.75),.002)); 
for k in range(3): dput('satin',sdfm(lambda p:box(p,(.235-.034*k,.70,.652+.012-.0034*k),(.013,.016,.006),.004,rotm('y',-.10-.2)),(.20-.034*k,.67,.63),(.27-.034*k,.73,.69),.002))
for k,l in side.items():
    for m in l: put(k,m); P.setdefault('d'+k,[]).append((m[0]*[1,-1,1],m[1]*[1,-1,1],m[2][:,::-1]))
# ================= floor, sills, posts, back wall, roof lights
def tub(p):
    q=np.stack([p[...,0],abs(p[...,1]),p[...,2]],-1); fl=box(q,(.0,0,.215),(1.0,.80,.02),.01); si=box(q,(.10,.775,.24),(.95,.045,.065),.018); bp=box(q,(-.72,.79,.52),(.185,.045,.36),.015); ap=box(q,(.93,.79,.48),(.11,.045,.34),.015); bw=box(q,(-.80,0,.55),(.03,.80,.36),.02,rotm('y',-.22)); fw=box(q,(.93,0,.45),(.02,.80,.30),.01); sf=box(q,(-1.02,0,.86),(.26,.74,.02),.015); return np.maximum(np.minimum.reduce([fl,si,bp,ap,bw,fw,sf]),bodyv(p)+.016)
T=sdfm(tub,(-1.32,-.86,.15),(1.08,.86,.96),.008); car=np.minimum(.32-T[0][:,2],.735-abs(T[0][:,1])); put('carpet',clip(T,car)); put('trim',clip(T,-car))
for s in (1,-1):
    put('satin',sdfm(lambda p:box(p,(.10,s*.775,.3055),(.38,.030,.0022),.002),(-.30,s*.775-.04,.300),(.50,s*.775+.04,.311),.0022)); put('redplastic',xf(art('full',.017,.0005,.0009,.0007,0.),np.stack([[-s*1.,0,0],[0,-s*1.,0],[0,0,1.]],1),(.10,s*.775,.3078)))
    # belts: from the post down to the seat
    pb=np.array([(-.60,s*.745,.86),(-.60,s*.740,.60),(-.585,s*.735,.34)]); w=.023; Q=np.stack([[p+[-w,0,0] for p in resample(pb,.01)],[p+[w,0,0] for p in resample(pb,.01)]],1); put('belt',grid2(Q)); put('black',sdfm(lambda p:box(p,(-.60,s*.747,.87),(.034,.012,.03),.008),(-.65,s*.747-.03,.82),(-.55,s*.747+.03,.92),.004))
    put('mat',sdfm(lambda p:box(p,(.32,s*.40,.240),(.30,.235,.007),.005),(-.0,s*.40-.25,.225),(.65,s*.40+.25,.252),.005)); stitch('thread',[(x,s*.40+.222,.2475) for x in np.linspace(.03,.61,60)]+[(.61,s*.40-.222+.444*t,.2475) for t in np.linspace(1,0,40)]+[(x,s*.40-.222,.2475) for x in np.linspace(.61,.03,60)]+[(.03,s*.40-.222+.444*t,.2475) for t in np.linspace(0,1,40)]); badge(.045,np.stack([[0,-1.,0],[1.,0,0],[0,0,1.]],1),(.10,s*.40,.2475))
put('rooflamp',xf(lathe([(0,0),(.022,0)],40),np.eye(3),(.20,.09,1.163),(1.6,.6,1))); put('rooflamp',xf(lathe([(0,0),(.022,0)],40),np.eye(3),(.20,-.09,1.163),(1.6,.6,1)))
# ================= save, with a flat map for the leather and carbon patterns
UV={'leather','redleather','alcantara','carbon','carpet','mat','trim','belt'}
tot=0
for k,l in P.items():
    V=[];N=[];F=[];c=0
    for v,n,f in l: V.append(v);N.append(n);F.append(f+c);c+=len(v)
    v,n,f=map(np.concatenate,(V,N,F)); g_=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); b_=np.einsum('ij,ij->i',g_,n[f].sum(1))<0; f[b_]=f[b_][:,::-1]; uv=None; kk=k[1:] if k[0]=='d' and k[1:] in UV else k
    if kk in UV:
        fn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); fn=n[f].sum(1); ax=np.argmax(abs(fn)*[1,1,1.0],1); VV=[];NN=[];FF=[];UVs=[];c=0
        for a,(i,j) in enumerate(((1,2),(0,2),(1,0))):
            t=f[ax==a]
            if not len(t): continue
            u,inv=np.unique(t,return_inverse=True); VV.append(v[u]);NN.append(n[u]);FF.append(inv.reshape(-1,3)+c);UVs.append(v[u][:,[i,j]]*10);c+=len(u)
        v,n,f,uv=map(np.concatenate,(VV,NN,FF,UVs))
    tot+=len(f); ply('i_'+k,v,n,f,uv); print(k,len(f),end='  ')
print('\ninside triangles',tot)
