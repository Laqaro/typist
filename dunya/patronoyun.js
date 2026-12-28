/* ================= THE FOURTEEN GAMES =================
   What has to happen before a ruler can be hurt. No two of them ask for the same thing:
     slime    jumps about and spits; what he spits comes apart in two when hit    · mushroom  his children climb out of the ground and hop over
     piggy    runs a slot machine: stop its reels, three mallets hit him         · cake      stands on a tower of cake, knock the floors out
     scrap    sucks junk in and wears it, unless you stop it on the way          · yeti      a wall of ice, and he mends it
     puppet   hangs on strings, cut them                                         · dentist   sends his dentures, pull the teeth before they arrive
     tome     writes a sentence, in order, before the fuse is down               · kraken    his arms come for you from outside the picture
     widow    lays eggs, and they do not wait                                    · lich      one of the urns has his soul in it. watch closely
     demon    throws a fireball. throw it back                                   · eye       there is more than one of it now
   Fields on top of patronmuhur.js: n how many · max how many at once · every seconds between two · spot where a thing is · each once a frame for a thing ·
   tick once a frame · busy not over yet · body how he himself is moved · draw instead of art · back / front what stands behind and before him · free may leave the screen */
// the early ones are quicker than they were, the late ones were quick enough; and each act tightens it a little
const bfDur=(b,a,z)=>bfTab([[1,a],[14,z],[28,z*0.8]],b.f)*bfTab([[1,0.74],[4,0.78],[8,0.9],[11,1]],b.f)*(1-0.035*Math.min(b.act||0,4))*(b.mad?0.92:1),bfFy=u=>{const h=afy();return h+(playerPos().py-h)*u;},bfU=e=>e.r*BP_U,bfE2=u=>u<0?0:u>1?1:u*u*(3-2*u);
const bfLive=(g,s)=>g.enemies.filter(o=>o.seal&&!o.du&&!o.dead&&o!==s);
// it got to him. it counts as a hit, and it has to be done again
function bfHurt(s,g){const b=g.bf;bpPuff(s.x,s.y,(BF[b.id]||{}).col||'#fff',14,320);hitPlayer(s);s.dead=true;if(g.target===s)g.target=null;b.q++;b.emT=Math.max(b.emT||0,1);}
// a free place on the floor, not on top of anybody
function bfFreeSpot(g,s){let best=null,bd=-1;const {px,py}=playerPos();for(let i=0;i<14;i++){const x=rand(0.1,0.9)*W,y=bfFy(rand(0.14,0.62));let d=Math.min(400,Math.hypot(x-px,(y-py)*1.5)-120);for(const o of bfLive(g,s))d=Math.min(d,Math.hypot(o.x-x,(o.y-y)*1.8));if(s.x!=null)d=Math.min(d,Math.hypot(s.x-x,s.y-y)+60);if(d>bd){bd=d;best=[x,y];}}return best;}
/* bits that are knocked off: a picture that flies, turns and falls */
function bfFling(b,S,x,y,w,h,vx,vy,vr){(b.deb||(b.deb=[])).push({S,x,y,w,h,vx,vy,vr:vr??rand(-7,7),r:0,t:0});if(b.deb.length>10)b.deb.shift();}
function bfDebStep(b,dt){if(!b.deb)return;for(const d of b.deb){d.t+=dt;d.vy+=1500*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.r+=d.vr*dt;}b.deb=b.deb.filter(d=>d.y<H+200&&d.t<3);if(!b.deb.length)b.deb=null;}
function bfDebDraw(c,b){if(b.deb)for(const d of b.deb){c.save();c.translate(d.x,d.y);c.rotate(d.r);c.drawImage(d.S,-d.w/2,-d.h/2,d.w,d.h);c.restore();}}
// a picture made once, sized in screen units; draw(x) has 0,0 in its middle
const BG_PIC=new Map();function bgPic(key,w,h,draw){const k=key+Math.round(w)+'x'+Math.round(h)+'@'+DPR;let c=BG_PIC.get(k);if(!c){if(BG_PIC.size>90)BG_PIC.clear();c=document.createElement('canvas');c.width=Math.ceil(w*DPR);c.height=Math.ceil(h*DPR);const x=c.getContext('2d');x.scale(DPR,DPR);x.translate(w/2,h/2);x.lineJoin=x.lineCap='round';try{draw(x);}catch(er){oops(er);}BG_PIC.set(k,c);}return c;}
// things that stand on each other: whoever loses the one below comes down
function bfStackStep(L,dt,h){for(const [s,to] of L){if(s.lv==null)s.lv=to;if(s.lv>to){s.lvV=(s.lvV||0)+34*dt;s.lv-=s.lvV*dt;if(s.lv<=to){s.lv=to;if(s.lvV>1.5){s.sq=0.22;G.shake=Math.max(G.shake||0,0.09);bpPuff(s.x,s.y+h*0.5,'rgba(255,250,255,0.9)',5,150,'smoke');AU.p('d_land',{x:s.x,v:0.4});}s.lvV=0;}}else if(s.lv<to)s.lv=Math.min(to,s.lv+dt*7);s.sq=Math.max(0,(s.sq||0)-dt);}}

