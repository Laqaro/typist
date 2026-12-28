/* ---------- junk from other dimensions: it drops out of the portals (and now and then out of a monster you send away),
   falls with a shadow that grows under it, bounces off the ground and off whatever stands there, rolls, gets kicked by
   passing monsters, and each thing does its own small silly thing when it lands ---------- */
const WJUNK={list:[],spr:{}};
const JKINDS=['duck','fish','toaster','clock','boot','can','cone','tv','gnome','teapot'];
const JREST={cone:0.62,duck:0.5,can:0.4,clock:0.35,boot:0.3,fish:0.3,toaster:0.25,toaster0:0.25,tv:0.25,gnome:0.3,teapot:0.3,toast:0.35};
// a slice done far past golden: a crust, a crumb full of holes, and a face burnt into it that has just understood everything (or, once it lands, nothing)
function toastFace(b,v,alive){const p=new Path2D();p.moveTo(-9.5,11);p.lineTo(-9.5,-3.5);p.bezierCurveTo(-14,-13,-3.5,-15,0,-11);p.bezierCurveTo(3.5,-15,14,-13,9.5,-3.5);p.lineTo(9.5,11);p.quadraticCurveTo(0,12.6,-9.5,11);p.closePath();
  pRich(b,p,v%2?'#7a4422':'#8f5228',1,{y0:-14,y1:12,d:1.4,lw:1.8});const q=new Path2D();q.moveTo(-7,8.8);q.lineTo(-7,-3.4);q.bezierCurveTo(-10,-9.6,-2.6,-11.4,0,-8.2);q.bezierCurveTo(2.6,-11.4,10,-9.6,7,-3.4);q.lineTo(7,8.8);q.closePath();
  const g=b.createRadialGradient(0,-1,2,0,0,13);g.addColorStop(0,'#eab469');g.addColorStop(0.62,'#cf8b42');g.addColorStop(1,'#8a4c22');b.fillStyle=g;b.fill(q);const R=dRng(41+v*17);b.save();b.clip(q);
  for(let i=0;i<16;i++){b.fillStyle=i%3?'rgba(90,44,18,0.5)':'rgba(255,226,160,0.5)';b.beginPath();b.ellipse(dR(R,-7,7),dR(R,-9,8),dR(R,0.3,0.8),dR(R,0.25,0.5),R()*3,0,TAU);b.fill();}
  b.fillStyle='rgba(50,20,10,0.55)';b.beginPath();b.ellipse(v%2?7:-7,8,5,3.4,0,0,TAU);b.fill();b.restore();
  b.lineCap='round';const ink='#2a1008';if(alive){for(const s of [-1,1]){pRich(b,dEll(s*3.5,-3.6,2.7,3.2),'#fff6e0',1,{d:0.4,lw:1});b.fillStyle=ink;b.beginPath();b.arc(s*3.5+0.3,-3.9,0.85,0,TAU);b.fill();b.strokeStyle='#d0402a';b.lineWidth=0.4;b.beginPath();b.moveTo(s*5.8,-3);b.lineTo(s*4.7,-3.4);b.stroke();}
    b.fillStyle=ink;b.beginPath();b.ellipse(0,4.4,3,3.9,0,0,TAU);b.fill();b.fillStyle='#fff6e0';b.beginPath();b.roundRect(-1.9,1.1,1.7,1.4,0.4);b.roundRect(0.3,1.1,1.6,1.8,0.4);b.fill();b.fillStyle='#e0567a';b.beginPath();b.ellipse(0.2,7,1.8,1.1,0,0,TAU);b.fill();}
  else{b.strokeStyle=ink;b.lineWidth=1.5;for(const s of [-1,1]){b.beginPath();b.moveTo(s*3.5-1.7,-5.2);b.lineTo(s*3.5+1.7,-1.8);b.moveTo(s*3.5+1.7,-5.2);b.lineTo(s*3.5-1.7,-1.8);b.stroke();}b.lineWidth=1.3;b.beginPath();b.moveTo(-3.6,4.6);b.quadraticCurveTo(-1.6,3.2,0,4.4);b.quadraticCurveTo(1.8,5.6,3.6,4);b.stroke();pRich(b,new Path2D('M0.6 4.8 q0.3 4.4 2 4.2 q1.7 -0.4 0.9 -4.6 z'),'#e0567a',1,{d:0.3,lw:0.9});}}
// every falling thing comes in JVAR looks (colours, patterns, little extras), picked when it drops
const JVAR=6;
const JDRAW={toasty(b,P,R,v){toastFace(b,v,1);},toastx(b,P,R,v){toastFace(b,v,0);}}; // the rest are in esya.js
// the poses a thing can come to rest in (it settles into whichever is nearest to how it landed)
const JPOSE={toaster:[0,Math.PI/2,-Math.PI/2,Math.PI],toaster0:[0,Math.PI/2,-Math.PI/2,Math.PI],duck:[0,0.45,-0.45,Math.PI],fish:[0,Math.PI],toast:[0,Math.PI/2,-Math.PI/2,Math.PI],
  clock:[0,0.3,-0.3,Math.PI/2,-Math.PI/2],boot:[0,Math.PI/2,-Math.PI/2,Math.PI],can:[0,Math.PI/2,-Math.PI/2],cone:[0,Math.PI/2,-Math.PI/2],tv:[0,Math.PI/2,-Math.PI/2,Math.PI],
  gnome:[0,Math.PI/2,-Math.PI/2],teapot:[0,0.35,-0.35,Math.PI/2,-Math.PI/2]};
const jWrap=a=>((a+Math.PI)%TAU+TAU)%TAU-Math.PI;
function jRest(j){const A=JPOSE[j.kind]||[0];let best=0,bd=9;for(const p of A){const d=Math.abs(jWrap(j.rot-p));if(d<bd){bd=d;best=p;}}return best+rand(-0.07,0.07);}
// m: extra resolution for places that show it larger than life
function junkSprite(kind,v,m=1){v=v||0;const k=AS()*0.86,key=kind+':'+v+':'+k.toFixed(2)+DPR+DW.seed+':'+m;if(WJUNK.spr[key])return WJUNK.spr[key];const D=dimNow(),[c,b]=wCanvas(44*k*m,44*k*m);DC=D;b.scale(m,m);b.translate(22*k,22*k);b.scale(k,k);let n=0;for(const ch of kind.replace('toaster0','toaster'))n=(n*31+ch.charCodeAt(0))%99991;JDRAW[kind](b,D.P,dRng(n+v*7919+13),v);return WJUNK.spr[key]={c,k};}
function junkDrop(x,y,o){o=o||{};const kind=o.kind||junkPick(),fy=afy(),{px,py}=playerPos();let gy=o.gy;
  if(gy==null){for(let i=0;i<8;i++){gy=rand(fy+30,H-110);if(!(Math.abs(x-px)<W*0.15&&gy>py-140))break;}}
  if(WJUNK.list.length>=8)WJUNK.list.shift();const j={kind,v:o.v??Math.floor(Math.random()*JVAR),fl:Math.random()<0.5?-1:1,x,gy,z:Math.max(0,gy-y),vx:o.vx??rand(-90,90),vgy:0,vz:o.vz??rand(40,200),rot:rand(-Math.PI,Math.PI),vr:rand(-11,11),t:0,life:o.life??rand(11,15),landed:0,r:8.6*AS(),fx:0};
  WJUNK.list.push(j);return j;}
function junkLand(j){if(j.hurl&&JFRAG[j.kind]&&j.x>0&&j.x<W){junkBreak(j,Math.sign(j.vx)||1,0.7);return;}const g=G,k=AS();j.landed++;
  if(j.landed===1){if(j.kind==='toaster'){j.cook=0;j.done=rand(5,10);j.life=j.t+j.done+6;}if(j.kind==='toasty'){j.kind='toastx';j.flat=0.3;SFX.toastDie(j.x);}
    const F=JFUSS[j.kind];if(F){if(F[0])j.fx=j.fx0=F[0];if(F[1])j.flop=F[1];}
    if(j.kind==='piggy'&&g){for(let i=0;i<9;i++)g.parts.push({x:j.x,y:j.gy-8*k,vx:rand(-120,120)*k,vy:-rand(120,260)*k,life:0.7,max:0.7,color:i%3?'#ffd24a':'#fff2a0',kind:'dot',rot:0,vr:0,size:rand(2,3.4)*k});}
    if(j.kind==='book'&&g)for(let i=0;i<8;i++)g.parts.push({x:j.x+rand(-8,8)*k,y:j.gy-10*k,vx:rand(-40,40),vy:-rand(40,130)*k,life:0.8,max:0.8,color:i%2?'#c08cff':'#8ee04a',kind:'star',rot:0,vr:3,size:rand(3,5)*k});}
  const imp=Math.min(1,Math.abs(j.vz)/400);if(imp>0.25){for(let i=0;i<4;i++){const a=Math.PI+rand(0.1,0.9)*(i%2?1:-1)*Math.PI*0.5;if(g)g.parts.push({x:j.x+rand(-6,6),y:j.gy,vx:Math.cos(a)*rand(30,80)*k,vy:-rand(20,60)*k,life:0.5,max:0.5,color:dA(dimNow().P.g0,0.8),kind:'smoke',rot:0,vr:0,size:rand(3,6)*k});}}}
