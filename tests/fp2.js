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

const p=await mk(1210,620,false);const q=(f,a)=>p.evaluate(f,a);
await q(()=>{startBtn.click();mpGo.click();__step(3);window._eg=endGame;endGame=()=>{};spawnPower=()=>{}});
const names=(process.argv[3]||'pickup,coupe,rally,muscle,hyper,hauler').split(',');await q(()=>{hhView('in')});
for(const id of names){await q(id=>{hhSwapCar(id);thr=1;for(let i=0;i<150;i++){score=20;hasShield=false;__step(1)}obstacles.forEach(o=>scene.remove(o));obstacles.length=0;[['sedan',-2.5,14],['truck',2.5,20],['taxi',-5,9],['suv',0,-15],['bus',-2.5,-17]].forEach(q=>{const o=hhTraffic.make(q[0]);o.position.set(q[1],q[2],0);Object.assign(o.userData,{lethal:true,type:'car',halfW:.1,halfH:.1,speedFactor:1});scene.add(o);obstacles.push(o)});__step(1);__draw=true;__step(3);__draw=false;console.log(1)},id);console.log(id,await q(()=>'HUD '+document.getElementById('hhKmh').textContent));await shot(p,'fp_'+id)}
await p.waitForTimeout(300);console.log(p.logs.filter(l=>!/GPU stall/.test(l)).slice(0,5).join('\n'));await b.close();})().catch(e=>{console.error(e);process.exit(1)});
