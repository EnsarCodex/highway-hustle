s=open('build.py').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)>=1,a[:60]; s=s.replace(a,b) if n==0 else s.replace(a,b,n)
# ---- rear regions
rep("def fields(m):","""TAIL=rnd([(-.5,.722),(.60,.722),(.90,.700),(.945,.735),(.90,.790),(.78,.796),(-.5,.790)],.016); PLATE=rnd([(-.5,.455),(.285,.455),(.300,.600),(-.5,.600)],.02)
DIFF=rnd([(-.5,.10),(.66,.10),(.76,.30),(.70,.375),(.30,.390),(.24,.375),(-.5,.375)],.03); HOLES=('lamp','mid','side','vent','int','hv','tail','plate')
def fields(m):""")
rep("    from numpy import interp; rail","    Bv=L_(-1.75-x,(-nx-.05)*.3); g['tail']=L_(poly(y,z,TAIL),Bv); g['plate']=L_(poly(y,z,PLATE),Bv); g['diff']=L_(poly(y,z,DIFF),L_(-1.9-x,.3))\n    from numpy import interp; rail")
rep("(('lamp','lampglass'),('mid',None),('side',None),('vent',None),('int',None),('hv',None))","(('lamp','lampglass'),('tail','tailglass'),('mid',None),('side',None),('vent',None),('int',None),('hv',None),('plate',None),('diff','carbon'))")
rep("('lamp','mid','side','vent','int','hv')","HOLES",0)
# ---- the right front door is its own part, so it can open
rep("w=cut(body,'win'); put('blackgloss',cut(w,'pil')); put('glass',cut(w,'pil',-1))","""w=cut(body,'win'); put('blackgloss',cut(w,'pil')); w=cut(w,'pil',-1); sg=lambda m:np.minimum.reduce([m[0][:,1]-.45,(abs(m[1][:,1])-.55)*.3,m[0][:,0]+.485+.30*(m[0][:,2]-.9),1.0-m[0][:,0]])
q=clip(w,sg(w)); put('glass',clip(w,-sg(w))); P.setdefault('glass',[]).append(q); P.setdefault('dglass',[]).append((q[0]*[1,-1,1],q[1]*[1,-1,1],q[2][:,::-1]))""")
rep("L1=gaps(body,SC,(0,2),DOOR); ","""HAND=rnd([(-.41,.690),(-.41,.722),(-.21,.722),(-.21,.690)],.016,8)
L1=gaps(body,SC,(0,2),DOOR); dm=clip(L1[1],.86-L1[1][0][:,2]); L1[1]=clip(L1[1],L1[1][0][:,2]-.86)
for m in gaps(dm,SC,(0,2),HAND,.0022): P.setdefault('paint',[]).append(m); P.setdefault('dpaint',[]).append((m[0]*[1,-1,1],m[1]*[1,-1,1],m[2][:,::-1]))
""")
rep("L2=[q for m in L1 for q in gaps(m,SC,(0,2),[(-1.03","L2=[q for m in L1 for q in gaps(m,SC,(0,2),[(-1.03")
# ---- badge
i=s.index("put('chrome',torus0(cb,.030"); j=s.index("# wipers"); s=s[:i]+"""BL=np.load('b/logo.npz'); BW=np.load('b/words.npz')
def emboss(sd,scale,step,depth,bevel,base=0.,off=0.):    # flat art -> metal with soft edges. u right, v up, w out
    import cv2; h,w=sd.shape; px=scale; W_,H_=w*px,h*px; nx,ny=max(8,int(W_/step)),max(8,int(H_/step)); a=cv2.resize(sd,(nx,ny),interpolation=cv2.INTER_AREA)
    U,V=np.meshgrid((np.arange(nx)+.5)/nx*W_-W_/2,H_/2-(np.arange(ny)+.5)/ny*H_,indexing='xy'); d=(a-off); return U,V,d
def art(key,size,step,depth,bevel,base,place,src=None,off=0.):   # size: badge half width, or letter height
    sd=(BL if key in BL.files else BW)[key]; logo=key in BL.files; px=size/(800 if logo else 1); 
    if not logo: px=size/WH[key]
    U,V,d=emboss(sd,px,step,depth,bevel,off=off); d=d*size; t=np.clip(d/bevel,0,1); w=base+depth*np.sin(t*np.pi/2); w=np.where(d<0,base,w)
    m=grid2(np.stack([U,V,w],-1)); n=m[1]; n=np.where(n[:,2:]<0,-n,n); m=clip((m[0],n,m[2]),d.ravel()); return place(m)
WH={k:BW[k].shape[0]-13 for k in BW.files}
def frame(c,u,v,w):
    B_=np.array([u,v,w],float); return lambda m:(m[0]@B_+c,m[1]@B_,m[2])
def badge(size,place,step=None,base=0.,pre='',mirror=False,dep=1.):
    st=step or size/170
    put(pre+'chrome',art('metal',size,st,size*.075*dep,size*.035,base,place),False); put(pre+'gold',art('sun',size,st,size*.06*dep,size*.03,base,place),False); put(pre+'enamel',art('shield',size,st*2,size*.018*dep,size*.03,base,place),False)
def curvx(m,x0): return m
F=frame(cb-Rb@np.array([.0035,0,0]),Rb@[0,1.,0],Rb@[0,0,1.],Rb@[1.,0,0])
def onnose(m): v,n,f=F(m); return v,n,f
badge(.050,onnose,base=.0035)
"""+s[j:]
# ---- rear parts, letters
rep("# inside\n","""def march(y,z,iso=0.):
    y=np.asarray(y,float).ravel(); z=np.asarray(z,float).ravel(); x=np.full(len(y),-2.55)
    for _ in range(150): x+=np.clip((bodyv(np.stack([x,y,z],1))-iso)*.75,-.02,.05)
    return x
def bsheet(y0,y1,z0,z1,h,iso):
    Y,Z=np.meshgrid(np.arange(y0,y1,h),np.arange(z0,z1,h),indexing='ij'); v,n,f=grid2(np.stack([march(Y,Z,iso).reshape(Y.shape),Y,Z],-1)); s=np.sign(-n[:,0:1]); return v,n*s,f[:,::-1] if n[:,0].mean()>0 else f
S=bsheet(-.0,.955,.69,.81,.0015,-.014); y,z=S[0][:,1],S[0][:,2]; q=poly(y,z,TAIL); mid=line(y,z,[(-.1,.757),(.62,.757),(.80,.752),(.915,.735)])
put('led',clip(S,np.minimum(.0052-mid,q-.004)))
e=abs(q-.0105); put('led2',clip(S,np.minimum(np.minimum(.0018-e,y-.44),.93-y)))
S=bsheet(-.0,.955,.69,.81,.003,-.020); y,z=S[0][:,1],S[0][:,2]; put('tailback',clip(S,poly(y,z,TAIL)+.012))
def onrear(yc,zc,k=1.):
    def f(m):
        v,n,fc=m; y=yc-v[:,0]; z=zc+v[:,1]; e=.004; x=march(y,z); dy=(march(y+e,z)-march(y-e,z))/(2*e); dz=(march(y,z+e)-march(y,z-e))/(2*e); N_=np.stack([-np.ones(len(y)),dy,dz],1); N_/=np.linalg.norm(N_,axis=1,keepdims=True)
        U_=np.stack([-dy,-np.ones(len(y)),0*y],1); U_/=np.linalg.norm(U_,axis=1,keepdims=True); V_=np.cross(N_,U_); return np.stack([x,y,z],1)+N_*v[:,2:],n[:,:1]*U_+n[:,1:2]*V_+n[:,2:]*N_,fc
    return f
put('chrome',art('hustle',.046,.0006,.0045,.0035,-.001,onrear(0,.660)),False)
put('chrome',art('gt',.040,.0006,.0040,.003,-.001,onrear(-.66,.650)),False)
# number plate
xp=march([0.],[.528])[0]+.004; pz=lambda m:frame(np.array([xp,0,.527]),[0,-1,0],[.06,0,1],[-1,0,.06])(m)
def rr2(w,h,r,step=.002): 
    U,V=np.meshgrid(np.linspace(-w/2,w/2,int(w/step)),np.linspace(-h/2,h/2,int(h/step))); qx=abs(U)-w/2+r;qy=abs(V)-h/2+r; d=np.hypot(np.maximum(qx,0),np.maximum(qy,0))+np.minimum(np.maximum(qx,qy),0)-r; return U,V,-d
def platep(w,h,r,dep,bev,base,hole=None):
    U,V,d=rr2(w,h,r,.001); d=d if hole is None else np.minimum(d,hole-d); m=grid2(np.stack([U,V,base+dep*np.sin(np.clip(d/bev,0,1)*np.pi/2)],-1)); n=np.where(m[1][:,2:]<0,-m[1],m[1]); return clip((m[0],n,m[2]),d.ravel()+1e-5)
put('platew',pz(platep(.50,.112,.010,.003,.002,0)),False); put('black',pz(platep(.496,.108,.009,.0012,.0008,.003,.0025)),False); put('black',pz(art('hustle2',.066,.0008,.0015,.001,.003,lambda m:(m[0]+[.035,0,0],m[1],m[2]))),False); badge(.030,lambda m:pz((m[0]+[-.205,0,0],m[1],m[2])),base=.003)
for s_ in (1,-1): put('platelamp',(lambda m:(m[0]+[xp-.006,s_*.12,.594],m[1],m[2]))(ellips((0,0,0),(.008,.03,.003),20,.5,.5)),False)
# four exhaust pipes and the diffuser fins
def pipe(yc,zc,R,x0,x1): 
    pr=np.array([(R-.010,x1),(R-.010,x0+.012),(R-.007,x0+.002),(R-.003,x0),(R+.001,x0+.004),(R+.001,x1)]); a=np.linspace(0,2*np.pi,120); t=np.array([np.interp(np.linspace(0,5,60),range(6),pr[:,k]) for k in (0,1)]).T
    return fixn(grid2(np.stack([np.broadcast_to(t[:,None,1],(60,120)),yc+t[:,None,0]*np.cos(a),zc+t[:,None,0]*np.sin(a)],-1),True))
def fixn(m): return m
for yc in (.40,.525):
    x0=march([yc],[.335])[0]-.035
    m=pipe(yc,.318,.053,x0,x0+.28); put('exh',m); m=ellips((x0+.20,yc,.318),(.004,.045,.045),30); put('black',m); put('black',ellips((x0+.045,yc,.318),(.016,.063,.063),50,.25,1.,rotm('y',0)))
for yc in (.0,.13,.255,.64):
    zz=np.linspace(.105,.30,30); xo=march(np.full(30,min(yc,.62)),zz,0)-.030-.02*np.linspace(1,0,30); m=np.stack([np.stack([x_,np.full(30,yc+o),zz],1) for x_,o in ((xo+.30,-.004),(xo+.004,-.004),(xo,-.0015),(xo,.0015),(xo+.004,.004),(xo+.30,.004))],1); put('carbon',grid2(m),yc>0)
put('foglamp',ellips((march([0.],[.16])[0]-.016,0,.185),(.012,.05,.012),30,.4,.4),False)
# letters low on the doors, door handles, mirror glass, roof fin
def onside(sg,xc,zc):
    def f(m):
        v,n,fc=m; x=xc+(-sg)*v[:,0]; z=zc+v[:,1]; y=np.full(len(x),1.05)
        for _ in range(120): y-=np.clip(bodyv(np.stack([x,y,z],1))*.75,-.02,.05)
        return np.stack([x,sg*(y+v[:,2]),z],1),np.stack([-sg*n[:,0],sg*n[:,2],n[:,1]],1),fc
    return f
for sg in (1,-1): m=art('full',.030,.0005,.0022,.0018,-.0005,onside(sg,.10,.262)); (put('chrome',m,False) if sg>0 else P.setdefault('dchrome',[]).append(m))
for sg in (1,-1): 
    m=onside(sg,-.31,.706)(platep(.185,.024,.010,.004,.003,.0005)); P.setdefault('paint' if sg>0 else 'dpaint',[]).append(m)
for sg in (1,-1): put('mirror',(lambda m:(m[0]*[1,sg,1],m[1]*[1,sg,1],m[2]))(ellips((.5905,1.030,.950),(.0065,.090,.041),40,1,.8,rotm('z',-.12))),False)

# inside -> made by interior.py
""")
i=s.index("for s in (1,-1):\n    y=.36*s"); j=s.index("# ---------------- wheels"); s=s[:i]+s[j:]
# ---- branded wheels
rep("add('rim',grid2(np.stack(ring),True))\n    add('rim',lathe([(.0,","m=grid2(np.stack(ring),True); cc=np.repeat(np.array([[r*np.sin(a),y-h,r*np.cos(a)] for r,a,y,b,h in pts]),29,0); n_=np.where((np.einsum('ij,ij->i',m[1],m[0]-cc)<0)[:,None],-m[1],m[1]); m=(m[0],n_,m[2]); add('rimface',clip(m,m[1][:,1]-.88)); add('rim',clip(m,.88-m[1][:,1]))\n    add('rim',lathe([(.0,")
rep("add('black',lathe([(0,hw-.030),(.026,hw-.030),(.029,hw-.033),(.030,hw-.04)],60))","add('black',lathe([(0,hw-.026),(.030,hw-.026),(.0325,hw-.029),(.033,hw-.04)],90)); add('chrome',lathe([(.031,hw-.0262),(.0322,hw-.0252),(.0340,hw-.027),(.0345,hw-.04)],90))")
rep(".047*np.sin(a),hw-.041,.047*np.cos(a)",".0505*np.sin(a),hw-.041,.0505*np.cos(a)")
rep("add('rim',lathe([(rr+.004,hw-.012)","add('rimface',lathe([(rr+.0045,hw-.0112),(rr+.0085,hw-.0025),(rr+.0045,hw+.0021),(rr-.0035,hw+.0016)])); add('rim',lathe([(rr+.004,hw-.012)")
i=s.index("    for q in np.linspace(-.25,.25,3)+np.pi*.5: m=ellips"); j=s.index("    add('dark',lathe([(rr-.03,-hw+.03)"); s=s[:i]+s[j:]
rep("    for s in (1,-1):\n        for k,l in W.items():","""    hw=wd/2; prf=np.array([(.262-.012,hw-.020),(.264,hw-.010),(.270,hw-.001),(.284,hw+.0045),(.292,hw+.006),(R-.052,hw+.0062),(R-.050,hw+.0075),(R-.045,hw+.007),(R-.020,hw-.006),(R-.006,hw-.020)]); prf=prf[np.argsort(prf[:,0])]
    def arc(s,a0,r0,yf,up=1):
        def f(m):
            v,n,fc=m; r=r0+v[:,1]; a=a0-s*v[:,0]/r0; y=yf(r)+v[:,2]; S_,C_=np.sin(a),np.cos(a); return np.stack([r*S_,y,r*C_],1),np.stack([-s*n[:,0]*C_+n[:,1]*S_,n[:,2],s*n[:,0]*S_+n[:,1]*C_],1),fc
        return f
    for s in (1,-1):
        T={}
        for a0 in (0,np.pi): T.setdefault('letter',[]).append(art('full',.021,.0005,.0010,.0008,.0003,arc(s,a0+.35,.3015,lambda r:np.interp(r,prf[:,0],prf[:,1]))))
        for a0 in (np.pi/2,-np.pi/2): T['letter'].append(art('gt',.021,.0005,.0010,.0008,.0003,arc(s,a0+.35,.3015,lambda r:np.interp(r,prf[:,0],prf[:,1]))))
        T['callet']=[art('hustle2',.024,.0004,.0012,.0008,.0618,arc(s,np.pi/2,.170,lambda r:0*r))]
        for nm,ky,dp in (('chrome','metal',.0020),('gold','sun',.0016),('enamel','shield',.0006)): T.setdefault('cap'+nm,[]).append(art(ky,.0270,.00025,dp,.0008,0.,frame(np.array([0,hw-.0262,0]),[-s,0,0],[0,0,1],[0,1,0])))
        for k,l in list(W.items())+list(T.items()):""")