// it lies there ticking and smoking for five to ten seconds, shaking harder and harder, then fires its bread out along whichever way it is pointing;
// lying on its head it takes off instead. The slices are awake while they fly and are not when they land.
function toasterCook(j,dt){const g=G,k=AS();j.cook+=dt;const u=j.cook/j.done,left=j.done-j.cook;j.tk=(j.tk||0)-dt;if(j.tk<=0){j.tk=left<1.2?0.07:0.42-0.2*u;SFX.toastTick(j.x,u);}
  if(g&&Math.random()<dt*(1+9*u))g.parts.push({x:j.x+rand(-7,7)*k,y:j.gy-j.z-18*k,vx:rand(-10,10),vy:-rand(25,60)*k,life:0.9,max:0.9,color:u>0.7?'rgba(70,58,74,0.55)':'rgba(230,226,240,0.4)',kind:'smoke',rot:0,vr:0,size:rand(3,6)*k});
  if(left<1.2&&j.z<=0)j.rot+=Math.sin(j.cook*90)*0.03;
  if(left>0)return;j.cook=null;j.kind='toaster0';j.kick=0.35;const ux=Math.sin(j.rot),uy=-Math.cos(j.rot),dn=uy>0.5;SFX.toastPop(j.x);
  for(const sd of [-1,1]){const q=junkDrop(clamp(j.x+ux*12*k-uy*sd*6*k,30,W-30),j.gy-j.z-14*k,{kind:'toasty',v:sd>0?1:0,gy:j.gy+rand(2,9)*sd,vx:ux*rand(230,300)+sd*rand(45,90)*(dn?2.4:1),vz:dn?rand(200,260):Math.max(210,-uy*rand(430,520)),life:9});q.rot=j.rot+sd*0.2;q.vr=sd*rand(3,7);}
  if(dn||Math.abs(ux)>0.6){j.z=1;j.vz=dn?rand(420,480):170;j.vx=-ux*170+rand(-30,30);j.vr=rand(5,8)*(Math.random()<0.5?-1:1);j.rest=null;}
  if(g){g.rings.push(ring(j.x+ux*14*k,j.gy-j.z-14*k+uy*6*k,34*k,'#ffb25a',0.3,4));for(let i=0;i<12;i++){const a=Math.atan2(uy,ux)+rand(-0.6,0.6),v=rand(90,260)*k;g.parts.push({x:j.x,y:j.gy-12*k,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:0.55,max:0.55,color:i%3?'#5a3a2a':'#ffb25a',kind:'dot',rot:0,vr:0,size:rand(1.5,3)});}}}
function junkStep(dt){dt=Math.min(dt,0.05);const grav=AG()*0.9,g=G;
  for(const j of WJUNK.list){j.t+=dt;if(j.abd||junkHarm(j,dt)){continue;}
    if(j.z>0||j.vz>0){j.vz-=grav*dt;j.z+=j.vz*dt;j.rot+=j.vr*dt;
      // falling onto a standing thing: bounce off its top, or brush through a plant
      const p=propAt(j.x,j.gy,j.r);if(p&&j.vz<0&&j.z<p.h&&j.z>p.h*0.45){if(p.soft){propPoke(p,j.vx+rand(-80,80),0);j.vz*=0.7;j.vx*=0.85;}else{j.z=p.h;j.vz=Math.abs(j.vz)*0.45+60;j.vx+=(Math.sign(j.x-p.x)||1)*rand(70,120);j.vr+=rand(-6,6);p.qv+=Math.min(1.2,Math.abs(j.vz)/300);}}
      if(j.z<=0){j.z=0;if(Math.abs(j.vz)>90){j.vz=-j.vz*(JREST[j.kind]||0.3);j.vr*=0.6;junkLand(j);}else{j.vz=0;if(!j.landed)junkLand(j);}}}
    else{j.vx*=Math.pow(0.08,dt);if(j.rest==null)j.rest=jRest(j);j.rot+=jWrap(j.rest-j.rot)*Math.min(1,dt*8);}
    j.x+=j.vx*dt;j.gy+=j.vgy*dt;j.vgy*=Math.pow(0.1,dt);
    // rolling into a solid thing: knock back off it
    if(j.z<4){const p=propAt(j.x,j.gy,j.r*0.6);if(p&&!p.soft){const sd=Math.sign(j.x-p.x)||1;j.x=p.x+sd*(p.rx+j.r*0.6+1);j.vx=sd*Math.abs(j.vx)*0.5;p.qv+=Math.min(0.6,Math.abs(j.vx)/400);}else if(p&&p.soft)propPoke(p,j.vx,0);}
    if(j.x<-40||j.x>W+40)j.t=j.life;
    // monsters on foot kick it along
    if(g&&j.z<6)for(const e of g.enemies){if(e.dead||e.mk==='fly'||e.spell)continue;const fy=e.y+e.r*0.95;if(Math.abs(e.x-j.x)<e.r*0.7+j.r&&Math.abs(fy-j.gy)<16){const sd=Math.sign(j.x-e.x)||1;j.vx=sd*rand(160,260);j.vz=rand(150,240);j.vgy=rand(-30,30);j.vr=sd*rand(6,12);j.rest=null;break;}}
    if(j.fx>0)j.fx-=dt;if(j.flat>0)j.flat-=dt;if(j.cook!=null)toasterCook(j,dt);
    if(j.flop!=null&&j.z===0){j.flop-=dt;if(j.flop<=0&&j.t<j.life-2){j.flop=rand(0.6,1.3);j.vz=rand(110,170);j.vr=rand(-9,9);j.vx=rand(-40,40);j.rest=null;}}}
  WJUNK.list=WJUNK.list.filter(j=>j.t<j.life&&!j.gone);}
function junkDraw(c,j,t){/*art: esya.js*/if(j.abd&&!j.abdDraw)return;const S=junkSprite(j.kind,j.v),k=S.k,P=dimNow().P,end=j.life-j.t,a=end<0.6?end/0.6:1,sc=(end<0.6?0.4+0.6*a:1)*(j.abd?j.abd.sc:1);if(sc<=0.02)return;if(j.lift){liftDraw(c,j.lift,()=>{c.scale(j.fl||1,1);c.drawImage(S.c,-22*k,-22*k,44*k,44*k);});return;}
  if(!j.abd){const sh=Math.max(0.25,1-j.z/260);c.fillStyle=dA(P.s0,0.32*sh*a);c.beginPath();c.ellipse(j.x,j.gy+2,j.r*1.1*sh,j.r*0.32*sh,0,0,TAU);c.fill();}
  const y=j.abd?j.abd.y:j.gy-j.z-j.r*1.12;let sx=1,sy=1,ox=0;
  if(j.z<1&&j.fx>0){const u=j.fx/(j.fx0||1);if(j.kind==='clock'||j.kind==='pad')ox=Math.sin(t*70)*1.6;else if(j.kind==='phone')ox=(j.fx%0.9)>0.35?Math.sin(t*80)*1.6:0;else if(j.kind==='duck'||j.kind==='burger'||j.kind==='keycap'||j.kind==='plunger'||j.kind==='piggy'){const q=u*Math.cos((1-u)*9);sy=1-0.26*q;sx=1+0.2*q;}}
  if(j.flat>0&&j.z<1){const u=j.flat/0.3;sy=1-0.4*u;sx=1+0.3*u;}if(j.kick>0){j.kick-=1/60;ox+=Math.sin(j.kick*60)*3*j.kick;}
  c.save();c.globalAlpha=a;c.translate(j.x+ox,y);c.rotate(j.rot);c.scale(sx*sc*(j.fl||1),sy*sc);c.drawImage(S.c,-22*k,-22*k,44*k,44*k);if(j.burn!=null){c.globalAlpha=a*Math.min(1,j.burn/0.7);c.drawImage(junkChar(S),-22*k,-22*k,44*k,44*k);c.globalAlpha=a;}
  if(j.cook!=null){const u=j.cook/j.done,q=0.35+0.65*u,f=0.85+0.15*Math.sin(t*(9+30*u));c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a*q*f;c.drawImage(glowSpr('#ff6a1a'),-15*k,-25*k,28*k,26*k);c.restore();}
  if(j.fx>0&&j.z<1){c.strokeStyle=P.ink;c.lineWidth=1.6;c.lineCap='round';
    if(j.kind==='clock'||j.kind==='phone'&&(j.fx%0.9)>0.35){for(const sd of [-1,1])for(let q=0;q<3;q++){const a2=-Math.PI/2+sd*(0.5+q*0.35),r1=16*k,r2=22*k;c.beginPath();c.moveTo(Math.cos(a2)*r1,Math.sin(a2)*r1);c.lineTo(Math.cos(a2)*r2,Math.sin(a2)*r2);c.stroke();}}
    if(j.kind==='duck'){c.font='400 '+Math.round(11*k)+'px '+FONT_T;c.fillStyle='#ffffff';c.fillText('♪',10*k,-14*k);}}
  c.restore();if(j.burn!=null)toonFire(c,j.x,y+j.r*0.9,j.r*3.2,t,j.v*1.7,Math.min(1,j.burn*5)*a);
  if(j.fx>0&&j.z<1&&(j.kind==='can'||j.kind==='teapot')&&G&&Math.random()<0.5)G.parts.push({x:j.x+(j.kind==='teapot'?-16*k:0),y:y-12*k,vx:rand(-20,20),vy:-rand(60,120),life:0.6,max:0.6,color:j.kind==='can'?'#ffffff':'rgba(240,240,255,0.7)',kind:j.kind==='can'?'dot':'smoke',rot:0,vr:0,size:rand(2,4)});}

