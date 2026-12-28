/* ---------- skills reach everything that lies or walks here: fallen things burn, smash or fly, small creatures are scorched,
   the spider always jumps clear, and the walking bomb does what a walking bomb was always going to do ---------- */
const JFRAG={clock:'glass',teapot:'glass',jar:'glass',bulb:'glass',mug:'glass',gnome:'stone',piggy:'stone',tv:'boom',phone:'glass',toaster:'boom',toaster0:'boom',pad:'boom',can:'stone',keycap:'stone'};
const isSpider=c=>c.kind==='skitter'&&(!c.v||c.v==='skitter'),isBomb=c=>c.v==='bomb';
// a fallen thing handed over to the ground objects' own way of breaking, turned the way it was lying
function junkBreak(j,sd,f){if(j.gone)return;j.gone=1;const how=JFRAG[j.kind]||'stone',S=junkSprite(j.kind,j.v),k=S.k,n=52*k,[cv,b]=wCanvas(n,n),up=j.r*1.12+Math.min(20*AS(),j.z);b.translate(n/2,n/2);b.rotate(j.rot);b.scale(j.fl||1,1);b.drawImage(S.c,-22*k,-22*k,44*k,44*k);
  const p={kind:'bits',x:j.x,y:j.gy,s:k,spr:cv,ox:n/2,oy:n/2+up,bw:n,bh:n,h:up*2,rx:12*k,ry:4*k,ang:0,av:0,q:0,qv:0,ph:0,blink:9,look:0,popped:1,glow:j.kind==='jar'?'#8ee04a':j.kind==='bulb'?'#ffe27a':'#d8f0ff'};WPROP.list.push(p);
  if(how==='boom')propBoom(p,sd,f*0.6);else propShatter(p,{sd,pow:0.35+f*0.45,kind:how});SFX.smash(j.x,how);
  if(j.kind==='piggy')for(let i=0;i<14;i++)G.parts.push({x:j.x,y:j.gy-10,vx:rand(-220,220),vy:-rand(160,420),life:0.9,max:0.9,color:i%3?'#ffd24a':'#fff2a0',kind:'dot',rot:0,vr:0,size:rand(3,5)});
  if(j.kind==='jar'||j.kind==='mug')scarAdd('burn',j.x,j.gy,16*AS());}
// what a skill does to one fallen thing. f 0..1: how close it was
function junkHurt(j,src,f,sd,o){if(j.abd||j.lift||j.gone||j.t-(j.ht??-9)<0.45)return;j.ht=j.t;const how=JFRAG[j.kind];
  if(src==='pull'){j.lift={t:-Math.random()*0.25,x0:j.x,y0:j.gy-j.z-j.r,tx:o.ux,ty:o.uy,spin:sd*rand(5,9),r0:j.rot};return;}
  if(src==='zap'){burst(j.x,j.gy-10,'#c4f4ff',6,'star',260);if(j.kind==='toaster'&&j.cook!=null){j.cook=j.done;return;}if(how==='boom'||j.kind==='bulb'){junkBreak(j,sd,0.7);return;}j.vz=Math.max(j.vz,rand(240,340));j.vx+=sd*rand(40,110);j.vr=sd*rand(8,14);j.rest=null;if(!(j.z>0))j.z=1;return;}
  if(src==='quake'){j.vx=sd*(500+1100*f);j.vz=Math.max(j.vz,300+400*f);j.vr=(j.vr||0)+sd*rand(6,12);j.rest=null;j.hurl=1;if(!(j.z>0))j.z=1;return;}
  if(how&&(f>0.25||src==='boom')){junkBreak(j,sd,0.5+f);return;}
  // it catches fire and goes flying; what comes down is mostly ash
  j.vx=sd*(260+520*f);j.vz=300+260*f;j.vr=sd*rand(9,16);j.rest=null;if(!(j.z>0))j.z=1;j.flop=null;j.burn=0;j.life=j.t+rand(2.3,2.8);burst(j.x,j.gy-8,C.orange,9,'ember',240);SFX.whoof(j.x);}
function junkHarm(j,dt){if(j.lift){j.lift.t+=dt;if(j.lift.t>1.1)j.gone=1;return 1;}
  if(j.burn!=null){j.burn+=dt;if(Math.random()<dt*22)burst(j.x+rand(-6,6),j.gy-j.z-j.r,Math.random()<0.6?'#ffb03a':'#ff6a1a',1,'ember',110);if(Math.random()<dt*7)burst(j.x,j.gy-j.z-j.r*2,'#2e262a',1,'smoke',45);
    if(j.life-j.t<0.62&&!j.ash&&j.z<2){j.ash=1;ashPile(j.x,j.gy+1,j.r*0.9+4,j.r*0.6);scarAdd('burn',j.x,j.gy,j.r*1.6);}}
  return 0;}
