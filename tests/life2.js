const L=require('./lib');(async()=>{const p=await L.open({w:1210,h:620,ls:{hhGraphics:'high',highwayHustleCurrency:'5000'}});
await p.evaluate(()=>{window.__D=renderer.hhDraw;window.S=()=>hhRoam.state();window.run=(n,f)=>{renderer.hhDraw=()=>{};for(let i=0;i<n;i++){f&&f(i);__step(1)}renderer.hhDraw=__D;__step(1)};window.K=(t,c)=>dispatchEvent(new KeyboardEvent(t,{code:c,key:c==='KeyA'?'a':'d'}));
 // simple driver: follows the streets to the goal
 window.key=0;window.press=d=>{if(d===key)return;if(key)K('keyup',key<0?'KeyA':'KeyD');if(d)K('keydown',d<0?'KeyA':'KeyD');key=d};
 window.drv=(gx,gy,vm)=>{const s=S(),w=s.life.way(s.pos.x,s.pos.y,gx,gy),a=Math.atan2(-(w[0]-s.pos.x),w[1]-s.pos.y),d=Math.atan2(Math.sin(a-s.h),Math.cos(a-s.h)),q=Math.hypot(w[0]-s.pos.x,w[1]-s.pos.y);press(d>.06?-1:d<-.06?1:0);const want=Math.abs(d)>.5?9:q<22?12:vm||30;thr=s.v<want?1:0;brk=s.v>want+4?1:0}});
await p.evaluate(()=>{hhRoam.go('summer');run(120)});
// race
await p.evaluate(()=>{const s=S(),r=s.life.rings().find(r=>r.k==='race');s.put(r.x,r.y-9,0);run(20)});await p.pic('b_ring');
await p.evaluate(()=>{const s=S(),r=s.life.rings().find(r=>r.k==='race');s.put(r.x,r.y,0);run(90)});await p.pic('b_321');
console.log(await p.evaluate(()=>{let o=[],c=currency,n=0;run(60*9,()=>{const g=S().life.goal;g&&drv(g.px,g.py)});return JSON.stringify([S().life.job&&[S().life.job.i,S().life.job.place,S().life.rivals.map(r=>[r.s|0,r.v|0])]])}));await p.pic('b_race');
console.log(await p.evaluate(()=>{let c=currency,t=0;run(60*130,()=>{const j=S().life.job;if(j){t++;const g=S().life.goal;g&&drv(g.px,g.py)}else{thr=0}});press(0);brk=0;return JSON.stringify(['race end',!S().life.job,'sec',t/60|0,'money',currency-c,'crash level',S().life.level])}));
// police
await p.evaluate(()=>{const s=S();s.put(197,140,0);s.life.wanted(3);let n=0;run(360)});console.log(await p.evaluate(()=>JSON.stringify(S().life.cops.map(c=>[Math.hypot(c.x-S().pos.x,c.y-S().pos.y)|0,c.v|0]))));await p.pic('b_police');
console.log(await p.evaluate(()=>{const c=currency;let t=0;run(900,()=>{thr=0;if(S().life.level)t++});return 'busted after '+(t/60).toFixed(1)+' s, money '+(currency-c)}));
console.log(await p.evaluate(()=>{const o=[];for(const lv of [1,2,3]){const c=currency;S().put(197,140,0);S().life.wanted(lv);let t=0,k=0,T=[[0,0],[384,0],[384,384],[0,384]];run(60*100,()=>{if(!S().life.level)return;t++;const g=T[k];if(Math.hypot(S().pos.x-g[0],S().pos.y-g[1])<12)k=(k+1)%4;drv(g[0],g[1],36)});o.push([lv,'sec',t/60|0,'money',currency-c,'still',S().life.level])}press(0);thr=brk=0;return JSON.stringify(o)}));
// jump
console.log(await p.evaluate(()=>{S().put(620,60,0);vfrac=.8;let m=0,c=currency;run(400,i=>{thr=1;brk=0;m=Math.max(m,S().zz);if(S().zz>4&&!window.__j){window.__j=1;renderer.hhDraw=__D;__step(1);window.__snap=1}});return ['height',m.toFixed(1),'money',currency-c].join()}));
await p.evaluate(()=>{S().put(620,60,0);vfrac=.8;let st=0;run(200,()=>{if(st)return;thr=1;});});
await p.evaluate(()=>{S().put(620,104,0);vfrac=.8;renderer.hhDraw=()=>{};for(let i=0;i<200&&S().zz<3.6;i++){thr=1;__step(1)}renderer.hhDraw=__D;__step(1)});await p.pic('b_jump');
// drift
console.log(await p.evaluate(()=>{S().put(540,70,0);vfrac=.75;const c=currency;K('keydown','KeyA');let m=0;run(70,()=>{thr=1;brk=1;m=Math.max(m,Math.abs(player.rotation.z-S().h))});window.__c=c;return 'slip '+(m*57).toFixed(0)}));await p.pic('b_drift');
console.log(await p.evaluate(()=>{K('keyup','KeyA');brk=0;run(60,()=>{thr=0});return 'drift money '+(currency-__c)+' v '+S().v.toFixed(0)}));
// gas
console.log(await p.evaluate(()=>{const r=S().life.rings().find(r=>r.k==='gas');hhNos.set(.1);S().put(r.x,r.y-7,0);run(5);return 0}));await p.pic('b_gas');
console.log(await p.evaluate(()=>{const r=S().life.rings().find(r=>r.k==='gas');S().put(r.x,r.y,0);run(120);return 'nos '+hhNos.get()}));
console.log(await p.evaluate(()=>{S().put(197,90,0);S().life.day(6);run(1000);return hhWorld.night()}));await p.pic('b_night');
await p.evaluate(()=>{S().put(197,90,0);S().life.day(3);run(1000)});await p.pic('b_sunset');
console.log([...new Set(p.logs)].slice(0,8));await p.b.close()})()
