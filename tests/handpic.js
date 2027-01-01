// hands on the wheel, close up, step by step, with the left signal on. arg: own car, or k:sedan for a taken one
const L=require('./lib');(async()=>{const c=process.argv[2]||'hyper',tk=c.startsWith('k:')?c.slice(2):'';const own=tk?'hyper':c;const p=await L.open({w:1210,h:620,ls:{hhGraphics:'high',hhCarType:own,hhView:'in',hhOwnedCars:JSON.stringify(['pickup',own]),hhFootTip:'1'}});
await p.evaluate(k=>{window.S=()=>hhRoam.state();window.__D=renderer.hhDraw;window.run=(n,f)=>{renderer.hhDraw=()=>{};for(let i=0;i<n;i++){f&&f(i);__step(1)}renderer.hhDraw=__D;__step(1)};hhRoam.go('summer');run(200);S().put(133.5,86,0);run(20);
if(k){hhView('out');S().foot.getOut();run(10);const F=S().foot,c=S().life.park.find(q=>q.id!==undefined&&q.x>-900),o=hhTraffic.make(k);c.o.parent.add(o);c.o.parent.remove(c.o);c.o=o;c.kind=k;hhTraffic.people(o,4);c.x=133.5;c.y=100;c.h=0;c.hl=1.2;c.hw=.56;F.test.ME.x=132.4;F.test.ME.y=100;run(2);F.getIn();S().life.wanted(0);hhView('in');run(40)}
const st=document.createElement('style');st.textContent='#hhHud{visibility:hidden}';document.head.appendChild(st);window.hhTurnIn=()=>0;run(60);thr=1;run(90);thr=0;run(1);hhSignals.set(-1);run(8);window.hhTurnIn=()=>-1},tk);
for(let i=0;i<8;i++){await p.pic('hp'+i);await p.evaluate(()=>run(9))}
console.log(c,await p.evaluate(()=>[hhDash.sig,hhDash.lit,S().foot.ride&&S().foot.ride.o.userData.sa].join()),[...new Set(p.logs)].slice(0,4));await p.b.close();
require('child_process').execSync(`cd /tmp/tr; python3 -c "
from PIL import Image
o=Image.new('RGB',(1640,1680))
for i in range(8):
    m=Image.open('hp%d.png'%i).convert('RGB').crop((260,200,960,620)); o.paste(m.resize((820,492)).crop((0,36,820,456)),(i%2*820,i//2*420))
o.save('HP_${c.replace(':','_')}.png')"`)})()