const PG_RAIN=BF.piggy.step;
const BF_GAME={
/* ---------- 1. he will not sit still, and neither will what he spits ---------- */
slimeKing:{free:1,max:b=>b.f<3?(b.act<1?2:3):4,act:null,HOPS:[0,-1,0.55,-0.5,1,0],
  start(b,e,g){b.par=b.f<3?Math.min(b.n0,2+(b.mad?1:0)):Math.min(b.n0,4);b.q=b.par;b.n0=b.par*3;b.hw=0.15;b.jm=null;},
  spd:b=>bfDur(b,20,9.5),
  spot(i,n,s,e,b){const {px,py}=playerPos(),d=s.dd||BF.slimeKing.spd(b),u=Math.min(1,s.T/d),J=s.kid?5:6,v=u*J,k=Math.floor(v),f=v-k,q=(k+bfE2(Math.max(0,(f-0.3)/0.7)))/J,a=f<0.3||u>=1?0:Math.sin((f-0.3)/0.7*Math.PI);s.hh=a;s.sqz=f<0.3?Math.sin(f/0.3*Math.PI)*0.24:-0.14*a;
    if(!s.fr)s.fr=[e.bx+(b.hx||0),bfFootOf(e)-4];const w=Math.sin(q*Math.PI)*(s.kid||(i%2?-1:1))*(s.kid?54:92);return [s.fr[0]+(px-s.fr[0])*q+w,s.fr[1]+(py-34-s.fr[1])*q-a*(s.kid?62:46)];},
  each(s,b,g){if(s.T>=(s.dd||BF.slimeKing.spd(b))){if(!s.kid)bfHurt(s,g);else{bpPuff(s.x,s.y,'#7ade34',12,300,'drop');hitPlayer(s);s.dead=true;if(g.target===s)g.target=null;b.done++;}}else if(s.hh===0&&s._h){AU.p('d_land',{x:s.x,v:0.2});bpPuff(s.x,s.y+s.r,'#8ae83a',s.kid?3:6,140,'drop');}s._h=s.hh>0;},
  pose(c,s){c.translate(0,s.r);c.scale(1+(s.sqz||0),1-(s.sqz||0));c.translate(0,-s.r);},
  emit(s,b,g,e){const k=b.kid;if(k){const [p,sd]=k;s.kid=sd;s.r=Math.round(s.r*0.74);s.x0=p.x;s.y0=p.y;s.fr=[clamp(p.x+sd*W*0.07,60,W-60),p.y-26];s.dd=Math.max(bfDur(b,9.5,5),BF.slimeKing.spd(b)*(1-0.45*clamp(p.T/BF.slimeKing.spd(b),0,1))*0.78);s.sk=(p.sk+(sd>0?1:3))%5;s.spawn=0.4;return;}s.x0=e.bx+(b.hx||0);s.y0=e.y+e.r*0.6;bpPuff(s.x0,s.y0,'#8ae83a',14,340,'drop');bpP('split',s.x0);},
  // he jumps, comes down, and it is the coming down that shakes one loose
  tick(b,e,g,dt){const k=dt*g.slow,live=bfLive(g).length,K=BF.slimeKing,on=b.st==='shut'&&b.gap<=0&&!b.duel;b.hx=b.hx||0;
    // his great leap moves the real him: keep one place, not two
    if(!b.jm&&!b.hop){if(e.pow){e.x+=b.hx;b.hx=0;}else if(Math.abs(e.x-e.bx)>1){b.hx+=e.x-e.bx;e.x=e.bx;}}
    if(b.jm){const j=b.jm;j.t+=k/j.d;if(j.t<1){const u=j.t;b.hx=j.a+(j.b-j.a)*bfE2(u);b.hy=-Math.sin(u*Math.PI)*e.r*(j.b===j.a?1.5:2.5);if(Math.random()<dt*26)bpPuff(e.bx+b.hx,bfFootOf(e)+b.hy,'#8ae83a',1,60,'drop');}
      else{b.hx=j.b;b.hy=0;b.jm=null;g.shake=Math.max(g.shake||0,0.24);const x=e.bx+b.hx,y=bfFootOf(e);bpPuff(x,y,'#6fd62e',16,380,'drop');bpRing(x,y,e.r*2.6,'#c8ff8a',0.35,7);AU.p('d_land',{x});if(on&&b.q>0&&live<K.max(b)){b.vl=0;b.emT=0;}b.hw=bfDur(b,1.25,0.7);b.lid=1;}}
    else if(!e.pow&&!b.cast&&!b.ow){const home=!on||(b.q<=0&&!live);b.hw=(b.hw??0.4)-k;if(home){if(Math.abs(b.hx)>2)b.jm={a:b.hx,b:0,t:0,d:0.5};}else if(b.hw<=0){b.hk=((b.hk??-1)+1)%K.HOPS.length;b.jm={a:b.hx,b:K.HOPS[b.hk]*Math.min(W*0.27,400),t:0,d:0.62};AU.p('bBoing',{x:e.bx+b.hx,v:0.5});}}
    if(on&&b.q>0&&b.lid!==1)b.vl=1;b.lid=0;},
  body(e,b){return {dx:b.hx||0,dy:b.hy||0,ro:b.jm?Math.sin(b.jm.t*Math.PI)*0.1*Math.sign(b.jm.b-b.jm.a):0};},
  dead(s,b,g){bpPuff(s.x,s.y,'#8ae83a',22,400,'drop');bpPuff(s.x,s.y,'#e8dcc0',5,260,'shard');if(s.kid||b.st!=='shut')return;const e=g.enemies.find(o=>o.boss&&!o.dead);if(!e)return;for(const sd of [-1,1]){b.kid=[s,sd];try{bfMake(e,g,s.si*2+40+(sd>0?1:0));}finally{b.kid=null;}}AU.p('split',{x:s.x});bpRing(s.x,s.y,s.r*2.4,'#c8ff8a',0.3,6);}},

/* ---------- 2. his children. they climb out of the ground, find their feet and come hopping ---------- */
shroomKing:{free:1,max:b=>b.f<4?(b.act<1?2:3):4,every:b=>bfDur(b,2,1),act:null,arc:0,size:1.2,J:6,
  spd:b=>bfDur(b,15,8.6),
  spot(i,n,s,e,b){if(!s.ps){const F=bfFreeSpot(G,s);s.ps=[F[0],bfFy(rand(0.03,0.2))];}
    const {px,py}=playerPos(),K=BF.shroomKing,d=K.spd(b),J=K.J,v=Math.min(1,(s.hT||0)/d)*J,k=Math.floor(v),f=v-k,fly=clamp((f-0.34)/0.56,0,1),q=Math.min(1,(k+bfE2(fly))/J),a=k<J?Math.sin(fly*Math.PI):0;
    // down on its heels, stretched on the way up, flat for a moment when it lands
    s.fk=fly;s.hh=a*(54+14*(s.sk%3));s.sqz=f<0.34&&k<J?(f<0.12&&k?0.26*(1-f/0.12):0.24*Math.sin((f-0.12)/0.22*Math.PI*0.5)*(f>0.12?1:0)):-0.17*Math.cos(fly*Math.PI*0.5);
    const w=Math.sin(q*Math.PI)*(s.ps[0]<px?-1:1)*46+Math.sin(q*Math.PI*J/2)*34*(1-q);s.mvx=fly>0&&fly<1?Math.sign(px-s.ps[0]+0.01):0;return [clamp(s.ps[0]+(px-s.ps[0])*q+w,40,W-40),s.ps[1]+(py-30-s.ps[1])*q-s.hh];},
  emit(s,b){s.up=0;s.hT=0;s.bu=1;s.spawn=0.45;AU.p('grow',{x:s.x,i:1,dur:0.4});},
  each(s,b,g,e,dt){if(s.up<1){s.up=Math.min(1,s.up+dt*g.slow/0.55);if(Math.random()<0.5)bpPuff(s.x,s.y+s.r*0.8,'#8a5a34',2,190,'shard');if(s.up>=1){AU.p('bBoing',{x:s.x,v:0.3});bpPuff(s.x,s.y+s.r*0.8,'#c98a52',8,240,'shard');}return;}
    s.hT+=dt*g.slow;if(s.hT>=BF.shroomKing.spd(b)){for(const q of ['#ffb84a','#c8e06a'])bpPuff(s.x,s.y,q,8,260,'smoke');bfHurt(s,g);return;}
    const air=s.hh>1;if(s._a&&!air){AU.p('d_land',{x:s.x,v:0.22});bpPuff(s.x,s.y+s.r*0.9,'rgba(222,178,130,0.9)',4,130,'smoke');bpPuff(s.x,s.y-s.r*0.6,'#ffe08a',3,120);}s._a=air;},
  cap:['#d8262e','#7a3ac8','#ff8a2a','#2a9ac8','#c8307a'],
  capPic(k,z){return bgPic('mkC'+k,58*z,40*z,c=>{c.scale(z,z);c.translate(0,8);const col=BF.shroomKing.cap[k];kS(c,[[-24,3],[-21,-10],[-9,-21],[8,-22],[20,-12],[24,3],[13,7],[0,5],[-13,7]],col,2.2,{inner:()=>{c.fillStyle='rgba(60,0,50,0.32)';c.beginPath();c.ellipse(0,7,26,8,0,0,TAU);c.fill();}});for(const [x,y,r] of [[-12,-8,4],[2,-15,4.6],[13,-6,3.4],[-1,-3,2.4],[-19,-1,2]]){kC(c,x,y,r+0.7,'rgba(70,0,40,0.5)',r*0.86);kC(c,x,y,r,'#fff4dc',r*0.8);}
      // somebody has had a bite. it did not mind
      if(k%2){kS(c,[[17,-17],[21,-10],[25,-3],[29,-6],[25,-20]],'#5a1a2a',1.4);for(const [x,y] of [[18.4,-13],[21.4,-7]])kC(c,x,y,1.8,'#f6e0c0');}else{kL(c,[[6,-20],[9,-15],[6,-12],[10,-7]],1.2,MS_INK);for(const y of [-17,-12.5])kL(c,[[4.6,y],[11,y+0.6]],1,MS_INK);}kShine(c,-13,-15,4.4,1.9,-0.6);});},
  bodyPic(k,z){return bgPic('mkB'+k,40*z,44*z,c=>{c.scale(z,z);kS(c,[[-8,-14],[8,-14],[10,-2],[13,9],[9,16],[0,18],[-9,16],[-13,9],[-10,-2]],'#f0e0b8',2.1,{inner:()=>{c.fillStyle='rgba(120,70,60,0.28)';c.beginPath();c.ellipse(7,14,16,9,-0.3,0,TAU);c.fill();}});for(const x of [-7.5,8])kL(c,[[x,9],[x*0.9,14]],0.9,'rgba(120,80,50,0.55)');
      // gills under the hat, then the face: one eye has seen more than the other
      kS(c,[[-11,-15],[0,-11],[11,-15],[8,-9.6],[0,-8],[-8,-9.6]],'#5a1a2a',1.3);for(let i=-3;i<=3;i++)kL(c,[[i*2.6,-13.4+Math.abs(i)*0.2],[i*2,-9.4]],0.8,'#e8b0a0');
      const big=k%2?1:-1;for(const [x,r] of [[-4.8*big,4.9],[5*big,3.3]]){kC(c,x,-2.6,r+1.1,MS_INK);kC(c,x,-2.6,r,'#fffbe8');kC(c,x+0.8,-1.8,r*0.42,MS_INK);kL(c,[[x-r*0.8,-4],[x-r*0.3,-3]],0.6,'#e8485a');}kL(c,[[-10,-8.2],[-1.6,-6.2]],1.7,MS_INK);kL(c,[[10,-8.2],[1.8,-6.2]],1.7,MS_INK);
      kS(c,[[-7.4,4],[0,3],[7.4,4],[5.4,10.4],[0,12.4],[-5.4,10.4]],'#4a0f22',1.5);kS(c,[[-3.4,10.4],[0,8.2],[3.6,10.4],[0,12]],'#e8506a',0.5);for(let i=0;i<4;i++)msTooth(c,-4.8+i*3.2,3.8+0.1*i,(i-1.5)*0.06,i===k%4?1.6:2.7,i===k%4?2:3.7,{lw:0.6,dirty:i===2});});},
  draw(c,s,t){const z=s.r/20,K=BF.shroomKing,sk=s.sk%5,air=s.hh>1,sh=s.missAt?Math.max(0,1-(performance.now()-s.missAt)/260):0,p=s.progress/Math.max(1,s.chars.length),foot=s.r*0.95,up=s.up??1;s.vr=s.r*1.2;
    giShadow(c,s.x,s.y+s.hh+foot,s.r*(1.25-0.45*Math.min(1,(s.hh||0)/70))*Math.max(0.3,up),0.85);
    c.save();c.translate(s.x+(sh?Math.sin(t*80)*5*sh:0)+(p>0?Math.sin(t*60)*p*1.6:0),s.y+foot);if(up<1){c.beginPath();c.rect(-s.r*3,-s.r*5,s.r*6,s.r*5);c.clip();c.translate(Math.sin(t*46)*2,(1-bfE2(up))*s.r*2.9);}
    const q=s.sqz||0;c.rotate((s.mvx||0)*(air?0.16*Math.cos((s.fk||0)*Math.PI):0));c.scale(1+q,1-q);c.lineJoin=c.lineCap='round';
    const limb=(L,w,col,o=3.6)=>{for(const [W1,q2] of [[w+o*z,C.ink],[w,col]]){c.lineWidth=W1;c.strokeStyle=q2;c.beginPath();c.moveTo(...L[0]);c.quadraticCurveTo(...L[1],...L[2]);c.stroke();}},fl=s.fk||0,tuck=air?Math.sin(fl*Math.PI):0,by=-6*z-tuck*3*z;
    // legs: folded under it in the air, thrown forward to land
    for(const k of [-1,1]){const fx=k*(6.5+tuck*4)*z,fy=-1.5*z-tuck*(k>0?4:7)*z+(air?0:0);limb([[k*5*z,by-5*z],[k*(9+tuck*3)*z,by],[fx,fy]],3.4*z,'#dcc294');c.fillStyle=C.ink;c.beginPath();c.ellipse(fx+k*1.8*z,fy,6*z,3.7*z,k*tuck*-0.4,0,TAU);c.fill();c.fillStyle='#a87c56';c.beginPath();c.ellipse(fx+k*1.8*z,fy-0.4*z,4.5*z,2.3*z,k*tuck*-0.4,0,TAU);c.fill();}
    c.translate(0,by);
    // arms: up and grabbing while it flies, swinging while it waits
    for(const k of [-1,1]){const w=air?-1:0.55+0.2*Math.sin(t*9+k+s.si),hx=k*(17+2*Math.sin(t*17+k))*z,hy=(-14+w*(air?11:12))*z;limb([[k*9*z,-13*z],[k*17*z,-12*z],[hx,hy]],2.8*z,'#f0e0b8');for(let i=-1;i<2;i++){const an=(air?-Math.PI/2:Math.PI/2)+i*0.6;limb([[hx,hy],[hx+Math.cos(an)*2*z,hy+Math.sin(an)*2*z],[hx+Math.cos(an)*4.4*z,hy+Math.sin(an)*4.4*z]],1.7*z,'#f0e0b8',2);}c.fillStyle='#f0e0b8';c.beginPath();c.arc(hx,hy,2.1*z,0,TAU);c.fill();}
    c.drawImage(K.bodyPic(sk,z),-20*z,-37*z,40*z,44*z);
    // the hat comes along a little later than the rest
    const lag=air?-1.9*Math.cos(fl*Math.PI):-2.4*Math.abs(q);c.save();c.translate(0,-31*z-(air?Math.max(0,-lag*-1)*z:0)+(lag>0?-lag*z:0));c.rotate(0.07*Math.sin(t*6+s.si)+(s.mvx||0)*0.05);c.scale(1,1+(air?0.08*Math.cos(fl*Math.PI):0));c.drawImage(K.capPic(sk,z),-29*z,-27*z,58*z,40*z);c.restore();
    if(p>0){c.translate(0,-15*z);giHurt(c,s.r*1.3,s.r*1.5,p*0.6,s.si*2+1);}
    if(s.flash>0){c.globalCompositeOperation='lighter';c.globalAlpha=0.4;c.drawImage(K.bodyPic(sk,z),-20*z,-37*z,40*z,44*z);}c.restore();},
  dead(s,b){const z=s.r/20;bpPuff(s.x,s.y,'#ffe0a0',12,260,'smoke');bpPuff(s.x,s.y,BF.shroomKing.cap[s.sk%5],12,340,'shard');bpPuff(s.x,s.y,'#c8e06a',10,280);bfFling(b,BF.shroomKing.capPic(s.sk%5,z),s.x,s.y-s.r,58*z,40*z,rand(-240,240),rand(-620,-420));}},

/* ---------- 3. the one-armed bandit has two. three reels, a word under each: type it and the reel stops on a mallet. three mallets and he gets them.
   leave a reel alone for too long and it stops on a skull, and that he pays out at once ---------- */
piggy:{free:1,NR:3,n:b=>3*(b.f<5?2:3),max:()=>3,every:()=>0.22,act:null,arc:0,noShadow:1,size:1,
  start(b,e){b.n0=b.q=Math.max(3,Math.round(b.n0/3)*3);b.rd=0;b.wh=null;b.rl=[0,1,2].map(i=>({p:i*2+0.5,v:0,st:'idle',t:0}));b.lv=0;},
  busy:b=>!!b.wh||b.rd*3<b.ei,
  geo(b){const z=clamp(Math.min(H/860,W/760),0.5,1.15)*0.9,p=Math.min(176*z,(W-70*z)/3.35),y=afy()+Math.max(18,(playerPos().py-afy())*0.13)+16*z;return {z,p,y,w:p*3+74*z,x:b.mx||W/2};},
  life:b=>bfDur(b,12,7)+(b.mad?0.6:0),
  spot(i,n,s,e,b){const Q=BF.piggy.geo(b);s.j=i%3;s.r=Math.round(34*Q.z);s.vr=73*Q.z-24;return [Q.x+(s.j-1)*Q.p,Q.y];},
  emit(s,b,g,e){s.bu=1;s.spawn=0.3;const r=b.rl[s.j];r.st='spin';r.t=0;r.v=13;b.lv=1;if(!s.j){AU.p('slotSpin',{x:e.x,dur:1,v:0.6});}},
  each(s,b,g,e,dt){const r=b.rl[s.j],d=BF.piggy.life(b)*(1+s.chars.length*0.05);r.u=Math.min(1,s.T/d);
    // nobody stopped it in time
    if(s.T>=d&&r.st==='spin'){r.st='bad';r.t=0;r.a=r.p;r.b=BF.piggy.to(r.p,1);s.T=0;AU.p('reelBad',{x:s.x});e._side=s.j===0?-1:1;const n=Math.min(2,4-bfShots(g));for(let i=0;i<n;i++)bfShot(e,b,{at:[s.x+(i-0.5)*70,e.y+e.r]});g.shake=Math.max(g.shake||0,0.16);}},
  // the next place on the strip that shows picture k
  to:(p,k)=>{let q=Math.ceil(p+1.2);while(((q%6)+6)%6!==k)q++;return q;},
  dead(s,b){const r=b.rl[s.j||0];if(!r)return;r.st='win';r.t=0;r.a=r.p;r.b=BF.piggy.to(r.p,0);AU.p('reelStop',{x:s.x,i:b.rl.filter(q=>q.st==='win').length});bpPuff(s.x,s.y,'#ffe58a',16,320,'star');},
  step(b,g,dt){PG_RAIN(b,g,dt);if(b.sq!=null&&(b.sq+=dt)>1.6)b.sq=null;if(!b.rl)return;{const e=g.enemies.find(o=>o.boss&&!o.dead),on=e&&!e.intro&&b.st==='shut'&&(b.gap<=0||b.wh)&&!b.duel&&!b.bk;b.up=clamp((b.up||0)+(on?dt*2.6:-dt*3.4),0,1);}const k=dt*g.slow;b.lv=Math.max(0,(b.lv||0)-k*1.7);
    for(const r of b.rl){r.t+=k;if(r.st==='spin'){const s=g.enemies.find(o=>o.seal&&!o.dead&&!o.du&&b.rl[o.j]===r),w=s?s.progress/s.chars.length:0;r.v+=((2.2+w*9)-r.v)*Math.min(1,k*2.4);r.p+=r.v*k;}else if(r.st==='win'||r.st==='bad'){const u=Math.min(1,r.t/0.34);r.p=r.a+(r.b-r.a)*rkBack(u);if(r.st==='bad'&&r.t>0.95){r.st='spin';r.v=9;r.t=0;}}}},
  tick(b,e,g,dt){b.mx=e.bx;if(!b.rl)return;const live=bfLive(g).length,k=dt*g.slow;
    if(b.wh){const w=b.wh;w.t+=k;while(w.i<w.L.length&&w.t>=w.L[w.i][0]){const [,s]=w.L[w.i++];b.sq=0;b.sqs=s;const y=bfFootOf(e)-40*bfU(e);g.shake=Math.max(g.shake||0,s?0.26:0.46);if(!s)g.hitStop=Math.max(g.hitStop||0,0.05);bpPuff(e.x,y,'#ffc83a',s?16:34,460,'coin');bpPuff(e.x,y,'#ffffff',10,340,'star');bpRing(e.x,y,e.r*(s?2:3.4),'#fff2b0',0.3,7);AU.p('malletHit',{x:e.x,i:w.i,big:s?0:1});e.hurtT=0.3;e.flash=0.08;}
      if(w.t>=w.d){b.wh=null;for(const r of b.rl){r.st='idle';r.t=0;}b.emT=Math.max(b.emT,0.1);}}
    else if(b.ei>0&&b.ei%3===0&&b.rd*3<b.ei&&!live&&!b.rl.some(r=>r.st==='win'&&r.t<0.42)){b.rd++;const last=b.q<=0;b.wh={t:0,i:0,d:last?1.75:1.15,L:last?[[0.34,1],[0.66,-1],[1.16,0]]:[[0.34,1],[0.66,-1]]};AU.p('kReelWin',{x:e.x});b.lamp=1;}
    b.lamp=Math.max(0,(b.lamp||0)-dt*0.7);
    // one round at a time
    b.vl=b.wh||(b.up||0)<0.95||(b.ei%3===0&&b.ei>0&&b.rd*3<b.ei)?1:0;},
  body(e,b){if(b.sq==null)return null;const k=Math.exp(-b.sq*4.2)*Math.cos(b.sq*17);return {sx:1+0.34*k,sy:1-0.4*k,ro:(b.sqs||0)*-0.09*Math.exp(-b.sq*4)*Math.cos(b.sq*13)};},
  draw(c,s){s.vr=73*BF.piggy.geo(G.bf).z-24;},
  pics:[
    c=>{kIn(c,0,2,0.7,()=>{kR(c,-3,-6,6,34,2.4,'#b8783a',2);kR(c,-20,-24,40,20,5,'#e8a04a',2.4,{gloss:1});for(const s of [-1,1])kR(c,s*17-3.4,-26,6.8,24,2.4,'#ffd23a',1.8);kR(c,-7,-20,14,12,3,'#fff0c8',1.2);kC(c,0,-14,3.4,'#ff8aac',2.8);});},
    c=>{c.save();c.translate(0,2);rkSkull(c,24,{lw:2.4});c.restore();},
    c=>{kC(c,0,0,25,MS_INK);kC(c,0,0,22.6,'#ffc83a');kC(c,0,0,17,'#c8841a');kC(c,0,0,15.4,'#ffd860');kC(c,0,1,9,'#e8982a',6.6);for(const s of [-1,1])kC(c,s*3.4,1,1.8,'#6a3206',2.8);kC(c,-9,-10,4,'rgba(255,255,255,0.8)',2.4,-0.7);},
    c=>{kL(c,[[-10,8],[-4,-12],[6,-22]],5,MS_INK);kL(c,[[12,8],[8,-10],[6,-22]],5,MS_INK);kL(c,[[-10,8],[-4,-12],[6,-22]],2.4,'#5ab84a');kL(c,[[12,8],[8,-10],[6,-22]],2.4,'#5ab84a');kS(c,[[6,-22,1],[16,-28],[26,-22,1],[16,-17]],'#6acb52',1.8);for(const x of [-11,12]){kC(c,x,12,12.4,MS_INK);kC(c,x,12,10.2,'#e8243e');kC(c,x-3.4,8,3,'rgba(255,255,255,0.85)',2,-0.6);}},
    c=>{kS(c,[[-20,-14],[-10,-23],[0,-17],[10,-23],[20,-14],[17,4],[12,24],[6,26],[0,8],[-6,26],[-12,24],[-17,4]],'#fff6dc',2.6,{gloss:1});kC(c,8,-8,4.6,'#6a4a2a',3.6);},
    c=>{kS(c,[[0,24,1],[-20,6],[-25,-10],[-14,-22],[0,-12,1],[14,-22],[25,-10],[20,6]],'#ff4a78',2.6,{gloss:1});kL(c,[[0,-12],[-4,-3],[4,4],[-1,14]],2.2,MS_INK);for(const y of [-5,2,9])kL(c,[[-6,y],[6,y+1]],1.8,MS_INK);}],
  // the strip on every reel, painted once and then only moved
  strip(z){const q=74*z;return bgPic('pgR',92*z,q*6,c=>{c.scale(z,z);const h=74;const g=c.createLinearGradient(-46,0,46,0);g.addColorStop(0,'#e8d4b8');g.addColorStop(0.3,'#fffaf0');g.addColorStop(0.7,'#fffaf0');g.addColorStop(1,'#d8c0a4');c.fillStyle=g;c.fillRect(-46,-h*3,92,h*6);for(let i=0;i<6;i++){const y=-h*3+h*(i+0.5);c.fillStyle='rgba(216,40,58,0.35)';c.fillRect(-46,y+h/2-1,92,2);c.save();c.translate(0,y);c.scale(0.92,0.92);BF.piggy.pics[i](c);c.restore();}});},
  // the cabinet. everything on it is there twice, once on each side
  cab(Q){const {z,p,w}=Q,h=214*z;return bgPic('pgM'+Math.round(p),w+60*z,h+70*z,c=>{const a=w/2/z,P=p/z;c.scale(z,z);c.translate(0,8);const G=(y0,y1,L)=>{const g=c.createLinearGradient(0,y0,0,y1);L.forEach((k,i)=>g.addColorStop(i/(L.length-1),k));return g;},R=(x,y,ww,hh,r,f,lw=3)=>{c.beginPath();c.roundRect(x-ww/2,y,ww,hh,r);c.fillStyle=f;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=MS_INK;c.stroke();}};
      R(0,84,w/z+20,28,10,G(84,112,['#ffe08a','#e89a24','#9a5a10']));c.beginPath();c.moveTo(-a,94);c.lineTo(-a,-66);c.quadraticCurveTo(-a,-90,-a+26,-90);c.lineTo(a-26,-90);c.quadraticCurveTo(a,-90,a,-66);c.lineTo(a,94);c.closePath();c.fillStyle=G(-90,94,['#ff9ac0','#e84a86','#8a1c56']);c.fill();c.lineWidth=4;c.strokeStyle=MS_INK;c.stroke();
      c.save();c.clip();c.fillStyle='rgba(255,255,255,0.35)';c.fillRect(-a,-88,a*2,5);for(const s of [-1,1]){c.fillStyle='rgba(60,4,60,0.25)';c.fillRect(s*a-(s>0?9:0),-90,9,190);}c.restore();
      c.lineWidth=5;c.strokeStyle='#ffc83a';c.beginPath();c.roundRect(-a+9,-80,a*2-18,166,14);c.stroke();c.lineWidth=1.4;c.strokeStyle='#fff4c0';c.beginPath();c.roundRect(-a+7.6,-81.4,a*2-15.200,168.800,15);c.stroke();
      for(let i=-1;i<=1;i++){const x=i*P;R(x,-60,Math.min(116,P-14),100,16,G(-60,40,['#fff0b0','#ffc02e','#a8620e']));R(x,-50,Math.min(100,P-26),80,10,'#2a0a26',2.6);R(x,46,P-12,38,12,G(46,84,['#4a1238','#6a1c4c']),2.4);c.lineWidth=2;c.strokeStyle='#ffc83a';c.beginPath();c.roundRect(x-(P-18)/2,49,P-18,32,10);c.stroke();}
      for(const s of [-1,1])for(let i=0;i<2;i++){const x=s*P/2;kC(c,x,-26+i*32,4.6,MS_INK);kC(c,x,-26+i*32,3,'#ffe08a');}});},
  mal(z,big){return bgPic('pgH'+(big||''),330*z,120*z,c=>{c.scale(z,z);// lies flat: head on the left, its foot at the far right
      kR(c,-118,-7,268,14,6,'#b8743a',3.4,{gloss:1});for(const x of [118,130,142])kL(c,[[x,-7],[x-6,7]],4,'#d8283a');kR(c,-152,-50,62,100,12,'#e8a04a',4,{gloss:1});kL(c,[[-140,-26],[-140,26]],2,'rgba(120,60,10,0.4)');kL(c,[[-104,-30],[-104,30]],2,'rgba(120,60,10,0.4)');for(const s of [-1,1])kR(c,-158,s*42-9,74,18,6,'#ffd23a',3.2,{gloss:1});kC(c,-121,0,17,MS_INK,14);kC(c,-121,0,14.6,'#ff9ab8',11.6);for(const s of [-1,1])kC(c,-121+s*5,0,2.6,'#6a1c42',4.4);});},
  // the machine stands in front of him and behind everybody who comes nearer
  mid(c,b,g,t,e){const K=BF.piggy,Q=K.geo(b),{z,p,x,y,w}=Q,up=b.up||0,on=b.st==='shut'&&(b.gap<=0||b.wh)&&!b.duel&&!b.bk;if(up<=0||!b.rl)return;
    const base=y+112*z,k=on?rkBack(up):up*up,H2=250*z,hop=b.sq!=null?-Math.abs(Math.sin(Math.min(1,b.sq/0.24)*Math.PI))*7*z*(b.sq<0.24?1:0):0;
    giShadow(c,x,base-4*z,w*0.62,0.9*Math.min(1,up*2));
    // the mallets on their posts, one left and one right
    const e0=e||{x,y:y-100*z,r:42},hy=bfFootOf(e0)-44*bfU(e0)-40*z,px=w/2+4*z,ph=b.wh?b.wh.t:-1;
    c.save();c.beginPath();c.rect(0,-20,W,base+24);c.clip();c.translate(0,(1-k)*(H2+40*z)+hop);
    const A0=2.45;for(const s of [-1,1]){let a=A0;if(b.wh){const T=b.wh.L.filter(q=>q[1]===s||q[1]===0).map(q=>q[0]);for(const q of T){const d=ph-q;if(d>-0.32&&d<=-0.13)a=A0+0.24*rkSm((d+0.32)/0.19);else if(d>-0.13&&d<=0)a=(A0+0.24)*(1-Math.pow((d+0.13)/0.13,2));else if(d>0&&d<0.05)a=0;else if(d>0&&d<0.34)a=A0*rkSm((d-0.05)/0.29);}}else a+=Math.sin(t*2+(s>0?0:0))*0.03;
      const X=x+s*px,HL=px-40*z;c.save();c.translate(X,hy);// post and hinge
      c.fillStyle=MS_INK;c.beginPath();c.roundRect(-9*z,0,18*z,y-hy+70*z,6*z);c.fill();const g=c.createLinearGradient(-7*z,0,7*z,0);g.addColorStop(0,'#fff0b0');g.addColorStop(0.5,'#ffc02e');g.addColorStop(1,'#a8620e');c.fillStyle=g;c.beginPath();c.roundRect(-6*z,3*z,12*z,y-hy+64*z,4*z);c.fill();
      c.scale(s,1);c.rotate(a);const M=K.mal(z);c.save();c.translate(-HL,0);c.fillStyle=MS_INK;c.beginPath();c.roundRect(0,-8*z,HL,16*z,7*z);c.fill();c.fillStyle='#b8743a';c.beginPath();c.roundRect(0,-5*z,HL,10*z,5*z);c.fill();c.fillStyle='rgba(255,230,180,0.5)';c.fillRect(0,-4*z,HL,2.4*z);c.drawImage(M,0,0,Math.round(108*z*DPR),M.height,-46*z,-60*z,108*z,120*z);c.restore();
      kC(c,0,0,13*z,MS_INK);kC(c,0,0,9.6*z,'#ffd23a');kC(c,0,0,4*z,'#a8620e');c.restore();}
    c.restore();
    c.save();c.beginPath();c.rect(0,-20,W,base+24);c.clip();c.translate(x,y+(1-k)*(H2)+hop);const S=K.cab(Q),sw=w+60*z,sh=284*z;
    // two arms, because he has two
    for(const s of [-1,1]){const a=Math.sin(Math.min(1,(b.lv||0))*Math.PI)*1.5,X=s*(w/2+2*z),tx=X+s*26*z,ty=-6*z-Math.cos(a)*56*z;for(const [lw,col] of [[13*z,MS_INK],[7*z,'#cfd8e8']]){c.lineWidth=lw;c.strokeStyle=col;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(X-s*8*z,4*z);c.lineTo(X+s*14*z,4*z);c.lineTo(tx,ty);c.stroke();}kC(c,tx,ty,14*z,MS_INK);kC(c,tx,ty,11*z,'#ff3a5a');kC(c,tx-3.6*z,ty-4*z,3.4*z,'rgba(255,255,255,0.85)');}
    c.drawImage(S,-sw/2,-sh/2,sw,sh);
    const ww=Math.min(100*z,p-26*z)-6*z,wh=76*z,St=K.strip(z),cell=74*z;
    for(let i=0;i<3;i++){const r=b.rl[i],X=(i-1)*p,s=bfLive(g).find(o=>o.j===i),m=s&&s.missAt?Math.max(0,1-(performance.now()-s.missAt)/260):0;c.save();c.translate(X+Math.sin(t*80)*4*m*z,-2*z);c.beginPath();c.roundRect(-ww/2,-38*z,ww,wh,8*z);c.clip();c.fillStyle='#fffaf0';c.fillRect(-ww/2,-38*z,ww,wh);
      const v=((r.p%6)+6)%6;for(const o of [-1,0,1]){const id=((Math.round(v)+o)%6+6)%6,d=Math.round(v)+o-v,Y=d*cell;c.drawImage(St,0,id*cell*DPR,St.width,cell*DPR,-46*z,Y-cell/2,92*z,cell);if(r.st==='spin'&&r.v>5){c.globalAlpha=0.35;c.drawImage(St,0,id*cell*DPR,St.width,cell*DPR,-46*z,Y-cell/2-14*z,92*z,cell);c.globalAlpha=1;}}
      let g2=c.createLinearGradient(0,-38*z,0,38*z);g2.addColorStop(0,'rgba(40,4,40,0.72)');g2.addColorStop(0.24,'rgba(40,4,40,0)');g2.addColorStop(0.76,'rgba(40,4,40,0)');g2.addColorStop(1,'rgba(40,4,40,0.72)');c.fillStyle=g2;c.fillRect(-ww/2,-38*z,ww,wh);
      if(r.st==='win'||r.st==='bad'){c.globalCompositeOperation='lighter';c.globalAlpha=(r.st==='win'?0.22:0.4)*(0.7+0.3*Math.sin(t*14));c.fillStyle=r.st==='win'?'#ffd23a':'#ff2a4a';c.fillRect(-ww/2,-38*z,ww,wh);c.globalAlpha=1;c.globalCompositeOperation='source-over';}
      c.fillStyle='rgba(255,255,255,0.22)';c.beginPath();c.moveTo(-ww/2,-38*z);c.lineTo(-ww*0.1,-38*z);c.lineTo(-ww*0.34,38*z);c.lineTo(-ww/2,38*z);c.fill();c.restore();
      // the lamps round it go out one by one: that is how long there is
      const N=16,fw=Math.min(108*z,p-20*z),lit=r.st==='spin'&&s?N*(1-(r.u||0)):r.st==='win'?N:0;for(let q=0;q<N;q++){const a=(q+0.5)/N,P2=2*(fw+90*z),dd=a*P2;let lx,ly;if(dd<fw/2){lx=dd;ly=-45*z;}else if(dd<fw/2+90*z){lx=fw/2;ly=-45*z+dd-fw/2;}else if(dd<fw*1.5+90*z){lx=fw/2-(dd-fw/2-90*z);ly=45*z;}else if(dd<fw*1.5+180*z){lx=-fw/2;ly=45*z-(dd-fw*1.5-90*z);}else{lx=-fw/2+(dd-fw*1.5-180*z);ly=-45*z;}const o=q<lit,hot=(r.u||0)>0.65&&r.st==='spin',al=r.st==='bad'?Math.sin(t*24)>0:o;ly-=2*z;kC(c,X+lx,ly,4.6*z,MS_INK);kC(c,X+lx,ly,3.2*z,al?(r.st==='bad'||hot?'#ff4a5a':r.st==='win'?'#8aff7a':'#fff2a0'):'#7a4a1a');if(al&&PERF.q<3)bfGlow(c,X+lx,ly,11*z,r.st==='bad'||hot?'#ff3a4a':r.st==='win'?'#6aff6a':'#ffc83a',0.5);}}
    // the row on top runs on its own, and wild when he loses
    const n=Math.max(9,Math.round(w/(30*z))),sp=b.wh?16:4;for(let i=0;i<n;i++){const lx=(i-(n-1)/2)*(w-46*z)/(n-1),m=Math.abs(i-(n-1)/2),o=(Math.floor(t*sp)+Math.round(m))%3===0;kC(c,lx,-82*z,6*z,MS_INK);kC(c,lx,-82*z,4.2*z,o?'#fff6b8':'#ff9a3a');if(o&&PERF.q<3)bfGlow(c,lx,-82*z,15*z,'#ffc83a',0.6);}
    c.restore();}},

