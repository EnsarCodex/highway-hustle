# the edge of the open door and the frame it closes into
import re,numpy as np
src=open('build2.py').read(); i=src.index("O=mesh(H)"); exec(src[:i]); 
B=ct.CDLL('/home/claude/real/bv.so')
for k,c in enumerate((T0,TS,WW,UU,RF,GG)): B.setcurve(k,c.ctypes.data_as(D))
def bodyv(p): p=np.ascontiguousarray(p,float); o=np.empty(len(p)); B.bodyv(p.ctypes.data_as(D),len(p),o.ctypes.data_as(D)); return o
def skin(x,z):
    y=np.full(len(x),1.05)
    for _ in range(200): y-=np.clip(bodyv(np.stack([x,y,z],1))*.75,-.02,.05)
    return y
def strip(off,ins,zmax,name,top):
    p=np.array(DOOR); q=[]; 
    for a,b in zip(p,np.roll(p,-1,0)): q+=[a+(b-a)*t for t in np.linspace(0,1,14)[:-1]]
    q=np.array(q); t=np.roll(q,-1,0)-np.roll(q,1,0); t/=np.linalg.norm(t,axis=1,keepdims=True).clip(1e-9); q=q+off*np.stack([t[:,1],-t[:,0]],1)
    k=np.argmax((q[:,1]>zmax)); q=np.roll(q,-k,0); q=q[q[:,1]<=zmax]; 
    if top: q=np.vstack([q,[[x,zmax] for x in np.linspace(q[-1,0],q[0,0],40)]])
    y=skin(q[:,0],q[:,1]); Q=np.stack([np.stack([q[:,0],y-.0015-(y-ins)*s,q[:,1]],1) for s in (0,.02,.1,.3,.32,.6,1)],1); Q[:,4:,:]-=0; i=np.arange(Q.shape[0]*7).reshape(-1,7); a=np.stack([i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:]],-1).reshape(-1,4); f=np.concatenate([a[:,[0,1,2]],a[:,[0,2,3]]]); v=Q.reshape(-1,3); c=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); n=np.zeros_like(v); [np.add.at(n,f[:,j],c) for j in range(3)]; n/=np.linalg.norm(n,axis=1,keepdims=True).clip(1e-12)
    ply(name,v*[1,-1,1],n*[1,-1,1],f); print(name,len(f))
strip(-.003,.79,.859,'drim',True); strip(.003,.745,.90,'jamb',False)