function junkChar(S){if(S.ch)return S.ch;const [cv,b]=wCanvas(44*S.k,44*S.k);b.drawImage(S.c,0,0,44*S.k,44*S.k);b.globalCompositeOperation='source-atop';b.fillStyle='rgba(20,8,22,0.86)';b.fillRect(0,0,44*S.k,44*S.k);return S.ch=cv;}
// into the hole: turning, shrinking, stretched towards it
function liftDraw(c,L,paint){const u=clamp(L.t/1.1,0,1),e=u*u*u,sc=1-0.88*u*u,a=Math.atan2(L.ty-L.y0,L.tx-L.x0);if(u>=1)return;c.save();c.globalAlpha=1-u*0.3;c.translate(L.x0+(L.tx-L.x0)*e+Math.sin(u*9)*12*(1-u),L.y0+(L.ty-L.y0)*e);c.rotate(a);c.scale(1+u*0.7,1-u*0.35);c.rotate(-a+L.r0+L.spin*u*u);c.scale(sc,sc);paint();c.restore();}

/* ---------- the creatures ---------- */
const WSOUL=[];
function critDie(c,how){if(c.gone)return;c.gone=1;const z=c.z||0;WSOUL.push({x:c.x,y:c.gy-z-8*c.k,t:0,k:c.k,d:c.d});if(WSOUL.length>8)WSOUL.shift();if(how!=='none'){ashPile(c.x,c.gy+1,8*c.k,5*c.k);scarAdd('burn',c.x,c.gy,16*c.k);}burst(c.x,c.gy-z-8,'#5e5658',9,'dot',150);burst(c.x,c.gy-z-8,C.orange,6,'ember',200);SFX.critDie(c.x);}
// one leap, always clear of it: low and long under a rock in the air, high over one that ploughs the ground
function spiderLeap(c,dir,high){if(c.hop||c.hopAt&&c.t-c.hopAt<0.35)return;c.fly=null;c.fear=1;const lim=c.x+dir*230<20?1:c.x+dir*230>W-20?-1:dir;c.hop={vz:(high?760:470)*Math.sqrt(H/900),vx:lim*(high?330:480),rot:0,spin:lim*TAU*(high?1.6:2.2),t:0};c.d=lim;burst(c.x,c.gy,'#c8b898',6,'smoke',110);G&&G.floats.push(ft(c.x,c.gy-52*c.k,'!','#ffe14a',26));SFX.spiderHop(c.x);}
function critHurt(c,src,f,sd,o){if(c.ab||c.gone||c.lift||c.zap)return;if(isSpider(c)){spiderLeap(c,src==='meteor'?(o.dir?-o.dir:sd):sd,src!=='meteor'||o.y>c.gy-50);return;}
  if(isBomb(c)){if(src==='quake'){if(c.fly)return;c.fly={vx:sd*(220+260*f),vz:420+260*f,z:c.z,rot:0,vr:sd*rand(8,12)};c.fuse=1;return;}c.gone=1;bigBoom(c.x,c.gy);return;}
  if(src==='pull'){c.lift={t:-Math.random()*0.25,x0:c.x,y0:c.gy-c.z-10*c.k,tx:o.ux,ty:o.uy,spin:sd*rand(5,9),r0:0};SFX.critDie(c.x);return;}
  if(src==='zap'){c.zap={t:0};c.fly=null;c.z=0;burst(c.x,c.gy-10,'#c4f4ff',9,'star',300);return;}
  if(c.fly)return;c.fly=src==='quake'?{vx:sd*(600+1300*f),vz:320+460*f,z:0,rot:0,vr:sd*rand(8,14)}:{vx:sd*rand(240,460),vz:rand(380,520),z:0,rot:0,vr:sd*rand(10,16)};
  if(src!=='quake'){c.singe=1;burst(c.x,c.gy-10,C.orange,10,'ember',240);SFX.whoof(c.x);}}
// returns 1 when the creature's own walk is over for this frame
function critHarm(c,dt,grav){if(c.lift){c.lift.t+=dt;if(c.lift.t>1.1)c.gone=1;return 1;}if(c.zap){c.zap.t+=dt;if(c.zap.t>0.75)critDie(c);return 1;}
  if(c.hop){const h=c.hop;h.t+=dt;h.vz-=grav*dt;c.z+=h.vz*dt;c.x=clamp(c.x+h.vx*dt,16,W-16);h.rot+=h.spin*dt;if(c.z<=0){c.z=0;c.hop=null;c.hopAt=c.t;c.idle=1.1;c.fear=0;c.land=0.2;burst(c.x,c.gy,'#c8b898',7,'smoke',120);if(G)G.floats.push(ft(c.x,c.gy-50*c.k,'♪','#8fffd0',24));}return 1;}
  if(c.fly&&(c.singe||c.fuse)){const F=c.fly;F.vz-=grav*dt;c.z+=F.vz*dt;c.x+=F.vx*dt;F.rot+=F.vr*dt;if(Math.random()<dt*26)burst(c.x,c.gy-c.z-8,Math.random()<0.6?'#ffb03a':'#ff6a1a',1,'ember',100);
    if(c.z<=0){c.z=0;if(c.fuse){c.gone=1;bigBoom(clamp(c.x,30,W-30),c.gy);}else critDie(c);}return 1;}
  return G&&G.freeze>0&&!c.fly;}
