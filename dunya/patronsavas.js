/* ================= THE FIGHT WITH A RULER =================
   A ruler cannot simply be typed to death. First comes his own game (patronoyun.js), a different one for each of them. When it is won he
   hangs there open for a few seconds, and only then does he have a word of his own.
   Finish it and the next act begins, with a new trick; be too slow and he shuts again, but what you typed stays typed.
     g.bf   the fight: st 'pre' he is still what he was before he woke · 'intro' · 'shut' · 'open' · 'over'
     e.seal one of the things his game is played with · e.shut he cannot be typed · e.fx what is wrong with the letters of a word
   What each of them does is in patronmuhur.js (seals, tricks) and patrongiris.js (how each wakes up). */
const BF={},BF_IN={};
const bfN=g=>Math.ceil(planetNo(g)/ROOMS_PER_FLOOR),bfActs=f=>f<=2?3:f<=5?4:f<=9?5:f<=12?6:7;
const bfTab=(L,f)=>{for(let i=1;i<L.length;i++)if(f<=L[i][0]){const [a,x]=L[i-1],[b,y]=L[i];return x+(y-x)*clamp((f-a)/(b-a),0,1);}return L[L.length-1][1];};
// letters a second that the open moment is measured for
const bfCps=f=>bfTab([[1,2.1],[4,2.7],[8,3.5],[11,4.7],[14,6.1],[28,8]],f);
function bfWord(g,k,f){const L=k==='seal'?(f<=3?[3,4]:f<=6?[3,5]:f<=9?[3,6]:f<=12?[4,7]:[4,8]):(f<=2?[4,6]:f<=5?[5,8]:f<=8?[6,9]:f<=11?[7,11]:[8,14]);KIND['bf'+k]={len:L,spd:20,types:[0],r:22};
  if(g.mode==='text'&&k==='seal'&&g.shorts.length){for(let i=0;i<30;i++){const a=g.shorts[Math.floor(Math.random()*g.shorts.length)];if(!g.enemies.some(e=>e.answer===a||normChar(Array.from(e.answer)[0])===normChar(Array.from(a)[0])))return {answer:a,prompt:null};}return {answer:g.shorts[0],prompt:null};}
  return pickItem('bf'+k);}
function bfRoom(g){const f=bfN(g),rd=roadOf(planetNo(g));g.bf={id:rd.id,f,st:'pre',t:0,wait:0,k:0,total:Math.max(1,g.toSpawn),act:0,n0:0,q:0,done:0,emT:0,ei:0,gap:0,open:0,openM:1,trT:5,trI:0,kinT:5,kinN:0,fury:0,all:null,env:{},ambT:2,s:Math.random()*99};}
const bfFoes=g=>g.enemies.filter(e=>!e.dead&&!e.spell&&!e.boss&&!e.seal&&!e.warden).length;
const bfSealsOn=g=>g.enemies.filter(e=>e.seal&&!e.dead);
// the first guests are nearly gone, or have been standing around for too long
function bfReady(g){const b=g.bf;if(!b)return true;return g.toSpawn<=0&&(bfFoes(g)<=1||b.wait>9);}
const bfFoot=()=>afy()+Math.max(18,(playerPos().py-afy())*0.13);
// where he stands: feet on his own ground, unless he is one of those who do not need any
const BF_UP={lich:0.7,tome:0.9,kraken:0,widow:3.2,voidEye:3.6,puppet:0.25,demon:0};
function bfTop(g,r){const id=bossTh().id,B=BOSS_BOX[id],R=(typeof MS_RULER!=='undefined'&&MS_RULER[id])||{foot:B[1]},y=bfFoot()-R.foot*r*BP_U-(BF_UP[id]||0)*r,min=(W<640?142:62)-B[0]*r*BP_U;return Math.round(Math.max(min,y));}
function bfWake(e){const g=G,b=g.bf;if(!b||!e)return;const I=BF_IN[b.id];e.spawn=0;e._landed=1;e.shut=true;e.x=e.bx=W/2;e.by=e.y;e.hold=1;e.intro={t:0,d:I?I.d:0.5};b.st='intro';b.t=0;g.banner=null;}
function bfEv(L,e,u0,u){for(const [at,f] of L)if(at>=u0&&at<u)try{f(e);}catch(er){oops(er);}}
const bfCap=n=>Math.max(2,Math.min(n,8,Math.floor(W/112)));
// how much there is to do before he opens. n0 all of it, q what has not come out yet, done what is over
function bfCount(b){const f=b.f,n=f===1?2:f<=4?3:f<=8?4:f<=12?5:6;return bfCap(n+(b.act>=1?1:0)+(b.act>=2&&f<=9?1:0));}
function bfDeal(e,g){const b=g.bf,K=BF[b.id],n=K.n?K.n(b):bfCount(b);b.n0=b.re?Math.max(2,Math.ceil(n*0.6)):n;if(K.max&&K.max(b)===0)b.n0=n;b.q=b.n0;b.done=0;b.emT=0;b.ei=0;b.rp=null;b.jp=null;b.rpN=0;b.vl=null;if(K.start)K.start(b,e,g);AU.p('sealIn',{id:b.id,x:e.x,dur:1.2});}
function bfMake(e,g,i,n){const b=g.bf,K=BF[b.id],T=KIN_IX[b.id].small,s=makeEnemy(bfWord(g,'seal',b.f),false,'small',{type:T[Math.abs(i)%T.length],at:[e.x,e.y+e.r],child:true});
  Object.assign(s,{seal:true,child:true,hidden:false,mask:false,dive:false,zig:false,dashT:null,blinkT:null,sumT:null,caster:false,hoverY:null,mk:'fly',phases:null,si:i,sn:n||b.n0,bu:0,spawn:0.62,r:Math.round((W<640?23:clamp(H*0.04,27,36))*(K.size||1)),speed:0,x0:e.x,y0:e.y+e.r*0.4,actT:Math.max(3.4,9-b.f*0.38)*rand(0.8,1.3)+i*0.5,sk:Math.abs(i+(b.act||0)*2)%5,T:0,pin:!!K.pin});
  if(K.born)K.born(s,b,g);bfDress(s,g,'seal');const [X,Y]=K.spot(i,s.sn,s,e,b);if(K.emit&&i<90)K.emit(s,b,g,e);if(s.bu>=1){s.x=X;s.y=Y;}return s;}
/* what is wrong with the letters: decided once for a word */
function bfDress(e,g,kind){const b=g.bf,K=BF[b.id];let fx=K&&K.dress?K.dress(kind,b,g,e):null;if(g.mode==='text'&&kind==='word'&&fx)fx=Object.assign({},fx,{rev:0,mix:0,slot:0,grow:0,gap:0});
  // whoever walks the road a second time finds that they have learned from each other
  if(b.f>ROAD.length&&kind==='seal'&&Math.random()<0.4)fx=Object.assign({},fx||{},dPick(Math.random,[{sway:5},{gap:1},{tilt:0.3},{blink:1},{rev:g.mode!=='learn'?1:0}]));
  if(!fx){e.fx=null;return;}fx=Object.assign({},fx,{s:Math.random()*99,t0:g.playTime});if(g.mode==='learn')fx.rev=fx.mix=fx.gap=fx.slot=0;
  if(fx.rev){e.chars=e.chars.slice().reverse();}
  if(fx.gap){const n=e.chars.length,h=new Set();for(let i=0;i<Math.max(1,Math.round(n*0.34));i++)h.add(1+Math.floor(Math.random()*(n-1)));fx.gap=h;}
  e.fx=fx;}
