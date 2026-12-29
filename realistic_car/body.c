// distance to the car body. x = forward, y = side (half car), z = up. metres
#include <math.h>
#include <stdlib.h>
#define NC 1201
static double C[16][NC];
void setcurve(int k,double*v){ for(int i=0;i<NC;i++)C[k][i]=v[i]; }
static inline double cv(int k,double x){ double u=(x+3.0)/6.0*(NC-1); if(u<1)u=1; if(u>NC-3)u=NC-3; int i=(int)u; double t=u-i,*c=C[k]; double a=c[i-1],b=c[i],d=c[i+1],e=c[i+2]; return b+.5*t*(d-a+t*(2*a-5*b+4*d-e+t*(3*(b-d)+e-a))); }
static inline double smax(double a,double b,double k){ double h=fmax(k-fabs(a-b),0)/k; return fmax(a,b)+h*h*h*k/6; }
static inline double smin(double a,double b,double k){ return -smax(-a,-b,k); }
static inline double ss(double a,double b,double x){ double t=(x-a)/(b-a); t=t<0?0:t>1?1:t; return t*t*t*(t*(6*t-15)+10); }
static inline double g2(double x){ return exp(-x*x); }
enum{T0,TS,W,U,ROOF,G};
double topz(double x,double y){ double s=ss(.18,.80,y),t=cv(T0,x)*(1-s)+cv(TS,x)*s; t+=.012*g2((y-.40)/.09)*ss(.95,1.3,x)*(1-ss(1.9,2.2,x)); double e=fmax(0,y-.76); return t-1.5*e*e; }
double sidey(double x,double z){ double w=cv(W,x),u=cv(U,x),dz=z-.62; double s=w-(dz>0?1.0*dz*dz:.16*dz*dz); s-=u*g2((z-(.40+.02*x))/.135); double zl=.755-.035*x; s-=.010*ss(-.012,.012,z-zl)*ss(-1.5,-.9,x)*(1-ss(.8,1.15,x)); return s; }
double frontx(double y,double z){ double a=y/.96,p=2.33-.50*pow(fabs(a),2.5)*(1); double dz=z-.47; p-=dz>0?1.25*dz*dz:.55*dz*dz; p+=.035*g2((z-.20)/.05); return p; }
double rearx(double y,double z){ double a=y/.95,p=-2.27+.26*pow(fabs(a),3.2); double d=.955-z; if(d>0)p+=.17*ss(0,.30,d); p-=.13*g2((z-.47)/.12); if(z<.34)p+=1.1*(.34-z); return p; }
double gy(double x,double z){ return cv(G,x)-.50*(z-.86)-.25*(z-.86)*(z-.86); }
double rx(double x,double y){ double f=ss(-.35,.35,x); return x+(.34*f-.20*(1-f))*y*y; }
double roofz(double x,double y){ return cv(ROOF,rx(x,y))-.085*y*y; }
static const double XF=1.38,XR=-1.36,RA=.388,ZF=.348;
double archd(double x,double z){ double a=hypot(x-XF,z-ZF),b=hypot(x-XR,z-ZF-.006); return fmin(a-RA,b-RA-.006); }
double body(double x,double y,double z){ y=sqrt(y*y+1e-8);
  double t=(z-topz(x,y))/1.03,s=(y-sidey(x,z)),f=(x-frontx(y,z))/1.12,r=(rearx(y,z)-x)/1.06,b=.125+.02*ss(1.7,2.2,x)-z;
  double k=.10+.05*ss(1.4,2.0,x)-.045*ss(-1.6,-2.1,-(-x));
  double d=smax(t,s,k); d=smax(d,f,.16); d=smax(d,r,.035); d=smax(d,b,.03);
  double c=(z-roofz(x,y))/1.12,q=(y-gy(x,z))/1.12,h=smax(c,q,.085); h=fmax(h,.72-z); h=smax(h,x-1.25,.02); h=fmax(h,-1.95-x);
  d=smin(d,h,.045);
  double a=archd(x,z),in=.52-y; double cut=fmax(-a,0>in?-1:in); if(y>.52)d=smax(d,-a,.012); else if(y>.40)d=fmax(d,fmin(-a,(y-.52)));   // wheel houses
  return d; }
void grid(double x0,double y0,double z0,double h,int nx,int ny,int nz,float*o){ for(int i=0;i<nx;i++)for(int j=0;j<ny;j++)for(int k=0;k<nz;k++)*o++=body(x0+i*h,y0+j*h,z0+k*h); }
void refine(double*p,double*n,int c,double iso,int it){ const double e=4e-4; for(int i=0;i<c;i++){ double*q=p+3*i,g[3],l=1; for(int s=0;s<=it;s++){ g[0]=body(q[0]+e,q[1],q[2])-body(q[0]-e,q[1],q[2]); g[1]=body(q[0],q[1]+e,q[2])-body(q[0],q[1]-e,q[2]); g[2]=body(q[0],q[1],q[2]+e)-body(q[0],q[1],q[2]-e); l=sqrt(g[0]*g[0]+g[1]*g[1]+g[2]*g[2])+1e-12; if(s<it){ double d=(body(q[0],q[1],q[2])-iso)/(l/(2*e)); if(d>.006)d=.006; if(d<-.006)d=-.006; for(int k=0;k<3;k++)q[k]-=d*g[k]/l; } } for(int k=0;k<3;k++)n[3*i+k]=g[k]/l; } }
void aux(double*p,int c,double*o){ for(int i=0;i<c;i++){ double x=p[3*i],y=fabs(p[3*i+1]),z=p[3*i+2]; o[6*i]=gy(x,z)-y; o[6*i+1]=roofz(x,0); o[6*i+2]=rx(x,y); o[6*i+3]=topz(x,y); o[6*i+4]=archd(x,z); o[6*i+5]=(z-topz(x,y)); } }
