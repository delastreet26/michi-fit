/* =====================================================================
   Music: an original 16-bit style theme, sequenced live with WebAudio.
   One melody for the whole tower; each zone re-arranges it (key, mode,
   tempo, instruments) so every zone has its own colour but the same hook.
   ===================================================================== */
const MUS=(()=>{
  // melody in scale degrees (0 = tonic, 7 = octave up), one token per 8th note, '-' holds
  const LEAD=(
    '4 4 7 4 5 4 2 - '+'3 3 2 3 4 - - - '+'4 4 7 4 5 4 2 0 '+'1 2 3 1 0 - - - '+
    '5 5 4 5 7 - 5 - '+'4 4 2 4 5 - - - '+'3 3 2 3 4 2 0 2 '+'1 1 2 3 4 - - - ').trim().split(/\s+/);
  // chord root per half bar (scale degree)
  const CHORDS=[0,0, 3,4, 0,5, 4,0, 3,3, 0,0, 3,0, 4,4];
  const MAJ=[0,2,4,5,7,9,11], MIN=[0,2,3,5,7,8,10];
  const ZONES=[
    {tonic:60,scale:MAJ,bpm:132,lead:.25,leadVol:.045,arp:1,drums:2,echo:0},   // Oficinas: bright and bouncy
    {tonic:57,scale:MIN,bpm:112,lead:'tri',leadVol:.09,arp:2,drums:1,echo:1},  // Cámaras frías: glassy, with echo
    {tonic:53,scale:MAJ,bpm:124,lead:.5,leadVol:.035,arp:1,drums:2,echo:0,swing:1}, // Almacén: chunky, funky bass
    {tonic:62,scale:MIN,bpm:144,lead:.125,leadVol:.04,arp:1,drums:3,echo:0},   // El núcleo: driving
  ];
  let ac=null, bus=null, echoIn=null, timer=0, z=null, step=0, nextT=0, on=false, waves={}, noise=null;
  const midi=(deg,sc,tonic)=>{const o=Math.floor(deg/7),d=((deg%7)+7)%7;return tonic+12*o+sc[d];};
  const hz=m=>440*Math.pow(2,(m-69)/12);
  function pulse(p){ if(waves[p]) return waves[p]; const n=32, re=new Float32Array(n), im=new Float32Array(n);
    for(let k=1;k<n;k++) re[k]=2/(k*Math.PI)*Math.sin(k*Math.PI*p); return waves[p]=ac.createPeriodicWave(re,im); }
  function note(f,t,dur,vol,kind,dest){
    const o=ac.createOscillator(), g=ac.createGain();
    if(kind==='tri') o.type='triangle'; else if(typeof kind==='number') o.setPeriodicWave(pulse(kind)); else o.type=kind;
    o.frequency.setValueAtTime(f,t);
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+.008);
    g.gain.setValueAtTime(vol,t+dur*.7); g.gain.linearRampToValueAtTime(0,t+dur);
    o.connect(g).connect(dest||bus); o.start(t); o.stop(t+dur+.02);
  }
  function drum(kind,t,vol){
    if(kind==='kick'){ const o=ac.createOscillator(), g=ac.createGain(); o.type='sine';
      o.frequency.setValueAtTime(140,t); o.frequency.exponentialRampToValueAtTime(45,t+.12);
      g.gain.setValueAtTime(vol*2.2,t); g.gain.exponentialRampToValueAtTime(.001,t+.15); o.connect(g).connect(bus); o.start(t); o.stop(t+.16); return; }
    if(!noise){ noise=ac.createBuffer(1,ac.sampleRate*.3,ac.sampleRate); const d=noise.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; }
    const s=ac.createBufferSource(), f=ac.createBiquadFilter(), g=ac.createGain(); s.buffer=noise;
    f.type=kind==='hat'?'highpass':'bandpass'; f.frequency.value=kind==='hat'?7000:1800;
    const len=kind==='hat'?.04:.12; g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.001,t+len);
    s.connect(f).connect(g).connect(bus); s.start(t); s.stop(t+len+.01);
  }
  function schedule(){
    const e=60/z.bpm/2; // one 8th note
    while(nextT<ac.currentTime+.2){
      const i=step%64, t=nextT, sw=z.swing&&(i%2)?e*.18:0;
      // lead (holds extend the note)
      const tok=LEAD[i];
      if(tok!=='-'){ let len=1; while(len<8&&LEAD[(i+len)%64]==='-'&&(i+len)%64!==0) len++;
        const f=hz(midi(+tok,z.scale,z.tonic+12)); note(f,t+sw,e*len*.92,z.leadVol,z.lead);
        if(z.echo) note(f,t+sw+e*1.5,e*len*.8,z.leadVol*.35,z.lead); }
      // bass: root / octave bounce
      const root=CHORDS[Math.floor(i/4)], bm=midi(root,z.scale,z.tonic-24)+((i%2)?12:0);
      note(hz(bm),t+sw,e*.8,.10,'tri');
      // arpeggio in 16ths
      if(z.arp){ const tri=[root,root+2,root+4,root+7];
        for(let k=0;k<2;k++){ const m=midi(tri[(i*2+k)%4],z.scale,z.tonic+(z.arp===2?24:12)); note(hz(m),t+sw+k*e/2,e/2*.6,z.arp===2?.012:.014,.5); } }
      // drums
      const b=i%8;
      if(z.drums>=1){ if(b===0||(z.drums>=2&&b===4)) drum('kick',t,.05); drum('hat',t+sw,z.drums>=3?.03:.02); if(z.drums>=3) drum('hat',t+e/2,.015); }
      if(z.drums>=2&&(b===2||b===6)) drum('snare',t+sw,.05);
      step++; nextT+=e;
    }
  }
  function start(zone){
    if(!AC||!save.music) return;
    ac=AC; if(!bus){ bus=ac.createGain(); bus.gain.value=.55; bus.connect(ac.destination); }
    const nz=ZONES[Math.min(zone,ZONES.length-1)];
    if(on&&z===nz) return;
    stop(); z=nz; step=0; nextT=ac.currentTime+.08; on=true;
    bus.gain.cancelScheduledValues(ac.currentTime); bus.gain.setValueAtTime(.55,ac.currentTime);
    schedule(); timer=setInterval(schedule,40);
  }
  function stop(fade){
    if(!on) return; on=false; clearInterval(timer);
    if(bus&&ac){ const t=ac.currentTime; bus.gain.cancelScheduledValues(t); bus.gain.setValueAtTime(bus.gain.value,t); bus.gain.linearRampToValueAtTime(0,t+(fade?.6:.05)); }
  }
  return {start,stop,get on(){return on;}};
})();
document.addEventListener('visibilitychange',()=>{ if(!AC) return; if(document.hidden) AC.suspend(); else AC.resume(); });
