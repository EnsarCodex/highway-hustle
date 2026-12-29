import mitsuba as mi,numpy as np,time; mi.set_variant('llvm_ad_rgb')
from car import *
import drjit as dr
def ply(name,v,n,f,uv=None):
    v=np.asarray(v,np.float32);n=np.asarray(n,np.float32);a=np.hstack([v,n]+([np.asarray(uv,np.float32)] if uv is not None else [])).astype('<f4'); q=np.empty(len(f),dtype=[('c','u1'),('i','<i4',3)]); q['c']=3; q['i']=f
    with open('/home/claude/real/m/'+name+'.ply','wb') as o:
        o.write(('ply\nformat binary_little_endian 1.0\nelement vertex %d\n'%len(v)+''.join('property float %s\n'%k for k in ['x','y','z','nx','ny','nz']+(['u','v'] if uv is not None else []))+'element face %d\nproperty list uchar int vertex_indices\nend_header\n'%len(f)).encode()); o.write(a.tobytes()); o.write(q.tobytes())
    return '/home/claude/real/m/'+name+'.ply'
def mm(v,n,f,b,name='m',uv=None): return mi.load_dict({'type':'ply','filename':ply(name,v,n,f,uv),'bsdf':b})
if __name__=='__main__':
    t=time.time(); v,n,f=mesh(.012); print(len(v),len(f),time.time()-t)
    A=aux(v); gl=(A[:,5]>.02)
    v2=v*[1,-1,1]; n2=n*[1,-1,1]
    base={'type':'principled','base_color':{'type':'rgb','value':[.35,.36,.38]},'roughness':.25,'specular':.6}
    s=[mm(v,n,f,base,'a'),mm(v2,n2,f[:,::-1],base,'b')]
    views={'a':((6.2,-4.2,1.5),(0.1,0,.55),26),'b':((0,-9,.8),(0,0,.6),32),'c':((-6.2,-4.0,1.9),(-.1,0,.6),26),'d':((9,0,1.0),(0,0,.6),16)}
    from PIL import Image; im=[]
    for k,(o,tt,fv) in views.items():
        sc=mi.load_dict({'type':'scene','integrator':{'type':'path','max_depth':4},'s':{'type':'perspective','fov':fv,'to_world':mi.ScalarTransform4f().look_at(o,tt,(0,0,1)),'film':{'type':'hdrfilm','width':800,'height':420},'sampler':{'type':'independent','sample_count':24}},'e':{'type':'constant','radiance':.35},'l1':{'type':'rectangle','to_world':mi.ScalarTransform4f().translate((0,0,5)).rotate((1,0,0),180).scale((3,.7,1)),'emitter':{'type':'area','radiance':12.}},'l2':{'type':'rectangle','to_world':mi.ScalarTransform4f().look_at((2,-7,2.5),(0,0,.5),(0,0,1)).scale((3,.5,1)),'emitter':{'type':'area','radiance':9.}},'g':{'type':'rectangle','to_world':mi.ScalarTransform4f().scale(30),'bsdf':{'type':'diffuse','reflectance':.25}},'m0':s[0],'m1':s[1]})
        im.append(np.array(mi.util.convert_to_bitmap(mi.render(sc))))
    Image.fromarray(np.vstack([np.hstack(im[:2]),np.hstack(im[2:])])).save('q.png'); print(time.time()-t)
