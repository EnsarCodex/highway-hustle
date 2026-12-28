<!-- DRIVING: smooth steering, turning wheel, driver, and the view from inside the car -->
<style>
#hhView{position:fixed;z-index:95;display:none;place-items:center;width:46px;height:46px;padding:0;border:0;border-radius:50%;background:rgba(12,16,30,.62);color:#fff;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#hhView svg{width:26px;height:26px;pointer-events:none}#hhView.in{background:#ff8a1e;color:#1c1206}#hhView:focus-visible{outline:2px solid #fff;outline-offset:2px}
</style>
<button id="hhView" type="button" aria-label="Change view"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button>
<script>
(function(){
 var T=THREE,vx=0,turn=0,look=0,time=0,V=new T.Vector3(),Q=new T.Quaternion(),q2=new T.Quaternion(),E=new T.Euler(),btn=document.getElementById('hhView'),inside=store.get('hhView','out')==='in',drag=0;
 function clamp(v,a){ return Math.max(-a,Math.min(a,v)); }
 /* the car glides to the lane like it is steered: starts softly, moves fast, settles without a jump. better Handling = quicker */
 window.hhSteer=function(dt){ var w=15+(handlingLevel+carStat('handling'))*1.8,left=dt,ax=0; while(left>1e-5){ var h=Math.min(left,.008); ax=w*w*(playerX-player.position.x)-2*w*vx; vx+=ax*h; player.position.x+=vx*h; left-=h; }
   var eff=speed*vfrac*SPEEDK*(boostT>0?1.45:1),yaw=clamp(-Math.atan2(vx,Math.max(9,eff)*2.6),.26),want=clamp(vx*.098+ax*.0007,.95)+drag*.45; turn+=(want-turn)*Math.min(1,dt*17);
   if(!(window.hhFxOn&&hhFxOn())){ var r=player.rotation; r.z+=(yaw-r.z)*Math.min(1,dt*16); r.y+=(clamp(vx*.0055,.07)-r.y)*Math.min(1,dt*12); r.x+=((brk?.018:thr?-.010:0)-r.x)*Math.min(1,dt*7); } };
 window.hhSteerReset=function(){ vx=0; turn=0; drag=0; look=0; };
 function wheels(a){ var w=player.userData.wheels; if(!w)return; for(var i=0;i<2;i++){ w[i].rotation.order='ZYX'; w[i].rotation.z=-clamp(a*.24,.32); } }
 /* the driver: turns the wheel, looks where he goes, breathes */
 var kmEl=null,opened=null; function drive(dt){ time+=dt; kmEl=document.getElementById('hhKmh');      // ask every time: each car gets a new speedometer
   var D=player.userData.drv; if(!D)return; var on=running&&!paused,fx=window.hhFxOn&&hhFxOn(); if(running&&paused)return;
   var st=on?turn+(fx?Math.sin(time*19)*.9:0)+Math.sin(time*31)*.012*vfrac:Math.sin(time*.5)*.09; look+=(clamp(st*.30,.4)-look)*Math.min(1,dt*7); D.set(st,-look+(on?0:Math.sin(time*.37)*.25),Math.sin(time*1.7)*.012); wheels(on?turn:0);
   D.head.visible=!(inside&&running); if(on){ var g=Math.min(6,Math.floor(vfrac*6)+1); hhDash.draw(kmEl?(+kmEl.textContent||0):0,vfrac,Math.min(1,.18+(vfrac*6%1)*.78+(vfrac>=1?.78:0)),g); } }
 /* the camera sits where the driver's eyes are */
 window.hhInside=function(){ return inside&&running; };
 window.hhDriveCam=function(dt){ drive(dt); var D=player.userData.drv,want=inside&&running&&D; if(!want){ if(opened){ opened(false); opened=null; } hhWorld.mir.k.value=1; if(camera.near<.1){ camera.near=.1; camera.updateProjectionMatrix(); } return; }
   var op=player.userData.open; if(opened!==op){ op(true); opened=op; } var e=D.info.eye,tall=camera.aspect<1,b=vfrac*vfrac*.0016; camera.near=.03; camera.fov=(tall?90:75)+7*vfrac+(boostT>0?7:0); player.updateMatrixWorld(true);
   V.set(e[0]+clamp(vx*.0022,.022)+Math.sin(time*41)*b*.5,e[1],e[2]+Math.sin(time*53)*b+(window.hhJolt||0)*.05); player.localToWorld(V); camera.position.copy(V);
   player.getWorldQuaternion(Q); Q.multiply(q2.setFromEuler(E.set(Math.PI/2,0,0))).multiply(q2.setFromEuler(E.set(-.095,-look*.42,0,'YXZ'))); camera.quaternion.copy(Q); camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); hhWorld.mir.k.value=.55; rear(); };
 /* the rear-view mirror really works: a small picture of the road behind you, made every third frame */
 var rt=null,mc=null,odd=0; function rear(){ var m=player.userData.mirror; if(!m)return; if(window.hhGraphics&&hhGraphics.get()==='low'){ if(m.material.map){ m.material.map=null; m.material.color.setHex(0xaebfd0); m.material.needsUpdate=true; } return; }
   if(!rt){ rt=new T.WebGLRenderTarget(384,100,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,stencilBuffer:true}); mc=new T.PerspectiveCamera(17,3.84,.3,90); mc.layers.enable(2); } if(m.material.map!==rt.texture){ m.material.map=rt.texture; m.material.color.setHex(0xffffff); m.material.needsUpdate=true; } if((odd++)%3)return;
   var W=hhWorld.mir,o=W.on.value; W.on.value=0; player.visible=false; mc.position.set(player.position.x,1.25,-player.position.y+1.3); mc.rotation.set(-.035,Math.PI,0,'YXZ'); mc.updateMatrixWorld(); renderer.setRenderTarget(rt); renderer.hhRaw(scene,mc); renderer.setRenderTarget(null); player.visible=true; W.on.value=o; }
 function paint(){ btn.classList.toggle('in',inside); btn.setAttribute('aria-pressed',inside); btn.title=inside?'View from outside':'View from inside the car'; }
 window.hhView=function(v){ if(v!==undefined){ inside=v==='in'; store.set('hhView',v); paint(); } return inside?'in':'out'; };
 btn.onclick=function(e){ e.stopPropagation(); hhView(inside?'out':'in'); if(typeof hhToast==='function')hhToast(inside?'Inside view':'Outside view'); if(paused)renderer.render(scene,camera); }; paint();
 addEventListener('keydown',function(e){ if((e.key==='c'||e.key==='C'||e.key==='v'||e.key==='V')&&running&&!e.repeat)btn.click(); });
 /* button: sits right under the pause button */
 function place(){ var p=document.getElementById('pauseBtn'),on=running&&p&&getComputedStyle(p).display!=='none'; if(!on){ if(btn.style.display!=='none')btn.style.display='none'; return; } var r=p.getBoundingClientRect(); btn.style.display='grid'; btn.style.width=btn.style.height=Math.round(r.width)+'px'; btn.style.left=Math.round(r.left)+'px'; btn.style.top=Math.round(r.bottom+10)+'px'; }
 setInterval(place,250);
 /* inside the car you can also grab the steering wheel with a finger and turn it: each pull moves one lane */
 var id=null,x0=0,C=document.getElementById('game')||renderer.domElement;
 function onWheel(e){ var D=player.userData.drv; if(!D||!hhInside()||paused)return false; V.set(D.info.wheel[0],D.info.wheel[1],D.info.wheel[2]); player.localToWorld(V); V.project(camera); var wx=(V.x*.5+.5)*innerWidth,wy=(-V.y*.5+.5)*innerHeight; return Math.hypot(e.clientX-wx,(e.clientY-wy)*.8)<Math.min(innerWidth,innerHeight)*.36; }
 addEventListener('pointerdown',function(e){ if(id!==null||e.target.closest('button,a,input,[role=button]')||!onWheel(e))return; id=e.pointerId; x0=e.clientX; },true);
 addEventListener('pointermove',function(e){ if(e.pointerId!==id)return; var d=e.clientX-x0,S=Math.max(44,innerWidth*.05); if(Math.abs(d)>S){ move(d>0?1:-1); x0=e.clientX; d=0; } drag=clamp(d/S,1); },true);
 function end(e){ if(e.pointerId===id){ id=null; drag=0; } } addEventListener('pointerup',end,true); addEventListener('pointercancel',end,true);
})();
</script>
