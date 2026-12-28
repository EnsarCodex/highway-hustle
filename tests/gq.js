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

const q=(f,a)=>P.evaluate(f,a);let P;
P=await mk(1210,620,false);await P.addInitScript(()=>{let r=77;Math.random=()=>{r=(r*16807)%2147483647;return r/2147483647}});await P.reload();await P.waitForTimeout(600);await q(()=>__step(5));
console.log('start',await q(()=>hhGraphics.get()+' auto '+hhGraphics.auto()+' lite '+hhWorld.lite()));
await P.tap('[data-menu="settings"]');await P.waitForTimeout(300);await shot(P,'s_high');
for(const k of ['low','medium','high']){await P.tap('.hmSeg [data-g="'+k+'"]');await P.waitForTimeout(100);console.log(k,await q(()=>hhWorld.lite()+' dpr '+renderer.getPixelRatio()+' saved '+localStorage.getItem('hhGraphics')+' sel '+document.querySelector('.hmSeg .sel').textContent+' | '+hmGn.textContent));if(k==='low')await shot(P,'s_low')}
await q(()=>secondaryPanel.style.display='none');
for(const k of ['low','medium','high']){await q(k=>{hhGraphics.set(k);__step(3)},k);await shot(P,'h_'+k)}
await q(()=>{secondaryPanel.style.display='none';startBtn.click();mpGo.click();__step(3);endGame=()=>{};thr=1});
for(const g of [0,6]){await q(g=>{for(let i=0;i<120;i++){score=g*100+20;hasShield=false;__step(1)}hhWorld.set(g)},g);for(const k of ['low','medium','high']){await q(k=>hhGraphics.set(k),k);await shot(P,'r_'+g+k);console.log(g,k,await q(()=>{const gl=renderer.getContext(),px=new Uint8Array(4),rd=()=>gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);__draw=true;rd();let a=Date.now();for(let i=0;i<10;i++){renderer.render(scene,camera);rd()}__draw=false;return Math.round((Date.now()-a)/10)+' ms per picture'}))}}
await q(()=>hhGraphics.set('low'));await P.reload();await P.waitForTimeout(700);await q(()=>__step(5));console.log('after restart',await q(()=>hhGraphics.get()+' lite '+hhWorld.lite()+' dpr '+renderer.getPixelRatio()));
await P.tap('[data-menu="garage"]');for(const k of ['low','medium','high']){await q(k=>{hhGraphics.set(k);__step(40)},k);await shot(P,'g_'+k)}
// player picks high: a slow phone must not change it
console.log('high on a slow phone stays',await q(()=>{hhGraphics.set('high');gxBack.click();__step(20);startBtn.click();mpGo.click();endGame=()=>{};for(let i=0;i<700;i++){hasShield=false;__step(1,45)}return hhGraphics.get()+hhWorld.lite()}));
console.log(P.logs.filter(l=>!/GPU stall/.test(l)).slice(0,5).join('\n')||'no errors');
for(const [w,h] of [[844,390],[390,844],[552,606]]){P=await mk(w,h,false);await q(()=>__step(5));await P.tap('[data-menu="settings"]');await P.waitForTimeout(300);await shot(P,'s_'+w);console.log(w,await q(()=>{const c=secondaryCard;return 'card '+c.clientHeight+' content '+c.scrollHeight+' wide ok '+(c.scrollWidth<=c.clientWidth)}))}
await b.close();})().catch(e=>{console.error(e);process.exit(1)});