function critFx(cx,c,t){const k=c.k;if(c.lift){liftDraw(cx,c.lift,()=>{const L=c.lift,x=c.x,g=c.gy,z=c.z;c.lift=null;c.x=0;c.gy=10*k;c.z=0;try{critDraw(cx,c,t);}finally{c.lift=L;c.x=x;c.gy=g;c.z=z;}});return 1;}
  if(c.zap){const Z=c.zap,n=60*k;if(!Z.im){const [cv,b]=wCanvas(n,n);const x=c.x,g=c.gy;c.zap=null;c.x=n/2;c.gy=n*0.8;c.fear=1;c.bk=1;try{critDraw(b,c,t);}finally{c.bk=0;c.zap=Z;c.x=x;c.gy=g;}b.globalCompositeOperation='source-atop';b.fillStyle='#160a1e';b.fillRect(0,0,n,n);Z.im=cv;}
    const u=Z.t/0.75,j=Z.t<0.35?Math.sin(Z.t*150)*2.5:0;cx.save();cx.translate(c.x+j,c.gy);if(u>0.7)cx.scale(1+(u-0.7),1-(u-0.7)*2.4);cx.drawImage(Z.im,-n/2,-n*0.8,n,n);for(const s of [-1,1]){aDot(cx,s*4*k,-12*k,2.4*k,(Z.t%0.3<0.05?0.4:2.6)*k,'#ffffff');aDot(cx,s*4*k,-12*k,0.8*k,0.8*k,'#160a1e');}cx.restore();return 1;}
  if(c.hop){const y=c.gy-c.z-13*k,h=c.hop;c.hop=null;critShadow(cx,c.x,c.gy+1,11*k,0.6);cx.save();cx.translate(c.x,y);cx.rotate(h.rot);cx.translate(-c.x,-y);try{critDraw(cx,c,t);}finally{c.hop=h;cx.restore();}return 1;}return 0;}
function critOver(cx,c,t){if(c.bk)return;const k=c.k;if(c.singe)toonFire(cx,c.x,c.gy-c.z-2*k,26*k,t,c.ph,0.9);
  if(G&&G.freeze>0&&!c.fly&&!c.hop){cx.save();cx.translate(c.x,c.gy);cx.scale(k,k);const I=new Path2D('M-13 2 L-15 -14 L-8 -27 L6 -29 L15 -17 L13 2 L4 5 L-7 5 Z');cx.fillStyle='rgba(170,232,255,0.45)';cx.fill(I);cx.lineWidth=1.4;cx.strokeStyle='#1a3a6a';cx.lineJoin='round';cx.stroke(I);aLn(cx,1.3,'rgba(255,255,255,0.85)',()=>{cx.moveTo(-10,-14);cx.lineTo(-6,-22);cx.moveTo(-7,-10);cx.lineTo(-5,-14);cx.moveTo(8,-6);cx.lineTo(10,-12);});cx.restore();}}
// what floats up afterwards: a small, disappointed soul with a harp it cannot play
function soulsDraw(c,dt){for(let i=WSOUL.length-1;i>=0;i--){const s=WSOUL[i];s.t+=dt;const u=s.t/2.2;if(u>=1){WSOUL.splice(i,1);continue;}const P={ink:'#3a2a6a'},w=Math.sin(s.t*4);c.save();c.globalAlpha=Math.min(1,s.t*6)*(1-u*u)*0.92;c.translate(s.x+w*9,s.y-u*120*s.k**0.5);c.scale(s.k*0.8,s.k*0.8);c.rotate(w*0.12);
    eP(c,P,`M-8 6 C-9 -12 9 -12 8 6 C${6+w} 3 ${4} 4 ${3+w} 9 C${1} 5 ${-1} 5 ${-3+w} 9 C-5 4 -6 4 -8 6 Z`,'#e4f4ff',[-8,-8,8,8],{lw:1.2});aLn(c,1.6,'#ffd34a',()=>c.ellipse(0,-13+w*0.6,5,1.7,0,0,TAU));eX(c,-3,-2,1.4);eX(c,3,-2,1.4);aLn(c,1.1,P.ink,()=>{c.moveTo(-2,3);c.quadraticCurveTo(0,1.2,2,3);});c.restore();}}

