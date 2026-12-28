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
 await p.addInitScript(()=>{const o=AudioNode.prototype.connect;window.__an={};AudioNode.prototype.connect=function(d){const r=o.apply(this,arguments);if(d instanceof AudioDestinationNode){const k=this instanceof DynamicsCompressorNode?'car':'music';const a=this.context.createAnalyser();a.fftSize=32768;o.call(this,a);__an[k]=a}return r};window.lvl=()=>Object.keys(__an).map(k=>{const b=new Float32Array(32768);__an[k].getFloatTimeDomainData(b);return k+' '+Math.sqrt(b.reduce((q,v)=>q+v*v,0)/32768).toFixed(3)}).join('  ')});
 await p.goto('http://g/');await p.waitForTimeout(500);return p}
const shot=async(p,n)=>{await p.evaluate(()=>{__draw=true;__step(1);__draw=false});await p.screenshot({path:n+'.png'})};
const vis=(p,s)=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return'MISSING';const r=e.getBoundingClientRect(),t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return [getComputedStyle(e).display,Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height),'top:'+(t&&(t.id||t.className||t.tagName))].join(' ')},s);
const R=(k,v)=>console.log(k,'=>',typeof v==='string'?v:JSON.stringify(v));

const p=await mk(1210,620,false);
const say=async(n,ms=1200)=>{await p.waitForTimeout(ms);console.log(n,await p.evaluate(()=>lvl()))};
await p.touchscreen.tap(500,40);await say('home',3500);
await p.evaluate(()=>{startBtn.click();mpGo.click();spawnObstacle=()=>{};spawnPower=()=>{};__step(3);obstacles.forEach(o=>scene.remove(o));obstacles.length=0;window.VV=.5;setInterval(()=>{vfrac=VV;thr=1},5)});
await say('driving, verse',8000);await p.evaluate(()=>{VV=1});await say('top speed',6000);await say('chorus (33s+)',18000);await p.evaluate(()=>{VV=.6});await say('driving in chorus',2500);
await p.evaluate(()=>pauseGame());await say('paused',1500);await p.evaluate(()=>resumeGame());await say('resumed',1500);
await p.evaluate(()=>muteBtn.click());await say('muted',1500);await p.evaluate(()=>muteBtn.click());await say('unmuted',1500);
await p.evaluate(()=>hhSetMusicVolume(.2));await say('slider 20%',1500);
await p.evaluate(()=>endGame());await say('crashed',2500);
console.log(p.logs.filter(l=>/ERR|error|song/i.test(l)).join('\n'));await b.close();})().catch(e=>{console.error(e);process.exit(1)});
