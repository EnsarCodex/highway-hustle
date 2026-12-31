<!-- DRIVING SCREEN: new gauge, pedals, steering, score, buttons and pause menu, in the style of the home screen -->
<style>
html body #playerInfo,html body #hhTopHud,html body #hhSpeedo,html body #hhRpmGauge{display:none!important}
#hhHud{--b:clamp(58px,15.2vmin,104px);--g:clamp(7px,1.7vmin,12px);--m:max(clamp(10px,2.4vmin,20px),env(safe-area-inset-left));--mb:max(clamp(10px,2.4vmin,18px),env(safe-area-inset-bottom));--glass:linear-gradient(rgba(34,43,80,.80),rgba(12,17,38,.86));
 position:fixed;inset:0;z-index:60;pointer-events:none;color:#fff;font:italic 800 calc(16px*var(--z,1))/1 HHBar,'Arial Narrow',Arial,sans-serif;display:none;user-select:none;-webkit-user-select:none}
#hhHud,#hhHud *{-webkit-text-size-adjust:none;text-size-adjust:none}#hhHud.on{display:block}#hhHud *{box-sizing:border-box}
/* every button is a dark glass tile with one accent color */
#hhHud button,#hhHud .hhSteerArrow{position:static!important;inset:auto!important;display:flex!important;align-items:center!important;justify-content:center!important;margin:0!important;padding:0!important;pointer-events:auto;cursor:pointer;color:#fff!important;touch-action:none;-webkit-tap-highlight-color:transparent;opacity:1;
 border:1px solid rgba(255,255,255,.20)!important;border-bottom:4px solid var(--c)!important;border-radius:20px!important;background:var(--glass)!important;box-shadow:0 8px 20px rgba(0,0,0,.34),inset 0 1px 0 rgba(255,255,255,.14)!important;text-shadow:0 2px 3px rgba(0,0,0,.5)!important;filter:none!important;transform:none!important;transition:transform .07s,box-shadow .12s}
