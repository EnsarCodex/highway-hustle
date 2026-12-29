import sys; from shot import *; import os
B_='/home/claude/real/b/'; MM='/home/claude/real/m/'
def tex(f,s,sy=None): return {'type':'bitmap','filename':B_+f,'raw':True,'to_uv':S4().scale((s,sy or s,1))}
def allmats(cabin):
    pr=lambda c,**k:{'type':'twosided','b':dict({'type':'principled','base_color':rgb(*c)},**k)}
    def bump(c,f,s,h,**k): return {'type':'twosided','b':{'type':'bumpmap','t':tex(f,s),'scale':h,'b':dict({'type':'principled','base_color':rgb(*c)},**k)}}
    cond=lambda m,a:{'type':'twosided','b':{'type':'roughconductor','material':m,'alpha':a}}
    M=mats(); 
    if cabin: [M.pop(k) for k in ('glass','lampglass')]
    carb={'type':'twosided','b':{'type':'principled','base_color':{'type':'bitmap','bitmap':mi.Bitmap((np.array(Image.open(B_+'carbon.png'),np.float32)[...,None].repeat(3,-1)/255*.13+.006).astype(np.float32)),'raw':True,'to_uv':S4().scale(6)},'roughness':.32,'metallic':.35,'clearcoat':1.,'clearcoat_gloss':.985}}
    chrome=cond('Al',.05); M.pop('seat',0); M.pop('seat2',0); M.pop('w_black',0); M['lining']=pr((.13,.125,.12),roughness=.95)
    M.update(tailglass={'type':'thindielectric','int_ior':1.5,'specular_transmittance':rgb(.85,.10,.07)},gold=pr((.95,.52,.08),roughness=.22,metallic=.9),enamel=pr((.36,.004,.008),roughness=.12,clearcoat=1.),tailback=pr((.05,.004,.004),roughness=.3),platew=pr((.80,.81,.82),roughness=.35),exh=cond('Cr',.10),mirror=cond('Ag',.01),dpaint=M['paint'],dframe=M['blackgloss'],dchrome=chrome,drim=M['paint'],jamb=M['paint'],
      w_rim=pr((.010,.010,.011),roughness=.14,clearcoat=1.),w_rimface=pr((.62,.63,.65),roughness=.20,metallic=1.,anisotropic=.5),w_black=pr((.012,.012,.012),roughness=.3),w_letter=pr((.42,.42,.41),roughness=.7),w_callet=pr((.02,.02,.02),roughness=.3),w_capchrome=chrome,w_capgold=pr((.95,.52,.08),roughness=.22,metallic=.9),w_capenamel=pr((.36,.004,.008),roughness=.12,clearcoat=1.))
    if not cabin: M['dglass']=M['glass']={'type':'thindielectric','int_ior':1.5,'specular_transmittance':rgb(.80,.83,.83)}
    le=dict(roughness=.46,specular=.42); I=dict(leather=bump((.055,.052,.053),'grain.png',2.6,.0009,**le),redleather=bump((.42,.014,.016),'grain.png',2.6,.0009,**le),alcantara=bump((.030,.029,.030),'fuzz.png',2.4,.003,roughness=.95,specular=.2,sheen=.8),carbon=carb,carpet=bump((.060,.058,.060),'fuzz.png',2.2,.006,roughness=1.,specular=.1,sheen=.5),mat=bump((.045,.043,.044),'fuzz.png',1.8,.008,roughness=1.,specular=.1),trim=bump((.050,.048,.050),'grain.png',2.6,.0008,roughness=.7),belt=bump((.40,.008,.012),'carbon.png',9,.002,roughness=.7),thread=pr((.70,.03,.03),roughness=.6),chrome=chrome,gold=M['gold'],enamel=M['enamel'],black=pr((.012,.012,.013),roughness=.5),redplastic=pr((.45,.008,.010),roughness=.2,clearcoat=1.),metal=cond('Al',.22),satin=cond('Al',.17),blackgloss=M['blackgloss'],icon=pr((.8,.8,.8),roughness=.5),mirror=cond('Ag',.01),grillb=pr((.008,.008,.008),roughness=.8))
    for k in ('redleather','leather','thread','chrome','satin','grillb'): I['d'+k]=I[k]
    return M,I
SCR={'scr1':1.9,'scr2':1.7,'scr3':1.6}
def car2(open_=0,cabin=False,lights=1.,scr=1.):
    M,I=allmats(cabin); d={}; T=S4().translate((.79,-.88,0)).rotate((0,0,1),open_).translate((-.79,.88,0)); door={'dpaint','dchrome','drim','dglass','dframe'}
    for k,b in M.items():
        if open_ and k=='dglass': continue
        if not os.path.exists(MM+k+'.ply'): print('no',k); continue
        d['m_'+k]={'type':'ply','filename':MM+k+'.ply','bsdf':b,**({'to_world':T} if k in door else {})}
    for k,b in I.items(): d['i_'+k]={'type':'ply','filename':MM+'i_'+k+'.ply','bsdf':b,**({'to_world':T} if k in ('dredleather','dleather','dthread','dchrome','dsatin','dgrillb') else {})}
    def em(k,f,c,t=False): d[k]={'type':'ply','filename':MM+f+'.ply','bsdf':{'type':'diffuse','reflectance':.05},'emitter':{'type':'area','radiance':rgb(*c)},**({'to_world':T} if t else {})}
    em('drl','drl',(26,26.8,28.6)); em('led','led',(20*lights,.55*lights,.30*lights)); em('led2','led2',(7*lights,.15*lights,.08*lights)); em('pl','platelamp',(2,2,1.85)); em('fog','foglamp',(5*lights,.1*lights,.06*lights)); em('am','i_ambient',(5*scr,.14*scr,.10*scr)); em('dam','i_dambient',(5*scr,.14*scr,.10*scr),True); em('roof','i_rooflamp',(16*scr,14*scr,11*scr))
    for k,g in SCR.items():
        a=(np.array(Image.open(B_+k+'.png').convert('RGB'),np.float32)/255)**2.2*g*scr; d[k]={'type':'ply','filename':MM+k+'.ply','bsdf':({'type':'diffuse','reflectance':rgb(.004,.004,.005)} if cabin else {'type':'plastic','diffuse_reflectance':rgb(.004,.004,.005)}),'emitter':{'type':'area','radiance':{'type':'bitmap','bitmap':mi.Bitmap(a),'raw':True,'wrap_mode':'clamp'}}}
    return d
