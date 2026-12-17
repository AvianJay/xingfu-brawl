// ================= 音效（Web Audio 即時合成，不需要音檔） =================
const AU={ctx:null,master:null,nb:null,on:true,last:{}};
try{AU.on=localStorage.getItem('xfb_sfx')!=='0'}catch(_){}
function auInit(){if(!AU.ctx){try{const C=window.AudioContext||window.webkitAudioContext;AU.ctx=new C();AU.master=AU.ctx.createGain();AU.master.gain.value=.55;
  const comp=AU.ctx.createDynamicsCompressor();AU.master.connect(comp);comp.connect(AU.ctx.destination);AU.comp=comp;musInit();
  const n=AU.ctx.sampleRate,b=AU.ctx.createBuffer(1,n,n),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;AU.nb=b}catch(_){}try{voiceLoad()}catch(_){}}
  if(AU.ctx&&AU.ctx.state==='suspended'&&!document.hidden)AU.ctx.resume()}
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(_){}
['pointerdown','keydown','touchstart','touchend','click'].forEach(t=>addEventListener(t,auInit,{capture:true,passive:true}));
function auBg(hide){if(!AU.ctx)return;try{if(hide){if(AU.ctx.state==='running')AU.ctx.suspend().catch(()=>{});if(navigator.audioSession)navigator.audioSession.type='auto'}
  else{if(navigator.audioSession)navigator.audioSession.type='playback';if(AU.ctx.state!=='running')AU.ctx.resume().catch(()=>{})}}catch(_){}}
document.addEventListener('visibilitychange',()=>auBg(document.hidden));
addEventListener('pagehide',()=>auBg(true));addEventListener('pageshow',()=>{if(!document.hidden)auBg(false)});
addEventListener('blur',()=>{if(document.hidden)auBg(true)});
function tone(o){const c=AU.ctx;if(!c||(!o.out&&!AU.on))return;const t=(o.t||c.currentTime)+(o.at||0),dur=o.dur||.1,osc=c.createOscillator(),g=c.createGain();
  osc.type=o.type||'square';osc.frequency.setValueAtTime(o.f,t);if(o.f2)osc.frequency.exponentialRampToValueAtTime(Math.max(20,o.f2),t+dur);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(o.vol||.1,t+(o.atk||.005));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  osc.connect(g);g.connect(o.out||AU.master);osc.start(t);osc.stop(t+dur+.03)}
function noise(o){const c=AU.ctx;if(!c||(!o.out&&!AU.on)||!AU.nb)return;const t=(o.t||c.currentTime)+(o.at||0),dur=o.dur||.1,src=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();
  src.buffer=AU.nb;src.loop=true;src.playbackRate.value=o.rate||1;fl.type=o.ft||'bandpass';fl.Q.value=o.q||1;fl.frequency.setValueAtTime(o.f||1000,t);if(o.f2)fl.frequency.exponentialRampToValueAtTime(o.f2,t+dur);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(o.vol||.1,t+(o.atk||.005));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  src.connect(fl);fl.connect(g);g.connect(o.out||AU.master);src.start(t,Math.random()*.5);src.stop(t+dur+.03)}