/* ---------- 4. the tower ---------- */
cakeQueen:{n:b=>Math.min(Math.max(3,bfCount(b)),6,Math.max(3,Math.floor(H*0.29/BG_CH()))),max:()=>9,every:()=>0.16,act:null,arc:0,free:1,pin:1,noShadow:1,
  spot(i,n,s,e,b){const h=BG_CH(),l=s.lv||0,k=(l+0.5)*h,sw=Math.sin((s.T+b.t*0)*0+b.t*1.5)*(b.rush>0?2.4:1)*Math.pow(l+1,1.35)*1.5;return [e.bx+sw,bfFootOf(e)+12-k];},
  emit(s,b,g,e){s.bu=1;s.spawn=0.3;s.lv=null;b.tw=b.tw||0;AU.p('bBoing',{x:e.x,v:0.4});},
  tick(b,e,g,dt){const h=BG_CH(),L=bfLive(g).sort((a,z)=>a.si-z.si);bfStackStep(L.map((s,i)=>[s,i]),dt,h);const to=L.length*h;b.tv=b.tv||0;b.tw=b.tw||0;if(b.tw>to){b.tv+=1500*dt;b.tw-=b.tv*dt;if(b.tw<=to){b.tw=to;b.tsq=0.3;b.tv=0;if(!L.length){g.shake=Math.max(g.shake||0,0.3);bpPuff(e.x,bfFootOf(e),'#fff2e4',18,320,'smoke');AU.p('d_land',{x:e.x});}}}else b.tw=Math.min(to,b.tw+dt*420);b.tsq=Math.max(0,(b.tsq||0)-dt);const z=L.length||b.q>0?0.74:1;b.tz=(b.tz??1)+(z-(b.tz??1))*Math.min(1,dt*7);},
  body(e,b){const l=(b.tw||0)/BG_CH(),z=b.tz??1,q=Math.sin((b.tsq||0)/0.3*Math.PI)*0.12;return {dx:Math.sin(b.t*1.5)*(b.rush>0?2.4:1)*Math.pow(l+1,1.35)*1.5*(l>0?1:0),dy:-(b.tw||0),sx:z*(1+q),sy:z*(1-q),ro:l>0?Math.sin(b.t*1.5+0.5)*0.03:0};},
  dead(s,b,g){const w=BG_CW(s),h=BG_CH();bfFling(b,bgTier(s.sk,w,h),s.x,s.y,w+20,h+26,(s.si%2?-1:1)*rand(420,620),rand(-420,-260),(s.si%2?-1:1)*rand(2,5));bpPuff(s.x,s.y,'#ff8ac4',16,340,'drop');bpPuff(s.x,s.y,'#fff2e4',10,260,'smoke');},
  draw(c,s,t){const w=BG_CW(s),h=BG_CH(),S=bgTier(s.sk,w,h),q=Math.sin((s.sq||0)/0.22*Math.PI)*0.12,k=s.spawn>0?1-s.spawn*0.6:1,m=s.missAt?Math.max(0,1-(performance.now()-s.missAt)/260):0;c.save();c.translate(s.x+Math.sin(t*80)*4*m,s.y+h/2);c.scale((1+q)*k,(1-q)*k);c.drawImage(S,-w/2-10,-h-13,w+20,h+26);c.restore();}},

