// pictures of places: node look.js city quality "x,y,a;x,y,a"
const L=require('./lib');(async()=>{const [,,c,g,pl,n]=process.argv;const p=await L.open({w:1210,h:620,dpr:+(process.env.DPR||1),ls:{hhGraphics:g,hhCarType:'hyper',hhOwnedCars:'["pickup","hyper"]'}});console.log(p.logs.slice(0,6).join('\n').slice(0,1500));
await p.evaluate(()=>{window.__D=renderer.hhDraw;window.S=()=>hhRoam.state();window.run=(n,f)=>{renderer.hhDraw=()=>{};for(let i=0;i<n;i++){f&&f(i);__step(1)}renderer.hhDraw=__D;__step(1)}});
await p.evaluate(c=>{hhRoam.go(c);run(230)},c);let i=0;for(const q of pl.split(';')){const a=q.split(',').map(Number);await p.evaluate(a=>{S().put(a[0],a[1],a[2]);if(a[3]!==undefined&&a[3]>=0)S().life.day(a[3]);run(a[3]>=0?900:60)},a);await p.pic((n||'k')+i++)}
console.log([...new Set(p.logs)].slice(0,6).join('\n').slice(0,3000));await p.b.close()})()
