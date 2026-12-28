/* ================= PATRON GÜÇLERİ =================
   What only one ruler can do. While a power runs nothing else is thrown; each one shows what is coming first, and none of them
   touches a word that is already being typed.
     d how long · on[[moment 0..1, what happens]] · step every frame · land/die: the way in and the way out, in particles */
// top, bottom and half width of each ruler in its own units (thin tips may slip behind the life bar)
const BOSS_BOX={slimeKing:[-34,22,36],shroomKing:[-41,22,31],lich:[-43,32,34],kraken:[-45,38,50],yeti:[-32,33,37],tome:[-36,24,38],demon:[-40,30,49],voidEye:[-42,34,37]};
// what is left of a ruler with the lights off: its own light, breathing
function bossDarkGlow(e,k,t){const L={slimeKing:['120,255,60',0,-1.2],shroomKing:['255,180,60',0,-1.4],lich:['74,255,184',0,-2.2],kraken:['255,170,40',0,0],yeti:['120,220,255',0,-1.4],tome:['200,106,255',0,-0.4],demon:['255,120,30',0,-1],voidEye:['220,90,255',0,-0.4],...BOSS_GLOW}[etype(e).id];if(!L)return;const r=e.r*(2.1+0.15*Math.sin(t*3)),x=e.x,y=e.y+L[2]*e.r*0.6;ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${L[0]},${0.42*k})`);g.addColorStop(0.5,`rgba(${L[0]},${0.14*k})`);g.addColorStop(1,`rgba(${L[0]},0)`);ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore();}
const BP_U=0.1125,bpX=x=>clamp(x,60,W-60),bpFoes=()=>G.enemies.filter(e=>!e.dead&&!e.spell&&!e.boss).length;
const bpType=id=>Math.max(0,ETYPES.findIndex(x=>x.id===id));
function bpSummon(e,id,x,y,sp=0.7){if(bpFoes()>=5)return null;const {px,py}=playerPos();if(Math.hypot(x-px,y-py)<190)y=py-200;const m=makeEnemy(pickItem('small'),false,'small',{type:bpType(id),at:[bpX(x),y],child:true});m.child=true;m.spawn=sp;m.hidden=false;return m;}
// raw: it comes out of the floor or down from the ceiling, not out of his hand
function bpLetter(e,x,y,k=1,raw=0){castSpell(e,{letter:true,at:[bpX(x),Math.max(50,y)],raw});const m=G.lastSpell;m.speed*=k;if(raw===2){m.y=-24;m.spawn=0;}return m;}
const bpPuff=(x,y,col,n,sp,kind='dot')=>burst(x,y,col,n,kind,sp),bpRing=(x,y,r,col,l=0.5,w=7)=>G.rings.push(ring(x,y,r,col,l,w)),bpP=(n,x)=>AU.p(n,{x});
const BOSS_POW={
  // leaps out of the picture, and comes down somewhere else in more than one piece
  slimeKing:{d:2.4,on:[[0.24,e=>{bpPuff(e.x,e.y+e.r*2,'#8ae83a',18,300,'drop');bpP('split',e.x);const s=e.x<W/2?1:-1;e.pow.x0=e.x;e.pow.x1=clamp(e.x+s*rand(W*0.18,W*0.36),90,W-90);}],
      [0.78,e=>{const g=G,y=e.y+e.r*2;g.shake=Math.max(g.shake||0,0.5);bpPuff(e.x,y,'#6fd62e',30,460,'drop');bpPuff(e.x,y,'#2c7d2a',12,300);bpRing(e.x,y,e.r*4,'#c8ff8a',0.45,8);bpRing(e.x,y,e.r*2.6,'#6fd62e',0.35,8);bpP('d_land',e.x);bpP('split',e.x);for(const s of [-1,1])bpSummon(e,'slime',e.x+s*e.r*3,e.y+e.r*1.2,0.5);}]],
    step(e,u){const p=e.pow;if(p.x1==null)return;if(u<0.42)e.lift=rkIn(rkU(u,0.24,0.42))*(H+300);else if(u<0.66){e.lift=H+300;e.x=rkL(p.x0,p.x1,rkSm(rkU(u,0.42,0.66)));}else e.lift=(1-rkIn(rkU(u,0.66,0.78)))*(H+300);}},
  // holds its breath, then does not: four spores on the wind, slow and far apart
  shroomKing:{d:2.3,on:[[0.46,e=>{const y=e.y-e.r*1.6;for(const c of ['#ffb84a','#e8d06a','#c8e06a'])bpPuff(e.x,y,c,9,360,'smoke');bpPuff(e.x,y,'#fff0a0',22,420);G.shake=Math.max(G.shake||0,0.18);bpP('snowSplat',e.x);for(let i=0;i<4;i++){const m=bpLetter(e,e.x+(i-1.5)*Math.max(120,W*0.13),e.y-e.r*(1.2-Math.abs(i-1.5)*0.5),0.72);m.drift=rand(0,TAU);}}]]},
  // calls two of the audience back
  lich:{d:2.3,on:[[0.3,e=>{const {py}=playerPos();e.pow.L=[-1,1].map(s=>[bpX(e.x+s*rand(W*0.16,W*0.28)),Math.min(py-210,H*0.6+rand(10,50))]);for(const [x,y] of e.pow.L){bpRing(x,y,70,'#4affb8',0.7,5);bpPuff(x,y,'#4affb8',12,120);}bpP('dig',e.x);}],
      [0.55,e=>{for(const [x,y] of e.pow.L){const m=bpSummon(e,'zombie',x,y,0.9);if(!m)continue;m.mk='burrow';bpPuff(x,y,'#4a3a2a',14,260,'shard');bpPuff(x,y,'#eafff6',10,200,'star');}bpP('sp_portal',e.x);}]],
    step(e,u){if(e.pow.L&&u<0.6&&Math.random()<0.5)for(const [x,y] of e.pow.L)G.parts.push({x:x+rand(-26,26),y,vx:0,vy:rand(-150,-60),life:0.6,max:0.6,color:Math.random()<0.5?'#4affb8':'#c8fff0',kind:'dot',rot:0,vr:0,size:rand(2,4)});}},
  // ink on the glass. the words stay clean, everything behind them does not
  kraken:{d:2.1,on:[[0.42,e=>{inkSplat();bpPuff(e.x,e.y+e.r,'#1a0a3a',26,520,'drop');G.shake=Math.max(G.shake||0,0.25);bpP('snowSplat',e.x);}],[0.62,e=>bpLetter(e,e.x-e.r*2.2,e.y+e.r*1.4)],[0.8,e=>bpLetter(e,e.x+e.r*2.2,e.y+e.r*1.4)]]},
  // beats his chest until the ceiling gives in
  yeti:{d:2.7,on:[[0.12,e=>bpP('mv_stomp',e.x)],[0.25,e=>bpP('mv_stomp',e.x)],[0.38,e=>bpP('mv_stomp',e.x)],[0.62,e=>{const g=G,y=e.y+e.r*2;g.shake=Math.max(g.shake||0,0.55);bpPuff(e.x,y,'#e6f8ff',26,460,'flake');bpPuff(e.x,y,'#9fe6ff',14,380,'shard');bpRing(e.x,y,e.r*4.4,'#e6f8ff',0.45,9);bpP('quakeSlam',e.x);const {px}=playerPos();e.pow.X=[-1.5,-0.5,0.5,1.5].map(k=>bpX(px+k*Math.min(220,W*0.15)+rand(-20,20)));for(const x of e.pow.X)bpPuff(x,40,'#e6f8ff',7,90,'flake');}],
      ...[0,1,2,3].map(i=>[0.7+i*0.08,e=>{bpLetter(e,e.pow.X[[1,3,0,2][i]],56,1.05,2);bpP('a_icicleBreak',e.x);}])]},
  // edits you: a word nobody has started on yet gets rewritten
  tome:{d:2.1,on:[[0.5,e=>{const g=G;bpP('a_bookfall',e.x);bpPuff(e.x,e.y,'#f4e6c0',20,420,'shard');bpRing(e.x,e.y,e.r*3.4,'#c86aff',0.5,7);if(!(e.progress>0)&&g.target!==e&&e.phases){const p=g.mode==='text'?pickSentence():g.mode==='classic'?pickItem('big'):g.pool[Math.floor(Math.random()*g.pool.length)];if(p){e.phases[e.phase]=p;e.chars=Array.from(p.answer);e.answer=p.answer;e.prompt=p.prompt;e.progress=0;e.hint=false;}}}],[0.62,e=>bpLetter(e,e.x-e.r*3.2,e.y)],[0.76,e=>bpLetter(e,e.x+e.r*3.2,e.y)]]},
  // the fork goes into the floor here, the fire comes up over there
  demon:{d:2.7,on:[[0.52,e=>{const g=G,{px,py}=playerPos();g.shake=Math.max(g.shake||0,0.45);bpPuff(e.x+e.r*1.4,e.y+e.r*2.6,'#ffb02a',20,420,'ember');bpP('quakeSlam',e.x);e.pow.L=[-1,0,1].map(k=>[bpX(rkL(e.x,px,0.4)+k*Math.min(260,W*0.19)),Math.max(H*0.6+16,rkL(e.y,py,0.4+0.05*Math.abs(k)))]);}],
      ...[0,1,2].map(i=>[0.68+i*0.1,e=>{const [x,y]=e.pow.L[[1,0,2][i]];scarAdd('scorch',x,y,30);bpPuff(x,y,'#ff7a1a',16,420,'ember');bpPuff(x,y,'#ffe27a',10,300);bpRing(x,y,64,'#ff8a2a',0.35,6);bpP('a_lavapop',x);bpLetter(e,x,y-14,0.9,1);}])],
    step(e,u){if(e.pow.L)e.pow.L.forEach(([x,y],i)=>{if(u<[0.78,0.68,0.88][i]&&Math.random()<0.6)G.parts.push({x:x+rand(-20,20),y:y+rand(-4,4),vx:rand(-10,10),vy:rand(-190,-70),life:0.4,max:0.4,color:Math.random()<0.5?'#ff7a1a':'#ffe27a',kind:'ember',rot:0,vr:0,size:rand(3,6)});});}},
  // shuts itself, takes the light along, and opens somewhere else
  voidEye:{d:2.7,on:[[0.2,e=>{G.voidAt=G.playTime;bpP('a_rift',e.x);}],[0.36,e=>{bpPuff(e.x,e.y,'#c86aff',18,280,'star');const s=e.x<W/2?1:-1;e.pow.x1=clamp(e.x+s*rand(W*0.16,W*0.34),e.r*4,W-e.r*4);}],[0.44,e=>{e.x=e.pow.x1;}],[0.54,e=>{bpPuff(e.x,e.y,'#ffffff',16,320,'star');bpRing(e.x,e.y,e.r*3.4,'#c86aff',0.5,7);bpP('sp_portal',e.x);}],[0.76,e=>bpLetter(e,e.x,e.y+e.r*0.6)]]}};
function bossPower(e,dt){const id=etype(e).id,B=BOSS_POW[id],g=G;if(!B)return false;const p=e.pow;
  if(p){const u0=p.t/B.d;p.t+=dt;const u=Math.min(1,p.t/B.d);for(const [at,f] of B.on)if(at>=u0&&at<u){try{f(e);}catch(er){oops(er);}}if(B.step)B.step(e,u);if(p.t>=B.d){e.pow=null;e.lift=0;e.castT=Math.max(e.castT||0,1.1);}return true;}
  if(e.windup>0||e.barrage>0||e._atk0!=null&&e._wasW)return false;
  e.powT=(e.powT??rand(3.8,5))-dt;if(e.powT>0)return false;
  const {py}=playerPos(),sp=g.enemies.filter(x=>x.spell&&!x.dead).length;if(sp>3||py-e.y<190||distToPlayer(e)<(e.d0||1)*0.4){e.powT=0.6;return false;}
  e.powT=rand(12,15)-Math.min(3,g.floor*0.35);e.pow={t:0,d:B.d};AU.p('bossVoice',{id,x:e.x,dur:B.d});return true;}
// each lands in its own way
const BOSS_LAND={slimeKing(e,y){bpPuff(e.x,y,'#6fd62e',34,480,'drop');bpPuff(e.x,y,'#c8ff8a',12,260);},shroomKing(e,y){bpPuff(e.x,y,'#6a4630',20,360,'shard');bpPuff(e.x,y-e.r*2,'#ffc45a',18,260);},lich(e,y){bpPuff(e.x,y,'#4affb8',26,300,'star');bpPuff(e.x,y,'#eafff6',10,180,'smoke');},
  kraken(e,y){bpPuff(e.x,y,'#8ae0ff',34,460,'drop');bpPuff(e.x,y,'#ffffff',12,300);},yeti(e,y){bpPuff(e.x,y,'#ffffff',26,420,'flake');bpPuff(e.x,y,'#c8e8ff',14,260,'smoke');bpPuff(e.x,y,'#9fe6ff',12,420,'shard');},tome(e,y){bpPuff(e.x,y-e.r,'#f4e6c0',26,460,'shard');bpPuff(e.x,y-e.r,'#c86aff',14,320,'star');},
  demon(e,y){bpPuff(e.x,y,'#ff7a1a',30,460,'ember');bpPuff(e.x,y,'#ffe27a',14,320);},voidEye(e,y){bpPuff(e.x,e.y,'#c86aff',26,420,'star');bpPuff(e.x,e.y,'#ffffff',10,260);}};
// and ends in its own way: [moment, what the room sees of it]
const BOSS_END={slimeKing:[[0.12,(x,y,r)=>bpPuff(x,y+r,'#6fd62e',26,420,'drop')],[0.5,(x,y,r)=>bpPuff(x,y+r*1.6,'#c8ff8a',14,220)]],
  shroomKing:[[0.3,(x,y,r)=>{for(const c of ['#ffb84a','#c8e06a'])bpPuff(x,y-r,c,12,260,'smoke');}],[0.7,(x,y,r)=>{G.shake=Math.max(G.shake||0,0.35);bpPuff(x-r*2,y+r*2,'#d8262e',18,340,'shard');bpPuff(x-r*2,y+r*2,'rgba(214,196,180,0.85)',12,180,'smoke');}]],
  lich:[[0.08,(x,y,r)=>{bpPuff(x,y,'#4affb8',28,380,'star');bpRing(x,y,r*3.6,'#4affb8',0.5,7);}],[0.5,(x,y,r)=>bpPuff(x,y+r*2,'#ece0c4',18,320,'shard')],[0.72,(x,y,r)=>bpPuff(x+r,y+r*2.2,'#ece0c4',8,200,'shard')]],
  kraken:[[0.1,(x,y,r)=>bpPuff(x,y+r,'#1a0a3a',22,420,'drop')],[0.55,(x,y,r)=>bpPuff(x,y+r*2,'#8ae0ff',22,300,'drop')]],
  yeti:[[0.5,(x,y,r)=>{G.shake=Math.max(G.shake||0,0.6);bpPuff(x,y+r*2,'#ffffff',26,420,'flake');bpP('quakeSlam',x);}],[0.86,(x,y,r)=>{for(const q of [-1.6,0,1.6])bpPuff(x+q*r,y+r*1.2,'#9fe6ff',14,460,'shard');bpP('d_shatter',x);}]],
  tome:[[0.1,(x,y,r)=>bpPuff(x,y,'#f4e6c0',36,560,'shard')],[0.35,(x,y,r)=>bpPuff(x,y,'#c86aff',18,360,'star')],[0.78,(x,y,r)=>{G.shake=Math.max(G.shake||0,0.35);bpPuff(x,y+r*2.2,'rgba(214,196,220,0.85)',12,200,'smoke');}]],
  demon:[[0.05,(x,y,r)=>bpPuff(x,y,'#ff7a1a',30,460,'ember')],[0.48,(x,y,r)=>{G.shake=Math.max(G.shake||0,0.5);bpPuff(x,y,'#4a4048',28,420,'shard');}],[0.75,(x,y,r)=>bpPuff(x,y+r*2,'#4a4048',18,240,'smoke')]],
  voidEye:[[0.82,(x,y,r)=>{G.flashW=Math.max(G.flashW||0,0.14);G.shake=Math.max(G.shake||0,0.5);for(const c of ['#ffffff','#c86aff','#ff4ab8'])bpPuff(x,y,c,16,620,'star');bpRing(x,y,r*6,'#c86aff',0.6,9);}]]};
function bossEndStep(c,dt){const L=BOSS_END[etype(c.e).id];if(!L)return;const k=c.t/c.max,k0=Math.max(0,c.t-dt)/c.max;for(const [at,f] of L)if(at>=k0&&at<k)f(c.x,c.y,c.e.r);}
/* ---------- ink on the glass: painted once, then it only slides ---------- */
const INK_T=3.2;let INK_C=null;
function inkSplat(){if(G.bf){const e=G.enemies.find(q=>q.boss&&!q.dead);if(e)G.bf.ballAt=[e.x,e.y+e.r*0.5];bfSplat(G,'ink',['#7a4ae0','#150a2c','#4a2a8a','#000004']);return;}G.inkS={t:0};const w=Math.ceil(W/2),h=Math.ceil(H/2),c=INK_C||(INK_C=document.createElement('canvas'));c.width=w;c.height=h;const x=c.getContext('2d'),R=Math.min(w,h),B=[];
  for(const [u,v,r] of [[0.06,0.2,0.3],[0.95,0.12,0.32],[0.9,0.7,0.28],[0.1,0.75,0.26],[0.36,0.36,0.17],[0.66,0.48,0.15],[0.5,0.08,0.18]]){const X=w*(u+rand(-0.04,0.04)),Y=h*(v+rand(-0.05,0.05)),q=R*r*rand(0.85,1.15);B.push([X,Y,q]);for(let i=0;i<9;i++){const a=rand(0,TAU),d=q*rand(0.9,1.7);B.push([X+Math.cos(a)*d,Y+Math.sin(a)*d,q*rand(0.05,0.2)]);}for(let i=0;i<3;i++){const dx=X+q*rand(-0.7,0.7),l=q*rand(0.7,1.6);for(let k=0;k<12;k++)B.push([dx,Y+q*0.5+l*k/12,q*0.085*(1-k*0.03)]);B.push([dx,Y+q*0.5+l,q*0.13]);}}
  const P=e=>{x.beginPath();for(const [a,b,r] of B){const n=r>R*0.1?26:12;for(let i=0;i<=n;i++){const an=i/n*TAU,s=r>R*0.1?1+0.09*Math.sin(an*5+a)+0.05*Math.sin(an*9+b):1,X=a+Math.cos(an)*(r*s+e),Y=b+Math.sin(an)*(r*s+e);i?x.lineTo(X,Y):x.moveTo(X,Y);}x.closePath();}x.fill();};
  x.fillStyle='rgba(120,70,220,0.55)';P(2.2);x.fillStyle='#120826';P(0);x.save();x.globalCompositeOperation='source-atop';for(const [a,b,r] of B)if(r>R*0.1){const g=x.createRadialGradient(a-r*0.35,b-r*0.4,0,a-r*0.35,b-r*0.4,r);g.addColorStop(0,'rgba(120,90,220,0.6)');g.addColorStop(0.5,'rgba(60,30,130,0.25)');g.addColorStop(1,'rgba(60,30,130,0)');x.fillStyle=g;x.fillRect(a-r*1.4,b-r*1.4,r*2.8,r*2.8);x.fillStyle='rgba(235,225,255,0.75)';x.beginPath();x.ellipse(a-r*0.42,b-r*0.5,r*0.17,r*0.07,-0.6,0,TAU);x.fill();}x.restore();}
function inkDraw(g,dt){const s=g.inkS;if(!s)return;s.t+=dt;if(s.t>INK_T){g.inkS=null;return;}const k=Math.min(1,s.t/0.08),f=rkU(s.t,INK_T-1.5,INK_T);ctx.save();ctx.globalAlpha=0.9*k*(1-f);ctx.drawImage(INK_C,-W*0.04*(1-k),f*f*H*0.2+s.t*9-H*0.04*(1-k),W*(1+0.08*(1-k)),H*(1+0.08*(1-k)));ctx.restore();}
const voidK=g=>{if(g.voidAt==null||(g.state!=='play'&&g.state!=='pause'))return 0;const u=g.playTime-g.voidAt;return u<0||u>2.2?0:Math.min(1,u/0.2,(2.2-u)/0.5)*0.9;};
/* ---------- the ruler's parts are painted while its guards are still walking in, one part at a time ---------- */
const BW={k:'',i:0,n:0,c:null};
function bossWarm(){const g=G;if(!g||g.state!=='play'||typeof MS_RULER==='undefined')return;if(++BW.n%4)return;
  const id=bossTh().id,key=id+g.floor+W;if(BW.k!==key){BW.k=key;BW.i=0;}
  const L=[{},{barrage:1},{phase:1},{phase:2},{phase:3},{pow:{t:0.6,d:1}},{_die:0.4,_dieKind:'king'},{_die:0.7,_dieKind:'king'},{_die:0.95,_dieKind:'king'}];if(BW.i>=L.length)return;if(L[BW.i]._die){kfGround();if(RK.gk!==dimNow())return;}
  const c=BW.c||(BW.c=document.createElement('canvas'));c.width=c.height=4;const x=c.getContext('2d'),k=Math.min(8.13,bossR(g)/16*1.8*DPR);x.setTransform(k,0,0,k,0,0);const T=bossTh();
  RK.one=true;RK.built=0;try{ENEMY_DRAW[id](x,T.color,T,0,1,false,1,Object.assign({x:0,y:0,wob:0,r:60,boss:true,phase:0,phases:[1,1,1,1],spawn:0},L[BW.i]));if(!RK.built)BW.i++;}catch(er){if(er!==RK_STOP)oops(er);}finally{RK.one=false;MS_ENV.ink=1;INK_SHADE=0;}}
/* ---------- the dead ruler at rest: one picture on the floor, but jelly still trembles when something hits the ground, and it does not lie there alone for long ---------- */
const KREST={slimeKing:['bubble',0.05,'#a8f05a'],cakeQueen:['fly',0.02],kraken:['fly',0.022],voidEye:['fly',0.025],shroomKing:['spore',0.01,'#e8c84a'],lich:['wisp',0,'#5affc8'],scrapKing:['spark',0,'#ffe27a'],demon:['smoke',0,'#5a4a54'],tome:['wisp',0,'#b07aff'],yeti:['wisp',0,'#dff6ff'],piggy:['glint',0,'#fff2b0'],drMolar:['fly',0.01],puppet:['fly',0],widow:['fly',0.012]};
function kingRest(c,g,t){const f=g.fallen,K=KREST[f.id]||['fly',0],x=f.x/f.W*W,y=f.y/f.H*H,R=f.r,fy=y+f.fy,cx=x+f.w/2;if(f.t0==null){f.t0=t;f.j=0;}kingDust(f,t-f.t0);const dt=clamp(t-(f.tt||t),0,0.1);f.tt=t;if(g.shake>0.12&&f.j<0.25)f.j=1;f.j=Math.max(0,f.j-dt*0.9);
  const a=K[1]*(f.j*f.j*1.6*Math.sin(t*22)+0.12*Math.sin(t*2.3));c.save();c.translate(cx,fy);if(K[1])c.scale(1-a*0.7,1+a);c.translate(-cx,-fy);c.drawImage(f.c,x,y,f.w,f.h);c.restore();
  if(PERF.q>2)return;const k=clamp((t-f.t0-0.6)/1.5,0,1),n=K[0],s=R/60;if(k<=0)return;c.save();
  if(n==='fly'){for(let i=0;i<4;i++){const v=(t*0.11+i*0.27)%1,sit=v<0.3,h=Math.floor(t*0.11+i*0.27)*7+i*13,hx=cx+(srand(h)-0.5)*R*3,hy=fy-R*(0.5+srand(h+1)*1.1),q=sit?0:Math.min(1,(v-0.3)*8,(1-v)*8),X=hx+q*(Math.sin(t*(3.1+i*0.7)+i)*R*0.9+Math.sin(t*17+i)*4),Y=hy-q*(R*0.7+Math.cos(t*(4.3+i*0.5)+i*2)*R*0.45+Math.sin(t*23+i)*3),z=2.3*s;c.globalAlpha=k;
      c.fillStyle='rgba(255,255,255,0.6)';const w=sit?0.5:0.6+0.5*Math.abs(Math.sin(t*70+i));for(const q2 of [-1,1]){c.beginPath();c.ellipse(X+q2*z*0.9,Y-z*0.7,z*1.05,z*0.5*w,q2*-0.6,0,TAU);c.fill();}c.fillStyle='#160a1e';c.beginPath();c.ellipse(X,Y,z*0.8,z*1.1,0.5,0,TAU);c.fill();c.fillStyle='#ff4a4a';c.beginPath();c.arc(X+z*0.4,Y-z*0.8,z*0.35,0,TAU);c.fill();}}
  else for(let i=0;i<5;i++){const p=2.6+i*0.45,v=(t/p+i*0.23)%1,h=Math.floor(t/p+i*0.23)*5+i*11,X=cx+(srand(h)-0.5)*R*3,e=Math.sin(v*Math.PI);
    if(n==='bubble'){const Y=fy-R*(0.15+srand(h+2)*0.5),r=(3+4*srand(h+3))*s*Math.min(1,v*1.3);if(v<0.8){c.globalAlpha=k;c.fillStyle='rgba(190,255,110,0.55)';c.strokeStyle='#1a3a10';c.lineWidth=1.3;c.beginPath();c.arc(X,Y-r,r,0,TAU);c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(X-r*0.35,Y-r*1.35,r*0.24,0,TAU);c.fill();}else{c.globalAlpha=k*(1-v)*5;c.strokeStyle='#d8ff8a';c.lineWidth=1.6;c.beginPath();for(let j=0;j<6;j++){const an=j*TAU/6,q=r*(1+(v-0.8)*5);c.moveTo(X+Math.cos(an)*q*0.7,Y-r+Math.sin(an)*q*0.7);c.lineTo(X+Math.cos(an)*q,Y-r+Math.sin(an)*q);}c.stroke();}}
    else if(n==='spark'){if(v>0.12)continue;const Y=fy-R*(0.6+srand(h+2)*1.4);c.globalAlpha=k;c.strokeStyle=v<0.05?'#ffffff':K[2];c.lineWidth=1.6;c.beginPath();for(let j=0;j<5;j++){const an=srand(h+j)*TAU,q=(4+9*srand(h+j*3))*s;c.moveTo(X,Y);c.lineTo(X+Math.cos(an)*q*0.5+2,Y+Math.sin(an)*q*0.5);c.lineTo(X+Math.cos(an)*q,Y+Math.sin(an)*q);}c.stroke();}
    else if(n==='glint'){if(v>0.3)continue;const Y=fy-R*srand(h+2)*0.5,q=7*s*Math.sin(v/0.3*Math.PI);c.globalAlpha=k;c.fillStyle='#ffffff';c.beginPath();for(let j=0;j<8;j++){const an=j*TAU/8,u=j%2?q*0.2:q;c.lineTo(X+Math.cos(an)*u,Y+Math.sin(an)*u);}c.closePath();c.fill();}
    else{const Y=fy-R*(0.4+v*2.2),q=(n==='smoke'?16+v*26:n==='spore'?5:12)*s;c.globalAlpha=k*e*(n==='smoke'?0.5:0.6);c.drawImage(glowSpr(K[2]),X+Math.sin(t+i*2)*8*s-q,Y-q,q*2,q*2);}}
  c.restore();}
