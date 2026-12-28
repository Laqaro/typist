/* ================= THE THROW =================
   Nothing a ruler does to the screen simply happens. It gathers something, everybody can see what, it leans back with it, it throws, the thing
   crosses the air, and only where it lands does the trick begin.
     k what is thrown · c its three colours (outline, body, light) · to where: splat glass seals up self · at 0 overhead, -1 / 1 one hand, 2 out of the mouth */
const BF_WIND=0.72,BF_FLY=0.46;
const BFT={
  slimeKing:{1:{k:'goo',c:['#173a1a','#6fd62e','#d8ff8a'],to:'seals',at:2},2:{k:'goo',c:['#173a1a','#6fd62e','#d8ff8a'],to:'splat',at:0}},
  shroomKing:{1:{k:'spore',c:['#5a2a1a','#ffb84a','#fff0a0'],to:'glass',at:0},2:{k:'spore',c:['#4a3a14','#c8e06a','#f8ffc0'],to:'seals',at:2}},
  piggy:{1:{k:'coin',c:['#6a3a0a','#ffc83a','#fff2a0'],to:'seals',at:0},2:{k:'coin',c:['#6a3a0a','#ffc83a','#fff2a0'],to:'up',at:0}},
  cakeQueen:{1:{k:'fire',c:['#7a2a1a','#ff9a3a','#fff2a0'],to:'up',at:1},2:{k:'cream',c:['#7a3a5a','#fff2ea','#ffffff'],to:'splat',at:0},3:{k:'cream',c:['#7a3a5a','#ff9ac8','#ffffff'],to:'seals',at:2}},
  scrapKing:{1:{k:'sock',c:['#2a2440','#ff6a9a','#ffd0e0'],to:'seals',at:0},2:{k:'sud',c:['#4a7a9a','#e8f8ff','#ffffff'],to:'glass',at:2}},
  yeti:{1:{k:'snow',c:['#2a5a8a','#c8ecff','#ffffff'],to:'glass',at:2},2:{k:'snow',c:['#2a5a8a','#eef9ff','#ffffff'],to:'splat',at:0}},
  puppet:{0:{k:'string',c:['#4a1a0a','#ffc83a','#fff2a0'],to:'seals',at:0},2:{k:'string',c:['#4a0a1a','#d8283a','#ffb0a0'],to:'up',at:0},3:{k:'string',c:['#4a1a0a','#ffc83a','#fff2a0'],to:'seals',at:0}},
  drMolar:{0:{k:'drill',c:['#1a2a3a','#a8c0cc','#ffffff'],to:'seals',at:1},2:{k:'gas',c:['#14403a','#5ad8b8','#d8fff0'],to:'glass',at:1},3:{k:'spark',c:['#3a3a10','#ffe27a','#ffffff'],to:'up',at:-1}},
  tome:{0:{k:'ink',c:['#e0b0ff','#2a1244','#8a5ad8'],to:'seals',at:2},1:{k:'page',c:['#4a2a3a','#f4e6c0','#ffffff'],to:'glass',at:2},2:{k:'ink',c:['#e0b0ff','#2a1244','#8a5ad8'],to:'seals',at:2}},
  kraken:{1:{k:'water',c:['#0e3f78','#3ab4dc','#d8fbff'],to:'up',at:0},2:{k:'ink',c:['#7a4ae0','#150a2c','#6a4ac0'],to:'up',at:2},3:{k:'ink',c:['#7a4ae0','#150a2c','#6a4ac0'],to:'splat',at:2}},
  widow:{1:{k:'web',c:['#5a3a7a','#f4eeff','#ffffff'],to:'glass',at:0},2:{k:'venom',c:['#1c4a10','#8aff4a','#f0ffb0'],to:'glass',at:2},3:{k:'web',c:['#1a0a24','#4a2a5a','#ff3a6a'],to:'up',at:0}},
  lich:{1:{k:'dark',c:['#4affb8','#04140f','#c8fff0'],to:'up',at:1},2:{k:'dark',c:['#4affb8','#0a2a22','#c8fff0'],to:'seals',at:-1},3:{k:'soul',c:['#0a4a3a','#8affd8','#ffffff'],to:'seals',at:0}},
  demon:{1:{k:'fire',c:['#5a0a0a','#ff7a1a','#fff2a0'],to:'glass',at:0},2:{k:'fire',c:['#5a0a0a','#ff3a1a','#ffd08a'],to:'glass',at:2},3:{k:'fire',c:['#5a0a0a','#ff7a1a','#fff2a0'],to:'seals',at:0}},
  voidEye:{0:{k:'dark',c:['#ff4ab8','#14041e','#ffc0ec'],to:'self',at:2},2:{k:'dark',c:['#c86aff','#0a0218','#f0d0ff'],to:'seals',at:2},3:{k:'dark',c:['#c86aff','#0a0218','#f0d0ff'],to:'glass',at:2}},
};
// where the mouth is, in his own radii; overhead is over the crown, never in front of the face
const BF_MOUTH={demon:-2.1,scrapKing:0.45,shroomKing:0.8,widow:0.8,yeti:-1.6,kraken:0.75,tome:-0.2,voidEye:-0.6,slimeKing:0.2,lich:-2,drMolar:-1.7,puppet:-1.4,cakeQueen:0.2,piggy:0.1};
// how his own game moves him about: [dx, dy] from his place, size, turn, all about the feet
const bfBody=(e,b)=>{const K=BF[b.id];let P=K&&K.body&&!e.intro?K.body(e,b):null;if(P)P=Object.assign({dx:0,dy:0,sx:1,sy:1,ro:0},P);return b.ow?bfOuchPose(b,e,P):P;};
const bfHand=(e,s)=>{const [x,y]=bfHand0(e,s),b=G&&G.bf,P=b&&bfBody(e,b);if(!P)return [x,y];const f=bfFootOf(e);return [e.x+(P.dx||0)+(x-e.x)*(P.sx||1),f+(P.dy||0)+(y-f)*(P.sy||1)];};
const bfHand0=(e,s)=>{const q=s?s.at:2,id=etype(e).id;return q===2?[e.x,e.y+e.r*(BF_MOUTH[id]??0)]:q===0?[e.x,Math.max(96,e.y+(BOSS_BOX[id]||[-38])[0]*BP_U*e.r-e.r*1.05)]:[e.x+q*e.r*BP_U*0.86*(BOSS_BOX[id]||[0,0,30])[2],e.y-e.r*1.1];};
// a trick asks to be done: this is what the player gets to see before it is
function bfCast(e,b,g,q,i){const s=(BFT[b.id]||{})[i];if(!s){q[1](e,b,g);return;}b.cast={t:0,q,s,ang:rand(0,TAU)};e.windup=BF_WIND;e._wu0=BF_WIND;e._w2=0;e.barrage=0;AU.p('bfCharge',{id:b.id,x:e.x,k:s.k,dur:0.8});}
function bfCastStep(e,b,g,dt){const c=b.cast;if(!c)return;if(b.st!=='shut'){b.cast=null;e.windup=0;return;}
  c.t+=dt;e.hold=1;const [x,y]=bfHand(e,c.s);
  if(c.t<BF_WIND){e.windup=Math.max(0.01,BF_WIND-c.t);if(Math.random()<dt*46){const a=rand(0,TAU),r=e.r*rand(2.2,3.6);g.parts.push({x:x+Math.cos(a)*r,y:y+Math.sin(a)*r,vx:-Math.cos(a)*r*2.6,vy:-Math.sin(a)*r*2.6,life:0.34,max:0.34,color:c.s.c[Math.random()<0.5?1:2],kind:'dot',rot:0,vr:0,size:rand(3,6)});}return;}
  if(!c.go){c.go=1;e.windup=0;e.lunge0=0.5;g.shake=Math.max(g.shake||0,0.16);bpRing(x,y,e.r*2.6,c.s.c[2],0.3,7);bpPuff(x,y,c.s.c[1],12,360);AU.p('bfHurl',{id:b.id,x:e.x,k:c.s.k});b.ballAt=[x,y];
    const S=c.s,add=(tx,ty,z,d,kk)=>(b.fly||(b.fly=[])).push({s:S,x0:x,y0:y,tx,ty,z,t:-d,ang:rand(0,TAU),sp:rand(5,9)*(tx<x?-1:1),last:kk,q:kk?c.q:null});
    if(S.to==='splat'||S.to==='self'){c.q[1](e,b,g);}
    else if(S.to==='seals'){const L=bfSealsOn(g).filter(o=>!o.doomed);if(!L.length)c.q[1](e,b,g);L.forEach((o,i)=>{add(o.x,o.y,0.5,i*0.05,i===L.length-1);b.fly[b.fly.length-1].on=o;});}
    else if(S.to==='up')add(W/2+rand(-0.2,0.2)*W,-70,0.9,0,1);
    else add(W*rand(0.3,0.7),H*rand(0.3,0.56),4.2,0,1);}
  if(c.t>BF_WIND+0.45)b.cast=null;}
