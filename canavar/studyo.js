/* ================= CANAVAR STÜDYOSU 2: genom → çizim + animasyon =================
   A monster is a genome: a small JSON list of traits (archetype, body, eyes, mouth, wings, arms, legs, tail,
   tentacles, horns, accessories, personality, tier, quirk). msCompile turns it into a render spec and DERIVES
   its animation from the traits instead of taking hand-typed numbers:
     wing size     → wingbeat frequency (base / size^0.8), stroke angle, how far each beat lifts the body;
                     small insect wings buzz with motion blur
     weight        → how hard each footfall squashes, stomp dust, hop height
     material      → how much it can stretch (slime jiggles, rock barely bends)
     part length   → follow-through lag and swing of tails, antennae, stalks and capes (a spring per monster)
     personality   → timing, posture and face (squint, glances, tremble, twitches, stare)
   msDraw2 draws it in any state, blended by the entity's own timers: idle, move, attack (wind-up, strike,
   recover), hurt (hit-stop, squash away from the hit, spring back) and an archetype death
   (slime melts, undead crumble to dust, golems break apart, plants wilt, elements fizzle out, the rest faint).
   Everything is drawn as a left half and mirrored; only a quirk in the genome may break the symmetry. */

// how much a material may stretch, 0 = not at all
const MS_SOFT={slime:1,smoke:0.9,fire:0.8,fur:0.7,wax:0.6,skin:0.55,plant:0.55,paper:0.45,scale:0.35,chitin:0.3,bone:0.2,metal:0.12,rock:0.06,crystal:0.05};
const MS_WEIGHT={light:0.25,mid:0.6,heavy:1};
// personality: speed, squint, glances, posture (low/tall), tremble, twitches, bounce, blink rate, breath length...
const MS_PERS={
  aggressive:{spd:1.3,squint:0.35,look:0.2,low:0.02,tall:0,blink:0.6,snap:1.6,lean:1},
  shy:{spd:1.1,squint:0,look:1.1,low:0.03,tall:0,trem:0.4,blink:1.5,hurt:1.8,brow:'worried'},
  lazy:{spd:0.6,lid:0.5,look:0.15,low:0.05,tall:0,blink:0.5,breath:1.7,snap:0.4},
  proud:{spd:0.72,squint:0.12,look:0.3,low:0,tall:0.05,chin:1,blink:0.8},
  sneaky:{spd:1,squint:0.22,look:0.7,side:1,low:0.08,tall:0,blink:0.9,burst:1},
  chaotic:{spd:1.2,look:0.9,low:0,tall:0,twitch:1,bounce:0.3,blink:1.3,snap:1.3},
  cheerful:{spd:1.15,look:0.4,low:0,tall:0.02,bounce:1,blink:1},
  creepy:{spd:0.62,look:0.05,stare:1,low:0.02,tall:0.03,twitch:0.25,blink:0.22,snap:0.5}};
// palettes by archetype: [body, accent], chosen so every monster of a family looks related and nothing is random
// sci-fi cartoon palettes: acid lime, flesh pink, teal, mustard, lavender, pickle green; accents that clash on purpose
const MS_APAL={
  blob:[['#9be15d','#ff6fb5'],['#ff8fb8','#5fe0d0'],['#5fe0c0','#ffb347'],['#b9a3ff','#d9f15a'],['#e8e05a','#8b5fbf']],
  beast:[['#d9a06a','#fff1d6'],['#a3897c','#d9f15a'],['#ff9b5a','#4a3a6a'],['#7fb8f0','#fff1d6'],['#c4b5d8','#ff7a9a']],
  insect:[['#6fd08f','#ffe04a'],['#5f86e8','#ff6a7a'],['#e0684a','#2c1c34'],['#c9e05a','#6a3a8a'],['#8b6ad8','#7fffc0']],
  undead:[['#d8e6c8','#8b6ad8'],['#b6d4c2','#ff6a7a'],['#d2c0f0','#4fe0c8'],['#a6b0d8','#ffe04a']],
  sea:[['#43c6ac','#ff8fa8'],['#5fb0ff','#ffbf7a'],['#ff8fa8','#5fe0f0'],['#8f7fff','#f0d85a'],['#4a7ad0','#eaf6ff']],
  plant:[['#6fbf4a','#ff6f9a'],['#a3e05a','#ffd04a'],['#3fa58a','#f08ad0'],['#c4d04a','#b97aff']],
  element:[['#ff9b42','#fff07a'],['#6fc8ff','#f0faff'],['#b97aff','#7fffc0'],['#9fe8ff','#ffffff']],
  golem:[['#a89a8c','#5fe8ff'],['#7f9f6a','#ffe04a'],['#9f7f6a','#ff7a3a'],['#8a8ab8','#d0b0ff']],
  demon:[['#ff5a5a','#2c1c34'],['#e8508a','#ffe04a'],['#9f4fe0','#ff9b42'],['#f06a2a','#3a1a34']],
  eye:[['#b07aff','#7fffc0'],['#ff7a9a','#ffe04a'],['#4fe0ff','#ff6fb5'],['#ff9b42','#3a2a4a']],
  bird:[['#6f80e8','#ffe04a'],['#ff9b42','#ff4f5a'],['#4a4a6a','#ffe04a'],['#eaf6ff','#5fb8ff']],
  reptile:[['#7fd05a','#ffe04a'],['#4fd0b0','#ff7a4a'],['#d8b04a','#3a2a4a'],['#ff7a4a','#ffe04a']]};
// how each archetype moves when its genome does not say
const MS_AMOVE={blob:'hop',beast:'walk',insect:'walk',undead:'drift',sea:'swim',plant:'walk',element:'drift',golem:'walk',demon:'walk',eye:'hover',bird:'fly',reptile:'slither'};
// quirks: how long each takes (seconds) in its 4–8 s cycle
const MS_QDUR={hiccup:0.5,yawn:2,sneeze:1.1,lookAround:2.2,chaseTail:1.1,fixCrown:2.4,shedDust:99,scar:0,brokenHorn:0,droopLid:0};
const msEob=u=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(u-1,3)+c1*Math.pow(u-1,2);};
const msSrand=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};

/* ---------- genome → spec ---------- */
const MS_DIM={orb:[12.5,12],drop:[12.5,13.5],pear:[13,14],bean:[10,15],block:[13,12.5],segment:[12.5,10.5],dome:[14,12.5],spiky:[13,12],cloud:[12.5,11],ghost:[12,12.5],rock:[13.5,13],crystal:[11,14],fur:[13.5,12.5],blob:[14,12]};
function msBodyKind(B){const s=B.shape||'sphere',m=B.mat;
  if(m==='fur'&&/sphere|drop|pear|cloud/.test(s))return 'fur';
  if(m==='rock'&&/angular|sphere/.test(s))return 'rock';
  if(m==='crystal')return 'crystal';
  if((m==='smoke'||m==='fire')&&s==='drop')return 'ghost';
  if(m==='slime'&&/drop|sphere/.test(s))return 'blob';
  return {drop:'drop',pear:'pear',sphere:'orb',long:'bean',angular:'block',segmented:'segment',dome:'dome',spiky:'spiky',star:'star',cloud:'cloud',ghost:'ghost'}[s]||'orb';}
// where n eyes sit on the face, as [x/w, y/h, size] for the left half and the middle
const MS_EYEPOS={1:[[0,-0.25,1]],2:[[-0.38,-0.3,1]],3:[[-0.4,-0.22,1],[0,-0.64,0.82]],4:[[-0.4,-0.18,1],[-0.22,-0.62,0.74]],
  5:[[-0.4,-0.16,1],[-0.24,-0.58,0.76],[0,-0.82,0.66]],6:[[-0.44,-0.12,0.9],[-0.17,-0.4,1],[-0.48,-0.6,0.68]],
  7:[[-0.44,-0.12,0.9],[-0.17,-0.4,1],[-0.48,-0.6,0.68],[0,-0.84,0.64]],8:[[-0.44,-0.1,0.85],[-0.15,-0.36,1],[-0.5,-0.56,0.68],[-0.22,-0.8,0.62]]};
const MS_EYER={1:6,2:3.9,3:3.4,4:3.1,5:2.9,6:2.7,7:2.55,8:2.45};
function msPalG(G){const fam=MS_APAL[G.arch]||MS_APAL.beast,R=msRng((G.seed||1)+7);
  let [b,a]=G.pal&&G.pal.b?[G.pal.b,G.pal.a||'#f4ead0']:fam[(G.palIx!=null?G.palIx:Math.floor(msRng(G.seed||1)()*fam.length))%fam.length];
  const P=msPal(b,R);P.a=a;P.acc=a;if(G.pal&&G.pal.iris)P.iris=G.pal.iris;if(G.pal&&G.pal.mem)P.mem=G.pal.mem;
  P.wingc=msMix('#e8f8ff',a,0.18);P.cape=G.pal&&G.pal.cape||msMix(msD(b,0.45),'#8a1a3a',0.5);return P;}
function msCompile(G){G=G||{};const B=G.body||{},kind=msBodyKind(B),R=msRng((G.seed||1)*7+3);
  let [bw,bh]=MS_DIM[kind];const sig=typeof MS_SIG!=='undefined'&&G.tier!=='boss'?MS_SIG[G.id]:null;if(sig&&sig.dim)[bw,bh]=sig.dim;
  const S={G,sig,id:G.id,seed:(G.seed||1)%997,body:kind,mat:B.mat||'skin',bw,bh,pat:G.pattern||null,P:msPalG(G),sc:G.scale||1};
  if(kind==='fur'){S.tufts=20+Math.floor(R()*10);S.furDep=0.14+R()*0.08;}
  // eyes
  const E=G.eyes||{n:2},n=Math.max(0,Math.min(8,E.n??2)),sz=E.size||1,type=E.type||'round';
  S.eyes={type,list:[],lid:E.lid||null,veins:!!E.veins,slit:type==='slit',stalk:E.place==='stalks'||type==='stalk',scatter:E.place==='scatter'};
  if(n){const r0=(MS_EYER[n]||2.5)*sz*(type==='bug'?1.2:1);
    if(S.eyes.stalk&&n>2){S.eyes.list.push([0,-bh*0.22,r0*1.35*1.6/Math.max(1.6,sz)]);S.tent={n:n-1,eyes:1};}
    else if(S.eyes.scatter){const rr=msRng(G.seed||1);for(let i=0;i<Math.floor(n/2);i++){const x=-(0.2+rr()*0.55),y=-0.65+rr()*1.0,s=0.7+rr()*0.5;S.eyes.list.push([x*bw,y*bh,r0*s],[-x*bw,y*bh,r0*s]);}if(n%2)S.eyes.list.push([0,-bh*0.3,r0*1.1]);}
    else for(const [x,y,s] of MS_EYEPOS[n]){S.eyes.list.push([x*bw,y*bh,r0*s]);if(x)S.eyes.list.push([-x*bw,y*bh,r0*s]);}
    if(S.eyes.stalk&&n<=2)S.eyes.list=S.eyes.list.map(([x,y,r])=>[x*1.1,-bh*1.05,r]);}
  const eyeBot=S.eyes.list.length&&!S.eyes.stalk?Math.max(...S.eyes.list.map(([x,y,r])=>y+r)):-bh*0.2;
  // mouth
  const Mo=G.mouth||{type:'grin'},ms=Mo.size||1;
  if(Mo.type&&Mo.type!=='none'){const big=Mo.type==='chomp'||Mo.type==='lamprey';S.mouth={type:Mo.type,w:Math.min(bw*0.82,bw*0.6*ms*(big?0.95:1)),h:4.4*ms*(big?1.05:1),y:Math.min(bh*0.62,Math.max(eyeBot+2.4,bh*0.16)),fangs:Mo.fangs??(G.pers==='aggressive'||G.arch==='demon'),n:9,dirty:G.arch==='undead'||G.arch==='golem',seed:S.seed};
    if(Mo.type==='lamprey'){S.mouth.w=bw*0.32*ms;S.mouth.h=1;}
    if(Mo.type==='o'||Mo.type==='smile'||Mo.type==='fangs'||Mo.type==='buck'){S.mouth.w*=0.55;S.mouth.h*=0.65;}
    if(Mo.type==='beak'){S.mouth.w=bw*0.55*ms;S.mouth.h=4.6*ms;S.mouth.col=G.pal&&G.pal.beak||'#ffb83a';}
    if(Mo.type==='jaw'){S.mouth.w=bw*0.55*ms;S.mouth.h=3.8*ms;S.mouth.col=msD(S.P.b,0.55);}}
  // limbs and extras
  if(G.wings)S.wings={type:G.wings.type||'bat',size:G.wings.size||1,n:G.wings.n||2};
  if(G.arms)S.arms={len:G.arms.len||1,th:G.arms.th||1,tip:G.arms.tip||'claw',pos:G.arms.pos||'side'};
  if(G.legs&&G.legs.n)S.legs={n:G.legs.n,len:G.legs.len??0.4};
  if(G.tail)S.tail={len:G.tail.len||1,seg:G.tail.seg||0,tip:G.tail.tip||'spike',th:G.tail.th||1};
  if(G.tentacles)S.tent={n:G.tentacles.n||6,len:G.tentacles.len||1.2,th:(G.tentacles.th||1)*4.6};
  if(G.horns&&G.horns.n)S.horns={n:G.horns.n,curl:G.horns.curl||0,len:G.horns.len||1};
  if(G.antennae)S.ant={len:G.antennae.len||1,type:G.antennae.type||'ball'};
  if(G.fins)S.fins={dorsal:!!G.fins.dorsal,side:G.fins.side!==false};
  if(G.hair)S.hair=G.hair;if(G.ear)S.ear=G.ear;if(G.nose)S.nose=G.nose;if(G.lure)S.lure=1;if(G.pal&&G.pal.hair)S.P.hair=G.pal.hair;
  S.acc=new Set(G.acc||[]);
  for(const h of ['crown','shrooms','pyramid'])if(S.acc.has(h))S.hat=h;
  if(G.tier==='boss'&&!S.hat&&!S.acc.has('mask')&&!S.acc.has('candle'))S.hat='crown';
  if(G.tier==='elite'&&!S.acc.size)S.acc.add('armor');
  S.quirk=G.quirk||null;S.pers=G.pers||'cheerful';S.cheek=G.pers==='cheerful'||G.pers==='shy';
  S.brows=G.pers==='aggressive'?'angry':MS_PERS[S.pers]&&MS_PERS[S.pers].brow||null;
  if(G.pers==='aggressive'&&!S.eyes.lid&&type==='round')S.eyes.lid='angry';
  S.K=msDerive(G);S.move=G.move||MS_AMOVE[G.arch]||'walk';
  S.death=G.death||(B.mat==='slime'?'melt':G.arch==='undead'||B.mat==='bone'||B.mat==='smoke'?'dust':G.arch==='golem'||/rock|crystal|metal/.test(B.mat)?'break':G.arch==='plant'||B.mat==='plant'?'wilt':G.arch==='element'||B.mat==='fire'?'fizzle':'faint');
  if(typeof msDreadFit!=='undefined')msDreadFit(S);if(sig&&sig.fit)sig.fit(S);return S;}