/* ---------- 5. he wears what he can get ---------- */
scrapKing:{free:1,max:b=>b.f<7?4:5,every:b=>bfDur(b,1.7,1),act:null,arc:0,box:[30,30],noShadow:1,size:1.05,
  dk(s,e){const U=bfU(e),a=s.si*2.4+0.6;return [e.x+Math.cos(a)*25*U,bfFootOf(e)-24*U+Math.sin(a)*15*U];},
  spot(i,n,s,e,b){if(!s.fr){const a=[0.1,0.9,0.02,0.98,0.3,0.7][i%6];s.fr=[a*W,i%6<4?bfFy(i%2?0.3:0.75):-40];s.sp=(i%2?1:-1);}const d=bfDur(b,11,6.5),u=Math.min(1,s.T/d),q=Math.pow(u,1.5),[X,Y]=BF.scrapKing.dk(s,e),sw=Math.sin(u*Math.PI)*90*s.sp;return [s.fr[0]+(X-s.fr[0])*q,s.fr[1]+(Y-s.fr[1])*q-sw];},
  emit(s,b){s.bu=1;s.spawn=0.4;},
  each(s,b,g,e){if(!s.dock&&s.T>=bfDur(b,11,6.5)){s.dock=1;s.ds=0.3;if(!(s.progress>0)&&g.target!==s){const w=bfWord(g,'word',Math.max(1,b.f-3));s.answer=w.answer;s.prompt=w.prompt;s.chars=Array.from(w.answer);bfDress(s,g,'seal');s.popAt=performance.now();}b.clk=0.25;g.shake=Math.max(g.shake||0,0.22);bpRing(s.x,s.y,s.r*2,'#e8f4ff',0.3,6);bpPuff(s.x,s.y,'#ffd86a',10,300,'spark');AU.p('bfClank',{x:s.x});}},
  pose(c,s){c.rotate(s.dock?Math.sin(s.si*3)*0.4:s.T*1.9*s.sp);},
  art(Q,s,T,p){bgJunk(Q.c,s.sk,T,p);},
  tick(b,e,g,dt){b.clk=Math.max(0,(b.clk||0)-dt);const on=bfLive(g).some(s=>!s.dock);b.suk=(b.suk||0)+((on?1:0)-(b.suk||0))*Math.min(1,dt*3);if(on&&(b.skT=(b.skT||0)-dt)<0){b.skT=2.4;AU.p('washSpin',{x:e.x,dur:2.2,v:0.4});}},
  body(e,b){const q=(b.clk||0)/0.25,k=b.suk||0;return {sx:1+0.1*Math.sin(q*Math.PI)+0.03*k*Math.sin(b.t*17),sy:1-0.08*Math.sin(q*Math.PI)+0.03*k*Math.cos(b.t*17),dx:k*Math.sin(b.t*60)*1.2};},
  back(c,b,g,t,e){const k=b.suk||0;if(!e||e.intro||k<0.03)return;const U=bfU(e),y=bfFootOf(e)-24*U;c.save();c.translate(e.x,y);c.lineCap='round';for(let i=0;i<9;i++){const u=1-((t*0.55+i/9)%1),r=U*(24+u*u*92),a=i*2.3-u*4.6;c.globalAlpha=0.55*k*Math.sin(u*Math.PI);c.strokeStyle=i%2?'#ffffff':'#bfe8ff';c.lineWidth=2+3.5*u;c.beginPath();c.ellipse(0,0,r,r*0.62,0,a,a+0.9);c.stroke();}c.restore();}},

/* ---------- 6. he built something ---------- */
yeti:{n:b=>Math.min(6,Math.max(4,bfCount(b))),max:()=>12,every:()=>0.1,act:null,arc:0,pin:1,free:1,noShadow:1,
  dim(b){const n=Math.max(4,b.n0||4),cols=Math.max(2,Math.min(Math.ceil(n/2),Math.floor((W-24)/112)));return {cols,w:Math.min(168,(W-24)/cols),h:clamp(H*0.082,46,70)};},
  spot(i,n,s,e,b){const D=BF.yeti.dim(b);if(s.co==null)s.co=((i%D.cols)+D.cols)%D.cols;return [e.bx+(s.co-(D.cols-1)/2)*D.w,bfFootOf(e)+D.h*0.62-((s.lv||0)+0.5)*(D.h-3)];},
  emit(s,b,g,e){s.bu=1;s.spawn=0.3;AU.p('a_icicleBreak',{x:s.x,v:0.3});},
  tick(b,e,g,dt){const D=BF.yeti.dim(b),L=bfLive(g),P=[];for(let k=0;k<D.cols;k++)L.filter(s=>s.co===k).sort((a,z)=>a.si-z.si).forEach((s,i)=>P.push([s,i]));bfStackStep(P,dt,D.h);
    // he is not going to watch it go
    if(b.q<=0&&L.length>1&&b.done>0&&b.done<b.n0-1&&(b.rp=(b.rp??8)-dt)<0){b.rp=bfDur(b,15,9);if((b.rpN=(b.rpN||0)+1)<=(b.act%2)){const co=[...Array(D.cols).keys()].sort((x,y)=>L.filter(s=>s.co===x).length-L.filter(s=>s.co===y).length)[0],s=bfMake(e,g,b.n0+20+b.rpN);s.co=co;s.lv=3;s.bu=1;s.spawn=0.3;b.done--;e.hurtT=0;AU.p('blizzard',{x:e.x,dur:0.8});bpPuff(e.x,e.y,'#ffffff',14,300,'flake');}}},
  draw(){},
  front(c,b,g,t,e){if(!e)return;const D=BF.yeti.dim(b),L=bfLive(g).sort((a,z)=>(a.lv||0)-(z.lv||0));for(const s of L){const S=bgIce(s.sk,s.phase||0,D.w,D.h),q=Math.sin((s.sq||0)/0.22*Math.PI)*0.08,k=s.spawn>0?1-s.spawn*0.5:1,m=s.missAt?Math.max(0,1-(performance.now()-s.missAt)/260):0,p=s.progress/s.chars.length;c.save();c.translate(s.x+Math.sin(t*80)*(4*m+p*1.4),s.y+D.h/2);c.scale((1+q)*k,(1-q)*k);c.drawImage(S,-D.w/2-8,-D.h-8,D.w+16,D.h+16);if(p>0){c.translate(0,-D.h/2);giShatter(c,D.w*0.9,D.h*0.9,p*0.8,s.si*2+1,'rgba(20,60,130,0.85)','rgba(255,255,255,0.95)');}c.restore();}},
  dead(s,b){const D=BF.yeti.dim(b);bpPuff(s.x,s.y,'#9fe6ff',18,440,'shard');bpPuff(s.x,s.y,'#ffffff',10,240,'flake');bfFling(b,bgIce(s.sk,2,D.w,D.h),s.x,s.y,D.w*0.7,D.h*0.7,rand(-320,320),rand(-420,-240));AU.p('a_icicleBreak',{x:s.x});}},

/* ---------- 7. somebody up there is holding him ---------- */
puppet:{max:()=>9,every:()=>0.12,act:null,arc:0,free:1,pin:1,noShadow:1,
  at(i,n){return n<2?0:(i-(n-1)/2)/((n-1)/2);},
  top(b,e,k){return [e.bx+Math.sin(b.t*0.8)*14+k*Math.min(W*0.3,330),104+Math.sin(b.t*0.8+k)*5];},
  bot(b,e,k){const U=bfU(e),P=BF.puppet.body(e,b);return [e.x+P.dx+k*15*U,bfFootOf(e)+P.dy-(30-Math.abs(k)*7)*U];},
  spot(i,n,s,e,b){const k=BF.puppet.at(i,n),T=BF.puppet.top(b,e,k),B=BF.puppet.bot(b,e,k),u=i%2?0.6:0.22;return [T[0]+(B[0]-T[0])*u*0.72,T[1]+(B[1]-T[1])*u];},
  emit(s,b,g,e){s.bu=1;s.spawn=0.3;AU.p('strings',{x:e.x,v:0.4});},
  tick(b,e,g,dt){const n=Math.max(1,b.n0||1),L=bfLive(g).length+(b.q||0),to=b.st==='shut'&&L?0.35+0.65*L/n:0;b.hg=b.hg||0;if(b.hg>to){b.hv=(b.hv||0)+(to?3:9)*dt;b.hg=Math.max(to,b.hg-b.hv*dt);if(b.hg===to){b.hv=0;if(!to){g.shake=Math.max(g.shake||0,0.35);bpPuff(e.x,bfFootOf(e),'#e8c890',18,320,'smoke');AU.p('bBones',{x:e.x});}}}else b.hg=Math.min(to,b.hg+dt*1.6);if(b.cut){for(const q of b.cut)q.t+=dt;b.cut=b.cut.filter(q=>q.t<1.2);}},
  body(e,b){const h=b.hg||0,lop=(b.lop||0);return {dx:Math.sin(b.t*1.7)*16*h,dy:-h*e.r*1.15+Math.abs(Math.sin(b.t*3.4))*7*h,ro:Math.sin(b.t*1.7+0.4)*0.07*h+lop*0.16*(h>0?1:0),sx:1,sy:h>0?1:0.96};},
  draw(){},
  back(c,b,g,t,e){if(!e||e.intro||!(b.hg>0.02)&&!b.cut)return;const n=Math.max(1,b.n0||1),K=BF.puppet,a=Math.min(1,(b.hg||0)*4),x=e.bx+Math.sin(b.t*0.8)*14,w=Math.min(W*0.3,330);
    // the crossbar, and whose hand it is
    c.save();c.translate(0,-120*(1-a));bgHand(c,x,96,Math.sin(b.t*0.8)*0.05,w);c.restore();const L=bfLive(g);c.save();c.globalAlpha=a;for(const s of L){const k=K.at(s.si,n),T=K.top(b,e,k),B=K.bot(b,e,k),p=s.progress/s.chars.length,j=Math.sin(t*50+s.si)*(1+p*4);for(const [lw,col] of [[4.6,'rgba(40,14,30,0.8)'],[2.2,'#fff0d8']]){c.lineWidth=lw;c.strokeStyle=col;c.beginPath();c.moveTo(T[0],T[1]);c.quadraticCurveTo((T[0]+B[0])/2+j*(p>0?1:0),(T[1]+B[1])/2,B[0],B[1]);c.stroke();}
      if(p>0){c.strokeStyle='#fff0d8';c.lineWidth=1.4;for(let i=0;i<Math.ceil(p*6);i++){const X=s.x+(srand(i+s.si)-0.5)*16,Y=s.y+30+(srand(i*3)-0.5)*20;c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo(X+9*(i%2?1:-1),Y-4,X+13*(i%2?1:-1),Y+4);c.stroke();}}}
    if(b.cut)for(const q of b.cut){const T=K.top(b,e,q.k);c.globalAlpha=a*Math.max(0,1-q.t/1.2);c.lineWidth=2.4;c.strokeStyle='#fff0d8';c.beginPath();c.moveTo(...T);c.quadraticCurveTo(T[0]+Math.sin(q.t*9)*40,T[1]+50,T[0]+Math.sin(q.t*9+1)*56,T[1]+90);c.stroke();c.beginPath();const y=q.y+q.t*q.t*700;c.moveTo(q.x,y);c.quadraticCurveTo(q.x+40,y+30,q.x-10+30*Math.sin(q.t*8),y+90);c.stroke();}c.restore();},
  dead(s,b){const k=BF.puppet.at(s.si,Math.max(1,b.n0));(b.cut||(b.cut=[])).push({k,x:s.x,y:s.y,t:0});b.lop=clamp((b.lop||0)+(k>0?-0.4:0.4),-1,1);bpPuff(s.x,s.y,'#fff0d8',12,300,'star');}},