/* ---------- where each skill meets the ground ---------- */
function etkiHit(x,y,R,src,o={}){o.y=y;for(const c of WCRIT.list){const d=Math.hypot(c.x-x,c.gy-c.z-10-y),sp=src==='meteor'&&isSpider(c);if(d<R*(sp?2.3:isBomb(c)?1.35:1))critHurt(c,src,Math.max(0,1-d/R),Math.sign(c.x-x)||(Math.random()<0.5?-1:1),o);}
  for(const j of WJUNK.list){const d=Math.hypot(j.x-x,j.gy-j.z-10-y);if(d<R)junkHurt(j,src,1-d/R,Math.sign(j.x-x)||1,o);}}
function etkiWave(x,y,R0){for(const c of WCRIT.list){const f=1-Math.hypot(c.x-x,c.gy-y)/R0;if(f>0.05)critHurt(c,'quake',f,Math.sign(c.x-x)||1,{y});}for(const j of WJUNK.list){const f=1-Math.hypot(j.x-x,j.gy-y)/R0;if(f>0.05)junkHurt(j,'quake',f,Math.sign(j.x-x)||1,{});}}
function etkiPull(x,y,R,ux,uy){const o={ux,uy,y};for(const c of WCRIT.list)if(Math.hypot((c.x-x)/1.3,c.gy-y)<R*0.95)critHurt(c,'pull',1,Math.sign(c.x-x)||1,o);for(const j of WJUNK.list)if(Math.hypot((j.x-x)/1.3,j.gy-y)<R*0.95)junkHurt(j,'pull',1,Math.sign(j.x-x)||1,o);}
// what hangs from the ceiling: swings and smokes when the rock goes by; the spider goes up its thread
const AKICK={key:'',L:{}};
function lampsHit(x,y,R,dir){const D=dimNow();if(!LAYOUT.lights)return;if(AKICK.key!==D.seed){AKICK.key=D.seed;AKICK.L={};}const n=performance.now()/1000;LAYOUT.lights.forEach(([lx,ly],i)=>{const st=aPick(D,i),sp=st==='spider';if(!LMP[st]||Math.hypot(W*lx-x,H*ly-y)>R*(sp?2:1)||n-(AKICK.L[i]?.t??-9)<2.4)return;AKICK.L[i]={t:n,dir:dir||1,sp};if(sp)SFX.spiderHop(W*lx);else burst(W*lx,H*ly,C.orange,7,'ember',200);});
  for(const e of AMB.ev)if(e.n==='spider'&&e.t<5&&Math.abs(e.x-x)<R*2){e.t=5;SFX.spiderHop(e.x);}}
function lampKick(i,key,k){const q=AKICK.key===key&&AKICK.L[i];if(!q)return null;const u=performance.now()/1000-q.t;if(u>3)return null;if(q.sp){const e=u<0.22?1-(1-u/0.22)**3:u<1?1:1-clamp((u-1)/2,0,1)**2*(3-2*clamp((u-1)/2,0,1));return {x:0,y:-190*k*e,rot:Math.sin(u*22)*0.12*(1-u/3),r:u<1.4?1:0};}
  const d=Math.exp(-u*1.5);return {x:q.dir*Math.sin(u*6.5)*62*k*d,y:-Math.abs(Math.sin(u*6.5))*16*k*d,rot:-q.dir*Math.sin(u*6.5-0.4)*0.75*d,r:Math.min(1,2.4-u)};}

