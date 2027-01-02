<!-- DRIVING: smooth steering, turning wheel, driver, and the view from inside the car -->
<style>
#hhView{position:fixed;z-index:95;display:none;place-items:center;width:46px;height:46px;padding:0;border:0;border-radius:50%;background:rgba(12,16,30,.62);color:#fff;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#hhView svg{width:26px;height:26px;pointer-events:none}#hhView.in{background:#ff8a1e;color:#1c1206}#hhView:focus-visible{outline:2px solid #fff;outline-offset:2px}
</style>
<button id="hhView" type="button" aria-label="Change view"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button>
<script>
(function(){
 var T=THREE,vx=0,turn=0,wh=0,wv=0,tw=0,tv=0,look=0,time=0,V=new T.Vector3(),Q=new T.Quaternion(),q2=new T.Quaternion(),E=new T.Euler(),btn=document.getElementById('hhView'),inside=store.get('hhView','out')==='in',drag=0;
 function clamp(v,a){ return Math.max(-a,Math.min(a,v)); }
 /* REAL STEERING: there are no lanes for your car. hold left or right and the WHOLE car glides sideways, front and back together, with only a small turn of the nose (like highway racing games).
    let go and the wheel comes back and the car drives straight on, wherever it is. a short tap is a small correction.
    1 pivot: the car turns around the middle between front and back wheels.   2 first move (vx = lateralVelocity, smooth), then rotate. rotation never moves the car.
    3 yaw = lateralVelocity / maxLateralSpeed * MAXYAW, so it goes back to 0 by itself.   4 the body leans to the outside, the wheels stay flat on the road.
    5 near the guard rail the sideways speed gets softer, and a touch pushes the car back a little.
    st = steering wheel -1..1, A = maxLateralSpeed, EDGE = where the guard rail is */
 var MAXYAW=12.5*Math.PI/180,MAXROLL=5.5*Math.PI/180,push=0;
 function flat(a){ var i,c=player.children; for(i=0;i<c.length;i++){ var w=c[i],W=(player.userData.wheels||[]).indexOf(w)>=0; if(!W&&!(w.isMesh&&(w.userData.p0||w.position.z>.004&&w.position.z<.03&&w.position.x===0)))continue; var p=w.userData.p0||(w.userData.p0=w.position.clone()); w.rotation.order='ZYX'; w.rotation.y=-a; w.position.set(p.x*Math.cos(a)-p.z*Math.sin(a),p.y,p.z*Math.cos(a)+p.x*Math.sin(a)); } }
 var tip=store.get('hhSteerTip','')?-1:0,st=0,EDGE=5.88,keyL=0,keyR=0,btnD=0,dragOn=false,scr=0,seq=0;
 window.hhTurnIn=function(){ return dragOn?drag:btnD||(keyL&&keyR?(keyL>keyR?-1:1):keyL?-1:keyR?1:0); };
 window.hhSteer=function(dt){ var P=player.position,ice=window.hhSeason&&hhSeason.get()==='snow',h=handlingLevel+carStat('handling'),eff=speed*vfrac*SPEEDK*(boostT>0?1.45:1),A=hhSideMax(),
     side=A*(1-Math.exp(-(eff*1.35+1.4)/A)),grip=(ice?8:18)+carStat('handling')*.3+handlingLevel*.5,slip=slipTimer>0,inp=slip?0:hhTurnIn(),left=dt,ax=0,v0;
   push=Math.max(0,push-dt); if(push>0&&inp*P.x>0){ inp=0; grip=3.5; }
   while(left>1e-5){ var q=Math.min(left,.008); left-=q;
     var r=dragOn?14:inp===0?13:inp*st<0?17:8.5+h*.3; st+=clamp(inp-st,r*q);                                                         // the wheel needs time to turn, and comes back by itself
     v0=vx; vx+=((slip?vx*.97:st*side)-vx)*(1-Math.exp(-q*(slip?2:grip))); ax+=(vx-v0)/dt; P.x+=vx*q;
     var s=Math.sign(P.x),room=EDGE-Math.abs(P.x); if(vx*s>2.6+Math.max(0,room)*8)vx=s*(2.6+Math.max(0,room)*8);                       // softer and softer close to the rail
     if(room<0){ P.x=s*EDGE; if(vx*s>0){ rail(s,Math.min(1,vx*s/4.5)); vx=-s*Math.max(.9,vx*s*.42); push=.24; st*=.3; } } }              // touch: a small push back to the road
   if(Math.abs(P.x)>EDGE-.45&&hhTurnIn()*P.x>0)vfrac=Math.max(6/145,vfrac-dt*.20);                                                   // pressing against the rail costs speed
   if(tip>=0){ tip+=dt; if(tip>3.2){ tip=-1; store.set('hhSteerTip','1'); if(typeof hhToast==='function')hhToast('Hold ◀ or ▶ to steer. Let go to drive straight'); } }
   playerX=P.x; playerLane=Math.max(0,Math.min(4,Math.round(P.x/2.5)+2));
   var yaw=clamp(-vx/A*MAXYAW,MAXYAW),roll=clamp(-vx/A*MAXROLL,MAXROLL)*(window.hhInside&&hhInside()?.45:1);
   turn+=(st*.92-turn)*Math.min(1,dt*22);
   if(!(window.hhFxOn&&hhFxOn())){ var o=player.rotation; o.z+=(yaw-o.z)*Math.min(1,dt*16); o.y+=(roll-o.y)*Math.min(1,dt*9); o.x+=((brk?.018:thr?-.010:0)-o.x)*Math.min(1,dt*7); flat(o.y); } else flat(0); };
 function rail(s,k){ vfrac=Math.max(6/145,vfrac*(1-.10*k)); if(window.hhScrape)hhScrape(s,k); }
 window.hhSlip=function(){ var P=player.position,d=Math.abs(vx)>1?Math.sign(vx):Math.random()<.5?-1:1; if(P.x*d>3.2)d=-d; vx=d*Math.max(2.6,Math.min(4.2,Math.abs(vx)))*Math.min(1,.35+vfrac); st=0; slipTimer=.6*(1-Math.min(20,handlingLevel)*.035); playerX=P.x+d; };      // oil: the car slides on, you can not steer for a moment
 /* keys: hold them down. the last one you press wins */
 function side(e){ var c=e.code,k=e.key; return c==='KeyA'||c==='ArrowLeft'||k==='ArrowLeft'||k==='a'||k==='A'?-1:c==='KeyD'||c==='ArrowRight'||k==='ArrowRight'||k==='d'||k==='D'?1:0; }
 addEventListener('keydown',function(e){ var d=side(e); if(!d||e.ctrlKey||e.metaKey||e.altKey)return; if(running&&!paused)e.preventDefault(); if(e.repeat&&(d<0?keyL:keyR))return; if(d<0)keyL=++seq; else keyR=++seq; });
 addEventListener('keyup',function(e){ var d=side(e); if(d<0)keyL=0; else if(d>0)keyR=0; });
 function letGo(){ keyL=keyR=0; btnD=0; bid=null; show(); if(id!==null){ id=null; dragOn=false; drag=0; } } addEventListener('blur',letGo); document.addEventListener('visibilitychange',function(){ if(document.hidden)letGo(); });
 /* the two buttons: hold one. you can also slide your thumb from one to the other without lifting it */
 var BL=document.getElementById('hhSteerLeft'),BR=document.getElementById('hhSteerRight'),bid=null; function show(){ BL.classList.toggle('pressed',btnD<0); BR.classList.toggle('pressed',btnD>0); }
 function where(e){ var a=BL.getBoundingClientRect(),b=BR.getBoundingClientRect(); var x=e.clientX,y=e.clientY; function on(r){ return x>=r.left&&x<=r.right&&y>=r.top-30&&y<=r.bottom+30; } btnD=on(a)?-1:on(b)?1:b.left>=a.right-4?(x<(a.right+b.left)/2?-1:1):btnD; show(); }
 [BL,BR].forEach(function(b){ b.addEventListener('pointerdown',function(e){ e.preventDefault(); e.stopPropagation(); bid=e.pointerId; try{ b.setPointerCapture(bid); }catch(_){} where(e); });
   b.addEventListener('pointermove',function(e){ if(e.pointerId===bid)where(e); }); ['pointerup','pointercancel','lostpointercapture'].forEach(function(t){ b.addEventListener(t,function(e){ if(e.pointerId===bid){ bid=null; btnD=0; show(); } }); });
   b.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation(); }); b.addEventListener('contextmenu',function(e){ e.preventDefault(); }); });
 window.hhSteerReset=function(){ G.now=0; G.x=-1; G.y=1; G.reach=0; G.hold=0; vx=0; st=0; push=0; flat(0); turn=wh=wv=tw=tv=0; look=0; scr=0; if(!dragOn)drag=0; };
 function wheels(a){ var w=player.userData.wheels; if(!w)return; for(var i=0;i<2;i++){ w[i].rotation.order='ZYX'; w[i].rotation.z=window.hhRoam&&hhRoam.on?-clamp(a*.66,.66):-clamp(a*.26,.30); } }
 /* changing gear: the right hand goes to the knob, moves the stick to the new gear (1-3-5 front, 2-4-6 back) and returns to the wheel */
 var G={now:0,x:-1,y:1,reach:0,hold:0}; window.hhGearHand=G; window.hhWheelTurn=function(v){ turn=v; };
 function gears(dt){ var g=Math.min(5,Math.floor(vfrac*6)),tx=(g>>1)-1,ty=g%2?-1:1,m; if(g!==G.now){ G.now=g; G.hold=1; }
   if(G.hold>0){ G.reach=Math.min(1,G.reach+dt/.15); if(G.reach>=1){ m=dt/.055; if(G.x!==tx&&Math.abs(G.y)>.01)G.y-=Math.sign(G.y)*Math.min(Math.abs(G.y),m); else if(G.x!==tx)G.x+=Math.sign(tx-G.x)*Math.min(Math.abs(tx-G.x),m); else if(G.y!==ty)G.y+=Math.sign(ty-G.y)*Math.min(Math.abs(ty-G.y),m); else if(G.hold===1)G.hold=.16; else G.hold=Math.max(0,G.hold-dt); } }
   else G.reach=Math.max(0,G.reach-dt/.20); }
 /* the driver: turns the wheel, looks where he goes, breathes */
 var kmEl=null,opened=null; function drive(dt){ time+=dt; kmEl=document.getElementById('hhKmh');      // ask every time: each car gets a new speedometer
   var D=player.userData.drv; if(!D)return; var on=running&&!paused,fx=window.hhFxOn&&hhFxOn(); if(running&&paused)return;
   /* the steering wheel: hold left or right = one whole turn, 360 degrees. the tires turn with it */
   var wt=on?clamp(turn/.92,1)*Math.PI*2:0,n=Math.max(1,Math.ceil(dt/.008)),hq=dt/n; while(n--){ wv+=((wt-wh)*64-wv*16)*hq; wv=clamp(wv,6); wh+=wv*hq; tv+=((wt-tw)*110-tv*21)*hq; tw+=tv*hq; } var st=on?wh+(fx?Math.sin(time*19)*.9:0)+Math.sin(time*31)*.012*vfrac:Math.sin(time*.5)*.09; look+=(clamp((on?turn:st)*.30,.4)-look)*Math.min(1,dt*7); if(on)gears(dt); if(on&&inside){ hhGlassU.m.value=(hhGlassU.m.value+speed*vfrac*SPEEDK*(boostT>0?1.45:1)*dt/20)%1; hhGlassU.n.value=hhWorld.night?hhWorld.night():0; } D.set(st,-look+(on?0:Math.sin(time*.37)*.25),Math.sin(time*1.7)*.012-(on?G.reach*.05:0),on?G.x:0,on?G.y:0,on?G.reach:0); wheels(on?tw/(Math.PI*2):0);
   D.head.visible=!hhInside()&&!(window.hhFoot&&(hhFoot()||hhRide())); if(on){ var g=Math.min(6,Math.floor(vfrac*6)+1); hhDash.draw(kmEl?(+kmEl.textContent||0):0,vfrac,Math.min(1,.12+.85*hhBox.frac),g); } }
 /* view from outside: low and close behind the car. it glides with the car, leans into turns, and pulls back when you speed up */
 var cx=0,cb=0,cv=0,cr=0; window.hhChase=function(dt){ if(window.hhRoam&&hhRoam.on)return hhRoam.cam(dt); if(running&&paused)dt=0; var tall=camera.aspect<1,b=boostT>0?1:0,k=function(r){ return Math.min(1,dt*r); };
   cx+=(player.position.x-cx)*k(10.5); cb+=((thr?.35:0)-(brk?.6:0)+b*.45-cb)*k(2.6); cv+=(vfrac+b*.75-cv)*k(3.2); cr+=(clamp(vx*.0042,.05)-cr)*k(7);
   var X=cx*.90,f=Math.min(1.25,cv),bl=Math.min(1.25,window.hhBlur?hhBlur():0),sh=running&&!paused?vfrac*vfrac*.018+bl*bl*.018+b*.025:0,d=(tall?8.6:6.5)-f*.75+cb,h=(tall?4.7:3.25)-f*.55; camera.fov=(tall?65:51)+15*f+7*bl;
   camera.position.set(X+(Math.random()-.5)*sh,h+(window.hhJolt||0)*.55+(Math.random()-.5)*sh,-player.position.y+d); camera.lookAt(X+(cx-X)*.5,tall?.7:1.05,-player.position.y-9); camera.rotateZ(-cr); camera.updateProjectionMatrix(); };
 /* the camera sits where the driver's eyes are */
 window.hhInside=function(){ return inside&&running&&!(window.hhFoot&&hhFoot()); };
 var rideIn=null; function car(){ return window.hhMe?hhMe():player; }
 window.hhDriveCam=function(dt){ drive(dt); var me=car(),taken=me!==player,D=taken?me.userData.info&&{info:me.userData.info}:player.userData.drv,want=hhInside()&&D,ri=taken&&want?me:null; if(ri!==rideIn){ if(rideIn){ if(rideIn===me)hhRideIn(false); hhTraffic.cabin(rideIn,false); } rideIn=ri; if(ri)hhRideIn(true); } else if(ri)hhTraffic.cabin(ri,true); if(!want||taken){ if(opened){ opened(false); opened=null; } } if(!want){ if(opened){ opened(false); opened=null; } hhWorld.mir.k.value=1; if(camera.near<.1&&!window.hhEye){ camera.near=.1; camera.updateProjectionMatrix(); } return; }
   if(!taken){ var op=player.userData.open; if(opened!==op){ op(true); opened=op; } } var e=D.info.eye,tall=camera.aspect<1,b=vfrac*vfrac*.0016; camera.near=.03; camera.fov=(tall?90:75)+12*vfrac+(boostT>0?7:0); me.updateMatrixWorld(true);
   V.set(e[0]+clamp(vx*.0022,.022)+Math.sin(time*41)*b*.5,e[1],e[2]+Math.sin(time*53)*b+(window.hhJolt||0)*.05); me.localToWorld(V); camera.position.copy(V);
   me.getWorldQuaternion(Q); if(D.info.pitch)Q.multiply(q2.setFromAxisAngle(V.set(0,1,0),-me.rotation.y*.45)); Q.multiply(q2.setFromEuler(E.set(Math.PI/2,0,0))).multiply(q2.setFromEuler(E.set(-(D.info.pitch||.095),-look*(D.info.pitch?.85:.42),0,'YXZ'))); camera.quaternion.copy(Q); camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); hhWorld.mir.k.value=.55; rear(); };
 /* the rear-view mirror really works: a small picture of the road behind you, made every third frame */
 var rt=null,mc=null,odd=0; function rear(){ var me=car(),m=me.userData.mirror; if(!m)return; if(window.hhGraphics&&hhGraphics.get()==='low'){ if(m.material.map){ m.material.map=null; m.material.color.setHex(0xaebfd0); m.material.needsUpdate=true; } return; }
   if(!rt){ rt=new T.WebGLRenderTarget(384,100,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,stencilBuffer:true}); mc=new T.PerspectiveCamera(17,3.84,.3,90); mc.layers.enable(2); } if(m.material.map!==rt.texture){ m.material.map=rt.texture; m.material.color.setHex(0xffffff); m.material.needsUpdate=true; } if((odd++)%3)return;
   var W=hhWorld.mir,o=W.on.value; W.on.value=0; var pm=me!==player&&player.userData.mirror; if(pm)pm.visible=false; me.visible=false; mc.position.set(player.position.x,1.25,-player.position.y+1.3); mc.rotation.set(-.035,Math.PI,0,'YXZ'); if(window.hhRoam&&hhRoam.on)hhRoam.back(mc); mc.updateMatrixWorld(); renderer.setRenderTarget(rt); renderer.hhRaw(scene,mc); renderer.setRenderTarget(null); me.visible=true; if(pm)pm.visible=true; W.on.value=o; }
 function paint(){ btn.classList.toggle('in',inside); btn.setAttribute('aria-pressed',inside); btn.title=inside?'View from outside':'View from inside the car'; }
 window.hhView=function(v){ if(v!==undefined){ inside=v==='in'; store.set('hhView',v); paint(); } return inside?'in':'out'; };
 btn.onclick=function(e){ e.stopPropagation(); hhView(inside?'out':'in'); if(typeof hhToast==='function')hhToast(inside?'Inside view':'Outside view'); if(paused)renderer.render(scene,camera); }; paint();
 addEventListener('keydown',function(e){ if((e.key==='c'||e.key==='C'||e.key==='v'||e.key==='V')&&running&&!e.repeat&&!(window.hhFoot&&hhFoot()))btn.click(); });
 /* inside the car you can also grab the steering wheel with a finger and turn it: the further you pull, the more the car turns */
 var id=null,x0=0,C=document.getElementById('game')||renderer.domElement;
 function onWheel(e){ var me=car(),D=me!==player?me.userData.info&&{info:me.userData.info}:player.userData.drv; if(!D||!hhInside()||paused)return false; V.set(D.info.wheel[0],D.info.wheel[1],D.info.wheel[2]); me.localToWorld(V); V.project(camera); var wx=(V.x*.5+.5)*innerWidth,wy=(-V.y*.5+.5)*innerHeight; return Math.hypot(e.clientX-wx,(e.clientY-wy)*.8)<Math.min(innerWidth,innerHeight)*.36; }
 addEventListener('pointerdown',function(e){ if(id!==null||e.target.closest('button,a,input,[role=button]')||!onWheel(e))return; id=e.pointerId; x0=e.clientX; dragOn=true; drag=0; },true);
 addEventListener('pointermove',function(e){ if(e.pointerId!==id)return; drag=clamp((e.clientX-x0)/Math.max(80,innerWidth*.085),1); },true);
 function end(e){ if(e.pointerId===id){ id=null; dragOn=false; drag=0; } } addEventListener('pointerup',end,true); addEventListener('pointercancel',end,true);
})();
</script>
