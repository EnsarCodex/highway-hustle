// pictures of the jail from many places
const L=require('./lib');(async()=>{const p=await L.open({w:1210,h:620,ls:{hhGraphics:process.argv[2]||'high',hhCarType:'hyper',hhOwnedCars:'["pickup","hyper"]',hhFootTip:'1'}});
await p.evaluate(()=>{window.S=()=>hhRoam.state();window.__D=renderer.hhDraw;window.run=(n,f)=>{renderer.hhDraw=()=>{};for(let i=0;i<n;i++){f&&f(i);__step(1)}renderer.hhDraw=__D;__step(1)};hhRoam.go('summer');run(120);S().put(133.5,86,0);run(20);const t=Date.now();S().jail.send();run(130);console.log('x');window.tt=Date.now()-t});
console.log(await p.evaluate(()=>'on '+S().jail.on+' build ms '+tt+' left '+S().jail.test.left));
const V=[['j0',4.9,1.9,0,.1],['j1',4.9,1.9,2.4,.25],['j2',5.9,2.6,1.2,.2],['j3',2.0,4.6,-1.57,.12],['j4',9.3,4.6,1.57,.12],['j5',3.4,7.2,.6,.2],['j6',6.2,7.2,-.6,.2],['j7',12.0,4.4,0,.1]];
for(const [n,x,y,a,c] of V){await p.evaluate(([x,y,a,c])=>{const T=S().jail.test;T.at(x,y);S().foot.test.ME.a=a;S().foot.test.look(a,c);T.J.g1.x=6;T.J.g1.rest=9;run(2)},[x,y,a,c]);await p.pic(n)}
console.log([...new Set(p.logs)].slice(0,6));await p.b.close()})()
