// pictures of the line: at a corner, at the place, on the bridge, on the track, in a taxi job, at night, from inside
const L=require('./lib');(async()=>{const p=await L.open({w:1210,h:620,ls:{hhGraphics:'high',hhCarType:'hyper',hhOwnedCars:'["pickup","hyper"]'}});
await p.evaluate(()=>{window.S=()=>hhRoam.state();window.__D=renderer.hhDraw;window.run=(n,f)=>{renderer.hhDraw=()=>{};for(let i=0;i<n;i++){f&&f(i);__step(1)}renderer.hhDraw=__D;__step(1)};hhRoam.go('summer');run(300)});
const shot=async(n,f)=>{console.log(n,await p.evaluate(f));await p.pic('w_'+n)};
await shot('corner',()=>{S().life.nav.set(300,69,'B Street');S().put(133,24,0);run(40);return document.getElementById('lfNav').innerText});
await shot('there',()=>{const f=S().life.nav.find('garage')[0];S().life.nav.set(f.x,f.y,'Garage');S().put(f.x<160?133:f.x,f.y-32,0);run(40);return document.getElementById('lfNav').innerText});
await shot('bridge',()=>{const f=S().life.nav.find('airport')[0];S().life.nav.set(f.x,f.y,'Airport');S().put(372,189,-1.57);run(40);return document.getElementById('lfNav').innerText});
await shot('track',()=>{const f=S().life.nav.find('race track')[0];S().life.nav.set(f.x,f.y,'Race track');S().put(194,396,0);run(60);return document.getElementById('lfNav').innerText});
await shot('uturn',()=>{S().put(133,90,3.14);S().life.nav.set(69,300,'2nd Avenue');run(30);S().put(133,90,0);S().life.nav.set(133,-25,'Beach');run(60);return document.getElementById('lfNav').innerText});
await shot('taxi',()=>{document.querySelector('#lfNav button').click();for(let i=0;i<20&&!S().life.guest;i++)run(60);const g=S().life.guest;S().put(g.x,g.y,0);run(90);return document.getElementById('lfBox').innerText+' dest '+!!S().life.nav.dest});
await shot('race',()=>{S().life.nav.set(69,300,'x');run(5);S().life.gp();run(30);return 'line hidden: '+!S().life.nav.R});
await shot('big',()=>{hhRoam.go('desert');run(200);S().life.mapOpen();S().life.nav.choose(S().life.nav.find('race track')[0],true);return 1});
console.log([...new Set(p.logs)].slice(0,5));await p.b.close()})()
