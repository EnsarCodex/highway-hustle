// a robot plays every mission on the free path. node mis.js
const L=require('./lib');(async()=>{const p=await L.open({w:1210,h:620,ls:{hhGraphics:'medium'}});
await p.evaluate(()=>startBtn.click());await p.waitForTimeout(500);await p.pic('m_modes');await p.evaluate(()=>document.querySelector('[data-m=mission]').click());await p.waitForTimeout(300);await p.pic('m_list');
for(let i of (process.argv[2]||"0,1,2,3,4,5,6,7,8,9").split(",").map(Number)){const r=await p.evaluate(i=>{hhMis.start(i);const d=renderer.hhDraw,rr=renderer.hhRaw;window.__d=d;window.__rr=rr;renderer.hhDraw=()=>{};let od=0;const K=(d,on)=>dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code:d<0?'KeyA':'KeyD',key:d<0?'a':'d'}));let key=0;const press=d=>{if(d===key)return;if(key)K(key,0);if(d)K(d,1);key=d};const LL=[-5,-2.5,0,2.5,5];let px=0,min=9e9;
 if(!window.__oo){window.__oo=hhOdo;hhOdo=d=>{window.__od+=d;__oo(d)}}window.__od=0;const N=k=>dispatchEvent(new KeyboardEvent(k?'keydown':'keyup',{key:'n'}));
 for(let s=0;s<60*160&&running;s++){const g=hhMis.get();if(g.x.end)break;thr=1;const x=player.position.x,vx=(x-px)*60;px=x;const c=hhPlan().filter(q=>__od+1>q.a&&__od-1<q.b);let tx=c.length?LL[c[c.length-1].lane]:x;
  if(g.m.k==='coin'){const q=powerups.filter(q=>q.userData.type==='coin'&&q.position.y>1&&q.position.y<14)[0];if(q&&!obstacles.some(o=>o.userData.lethal&&Math.abs(o.position.x-q.position.x)<1.6&&o.position.y>-4&&o.position.y<16))tx=q.position.x}
  if(g.m.k==='close')hhSafe=0;const e=tx-x-vx*.12;press(Math.abs(e)<.18?0:e<0?-1:1);
  if(s%90===0)N((g.m.k==='nos'||g.m.k==='speed'||g.m.k==='race'||g.m.lim)&&s>300&&(s/90)%2<1?1:0);if(g.m.k==='race')min=Math.min(min,g.x.rm-g.x.m);__step(1);
  if(s===420){renderer.hhDraw=d;__step(1);window.__shot=1;renderer.hhDraw=()=>{}}}
 press(0);N(0);const g=hhMis.get();return{i:i+1,k:g.m&&g.m.k,t:g.x.t.toFixed(1),n:Math.round(g.x.n),lead:g.x.rm?Math.round(g.x.rm-g.x.m):0,run:running}},i);
 if(i==9||i==4){await p.evaluate(()=>{renderer.hhDraw=__d;__step(1)});await p.pic('m_end'+i)}
 await p.evaluate(()=>{renderer.hhDraw=()=>{};__step(1)});await p.waitForTimeout(1300);r.res=await p.evaluate(()=>msEnd.classList.contains('on')&&msEnd.innerText.replace(/\s+/g,' ').slice(0,110));if(i==0){await p.evaluate(()=>{renderer.hhDraw=__d;__step(2)});await p.pic('m_res')}
 await p.evaluate(()=>{renderer.hhDraw=__d});console.log(JSON.stringify(r),await p.evaluate(()=>JSON.stringify(hhMis.get().st)))}
console.log([...new Set(p.logs)].slice(0,5));await p.b.close()})()
