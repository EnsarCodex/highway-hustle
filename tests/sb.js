// the game inside a locked frame (no saving), like the file preview
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
const three=fs.readFileSync('node_modules/three/build/three.min.js');
const c=await b.newContext({viewport:{width:900,height:460},hasTouch:true,isMobile:true});const p=await c.newPage();const logs=[];
p.on('console',m=>{if(m.type()!='log')logs.push(m.type()+': '+m.text().slice(0,200))});p.on('pageerror',e=>logs.push('PAGEERR '+e.message.slice(0,200)));
await p.route('**/*',r=>{const u=r.request().url();if(u.includes('three.min.js'))return r.fulfill({body:three,contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}});if(u=='http://g/')return r.fulfill({body:'<body style="margin:0"><iframe sandbox="allow-scripts" src="http://g/x" style="border:0;width:900px;height:460px"></iframe>',contentType:'text/html'});if(u=='http://g/x')return r.fulfill({body:fs.readFileSync(process.argv[2]),contentType:'text/html; charset=utf-8'});r.abort()});
await p.addInitScript(()=>{for(const P of [WebGL2RenderingContext.prototype])for(const k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])P[k]=function(){};
 const o=AudioNode.prototype.connect;window.__an={};AudioNode.prototype.connect=function(d){const r=o.apply(this,arguments);if(d instanceof AudioDestinationNode){const k=this instanceof DynamicsCompressorNode?'car':'music';const a=this.context.createAnalyser();a.fftSize=32768;o.call(this,a);__an[k]=a}return r};
 window.lvl=()=>Object.keys(__an).map(k=>{const b=new Float32Array(32768);__an[k].getFloatTimeDomainData(b);return k+' '+Math.sqrt(b.reduce((q,v)=>q+v*v,0)/32768).toFixed(4)+' '+__an[k].context.state})});
await p.goto('http://g/');await p.waitForTimeout(4000);
const f=p.frames().find(x=>x.url()=='http://g/x');
const txt=()=>f.evaluate(()=>[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&/claim|tomorrow|come back/i.test(e.textContent)).map(e=>e.textContent.trim()+(e.disabled?' [off]':'')));
await f.evaluate(()=>document.getElementById('dailyBtn').click());
console.log('buttons',await txt());
const cl=()=>f.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(e=>e.offsetParent&&/^claim/i.test(e.textContent.trim()));if(!e)return null;const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]});
for(let i=0;i<3;i++){const q=await cl();if(!q)break;await p.touchscreen.tap(...q);await p.waitForTimeout(1200);console.log('after claim',i+1,await txt())}
await p.waitForTimeout(5000);
await f.evaluate(()=>{document.getElementById('dailyClose').click();document.getElementById('dailyBtn').click()});console.log('open again',await txt(),await f.evaluate(()=>document.querySelector('#dailyBox .sub').textContent+' money '+currency));
await f.evaluate(()=>document.getElementById('dailyClose').click());
const m1=await f.evaluate(()=>lvl());await f.evaluate(()=>reset());await p.waitForTimeout(9000);console.log('home',m1,'driving');
console.log('sound',await f.evaluate(()=>lvl()));
console.log([...new Set(logs)].join('\n'));await b.close()})();
