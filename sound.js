(function(){
  /* ================= REAL CAR SOUND =================
     Every cylinder fires on its own, the bangs run through an exhaust pipe and a muffler, and air, road and wind are added.
     Each car has its own engine: number of cylinders, firing order, pipe length and rev range. */
  var CAR={ // off: when each cylinder fires (0..1 of a full cycle), bank: which exhaust pipe
    pickup:{n:6,idle:1120,red:6300,cruise:3300,pipe:[.0046,.0051],fb:.46,low:1,mid:.75,high:.40,air:.42,uneven:.05,bank:[0,1,0,1,0,1],vol:1},
    coupe:{n:6,idle:1150,red:7300,cruise:3700,pipe:[.0037,.0037],fb:.44,low:.75,mid:.95,high:.55,air:.46,uneven:.03,bank:[0,0,0,1,1,1],vol:.95},
    rally:{n:4,idle:1450,red:6900,cruise:3500,pipe:[.0040,.0057],fb:.46,low:.95,mid:.95,high:.45,air:.58,uneven:.07,bank:[0,0,1,1],vol:1},
    muscle:{n:8,idle:900,red:5800,cruise:2700,pipe:[.0062,.0070],fb:.50,low:1.35,mid:.65,high:.30,air:.34,uneven:.08,bank:[0,1,1,0,1,0,0,1],vol:1.08},
    hyper:{n:10,idle:1100,red:8300,cruise:4000,pipe:[.0029,.0033],fb:.42,low:.6,mid:1,high:.62,air:.46,uneven:.02,bank:[0,1,0,1,0,1,0,1,0,1],vol:.9},
    hauler:{n:6,idle:760,red:2700,cruise:1500,pipe:[.0085,.0085],fb:.42,low:1.25,mid:.8,high:.36,air:.62,uneven:.05,bank:[0,0,0,0,0,0],vol:1.1,diesel:1},
    /* MOTORBIKES, one engine for each of the 7 bikes. at = when each cylinder fires, if not evenly: that makes the beat of a V-twin. len = length of one bang */
    b0:{n:4,idle:1400,red:13200,pipe:[.0025,.0025],fb:.42,low:.40,mid:.90,high:.85,air:.34,uneven:.02,bank:[0,0,0,0],vol:.84,bike:1},                                    // four cylinders: high scream
    b1:{n:4,idle:1300,red:11800,pipe:[.0031,.0037],fb:.46,low:.85,mid:1.05,high:.50,air:.36,uneven:.03,bank:[0,1,0,1],at:[0,.375,.625,.75],vol:.90,bike:1},              // uneven four: deep growl
    b2:{n:3,idle:1250,red:11000,pipe:[.0036,.0036],fb:.48,low:.60,mid:1.25,high:.55,air:.48,uneven:.03,bank:[0,0,0],vol:.90,bike:1},                                     // three cylinders: howl
    b3:{n:2,idle:1250,red:9800,pipe:[.0044,.0030],fb:.46,low:.85,mid:1.30,high:.62,air:.28,uneven:.05,bank:[0,1],at:[0,.375],len:.0075,vol:1.30,bike:1},                  // race V-twin: hard, dry bangs
    b4:{n:2,idle:820,red:5600,pipe:[.0056,.0060],fb:.46,low:1.0,mid:1.25,high:.34,air:.16,uneven:.07,bank:[0,1],at:[0,.4375],len:.011,vol:1.85,bike:1},                  // cruiser with good mufflers: soft potato, potato
    b5:{n:2,idle:660,red:4300,pipe:[.0102,.0118],fb:.58,low:1.75,mid:.55,high:.75,air:.16,uneven:.15,bank:[0,1],at:[0,.4375],len:.010,vol:1.50,bike:1,pops:1},           // big cruiser with open pipes: deep, loud, and it cracks
    b6:{n:1,idle:1750,red:9200,pipe:[.0019,.0019],fb:.34,low:.35,mid:1.20,high:.80,air:.40,uneven:.05,bank:[0],len:.0050,vol:.98,bike:1,cvt:1}                           // scooter: one small cylinder, no gears
  };
  /* GEARBOX: one model for the sound, the RPM gauge and the dashboard. The engine is tied to the wheels, so each shift drops the revs
     by the real ratio: half from 1st to 2nd, only one sixth from 5th to 6th. frac: 0 = idle, 1 = red line */
  window.hhBox={cvt:false,g:0,frac:0,load:0,top:0,n:0,dir:0,cut:0,reset:function(){ this.g=0; this.frac=0; this.load=0; this.top=0; this.cut=0; },
    tick:function(dt,v,thr,boost,slip){ var g=Math.min(5,Math.floor(v*6+1e-6)),w,B=this; if(B.cvt)B.g=g; if(g!==B.g){ B.dir=g>B.g?1:-1; B.g=g; B.n++; B.cut=B.dir>0?.15:.10; } B.cut=Math.max(0,B.cut-dt);
      w=v*6/(g+1)*.97; if(g===0)w=Math.max(w,thr?.40:v<.05?0:.12); if(boost)w=Math.min(1.05,w+.06); if(slip)w=Math.min(1,w+.22); /* scooter: the belt keeps the engine at one speed, the scooter catches up */ if(B.cvt)w=thr?.60+.36*v:v<.05?0:.16+.52*v;
      B.frac+=(w-B.frac)*Math.min(1,dt*(B.cut>0?17:w>B.frac?13:10)); var l=B.cut>0?(B.dir>0?.05:.55):thr?1:v<.05?.22:.10; B.load+=(l-B.load)*Math.min(1,dt*(B.cut>0?38:16)); B.top+=((v>.93&&thr?1:0)-B.top)*Math.min(1,dt*(v>.93&&thr?.55:3)); return B; }};
  var SR=32000,STEPS=[0,.2,.42,.68,1],store={};
  function rand(seed){ var s=seed; return function(){ s=(s*16807)%2147483647; return s/2147483647; }; }
  function peak(f,q){ var w=2*Math.PI*f/SR,a=Math.sin(w)/(2*q),b0=a,a0=1+a,a1=-2*Math.cos(w),a2=1-a,x1=0,x2=0,y1=0,y2=0; return function(x){ var y=(b0*x-b0*x2-a1*y1-a2*y2)/a0; x2=x1; x1=x; y2=y1; y1=y; return y; }; }
  function engineLoop(V,rpm,seed){                         // one endless recording of the engine at a fixed speed
    var T=120/rpm,cyc=Math.max(3,Math.ceil(1.5/T)),L=Math.round(cyc*T*SR),A=[new Float32Array(L),new Float32Array(L)],R=rand(seed),N=[],i,c,k;
    for(i=0;i<L;i++)N.push(R()*2-1);
    var gain=[]; for(k=0;k<V.n;k++)gain.push(1+(R()-.5)*V.uneven*3);
    var puff=new Float32Array(L);
    for(c=0;c<cyc;c++)for(k=0;k<V.n;k++){
      var at=(c+(V.at?V.at[k]+(R()-.5)*V.uneven*.10:(k+(R()-.5)*V.uneven*.45)/V.n))*T*SR,g=gain[k]*(1+(R()-.5)*.22),len=Math.min(V.len||.0075,T/V.n*1.25)*SR,up=len*(V.diesel?.07:.13),E=A[V.bank[k]],hiss=(.30+R()*.2)*(V.diesel?1.5:1);
      for(i=0;i<len*2.4;i++){ var j=Math.floor(at+i+L*2)%L,u=i/up,e=u*Math.exp(1-u*.62)*.62,d=Math.exp(-i/(len*.55)); E[j]+=g*(e*d+N[(j*7+k*31)%L]*hiss*d*Math.min(1,u)); puff[j]+=g*d*.7; } }
    var D=[V.pipe[0]*SR|0,V.pipe[1]*SR|0],B=[new Float32Array(D[0]),new Float32Array(D[1])],p=[0,0],l=[0,0],out=new Float32Array(L),dc=0,px=0,
        f1=peak(95,.9),f2=peak(210,1.1),f3=peak(430,1.3),f4=peak(860,1.4),f5=peak(1650,1.3),f6=peak(3100,1.2),air=peak(1250,.6),s=0;
    for(var pass=0;pass<2;pass++)for(i=0;i<L;i++){          // twice: the second time the loop joins without a click
      var x=0; for(k=0;k<2;k++){ var b=B[k][p[k]]; l[k]+=(b-l[k])*.42; var v=A[k][i]-l[k]*V.fb; B[k][p[k]]=v; p[k]=(p[k]+1)%D[k]; x+=v; }
      dc=x-px+.985*dc; px=x; x=dc;
      var y=x*.22+(f1(x)*1.2+f2(x)*1.15)*V.low+(f3(x)*1.0+f4(x)*.85)*V.mid+(f5(x)*.8+f6(x)*.6)*V.high+air(N[i]*(.25+puff[i]*.55))*V.air*.55;
      if(pass)out[i]=y; }
    for(i=0;i<L;i++)s+=out[i]*out[i]; s=Math.sqrt(s/L)||1; for(i=0;i<L;i++)out[i]=Math.tanh(out[i]/s*.55)*.42;   // soft muffler limit
    return out; }
  function noiseLoop(ctx){ var L=SR*3|0,b=ctx.createBuffer(1,L,SR),d=b.getChannelData(0),R=rand(77),i,a0=0,a1=0,a2=0; for(var q=0;q<2;q++){ R=rand(77); for(i=0;i<L;i++){ var w=R()*2-1; a0=.997*a0+w*.05; a1=.96*a1+w*.17; a2=.6*a2+w*.5; d[i]=(a0+a1+a2)*.28; } } return b; }
  function bufs(ctx,id){ var S=store[id]||(store[id]=[]); return {ready:S.length>=STEPS.length,step:function(){ var V=CAR[id],k=S.length; if(k<STEPS.length){ var rpm=V.idle*Math.pow(V.red/V.idle,STEPS[k]); S.push({rpm:rpm,data:engineLoop(V,rpm,911+k*53)}); } return S.length>=STEPS.length; }}; }

  function Engine(ctx,dest){
    var out=ctx.createGain(),muf=ctx.createBiquadFilter(),body=ctx.createBiquadFilter(),cut=ctx.createBiquadFilter(); out.gain.value=0; cut.type='highpass'; cut.frequency.value=55; cut.Q.value=.6; muf.type='lowpass'; muf.Q.value=.5; muf.frequency.value=1200; body.type='peaking'; body.frequency.value=330; body.Q.value=.8; body.gain.value=3;
    muf.connect(body); body.connect(cut); cut.connect(out); out.connect(dest);
    var nz=ctx.createBufferSource(); nz.buffer=noiseLoop(ctx); nz.loop=true; nz.start();
    function band(type,f,q){ var a=ctx.createBiquadFilter(),g=ctx.createGain(); a.type=type; a.frequency.value=f; a.Q.value=q; g.gain.value=0; nz.connect(a); a.connect(g); g.connect(dest); return {f:a.frequency,g:g.gain}; }
    var road=band('lowpass',420,.4),wind=band('bandpass',1100,.9),turbo=band('bandpass',2600,3.5),L=[],car=null,rpm=900,load=0,cruise=0,boost=0,calm=0;
    function use(id){ L.forEach(function(q){ q.g.gain.setTargetAtTime(0,ctx.currentTime,.05); try{ q.s.stop(ctx.currentTime+.4); }catch(e){} }); L=store[id].map(function(q){ var b=ctx.createBuffer(1,q.data.length,SR),s=ctx.createBufferSource(),g=ctx.createGain(); b.getChannelData(0).set(q.data); s.buffer=b; s.loop=true; g.gain.value=0; s.connect(g); g.connect(muf); s.start(ctx.currentTime); return {s:s,g:g,rpm:q.rpm}; }); car=id; }
    this.car=function(){ return car; };
    var seen=null,scr=ctx.createBiquadFilter(),clutch=ctx.createGain(); scr.type='peaking'; scr.Q.value=1.1; scr.gain.value=0; scr.frequency.value=1000; var shine=ctx.createBiquadFilter(); shine.type='highshelf'; shine.frequency.value=1500; shine.gain.value=0; muf.disconnect(); muf.connect(scr); scr.connect(shine); shine.connect(body); cut.disconnect(); cut.connect(clutch); clutch.connect(out);
    this.set=function(t,dt,o){                               // o: id, on, box (the gearbox), v (0..1 speed), boost, duck
      if(!store[o.id]||store[o.id].length<STEPS.length)return; if(car!==o.id)use(o.id); var V=CAR[car],B=o.box,k=.028,i,a=0;
      /* a shift: the power is cut for a moment, the gear goes in, and the engine bites again */
      if(seen!==null&&B.n!==seen&&o.on){ var c=clutch.gain; c.cancelScheduledValues(t); if(B.dir>0){ c.setTargetAtTime(.30,t,.012); c.setTargetAtTime(1.16,t+.125,.022); c.setTargetAtTime(1,t+.24,.09); } else { c.setTargetAtTime(.62,t,.012); c.setTargetAtTime(1.10,t+.06,.02); c.setTargetAtTime(1,t+.16,.07); } if(o.shiftSound)o.shiftSound(t,B.dir,car,V); } seen=B.n;
      boost+=((o.boost?1:0)-boost)*Math.min(1,dt*4); rpm=V.idle+(V.red-V.idle)*B.frac; rpm*=1+.004*Math.sin(t*23)+.003*Math.sin(t*37.7); load=B.load; var r=Math.max(0,B.frac),ld=load,top=B.top,hi=Math.max(0,Math.min(1,(r-.74)/.22))*Math.max(.25,ld);      // hi = the scream
      while(a<L.length-2&&rpm>L[a+1].rpm)a++; var m=Math.max(0,Math.min(1,Math.log(rpm/L[a].rpm)/Math.log(L[a+1].rpm/L[a].rpm))); m=Math.max(0,Math.min(1,(m-.25)/.5));
      for(i=0;i<L.length;i++){ L[i].s.playbackRate.setTargetAtTime(rpm/L[i].rpm,t,k); L[i].g.gain.setTargetAtTime(i===a?Math.cos(m*Math.PI/2):i===a+1?Math.sin(m*Math.PI/2):0,t,k); }
      var fire=rpm/60*V.n/2; scr.frequency.setTargetAtTime(Math.min(3200,Math.max(500,fire*(V.diesel?4:3))),t,.05); scr.gain.setTargetAtTime(hi*(V.diesel?6:V.n>8?6:10)*(1-.25*top),t,.08); shine.gain.setTargetAtTime(3*r+hi*(V.diesel?4:V.n>8?4:8)*(1-.35*top),t,.08);
      muf.frequency.setTargetAtTime(520+ld*1700+r*(600+1500*ld)+hi*(V.diesel?300:1500)*(1-.45*top),t,.05);
      var on=o.on?1:0,vol=(.24+.50*ld+.12*r)*V.vol*.98*(o.duck?.45:1)*(1-(V.n>8?.22:.10)*hi)*(1-.24*top); out.gain.setTargetAtTime(on*vol,t,.05); cut.frequency.setTargetAtTime(55+75*r+(V.diesel?70:150)*hi,t,.06); body.gain.setTargetAtTime(3.5-2*r-4*hi,t,.08);
      road.g.setTargetAtTime(on*(V.bike?.07:.13)*o.v*(1-.5*hi),t,.12); road.f.setTargetAtTime(200+420*o.v,t,.12); wind.g.setTargetAtTime(on*((V.bike?.16:.22)*o.v*o.v+.26*boost),t,.15); wind.f.setTargetAtTime(600+900*o.v+500*boost,t,.15); turbo.g.setTargetAtTime(on*((car==='rally'||car==='coupe'?.16:.06)*ld*r+.20*boost),t,.1); turbo.f.setTargetAtTime(1700+2300*r,t,.1);
    }; }

  /* ---------- one-time sounds: bump, slip, crash ---------- */
  var white=null;
  function hitSound(ctx,dest,t,kind,car){
    if(!white||white.sampleRate!==ctx.sampleRate){ white=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate); var D=white.getChannelData(0),R=rand(5),i; for(i=0;i<D.length;i++)D[i]=R()*2-1; }
    function env(at,a,len,up){ var g=ctx.createGain(); g.gain.setValueAtTime(.0001,at); g.gain.linearRampToValueAtTime(a,at+(up||.003)); g.gain.exponentialRampToValueAtTime(.0006,at+len); g.connect(dest); return g; }
    function hiss(at,a,len,type,f0,f1,q,up){ var n=ctx.createBufferSource(),f=ctx.createBiquadFilter(); n.buffer=white; n.loop=true; f.type=type; f.Q.value=q||.7; f.frequency.setValueAtTime(f0,at); f.frequency.exponentialRampToValueAtTime(f1,at+len); n.connect(f); f.connect(env(at,a,len,up)); n.start(at,(at*7.3)%1.5); n.stop(at+len+.02); }
    function ring(at,a,len,f0,f1,type){ var o=ctx.createOscillator(); o.type=type||'sine'; o.frequency.setValueAtTime(f0,at); o.frequency.exponentialRampToValueAtTime(f1||f0,at+len*.8); o.connect(env(at,a,len)); o.start(at); o.stop(at+len+.02); }
    function thump(at,a){ ring(at,a*.95,.17,240,75); hiss(at,a*2.1,.10,'lowpass',2600,420); hiss(at,a*2.6,.05,'bandpass',1500,900,.7); [387,641,1013].forEach(function(f,i){ ring(at+.004,a*[.34,.24,.15][i],.13-i*.025,f,f*.97,'triangle'); }); [.055,.095,.13].forEach(function(d,i){ hiss(at+d,a*(.95-i*.24),.034,'bandpass',2100+i*300,1700,1.6); }); }
    if(kind==='hole'){ thump(t,.62); thump(t+.075,.36); thump(t+.45,.60); thump(t+.69,.26); for(var i=0;i<9;i++)hiss(t+.10+i*.045+((i*37)%10)*.003,(.30-.02*i),.024,'highpass',3200+((i*53)%9)*260,3000,.9); }
    else if(kind==='oil'){ hiss(t,.75,.20,'lowpass',2600,420,.8); hiss(t+.03,.30,.16,'bandpass',900,2300,2);
      // tyres sliding: rubber that sticks and slips very fast, plus hiss
      var len=.92,o1=ctx.createOscillator(),o2=ctx.createOscillator(),lfo=ctx.createOscillator(),lg=ctx.createGain(),sh=ctx.createWaveShaper(),bp=ctx.createBiquadFilter(),jit=ctx.createBufferSource(),jf=ctx.createBiquadFilter(),jg=ctx.createGain(),C=new Float32Array(257); for(i=0;i<257;i++)C[i]=Math.tanh((i-128)/128*2.4); sh.curve=C; o1.type=o2.type='triangle';
      [[o1,1],[o2,1.187]].forEach(function(q){ var f=q[0].frequency; f.setValueAtTime(820*q[1],t+.06); f.linearRampToValueAtTime(1090*q[1],t+.24); f.linearRampToValueAtTime(980*q[1],t+.6); f.exponentialRampToValueAtTime(690*q[1],t+len); q[0].connect(sh); });
      jit.buffer=white; jit.loop=true; jf.type='lowpass'; jf.frequency.value=95; jg.gain.value=520; jit.connect(jf); jf.connect(jg); jg.connect(o1.frequency); jg.connect(o2.frequency); lfo.frequency.value=17; lg.gain.value=26; lfo.connect(lg); lg.connect(o1.frequency); lg.connect(o2.frequency);
      bp.type='bandpass'; bp.frequency.value=1250; bp.Q.value=.8; sh.connect(bp); var g=ctx.createGain(); g.gain.setValueAtTime(.0001,t+.06); g.gain.linearRampToValueAtTime(.24,t+.16); g.gain.setValueAtTime(.24,t+.5); g.gain.exponentialRampToValueAtTime(.0008,t+len); bp.connect(g); g.connect(dest); [o1,o2,lfo,jit].forEach(function(n){ n.start(t+.06); n.stop(t+len+.02); });
      hiss(t+.08,.34,.82,'bandpass',1700,1150,1.1,.1); hiss(t+.1,.20,.75,'lowpass',520,240,.7,.1); }
    else if(kind==='rail'){ thump(t,.42); hiss(t,.26,.34,'bandpass',2100,1300,2.4); [417,1130,1870].forEach(function(f,i){ ring(t,.20-i*.05,.30-i*.05,f,f*.97,'triangle'); }); }
    else if(kind==='scrape'){ hiss(t,.27,.13,'bandpass',2700,2300,3,.02); hiss(t,.27,.07,'highpass',5200,4800,.8,.02); }
    else if(kind==='nos'){ hiss(t,.42,.10,'highpass',5200,2600,.8); hiss(t+.03,.30,.75,'bandpass',900,4200,.9,.12); ring(t,.26,.30,120,62); }
    else if(kind==='start'){ /* the electric starter turns the engine: rr-rr-rr */ for(i=0;i<5;i++){ ring(t+i*.085,.16,.080,95+i*6,70); hiss(t+i*.085,.20,.070,'bandpass',900+i*70,620,1.6); ring(t+i*.085,.05,.078,620+i*25,540,'sawtooth'); } hiss(t+.43,.34,.10,'lowpass',1500,260,.8); ring(t+.43,.34,.13,130,60); }
    else if(kind==='up'||kind==='down'){ var up=kind==='up',q=up?1:.62;
      if(up)hiss(t+.004,.34,.085,'lowpass',1100,190,.8);                                                                     // exhaust pop when the power is cut
      ring(t+.055,.34*q,.085,175,82); hiss(t+.055,.40*q,.038,'bandpass',1500,850,1.1); ring(t+.057,.055*q,.09,690,650,'triangle');      // the gear goes in: clunk
      hiss(t+.108,.26*q,.022,'bandpass',2700,2100,1.5); ring(t+.108,.16*q,.05,260,150);                                       // and clicks into place
      if(up&&(car==='rally'||car==='coupe')){ hiss(t+.02,.24,.26,'bandpass',3600,1250,1.3,.02); }                          // turbo blows off its air
      if(!up||car==='muscle'||car==='hyper'||car==='b1'||car==='b5'){ var s0=Math.floor(t*50); for(i=0;i<(up?2:4);i++){ var h=((s0*7+i*13)%10)/10; hiss(t+.13+i*.062+h*.03,.17+.10*h,.045,'bandpass',620+h*420,300,.9); } } }      // small bangs from the exhaust
    else if(kind==='bottle'){ hiss(t,.16,.16,'highpass',4200,6000,.8); [660,990,1320].forEach(function(f,i){ ring(t+i*.055,.15,.20,f,f,'triangle'); }); }
    else if(kind==='close'){ hiss(t,.30,.26,'bandpass',2400,600,1.1,.05); ring(t+.02,.10,.16,880,1320,'triangle'); }
    else{ hiss(t,.9,.16,'lowpass',4200,500); hiss(t,.75,.75,'lowpass',1400,170,.7); ring(t,.55,.30,190,60); [331,527,803,1289].forEach(function(f,i){ ring(t+.01+i*.013,.12-.02*i,.34-i*.04,f,f*.93,'triangle'); }); [.07,.15,.21,.33].forEach(function(d,i){ hiss(t+d,.55-.11*i,.11,'bandpass',1500-i*180,700,1); }); for(i=0;i<22;i++){ var at=t+.05+Math.pow((((i*61)%22)+Math.sin(i*5.3)*.45+.5)/22,1.6)*.9; hiss(at,.13*(1-(at-t)*.7),.05,'bandpass',4200+((i*47)%11)*330,3800,9); } }
  }

  /* ---------- play it ---------- */
  var ac=null,bus=null,eng=null,last=0,duckTill=0,slipTill=0;
  function sideOn(){ return !document.hidden&&(typeof soundEnabled==='undefined'||soundEnabled); }
  function init(){ if(ac){ if(ac.state==='suspended')ac.resume(); return; }
    try{ var AC=window.AudioContext||window.webkitAudioContext; if(!AC)return; ac=new AC(); bus=ac.createDynamicsCompressor(); bus.threshold.value=-9; bus.knee.value=8; bus.ratio.value=5; bus.attack.value=.004; bus.release.value=.16; bus.connect(ac.destination); eng=new Engine(ac,bus); last=ac.currentTime; }catch(e){ ac=null; } }
  ['pointerdown','keydown','touchstart'].forEach(function(t){ addEventListener(t,init,{passive:true,capture:true}); });
  window.hhPlayHit=function(kind){ if(!sideOn())return; init(); if(!ac)return; try{ if(kind==='hole'||kind==='oil'){ duckTill=ac.currentTime+.8; if(kind==='oil')slipTill=ac.currentTime+.8; } hitSound(ac,bus,ac.currentTime+.005,kind); }catch(e){} };
  setInterval(function(){ if(!ac)return; var me=window.hhRide&&hhRide()?hhMe():null,bk=me&&me.userData.bike,id=bk?'b'+bk.v:(typeof carType!=='undefined'&&CAR[carType])?carType:'pickup',b=bufs(ac,id); if(!b.ready){ b.step(); return; } var t=ac.currentTime,dt=Math.max(0,Math.min(.2,t-last)); last=t; hhBox.cvt=!!CAR[id].cvt;
    eng.set(t,dt,{id:id,on:!!running&&!paused&&sideOn()&&!(window.hhFoot&&hhFoot()),box:hhBox,v:vfrac,boost:boostT>0,duck:t<duckTill,shiftSound:function(at,dir,car){ hitSound(ac,bus,at,dir>0?'up':'down',car); }}); },40);
  window.hhSoundLab={get now(){ return eng&&eng.car(); },get ctx(){ return ac; },CAR:CAR,Engine:Engine,hit:hitSound,make:function(id){ var b=bufs(null,id); while(!b.step()); }};
})();
