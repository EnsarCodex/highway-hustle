// pictures of a racetrack: node trk.js city quality night
const L=require('./lib');(async()=>{const [,,c,g,nt]=process.argv;const p=await L.open({w:1210,h:620,ls:{hhGraphics:g||'high',hhCarType:'hyper',hhOwnedCars:'["pickup","hyper"]'}});
await p.evaluate(()=>{window.__D=renderer.hhDraw;window.S=()=>hhRoam.state();window.run=(n,f)=>{renderer.hhDraw=()=>{};for(let i=0;i<n;i++){f&&f(i);__step(1)}renderer.hhDraw=__D;__step(1)};window.on=(f,o)=>{const k=S().life.track,i=Math.round(k.li+k.n*f)%k.n,q=k.at(i,o||0);S().put(q[0],q[1],Math.atan2(-k.t[i][0],k.t[i][1]))}});
await p.evaluate(([c,nt])=>{hhRoam.go(c);run(230);if(nt)S().life.day(+nt);run(nt?700:10);const t=document.getElementById('hhToast');t&&(t.style.display='none')},[c,nt]);
await p.evaluate(()=>{S().put(250,474,-1.57);run(40)});await p.pic('t0');
for(const [i,f] of [[1,.17],[2,.3],[3,.56],[4,.8]]){await p.evaluate(f=>{on(f,2);run(40)},f);await p.pic('t'+i)}
await p.evaluate(()=>{document.getElementById('hhHud').style.visibility='hidden';hhRoam.cam=()=>{camera.fov=50;camera.position.set(330,26,-420);camera.lookAt(250,2,-480);camera.updateProjectionMatrix()};S().put(300,471,1.57);run(3)});await p.pic('t5');
console.log([...new Set(p.logs)].slice(0,5).join('\n').slice(0,2000));await p.b.close()})()
