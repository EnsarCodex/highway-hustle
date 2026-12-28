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

const p=await mk(1210,620,false);
await p.evaluate(()=>{startBtn.click();mpGo.click();__step(3);window.__e=0;const e=endGame;endGame=()=>{__e++;e()};spawnObstacle=()=>{};spawnPower=()=>{};obstacles.forEach(o=>scene.remove(o));obstacles.length=0;window.go=(k,n,L)=>{obstacles.forEach(o=>scene.remove(o));obstacles.length=0;playerLane=L;playerX=LANES[L];player.position.x=playerX;const o=k==='hole'?hole():oil();o.userData={type:k,halfW:.6,halfH:.6,lethal:false,speedFactor:1};o.position.set(playerX+.2,player.position.y+1.9,.03);scene.add(o);obstacles.push(o)}});
const st=()=>p.evaluate(()=>[score.toFixed(0),player.rotation.toArray().slice(0,3).map(v=>+v.toFixed(2)),+player.position.z.toFixed(2),slipTimer.toFixed(2),running].join(' '));
for(const k of ['hole','oil']){await p.evaluate(k=>{score=150;vfrac=.6;__step(40);score=150;vfrac=.6;go(k,1,1)},k);
 let f=0;for(let i=0;i<8;i++){const n=[4,4,5,6,8,9,9,14][i];await p.evaluate(n=>{for(let j=0;j<n;j++){vfrac=.6;__step(1)}},n);await shot(p,k+i);console.log(k,i,await st())}
 await p.evaluate(()=>__step(60));console.log(k,'end',await st());}
// repeated hits, pause during, restart during, crash during, booster lane bounds
console.log('stress',await p.evaluate(()=>{let bad=0;for(let i=0;i<60;i++){score=150;go(i%2?'oil':'hole',1,i%4);for(let j=0;j<(i%7)*7+4;j++)__step(1,j%2?16.7:50)}__step(90);const a=[player.rotation.z,player.position.z,player.rotation.x].join();go('oil',1,2);__step(20);const z=player.rotation.z;pauseGame();__step(50);const same=player.rotation.z===z;resumeGame();__step(5);endGame();__step(5);restart.click();const c=[player.rotation.z,player.position.z].join();__step(3);return JSON.stringify([a,'pauseFrozen',same,'afterRestart',c,running,'kids',player.parent.children.length])}));
console.log('score 5 pothole',await p.evaluate(()=>{score=5;vfrac=.6;go('hole',1,1);__step(6);return [...document.querySelectorAll('.hhPop')].pop().textContent}));
console.log(p.logs.filter(l=>/ERR|error/i.test(l)).join('\n'));await b.close();})().catch(e=>{console.error(e);process.exit(1)});