function bfOpen(e,g){const b=g.bf;b.thr=null;b.st='open';e.shut=false;e.pow=null;e.lift=0;e.windup=0;e.barrage=0;if(e.fxA!==e.answer||!e.fxA){e.fxA=e.answer;e.chars=Array.from(e.answer);bfDress(e,g,'word');e.fxC=e.chars;}
  const n=e.chars.length-e.progress,hard=e.fx&&(e.fx.rev||e.fx.mix)?1.5:e.fx?1.2:1;b.open=b.openM=(2.1+n/bfCps(b.f)*1.5*hard)*(g.mode==='learn'?1.7:1)*(b.duWon===1?1.2:b.duWon===0?0.85:1);b.grace=1;e.stun=b.open;e.flash=0.12;
  const col=(BF[b.id]||{}).col||'#ffe066';g.shake=Math.max(g.shake||0,0.3);g.hitStop=Math.max(g.hitStop||0,0.06);bpRing(e.x,e.y,e.r*4.4,'#ffffff',0.5,9);bpRing(e.x,e.y,e.r*3,col,0.4,8);bpPuff(e.x,e.y,col,22,460,'shard');bpPuff(e.x,e.y,'#ffffff',12,380,'star');AU.p('bfOpen',{id:b.id,x:e.x,dur:1.4});}
function bfClose(e,g){const b=g.bf;b.duWon=null;{const n=Math.min(b.f<=3?1:2,4-bfShots(g));for(let i=0;i<n;i++)bfShot(e,b,{at:[e.x+(i-(n-1)/2)*e.r*2.4,e.y+e.r*0.5]});}b.st='shut';e.shut=true;e.stun=0;b.fury++;b.re=1;b.gap=0.8;b.n0=b.q=b.done=0;if(g.target===e)g.target=null;AU.p('bfShut',{id:b.id,x:e.x,dur:1});AU.p('windup',{id:b.id,x:e.x});bpRing(e.x,e.y,e.r*2.6,(BF[b.id]||{}).col||'#ff5a8a',0.4,7);e.roarT=0.6;}
// a word of his is finished and he is still there
function bfNext(e,g){const b=g.bf;if(!b)return;b.act++;b.thr=null;e.windup=0;b.st='shut';b.re=0;b.gap=1.5;b.duWon=null;b.n0=b.q=b.done=0;b.kinN=0;e.shut=true;e.stun=0;e.fxA=null;e.fx=null;b.trT=2.2;bfOuch(e,b);if(b.act>=e.phases.length-1){b.fury=Math.max(b.fury,1);if(!b.mad)bfMad(e,b,g);}if(e.walker||Math.abs(e.y-e.by)>20||Math.abs(e.x-e.bx)>W*0.12)b.hop={t:0,x:e.x,y:e.y};const K=BF[b.id];if(K&&K.next)K.next(e,b,g);}
// something hit him while he was closed: it only rings. but whatever was that strong takes a piece of his game along
function bfClank(e,by){const g=G,b=g.bf;e.doomed=false;if(e.intro)return;const L=bfSealsOn(g).filter(s=>!s.doomed);bpRing(e.x,e.y,e.r*2.6,'#ffffff',0.3,6);bpPuff(e.x,e.y,'#ffe9a0',12,360,'star');AU.p('bfClank',{x:e.x});e.flash=0.08;if(L.length)complete(L.find(s=>s.soul)||L[0],by);}
function bfEnd(g,e){const b=g.bf;if(!b||b.st==='over')return;b.st='over';b.all=null;b.t=0;g.toSpawn=0;const {px,py}=playerPos();for(const o of g.enemies){if(o===e||o.dead||o.warden)continue;o.dead=true;if(g.target===o)g.target=null;if(o.seal||o.spell)bpPuff(o.x,o.y,o.seal?(BF[b.id]||{}).col||'#fff':'#ffffff',9,260,'star');else{try{addCorpse(o);}catch(er){oops(er);}bpPuff(o.x,o.y,'#ffe9a0',8,220,'star');}}}
function bfSealDead(s,g){const b=g.bf;if(!b)return;if(s.du){duBeat(s,g);return;}const K=BF[b.id];b.done++;if(K&&K.dead)K.dead(s,b,g);else bpPuff(s.x,s.y,K?K.col:'#fff',16,340,'shard');AU.p('sealBreak',{id:b.id,x:s.x,i:b.done,n:b.n0});
  const e=g.enemies.find(o=>o.boss&&!o.dead);if(e){if(b.id!=='demon')(b.zip||(b.zip=[])).push({x:s.x,y:s.y,t:0});e.hurtT=0.25;}}
/* ---------- once a frame ---------- */
function bfStep(g,dt){const b=g.bf;if(!b)return;b.t+=dt;const K=BF[b.id]||{};if(b.zip){for(const z of b.zip)z.t+=dt*2.4;b.zip=b.zip.filter(z=>z.t<1);}
  if((b.ambT-=dt)<0&&b.st!=='over'){b.ambT=rand(2.4,5.5);AU.p('bfAmb',{id:b.id,x:rand(0,W),far:0.35,dur:2.5});}
  if(b.st==='pre'){const left=g.toSpawn+bfFoes(g);b.k+=(clamp(1-left/b.total,0,1)-b.k)*Math.min(1,dt*3);if(g.toSpawn<=0)b.wait+=dt;const I=BF_IN[b.id];if(I&&I.tick)I.tick(b,g,dt);return;}
  if(g.freeze>0)return;
  if(b.allT>0&&(b.allT-=dt)<=0)b.all=null;
  if(K.step)K.step(b,g,dt);bfDebStep(b,dt);if(b.ow&&(b.ow.t+=dt)>=b.ow.d)b.ow=null;if(b.mad)b.madT+=dt;
  if(b.st!=='shut'&&b.st!=='open')return;
  // his people keep dropping by, never many at a time
  const e=g.enemies.find(o=>o.boss&&!o.dead);if(!e)return;
  if((b.kinT-=dt)<0){b.kinT=Math.max(4.2,8-b.f*0.27)*rand(0.85,1.25);const cap=(b.f<=2?1:b.f<=8?2:3)+(b.mad&&b.f<=5?1:0);if(b.st==='shut'&&b.gap<=0&&!b.duel&&!b.bk&&bfFoes(g)<cap&&b.kinN<1+Math.floor(b.f/4)){b.kinN++;const m=makeEnemy(pickItem('small'),false,b.f>6&&Math.random()<0.25?'big':'small');m.hidden=false;bfDress(m,g,'kin');}}
  // whoever has just been hit gets a breath: no spitting, no trick, no visitor
  if(b.hp0!=null&&g.hp<b.hp0){b.spT=Math.max(b.spT??0,6);b.trT=Math.max(b.trT,4.5);b.kinT=Math.max(b.kinT||0,6);}b.hp0=g.hp;
  // between the big things he spits: a letter or two, straight at you. the late ones have enough to do as it is
  if(b.st==='shut'&&b.gap<=0&&!b.duel&&!b.bk&&!e.pow&&!b.cast&&b.f<=9&&b.id!=='slimeKing'&&b.id!=='drMolar'&&(b.spT=(b.spT??4)-dt*g.slow)<0){b.spT=bfTab([[2,5],[4,5.4],[6,8],[9,10]],b.f)*rand(0.85,1.2)*(b.mad?0.7:1);const L=bfShots(g),n=Math.min(1+(b.act>=1&&b.f<=5?1:0)+(b.mad?1:0),(b.f<=5?4:3)-L),P=bfLean(e,b)||{dx:0,dy:0};for(let i=0;i<n;i++)bfShot(e,b,{at:[e.x+P.dx+(i-(n-1)/2)*e.r*2.2,e.y+P.dy+e.r*0.4]});}
  if(b.st==='shut'&&b.gap<=0&&!b.duel&&!b.bk&&!e.pow&&!b.cast&&!b.fly&&(b.trT-=dt)<0){b.trT=Math.max(5.2,7.6-b.f*0.18)*rand(0.85,1.2)*(b.mad?0.75:1);const L=(K.tricks||[]).map((q,i)=>[q,i]).filter(q=>b.act>=q[0][0]);if(L.length){const [q,i]=L[b.trI++%L.length];try{bfCast(e,b,g,q,i);}catch(er){oops(er);}}}}
