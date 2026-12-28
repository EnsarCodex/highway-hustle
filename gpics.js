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

const p=await mk(1210,620,false);
const out=await p.evaluate(()=>{const T=THREE,r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});r.setPixelRatio(2);r.setSize(300,180);r.setClearColor(0,0);
 const shot=g=>{const s=new T.Scene(),w=new T.Group();w.rotation.x=-Math.PI/2;s.add(w);g.rotation.z=Math.PI-.72;w.add(g);const l=new T.DirectionalLight(0xffffff,.72);l.position.set(-3,8,6);const k=new T.DirectionalLight(0xbfd4ff,.3);k.position.set(6,3,-2);s.add(l,k,new T.HemisphereLight(0xffffff,0x8899aa,.72));const c=new T.PerspectiveCamera(15.5,300/180,.1,100);c.position.set(0,2.3,7.4);c.lookAt(0,.46,0);c.layers.enable(2);g.traverse(o=>{if(o.material&&o.material.userData.glow)o.material.opacity=1});__draw=true;r.render(s,c);__draw=false;const q=document.createElement('canvas');q.width=240;q.height=144;const x=q.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(r.domElement,0,0,240,144);return q.toDataURL('image/webp',.84)};
 const o={},C={pickup:0xff3b3b,coupe:0x3185ff,rally:0x2ecc71,muscle:0xff8a1e,hyper:0x9b3bff,hauler:0xff3b3b};
 for(const k in C){const g=new T.Group();window.hhRacer.build(g,C[k],k);window.hhRacer.style(g,false,'#'+C[k].toString(16).padStart(6,'0'));o[k]=shot(g)}
 for(const k of ['none','flame','neon','storm','tiger','ice','galaxy']){const g=new T.Group();window.hhRacer.build(g,0xff3b3b,'pickup');window.hhRacer.style(g,k==='flame','#ff3b3b');if(k!=='none')window.hhInferno.add(g,[],k);o['w_'+k]=shot(g)}
 return o});
fs.writeFileSync('gpics.json',JSON.stringify(out));fs.writeFileSync('gp.html','<body style="background:#1c2446;margin:0">'+Object.keys(out).map(k=>'<img src="'+out[k]+'">').join(''));console.log(Object.values(out).join('').length,p.logs.filter(l=>/PAGEERR/.test(l)).join());
await p.goto('about:blank');const q=await b.newPage();await q.setViewportSize({width:980,height:600});await q.setContent(fs.readFileSync('gp.html','utf8'));await q.waitForTimeout(300);await q.screenshot({path:'gp.png'});await b.close();})().catch(e=>{console.error(e);process.exit(1)});
