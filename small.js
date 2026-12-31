<!-- SMALL FIXES: settings inside the pause menu, crash and pause cards fit very small phones, big coin numbers fit in the garage -->
<style>
#pauseBack{display:none;grid-column:1/-1;--c:#ff9a2e}
#pauseCard.sub>*{display:none!important}#pauseCard.sub>h1,#pauseCard.sub>#pauseDetails{display:block!important}#pauseCard.sub>#pauseBack{display:block!important}
#pauseCard.sub #pauseDetails{background:none!important;border:0!important;padding:0!important}#pauseCard.sub #pauseDetails .pauseDetailsTitle{display:none}
#pauseDetails .hhMusicVolumeBox{margin:0;border-radius:14px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.075)}#pauseDetails .hhMusicVolumeBox input{accent-color:#ff8a1e;height:28px;touch-action:pan-x}
@media (max-height:420px){#pauseDetails .hmRow{padding:8px 13px;margin-bottom:7px}#pauseDetails .hmGt{margin-bottom:6px}#pauseDetails .hmSeg{padding:3px}#pauseDetails .hmSeg button{min-height:34px}#pauseDetails .hhMusicVolumeBox{padding:7px 13px}#pauseDetails .hhMusicVolumeBox label{margin-bottom:2px}#pauseDetails .pauseRow{padding:6px 0!important}}
@media (max-width:520px){#pauseStats{display:grid!important;grid-template-columns:1fr 1fr 1.65fr!important;gap:7px!important}.pauseStat{padding-left:3px!important;padding-right:3px!important}.pauseStat b,.pauseStat strong,#pauseScore,#pauseBest,#pauseCash{font-size:21px!important}}
html body #gameover{max-height:calc(100vh - 8px);overflow-y:auto!important;touch-action:pan-y}
@media (max-height:345px){
 html body #gameover{padding-bottom:12px!important}#gameover h1{padding:5px;margin-bottom:4px!important;font-size:21px!important}#gameover #finalscore{font-size:19px!important;line-height:1.1}#gameover #newbest,#gameover #bestscoreline{font-size:14px!important;margin-top:1px!important}
 html body #gameover #hhPayInfo{margin-top:2px;font-size:14px}html body #gameover #hhPay{height:46px;font-size:19px!important;margin:5px 0 9px!important}#hhPay small{margin-top:1px;font-size:12px}html body #gameover #restart{height:38px;font-size:21px!important;margin-bottom:9px!important}html body #gameover #gameoverSpinBtn,html body #gameover #gameoverHomeBtn{height:36px;font-size:16px!important}
 #pauseCard{gap:6px!important;padding-bottom:10px!important}#pauseCard h1{padding:5px;font-size:22px!important}#pauseCard .pauseMenuButton{height:37px;font-size:17px}#pauseCard #resumeBtn{height:42px;font-size:24px}.pauseStat{padding:3px!important}
}
@media (max-height:345px){#pauseCard .pauseMenuButton{height:34px!important}#pauseCard #resumeBtn{height:38px!important}#pauseCard{gap:5px!important;padding-bottom:7px!important}#pauseDetails .hmRow{padding:5px 13px!important;margin-bottom:5px!important}#pauseDetails .hmSeg button{min-height:30px!important}#pauseDetails .hhMusicVolumeBox{padding:3px 13px!important}#pauseDetails .hhMusicVolumeBox input{height:20px!important}}
@media (orientation:portrait) and (max-width:520px){#gxLv{padding:0 6px!important}#gxLv>span{display:none}#gxCoins{flex:0 1 auto;min-width:0;font-size:20px}}
</style>
<script>
(function(){
 var $=function(i){return document.getElementById(i)},card=$('pauseCard'),h=card.querySelector('h1'),d=$('pauseDetails'),b=document.createElement('button'); b.id='pauseBack'; b.type='button'; b.className='pauseMenuButton'; b.textContent='Back'; card.appendChild(b);
 $('pauseSettingsBtn').textContent='Settings';
 function back(){ card.classList.remove('sub'); h.textContent='Paused'; d.style.display='none'; d.innerHTML=''; card.scrollTop=0; }
 b.addEventListener('click',function(e){ e.stopPropagation(); back(); refreshPauseStats(); });
 var _s=window.showPauseDetails; window.showPauseDetails=function(kind){ if(kind==='settings'){ $('secondaryContent').innerHTML=''; hhSettingsUI(d); $('hmHelp').remove(); d.style.display='block'; } else _s.apply(this,arguments); card.classList.add('sub'); h.textContent=kind==='settings'?'Settings':'Controls'; card.scrollTop=0; };
 var _p=window.pauseGame; window.pauseGame=function(){ back(); return _p.apply(this,arguments); };
 var _g=hhGraphics.set; hhGraphics.set=function(){ var r=_g.apply(this,arguments); if(paused&&running)renderer.render(scene,camera); return r; };      /* see the new graphics behind the menu */
})();
</script>
