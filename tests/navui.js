// fingers, typing and pictures of the big map, then a robot car that follows the line
const L=require('./lib');(async()=>{for(const [n,w,h,c] of [['tab',1210,620,'summer'],['phone',740,360,'neon'],['tall',390,844,'snow']]){const p=await L.open({w,h,ls:{hhGraphics:n==='tab'?'high':'medium',hhCarType:'hyper',hhOwnedCars:'["pickup","hyper"]'}});
await p.evaluate(c=>{window.S=()=>hhRoam.state();window.__D=renderer.hhDraw;window.run=(n,f)=>{renderer.hhDraw=()=>{};for(let i=0;i<n;i++){f&&f(i);__step(1)}renderer.hhDraw=__D;__step(1)};hhRoam.go(c);run(260)},c);
console.log(n,'small map:',await L.finger(p,'#rmMap'),await p.evaluate(()=>document.getElementById('nvW').classList.contains('on')+' paused '+paused));await p.waitForTimeout(400);await p.evaluate(()=>{for(let i=0;i<400;i+=17)__step(1)});await p.pic('v1_'+n);
console.log('field:',await L.finger(p,'#nvT'),await p.evaluate(()=>document.activeElement.id));await p.keyboard.type('airprt');console.log('airprt:',await p.evaluate(()=>[...document.querySelectorAll('#nvL b')].map(e=>e.textContent).join()+' | cam/horn safe, text='+document.getElementById('nvT').value));
for(const t of ['take me to the beach','3rd and c','gas','racetrack','hmm zzz','home','5th avenue','c'])console.log('  '+t+' =>',await p.evaluate(t=>S().life.nav.find(t).slice(0,3).map(p=>p.n).join(', '),t));
await p.keyboard.press('Enter');await p.pic('v2_'+n);
/* tap the map itself */
const q=await p.evaluate(()=>{const r=document.getElementById('nvC').getBoundingClientRect(),a=S().life.nav.xy(192,200);return [r.x+a[0],r.y+a[1]]});await p.touchscreen.tap(q[0],q[1]);await p.waitForTimeout(100);console.log('tap map:',await p.evaluate(()=>JSON.stringify(S().life.nav.pick)));
await p.evaluate(()=>{const i=document.getElementById('nvT');i.value='race track';i.dispatchEvent(new Event('input'))});console.log('list:',await L.finger(p,'#nvL button'));await p.pic('v3_'+n);
console.log('GO:',await L.finger(p,'#nvGo'),await p.evaluate(()=>paused+' '+!!S().life.nav.dest));await p.evaluate(()=>run(20));await p.pic('v4_'+n);await p.evaluate(()=>run(200));await p.pic('v5_'+n);
console.log('boxes',await p.evaluate(()=>[...document.querySelectorAll('#rmTop,#rmMap,#lfNav,#hhToast,#pauseBtn')].map(e=>{const r=e.getBoundingClientRect();return [e.id,r.left|0,r.top|0,r.right|0,r.bottom|0].join(' ')}).join(' | ')));
console.log('stop:',await L.finger(p,'#lfNav button'),await p.evaluate(()=>!S().life.nav.dest));
console.log([...new Set(p.logs)].slice(0,5));await p.b.close()}})()
