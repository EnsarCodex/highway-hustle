import re
def world(s):
    def r(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(a[:80],s.count(a)); s=s.replace(a,b)
    r("  window.hhRacer={\n",open('traffic.js',encoding='utf-8').read().replace('/*TIN*/',open('tin.js',encoding='utf-8').read()).replace('/*PEOPLE*/',open('people.js',encoding='utf-8').read())+"  window.hhRacer={\n")
    r("race=(g===window.player);","race=false;")
    # old scenery + the two old light/scenery scripts go away
    i=s.index("<!-- FIXED SCENERY"); j=s.index("</script>",i)+9; s=s[:i]+s[j:]
    for _ in range(2):
        k=s.index("console.info('Highway Hustle graphics remaster:"); i=s.rindex("<script>",0,k); j=s.index("</script>",k)+9; s=s[:i]+s[j:]
    n=s.count("o.children.length>35"); assert n>=1; s=s.replace("o.children.length>35","o.children.length>1e9")
    r("dashes.forEach(d=>{d.position.y-=eff*dt;","window.hhMoved=(window.hhMoved||0)+eff*dt;if(window.hhFlow)hhFlow(dt);dashes.forEach(d=>{d.position.y-=eff*dt;")
    r("o.position.y-=eff*dt*o.userData.speedFactor;","o.position.y-=eff*dt*(o.userData.f||o.userData.speedFactor);")
    r("if(free(lx,o)){","if(free(lx,o)&&(!window.hhLanesClear||hhLanesClear(o,lx))){")
    r("      setTimeout(function(){ if(go&&go.style.display==='block'&&panel.style.display!=='flex')openSpin(); },1100);","")   # wheel opens only from its button
    # light effects engine: must exist before the first renderer. hhRaw = the plain draw, below all the other wrappers
    fx=open('fx.js',encoding='utf-8').read(); fx=fx[fx.index("(function(){"):fx.rindex("</script>")]
    r("var scene=new THREE.Scene();scene.background",fx+"var scene=new THREE.Scene();scene.background")
    import re as _re
    m=_re.search(r"var renderer=new THREE\.WebGLRenderer\(\{antialias:true\}\);",s); assert m
    s=s[:m.start()]+"var renderer=new THREE.WebGLRenderer({antialias:!window.WebGL2RenderingContext,powerPreference:'high-performance'});renderer.hhRaw=renderer.render;renderer.render=function(sc,c){return renderer.hhDraw?renderer.hhDraw(sc,c,renderer.hhRaw):renderer.hhRaw(sc,c)};"+s[m.end():]
    r("    var ren2 = new THREE.WebGLRenderer({ antialias: true, alpha: bgColor === null });","    var ren2 = new THREE.WebGLRenderer({ antialias: true, alpha: bgColor === null }); ren2.hhRaw = ren2.render;")
    # smooth steering + inside view
    r("player.position.x+=(playerX-player.position.x)*Math.min(dt*(12+(handlingLevel+carStat('handling'))*1.8),1);","hhSteer(dt);")
    r("playerX=LANES[2];player.position.x=playerX;","playerX=LANES[2];player.position.x=playerX;if(window.hhSteerReset)hhSteerReset();")
    # the picture was drawn two times per frame (two loops ran side by side): keep exactly one loop
    n=s.count("requestAnimationFrame(loop)"); assert n==4,n; s=s.replace("requestAnimationFrame(loop)","nextLoop()")
    r("function loop(now){","var loopQ=false;function nextLoop(){if(loopQ)return;loopQ=true;requestAnimationFrame(loop)}\nfunction loop(now){loopQ=false;")
    # pothole + oil animations
    r("if(o.userData.type==='hole')score=Math.max(0,score-20);else{","const lost=Math.min(20,Math.floor(score));if(o.userData.type==='hole')score=Math.max(0,score-20);else{")
    r("slipTimer=.6}scene.remove(o);obstacles.splice(i,1)}","slipTimer=.6}scene.remove(o);obstacles.splice(i,1);if(window.hhHit)hhHit(o,lost)}")
    r("8.5 + (Math.random() - 0.5) * sh,","8.5 + (window.hhJolt || 0) + (Math.random() - 0.5) * sh,")
    # real car sound
    k=s.index("var VOICE={"); i=s.rindex("<script>",0,k)+8; j=s.index("</script>",k); s=s[:i]+"\n"+open('sound.js',encoding='utf-8').read()+s[j:]
    r("crash(){noise(.35,.30);tone(95,.42,'sawtooth',.25)}","crash(){if(window.hhPlayHit)hhPlayHit('crash')}")
    # new song (made for this game, stored inside the page)
    import base64
    r(" function startMusic(){wake();if(musicTimer)return;musicTimer=setInterval(musicTick,250)}",open('songplay.js',encoding='utf-8').read().replace('__LOOPS__',__import__('json').dumps(dict(home=48*4*60/118,**__import__('json').load(open('song/loops.json'))))))
    r(" function stopMusic(){if(musicTimer){clearInterval(musicTimer);musicTimer=null}}","")
    i=s.index(" function musicTick(){"); j=s.index(" let song=null"); s=s[:i]+s[j:]
    r("<!-- HIGHWAY HUSTLE AUDIO PACK: appended only -->","<script type=\"text/plain\" id=\"hhSong\">"+base64.b64encode(open('song/song.mp3','rb').read()).decode()+"</script>\n<!-- HIGHWAY HUSTLE AUDIO PACK -->")
    # new How to Play
    i=s.index("<!-- FOCUS STEP 3: HOW TO PLAY BUTTON -->"); j=s.index("</script>",i)+9
    s=s[:i]+open('help.js',encoding='utf-8').read().replace('__PICS__',open('pics.json').read())+s[j:]
    i=s.index('<div class="hint">'); j=s.index('</div>',i)+6; s=s[:i]+s[j:]
    # new garage menu
    r("    gar.camera.lookAt(0, 1.8, -0.8);","    gar.camera.lookAt(0, 1.8, -0.8);\n    if (window.hhGarCam) hhGarCam(gar.camera, gar.renderer.domElement);")
    r("document.getElementById('status').textContent='🛡️ Armor saved you!'}else{endGame();break}","document.getElementById('status').textContent='🛡️ Armor saved you!'}else if(window.hhUseKit&&hhUseKit()){scene.remove(o);obstacles.splice(i,1)}else{endGame();break}")
    gs=open('garage_ui.js',encoding='utf-8').read().replace('__GPICS__',open('gpics.json').read())
    # the old flat home-screen car is gone: stop its code from recoloring the new logo and menu pictures
    i=s.index(" document.querySelectorAll('#startscreen svg rect[x=\"18\"]"); j=s.index(" const pl=document.getElementById('playerLevel')",i); s=s[:i]+s[j:]
    # new home screen
    r("if (homeOn){ hero.fit(); hero.renderer.render(hero.scene, hero.camera); }","")
    r("btn.addEventListener('click',e=>{e.stopPropagation();show(btn.dataset.menu)});","if(btn.dataset.menu)btn.addEventListener('click',e=>{e.stopPropagation();show(btn.dataset.menu)});")
    r("  if(!state().claimed)setTimeout(function(){ if(!running)open(); },700);   // pop up once when the game opens\n","")
    r("    grassTex.offset.y += eff * dt * 0.109;\n    _render(s, c);","    grassTex.offset.y += eff * dt * 0.109;\n    if (window.hhHomeCam) hhHomeCam(); if (window.hhDriveCam) hhDriveCam(dt);\n    _render(s, c);")
    for t in ("🏆 Leaderboards","⚙️ Settings","🏅 Achievements"): r("title.textContent='"+t+"'","title.textContent='"+t.split(' ',1)[1]+"'")
    r("<h2>🎁 Daily Reward</h2>","<h2>Daily Reward</h2>")
    i=s.index("content.innerHTML='<div class=\"menuItem\">🔊 Audio"); j=s.index("\n",i); s=s[:i]+"window.hhSettingsUI(content);"+s[j:]
    r("📱 Tablet: tap the left or right side of the road to steer.","📱 Tablet: use the arrow buttons to steer. Hold GAS to go faster and BRAKE to slow down.")
    r("⌨️ Keyboard: Arrow Keys or A / D.","⌨️ Keyboard: ← → or A / D steer, ↑ gas, ↓ brake, H horn.")
    r("H horn.</div>","H horn, C view.</div><div class=\"pauseRow\">👁️ Tap the eye button to sit inside the car. There you can also turn the steering wheel with your finger.</div>")
    F='font.woff2'
    hs=open('home.js',encoding='utf-8').read().replace('__FONT__',base64.b64encode(open(F,'rb').read()).decode()).replace('__LOGO__',open('logo.svg').read().replace('\n','').replace("'","\\'"))
    i=s.rindex('</body>') if '</body>' in s else s.rindex('</html>')
    return s[:i]+open('world.js',encoding='utf-8').read()+open('hits.js',encoding='utf-8').read()+hs+gs+open('drive.js',encoding='utf-8').read()+s[i:]
