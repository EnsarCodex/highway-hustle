  /* ================= THE REALISTIC CARS, MADE SMALL (lite.js). the shape comes from a small packed file (ember.bin = Hustle Ember), made with lite.py from the big model.
     model: x = front, y = left, z = up, in meters. game: y = front, x = right. KX, KY = how big it is in the game */
  var LITE={racer:{id:'hhEmber',KX:.585,KY:.565,front:[1.38,.835,.341,.98,.837],back:[-1.36,.835,.348,1,1],drv:{k:.74,at:[-.212,.085,.428]}}},LTG={};
  function liteRead(R){ var dv=new DataView(R.buffer,R.byteOffset),n=dv.getUint32(0,true),J=JSON.parse(new TextDecoder().decode(R.subarray(4,4+n))),o=4+n,out={};
    function u16(c){ var a=new Uint16Array(c); for(var i=0;i<c;i++)a[i]=R[o+i]|R[o+c+i]<<8; o+=2*c; return a; }
    for(var k in J){ var h=J[k],V=h[0],I=h[1],B=h[2]?16383:4095,z=u16(V*3),P=new Float32Array(V*3),N=null,i,a; for(a=0;a<3;a++){ var s=0; for(i=0;i<V;i++){ var d=z[a*V+i]; s+=(d>>1)^-(d&1); P[i*3+a]=h[3+a]+s/B*h[6+a]; } }
      if(h[2]){ N=new Float32Array(V*3); for(a=0;a<3;a++)for(i=0;i<V;i++)N[i*3+a]=(R[o+a*V+i]<<24>>24)/110; o+=V*3; } var x=u16(I),D=new Uint32Array(I),m=-1; for(i=0;i<I;i++){ D[i]=(m+1-x[i]); if(D[i]>m)m=D[i]; }
      out[k]=N?{pos:P,nor:N,idx:D}:liteSoft(P,D,.72); }
    return out; }
  /* smooth light, but sharp edges stay sharp */
  function liteSoft(P,D,lim){ var T=D.length/3,F=new Float32Array(T*3),V=P.length/3,cnt=new Uint32Array(V+1),i,j,k,e; for(i=0;i<T;i++){ var a=D[i*3]*3,b=D[i*3+1]*3,c=D[i*3+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2]; F[i*3]=uy*vz-uz*vy; F[i*3+1]=uz*vx-ux*vz; F[i*3+2]=ux*vy-uy*vx; }
    for(i=0;i<D.length;i++)cnt[D[i]+1]++; for(i=0;i<V;i++)cnt[i+1]+=cnt[i]; var at=cnt.slice(),li=new Uint32Array(D.length); for(i=0;i<D.length;i++)li[at[D[i]]++]=i/3|0;
    var pos=[],nor=[],idx=new Uint32Array(D.length),map=new Map(); for(i=0;i<D.length;i++){ var v=D[i],f=(i/3|0)*3,fx=F[f],fy=F[f+1],fz=F[f+2],L=Math.hypot(fx,fy,fz)||1e-9,x=0,y=0,z=0; for(j=cnt[v];j<cnt[v+1];j++){ e=li[j]*3; var M=Math.hypot(F[e],F[e+1],F[e+2])||1e-9; if((F[e]*fx+F[e+1]*fy+F[e+2]*fz)/(L*M)>lim){ x+=F[e];y+=F[e+1];z+=F[e+2]; } } L=Math.hypot(x,y,z)||1; x=Math.round(x/L*50);y=Math.round(y/L*50);z=Math.round(z/L*50); k=v*1061208+(x+50)*10404+(y+50)*102+z+50; var q=map.get(k); if(q===undefined){ q=pos.length/3; map.set(k,q); pos.push(P[v*3],P[v*3+1],P[v*3+2]); nor.push(x/50,y/50,z/50); } idx[i]=q; }
    return {pos:new Float32Array(pos),nor:new Float32Array(nor),idx:idx}; }
  /* which part goes into which piece of the car, and its color */
  var LTC={paint:['P'],dpaint:['P'],drim:['P'],jamb:['P'],glass:['G'],dglass:['G'],lampglass:['G'],tailglass:['R',0xb01418],
   black:['T',0x0d0e10],dframe:['T',0x08090b],blackgloss:['T',0x08090b],carbon:['T',0x191b1f],grille:['T',0x101214],enamel:['T',0x0c0c0e],tailback:['T',0x22060a],
   chrome:['M',0xc9cfd6],dchrome:['M',0xc9cfd6],exh:['M',0xa4abb3],nametag:['M',0xe2e6ea],platew:['M',0xd9dcdf],gold:['M',0xff7a1a],lens:['M',0xbfcad6],mirror:['M',0xa9bccb],
   led:['L',0xff2a1c],drl:['L',0xffffff],platelamp:['L',0xfff0cc],foglamp:['L',0xc81a14],
   i_redleather:['I',0xc4202a],i_dredleather:['I',0xc4202a],i_redplastic:['I',0xb01c25],i_satin:['I',0xaab0b8],i_dsatin:['I',0xaab0b8],i_metal:['I',0xaab0b8],i_chrome:['I',0xc9cfd6],i_dchrome:['I',0xc9cfd6],i_ambient:['I',0xff3a30],i_dambient:['I',0xff3a30],i_rooflamp:['I',0xf0e2c8],i_gold:['I',0xff7a1a],i_mirror:['I',0xa9bccb],i_black:['I',0x121317],i_blackgloss:['I',0x0c0d10],
   w_rim:['W',0xb4bac1],w_rimface:['W',0xccd1d7],w_disc:['W',0x8f969d],w_chrome:['W',0xc9cfd6],w_capchrome:['W',0xc9cfd6],w_capgold:['W',0xff7a1a],w_callet:['W',0xe8eaec],w_caliper:['Y',0xc8141c],w_tyre:['Y',0x17181a],w_dark:['Y',0x0c0d0e],w_black:['Y',0x0c0d0e],w_capenamel:['Y',0x0c0c0e]};
  function liteGeo(kind){ var C=LITE[kind]; if(!C)return null; if(LTG[kind]!==undefined)return LTG[kind]; var el=document.getElementById(C.id); if(!el)return LTG[kind]=null;
    var parts=liteRead(hhInflate(hh91(el.textContent),{})),B={}; el.textContent='';
    function into(b,p,col,f){ var q=B[b]||(B[b]={p:[],n:[],c:[],i:[],v:0}),k=new THREE.Color(col===undefined?0xffffff:col),i,o=q.v,N=p.pos.length/3; q.p.push(p.pos); q.n.push(p.nor); var c=new Float32Array(N*3); for(i=0;i<N;i++){ c[i*3]=k.r; c[i*3+1]=k.g; c[i*3+2]=k.b; } q.c.push(c); var x=new Uint32Array(p.idx.length); for(i=0;i<x.length;i++)x[i]=p.idx[i]+o; q.i.push(x); q.v+=N; }
    for(var k in parts){ var d=LTC[k]||[k.slice(0,2)==='i_'?'I':k.slice(0,2)==='w_'?'Y':'T',0x202328]; into(d[0],parts[k],d[1]); }
    function join(L,A){ var n=0,o=0; L.forEach(function(a){ n+=a.length; }); var r=new A(n); L.forEach(function(a){ r.set(a,o); o+=a.length; }); return r; }
    /* side = -1 makes a mirror picture, for the wheels on the left */
    function geo(b,kx,ky,side,plain){ var q=B[b],P=join(q.p,Float32Array),N=join(q.n,Float32Array),I=join(q.i,Uint32Array),i,x,l; for(i=0;i<P.length;i+=3){ x=P[i]; P[i]=-P[i+1]*kx*side; P[i+1]=x*ky; P[i+2]*=ky; x=N[i]; N[i]=-N[i+1]/kx*side; N[i+1]=x/ky; N[i+2]/=ky; l=Math.hypot(N[i],N[i+1],N[i+2])||1; N[i]/=l; N[i+1]/=l; N[i+2]/=l; } if(side<0)for(i=0;i<I.length;i+=3){ x=I[i]; I[i]=I[i+1]; I[i+1]=x; }
      var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(P,3)); g.setAttribute('normal',new THREE.BufferAttribute(N,3)); if(!plain)g.setAttribute('color',new THREE.BufferAttribute(join(q.c,Float32Array),3)); g.setIndex(new THREE.BufferAttribute(I,1)); return g; }
    var O={C:C}; ['P','G','R','T','M','L','I'].forEach(function(b){ if(B[b])O[b]=geo(b,C.KX,C.KY,1,b==='P'||b==='G'); }); [['W',1],['W',-1],['Y',1],['Y',-1]].forEach(function(q){ O[q[0]+(q[1]>0?'r':'l')]=geo(q[0],C.KX,C.KY,q[1]); });
    /* where a wrap picture goes: along the car, and from the sill (0) over the side to the middle of the roof (1) */
    (function(){ var P=O.P.attributes.position,u=new Float32Array(P.count*2),b=new THREE.Box3().setFromBufferAttribute(P),W1=1.0*C.KX,i; for(i=0;i<P.count;i++){ var x=Math.min(1,Math.abs(P.getX(i))/W1),z=P.getZ(i); u[i*2]=(P.getY(i)-b.min.y)/(b.max.y-b.min.y); u[i*2+1]=.40*Math.max(0,Math.min(1,(z-.10)/.33))+.60*(1-x); } O.P.setAttribute('uv',new THREE.BufferAttribute(u,2)); O.len=b.max.y-b.min.y; })();
    return LTG[kind]=O; }
