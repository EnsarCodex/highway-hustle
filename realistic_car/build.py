import numpy as np
from car import *
from quick import ply
H=.0062
P={}      # name -> list of (v,n,f)
def put(k,m,mirror=True):
    v,n,f=m
    if len(f)==0: print('empty',k); return
    P.setdefault(k,[]).append((v,n,f))
    if mirror: P[k].append((v*[1,-1,1],n*[1,-1,1],f[:,::-1]))
def clip(m,g):                                   # keep the part where g>0, cut exactly
    v,n,f=m; s=g[f]>0; c=s.sum(1); full=f[c==3]; V=[v];N=[n];F=[full]; k=len(v)
    for cnt in (1,2):
        t=f[c==cnt]; q=s[c==cnt]
        if not len(t): continue
        a=np.argmax(q if cnt==1 else ~q,1); r=np.arange(len(t)); A=t[r,a];B=t[r,(a+1)%3];C=t[r,(a+2)%3]
        def e(i,j): w=(g[i]/(g[i]-g[j]))[:,None]; return v[i]+(v[j]-v[i])*w,n[i]+(n[j]-n[i])*w
        p1,n1=e(A,B);p2,n2=e(A,C); i1=k+r; i2=k+len(t)+r; k+=2*len(t); V+=[p1,p2];N+=[n1,n2]
        F.append(np.stack([A,i1,i2],1)) if cnt==1 else F.extend([np.stack([i1,B,C],1),np.stack([i1,C,i2],1)])
    F=np.concatenate(F); V=np.concatenate(V);N=np.concatenate(N); u,inv=np.unique(F,return_inverse=True); N=N[u]; return V[u],N/np.linalg.norm(N,axis=1,keepdims=True).clip(1e-9),inv.reshape(-1,3)
def poly(u,v,pts):                               # distance to a closed outline, + inside
    pts=np.array(pts,float); d=np.full(len(u),9.); ins=np.zeros(len(u),bool); j=len(pts)-1
    for i in range(len(pts)):
        a,b=pts[j],pts[i]; e=b-a; w0=u-a[0];w1=v-a[1]; t=np.clip((w0*e[0]+w1*e[1])/(e@e),0,1); d=np.minimum(d,np.hypot(w0-e[0]*t,w1-e[1]*t)); c=((a[1]>v)!=(b[1]>v))&(u<(b[0]-a[0])*(v-a[1])/(b[1]-a[1]+1e-15)+a[0]); ins^=c; j=i
    return np.where(ins,d,-d)
def line(u,v,pts):
    d=np.full(len(u),9.); pts=np.array(pts,float)
    for a,b in zip(pts[:-1],pts[1:]): e=b-a; t=np.clip(((u-a[0])*e[0]+(v-a[1])*e[1])/(e@e),0,1); d=np.minimum(d,np.hypot(u-a[0]-e[0]*t,v-a[1]-e[1]*t))
    return d
def rnd(pts,r=.02,n=5):                          # round the corners of an outline
    p=np.array(pts,float); o=[]
    for i in range(len(p)):
        a,b,c=p[i-1],p[i],p[(i+1)%len(p)]; l1=np.linalg.norm(a-b);l2=np.linalg.norm(c-b); k=min(r,l1*.45,l2*.45); A=b+(a-b)/l1*k;C=b+(c-b)/l2*k
        for t in np.linspace(0,1,n): o.append((1-t)**2*A+2*t*(1-t)*b+t*t*C)
    return np.array(o)