/* ---------- 8. these go out on their own ---------- */
drMolar:{n:b=>Math.min(8,Math.max(4,bfCount(b))),max:()=>9,every:()=>0.08,act:null,arc:0,free:1,pin:1,noShadow:1,
  J(b,e){const {px,py}=playerPos(),u=clamp(b.jw||0,0,1),h=Math.abs(Math.sin(b.t*4.2)),z=0.78+0.26*u,n=Math.max(1,b.n0||1),up=Math.ceil(n/2),w=Math.min(112,(W-90)/up);return {x:e.bx+(px-e.bx)*u+Math.sin(b.t*2.1)*10,y:bfFootOf(e)-24+(py-118-bfFootOf(e)+24)*u-h*14,z,op:16+26*h+(b.bit>0?40*Math.sin(b.bit/0.4*Math.PI):0),up,lo:n-up,w:w*z,n};},
  spot(i,n,s,e,b){const J=BF.drMolar.J(b,e),top=i<J.up,k=top?i:i-J.up,m=top?J.up:J.lo;return [J.x+(k-(m-1)/2)*J.w,J.y+(top?-1:1)*(J.op/2+25*J.z)];},
  emit(s){s.bu=1;s.spawn=0.3;},start(b){b.jw=0;b.jt={};b.bit=0;AU.p('bBones',{x:W/2});},
  tick(b,e,g,dt){if(b.st!=='shut'||!b.n0||!(bfLive(g).length||b.q>0)){b.jo=(b.jo||0)-dt*3;if(b.jo<0)b.jo=0;return;}b.jo=Math.min(1,(b.jo||0)+dt*3);b.bit=Math.max(0,(b.bit||0)-dt);b.jw=Math.min(1,(b.jw||0)+dt*g.slow/bfDur(b,21,12));const q=Math.floor(b.t*4.2/Math.PI);if(q!==b.jq){b.jq=q;AU.p('bBones',{x:W/2,v:0.3});}
    if(b.jw>=1){b.jw=0.22;b.bit=0.4;const {px,py}=playerPos(),L=bfLive(g)[0];hitPlayer({dead:false,boss:false,spell:false,type:L?L.type:0,x:px,y:py-40,r:24,answer:L?L.answer:'',prompt:null,look:null});bpPuff(px,py-40,'#fff6dc',14,340,'shard');}},
  draw(){},
  front(c,b,g,t,e){if(!e||e.intro||!(b.jo>0))return;const J=BF.drMolar.J(b,e),L=bfLive(g),W2=J.up*J.w+44*J.z,z=J.z;c.save();c.globalAlpha=Math.min(1,b.jo*1.5);const sh=W2*0.6;c.drawImage(softSpr('foot',0,'rgba(36,10,72,0.55)','rgba(36,10,72,0.28)','rgba(36,10,72,0)'),J.x-sh,J.y+J.op/2+92*z-sh*0.13,sh*2,sh*0.3);
    // the hinge at both ends, then the lower half, then the upper one
    for(const k of [-1,1]){const X=J.x+k*(W2/2-8*z);c.lineCap='round';for(const [lw,col] of [[15*z,C.ink],[9*z,'#b8c6d2'],[3*z,'#ffffff']]){c.lineWidth=lw;c.strokeStyle=col;c.beginPath();c.moveTo(X,J.y-J.op/2-52*z);c.quadraticCurveTo(X+k*34*z,J.y,X,J.y+J.op/2+52*z);c.stroke();}}
    for(const top of [0,1]){const S=bgGum(W2,z);c.save();c.translate(J.x,J.y+(top?-1:1)*(J.op/2+52*z));if(top)c.scale(1,-1);c.drawImage(S,-W2/2-8,-40*z,W2+16,80*z);c.restore();
      const m=top?J.up:J.lo;for(let k=0;k<m;k++){const i=top?k:J.up+k,s=L.find(o=>o.si===i),X=J.x+(k-(m-1)/2)*J.w,Y=J.y+(top?-1:1)*(J.op/2+25*z);if(!s){if(b.q>0)continue;c.fillStyle='#5a0a22';c.beginPath();c.ellipse(X,Y+(top?-1:1)*24*z,J.w*0.3,9*z,0,0,TAU);c.fill();c.fillStyle='#c81e3a';c.beginPath();c.ellipse(X,Y+(top?-1:1)*22*z,J.w*0.2,5*z,0,0,TAU);c.fill();const v=(t*0.8+i*0.37)%1;if(top){c.beginPath();c.arc(X,Y-16*z+v*60,3.4*(1-v*0.4),0,TAU);c.fill();}continue;}
        const p=s.progress/s.chars.length,S2=bgTooth(s.sk,J.w,z),h=66*z;c.save();c.translate(X+Math.sin(t*70)*p*3,Y+(top?1:-1)*p*8);c.rotate(Math.sin(t*50+i)*p*0.07);if(top)c.scale(1,-1);c.drawImage(S2,-J.w/2,-h/2,J.w,h);c.restore();}}c.restore();},
  dead(s,b){const z=0.9;bfFling(b,bgTooth(s.sk,100,z),s.x,s.y,90,66*z,rand(-300,300),rand(-520,-340));bpPuff(s.x,s.y,'#c81e3a',10,280,'drop');b.jw=Math.max(0,(b.jw||0)-0.05);AU.p('toothPull',{x:s.x});}},

/* ---------- 9. he is writing about you ---------- */
tome:{n:b=>Math.min(7,Math.max(3,bfCount(b))),max:()=>9,every:()=>0,act:null,arc:0,free:1,pin:1,noShadow:1,
  start(b){b.fu=1;b.ln=null;AU.p('scribble',{x:W/2,dur:1});},emit(s,b){s.bu=1;s.spawn=0.4;s.shut=true;},
  lay(b){const L=b.ln||(b.ln=[]);return L;},
  spot(i,n,s,e,b){const P=(b.pos||{})[i];return P||[e.bx,bfFy(0.4)];},
  tick(b,e,g,dt){const L=bfLive(g).sort((a,z)=>a.si-z.si);b.so=clamp((b.so||0)+(b.st==='shut'&&L.length?dt*3.4:-dt*3),0,1);if(!L.length||b.q>0)return;for(const s of L){s.shut=s!==L[0];(b.ln||(b.ln=[]))[s.si]=s.prompt&&g.mode==='learn'?s.prompt:s.answer;}
    ctx.font=`900 20px ${FONT_W}`;const N=b.ln,wd=N.map(w=>ctx.measureText(w||'').width+34),max=Math.min(W-70,980),R=[[]];let w=0;N.forEach((_,i)=>{if(w+wd[i]>max&&R[R.length-1].length){R.push([]);w=0;}R[R.length-1].push(i);w+=wd[i];});b.pos={};b.rows=R.length;b.sw=0;R.forEach((r,j)=>{const tot=r.reduce((a,i)=>a+wd[i],0);b.sw=Math.max(b.sw,tot);let x=e.bx-tot/2;for(const i of r){const X=x+wd[i]/2;b.pos[i]=[X,bfFy(0.34)+j*46+Math.sin(X*0.008+b.t*1.4)*7];x+=wd[i];}});
    // the fuse
    const all=N.join('').length;b.fu-=dt*g.slow/(3+all/bfCps(b.f)*1.75);if((b.fzT=(b.fzT||0)-dt)<0){b.fzT=0.5;AU.p('a_crackle',{x:W/2,v:0.3});}
    if(b.fu<=0){b.fu=1;for(const s of L)if(!(s.progress>0)){bfRe(s,g);b.ln[s.si]=s.answer;}for(let i=0;i<2;i++)bfShot(e,b,{at:[e.x+(i?60:-60),e.y],look:'page'});AU.p('scribble',{x:e.x,dur:1});g.shake=Math.max(g.shake||0,0.3);bpRing(e.x,bfFy(0.34),300,'#c86aff',0.5,9);}},
  draw(){},
  front(c,b,g,t,e){const k=bfE2(b.so||0);if(!e||!(k>0.01)||!b.pos)return;const L=bfLive(g),w=(b.sw||400)*k+46,h=b.rows*46+30,y=bfFy(0.34)-32,x=e.bx-w/2,wv=X=>Math.sin(X*0.008+b.t*1.4)*7;c.save();c.lineJoin=c.lineCap='round';
    const P=()=>{c.beginPath();for(let i=0;i<=16;i++){const X=x+w*i/16;i?c.lineTo(X,y+wv(X)):c.moveTo(X,y+wv(X));}for(let i=16;i>=0;i--){const X=x+w*i/16;c.lineTo(X,y+h+wv(X)+(i%2?3:0));}c.closePath();};P();c.lineWidth=7;c.strokeStyle=C.ink;c.stroke();const G2=c.createLinearGradient(0,y,0,y+h);G2.addColorStop(0,'#fff4d2');G2.addColorStop(0.7,'#f0dca8');G2.addColorStop(1,'#c89a5a');c.fillStyle=G2;c.fill();c.save();P();c.clip();c.strokeStyle='rgba(120,70,40,0.25)';c.lineWidth=1.4;for(let j=0;j<b.rows;j++){c.beginPath();for(let i=0;i<=16;i++){const X=x+w*i/16;c.lineTo(X,y+46*j+48+wv(X));}c.stroke();}for(let i=0;i<9;i++){c.fillStyle='rgba(120,60,30,0.1)';c.beginPath();c.arc(x+w*srand(i*3),y+h*srand(i*5),8+16*srand(i),0,TAU);c.fill();}
    c.font=`900 19px ${FONT_W}`;c.textAlign='center';(b.ln||[]).forEach((tx,i)=>{const p=b.pos[i];if(!p)return;const s=L.find(o=>o.si===i);if(s&&!s.shut)return;c.fillStyle=s?'rgba(70,30,80,0.62)':'rgba(150,60,30,0.55)';c.fillText(tx,p[0],p[1]+7);if(!s){const q=c.measureText(tx).width/2+6;c.strokeStyle='#c8302a';c.lineWidth=3.4;c.beginPath();c.moveTo(p[0]-q,p[1]+2);c.quadraticCurveTo(p[0],p[1]-5+(i%2)*9,p[0]+q,p[1]);c.stroke();}});c.textAlign='left';c.restore();
    // rolled ends, and what is left of the time burning along the bottom
    for(const s of [-1,1]){const X=e.bx+s*w/2,Y=y+wv(X);rr(c,X-10,Y-12,20,h+24,9);c.fillStyle='#e8cc92';c.fill();c.lineWidth=4;c.strokeStyle=C.ink;c.stroke();c.fillStyle='rgba(110,60,30,0.45)';rr(c,X+(s>0?1:-7),Y-6,6,h+12,3);c.fill();for(const q of [0,1]){c.beginPath();c.arc(X,Y+(q?h+17:-17),8,0,TAU);c.fillStyle='#e0a83a';c.fill();c.stroke();}}
    if(L.length){const X0=x+20,X1=x+20+(w-40)*clamp(b.fu,0,1),Y=X=>y+h+9+wv(X);for(const [lw,col] of [[7,C.ink],[3.4,'#c89a6a']]){c.lineWidth=lw;c.strokeStyle=col;c.beginPath();for(let i=0;i<=12;i++){const X=X0+(X1-X0)*i/12;c.lineTo(X,Y(X));}c.stroke();}bfGlow(c,X1,Y(X1),34+8*Math.sin(t*30),'#ff9a3a',1);for(let i=0;i<7;i++){const a=srand(Math.floor(t*22)+i)*TAU,r=7+13*srand(i+Math.floor(t*22)*3);c.strokeStyle=i%2?'#fff6c0':'#ffb02a';c.lineWidth=2.2;c.beginPath();c.moveTo(X1+Math.cos(a)*3,Y(X1)+Math.sin(a)*3);c.lineTo(X1+Math.cos(a)*r,Y(X1)+Math.sin(a)*r);c.stroke();}}c.restore();},
  dead(s,b){bpPuff(s.x,s.y,'#2a1244',14,300,'drop');bpPuff(s.x,s.y,'#ffb84a',10,260,'ember');AU.p('scribble',{x:s.x,dur:0.3});}},

/* ---------- 10. from outside the picture ---------- */
kraken:{free:1,max:b=>b.act<2?2:3,every:b=>bfDur(b,2.2,1.2),act:null,arc:0,noShadow:1,size:1,
  spot(i,n,s,e,b){const {px,py}=playerPos();if(!s.fr){const F=[[-70,0.72],[W+70,0.7],[W*0.16,1.1],[W*0.84,1.1],[-70,0.44],[W+70,0.42]];b.kf=((b.kf??-1)+1)%6;const q=F[b.kf];s.fr=[q[0],q[1]*H];}const u=clamp(s.T/bfDur(b,13,8),0,1),v=0.14+0.86*u,sd=Math.sign(s.fr[0]-px)||1,X=px+sd*54,Y=py-40,dx=X-s.fr[0],dy=Y-s.fr[1],L=Math.hypot(dx,dy)||1,o=Math.sin(s.T*1.9+i)*46*(1-u);return [s.fr[0]+dx*v-dy/L*o,s.fr[1]+dy*v+dx/L*o];},
  emit(s){s.bu=1;s.spawn=0.3;s.T=0;AU.p('tentacle',{x:s.fr&&s.fr[0]<W/2?0:W});},
  // every letter makes it flinch
  each(s,b,g){if(s.progress!==s._p){if(s.progress>(s._p||0))s.T=Math.max(0,s.T-0.4);s._p=s.progress;s.fl=0.16;}s.fl=Math.max(0,(s.fl||0)-0.016);if(s.T>=bfDur(b,13,8)){(b.rt||(b.rt=[])).push({a:s.fr,x:s.x,y:s.y,t:0,si:s.si});bfHurt(s,g);}},
  tick(b,e,g,dt){if(b.rt){for(const r of b.rt)r.t+=dt*2.2;b.rt=b.rt.filter(r=>r.t<1);if(!b.rt.length)b.rt=null;}},
  draw(c,s,t){if(!s.fr)return;bgArm(c,s.fr[0],s.fr[1],s.x,s.y,Math.max(17,s.r*0.95),t,s.si,s.fl>0?1:0);},
  front(c,b,g,t){if(b.rt)for(const r of b.rt){const u=1-bfE2(r.t);bgArm(c,r.a[0],r.a[1],r.a[0]+(r.x-r.a[0])*u,r.a[1]+(r.y-r.a[1])*u-Math.sin(r.t*Math.PI)*90,26,t*2.4,r.si,r.t<0.2?1:0);}},
  dead(s,b){if(s.fr)(b.rt||(b.rt=[])).push({a:s.fr,x:s.x,y:s.y,t:0,si:s.si});bpPuff(s.x,s.y,'#1a0a3a',16,380,'drop');bpPuff(s.x,s.y,'#8ae0ff',14,340,'drop');AU.p('tentacle',{x:s.x});}},

