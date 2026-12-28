/* ================= SOUNDS WITH A SENSE OF HUMOUR: short, quiet, made in code; every one goes through AU's voice limit ================= */
const SFX=(()=>{const on=()=>AU.A&&AU.A.state==='running',R=(a,b)=>a+Math.random()*(b-a);
  // a voice box: a buzzing throat pushed through two mouth shapes that can move while it speaks
  const VOW={a:[730,1090],o:[500,820],u:[320,800],e:[530,1840],i:[280,2250],y:[300,1700],n:[260,1200]};
  function voice(d,o){const A=AU.A,t=o.t||A.currentTime,dur=o.d||0.2,s=A.createOscillator(),g=A.createGain(),v=o.v||0.3;s.type=o.type||'sawtooth';s.frequency.setValueAtTime(o.f,t);if(o.fm)s.frequency.linearRampToValueAtTime(o.fm,t+dur*0.4);s.frequency.exponentialRampToValueAtTime(Math.max(20,o.f2||o.f*0.85),t+dur);
    if(o.growl){const m=A.createOscillator(),mg=A.createGain();m.type='square';m.frequency.value=o.growl;mg.gain.value=o.f*0.22;m.connect(mg);mg.connect(s.frequency);m.start(t);m.stop(t+dur+0.1);}
    const a=VOW[o.a||'o'],b=VOW[o.b||o.a||'o'],k=o.size||1;for(let i=0;i<2;i++){const f=A.createBiquadFilter();f.type='bandpass';f.Q.value=o.q||6;f.frequency.setValueAtTime(a[i]*k,t);f.frequency.linearRampToValueAtTime(b[i]*k,t+dur);const q=A.createGain();q.gain.value=i?0.6:1;s.connect(f);f.connect(q);q.connect(g);}
    g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v*2,t+(o.at||0.015));g.gain.setValueAtTime(v*2,t+dur*0.55);g.gain.exponentialRampToValueAtTime(0.0002,t+dur);g.connect(d);s.start(t);s.stop(t+dur+0.05);if(o.air)AU.noise(d,{t,bp:a[1]*k,q:1.5,a:0.01,d:dur*0.8,v:v*o.air});}
  return {on,R,voice,
    gulp(){if(!on())return;const d=AU.out('sfx',{v:0.5}),t=AU.now();for(let i=0;i<3;i++){const s=t+i*0.17;AU.tone(d,{t:s,f:R(130,150),f2:R(330,380),gl:0.07,type:'sine',a:0.004,d:0.09,v:0.6});AU.noise(d,{t:s,bp:500,f2:1300,q:5,d:0.06,v:0.25});}voice(d,{t:t+0.6,f:120,f2:80,a:'a',b:'u',d:0.4,v:0.14,air:1.6});},
    hoho(){if(!on())return;const d=AU.out('sfx',{v:0.62,rev:0.3}),t=AU.now();[[104,0.2],[98,0.21],[88,0.5]].forEach(([f,l],i)=>voice(d,{t:t+[0,0.27,0.56][i],f:f*1.12,f2:f*(i===2?0.62:0.9),a:'o',b:i===2?'a':'o',d:l,v:0.42,growl:i===2?31:0,air:0.7}));},
    buzz(l=0.7,v=0.16,x){if(!on())return;const d=AU.out('sfx',{v,x}),t=AU.now();for(const q of [0,1])AU.tone(d,{t,f:(q?233:229)*R(0.96,1.04),f2:R(190,270),gl:l,type:'sawtooth',a:l*0.3,h:l*0.3,d:l*0.5,v:0.4,bp:900,q:1.2,vib:23,vibd:14,lin:true});},
    boing(v=0.4,x){if(!on())return;const d=AU.out('sfx',{v,x}),t=AU.now();AU.tone(d,{t,f:170,f2:430,gl:0.3,type:'triangle',a:0.003,d:0.4,v:0.6,vib:19,vibd:60});},
    glint(){if(!on())return;const d=AU.out('sfx',{v:0.5,rev:0.5}),t=AU.now();for(const [f,k,l] of [[3136,0.4,1.1],[4186,0.32,0.8],[6272,0.2,0.5],[8372,0.1,0.35]])AU.tone(d,{t,f,type:'sine',a:0.002,d:l,v:k});for(let i=0;i<5;i++)AU.tone(d,{t:t+0.05+i*0.045,f:4200*Math.pow(1.122,i),type:'sine',a:0.001,d:0.12,v:0.09});},
    // the train ploughing in: iron on stone, a long brake squeal that gives up, loose freight rattling
    skid(T){if(!on())return;const d=AU.out('sfx',{v:0.5,rev:0.2}),t=AU.now();AU.noise(d,{t,bp:900,f2:260,q:0.8,a:0.02,d:T,v:0.8});for(const [f,v] of [[1240,0.05],[1690,0.03]])AU.tone(d,{t:t+0.06,f,f2:f*0.55,gl:T*0.9,type:'sawtooth',a:0.05,d:T*0.85,v});for(let i=0;i<9;i++){const s=t+i/9*T*0.9;AU.tone(d,{t:s,f:R(260,520),type:'square',a:0.001,d:0.03,v:0.1*(1-i/11)});AU.noise(d,{t:s,lp:900,d:0.05,v:0.35*(1-i/11)});}},
    // freight touching down: 0 cardboard, 1 the tree with all its glass, 2 the good one, 3 a bottle
    // the critter of the staff goes round in its glass, then the little birds sing
    dizzy(x){if(!on())return;const d=AU.out('sfx',{v:0.2,x,rev:0.15}),t=AU.now()+0.12;for(let i=0;i<3;i++){const s=t+i*(0.2+i*0.05);AU.tone(d,{t:s,f:420-i*60,f2:900-i*140,gl:0.11,type:'triangle',a:0.01,d:0.16,v:0.4});AU.tone(d,{t:s+0.12,f:900-i*140,f2:360-i*50,gl:0.1,type:'sine',a:0.01,d:0.13,v:0.3});}
      AU.tone(d,{t:t+0.78,f:240,f2:130,gl:0.2,type:'triangle',a:0.01,d:0.28,v:0.35});for(let i=0;i<7;i++){const s=t+1+i*0.23,f=[2350,2790,2090,2640,3130,2350,1970][i];AU.tone(d,{t:s,f,f2:f*1.18,gl:0.04,type:'sine',a:0.004,d:0.07,v:0.2*(1-i*0.1)});AU.tone(d,{t:s+0.07,f:f*1.12,f2:f*0.94,gl:0.05,type:'sine',a:0.004,d:0.08,v:0.15*(1-i*0.1)});}},
    giftDrop(x,k){if(!on())return;const d=AU.out('sfx',{v:0.32,x,rev:0.12}),t=AU.now();if(k===2){[1047,1319,1568].forEach((f,i)=>AU.tone(d,{t:t+i*0.05,f,type:'triangle',a:0.002,d:0.22,v:0.3}));return;}if(k===3){AU.tone(d,{t,f:1850,f2:1500,gl:0.05,type:'sine',a:0.001,d:0.16,v:0.4});AU.tone(d,{t:t+0.02,f:2780,type:'sine',a:0.001,d:0.1,v:0.2});return;}AU.noise(d,{t,lp:700,d:0.08,v:0.9});AU.tone(d,{t,f:170,f2:80,gl:0.06,type:'sine',a:0.001,d:0.1,v:0.6});if(k===1)for(let i=0;i<8;i++)AU.tone(d,{t:t+0.03+i*R(0.03,0.05),f:R(2200,4600),type:'sine',a:0.001,d:0.09,v:0.13});},
    // the lid comes off: a pop, a rush upward and a bright chord
    giftOpen(x){if(!on())return;const d=AU.out('sfx',{v:0.5,x,rev:0.35}),t=AU.now();AU.tone(d,{t,f:240,f2:900,gl:0.07,type:'sine',a:0.001,d:0.09,v:0.7});AU.noise(d,{t,bp:1200,f2:5200,q:1,a:0.02,d:0.35,v:0.3});[523,659,784,1047,1319,1568].forEach((f,i)=>AU.tone(d,{t:t+0.08+i*0.055,f,type:'triangle',a:0.002,d:0.4,v:0.26}));},
    crash(){if(!on())return;const d=AU.out('sfx',{v:0.75,rev:0.3}),t=AU.now();AU.tone(d,{t,f:150,f2:38,gl:0.16,type:'sine',a:0.001,d:0.4,v:0.9});AU.noise(d,{t,lp:2600,f2:200,d:0.35,v:0.7});for(let i=0;i<7;i++){const s=t+0.03+i*R(0.05,0.085),f=R(420,1600);AU.tone(d,{t:s,f,type:'square',a:0.001,d:0.09,v:0.1,bp:f*2,q:7});AU.tone(d,{t:s,f:f*2.76,type:'sine',a:0.001,d:0.25,v:0.07});}
      // a hubcap finds its way home, and one bell apologises
      for(let i=0;i<9;i++)AU.tone(d,{t:t+0.6+0.62*(1-Math.pow(0.78,i))*2,f:1150+i*22,type:'triangle',a:0.001,d:0.06,v:0.1*(1-i/11)});AU.I.glock(d,392,t+0.5,0.16);AU.I.glock(d,370,t+0.8,0.13);},
    // the toaster: the clockwork creeping, then the spring, the bell that is slightly wrong, and two slices who wake up in mid-air
    toastTick(x,k){if(!on())return;const d=AU.out('sfx',{v:0.16+0.12*k,x,rev:0.05}),t=AU.now();AU.noise(d,{t,bp:2600+900*k,q:9,d:0.014,v:0.9});AU.tone(d,{t,f:1900+500*k,type:'square',a:0.001,d:0.012,v:0.12});},
    toastPop(x){if(!on())return;const d=AU.out('sfx',{v:0.42,x,rev:0.2}),t=AU.now();AU.noise(d,{t,bp:1500,q:2,d:0.05,v:0.8});AU.tone(d,{t,f:150,f2:520,gl:0.16,type:'triangle',a:0.002,d:0.32,v:0.5,vib:24,vibd:50});
      AU.I.glock(d,1568,t+0.03,0.2);AU.I.glock(d,1512,t+0.05,0.12);[[620,0.16],[760,0.27]].forEach(([f,q],i)=>voice(d,{t:t+q,f,fm:f*1.25,f2:f*0.55,a:'a',b:'i',d:0.42,v:0.09,size:1.5,air:0.3}));},
    toastDie(x){if(!on())return;const d=AU.out('sfx',{v:0.3,x,rev:0.1}),t=AU.now();AU.noise(d,{t,bp:2400,q:1.2,d:0.03,v:0.8});AU.noise(d,{t:t+0.03,bp:3800,q:2,d:0.05,v:0.5});voice(d,{t:t+0.09,f:340,f2:210,a:'e',b:'u',d:0.13,v:0.08,size:1.45});},
    // the toaster: the clockwork creeping, then the spring, the bell that is slightly wrong, and two slices who wake up in mid-air
    toastTick(x,k){if(!on())return;const d=AU.out('sfx',{v:0.16+0.12*k,x,rev:0.05}),t=AU.now();AU.noise(d,{t,bp:2600+900*k,q:9,d:0.014,v:0.9});AU.tone(d,{t,f:1900+500*k,type:'square',a:0.001,d:0.012,v:0.12});},
    toastPop(x){if(!on())return;const d=AU.out('sfx',{v:0.42,x,rev:0.2}),t=AU.now();AU.noise(d,{t,bp:1500,q:2,d:0.05,v:0.8});AU.tone(d,{t,f:150,f2:520,gl:0.16,type:'triangle',a:0.002,d:0.32,v:0.5,vib:24,vibd:50});
      AU.I.glock(d,1568,t+0.03,0.2);AU.I.glock(d,1512,t+0.05,0.12);[[620,0.16],[760,0.27]].forEach(([f,q],i)=>voice(d,{t:t+q,f,fm:f*1.25,f2:f*0.55,a:'a',b:'i',d:0.42,v:0.09,size:1.5,air:0.3}));},
    toastDie(x){if(!on())return;const d=AU.out('sfx',{v:0.3,x,rev:0.1}),t=AU.now();AU.noise(d,{t,bp:2400,q:1.2,d:0.03,v:0.8});AU.noise(d,{t:t+0.03,bp:3800,q:2,d:0.05,v:0.5});voice(d,{t:t+0.09,f:340,f2:210,a:'e',b:'u',d:0.13,v:0.08,size:1.45});}
  };})();
