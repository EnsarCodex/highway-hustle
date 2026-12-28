 /* MUSIC: the home screen has its own song and every map has its own song. each one is a long recording that loops without a gap.
    all files have 1 second of safety at each end. only the home song and the last map song are kept open, to save memory */
 let song=null,musicReady=false;
 const TRACKS=__LOOPS__,PAD=1,BUF={},ASK={};
 function loadSong(id,done){
   if(BUF[id]){ if(done)done(); return; } if(ASK[id])return; const el=document.getElementById(id==='home'?'hhSong':'hhSong_'+id); if(!el)return; ASK[id]=1;
   const raw=atob(el.textContent),u=new Uint8Array(raw.length); for(let i=0;i<raw.length;i++)u[i]=raw.charCodeAt(i);
   ctx.decodeAudioData(u.buffer,function(buf){ ASK[id]=0; for(const k in BUF)if(k!=='home'&&k!==id&&!(song&&song.id===k))delete BUF[k]; BUF[id]=buf; if(done)done(); },function(e){ console.warn('song',id,e); });      // ASK stays on after an error: do not try again and again
 }
 function playSong(id){                                    // the old song fades out, the new one starts from its beginning
   const t=ctx.currentTime,old=song; if(old){ old.g.gain.cancelScheduledValues(t); old.g.gain.setTargetAtTime(0,t,.13); old.src.stop(t+.9); old.src.onended=function(){ old.g.disconnect(); }; }
   const g=ctx.createGain(),src=ctx.createBufferSource(); g.gain.value=0; g.connect(musicGain); src.buffer=BUF[id]; src.loop=true; src.loopStart=PAD; src.loopEnd=PAD+TRACKS[id]; src.connect(g); src.start(t+(old?.12:0),PAD); song={id:id,g:g,src:src};
 }
 function songTick(){
   const home=document.getElementById('startscreen').style.display!=='none'&&!running,map=window.hhMaps?hhMaps.get():'summer',menu=document.getElementById('hhMaps');
   const want=home?'home':map; if(!home||menu&&menu.classList.contains('on'))loadSong(map);       // get the map song ready while the player is choosing
   loadSong(want); if(BUF[want]&&(!song||song.id!==want))playSong(want);
   if(song)song.g.gain.setTargetAtTime(soundEnabled&&!paused&&!document.hidden?(running?.50:home?.75:.60):0,ctx.currentTime,.12);
 }
 function startMusic(){ wake(); if(musicTimer)return; musicTimer=1; loadSong('home',songTick); setInterval(songTick,120); }
 window.hhMusic={now:function(){ return song&&song.id; },open:function(){ return Object.keys(BUF).join(','); }};