def smn(a,b,k): h=np.maximum(k-abs(a-b),0)/k; return np.minimum(a,b)-h*h*h*k/6
LAMP=rnd([(.43,.592),(.62,.640),(.80,.694),(.895,.722),(.915,.690),(.85,.640),(.68,.598),(.50,.572)],.018)
MID=rnd([(-.5,.205),(.36,.205),(.455,.285),(.40,.385),(-.5,.415)],.035); SIDE=rnd([(.555,.215),(.83,.235),(.875,.40),(.76,.445),(.60,.335)],.030)
VENT=rnd([(.935,.300),(.962,.44),(.925,.60),(.872,.655),(.895,.50),(.885,.34)],.018); INT=rnd([(-.80,.36),(-.645,.62),(-.60,.735),(-.76,.755),(-.835,.62),(-.895,.40)],.022)
DOOR=rnd([(.775,.215),(.838,.42),(.825,.62),(.765,.79),(.66,.955),(-.30,1.12),(-.43,.95),(-.50,.80),(-.53,.62),(-.475,.40),(-.395,.215)],.03)
HV=rnd([(1.60,.270),(1.50,.415),(1.30,.475),(1.24,.440),(1.40,.330)],.02)
HOOD=rnd([(2.02,-.3),(2.005,.18),(1.93,.44),(1.78,.585),(1.35,.655),(1.02,.690),(.845,.735),(.885,.67),(.98,.42),(1.035,.18),(1.045,-.3)],.05)
def fields(m):
    v,n,_=m; x,y,z=v.T; nx,ny,nz=n.T; A=aux(v); s,_,xr,_,ar,up=A.T; L_=lambda a,b:np.minimum(a,b); g={}
    Fv=L_(x-1.35,(nx-.10)*.3); g['lamp']=L_(poly(y,z,LAMP),Fv); g['mid']=L_(poly(y,z,MID),Fv); g['side']=L_(poly(y,z,SIDE),Fv)
    Sv=L_(y-.55,(ny-.30)*.3); g['vent']=L_(poly(x,z,VENT),Sv); g['int']=L_(poly(x,z,INT),Sv)
    g['hv']=np.minimum(poly(x,y,HV),np.minimum((nz-.4)*.3,x-.8))
    from numpy import interp; rail=np.array([interp(xx,X,RF) for xx in [xr]])[0]-.085*y*y-z
    side=smn(smn(rail-.040,up-.026,.05),.045-s,.02); side=np.minimum(side,z-.80)
    ws=smn(smn(smn(.985-xr,xr-.345,.05),s-.052,.06),up-.010,.01); ws=np.minimum(ws,.03-rail)
    rw=smn(smn(-.62-xr,xr+1.50,.05),s-.075,.06); rw=np.minimum(rw,np.minimum(up-.012,.03-rail))
    g['win']=np.maximum(np.maximum(side,ws),rw); g['pil']=.020-abs(x+.40+.30*(z-.9)); g['pil']=np.minimum(g['pil'],side+.02)
    g['arch']=.005-ar*1.; g['arch']=np.where(y>.38,g['arch'],-1.); g['low']=.178+.02*np.clip((x-1.6)/.6,0,1)-z
    gap=np.minimum(abs(poly(x,z,DOOR))+9*(Sv<0),abs(poly(x,y,HOOD))+9*(nz<.35)); gap=np.minimum(gap,line(x,z,[(1.752,.45),(1.80,.60),(1.90,.70)])+9*(y<.6)); gap=np.minimum(gap,abs(np.hypot(x+.98,z-.835)-.066)+9*(Sv<0))
    g['gap']=np.minimum(.0023-gap,-g['win']-.016); return g
def cut(m,key,sign=1,off=0.): 
    return clip(m,sign*(fields(m)[key]-off))
O=mesh(H); O=clip(O,O[0][:,1]+1e-9); print('outer',len(O[2]))
body=O
for k,name in (('lamp','lampglass'),('mid',None),('side',None),('vent',None),('int',None),('hv',None)):
    if name: put(name,cut(body,k))
    body=cut(body,k,-1)
w=cut(body,'win'); put('blackgloss',cut(w,'pil')); put('glass',cut(w,'pil',-1)); body=cut(body,'win',-1)
put('blackgloss',cut(body,'win',1,-.013)); body=cut(body,'win',-1,-.013)
put('black',cut(body,'arch')); body=cut(body,'arch',-1); put('carbon',cut(body,'low')); body=cut(body,'low',-1); 
def gaps(m,cond,uv,pts,w=.0026):                 # a clean gap: split by the signed distance, leave out the middle
    C=cond(m); keep=clip(m,-C); a=clip(m,C); d=lambda q:(poly(q[0][:,uv[0]],q[0][:,uv[1]],pts) if len(pts)>1 else np.hypot(q[0][:,uv[0]]-pts[0][0],q[0][:,uv[1]]-pts[0][1])-pts[0][2]); return [keep,clip(a,d(a)-w),clip(a,-d(a)-w)]
