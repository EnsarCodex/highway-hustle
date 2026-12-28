// node fair.js file car scores... : plays the real traffic at full speed, then checks if any player could get through
const {chromium}=require('/home/claude/npm/node_modules/playwright');
(async()=>{const [,,file,car,secs,...scores]=process.argv;const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
const p=await b.newPage({viewport:{width:640,height:360}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(car=>{let T=1000,q=[],id=0;performance.now=()=>T;window.requestAnimationFrame=f=>{q.push(f);return ++id};window.__step=()=>{T+=16.7;const c=q;q=[];c.forEach(f=>f(T))};let S=11;Math.random=()=>{S=(S*16807)%2147483647;return S/2147483647};
 for(const P of [WebGL2RenderingContext.prototype])for(const k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])P[k]=function(){};localStorage.setItem('hhGraphics','low');localStorage.setItem('hhCarType',car);localStorage.setItem('hhOwnedCars',JSON.stringify(['pickup',car]))},car);
await p.goto('file://'+file);await p.waitForTimeout(1200);
for(const sc of scores){const r=await p.evaluate(([sc,secs])=>{
  if(running)quitToHome();startBtn.click();mpGo.click();renderer.hhDraw=()=>{};renderer.hhRaw=()=>{};spawnPower=()=>{};
  const B=[],H=[],L=[-5,-2.5,0,2.5,5];let n=0,cnt=0;const N=secs*60,W=500;
  for(let i=0;i<N+W;i++){score=sc;vfrac=1;thr=1;boostT=0;playerX=100;player.position.x=100;__step();if(i<W)continue;
    const bl=[0,0,0,0,0],ho=[0,0,0,0,0];for(const o of obstacles){const u=o.userData,dy=Math.abs(o.position.y-player.position.y);if(dy>u.halfH+1.05)continue;for(let k=0;k<5;k++)if(Math.abs(o.position.x-L[k])<u.halfW+.6){if(u.lethal)bl[k]=1;ho[k]=1}}
    B.push(bl);H.push(ho);n+=obstacles.filter(o=>o.position.y>-5&&o.position.y<45).length}
  // out = leave time, inn = when the new lane must be free, len = how long the move takes, rest = pause between two moves (frames)
  const check=(X,out,inn,len,rest)=>{let dead=0,st=[0,0,0,0,0].map(()=>0),pend=[];const free=(l,a,b)=>{for(let t=a;t<=b&&t<X.length;t++)if(X[t][l])return false;return true};let ok=[0,1,2,3,4].map(l=>X[0][l]?1e9:0);
    for(let t=0;t<X.length;t++){pend=pend.filter(q=>{if(q.t<=t){ok[q.l]=Math.min(ok[q.l],q.t+rest);return false}return true});
      for(let l=0;l<5;l++)if(X[t][l])ok[l]=1e9;
      for(let l=0;l<5;l++)if(ok[l]<=t)for(const m of [l-1,l+1])if(m>=0&&m<5&&free(l,t,t+out)&&free(m,t+inn,t+len)&&!pend.some(q=>q.l===m&&q.t<=t+len))pend.push({l:m,t:t+len});
      if(ok.every(v=>v>=1e9)&&!pend.length){dead++;for(let u=t;u<X.length;u++){if(X[u].some(v=>!v)){t=u;ok=[0,1,2,3,4].map(l=>X[u][l]?1e9:u);break}if(u===X.length-1)t=u}}}
    return dead/secs*60};
  // bot: sees only the road in front of it (75 m of 92), picks the way that stays free the longest, 3 choices per second
  const bot=(X,seed)=>{let h=Math.round(75/(speed*SPEEDK)*60),l=2,crash=0;const mv=14;
    const best=(l,t,e,m)=>{const k=l*1000+(t-0);if(m.has(k))return m.get(k);m.set(k,t);let u=t;while(u<e&&u<X.length&&!X[u][l])u++;let r=u;if(u<e){for(let q=u-10;q>=t&&r<e;q-=5)for(const n of [l-1,l+1])if(n>=0&&n<5){let ok=true;for(let z=q+5;z<=q+mv&&ok;z++)if(z<X.length&&X[z][n])ok=false;for(let z=q;z<=q+8&&ok;z++)if(z<X.length&&X[z][l])ok=false;if(ok)r=Math.max(r,best(n,q+mv,e,m))}}m.set(k,r);return r};
    for(let t=0;t<X.length-h;){if(X[t][l]){crash++;t+=90;l=[2,1,3,0,4].find(k=>!X[t]||!X[t][k])??1;continue}const e=t+h,m=new Map();let u0=t;while(u0<e&&!X[u0][l])u0++;if(u0>=e){t+=5;continue}const stay=best(l,t+5,e,m);if(stay>=e&&u0>t+5){t+=5;continue}
      let to=l,bs=0;for(const n of [l-1,l+1])if(n>=0&&n<5){let ok=true;for(let z=t+5;z<=t+mv&&ok;z++)if(X[z]&&X[z][n])ok=false;for(let z=t;z<=t+8&&ok;z++)if(X[z]&&X[z][l])ok=false;if(ok){const v=best(n,t+mv,e,m);if(v>bs){bs=v;to=n}}}
      if(bs>stay&&to!==l){l=to;t+=mv}else t+=5}
    return crash/secs*60};
  const walls=B.filter((r,i)=>r.every(v=>v)&&!(i&&B[i-1].every(v=>v))).length/secs*60;
  return {speed:Math.round(speed*SPEEDK),onRoad:+(n/N).toFixed(1),avgBlocked:+(B.reduce((a,r)=>a+r[0]+r[1]+r[2]+r[3]+r[4],0)/N).toFixed(2),walls:+walls.toFixed(1),perfect:+check(B,7,4,14,2).toFixed(1),human:+check(B,10,6,20,18).toFixed(1),bot:+bot(B).toFixed(1),noHoles:+check(H,10,6,20,18).toFixed(1)}},[+sc,+secs]);console.log('score',sc,JSON.stringify(r))}
await b.close()})().catch(e=>{console.error(e);process.exit(1)});