/* ---------- small creatures that live here: they hop or skitter across the ground, hide behind things, and run when a monster comes close ---------- */
const WCRIT={list:[]};
function critNew(kind){const P=dimNow().P,d=Math.random()<0.5?1:-1,k=AS();if(WCRIT.list.length>=3)return;
  const v=crPick(kind);if(v==='bomb')boomArt();WCRIT.list.push({kind,v,d,x:d>0?-20:W+20,gy:rand(afy()+34,H-150),z:0,vz:0,vx:0,t:0,idle:rand(0.3,1),col:dPick(Math.random,[P.a1,P.a2,dMix(P.a1,'#ffffff',0.3)]),k:k*rand(1.35,1.7),blink:rand(1,4),fear:0,look:0,ph:rand(0,TAU)});}
function critStep(dt){dt=Math.min(dt,0.05);if(WCRIT.list.some(c=>c.gone))WCRIT.list=WCRIT.list.filter(c=>!c.gone);const g=G,grav=AG()*0.8;
  for(const c of WCRIT.list){c.t+=dt;c.blink-=dt;if(c.ab||critHarm(c,dt,grav))continue;
    // thrown by the gravity wave: tumbling off the screen, bouncing if it lands first
    if(c.fly){const F=c.fly;F.vz-=grav*dt;c.z=Math.max(0,c.z+F.vz*dt);c.x+=F.vx*dt;F.rot+=F.vr*dt;if(c.z<=0&&F.vz<0){F.vz=Math.abs(F.vz)>150?-F.vz*0.45:0;F.vx*=0.8;}if(c.x<-50||c.x>W+50)c.gone=1;continue;}if(c.blink<0)c.blink=rand(2,5);let near=null;
    if(g)for(const e of g.enemies){if(e.dead||e.spell)continue;if(Math.hypot(e.x-c.x,(e.y+e.r)-c.gy)<120){near=e;break;}}
    if(c.v==='bomb'&&bombPrank(c,dt,near))continue;if(near){c.fear=1;c.d=Math.sign(c.x-near.x)||c.d;}else c.fear=Math.max(0,c.fear-dt*0.5);
    if(c.kind==='hopper'){if(c.z>0||c.vz>0){c.vz-=grav*dt;c.z+=c.vz*dt;c.x+=c.vx*dt;if(c.z<=0){c.z=0;c.vz=0;c.land=0.18;c.idle=c.fear?rand(0.05,0.15):rand(0.4,1.4);}}
      else{c.land=Math.max(0,(c.land||0)-dt);c.idle-=dt;if(c.idle<=0){const ahead=propAt(c.x+c.d*40,c.gy,8),hi=ahead&&!ahead.soft?ahead.h+20:0;c.vz=Math.sqrt(2*grav*(Math.max(26,hi)*c.k))*(c.fear?1.15:1);c.vx=c.d*rand(70,110)*c.k*(c.fear?1.8:1);}}}
    else{const sp=(c.fear?150:c.idle>0?0:55)*c.k;c.idle-=dt;if(c.idle<-rand(1.2,2.6)&&!c.fear)c.idle=rand(0.6,1.6);
      const nx=c.x+c.d*sp*dt,p=propAt(nx,c.gy,10);if(p&&!p.soft){c.gy+=(c.gy<p.y?-1:1)*sp*dt;}else c.x=nx;c.look+=dt;}
  }
  boomStep(dt);WCRIT.list=WCRIT.list.filter(c=>!c.gone&&c.x>-60&&c.x<W+60&&c.t<40);}
function critShadow(cx,x,y,r,a){const g=cx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,dA('#24104a',0.42*a));g.addColorStop(0.6,dA('#24104a',0.2*a));g.addColorStop(1,dA('#24104a',0));
  cx.save();cx.translate(x,y);cx.scale(1,0.28);cx.translate(-x,-y);cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill();cx.restore();}
function critLeg(cx,pts,col,w){// a jointed leg: ink, shadow, base, highlight, with a ball at each joint
  const run=()=>{cx.beginPath();cx.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)cx.lineTo(pts[i][0],pts[i][1]);};
  cx.lineCap='round';cx.lineJoin='round';run();cx.strokeStyle='#1a0a22';cx.lineWidth=w+1.8;cx.stroke();run();cx.strokeStyle=dMix(col,'#3a1670',0.42);cx.lineWidth=w;cx.stroke();
  cx.save();cx.translate(-0.4,-0.5);run();cx.strokeStyle=col;cx.lineWidth=w*0.6;cx.stroke();run();cx.strokeStyle=dA(dMix(col,'#fff0a0',0.5),0.8);cx.lineWidth=w*0.22;cx.stroke();cx.restore();
  for(let i=1;i<pts.length-1;i++){const [jx,jy]=pts[i];cx.fillStyle='#1a0a22';cx.beginPath();cx.arc(jx+0.3,jy+0.4,w*0.75,0,TAU);cx.fill();cx.fillStyle=col;cx.beginPath();cx.arc(jx,jy,w*0.62,0,TAU);cx.fill();cx.fillStyle=dA('#fff0a0',0.6);cx.beginPath();cx.arc(jx-w*0.2,jy-w*0.25,w*0.22,0,TAU);cx.fill();}}
function critDraw(cx,c,t){if(critFx(cx,c,t))return;if(c.fly){const y=c.gy-c.z-10*c.k;cx.save();cx.translate(c.x,y);cx.rotate(c.fly.rot);cx.translate(-c.x,-y);const f=c.fly;c.fly=null;try{critDraw(cx,c,t);}finally{c.fly=f;cx.restore();}return;}
  const P=dimNow().P,k=c.k,x=c.x,y=c.gy-c.z,sh=Math.max(0.3,1-c.z/120);critShadow(cx,x,c.gy+1,(c.kind==='hopper'?12:13)*k*sh,sh);
  cx.save();cx.translate(x,y);cx.scale(c.d*k,k);cx.lineJoin='round';cx.lineCap='round';crvDraw(cx,c,t,P);cx.restore();critOver(cx,c,t);}

/* ---------- the saucer: a lens of dented metal, chasing rim lights, a glass dome with a three-eyed pilot who waves ---------- */
function drawSaucer(c,x,y,s,t,o){o=o||{};const P=dimNow().P,hull='#d4dbea',rim='#7a86a8',und='#4a5068',lights=[P.a1,P.gl,P.a2,'#ffffff'];c.save();c.translate(x,y);c.rotate(o.tilt||0);c.scale(s,s);c.lineJoin='round';c.lineCap='round';
  // glow under it
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.55+0.2*Math.sin(t*6);c.drawImage(glowSpr(P.gl),-30,-4,60,40);c.restore();
  // the dome first (it sits in a ring behind the hull's front)
  c.fillStyle='rgba(170,240,255,0.35)';c.beginPath();c.ellipse(0,-10,17,17,0,Math.PI,TAU);c.fill();
  {// the pilot: lilac, three eyes, antenna, one hand on the stick and one waving
    const wv=o.wave?Math.sin(t*12)*0.6:0.1;c.fillStyle='#c8a8f0';c.strokeStyle=MS_INK;c.lineWidth=1.2;c.beginPath();c.ellipse(0,-14,7,8,0,0,TAU);c.fill();c.stroke();
    c.beginPath();c.moveTo(2,-21);c.quadraticCurveTo(5,-27,3,-29);c.stroke();c.fillStyle=P.gl;c.beginPath();c.arc(3,-29.5,1.6,0,TAU);c.fill();c.stroke();
    for(const [ex,ey,r] of [[-3,-15,2],[3,-15,2],[0,-19,1.6]]){c.fillStyle='#ffffff';c.beginPath();c.arc(ex,ey,r,0,TAU);c.fill();c.stroke();c.fillStyle=MS_INK;c.beginPath();c.arc(ex+(o.lx||0)*0.6,ey+0.3,r*0.45,0,TAU);c.fill();}
    c.beginPath();c.moveTo(-2.4,-10.5);c.quadraticCurveTo(0,-8.6,2.4,-10.5);c.stroke();
    c.save();c.translate(-7,-11);c.rotate(-1.2+wv);c.fillStyle='#c8a8f0';c.beginPath();c.ellipse(0,-4,1.8,4.6,0,0,TAU);c.fill();c.stroke();c.restore();}
  c.fillStyle='rgba(200,250,255,0.25)';c.beginPath();c.ellipse(0,-10,17,17,0,Math.PI,TAU);c.fill();c.lineWidth=1.6;c.strokeStyle=MS_INK;c.stroke();
  c.strokeStyle='rgba(255,255,255,0.8)';c.lineWidth=1.6;c.beginPath();c.arc(0,-10,13,Math.PI*1.15,Math.PI*1.45);c.stroke();c.beginPath();c.arc(0,-10,13,Math.PI*1.55,Math.PI*1.62);c.stroke();
  // the underside dish and its emitter
  c.fillStyle=und;c.beginPath();c.ellipse(0,3,26,9,0,0,Math.PI);c.fill();c.lineWidth=1.6;c.strokeStyle=MS_INK;c.stroke();
  c.fillStyle=dMix(P.gl,'#ffffff',0.4);c.beginPath();c.ellipse(0,8,8,2.6,0,0,TAU);c.fill();c.stroke();
  // the hull: a wide lens, lit from above, with a darker band and a dent
  c.beginPath();c.ellipse(0,-2,40,10,0,0,TAU);const hg=c.createLinearGradient(0,-12,0,8);hg.addColorStop(0,'#ffffff');hg.addColorStop(0.35,hull);hg.addColorStop(1,'#8a94b0');c.fillStyle=hg;c.fill();c.lineWidth=1.8;c.strokeStyle=MS_INK;c.stroke();
  c.fillStyle=rim;c.beginPath();c.ellipse(0,1,40,5,0,0,Math.PI);c.ellipse(0,-1,38,4,0,Math.PI,0,true);c.closePath();c.fill();c.lineWidth=1.2;c.stroke();
  c.strokeStyle=dA(MS_INK,0.5);c.lineWidth=1;c.beginPath();c.moveTo(18,-8);c.quadraticCurveTo(22,-6,20,-3);c.stroke();
  for(let k=0;k<5;k++)for(const sd of [-1,1]){c.fillStyle='rgba(30,20,50,0.35)';c.beginPath();c.arc(sd*(10+k*5.6),-5+Math.abs(k)*0.2,0.7,0,TAU);c.fill();}
  // rim lights chase round
  for(let k=0;k<9;k++){const u=(k/8-0.5)*2,lx=u*34,ly=2+Math.sqrt(Math.max(0,1-u*u))*2.4,on=(Math.floor(t*10)+k)%4,col=lights[on];c.fillStyle=col;c.beginPath();c.arc(lx,ly,2.1,0,TAU);c.fill();c.lineWidth=0.8;c.strokeStyle=MS_INK;c.stroke();
    if(on===1){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.6;c.drawImage(glowSpr(col),lx-6,ly-6,12,12);c.restore();}}
  c.restore();}