SC=lambda m:np.minimum(m[0][:,1]-.55,(m[1][:,1]-.30)*.3); TC=lambda m:np.minimum((m[1][:,2]-.35)*.3,m[0][:,0]-.7)
L1=gaps(body,SC,(0,2),DOOR); L2=[q for m in L1 for q in gaps(m,SC,(0,2),[(-1.03,.842,.060)],.0018)]; L3=[q for m in L2 for q in gaps(m,TC,(0,1),HOOD)]
for m in L3: put('paint',m)
G=mesh(H,-.010); G=clip(G,G[0][:,1]+1e-9); g=fields(G); m=clip(G,np.minimum(g['gap']+.018,-g['win']-.02)); put('black',m)
# edges of openings: a second skin a bit deeper gives every hole a wall
for iso,nm in ((-.004,'black'),(-.008,'black')):
    G=mesh(H,iso); G=clip(G,G[0][:,1]+1e-9); g=fields(G); m=clip(G,np.maximum.reduce([.004-abs(g[k]) for k in ('lamp','mid','side','vent','int','hv')])); put(nm,m)
G=mesh(.009,-.075); G=clip(G,G[0][:,1]+1e-9); g=fields(G); m=clip(G,np.maximum.reduce([g[k] for k in ('lamp','mid','side','vent','int','hv')])+.05); put('black',m)
# cabin lining
G=mesh(.009,-.030); G=clip(G,G[0][:,1]+1e-9); g=fields(G); a=aux(G[0]); m=clip(G,np.minimum(-g['win']+.012,np.minimum(a[:,5]+.05,.95-G[0][:,0]))); put('lining',m)
def grid2(P3,quad_wrap=False,flip=False):         # (a,b,3) points -> smooth mesh
    a,b,_=P3.shape; i=np.arange(a*b).reshape(a,b); q=np.stack([i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:]],-1).reshape(-1,4); f=np.concatenate([q[:,[0,1,2]],q[:,[0,2,3]]]); v=P3.reshape(-1,3); f=f[:,::-1] if flip else f
    c=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); n=np.zeros_like(v); [np.add.at(n,f[:,k],c) for k in range(3)]; 
    if quad_wrap: n=n.reshape(a,b,3); e=n[:,0]+n[:,-1]; n[:,0]=n[:,-1]=e; n=n.reshape(-1,3)
    return v,n/np.linalg.norm(n,axis=1,keepdims=True).clip(1e-12),f
def sheet(y0,y1,z0,z1,h,iso):                      # fine skin of the nose seen from the front
    Y,Z=np.meshgrid(np.arange(y0,y1,h),np.arange(z0,z1,h),indexing='ij'); lo=np.full(Y.size,.9);hi=np.full(Y.size,2.6); from ctypes import c_double
    pts=np.stack([hi,Y.ravel(),Z.ravel()],1); x=np.full(Y.size,2.5); buf=np.empty((1,1,1),np.float32)
    for _ in range(140):                            # march from the front
        q=np.stack([x,Y.ravel(),Z.ravel()],1); d=bodyv(q)-iso; x-=np.clip(d*.8,-.02,.05)
    v,n,f=grid2(np.stack([x,Y.ravel(),Z.ravel()],1).reshape(*Y.shape,3)); 
    if n[:,0].mean()<0: n=-n; f=f[:,::-1]
    return v,n,f
