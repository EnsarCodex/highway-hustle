// real keyboard in the stores. arg: nothing
const L=require('./lib');(async()=>{const p=await L.open({w:1210,h:620,ls:{hhGraphics:'low',hhFootTip:'1',highwayHustleCurrency:'9000'}});let bad=0;const ok=(t,v)=>{const g=v===true||(v&&v.ok);if(!g)bad++;console.log(g?'OK ':'BAD',t,v===true?'':JSON.stringify(v))};
const key=async k=>{await p.keyboard.press(k,{delay:60});await p.evaluate(()=>__step(6))};
await p.evaluate(()=>{window.S=()=>hhRoam.state();window.X=()=>S().shop.test;hhRoam.go('summer');window.__D=renderer.hhDraw;renderer.hhDraw=()=>{};__step(60)});
for(const [k,x,y] of [['food',3.1,3.2],['clothes',3.1,2.1],['guns',3.8,3.55]]){
 await p.evaluate(k=>{if(!S().foot.on){const d=S().shop.doors[0];S().put(d.x-5,d.y-3.85,-1.57);vfrac=0;__step(5);S().foot.getOut();__step(8)}const d=S().shop.doors.filter(z=>z.k===k)[0],M=S().foot.test.ME;M.x=d.x;M.y=d.y-.2;__step(5)},k);
 await key('f');await p.evaluate(()=>__step(70));ok(k+': F goes in',await p.evaluate(()=>S().shop.on));
 await p.evaluate(([x,y])=>{X().at(x,y);__step(5)},[x,y]);await key('f');ok(k+': F opens the window and it stays',await p.evaluate(()=>S().shop.look));if(k==='food'){await p.evaluate(()=>{renderer.hhDraw=__D;__step(2)});await p.pic('keys');await p.evaluate(()=>{renderer.hhDraw=()=>{}})};
 const c=await p.evaluate(()=>currency);await key('f');ok(k+': F buys',await p.evaluate(c=>({ok:S().shop.look&&currency<c,c,now:currency}),c));
 const i=await p.evaluate(()=>X().look?X().look.i:-1);await key('ArrowRight');const j=await p.evaluate(()=>X().look?X().look.i:-1);await key('a');ok(k+': arrows and A',{ok:j===i+1&&await p.evaluate(i=>!!X().look&&X().look.i===i,i),i,j});
 await p.keyboard.down('f');for(let n=0;n<6;n++)await p.keyboard.down('f');await p.keyboard.up('f');ok(k+': holding F does not buy again and again',await p.evaluate(()=>S().shop.look&&(X().BAG.f.burger||0)<=2));
 if(k==='clothes'){const c=await p.evaluate(()=>currency);await p.evaluate(()=>{X().step(4)});await key('Space');ok('Space buys too',await p.evaluate(c=>currency<c,c))}
 await key('Escape');ok(k+': Esc closes, no pause',await p.evaluate(()=>({ok:!S().shop.look&&!paused&&S().shop.on,l:S().shop.look,p:paused})));
 if(k==='food'){await key('b');ok('B opens the bag',await p.evaluate(()=>document.getElementById('hhBagW').classList.contains('on')));await key('Escape');ok('Esc closes the bag',await p.evaluate(()=>({ok:!document.getElementById('hhBagW').classList.contains('on')&&!paused,p:paused})))}
 await p.evaluate(()=>{X().at(3.8,.6);__step(5)});await key('f');await p.evaluate(()=>__step(70));ok(k+': F goes out',await p.evaluate(()=>!S().shop.on&&S().foot.on))}
ok('no errors',{ok:!p.logs.length,l:p.logs.slice(0,3)});console.log(bad?'BAD '+bad:'ALL OK');await p.b.close()})()