const SFX={
  swing:()=>noise({dur:.1,vol:.13,f:2600,f2:700,q:.8}),
  swingBig:()=>{noise({dur:.18,vol:.18,f:1800,f2:400,q:.7});tone({f:180,f2:90,type:'triangle',dur:.15,vol:.06})},
  hit:()=>{tone({f:230,f2:90,dur:.07,vol:.11});noise({dur:.05,vol:.16,f:3200,q:.7})},
  heavy:()=>{tone({f:170,f2:45,dur:.18,vol:.18});noise({dur:.16,vol:.25,f:900,f2:180,q:.6})},
  jump:()=>tone({f:280,f2:560,dur:.09,vol:.06}),
  jump2:()=>tone({f:420,f2:900,dur:.09,vol:.06}),
  talk:()=>{for(let i=0;i<5;i++)tone({f:420+Math.random()*420,dur:.04,vol:.05,at:i*.05})},
  stun:()=>{tone({f:950,f2:420,type:'triangle',dur:.35,vol:.09});tone({f:1300,f2:600,type:'triangle',dur:.35,vol:.05,at:.09})},
  throw:()=>tone({f:640,f2:240,type:'triangle',dur:.16,vol:.08}),
  boom:()=>{noise({dur:.4,vol:.32,f:700,f2:70,q:.5,ft:'lowpass'});tone({f:120,f2:38,type:'sine',dur:.35,vol:.28})},
  tele:()=>tone({f:300,f2:1900,type:'sawtooth',dur:.16,vol:.05}),
  rumble:()=>{noise({dur:.45,vol:.28,f:260,f2:110,ft:'lowpass'});tone({f:72,f2:48,type:'sawtooth',dur:.4,vol:.09})},
  water:()=>{noise({dur:1.1,vol:.13,f:1900,f2:800,q:.5,atk:.05});noise({dur:.5,vol:.08,f:600,q:.8,at:.1})},
  domain:()=>{[262,330,392,523,659].forEach((f,i)=>tone({f,type:'triangle',dur:1.4,vol:.07,at:i*.07,atk:.08}));noise({dur:.9,vol:.1,f:300,f2:3500,q:.6,atk:.1})},
  summon:()=>{tone({f:200,f2:900,dur:.25,vol:.06});tone({f:900,f2:220,dur:.25,vol:.045,at:.12})},
  swap:()=>{tone({f:950,f2:300,type:'sawtooth',dur:.1,vol:.06});tone({f:300,f2:950,type:'sawtooth',dur:.1,vol:.06,at:.08})},
  compass:()=>{for(let i=0;i<7;i++)tone({f:1500+i*60,dur:.025,vol:.035,at:i*.11})},
  dash:()=>{noise({dur:.35,vol:.16,f:500,f2:4500,q:1});tone({f:220,f2:880,type:'sawtooth',dur:.3,vol:.05})},
  chime:()=>{tone({f:1047,type:'sine',dur:.35,vol:.06});tone({f:1568,type:'sine',dur:.35,vol:.04,at:.06})},
  rootFall:()=>tone({f:1400,f2:260,type:'sine',dur:.32,vol:.06}),
  rootHit:()=>{tone({f:95,f2:40,dur:.22,vol:.2});noise({dur:.16,vol:.22,f:500,ft:'lowpass'});tone({f:1568,type:'triangle',dur:.6,vol:.07,at:.03});tone({f:2093,type:'triangle',dur:.5,vol:.04,at:.05})},
  bang:()=>{noise({dur:.3,vol:.36,f:2200,f2:200,q:.5});tone({f:190,f2:55,dur:.16,vol:.15})},
  foam:()=>noise({dur:.07,vol:.045,f:2500+Math.random()*2500,q:2.5}),
  foamHit:()=>noise({dur:.04,vol:.035,f:5200,q:1.5}),
  rim:()=>{tone({f:200,f2:120,type:'sine',dur:.14,vol:.25});noise({dur:.06,vol:.15,f:1800,q:.8});tone({f:150,f2:85,type:'sine',dur:.18,vol:.25,at:.2});noise({dur:.06,vol:.15,f:1500,q:.8,at:.2});noise({dur:.9,vol:.22,f:7000,f2:5000,ft:'highpass',at:.45})},
  ko:()=>{[523,392,330,262].forEach((f,i)=>tone({f,dur:.15,vol:.08,at:i*.11}))},
  refill:()=>{[523,659,784].forEach((f,i)=>tone({f,type:'triangle',dur:.13,vol:.07,at:i*.07}))},
  ui:()=>tone({f:660,f2:990,dur:.06,vol:.06}),
  pause:()=>tone({f:520,f2:330,type:'triangle',dur:.12,vol:.07}),
  wave:()=>{noise({dur:.35,vol:.18,f:400,f2:1800,q:.8});tone({f:180,f2:120,type:'sawtooth',dur:.3,vol:.08});tone({f:260,f2:200,type:'square',dur:.18,vol:.06,at:.02})},
  slash:()=>{noise({dur:.08,vol:.15,f:6000,f2:2500,q:2});tone({f:2400,f2:1800,type:'triangle',dur:.12,vol:.04})},
  stamp:()=>{tone({f:110,f2:60,dur:.12,vol:.2});noise({dur:.08,vol:.2,f:800,ft:'lowpass'});tone({f:880,f2:440,type:'square',dur:.15,vol:.05,at:.05})},
  paper:()=>{noise({dur:.18,vol:.15,f:3500,f2:1500,q:.8});tone({f:660,f2:330,type:'square',dur:.25,vol:.06,at:.05})},
  smash:()=>{noise({dur:.12,vol:.2,f:5000,f2:1500,q:1});tone({f:1800,f2:600,type:'square',dur:.08,vol:.06})},
  pong:()=>{tone({f:1700,f2:1500,type:'sine',dur:.05,vol:.12});tone({f:900,type:'square',dur:.02,vol:.04})},
  bounce:()=>{tone({f:140,f2:70,type:'sine',dur:.12,vol:.22});noise({dur:.05,vol:.12,f:600,ft:'lowpass'})},
  whistle:()=>{for(let i=0;i<6;i++)tone({f:2600+(i%2)*180,type:'sine',dur:.06,vol:.09,at:i*.06});tone({f:2700,type:'sine',dur:.5,vol:.08,at:.4})},
  splash:()=>{noise({dur:.3,vol:.18,f:1500,f2:500,q:.6});noise({dur:.15,vol:.1,f:4000,q:1,at:.03})},
  tsunami:()=>{noise({dur:1,vol:.28,f:300,f2:1200,q:.5,atk:.1});tone({f:80,f2:50,type:'sine',dur:.8,vol:.2})},
  gavel:()=>{tone({f:320,f2:160,type:'square',dur:.08,vol:.18});noise({dur:.1,vol:.3,f:900,ft:'lowpass'});tone({f:90,f2:50,type:'sine',dur:.2,vol:.25})},
  cutIn:()=>{noise({f:4000,f2:600,dur:.35,vol:.18,ft:'bandpass'});tone({f:180,f2:900,type:'sawtooth',dur:.28,vol:.09});tone({f:90,f2:40,type:'sine',dur:.4,vol:.3,at:.05})},
  courtOpen:()=>{[220,262,330,220].forEach((f,i)=>tone({f,type:'triangle',dur:.5,vol:.08,at:i*.18,atk:.05}))},
  verdict:()=>{[294,277,262,247].forEach((f,i)=>tone({f,type:'square',dur:.25,vol:.07,at:i*.12}));tone({f:110,type:'sawtooth',dur:.8,vol:.08,at:.5})},
  doom:()=>{[147,139,131].forEach((f,i)=>tone({f,type:'sawtooth',dur:.5,vol:.1,at:i*.3}));noise({dur:1.2,vol:.15,f:200,ft:'lowpass',at:.1})},
  pillar:()=>{noise({dur:.25,vol:.22,f:300,f2:120,ft:'lowpass'});tone({f:1047,type:'triangle',dur:.25,vol:.04,at:.05})},
  hand:()=>{noise({dur:.4,vol:.12,f:300,f2:2000,q:.6});tone({f:500,f2:900,type:'sine',dur:.35,vol:.05})},
  buzz:()=>tone({f:140+Math.random()*60,type:'sawtooth',dur:.12,vol:.03}),
  bell:()=>{[659,523,587,392,392,587,659,523].forEach((f,i)=>{tone({f,type:'sine',dur:.55,vol:.09,at:i*.22});tone({f:f*2.76,type:'sine',dur:.25,vol:.02,at:i*.22})})},
};
const GAP={hit:.03,foam:.035,foamHit:.05,swing:.04,talk:.12,buzz:.12};
// ---------- 角色配音（主機呼叫 sfx 時會同步給全場） ----------
const VOICE={yz_open:'assets/voice-yz-open.mp3',yz_late:'assets/voice-yz-late.mp3',yz_tui:'assets/voice-yz-tui.mp3',yz_ult:'assets/voice-yz-ult.mp3'};
const VBUF={},VSRC={};
function voiceLoad(){if(!AU.ctx||voiceLoad.d)return;voiceLoad.d=1;for(const k in VOICE){if(VBUF[k])continue;try{fetch(VOICE[k]).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(ab=>{const pr=AU.ctx.decodeAudioData(ab,buf=>{VBUF[k]=buf},()=>{});if(pr&&pr.then)pr.then(buf=>{VBUF[k]=buf}).catch(()=>{})}).catch(()=>{voiceLoad.d=0})}catch(_){}}}
function voicePlay(k){if(!AU.ctx||!AU.on)return;voiceLoad();const b=VBUF[k];if(!b)return;
  try{if(VSRC[k])VSRC[k].stop()}catch(_){}
  try{const s=AU.ctx.createBufferSource(),g=AU.ctx.createGain();g.gain.value=1.8;s.buffer=b;s.connect(g);g.connect(AU.master);s.start();VSRC[k]=s;
    if(MUS.bus){const t=AU.ctx.currentTime,v=musVol();MUS.bus.gain.cancelScheduledValues(t);MUS.bus.gain.setValueAtTime(MUS.bus.gain.value,t);MUS.bus.gain.linearRampToValueAtTime(v*.35,t+.08);MUS.bus.gain.setValueAtTime(v*.35,t+b.duration);MUS.bus.gain.linearRampToValueAtTime(v,t+b.duration+.4)}}catch(_){}}
