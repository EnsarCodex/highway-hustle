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

const f=process.argv[2],p=await mk(400,300,false);
// long simulated drives: count vehicles whose bodies overlap; test ways through and horn use
const r=await p.evaluate(()=>{const real=window.endGame;startBtn.click();mpGo.click();__step(3);window.endGame=()=>{};endGame=()=>{};
 const D={car:[.55,1.2],truck:[.8,2.7],bike:[.28,.85]};let out=[];
 for(const st of [0,3,6,9,14]){let ov=0,pairs=new Set(),walls=0,near=0,mx=0,sp=0,fr=0,honks=0,ex='';
  for(let i=0;i<5400;i++){score=st*100+30;hasShield=false;shield.visible=false;thr=(i%1800)<1500;brk=(i%1800)>=1650;if(playerLane===4){}if(i%70===0){hhHonk();honks++}if(i%40===0){playerLane=Math.floor(Math.random()*4);playerX=LANES[playerLane]}__step(1,i%2?16.7:33);
   if(!running)running=true;
   const V=obstacles.filter(o=>o.userData.lethal);mx=Math.max(mx,V.length);fr++;
   for(let a=0;a<V.length;a++)for(let b=a+1;b<V.length;b++){const A=V[a],B=V[b],s=D[A.userData.type],t=D[B.userData.type];if(Math.abs(A.position.x-B.position.x)<s[0]+t[0]&&Math.abs(A.position.y-B.position.y)<s[1]+t[1]){ov++;const k=A.uuid+B.uuid;if(!pairs.has(k)){pairs.add(k);ex=ex||[A.userData.type,B.userData.type,A.position.x.toFixed(2),B.position.x.toFixed(2),(A.position.y-B.position.y).toFixed(2),A.userData.hornTarget,B.userData.hornTarget].join()}}}
   for(const y of [-5.2]){let n=0;for(const l of [-5,-2.5,0,2.5])if(V.some(o=>Math.abs(o.position.x-l)<o.userData.halfW+.55&&Math.abs(o.position.y-y)<o.userData.halfH+1))n++;if(n===4)walls++}}
  out.push({stage:st,overlapPairs:pairs.size,ex,overlapFrames:ov,wallFrames:walls,maxVehicles:mx,honks})}
 return out});
r.forEach(x=>console.log(JSON.stringify(x)));console.log(p.logs.filter(l=>/ERR|error/i.test(l)).slice(0,5).join('\n'));
await b.close();})().catch(e=>{console.error(e);process.exit(1)});
