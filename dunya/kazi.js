/* ================= DIGGERS: some of them would rather not be read. They sink into the ground, come nearer as a hump of moving soil with one thing sticking out of it,
   and break out again. Under the ground the word is gone and cannot be typed; whoever is already being typed stays up. The pace over the whole way is the same as walking ================= */
const DIG_UP=3.1,DIG_IN=0.42,DIG_LOW=1.2,DIG_OUT=0.36;
const digGround=e=>{const Z=zmIn(e);return Z?e.y+Z.gy*(e.r/16)*VIS(e):e.y+(e._gy!=null?e._gy*(e.r/16)*VIS(e):(e.vr||e.r)*1.05)+3;};
const DIG_FIN={
  // the float of the rod that was meant to catch it
  worm(c,t){c.rotate(Math.sin(t*9)*0.16);kL(c,[[0,2],[0,-15]],0.9,MS_INK);msBall(c,0,-5,4.4,4.6,'#f4f0e6',0,1.2);c.save();c.beginPath();c.rect(-6,-12,12,7);c.clip();msBall(c,0,-5,4.4,4.6,'#e8304a',0,1.2);c.restore();kL(c,[[-4,-5],[4,-5]],0.8,MS_INK);kC(c,0,-15,1.3,'#ffd84a',1.3);},
  // the candle stays lit
  cryptworm(c,t){kR(c,-2.6,-9,5.2,12,1,'#f4e2c0',1.4);kL(c,[[0,-9],[0,-11]],1,MS_INK);msTongueFlame(c,0,-10,5,11,t*1.6,1,['#ff7a2a','#ffc24a','#fff6c8']);},
  sandworm(c,t){for(const [x,h] of [[-7,8],[0,14],[7,9]])kS(c,[[x-4,2,1],[x-1+Math.sin(t*9+x)*0.7,-h,1],[x+4,2,1]],'#c87a48',1.3,{inner:()=>kL(c,[[x,1],[x-0.8,-h+4]],0.8,'rgba(255,230,180,0.6)')});},
  // the cap stays on top of the ground, like a fin
  leech(c,t){c.rotate(Math.sin(t*8)*0.1);kS(c,[[-7,2,1],[-8.6,-6,1],[-3.6,-8.6],[3.6,-8.6],[8.6,-6,1],[7,2,1]],'#f8fbff',1.4);kL(c,[[-7.4,-1],[0,-2],[7.4,-1]],0.8,'#9ab0d0');c.fillStyle='#e8203a';c.beginPath();c.moveTo(0,-7.8);c.bezierCurveTo(2.8,-4.4,1.9,-2.8,0,-2.8);c.bezierCurveTo(-1.9,-2.8,-2.8,-4.4,0,-7.8);c.fill();},
  // a leaf looks round first
  plant(c,t){const s=Math.sin(t*5)*0.2;kT(c,[[0,3],[Math.sin(t*5)*1.5,-8]],1.8,'#5ab03a');for(const q of [-1,1])kIn(c,Math.sin(t*5)*1.4,-7,q*(0.75+s*q),()=>kS(c,[[0,1,1],[-3.6,-5],[0,-12,1],[3.6,-5]],q>0?'#7ad04a':'#5ab03a',1.2,{inner:()=>kL(c,[[0,0],[0,-9]],0.6,'#2a6a2a')}));},
  // one feeler over the edge
  vinegrabber(c,t){for(const [x,l,q] of [[-6,12,0],[1,18,1],[7,11,2]]){const w=Math.sin(t*6+q*2)*4;kT(c,[[x,3],[x+w*0.3,-l*0.5],[x+w,-l],[x+w+4,-l-1]],2.4,q%2?'#6ac04a':'#4a9a3a');}},
  clam(c,t){const o=0.12+0.14*Math.abs(Math.sin(t*7));kIn(c,0,0,-o,()=>kS(c,[[-11,2,1],[-9,-6],[0,-11],[9,-6],[11,2,1]],'#f0a0c0',1.4,{gloss:1,inner:()=>{for(const x of [-6,-2,2,6])kL(c,[[0,3],[x*1.4,-9]],0.8,'#c8507a');}}));},
  // paws come up beside the hump, one stroke at a time
  mole(c,t){for(const s of [-1,1]){const v=Math.max(0,Math.sin(t*11+(s>0?Math.PI:0)));c.save();c.translate(s*8,-1-v*5);c.rotate(s*(0.7-v*0.9));kP(c,kM([[-3,3],[-3.4,-2],[0,-4],[3.4,-2],[3,3]]));for(const [lw,cl] of [[2.6,MS_INK]]){c.lineWidth=lw;c.strokeStyle=cl;c.stroke();}c.fillStyle='#ff9ab0';c.fill();for(const x of [-2.4,0,2.4])kS(c,[[x-1.1,-2.4,1],[x,-7,1],[x+1.1,-2.4,1]],'#fff4dc',0.7);c.restore();}}};
