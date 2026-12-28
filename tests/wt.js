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


let p=await mk(1210,620,false);await p.evaluate(()=>{const o=WebGL2RenderingContext.prototype.drawElements;window.__t=0;WebGL2RenderingContext.prototype.drawElements=function(a,c){__t+=c/3;return o.apply(this,arguments)};currency=50000;carXP=20000;updateCurrency();document.querySelector('[data-menu=garage]').click();__step(3)});await p.waitForTimeout(300);
console.log('triangles per frame',await p.evaluate(()=>{__t=0;__step(1);return Math.round(__t)}));

console.log(await p.evaluate(()=>{const out=[];const T=Date.now();for(const c of ['pickup','coupe','rally','muscle','hyper','hauler'])for(const w of ['flame','neon','storm','tiger','ice','galaxy','none']){if(carType!==c)hhSwapCar(c);carWrap=w;applyCarColor();__step(2);const n=player.children.filter(o=>o.userData.wrapDeco).length;if(w==='none'&&n)out.push('leftover '+c)}
hhSwapCar('pickup');carWrap='none';applyCarColor();__step(2);out.push('plain colour '+player.userData.bodyMat.color.getHexString()+' chosen '+carColor);out.push('ms '+(Date.now()-T));return out}));
await shot(p,'plain');
await p.evaluate(()=>{carWrap='galaxy';applyCarColor();garageBack.click();startBtn.click();mpGo.click();__step(60)});console.log('race with wrap',await p.evaluate(()=>running&&score>0));
console.log(p.logs.filter(l=>/ERR|error/i.test(l)).join('\n'));await b.close()})().catch(e=>{console.error(e);process.exit(1)});