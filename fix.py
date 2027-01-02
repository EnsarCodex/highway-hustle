s=open('original.html',encoding='utf-8',newline='').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a,s.count(a)); s=s.replace(a,b)
r("8.5 + (Math.random() - 0.5) * sh, 13.5 + 1.8 * vfrac);","8.5 + (Math.random() - 0.5) * sh, 13.5 + (camera.aspect < 1 ? 6 : 4) + 1.8 * vfrac); // camera further back so the player's car is easy to see")
r("obstacles.filter(o=>{if(o.position.y<-12)","obstacles.filter(o=>{if(o.position.y<-21)")
r("powerups.filter(p=>{if(p.position.y<-12)","powerups.filter(p=>{if(p.position.y<-21)")
r("position:fixed;left:50%;bottom:14%;transform:translateX(-50%);z-index:99999;","position:fixed;left:50%;top:var(--hhToastTop,64px);transform:translateX(-50%);z-index:99999;")
r('mats.bridge);deck.position.z=6.2;g.add(deck);put(g,0,y)','mats.bridge);deck.position.z=6.2;g.add(deck);g.scale.z=1.7;put(g,0,y)')
r('line.position.set(i*3.5,-.13,6.4);g.add(line)}put(g,0,y)','line.position.set(i*3.5,-.13,6.4);g.add(line)}g.scale.z=1.7;put(g,0,y)')
r('vfrac+dt*(gI<3?.075-.009*gI:.056-.007*gI)','vfrac+dt*2.3*(gI<3?.075-.009*gI:.056-.007*gI)')