/* ---------- 11. the nest ---------- */
widow:{max:()=>9,every:b=>bfDur(b,0.8,0.42),act:null,arc:0,free:1,size:0.96,
  at(i){const R=[[0,1],[-1,1],[1,1],[-0.5,0],[0.5,0],[-1.5,0],[1.5,0],[0,-1]][i%8];return [R[0]*Math.min(150,W*0.17),R[1]*70];},
  spot(i,n,s,e){const [x,y]=BF.widow.at(i);return [e.bx+x+Math.sin(s.T*1.2+i)*1.5,bfFy(0.3)+y*(H<720?0.8:1)-20];},
  emit(s,b,g,e){s.x0=e.x;s.y0=e.y+e.r;s.hT=bfDur(b,16,9.5)+(s.si||0)*0.9;AU.p('split',{x:e.x});},pose(c,s){const h=clamp(s.T/(s.hT||12),0,1);c.rotate(Math.sin(s.T*(4+h*16))*0.03*(1+h*4));},
  each(s,b,g){if(s.T>s.hT){for(const k of [-1,1]){const m=makeEnemy(pickItem('small'),false,'small',{type:bpType(k<0?'tick':'spider'),at:[bpX(s.x+k*30),Math.max(s.y-10,H*0.3)],child:true});m.child=true;m.hidden=false;m.spawn=0.5;m.caster=false;m.hoverY=null;}bpPuff(s.x,s.y,'#ece2f4',18,380,'star');bpPuff(s.x,s.y,'#c81e8a',10,300,'drop');AU.p('hatch',{x:s.x});s.dead=true;if(g.target===s)g.target=null;b.done++;}},
  art(Q,s,T,p){const c=Q.c,h=clamp(T/(s.hT||12),0,1),k=Math.sin(T*(4+h*14)+s.si)*(0.03+h*0.07);c.save();c.scale(1+k,1-k*0.6);kS(c,kM([[0,-25],[8,-19],[14,-6],[14,8],[8,20],[0,25]]),h>0.75&&Math.sin(T*16)>0?'#ffb0d0':'#ece2f4',1.7,{inner:()=>{c.fillStyle=`rgba(200,40,140,${0.12+0.5*h})`;c.beginPath();c.ellipse(0,3,10,15,0,0,TAU);c.fill();c.strokeStyle='rgba(40,8,50,0.75)';c.lineWidth=2;for(const q of [-1,1])for(let i=0;i<3;i++){c.beginPath();c.moveTo(q*2,i*5-3);c.quadraticCurveTo(q*(9+Math.sin(T*8+i)*2*h),i*5-10,q*(8+Math.sin(T*9+i)*3*h),i*6+2);c.stroke();}kC(c,0,2,4.4,'rgba(40,8,50,0.8)',6);}});for(const L of [[[-13,-9],[0,-4],[13,-11]],[[-14,2],[0,8],[14,0]],[[-11,14],[0,18],[12,11]],[[-9,-18],[4,-12],[12,-3]],[[10,-17],[-4,-6],[-14,6]],[[12,4],[-2,10],[-9,19]]])kL(c,L,1.1,'rgba(150,120,180,0.75)');kShine(c,-6,-13,2.4,4.6,0.3);if(h>0.5)kL(c,[[3,-14],[-1,-6],[4,1],[0,9]].slice(0,2+Math.ceil((h-0.5)*4)),1+h*1.6,'#5a0a3a');c.restore();},
  tick(b,e,g,dt){const on=b.st==='shut'&&(bfLive(g).length>0||b.q>0);b.ns=clamp((b.ns||0)+(on?dt*2.4:-dt*1.6),0,1);},
  back(c,b,g,t,e){const k=bfE2(b.ns||0);if(!e||k<0.01)return;const w=Math.min(620,W*0.7),h=250,S=bgPic('nest',w,h,x=>bgNest(x,w,h));c.save();c.globalAlpha=k;c.translate(e.bx,bfFy(0.3)+16);c.scale(k,k);c.drawImage(S,-w/2,-h/2,w,h);c.restore();},
  dead(s){bpPuff(s.x,s.y,'#ece2f4',18,320,'star');bpPuff(s.x,s.y,'#c81e8a',10,280,'drop');AU.p('snowSplat',{x:s.x});}},

/* ---------- 12. where did it go ---------- */
lich:{n:b=>b.act<2?1:2,max:()=>0,every:()=>9,act:null,arc:0,free:1,box:[24,34],size:1.12,
  start(b,e,g){b.q=0;b.sh=null;b.shW=0.2;},busy:b=>b.done<b.n0,
  spot(i,n,s,e,b){const m=n,sp=Math.min(170,(W-120)/m),X=q=>e.bx+(q-(m-1)/2)*sp,Y=bfFy(0.24),a=s.sl??i;if(s.mv){const u=bfE2(s.mv.t),x=X(s.mv.f)+(X(a)-X(s.mv.f))*u;return [x,Y+Math.sin(u*Math.PI)*(s.mv.up?-46:46)];}return [X(a),Y];},
  tick(b,e,g,dt){const L=bfLive(g);if(b.st!=='shut'||b.gap>0||b.done>=b.n0){b.sh=null;return;}
    if(!b.sh){if((b.shW-=dt)>0||L.length)return;const n=Math.min(5,Math.floor((W-60)/110),3+(b.act>=1?1:0)+(b.act>=4?1:0));const A=[];for(let i=0;i<n;i++){const s=bfMake(e,g,i,n);s.shut=true;s.sl=i;s.spawn=0.4+i*0.08;s.bu=1;A.push(s);}A[Math.floor(Math.random()*n)].soul=true;b.sh={ph:'show',t:0,k:0,n:4+b.act+Math.floor(b.f/7)};AU.p('soulFree',{x:e.x});return;}
    const h=b.sh;h.t+=dt*g.slow;for(const s of L)if(s.mv){s.mv.t+=dt*g.slow/h.d;if(s.mv.t>=1)s.mv=null;}
    if(h.ph==='show'){if(h.t>1.5){h.ph='mix';h.t=0;AU.p('bfClank',{x:W/2});}}
    else if(h.ph==='mix'){if(L.some(s=>s.mv))return;if(h.k>=h.n){h.ph='pick';h.t=0;for(const s of L)s.shut=false;AU.p('bfHurl',{id:b.id,x:W/2,k:'soul'});return;}h.k++;h.d=Math.max(0.2,0.46-b.f*0.008-h.k*0.014);bfSwap2(L);AU.p('mote',{x:W/2,v:0.8});}
    // dawdle and he does it again, words and all
    else if(h.t>bfDur(b,9,6)&&!(g.target&&g.target.seal)&&L.length>1&&!L.some(s=>s.progress>0)){h.t=0;h.d=0.4;bfSwap2(L);AU.p('whispers',{x:W/2,dur:0.6});}},
  draw(c,s,t){const b=G.bf,h=b.sh,z=s.r/20,show=h&&h.ph==='show'&&s.soul?h.t:9,lid=show<1.5?(show<0.3?show/0.3:show<1.1?1:1-(show-1.1)/0.3):0,k=clamp(lid,0,1),m=s.missAt?Math.max(0,1-(performance.now()-s.missAt)/260):0,p=s.progress/s.chars.length;
    const w=s.r*1.4;c.save();c.globalAlpha=0.55*(1-Math.min(1,s.spawn||0));c.drawImage(softSpr('foot',0,'rgba(36,10,72,0.55)','rgba(36,10,72,0.28)','rgba(36,10,72,0)'),s.x-w,s.y+s.r*1.12-w*0.26,w*2,w*0.52);c.restore();
    c.save();c.translate(s.x+Math.sin(t*80)*4*m+Math.sin(t*50)*p*2,s.y);c.scale(z*(1-(s.spawn||0)*0.5),z*(1-(s.spawn||0)*0.5));if(s.mv)c.rotate(Math.sin(s.mv.t*Math.PI)*0.12);const S=bgPic('urn'+s.sk,60,76,x=>bgUrn(x,s.sk,0));c.drawImage(S,-30,-38,60,76);
    if(k>0){bfGlow(c,0,-18,42,'#4affb8',k);if(show<1.1){const v=clamp((show-0.35)/0.6,0,1);c.save();c.translate(Math.sin(v*9)*7*(1-v),-52+v*36);c.scale(1-v*0.45,1-v*0.45);bfBall(c,'soul',['#0a4a3a','#8affd8','#ffffff'],8,t);c.restore();}}const S2=bgPic('lid'+s.sk,60,40,x=>bgUrn(x,s.sk,1));c.save();c.translate(k*16,-19-k*16);c.rotate(k*0.7);c.drawImage(S2,-30,-20,60,40);c.restore();c.restore();
    if(!(k>0))bfGlow(c,s.x,s.y-6,s.r*2.6,'#4affb8',0.3+0.08*Math.sin(t*5+s.si));},
  live2:null,
  dead(s,b,g){bpPuff(s.x,s.y,'#8a7a9a',16,360,'shard');if(s.soul){bpPuff(s.x,s.y,'#4affb8',26,420,'star');AU.p('soulFree',{x:s.x});for(const o of bfLive(g,s)){o.dead=true;if(g.target===o)g.target=null;bpPuff(o.x,o.y,'#8a7a9a',9,240,'shard');}b.sh=null;b.shW=0.7;}
    else{b.done--;g.shake=Math.max(g.shake||0,0.25);AU.p('whispers',{x:s.x,dur:1});for(let i=0;i<(b.act>2?2:1);i++)bfShot(s,b,{at:[s.x+i*40-20,s.y-s.r]});}}},

/* ---------- 13. a game for two ---------- */
demon:{n:b=>3+Math.min(3,b.act),max:b=>b.act>=4?2:1,every:()=>0.15,act:null,arc:0,free:1,noShadow:1,
  D:b=>bfDur(b,11,6.4)/(1+0.09*(b.done||0)),busy:b=>!!b.vl,
  spot(i,n,s,e,b){const {px,py}=playerPos();if(!s.hd)s.hd=[e.x+(i%2?-1:1)*bfU(e)*24,e.y-e.r*0.9,(i%2?-1:1)*rand(0.5,1)];const u=clamp(s.T/BF.demon.D(b),0,1),q=u*0.55+u*u*0.45;return [s.hd[0]+(px-s.hd[0])*q+Math.sin(u*Math.PI)*W*0.17*s.hd[2],s.hd[1]+(py-50-s.hd[1])*q-Math.sin(u*Math.PI)*30];},
  emit(s,b,g,e){s.bu=1;s.spawn=0.2;s.r*=1+0.1*Math.min(5,b.done||0);if(b.done>=2){const w=bfWord(g,'word',b.f);s.answer=w.answer;s.prompt=w.prompt;s.chars=Array.from(w.answer);bfDress(s,g,'seal');}e.lunge0=0.5;AU.p('bfHurl',{id:b.id,x:e.x,k:'fire'});g.shake=Math.max(g.shake||0,0.15);},
  each(s,b,g,e,dt){if(Math.random()<dt*24)bpPuff(s.x,s.y,'#ff7a1a',2,120,'ember');if(s.T>=BF.demon.D(b))bfHurt(s,g);},
  tick(b,e,g,dt){if(b.vl){const v=b.vl;v.t+=dt/0.34;if(v.t>=1){b.vl=null;const last=b.done>=b.n0;bpPuff(e.x,e.y,'#ff7a1a',last?40:14,last?560:340,'ember');bpRing(e.x,e.y,e.r*(last?6:3),'#ffd08a',0.4,last?14:7);g.shake=Math.max(g.shake||0,last?0.6:0.2);e.hurtT=0.35;AU.p(last?'a_lavapop':'bfClank',{x:e.x});b.emT=0.32;}}},
  draw(c,s,t){const b=G.bf,k=s.r*1.05,p=s.progress/s.chars.length,m=s.missAt?Math.max(0,1-(performance.now()-s.missAt)/260):0;c.save();c.translate(s.x+Math.sin(t*80)*5*m,s.y);c.scale(1-(s.spawn||0)*0.6,1-(s.spawn||0)*0.6);bfBall(c,'fire',['#5a0a0a',p>0?'#ff5a1a':'#ff7a1a','#fff2a0'],k,t,s.si);c.save();c.scale(k/20,k/20);c.rotate(Math.sin(t*3)*0.2);rkSkull(c,12,{col:'#5a1408'});c.restore();c.restore();},
  front(c,b,g,t,e){if(!b.vl||!e)return;const v=b.vl,q=v.t*v.t,x=v.x+(e.x-v.x)*q,y=v.y+(e.y-e.r*0.6-v.y)*q-Math.sin(v.t*Math.PI)*50;for(let i=4;i>=0;i--){const u=Math.max(0,v.t-i*0.07),r=u*u;c.save();c.globalAlpha=i?0.3*(1-i/5):1;c.translate(v.x+(e.x-v.x)*r,v.y+(e.y-e.r*0.6-v.y)*r-Math.sin(u*Math.PI)*50);bfBall(c,'fire',['#0a3a6a','#5ac8ff','#ffffff'],v.r*(i?0.8:1),t,i);c.restore();}},
  dead(s,b){b.vl={x:s.x,y:s.y,r:s.r,t:0};bpPuff(s.x,s.y,'#8ae0ff',16,360,'star');bpRing(s.x,s.y,s.r*3,'#bff0ff',0.3,8);}},

