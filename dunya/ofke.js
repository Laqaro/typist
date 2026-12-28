/* ---------- the warden's temper: every wrong key while he is in the room winds him up one more notch (0..RAGE_N) and he
   lunges. Each notch shows: the eye swells and reddens, veins, the cap lifts off on steam, fangs, a cracked lens, fire.
   Clean typing talks him down again, one notch for every CALM_N letters ---------- */
const RAGE_N=6,CALM_N=5;
const wardenIn=g=>g&&g.enemies.find(x=>x.warden&&!x.dead&&x.mx0==null&&x.spawn<=0.5);
function wardenRage(g){if(g.state!=='play')return;const e=wardenIn(g);if(!e)return;const was=e.rage||0;e.rage=Math.min(RAGE_N,was+1);e.calmN=0;e.ragePop=1;
  // the lunge: longer the angrier he is; several in a row add up, but never past a fair length. near the wizard nothing holds him back: the lunge lands
  const D=Math.max(e.r*0.95,e.d0*(0.035+0.012*e.rage)),L=e.lunge,left=L?L.D-L.done:0;e.lunge={t:L&&L.t>0.1?0.1:L?L.t:0,D:Math.min(Math.max(e.d0*0.16,e.r*1.6),left+D),done:0};
  const y=e.y-e.vr*1.4;burst(e.x,y,'#ff3a4a',6+e.rage*2,'star',220+e.rage*30);g.rings.push(ring(e.x,y,e.r*(1.3+e.rage*0.2),'#ff3a4a',0.4,5+e.rage*0.6));g.shake=Math.max(g.shake||0,0.14+0.05*e.rage);
  if(e.rage===5&&was<5)for(const s of [-1,1])burst(e.x+s*e.r*0.5,y,'#ffd45a',8,'shard',340);
  SFX.wardenRage(e.x,e.rage);}
function wardenCalm(g){const e=wardenIn(g);if(!e||!e.rage)return;e.calmN=(e.calmN||0)+1;if(e.calmN>=CALM_N){e.calmN=0;e.rage--;burst(e.x,e.y-e.r*1.6,'#bfe9ff',8,'smoke',90);}}
// how far he goes this frame: a crouch, a burst of speed that dies away, and a faster march between
function wardenMove(e,st,dt,d){const g=G;st*=1+0.22*(e.rage||0);const L=e.lunge;if(!L)return st;L.t+=dt;if(L.t<0.1)return 0;const u=Math.min(1,(L.t-0.1)/0.3),want=L.D*(1-(1-u)**3);let q=want-L.done;L.done=want;
  q=Math.min(q,Math.max(0,d-e.r-24));const fy=e.y+e.r*1.5;if(Math.random()<dt*22)burst(e.x+rand(-30,30),fy,'rgba(214,196,170,0.6)',1,'smoke',70);if(e.rage>=5&&Math.random()<dt*50)burst(e.x+rand(-14,14),fy,'#ff8a2a',1,'ember',90);
  if(u>=1){e.lunge=null;for(const s of [-1,1])burst(e.x+s*e.r,fy,'rgba(214,196,170,0.6)',2,'smoke',90);g.shake=Math.max(g.shake||0,0.18);}return q+st;}
// eased values for the drawing, once a frame
function wardenEase(e){const n=performance.now(),dt=Math.min(0.05,(n-(e._ra||n))/1000);e._ra=n;if(e.calm)return;e.rageS=(e.rageS||0)+(((e.rage||0)/RAGE_N)-(e.rageS||0))*Math.min(1,dt*9);e.ragePop=Math.max(0,(e.ragePop||0)-dt*2.6);
  const G0=e.gh||(e.gh=[]);if(e.lunge&&e.lunge.t>0.08){const l=G0[G0.length-1];if(!l||Math.hypot(l.x-e.x,l.y-e.y)>7)G0.push({x:e.x,y:e.y,t:n});}while(G0.length&&n-G0[0].t>380)G0.shift();}