for(const k in VOICE)SFX[k]=()=>voicePlay(k);
function sfx(n){if(NET.role==='host'&&state==='play'&&NET.sndq.length<40)NET.sndq.push(n);if(!AU.ctx||!AU.on)return;const now=performance.now()/1000,g=GAP[n]||0;if(g&&AU.last[n]&&now-AU.last[n]<g)return;AU.last[n]=now;try{SFX[n]()}catch(_){}}


// ================= 音樂（原創晶片音樂，即時合成） =================
const SONGS={
 menu:{bpm:118,bass:'R . . R O . R . R . . R O . R .',kick:[0,6,8],snare:[4,12],hat:[0,2,4,6,8,10,12,14],arpFrom:8,lead:'square',bars:[
  ['Am','a4 - - - c5 - e5 - a5 - - - g5 - e5 -'],
  ['F' ,'f5 - - - a5 - c6 - a5 - - - f5 - - -'],
  ['C' ,'g5 - - - e5 - g5 - c6 - - - b5 - c6 -'],
  ['G' ,'d6 - - - b5 - g5 - d5 - - - . . . .'],
  ['Am','e5 - a5 - c6 - e6 - d6 - c6 - b5 - a5 -'],
  ['F' ,'c6 - - - a5 - f5 - a5 - c6 - f6 - - -'],
  ['G' ,'d6 - - - b5 - - - g5 - b5 - d6 - g6 -'],
  ['E' ,'g#5 - - - - - - - b5 - - - e6 - - -'],
  ['Am','a5 - - - e6 - - - d6 - c6 - b5 - c6 -'],
  ['F' ,'a5 - - - f5 - a5 - c6 - - - f6 - e6 -'],
  ['C' ,'e6 - - - g6 - e6 - c6 - - - g5 - c6 -'],
  ['G' ,'b5 - - - d6 - - - g6 - - - f6 - d6 -'],
  ['Am','c6 - b5 - a5 - e5 - a5 - c6 - e6 - a6 -'],
  ['F' ,'g6 - - - f6 - - - e6 - d6 - c6 - a5 -'],
  ['G' ,'b5 - - - d6 - g6 - b6 - - - a6 - g6 -'],
  ['E' ,'g#6 - - - - - - - e6 - - - b5 - - -']]},
 battle:{name:'興附亂鬥主題曲',bpm:174,bass:'R . R O R . R O R . R O . R O R',kick:[0,3,8,10],snare:[4,12],hat:[0,2,4,6,8,10,12,14,15],arpFrom:8,lead:'square',bars:[
  ['Dm','f5 - e5 - d5 - a4 - d5 - e5 - f5 - a5 -'],
  ['C' ,'g5 - - - e5 - c5 - e5 - g5 - c6 - - -'],
  ['Bb','d6 - - - a#5 - f5 - d5 - f5 - a#5 - a5 -'],
  ['A' ,'a5 - - - c#6 - - - e6 - c#6 - a5 - g5 -'],
  ['Dm','f5 . f5 . a5 . f5 . d6 - c6 - a5 - f5 -'],
  ['C' ,'e5 . e5 . g5 . e5 . c6 - a#5 - g5 - e5 -'],
  ['Bb','d5 - f5 - a#5 - d6 - f6 - d6 - a#5 - f5 -'],
  ['A' ,'e5 - - - - - - - c#5 - e5 - a5 - c#6 -'],
  ['Gm','d6 - - - a#5 - - - g5 - a#5 - d6 - g6 -'],
  ['Bb','f6 - - - d6 - - - a#5 - d6 - f6 - d6 -'],
  ['C' ,'e6 - - - c6 - g5 - e6 - - - g6 - - -'],
  ['A' ,'e6 - c#6 - a5 - c#6 - e6 - g6 - - - - -'],
  ['Dm','f6 - e6 - d6 - a5 - f5 - a5 - d6 - e6 -'],
  ['Bb','f6 - - - d6 - a#5 - f5 - a#5 - d6 - f6 -'],
  ['C' ,'g6 - f6 - e6 - c6 - g5 - c6 - e6 - g6 -'],
  ['A' ,'a6 - - - - - - - . . a5 c#6 e6 a6 . .']]},
 // ===== 全新戰鬥曲（v2 合成器：超鋸齒主音、銅管、鋪底和弦、鋸齒貝斯、完整鼓組）=====
 peak:{v2:1,name:'決戰・興附之巔',bpm:186,arpFrom:0,crash:4,
  ins:{lead:{w:'supersaw',cut:3600,vol:.07,oct:1},bass:{w:'sawtooth',cut:900,vol:.09,pat:'R R O R R R O R R R O R R O R O'},pad:{vol:.018,cut:1300},arp:{vol:.018,pat:[0,1,2,3,2,1,0,1]}},
  kick:[0,4,8,12,14],snare:[4,12],clap:[12],hat:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],ohat:[2,6,10,14],bars:[
  ['Am','a5 . a5 . c6 . e6 - d6 - c6 . b5 - a5 -'],
  ['F' ,'c6 - - - a5 - f5 - g5 - a5 - c6 - - -'],
  ['G' ,'b5 . b5 . d6 . g6 - f6 - e6 . d6 - b5 -'],
  ['E' ,'g#5 - - - - - e5 - g#5 - b5 - d6 - e6 -'],
  ['Am','a5 . a5 . c6 . e6 - d6 - c6 . b5 - a5 -'],
  ['F' ,'f6 - e6 - c6 - a5 - c6 - e6 - f6 - a6 -'],
  ['Dm','g6 - f6 - d6 - a5 - f6 - e6 - d6 - c6 -'],
  ['E' ,'b5 - - - g#5 - e5 - g#5 b5 e6 g#6 b6 - - -'],
  ['Dm','d6 - - - - - a5 - d6 - f6 - a6 - g6 -'],
  ['Am','e6 - - - - - c6 - e6 - a6 - c7 - b6 -'],
  ['Bb','a#6 - a6 - f6 - d6 - a#5 - d6 - f6 - a6 -'],
  ['E' ,'g#6 - - - e6 - - - b5 - - - g#5 - - -'],
  ['F' ,'a6 . a6 . g6 . f6 - e6 - f6 . g6 - a6 -'],
  ['G' ,'b6 . b6 . a6 . g6 - f6 - g6 . a6 - b6 -'],
  ['Am','c7 - - - b6 - a6 - e6 - a6 - c7 - e7 -'],
  ['E' ,'d7 - c7 - b6 - g#6 - e6 . e6 . e6 . . .']]},
 // ---- 風格曲（只參考風格與編曲手法，旋律全部原創）----
 ghost:{v2:1,name:'幽靈對決・走廊的惡作劇',style:'Ghost Fight 風',bpm:172,swing:.2,arpFrom:99,crash:8,
  ins:{lead:{w:'square',cut:5000,vol:.075,oct:0,stac:1},bass:{w:'triangle',cut:1600,vol:.13,pat:'R . O . R . O . R . O . R . O .'},ct:{w:'square',vol:.03,cut:3000},arp:null},
  kick:[0,6,8,14],snare:[4,12],hat:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],ohat:[6,14],bars:[
  ['Gm','g5 . a#5 . d6 - c6 . a#5 . a5 . a#5 - g5 .'],
  ['Gm','f#5 . g5 - - - d5 . . . g5 . a#5 . c6 .'],
  ['Eb','d#6 . d6 . a#5 - g5 . d#6 . d6 . a#5 - g5 .'],
  ['D' ,'f#5 - a5 - d6 - c6 . a5 . f#5 . d5 - - -'],
  0,
  ['Gm','f#5 . g5 - - - a#5 . a5 . g5 . d6 - - -'],
  ['C' ,'e6 . d#6 . e6 - g6 - e6 . c6 . g5 - a#5 -'],
  ['D' ,'a5 - - - f#5 . a5 . d6 - c6 - a5 - f#5 -'],
  0,1,2,3,
  ['Eb','g6 . f6 . d#6 - d6 . c6 . a#5 . g5 - d#5 .'],
  ['D' ,'f#5 . a5 . c6 - d6 . f#6 - - - a6 - - -'],
  ['Gm','g6 - d6 - a#5 - g5 - d6 - a#5 - g5 - d5 -'],
  ['D' ,'f#5 - - - a5 - - - d6 . c6 . a5 . f#5 .']]},
 spider:{v2:1,name:'蜘蛛之舞・午茶陷阱',style:'Spider Dance 風',bpm:170,steps:12,arpFrom:99,crash:4,
  ins:{lead:{w:'pluck',cut:4200,vol:.09,oct:1},bass:{w:'triangle',cut:1400,vol:.13,pat:'R . . O . . R . . O . .'},pad:{vol:.012,cut:900}},
  kick:[0,6,9],snare:[3,9],hat:[0,1,2,3,4,5,6,7,8,9,10,11],ohat:[5,11],bars:[
  ['Em','e5 g5 b5 e6 b5 g5 e5 g5 b5 d#6 - -'],
  ['C' ,'e6 c6 g5 e5 g5 c6 e6 - g6 f#6 - e6'],
  ['D' ,'f#6 d6 a5 f#5 a5 d6 f#6 e6 d6 c#6 d6 -'],
  ['B' ,'d#6 - b5 f#5 b5 d#6 f#6 - - a6 g6 f#6'],
  ['Em','g6 - e6 b5 e6 g6 b6 a6 g6 f#6 g6 -'],
  ['Am','e6 - c6 a5 c6 e6 a6 g6 f#6 e6 f#6 -'],
  ['B' ,'d#6 e6 f#6 g6 f#6 e6 d#6 c6 b5 a5 b5 -'],
  ['Em','e6 - - b5 - - g5 - - e5 - -'],
  ['C' ,'g5 - c6 e6 - c6 g6 - e6 c6 - g5'],
  ['D' ,'a5 - d6 f#6 - d6 a6 - f#6 d6 - a5'],
  ['Em','b5 - e6 g6 - e6 b6 - g6 e6 - b5'],
  ['B' ,'a#5 b5 c6 c#6 d6 d#6 e6 f6 f#6 - - -'],
  ['Am','c7 - b6 a6 - e6 c6 - e6 a6 - c7'],
  ['B' ,'b6 - a6 f#6 - d#6 b5 - d#6 f#6 - a6'],
  ['Em','g6 f#6 e6 d#6 e6 f#6 g6 a6 b6 - - -'],
  ['B' ,'f#6 - - d#6 - - b5 - - f#5 - -']]},
 glamour:{v2:1,name:'華麗死鬥・閃光舞台',style:'Death by Glamour 風',bpm:184,swing:.14,arpFrom:99,crash:4,
  ins:{lead:{w:'brass',cut:3000,vol:.085,oct:1},bass:{w:'triangle',cut:1500,vol:.14,pat:'R . T . F . O . R . T . F . T .'},pad:{vol:.02,cut:1200,stab:[0,3,6,10,14]}},
  kick:[0,6,8,11,14],snare:[4,12],clap:[4,12],hat:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],ohat:[6,14],bars:[
  ['Cm','c5 . d#5 . g5 - - a#5 - g5 . d#5 . f5 g5 -'],
  ['Cm','c6 - - - a#5 . g5 . d#5 - f5 - g5 - - -'],
  ['Ab','g#5 . c6 . d#6 - - c6 . g#5 . f5 . g#5 - -'],
  ['G' ,'b5 - - - d6 - - - f6 - d6 - b5 - g5 -'],
  ['Fm','f5 . g#5 . c6 - - d#6 - c6 . g#5 . a#5 c6 -'],
  ['G' ,'d6 - - - b5 . g5 . f5 - g5 - b5 - d6 -'],
  ['Cm','d#6 - d6 - c6 - g5 - d#6 - g6 - c7 - - -'],
  ['G' ,'b6 . b6 . a#6 . a6 . g#6 . g6 . f#6 . g6 .'],
  ['Ab','c6 - d#6 - g#6 - - - g6 - f6 - d#6 - c6 -'],
  ['Bb','d6 - f6 - a#6 - - - a6 - g6 - f6 - d6 -'],
  ['Eb','d#6 . d#6 . g6 - a#6 - d#7 - - - d7 - a#6 -'],
  ['Cm','c7 - - - g6 - d#6 - c6 - - - g5 - - -'],
  ['Fm','f5 . f5 . g#5 . c6 . f6 - - - d#6 - c6 -'],
  ['G' ,'b5 . b5 . d6 . f6 . b6 - - - a6 - g6 -'],
  ['Cm','c7 - g6 - d#6 - c6 - g5 - d#5 - c5 - - -'],
  ['G' ,'g5 . . g5 . . g5 - b5 - d6 - f6 - g6 -']]},
 king:{v2:1,name:'王座之前・最後的決意',style:'ASGORE 風',bpm:176,arpFrom:0,crash:4,
  ins:{lead:{w:'brass',cut:2400,vol:.09,oct:1},bass:{w:'sawtooth',cut:750,vol:.1,pat:'R R R R R R R R R R R R O R R R'},pad:{vol:.024,cut:1000},arp:{vol:.013,pat:[0,1,2,1]}},
  kick:[0,2,4,8,10,12],snare:[4,12],tom:[13,14,15],hat:[0,2,4,6,8,10,12,14],ohat:[2,10],bars:[
  ['Bm','b4 - - - - - d5 - f#5 - - - - - e5 -'],
  ['G' ,'d5 - - - - - b4 - g4 - - - b4 - d5 -'],
  ['A' ,'c#5 - - - e5 - - - a5 - - - g5 - e5 -'],
  ['F#','f#5 - - - - - - - a#4 - c#5 - f#5 - - -'],
  ['Bm','b5 - - - - - d6 - f#6 - - - - - e6 -'],
  ['G' ,'d6 - - - - - b5 - g5 - - - b5 - d6 -'],
  ['Em','e6 - - - g6 - - - b6 - - - a6 - g6 -'],
  ['F#','f#6 - - - - - - - - - - - e6 - c#6 -'],
  ['G' ,'d6 - b5 - g5 - b5 - d6 - g6 - f#6 - e6 -'],
  ['A' ,'c#6 - a5 - e5 - a5 - c#6 - e6 - a6 - g6 -'],
  ['Bm','f#6 - - - - - b5 - d6 - f#6 - b6 - - -'],
  ['Bm','a6 - - - f#6 - - - d6 - - - b5 - - -'],
  ['Em','g5 - b5 - e6 - - - g6 - - - f#6 - e6 -'],
  ['F#','f#6 - - - a#5 - - - c#6 - - - f#6 - - -'],
  ['Bm','b6 - - - - - - - f#6 - d6 - b5 - d6 -'],
  ['F#','c#6 - - - - - - - a#5 . c#6 . f#6 . a#6 .']]},
 doom:{v2:1,name:'終焉審判・最壞的結局',style:'Megalovania 風',bpm:152,arpFrom:0,crash:4,
  ins:{lead:{w:'square',cut:6000,vol:.08,oct:1},bass:{w:'sawtooth',cut:900,vol:.1,pat:'R R . O . R O . R . R O . R O R'},arp:{vol:.014,pat:[0,2,1,2,0,3,1,2]}},
  kick:[0,3,6,8,11,14],snare:[4,12],hat:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],ohat:[2,10],bars:[
  ['Dm','d6 . d5 . c6 . a5 . . f5 g5 a5 . c6 d6 .'],
  ['C' ,'c6 . c5 . a#5 . g5 . . e5 f5 g5 . a#5 c6 .'],
  ['Bb','a#5 . a#4 . a5 . f5 . . d5 e5 f5 . a5 a#5 .'],
  ['A' ,'a5 . a4 . g5 . e5 . . c#5 d5 e5 . g5 a5 .'],
  0,1,2,
  ['A' ,'a5 . a4 . c#6 . e6 . a6 - - - g6 f6 e6 c#6'],
  ['Dm','f6 - - - e6 - - - d6 - c6 - a5 - - -'],
  ['C' ,'e6 - - - d6 - - - c6 - a#5 - g5 - - -'],
  ['Bb','d6 - f6 - a#6 - - - a6 - f6 - d6 - - -'],
  ['A' ,'c#6 - e6 - a6 - - - g6 - e6 - c#6 - a5 -'],
  ['Dm','d7 . d6 . c7 . a6 . . f6 g6 a6 . c7 d7 .'],
  ['C' ,'c7 . c6 . a#6 . g6 . . e6 f6 g6 . a#6 c7 .'],
  ['Bb','a#6 . a#5 . a6 . f6 . . d6 e6 f6 . a6 a#6 .'],
  ['A' ,'a6 . a5 . c#7 . e7 . a6 . e6 . c#6 . a5 .']]},
 // ---- 融合曲 ----
 waltz:{v2:1,name:'幽靈與蜘蛛的圓舞曲',style:'融合：Ghost Fight × Spider Dance',bpm:166,steps:12,arpFrom:99,crash:4,
  ins:{lead:{w:'pluck',cut:4500,vol:.085,oct:0},ct:{w:'square',vol:.035,cut:3000},bass:{w:'triangle',cut:1500,vol:.13,pat:'R . O R . O R . O R . O'}},
  kick:[0,6,9],snare:[3,9],hat:[0,1,2,3,4,5,6,7,8,9,10,11],ohat:[5,11],bars:[
  ['Am','a5 . c6 e6 . c6 a5 . g#5 a5 . .'],
  ['F' ,'f5 . a5 c6 . a5 f6 . e6 c6 . .'],
  ['Dm','d6 . f6 a6 . f6 d6 . c#6 d6 . .'],
  ['E' ,'g#5 . b5 e6 . d6 c6 b5 a5 g#5 . .'],
  ['Am','e6 . a6 c7 . a6 e6 . d#6 e6 . .'],
  ['F' ,'c6 . f6 a6 . f6 c6 . b5 c6 . .'],
  ['Dm','a5 b5 c6 d6 e6 f6 g#6 . a6 . b6 .'],
  ['E' ,'c7 . b6 . g#6 . e6 . . . . .'],
  ['C' ,'g5 - - c6 - - e6 . g6 e6 . c6'],
  ['G' ,'g5 - - b5 - - d6 . g6 d6 . b5'],
  ['Am','a5 - - c6 - - e6 . a6 e6 . c6'],
  ['E' ,'b5 - - g#5 - - e5 . g#5 b5 . e6'],
  ['F' ,'a6 g6 f6 e6 f6 a6 c7 - - a6 - -'],
  ['G' ,'b6 a6 g6 f#6 g6 b6 d7 - - b6 - -'],
  ['Am','c7 . a6 e6 . c6 a5 . c6 e6 . a6'],
  ['E' ,'g#6 - - e6 - - b5 - - g#5 . .']]},
 throne:{v2:1,name:'華麗王座・國王的秀場',style:'融合：Death by Glamour × ASGORE',bpm:180,swing:.1,arpFrom:0,crash:4,
  ins:{lead:{w:'brass',cut:2800,vol:.088,oct:1},bass:{w:'sawtooth',cut:800,vol:.1,pat:'R . R . F . R . O . F . R . T .'},pad:{vol:.02,cut:1100,stab:[0,6,10]},arp:{vol:.012,pat:[0,1,2,1]}},
  kick:[0,4,8,10,12],snare:[4,12],clap:[12],tom:[14,15],hat:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],ohat:[7,15],bars:[
  ['Gm','g5 - - - a#5 . d6 . g6 - - - f6 . d6 .'],
  ['Eb','d#6 - - - d6 . a#5 . g5 - - - a#5 . d6 .'],
  ['Cm','c6 . d#6 . g6 - - - f6 . d#6 . d6 . c6 .'],
  ['D' ,'d6 - - - f#6 - - - a6 - - - c7 . a6 .'],
  ['Gm','a#6 - - - a6 . g6 . d6 - - - g6 . a#6 .'],
  ['Eb','g6 - - - d#6 . c6 . a#5 - - - c6 . d#6 .'],
  ['F' ,'f6 . a6 . c7 . a6 . f6 . d#6 . d6 . c6 .'],
  ['D' ,'a5 - - - - - - - d6 . f#6 . a6 . c7 .'],
  ['Eb','d#7 - - - - - a#6 - g6 - d#6 - a#5 - - -'],
  ['F' ,'f6 - - - - - c6 - a5 - f5 - c6 - - -'],
  ['Gm','g6 . g6 . a#6 . d7 - - - c7 a#6 a6 g6 -'],
  ['D' ,'f#6 - - - a6 - - - d7 - c7 - a6 - f#6 -'],
  ['Cm','g6 - - - d#6 - - - c6 - g5 - c6 - d#6 -'],
  ['D' ,'f#6 - - - a6 - - - c7 - a6 - f#6 - d6 -'],
  ['Gm','g6 - - - d6 - - - a#5 - - - g5 - - -'],
  ['D' ,'d6 . d6 . f#6 . f#6 . a6 . a6 . d7 - - -']]},
 finale:{v2:1,name:'終焉之舞・全員到齊',style:'融合：Megalovania × Spider Dance × Ghost Fight',bpm:158,arpFrom:0,crash:4,
  ins:{lead:{w:'supersaw',cut:4800,vol:.065,oct:1},ct:{w:'pluck',vol:.04,cut:3500},bass:{w:'sawtooth',cut:950,vol:.1,pat:'R R . O . R O . R . R O . R O R'},arp:{w:'pluck',vol:.02,pat:[0,1,2,3,2,1,2,3]}},
  kick:[0,3,6,8,11,14],snare:[4,12],clap:[12],hat:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],ohat:[6,14],bars:[
  ['Em','e6 . e5 . d6 . b5 . . g5 a5 b5 . d6 e6 .'],
  ['C' ,'e6 . c5 . d6 . c6 . . g5 a5 c6 . d6 e6 .'],
  ['D' ,'f#6 . d5 . e6 . d6 . . a5 b5 d6 . e6 f#6 .'],
  ['B' ,'d#6 . b4 . f#6 . d#6 . b5 a5 g5 f#5 . d#5 f#5 .'],
  0,1,2,
  ['B' ,'b5 c6 c#6 d6 d#6 e6 f6 f#6 g6 . a6 . b6 - - -'],
  ['Am','a6 - - - e6 - c6 - a5 - c6 - e6 - a6 -'],
  ['Em','g6 - - - e6 - b5 - g5 - b5 - e6 - g6 -'],
  ['C' ,'e6 - - - c6 - g5 - e5 - g5 - c6 - e6 -'],
  ['B' ,'f#6 - - - d#6 - b5 - a5 - f#5 - d#5 - b4 -'],
  ['Em','e7 . e6 . d7 . b6 . . g6 a6 b6 . d7 e7 .'],
  ['C' ,'e7 . c6 . d7 . c7 . . g6 a6 c7 . d7 e7 .'],
  ['D' ,'f#7 . d6 . e7 . d7 . . a6 b6 d7 . e7 f#7 .'],
  ['B' ,'b6 . b5 . a6 . f#6 . d#6 . b5 . a5 . f#5 .']]}
};
const MUS={want:null,cur:null,step:0,next:0,bus:null,lead:null,on:true,timer:null};
try{MUS.on=localStorage.getItem('xfb_mus')!=='0'}catch(_){}
const PC={c:0,d:2,e:4,f:5,g:7,a:9,b:11};
function midi(n){const m=/^([a-g])(#?)(\d)$/.exec(n);return m?12*(+m[3]+1)+PC[m[1]]+(m[2]?1:0):null}
const mf=m=>440*Math.pow(2,(m-69)/12);
function chordOf(name){name=name.trim();const r=PC[name[0].toLowerCase()]+(name[1]==='b'?-1:name[1]==='#'?1:0),minor=name.endsWith('m');return{root:(r+12)%12,third:minor?3:4}}
function prepSong(sg){if(sg.ready)return;const N=sg.steps||16,raw=sg.bars.map(b=>typeof b==='number'?sg.bars[b]:b);sg.bars=raw.map(([ch,str])=>{const tk=str.trim().split(/\s+/),ev=[];
  for(let i=0;i<N;i++){const m=midi(tk[i]||'.');if(m!=null){let L=1;while(tk[i+L]==='-')L++;ev[i]={m,L}}}return{ch:chordOf(ch),ev}});
  sg.bassTk=(sg.bass||'').split(/\s+/);sg.ready=1}
function musInit(){const c=AU.ctx;MUS.bus=c.createGain();MUS.bus.gain.value=MUS.on?.42:0;MUS.bus.connect(AU.comp);
  MUS.lead=c.createGain();MUS.lead.gain.value=1;MUS.lead.connect(MUS.bus);
  const dl=c.createDelay(1),fb=c.createGain(),wet=c.createGain();dl.delayTime.value=.29;fb.gain.value=.28;wet.gain.value=.22;
  MUS.lead.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(MUS.bus);
  MUS.timer=setInterval(musTick,25);if(MUS.want)playMusic(MUS.want,true)}
const BATTLE_SONGS=['battle','peak','ghost','spider','glamour','king','doom','waltz','throne','finale'];
function pickBattle(seed){if(seed==null)return BATTLE_SONGS[Math.floor(Math.random()*BATTLE_SONGS.length)];let h=0;for(const c of String(seed))h=(h*31+c.charCodeAt(0))>>>0;return BATTLE_SONGS[h%BATTLE_SONGS.length]}
function playMusic(name,force){if(name==='battle'&&!force)name=MUS.next1||pickBattle();MUS.next1=null;if(MUS.want===name&&!force&&MUS.cur)return;MUS.want=name;if(!AU.ctx||!MUS.bus)return;
  const sg=SONGS[name];if(!sg){MUS.cur=null;return}prepSong(sg);MUS.cur=sg;MUS.step=0;MUS.next=AU.ctx.currentTime+.08;
  MUS.bus.gain.cancelScheduledValues(AU.ctx.currentTime);MUS.bus.gain.setValueAtTime(0.0001,AU.ctx.currentTime);MUS.bus.gain.linearRampToValueAtTime(musVol(),AU.ctx.currentTime+.6)}
function musVol(){return MUS.on?(G&&G.paused?.16:.42):0}
function musSetVol(){if(!AU.ctx||!MUS.bus)return;const t=AU.ctx.currentTime;MUS.bus.gain.cancelScheduledValues(t);MUS.bus.gain.setValueAtTime(MUS.bus.gain.value,t);MUS.bus.gain.linearRampToValueAtTime(musVol(),t+.25)}
function musTick(){const c=AU.ctx,sg=MUS.cur;if(!c||!sg||c.state!=='running')return;
  const N=sg.steps||16,sd=60/sg.bpm/(N/4);if(MUS.next<c.currentTime-.1)MUS.next=c.currentTime+.05;
  while(MUS.next<c.currentTime+.18){musStep(sg,MUS.step,MUS.next,sd);MUS.next+=sd;MUS.step=(MUS.step+1)%(sg.bars.length*N)}}
function syn(o){const c=AU.ctx,t=o.t,dur=Math.max(.03,o.dur),out=o.out||MUS.bus,g=c.createGain(),fl=c.createBiquadFilter();
  fl.type='lowpass';fl.Q.value=o.q||.8;const cut=o.cut||3000;fl.frequency.setValueAtTime(cut*(o.fe||1),t);if(o.fe&&o.fe!==1)fl.frequency.exponentialRampToValueAtTime(cut,t+Math.min(.18,dur));
  const v=o.vol||.05,a=o.a||.006,sus=o.s==null?.75:o.s,rel=o.r||.04,hold=Math.max(a+.012,dur-.02);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v*sus),Math.min(t+hold,t+a+(o.d||.08)));
  g.gain.setValueAtTime(Math.max(.0002,v*sus),t+hold);g.gain.exponentialRampToValueAtTime(.0001,t+dur+rel);fl.connect(g);g.connect(out);
  const dets=o.w==='supersaw'?[-14,-5,5,14]:o.w==='brass'?[-6,6]:[0],wt=(o.w==='supersaw'||o.w==='brass')?'sawtooth':o.w;
  for(const d of dets){const osc=c.createOscillator();osc.type=wt;osc.frequency.setValueAtTime(o.f,t);osc.detune.value=d;
    if(o.vib&&dur>.2){const lf=c.createOscillator(),lg=c.createGain();lf.frequency.value=5.5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(o.vib,t+dur*.6);lf.connect(lg);lg.connect(osc.detune);lf.start(t);lf.stop(t+dur+.1)}
    const og=c.createGain();og.gain.value=1/Math.sqrt(dets.length);osc.connect(og);og.connect(fl);osc.start(t);osc.stop(t+dur+rel+.05)}}