const digs=(e,g)=>!e.boss&&!e.spell&&!e.warden&&g.mode!=='text'&&(e.mk==='burrow'||e.mk==='walk')&&!!DIG_FIN[(ETYPES[e.type]||{}).id];
// how fast it goes just now, as a part of its usual pace; also turns the pages of the dive.
// whoever lives in a hole stays in it: it stands still up here and only gets nearer below. if you write its name it cannot go down, and comes ploughing through the floor
function digStep(e,g,dt,d){if(!digs(e,g))return 1;const q=e.dig||(e.dig={s:0,t:rand(0,1.2),u:0,sp:0,n:0}),Z=zmIn(e),x=e.x,y=digGround(e),R=Z?Z.rx*(e.r/16)*VIS(e):e.r*1.1;q.t+=dt;
  const col=()=>kfGround(),spray=(n,pw)=>burst(x+rand(-1,1)*R*0.8,y-4,Math.random()<0.5?col().md:col().lt,n,'shard',pw),
    ridge=(st)=>{if(q.lx==null||Math.hypot(q.lx-x,q.ly-y)>R*st){q.lx=x;q.ly=y;zmMark({k:'ridge',x,y:y-2,v:q.n=(q.n+1)%3,r:R*0.86,life:2.6});}};
  if(q.s===0){q.u=0;const go=g.target!==e&&!e.progress&&d>250&&!(e.windup>0)&&!e.pow;if(q.t>(Z?2.3:DIG_UP)&&go){q.s=1;q.t=0;spray(8,190);digSnd(0,x);return Z?0:0.3;}
    if(!Z)return d>250?0.66:1;if(go)return 0;ridge(0.7);q.sp+=dt;if(q.sp>0.13){q.sp=0;spray(1,120);}return 1;}
  if(q.s===1){q.u=smooth(Math.min(1,q.t/DIG_IN));if(g.target===e){q.s=3;q.t=DIG_OUT*(1-q.u);return 0;}if(q.t>=DIG_IN){q.s=2;q.t=0;q.u=1;e.under=1;q.lx=null;const s=e.r/16*VIS(e);if(Z)for(const [lx,lr] of zmList(Z,s,e))zmMark({k:'plug',x:x+lx,y,r:lr*1.05,life:7});else zmMark({k:'plug',x,y,r:R,life:7});}return 0;}
  if(q.s===2){ridge(0.55);q.sp+=dt;if(q.sp>0.09){q.sp=0;spray(2,130);}if(q.t>DIG_LOW||d<215){q.s=3;q.t=0;e.under=0;spray(16,320);burst(x,y-6,col().lt,6,'smoke',90);g.shake=Math.max(g.shake||0,0.08);digSnd(1,x);}return Z?3.55:2.25;}
  q.u=1-smooth(Math.min(1,q.t/DIG_OUT));if(q.t>=DIG_OUT){q.s=0;q.t=0;q.u=0;}return 0;}