/* ---------- the big one ---------- */
const BOOM={};
// painted once, when a bomb first walks in, so the bang itself costs a few pictures and nothing else
function boomArt(){if(BOOM.sk)return BOOM;const I='#1a0818',P={ink:I,a1:'#ff4fa0',a2:'#5ad8c0',gl:'#ffb02a'},mk=(w,h,f)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;const b=cv.getContext('2d');b.lineCap=b.lineJoin='round';f(b);return cv;};
  const cloud=(b,L,lw,cl)=>{b.fillStyle=I;for(const [x,y,r] of L){b.beginPath();b.arc(x,y,r+lw,0,TAU);b.fill();}cl.forEach((q,i)=>{b.fillStyle=q;for(const [x,y,r] of L){const s=[1,0.86,0.62,0.34][i],o=[0,0.1,0.24,0.36][i];b.beginPath();b.arc(x-r*o,y-r*o*1.1,r*s,0,TAU);b.fill();}});};
  const puff=(seed,cl)=>mk(224,224,b=>{const R=dRng(seed);b.translate(112,112);const L=[[0,0,56]];for(let i=0;i<7;i++){const a=i/7*TAU+R()*0.4;L.push([Math.cos(a)*46,Math.sin(a)*46,dR(R,26,40)]);}cloud(b,L,5,cl);});
  const F=['#c8261a','#f4641c','#ffb02e','#fff2a8'],S=['#2a1e38','#43325a','#5e4a78','#7d6a98'];BOOM.f=[puff(3,F),puff(8,F)];BOOM.s=[puff(5,S),puff(11,S)];
  // the cloud that goes up has a face, and it is pleased
  const face=cl=>mk(520,600,b=>{b.translate(260,215);const st=[];for(let i=0;i<7;i++)st.push([Math.sin(i*2.1)*20,150+i*34,54-Math.abs(i-2.5)*4+(i>4?(i-4)*16:0)]);cloud(b,st,7,cl);cloud(b,[[-96,120,38],[-50,138,42],[0,144,44],[52,138,42],[98,120,38]],7,cl);
    cloud(b,[[0,-20,140],[-128,-10,78],[128,-10,78],[-84,-104,80],[84,-104,80],[0,-138,72],[-88,66,68],[88,66,68],[0,84,78]],8,cl);
    for(const s of [-1,1]){b.save();b.translate(s*62,-34);b.rotate(s*0.16);aDot(b,0,0,49,55,I);const g=b.createRadialGradient(0,8,2,0,8,44);g.addColorStop(0,'#fff2a8');g.addColorStop(0.35,'#ff8a2a');g.addColorStop(1,'rgba(200,20,40,0)');b.fillStyle=g;b.beginPath();b.ellipse(0,0,45,51,0,0,TAU);b.fill();aDot(b,-s*4,10,8,11,I);b.restore();b.lineWidth=13;b.strokeStyle=I;b.beginPath();b.moveTo(s*112,-106);b.quadraticCurveTo(s*60,-112,s*22,-76);b.stroke();}
    b.fillStyle=I;b.beginPath();b.moveTo(-15,32);b.lineTo(-3,6);b.lineTo(0,18);b.lineTo(3,6);b.lineTo(15,32);b.closePath();b.fill();b.save();b.scale(8,8);aGrin(b,P,0,7.6,11,6.4,1.7,{n:9,miss:3,gold:6});b.restore();});
  BOOM.sk=face(F);BOOM.sk2=face(S);
  BOOM.st=mk(512,512,b=>{b.translate(256,256);for(const [R0,cl,w] of [[250,'#ff5a1a',1],[205,'#ffc83a',0],[150,'#fffbe0',0]]){b.beginPath();for(let i=0;i<30;i++){const a=i/30*TAU,r=i%2?R0*0.56:R0*(0.8+0.2*srand(i*3.1));b.lineTo(Math.cos(a)*r,Math.sin(a)*r);}b.closePath();if(w){b.lineWidth=10;b.strokeStyle=I;b.stroke();}b.fillStyle=cl;b.fill();}});
  BOOM.f.concat(BOOM.s,[BOOM.sk,BOOM.sk2,BOOM.st]).forEach(q=>ctx.drawImage(q,-9000,-9000));return BOOM;}
function bigBoom(x,y){const g=G;if(!g)return;boomArt();const R=clamp(Math.min(W,H)*0.37,210,440);(g.booms||(g.booms=[])).push({x,y,R,t:0,seed:Math.random()*99,hit:[],em:0});
  g.shake=Math.max(g.shake||0,1.15);SFX.kaboom(x);g.rings.push(Object.assign(ring(x,y,R*2.1,'#fff6d0',0.55,16),{flat:0.34}));g.rings.push(Object.assign(ring(x,y,R*1.4,C.orange,0.7,10),{flat:0.34}));
  // the ground: scorched wide, split open, and a hole where the bomb stood
  const s=scarAdd('crater',x,y,R*0.66);s.big=1;
  for(let i=0;i<16;i++){const a=-Math.PI*rand(0.08,0.92),v=rand(320,860);debris({kind:'rock',burn:i%2===0,heat:1,x:x+rand(-20,20),y:y-rand(4,20),vx:Math.cos(a)*v,vy:Math.sin(a)*v,size:rand(4,11),col:pk([s.col||'#6a4a3a','#3a2230','#5a3426'],i),ground:clamp(y+rand(-60,110),afy()+20,H-60),life:rand(3.4,5),max:5});}
  burst(x,y-10,'#ffd25a',22,'ember',620);burst(x,y-10,'#c8b898',14,'smoke',340);lampsHit(x,y-R*0.6,R*1.6,1);ashKick(x,y,R*1.8,700,0);propsImpulse(x,y,R*2.2,2);}