function bfBoss(e,g,dt){const b=g.bf;if(!b)return;
  if(e.intro){const p=e.intro,I=BF_IN[b.id],u0=p.t/p.d;p.t+=dt;const u=Math.min(1,p.t/p.d);if(I)bfEv(I.ev,e,u0-(u0===0?1e-6:0),p.t>=p.d?1.01:u);if(p.t>=p.d){e.intro=null;b.st='shut';b.t=0;b.gap=1;b.trT=6;bossRoar(e,1.2);AU.p('bossVoice',{id:b.id,x:e.x,dur:2.6});}e.hold=1;return;}
  if(b.hop){const h=b.hop;h.t+=dt/0.75;const u=Math.min(1,h.t),q=u*u*(3-2*u);e.x=h.x+(e.bx-h.x)*q;e.y=h.y+(e.by-h.y)*q;e.lift=Math.sin(u*Math.PI)*e.r*2;e.hold=1;if(u>=1){b.hop=null;e.lift=0;if(e.walker){g.shake=Math.max(g.shake||0,0.3);bpPuff(e.x,e.y+e.r*2,'rgba(214,196,220,0.85)',12,240,'smoke');AU.p('d_land',{x:e.x});}}return;}
  if(b.duel&&(b.duel.dead||!g.enemies.includes(b.duel)))b.duel=null;e.hold=b.gap>0||b.duel||b.bk?1:0;if(g.freeze>0)return;duBackStep(e,b,g,dt);bfCastStep(e,b,g,dt);bfThrowStep(e,b,g,dt);bfFlyStep(e,b,g,dt);
  const K=BF[b.id];
  if(b.st==='shut'){if(b.gap>0){b.gap-=dt;if(b.gap<=0)bfDeal(e,g);}else{const on=bfSealsOn(g).length,busy=K.busy&&K.busy(b);
      if(b.q>0&&!b.vl&&(on===0&&b.emT>0.35&&(b.emT=0.35),(b.emT-=dt*g.slow)<=0)&&on<(K.max?K.max(b):99)){b.q--;bfMake(e,g,b.ei++,b.n0);b.emT=K.every?K.every(b):0.2;}
      else if(b.q<=0&&!on&&!busy&&!b.bk){if(!duDue(b,e))bfOpen(e,g);else if(!e.pow&&!b.cast&&!b.fly)duStart(e,b,g);}}}
  else if(b.st==='open'){b.open-=dt;e.stun=Math.max(0.05,b.open);if(b.open<=0){if(b.grace&&g.target===e&&e.chars.length-e.progress<=3){b.grace=0;b.open=1.3;}else bfClose(e,g);}}
  if(K.tick&&g.state==='play')K.tick(b,e,g,dt);}
function bfSeal(s,g,dt){if(s.du){s.air=null;s.stun=0;s.windup=0;s.wob+=dt*4;if(s.hurtT>0)s.hurtT-=dt;duStep(s,g,dt);return;}const b=g.bf,K=b&&BF[b.id];s.air=null;s.stun=0;s.windup=0;if(!K){s.dead=true;return;}
  s.wob+=dt*4;s.spawn=Math.max(0,s.spawn-dt*2.5);if(s.flash>0)s.flash=Math.max(0,s.flash-dt);else if(s.flash<0)s.flash=Math.min(0,s.flash+dt);if(s.hurtT>0)s.hurtT-=dt;if(s.casting>0)s.casting-=dt;
  if(g.freeze>0)return;if(s.spawn<=0.5)s.bu=Math.min(1,s.bu+dt*1.9);s.T=(s.T||0)+dt*g.slow;const e=g.enemies.find(o=>o.boss&&!o.dead);if(!e)return;
  const [X,Y]=K.spot(s.si,s.sn,s,e,b),u=s.bu,q=u<1?1-Math.pow(1-u,3):1;s.x=K.free?s.x0+(X-s.x0)*q:clamp(s.x0+(X-s.x0)*q,34,W-34);s.y=s.y0+(Y-s.y0)*q-(K.arc??90)*Math.sin(q*Math.PI)*(u<1?1:0);
  if(!K.free){const {px,py}=playerPos(),dd=Math.hypot(s.x-px,s.y-py);if(dd<150&&s.y>py-150)s.y=py-150;}
  if(K.each){K.each(s,b,g,e,dt);if(s.dead||g.state!=='play')return;}
  if(s.fx&&s.fx.grow&&g.target!==s&&(s.gT=(s.gT||0)+dt)>5.5&&s.grown!==3){s.gT=0;s.grown=(s.grown||0)+1;s.chars=s.chars.concat(s.chars[s.chars.length-1]);s.popAt=performance.now();AU.p('coins',{x:s.x});bpPuff(s.x,s.y,'#ffc83a',8,220,'coin');}
  if(K.act!==null&&s.bu>=1&&(s.actT-=dt)<0){const sp=g.enemies.filter(x=>x.spell&&!x.dead).length;if(sp>=(b.f<=3?2:b.f<=7?3:5)){s.actT=0.8;return;}s.actT=Math.max(4.2,10-b.f*0.42)*rand(0.85,1.25)/(1+0.08*Math.min(4,b.fury));s.hitA=0.5;if(K.act)K.act(s,b,g,e);else bfShot(s,b);}if(s.hitA>0)s.hitA-=dt;}