function msDerive(G){const B=G.body||{},soft=MS_SOFT[B.mat]??0.55,boss=G.tier==='boss',wt=Math.min(1,(MS_WEIGHT[B.weight]??0.6)+(boss?0.25:0)),P=MS_PERS[G.pers]||MS_PERS.cheerful;
  const W=G.wings,ws=W?W.size||1:0,buzz=W&&W.type==='insect',moth=W&&W.type==='moth';
  const K={soft,wt,P,spd:(P.spd||1)*(boss?0.8:1)*(1.15-wt*0.3)};
  if(W){K.flapHz=(buzz?14:moth?4:2.7)/Math.pow(ws,0.8);K.flapAmp=buzz?0.28+0.1*ws:0.42+0.28*Math.min(2.5,ws);K.flyBob=buzz?0.35:0.7+1.2*ws;K.blur=K.flapHz>7;}
  K.walkHz=(wt>0.8?2.1:wt>0.4?3:4.2)*K.spd;K.squash=0.02+0.12*soft;K.impact=wt;K.hop=(1-wt)*4.5+soft*2.5;
  // follow-through: a longer tail/antenna lags more and swings wider
  const L=Math.max(G.tail?G.tail.len||1:0,G.antennae?G.antennae.len||1:0,G.tentacles?G.tentacles.len||1:0,1);K.lag=0.05+0.07*L;K.swing=0.6+0.5*L;
  return K;}

/* ---------- entity timers → state ---------- */
function msState(S,e,t){const st={T:t,still:false,ant:0,atk:-1,hurt:-1,hs:1,die:-1,sway:0,lagY:0};if(!e)return st;
  const dt=Math.min(0.05,Math.max(0,t-(e._lt??t)));e._lt=t;
  if(e._px!=null&&dt>0){const vx=(e.x-e._px)/dt;e._vx=(e._vx||0)+(vx-(e._vx||0))*Math.min(1,dt*8);}e._px=e.x;
  // one damped spring per monster drives the follow-through of every long part
  const tgt=Math.max(-0.8,Math.min(0.8,-(e._vx||0)*0.012)),acc=55*(tgt-(e._sw||0))-6.5*(e._swv||0);e._swv=(e._swv||0)+acc*dt;e._sw=(e._sw||0)+e._swv*dt;st.sway=e._sw;
  st.still=!!e._still;
  // attack: the game's wind-up is the anticipation, the strike plays the moment it ends
  if(e.windup>0){if(!e._wu0)e._wu0=Math.max(e.windup,0.3);st.ant=Math.min(1,1-e.windup/e._wu0);e._wasW=1;}
  else if(e._wasW){e._wasW=0;e._atk0=t;e._wu0=0;}
  if(e._atk0!=null&&t>=e._atk0&&t-e._atk0<0.55)st.atk=(t-e._atk0)/0.55;
  // hurt: a heavy hit (hurtT) or a small flinch for each letter typed into it
  if(e.hurtT>0&&(e._hu||0)<e.hurtT-0.02){e._hit0=t;e._hs=1;}e._hu=e.hurtT||0;
  if(e.popAt&&e.popAt!==e._pop){if(e._pop!=null&&(e._hit0==null||t-e._hit0>0.15)){e._hit0=t;e._hs=0.4;}e._pop=e.popAt;}
  if(e._hit0!=null&&t>=e._hit0&&t-e._hit0<0.8){st.hurt=t-e._hit0;st.hs=e._hs;if(st.hurt<0.03+0.04*st.hs)st.T=e._hit0;}// a few frames of hit-stop
  if(e._die!=null){st.die=e._die;st.dk=e._dieKind;}
  if(e._lab){st.still=e._still;}
  return st;}

/* ---------- animation numbers for this frame ---------- */
function msAnim2(S,T,st){const K=S.K,P=K.P,h=S.bh,sd=S.seed,A={T,sx:1,sy:1,x:0,y:0,rot:0,lift:()=>0,wingA:0,fold:1,tipLag:0,legPh:0,arm:0,hair:0,fin:0,
    lid:P.lid||0,squint:P.squint||0,look:null,open:0.72,snap:0,dust:0,q:-1,shut:0,flip:1,sway:st.sway||0,stare:!!P.stare,crownTilt:0,kx:0,armD:0,legAmp:1,piv:0,air:0};
  const tm=T*K.spd,soft=K.soft,mv=st.still?'idle':S.move;
  if(P.twitch){const j=Math.floor(tm*2.1);if(msSrand(j*3.7+sd)>0.78){const u=tm*2.1-j,b=Math.sin(Math.min(1,u*3)*Math.PI);A.rot+=(msSrand(j+sd)-0.5)*0.24*P.twitch*b;A.x+=(msSrand(j*1.3+1)-0.5)*1.8*P.twitch*b;}}
  A.breath=Math.sin(tm*2.1/(P.breath||1));
  // wings: a real stroke while flying; folded and resting while walking
  const flying=S.wings&&!/walk|hop|slither/.test(mv)||S.wings&&S.move==='fly';
  if(S.wings){const W=S.wings;
    if(W.type==='insect'){A.wingA=Math.sin(T*K.flapHz*TAU)*K.flapAmp;A.y+=Math.sin(T*K.flapHz*TAU)*0.3+Math.sin(T*1.3)*1.1;}
    else if(flying){const fp=(T*K.flapHz)%1,amp=K.flapAmp*2;let ang,fold;
      if(fp<0.36){const u=msEio(fp/0.36);ang=amp*0.6-amp*u;fold=1;}else{const u=msEio((fp-0.36)/0.64);ang=-amp*0.4+amp*u;fold=1-0.3*Math.sin(u*Math.PI);}
      A.wingA=ang;A.fold=fold;A.tipLag=Math.sin((fp-0.14)*TAU)*0.28;A.y+=-Math.sin(Math.min(1,fp/0.5)*Math.PI)*K.flyBob+K.flyBob*0.4;A.sy*=1+0.03*Math.sin(fp*TAU+1.2);A.sx*=1-0.02*Math.sin(fp*TAU+1.2);}
    else{A.wingA=0.12+0.05*A.breath;A.fold=0.72;}}
  if(st.still||!msGo(A,S,T))switch(mv){
    case 'walk':{const s=T*K.walkHz;A.legPh=s;const pass=Math.abs(Math.sin(s)),contact=Math.pow(1-pass,3),q=K.squash*(0.6+K.impact)*contact;
      A.y+=-pass*(0.9+K.impact)+0.5;A.sy*=1-q;A.sx*=1+q*0.85;A.rot+=Math.sin(s)*0.035*K.impact;A.dust=K.impact>0.7?contact:0;
      A.lift=sd2=>Math.pow(Math.max(0,Math.sin(s+(sd2>0?0:Math.PI))),1.4)*(1.8+1.4*(1-K.impact));
      A.arm+=Math.sin(s*2-0.9)*0.07;A.hair+=Math.sin(s*2-1.4)*0.06;break;}
    case 'hop':{const hp=(T*1.45*K.spd)%1;let up=0,q=0;
      if(hp>0.15&&hp<0.85)up=Math.sin((hp-0.15)/0.7*Math.PI);
      q=hp<0.15?1-hp/0.15:hp>0.85?(hp-0.85)/0.15:0;q=msEio(q);
      const after=hp<0.5?hp/1.45/K.spd:9,jig=Math.exp(-after*7)*Math.sin(after*34)*0.07*soft;
      A.y-=up*K.hop*2.2;A.sy*=(1-q*(0.06+0.18*soft))*(1+up*0.1*soft)+jig;A.sx*=(1+q*(0.05+0.16*soft))*(1-up*0.07*soft)-jig;A.hair+=up*0.15;A.arm-=up*0.4;break;}
    case 'slither':{const s=T*2.4*K.spd;A.x+=Math.sin(s)*1.6;A.rot+=Math.sin(s-0.6)*0.05;A.sy*=1+0.04*Math.sin(s*2)*(0.4+soft);A.sx*=1-0.03*Math.sin(s*2)*(0.4+soft);break;}
    case 'swim':{A.y+=Math.sin(T*1.6*K.spd)*1.4;A.rot+=Math.sin(T*1.2*K.spd)*0.04;A.fin=Math.sin(T*4.2*K.spd);break;}
    case 'fly':break;
    case 'drift':case 'hover':{A.y+=Math.sin(T*1.7*K.spd)*1.2;A.x+=Math.sin(T*0.8*K.spd)*0.6;A.fin=Math.sin(T*2.4);break;}
    default:{A.fin=Math.sin(T*1.6)*0.5;if(S.move==='hover'||S.move==='drift'||S.move==='swim'||flying)A.y+=Math.sin(T*1.5*K.spd)*1;}}
  // breathing, softer bodies breathe bigger
  A.sy*=1+0.024*(0.3+soft)*A.breath;A.sx*=1-0.016*(0.3+soft)*A.breath;
  if(P.bounce&&mv==='idle'){const b=Math.max(0,Math.sin(T*3.4));A.y-=b*b*1.4*P.bounce;}
  // posture
  A.y+=(P.low||0)*h;A.sy*=1+(P.tall||0)-(P.low||0)*0.6;if(P.trem)A.x+=Math.sin(T*47)*0.35*P.trem;
  // glances: hold a direction, then flick to the next one
  if(P.look>0.3||P.side){const seg=T*0.55*(P.look||0.5)+sd,i=Math.floor(seg),f=seg-i,dir=k=>P.side?(k%2?1:-1)*0.9:(msSrand(k*7.3+sd)*2-1)*0.9,e=msEio(Math.min(1,f/0.12));A.look=[dir(i-1)+(dir(i)-dir(i-1))*e,0.25];}
  // the mouth idles almost shut and snaps now and then
  const cyc=(T*0.38*(P.snap||1)+(sd%97)*0.013)%1;let snap=0;
  if(cyc<0.15){const u=cyc/0.15;snap=u<0.3?msEio(u/0.3)*1.15:u<0.55?1.15-0.25*msEio((u-0.3)/0.25):0.9*(1-msEio((u-0.55)/0.45));}
  A.snap=snap;A.open=0.72+0.05*A.breath+0.38*snap;A.arm+=Math.sin(T*1.7-0.6)*0.08;A.hair+=Math.sin(T*2.1-1.1)*0.05;
  // quirk clock: once every 4–8 s
  if(S.quirk&&MS_QDUR[S.quirk]){const per=4+4*msSrand(sd*1.3),q=(T+sd*0.7)%per,d=MS_QDUR[S.quirk];if(q<d){const u=q/d;A.q=u;
    switch(S.quirk){
      case 'hiccup':if(u<0.3){const b=Math.sin(u/0.3*Math.PI);A.y-=3*b;A.sy*=1+0.08*b;A.sx*=1-0.05*b;}break;
      case 'yawn':{const b=Math.sin(Math.min(1,u*1.25)*Math.PI);A.open=0.72+1.1*b;A.shut=b>0.4?1:0;A.sy*=1+0.05*b;A.arm-=0.5*b;break;}
      case 'sneeze':if(u<0.62){A.y-=1.4*u;A.sy*=1+0.08*u;A.shut=u>0.4?1:0;A.open=0.5+u;}else if(u<0.75){const b=(u-0.62)/0.13;A.y+=3*b;A.sy*=0.9;A.open=1.5;A.shut=1;}break;
      case 'lookAround':A.look=[Math.sin(u*TAU)*0.95,0.1];break;
      case 'chaseTail':A.flip=Math.cos(msEio(u)*TAU);A.y-=Math.sin(u*Math.PI)*2;break;
      case 'fixCrown':A.crownTilt=u<0.65?msEio(u/0.65)*0.38:0.38*(1-msEio((u-0.65)/0.35));if(u>0.55&&u<0.85)A.arm-=0.9*Math.sin((u-0.55)/0.3*Math.PI);break;}}}
  if(st.roar>0){MS_STRIKES.roar(A,0,1-Math.min(1,st.roar/0.8),0,0.4,T);A.sx*=1.05;A.sy*=1.07;}
  else if((st.ant>0||st.atk>=0)&&msStrike(A,S,st,T)){}else{
  // wind-up: pull back and gather, eyes narrow, mouth clamps shut, arms rise
  if(st.ant>0){const u=msEio(st.ant),g=0.5+soft;A.y-=2.4*u;A.sy*=1-0.13*u*g;A.sx*=1+0.1*u*g;A.arm-=0.8*u;A.squint=Math.max(A.squint,0.55*u);A.open=A.open*(1-u)+0.3*u;A.hair-=0.2*u;}
  // strike: a fast lunge with overshoot, then an eased recovery
  if(st.atk>=0){const u=st.atk,p=u<0.22?msEob(u/0.22):1-msEio((u-0.22)/0.78),g=0.5+soft;A.y+=5.5*p;A.sy*=1+0.16*p*g;A.sx*=1-0.1*p*g;A.open=Math.max(A.open,0.72+0.9*p);A.arm+=1.1*p;A.hair+=0.3*p;A.squint=Math.max(A.squint,0.3*p);}}
  // hurt: squash away from the hit and spring back, eyes squeezed shut for a moment
  if(st.hurt>=0){const x=st.hurt,p=Math.exp(-x*7)*Math.cos(x*26)*0.22*st.hs*(P.hurt||1)*(0.4+soft);A.sy*=1-p;A.sx*=1+p*0.9;A.y-=Math.max(0,p)*9;if(x<0.28*st.hs+0.08)A.shut=1;A.open=Math.max(A.open,1.05*Math.exp(-x*4));A.hair+=p*1.5;}
  return A;}