// everything round it goes as the wave gets there, a few at a time
function boomStep(dt){const g=G;if(!g||!g.booms||!g.booms.length)return;for(const b of g.booms){b.t+=dt;if(!b.cr&&b.t>0.1){b.cr=1;makeCracks(b.x,b.y);}if(!b.pit&&b.t>0.2){b.pit=1;const s=scarAdd('pit',b.x,b.y,b.R*0.74);s.hot='#ff7a1a';s.big=1;}
    const w=b.R*1.15*Math.min(1,b.t/0.3),near=(x,y)=>Math.hypot(x-b.x,(y-b.y)*1.25);let n=0;
    if(b.t<0.8){for(const e of g.enemies){if(n>0)break;if(e.dead||e.doomed||e.spawn>0.5||b.hit.includes(e)||near(e.x,e.y+e.r*0.6)>w)continue;b.hit.push(e);if(e.spell){e.dead=true;if(g.target===e)g.target=null;burst(e.x,e.y,'#ffb03a',6,'ember',200);continue;}if(e.boss){e.flash=0.35;e.stun=Math.max(e.stun||0,0.8);continue;}if(g.state!=='play')continue;n++;b.n=(b.n||0)+1;e.ashed=true;e.progress=e.chars.length;complete(e,false);if(b.n>1)g.floats.push(ft(e.x,e.y-50,'☠ ×'+b.n,'#ff9a3a',28));}
      for(const p of [...WPROP.list]){if(n>0)break;if(p.kind==='bits'||p.lift||p.fly||p.shat||p.gone||b.hit.includes(p)||near(p.x,p.y)>w*0.92)continue;b.hit.push(p);n++;const sd=Math.sign(p.x-b.x)||1;
        if(p.kind==='barrel'){p.fire=p.fire||{t:0,T:9,goo:p.flow&&p.flow.goo};if(p.chr)p.spr=p.chr;propBoom(p,sd,1);continue;}if(p.burn||propReact(p,'meteor',1,sd))continue;
        if(p.kind==='flora'||p.kind==='stalk'){p.burn={t:0,T:rand(2.4,3)};p.solid=0;p.av=sd*5;}else propShatter(p,{sd,pow:1.1,kind:'stone'});}
      for(const j of WJUNK.list)if(near(j.x,j.gy)<w*1.1)junkHurt(j,'boom',0.8,Math.sign(j.x-b.x)||1,{});
      for(const c of WCRIT.list)if(near(c.x,c.gy)<w*(isSpider(c)?1.5:1.1))critHurt(c,'boom',0.8,Math.sign(c.x-b.x)||1,{y:b.y});}
    if(b.t>0.4&&b.t<4.5){b.em+=dt;if(b.em>0.09){b.em=0;const q=b.R*0.4;burst(b.x+rand(-q,q),b.y+rand(-8,8),Math.random()<0.45?'#2e262a':'#ff8a3a',1,Math.random()<0.45?'smoke':'ember',90);}}}
  g.booms=g.booms.filter(b=>b.t<4.6);}
function bigBoomDraw(c){const g=G;if(!g||!g.booms)return;for(const b of g.booms){const t=b.t,R=b.R,A=boomArt(),fr=i=>srand(i*4.7+b.seed),put=(S,x,y,w,h,ro,a)=>{if(a<=0.01||w<2)return;c.save();c.globalAlpha=Math.min(1,a);c.translate(x,y);if(ro)c.rotate(ro);c.drawImage(S,-w/2,-h/2,w,h);c.restore();};if(t>2.7)continue;
    // a skirt of dust racing out along the ground
    if(t<1.5)for(let i=0;i<14;i++){const a=i/14*TAU+b.seed,u=clamp(t/0.9,0,1),e=1-(1-u)**3,s=R*(0.2+0.24*e)*(0.8+0.4*fr(i))*(t>0.8?Math.max(0,1-(t-0.8)/0.7):1);put(A.s[i%2],b.x+Math.cos(a)*R*1.15*e,b.y+Math.sin(a)*R*0.36*e-s*0.2,s,s,a+t*2,0.95);}
    // the cloud with the face climbs out of the fire
    const q=clamp((t-0.12)/0.5,0,1);if(q>0){const o=1+2.2*(q-1)**3+1.2*(q-1)**2,out=clamp((t-1.75)/0.9,0,1),w=R*1.35*o*(1+0.12*out+0.02*Math.sin(t*9)),h=w*600/520*(1+0.05*Math.sin(t*7)),cy=b.y-h*0.46-R*0.12*Math.max(0,t-0.5),sm=clamp((t-0.75)/0.6,0,1),al=(1-out)**1.4;c.save();c.translate(b.x,0);c.rotate(Math.sin(t*5)*0.03);c.translate(-b.x,0);put(A.sk2,b.x,cy,w,h,0,al);put(A.sk,b.x,cy,w,h,0,al*(1-sm));c.restore();}
    // fire puffs bursting round its foot, then the star of the first instant on top
    if(t<0.85)for(let i=0;i<13;i++){const a=i/13*TAU*1.6+b.seed,d=fr(i+30)*0.12,u=clamp((t-d)/0.7,0,1),e=1-(1-u)**3,s=R*(0.42+0.34*fr(i+9))*Math.sin(Math.min(1,u*1.05+0.12)*Math.PI);put(A.f[i%2],b.x+Math.cos(a)*R*0.72*e,b.y-R*0.16+Math.sin(a)*R*0.42*e-R*0.2*u,s,s,a+t*3,1);}
    if(t<0.17){const u=t/0.17,s=R*2.5*(0.45+0.55*Math.sqrt(u));put(A.st,b.x,b.y-R*0.25,s,s,b.seed,1-u**3);}}}