// the tractor beam: a wide bell of light with a hot core, drifting light shafts, rings sliding down, motes floating up
// and a bright pool where it meets the ground. o.w0/o.w1: half-widths at the top and the bottom (in units of s).
function drawBeam(c,x,y0,x1,y1,s,t,a,P,o){o=o||{};if(a<=0.01)return;const w0=(o.w0||12)*s,w1=(o.w1||64)*s,col=o.col||P.gl,hot=dMix(col,'#fff6d0',0.6),pink=dMix(col,'#ff7ad9',0.5),L=y1-y0;
  const cone=f=>{const p=new Path2D(),a0=w0*f,a1=w1*f;p.moveTo(x-a0,y0);p.lineTo(x1-a1,y1);p.ellipse(x1,y1,a1,a1*0.24,0,Math.PI,0,true);p.lineTo(x+a0,y0);p.closePath();return p;};
  const vg=(st)=>{const g=c.createLinearGradient(0,y0,0,y1+w1*0.24);for(const [k,cc,al] of st)g.addColorStop(k,dA(cc,al));return g;};
  const at=(u,f)=>[x+(x1-x)*u+(w0+(w1-w0)*u)*f,y0+L*u];
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a;
  const outer=cone(1.4),body=cone(1),core=cone(0.42);
  c.fillStyle=vg([[0,col,0.22],[0.5,col,0.12],[1,pink,0.04]]);c.fill(outer);
  c.fillStyle=vg([[0,hot,0.6],[0.35,col,0.34],[0.8,pink,0.2],[1,pink,0.1]]);c.fill(body);
  c.fillStyle=vg([[0,'#ffffff',0.55],[0.6,hot,0.16],[1,hot,0]]);c.fill(core);
  c.save();c.clip(body);
  // light shafts that drift and flicker
  for(let k=0;k<7;k++){const f=Math.sin(t*0.45+k*1.73)*0.85,wd=0.04+0.03*((k*7)%3),fl=0.5+0.5*Math.sin(t*(2.3+k*0.4)+k);
    const [ax,ay]=at(0,f-wd),[bx,by]=at(0,f+wd),[cx2,cy2]=at(1.05,f+wd*1.6),[dx,dy]=at(1.05,f-wd*1.6);
    const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,dA('#ffffff',0.28*fl));g.addColorStop(1,dA(hot,0));c.fillStyle=g;c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.lineTo(cx2,cy2);c.lineTo(dx,dy);c.closePath();c.fill();}
  // rings sliding down the beam
  for(let k=0;k<6;k++){const u=(t*0.55+k/6)%1,[rx,ry]=at(u,0),ww=w0+(w1-w0)*u,al=Math.sin(u*Math.PI);
    c.lineWidth=5*s;c.strokeStyle=dA(col,0.22*al);c.beginPath();c.ellipse(rx,ry,ww*0.96,ww*0.22,0,0,TAU);c.stroke();
    c.lineWidth=1.6*s;c.strokeStyle=dA('#ffffff',0.55*al);c.beginPath();c.ellipse(rx,ry,ww*0.96,ww*0.22,0,0,TAU);c.stroke();}
  // motes floating up
  for(let k=0;k<22;k++){const u=1-((t*(0.18+(k%5)*0.04)+k*0.161)%1),f=Math.sin(k*2.7+t*(0.8+k%3*0.3))*0.8,[mx,my]=at(u,f),al=Math.min(1,u*4)*Math.min(1,(1-u)*5);
    if(k%4===0)pSparkle(c,mx,my,(3+k%3)*s*(0.6+0.4*Math.sin(t*6+k)),dA('#ffffff',0.9*al));
    else{c.fillStyle=dA(k%3?hot:pink,0.85*al);c.beginPath();c.arc(mx,my,(0.9+(k%3)*0.6)*s,0,TAU);c.fill();}}
  c.restore();
  // bright edges
  for(const sd of [-1,1]){const [ex,ey]=at(1,sd),g=c.createLinearGradient(x,y0,ex,ey);g.addColorStop(0,dA('#ffffff',0.7));g.addColorStop(0.7,dA(col,0.25));g.addColorStop(1,dA(col,0));
    c.strokeStyle=g;c.lineWidth=1.8*s;c.lineCap='round';c.beginPath();c.moveTo(x+sd*w0,y0);c.lineTo(ex,ey);c.stroke();}
  // emitter flare and the pool on the ground
  c.drawImage(glowSpr(hot),x-w0*3,y0-w0*1.6,w0*6,w0*3.2);
  const pr=w1*1.3,pg=c.createRadialGradient(x1,y1,0,x1,y1,pr);pg.addColorStop(0,dA('#ffffff',0.55));pg.addColorStop(0.3,dA(hot,0.4));pg.addColorStop(0.7,dA(col,0.14));pg.addColorStop(1,dA(col,0));
  c.save();c.translate(x1,y1);c.scale(1,0.28);c.translate(-x1,-y1);c.fillStyle=pg;c.beginPath();c.arc(x1,y1,pr,0,TAU);c.fill();
  for(let k=0;k<2;k++){const v=(t*0.7+k*0.5)%1;c.strokeStyle=dA(hot,0.5*(1-v));c.lineWidth=3*s;c.beginPath();c.arc(x1,y1,w1*(0.5+v*0.8),0,TAU);c.stroke();}
  c.restore();c.restore();}

/* ---------- things that pass by: a scheduler per planet, each kind with its own timing ---------- */
const WAMB={key:'',ev:[],tm:{},left:{}};
// how likely each thing is to happen at all on a planet (the saucer is a rare treat), and how often at most
const DAMB_P={ufo:0.03,flock:0.35,whale:0.05,skyeye:0.04,star:0.3,satellite:0.15,balloon:0.1,drifter:0.2,peek:0.1,junk:0.3,hopper:0.4,skitter:0.35};
const DAMB_N={junk:2,hopper:2,skitter:2,star:2};
// what the saucer has taken this run: it may turn up with it a few planets later
const WMEM={run:null,list:[]};
function wmem(){if(WMEM.run!==G){WMEM.run=G;WMEM.list=[];}return WMEM.list;}
const DAMB_T={ufo:[18,36],flock:[12,24],junk:[8,16],whale:[30,55],skyeye:[30,60],star:[4,9],satellite:[20,40],balloon:[18,34],drifter:[14,26],peek:[16,30],hopper:[10,20],skitter:[12,22]};
// the world's own clock: it stops while time is locked (skill 1)
const WTIME={ft:0};function wTime(t){if(G&&G.freeze>0)return WTIME.ft;WTIME.ft=t;return t;}
function worldAmbient(t,dt){if(G&&G.freeze>0){t=wTime(t);dt=0;}const D=dimNow(),key=D.seed+':'+W,live=G&&G.state==='play'&&!bgTrans;
  if(WAMB.key!==key){WAMB.key=key;WAMB.ev=[];WAMB.tm={};WAMB.left={};WJUNK.list=[];WCRIT.list=[];
    const kinds=new Set(D.amb);kinds.add('ufo');{const seen=memGet('typist_gecen'),L=GCK.filter(n=>!seen.includes(n));for(let q=0;q<4&&L.length;q++)kinds.add(L.splice(Math.floor(Math.random()*L.length),1)[0]);}const pn=G?planetNo(G):1,story=wmem().some(m=>pn>=m.p+2);
    for(const n of kinds){const pr=n==='ufo'&&story?0.3:(DAMB_P[n]??0.15);if(Math.random()<pr){const [a,b]=DAMB_T[n]||[15,30];WAMB.tm[n]=rand(4,a+b);WAMB.left[n]=DAMB_N[n]||1;}}}
  if(live){const d=Math.min(dt,0.05);for(const n in WAMB.tm){if(!(WAMB.left[n]>0))continue;WAMB.tm[n]-=d;if(WAMB.tm[n]<=0){const [a,b]=DAMB_T[n]||[15,30];WAMB.tm[n]=rand(a,b)*2;if(WAMB.ev.length<1||n==='hopper'||n==='skitter'||n==='junk'){WAMB.left[n]--;wambStart(n);}}}}
  for(const e of WAMB.ev){e.t+=Math.min(dt,0.05);WX[e.n].draw(e,t,ctx,D.P,dt);}WAMB.ev=WAMB.ev.filter(e=>e.t<e.max);
  junkStep(dt);critStep(dt);}
