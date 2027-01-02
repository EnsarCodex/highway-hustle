// close pictures of the realistic car. args: map, prefix, wrap
const L=require('./lib');(async()=>{const map=process.argv[2]||'summer',n=process.argv[3]||'em',wrap=process.argv[4];const ls={hhGraphics:'high',hhCarType:'pickup',hhOwnedMaps:'["summer","fall","snow","desert","neon"]'};const t=Date.now();const p=await L.open({w:1210,h:620,ls});
console.log('wrap',await p.evaluate(w=>{if(w){carWrap=w;applyCarColor()}return [typeof carWrap,carWrap]},wrap));
await p.evaluate(m=>{hhSeason.set(m);startBtn.click();mpGo.click();const d=renderer.hhDraw;renderer.hhDraw=()=>{};for(let i=0;i<60;i++){hhSafe=2;score=m==='neon'?700:100;__step(1)}renderer.hhDraw=d;window.__cc=hhChase;hhChase=function(dt){__cc(dt);const q=window.__q;if(!q)return;camera.fov=q[6]||30;const P=player.position;camera.position.set(P.x+q[0],q[2],-(P.y+q[1]));camera.lookAt(P.x+q[3],q[5],-(P.y+q[4]));camera.updateProjectionMatrix()}},map);
for(const [k,q] of [['f',[2.3,4.2,1.5,0,.2,.3]],['b',[-2.2,-4.2,1.5,0,-.1,.3]],['s',[-5,.1,.7,0,0,.35]],['t',[0,-.3,6,0,0,.3]],['w',[-1.7,1.6,.75,-.2,.15,.45]],['n',null]]){await p.evaluate(q=>{window.__q=q;hhSafe=0;__step(3)},q);await p.pic(n+'_'+k)}
await p.evaluate(()=>{hhView('in');__step(30)});await p.pic(n+'_i');
console.log(await p.evaluate(()=>{let t=0,m=0;player.traverseVisible(o=>{if(o.isMesh){m++;const g=o.geometry;t+=(g.index?g.index.count:g.attributes.position.count)/3}});return 'inside tris '+t+' meshes '+m}));
console.log(await p.evaluate(()=>{hhView('out');__step(5);let t=0,m=0;player.traverseVisible(o=>{if(o.isMesh){m++;const g=o.geometry;t+=(g.index?g.index.count:g.attributes.position.count)/3}});return 'outside tris '+t+' meshes '+m}));
console.log([...new Set(p.logs)].slice(0,6));await p.b.close()})()