# calmer engine at top speed
r("var ac=null,o1,o2,o3,g3,lp,g,g2,ready=false,curCar=null,bm=0;","var ac=null,o1,o2,o3,g3,lp,g,g2,ready=false,curCar=null,bm=0,cr=0;")
r("    bm+=((boostT>0?1:0)-bm)*0.12; ","    cr+=(Math.max(0,Math.min(1,(v-0.88)/0.08))-cr)*0.08; rpm*=1-0.55*cr;     // near top speed the engine settles into a calm cruise\n    bm+=((boostT>0?1:0)-bm)*0.12; ")
r("*(1+0.85*bm);","*(1+0.35*bm);")
r("lp.frequency.setTargetAtTime(V.lp0+rpm*V.lpR+(thr?V.lpT:0)+3200*bm,t,0.05);","lp.frequency.setTargetAtTime((V.lp0+rpm*V.lpR+(thr?V.lpT:0))*(1-0.55*cr)+700*bm,t,0.05); lp.Q.setTargetAtTime(4-3*cr,t,0.1);")
r("on?0.55*bm:0","on?0.12*bm:0")
r("*V.vol*(1+0.3*bm):0;","*V.vol*1.3*(1+0.3*bm)*(1-0.15*cr):0;")
# real-time speed on slow devices
r("const dt=Math.min((now-lastTime)/1000,.05);lastTime=now;","const realDt=Math.min(Math.max(0,(now-lastTime)/1000),.3),dt=Math.min(realDt,.1);lastTime=now;")
r("vfrac+dt*2.3*(gI<3?","vfrac+realDt*2.3*(gI<3?")
r("var dt = Math.min((now - lastT) / 1000, 0.05);","var dt = Math.min((now - lastT) / 1000, 0.1);")
r("var now=performance.now(), dt=Math.min((now-last)/1000,.05); last=now;","var now=performance.now(), dt=Math.min((now-last)/1000,.1); last=now;")
r("const now=performance.now(),dt=Math.min(.05,(now-prev)/1000);prev=now;","const now=performance.now(),dt=Math.min(.1,(now-prev)/1000);prev=now;")
r("let now=performance.now(),dt=Math.min(.05,(now-clock)/1000);clock=now;","let now=performance.now(),dt=Math.min(.1,(now-clock)/1000);clock=now;",2)
# do not draw the home car or garage while they are hidden
r("    hero.fit();\n    hero.renderer.render(hero.scene, hero.camera);","    var garOn = document.getElementById('garageWorkshop').classList.contains('show');\n    var homeOn = !garOn && document.getElementById('startscreen').style.display !== 'none';\n    if (homeOn){ hero.fit(); hero.renderer.render(hero.scene, hero.camera); }\n    if (!garOn) return; // garage is hidden: skip all its work")
css='''<!-- CAR VIEW FIX: messages at the top, smaller gauges when the phone is upright -->
<style>
@media (orientation:portrait){
  :root{--hhToastTop:116px}
  #hhToast{font-size:14px!important;padding:10px 16px!important}
  #hhSpeedo{width:92px!important;height:92px!important;left:8px!important;bottom:14px!important}
  #hhRpmGauge{width:92px!important;height:92px!important;left:104px!important;bottom:14px!important}
  #hhSteerControls{bottom:118px!important}
}
@media (orientation:portrait) and (max-height:700px){
  #hhSpeedo{width:76px!important;height:76px!important}
  #hhRpmGauge{width:76px!important;height:76px!important;left:88px!important}
  #hhSteerControls{bottom:98px!important}
  #hhSteerControls .hhSteerArrow{height:48px!important}
}
/* tablets on their side: arrows sit just above the big gauges */
@media (orientation:landscape) and (min-height:651px){
  :root{--hhToastTop:104px}
  #hhSteerControls{bottom:184px!important}
}
</style>
'''
r('<meta name=viewport content="width=device-width,initial-scale=1">','<meta name=viewport content="width=device-width,initial-scale=1"><title>Highway Hustle</title><meta name="claude:search" content="Highway Hustle is a 3D endless driving game. Steer between lanes, use gas and brake, honk the horn to move traffic, collect coins and upgrade cars in a garage. An arcade highway racer with touch controls.">')
i=s.rindex('</html>'); s=s[:i]+css+s[i:]
from garfix import cut
s=cut(s)
from manfix import mech
s=mech(s)
from carfix import car
s=car(s)
from worldfix import world
s=world(s)
MEM="""<script>
/* when the browser blocks saving (file previews), remember things while the game is open */
(function(){
  try{ var k='hhTest'; localStorage.setItem(k,'1'); localStorage.removeItem(k); return; }catch(e){}
  window.hhMem=true;
  var m=new Map();
  var mem={getItem:function(k){k=String(k);return m.has(k)?m.get(k):null},setItem:function(k,v){m.set(String(k),String(v))},removeItem:function(k){m.delete(String(k))},clear:function(){m.clear()},key:function(i){var a=Array.from(m.keys());return i<a.length?a[i]:null},get length(){return m.size}};
  try{ Object.defineProperty(window,'localStorage',{value:mem,configurable:true}); }catch(e){}
})();
</script>"""
i=s.index('<style'); assert i<s.index('<script'); s=s[:i]+MEM+s[i:]
# new chase camera (drive.js) and new driving screen (hud.js)
r("    camera.lookAt(camX * 0.8, 0.3, -14);","    camera.lookAt(camX * 0.8, 0.3, -14); if (window.hhChase) hhChase(dt);")
i=s.rindex('</html>'); s=s[:i]+open('hud.js',encoding='utf-8').read()+s[i:]
# damage cost (pay.js): continue the same run. hhPaid = score that was already turned into coins and XP, so nothing is paid twice
r("function endGame(){running=false;paused=false;carXP+=Math.floor(score);","var hhPaid=0,hhFixN=0,hhSafe=0;\nfunction endGame(){running=false;paused=false;const fresh=Math.max(0,Math.floor(score)-hhPaid);hhPaid+=fresh;carXP+=fresh;")
r("const earn=Math.floor(fs*(1+cashLevel*.10));","const earn=Math.floor(fresh*(1+cashLevel*.10));")
r("function reset(){lastColorStage=-1;","function reset(){hhPaid=0;hhFixN=0;hhSafe=0;lastColorStage=-1;")
r("if(o.userData.lethal){if(hasShield){","if(o.userData.lethal){if(hhSafe>0){scene.remove(o);obstacles.splice(i,1)}else if(hasShield){")
r("else{endGame();break}","else{window.hhCrashO=o;endGame();break}")
# REAL SPEED (January): the road under the car now moves like the number on the dial (and a bit more). traffic keeps its old timing
r("window.hhMoved=(window.hhMoved||0)+eff*dt;","const hhRd=eff*dt*hhRoadK();window.hhMoved=(window.hhMoved||0)+hhRd;")
r("dashes.forEach(d=>{d.position.y-=eff*dt;","dashes.forEach(d=>{d.position.y-=hhRd;")
r("if(window.hhFlow)hhFlow(dt);","if(window.hhOdo)hhOdo(eff*dt);if(window.hhFlow)hhFlow(dt);if(window.hhSafeTick)hhSafeTick(dt);")
r("      used=false; msg('');  ","      if(hhFixN>0&&used)return r;                            // one spin per run, also after a repair\n      used=false; msg('');  ")
i=s.rindex('</html>'); s=s[:i]+open('pay.js',encoding='utf-8').read()+s[i:]
r("(Math.floor(score/100)*1.0);","Math.min(14,Math.floor(score/100)*1.0);")   # the road never gets too fast to see what is coming
# 5 lanes all the time, no booster lane
r("LANES=[-5,-2.5,0,2.5];","LANES=[-5,-2.5,0,2.5,5];"); r("maxLane=3,","maxLane=4,")
r("var RX=4.15, ZLEN","var RX=6.6, ZLEN"); r("  LANES[4]=5.25;\n","")
r("if(score>=nextBoost){ spawnZone(); nextBoost+=500; }","")
i=s.index("  /* ---- booster pad ---- */"); j=s.index("  /* ---- top HUD: score + distance to the booster ---- */"); s=s[:i]+"  var zones=[];\n"+s[j:]
i=s.index("      zones=zones.filter(function(z){"); j=s.index("    return _r.call(renderer,s,c);",i); s=s[:i]+"      maxLane=4; minLane=0;\n    }\n"+s[j:]
r("G=[-5,-2.5,0,2.5];","G=[-5,-2.5,0,2.5,5];")
# NOS (nos.js)
r("let eff=speed*vfrac*SPEEDK;if(boostT>0){boostT-=dt;vfrac=Math.min(1,vfrac+dt*3);","if(window.hhNosTick)hhNosTick(dt);let eff=speed*vfrac*SPEEDK;if(boostT>0){boostT-=dt;vfrac=Math.min(1,vfrac+dt*.9);")
r("if(p.userData.type==='shield'){hasShield=true;","if(p.userData.type==='nos')hhNos.bottle();if(p.userData.type==='shield'){hasShield=true;")
r("function reset(){hhPaid=0;","function reset(){if(window.hhNos)hhNos.reset();hhPaid=0;")
r("['boost','🚀','Booster Rider','Hit a booster pad.',200]","['boost','🚀','NOS Rider','Use NOS during a run.',200]"); r("if(boostT>2)unlock('boost');","if(window.hhNos&&hhNos.on())unlock('boost');")
i=s.rindex('</html>'); s=s[:i]+open('nos.js',encoding='utf-8').read()+open('hand.js',encoding='utf-8').read()+s[i:]
# gearbox: one model for sound, gauge and dashboard
r("if(window.hhSafeTick)hhSafeTick(dt);","if(window.hhSafeTick)hhSafeTick(dt);hhBox.tick(dt,vfrac,(!!thr&&!brk)||boostT>0,boostT>0,slipTimer>0);")
r("function reset(){if(window.hhNos)hhNos.reset();","function reset(){if(window.hhNos)hhNos.reset();hhBox.reset();")
# fair traffic: gets harder with score, but there is always an open path (planned in world.js)
r("const trafficSpawnDelay=Math.max(0.20,1.05-(trafficStage*0.14));","const trafficSpawnDelay=Math.max(0.19,0.84-(trafficStage*0.088));")
r("  if(trafficStage>=4&&Math.random()<Math.min(0.12+(trafficStage-4)*0.06,0.55)) spawnObstacle();\n","")
# new Spin & Win (wheel.js)
r("    cv.style.transform='rotate('+rot+'deg)';","    cv.style.transform='rotate('+rot+'deg)'; if(window.hhSpinGo)hhSpinGo();")
r("msg('🎉 You won '+amt+' coins!');","msg('You won $'+amt.toLocaleString('en-US')+'!'); if(window.hhSpinWon)hhSpinWon(amt);")
r("'✔ Spun — play again for another'","'NEXT SPIN: NEXT RUN'")
r("gb2.textContent='🎡 Spin used'","gb2.textContent='Spin used'")
r("g2.textContent='🎡 Spin & Win'","g2.textContent='Spin & Win'")
r("gb.textContent='🎡 Spin & Win';","gb.textContent='Spin & Win';")
r("g1.innerHTML='▶ Watch ad &amp; spin';","g1.innerHTML='WATCH AD &amp; SPIN';")
r('id="spinGo">▶ Watch ad &amp; spin<','id="spinGo">WATCH AD &amp; SPIN<')
r("panel.style.display='flex'; }\n  // also offer","panel.style.display='flex'; if(window.hhSpinOpen)hhSpinOpen(); }\n  // also offer")
i=s.rindex('</html>'); s=s[:i]+open('wheel.js',encoding='utf-8').read()+s[i:]
r("document.getElementById('startBtn').onclick=()=>{","document.getElementById('startBtn').onclick=()=>{if(window.hhMaps&&!hhMaps.ready())return hhMaps.open();")
# real steering (drive.js): no more jumps from lane to lane
r("function move(d){if(!running||paused||slipTimer>0)return;playerLane=Math.max(minLane,Math.min(maxLane,playerLane+d));playerX=LANES[playerLane]}","")
r("if(e.key==='ArrowLeft'||e.key==='a'||e.key==='A')move(-1);if(e.key==='ArrowRight'||e.key==='d'||e.key==='D')move(1)","")
r("{playerLane=Math.max(minLane,Math.min(maxLane,playerLane+(Math.random()<.5?-1:1)));playerX=LANES[playerLane];slipTimer=.6}"," hhSlip();")
r("<o.userData.halfW+.55&&Math","<o.userData.halfW+.50&&Math")
r("'coin'?.85+magnetLevel*.55:.85)","'coin'?1.05+magnetLevel*.55:1.05)")
r(" attach('hhSteerLeft',-1);attach('hhSteerRight',1);\n","")
# maps (maps.js + the seasons in world.js). map pictures: maps.json
r("const earn=Math.floor(fresh*(1+cashLevel*.10));","const mapB=window.hhMaps?hhMaps.bonus():0,earn=Math.floor(fresh*(1+cashLevel*.10)*(1+mapB));")
r("' 💰 coins earned</small>'","' 💰 coins earned'+(mapB?' ('+hhMaps.name()+' +'+mapB*100+'%)':'')+'</small>'")
i=s.rindex('</html>'); s=s[:i]+open('maps.js',encoding='utf-8').read().replace('__MAPPICS__',open('maps.json').read())+s[i:]
# every map has its own song (song/make.py writes them)
import base64 as b64s
i=s.rindex('</html>'); s=s[:i]+''.join('<script type="text/plain" id="hhSong_'+k+'">'+__import__('b91').enc(open('music/'+k+'.ogg','rb').read())+'</script>\n' for k in ('summer','fall','snow','desert','neon'))+s[i:]
# small fixes (small.js): settings in the pause menu, very small phones, commas
r("getElementById('pauseScore').textContent=Math.floor(score);","getElementById('pauseScore').textContent=Math.floor(score).toLocaleString('en-US');")
r("getElementById('pauseBest').textContent=highScore;","getElementById('pauseBest').textContent=highScore.toLocaleString('en-US');")
r("getElementById('pauseCash').textContent='$'+currency;","getElementById('pauseCash').textContent='$'+currency.toLocaleString('en-US');")
r("innerHTML='Score: '+fs+(earn>0?'<br><small style=\"color:#ffd93b\">+'+earn+'","innerHTML='Score: '+fs.toLocaleString('en-US')+(earn>0?'<br><small style=\"color:#ffd93b\">+'+earn.toLocaleString('en-US')+'")
r("refreshSoundButtons();showPauseDetails('settings')});","refreshSoundButtons()});")
r("""Your Best Score</div><div class="menuStat">'+highScore+'""","""Your Best Score</div><div class="menuStat">'+highScore.toLocaleString('en-US')+'""")
i=s.rindex('</html>'); s=s[:i]+open('small.js',encoding='utf-8').read()+s[i:]
# UPGRADES 2.0 (December 31): one place for the numbers, used by the game, the garage and the help
r("function carStat(k){","""function hhTopSpeed(){return 145+carStat('top')+carStat('engine')*3+Math.min(20,engineLevel)*8}
function hhRoadK(){var b=boostT>0,top=.36*hhTopSpeed()*(b?1.3:1)*(1+Math.min(1,Math.max(0,speed-hhSpeed0())/14)*.25);return Math.max(1,Math.min(135,top)/(speed*SPEEDK*(b?1.45:1)))}
function hhSpeed0(){return 9+carStat('top')*.062+carStat('engine')*.35+Math.min(20,engineLevel)*.5}
function hhSideMax(){return Math.min(18,9.2+carStat('handling')*.32+Math.min(20,handlingLevel)*.38)}
function hhNosFill(){return 45/(1+Math.min(20,turboLevel)*.15)}
function hhMagR(){return 2.2+Math.min(20,magnetLevel)*.5}
function hhCoinPay(){return 50+cashLevel*5}
function hhSlowTime(){return 4+slowLevel*1.5}
/* the magnet: coins in front of the car fly to it */
function hhMagnet(p,dt){if(!magnetLevel||p.userData.type!=='coin')return;const dx=player.position.x-p.position.x,dy=p.position.y-player.position.y,L=Math.min(20,magnetLevel);if(Math.abs(dx)>hhMagR()||dy<-1.5||dy>6+L*.8)return;const k=1-Math.exp(-dt*(9+L*.6));p.position.x+=dx*k;p.position.y-=Math.min(Math.max(0,dy),dt*(4+L*.5))}
function carStat(k){""")
r("145+carStat('top')+(engineLevel+carStat('engine'))*3","hhTopSpeed()",2)
r("speed=9+carStat('top')*.062+(engineLevel+carStat('engine'))*.35","speed=hhSpeed0()",2)
r("armorReady=(armorLevel+carStat('armor'))>0;","armorReady=Math.min(3,armorLevel)+carStat('armor');")
r("else if(armorReady){armorReady=false;","else if(armorReady){armorReady--;hhToast(armorReady?'\\U0001F6E1\\uFE0F Armor saved you! '+armorReady+' left':'\\U0001F6E1\\uFE0F Armor saved you!');")
r("if(prevArmor&&!armorReady&&running)fx.save();","if(prevArmor>armorReady&&running)fx.save();")
r("const p=powerups[i];if(Math.abs(p.position.x-player.position.x)<(p.userData.type==='coin'?1.05+magnetLevel*.55:1.05)&&Math.abs(p.position.y-player.position.y)<(p.userData.type==='coin'?1.5+magnetLevel*.8:1.5))","const p=powerups[i];hhMagnet(p,dt);if(Math.abs(p.position.x-player.position.x)<1.05&&Math.abs(p.position.y-player.position.y)<1.5)")
r("score+=50;currency+=50;","score+=50;currency+=hhCoinPay();")
r("slowmoTimer=4+slowLevel*1.5","slowmoTimer=hhSlowTime()")
r("score+=dt*10*Math.max(vfrac,.1);","score+=dt*10*Math.max(vfrac,.1)*(slowmoTimer>0?1+slowLevel*.10:1);")
r("vfrac+realDt*2.3*(gI<3?","vfrac+realDt*2.3*(1+Math.min(20,engineLevel)*.01)*(gI<3?")
# own layout for phones held sideways (phone.js)
i=s.rindex('</html>'); s=s[:i]+open('phone.js',encoding='utf-8').read()+s[i:]
# quitting saves the run, leaving the game pauses it, top buttons work with a second finger (safe.js)
r("function endGame(){running=false;paused=false;const fresh","""function hhBank(){const fresh=Math.max(0,Math.floor(score)-hhPaid);if(!fresh)return 0;hhPaid+=fresh;carXP+=fresh;store.set('hhCarXP',carXP);const earn=Math.floor(fresh*(1+cashLevel*.10)*(1+(window.hhMaps?hhMaps.bonus():0)));currency+=earn;store.set('highwayHustleCurrency',currency);updateCurrency();const fs=Math.floor(score),old=highScore;if(fs>old){highScore=fs;store.set('highwayHustleHighScore',fs);highUI();if(old>0&&window.hhRoller)hhRoller()}return earn}
function endGame(){running=false;paused=false;const fresh""")
r("if(prior>0&&highScore>prior)unlock('roller'); return r; }; }","if(prior>0&&highScore>prior)unlock('roller'); return r; }; } window.hhRoller=function(){unlock('roller')};")
r("quitHomeBtn.addEventListener('click',quitToHome);","quitHomeBtn.addEventListener('click',()=>quitToHome());")
# leaderboard on this device (board.js). the old one needed a claude.ai account
i=s.index('/* ---- Global leaderboard'); a=s.rindex('<script>',0,i); b=s.index('</script>',i)+9; s=s[:a]+s[b:]
r('<div class="menuItem" id="hhLB">🌎 Global Leaderboard<br>Loading…</div>','<div class="menuItem" id="hhLB"></div>'); r("title.textContent='Leaderboards'","title.textContent='Leaderboard'")
r("if(!fresh)return 0;hhPaid+=fresh;","if(!fresh)return 0;if(window.hhTopRun)hhTopRun();hhPaid+=fresh;")
# Spin & Win: no fake ad. one free spin for each run with 200 score or more
i=s.index("   +'#adLayer{position:absolute"); j=s.index("  document.head.appendChild(css);",i); s=s[:i]+"   ;\n"+s[j:]
i=s.index("   +'<div id=\"adLayer\">"); j=s.index("  document.body.appendChild(panel);",i); s=s[:i]+"   +'</div>';\n"+s[j:]
i=s.index("  function watchAd(){"); j=s.index("  document.getElementById('spinGo').onclick",i); s=s[:i]+s[j:]
r("if(spinning||used)return; spinning=true; this.disabled=true; msg(''); watchAd(); };","if(spinning||used)return; spinning=true; this.disabled=true; msg(''); spin(); };")
r('WATCH AD &amp; SPIN<','SPIN NOW<'); r('Watch 1 ad to spin the wheel for bonus coins.','One free spin for this run.'); r("g1.innerHTML='WATCH AD &amp; SPIN';","g1.innerHTML='SPIN NOW';")
r("if(g2){g2.disabled=false;g2.style.opacity='1';g2.textContent='Spin & Win';}","if(g2){var far=Math.floor(score)>=200;g2.disabled=!far;g2.style.opacity=far?'1':'.55';g2.textContent=far?'Spin & Win':'Spin: score 200';}")
i=s.rindex('</html>'); s=s[:i]+open('board.js',encoding='utf-8').read()+s[i:]
i=s.rindex('</html>'); s=s[:i]+open('safe.js',encoding='utf-8').read()+s[i:]
# mode screen and missions (modes.js)
i=s.rindex('</html>'); s=s[:i]+open('modes.js',encoding='utf-8').read()+s[i:]
# police: lights and siren (police.js)
i=s.rindex('</html>'); s=s[:i]+open('police.js',encoding='utf-8').read()+s[i:]
# Free Roam city (roam.js)
i=s.rindex('</html>'); s=s[:i]+open('roam.js',encoding='utf-8').read().replace('/*LIFE*/',open('life.js',encoding='utf-8').read().replace('/*HELI*/',open('heli.js',encoding='utf-8').read()).replace('/*TRACK*/',open('track.js',encoding='utf-8').read()).replace('/*RACE*/',open('race.js',encoding='utf-8').read()).replace('/*NAV*/',open('nav.js',encoding='utf-8').read())+open('foot.js',encoding='utf-8').read().replace('/*AVATAR*/',open('avatar.js',encoding='utf-8').read()).replace('/*GEAR*/',open('gear.js',encoding='utf-8').read())+open('items.js',encoding='utf-8').read()+open('jail.js',encoding='utf-8').read()+open('shop.js',encoding='utf-8').read().replace('/*BANK*/',open('bank.js',encoding='utf-8').read())+open('gun.js',encoding='utf-8').read()+open('cops.js',encoding='utf-8').read())+s[i:]
# keys, controllers, turn signals, button editor (ctl.js). keys.js comes first on the page, see below
i=s.rindex('</html>'); s=s[:i]+open('ctl.js',encoding='utf-8').read()+open('charpage.js',encoding='utf-8').read()+s[i:]
# real walls, windows and leaves (real.js), inside world.js
r('/*REAL*/',open('real.js',encoding='utf-8').read())
# loading screen (loading.html): first thing on the page, hides the old menu while the file loads
LS="""<style>
html{background:#0d1229!important}html:not(.hhReady) body{background:#0d1229!important}
html:not(.hhReady) body>*:not(#hhLoad){visibility:hidden!important}
#hhLoad{position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;margin:0;background:radial-gradient(circle at 50% 42%,#2a3672 0,#141b3d 46%,#0a0e22 100%);touch-action:none;user-select:none;-webkit-user-select:none;transition:opacity .35s}
#hhLoad.bye{opacity:0;pointer-events:none}#hhLoad svg{display:block;width:min(74vw,460px,110vh);height:auto;filter:drop-shadow(0 12px 20px rgba(0,0,0,.45))}
#hhLoadBar{width:min(52vw,280px);height:10px;border-radius:10px;background:rgba(255,255,255,.14);overflow:hidden}#hhLoadBar i{display:block;width:40%;height:100%;border-radius:10px;background:linear-gradient(90deg,#ff7a17,#ffd23a);animation:hhLd 1.1s ease-in-out infinite alternate;will-change:transform}
@keyframes hhLd{from{transform:translateX(-10%)}to{transform:translateX(160%)}}#hhLoad p{margin:-8px 0 0;font:italic 800 17px/1 'Arial Narrow',Arial,sans-serif;letter-spacing:.3em;color:#ffd45c}
</style>
"""
i=s.index('<style'); s=s[:i]+LS+s[i:]
i=s.index('<body>')+6; assert i<s.index('<div'); logo=open('logo.svg').read().replace('id="hhLogo"','id="hhLoadLogo"').replace('lgA','ldA').replace('lgB','ldB').replace('lgC','ldC')
s=s[:i]+open('keys.js',encoding='utf-8').read()+open('loading.html',encoding='utf-8').read().replace('__LOGO__',logo)+s[i:]
# three.js r128 goes inside the file, so the game works without internet (last step, so no other patch can touch it)
T=open('three.min.js',encoding='utf-8',newline='').read(); assert '</script' not in T.lower()
r('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>','<script>'+T+'</script>')
# the realistic cars (lite.js), packed. the unpacker is only needed in the readable file, the small file has its own
import b91,subprocess,os
INF=subprocess.run(['node','-e',"console.log(require(process.argv[1]+'/node_modules/esbuild').buildSync({stdin:{contents:\"import{inflateSync,unzlibSync}from'fflate';window.hhInflate=inflateSync\",resolveDir:process.argv[1]},bundle:true,minify:true,format:'iife',write:false,target:'es2019'}).outputFiles[0].text.trim())",os.environ.get('HH_MIN','/home/claude/min')],capture_output=True,text=True,check=True).stdout.strip()
CAR='<script type="text/plain" id="hhEmber">'+b91.enc(open('ember.bin','rb').read()[2:-4])+'</script>\n'
k=s.index('<body>')+6; s=s[:k]+'\n<script>/*unpack*/'+b91.JS+INF+'</script>\n'+CAR+s[k:]
r("pickup:{name:'Red Racer',price:0,desc:'Balanced sports coupe. Your starter car.","pickup:{name:'Hustle Ember',price:0,desc:'Realistic sports coupe. Your starter car.")
# the readable game goes to Highway_Hustle_open.html (for searching mistakes), the small packed game to Highway_Hustle.html
open('Highway_Hustle_open.html','w',encoding='utf-8',newline='').write(s)
__import__('pack').pack(s)
