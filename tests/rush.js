// how fast does the road move? + pictures. node rush.js
const L=require('./lib');(async()=>{const p=await L.open({w:1210,h:620,ls:{hhGraphics:process.argv[2]||'high',hhOwnedMaps:'["summer","fall","snow","desert","neon"]',hhOwnedCars:'["pickup","hyper"]'}});
for(const [m,sc] of [['summer',150],['neon',700],['desert',150]]){await p.evaluate(([m,s])=>{if(running)quitToHome();hhSeason.set(m);startBtn.click();mpGo.click();const d=renderer.hhDraw;renderer.hhDraw=()=>{};for(let i=0;i<700;i++){thr=1;hhSafe=2;score=s;__step(1)}renderer.hhDraw=d;hhSafe=.01;__step(2)},[m,sc]);await p.pic('ru_'+m);
 console.log(m,await p.evaluate(()=>({kmh:Math.round(vfrac*hhTopSpeed()),road:+(speed*vfrac*SPEEDK*hhRoadK()).toFixed(1),traffic:+(speed*vfrac*SPEEDK).toFixed(1),fov:camera.fov.toFixed(0),holes:obstacles.filter(o=>!o.userData.lethal).map(o=>o.position.y|0)})));
 if(m!=='desert'){await p.evaluate(()=>{const d=renderer.hhDraw;renderer.hhDraw=()=>{};for(let i=0;i<70;i++){hhSafe=1;boostT=1.5;thr=1;__step(1)}renderer.hhDraw=d;hhSafe=.01;__step(2)});await p.pic('ru_'+m+'_nos')}}
await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>/view|camera/i.test((b.id||'')+(b.getAttribute('aria-label')||'')));b&&b.click();hhSafe=1;__step(40)});await p.pic('ru_inside');
console.log([...new Set(p.logs)].slice(0,4));await p.b.close()})()
