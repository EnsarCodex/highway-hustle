// front tires and steering wheels of the other cars: pictures close up, and numbers
const L=require('./lib');(async()=>{const p=await L.open({w:1210,h:620,ls:{hhGraphics:'high',hhCarType:'hyper',hhOwnedCars:'["pickup","hyper"]'}});
await p.evaluate(()=>{window.S=()=>hhRoam.state();window.__D=renderer.hhDraw;window.run=(n,f)=>{renderer.hhDraw=()=>{};for(let i=0;i<n;i++){f&&f(i);__step(1)}renderer.hhDraw=__D;__step(1)};hhRoam.go('summer');run(300)});
console.log('turning cars',await p.evaluate(()=>{let m=0,n=0,arm=0;run(3600,()=>{S().cars.forEach(c=>{const U=c.o.userData;if(Math.abs(U.sa||0)>.2){n++;m=Math.max(m,Math.abs(U.sa))}if(U.inMesh&&U.inMesh.sm.pg)arm++})});return 'max '+m.toFixed(2)+' seen '+n+' arms moving '+arm}));
const cam=f=>p.evaluate(f);
/* a turning car near you */
console.log(await p.evaluate(()=>{for(let k=0;k<3000;k++){renderer.hhDraw=()=>{};__step(1);const c=S().cars.find(c=>c.path&&c.path.turn&&c.path.t>.35&&c.path.t<.6&&!c.big&&c.hl>1&&c.o.visible&&c.o.userData.inMesh.visible&&Math.abs(c.o.userData.sa)>.25);if(c){const a=c.h,fx=-Math.sin(a),fy=Math.cos(a);window.__c=c;hhRoam.cam=()=>{camera.fov=30;camera.position.set(c.x+fx*3.6+fy*1.5,1.5,-(c.y+fy*3.6-fx*1.5));camera.lookAt(c.x+fx*.4,.6,-(c.y+fy*.4));camera.updateProjectionMatrix()};window.hhChase=hhRoam.cam;paused=true;renderer.hhDraw=__D;S().foot;hhRoam.cam();return c.o.userData.sa.toFixed(2)+' '+c.o.userData.insides.length}}return 'none'}));
await p.evaluate(()=>{hhRoam.cam();renderer.render(scene,camera)});await p.screenshot({path:'/tmp/tr/st0.png'});
await p.evaluate(()=>{const c=__c,a=c.h,fx=-Math.sin(a),fy=Math.cos(a);window.hhChase=hhRoam.cam=()=>{camera.fov=24;camera.position.set(c.x-fy*2.2+fx*1.0,1.55,-(c.y+fx*2.2+fy*1.0));camera.lookAt(c.x-fy*.2+fx*.2,.82,-(c.y+fx*.2+fy*.2));camera.updateProjectionMatrix()};hhRoam.cam();renderer.render(scene,camera)});await p.screenshot({path:'/tmp/tr/st1.png'});
console.log([...new Set(p.logs)].slice(0,6));await p.b.close()})()
