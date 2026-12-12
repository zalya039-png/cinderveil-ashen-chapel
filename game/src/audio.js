// Synthesized WebAudio: no assets. Starts on first user gesture.
let ctx=null, master=null, muted=false, padNodes=null;
export function audioInit(){
  if(ctx) { if(ctx.state==="suspended") ctx.resume(); return; }
  try{
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    master=ctx.createGain(); master.gain.value=muted?0:0.5; master.connect(ctx.destination);
    startPad();
  }catch(e){ ctx=null; }
}
function tone(freq,dur,type="sine",vol=0.2,slideTo=null,delay=0){
  if(!ctx) return;
  const t=ctx.currentTime+delay, o=ctx.createOscillator(), g=ctx.createGain();
  o.type=type; o.frequency.setValueAtTime(freq,t);
  if(slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(30,slideTo),t+dur);
  g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t+dur+0.05);
}
function noise(dur,vol=0.15,freq=1200,delay=0){
  if(!ctx) return;
  const t=ctx.currentTime+delay, len=Math.max(1,ctx.sampleRate*dur|0);
  const buf=ctx.createBuffer(1,len,ctx.sampleRate), d=buf.getChannelData(0);
  for(let i=0;i<len;i++) d[i]=(Math.random()*2-1)*(1-i/len);
  const src=ctx.createBufferSource(); src.buffer=buf;
  const f=ctx.createBiquadFilter(); f.type="bandpass"; f.frequency.value=freq;
  const g=ctx.createGain(); g.gain.value=vol;
  src.connect(f); f.connect(g); g.connect(master); src.start(t);
}
function startPad(){
  if(!ctx||padNodes) return;
  const g=ctx.createGain(); g.gain.value=0.035; g.connect(master);
  padNodes=[110,164.81,220].map(fr=>{
    const o=ctx.createOscillator(); o.type="triangle"; o.frequency.value=fr;
    const lfo=ctx.createOscillator(), lg=ctx.createGain();
    lfo.frequency.value=0.07+Math.random()*0.05; lg.gain.value=0.012;
    lfo.connect(lg); lg.connect(g.gain); o.connect(g); o.start(); lfo.start();
    return o;
  });
}
export const sfx={
  card(){ noise(0.12,0.12,2400); tone(520,0.12,"triangle",0.08,760); },
  hit(){ noise(0.16,0.22,500); tone(140,0.18,"sawtooth",0.12,60); },
  block(){ tone(340,0.15,"square",0.07,300); noise(0.08,0.06,900); },
  hurt(){ tone(220,0.25,"sawtooth",0.14,90); },
  death(){ tone(392,0.5,"triangle",0.16,98); noise(0.5,0.1,300); },
  gold(){ tone(1320,0.12,"sine",0.1); tone(1760,0.2,"sine",0.1,null,0.08); },
  heal(){ tone(523,0.3,"sine",0.1); tone(784,0.4,"sine",0.09,null,0.12); },
  click(){ tone(700,0.06,"triangle",0.06); },
  victory(){ [523,659,784,1047].forEach((f,i)=>tone(f,0.45,"triangle",0.14,null,i*0.13)); },
  defeat(){ [392,330,262,196].forEach((f,i)=>tone(f,0.5,"triangle",0.13,null,i*0.16)); },
  turn(){ tone(440,0.1,"triangle",0.06); },
};
export function toggleMute(){ muted=!muted; if(master) master.gain.value=muted?0:0.5; return muted; }
export function isMuted(){ return muted; }
