<!-- LEADERBOARD: your 10 best runs, saved on this device. works without internet and without an account -->
<style>
#hhLB{padding:0!important;background:none!important;border:0!important;text-align:left}
#hhLB h4{margin:2px 0 8px;font:italic 800 calc(20px*var(--z,1))/1.1 HHBar,Arial,sans-serif;color:#ffd45c;text-align:center}
.lbR{display:grid;grid-template-columns:38px 1fr auto;align-items:center;gap:10px;margin-top:6px;padding:7px 14px 7px 8px;border-radius:12px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.10)}
.lbR.now{border-color:#5df093;background:rgba(34,189,97,.20)}
.lbR i{display:grid;place-items:center;width:34px;height:34px;border-radius:10px;font:italic 800 19px/1 HHBar,Arial,sans-serif;background:rgba(5,8,24,.55);color:#c9d3f2}
.lbR.p1 i{background:linear-gradient(#ffe465,#ffa312);color:#5a2a00}.lbR.p2 i{background:linear-gradient(#eef3fb,#9fb0c9);color:#27324a}.lbR.p3 i{background:linear-gradient(#f2b27a,#b5682c);color:#3f1d05}
.lbR span{min-width:0;font:700 15px/1.25 Arial,sans-serif;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lbR small{display:block;font-size:12.500px;font-weight:400;color:#aebbe0;overflow:hidden;text-overflow:ellipsis}
.lbR b{font:italic 800 24px/1 HHBar,Arial,sans-serif;color:#ffd45c;font-variant-numeric:tabular-nums}
.lbE{padding:14px;text-align:center;border-radius:12px;background:rgba(255,255,255,.07);color:#c9d3f2;font:700 15px/1.4 Arial,sans-serif}
</style>
<script>
(function(){
 var CAR={pickup:'Hustle Ember',coupe:'Street Coupe',rally:'Rally Hatch',muscle:'Muscle GT',hyper:'Hyper GT',hauler:'Heavy Hauler'},MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],run=Date.now(),L=[];
 try{ L=JSON.parse(store.get('hhTopRuns','[]')); if(!Array.isArray(L))L=[]; }catch(e){ L=[]; }
 L=L.filter(function(r){ return r&&r.s>0; });
 if(highScore>0&&!L.some(function(r){ return r.s>=highScore; })){ L.push({s:highScore,id:0}); sort(); }      /* the best score from before this list existed */
 function sort(){ L.sort(function(a,b){ return b.s-a.s; }); L=L.slice(0,10); }
 /* one line for each run, also when you repair the car and drive on */
 window.hhTopRun=function(){ var s=Math.floor(score); if(s<1)return; L=L.filter(function(r){ return r.id!==run; }); L.push({s:s,id:run,c:carType,m:window.hhMaps?hhMaps.name():'',t:Date.now()}); sort(); store.set('hhTopRuns',JSON.stringify(L)); };
 var _e=window.endGame; window.endGame=function(){ var r=_e.apply(this,arguments); hhTopRun(); return r; };
 var _r=window.reset; window.reset=function(){ run=Math.max(run+1,Date.now()); return _r.apply(this,arguments); };
 function day(t){ var d=new Date(t); return MON[d.getMonth()]+' '+d.getDate(); }
 function esc(t){ return String(t).replace(/[&<>"]/g,function(c){ return '&#'+c.charCodeAt(0)+';'; }); }
 window.hhLoadLB=function(){ var b=document.getElementById('hhLB'); if(!b)return;
   b.innerHTML='<h4>YOUR TOP 10 RUNS</h4>'+(L.length?L.map(function(r,i){ return '<div class="lbR p'+(i+1)+(r.id===run?' now':'')+'"><i>'+(i+1)+'</i><span>'+(r.c?esc(CAR[r.c]||r.c)+'<small>'+esc(r.m)+' · '+day(r.t)+(r.id===run?' · last run':'')+'</small>':'Best score<small>from an earlier run</small>')+'</span><b>'+r.s.toLocaleString('en-US')+'</b></div>'; }).join(''):'<div class="lbE">No runs yet. Press PLAY and set your first score!</div>'); };
})();
</script>
<!-- SAVING IS OFF: only shown on the home screen when the window blocks saving, like a file preview -->
<style>
#hhNoSave{position:fixed;z-index:6;left:50%;top:14px;transform:translateX(-50%);box-sizing:border-box;width:max-content;max-width:min(46vw,470px);padding:9px 16px;border-radius:14px;background:rgba(150,22,12,.92);border:1px solid rgba(255,255,255,.35);color:#fff;font:700 14px/1.3 Arial,sans-serif;text-align:center;pointer-events:none}#hhNoSave b{color:#ffd45c}
@media (orientation:portrait){#hhNoSave{top:236px;max-width:92vw}}
@media (max-height:420px){#hhNoSave{top:8px;padding:6px 10px;font-size:11.500px;max-width:40vw}}
</style>
<script>
(function(){ if(!window.hhMem)return; var d=document.createElement('div'); d.id='hhNoSave'; d.innerHTML='<b>Saving is off in this window.</b> Cars and coins are lost when you close it. Open the game in your browser to keep them.'; document.getElementById('startscreen').appendChild(d); })();
</script>
