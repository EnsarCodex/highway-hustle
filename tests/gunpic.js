const L=require('./lib');(async()=>{const a=process.argv,ph=a[2]==='p',city=a[3]||'summer';const p=await L.open({w:ph?740:1210,h:ph?360:620,ls:{hhGraphics:'high',hhFootTip:'1',highwayHustleCurrency:'50000',hhBag:JSON.stringify({c:{},g:{pistol:1,revolver:1,smg:1,shotgun:1,rifle:1,sniper:1},f:{burger:3},h:'pistol'})}});
await p.evaluate(c=>{window.S=()=>hhRoam.state();window.__D=renderer.hhDraw;window.run=(n,f)=>{renderer.hhDraw=()=>{};for(let i=0;i<n;i++){if(f&&f(i)===false)break;__step(1)}renderer.hhDraw=__D;__step(1)};hhRoam.go(c);run(40);S().put(133.5,90,0);vfrac=0;run(5);S().foot.getOut();run(5);const M=S().foot.test;M.ME.x=136.6;M.ME.y=100;M.look(0,.2);M.ME.a=0;run(30)},city);await p.waitForTimeout(600);
const T=ph?'gp':'g9';await p.pic(T+'0');
const set=(g,fp)=>p.evaluate(([g,fp])=>{hhAvatar.bag.h=g;S().foot.eyes(fp);const M=S().foot.test;M.look(.25,fp?.02:.12);run(40)},[g,fp]);
let n=1;for(const g of ph?['rifle']:['pistol','rifle','shotgun','sniper']){await set(g,true);await p.pic(T+(n++));await p.evaluate(()=>{S().gun.press(true);run(3);S().gun.press(false)});await p.pic(T+(n++))}
await p.evaluate(()=>{S().gun.aim();run(40)});await p.pic(T+(n++));await p.evaluate(()=>{S().gun.aim();run(30)});
await set('rifle',false);await p.evaluate(()=>{S().gun.press(true);run(14)});await p.pic(T+(n++));await p.evaluate(()=>{S().gun.press(false);run(90)});await p.pic(T+(n++));
await p.evaluate(()=>{S().foot.eyes(true);hhAvatar.bag.h='';S().foot.run(true);S().foot.test.look(0,.25);S().foot.test.stick(0,1);run(50)});await p.pic(T+(n++));
console.log(n,[...new Set(p.logs)].slice(0,5));await p.b.close()})()
