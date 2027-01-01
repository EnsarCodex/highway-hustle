<!-- POTHOLE + OIL: the car bounces or spins, with bits, skid marks, sound and a pop-up -->
<style>
.hhPop{position:fixed;z-index:70;pointer-events:none;transform:translate(-50%,-50%);font:900 34px Arial,sans-serif;text-shadow:0 0 5px #000,0 3px 0 #000a;white-space:nowrap;animation:hhPop 1.05s ease-out forwards}
@keyframes hhPop{0%{opacity:0;margin-top:14px;scale:.4}16%{opacity:1;margin-top:0;scale:1.25}30%{scale:1}70%{opacity:1;margin-top:-34px}100%{opacity:0;margin-top:-58px}}
</style>
<script>
(function(){
 if(typeof THREE==='undefined'||!window.hhTraffic)return;
 var T=THREE,world=player.parent,rnd=function(a,b){return a+(b-a)*Math.random();};
 function key(K,t){ var n=K.length; if(t<=K[0][0])return K[0][1]; if(t>=K[n-1][0])return K[n-1][1]; var i=0; while(t>K[i+1][0])i++; var u=(t-K[i][0])/(K[i+1][0]-K[i][0]); u=u*u*(3-2*u); return K[i][1]+(K[i+1][1]-K[i][1])*u; }
 var BUMP=.86,SPIN=.85,fx=null,                                   // seconds each move takes
  PITCH=[[0,0],[.07,-.24],[.22,.32],[.44,-.14],[.60,.08],[.86,0]],HOP=[[0,0],[.06,-.05],[.25,.95],[.45,0],[.57,.24],[.69,0]],ROLL=[[0,0],[.08,.20],[.28,-.20],[.48,.09],[.86,0]],
  YAW=[[0,0],[.70,1.05],[.79,.985],[.85,1]],LEAN=[[0,0],[.18,1],[.55,.8],[.85,0]];
 /* ---- small bits that fly off: stones, dust, oil drops ---- */
 var bits=[],stoneG=new T.IcosahedronGeometry(1,0),dropG=new T.IcosahedronGeometry(1,1),mats={},puffT=(function(){ var c=document.createElement('canvas'); c.width=c.height=64; var x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32); g.addColorStop(0,'rgba(255,255,255,.9)'); g.addColorStop(.5,'rgba(255,255,255,.45)'); g.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=g; x.fillRect(0,0,64,64); return new T.CanvasTexture(c); })();
 function lam(c,shiny){ return mats[c]||(mats[c]=shiny?new T.MeshPhongMaterial({color:c,shininess:120,specular:0xffffff}):new T.MeshLambertMaterial({color:c})); }
 var i,b;
 for(i=0;i<26;i++){ b=new T.Mesh(stoneG,lam(0x5b5e66)); b.visible=false; world.add(b); bits.push({m:b,t:1,life:1}); }
 var puffs=[]; for(i=0;i<12;i++){ b=new T.Sprite(new T.SpriteMaterial({map:puffT,transparent:true,depthWrite:false,opacity:0})); b.visible=false; world.add(b); puffs.push({m:b,t:1,life:1}); }
 function bit(x,y,z,c,shiny,s,vx,vy,vz){ var p=bits.reduce(function(a,q){ return q.t/q.life>a.t/a.life?q:a; }); p.t=0; p.life=rnd(.55,.95); p.v=[vx,vy,vz]; p.m.geometry=shiny?dropG:stoneG; p.m.material=lam(c,shiny); p.m.scale.set(s,s,s*(shiny?1:.8)); p.m.position.set(x,y,z); p.m.visible=true; }
 function puff(x,y,c,s,op){ var p=puffs.reduce(function(a,q){ return q.t/q.life>a.t/a.life?q:a; }); p.t=0; p.life=rnd(.6,.95); p.s=s; p.op=op; p.v=[rnd(-1.4,1.4),rnd(-1,2),rnd(.6,1.6)]; p.m.material.color.setHex(c); p.m.position.set(x,y,.35); p.m.visible=true; }
 /* ---- oily tyre marks on the road ---- */
 var marks=[],markN=0,markG=new T.PlaneGeometry(.2,1); for(i=0;i<72;i++){ b=new T.Mesh(markG,new T.MeshBasicMaterial({color:0x0d0b14,transparent:true,opacity:0,depthWrite:false})); b.visible=false; b.renderOrder=1; b.layers.set(2); world.add(b); marks.push({m:b,t:9}); }
 var lastW=null;
 function wheelsAt(){ var a=player.rotation.z,c=Math.cos(a),s=Math.sin(a); return [[-.5,.74],[.5,.74],[-.5,-.74],[.5,-.74]].map(function(w){ return [player.position.x+w[0]*c-w[1]*s,player.position.y+w[0]*s+w[1]*c]; }); }
 function skid(d){ var W=wheelsAt(); if(lastW)W.forEach(function(w,k){ var ax=lastW[k][0],ay=lastW[k][1]-d,dx=w[0]-ax,dy=w[1]-ay,L=Math.hypot(dx,dy); if(L<.02||L>6)return; var q=marks[markN++%marks.length]; q.t=0; q.m.visible=true; q.m.position.set((ax+w[0])/2,(ay+w[1])/2,.022); q.m.rotation.z=-Math.atan2(dx,dy); q.m.scale.y=L*1.06; }); lastW=W; }
 /* ---- the pothole or oil stays on the road and passes under the car ---- */
 var passing=[];
 function keep(o){ world.add(o); passing.push(o); }
 function pop(txt,col){ var v=player.localToWorld(new T.Vector3(0,0,2.1)).project(camera),e=document.createElement('div'); e.className='hhPop'; e.textContent=txt; e.style.color=col; e.style.left=(v.x+1)/2*innerWidth+'px'; e.style.top=Math.max(130,(1-v.y)/2*innerHeight)+'px'; document.body.appendChild(e); setTimeout(function(){ e.remove(); },1100); }
 window.hhPop=pop;
 function sound(kind){ if(window.hhPlayHit)hhPlayHit(kind); }
 window.hhHit=function(o,lost){                                    // called once when the car touches a pothole or oil
   var k=o.userData.type,x=player.position.x,y=player.position.y,i; if(k!=='hole'&&k!=='oil')return; keep(o); sound(k);
   var dir=k==='hole'?(o.position.x<x?-1:1):(playerX>x+.05?-1:playerX<x-.05?1:Math.random()<.5?-1:1);
   fx={k:k,t:0,dir:dir}; lastW=null;
   if(k==='hole'){ for(i=0;i<20;i++)bit(o.position.x+rnd(-.5,.5),y+rnd(.6,1.4),.1,[0x8b8f99,0xa7abb4,0x9a8263][i%3],false,rnd(.09,.20),rnd(-3.8,3.8),rnd(-1,5),rnd(3,6.5)); for(i=0;i<9;i++)puff(o.position.x+rnd(-.6,.6),y+rnd(.3,1.3),0xd8c8a8,rnd(1.5,2.6),.8); pop(lost>0?'BUMP! −'+lost:'BUMP!','#ff6a55'); }
   else{ for(i=0;i<18;i++)bit(x+rnd(-.7,.7),y+rnd(-.6,1.3),.12,[0x15121f,0x3b1d78,0x0f6f8f,0x15121f][i%4],true,rnd(.05,.12),rnd(-4,4),rnd(-1,4),rnd(2.4,5.2)); pop('SLIP!','#c79bff'); }
 };
 var sparkM=new T.MeshBasicMaterial({color:0xffc84a}),lastS=0; window.hhScrape=function(s,k){ var p=(window.hhMe?hhMe():player).position,i,t=performance.now(),n=Math.round(4+k*10); for(i=0;i<n;i++){ bit(p.x+s*.58,p.y+rnd(-.9,.9),rnd(.35,.75),0x5b5e66,false,rnd(.022,.05),-s*rnd(.5,4.5),rnd(-3,2),rnd(1,4.5)); }
   bits.forEach(function(q){ if(q.t===0)q.m.material=sparkM; }); if(k>.5){ window.hhJolt=.10*k; setTimeout(function(){ if(!fx)window.hhJolt=0; },90); } if(t-lastS>(k>.4?160:240)){ lastS=t; if(window.hhPlayHit)hhPlayHit(k>.4?'rail':'scrape'); } };
 window.hhFxOn=function(){ return !!fx; };
 function rest(){ fx=null; lastW=null; window.hhJolt=0; player.rotation.set(0,0,0); player.position.z=0; }
 function clear(){ rest(); bits.concat(puffs).forEach(function(p){ p.t=p.life; p.m.visible=false; }); marks.forEach(function(q){ q.t=9; q.m.visible=false; }); passing.forEach(function(o){ world.remove(o); }); passing=[]; }
 var _reset=window.reset; window.reset=function(){ clear(); return _reset.apply(this,arguments); }; document.getElementById('restart').onclick=function(){ window.reset(); };
 var last=performance.now(),_r=renderer.render;
 renderer.render=function(sc,cam){
   var now=performance.now(),dt=Math.min(Math.max(0,(now-last)/1000),.1); last=now;
   if(sc===scene&&running&&!paused){ var d=window.hhMoved||0;
     if(fx){ fx.t+=dt; var t=fx.t; if(fx.k==='hole'){ player.rotation.set(key(PITCH,t),key(ROLL,t)*fx.dir,0); player.position.z=key(HOP,t); window.hhJolt=.34*Math.exp(-t*6)*Math.sin(t*46); }
       else{ player.rotation.set(0,-key(LEAN,t)*.11*fx.dir,window.hhInside&&hhInside()?Math.sin(t/SPIN*Math.PI*3)*.62*(1-t/SPIN)*fx.dir:key(YAW,t)*Math.PI*2*fx.dir);      // from inside the car: a wild slide, not a full spin
        window.hhJolt=0; skid(d); }
       if(t>=(fx.k==='hole'?BUMP:SPIN))rest(); }
     passing=passing.filter(function(o){ o.position.y-=d; if(o.position.y<-21){ world.remove(o); return false; } return true; });
     bits.forEach(function(p){ if(p.t>=p.life){ p.m.visible=false; return; } p.t+=dt; p.v[2]-=15*dt; var m=p.m.position; m.x+=p.v[0]*dt; m.y+=p.v[1]*dt-d*.45; m.z+=p.v[2]*dt; if(m.z<.05){ m.z=.05; p.v[2]*=-.35; p.v[0]*=.6; } p.m.rotation.x+=dt*9; p.m.rotation.y+=dt*7; });
     puffs.forEach(function(p){ if(p.t>=p.life){ p.m.visible=false; return; } p.t+=dt; var u=p.t/p.life,m=p.m.position,s=p.s*(.5+u*1.3); m.x+=p.v[0]*dt; m.y+=p.v[1]*dt-d*.4; m.z+=p.v[2]*dt; p.m.scale.set(s,s,1); p.m.material.opacity=p.op*(1-u); });
     marks.forEach(function(q){ if(!q.m.visible)return; q.t+=dt; q.m.position.y-=d; q.m.material.opacity=.62*Math.max(0,1-q.t/2.2); if(q.t>2.2||q.m.position.y<-21)q.m.visible=false; }); }
   return _r.call(renderer,sc,cam);
 };
})();
</script>
