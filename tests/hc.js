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

const F=process.argv[2];
for(const [w,h] of [[1210,620],[390,780],[552,606]]){const p=await mk(w,h,false);
 const r=await p.evaluate(()=>{const box=new THREE.Box3(),B=o=>new THREE.Box3().setFromObject(o),cars=()=>hhHomeCars();__step(5);let inside=0,min=99,over=0,hitP=0,worst=0;const seen={};
  const pb=()=>{const v=player.position;return [v.x-.6,v.x+.6,v.y-1.25,v.y+1.25]};
  const sz=new Map();for(const o of cars()){let b=new THREE.Box3();o.updateMatrixWorld(true);o.children.forEach(c=>{if(c.geometry.type!=='PlaneGeometry'){c.geometry.computeBoundingBox();b.union(c.geometry.boundingBox)}});sz.set(o,b)}
  for(let i=0;i<9000;i++){__step(1,33);const c=camera.position,cx=c.x,cy=-c.z,cz=c.y;const L=cars();for(let a=0;a<L.length;a++){const o=L[a],b=sz.get(o),x0=o.position.x+b.min.x,x1=o.position.x+b.max.x,y0=o.position.y+b.min.y,y1=o.position.y+b.max.y;
    const d=Math.hypot(Math.max(x0-cx,0,cx-x1),Math.max(y0-cy,0,cy-y1),Math.max(b.min.z-cz,0,cz-b.max.z));if(d<min)min=d;if(d<=.1)inside++;
    const q=pb();if(x0<q[1]&&x1>q[0]&&y0<q[3]&&y1>q[2])hitP++;
    for(let k=a+1;k<L.length;k++){const u=L[k],e=sz.get(u);if(x0<u.position.x+e.max.x&&x1>u.position.x+e.min.x&&y0<u.position.y+e.max.y&&y1>u.position.y+e.min.y)over++}}}
  return {minutes:9000*.033/60,framesInsideVehicle:inside,closest:+min.toFixed(2),carsThroughEachOther:over,throughPlayer:hitP}});console.log(w+'x'+h,JSON.stringify(r),p.logs.filter(l=>/ERR|error/i.test(l)).slice(0,2).join());
 if(w!==390&&process.argv[3]){for(const [n,y] of [['a',9],['b',2],['c',-5],['d',-9]]){await p.evaluate(y=>{const t=hhHomeCars()[4],dy=y-t.position.y;hhHomeCars().forEach(o=>{if(o.position.x>0)o.position.y+=dy});__step(1)},y);await shot(p,'tk'+w+n)}
  await p.evaluate(()=>{const t=hhHomeCars()[2],dy=-6-t.position.y;hhHomeCars().forEach(o=>{if(o.position.x<0)o.position.y+=dy});__step(1)});await shot(p,'tk'+w+'e')}}
await b.close();})().catch(e=>{console.error(e);process.exit(1)});