function wambStart(n){if(n==='hopper'||n==='skitter'){critNew(n);return;}
  if(n==='junk'){const L=LAYOUT.por||[];if(!L.length)return;const p=L[Math.floor(Math.random()*L.length)];junkDrop(p.x+rand(-p.rx,p.rx)*0.4,p.cy);if(G)G.rings.push(ring(p.x,p.cy,p.rx*0.8,dimNow().P.gl,0.35,4));return;}
  if(WAMB.ev.some(e=>e.n===n))return;if(GCK.includes(n))memPut('typist_gecen',n,Math.min(12,GCK.length>>1));const e=Object.assign({n,t:0},WX[n].mk());WAMB.ev.push(e);}
/* ---------- the flock: plump puff-birds with glassy veined wings (or puff-fish under water) ---------- */
function flockTone(c,p,col,lw){// ink offset outline, purple shadow, base, warm highlight, cool rim
  c.save();c.translate(lw*0.45,lw*0.6);c.fillStyle='#1a0a22';c.fill(p);c.restore();
  c.save();c.fillStyle=dMix(dMix(col,'#3a1670',0.42),'#c8f6ff',0.35);c.fill(p);c.clip(p);
  c.save();c.translate(-0.9,-0.6);c.fillStyle=dMix(col,'#3a1670',0.42);c.fill(p);c.restore();
  c.save();c.translate(-2.4,-1.8);c.fillStyle=col;c.fill(p);c.restore();
  c.save();c.translate(-4.2,-3.6);c.globalAlpha=0.9;c.fillStyle=dMix(col,'#fff0a0',0.42);c.fill(p);c.restore();c.restore();
  c.lineWidth=lw*0.75;c.strokeStyle='#1a0a22';c.lineJoin='round';c.stroke(p);}
function flockWing(c,col,f,front){// a glassy membrane on three finger-bones; f = flap -1..1
  c.save();c.translate(-1,-3);c.rotate(-0.25-f*0.85);c.scale(1,front?1:0.85);
  const p=new Path2D();p.moveTo(0,0);p.bezierCurveTo(-4,-8,-12,-17,-20,-19);p.quadraticCurveTo(-19,-13,-22,-9);p.quadraticCurveTo(-17,-8,-17,-3);p.quadraticCurveTo(-11,-3,-9,1);p.quadraticCurveTo(-4,2,0,0);p.closePath();
  const g=c.createLinearGradient(0,0,-20,-18);g.addColorStop(0,dA(col,front?0.75:0.55));g.addColorStop(1,dA(dMix(col,'#ffffff',0.4),front?0.4:0.28));
  c.fillStyle=g;c.fill(p);c.save();c.clip(p);c.strokeStyle=dA('#1a0a22',0.45);c.lineWidth=0.7;
  for(const [vx,vy] of [[-20,-19],[-22,-9],[-17,-3]]){c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(vx*0.45,vy*0.7,vx,vy);c.stroke();}
  c.strokeStyle=dA('#c8f6ff',0.7);c.lineWidth=1.1;c.beginPath();c.moveTo(-1,-1);c.bezierCurveTo(-4,-8,-12,-16,-19,-18);c.stroke();c.restore();
  c.lineWidth=1.1;c.strokeStyle=dA('#1a0a22',front?0.9:0.6);c.stroke(p);c.restore();}
function flockBird(c,P,t,ph,i,hue){const f=Math.sin(ph),base=dMix(hue<0.5?P.a2:P.a1,'#ffffff',0.12),belly=dMix(base,'#fff0a0',0.55),wc=dMix(P.gl||P.a1,'#c8f6ff',0.3),beak=dMix('#ffb347',P.a1,0.2);
  c.lineCap='round';c.lineJoin='round';
  flockWing(c,dMix(wc,'#3a1670',0.25),f*0.8+0.2,false);
  // ribbon tail
  for(const k of [-1,1]){const sw=Math.sin(ph*0.6+k)*2;c.strokeStyle='#1a0a22';c.lineWidth=3.4;c.beginPath();c.moveTo(-8,1);c.quadraticCurveTo(-15,1+k*2+sw,-19,4+k*3+sw);c.stroke();c.strokeStyle=k<0?dMix(base,'#fff0a0',0.3):dMix(base,'#3a1670',0.3);c.lineWidth=1.8;c.stroke();
    c.fillStyle=belly;c.beginPath();c.arc(-19,4+k*3+sw,1.6,0,TAU);c.fill();c.lineWidth=0.8;c.strokeStyle='#1a0a22';c.stroke();}
  const body=new Path2D();body.moveTo(10,-2);body.bezierCurveTo(10,-10,-2,-12,-7,-6);body.bezierCurveTo(-11,-1,-9,7,-2,8);body.bezierCurveTo(6,9,11,5,10,-2);body.closePath();
  flockTone(c,body,base,1.8);
  c.save();c.clip(body);c.fillStyle=dA(belly,0.95);c.beginPath();c.ellipse(1.5,6,7,4.6,-0.2,0,TAU);c.fill();
  c.strokeStyle=dA('#3a1670',0.35);c.lineWidth=0.6;for(let k=0;k<7;k++){const xx=-6+k*2.3;c.beginPath();c.moveTo(xx,-8+Math.abs(k-3)*0.6);c.quadraticCurveTo(xx-1.4,-6,xx-2,-4.4);c.stroke();}
  c.restore();
  // head tuft
  for(let k=0;k<3;k++){const bx=2+k*1.6,sw=Math.sin(ph*0.7+k)*0.8;c.strokeStyle='#1a0a22';c.lineWidth=2.2;c.beginPath();c.moveTo(bx,-9);c.quadraticCurveTo(bx-2+sw,-14,bx-4+sw,-13);c.stroke();c.strokeStyle=dMix(base,'#fff0a0',0.35);c.lineWidth=1;c.stroke();}
  // beak
  const bk=new Path2D();bk.moveTo(9.4,-2.4);bk.quadraticCurveTo(14,-1.6,15.4,0.4);bk.quadraticCurveTo(12.5,1.6,9.4,1.4);bk.closePath();flockTone(c,bk,beak,1.2);
  c.strokeStyle=dA('#1a0a22',0.6);c.lineWidth=0.5;c.beginPath();c.moveTo(9.8,0);c.lineTo(13.8,0.2);c.stroke();
  // blush and eye
  c.fillStyle=dA('#ff7ad9',0.35);c.beginPath();c.ellipse(6.4,2.6,2,1.2,0,0,TAU);c.fill();
  msEye(c,4.6,-3.2,3.6,0.8,0.1,Math.max(0,Math.sin(t*0.9+i*2.3)-0.97)*30,{iris:dMix(P.a1,'#ffd34d',0.3),P:{b:base}});
  // feet tucked under
  c.strokeStyle='#1a0a22';c.lineWidth=1.1;for(const fx of [-1,1.5]){c.beginPath();c.moveTo(fx,7.6);c.lineTo(fx-1.2,9.6);c.moveTo(fx,7.6);c.lineTo(fx+0.6,9.8);c.stroke();}
  flockWing(c,wc,f,true);}
function flockFish(c,P,t,ph,i,hue){const f=Math.sin(ph*0.8),base=dMix(hue<0.5?P.a2:P.a1,'#ffffff',0.15),belly=dMix(base,'#fff0a0',0.55);c.lineCap='round';c.lineJoin='round';
  const tail=new Path2D();tail.moveTo(-7,0);tail.quadraticCurveTo(-13,-3+f*2,-17,-7+f*3);tail.quadraticCurveTo(-15,0,-17,7+f*3);tail.quadraticCurveTo(-13,3+f*2,-7,0);tail.closePath();
  c.save();c.fillStyle=dA(dMix(base,'#c8f6ff',0.3),0.7);c.fill(tail);c.strokeStyle=dA('#1a0a22',0.5);c.lineWidth=0.6;for(const k of [-5,0,5]){c.beginPath();c.moveTo(-8,0);c.lineTo(-16,k+f*3);c.stroke();}c.lineWidth=1.2;c.strokeStyle='#1a0a22';c.stroke(tail);c.restore();
  const body=new Path2D();body.ellipse(1,0,10,7.4,0,0,TAU);flockTone(c,body,base,1.8);
  c.save();c.clip(body);c.fillStyle=belly;c.beginPath();c.ellipse(2,5.4,8,3.6,0,0,TAU);c.fill();c.strokeStyle=dA('#3a1670',0.4);c.lineWidth=0.6;
  for(let k=0;k<5;k++){c.beginPath();c.arc(-4+k*2.6,-1,2.4,-1.2,1.2);c.stroke();}c.restore();
  c.save();c.translate(0,1);c.rotate(0.4+f*0.3);const fin=new Path2D();fin.moveTo(0,0);fin.quadraticCurveTo(-4,4,-7,3);fin.quadraticCurveTo(-4,1,0,0);c.fillStyle=dA(dMix(base,'#c8f6ff',0.4),0.8);c.fill(fin);c.strokeStyle='#1a0a22';c.lineWidth=0.9;c.stroke(fin);c.restore();
  c.fillStyle='#3a0d2a';c.beginPath();c.ellipse(10.4,1.6,1.4,1.1,0,0,TAU);c.fill();
  msEye(c,5.5,-1.6,3.4,0.8,0,0,{iris:dMix(P.a1,'#ffd34d',0.3),P:{b:base}});
  for(let k=0;k<3;k++){const u=((t*0.6+k*0.33+i*0.2)%1);c.strokeStyle=dA('#ffffff',0.6*(1-u));c.lineWidth=0.7;c.beginPath();c.arc(13+u*3,-4-u*12,1+u*1.4,0,TAU);c.stroke();}}