function bfShot(s,b,o={}){castSpell(s,Object.assign({letter:true,look:SPELL_LOOK[b.id],at:[s.x,s.y+s.r*0.6]},o));return G.lastSpell;}
/* ---------- pictures ---------- */
const bfSt={c:null};
// a small box of brushes on the live screen; the same words as in patronyuva.js
function bfBr(c){return {c,f:(p,col,lw=1.6,d=3)=>dFill(c,p,col,{d,lw}),l:(L,col,lw)=>{c.lineCap=c.lineJoin='round';c.strokeStyle=col;c.lineWidth=lw;c.beginPath();if(L.length===3){c.moveTo(...L[0]);c.quadraticCurveTo(2*L[1][0]-(L[0][0]+L[2][0])/2,2*L[1][1]-(L[0][1]+L[2][1])/2,...L[2]);}else for(const q of L)c.lineTo(q[0],q[1]);c.stroke();},
  dot:(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();},el:(x,y,a,b,col,ro=0)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,ro,0,TAU);c.fill();},in:(p,fn)=>{c.save();c.clip(p);fn();c.restore();}};}
function bfGlow(c,x,y,r,col,a){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a;c.drawImage(glowSpr(col),x-r,y-r,r*2,r*2);c.restore();}
function drawSeal(s,g,t){if(s.du){duDraw(s,g,t);return;}const b=g.bf,K=b&&BF[b.id];if(!K||s.spawn>0.62)return;if(K.draw){K.draw(ctx,s,t,b,g);return;}if(s.under)return;const c=ctx,z=s.r/20,H0=K.box||[34,34],pop=s.bu<1?0.3+0.7*s.bu:1,sh=s.missAt?Math.max(0,1-(performance.now()-s.missAt)/260):0,hk=s.flash>0?1:0;s.vr=s.r*1.15;
  const p=s.progress/Math.max(1,s.chars.length);c.save();c.translate(s.x+(sh?Math.sin(t*80)*5*sh:0)+(p>0?Math.sin(t*60)*p*1.6:0),s.y);if(K.rise&&(s.up??1)<1){const gy=s.r*0.95;c.beginPath();c.rect(-s.r*3,-s.r*5,s.r*6,s.r*5+gy);c.clip();c.translate(0,(1-s.up)*s.r*2.2);}if(K.pose)K.pose(c,s,t,b);const q=pop*(1+(s.hitA>0?Math.sin(s.hitA/0.5*Math.PI)*0.22:0)+(s.doomed?0:0));
  if(!K.noShadow){const gy=K.floor?s.r*0.95:Math.max(30,Math.min(afy()+60-s.y+s.r,240)),w=s.r*1.3;c.globalAlpha=0.5;c.drawImage(softSpr('foot',0,'rgba(36,10,72,0.55)','rgba(36,10,72,0.28)','rgba(36,10,72,0)'),-w,gy-w*0.26,w*2,w*0.52);c.globalAlpha=1;}
  if(K.glow)bfGlow(c,0,0,s.r*2.4,K.glow,0.3+0.1*Math.sin(t*3+s.si));c.scale(q,q);
  const S=animSpr(s,'_sl',K.live?'':Math.floor(p*4)+'|'+(s.phase||0),K.fps||12,H0[0]*z,H0[1]*z,DPR,()=>{ctx.scale(z,z);ctx.lineJoin=ctx.lineCap='round';K.art(bfBr(ctx),s,s.T||0,p,b);});if(hk)c.filter='none';animBlit(c,S);
  if(hk){c.globalCompositeOperation='lighter';c.globalAlpha=0.5;animBlit(c,S);}c.restore();if(K.live2)K.live2(c,s,t,z*pop,b);}
function bfBack(g,t){const b=g.bf;if(!b)return;const c=ctx,K=BF[b.id]||{};if(b.st==='pre'){const I=BF_IN[b.id];if(I&&I.pre&&!(bgTrans&&bgTrans.gate)){const r=bossR(g);c.save();try{I.pre(c,W/2,bfFoot(),r*BP_U,t,b,g);}catch(er){oops(er);}c.restore();}return;}
  const e=g.enemies.find(o=>o.boss&&!o.dead);if(K.back){c.save();try{K.back(c,b,g,t,e);}catch(er){oops(er);}c.restore();}if(!e)return;if(b.mad){c.save();bfMadBack(c,b,e,t);c.restore();}const P0=bfBody(e,b)||{dx:0,dy:0};
  if(b.st==='shut'&&!e.intro){const q=e.r*(3.2+0.12*Math.sin(t*3));bfGlow(c,e.x+P0.dx,e.y+P0.dy,q,K.col||'#ff5ac8',0.32);}else if(b.st==='open')bfGlow(c,e.x,e.y,e.r*(3.4+0.3*Math.sin(t*9)),'#fff2b0',0.42);}
function bfIntroDraw(e,g,t){const b=g.bf,I=BF_IN[b.id],u=clamp(e.intro.t/e.intro.d,0,1),r=e.r,U=r*BP_U;const body=(o={})=>{const fy=bfFootOf(e);ctx.save();ctx.translate(e.x+(o.dx||0),fy+(o.dy||0));if(o.rot)ctx.rotate(o.rot);ctx.scale(o.sx??1,o.sy??1);ctx.translate(-e.x,-fy);if(o.a!=null)ctx.globalAlpha=o.a;drawEnemy0(e,g,t);ctx.restore();};
  ctx.save();try{if(I)I.draw(ctx,e.x,bfFootOf(e),U,t,u,body,b,g,e);else body();}catch(er){oops(er);}ctx.restore();}
const bfFootOf=e=>e.y+((MS_RULER[etype(e).id]||{foot:22}).foot)*e.r*BP_U;
// after the monsters, before the words
function bfFront(g,t){const b=g.bf;if(!b)return;const c=ctx,K=BF[b.id]||{},e0=g.enemies.find(o=>o.boss&&!o.dead);if(b.zip){const e=g.enemies.find(o=>o.boss&&!o.dead),P=e&&bfBody(e,b)||{dx:0,dy:0};if(e)for(const z of b.zip){const u=z.t*z.t,x=z.x+(e.x+P.dx-z.x)*u,y=z.y+(e.y+P.dy-z.y)*u-Math.sin(u*Math.PI)*60;bfGlow(c,x,y,30,K.col||'#fff',0.9);c.fillStyle='#fff';c.beginPath();c.arc(x,y,4,0,TAU);c.fill();}}
  if(K.front){c.save();try{K.front(c,b,g,t,e0);}catch(er){oops(er);}c.restore();}if(b.deb)bfDebDraw(c,b);duFront(c,b,g,t,e0);bfCastDraw(g,t);bfThrowDraw(c,b,g,t,e0);}