function bfFlyStep(e,b,g,dt){if(e.lunge0>0)e.lunge0-=dt;if(!b.fly)return;for(const f of b.fly){f.t+=dt;if(f.t<BF_FLY||f.done)continue;f.done=1;const S=f.s,x=f.on?f.on.x:f.tx,y=f.on?f.on.y:f.ty;
    if(S.to==='glass'){for(const [k,n,v] of [[1,22,620],[2,14,440],[0,10,340]])bpPuff(x,y,S.c[k],n,v,S.k==='page'||S.k==='snow'?'shard':'drop');bpRing(x,y,190,S.c[2],0.35,10);g.shake=Math.max(g.shake||0,0.4);AU.p('snowSplat',{x});}
    else if(f.on){bpPuff(x,y,S.c[1],9,260,'drop');bpRing(x,y,f.on.r*2,S.c[2],0.3,5);f.on.hitA=0.4;}
    if(f.q&&(b.st==='shut'||b.st==='open')){try{f.q[1](e,b,g);}catch(er){oops(er);}}}
  b.fly=b.fly.filter(f=>!f.done);if(!b.fly.length)b.fly=null;}
/* the body goes with it: back and up on its heels first, then the whole of it comes at the glass */
function bfLean(e,b){const c=b&&b.cast,u=c&&!c.go?rkSm(Math.min(1,c.t/(BF_WIND*0.85))):0,l=e.lunge0>0?1-e.lunge0/0.5:1,v=l<1?(l<0.24?rkSm(l/0.24):1-rkSm((l-0.24)/0.76)):0,s=c?c.s.at===2?0:c.s.at:0;
  const P=bfTossLean(e,b,b&&bfBody(e,b));if(!u&&!v)return P;const sh=c&&!c.go?Math.sin(c.t*70)*u*u*1.8:0;const Q=P||{},still=b&&b.id==='slimeKing'?0:1;return {dx:sh+(s*-6*u+s*14*v)+(Q.dx||0),dy:-e.r*0.16*u+e.r*0.5*v+(Q.dy||0),sx:(1+still*(0.05*u+0.2*v))*(Q.sx||1),sy:(1+still*(-0.07*u+0.2*v))*(Q.sy||1),ro:(s||0)*(0.09*u-0.12*v)+(Q.ro||0)};}