// the saucer back with what it took: tea with the teapot, a gnome riding on the dome, a passenger in the cockpit,
// the rest swinging from a little hook underneath
function ufoShow(c,m,x,y,s,t,u){c.save();
  if(m.kind==='teapot'){const S=junkSprite('teapot',m.v);c.drawImage(S.c,x+20*s-11*S.k,y-12*s-11*S.k,22*S.k,22*S.k);
    // a cup in the pilot's hand, lifted to sip now and then, and steam fogging the dome
    const sip=Math.max(0,Math.sin(t*1.3))**3,cx=x+7*s,cy=y-(11+sip*3)*s;c.fillStyle='#fbf8ee';c.strokeStyle='#1a0a22';c.lineWidth=1;c.beginPath();c.moveTo(cx-2.6*s,cy-2*s);c.lineTo(cx+2.6*s,cy-2*s);c.lineTo(cx+2*s,cy+1.8*s);c.lineTo(cx-2*s,cy+1.8*s);c.closePath();c.fill();c.stroke();
    c.beginPath();c.arc(cx+3*s,cy,1.2*s,-1.4,1.4);c.stroke();c.fillStyle='#b8703a';c.fillRect(cx-2.2*s,cy-2*s,4.4*s,0.9*s);
    for(let k=0;k<3;k++){const v=(t*0.5+k/3)%1;c.strokeStyle=dA('#ffffff',0.6*(1-v));c.lineWidth=1.2;c.beginPath();c.moveTo(cx+(k-1)*1.2*s,cy-2.5*s);c.quadraticCurveTo(cx+(k-1)*1.2*s+Math.sin(t*3+k)*2*s,cy-(2.5+v*5)*s,cx+(k-1)*s,cy-(2.5+v*10)*s);c.stroke();}
    c.fillStyle=dA('#ffffff',0.12+0.08*Math.sin(t));c.beginPath();c.ellipse(x,y-14*s,14*s,9*s,0,Math.PI,TAU);c.fill();}
  else if(m.kind==='gnome'||m.kind==='duck'){const S=junkSprite(m.kind,m.v),b=Math.sin(t*3)*0.8*s;c.drawImage(S.c,x-11*S.k*0.8,y-34*s-11*S.k*0.8+b,22*S.k*0.8,22*S.k*0.8);}
  else if(m.kind==='critter'){c.save();c.beginPath();c.ellipse(x,y-10*s,17*s,17*s,0,Math.PI,TAU);c.clip();critDraw(c,{kind:m.crit||'hopper',k:s*0.55,x:x-9*s,gy:y-6*s,z:0,d:1,blink:2,fear:0,idle:1,land:0,col:m.col||'#9be15d',vz:0,t:1},t);c.restore();}
  else{const S=junkSprite(m.kind,m.v),sw=Math.sin(t*1.8)*0.35,L=26*s,hx=x+Math.sin(sw)*L,hy=y+8*s+Math.cos(sw)*L;
    c.strokeStyle='#1a0a22';c.lineWidth=2.2;c.beginPath();c.moveTo(x,y+8*s);c.lineTo(hx,hy);c.stroke();c.strokeStyle='#c8ccd4';c.lineWidth=1;c.stroke();
    c.lineWidth=1.6;c.strokeStyle='#1a0a22';c.beginPath();c.arc(hx,hy+2*s,2*s,0,Math.PI);c.stroke();
    c.translate(hx,hy+3*s+8*S.k*0.8);c.rotate(-sw*0.6);c.drawImage(S.c,-11*S.k*0.8,-11*S.k*0.8,22*S.k*0.8,22*S.k*0.8);}
  c.restore();}
// the parts of the sewn-up cloud, in units of the eye's radius, painted once per visit: what is behind, the upper and lower half, the ends, one finger
function seBuild(e,P,r){const R=dRng(e.sd+11),K=Math.max(20,Math.ceil(r*Math.min(2,DPR))),mk=(w,h,f)=>{const v=document.createElement('canvas');v.width=Math.ceil(w*2*K);v.height=Math.ceil(h*2*K);const b=v.getContext('2d');b.scale(K,K);b.translate(w,h);b.lineCap=b.lineJoin='round';f(b);return {c:v,w,h};};
  const base=dMix(P.s1,'#8a7ab0',0.35),lt=dMix(base,'#fff2ea',0.72),md=dMix(base,'#ffffff',0.3),dk=dMix(base,'#1c0a34',0.5),ink=MS_INK,ed=x=>0.34*(1-(x/1.5)**2);
  const puff=(b,L)=>{b.fillStyle=ink;for(const [x,y,q] of L){b.beginPath();b.arc(x,y,q+0.045,0,TAU);b.fill();}
    for(const [x,y,q] of L){const g=b.createRadialGradient(x-q*0.35,y-q*0.5,q*0.05,x,y,q);g.addColorStop(0,lt);g.addColorStop(0.5,md);g.addColorStop(1,dMix(md,dk,0.62));b.fillStyle=g;b.beginPath();b.arc(x,y,q,0,TAU);b.fill();}
    for(const [x,y,q,s] of L)if(s){b.lineWidth=0.032;b.strokeStyle=dA(ink,0.55);b.beginPath();for(let i=0;i<=22;i++){const a=s*(i*0.36)+2.4,z=q*0.68*(1-i/26);b.lineTo(x+Math.cos(a)*z,y+Math.sin(a)*z);}b.stroke();b.lineWidth=0.028;b.strokeStyle='rgba(255,255,255,0.6)';b.beginPath();b.arc(x,y,q*0.84,3.5,4.7);b.stroke();}};
  const half=s=>{const L=[];for(let i=0;i<5;i++){const u=i/4*2-1;L.push([u*1.12,s*(1.16-0.36*u*u),0.42+R()*0.12,s<0&&i%2?1:0]);}for(let i=0;i<6;i++){const u=i/5*2-1;L.push([u*1.5,s*(0.78-0.22*u*u),0.38+R()*0.08,i%3===1?-1:0]);}for(let i=0;i<10;i++){const x=(i/9*2-1)*1.42;L.push([x,s*(ed(x)+0.24),0.24+R()*0.05,0]);}return L;};
  const gum=(b,s)=>{for(const [w,cl] of [[0.17,ink],[0.1,'#b8385e'],[0.035,'#ff9aac']]){b.lineWidth=w;b.strokeStyle=cl;b.beginPath();for(let i=0;i<=20;i++){const x=(i/10-1)*1.36;b.lineTo(x,s*(ed(x)+0.03+Math.sin(i*2.1)*0.012));}b.stroke();}};
  const nail=dMix(P.a1,'#2a0a2a',0.55);
  return {back:mk(1.7,1.1,b=>{b.fillStyle=ink;b.beginPath();b.ellipse(0,0,1.55,0.95,0,0,TAU);b.fill();}),
    up:mk(2.1,2.1,b=>{puff(b,half(-1));gum(b,-1);}),lo:mk(2.1,2.1,b=>{puff(b,half(1));gum(b,1);}),
    side:mk(2.9,1.1,b=>{for(const s of [-1,1])puff(b,[[s*2.34,0.1,0.36,0],[s*1.98,-0.42,0.42,s],[s*1.96,0.42,0.4,0],[s*1.58,0.3,0.32,0],[s*1.6,-0.24,0.36,-s]]);}),
    fing:mk(0.3,0.85,b=>{b.fillStyle='rgba(20,4,36,0.35)';b.beginPath();b.ellipse(0.05,-0.26,0.13,0.4,0,0,TAU);b.fill();b.scale(1/24,1/24);const bn='#f4e9cc';kS(b,[[-1.7,-9.6],[0,-10.4],[1.9,-9.6],[1.5,-12],[0.7,-16.6,1],[-0.9,-12.4]],nail,0.9);kS(b,[[-1.8,-5],[-1.2,-7.4],[-1.9,-10],[0,-11],[2,-10],[1.3,-7.4],[1.9,-5],[0,-4]],bn,0.95);kS(b,[[-2.5,4],[-1.5,0],[-2.4,-4],[-1.2,-5.8],[0,-5.1],[1.2,-5.8],[2.4,-4],[1.5,0],[2.5,4],[0,5]],bn,0.95);kL(b,[[-0.7,1.6],[-0.8,-2.4]],0.55,'rgba(255,255,255,0.85)');kL(b,[[1.1,-3.2],[0.4,-1.8],[1,-0.8]],0.4,'rgba(110,60,70,0.7)');}),
    skull:mk(1,1,b=>{b.scale(1/24,1/24);b.translate(0,1);rkSkull(b,17,{col:'#d8ecff',lw:1});}).c};}
