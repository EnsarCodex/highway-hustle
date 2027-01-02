// a robot escapes from the jail with the real buttons and the real walking. arg: city, size
const L=require('./lib');(async()=>{const big=process.argv[2]!=='phone';const p=await L.open({w:big?1210:740,h:big?620:360,ls:{hhGraphics:big?'high':'low',hhCarType:'hyper',hhOwnedCars:'["pickup","hyper"]',hhFootTip:'1',highwayHustleCurrency:'5000'}});const T=big?'j':'jp';const ok=(t,v)=>console.log(v===true||(v&&v.ok)?'OK ':'BAD',t,v===true?'':JSON.stringify(v));
await p.evaluate(()=>{window.S=()=>hhRoam.state();window.__D=renderer.hhDraw;window.run=(n,f)=>{renderer.hhDraw=()=>{};for(let i=0;i<n;i++){if(f&&f(i)===false)break;__step(1)}renderer.hhDraw=__D;__step(1)};window.JT=()=>S().jail.test;
/* walk to a place: heading straight, like a finger on the circle */
window.go=(x,y,slow,max)=>{let n=0;const F=S().foot.test;S().foot.run(!slow);run(max||600,()=>{const w=JT().where(),d=Math.hypot(x-w[0],y-w[1]);if(d<.12){F.stick(0,0);return false}n++;const a=Math.atan2(-(x-w[0]),y-w[1])-F.cy,k=slow?.55:1;F.stick(-Math.sin(a)*k,Math.cos(a)*k)});F.stick(0,0);run(4);const w=JT().where();return Math.hypot(x-w[0],y-w[1])<.35};
window.lab=()=>{const e=document.getElementById('ftIn');return e.classList.contains('on')?e.textContent:''};
hhRoam.go('summer');run(120);S().put(133.5,86,0);run(20);S().life.wanted(2);run(5)});
ok('busted = jail',await p.evaluate(()=>{const c=currency;run(900,()=>{thr=brk=0;return !S().jail.on});return {ok:S().jail.on,took:c-currency,left:JT().left,hud:document.getElementById('jlTop').textContent,foot:hhFoot()}}));await p.pic(T+'a');
ok('timer runs, 60 s',await p.evaluate(()=>{const a=JT().left;run(60);const b=JT().left;return {ok:a>58&&a<=60&&Math.abs(a-b-1)<.1,a,b}}));
ok('pause stops the timer',await p.evaluate(()=>{document.getElementById('pauseBtn').click();const a=JT().left;run(30);const b=JT().left;document.getElementById('resumeBtn').click();run(3);return {ok:Math.abs(a-b)<.05}}));
ok('walls and bars hold you',await p.evaluate(()=>{let bad=0;const F=S().foot.test;run(900,i=>{if(i%40===0){const a=Math.random()*7;F.stick(Math.sin(a),Math.cos(a))}if(i%90===0)F.jump();const w=JT().where();if(w[0]<3.4||w[0]>6.6||w[1]<0||w[1]>3.2)bad++});F.stick(0,0);return {ok:!bad,bad}}));
ok('guard away, toilet',await p.evaluate(()=>{JT().left=60;const r=go(4.9,1.6)&&go(4.15,1.15);run(1500,()=>!(JT().J.g1.x>8.5||JT().J.near===undefined)&&JT().J.near!==false);return {ok:r,l:lab(),w:JT().where()}}));await p.pic(T+'b');
ok('tap MOVE THE TOILET',await L.finger(p,'#ftIn')==='ok');
ok('found the lockpick',await p.evaluate(()=>{let n=0;for(let k=0;k<4&&!JT().s.pick;k++){run(1500,()=>JT().J.near);S().foot.getIn();run(170)}return {ok:JT().s.pick,l:lab()}}));await p.pic(T+'c');
ok('lock window',await p.evaluate(()=>{JT().left=60;const r=go(4.9,2.0)&&go(5.45,2.7);run(1200,()=>JT().J.near);const l=lab();S().foot.getIn();run(20);return {ok:r&&l==='PICK THE LOCK'&&S().jail.lock,l}}));await p.pic(T+'d');
ok('a miss costs a step',await p.evaluate(()=>{const k=JT().lk;run(300,()=>Math.abs(k.p-k.g)>k.w/2-.03);JT().tap();const a=k.n;run(300,()=>Math.abs(k.p-k.g)<k.w/2+.05);JT().tap();return {ok:a===1&&k.n===0,a,b:k.n}}));
ok('picked with taps',await p.evaluate(()=>{let t=0;while(JT().lk&&t++<20){const k=JT().lk;run(600,()=>k.hold>0||Math.abs(k.p-k.g)>k.w/2-.03);JT().tap()}run(70);return {ok:JT().s.open,t}}));await p.pic(T+'e');
/* wait until the guard has walked past and looks away */
const away=()=>p.evaluate(()=>{JT().left=60;let n=0;run(2500,()=>{n++;const g=JT().J.g1,w=JT().where();return !(Math.abs(g.x-w[0])>2.4&&(g.x<w[0]?Math.sin(g.a)>.9:Math.sin(g.a)<-.9)&&g.rest<=0&&Math.abs(g.x-w[0])<4.2)});return n});
await away();ok('sneak into the office',await p.evaluate(()=>{const r=go(5.78,2.9)&&go(5.78,3.6)&&go(3.45,5.7)&&go(3.45,6.7);return {ok:r,on:S().jail.busy,w:JT().where(),seen:JT().seen}}));await p.pic(T+'f');
ok('slow steps, keycard',await p.evaluate(()=>{const r=go(2.9,7.3,true)&&go(1.85,7.80,true);const l=lab(),n=JT().noise;S().foot.getIn();run(100);return {ok:r&&JT().s.card,l,n}}));await p.pic(T+'g');
await p.evaluate(()=>{go(2.9,7.3,true);go(3.45,6.75,true)});
const d2=()=>p.evaluate(()=>{JT().left=60;run(2500,()=>{const g=JT().J.g1,w=JT().where();return !(g.rest<=0&&g.x>w[0]+1.2&&Math.sin(g.a)<-.9&&g.x<8)||false})});
await p.evaluate(()=>{JT().left=60;run(3000,()=>{const g=JT().J.g1;return !(g.rest<=0&&g.x<2.4&&Math.sin(g.a)>.9)})});
ok('over to the storage room',await p.evaluate(()=>{const r=go(3.45,5.75)&&go(5.65,5.75)&&go(5.65,7.0)&&go(5.3,7.75);const l=lab();S().foot.getIn();run(120);return {ok:r&&JT().s.alarm,l,on:S().jail.busy,w:JT().where()}}));await p.pic(T+'h');
await p.evaluate(()=>{go(5.65,6.8);JT().left=60;run(3000,()=>{const g=JT().J.g1;return !(g.rest<=0&&g.x<4.6&&Math.sin(g.a)>.9)})});
ok('gate',await p.evaluate(()=>{const r=go(5.65,5.6)&&go(10.1,5.5);const l=lab();S().foot.getIn();run(75);return {ok:r&&JT().s.gate,l,busy:S().jail.busy,w:JT().where()}}));await p.pic(T+'i');
ok('out of the EXIT, in your own car',await p.evaluate(()=>{const c=currency;go(11.2,4.6);go(12.1,5.4);go(12.1,6.9,false,200);run(120);return {ok:!S().jail.on&&!hhFoot()&&currency>=c+500&&player.visible&&!document.getElementById('hhHud').classList.contains('jail'),at:[S().pos.x,S().pos.y],c:currency-c}}));await p.pic(T+'k');
ok('then the police come',await p.evaluate(()=>{thr=1;run(60);thr=0;return true})&&(await p.waitForTimeout(7200),await p.evaluate(()=>{run(3);return {ok:S().life.level===1}})));
ok('second time 90 s, caught = +10',await p.evaluate(()=>{S().life.wanted(0);S().jail.send();run(140);const a=JT().left;const s=JT().s;s.pick=s.open=true;JT().J.door.go=1;run(80);JT().at(5.8,4.2);run(600,()=>!S().jail.busy);run(90);const w=JT().where();return {ok:Math.abs(a-90)<1.5&&S().jail.on&&w[1]<3&&JT().s.open===false&&JT().s.pick,a,w,left:JT().left}}));
ok('time over = free',await p.evaluate(()=>{JT().left=.5;run(140);return {ok:!S().jail.on&&!hhFoot()}}));
ok('home and back: 60 s again',await p.evaluate(()=>{S().jail.send();run(140);const a=JT().left;quitToHome();run(10);const h=!document.getElementById('hhHud').classList.contains('jail')&&player.visible;hhRoam.go('neon');run(60);S().jail.send();run(140);const b=JT().left;S().jail.test.left=0;run(140);return {ok:Math.abs(a-120)<1.5&&h&&Math.abs(b-60)<1.5,a,b,h}}));
ok('no errors',{ok:!p.logs.length,l:[...new Set(p.logs)].slice(0,4)});await p.b.close()})()