/* ---------- his own small shots: one after the other, never out of thin air ----------
   Whatever letter a ruler sends is first in his hand (or his mouth), where it can be seen growing. He swings, lets go, it flies out in a
   bow, and only then does it come for you. b.thr what he still has to throw · m.fl one on its bow · b.tl the swing dying down */
const BF_SPIT={slimeKing:1,shroomKing:1,kraken:1,tome:1,widow:1,voidEye:1},BF_TOSS0=0.34,BF_TOSS=0.3;
const bfShots=g=>g.enemies.filter(o=>o.spell&&!o.dead).length+((g.bf&&g.bf.thr)||[]).length;
function bfThrow(e,m,o){const b=G.bf;if(!b||!e.boss||!o.at||o.raw||e.dead)return false;(b.thr||(b.thr=[])).push({m,at:o.at,t:0,s:0});return true;}
const bfTossD=(b,q)=>q.d||(q.d=b.tl>0||b.thN?BF_TOSS:BF_TOSS0);
function bfTossLean(e,b,P){if(!b)return P;const q=b.thr&&b.thr[0],k=q&&q.s!=null&&q.t>0?rkSm(Math.min(1,q.t/bfTossD(b,q))):0,v=Math.max(0,b.tl||0);if(!k&&!v)return P;const s=k?(q.s||0):0,w=b.tlS||0,Q=P||{dx:0,dy:0,sx:1,sy:1,ro:0};
  return {dx:Q.dx+e.r*(-0.1*s*k+0.2*w*v),dy:Q.dy+e.r*(-0.08*k+0.16*v),sx:Q.sx,sy:Q.sy,ro:(Q.ro||0)+0.05*s*k-0.08*w*v};}
