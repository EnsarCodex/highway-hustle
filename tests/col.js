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

const q=f=>p.evaluate(f);const p=await mk(1210,620,false);const E=()=>p.logs.filter(l=>/ERR|error/i.test(l)).slice(0,4).join();
// like Ensar's save: rally painted green, owns 3 cars
await q(()=>{for(const [k,v] of Object.entries({hhCarType:'rally',hhCarColor:'#2ecc71',hhCarWrap:'none',hhOwnedCars:'["pickup","muscle","rally"]',hhOwnedColors:'["#ff3b3b","#2ecc71"]',highwayHustleCurrency:'9000',hhCarXP:'5000'}))store.set(k,v)});
console.log('type key',await q(()=>Object.keys(localStorage).filter(k=>/car/i.test(k)).join()));
await p.reload();await p.waitForTimeout(600);await q(()=>{currency=9000;carXP=5000;updateCurrency();if(carType!=='rally'){hhSwapCar('rally')}__step(5)});
const body=()=>q(()=>'#'+player.userData.bodyMat.color.getHexString());
const S=async n=>console.log(n,'| driving',await q(()=>carType+' '+carColor+' '+carWrap),'body',await body());
await S('start');await p.tap('[data-menu="garage"]');await q(()=>__step(20));
const names=[];for(let i=0;i<6;i++){await q(()=>__step(3));names.push(await q(()=>gxStats.children[0].textContent+' '+carColor+' '+carWrap));await shot(p,'c'+i);await p.tap('.gxArr:last-child')}
console.log(names.join('\n'));
// back on rally after 6 steps; leave while viewing another car
await p.tap('.gxArr:last-child');await p.tap('#gxBack');await q(()=>__step(20));await S('left while looking at another car');
await p.tap('[data-menu="garage"]');await q(()=>__step(5));
await p.tap('#gxNav [data-n="paint"]');await p.waitForTimeout(350);console.log('rally paint labels',await q(()=>[...document.querySelectorAll('#gxBody em')].map(e=>e.textContent).join()));
await p.tap('[data-i="#3185ff"]');await p.tap('#gxFoot .gxGo');await S('rally painted blue');await p.tap('#gxX');await p.waitForTimeout(350);
const drive=async id=>{await p.tap('#gxNav [data-n="cars"]');await p.waitForTimeout(350);await p.tap('[data-i="'+id+'"]');await p.tap('#gxFoot .gxGo');await p.tap('#gxX');await p.waitForTimeout(350);await q(()=>__step(3));await S('drive '+id)};
await drive('muscle');await p.tap('#gxNav [data-n="wraps"]');await p.waitForTimeout(350);await p.tap('[data-i="flame"]');await p.tap('#gxFoot .gxGo');await S('muscle flames');await p.tap('#gxX');await p.waitForTimeout(350);
await drive('hyper');await drive('rally');await drive('muscle');await drive('pickup');
await p.tap('#gxNav [data-n="paint"]');await p.waitForTimeout(350);await p.tap('[data-i="#20242a"]');await p.tap('.gxArr:last-child').catch(()=>{});await p.tap('#gxX');await S('tried black, closed');
await drive('muscle');await p.tap('#gxBack');await q(()=>__step(20));await p.waitForTimeout(700);console.log('home label',await q(()=>carType+' / '+hmCar.textContent));await p.reload();await p.waitForTimeout(700);await q(()=>__step(5));await S('reload');console.log(await q(()=>hmCar.textContent),E());
await b.close();})().catch(e=>{console.error(e);process.exit(1)});
