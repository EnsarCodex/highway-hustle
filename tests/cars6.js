// close pictures of the 6+ cars in the race light and beams
const L=require('./lib');(async()=>{const p=await L.open({w:1210,h:620,ls:{hhGraphics:'high',hhOwnedMaps:'["summer","fall","snow","desert","neon"]',hhOwnedCars:'["pickup","coupe","rally","muscle","hyper","hauler"]'}});
const cars=await p.evaluate(()=>[carType,...JSON.parse(localStorage.hhOwnedCars)]);console.log(cars);
for(const c of (process.argv[2]||'pickup,coupe,rally,muscle,hyper,hauler').split(',')){await p.evaluate(c=>{if(running)quitToHome();hhSeason.set(c==='hyper'||c==='coupe'?'neon':'summer');if(c!==carType)hhSwapCar(c);startBtn.click();mpGo.click();const d=renderer.hhDraw;renderer.hhDraw=()=>{};for(let i=0;i<60;i++){hhSafe=2;score=c==='hyper'||c==='coupe'?700:100;__step(1)}renderer.hhDraw=d;
 window.__cc=window.__cc||hhChase;hhChase=function(dt){__cc(dt);camera.fov=30;const P=player.position,k=window.__v||0,q=[[-2.6,2.6,4.2],[2.4,2.2,-4.2],[-6,2.5,1]][k];camera.position.set(P.x+q[0],q[1],-P.y+q[2]);camera.lookAt(P.x,.45,-P.y-(k==2?3:0));camera.updateProjectionMatrix()};},c);
 for(const v of [0,1]){await p.evaluate(v=>{window.__v=v;hhSafe=2;__step(2)},v);await p.addStyleTag({content:'#hhHud,#hud,.hud{}'});await p.pic('c6_'+c+v)}}
console.log([...new Set(p.logs)].slice(0,4));await p.b.close()})()