/* ---------- body outline (shared by the body, its patterns, materials and the death clip) ---------- */
function msBodyBuild(c,S,t){const w=S.bw,h=S.bh,sd=S.seed;if(S.sig&&S.sig.body){S.sig.body(c,w,h,t||0);return;}
  switch(S.body){
    case 'fur':msFurPath(c,0,0,w,h,S.tufts||22,S.furDep||0.16,sd);break;
    case 'blob':msBlobSmooth(c,w,h,t||0,sd);break;
    case 'bean':c.beginPath();c.moveTo(0,-h);c.bezierCurveTo(w*1.05,-h,w*1.1,h*0.2,w*0.95,h*0.7);c.quadraticCurveTo(w*0.7,h,0,h);c.quadraticCurveTo(-w*0.7,h,-w*0.95,h*0.7);c.bezierCurveTo(-w*1.1,h*0.2,-w*1.05,-h,0,-h);c.closePath();break;
    case 'block':msRRect(c,-w,-h,w*2,h*2,Math.min(w,h)*0.45);break;
    case 'pear':c.beginPath();c.moveTo(0,-h);c.bezierCurveTo(w*0.75,-h,w*0.7,-h*0.2,w*1.02,h*0.45);c.quadraticCurveTo(w*1.05,h,0,h);c.quadraticCurveTo(-w*1.05,h,-w*1.02,h*0.45);c.bezierCurveTo(-w*0.7,-h*0.2,-w*0.75,-h,0,-h);c.closePath();break;
    case 'drop':c.beginPath();c.moveTo(0,-h*1.15);c.bezierCurveTo(w*0.3,-h*0.7,w*1.05,-h*0.2,w*0.98,h*0.35);c.bezierCurveTo(w*0.92,h*0.95,-w*0.92,h*0.95,-w*0.98,h*0.35);c.bezierCurveTo(-w*1.05,-h*0.2,-w*0.3,-h*0.7,0,-h*1.15);c.closePath();break;
    case 'ghost':{c.beginPath();c.moveTo(-w,0);c.bezierCurveTo(-w,-h*1.35,w,-h*1.35,w,0);c.lineTo(w*1.02,h*0.75);const n=5,tt=t||0;
      for(let i=0;i<n;i++){const x0=w-(i/n)*2*w,x1=w-((i+1)/n)*2*w,j=Math.min(i,n-1-i),yy=h*(0.75+0.28*Math.sin(tt*5+j*1.7));c.quadraticCurveTo((x0+x1)/2,yy+h*0.5,x1,h*0.75);}c.closePath();break;}
    case 'spiky':{c.beginPath();const n=24;for(let i=0;i<=n;i++){const a=i/n*TAU-Math.PI/2,top=Math.sin(a)<0.1,sp=top&&i%2?1.32+0.12*msSrand(sd+Math.min(i,n-i)):1;const x=Math.cos(a)*w*sp,y=Math.sin(a)*h*sp;i?c.lineTo(x,y):c.moveTo(x,y);}c.closePath();break;}
    case 'cloud':{c.beginPath();const n=9;for(let i=0;i<n;i++){const a=i/n*TAU-Math.PI/2,a2=(i+1)/n*TAU-Math.PI/2,am=(a+a2)/2,p=[Math.cos(a)*w,Math.sin(a)*h],q=[Math.cos(a2)*w,Math.sin(a2)*h];if(!i)c.moveTo(p[0],p[1]);c.quadraticCurveTo(Math.cos(am)*w*1.38,Math.sin(am)*h*1.38,q[0],q[1]);}c.closePath();break;}
    case 'dome':c.beginPath();c.moveTo(-w,h*0.35);c.bezierCurveTo(-w*1.05,-h*1.25,w*1.05,-h*1.25,w,h*0.35);c.quadraticCurveTo(0,h*0.75,-w,h*0.35);c.closePath();break;
    case 'rock':{// a chunky boulder of flat faces, mirrored
      const R=[[0,-1.02],[0.52,-0.9],[0.92,-0.45],[1.02,0.12],[0.86,0.7],[0.42,0.98],[0,1]];c.beginPath();R.forEach(([x,y],i)=>i?c.lineTo(x*w,y*h):c.moveTo(x*w,y*h));for(let i=R.length-2;i>0;i--)c.lineTo(-R[i][0]*w,R[i][1]*h);c.closePath();break;}
    case 'crystal':{const R=[[0,-1.25],[0.55,-0.7],[0.9,0.1],[0.62,0.85],[0,1]];c.beginPath();R.forEach(([x,y],i)=>i?c.lineTo(x*w,y*h):c.moveTo(x*w,y*h));for(let i=R.length-2;i>0;i--)c.lineTo(-R[i][0]*w,R[i][1]*h);c.closePath();break;}
    case 'segment':c.beginPath();c.ellipse(0,h*0.2,w*1.02,h*1.15,0,0,TAU);break;
    case 'star':msStarPath(c,w,h);break;
    default:c.beginPath();c.ellipse(0,0,w,h,0,0,TAU);}}