// under him while he lunges: copies of himself fading out, and a red streak left by the eye
function wardenTrail(c,e){const G0=e.gh;if(!G0||!G0.length)return;const n=performance.now(),S=e._as,s=e.r/16*VIS(e);
  if(S&&S.dw)for(let i=0;i<G0.length;i+=2){const q=G0[i],a=(1-(n-q.t)/380)*0.3;if(a<=0)continue;c.save();c.globalAlpha=a;c.translate(q.x,q.y);c.scale(s,s);animBlit(c,S);c.restore();}
  if(G0.length>1){const ey=-26*s;c.save();c.globalCompositeOperation='lighter';c.lineCap='round';for(const [w,cl] of [[13,'255,30,50'],[5,'255,190,150']])for(let i=1;i<G0.length;i++){const a=G0[i-1],b=G0[i];c.lineWidth=w*s*0.35*(i/G0.length);c.strokeStyle='rgba('+cl+','+0.75*Math.max(0,1-(n-b.t)/380)+')';c.beginPath();c.moveTo(a.x,a.y+ey);c.lineTo(b.x,b.y+ey);c.stroke();}c.restore();}}
// leans back, then throws himself forward; a wrong key makes him swell for a moment
function wardenPose(c,e,t){const L=e.lunge,k=e.ragePop||0,r=e.rageS||0,{px}=playerPos(),dir=Math.sign(px-e.x)||1,X=e.exec;let a=0,sx=1,sy=1;if(X){const u=X.t/EXEC_HIT;a=u<0.8?-0.22*smooth(u/0.8):X.t<EXEC_HIT+0.3?0.3:0.12;sy=u<0.8?1+0.08*u:0.96;}if(L){if(L.t<0.1){const u=L.t/0.1;a=-0.16*u;sx=1+0.12*u;sy=1-0.13*u;}else{const u=Math.min(1,(L.t-0.1)/0.3);a=0.3*(1-u);sx=1-0.1*(1-u);sy=1+0.13*(1-u);}}
  const foot=e.vr*1.35;c.translate(Math.sin(t*63)*r*1.3+Math.sin(t*90)*k*3,foot);c.rotate(a*dir);const z=1+0.26*r+k*0.09;if(e.jig){sx*=1+e.jig;sy*=1-e.jig;}c.scale(sx*z*(X&&X.sd>0?-1:1),sy*z);c.translate(0,-foot);}
Object.assign(SFX,{
  // a growl that climbs with his temper, a rush of cloth, and from the fourth notch on a kettle
  wardenRage(x,n){if(!SFX.on())return;const d=AU.out('sfx',{v:0.34+0.03*n,x,rev:0.18}),t=AU.now(),f=78+n*15;SFX.voice(d,{t,f,fm:f*1.45,f2:f*0.9,a:'o',b:'a',d:0.24+n*0.03,v:0.22,growl:24+n*3,size:0.85,air:0.5});AU.noise(d,{t:t+0.1,bp:420+n*60,f2:1700+n*160,q:0.9,a:0.04,d:0.26,v:0.45});AU.tone(d,{t:t+0.38,f:90,f2:44,gl:0.08,type:'sine',a:0.002,d:0.16,v:0.5});
    if(n>=4){AU.tone(d,{t:t+0.08,f:1500+n*90,f2:2250+n*110,gl:0.35,type:'sine',a:0.08,d:0.5,v:0.07,vib:19,vibd:46});AU.noise(d,{t:t+0.1,bp:5200,q:2,a:0.05,d:0.4,v:0.09});}}
});
/* ---------- reached by the warden: no hearts are counted, the case is closed. he lifts the pen, marks the wizard wrong with
   two strokes of red ink and only then the game ends. shields burst under the pen ---------- */
const EXEC_HIT=0.5,EXEC_END=1.75;
const wardenZ=e=>1+0.26*(e.rageS||0);
function wardenExecute(e){const g=G,{px}=playerPos();e.dead=false;e.rage=RAGE_N;e.lunge=null;e.windup=0;e.stun=0;g.freeze=0;g.target=null;g.combo=0;g.killer={answer:e.answer,prompt:e.prompt};
  g.exec={t:0,e,sd:e.x<=px?-1:1,x0:e.x,y0:e.y,hit:0,d:Array.from({length:9},(_,i)=>[rand(-1,1),rand(0.5,1.3),rand(0.6,1.4),i%2])};e.exec=g.exec;SFX.wardenExec(e.x);}