// the palm of a raised hand, from the usual place: [outwards, down] in his own radii; the arm is still on its way up at first
const BF_PALM={piggy:[-0.28,-1.05],cakeQueen:[-0.45,-1.9],scrapKing:[0.42,-0.85],yeti:[-0.7,-1.65],puppet:[0,-0.9],drMolar:[-0.2,-0.4],lich:[0.28,-0.7],demon:[-1.5,-1.55]};
// the place in his hand, wherever the swing has taken it
function bfTossAt(e,b,s){let [x,y]=bfHand0(e,{at:s||2});const pm=s&&BF_PALM[b.id],q=b.thr&&b.thr[0];if(pm){const u=q&&q.d?rkSm(Math.min(1,q.t/q.d*1.15)):1;x+=s*pm[0]*e.r;y+=pm[1]*e.r+e.r*1.5*(1-u);}const L=bfLean(e,b)||{dx:0,dy:0,sx:1,sy:1,ro:0},f=bfFootOf(e),X=(x-e.x)*(L.sx||1),Y=(y-f)*(L.sy||1),c=Math.cos(L.ro||0),n=Math.sin(L.ro||0);return [e.x+L.dx+X*c-Y*n,f+L.dy+X*n+Y*c];}
function bfThrowStep(e,b,g,dt){if(b.tl>0)b.tl=Math.max(0,b.tl-dt/0.24);const q=b.thr&&b.thr[0];if(!q){b.thN=0;return;}if(b.cast&&!b.cast.go||e.lift>8)return;
  if(!q.t){q.s=BF_SPIT[b.id]?0:(b.thS=-(b.thS||1));bfTossD(b,q);}q.t+=dt*g.slow;const own=!e.pow&&!b.cast;if(own){e.hold=1;e._side=q.s||1;e._w2=1;e._wu0=q.d;e.windup=Math.max(0.01,q.d-q.t);}
  if(q.t<q.d)return;const [x,y]=bfTossAt(e,b,q.s),m=q.m,{px,py}=playerPos();b.thr.shift();b.thN++;b.tl=1;b.tlS=q.s;if(own)e.windup=0;e.casting=0.45;
  const tx=clamp(e.x+(q.at[0]-e.x)*0.42,46,W-46),ty=Math.min(Math.max(q.at[1],e.y+e.r*1.3)+(b.thN%2)*e.r*0.7,py-170),D=Math.hypot(px-tx,py-ty)||1,d=0.52;
  m.x=x;m.y=y;m.spawn=0;m.fl={t:0,d,x0:x,y0:y,x1:tx,y1:ty,ax:q.s?q.s*420:(tx-x)*3.2,ay:q.s?-620:-430,bx:(px-tx)/D*m.speed,by:(py-ty)/D*m.speed};g.enemies.push(m);
  const col=SPELL_COL[m.look]||'#ffffff';bpPuff(x,y,col,7,240);bpRing(x,y,e.r*1.1,col,0.24,5);AU.p('bfHurl',{id:b.id,x,v:0.4});}
