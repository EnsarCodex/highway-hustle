<!-- HAND BRAKE (hand.js): its own button and key for drifting. the normal brake never drifts -->
<style>
#hhHud #hhHand{grid-column:1;grid-row:1;width:100%!important;height:100%!important;gap:6%;padding:0!important;--c:#ff5db8;--c1:#ff8fd0;--c2:#d0248c;--glow:rgba(255,93,184,.7);font:italic 800 calc(var(--b)*.20*var(--z,1))/1.02 HHBar,Arial,sans-serif!important;letter-spacing:.02em;text-align:left}
#hhHud #hhHand svg{width:25%;height:auto;color:#ffa9da}#hhHud #hhHand.on2 svg{color:#fff}#hhHud:not(.roam) #hhHand{display:none!important}
</style>
<script>
(function(){
 var $=function(i){ return document.getElementById(i); },b=document.createElement('button'),touch=false,key=false,asBrake=false;
 b.id='hhHand'; b.type='button'; b.setAttribute('aria-label','Hand brake, hold to drift'); b.innerHTML='<svg viewBox="0 0 24 34" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 31h14M9 31L17 5M14 15l3.200-11"/><circle cx="17.500" cy="4.500" r="1.800" fill="currentColor"/></svg><span>HAND<br>BRAKE</span>'; $('hhRight').appendChild(b);
 b.addEventListener('pointerdown',function(e){ e.preventDefault(); e.stopPropagation(); touch=true; try{ b.setPointerCapture(e.pointerId); }catch(x){} });
 ['pointerup','pointercancel','lostpointercapture'].forEach(function(t){ b.addEventListener(t,function(){ touch=false; }); }); b.addEventListener('contextmenu',function(e){ e.preventDefault(); });
 function up(){ key=false; if(asBrake){ asBrake=false; brk=0; } }
 /* on the highway there is no drifting, so there the key is one more brake */
 addEventListener('keydown',function(e){ if(e.key!=='hhHand'||!running||paused)return; if(window.hhRoam&&hhRoam.on)key=true; else{ asBrake=true; brk=1; } });
 addEventListener('keyup',function(e){ if(e.key==='hhHand')up(); }); addEventListener('blur',function(){ touch=false; up(); });
 window.hhHand={get on(){ return (touch||key)&&running&&!paused; },off:function(){ touch=false; up(); }};
 var was=false; (function tick(){ requestAnimationFrame(tick); var o=window.hhHand.on; if(o!==was){ was=o; b.classList.toggle('on2',o); } })();
})();
</script>