function bfOver(g,t){const b=g.bf;if(!b)return;const c=ctx,K=BF[b.id]||{};const e=g.enemies.find(o=>o.boss&&!o.dead);
  // how long he stays open: a bar that runs out under his word
  if(b.st==='open'&&e&&e.lg&&g.state!=='pause'){const q=e.lg,x=q.x0+(e.lbDx||0),w=q.x1-q.x0,y=q.top+(e.lbDy||0)+q.h+7,k=clamp(b.open/b.openM,0,1),hot=k<0.3;rr(c,x-2,y-2,w+4,11,6);c.fillStyle=C.ink;c.fill();c.save();rr(c,x,y,w,7,4);c.clip();c.fillStyle='#3a2458';c.fillRect(x,y,w,7);c.fillStyle=hot?(Math.sin(t*22)>0?'#ff4a5a':'#ffb0a0'):'#ffd84a';c.fillRect(x+w*(1-k)/2,y,w*k,7);c.fillStyle='rgba(255,255,255,0.5)';c.fillRect(x+w*(1-k)/2,y+1,w*k,2);c.restore();}
  if(K.over)K.over(c,b,g,t);}
const bfDark=g=>{const b=g.bf;return b&&(g.state==='play'||g.state==='pause')?(b.dark||0)*(b.dark<0.9?0.74:0.92):0;};
// under his life: one little lock for each thing that still keeps him closed
function bfPips(g,x,y,w,t){const b=g.bf;if(!b||b.st==='pre'||b.st==='over')return;const n=b.n0||0,on=n-(b.done||0),K=BF[b.id]||{},c=ctx;if(b.st==='open'){for(let i=0;i<3;i++){const q=(t*1.6+i*0.2)%1;c.globalAlpha=1-q*0.6;c.fillStyle='#ffd84a';c.strokeStyle=C.ink;c.lineWidth=2.4;const X=x+w/2,Y=y+4+i*6-q*3;c.beginPath();c.moveTo(X-9,Y+6);c.lineTo(X,Y);c.lineTo(X+9,Y+6);c.stroke();}c.globalAlpha=1;return;}
  for(let i=0;i<n;i++){const X=x+w/2+(i-(n-1)/2)*20,Y=y+8,shut=i<on;c.lineWidth=2.6;c.strokeStyle=C.ink;c.beginPath();if(shut)c.arc(X,Y-3,4,Math.PI,0);else c.arc(X+4,Y-4.4,4,Math.PI*0.95,-0.2);c.stroke();c.lineWidth=1.4;c.strokeStyle=shut?'#e8e0f0':'#7a6a90';c.stroke();rr(c,X-6.5,Y-3,13,10,3);c.fillStyle=shut?K.col||'#ffcf3a':'#3a2c58';c.fill();c.lineWidth=2.2;c.strokeStyle=C.ink;c.stroke();if(shut){c.fillStyle=C.ink;c.beginPath();c.arc(X,Y+1.4,1.7,0,TAU);c.fill();}}}

/* ================= WORDS THAT HAVE BEEN TAMPERED WITH =================
   The usual plate, but every letter is set by itself. What fx can hold:
     rev typed from the last letter back · mix the rest is out of order · gap some letters only show when it is their turn
     a how visible · blink now and then hardly there · sway / shake / spin letters move · tilt the plate rocks · flip upside down · mir mirrored
     tiny · ghost doubles that are not there · slot letters still rolling · burn they go up in smoke from the end · goo frost web stains: what lies on top · col plate colour */
const BF_W=new Map();function bfCw(ch,fs){const k=fs+ch;let w=BF_W.get(k);if(w==null){if(BF_W.size>900)BF_W.clear();ctx.font=`900 ${fs}px ${FONT_W}`;w=ctx.measureText(ch).width;BF_W.set(k,w);}return w;}
typeof document!=='undefined'&&document.fonts&&document.fonts.addEventListener&&document.fonts.addEventListener('loadingdone',()=>BF_W.clear());
function bfFxOf(e,g){const b=g.bf;if(!b||e.spell||e.warden)return e.fx||null;const A=b.all;return A&&!(e.boss&&A.noBoss)?(e.fx?Object.assign({},A,e.fx):A):e.fx||null;}
function bfGeom(e,g,fx,R,bob,fs,isT,bd,rv,learn){if(fx.tiny)fs=Math.max(11,Math.round(fs*0.64));const n=e.chars.length,ord=[];if(fx.rev)for(let i=n-1;i>=0;i--)ord.push(i);else{for(let i=0;i<e.progress;i++)ord.push(i);const r=[];for(let i=e.progress;i<n;i++)r.push(i);if(fx.mix&&r.length>2){const s=fx.s||0;r.sort((x,y)=>srand(x*7.3+s)-srand(y*7.3+s));}ord.push(...r);}
  // set like any other word: letter against letter. only the one whose turn it is has some air round it
  const key=isT||fx.rev||fx.mix||fx.mir||fx.flip,sp=fx.spin?1.5:0,P=e.progress,wd=(i,k)=>{const cw=fx.gap&&fx.gap.has&&fx.gap.has(i)&&i>P?bfCw('•',fs):bfCw(e.chars[i],fs);return [key&&i===P&&k?5:0,cw,(key&&i===P?5:0)+sp];},sum=()=>ord.reduce((a,i,k)=>{const q=wd(i,k);return a+q[0]+q[1]+(k<n-1?q[2]:0);},0);let w=sum();if(w>W-80){fs=Math.max(9,Math.floor(fs*(W-80)/w));w=sum();}
  let x=0;const gl=ord.map((i,k)=>{const [a,cw,z]=wd(i,k),o=[i,(!learn||e.chars[i]===' '||e.hint||i<=e.progress)?e.chars[i]:'_',x+a,cw];x+=a+cw+z;return o;});
  const lx=clamp(e.x-w/2,16,W-w-14-bd*20),h=fs+14;return {gap:0,kg:0,fs,typed:'',rest:'',w,wT:0,lx,h,top:e.pin?e.y-h/2:e.y+R+9+bob,x0:lx-12,x1:lx+w+12+(bd?bd*20+6:0),rv,bd,fx,gl};}
