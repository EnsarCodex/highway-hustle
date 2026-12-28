// node lanes.js file seed : full run with a rising score; how many things per lane, for each 200 points
const {chromium}=require('/home/claude/npm/node_modules/playwright');
(async()=>{const [,,file,...seeds]=process.argv;const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
for(const seed of seeds){const p=await b.newPage({viewport:{width:412,height:460}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(seed=>{let T=1000,q=[],id=0;performance.now=()=>T;window.requestAnimationFrame=f=>{q.push(f);return ++id};window.__step=()=>{T+=16.7;const c=q;q=[];c.forEach(f=>f(T))};let S=+seed;Math.random=()=>{S=(S*16807)%2147483647;return S/2147483647};
 for(const P of [WebGL2RenderingContext.prototype])for(const k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])P[k]=function(){};localStorage.setItem('hhGraphics','low')},seed);
await p.goto('file://'+file);await p.waitForTimeout(1200);
const r=await p.evaluate(()=>{startBtn.click();mpGo.click();hhSteer=()=>{};renderer.hhDraw=()=>{};renderer.hhRaw=()=>{};spawnPower=()=>{};endGame=()=>{};const L=[-5,-2.5,0,2.5,5],out={},seen=new Set();let bad=0,run=[0,0,0,0,0],longest=[0,0,0,0,0];
 for(let i=0;i<13000&&score<2300;i++){thr=1;hasShield=false;playerX=100;player.position.x=100;__step();const k=Math.floor(score/200)*200,c=out[k]=out[k]||[0,0,0,0,0];
  for(let n=0;n<5;n++)run[n]+=.0167;
  for(const o of obstacles){if(!seen.has(o.uuid)&&o.position.y<player.position.y+2){seen.add(o.uuid);const x=o.userData.baseX??o.position.x,n=L.findIndex(l=>Math.abs(l-x)<1.2);if(n>=0){c[n]++;run[n]=0}}if(o.userData.lethal&&o.userData.f<.6)bad++}
  if(score<500)run=[0,0,0,0,0];for(let n=0;n<5;n++)longest[n]=Math.max(longest[n],run[n])}
 return {out,bad,longest:longest.map(v=>+v.toFixed(1))}});
console.log('seed',seed,'slow',r.bad,'longest empty s',r.longest.join('/'),'|',Object.entries(r.out).map(([k,v])=>k+':'+v.join(',')).join('  '));await p.close()}
await b.close()})().catch(e=>{console.error(e);process.exit(1)});