/* ---------- 14. it looks back, several times ---------- */
voidEye:{n:b=>Math.min(6,Math.max(3,bfCount(b)-1)),max:()=>9,every:()=>0.14,act:null,arc:0,free:1,noShadow:1,size:1.25,glow:null,
  R(b,e,i){const n=(b.n0||3)+1,a=(i+(b.ro||0))/n*TAU+b.t*0.22-Math.PI/2;return [e.bx+Math.cos(a)*Math.min(W*0.33,470),bfFy(0)-H*0.16+Math.sin(a)*H*0.155,Math.sin(a)];},
  spot(i,n,s,e,b){return BF.voidEye.R(b,e,i);},
  emit(s,b,g,e){s.x0=e.x;s.y0=e.y;AU.p('voidCrack',{x:e.x,v:0.3});},
  tick(b,e,g,dt){const on=b.st==='shut'&&(bfLive(g).length||b.q>0);b.sp=clamp((b.sp||0)+(on?dt*2:-dt*3.4),0,1);b.gl=Math.max(0,(b.gl||0)-dt);if(on&&b.q<=0&&(b.jp=(b.jp??4)-dt)<0&&!(g.target&&g.target.progress>0)){b.jp=bfDur(b,5.2,3.4);b.ro=(b.ro||0)+1+Math.floor(Math.random()*Math.max(1,b.n0-1));b.gl=0.3;AU.p('a_rift',{x:W/2,v:0.4});}},
  body(e,b){const k=bfE2(b.sp||0);if(k<0.001)return null;const [x,y]=BF.voidEye.R(b,e,b.n0||0),q=b.gl>0?Math.abs(Math.cos(b.gl/0.3*Math.PI)):1;return {dx:(x-e.x)*k,dy:(y-e.y)*k,sx:(1-0.42*k)*q,sy:(1-0.42*k)*(2-q)*0.98};},
  draw(c,s,t){const b=G.bf,e=G.enemies.find(o=>o.boss&&!o.dead);if(!e)return;const U=bfU(e),z=0.58*(s.bu<1?0.2+0.8*s.bu:1),q=b.gl>0?Math.abs(Math.cos(b.gl/0.3*Math.PI)):1,m=s.missAt?Math.max(0,1-(performance.now()-s.missAt)/260):0,p=s.progress/s.chars.length,fy=s.y+27*U*z,bl=((t*0.4+s.si*0.31)%1)<0.05?0.75:1,wob=0.04*Math.sin(t*2.3+s.si*2);bfGlow(c,s.x,s.y,30*U*z,'#a03aff',0.4);c.save();if(p>0)for(const k of [-1,1])bfPicAt(c,s.x+k*(3+p*12),fy,U,z,{a:0.35,rot:wob});bfPicAt(c,s.x+Math.sin(t*80)*5*m,fy+Math.sin(t*1.6+s.si)*5,U,z,{rot:wob,sx:q*(s.si%2?-1:1),sy:bl*(2-q)});c.restore();},
  dead(s,b){bpPuff(s.x,s.y,'#c86aff',24,460,'shard');bpPuff(s.x,s.y,'#ff5ac8',10,300,'star');bpRing(s.x,s.y,s.r*4,'#e0a0ff',0.35,9);AU.p('voidCrack',{x:s.x});}},
};
for(const id in BF_GAME)Object.assign(BF[id],BF_GAME[id]);
function bfSwap2(L){if(L.length<2)return;const a=L[Math.floor(Math.random()*L.length)];let z=a;while(z===a)z=L[Math.floor(Math.random()*L.length)];const f=a.sl;a.mv={t:0,f:a.sl,up:1};z.mv={t:0,f:z.sl,up:0};a.sl=z.sl;z.sl=f;}

/* ---------- what they are made of ---------- */
const BG_CH=()=>clamp(H*0.06,38,52),BG_CW=s=>clamp(236-Math.min(5,Math.max(0,s.si))*15,150,240);
// one floor of the cake: sponge, filling with somebody's things in it, icing that runs
function bgTier(k,w,h){return bgPic('tier'+k,w+20,h+26,c=>{const P=[['#ff9ad0','#d8488e','#fff2f8','#7a2a4a'],['#8ae0d0','#2f9a8a','#f2fffb','#6a3a2a'],['#8a5a3c','#4a2616','#ffe2bc','#ffb0c8'],['#c8a0ff','#7a4ac8','#fbf4ff','#c8305a'],['#ffd77a','#d8902a','#fffbe8','#8a3a5a']][k%5],a=w/2,b=h/2,ry=9;
  const side=()=>{c.beginPath();c.moveTo(-a,-b);c.lineTo(-a+3,b-4);c.quadraticCurveTo(0,b+ry,a-3,b-4);c.lineTo(a,-b);c.quadraticCurveTo(0,-b+ry,-a,-b);c.closePath();};side();c.lineWidth=7;c.strokeStyle=C.ink;c.stroke();const g=c.createLinearGradient(-a,0,a,0);g.addColorStop(0,P[1]);g.addColorStop(0.2,P[0]);g.addColorStop(0.36,'#ffffff');g.addColorStop(0.46,P[0]);g.addColorStop(1,P[1]);c.fillStyle=g;c.fill();c.save();side();c.clip();
  // the filling
  c.lineWidth=7;c.strokeStyle=P[3];c.beginPath();c.moveTo(-a,b*0.24);c.quadraticCurveTo(0,b*0.24+ry*1.6,a,b*0.24);c.stroke();c.lineWidth=2;c.strokeStyle='rgba(255,255,255,0.45)';c.beginPath();c.moveTo(-a,b*0.12);c.quadraticCurveTo(0,b*0.12+ry*1.6,a,b*0.12);c.stroke();for(let i=0;i<22;i++){c.fillStyle='rgba(60,10,40,0.18)';c.beginPath();c.arc((srand(i*3+k)-0.5)*w,(srand(i*7)-0.2)*h*0.8,1+2*srand(i),0,TAU);c.fill();}c.restore();
  // things that were put in while it was being baked: a finger, a tooth, a bone, a sock
  for(const s of [-1,1]){c.save();c.translate(s*(a-17),b*0.36);c.rotate(s*0.4);const q=(k+(s>0?2:0))%4;if(q===0){for(const [lw,col] of [[12,C.ink],[8,'#ffc8a8']]){c.lineWidth=lw;c.strokeStyle=col;c.beginPath();c.moveTo(0,4);c.lineTo(0,-10);c.stroke();}c.fillStyle='#e8265a';c.beginPath();c.ellipse(0,-12,2.8,3.6,0,0,TAU);c.fill();}else if(q===1)msTooth(c,0,4,Math.PI,10,15,{lw:1.4});else if(q===2){for(const [lw,col] of [[9,C.ink],[5,'#fff6e0']]){c.lineWidth=lw;c.strokeStyle=col;c.beginPath();c.moveTo(-8,4);c.lineTo(8,-7);c.stroke();for(const [x,y] of [[-9,1],[-6,6],[9,-10],[6,-10]]){c.beginPath();c.arc(x,y,lw/3.4,0,TAU);c.stroke();}}}else rkAt(c,0,-1,0,()=>rkSkull(c,8,{lw:1.4}));c.restore();}
  // icing
  const ic=()=>{c.beginPath();c.moveTo(-a-4,-b);c.quadraticCurveTo(0,-b-ry*1.7,a+4,-b);const n=9;for(let i=0;i<n;i++){const x0=a+4-(i/n)*(w+8),x1=a+4-((i+1)/n)*(w+8),d=5+13*srand(i*5+k*3),y=-b+ry*0.8*(1-Math.pow((x0+x1)/(w+8),2));c.bezierCurveTo(x0,y+d*1.2,x1,y+d*1.2,x1,y*1+0.5);}c.closePath();};ic();c.lineWidth=5;c.strokeStyle=C.ink;c.stroke();const q=c.createLinearGradient(0,-b-9,0,-b+22);q.addColorStop(0,'#ffffff');q.addColorStop(0.5,P[2]);q.addColorStop(1,P[0]);c.fillStyle=q;c.fill();c.fillStyle='rgba(255,255,255,0.95)';c.beginPath();c.ellipse(-a*0.5,-b-1,a*0.24,1.9,-0.06,0,TAU);c.fill();
  for(let i=0;i<16;i++){c.save();c.translate((srand(i*11+k)-0.5)*w*0.92,-b+2+5*srand(i*5));c.rotate(i);c.fillStyle=['#e8265a','#ffc83a','#4ac8e8','#8a4ae8'][i%4];c.fillRect(-3,-1,6,2.2);c.restore();}});}
// ice with somebody in it. st 0 whole, 1 cracked open, 2 only a lump
function bgIce(k,st,w,h){return bgPic('iceb'+k+st,w+16,h+16,c=>{const a=w/2-1,b=h/2-1,L=[[-a,-b+7],[-a+9,-b],[a*0.2,-b+2],[a-7,-b],[a,-b+8],[a-2,b*0.2],[a,b-6],[a-10,b],[-a*0.3,b-2],[-a+6,b],[-a,b-9]],P=()=>{c.beginPath();for(const p of L)c.lineTo(...p);c.closePath();};P();c.lineWidth=6;c.strokeStyle='#17295a';c.stroke();const g=c.createLinearGradient(0,-b,0,b);g.addColorStop(0,'#f4feff');g.addColorStop(0.3,'#a8e2fb');g.addColorStop(1,'#4a92d2');c.fillStyle=g;c.fill();c.save();P();c.clip();
  if(st<2)for(const s of [-1,1]){c.save();c.translate(s*(a-24),2);c.scale(h/44,h/44);c.globalAlpha=0.62;yeFro(c,(k+(s>0?2:0))%5);c.restore();}c.globalAlpha=1;c.fillStyle='rgba(150,220,255,0.34)';c.fillRect(-a,-b,w,h);c.fillStyle='rgba(255,255,255,0.5)';c.beginPath();c.moveTo(-a,-b);c.lineTo(a,-b);c.lineTo(a-13,-b+9);c.lineTo(-a+13,-b+9);c.fill();c.fillStyle='rgba(18,60,140,0.26)';c.beginPath();c.moveTo(-a,b);c.lineTo(a,b);c.lineTo(a-13,b-9);c.lineTo(-a+13,b-9);c.fill();c.fillStyle='rgba(255,255,255,0.3)';for(const x of [-0.5,0.22]){c.beginPath();c.moveTo(a*x,b);c.lineTo(a*x+26,-b);c.lineTo(a*x+42,-b);c.lineTo(a*x+16,b);c.fill();}for(let i=0;i<14;i++){c.strokeStyle='rgba(255,255,255,0.65)';c.lineWidth=0.9;c.beginPath();c.arc((srand(i*3+k)-0.5)*w*0.9,(srand(i*7+k)-0.5)*h*0.8,1+2.6*srand(i),0,TAU);c.stroke();}
  if(st===1){c.save();giShatter(c,w*0.8,h*0.95,1,k*3+2);c.restore();}c.restore();c.strokeStyle='rgba(255,255,255,0.95)';c.lineWidth=2;c.beginPath();c.moveTo(-a+4,-b+8);c.lineTo(-a+11,-b+3);c.lineTo(a*0.1,-b+4);c.stroke();
  // snow it was laid in
  c.fillStyle='#ffffff';c.beginPath();c.moveTo(-a,-b+5);for(let i=0;i<=8;i++)c.quadraticCurveTo(-a+(i-0.5)/8*w,-b-6-4*srand(i+k),-a+i/8*w,-b+4+3*srand(i*3));c.lineTo(-a,-b+5);c.fill();});}
