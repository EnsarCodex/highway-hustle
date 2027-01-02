// the realistic car on the home screen, in the garage and in the city
const L=require('./lib');(async()=>{const p=await L.open({w:1210,h:620,ls:{hhGraphics:'high',hhCarType:'pickup',hhFootTip:'1',hhOwnedCars:'["pickup","coupe","hyper"]'}});
await p.evaluate(()=>__step(60));await p.pic('eh');
await p.evaluate(()=>{[...document.querySelectorAll('button')].filter(b=>/garage/i.test(b.id+b.textContent))[0].click();__step(40)});await p.pic('eg');
await p.evaluate(()=>{const b=document.getElementById('gxBack');b&&b.click();__step(20);hhRoam.go('summer');window.S=()=>hhRoam.state();const D=renderer.hhDraw;renderer.hhDraw=()=>{};for(let i=0;i<60;i++)__step(1);S().put(133.4,100,0);vfrac=.25;const K=(t,c,k)=>dispatchEvent(new KeyboardEvent(t,{code:c,key:k}));K('keydown','KeyA','a');hhSignals.set(-1);for(let i=0;i<14;i++)__step(1);window.__D=D;renderer.hhDraw=D});await p.pic('ec');
await p.evaluate(()=>{dispatchEvent(new KeyboardEvent('keyup',{code:'KeyA',key:'a'}));renderer.hhDraw=()=>{};S().put(133.4,90,0);vfrac=0;for(let i=0;i<10;i++)__step(1);S().foot.getOut();const M=S().foot.test;for(let i=0;i<60;i++)__step(1);const o=S().foot.own;M.ME.x=o.x+2.6;M.ME.y=o.y+3.0;M.look(2.45,.12);for(let i=0;i<20;i++)__step(1);renderer.hhDraw=__D});await p.pic('ef');
await p.evaluate(()=>{renderer.hhDraw=()=>{};const o=S().foot.own,M=S().foot.test;M.ME.x=o.x-2.2;M.ME.y=o.y-3.2;M.look(-.55,.10);for(let i=0;i<20;i++)__step(1);renderer.hhDraw=__D});await p.pic('ef2');
console.log([...new Set(p.logs)].slice(0,5));await p.b.close()})()
