  /* ================= NEW RED RACER: original sports coupe with smooth curved body, glass, shiny paint ================= */
  var sportEnv=null;
  function studioEnv(){                                   // small painted "studio" that the paint and glass reflect
    if(sportEnv)return sportEnv;
    function face(k){ var c=document.createElement('canvas'); c.width=c.height=128; var x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,128);
      if(k==='up'){ x.fillStyle='#39434e'; x.fillRect(0,0,128,128); x.fillStyle='#ffffff'; x.fillRect(22,0,14,128); x.fillRect(92,0,14,128); }
      else if(k==='down'){ x.fillStyle='#15171a'; x.fillRect(0,0,128,128); }
      else{ g.addColorStop(0,'#5d6b79'); g.addColorStop(.40,'#aebccb'); g.addColorStop(.50,'#e6edf4'); g.addColorStop(.53,'#2b2f35'); g.addColorStop(1,'#121417'); x.fillStyle=g; x.fillRect(0,0,128,128); }
      return c; }
    sportEnv=new THREE.CubeTexture([face('s'),face('s'),face('up'),face('down'),face('s'),face('s')]); sportEnv.needsUpdate=true; return sportEnv;
  }
  window.hhStudioEnv=studioEnv;                            // the garage uses the same reflections
  var AY=0.74, AZ=0.275, AR=0.306;                        // wheel arches: position and radius
  /* HARD SURFACE: vents, grilles and panel gaps are cut into the paint, with a rounded edge and a dark deep inside.
     each cut: plane (t = seen from above, s = from the side, b = from behind, f = from the front), middle a,b, half size, how many, step, slant */
  var CUTS={
   racer:[['t',.215,.800,.085,.0130,4,.048,.30],['t',.455,-.735,.052,.0110,4,.044,.0],['t',.440,.760,.044,.0110,3,.044,.0],['b',.395,.300,.0095,.050,4,.032,.12],['s',.372,.400,.0085,.060,3,.030,.35]],
   coupe:[['t',.225,.790,.095,.0130,3,.052,.35],['t',.480,-.740,.055,.0115,4,.046,.0],['t',.470,.760,.046,.0115,3,.045,.0],['b',.430,.330,.0100,.055,4,.034,.0],['s',.368,.430,.0090,.066,3,.032,.30]],
   rally:[['t',.200,.850,.070,.0120,3,.048,.0],['t',.490,.755,.044,.0115,3,.045,.0],['b',.440,.350,.0110,.045,3,.040,.0],['s',.345,.440,.0095,.060,3,.034,.0]],
   muscle:[['t',.270,.760,.050,.0125,4,.048,.0],['t',.485,-.740,.050,.0115,3,.045,.0],['b',.445,.330,.0110,.046,3,.040,.0],['s',.352,.420,.0100,.060,3,.036,.40]],
   hyper:[['t',.235,.830,.080,.0125,4,.046,.45],['t',.490,-.735,.060,.0115,5,.043,.0],['t',.455,.740,.050,.0110,3,.043,.0],['b',.440,.350,.0090,.070,5,.028,.18],['s',.350,.360,.0085,.070,4,.028,.45]],
   hauler:[['t',.260,.760,.080,.0140,4,.054,.0],['b',.455,.640,.0110,.050,3,.040,.0],['s',.300,.640,.0110,.050,3,.042,.0]]};
  var GAPS={racer:[-.86,.395,.045],coupe:[-.88,.430,.045],rally:[-.86,.500,.050],muscle:[-.90,.470,.050],hyper:[-.92,.430,.045],hauler:[-.86,.640,.055]};      // fuel cap: y, z, radius
  window.hhPaintU={way:{value:0},night:{value:0},neo:{value:0}};      // lamps and neon that slide over the paint while you drive
  function carveGLSL(k){ var f=function(v){ v=v.toFixed(4); return v<0?'('+v+')':v; },q='float hhBox2(vec2 p,vec2 h){vec2 d=abs(p)-h;return length(max(d,0.))+min(max(d.x,d.y),0.)-.004;}\nfloat hhCarve(vec3 p,vec3 n){float d=1.,e;vec2 v;float ax=abs(p.x);\n';
    (CUTS[k]||CUTS.racer).forEach(function(c){ var pl=c[0],on=pl==='t'?'n.z>.45':pl==='s'?'abs(n.x)>.5&&abs(p.x)>.3':pl==='b'?'n.y<-.30&&p.y<-.8':'n.y>.3&&p.y>.8',a=pl==='s'?'p.y':'ax',b=pl==='t'?'p.y':'p.z',row=pl==='t';
      q+='if('+on+'){v=vec2('+a+'-'+f(c[1])+','+b+'-'+f(c[2])+');'+(row?'v.y+=v.x*'+f(c[7])+';v.y-='+f(c[6])+'*clamp(floor(v.y/'+f(c[6])+'+.5+'+f(c[5]%2?0:.5)+')-'+f(c[5]%2?0:.5)+','+f(-(c[5]-1)/2)+','+f((c[5]-1)/2)+');':'v.x+=v.y*'+f(c[7])+';v.x-='+f(c[6])+'*clamp(floor(v.x/'+f(c[6])+'+.5+'+f(c[5]%2?0:.5)+')-'+f(c[5]%2?0:.5)+','+f(-(c[5]-1)/2)+','+f((c[5]-1)/2)+');')+'d=min(d,hhBox2(v,vec2('+f(c[3])+','+f(c[4])+')));}\n'; });
    var g=GAPS[k]||GAPS.racer; q+='if(n.x>.5&&p.x>.3)d=min(d,abs(length(p.yz-vec2('+f(g[0])+','+f(g[1])+'))-'+f(g[2])+')-.0026);\n';
    return q+'return min(d,.05);}\n'; }
  function sportShader(m,arch,tone,coat,kind){                       // cuts clean round wheel arches; tone = keeps colours deep in the bright race scene
    m.onBeforeCompile=function(s){inject(s,arch,!!tone,coat||0,kind);};
    m.customProgramCacheKey=function(){return 'sport'+(arch?(arch.r||1)+'_'+(arch.x||0):0)+(tone?1:0)+'c'+(coat||0)+(kind||'');};
    return m;
  }
  function inject(s,arch,tone,coat,kind){
    s.vertexShader='varying vec3 vSP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vSP=position;');
    s.fragmentShader='varying vec3 vSP;\n'+s.fragmentShader;
    if(kind){ s.vertexShader='varying vec3 vNO;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vNO=normal;');
      s.fragmentShader='varying vec3 vNO;\n'+carveGLSL(kind)+s.fragmentShader
       .replace('#include <map_fragment>','#include <map_fragment>\n float hhD=hhCarve(vSP,normalize(vNO)),hhW=clamp(length(fwidth(vSP))*.7,.0004,.006),hhIn=1.-smoothstep(-hhW,hhW,hhD),hhDeep=smoothstep(0.,.0075,-hhD);diffuseColor.rgb*=mix(1.,.10,hhIn*(.55+.45*hhDeep));diffuseColor.rgb*=1.-.35*(1.-smoothstep(0.,.010,hhD))*(1.-hhIn);')
       .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n if(hhD<.0105&&hhW<.0045){float hh=smoothstep(-.0050,.0050,hhD)*.0060;vec3 sp=-vViewPosition,sx=dFdx(sp),sy=dFdy(sp);vec2 dh=vec2(dFdx(hh),dFdy(hh))*(1.-smoothstep(.0018,.0045,hhW));vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1)*(gl_FrontFacing?1.:-1.);vec3 gd=sign(dt)*(dh.x*r1+dh.y*r2);normal=normalize(max(abs(dt),1e-9)*normal-gd*1.6);}'); }
    var P2=window.hhPaintU; s.uniforms.pWay=P2.way; s.uniforms.pNight=P2.night; s.uniforms.pNeo=P2.neo;
    var q=arch&&arch.r?arch:{y:AY,z:AZ,r:AR};
    if(arch)s.fragmentShader=s.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n if(abs(vSP.x)>'+(q.x||.36).toFixed(2)+'&&length(vec2(abs(vSP.y)-'+q.y.toFixed(3)+',vSP.z-'+q.z.toFixed(3)+'))<'+q.r.toFixed(3)+')discard;');
    // CLEAR COAT: a thin glass-like layer over the paint with its own sharp mirror and sun spark. coat 2 (garage) also shows metal flakes in the paint
    if(coat)s.fragmentShader=s.fragmentShader.replace('void main() {','uniform float pWay,pNight,pNeo;float hFl(vec3 p){return fract(sin(dot(floor(p),vec3(12.98,78.23,37.71)))*43758.5);}\nvoid main() {\n vec3 hhCoat=vec3(0.);float hhF=0.;')
      .replace('#include <envmap_fragment>',(coat===2?'{float fl=pow(hFl(vSP*230.),9.)*smoothstep(15.,4.,length(vViewPosition));outgoingLight*=.98+fl*.15;}\n':'')+'#include <envmap_fragment>\n#ifdef USE_ENVMAP\n{float nv=clamp(dot(-cameraToFrag,worldNormal),0.,1.);hhF=.05+.95*pow(1.-nv,4.2);vec3 ec=envColor.xyz;hhCoat=ec*(hhF*'+(tone?'.92':'.95')+'+'+(coat===3?'.07':tone?'.15':'.19')+'*smoothstep(.25,1.15,max(ec.r,max(ec.g,ec.b))));'+(coat!==3&&tone?'{float up=clamp(worldNormal.y,0.,1.),sd=worldNormal.x,g1=pow(.501+.499*sin(vSP.y*2.6+pWay*.42),14.),g2=pow(.501+.499*sin(vSP.y*2.1+pWay*.29+2.),10.);hhCoat*=mix(vec3(1.),mix(vec3(1.,.45,.85),vec3(.45,.85,1.),smoothstep(-.4,.4,sd)),pNeo*.75);hhCoat+=pNight*(vec3(1.,.86,.62)*(1.-pNeo)+pNeo*vec3(1.,.62,.95))*g1*pow(up,3.)*.34;hhCoat+=pNeo*(vec3(1.,.12,.62)*clamp(-sd,0.,1.)+vec3(.10,.75,1.)*clamp(sd,0.,1.))*(.16+.55*g2);}':'')+'\n#if NUM_DIR_LIGHTS > 0\nvec3 hv=normalize(directionalLights[0].direction+normalize(vViewPosition));hhCoat+=directionalLights[0].color*(pow(max(dot(normal,hv),0.),900.)*3.4+pow(max(dot(normal,hv),0.),160.)*.22);\n#endif\n}\n#endif');
    if(tone)s.fragmentShader=s.fragmentShader.replace('#include <encodings_fragment>','gl_FragColor.rgb=pow(min(gl_FragColor.rgb*0.60,vec3(1.0)),vec3(2.0));\n#include <encodings_fragment>');
    if(coat)s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>',(coat===3?'gl_FragColor.a=clamp(gl_FragColor.a+hhF*.6+dot(hhCoat,vec3(.33)),0.,.96);':'')+''+(kind?'hhCoat*=1.-hhIn*.92;gl_FragColor.rgb*=1.-hhIn*.75;':'')+'gl_FragColor.rgb=gl_FragColor.rgb*(1.-hhF*.8)+hhCoat;\n#include <fog_fragment>');
  }
  function curve(tab){ return function(y){                 // smooth line through [y,value] points
    var n=tab.length; if(y<=tab[0][0])return tab[0][1]; if(y>=tab[n-1][0])return tab[n-1][1];
    var i=0; while(y>tab[i+1][0])i++; function sl(k){ if(k<=0||k>=n-1)return (tab[Math.min(k+1,n-1)][1]-tab[Math.max(k-1,0)][1])/(tab[Math.min(k+1,n-1)][0]-tab[Math.max(k-1,0)][0]); var a=(tab[k][1]-tab[k-1][1])/(tab[k][0]-tab[k-1][0]),b=(tab[k+1][1]-tab[k][1])/(tab[k+1][0]-tab[k][0]); return a*b<=0?0:2*a*b/(a+b); }
    var h=tab[i+1][0]-tab[i][0],t=(y-tab[i][0])/h,t2=t*t,t3=t2*t;
    return (2*t3-3*t2+1)*tab[i][1]+(t3-2*t2+t)*h*sl(i)+(-2*t3+3*t2)*tab[i+1][1]+(t3-t2)*h*sl(i+1); }; }
  function through(P,t){ var n=P.length-1,f=Math.min(n-1e-6,Math.max(0,t*n)),i=Math.floor(f),u=f-i,a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(n,i+2)];
    return [0,1].map(function(k){ return .5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(3*b[k]-a[k]-3*c[k]+d[k])*u*u*u); }); }
  var bW=curve([[-1.2,.47],[-1.12,.56],[-.74,.632],[-.25,.556],[.2,.55],[.74,.612],[.98,.575],[1.10,.50],[1.17,.41],[1.21,.31]]),
      bT=curve([[-1.2,.60],[-1.08,.645],[-.85,.635],[-.4,.61],[.45,.605],[.75,.572],[.98,.508],[1.12,.438],[1.21,.36]]),
      bS=curve([[-1.2,.575],[-1.02,.645],[-.74,.682],[-.25,.592],[.2,.585],[.72,.632],[.95,.55],[1.10,.455],[1.21,.345]]),
      bB=curve([[-1.2,.27],[-1.08,.20],[-.7,.165],[.7,.155],[1.05,.15],[1.21,.185]]);
  function bodyAt(y,t){ var W=bW(y),T=bT(y),S=bS(y),B=bB(y),h=S-B,f=(Math.abs(y)-.74)/.27,F=Math.exp(-f*f);   // t: 0 = sill, 1 = middle of the car; F: the fender rises over each wheel
    return through([[W*.90,B],[W*.985,B+h*.13],[W*.965,B+h*.36],[W,B+h*.64],[W*.965,B+h*.86],[W*.86,S-.004+.012*F],[W*.70,S*.6+T*.4+.004+.024*F],[W*.36,T+.004+.014*F],[0,T+.008]],t); }
  var cH=curve([[-1.10,.60],[-.95,.655],[-.62,.785],[-.32,.872],[-.10,.895],[.08,.87],[.28,.765],[.46,.645],[.56,.575]]),
      cB=curve([[-1.10,.36],[-.6,.445],[-.1,.475],[.3,.47],[.56,.45]]), cT=curve([[-1.10,.31],[-.6,.33],[-.1,.345],[.1,.36],[.35,.41],[.56,.43]]);
  var cZ=.555, RACER=[bW,bT,bS,bB,cH,cB,cT,cZ];
  // STREET COUPE: wider street-race shape with a taller cabin and a short boot
  var COUPE=[curve([[-1.2,.52],[-1.10,.59],[-.74,.645],[-.28,.574],[.2,.572],[.74,.630],[1.0,.590],[1.12,.525],[1.18,.45],[1.21,.39]]),
      curve([[-1.2,.625],[-1.1,.662],[-.8,.662],[-.4,.645],[.4,.636],[.75,.606],[1.0,.555],[1.13,.492],[1.21,.42]]),
      curve([[-1.2,.605],[-1.02,.672],[-.74,.702],[-.25,.63],[.2,.622],[.72,.660],[.96,.598],[1.11,.508],[1.21,.41]]),
      curve([[-1.2,.25],[-1.08,.19],[-.7,.16],[.7,.15],[1.05,.145],[1.21,.17]]),
      curve([[-.98,.61],[-.90,.67],[-.72,.805],[-.54,.905],[-.25,.948],[.02,.938],[.12,.910],[.32,.780],[.46,.675],[.54,.61]]),
      curve([[-.98,.41],[-.5,.482],[0,.497],[.3,.490],[.54,.468]]), curve([[-.98,.35],[-.5,.368],[0,.380],[.12,.388],[.35,.425],[.54,.44]]), .592];
  // HEAVY HAULER: tall lifted pickup with an open bed
  var HARCH={y:.74,z:.325,r:.368}, HAULER=[curve([[-1.2,.530],[-1.12,.575],[-.74,.606],[-.22,.572],[.2,.572],[.74,.610],[1.0,.595],[1.13,.560],[1.21,.505]]),
      curve([[-1.2,.815],[-.5,.825],[.45,.880],[.75,.876],[1.0,.852],[1.14,.808],[1.21,.735]]),
      curve([[-1.2,.800],[-1.0,.815],[-.5,.812],[.45,.838],[.74,.836],[1.0,.806],[1.14,.762],[1.21,.700]]),
      curve([[-1.2,.44],[-1.08,.385],[-.7,.36],[.7,.36],[1.05,.38],[1.21,.44]]),
      curve([[-.44,.80],[-.41,1.04],[-.33,1.215],[-.18,1.285],[.04,1.295],[.18,1.262],[.36,1.105],[.52,.935],[.61,.83]]),
      curve([[-.44,.500],[-.2,.528],[.2,.528],[.61,.480]]), curve([[-.44,.430],[-.2,.445],[.12,.450],[.4,.470],[.61,.465]]), .775];
  // MUSCLE GT: long bonnet, wide hips, fastback roof
  var MARCH={y:.74,z:.290,r:.322}, MUSCLE=[curve([[-1.2,.525],[-1.1,.592],[-.74,.645],[-.28,.570],[.2,.564],[.74,.620],[1.02,.592],[1.14,.558],[1.21,.505]]),
      curve([[-1.2,.690],[-1.08,.712],[-.7,.700],[-.3,.672],[.3,.672],[.75,.672],[1.0,.652],[1.15,.608],[1.21,.550]]),
      curve([[-1.2,.668],[-1.05,.708],[-.74,.724],[-.25,.655],[.2,.648],[.74,.688],[1.0,.638],[1.15,.582],[1.21,.520]]),
      curve([[-1.2,.27],[-1.08,.20],[-.7,.165],[.7,.160],[1.05,.155],[1.21,.20]]),
      curve([[-1.02,.690],[-.92,.752],[-.70,.862],[-.50,.945],[-.28,.985],[-.06,.978],[.05,.946],[.20,.830],[.32,.730],[.39,.665]]),
      curve([[-1.02,.42],[-.5,.488],[-.05,.500],[.39,.475]]), curve([[-1.02,.35],[-.5,.372],[-.05,.385],[.2,.420],[.39,.450]]), .640];
  // HYPER GT: very low, cockpit far forward, wide hips
  var YARCH={y:.74,z:.275,r:.304,x:.42}, HYPER=[curve([[-1.2,.560],[-1.08,.625],[-.74,.662],[-.30,.585],[.15,.545],[.74,.630],[1.0,.582],[1.12,.505],[1.18,.425],[1.21,.345]]),
      curve([[-1.2,.590],[-1.05,.612],[-.7,.604],[-.3,.575],[.4,.548],[.75,.512],[.98,.436],[1.12,.368],[1.21,.300]]),
      curve([[-1.2,.580],[-1.0,.655],[-.74,.692],[-.3,.590],[.2,.562],[.72,.640],[.95,.538],[1.10,.412],[1.21,.285]]),
      curve([[-1.2,.25],[-1.08,.18],[-.7,.145],[.7,.135],[1.05,.130],[1.21,.165]]),
      curve([[-.95,.590],[-.80,.655],[-.55,.760],[-.28,.838],[-.02,.864],[.16,.843],[.36,.748],[.54,.624],[.64,.545]]),
      curve([[-.95,.26],[-.6,.36],[-.15,.455],[.2,.458],[.64,.390]]), curve([[-.95,.18],[-.6,.26],[-.15,.325],[.1,.335],[.4,.372],[.64,.365]]), .530];
  // RALLY HATCH: short bonnet, tall cabin, steep back door
  var LARCH={y:.74,z:.290,r:.326}, RALLY=[curve([[-1.2,.555],[-1.1,.602],[-.74,.640],[-.28,.576],[.2,.574],[.74,.634],[1.02,.592],[1.14,.546],[1.21,.480]]),
      curve([[-1.2,.700],[-1.0,.715],[-.3,.705],[.45,.702],[.75,.692],[1.0,.656],[1.14,.602],[1.21,.535]]),
      curve([[-1.2,.685],[-1.0,.715],[-.74,.730],[-.25,.686],[.2,.682],[.74,.704],[1.0,.644],[1.14,.578],[1.21,.505]]),
      curve([[-1.2,.29],[-1.08,.225],[-.7,.195],[.7,.190],[1.05,.195],[1.21,.235]]),
      curve([[-1.17,.700],[-1.10,.870],[-1.00,1.015],[-.86,1.088],[-.4,1.125],[-.05,1.115],[.06,1.080],[.24,.945],[.42,.795],[.52,.700]]),
      curve([[-1.17,.47],[-.5,.520],[0,.520],[.52,.475]]), curve([[-1.17,.42],[-.5,.440],[0,.440],[.3,.455],[.52,.460]]), .675];
  function shape(q){ bW=q[0];bT=q[1];bS=q[2];bB=q[3];cH=q[4];cB=q[5];cT=q[6];cZ=q[7]; }
  function cabAt(y,t){ var H=cH(y),b=cB(y),c=cT(y),z0=cZ; return through([[b,z0],[b*.965+c*.035,z0+(H-z0)*.28],[b*.62+c*.38,z0+(H-z0)*.62],[c*1.02,H-(H-z0)*.13],[c*.86,H-.012],[c*.5,H],[0,H+.004]],t); }
  function gridNormals(ys,cols,fn){                         // builds a full left+right skin
    var pos=[],idx=[],R=ys.length,C=cols.length*2-1,i,j;
    for(i=0;i<R;i++)for(j=0;j<C;j++){ var m=j<cols.length?1:-1,t=cols[j<cols.length?j:C-1-j],p=fn(ys[i],t); pos.push(p[0]*m,ys[i],p[1]); }
    for(i=0;i<R-1;i++)for(j=0;j<C-1;j++){ var a=i*C+j,b=a+C; idx.push(a,b,a+1, b,b+1,a+1); }
    var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setIndex(idx); g.computeVertexNormals();
    return {g:g,R:R,C:C,pos:pos};
  }
  function part(G,keep,uv){ var idx=[],i,j; for(i=0;i<G.R-1;i++)for(j=0;j<G.C-1;j++)if(keep(i,j)){ var a=i*G.C+j,b=a+G.C; idx.push(a,b,a+1,b,b+1,a+1); }
    var g=new THREE.BufferGeometry(); g.setAttribute('position',G.g.attributes.position); g.setAttribute('normal',G.g.attributes.normal);
    if(uv){ var u=[]; for(i=0;i<G.pos.length;i+=3){ var q=uv(G.pos[i],G.pos[i+1],G.pos[i+2]); u.push(q[0],q[1]); } g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2)); }
    g.setIndex(idx); return g; }
  var SGS={};
  window.hhArchLab=function(TS){ var o={},k,all={RACER:RACER,COUPE:COUPE}; for(k in TS||{}){ var q=TS[k]; all[k]=[curve(q.W),curve(q.T),curve(q.T.map(function(v){return [v[0],v[1]-q.d];})),curve(q.B),cH,cB,cT,.5]; } for(k in all){ shape(all[k]); [1,-1].forEach(function(s){ var m=9,at; for(var y=.40;y<1.08;y+=.01)for(var t=.62;t<=1;t+=.01){ var e=bodyAt(y*s,t); if(e[0]<.355)continue; var d=Math.hypot(y-AY,e[1]-AZ)-AR; if(d<m){m=d;at=y.toFixed(2)+' x'+e[0].toFixed(2);} } o[k+(s>0?' front':' rear')]=m.toFixed(3)+' @'+at; }); } shape(RACER); return o; };
  function sportGeo(kind){ var SG=SGS[kind]; if(SG)return SG; var CP=kind==='coupe',HV=kind==='hauler',MG=kind==='muscle',HY=kind==='hyper',RL=kind==='rally'; shape(RL?RALLY:HY?HYPER:MG?MUSCLE:HV?HAULER:CP?COUPE:RACER); SG=SGS[kind]=makeGeo(CP,HV,MG,HY,RL); shape(RACER); return SG; }
  function makeGeo(CP,HV,MG,HY,RL){                                      // shapes are made once and shared by race, home and garage
    var SG={};
    var ys=[],i,cols=[]; for(i=0;i<=72;i++){ var q=i/72; ys.push(-1.2+2.41*(q-.055*Math.sin(q*Math.PI*2))); } ys[72]=1.21;
    var BED=[-1.10,-.47]; if(HV)BED.forEach(function(v){ var b=0; ys.forEach(function(y,k){ if(Math.abs(y-v)<Math.abs(ys[b]-v))b=k; }); ys[b]=v; });      // the open bed starts and ends on a clean line
    function hole(i,j){ return HV&&ys[i]>=BED[0]-1e-6&&ys[i+1]<=BED[1]+1e-6&&j>=24&&j<C-1-24; }
    for(i=0;i<=32;i++)cols.push(i/32); var js=20, B=gridNormals(ys,cols,bodyAt),C=B.C;
    var sideUV=function(x,y,z){return [(y+1.2)/2.41,(z-.15)/.53];}, topUV=function(x,y){return [(y+1.2)/2.41,.5-x/1.2];};
    SG.right=part(B,function(i,j){return j<js;},sideUV); SG.left=part(B,function(i,j){return j>=C-1-js;},sideUV); SG.top=part(B,function(i,j){return j>=js&&j<C-1-js&&!hole(i,j);},topUV);
    (function(){                                            // seamless wrap skin: u = along the car, v = distance from sill (0) to the middle (1)
      var uv=[],C2=B.C,p=B.pos; for(var a=0;a<B.R;a++){ var d=[0],b,o=a*C2*3; for(b=1;b<=32;b++)d[b]=d[b-1]+Math.hypot(p[o+b*3]-p[o+b*3-3],p[o+b*3+2]-p[o+b*3-1]); for(b=0;b<C2;b++)uv.push((p[o+1]+1.2)/2.41,d[b<33?b:C2-1-b]/d[32]); }
      SG.skin=part(B,function(i,j){return !hole(i,j);}); SG.skin.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); })();
    // closed nose and tail
    function cap(y,s){ var p=[],n=[],ix=[],k; var pts=cols.map(function(t){return bodyAt(y,t);}); p.push(0,y+s*.012,(pts[0][1]+pts[32][1])/2); n.push(0,s,0);
      for(k=0;k<C;k++){ var m=k<33?1:-1,e=pts[k<33?k:C-1-k]; p.push(e[0]*m,y,e[1]); n.push(0,s,0); } for(k=1;k<C;k++)s>0?ix.push(0,k+1,k):ix.push(0,k,k+1); ix.push.apply(ix,s>0?[0,1,C]:[0,C,1]);
      var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(p,3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3)); g.setIndex(ix); return g; }
    SG.nose=cap(1.21,1); SG.tail=cap(-1.2,-1);
    // cabin: painted roof and pillars + glass
    var cy=[-1.10,-1.02,-.96,-.92,-.84,-.74,-.64,-.60,-.52,-.44,-.36,-.32,-.26,-.22,-.19,-.12,-.05,.02,.06,.09,.14,.2,.26,.31,.36,.40,.44,.48,.52,.56],cc=[]; if(RL)cy=[-1.17,-1.145,-1.12,-1.09,-1.06,-1.03,-1.00,-.96,-.92,-.86,-.80,-.74,-.66,-.58,-.50,-.42,-.36,-.30,-.24,-.16,-.08,.0,.05,.10,.16,.22,.28,.34,.40,.45,.49,.52]; if(HY)cy=[-.95,-.90,-.85,-.80,-.75,-.70,-.64,-.58,-.52,-.46,-.40,-.35,-.30,-.24,-.18,-.12,-.06,.0,.05,.10,.15,.20,.26,.32,.38,.44,.49,.54,.58,.61,.64]; if(MG)cy=[-1.02,-.97,-.92,-.88,-.82,-.74,-.66,-.60,-.55,-.50,-.46,-.42,-.36,-.30,-.26,-.22,-.16,-.10,-.04,.0,.05,.09,.14,.19,.24,.29,.34,.37,.39]; if(HV)cy=[-.44,-.425,-.41,-.39,-.37,-.345,-.32,-.30,-.26,-.22,-.16,-.10,-.04,.0,.04,.10,.15,.18,.22,.27,.32,.37,.42,.46,.50,.54,.58,.61]; if(CP)cy=[-.98,-.92,-.87,-.83,-.76,-.68,-.60,-.54,-.48,-.42,-.36,-.30,-.24,-.20,-.17,-.10,-.02,.05,.09,.12,.17,.22,.27,.32,.36,.40,.44,.48,.51,.54]; for(i=0;i<=24;i++)cc.push(i/24);
    var K=gridNormals(cy,cc,cabAt),KC=K.C; function glass(i,j){ var c=j<24?j:KC-2-j,y0=cy[i],y1=cy[i+1];
      if(CP){ if(y0>=-.541&&y1<=.121)return c>=13||(c>=2&&c<11&&(y0>=-.171||y1<=-.199));      // black glass roof + side windows
        if(c>=15)return y0>=.119||(y0>=-.871&&y1<=-.539); return c>=2&&c<11&&((y0>=.119&&y1<=.401)||(y0>=-.601&&y1<=-.539)); }
      if(RL){ if(c>=15)return (y0>=.049&&y1<=.491)||(y0>=-1.146&&y1<=-.999); return c>=2&&c<12&&((y0>=-.301&&y1<=.401)||(y0>=-.861&&y1<=-.359)); }
      if(HY){ if(c>=15)return (y0>=.049&&y1<=.611)||(y0>=-.801&&y1<=-.399); return c>=2&&c<12&&y0>=-.301&&y1<=.491; }
      if(MG){ if(c>=15)return (y0>=.049&&y1<=.371)||(y0>=-.921&&y1<=-.549); return c>=2&&c<11&&((y0>=-.221&&y1<=.291)||(y0>=-.461&&y1<=-.259)); }
      if(HV){ if(c>=15)return (y0>=.179&&y1<=.581)||(y0>=-.426&&y1<=-.344); return c>=2&&c<11&&((y0>=.039&&y1<=.461)||(y0>=-.321&&y1<=.001)); }
      if(c>=15)return y0>=.06||(y0>=-.96&&y1<=-.32);                      // windscreen and rear window
      if(c>=2&&c<11)return (y0>=-.19&&y1<=.44)||(y0>=-.60&&y1<=-.22);     // side windows, with a pillar between
      return false; }
    SG.roof=part(K,function(i,j){return !glass(i,j);},topUV); SG.glass=part(K,glass); SG.roofSkin=part(K,function(i,j){return !glass(i,j);},function(x,y){return [(y+1.2)/2.41,1-Math.abs(x)/1.05];});
    // small parts, merged: dark trim + lights
    function Merge(){this.p=[];this.n=[];this.c=[];}
    var M4=new THREE.Matrix4(),E=new THREE.Euler(),Q=new THREE.Quaternion(),ONE=new THREE.Vector3(1,1,1);
    Merge.prototype.add=function(g,c,x,y,z,rx,ry,rz){ g=g.index?g.toNonIndexed():g; g.applyMatrix4(M4.compose(new THREE.Vector3(x||0,y||0,z||0),Q.setFromEuler(E.set(rx||0,ry||0,rz||0)),ONE)); var P=g.attributes.position.array,N=g.attributes.normal.array,k=new THREE.Color(c); for(var i=0;i<P.length;i+=3){this.p.push(P[i],P[i+1],P[i+2]);this.n.push(N[i],N[i+1],N[i+2]);this.c.push(k.r,k.g,k.b);} return this; };
    Merge.prototype.geo=function(){ var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3)); return g; };
    // a patch lies exactly on the curved body; f(a,b) gives [y,t]
    function patch(M,c,f,na,nb,off){ [1,-1].forEach(function(m){ var P=[],I=[],a,b; for(a=0;a<=na;a++)for(b=0;b<=nb;b++){ var q=f(a/na,b/nb),e=bodyAt(q[0],q[1]),e1=bodyAt(q[0],Math.min(1,q[1]+.01)),e0=bodyAt(q[0],q[1]-.01),fy=bodyAt(q[0]+.01,q[1]),by=bodyAt(q[0]-.01,q[1]);
        var T=new THREE.Vector3(e1[0]-e0[0],0,e1[1]-e0[1]),Y=new THREE.Vector3(fy[0]-by[0],.02,fy[1]-by[1]),N=Y.cross(T).normalize().multiplyScalar(off||.009); P.push((e[0]+N.x)*m,q[0]+N.y,e[1]+N.z); }
      for(a=0;a<na;a++)for(b=0;b<nb;b++){ var s=a*(nb+1)+b,u=s+nb+1; I.push(s,u,s+1,u,u+1,s+1, s,s+1,u,u,s+1,u+1); }
      var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setIndex(I); var h=g.toNonIndexed(); h.computeVertexNormals(); M.add(h,c); }); }
    function rect(y0,y1,t0,t1){return function(a,b){return [y0+(y1-y0)*a,t0+(t1-t0)*b];};}
    var D=new Merge(),U=new Merge(),L=new Merge(); D.add=function(g,c){ Merge.prototype.add.apply(arguments.length>2?U:D,arguments); return D; };   // U: solid and hidden inner parts, never drawn through the paint
    var BK=0x0b0c0e,GR=0x2a2d31;
    if(RL)rallyParts(); else if(HY)hyperParts(); else if(MG)muscleParts(); else if(HV)haulerParts(); else if(CP)coupeParts(); else{
    patch(D,BK,rect(-.42,.42,.005,.075),16,2);                                              // side skirts
    patch(D,BK,rect(.385,.391,.09,.60),1,12); patch(D,BK,rect(-.262,-.256,.09,.60),1,12);     // door gaps
    patch(D,0x1c1f23,rect(-.21,-.10,.515,.54),4,1,.012);                                      // door handles
    patch(D,BK,function(a,b){return [.52+.52*a,.735+.035*a+.007*b];},28,1);                    // bonnet gaps
    patch(D,BK,function(a,b){return [1.075+.125*a,.10+(.27-.06*a)*b];},6,5);                   // corner intakes
    patch(D,BK,function(a,b){return [.905+.20*a,.555+.13*b-.035*a];},8,5,.006);                // lamp housings
    patch(L,0xffffff,function(a,b){return [.925+.165*a,.625+.022*b-.030*a];},8,1,.009); patch(L,0xe8f3ff,function(a,b){return [1.02+.06*a,.565+.035*b];},3,2,.009);
    patch(L,0xffa030,rect(.97,1.03,.36,.385),3,1,.007);                                       // side markers
    patch(L,0xe01020,function(a,b){return [-1.195+.17*a,.47+.05*b];},6,2,.007);                 // tail lamps wrap round the corner
    D.add(rbox(.56,.05,.105,.02),BK,0,1.205,.245).add(rbox(.40,.03,.03,.01),GR,0,1.225,.225).add(rbox(.90,.10,.025,.01),BK,0,1.17,.150);   // front grille + splitter
    D.add(rbox(.86,.03,.085,.02),BK,0,-1.205,.50).add(rbox(.80,.07,.13,.03),BK,0,-1.185,.295); [-.24,-.08,.08,.24].forEach(function(x){D.add(new THREE.BoxGeometry(.018,.10,.10),GR,x,-1.20,.265);});
    L.add(new THREE.BoxGeometry(.84,.012,.030),0xff1a28,0,-1.224,.505);                                                                       // one long rear light
    [-.31,.31].forEach(function(x){ D.add(new THREE.CylinderGeometry(.052,.052,.10,18),0xb9c0c6,x,-1.215,.265).add(new THREE.CylinderGeometry(.040,.040,.104,18),0x050505,x,-1.216,.265); });
    }
    if(!HV&&!MG&&!HY&&!RL)[-1,1].forEach(function(s){ D.add(new THREE.CylinderGeometry(AR,AR,.26,28,1,true),0x060607,s*.49,AY,AZ,0,0,Math.PI/2).add(new THREE.CylinderGeometry(AR,AR,.26,28,1,true),0x060607,s*.49,-AY,AZ,0,0,Math.PI/2); D.add(new THREE.BoxGeometry(.10,.035,.02),BK,s*.50,.335,.625); });
    if(!HV&&!MG&&!HY&&!RL)D.add(new THREE.BoxGeometry(.70,1.95,.22),0x050506,0,-.05,.30);
    function tube(M,c,a,b,rad){ var A=new THREE.Vector3(a[0],a[1],a[2]),Z=new THREE.Vector3(b[0],b[1],b[2]),d=Z.clone().sub(A),g=new THREE.CylinderGeometry(rad,rad,d.length(),12); g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()))); M.add(g,c,(A.x+Z.x)/2,(A.y+Z.y)/2,(A.z+Z.z)/2); [A,Z].forEach(function(p){ M.add(new THREE.SphereGeometry(rad,10,8),c,p.x,p.y,p.z); }); }
    function haulerParts(){
      var q=HARCH,ST=0xaab2b9,DK=0x17191d,k;
      patch(D,BK,rect(.40,.407,.09,.60),1,12); patch(D,BK,rect(.017,.023,.09,.60),1,12); patch(D,BK,rect(-.445,-.438,.09,.60),1,12); patch(D,DK,rect(-.02,-.13,.515,.55),4,1,.014); patch(D,DK,rect(-.40,-.31,.515,.55),4,1,.014);   // four doors
      patch(D,BK,function(a,b){return [.62+.46*a,.745+.02*a+.006*b];},24,1);                                                    // bonnet lines
      patch(L,0xffa030,rect(1.055,1.115,.50,.56),3,1,.010); patch(D,BK,rect(-.42,.42,.0,.09),16,2,.014);
      [-1,1].forEach(function(s){
        [1,-1].forEach(function(m){ D.add(new THREE.CylinderGeometry(q.r,q.r,.32,30,1,true),0x060607,s*.45,m*q.y,q.z,0,0,Math.PI/2);
          var f=new THREE.TorusGeometry(q.r+.012,.034,8,30,Math.PI*1.04); f.rotateZ(-Math.PI*.52); f.rotateY(-Math.PI/2); f.scale(1.5,1,1); D.add(f,DK,s*.592,m*q.y,q.z);          // wide black wheel guards
          tube(D,0xd8261c,[s*.31,m*(q.y-.10),.36],[s*.27,m*(q.y-.16),.60],.030); });                                              // red shock absorbers
        D.add(rbox(.13,.78,.035,.015),DK,s*.635,0,.325).add(rbox(.10,.70,.012,.005),ST,s*.638,0,.346); tube(D,DK,[s*.52,.28,.37],[s*.62,.28,.33],.018); tube(D,DK,[s*.52,-.28,.37],[s*.62,-.28,.33],.018);   // side steps
        D.add(rbox(.17,.05,.030,.012),DK,s*.575,.42,.905);                                                                       // mirror arms
        // front lamps: square light with a bright ring
        D.add(rbox(.205,.06,.165,.035),BK,s*.375,1.200,.640); L.add(rbox(.170,.02,.030,.010),0xffffff,s*.375,1.232,.697).add(rbox(.170,.02,.030,.010),0xffffff,s*.375,1.232,.583).add(rbox(.030,.02,.115,.010),0xffffff,s*.447,1.232,.640).add(rbox(.075,.02,.060,.020),0xe8f3ff,s*.365,1.232,.640);
        L.add(rbox(.030,.05,.10,.01),0xffa030,s*.492,1.180,.640);
        // back lamps
        D.add(rbox(.105,.05,.225,.025),BK,s*.462,-1.190,.690); L.add(rbox(.075,.02,.080,.015),0xff1626,s*.462,-1.216,.745).add(rbox(.075,.02,.040,.012),0xffffff,s*.462,-1.216,.672).add(rbox(.075,.02,.045,.012),0xff1626,s*.462,-1.216,.617);
        // bull bar + roll bar + tow hooks
        tube(D,DK,[s*.235,1.31,.39],[s*.235,1.33,.72],.026); tube(D,DK,[s*.235,1.33,.72],[s*.17,1.30,.79],.026); tube(D,DK,[s*.235,1.31,.56],[s*.52,1.24,.53],.022); tube(D,DK,[s*.52,1.24,.53],[s*.52,1.20,.42],.022);
        D.add(new THREE.TorusGeometry(.030,.012,8,14),0xe2352b,s*.37,1.292,.415,Math.PI/2,0,0);
        tube(D,DK,[s*.475,-.56,.80],[s*.42,-.545,1.17],.028); tube(D,DK,[s*.475,-.98,.83],[s*.425,-.56,1.12],.024);
        tube(D,ST,[s*.36,-1.27,.40],[s*.36,-1.10,.40],.045); D.add(new THREE.CylinderGeometry(.034,.034,.02,14),0x050505,s*.36,-1.312,.40);
      });
      tube(D,DK,[-.17,1.30,.79],[.17,1.30,.79],.026); tube(D,DK,[-.235,1.33,.56],[.235,1.33,.56],.020); tube(D,DK,[-.42,-.545,1.17],[.42,-.545,1.17],.028);
      // grille with bars and the big steel bumper
      D.add(rbox(.53,.05,.205,.03),BK,0,1.205,.640); for(k=0;k<4;k++)D.add(rbox(.49,.025,.020,.007),0x5b646c,0,1.234,.572+k*.046); L.add(rbox(.40,.014,.014,.005),0xffa030,0,1.250,.733); D.add(rbox(.26,.02,.026,.010),BK,0,.902,.905);
      D.add(rbox(1.16,.17,.150,.045),0x2a2e33,0,1.200,.455).add(rbox(.60,.10,.020,.008),ST,0,1.225,.372,-.45).add(rbox(.30,.03,.075,.02),BK,0,1.288,.455); D.add(new THREE.CylinderGeometry(.026,.026,.20,14),ST,0,1.292,.455,0,0,Math.PI/2); [-.45,.45].forEach(function(x){ L.add(rbox(.095,.02,.040,.012),0xfff3cf,x,1.288,.462); });
      // tailgate and back bumper
      D.add(rbox(.74,.012,.012,.003),BK,0,-1.213,.785).add(rbox(.74,.012,.012,.003),BK,0,-1.213,.535).add(rbox(.24,.025,.055,.015),BK,0,-1.216,.715).add(rbox(1.14,.13,.115,.035),0x2a2e33,0,-1.215,.465).add(rbox(.55,.10,.015,.005),ST,0,-1.225,.527).add(rbox(.26,.012,.075,.012),0xe8ebee,0,-1.283,.465).add(rbox(.08,.16,.06,.015),DK,0,-1.29,.375); D.add(new THREE.SphereGeometry(.034,14,10),ST,0,-1.345,.425);
      // open bed: floor with ribs, walls, steel tool box and a spare wheel
      D.add(new THREE.BoxGeometry(.88,.64,.03),0x24282d,0,-.785,.555); for(k=0;k<9;k++)D.add(new THREE.BoxGeometry(.045,.62,.016),0x34393f,-.36+k*.09,-.785,.576); D.add(new THREE.BoxGeometry(.03,.66,.30),0x1d2024,-.440,-.785,.700).add(new THREE.BoxGeometry(.03,.66,.30),0x1d2024,.440,-.785,.700).add(new THREE.BoxGeometry(.90,.03,.30),0x1d2024,0,-.465,.695).add(new THREE.BoxGeometry(.90,.03,.29),0x1d2024,0,-1.108,.690);
      [-1,1].forEach(function(s){ D.add(rbox(.060,.70,.022,.009),DK,s*.450,-.785,.842); }); D.add(rbox(.90,.055,.022,.009),DK,0,-1.128,.832);
      D.add(rbox(.82,.15,.17,.025),ST,0,-.575,.745).add(rbox(.84,.165,.030,.012),0xc7ced4,0,-.575,.838).add(rbox(.05,.02,.05,.01),DK,-.22,-.660,.80).add(rbox(.05,.02,.05,.01),DK,.22,-.660,.80);
      var tp=[[.10,-.075],[.185,-.075],[.215,-.05],[.215,.05],[.185,.075],[.10,.075]].map(function(v){return new THREE.Vector2(v[0],v[1]);}); D.add(new THREE.LatheGeometry(tp,28),0x111214,0,-.885,.665,Math.PI/2).add(new THREE.CylinderGeometry(.108,.108,.10,20),0x6d757c,0,-.885,.655,Math.PI/2).add(new THREE.CylinderGeometry(.030,.030,.12,12),DK,0,-.885,.662,Math.PI/2);
      // roof light bar
      D.add(rbox(.78,.075,.075,.025),BK,0,.155,1.338); for(k=0;k<6;k++)L.add(rbox(.098,.02,.044,.012),0xfff6da,-.29+k*.116,.196,1.340); [-.33,.33].forEach(function(x){ D.add(rbox(.04,.06,.06,.01),DK,x,.14,1.295); });
      // air pipe beside the windscreen
      tube(D,DK,[.578,.60,.80],[.520,.50,.96],.026); tube(D,DK,[.520,.50,.96],[.462,.23,1.285],.026); D.add(rbox(.072,.085,.095,.02),DK,.462,.235,1.345);
      // frame, axles
      D.add(new THREE.BoxGeometry(.62,2.05,.16),0x08090a,0,0,.47); [q.y,-q.y].forEach(function(y){ D.add(new THREE.CylinderGeometry(.042,.042,.96,12),0x24282d,0,y,q.z,0,0,Math.PI/2).add(new THREE.SphereGeometry(.095,14,10),0x24282d,.06,y,q.z); });
    }
    function onTop(fn,y,x){ var a=.62,b=1,k,m,p; for(k=0;k<22;k++){ m=(a+b)/2; p=fn(y,m); if(p[0]>x)a=m; else b=m; } return fn(y,(a+b)/2)[1]; }   // height of the car at a point seen from above
    function band(M,c,fn,x0,x1,y0,y1,n){ [1,-1].forEach(function(m){ var P=[],I=[],k; for(k=0;k<=n;k++){ var y=y0+(y1-y0)*k/n; [x0,(x0+x1)/2,x1].forEach(function(x){ P.push(x*m,y,onTop(fn,y,x)+.006); }); if(k<n){ var a=k*3; [0,1].forEach(function(q){ m>0?I.push(a+q,a+q+1,a+q+3,a+q+1,a+q+4,a+q+3):I.push(a+q,a+q+3,a+q+1,a+q+1,a+q+3,a+q+4); }); } }
      var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setIndex(I); g.computeVertexNormals(); M.add(g,c); }); }
    function blade(M,c,P,x,w){ var h=new THREE.Shape(); P.forEach(function(p,k){ k?h.lineTo(p[0],p[1]):h.moveTo(p[0],p[1]); }); var g=new THREE.ExtrudeGeometry(h,{depth:w,bevelEnabled:false,curveSegments:4}); g.applyMatrix4(new THREE.Matrix4().makeBasis(new THREE.Vector3(0,1,0),new THREE.Vector3(0,0,1),new THREE.Vector3(1,0,0))); M.add(g,c,x-w/2,0,0); }   // flat fin drawn from the side
    function rallyParts(){
      var q=LARCH,DK=0x17191d,ST=0xb9c0c7,YL=0xffd23f,WH=0xf6f7f8,RD=0xe2352b,k;
      patch(D,BK,rect(.352,.358,.10,.60),1,12); patch(D,BK,rect(-.338,-.332,.10,.60),1,12); patch(D,BK,rect(-.40,.40,.0,.095),16,2,.014); patch(D,DK,rect(-.29,-.18,.525,.555),4,1,.013);      // doors, sill
      patch(D,BK,function(a,b){return [.56+.52*a,.745+.022*a+.006*b];},26,1);                                                                                                   // bonnet lines
      [0,1,2].forEach(function(k){ patch(D,BK,function(a,b){return [.76+.055*k+.028*a+.02*b,.80+.08*b];},2,6); });                                                               // bonnet slots
      patch(D,BK,function(a,b){return [.94+.225*a,.52+.215*b-.03*a];},16,12,.006); patch(L,0xffffff,function(a,b){return [.965+.175*a,.665+.026*b-.030*a];},8,1,.013); patch(L,0xe8f3ff,function(a,b){return [1.045+.09*a,.555+.06*b-.02*a];},5,3,.013);   // headlamps
      patch(L,0xffa030,rect(.955,1.005,.42,.465),3,1,.010);
      // race colours: hidden when a wrap is on
      var X=new Merge(); band(X,YL,bodyAt,.205,.305,.525,1.185,28); band(X,WH,bodyAt,.325,.355,.535,1.170,28); band(X,YL,cabAt,.205,.305,-.985,-.0,20); band(X,WH,cabAt,.325,.355,-.985,-.0,20);
      patch(X,WH,function(a,b){var w=a*6.28319;return [.01+.150*b*Math.cos(w),.350+.185*b*Math.sin(w)];},36,6,.012);                                                               // number plate on the doors
      [[.404,.051],[.290,.061]].forEach(function(o){ patch(X,0x14161a,function(a,b){var w=a*6.28319,m=.46+.54*b;return [.01+o[1]*m*Math.cos(w),o[0]+o[1]*1.24*m*Math.sin(w)];},28,2,.017); });   // number 8
      [-.315,-.255,-.195].forEach(function(y,k){ patch(X,k===1?WH:YL,function(a,b){return [y+.034*a+.05*(b-.5),.125+.055*b];},2,2,.012); }); [.175,.235,.295].forEach(function(y,k){ patch(X,k===1?WH:YL,function(a,b){return [y+.034*a+.05*(b-.5),.125+.055*b];},2,2,.012); });
      SG.stripe=X.geo();
      [-1,1].forEach(function(s){
        [1,-1].forEach(function(m){ D.add(new THREE.CylinderGeometry(q.r,q.r,.28,30,1,true),0x060607,s*.480,m*q.y,q.z,0,0,Math.PI/2);
          var f=new THREE.TorusGeometry(q.r+.010,.024,8,30,Math.PI*1.02); f.rotateZ(-Math.PI*.51); f.rotateY(-Math.PI/2); f.scale(1.7,1,1); D.add(f,DK,s*.612,m*q.y,q.z);          // wheel guards
          D.add(rbox(.185,.016,.205,.006),RD,s*.565,m*q.y-.352,.165,.10).add(rbox(.12,.018,.022,.004),WH,s*.565,m*q.y-.362,.165,.10); });                                         // red mud flaps
        D.add(rbox(.11,.035,.022,.008),BK,s*.575,.360,.775);
        // back lamps climb up the corner
        D.add(rbox(.110,.05,.285,.030),BK,s*.468,-1.190,.560); L.add(rbox(.080,.02,.110,.016),0xff1626,s*.468,-1.217,.625).add(rbox(.080,.02,.038,.010),0xffa030,s*.468,-1.217,.535).add(rbox(.080,.02,.038,.010),0xffffff,s*.468,-1.217,.482);
        // roof wing side plates
        blade(D,DK,[[-.80,1.060],[-.93,1.215],[-1.25,1.215],[-1.25,1.095],[-1.05,1.000]],s*.470,.020); blade(D,DK,[[-.84,1.06],[-.98,1.195],[-1.12,1.195],[-1.08,1.10],[-1.00,.99]],s*.20,.018);
      });
      // light bar with four big rally lamps
      tube(D,DK,[-.42,1.225,.470],[.42,1.225,.470],.018); [-.345,-.118,.118,.345].forEach(function(x){ D.add(new THREE.CylinderGeometry(.098,.070,.090,30),DK,x,1.268,.560).add(new THREE.CylinderGeometry(.101,.101,.020,30),ST,x,1.306,.560); tube(D,DK,[x,1.235,.47],[x,1.25,.51],.014); L.add(new THREE.CylinderGeometry(.086,.086,.012,28),0xfff4c4,x,1.314,.560).add(new THREE.CylinderGeometry(.034,.034,.014,20),0xffffff,x,1.316,.560); D.add(rbox(.176,.006,.008,.002),DK,x,1.324,.560).add(rbox(.008,.006,.176,.002),DK,x,1.324,.560); });
      // open mouth with cooler, skid plate, tow strap
      D.add(rbox(.78,.05,.155,.030),BK,0,1.200,.345).add(rbox(.62,.02,.085,.010),0x9aa2aa,0,1.222,.335); for(k=0;k<9;k++)D.add(rbox(.010,.012,.085,.002),0x5b646c,-.28+k*.07,1.232,.335); D.add(rbox(.88,.20,.022,.008),ST,0,1.150,.205,-.38); for(k=0;k<4;k++)D.add(rbox(.05,.13,.010,.003),0x4a5157,-.27+k*.18,1.160,.219,-.38);
      D.add(rbox(.035,.07,.020,.006),RD,.44,1.232,.285);
      // back: bumper, window line, plate, one fat exhaust, tow hook
      D.add(rbox(1.06,.09,.150,.035),BK,0,-1.190,.330).add(rbox(.30,.012,.080,.012),0xe8ebee,0,-1.222,.500).add(rbox(.20,.020,.026,.008),BK,0,-1.216,.592).add(rbox(.72,.10,.090,.020),DK,0,-1.170,.235); for(k=0;k<4;k++)D.add(rbox(.014,.12,.10,.004),GR,-.24+k*.16,-1.215,.225);
      D.add(new THREE.CylinderGeometry(.068,.068,.16,26),ST,.345,-1.235,.305).add(new THREE.CylinderGeometry(.054,.054,.18,24),0x050505,.345,-1.235,.305); D.add(new THREE.TorusGeometry(.032,.012,8,14),RD,-.38,-1.245,.330,Math.PI/2,0,0);
      // roof: air scoop, aerial; bonnet scoop mouth
      D.add(rbox(.205,.020,.050,.014),0x050506,0,-.028,1.158).add(rbox(.225,.020,.036,.012),0x050506,0,.875,.732); tube(D,DK,[.27,-.72,1.115],[.27,-.86,1.36],.007);
      D.add(new THREE.BoxGeometry(.74,1.95,.20),0x050506,0,-.05,.34);
    }
    function hyperParts(){
      var q=YARCH,CB=0x15171b,TI=0xb9c0c8,CY=0x35e6ff,k;
      patch(D,BK,rect(-.42,.42,.0,.115),16,2,.014); patch(L,CY,rect(-.40,.41,.125,.143),16,1,.012);                                                                  // carbon sill with a glowing line
      patch(D,BK,function(a,b){return [.415-.10*b*b,.15+.45*b];},1,14); patch(D,BK,function(a,b){return [.421-.10*b*b,.15+.45*b];},1,14); patch(D,BK,function(a,b){return [.409-.10*b*b+.012*a,.15+.45*b];},1,14); // door line
      patch(D,BK,function(a,b){return [-.44+(.34-.10*b)*a,.24+.36*b];},18,16,.010);                                                                                     // big side air intake
      patch(D,BK,function(a,b){return [.70+.17*a+.04*b,.875+.085*b];},14,8,.010); patch(D,TI,function(a,b){return [.745+.012*a+.04*b,.885+.065*b];},2,2,.016); patch(D,TI,function(a,b){return [.80+.012*a+.04*b,.885+.065*b];},2,2,.016);   // bonnet air exits
      patch(D,BK,function(a,b){return [.90+.27*a,.50+.24*b-.05*a];},22,14,.006);                                                                                      // lamp housings
      patch(L,0xffffff,function(a,b){return [.915+.235*a,.690+.022*b-.045*a];},10,1,.013); patch(L,0xffffff,function(a,b){return [1.125+.028*b*0+.026*a,.49+.17*b];},1,6,.013); patch(L,0xe8f6ff,function(a,b){return [.985+.11*a,.590+.030*b-.030*a];},5,1,.013);
      patch(D,BK,function(a,b){return [1.085+.125*a,.10+(.32-.05*a)*b];},6,5,.010); patch(L,CY,function(a,b){return [1.10+.075*a,.265+.018*b];},4,1,.014);            // front ducts
      patch(D,BK,function(a,b){return [-1.195+.17*a,.36+.24*b];},14,12,.006); patch(L,0xff1626,function(a,b){return [-1.195+.20*a,.560+.026*b];},7,1,.013); patch(L,0xff1626,function(a,b){return [-1.195+.13*a,.42+.022*b];},5,1,.013);
      var X=new Merge(); band(X,0x111317,bodyAt,.0,.085,.650,1.195,26); band(X,0x111317,cabAt,.0,.085,-.395,.045,12); band(X,CY,bodyAt,.097,.110,.650,1.190,26); band(X,CY,cabAt,.097,.110,-.395,.045,12); SG.stripe=X.geo();
      [-1,1].forEach(function(s){
        [1,-1].forEach(function(m){ D.add(new THREE.CylinderGeometry(q.r,q.r,.23,30,1,true),0x060607,s*.525,m*q.y,q.z,0,0,Math.PI/2); });
        D.add(rbox(.13,.030,.018,.007),CB,s*.535,.300,.640);                                                                                                        // mirror arm
        D.add(rbox(.13,.035,.012,.004),CB,s*.555,1.075,.270,.18,s*-.12,0).add(rbox(.12,.035,.012,.004),CB,s*.575,1.030,.350,.18,s*-.12,0);                          // little front wings
        blade(D,CB,[[1.04,.115],[1.245,.115],[1.225,.180],[1.12,.200]],s*.578,.016);
        // wing: curved stands, end plates with a light line
        blade(D,CB,[[-.86,.62],[-.98,.62],[-1.10,.80],[-1.10,.915],[-1.18,.915],[-1.18,.945],[-1.04,.945],[-1.03,.80]],s*.30,.022);
        blade(D,CB,[[-.98,.865],[-1.02,.990],[-1.27,1.010],[-1.27,.800],[-1.17,.780]],s*.622,.018); L.add(rbox(.006,.20,.012,.003),CY,s*.634,-1.145,.965,.06);
      });
      // nose: low mouth, carbon splitter
      D.add(rbox(.46,.05,.060,.022),BK,0,1.200,.212).add(rbox(1.15,.20,.018,.008),CB,0,1.160,.118).add(rbox(.030,.05,.055,.008),CB,0,1.216,.212); L.add(rbox(.30,.012,.009,.003),CY,0,1.226,.250);
      // tail: dark panel, one thin light from side to side, deep diffuser with fins
      [[.070,.13,-1.205,TI],[.074,.022,-1.266,0x5a6fd8],[.054,.15,-1.206,0x060607]].forEach(function(e){ var g=new THREE.CylinderGeometry(e[0],e[0],e[1],36); g.scale(1.9,1,1); D.add(g,e[3],0,e[2],.415); });   // one wide titanium exhaust
      D.add(rbox(1.00,.040,.215,.030),BK,0,-1.208,.480).add(rbox(1.04,.20,.105,.030),CB,0,-1.150,.215); L.add(rbox(.98,.012,.018,.005),0xff1626,0,-1.232,.560).add(rbox(.040,.012,.060,.008),0xff1626,0,-1.262,.225); for(k=0;k<7;k++)if(k!==3)blade(D,GR,[[-1.02,.10],[-1.29,.10],[-1.28,.225],[-1.12,.255]],-.45+k*.15,.014);
      [-.36,.36].forEach(function(x){ for(k=0;k<3;k++)D.add(rbox(.26,.012,.010,.003),0x3b4147,x,-1.230,.425+k*.035); });
      // engine cover behind the cockpit: glowing slats, roof air scoop and shark fin
      for(k=0;k<6;k++){ var y=-.445-k*.062; D.add(rbox(.40-.026*k,.036,.013,.004),CB,0,y,cH(y)+.014,.26); }
      D.add(rbox(.21,.24,.060,.026),CB,0,-.250,cH(-.25)+.022,.05).add(rbox(.165,.02,.036,.012),0x040405,0,-.129,cH(-.13)+.030);
      blade(D,CB,[[-.34,.850],[-1.00,.905],[-1.11,.900],[-1.05,.61],[-.90,.61],[-.60,.735]],0,.016); L.add(rbox(.007,.40,.010,.003),CY,0,-.80,.893,-.082);
      D.add(new THREE.BoxGeometry(.80,1.95,.20),0x050506,0,-.05,.27);
    }
    function muscleParts(){
      var q=MARCH,ST=0xc3c9ce,DK=0x17191d,k;
      patch(D,BK,rect(.262,.268,.10,.60),1,12); patch(D,BK,rect(-.322,-.316,.10,.60),1,12); patch(D,ST,rect(-.27,-.17,.520,.545),4,1,.013);                        // long door + handle
      patch(D,BK,function(a,b){return [.42+.66*a,.740+.030*a+.006*b];},30,1); patch(D,BK,rect(-.30,.30,.0,.085),16,2,.014);                                        // bonnet lines, sill
      patch(D,BK,function(a,b){return [-.47+.085*a+.03*b,.40+.17*b];},4,5,.010); for(k=0;k<3;k++)(function(k){ patch(D,ST,function(a,b){return [-.462+.07*a+.03*(k+.5)/3,.43+.045*k+.008*b];},4,1,.016); })(k);   // side air scoop with bars
      patch(L,0xffa030,rect(1.045,1.115,.52,.57),3,1,.010);
      var X=new Merge(); band(X,0xf4f6f8,bodyAt,.070,.175,.395,1.185,34); band(X,0xf4f6f8,cabAt,.070,.175,-.545,.045,16); band(X,0xf4f6f8,bodyAt,.070,.175,-1.19,-1.03,8); SG.stripe=X.geo();                       // twin racing stripes
      [-1,1].forEach(function(s){
        [1,-1].forEach(function(m){ D.add(new THREE.CylinderGeometry(q.r,q.r,.30,30,1,true),0x060607,s*.475,m*q.y,q.z,0,0,Math.PI/2); });
        // four round lamps with chrome rings
        [.395,.265].forEach(function(x){ D.add(new THREE.CylinderGeometry(.061,.061,.05,26),ST,s*x,1.205,.452).add(new THREE.CylinderGeometry(.052,.052,.054,26),0x0a0b0d,s*x,1.206,.452); L.add(new THREE.CylinderGeometry(.045,.045,.012,24),0xffffff,s*x,1.232,.452); L.add(new THREE.TorusGeometry(.049,.004,6,26),0xffd9a0,s*x,1.236,.452,Math.PI/2,0,0); });
        L.add(rbox(.13,.02,.028,.010),0xffa030,s*.36,1.226,.262);
        // back lamps: four slanted red blades each side
        for(k=0;k<4;k++)L.add(rbox(.050,.014,.088,.010),0xff1626,s*(.175+k*.078),-1.222,.578,0,s*.38,0);
        // side exhaust under the door, twin square tips at the back
        tube(D,ST,[s*.560,-.33,.150],[s*.560,.33,.150],.036); D.add(rbox(.030,.50,.040,.012),DK,s*.592,0,.158); for(k=0;k<6;k++)D.add(rbox(.010,.045,.018,.004),0x6b737b,s*.607,-.19+k*.076,.160);
        [.315,.430].forEach(function(x){ D.add(rbox(.090,.12,.070,.018),ST,s*x,-1.215,.265).add(rbox(.066,.124,.046,.012),0x050505,s*x,-1.217,.265); });
        D.add(rbox(.11,.035,.022,.008),BK,s*.525,.175,.715);
      });
      // grille between the lamps, chrome bumper, chin
      D.add(rbox(.930,.04,.155,.035),BK,0,1.196,.452).add(rbox(.42,.04,.135,.02),BK,0,1.216,.452); for(k=0;k<4;k++)D.add(rbox(.39,.018,.010,.004),0x6b737b,0,1.236,.407+k*.030); L.add(rbox(.20,.012,.012,.004),0xff7a1e,0,1.244,.452);
      D.add(rbox(1.06,.075,.060,.026),ST,0,1.205,.342).add(rbox(.90,.05,.10,.025),BK,0,1.190,.262).add(rbox(1.04,.15,.022,.010),BK,0,1.165,.160); [-1,1].forEach(function(s){ D.add(rbox(.020,.15,.065,.008),BK,s*.522,1.155,.190); });
      // back panel, bumper, plate, diffuser
      D.add(rbox(.99,.03,.150,.030),BK,0,-1.198,.578).add(rbox(.13,.012,.050,.010),ST,0,-1.218,.578).add(rbox(1.07,.075,.060,.026),ST,0,-1.200,.445).add(rbox(.28,.012,.075,.012),0xe8ebee,0,-1.216,.362).add(rbox(.96,.07,.14,.03),BK,0,-1.180,.265); [-.13,0,.13].forEach(function(x){ D.add(new THREE.BoxGeometry(.018,.11,.11),GR,x,-1.20,.245); });
      // engine breathing through the bonnet: steel blower and black scoop with three throttles
      D.add(rbox(.25,.33,.060,.018),DK,0,.735,.695).add(rbox(.205,.27,.085,.022),0x9aa2aa,0,.735,.752); for(k=0;k<5;k++)D.add(rbox(.214,.014,.074,.006),0x737b83,0,.635+k*.050,.752); D.add(rbox(.270,.270,.105,.042),DK,0,.730,.838).add(rbox(.225,.02,.068,.018),0x050506,0,.862,.838); [-.068,0,.068].forEach(function(x){ D.add(new THREE.CylinderGeometry(.027,.027,.014,18),0xe2352b,x,.872,.838).add(new THREE.CylinderGeometry(.010,.010,.020,10),ST,x,.874,.838); });
      // slats over the back window
      for(k=0;k<6;k++){ var y=-.60-k*.055; D.add(rbox(.60-.012*k,.040,.014,.005),DK,0,y,cH(y)+.016,.16); } [-1,1].forEach(function(s){ tube(D,DK,[s*.27,-.565,cH(-.565)+.010],[s*.24,-.905,cH(-.905)+.012],.009); });
      D.add(new THREE.BoxGeometry(.70,1.95,.22),0x050506,0,-.05,.30);
    }
    function coupeParts(){
      patch(D,BK,rect(-.42,.42,.005,.10),16,2,.014); patch(D,BK,rect(.375,.381,.11,.60),1,12); patch(D,BK,rect(-.262,-.256,.11,.60),1,12); patch(D,0x1c1f23,rect(-.21,-.10,.515,.54),4,1,.012);
      patch(D,BK,function(a,b){return [.52+.50*a,.745+.03*a+.004*b];},14,1);                                             // bonnet gaps
      patch(D,BK,function(a,b){return [.56+.03*b+.012*a,.80+.07*a];},4,2); patch(D,BK,function(a,b){return [.62+.03*b+.012*a,.80+.07*a];},4,2);   // twin bonnet slots
      patch(D,BK,function(a,b){return [.93+.215*a,.535+.165*b-.045*a];},8,5,.004);                                        // lamp housings
      patch(L,0xffffff,function(a,b){return [.95+.175*a,.655+.020*b-.040*a];},8,1,.010); patch(L,0xffffff,function(a,b){return [.965+.165*a,.565+.020*b-.035*a];},8,1,.010); // two light lines
      patch(D,BK,function(a,b){return [1.08+.125*a,.09+(.30-.05*a)*b];},6,5); patch(L,0xffa030,function(a,b){return [1.105+.06*a,.30+.02*b];},4,1,.012);   // side intakes with orange line
      patch(L,0xffa030,rect(.97,1.03,.36,.385),3,1,.007);
      patch(D,BK,function(a,b){return [-1.195+.20*a,.40+.17*b];},6,4,.004);                                                 // tail lamps: two red lines each side
      patch(L,0xff1626,function(a,b){return [-1.195+.18*a,.515+.028*b];},6,1,.010); patch(L,0xff1626,function(a,b){return [-1.195+.15*a,.425+.028*b];},6,1,.010);
      D.add(rbox(.66,.05,.15,.03),BK,0,1.200,.275); [-.045,0,.045].forEach(function(z){D.add(rbox(.58,.02,.010,.004),0x4a5057,0,1.226,.275+z);});   // big grille
      D.add(rbox(1.04,.14,.022,.01),BK,0,1.165,.142); [-1,1].forEach(function(s){ D.add(rbox(.022,.13,.07,.008),BK,s*.515,1.155,.175); });                 // front splitter
      D.add(rbox(1.0,.03,.105,.02),BK,0,-1.200,.535).add(rbox(.90,.08,.15,.03),BK,0,-1.185,.275).add(rbox(.30,.012,.075,.012),0x9aa1a8,0,-1.216,.41); [-.36,-.24,.24,.36].forEach(function(x){D.add(new THREE.BoxGeometry(.018,.12,.12),GR,x,-1.20,.245);});
      [-1,1].forEach(function(s){ L.add(rbox(.31,.012,.020,.006),0xff1626,s*.315,-1.220,.562).add(rbox(.31,.012,.020,.006),0xff1626,s*.315,-1.220,.512); });
      [-.085,.085].forEach(function(x){ D.add(new THREE.CylinderGeometry(.062,.062,.11,20),0xc3c9ce,x,-1.215,.27).add(new THREE.CylinderGeometry(.049,.049,.114,20),0x050505,x,-1.216,.27); });   // twin centre exhaust
      [-1,1].forEach(function(s){ D.add(rbox(.024,.10,.27,.01),BK,s*.30,-1.045,.775,-.16).add(rbox(.022,.27,.13,.01),BK,s*.590,-1.085,.915); });                                                  // wing stands + end plates
      D.add(rbox(.20,.025,.042,.012),BK,0,.842,.650);                                                                                                                                  // scoop opening
    }