import subprocess
open('/home/claude/real/bv.c','w').write('double body(double,double,double);void bodyv(double*p,int c,double*o){for(int i=0;i<c;i++)o[i]=body(p[3*i],p[3*i+1],p[3*i+2]);}'); subprocess.run('gcc -O3 -march=native -ffast-math -shared -fPIC bv.c body.c -o bv.so -lm',shell=True,check=True); B=ct.CDLL('/home/claude/real/bv.so')
for k,c in enumerate((T0,TS,WW,UU,RF,GG)): B.setcurve(k,c.ctypes.data_as(D))
def bodyv(p): p=np.ascontiguousarray(p,float); o=np.empty(len(p)); B.bodyv(p.ctypes.data_as(D),len(p),o.ctypes.data_as(D)); return o
def hexd(u,v,s):                                   # distance to the wall of a honeycomb
    q=np.stack([u/s,v/s*1.0],1); r=np.array([1,1.7320508]); a=np.mod(q,r)-r/2; b=np.mod(q-r/2,r)-r/2; g=np.where((np.einsum('ij,ij->i',a,a)<np.einsum('ij,ij->i',b,b))[:,None],a,b); g=abs(g); return (.5-np.maximum(g[:,0],g@np.array([.5,.8660254])))*s
for pts,b in ((MID,(0,.50,.19,.43)),(SIDE,(.53,.90,.20,.46))):
    for iso in (-.022,-.034): S=sheet(*b,.0016,iso); y,z=S[0][:,1],S[0][:,2]; m=clip(S,np.minimum(.0030-hexd(y,z,.030),poly(y,z,pts)+.012)); put('grille',m)
S=sheet(.40,.94,.55,.75,.0014,-.012); y,z=S[0][:,1],S[0][:,2]; q=poly(y,z,LAMP); top=line(y,z,[(.445,.590),(.62,.632),(.80,.686),(.888,.711)]); put('drl',clip(S,np.minimum(.0050-top,q-.001)))
S=sheet(.40,.94,.55,.75,.0014,-.020); y,z=S[0][:,1],S[0][:,2]; q=poly(y,z,LAMP); put('blackgloss',clip(S,np.minimum(np.minimum(q-.002,.0145-abs(line(y,z,[(.50,.583),(.68,.609),(.85,.652),(.905,.690)])-.0)),1)))
def ellips(c,r,n=40,e1=1.,e2=1.,rot=None,half=None):
    a=np.linspace(-np.pi/2,np.pi/2,n); b=np.linspace(-np.pi,np.pi,2*n); A,Bb=np.meshgrid(a,b,indexing='ij'); p=lambda t,e:np.sign(t)*abs(t)**e; q=np.stack([p(np.cos(A),e1)*p(np.cos(Bb),e2)*r[0],p(np.cos(A),e1)*p(np.sin(Bb),e2)*r[1],p(np.sin(A),e1)*r[2]],-1)
    if rot is not None: q=q@np.array(rot).T
    v,n_,f=grid2(q+c,True); n_=np.where((np.einsum('ij,ij->i',n_,v-c)<0)[:,None],-n_,n_); return v,n_,f
def rotm(ax,a): c,s=np.cos(a),np.sin(a); return np.array({'x':[[1,0,0],[0,c,-s],[0,s,c]],'y':[[c,0,s],[0,1,0],[-s,0,c]],'z':[[c,-s,0],[s,c,0],[0,0,1]]}[ax])
def at(y,z,iso): x=2.5; 
def surf(y,z,iso):
    x=np.array([2.5]); 
    for _ in range(160): x-=np.clip((bodyv(np.array([[x[0],y,z]]))-iso)*.8,-.02,.05)
    return x[0]
for y,z in ((.575,.603),(.665,.622),(.755,.646)):
    x=surf(y,z,-.040); put('chrome',ellips((x,y,z),(.030,.0215,.0185))); put('lens',ellips((x+.014,y,z),(.024,.0185,.0155)))
# mirrors
def sweep(path,r,seg=20):
    path=np.array(path,float); r=np.broadcast_to(np.array(r,float),(len(path),2)) if np.ndim(r)<2 else np.array(r); t=np.gradient(path,axis=0); t/=np.linalg.norm(t,axis=1,keepdims=True); up=np.array([0,0,1.]); a=np.cross(up,t); a/=np.linalg.norm(a,axis=1,keepdims=True).clip(1e-9); b=np.cross(t,a); w=np.linspace(0,2*np.pi,seg); return grid2(path[:,None]+a[:,None]*(np.cos(w)[:,None]*r[:,None,:1])+b[:,None]*(np.sin(w)[:,None]*r[:,None,1:]),True)
