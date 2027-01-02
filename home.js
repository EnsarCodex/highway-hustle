<!-- NEW HOME SCREEN: your car drives into the sunset, new logo and menu -->
<style>
@font-face{font-family:HHBar;font-style:italic;font-weight:800;font-display:swap;src:url(data:font/woff2;base64,__FONT__) format('woff2')}
#startscreen{position:fixed!important;inset:0!important;z-index:30!important;padding:0!important;margin:0!important;display:block;overflow:hidden!important;background:none!important;color:#fff;font-family:HHBar,'Arial Narrow',Arial,sans-serif;font-style:italic;font-weight:800;text-align:left;box-sizing:border-box}
#startscreen[style*="none"]{display:none!important}
#startscreen:not([style*="none"]){display:block!important}
#startscreen *{box-sizing:border-box}
#startscreen .hero,#hero3dWrap{display:none!important}
body.hhHome #playerInfo,body.hhHome #muteBtn{display:none!important}
#hmShade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(9,12,34,.62) 0,rgba(9,12,34,.34) 28%,rgba(9,12,34,0) 52%),linear-gradient(0deg,rgba(9,12,34,.78) 0,rgba(9,12,34,0) 34%),linear-gradient(180deg,rgba(9,12,34,.24) 0,rgba(9,12,34,0) 18%)}
#hmTop{position:absolute;top:max(14px,env(safe-area-inset-top));left:18px;right:18px;display:flex;align-items:center;gap:10px;z-index:3}
.hmPill{display:flex;align-items:center;height:50px;border-radius:14px;background:rgba(12,17,38,.74);border:1px solid rgba(255,255,255,.17);box-shadow:0 6px 18px rgba(0,0,0,.30)}
#hmProfile{padding:0 16px 0 6px;gap:11px}
#hmBadge{width:38px;height:38px;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:21px;color:#2a1200;background:linear-gradient(#ffe066,#ff9a1c);box-shadow:inset 0 -3px 0 rgba(0,0,0,.16)}
#hmWho{font-size:17px;line-height:1.05}#hmWho small{display:block;font-size:13px;color:#aebbe0;margin-top:1px;font-weight:800}
#hmXp{width:112px;height:6px;border-radius:6px;background:rgba(255,255,255,.18);overflow:hidden;margin-top:4px}#hmXp i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#ff8a1e,#ffe04a)}
#hmCoins{margin-left:auto;padding:0 17px 0 10px;gap:9px;font-size:23px;font-variant-numeric:tabular-nums}
#hmCoins svg{width:29px;height:29px}
#hmSound{width:50px;justify-content:center;color:#fff;padding:0;cursor:pointer}#hmSound svg{width:25px;height:25px}
#hmMain{position:absolute;left:clamp(20px,4.4vw,64px);top:50%;transform:translateY(-54%);width:clamp(270px,38vw,500px);z-index:2}
#hhLogo{display:block;width:100%;height:auto;max-height:36vh;overflow:visible;filter:drop-shadow(0 12px 20px rgba(0,0,0,.40))}
#hmTag{margin:8px 0 0 6px;font-size:clamp(14px,1.55vw,20px);letter-spacing:.24em;color:#ffe3bd;text-shadow:0 2px 6px rgba(0,0,0,.6)}
#hmPlayRow{display:flex;align-items:center;gap:18px;margin-top:clamp(12px,3.4vh,30px)}
#startBtn{position:relative;overflow:hidden;flex:none;margin:0!important;border:0;border-radius:18px;padding:0 46px 0 36px!important;height:clamp(60px,12.5vh,84px);display:flex;align-items:center;gap:15px;cursor:pointer;color:#fff;font:italic 800 clamp(34px,6.4vh,50px)/1 HHBar,Arial,sans-serif!important;letter-spacing:.035em;text-shadow:0 2px 0 rgba(120,20,0,.55);background:linear-gradient(#ffc03a,#ff7a17 52%,#f0390f)!important;box-shadow:0 7px 0 #98200a,0 16px 34px rgba(255,90,20,.42),inset 0 2px 0 rgba(255,255,255,.55)!important;transform:skewX(-7deg);transition:transform .1s,box-shadow .1s!important;animation:hmGlow 2.2s ease-in-out infinite}
#startBtn>*{transform:skewX(7deg)}#startBtn svg{width:.74em;height:.8em;filter:drop-shadow(0 2px 0 rgba(120,20,0,.5))}
#startBtn:active{transform:skewX(-7deg) translateY(5px);box-shadow:0 2px 0 #98200a,0 6px 16px rgba(255,90,20,.4)!important}
#startBtn::after{content:"";position:absolute;top:-20%;bottom:-20%;width:46px;left:-80px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.62),transparent);transform:skewX(-16deg);animation:hmShine 3.4s ease-in-out infinite}
@keyframes hmShine{0%,58%{left:-80px}100%{left:120%}}@keyframes hmGlow{50%{filter:brightness(1.07)}}
#startHighScore{margin:0!important;font-size:21px!important;line-height:1.15;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.6);opacity:1!important;text-align:left}
#startHighScore small{display:block;font-size:14px;letter-spacing:.1em;color:#ffd45c}#startHighScore b{font-size:31px;font-weight:800}
#hmCar{position:absolute;right:clamp(18px,4vw,60px);bottom:clamp(118px,25vh,190px);z-index:2;text-align:right;border:0;background:none;color:#fff;cursor:pointer;font:inherit;padding:8px 0;text-shadow:0 2px 8px rgba(0,0,0,.7)}
#hmCar b{display:block;font-size:clamp(23px,3vw,34px);line-height:1;font-weight:800}#hmCar span{font-size:16px;color:#ffd45c}
#secondaryMenu{position:absolute!important;left:clamp(14px,2.2vw,30px)!important;right:clamp(14px,2.2vw,30px)!important;bottom:max(14px,env(safe-area-inset-bottom))!important;width:auto!important;margin:0!important;display:grid!important;grid-template-columns:repeat(5,1fr);gap:clamp(7px,1vw,13px)!important;z-index:2}
#startscreen .secondaryMenuBtn{position:relative;display:flex;align-items:center;justify-content:center;gap:12px;min-width:0;height:clamp(58px,12.4vh,78px);padding:0 10px;border-radius:16px;border:1px solid rgba(255,255,255,.19);border-bottom:4px solid var(--c);background:linear-gradient(rgba(34,43,80,.88),rgba(14,19,42,.90));color:#fff;font:italic 800 clamp(17px,1.95vw,23px)/1 HHBar,Arial,sans-serif;text-shadow:0 2px 3px rgba(0,0,0,.5);box-shadow:0 8px 20px rgba(0,0,0,.34);cursor:pointer;transition:transform .1s}
#startscreen .secondaryMenuBtn:active{transform:translateY(3px) scale(.98);filter:brightness(1.2)}
#startscreen .secondaryMenuBtn svg{flex:none;width:clamp(28px,3.1vw,36px);height:clamp(28px,3.1vw,36px);color:var(--c)}
#dailyBtn.ready::after{content:"!"!important;position:absolute;top:-9px;right:-5px;width:27px;height:27px;border-radius:50%;background:#ff2f3f;color:#fff!important;font:italic 800 19px/27px HHBar,Arial,sans-serif;text-align:center;box-shadow:0 0 0 3px #fff,0 4px 10px rgba(0,0,0,.4);animation:hmHop 1.6s ease-in-out infinite}
@keyframes hmHop{0%,60%,100%{transform:none}75%{transform:translateY(-6px)}88%{transform:translateY(1px)}}
#startscreen.in #hmMain>*,#startscreen.in #secondaryMenu>*,#startscreen.in #hmTop>*,#startscreen.in #hmCar{animation:hmIn .55s cubic-bezier(.2,.9,.3,1.15) both}
#startscreen.in #hmMain>*:nth-child(2){animation-delay:.10s}#startscreen.in #hmMain>*:nth-child(3){animation-delay:.18s}
#startscreen.in #secondaryMenu>*{animation-name:hmUp;animation-delay:calc(.14s + var(--i)*.05s)}#startscreen.in #hmTop>*{animation-name:hmDown}
@keyframes hmIn{from{opacity:0;transform:translateX(-40px)}}@keyframes hmUp{from{opacity:0;transform:translateY(40px)}}@keyframes hmDown{from{opacity:0;transform:translateY(-30px)}}
/* phones and tablets held upright */
@media (orientation:portrait){
 #hmShade{background:linear-gradient(180deg,rgba(9,12,34,.40) 0,rgba(9,12,34,.12) 34%,rgba(9,12,34,0) 46%,rgba(9,12,34,0) 58%,rgba(9,12,34,.84) 90%)}
 #hmMain{position:absolute;left:0;right:0;top:0;bottom:0;transform:none;width:auto;pointer-events:none}
 #hhLogo{position:absolute;top:clamp(80px,12vh,130px);left:50%;width:min(80vw,470px);margin-left:calc(min(80vw,470px)/-2);max-height:24vh}
 #hmTag{display:none}
 #hmPlayRow{display:block;margin:0}
 #startBtn{pointer-events:auto;position:absolute!important;left:50%;bottom:clamp(104px,15.500vh,160px);width:min(66vw,330px);margin-left:calc(min(66vw,330px)/-2)!important;justify-content:center;padding:0!important}
 #startHighScore{position:absolute;left:16px;top:calc(clamp(300px,42vh,460px) + 6px)}
 #hmCar{right:14px;bottom:auto;top:clamp(300px,42vh,460px)}
 #startscreen .secondaryMenuBtn{flex-direction:column;gap:5px;height:clamp(68px,10vh,92px);font-size:clamp(12px,3.3vw,19px);padding:0 2px}
 #hmXp{width:80px}
}
@media (max-height:420px) and (orientation:landscape){#hmTag{display:none}#hmMain{transform:translateY(-52%)}#startscreen .secondaryMenuBtn{height:50px}#hmTop{top:8px}.hmPill{height:42px}#hmBadge{width:32px;height:32px}#hmSound{width:42px}#hhLogo{max-height:34vh}#hmCar{bottom:80px}}
/* menu windows in the same style */
#hhAch{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;text-align:left}#hhAch>div:first-child{grid-column:1/-1;text-align:center}#hhAch .menuItem{margin:0!important;line-height:1.4}
#secondaryCard:has(#hhAch){width:min(760px,100%)!important}
#secondaryPanel,#dailyPanel{background:rgba(6,9,26,.74)!important}
#secondaryCard,#dailyBox{padding:0 20px 20px!important;border-radius:22px!important;border:1px solid rgba(255,255,255,.18)!important;background:linear-gradient(#1c2446,#0d1229)!important;box-shadow:0 24px 60px rgba(0,0,0,.6)!important;width:min(560px,100%)!important;touch-action:pan-y}
#secondaryCard h2,#dailyBox h2{position:sticky;top:0;z-index:2;margin:0 -20px 16px!important;padding:15px 56px!important;font:italic 800 29px/1 HHBar,Arial,sans-serif!important;letter-spacing:.03em;background:linear-gradient(90deg,#ff9d1e,#e2331f);text-shadow:0 2px 4px rgba(0,0,0,.35);text-align:center}
#secondaryClose{z-index:3;top:11px!important;right:12px!important;width:36px!important;height:36px!important;background:rgba(0,0,0,.28)!important}
#secondaryContent{font-size:16px}
#secondaryContent .menuItem{border-radius:14px;padding:13px 14px;background:rgba(255,255,255,.075);border:1px solid rgba(255,255,255,.10)}
#secondaryContent .menuStat{font:italic 800 46px/1 HHBar,Arial,sans-serif;color:#ffd45c;margin:4px 0 12px}
.hmRow{display:flex;align-items:center;justify-content:space-between;gap:14px;width:100%;margin:0 0 10px;padding:14px 16px;border-radius:14px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.075);color:#fff;font:700 17px Arial,sans-serif;text-align:left;cursor:pointer}
.hmGfx{display:block;box-sizing:border-box;cursor:default}.hmGt{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:11px}.hmGt small{font:600 14px Arial,sans-serif;color:#c3cbe6;text-align:right}.hmSeg{display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px;padding:5px;border-radius:13px;background:rgba(5,8,24,.55)}.hmSeg button{min-height:44px;border:0;border-radius:9px;background:transparent;color:#c3cbe6;font:italic 800 21px/1 HHBar,Arial,sans-serif;letter-spacing:.02em;cursor:pointer}.hmSeg .sel{background:linear-gradient(#ffb02e,#ff7a17);color:#1c1206;box-shadow:0 2px 6px rgba(0,0,0,.35)}.hmSeg button:focus-visible{outline:2px solid #fff;outline-offset:2px}
.hmSw{flex:none;width:58px;height:32px;border-radius:32px;background:#4a5472;position:relative;transition:background .15s}.hmSw::after{content:"";position:absolute;top:4px;left:4px;width:24px;height:24px;border-radius:50%;background:#fff;transition:left .15s;box-shadow:0 2px 5px rgba(0,0,0,.4)}.on>.hmSw{background:#ff8a1e}.on>.hmSw::after{left:30px}
#secondaryContent .hhMusicVolumeBox{margin:0;border-radius:14px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.075)}#secondaryContent .hhMusicVolumeBox input{accent-color:#ff8a1e;height:28px}
#dailyBox .sub{font-size:15px!important}.dDay{padding:13px 4px!important;font-size:14px!important;border-radius:14px!important}.dDay b{font:italic 800 24px/1 HHBar,Arial,sans-serif!important}
#dailyClaim{border-radius:14px!important;font:italic 800 25px/1 HHBar,Arial,sans-serif!important;padding:15px 40px!important;background:linear-gradient(#ffc03a,#ff7a17 52%,#f0390f)!important;box-shadow:0 5px 0 #98200a!important}#dailyClose{font-size:16px!important;padding:10px 24px!important;color:#c3cbe6!important}
</style>
<script>
(function(){
 if(typeof THREE==='undefined'||!window.hhWorld)return;
 var $=function(i){return document.getElementById(i);},home=$('startscreen'),menu=$('secondaryMenu'),play=$('startBtn'),best=$('startHighScore');
 var S=function(p){ return '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+p+'</svg>'; };
 var ICON={garage:S('<path d="M4 20v-4.5l3.2-1.6L10.4 8h9.4l4.4 5.9 3.8 1.4V20h-2.4M9.6 20h11.2" /><path d="M9.8 13.8h13M15.6 8.2v5.4"/><circle cx="8.4" cy="21" r="2.9" fill="currentColor"/><circle cx="22.6" cy="21" r="2.9" fill="currentColor"/>'),
  daily:S('<path d="M5 14h22v12.5H5zM3.5 9h25v5h-25zM16 9v17.5"/><path d="M16 9c-6 0-7.5-5.5-4-5.5 2.6 0 4 3 4 5.5zM16 9c6 0 7.5-5.5 4-5.5-2.6 0-4 3-4 5.5z" fill="currentColor"/>'),
  leaderboards:S('<path d="M10 4h12v8a6 6 0 0 1-12 0zM10 6H5c0 5 2 7 5.4 7M22 6h5c0 5-2 7-5.4 7M16 18v5M10.500 28h11l-1.500-5h-8z"/><path d="M16 7.500v5" />'),
  achievements:S('<path d="M11 18 8 28l8-3.500 8 3.500-3-10"/><circle cx="16" cy="11.500" r="8"/><path d="m16 7.200 1.300 2.700 3 .4-2.200 2.100.6 3-2.700-1.500-2.700 1.500.6-3-2.200-2.100 3-.4z" fill="currentColor" stroke-width="1"/>'),
  settings:S('<circle cx="16" cy="16" r="4.200"/><path d="M13.600 4h4.800l.7 3.500 2.600 1.500 3.400-1.200 2.400 4.200-2.700 2.300v3.400l2.700 2.300-2.400 4.200-3.400-1.200-2.600 1.500-.7 3.500h-4.800l-.7-3.500-2.600-1.500-3.400 1.200-2.400-4.200 2.700-2.300v-3.400L4.500 12l2.400-4.200L10.300 9l2.600-1.500z"/>')};
 var SPK=S('<path d="M5 12.500v7h5l7 5.500V7l-7 5.500z" fill="currentColor"/><path d="M21 12c2 2.200 2 5.800 0 8M24.500 8.500c4 4 4 11 0 15"/>'),MUTE=S('<path d="M5 12.500v7h5l7 5.500V7l-7 5.500z" fill="currentColor"/><path d="m21.500 13 6 6M27.500 13l-6 6"/>');
 /* ---- build ---- */
 [].slice.call(home.children).forEach(function(e){ if(e!==menu&&e!==play&&e!==best&&!(e.classList&&e.classList.contains('hero'))&&e.id!=='hero3dWrap')e.remove(); });
 var shade=document.createElement('div'); shade.id='hmShade'; home.insertBefore(shade,home.firstChild);
 var top=document.createElement('div'); top.id='hmTop'; top.innerHTML='<div class="hmPill" id="hmProfile"><div id="hmBadge">1</div><div id="hmWho"><span>Level 1</span><div id="hmXp"><i></i></div><small></small></div></div><div class="hmPill" id="hmCoins"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="#f08a12"/><circle cx="16" cy="15" r="13" fill="#ffc928"/><circle cx="16" cy="15" r="9.500" fill="none" stroke="#f0a012" stroke-width="2"/><path d="m16 8.800 1.900 3.900 4.300.6-3.100 3 .7 4.200-3.800-2-3.800 2 .7-4.200-3.100-3 4.300-.6z" fill="#fff6c8"/></svg><span>0</span></div><button class="hmPill" id="hmSound" type="button"></button>'; home.appendChild(top);
 var main=document.createElement('div'); main.id='hmMain'; main.innerHTML='__LOGO__<div id="hmTag">DODGE · DRIFT · SURVIVE</div><div id="hmPlayRow"></div>'; home.appendChild(main);
 play.innerHTML='<svg viewBox="0 0 24 26" fill="#fff"><path d="M3 2.600v20.800c0 1.500 1.600 2.300 2.800 1.500l16-10.400c1.100-.7 1.100-2.300 0-3L5.800 1.100C4.600.3 3 1.100 3 2.600z"/></svg><span>PLAY</span>'; $('hmPlayRow').appendChild(play); $('hmPlayRow').appendChild(best);
 var car=document.createElement('button'); car.id='hmCar'; car.type='button'; car.innerHTML='<b></b><span></span>'; car.onclick=function(){ menu.querySelector('[data-menu="garage"]').click(); }; home.appendChild(car); home.appendChild(menu);
 [['garage','Garage','#ff9a2e'],['daily','Daily Reward','#ff5d7d'],['leaderboards','Leaderboard','#ffd23f'],['achievements','Achievements','#4fd6ff'],['settings','Settings','#a9b8e8']].forEach(function(m,i){ var b=m[0]==='daily'?$('dailyBtn'):menu.querySelector('[data-menu="'+m[0]+'"]'); b.innerHTML=ICON[m[0]]+'<span>'+m[1]+'</span>'; b.style.setProperty('--c',m[2]); b.style.setProperty('--i',i); menu.appendChild(b); });
 $('hmSound').onclick=function(e){ e.stopPropagation(); $('muteBtn').click(); sync(); }; $('hmSound').setAttribute('aria-label','Sound');
 highUI=function(){ highEl.textContent='Best: '+highScore; best.innerHTML=highScore?'<small>BEST SCORE</small><b>'+highScore+'</b>':'<small>FIRST RUN</small>Set a record!'; }; highUI();
 function set(e,t){ if(e.textContent!==t)e.textContent=t; }
 function sync(){ var lv=carLevel(),x=lv>=50?500:xpInLevel(); set($('hmBadge'),''+lv); set(top.querySelector('#hmWho span'),'Level '+lv); set(top.querySelector('#hmWho small'),lv>=50?'MAX LEVEL':x+' / 500 XP'); top.querySelector('#hmXp i').style.width=x/5+'%'; set(top.querySelector('#hmCoins span'),currency.toLocaleString('en-US'));
   var s=soundEnabled?'1':'0',b=$('hmSound'); if(b.dataset.s!==s){ b.dataset.s=s; b.innerHTML=soundEnabled?SPK:MUTE; }
   var c=HH_CARS[carType]||{name:'Hustle Ember'}; set(car.children[0],c.name); set(car.children[1],hhTopSpeed()+' km/h  ·  Change ›'); }
 /* ---- live picture behind the menu ---- */
 window.hhHomeCars=function(){ return friends; };
 var T=THREE,W=window.hhWorld,on=false,blend=1,t0=performance.now(),time=0,friends=[],P=new T.Vector3(),Q=new T.Quaternion(),M=new T.Matrix4(),UP=new T.Vector3(0,1,0);
 function shown(){ return home.style.display!=='none'&&!running; }
 function pose(){                                              // low camera behind the car, slowly gliding from side to side
   var tall=camera.aspect<1,a=(tall?-.30:-.44)+Math.sin(time*.22)*(tall?.16:.17),r=(tall?7.6:6.1)+Math.sin(time*.16)*.35,h=(tall?2.5:1.75)+Math.sin(time*.19)*.2,cx=player.position.x,cz=5.2;
   P.set(Math.max(-3.4,cx+Math.sin(a)*r),h,cz+Math.cos(a)*r); var side=tall?0:1.0+Math.max(0,camera.aspect-1.5)*.55; M.lookAt(P,new T.Vector3(cx-side*Math.cos(a),tall?1.05:.86,cz+side*Math.sin(a)-1.2),UP); Q.setFromRotationMatrix(M); return tall?58:46; }
 var fromP=new T.Vector3(),fromQ=new T.Quaternion(),fromF=50;
 window.hhHomeCam=function(){                                  // called by the game camera
   if(shown()){ camera.fov=pose(); camera.updateProjectionMatrix(); camera.position.copy(P); camera.quaternion.copy(Q); fromP.copy(P); fromQ.copy(Q); fromF=camera.fov; blend=0; }
   else if(blend<1&&running&&!(window.hhRoam&&hhRoam.on)){ var k=blend*blend*(3-2*blend),f=camera.fov; camera.fov=fromF+(f-fromF)*k; camera.updateProjectionMatrix(); P.copy(camera.position); Q.copy(camera.quaternion); camera.position.lerpVectors(fromP,P,k); camera.quaternion.copy(fromQ).slerp(Q,k); }
   camera.updateMatrixWorld(true); };
 function enter(){ on=true; document.body.classList.add('hhHome'); obstacles.forEach(function(o){ scene.remove(o); }); powerups.forEach(function(o){ scene.remove(o); }); obstacles=[]; powerups=[]; boostT=0; hasShield=false; shield.visible=false; player.rotation.set(0,0,0); player.position.x=0; player.position.z=0; W.set(10);
   /* the camera floats in lane -2.5, so nobody drives there; one speed per lane, so nobody catches the car in front */
   [['suv',-5,16,.86],['taxi',-5,52,.86],['van',-5,92,.86],['bike',2.5,26,.78],['truck',2.5,60,.78],['hatch',2.5,104,.78]].forEach(function(q){ var o=window.hhTraffic.make(q[0]); o.position.set(q[1],q[2],0); o.userData.f=q[3]; scene.add(o); friends.push(o); });
   home.classList.remove('in'); void home.offsetWidth; home.classList.add('in'); setTimeout(function(){ home.classList.remove('in'); },1100); sync(); highUI(); }
 function leave(){ on=false; document.body.classList.remove('hhHome'); friends.forEach(function(o){ scene.remove(o); }); friends=[]; }
 play.addEventListener('click',function(){ if(running)leave(); });
 var sz=0;
 (function tick(){ requestAnimationFrame(tick); var n=performance.now(),dt=Math.min(Math.max(0,(n-t0)/1000),.1); t0=n;
   if(running){ if(on)leave(); if(blend<1&&!paused)blend=Math.min(1,blend+dt/.9); return; }
   var s=shown(); if(s&&!on)enter(); if(!s){ if(on)leave(); return; }
   var g=$('garageWorkshop').classList.contains('show'); document.body.classList.toggle('hhHome',!g); if(g||document.hidden||$('hhChar')&&$('hhChar').classList.contains('on'))return;
   time+=dt; var d=17*dt; window.hhMoved=(window.hhMoved||0)+d; dashes.forEach(function(q){ q.position.y-=d; if(q.position.y<-16)q.position.y+=q.userData.span||48; if(!q.visible&&q.userData.span)q.visible=true; });
   friends.forEach(function(o){ window.hhTraffic.spin(o,o.userData.axles,o.userData.wheelR,d); o.position.y-=d*o.userData.f*.42; if(o.position.y<-24)o.position.y+=125; });
   if(player.userData.wheels)player.userData.wheels.forEach(function(w){ w.rotation.x-=Math.min(.55,d/.3); });
   player.position.x=Math.sin(time*.5)*.12; player.rotation.z=-Math.cos(time*.5)*.012; player.position.z=0;
   var cv=renderer.domElement; if(Math.abs(cv.clientWidth-innerWidth)>1||Math.abs(cv.clientHeight-innerHeight)>1)renderer.setSize(innerWidth,innerHeight); camera.aspect=innerWidth/innerHeight;
   renderer.render(scene,camera); if(++sz%12===0)sync(); })();
 /* ---- settings window ---- */
 window.hhSettingsUI=function(box){ box.innerHTML='<button class="hmRow'+(soundEnabled?' on':'')+'" id="hmSnd" type="button"><span>Sound</span><i class="hmSw"></i></button><div class="hmRow hmGfx"><div class="hmGt"><span>Graphics</span><small id="hmGn"></small></div><div class="hmSeg" role="radiogroup" aria-label="Graphics"><button type="button" role="radio" data-g="low">Low</button><button type="button" role="radio" data-g="medium">Medium</button><button type="button" role="radio" data-g="high">High</button></div></div><button class="hmRow" id="hmHelp" type="button"><span>How to Play</span><span>›</span></button>';
   $('hmSnd').onclick=function(){ $('muteBtn').click(); this.classList.toggle('on',soundEnabled); sync(); }; $('hmHelp').onclick=function(){ $('secondaryPanel').style.display='none'; window.hhOpenHelp(); };
   var NOTE={low:'Fastest. Best for slow phones',medium:'Good look, uses less power',high:'Best look, all light effects'},gb=box.querySelectorAll('.hmSeg button');
   function gfx(){ var k=window.hhGraphics?hhGraphics.get():'high'; gb.forEach(function(b){ var on=b.getAttribute('data-g')===k; b.classList.toggle('sel',on); b.setAttribute('aria-checked',on); }); $('hmGn').textContent=NOTE[k]; }
   gb.forEach(function(b){ b.onclick=function(){ if(window.hhGraphics)hhGraphics.set(b.getAttribute('data-g')); gfx(); }; }); gfx(); };
 sync();
})();
</script>
