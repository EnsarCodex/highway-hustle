// the inside of one of your cars from 3 places. arg: car, name
const L=require('./lib');(async()=>{const c=process.argv[2]||'hyper',n=process.argv[3]||'hy';const p=await L.open({w:1210,h:620,ls:{hhGraphics:'high',hhCarType:c,hhView:'in',hhOwnedCars:JSON.stringify(['pickup',c])}});
await p.evaluate(()=>{window.__D=renderer.hhDraw;window.run=(n)=>{renderer.hhDraw=()=>{};for(let i=0;i<n;i++)__step(1);renderer.hhDraw=__D;__step(1)};hhRoam.go('summer');run(200);hhRoam.state().put(133.5,86,0);run(20);document.getElementById('hhHud').style.visibility='hidden';const t=document.getElementById('hhToast');if(t)t.style.display='none'});
await p.pic(n+'0');
await p.evaluate(()=>{const f=hhDriveCam;window.hhDriveCam=dt=>{f(dt);const V=new THREE.Vector3(.02,-.42,.86),W=new THREE.Vector3(.06,.5,.50);player.updateMatrixWorld(true);player.localToWorld(V);player.localToWorld(W);camera.position.copy(V);camera.lookAt(W);camera.fov=78;camera.near=.02;camera.updateProjectionMatrix()}});await p.pic(n+'1');
await p.evaluate(()=>{const f=hhDriveCam;window.hhDriveCam=dt=>{f(dt);const V=new THREE.Vector3(-.12,-.15,.84),W=new THREE.Vector3(.5,.25,.45);player.localToWorld(V);player.localToWorld(W);camera.position.copy(V);camera.lookAt(W);camera.updateProjectionMatrix()}});await p.pic(n+'2');
console.log([...new Set(p.logs)].slice(0,4));await p.b.close()})()