/* ---------- who says what: a voice for every family, a wind-up and a launch for every way of attacking, and small noises for every kind of planet.
   Each is under a second, soft, and passes the same gate as everything else (one arrival voice at a time, one attack at a time), so they never pile up. ---------- */
SFX.wire=()=>{const R=AU.R,r=SFX.R,V=SFX.voice,I=AU.I,T=(d,o)=>AU.tone(d,o),N=(d,o)=>AU.noise(d,o),{growl}=AU.fx;
  const each=(n,f)=>{for(let i=0;i<n;i++)f(i);},pick=a=>a[Math.floor(Math.random()*a.length)];
  const wet=(d,t,v,n=3)=>each(n,i=>{const f=r(260,620);T(d,{t:t+i*r(0.03,0.07),f,f2:f*2.1,gl:0.035,type:'sine',a:0.002,d:0.05,v});});
  const tick=(d,t,v,f)=>N(d,{t,bp:f,q:8,d:0.012,v}),pop=(d,t,v,f=420)=>{T(d,{t,f,f2:f*2.6,gl:0.03,type:'sine',a:0.001,d:0.045,v});N(d,{t,hp:1500,d:0.01,v:v*0.8});};
  const whizz=(d,t,v,a,b,l)=>N(d,{t,bp:a,f2:b,q:1.6,a:l*0.35,d:l*0.65,v,lin:true});
  const rasp=(d,t,l,v,f=95)=>{T(d,{t,f,f2:f*0.72,gl:l,type:'sawtooth',a:0.01,h:l*0.6,d:l*0.4,v:v*0.7,lp:900,vib:27,vibd:f*0.35,lin:true});N(d,{t,bp:750,q:1.2,a:0.02,d:l,v:v*0.5});}; // a wet raspberry
  const squeal=(d,t,v,f,l=0.12)=>T(d,{t,f,f2:f*1.35,gl:l*0.5,type:'triangle',a:0.004,d:l,v,vib:31,vibd:f*0.05});
  const giggle=(d,t,v,f,n=4,z=1.5)=>each(n,i=>V(d,{t:t+i*0.095,f:f*(1+0.07*(i%2)-0.03*i),f2:f*0.86,a:pick(['i','e']),d:0.07,v,size:z,air:0.8}));
  const chatter=(d,t,v,n,gap=0.045)=>each(n,i=>{tick(d,t+i*gap*r(0.85,1.15),v,r(1900,2600));T(d,{t:t+i*gap,f:r(900,1200),type:'sine',a:0.001,d:0.02,v:v*0.4});});
  const hash=s=>{let n=7;for(const c of s||'x')n=(n*31+c.charCodeAt(0))%9973;return n;},nz=s=>0.86+0.3*((hash(s)%100)/100); // everyone in a family has a slightly different throat
  /* arrivals */
  const FAM=[
    [/frog|toad|newt/,(d,t,z)=>{each(2,i=>V(d,{t:t+i*0.13,f:118*z,f2:(i?210:150)*z,a:'o',b:i?'i':'e',d:0.11,v:0.13,growl:38}));V(d,{t:t+0.36,f:92*z,f2:64*z,a:'o',b:'a',d:0.24,v:0.1,growl:26,air:0.6});}],
    [/slime|cube|heartling|brainy|germy|pilly|licker|soapbar|inkblot|magmablob|voidling|sporeball/,(d,t,z)=>{wet(d,t,0.09,3);rasp(d,t+0.12,0.3,0.12,88*z);wet(d,t+0.44,0.06,2);}],
    [/mosquito|housefly|dragonfly|cricket|beetle|lanternbug|firefly|glitch/,(d,t,z)=>{T(d,{t,f:430*z,f2:620*z,gl:0.4,type:'sawtooth',a:0.08,h:0.18,d:0.2,v:0.035,bp:1500,q:2,vib:28,vibd:30,lin:true});V(d,{t:t+0.42,f:720*z,f2:520*z,a:'e',d:0.08,v:0.05,size:1.7});}],
    [/bat|moth|imp|gremlin|sprite|fiend|starborn/,(d,t,z)=>{giggle(d,t,0.07,430*z,4,1.55);squeal(d,t+0.42,0.03,1250*z,0.1);}],
    [/spider|scorpy|tick$|centipede|crab|strider|clam|starfish/,(d,t,z)=>{chatter(d,t,0.13,9,0.034);N(d,{t:t+0.32,bp:3400*z,f2:2300,q:2.5,a:0.05,d:0.2,v:0.06,lin:true});V(d,{t:t+0.4,f:230*z,f2:330*z,a:'e',b:'i',d:0.14,v:0.05,size:1.5,air:1.5});}],
    [/^rat$|mole|pangolin|hound|yeticub/,(d,t,z)=>{each(4,i=>N(d,{t:t+i*0.075,bp:1300*z,f2:i%2?900:1700,q:3,a:0.012,d:0.045,v:0.09}));V(d,{t:t+0.34,f:300*z,f2:200*z,a:'u',b:'a',d:0.24,v:0.08,growl:29});}],
    [/ghost|wraith|banshee|shade|spirit|echo|wisp|soul|aurora/,(d,t,z)=>{V(d,{t,f:210*z,fm:390*z,f2:240*z,a:'u',b:'o',d:0.5,v:0.075,size:1.15,at:0.12,air:1.2});V(d,{t:t+0.54,f:470*z,f2:390*z,a:'i',d:0.06,v:0.045,size:1.3});}], // it hiccups at the end; it is not a good ghost
    [/skull|mummy|zombie|ghoul|bonepile|coffin|crypt|lich|candle|wickling|molar|cocoony|scarecrow/,(d,t,z)=>{V(d,{t,f:130*z,fm:150*z,f2:78*z,a:'a',b:'u',d:0.46,v:0.1,growl:19,air:0.9,at:0.06});chatter(d,t+0.48,0.12,6,0.04);}],
    [/crow|vulty|gargoyle/,(d,t,z)=>each(2,i=>V(d,{t:t+i*0.21,f:330*z,f2:245*z,a:'a',b:'e',d:0.17,v:0.08,growl:47,size:1.25}))],
    [/owl|penguin|bird|phoenix/,(d,t,z)=>{V(d,{t,f:300*z,f2:290*z,a:'u',d:0.13,v:0.09});V(d,{t:t+0.2,f:300*z,fm:300*z,f2:470*z,a:'u',b:'i',d:0.24,v:0.09});}], // a question, always
    [/seal|walrus/,(d,t,z)=>each(3,i=>V(d,{t:t+i*0.15,f:235*z,f2:160*z,a:'a',b:'o',d:0.11,v:0.11,growl:33,air:0.5}))],
    [/whale|manta|orca|devourer|abyss/,(d,t,z)=>{T(d,{t,f:150*z,f2:290*z,gl:0.35,type:'sine',a:0.1,h:0.12,d:0.35,v:0.13,vib:5,vibd:9});rasp(d,t+0.42,0.24,0.07,66*z);}],
    [/piranha|angler|narwhal|fish|puffer|seahorse|octopus|shark|squid|jelly|turtle|eel|bubble/,(d,t,z)=>{wet(d,t,0.08,4);V(d,{t:t+0.2,f:105*z,fm:150*z,f2:70*z,a:'u',b:'o',d:0.3,v:0.12,growl:22});wet(d,t+0.52,0.05,2);}],
    [/snake|salamander|drake|serpent|lava|leech|worm|caterpillar|snail/,(d,t,z)=>{N(d,{t,bp:5200*z,f2:3600,q:1.6,a:0.08,d:0.3,v:0.075,lin:true});rasp(d,t+0.36,0.16,0.08,135*z);}],
    [/golem|knight|rock|oreling|monolith|stalactite|idol|hourglass|comet/,(d,t,z)=>{T(d,{t,f:310*z,type:'square',a:0.001,d:0.09,v:0.05,bp:900,q:5});T(d,{t:t+0.09,f:230*z,type:'square',a:0.001,d:0.13,v:0.05,bp:700,q:5});V(d,{t:t+0.22,f:88*z,f2:66*z,a:'n',b:'u',d:0.26,v:0.15,growl:17});}],
    [/mimic/,(d,t,z)=>{each(9,i=>N(d,{t:t+i*0.032,bp:600+i*70,q:12,d:0.018,v:0.11}));giggle(d,t+0.34,0.09,190*z,3,0.95);}],
    [/book|scroll|lex|letter|librarian|quill|rune|papercrane|pencily|scrunch|cardjack/,(d,t,z)=>{each(5,i=>N(d,{t:t+i*0.04,bp:r(2300,4200),q:1.6,a:0.004,d:0.03,v:0.08}));N(d,{t:t+0.26,bp:3000*z,f2:3900,q:1.8,a:0.03,d:0.28,v:0.1,lin:true});}], // shhh
    [/eye|gazer|horror/,(d,t,z)=>{N(d,{t,bp:520,f2:1500,q:4,a:0.02,d:0.1,v:0.16});N(d,{t:t+0.14,bp:1400,f2:480,q:4,a:0.02,d:0.1,v:0.12});V(d,{t:t+0.28,f:160*z,fm:235*z,f2:180*z,a:'u',b:'o',d:0.3,v:0.08,size:0.95});}],
    [/snow|ice|flake|icicle|shard|frost/,(d,t,z)=>{chatter(d,t,0.13,12,0.03);V(d,{t:t+0.08,f:330*z,f2:290*z,a:'u',d:0.34,v:0.055,growl:31,size:1.3});}], // it is freezing too
    [/plant|shroom|vine|fern|moss|earth|cactling|turnipy|pumpkiny|cornling/,(d,t,z)=>{V(d,{t,f:210*z,f2:330*z,a:'a',d:0.2,v:0.07,air:2,size:1.2});V(d,{t:t+0.3,f:420*z,f2:190*z,a:'i',b:'u',d:0.15,v:0.09,air:2,size:1.2});}], // a-tchoo
    [/flame|ember|fire/,(d,t,z)=>{N(d,{t,bp:700,f2:1900,q:0.9,a:0.05,d:0.2,v:0.14});each(2,i=>V(d,{t:t+0.26+i*0.14,f:200*z,f2:150*z,a:'e',d:0.07,v:0.08,growl:52,air:1.6}));}], // it coughs on its own smoke
    // toys: pressed once, and it laughs back
    [/duck|doll|topsy|jackbox|clown|balloony|buttony|yarnball|sockpup|patchbear|nutcrack|carousel/,(d,t,z)=>{T(d,{t,f:620*z,f2:1060*z,gl:0.07,type:'square',a:0.008,d:0.1,v:0.03,bp:1500,q:2});T(d,{t:t+0.16,f:900*z,f2:430*z,gl:0.2,type:'square',a:0.01,d:0.22,v:0.028,bp:1200,q:2,vib:17,vibd:30});giggle(d,t+0.42,0.05,310*z,3,1.2);}],
    // things with a plug: a relay, a word it half remembers, a loose screw
    [/bot$|cogling|alarmy|teapot|boiler|toasty|tirey|binny|fridgy|cassette|bulbhead|tvhead|cctv|phoney|arcadey|slotty|stapler|speakey|metronomy|syringey|dicey|chippy|brushy|plunger|tubby|jarhead/,(d,t,z)=>{N(d,{t,bp:1900*z,q:7,d:0.03,v:0.12});T(d,{t:t+0.05,f:420*z,type:'square',a:0.003,d:0.07,v:0.022,bp:1400,q:2});T(d,{t:t+0.13,f:560*z,f2:380*z,gl:0.1,type:'square',a:0.003,d:0.12,v:0.022,bp:1400,q:2});V(d,{t:t+0.27,f:150*z,f2:120*z,a:'e',b:'o',d:0.2,v:0.09,growl:44,size:0.95});each(3,i=>N(d,{t:t+0.5+i*0.05,bp:(2600-i*500)*z,q:10,d:0.02,v:0.07}));}],
    // food: chews, swallows, is not sorry
    [/lolly|floss|gumbear|cupcake|ginger|yolk|chili|cheese|sushi|burger|popcorn/,(d,t,z)=>{each(4,i=>N(d,{t:t+i*0.09,bp:(i%2?900:1500)*z,f2:500,q:2.4,a:0.006,d:0.05,v:0.11}));wet(d,t+0.38,0.06,2);V(d,{t:t+0.46,f:120*z,fm:150*z,f2:84*z,a:'o',b:'a',d:0.24,v:0.1,growl:24,air:0.7});}],
    [/drumling|trumpeter/,(d,t,z)=>{T(d,{t,f:300*z,f2:392*z,gl:0.05,type:'sawtooth',a:0.02,h:0.1,d:0.06,v:0.035,bp:1100,q:1.4});T(d,{t:t+0.22,f:392*z,f2:240*z,gl:0.3,type:'sawtooth',a:0.02,h:0.14,d:0.16,v:0.035,bp:900,q:1.4,vib:7,vibd:16});each(2,i=>T(d,{t:t+0.56+i*0.1,f:110*z,f2:62,gl:0.06,type:'sine',a:0.002,d:0.1,v:0.12}));}]];
  // measured levels: everything in a group ends up equally loud, voices and wind-ups well under the hits
  const LV={WU:{spit:1.72,bite:2.86,gust:3.57,spin:1.19,sneeze:2.38,roar:1.79,gaze:1.47,hurl:12,slam:1.52,butt:4,snap:12,flare:2.63,squirt:1.47,stab:4.17,cast:2.94,sing:2.94,shake:5,blink:0.98,whip:3.85,peck:1.43},
    L:{cream:1.5,tooth:2,card:2.4,sock:1.5,dice:2.4,pill:2,gum:1.2,pickle:1.6,disc:1.6,needle:2.6,note:2.2,gear:2,button:2.2,popcorn:2,web:0.97,slime:1.48,venom:1.39,ink:0.65,tear:2.5,bubble:1.08,snow:2.67,bone:2.29,feather:3.48,page:1.95,wax:2.29,thorn:1.7,spike:1.86,rock:2.05,fire:2.58,wisp:1.48,ice:2.29,coin:5,dagger:4.44,spore:1.01,laser:3.08,rune:4,key:6.4,orb:2.11},
    F:{0:1.45,1:1.05,2:4.5,3:1.18,4:2.67,5:1.5,6:1.55,7:2,8:2.37,9:0.66,10:1.67,11:0.49,12:1.5,13:1.61,14:1.29,15:2.25,16:2.65,17:2.05,18:1.55,19:0.8,20:2.65,21:2,22:2.07,23:2.1,24:1.2},
    Z:{gum:0.58,crunchy:3.18,eggs:1.35,burp:1.35,calliope:1.75,honk:1.03,laugh:2.33,heart:0.44,belly:0.7,musicbox:0.9,toy:1.67,crank:4.67,neonhum:2.8,blip:2.92,cuckoo:0.8,gear:7,needles:2.8,snip:2.06,hum:1.67,crumple:3.5,scribble:3.5,rub:2.19,twang:0.58,skitter:7,ducky:3.5,foam:1,drain:1.35,snowy:1.3,zapping:0.93,offair:2.5}},lv=(d,g,k)=>{d.gain.value*=LV[g][k]||1;};
  const v0=R.voice;R.voice=(d,t,o)=>{const id=o.id||'',i=FAM.findIndex(([re])=>re.test(id));if(i<0){v0(d,t,o);return;}lv(d,'F',i);FAM[i][1](d,t,nz(id));};
  /* the wind-up: you hear what is coming before you see the letter */
  const WU={
    spit:(d,t)=>{N(d,{t,bp:480,f2:1250,q:3,a:0.05,d:0.4,v:0.2,lin:true});V(d,{t:t+0.04,f:86,fm:104,f2:130,a:'n',b:'a',d:0.38,v:0.11,growl:33,air:1.4});},
    bite:(d,t)=>chatter(d,t,0.17,11,0.042),gust:(d,t)=>whizz(d,t,0.17,300,1500,0.5),
    spin:(d,t)=>T(d,{t,f:120,f2:560,gl:0.5,type:'triangle',a:0.05,d:0.5,v:0.09,vib:17,vibd:26}),
    sneeze:(d,t)=>each(3,i=>V(d,{t:t+i*0.17,f:230+i*48,f2:262+i*58,a:'a',d:0.1+0.03*i,v:0.075,air:2.4,size:1.15,at:0.03})),
    roar:(d,t)=>V(d,{t,f:80,f2:150,a:'u',b:'a',d:0.55,v:0.13,growl:25,air:1,at:0.2}),
    gaze:(d,t)=>{N(d,{t,bp:600,f2:1700,q:5,a:0.03,d:0.12,v:0.16});T(d,{t:t+0.08,f:330,f2:495,gl:0.5,type:'sine',a:0.1,d:0.45,v:0.055,vib:7,vibd:12});},
    hurl:(d,t)=>each(9,i=>T(d,{t:t+i*0.05,f:180+i*26,f2:196+i*26,type:'sawtooth',a:0.004,d:0.04,v:0.045,bp:700+i*60,q:6})), // rubber being stretched
    slam:(d,t)=>V(d,{t,f:98,fm:128,f2:142,a:'u',b:'e',d:0.4,v:0.14,growl:21}),
    butt:(d,t)=>each(3,i=>N(d,{t:t+i*0.15,bp:900,f2:420,q:1.4,a:0.02,d:0.09,v:0.18})),
    snap:(d,t)=>each(12,i=>N(d,{t:t+i*(0.045-0.0014*i),bp:420+i*55,q:13,d:0.02,v:0.15})),
    flare:(d,t)=>{each(3,i=>{tick(d,t+i*0.13,0.3,4300);tick(d,t+i*0.13+0.02,0.16,2600);});N(d,{t:t+0.38,bp:600,f2:1900,q:0.8,a:0.05,d:0.2,v:0.18});}, // a lighter that needs three tries
    squirt:(d,t)=>each(5,i=>{const f=150+i*42;T(d,{t:t+i*0.09,f,f2:f*2,gl:0.05,type:'sine',a:0.003,d:0.07,v:0.13});}),
    stab:(d,t)=>each(2,i=>{N(d,{t:t+i*0.2,bp:3100,f2:6200,q:6,a:0.06,d:0.09,v:0.12,lin:true});T(d,{t:t+i*0.2+0.05,f:3400,f2:3900,type:'sine',a:0.004,d:0.1,v:0.018});}),
    cast:(d,t)=>each(6,i=>V(d,{t:t+i*0.085,f:pick([118,132,140,105]),a:pick(['a','o','u','e']),b:pick(['i','n','u']),d:0.075,v:0.085,size:1.05})), // reading the small print very fast
    sing:(d,t)=>[523,659,622].forEach((f,i)=>V(d,{t:t+i*0.16,f:f*r(0.96,1.03),a:'a',d:i===2?0.24:0.14,v:0.055,size:1.25})),
    shake:(d,t)=>each(12,i=>tick(d,t+i*0.04,0.12+0.012*i,r(1400,3000))),blink:(d,t)=>{N(d,{t,hp:2200,a:0.4,d:0.02,v:0.1,lin:true});pop(d,t+0.42,0.12,900);},
    whip:(d,t)=>each(3,i=>whizz(d,t+i*0.15,0.13,700,2300+i*500,0.12)),peck:(d,t)=>each(4,i=>T(d,{t:t+i*(0.13-0.02*i),f:760,f2:520,type:'triangle',a:0.001,d:0.03,v:0.14}))};
  const w0=R.windup;R.windup=(d,t,o)=>{const M=!o.id&&o.mid&&typeof MS_MOTION==='object'&&MS_MOTION[o.mid],f=M&&WU[M.k];if(f){lv(d,'WU',M.k);f(d,t);}else w0(d,t,o);};
  /* the launch: the thing that leaves the monster decides the noise */
  const ptoo=(d,t,v,f=520)=>{N(d,{t,bp:1700,f2:700,q:1.1,a:0.002,d:0.05,v:v*1.5});T(d,{t,f,f2:f*0.33,gl:0.06,type:'sine',a:0.001,d:0.1,v});V(d,{t:t+0.01,f:210,f2:120,a:'u',d:0.08,v:v*0.4,air:1.5});};
  const L={
    web:(d,t)=>{ptoo(d,t,0.24);each(7,i=>T(d,{t:t+0.07+i*0.03,f:900-i*85,f2:760-i*85,type:'sawtooth',a:0.002,d:0.03,v:0.035,bp:1600,q:5}));wet(d,t+0.3,0.05,2);}, // hkk... ptoo, and the string unrolls
    slime:(d,t)=>{rasp(d,t,0.17,0.15,120);wet(d,t+0.16,0.1,3);},venom:(d,t)=>{ptoo(d,t,0.2,680);N(d,{t:t+0.09,hp:4200,a:0.03,d:0.28,v:0.06,lin:true});},
    ink:(d,t)=>{T(d,{t,f:120,f2:70,gl:0.12,type:'sine',a:0.003,d:0.2,v:0.32});N(d,{t,lp:1200,f2:300,d:0.2,v:0.3});wet(d,t+0.12,0.09,3);},
    tear:(d,t)=>{T(d,{t,f:760,f2:1500,gl:0.05,type:'sine',a:0.002,d:0.08,v:0.12});V(d,{t:t+0.07,f:390,f2:260,a:'u',b:'a',d:0.24,v:0.05,size:1.3,air:0.8});}, // a small sob each
    bubble:(d,t)=>{T(d,{t,f:210,f2:560,gl:0.14,type:'sine',a:0.01,d:0.17,v:0.2});pop(d,t+0.17,0.09,640);},
    cream:(d,t)=>{ptoo(d,t,0.14,300);wet(d,t+0.06,0.12,3);V(d,{t:t+0.2,f:480,f2:620,a:'i',b:'e',d:0.09,v:0.04,size:1.4});}, // hihi
    tooth:(d,t)=>{V(d,{t,f:310,f2:180,a:'a',b:'u',d:0.14,v:0.08,size:1.15,air:0.8});T(d,{t:t+0.1,f:1350,type:'triangle',a:0.001,d:0.05,v:0.14});T(d,{t:t+0.17,f:1120,type:'triangle',a:0.001,d:0.05,v:0.1});}, // ow. tik tik
    card:(d,t)=>{whizz(d,t,0.15,1500,4600,0.1);tick(d,t+0.02,0.25,3600);tick(d,t+0.06,0.14,3000);},
    dice:(d,t)=>each(4,i=>T(d,{t:t+i*0.045,f:[1500,1150,1320,900][i]*r(0.95,1.05),type:'triangle',a:0.001,d:0.03,v:0.13})),
    pill:(d,t)=>{each(6,i=>tick(d,t+i*0.028,0.16,r(2200,3600)));V(d,{t:t+0.17,f:190,f2:150,a:'a',d:0.16,v:0.07,air:1});}, // say aaa
    gum:(d,t)=>{T(d,{t,f:240,f2:700,gl:0.16,type:'sine',a:0.01,d:0.18,v:0.18});pop(d,t+0.18,0.14,900);wet(d,t+0.22,0.06,2);},
    pickle:(d,t)=>{wet(d,t,0.1,2);each(2,i=>N(d,{t:t+0.08+i*0.07,bp:1500-i*500,q:2.2,a:0.004,d:0.05,v:0.16}));},
    disc:(d,t)=>{N(d,{t,bp:700,f2:2600,q:4,a:0.03,d:0.09,v:0.2,lin:true});N(d,{t:t+0.11,bp:2600,f2:600,q:4,a:0.02,d:0.1,v:0.2,lin:true});}, // wikka
    needle:(d,t)=>{T(d,{t,f:2600,f2:3300,type:'sine',a:0.002,d:0.16,v:0.04});whizz(d,t,0.12,2200,5200,0.12);V(d,{t:t+0.1,f:520,f2:640,a:'i',d:0.07,v:0.05,size:1.4});},
    note:(d,t)=>{const f=pick([262,294,330,349]);T(d,{t,f,f2:f*0.92,gl:0.2,type:'sawtooth',a:0.01,d:0.22,v:0.05,bp:1000,q:1.3,vib:7,vibd:9});}, // the right note, for somebody else
    gear:(d,t)=>{each(5,i=>N(d,{t:t+i*0.03,bp:1900+i*160,q:9,d:0.016,v:0.2}));T(d,{t:t+0.15,f:720,type:'triangle',a:0.001,d:0.14,v:0.1});},
    button:(d,t)=>{tick(d,t,0.3,2100);T(d,{t:t+0.02,f:330,f2:620,gl:0.08,type:'triangle',a:0.002,d:0.12,v:0.12});},
    popcorn:(d,t)=>each(4,i=>pop(d,t+i*0.05+r(0,0.02),0.13,r(500,1100))),
    sock:(d,t)=>{wet(d,t,0.12,2);T(d,{t:t+0.04,f:260,f2:520,gl:0.1,type:'triangle',a:0.004,d:0.13,v:0.12});},
    snow:(d,t)=>{N(d,{t,bp:1800,f2:900,q:0.9,d:0.1,v:0.24});V(d,{t:t+0.05,f:330,f2:480,a:'e',b:'i',d:0.1,v:0.045,size:1.4});},
    bone:(d,t)=>[1180,880,990].forEach((f,i)=>T(d,{t:t+i*0.055,f:f*r(0.96,1.04),type:'triangle',a:0.001,d:0.05,v:0.14})),
    feather:(d,t)=>{whizz(d,t,0.18,900,3200,0.16);V(d,{t:t+0.02,f:520,f2:330,a:'a',d:0.08,v:0.05,size:1.4});}, // ow, that was attached
    page:(d,t)=>{N(d,{t,bp:2200,f2:5200,q:1,a:0.05,d:0.13,v:0.22,lin:true});tick(d,t+0.17,0.2,3300);},
    wax:(d,t)=>{ptoo(d,t,0.12,380);N(d,{t:t+0.06,hp:3500,d:0.16,v:0.07});},
    thorn:(d,t)=>{T(d,{t,f:240,f2:210,type:'triangle',a:0.001,d:0.22,v:0.16,vib:38,vibd:34});whizz(d,t,0.1,1800,4200,0.1);}, // twang
    spike:(d,t)=>{T(d,{t,f:310,f2:270,type:'triangle',a:0.001,d:0.2,v:0.15,vib:44,vibd:40});tick(d,t,0.3,3800);},
    rock:(d,t)=>{V(d,{t,f:140,f2:96,a:'u',b:'o',d:0.12,v:0.13,growl:24});N(d,{t:t+0.04,lp:900,d:0.12,v:0.3,kind:'brown'});},
    fire:(d,t)=>{V(d,{t,f:112,f2:70,a:'o',b:'a',d:0.2,v:0.12,growl:27});N(d,{t:t+0.05,bp:500,f2:1700,q:0.8,a:0.03,d:0.24,v:0.26,kind:'pink'});}, // a burp that caught fire
    wisp:(d,t)=>V(d,{t,f:250,fm:520,f2:310,a:'u',b:'o',d:0.3,v:0.075,size:1.2,air:1.4}),
    ice:(d,t)=>{[2100,2800,3500].forEach((f,i)=>T(d,{t:t+i*0.028,f,type:'sine',a:0.001,d:0.09,v:0.045}));N(d,{t,hp:3800,d:0.06,v:0.1});},
    coin:(d,t)=>{T(d,{t,f:1980,type:'square',a:0.001,d:0.04,v:0.03});T(d,{t:t+0.05,f:2640,type:'square',a:0.001,d:0.16,v:0.03});V(d,{t:t+0.12,f:230,f2:150,a:'a',b:'o',d:0.16,v:0.06});}, // it did not want to pay
    dagger:(d,t)=>{N(d,{t,bp:3600,f2:6800,q:5,a:0.02,d:0.12,v:0.14,lin:true});whizz(d,t+0.04,0.14,1200,3000,0.13);},
    spore:(d,t)=>{V(d,{t,f:460,f2:170,a:'i',b:'u',d:0.14,v:0.12,air:2.6,size:1.2});N(d,{t:t+0.03,lp:1500,a:0.01,d:0.24,v:0.2,kind:'pink'});}, // tchoo
    laser:(d,t)=>{T(d,{t,f:1500,f2:260,gl:0.17,type:'square',a:0.001,d:0.18,v:0.05,lp:3000});T(d,{t,f:1520,f2:250,gl:0.19,type:'sawtooth',a:0.001,d:0.18,v:0.03,lp:3000});},
    rune:(d,t)=>[0,6,1].forEach((n,i)=>T(d,{t:t+i*0.05,f:587*Math.pow(2,n/12),type:'triangle',a:0.002,d:0.13,v:0.07})),
    key:(d,t)=>{tick(d,t,0.35,2600);tick(d,t+0.06,0.22,1900);},orb:(d,t)=>T(d,{t,f:330,f2:660,gl:0.1,type:'triangle',a:0.004,d:0.16,v:0.13})};
  const s0=R.spell;R.spell=(d,t,o)=>{const f=L[o.look];if(f){lv(d,'L',o.look);f(d,t);}else if(s0)s0(d,t,o);};
  /* planet noises */
  const sour=(d,t,a,g,v,ty='triangle')=>a.forEach((n,i)=>{if(n!=null)T(d,{t:t+i*g,f:440*Math.pow(2,n/12)*r(0.985,1.012),type:ty,a:0.01,d:g*1.3,v,vib:5.5,vibd:7});});
  const Z={
    gum:(d,t)=>{T(d,{t,f:190,f2:430,gl:0.7,type:'sine',a:0.1,h:0.4,d:0.2,v:0.07});pop(d,t+0.74,0.16,330);squeal(d,t+0.86,0.03,900,0.14);},
    crunchy:(d,t)=>{each(3,k=>each(5,i=>tick(d,t+k*0.28+i*0.017,0.14,r(1500,3200))));V(d,{t:t+0.9,f:190,f2:160,a:'n',d:0.3,v:0.05});}, // somebody is eating something, mmm
    eggs:(d,t)=>{N(d,{t,hp:3600,a:0.2,d:0.9,v:0.05,lin:true});each(8,()=>tick(d,t+r(0,1),0.1,r(2500,5000)));},
    burp:(d,t)=>{V(d,{t,f:104,fm:124,f2:66,a:'o',b:'a',d:0.5,v:0.12,growl:24});V(d,{t:t+0.66,f:300,f2:240,a:'u',d:0.09,v:0.03,size:1.3});}, // and a small apology
    calliope:(d,t)=>sour(d,t,[3,0,-4,0,3,null,4,3],0.17,0.035,'square'),
    honk:(d,t)=>each(2,i=>V(d,{t:t+i*0.24,f:i?262:312,f2:i?215:290,a:'a',b:'o',d:0.16,v:0.1,size:1.1,growl:61})),
    laugh:(d,t)=>each(6,i=>V(d,{t:t+i*0.15,f:235-i*17,f2:200-i*17,a:'a',d:0.1,v:0.06,air:1})),
    heart:(d,t)=>each(2,k=>each(2,i=>T(d,{t:t+k*0.95+i*0.23,f:i?58:70,f2:40,gl:0.08,type:'sine',a:0.004,d:0.17,v:0.32}))),
    belly:(d,t)=>{T(d,{t,f:92,f2:150,gl:0.4,type:'sawtooth',a:0.08,h:0.2,d:0.4,v:0.1,lp:420,vib:13,vibd:34,lin:true});wet(d,t+0.5,0.07,4);},
    musicbox:(d,t)=>[12,8,5,8,11,null,6].forEach((n,i)=>{if(n!=null)I.musicbox(d,523*Math.pow(2,(n-5)/12)*(i>4?0.965:1),t+i*(0.17+0.022*i),0.06);}), // it winds down on a wrong note
    toy:(d,t)=>each(2,i=>T(d,{t:t+i*0.19,f:i?1150:760,f2:i?700:1240,gl:0.09,type:'triangle',a:0.006,d:0.13,v:0.07})),
    crank:(d,t)=>each(9,i=>tick(d,t+i*0.08,0.16,i%2?1500:2100)),
    neonhum:(d,t)=>each(4,i=>T(d,{t:t+[0,0.09,0.31,0.38][i],f:120,type:'sawtooth',a:0.002,h:[0.03,0.13,0.02,0.6][i],d:0.03,v:0.07,bp:1900,q:1.4})),
    blip:(d,t)=>sour(d,t,[7,3,10,-2],0.075,0.028,'square'),
    cuckoo:(d,t)=>{tick(d,t,0.25,1700);each(2,k=>{T(d,{t:t+0.1+k*0.52,f:660,f2:655,type:'sine',a:0.02,d:0.17,v:0.09});T(d,{t:t+0.33+k*0.52,f:k?497:523,f2:k?440:520,type:'sine',a:0.02,d:0.22,v:0.09});});}, // the second one is tired
    gear:(d,t)=>each(6,i=>{tick(d,t+i*0.13,0.2,i%2?900:1250);T(d,{t:t+i*0.13,f:i%2?240:300,type:'square',a:0.001,d:0.04,v:0.03,bp:900,q:6});}),
    needles:(d,t)=>each(8,i=>T(d,{t:t+i*0.11*r(0.9,1.1),f:i%2?2900:2350,type:'sine',a:0.001,d:0.03,v:0.05})),
    snip:(d,t)=>{each(2,i=>N(d,{t:t+i*0.27,bp:3200,f2:5400,q:4,a:0.07,d:0.03,v:0.15,lin:true}));squeal(d,t+0.66,0.028,820,0.2);},
    hum:(d,t)=>[0,3,2,-1].forEach((n,i)=>V(d,{t:t+i*0.3,f:165*Math.pow(2,n/12),a:'n',b:'u',d:0.28,v:0.055})),
    crumple:(d,t)=>each(16,()=>N(d,{t:t+r(0,0.7),bp:r(1800,5200),q:3,d:r(0.01,0.04),v:0.1})),
    scribble:(d,t)=>each(9,i=>N(d,{t:t+i*0.085,bp:i%2?2700:3500,q:3,a:0.02,d:0.05,v:0.085})),
    rub:(d,t)=>each(3,i=>T(d,{t:t+i*0.17,f:620,f2:i%2?860:480,gl:0.12,type:'triangle',a:0.02,d:0.13,v:0.045,vib:42,vibd:30})),
    twang:(d,t)=>T(d,{t,f:138,f2:130,type:'triangle',a:0.002,d:1.1,v:0.12,vib:7,vibd:5}),
    skitter:(d,t)=>each(22,i=>tick(d,t+i*0.028+(i>13?0.35:0),0.09,r(2600,4600))), // it stopped. it started again
    ducky:(d,t)=>{T(d,{t,f:640,f2:1080,gl:0.06,type:'square',a:0.008,d:0.1,v:0.03,bp:1500,q:2});T(d,{t:t+0.17,f:930,f2:430,gl:0.24,type:'square',a:0.01,d:0.28,v:0.028,bp:1200,q:2,vib:19,vibd:28});},
    foam:(d,t)=>each(7,()=>pop(d,t+r(0,0.9),r(0.03,0.07),r(500,1100))),
    drain:(d,t)=>each(9,i=>{const f=260-i*17;T(d,{t:t+i*0.1,f,f2:f*1.9,gl:0.06,type:'sine',a:0.004,d:0.08,v:0.09});}),
    snowy:(d,t)=>N(d,{t,hp:2600,a:0.01,h:0.3,d:0.12,v:0.05}),
    zapping:(d,t)=>each(4,i=>{const q=t+i*0.24;N(d,{t:q,hp:2400,d:0.04,v:0.12});if(i===1)V(d,{t:q+0.05,f:170,a:'a',b:'e',d:0.15,v:0.05,size:1.1});else if(i===3)giggle(d,q+0.05,0.03,260,3,1.2);else T(d,{t:q+0.05,f:i?740:520,type:'square',a:0.004,d:0.14,v:0.02});}), // channel surfing
    offair:(d,t)=>T(d,{t,f:1000,f2:985,type:'sine',a:0.01,h:0.55,d:0.03,v:0.02})};
  for(const k in Z)R['w_'+k]=(d,t,o)=>{lv(d,'Z',k);Z[k](d,t,o);};
  SFX.WU=WU;SFX.L=L;SFX.Z=Z;SFX.FAM=FAM;};