/* ---------- their noises: short, silly, never loud ---------- */
Object.assign(SFX,{
  smash(x,how){if(!SFX.on())return;const R=SFX.R,d=AU.out('sfx',{v:0.26,x,rev:0.15}),t=AU.now();if(how==='stone'){AU.noise(d,{t,lp:1100,d:0.12,v:0.9});for(let i=0;i<4;i++)AU.tone(d,{t:t+0.03+i*0.05,f:R(260,520),type:'triangle',a:0.001,d:0.05,v:0.3});return;}AU.noise(d,{t,bp:4200,q:0.8,d:0.09,v:0.7});for(let i=0;i<8;i++)AU.tone(d,{t:t+0.01+i*R(0.02,0.045),f:R(1900,5200),type:'sine',a:0.001,d:0.12,v:0.16});},
  whoof(x){if(!SFX.on())return;const d=AU.out('sfx',{v:0.24,x}),t=AU.now();AU.noise(d,{t,bp:380,f2:1500,q:0.9,a:0.03,d:0.26,v:0.8});},
  spiderHop(x){if(!SFX.on())return;const d=AU.out('sfx',{v:0.3,x,rev:0.12}),t=AU.now();for(let i=0;i<4;i++)AU.noise(d,{t:t+i*0.022,bp:3300+i*400,q:8,d:0.016,v:0.7});AU.tone(d,{t:t+0.07,f:240,f2:980,gl:0.2,type:'triangle',a:0.004,d:0.3,v:0.4,vib:17,vibd:40});SFX.voice(d,{t:t+0.52,f:520,fm:760,f2:610,a:'i',b:'i',d:0.2,v:0.09,size:1.5});},
  critDie(x){if(!SFX.on())return;const R=SFX.R,d=AU.out('sfx',{v:0.26,x,rev:0.25}),t=AU.now();SFX.voice(d,{t,f:R(560,700),fm:R(820,960),f2:240,a:'i',b:'u',d:0.3,v:0.14,size:1.5});AU.tone(d,{t:t+0.34,f:880,f2:1320,gl:0.5,type:'sine',a:0.05,d:0.6,v:0.12,vib:6,vibd:22});},
  // a thump, a long roll, gravel coming down, one last chuckle out of the cloud and a small bell
  kaboom(x){if(!SFX.on())return;const R=SFX.R,d=AU.out('sfx',{v:0.72,x,rev:0.4}),t=AU.now();AU.tone(d,{t,f:130,f2:30,gl:0.3,type:'sine',a:0.002,d:0.9,v:0.95});AU.noise(d,{t,lp:3000,f2:120,d:0.95,v:0.75});AU.noise(d,{t:t+0.25,lp:320,f2:70,a:0.15,d:1.5,v:0.5});for(let i=0;i<10;i++)AU.noise(d,{t:t+0.5+i*R(0.06,0.12),bp:R(700,2200),q:3,d:0.03,v:0.16});[[92,0.62],[86,0.82],[74,1.02]].forEach(([f,q])=>SFX.voice(d,{t:t+q,f,f2:f*0.8,a:'a',b:'o',d:0.17,v:0.17,growl:27,size:0.8,air:0.6}));AU.I.glock(d,1047,t+1.7,0.1);}
});
setTimeout(()=>{try{boomArt();}catch(e){}},3500); // ready before anybody plays
/* ---------- the bomb and his only joke: now and then he sees red, comes at the wizard at full speed, stops dead at his feet, and cannot get over how good that was ---------- */
function bombPrank(c,dt,near){const g=G,K=c.pk;if(!K){if(c.jk==null)c.jk=Math.random()<0.4?rand(1.5,5):1e9;c.jk-=dt;if(c.jk<0&&!near&&g&&g.state==='play'&&!bgTrans&&!g.over&&c.x>50&&c.x<W-50&&!c.fly&&!c.fuse){c.pk={st:'mad',t:0,mad:0,laugh:0,lean:0};c.idle=0;c.d=Math.sign(playerPos().px-c.x)||1;bombSnd.mad(c.x);}else return false;return true;}
  const {px}=playerPos();K.t+=dt;c.fear=0;c.vx=0;
  if(K.st==='mad'){K.mad=Math.min(1,K.t/0.7);c.d=Math.sign(px-c.x)||c.d;if(Math.random()<dt*14)burst(c.x-c.d*6,c.gy-3,'#c8b898',1,'smoke',60);if(K.t>1.15){K.st='run';K.t=0;K.y=c.gy;K.x=c.x;bombSnd.run(c.x);}}
  else if(K.st==='run'){const tx=px-c.d*58*Math.min(1.25,c.k*0.62),ty=H-64,v=Math.min(620,160+K.t*900)*Math.max(0.8,AS()),dx=tx-c.x,l=Math.abs(dx);c.x+=Math.sign(dx)*Math.min(l,v*dt);const u=clamp(1-Math.abs(tx-c.x)/Math.max(1,Math.abs(tx-K.x)),0,1);c.gy=lerp2(K.y,ty,u);if(Math.random()<dt*30)burst(c.x-c.d*12,c.gy,'#c8b898',1,'smoke',90);
    if(l<3||K.t>4){K.st='stop';K.t=0;c.gy=ty;burst(c.x+c.d*8,c.gy,'#c8b898',9,'smoke',170);bombSnd.stop(c.x);if(g)g.shake=Math.max(g.shake||0,0.12);}}
  else if(K.st==='stop'){// face to face. nothing happens. that is the joke
    K.lean=-0.34*Math.exp(-K.t*5)*Math.cos(K.t*16);K.mad=Math.max(0,1-Math.max(0,K.t-0.35)/0.2);if(K.t>0.6){K.st='laugh';K.t=0;bombSnd.laugh(c.x);}}
  else if(K.st==='laugh'){K.laugh=Math.min(1,K.t/0.12,(2.5-K.t)/0.2);K.mad=0;K.lean=0;if(K.t>=2.5){c.pk=null;c.jk=1e9;c.d=c.x<px?-1:1;c.idle=-0.01;c.t=Math.min(c.t,30);}}
  return true;}