/*CABIN*/
    SG.trim=D.geo(); SG.solid=U.geo(); SG.lights=L.geo();
    var P=new Merge(); if(RL){ P.add(rbox(.26,.30,.072,.030),0xffffff,0,-.180,1.150,.03).add(rbox(.28,.30,.060,.026),0xffffff,0,.735,.722,-.05).add(rbox(.94,.215,.030,.013),0xffffff,0,-1.075,1.198,.10).add(rbox(.93,.085,.020,.009),0xffffff,0,-1.195,1.128,.30); [-1,1].forEach(function(s){ P.add(rbox(.120,.090,.105,.032),0xffffff,s*.650,.355,.810); }); } else if(HY){ P.add(rbox(1.225,.205,.026,.012),0xffffff,0,-1.130,.940,.10).add(rbox(1.225,.060,.018,.008),0xffffff,0,-1.245,.982,-.42); [-1,1].forEach(function(s){ P.add(rbox(.105,.095,.050,.022),0xffffff,s*.620,.295,.650).add(rbox(.026,.40,.050,.012),0xffffff,s*.603,-.245,.395,.14,0,s*.085); }); } else if(MG){ P.add(rbox(1.07,.17,.046,.021),0xffffff,0,-1.110,.728,-.13); [-1,1].forEach(function(s){ P.add(rbox(.115,.090,.075,.032),0xffffff,s*.605,.170,.745); }); } else if(HV){ P.add(rbox(.38,.34,.050,.022),0xffffff,0,.74,.900,-.085); [-1,1].forEach(function(s){ P.add(rbox(.115,.085,.150,.035),0xffffff,s*.690,.420,.940); }); } else if(CP)P.add(rbox(1.17,.21,.030,.014),0xffffff,0,-1.085,.915,.13).add(rbox(1.0,.07,.022,.01),0xffffff,0,-1.165,.655,.35).add(rbox(.25,.30,.075,.034),0xffffff,0,.700,.630,-.10); else P.add(rbox(.94,.15,.028,.012),0xffffff,0,-1.115,.672,.16); if(!HV&&!MG&&!HY&&!RL)[-1,1].forEach(function(s){ P.add(rbox(.115,.085,.075,.03),0xffffff,s*(CP?.600:.575),CP?.32:.33,CP?.69:.655); }); SG.paint=P.geo();
    if(RL){ SG.wheel=gravelParts(new Merge()); return SG; }
    if(HY){ SG.wheel=turbineParts(new Merge()); return SG; }
    if(MG){ SG.wheel=magParts(new Merge()); return SG; }
    if(HV){ SG.wheel=offroadParts(new Merge()); return SG; }
    // wheel: tyre, 5 twin-spoke rim, brake disc (axle along x)
    var w=new Merge(),prof=[[.19,-.1],[.245,-.1],[.268,-.085],[.275,-.055],[.275,.055],[.268,.085],[.245,.1],[.19,.1]].map(function(q){return new THREE.Vector2(q[0],q[1]);});
    w.add(new THREE.LatheGeometry(prof,36),0x101113,0,0,0,0,0,-Math.PI/2);
    [-1,1].forEach(function(s){ w.add(new THREE.TorusGeometry(.198,.012,8,36),CP?0xd9a04c:0xd3d8dd,s*.094,0,0,0,Math.PI/2,0); for(var k=0;k<(CP?6:5);k++)(CP?[-.2,.2]:[-.13,.13]).forEach(function(o){ var a=k*(CP?1.0472:1.2566)+o; w.add(new THREE.BoxGeometry(.022,.165,CP?.020:.024),CP?0xc48a3c:0xb4bbc2,s*.088,Math.cos(a)*.112,Math.sin(a)*.112,a+o*(CP?1.1:.55),0,0); });
      w.add(new THREE.CylinderGeometry(.036,.042,.03,16),0x8d949b,s*.09,0,0,0,0,Math.PI/2); });
    w.add(new THREE.CylinderGeometry(.15,.15,.10,28),0x4d5359,0,0,0,0,0,Math.PI/2).add(new THREE.CylinderGeometry(.19,.19,.06,28),0x0a0b0c,0,0,0,0,0,Math.PI/2);
    SG.wheel=w.geo(); return SG;
  }
  function gravelParts(w){                                    // chunky gravel tyre on a white rally rim
      var pr=[[.180,-.112],[.250,-.112],[.278,-.096],[.286,-.062],[.286,.062],[.278,.096],[.250,.112],[.180,.112]].map(function(q){return new THREE.Vector2(q[0],q[1]);}),k,a; w.add(new THREE.LatheGeometry(pr,40),0x141517,0,0,0,0,0,-Math.PI/2);
      for(k=0;k<30;k++){ a=k*Math.PI/15; [-1,0,1].forEach(function(s){ var b=a+(s?0:Math.PI/30); w.add(new THREE.BoxGeometry(.052,.034,.016),0x1c1e21,s*.066,Math.cos(b)*.285,Math.sin(b)*.285,b-Math.PI/2,0,0); }); }
      [-1,1].forEach(function(s){ w.add(new THREE.TorusGeometry(.186,.014,8,36),0xffffff,s*.108,0,0,0,Math.PI/2,0); for(k=0;k<8;k++){ a=k*Math.PI/4; w.add(new THREE.BoxGeometry(.030,.140,.040),0xf0f2f4,s*.092,Math.cos(a)*.110,Math.sin(a)*.110,a,0,0); } for(k=0;k<5;k++){ a=k*1.25664; w.add(new THREE.CylinderGeometry(.008,.008,.012,6),0x3b4147,s*.114,Math.cos(a)*.036,Math.sin(a)*.036,0,0,Math.PI/2); }
        w.add(new THREE.CylinderGeometry(.056,.064,.034,22),0xf0f2f4,s*.094,0,0,0,0,Math.PI/2).add(new THREE.CylinderGeometry(.020,.022,.040,14),0xe2352b,s*.098,0,0,0,0,Math.PI/2); });
      w.add(new THREE.CylinderGeometry(.176,.176,.10,30),0x0c0d0f,0,0,0,0,0,Math.PI/2).add(new THREE.CylinderGeometry(.140,.140,.124,28),0x4d5359,0,0,0,0,0,Math.PI/2); return w.geo(); }
  function turbineParts(w){                                   // thin tyre, big dark rim like a jet turbine, bright ring
      var pr=[[.212,-.108],[.258,-.108],[.272,-.090],[.275,-.055],[.275,.055],[.272,.090],[.258,.108],[.212,.108]].map(function(q){return new THREE.Vector2(q[0],q[1]);}),k,a; w.add(new THREE.LatheGeometry(pr,40),0x101113,0,0,0,0,0,-Math.PI/2);
      [-1,1].forEach(function(s){ w.add(new THREE.TorusGeometry(.215,.010,8,44),0x35e6ff,s*.106,0,0,0,Math.PI/2,0).add(new THREE.TorusGeometry(.202,.009,8,40),0x3a4148,s*.103,0,0,0,Math.PI/2,0);
        for(k=0;k<11;k++){ a=k*Math.PI*2/11; w.add(new THREE.BoxGeometry(.016,.158,.040),0xaab2ba,s*.092,Math.cos(a)*.122,Math.sin(a)*.122,a+.30,0,0).add(new THREE.BoxGeometry(.030,.150,.016),0x59616a,s*.080,Math.cos(a+.13)*.120,Math.sin(a+.13)*.120,a+.43,0,0); }
        w.add(new THREE.CylinderGeometry(.050,.060,.040,24),0x2a2e33,s*.090,0,0,0,0,Math.PI/2).add(new THREE.CylinderGeometry(.024,.028,.050,6),0xff7a1e,s*.094,0,0,0,0,Math.PI/2); });
      w.add(new THREE.CylinderGeometry(.206,.206,.09,32),0x0b0c0e,0,0,0,0,0,Math.PI/2).add(new THREE.CylinderGeometry(.165,.165,.120,30),0x474d54,0,0,0,0,0,Math.PI/2); return w.geo(); }
  function magParts(w){                                       // wide tyre with a white line, deep chrome rim and five thick spokes
      var pr=[[.195,-.115],[.255,-.115],[.281,-.098],[.290,-.060],[.290,.060],[.281,.098],[.255,.115],[.195,.115]].map(function(q){return new THREE.Vector2(q[0],q[1]);}),k,a; w.add(new THREE.LatheGeometry(pr,40),0x101113,0,0,0,0,0,-Math.PI/2);
      [-1,1].forEach(function(s){ w.add(new THREE.TorusGeometry(.232,.0045,6,44),0xe9ecef,s*.1145,0,0,0,Math.PI/2,0).add(new THREE.TorusGeometry(.199,.015,10,40),0xe3e7eb,s*.108,0,0,0,Math.PI/2,0).add(new THREE.CylinderGeometry(.192,.170,.055,34,1,true),0xb4bbc2,s*.082,0,0,0,0,s*-Math.PI/2);
        for(k=0;k<5;k++){ a=k*1.25664; w.add(new THREE.BoxGeometry(.030,.150,.062),0x5d656d,s*.078,Math.cos(a)*.112,Math.sin(a)*.112,a,0,0).add(new THREE.BoxGeometry(.012,.130,.030),0xc9cfd5,s*.094,Math.cos(a)*.110,Math.sin(a)*.110,a,0,0).add(new THREE.CylinderGeometry(.008,.008,.012,8),0xe3e7eb,s*.104,Math.cos(a+.628)*.050,Math.sin(a+.628)*.050,0,0,Math.PI/2); }
        w.add(new THREE.CylinderGeometry(.066,.074,.040,22),0x5d656d,s*.080,0,0,0,0,Math.PI/2).add(new THREE.CylinderGeometry(.030,.034,.034,18),0xe3e7eb,s*.096,0,0,0,0,Math.PI/2); });
      w.add(new THREE.CylinderGeometry(.188,.188,.08,30),0x0c0d0f,0,0,0,0,0,Math.PI/2).add(new THREE.CylinderGeometry(.150,.150,.108,28),0x4d5359,0,0,0,0,0,Math.PI/2); return w.geo(); }
  function offroadParts(w){                                  // big off-road tyre with tread blocks and a strong 6-spoke rim
      var pr=[[.185,-.135],[.265,-.135],[.300,-.118],[.314,-.075],[.314,.075],[.300,.118],[.265,.135],[.185,.135]].map(function(q){return new THREE.Vector2(q[0],q[1]);}),k,a; w.add(new THREE.LatheGeometry(pr,40),0x121315,0,0,0,0,0,-Math.PI/2);
      for(k=0;k<26;k++){ a=k*Math.PI*2/26; [-1,1].forEach(function(s){ var b=a+(s>0?Math.PI/26:0); w.add(new THREE.BoxGeometry(.095,.046,.030),0x1b1d20,s*.074,Math.cos(b)*.312,Math.sin(b)*.312,b-Math.PI/2,0,0); w.add(new THREE.BoxGeometry(.030,.040,.055),0x191b1e,s*.124,Math.cos(b)*.283,Math.sin(b)*.283,b-Math.PI/2,0,0); }); }
      [-1,1].forEach(function(s){ w.add(new THREE.TorusGeometry(.196,.017,8,36),0xc9cfd5,s*.128,0,0,0,Math.PI/2,0); for(k=0;k<12;k++){ a=k*Math.PI/6; w.add(new THREE.CylinderGeometry(.0085,.0085,.012,6),0x3b4147,s*.146,Math.cos(a)*.196,Math.sin(a)*.196,0,0,Math.PI/2); }
        for(k=0;k<6;k++){ a=k*Math.PI/3; w.add(new THREE.BoxGeometry(.034,.150,.056),0x99a1a9,s*.112,Math.cos(a)*.115,Math.sin(a)*.115,a,0,0); } w.add(new THREE.CylinderGeometry(.052,.062,.045,18),0x2a2e33,s*.122,0,0,0,0,Math.PI/2).add(new THREE.CylinderGeometry(.026,.026,.052,14),0xffb02e,s*.124,0,0,0,0,Math.PI/2); });
      w.add(new THREE.CylinderGeometry(.190,.190,.12,28),0x0c0d0f,0,0,0,0,0,Math.PI/2); return w.geo(); }
  var shTex=null;
  function softShadow(){ if(shTex)return shTex; var c=document.createElement('canvas'); c.width=64; c.height=128; var x=c.getContext('2d'),d=x.createImageData(64,128); for(var j=0;j<128;j++)for(var i=0;i<64;i++){ var a=Math.min(i,63-i)/11,b=Math.min(j,127-j)/14,k=Math.min(1,a)*Math.min(1,b); d.data[(j*64+i)*4+3]=165*k*k*(3-2*k); } x.putImageData(d,0,0); return shTex=new THREE.CanvasTexture(c); }
  /* ================= WRAPS: painted on one sheet that flows over the whole car (left edge = back, right edge = nose, top = middle of the car, bottom = sills) ================= */
  var WW=1840, WH=800, wrapMade={};
  var WRAP={
    flame:{base:0x0b0a0c,refl:.085}, neon:{base:0x150b3d,refl:.10}, storm:{base:0x0d1422,refl:.10}, tiger:{base:0xf0780f,refl:.06}, ice:{base:0x3f9fe6,refl:.17}, galaxy:{base:0x160a36,refl:.12}
  };
  function wrapArt(kind){
    if(wrapMade[kind])return wrapMade[kind];
    var c=document.createElement('canvas'),e=document.createElement('canvas'); c.width=WW;c.height=WH;e.width=WW/2;e.height=WH/2;
    var x=c.getContext('2d'),g=e.getContext('2d'); g.fillStyle='#000'; g.fillRect(0,0,e.width,e.height); g.scale(.5,.5);
    var seed=kind.length*7919+kind.charCodeAt(0)*104729; function R(){ seed=(seed*16807)%2147483647; return seed/2147483647; } function rr(a,b){ return a+(b-a)*R(); }
    function grad(x0,y0,x1,y1,st,q){ var k=(q||x).createLinearGradient(x0,y0,x1,y1); st.forEach(function(s){k.addColorStop(s[0],s[1]);}); return k; }
    function blob(q,cx,cy,r,col,mode,sy){ q.save(); q.globalCompositeOperation=mode||'lighter'; q.translate(cx,cy); q.scale(1,sy||1); var k=q.createRadialGradient(0,0,0,0,0,r); k.addColorStop(0,col); k.addColorStop(1,'rgba(0,0,0,0)'); q.fillStyle=k; q.beginPath(); q.arc(0,0,r,0,7); q.fill(); q.restore(); }
    function poly(q,p){ q.beginPath(); p.forEach(function(a,i){ i?q.lineTo(a[0],a[1]):q.moveTo(a[0],a[1]); }); }
    // tapered wavy shape: used for flames and tiger stripes
    function ribbon(q,px,py,ang,len,w0,bend,wave,fill,blur){ var L=[],Rr=[],n=30,i; for(i=0;i<=n;i++){ var t=i/n,a=ang+bend*t,cx=px+Math.cos(ang+bend*t*.5)*len*t,cy=py+Math.sin(ang+bend*t*.5)*len*t,off=Math.sin(t*Math.PI*wave[1]+wave[2])*wave[0]*t,w=wave[3]?w0*Math.pow(Math.sin(Math.PI*Math.min(1,t*.985+.012)),.75):w0*Math.pow(1-t,.72)*(1+.22*Math.sin(t*7+wave[2])); cx+=-Math.sin(a)*off; cy+=Math.cos(a)*off; L.push([cx-Math.sin(a)*w,cy+Math.cos(a)*w]); Rr.unshift([cx+Math.sin(a)*w,cy-Math.cos(a)*w]); }
      q.save(); if(blur){q.shadowColor=blur[0];q.shadowBlur=blur[1];} q.fillStyle=fill; poly(q,L.concat(Rr)); q.closePath(); q.fill(); q.restore(); }
    function tube(p,col,w,close){ [[x,1],[g,1]].forEach(function(z){ var q=z[0]; q.save(); q.lineJoin=q.lineCap='round'; q.shadowColor=col; q.shadowBlur=q===g?18:34; q.strokeStyle=col; q.lineWidth=w; poly(q,p); if(close)q.closePath(); q.stroke(); q.stroke(); q.shadowBlur=0; q.strokeStyle='rgba(255,255,255,.95)'; q.lineWidth=w*.36; q.stroke(); q.restore(); }); }
    var i,j;

    if(kind==='flame'){                                    // hot-rod fire blowing back from the nose
      x.fillStyle=grad(0,0,WW,0,[[0,'#08080a'],[.55,'#120a0a'],[1,'#3a0d04']]); x.fillRect(0,0,WW,WH);
      for(i=0;i<60;i++)blob(x,rr(0,WW),rr(0,WH),rr(60,190),'rgba(120,25,8,.10)');
      var lick=[],LY=[18,128,232,338,446,560,680,786],LL=[980,520,1180,600,1420,640,1300,700]; LY.forEach(function(v,n){ lick.push({y:v,L:LL[n],w:rr(50,57),b:rr(-.06,.06),a:rr(44,70),f:rr(2.4,3.3),p:rr(0,6)}); });
      [[1.0,1.0,[[0,'#f0480e'],[.5,'#d02208'],[.85,'#8e0f08'],[1,'#4a0806']],['rgba(255,50,8,.85)',30]],[.66,.72,[[0,'#ffa21e'],[.45,'#ff7410'],[1,'#e63c0a']],['rgba(255,110,20,.6)',10]],[.36,.44,[[0,'#fff0a0'],[.5,'#ffc430'],[1,'#ff9416']],['rgba(255,210,90,.5)',8]]].forEach(function(k,n){
        lick.forEach(function(l){ var len=l.L*k[1]; ribbon(x,WW+20,l.y,Math.PI,len,l.w*k[0],l.b,[l.a,l.f,l.p],grad(WW,0,WW-len,0,k[2]),k[3]); if(n)ribbon(g,WW+20,l.y,Math.PI,len,l.w*k[0]*.8,l.b,[l.a,l.f,l.p],grad(WW,0,WW-len,0,n===2?[[0,'#6a4208'],[1,'#4a1c02']]:[[0,'#3a1602'],[1,'#2a0702']],g)); }); });
      for(i=0;i<9;i++){ var fx=rr(260,1250),fy=rr(30,WH-40),fl=rr(90,210); ribbon(x,fx,fy,Math.PI+rr(-.15,.15),fl,rr(8,14),rr(-.3,.3),[10,1.6,rr(0,6),1],grad(fx,0,fx-fl,0,[[0,'#ffb02a'],[1,'#d8260a']]),['rgba(255,90,20,.9)',18]); }
      for(i=0;i<150;i++){ var sx=Math.pow(R(),1.3)*1500,sy=rr(0,WH),sr=rr(1.2,4.2); [x,g].forEach(function(q){ q.fillStyle=R()<.5?'#ffcf50':'#ff7a1c'; q.beginPath(); q.arc(sx,sy,sr,0,7); q.fill(); }); }
    }
    else if(kind==='neon'){                                // night city: glowing cyan and pink light lines
      x.fillStyle=grad(0,0,WW,WH*.4,[[0,'#07123f'],[.45,'#1a0f58'],[1,'#4a0a63']]); x.fillRect(0,0,WW,WH);
      blob(x,WW*.95,WH*.3,620,'rgba(255,30,190,.42)'); blob(x,WW*.08,WH*.5,560,'rgba(0,150,255,.40)'); blob(x,WW*.5,WH*.95,560,'rgba(110,40,255,.38)');
      x.lineWidth=1.6; for(j=0;j<17;j++)for(i=0;i<34;i++){ var hx=i*57+(j%2)*28.5,hy=j*50,fade=.05+.16*Math.pow(Math.abs(Math.sin(i*1.7+j*2.3)),4); x.strokeStyle='rgba(150,200,255,'+fade+')'; x.beginPath(); for(var k=0;k<6;k++){ var an=Math.PI/6+k*Math.PI/3; k?x.lineTo(hx+Math.cos(an)*30,hy+Math.sin(an)*30):x.moveTo(hx+Math.cos(an)*30,hy+Math.sin(an)*30); } x.closePath(); x.stroke(); if(R()<.05){ x.fillStyle='rgba(70,220,255,.16)'; x.fill(); } }
      var CY='#12e6ff',PK='#ff2bd0',VI='#8f5bff';
      tube([[-20,60],[620,60],[690,110],[1180,110],[1250,60],[1880,60]],CY,9); tube([[-20,16],[1880,16]],PK,6);
      tube([[-20,250],[330,250],[420,190],[980,190],[1070,270],[1420,270],[1500,215],[1880,215]],PK,10); tube([[-20,300],[350,300],[440,240],[950,240],[1040,320],[1450,320],[1530,265],[1880,265]],CY,5);
      tube([[-20,430],[180,430],[270,370],[700,370],[800,470],[1240,470],[1330,385],[1880,385]],CY,11); tube([[560,540],[760,540],[840,610],[1240,610]],PK,8); tube([[520,590],[735,590],[815,660],[1240,660]],VI,5);
      for(i=0;i<5;i++){ var q0=640+i*58; tube([[q0,690],[q0+38,725],[q0,760]],i%2?PK:CY,7); }
      [[330,250],[1070,270],[180,430],[1240,470],[690,110],[1250,60]].forEach(function(p,n){ [x,g].forEach(function(q){ q.save(); q.shadowColor=n%2?CY:PK; q.shadowBlur=26; q.fillStyle='#fff'; q.beginPath(); q.arc(p[0],p[1],9,0,7); q.fill(); q.restore(); }); });
    }
    else if(kind==='storm'){                               // dark clouds with branching lightning
      x.fillStyle=grad(0,0,0,WH,[[0,'#0b111d'],[.5,'#16233c'],[1,'#0a0f1a']]); x.fillRect(0,0,WW,WH);
      for(i=0;i<230;i++){ var cr=rr(50,170),cyy=rr(-20,WH+20); blob(x,rr(0,WW),cyy,cr,R()<.55?'rgba(4,7,14,.30)':'rgba(96,130,180,.13)','source-over',.55); }
      blob(x,560,380,480,'rgba(50,130,255,.34)'); blob(x,1330,330,480,'rgba(70,150,255,.34)'); blob(x,60,250,330,'rgba(40,100,230,.30)');
      function bolt(ax,ay,bx,by,w,dep){ var P=[[ax,ay],[bx,by]],d=Math.hypot(bx-ax,by-ay)*.17,s; for(s=0;s<6;s++){ var N=[P[0]]; for(var m=0;m<P.length-1;m++){ var a=P[m],b=P[m+1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,o=(R()-.5)*2*d; N.push([(a[0]+b[0])/2-(b[1]-a[1])/l*o,(a[1]+b[1])/2+(b[0]-a[0])/l*o],b); } P=N; d*=.52; }
        [x,g].forEach(function(q){ q.save(); q.lineJoin='round'; q.shadowColor='#3f9dff'; q.shadowBlur=q===g?16:34; q.strokeStyle='rgba(90,175,255,.9)'; q.lineWidth=w; poly(q,P); q.stroke(); q.stroke(); q.shadowBlur=6; q.strokeStyle='#f3fbff'; q.lineWidth=w*.42; q.stroke(); q.restore(); });
        if(dep>0)for(s=0;s<4;s++){ var z=P[Math.floor(rr(.15,.85)*P.length)],dir=Math.atan2(by-ay,bx-ax)+(R()<.5?-1:1)*rr(.45,1.0),len=Math.hypot(bx-ax,by-ay)*rr(.18,.38); bolt(z[0],z[1],z[0]+Math.cos(dir)*len,z[1]+Math.sin(dir)*len,w*.5,dep-1); } }
      bolt(1860,150,980,420,13,2); bolt(980,420,250,300,12,2); bolt(1500,20,1180,640,9,1); bolt(760,10,640,700,9,1); bolt(330,40,-20,470,9,1); bolt(1240,620,560,660,7,1);
      x.fillStyle='rgba(190,215,255,.13)'; for(i=0;i<260;i++){ var ra=rr(0,WW),rb=rr(0,WH); x.save(); x.translate(ra,rb); x.rotate(.35); x.fillRect(0,0,1.6,rr(18,52)); x.restore(); }
      tube([[-20,20],[1880,20]],'#4fc3ff',7);
    }
    else if(kind==='tiger'){                               // fur colours and real curved tiger stripes
      x.fillStyle=grad(0,0,0,WH,[[0,'#d95a06'],[.30,'#f47c10'],[.62,'#ff9d2e'],[.80,'#ffc476'],[.92,'#fff0d8'],[1,'#fffaf0']]); x.fillRect(0,0,WW,WH);
      for(i=0;i<9000;i++){ var hx2=rr(0,WW),hy2=rr(0,WH),hl=rr(9,26); x.strokeStyle=R()<.5?'rgba(255,222,160,.15)':'rgba(130,45,0,.13)'; x.lineWidth=rr(.8,2); x.beginPath(); x.moveTo(hx2,hy2); x.lineTo(hx2-hl,hy2+rr(-3,6)); x.stroke(); }
      var BL='#120b08'; for(i=0;i<16;i++){ var tx=70+i*114+rr(-10,10),nose=tx>1560;
        ribbon(x,tx,-6,Math.PI/2+.30,nose?rr(200,260):rr(330,430),rr(25,32),-.42,[rr(6,14),1.4,rr(0,6)],BL);                       // from the middle of the car down
        ribbon(x,tx+62,rr(120,170),Math.PI/2+.12,nose?rr(170,230):rr(250,340),rr(13,18),-.38,[6,1.3,rr(0,6),1],BL);              // slim ones between
        ribbon(x,tx+30,WH+8,-Math.PI/2-.16,rr(210,300),rr(19,26),.36,[rr(5,11),1.4,rr(0,6)],BL);                                     // from the belly up
        if(i%2)ribbon(x,tx+4,rr(470,520),Math.PI/2+.05,rr(120,160),rr(9,13),.2,[4,1.2,1,1],BL); }
    }
    else if(kind==='ice'){                                 // sharp ice crystals with frost and cracks
      x.fillStyle='#4aa6e8'; x.fillRect(0,0,WW,WH); var nx=17,ny=8,P2=[]; for(j=0;j<=ny;j++){ P2.push([]); for(i=0;i<=nx;i++)P2[j].push([i*WW/nx+(i&&i<nx?rr(-42,42):0),j*WH/ny+(j&&j<ny?rr(-36,36):0)]); }
      function facet(a,b,c2){ var my=(a[1]+b[1]+c2[1])/3/WH,mx=(a[0]+b[0]+c2[0])/3/WW,l=Math.max(0,Math.min(1,.52-my*.50+mx*.10+rr(-.30,.34))),lo=[8,70,170],hi=[214,243,255],col=lo.map(function(v,n){return Math.round(v+(hi[n]-v)*l);}); x.fillStyle=grad(a[0],a[1],(b[0]+c2[0])/2,(b[1]+c2[1])/2,[[0,'rgb('+col.map(function(v){return Math.min(255,v+34);})+')'],[1,'rgb('+col.map(function(v){return Math.max(0,v-20);})+')']]); poly(x,[a,b,c2]); x.closePath(); x.fill(); x.strokeStyle='rgba(255,255,255,'+rr(.25,.85)+')'; x.lineWidth=rr(1,3.4); x.stroke(); }
      for(j=0;j<ny;j++)for(i=0;i<nx;i++){ var a=P2[j][i],b=P2[j][i+1],c3=P2[j+1][i],d2=P2[j+1][i+1]; if((i+j)%2){facet(a,b,c3);facet(b,d2,c3);}else{facet(a,b,d2);facet(a,d2,c3);} }
      for(i=0;i<16;i++){ var sx2=rr(0,WW),h2=rr(130,300),w2=rr(22,46); x.fillStyle=grad(0,WH,0,WH-h2,[[0,'rgba(235,250,255,.95)'],[1,'rgba(160,220,255,.25)']]); poly(x,[[sx2-w2,WH],[sx2+rr(-14,14),WH-h2],[sx2+w2,WH]]); x.closePath(); x.fill(); x.strokeStyle='rgba(255,255,255,.8)'; x.lineWidth=2; x.stroke(); }
      for(i=0;i<34;i++)blob(x,rr(0,WW),rr(-30,60),rr(60,140),'rgba(255,255,255,.20)','source-over',.5);
      for(i=0;i<170;i++){ var qx=rr(0,WW),qy=rr(0,WH),qr=rr(2,8); x.strokeStyle='rgba(255,255,255,.9)'; x.lineWidth=1.6; for(k=0;k<3;k++){ x.beginPath(); x.moveTo(qx-Math.cos(k*1.047)*qr,qy-Math.sin(k*1.047)*qr); x.lineTo(qx+Math.cos(k*1.047)*qr,qy+Math.sin(k*1.047)*qr); x.stroke(); } }
      x.fillStyle='#0d3f86'; x.fillRect(0,0,WW,34); x.fillStyle='#ffffff'; x.fillRect(0,40,WW,8);
    }
    else{                                                  // deep space: nebula, stars, a spiral galaxy and a ringed planet
      x.fillStyle=grad(0,0,WW,WH,[[0,'#07041c'],[.5,'#170a3c'],[1,'#0a0526']]); x.fillRect(0,0,WW,WH);
      for(i=0;i<190;i++){ var t2=R(),bx2=t2*WW,by2=WH*(.62-.42*t2)+rr(-190,190)*(.5+R()); blob(x,bx2,by2,rr(60,220),['rgba(255,50,190,.105)','rgba(90,70,255,.12)','rgba(30,170,255,.095)','rgba(190,60,255,.115)'][i%4],'lighter',rr(.5,1)); }
      for(i=0;i<46;i++){ t2=R(); blob(x,t2*WW,WH*(.62-.42*t2)+rr(-70,70),rr(26,80),'rgba(255,205,240,.17)'); } for(i=0;i<40;i++)blob(x,rr(0,WW),rr(0,WH),rr(40,120),'rgba(4,2,16,.28)','source-over',.5);
      function star(sx3,sy3,s3,col){ [x,g].forEach(function(q){ q.fillStyle=col; q.beginPath(); q.arc(sx3,sy3,s3,0,7); q.fill(); if(s3>3.2){ q.strokeStyle=col; q.lineWidth=1.5; q.beginPath(); q.moveTo(sx3-s3*5,sy3); q.lineTo(sx3+s3*5,sy3); q.moveTo(sx3,sy3-s3*5); q.lineTo(sx3,sy3+s3*5); q.stroke(); blob(q,sx3,sy3,s3*5,'rgba(190,210,255,.6)'); } }); }
      for(i=0;i<900;i++)star(rr(0,WW),rr(0,WH),Math.pow(R(),5)*4.4+.7,['#ffffff','#cfe0ff','#ffe3c2','#ffd0f4'][i%4]);
      var gx=985,gy=480; blob(x,gx,gy,190,'rgba(255,170,240,.55)','lighter',.55); for(k=0;k<2;k++)for(i=0;i<520;i++){ var th=i/520*7.6,rad2=9+th*23,jt=rr(-1,1)*(5+th*3),px2=gx+Math.cos(th+k*Math.PI)*(rad2+jt),py2=gy+Math.sin(th+k*Math.PI)*(rad2+jt)*.52; [x,g].forEach(function(q){ q.fillStyle=i<150?'rgba(255,240,215,.95)':i%3?'rgba(200,150,255,.8)':'rgba(120,205,255,.9)'; q.beginPath(); q.arc(px2,py2,rr(1.3,3.8),0,7); q.fill(); }); } blob(x,gx,gy,64,'rgba(255,250,225,1)','lighter',.62); blob(g,gx,gy,60,'rgba(255,230,200,.9)','lighter',.62);
      var ox=440,oy=250,or=62; x.save(); x.lineWidth=11; x.strokeStyle='rgba(255,205,130,.95)'; x.beginPath(); x.ellipse(ox,oy,118,30,-.35,Math.PI,0); x.stroke(); var pg=x.createRadialGradient(ox+22,oy-24,6,ox,oy,or); pg.addColorStop(0,'#ffd9a0'); pg.addColorStop(.5,'#f0733c'); pg.addColorStop(1,'#5b1740'); x.fillStyle=pg; x.beginPath(); x.arc(ox,oy,or,0,7); x.fill(); x.beginPath(); x.ellipse(ox,oy,118,30,-.35,0,Math.PI); x.stroke(); x.restore();
      tube([[-20,26],[1880,26]],'#c26bff',6);
    }
    function tex(cv){ var t=new THREE.CanvasTexture(cv); t.anisotropy=8; return t; }
    return wrapMade[kind]={map:tex(c),glow:/tiger|ice/.test(kind)?null:tex(e)};
  }
  /* one small live picture with speed, engine turns and gear, shown behind every steering wheel */
  var PI2=Math.PI/2,hhDash=window.hhDash=(function(){ var c=document.createElement('canvas'),x,t,m,G,last=''; c.width=768; c.height=224; x=c.getContext('2d'); x.scale(2,2);
    function dial(cx,v,col){ x.lineWidth=9; x.lineCap='round'; x.strokeStyle='rgba(255,255,255,.20)'; x.beginPath(); x.arc(cx,60,42,Math.PI*.8,Math.PI*2.2); x.stroke(); x.strokeStyle=col; x.beginPath(); x.arc(cx,60,42,Math.PI*.8,Math.PI*(.8+1.4*Math.max(.01,v))); x.stroke(); var a=Math.PI*(.8+1.4*v); x.lineWidth=5; x.strokeStyle='#fff'; x.beginPath(); x.moveTo(cx,60); x.lineTo(cx+Math.cos(a)*32,60+Math.sin(a)*32); x.stroke(); }
    /* turn signal: dark when off, green and bright when it blinks */
    function arrow(cx,d,lit){ x.beginPath(); x.moveTo(cx+d*19,24); x.lineTo(cx-d*1,7); x.lineTo(cx-d*1,16); x.lineTo(cx-d*17,16); x.lineTo(cx-d*17,32); x.lineTo(cx-d*1,32); x.lineTo(cx-d*1,41); x.closePath(); x.fillStyle=lit?'#3dff6e':'rgba(255,255,255,.13)'; x.shadowColor='#3dff6e'; x.shadowBlur=lit?22:0; x.fill(); if(lit)x.fill(); x.shadowBlur=0; }
    function draw(k,frac,rpm,gear){ var D=window.hhDash||{},sg=D.lit?D.sig:0,key=[k,Math.round(rpm*30),gear,sg].join(); if(key===last)return; last=key; x.fillStyle='#07090d'; x.fillRect(0,0,384,112); dial(52,frac,'#ff9a2a'); dial(332,rpm,rpm>.85?'#ff3b30':'#3fc4ff'); x.textAlign='center'; x.fillStyle='#fff'; x.font='800 20px HHBar,Arial,sans-serif'; x.fillText(gear,332,104); arrow(119,-1,sg<0); arrow(265,1,sg>0);
      x.fillStyle='#fff'; x.font='italic 800 60px HHBar,Arial,sans-serif'; x.fillText(Math.round(k*.6214),192,54); x.font='800 17px HHBar,Arial,sans-serif'; x.fillStyle='#ffd45c'; x.fillText('MPH',192,74); x.fillStyle='#cfd8ea'; x.font='800 24px HHBar,Arial,sans-serif'; x.fillText(k+' KM/H',192,102); if(t)t.needsUpdate=true; }
    draw(0,0,.08,'P');
    /* the round clock of the motorbikes */
    var rg={},rc=null,rx,rt2,rm,rl=''; function face(k,rpm,gear,sg){ var key=[k,Math.round(rpm*24),gear,sg].join(); if(key===rl)return; rl=key; var X=rx,i,a,mph=k*.6214; X.setTransform(2,0,0,2,0,0); X.fillStyle='#07090d'; X.fillRect(0,0,256,256); var g=X.createRadialGradient(128,128,20,128,128,128); g.addColorStop(0,'#1b212c'); g.addColorStop(1,'#07090d'); X.fillStyle=g; X.beginPath(); X.arc(128,128,126,0,7); X.fill(); function A(t){ return Math.PI*(.80+1.40*t); } X.lineCap='butt'; X.lineWidth=7; X.strokeStyle='rgba(255,255,255,.14)'; X.beginPath(); X.arc(128,128,117,A(0),A(1)); X.stroke(); X.strokeStyle=rpm>.85?'#ff3b30':'#3fc4ff'; X.beginPath(); X.arc(128,128,117,A(0),A(Math.max(.01,Math.min(1,rpm)))); X.stroke(); X.strokeStyle='#fff'; X.fillStyle='#fff'; X.textAlign='center'; X.textBaseline='middle'; X.font='800 20px HHBar,Arial,sans-serif'; for(i=0;i<=16;i++){ a=A(i/16); var c=Math.cos(a),s=Math.sin(a),b=i%2===0; X.lineWidth=b?4:2; X.beginPath(); X.moveTo(128+c*108,128+s*108); X.lineTo(128+c*(b?94:100),128+s*(b?94:100)); X.stroke(); if(b)X.fillText(i*10,128+c*78,128+s*78); }
      a=A(Math.min(1,mph/160)); X.strokeStyle='#ff4a2e'; X.lineWidth=6; X.lineCap='round'; X.beginPath(); X.moveTo(128-Math.cos(a)*16,128-Math.sin(a)*16); X.lineTo(128+Math.cos(a)*92,128+Math.sin(a)*92); X.stroke(); X.fillStyle='#2a303a'; X.beginPath(); X.arc(128,128,13,0,7); X.fill(); X.textBaseline='alphabetic'; X.fillStyle='#fff'; X.font='italic 800 56px HHBar,Arial,sans-serif'; X.fillText(Math.round(mph),128,204); X.fillStyle='#ffd45c'; X.font='800 17px HHBar,Arial,sans-serif'; X.fillText('MPH  ·  '+gear,128,226); [-1,1].forEach(function(d){ var x0=128+d*30,lit=sg===d; X.save(); X.translate(x0,84); X.scale(d,1); X.beginPath(); X.moveTo(17,0); X.lineTo(-1,-15); X.lineTo(-1,-7); X.lineTo(-15,-7); X.lineTo(-15,7); X.lineTo(-1,7); X.lineTo(-1,15); X.closePath(); X.fillStyle=lit?'#3dff6e':'rgba(255,255,255,.12)'; X.shadowColor='#3dff6e'; X.shadowBlur=lit?20:0; X.fill(); X.restore(); }); if(rt2)rt2.needsUpdate=true; }
    function round(r){ if(!rc){ rc=document.createElement('canvas'); rc.width=rc.height=512; rx=rc.getContext('2d'); rt2=new THREE.CanvasTexture(rc); rt2.generateMipmaps=false; rt2.minFilter=THREE.LinearFilter; rm=hhGlow(new THREE.MeshBasicMaterial({map:rt2}),.25); face(0,.08,'N',0); } return new THREE.Mesh(rg[r]||(rg[r]=new THREE.CircleGeometry(r,40)),rm); }
    return {draw:function(k,f,rpm,gear){ draw(k,f,rpm,gear); if(rc&&hhDash.bike)face(k,rpm,gear,hhDash.lit?hhDash.sig:0); },bike:false,round:round,sig:0,lit:false,mesh:function(){ if(!t){ t=new THREE.CanvasTexture(c); t.generateMipmaps=false; t.minFilter=THREE.LinearFilter; m=hhGlow(new THREE.MeshBasicMaterial({map:t}),.35); G=new THREE.PlaneGeometry(.212,.062); } return new THREE.Mesh(G,m); },
      mirror:function(g,p){ var geo=new THREE.PlaneGeometry(.092,.024),o; geo.attributes.uv.setX(0,1); geo.attributes.uv.setX(1,0); geo.attributes.uv.setX(2,1); geo.attributes.uv.setX(3,0); o=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:0xaebfd0})); o.position.set(p[0],p[1],p[2]); o.rotation.x=PI2-.25; g.add(o); return o; }}; })();
  /* GLASS SEEN FROM INSIDE: almost clear in the middle, reflections at the edges, a dark sun strip on top, and street lights that slide over it */
  window.hhGlassU={m:{value:0},n:{value:0}};
  function hhPane(w){ return new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{m:hhGlassU.m,n:hhGlassU.n,w:{value:new THREE.Vector2(w[0],w[1])}},
    vertexShader:'varying vec3 p,nr,v;void main(){p=position;nr=normal;vec4 q=modelViewMatrix*vec4(position,1.);v=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz-position;gl_Position=projectionMatrix*q;}',
    fragmentShader:'varying vec3 p,nr,v;uniform float m,n;uniform vec2 w;float bd(float x,float c,float r){return smoothstep(r,0.,abs(x-c));}void main(){vec3 N=normalize(nr),V=normalize(v);float f=1.-abs(dot(N,V)),fr=pow(f,3.);float front=step(w.x-.004,p.y)*step(.12,N.y)*step(abs(N.x),.80),top=step(p.y,w.x-.004)*step(.50,abs(N.z))*step(abs(p.x),.395)*step(.119,w.x)*step(w.x,.121);vec3 sky=vec3(.80,.90,1.)*(1.-.45*n);'+
    'float t=clamp((p.y-w.x)/(w.y-w.x),0.,1.);float s=p.x*1.15+p.y*.9;float clear=smoothstep(.10,.34,abs(p.x+.2));'+
    'float refl=bd(s,.44,.075)*.30+bd(s,.57,.028)*.24+bd(s,-.20,.050)*.24+bd(s,-.30,.022)*.20;'+
    'float g=fract(m),ly=1.12-g*1.35,lamp=exp(-pow((t-ly)*7.,2.))*exp(-pow((abs(p.x)-.12-.20*g)*7.,2.))*(.16+.34*n);'+
    'float side=bd(p.y+p.z*.9,w.y+.18,.065)*.26+bd(p.y+p.z*.9,w.y+.29,.024)*.22+bd(p.y+p.z*.9,w.y+.45,.09)*.18;float sweep=exp(-pow((p.y-.45+g*1.0)*8.,2.))*(.10+.24*n);'+
    'float a=mix(.05+fr*.30+side+sweep,.035+fr*.22+refl*clear+lamp,front);vec3 c=mix(sky,vec3(1.,.90,.70),clamp(mix(sweep,lamp,front)*3.,0.,1.));'+
    'float strip=max(front*smoothstep(.22,.0,t)*.62,top*.40);strip=mix(strip,min(strip,.40),step(.119,w.x)*step(w.x,.121));a*=1.-.7*top;c=mix(c,vec3(.03,.07,.14),strip/(strip+a+.001));a=clamp(a+strip,0.,.72);gl_FragColor=vec4(c,a);}'}); }
