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

for(const [w,h] of [[1210,620],[552,606],[390,780],[800,360]]){const p=await mk(w,h,false);
 await p.evaluate(()=>{startBtn.click();mpGo.click();__step(3);thr=1;__step(60)});await p.waitForTimeout(400);
 const a=await p.evaluate(()=>score);console.log(w,h,await vis(p,'#hhHowToPlayBtn'));await p.tap('#hhHowToPlayBtn');
 await p.evaluate(()=>__step(300));const b=await p.evaluate(()=>[score,running,paused,getComputedStyle(pauseOverlay).display]);await p.waitForTimeout(300);await shot(p,'h'+w);
 const m=await p.evaluate(()=>{const s=hhHelpScroll;const cut=[...s.querySelectorAll('.hhHelpCard')].filter(c=>c.scrollWidth>c.clientWidth+1).length,r=[s.scrollHeight,s.clientHeight,cut,[...s.querySelectorAll('img')].every(i=>i.naturalWidth>0)];s.scrollTop=1e5;return r});await shot(p,'h'+w+'b');
 console.log(' scoreFrozen',Math.abs(a-b[0])<.5,b.slice(1),'scroll/client/cut/imgs',m,await vis(p,'#hhHowToPlayClose'));
 await p.tap('#hhHowToPlayClose');const c=await p.evaluate(()=>{obstacles.forEach(o=>scene.remove(o));obstacles.length=0;spawnObstacle=()=>{};thr=1;const s=score;__step(60);return [score>s,running,paused]});console.log(' goes on after Got it',c);
 await p.evaluate(()=>endGame());await p.waitForTimeout(300);await p.tap('#hhHowToPlayBtn');console.log(' on crash screen',await p.evaluate(()=>[hhHowToPlayPanel.className,paused]));await p.tap('#hhHowToPlayClose');await p.tap('#restart');console.log(' restart',await p.evaluate(()=>[running,paused]),p.logs.filter(l=>/ERR|error/i.test(l)).join());}
await b.close();})().catch(e=>{console.error(e);process.exit(1)});
