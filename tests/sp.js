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

const p=await mk(1210,620,false);const st=()=>p.evaluate(()=>['gameover','spinPanel'].map(i=>i+':'+getComputedStyle(document.getElementById(i)).display).join(' ')+' coins:'+currency+' btn:'+gameoverSpinBtn.disabled+'/'+gameoverSpinBtn.textContent);
await p.evaluate(()=>{startBtn.click();mpGo.click();__step(3)});
for(let n=1;n<=3;n++){
 // real crash into a car
 await p.evaluate(()=>{let o=null,y=30;obstacles.forEach(k=>scene.remove(k));obstacles=[];while(!(o=hhWorld.mk('car',y)))y+=5;o.position.set(player.position.x,-3.2,0);obstacles=[o];__step(3)});
 console.log('crash',n,'running',await p.evaluate(()=>running),await st());await p.waitForTimeout(3000);console.log(' after 3s',await st());
 if(n==1)await shot(p,'crash');
 if(n==2){const b=await p.$('#gameoverSpinBtn');await b.tap();console.log(' tapped wheel',await st());await p.tap('#spinGo');await p.waitForTimeout(13000);console.log(' after spin',await st());await p.tap('#spinClose');console.log(' closed',await st())}
 await p.tap('#restart');await p.evaluate(()=>__step(3));console.log(' play again',await st());
}
console.log(p.logs.filter(l=>/ERR|error/i.test(l)).join('\n'));await b.close();})().catch(e=>{console.error(e);process.exit(1)});
