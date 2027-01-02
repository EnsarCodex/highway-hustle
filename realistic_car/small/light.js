// reads a light car file: gives {part:{pos,nor,idx}}
window.hhLiteRead=function(R){ var dv=new DataView(R.buffer,R.byteOffset),n=dv.getUint32(0,true),J=JSON.parse(new TextDecoder().decode(R.subarray(4,4+n))),o=4+n,out={};
  function u16(c){ var a=new Uint16Array(c); for(var i=0;i<c;i++)a[i]=R[o+i]|R[o+c+i]<<8; o+=2*c; return a; }
  for(var k in J){ var h=J[k],V=h[0],I=h[1],B=h[2]?16383:4095,z=u16(V*3),P=new Float32Array(V*3),N=null,i,a;
    for(a=0;a<3;a++){ var s=0; for(i=0;i<V;i++){ var d=z[a*V+i]; s+=(d>>1)^-(d&1); P[i*3+a]=h[3+a]+s/B*h[6+a]; } }
    if(h[2]){ N=new Float32Array(V*3); for(a=0;a<3;a++)for(i=0;i<V;i++)N[i*3+a]=(R[o+a*V+i]<<24>>24)/110; o+=V*3; }
    var x=u16(I),D=new Uint32Array(I),m=-1; for(i=0;i<I;i++){ D[i]=(m+1-x[i]); if(D[i]>m)m=D[i]; }
    out[k]=N?{pos:P,nor:N,idx:D}:crease(P,D,.72); }
  return out; };
// works out smooth directions, but keeps edges sharp
function crease(P,D,lim){ var T=D.length/3,F=new Float32Array(T*3),V=P.length/3,cnt=new Uint32Array(V+1),i,j,k,e; for(i=0;i<T;i++){ var a=D[i*3]*3,b=D[i*3+1]*3,c=D[i*3+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2]; F[i*3]=uy*vz-uz*vy; F[i*3+1]=uz*vx-ux*vz; F[i*3+2]=ux*vy-uy*vx; }
  for(i=0;i<D.length;i++)cnt[D[i]+1]++; for(i=0;i<V;i++)cnt[i+1]+=cnt[i]; var at=cnt.slice(),li=new Uint32Array(D.length); for(i=0;i<D.length;i++)li[at[D[i]]++]=i/3|0;
  var pos=[],nor=[],idx=new Uint32Array(D.length),map={}; for(i=0;i<D.length;i++){ var v=D[i],f=(i/3|0)*3,fx=F[f],fy=F[f+1],fz=F[f+2],L=Math.hypot(fx,fy,fz)||1e-9,x=0,y=0,z=0; for(j=cnt[v];j<cnt[v+1];j++){ e=li[j]*3; var M=Math.hypot(F[e],F[e+1],F[e+2])||1e-9; if((F[e]*fx+F[e+1]*fy+F[e+2]*fz)/(L*M)>lim){ x+=F[e];y+=F[e+1];z+=F[e+2]; } } L=Math.hypot(x,y,z)||1; x=Math.round(x/L*50);y=Math.round(y/L*50);z=Math.round(z/L*50); k=v*1061208+(x+50)*10404+(y+50)*102+z+50; if(map[k]===undefined){ map[k]=pos.length/3; pos.push(P[v*3],P[v*3+1],P[v*3+2]); nor.push(x/50,y/50,z/50); } idx[i]=map[k]; }
  return {pos:new Float32Array(pos),nor:new Float32Array(nor),idx:idx}; }
