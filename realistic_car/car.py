import numpy as np,ctypes as ct,sys
from scipy.interpolate import PchipInterpolator,CubicSpline
from scipy.ndimage import gaussian_filter1d
from skimage.measure import marching_cubes
L=ct.CDLL('/home/claude/real/body.so'); D=ct.POINTER(ct.c_double)
for f in ('body',): getattr(L,f).restype=ct.c_double; getattr(L,f).argtypes=[ct.c_double]*3
X=np.linspace(-3,3,1201)
def curve(k,pts,sm=14):
    p=np.array(sorted(pts)); v=PchipInterpolator(p[:,0],p[:,1],extrapolate=False)(X); v=np.where(X<p[0,0],p[0,1]+(X-p[0,0])*(p[1,1]-p[0,1])/(p[1,0]-p[0,0]),np.where(X>p[-1,0],p[-1,1]+(X-p[-1,0])*(p[-1,1]-p[-2,1])/(p[-1,0]-p[-2,0]),v)); v=gaussian_filter1d(v,sm,mode='nearest').astype(float); L.setcurve(k,v.ctypes.data_as(D)); return v
T0=curve(0,[(2.35,.60),(2.15,.668),(1.9,.722),(1.5,.785),(1.1,.845),(.8,.88),(.3,.90),(-.5,.905),(-1.2,.93),(-1.7,.94),(-2.05,.950),(-2.22,.978),(-2.35,.990)])
TS=curve(1,[(2.35,.56),(2.1,.655),(1.8,.765),(1.55,.825),(1.36,.848),(1.1,.846),(.6,.828),(.1,.832),(-.4,.862),(-.9,.922),(-1.3,.955),(-1.7,.945),(-2.05,.932),(-2.3,.93)])
WW=curve(2,[(2.35,.88),(2.0,.93),(1.7,.955),(1.38,.965),(1.0,.945),(.6,.918),(.2,.905),(-.3,.912),(-.7,.945),(-1.1,.985),(-1.36,.996),(-1.7,.982),(-2.0,.95),(-2.35,.90)],22)
UU=curve(3,[(2.35,0),(1.6,0),(1.0,.022),(.6,.045),(0,.058),(-.45,.066),(-.8,.045),(-1.0,.012),(-1.3,0),(-2.35,0)],22)
RF=curve(4,[(1.12,.80),(1.0,.868),(.8,.982),(.6,1.080),(.4,1.158),(.2,1.208),(0,1.232),(-.2,1.236),(-.45,1.220),(-.75,1.172),(-1.05,1.100),(-1.35,1.018),(-1.65,.940),(-1.9,.88)],22)
GG=curve(5,[(1.1,.73),(.8,.765),(.4,.785),(0,.79),(-.4,.782),(-.8,.745),(-1.2,.675),(-1.6,.57),(-1.9,.47)],22)
def mesh(h=.0075,iso=0.):
    x0,y0,z0=-2.5,-.03,.06; n=(int(4.95/h),int(1.09/h),int(1.24/h)); o=np.empty(n,np.float32); L.grid.argtypes=[ct.c_double]*4+[ct.c_int]*3+[ct.c_void_p]; L.grid(x0,y0,z0,h,*n,o.ctypes.data)
    v,f,_,_=marching_cubes(o,iso,spacing=(h,)*3); v=v+[x0,y0,z0]; return refine(v,iso)+(f[:,::-1].copy(),)
def refine(v,iso,it=4):
    v=np.ascontiguousarray(v,float).copy(); n=np.empty_like(v); L.refine.argtypes=[D,D,ct.c_int,ct.c_double,ct.c_int]; L.refine(v.ctypes.data_as(D),n.ctypes.data_as(D),len(v),iso,it); return v,n
def aux(v): o=np.empty((len(v),6)); v=np.ascontiguousarray(v,float); L.aux(v.ctypes.data_as(D),len(v),o.ctypes.data_as(D)); return o      # inside glass side, roof line, x along roof, deck, arch, above deck