function bfFlight(m,g,dt){const f=m.fl;if(g.freeze>0)return true;f.t+=dt*g.slow;const u=Math.min(1,f.t/f.d),a=u*u,c=a*u,h0=2*c-3*a+1,h1=(c-2*a+u)*f.d,h2=3*a-2*c,h3=(c-a)*f.d;m.x=h0*f.x0+h1*f.ax+h2*f.x1+h3*f.bx;m.y=h0*f.y0+h1*f.ay+h2*f.y1+h3*f.by;
  if(Math.random()<dt*34)g.parts.push({x:m.x+rand(-5,5),y:m.y+rand(-5,5),vx:rand(-20,20),vy:rand(-10,30),life:0.34,max:0.34,color:SPELL_COL[m.look]||'#ffffff',kind:'dot',rot:0,vr:0,size:rand(3,7)});
  if(u>=1)m.fl=null;return true;}
function bfThrowDraw(c,b,g,t,e){const q=b.thr&&b.thr[0];if(!q||!q.t||!e||b.cast&&!b.cast.go||e.lift>8)return;const u=Math.min(1,q.t/q.d),[x,y]=bfTossAt(e,b,q.s),k=(1.5*rkBack(Math.min(1,u*1.3)))||0.01,m=q.m;m.x=x;m.y=y;bfGlow(c,x,y,e.r*(0.5+0.8*u),SPELL_COL[m.look]||'#ffffff',0.35+0.4*u);c.save();c.translate(x,y);c.scale(k,k);c.translate(-x,-y);drawSpell(m,g,t);c.restore();}
/* ---------- what is in the air ---------- */
function bfBall(c,k,C3,r,t,i=0){const [o,m,l]=C3,blob=(R2,col,w)=>{c.fillStyle=col;c.beginPath();for(let j=0;j<=20;j++){const a=j/20*TAU,q=R2*(1+w*Math.sin(a*3+t*9+i)+w*0.6*Math.sin(a*5-t*13));c.lineTo(Math.cos(a)*q,Math.sin(a)*q);}c.fill();},hi=()=>{c.fillStyle=l;c.beginPath();c.ellipse(-r*0.32,-r*0.36,r*0.3,r*0.17,-0.6,0,TAU);c.fill();},e=Math.max(2,Math.min(5,r*0.12));
  c.lineJoin=c.lineCap='round';
  if(k==='goo'||k==='cream'||k==='ink'||k==='venom'||k==='water'){for(let j=0;j<3;j++){const a=t*7+j*2.1,q=r*1.35;c.fillStyle=o;c.beginPath();c.arc(Math.cos(a)*q,Math.sin(a)*q,r*0.2+e*0.7,0,TAU);c.fill();c.fillStyle=m;c.beginPath();c.arc(Math.cos(a)*q,Math.sin(a)*q,r*0.2,0,TAU);c.fill();}blob(r+e,o,0.07);blob(r,m,0.07);c.fillStyle='rgba(0,0,0,0.16)';c.beginPath();c.arc(0,0,r*0.94,0.2,Math.PI-0.2);c.arc(0,-r*0.5,r*1.06,Math.PI*0.78,Math.PI*0.22,true);c.fill();hi();}
  else if(k==='fire'){for(let j=0;j<3;j++)fireAt(c,(j-1)*r*0.5,r*0.9,r*(j===1?2.5:1.8),m,t,j+i);bfGlow(c,0,0,r*2.4,m,0.8);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'#ffffff');g.addColorStop(0.4,l);g.addColorStop(1,m);c.fillStyle=g;c.beginPath();c.arc(0,0,r*0.82,0,TAU);c.fill();}
  else if(k==='dark'){bfGlow(c,0,0,r*2.6,o,0.9);c.strokeStyle=o;c.lineWidth=e*1.2;for(let j=0;j<5;j++){const a=t*5+j*TAU/5;c.beginPath();c.moveTo(Math.cos(a)*r*1.7,Math.sin(a)*r*1.7);c.quadraticCurveTo(Math.cos(a+0.7)*r*1.6,Math.sin(a+0.7)*r*1.6,Math.cos(a+1.1)*r,Math.sin(a+1.1)*r);c.stroke();}blob(r+e*0.6,o,0.03);blob(r,m,0.03);hi();}
  else if(k==='soul'){bfGlow(c,0,0,r*2.4,m,0.8);for(const [q,col] of [[r+e,o],[r,m]]){c.fillStyle=col;c.beginPath();c.arc(0,0,q,Math.PI*0.95,Math.PI*0.05);c.quadraticCurveTo(q*0.7,q*1.5,Math.sin(t*12)*q*0.5,q*2.3);c.quadraticCurveTo(-q*0.6,q*1.4,-q,q*0.1);c.fill();}c.fillStyle=o;for(const s of [-1,1]){c.beginPath();c.ellipse(s*r*0.36,-r*0.1,r*0.17,r*0.26,0,0,TAU);c.fill();}c.beginPath();c.ellipse(0,r*0.48,r*0.2,r*0.3,0,0,TAU);c.fill();}
  else if(k==='coin'){for(const [x,y,q,p] of [[r*0.5,r*0.3,0.72,1],[-r*0.5,r*0.36,0.72,2.2],[0,-r*0.2,0.95,0]]){const w=Math.abs(Math.cos(t*9+p+i))*0.8+0.2;c.save();c.translate(x,y);c.scale(w,1);c.fillStyle=o;c.beginPath();c.arc(0,0,r*q+e,0,TAU);c.fill();c.fillStyle=m;c.beginPath();c.arc(0,0,r*q,0,TAU);c.fill();c.strokeStyle=l;c.lineWidth=r*0.1;c.beginPath();c.arc(0,0,r*q*0.72,0,TAU);c.stroke();c.fillStyle=o;c.beginPath();c.ellipse(0,0,r*q*0.36,r*q*0.27,0,0,TAU);c.fill();c.fillStyle=m;for(const s of [-1,1]){c.beginPath();c.arc(s*r*q*0.13,0,r*q*0.07,0,TAU);c.fill();}c.restore();}}
  else if(k==='sud'||k==='spore'||k==='gas'){if(k==='gas'){c.save();c.rotate(t*9);c.fillStyle=o;rr(c,-r*0.6-e,-r-e,r*1.2+e*2,r*2+e*2,r*0.4);c.fill();c.fillStyle=m;rr(c,-r*0.6,-r,r*1.2,r*2,r*0.34);c.fill();c.fillStyle=l;c.fillRect(-r*0.38,-r*0.8,r*0.2,r*1.5);c.fillStyle='#ffe27a';c.fillRect(-r*0.6,-r*0.25,r*1.2,r*0.5);c.fillStyle=o;c.beginPath();c.arc(-r*0.2,-r*0.03,r*0.1,0,TAU);c.arc(r*0.2,-r*0.03,r*0.1,0,TAU);c.fill();c.strokeStyle=o;c.lineWidth=r*0.09;c.beginPath();c.arc(0,-r*0.02,r*0.16,0.4,Math.PI-0.4);c.stroke();c.fillStyle='#c8d4dc';c.fillRect(-r*0.24,-r*1.4,r*0.48,r*0.44);c.restore();}
    const P=puffSpr(k==='gas'?l:k==='sud'?'#f4fbff':m);for(let j=0;j<7;j++){const a=t*4+j*0.9,q=r*(k==='gas'?1.5+0.3*(j%3):0.55+0.12*(j%3)),z=r*(k==='gas'?0.5:0.86);c.globalAlpha=k==='gas'?0.6:1;c.drawImage(P,Math.cos(a)*q-z,Math.sin(a)*q-z,z*2,z*2);}c.globalAlpha=1;if(k==='spore')for(let j=0;j<6;j++){const a=-t*6+j;c.fillStyle=l;c.beginPath();c.arc(Math.cos(a)*r*1.5,Math.sin(a*1.3)*r*1.3,r*0.12,0,TAU);c.fill();}}
  else if(k==='snow'){c.save();c.rotate(t*6);for(const [q,col] of [[r+e,o],[r,m]]){c.fillStyle=col;c.beginPath();for(let j=0;j<11;j++){const a=j/11*TAU,z=q*(0.9+0.16*srand(j*3+i));c.lineTo(Math.cos(a)*z,Math.sin(a)*z);}c.closePath();c.fill();}c.fillStyle='#8ad4fa';for(let j=0;j<4;j++){const a=j*1.7;c.save();c.rotate(a);c.beginPath();c.moveTo(r*0.7,-r*0.2);c.lineTo(r*1.45,0);c.lineTo(r*0.7,r*0.2);c.closePath();c.strokeStyle=o;c.lineWidth=e;c.stroke();c.fill();c.restore();}c.restore();hi();}
  else if(k==='web'){c.save();c.rotate(t*7);c.fillStyle=o;c.beginPath();c.arc(0,0,r+e,0,TAU);c.fill();c.fillStyle=m;c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.strokeStyle=o;c.lineWidth=e*0.5;for(let j=0;j<6;j++){c.beginPath();c.ellipse(0,0,r*0.96,r*(0.2+0.13*j),j*0.7,0,TAU);c.stroke();}c.strokeStyle=m;c.lineWidth=e*0.7;for(let j=0;j<6;j++){const a=j*TAU/6;c.beginPath();c.moveTo(Math.cos(a)*r,Math.sin(a)*r);c.quadraticCurveTo(Math.cos(a+0.4)*r*1.7,Math.sin(a+0.4)*r*1.7,Math.cos(a+0.2)*r*2.2,Math.sin(a+0.2)*r*2.2);c.stroke();}c.restore();}
  else if(k==='page'){for(let j=0;j<5;j++){const a=t*5+j*1.26,w=0.3+0.7*Math.abs(Math.cos(t*8+j));c.save();c.translate(Math.cos(a)*r*0.8,Math.sin(a)*r*0.7);c.rotate(a);c.scale(w,1);c.fillStyle=o;c.fillRect(-r*0.5-e*0.6,-r*0.66-e*0.6,r+e*1.2,r*1.32+e*1.2);c.fillStyle=m;c.fillRect(-r*0.5,-r*0.66,r,r*1.32);c.fillStyle='rgba(60,30,60,0.5)';for(let n=0;n<4;n++)c.fillRect(-r*0.36,-r*0.44+n*r*0.26,r*(0.4+0.3*srand(j+n)),r*0.07);c.restore();}}
  else if(k==='sock'){c.rotate(t*10);const P=q=>{c.beginPath();c.moveTo(-r*0.5,-r);c.lineTo(r*0.3,-r);c.lineTo(r*0.34,r*0.1);c.quadraticCurveTo(r*1.3,r*0.3,r*1.2,r*0.8);c.quadraticCurveTo(r*0.6,r*1.15,-r*0.3,r*0.86);c.quadraticCurveTo(-r*0.62,r*0.5,-r*0.5,-r);c.closePath();};P();c.lineWidth=e*2;c.strokeStyle=o;c.stroke();c.fillStyle=m;c.fill();c.save();c.clip();c.fillStyle=l;for(let j=0;j<4;j++)c.fillRect(-r,-r+j*r*0.44,r*2.4,r*0.2);c.restore();}
  else if(k==='drill'){c.rotate(Math.PI/2+Math.sin(t*50)*0.05);c.fillStyle=o;rr(c,-r*0.45-e,-r*0.2-e,r*0.9+e*2,r*1.5+e*2,r*0.2);c.fill();c.fillStyle=m;rr(c,-r*0.45,-r*0.2,r*0.9,r*1.5,r*0.16);c.fill();for(const [q,col] of [[e,o],[0,l]]){c.fillStyle=col;c.beginPath();c.moveTo(-r*0.34-q,-r*0.2);c.lineTo(0,-r*1.6-q*1.6);c.lineTo(r*0.34+q,-r*0.2);c.closePath();c.fill();}c.strokeStyle=o;c.lineWidth=e*0.7;for(let j=0;j<4;j++){const y=-r*(0.36+0.28*((j+t*8)%4));c.beginPath();c.moveTo(-r*0.2,y);c.lineTo(r*0.2,y-r*0.16);c.stroke();}}
  else if(k==='string'){c.rotate(Math.sin(t*12)*0.5);for(const [q,col] of [[e,o],[0,m]]){c.fillStyle=col;c.beginPath();c.arc(0,-r*0.6,r*0.48+q,0,TAU);c.fill();c.beginPath();c.moveTo(-r*0.3-q,-r*0.3);c.lineTo(-r*0.62-q,r*1.1+q);c.lineTo(r*0.62+q,r*1.1+q);c.lineTo(r*0.3+q,-r*0.3);c.closePath();c.fill();}c.strokeStyle=o;c.lineWidth=e*0.6;for(let j=-2;j<3;j++){c.beginPath();c.moveTo(j*r*0.1,-r*0.1);c.lineTo(j*r*0.22,r*1.05);c.stroke();}c.strokeStyle=l;c.lineWidth=e;c.beginPath();c.moveTo(-r*0.3,-r*0.24);c.lineTo(r*0.3,-r*0.24);c.stroke();}
  else{bfGlow(c,0,0,r*2.6,m,1);c.strokeStyle=l;c.lineWidth=e;for(let j=0;j<7;j++){const a=j*0.9+Math.floor(t*24)*1.3;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*r*0.8,Math.sin(a)*r*0.8);c.lineTo(Math.cos(a+0.3)*r*1.7,Math.sin(a+0.3)*r*1.7);c.stroke();}c.fillStyle='#ffffff';c.beginPath();c.arc(0,0,r*0.5,0,TAU);c.fill();}}
