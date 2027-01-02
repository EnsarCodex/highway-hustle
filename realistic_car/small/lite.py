# makes a light game version of a realistic car: python3 lite.py CAR
import sys,os,re,json,zlib,base64,numpy as np,pyfqmr
from scipy.spatial import cKDTree
R='/home/claude/real/'
def ply(f):
    b=open(f,'rb').read(); e=b.index(b'end_header\n')+11; h=b[:e].decode('latin1'); nv=int(re.search(r'vertex (\d+)',h)[1]); nf=int(re.search(r'face (\d+)',h)[1]); pr=re.findall(r'property float (\w+)',h); k=len(pr)
    v=np.frombuffer(b,'<f4',nv*k,e).reshape(nv,k); F=np.frombuffer(b,np.dtype([('n','u1'),('i','<i4',3)]),nf,e+nv*k*4)['i']; assert pr[:6]==['x','y','z','nx','ny','nz'] or 1
    return v[:,:3].astype(float),(v[:,3:6].astype(float) if 'nx' in pr else None),F
KEEP={'paint','dpaint','glass','carbon'}
SKIP={'w_letter','i_thread','i_dthread','i_icon','scr1','scr2','scr3','i_belt','lining'}
T=dict(paint=17000,dpaint=2500,black=3500,blackgloss=2000,carbon=2500,grille=3500,chrome=1500,glass=1200,dglass=300,nametag=2600,platew=300,gold=500,enamel=400,led=900,drl=500,lens=500,exh=700,tailback=400,tailglass=300,i_satin=700,i_dsatin=500,jamb=400,drim=400,i_redplastic=400,mirror=80,i_mirror=20,i_blackgloss=700,i_leather=5500,i_redleather=1200,i_dleather=700,i_trim=1200,i_chrome=900,i_carpet=400,i_dchrome=200,w_rim=3200,w_rimface=700,w_tyre=3600,w_disc=250,w_caliper=200,w_callet=150,w_capchrome=150,w_capgold=250,w_capenamel=120)
def lite(v,n,F,tg):
    q=np.round(v/2e-5).astype(np.int64); _,a,inv=np.unique(q,axis=0,return_index=True,return_inverse=True); inv=inv.ravel(); W=v[a]; G=inv[F]; G=G[(G[:,0]!=G[:,1])&(G[:,1]!=G[:,2])&(G[:,0]!=G[:,2])]
    if len(G)>tg:
        s=pyfqmr.Simplify(); s.setMesh(W,G.astype(np.int32)); s.simplify_mesh(target_count=tg,aggressiveness=4,preserve_border=False,verbose=False); W,G,_=s.getMesh()
    g=.0015
    while len(G)>tg*1.15 and g<.05:                       # many tiny separate pieces: melt points that are close together, then shrink again
        q=np.round(W/g).astype(np.int64); _,a,inv=np.unique(q,axis=0,return_index=True,return_inverse=True); W=W[a]; G=inv.ravel()[G]; G=G[(G[:,0]!=G[:,1])&(G[:,1]!=G[:,2])&(G[:,0]!=G[:,2])]
        _,a=np.unique(np.sort(G,1),axis=0,return_index=True); G=G[np.sort(a)]
        if len(G)>tg: s=pyfqmr.Simplify(); s.setMesh(W,G.astype(np.int32)); s.simplify_mesh(target_count=tg,aggressiveness=6,preserve_border=False,verbose=False); W,G,_=s.getMesh()
        g*=1.5
    P=W[G]; fn=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]); L=np.linalg.norm(fn,axis=1); ok=L>1e-12; G=G[ok]; fn=fn[ok]/L[ok,None]
    if n is None: n=np.zeros_like(v); [np.add.at(n,F[:,k],np.cross(v[F[:,1]]-v[F[:,0]],v[F[:,2]]-v[F[:,0]])) for k in range(3)]; n/=np.linalg.norm(n,axis=1)[:,None]+1e-12
    f0=np.cross(v[F[:,1]]-v[F[:,0]],v[F[:,2]]-v[F[:,0]])
    if np.median(np.sign((n[F[:,0]]*f0).sum(1)))<0: n=-n; 
    _,I=cKDTree(v).query(W,k=min(24,len(v))); N=n[I]; c=np.zeros((len(G),3,3))
    for k in range(3): M=N[G[:,k]]; d=np.einsum('ijk,ik->ij',M,fn); w=(d>.55)*1.; x=(M*w[...,None]).sum(1); bad=np.linalg.norm(x,axis=1)<1e-6; x[bad]=fn[bad]; c[:,k]=x/np.linalg.norm(x,axis=1)[:,None]
    return W,G,c