function msRRect(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function msBody2(c,S,P,t){const w=S.bw,h=S.bh,m=S.mat,O={noise:/rock|bone|fur|scale|chitin/.test(m)?0.2:/slime|crystal|fire|smoke/.test(m)?0:0.08,sd:m==='crystal'||m==='metal'?0.2:0.15};
  if(S.body==='segment'&&!(S.sig&&S.sig.body)){for(let k=2;k>=0;k--){const yy=h*0.55*k-h*0.2,ww=w*(1-k*0.1);msShape(c,()=>{c.beginPath();c.ellipse(0,yy,ww,h*0.52,0,0,TAU);},k===0?P.b:msMix(P.b,P.d,0.15*k),[-ww,yy-h*0.5,ww,yy+h*0.5],O);}return;}
  msShape(c,()=>msBodyBuild(c,S,t),P.b,[-w-2,-h-2,w+2,h*(S.body==='blob'||S.body==='ghost'?1.3:1)+2],O);}

/* ---------- materials: each its own texture, never one noise for all ---------- */
function msMaterial(c,S,P,A){const w=S.bw,h=S.bh,sd=S.seed,m=S.mat,T=A.T;c.save();msBodyBuild(c,S,T);c.clip();
  switch(m){
    case 'slime':{// see-through: a lit core, bubbles drifting up, a dark inner rim and a big wet reflection
      c.fillStyle=msMix(P.b,'#ffffff',0.3);c.globalAlpha=0.45;c.beginPath();c.ellipse(w*0.05,h*0.25,w*0.6,h*0.5,0,0,TAU);c.fill();c.globalAlpha=1;
      for(let i=0;i<3;i++){const x=(0.25+0.4*msSrand(sd+i))*w,y=h*(0.7-((T*0.18+msSrand(sd*3+i))%1)*1.4),r=0.9+1.3*msSrand(sd+i*5);for(const s of (i===2?[0]:[-1,1])){const bx=i===2?0:s*x;c.strokeStyle=msHi(P.b);c.lineWidth=0.6;c.beginPath();c.arc(bx,y,r,0,TAU);c.stroke();c.fillStyle='rgba(255,255,255,0.85)';c.beginPath();c.arc(bx-r*0.35,y-r*0.35,r*0.28,0,TAU);c.fill();}}
      msBodyBuild(c,S,T);c.lineWidth=3;c.strokeStyle=msSh(P.b);c.globalAlpha=0.5;c.stroke();c.globalAlpha=1;
      c.fillStyle='rgba(255,255,255,0.8)';c.beginPath();c.ellipse(-w*0.5,-h*0.5,w*0.3,h*0.13,-0.65,0,TAU);c.fill();c.beginPath();c.ellipse(-w*0.72,-h*0.12,w*0.06,h*0.1,-0.2,0,TAU);c.fill();break;}
    case 'scale':{for(let r=0;r<8;r++)for(let k=-5;k<=5;k++){const x=k*4+(r%2)*2,y=-h*0.95+r*3.6;if(Math.abs(x)>w)continue;c.fillStyle=msSh(P.b);c.beginPath();c.arc(x,y+1.2,2.4,0,Math.PI);c.fill();c.strokeStyle=msHi(P.b);c.lineWidth=0.5;c.beginPath();c.arc(x,y,2.2,Math.PI*1.15,Math.PI*1.85);c.stroke();}break;}
    case 'bone':{// matte, with cracks and a suture
      c.strokeStyle=msD(P.b,0.5);c.lineWidth=0.7;c.beginPath();c.moveTo(0,-h*1.05);c.lineTo(-w*0.06,-h*0.75);c.lineTo(w*0.04,-h*0.6);c.lineTo(-w*0.03,-h*0.45);c.stroke();
      c.beginPath();c.moveTo(w*0.85,h*0.1);c.lineTo(w*0.6,h*0.2);c.lineTo(w*0.55,h*0.38);c.lineTo(w*0.4,h*0.42);c.moveTo(-w*0.9,-h*0.3);c.lineTo(-w*0.62,-h*0.25);c.lineTo(-w*0.55,-h*0.1);c.stroke();
      c.strokeStyle='rgba(255,255,255,0.6)';c.lineWidth=0.4;c.beginPath();c.moveTo(-w*0.06+0.5,-h*0.75);c.lineTo(w*0.04+0.5,-h*0.6);c.stroke();break;}
    case 'rock':{// lit and shadowed faces with hard edges, a crack, a few flecks
      c.fillStyle=msHi(P.b);c.globalAlpha=0.6;c.beginPath();c.moveTo(-w*0.52,-h*0.9);c.lineTo(0,-h*1.02);c.lineTo(-w*0.1,-h*0.35);c.lineTo(-w*0.75,-h*0.2);c.closePath();c.fill();
      c.fillStyle=msSh(P.b);c.globalAlpha=0.55;c.beginPath();c.moveTo(w*0.92,-h*0.45);c.lineTo(w*1.02,h*0.12);c.lineTo(w*0.86,h*0.7);c.lineTo(w*0.45,h*0.3);c.closePath();c.fill();c.globalAlpha=1;
      c.strokeStyle=msD(P.b,0.45);c.lineWidth=0.7;c.beginPath();c.moveTo(-w*0.1,-h*0.35);c.lineTo(w*0.45,h*0.3);c.lineTo(w*0.42,h*0.98);c.moveTo(-w*0.1,-h*0.35);c.lineTo(-w*0.45,h*0.35);c.lineTo(-w*0.42,h*0.98);c.stroke();
      c.fillStyle=P.a;for(const [x,y] of [[-0.6,0.55],[0.62,-0.6],[-0.2,0.78]]){c.beginPath();c.arc(x*w,y*h,0.7,0,TAU);c.fill();}break;}
    case 'crystal':{c.strokeStyle='rgba(255,255,255,0.7)';c.lineWidth=0.6;c.beginPath();c.moveTo(0,-h*1.25);c.lineTo(0,h);c.moveTo(-w*0.55,-h*0.7);c.lineTo(0,-h*0.2);c.lineTo(w*0.55,-h*0.7);c.moveTo(-w*0.9,h*0.1);c.lineTo(0,h*0.35);c.lineTo(w*0.9,h*0.1);c.stroke();
      c.fillStyle='rgba(255,255,255,0.35)';c.beginPath();c.moveTo(-w*0.55,-h*0.7);c.lineTo(0,-h*1.25);c.lineTo(0,-h*0.2);c.closePath();c.fill();
      for(let i=0;i<3;i++){const tw=Math.max(0,Math.sin(T*2.2+i*2.1)),x=(i-1)*w*0.5,y=-h*0.3+i%2*h*0.6;if(tw>0.2){c.fillStyle='rgba(255,255,255,'+tw+')';c.beginPath();c.moveTo(x,y-2.4*tw);c.lineTo(x+0.5,y-0.5);c.lineTo(x+2.4*tw,y);c.lineTo(x+0.5,y+0.5);c.lineTo(x,y+2.4*tw);c.lineTo(x-0.5,y+0.5);c.lineTo(x-2.4*tw,y);c.lineTo(x-0.5,y-0.5);c.closePath();c.fill();}}break;}
    case 'plant':{// leaf veins: a midrib and mirrored side veins
      c.strokeStyle=msSh(P.b);c.lineWidth=0.9;c.beginPath();c.moveTo(0,-h);c.lineTo(0,h);for(let k=0;k<4;k++){const y=-h*0.6+k*h*0.42;for(const s of [-1,1]){c.moveTo(0,y);c.quadraticCurveTo(s*w*0.4,y-h*0.05,s*w*0.9,y-h*0.3);}}c.stroke();
      c.strokeStyle=msHi(P.b);c.lineWidth=0.4;c.beginPath();c.moveTo(-0.7,-h);c.lineTo(-0.7,h);c.stroke();break;}
    case 'fire':{// hard-edged inner flame bands that flicker
      const f=k=>Math.sin(T*9+k)*0.06;c.fillStyle='#ffb03a';c.beginPath();c.ellipse(0,h*0.25,w*(0.68+f(1)),h*(0.7+f(2)),0,0,TAU);c.fill();c.fillStyle='#ffe88a';c.beginPath();c.ellipse(0,h*0.45,w*(0.38+f(3)),h*(0.45+f(4)),0,0,TAU);c.fill();break;}
    case 'smoke':{c.strokeStyle=msHi(P.b);c.globalAlpha=0.55;c.lineWidth=0.9;for(const s of [-1,1]){c.beginPath();const ph=T*1.2;c.moveTo(s*w*0.7,h*0.6);c.bezierCurveTo(s*w*0.2,h*(0.2+0.1*Math.sin(ph)),s*w*0.9,-h*0.2,s*w*0.35,-h*0.55);c.stroke();}c.globalAlpha=1;break;}
    case 'chitin':{// a hard shell: centre seam, plates, one sharp gloss per half
      c.strokeStyle=msD(P.b,0.45);c.lineWidth=0.8;c.beginPath();c.moveTo(0,-h);c.lineTo(0,h);for(let k=1;k<4;k++){const y=-h+k*h*0.5;c.moveTo(-w,y);c.quadraticCurveTo(0,y+h*0.12,w,y);}c.stroke();
      c.fillStyle='rgba(255,255,255,0.7)';for(const s of [-1,1]){c.beginPath();c.ellipse(s*w*0.45-w*0.08,-h*0.5,w*0.08,h*0.3,s*0.35,0,TAU);c.fill();}break;}
    case 'paper':{c.strokeStyle='rgba(60,40,90,0.35)';c.lineWidth=0.5;c.beginPath();for(let k=0;k<7;k++){const y=-h*0.75+k*h*0.24;c.moveTo(-w*0.75,y);c.lineTo(w*0.75,y);}c.stroke();
      c.strokeStyle='rgba(40,20,70,0.55)';c.lineWidth=0.7;c.beginPath();for(let k=0;k<5;k++){const y=-h*0.6+k*h*0.24;let x=-w*0.6;c.moveTo(x,y);while(x<w*0.5){x+=1.2+msSrand(sd+k*9+x)*1.6;c.lineTo(x,y-0.8+msSrand(x*3+k)*1.6);}}c.stroke();break;}
    case 'metal':{c.fillStyle='rgba(255,255,255,0.75)';c.beginPath();c.moveTo(-w*0.75,-h*0.95);c.lineTo(-w*0.5,-h*0.95);c.lineTo(-w*0.9,h*0.4);c.lineTo(-w*1.05,h*0.4);c.closePath();c.fill();
      c.fillStyle=msSh(P.b);for(const s of [-1,1])for(const y of [-0.6,0,0.6]){c.beginPath();c.arc(s*w*0.78,y*h,0.9,0,TAU);c.fill();c.fillStyle=msHi(P.b);c.beginPath();c.arc(s*w*0.78-0.3,y*h-0.3,0.35,0,TAU);c.fill();c.fillStyle=msSh(P.b);}break;}
    case 'wax':{c.fillStyle=msHi(P.b);for(const s of [-1,1]){c.beginPath();c.moveTo(s*w*0.85,-h*0.95);c.quadraticCurveTo(s*w*0.75,-h*0.3,s*w*0.62,-h*0.25);c.quadraticCurveTo(s*w*0.5,-h*0.3,s*w*0.45,-h*0.95);c.closePath();c.fill();}break;}}
  msMaterialX(c,S,P,T);c.restore();
  if(m==='fire'||m==='smoke')msFlameCrown(c,S,P,T);}
// flames licking up from the top of a fiery body
function msFlameCrown(c,S,P,T){const w=S.bw,h=S.bh,fire=S.mat==='fire';
  for(let i=0;i<5;i++){const u=i/4-0.5,j=Math.abs(u),x=u*w*1.3,L=h*(0.75-j*0.6)*(0.85+0.15*Math.sin(T*8+i*1.7)),y0=-h*(0.85-j*0.35);
    const fl=()=>{c.beginPath();c.moveTo(x-3,y0+2);c.quadraticCurveTo(x-2.6,y0-L*0.5,x+Math.sin(T*6+i)*1.6,y0-L);c.quadraticCurveTo(x+2.6,y0-L*0.5,x+3,y0+2);c.closePath();};
    if(fire){c.save();c.globalAlpha=0.9;fl();c.fillStyle='#ff6a1a';c.fill();c.restore();c.save();c.translate(0,L*0.22);c.scale(0.65,0.7);c.translate(x*0.54,y0*0.43);fl();c.fillStyle='#ffd84a';c.fill();c.restore();}
    else{c.save();c.globalAlpha=0.6;fl();c.fillStyle=msHi(P.b);c.fill();c.restore();}}}

/* ---------- eyes, mouths ---------- */
function msEye2(c,x,y,r,lx,ly,blink,o){
  if(o.dead){c.save();c.lineCap='round';c.strokeStyle=MS_INK;c.lineWidth=Math.max(1.1,r*0.34);const k=r*0.6;c.beginPath();c.moveTo(x-k,y-k);c.lineTo(x+k,y+k);c.moveTo(x+k,y-k);c.lineTo(x-k,y+k);c.stroke();c.restore();return;}
  if(o.shut){c.save();c.strokeStyle=MS_INK;c.lineCap='round';c.lineWidth=Math.max(1,r*0.28);const s=o.side||1;c.beginPath();c.moveTo(x-r*0.75*s,y-r*0.55);c.lineTo(x+r*0.55*s,y);c.lineTo(x-r*0.75*s,y+r*0.55);c.stroke();c.restore();return;}
  if(o.type==='bug'){const ic=o.iris||'#3a2a4a';c.save();c.beginPath();c.arc(x+r*0.1,y+r*0.14,r*1.08,0,TAU);c.fillStyle=MS_INK;c.fill();
    c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=msSh(ic);c.fill();c.save();c.clip();c.beginPath();c.arc(x-r*0.16,y-r*0.2,r*0.86,0,TAU);c.fillStyle=ic;c.fill();
    c.strokeStyle=msD(ic,0.4);c.lineWidth=Math.max(0.3,r*0.05);const s=r*0.34;c.beginPath();for(let gy=-3;gy<=3;gy++)for(let gx=-3;gx<=3;gx++){const cx=x+gx*s*1.5+(gy&1)*s*0.75,cy=y+gy*s*1.3;for(let k=0;k<=6;k++){const a=k/6*TAU+Math.PI/6,px=cx+Math.cos(a)*s*0.86,py=cy+Math.sin(a)*s*0.86;k?c.lineTo(px,py):c.moveTo(px,py);}}c.stroke();
    c.fillStyle='rgba(255,255,255,0.9)';c.beginPath();c.ellipse(x-r*0.4,y-r*0.42,r*0.3,r*0.2,-0.6,0,TAU);c.fill();c.beginPath();c.arc(x+r*0.38,y+r*0.32,r*0.11,0,TAU);c.fill();c.restore();
    c.beginPath();c.arc(x,y,r,0,TAU);c.lineWidth=Math.max(0.9,r*0.16);c.strokeStyle=MS_INK;c.stroke();c.restore();return;}
  if(o.type==='socket'){const gc=o.iris||'#ff4a3a';c.save();c.beginPath();c.ellipse(x,y,r*1.05,r*0.95,0,0,TAU);c.fillStyle='#12040e';c.fill();c.lineWidth=Math.max(1,r*0.2);c.strokeStyle=MS_INK;c.stroke();
    if(!blink){const px=x+(lx||0)*r*0.3,py=y+(ly||0)*r*0.3;c.globalCompositeOperation='lighter';const g=c.createRadialGradient(px,py,0,px,py,r*1.1);g.addColorStop(0,gc);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(px-r*1.2,py-r*1.2,r*2.4,r*2.4);c.globalCompositeOperation='source-over';
      c.fillStyle=msL(gc,0.6);c.beginPath();c.arc(px,py,r*0.3,0,TAU);c.fill();c.fillStyle='#ffffff';c.beginPath();c.arc(px-r*0.1,py-r*0.1,r*0.11,0,TAU);c.fill();}c.restore();return;}
  msEye(c,x,y,r,lx,ly,blink,o);
  if(o.lidAmt>0.02&&!blink){c.save();c.beginPath();c.arc(x,y,r*1.02,0,TAU);c.clip();const yl=y-r+2*r*o.lidAmt;c.fillStyle=o.lidCol||'#5a2a6a';c.fillRect(x-r*1.3,y-r*1.4,r*2.6,yl-(y-r*1.4));c.restore();
    const hw=Math.sqrt(Math.max(0,r*r-(yl-y)*(yl-y)));c.lineWidth=Math.max(0.9,r*0.18);c.strokeStyle=MS_INK;c.beginPath();c.moveTo(x-hw,yl);c.quadraticCurveTo(x,yl+r*0.12,x+hw,yl);c.stroke();}}
function msMouth2(c,M,P,A){if(!M||M.type==='none')return;const w=M.w,h=M.h,open=A.open;
  if(!/beak|jaw|proboscis|stitched|tongue/.test(M.type)){msMouth(c,M,P,A);return;}
  if(M.type==='tongue'){msMouth(c,{...M,type:'grin'},P,A);}
  c.save();c.translate(M.x||0,M.y||0);c.lineJoin='round';c.lineCap='round';
  switch(M.type){
    case 'tongue':{const ty=h*(0.6+1.2*open),tc=P.tongue||'#ff5a84',tw=w*0.2,th=h*0.55;c.beginPath();c.moveTo(-tw,ty-th);c.quadraticCurveTo(-tw*1.1,ty+th*0.9,0,ty+th);c.quadraticCurveTo(tw*1.1,ty+th*0.9,tw,ty-th);c.closePath();c.fillStyle=tc;c.fill();c.lineWidth=0.9;c.strokeStyle=MS_INK;c.stroke();
      c.fillStyle=msSh(tc);c.beginPath();c.ellipse(tw*0.35,ty+th*0.3,tw*0.4,th*0.45,0,0,TAU);c.fill();c.fillStyle='rgba(255,235,240,0.85)';c.beginPath();c.ellipse(-tw*0.45,ty,tw*0.2,th*0.25,-0.3,0,TAU);c.fill();c.strokeStyle='rgba(90,0,30,0.6)';c.lineWidth=0.6;c.beginPath();c.moveTo(0,ty-th*0.5);c.lineTo(0,ty+th*0.5);c.stroke();break;}
    case 'beak':{const o=Math.max(0,open-0.6)*h*1.6,col=M.col||'#ffb83a';
      const up=()=>{c.beginPath();c.moveTo(-w*0.55,-h*0.3);c.quadraticCurveTo(0,-h*0.75,w*0.55,-h*0.3);c.quadraticCurveTo(w*0.2,h*0.25,0,h*0.95);c.quadraticCurveTo(-w*0.2,h*0.25,-w*0.55,-h*0.3);c.closePath();};
      const lo=()=>{c.beginPath();c.moveTo(-w*0.4,h*0.05+o);c.quadraticCurveTo(0,h*0.25+o,w*0.4,h*0.05+o);c.quadraticCurveTo(w*0.12,h*0.7+o,0,h*0.85+o);c.quadraticCurveTo(-w*0.12,h*0.7+o,-w*0.4,h*0.05+o);c.closePath();};
      if(o>0.2){c.fillStyle='#3a0414';c.beginPath();c.ellipse(0,h*0.25+o*0.5,w*0.3,o*0.6+0.6,0,0,TAU);c.fill();}
      msShape(c,lo,msD(col,0.15),[-w*0.4,o,w*0.4,h*0.85+o],{lw:1.3});msShape(c,up,col,[-w*0.55,-h*0.75,w*0.55,h*0.95],{lw:1.4});
      c.fillStyle=MS_INK;for(const s of [-1,1]){c.beginPath();c.ellipse(s*w*0.14,-h*0.25,0.65,0.42,0,0,TAU);c.fill();}break;}
    case 'jaw':{const a=0.12+Math.max(0,open-0.5)*0.9;c.fillStyle='#3a0414';c.beginPath();c.ellipse(0,h*0.3,w*0.18,h*0.3*open,0,0,TAU);c.fill();
      for(const s of [-1,1]){c.save();c.scale(s,1);c.translate(w*0.2,0);c.rotate(-a);
        msShape(c,()=>{c.beginPath();c.moveTo(0,-h*0.2);c.quadraticCurveTo(w*0.55,-h*0.1,w*0.4,h*0.8);c.quadraticCurveTo(w*0.3,h*1.25,-w*0.1,h*1.35);c.quadraticCurveTo(w*0.18,h*0.9,w*0.04,h*0.55);c.quadraticCurveTo(-w*0.05,h*0.3,0,-h*0.2);c.closePath();},M.col||'#3a2a2a',[-w*0.1,-h*0.2,w*0.55,h*1.35],{lw:1.2});
        c.fillStyle='#f4ead0';for(const u of [0.5,0.78]){c.beginPath();c.moveTo(w*0.1,h*u);c.lineTo(-w*0.03,h*(u+0.08));c.lineTo(w*0.13,h*(u+0.16));c.closePath();c.fill();}c.restore();}break;}
    case 'proboscis':{const L=h*2.6*(0.9+0.1*open),sw=Math.sin(A.T*1.6)*1.2+A.sway*2;msTube(c,()=>{c.beginPath();c.moveTo(0,-h*0.2);c.quadraticCurveTo(sw,L*0.55,0,L);},1.7,M.col||msD(P.b,0.45));
      c.lineWidth=1.3;c.strokeStyle=MS_INK;c.beginPath();c.arc(0,L+1.4,1.6,-Math.PI/2,Math.PI*1.2);c.stroke();c.lineWidth=0.7;c.strokeStyle=M.col||msD(P.b,0.45);c.beginPath();c.arc(0,L+1.4,1.6,-Math.PI/2,Math.PI*1.2);c.stroke();break;}
    case 'stitched':{c.lineWidth=1.5;c.strokeStyle=MS_INK;c.beginPath();c.moveTo(-w,0);c.quadraticCurveTo(-w*0.5,h*0.3,0,h*0.05);c.quadraticCurveTo(w*0.5,-h*0.2,w,0);c.stroke();c.lineWidth=0.9;c.beginPath();for(let k=-3;k<=3;k++){const x=k*w*0.27,y=Math.abs(k)<=0?h*0.05:k<0?h*0.15:-h*0.05;c.moveTo(x-1,y-1.6);c.lineTo(x+1,y+1.6);}c.stroke();break;}}
  c.restore();}

/* ---------- wings, fins, tail, antennae, arms, legs ---------- */
function msInsectWing(c,sd,ang,S,P,sz,pair){const w=S.bw,h=S.bh,L=h*(1.35-pair*0.32)*sz,Wd=L*0.34;c.save();c.scale(sd,1);c.translate(w*0.3,-h*(0.5-pair*0.3));c.rotate(0.8+pair*0.75+ang);
  const shp=()=>{c.beginPath();c.moveTo(0,0);c.bezierCurveTo(Wd*0.95,-L*0.15,Wd*1.15,-L*0.82,Wd*0.2,-L);c.bezierCurveTo(-Wd*0.55,-L*0.95,-Wd*0.6,-L*0.3,0,0);c.closePath();};
  c.save();shp();c.globalAlpha*=0.48;c.fillStyle=P.wingc;c.fill();c.restore();
  c.save();shp();c.clip();c.globalAlpha*=0.45;c.fillStyle='#ffffff';c.beginPath();c.ellipse(-Wd*0.15,-L*0.55,Wd*0.25,L*0.32,0.1,0,TAU);c.fill();c.restore();
  c.strokeStyle=msD(P.wingc,0.5);c.lineWidth=0.45;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(Wd*0.2,-L*0.5,Wd*0.12,-L*0.96);for(const u of [0.3,0.5,0.7]){c.moveTo(Wd*0.12,-L*u);c.quadraticCurveTo(Wd*0.6,-L*(u+0.08),Wd*0.78,-L*(u+0.18));c.moveTo(Wd*0.12,-L*u);c.quadraticCurveTo(-Wd*0.3,-L*(u+0.06),-Wd*0.42,-L*(u+0.14));}c.stroke();
  shp();c.lineWidth=0.85;c.strokeStyle=MS_INK;c.stroke();c.restore();}
function msMothWing(c,sd,A,S,P,sz){const w=S.bw,h=S.bh,L=h*1.25*sz;c.save();c.scale(sd,1);c.translate(w*0.45,-h*0.25);c.rotate(-A.wingA*0.8);c.scale(A.fold,1);
  const up=()=>{c.beginPath();c.moveTo(0,0);c.bezierCurveTo(L*0.3,-L*0.9,L*1.2,-L*1.0,L*1.05,-L*0.25);c.quadraticCurveTo(L*0.6,0,0,0);c.closePath();};
  const lo=()=>{c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(L*0.85,L*0.05,L*0.7,L*0.6);c.quadraticCurveTo(L*0.3,L*0.75,0,0);c.closePath();};
  msShape(c,lo,P.mem||msD(P.b,0.2),[0,0,L*0.85,L*0.75],{lw:1.3});msShape(c,up,P.mem||msD(P.b,0.2),[0,-L,L*1.2,0],{lw:1.4,inner:()=>{
    c.fillStyle=P.a;c.beginPath();c.arc(L*0.62,-L*0.48,L*0.16,0,TAU);c.fill();c.fillStyle=MS_INK;c.beginPath();c.arc(L*0.62,-L*0.48,L*0.08,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(L*0.59,-L*0.51,L*0.03,0,TAU);c.fill();
    c.strokeStyle=msSh(P.mem||P.b);c.lineWidth=0.5;c.beginPath();for(const a of [0.2,0.5,0.8]){c.moveTo(0,0);c.quadraticCurveTo(L*0.5*a+L*0.2,-L*0.6,L*(0.35+a*0.7),-L*(0.85-a*0.5));}c.stroke();}});
  c.restore();}
function msFeatherWing(c,sd,A,S,P,sz,flame){const w=S.bw,h=S.bh,L=h*1.5*sz;c.save();c.scale(sd,1);c.translate(w*0.78,-h*0.2);c.rotate(-A.wingA*0.85);c.scale(A.fold,0.85+0.15*Math.cos(A.wingA*1.6));
  const n=6,tip=k=>{const a=-0.95+k*0.3+(flame?Math.sin(A.T*9+k)*0.05:0)+A.tipLag*k*0.08,l=L*(1-k*0.09);return [Math.cos(a)*l,Math.sin(a)*l];};
  const shp=()=>{c.beginPath();c.moveTo(0,-2);for(let k=0;k<n;k++){const [x,y]=tip(k),[x2,y2]=k<n-1?tip(k+1):[2,6];c.lineTo(x,y);c.quadraticCurveTo((x+x2)/2*0.82,(y+y2)/2*0.82,x2*(k<n-1?0.9:1),y2*(k<n-1?0.9:1));}c.closePath();};
  const col=flame?'#ff7a2a':P.mem&&P.mem!==msD(P.b,0.2)?P.mem:msD(P.b,0.15);
  if(flame){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.35;shp();c.fillStyle='#ff9a3a';c.fill();c.restore();}
  msShape(c,shp,col,[-2,-L,L,L*0.6],{lw:1.3,inner:()=>{c.strokeStyle=msSh(col);c.lineWidth=0.6;c.beginPath();for(let k=0;k<n-1;k++){const [x,y]=tip(k);c.moveTo(x*0.25,y*0.25);c.lineTo(x*0.88,y*0.88);}c.stroke();
    // coverts: a lighter scalloped row near the arm
    c.fillStyle=flame?'#ffd84a':msHi(col);c.beginPath();c.moveTo(0,-2);for(let k=0;k<=n;k++){const [x,y]=tip(Math.min(k,n-1));c.lineTo(x*0.42,y*0.42+(k%2?1.5:0));}c.lineTo(2,4);c.closePath();c.fill();}});
  c.restore();}
function msWings2(c,S,P,A){const W=S.wings;if(!W)return;const sz=W.size||1,K=S.K;
  if(W.type==='insect'){for(const pair of (W.n===4?[1,0]:[0]))for(const sd of [-1,1]){const cps=K.blur?[-1,1,0]:[0];for(const k of cps){c.save();c.globalAlpha*=k?0.25:1;msInsectWing(c,sd,A.wingA+k*K.flapAmp*0.8,S,P,sz,pair);c.restore();}}return;}
  for(const sd of [-1,1]){if(W.type==='moth')msMothWing(c,sd,A,S,P,sz);else if(W.type==='feather'||W.type==='flame')msFeatherWing(c,sd,A,S,P,sz,W.type==='flame');else msWing(c,sd,A,P.d,P.mem||P.d,{bw:S.bw,bh:S.bh,wing:sz,bone:W.type==='bone'});}}
function msFins(c,S,P,A){const F=S.fins;if(!F)return;const w=S.bw,h=S.bh,col=msMix(P.b,P.a,0.35);
  if(F.side)for(const sd of [-1,1]){c.save();c.scale(sd,1);c.translate(w*0.88,h*0.2);c.rotate(0.35+A.fin*0.3);
    msShape(c,()=>{c.beginPath();c.moveTo(0,-2.5);c.quadraticCurveTo(7,-5,10,-1);c.quadraticCurveTo(8.5,1.5,10,4);c.quadraticCurveTo(6,6,0,2.5);c.closePath();},col,[0,-5,10,6],{lw:1.2,inner:()=>{c.strokeStyle=msSh(col);c.lineWidth=0.5;c.beginPath();for(const y of [-1.5,0.8,3]){c.moveTo(1,y*0.4);c.lineTo(9,y);}c.stroke();}});c.restore();}
  if(F.dorsal){c.save();c.translate(0,-h*0.92);c.rotate(Math.sin(A.T*3)*0.05);msShape(c,()=>{c.beginPath();c.moveTo(-4.5,2);c.quadraticCurveTo(-1,-3,1.5,-9);c.quadraticCurveTo(2.5,-3,4.5,2);c.closePath();},col,[-4.5,-9,4.5,2],{lw:1.3});c.restore();}}
function msTail(c,S,P,A){const Tl=S.tail;if(!Tl)return;const w=S.bw,h=S.bh,n=10,L=h*1.45*Tl.len,th=Math.max(1.6,h*0.24*Tl.th),side=Math.sin(A.T*0.55*S.K.spd)*0.9,pts=[[0,h*0.5]];
  let a=Math.PI/2-side*1.25,x=0,y=h*0.5;for(let i=1;i<=n;i++){const u=i/n;a+=-side*0.16+Math.sin(A.T*2.6-u*3.2)*0.1*u+A.sway*0.3*u*S.K.swing;x+=Math.cos(a)*L/n;y+=Math.sin(a)*L/n;pts.push([x,y]);}
  const W=i=>th*(1-0.62*i/n),seg=(k,wd,cc,dx=0,dy=0)=>{c.lineWidth=wd;c.strokeStyle=cc;c.beginPath();c.moveTo(pts[k][0]+dx,pts[k][1]+dy);c.lineTo(pts[k+1][0]+dx,pts[k+1][1]+dy);c.stroke();};
  c.lineCap='round';for(let i=0;i<n;i++)seg(i,W(i)+2.2,MS_INK,0.35,0.45);for(let i=0;i<n;i++)seg(i,W(i),msSh(P.b));for(let i=0;i<n;i++)seg(i,W(i)*0.62,P.b,-W(i)*0.14,-W(i)*0.18);for(let i=0;i<n;i++)seg(i,Math.max(0.4,W(i)*0.2),msHi(P.b),-W(i)*0.28,-W(i)*0.3);
  if(Tl.seg){c.strokeStyle=msSh(P.b);c.lineWidth=0.7;for(let i=1;i<n;i+=Math.max(1,Math.round(n/Tl.seg))){const [x0,y0]=pts[i],[x1,y1]=pts[i+1],an=Math.atan2(y1-y0,x1-x0)+Math.PI/2,r=W(i)*0.5;c.beginPath();c.moveTo(x0+Math.cos(an)*r,y0+Math.sin(an)*r);c.lineTo(x0-Math.cos(an)*r,y0-Math.sin(an)*r);c.stroke();}}
  const [tx,ty]=pts[n];c.save();c.translate(tx,ty);c.rotate(a+Math.PI/2);const tc=P.a==='#2a1a2a'||P.a==='#3a2a4a'?msD(P.b,0.4):P.a;
  switch(Tl.tip){
    case 'spike':msShape(c,()=>{c.beginPath();c.moveTo(0,1);c.quadraticCurveTo(-4.5,0,-3.6,-2.5);c.lineTo(0,-7);c.lineTo(3.6,-2.5);c.quadraticCurveTo(4.5,0,0,1);c.closePath();},tc,[-4.5,-7,4.5,1],{lw:1.2});break;
    case 'ball':msBall(c,0,-2,3.2,3.2,tc,0,1);c.fillStyle='#f4ead0';for(let k=0;k<5;k++){const an=k/5*TAU;c.beginPath();c.moveTo(Math.cos(an)*3,-2+Math.sin(an)*3);c.lineTo(Math.cos(an+0.25)*5.4,-2+Math.sin(an+0.25)*5.4);c.lineTo(Math.cos(an+0.5)*3,-2+Math.sin(an+0.5)*3);c.fill();}break;
    case 'flame':{const f=Math.sin(A.T*10)*0.8;c.fillStyle='#ff6a1a';c.beginPath();c.moveTo(-3,1);c.quadraticCurveTo(-3.5,-4,f,-9);c.quadraticCurveTo(3.5,-4,3,1);c.closePath();c.fill();c.fillStyle='#ffd84a';c.beginPath();c.moveTo(-1.5,1);c.quadraticCurveTo(-1.8,-2.5,f*0.6,-5.5);c.quadraticCurveTo(1.8,-2.5,1.5,1);c.closePath();c.fill();break;}
    case 'fin':msShape(c,()=>{c.beginPath();c.moveTo(0,1);c.quadraticCurveTo(-6,-3,-6.5,-6);c.quadraticCurveTo(-2,-4,0,-2);c.quadraticCurveTo(2,-4,6.5,-6);c.quadraticCurveTo(6,-3,0,1);c.closePath();},msMix(P.b,P.a,0.35),[-6.5,-6,6.5,1],{lw:1.1});break;
    case 'rattle':for(let k=0;k<3;k++)msBall(c,0,-1.5-k*2.4,2.4-k*0.4,1.5,'#e8d8a8',0,0.8);break;}
  c.restore();}
function msAntennae(c,S,P,A){const An=S.ant;if(!An)return;const w=S.bw,h=S.bh,L=h*0.95*An.len;
  for(const sd of [-1,1]){const x0=sd*w*0.22,y0=-h*0.86,sw=A.sway*0.7*S.K.swing+Math.sin(A.T*3.1-0.9)*0.1+A.hair*0.8,an=-Math.PI/2+sd*0.42+sw,ex=x0+Math.cos(an)*L,ey=y0+Math.sin(an)*L,mx=x0+Math.cos(an-sd*0.35-sw*0.5)*L*0.55,my=y0+Math.sin(an-sd*0.35-sw*0.5)*L*0.55;
    msTube(c,()=>{c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(mx,my,ex,ey);},1,msD(P.b,0.35));
    if(An.type==='feather'){c.strokeStyle=msD(P.b,0.35);c.lineWidth=0.6;c.beginPath();for(let k=2;k<8;k++){const u=k/8,px=x0+(ex-x0)*u,py=y0+(ey-y0)*u;c.moveTo(px,py);c.lineTo(px+sd*2.2,py-1.2);c.moveTo(px,py);c.lineTo(px-sd*1.2,py-2);}c.stroke();}
    else msBall(c,ex,ey,1.7,1.7,P.a,0,0.8);}}
/* ---------- arms ---------- */
// one drawing from shoulder to palm. The root has no line and no edge: it fades out of the body's own skin, the way flesh does,
// and the contour of the arm runs a little way in over the body and dies there. No mirroring, so the light stays on one side.
function msLimb(c,S,P,sd,A){const Ar=S.arms,w=S.bw,h=S.bh,up=Ar.pos==='up',low=Ar.pos==='low',len=w*0.62*Ar.len,th=3.4*Ar.th,hs=3.2*Math.sqrt(Ar.th),col=P.b,I=MS_ENV.ink,
    fur=S.body==='fur'||S.mat==='fur'||S.mat==='feather',rock=S.body==='rock'||S.mat==='rock',bone=S.mat==='bone',shell=S.mat==='chitin'||S.mat==='metal'||Ar.tip==='pincer',airy=/ghost|smoke|fire/.test(S.body+S.mat);
  const an=(up?-0.75:low?0.75:0.2)+A.arm*(up?-1.6:1)+A.armD*sd*(up?-1:1),ca=Math.cos(an),sa=Math.sin(an),ox=w*0.84,oy=h*(up?-0.05:low?0.35:0.18),wr=an+A.arm*1.1+Math.sin(A.T*2.3+sd)*0.07;
  // the bones: hip of the shoulder, elbow (hangs below the straight line), wrist, middle of the palm
  const root=[ox-w*0.24,oy-sa*w*0.05],sh=[ox,oy],wx=ox+ca*len*0.86,wy=oy+sa*len*0.86,sag=th*(0.55+0.35*Math.abs(ca)),el=[(ox+wx)/2-sa*sag*0.5,(oy+wy)/2+Math.abs(ca)*sag],pm=Ar.tip==='pincer'?0.35:0.95,pa=[wx+Math.cos(wr)*hs*pm,wy+Math.sin(wr)*hs*pm];
  const K=[root,sh,el,[wx,wy],pa],n=rock?5:18,mid=[],bump=(u,m,s)=>Math.exp(-((u-m)*(u-m))/(s*s));
  const at=u=>{const q=u*(K.length-1),i=Math.min(K.length-2,Math.floor(q)),f=q-i,p0=K[Math.max(0,i-1)],p1=K[i],p2=K[i+1],p3=K[Math.min(K.length-1,i+2)],cr=j=>0.5*(2*p1[j]+(p2[j]-p0[j])*f+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*f*f+(3*p1[j]-p0[j]-3*p2[j]+p3[j])*f*f*f);return [cr(0),cr(1)];};
  const rad=u=>bone?th*(0.24+0.2*bump(u,0.5,0.06)+0.16*bump(u,0.27,0.07))+hs*0.5*bump(u,1,0.13):th*(0.5+0.75*bump(u,0.02,0.2)+0.1*bump(u,0.36,0.1)-0.05*bump(u,0.5,0.05)+0.14*bump(u,0.63,0.1)-0.1*bump(u,0.77,0.06))+Math.max(0,hs*(Ar.tip==='pincer'?0.3:0.86)-th*0.5)*bump(u,1,0.16);
  const T=[],B=[];for(let i=0;i<=n;i++){const u=i/n,p=at(u),q=at(Math.min(1,u+0.02)),q0=at(Math.max(0,u-0.02)),d=Math.atan2(q[1]-q0[1],q[0]-q0[0]),r=rad(u);mid.push(p);T.push([p[0]+Math.sin(d)*r,p[1]-Math.cos(d)*r]);B.push([p[0]-Math.sin(d)*r,p[1]+Math.cos(d)*r]);}
  const X=p=>p[0]*sd,run=(L,mv)=>{if(rock){L.forEach((p,i)=>i||!mv?c.lineTo(X(p),p[1]):c.moveTo(X(p),p[1]));return;}if(mv)c.moveTo(X(L[0]),L[0][1]);else c.lineTo(X(L[0]),L[0][1]);for(let i=1;i<L.length-1;i++)c.quadraticCurveTo(X(L[i]),L[i][1],(X(L[i])+X(L[i+1]))/2,(L[i][1]+L[i+1][1])/2);const z=L[L.length-1];c.lineTo(X(z),z[1]);};
  // fur hangs in pointed locks from the underside and stands up a little on the shoulder
  const fr=(L,from,dep,dir)=>{const O=[];for(let i=0;i<L.length;i++){O.push([L[i],0]);if(i>=from&&i<L.length-2){const a=L[i],b=L[i+1];O.push([[(a[0]+b[0])/2+(b[0]-a[0])*0.55,(a[1]+b[1])/2+dir*dep*(0.7+0.6*msSrand(S.seed+i*3.1))],1]);}}return O;};
  const FT=fur?fr(T,3,th*0.16,-1):null,FB=fur?fr(B,3,th*0.36,1):null,edge=(L,F,mv,rev)=>{if(!F){run(rev?L.slice().reverse():L,mv);return;}const Q=rev?F.slice().reverse():F;Q.forEach(([p],i)=>i||!mv?c.lineTo(X(p),p[1]):c.moveTo(X(p),p[1]));};
  const tipD=[pa[0]+Math.cos(wr)*hs*0.62,pa[1]+Math.sin(wr)*hs*0.62],form=()=>{c.beginPath();edge(T,FT,true);c.quadraticCurveTo(X(tipD),tipD[1],X(B[n]),B[n][1]);edge(B,FB,false,true);c.closePath();};
  // everything painted with this fades in from the body outward
  const fade=(cl,al=1)=>{const g=c.createLinearGradient(X([root[0]+w*0.02]),0,X([ox+w*0.1]),0);g.addColorStop(0,msRgba(cl,0));g.addColorStop(0.75,msRgba(cl,al*0.92));g.addColorStop(1,msRgba(cl,al));return g;};
  c.save();c.lineJoin='round';c.lineCap='round';
  // ---- the hand's far parts go in first; the palm then closes over their roots
  const px=X(pa),py=pa[1],dig=(a,L,r,claw)=>{c.save();c.translate(px,py);if(sd<0)c.scale(-1,1);c.rotate(a);const x0=hs*0.35,x1=x0+L;
      if(claw){const cw=r*0.78,cl=hs*0.95;msShape(c,()=>{c.beginPath();c.moveTo(x1-r*0.3,-cw);c.quadraticCurveTo(x1+cl*0.6,-cw*0.95,x1+cl,cw*0.9);c.quadraticCurveTo(x1+cl*0.45,cw*0.75,x1-r*0.3,cw);c.closePath();},P.claw||'#f6eed8',[x1,-cw,x1+cl,cw],{lw:0.95,sd:0.2,noRim:1});}
      msShape(c,()=>{c.beginPath();c.moveTo(x0,-r*0.95);c.quadraticCurveTo(x0+L*0.4,-r*1.25,x1-r*0.2,-r*0.95);c.quadraticCurveTo(x1+r*0.85,-r*0.6,x1+r*0.75,r*0.25);c.quadraticCurveTo(x1+r*0.3,r*1.05,x1-r*0.6,r*0.95);c.quadraticCurveTo(x0+L*0.4,r*0.75,x0,r*0.95);c.closePath();},col,[x0,-r*1.2,x1+r,r],{lw:1.05,sd:0.13,noRim:1});
      if(claw){c.lineWidth=0.4*I;c.strokeStyle=msRgba(MS_INK,0.7);c.beginPath();c.arc(x1+r*0.1,-r*0.1,r*0.62,-1.1,1.1);c.stroke();}
      c.lineWidth=0.45*I;c.strokeStyle=msRgba(msSh(col),0.9);c.beginPath();c.moveTo(x0+L*0.56,-r*0.75);c.quadraticCurveTo(x0+L*0.64,-r*0.2,x0+L*0.56,r*0.2);c.stroke();c.restore();};
  if(Ar.tip==='pincer'){const op=0.25+0.35*Math.max(0,A.open-0.6)+0.2*A.snap,pc=P.a&&P.a!=='#f4ead0'?msMix(col,P.a,0.25):msD(col,0.08);c.save();c.translate(px,py);if(sd<0)c.scale(-1,1);c.rotate(wr);
    const saw=(x0,y0,x1,y1,m,dy)=>{for(let k=1;k<=m;k++){const u=k/m,uu=u-0.5/m;c.lineTo(x0+(x1-x0)*uu,y0+(y1-y0)*uu+dy);c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u);}};
    c.save();c.rotate(op*0.7);msShape(c,()=>{c.beginPath();c.moveTo(-hs*0.2,hs*0.75);c.quadraticCurveTo(hs*1.7,hs*1.35,hs*2.75,-hs*0.05);saw(hs*2.75,-hs*0.05,hs*0.35,-hs*0.05,4,hs*0.2);c.closePath();},msD(pc,0.1),[0,-hs*0.2,hs*2.7,hs*1.2],{lw:1.3});c.restore();
    c.save();c.rotate(-op);msShape(c,()=>{c.beginPath();c.moveTo(-hs*0.5,-hs*0.55);c.bezierCurveTo(hs*0.6,-hs*1.75,hs*2.4,-hs*1.5,hs*3.25,hs*0.05);saw(hs*3.25,hs*0.05,hs*0.3,hs*0.15,5,-hs*0.22);c.quadraticCurveTo(-hs*0.4,hs*0.5,-hs*0.5,-hs*0.55);c.closePath();},pc,[-hs*0.5,-hs*1.6,hs*3.2,hs*0.3],{lw:1.4});msShine(c,hs*0.9,-hs*0.85,hs*0.6,hs*0.16,0.7,-0.05);c.restore();c.restore();}
  else{const cl=Ar.tip==='claw',sp=0.42+A.snap*0.1+Math.max(0,A.open-0.72)*0.22,cu=Math.sin(A.T*2.1+sd*0.7)*0.06,L=hs*(cl?0.8:0.72),r=hs*(bone?0.24:0.36);
    dig(wr-1.25-cu,L*0.7,r*0.95,cl);dig(wr+sp*1.1+cu*2,L*0.88,r*0.92,cl);dig(wr-sp+cu,L*0.98,r*0.96,cl);dig(wr+0.04+cu,L*1.08,r,cl);}
  // ---- the arm itself: base, shade underneath, a band of light on top, cool rim
  form();c.fillStyle=fade(col);c.fill();c.save();form();c.clip();const big=()=>c.rect(-w*6,-h*6,w*12,h*12),slip=(dx,dy)=>{c.save();c.translate(dx,dy);form();c.restore();big();};
  slip(-th*0.2,-th*0.34);c.fillStyle=fade(msSh(col),0.95);c.fill('evenodd');slip(-th*0.32,-th*0.55);c.fillStyle=fade(msSh(col),0.3);c.fill('evenodd');slip(th*0.1,th*0.15);c.fillStyle=fade(msHi(col));c.fill('evenodd');slip(-th*0.05,-th*0.09);c.fillStyle=fade(msRim(col),0.65);c.fill('evenodd');
  if(S.noise>0||rock){const p=msNoise(c);if(p){c.globalAlpha=rock?0.5:0.25;c.fillStyle=p;c.fillRect(-w*3,-h*2,w*6,h*4);c.globalAlpha=1;}}
  // creases where it bends, bands on armour, cracks in stone
  const bar=(u,k,lw,al)=>{const i=Math.round(u*n),t=T[i],b=B[i],m=mid[Math.min(n,i+k)];c.lineWidth=lw*I;c.strokeStyle=msRgba(shell?MS_INK:msSh(col),al);c.beginPath();c.moveTo(X(b),b[1]);c.quadraticCurveTo(X(m),m[1],X(shell?t:mid[i]),(shell?t:mid[i])[1]);c.stroke();};
  if(rock){c.lineWidth=0.6*I;c.strokeStyle=msRgba(MS_INK,0.65);c.beginPath();for(const i of [2,3]){c.moveTo(X(T[i]),T[i][1]);c.lineTo(X(mid[i])+0.6,mid[i][1]);c.lineTo(X(B[i]),B[i][1]);}c.stroke();}
  else if(shell){bar(0.36,2,0.7,0.85);bar(0.54,2,0.8,0.9);bar(0.78,1,0.8,0.9);}else if(!bone&&!airy){bar(0.5,1,0.7,0.8);bar(0.8,1,0.6,0.7);}
  if(fur){c.lineWidth=0.5*I;c.strokeStyle=msRgba(msSh(col),0.75);c.beginPath();for(let k=0;k<5;k++){const i=5+k*2,m=mid[Math.min(n,i)];c.moveTo(X(m)-sd*0.8,m[1]-0.7);c.lineTo(X(m)+sd*0.5,m[1]+0.8);c.lineTo(X(m)+sd*0.9,m[1]-0.5);}c.stroke();}
  c.restore();
  // the contour: two sides, open at the body and at the knuckles; heavier underneath
  if(!airy||S.mat!=='smoke'){c.strokeStyle=fade(MS_INK);c.lineCap='butt';c.beginPath();edge(T,FT,true);c.lineWidth=1.35*I;c.stroke();c.save();c.translate(0.3,0.4);c.beginPath();edge(B,FB,true);c.lineWidth=1.75*I;c.stroke();c.restore();c.lineCap='round';
    if(Ar.tip!=='pincer'){c.lineWidth=0.6*I;c.strokeStyle=msRgba(MS_INK,0.75);c.save();c.translate(px,py);if(sd<0)c.scale(-1,1);c.rotate(wr);for(const [a,l] of [[-0.24,0.42],[0.28,0.4]]){c.beginPath();c.moveTo(Math.cos(a)*hs*0.9,Math.sin(a)*hs*0.9*1.3);c.lineTo(Math.cos(a)*hs*l,Math.sin(a)*hs*l*1.3);c.stroke();}c.restore();}}
  c.restore();}
function msArms2(c,S,P,A){const Ar=S.arms;if(!Ar||Ar.tip!=='tentacle')return;const w=S.bw,h=S.bh,up=Ar.pos==='up',low=Ar.pos==='low',ang=(up?-0.75:low?0.75:0.2)+A.arm*(up?-1.6:1);
  msMirror(c,s=>msTentacle(c,w*0.78,h*(up?-0.05:low?0.35:0.18),ang+A.armD*s*(up?-1:1),w*0.62*Ar.len*1.3,3.4*Ar.th*1.25,P.b,A.T,s>0?0:1.5,true));}
function msLimbs(c,S,P,A){if(S.arms&&S.arms.tip!=='tentacle')for(const sd of [-1,1])msLimb(c,S,P,sd,A);}
function msLegs2(c,S,P,A,front){const L=S.legs;if(!L)return;const w=S.bw,h=S.bh,n=L.n,len=L.len;
  if(n===2&&len<0.55){if(front)for(const sd of [-1,1]){const lf=A.lift(sd),k=Math.max(0,1-lf/0.7);c.save();c.translate(sd*w*0.48,h*0.92-lf);c.scale(1+0.1*k,1-0.1*k);msFoot(c,0,0,3.6*(0.8+len*0.6),P.d,P.claw,0);c.restore();}return;}
  if(n===2){if(front)return;for(const sd of [-1,1]){const lf=A.lift(sd),fy=h*(0.95+0.85*len*1.2)-lf-A.y;msLeg(c,sd*w*0.35,h*0.6,sd*w*0.5,fy,[sd*w*0.62,(h*0.6+fy)/2+0.5],P.l2||P.d,2.4);msBall(c,sd*w*0.5+sd*1.4,fy+0.6,3.1,1.8,P.l2||P.d,0,1);}return;}
  if(n===4){if(front){for(const sd of [-1,1]){const lf=A.lift(sd);msFoot(c,sd*w*0.42,h*0.94-lf,3.4,P.d,P.claw,0);}}else{for(const sd of [-1,1]){const lf=A.lift(-sd);msFoot(c,sd*w*0.8,h*0.82-lf*0.8,2.9,msD(P.d,0.2),P.claw,0);}}return;}
  if(front)return;const per=n===6?3:4,st=A.legPh*1.6;
  for(const sd of [-1,1])for(let k=0;k<per;k++){const lift=Math.max(0,Math.sin(st+k*Math.PI*0.5+(sd>0?0:Math.PI)))*1.8*A.legAmp,x0=sd*w*0.6,y0=-h*0.05+k*h*(per===3?0.22:0.15),kl=len>0.6?1.25:1;
    msLeg(c,x0,y0,sd*(w*1.5+k*0.5)*kl,h*(0.85+k*0.12)-lift-A.y,[sd*(w*1.2+k)*kl,-h*0.45+k*h*0.18-lift],P.d,n===6?1.7:2);}}
function msHorns2(c,S,P,brokenR){const Hn=S.horns;if(!Hn)return;const w=S.bw,h=S.bh,col=P.a==='#2a1a2a'||P.a==='#3a2a4a'?msL(P.a,0.25):P.a==='#f4ead0'?'#e8dcc0':msMix(P.a,'#f4ead0',0.3),len=h*0.72*Hn.len,cu=Hn.curl;
  if(Hn.n===1){msHorn(c,0,-h*0.92,len,4.2,0,0.12,col,true);return;}
  for(const sd of [-1,1]){c.save();c.scale(sd,1);const L2=sd>0&&brokenR?len*0.5:len;msHorn(c,w*0.55,-h*0.76,L2,4.2+cu,0.3+cu*0.75,-cu*1.8,col,cu>0.2);
    if(sd>0&&brokenR){c.save();c.translate(w*0.55,-h*0.76);c.rotate(0.3+cu*0.75);c.fillStyle=MS_INK;c.beginPath();c.moveTo(-2.2,-L2+0.5);c.lineTo(-1,-L2-1.2);c.lineTo(0,-L2+0.2);c.lineTo(1.2,-L2-0.8);c.lineTo(2.2,-L2+0.6);c.closePath();c.fill();c.restore();}
    if(Hn.n>=4)msHorn(c,w*0.85,-h*0.35,len*0.55,3.2,1.1,-0.4,col,false);c.restore();}}

/* ---------- accessories ---------- */
function msCape(c,S,P,A){const w=S.bw,h=S.bh,col=P.cape,sw=A.sway*3+Math.sin(A.T*2)*0.8;
  msShape(c,()=>{c.beginPath();c.moveTo(-w*0.8,-h*0.45);c.quadraticCurveTo(-w*1.35+sw,h*0.6,-w*1.25+sw*1.5,h*1.3);for(let k=0;k<4;k++){const x0=-w*1.25+k*w*0.62+sw*1.5,x1=x0+w*0.62;c.quadraticCurveTo((x0+x1)/2,h*1.45+(k%2)*1.5,x1,h*1.3);}c.quadraticCurveTo(w*1.35+sw,h*0.6,w*0.8,-h*0.45);c.closePath();},col,[-w*1.3,-h*0.5,w*1.3,h*1.45],{lw:1.6});}
function msMask(c,S,P,eyes){const w=S.bw,h=S.bh;c.save();c.beginPath();c.moveTo(-w*0.95,-h*0.55);c.quadraticCurveTo(-w*0.9,-h*1.05,0,-h*1.02);c.quadraticCurveTo(w*0.9,-h*1.05,w*0.95,-h*0.55);c.quadraticCurveTo(w*0.85,h*0.05,0,h*0.08);c.quadraticCurveTo(-w*0.85,h*0.05,-w*0.95,-h*0.55);c.closePath();
  for(const [x,y,r] of eyes){c.moveTo(x+r*1.3,y);c.ellipse(x,y,r*1.3,r*1.15,0,0,TAU);}c.fillStyle=MS_INK;c.save();c.translate(0.6,0.8);c.fill('evenodd');c.restore();c.fillStyle='#efe6d0';c.fill('evenodd');c.lineWidth=1;c.strokeStyle=MS_INK;c.stroke();
  c.strokeStyle='rgba(90,60,40,0.55)';c.lineWidth=0.6;c.beginPath();c.moveTo(0,-h*1.02);c.lineTo(0,h*0.05);for(const s of [-1,1]){c.moveTo(s*w*0.25,-h*0.95);c.lineTo(s*w*0.32,-h*0.75);}c.stroke();c.restore();}
function msChain(c,S){const w=S.bw,h=S.bh;for(let k=-4;k<=4;k++){const u=k/4,x=u*w*0.92,y=h*0.35+(1-u*u)*h*0.3,ang=Math.atan(-2*u*h*0.3/(w*0.92)*0.25);c.save();c.translate(x,y);c.rotate(ang+(k%2?Math.PI/2:0));c.lineWidth=2.2;c.strokeStyle=MS_INK;c.beginPath();c.ellipse(0,0,1.9,1.2,0,0,TAU);c.stroke();c.lineWidth=1.1;c.strokeStyle='#b8c0d8';c.stroke();c.restore();}}
function msStaff(c,S,P,A){const w=S.bw,h=S.bh,x=w*1.25,gl=0.6+0.4*Math.sin(A.T*3);msTube(c,()=>{c.beginPath();c.moveTo(x,h*1.1);c.lineTo(x+0.5,-h*1.05);},1.8,'#8a5a3a');
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.5*gl;msAO(c,x+0.5,-h*1.25,6,1);c.restore();c.fillStyle=MS_INK;c.beginPath();c.arc(x+0.6,-h*1.22,3.1,0,TAU);c.fill();msBall(c,x+0.5,-h*1.25,2.6,2.6,P.a==='#f4ead0'?'#5affe0':P.a,0,0);}
function msCandle(c,S,P,A){const w=S.bw,h=S.bh,f=Math.sin(A.T*11)*0.6;msShape(c,()=>{msRRect(c,-2.4,-h*1.55,4.8,h*0.75,1.2);},'#f4ecd8',[-2.4,-h*1.55,2.4,-h*0.8],{lw:1.2});
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.55;const g=c.createRadialGradient(0,-h*1.75,0,0,-h*1.75,8);g.addColorStop(0,'rgba(255,200,80,0.9)');g.addColorStop(1,'rgba(255,120,20,0)');c.fillStyle=g;c.fillRect(-8,-h*1.75-8,16,16);c.restore();
  c.fillStyle='#ff8a2a';c.beginPath();c.moveTo(-1.6,-h*1.58);c.quadraticCurveTo(-2,-h*1.75,f,-h*1.58-6);c.quadraticCurveTo(2,-h*1.75,1.6,-h*1.58);c.closePath();c.fill();c.fillStyle='#fff3b0';c.beginPath();c.ellipse(f*0.3,-h*1.62,0.8,1.7,0,0,TAU);c.fill();}
function msHalo(c,S,A){const h=S.bh,y=-h*1.35+Math.sin(A.T*2)*0.6;c.save();c.lineWidth=2.4;c.strokeStyle=MS_INK;c.beginPath();c.ellipse(0,y,S.bw*0.55,2.2,0,0,TAU);c.stroke();c.lineWidth=1.3;c.strokeStyle='#ffe07a';c.stroke();c.restore();}
function msArmor(c,S,P){const w=S.bw,h=S.bh;msShape(c,()=>{c.beginPath();c.moveTo(-w*0.85,h*0.15);c.quadraticCurveTo(0,h*0.32,w*0.85,h*0.15);c.lineTo(w*0.7,h*0.6);c.quadraticCurveTo(0,h*0.8,-w*0.7,h*0.6);c.closePath();},'#b8c0d8',[-w*0.85,h*0.15,w*0.85,h*0.8],{lw:1.4,inner:()=>{c.fillStyle='#5a6078';for(const s of [-1,1]){c.beginPath();c.arc(s*w*0.55,h*0.35,0.8,0,TAU);c.fill();}}});}

/* ---------- where the ground is under it, in body units ---------- */
function msFootY(S){const h=S.bh,L=S.legs;let y;
  if(L&&L.n===2&&L.len>=0.55)y=h*(0.95+0.85*L.len*1.2)+2;else if(L&&L.n===2)y=h*0.92+3.6*(0.8+L.len*0.6)*0.9;else if(L&&L.n===4)y=h*0.94+3;else if(L)y=h*1.15;
  else y=S.body==='ghost'||S.body==='blob'?h*1.32:S.body==='segment'?h*1.35:h*1.06;
  return y*(S.sc||1)+((S.wings&&S.move==='fly')||S.move==='hover'||S.move==='drift'?7:0);}

/* ---------- one monster, any state ---------- */
function msDraw2(c,S,col,TT,lx,ly,blink,t,e){MS_ENV.ink=S.G.tier==='boss'?0.62:1;try{msDraw2b(c,S,col,TT,lx,ly,blink,t,e);}finally{MS_ENV.ink=1;}}
const msSigPart=(k,c,S,P,A)=>{const G=S.sig;if(!G||!G[k])return;c.save();G[k](c,S,P,A,S.bw,S.bh);c.restore();};
function msDraw2b(c,S,col,TT,lx,ly,blink,t,e){
  const base=!TT||col===TT.color,P=base?S.P:{...S.P,b:col,d:msD(col,0.3),l:msL(col,0.4),hair:msD(col,0.4),mem:msD(col,0.2),a:col,cape:msD(col,0.3)};
  const w=S.bw,h=S.bh,ph=e?(e._ph!=null?e._ph:(e._ph=msPhase(S.G.id))):0,st=msState(S,e,t);st.dx=lx;st.dy=ly;st.roar=e&&e.roarT>0?e.roarT:0;const A=msAnim2(S,st.T+ph,st),dead=st.die>=0;
  if(dead){A.open=0.9;A.snap=0;}
  if(typeof MS_RULER!=='undefined'&&MS_RULER[S.G.id]){if(dead){A.open=0.9;}msRuler(c,S,st,A,e,lx,ly,blink,col,base);return;}
  if(e)e._gy=msFootY(S);
  const fy=(S.legs?msFootY(S)/(S.sc||1):h*1.05);
  c.save();c.lineJoin='round';c.lineCap='round';if(S.sc&&S.sc!==1)c.scale(S.sc,S.sc);
  // the lab shows the tier: a soft aura and sparks for elites and bosses
  if(e&&e._lab&&S.G.tier&&S.G.tier!=='normal'){const boss=S.G.tier==='boss',r=w*(boss?2:1.6),pl=0.6+0.4*Math.sin(A.T*2);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.35*pl;msAO(c,0,0,r,1);c.restore();
    const n=boss?6:3;for(let i=0;i<n;i++){const an=A.T*1.2+i/n*TAU,x=Math.cos(an)*w*1.4,y=Math.sin(an)*h*0.5-h*0.2;c.fillStyle=boss?'#ffd84a':'#9ae8ff';c.beginPath();c.arc(x,y,0.9,0,TAU);c.fill();}}
  const dk=dead?(st.dk&&st.dk!=='purify'?'face':S.death):null,dv=dead?st.die:0;
  const core=()=>{
    c.save();c.translate(A.x,0);
    // planted feet stay on the ground; they go along when the body leaves it, and turn with it in a spin
    const loose=A.air||Math.abs(A.rot)>0.5,pv=A.piv?0:fy;if(!loose){const d=A.y<-2.5?A.y+2.5:A.y>2.5?A.y-2.5:0;if(d)c.translate(0,d);msLegs2(c,S,P,A,true);if(d)c.translate(0,-d);}
    c.translate(0,A.y);c.translate(0,pv);c.rotate(A.rot);if(A.kx)c.transform(1,0,-A.kx,1,0,0);c.scale(A.sx*A.flip,A.sy);c.translate(0,-pv);if(loose){A.lift=()=>0;msLegs2(c,S,P,A,true);}
    if(A.dust>0.6&&S.legs){c.fillStyle='rgba(220,200,170,'+(A.dust-0.6)*1.2+')';for(const sd of [-1,1])for(let k=0;k<3;k++){c.beginPath();c.arc(sd*(w*0.75+k*2.2),fy-1-k*0.6,1.6-k*0.3,0,TAU);c.fill();}}
    // behind the body
    msBossPart('back',c,S,P,A);msSigPart('back',c,S,P,A);
    if(S.acc.has('cape'))msCape(c,S,P,A);
    msTail(c,S,P,A);msWings2(c,S,P,A);msFins(c,S,P,A);
    if(S.tent&&!S.tent.eyes){const n=S.tent.n,half=Math.ceil(n/2);for(let k=half-1;k>=0;k--){const d=(n%2?k:k+0.5)/Math.max(1,n-1),a=Math.PI/2-d*1.9,ph2=k*1.25;
        const one=()=>msTentacle(c,Math.cos(a)*w*0.55,h*0.35+Math.sin(a)*h*0.2,a,h*S.tent.len,S.tent.th,k%2?msD(P.b,0.1):P.b,A.T,ph2+A.sway,true);if(n%2&&k===0)one();else{one();c.save();c.scale(-1,1);one();c.restore();}}}
    msLegs2(c,S,P,A,false);msArms2(c,S,P,A);
    if(S.legs&&S.legs.n<5)for(const sd of [-1,1])msAO(c,sd*w*0.45,h*0.82,w*0.45,0.55);
    if(S.wings)for(const sd of [-1,1])msAO(c,sd*w*0.8,-h*0.25,w*0.5,0.5);
    if(S.tent&&!S.tent.eyes)msAO(c,0,h*0.45,w*0.9,0.5);
    if(S.tent&&S.tent.eyes){const n=S.tent.n,half=Math.ceil(n/2);for(let k=half-1;k>=0;k--){const d=(n%2?k:k+0.5)/Math.max(1,n-1),a=-Math.PI/2+d*2.6,L=h*(0.95+0.3*msSrand(S.seed+k)),sw=Math.sin(A.T*1.9-k*0.7)*0.14+A.hair+A.sway*0.5,x0=Math.cos(a)*w*0.6,y0=Math.sin(a)*h*0.6;
        // where each stalk eye is, left to right: the ruler of the void weeps its letters out of them one after another
        if(e&&e.boss){const X=x0+Math.cos(a+sw)*L,Y=y0+Math.sin(a+sw)*L+A.y,E2=e._eyes||(e._eyes=[]),hf=(n-1)/2;E2[Math.round(hf+(n%2?k:k+0.5))]=[X,Y];E2[Math.round(hf-(n%2?k:k+0.5))]=[-X,Y];}
        const one=()=>msStalkEye(c,x0,y0,x0+Math.cos(a+sw)*L,y0+Math.sin(a+sw)*L,h*0.18,P.b,lx,ly,blink||dead,{P,iris:P.iris,veins:1});if(n%2&&k===0)one();else{one();c.save();c.scale(-1,1);one();c.restore();}}
      if(e&&e._eyes&&e._hot!=null&&e._eyes[e._hot]){const [X,Y]=e._eyes[e._hot],q=h*0.18,pl=0.7+0.3*Math.sin(A.T*22);msFlareB(c,X,Y-A.y,q*4.6*pl,'#ff4ab8',0.85);c.fillStyle='#ffd0f0';c.beginPath();c.arc(X,Y-A.y,q*0.42*pl,0,TAU);c.fill();c.strokeStyle='#ff4ab8';c.lineWidth=0.9;c.beginPath();c.arc(X,Y-A.y,q*(1.9-0.6*pl),0,TAU);c.stroke();}}
    if(S.acc.has('shell'))msShell(c,S,P);msEars(c,S,P);
    // the body
    msBody2(c,S,P,A.T);msPattern(c,S,P,A.T);msMaterial(c,S,P,A);if(S.sig&&S.sig.skin){c.save();msBodyBuild(c,S,A.T);c.clip();S.sig.skin(c,S,P,A,w,h);c.restore();if(!S.mask0){msBodyBuild(c,S,A.T);c.lineWidth=1.44*MS_ENV.ink;c.strokeStyle=MS_INK;c.lineJoin='round';c.stroke();}}
    if(!/fur|cloud|spiky|rock/.test(S.body)&&!/bone|plant|smoke|fire|paper|slime|chitin|metal/.test(S.mat)){msShine(c,-w*0.45,-h*0.58,w*0.16,h*0.07,0.85,-0.6);msShine(c,-w*0.66,-h*0.34,w*0.045,h*0.04,0.8,0);}
    msLimbs(c,S,P,A);
    if(S.acc.has('glow'))msGlow(c,S,A);if(S.acc.has('scarf'))msScarf(c,S,P,A);if(S.acc.has('crystals'))msCrystals(c,S,P);msLure(c,S,P,A);if(S.acc.has('armor'))msArmor(c,S,P);if(S.acc.has('chain'))msChain(c,S);
    if(S.cheek&&!dead){c.fillStyle='rgba(255,90,140,0.4)';for(const sd of [-1,1]){c.beginPath();c.ellipse(sd*w*0.55,S.mouth?S.mouth.y-1:h*0.2,w*0.15,h*0.08,0,0,TAU);c.fill();}}
    if(S.horns)for(const sd of (S.horns.n===1?[0]:[-1,1]))msAO(c,sd*w*0.55,-h*0.78,w*0.3,0.45);
    msHorns2(c,S,P,S.quirk==='brokenHorn');msAntennae(c,S,P,A);msHair(c,S,P,A);msSigPart('mid',c,S,P,A);
    const rul=S.G.tier==='boss'&&typeof MS_BOSS!=='undefined'&&MS_BOSS[S.G.id];if(rul){c.save();if(A.crownTilt)c.rotate(A.crownTilt*0.12);msBossPart('mid',c,S,P,A);c.restore();}
    if(S.hat&&!rul){c.save();if(A.crownTilt){c.translate(w*0.1,-h*0.9);c.rotate(A.crownTilt);c.translate(-w*0.1,h*0.9);}msHat(c,S,P,A.T);c.restore();}
    if(S.acc.has('candle'))msCandle(c,S,P,A);if(S.acc.has('halo'))msHalo(c,S,A);
    const E=S.eyes,armored=e&&e.phases&&e.phase===0&&!e.boss;
    const rage=e&&e.phases&&e.boss?e.phase/Math.max(1,e.phases.length-1):0,dread=!dead&&typeof msDread!=='undefined'&&msDread(S);if(dread)msDreadSocket(c,S,rage);
    if(S.mouth)msMouth2(c,S.mouth,P,A);msNose(c,S,P);
    if(E.stalk&&E.list.length<=2)for(const [x,y] of E.list)msTube(c,()=>{c.beginPath();c.moveTo(x*0.55,-h*0.72);c.quadraticCurveTo(x*0.9,(y-h*0.72)/2,x,y+A.hair*5);},2.6,P.b);
    const LX=A.look?A.look[0]:lx,LY=A.look?A.look[1]:ly;
    E.list.forEach(([x,y,r],i)=>{const bl=blink||((A.T*0.27*(S.K.P.blink||1)+msSrand(S.seed+i*3.1)*7)%3.7)<0.12;
      const lid=Math.max(A.lid,S.quirk==='droopLid'&&x>0?0.55:0),sq=Math.max(A.squint,0)*(E.lid?0:1);
      msEye2(c,x,y+(E.stalk?A.hair*5:0),r,LX,LY,bl,{P,iris:P.iris,veins:E.veins,slit:E.slit,white:E.white,lid:E.lid,side:x<0?1:-1,type:E.type,squint:sq,lidAmt:lid,lidCol:P.b,pupil:A.stare?0.3:undefined,dead,shut:!dead&&A.shut&&!blink});});
    if(S.quirk==='scar'){const e0=E.list.find(([x])=>x<0)||E.list[0]||[-w*0.4,-h*0.3,3];const [x,y,r]=e0;c.save();c.strokeStyle=MS_INK;c.lineWidth=1.3;c.beginPath();c.moveTo(x-r*1.2,y-r*1.6);c.lineTo(x+r*0.9,y+r*1.6);c.stroke();c.lineWidth=0.8;c.beginPath();for(const u of [0.25,0.5,0.75]){const px=x-r*1.2+r*2.1*u,py=y-r*1.6+r*3.2*u;c.moveTo(px-1.4,py+0.6);c.lineTo(px+1.4,py-0.6);}c.stroke();c.restore();}
    if(S.acc.has('mask'))msMask(c,S,P,E.list);if(S.acc.has('glasses'))msGlasses(c,S);
    if(S.brows&&E.list.length===2&&!dead){const [x,y,r]=E.list[1],by=A.snap*0.8+(st.ant>0?1:0);c.strokeStyle=MS_INK;c.lineWidth=1.8;for(const sd of [-1,1]){c.beginPath();c.moveTo(sd*(x-r*0.9),y-r*1.25+by);c.lineTo(sd*(x+r*0.9),y-r*(S.brows==='worried'?1.05:1.55)+by);c.stroke();}}
    if(dread)msDreadFace(c,S,P,A,rage,st.ant>0||st.roar>0?1:0);
    if(S.acc.has('staff'))msStaff(c,S,P,A);
    msSigPart('front',c,S,P,A);msBossPart('front',c,S,P,A);
    if(armored)msHat(c,{...S,hat:'helmet'},P,A.T);
    // passive quirks
    if(S.quirk==='shedDust'&&S.wings){c.fillStyle=msHi(P.mem||P.b);for(let i=0;i<5;i++){const u=(A.T*0.5+i*0.21)%1,x=(i%2?1:-1)*w*(0.9+0.5*msSrand(i)),y=-h*0.2+u*h*2;c.globalAlpha=1-u;c.beginPath();c.arc(x,y,0.7,0,TAU);c.fill();}c.globalAlpha=1;}
    if(S.quirk==='hiccup'&&A.q>=0&&A.q<0.8&&S.mouth){const u=A.q/0.8;c.strokeStyle=msHi(P.b);c.lineWidth=0.7;c.beginPath();c.arc(w*0.3*u,S.mouth.y-2-u*h*1.2,1+u*1.6,0,TAU);c.globalAlpha=1-u;c.stroke();c.globalAlpha=1;}
    c.restore();};
  // deaths, by archetype
  if(!dead||dk==='face')core();
  else switch(dk){
    case 'melt':{const u=msEio(dv);c.save();c.globalAlpha*=1-Math.max(0,dv-0.7)/0.3;c.fillStyle=msSh(P.b);c.beginPath();c.ellipse(0,fy,w*(0.6+1.1*u),h*(0.08+0.18*u),0,0,TAU);c.fill();c.fillStyle=P.b;c.beginPath();c.ellipse(-w*0.15,fy-0.5,w*(0.4+0.8*u),h*(0.05+0.11*u),0,0,TAU);c.fill();
      c.translate(0,fy);c.scale(1+0.7*u,Math.max(0.05,1-0.92*u));c.translate(0,-fy);core();c.restore();break;}
    case 'dust':{const line=-h*1.4+dv*(fy+h*1.4+2);c.save();c.globalAlpha*=dv>0.85?1-(dv-0.85)/0.15:1;c.beginPath();c.rect(-w*4,line,w*8,h*6);c.clip();core();c.restore();
      c.fillStyle=msMix(P.b,'#d8d0c0',0.5);for(let i=0;i<14;i++){const u=(dv*1.6+msSrand(i*7.1))%1,x=(msSrand(i*3.3)*2-1)*w,y=line-u*h*0.9;c.globalAlpha=(1-u)*(1-dv);c.beginPath();c.arc(x+Math.sin(u*5+i)*2,y,0.6+msSrand(i)*0.9,0,TAU);c.fill();}c.globalAlpha=1;break;}
    case 'break':{const crack=Math.min(1,dv/0.25),u=Math.max(0,(dv-0.25)/0.75),cuts=[[-1,-1,0.2],[1,-1,-0.25],[-1,1,-0.3],[1,1,0.35]];
      if(u<=0){core();c.strokeStyle=MS_INK;c.lineWidth=1.2;c.beginPath();c.moveTo(0,-h*crack);c.lineTo(-w*0.1,0);c.lineTo(0,h*crack);c.moveTo(-w*crack,0);c.lineTo(w*crack,h*0.05);c.stroke();break;}
      for(const [sx,sy,rt] of cuts){c.save();c.globalAlpha*=1-Math.max(0,u-0.6)/0.4;c.translate(sx*u*w*0.9,sy*u*h*0.5+u*u*h*1.4);c.rotate(rt*u*2.5);c.beginPath();c.rect(sx<0?-w*3:0,sy<0?-h*3:0,w*3,h*3);c.clip();core();c.restore();}break;}
    case 'wilt':{const u=msEio(dv);c.save();c.globalAlpha*=1-Math.max(0,dv-0.75)/0.25;c.translate(0,fy);c.rotate(0.5*u);c.scale(1+0.15*u,1-0.45*u);c.translate(0,-fy);core();c.restore();
      for(let i=0;i<4;i++){const v=Math.max(0,dv*1.4-i*0.12),x=(i%2?1:-1)*w*(0.3+i*0.15)+Math.sin(v*7)*2,y=-h*0.6+v*h*2;if(v>0&&v<1){c.save();c.translate(x,y);c.rotate(v*5+i);c.fillStyle=msSh(P.b);c.beginPath();c.ellipse(0,0,1.8,0.9,0,0,TAU);c.fill();c.restore();}}break;}
    case 'fizzle':{const u=msEio(dv);c.save();c.globalAlpha*=Math.max(0,1-u)*(0.75+0.25*Math.sin(dv*60));c.translate(0,fy);c.scale(1-0.7*u,1-0.8*u);c.translate(0,-fy);core();c.restore();
      c.fillStyle='rgba(200,200,210,0.5)';for(let i=0;i<5;i++){const v=(dv*1.5+i*0.2)%1;c.globalAlpha=(1-v)*0.7;c.beginPath();c.arc(Math.sin(v*6+i)*w*0.4,-h*0.3-v*h*1.8,1.5+v*3,0,TAU);c.fill();}c.globalAlpha=1;break;}
    default:{// faint: X eyes, a wobble, then it flops over backwards and fades
      const u=msEio(Math.max(0,(dv-0.15)/0.6)),side=(S.seed%2?1:-1);c.save();c.globalAlpha*=1-Math.max(0,dv-0.75)/0.25;c.translate(0,fy);c.rotate(side*u*1.45+(dv<0.15?Math.sin(dv*80)*0.05:0));c.translate(0,-fy);core();c.restore();}}
  c.restore();}

/* ---------- more parts the genomes ask for ---------- */
Object.assign(MS_SOFT,{wood:0.15,feather:0.6,cloth:0.45,snow:0.4});
MS_DIM.star=[13.5,13];
function msStarPath(c,w,h){const Q=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?0.5:1.05;Q.push([Math.cos(a)*w*r,Math.sin(a)*h*r]);}
  c.beginPath();for(let i=0;i<=10;i++){const p=Q[i%10],q=Q[(i+1)%10],m=[(p[0]+q[0])/2,(p[1]+q[1])/2];i?c.quadraticCurveTo(p[0],p[1],m[0],m[1]):c.moveTo(m[0],m[1]);}c.closePath();}
