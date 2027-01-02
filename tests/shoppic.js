const L=require('./lib');(async()=>{const a=process.argv,city=a[2]||'summer',k=a[3]||'food',ph=a[4]==='p';const p=await L.open({w:ph?740:1210,h:ph?360:620,ls:{hhGraphics:'high',hhFootTip:'1',highwayHustleCurrency:'50000'}});const t=(ph?'p':'')+k[0]+(city==='summer'?'':city[0]);
await p.evaluate(()=>{window.S=()=>hhRoam.state();window.__D=renderer.hhDraw;window.run=(n,f)=>{renderer.hhDraw=(s,c,raw)=>{if(s!==scene)raw.call(renderer,s,c)};for(let i=0;i<n;i++){if(f&&f(i)===false)break;__step(1)}renderer.hhDraw=__D;__step(1)}});
console.log(await p.evaluate(([c,k])=>{hhRoam.go(c);run(60);const d=S().shop.doors;const q=d.filter(z=>z.k===k)[0];S().put(q.x-6,q.y-4,-1.57);vfrac=0;run(5);S().foot.getOut();run(10);const M=S().foot.test;M.ME.x=q.x+.6;M.ME.y=q.y-5.0;M.look(0,.08);M.ME.a=0;run(50);return JSON.stringify(d.map(z=>[z.k,z.x,z.y]))},[city,k]));await p.pic(t+'1');
console.log(await p.evaluate(k=>{const q=S().shop.doors.filter(z=>z.k===k)[0],M=S().foot.test;M.ME.x=q.x;M.ME.y=q.y;run(5);const l=document.getElementById('ftIn').textContent;const t0=Date.now();S().foot.getIn();run(70);M.look(0,.12);run(20);return l+' '+S().shop.on+' '+(Date.now()-t0)},k));await p.pic(t+'2');
await p.evaluate(()=>{const M=S().foot.test;S().shop.test.at(5.6,1.9);M.look(.75,.25);run(30)});await p.pic(t+'3');
await p.evaluate(()=>{const M=S().foot.test;S().shop.test.at(2.2,2.0);M.look(-.9,.2);run(30)});await p.pic(t+'4');
await p.evaluate(()=>{const M=S().foot.test;S().shop.test.at(3.6,3.4);M.look(3.14,.2);run(30)});await p.pic(t+'5');
await p.evaluate(()=>{S().shop.test.open(0);run(20)});await p.pic(t+'6');
await p.evaluate(()=>{S().shop.test.step(1);run(20)});await p.pic(t+'7');
console.log([...new Set(p.logs)].slice(0,6));await p.b.close()})()
