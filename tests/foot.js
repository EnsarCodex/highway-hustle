// on foot: pictures of the hero and of every step
const L=require('./lib');(async()=>{const p=await L.open({w:1210,h:620,ls:{hhGraphics:process.argv[2]||'high',hhCarType:'hyper',hhOwnedCars:'["pickup","hyper"]'}});
await p.evaluate(()=>{window.S=()=>hhRoam.state();window.__D=renderer.hhDraw;window.run=(n,f)=>{renderer.hhDraw=()=>{};for(let i=0;i<n;i++){f&&f(i);__step(1)}renderer.hhDraw=__D;__step(1)};hhRoam.go('summer');run(200);S().put(133.5,86,0);run(20)});
await p.pic('f0');
console.log('out:',await L.finger(p,'#ftOut'),await p.evaluate(()=>{run(40);return S().foot.on+' '+[S().pos.x,S().pos.y].map(v=>v.toFixed(2))+' own '+!!S().foot.own}));await p.pic('f1');
await p.evaluate(()=>{const F=S().foot.test;F.look(F.cy+2.6,.1);run(40)});await p.pic('f2');
await p.evaluate(()=>{const F=S().foot.test;F.look(0,.15);F.stick(0,1);run(70);F.look(-1.2,.12);F.stick(-.9,.35);run(40)});await p.pic('f3');
await p.evaluate(()=>{const F=S().foot.test;F.stick(0,.5);F.look(0,.2);run(60);F.look(-1.5,.1);F.stick(-.5,0);run(33)});await p.pic('f4');
await p.evaluate(()=>{const F=S().foot.test;F.stick(0,1);F.look(0,.1);run(30);F.jump();run(14)});await p.pic('f5');
console.log([...new Set(p.logs)].slice(0,6).join('\n').slice(0,2500));await p.b.close()})()