function msMaterialX(c,S,P,T){const w=S.bw,h=S.bh,sd=S.seed;
  switch(S.mat){
    case 'wood':c.strokeStyle=msD(P.b,0.4);c.lineWidth=0.8;c.beginPath();for(const x of [-0.5,0,0.5]){c.moveTo(x*w,-h);c.lineTo(x*w,h);}c.stroke();
      c.fillStyle='#8a6a3a';c.fillRect(-w,-h*0.2,w*2,h*0.16);c.fillStyle='#c8a050';c.fillRect(-w,-h*0.2,w*2,h*0.05);c.fillStyle=msD(P.b,0.45);for(const [x,y] of [[-0.28,-0.6],[0.3,0.5]]){c.beginPath();c.ellipse(x*w,y*h,1.4,0.9,0,0,TAU);c.fill();}break;
    case 'feather':for(let r=0;r<6;r++)for(let k=-4;k<=4;k++){const x=k*4.4+(r%2)*2.2,y=-h*0.75+r*4;if(Math.abs(x)>w)continue;c.fillStyle=r<2?msHi(P.b):msSh(P.b);c.globalAlpha=0.55;c.beginPath();c.moveTo(x-2.6,y);c.quadraticCurveTo(x,y+4.6,x+2.6,y);c.quadraticCurveTo(x,y+2,x-2.6,y);c.fill();}c.globalAlpha=1;break;
    case 'cloth':c.strokeStyle=msSh(P.b);c.lineWidth=1.1;c.beginPath();for(let k=0;k<7;k++){const y=-h*0.95+k*h*0.32;c.moveTo(-w,y+(k%2?2:-1));c.lineTo(w,y+(k%2?-1:2));}c.stroke();c.strokeStyle=msHi(P.b);c.lineWidth=0.5;c.beginPath();for(let k=0;k<7;k++){const y=-h*0.95+k*h*0.32-1;c.moveTo(-w,y+(k%2?2:-1));c.lineTo(w,y+(k%2?-1:2));}c.stroke();break;
    case 'snow':c.fillStyle='rgba(120,150,220,0.35)';for(let i=0;i<7;i++){const x=(msSrand(sd+i)*2-1)*w*0.8,y=(msSrand(sd*2+i)*2-1)*h*0.8;c.beginPath();c.arc(x,y,0.8,0,TAU);c.arc(-x,y,0.8,0,TAU);c.fill();}
      for(let i=0;i<3;i++){const tw=Math.max(0,Math.sin(T*2.5+i*2));if(tw>0.3){c.fillStyle='rgba(255,255,255,'+tw+')';const x=(i-1)*w*0.5,y=-h*0.4+i%2*h*0.5;c.fillRect(x-0.3,y-1.6*tw,0.6,3.2*tw);c.fillRect(x-1.6*tw,y-0.3,3.2*tw,0.6);}}break;}}
