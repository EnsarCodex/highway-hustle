import mitsuba as mi,numpy as np,sys,time; mi.set_variant('llvm_ad_rgb'); from PIL import Image
S4=mi.ScalarTransform4f; rgb=lambda *v:{'type':'rgb','value':list(v)}
def mats(paint=(.42,.006,.010)):
    pr=lambda c,**k:{'type':'twosided','b':dict({'type':'principled','base_color':rgb(*c)},**k)}
    P={'type':'twosided','b':{'type':'blendbsdf','weight':.55,'a':{'type':'plastic','diffuse_reflectance':rgb(*[c*.9 for c in paint]),'nonlinear':True,'int_ior':1.55},'c':{'type':'principled','base_color':rgb(*[min(1,c*1.5) for c in paint]),'metallic':.85,'roughness':.30,'clearcoat':1.,'clearcoat_gloss':.99,'specular':.6}}}
    gl=lambda t:{'type':'thindielectric','int_ior':1.52,'specular_transmittance':rgb(*t)}
    return dict(paint=P,glass=gl((.60,.64,.65)),lampglass=gl((.93,.95,.97)),blackgloss={'type':'twosided','b':{'type':'plastic','diffuse_reflectance':rgb(.006,.006,.007),'int_ior':1.5}},black=pr((.012,.012,.013),roughness=.55),carbon=pr((.014,.014,.016),roughness=.22,specular=.5,clearcoat=.8,clearcoat_gloss=.95),
      lining=pr((.022,.022,.024),roughness=.8),grille=pr((.03,.03,.032),roughness=.28,metallic=.4),chrome={'type':'twosided','b':{'type':'roughconductor','material':'Al','alpha':.05}},lens={'type':'dielectric','int_ior':1.5},seat=pr((.03,.03,.033),roughness=.5),seat2=pr((.35,.02,.02),roughness=.55),
      w_tyre=pr((.018,.018,.019),roughness=.62,specular=.35),w_rim=pr((.42,.43,.445),roughness=.18,metallic=.95,clearcoat=.6),w_black=pr((.01,.01,.01),roughness=.3),w_chrome={'type':'twosided','b':{'type':'roughconductor','material':'Al','alpha':.12}},w_disc={'type':'twosided','b':{'type':'roughconductor','material':'Cr','alpha_u':.10,'alpha_v':.22}},w_dark=pr((.012,.012,.012),roughness=.6),w_caliper=pr((.75,.42,.01),roughness=.2,clearcoat=1.))
def car(M,drl=26.):
    d={}
    for k,b in M.items(): d['m_'+k]={'type':'ply','filename':'/home/claude/real/m/%s.ply'%k,'bsdf':b}
    d['m_drl']={'type':'ply','filename':'/home/claude/real/m/drl.ply','flip_normals':False,'bsdf':{'type':'diffuse'},'emitter':{'type':'area','radiance':rgb(drl,drl*1.03,drl*1.1)}}
    return d
def soft(L,ex=.20):                               # a soft box: bright in the middle, soft at the edges
    y,x=np.mgrid[-1:1:96j,-1:1:96j]; e=lambda t:np.clip((1-abs(t))/ex,0,1); f=lambda t:t*t*(3-2*t); g=f(e(x))*f(e(y))*(.72+.28*x); return {'type':'bitmap','bitmap':mi.Bitmap((g[...,None]*np.array(L)).astype(np.float32)),'raw':True,'filter_type':'bilinear','wrap_mode':'clamp'}
def light(o,t,w,h,L): return {'type':'rectangle','to_world':S4().look_at(o,t,(0,0,1) if abs(o[0]-t[0])+abs(o[1]-t[1])>1e-3 else (1,0,0)).scale((w,h,1)),'bsdf':{'type':'diffuse','reflectance':0.},'emitter':{'type':'area','radiance':soft(L)}}
def cam(o,t,f,w,h,spp,ap=0,fd=1): 
    return {'type':'thinlens' if ap else 'perspective',**({'aperture_radius':ap,'focus_distance':fd} if ap else {}),'fov':f,'fov_axis':'x','to_world':S4().look_at(o,t,(0,0,1)),'film':{'type':'hdrfilm','width':w,'height':h,'rfilter':{'type':'box'},'pixel_format':'rgb'},'sampler':{'type':'independent','sample_count':spp}}
def studio(sensor):
    d={'type':'scene','integrator':{'type':'path','max_depth':10,'rr_depth':5},'s':sensor,
     'floor':{'type':'rectangle','to_world':S4().scale(40),'bsdf':{'type':'twosided','b':{'type':'principled','base_color':rgb(.030,.031,.034),'roughness':.16,'specular':.55}}},
     'wall':{'type':'rectangle','to_world':S4().look_at((-11,8,0),(0,0,0),(0,0,1)).scale((40,14,1)),'bsdf':{'type':'twosided','b':{'type':'diffuse','reflectance':rgb(.17,.18,.21)}}},
     'top':light((-.2,-.1,4.2),(-.2,-.1,0),1.15,3.2,(12,12.3,13)),
     'left':light((3.0,-6.5,2.5),(.6,0,.6),3.0,.60,(14,14.4,15.4)),'front':light((7.5,3.6,2.2),(1.5,0,.5),1.0,1.7,(9,9.2,9.8)),
     'rim':light((-6.0,-3.2,2.6),(-1,0,.8),.5,1.6,(13,10,7.5)),'rim2':light((-2.5,5.5,3.9),(-.3,0,.8),2.6,.40,(13,16,22)),
     'low':light((4.2,-5.2,.55),(1.0,-.9,.35),1.6,.28,(9,9.3,10)),
     'glow':light((-7.5,3.5,.05),(-10.5,7.5,1.8),2.2,.25,(9,9.6,11)),
     'amb':{'type':'constant','radiance':rgb(.034,.036,.043)}}; d.update(car(mats())); return d
def aces(x): x=x*.62; return np.clip((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0,1)
def tone(a,ex=1.): x=aces(np.maximum(a,0)*ex); return (np.where(x<.0031308,12.92*x,1.055*x**(1/2.4)-.055)*255+.5).astype(np.uint8)
if __name__=='__main__':
    W=int(sys.argv[1]); spp=int(sys.argv[2]); out=sys.argv[3]; view=sys.argv[4] if len(sys.argv)>4 else 'hero'
    V={'hero':((6.05,-4.35,.92),(.20,.10,.50),33.5),'side':((.2,-9,.75),(0,0,.58),31),'rear':((-5.6,-3.6,1.35),(-.1,0,.58),31),'nose':((4.6,-1.7,.80),(1.7,-.35,.55),24),'wheel':((2.6,-3.4,.55),(1.35,-.8,.42),24)}[view]
    t=time.time(); H_=int(W*.5625)//2*2; sc=mi.load_dict(studio(cam(*V,W,H_,spp))); tot=0; n=max(1,spp//32); base=0
    ao=mi.load_dict({'type':'aov','aovs':'alb:albedo,nn:sh_normal'}); g=np.array(mi.render(sc,integrator=ao,spp=32,seed=99)); np.save(out+'_g.npy',g[...,-6:])
    for k in range(n): a=np.array(mi.render(sc,spp=32,seed=k+1)); base=base+np.minimum(a,60); print(k+1,'/',n,int(time.time()-t),flush=True); np.save(out+'.npy',base/(k+1))
    Image.fromarray(tone(base/n,1.35)).save(out+'.png')