function wardenExec(g,dt){const X=g.exec,e=X.e,{px,py}=playerPos();X.t+=dt;const u=eOut(clamp(X.t/0.3,0,1));e.x=X.x0+(px+X.sd*e.r*2.95-X.x0)*u;e.y=X.y0+(py-e.r*0.9-X.y0)*u;
  if(X.t>=EXEC_HIT&&X.hit<1){X.hit=1;g.shake=0.6;g.hurt=0.5;burst(px,py-40,'#ff2440',26,'drop',420);burst(px,py-10,'rgba(214,196,170,0.8)',8,'smoke',200);}
  if(X.t>=EXEC_HIT+0.15&&X.hit<2){X.hit=2;g.hp=0;g.shake=0.75;g.rings.push(ring(px,py-40,170,'#ff2440',0.5,10));burst(px,py-40,'#ff2440',30,'drop',520);burst(px,py-90,'#ffd45a',9,'star',300);}
  if(X.t>=EXEC_END)gameOver();}
// the wizard under the pen: cowers, is flattened, springs half way back
function execPlayer(t,g){const X=g.exec,{px,py}=playerPos(),v=X.t-EXEC_HIT;let s=1-0.1*clamp(X.t/EXEC_HIT,0,1);if(v>0)s=0.4+0.2*(1-Math.exp(-v*7)*Math.cos(v*26));const f=py+34;ctx.save();ctx.translate(px+(v<0?Math.sin(t*70)*1.5:0),f);ctx.scale(1+(1-s)*0.6,s);ctx.translate(-px,-f);drawPlayer(t,g);ctx.restore();}
// one brush stroke of wet ink from a to b, fat in the middle and ragged at the end
function inkStroke(c,x0,y0,x1,y1,w,k,sd){if(k<=0)return;const n=26,m=Math.max(2,Math.ceil(n*k)),dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,at=(i,s)=>{const u=Math.min(k,i/n),q=w*(u<0.1?0.45+5.5*u:u>0.72?1-(u-0.72)*2.9:1)*(0.84+0.32*srand(sd+i*3+s*50))*0.62;return [x0+dx*u+nx*(s*q+Math.sin(u*Math.PI)*w*0.42),y0+dy*u+ny*(s*q+Math.sin(u*Math.PI)*w*0.42)];};
  c.beginPath();for(let i=0;i<=m;i++)c.lineTo(...at(i,1));for(let i=m;i>=0;i--)c.lineTo(...at(i,-1));c.closePath();c.lineJoin='round';c.lineWidth=9;c.strokeStyle=C.ink;c.stroke();const g=c.createLinearGradient(0,Math.min(y0,y1),0,Math.max(y0,y1));g.addColorStop(0,'#ff5a68');g.addColorStop(0.5,'#f01c3c');g.addColorStop(1,'#a80826');c.fillStyle=g;c.fill();
  c.strokeStyle='rgba(255,220,220,0.75)';c.lineWidth=w*0.09;c.lineCap='round';c.beginPath();for(let i=2;i<m-1;i++){const a=at(i,-0.55);c.lineTo(...a);}c.stroke();
  // bristle marks where the pen ran dry
  c.strokeStyle='rgba(110,0,24,0.55)';c.lineWidth=w*0.06;for(const [s,a0] of [[0.1,9],[0.5,12],[-0.2,15]]){c.beginPath();for(let i=a0;i<=m-1;i++)c.lineTo(...at(i,s));c.stroke();}}