function bfCastDraw(g,t){const b=g.bf;if(!b||(!b.cast&&!b.fly))return;const c=ctx,e=g.enemies.find(o=>o.boss&&!o.dead);if(!e)return;
  if(b.cast&&!b.cast.go){const q=b.cast,u=Math.min(1,q.t/BF_WIND),L=bfLean(e,b)||{dx:0,dy:0},[x,y]=bfHand(e,q.s),r=e.r*(q.s.at===2?0.62:0.8)*(0.15+0.85*rkBack(Math.min(1,u*1.25)));bfGlow(c,x,y,r*3.2,q.s.c[2],0.3+0.5*u);c.save();c.translate(x+L.dx+Math.sin(t*60)*u*2.4,y+L.dy+Math.cos(t*53)*u*2);bfBall(c,q.s.k,q.s.c,r,t);c.restore();
    c.save();c.globalAlpha=0.7*(1-u);c.strokeStyle=q.s.c[2];c.lineWidth=3;for(let i=0;i<2;i++){const v=(u*1.6+i*0.5)%1;c.globalAlpha=0.6*v;c.beginPath();c.arc(x,y,e.r*(2.6-2*v),0,TAU);c.stroke();}c.restore();}
  if(b.fly)for(const f of b.fly){if(f.t<0||f.done)continue;const u=Math.min(1,f.t/BF_FLY),tx=f.on?f.on.x:f.tx,ty=f.on?f.on.y:f.ty,r0=e.r*0.7,P=v=>{const w=f.s.to==='glass'?v*v:v;return [f.x0+(tx-f.x0)*v,f.y0+(ty-f.y0)*w-Math.sin(v*Math.PI)*H*(f.s.to==='seals'?0.1:0.07),r0*(1+(f.z-1)*w)];};
    // where it has just been
    for(let i=5;i>0;i--){const v=u-i*0.035;if(v<0)continue;const [x,y,r]=P(v);c.save();c.globalAlpha=0.3*(1-i/6);c.fillStyle=f.s.c[1];c.beginPath();c.arc(x,y,r*(1-i*0.12),0,TAU);c.fill();c.restore();}
    const [x,y,r]=P(u);bfGlow(c,x,y,r*2,f.s.c[2],0.5);c.save();c.translate(x,y);c.rotate(f.ang*0.2+f.t*f.sp*0.4);bfBall(c,f.s.k,f.s.c,Math.min(r,Math.min(W,H)*0.24),t,1);c.restore();}}
