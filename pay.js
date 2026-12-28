<!-- DAMAGE COST: pay for the crash with your coins and keep driving with the same score -->
<style>
html body #gameover #hhPay{height:74px;border:0!important;background:linear-gradient(#5df093,#22bd61 52%,#0f8f45)!important;box-shadow:0 5px 0 #08602c!important;margin:12px 0 16px!important;font-size:26px!important;line-height:1.05!important;text-shadow:0 2px 3px rgba(0,60,20,.6)}
#hhPay small{display:block;margin-top:5px;font-size:16px;letter-spacing:.02em;opacity:.95}
html body #gameover #hhPay.no{background:linear-gradient(#4a5472,#343c58)!important;box-shadow:0 5px 0 #1d2338!important;color:#c3cbe6!important;text-shadow:none}
#hhPayInfo{display:flex;justify-content:center;gap:8px 18px;margin-top:9px;font-size:17px;color:#aebbe0}#hhPayInfo b{color:#ffd45c;font-weight:800}
html body #gameover #gameoverSpinBtn,html body #gameover #gameoverHomeBtn{display:inline-block!important;width:calc(50% - 6px)!important;margin:0!important;font-size:19px!important;vertical-align:top}
html body #gameover #gameoverSpinBtn{margin-right:12px!important}
html body #gameover #restart{height:58px;margin:0 0 17px!important;font-size:26px!important}
@media (max-height:420px){html body #gameover #hhPay{height:56px;font-size:22px!important;margin:7px 0 11px!important}#hhPay small{font-size:14px;margin-top:3px}html body #gameover #restart{height:44px;margin-bottom:11px!important}#hhPayInfo{margin-top:4px;font-size:15px}}
body:has(#gameover[style*="block"]) #hhToast{top:8px!important}
/* text always fits, also with big phone letters */
html body #gameover #gameoverSpinBtn,html body #gameover #gameoverHomeBtn{white-space:nowrap;overflow:hidden;padding:0 4px!important;font-size:calc(19px*var(--z,1))!important}html body #gameover #hhPay{font-size:calc(26px*var(--z,1))!important}#hhPay small{font-size:calc(16px*var(--z,1))}#hhPayInfo{font-size:calc(17px*var(--z,1));white-space:nowrap}
</style>
<script>
(function(){
 var go=document.getElementById('gameover'),re=document.getElementById('restart'),info=document.createElement('div'),b=document.createElement('button'),cost=0; info.id='hhPayInfo'; b.id='hhPay'; b.type='button'; go.insertBefore(info,re); go.insertBefore(b,re);
 function usd(n){ return '$'+n.toLocaleString('en-US'); }
 /* price: what you hit + how fast you were, then x2 for every repair you already bought in this run */
 function price(){ var o=window.hhCrashO,h=o?o.userData.halfH:1,kind=h>2?['a truck',250]:h<.9?['a motorbike',100]:['a car',150],top=145+carStat('top')+(engineLevel+carStat('engine'))*3,v=Math.max(6,Math.round(vfrac*top*(boostT>0?1.3:1)));
   return {what:kind[0],v:v,cost:Math.round((kind[1]+v)/10)*10*Math.pow(2,hhFixN)}; }
 function paint(){ var no=currency<cost; b.classList.toggle('no',no); b.setAttribute('aria-disabled',no); b.innerHTML='DAMAGE COST '+usd(cost)+'<small>'+(no?'You need '+usd(cost-currency)+' more':'Pay and keep driving')+'</small>'; info.lastChild.innerHTML='You have <b>'+usd(currency)+'</b>'; }
 var _e=window.endGame; window.endGame=function(){ var p=price(),r=_e.apply(this,arguments); cost=p.cost; info.innerHTML='<span>You hit '+p.what+' at '+p.v+' km/h</span><span></span>'; paint(); return r; };
 setInterval(function(){ if(go.style.display==='block'&&!running&&cost)paint(); },400);        // coins from Spin & Win count too
 b.onclick=function(e){ e.stopPropagation(); if(running||go.style.display!=='block'||!cost)return; if(currency<cost){ hhToast('You need '+usd(cost-currency)+' more to repair the car.'); return; }
   var c=cost; cost=0; currency-=c; store.set('highwayHustleCurrency',currency); updateCurrency(); hhFixN++;
   var y=player.position.y; obstacles=obstacles.filter(function(o){ var d=o.position.y-y,near=o.userData.lethal?d>-9&&d<20:d>-3&&d<8; if(near)scene.remove(o); return !near; });      // a clear road to start again
   vfrac=Math.max(6/145,Math.min(vfrac,.30)); boostT=0; slipTimer=0; thr=0; brk=0; hhSafe=3; window.hhCrashO=null; go.style.display='none'; document.getElementById('pauseBtn').style.display='flex'; paused=false; running=true; lastTime=performance.now(); nextLoop(); hhToast('Car repaired! Go!'); };
 /* 3 safe seconds: the blue ring blinks around the car */
 var was=false; window.hhSafeTick=function(dt){ if(hhSafe>0){ hhSafe=Math.max(0,hhSafe-dt); was=true; shield.visible=hhSafe>0&&(hhSafe>1?true:Math.floor(hhSafe*8)%2===0)||hasShield; } else if(was){ was=false; shield.visible=hasShield; } };
})();
</script>