let EXV=null;
function execDraw(g){const X=g.exec;if(!X)return;const {px,py}=playerPos(),cy=py-38,a=smooth(X.t/0.4),v=X.t-EXEC_HIT,S=92;
  // the room goes dark round the two of them
  if(!EXV){EXV=document.createElement('canvas');EXV.width=EXV.height=256;const c=EXV.getContext('2d'),q=c.createRadialGradient(128,128,22,128,128,100);q.addColorStop(0,'rgba(40,0,16,0)');q.addColorStop(0.5,'rgba(36,0,16,0.62)');q.addColorStop(1,'rgba(14,0,10,0.9)');c.fillStyle=q;c.fillRect(0,0,256,256);}
  {const q=Math.max(W,H)*1.15;ctx.globalAlpha=a;ctx.drawImage(EXV,px-q,cy-q,q*2,q*2);ctx.globalAlpha=1;}
  if(v<0)return;ctx.save();ctx.translate(px,cy);const z=1+0.22*Math.max(0,1-v/0.16);ctx.scale(z,z);const k2=clamp((v-0.15)/0.09,0,1);
  // drips run out of the cross
  for(const [x,sp,w,b] of X.d){const q=smooth((v-0.25)/(0.9*sp));if(q<=0)continue;const x0=x*S*0.8,y0=Math.abs(x)*S*0.8,l=(16+34*sp)*q,ww=3.4*w;ctx.beginPath();ctx.moveTo(x0-ww,y0);ctx.lineTo(x0-ww*0.6,y0+l);ctx.arc(x0,y0+l,ww*0.95,Math.PI,0,true);ctx.lineTo(x0+ww,y0);ctx.closePath();ctx.lineWidth=5;ctx.strokeStyle=C.ink;ctx.stroke();ctx.fillStyle='#d01432';ctx.fill();}
  inkStroke(ctx,-S,-S*0.95,S,S*0.95,30,clamp(v/0.09,0,1),3);inkStroke(ctx,S,-S*0.95,-S,S*0.95,30,k2,8);
  // splatter thrown clear of the strokes
  if(k2>0)for(let i=0;i<16;i++){const an=i*2.4,r=S*(0.9+0.7*srand(i+4))*eOut(clamp((v-0.15)/0.2,0,1)),q=2+5*srand(i*7);ctx.beginPath();ctx.arc(Math.cos(an)*r,Math.sin(an)*r*0.9,q,0,TAU);ctx.lineWidth=4;ctx.strokeStyle=C.ink;ctx.stroke();ctx.fillStyle='#e01838';ctx.fill();}
  ctx.restore();}
Object.assign(SFX,{
  // a breath in, two slaps of the pen, ink running, and the small sad squeak of a wizard being marked wrong
  wardenExec(x){if(!SFX.on())return;const d=AU.out('sfx',{v:0.5,x,rev:0.3}),t=AU.now();SFX.voice(d,{t,f:95,fm:150,f2:210,a:'o',b:'a',d:0.42,v:0.2,growl:30,size:0.85,air:0.6});
    for(const q of [0.44,0.6]){AU.noise(d,{t:t+q-0.05,bp:900,f2:3200,q:1,a:0.02,d:0.09,v:0.4});AU.tone(d,{t:t+q+0.05,f:120,f2:38,gl:0.09,type:'sine',a:0.002,d:0.28,v:0.7});AU.noise(d,{t:t+q+0.05,lp:1500,a:0.002,d:0.12,v:0.5});}
    AU.tone(d,{t:t+0.74,f:1250,f2:520,gl:0.4,type:'triangle',a:0.02,d:0.42,v:0.12,vib:11,vibd:60});for(let i=0;i<4;i++)AU.tone(d,{t:t+1+i*0.13,f:520-i*40,f2:900-i*60,gl:0.05,type:'sine',a:0.002,d:0.07,v:0.1});}
});
/* ---------- his word is finished: however far gone he was, the pressure leaves him, he finds out he is happy, and skips home.
   Timeline of the farewell: he freezes, boils off (longer the angrier he was), beams, turns, skips away with one look back ---------- */
