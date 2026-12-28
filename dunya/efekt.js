/* ================= SOUND, the funny pass: the effects are played by the same crooked band as the music, in its key and out of the same
   recordings. A hit keeps its weight; on top of it sits one small joke, a different one each time. Quiet, short, never two at once. ================= */
(()=>{
const R=AU.R,{tone,noise,rnd,I}=AU,T=(d,o)=>tone(d,o),N=(d,o)=>noise(d,o),V=(d,o)=>SFX.voice(d,o),{thump}=AU.fx;
// one note or knock from the band: n who, m midi note (skins: how far up or down)
const B=(d,n,m,t,v,l=0.3,o)=>{const q=CALGI.I[n];MUS.note(n,q.p?60:m,t,v*q.g,l,Object.assign({dst:d},q.p?{tr:m||0}:null,o));};
const key=i=>MUS.keyAt(i),low=(m,lo)=>{while(m<lo)m+=12;while(m>=lo+12)m-=12;return m;},root=lo=>low(MUS.F.root+MUS.chord.r,lo),seq=(L,f)=>L.forEach(f);
// never the same joke twice running
const bag={};const draw=(k,L)=>{let b=bag[k];if(!b||!b.length){const last=b&&b.last;b=bag[k]=L.map((_,i)=>i).sort(()=>Math.random()-0.5);if(b.length>1&&b[b.length-1]===last)b.unshift(b.pop());}const i=b.pop();b.last=i;return L[i];};
/* ---------- typing ---------- */
R.key=(d,t,o)=>{B(d,o.i%2?'tick':'teeth',Math.min(9,(o.i||0)*0.9)-2,t,0.26);T(d,{t,f:170+12*Math.min(12,o.i||0),f2:120,gl:0.04,type:'sine',a:0.001,d:0.05,v:0.07});};
R.lock=(d,t)=>{B(d,'tock',4,t,0.14);};
R.vulCry=(d,t)=>{for(let k=0;k<2;k++)V(d,{t:t+k*0.17,f:520,fm:610,f2:330,a:'a',b:'e',d:0.17,v:0.09,growl:52,size:0.85});N(d,{t:t+0.1,bp:500,f2:1600,q:1.2,a:0.2,d:0.3,v:0.1});};
R.vulGulp=(d,t)=>{B(d,'slapper',-3,t,0.34);B(d,'glug',-4,t+0.12,0.4);B(d,'glug',-8,t+0.3,0.42);B(d,'burp',rnd(-3,1),t+0.62,0.3);for(let k=0;k<4;k++)N(d,{t:t+0.2+k*0.14,lp:520,f2:180,a:0.03,d:0.1,v:0.12});};
/* ---------- the kill: weight first, then whatever fell out of it ---------- */
const JOKE=[(d,t)=>B(d,'pop',rnd(-3,3),t+0.03,0.5),(d,t)=>B(d,'boing',rnd(1,6),t+0.03,0.26),(d,t)=>B(d,'squeak',rnd(-2,5),t+0.03,0.24),(d,t)=>{B(d,'glug',rnd(-2,3),t+0.02,0.36);B(d,'drop',rnd(-2,4),t+0.11,0.24);},
  (d,t)=>{seq([0,0.05,0.09,0.12],(q,i)=>B(d,'bones',root(74)-i*3,t+0.03+q,0.3-i*0.04,0.1));},(d,t)=>B(d,'cuica',rnd(-2,4),t+0.02,0.3),(d,t)=>{B(d,'teeth',0,t+0.03,0.4);B(d,'teeth',-4,t+0.1,0.3);B(d,'teeth',-8,t+0.16,0.2);},
  (d,t)=>B(d,'burp',rnd(1,6),t+0.03,0.26),(d,t)=>B(d,'spoons',rnd(-3,2),t+0.02,0.4),(d,t)=>B(d,'bassoon',root(45),t+0.02,0.3,0.12,{to:-7}),(d,t)=>B(d,'clav',root(55),t+0.02,0.3,0.12,{to:5}),(d,t)=>B(d,'scratch',rnd(-2,4),t+0.02,0.3)];
R.score=(d,t,o)=>{if(o.boss){thump(d,t,0.9,40);N(d,{t,lp:3000,f2:120,d:0.8,v:0.5,kind:'brown'});B(d,'taiko',0,t,0.8);B(d,'crash',-3,t,0.6);return;}
  T(d,{t,f:175,f2:50,gl:0.08,type:'sine',a:0.001,d:0.14,v:0.46});N(d,{t,bp:1700,q:0.7,d:0.03,v:0.26});draw('kill',JOKE)(d,t);};
/* ---------- the hero ---------- */
R.hurt=(d,t)=>{T(d,{t,f:130,f2:42,gl:0.11,type:'sine',a:0.001,d:0.3,v:0.75});N(d,{t,lp:2200,f2:300,d:0.13,v:0.4});B(d,'slapper',rnd(-2,2),t+0.02,0.3);draw('ow',[()=>V(d,{t:t+0.03,f:250,f2:120,a:'a',b:'u',d:0.24,v:0.13,air:0.9,size:1.12}),()=>V(d,{t:t+0.03,f:190,fm:320,f2:200,a:'o',b:'a',d:0.22,v:0.12,growl:24,size:1.1}),()=>V(d,{t:t+0.03,f:420,f2:210,a:'i',b:'a',d:0.2,v:0.1,size:1.2}),()=>{V(d,{t:t+0.03,f:180,f2:140,a:'u',d:0.09,v:0.13,air:1.4});V(d,{t:t+0.15,f:230,f2:150,a:'a',d:0.14,v:0.1});}])();};
R.death=(d,t)=>{T(d,{t,f:110,f2:34,gl:0.6,type:'sine',a:0.002,d:0.9,v:0.6});N(d,{t,lp:1400,f2:90,d:0.6,v:0.3,kind:'brown'});V(d,{t:t+0.08,f:300,fm:340,f2:70,a:'a',b:'o',d:0.72,v:0.12,air:1,size:1.1});B(d,'thud',-3,t+0.84,0.6);seq([0.9,0.97,1.06,1.2,1.38],(q,i)=>B(d,'teeth',-i*2,t+q,0.36-i*0.05));};
R.lastHeart=(d,t)=>{B(d,'heart',0,t,0.7);B(d,'saw',root(64),t+0.1,0.24,0.5,{to:-1});};
R.heal=(d,t)=>{B(d,'glug',-1,t,0.34);B(d,'glug',1,t+0.12,0.34);B(d,'glug',4,t+0.24,0.34);seq([0,1,2,3],(q,i)=>B(d,'glock',root(72)+[0,4,7,12][i],t+0.4+i*0.06,0.2,0.5));V(d,{t:t+0.42,f:165,fm:200,f2:130,a:'a',b:'o',d:0.36,v:0.07,air:1.5});};
R.floorHeart=(d,t)=>{B(d,'heart',2,t,0.6);B(d,'glock',root(76),t+0.42,0.2,0.6);};
R.shieldAbsorb=(d,t)=>{B(d,'cowbell',5,t,0.4);B(d,'boing',7,t+0.01,0.22);};
R.shieldBreak=(d,t)=>{thump(d,t,0.3,85);seq([0,0.03,0.07,0.12,0.2,0.3,0.44],(q,i)=>B(d,'tri',rnd(-6,4),t+q,0.3-i*0.03));B(d,'crash',5,t,0.34);B(d,'bone',root(50),t+0.24,0.26,0.4,{to:-5});};
R.shieldGain=(d,t)=>{B(d,'cowbell',0,t,0.3);seq([0,2,4],(q,i)=>B(d,'vibes',key(q),t+0.05+i*0.07,0.26,0.7));};
/* ---------- the combo climbs a ladder; breaking it falls down the same ladder ---------- */
R.comboUp=(d,t,o)=>{const n=Math.min(6,Math.floor((o.n||10)/10)),L=[0,1,2,3,4,5,6].slice(0,n+1);L.forEach((q,i)=>B(d,'brass',low(key(q),58)+(q>2?12:0),t+i*0.06,0.26,i===L.length-1?0.34:0.06));B(d,'crash',3,t+L.length*0.06-0.06,0.2+n*0.03);if(n>=5)B(d,'hey',0,t+L.length*0.06-0.04,0.5);else if(n>=3)B(d,'clap',0,t+L.length*0.06-0.06,0.36);};
R.comboBreak=(d,t)=>{B(d,'whistle',root(76),t,0.3,0.46,{to:-20});B(d,'tuba',root(33)+1,t+0.46,0.44,0.18,{to:-2});B(d,'spoons',-3,t+0.52,0.26);};
R.wrathHit=(d,t)=>{thump(d,t,0.26,55);B(d,'monk',root(45)+1,t,0.22,0.3,{to:-1});};
R.denied=(d,t)=>{B(d,'bassoon',root(43)+1,t,0.36,0.08);B(d,'bassoon',root(43),t+0.12,0.36,0.14,{to:-2});};
R.ready=(d,t,o)=>B(d,'marimba',key(o.i||0),t,0.34,0.4);
R.powerup=(d,t)=>{seq([0,1,2,3,4,5],q=>B(d,'chip',low(root(64),64)+[0,4,7,12,16,19][q],t+q*0.05,0.24,0.08));B(d,'pop',4,t+0.32,0.4);};
R.mote=(d,t)=>B(d,'glock',root(76)+Math.floor(rnd(0,5))*2,t,0.24,0.4);
/* ---------- skills keep their size, and get a player each ---------- */
const plus=(n,f)=>{const o=R[n];R[n]=(d,t,x)=>{if(o)o(d,t,x);f(d,t,x);};};
plus('nova',(d,t)=>{seq([0,1,2,3,4,5,6],(q,i)=>B(d,'glock',root(88)-[0,2,3,5,7,8,11][i],t+0.05+i*0.055,0.26-i*0.02,0.6));seq([0.52,0.58,0.64,0.7,0.76],q=>B(d,'teeth',rnd(-1,2),t+q,0.3));});
plus('novaEnd',(d,t)=>B(d,'boing',4,t+0.05,0.24));
plus('execChip',(d,t)=>B(d,'chip',root(76),t,0.24,0.1,{to:12}));
plus('execDrop',(d,t)=>B(d,'whistle',root(86),t,0.34,0.4,{to:-24}));
plus('execBlast',(d,t)=>{B(d,'taiko',-3,t,0.8);B(d,'crash',-2,t,0.5);seq([0.34,0.5,0.62,0.71],(q,i)=>B(d,'spoons',-i*2,t+q,0.3-i*0.05));});
plus('purge',(d,t)=>{const r=root(55);seq([0,4,7,12],n=>B(d,'ooh',r+n,t+0.04,0.13,1.2));B(d,'tubular',r+12,t+0.04,0.36,1.6);seq([12,16,19,24],(n,i)=>B(d,'glock',r+12+n,t+0.2+i*0.07,0.2,0.6));});
plus('meteorCast',(d,t)=>{B(d,'bone',root(57),t,0.34,0.6,{from:-12,gl:0.55});});
plus('meteorImpact',(d,t)=>{B(d,'taiko',-5,t,0.9);B(d,'crash',-4,t,0.6);B(d,'boing',-5,t+0.5,0.26);});
plus('quakeCast',(d,t)=>seq([0,0.1,0.18,0.25],(q,i)=>B(d,'tuba',root(33)+i,t+q,0.44,0.07)));
plus('quakeSlam',(d,t)=>{B(d,'taiko',-2,t,0.9);B(d,'slapper',-5,t+0.05,0.4);B(d,'hoh',-2,t+0.02,0.4);});
plus('stormCast',(d,t)=>{const r=root(50);for(const n of [0,3,6,9,12])B(d,'pipe',r+n,t+0.12,0.26,0.7);B(d,'zap',3,t+0.1,0.3);});
// the sky answers when the hammer has been caught, together with the bolt
{const o=R.stormCast;R.stormCast=(d,t)=>o(d,t+0.28);}
plus('hammerCatch',(d,t)=>B(d,'anvil',-3,t,0.5));
// the hammer meets a head: never twice the same head
{let k=0;R.hammerBonk=(d,t)=>{k=(k+1+Math.floor(rnd(0,2)))%4;B(d,'anvil',[-1,4,2,7][k],t,0.26);B(d,'thud',-2,t,0.4);if(k%2)B(d,'boing',k-2,t+0.05,0.16);};}
R.wardenSummon=(o=>(d,t,x)=>{o(d,t,x);B(d,'chain',-4,t+0.1,0.6);B(d,'hoh',-4,t+0.5,0.6);B(d,'whistle',root(74)+7,t+1.1,0.26,0.24);B(d,'whistle',root(74)+3,t+1.36,0.26,0.7);})(R.wardenSummon);
/* ---------- buttons: the menus are strung with bones too ---------- */
let hov=0;R.uiHover=(d,t)=>{hov=(hov+1+Math.floor(rnd(0,2)))%5;B(d,'bones',key(hov),t,0.17,0.12);};
R.uiClick=(d,t)=>{draw('click',[()=>{B(d,'pop',0,t,0.42);},()=>{B(d,'teeth',2,t,0.4);B(d,'drop',2,t+0.03,0.2);},()=>{B(d,'cuica',5,t,0.24);},()=>{B(d,'wood',2,t,0.32);B(d,'pop',4,t+0.05,0.26);}])();B(d,'thud',5,t,0.22);};
R.cardHover=(d,t)=>{hov=(hov+1)%4;B(d,'vibes',key(hov+1),t,0.2,0.4);};R.flagHover=(d,t)=>{hov=(hov+1)%6;B(d,'toy',key(hov),t,0.16,0.2);};
R.flagPick=(d,t)=>{B(d,'pop',2,t,0.36);seq([0,2,4],(q,i)=>B(d,'toy',key(q),t+0.04+i*0.06,0.24,0.3));};
R.chip=(d,t)=>{B(d,'wood2',0,t,0.26);B(d,'bones',key(2),t+0.03,0.22,0.12);};
R.stepFwd=(d,t)=>seq([0,1,2,4],(q,i)=>B(d,'pizz',key(q)-12,t+i*0.05,0.4,0.2));R.stepBack=(d,t)=>seq([4,2,0],(q,i)=>B(d,'pizz',key(q)-12,t+i*0.05,0.4,0.2));
R.mode_classic=(d,t)=>{B(d,'brass',root(57),t,0.32,0.08);B(d,'brass',root(57)+7,t+0.1,0.32,0.24);B(d,'snare',0,t+0.1,0.24);};
R.mode_learn=(d,t)=>seq([0,4,7,12],(n,i)=>B(d,'toy',root(60)+n,t+i*0.06,0.3,0.3));R.mode_pack=(d,t)=>seq([0,3,7,10],(n,i)=>B(d,'marimba',root(57)+n,t+i*0.06,0.38,0.3));
R.mode_text=(d,t)=>{seq([0,0.06,0.11,0.19],q=>B(d,'key',rnd(-1,1),t+q,0.36));B(d,'bell',0,t+0.28,0.24);};
R.uiPauseIn=(d,t)=>{MUS.tape(0.3);B(d,'scratch',-6,t,0.34);B(d,'thud',2,t+0.16,0.4);};R.uiPauseOut=(d,t)=>{B(d,'scratch',4,t,0.3);B(d,'pop',3,t+0.12,0.34);};
R.start=R.replay=(d,t)=>{B(d,'crash',2,t,0.26);seq([0,1,2,3],(q,i)=>B(d,'snare',i*0.7,t+i*0.07,0.2+i*0.05));};
R.toMenu=(d,t)=>B(d,'boing',2,t,0.2);R.welcome=(d,t)=>seq([0,3,7,12],(n,i)=>B(d,'mbox',69+n,t+i*0.09,0.26,0.8));
R.record=R.overNote=()=>{}; // the band plays those moments itself
R.upgradeOpen=(d,t)=>{B(d,'bell',-3,t,0.34);B(d,'guiro',-4,t+0.12,0.34);};
R.konamiNote=(d,t,o)=>B(d,'chip',60+(o.i||0)*2,t,0.3,0.1);
/* ---------- the doorkeeper sings the name: every letter is one note of the waltz that is playing, chewed on its teeth ---------- */
const go=(v,rev,f)=>{if(!SFX.on())return;f(AU.out('sfx',{v,rev}),AU.now()+0.004);};let turn=0;
Object.assign(SFX,{
  teeth(n,del){MUS.S.nick=n;go(0.75,0.12,(d,t)=>{if(del){B(d,'glug',-4,t,0.36);B(d,'bones',key(Math.max(0,n)%6)-12,t,0.26,0.1);return;}
    const L=[0,2,4,3,5,4,6,5,3,2,4,6],m=key(L[(n+11)%12]);B(d,'teeth',rnd(-1,1),t,0.42);B(d,'bones',m,t,0.36,0.2);B(d,'bah',low(m,55),t+0.012,0.34,0.2);if(n%4===0){B(d,'bah',low(m+3,55),t+0.03,0.16,0.2);B(d,'boing',6,t+0.05,0.14);}});},
  lick(i){go(0.8,0.14,(d,t)=>{const m=key(i%7);B(d,'mando',m,t,0.34,0.4);B(d,'pop',(i%7)-2,t,0.3);if(++turn%6===0)B(d,'squeak',i%5,t+0.1,0.2);});},
  unroll(){go(0.8,0.22,(d,t)=>{for(let i=0;i<8;i++)B(d,'bones',57+[0,3,7,12,15,19,24,27][i],t+0.2+i*0.045,0.16+i*0.025,0.14);B(d,'scratch',-5,t+0.12,0.24);B(d,'thud',2,t+0.6,0.6);B(d,'boing',-2,t+0.62,0.3);for(const n of [0,7,12])B(d,'bah',45+n,t+0.72,0.24,0.5);B(d,'slapper',-3,t+0.72,0.3);});},
  wake(){go(0.8,0.16,(d,t)=>{B(d,'pop',-2,t+0.04,0.5);B(d,'pop',3,t+0.15,0.5);B(d,'ooh',64,t+0.28,0.36,0.34,{from:-5,gl:0.22});});},
  duck(){go(0.8,0.2,(d,t)=>{seq([12,8,7,3],(n,i)=>B(d,'bassoon',45+n,t+i*0.09,0.4,0.07));B(d,'bassoon',44,t+0.38,0.44,0.34,{to:-3});B(d,'squeak',-4,t+0.3,0.16);});},
  eat(){MUS.tape(1.25);go(0.85,0.26,(d,t)=>{N(d,{t,bp:480,f2:2600,q:2.2,a:0.2,d:0.08,v:0.12});B(d,'cuica',-3,t+0.02,0.34);B(d,'teeth',-5,t+0.3,0.5);[45,52,57].forEach((m,i)=>B(d,'monk',m,t+0.32+i*0.03,0.34,1,{from:-3,gl:0.9}));B(d,'heart',-1,t+0.42,0.6);B(d,'heart',1,t+0.92,0.6);B(d,'bell',5,t+1.02,0.2);B(d,'bell',11,t+1.12,0.14);
    B(d,'glug',-7,t+1.34,0.7);B(d,'thud',-4,t+1.4,0.5);[0,3,7,12].forEach((n,i)=>B(d,'bones',69+n,t+1.68+i*0.075,0.26,0.2));B(d,'burp',0,t+2.14,0.36);});},
  worm(k){go(0.6,0.16,(d,t)=>{if(k){B(d,'squeak',9,t,0.4);B(d,'drop',6,t+0.12,0.24);}else [0,3,1].forEach((n,i)=>B(d,'cuica',7+n,t+0.2+i*0.56,0.22));});},
  snot(){go(0.7,0.1,(d,t)=>{T(d,{t,f:260,f2:880,gl:0.26,type:'triangle',a:0.02,h:0.18,d:0.06,v:0.1});B(d,'pop',-4,t+0.29,0.7);B(d,'glug',-2,t+0.37,0.4);B(d,'glug',-5,t+0.5,0.3);V(d,{t:t+0.7,f:150,fm:210,f2:120,a:'e',b:'u',d:0.22,v:0.05,growl:9,size:1.25});});}});
// what the effects need is recorded in the first quiet seconds, the doorkeeper's first
let asked=0;const t0=AU.ambTick;AU.ambTick=()=>{if(!asked&&AU.A){asked=1;const A=(n,L,p)=>{for(const m of L)MUS.ask(n,m,p);};for(const n of ['teeth','bones','pop','bah','thud','boing','glug','squeak','cuica'])CALGI.I[n].p?A(n,[60],0):A(n,n==='bah'?[45,50,55,60,65]:[60,65,70,75,80,85,90],0);
  for(const n of ['tick','tock','drop','burp','spoons','scratch','slapper','heart','cowbell','tri','crash','clap','hey','taiko','hoh','anvil','chain','zap','bell','guiro','key','wood','wood2','snare'])A(n,[60],4);A('mando',[65,70,75,80],2);A('bassoon',[44,48,52,56],4);A('glock',[70,75,80,85,90,95],5);A('whistle',[75,80,85],5);A('brass',[56,60,64,68,72,76],5);A('bone',[48,52,56,60],5);A('tuba',[32,36,40,44],4);A('toy',[60,65,70,75,80,85],5);A('ooh',[56,60,64,68],5);A('marimba',[60,65,70,75,80,85],4);A('pizz',[50,55,60,65,70],3);A('vibes',[60,65,70,75,80,85],4);}t0&&t0();};
// measured: the choir of the portal sweep stood well above every other skill
{const o=R.purge;R.purge=(d,t,x)=>{if(d.gain)d.gain.value*=0.42;return o(d,t,x);};}
})();