const bombSnd={on:()=>typeof AU!=='undefined'&&AU.ctx&&AU.now,
  mad(x){try{const d=AU.out('sfx',{v:0.34,x}),t=AU.now();AU.tone(d,{t,f:70,f2:190,gl:1,type:'sawtooth',a:0.3,h:0.5,d:0.3,v:0.3,bp:420,q:1.4,vib:27,vibd:16});AU.noise(d,{t:t+0.1,hp:4200,a:0.5,d:0.6,v:0.16});AU.tone(d,{t:t+0.85,f:900,f2:2100,gl:0.25,type:'sine',a:0.02,d:0.28,v:0.12});}catch(e){}},
  run(x){try{const d=AU.out('sfx',{v:0.3,x}),t=AU.now();for(let i=0;i<12;i++)AU.tone(d,{t:t+i*0.075,f:i%2?190:150,f2:80,gl:0.05,type:'triangle',a:0.002,d:0.06,v:0.4});AU.tone(d,{t,f:230,f2:520,gl:0.9,type:'sawtooth',a:0.05,h:0.6,d:0.2,v:0.14,bp:1100,q:1.6,vib:17,vibd:30});}catch(e){}},
  stop(x){try{const d=AU.out('sfx',{v:0.36,x}),t=AU.now();AU.tone(d,{t,f:1500,f2:700,gl:0.24,type:'sawtooth',a:0.004,d:0.26,v:0.1,bp:1500,q:3});AU.noise(d,{t,bp:1900,f2:700,q:2,a:0.004,d:0.24,v:0.3});AU.tone(d,{t:t+0.42,f:1568,type:'sine',a:0.002,d:0.3,v:0.12});}catch(e){}},
  laugh(x){try{const d=AU.out('sfx',{v:0.5,x,rev:0.12}),t=AU.now();let s=t;for(let i=0;i<11;i++){const f=(i<3?250:310-i*13)*rand(0.95,1.05);SFX.voice(d,{t:s,f:f*1.14,f2:f*0.84,a:'e',b:'a',d:0.1,v:0.17});AU.noise(d,{t:s-0.02,bp:1700,q:1,d:0.03,v:0.07});s+=i===6?0.34:0.165+0.01*i;}AU.tone(d,{t:s-0.1,f:300,f2:700,gl:0.2,type:'sawtooth',a:0.03,d:0.12,v:0.06,bp:1300,q:2});}catch(e){}}};
