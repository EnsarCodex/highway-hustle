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

const p=await mk(1210,620,true);const errs=()=>p.logs.filter(l=>/ERR|error/i.test(l)).join();
await p.evaluate(()=>{currency=5603;carXP=3720;highScore=531;highUI();updateCurrency();__step(60)});await p.waitForTimeout(1500);
const st=()=>p.evaluate(()=>['startscreen','secondaryPanel','dailyPanel'].map(i=>i+':'+getComputedStyle(document.getElementById(i)).display).join(' ')+' garage:'+garageWorkshop.classList.contains('show')+' help:'+hhHowToPlayPanel.className+' home:'+document.body.className);
console.log('first open',await st(),'badge',await p.evaluate(()=>dailyBtn.className));await shot(p,'q_home');
await p.tap('#dailyBtn');await p.waitForTimeout(200);console.log('daily',await st());await shot(p,'q_daily');await p.tap('#dailyClaim');console.log(' coins',await p.evaluate(()=>currency+' '+dailyBtn.className));await p.tap('#dailyClose');console.log(' closed',await st());
for(const m of ['leaderboards','achievements','settings']){await p.tap('[data-menu="'+m+'"]');await p.waitForTimeout(250);console.log(m,await st());await shot(p,'q_'+m);if(m==='settings'){await p.tap('#hmSnd');console.log(' sound',await p.evaluate(()=>soundEnabled+' slider '+!!document.querySelector('#secondaryContent .hhMusicVolumeSlider')));await p.tap('#hmSnd');await p.tap('#hmHelp');await p.waitForTimeout(400);console.log(' help',await st());await p.tap('#hhHowToPlayClose')}else await p.tap('#secondaryClose')}
await p.tap('#hmSound');console.log('sound btn',await p.evaluate(()=>soundEnabled));await p.tap('#hmSound');
await p.tap('#hmCar');await p.evaluate(()=>__step(5));console.log('car -> garage',await st());await p.tap('#gxBack');await p.evaluate(()=>__step(5));console.log('back',await st());
await p.evaluate(()=>{carType='coupe';hhSwapPlayer('coupe');__step(20)});console.log('name',await p.evaluate(()=>hmCar.textContent));
await p.tap('#startBtn');await p.waitForTimeout(420);await p.tap('#mpGo');for(const [i,n] of [[0,4],[1,14],[2,18],[3,40]]){await p.evaluate(n=>__step(n),n);await shot(p,'q_go'+i)}
console.log('playing',await st(),await p.evaluate(()=>[running,score.toFixed(1),obstacles.length,camera.fov.toFixed(1)]));
await p.evaluate(()=>{endGame()});await p.tap('#gameoverHomeBtn');await p.evaluate(()=>__step(30));console.log('home again',await st(),await p.evaluate(()=>obstacles.length));await shot(p,'q_home2');
await p.tap('#startBtn');await p.waitForTimeout(420);await p.tap('#mpGo');await p.evaluate(()=>__step(10));await p.evaluate(()=>pauseBtn.click());await p.tap('#quitHomeBtn');await p.evaluate(()=>__step(10));console.log('quit from pause',await st());
console.log('leaks',await p.evaluate(()=>{const a=player.parent.children.length;for(let i=0;i<10;i++){startBtn.click();mpGo.click();__step(5);quitToHome();__step(5)}return a+' '+player.parent.children.length}),errs());
await b.close();})().catch(e=>{console.error(e);process.exit(1)});
