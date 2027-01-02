def car(s):
    def r(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(a,s.count(a)); s=s.replace(a,b)
    r("  window.hhRacer={\n",open('sport.js',encoding='utf-8').read().replace('/*CABIN*/',open('cabin.js',encoding='utf-8').read()).replace('/*LITE*/',open('lite.js',encoding='utf-8').read())+"  window.hhRacer={\n")
    r("      if(type==='coupe')return window.hhRacer.buildCoupe(g,color);","      delete g.userData.sculpt; delete g.userData.skin;\n      if(type==='pickup')return buildSport(g,color,'racer');\n      if(type==='coupe')return buildSport(g,color,'coupe');\n      if(type==='hauler')return buildSport(g,color,'hauler');\n      if(type==='muscle')return buildSport(g,color,'muscle');\n      if(type==='hyper')return buildSport(g,color,'hyper');\n      if(type==='rally')return buildSport(g,color,'rally');")
    r("      WK=kind||'flame';\n","      WK=kind||'flame';\n      if(car.userData.skin){ car.userData.skin(list); return; }\n")
    r("if(!root||enhanced.has(root))return;","if(!root||enhanced.has(root)||root.userData.sculpt)return;",2)
    r("desc:'Balanced pickup. Your starter car. Top speed 145 km/h.'","desc:'Balanced sports coupe. Your starter car. Top speed 145 km/h.'")
    r("Choose your body color. Your yellow racing stripe and black tires stay on the car.","Choose your body color.")
    r("    garCar.userData.wheels.forEach(function(w){ w.rotation.x += dt * 0.8; });\n","")   # parked car: wheels stand still
    r("heroCar.userData.wheels.forEach(function(w){ w.rotation.x += dt * 2; });","heroCar.userData.wheels.forEach(function(w){ w.rotation.x -= dt * 2; });")
    r("    roadTex.offset.y += eff * dt * 0.094;","    if (running && !paused && player.userData.wheels) player.userData.wheels.forEach(function(w){ w.rotation.x -= Math.min(0.55, eff * dt / 0.3); });  // wheels turn\n    roadTex.offset.y += eff * dt * 0.094;")
    r("[-.4, .4].forEach(function(x){ halo(car, 0xdcecff, .75, .75, x, 1.27,","var dm = car.userData.dims || {}, lx = dm.lampX || .4; [-lx, lx].forEach(function(x){ halo(car, 0xdcecff, .75, .75, x, dm.lampY || 1.27,")
    return s