function musStep2(sg,step,t,sd){const N=sg.steps||16,bi=Math.floor(step/N),i=step%N,bar=sg.bars[bi],I=sg.ins,out=MUS.bus,ch=bar.ch,tri=[0,ch.third,7];
  if(sg.swing&&N===16&&i%2===1)t+=sd*sg.swing;
  if(!sg.bassTk2)sg.bassTk2=I.bass.pat.split(/\s+/);
  const e=bar.ev[i];if(e){const L=I.lead,pl=L.w==='pluck',len=L.stac?Math.min(e.L*sd*.95,sd*1.1+(e.L-1)*sd*.6):e.L*sd*.95;
    syn({t,f:mf(e.m),w:pl?'sawtooth':L.w,dur:len,vol:L.vol,cut:L.cut,fe:L.w==='brass'?.35:pl?3:1.6,vib:e.L>=4&&!pl?18:0,a:L.w==='brass'?.02:.004,s:pl?.12:L.stac?.5:.8,d:pl?.14:.08,out:MUS.lead});
    if(L.oct)syn({t,f:mf(e.m-12),w:'square',dur:len*.95,vol:L.vol*.35,cut:2200,s:pl?.15:.7,d:.12,out:MUS.lead});
    if(I.ct){const C=I.ct;let hm=e.m-3;for(const d of[3,4,5]){if([0,ch.third,7].includes((e.m-d-ch.root+120)%12)){hm=e.m-d;break}}
      syn({t,f:mf(hm),w:C.w==='pluck'?'sawtooth':C.w,dur:len*.9,vol:C.vol,cut:C.cut,fe:C.w==='pluck'?3:1,s:C.w==='pluck'?.12:.6,d:.12,out:MUS.lead})}}
  const b=sg.bassTk2[i];if(b&&b!=='.'){let r=28+ch.root;if(r<31)r+=12;const m=r+(b==='O'?12:b==='F'?7:b==='T'?ch.third:0);syn({t,f:mf(m),w:I.bass.w,dur:sd*(N===12?1.3:.85),vol:I.bass.vol,cut:I.bass.cut,fe:2.2,s:.6,out})}
  if(I.pad){const P=I.pad;if(P.stab){if(P.stab.includes(i))for(const k of tri)syn({t,f:mf(60+((ch.root+k)%12)),w:'brass',dur:sd*1.2,vol:P.vol*1.6,cut:P.cut*1.6,fe:.5,s:.5,out})}
    else if(i===0)for(const k of tri)syn({t,f:mf(57+((ch.root+k+3)%12)),w:'sawtooth',dur:sd*N,vol:P.vol,cut:P.cut,a:.08,s:.85,r:.2,out})}
  if(bi>=(sg.arpFrom||0)&&I.arp){const A=I.arp,pt=A.pat,ar=[0,ch.third,7,12,12+ch.third],m=72+ch.root+ar[pt[i%pt.length]%ar.length]-(ch.root>6?12:0);syn({t,f:mf(m),w:A.w==='pluck'?'sawtooth':'square',dur:sd*.6,vol:A.vol,cut:A.w==='pluck'?3000:5000,fe:A.w==='pluck'?3:1,s:.3,d:.05,out})}
  if(sg.kick.includes(i)){tone({t,f:160,f2:40,type:'sine',dur:.16,vol:.45,out});noise({t,f:3000,dur:.012,vol:.08,out})}
  if(sg.snare.includes(i)){noise({t,f:2200,q:.6,dur:.14,vol:.22,out});tone({t,f:220,f2:140,type:'triangle',dur:.09,vol:.12,out})}
  if(sg.clap&&sg.clap.includes(i))for(let k=0;k<3;k++)noise({t:t+k*.011,f:1300,q:1.2,dur:.08,vol:.1,out});
  if(sg.tom&&sg.tom.includes(i)&&bi%4===3){const f=[180,150,120][sg.tom.indexOf(i)%3];tone({t,f,f2:f*.55,type:'sine',dur:.2,vol:.3,out})}
  if(sg.hat.includes(i))noise({t,f:9000,ft:'highpass',dur:.03,vol:(N===12?i%3===0:i%4===2)?.05:.028,out});
  if(sg.ohat&&sg.ohat.includes(i))noise({t,f:7500,ft:'highpass',dur:.16,vol:.035,out});
  if(i===0&&(bi===0||bi%(sg.crash||4)===0))noise({t,f:5500,ft:'highpass',dur:1.1,vol:.07,out,atk:.002})}