const WX={
  ufo:{mk(){const d=Math.random()<0.5?1:-1,pn=G?planetNo(G):1,M=wmem(),mi=M.findIndex(m=>pn>=m.p+2);if(mi>=0){const show=M.splice(mi,1)[0];return {d,tg:null,show,hx:rand(W*0.3,W*0.7),hy:rand(H*0.14,H*0.22),max:6.8};}
    const tg=WJUNK.list.find(j=>j.z===0&&!j.abd)||WCRIT.list.find(c=>c.z===0)||null;return {d,tg,hx:tg?tg.x:rand(W*0.25,W*0.75),hy:rand(H*0.14,H*0.24),max:6.8};},
    draw(e,t,c,P){const s=AS()*1.05,u=e.t;let x,y,tilt=0;const xin=e.d>0?-80:W+80,xout=e.d>0?W+120:-120;
      if(u<1.6){const k=eOut(u/1.6);x=xin+(e.hx-xin)*k;y=e.hy-40*(1-k);tilt=e.d*0.25*(1-k);}
      else if(u<5.2){x=e.hx+Math.sin(u*2)*4;y=e.hy+Math.sin(u*3)*3;}
      else{const k=Math.pow((u-5.2)/1.6,2);x=e.hx+(xout-e.hx)*k;y=e.hy-k*H*0.15;tilt=-e.d*0.2*Math.min(1,k*4);
        if(k>0.05){c.strokeStyle=dA('#ffffff',0.5*(1-k));c.lineWidth=2;for(let q=0;q<3;q++){c.beginPath();c.moveTo(x-e.d*(40+q*14)*s,y+(q-1)*6*s);c.lineTo(x-e.d*(90+q*30)*s,y+(q-1)*6*s);c.stroke();}}}
      const tg=e.tg,gx=tg?tg.x:e.hx,gy=tg?tg.gy:afy()+60;
      if(e.show){drawSaucer(c,x,y,s,t,{tilt,wave:u>1.6&&u<2.6,lx:Math.sin(u*2)});ufoShow(c,e.show,x,y,s,t,u);return;}
      if(u>2&&u<5){const a=Math.min(1,(u-2)/0.25,(5-u)/0.25);drawBeam(c,x,y+8*s,gx,gy,s,t,a,P);
        if(tg){const k=Math.min(1,(u-2.3)/2.4);if(k>0){if(tg.gy!=null&&tg.kind&&JDRAW[tg.kind]){const y0=gy-tg.r*1.12,y1=y+8*s-tg.r*2.2;tg.abd={y:y0+(y1-y0)*eOut(k),sc:1-0.3*k};tg.rot+=0.05;}else{tg.ab=1;tg.z=(gy-y)*eOut(k);tg.x+=(x-tg.x)*0.05;tg.fear=1;}}
          if(u>4.6&&!e.took){e.took=1;const pn=G?planetNo(G):1;if(tg.abd){tg.gone=1;wmem().push({kind:tg.kind==='toaster0'?'toaster':tg.kind,v:tg.v||0,p:pn});}else{tg.x=-999;wmem().push({kind:'critter',crit:tg.kind,col:tg.col,p:pn});}}}
        else if(u>3.6&&!e.spat){e.spat=1;junkDrop(x,y+10*s,{vx:rand(-50,50),vz:-40});}}
      // the thing being taken rises up the beam and goes in through the hatch underneath: it is drawn here, cut off at the
      // hatch line, and the hull is drawn over it
      if(tg&&tg.abd&&!tg.gone){c.save();c.beginPath();c.rect(-50,y+8*s,W+100,H);c.clip();tg.abdDraw=1;junkDraw(c,tg,t);tg.abdDraw=0;c.restore();}
      drawSaucer(c,x,y,s,t,{tilt,wave:u>1.6&&u<2.4,lx:Math.sin(u*2)});
      if(u>1.9&&u<5.1){const o=Math.min(1,(u-1.9)/0.2,(5.1-u)/0.2),hx=x,hy=y+8*s;c.save();c.fillStyle='#1a0a22';c.beginPath();c.ellipse(hx,hy,10*s*o,2.8*s*o,0,0,TAU);c.fill();
        c.globalCompositeOperation='lighter';c.fillStyle=dA(P.gl||'#8fe8ff',0.55*o);c.beginPath();c.ellipse(hx,hy+0.6*s,7.5*s*o,1.7*s*o,0,0,TAU);c.fill();c.globalCompositeOperation='source-over';
        c.lineWidth=1.6;c.strokeStyle=dA('#ffffff',0.8*o);c.beginPath();c.ellipse(hx,hy,10*s*o,2.8*s*o,0,0.15,Math.PI-0.15);c.stroke();c.restore();}}},
  flock:{mk(){return {d:Math.random()<0.5?1:-1,y:rand(H*0.08,H*0.28),cnt:3+Math.floor(Math.random()*4),sp:rand(80,115),max:(W+420)/80,hue:Math.random()};},
    draw(e,t,c,P){const s=AS()*1.25,fish=dimNow().key==='sunken';
      for(let i=0;i<e.cnt;i++){const ox=-Math.abs(i-(e.cnt-1)/2)*30*s-i*4,oy=(i-(e.cnt-1)/2)*15*s+Math.sin(t*1.6+i)*5*s,x=e.d>0?-140+e.t*e.sp+ox:W+140-e.t*e.sp-ox,y=e.y+oy,ph=t*7+i*1.9;
        c.save();c.translate(x,y);c.scale(e.d*s,s);c.rotate(Math.sin(ph*0.5)*0.06);(fish?flockFish:flockBird)(c,P,t,ph,i,e.hue);c.restore();}}},
  whale:{mk(){return {d:Math.random()<0.5?1:-1,y:rand(H*0.12,H*0.3),max:(W+520)/30,town:Math.random()<0.5};},
    draw(e,t,c,P){const s=AS()*1.05,x=e.d>0?-260+e.t*30:W+260-e.t*30,y=e.y+Math.sin(t*0.6)*8,col=dMix(dMix(P.far,P.s0,0.25),P.a2,0.35);
      c.save();c.translate(x,y);c.scale(-e.d*s,s);c.lineJoin='round';c.lineCap='round';sliced(c,e.town?'whaleT':'whaleP',(q,v)=>whaleArt(q,v,P,col,e.town),t);c.restore();
      {const v=((e.t*0.25)%3)/0.62;if(e.max!==99&&v<1)whSpout(c,x+e.d*WH_HOLE*s,y+(whBack(-WH_HOLE)+2)*s,64*s*Math.min(1,v*5)*(1-v*v*0.35),16*s,e.t,Math.min(1,(1-v)*4),P,e.d);}}},
  // a cloud somebody sewed shut, for a reason. bony fingers come through the seam, snap the thread and pull, and what lives behind the sky has a look
  skyeye:{mk(){return {x:rand(W*0.26,W*0.74),y:rand(H*0.17,H*0.23),max:9.5,sd:Math.floor(Math.random()*997),g:[0,0.2],pu:0.3};},
    draw(e,t,c,P){const T=e.t,r=AS()*36,k=c01=>Math.max(0,Math.min(1,c01)),app=k(T/0.7)*k((e.max-T)/0.7);if(app<=0)return;const S=e.S||(e.S=seBuild(e,P,r));if(T>0.15&&!e.E)e.E=skyEyeSpr({sd:e.sd,c1:P.a1},P,r);
      const {px,py}=playerPos(),q=T-1.5,out=k((T-(e.max-1.7))/0.35),fing=k((T-0.75)/0.45)*(1-k((T-(e.max-1.05))/0.3));
      // it takes three pulls; at the end it lets go
      let op=q<0?0:0.16*k(q/0.18)+0.22*k((q-0.42)/0.18)+0.62*eOut(k((q-0.85)/0.4));op*=1-out*out;const bl=Math.max(Math.abs(T-4.5)<0.13?1-Math.abs(T-4.5)/0.13:0,Math.abs(T-4.85)<0.12?1-Math.abs(T-4.85)/0.12:0),sq=T>6&&T<7.2?0.34*Math.sin(Math.min(1,(T-6)/1.2)*Math.PI):0;
      const dy=(1-op)*0.34+op*(-0.33+sq+bl*0.67),jit=q>0&&q<1.2?Math.sin(T*46)*r*0.012:0,bob=Math.sin(t*0.8)*r*0.05,put=(s,x,y,sx=1,sy=1)=>c.drawImage(s.c,(x-s.w)*r*sx,(y-s.h)*r*sy,s.w*2*r*sx,s.h*2*r*sy);
      // left, right, then you
      const la=Math.atan2(py-e.y,px-e.x),to=T<3.1?[-0.95,0.1]:T<3.7?[0.95,-0.05]:T<7.6?[Math.cos(la)*0.8,Math.sin(la)*0.55]:[0,-0.6];for(const i of [0,1])e.g[i]+=(to[i]-e.g[i])*0.16;e.pu+=((T>3.7&&T<6?0.13:T>=6?0.36:0.27)-e.pu)*0.09;
      const v=app<1?app*(2.7-1.7*app):1,z=0.2+0.8*(T<1?v:app*app*(3-2*app));c.save();c.globalAlpha*=k(app*3.5);c.translate(e.x+jit,e.y+bob-(1-app)*r*0.4);c.scale(z,z);c.lineCap=c.lineJoin='round';
      put(S.back,0,0);
      if(op>0.01&&e.E){c.save();c.beginPath();c.ellipse(0,0,r*1.46,r*0.8,0,0,TAU);c.clip();c.fillStyle='#12041c';c.fillRect(-r*1.5,-r,r*3,r*2);
        const E=e.E,b=u=>c.drawImage(u.c,-r*u.q,-r*u.q,r*2*u.q,r*2*u.q);b(E.ball);
        const m=Math.min(1,Math.hypot(e.g[0],e.g[1])),th=Math.atan2(e.g[1],e.g[0]),off=Math.sin(m*0.62)*r*0.8;c.save();c.beginPath();c.arc(0,0,r*0.99,0,TAU);c.clip();c.translate(Math.cos(th)*off,Math.sin(th)*off);c.rotate(th);c.scale(Math.cos(m*0.62),1);c.rotate(-th);b(E.iris);
        const R=r*e.pu*(1+0.05*Math.sin(t*7));c.fillStyle='#08020e';c.beginPath();c.arc(0,0,R,0,TAU);c.fill();c.globalAlpha*=0.72;c.drawImage(S.skull,-R*0.8,-R*0.78,R*1.6,R*1.6);c.restore();b(E.wet);
        // the shadow the edges throw on it
        const g=c.createLinearGradient(0,-r*(0.36-dy),0,-r*(-0.2-dy));g.addColorStop(0,'rgba(24,4,36,0.75)');g.addColorStop(1,'rgba(24,4,36,0)');c.fillStyle=g;c.fillRect(-r*1.5,-r,r*3,r*2);c.restore();}
      put(S.up,0,dy);put(S.lo,0,-dy);put(S.side,0,0);
      // the thread: whole, then taut, then nothing but ends
      const TH=[-1.02,-0.6,-0.2,0.22,0.62,1.04],ed=x=>0.34*(1-(x/1.5)**2);for(let i=0;i<6;i++){const x=TH[i],yu=-ed(x)+dy-0.12,yl=ed(x)-dy+0.12,cut=op>[0.2,0.1,0.42,0.3,0.14,0.36][i]&&out<1;
        for(const [w,cl] of [[0.075,MS_INK],[0.036,'#e8405e']]){c.lineWidth=r*w;c.strokeStyle=cl;c.beginPath();if(!cut){c.moveTo((x-0.07)*r,yu*r);c.lineTo((x+0.07)*r,yl*r);c.moveTo((x+0.07)*r,yu*r);c.lineTo((x-0.07)*r,yl*r);}
          else{const s=Math.sin(t*2.4+i*2)*0.05;c.moveTo(x*r,yu*r);c.quadraticCurveTo((x+0.05)*r,(yu+0.14)*r,(x+s)*r,(yu+0.27)*r);c.moveTo(x*r,yl*r);c.quadraticCurveTo((x+0.1)*r,(yl-0.02)*r,(x+0.13+s)*r,(yl+0.15)*r);}c.stroke();}}
      if(fing>0)for(let i=0;i<8;i++){const low=i>5,sd=i%2?1:-1,n=low?3:i>>1,x=low?sd*0.62:sd*(1.02-n*0.27),f=k(fing*2.2-n*0.28),tap=T>3.8&&T<7.4&&!low?Math.max(0,Math.sin(T*7-n*0.8))*0.09:0;if(f<=0)continue;const y=low?ed(x)-dy-0.02:-ed(x)+dy+0.02,s=(low?0.86:[0.9,1.12,1.04][n]);
        c.save();c.translate(x*r,y*r);if(low)c.scale(1,-1);c.rotate(sd*(low?0.3:0.36-n*0.17)+tap*sd);c.scale(s,s*f);put(S.fing,0,0);c.restore();}
      c.restore();}},
  star:{mk(){return {x:rand(W*0.1,W*0.9),y:rand(H*0.03,H*0.3),d:Math.random()<0.5?1:-1,max:1};},
    draw(e,t,c,P){const u=e.t/e.max,s=AS(),x=e.x+e.d*u*W*0.3,y=e.y+u*H*0.1,a=Math.sin(u*Math.PI);c.save();c.globalAlpha=a;c.globalCompositeOperation='lighter';
      const g=c.createLinearGradient(x,y,x-e.d*80*s,y-26*s);g.addColorStop(0,dA('#ffffff',0.9));g.addColorStop(1,dA(P.gl,0));c.strokeStyle=g;c.lineWidth=3*s;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(x-e.d*80*s,y-26*s);c.stroke();c.drawImage(glowSpr(P.gl),x-10*s,y-10*s,20*s,20*s);c.restore();
      c.save();c.globalAlpha=a;pSparkle(c,x,y,5*s,'#ffffff');c.restore();}},
  satellite:{mk(){return {d:Math.random()<0.5?1:-1,y:rand(H*0.06,H*0.22),max:(W+200)/40};},
    draw(e,t,c,P){const s=AS()*1.15,x=e.d>0?-100+e.t*40:W+100-e.t*40,y=e.y+Math.sin(t*0.4)*6;c.save();c.translate(x,y);c.rotate(Math.sin(t*0.5)*0.22*e.d);c.scale(s,s);c.lineJoin='round';c.lineCap='round';satArt(c,t,P);c.restore();}},
  balloon:{mk(){return {x:rand(W*0.15,W*0.85),max:(H*0.7)/40,col:dPick(Math.random,['#ff5a6a','#ffd84a','#5ab0ff','#c86aff'])};},
    draw(e,t,c,P){const k=AS()*1.25,y=afy()-e.t*40,sw=Math.sin(t*1.2),x=e.x+sw*14;c.save();c.translate(x,y);c.scale(k,k);c.lineJoin='round';c.lineCap='round';ballArt(c,t,P,e.col,sw);c.restore();}},
  drifter:{mk(){return {d:Math.random()<0.5?1:-1,y:rand(H*0.12,H*0.4),max:(W+200)/34};},
    // a loose sky jelly, swimming in pulses
    draw(e,t,c,P){const s=AS()*0.95,x=e.d>0?-80+e.t*34:W+80-e.t*34,y=e.y-Math.max(0,Math.sin(t*2.6+3))*8;c.save();c.translate(x,y);c.rotate(0.16*e.d);c.scale(s,s);c.lineCap=c.lineJoin='round';LMP.jelly.f(c,P,t,3,0,[e.d*0.8,0.3]);c.restore();}},
  peek:{mk(){return {x:rand(W*0.1,W*0.9),max:4,col:Math.random()};},
    // someone very big behind the horizon: ears first, then two huge eyes, fingers over the edge, a slow look round, gone
    draw(e,t,c,P){const u=e.t/e.max,up=u<0.18?eOut(u/0.18):u>0.78?1-eOut((u-0.78)/0.22):1,s=AS()*1.5,hz=afy()+2,col=dMix(e.col<0.5?P.a1:P.a2,P.near,0.3),lk=Math.sin(e.t*2.2),bl=Math.abs(u-0.5)<0.025||Math.abs(u-0.62)<0.02;
      c.save();c.beginPath();c.rect(e.x-60*s,0,120*s,hz);c.clip();c.translate(e.x,hz-up*22*s);c.scale(s,s);c.lineJoin='round';c.lineCap='round';
      for(const sd of [-1,1]){c.save();c.translate(sd*13,-1);c.rotate(sd*(0.42+0.1*Math.sin(t*5+sd)*(Math.sin(t*0.9)>0.6?1:0)));wdVol(c,()=>{c.beginPath();c.moveTo(-4.6,3);c.bezierCurveTo(-8,-10,-3,-22,0,-23);c.bezierCurveTo(4,-21,8,-9,4.6,3);c.closePath();},col,-22,3,6,1.9);c.fillStyle=dMix(col,'#ff8ab0',0.55);c.beginPath();c.ellipse(0,-9.5,2.5,8.4,0,0,TAU);c.fill();c.restore();}
      wdVol(c,()=>{c.beginPath();c.moveTo(-21,30);c.bezierCurveTo(-25,4,-14,-9,0,-9);c.bezierCurveTo(14,-9,25,4,21,30);c.closePath();},col,-9,26,21,2.1);
      c.fillStyle=dA(dMix(col,P.s0,0.55),0.35);for(const [a,b,r] of [[-13,-1,1.8],[-9.4,-4.4,1.2],[12,-2.4,1.6],[15,1.6,1.1]]){c.beginPath();c.ellipse(a,b,r*1.3,r,0,0,TAU);c.fill();}
      c.strokeStyle=P.ink;for(const [a,b] of [[-2.4,-14],[0.4,-16],[3,-13.4]]){for(const [w,cl] of [[3,P.ink],[1.3,col]]){c.lineWidth=w;c.strokeStyle=cl;c.beginPath();c.moveTo(a*0.5,-8.4);c.quadraticCurveTo(a*0.4,-12,a+Math.sin(t*2+a)*0.8,b);c.stroke();}}
      for(const sd of [-1,1]){const ex=sd*7.6,ey=5;c.save();c.beginPath();c.ellipse(ex,ey,6.6,bl?0.9:7.4,0,0,TAU);const g=c.createRadialGradient(ex-1.5,ey-3,1,ex,ey,8);g.addColorStop(0,'#ffffff');g.addColorStop(0.7,'#fff4e2');g.addColorStop(1,'#c4a6cc');c.fillStyle=g;c.fill();c.lineWidth=1.8;c.strokeStyle=P.ink;c.stroke();if(!bl){c.clip();const ix=ex+lk*2.8,iy=ey+0.8,ig=c.createRadialGradient(ix,iy+1,0.4,ix,iy,3.7);ig.addColorStop(0,'#fff0a0');ig.addColorStop(0.6,P.gl);ig.addColorStop(1,dMix(P.gl,P.s0,0.6));c.fillStyle=ig;c.beginPath();c.arc(ix,iy,3.7,0,TAU);c.fill();c.lineWidth=1;c.stroke();c.fillStyle='#12061f';c.beginPath();c.arc(ix,iy,1.8,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(ix-1.3,iy-1.5,1,0,TAU);c.fill();
          c.fillStyle=dMix(col,P.s0,0.18);c.beginPath();c.rect(ex-8,ey-9,16,4);c.fill();c.lineWidth=1.3;c.strokeStyle=P.ink;c.beginPath();c.moveTo(ex-8,ey-5);c.lineTo(ex+8,ey-5);c.stroke();}c.restore();}
      c.restore();c.save();c.beginPath();c.rect(e.x-60*s,0,120*s,hz+5*s);c.clip();c.translate(e.x,hz);c.scale(s,s);if(up>0.6){const q=(up-0.6)/0.4;for(const sd of [-1,1])for(let k=0;k<3;k++){const fx=sd*(25+k*5);c.save();c.translate(fx,2-6.4*q);wdVol(c,()=>{rr(c,-2.7,0,5.4,9,2.7);},col,0,9,3,1.6);c.restore();}}c.restore();}},
};