#hhHud button:focus-visible{outline:2px solid #fff;outline-offset:2px}
#hhHud button svg{display:block!important;pointer-events:none;flex:none!important}
#hhHud .hhSteerArrow:active,#hhHud .pressed,#hhHud .on2,#hhHud #hhGas.on,#hhHud #hhBrake.on,#hhHud #hhHorn.on{transform:translateY(3px) scale(.97)!important;background:linear-gradient(var(--c1),var(--c2))!important;border-color:rgba(255,255,255,.55)!important;box-shadow:0 0 26px var(--glow),inset 0 1px 0 rgba(255,255,255,.4)!important}
/* left hand */
#hhHud #hhSteerControls{position:absolute!important;left:var(--m)!important;bottom:var(--mb)!important;top:auto!important;width:auto!important;display:flex!important;gap:var(--g)!important;pointer-events:none;--c:#49c5ff;--c1:#5fd0ff;--c2:#1473c9;--glow:rgba(73,197,255,.6)}
#hhHud #hhSteerControls .hhSteerArrow{width:calc(var(--b)*1.14)!important;height:calc(var(--b)*1.06)!important}
#hhHud #hhSteerControls svg{width:52%!important;height:60%!important}#hhHud #hhSteerRight svg{transform:scaleX(-1)!important}
/* right hand: tall gas, brake with the horn on top of it */
#hhRight{position:absolute;right:max(clamp(10px,2.4vmin,20px),env(safe-area-inset-right));bottom:var(--mb);display:grid;grid-template-columns:var(--b) var(--b);grid-template-rows:calc(var(--b)*.62) calc(var(--b)*1.06);gap:var(--g)}
#hhHud #hhRight button{white-space:nowrap;overflow:hidden}#hhHud #hhGas,#hhHud #hhBrake,#hhHud #hhHorn{width:100%!important;height:100%!important;letter-spacing:.05em!important;font:italic 800 calc(calc(var(--b)*.225)*var(--z,1))/1 HHBar,Arial,sans-serif!important}
#hhHud #hhGas{grid-column:2;grid-row:1/3;flex-direction:column;gap:9%;--c:#35dd72;--c1:#5df093;--c2:#0f9c4a;--glow:rgba(53,221,114,.6)}
#hhHud #hhBrake{grid-column:1;grid-row:2;flex-direction:column;gap:7%;--c:#ff4b4b;--c1:#ff7b6b;--c2:#d01f2b;--glow:rgba(255,75,75,.6)}
#hhHud #hhHorn{grid-column:1;grid-row:1;--c:#ffc23a;--c1:#ffd766;--c2:#f08a12;--glow:rgba(255,194,58,.6)}
#hhHud #hhGas svg{width:50%;height:auto;color:#7bf3a5}#hhHud #hhBrake svg{width:42%;height:auto;color:#ff9a92}#hhHud #hhHorn{gap:7%}#hhHud #hhHorn svg{width:15%;height:auto;color:#ffd97a}
#hhHud #hhGas.on svg,#hhHud #hhBrake.on svg,#hhHud #hhHorn.on svg{color:#fff}
/* speed + rpm in one gauge */
#hhDialBox{position:absolute;right:calc(max(clamp(10px,2.4vmin,20px),env(safe-area-inset-right)) + var(--b)*2 + var(--g)*2.4);bottom:calc(var(--mb) - 4px);width:calc(var(--b)*1.78);height:calc(var(--b)*1.78);filter:drop-shadow(0 6px 12px rgba(0,0,0,.35))}
#hhDialBox svg{display:block;width:100%;height:100%;overflow:visible}#hhDialBox text{font-family:HHBar,Arial,sans-serif;font-weight:800;font-style:italic;text-anchor:middle;fill:#fff}
#hhDialBox.boost #hgBack{stroke:#49e0ff}#hhDialBox.red #hgSpd{fill:#ffb0a4}
/* top left */
#hhMe{position:absolute;top:max(12px,env(safe-area-inset-top));left:var(--m);display:flex;gap:9px;align-items:stretch}
.hhTile{display:flex;align-items:center;height:48px;border-radius:14px;background:rgba(12,17,38,.74);border:1px solid rgba(255,255,255,.17);box-shadow:0 6px 18px rgba(0,0,0,.28)}
#hhLv{padding:0 13px 0 5px;gap:9px;font-size:calc(16px*var(--z,1))}#hhLv b{display:grid;place-items:center;width:37px;height:37px;border-radius:11px;font-size:calc(20px*var(--z,1));color:#2a1200;background:linear-gradient(#ffe066,#ff9a1c);box-shadow:inset 0 -3px 0 rgba(0,0,0,.16)}
#hhLv i{display:block;width:78px;height:6px;margin-top:6px;border-radius:6px;background:rgba(255,255,255,.18);overflow:hidden}#hhLv u{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#ff8a1e,#ffe04a)}
#hhCash{padding:0 14px 0 9px;gap:8px;font-size:calc(22px*var(--z,1));font-variant-numeric:tabular-nums}#hhCash svg{width:27px;height:27px}#hhCash.pop{animation:hhPopIn .35s}
@keyframes hhPopIn{40%{transform:scale(1.16);background:rgba(255,170,30,.55)}}
/* top middle */
#hhScore{position:absolute;top:max(8px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);text-align:center;width:clamp(170px,24vw,270px)}
#hhScore small{display:block;font-size:calc(13px*var(--z,1));letter-spacing:.26em;color:#ffd45c;text-shadow:0 1px 4px rgba(0,0,0,.75);padding-left:.26em}
#hhScore b{display:block;font-size:calc(clamp(38px,8.4vmin,56px)*var(--z,1));line-height:.98;font-variant-numeric:tabular-nums;text-shadow:0 2px 0 rgba(10,14,34,.6),0 3px 12px rgba(0,0,0,.55)}
#hhBst{position:relative;height:23px;margin-top:3px;border-radius:9px;background:rgba(12,17,38,.76);border:1px solid rgba(255,255,255,.17);overflow:hidden}
#hhBst i{position:absolute;inset:0;transform-origin:0 0;background:linear-gradient(90deg,#1677d8,#35c8ff)}#hhBst.near i{background:linear-gradient(90deg,#ff7a17,#ffd23a)}
#hhBst span{position:absolute;inset:0;font-size:calc(14px*var(--z,1));display:flex;align-items:center;justify-content:center;line-height:1;white-space:nowrap;letter-spacing:.03em;text-shadow:0 1px 3px rgba(0,0,0,.8)}
#hhChips{position:absolute;left:var(--m);top:calc(max(12px,env(safe-area-inset-top)) + 57px);display:flex;gap:7px}#hhChips span{display:none;align-items:center;gap:6px;height:28px;padding:0 11px;border-radius:9px;font-size:calc(15px*var(--z,1));background:rgba(12,17,38,.78);border:1px solid var(--c);white-space:nowrap}#hhChips span.on{display:flex}#hhChips span::before{content:"";width:9px;height:9px;border-radius:3px;background:var(--c);transform:rotate(45deg)}
/* top right */
#hhBar{position:absolute;top:max(12px,env(safe-area-inset-top));right:max(clamp(10px,2.4vmin,20px),env(safe-area-inset-right));display:flex;gap:9px}
#hhHud #hhBar button{width:48px!important;height:48px!important;min-width:0!important;border-radius:14px!important;border:1px solid rgba(255,255,255,.17)!important;background:rgba(12,17,38,.74)!important;box-shadow:0 6px 18px rgba(0,0,0,.28)!important;font-size:0!important}
#hhHud #hhBar button::before,#hhHud #hhBar button::after{content:none!important}
#hhHud #hhBar button svg{width:25px!important;height:25px!important}#hhHud #hhBar button:active{transform:scale(.93)!important}
#hhHud #hhBar #pauseBtn{background:linear-gradient(#ffb02e,#f4601a)!important;border-color:rgba(255,255,255,.4)!important}#hhHud #hhBar #hhView.in{background:linear-gradient(#5fd0ff,#1473c9)!important}
#hhHud #hhBar #muteBtn svg+svg,#hhHud #hhBar #muteBtn.off svg{display:none!important}#hhHud #hhBar #muteBtn.off svg+svg{display:block!important}
#hhHud.in #hhMe,#hhHud.in #hhBar,#hhHud.in #hhTopIn{animation:hhDn .5s .25s cubic-bezier(.2,.9,.3,1.15) both}#hhHud.in #hhSteerControls,#hhHud.in #hhRight,#hhHud.in #hhDialBox{animation:hhUp .55s .3s cubic-bezier(.2,.9,.3,1.12) both}
@keyframes hhDn{from{opacity:0;transform:translateY(-60px)}}@keyframes hhUp{from{opacity:0;transform:translateY(120px)}}
@media (orientation:portrait){
 :root{--hhToastTop:176px}
 #hhHud{--b:clamp(62px,19vw,104px)}
 #hhMe{flex-direction:column;gap:7px}#hhLv i{display:none}.hhTile{height:42px}#hhLv b{width:32px;height:32px}#hhCash{font-size:calc(19px*var(--z,1))}
 #hhBar{flex-direction:column}#hhHud #hhBar button{width:44px!important;height:44px!important}
 #hhScore{width:min(38vw,240px)}#hhBst span{font-size:calc(13px*var(--z,1))}#hhChips{top:calc(max(12px,env(safe-area-inset-top)) + 100px);flex-direction:column;align-items:flex-start}
 #hhDialBox{right:max(10px,env(safe-area-inset-right));bottom:calc(var(--mb) + var(--b)*1.68 + var(--g)*2.4)}
}
/* nearly square screens (open foldables): smaller buttons, gauge at the bottom and not over the right lane */
@media (orientation:portrait) and (min-aspect-ratio:7/10){#hhHud{--b:clamp(54px,12.6vmin,92px)}#hhDialBox{right:calc(max(clamp(10px,2.4vmin,20px),env(safe-area-inset-right)) + var(--b)*2 + var(--g)*2.4);bottom:calc(var(--mb) - 4px);width:calc(var(--b)*1.68);height:calc(var(--b)*1.68)}}
/* inside the car the gauge moves to the left, so the gear stick and the hand stay visible */
#hhHud.inside #hhDialBox{right:auto!important;left:calc(var(--m) + var(--b)*2.28 + var(--g)*2.2);width:calc(var(--b)*1.5);height:calc(var(--b)*1.5)}
@media (max-aspect-ratio:7/10){#hhHud.inside #hhDialBox{left:var(--m);bottom:calc(var(--mb) + var(--b)*1.06 + var(--g)*1.6)}}
@media (orientation:landscape){:root{--hhToastTop:118px}}
@media (orientation:landscape) and (max-width:760px){#hhLv i,#hhLv span{display:none}#hhLv{padding:0 5px}#hhHud #hhBar button{width:42px!important;height:42px!important}.hhTile{height:42px}#hhBar,#hhMe{gap:6px}#hhLv b{width:31px;height:31px}#hhCash{font-size:calc(18px*var(--z,1))}}
html body #hhToast{background:linear-gradient(rgba(34,43,80,.94),rgba(12,17,38,.96))!important;border:1px solid rgba(255,255,255,.2)!important;border-radius:13px!important;padding:10px 18px!important;font:italic 800 calc(19px*var(--z,1))/1.15 HHBar,Arial,sans-serif!important;letter-spacing:.02em}
/* pause menu */
#pauseOverlay{background:rgba(6,9,26,.66)!important;font-family:HHBar,Arial,sans-serif!important;font-style:italic;font-weight:800}
#pauseCard{width:min(620px,100%)!important;max-height:96vh!important;padding:0 20px 18px!important;border-radius:22px!important;border:1px solid rgba(255,255,255,.18);background:linear-gradient(#1c2446,#0d1229)!important;box-shadow:0 24px 60px rgba(0,0,0,.6)!important;display:grid;grid-template-columns:1fr 1fr;gap:11px;touch-action:pan-y}
#pauseCard>*{margin:0!important}#pauseCard h1,#pauseStats,#resumeBtn,#pauseDetails{grid-column:1/-1}#pauseSub{display:none}
#pauseCard h1{margin:0 -20px 4px!important;padding:14px;font:italic 800 30px/1 HHBar,Arial,sans-serif!important;letter-spacing:.04em;background:linear-gradient(90deg,#ff9d1e,#e2331f);text-shadow:0 2px 4px rgba(0,0,0,.35)}
.pauseStat{border:1px solid rgba(255,255,255,.1);font-size:14px;letter-spacing:.06em;color:#aebbe0}.pauseStat strong{font-size:27px;color:#fff;font-weight:800;letter-spacing:0}
#pauseCard .pauseMenuButton{height:54px;padding:0 14px;border-radius:15px;border:1px solid rgba(255,255,255,.19);border-bottom:4px solid var(--c);background:linear-gradient(rgba(44,55,100,.9),rgba(20,26,54,.95));box-shadow:none;color:#fff;font:italic 800 20px/1 HHBar,Arial,sans-serif;cursor:pointer}
#pauseCard .pauseMenuButton:active{transform:translateY(2px);filter:brightness(1.2)}
#pauseCard #resumeBtn{height:64px;border:0;background:linear-gradient(#ffc03a,#ff7a17 52%,#f0390f);box-shadow:0 5px 0 #98200a;font-size:30px;letter-spacing:.03em;margin-bottom:5px!important}
#restartPauseBtn{--c:#35dd72}#pauseSettingsBtn{--c:#a9b8ff}#pauseControlsBtn{--c:#49c5ff}#pauseSoundBtn{--c:#ffc23a}#pauseCard #quitHomeBtn{--c:#ff4b4b;grid-column:1/-1}
#pauseDetails{font:600 15px/1.45 Arial,sans-serif}.pauseDetailsTitle{font:italic 800 21px/1 HHBar,Arial,sans-serif!important}
/* crash screen */
html body #gameover{width:min(440px,calc(100vw - 28px))!important;box-sizing:border-box;padding:0 20px 20px!important;border-radius:22px!important;overflow:hidden;border:1px solid rgba(255,255,255,.18);background:linear-gradient(#1c2446,#0d1229)!important;box-shadow:0 24px 60px rgba(0,0,0,.6);font:italic 800 19px/1.2 HHBar,Arial,sans-serif!important}
#gameover h1{margin:0 -20px 14px!important;padding:13px;font:italic 800 34px/1 HHBar,Arial,sans-serif!important;letter-spacing:.03em;background:linear-gradient(90deg,#ff9d1e,#e2331f);text-shadow:0 2px 4px rgba(0,0,0,.35)}
#gameover #finalscore{font-size:30px!important;line-height:1.15}
html body #gameover button{display:block!important;width:100%!important;box-sizing:border-box;margin:11px 0 0!important;height:54px;padding:0 14px!important;border-radius:15px!important;border:1px solid rgba(255,255,255,.19)!important;border-bottom:4px solid var(--c)!important;background:linear-gradient(rgba(44,55,100,.9),rgba(20,26,54,.95))!important;box-shadow:none!important;color:#fff!important;font:italic 800 21px/1 HHBar,Arial,sans-serif!important}
html body #gameover #restart{height:64px;border:0!important;background:linear-gradient(#ffc03a,#ff7a17 52%,#f0390f)!important;box-shadow:0 5px 0 #98200a!important;font-size:29px!important;margin-bottom:16px!important}
#gameoverSpinBtn{--c:#ffc23a}#gameoverHomeBtn{--c:#49c5ff}
@media (max-height:420px){#gameover h1{padding:8px;margin-bottom:6px!important;font-size:26px!important}html body #gameover button{height:42px;margin-top:7px!important}html body #gameover #restart{height:48px;margin-bottom:11px!important}#gameover #finalscore{font-size:23px!important}#pauseCard .pauseMenuButton{height:42px}#pauseCard #resumeBtn{height:46px}#pauseCard{gap:7px}#pauseCard h1{padding:8px}.pauseStat{padding:5px}}
</style>
<div id="hhHud">
 <div id="hhMe"><div class="hhTile" id="hhLv"><b>1</b><span><em>Level 1</em><i><u></u></i></span></div><div class="hhTile" id="hhCash"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#ff9a1c"/><circle cx="16" cy="15" r="13" fill="#ffd23a"/><circle cx="16" cy="15" r="9.5" fill="#ffb01f"/><path d="M16 8.500l2 4.300 4.700.6-3.500 3.200.9 4.600-4.100-2.300-4.100 2.300.9-4.600-3.500-3.200 4.700-.6z" fill="#fff3c0"/></svg><span>0</span></div></div>
 <div id="hhScore"><div id="hhTopIn"><small>SCORE</small><b>0</b></div></div>
 <div id="hhChips"><span style="--c:#35dd72">SAFE</span><span style="--c:#49c5ff">SHIELD</span><span style="--c:#c9d3e6">ARMOR</span><span style="--c:#c17bff">SLOW-MO</span></div><div id="hhBar"></div><div id="hhRight"></div>
 <div id="hhDialBox" role="img" aria-label="Speed and engine RPM"></div>
</div>
<script>
(function(){
 var $=function(i){return document.getElementById(i)},H=$('hhHud'),L=['stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'][0];
 function svg(vb,w,d){ return '<svg viewBox="'+vb+'" stroke-width="'+w+'" '+L+'>'+d+'</svg>'; }
 /* the real buttons move into the new screen, so everything they do stays the same */
 var st=$('hhSteerControls'),gas=$('hhGas'),br=$('hhBrake'),horn=$('hhHorn'),pause=$('pauseBtn'),mute=$('muteBtn'),help=$('hhHowToPlayBtn'),view=$('hhView');
 H.appendChild(st); [horn,br,gas].forEach(function(b){ $('hhRight').appendChild(b); }); [help,mute,view,pause].forEach(function(b){ $('hhBar').appendChild(b); });
 $('hhSteerLeft').innerHTML=$('hhSteerRight').innerHTML=svg('0 0 48 48',6.5,'<path d="M24 8L9 24l15 16"/><path d="M41 8L26 24l15 16" opacity=".42"/>');
 gas.innerHTML=svg('0 0 40 44',6,'<path d="M5 20L20 6l15 14"/><path d="M5 38L20 24l15 14" opacity=".42"/>')+'<span>GAS</span>';
 br.innerHTML=svg('0 0 40 34',4.2,'<circle cx="20" cy="17" r="10.500"/><path d="M20 11.500v6.200M20 22.400v.1M7 4a18 18 0 0 0 0 26M33 4a18 18 0 0 1 0 26"/>')+'<span>BRAKE</span>';
 horn.innerHTML=svg('0 0 20 30',4,'<path d="M16 7a14 14 0 0 0 0 16M7 1a24 24 0 0 0 0 28"/>').replace('0 0 20 30','0 -4 20 38')+'<span>HORN</span>';
 help.innerHTML=svg('0 0 24 24',2.6,'<path d="M8 8.800a4 4 0 1 1 5.900 3.500c-1.300.7-1.900 1.400-1.900 2.900M12 19.400v.1"/>');
 var SP='<path d="M3 9.500v5h3.800L12 19V5L6.800 9.500z" fill="currentColor"/>',spk=svg('0 0 24 24',2.2,SP+'<path d="M15.800 9a4.300 4.300 0 0 1 0 6M18.600 6.200a8.200 8.200 0 0 1 0 11.600"/>')+svg('0 0 24 24',2.2,SP+'<path d="M16 9.500l5 5M21 9.500l-5 5"/>');
 pause.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.500 4.500h3.800v15H6.500zM13.700 4.500h3.800v15h-3.800z" fill="#fff"/></svg>'; mute.setAttribute('aria-label','Sound');
 var _s=refreshSoundButtons; refreshSoundButtons=function(){ _s(); mute.innerHTML=spk; mute.classList.toggle('off',!soundEnabled); mute.setAttribute('aria-pressed',soundEnabled); $('pauseSoundBtn').textContent='Sound: '+(soundEnabled?'On':'Off'); }; refreshSoundButtons();
 $('pauseCard').querySelector('h1').textContent='Paused'; [['resumeBtn','RESUME'],['restartPauseBtn','Restart'],['pauseSettingsBtn','Info'],['pauseControlsBtn','Controls'],['quitHomeBtn','Quit to Home']].forEach(function(q){ $(q[0]).textContent=q[1]; });
 /* some phones make all letters bigger (accessibility setting). measure that and keep the button labels inside their buttons */
 function letters(){ var t=document.createElement('div'); t.style.cssText='position:absolute;visibility:hidden;font:100px/1 Arial;padding:0;border:0'; t.textContent='H'; H.parentNode.appendChild(t); var z=t.offsetHeight/100; t.remove(); if(z>1.02)document.documentElement.style.setProperty('--z',(1/z).toFixed(3)); else document.documentElement.style.removeProperty('--z'); } letters(); addEventListener('resize',letters);
 /* gauge: the outer ring is the engine (0-8 thousand RPM), the big number is the speed */
 var A0=-126,A1=126,R=84,C=2*Math.PI*R,SW=(A1-A0)/360*C,G=$('hhDialBox');
 function pt(r,a){ a*=Math.PI/180; return (100+r*Math.sin(a)).toFixed(2)+' '+(100-r*Math.cos(a)).toFixed(2); }
 function arc(r,a,b){ return 'M'+pt(r,a)+'A'+r+' '+r+' 0 '+(b-a>180?1:0)+' 1 '+pt(r,b); }
 var h='<defs><linearGradient id="hgF" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe04a"/><stop offset=".55" stop-color="#ff8a1e"/><stop offset="1" stop-color="#ff2f3f"/></linearGradient><radialGradient id="hgB"><stop offset="0" stop-color="#222c55" stop-opacity=".94"/><stop offset="1" stop-color="#0a0e22" stop-opacity=".90"/></radialGradient></defs>';
 h+='<circle id="hgBack" cx="100" cy="100" r="97" fill="url(#hgB)" stroke="#fff" stroke-opacity=".24" stroke-width="2"/><path d="'+arc(R,A0,A1)+'" fill="none" stroke="#fff" stroke-opacity=".15" stroke-width="13"/><path d="'+arc(R,A0+(A1-A0)*6.5/8,A1)+'" fill="none" stroke="#ff2f3f" stroke-opacity=".50" stroke-width="13"/>';
 h+='<path id="hgArc" d="'+arc(R,A0,A1)+'" fill="none" stroke="url(#hgF)" stroke-width="13" stroke-dasharray="'+SW+' '+(C+9)+'" stroke-dashoffset="'+SW+'"/>';
 for(var i=0;i<=8;i++){ var a=A0+(A1-A0)*i/8,p=pt(64,a).split(' '); if(i&&i<8)h+='<path d="M'+pt(R-7,a)+'L'+pt(R+7,a)+'" stroke="#0c1126" stroke-width="3"/>'; h+='<text x="'+p[0]+'" y="'+(+p[1]+5)+'" font-size="15" style="fill:'+(i>6?'#ff7d74':'#aebbe0')+'">'+i+'</text>'; }
 h+='<g id="hgTip"><path d="M100 5v24" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g><text id="hgSpd" x="98" y="116" font-size="56">0</text><text x="100" y="135" font-size="15" letter-spacing="2" style="fill:#ffd45c">KM/H</text>';
 h+='<rect x="78" y="147" width="44" height="34" rx="10" fill="#fff" fill-opacity=".13" stroke="#fff" stroke-opacity=".22"/><text id="hgGear" x="99" y="173" font-size="27">N</text><text x="100" y="193" font-size="10" letter-spacing="1" style="fill:#aebbe0">RPM ×1000</text>'; G.innerHTML='<svg viewBox="0 0 200 200" aria-hidden="true">'+h+'</svg>';
 var eA=$('hgArc'),eT=$('hgTip'),eS=$('hgSpd'),eG=$('hgGear'),rpm=0,kmh=6,shown=false,last=performance.now(),n=0,money=null,CH=$('hhChips').children;
 function set(e,t){ if(e.textContent!==t)e.textContent=t; } function cls(e,c,v){ if(e.classList.contains(c)!==v)e.classList.toggle(c,v); }
 function slow(){ var lv=carLevel(); set($('hhLv').children[0],''+lv); set(H.querySelector('#hhLv em'),'Level '+lv); H.querySelector('#hhLv u').style.width=(lv>=50?100:xpInLevel()/5)+'%';
   if(currency!==money){ if(money!==null&&currency>money){ $('hhCash').classList.remove('pop'); void $('hhCash').offsetWidth; $('hhCash').classList.add('pop'); } money=currency; set($('hhCash').lastChild,currency.toLocaleString('en-US')); }
   set(H.querySelector('#hhScore b'),''+Math.floor(score));
   [[hhSafe>0,'SAFE '+Math.ceil(hhSafe)],[hasShield,'SHIELD'],[armorReady,armorReady>1?'ARMOR x'+armorReady:'ARMOR'],[slowmoTimer>0,'SLOW-MO '+Math.ceil(slowmoTimer)]].forEach(function(q,i){ cls(CH[i],'on',!!q[0]); if(q[0])set(CH[i],q[1]); }); }
 (function tick(){ requestAnimationFrame(tick); var t=performance.now(),dt=Math.min(.1,Math.max(0,(t-last)/1000)); last=t; var on=running&&!paused;
   if(on!==shown){ shown=on; H.classList.toggle('on',on); if(on){ if(score<1){ money=null; rpm=0; kmh=6; H.classList.remove('in'); void H.offsetWidth; H.classList.add('in'); setTimeout(function(){ H.classList.remove('in'); },1100); } n=0; } } if(!on)return;
   var top=hhTopSpeed(),k=Math.max(window.hhRoam&&hhRoam.on?0:6,vfrac*top*(boostT>0?1.3:1)); if(k<1&&kmh<1)kmh=0; kmh+=(k-kmh)*Math.min(1,dt*12); rpm=.9+6.7*hhBox.frac; var f=Math.max(0,Math.min(1,rpm/8));
   eA.setAttribute('stroke-dashoffset',(SW*(1-f)).toFixed(1)); eT.setAttribute('transform','rotate('+(A0+(A1-A0)*f).toFixed(1)+' 100 100)'); set(eS,''+Math.round(kmh)); set(eG,thr||vfrac>.08?''+(Math.min(5,Math.floor(vfrac*6))+1):'N'); cls(G,'boost',boostT>0); cls(G,'red',rpm>=6.5); cls(H,'inside',!!(window.hhInside&&hhInside()));
   cls(gas,'on2',!!thr); cls(br,'on2',!!brk); if(n++%6===0)slow(); })();
})();
</script>