V={'hero':((5.95,-4.25,1.32),(.20,.08,.47),33.5),'rear':((-5.9,-3.75,1.10),(-.25,.05,.52),33),'rear2':((-6.3,-1.3,.85),(-1.,0,.55),24),'door':((-1.05,-4.5,1.45),(.12,-.35,.62),36),'cabin':((-.50,.02,1.065),(.42,.04,.755),86),'wheel':((2.75,-2.85,.56),(1.37,-.88,.355),26.5),'seats':((.33,-.52,1.00),(-.36,.06,.70),90),'nose':((4.2,-.9,1.05),(1.95,-.12,.62),24)}
def scene(view,W,H_,spp,lab=False):
    o,t,f=V[view]; ap,fd=(0,1)
    if view=='wheel': ap,fd=.010,float(np.linalg.norm(np.array(o)-[1.38,-.95,.37]))
    s=cam(o,t,f,W,H_,spp,ap,fd); d=studio(s); [d.pop(k) for k in list(d) if k.startswith('m_')]
    if view=='cabin':
        d={'type':'scene','integrator':{'type':'path','max_depth':9,'rr_depth':5},'s':s,'env':{'type':'envmap','bitmap':mi.Bitmap(np.load(B_+'env.npy')),'to_world':S4().rotate((1,0,0),90),'scale':1.}}; d['f1']=light((-.80,0,1.08),(.5,0,.55),.55,.07,(44,40,36)); d['f2']=light((-.12,.0,1.165),(-.10,0,.4),.40,.26,(6.5,6.0,5.5)); d.update(car2(cabin=True,scr=1.35)); return d
    if view.startswith('rear'):
        d['wall']['to_world']=S4().look_at((11,8,0),(0,0,0),(0,0,1)).scale((40,14,1)); [d.pop(k) for k in ('front','left','rim','glow','low')]
        d['left']=light((-3.2,-6.5,2.6),(-.6,0,.6),3.0,.55,(14,14.4,15.4)); d['back']=light((-8.5,1.5,2.7),(-2,0,.6),2.6,.55,(9,9.3,10)); d['low']=light((-4.6,-5.6,.5),(-1.0,-.9,.4),1.6,.25,(8,8.3,9)); d['rim']=light((5.5,-3.,2.6),(1,0,.8),.5,1.6,(13,10,7.5)); d['glow']=light((7.5,3.5,.05),(10.5,7.5,1.8),2.2,.25,(8,8.6,10))
    if view=='wheel': d['wf']=light((1.6,-5.4,1.7),(1.38,-.9,.35),1.1,.6,(12,12.2,12.8))
    if view in('door','seats'):
        [d.pop(k) for k in ('low','front','rim')]; d['wall']['to_world']=S4().look_at((-3,9,0),(0,0,0),(0,0,1)).scale((40,14,1)); d['in']=light((1.0,-5.2,3.6),(-.1,-.1,.6),1.3,.7,(16,15.6,15)); d['f2']=light((-.12,.0,1.165),(-.10,0,.4),.40,.26,(16,15.2,14.4)); d['f3']=light((-1.3,-4.6,.9),(.1,.1,.55),1.1,.5,(11,10.8,10.6)); d['glow']=light((-1.,6.5,.05),(-2,9.0,1.8),3,.25,(8,8.6,10)); d['left']=light((4.0,-6.5,2.5),(.9,0,.6),2.4,.5,(13,13.4,14.4))
    d.update(car2(open_=62 if view in('door','seats') else 0,lights=1.3 if view.startswith('rear') else 1.,scr=1.6 if view in('door','seats') else 1.)); return d
if __name__=='__main__':
    W=int(sys.argv[1]); spp=int(sys.argv[2]); out=sys.argv[3]; view=sys.argv[4]; H_=int(W*.5625)//2*2; t=time.time(); sc=mi.load_dict(scene(view,W,H_,spp)); print('loaded',int(time.time()-t),flush=True)
    ao=mi.load_dict({'type':'aov','aovs':'alb:albedo,nn:sh_normal'}); g=np.array(mi.render(sc,integrator=ao,spp=32,seed=99)); np.save(out+'_g.npy',g[...,-6:]); base=0; st=min(32,spp); n=max(1,spp//st)
    for k in range(n): a=np.array(mi.render(sc,spp=st,seed=k+1)); base=base+np.minimum(np.nan_to_num(a),40); print(k+1,'/',n,int(time.time()-t),flush=True); np.save(out+'.npy',base/(k+1))