M=ellips((.655,1.035,.955),(.062,.118,.060),60,.75,.8,rotm('z',-.16)@rotm('x',.10)); put('paint',clip(M,M[0][:,2]-.945+.10*(M[0][:,1]-1.03))); put('blackgloss',clip(M,-(M[0][:,2]-.945+.10*(M[0][:,1]-1.03)))); put('blackgloss',sweep([(.68,.80,.875),(.675,.88,.905),(.665,.96,.925),(.66,1.02,.94)],(.030,.010)))
def torus0(c,R,r,rot,seg=16,squash=1): a=np.linspace(0,2*np.pi,96); b=np.linspace(0,2*np.pi,seg); A,B_=np.meshgrid(a,b,indexing='ij'); q=np.stack([r*np.sin(B_),(R+r*np.cos(B_))*np.cos(A),(R+r*np.cos(B_))*np.sin(A)*squash],-1)@np.array(rot).T+c; v,n,f=grid2(q,True); cc=np.stack([0*A,R*np.cos(A),R*np.sin(A)*squash],-1).reshape(-1,3)@np.array(rot).T+c; n=np.where((np.einsum('ij,ij->i',n,v-cc)<0)[:,None],-n,n); return v,n,f
# badge: a ring with an E on the nose
bx=2.14; bz=topz=None
def nose(y,x):                                     # top skin at x,y
    z=1.1
    for _ in range(120): z-=np.clip((bodyv(np.array([[x,y,z]])))*.8,-.02,.05)[0]
    return z
z0=nose(0,2.10); z1=nose(0,2.16); sl=np.arctan2(z0-z1,.06); Rb=rotm('y',-(np.pi/2-sl)); cb=np.array([2.13,0,nose(0,2.13)+.001]); put('chrome',torus0(cb,.030,.0028,Rb),False); m=ellips(cb,(.0022,.029,.029),30,1,1,Rb); put('blackgloss',m,False)
for a,b,c_,d_ in ((-.010,0,.0030,.0165),(.003,.0135,.0125,.0030),(.001,0,.0105,.0030),(.003,-.0135,.0125,.0030)): put('chrome',ellips(cb+Rb@np.array([.0030,a,b]),(.0016,c_,d_),14,.4,.4,Rb),False)
# wipers
def onglass(xr,y,off): x=xr-.34*y*y; return (x,y,np.interp(xr,X,RF)-.085*y*y+off)
for a,b in (((.955,-.50),(.80,.12)),((.955,.08),(.80,.62))): p=[onglass(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,.010) for t in np.linspace(0,1,24)]; put('black',sweep(p,(.006,.007),10),False)
# splitter and skirts
def slab(pts,z0,z1,nm):                            # flat plate from outline (x,y): inner line, outer line
    I,Ou=np.array(pts[0]),np.array(pts[1]); s=lambda P,z:np.column_stack([P,np.full(len(P),z)]); r=np.linspace(0,1,5); zc=(z0+z1)/2;h=(z1-z0)/2; ring=[s(I,z1),s(Ou-(Ou-I)*.06,z1),s(Ou,zc+h*.3),s(Ou,zc-h*.3),s(Ou-(Ou-I)*.06,z0),s(I,z0)]; m=grid2(np.stack(ring,1)); put(nm,m if m[1][:,2][:3].mean()>-2 else m,False)
