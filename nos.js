<!-- NOS: hold the button for extra speed. the tank fills from blue bottles, close passes and slowly by itself -->
<style>
#hhRight{grid-template-rows:calc(var(--b)*.80) calc(var(--b)*.60) var(--b)!important}
#hhHud #hhHorn{grid-row:2!important}#hhHud #hhBrake{grid-row:3!important}#hhHud #hhGas{grid-row:2/4!important}
#hhHud #hhNos{grid-column:2;grid-row:1;position:relative!important;overflow:hidden;width:100%!important;height:100%!important;gap:5%;--c:#38d6ff;--c1:#7cecff;--c2:#0a78e0;--glow:rgba(56,214,255,.75);font:italic 800 calc(var(--b)*.30*var(--z,1))/1 HHBar,Arial,sans-serif!important;letter-spacing:.05em}
#hhHud #hhNos>*{position:relative;z-index:1}#hhHud #hhNos svg{width:24%;height:auto;color:#9cf1ff}
#hhHud #hhNos i{position:absolute;z-index:0;inset:0;transform-origin:50% 100%;background:linear-gradient(#35c8ff,#1257d6);opacity:.9}
#hhHud #hhNos.no{opacity:.72}#hhHud #hhNos.no span{color:#9fb0d8}#hhHud #hhNos.full{animation:nsPulse 1.1s ease-in-out infinite}@keyframes nsPulse{50%{box-shadow:0 0 24px rgba(56,214,255,.85),inset 0 1px 0 rgba(255,255,255,.3)}}
#hhHud #hhNos.on3{transform:translateY(3px) scale(.97)!important;border-color:rgba(255,255,255,.6)!important;box-shadow:0 0 30px var(--glow),inset 0 1px 0 rgba(255,255,255,.4)!important}#hhHud #hhNos.pop{animation:nsPop .4s}@keyframes nsPop{40%{filter:brightness(1.7);transform:scale(1.12)}}
#nsEdge{position:absolute;inset:0;opacity:0;transition:opacity .18s;background:radial-gradient(ellipse at 50% 55%,rgba(40,170,255,0) 52%,rgba(40,170,255,.42) 100%)}#nsEdge.on{opacity:1}
.hhPop{font:italic 800 34px HHBar,Arial,sans-serif!important}
@media (orientation:portrait) and (max-aspect-ratio:7/10){#hhDialBox{bottom:calc(var(--mb) + var(--b)*2.40 + var(--g)*3.6)}}
</style>
<script>
(function(){
 var $=function(i){return document.getElementById(i)},T=THREE,H=$('hhHud'),R=$('hhRight'),b=document.createElement('button'),edge=document.createElement('div'),tank=.5,held=false,key=false,on=false,shown=-1;
 edge.id='nsEdge'; H.insertBefore(edge,H.firstChild); b.id='hhNos'; b.type='button'; b.setAttribute('aria-label','NOS, hold to use'); b.innerHTML='<i></i><svg viewBox="0 0 30 40" fill="currentColor" aria-hidden="true"><path d="M17 1c2 8 11 12 11 24a13 13 0 0 1-26 0c0-6 3-9 5-13 1 3 2 5 4 6 2-6 2-11 6-17z"/><path d="M15 23c1 4 5 5 5 9a5 5 0 0 1-10 0c0-4 4-5 5-9z" fill="#fff"/></svg><span>NOS</span>'; R.insertBefore(b,R.firstChild);
 var bar=b.firstChild;
 b.addEventListener('pointerdown',function(e){ e.preventDefault(); e.stopPropagation(); held=true; try{ b.setPointerCapture(e.pointerId); }catch(x){} if(tank<.04)hhToast('NOS is empty. Get a blue bottle or pass close to cars'); });
 ['pointerup','pointercancel','lostpointercapture'].forEach(function(t){ b.addEventListener(t,function(){ held=false; }); }); b.addEventListener('contextmenu',function(e){ e.preventDefault(); });
 function k(e){ return e.key==='Shift'||e.key==='n'||e.key==='N'; } addEventListener('keydown',function(e){ if(k(e)&&running&&!paused)key=true; }); addEventListener('keyup',function(e){ if(k(e))key=false; }); addEventListener('blur',function(){ key=held=false; });
 function pop(){ b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); setTimeout(function(){ b.classList.remove('pop'); },420); }
 function fill(n){ tank=Math.min(1,tank+n); pop(); }
 window.hhNos={get:function(){ return tank; },set:function(v){ tank=v; },on:function(){ return on; },reset:function(){ tank=.5; held=key=on=false; },
   bottle:function(){ fill(.35); hhPop('NOS +35%','#7cecff'); if(window.hhPlayHit)hhPlayHit('bottle'); }};
 /* a full tank lasts 3 seconds, and 1 second more for each NOS Tank level */
 window.hhNosTick=function(dt){ var want=(held||key)&&!brk&&!hhHand.on&&tank>0; if(want&&!on&&tank<.04)want=false;
   if(want){ if(!on&&window.hhPlayHit)hhPlayHit('nos'); on=true; tank=Math.max(0,tank-dt/(3+turboLevel)); boostT=.06+dt; if(tank<=0){ on=false; held=held&&false; } } else { on=false; tank=Math.min(1,tank+dt/hhNosFill()); }
   /* CLOSE PASS: you left the lane in the last moment, or the car went by with almost no space */
   var eff=speed*vfrac*SPEEDK*(on?1.45:1),px=player.position.x,py=player.position.y,t=performance.now()/1000; if(vfrac<.35)return;
   for(var i=0;i<obstacles.length;i++){ var o=obstacles[i],u=o.userData; if(!u.lethal||u.nsDone)continue; var dy=o.position.y-py,dx=Math.abs(o.position.x-px)-u.halfW-.55,L=u.halfH+1;
     if(dy>L&&dx<0&&dy<L+eff*(u.f||1)*.62)u.nsRisk=t; if(Math.abs(dy)<L&&dx>0&&dx<.75)u.nsNear=1;
     if(dy<-L){ u.nsDone=1; if(hhSafe<=0&&(u.nsNear||t-(u.nsRisk||-9)<1.3)){ fill(.12); hhPop('CLOSE! NOS +12%','#ffe04a'); if(window.hhPlayHit)hhPlayHit('close'); } } } };
 /* blue flames from the exhaust pipes of each car */
 var EX={pickup:[[-.345,.187],[.345,.187]],coupe:[[-.085,.27],[.085,.27]],rally:[[.345,.305]],hyper:[[-.07,.415],[.07,.415]],muscle:[[-.37,.265],[.37,.265]],hauler:[[-.33,.30],[.33,.30]]};
 function cone(r,l,c,o){ var g=new T.ConeGeometry(r,l,14,1,true); g.translate(0,l/2,0); g.rotateX(Math.PI); return new T.Mesh(g,new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide})); }
 var G=new T.Group(),jets=[0,1].map(function(){ var j=new T.Group(); j.add(cone(.105,1.25,0x1668ff,.55),cone(.070,.85,0x3fd4ff,.75),cone(.036,.48,0xffffff,.95)); G.add(j); return j; }); G.visible=false; scene.add(G); var s=0,last=performance.now(),n=0;
 (function tick(){ requestAnimationFrame(tick); var t=performance.now(),dt=Math.min(.1,Math.max(0,(t-last)/1000)); last=t; if(paused)return; if(!running)on=false; s+=((on?1:0)-s)*Math.min(1,dt*(on?16:9)); G.visible=s>.03&&running&&!(window.hhInside&&hhInside());
   if(G.visible){ var me=window.hhMe?hhMe():player; G.position.copy(me.position); G.rotation.copy(me.rotation); var P=EX[carType]||EX.pickup; jets.forEach(function(j,i){ var p=P[i]; j.visible=!!p; if(!p)return; j.position.set(p[0],-1.26,p[1]); j.scale.set(s*(.9+Math.random()*.25),s*(.75+Math.random()*.5),s*(.9+Math.random()*.25)); }); }
   edge.classList.toggle('on',on); if(!running)return; var q=Math.round(tank*200); if(q!==shown){ shown=q; bar.style.transform='scaleY('+tank.toFixed(3)+')'; b.classList.toggle('no',tank<.04); b.classList.toggle('full',tank>=.995); } b.classList.toggle('on3',on); })();
})();
</script>
