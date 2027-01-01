const L=require('./lib');(async()=>{const p=await L.open({w:1210,h:620,ls:{hhGraphics:'high',highwayHustleCurrency:'5000',hhOwnedCars:'["pickup","hyper","rally"]'}});
await p.evaluate(()=>{window.__D=renderer.hhDraw;window.S=()=>hhRoam.state();window.run=(n,f)=>{renderer.hhDraw=()=>{};for(let i=0;i<n;i++){f&&f(i);__step(1)}renderer.hhDraw=__D;__step(1)}});
await p.evaluate(()=>{hhRoam.go('summer');run(120,()=>{thr=0})});await p.pic('a_start');
console.log(await p.evaluate(()=>{const s=S(),l=s.life;return JSON.stringify({people:l.people.filter(p=>p.on).length,park:l.park.filter(c=>c.id!==undefined).length,rings:l.rings().map(r=>r.k).join(),ramps:l.ramps().length,guest:!!l.guest,calls:renderer.info.render.calls,tri:renderer.info.render.triangles,geo:renderer.info.memory.geometries})}));
await p.evaluate(()=>{const s=S(),g=s.life.guest;s.put(g.x,g.y-9,0);run(40,()=>{thr=0})});await p.pic('a_guest');
await p.evaluate(()=>{const s=S(),g=s.life.guest;s.put(g.x,g.y,0);run(60)});await p.pic('a_taxi');
console.log(await p.evaluate(()=>{const s=S(),g=s.life.goal,c=currency;s.put(g.px,g.py-20,0);run(20);const t=s.life.job.t;s.put(g.px,g.py,0);run(10);return 'taxi paid '+(currency-c)}));await p.pic('a_paid');
await p.evaluate(()=>{const s=S();s.put(150,-20,Math.PI*.75);run(60)});await p.pic('a_beach');
await p.evaluate(()=>{const s=S();s.put(372,189,-Math.PI/2);run(60)});await p.pic('a_bridge');
await p.evaluate(()=>{const s=S();s.put(424,189,-Math.PI/2);run(30)});await p.pic('a_bridge2');
await p.evaluate(()=>{const s=S();s.put(486,192,-1.1);run(60)});await p.pic('a_air');
await p.evaluate(()=>{const s=S();s.put(620,60,0);run(60)});await p.pic('a_air2');
await p.evaluate(()=>{const s=S(),r=s.life.rings().find(r=>r.k==='garage');s.put(r.x+2,r.y-9,.1);run(30)});await p.pic('a_gar');
await p.evaluate(()=>{const s=S(),r=s.life.rings().find(r=>r.k==='garage');s.put(r.x,r.y,0);run(5)});await p.pic('a_gar2');
console.log(await p.evaluate(()=>{const a=paused;document.querySelector('#lfCars [data-c=hyper]').click();run(20);return [a,paused,carType]}));await p.pic('a_gar3');
console.log([...new Set(p.logs)].slice(0,8));await p.b.close()})()
