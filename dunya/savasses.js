/* ================= SOUND, the fights: how each of the fourteen wakes, what holds its shell shut, how that gives way, and every trick it knows.
   Same band, same key. The locks climb a scale as they go, so a player can hear how many are left. Then the air of the fourteen planets. ================= */
(()=>{
const R=AU.R,{tone,noise,rnd,I,mtof}=AU,T=(d,o)=>tone(d,o),N=(d,o)=>noise(d,o),V=(d,o)=>SFX.voice(d,o);
const {thump,turb,pops,crunch,growl}=AU.fx,{body,slam,tok,creak,rattle,air,crk,snap,dust,WOOD,STONE,IRON,ICE,BOARD}=AU.fx2;
const B=(d,n,m,t,v,l=0.3,o)=>{const q=CALGI.I[n];if(!q)return;MUS.note(n,q.p?60:m,t,v*q.g,l,Object.assign({dst:d},q.p?{tr:m||0}:null,o));};
const low=(m,lo)=>{while(m<lo)m+=12;while(m>=lo+12)m-=12;return m;},root=lo=>low(MUS.F.root+MUS.chord.r,lo),rep=(n,f)=>{for(let i=0;i<n;i++)f(i,n>1?i/(n-1):0);};
const wet=(d,t,v,f0=380,f1=1300)=>{N(d,{t,bp:f0,f2:f1,q:3,a:0.02,d:0.26,v});N(d,{t:t+0.12,bp:f1*0.7,f2:f0*0.6,q:4,d:0.2,v:v*0.7});};
const bub=(d,t,v,n,dur,lo=180,hi=520)=>rep(n,()=>{const f=rnd(lo,hi);T(d,{t:t+Math.random()*dur,f,f2:f*1.9,gl:0.05,type:'sine',a:0.003,d:0.07,v:v*rnd(0.5,1)});});
const pages=(d,t,v,n,dur)=>rep(n,()=>N(d,{t:t+Math.random()*dur,bp:rnd(2200,4800),q:1.6,a:0.004,d:0.045,v:v*rnd(0.5,1)}));
const wh=(d,t,v,dur)=>{for(const f of [1200,2500])N(d,{t,bp:f,f2:f*rnd(0.7,1.3),q:6,a:dur*0.4,d:dur*0.6,v,lin:true});};
const wind=(d,t,v,dur,f0=400,f1=1100)=>turb(d,{t,dur,kind:'pink',f0,f1,f2:f0,a:dur*0.3,v,flick:0.5,rate:1.6,q:1.2});
const flame=(d,t,v,dur)=>turb(d,{t,dur,kind:'pink',f0:500,f1:1300,f2:500,a:0.08,v,flick:0.6,rate:2.5,q:0.8});
const glass=(d,t,v,n,dur)=>rep(n,()=>body(d,t+Math.random()*dur,v*rnd(0.5,1),ICE,{k:rnd(0.7,1.8),gain:3}));
const sub=(d,t,v,dur,f=46)=>{T(d,{t,f,f2:f*0.8,gl:dur,type:'sine',a:dur*0.3,d:dur*0.7,v});N(d,{t,lp:170,kind:'brown',a:dur*0.3,d:dur*0.7,v:v*0.8,lin:true});};
const laugh=(d,t,f,n,v,sz=1,gap=0.13)=>rep(n,i=>V(d,{t:t+i*gap,f:f*(1.12-i*0.045),f2:f*(0.86-i*0.04),a:'a',b:'o',d:0.1,v,growl:26,size:sz,air:0.7}));
const by=L=>(d,t,o)=>(L[o.id]||L.slimeKing)(d,t,o);
/* ---------- the locks: what they are made of, coming and going ---------- */
R.sealIn=by({
  slimeKing:(d,t)=>{B(d,'glug',-4,t,0.4);B(d,'glug',-1,t+0.16,0.4);wet(d,t+0.1,0.2);B(d,'toy',root(76),t+0.36,0.22);},
  shroomKing:(d,t)=>{rep(3,i=>{B(d,'pop',-6+i*3,t+i*0.13,0.4);N(d,{t:t+i*0.13,lp:1400,a:0.01,d:0.22,v:0.16,kind:'pink'});});creak(d,t,0.12,0.5,70,110,[300,800],10);},
  piggy:(d,t)=>{rep(3,i=>{B(d,'chain',i*2-3,t+i*0.12,0.34);tok(d,t+0.09+i*0.12,0.3,IRON,{k:2.2,low:140});});B(d,'tuba',root(33),t+0.42,0.4,0.2);},
  cakeQueen:(d,t)=>{rep(3,i=>{B(d,'mbox',root(76)+[0,4,7][i],t+i*0.12,0.3,0.6);N(d,{t:t+i*0.12+0.03,bp:2600,q:2,a:0.004,d:0.12,v:0.1});});wet(d,t+0.3,0.14,500,900);},
  scrapKing:(d,t)=>{rep(5,i=>tok(d,t+i*0.09,0.26,IRON,{k:1.2+i*0.2,low:90}));T(d,{t:t+0.4,f:180,f2:90,gl:0.3,type:'sawtooth',a:0.02,d:0.3,v:0.05,bp:500,q:2});},
  yeti:(d,t)=>{rep(6,i=>body(d,t+i*0.07,0.14,ICE,{k:0.6+i*0.16,gain:3}));N(d,{t,hp:4200,a:0.2,d:0.5,v:0.05,lin:true});crunch(d,t+0.44,0.2,1500,6000,8,0.05);},
  puppet:(d,t)=>{B(d,'whistle',root(84),t,0.26,0.36,{to:-14});rep(4,i=>B(d,'bones',root(72)-i*2,t+0.34+i*0.05,0.32,0.08));},
  drMolar:(d,t)=>{T(d,{t,f:900,f2:1900,gl:0.3,type:'sawtooth',a:0.05,d:0.3,v:0.022,bp:2300,q:3});rep(4,i=>B(d,'teeth',i*2-4,t+0.24+i*0.07,0.4));},
  tome:(d,t)=>{pages(d,t,0.1,16,0.4);B(d,'thud',-3,t+0.36,0.5);B(d,'chain',-4,t+0.4,0.4);B(d,'monk',root(45),t+0.36,0.2,0.5);},
  kraken:(d,t)=>{wet(d,t,0.26,260,900);bub(d,t+0.1,0.06,10,0.5);B(d,'glug',-7,t+0.3,0.44);B(d,'chain',-6,t+0.36,0.3);},
  widow:(d,t)=>{rep(4,i=>B(d,'pizz',root(62)+[0,3,6,11][i],t+i*0.08,0.36,0.3));wh(d,t+0.1,0.06,0.6);},
  lich:(d,t)=>{rep(5,i=>{N(d,{t:t+i*0.1,bp:900+i*160,f2:1900,q:1,a:0.02,d:0.16,v:0.16,kind:'pink'});});B(d,'tubular',root(57),t+0.44,0.26,1);wh(d,t,0.05,0.9);},
  demon:(d,t)=>{rep(5,i=>{B(d,'anvil',-7+i,t+i*0.1,0.22);N(d,{t:t+i*0.1,bp:700,f2:1700,q:0.9,a:0.02,d:0.22,v:0.18,kind:'pink'});});B(d,'chain',-8,t+0.3,0.44);},
  voidEye:(d,t)=>{rep(6,i=>I.glassbell(d,mtof(root(60)+[0,1,6,7,12,13][i]),t+i*0.07,0.06));T(d,{t,f:60,f2:120,gl:0.6,type:'sine',a:0.3,d:0.3,v:0.24});},
});
const SCALE=[0,2,4,7,9,12,14,16];
const BRK={
  slimeKing:(d,t)=>{wet(d,t,0.34);B(d,'pop',-3,t,0.5);B(d,'glug',2,t+0.08,0.34);},shroomKing:(d,t)=>{N(d,{t,lp:1500,a:0.005,d:0.35,v:0.34,kind:'pink'});B(d,'pop',-7,t,0.6);snap(d,t+0.02,0.2);},
  piggy:(d,t)=>{tok(d,t,0.6,IRON,{k:1.6,low:110});B(d,'chain',3,t+0.03,0.4);rep(4,i=>T(d,{t:t+0.08+i*0.05,f:rnd(2600,3700),type:'sine',a:0.001,d:0.08,v:0.05}));},
  cakeQueen:(d,t)=>{N(d,{t,bp:1500,f2:500,q:0.8,a:0.01,d:0.2,v:0.24});wet(d,t+0.05,0.2,600,1100);V(d,{t:t+0.02,f:180,f2:120,a:'u',b:'u',d:0.18,v:0.07,air:2});},
  scrapKing:(d,t)=>{tok(d,t,0.6,IRON,{k:1,low:80});B(d,'boing',-2,t+0.05,0.3);N(d,{t:t+0.04,lp:2600,f2:500,d:0.35,v:0.2});},
  yeti:(d,t)=>{crunch(d,t,0.45,1500,7000,14,0.07);glass(d,t+0.02,0.15,9,0.3);thump(d,t,0.3,80);},
  puppet:(d,t)=>{B(d,'pizz',root(74),t,0.5,0.1,{to:7});rep(5,i=>B(d,'bones',root(76)-i*3,t+0.1+i*0.05,0.34-i*0.04,0.08));},
  drMolar:(d,t)=>{snap(d,t,0.4);B(d,'teeth',3,t,0.5);B(d,'drop',2,t+0.1,0.3);V(d,{t:t+0.04,f:420,f2:240,a:'a',b:'u',d:0.18,v:0.06,size:0.8});},
  tome:(d,t)=>{B(d,'anvil',-3,t,0.36);B(d,'chain',2,t+0.02,0.44);pages(d,t+0.05,0.1,14,0.3);},
  kraken:(d,t)=>{N(d,{t,lp:2600,f2:320,d:0.32,v:0.36});wet(d,t+0.04,0.24,260,800);B(d,'slapper',-6,t+0.02,0.34);},
  widow:(d,t)=>{wet(d,t,0.24,500,1700);wh(d,t,0.09,0.35);rep(4,i=>B(d,'tick',rnd(-2,5),t+0.1+i*0.04,0.24));},
  lich:(d,t)=>{N(d,{t,bp:1900,f2:300,q:0.9,a:0.01,d:0.3,v:0.26});V(d,{t:t+0.06,f:310,f2:620,a:'u',b:'i',d:0.5,v:0.045,air:2.4,size:0.9});},
  demon:(d,t)=>{B(d,'anvil',-5,t,0.44);flame(d,t,0.4,0.4);N(d,{t:t+0.05,hp:3600,a:0.03,d:0.4,v:0.07,lin:true});},
  voidEye:(d,t)=>{glass(d,t,0.2,8,0.16);T(d,{t,f:900,f2:90,gl:0.3,type:'sine',a:0.002,d:0.36,v:0.18});},
};
R.sealBreak=(d,t,o)=>{(BRK[o.id]||BRK.slimeKing)(d,t);const i=Math.min(7,Math.max(0,(o.i||1)-1));B(d,'marimba',root(62)+SCALE[i],t+0.02,0.42,0.5);B(d,'glock',root(74)+SCALE[i],t+0.05,0.16,0.5);if(o.i>=o.n)rep(3,k=>B(d,'brass',root(62)+SCALE[i]+[0,4,7][k],t+0.12,0.16,0.3));};
/* ---------- the shell ---------- */
const OW={slimeKing:[120,0.8],shroomKing:[96,1.2],piggy:[420,0.8],cakeQueen:[300,0.9],scrapKing:[82,1.3],yeti:[74,1.4],puppet:[240,0.9],drMolar:[190,1],tome:[88,1.2],kraken:[70,1.4],widow:[330,0.8],lich:[130,1.1],demon:[62,1.4],voidEye:[52,1.5]};
R.bfOpen=(d,t,o)=>{const [f,s]=OW[o.id]||OW.slimeKing;B(d,'crash',-1,t,0.4);B(d,'taiko',2,t,0.5);rep(4,i=>B(d,'brass',root(58)+[0,4,7,12][i],t+i*0.055,0.26,i>2?0.36:0.06));V(d,{t:t+0.12,f,fm:f*1.7,f2:f*0.7,a:'a',b:'e',d:0.44,v:0.16,growl:28,size:s,air:0.8});B(d,'heart',4,t+0.5,0.4);};
R.bfShut=(d,t,o)=>{const [f,s]=OW[o.id]||OW.slimeKing;slam(d,t,0.5,IRON,{k:0.8,low:58});B(d,'tuba',root(33),t+0.05,0.36,0.24,{to:-2});laugh(d,t+0.28,f*1.1,4,0.1,s);};
R.bfClank=(d,t)=>{tok(d,t,0.36,IRON,{k:2.4,low:160});B(d,'cowbell',-4,t,0.2);B(d,'boing',9,t+0.03,0.12);};
R.bfTrick=by({
  slimeKing:(d,t)=>{B(d,'burp',-3,t,0.4);bub(d,t,0.06,8,0.5);},shroomKing:(d,t)=>{B(d,'bassoon',root(43),t,0.34,0.16);B(d,'bassoon',root(43)+6,t+0.16,0.34,0.3,{to:-1});},
  piggy:(d,t)=>{B(d,'cuica',-3,t,0.4);B(d,'cuica',2,t+0.14,0.4);T(d,{t:t+0.3,f:3100,type:'sine',a:0.001,d:0.25,v:0.05});},cakeQueen:(d,t)=>{rep(4,i=>B(d,'mbox',root(72)+[0,0,2,-1][i],t+i*0.11,0.3,0.3));laugh(d,t+0.46,360,3,0.07,0.85);},
  scrapKing:(d,t)=>{T(d,{t,f:90,f2:240,gl:0.5,type:'sawtooth',a:0.1,d:0.45,v:0.06,bp:700,q:1.6});rep(4,i=>tok(d,t+i*0.1,0.2,IRON,{k:1.8,low:0}));},yeti:(d,t)=>{V(d,{t,f:80,fm:120,f2:66,a:'o',b:'a',d:0.6,v:0.17,growl:22,size:1.45,air:1.2});wind(d,t,0.2,0.8);},
  puppet:(d,t)=>{B(d,'whistle',root(76),t,0.28,0.2,{to:9});laugh(d,t+0.24,250,5,0.1,0.9,0.1);},drMolar:(d,t)=>{V(d,{t,f:150,fm:180,f2:140,a:'u',b:'u',d:0.5,v:0.1,size:1});B(d,'teeth',2,t+0.34,0.4);B(d,'teeth',2,t+0.44,0.4);},
  tome:(d,t)=>{pages(d,t,0.11,20,0.5);B(d,'monk',root(45)+1,t,0.24,0.6,{to:-1});},kraken:(d,t)=>{V(d,{t,f:62,fm:86,f2:50,a:'u',b:'o',d:0.8,v:0.17,growl:18,size:1.5,air:1.1});wet(d,t+0.2,0.2,240,700);},
  widow:(d,t)=>{B(d,'saw',root(64),t,0.24,0.6,{to:1});rep(6,i=>B(d,'tick',i%2*4,t+0.1+i*0.06,0.26));},lich:(d,t)=>{wh(d,t,0.11,0.8);B(d,'tubular',root(57)+1,t,0.24,0.9);rep(4,i=>B(d,'bones',root(60)-i,t+0.3+i*0.06,0.3,0.08));},
  demon:(d,t)=>{V(d,{t,f:58,fm:82,f2:46,a:'a',b:'o',d:0.7,v:0.19,growl:24,size:1.45,air:0.7});flame(d,t+0.1,0.24,0.6);},voidEye:(d,t)=>{T(d,{t,f:220,f2:233,gl:0.8,type:'sine',a:0.3,d:0.6,v:0.08});T(d,{t,f:311,f2:290,gl:0.8,type:'sine',a:0.3,d:0.6,v:0.06});B(d,'heart',-5,t,0.6);},
});
// between the acts: what it does when it thinks nobody is listening
R.bfAmb=by({
  slimeKing:(d,t)=>{bub(d,t,0.05,6,0.8);B(d,'burp',rnd(-4,2),t+0.5,0.24);},shroomKing:(d,t)=>{creak(d,t,0.1,0.9,60,44,[260,700],9);N(d,{t:t+0.6,lp:1200,a:0.05,d:0.4,v:0.1,kind:'pink'});},
  piggy:(d,t)=>{B(d,'snore',2,t,0.3);R.coins&&R.coins(d,t+0.9,{});},cakeQueen:(d,t)=>{rep(5,i=>B(d,'mbox',root(72)+[7,4,5,2,-1][i],t+i*(0.2+i*0.03),0.24,0.5));},
  scrapKing:(d,t)=>{rep(5,i=>thump(d,t+i*0.17,0.14,70));B(d,'squeak',-5,t+0.5,0.2);},yeti:(d,t)=>{V(d,{t,f:60,f2:52,a:'o',b:'u',d:0.9,v:0.1,growl:18,size:1.5,air:2.2});},
  puppet:(d,t)=>{rep(3,i=>B(d,'calliope',root(67)+[0,3,-1][i],t+i*0.24,0.2,0.2,{to:-0.4}));laugh(d,t+0.8,230,3,0.05,0.9);},drMolar:(d,t)=>{rep(4,i=>V(d,{t:t+i*0.22,f:[165,196,185,147][i],a:'u',b:'u',d:0.18,v:0.055,size:1}));},
  tome:(d,t)=>{pages(d,t,0.07,12,0.9);wh(d,t+0.2,0.06,1);},kraken:(d,t)=>{V(d,{t,f:58,f2:44,a:'u',b:'u',d:1.4,v:0.11,size:1.5,air:0.8});bub(d,t+0.5,0.05,8,0.9);},
  widow:(d,t)=>{rep(8,i=>B(d,'tick',rnd(-3,4),t+i*0.07+Math.random()*0.02,0.18));wh(d,t+0.3,0.05,0.8);},lich:(d,t)=>{wh(d,t,0.08,1.4);V(d,{t:t+0.4,f:110,f2:96,a:'o',b:'u',d:0.9,v:0.05,air:2.6,size:1.2});},
  demon:(d,t)=>{V(d,{t,f:50,f2:42,a:'o',b:'a',d:1,v:0.12,growl:20,size:1.5,air:1.4});B(d,'chain',-7,t+0.5,0.26);},voidEye:(d,t)=>{T(d,{t,f:41,type:'sine',a:0.4,h:0.4,d:0.7,v:0.22});T(d,{t:t+0.3,f:660,f2:622,gl:1,type:'sine',a:0.4,d:0.8,v:0.025,vib:5,vibd:9});},
});
/* ---------- waking up ---------- */
R.gulp=(d,t)=>{rep(3,i=>B(d,'glug',-8+i*2,t+i*0.34,0.5));bub(d,t+0.2,0.06,14,1.2);T(d,{t:t+0.3,f:60,f2:120,gl:1,type:'sine',a:0.5,d:0.5,v:0.3});};
R.grow=(d,t,o)=>{const i=o.i||0;creak(d,t,0.24,0.42,60+i*22,120+i*40,[260,650,1300],9);snap(d,t+0.05,0.3);thump(d,t+0.3,0.3+i*0.08,70);B(d,'boing',-6+i*3,t+0.3,0.26);rep(5,()=>tok(d,t+0.1+Math.random()*0.4,0.12,STONE,{k:rnd(2,3),low:0}));};
R.duPop=(d,t,o)=>{N(d,{t,bp:1500,q:0.7,a:0.001,d:0.09,v:0.6});thump(d,t,0.34,120);T(d,{t:t+0.03,f:900,f2:260,gl:0.3,type:'triangle',a:0.004,d:0.3,v:0.06,vib:28,vibd:70});B(d,'squeak',4+(o.i||0)*3,t+0.05,0.18);};
// the one who carried you: a word of thanks, and down
R.guBurp=(d,t)=>{B(d,'burp',-7,t,0.5);B(d,'glug',-10,t+0.36,0.2);};
R.guDive=(d,t)=>{thump(d,t,0.36,62);N(d,{t,lp:2400,f2:300,a:0.01,d:0.45,v:0.4});rep(4,i=>B(d,'glug',-4-i*2,t+0.16+i*0.12,0.34-i*0.05));B(d,'boing',-9,t+0.72,0.18);};
// the mechanic at work
R.ratRun=(d,t)=>{rep(7,i=>tok(d,t+i*0.075,0.07,BOARD,{k:3.2,low:0}));B(d,'squeak',2,t+0.02,0.13);B(d,'squeak',5,t+0.3,0.1);};
R.ratTap=(d,t)=>{tok(d,t+0.05,0.16,IRON,{k:2.3,low:0});};
R.ratFix=(d,t)=>{tok(d,t,0.36,IRON,{k:1.5,low:90});rep(6,i=>tok(d,t+0.12+i*0.05,0.1,IRON,{k:3.4+i*0.1,low:0}));T(d,{t:t+0.05,f:118,f2:124,type:'sawtooth',a:0.01,d:0.36,v:0.045,bp:2400,q:1.5,vib:46,vibd:40});B(d,'squeak',7,t+0.46,0.14);};
R.cordPull=(d,t,o)=>{const i=o.i||0;T(d,{t,f:90,f2:260+i*60,gl:0.16,type:'sawtooth',a:0.01,d:0.2,v:0.07,bp:900,q:1.4});rep(3+i*3,k=>thump(d,t+0.18+k*(0.1-i*0.012),0.2+i*0.06,64+i*8));B(d,'squeak',-4+i*3,t,0.14);};
R.ratIn=(d,t)=>{for(const q of [1,1.5])T(d,{t:t+0.05,f:1500*q,f2:520*q,gl:0.7,type:'triangle',a:0.02,d:0.7,v:0.05,vib:15,vibd:120});rep(7,i=>B(d,'squeak',9-i,t+i*0.07,0.12));};
R.ratGone=(d,t)=>{slam(d,t,0.42,IRON,{k:1.2,low:70});B(d,'glug',-6,t+0.1,0.4);B(d,'glug',-9,t+0.26,0.36);B(d,'burp',-5,t+0.56,0.3);};
// his coin on its edge, and what his machine says
R.coinFlip=(d,t,o)=>{const n=o.k?9:7;rep(n,(i,u)=>T(d,{t:t+u*u*0.6,f:2300+i*(o.k?170:-60),type:'sine',a:0.001,d:0.1+0.1*u,v:0.05*(1-u*0.4)}));T(d,{t,f:1720,f2:o.k?3000:1500,gl:0.5,type:'triangle',a:0.002,d:0.6,v:0.035,vib:o.k?34:18,vibd:60});};
R.reelStop=(d,t,o)=>{const i=(o.i||1)-1;tok(d,t,0.34,IRON,{k:1.8,low:130});B(d,'marimba',root(62)+[0,4,7][i%3],t+0.05,0.36,0.3);B(d,'bell',[0,4,7][i%3],t+0.1,0.16);};
R.reelBad=(d,t)=>{tok(d,t,0.36,IRON,{k:0.9,low:90});for(const q of [1,1.06])T(d,{t:t+0.04,f:196*q,f2:104*q,gl:0.45,type:'sawtooth',a:0.01,d:0.5,v:0.05,bp:620,q:1.2});laugh(d,t+0.34,300,3,0.06,0.9);};
R.kReelWin=(d,t)=>{rep(8,i=>B(d,'bell',[0,4,7,12][i%4],t+i*0.055,0.13));rep(5,i=>T(d,{t:t+0.1+i*0.07,f:rnd(2600,3800),type:'sine',a:0.001,d:0.09,v:0.04}));};
R.malletHit=(d,t,o)=>{const q=o.big?1.25:0.9;thump(d,t,0.42*q,o.big?58:74);tok(d,t,0.42*q,WOOD,{k:0.7,low:120});B(d,'boing',o.big?-7:-2-(o.i||0)*2,t+0.03,0.24);V(d,{t:t+0.06,f:o.big?300:230,fm:o.big?430:320,f2:140,a:'i',b:'a',d:o.big?0.42:0.2,v:0.1,growl:34,size:0.95});rep(5,()=>T(d,{t:t+0.05+Math.random()*0.3,f:rnd(2500,3900),type:'sine',a:0.001,d:0.09,v:0.035}));};
R.porcelain=(d,t)=>{rep(7,i=>body(d,t+[0,0.07,0.18,0.24,0.38,0.43,0.6][i],0.16+0.03*i,ICE,{k:1.5+0.3*(i%3),gain:3}));crunch(d,t+0.6,0.2,2500,8000,8,0.05);B(d,'cuica',-6,t+0.7,0.22);};
R.clocheRattle=(d,t)=>{rep(9,i=>body(d,t+i*0.075,0.12+0.012*i,IRON,{k:2.4+0.3*(i%2),gain:3}));laugh(d,t+0.2,420,3,0.05,0.8);};
R.clocheOff=(d,t)=>{T(d,{t,f:520,f2:1900,gl:0.8,type:'sine',a:0.02,d:1.1,v:0.05});rep(3,i=>T(d,{t,f:[880,2310,3890][i],type:'sine',a:0.002,d:1.6-i*0.4,v:0.07-i*0.02,vib:5,vibd:6}));rep(5,i=>B(d,'brass',root(60)+[0,4,7,12,16][i],t+0.16+i*0.07,0.26,i>3?0.7:0.07));B(d,'crash',2,t+0.5,0.34);rep(6,i=>N(d,{t:t+0.6+i*0.08,bp:rnd(700,1500),f2:2400,q:1,a:0.01,d:0.12,v:0.12,kind:'pink'}));};
R.junk=(d,t)=>{rep(15,(i,u)=>tok(d,t+u*1.1+Math.random()*0.06,0.16+0.16*u,i%3?IRON:BOARD,{k:rnd(0.9,2.6),low:i%4?0:80}));B(d,'chain',-3,t+0.3,0.34);B(d,'squeak',-6,t+0.7,0.24);B(d,'spoons',-4,t+0.95,0.34);};
R.washSpin=(d,t,o)=>{const D=Math.min(4.6,o.dur||2);for(let x=0,i=0;x<D&&i<40;i++){thump(d,t+x,0.13+0.12*Math.sin(Math.PI*x/D),74+(i%2)*14);x+=0.21-0.12*Math.sin(Math.PI*x/D);}N(d,{t,bp:260,f2:1100,q:0.8,a:D*0.4,d:D*0.5,v:0.2,kind:'pink',lin:true});for(const q of [1,1.01])T(d,{t,f:70*q,f2:210*q,gl:D*0.5,type:'sawtooth',a:D*0.4,d:D*0.6,v:0.03,bp:420,q:2});T(d,{t:t+D*0.5,f:3300,type:'sine',a:0.001,d:0.12,v:0.05});};
R.iceTick=(d,t,o)=>{const i=o.i||0;crunch(d,t,0.12+i*0.025,1800,7000,4+(i>>1),0.05);body(d,t,0.16+i*0.02,ICE,{k:1.5-i*0.07,gain:3});if(i>8)thump(d,t,0.35,60);};
R.iceGroan=(d,t)=>{creak(d,t,0.2,1.4,40,95,[180,420,900,1900],6);T(d,{t,f:210,f2:95,gl:1.3,type:'sine',a:0.3,d:1.1,v:0.1,vib:3,vibd:8});V(d,{t:t+0.3,f:58,f2:74,a:'u',b:'o',d:1,v:0.12,growl:16,size:1.5,air:0.4});};
R.lampClunk=(d,t)=>{slam(d,t,0.36,IRON,{k:1.5,low:90});T(d,{t:t+0.03,f:100,type:'sawtooth',a:0.01,d:0.7,v:0.03,bp:1200,q:1});};
R.drumroll=(d,t)=>{rep(22,(i,u)=>B(d,'snare',-2,t+u*0.86,0.07+0.22*u));B(d,'crash',0,t+0.92,0.44);B(d,'kick',0,t+0.92,0.5);};
R.steps=(d,t,o)=>{const i=o.i||0;tok(d,t,0.3+i*0.1,BOARD,{k:0.9,low:80});B(d,'squeak',-9-i,t+0.08,0.14);rep(3,k=>tok(d,t+0.12+k*0.05,0.08,IRON,{k:3,low:0}));};
R.chainSnap=(d,t,o)=>{const i=o.i||0;slam(d,t,0.5+0.1*i,IRON,{k:1.2-0.15*i,low:62});B(d,'chain',-4+i*2,t+0.03,0.6);B(d,'anvil',-2+i*2,t,0.34);rep(5,k=>tok(d,t+0.16+k*0.06,0.12,IRON,{k:rnd(2.5,3.5),low:0}));};
R.whaleLow=(d,t)=>{for(const [q,v] of [[1,0.24],[2.01,0.06]])T(d,{t,f:64*q,f2:43*q,gl:2.2,type:'sine',a:0.7,d:1.8,v,vib:1.4,vibd:4*q});V(d,{t:t+0.5,f:88,fm:120,f2:60,a:'u',b:'o',d:1.6,v:0.08,size:1.6,air:0.4});sub(d,t,0.2,2.2,38);};
R.bigSplash=(d,t)=>{thump(d,t,0.8,42);N(d,{t,lp:4200,f2:340,a:0.02,d:1.2,v:0.44});N(d,{t:t+0.2,bp:1500,f2:600,q:0.6,a:0.3,d:1,v:0.2,kind:'pink'});bub(d,t+0.4,0.07,20,1.3);rep(9,i=>B(d,'drop',rnd(-5,6),t+0.6+Math.random()*0.9,0.16));};
R.cocoonCreak=(d,t)=>{creak(d,t,0.14,1.1,90,60,[700,1500,2600],14);wh(d,t,0.05,1.1);rep(5,i=>B(d,'tick',-4,t+0.3+i*0.13,0.2));B(d,'heart',2,t+0.2,0.4);};
R.hatch=(d,t)=>{N(d,{t,bp:1100,f2:3000,q:1.4,a:0.05,d:0.18,v:0.24});wet(d,t+0.05,0.32,420,1600);rep(7,i=>B(d,'tick',rnd(-2,7),t+0.2+i*0.045,0.24));B(d,'saw',root(76),t+0.1,0.16,0.3,{to:3});};
R.bellToll=(d,t)=>{B(d,'tubular',root(45),t,0.7,2);B(d,'tubular',root(45)+6,t+0.02,0.2,1.6);rep(4,i=>T(d,{t,f:[110,220.6,331,524][i],type:'sine',a:0.004,d:2.6-i*0.5,v:0.13/(i+1)}));wh(d,t+0.4,0.05,1.6);};
R.earthRumble=(d,t)=>{sub(d,t,0.5,2.4,38);rep(14,()=>tok(d,t+Math.random()*2.1,rnd(0.08,0.22),STONE,{k:rnd(0.8,2.6),low:0}));flame(d,t+0.9,0.2,1.5);};
R.fireColumn=(d,t)=>{thump(d,t,0.8,44);N(d,{t,bp:380,f2:2400,q:0.7,a:0.16,d:0.5,v:0.4,kind:'pink'});flame(d,t+0.1,0.6,1.7);rep(16,()=>N(d,{t:t+0.2+Math.random()*1.5,hp:rnd(2500,5000),d:0.012,v:0.16}));};
R.voidHum=(d,t)=>{for(const [f,v] of [[41,0.3],[41.9,0.24],[123.5,0.05],[174.6,0.03]])T(d,{t,f,f2:f*1.06,gl:2.6,type:'sine',a:1.1,h:0.6,d:1.1,v,vib:0.4,vibd:f*0.02});AU.swell(d,{t:t+0.4,bp:200,bp2:1500,d:2,v:0.1});};
R.wetOpen=(d,t)=>{wet(d,t,0.36,220,1500);wet(d,t+0.24,0.28,300,1100);T(d,{t:t+0.3,f:70,f2:190,gl:0.4,type:'sine',a:0.03,d:0.5,v:0.3});B(d,'squeak',-10,t+0.1,0.2);};
R.voidCrack=(d,t)=>{glass(d,t,0.2,9,0.2);T(d,{t,f:1400,f2:55,gl:0.35,type:'sine',a:0.002,d:0.5,v:0.2});AU.swell(d,{t:t+0.05,bp:2600,bp2:300,d:0.45,v:0.12});};
/* ---------- tricks ---------- */
R.slotSpin=(d,t)=>{for(let x=0,i=0;x<0.95&&i<30;i++){B(d,'tick',(i%3)*2,t+x,0.28);x+=0.028+0.09*x;}rep(3,i=>{tok(d,t+0.98+i*0.11,0.3,IRON,{k:2,low:120});});B(d,'bell',3,t+1.24,0.24);};
R.relight=(d,t,o)=>{N(d,{t,bp:2800,f2:4200,q:1,a:0.02,d:0.1,v:0.16});N(d,{t:t+0.09,bp:500,f2:1300,q:0.8,a:0.02,d:0.2,v:0.24,kind:'pink'});B(d,'mbox',root(76)+[0,2,4,7,9][(o.i||0)%5],t+0.1,0.26,0.5);};
R.blizzard=(d,t,o)=>{const D=Math.min(5,o.dur||5);wind(d,t,0.5,D,350,1500);wind(d,t+0.3,0.2,D*0.9,1500,3400);T(d,{t:t+0.4,f:520,f2:760,gl:D*0.5,type:'sine',a:D*0.4,d:D*0.4,v:0.02,vib:0.8,vibd:70});V(d,{t:t+0.6,f:70,fm:96,f2:62,a:'o',b:'a',d:1.2,v:0.1,growl:20,size:1.5,air:1.8});};
R.strings=(d,t)=>{rep(4,i=>B(d,'pizz',root(57)+[0,7,3,10][i],t+i*0.07,0.4,0.16,{to:i%2?5:-5}));creak(d,t+0.1,0.1,0.4,160,240,[700,1700],16);B(d,'whistle',root(76),t+0.26,0.18,0.22,{to:7});};
R.curtain=(d,t)=>{N(d,{t,bp:700,f2:1500,q:0.8,a:0.35,d:0.7,v:0.3,kind:'pink',lin:true});rep(10,i=>tok(d,t+i*0.085,0.1,IRON,{k:3+0.2*(i%3),low:0}));thump(d,t+1.02,0.34,66);B(d,'taiko',-2,t+1.02,0.5);};
R.toothPull=(d,t)=>{creak(d,t,0.2,0.34,180,420,[900,1900,3100],14);snap(d,t+0.34,0.5);B(d,'pop',6,t+0.35,0.5);V(d,{t:t+0.37,f:520,fm:700,f2:260,a:'a',b:'i',d:0.34,v:0.08,size:0.8,air:0.8});rep(3,i=>B(d,'teeth',-i*3,t+0.62+i*0.09,0.34));};
R.drillLong=(d,t,o)=>{const D=Math.min(4,o.dur||2);for(const q of [1,1.013])T(d,{t,f:640*q,f2:1700*q,gl:D*0.4,type:'sawtooth',a:0.1,h:D*0.6,d:D*0.3,v:0.022,bp:2100,q:3,vib:10,vibd:70});N(d,{t:t+0.2,bp:3600,q:4,a:0.3,h:D*0.5,d:D*0.3,v:0.035});rep(3,i=>V(d,{t:t+0.5+i*0.24,f:[196,220,165][i],a:'u',b:'u',d:0.2,v:0.05}));};
R.gasOn=(d,t)=>{N(d,{t,hp:3200,a:0.4,h:1.2,d:1.1,v:0.07,lin:true});N(d,{t,bp:900,f2:500,q:1,a:0.6,d:1.8,v:0.1,kind:'pink',lin:true});laugh(d,t+0.8,340,7,0.06,0.8,0.15);B(d,'squeak',2,t,0.24);};
R.lampBuzz=(d,t,o)=>{const D=Math.min(4,o.dur||2);rep(Math.ceil(D*3),()=>{const q=t+Math.random()*D;T(d,{t:q,f:100,type:'sawtooth',a:0.004,d:rnd(0.04,0.18),v:0.05,bp:1500,q:1});if(Math.random()<0.5)tok(d,q,0.1,IRON,{k:3.2,low:0});});};
R.scribble=(d,t)=>{rep(9,i=>B(d,'scratch',rnd(-3,6),t+i*0.075+Math.random()*0.02,0.24));tok(d,t+0.74,0.2,BOARD,{k:2.6,low:0});B(d,'hoh',4,t+0.8,0.2);};
R.pageStorm=(d,t,o)=>{const D=Math.min(4,o.dur||2);wind(d,t,0.26,D,700,1900);pages(d,t,0.13,Math.round(D*24),D*0.92);wh(d,t+D*0.2,0.05,D*0.7);};
R.bigWave=(d,t)=>{N(d,{t,lp:380,f2:3400,a:1.15,d:0.5,v:0.46,kind:'pink',lin:true});N(d,{t:t+1.1,lp:4600,f2:400,a:0.06,d:1.5,v:0.44,kind:'pink'});sub(d,t+0.2,0.36,2.2,40);thump(d,t+1.2,0.6,46);bub(d,t+1.5,0.06,18,1.2);};
R.sonar=(d,t)=>{T(d,{t,f:1174,f2:1160,gl:0.8,type:'sine',a:0.004,d:1.3,v:0.1});T(d,{t:t+0.34,f:1174,type:'sine',a:0.01,d:0.8,v:0.026});};
R.tentacle=(d,t)=>{N(d,{t,bp:420,f2:1500,q:1,a:0.08,d:0.1,v:0.2,kind:'pink'});N(d,{t:t+0.12,lp:2200,f2:280,d:0.24,v:0.36});B(d,'slapper',-5,t+0.12,0.36);rep(4,i=>B(d,'pop',-4+i*2,t+0.24+i*0.06,0.24));};
R.webShoot=(d,t)=>{N(d,{t,bp:3200,f2:800,q:1.6,a:0.01,d:0.28,v:0.24});B(d,'pizz',root(74),t+0.05,0.3,0.1,{to:-12});wet(d,t+0.24,0.14,700,1500);};
R.venom=(d,t)=>{rep(5,i=>{B(d,'drop',-2-i,t+i*0.16,0.3);N(d,{t:t+0.1+i*0.16,hp:3600,a:0.02,d:0.24,v:0.06});});V(d,{t:t+0.1,f:260,f2:200,a:'i',b:'e',d:0.8,v:0.05,air:3,size:0.8});};
R.venomHit=(d,t)=>{wet(d,t,0.24,600,1700);N(d,{t:t+0.05,hp:3400,a:0.02,d:0.7,v:0.09});B(d,'bassoon',root(43)+1,t+0.06,0.24,0.12,{to:-3});};
R.legsRun=(d,t,o)=>{const D=Math.min(4,o.dur||1);rep(Math.round(D*17),(i,u)=>B(d,i%2?'tick':'tock',i%4*2-3,t+u*D+Math.random()*0.015,0.1+0.18*Math.sin(Math.PI*u)));wh(d,t+D*0.2,0.04,D*0.6);};
R.lightsOut=(d,t)=>{rep(5,i=>{slam(d,t+i*0.13,0.34-i*0.04,IRON,{k:1.4-i*0.1,low:70-i*6});});T(d,{t,f:220,f2:32,gl:1,type:'sine',a:0.01,d:1.3,v:0.24});N(d,{t:t+0.3,bp:1400,f2:240,q:0.8,a:0.1,d:0.8,v:0.14,kind:'pink'});wh(d,t+0.9,0.09,1);};
R.whispers=(d,t,o)=>{const D=Math.min(5,o.dur||3);rep(Math.ceil(D*5),i=>{const q=t+Math.random()*D*0.9;N(d,{t:q,bp:rnd(1200,3400),f2:rnd(1200,3400),q:rnd(4,9),a:0.03,d:rnd(0.06,0.18),v:0.09});});rep(2,i=>V(d,{t:t+0.4+i*D*0.4,f:120+i*30,f2:100,a:'i',b:'u',d:0.5,v:0.035,air:4,size:1.1}));};
R.soulFree=(d,t)=>{V(d,{t,f:290,fm:520,f2:780,a:'u',b:'i',d:0.8,v:0.055,air:2.2,size:0.8});rep(3,i=>I.glassbell(d,mtof(root(72)+[0,3,7][i]),t+0.1+i*0.09,0.045));};
R.decay=(d,t)=>{rep(12,(i,u)=>N(d,{t:t+u*0.7,bp:2600-1900*u,q:5,d:0.03,v:0.14}));T(d,{t,f:300,f2:80,gl:0.8,type:'triangle',a:0.02,d:0.9,v:0.07,vib:6,vibd:10});};
R.heat=(d,t,o)=>{const D=Math.min(5,o.dur||4);flame(d,t,0.42,D);rep(Math.round(D*7),()=>N(d,{t:t+Math.random()*D,hp:rnd(2200,4600),d:0.014,v:0.13}));sub(d,t,0.2,D*0.8,44);};
R.demonLaugh=(d,t)=>{laugh(d,t,96,7,0.17,1.45,0.17);laugh(d,t+0.03,49,7,0.12,1.6,0.17);flame(d,t+0.2,0.2,1);};
R.stareIn=(d,t)=>{T(d,{t,f:110,f2:440,gl:1.7,type:'sine',a:1.2,d:0.6,v:0.1,vib:6,vibd:8});T(d,{t,f:116,f2:466,gl:1.7,type:'sine',a:1.2,d:0.6,v:0.08});rep(5,i=>B(d,'heart',i-3,t+i*(0.42-i*0.03),0.4+i*0.08));};
R.stareOn=(d,t)=>{B(d,'saw',root(76),t,0.26,0.4,{to:1});B(d,'saw',root(76)+1,t,0.22,0.4,{to:-1});thump(d,t,0.5,50);};
R.stareOff=(d,t)=>{B(d,'ooh',root(62),t,0.24,0.4,{to:-3});N(d,{t,bp:1200,f2:400,q:1,a:0.02,d:0.35,v:0.12,kind:'pink'});B(d,'pop',2,t+0.3,0.3);};
R.stareHit=(d,t)=>{T(d,{t,f:1500,f2:120,gl:0.16,type:'sine',a:0.001,d:0.3,v:0.24});N(d,{t,bp:2200,q:0.8,d:0.1,v:0.26});thump(d,t,0.4,60);};
/* the throw: gathering it, and letting go */
const MAT={goo:(d,t)=>bub(d,t,0.07,12,0.6),cream:(d,t)=>wet(d,t+0.1,0.2,500,1100),ink:(d,t)=>bub(d,t,0.07,12,0.6,120,300),venom:(d,t)=>N(d,{t,hp:3400,a:0.4,d:0.3,v:0.08}),water:(d,t)=>N(d,{t,lp:500,f2:2200,a:0.5,d:0.2,v:0.26,kind:'pink'}),fire:(d,t)=>flame(d,t,0.4,0.75),coin:(d,t)=>rep(8,i=>T(d,{t:t+i*0.08,f:rnd(2500,3800),type:'sine',a:0.001,d:0.08,v:0.045})),sud:(d,t)=>bub(d,t,0.05,18,0.6,400,1100),spore:(d,t)=>N(d,{t,bp:500,f2:1600,q:1,a:0.5,d:0.2,v:0.2,kind:'pink'}),gas:(d,t)=>N(d,{t,hp:2600,a:0.3,d:0.4,v:0.09}),snow:(d,t)=>{wind(d,t,0.36,0.75);crunch(d,t+0.4,0.2,1500,6000,10,0.2);},web:(d,t)=>creak(d,t,0.12,0.6,200,420,[900,2100],16),page:(d,t)=>pages(d,t,0.13,20,0.65),sock:(d,t)=>wet(d,t,0.22,300,900),drill:(d,t)=>T(d,{t,f:500,f2:1900,gl:0.6,type:'sawtooth',a:0.3,d:0.35,v:0.03,bp:2300,q:3}),string:(d,t)=>creak(d,t,0.12,0.5,140,260,[700,1600],14),dark:(d,t)=>AU.swell(d,{t,bp:200,bp2:1800,d:0.7,v:0.16}),soul:(d,t)=>wh(d,t,0.1,0.7),spark:(d,t)=>rep(5,i=>B(d,'zap',rnd(-3,5),t+i*0.12,0.16))};
R.bfCharge=(d,t,o)=>{(MAT[o.k]||MAT.goo)(d,t);const [f,s]=OW[o.id]||OW.slimeKing;V(d,{t:t+0.05,f:f*0.8,fm:f*1.15,f2:f*1.3,a:'u',b:'o',d:0.62,v:0.11,growl:20,size:s,air:0.9});T(d,{t,f:90,f2:260,gl:0.66,type:'sine',a:0.5,d:0.18,v:0.14});};
R.bfHurl=(d,t,o)=>{const [f,s]=OW[o.id]||OW.slimeKing;N(d,{t,bp:420,f2:2400,q:0.9,a:0.05,d:0.3,v:0.36,kind:'pink'});thump(d,t,0.36,64);V(d,{t,f:f*1.5,fm:f*1.9,f2:f*0.8,a:'a',b:'a',d:0.3,v:0.17,growl:30,size:s,air:0.8});B(d,'whistle',root(76),t+0.08,0.12,0.3,{to:9});};
R.snowSplat=(d,t)=>{N(d,{t,lp:2300,f2:260,a:0.002,d:0.28,v:0.42});thump(d,t,0.42,58);rep(6,i=>B(d,'pop',rnd(-7,3),t+0.06+Math.random()*0.3,0.24));wet(d,t+0.12,0.2,300,800);};
/* ---------- the air of the fourteen planets ---------- */
const pk=(f,q,v,rate,fm,o)=>Object.assign({kind:'pink',f,q,v,rate,fm,depth:0.5},o),lo=(f,v,rate)=>({kind:'brown',type:'lowpass',f,v,rate,depth:0.4});
Object.assign(AU.beds,{kSlime:[pk(420,3,0.05,0.22,0.35),pk(1700,0.7,0.01,0.1)],kSpore:[pk(520,1.4,0.05,0.07,0.25),{kind:'white',f:3800,q:2,v:0.006,rate:5,depth:0.4}],kVault:[pk(850,0.8,0.022,0.12),lo(140,0.05,0.09)],kCake:[pk(1100,0.8,0.02,0.11,0.2)],
  kWash:[lo(150,0.12,1.7),pk(620,1,0.035,0.42,0.3)],kFrost:[pk(900,1.6,0.08,0.13,0.4,{depth:0.8}),{kind:'white',type:'highpass',f:5200,v:0.007,rate:0.3}],kStage:[pk(700,0.6,0.03,0.2),lo(120,0.04,0.06)],kClinic:[{kind:'pink',f:2400,q:8,v:0.03,rate:0.06,depth:0.3},lo(110,0.07,0.12)],
  kBook:[{kind:'pink',type:'lowpass',f:380,v:0.03,rate:0.05},pk(1500,3,0.012,0.11,0.3)],kDeep:[{kind:'pink',type:'lowpass',f:420,v:0.1,rate:0.06},pk(300,1,0.05,0.17,0.35)],kWeb:[pk(480,4,0.05,0.09,0.3,{depth:0.8}),pk(1900,5,0.012,0.15,0.2)],kGrave:[pk(430,5,0.09,0.08,0.3,{depth:0.8}),pk(1300,4,0.018,0.12,0.25,{depth:0.8})],
  kPit:[pk(620,0.6,0.08,0.6,0.2),lo(90,0.16,0.14),pk(1300,0.7,0.025,1.4)],kVoid:[lo(70,0.2,0.07),{kind:'white',type:'highpass',f:7800,v:0.003,rate:0.2},pk(260,9,0.06,0.05,0.5,{depth:0.9})]});
const E=(n,f)=>{R['w_'+n]=f;};
const LV=(n,q)=>{const f=R[n];if(!f)return;R[n]=(d,t,o={})=>{const k=typeof q==='object'?q[o.id]||1:q,g=d.context.createGain();g.gain.value=k;g.connect(d);f(g,t,o);};};
/* the duel: it comes, and every letter answers a step higher */
R.duIn=(d,t,o)=>{B(d,'crash',-3,t,0.34);rep(4,i=>B(d,'taiko',-2+i,t+i*0.13,0.42));B(d,'tuba',root(33),t,0.4,0.6,{to:-3});N(d,{t,bp:300,f2:1500,q:0.8,a:0.35,d:0.3,v:0.24,kind:'pink'});if(o.k==='drop'||o.k==='swing')rep(3,i=>B(d,'chain',-4+i,t+0.1+i*0.12,0.3));};
R.duHit=(d,t,o)=>{const n=(o.i||1)-1,i=n%SCALE.length;B(d,'marimba',root(62)+SCALE[i]+12*Math.min(1,Math.floor(n/SCALE.length)),t,0.3,0.3);tok(d,t,0.2,WOOD,{k:0.8+i*0.08,low:110});};
LV('sealIn',{cakeQueen:1.5,lich:4,yeti:2,slimeKing:2});LV('bfShut',0.62);for(const [n,k] of [['chainSnap',0.6],['fireColumn',0.7],['lampClunk',0.6],['lightsOut',0.65],['bigSplash',0.7],['pageStorm',1.2],['whispers',1.2],['wetOpen',1.3]])LV(n,k);
E('kGloop',(d,t)=>{bub(d,t,0.06,5,0.5);B(d,'glug',rnd(-8,-2),t+0.2,0.3);});E('kBurp',(d,t)=>B(d,'burp',rnd(-8,-3),t,0.3));E('kPuff',(d,t)=>{N(d,{t,lp:1200,a:0.02,d:0.5,v:0.16,kind:'pink'});B(d,'pop',-8,t,0.24);});E('kWoody',(d,t)=>creak(d,t,0.16,1.1,52,38,[240,600,1200],9));
E('kReels',(d,t)=>{rep(9,(i,u)=>B(d,'tick',i%3*2,t+u*0.8,0.2));B(d,'bell',rnd(-3,3),t+0.94,0.2);});E('kOink',(d,t)=>rep(2,i=>V(d,{t:t+i*0.24,f:150,fm:210,f2:130,a:'o',b:'u',d:0.14,v:0.1,growl:38,size:1.1})));E('kSafe',(d,t)=>{slam(d,t,0.4,IRON,{k:0.6,low:50});rep(6,i=>tok(d,t+0.5+i*0.09,0.1,IRON,{k:3,low:0}));});
E('kTune',(d,t)=>{rep(6,i=>B(d,'mbox',root(72)+[0,0,2,0,5,3][i],t+[0,0.2,0.36,0.72,1.08,1.5][i],0.26,0.5));});E('kGiggle',(d,t)=>laugh(d,t,rnd(380,520),4,0.06,0.75,0.12));E('kHorn',(d,t)=>B(d,'kazoo',root(67),t,0.3,0.6,{to:-5}));
E('kDrum',(d,t)=>rep(8,i=>thump(d,t+i*0.2,0.2,62+(i%2)*10)));E('kSqueal',(d,t)=>{creak(d,t,0.12,0.8,300,190,[900,2100,3300],18);});E('kSteam',(d,t)=>{N(d,{t,hp:2400,a:0.03,d:0.8,v:0.14});B(d,'whistle',root(84),t,0.12,0.4,{to:-1});});
E('kMoan',(d,t)=>V(d,{t,f:64,fm:82,f2:52,a:'o',b:'u',d:1.5,v:0.12,growl:14,size:1.6,air:1.6}));E('kLaughTrack',(d,t)=>{rep(5,i=>laugh(d,t+Math.random()*0.3,rnd(130,330),5,0.03,rnd(0.8,1.2),0.12));rep(8,()=>B(d,'clap',rnd(-4,3),t+0.8+Math.random()*0.7,0.12));});E('kOrgan',(d,t)=>rep(5,i=>B(d,'calliope',root(67)+[0,-1,-2,-3,-7][i],t+i*0.26,0.2,0.24)));E('kCough',(d,t)=>rep(2,i=>V(d,{t:t+i*0.22,f:170,f2:120,a:'a',b:'a',d:0.09,v:0.07,air:3})));
E('kBeep',(d,t)=>rep(4,i=>T(d,{t:t+i*0.62,f:940,type:'sine',a:0.004,d:i===3?1.4:0.09,v:0.06})));E('kDrillFar',(d,t)=>{for(const q of [1,1.01])T(d,{t,f:800*q,f2:1500*q,gl:0.5,type:'sawtooth',a:0.1,h:0.6,d:0.4,v:0.02,bp:1700,q:3});V(d,{t:t+0.9,f:360,fm:520,f2:300,a:'a',b:'a',d:0.6,v:0.07,air:0.9});});E('kSuck',(d,t)=>{N(d,{t,bp:900,f2:1700,q:2,a:0.1,d:0.9,v:0.14});bub(d,t+0.3,0.05,9,0.6,300,900);});
E('kTurn',(d,t)=>{pages(d,t,0.12,5,0.3);B(d,'thud',2,t+0.4,0.2);});E('kPsst',(d,t)=>{N(d,{t,hp:4200,a:0.02,d:0.2,v:0.12});wh(d,t+0.3,0.09,0.9);});E('kGulls',(d,t)=>{T(d,{t,f:70,f2:52,gl:1.6,type:'sine',a:0.5,d:1.4,v:0.2,vib:2,vibd:4});});E('kHull',(d,t)=>creak(d,t,0.22,1.6,42,30,[160,380,800],6));
E('kSkit',(d,t)=>rep(12,i=>B(d,'tick',rnd(-4,5),t+i*0.05+Math.random()*0.02,0.22)));E('kThread',(d,t)=>B(d,'saw',root(64)+rnd(0,2),t,0.14,0.9,{to:0.5}));E('kToll',(d,t)=>B(d,'tubular',root(45),t,0.4,2));E('kChoir',(d,t)=>{for(const q of [0,3,6])B(d,'ooh',root(56)+q,t+q*0.05,0.14,1.4,{to:-0.5});});E('kKnock',(d,t)=>rep(3,i=>tok(d,t+i*0.3,0.34,BOARD,{k:0.8,low:70})));
E('kScream',(d,t)=>V(d,{t,f:420,fm:640,f2:240,a:'a',b:'a',d:1.3,v:0.07,air:1,growl:30}));E('kEruption',(d,t)=>{sub(d,t,0.4,1.8,40);flame(d,t+0.2,0.3,1.4);});E('kAnvil',(d,t)=>rep(3,i=>B(d,'anvil',-7,t+i*0.42,0.3)));E('kBeat',(d,t)=>{B(d,'heart',-6,t,0.7);B(d,'heart',-6,t+1,0.6);});E('kGlass',(d,t)=>rep(4,i=>I.glassbell(d,mtof(root(66)+[0,1,6,-5][i]),t+i*0.3,0.04)));E('kBreath',(d,t)=>{N(d,{t,bp:500,f2:900,q:1.4,a:0.9,d:0.5,v:0.2,kind:'pink',lin:true});N(d,{t:t+1.5,bp:800,f2:350,q:1.4,a:0.3,d:1.2,v:0.2,kind:'pink',lin:true});});
Object.assign(SFX.EV,{kSlime:[['kGloop',2,5,0.5,0.3],['kBurp',11,22,0.6,0.4],['belly',14,26,0.6,0.3]],kSpore:[['kPuff',4,8,0.5,0.3],['kWoody',10,18,0.6,0.4],['frog',7,14,0.6,0.3]],kVault:[['kReels',6,12,0.5,0.3],['kOink',12,22,0.6,0.5],['kSafe',16,28,0.7,0.5]],kCake:[['kTune',9,16,0.6,0.5],['kGiggle',8,16,0.6,0.5],['kHorn',18,30,0.7,0.4]],
  kWash:[['kDrum',5,9,0.5,0.3],['kSqueal',9,17,0.6,0.3],['kSteam',12,22,0.6,0.4]],kFrost:[['icecrack',4,9,0.6,0.6],['gust',6,12,0.4,0.3],['kMoan',16,28,0.7,0.7],['icicle',15,25,0.6,0.6]],kStage:[['kOrgan',9,16,0.6,0.6],['kLaughTrack',14,26,0.7,0.5],['kCough',10,18,0.6,0.5]],kClinic:[['kBeep',6,11,0.5,0.4],['kDrillFar',13,24,0.8,0.6],['kSuck',10,18,0.6,0.4]],
  kBook:[['kTurn',4,8,0.5,0.4],['kPsst',10,18,0.6,0.6],['creak',9,17,0.6,0.4]],kDeep:[['bubbles',1.5,4,0.5,0.4],['kGulls',10,18,0.7,0.7],['kHull',7,14,0.7,0.5]],kWeb:[['kSkit',4,8,0.5,0.4],['kThread',7,13,0.6,0.7],['whisper',13,24,0.6,0.7]],kGrave:[['kKnock',10,18,0.7,0.6],['kToll',18,30,0.8,0.8],['kChoir',12,22,0.7,0.8],['kPsst',9,17,0.6,0.7]],
  kPit:[['lava',1,3,0.6,0.3],['crackle',0.3,0.8,0.5,0.15],['kScream',18,32,0.9,0.7],['kEruption',11,20,0.7,0.4],['kAnvil',13,22,0.8,0.6]],kVoid:[['kBeat',5,9,0.6,0.5],['kGlass',8,15,0.7,0.8],['kBreath',11,19,0.6,0.7]]});
/* the buildings on his planet watch the fight: delighted when you are hurt, appalled when he is */
const CW={kSlime:(d,t,j)=>{if(j){bub(d,t,0.1,9,0.7,120,420);B(d,'burp',-7,t+0.3,0.3);laugh(d,t+0.5,150,3,0.05,0.7,0.16);}else{B(d,'glug',4,t,0.4);wet(d,t+0.08,0.14,300,700);}},
  kSpore:(d,t,j)=>{if(j){laugh(d,t,470,6,0.05,1.3,0.1);rep(4,i=>B(d,'pop',2+i*2,t+0.1+i*0.12,0.2));}else V(d,{t,f:420,fm:620,f2:300,a:'o',b:'u',d:0.35,v:0.08,air:1});},
  kVault:(d,t,j)=>{if(j){rep(3,i=>V(d,{t:t+i*0.15,f:170+i*24,fm:240,f2:140,a:'o',b:'u',d:0.11,v:0.09,growl:34,size:1.1}));rep(9,i=>B(d,'bell',rnd(2,12),t+0.35+i*0.06,0.13));}else slam(d,t,0.11,IRON,{k:0.8,low:60});},
  kCake:(d,t,j)=>{if(j){laugh(d,t,rnd(460,560),5,0.05,1.2,0.1);rep(6,i=>B(d,'clap',rnd(-2,4),t+0.3+i*0.11,0.16));B(d,'kazoo',root(72),t+0.9,0.18,0.3,{to:5});}else rep(3,i=>V(d,{t:t+i*0.03,f:300+i*90,f2:220+i*60,a:'a',b:'o',d:0.4,v:0.04,air:1.6}));},
  kWash:(d,t,j)=>{if(j){rep(5,i=>thump(d,t+i*0.11,0.2,70+(i%2)*22));B(d,'whistle',root(79),t+0.55,0.16,0.35,{to:6});}else{B(d,'spring',-3,t,0.3);rep(3,i=>tok(d,t+0.1+i*0.09,0.12,IRON,{k:2.4,low:0}));}},
  kFrost:(d,t,j)=>{if(j){V(d,{t,f:88,fm:120,f2:70,a:'a',b:'o',d:0.9,v:0.12,growl:22,size:1.5,air:1.4});rep(5,i=>B(d,'mbox',root(84)+rnd(0,9),t+0.3+i*0.09,0.13,0.3));}else rep(4,i=>I.glassbell(d,mtof(root(78)-i*3),t+i*0.07,0.04));},
  kStage:(d,t,j)=>{if(j){rep(5,i=>laugh(d,t+Math.random()*0.25,rnd(130,330),5,0.032,rnd(0.8,1.2),0.12));rep(9,()=>B(d,'clap',rnd(-4,3),t+0.6+Math.random()*0.7,0.13));}else rep(5,i=>V(d,{t:t+Math.random()*0.08,f:rnd(150,380),f2:rnd(120,260),a:'a',b:'o',d:0.6,v:0.035,air:2}));},
  kClinic:(d,t,j)=>{if(j){for(const q of [1,1.01])T(d,{t,f:900*q,f2:1900*q,gl:0.3,type:'sawtooth',a:0.05,h:0.3,d:0.25,v:0.025,bp:1900,q:3});laugh(d,t+0.35,210,4,0.05,0.9,0.14);}else rep(5,i=>B(d,'tick',i*2,t+i*0.05,0.24));},
  kBook:(d,t,j)=>{if(j){laugh(d,t,120,5,0.09,0.8,0.15);pages(d,t+0.2,0.1,6,0.5);}else{N(d,{t,hp:4200,a:0.02,d:0.45,v:0.14});B(d,'thud',1,t+0.3,0.2);}},
  kDeep:(d,t,j)=>{if(j){bub(d,t,0.08,14,0.9,200,900);laugh(d,t+0.15,95,4,0.1,0.65,0.18);}else{B(d,'tubular',root(50),t,0.22,1);creak(d,t+0.05,0.12,0.6,60,40,[200,480,900],7);}},
  kWeb:(d,t,j)=>{if(j){rep(14,i=>B(d,'tick',rnd(-2,8),t+i*0.04,0.2));laugh(d,t+0.25,560,5,0.035,1.5,0.09);}else V(d,{t,f:620,fm:760,f2:380,a:'i',b:'i',d:0.4,v:0.08,air:2,size:0.7});},
  kGrave:(d,t,j)=>{if(j){rep(10,i=>tok(d,t+i*0.055,0.14,BOARD,{k:1.8+Math.random()*0.7,low:0}));laugh(d,t+0.15,105,5,0.08,0.7,0.16);}else V(d,{t,f:230,fm:300,f2:120,a:'o',b:'u',d:0.8,v:0.12,air:2.4,size:1.2});},
  kPit:(d,t,j)=>{if(j){laugh(d,t,74,5,0.13,0.55,0.19);flame(d,t+0.1,0.22,0.9);}else{flame(d,t,0.16,0.5);V(d,{t,f:210,f2:120,a:'a',b:'o',d:0.45,v:0.08,growl:36,size:1.4});}},
  kVoid:(d,t,j)=>{if(j){V(d,{t,f:52,fm:78,f2:44,a:'o',b:'a',d:1.2,v:0.15,growl:12,size:1.9,air:1});rep(6,i=>tok(d,t+0.2+i*0.12,0.16,WOOD,{k:0.6,low:60}));}else rep(4,i=>I.glassbell(d,mtof(root(60)+[0,1,6,-6][i]),t+i*0.05,0.045));}};
// he is down: four volleys from the roofs, each a step higher, and the planet's own opinion on top
R.arFinale=(d,t,o)=>{const i=o.i||0;thump(d,t,0.2,58+i*8);N(d,{t,bp:500,f2:2600,q:0.8,a:0.02,d:0.3,v:0.12,kind:'pink'});B(d,'pop',-3+i*3,t+0.03,0.32);rep(6,k=>B(d,'pop',rnd(2,14),t+0.18+Math.random()*0.5,0.12));B(d,'marimba',root(67)+[0,4,7,12][i],t+0.05,0.26,0.4);if(i===3){B(d,'kazoo',root(79),t+0.2,0.2,0.5,{to:-12});const f=CW[o.st];if(f)f(d,t+0.35,0);}};
R.arCrowd=(d,t,o)=>{const f=CW[o.st];if(f)f(d,t,o.j);};
for(const n of ['sealBreak','bfOpen','bfShut','lightsOut','fireColumn','bigSplash','chainSnap','demonLaugh','stareHit','bellToll','wetOpen','clocheOff'])AU.PRI.add(n);
})();
