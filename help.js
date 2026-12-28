<!-- HOW TO PLAY: button + rules with pictures of the real items -->
<style>
#hhHowToPlayBtn{position:fixed;z-index:1200;border:0;background:rgba(10,15,18,.88);color:#fff;box-shadow:0 4px 12px #0006;cursor:pointer}
#hhHowToPlayPanel{position:fixed;inset:0;z-index:100000;display:none;align-items:center;justify-content:center;padding:12px;box-sizing:border-box;background:rgba(4,8,12,.72);font-family:Arial,sans-serif;color:#fff;touch-action:none}
#hhHowToPlayPanel.show{display:flex}
#hhHelpBox{width:min(100%,900px);max-height:100%;display:flex;flex-direction:column;box-sizing:border-box;border-radius:22px;overflow:hidden;background:linear-gradient(#1b2530,#0f151b);border:1px solid #ffffff24;box-shadow:0 18px 50px #000c}
#hhHelpBox header,#hhHelpBox footer{flex:none;text-align:center;padding:12px 16px}
#hhHelpBox header{font-size:24px;font-weight:900;background:linear-gradient(90deg,#ff9d1e,#e2331f);text-shadow:0 2px 4px #0005}
#hhHelpBox footer{border-top:1px solid #ffffff1c;padding:10px 16px}
#hhHelpScroll{overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;padding:4px 14px 14px}
#hhHelpScroll h3{margin:14px 2px 8px;font-size:15px;letter-spacing:1px;text-transform:uppercase;color:#ffd04a}
.hhHelpGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px}
.hhHelpCard{display:flex;align-items:center;gap:12px;min-height:72px;box-sizing:border-box;padding:7px 12px 7px 8px;border-radius:14px;background:#ffffff10;border:1px solid #ffffff14;font-size:14px;line-height:1.32;color:#dbe4ec}
.hhHelpCard b{display:block;font-size:16px;color:#fff;margin-bottom:1px}
.hhHelpPic{flex:none;width:66px;height:58px;display:flex;align-items:center;justify-content:center;gap:4px}
.hhHelpPic img{width:64px;height:64px;object-fit:contain}
.hhHelpPic .k{display:flex;align-items:center;justify-content:center;box-sizing:border-box;color:#fff;font-weight:900}
.hhHelpPic .arr{width:31px;height:27px;border-radius:8px;border:2px solid #aeb8c0;background:linear-gradient(#24384a,#101b26);font-size:17px}
.hhHelpPic .ped{width:42px;height:56px;border-radius:9px;border:3px solid #9aa3aa;background:repeating-linear-gradient(#59626a 0 8px,#30363c 8px 11px);font-size:11px;text-shadow:0 1px 3px #000}
.hhHelpPic .brk{width:52px;height:46px}
.hhHelpPic .rnd{width:48px;height:48px;border-radius:50%;background:#39434c;border:2px solid #aeb8c0;font-size:20px}
.hhHelpPic .rnd svg{width:80%;height:80%}
.hhHelpKeys{margin:8px 2px 0;font-size:13px;color:#a9b6c2;line-height:1.5}
#hhHelpScroll ul{margin:0;padding:10px 14px 10px 30px;border-radius:14px;background:#ffffff10;border:1px solid #ffffff14;font-size:14px;line-height:1.55;color:#dbe4ec}
#hhHowToPlayClose{border:0;border-radius:14px;padding:12px 46px;background:linear-gradient(#6fdc7d,#35983f);box-shadow:0 4px 0 #22702a;color:#fff;font:900 17px Arial,sans-serif;cursor:pointer}
@media (max-width:520px){.hhHelpGrid{grid-template-columns:1fr}#hhHelpBox header{font-size:21px}}
</style>
<script>
(function(){
  document.getElementById('ui').style.display='none';      // the old score line; the new score box replaced it
  const IMG=__PICS__;
  const card=(pic,title,text)=>'<div class="hhHelpCard"><div class="hhHelpPic">'+pic+'</div><div><b>'+title+'</b>'+text+'</div></div>';
  const img=(k,t)=>'<img alt="'+t+'" src="'+IMG[k]+'">';
  const wheel='<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" fill="none" stroke="#d9e0e4" stroke-width="6"/><path d="M7 29Q19 20 26 29L30 35 21 53M57 29Q45 20 38 29L34 35 43 53M32 35V58" fill="none" stroke="#aab5bb" stroke-width="6" stroke-linejoin="round"/><rect x="22" y="22" width="20" height="19" rx="8" fill="#4b555d" stroke="#d9e0e4" stroke-width="2"/></svg>';
  const pauseIcon='<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="#fff"/></svg>';
  const btn=document.createElement('button'); btn.id='hhHowToPlayBtn'; btn.type='button'; btn.setAttribute('aria-label','How to Play'); btn.textContent='How to Play';
  const panel=document.createElement('div'); panel.id='hhHowToPlayPanel';
  function rules(){
    const slow=4+slowLevel*1.5, boost=3+turboLevel;          // these grow with your shop upgrades
    return '<h3>Controls</h3><div class="hhHelpGrid">'
      +card('<span class="k arr">←</span><span class="k arr">→</span>','Steer','Tap once to move one lane. In the inside view you can also turn the steering wheel with your finger.')
      +card('<span class="k ped">GAS</span>','Gas','Hold it to go faster.')
      +card('<span class="k ped brk">BRAKE</span>','Brake','Hold it to slow down.')
      +card('<span class="k rnd">'+wheel+'</span>','Horn','Tap it. Traffic in front moves over if there is room.')
      +card('<span class="k rnd">'+pauseIcon+'</span>','Pause','Stops the game until you come back.')
      +'</div><div class="hhHelpKeys">Keyboard: ← → or A / D steer · ↑ or W gas · ↓ or S brake · H or Space horn · C view · P pause</div>'
      +'<h3>Collect these</h3><div class="hhHelpGrid">'
      +card(img('coin','Gold coin'),'Coin','+50 coins and +50 score.')
      +card(img('shield','Blue shield'),'Shield','Saves you from one crash.')
      +card(img('slowmo','Purple crystal'),'Slow-Mo','Everything slows down for '+slow+' seconds.')
      +card(img('boost','Booster pad'),'Booster','Top speed for '+boost+' seconds. Find it in the booster lane.')
      +'</div><h3>Watch out</h3><div class="hhHelpGrid">'
      +card(img('car','Car'),'Cars and vans','Hit one and you crash.')
      +card(img('truck','Truck'),'Trucks and buses','Very long. Check there is space before you change lane.')
      +card(img('bike','Motorbike'),'Motorbikes','They weave left and right.')
      +card(img('hole','Pothole'),'Pothole','Your car bumps and you lose 20 score.')
      +card(img('oil','Oil slick'),'Oil','Your car spins and slides. You can’t steer for a moment.')
      +'</div><h3>Good to know</h3><ul>'
      +'<li>Every 100 score the game gets faster, with more traffic.</li>'
      +'<li>Every 500 score a booster lane opens on the right.</li>'
      +'<li>After a crash, your score turns into coins. Use them in the garage shop.</li>'
      +'<li>Each crash also gives you one Spin &amp; Win.</li></ul>';
  }
  panel.innerHTML='<div id="hhHelpBox" role="dialog" aria-label="How to Play"><header>How to Play</header><div id="hhHelpScroll"></div><footer><button id="hhHowToPlayClose" type="button">Got it</button></footer></div>';
  document.body.appendChild(btn); document.body.appendChild(panel);
  let held=false,fromHome=false; window.hhOpenHelp=function(){ fromHome=true; open(); };                                           // the race waits while you read
  function open(){ const s=panel.querySelector('#hhHelpScroll'); s.innerHTML=rules(); panel.classList.add('show'); s.scrollTop=0; if(running&&!paused){ paused=true; held=true; thr=0; brk=0; } }
  function close(){ panel.classList.remove('show'); if(held){ held=false; if(running&&paused)resumeGame(); } }
  btn.addEventListener('click',()=>panel.classList.contains('show')?close():open());
  panel.querySelector('#hhHowToPlayClose').addEventListener('click',close);
  panel.addEventListener('click',e=>{ if(e.target===panel)close(); });
  addEventListener('keydown',e=>{ if(!panel.classList.contains('show'))return; e.stopImmediatePropagation(); if(e.key==='Escape'||e.key==='Enter'){ e.preventDefault(); close(); } },true);
  function sync(){ const go=document.getElementById('gameover'),on=running||(go&&getComputedStyle(go).display!=='none'); btn.style.display=on?'block':'none'; if(on)fromHome=false; else if(!fromHome){ held=false; panel.classList.remove('show'); } }
  setInterval(sync,150); sync();
})();
</script>