function msEars(c,S,P){const E=S.ear;if(!E)return;const w=S.bw,h=S.bh,inner=P.tongue||'#ff7aa0';
  for(const sd of [-1,1]){c.save();c.scale(sd,1);
    if(E==='round'){msShape(c,()=>{c.beginPath();c.arc(w*0.72,-h*0.78,w*0.36,0,TAU);},P.b,[w*0.36,-h*0.78-w*0.36,w*1.08,-h*0.78+w*0.36],{lw:1.6});c.fillStyle=msMix(inner,P.b,0.25);c.beginPath();c.arc(w*0.74,-h*0.8,w*0.2,0,TAU);c.fill();}
    else{msShape(c,()=>{c.beginPath();c.moveTo(w*0.3,-h*0.7);c.quadraticCurveTo(w*0.9,-h*1.6,w*1.05,-h*1.25);c.quadraticCurveTo(w*0.95,-h*0.75,w*0.75,-h*0.4);c.closePath();},P.b,[w*0.3,-h*1.5,w*1.05,-h*0.4],{lw:1.6});
      c.beginPath();c.moveTo(w*0.45,-h*0.72);c.quadraticCurveTo(w*0.85,-h*1.3,w*0.92,-h*1.12);c.quadraticCurveTo(w*0.85,-h*0.8,w*0.72,-h*0.55);c.closePath();c.fillStyle=msMix(inner,P.b,0.25);c.fill();}
    c.restore();}}
