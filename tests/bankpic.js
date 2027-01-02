// pictures of the bank. arg: city, p
const L=require('./lib');(async()=>{const city=process.argv[2]||'summer',ph=process.argv[3];const p=await L.open({w:ph?(ph==='u'?390:780):1210,h:ph?(ph==='u'?800:360):620,ls:{hhGraphics:'high',hhFootTip:'1',hhBag:JSON.stringify({c:{vs1:1},g:{pistol:1,rifle:1},f:{burger:3},h:'rifle'})}});const t=ph||'';
await p.evaluate(c=>{window.S=()=>hhRoam.state();const D=renderer.hhDraw;window.run=(n,f)=>{renderer.hhDraw=(s,c,raw)=>{if(s!==scene)raw.call(renderer,s,c)};for(let i=0;i<n;i++){if(f&&f(i)===false)break;__step(1)}renderer.hhDraw=D;__step(1)};window.F=()=>S().foot;window.M=()=>S().foot.test;window.X=()=>S().shop.test;hhRoam.go(c);run(60);S().put(133.5,90,0);vfrac=0;run(5);F().getOut();run(10);window.look=(x,y,a,c)=>{X().at(x,y);M().look(a,c||.1);run(25)}},city);
const d=await p.evaluate(()=>{const d=S().shop.doors.find(d=>d.k==='bank');if(!d)return null;M().ME.x=d.x+1.2;M().ME.y=d.y-5.2;M().look(.15,.02);run(30);return [d.x,d.y]});console.log(city,d);await p.pic('bk0'+t);
console.log('build ms',await p.evaluate(()=>{const t=Date.now();const d=S().shop.doors.find(d=>d.k==='bank');M().ME.x=d.x;M().ME.y=d.y-.2;run(3);S().shop.go(d);run(70);return Date.now()-t}));await p.evaluate(()=>run(70));
if(!ph){await p.evaluate(()=>{F().eyes(true);X().at(4.2,4.9);run(1);S().shop.bank.start();run(30);S().shop.bank.test.st.next=.01;run(5);S().hp.full();let n=0;run(400,()=>{S().hp.full();const a=S().off.men.filter(m=>m.md==='run'&&m.see)[0];if(a)M().look(Math.atan2(-(a.x-M().ME.x),a.y-M().ME.y)-.15,.03);return !(a&&S().off.men.filter(m=>m.see&&m.up>.9).length>2&&n++>30)})});await p.pic('bka');await p.evaluate(()=>{S().shop.quit();S().life.wanted(0);S().off.clear();S().hp.full();X().enter('bank')})}
await p.evaluate(()=>{F().eyes(false);look(6,1.6,0,.12)});await p.pic('bk1'+t);
if(!ph){await p.evaluate(()=>{F().eyes(true);look(6,.9,.5,.02)});await p.pic('bk2');await p.evaluate(()=>{look(6.9,4.7,-.9,.04)});await p.pic('bk3');
await p.evaluate(()=>{look(2.2,2.6,.25,.10);S().shop.bank.start();run(60);S().hp.full()});await p.pic('bk4');
await p.evaluate(()=>{S().off.clear();const s=S().shop.bank.test.st;s.card=s.gate=s.set=true;s.next=99;s.gk=.99;S().shop.bank.test.R.drill.visible=true;look(7.4,7.2,.45,.05)});await p.pic('bk5');
await p.evaluate(()=>{const s=S().shop.bank.test.st;s.j=[];s.drill=.999;run(150);look(7.0,7.6,.45,.05)});await p.pic('bk6');
await p.evaluate(()=>{look(6,10.4,0,.22)});await p.pic('bk7');await p.evaluate(()=>{F().eyes(false);look(5.9,10.9,0,.2);S().shop.bank.bag=5600;run(3)});await p.pic('bk8');
await p.evaluate(()=>{look(9.9,6.9,2.6,.12)});await p.pic('bk9')}
else{await p.evaluate(()=>{S().shop.bank.start();S().off.clear();S().shop.bank.bag=5600;run(20)});await p.pic('bk2'+t);await p.evaluate(()=>{X().out();run(60);S().hp.full()});await p.pic('bk3'+t)}
console.log([...new Set(p.logs)].slice(0,6));await p.b.close()})()
