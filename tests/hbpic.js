const L=require('./lib');(async()=>{for(const [n,w,h] of [['t',1210,620],['l',780,360],['u',390,800]]){const p=await L.open({w,h,ls:{hhGraphics:'high',hhCarType:'hyper',hhOwnedCars:'["pickup","hyper"]'}});
await p.evaluate(()=>{hhRoam.go('summer');const S=()=>hhRoam.state(),D=renderer.hhDraw;window.K=(t,c,k)=>dispatchEvent(new KeyboardEvent(t,{code:c,key:k}));renderer.hhDraw=()=>{};for(let i=0;i<40;i++)__step(1);S().put(192,170,0);vfrac=.6;for(let i=0;i<20;i++){thr=1;__step(1)}K('keydown','KeyD','d');K('keydown','Space','hhHand');for(let i=0;i<28;i++){thr=1;__step(1)}renderer.hhDraw=D});await p.pic('hb_'+n);
if(n==='l'){await p.evaluate(()=>{K('keyup','KeyD','d');K('keyup','Space','hhHand');hhControls.edit(true)});await p.pic('hb_e');}
await p.b.close()}})()