yy=np.linspace(-.90,.90,120); fx=2.33-.50*abs(yy/.96)**2.5-.05; slab((np.column_stack([fx-.35,yy]),np.column_stack([fx+.075-.02*abs(yy/.9)**6,yy])),.112,.128,'carbon')
xx=np.linspace(-.90,.93,60)
for s in (1,-1): e=.93+.035*np.clip((-xx-.2)/.7,0,1); slab((np.column_stack([xx,s*(e-.15)]),np.column_stack([xx,s*(e+.028)])),.108,.122,'carbon')
# inside
for s in (1,-1):
    y=.36*s; put('seat',ellips((-.12,y,.44),(.27,.235,.085),40,.6,.5),False); put('seat',ellips((-.40,y,.74),(.075,.225,.34),40,.6,.55,rotm('y',-.32)),False); put('seat',ellips((-.525,y,1.045),(.045,.115,.075),30,.7,.6,rotm('y',-.25)),False)
    for q in (.20,-.20): put('seat2',ellips((-.33,y+q,.70),(.085,.045,.27),30,.8,.8,rotm('y',-.32)),False)
put('lining',ellips((.56,0,.76),(.30,.76,.10),50,.5,.4),False); put('lining',ellips((.45,-.36,.865),(.10,.17,.035),30,.7,.7),False); put('lining',ellips((.1,0,.45),(.9,.09,.13),30,.5,.5),False)
w=np.linspace(0,2*np.pi,90); R_=rotm('y',-.42)
def torus(c,R,r,rot,seg=16,squash=1): a=np.linspace(0,2*np.pi,96); b=np.linspace(0,2*np.pi,seg); A,B_=np.meshgrid(a,b,indexing='ij'); q=np.stack([r*np.sin(B_),(R+r*np.cos(B_))*np.cos(A),(R+r*np.cos(B_))*np.sin(A)*squash],-1)@np.array(rot).T+c; v,n,f=grid2(q,True); cc=np.stack([0*A,R*np.cos(A),R*np.sin(A)*squash],-1).reshape(-1,3)@np.array(rot).T+c; n=np.where((np.einsum('ij,ij->i',n,v-cc)<0)[:,None],-n,n); return v,n,f
c=(.27,-.36,.80); put('seat',torus(c,.175,.016,R_),False); put('seat2',ellips(c,(.03,.06,.05),24,.7,.7,R_),False)
# ---------------- wheels (axis = y, outside = +y)
def lathe(prof,seg=160): p=np.array(prof,float); a=np.linspace(0,2*np.pi,seg); q=np.stack([p[:,None,0]*np.sin(a),np.broadcast_to(p[:,None,1],(len(p),seg)),p[:,None,0]*np.cos(a)],-1); return grid2(q,True)
def fix(m,outside): v,n,f=m; g=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); return m
def wheel(R,wd,rr):
    W={}; add=lambda k,m:W.setdefault(k,[]).append(m); hw=wd/2; sh=.028
    prof=[(rr-.012,-hw+.020),(rr+.004,-hw+.004),(rr+.030,-hw-.006),(R-.045,-hw-.007),(R-.020,-hw+.006),(R-.006,-hw+.020),(R-.0015,-hw+.034)]
    for c in (-.078,-.028,.028,.078): prof+=[(R,c-.0085),(R-.001,c-.005),(R-.009,c-.004),(R-.009,c+.004),(R-.001,c+.005),(R,c+.0085)]
    prof+=[(R-.0015,hw-.034),(R-.006,hw-.020),(R-.020,hw-.006),(R-.045,hw+.007),(R-.050,hw+.0075),(R-.052,hw+.0062),(rr+.030,hw+.006),(rr+.022,hw+.0045),(rr+.008,hw-.001),(rr+.002,hw-.010),(rr-.012,hw-.020)]; add('tyre',lathe(prof))
    add('rim',lathe([(rr+.004,hw-.012),(rr+.008,hw-.003),(rr+.004,hw+.0015),(rr-.004,hw+.001),(rr-.010,hw-.006),(rr-.014,hw-.020),(rr-.022,hw-.055),(rr-.026,-hw+.05),(rr-.010,-hw+.01)]))
    for k in range(5):
        for s in (-1,1):
            a0=k*2*np.pi/5; T=np.linspace(0,1,22); pts=[]
            for t in T:
                r=.045+(rr-.012-.045)*t; a=a0+s*(.05+.235*t**1.25) if True else 0; y=hw-.052+.046*t**1.6; h=.026-.012*t+.012*(1-t)**3; b=(.0215-.0075*t+.012*(1-t)**4)+.010*max(0,t-.86)/.14; pts.append((r,a,y,b,h))
            w=np.linspace(0,2*np.pi,29); ring=[]
            for r,a,y,b,h in pts:
                cu=np.sign(np.cos(w))*abs(np.cos(w))**.45*b; sv=np.sign(np.sin(w))*abs(np.sin(w))**.45*h; ta=np.array([np.cos(a),0,-np.sin(a)]); ra=np.array([np.sin(a),0,np.cos(a)]); ring.append(ra*r+np.array([0,y-h,0])+cu[:,None]*ta+sv[:,None]*np.array([0,1.,0]))
            add('rim',grid2(np.stack(ring),True))
    add('rim',lathe([(.0,hw-.036),(.050,hw-.037),(.060,hw-.043),(.066,hw-.058),(.066,-.02)])); add('black',lathe([(0,hw-.030),(.026,hw-.030),(.029,hw-.033),(.030,hw-.04)],60))
    for k in range(5): a=(k+.5)*2*np.pi/5; m=lathe([(0,.012),(.007,.012),(.009,.009),(.0095,-.004)],20); add('chrome',(m[0]+[.047*np.sin(a),hw-.041,.047*np.cos(a)],m[1],m[2]))
    dr=.192; add('disc',lathe([(.075,.028),(dr,.028),(dr+.001,.026),(dr+.001,.002),(dr,.0),(.075,.0)])); add('dark',lathe([(.0,.045),(.070,.045),(.078,.036),(.080,-.01)]))
    H_=[]; 
    for k in range(20):
        for j,r in enumerate((.105,.132,.160,.180)): a=k*2*np.pi/20+j*.085; w=np.linspace(0,2*np.pi,11); c=np.array([r*np.sin(a),.0284,r*np.cos(a)]); v=np.vstack([c,c+np.column_stack([.0036*np.cos(w),0*w,.0036*np.sin(w)])]); f=np.array([[0,i+1,i+2] for i in range(10)]); add('dark',(v,np.tile([0,1.,0],(12,1)),f))
    a=np.linspace(-.52,.52,30)+np.pi*.5; w=np.linspace(0,2*np.pi,33); ring=[]
    for q in a: e=min(1,(1-abs((q-np.pi*.5)/.52))*7+.25); c=np.sign(np.cos(w))*abs(np.cos(w))**.35*.040*e**.4; s=np.sign(np.sin(w))*abs(np.sin(w))**.35*.040*e**.5; ring.append(np.stack([(.170+c)*np.sin(q),.022+s,(.170+c)*np.cos(q)],1))
    W['caliper']=[grid2(np.stack(ring),True)]
    for q in np.linspace(-.25,.25,3)+np.pi*.5: m=ellips((0,0,0),(.020,.006,.020),18); add('caliper',(m[0]+[.170*np.sin(q),.061,.170*np.cos(q)],m[1],m[2]))
    add('dark',lathe([(rr-.03,-hw+.03),(.0,-hw+.03)])); return W
for x,R,wd,rr,track,st in ((1.38,.345,.262,.262,.835,-.30),(-1.36,.352,.318,.262,.835,0)):
    W=wheel(R,wd,rr)
    for s in (1,-1):
        for k,l in W.items():
            for v,n,f in l:
                spin=rotm('y',.35*s+x*.2) if k in('rim','chrome','tyre') else np.eye(3)
                v2=v@spin.T; n2=n@spin.T
                if k=='caliper' or True: v2=v2*[1,s,1]; n2=n2*[1,s,1]; f2=f if s>0 else f[:,::-1]
                r=rotm('z',st); put('w_'+k,(v2@r.T+[x,s*track,R-.004],n2@r.T,f2),False)
def join(l):
    V=[];N=[];F=[];k=0
    for v,n,f in l: V.append(v);N.append(n);F.append(f+k);k+=len(v)
    return np.concatenate(V),np.concatenate(N),np.concatenate(F)
tot=0
for k,l in P.items(): v,n,f=join(l); tot+=len(f); ply(k,v,n,f); print(k,len(f),end='  ')
print('\ntriangles',tot)
