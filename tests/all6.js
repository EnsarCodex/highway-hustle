// every map + inside view + garage + medium/low: pictures and errors
const L=require('./lib');(async()=>{for(const G of ['high','medium','low']){const p=await L.open({w:1210,h:620,ls:{hhGraphics:G,hhOwnedMaps:'["summer","fall","snow","desert","neon"]',hhOwnedCars:'["pickup","coupe","rally","muscle","hyper","hauler"]'}});
const go=(m,s,n)=>p.evaluate(([m,s,n])=>{if(running)quitToHome();hhSeason.set(m);startBtn.click();mpGo.click();const d=renderer.hhDraw;renderer.hhDraw=()=>{};for(let i=0;i<n;i++){thr=1;hhSafe=2;score=s;__step(1)}renderer.hhDraw=d;hhSafe=.01;__step(2)},[m,s,n]);
if(G==='high'){for(const m of ['fall','snow','desert']){await go(m,m==='snow'?800:200,420);await p.pic('a6_'+m)}
 await go('neon',700,420);await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>/view|camera/i.test((b.id||'')+(b.getAttribute('aria-label')||'')));b&&b.click();hhSafe=1;__step(30)});await p.pic('a6_inside');console.log('inside',await p.evaluate(()=>hhInside()));
 await p.evaluate(()=>{pauseBtn.click();__step(3)});await p.pic('a6_pause');console.log('blur in pause',await p.evaluate(()=>hhBlur()))}
else{await go('neon',700,420);await p.pic('a6_'+G)}
console.log(G,[...new Set(p.logs)].slice(0,4));await p.b.close()}})()