function musStep(sg,step,t,sd){if(sg.v2)return musStep2(sg,step,t,sd);const bi=Math.floor(step/16),i=step%16,bar=sg.bars[bi],out=MUS.bus;
  const e=bar.ev[i];if(e){tone({t,f:mf(e.m),type:sg.lead,dur:e.L*sd*.92,vol:.085,out:MUS.lead,atk:.004});if(sg.dbl)tone({t,f:mf(e.m-12),type:'square',dur:e.L*sd*.85,vol:.035,out:MUS.lead,atk:.004});tone({t,f:mf(e.m)*1.006,type:'triangle',dur:e.L*sd*.92,vol:.05,out:MUS.lead})}
  const b=sg.bassTk[i],root=36+bar.ch.root+(bar.ch.root>7?-12:0);
  if(b==='R'||b==='O')tone({t,f:mf(root+(b==='O'?12:0)),type:'square',dur:sd*.8,vol:.07,out});
  if(bi>=sg.arpFrom){const ar=[0,bar.ch.third,7,12],m=60+bar.ch.root+ar[i%4];tone({t,f:mf(m),type:'square',dur:sd*.5,vol:.022,out})}
  if(sg.kick.includes(i))tone({t,f:150,f2:42,type:'sine',dur:.14,vol:.4,out});
  if(sg.snare.includes(i)){noise({t,f:1900,q:.7,dur:.12,vol:.2,out});tone({t,f:210,f2:120,type:'triangle',dur:.08,vol:.1,out})}
  if(sg.hat.includes(i))noise({t,f:8000,ft:'highpass',dur:.035,vol:i%4===2?.06:.035,out});
  if(i===0&&bi%4===0)noise({t,f:5000,ft:'highpass',dur:.5,vol:.05,out,atk:.002})}

const NET={role:null,sndq:[]};
