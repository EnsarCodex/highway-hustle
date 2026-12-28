const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
const three=fs.readFileSync('node_modules/three/build/three.min.js');
async function mk(w,h,daily){
 const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true});const p=await c.newPage();p.logs=[];
 p.on('console',m=>p.logs.push(m.type()+': '+m.text().slice(0,160)));p.on('pageerror',e=>p.logs.push('PAGEERR '+e.message));
 await p.route('**/*',r=>{const u=r.request().url();if(u.includes('three.min.js'))return r.fulfill({body:three,contentType:'text/javascript'});if(u.startsWith('http://g/'))return r.fulfill({body:fs.readFileSync(process.argv[2]),contentType:'text/html; charset=utf-8'});r.abort()});
 await p.addInitScript((daily)=>{
  let T=1000,q=[],id=0;window.__draw=false;window.__n={};performance.now=()=>T;
  window.requestAnimationFrame=f=>{q.push(f);return ++id};
  window.__step=(n,ms=16.7)=>{for(let i=0;i<n;i++){T+=ms;const c=q;q=[];c.forEach(f=>f(T))}return q.length};
  for(const P of [WebGL2RenderingContext.prototype,WebGLRenderingContext.prototype])for(const k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const o=P[k];if(!o)continue;P[k]=function(){const i=this.canvas.parentElement?(this.canvas.parentElement.id||'MAIN'):'none';__n[i]=(__n[i]||0)+1;if(__draw)return o.apply(this,arguments)}}
  if(!daily){const d=new Date();localStorage.setItem('hhDailyLast',d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2));localStorage.setItem('hhDailyStreak','1')}
 },daily);
 await p.goto('http://g/');await p.waitForTimeout(500);return p}
const shot=async(p,n)=>{await p.evaluate(()=>{__draw=true;__step(1);__draw=false});await p.screenshot({path:n+'.png'})};
const vis=(p,s)=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return'MISSING';const r=e.getBoundingClientRect(),t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return [getComputedStyle(e).display,Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height),'top:'+(t&&(t.id||t.className||t.tagName))].join(' ')},s);
const R=(k,v)=>console.log(k,'=>',typeof v==='string'?v:JSON.stringify(v));

const p=await mk(1210,620,false);const q=f=>p.evaluate(f);await q(()=>{startBtn.click();mpGo.click();__step(3);window._eg=endGame;endGame=()=>{};spawnObstacle=()=>{}});
console.log('long drive',await q(()=>{const W=hhWorld,kinds={},seq=[];let on=0,gap=0,jump=0,moved=0,cap=0,seen=new Set(),last=null,mem0=renderer.info.memory.geometries;const v=new THREE.Vector3(),m=new THREE.Matrix4();thr=1;
 for(let i=0;i<16000;i++){hasShield=false;score=20;__step(1);const iy=W.inst.position.y;let y=W.chunks.map(c=>c.y+iy).sort((a,b)=>a-b);if(y[0]>-24||y[7]+40<205)gap++;for(let k=1;k<8;k++)if(Math.abs(y[k]-y[k-1]-40)>.01)gap++;
  W.chunks.forEach(c=>{if(!seen.has(c.items)){seen.add(c.items);kinds[c.kind]=(kinds[c.kind]||0)+1;seq.push(c.kind[0]);c.items.forEach(o=>{if(Math.abs(o.x)<8.6&&!/^0(\\.1)?$/.test(String(o.x)))on++})}});
  if(i%50===0){W.inst.children.forEach(m=>{if(m.count>=m.cap)cap++});const it=W.chunks[3].items[0];if(Math.abs(it.m[13]-it.y)>.01)jump++}}
 return JSON.stringify({places:seen.size,kinds,order:seq.join('').slice(0,60),thingsOnRoad:on,gaps:gap,badPos:jump,groupsFull:cap,geoGrowth:renderer.info.memory.geometries-mem0,startY:W.inst.position.y})}));
console.log('two runs differ',await q(()=>{const f=()=>hhWorld.chunks.map(c=>c.kind).join();const a=f();reset();const b=f();reset();return a+' | '+b+' | '+f()}));
console.log('fast phone stays full:',await q(()=>{thr=1;for(let i=0;i<700;i++){hasShield=false;__step(1,16.7)}return hhWorld.lite()}),' slow phone:',await q(()=>{const o=[];for(let i=0;i<700;i++){__step(1,45);if(i%160===0)o.push(hhWorld.lite())}return o.join()}));
await shot(p,'lite3');console.log(p.logs.filter(l=>!/GPU stall/.test(l)).slice(0,5).join('\n')||'no errors');await b.close();})().catch(e=>{console.error(e);process.exit(1)});