function digSnd(up,x){try{if(!AU.A)return;const d=AU.out('sfx',{x,v:0.5}),t=AU.now()+0.01;for(let i=0;i<4;i++)AU.noise(d,{t:t+i*0.07+Math.random()*0.02,f:(up?520:300)+i*(up?120:-40),q:1.2,a:0.004,d:0.07,v:0.13});AU.tone(d,{t:t+(up?0.1:0),f:up?90:170,f2:up?210:70,gl:0.16,type:'triangle',a:0.01,d:0.2,v:0.16});}catch(err){oops(err);}}
// how it stands in the floor at this moment: Z the hole, k how open, dip how deep it has gone
function zmPose(e){const q=e.dig;let Z=zmIn(e);if(!Z){if(e.air||e.dead||!q||q.u<=0||q.u>=1)return null;const S=MS_SPEC[(ETYPES[e.type]||{}).id];Z={rx:(S?S.bw:12)*1.2,gy:e._gy!=null?e._gy-1:12,w:1};}
  const s=e.r/16*VIS(e),S=MS_SPEC[(ETYPES[e.type]||{}).id],u=Math.max(q&&!e.dead?q.u:0,e.spawn>0?smooth(e.spawn):0),k=Z.w?Math.min(1,u*3):e.spawn>0?Math.min(1,(1-e.spawn)*5):q&&q.s===3?Math.min(1,q.t/0.1):1;return {Z,k,dip:u*(Z.gy+(S?S.bh:14)*1.5)*s};}
// on its way below: the floor rises over it, and one thing sticks out
function digFront(c,e,t){const q=e.dig,y=digGround(e),id=(ETYPES[e.type]||{}).id,Z=zmIn(e),r=(Z?Math.min(Z.rx,17)*(e.r/16)*VIS(e):e.r*1.1)*Math.min(1,0.35+q.t*5),j=Math.sin(t*31)*0.04,h=Math.sin(t*9)*0.07;
  if(DIG_FIN[id]){const v=Math.min(1,q.t*6);c.save();c.translate(e.x,y-r*0.66+(1-v)*16);c.scale(e.r/14*v,e.r/14*v);c.lineJoin=c.lineCap='round';DIG_FIN[id](c,t);c.restore();}
  zmHumpAt(c,Math.floor(t*7),e.x,y,r*(1+j),1.05-2*j+h);const G0=zmCols();
  for(let i=0;i<5;i++){const v=(t*2.1+i*0.21)%1,s=i%2?1:-1,z=(2.6-v)*e.r/22,X=e.x+s*r*(0.2+v*0.95),Y=y-r*0.6+v*v*r*0.7-Math.sin(v*3.1)*5;kC(c,X,Y,z+1.1,MS_INK);kC(c,X,Y,z,i%2?G0.lt:G0.c);}}
// thrown out of the ground by a skill: the pit it was torn from stays behind, crumbles and closes
const groundling=e=>!e.boss&&!e.spell&&(e.mk==='burrow'||!!(e.dig&&e.dig.u>0.2));
function tornOut(e){if(!groundling(e))return;const Z=zmIn(e),s=e.r/16*VIS(e),G0=kfGround();e._pit={x:e.x,y:digGround(e),L:Z?zmList(Z,s,e):[[0,e.r*1.1]],t0:performance.now()};if(e.dig){e.dig.s=0;e.dig.t=0;e.dig.u=0;e.under=0;}
  burst(e.x,e._pit.y,G0.md,16,'shard',330);burst(e.x,e._pit.y-6,G0.lt,5,'smoke',110);}
function pitDraw(c,e){const p=e._pit,a=Math.max(0,performance.now()-p.t0)/1000;if(a>1.5){for(const [x,r] of p.L)zmMark({k:'plug',x:p.x+x,y:p.y,r:r*1.05,life:6});e._pit=null;return;}const k=1+0.12*Math.exp(-a*9);for(const [x,r] of p.L)zmPutHole(c,0,p.x+x,p.y,r,k);for(const [x,r] of p.L)zmPutHole(c,1,p.x+x,p.y,r,k);}
