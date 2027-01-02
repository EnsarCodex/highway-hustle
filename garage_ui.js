<!-- NEW GARAGE MENU: car picker, stats, paint, wraps, upgrades, tools and level -->
<style>
#garageWorkshop>.garageTools,#garageWorkshop>.garagePanel,#garageWorkshop>.garageHint,#garageWorkshop>.garageHeader,#garageWorkshop>.garageSystem,#garageSystem,#garageBack,#hhPrevBar{display:none!important}
body.hhGar #playerInfo,body.hhGar #muteBtn{display:none!important}
#gx{position:fixed;inset:0;z-index:160;display:none;pointer-events:none;color:#fff;font:italic 800 18px/1.1 HHBar,'Arial Narrow',Arial,sans-serif;user-select:none;-webkit-user-select:none}
body.hhGar #gx{display:block}#gx *{box-sizing:border-box}#gx button{pointer-events:auto;color:#fff;font:inherit;cursor:pointer;border:0;margin:0}
#gx svg{display:block}
.gxP{background:rgba(12,17,38,.80);border:1px solid rgba(255,255,255,.17);border-radius:14px;box-shadow:0 6px 18px rgba(0,0,0,.34)}
#gxTop{position:absolute;top:max(14px,env(safe-area-inset-top));left:18px;right:18px;display:flex;gap:10px;align-items:center}
#gxTop>*{height:50px;display:flex;align-items:center}
#gxBack{padding:0 18px 0 10px!important;gap:7px;font-size:22px!important;background:linear-gradient(#ffb334,#ff6d16 55%,#ee3b10)!important;border:0!important;text-shadow:0 2px 2px rgba(120,20,0,.5)}#gxBack svg{width:26px;height:26px}
#gxLv{padding:0 16px 0 6px!important;gap:11px;text-align:left}#gxLv i,.gxBig{font-style:italic;display:flex;align-items:center;justify-content:center;color:#2a1200;background:linear-gradient(#ffe066,#ff9a1c);box-shadow:inset 0 -3px 0 rgba(0,0,0,.16)}
#gxLv i{width:38px;height:38px;border-radius:11px;font-size:21px}#gxLv small{display:block;font-size:13px;color:#aebbe0;margin-top:4px}
.gxXp{height:7px;border-radius:7px;background:rgba(255,255,255,.18);overflow:hidden}.gxXp i{display:block!important;width:0;height:100%!important;border-radius:7px!important;background:linear-gradient(90deg,#ff8a1e,#ffe04a)!important;box-shadow:none!important}
#gxLv .gxXp{width:112px;margin-top:4px}
#gxCoins{margin-left:auto;padding:0 17px 0 10px;gap:9px;font-size:23px;font-variant-numeric:tabular-nums}#gxCoins svg{width:29px;height:29px}
#gxStats{position:absolute;left:18px;top:84px;width:clamp(210px,21vw,262px);padding:13px 16px 14px;transition:opacity .2s}
#gxStats h3{margin:0 0 2px;font-size:27px;line-height:1}#gxStats p{margin:0 0 9px;font-size:15px;color:#ffd45c}
.gxS{margin-top:8px;font-size:15px;color:#cfd8f3}.gxS div{display:flex;justify-content:space-between}.gxS b{color:#fff;font-weight:800}
.gxS u{display:block;position:relative;height:8px;margin-top:4px;border-radius:8px;background:rgba(255,255,255,.15);overflow:hidden}.gxS u i{position:absolute;inset:0 auto 0 0;border-radius:8px;background:linear-gradient(90deg,#ff7a1e,#ffd23f);transition:width .3s}
#gxPick{position:absolute;left:0;right:0;bottom:clamp(92px,18vh,116px);display:flex;align-items:center;justify-content:center;gap:12px;transition:opacity .2s}
.gxArr{width:58px;height:58px;display:flex;align-items:center;justify-content:center;border-radius:16px!important;border:1px solid rgba(255,255,255,.2)!important}.gxArr svg{width:30px;height:30px}
.gxGo{min-width:220px;height:58px;padding:0 28px!important;border-radius:15px;font-size:25px!important;letter-spacing:.02em;background:linear-gradient(#ffc03a,#ff7a17 52%,#f0390f);box-shadow:0 5px 0 #98200a,0 10px 24px rgba(255,90,20,.35);text-shadow:0 2px 0 rgba(120,20,0,.5)}
.gxGo:active{transform:translateY(4px);box-shadow:0 1px 0 #98200a}.gxGo.done{background:linear-gradient(#4fd07a,#1f9a50);box-shadow:0 5px 0 #0f6331;text-shadow:0 2px 0 rgba(0,60,20,.5)}.gxGo.no{background:linear-gradient(#5b678f,#3c4569);box-shadow:0 5px 0 #262d49;text-shadow:none}
#gxNav{position:absolute;left:14px;right:14px;bottom:max(12px,env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(6,1fr);gap:clamp(6px,.9vw,12px)}
#gxNav button{position:relative;height:clamp(56px,11.500vh,72px);display:flex;align-items:center;justify-content:center;gap:10px;border-radius:15px;border:1px solid rgba(255,255,255,.19);border-bottom:4px solid var(--c);background:linear-gradient(rgba(34,43,80,.93),rgba(14,19,42,.95));font-size:clamp(16px,1.8vw,22px)!important;box-shadow:0 8px 20px rgba(0,0,0,.34);min-width:0;padding:0 6px}
#gxNav svg{flex:none;width:clamp(26px,2.9vw,34px);height:clamp(26px,2.9vw,34px);color:var(--c)}#gxNav button.on{background:var(--c);color:#11162e;border-color:#fff}#gxNav button.on svg{color:#11162e}#gxNav button:active,.gxArr:active,#gxBack:active{transform:translateY(2px);filter:brightness(1.2)}
#gxWin{position:absolute;top:78px;right:14px;bottom:clamp(82px,15.500vh,100px);width:min(480px,46vw);display:flex;flex-direction:column;overflow:hidden;border-radius:20px;border:1px solid rgba(255,255,255,.2);background:linear-gradient(rgba(28,36,70,.97),rgba(13,18,41,.98));box-shadow:0 20px 50px rgba(0,0,0,.55);pointer-events:auto;transform:translateX(112%);visibility:hidden;transition:transform .28s cubic-bezier(.2,.8,.3,1),visibility 0s .28s}
#gx.open #gxWin{transform:none;visibility:visible;transition:transform .28s cubic-bezier(.2,.8,.3,1)}
#gx.open #gxPick,#gx.open #gxStats.hide{opacity:0}#gx.open #gxPick button{pointer-events:none}
#gxWin header{flex:none;display:flex;align-items:center;height:56px;padding:0 10px 0 18px;font-size:27px;background:linear-gradient(90deg,#ff9d1e,#e2331f);text-shadow:0 2px 3px rgba(0,0,0,.35)}#gxWin header span{flex:1}
#gxX{width:40px;height:40px;border-radius:50%;background:rgba(0,0,0,.26);display:flex;align-items:center;justify-content:center}#gxX svg{width:22px;height:22px}
#gxBody{flex:1;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;padding:14px}
#gxFoot{flex:none;padding:12px 14px 16px;border-top:1px solid rgba(255,255,255,.13);display:flex;align-items:center;gap:14px}#gxFoot:empty{display:none}#gxFoot .gxGo{flex:none;min-width:190px;height:52px;font-size:22px!important;margin-left:auto}#gxFoot div{min-width:0;font-size:21px}#gxFoot small,.gxC small{display:block;font:500 14px/1.3 Arial,sans-serif;color:#b9c4e6;margin-top:3px}
.gxNote{font:500 14px/1.45 Arial,sans-serif;color:#b9c4e6;margin:2px 2px 12px}
.gxGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}
.gxCard{position:relative;display:block;width:100%;padding:6px 6px 10px!important;border-radius:15px;border:2px solid rgba(255,255,255,.13)!important;background:radial-gradient(circle at 50% 34%,rgba(120,140,210,.34),rgba(255,255,255,.05) 70%);text-align:center;font-size:18px!important}
.gxCard img{display:block;width:100%;height:auto;aspect-ratio:5/3;object-fit:contain}.gxCard em{display:block;font-size:15px;margin-top:3px;color:#ffd45c}.gxCard.own em{color:#74e39a}.gxCard.sel{border-color:#ffb02e!important;box-shadow:0 0 0 2px rgba(255,176,46,.35),inset 0 0 26px rgba(255,150,30,.25)}
.gxPaint{height:74px;border-radius:12px;margin:2px 2px 9px;box-shadow:inset 0 8px 14px rgba(255,255,255,.42),inset 0 -10px 16px rgba(0,0,0,.36)}
.gxC{display:flex;align-items:center;gap:12px;padding:10px 12px;margin-bottom:9px;border-radius:15px;background:rgba(255,255,255,.075);border:1px solid rgba(255,255,255,.12);font-size:20px}
.gxC>svg{flex:none;width:44px;height:44px;padding:8px;border-radius:12px;background:rgba(0,0,0,.28);color:var(--c,#ffb02e)}.gxC>div{flex:1;min-width:0}.gxC .gxXp{margin-top:7px}
.gxB{flex:none;min-width:86px;height:46px;padding:0 13px!important;border-radius:12px;font-size:19px!important;background:linear-gradient(#ffb334,#f2560f);box-shadow:0 4px 0 #98200a}.gxB:active{transform:translateY(3px);box-shadow:0 1px 0 #98200a}.gxB.no{background:#434d74;box-shadow:0 4px 0 #2a3150;color:#c3cbe6!important}.gxB.done{background:#1f9a50;box-shadow:0 4px 0 #0f6331}
.gxNow{display:block;margin-top:5px;font-size:15px;line-height:1.2;color:#b9c4e6}.gxNow b{color:#fff;font-weight:800}.gxNow i{font-style:normal;font-size:12px;color:#ffb02e}.gxNow b,.gxNow em{white-space:nowrap}.gxNow em{font-style:italic;color:#74e39a}.gxC.up{animation:gxUp .7s}@keyframes gxUp{25%{transform:scale(1.03);border-color:#74e39a;box-shadow:0 0 26px rgba(80,230,140,.6)}}
.gxBig{width:86px;height:86px;border-radius:24px;font-size:44px;margin:4px auto 10px}
.gxMid{text-align:center;font-size:21px}.gxMid .gxXp{height:14px;margin:9px 0 7px}
@media (orientation:portrait){
 #gxStats{top:78px;width:clamp(178px,44vw,250px);padding:10px 13px 12px}#gxStats h3{font-size:23px}
 #gxNav button{flex-direction:column;gap:4px;height:clamp(62px,8.500vh,84px);font-size:clamp(12px,3.2vw,18px)!important;padding:0 2px}
 #gxPick{bottom:clamp(92px,12vh,124px)}.gxGo{min-width:min(46vw,240px);padding:0 14px!important}
 #gxWin{left:10px;right:10px;width:auto;top:auto;height:50%;bottom:clamp(82px,11vh,108px);transform:translateY(125%)}
 #gxLv .gxXp{width:64px}#gxLv small{display:none}#gx.open #gxStats{opacity:0}
 #gxFoot .gxGo{min-width:130px}
}
@media (max-height:440px) and (orientation:landscape){#gxStats{top:64px;padding:8px 13px 10px}#gxStats h3{font-size:21px}#gxStats p{margin-bottom:0;font-size:13px}.gxS{margin-top:4px;font-size:13px}.gxS u{height:5px;margin-top:2px}#gxTop{top:8px}#gxTop>*{height:44px}#gxLv i{width:32px;height:32px}#gxNav button{height:48px}#gxPick{bottom:72px}.gxArr,.gxGo{height:48px}#gxWin{top:58px;bottom:68px}#gxWin header{height:46px}}
</style>
<script>
(function(){
 if(!window.HH_CARS||!window.hhSwapUI)return;
 var PIC=__GPICS__,$=function(i){return document.getElementById(i);},ws=$('garageWorkshop');
 var S=function(p){ return '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+p+'</svg>'; };
 var I={back:S('<path d="M19 7l-9 9 9 9"/>'),next:S('<path d="M13 7l9 9-9 9"/>'),x:S('<path d="M8 8l16 16M24 8 8 24"/>'),
  cars:S('<path d="M4 20v-4.500l3.200-1.600L10.400 8h9.400l4.400 5.900 3.800 1.400V20h-2.400M9.600 20h11.200"/><path d="M9.800 13.800h13"/><circle cx="8.400" cy="21" r="2.900" fill="currentColor"/><circle cx="22.600" cy="21" r="2.900" fill="currentColor"/>'),
  paint:S('<path d="M5 6h18v7H5zM23 9.500h4V17H15v3.500"/><path d="M12.700 20.500h4.600V28h-4.600z" fill="currentColor"/>'),
  wraps:S('<path d="M16 4c1 5 7 7.500 7 14.500a7 7 0 0 1-14 0c0-3 1.500-4.500 2.500-6.500 1 1.500 1.500 2 2.500 2.500C14.500 11 14 7.500 16 4z"/><path d="M16 19.500c1.500 1.500 2.300 2.300 2.300 3.700a2.300 2.300 0 0 1-4.600 0c0-1.400 1.300-2.200 2.300-3.700z" fill="currentColor"/>'),
  upgrades:S('<path d="M18 3 7 18h8l-1.500 11L25 13.500h-8z" fill="currentColor"/>'),
  tools:S('<path d="M4 13h24v13H4zM11 13V8h10v5M4 19h24"/><path d="M14 17.500h4v4h-4z" fill="currentColor"/>'),
  level:S('<path d="m16 4 3.600 7.600 8.400 1-6.200 5.700 1.600 8.200L16 22.400l-7.400 4.100 1.600-8.200L4 12.600l8.400-1z"/>'),
  engine:S('<path d="M8 11h4V8h8v3h3l3 4v8h-4l-2 3h-9l-3-4H8zM4 13v8M4 17h4M14 5h4"/>'),handling:S('<circle cx="16" cy="16" r="11"/><circle cx="16" cy="16" r="3" fill="currentColor"/><path d="M5.500 14.500 13 16M26.500 14.500 19 16M16 19v8"/>'),
  armor:S('<path d="M16 4l10 3.500V15c0 6.500-4 10.500-10 13C10 25.500 6 21.500 6 15V7.500z"/><path d="m11.500 15.500 3.300 3.300 5.700-6"/>'),turbo:S('<path d="M16 3c4.500 4 6 8 6 13l-3 4h-6l-3-4c0-5 1.500-9 6-13zM10 16l-4 4v5l5-3M22 16l4 4v5l-5-3"/><path d="M14 24h4l-2 5z" fill="currentColor"/>'),
  magnet:S('<path d="M6 5h6v11a4 4 0 0 0 8 0V5h6v11a10 10 0 0 1-20 0zM6 10h6M20 10h6"/>'),cash:S('<circle cx="16" cy="16" r="11.500"/><path d="M20 11.500c-1-1.300-2.300-1.700-4-1.700-2.200 0-4 1-4 3s1.800 2.600 4 3.100 4.200 1.200 4.200 3.300-2 3.200-4.200 3.200c-2 0-3.500-.6-4.400-2M16 7v18"/>'),slow:S('<path d="M9 4h14M9 28h14M10.500 4c0 7 11 9 11 24M21.500 4c0 7-11 9-11 24"/>'),
  wrench:S('<path d="M20.500 4.500a7 7 0 0 0-7 9L4.500 22.500l5 5 9-9a7 7 0 0 0 9-8.500l-4.500 4.300-4.500-1-1-4.500z"/>'),tire:S('<circle cx="16" cy="16" r="12"/><circle cx="16" cy="16" r="5.500"/><path d="M16 10.500V4M16 28v-6.500M10.500 16H4M28 16h-6.500"/>'),kit:S('<path d="M4 11h24v15H4zM11 11V7h10v4M16 14.500v8M12 18.500h8"/>'),gear:S('<circle cx="16" cy="16" r="4.200"/><path d="M13.600 4h4.800l.7 3.500 2.600 1.500 3.400-1.200 2.400 4.200-2.700 2.300v3.400l2.700 2.300-2.400 4.200-3.400-1.200-2.600 1.500-.7 3.500h-4.800l-.7-3.500-2.600-1.500-3.400 1.200-2.400-4.200 2.700-2.300v-3.400L4.500 12l2.400-4.200L10.300 9l2.600-1.500z"/>'),
  coin:'<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="#f08a12"/><circle cx="16" cy="15" r="13" fill="#ffc928"/><circle cx="16" cy="15" r="9.500" fill="none" stroke="#f0a012" stroke-width="2"/><path d="m16 8.800 1.900 3.900 4.300.6-3.100 3 .7 4.200-3.800-2-3.800 2 .7-4.200-3.100-3 4.300-.6z" fill="#fff6c8"/></svg>'};
 var PAINT=[['Red','#ff3b3b',0],['Blue','#3185ff',250],['Green','#2ecc71',400],['Purple','#9b3bff',600],['Orange','#ff8a1e',800],['Black','#20242a',1000]],
  WRAP=[['No Wrap','none',1,0,'Clean paint'],['Inferno Flames','flame',3,1500,'Hot flames'],['Neon Rush','neon',6,2500,'Bright neon lines'],['Thunder Storm','storm',10,4000,'Lightning bolts'],['Street Tiger','tiger',15,6000,'Tiger stripes'],['Arctic Ice','ice',22,9000,'Cracked ice'],['Galaxy Racer','galaxy',30,14000,'Stars and space']],
  UPS=[['Engine','engine',250,'Much faster car, quicker start','#ff9a2e',function(){return engineLevel;},function(){engineLevel++;}],
   ['Handling','handling',200,'Turn harder and faster, and lose less speed in corners','#4fd6ff',function(){return handlingLevel;},function(){handlingLevel++;}],
   ['Armor','armor',400,'Drive on after a crash, for free','#74e39a',function(){return Math.min(3,armorLevel);},function(){armorLevel=Math.min(3,armorLevel)+1;},3,[400,1500,4000]],
   ['NOS Tank','turbo',350,'More NOS, and it fills up faster','#ff5d7d',function(){return turboLevel;},function(){turboLevel++;}],
   ['Coin Magnet','magnet',250,'Pulls coins to your car','#ff7ad1',function(){return magnetLevel;},function(){magnetLevel++;}],
   ['Cash Bonus','cash',300,'More money for every run and every road coin','#ffd23f',function(){return cashLevel;},function(){cashLevel++;}],
   ['Slow-Mo','slow',280,'Longer slow motion, with extra score','#c79bff',function(){return slowLevel;},function(){slowLevel++;}]],
  /* what you have now and what the next level gives, worked out with the same numbers the game drives with */
  SHOW={engine:function(){ return ['Top speed',hhTopSpeed()+' km/h']; },handling:function(){ return ['Steering power',Math.round(hhSideMax()/9.2*100)+'%']; },
   armor:function(){ return ['Free crashes',armorLevel+carStat('armor')+' per run']; },turbo:function(){ return ['Tank',(3+turboLevel)+' s, refill '+Math.round(hhNosFill())+' s']; },
   magnet:function(){ return ['Magnet reach',magnetLevel?hhMagR().toFixed(1)+' m':'none']; },cash:function(){ return ['Runs','+'+cashLevel*10+'%, coin $'+hhCoinPay()]; },
   slow:function(){ return ['Lasts',hhSlowTime()+' s, score +'+slowLevel*10+'%']; }},
  KEY={engine:'hhEngineLevel',handling:'hhHandlingLevel',armor:'hhArmorLevel',turbo:'hhTurboLevel',magnet:'hhMagnetLevel',cash:'hhCashLevel',slow:'hhSlowLevel'},
  TOOLS=[['Wrench Set','wrench',0,0,'Your starter tool. It lets you fit upgrades.'],['Tire Kit','tire',0,0,'Your starter tool. It keeps your tires ready.'],['Repair Kit','kit',300,0,'Saves you from one crash. Used up when you crash. You can carry 5.'],['Pro Mechanic Kit','tools',500,5,'All upgrades cost 10% less, forever.'],['Racing Parts Box','gear',850,10,'+10 km/h top speed on every car, forever.']],
  NAV=[['cars','Cars','#ff9a2e'],['paint','Paint','#ff5d7d'],['wraps','Wraps','#c79bff'],['upgrades','Upgrades','#ffd23f'],['tools','Tool Chest','#ff6b5a'],['level','Level','#4fd6ff']];
 /* ---- saved things ---- */
 function list(k,d){ var a; try{ a=JSON.parse(store.get(k,'')||'[]'); }catch(e){ a=[]; } if(!Array.isArray(a))a=[]; if(d&&a.indexOf(d)<0)a.push(d); return a; }
 function cars(){ return list('hhOwnedCars','pickup'); } function has(c){ return cars().indexOf(c)>=0; }
 function tool(i){ return i<2||store.get('hhToolOwned'+i,'0')==='1'; } function kits(){ return Math.max(0,Math.min(5,+store.get('hhRepairKits','0')||0)); }
 function wrapOk(w){ return carLevel()>=w[2]||list('hhOwnedWraps').indexOf(w[1])>=0; }
 function money(n){ return '$'+n.toLocaleString('en-US'); }
 function pay(n,what){ if(currency<n){ hhToast('You need '+money(n-currency)+' more for '+what+'.'); return false; } currency-=n; store.set('highwayHustleCurrency',currency); updateCurrency(); return true; }
 /* tools that really help: Racing Parts Box adds speed, Repair Kit saves one crash */
 var _stat=carStat; carStat=function(k){ return _stat(k)+(k==='top'&&tool(4)?10:0); };
 var LV={engine:function(d){engineLevel+=d;},handling:function(d){handlingLevel+=d;},armor:function(d){armorLevel+=d;},turbo:function(d){turboLevel+=d;},magnet:function(d){magnetLevel+=d;},cash:function(d){cashLevel+=d;},slow:function(d){slowLevel+=d;}};
 function peek(k,max){ var a=SHOW[k](),b=''; if(!max){ LV[k](1); b=SHOW[k]()[1]; LV[k](-1); } return '<span class="gxNow">'+a[0]+' <b>'+a[1]+'</b>'+(max?'':' <i>\u25B8</i> <em>'+b+'</em>')+'</span>'; }
 function upCost(u){ var l=u[5](); return Math.round((u[8]?u[8][Math.min(l,u[8].length-1)]:u[2]*(l+1))*(tool(3)?.9:1)); }
 window.hhUseKit=function(){ var n=kits(); if(n<1)return false; store.set('hhRepairKits',n-1); hhToast('Repair Kit saved you! '+(n-1)+' left'); return true; };
 /* ---- build ---- */
 var gx=document.createElement('div'); gx.id='gx';
 gx.innerHTML='<div id="gxTop"><button id="gxBack" class="gxP" type="button">'+I.back+'Home</button><button id="gxLv" class="gxP" type="button"><i></i><span><span></span><span class="gxXp" style="display:block"><i></i></span><small></small></span></button><div id="gxCoins" class="gxP">'+I.coin+'<span></span></div></div>'
  +'<div id="gxStats" class="gxP"></div><div id="gxPick"><button class="gxArr gxP" type="button" aria-label="Previous car">'+I.back+'</button><button class="gxGo" type="button"></button><button class="gxArr gxP" type="button" aria-label="Next car">'+I.next+'</button></div>'
  +'<div id="gxWin"><header><span></span><button id="gxX" type="button" aria-label="Close">'+I.x+'</button></header><div id="gxBody"></div><div id="gxFoot"></div></div>'
  +'<div id="gxNav">'+NAV.map(function(n){ return '<button type="button" data-n="'+n[0]+'" style="--c:'+n[2]+'">'+I[n[0]]+'<span>'+n[1]+'</span></button>'; }).join('')+'</div>';
 document.body.appendChild(gx);
 var body=$('gxBody'),foot=$('gxFoot'),view=carType,win='',real=null,pickP=null,pickW=null;
 /* ---- trying things on without buying them ---- */
 /* every car keeps its own paint and wrap */
 var FACTORY={pickup:'#ff3b3b',coupe:'#3185ff',rally:'#2ecc71',muscle:'#ff8a1e',hyper:'#9b3bff',hauler:'#ff3b3b'};
 function looks(){ var o; try{ o=JSON.parse(store.get('hhCarLooks','')||'null'); }catch(e){} if(!o||typeof o!=='object'||Array.isArray(o)){ o={}; o[carType]={c:carColor,w:carWrap}; store.set('hhCarLooks',JSON.stringify(o)); } return o; }
 function look(id){ var l=looks()[id]; return l&&l.c?{c:l.c,w:l.w||'none'}:{c:FACTORY[id]||'#ff3b3b',w:'none'}; }
 function wear(id){ var l=look(id); carColor=l.c; carWrap=l.w; }
 function colors(){ var a=list('hhOwnedColors','#ff3b3b'),f=FACTORY[carType]; if(f&&a.indexOf(f)<0)a.push(f); return a; }      // a car always owns its original color
 looks();
 function show(id){ if(id===view&&shown===id)return; undo(); view=shown=id; wear(id); var keep=carType; carType=id; hhSwapUI(id); carType=keep; }
 var shown=null;
 function tryOn(c,w){ if(!real)real={c:carColor,w:carWrap}; carColor=c; carWrap=w; dress(); }
 function dress(){ var keep=carType; carType=view; applyCarColor(); carType=keep; }
 function undo(){ if(real){ carColor=real.c; carWrap=real.w; real=null; dress(); } }
 function keepLook(){ real=null; var o=looks(); o[carType]={c:carColor,w:carWrap}; store.set('hhCarLooks',JSON.stringify(o)); store.set('hhCarColor',carColor); store.set('hhCarWrap',carWrap); dress(); }
 /* ---- draw ---- */
 function bar(n,v,max,txt){ return '<div class="gxS"><div>'+n+'<b>'+txt+'</b></div><u><i style="width:'+Math.max(4,Math.min(100,v/max*100))+'%"></i></u></div>'; }
 function top(){ var lv=carLevel(),mx=lv>=50,x=mx?500:xpInLevel(),L=$('gxLv'); L.querySelector('i').textContent=lv; L.querySelector('span>span').textContent='Level '+lv; L.querySelector('.gxXp i').style.width=x/5+'%'; L.querySelector('small').textContent=mx?'MAX LEVEL':x+' / 500 XP'; $('gxCoins').children[1].textContent=currency.toLocaleString('en-US'); }
 function stats(){ var c=HH_CARS[view],keep=carType; carType=view; var sp=hhTopSpeed(),e=engineLevel+carStat('engine'),h=handlingLevel+carStat('handling'),a=armorLevel+carStat('armor'); carType=keep;
   $('gxStats').innerHTML='<h3>'+c.name+'</h3><p>'+(view===carType?'Your car now':has(view)?'You own this car':money(c.price))+'</p>'+bar('Top speed',sp-80,330,sp+' km/h')+bar('Engine',e+1,25,''+e)+bar('Handling',h+2,25,''+h)+bar('Crash armor',a,4,a>0?a+(a>1?' crashes':' crash'):'No');
   var b=gx.querySelector('#gxPick .gxGo'); b.className='gxGo'+(view===carType?' done':!has(view)&&currency<c.price?' no':''); b.textContent=view===carType?'Selected':has(view)?'Drive this car':'Buy '+money(c.price); }
 function goCar(id){ if(id===carType)return; if(!has(id)){ if(!pay(HH_CARS[id].price,'the '+HH_CARS[id].name))return refresh(); var o=cars(); o.push(id); store.set('hhOwnedCars',JSON.stringify(o)); hhToast('You bought the '+HH_CARS[id].name+'!'); } undo(); wear(id); store.set('hhCarColor',carColor); store.set('hhCarWrap',carWrap); hhSwapCar(id); view=shown=id; dress(); refresh(); }
 window.hhPics=PIC; window.hhDrive=function(id){ if(id===carType||!has(id))return; undo(); wear(id); store.set('hhCarColor',carColor); store.set('hhCarWrap',carWrap); hhSwapCar(id); view=shown=id; dress(); };      // change the car inside the city
 var DRAW={
  cars:function(){ body.innerHTML='<div class="gxGrid">'+Object.keys(HH_CARS).map(function(id){ var c=HH_CARS[id]; return '<button type="button" class="gxCard'+(id===view?' sel':'')+(has(id)?' own':'')+'" data-i="'+id+'"><img alt="" src="'+PIC[id]+'">'+c.name+'<em>'+(id===carType?'Selected':has(id)?'Owned':money(c.price))+'</em></button>'; }).join('')+'</div>';
    each(function(id){ show(id); refresh(); }); var c=HH_CARS[view]; act('<div>'+c.name+'<small>'+c.desc.replace(/\s*Top speed.*$/,'')+'</small></div>',view===carType?'Selected':has(view)?'Drive':'Buy '+money(c.price),view===carType?'done':!has(view)&&currency<c.price?'no':'',function(){ goCar(view); }); },
  paint:function(){ var own=colors(),bought=list('hhOwnedColors','#ff3b3b'),cur=pickP||carColor; body.innerHTML='<div class="gxNote">Tap a color to try it for free. It only changes this car: the '+HH_CARS[carType].name+'.</div><div class="gxGrid">'+PAINT.map(function(p){ var o=own.indexOf(p[1])>=0; return '<button type="button" class="gxCard'+(p[1]===cur?' sel':'')+(o?' own':'')+'" data-i="'+p[1]+'"><div class="gxPaint" style="background:'+p[1]+'"></div>'+p[0]+'<em>'+(p[1]===FACTORY[carType]?'Original':o?'Owned':money(p[2]))+'</em></button>'; }).join('')+'</div>';
    each(function(c){ pickP=c; tryOn(c,'none'); refresh(); }); var p=PAINT.filter(function(q){return q[1]===cur;})[0]||PAINT[0],o=own.indexOf(p[1])>=0,r=real||{c:carColor,w:carWrap},on=r.c===p[1]&&r.w==='none';
    act('<div>'+p[0]+(r.w!=='none'?'<small>Paint takes off your wrap.</small>':'')+'</div>',on?'On your car':o?'Use':'Buy '+money(p[2]),on?'done':!o&&currency<p[2]?'no':'',function(){ if(on)return; if(!o){ if(!pay(p[2],p[0]+' paint'))return; bought.push(p[1]); store.set('hhOwnedColors',JSON.stringify(bought)); hhToast(p[0]+' paint is yours!'); } carColor=p[1]; carWrap='none'; keepLook(); pickP=null; refresh(); }); },
  wraps:function(){ var cur=pickW||carWrap,lv=carLevel(); body.innerHTML='<div class="gxNote">Tap a wrap to try it on this car for free. Reach its level to unlock it, or buy it now.</div><div class="gxGrid">'+WRAP.map(function(w){ var o=wrapOk(w); return '<button type="button" class="gxCard'+(w[1]===cur?' sel':'')+(o?' own':'')+'" data-i="'+w[1]+'"><img alt="" src="'+PIC['w_'+w[1]]+'">'+w[0]+'<em>'+(o?'Unlocked':'Level '+w[2])+'</em></button>'; }).join('')+'</div>';
    each(function(w){ pickW=w; tryOn((real||{c:carColor}).c,w); refresh(); }); var w=WRAP.filter(function(q){return q[1]===cur;})[0]||WRAP[0],o=wrapOk(w),r=real||{w:carWrap},on=r.w===w[1];
    act('<div>'+w[0]+'<small>'+(o?w[4]:'Free at level '+w[2]+' (you are '+lv+')')+'</small></div>',on?'On your car':o?'Use':'Buy '+money(w[3]),on?'done':!o&&currency<w[3]?'no':'',function(){ if(on)return; if(!o){ if(!pay(w[3],w[0]))return; var a=list('hhOwnedWraps'); a.push(w[1]); store.set('hhOwnedWraps',JSON.stringify(a)); hhToast(w[0]+' is yours!'); } carWrap=w[1]; keepLook(); pickW=null; refresh(); }); },
  upgrades:function(){ body.innerHTML='<div class="gxNote">Upgrades work on every car you own.'+(tool(3)?' Your Pro Mechanic Kit takes 10% off.':'')+'</div>'+UPS.map(function(u,i){ var X=u[7]||20,l=u[5](),c=upCost(u),m=l>=X; return '<div class="gxC" style="--c:'+u[4]+'">'+I[u[1]]+'<div>'+u[0]+' <span style="color:#ffd45c">'+l+'</span><span style="opacity:.55"> / '+X+'</span><small>'+u[3]+'</small>'+peek(u[1],m)+'<div class="gxXp"><i style="width:'+l/X*100+'%"></i></div></div><button type="button" class="gxB'+(m?' done':currency<c?' no':'')+'" data-i="'+i+'">'+(m?'MAX':money(c))+'</button></div>'; }).join('');
    each(function(i){ var u=UPS[+i]; if(u[5]()>=(u[7]||20))return; if(!pay(upCost(u),u[0]))return; u[6](); store.set(KEY[u[1]],u[5]()); var q=SHOW[u[1]](); hhToast(u[0]+' level '+u[5]()+': '+q[0]+' '+q[1]); refresh(); var C=body.querySelectorAll('.gxC')[+i]; if(C)C.classList.add('up'); }); act(); },
  tools:function(){ body.innerHTML='<div class="gxNote">Buy a tool once and keep it. Repair Kits are used up.</div>'+TOOLS.map(function(t,i){ var own=i!==2&&tool(i),lock=carLevel()<t[3]&&!own,full=i===2&&kits()>=5; return '<div class="gxC" style="--c:'+['#a9b8e8','#a9b8e8','#ff5d7d','#ffb02e','#4fd6ff'][i]+'">'+I[t[1]]+'<div>'+t[0]+(i===2?' <span style="color:#ffd45c">x'+kits()+'</span>':'')+'<small>'+t[4]+'</small></div><button type="button" class="gxB'+(own||full?' done':lock||currency<t[2]?' no':'')+'" data-i="'+i+'">'+(own?'Owned':full?'Full':lock?'Level '+t[3]:money(t[2]))+'</button></div>'; }).join('');
    each(function(i){ i=+i; var t=TOOLS[i]; if(i!==2&&tool(i))return; if(i===2&&kits()>=5){ hhToast('You can carry 5 Repair Kits.'); return; } if(carLevel()<t[3]){ hhToast('Reach level '+t[3]+' to buy the '+t[0]+'.'); return; } if(!pay(t[2],'the '+t[0]))return; if(i===2)store.set('hhRepairKits',kits()+1); else store.set('hhToolOwned'+i,'1'); hhToast('You got the '+t[0]+'!'); refresh(); }); act(); },
  level:function(){ var lv=carLevel(),mx=lv>=50,x=mx?500:xpInLevel(); body.innerHTML='<div class="gxMid"><div class="gxBig">'+lv+'</div>'+(mx?'You reached the highest level!':'Level '+lv)+'<div class="gxXp"><i style="width:'+x/5+'%"></i></div><small style="font:500 15px Arial,sans-serif;color:#b9c4e6">'+(mx?'MAX LEVEL':x+' / 500 XP. You need '+(500-x)+' more for level '+(lv+1)+'.')+'</small></div><div class="gxNote" style="margin:16px 2px 10px;text-align:center">Every 1 score in a run gives you 1 XP. You keep your XP when you crash.</div>'
      +WRAP.slice(1).map(function(w){ return [w[2],w[0]+' wrap',PIC['w_'+w[1]]]; }).concat([[5,'Pro Mechanic Kit',null,'tools'],[10,'Racing Parts Box',null,'gear']]).sort(function(a,b){return a[0]-b[0];}).map(function(r){ var ok=lv>=r[0]; return '<div class="gxC" style="padding:7px 12px;'+(ok?'':'opacity:.72')+'">'+(r[2]?'<img alt="" src="'+r[2]+'" style="width:78px">':I[r[3]])+'<div>'+r[1]+'<small>Level '+r[0]+'</small></div><span style="font-size:17px;color:'+(ok?'#74e39a':'#aebbe0')+'">'+(ok?'Unlocked':(r[0]-lv)+' to go')+'</span></div>'; }).join(''); act(); } };
 function each(f){ [].forEach.call(body.querySelectorAll('[data-i]'),function(b){ b.onclick=function(){ f(b.dataset.i); }; }); }
 function act(txt,label,cls,f){ foot.innerHTML=''; if(!txt)return; foot.innerHTML=txt+'<button type="button" class="gxGo '+(cls||'')+'">'+label+'</button>'; foot.lastChild.onclick=f; }
 function refresh(){ top(); stats(); if(win){ var y=body.scrollTop; DRAW[win](); body.scrollTop=y; } }
 function open(n){ if(win===n){ close(); return; } undo(); pickP=pickW=null; if(n!=='cars'&&view!==carType)show(carType); win=n; gx.classList.add('open'); gx.querySelector('#gxWin header span').textContent=n==='tools'?'Tool Chest':n==='level'?'Your Level':NAV.filter(function(q){return q[0]===n;})[0][1]; mark(); refresh(); body.scrollTop=0; }
 function close(){ win=''; undo(); pickP=pickW=null; gx.classList.remove('open'); mark(); refresh(); }
 function mark(){ [].forEach.call($('gxNav').children,function(b){ b.classList.toggle('on',b.dataset.n===win); }); }
 [].forEach.call($('gxNav').children,function(b){ b.onclick=function(){ open(b.dataset.n); }; });
 $('gxX').onclick=close; $('gxLv').onclick=function(){ if(win!=='level')open('level'); }; $('gxBack').onclick=function(){ $('garageBack').click(); };
 var ar=gx.querySelectorAll('.gxArr'); function step(d){ var k=Object.keys(HH_CARS),i=(k.indexOf(view)+d+k.length)%k.length; show(k[i]); refresh(); } ar[0].onclick=function(){ step(-1); }; ar[1].onclick=function(){ step(1); }; gx.querySelector('#gxPick .gxGo').onclick=function(){ goCar(view); };
 /* ---- entering and leaving ---- */
 var inside=false; function watch(){ var s=ws.classList.contains('show'); if(s===inside)return; inside=s; document.body.classList.toggle('hhGar',s); if(s){ view=shown=carType; win=''; gx.classList.remove('open'); mark(); refresh(); } else { win=''; undo(); gx.classList.remove('open'); if(shown!==carType){ view=null; show(carType); } } }
 new MutationObserver(watch).observe(ws,{attributes:true,attributeFilter:['class']});
 /* keep the car in the free part of the screen while a window is open */
 var sx=0,sy=0; window.hhGarCam=function(cam,el){ var W=el.clientWidth||innerWidth,H=el.clientHeight||innerHeight,tall=H>W,r=win?$('gxWin'):null,tx=r&&!tall?(r.offsetWidth+14)/2-(H<=440&&!$('gxStats').classList.contains('hide')?$('gxStats').offsetWidth*.5:0):tall?W*.13:0,ty=tall?(r?H*.38:H*.035):(r?H*.02:H<=440?H*.15:H*.085); sx+=(tx-sx)*.16; sy+=(ty-sy)*.16; if(Math.abs(sx)<.5&&Math.abs(sy)<.5){ if(cam.view&&cam.view.enabled)cam.clearViewOffset(); } else cam.setViewOffset(W,H,sx,sy,W,H); };
 window.hhGarageUI={open:open,close:close};
})();
</script>
