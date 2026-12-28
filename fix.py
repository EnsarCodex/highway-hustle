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
  var m=new Map();
  var mem={getItem:function(k){k=String(k);return m.has(k)?m.get(k):null},setItem:function(k,v){m.set(String(k),String(v))},removeItem:function(k){m.delete(String(k))},clear:function(){m.clear()},key:function(i){var a=Array.from(m.keys());return i<a.length?a[i]:null},get length(){return m.size}};
  try{ Object.defineProperty(window,'localStorage',{value:mem,configurable:true}); }catch(e){}
})();
</script>"""
i=s.index('<style'); assert i<s.index('<script'); s=s[:i]+MEM+s[i:]
open('Highway_Hustle.html','w',encoding='utf-8',newline='').write(s)