function wardenJoy(k,dt){const e=k.e;if(k.r0==null){k.r0=Math.max(e.rageS||0,(e.rage||0)/RAGE_N);k.D=0.22+0.75*k.r0;k.T=0.26+k.D*0.62;k.go=0.26+k.D+0.55;k.hop=-1;k.fl=[];e.calm=1;e.rage=0;e.lunge=null;e.gh=null;e.ragePop=0;}
  const u=clamp((k.t-0.26)/k.D,0,1),r0=k.r0;e.rageS=r0*(1-smooth(u));e.joy=smooth((k.t-k.T)/0.4);e.jig=u<1?0.15*(0.35+r0)*Math.sin(u*TAU*2.5)*(1-u):0;
  const hy=e.y-e.vr*1.45*(1+0.26*e.rageS);
  if(!k.s1&&k.t>0.26){k.s1=1;SFX.wardenJoy(k.x,r0,k.D,k.T-0.26);}k.hy=hy;
  if(!k.s2&&k.t>k.T){k.s2=1;burst(k.x,hy,'#ff9ac8',9,'star',230);}
  const v=k.t-k.go;if(v>0){k.x+=k.dir*195*Math.min(1,v/0.35)*dt;
    // he looks back once, to make sure you saw how well he took it
    const back=v>1.1&&v<2.1;e.lkx=(e.lkx??0)+((back?-1:0.8)-(e.lkx??0))*Math.min(1,dt*10);e.wave=(e.wave||0)+((back?1:0)-(e.wave||0))*Math.min(1,dt*9);
    const h=Math.floor(v*2.4);if(h>k.hop){k.hop=h;const fy=k.y+e.r*1.5;if(h){burst(k.x,fy,'rgba(214,196,170,0.6)',3,'smoke',60);if(h<14)SFX.wardenSkip(k.x,h);}if(k.fl.length<14)k.fl.push([k.x-k.dir*e.r*0.3,fy+(h%2?5:-3),k.t,h]);}}
  if(!k.out&&(k.x<-130||k.x>W+130)){k.out=1;k.max=k.t+1.6;G.wrath=0;G.wrathCoolEnd=(G.playTime||0)+WRATH_COOL;}}