function bgGum(w,z){return bgPic('gum',w+16,80*z,c=>{const a=w/2,h=30*z,P=()=>{c.beginPath();c.moveTo(-a,-h*0.2);const n=Math.max(4,Math.round(w/60));for(let i=0;i<n;i++){const x0=-a+i/n*w,x1=-a+(i+1)/n*w;c.quadraticCurveTo((x0+x1)/2,-h*0.95,x1,-h*0.2);}c.bezierCurveTo(a+5,h*0.8,a*0.8,h*1.08,0,h*1.1);c.bezierCurveTo(-a*0.8,h*1.08,-a-5,h*0.8,-a,-h*0.2);c.closePath();};P();c.lineWidth=7;c.strokeStyle=C.ink;c.stroke();const g=c.createLinearGradient(0,-h,0,h);g.addColorStop(0,'#ff9ab8');g.addColorStop(0.5,'#e8557e');g.addColorStop(1,'#8a1c48');c.fillStyle=g;c.fill();c.save();P();c.clip();c.fillStyle='rgba(255,255,255,0.5)';for(let i=0;i<5;i++){c.beginPath();c.ellipse(-a+(i+0.5)/5*w,h*0.12,w*0.05,3.4*z,-0.05,0,TAU);c.fill();}c.strokeStyle='rgba(120,10,50,0.5)';c.lineWidth=1.6;for(let i=0;i<9;i++){const x=-a+(i+0.5)/9*w;c.beginPath();c.moveTo(x,h*0.4);c.quadraticCurveTo(x+7,h*0.7,x-3,h);c.stroke();}c.restore();});}
function bgTooth(k,w,z){return bgPic('tth'+k,w,66*z,c=>{const a=w/2-5,b=29*z,P=()=>{c.beginPath();c.moveTo(-a,b*0.9);c.bezierCurveTo(-a*1.06,-b*0.2,-a*1.02,-b*0.82,-a*0.76,-b*0.94);c.quadraticCurveTo(-a*0.4,-b*1.06,-a*0.02,-b*0.8);c.quadraticCurveTo(a*0.4,-b*1.08,a*0.78,-b*0.92);c.bezierCurveTo(a*1.04,-b*0.8,a*1.06,-b*0.2,a,b*0.9);c.quadraticCurveTo(0,b*1.12,-a,b*0.9);c.closePath();};P();c.lineWidth=6;c.strokeStyle=C.ink;c.stroke();const g=c.createLinearGradient(-a,-b,a,b);g.addColorStop(0,'#ffffff');g.addColorStop(0.5,['#fff6dc','#f8ecc0','#ffffff','#f0dfa4','#fff2e0'][k%5]);g.addColorStop(1,'#c8a46a');c.fillStyle=g;c.fill();c.save();P();c.clip();if(k%5===1||k%5===3){c.fillStyle='#4a2a1a';c.beginPath();c.ellipse(a*0.66,-b*0.5,8*z,6*z,0.3,0,TAU);c.fill();c.fillStyle='#1a0a0a';c.beginPath();c.ellipse(a*0.68,-b*0.48,4.6*z,3.4*z,0.3,0,TAU);c.fill();}if(k%5===2){const q=c.createLinearGradient(-a,-b,a,b);q.addColorStop(0,'#fff6b8');q.addColorStop(0.5,'#ffc83a');q.addColorStop(1,'#9a5a10');c.fillStyle=q;c.fillRect(-a*1.1,-b*1.1,a*2.2,b*2.2);}c.fillStyle='rgba(200,30,60,0.3)';c.fillRect(-a*1.1,b*0.66,a*2.2,b);c.restore();c.fillStyle='rgba(255,255,255,0.95)';c.beginPath();c.ellipse(-a*0.7,-b*0.45,a*0.09,b*0.28,0.1,0,TAU);c.fill();});}
// a very long arm with a lot of mouths on it
function bgArm(c,x0,y0,x1,y1,w,t,seed,hot){const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,n=Math.max(8,Math.min(26,Math.round(L/30))),A=[],cu=Math.min(150,L*0.24)*(seed%2?1:-1);for(let i=0;i<=n;i++){const u=i/n,o=Math.sin(u*Math.PI)*cu+Math.sin(u*8-t*3.4+seed*2)*18*u*(1-u*0.4);A.push([x0+dx*u+nx*o,y0+dy*u+ny*o,w*(1.5-0.95*u)]);}
  // the last bit curls up
  const e=A[n],q=A[n-1],an=Math.atan2(e[1]-q[1],e[0]-q[0]),s=seed%2?1:-1;for(let i=1;i<=9;i++){const a=an+s*i*0.42,p=A[A.length-1],z=w*(0.62-0.055*i)*1.15;A.push([p[0]+Math.cos(a)*z,p[1]+Math.sin(a)*z,w*(0.55-0.045*i)]);}
  c.save();c.lineCap=c.lineJoin='round';const tube=(k,col,ox,oy)=>{c.fillStyle=col;c.beginPath();const S=[1,-1].map(d=>A.map((p,i)=>{const a=A[Math.max(0,i-1)],b=A[Math.min(A.length-1,i+1)],h=Math.hypot(b[0]-a[0],b[1]-a[1])||1,r=Math.max(0.5,p[2]*k+(k===1?ox:0));return [p[0]-(b[1]-a[1])/h*r*d+(k===1?0:ox),p[1]+(b[0]-a[0])/h*r*d+(k===1?0:oy)];}));for(const p of S[0])c.lineTo(p[0],p[1]);for(let i=S[1].length-1;i>=0;i--)c.lineTo(S[1][i][0],S[1][i][1]);c.closePath();c.fill();};
  c.globalAlpha=0.28;tube(1,'#0a0620',4,0);c.globalAlpha=1;tube(1,C.ink,4,0);tube(1,hot?'#ffffff':'#8a1f5a',0,0);if(!hot){tube(0.84,'#e0457e',-1,-w*0.1);tube(0.4,'#ff86b2',-1,-w*0.34);}
  for(let i=1;i<A.length-3;i++){const p=A[i],m=A[i+1],h=Math.hypot(m[0]-p[0],m[1]-p[1])||1,r=p[2]*0.36,o=p[2]*0.62*s,X=p[0]-(m[1]-p[1])/h*o,Y=p[1]+(m[0]-p[0])/h*o,pu=1+0.14*Math.sin(t*6+i);c.fillStyle='#5a0f3a';c.beginPath();c.arc(X,Y,r*1.24,0,TAU);c.fill();c.fillStyle='#ffd8cc';c.beginPath();c.arc(X,Y,r,0,TAU);c.fill();c.fillStyle='#7a1a4a';c.beginPath();c.arc(X,Y,r*0.46*pu,0,TAU);c.fill();}
  c.restore();}
function bgNest(c,w,h){const a=w/2-8,b=h/2-10;const g=c.createRadialGradient(0,8,10,0,8,a);g.addColorStop(0,'rgba(30,8,44,0.82)');g.addColorStop(0.7,'rgba(60,24,80,0.6)');g.addColorStop(1,'rgba(60,24,80,0)');c.fillStyle=g;c.save();c.scale(1,b/a);c.beginPath();c.arc(0,0,a,0,TAU);c.fill();c.restore();
  for(const [lw,col] of [[4,'rgba(50,16,70,0.6)'],[1.7,'rgba(250,244,255,0.9)']]){c.lineWidth=lw;c.strokeStyle=col;const n=16,A=i=>i/n*TAU+0.1*Math.sin(i*5);c.beginPath();for(let i=0;i<n;i++){const k=1+0.1*Math.sin(i*7);c.moveTo(0,0);c.lineTo(Math.cos(A(i))*a*k,Math.sin(A(i))*b*k);}for(let j=1;j<8;j++)for(let i=0;i<n;i++){const r=Math.pow(j/8,0.9),p=A(i),q=A(i+1);c.moveTo(Math.cos(p)*a*r,Math.sin(p)*b*r);c.quadraticCurveTo(Math.cos((p+q)/2)*a*r*0.86,Math.sin((p+q)/2)*b*r*0.86+3,Math.cos(q)*a*r,Math.sin(q)*b*r);}c.stroke();}
  for(let i=0;i<26;i++){const q=srand(i)*TAU,r=srand(i*3);c.fillStyle='rgba(255,255,255,0.9)';c.beginPath();c.arc(Math.cos(q)*a*r,Math.sin(q)*b*r,1+1.6*srand(i*7),0,TAU);c.fill();}for(const [x,y,s,r] of [[-0.8,0.3,0,-0.3],[0.82,0.24,1,0.4],[0.55,-0.62,2,0.2]]){c.save();c.translate(x*a*0.86,y*b);c.rotate(r);c.scale(1.2,1.2);if(s===2){for(const [lw,col] of [[7,C.ink],[4,'#f4ead8']]){c.lineWidth=lw;c.strokeStyle=col;c.beginPath();c.moveTo(-10,3);c.lineTo(10,-3);c.stroke();}}else rkSkull(c,11,{miss:s});c.restore();}}
function bgUrn(c,k,lid){const P=['#7a5aa8','#4a6a9a','#8a4a6a','#4a7a6a','#8a6a4a'][k%5];if(lid){kS(c,[[-13,8],[-14,3,1],[-8,-3],[8,-3],[14,3,1],[13,8]],P,2.4);kS(c,[[-4,-3],[-6,-10],[0,-14],[6,-10],[4,-3]],'#ffc83a',2);kShine(c,-7,2,3.4,1.4,-0.2);return;}
  kS(c,kM([[0,-20],[13,-20],[11,-14],[21,-2],[20,14],[11,27],[13,33],[0,33]]),P,2.8,{inner:()=>{const g=c.createLinearGradient(-22,0,22,0);g.addColorStop(0,'rgba(255,255,255,0.34)');g.addColorStop(0.3,'rgba(255,255,255,0.06)');g.addColorStop(1,'rgba(10,0,40,0.5)');c.fillStyle=g;c.fillRect(-24,-22,48,58);c.strokeStyle='#ffc83a';c.lineWidth=2.4;for(const y of [-11,22]){c.beginPath();c.moveTo(-22,y);c.quadraticCurveTo(0,y+5,22,y);c.stroke();}}});kC(c,0,-19,11.4,'#0a0418',3.2);rkAt(c,0,6,0,()=>rkSkull(c,9.4,{col:'#ffd86a',lw:1.4}));kL(c,[[-17,-4],[-23,-8],[-21,4],[-18,6]],4.4,MS_INK);kL(c,[[-17,-4],[-23,-8],[-21,4],[-18,6]],2,'#ffc83a');kL(c,[[17,-4],[23,-8],[21,4],[18,6]],4.4,MS_INK);kL(c,[[17,-4],[23,-8],[21,4],[18,6]],2,'#ffc83a');kShine(c,-13,-1,2.4,6,0.2);}
// what other people have thrown away
function bgJunk(c,k,T,p){if(k===0){kC(c,0,0,23,MS_INK);kC(c,0,0,21.4,'#4a4458');for(let i=0;i<16;i++)kIn(c,Math.cos(i/16*TAU)*20.6,Math.sin(i/16*TAU)*20.6,i/16*TAU,()=>kR(c,-2,-2.6,4.4,5.2,1,'#2a2438',0.5));kC(c,0,0,15,'#6a6478');kC(c,0,0,12.4,MS_INK);kC(c,0,0,11,'#c8d2de');for(let i=0;i<5;i++)kC(c,Math.cos(i*1.257)*6.6,Math.sin(i*1.257)*6.6,2.2,'#4a5468');kC(c,0,0,2.6,'#ffc83a');kL(c,[[-17,-7],[-13,-13],[-6,-17]],2,'rgba(255,255,255,0.7)');kS(c,[[10,12],[18,8],[20,14],[13,18]],'#ff9ad0',1);}
  else if(k===1){kR(c,-20,-12,40,28,6,'#e0564a',1.9);kR(c,-16,-15,32,7,3,'#8a96a8',1.3);kR(c,-13,-14,26,3,1.4,'#1a0a14',0.4);kS(c,[[-9,-13],[-9,-22],[-4,-24],[4,-24],[9,-22],[9,-13]],'#6a4022',1.4);kC(c,-3,-19,1.4,'#2a1408');kC(c,3,-19,1.4,'#2a1408');kL(c,[[-3,-15.4],[3,-15.4]],1.2,'#2a1408');kL(c,[[20,0],[27,-4],[25,8],[30,12]],3,MS_INK);kL(c,[[20,0],[27,-4],[25,8],[30,12]],1.4,'#ffc83a');kR(c,-22.4,-2,4,9,1.4,'#2a2438',0.9);kShine(c,-12,-4,4,1.8,-0.4);kC(c,9,8,3.4,'#ffe9a8');kL(c,[[9,8],[11,6]],1.2,MS_INK);}
  else if(k===2){const L=[];for(let i=0;i<9;i++)for(const [r,o] of [[16,-0.13],[22,-0.09],[22,0.09],[16,0.13]])L.push([Math.cos(i/9*TAU+o*1.6)*r,Math.sin(i/9*TAU+o*1.6)*r,1]);kS(c,L,'#e0982a',2);kC(c,0,0,11.6,'#8a5210');kC(c,0,0,9,'#ffd06a');kC(c,0,0,5,MS_INK);kL(c,[[-9,14],[-3,9],[-6,4]],1.2,'#7a4210');kShine(c,-11,-10,3.4,1.8,-0.7);kI(c,[[-20,20],[17,-17]],3.6,'#fff2dc');for(const [x,y] of [[-22,17],[-18,22],[15,-20],[20,-15]]){kC(c,x,y,3.4,MS_INK);kC(c,x,y,2.6,'#fff2dc');}}
  else if(k===3){kS(c,[[-15,-14,1],[15,-14,1],[12,22],[-12,22]],'#8ab0bc',2);for(let i=-2;i<=2;i++)kL(c,[[i*5.2,-10],[i*4.4,19]],1.3,'rgba(30,50,70,0.55)');kS(c,[[-18,-15],[-14,-20],[14,-20],[18,-15],[16,-12],[-16,-12]],'#b8d4dc',1.6);kI(c,[[-2,-19],[-4,-26]],4,'#8ad84a');for(const [x,y] of [[-9,-29],[-5,-31],[-1,-30],[2,-26]])kI(c,[[-4,-25],[x,y]],2.4,'#8ad84a');kShine(c,-9,-4,2,6,0.1);}
  else{kR(c,-17,-20,34,40,5,'#f4ecd8',2);kL(c,[[-16,-5],[16,-5]],1.4,MS_INK);kR(c,-13,-16,4,8,1.6,'#8a96a8',0.8);kR(c,-13,0,4,11,1.6,'#8a96a8',0.8);kC(c,4,8,7,'rgba(120,180,60,0.7)',5);kL(c,[[9,14],[12,20],[10,26]],3.4,'#8ad84a');kR(c,-2,-15,9,7,0.8,'#ffe27a',0.7);kL(c,[[0,-12.6],[5,-12.6]],0.7,'#8a3a2a');kL(c,[[0,-10.8],[4,-10.8]],0.7,'#8a3a2a');kC(c,2.6,-15,1.4,'#e8265a');kShine(c,-9,-17,3,1.2,0);}
  if(p>0)for(let i=0;i<4;i++){const u=(T*2+i/4)%1;kC(c,Math.cos(i*2)*24*u,-10*u-6,1.6*(1-u),'#ffe08a');}}
// the thing that is working him: a cross of wood and a glove that has seen a lot
function bgHand(c,x,y,ro,w){c.save();c.translate(x,y);c.rotate(ro);const S=bgPic('pbar',w*2+60,130,q=>{q.translate(0,22);for(const [lw,col] of [[20,C.ink],[13,'#8a4a22'],[4,'#d8965a']]){q.lineWidth=lw;q.strokeStyle=col;q.beginPath();q.moveTo(-w,lw===4?-3:0);q.lineTo(w,lw===4?-3:0);q.stroke();}for(const k of [-1,1]){q.beginPath();q.arc(k*w,0,11,0,TAU);q.fillStyle=C.ink;q.fill();q.beginPath();q.arc(k*w,0,7.6,0,TAU);q.fillStyle='#ffc83a';q.fill();}
    q.strokeStyle='rgba(60,20,10,0.5)';q.lineWidth=1.6;for(let i=0;i<9;i++){const X=(srand(i)-0.5)*w*1.8;q.beginPath();q.moveTo(X,3);q.lineTo(X+20,4);q.stroke();}
    // the sleeve comes from nowhere in particular
    kS(q,[[-23,-88],[23,-88],[20,-44],[-20,-44]],'#3a1a4a',3);for(const X of [-10,0,10])kC(q,X,-50,2.4,'#ffc83a');kS(q,[[-27,-46,1],[27,-46,1],[25,-34,1],[-25,-34,1]],'#fff6ec',2.6);kS(q,[[-24,-34],[24,-34],[28,-14],[20,-3],[-20,-3],[-28,-14]],'#fff6ec',3);for(let i=0;i<4;i++){const X=-19+i*12.6;kS(q,[[X-6.4,-12],[X+6.4,-12],[X+6.6,7],[X+3,14],[X-3,14],[X-6.6,7]],'#fff6ec',2.6);kL(q,[[X-3,-1],[X+3,-1]],1.4,'rgba(90,60,90,0.6)');}for(const X of [-8,0,8])kL(q,[[X,-31],[X,-20]],2,'#5a3a5a');kC(q,18,-22,3.4,'rgba(200,30,50,0.7)');kC(q,13,-26,1.7,'rgba(200,30,50,0.7)');});c.drawImage(S,-S.width/DPR/2,-65-22,S.width/DPR,S.height/DPR);c.restore();}