function bfLabel(q,ly,o){const {fs,w,lx,fx,gl}=q,c=ctx,{isT,pop,mk,now,g,e}=o,t=now/1000,s=fx.s||e.wob*0.01,x0=lx-10,y0=ly-fs-3,W0=w+20,H0=fs+14,P=e.progress,n=e.chars.length,cx=lx+w/2,cy=y0+H0/2,I=C.ink;let al=o.a;
  if(fx.a!=null)al*=isT?Math.max(fx.aT??0.62,fx.a):fx.a*(0.85+0.15*Math.sin(t*2+s));
  if(fx.blink){const v=(t*0.46+s)%1,k=v<0.6?1:v<0.66?1-(v-0.6)/0.06:v>0.94?(v-0.94)/0.06:0;al*=Math.max(isT?0.3:0.05,k);}
  if(fx.sonar){const {px,py}=playerPos(),d=Math.hypot(cx-px,cy-py)-(g.bf&&g.bf.sonR!=null?g.bf.sonR:0),k=d>30?0:Math.exp(d/520);al*=Math.max(isT?0.5:0.1,k);}
  c.translate(cx,cy);if(fx.tilt)c.rotate(Math.sin(t*(fx.tv||1.1)+s)*fx.tilt);if(fx.flip)c.rotate(Math.PI*Math.min(1,(g.playTime-(fx.t0||0))*2));if(fx.mir)c.scale(-1,1);c.translate(-cx,-cy);c.font=`900 ${fs}px ${FONT_W}`;c.lineJoin='round';
  if(fx.ghost&&!isT)for(const k of [-1,1]){const dx=k*(18+9*Math.sin(t*1.3+s+k)),dy=9*Math.sin(t*1.9+s+k*2);c.globalAlpha=al*0.34;rr(c,x0+dx,y0+dy,W0,H0,11);c.fillStyle=k<0?'#ff9ae0':'#9affd0';c.fill();c.fillStyle=I;for(const [i,ch,gx] of gl)c.fillText(ch,lx+gx+dx,ly+dy);}
  c.globalAlpha=al;const base=mk>0?'#ffb0b8':isT?C.yellow:fx.col||C.cream;
  rr(c,x0,y0,W0,H0,11);ink(c,base,3);c.save();rr(c,x0,y0,W0,H0,11);c.clip();c.fillStyle='rgba(60,20,60,0.18)';c.fillRect(x0,y0+H0-5,W0,5);c.fillStyle='rgba(255,255,255,0.6)';c.fillRect(x0+7,y0+2.6,W0-14,1.8);
  if(P>0){c.fillStyle='#1b0d2e';for(const [i,,gx,gw] of gl)if(i<P)c.fillRect(lx+gx-(gx===0?11:2.2),y0,gw+(gx===0?13:4.4)+(gx+gw>=w-1?10:0),H0);}c.restore();
  const age=g.playTime-(fx.t0||0),bn=fx.burn?Math.min(n-Math.max(1,P+1),Math.max(0,Math.floor((age-2.2)/fx.burn))):0;
  for(const [i,ch0,gx,gw] of gl){const nx=i===P,dn=i<P,X=lx+gx+gw/2;let ch=ch0,dx=0,dy=0,ro=0,a=1;
    if(!dn){if(fx.sway)dy+=Math.sin(t*3.1+gx*0.03+s)*fx.sway*0.6;if(fx.hang)dy+=(srand(i*3.7+s)-0.5)*fx.hang*0.35+Math.sin(t*2+i*0.6);if(fx.shake&&!(g.freeze>0)){dx+=(srand(i+Math.floor(t*40))-0.5)*fx.shake;dy+=(srand(i*2+Math.floor(t*40))-0.5)*fx.shake;}
      if(fx.spin&&!nx)ro=t*fx.spin*(i%2?1:-1)+i;if(fx.gap&&fx.gap.has&&fx.gap.has(i)&&!nx){ch='•';a=0.55;}
      if(fx.slot&&age<0.35+i*0.17){ch=e.chars[Math.floor(srand(i*5+Math.floor(t*22))*n)];dy+=((t*9+i*0.3)%1-0.5)*fs*0.5;a=0.75;}
      if(bn&&i>=n-bn&&!nx){ch='▪';a=0.5;}}
    c.save();c.translate(X+dx,ly-fs*0.34+dy);if(ro)c.rotate(ro);
    if(nx&&(isT||fx.rev||fx.mix||fx.mir||fx.flip)){const kw=gw+7,kh=H0-6.6,ky=y0+3.3-(ly-fs*0.34);c.globalAlpha=al*(isT?1:0.75);rr(c,-kw/2,ky,kw,kh,6);c.fillStyle='#ff3fa4';c.fill();c.lineWidth=2;c.strokeStyle=I;c.stroke();rr(c,-kw/2+1,ky+1,kw-2,kh-5,5);c.fillStyle='#fffdf2';c.fill();}
    c.globalAlpha=al*a;c.fillStyle=dn?'#b6f95a':o.ink2;c.fillText(ch,-gw/2-(ch!==ch0?(bfCw(ch,fs)-gw)/2:0),fs*0.34);c.font=`900 ${fs}px ${FONT_W}`;c.restore();
    // where to begin, when that is not where you would think
    if(nx&&(fx.rev||fx.mix||fx.mir||fx.flip)){const yy=y0-7-Math.abs(Math.sin(t*5))*4;c.fillStyle='#ff3fa4';c.strokeStyle=I;c.lineWidth=2.4;c.beginPath();c.moveTo(X-6,yy-7);c.lineTo(X+6,yy-7);c.lineTo(X,yy+1);c.closePath();c.stroke();c.fill();}}
  c.globalAlpha=al;
  if(fx.burn&&bn>0){const L=gl.filter(q2=>q2[0]>=n-bn&&q2[0]!==P);for(const [i,,gx,gw] of L.slice(0,5))fireAt(c,lx+gx+gw/2,ly+2,fs*0.52,'#ff9a2a',t,i);}
  if(fx.goo){for(let i=0;i<3;i++){const u=clamp((age-0.4-i*0.45)/1.9,0,1);if(u>=1||P>0)continue;const X=x0+W0*(0.4+0.24*i),Y=y0+u*u*H0*1.5,r=H0*0.42*(1-u*0.4);c.globalAlpha=al*(1-u*u)*0.94;c.fillStyle=I;c.beginPath();c.ellipse(X,Y+H0*0.3,r+2,r*1.15+2,0,0,TAU);c.fill();c.fillStyle=fx.goo;c.beginPath();c.ellipse(X,Y+H0*0.3,r,r*1.15,0,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,0.65)';c.beginPath();c.ellipse(X-r*0.35,Y+H0*0.1,r*0.22,r*0.34,0.4,0,TAU);c.fill();}}
  if(fx.frost){const k=(1-P/n)*(isT?0.3:0.5);if(k>0.05){c.globalAlpha=al*k;c.save();rr(c,x0,y0,W0,H0,11);c.clip();c.fillStyle='#dff6ff';c.fillRect(x0,y0,W0,H0);c.strokeStyle='#ffffff';c.lineWidth=1.6;for(let i=0;i<9;i++){const X=x0+srand(i+s)*W0,Y=y0+srand(i*3+s)*H0,r=5+6*srand(i*5);c.beginPath();for(let j=0;j<3;j++){const an=j*Math.PI/3+i;c.moveTo(X-Math.cos(an)*r,Y-Math.sin(an)*r);c.lineTo(X+Math.cos(an)*r,Y+Math.sin(an)*r);}c.stroke();}c.restore();c.globalAlpha=al;c.fillStyle='#e8faff';c.strokeStyle=I;c.lineWidth=1.8;for(let i=0;i<Math.floor(W0/16);i++){const X=x0+9+i*16,h2=6+7*srand(i*2+s);c.beginPath();c.moveTo(X-4.5,y0+H0);c.lineTo(X,y0+H0+h2);c.lineTo(X+4.5,y0+H0);c.stroke();c.fill();}}}
  if(fx.web){c.globalAlpha=al*0.85;c.strokeStyle='#fbf6ff';c.lineWidth=1.8;c.beginPath();for(let i=0;i<5;i++){const X=x0+W0*(i+0.3)/5;c.moveTo(X-H0*0.3,y0-2);c.lineTo(X+H0*0.32,y0+H0+2);if(i%2){c.moveTo(X+H0*0.4,y0-2);c.lineTo(X-H0*0.2,y0+H0+2);}}c.stroke();}
  if(fx.hang){c.globalAlpha=al*0.6;c.strokeStyle='rgba(255,244,220,0.9)';c.lineWidth=1.2;c.beginPath();for(const [i,,gx,gw] of gl)if(i>=P){const X=lx+gx+gw/2;c.moveTo(X,y0+3);c.lineTo(X+Math.sin(t+i)*2,y0-34);}c.stroke();}
  c.globalAlpha=o.a;}

/* ---------- things thrown at the glass ---------- */
/* ---------- things thrown at the glass ----------
   Never twice running from the same side, in the same number or in the same shape. bfVary deals the cards: one of n, not the last one. */
// all n come round before any of them comes back
const BF_BAG={};function bfVary(k,n){let b=BF_BAG[k];if(!b||!b.L.length){const last=b?b.v:-1,L=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[L[i],L[j]]=[L[j],L[i]];}if(n>1&&L[n-1]===last)L.unshift(L.pop());b=BF_BAG[k]={L,v:-1};}return b.v=b.L.pop();}
// how one throw spreads: hits as [x, y, size, delay, shape, angle], in parts of the screen
const BF_THROW=[
  ()=>{const L=[];for(let i=0;i<5;i++)L.push([0.1+0.2*((i*2)%5)+rand(-0.06,0.06),rand(0.16,0.66),rand(0.09,0.15),i*0.13]);return L;},
  ()=>{const x=rand(0.26,0.74),y=rand(0.34,0.56),L=[[x,y,0.27,0.1,'star']];for(let i=0;i<3;i++)L.push([(x+0.3+i*0.2)%1,rand(0.12,0.8),rand(0.04,0.07),0.3+i*0.1,'round']);return L;},
  ()=>{const f=Math.random()<0.5,L=[];for(let i=0;i<6;i++)L.push([f?0.08+i*0.17:0.92-i*0.17,0.14+i*0.13+rand(-0.04,0.04),0.07+0.012*i,i*0.09,'star']);return L;},
  ()=>{const s=Math.random()<0.5?0:0.56,L=[];for(let i=0;i<4;i++)L.push([s+0.06+0.32*(i%2)+rand(0,0.08),0.2+0.44*(i>>1)+rand(-0.06,0.06),rand(0.12,0.17),i*0.12,i?'star':'round']);return L;},
  ()=>{const L=[];for(let i=0;i<7;i++)L.push([0.06+i*0.147,rand(0.02,0.12),rand(0.08,0.12),Math.abs(i-3)*0.07,'run']);return L;},
  ()=>{const L=[];for(let i=0;i<8;i++){const a=i/8*TAU+rand(-0.2,0.2);L.push([0.5+Math.cos(a)*0.44,0.46+Math.sin(a)*0.4,rand(0.07,0.11),i*0.07]);}return L;},
  ()=>{const a=rand(-0.35,0.35),L=[];for(let i=0;i<3;i++)L.push([rand(0.3,0.7),0.22+i*0.25+rand(-0.04,0.04),0.09,i*0.24,'smear',i%2?a:Math.PI+a]);return L;},
  ()=>{const L=[];for(let i=0;i<4;i++)L.push([0.14+0.24*i+rand(-0.05,0.05),i%2?rand(0.16,0.3):rand(0.42,0.6),rand(0.1,0.13),i*0.22,'hand',rand(-0.4,0.4)]);return L;},
];
function bfSplat(g,key,cols){const L=BF_THROW[bfVary('throw',BF_THROW.length)](),e=g.enemies.find(q=>q.boss&&!q.dead),m=Math.min(W,H),end=rand(2.3,3);
  g.bf.spl={t:-0.46,max:end+1.6,cols,L:L.map(([x,y,q,d,k,a],i)=>({x:x*W,y:y*H,q:q*m,d,k:k||(Math.random()<0.6?'star':'round'),a:a||0,x0:g.bf.ballAt?g.bf.ballAt[0]:e?e.x:W/2,y0:g.bf.ballAt?g.bf.ballAt[1]:e?e.y:H*0.3,out:Math.floor(Math.random()*3),end:end+rand(-0.4,0.5)}))};}
// one hit, painted where it lies: the shape, its rim of shade and its rim of light
function bfBlob(k,q,ang,cols){const z=0.75,r=q*z,ex=k==='smear'?4.4:2.5,w=Math.ceil(r*ex*2),up=r*2.3,h=Math.ceil(up+r*(k==='run'?4.6:k==='smear'?2.6:3.6)),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),P=new Path2D(),X=w/2,Y=up;x.lineJoin=x.lineCap='round';
  const loop=(L,o=P)=>{const n=L.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];o.moveTo(...m(L[n-1],L[0]));for(let i=0;i<n;i++)o.quadraticCurveTo(L[i][0],L[i][1],...m(L[i],L[(i+1)%n]));o.closePath();};
  const run=(dx,y,l,a)=>loop([[dx-a*2.6,y-a],[dx-a*1.2,y+r*0.35],[dx-a*0.7,y+l*0.7],[dx-a*1.5,y+l],[dx-a*1.2,y+l+a*2],[dx+a*1.2,y+l+a*2],[dx+a*1.5,y+l],[dx+a*0.7,y+l*0.7],[dx+a*1.2,y+r*0.35],[dx+a*2.6,y-a]]);
  const dot=(a,b,s,an)=>{P.moveTo(a+Math.cos(an)*s*1.25,b+Math.sin(an)*s*1.25);P.ellipse(a,b,s*1.25,s*0.9,an,0,TAU);};
  if(k==='smear'){const C0=Math.cos(ang),S0=Math.sin(ang)*0.6,N=9,A=[],Z=[];for(let i=0;i<=N;i++){const u=i/N,wd=r*(0.95*Math.pow(1-u,0.55)+0.06)*rand(0.85,1.15),cx=X+C0*(u*2-1)*r*3.5,cy=Y+S0*(u*2-1)*r*3.5+Math.sin(u*3)*r*0.2;A.push([cx-S0*wd,cy-wd*Math.abs(C0)]);Z.unshift([cx+S0*wd,cy+wd*Math.abs(C0)]);}loop([...A,...Z]);for(let i=0;i<4;i++)run(X+C0*(i*0.42-0.95)*r*3,Y+S0*(i*0.42-0.95)*r*3+r*0.3,r*rand(0.6,1.5),r*0.1);for(let i=0;i<6;i++)dot(X+C0*r*rand(2.6,4),Y+S0*r*3+r*rand(-0.7,0.7),r*rand(0.05,0.12),ang);}
  else if(k==='hand'){loop([[X-r*0.62,Y-r*0.3],[X-r*0.3,Y-r*0.62],[X+r*0.3,Y-r*0.62],[X+r*0.62,Y-r*0.3],[X+r*0.6,Y+r*0.36],[X+r*0.24,Y+r*0.72],[X-r*0.3,Y+r*0.72],[X-r*0.62,Y+r*0.3]]);
    for(let i=0;i<4;i++){const a=-Math.PI/2+(i-1.5)*0.3+ang*0.3,l=r*(1.42-0.16*Math.abs(i-1.6)),bx=X+(i-1.5)*r*0.34,by=Y-r*0.4,tx=X+Math.cos(a)*l*1.1,ty=Y+Math.sin(a)*l*1.1,s=r*0.2,nx=-Math.sin(a)*s,ny=Math.cos(a)*s;loop([[bx-nx,by-ny],[tx-nx,ty-ny],[tx+Math.cos(a)*s*1.5-nx*0.8,ty+Math.sin(a)*s*1.5-ny*0.8],[tx+Math.cos(a)*s*1.5+nx*0.8,ty+Math.sin(a)*s*1.5+ny*0.8],[tx+nx,ty+ny],[bx+nx,by+ny]]);}
    {const s=ang<0?-1:1,s2=r*0.2;loop([[X+s*r*0.4,Y+r*0.36],[X+s*r*0.92,Y-r*0.12],[X+s*(r*1.2),Y-r*0.24],[X+s*(r*1.24),Y+s2-r*0.1],[X+s*r*0.96,Y+r*0.26],[X+s*r*0.4,Y+r*0.66]]);}
    for(let i=0;i<4;i++)run(X+(i-1.5)*r*0.32,Y+r*0.36,r*rand(0.8,2.4),r*0.13);}
  else{const n=k==='star'?9+Math.floor(rand(0,3)):8,L=[],o=rand(0,TAU);for(let j=0;j<n;j++){const a=o+(j+rand(-0.25,0.25))/n*TAU,l=k==='star'?r*(j%3?rand(0.92,1.3):rand(1.35,1.95)):r*rand(0.95,1.2),v=0.5*TAU/n,y=k!=='star'?0.62:j%3?0.5:0.3;for(const [da,R2] of [[-v,r*rand(0.76,0.92)],[-v*y,l*0.9],[0,l*1.08],[v*y,l*0.9]])L.push([X+Math.cos(a+da)*R2,Y+Math.sin(a+da)*R2]);if(Math.random()<0.7){const d=l+r*rand(0.16,0.5),s=r*rand(0.05,0.13);dot(X+Math.cos(a)*d,Y+Math.sin(a)*d,s,a);}}loop(L);
    for(let j=0;j<2;j++){const a=rand(0,TAU),X2=X+Math.cos(a)*r*1.05,Y2=Y+Math.sin(a)*r*0.8,s=r*rand(0.4,0.62),E=[];for(let m=0;m<9;m++)E.push([X2+Math.cos(m/9*TAU)*s*rand(0.85,1.25),Y2+Math.sin(m/9*TAU)*s*rand(0.85,1.25)]);loop(E);}
    const d=k==='run'?4:3;for(let j=0;j<d;j++)run(X+r*(j-(d-1)/2)*0.58+r*rand(-0.12,0.12),Y+r*0.4,r*(k==='run'?rand(1.6,3.7):rand(0.9,2)),r*0.1);}
  x.strokeStyle=cols[0];x.lineWidth=5;x.stroke(P);x.fillStyle=cols[1];x.fill(P,'nonzero');
  const m=document.createElement('canvas');m.width=w;m.height=h;const y=m.getContext('2d'),rim=(col,al,dx,dy)=>{y.globalCompositeOperation='source-over';y.clearRect(0,0,w,h);y.fillStyle=col;y.fill(P,'nonzero');y.globalCompositeOperation='destination-out';y.save();y.translate(dx,dy);y.fill(P,'nonzero');y.restore();x.globalAlpha=al;x.drawImage(m,0,0);x.globalAlpha=1;};
  const e=Math.max(3,Math.min(14,r*0.09));if(k!=='smear'){x.globalAlpha=0.5;x.fillStyle=cols[2];x.beginPath();x.ellipse(X-r*0.12,Y-r*0.12,r*0.5,r*0.38,-0.5,0,TAU);x.fill();x.globalAlpha=1;}
  rim(cols[3],0.5,-e*1.2,-e*2.2);rim(cols[3],0.75,-e*0.5,-e);rim(cols[2],0.8,e*0.35,e*0.7);
  if(k==='star'||k==='round'||k==='run'){x.strokeStyle='#ffffff';x.lineWidth=r*0.1;x.beginPath();x.arc(X,Y,r*0.7,-2.8,-2.05);x.stroke();x.beginPath();x.arc(X,Y,r*0.7,-1.8,-1.7);x.stroke();}
  return {c,w:w/z,h:h/z,ox:X/z,oy:Y/z};}