def blend(W,G,c,it=3):                          # smooth reflections: every point takes a bit of its neighbours, sharp edges stay sharp
    r=np.concatenate([G.reshape(-1,1)*1.,np.round(c.reshape(-1,3)*400)],1); _,a,i=np.unique(r,axis=0,return_index=True,return_inverse=True); i=i.ravel(); N=c.reshape(-1,3)[a]; X=W[G.ravel()[a]]; t=i.reshape(-1,3); E=np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]); E=np.unique(np.concatenate([E,E[:,::-1]]),axis=0); N0=N; el=np.linalg.norm(X[E[:,0]]-X[E[:,1]],axis=1); w0=np.exp(-(el/.12)**2)
    for _ in range(it):
        d=(N[E[:,0]]*N[E[:,1]]).sum(1); w=w0*(d>.90); S=N*1.0; np.add.at(S,E[:,0],N[E[:,1]]*w[:,None]); N=S/np.linalg.norm(S,axis=1)[:,None]
    return N[i].reshape(-1,3,3)
def wheel0(v,n,F,car): # one straight wheel with its middle at 0,0,0. the game copies it to the four corners
    f=car=='hauler'; X,Y,Z=(1.44,-.862,.180) if f else (-1.36,-.835,.348); q=v[F].mean(1); m=(abs(q[:,0]-X)<.62)&(q[:,1]<-.5); F=F[m]; u,i=np.unique(F,return_inverse=True); v=v[u]-[X,Y,Z]; n=None if n is None else n[u]
    if f: a=.30; M=np.array([[np.cos(a),np.sin(a),0],[-np.sin(a),np.cos(a),0],[0,0,1]]); v=v@M; n=None if n is None else n@M
    return v,n,i.reshape(-1,3)
def pack(car):
    d=R+('m/' if car=='gt' else f'cars/{car}/m/'); out={}; blob=[]; tot=0
    for f in sorted(os.listdir(d)):
        k=f[:-4]
        if k in SKIP or not f.endswith('.ply'): continue
        v,n,F=ply(d+f)
        if k[:2]=='w_': v,n,F=wheel0(v,n,F,car)
        if not len(F): continue
        if k=='black':
            pv=ply(d+'platew.ply')[0]; a=pv.min(0)-.012; b=pv.max(0)+.012; m=((v[F].mean(1)>a)&(v[F].mean(1)<b)).all(1); A=lite(v,n,F[~m],T[k]); Z=lite(v,n,F[m],1500); W=np.r_[A[0],Z[0]]; G=np.r_[A[1],Z[1]+len(A[0])]; c=np.r_[A[2],Z[2]]
        else: W,G,c=lite(v,n,F,T.get(k,350))
        c=blend(W,G,c) if k in KEEP else c; lo=W.min(0); sz=np.maximum(np.ptp(W,axis=0),1e-6); B=16383 if k in KEEP else 4095; p=np.round((W-lo)/np.maximum(sz,sz.max()*.02)*B).astype(int); sz=np.maximum(sz,sz.max()*.02); q=np.round(c*110).astype(int)*(k in KEEP)
        rows=np.concatenate([p[G].reshape(-1,3),q.reshape(-1,3)],1); u,idx=np.unique(rows,axis=0,return_inverse=True); idx=idx.ravel()
        # triangle order + new vertex numbers in order of first use: packs much smaller
        tri=idx.reshape(-1,3); tri=tri[np.argsort(tri.min(1),kind='stable')]; fl=tri.ravel(); _,first=np.unique(fl,return_index=True); order=fl[np.sort(first)]; rn=np.empty(len(u),int); rn[order]=np.arange(len(order)); u=u[order]; fl=rn[fl]
        hi=np.r_[-1,np.maximum.accumulate(fl)[:-1]]; di=(hi+1-fl).astype(np.uint16); dv=np.diff(u[:,:3],axis=0,prepend=0); zz=((dv<<1)^(dv>>31)).astype(np.uint16)
        b=b''.join([zz.T.astype('<u2').tobytes(),u[:,3:].T.astype(np.int8).tobytes(),di.astype('<u2').tobytes()]) ; 
        def split(a): a=np.frombuffer(a,np.uint8).reshape(-1,2); return a[:,0].tobytes()+a[:,1].tobytes()
        b=split(zz.T.astype('<u2').tobytes())+(u[:,3:].T.astype(np.int8).tobytes() if k in KEEP else b'')+split(di.astype('<u2').tobytes())
        out[k]=[len(u),len(di),int(k in KEEP),*[round(float(x),5) for x in (*lo,*sz)]]; blob.append(b); tot+=len(di)//3
    j=json.dumps(out,separators=(',',':')).encode(); raw=len(j).to_bytes(4,'little')+j+b''.join(blob); co=zlib.compressobj(9,zlib.DEFLATED,15); z=co.compress(raw)+co.flush()
    open(car+'.bin','wb').write(z); wh=sum(v[1]//3 for k,v in out.items() if k[:2]=='w_'); print(car,'triangles',tot+3*wh,'KB inside the html',round(len(z)*4/3/1024),flush=True)
for c in sys.argv[1:]: pack(c)
