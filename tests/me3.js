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

const p=await mk(1210,620,false);const q=(f,a)=>p.evaluate(f,a);await q(()=>__step(5));await p.tap('[data-menu="garage"]');await q(()=>__step(30));
console.log(p.logs.join('\n'));const orig=await q(()=>{window._gc=hhGarCam;window._cam=null;hhGarCam=(c,e)=>{_gc(c,e);if(!_cam&&c.zoom!=1){c.zoom=1;c.updateProjectionMatrix()}if(_cam){c.clearViewOffset();c.zoom=_cam[2]||2.6;c.updateProjectionMatrix();c.position.set(..._cam[0]);c.lookAt(..._cam[1]);c.updateMatrixWorld()}}});
const cars=(process.argv[3]||'pickup,coupe,rally,muscle,hyper,hauler').split(',');const views={a:[[-1.6,1.5,6.0],[1.1,.75,1.1],2.8],b:[[5.6,1.3,-.9],[1.2,.6,1.1],2.8]};await p.addStyleTag({content:'#gx,#gx *{visibility:hidden!important}'});

console.log(await q(()=>{const o={};let last=null,lp='';for(let i=0;i<9000;i++){__step(1);const j=hhMan.userData.job,k=j.idx+(j.act||'walk');o[k]=o[k]||{n:0,bad:0,worst:0,jump:0,at:0};const e=Math.max(j.wrench,j.tire);if(j.w>.999){o[k].n++;if(e>.005)o[k].bad++;o[k].worst=Math.max(o[k].worst,+e.toFixed(3))}const h=hhMan.userData.hand();if(last){const d=h.distanceTo(last);if(d>o[k].jump){o[k].jump=+d.toFixed(3);o[k].at=j.t.toFixed(2)+' w'+j.w.toFixed(2)}}last=h}return Object.entries(o).map(e=>e[0]+' '+JSON.stringify(e[1])).join('\n')}));
console.log('two full rounds',await q(()=>{let seen={},jump=0,last=null,bad=0;for(let i=0;i<9000;i++){__step(1);const j=hhMan.userData.job;seen[j.idx+(j.act||'walk')]=1;if(j.w>.999&&(j.wrench>.005||j.tire>.005))bad++;const h=hhMan.userData.hand();if(last)jump=Math.max(jump,h.distanceTo(last));last=h}return Object.keys(seen).join(' ')+' | hand missed: '+bad+' | biggest hand move in one frame '+jump.toFixed(3)}));
console.log('car change while working',await q(()=>{let bad=0,n=0,W={};for(const id of ['hauler','coupe','rally','pickup']){hhMan.userData.go(6);__step(150);carType=id;hhSwapUI(id);for(let i=0;i<120;i++){__step(1);const j=hhMan.userData.job;if(i>70&&j.w>.99){n++;if(j.wrench>.005)bad++;W[id]=Math.max(W[id]||0,j.wrench)}}}return bad+' of '+n+JSON.stringify(W)}));
console.log(p.logs.filter(l=>/ERR|error/i.test(l)).slice(0,3).join());await b.close();})().catch(e=>{console.error(e);process.exit(1)});