rep("if k in('rim','chrome','tyre')","if k in('rim','rimface','chrome','tyre','letter')")
rep("g=fields(G); a=aux(G[0]); m=clip(G,np.minimum(-g['win']+.012","g=fields((G[0]+G[1]*.0305,G[1],G[2])); a=aux(G[0]); m=clip(G,np.minimum(-g['win']+.012")
rep("G=mesh(H,-.010); G=clip(G,G[0][:,1]+1e-9); g=fields(G)","G=mesh(H,-.010); G=clip(G,G[0][:,1]+1e-9); g=fields((G[0]+G[1]*.0102,G[1],G[2]))")
rep("up+.05",'up+.05') if 0 else None
rep(".95-G[0][:,0]))); put('lining',m)",".95-G[0][:,0]))); put('lining',m,False); dr_=np.minimum(poly(m[0][:,0],m[0][:,2],DOOR)-.004,.96-m[0][:,2]); dr_=np.where(m[0][:,1]>.45,dr_,-1); m=clip(m,-dr_); P['lining'].append((m[0]*[1,-1,1],m[1]*[1,-1,1],m[2][:,::-1]))")
rep("-g['win']-.02)); put('black',m)","-g['win']-.02)); put('black',m,False); dr_=np.minimum(poly(m[0][:,0],m[0][:,2],DOOR)-.012,.96-m[0][:,2]); m=clip(m,-np.where(m[0][:,1]>.45,dr_,-1)); P['black'].append((m[0]*[1,-1,1],m[1]*[1,-1,1],m[2][:,::-1]))")
rep("put('blackgloss',cut(body,'win',1,-.013));","dsp(cut(body,'win',1,-.013),'blackgloss','dframe');")
rep("w=cut(body,'win'); put(","def dsp(m,k,dk):            # the strip under the window belongs to the door\n    g=lambda q:np.minimum(poly(q[0][:,0],q[0][:,2],DOOR),.046-aux(q[0])[:,5]); a=clip(m,-g(m)); b=clip(m,g(m)); put(k,a); P.setdefault(k,[]).append(b); P.setdefault(dk,[]).append((b[0]*[1,-1,1],b[1]*[1,-1,1],b[2][:,::-1]))\nw=cut(body,'win'); put(")
rep("dm=clip(L1[1],.86-L1[1][0][:,2]); L1[1]=clip(L1[1],L1[1][0][:,2]-.86)","dm=clip(L1[1],.86-L1[1][0][:,2]); hi=clip(L1[1],L1[1][0][:,2]-.86); dsp(hi,'paint','dpaint'); L1.pop(1)")
rep("abs(x+.40+.30*(z-.9))","abs(x+.485+.30*(z-.9))")
open('build2.py','w').write(s)
