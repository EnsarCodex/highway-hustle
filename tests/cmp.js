const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,file,tag]=process.argv;
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
const three=fs.readFileSync('node_modules/three/build/three.min.js');
const c=await b.newContext({viewport:{width:1210,height:620},hasTouch:true,isMobile:true});const p=await c.newPage();p.on('pageerror',e=>console.log(tag,'ERR',e.message.slice(0,150)));
await p.route('**/*',r=>{const u=r.request().url();if(u.includes('three'))return r.fulfill({body:three,contentType:'text/javascript'});if(u=='http://g/')return r.fulfill({body:fs.readFileSync(file),contentType:'text/html; charset=utf-8'});r.abort()});
await p.addInitScript(()=>{let T=1000,q=[],id=0;performance.now=()=>T;window.requestAnimationFrame=f=>{q.push(f);return ++id};
 window.__draw=true;window.__step=(n,ms=16.7)=>{for(let i=0;i<n;i++){window.__draw=i>=n-3;T+=ms;const c=q;q=[];c.forEach(f=>f(T))}};
 for(const P of [WebGL2RenderingContext.prototype,WebGLRenderingContext.prototype])for(const k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const o=P[k];if(o)P[k]=function(){if(__draw)return o.apply(this,arguments)}}
 const d=new Date();localStorage.setItem('hhDailyLast',d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2));localStorage.setItem('hhDailyStreak','1')});
await p.goto('http://g/');await p.waitForTimeout(1500);
await p.evaluate(()=>__step(40));await p.waitForTimeout(500);
await p.screenshot({path:`cmp_${tag}_home.png`,timeout:90000});
const btn=await p.evaluate(()=>{const v=[...document.querySelectorAll('button,div,a')].filter(e=>e.offsetParent!==null&&/^\W*(tap to start|play|start|start game|play now|drive)\W*$/i.test(e.textContent.trim()));const e=v[v.length-1];if(e){e.click();return e.id+' '+e.textContent.trim()}return 'none '+[...document.querySelectorAll('button')].filter(e=>e.offsetParent).map(e=>e.textContent.trim()).join('|')});
console.log(tag,btn);
await p.waitForTimeout(800);await p.evaluate(()=>__step(150));await p.waitForTimeout(4500);await p.evaluate(()=>__step(60));await p.waitForTimeout(400);
await p.screenshot({path:`cmp_${tag}_drive.png`,timeout:90000});await b.close()})();