// what each kind of planet mutters to itself: [noise, shortest wait, longest wait, distance, echo]
SFX.EV={candy:[['gum',7,15,0.5,0.3],['crunchy',14,26,0.6,0.3]],food:[['eggs',5,11,0.5,0.1],['burp',14,28,0.6,0.4]],fair:[['calliope',12,22,0.7,0.6],['honk',11,22,0.6,0.4],['laugh',18,34,0.7,0.7]],
  flesh:[['heart',4,8,0.4,0.2],['belly',9,18,0.5,0.3]],toys:[['musicbox',13,25,0.6,0.5],['toy',8,17,0.5,0.3],['crank',12,22,0.5,0.2]],neon:[['neonhum',5,11,0.5,0.3],['blip',8,17,0.6,0.5]],
  gears:[['gear',4,9,0.5,0.3],['cuckoo',15,28,0.6,0.5]],yarn:[['needles',5,11,0.5,0.2],['snip',12,22,0.5,0.3],['hum',16,30,0.6,0.5]],paper:[['crumple',7,14,0.5,0.2],['scribble',6,13,0.5,0.2],['rub',12,22,0.5,0.3]],
  web:[['skitter',7,14,0.5,0.4],['twang',9,18,0.5,0.6],['whisper',14,26,0.6,0.7]],soap:[['foam',4,9,0.5,0.3],['ducky',10,20,0.5,0.3],['drain',14,26,0.6,0.5]],screens:[['snowy',5,11,0.6,0.2],['zapping',10,20,0.5,0.3],['offair',18,34,0.7,0.4]],
  clinic:[['heart',5,11,0.6,0.4],['drain',12,24,0.6,0.5],['snip',14,28,0.6,0.5]],casino:[['blip',5,11,0.5,0.3],['crank',10,20,0.5,0.3],['laugh',16,30,0.7,0.6]],desert:[['skitter',7,15,0.6,0.4],['twang',9,18,0.6,0.7],['whisper',14,28,0.7,0.7]],
  harvest:[['whisper',10,20,0.6,0.6],['honk',14,28,0.7,0.6],['hum',12,24,0.6,0.5]],junk:[['gear',6,13,0.5,0.4],['zapping',14,28,0.6,0.3],['toy',10,20,0.6,0.3]],concert:[['neonhum',5,12,0.5,0.4],['laugh',14,28,0.7,0.7],['offair',18,34,0.7,0.5]]};