/* each hit flies in from the thrower, spreads as it lands, and leaves in its own way: it runs down, it lets go and drops, or it dries off.
   they are painted one a frame, while still in the air */
function bfSplDraw(c,b,dt){const s=b.spl;if(!s)return;s.t+=dt*(b.st==='over'?3.2:1);if(s.t>s.max+0.6){b.spl=null;return;}let made=0;for(const p of s.L){const t=s.t-p.d;if(t<-0.46||p.gone)continue;if(!p.S){if(made++)continue;p.S=bfBlob(p.k,p.q,p.a,s.cols);}const S=p.S;
    if(t<0){const u=(t+0.46)/0.46,e=G.enemies.find(q=>q.boss&&!q.dead);if(!p.out0){p.out0=1;if(e){e.lunge0=0.34;AU.p('bfHurl',{id:b.id,x:e.x,v:0.6});}}const P=v=>[p.x0+(p.x-p.x0)*v,p.y0+(p.y-p.y0)*v-Math.sin(v*Math.PI)*H*0.13,p.q*(0.16+0.84*v*v)],T3=[s.cols[0],s.cols[1],s.cols[2]];for(let i=5;i>0;i--){const v=u-i*0.04;if(v<0)continue;const [x,y,r]=P(v);c.save();c.globalAlpha=0.5*(1-i/6);c.fillStyle=s.cols[1];c.beginPath();c.arc(x,y,r*(0.9-i*0.13),0,TAU);c.fill();c.restore();}const [x,y,r]=P(u);c.save();c.translate(x,y);c.rotate(u*4);bfBall(c,'goo',T3,r,s.t);c.restore();continue;}
    if(!p.hit){p.hit=1;G.shake=Math.max(G.shake||0,0.1+p.q/Math.min(W,H)*0.7);AU.p('snowSplat',{x:p.x,v:0.6+p.q/Math.min(W,H)*2.4});}
    const f=clamp((t-p.end)/1.1,0,1);if(f>=1){p.gone=1;p.S=null;continue;}const pop=t<0.24?1+0.34*Math.exp(-t*16)*Math.cos(t*34)-0.55*Math.exp(-t*42):1,sy=p.out===0?1+f*0.5:1;c.save();c.globalAlpha=p.out===1?1-rkU(f,0.7,1):1-f;c.translate(p.x,p.y+t*5+(p.out===0?f*f*H*0.3:p.out===1?f*f*H*1.1:0));c.scale(pop*(p.out===2?1-f*0.12:1),pop*sy);c.drawImage(S.c,-S.ox,-S.oy,S.w,S.h);c.restore();}}
