const L=require('./lib');(async()=>{const p=await L.open({w:1210,h:620,ls:{hhGraphics:process.argv[2]||'high'}});
await p.evaluate(()=>{startBtn.click()});await p.waitForTimeout(400);await p.pic('r_modes');
const t=Date.now();console.log(await p.evaluate(()=>{try{const t=Date.now();document.querySelector('[data-m=roam]').click();__step(3);return 'start ms '+(Date.now()-t)+' '+hhRoam.on+' '+running}catch(e){return e.stack}}));await p.pic('r_0');
console.log(await p.evaluate(()=>{const d=renderer.hhDraw;renderer.hhDraw=()=>{};for(let i=0;i<150;i++){thr=1;__step(1)}renderer.hhDraw=d;__step(1);const s=hhRoam.state();return JSON.stringify([s.pos,s.v,s.cars.filter(c=>c.v>2).length])}));await p.pic('r_1');
console.log(await p.evaluate(()=>{const s=hhRoam.state();s.put(192-1.75-3.5+5.25,192+30,0);const d=renderer.hhDraw;renderer.hhDraw=()=>{};for(let i=0;i<60;i++){thr=1;__step(1)}renderer.hhDraw=d;__step(1);return JSON.stringify(s.pos)}));await p.pic('r_2');
await p.evaluate(()=>{const s=hhRoam.state();s.put(64*2+32,20,0);thr=0;for(let i=0;i<4;i++)__step(1)});await p.pic('r_3');
await p.evaluate(()=>{const s=hhRoam.state();s.put(64*4+5,64*1+15,0);hhView('in');for(let i=0;i<4;i++)__step(1)});await p.pic('r_4');
console.log([...new Set(p.logs)].slice(0,6));await p.b.close()})()
