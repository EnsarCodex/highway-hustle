 let song=null,songGain=null;
 function startMusic(){                                    // the real song: one long recording that loops without a gap
   wake(); if(musicTimer)return; musicTimer=1;
   const el=document.getElementById('hhSong'); if(!el)return;
   const raw=atob(el.textContent),u=new Uint8Array(raw.length); for(let i=0;i<raw.length;i++)u[i]=raw.charCodeAt(i); el.textContent='';
   ctx.decodeAudioData(u.buffer,function(buf){
     const LOOP=48*4*60/118,PAD=1;                         // 48 bars at 118 beats a minute; 1 second of safety at each end
     songGain=ctx.createGain(); songGain.gain.value=0; songGain.connect(musicGain);
     song=ctx.createBufferSource(); song.buffer=buf; song.loop=true; song.loopStart=PAD; song.loopEnd=PAD+LOOP; song.connect(songGain); song.start(0,PAD);
     setInterval(function(){ const on=soundEnabled&&!paused&&!document.hidden; songGain.gain.setTargetAtTime(on?.75:0,ctx.currentTime,.12); },120);
   },function(e){ console.warn('song',e); });
 }
