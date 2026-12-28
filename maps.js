<!-- MAPS: choose where you drive. PLAY on the home screen opens this, START begins the run. The last map is already selected -->
<style>
@media (orientation:landscape) and (max-width:760px){#startscreen .secondaryMenuBtn{flex-direction:column;gap:3px;font-size:13px;white-space:nowrap}#startscreen .secondaryMenuBtn svg{width:19px;height:19px}}
#hhMaps{position:fixed;inset:0;z-index:2100;display:none;align-items:center;justify-content:center;padding:10px;box-sizing:border-box;background:rgba(6,9,26,.76);font:italic 800 18px/1.15 HHBar,Arial,sans-serif;color:#fff}#hhMaps.on{display:flex}#hhMaps *{box-sizing:border-box}
#mpBox{width:min(1060px,100%);max-height:98vh;border-radius:22px;border:1px solid rgba(255,255,255,.18);background:linear-gradient(#1c2446,#0d1229);box-shadow:0 24px 60px rgba(0,0,0,.6);overflow:hidden;display:flex;flex-direction:column}
#mpBox header{flex:none;display:flex;align-items:center;gap:12px;padding:10px 14px;background:linear-gradient(90deg,#ff9d1e,#e2331f)}#mpBox header b{flex:1;font-size:calc(30px*var(--z,1));letter-spacing:.04em;text-shadow:0 2px 4px rgba(0,0,0,.35)}
#mpCash{display:flex;align-items:center;gap:7px;height:38px;padding:0 13px 0 7px;border-radius:12px;background:rgba(10,14,34,.45);font-size:calc(20px*var(--z,1))}#mpCash svg{width:25px;height:25px}#mpX{width:40px;height:40px;border:0;border-radius:12px;background:rgba(10,14,34,.45);color:#fff;font:800 20px/1 Arial;cursor:pointer}
#mpList{display:flex;gap:13px;padding:15px;overflow-x:auto;overflow-y:hidden;touch-action:pan-x;-webkit-overflow-scrolling:touch;scroll-snap-type:x proximity}
.mpC{position:relative;flex:0 0 clamp(214px,30vw,300px);scroll-snap-align:center;display:flex;flex-direction:column;border-radius:17px;border:2px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);overflow:hidden}.mpC.sel{border-color:#35dd72;box-shadow:0 0 22px rgba(53,221,114,.35)}
.mpP{position:relative;width:100%;aspect-ratio:16/9;background:#223 center/cover}.mpC.soon .mpP{filter:brightness(.55) saturate(.7)}.mpC.lock .mpP::after,.mpC.soon .mpP::after{content:"";position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px;background:center/contain no-repeat url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='16' fill='%230a0e22' fill-opacity='.72'/%3E%3Cpath d='M11 15v-3a5 5 0 0 1 10 0v3' fill='none' stroke='%23fff' stroke-width='2.4'/%3E%3Crect x='9' y='15' width='14' height='10' rx='2.4' fill='%23fff'/%3E%3C/svg%3E")}
.mpB{position:absolute;right:8px;top:8px;z-index:1;padding:5px 10px;border-radius:9px;background:linear-gradient(#ffe066,#ff9a1c);color:#3a1500;font-size:calc(16px*var(--z,1))}
.mpT{flex:1;padding:10px 12px 0}.mpT b{display:block;font-size:calc(25px*var(--z,1));line-height:1}.mpT span{display:block;margin-top:5px;min-height:2.35em;font:600 calc(14px*var(--z,1))/1.18 Arial,sans-serif;color:#c3cbe6}
.mpC>button{margin:9px 12px 12px;height:50px;border:0;border-radius:14px;color:#fff;font:italic 800 calc(20px*var(--z,1))/1 HHBar,Arial,sans-serif;cursor:pointer;white-space:nowrap;background:linear-gradient(#ffc03a,#ff7a17 52%,#f0390f);box-shadow:0 4px 0 #98200a;text-shadow:0 1px 2px rgba(0,0,0,.35)}.mpC>button:active{transform:translateY(3px);box-shadow:none}
.mpC>button.use{background:linear-gradient(#5fd0ff,#1473c9);box-shadow:0 4px 0 #0b4577}.mpC>button.now{background:linear-gradient(#5df093,#0f9c4a);box-shadow:0 4px 0 #08602c}.mpC>button.no{background:linear-gradient(#4a5472,#343c58);box-shadow:0 4px 0 #1d2338;color:#c3cbe6}
#mpList{flex:0 1 auto;min-height:0}.mpC{cursor:pointer}#mpBox footer{flex:none;display:flex;justify-content:center;padding:2px 15px 17px}#mpGo{display:flex;align-items:center;justify-content:center;gap:13px;width:min(440px,100%);height:64px;border:0;border-radius:17px;color:#fff;font:italic 800 calc(31px*var(--z,1))/1 HHBar,Arial,sans-serif;letter-spacing:.03em;white-space:nowrap;cursor:pointer;background:linear-gradient(#ffc03a,#ff7a17 52%,#f0390f);box-shadow:0 5px 0 #98200a,0 10px 24px rgba(255,90,20,.35);text-shadow:0 2px 3px rgba(0,0,0,.35)}#mpGo svg{width:.8em;height:.85em}#mpGo:active{transform:translateY(4px);box-shadow:0 1px 0 #98200a}
@media (max-height:420px){#mpBox footer{padding:0 12px 10px}#mpGo{height:44px;font-size:23px;border-radius:13px}#mpBox header{padding:5px 12px}#mpBox header b{font-size:22px}#mpList{padding:9px}.mpC{flex-basis:206px}.mpP{aspect-ratio:2.5/1}.mpT{padding-top:7px}.mpT b{font-size:20px}.mpT span{font-size:12.5px;margin-top:3px}.mpC>button{height:40px;margin:5px 10px 9px;font-size:17px}}
@media (orientation:portrait) and (max-aspect-ratio:7/10){#mpList{flex-direction:column;overflow-x:hidden;overflow-y:auto;touch-action:pan-y}.mpC{flex:none;display:grid;grid-template-columns:44% 1fr}.mpP{grid-row:1/3;aspect-ratio:auto;min-height:128px}.mpC>button{height:44px;margin:7px 12px 11px;font-size:17px}.mpB{right:auto;left:7px;font-size:14px}}
@media (max-width:480px){#mpBox header{gap:8px;padding:9px 11px}#mpBox header b{font-size:21px;white-space:nowrap}#mpCash{height:34px;font-size:17px;padding:0 10px 0 5px}#mpX{width:36px;height:36px}}
</style>
<div id="hhMaps" role="dialog" aria-label="Maps"><div id="mpBox"><header><b>CHOOSE YOUR MAP</b><div id="mpCash"></div><button id="mpX" type="button" aria-label="Close">✕</button></header><div id="mpList"></div><footer><button id="mpGo" type="button"><svg viewBox="0 0 24 26" fill="#fff"><path d="M3 2.6v20.800c0 1.500 1.600 2.300 2.800 1.500l16-10.400c1.100-.7 1.100-2.300 0-3L5.800 1.100C4.600.3 3 1.100 3 2.600z"/></svg><span></span></button></footer></div></div>
<script>
(function(){
 var $=function(i){return document.getElementById(i)},PIC=__MAPPICS__,W=$('hhMaps'),L=$('mpList'),ask='',
  MAPS=[{id:'summer',n:'Summer',c:0,b:0,t:'Green fields, farms and a sunny city.'},{id:'fall',n:'Fall',c:1500,b:.25,t:'Orange trees, pumpkins and falling leaves.'},{id:'snow',n:'Snow',c:4000,b:.5,t:'Falling snow and snowmen. The road is a bit slippery!'},{id:'desert',n:'Desert',c:8000,b:.75,t:'Sand, cactus and dust in the wind.'},{id:'neon',n:'Neon City',c:15000,b:1,t:'Always night, with rain and bright lights.'}];
 function usd(n){ return '$'+n.toLocaleString('en-US'); }
 function owned(){ var a; try{ a=JSON.parse(store.get('hhOwnedMaps','')||'[]'); }catch(e){ a=[]; } if(!Array.isArray(a))a=[]; if(a.indexOf('summer')<0)a.unshift('summer'); return a; }
 function find(id){ return MAPS.filter(function(m){ return m.id===id&&!m.soon; })[0]; }
 var cur=find(store.get('hhMap','summer'))&&owned().indexOf(store.get('hhMap','summer'))>=0?store.get('hhMap','summer'):'summer';
 window.hhMaps={get:function(){ return cur; },bonus:function(){ return (find(cur)||MAPS[0]).b; },name:function(){ return (find(cur)||MAPS[0]).n; },open:open,ready:function(){ return ok; }};
 function choose(id){ cur=id; store.set('hhMap',id); hhSeason.set(id); paint(); }
 function paint(){ var own=owned(); $('mpCash').innerHTML=$('hhCash').querySelector('svg').outerHTML+'<span>'+currency.toLocaleString('en-US')+'</span>';
  $('mpGo').lastChild.textContent='START'; L.innerHTML=MAPS.map(function(m){ var has=own.indexOf(m.id)>=0,sel=m.id===cur,poor=!has&&currency<m.c,k=m.soon?'no':sel?'now':has?'use':poor?'no':'',x=m.soon?'COMING SOON':sel?'SELECTED':has?'CHOOSE':ask===m.id?'BUY FOR '+usd(m.c)+'?':poor?usd(m.c):'BUY '+usd(m.c);
   return '<div class="mpC'+(sel?' sel':'')+(m.soon?' soon':has?'':' lock')+'" data-c="'+m.id+'"><div class="mpP" style="background-image:url('+(PIC[m.id]||'')+')"></div>'+(m.b?'<div class="mpB">+'+m.b*100+'% COINS</div>':'')+'<div class="mpT"><b>'+m.n+'</b><span>'+m.t+'</span></div><button type="button" data-m="'+m.id+'" class="'+k+'">'+x+'</button></div>'; }).join(''); }
 L.addEventListener('click',function(e){ var b=e.target.closest('button[data-m]'),c=e.target.closest('.mpC'); if(!c)return; var m=find(c.dataset.c); if(m&&!b&&owned().indexOf(m.id)<0)return;   /* a tap on the picture chooses, but never buys */ if(!m){ hhToast('This map is coming soon'); return; } var own=owned(),sx=L.scrollLeft,sy=L.scrollTop;
  if(own.indexOf(m.id)>=0){ ask=''; if(m.id!==cur)choose(m.id); }
  else if(currency<m.c){ hhToast('You need '+usd(m.c-currency)+' more for '+m.n); }
  else if(ask!==m.id){ ask=m.id; paint(); }
  else{ ask=''; currency-=m.c; store.set('highwayHustleCurrency',currency); updateCurrency(); own.push(m.id); store.set('hhOwnedMaps',JSON.stringify(own)); choose(m.id); hhToast(m.n+' is yours!'); }
  L.scrollLeft=sx; L.scrollTop=sy; });
 var ok=false,at=0; $('mpGo').onclick=function(e){ close(); ok=true; try{ $('startBtn').click(); }finally{ ok=false; } };
 /* a quick double tap on PLAY must not press anything in this window or close it */
 W.addEventListener('click',function(e){ if(e.isTrusted&&e.timeStamp-at<400){ e.stopImmediatePropagation(); e.preventDefault(); } },true);
 function open(){ at=performance.now(); ask=''; paint(); W.classList.add('on'); var s=L.querySelector('.sel'); if(s&&s.scrollIntoView)s.scrollIntoView({block:'nearest',inline:'center'}); }
 function close(){ W.classList.remove('on'); } $('mpX').onclick=close; W.addEventListener('click',function(e){ if(e.target===W)close(); }); addEventListener('keydown',function(e){ if(e.key==='Escape'&&W.classList.contains('on')){ e.stopImmediatePropagation(); close(); } },true);
 if(cur!=='summer')hhSeason.set(cur);
})();
</script>
