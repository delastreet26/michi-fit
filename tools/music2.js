/* =====================================================================
   Music: original 16-bit style songs, sequenced live with WebAudio.
   Each zone has its own song (modal, Celtic-flavoured: flute leads with
   vibrato and grace notes, harp arpeggios, 6/8 jigs, ostinato basses)
   plus an arrangement of the tower's main theme for its second half.
   Melodies are written in scale degrees (0 = tonic, 7 = octave up, negative = below),
   one token per 8th note; '-' holds the previous note, '_' is a rest, 'a.b' is a grace note a into b.
   ===================================================================== */
const MUS=(()=>{
  const MAJ=[0,2,4,5,7,9,11], MIN=[0,2,3,5,7,8,10], DOR=[0,2,3,5,7,9,10], MIX=[0,2,4,5,7,9,10];
  const T=s=>s.trim().split(/\s+/);
  const D1=['kh','h','h','h','h','h','h','h'], D2=['kh','h','sh','h','kh','h','sh','h'], D3=['kH','H','sH','H','kH','H','sH','H'];
  const MAIN=T('4 4 7 4 5 4 2 - 3 3 2 3 4 - - - 4 4 7 4 5 4 2 0 1 2 3 1 0 - - - '+
               '5 5 4 5 7 - 5 - 4 4 2 4 5 - - - 3 3 2 3 4 2 0 2 1 1 2 3 4 - - -');
  const MAINCH=[0,0,3,4,0,5,4,0,3,3,0,0,3,0,4,4];
  const SONGS={
    // the tower's main theme, one arrangement per zone
    mainOfi:{tonic:60,scale:MAJ,bpm:132,meter:8,lead:MAIN,chords:MAINCH,chordLen:4,inst:{w:.25,v:.045},bass:'bounce',arp:'16',drums:D2},
    mainFri:{tonic:57,scale:MIN,bpm:112,meter:8,lead:MAIN,chords:MAINCH,chordLen:4,inst:{w:'tri',v:.09,echo:1,vib:1},bass:'bounce',arp:'harp',arpOct:24,drums:D1},
    mainAlm:{tonic:53,scale:MAJ,bpm:124,meter:8,lead:MAIN,chords:MAINCH,chordLen:4,inst:{w:.5,v:.035},bass:'bounce',arp:'16',drums:D2,swing:1},
    mainNuc:{tonic:62,scale:MIN,bpm:144,meter:8,lead:MAIN,chords:MAINCH,chordLen:4,inst:{w:.125,v:.04},bass:'bounce',arp:'16',drums:D3},
    // Oficinas · «Ventanal»: D mixolydian, lyrical, I–bVII–IV
    ventanal:{tonic:62,scale:MIX,bpm:104,meter:8,
      lead:T('4 - 5 4 2 - 0 2  1 - 0 -1 0 - - _  3 - 4 5 6 - 5 4  4 - - - - _ 2 4 '+
             '7 - 6 7 9 - 7 6  5 - 4 3 4 - - _  1 - 3 4 6 - 4 3  2 - 1 - 0 - - _'),
      chords:[0,6,3,0,0,3,6,0],chordLen:8,inst:{w:.25,v:.042,vib:1},bass:'bounce',arp:'harp',arpOct:12,
      drums:['k','h','s','h','k','h','s','h']},
    // Cámaras frías · «Aliento helado»: E dorian in 6/8, flute over harp, i–IV
    aliento:{tonic:64,scale:DOR,bpm8:200,meter:6,
      lead:T('0 - 2 4 - 5  5 - 4 3 - -  4 - 2 0 - 2  3 - - 5 - -  6 - 5.6 - 6 8  7 - 6 4 - 2  3 - 5 4 - 3  2 - 1 0 - -'),
      chords:[0,3,0,3,6,2,3,0],chordLen:6,inst:{w:'tri',v:.1,vib:1,echo:1},bass:'drone',arp:'harp',arpOct:12,
      drums:['t','_','_','t','_','_']},
    // Almacén · «Engranajes»: G mixolydian jig, I–bVII
    engranajes:{tonic:55,scale:MIX,bpm8:270,meter:6,
      lead:T('4 2 0 2 4 7  6 4 3 1 3 4  4 2 0 2 4 7  8 7 5 3 5 7  9 7 4 7 9 11  10 8 6 8 10 8  7 5 3 5 4 2  0 - 4 0 - _'),
      chords:[0,6,0,3,0,6,3,0],chordLen:6,inst:{w:.5,v:.034},bass:'arp6',arp:null,
      drums:['kh','h','h','th','h','h']},
    // El núcleo · «Pulso»: D minor, ostinato bass, i–bVI–bVII
    pulso:{tonic:62,scale:MIN,bpm:140,meter:8,
      lead:T('0 - 0 2 3 - 2 0  2 - 0 -2 0 - - _  1 - 1 3 4 - 3 1  0 - - _ 4 - 7 -  '+
             '7 - 7 9 10 - 9 7  9 - 7 5 7 - - _  8 - 8 10 11 - 10 8  7 - - - - - - _'),
      chords:[0,5,6,0,0,5,6,0],chordLen:8,inst:{w:.125,v:.04},bass:[0,0,4,0,0,4,7,4],arp:'16',
      drums:['kH','H','sH','H','kH','kH','sH','H']},
  };
  const ZONE_SONGS=[['ventanal','mainOfi'],['aliento','mainFri'],['engranajes','mainAlm'],['pulso','mainNuc']];
  let ac=null, bus=null, timer=0, z=null, zName='', step=0, nextT=0, on=false, waves={}, noise=null;
  const midi=(deg,sc,tonic)=>{const o=Math.floor(deg/7),d=((deg%7)+7)%7;return tonic+12*o+sc[d];};
  const hz=m=>440*Math.pow(2,(m-69)/12);
  function pulse(p){ if(waves[p]) return waves[p]; const n=32, re=new Float32Array(n), im=new Float32Array(n);
    for(let k=1;k<n;k++) re[k]=2/(k*Math.PI)*Math.sin(k*Math.PI*p); return waves[p]=ac.createPeriodicWave(re,im); }
  function note(f,t,dur,vol,w,vib){
    const o=ac.createOscillator(), g=ac.createGain();
    if(w==='tri') o.type='triangle'; else o.setPeriodicWave(pulse(w));
    o.frequency.setValueAtTime(f,t);
    if(vib&&dur>.3){ const l=ac.createOscillator(), lg=ac.createGain(); l.frequency.value=5.5;
      lg.gain.setValueAtTime(0,t); lg.gain.linearRampToValueAtTime(f*.008,t+Math.min(.35,dur*.6));
      l.connect(lg).connect(o.frequency); l.start(t); l.stop(t+dur+.02); }
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+.01);
    g.gain.setValueAtTime(vol,t+dur*.7); g.gain.linearRampToValueAtTime(0,t+dur);
    o.connect(g).connect(bus); o.start(t); o.stop(t+dur+.02);
  }
  function drum(kind,t,vol){
    if(kind==='k'||kind==='t'){ const o=ac.createOscillator(), g=ac.createGain(); o.type='sine';
      const f0=kind==='k'?140:180, f1=kind==='k'?45:80;
      o.frequency.setValueAtTime(f0,t); o.frequency.exponentialRampToValueAtTime(f1,t+.12);
      g.gain.setValueAtTime(vol*(kind==='k'?2.2:1.6),t); g.gain.exponentialRampToValueAtTime(.001,t+.16); o.connect(g).connect(bus); o.start(t); o.stop(t+.17); return; }
    if(!noise){ noise=ac.createBuffer(1,ac.sampleRate*.3,ac.sampleRate); const d=noise.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; }
    const s=ac.createBufferSource(), f=ac.createBiquadFilter(), g=ac.createGain(); s.buffer=noise;
    const hat=kind==='h'; f.type=hat?'highpass':'bandpass'; f.frequency.value=hat?7000:1800;
    const len=hat?.04:.12; g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.001,t+len);
    s.connect(f).connect(g).connect(bus); s.start(t); s.stop(t+len+.01);
  }
  function schedule(){
    const e=z.bpm8?60/z.bpm8:60/z.bpm/2, N=z.lead.length, M=z.meter;
    while(nextT<ac.currentTime+.2){
      const i=step%N, t=nextT, sw=z.swing&&(i%2)?e*.18:0, b=i%M;
      const root=z.chords[Math.floor(i/z.chordLen)%z.chords.length];
      // lead
      const tok=z.lead[i];
      if(tok!=='-'&&tok!=='_'){ let len=1; while(len<12&&z.lead[(i+len)%N]==='-') len++;
        const I=z.inst, parts=tok.split('.'), up=z.tonic+12;
        if(parts.length===2){ note(hz(midi(+parts[0],z.scale,up)),t+sw,e*.25,I.v,I.w,0); note(hz(midi(+parts[1],z.scale,up)),t+sw+e*.25,e*(len-.25)*.92,I.v,I.w,I.vib); }
        else{ const f=hz(midi(+tok,z.scale,up)); note(f,t+sw,e*len*.92,I.v,I.w,I.vib); if(I.echo) note(f,t+sw+e*1.5,e*len*.8,I.v*.33,I.w,0); } }
      // bass
      const bl=z.tonic-24;
      if(z.bass==='bounce') note(hz(midi(root,z.scale,bl)+((i%2)?12:0)),t+sw,e*.8,.10,'tri');
      else if(z.bass==='arp6') note(hz(midi(root+[0,4,7,4,0,4][b%6],z.scale,bl)),t,e*.8,.10,'tri');
      else if(z.bass==='drone'){ if(b===0){ note(hz(midi(root,z.scale,bl)),t,e*M*.95,.09,'tri'); note(hz(midi(root+4,z.scale,bl)),t,e*M*.95,.045,'tri'); } }
      else if(Array.isArray(z.bass)) note(hz(midi(root+z.bass[b%z.bass.length],z.scale,bl)),t,e*.75,.10,'tri');
      // harmony
      if(z.arp==='16'){ const tri=[root,root+2,root+4,root+7];
        for(let k=0;k<2;k++) note(hz(midi(tri[(i*2+k)%4],z.scale,z.tonic+(z.arpOct||12))),t+sw+k*e/2,e/2*.6,.014,.5,0); }
      else if(z.arp==='harp'){ const seq=[root,root+2,root+4,root+7,root+9,root+7];
        note(hz(midi(seq[b%6],z.scale,z.tonic+(z.arpOct||12)-12)),t+sw,e*1.6,.018,'tri',0); }
      // drums
      const dp=z.drums&&z.drums[b%z.drums.length];
      if(dp){ for(const c of dp){ if(c==='k') drum('k',t,.05); else if(c==='t') drum('t',t,.04); else if(c==='s') drum('s',t+sw,.05);
        else if(c==='h') drum('h',t+sw,.02); else if(c==='H'){ drum('h',t+sw,.025); drum('h',t+e/2,.015); } } }
      step++; nextT+=e;
    }
  }
  function start(zone,lvlInZone){
    if(!AC||!save.music) return;
    ac=AC; if(!bus){ bus=ac.createGain(); bus.gain.value=.55; bus.connect(ac.destination); }
    const list=ZONE_SONGS[Math.min(zone,ZONE_SONGS.length-1)], name=list[(lvlInZone||0)<5?0:1];
    if(on&&zName===name) return;
    stop(); z=SONGS[name]; zName=name; step=0; nextT=ac.currentTime+.08; on=true;
    bus.gain.cancelScheduledValues(ac.currentTime); bus.gain.setValueAtTime(.55,ac.currentTime);
    schedule(); timer=setInterval(schedule,40);
  }
  function stop(fade){
    if(!on) return; on=false; clearInterval(timer);
    if(bus&&ac){ const t=ac.currentTime; bus.gain.cancelScheduledValues(t); bus.gain.setValueAtTime(bus.gain.value,t); bus.gain.linearRampToValueAtTime(0,t+(fade?.6:.05)); }
  }
  return {start,stop,get on(){return on;},get song(){return zName;},SONGS};
})();
