const L=require('./lib');(async()=>{const p=await L.open({w:740,h:360,ls:{hhGraphics:'high',hhFootTip:'1',highwayHustleCurrency:'90000'}});
await p.evaluate(()=>{window.S=()=>hhRoam.state();hhRoam.go('summer');__step(40);S().put(140,80,0);vfrac=0;__step(5);S().foot.getOut();__step(5)});
const m=()=>p.evaluate(()=>{const i=renderer.info;return [i.memory.geometries,i.memory.textures,i.programs.length]});console.log('start',await m());
for(let r=0;r<4;r++)for(const k of ['food','clothes','guns']){const t=await p.evaluate(k=>{const X=S().shop.test,t0=Date.now();X.enter(k);const a=Date.now()-t0;__step(3);S().shop.test.at(3.8,1.9);__step(2);const c=renderer.info.render.calls,tr=renderer.info.render.triangles;X.open(0);__step(3);X.step(1);__step(3);X.shut();S().shop.doors.length;S().shop.quit();const d=S().shop.doors[0];S().foot.put(d.x,d.y-2,.17,0);__step(3);return [k,a+'ms',c,tr]},k);console.log(r,t.join(' '),await m())}
console.log([...new Set(p.logs)].slice(0,5));await p.b.close()})()
