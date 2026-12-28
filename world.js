<!-- HIGHWAY HUSTLE WORLD: sky, sun, hills, city, farms, towns, road surface, lights + traffic that keeps its distance -->
<script>
(function(){
 if(typeof THREE==='undefined'||typeof scene==='undefined'||!window.hhTraffic)return;
 var WHITE=new THREE.Color(0xffffff),T=THREE,TR=window.hhTraffic,TM=TR.TM,rb=TR.rbox,PI=Math.PI,root=scene,world=player.parent;
 function toRoot(o){ T.Object3D.prototype.add.call(root,o); return o; }
 var seed=7; function rnd(){ seed=(seed*16807)%2147483647; return seed/2147483647; } function rr(a,b){ return a+(b-a)*rnd(); } function pick(a){ return a[Math.floor(rnd()*a.length)]; }
 function canvas(w,h){ var c=document.createElement('canvas'); c.width=w; c.height=h; return c; }

 /* ---------- times of day: the look changes every 100 points ---------- */
 var DAY=[
  /*sky top   horizon   mountains  sun col   sun  sky   gnd-light  hemi  ground    road      night*/
  [0x2f86e0,0xcfe9f7,0x6f9fc4,0xfff3d6,.62,0xffffff,0x9ab87a,.62,0xffffff,0xffffff,0],      // sunny morning
  [0x1c78d8,0xbfe6ee,0x5b9cb4,0xfffbe8,.66,0xffffff,0x8fc09a,.62,0xf2fff6,0xffffff,0],      // bright noon
  [0x4a90cf,0xffe9bd,0xa9a08a,0xffe2a0,.68,0xfff6e2,0xb9a868,.58,0xfff0bc,0xfff8ea,0],      // golden afternoon
  [0x4c6fb8,0xffb37a,0xb0707a,0xffb060,.66,0xffe0c4,0xb07a58,.52,0xffc894,0xffe4cc,.25],    // sunset
  [0x3a3f86,0xf08a8a,0x7a4f86,0xffa488,.56,0xf0d0ea,0x8d6a88,.60,0xc79ab0,0xd6bccb,.6],     // pink dusk
  [0x182552,0x5f6fae,0x35437c,0xb0c0ff,.44,0xaabcf0,0x565f8e,.62,0x7384b4,0x9aa6cc,.9],     // blue hour
  [0x0a1230,0x2c4076,0x1b2a56,0xb4c8ff,.44,0x9db4f0,0x4a5688,.62,0x647ab4,0x95a3d0,1],      // night
  [0x0d1a3c,0x3a5a8c,0x203a66,0xc0d4ff,.46,0xa4bef0,0x506490,.62,0x5c78a4,0x8a9cc4,1],      // late night
  [0x4a5fb0,0xffc0a8,0x8a6a9a,0xffc090,.52,0xf0d4e4,0x90748a,.52,0xd0b4b4,0xdcc8d0,.4],     // sunrise
  [0x3f94e6,0xe2f1f6,0x84acc8,0xffeccc,.60,0xffffff,0x9ab87a,.62,0xf6ffee,0xffffff,0]       // fresh morning
 ];
 var COLS=[0,1,2,3,5,6,8,9],now=DAY[0].map(function(v,i){ return COLS.indexOf(i)>=0?new T.Color(v):v; }),goal=0;
 function mixTo(k){ lkNow=k; var d=DAY[goal],c=new T.Color(); for(var i=0;i<d.length;i++){ if(COLS.indexOf(i)>=0)now[i].lerp(c.setHex(d[i]),k); else now[i]+=(d[i]-now[i])*k; } }

 /* ---------- light: one sun and one soft sky light ---------- */
 var old=[]; root.traverse(function(o){ if(o.isLight)old.push(o); }); old.forEach(function(o){ T.Object3D.prototype.remove.call(o.parent,o); });
 renderer.outputEncoding=T.LinearEncoding; renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65));
 var sun=toRoot(new T.DirectionalLight(0xffffff,.6)),hemi=toRoot(new T.HemisphereLight(0xffffff,0x88aa77,.6)); sun.position.set(-7,13,7);
 var fog=root.fog=new T.Fog(0xcfe9f7,55,235);

 /* ---------- sky ---------- */
 var skyU={top:{value:now[0]},hor:{value:now[1]},sunC:{value:now[3]},night:{value:0},sd:{value:new T.Vector3(-.34,.20,-1).normalize()}};
 var sky=toRoot(new T.Group());
 var dome=new T.Mesh(new T.SphereGeometry(330,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,fog:false,uniforms:skyU,
  vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 top,hor,sunC,sd;uniform float night;varying vec3 d;void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec3 c=mix(hor,top,pow(min(h*1.9,1.),.62));float s=max(dot(n,sd),0.);c+=sunC*(pow(s,14.)*.22+pow(s,90.)*.30)*(1.-night*.75);c=mix(c,mix(vec3(1.,.98,.90),vec3(.93,.96,1.),night),smoothstep(mix(.9986,.99925,night),mix(.9990,.9994,night),s));float gw=pow(s,400.)*mix(.22,.16,night)+pow(s,60.)*mix(.05,.03,night);gw+=mix(.26,.22,night)*smoothstep(mix(.9986,.99925,night),mix(.9990,.9994,night),s);gl_FragColor=vec4(c,1.-clamp(gw,0.,.95));}'}));
 dome.renderOrder=-10; sky.add(dome);
 (function(){ var p=[],i; for(i=0;i<420;i++){ var a=rr(-1.5,1.5),h=rr(.06,.8); p.push(Math.sin(a)*Math.cos(h)*300,Math.sin(h)*300,-Math.cos(a)*Math.cos(h)*300); } var g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(p,3)); sky.stars=new T.Points(g,new T.PointsMaterial({color:0xffffff,size:2.1,sizeAttenuation:false,transparent:true,opacity:0,fog:false,depthWrite:false})); sky.stars.renderOrder=-9; sky.add(sky.stars); })();
 // soft clouds
 var cloudMat=[],clouds=[];
 for(var ci=0;ci<3;ci++){ (function(){ var c=canvas(512,256),x=c.getContext('2d'),i; function puffs(n,col,dy,a){ for(var i=0;i<n;i++){ var u=rnd(),px=60+u*392,hh=Math.sin(u*PI),py=182-rnd()*hh*110+dy,r=24+hh*38*rr(.6,1); if(py+r>214)py=214-r; var g=x.createRadialGradient(px,py,0,px,py,r); g.addColorStop(0,'rgba('+col+','+a+')'); g.addColorStop(.55,'rgba('+col+','+a*.7+')'); g.addColorStop(1,'rgba('+col+',0)'); x.fillStyle=g; x.fillRect(px-r,py-r,r*2,r*2); } }
   puffs(34,'205,216,232',14,.55); puffs(52,'255,255,255',-10,.75);
   cloudMat.push(new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,fog:false})); })(); }
 for(ci=0;ci<11;ci++){ var cl=new T.Mesh(new T.PlaneGeometry(1,1),cloudMat[ci%3]),ca=-1.25+ci*.25+rr(-.06,.06),ch=rr(34,96),cs=rr(62,120); cl.position.set(Math.sin(ca)*290,ch,-Math.cos(ca)*290); cl.scale.set(cs*(ci%2?-1:1),cs*.46,1); cl.material.side=T.DoubleSide; cl.lookAt(0,ch*.4,0); cl.renderOrder=-8; cl.userData.a=ca; cl.userData.h=ch; clouds.push(cl); sky.add(cl); }

 /* ---------- far away: two mountain chains and a city skyline (they stay on the horizon) ---------- */
 var farU={hor:skyU.hor,mount:{value:now[2]},night:skyU.night};
 function farMat(k,extra){ return new T.ShaderMaterial({fog:false,depthWrite:false,uniforms:Object.assign({k:{value:k},map:{value:extra||null}},farU),
  vertexShader:'varying vec2 u;varying float h;attribute float hh;void main(){u=uv;h=hh;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 hor,mount;uniform float k,night;varying vec2 u;varying float h;'+(extra?'uniform sampler2D map;void main(){vec4 t=texture2D(map,u);vec3 c=mix(hor,mount,k*smoothstep(0.,.35,u.y))*(.80+.35*t.r);c+=vec3(1.,.80,.46)*t.g*night*.95+vec3(.10,.12,.14)*t.g*(1.-night);if(t.a<.5)discard;gl_FragColor=vec4(c,1.);}':'void main(){float sn=smoothstep(.72,.80,h);gl_FragColor=vec4(mix(mix(hor,mount,k*smoothstep(0.,.55,h)),mix(hor,vec3(1.),.45*(1.-night)),sn*.75),1.);}')}); }
 function ridge(R,H,k,ph,ord){ var p=[],uv=[],hh=[],ix=[],n=150,i; for(i=0;i<=n;i++){ var a=-1.75+3.5*i/n,s=i*.21+ph,v=.42+.26*Math.sin(s)+.17*Math.sin(s*2.3+1)+.10*Math.sin(s*5.1+2)+.05*Math.sin(s*11.7),y=Math.max(.12,v)*H*(.55+.45*Math.min(1,Math.abs(a)*2.2)); p.push(Math.sin(a)*R,-6,-Math.cos(a)*R,Math.sin(a)*R,y,-Math.cos(a)*R); uv.push(0,0,0,1); hh.push(0,y/H); if(i<n){ var q=i*2; ix.push(q,q+2,q+1,q+1,q+2,q+3); } }
   var g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(p,3)); g.setAttribute('uv',new T.Float32BufferAttribute(uv,2)); g.setAttribute('hh',new T.Float32BufferAttribute(hh,1)); g.setIndex(ix); var m=new T.Mesh(g,farMat(k)); m.material.side=T.DoubleSide; m.renderOrder=ord; m.material.depthTest=false; sky.add(m); return m; }
 ridge(280,58,.62,.4,-7); ridge(262,30,.95,9,-6);
 (function(){ var c=canvas(1024,256),x=c.getContext('2d'),i,j,k; for(var L=0;L<2;L++)for(i=0;i<34;i++){ var u=(i+rnd())/34,w=rr(20,44),cen=Math.exp(-Math.pow((u-.5)*3.2,2)),h=(L?.55:1)*(38+cen*165*rr(.45,1)),X=u*990,s=L?rr(120,170):rr(60,110); x.fillStyle='rgb('+s+',0,0)'; x.fillRect(X,256-h,w,h); if(rnd()<.35&&!L){ x.fillRect(X+w*.25,256-h-10,w*.5,10); x.fillRect(X+w*.48,256-h-26,3,26); } for(j=4;j<w-5;j+=6)for(k=6;k<h-8;k+=8)if(rnd()<.5){ x.fillStyle='rgb('+s+','+Math.round(rr(110,255))+',0)'; x.fillRect(X+j,256-h+k,3,4); } }
  var t=new T.CanvasTexture(c); t.minFilter=T.LinearFilter; t.generateMipmaps=false; var g=new T.PlaneGeometry(150,37); g.setAttribute('hh',new T.Float32BufferAttribute([1,1,0,0],1)); var m=new T.Mesh(g,farMat(.9,t)); m.position.set(26,16,-255); m.renderOrder=-5; m.material.depthTest=false; sky.add(m); })();

 /* ---------- PBR GROUND: real-material road and grass. Color + bumps + roughness, lit by the sun, and the sky mirrors in it ---------- */
 [road,grass,dashGroup].forEach(function(o){ o.visible=false; }); world.children.forEach(function(o){ if(o.isMesh&&o.material&&o.material.map===roadTex)o.visible=false; });
 var A=Math.min(8,renderer.capabilities.getMaxAnisotropy()),AM=renderer.capabilities.getMaxAnisotropy(),way={value:0};
 function tex(c,rx,ry){ var t=new T.CanvasTexture(c); t.wrapS=t.wrapT=T.RepeatWrapping; t.repeat.set(rx,ry); t.anisotropy=A; return t; }
 function wrapDot(x,S,px,py,f){ for(var a=-1;a<2;a++)for(var b=-1;b<2;b++)f(px+a*S,py+b*S); }
 // height picture (R) + roughness picture (G) -> one texture: bumps in R,G and roughness in B
 function surface(c,k,grain){ var W=c.width,H=c.height,x=c.getContext('2d'),I=x.getImageData(0,0,W,H),D=I.data,h=new Float32Array(W*H),i,u,v,r=12345; for(i=0;i<h.length;i++){ r=(r*16807)%2147483647; h[i]=D[i*4]/255+(r/2147483647-.5)*grain; }
   for(v=0;v<H;v++){ var up=((v+H-1)%H)*W,dn=((v+1)%H)*W,row=v*W; for(u=0;u<W;u++){ var a=(u+W-1)%W,b=(u+1)%W; i=(row+u)*4; D[i]=Math.max(0,Math.min(255,127.5-(h[row+b]-h[row+a])*k*127)); D[i+2]=D[i+1]; D[i+1]=Math.max(0,Math.min(255,127.5+(h[dn+u]-h[up+u])*k*127)); D[i+3]=255; } }
   x.putImageData(I,0,0); return c; }
 var skyRef=skyU;      // the same sky you see is what mirrors in the road
 var mir={k:{value:1},tex:{value:null},on:{value:0},res:{value:new T.Vector2(1,1)}};
 function pbr(map,nr,o){ var m=new T.MeshStandardMaterial({map:map,roughness:1,metalness:0}); m.customProgramCacheKey=function(){ return JSON.stringify(o); }; m.onBeforeCompile=function(s){ s.uniforms.nrMap={value:nr}; s.uniforms.way=way; s.uniforms.mTex=mir.tex; s.uniforms.mOn=mir.on; s.uniforms.mK=mir.k; s.uniforms.mRes=mir.res; s.uniforms.sTop=skyRef.top; s.uniforms.sHor=skyRef.hor; s.uniforms.sSun=skyRef.sunC; s.uniforms.sDir=skyRef.sd; s.uniforms.sNight=skyRef.night;
    s.vertexShader='varying vec2 vG;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvG=position.xy;');
    s.fragmentShader=('varying vec2 vG;uniform sampler2D nrMap;uniform float way,sNight;uniform vec3 sTop,sHor,sSun,sDir;uniform sampler2D mTex;uniform float mOn,mK;uniform vec2 mRes;\n'
     +'float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(12.98,78.23)),dot(i+vec2(1,0),vec2(12.98,78.23)),dot(i+vec2(0,1),vec2(12.98,78.23)),dot(i+vec2(1,1),vec2(12.98,78.23))))*437.585);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}\n'
     +s.fragmentShader)
     .replace('#include <map_fragment>','#include <map_fragment>\nvec2 gp=vec2(vG.x,mod(vG.y+way,2048.));vec3 nr=texture2D(nrMap,vUv).xyz;float big=n1(gp*'+o.macro+');diffuseColor.rgb*=mix('+o.lo+','+o.hi+',big);')
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(nr.b+(big-.5)*'+o.rv+',.12,1.);')
     .replace('#include <normal_fragment_maps>','float nd=length(vViewPosition);vec2 bm=(nr.rg*2.-1.)*'+o.bump+'/(1.+nd*.03);vec3 gx=normalize((viewMatrix*vec4(1.,0.,0.,0.)).xyz),gy=normalize((viewMatrix*vec4(0.,0.,-1.,0.)).xyz);normal=normalize(normal+gx*bm.x+gy*bm.y);')
     .replace('#include <lights_fragment_end>',o.mir==='0'?'#include <lights_fragment_end>':'#include <lights_fragment_end>\n{vec3 vd=normalize(vViewPosition),rf=reflect(-vd,normal);vec3 rw=normalize((vec4(rf,0.)*viewMatrix).xyz);float ry=max(rw.y,0.);vec3 sk=mix(sHor,sTop,pow(min(ry*1.9,1.),.62));float sd=max(dot(rw,sDir),0.),gl=1.-roughnessFactor;sk+=sSun*(pow(sd,mix(6.,60.,gl))*mix(.35,1.5,gl))*(1.-sNight*.6);float fr=.04+.96*pow(1.-max(dot(normal,vd),0.),4.);float az=max(dot(normalize(rw.xz+1e-4),normalize(sDir.xz)),0.);sk+=mix(sSun,vec3(.75,.85,1.),sNight)*(pow(az,500.)*1.6+pow(az,60.)*.45)*(1.-sNight*.45);vec3 hv=sk*fr*gl*'+o.mir+';if(mOn>.5){vec2 mu=gl_FragCoord.xy/mRes+bm*vec2(.030,.055);vec4 mr=texture2D(mTex,mu,1.2)*.6+texture2D(mTex,mu+vec2(0.,.012),2.6)*.4;float cv=min(1.,mr.a*5.);float ks=clamp(gl*1.5,0.,1.)*(.34+fr*1.5);hv=hv*(1.-cv*.55)+mr.rgb*ks;reflectedLight.directDiffuse*=1.-cv*ks*.6;reflectedLight.indirectDiffuse*=1.-cv*ks*.6;}reflectedLight.indirectSpecular+=hv*mK;}'); }; return m; }

 /* grass */
 var GT,GN; (function(){ var S=512,c=canvas(S,S),x=c.getContext('2d'),c2=canvas(S,S),y=c2.getContext('2d'),i; x.fillStyle='#69ad48'; x.fillRect(0,0,S,S); y.fillStyle='rgb(110,235,0)'; y.fillRect(0,0,S,S);
   for(i=0;i<46;i++){ var r=rr(40,110),col=pick(['120,190,78','84,150,56','150,200,90','76,142,60']),up=rnd()<.5; wrapDot(x,S,rnd()*S,rnd()*S,function(px,py){ if(px<-r||px>S+r||py<-r||py>S+r)return; [[x,col,.42],[y,up?'190,235,0':'50,225,0',.5]].forEach(function(q){ var g=q[0].createRadialGradient(px,py,0,px,py,r); g.addColorStop(0,'rgba('+q[1]+','+q[2]+')'); g.addColorStop(1,'rgba('+q[1]+',0)'); q[0].fillStyle=g; q[0].fillRect(px-r,py-r,r*2,r*2); }); }); }
   for(i=0;i<11000;i++){ var a=rnd()*S,b=rnd()*S,l=rr(4,9),k=Math.floor(rnd()*3); x.fillStyle=['rgba(48,104,34,.42)','rgba(176,224,108,.36)','rgba(92,160,60,.4)'][k]; x.fillRect(a,b,1.6,l); y.fillStyle=['rgba(30,240,0,.55)','rgba(230,205,0,.55)','rgba(150,225,0,.4)'][k]; y.fillRect(a,b,1.6,l); }
   for(i=0;i<150;i++){ x.fillStyle=pick(['#fff7d8','#ffe04a','#ff9ec4','#ffffff']); x.beginPath(); x.arc(rnd()*S,rnd()*S,rr(1.1,2.1),0,7); x.fill(); } GT=tex(c,400/16,300/16); GN=tex(surface(c2,1.6,.10),1,1); })();
 var ground=new T.Mesh(new T.PlaneGeometry(400,300),pbr(GT,GN,{macro:.055,lo:'vec3(.80,.86,.74)',hi:'vec3(1.16,1.12,1.06)',rv:'.1',bump:'.75',mir:'0'})); ground.layers.set(2); ground.renderOrder=.6; ground.position.set(0,120,-.05); world.add(ground);

 /* asphalt: stones, worn wheel tracks, cracks, repaired strips and thick paint */
 var RW=12.6,RL=24,RXM=-7.55,RT,RN; (function(){ var W=1024,H=2048,c=canvas(W,H),x=c.getContext('2d'),c2=canvas(W,H),y=c2.getContext('2d'),i,k,sx=W/RW,sy=H/RL; function X(u){ return (u-RXM)*sx; }
   function both(f){ f(x,0); f(y,1); }
   x.fillStyle='#8c8672'; x.fillRect(0,0,W,H); y.fillStyle='rgb(120,240,0)'; y.fillRect(0,0,W,H);
   for(i=0;i<9000;i++){ var a=rnd()*W,b=rnd()*H,w=rr(2,5),h=rr(2,5); x.fillStyle=pick(['#a39c86','#77725f','#b5ad97','#6a6654']); x.fillRect(a,b,w,h); y.fillStyle='rgba('+Math.floor(rr(60,230))+',235,0,.8)'; y.fillRect(a,b,w,h); }
   var x0=X(-6.72),ww=11.08*sx; x.fillStyle='#474a52'; x.fillRect(x0,0,ww,H); y.fillStyle='rgb(130,205,0)'; y.fillRect(x0,0,ww,H);
   for(i=0;i<52000;i++){ var g=Math.floor(rr(46,124)),a1=x0+rnd()*ww,b1=rnd()*H,s1=rr(1,3.4); x.fillStyle='rgba('+g+','+g+','+(g+6)+',.34)'; x.fillRect(a1,b1,s1,s1); y.fillStyle='rgba('+Math.floor(60+(g-46)*2.2)+','+Math.floor(rr(170,225))+',0,.55)'; y.fillRect(a1,b1,s1,s1); }
   for(i=0;i<15000;i++){ var g2=rnd()<.55?Math.floor(rr(96,150)):Math.floor(rr(30,52)),a2=x0+rnd()*ww,b2=rnd()*H,s2=rr(1.6,3.6); [[x,'rgba('+g2+','+g2+','+(g2+5)+',.42)'],[y,'rgba('+(g2>90?225:45)+','+(g2>90?165:220)+',0,.75)']].forEach(function(q){ q[0].fillStyle=q[1]; q[0].beginPath(); q[0].ellipse(a2,b2,s2,s2*.8,g2,0,7); q[0].fill(); }); }      // stones in the asphalt
   // wheel tracks: darker and polished smooth by tires
   [-5,-2.5,0,2.5].forEach(function(l){ [-.52,.52].forEach(function(o){ var a=X(l+o-.32),b=X(l+o+.32); [[x,'20,21,25',.32],[y,'112,128,0',.62]].forEach(function(q){ var g=q[0].createLinearGradient(a,0,b,0); g.addColorStop(0,'rgba('+q[1]+',0)'); g.addColorStop(.5,'rgba('+q[1]+','+q[2]+')'); g.addColorStop(1,'rgba('+q[1]+',0)'); q[0].fillStyle=g; q[0].fillRect(a,0,b-a,H); }); }); });
   // long repaired strips along the lane edges and thin black tar lines
   [[-3.05,2.2,5.5],[1.62,13,6.2]].forEach(function(q){ x.fillStyle='rgba(38,40,46,.42)'; x.fillRect(X(q[0]),q[1]*sy,.52*sx,q[2]*sy); y.fillStyle='rgba(150,165,0,.7)'; y.fillRect(X(q[0]),q[1]*sy,.52*sx,q[2]*sy); });
   function crack(px,py,n,vx,vy,w){ var P=[[px,py]],j; for(j=0;j<n;j++){ vx+=rr(-.45,.45); vy+=rr(-.25,.25); px+=vx*13; py+=vy*13; P.push([px,py]); } [-H,0,H].forEach(function(o){ [[x,'rgba(24,25,29,.80)',w],[y,'rgb(0,150,0)',w*1.5]].forEach(function(q){ q[0].strokeStyle=q[1]; q[0].lineWidth=q[2]; q[0].lineJoin='round'; q[0].beginPath(); P.forEach(function(p,i){ var cx=Math.max(x0+6,Math.min(x0+ww-6,p[0])); i?q[0].lineTo(cx,p[1]+o):q[0].moveTo(cx,p[1]+o); }); q[0].stroke(); }); }); return P; }
   for(i=0;i<9;i++){ var cr=crack(x0+rr(.06,.94)*ww,(i+rnd()*.7)*H/9,Math.floor(rr(9,20)),rr(-.7,.7),rr(.3,.9),rr(1.4,2.6)); if(rnd()<.7){ var pt=cr[4]; crack(pt[0],pt[1],6,rr(-1,1),rr(-.3,.6),1.3); } }
   function line(col,u,v,w,h){ x.fillStyle=col; x.fillRect(X(u),v*sy,w*sx,h*sy); y.fillStyle='rgb(205,120,0)'; y.fillRect(X(u),v*sy,w*sx,h*sy); }
   line('#ffc93c',-6.34,0,.15,RL); line('#f4f5f2',3.82,0,.15,RL);
   [-3.75,-1.25,1.25].forEach(function(l){ for(k=0;k<4;k++){ line('#f6f7f4',l-.08,k*6+1.2,.16,2.9); line('#ff9a2a',l-.05,k*6+5.0,.10,.18); } });
   x.globalAlpha=.12; y.globalAlpha=.25; for(i=0;i<3600;i++){ var q1=X(-6.4)+rnd()*(10.5*sx),q2=rnd()*H,q3=rr(2,9),q4=rr(2,5); x.fillStyle='#474a52'; x.fillRect(q1,q2,q3,q4); y.fillStyle='rgb(130,200,0)'; y.fillRect(q1,q2,q3,q4); } x.globalAlpha=y.globalAlpha=1;
   RT=tex(c,1,300/RL); RN=tex(surface(c2,1.35,.16),1,1); RT.anisotropy=RN.anisotropy=AM; })();
 var tar=new T.Mesh(new T.PlaneGeometry(RW,300),pbr(RT,RN,{macro:.11,lo:'vec3(.86)',hi:'vec3(1.12)',rv:'.40',bump:'1.35',mir:'2.5'})); tar.layers.set(2); tar.renderOrder=.5; tar.position.set(RXM+RW/2,120,0); world.add(tar);
 // same brightness as the old flat road in every time of day: divide by the light that falls on flat ground
 var plain=[ground,tar].map(function(m){ m.userData.pbr=m.material; return new T.MeshBasicMaterial({map:m.material.map}); }),up1=new T.Color(),sunUp=.795; function litColor(m,c){ if(m.isMeshBasicMaterial){ m.color.copy(c); return; } up1.copy(sun.color).multiplyScalar(sun.intensity*sunUp); var a=hemi.color,k=hemi.intensity; m.color.setRGB(Math.min(1.9,c.r/(up1.r+a.r*k)),Math.min(1.9,c.g/(up1.g+a.g*k)),Math.min(1.9,c.b/(up1.b+a.b*k))); }

 /* ---------- things that stand beside the road ---------- */
 var ADD=TM.prototype.add;
 function M2(){ TM.call(this); this.uv=[]; } M2.prototype=Object.create(TM.prototype);
 M2.prototype.put=function(g,c,x,y,z,rx,ry,rz,sx,sy,sz){ if(sx!==undefined)g.scale(sx,sy===undefined?sx:sy,sz===undefined?sx:sz); var n0=this.p.length; ADD.call(this,g,Array.isArray(c)?0xffffff:c,x,y,z,rx,ry,rz); if(Array.isArray(c)){ var a=new T.Color(c[0]),b=new T.Color(c[1]),lo=1e9,hi=-1e9,i; for(i=n0+2;i<this.p.length;i+=3){ lo=Math.min(lo,this.p[i]); hi=Math.max(hi,this.p[i]); } if(c[2]!==undefined){ lo=c[2]; hi=c[3]; } for(i=n0;i<this.p.length;i+=3){ var t=Math.max(0,Math.min(1,(this.p[i+2]-lo)/(hi-lo||1))); this.c[i]=a.r+(b.r-a.r)*t; this.c[i+1]=a.g+(b.g-a.g)*t; this.c[i+2]=a.b+(b.b-a.b)*t; } } return this; };
 function cyl(a,b,h,n){ var g=new T.CylinderGeometry(a,b,h,n||9); g.rotateX(PI/2); return g; }
 function lump(r,d,j){ var g=new T.IcosahedronGeometry(1,d),P=g.attributes.position,s=rnd()*9,i; for(i=0;i<P.count;i++){ var x=P.getX(i),y=P.getY(i),z=P.getZ(i),k=r*(1+(j===undefined?.10:j)*(Math.sin(x*4.1+s)+Math.sin(y*4.7+s*2)+Math.sin(z*4.3+s*3))*.6); P.setXYZ(i,x*k,y*k,z*k); } g.setAttribute('normal',new T.BufferAttribute(new Float32Array(g.attributes.position.array.map(function(v){return v/r;})),3)); return g; }
 function prism(w,l,h){ var a=w/2,b=l/2,p=[-a,-b,0, a,-b,0, 0,-b,h,  a,b,0, -a,b,0, 0,b,h,  a,-b,0, a,b,0, 0,b,h, a,-b,0, 0,b,h, 0,-b,h,  -a,b,0, -a,-b,0, 0,-b,h, -a,b,0, 0,-b,h, 0,b,h],g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(p,3)); g.computeVertexNormals(); return g; }
 var GREEN=[[0x2c6e2f,0x7cc04a],[0x2f7a3c,0x68b95a],[0x3b7a2a,0x9ccb4c],[0x256a3e,0x55a862]],AUT=[[0xa8521c,0xf2a53a],[0xa83a24,0xec7a3c]];
 function tree(C,x,y,s,pal){ var g=pal||pick(GREEN),far=C.far,d=far?1:2,h=rr(1.5,2.1)*s; C.m.put(cyl(.11*s,.20*s,h+.6*s,7),[0x4d3522,0x7a5638],x,y,(h+.6*s)/2); var n=far?3:5,z0=h-.2*s,z1=h+3.0*s; for(var i=0;i<n;i++){ var a=i*2.4+rnd(),q=i===0?0:.72*s,r=(i===0?1.18:rr(.72,.95))*s; C.m.put(lump(r,d),[g[0],g[1],z0,z1],x+Math.cos(a)*q,y+Math.sin(a)*q,h+(i===0?1.35:i<3?.55:1.0)*s); } shade(C,x,y,1.9*s); }
 function pine(C,x,y,s){ var far=C.far,n=far?9:13,g=pick([[0x173f2c,0x3f8a55],[0x1b4a30,0x4d9a5a]]); C.m.put(cyl(.12*s,.19*s,1.2*s,7),0x5a3d28,x,y,.6*s); for(var i=0;i<4;i++){ var r=(1.45-i*.33)*s,h=1.7*s; C.m.put(cyl(.05*s,r,h,n),g,x,y,(1.5+i*.92)*s,0,0,rnd()*3); } shade(C,x,y,1.6*s); }
 function bush(C,x,y,s){ var g=pick(GREEN); for(var i=0;i<3;i++)C.m.put(lump(rr(.42,.62)*s,C.far?0:1),[g[0],g[1],-.1,.95*s],x+(i-1)*.55*s,y+rr(-.3,.3)*s,.30*s); if(rnd()<.55){ var c=pick([0xff6f91,0xffd23f,0xffffff,0xb98cff]); for(i=0;i<7;i++)C.m.put(new T.IcosahedronGeometry(.075*s,0),c,x+rr(-.8,.8)*s,y-rr(.25,.5)*s,rr(.45,.8)*s); } }
 function flowers(C,x,y,w,l,col){ for(var i=0;i<26;i++){ var a=x+rr(-w,w),b=y+rr(-l,l),h=rr(.22,.42); C.m.put(new T.ConeGeometry(.10,h,4).rotateX(PI/2),0x4f9a3c,a,b,h/2); C.m.put(new T.IcosahedronGeometry(.10,0),col||pick([0xff5d7d,0xffd23f,0xffffff,0xa77bff,0xff8c3b]),a,b,h+.04); } }
 function rock(C,x,y,s){ C.m.put(lump(.6*s,1,.28),[0x6f7276,0xb5b8b8],x,y,.16*s,0,0,0,1.3,1,.7); }
 function hill(C,x,y,r,h){ var g=new T.SphereGeometry(1,22,9,0,PI*2,0,PI/2); g.rotateX(PI/2); C.m.put(g,pick([[0x5da544,0x8cc95c],[0x4f9a48,0x7fc25e],[0x68a840,0xa3cf62]]),x,y,-.3,0,0,0,r,r*.8,h); }
 function shade(C,x,y,r){ C.sh.push([x+.35*r,y+.2*r,r]); }
 function lampPost(C,y,side){ var x=side>0?7.35:-7.25,d=-side; C.m.put(cyl(.06,.10,7.6,8),0x7d878f,x,y,3.8).put(cyl(.17,.20,.5,10),0x5d666d,x,y,.25).put(rb(1.9,.10,.10,.04),0x7d878f,x+d*.9,y,7.62,0,side*.10,0).put(rb(.80,.30,.14,.06),0x59626a,x+d*1.9,y,7.74); C.g.put(rb(.62,.22,.06,.02),0xffe2a0,x+d*1.9,y,7.65); C.p.push([x+d*2.4,y]); }
 function fence(C,x,y0,y1){ for(var y=y0;y<y1;y+=2.5)C.m.put(rb(.16,.16,1.15,.04),0xf2efe6,x,y,.57); [.45,.86].forEach(function(z){ C.m.put(rb(.07,y1-y0,.15,.03),0xfbf8f0,x,(y0+y1)/2,z); }); }
 function windows(C,x,y,z,w,h,nx,nz,rz,c){ var i,j; for(i=0;i<nx;i++)for(j=0;j<nz;j++){ var u=(i-(nx-1)/2)*w; C.g.put(new T.BoxGeometry(w*.56,.05,h*.58),c||(rnd()<.78?0xffd58a:0x7d8ea6),x+u*Math.cos(rz||0),y+u*Math.sin(rz||0),z+j*h,0,0,rz||0); } }
 function house(C,x,y,side,col,roof){ var w=5.2,l=4.6; C.m.put(rb(w,l,3.0,.10),[col,col],x,y,1.5).put(rb(w+.2,l+.2,.4,.06),0x9a9489,x,y,.2).put(prism(w+1.0,l+.9,2.1),[roof,roof],x,y,2.95).put(rb(.55,.55,1.6,.05),0xa8573f,x+1.3,y+.6,4.6).put(rb(1.0,.10,1.9,.05),0x7a4a2c,x,y-l/2-.04,1.1).put(rb(1.9,1.3,.14,.04),roof,x,y-l/2-.6,2.3).put(rb(.12,.12,2.2,.03),0xffffff,x-.8,y-l/2-1.1,1.1).put(rb(.12,.12,2.2,.03),0xffffff,x+.8,y-l/2-1.1,1.1); [-1.65,1.65].forEach(function(u){ C.m.put(rb(1.24,.08,1.24,.03),0xffffff,x+u,y-l/2-.02,1.75); C.g.put(rb(1.0,.10,1.0,.02),0xffd58a,x+u,y-l/2-.03,1.75); }); [-1.1,1.1].forEach(function(v){ [-1,1].forEach(function(e){ C.m.put(rb(.08,1.2,1.2,.03),0xffffff,x+e*(w/2+.02),y+v,1.75); C.g.put(rb(.10,.96,.96,.02),0xffd58a,x+e*(w/2+.03),y+v,1.75); }); }); C.g.put(rb(.7,.1,.6,.02),0xffd58a,x,y-l/2-.42,3.8); bush(C,x-2,y-3.1,.8); bush(C,x+2,y-3.1,.8); }
 function tower(C,x,y,w,l,h,col){ C.m.put(rb(w,l,h,.12),[col,col],x,y,h/2).put(rb(w+.3,l+.3,.45,.08),0xd9dde0,x,y,h).put(rb(w*.4,l*.4,1.1,.08),0x9aa3aa,x+w*.12,y,h+.6).put(rb(w+.12,l+.12,2.0,.08),0x39424b,x,y,1.0); var nz=Math.floor((h-3)/1.9),s=x>0?-1:1; windows(C,x,y-l/2-.02,3.0,w/4.4,1.9,4,nz); windows(C,x-(w/2+.02),y,3.0,l/4.4,1.9,4,nz,PI/2); windows(C,x+(w/2+.02),y,3.0,l/4.4,1.9,4,nz,PI/2); C.g.put(rb(w*.8,.06,1.1,.03),0xffe0a0,x,y-l/2-.09,1.0); C.m.put(rb(w*.94,.9,.12,.03),pick([0xe2554a,0x2f9e8f,0xf0a030,0x4477cc]),x,y-l/2-.45,2.0,-.22); }
 // painted boards: one picture sheet shared by all signs
 var sheet=(function(){ var c=canvas(1024,1024),x=c.getContext('2d'),W=512,H=256; function cell(i,f){ x.save(); x.translate((i%2)*W,Math.floor(i/2)*H); x.beginPath(); x.rect(0,0,W,H); x.clip(); f(); x.restore(); } function txt(s,px,py,sz,col,al,mw){ x.font='900 '+sz+'px Arial,sans-serif'; x.textAlign=al||'center'; x.textBaseline='middle'; x.fillStyle=col; x.fillText(s,px,py,mw||470); } function bg(a,b){ var g=x.createLinearGradient(0,0,W,H); g.addColorStop(0,a); g.addColorStop(1,b); x.fillStyle=g; x.fillRect(0,0,W,H); }
  cell(0,function(){ bg('#ff9d1e','#e2331f'); x.fillStyle='rgba(255,255,255,.16)'; for(var i=0;i<6;i++){ x.beginPath(); x.moveTo(i*110-60,H); x.lineTo(i*110+10,H); x.lineTo(i*110+130,0); x.lineTo(i*110+60,0); x.fill(); } txt('HIGHWAY',256,84,88,'#ffffff'); txt('HUSTLE',256,172,100,'#ffe14d'); });
  cell(1,function(){ bg('#2a1760','#0f7fc4'); txt('ENSAR',256,86,104,'#ffffff'); txt('G A M E S',256,180,68,'#7df3ff'); });
  cell(2,function(){ bg('#fff1d0','#ffd079'); x.fillStyle='#d98a3a'; x.beginPath(); x.ellipse(120,112,82,58,0,PI,0); x.fill(); x.fillStyle='#4caf3f'; x.fillRect(34,112,172,16); x.fillStyle='#7a3f20'; x.fillRect(40,128,160,26); x.fillStyle='#d98a3a'; x.fillRect(42,154,156,26); txt('BURGERS',350,92,58,'#c62f1d','center',280); txt('NEXT EXIT',350,160,44,'#4a2a16','center',280); });
  cell(3,function(){ bg('#0a8f7a','#05503f'); txt('KEEP YOUR',256,84,66,'#ffffff'); txt('DISTANCE',256,168,80,'#ffe14d'); });
  function road(i,a,b,ar){ cell(i,function(){ x.fillStyle='#0f7a4c'; x.fillRect(0,0,W,H); x.strokeStyle='#fff'; x.lineWidth=10; x.strokeRect(12,12,W-24,H-24); txt(a,ar?210:256,92,70,'#fff','center',ar?330:440); txt(b,ar?210:256,174,56,'#fff','center',ar?330:440); if(ar){ x.strokeStyle='#ffe14d'; x.lineWidth=20; x.lineCap='round'; x.beginPath(); x.moveTo(438,196); x.lineTo(438,70); x.moveTo(400,108); x.lineTo(438,66); x.lineTo(476,108); x.stroke(); } }); }
  road(4,'DOWNTOWN','12 km',true); road(5,'SUNSET BAY','48 km',true);
  cell(6,function(){ bg('#e53027','#a11313'); txt('HUSTLE GAS',256,130,82,'#ffffff'); }); cell(7,function(){ x.fillStyle='#ffc21a'; x.fillRect(0,0,W,H); x.fillStyle='#16181b'; for(var i=0;i<4;i++){ x.beginPath(); x.moveTo(30+i*122,20); x.lineTo(90+i*122,20); x.lineTo(140+i*122,128); x.lineTo(90+i*122,236); x.lineTo(30+i*122,236); x.lineTo(80+i*122,128); x.fill(); } });
  var t=new T.CanvasTexture(c); t.anisotropy=A; return t; })();
 function board(C,i,x,y,z,w,h,turn){ var g=new T.PlaneGeometry(w,h),u=g.attributes.uv,k; for(k=0;k<4;k++)u.setXY(k,((i%2)+.006+u.getX(k)*.988)/2,1-(Math.floor(i/2)+.012+(1-u.getY(k))*.976)/4); var n=g.toNonIndexed(); C.b.put(n,0xffffff,x,y,z,PI/2,turn||0,0); var q=n.attributes.uv.array; for(k=0;k<q.length;k++)C.b.uv.push(q[k]); }
 function billboard(C,i,x,y){ var t=0; [-2.3,2.3].forEach(function(u){ C.m.put(cyl(.13,.16,5,9),0x59626a,x+u,y+.25,2.5); }); C.m.put(rb(7.6,.28,4.0,.10),0x2c3238,x,y+.2,5.9,0,0,-t*-1); board(C,i,x+(-Math.sin(t))*-.02,y-.02,5.9,7.2,3.6,t); [-2,0,2].forEach(function(u){ C.g.put(rb(.4,.3,.14,.04),0xfff0c0,x+u*Math.cos(t),y-.7+u*Math.sin(t),8.15); }); shade(C,x,y,2.4); }
 function gantry(C,y){ [-8.0,7.6].forEach(function(x){ C.m.put(cyl(.17,.20,13.4,10),0x7d878f,x,y,6.7); }); [12.9,11.9].forEach(function(z){ C.m.put(rb(15.8,.16,.16,.05),0x8a949c,-.2,y,z); }); for(var i=0;i<14;i++)C.m.put(rb(.08,.08,1.25,.02),0x8a949c,-7.4+i*1.12,y,12.4,0,i%2?.6:-.6,0); C.m.put(rb(4.7,.12,2.45,.05),0x2c3238,-3.9,y-.12,12.4).put(rb(4.7,.12,2.45,.05),0x2c3238,2.5,y-.12,12.4); board(C,4,-3.9,y-.22,12.4,4.5,2.25); board(C,5,2.5,y-.22,12.4,4.5,2.25); }
 function overpass(C,y){ [-9.4,9.0].forEach(function(x){ C.m.put(rb(1.5,2.6,12,.25),[0x8e9399,0xb9bdc0],x,y,6); }); C.m.put(rb(150,4.4,1.0,.12),0xb3b8bc,0,y,12.6).put(rb(150,.22,.9,.06),0xd3d7d9,0,y-2.1,13.4).put(rb(150,.26,.18,.04),0xe9b13a,0,y-2.14,12.75); [-36,-23,23,36].forEach(function(x){ C.m.put(rb(1.5,2.4,12,.25),[0x8e9399,0xb9bdc0],x,y,6); }); }
 function cow(C,x,y,a){ var c=Math.cos(a),s=Math.sin(a); function at(u,v,z,g,col){ C.m.put(g,col,x+u*c-v*s,y+u*s+v*c,z,0,0,a); } at(0,0,.92,rb(.62,1.25,.62,.24),0xfaf6ee); at(.02,.22,1.0,rb(.66,.42,.44,.18),0x2a2523); at(-.02,-.40,.95,rb(.66,.30,.38,.14),0x2a2523); at(0,.86,1.18,rb(.36,.50,.36,.14),0xfaf6ee); at(0,1.12,1.08,rb(.28,.16,.22,.07),0xf0a9a2); [[-.2,.42],[.2,.42],[-.2,-.42],[.2,-.42]].forEach(function(q){ at(q[0],q[1],.32,rb(.15,.15,.66,.05),0xe9e2d6); }); shade(C,x,y,.8); }
 function bale(C,x,y,a){ C.m.put(new T.CylinderGeometry(.75,.75,1.1,16).rotateZ(PI/2),0xdcb24e,x,y,.75,0,0,a).put(new T.CylinderGeometry(.45,.45,1.13,14).rotateZ(PI/2),0xb98d34,x,y,.75,0,0,a); shade(C,x,y,1); }
 function barn(C,x,y,side){ var R=0xb8352b,W=0xf6f1e8; C.m.put(rb(7,8,4.4,.08),R,x,y,2.2).put(prism(7.9,8.8,2.9),[0x4a5058,0x737b84],x,y,4.35).put(prism(6.9,.1,2.5),R,x,y-4.44,4.4).put(rb(2.9,.12,3.1,.03),W,x,y-4.02,1.6).put(rb(2.5,.14,2.8,.03),0x8f241d,x,y-4.05,1.5).put(rb(3.7,.16,.18,.03),W,x,y-4.08,1.5,0,.85,0).put(rb(3.7,.16,.18,.03),W,x,y-4.08,1.5,0,-.85,0).put(rb(1.1,.14,1.0,.03),W,x,y-4.5,5.2).put(cyl(1.35,1.35,7.4,18),[0xb9c0c6,0xe6eaec],x+side*5.6,y+1,3.7).put(new T.SphereGeometry(1.37,18,9).scale(1,1,.8),0x8d979f,x+side*5.6,y+1,7.4); shade(C,x,y-2,4.6); }
 function gas(C,x,y){ C.m.put(rb(13,15,.10,.02),0x9da1a6,x+1,y,.02); C.m.put(rb(7.2,6.4,.75,.12),0xf5f6f7,x-1.2,y-1.5,4.9).put(rb(7.3,6.5,.28,.06),0xe2352b,x-1.2,y-1.5,4.75); [[-3.2,-3.6],[.9,-3.6],[-3.2,.7],[.9,.7]].forEach(function(q){ C.m.put(cyl(.17,.17,4.6,10),0xe9ebec,x+q[0],y+q[1],2.3); }); [-3.2,.9].forEach(function(u){ C.m.put(rb(1.0,4.6,.24,.08),0xc4c8cb,x+u,y-1.5,.14); [-2.7,-.3].forEach(function(v){ C.m.put(rb(.62,.62,1.55,.12),0xe2352b,x+u,y+v,1.0).put(rb(.5,.66,.4,.04),0x1b2126,x+u,y+v,1.42); }); }); C.g.put(rb(5.6,4.8,.06,.02),0xfff4d2,x-1.2,y-1.5,4.50); C.m.put(rb(6,4.4,3.2,.10),0xf3efe6,x+3.4,y+5,1.6).put(rb(6.2,4.6,.5,.08),0xe2352b,x+3.4,y+5,3.2); C.g.put(rb(4.8,.08,1.7,.03),0xffe3a6,x+3.4,y+2.78,1.4); C.m.put(cyl(.12,.14,7,9),0xd6dadd,x-4.6,y-6.6,3.5).put(cyl(.12,.14,7,9),0xd6dadd,x-2.2,y-6.6,3.5).put(rb(4.4,.4,2.3,.12),0x2c3238,x-3.4,y-6.4,7.1); board(C,6,x-3.4,y-6.64,7.1,4.2,2.1); board(C,6,x-1.2,y-4.74,4.98,1.5,.75); }
 function pond(C,x,y,r){ C.m.put(new T.CircleGeometry(1,30),0xc9b98a,x,y,.0,0,0,0,r*1.12,r*1.5,1); C.w.put(new T.CircleGeometry(1,30),0x4fb4dc,x,y,.03,0,0,0,r,r*1.38,1); for(var i=0;i<9;i++){ var a=rnd()*6.28; C.m.put(cyl(.02,.05,1.3,5),0x6d9a3a,x+Math.cos(a)*r*1.02,y+Math.sin(a)*r*1.4,.6); } rock(C,x-r,y-r*.9,1.1); rock(C,x+r*.9,y+r,1.4); for(i=0;i<5;i++)C.m.put(new T.CircleGeometry(.4,9),0x58a548,x+rr(-.6,.6)*r,y+rr(-.7,.7)*r,.05); }
 function field(C,x,y,w,l,c1,c2){ C.m.put(new T.PlaneGeometry(w,l),0x7a5a3a,x,y,.0); for(var u=-w/2+.6;u<w/2;u+=1.15)C.m.put(rb(.62,l-.8,.62,.24),[c1,c2],x+u,y,.28); }
 function turbine(C,x,y,s){ C.m.put(cyl(.20*s,.42*s,15*s,12),0xf4f6f7,x,y,7.5*s).put(rb(.7*s,1.7*s,.7*s,.25*s),0xe8ecee,x,y+.1,15.1*s); C.r.push([x,y-.95*s,15.1*s,s]); }
 function trees(C,x0,x1,n,f){ for(var i=0;i<n;i++)f(C,rr(x0,x1),(i+rnd()*.8)*40/n,rr(.85,1.35)); }

 /* ---------- PROCEDURAL INSTANCING: every kind of thing is modelled once ("proto") and drawn many times in one call ---------- */
 var env=window.hhStudioEnv(),MT={main:new T.MeshLambertMaterial({vertexColors:true}),glow:hhGlow(new T.MeshBasicMaterial({vertexColors:true}),.05),board:new T.MeshBasicMaterial({map:sheet,side:T.DoubleSide}),
  shade:new T.MeshBasicMaterial({color:0x0a1a08,transparent:true,opacity:.20,depthWrite:false}),pool:null,water:new T.MeshPhongMaterial({vertexColors:true,envMap:env,combine:T.MixOperation,reflectivity:.35,shininess:90,specular:0x99aabb}),blade:new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide})};
 MT.pool=(function(){ var c=canvas(128,128),x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64); g.addColorStop(0,'rgba(255,214,140,1)'); g.addColorStop(.5,'rgba(255,196,110,.42)'); g.addColorStop(1,'rgba(255,180,90,0)'); x.fillStyle=g; x.fillRect(0,0,128,128); return new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,fog:false}); })();
 var LEN=40,NC=8,NEAR=46,SEE=205,inst=new T.Group(),PR={},NUL=new T.Matrix4(); world.add(inst);
 function IM(geo,mat,cap,tint){ var m=new T.InstancedMesh(geo,mat,cap); m.instanceMatrix.setUsage(T.DynamicDrawUsage); m.frustumCulled=false; m.count=0; m.cap=cap; if(tint){ m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(cap*3).fill(1),3); m.instanceColor.setUsage(T.DynamicDrawUsage); } inst.add(m); return m; }
 // f draws the thing once at 0,0.  lo = simpler model for far away.  near = only drawn close to you
 function proto(name,cap,f,o){ o=o||{}; function bake(far,sd){ seed=sd; var C={m:new M2(),g:new M2(),b:new M2(),w:new M2(),s:new M2(),p:[],r:[],sh:[],far:far}; f(C); var P={sh:C.sh,p:C.p,r:C.r,parts:[]}; [['m','main'],['g','glow'],['b','board'],['w','water']].forEach(function(q){ var M=C[q[0]]; if(!M.p.length)return; var g=M.geo(); if(M.uv.length)g.setAttribute('uv',new T.Float32BufferAttribute(M.uv,2)); var im=IM(g,MT[q[1]],cap,q[0]==='m'); if(!/^(lamp|tower|board|house|gas|barn)/.test(name))im.layers.set(2); P.parts.push(im); }); return P; }
   var sd=300+Object.keys(PR).length*577; PR[name]={hi:bake(false,sd),lo:o.lo?bake(true,sd):null,near:!!o.near,r:o.r||1}; }
 [0,1,2].forEach(function(i){ proto('tree'+i,260,function(C){ tree(C,0,0,1,GREEN[[0,1,3][i]]); },{lo:1,r:1.35}); });
 [0,1].forEach(function(i){ proto('aut'+i,160,function(C){ tree(C,0,0,1,AUT[i]); },{lo:1,r:1.35}); proto('pine'+i,320,function(C){ pine(C,0,0,1); },{lo:1,r:1.1}); proto('bush'+i,220,function(C){ bush(C,0,0,1); },{lo:1,r:1}); proto('rock'+i,120,function(C){ rock(C,0,0,1); },{r:.9}); proto('hill'+i,40,function(C){ hill(C,0,0,1,1); }); });
 [undefined,0xffd23f,0xb98cff].forEach(function(c,i){ proto('flow'+i,40,function(C){ flowers(C,0,0,.8,2.4,c); },{near:1,r:1}); });
 proto('grass',900,function(C){ for(var i=0;i<7;i++){ var h=rr(.22,.52),g=new T.ConeGeometry(.045,h,3,1,true).toNonIndexed(),N=g.attributes.normal,k; g.rotateX(PI/2); for(k=0;k<N.count;k++)N.setXYZ(k,0,0,1); C.m.put(g,[0x4c8f35,0x9fd463,0,.5],rr(-.28,.28),rr(-.28,.28),h/2,0,0,0); } },{near:1,r:.1});
 proto('lamp',40,function(C){ lampPost(C,0,1); }); proto('fence',90,function(C){ fence(C,0,0,10); });
 [0xb4533a,0x46586e,0x7a4a35].forEach(function(roof,i){ proto('house'+i,40,function(C){ house(C,0,0,1,0xf4efe6,roof); },{r:4}); });
 [[7,7.2,13],[7,7.2,18],[7,7.2,25],[9,9,31]].forEach(function(q,i){ proto('tower'+i,40,function(C){ tower(C,0,0,q[0],q[1],q[2],0xeeeeee); },{r:4.4}); });
 proto('walk',10,function(C){ C.m.put(rb(2.6,40,.16,.03),0xb9bdc0,9.0,20,.02).put(rb(2.6,40,.16,.03),0xb9bdc0,-9.0,20,.02); });
 proto('barn',8,function(C){ barn(C,0,0,1); },{r:6}); proto('gas',8,function(C){ gas(C,0,0); },{r:8}); proto('cow',50,function(C){ cow(C,0,0,0); },{r:.9}); proto('bale',40,function(C){ bale(C,0,0,0); },{r:.9});
 [0,1,2,3].forEach(function(i){ proto('board'+i,12,function(C){ billboard(C,i,0,0); },{r:2.6}); });
 proto('gantry',8,function(C){ gantry(C,0); }); proto('over',8,function(C){ overpass(C,0); }); proto('pond',12,function(C){ pond(C,0,0,6); },{r:8});
 proto('corn',12,function(C){ field(C,0,0,15,34,0x4f8f2c,0xb5cf4a); }); proto('wheat',12,function(C){ field(C,0,0,15,34,0xb98a2c,0xf0d066); }); proto('mill',14,function(C){ turbine(C,0,0,1); });
 var shadeI=IM(new T.CircleGeometry(1,14),MT.shade,1500),poolI=IM(new T.PlaneGeometry(6.4,8),MT.pool,40),bladeI=IM((function(){ var m=new TM(); for(var i=0;i<3;i++){ var g=new T.ConeGeometry(.34,6.2,4,1).scale(1,1,.25); g.translate(0,3.3,0); g.rotateZ(i*PI*2/3); m.add(g,0xffffff); } m.add(new T.SphereGeometry(.42,12,8),0xffffff); return m.geo(); })(),MT.blade,14); shadeI.renderOrder=1; poolI.renderOrder=2; shadeI.layers.set(2); poolI.layers.set(2);
 // VOLUMETRIC LIGHT: cones of light under the street lamps and in front of your car (evening and night)
 var CN=hhCone(.25,2.9,7.5,0xffd9a0,0,1.5),coneI=IM(CN.geo.rotateX(PI/2),CN.mat,40); CN.mat.vertexShader=CN.mat.vertexShader.replace('-position.y/h','-position.z/h'); coneI.renderOrder=4; coneI.layers.set(2);
 var HL=hhCone(.10,1.15,10,0xfff0d0,0,1.9),beams=[-.38,.38].map(function(x){ var m=new T.Mesh(HL.geo,HL.mat); m.rotation.x=PI; m.rotation.z=x*.10; m.position.set(x,1.1,.55); m.renderOrder=4; m.layers.set(2); return m; }),beamG=new T.Group(); beams.forEach(function(m){ beamG.add(m); }); world.add(beamG);

 /* ---------- the road builder: makes up a new place each time you have driven past one ---------- */
 var chunks=[],dist=0,rot=[],lite=0,KIND=['meadow','farm','town','gas','forest','city','lake','autumn'];
 function Builder(c){ var used=[];
   function free(x,y,r){ return !used.some(function(u){ var a=u[0]-x,b=u[1]-y,q=u[2]+r; return a*a+b*b<q*q; }); }
   var B={ side:function(){ return rnd()<.5?-1:1; },
    put:function(n,x,y,o){ o=o||{}; var s=o.s||1,p=PR[n],sx=o.sx||s,sy=o.sy||s,sz=o.sz||s,e=new T.Matrix4().compose(new T.Vector3(x,y+c.y,o.z||0),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),o.rz||0),new T.Vector3(sx,sy,sz)).elements,t=o.tint||[1,1,1];
      c.items.push({p:p,m:e,t:t,x:x,y:y+c.y,s:s,rz:o.rz||0,v:rnd()}); used.push([x,y,(o.r||p.r)*Math.max(sx,sy)]); return B; },
    near:function(n,x,y,o){ if(free(x,y,PR[n].r*((o&&o.s)||1)))B.put(n,x,y,o); return B; },
    // spread n things over an area, never on top of each other
    fill:function(names,n,x0,x1,o){ o=o||{}; for(var i=0;i<n;i++)for(var k=0;k<5;k++){ var nm=pick(names),s=rr(o.a||.8,o.b||1.35),x=rr(x0,x1)*(o.one||B.side()),y=rr(.5,39.5); if(!free(x,y,PR[nm].r*s*(o.tight||1)))continue; var g=rr(.84,1.12); B.put(nm,x,y,{s:s,sz:s*rr(.9,1.18),rz:rnd()*6.28,tint:[g*rr(.92,1.08),g,g*rr(.9,1.04)]}); break; } return B; },
    hills:function(h){ [-1,1].forEach(function(d){ var n=rnd()<.5?2:1; for(var i=0;i<n;i++){ var r=rr(20,30); c.items.push(null); B.put('hill'+(rnd()<.5?0:1),d*rr(60,72),rr(4,36),{sx:r,sy:r*.8,sz:h*rr(.7,1.25),r:.7}); } }); return B; },
    fence:function(d){ for(var i=0;i<4;i++)c.items.push(null),B.put('fence',9.2*d,i*10,{r:.01}); return B; },
    board:function(i,d,y){ return B.put('board'+i,14.3*d,y,{rz:d>0?-.30:.30}); } }; return B; }
 var GREENS=['tree0','tree1','tree2'],PAINTS=[[1,.93,.80],[.80,.91,.98],[1,.84,.78],[.90,.97,.84],[1,.90,.68],[.93,.87,1],[1,1,1]],WALLS=[[.86,.62,.47],[.70,.78,.86],[.95,.87,.72],[.62,.69,.63],[.82,.55,.47],[.88,.90,.93],[.55,.62,.74]];
 var MAKE={
  meadow:function(B){ if(rnd()<.6)B.board(pick([0,1,2]),B.side(),rr(8,34)); for(var i=0;i<4;i++)B.near('flow'+Math.floor(rnd()*3),B.side()*rr(9.3,10.6),rr(4,36)); B.fill(GREENS,13,11,21).fill(GREENS.concat('pine0'),18,23,48).fill(['bush0','bush1'],9,9.6,20,{a:.7,b:1.2}).fill(['rock0','rock1'],5,9.6,24,{a:.7,b:1.8}).hills(12); },
  farm:function(B){ var d=B.side(),i; B.put('barn',d*rr(19,22),rr(18,30)); if(rnd()<.5)B.put('barn',d*rr(33,38),rr(10,30),{tint:[.95,.95,1]}); B.fence(1).fence(-1).put(pick(['corn','wheat']),-d*rr(30,34),20,{r:7}); if(rnd()<.6)B.put(pick(['corn','wheat']),-d*49,20,{r:7}); B.fill(['cow'],Math.floor(rr(5,9)),11,20,{one:-d,a:.95,b:1.1}).fill(['cow'],2,11,14,{one:d,a:.95,b:1.1}).fill(['bale'],5,11,16,{one:d,a:.95,b:1.1}).fill(GREENS,5,11.5,16,{a:1}).fill(GREENS,10,28,52).fill(['bush0','bush1'],4,10.5,20).hills(10); },
  town:function(B){ [-1,1].forEach(function(d){ [[14.4,7],[14.4,20.5],[14.4,34],[26,13],[26,28]].forEach(function(q){ if(rnd()<.86)B.put('house'+Math.floor(rnd()*3),d*(q[0]+rr(-.2,.7)),q[1]+rr(-1.2,1.2),{tint:pick(PAINTS),sz:rr(.95,1.18)}); }); if(rnd()<.6)B.fence(d); }); B.fill(GREENS,10,10.8,22,{a:.8,b:1.1}).fill(GREENS,14,32,52).fill(['bush0','bush1'],8,10.2,20,{a:.7,b:1}).hills(10); },
  gas:function(B){ var d=B.side(); B.put('gas',d*17.5,rr(16,23)); if(rnd()<.8)B.board(2,-d,rr(8,32)); B.fill(GREENS,9,11,21,{one:-d}).fill(GREENS.concat('pine1'),18,26,48).fill(['bush0','bush1'],7,9.6,19).hills(12); for(var i=0;i<2;i++)B.near('flow1',-d*9.6,rr(4,36)); },
  forest:function(B){ if(rnd()<.35)B.put('over',0,20,{r:.1}); B.fill(['pine0','pine1'],34,10.2,22,{a:.75,b:1.5,tight:.8}).fill(['pine0','pine1','pine0','tree2'],34,22,50,{a:.9,b:1.7,tight:.8}).fill(['rock0','rock1'],7,9.6,20,{a:.8,b:2}).fill(['bush1'],6,9.6,20,{a:.6,b:1}).hills(19); },
  city:function(B){ B.put('walk',0,0,{r:.01}); [-1,1].forEach(function(d){ for(var i=0;i<4;i++){ if(rnd()<.88)B.put('tower'+Math.floor(rnd()*3),d*rr(14.5,15.2),5+i*10,{sz:rr(.8,1.25),tint:pick(WALLS)}); else B.near(pick(GREENS),d*14,3+i*10).near(pick(GREENS),d*13,7+i*10).near('bush0',d*11.4,5+i*10); if(rnd()<.6)B.put('tower3',d*rr(27.5,30),5+i*10,{sz:rr(.75,1.35),tint:pick(WALLS)}); B.put(pick(GREENS),d*9.2,9.9+i*10,{s:.62,rz:rnd()*6}); } }); B.hills(6); },
  lake:function(B){ var d=B.side(),s=rr(.95,1.3); B.put('pond',d*(12+s*6),rr(14,26),{s:s}).fence(-d); if(rnd()<.7)B.put(pick(['corn','wheat']),-d*rr(19.5,22),20,{r:7}); for(var i=0;i<3;i++)if(rnd()<.8)B.put('mill',B.side()*rr(36,50),rr(3,37),{s:rr(1,1.35)}); if(rnd()<.5)B.board(3,d,37); B.fill(['bush0','bush1'],7,9.8,13,{one:d,a:.7}).fill(['aut0','aut1','tree1','tree0'],10,12,30,{one:d}).fill(['aut0','aut1','tree1'],14,29,50).hills(9); },
  autumn:function(B){ if(rnd()<.7)B.put('gantry',0,rr(10,20),{r:.1}); if(rnd()<.6)B.board(1,B.side(),rr(26,36)); var L=['aut0','aut1','aut0','aut1','tree1','tree0']; B.fill(L,16,10.8,21).fill(L,22,22,50).fill(['bush0','bush1'],6,9.6,20).fill(['rock0'],3,9.6,18).hills(13); B.near('flow0',9.5,rr(4,36)).near('flow1',-9.5,rr(4,36)); }
 };
 var lastK=[];
 function nextKind(){ var a=lastK[lastK.length-1],b=lastK[lastK.length-2]; if((a==='city'||a==='forest')&&b!==a&&rnd()<.55)return a; var L=KIND.filter(function(k){ return lastK.slice(-3).indexOf(k)<0; }); return pick(L); }
 function build(c,kind){ c.kind=kind||nextKind(); lastK.push(c.kind); if(lastK.length>4)lastK.shift(); c.items=[]; var B=Builder(c); MAKE[c.kind](B); [10,30].forEach(function(y){ B.put('lamp',0,y,{r:.01}); B.put('lamp',.1,y,{rz:PI,r:.01}); });
   if(c.kind!=='city')for(var i=0;i<110;i++){ var u=rnd(),g=rr(.85,1.15); B.near('grass',B.side()*(8.7+u*u*13),rnd()*40,{s:rr(.8,1.7),rz:rnd()*6,tint:[g,g,g*.9],r:.01}); } c.items=c.items.filter(Boolean); c.lod=-1; }
 function rebuild(){ var k,n; for(k in PR)[PR[k].hi,PR[k].lo].forEach(function(P){ if(P)P.parts.forEach(function(m){ m.count=0; }); }); shadeI.count=poolI.count=coneI.count=0; rot.length=0; var E=shadeI.instanceMatrix.array,q=NUL.elements;
   chunks.forEach(function(c){ if(!c.lod)return; c.items.forEach(function(o){ var p=o.p; if(p.near&&(c.lod<2||lite))return; if(lite>1&&Math.abs(o.x)>22&&o.v<.4&&p.lo)return; var P=(c.lod<2||lite>2)&&p.lo?p.lo:p.hi; P.parts.forEach(function(m){ var i=m.count; if(i>=m.cap)return; m.instanceMatrix.array.set(o.m,i*16); if(m.instanceColor)m.instanceColor.array.set(o.t,i*3); m.count++; });
     P.sh.forEach(function(h){ var i=shadeI.count; if(i>=shadeI.cap)return; var r=h[2]*o.s; E.set([r,0,0,0,0,r,0,0,0,0,1,0,o.x+h[0]*o.s,o.y+h[1]*o.s,.02,1],i*16); shadeI.count++; });
     P.p.forEach(function(h){ var i=poolI.count,cs=Math.cos(o.rz)*h[0]; if(i<poolI.cap){ poolI.instanceMatrix.array.set([1,0,0,0,0,1,0,0,0,0,1,0,o.x+cs,o.y,.04,1],i*16); poolI.count++; coneI.instanceMatrix.array.set([1,0,0,0,0,1,0,0,0,0,1,0,o.x+cs*.82,o.y,7.6,1],i*16); coneI.count++; } });
     P.r.forEach(function(h){ if(rot.length<bladeI.cap)rot.push([o.x,o.y+h[1]*o.s,h[2]*o.s,o.s,o.v*6]); }); }); });
   inst.children.forEach(function(m){ m.visible=m.count>0; if(m.count){ m.instanceMatrix.updateRange.count=m.count*16; m.instanceMatrix.needsUpdate=true; if(m.instanceColor){ m.instanceColor.updateRange.count=m.count*3; m.instanceColor.needsUpdate=true; } } }); bladeI.count=rot.length; bladeI.visible=rot.length>0; }
 function restart(){ seed=1+Math.floor(Math.random()*2147483000); dist=0; lastK=[]; chunks.length=0; KIND.length; ['meadow','farm','town','gas','lake','autumn','city','forest'].forEach(function(k,i){ var c={y:-34+i*LEN}; build(c,i<2||chunks.first?k:undefined); chunks.push(c); }); inst.position.y=0; scroll(0); }
 function scroll(d){ var dirty=false; dist+=d; if(dist>1600){ chunks.forEach(function(c){ c.y-=dist; c.items.forEach(function(o){ o.y-=dist; o.m[13]-=dist; }); }); dist=0; dirty=true; }
   chunks.forEach(function(c){ if(c.y-dist<-LEN-24){ var top=-1e9; chunks.forEach(function(q){ if(q!==c)top=Math.max(top,q.y); }); c.y=top+LEN; build(c); } var p=c.y-dist,l=p>=SEE||p<-LEN-17?0:p>=NEAR?1:2; if(l!==c.lod){ c.lod=l; dirty=true; } });
   if(dirty)rebuild(); inst.position.y=-dist; }
 var bM=new T.Matrix4(),bQ=new T.Quaternion(),bE=new T.Euler(),bP=new T.Vector3(),bS=new T.Vector3();
 function spinMills(t){ if(!rot.length)return; rot.forEach(function(r,i){ bladeI.setMatrixAt(i,bM.compose(bP.set(r[0],r[1],r[2]),bQ.setFromEuler(bE.set(PI/2,t*1.5+r[4],0)),bS.set(r[3],r[3],r[3]))); }); bladeI.instanceMatrix.needsUpdate=true; }
 restart();

 /* ---------- guard rails: same places, one mesh each instead of four ---------- */
 (function(){ var m=new TM(),i; function sec(y,z0){ m.add(rb(.12,.16,.80,.03),0x565c62,0,y,.40).add(rb(.17,.05,.12,.02),0xff7a1a,0,y,.86); [.64,.40].forEach(function(z){ m.add(rb(.10,2.02,.155,.045),0xcfd5da,0,y+1,z); }); m.add(rb(.05,2.02,.12,.01),0x9aa2a9,0,y+1,.52); }
  sec(0); var one=m.geo(),mat=new T.MeshPhongMaterial({vertexColors:true,envMap:env,combine:T.MixOperation,reflectivity:.12,shininess:60,specular:0x777777});
  var L=dashes.filter(function(d){ return d.userData.span===120; }); L.forEach(function(g){ while(g.children.length)g.remove(g.children[0]); if(g.position.x>0)g.add(new T.Mesh(one,mat)); });
  m=new TM(); for(i=0;i<84;i++)sec(i*2); var left=new T.Mesh(m.geo(),mat); left.position.x=-6.6; world.add(left); var ref=L.filter(function(g){ return g.position.x<0; })[0]; window.__railLeft=function(){ left.position.y=-24+(((ref.position.y%2)+2)%2); }; })();

 /* ---------- hot-air balloons ---------- */
 var balloons=[]; (function(){ [[0xff5a4a,0xffe14d,-95,58,-190],[0x3f7fe0,0xffffff,88,74,-215],[0xff9d1e,0x8a3fd0,-28,92,-235]].forEach(function(q){ var m=new TM(),i; for(i=0;i<12;i++)m.add(new T.SphereGeometry(7,4,12,i*PI/6,PI/6),i%2?q[0]:q[1]); m.add(new T.CylinderGeometry(5.6,1.7,5.2,14,1,true),q[0],0,-6.3,0).add(rb(2.2,2.2,1.7,.3),0x8a5a30,0,-11.4,0); [-.9,.9].forEach(function(x){ m.add(new T.CylinderGeometry(.07,.07,2.6,5),0x40342a,x,-9.6,0); }); var b=new T.Mesh(m.geo(),new T.MeshLambertMaterial({vertexColors:true,fog:false})); b.position.set(q[2],q[3],q[4]); b.scale.setScalar(.72); b.userData.y=q[3]; sky.add(b); balloons.push(b); }); })();

 /* ---------- traffic: varied vehicles that drive, keep their distance and never pass through each other ---------- */
 var LN=[-5,-2.5,0,2.5],FAR=92,HW={car:.6,truck:.82,bike:.3},HH={car:1.2,truck:2.75,bike:.85};
 function laneX(o){ var u=o.userData; return u.hornTarget!==undefined?u.hornTarget:(u.baseX!==undefined?u.baseX:o.position.x); }
 function inLane(o,x){ var u=o.userData; return Math.abs(laneX(o)-x)<1.3||Math.abs((u.baseX!==undefined?u.baseX:o.position.x)-x)<1.3; }
 function roomAt(x,y,hh,gap){ return !obstacles.some(function(o){ return inLane(o,x)&&Math.abs(o.position.y-y)<(o.userData.vis||o.userData.halfH)+hh+gap; }); }
 function openLanes(y,x,hh){ return LN.filter(function(l){ return l!==x&&!obstacles.some(function(o){ return o.userData.lethal&&inLane(o,l)&&Math.abs(o.position.y-y)<(o.userData.vis||1)+hh+5; }); }).length; }
 function mk(type,y){ var hh=HH[type]||.65,L=LN.slice().sort(function(){ return Math.random()-.5; }),x=null,i;
   for(i=0;i<4;i++)if(roomAt(L[i],y,hh,type==='hole'||type==='oil'?1.2:2.4)&&(HH[type]===undefined||openLanes(y,L[i],hh)>0)){ x=L[i]; break; } if(x===null)return null;
   var o,u,k=''; if(type==='car'){ k=['sedan','sedan','suv','hatch','pickup','van','taxi','suv'][Math.floor(Math.random()*8)]; o=TR.make(k); u={halfW:.55,halfH:1,speedFactor:.88}; }
   else if(type==='truck'){ k=['truck','truck2','tanker','bus'][Math.floor(Math.random()*4)]; o=TR.make(k); u={halfW:.82,halfH:2.75,speedFactor:.80}; }
   else if(type==='bike'){ o=TR.make('bike'); u={halfW:.3,halfH:.7,speedFactor:.94,baseX:x,phase:Math.random()*6.28}; }
   else{ o=type==='hole'?hole():oil(); u={halfW:.6,halfH:.6,speedFactor:1}; }
   u.type=type; u.kind=k; u.sculpt=true; u.lethal=HH[type]!==undefined; u.vis=hh; u.f=u.speedFactor; u.brakeMesh=o.userData.brakeMesh; u.inMesh=o.userData.inMesh; u.glassMesh=o.userData.glassMesh; u.axles=o.userData.axles; u.wheelR=o.userData.wheelR; o.userData=u; o.position.set(x,y,u.lethal?0:.03); scene.add(o); obstacles.push(o); return o; }
 function roll(){ var r=Math.random(); return r<.4?'car':r<.55?'truck':r<.75?'bike':r<.88?'hole':'oil'; }
 spawnObstacle=function(y){ var t=roll(); y=y||FAR; if(!mk(t,y)&&t==='truck')mk('car',y); };
 spawnPower=function(){ var r=Math.random(),p=power(r<.55?'coin':r<.8?'shield':'slowmo'),L=LN.slice().sort(function(){ return Math.random()-.5; }),x=L[0]; for(var i=0;i<4;i++)if(roomAt(L[i],60,.6,1)){ x=L[i]; break; } p.position.set(x,60,.9); scene.add(p); powerups.push(p); };
 window.hhFlow=function(dt){                                // runs once per step, before anything moves
   var V=obstacles.filter(function(o){ return o.userData.lethal; }).sort(function(a,b){ return a.position.y-b.position.y; }),i,j,k;
   for(i=0;i<V.length;i++){ var o=V[i],u=o.userData,want=u.speedFactor,hard=want,lanes=[0,0,0,0];
     for(j=i-1;j>=0;j--){ var q=V[j],w=q.userData,gap=o.position.y-q.position.y-u.vis-w.vis; if(gap>11)continue;
       var same=Math.abs(laneX(q)-laneX(o))<1.3||Math.abs(q.position.x-o.position.x)<u.halfW+w.halfW+.12||Math.abs(laneX(q)-o.position.x)<u.halfW+w.halfW+.12||Math.abs(q.position.x-laneX(o))<u.halfW+w.halfW+.12;
       if(same){ if(gap<5)want=Math.min(want,w.f+(want-w.f)*Math.max(0,(gap-1.4)/3.6)); if(gap<1.4)hard=Math.min(hard,w.f*(gap<.9?.96:1)); }
       if(gap<6)for(k=0;k<4;k++)if(inLane(q,LN[k]))lanes[k]=Math.max(lanes[k],1/(w.f||1)); }
     var mine=0; for(k=0;k<4;k++)if(inLane(o,LN[k]))mine=k; var wall=true,slow=1; for(k=0;k<4;k++)if(k!==mine){ if(!lanes[k])wall=false; else slow=Math.min(slow,1/lanes[k]); } if(wall)want=Math.min(want,slow);   // always leave the player a way through
     u.f+=(want-u.f)*Math.min(1,dt*6); if(u.f>hard)u.f=hard;
     if(u.brakeMesh)u.brakeMesh.material=u.f>u.speedFactor+.02||u.f<u.speedFactor-.02||u.hornTarget!==undefined&&Math.abs(o.position.x-u.hornTarget)>.1?TR.materials().stop:TR.materials().tail;
     var tx=u.hornTarget!==undefined?u.hornTarget-(u.baseX!==undefined?u.baseX:o.position.x):0; o.rotation.z+=(-Math.max(-.22,Math.min(.22,tx*.16))-o.rotation.z)*Math.min(1,dt*8); if(u.baseX!==undefined)o.rotation.y=Math.cos(u.phase)*.16; }
   powerups.forEach(function(p){ var t=p.userData.type; if(t==='zone'||t==='boost')return; var z=.9; V.forEach(function(o){ if(Math.abs(o.position.x-p.position.x)<1.3&&Math.abs(o.position.y-p.position.y)<o.userData.vis+1.6)z=o.userData.type==='truck'?3.1:o.userData.kind==='van'?2.3:2.0; }); p.position.z+=(z-p.position.z)*Math.min(1,dt*9); });
 };
 window.hhLanesClear=function(o,to){                        // horn: a vehicle may only cross lanes that are really empty
   var a=o.userData.baseX!==undefined?o.userData.baseX:o.position.x,lo=Math.min(a,to),hi=Math.max(a,to); return !obstacles.some(function(q){ if(q===o)return false; return LN.some(function(l){ return l>lo-1.2&&l<hi+1.2&&Math.abs(l-a)>1.2&&inLane(q,l); })&&Math.abs(q.position.y-o.position.y)<(q.userData.vis||q.userData.halfH)+(o.userData.vis||1)+2.6; }); };
 var _reset=window.reset; if(typeof _reset==='function'){ window.reset=function(){ var r=_reset.apply(this,arguments); for(var y=24;y<FAR-6;y+=13)spawnObstacle(y+Math.random()*4); restart(); mixTo(1); paint(); return r; }; var rbn=document.getElementById('restart'); if(rbn)rbn.onclick=function(){ window.reset(); }; }

 /* ---------- nicer pick-ups, oil and potholes ---------- */
 var gold=new T.MeshPhongMaterial({color:0xffc928,envMap:env,combine:T.MixOperation,reflectivity:.28,shininess:120,specular:0xffffff,emissive:0x5a3a00}),
     blue=new T.MeshPhongMaterial({color:0x2ab8ff,envMap:env,combine:T.MixOperation,reflectivity:.22,shininess:120,specular:0xffffff,emissive:0x07385a}),
     viol=new T.MeshPhongMaterial({color:0xb04dff,envMap:env,combine:T.MixOperation,reflectivity:.22,shininess:120,specular:0xffffff,emissive:0x330a5a}),
     halo=(function(){ var c=canvas(128,128),x=c.getContext('2d'),g=x.createRadialGradient(64,64,8,64,64,64); g.addColorStop(0,'rgba(255,255,255,.85)'); g.addColorStop(.4,'rgba(255,255,255,.30)'); g.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=g; x.fillRect(0,0,128,128); return new T.CanvasTexture(c); })();
 var coinG=(function(){ var pts=[[0,.05],[.40,.05],[.42,.09],[.52,.09],[.56,.05],[.56,-.05],[.52,-.09],[.42,-.09],[.40,-.05],[0,-.05]].map(function(p){ return new T.Vector2(p[0],p[1]); }); return new T.LatheGeometry(pts.reverse(),30); })(),
     starG=(function(){ var s=new T.Shape(),i; for(i=0;i<10;i++){ var a=i*PI/5+PI/2,r=i%2?.13:.30; i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r); } return new T.ExtrudeGeometry(s,{depth:.16,bevelEnabled:false}); })(),
     shieldG=(function(){ var s=new T.Shape(); s.moveTo(0,.62); s.quadraticCurveTo(.30,.50,.52,.44); s.quadraticCurveTo(.54,-.20,0,-.62); s.quadraticCurveTo(-.54,-.20,-.52,.44); s.quadraticCurveTo(-.30,.50,0,.62); return new T.ExtrudeGeometry(s,{depth:.10,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:3,curveSegments:10}); })();
 var _power=power; power=function(type){ if(type!=='coin'&&type!=='shield'&&type!=='slowmo')return _power(type); var g=new T.Group(),m; g.userData.type=type;
   if(type==='coin'){ m=new T.Mesh(coinG,gold); var st=new T.Mesh(starG,new T.MeshBasicMaterial({color:0xfff3b0})); st.rotation.x=-PI/2; st.position.y=-.08; m.add(st); }
   else if(type==='shield'){ m=new T.Mesh(shieldG,blue); m.rotation.x=PI/2; m.position.y=.05; }
   else{ m=new T.Mesh(new T.OctahedronGeometry(.6,0).scale(.8,.8,1.1),viol); }
   g.add(m); var h=new T.Sprite(new T.SpriteMaterial({map:halo,color:{coin:0xffd23f,shield:0x4dd2ff,slowmo:0xc07aff}[type],transparent:true,opacity:.55,depthWrite:false,blending:T.AdditiveBlending})); h.scale.set(2.3,2.3,1); g.add(h); return g; };
 function decal(f,op){ var c=canvas(256,256); f(c.getContext('2d')); return new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,opacity:op||1,depthWrite:false}); }
 function blob(x,r,j,s){ x.beginPath(); for(var i=0;i<=40;i++){ var a=i/40*6.2832,k=r*(1+j*(Math.sin(a*3+s)+Math.sin(a*5+s*2)*.6+Math.sin(a*8+s)*.35)); x.lineTo(128+Math.cos(a)*k,128+Math.sin(a)*k); } x.closePath(); }
 var oilM=decal(function(x){ blob(x,92,.07,1); x.fillStyle='#0c0b12'; x.fill(); x.save(); x.clip(); ['#3b1d78','#0f6f8f','#1fa27a','#b8962c','#9c2d73'].forEach(function(c,i){ x.strokeStyle=c; x.globalAlpha=.55; x.lineWidth=11; x.beginPath(); x.ellipse(118,122,78-i*14,56-i*10,.5,0,7); x.stroke(); }); x.globalAlpha=.7; x.fillStyle='#fff'; x.beginPath(); x.ellipse(92,82,22,7,-.6,0,7); x.fill(); x.restore(); }),
     holeM=decal(function(x){ blob(x,100,.07,2); x.fillStyle='#6b6e75'; x.fill(); blob(x,84,.09,2); x.fillStyle='#2a2623'; x.fill(); var g=x.createRadialGradient(128,140,10,128,128,84); g.addColorStop(0,'#5b4a3a'); g.addColorStop(1,'#141110'); blob(x,76,.09,2); x.fillStyle=g; x.fill(); x.strokeStyle='#23242a'; x.lineWidth=4; for(var i=0;i<7;i++){ var a=i*.9; x.beginPath(); x.moveTo(128+Math.cos(a)*92,128+Math.sin(a)*92); x.lineTo(128+Math.cos(a+.1)*108,128+Math.sin(a+.1)*108); x.lineTo(128+Math.cos(a)*124,128+Math.sin(a)*124); x.stroke(); } }),decG=new T.PlaneGeometry(1.9,1.9);
 hole=function(){ var g=new T.Group(); g.add(new T.Mesh(decG,holeM)); g.children[0].layers.set(2); return g; }; oil=function(){ var g=new T.Group(); g.add(new T.Mesh(decG,oilM)); g.children[0].layers.set(2); return g; };

 /* ---------- COLOR GRADING: every time of day has its own movie look ---------- */
 var FX=window.hhFX?hhFX(renderer):null,LOOK=[ /* shadows (r,g,b)  highlights (r,g,b)  color  contrast  dark corners  bloom  shafts */
  [.98,1.00,1.04, 1.02,1.01,.98, 1.05,.16,.16,.34,.42],[.97,1.01,1.04, 1.02,1.01,.99, 1.06,.16,.15,.30,.34],[.99,.99,1.00, 1.05,1.01,.93, 1.06,.20,.20,.42,.62],[.96,.97,1.08, 1.07,1.00,.93, 1.08,.20,.24,.60,.95],[.98,.95,1.10, 1.06,.99,.99, 1.08,.16,.24,.70,.8],
  [1.02,1.04,1.12, 1.06,1.03,1.00, 1.04,.08,.24,.95,.40],[1.04,1.07,1.12, 1.09,1.05,.98, 1.02,.06,.26,1.05,.32],[1.04,1.08,1.11, 1.08,1.05,.99, 1.02,.06,.26,1.05,.32],[.97,.98,1.07, 1.07,1.00,.94, 1.07,.18,.24,.62,.9],[.98,1.00,1.03, 1.03,1.01,.97, 1.05,.16,.17,.36,.5],[.96,.97,1.08, 1.07,1.00,.92, 1.09,.22,.24,.62,.9]],lk=LOOK[0].slice(),lkG=-1;
 function grade(){ if(!FX)return; var g=LOOK[goal]||LOOK[0],k=lkNow; for(var i=0;i<g.length;i++)lk[i]+=(g[i]-lk[i])*k; var u=FX.U; u.shad.value.set(lk[0],lk[1],lk[2]); u.high.value.set(lk[3],lk[4],lk[5]); u.sat.value=lk[6]; u.con.value=lk[7]; u.vig.value=lk[8]; u.bloom.value=lk[9]; u.rayK.value=lk[10]*3.4; }
 var lkNow=1;

 /* ---------- paint the world for the current time of day ---------- */
 function paint(){ var n=now[10]; skyU.night.value=n; fog.color.copy(now[1]); root.background=null; renderer.setClearColor(now[1],1);
   sun.color.copy(now[3]); sun.intensity=now[4]; hemi.color.copy(now[5]); hemi.groundColor.copy(now[6]); hemi.intensity=now[7]; litColor(ground.material,now[8]); litColor(tar.material,now[9]);
   MT.glow.color.setRGB(.42+.58*n,.60+.40*n,.92+.08*n); MT.board.color.copy(now[9]).lerp(WHITE,.45); MT.pool.opacity=.50*n; MT.shade.opacity=.20*(1-.55*n); MT.water.color.copy(now[8]); sky.stars.material.opacity=Math.max(0,n*1.6-.75); cloudMat.forEach(function(m){ m.color.copy(now[1]).lerp(WHITE,.72*(1-n)); m.opacity=.95-.45*n; });
   document.body.style.backgroundColor='#'+now[1].getHexString(); poolI.material.visible=n>.05; CN.mat.visible=HL.mat.visible=n>.05; CN.mat.uniforms.k.value=.80*n; HL.mat.uniforms.k.value=.42*n; MT.glow.opacity=1-(.06+.80*n); grade(n); beam.visible=n>.05; }
 var beam=new T.Mesh(new T.PlaneGeometry(4.2,11),MT.pool); beam.position.set(0,6.6,.05); beam.renderOrder=2; beam.layers.set(2); world.add(beam);      // headlights on the road at night
 updateWorldColor=function(){ goal=Math.floor(Math.max(0,score)/100)%10; lastColorStage=goal; };
 function polish(p){ if(p.userData.sculpt||p.userData.pol===p.children[0])return; p.userData.pol=p.children[0]; p.traverse(function(o){ var m=o.material; if(o.isMesh&&m&&m.type==='MeshBasicMaterial'&&!m.map&&!m.transparent&&m.color){ var h=m.color.getHex(); if(h&&h!==0x111111)o.material=new T.MeshLambertMaterial({color:h,side:m.side}); } }); }
 // slow phone? take away the small things first, then some far trees and sharpness. Never touches the cars or the road rules
 var sT=0,sN=0; function watchSpeed(t){ if(!running||paused){ sN=0; return; } if(!sN++){ sT=t; return; } if(sN<150)return; var ms=(t-sT)/(sN-1); sN=0; if(!pick0&&ms>30&&ms<250&&lite<3){ lite++; setLite(lite); } }
 function setLite(n){ lite=n; if(FX){ FX.plain=n>2; FX.samples=n>2?2:4; } ground.material=n>1?plain[0]:ground.userData.pbr; tar.material=n>2?plain[1]:tar.userData.pbr; renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,[1.65,1.3,1.2,1][n])); paint(); rebuild(); }
 /* GRAPHICS SETTING: low / medium / high. Until the player picks one, the game starts on high and steps down by itself on a slow phone */
 var GL={high:0,medium:1,low:3},pick0=store.get('hhGraphics',''); if(!(pick0 in GL))pick0='';
 window.hhGraphics={ get:function(){ return pick0||(lite>2?'low':lite>0?'medium':'high'); }, auto:function(){ return !pick0; }, set:function(k){ if(!(k in GL))return; pick0=k; store.set('hhGraphics',k); setLite(GL[k]); } };
 /* ---------- the picture: road mirror first, then the world, then bloom, light shafts and colors ---------- */
 var mirRT=null,mv=new T.Vector2(),sunP=new T.Vector3(),clr=new T.Color();
 function mirror(s,c,raw){ renderer.getDrawingBufferSize(mv); var w=Math.round(mv.x/2.5),h=Math.round(mv.y/2.5); mir.res.value.copy(mv);
   if(!mirRT||mirRT.width!==w||mirRT.height!==h){ if(mirRT)mirRT.dispose(); mirRT=new T.WebGLRenderTarget(w,h,{minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true,stencilBuffer:true}); mir.tex.value=mirRT.texture; }
   var hid=[]; obstacles.concat(powerups).forEach(function(o){ if(o.visible&&(o.position.y>46||o.position.y<-12)){ o.visible=false; hid.push(o); } });
   renderer.getClearColor(clr); renderer.setClearColor(0x000000,0); mir.on.value=0; var L=c.layers.mask; c.layers.set(0); s.scale.y=-1; renderer.setRenderTarget(mirRT); raw.call(renderer,s,c); renderer.setRenderTarget(null); s.scale.y=1; c.layers.mask=L; renderer.setClearColor(clr,1); hid.forEach(function(o){ o.visible=true; }); mir.on.value=1; }
 sky.traverse(function(o){ o.layers.set(2); });
 renderer.hhDraw=function(s,c,raw){ if(!FX||!FX.on||s!==scene)return raw.call(renderer,s,c); if(!(c.layers.mask&4))c.layers.enable(2);
   if(lite<1)mirror(s,c,raw); else mir.on.value=0;
   sunP.copy(skyU.sd.value).multiplyScalar(300).add(sky.position); c.updateMatrixWorld(); sunP.project(c); FX.rays=lite<2&&sunP.z<1&&Math.abs(sunP.x)<1.6&&Math.abs(sunP.y)<1.6; FX.sun.set(sunP.x*.5+.5,sunP.y*.5+.5);
   FX.draw(function(){ raw.call(renderer,s,c); }); };
 window.hhMoved=0; var last=performance.now(),_r=renderer.render,tt=0;
 renderer.render=function(sc,cam){
   if(sc!==scene)return _r.call(renderer,sc,cam);
   var t=performance.now(),dt=Math.min((t-last)/1000,.1),d=window.hhMoved; last=t; window.hhMoved=0; tt+=dt;
   if(running&&!paused){ mixTo(Math.min(1,dt*.9)); paint(); }
   GT.offset.y=(GT.offset.y+d/16)%1; RT.offset.y=(RT.offset.y+d/RL)%1; way.value=(way.value+d)%2048; __railLeft(); beam.position.x=player.position.x; beam.position.y=player.position.y+6.8; beamG.position.copy(player.position); beamG.rotation.z=player.rotation.z;
   scroll(d); spinMills(tt); watchSpeed(t);
   clouds.forEach(function(c){ c.userData.a+=dt*.0016; if(c.userData.a>1.5)c.userData.a-=3; var a=c.userData.a; c.position.x=Math.sin(a)*290; c.position.z=-Math.cos(a)*290; });
   balloons.forEach(function(b,i){ b.position.y=b.userData.y+Math.sin(tt*.35+i*2)*2; b.rotation.y+=dt*.08; });
   if(running&&!paused)obstacles.forEach(function(o){ TR.spin(o,o.userData.axles,o.userData.wheelR,d); });       // traffic wheels turn
   polish(player); sky.position.set(camera.position.x,0,camera.position.z);
   return _r.call(renderer,sc,cam);
 };
 updateWorldColor(); mixTo(1); paint();
 DAY.push([0x4a78dc,0xffc27a,0xc07090,0xffb45e,.80,0xffead2,0xc08a62,.66,0xffdcac,0xffeedc,.10]);                      // warm sunset, only for the home screen
 if(pick0)setLite(GL[pick0]);
 window.hhWorld={mir:mir,chunks:chunks,restart:restart,inst:inst,lite:function(n){ if(n!==undefined)setLite(n); return lite; },mk:mk,set:function(k){ goal=k; mixTo(1); paint(); }};
})();
</script>
