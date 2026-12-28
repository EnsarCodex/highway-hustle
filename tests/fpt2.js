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
await q(()=>{Math.random=()=>.4;window.hhKmhText=()=>document.getElementById('hhKmh').textContent;startBtn.click();mpGo.click();__step(3);window._eg=endGame;endGame=()=>{};window._so=spawnObstacle;spawnObstacle=()=>{};spawnPower=()=>{};thr=1;__step(40)});await p.waitForTimeout(350);
console.log('button',await vis(p,'#hhView'));await p.click('#hhView');console.log('after tap',await q(()=>hhView()+' saved '+localStorage.getItem('hhView')+' near '+(__step(2),camera.near)+' head '+player.userData.drv.head.visible));
const W=await q(()=>{const i=player.userData.drv.info.wheel,v=new THREE.Vector3(...i);player.localToWorld(v);v.project(camera);return [(v.x*.5+.5)*innerWidth,(-v.y*.5+.5)*innerHeight]});
await p.mouse.move(W[0],W[1]);await p.mouse.down();const L0=await q(()=>playerLane);await p.mouse.move(W[0]-70,W[1],{steps:4});const L1=await q(()=>playerLane);await p.mouse.move(W[0]-10,W[1],{steps:4});await p.mouse.move(W[0]+90,W[1],{steps:6});const L2=await q(()=>playerLane);await p.mouse.up();console.log('finger on wheel lanes',L0,'left ->',L1,'right ->',L2);
await q(()=>__step(60));
console.log('oil',await q(()=>{const o=[];__step(1);const h={userData:{type:'oil'},position:player.position.clone()};const z=hhWorld.mk('oil',player.position.y+1);let mx=0;obstacles.forEach(k=>{k.position.x=player.position.x;k.position.y=player.position.y});for(let i=0;i<90;i++){__step(1);mx=Math.max(mx,Math.abs(player.rotation.z))}return 'max turn '+(mx*57.3).toFixed(0)+'° end '+player.rotation.z.toFixed(3)+' x '+player.position.x.toFixed(2)+' lane '+LANES[playerLane]}));
console.log('pause',await q(()=>{pauseGame();__step(20);const a=camera.position.toArray().join();__step(20);const r=a===camera.position.toArray().join();resumeGame();__step(10);return 'still '+r+' running '+running}));
console.log('crash',await q(()=>{endGame=_eg;const o=hhTraffic.make('sedan');o.position.set(player.position.x,player.position.y+.5,0);o.userData={lethal:true,type:'car',halfW:.55,halfH:1,speedFactor:.8,f:.8};scene.add(o);obstacles.push(o);__step(3);return 'running '+running+' over '+gameover.style.display+' near '+camera.near+' head '+player.userData.drv.head.visible}));await p.waitForTimeout(400);console.log('button hidden after crash',await vis(p,'#hhView'));
console.log('again',await q(()=>{restart.click();__step(5);return hhView()+' near '+camera.near+' rot '+player.rotation.z}));
console.log('speed screen',await q(()=>{const g=CanvasRenderingContext2D.prototype,o=g.fillText;let last='';g.fillText=function(t){if(/^\d+$/.test(t)&&this.canvas.width===384)last=t;return o.apply(this,arguments)};const r=[];endGame=()=>{};for(const id of ['pickup','coupe','rally','muscle','hyper','hauler','pickup']){hhSwapCar(id);reset();thr=1;for(let k=0;k<3;k++){for(let i=0;i<130;i++){hasShield=false;__step(1)}r.push(id+' '+hhKmhText()+'='+last)}thr=0;brk=1;__step(60);r.push('brake '+hhKmhText()+'='+last);brk=0}return r.join(' | ')}));
console.log(p.logs.filter(l=>!/GPU stall/.test(l)).slice(0,5).join('\n')||'no errors');await b.close();})().catch(e=>{console.error(e);process.exit(1)});
