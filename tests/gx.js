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

const errs=p=>p.logs.filter(l=>/ERR|error/i.test(l)).slice(0,4).join();
const grid=async(p,n)=>shot(p,n);
for(const [w,h] of [[1210,620],[390,780],[552,606],[800,360]]){const p=await mk(w,h,false);
 await p.evaluate(()=>{currency=5603;carXP=3720;updateCurrency();store.set('highwayHustleCurrency','5603');__step(5)});await p.tap('[data-menu="garage"]');await p.evaluate(()=>__step(30));await p.waitForTimeout(300);await shot(p,'gx'+w);
 console.log(w,'over',await p.evaluate(()=>{const o=[],I=['gxTop','gxStats','gxNav'].map(i=>[i,document.getElementById(i).getBoundingClientRect()]).concat([['arrow',document.querySelectorAll('.gxArr')[0].getBoundingClientRect()],['go',document.querySelector('#gxPick .gxGo').getBoundingClientRect()]]);I.forEach((a,i)=>{const r=a[1];if(r.left<0||r.right>innerWidth||r.top<0||r.bottom>innerHeight)o.push('OUT '+a[0]);I.slice(i+1).forEach(b=>{if(a[1].left<b[1].right&&a[1].right>b[1].left&&a[1].top<b[1].bottom&&a[1].bottom>b[1].top)o.push(a[0]+'/'+b[0])})});[...document.querySelectorAll('#gxNav button,#gxTop>*')].forEach(b=>{if(b.scrollWidth>b.clientWidth+1)o.push('cut '+b.textContent)});return o.join()||'none'}));
 for(const n of ['cars','paint','wraps','upgrades','tools','level']){await p.tap('#gxNav [data-n="'+n+'"]');await p.evaluate(()=>__step(40));await p.waitForTimeout(380);if(n=='paint')await p.tap('[data-i="#3185ff"]');if(n=='wraps')await p.tap('[data-i="tiger"]');await p.evaluate(()=>__step(3));await shot(p,'gx'+w+n);
  const c=await p.evaluate(()=>[...document.querySelectorAll('#gxWin *')].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+2&&e.tagName!='svg').map(e=>e.className||e.id||e.tagName).join());if(c)console.log(' cut in',n,c)}
 console.log(errs(p));}
// real buying test
const p=await mk(1210,620,false);const q=f=>p.evaluate(f);const step=()=>q(()=>__step(3));
await q(()=>{currency=3000;carXP=3000;updateCurrency();__step(5)});await p.tap('[data-menu="garage"]');await step();const S=()=>q(()=>[currency,carType,carColor,carWrap,store.get('hhCarColor'),store.get('hhCarWrap'),engineLevel].join(' '));
await p.tap('.gxArr:last-child');await step();console.log('look at next car',await q(()=>gxStats.children[0].textContent+' | '+gxPick.children[1].textContent),await S());await p.tap('#gxPick .gxGo');await step();console.log('bought',await S());
await p.tap('#gxNav [data-n="paint"]');await p.waitForTimeout(350);await p.tap('[data-i="#9b3bff"]');console.log('try purple',await S());await p.tap('#gxX');console.log('closed, back to old',await S());await p.waitForTimeout(350);
await p.tap('#gxNav [data-n="paint"]');await p.waitForTimeout(350);await p.tap('[data-i="#3185ff"]');await p.tap('#gxFoot .gxGo');console.log('bought blue',await S());
await p.tap('#gxNav [data-n="wraps"]');await p.waitForTimeout(350);await p.tap('[data-i="flame"]');await p.tap('#gxFoot .gxGo');console.log('flame (level 7 ok)',await S());await p.tap('[data-i="galaxy"]');await p.tap('#gxFoot .gxGo');console.log('galaxy too expensive',await S(),await q(()=>hhToast&&document.getElementById('hhToast').textContent));
await p.tap('#gxNav [data-n="upgrades"]');await p.waitForTimeout(350);await p.tap('#gxBody [data-i="0"]');console.log('engine +1',await S());
await p.tap('#gxNav [data-n="tools"]');await p.waitForTimeout(350);for(const i of [2,3,4])await p.tap('#gxBody [data-i="'+i+'"]');console.log('kit+pro, parts locked',await S(),await q(()=>[store.get('hhRepairKits'),store.get('hhToolOwned3'),store.get('hhToolOwned4'),document.getElementById('hhToast').textContent].join(' ')));
await p.tap('#gxNav [data-n="upgrades"]');console.log('10% off engine lvl2 (500)',await q(()=>document.querySelector('#gxBody [data-i="0"]').textContent));
await p.tap('#gxBack');await step();console.log('home',await q(()=>document.body.className+' '+hmCar.textContent));
await p.tap('#startBtn');await p.waitForTimeout(420);await p.tap('#mpGo');await step();const hit=()=>q(()=>{obstacles.forEach(o=>scene.remove(o));obstacles.length=0;const o=hhWorld.mk('car',30);o.position.set(player.position.x,-3.2,0);obstacles.length=0;obstacles.push(o);__step(3);return running+' kits '+store.get('hhRepairKits')});console.log('crash 1 (kit)',await hit());console.log('crash 2',await hit());
console.log(errs(p));await b.close();})().catch(e=>{console.error(e);process.exit(1)});