function msNose(c,S,P){if(!S.nose)return;const w=S.bw,h=S.bh,y=S.mouth?S.mouth.y-2.6:h*0.1;
  if(S.nose==='carrot'){msShape(c,()=>{c.beginPath();c.moveTo(-2.2,y-1.5);c.quadraticCurveTo(0,y-2.6,2.2,y-1.5);c.lineTo(0.3,y+5);c.closePath();},'#ff8a2a',[-2.2,y-2.6,2.2,y+5],{lw:1.1});return;}
  msBall(c,0,y,w*0.17,h*0.1,msD(P.b,0.35),0,0.9);c.fillStyle=MS_INK;for(const sd of [-1,1]){c.beginPath();c.arc(sd*w*0.06,y+0.6,0.7,0,TAU);c.fill();}}
function msLure(c,S,P,A){if(!S.lure)return;const w=S.bw,h=S.bh,sw=A.sway*2+Math.sin(A.T*2.2)*1.5,ex=sw*1.4,ey=-h*1.75;
  msTube(c,()=>{c.beginPath();c.moveTo(0,-h*0.9);c.quadraticCurveTo(sw,-h*1.9,ex,ey);},1.2,msD(P.b,0.25));
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.5+0.3*Math.sin(A.T*3);msAO(c,ex,ey+2.4,7,1);c.restore();msBall(c,ex,ey+2.2,2.4,2.4,'#fff4a0',0,1);}
function msShell(c,S,P){const w=S.bw,h=S.bh,col=P.a==='#2a1a2a'?'#c88a4a':msMix(P.a,'#c88a4a',0.5),R=w*1.08,cy=-h*0.25;
  msShape(c,()=>{c.beginPath();c.arc(0,cy,R,0,TAU);},col,[-R,cy-R,R,cy+R],{lw:1.8,inner:()=>{c.strokeStyle=msSh(col);c.lineWidth=1.2;c.beginPath();for(let a=0;a<TAU*2.2;a+=0.2){const r=R*(0.9-a/(TAU*2.6)),x=Math.cos(a-Math.PI/2)*r,y=cy+Math.sin(a-Math.PI/2)*r;a?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();}});}
function msGlow(c,S,A){const w=S.bw,h=S.bh,p=0.6+0.4*Math.sin(A.T*2.6);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.55*p;const g=c.createRadialGradient(0,h*0.55,0,0,h*0.55,w*1.2);g.addColorStop(0,'rgba(255,240,140,1)');g.addColorStop(1,'rgba(255,200,60,0)');c.fillStyle=g;c.fillRect(-w*1.3,-h*0.7,w*2.6,h*2.6);c.restore();
  c.fillStyle='rgba(255,250,200,'+(0.6+0.3*p)+')';c.beginPath();c.ellipse(0,h*0.6,w*0.45,h*0.25,0,0,TAU);c.fill();}
function msGlasses(c,S){const E=S.eyes.list;if(E.length!==2)return;c.save();c.lineWidth=1.3;c.strokeStyle=MS_INK;for(const [x,y,r] of E){c.beginPath();c.arc(x,y,r*1.35,0,TAU);c.stroke();}const [x0,y0,r0]=E[0],[x1]=E[1];c.beginPath();c.moveTo(Math.min(x0,x1)+r0*1.35,y0-r0*0.3);c.quadraticCurveTo(0,y0-r0*0.9,Math.max(x0,x1)-r0*1.35,y0-r0*0.3);c.stroke();
  c.strokeStyle='rgba(255,255,255,0.7)';c.lineWidth=0.7;for(const [x,y,r] of E){c.beginPath();c.arc(x,y,r*1.15,Math.PI*1.1,Math.PI*1.45);c.stroke();}c.restore();}
function msCrystals(c,S,P){const w=S.bw,h=S.bh,col=P.a==='#f4ead0'?'#5ae0ff':P.a;for(const [x,ln,a] of [[-w*0.45,h*0.55,-0.35],[w*0.45,h*0.55,0.35],[0,h*0.8,0]]){c.save();c.translate(x,-h*0.8);c.rotate(a);msShape(c,()=>{c.beginPath();c.moveTo(-2.2,1);c.lineTo(-2,-ln*0.7);c.lineTo(0,-ln);c.lineTo(2,-ln*0.7);c.lineTo(2.2,1);c.closePath();},col,[-2.2,-ln,2.2,1],{lw:1.2});c.restore();}}
function msScarf(c,S,P,A){const w=S.bw,h=S.bh,y=-h*0.05,col='#e84a5a',sw=A.sway*2+Math.sin(A.T*2)*0.6;msShape(c,()=>{c.beginPath();c.moveTo(-w*0.95,y-2);c.quadraticCurveTo(0,y+2.5,w*0.95,y-2);c.lineTo(w*0.92,y+2.4);c.quadraticCurveTo(0,y+6,-w*0.92,y+2.4);c.closePath();},col,[-w,y-2,w,y+6],{lw:1.3});
  msShape(c,()=>{c.beginPath();c.moveTo(w*0.3,y+3);c.lineTo(w*0.62+sw,y+11);c.lineTo(w*0.36+sw,y+12);c.lineTo(w*0.1,y+4);c.closePath();},msD(col,0.1),[w*0.1,y+3,w*0.62,y+12],{lw:1.2});}