/*LITE*/
  function buildSport(g,color,kind){
    var CP=kind==='coupe',HV=kind==='hauler',MG=kind==='muscle',HY=kind==='hyper',RL=kind==='rally',ARC=RL?LARCH:HY?YARCH:MG?MARCH:HV?HARCH:true,S=sportGeo(kind||'racer'),LT=liteGeo(kind||'racer'),old=LT?new THREE.Group():g,outs=[],ins=[],env=studioEnv(),race=(g===window.player);
    function shiny(o,arch,cut){ o.envMap=env; o.combine=THREE.MixOperation; var ct=o.coat; delete o.coat; return sportShader(new THREE.MeshPhongMaterial(o),arch,race,ct,cut); }
    var paint=shiny({color:color,specular:0x9a9a9a,shininess:120,reflectivity:.085,coat:race?1:2},ARC,kind||'racer'), glass=shiny({color:0x0d1217,specular:0xffffff,shininess:140,reflectivity:.07,coat:3,transparent:true,depthWrite:false,opacity:CP?.30:.22},false);
    var inside=new THREE.MeshPhongMaterial({vertexColors:true,side:THREE.DoubleSide,specular:0x2a2a2a,shininess:26,emissive:0x15171a}),inglow=hhGlow(new THREE.MeshBasicMaterial({vertexColors:true}),.55),lining=new THREE.MeshLambertMaterial({color:0x4a4e56,side:THREE.BackSide,emissive:0x1c1e22});
    var trim=shiny({vertexColors:true,side:THREE.DoubleSide,specular:0x555555,shininess:40,reflectivity:.05},false), rim=shiny({vertexColors:true,side:THREE.DoubleSide,specular:0x999999,shininess:70,reflectivity:.06},false);
    var lamps=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,transparent:true});
    [trim,lamps].forEach(function(m){ m.polygonOffset=true; m.polygonOffsetFactor=-4; m.polygonOffsetUnits=-6; });   // vents, lines and lamps stay on top of the wraps
    function add(geo,m){ var o=new THREE.Mesh(geo,m); old.add(o); if(LT)ins.push(o); return o; }
    if(LT)g.add(old);
    add(S.top,paint); add(S.right,paint); add(S.left,paint); add(S.nose,paint); add(S.tail,paint); add(S.roof,paint); add(S.paint,paint); add(S.inside,inside); add(S.inglow,inglow); var lin=add(S.roof,lining); var gOut=add(S.glass,glass); gOut.renderOrder=3; var gIn=add(S.glass,hhPane(S.win)),seal=add(S.seal,inside),door=add(S.door,inside); gIn.renderOrder=5; gIn.visible=seal.visible=door.visible=false; add(S.trim,trim); add(S.solid,rim); var lit=add(S.lights,lamps);
    var stripes=[]; if(S.stripe){ var sp=add(S.stripe,trim); sp.renderOrder=1; stripes.push(sp); }
    var wheels=[]; (RL?[[-.556,AY],[.556,AY],[-.560,-AY],[.560,-AY]]:HY?[[-.548,AY],[.548,AY],[-.566,-AY],[.566,-AY]]:MG?[[-.535,AY],[.535,AY],[-.545,-AY],[.545,-AY]]:HV?[[-.560,AY],[.560,AY],[-.565,-AY],[.565,-AY]]:CP?[[-.540,AY],[.540,AY],[-.550,-AY],[.550,-AY]]:[[-.522,AY],[.522,AY],[-.535,-AY],[.535,-AY]]).forEach(function(p){ if(LT)return; var w=add(S.wheel,rim); w.position.set(p[0],p[1],RL?LARCH.z:MG?MARCH.z:HV?HARCH.z:AZ); if((MG||HY)&&p[1]<0)w.scale.x=1.18; wheels.push(w); });
    /* driver, steering wheel and live gauges */
    (function(){ var D=S.drv,V=THREE.Vector3,Y=new V(0,1,0),tiltG=new THREE.Group(),sw=new THREE.Mesh(S.dWheel,inside); tiltG.position.set(D.wheel[0],D.wheel[1],D.wheel[2]); tiltG.rotation.x=D.tilt; tiltG.add(sw); old.add(tiltG); ins.push(tiltG);
      var nIn=ins.length,dB=add(S.dBody,inside); var head=add(S.dHead,inside); head.position.set(D.head[0],D.head[1],D.head[2]); head.scale.setScalar(D.sc); head.rotation.order='ZXY';
      var arms=[-1,1].map(function(s){ return {s:s,u:add(S.dArm,inside),f:add(S.dFore,inside)}; }),gm=hhDash.mesh(); gm.position.set(D.dash[0],D.dash[1],D.dash[2]); gm.rotation.x=PI2-.22; old.add(gm); g.userData.mirror=hhDash.mirror(old,D.mir);
      var A=new V(),H=new V(),d=new V(),p=new V(),E=new V(),rh=add(S.dHand,inside),lh=add(S.dHandL,inside),RZ=new THREE.Matrix4(),stick=add(S.dStick,inside),QW=new THREE.Quaternion(),QK=new THREE.Quaternion(),M4=new THREE.Matrix4(),K=new V(),X1=new V(),Y1=new V(),Z1=new V(),ONE=new V(1,1,1); stick.position.set(D.stick[0],D.stick[1],D.stick[2]); if(LT){ ins.length=nIn; ins.push(stick,gm,g.userData.mirror); }
      function place(m,a,b,L){ m.position.copy(a); d.copy(b).sub(a); var l=d.length(); m.quaternion.setFromUnitVectors(Y,d.multiplyScalar(1/l)); m.scale.set(1,l/L,1); }
      /* gx, gy = where the gear stick is (left-right, front-back), reach = 0 hand on the wheel ... 1 hand on the gear knob */
      /* a hand on the rim: s = 1 right, -1 left */
      function grip(m,s){ var t=sw.rotation.z,g=hhGrip(t,s),a=(s>0?D.ha:Math.PI-D.ha)+g[0],r=D.hr; if(HY){ var q=a-t; r=.097*Math.pow(Math.pow(Math.abs(Math.cos(q)),2.6)+Math.pow(Math.abs(Math.sin(q))*1.37,2.6),-1/2.6); } r+=g[1]*.013; M4.copy(tiltG.matrix).multiply(RZ.makeRotationZ(g[0])); H.set(Math.cos(a-g[0])*r,Math.sin(a-g[0])*r,g[1]*.024).applyMatrix4(M4); m.position.copy(H); m.quaternion.setFromRotationMatrix(M4); QW.copy(m.quaternion); m.updateMatrix(); }
      function hand(gx,gy,reach){ stick.rotation.set(-gy*.034/D.knob[2],gx*.0285/D.knob[2],0); stick.updateMatrix(); grip(lh,-1); grip(rh,1);
        if(reach>0){ var e=reach*reach*(3-2*reach); K.set(D.knob[0],D.knob[1],D.knob[2]).applyMatrix4(stick.matrix); Z1.set(D.x+D.sh[0],D.sh[1],D.sh[2]).sub(K).normalize(); Y1.set(-1,0,0).addScaledVector(Z1,Z1.x).normalize(); X1.crossVectors(Y1,Z1); M4.makeBasis(X1,Y1,Z1); QK.setFromRotationMatrix(M4); K.addScaledVector(Z1,.004); K.z+=.012*D.sc; rh.position.lerp(K,e); rh.position.z+=Math.sin(Math.PI*e)*.030; rh.position.y-=Math.sin(Math.PI*e)*.022; rh.quaternion.slerp(QK,e); } rh.updateMatrix(); }
      function set(st,yaw,pitch,gx,gy,reach){ sw.rotation.z=-st; tiltG.updateMatrix(); sw.updateMatrix(); hand(gx||0,gy||0,reach||0); head.rotation.z=yaw||0; head.rotation.x=pitch||0;
        arms.forEach(function(q){ H.set(q.s*.021*D.sc,-.022*D.sc,.050*D.sc).applyMatrix4(q.s>0?rh.matrix:lh.matrix); A.set(D.x+q.s*D.sh[0],D.sh[1],D.sh[2]);
          var L=D.len,dist=A.distanceTo(H),l=Math.max(L,dist*.515); d.copy(H).sub(A).normalize(); p.set(q.s*.75,-.1,-.8); p.addScaledVector(d,-p.dot(d)).normalize(); E.copy(A).lerp(H,.5).addScaledVector(p,Math.sqrt(Math.max(0,l*l-dist*dist/4))); place(q.u,A,E.clone(),L); place(q.f,E,H,L); }); }
      set(0,0,0); g.userData.drv={show:function(v){ [dB,head,rh,lh].forEach(function(m){ m.visible=v; }); arms.forEach(function(q){ q.u.visible=q.f.visible=v; }); },set:set,head:head,info:D,arms:arms,wheel:sw,hand:rh,stick:stick}; })();
    g.userData.liteMat=null; if(LT)(function(){ /* the realistic car. from inside you still see the old one, with its own dashboard */
      var C=LT.C,lp=shiny({color:color,specular:0x9a9a9a,shininess:120,reflectivity:.085,coat:race?1:2,side:THREE.DoubleSide},false),me=shiny({vertexColors:true,side:THREE.DoubleSide,specular:0xffffff,shininess:150,reflectivity:.42},false),tr2=shiny({vertexColors:true,side:THREE.DoubleSide,specular:0x666666,shininess:60,reflectivity:.05},false),red=new THREE.MeshPhongMaterial({color:0x8a0c10,specular:0xffffff,shininess:120,transparent:true,opacity:.55,depthWrite:false,side:THREE.DoubleSide}),gl2=shiny({color:0x0a0e12,specular:0xffffff,shininess:140,reflectivity:.10,coat:3,transparent:true,depthWrite:false,opacity:.36,side:THREE.DoubleSide},false),la2=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,transparent:true}); hhGlow(la2,.8); lp.color=paint.color;
      function put(k,m,o){ if(!LT[k])return; var q=new THREE.Mesh(LT[k],m); q.renderOrder=o||0; g.add(q); outs.push(q); return q; } put('P',lp); put('T',tr2); put('M',me); put('I',inside); put('L',la2); put('R',red,2); put('G',gl2,3); g.userData.liteMat=lp;
      [[-1,C.front],[1,C.front],[-1,C.back],[1,C.back]].forEach(function(p){ var q=p[1],n=p[0]<0?'l':'r',w=new THREE.Mesh(LT['Y'+n],tr2); w.add(new THREE.Mesh(LT['W'+n],me)); w.position.set(p[0]*q[1]*C.KX,q[0]*C.KY,q[2]*C.KY); w.scale.set(q[4],q[3],q[3]); g.add(w); wheels.push(w); }); })();
    var sh=add(new THREE.PlaneGeometry(HV?1.95:1.75,HV?3.2:3.0),new THREE.MeshBasicMaterial({map:softShadow(),transparent:true,depthWrite:false})); sh.position.z=.012; if(LT){ ins.pop(); g.add(sh); } sh.layers.set(2); hhGlow(lamps,.8);
    var u=g.userData; u.sculpt=true; u.bodyMat=paint; u.noseMat=new THREE.MeshBasicMaterial(); u.roofMat=new THREE.MeshBasicMaterial(); u.stripes=stripes; u.wheels=wheels; u.open=function(on){ var k=!on?0:MG?.30:HY?.24:CP||HV?0:RL?.10:.30,z=MG?.640:HY?.530:.555; [lin,gIn,seal].forEach(function(o){ o.scale.z=1+k; o.position.z=-z*k; }); gIn.visible=seal.visible=door.visible=!!on; gOut.visible=!on; lit.visible=!on;      // from inside, lamps must not shine through the roof
      trim.side=on?THREE.FrontSide:THREE.DoubleSide; if(LT)view(on); };
    /* on = you look out of the car. outside the old driver sits in the new car, a bit smaller */
    function view(on){ var k=LT.C.drv.k,a=LT.C.drv.at,w=S.drv.wheel; isIn=!!on; outs.forEach(function(o){ o.visible=!on; }); ins.forEach(function(o){ o.visible=!!on&&(o!==gOut); }); g.children.forEach(function(o){ if(o.userData.wrapDeco)o.visible=o.userData.inn===isIn; }); if(on){ old.scale.setScalar(1); old.position.set(0,0,0); lit.visible=false; } else{ old.scale.setScalar(k); old.position.set(a[0]-w[0]*k,a[1]-w[1]*k,a[2]-w[2]*k); } } var isIn=false; if(LT)view(false);      // from inside, low cars get a taller windscreen so you can see the road
    u.dims=RL?{front:{z:.56},lampX:.23,lampY:1.32}:HY?{front:{z:.40},lampX:.45,lampY:1.08}:MG?{front:{z:.452},lampX:.33,lampY:1.24}:HV?{front:{z:.64},lampX:.375,lampY:1.26}:CP?{front:{z:.49},lampX:.45,lampY:1.10}:{front:{z:.45},lampX:.43,lampY:1.10};
    if(LT)u.dims={front:{z:.355},lampX:.39,lampY:1.12};
    u.skin=function(list){                                   // car wraps follow the curved body
      var W0=WRAP[WK]||WRAP.flame,art=wrapArt(WRAP[WK]?WK:'flame'),o={color:race?0xa8a8a8:0xffffff,map:art.map,specular:0x9a9a9a,shininess:120,reflectivity:W0.refl};
      if(art.glow){ o.emissive=0xffffff; o.emissiveMap=art.glow; o.emissiveIntensity=WK==='flame'?.55:.85; }
      var m=shiny(o,ARC); m.polygonOffset=true; m.polygonOffsetFactor=-1; m.polygonOffsetUnits=-2; paint.color.setHex(W0.base); stripes.forEach(function(x){ x.visible=false; });      // wraps cover the racing stripes
      [S.skin,S.roofSkin].forEach(function(q){ var w=new THREE.Mesh(q,m); w.userData.wrapDeco=true; w.renderOrder=1; if(LT){ w.userData.inn=true; w.visible=isIn; } g.add(w); if(list)list.push(w); });
      if(LT){ delete o.coat; o.coat=race?1:2; o.side=THREE.DoubleSide; var m2=shiny(o,false),w2; m2.polygonOffset=true; m2.polygonOffsetFactor=-1; m2.polygonOffsetUnits=-2; w2=new THREE.Mesh(LT.P,m2); w2.userData.wrapDeco=true; w2.userData.inn=false; w2.visible=!isIn; w2.renderOrder=1; g.add(w2); if(list)list.push(w2); }
    };
    return g;
  }
