<!-- KEEP THE RUN SAFE: quitting saves it, leaving the game pauses it, the top buttons also work while another finger holds GAS -->
<script>
(function(){
 /* Quit to Home and Restart: the score of this run becomes coins, XP and best score, the same as after a crash */
 function bank(){ if(!running)return; var g=hhBank(); if(g>0&&typeof hhToast==='function')hhToast('Run saved! +$'+g.toLocaleString('en-US')); }
 var _q=window.quitToHome; window.quitToHome=function(){ bank(); return _q.apply(this,arguments); };
 var _r=window.reset; window.reset=function(){ bank(); return _r.apply(this,arguments); };
 /* leaving the game: other app, other tab, screen off */
 function pedalsUp(){ thr=0; brk=0; ['hhGas','hhBrake'].forEach(function(i){ var b=document.getElementById(i); if(b)b.classList.remove('on'); }); }
 function away(){ pedalsUp(); if(running&&!paused)pauseGame(); }
 document.addEventListener('visibilitychange',function(){ if(document.hidden)away(); });
 addEventListener('pagehide',away); addEventListener('blur',pedalsUp);
 /* browsers send no click for a second finger, so these buttons get one from here */
 var TOP='#pauseBtn,#hhView,#muteBtn,#hhHowToPlayBtn',down={},pick={},quiet=null,till=0;
 function lift(e){ var b=pick[e.pointerId]; delete down[e.pointerId]; delete pick[e.pointerId]; if(!b||e.type!=='pointerup')return;
   var r=b.getBoundingClientRect(); if(e.clientX<r.left-12||e.clientX>r.right+12||e.clientY<r.top-12||e.clientY>r.bottom+12)return;
   quiet=null; b.click(); quiet=b; till=Date.now()+600; }
 addEventListener('pointerdown',function(e){ if(e.pointerType==='mouse')return; if(e.isPrimary)down={},pick={}; var more=Object.keys(down).length>0||!e.isPrimary,b=e.target&&e.target.closest?e.target.closest(TOP):null; down[e.pointerId]=1; if(b&&more)pick[e.pointerId]=b; },true);
 addEventListener('pointerup',lift,true); addEventListener('pointercancel',lift,true);
 addEventListener('click',function(e){ if(e.isTrusted&&quiet&&Date.now()<till&&quiet.contains(e.target)){ e.stopImmediatePropagation(); e.preventDefault(); quiet=null; } },true);      /* never press the same button twice */
})();
</script>