// a daisy that has just noticed you: one eye where the yellow should be. centred on the eye, about 16 wide
function wdDaisy(c){c.lineJoin='round';c.lineCap='round';for(let i=0;i<9;i++){c.save();c.rotate(i*TAU/9+0.1);c.beginPath();c.moveTo(-1,-2.4);c.bezierCurveTo(-3.4,-5,-2.6,-8.4,0,-8.6);c.bezierCurveTo(2.6,-8.4,3.4,-5,1,-2.4);c.closePath();const g=c.createLinearGradient(0,-2,0,-9);g.addColorStop(0,'#ffb0d6');g.addColorStop(0.55,'#fff4fb');g.addColorStop(1,'#ffffff');c.fillStyle=g;c.fill();c.lineWidth=0.9;c.strokeStyle=C.ink;c.stroke();c.lineWidth=0.4;c.strokeStyle='rgba(200,80,150,0.55)';c.beginPath();c.moveTo(0,-3.4);c.lineTo(0,-6.2);c.stroke();c.restore();}
  c.beginPath();c.arc(0,0,3.5,0,TAU);const g=c.createRadialGradient(-1,-1.2,0.3,0,0,3.5);g.addColorStop(0,'#fff3a0');g.addColorStop(1,'#eaa21c');c.fillStyle=g;c.fill();c.lineWidth=0.9;c.strokeStyle=C.ink;c.stroke();
  c.beginPath();c.ellipse(0,0,2.3,1.9,0,0,TAU);c.fillStyle='#fffdf4';c.fill();c.lineWidth=0.5;c.stroke();c.fillStyle='#d6204a';c.beginPath();c.arc(0.3,0.1,1.2,0,TAU);c.fill();c.fillStyle=C.ink;c.beginPath();c.ellipse(0.3,0.1,0.42,0.9,0,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(-0.2,-0.5,0.4,0,TAU);c.fill();}
let WDD=null;const daisySpr=()=>{if(!WDD){WDD=document.createElement('canvas');WDD.width=WDD.height=120;const c=WDD.getContext('2d');c.translate(60,60);c.scale(6,6);wdDaisy(c);}return WDD;};
// a plump heart, point down, r wide on each side
function wdHeart(c,x,y,r){c.beginPath();c.moveTo(x,y+r);c.bezierCurveTo(x-r*1.5,y-r*0.05,x-r*0.95,y-r*1.15,x,y-r*0.4);c.bezierCurveTo(x+r*0.95,y-r*1.15,x+r*1.5,y-r*0.05,x,y+r);c.closePath();}
// a grin a little wider than a face should allow: gap, gold tooth, tongue
function wdGrin(c,k,t,lw){const w=5.6+4.6*k,y=9.2+0.9*k,h=1.2+7.6*k,path=()=>{c.beginPath();c.moveTo(-w,y-0.7*k);c.quadraticCurveTo(0,y+2.4*k,w,y-0.7*k);c.bezierCurveTo(w*0.86,y+h*1.12,-w*0.86,y+h*1.12,-w,y-0.7*k);c.closePath();};
  path();c.fillStyle='#3a0820';c.fill();c.save();c.clip();c.fillStyle='#ff6f9a';c.beginPath();c.ellipse(0.8,y+h*0.98,w*0.5,h*0.42,0,0,TAU);c.fill();c.lineWidth=lw*0.4;c.strokeStyle='#b02a5c';c.beginPath();c.moveTo(0.8,y+h*0.62);c.lineTo(0.9,y+h*0.9);c.stroke();
  c.lineWidth=lw*0.5;c.strokeStyle=C.ink;const n=7;for(let i=0;i<n;i++){if(i===4)continue;const u=(i+0.5)/n*2-1,x=u*w*0.9,q=w*0.9/n,ty=y+1.2*k*(1-u*u)-0.7*k*u*u,l=h*(0.42-0.12*u*u)*(i%2?0.86:1);c.beginPath();c.moveTo(x-q,ty-1.4);c.lineTo(x-q*0.92,ty+l*0.8);c.quadraticCurveTo(x,ty+l*1.2,x+q*0.92,ty+l*0.8);c.lineTo(x+q,ty-1.4);c.closePath();const g=c.createLinearGradient(0,ty,0,ty+l);g.addColorStop(0,i===2?'#d88a14':'#e2cf9e');g.addColorStop(0.5,i===2?'#ffd45a':'#fff8e4');c.fillStyle=g;c.fill();c.stroke();}
  c.restore();path();c.lineWidth=lw*0.85;c.strokeStyle=C.ink;c.stroke();for(const s of [-1,1]){c.beginPath();c.moveTo(s*(w-0.4),y-1.5*k);c.quadraticCurveTo(s*(w+1.3),y-0.7*k,s*(w+0.6),y+0.7*k);c.stroke();}}
// under him: where he has skipped, daisies open and look round; they do not live long
function wardenGarden(c,k){if(!k.fl)return;const S=daisySpr();for(const [x,y,t0,n] of k.fl){const a=k.t-t0;if(a>2.4)continue;const s=(a<0.3?1.25*eOut(a/0.3)-0.25*(a/0.3):1)*(1-smooth((a-1.7)/0.7));if(s<=0.02)continue;const l=15*s,sw=Math.sin(k.t*3+n*2)*0.16;c.save();c.translate(x,y);c.rotate(sw);c.lineCap='round';for(const [w,cl] of [[6,C.ink],[3,'#4fae4a']]){c.lineWidth=w*s;c.strokeStyle=cl;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(3,-l*0.5,0,-l);c.stroke();}const d=(n%3===1?32:25)*s;c.translate(0,-l);c.rotate(-sw*2);c.drawImage(S,-d/2,-d/2,d,d);c.restore();}}
// the pressure leaves through the ears: two jets, flat out to the sides so that the face stays clear, the first puffs black with soot
function wardenSteam(c,k){const a=k.t-0.26,r0=k.r0;if(a<0||a>k.D+0.55)return;const e=k.e,pw=0.4+0.6*r0,x0=e.vr*(0.98+0.3*(e.rageS||0)),N=12;c.save();for(const lay of [0,1])for(const s of [-1,1])for(let i=0;i<N;i++){const t0=i/N*k.D,b=(a-t0)/0.55;if(b<=0||b>=1)continue;const q=eOut(b),x=k.x+s*(x0+q*e.vr*1.75*pw),y=k.hy+(srand(i*3+s)-0.5)*e.vr*0.55*q-b*b*e.vr*0.55,r=e.vr*(0.09+0.24*q)*(0.75+0.5*srand(i+s*5))*pw,soot=r0>0.6&&i<4;c.globalAlpha=Math.min(1,(1-b)*2);c.beginPath();c.arc(x,y,r+(lay?0:2),0,TAU);if(!lay){c.fillStyle=C.ink;c.fill();}else{c.fillStyle=soot?'#5a4c70':'#e6dcf8';c.fill();c.beginPath();c.arc(x-r*0.22,y-r*0.26,r*0.66,0,TAU);c.fillStyle=soot?'#7c6d96':'#ffffff';c.fill();}}c.restore();}
// over him: hearts, each a little too anatomical at the edges
function wardenLove(c,k){const e=k.e,j=e.joy||0;wardenSteam(c,k);if(j<0.5||k.out)return;const top=k.y-e.vr*2.5,sd=k.t>k.go?-k.dir:0;c.save();c.lineJoin='round';for(let i=0;i<4;i++){const u=(k.t*0.62+i/4)%1,b=(k.t-u/0.62);if(b<k.T)continue;const x=k.x+((i%2?1:-1)*(i<2?0.9:0.45)*e.vr)+sd*u*46+Math.sin(u*7+i)*8,y=top+e.vr*0.5-u*66,r=(7+(i%3)*2)*Math.min(1,u*6)*(1+0.12*Math.sin(k.t*14+i));c.globalAlpha=Math.min(1,(1-u)*2.2);c.save();c.translate(x,y);c.rotate(Math.sin(u*5+i*2)*0.3);wdHeart(c,0,0,r);c.fillStyle=i%2?'#ff5a8a':'#ff8fc0';c.fill();c.lineWidth=2.4;c.strokeStyle=C.ink;c.stroke();c.fillStyle='rgba(255,255,255,0.75)';c.beginPath();c.ellipse(-r*0.42,-r*0.32,r*0.2,r*0.13,-0.6,0,TAU);c.fill();c.restore();}c.restore();}
Object.assign(SFX,{
  // the kettle is taken off the fire: the whistle slides down, a long relieved breath, a giggle he did not know he had
  wardenJoy(x,r,D,T){if(!SFX.on())return;const d=AU.out('sfx',{v:0.42,x,rev:0.22}),t=AU.now();
    if(r>0.3)AU.tone(d,{t,f:1700+900*r,f2:300,gl:D+0.1,type:'sine',a:0.01,h:D*0.5,d:0.25,v:0.05+0.07*r,vib:17,vibd:60});
    AU.noise(d,{t,bp:3800,f2:500,q:0.8,a:0.01,d:D+0.25,v:0.12+0.2*r});SFX.voice(d,{t:t+0.08,f:150+50*r,f2:84,a:'a',b:'u',d:0.3+D*0.7,v:0.2,air:1.5,size:0.9});
    for(let i=0;i<5;i++)SFX.voice(d,{t:t+T+0.24+i*0.105,f:235+i*24,f2:190+i*20,a:'i',b:'e',d:0.075,v:0.2-i*0.012,size:0.95,air:0.7});
    AU.tone(d,{t:t+T+0.06,f:240,f2:620,gl:0.16,type:'triangle',a:0.004,d:0.24,v:0.22,vib:20,vibd:50});},
  // skipping: a soft boot and a small hummed yip, high and low in turn
  wardenSkip(x,n){if(!SFX.on())return;const d=AU.out('sfx',{v:0.2,x,rev:0.15}),t=AU.now();AU.tone(d,{t,f:120,f2:62,gl:0.06,type:'sine',a:0.002,d:0.1,v:0.5});if(n%2)SFX.voice(d,{t:t+0.05,f:n%4===1?175:215,f2:n%4===1?200:180,a:'u',b:'o',d:0.13,v:0.17,size:0.95,air:0.5});}
});
