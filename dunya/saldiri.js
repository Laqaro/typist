/* ---------- the one attack in this universe: the creature in the staff's orb spits a tiny portal. every letter it hits
   pops a ring on the monster; the last one opens a portal behind it and pulls it through to somewhere else (now and then
   something else falls back out). colours: a cyan ring, a magenta rim, a white core ---------- */
const RIFT={a:'#6ff7ff',b:'#ff4fd8',c:'#ffffff'};
ELEM.rift={name:'Boyut',col:RIFT.a};
// every small portal on screen shares one of three living pictures of the same ring
const RRC={};function riftRing(c,x,y,r,t,a,o){if(r<=0.3||a<=0)return;const px=r*DPR,q=px<18?18:px<44?44:100,h=o&&o.hole||'',S=animSpr(RRC,q+h,'',40,34,34,q/30,b=>riftRing0(b,0,0,30,performance.now()/700,1,{hole:h}));
  c.save();c.globalAlpha=Math.min(1,a);c.translate(x,y);if(o&&o.flat)c.scale(1,o.flat);c.scale(r/30,r/30);animBlit(c,S);c.restore();}
function riftRing0(c,x,y,r,t,a,o){o=o||{};c.save();c.globalAlpha=a;c.translate(x,y);if(o.flat)c.scale(1,o.flat);
  c.fillStyle=o.hole||'#0c0418';c.beginPath();c.arc(0,0,r,0,TAU);c.fill();
  // rings sliding inward, never a spiral
  c.save();c.beginPath();c.arc(0,0,r,0,TAU);c.clip();for(let k=0;k<4;k++){const u=1-((t*1.4+k/4)%1),rr2=r*u;c.strokeStyle=k%2?RIFT.a:RIFT.b;c.globalAlpha=a*(0.25+0.6*u);c.lineWidth=Math.max(1,r*0.12*u);c.beginPath();c.arc(0,0,rr2,0,TAU);c.stroke();}
  c.globalAlpha=a;c.globalCompositeOperation='lighter';c.drawImage(glowSpr(RIFT.a),-r*0.6,-r*0.6,r*1.2,r*1.2);c.restore();
  c.lineWidth=Math.max(1.4,r*0.16);c.strokeStyle=RIFT.b;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();c.lineWidth=Math.max(0.8,r*0.06);c.strokeStyle=RIFT.c;c.beginPath();c.arc(0,0,r*0.9,Math.PI*1.1,Math.PI*1.6);c.stroke();
  c.lineWidth=Math.max(1,r*0.07);c.strokeStyle=MS_INK;c.beginPath();c.arc(0,0,r*1.08,0,TAU);c.stroke();c.restore();}
function skRiftBullet(b,t){const k=AS(),n=b.trail.length;
  b.trail.forEach((p,i)=>{const q=(i+1)/n;ctx.globalAlpha=q*0.8;ctx.fillStyle=i%2?RIFT.a:RIFT.b;ctx.beginPath();ctx.arc(p.x+Math.sin(i*2.1+t*20)*2,p.y+Math.cos(i*1.7)*2,(1+q*2.6)*k,0,TAU);ctx.fill();});ctx.globalAlpha=1;
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=0.7;ctx.drawImage(glowSpr(RIFT.b),b.x-20*k,b.y-20*k,40*k,40*k);ctx.restore();
  riftRing(ctx,b.x,b.y,8.5*k,t*2,1);pSparkle(ctx,b.x+Math.cos(t*30)*12*k,b.y+Math.sin(t*30)*12*k,3*k,'#ffffff');}
function skRiftHit(x,y){const g=G,k=AS();g.rings.push(ring(x,y,26*k,RIFT.a,0.22,3));g.rings.push(ring(x,y,14*k,RIFT.b,0.18,2.5));
  for(let i=0;i<5;i++){const a=rand(0,TAU),s=rand(80,190);g.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:0.32,max:0.32,color:i%2?RIFT.a:RIFT.b,kind:i%2?'dot':'star',rot:rand(0,TAU),vr:rand(-8,8),size:4});}}
function skRiftKill(e){const g=G,x=e.x,y=e.y,big=e.boss?2.2:e.spell?0.6:1,n=q=>Math.round(q*big);
  if(e.spell){burst(x,y,RIFT.a,n(10),'star',220);g.rings.push(ring(x,y,40*big,RIFT.b,0.3,4));return;}
  g.rings.push(ring(x,y,e.r*1.8,RIFT.b,0.3,6));burst(x,y,RIFT.a,n(8),'dot',200*big);}
// the monster is pulled into the portal: a stretch, a spin, a shrink into the middle, then the portal snaps shut
const RIFT_T=0.9;
function riftCorpseStep(c,dt){const g=G,k=c.t/c.max,e=c.e;
  if(k>0.84&&!c.pop){c.pop=1;burst(c.x,c.y-e.r*0.3,RIFT.c,8,'star',320);burst(c.x,c.y-e.r*0.3,RIFT.b,8,'dot',260);g.rings.push(ring(c.x,c.y-e.r*0.3,e.r*2.2,RIFT.a,0.3,5));
    if(!e.bossLook&&Math.random()<0.14)junkDrop(c.x,c.y-e.r*0.3,{vz:rand(60,160)});}}
function riftCorpseLook(c,k){const r=c.e.r,u=clamp((k-0.14)/0.66,0,1),o={a:k>0.8?0:1,sx:1,sy:1,py:0,filt:'none'};
  if(k<0.14){const q=k/0.14;o.sx=1+0.18*q;o.sy=1-0.14*q;o.filt='brightness('+(1+q)+')';}
  else{const e2=u*u;o.sx=(1-e2*0.96)*(1-0.3*Math.sin(u*Math.PI));o.sy=(1-e2*0.96)*(1+0.5*Math.sin(u*Math.PI));o.py=-r*0.9*eOut(u);c.rot=c.dir*e2*TAU*0.9;}
  return o;}
function riftCorpsePortal(c,t){const k=c.t/c.max,r=c.e.r,open=k<0.16?eOut(k/0.16):k<0.78?1:Math.max(0,1-(k-0.78)/0.1);if(open<=0)return;
  riftRing(ctx,c.x,c.y-r*0.3,r*1.45*open,t,1);}

/* ---------- 1: time lock. everything stops inside a ticking bubble ---------- */
// skill 1: time itself stops. Everything in the world drains to grey and holds still (the wizard and the words keep their
// colour); a huge faint clock face hangs over the scene with its second hand stuck trembling, and dust hangs in the air.
function skFreezeK(g,t){if(!g._fzLast||t-g._fzLast>0.4)g._fzOn=t;g._fzLast=t;return Math.max(0,Math.min(1,(t-g._fzOn)/0.3,g.freeze/0.4));}
function skTimeGray(g,t){const k=skFreezeK(g,t);if(k<=0)return;ctx.save();
  ctx.globalCompositeOperation='saturation';ctx.fillStyle='rgba(128,128,128,'+(0.9*k)+')';ctx.fillRect(-30,-30,W+60,H+60);
  ctx.globalCompositeOperation='color';ctx.fillStyle='rgba(150,160,255,'+(0.22*k)+')';ctx.fillRect(-30,-30,W+60,H+60);ctx.restore();}
function skStasis(g,t){const k=skFreezeK(g,t);if(k<=0)return;const cx=W/2,cy=H*0.34,R=Math.min(W,H)*0.31;ctx.save();
  // vignette
  const vg=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*0.35,W/2,H/2,Math.max(W,H)*0.75);vg.addColorStop(0,'rgba(40,30,90,0)');vg.addColorStop(1,'rgba(40,30,90,'+(0.5*k)+')');ctx.fillStyle=vg;ctx.fillRect(-30,-30,W+60,H+60);
  const ck=k*Math.max(0,Math.min(1,(t-(g._fzOn||0)-0.65)/0.45));if(ck>0)skClock(ctx,cx,cy,R*(0.9+0.1*eOut(ck)),0.5*ck,-0.5,-2.1,0.9+Math.sin(t*55)*0.012,g._fzOn||0);
  // dust hanging still in the air, catching the light
  for(let q=0;q<46;q++){const x=srand(q*7.1)*W,y=srand(q*3.3+1)*H*0.85,r=0.8+srand(q*1.7)*1.8,gl=0.5+0.5*Math.sin(t*2+q);ctx.globalAlpha=k*(0.35+0.4*gl);ctx.fillStyle='#ffffff';ctx.fillRect(x-r*0.8,y-r*0.8,r*1.6,r*1.6);
    if(q%7===0){ctx.globalAlpha=k*0.5*gl;ctx.fillRect(x-r*3,y-0.4,r*6,0.8);ctx.fillRect(x-0.4,y-r*3,0.8,r*6);}}
  ctx.restore();}
// a clock of light: glass, a bevelled rim, wedges for the hours, wheels behind the face, pierced hands
function skGear(c,x,y,r,n,a){c.beginPath();for(let q=0;q<n;q++){const b=a+q/n*TAU,s=TAU/n;for(const [f,w] of [[0,0.84],[0.12,1],[0.42,1],[0.54,0.84]])c.lineTo(x+Math.cos(b+s*f)*r*w,y+Math.sin(b+s*f)*r*w);}c.closePath();c.moveTo(x+r*0.55,y);c.arc(x,y,r*0.55,0,TAU,true);for(let q=0;q<5;q++){const b=a+q/5*TAU;c.moveTo(x+Math.cos(b)*r*0.2,y+Math.sin(b)*r*0.2);c.lineTo(x+Math.cos(b)*r*0.55,y+Math.sin(b)*r*0.55);}}
const CKF={};function skFace(){if(CKF.f)return CKF;const N=720,R=340,al=1,mk=(n,fn)=>{const v=document.createElement('canvas');v.width=v.height=n;const c=v.getContext('2d');c.translate(n/2,n/2);c.lineCap=c.lineJoin='round';fn(c);return v;};
  CKF.f=mk(N,c=>{
  {const g=c.createRadialGradient(-R*0.3,-R*0.4,0,0,0,R);g.addColorStop(0,'rgba(226,236,255,0.34)');g.addColorStop(0.7,'rgba(140,160,255,0.1)');g.addColorStop(1,'rgba(200,220,255,0.36)');c.globalAlpha=al;c.fillStyle=g;c.beginPath();c.arc(0,0,R,0,TAU);c.fill();}
  c.globalAlpha=al*0.5;c.strokeStyle='#5a6ad8';c.lineWidth=R*0.075;c.beginPath();c.arc(0,0,R*0.985,0,TAU);c.stroke();c.globalAlpha=al;c.strokeStyle='#f4f7ff';c.lineWidth=R*0.014;for(const q of [1.022,0.948]){c.beginPath();c.arc(0,0,R*q,0,TAU);c.stroke();}c.globalAlpha=al*0.9;c.lineWidth=R*0.022;c.strokeStyle='#ffffff';c.beginPath();c.arc(0,0,R*0.985,-2.7,-1.7);c.stroke();
  for(let q=0;q<60;q++){const b=q/60*TAU;c.save();c.rotate(b);if(q%5){c.globalAlpha=al*0.8;c.fillStyle='#e8eeff';c.fillRect(-R*0.003,-R*0.92,R*0.006,R*0.035);}else{const big=q%15===0,l=R*(big?0.17:0.11),w=R*(big?0.024:0.015);c.globalAlpha=al;c.fillStyle='#ffffff';c.beginPath();c.moveTo(-w,-R*0.915);c.lineTo(w,-R*0.915);c.lineTo(w*0.35,-R*0.915+l);c.lineTo(-w*0.35,-R*0.915+l);c.closePath();c.fill();}c.restore();}
  });
  CKF.g=[[0.3,14],[0.22,11],[0.26,12]].map(([q,n])=>mk(Math.ceil(R*q*2+12),c=>{c.strokeStyle='#dfe6ff';c.lineWidth=R*0.008;skGear(c,0,0,R*q,n,0);c.stroke();}));return CKF;}
function skClock(c,cx,cy,R,al,mA,hA,sA,ga){const F=skFace(),q=R/340;c.save();c.translate(cx,cy);c.lineCap='round';c.lineJoin='round';c.globalAlpha=al;c.drawImage(F.f,-360*q,-360*q,720*q,720*q);
  c.globalAlpha=al*0.42;[[-0.3,0.26,ga],[0.24,0.36,-ga*1.4],[0.3,-0.24,ga*1.2]].forEach(([x,y,a],i)=>{const G2=F.g[i],w=G2.width*q;c.save();c.translate(x*R,y*R);c.rotate(a);c.drawImage(G2,-w/2,-w/2,w,w);c.restore();});
  const hand=(a,L,w)=>{c.save();c.rotate(a+Math.PI/2);c.beginPath();c.moveTo(-w*0.5,R*0.1);c.lineTo(w*0.5,R*0.1);c.lineTo(w*0.7,-L*0.5);c.quadraticCurveTo(w*1.9,-L*0.66,0,-L);c.quadraticCurveTo(-w*1.9,-L*0.66,-w*0.7,-L*0.5);c.closePath();c.moveTo(w*0.6,-L*0.67);c.arc(0,-L*0.67,w*0.6,0,TAU,true);c.globalAlpha=al*0.7;c.fillStyle='#4a5ad0';c.save();c.translate(R*0.012,R*0.016);c.fill('evenodd');c.restore();c.globalAlpha=Math.min(1,al*1.5);c.fillStyle='#ffffff';c.fill('evenodd');c.restore();};
  hand(hA,R*0.5,R*0.04);hand(mA,R*0.78,R*0.03);if(sA!=null){c.globalAlpha=Math.min(1,al*1.7);c.strokeStyle='#ffd34d';c.lineWidth=R*0.012;c.beginPath();c.moveTo(-Math.cos(sA)*R*0.17,-Math.sin(sA)*R*0.17);c.lineTo(Math.cos(sA)*R*0.87,Math.sin(sA)*R*0.87);c.stroke();c.fillStyle='#ffd34d';c.beginPath();c.arc(-Math.cos(sA)*R*0.17,-Math.sin(sA)*R*0.17,R*0.022,0,TAU);c.fill();}
  c.globalAlpha=Math.min(1,al*1.7);c.fillStyle='#ffd34d';c.beginPath();c.arc(0,0,R*0.034,0,TAU);c.fill();c.fillStyle='#fff8e0';c.beginPath();c.arc(-R*0.008,-R*0.01,R*0.014,0,TAU);c.fill();c.restore();}

/* ---------- 6 is the rune hammer again (its code lives in the game itself); the saucer now flies for skill 2 ---------- */

/* ---------- small effects of the cast moments: a portal ring under the wizard, gravity ripples, portals swallowing spells ---------- */
function skFx(kind,x,y,o){const g=G;if(!g)return false;const ok={cast:1,nova:1,quake:1,purge:1,grav:1,swallow:1,exec:1}[kind];if(!ok)return false;
  (g.skfx||(g.skfx=[])).push(Object.assign({kind,x,y,t:0,max:{cast:0.7,nova:1.1,quake:1.2,grav:1.2,purge:1,swallow:0.7,stormCast:0.8,exec:0.6}[kind]||0.8},o||{}));
  if(kind==='quake'||kind==='grav')propsImpulse(x,y,W*0.8,1.6);if(kind==='nova')propsImpulse(x,y,W,0.4);return true;}
// clods of the ground, painted once per place
const CLOD={key:'',l:[]};function clodSpr(i,P){const key=P.g1+P.near+P.ink;if(CLOD.key!==key){CLOD.key=key;CLOD.l=[];}if(CLOD.l[i])return CLOD.l[i];const v=document.createElement('canvas');v.width=v.height=48;const c=v.getContext('2d');c.translate(24,24);const r=16;c.lineJoin='round';c.beginPath();for(let j=0;j<6;j++){const b=j/6*TAU;c.lineTo(Math.cos(b)*r*(0.78+0.4*srand(i*7+j)),Math.sin(b)*r*(0.7+0.3*srand(i*3+j)));}c.closePath();
  const g=c.createLinearGradient(-r*0.6,-r,r*0.5,r);g.addColorStop(0,dMix(P.g0,'#fff6d8',0.45));g.addColorStop(0.45,dMix(P.g1,P.near,0.3));g.addColorStop(1,dMix(P.g1,P.ink,0.45));c.fillStyle=g;c.fill();c.lineWidth=3;c.strokeStyle=P.ink;c.stroke();return CLOD.l[i]=v;}
function skFxDraw(dt){const g=G;if(!g||!g.skfx||!g.skfx.length)return;const k=AS(),t=performance.now()/1000,P=dimNow().P;
  for(const f of g.skfx){f.t+=dt;const u=f.t/f.max,a=1-u;ctx.save();
    switch(f.kind){
      case 'cast':{const col=SKILL_COL[f.id]||RIFT.a;riftRing(ctx,f.x,f.y+30,44*k*eOut(Math.min(1,u*3))*(1-u*0.3),t,a,{flat:0.3});ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a*0.6;ctx.drawImage(glowSpr(col),f.x-60*k,f.y-40*k,120*k,90*k);break;}
      case 'nova':{// the clock swells out of the wizard, its hands race, slow, and stop dead; a wave of stillness rolls ahead of it
        const e2=eOut(Math.min(1,u*1.5)),R=Math.max(W,H)*0.52*e2,sp=(1-eOut(Math.min(1,u*2)))*9,cy=f.y-60;ctx.globalCompositeOperation='lighter';{const g=ctx.createRadialGradient(f.x,cy,R*0.72,f.x,cy,R*1.16);g.addColorStop(0,'rgba(111,247,255,0)');g.addColorStop(0.75,'rgba(150,225,255,'+(0.5*a)+')');g.addColorStop(0.84,'rgba(255,255,255,'+(0.75*a)+')');g.addColorStop(1,'rgba(111,247,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(f.x,cy,R*1.16,0,TAU);ctx.fill();}
        ctx.globalCompositeOperation='source-over';skClock(ctx,f.x,cy,R*0.9,a*0.9,-0.5-sp*2.2,-2.1-sp*0.6,null,sp);break;}
      case 'quake':case 'grav':{// the ground itself rolls outward: a ridge of earth with a lit crest, slabs thrown up on it, dust behind
        const fr=(v,h0)=>{if(v<=0||v>=1)return;const R=W*0.78*eOut(v),n=40,hh=h0*k*Math.sin(Math.min(1,v*3.4)*Math.PI*0.5)*(1-v)*(1-v*0.3),al=Math.min(1,(1-v)*1.7);ctx.globalAlpha=al;
          // both halves of the ring go into the same four shapes: earth, lit crest, outline, and the glow under its foot
          const body=new Path2D(),lit=new Path2D(),edge=new Path2D(),foot=new Path2D(),band=(p,L,a,b)=>{L.forEach((q,i)=>i?p.lineTo(q[0],q[1]+a):p.moveTo(q[0],q[1]+a));for(let i=L.length-1;i>=0;i--)p.lineTo(L[i][0],L[i][1]+b);p.closePath();};
          for(const back of [1,0]){const T=[],B=[];for(let q=0;q<=n;q++){const b=(back?Math.PI:0)+q/n*Math.PI,jag=0.55+0.45*Math.abs(Math.sin(q*3.8+f.x)*Math.cos(q*1.8)),x=f.x+Math.cos(b)*R,y=f.y+Math.sin(b)*R*0.26,z=hh*jag*(back?0.7:1);if(x<-60||x>W+60)continue;T.push([x,y-z]);B.push([x+Math.cos(b)*R*0.02,y+hh*0.25]);}
            if(T.length<2)continue;T.forEach((q,i)=>i?body.lineTo(q[0],q[1]):body.moveTo(q[0],q[1]));for(let i=B.length-1;i>=0;i--)body.lineTo(B[i][0],B[i][1]);body.closePath();band(lit,T,1.1*k,3.9*k);band(edge,T,-1.3,1.3);band(foot,B,-1.5*k,1.5*k);}
          {const g=ctx.createLinearGradient(0,f.y-R*0.26-hh,0,f.y+R*0.26);g.addColorStop(0,dMix(P.g0,P.s0,0.3));g.addColorStop(1,dMix(P.g1,P.s0,0.45));ctx.fillStyle=g;ctx.fill(body);ctx.fillStyle=dMix(P.g0,'#fff6d8',0.6);ctx.fill(lit);ctx.fillStyle=P.ink;ctx.fill(edge);if(h0>25){ctx.globalAlpha=al*0.7;ctx.fillStyle=RIFT.a;ctx.fill(foot);ctx.globalAlpha=al;}}
          for(let q=0;q<22;q++){const b=q/22*TAU+q*0.7,x=f.x+Math.cos(b)*R*(0.95+0.08*srand(q)),y=f.y+Math.sin(b)*R*0.26-hh*(0.8+1.6*srand(q*3))*Math.sin(Math.min(1,v*1.6)*Math.PI),r=(3+6*srand(q*5))*k*(1-v*0.5);if(x<-20||x>W+20)continue;ctx.save();ctx.translate(x,y);ctx.rotate(q+v*7*(q%2?1:-1));const z=r*1.5;aDraw(ctx,clodSpr(q%5,P),-z,-z,z*2,z*2);ctx.restore();}};
        // dust and an inner glow first, so the ridge rolls over them
        {const R=W*0.7*eOut(Math.min(1,u*1.2));ctx.save();ctx.translate(f.x,f.y);ctx.scale(1,0.27);const g=ctx.createRadialGradient(0,0,R*0.3,0,0,R);g.addColorStop(0,dA(P.g0,0));g.addColorStop(0.8,dA(dMix(P.g0,'#fff0d8',0.5),0.5*a));g.addColorStop(1,dA(P.g0,0));ctx.fillStyle=g;ctx.fillRect(-R,-R,R*2,R*2);ctx.restore();}
        ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.max(0,1-u*3.2);const gr=150*k*(0.6+u*2);ctx.drawImage(glowSpr(RIFT.a),f.x-gr,f.y-gr*0.5,gr*2,gr);ctx.restore();
        fr(u*1.15,34);fr(u*1.15-0.17,20);
        for(let q=0;q<26;q++){const w=srand(q*7.7)*2-1,z=srand(q*3.1),rs=eOut(Math.min(1,u*1.4)),sx=f.x+w*W*0.46*rs,sy=f.y+(z-0.4)*70*rs-Math.sin(Math.min(1,u*1.1)*Math.PI*0.6)*H*0.32*(0.3+srand(q)),r=(1.6+3.4*srand(q*2))*k*(1-u*0.6);ctx.globalAlpha=a;aDraw(ctx,partSpr('ember',q%3?dMix(P.g0,'#ffffff',0.15):RIFT.a),sx-r*1.15,sy-r*1.15,r*2.3,r*2.3);}break;}
      case 'purge':{// a broad front of clean light with a bright lip, sparks riding on it
        const R=Math.max(W,H)*eOut(u)+20;ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(f.x,f.y-20,Math.max(0,R-190*k),f.x,f.y-20,R);g.addColorStop(0,'rgba(120,255,210,0)');g.addColorStop(0.82,'rgba(140,255,220,'+(0.34*a)+')');g.addColorStop(0.95,'rgba(240,255,246,'+(0.75*a)+')');g.addColorStop(1,'rgba(120,255,210,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(f.x,f.y-20,R,0,TAU);ctx.fill();
        for(let q=0;q<30;q++){const b=q/30*TAU+srand(q)*0.2,r2=R*(0.93+0.05*srand(q*3));ctx.globalAlpha=a;pSparkle(ctx,f.x+Math.cos(b)*r2,f.y-20+Math.sin(b)*r2,(3+6*srand(q*7))*k,q%3?'#c8ffe8':'#ffffff');}break;}
      case 'swallow':{const open=u<0.25?eOut(u/0.25):u>0.7?Math.max(0,1-(u-0.7)/0.3):1;riftRing(ctx,f.x,f.y,22*k*open,t,1);break;}
      case 'stormCast':{ctx.globalAlpha=a*0.5;ctx.fillStyle=dA(P.gl,0.5);ctx.beginPath();ctx.moveTo(f.x-10,f.y-60);ctx.lineTo(f.x+10,f.y-60);ctx.lineTo(f.x+70*k,f.y+40);ctx.lineTo(f.x-70*k,f.y+40);ctx.closePath();ctx.fill();break;}
      case 'exec':{riftRing(ctx,f.x,f.y,30*k*(1-u),t,a);break;}}
    ctx.restore();}
  g.skfx=g.skfx.filter(f=>f.t<f.max);}

/* ---------- 2: the black hole. a pinch of nothing with a hot ring round it is lobbed at the locked monster, hangs, drops, and everything near falls in ---------- */
function bhDraw(x,y,r,t,a,tilt){ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.drawImage(glowSpr('#ff8a3d'),-r*3,-r*3,r*6,r*6);ctx.restore();
  const disk=(front)=>{ctx.save();ctx.rotate(tilt||-0.25);ctx.scale(1,0.32);ctx.beginPath();if(front)ctx.arc(0,0,r*2.1,0,Math.PI);else ctx.arc(0,0,r*2.1,Math.PI,TAU);
    ctx.lineWidth=r*0.9;const g2=ctx.createLinearGradient(-r*2,0,r*2,0);g2.addColorStop(0,'#ff4fd8');g2.addColorStop(0.5,'#fff2a8');g2.addColorStop(1,'#ff8a3d');ctx.strokeStyle=g2;ctx.stroke();
    ctx.lineWidth=r*0.18;ctx.strokeStyle='rgba(255,255,255,0.8)';ctx.stroke();ctx.restore();};
  disk(false);ctx.fillStyle='#000000';ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fill();ctx.lineWidth=Math.max(1,r*0.12);ctx.strokeStyle='#ffd0a0';ctx.stroke();
  ctx.strokeStyle='rgba(255,240,220,0.5)';ctx.lineWidth=Math.max(0.6,r*0.05);ctx.beginPath();ctx.arc(0,0,r*1.25,0,TAU);ctx.stroke();disk(true);
  ctx.rotate(t*3);ctx.fillStyle='#ffffff';for(let q=0;q<3;q++){ctx.rotate(TAU/3);ctx.beginPath();ctx.arc(r*1.6,0,Math.max(0.6,r*0.08),0,TAU);ctx.fill();}ctx.restore();}
/* ---------- icons for the six powers ---------- */
function staffPaint(c,x,y,rot,k,sh,t,o){const m=ctx,put=(top,ky)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(k,k);c.translate(-19,31);c.beginPath();if(top)c.rect(-20,-70,80,50.8);else{c.translate(0,-19.2);c.scale(1,ky);c.translate(0,19.2);c.rect(-20,-19.4,80,60);}c.clip();c.lineJoin=c.lineCap='round';wizBody(t,null,Object.assign({cast:0,hurt:0,kick:0,lift:0,aimA:0,adx:0.4,M0:null,only:'staff'},o));c.restore();};ctx=c;try{put(false,sh);put(true);}finally{ctx=m;}}
// the six medals: one frame, one little horror in each. what matters most leans out over the frame. painted once per size
const SK_RIM={nova:['#c8fff6','#2fc4c0','#0c5a78'],exec:['#ffc8e0','#f0508a','#7a1458'],quake:['#ffe6a0','#f29a2e','#8a3a10'],purge:['#e8ffa8','#84d83a','#1f6a34'],meteor:['#ffd08a','#ff6a2e','#8a1a1c'],storm:['#cfe4ff','#4a84e8','#1c2a78'],lock:['#8a7cc0','#4a3a86','#1c1240']};
const skG=(c,x0,y0,x1,y1,...L)=>{const g=c.createLinearGradient(x0,y0,x1,y1);L.forEach((k,i)=>g.addColorStop(i/(L.length-1),k));return g;};
const skR=(c,x,y,r,...L)=>{const g=c.createRadialGradient(x,y,0,x,y,r);L.forEach((k,i)=>g.addColorStop(i/(L.length-1),k));c.fillStyle=g;c.fillRect(-20,-20,40,40);};
const skHalo=(c,col,x,y,r,a=1)=>{c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=a;c.drawImage(glowSpr(col),x-r,y-r,r*2,r*2);c.restore();};
const skBolt=(c,L,w)=>{for(const [k,cl] of [[w+1.5,C.ink],[w,'#7fdcff'],[w*0.45,'#ffffff']]){c.lineWidth=k;c.strokeStyle=cl;c.lineJoin='miter';c.beginPath();for(const p of L)c.lineTo(p[0],p[1]);c.stroke();}c.lineJoin='round';};
const skSkull=(c,x,y,r,a,o)=>{c.save();c.translate(x,y);c.rotate(a);rkSkull(c,r,Object.assign({lw:1},o));c.restore();};
// behind: inside the frame. front: free to lean out
const SK_ART={
  // an alarm clock that died of cold at the very second: finger bones for hands, a chain round it, a skull for a lock
  nova:{back(c){skR(c,0,-2,19,'#d8fbff','#4cc0d8','#125a8c','#0a2a58');c.strokeStyle='rgba(255,255,255,0.45)';c.lineWidth=0.6;c.beginPath();for(let k=0;k<11;k++){const b=k*0.571+0.2;c.moveTo(Math.cos(b)*11,Math.sin(b)*11);c.lineTo(Math.cos(b+0.08)*14,Math.sin(b+0.08)*14);c.lineTo(Math.cos(b-0.05)*17,Math.sin(b-0.05)*17);}c.stroke();
      msShape(c,()=>{c.beginPath();c.moveTo(-17,12.5);c.quadraticCurveTo(-8,8.6,0,11);c.quadraticCurveTo(9,8.4,17,12);c.lineTo(17,18);c.lineTo(-17,18);c.closePath();},'#e4f8ff',[-17,8,17,18],{lw:1});},
    front(c){for(const s of [-1,1]){c.save();c.translate(s*6.9,-11.6);c.rotate(s*0.56);msShape(c,()=>{c.beginPath();c.moveTo(-4.4,1.6);c.bezierCurveTo(-4.6,-4.4,4.6,-4.4,4.4,1.6);c.closePath();},'#ffc23a',[-4.4,-3,4.4,1.6],{lw:1.2});c.restore();}
      msShape(c,()=>{c.beginPath();c.arc(0,-1.4,11.6,0,TAU);},'#f2a92e',[-11.6,-13,11.6,10.2],{lw:1.5});
      msShape(c,()=>{c.beginPath();c.arc(0,-1.4,9,0,TAU);},'#fff6dc',[-9,-10.4,9,7.6],{lw:1.1,inner:()=>{const g=c.createLinearGradient(-8,-10,7,7);g.addColorStop(0,'rgba(120,214,255,0.6)');g.addColorStop(0.5,'rgba(200,240,255,0.05)');g.addColorStop(1,'rgba(70,160,230,0.55)');c.fillStyle=g;c.fillRect(-10,-12,20,20);}});
      for(let k=0;k<12;k++){const b=k/12*TAU,r0=k%3?7.2:6.3;c.lineWidth=k%3?0.8:1.5;c.strokeStyle=MS_INK;c.beginPath();c.moveTo(Math.cos(b)*r0,-1.4+Math.sin(b)*r0);c.lineTo(Math.cos(b)*8,-1.4+Math.sin(b)*8);c.stroke();}
      msBoneB(c,0,-1.4,4.2,-3.6,1.7);msBoneB(c,0,-1.4,-1,-8,1.5);msBall(c,0,-1.4,1.5,1.5,'#d8405a',0,0.8);
      kL(c,[[5.4,-9],[3,-6.6],[4.6,-4.8],[1.8,-2.6]],0.6,'rgba(20,60,110,0.75)');kL(c,[[3,-6.6],[0.6,-6.4]],0.5,'rgba(20,60,110,0.6)');
      // the chain, a swag down to the lock
      for(let k=0;k<13;k++){const u=k/12*2-1,x=u*15.6,y=6.2-7*u*u*0.9+(1-Math.abs(u))*0.8,b=Math.atan2(-12.6*u-Math.sign(u)*0.8,15.6);c.save();c.translate(x,y);c.rotate(b);for(const [w,cl] of [[2.3,MS_INK],[1.05,k%2?'#8ea2c0':'#dce8f8']]){c.lineWidth=w;c.strokeStyle=cl;c.beginPath();c.ellipse(0,0,k%2?1.5:1.9,k%2?0.35:1.15,0,0,TAU);c.stroke();}c.restore();}
      for(const [w,cl] of [[3.6,MS_INK],[1.7,'#c4d2e6']]){c.lineWidth=w;c.strokeStyle=cl;c.beginPath();c.moveTo(-3,9.6);c.lineTo(-3,6.6);c.arc(0,6.6,3,Math.PI,TAU);c.lineTo(3,9.6);c.stroke();}
      skSkull(c,0,12.4,5,0,{lw:1.2});c.fillStyle='#ffc23a';
      // icicles off the frame
      for(const [b,l,w] of [[-2.5,4.4,2],[-2.27,7,2.5],[-2.02,4.6,2],[-1.12,4.4,1.9],[-0.88,6.6,2.4],[-0.64,4,1.9]]){const x=Math.cos(b)*17.6,y=Math.sin(b)*17.6;kS(c,[[x-w,y-0.6],[x,y-1.6],[x+w,y-0.6],[x+w*0.35,y+l*0.55],[x,y+l,1],[x-w*0.4,y+l*0.5]],'#c2f2ff',0.95);kL(c,[[x-w*0.4,y+0.3],[x-w*0.15,y+l*0.5]],0.55,'#ffffff');}}},
  // the beam shows what is inside what it takes
  exec:{back(c){skR(c,0,-4,21,'#ff7ab0','#a82a80','#4a1260','#1c0838');c.fillStyle='#ffe8f4';for(const [x,y,r] of [[-12,-11,0.6],[12,-12,0.7],[-14,1,0.5],[13.6,3,0.6],[-10.5,6,0.4]]){c.beginPath();c.arc(x,y,r,0,TAU);c.fill();}
      msShape(c,()=>{c.beginPath();c.moveTo(-17,13);c.quadraticCurveTo(0,10.4,17,13);c.lineTo(17,18);c.lineTo(-17,18);c.closePath();},'#3a1a5c',[-17,11,17,18],{lw:1});kC(c,0,13.8,8.6,'#14041f',1.7);
      c.fillStyle=skG(c,0,-6,0,14,'#fffbd8','#a8fff0','rgba(110,240,255,0.55)');c.beginPath();c.moveTo(-5,-6);c.lineTo(5,-6);c.lineTo(10.4,13.6);c.quadraticCurveTo(0,16,-10.4,13.6);c.closePath();c.fill();
      c.lineWidth=0.7;c.strokeStyle='rgba(255,255,255,0.85)';c.beginPath();c.moveTo(-5,-5);c.lineTo(-10,13);c.moveTo(5,-5);c.lineTo(10,13);c.stroke();},
    front(c){c.save();c.translate(0,7.4);c.rotate(0.16);c.scale(0.94,0.94);
      // what it was, a shadow round the bones
      const L=[[[-1.6,1],[-5.6,-1.6],[-6.2,-5]],[[1.6,1],[5.4,0],[7.2,-3.6]],[[-0.8,6],[-3.4,8],[-3,11]],[[0.8,6],[3.6,6.8],[5.4,9.4]]];
      for(const l of L)kL(c,l,3.6,'#2a0c48');kS(c,[[-2.8,-1],[0,-2],[2.8,-1],[2.6,4],[1.6,7],[-1.6,7],[-2.6,4]],'#2a0c48',0.6,{flat:1});
      for(const l of L)kL(c,l,1.15,'#fffbe6');for(const l of L)for(const p of l)kC(c,p[0],p[1],0.95,'#fffbe6');
      kL(c,[[0,-1],[0,6.4]],1.1,'#fffbe6');for(const y of [0.4,2.2,4])kL(c,[[-2,y+0.6],[0,y],[2,y+0.6]],0.85,'#fffbe6');
      skSkull(c,0,-4.6,4.3,-0.1,{lw:1.1});c.restore();
      c.save();c.scale(0.43,0.43);c.translate(0,-22);drawSaucer(c,0,0,1,0.4,{wave:0});c.restore();
      for(const [x,y,r] of [[-7.2,9.4,1.1],[7.6,6.4,0.9],[-5.2,13,0.8]]){c.save();c.translate(x,y);c.rotate(x);kS(c,[[-r,0.2*r,1],[-0.2*r,-r,1],[r,-0.3*r,1],[0.4*r,r,1]],'#6a3a8a',0.7);c.restore();}}},
  // his staff goes in and somebody's head comes out
  quake:{back(c){skR(c,5,8,25,'#fff2a8','#ffb03a','#d85a1c','#6a1c1c');c.save();c.translate(6.4,11);c.fillStyle='rgba(255,246,190,0.34)';for(let k=0;k<9;k++){c.rotate(TAU/9);c.beginPath();c.moveTo(0,0);c.lineTo(-2.4,-30);c.lineTo(2.4,-30);c.closePath();c.fill();}c.restore();
      msShape(c,()=>{c.beginPath();c.moveTo(-17,8.6);c.lineTo(-8,9.4);c.lineTo(-1,8.2);c.lineTo(5,11);c.lineTo(10,8.4);c.lineTo(17,9.4);c.lineTo(17,18);c.lineTo(-17,18);c.closePath();},'#7a4636',[-17,8,17,18],{lw:1.2});
      for(const P of [[[6.4,10.6],[1.4,12.4],[-2,11.4],[-8.6,13.6]],[[6.4,10.6],[10,12.8],[14.6,12]],[[6.4,10.6],[5,13],[6.6,16.6]]])for(const [w,k] of [[2.4,C.ink],[1.2,'#ffcf4a']]){c.lineWidth=w;c.strokeStyle=k;c.beginPath();for(const [x,y] of P)c.lineTo(x,y);c.stroke();}},
    front(c){const fx=6.4,fy=10.4,ring=f=>{for(const [w,k] of [[2.7,C.ink],[1.4,'#7df3ff']]){c.lineWidth=w;c.strokeStyle=k;c.beginPath();c.ellipse(fx-1.4,fy,9.4,3,0,f?0:Math.PI,f?Math.PI:TAU);c.stroke();}};
      ring(false);for(const [x,y,r,b] of [[-4.6,4.2,1.7,0.4],[14.6,3.4,1.5,1.2]]){c.save();c.translate(x,y);c.rotate(b);kS(c,[[-1.1*r,0.3*r,1],[-0.4*r,-r,1],[0.8*r,-0.8*r,1],[1.2*r,0.4*r,1],[0.1*r,r,1]],'#b87850',1);c.restore();}
      staffPaint(c,-6.8,-7,-0.625,0.84,0.29,1.35,{fear:1});
      c.beginPath();for(let k=0;k<14;k++){const b=k/14*TAU-Math.PI/2,r=k%2?2.4:5.2-(k%4?1.4:0);c.lineTo(fx+Math.cos(b)*r,fy-0.6+Math.sin(b)*r*0.8);}c.closePath();c.fillStyle='#ffd84a';c.fill();c.lineWidth=1.2;c.strokeStyle=C.ink;c.stroke();kC(c,fx,fy-0.6,1.6,'#fffbe8');ring(true);
      kL(c,[[9.4,1.6],[9.8,4.2]],0.9,'#fff8d8');kL(c,[[12.4,1.6],[12.6,3.6]],0.9,'#fff8d8');skSkull(c,11,-5,5,0.36,{lw:1.2,miss:1});c.save();c.translate(2.8,-13.4);c.rotate(0.7);msBoneB(c,-2.6,0,2.6,0,1.4);c.restore();}},
  // swept back where it came from, and it does not want to go
  purge:{back(c){skR(c,-2,-2,21,'#d8ff7a','#4ab848','#12603c','#062a2c');c.strokeStyle='rgba(4,40,30,0.4)';c.lineWidth=0.6;c.beginPath();for(const y of [-9,-3,3,9])c.moveTo(-17,y),c.lineTo(17,y);for(let r=0;r<6;r++)for(let k=-3;k<4;k++){const x=k*6+(r%2)*3;c.moveTo(x,-15+r*6);c.lineTo(x,-9+r*6);}c.stroke();
      msShape(c,()=>{c.beginPath();c.moveTo(-17,10.6);c.quadraticCurveTo(0,9,17,10.6);c.lineTo(17,18);c.lineTo(-17,18);c.closePath();},'#2c5a4a',[-17,9,17,18],{lw:1});},
    front(c){skHalo(c,'#ff5ad8',-2.6,-1.6,20,1);riftRing(c,-2.6,-1.6,12,0.6,1);skHalo(c,'#8ff6ff',-2.6,-1.6,9,0.9);
      // an arm out of the hole, its fingers hooked over the edge
      skGrab(c);
      // the broom
      c.save();c.translate(4.6,2.6);c.rotate(0.62);
      msShape(c,()=>msRRect(c,-1.15,-21,2.3,21,1.1),'#c87a3a',[-1.2,-21,1.2,0],{lw:1.2});kL(c,[[-0.4,-19],[-0.4,-3]],0.5,'rgba(255,230,180,0.8)');
      kS(c,[[-3,-0.4,1],[3,-0.4,1],[5.6,6.4],[7,11.4,1],[4.4,10.4,1],[3,12.4,1],[0.6,10.8,1],[-1.6,12.6,1],[-3.4,10.6,1],[-6.4,11.6,1],[-5,6]],'#f2c044',1.3,{inner:()=>{for(const x of [-3.6,-1.8,0,1.8,3.6])kL(c,[[x*0.6,1],[x*1.3,11]],0.6,'rgba(130,70,20,0.65)');}});
      msShape(c,()=>msRRect(c,-3.6,-1.8,7.2,3.6,1),'#d8405a',[-3.6,-1.8,3.6,1.8],{lw:1.1});c.restore();
      // what it has swept up so far
      c.save();c.translate(-9.6,11.6);c.rotate(-0.4);msBoneB(c,-2.8,0,2.8,0,1.5);c.restore();msTooth(c,-4.4,14,2.6,2.2,3,{square:1,lw:0.7});for(const [x,y,r] of [[-13.4,7.6,1.3],[-6.6,8,0.9],[8.6,14,1.2]])msBall(c,x,y,r,r,'#a8f04a',0,0.8);}},
  // not a rock at all: a head, coming down, and glad of it
  meteor:{back(c){skR(c,4,4,24,'#ff9a3a','#c02c1c','#4c0e24','#16061c');c.fillStyle='#ffe0b8';for(const [x,y] of [[11,-11],[14,-4],[5,-14],[-14,5]]){c.beginPath();c.arc(x,y,0.6,0,TAU);c.fill();}
      msShape(c,()=>{c.beginPath();c.moveTo(-17,12.4);c.lineTo(-9,11);c.lineTo(-2,13);c.lineTo(8,11.4);c.lineTo(17,12.8);c.lineTo(17,18);c.lineTo(-17,18);c.closePath();},'#3a1418',[-17,11,17,18],{lw:1});kL(c,[[-16,12.4],[-9,11.4],[-2,13.4],[8,11.8],[16,13]],0.6,'#ff8a3a');},
    front(c){skHalo(c,'#ff7a2a',3,2.6,18,0.75);skFire(c);
      for(const [x,y,r] of [[-9,8.6,1.2],[-5.6,12.6,0.9],[13.6,-6,1],[13.4,11.6,1.1]]){kC(c,x,y,r+0.7,MS_INK);kC(c,x,y,r,'#ffb83a');kC(c,x-0.2,y-0.2,r*0.45,'#fff6c8');}}},
  // the hammer in its own weather, and the one it was thrown at
  storm:{back(c){skR(c,0,2,21,'#a8ecff','#3a78d8','#1c2a78','#0c0e34');
      kS(c,[[-19,-6],[-14,-11],[-8,-11.4],[-3,-16],[4,-15],[8,-11],[14,-11.4],[19,-6],[17,-2],[10,-3.4],[5,-1],[-1,-3],[-8,-0.6],[-14,-3]],'#56688f',1.3,{sd:0.2});kL(c,[[-13,-9.4],[-8,-10],[-4,-13.6],[2,-13.4]],0.9,'rgba(230,240,255,0.75)');
      c.strokeStyle='rgba(190,226,255,0.6)';c.lineWidth=0.8;c.beginPath();for(const [x,y] of [[-14,4],[12,2],[14,8],[4,12],[0,3]]){c.moveTo(x,y);c.lineTo(x-1.4,y+3.6);}c.stroke();},
    front(c){skHalo(c,'#5ac8ff',-3,-3,17,0.8);skBolt(c,[[-8,-3],[-12,2.4],[-7.8,3.4],[-9.6,8.6]],2);skBolt(c,[[14.8,-8],[11.4,-3.6],[15.2,-2],[12.6,3.4]],1.3);
      skHalo(c,'#bff4ff',-8.6,8,8,1);skSkull(c,-8.4,12,4.8,-0.16,{col:'#cfd4e6',lw:1.2});kL(c,[[-8.8,6.4],[-7.6,8.6],[-9.2,10]],0.9,'#7feaff');
      c.save();c.rotate(-0.5);c.scale(0.55,0.55);c.translate(0,-19.4);c.imageSmoothingQuality='high';c.drawImage(mjPic(c,mjSprite()),MJ_X0,MJ_Y0,MJ_SW,MJ_SH);mjEyes(c,0.9,0);c.restore();
      c.fillStyle='#fff';for(const [x,y,s] of [[2,12.6,1.9],[-14.4,-1,1.5]]){starPath(c,x,y,s,s*0.36,4,0);c.fill();}}}};
// a power nobody has met yet: cobwebs, and a lock that has bitten off the last finger that tried
SK_ART.lock={back(c){skR(c,0,-3,20,'#5a4a9c','#2e2162','#160c34','#0a0418');c.strokeStyle='rgba(214,204,255,0.4)';c.lineWidth=0.55;c.beginPath();for(const s of [-1,1]){const x=s*15,y=-13;for(const a of [0.12,0.62,1.12,1.6]){c.moveTo(x,y);c.lineTo(x-s*Math.cos(a)*13,y+Math.sin(a)*13);}for(const r of [4,7,10])for(let k=0;k<3;k++){const a=0.12+k*0.5,b=a+0.5;c.moveTo(x-s*Math.cos(a)*r,y+Math.sin(a)*r);c.quadraticCurveTo(x-s*Math.cos(a+0.25)*r*0.84,y+Math.sin(a+0.25)*r*0.84,x-s*Math.cos(b)*r,y+Math.sin(b)*r);}}c.stroke();},
  front(c){for(const [w,cl] of [[6,MS_INK],[3.4,'#a99ed0'],[1,'rgba(255,255,255,0.6)']]){c.lineWidth=w;c.strokeStyle=cl;c.beginPath();c.moveTo(-5.4,0);c.lineTo(-5.4,-6.4);c.arc(0,-6.4,5.4,Math.PI,TAU);c.lineTo(5.4,0);c.stroke();}
    msShape(c,()=>msRRect(c,-10.4,-3.4,20.8,17,4),'#7a68b8',[-10.4,-3.4,10.4,13.6],{lw:1.5});for(const [x,y] of [[-7.8,-0.8],[7.8,-0.8],[-7.8,11],[7.8,11]])msBall(c,x,y,1,1,'#c8bcec',0,0.7);
    skSkull(c,0,4.6,5.6,0,{col:'#cfc4e4',lw:1.2});c.save();c.translate(5.6,11.6);c.rotate(0.5);msBoneB(c,-2.4,0,3.4,0,1.7);c.restore();kC(c,3.4,11.2,0.9,'#c8285a');}};
const skGrab=c=>{kT(c,[[-1.6,0.4],[-5,-3.6],[-8.6,-6.2]],2.9,'#fff0cc');msBall(c,-9,-6.6,2.5,2.2,'#fff0cc',-0.6,1);
      for(const [x,y,X,Y,U,V] of [[-10.6,-5,-14,-5,-14.6,-2.4],[-10.8,-6.8,-15,-8.2,-16.4,-5.8],[-9.6,-8.4,-12.8,-12,-15,-10.8],[-7.6,-8.6,-8,-12.4,-10.2,-13.6]]){kL(c,[[x,y],[X,Y],[U,V]],2.7,MS_INK);kL(c,[[x,y],[X,Y],[U,V]],1.35,'#fff4d6');kC(c,X,Y,1,'#fff4d6');}};
const skFire=c=>{c.save();c.translate(3.4,3);c.rotate(-0.72);
      // the fire streams off the top of it
      const fl=(k,col,lw)=>kS(c,[[0,9.6*k],[-7*k,7.4*k],[-9.8*k,0.6*k],[-9.4*k,-8*k],[-11.6*k,-15*k,1],[-6.8*k,-11.4*k],[-5*k,-20*k,1],[-1.2*k,-13.4*k],[1.8*k,-23*k,1],[4.2*k,-13.2*k],[8.8*k,-18.4*k,1],[8.6*k,-9*k],[9.8*k,0],[7*k,7.4*k]],col,lw,{flat:1});
      fl(1,'#e8341c',1.4);c.save();c.translate(0,0.6);fl(0.86,'#ff8a24',0.01);fl(0.7,'#ffd84a',0.01);c.restore();c.restore();
      c.save();c.translate(3.6,3.4);c.rotate(-0.3);rkSkull(c,7,{col:'#a85c48',lw:1.4});
      for(const s of [-1,1]){skHalo(c,'#ffb02a',s*3.6,-0.9,5,1);kC(c,s*3.6,-0.7,1.7,'#ffe45a',1.3);kC(c,s*3.5,-0.6,0.8,'#ffffff',0.6);}
      for(const l of [[[-1,-8],[0.4,-5.6],[-1.2,-4]],[[0.4,-5.6],[2.6,-4.8]],[[5.8,-5.6],[5,-4.2]],[[-5.6,-5.6],[-4,-4.8],[-4.4,-3.6]]]){kL(c,l,1.5,'#4a0e14');kL(c,l,0.75,'#ffd23a');}c.restore();};
const SK_SPR=new Map();
function skMedal(id,dim,k){const key=id+k+(dim?'d':'');let S=SK_SPR.get(key);if(S)return S;const n=Math.ceil(48*k);
  const mk=()=>{const v=document.createElement('canvas');v.width=v.height=n;return [v,v.getContext('2d')];};
  if(dim){const src=skMedal(id,false,k),[v,b]=mk();b.drawImage(src,0,0);b.globalCompositeOperation='saturation';b.fillStyle='hsl(0,12%,50%)';b.fillRect(0,0,n,n);b.globalCompositeOperation='multiply';b.fillStyle='#8a72b8';b.fillRect(0,0,n,n);b.globalCompositeOperation='destination-in';b.drawImage(src,0,0);S=v;}
  else{const [v,c]=mk(),R=SK_RIM[id],A=SK_ART[id];S=v;c.scale(k,k);c.translate(24,24);c.lineCap=c.lineJoin='round';
    c.fillStyle=C.ink;c.beginPath();c.arc(0,0,20,0,TAU);c.fill();c.fillStyle=skG(c,-10,-17,10,17,...R);c.beginPath();c.arc(0,0,18.6,0,TAU);c.fill();
    c.strokeStyle='rgba(255,255,255,0.75)';c.lineWidth=0.8;c.beginPath();c.arc(0,0,17.9,-2.7,-1.3);c.stroke();
    c.fillStyle=C.ink;c.beginPath();c.arc(0,0,16.6,0,TAU);c.fill();c.save();c.beginPath();c.arc(0,0,15.7,0,TAU);c.clip();A.back(c);c.lineWidth=2.4;c.strokeStyle='rgba(10,0,30,0.35)';c.beginPath();c.arc(0,0,15.2,0,TAU);c.stroke();c.restore();
    c.save();c.lineCap=c.lineJoin='round';A.front(c);c.restore();}
  if(SK_SPR.size>72)SK_SPR.delete(SK_SPR.keys().next().value);SK_SPR.set(key,S);return S;}
// the frame of the medal is r, and what leans out goes a little past it
function skIconDraw(c,id,x,y,r,dim){const m=c.getTransform(),k=Math.max(1,Math.ceil(Math.hypot(m.a,m.b)*r/20*4)/4),S=skMedal(id,dim,k),h=r*1.2;c.save();c.imageSmoothingQuality='high';c.drawImage(S,x-h,y-h,h*2,h*2);c.restore();}
const SKICON={};
function skIcon(c,id,dim){const f=SKICON[id];if(!f)return false;f(c,performance.now()/1000);return true;}

/* ---------- names: the six powers belong to this universe now (called once the old names are all in, at the end of the script) ---------- */
const SK_ABD={"tr":["UFO Kaçırması","Kilitlendiğin canavarın üstüne bir UFO iner; ışını o bölgedeki her şeyi yukarı çekip kaçırır (tuş 2)."],"en":["UFO Abduction","A UFO swoops over the monster you are locked on; its beam lifts everything around it away (key 2)."],"de":["UFO-Entführung","Ein UFO schwebt über dem anvisierten Monster; sein Strahl zieht alles in der Nähe nach oben weg (Taste 2)."],"es":["Abducción OVNI","Un OVNI se sitúa sobre el monstruo fijado; su rayo se lleva todo lo que hay alrededor (tecla 2)."],"fr":["Enlèvement OVNI","Un OVNI fond sur le monstre verrouillé ; son rayon aspire tout ce qui l’entoure (touche 2)."],"it":["Rapimento UFO","Un UFO piomba sul mostro agganciato; il suo raggio risucchia via tutto ciò che ha intorno (tasto 2)."],"pt":["Abdução OVNI","Um OVNI para sobre o monstro travado; o raio leva embora tudo o que estiver em volta (tecla 2)."],"nl":["UFO-ontvoering","Een UFO duikt boven het vergrendelde monster; de straal trekt alles eromheen omhoog weg (toets 2)."],"pl":["Porwanie UFO","UFO zawisa nad namierzonym potworem; jego promień porywa wszystko dookoła (klawisz 2)."],"ru":["Похищение НЛО","НЛО зависает над выбранным монстром; его луч утаскивает вверх всё вокруг (клавиша 2)."]};
function skNames(){Object.entries({
  tr:{nova:'Zaman Kilidi',exec:'Kara Delik',quake:'Yerçekimi Dalgası',purge:'Portal Süpürgesi',storm:'UFO Desteği',sd:'10 sn boyunca bir UFO tepende durur ve her harfe lazer sıkar; öldürdüğün her canavar lazeri en yakın 2 canavara sektirir ve onları da öldürür (tuş 6).',sc:'UFO GELDİ!',nc:'ZAMAN DURDU!'},
  en:{nova:'Time Lock',exec:'Black Hole',quake:'Gravity Wave',purge:'Portal Sweep',storm:'UFO Backup',sd:'For 10 s a UFO hovers over you and lasers every letter; every monster you kill bounces the laser to the 2 closest monsters and kills them too (key 6).',sc:'UFO INCOMING!',nc:'TIME STOPS!'},
  de:{nova:'Zeitsperre',exec:'Schwarzes Loch',quake:'Schwerkraftwelle',purge:'Portalfeger',storm:'UFO-Verstärkung',sd:'10 s lang schwebt ein UFO über dir und lasert jeden Buchstaben; jedes besiegte Monster lenkt den Laser auf die 2 nächsten Monster und vernichtet sie (Taste 6).',sc:'UFO IM ANFLUG!',nc:'ZEIT STEHT!'},
  es:{nova:'Bloqueo temporal',exec:'Agujero negro',quake:'Onda gravitatoria',purge:'Barrido de portales',storm:'Refuerzo OVNI',sd:'Durante 10 s un OVNI flota sobre ti y dispara un láser a cada letra; cada monstruo que matas rebota el láser a los 2 más cercanos y también los mata (tecla 6).',sc:'¡LLEGA EL OVNI!',nc:'¡EL TIEMPO SE DETIENE!'},
  fr:{nova:'Verrou temporel',exec:'Trou noir',quake:'Onde gravitationnelle',purge:'Balayage de portails',storm:'Renfort OVNI',sd:'Pendant 10 s un OVNI plane au-dessus de toi et tire un laser sur chaque lettre ; chaque monstre tué renvoie le laser vers les 2 plus proches et les détruit aussi (touche 6).',sc:'OVNI EN APPROCHE !',nc:'LE TEMPS S’ARRÊTE !'},
  it:{nova:'Blocco temporale',exec:'Buco nero',quake:'Onda gravitazionale',purge:'Spazzaportali',storm:'Rinforzo UFO',sd:'Per 10 s un UFO resta sopra di te e spara un laser a ogni lettera; ogni mostro che uccidi rimbalza il laser sui 2 più vicini e uccide anche loro (tasto 6).',sc:'ARRIVA L’UFO!',nc:'IL TEMPO SI FERMA!'},
  pt:{nova:'Trava do tempo',exec:'Buraco negro',quake:'Onda gravitacional',purge:'Varredura de portais',storm:'Reforço OVNI',sd:'Por 10 s um OVNI paira sobre você e dispara um laser em cada letra; cada monstro que você mata rebate o laser para os 2 mais próximos e também os mata (tecla 6).',sc:'OVNI CHEGANDO!',nc:'O TEMPO PAROU!'},
  nl:{nova:'Tijdslot',exec:'Zwart gat',quake:'Zwaartekrachtgolf',purge:'Portaalveger',storm:'UFO-steun',sd:'10 s lang zweeft een UFO boven je en lasert elke letter; elk verslagen monster kaatst de laser naar de 2 dichtstbijzijnde monsters en doodt ze ook (toets 6).',sc:'UFO IN AANTOCHT!',nc:'DE TIJD STAAT STIL!'},
  pl:{nova:'Blokada czasu',exec:'Czarna dziura',quake:'Fala grawitacyjna',purge:'Portalowa miotła',storm:'Wsparcie UFO',sd:'Przez 10 s UFO wisi nad tobą i strzela laserem w każdą literę; każdy zabity potwór odbija laser do 2 najbliższych potworów i też je zabija (klawisz 6).',sc:'UFO NADLATUJE!',nc:'CZAS STANĄŁ!'},
  ru:{nova:'Стоп-время',exec:'Чёрная дыра',quake:'Гравиволна',purge:'Портальная метла',storm:'Поддержка НЛО',sd:'10 с над тобой висит НЛО и бьёт лазером по каждой букве; каждый убитый монстр перебрасывает лазер на 2 ближайших и тоже убивает их (клавиша 6).',sc:'ЛЕТИТ НЛО!',nc:'ВРЕМЯ ВСТАЛО!'},
}).forEach(([k,v])=>{const d=I18N[k];if(!d||!d.up)return;for(const id of ['nova','quake','purge'])if(d.up[id])d.up[id]=[v[id],d.up[id][1]];const ab=SK_ABD[k];if(ab&&d.up.exec)d.up.exec=[ab[0],ab[1]];d.novaCast=v.nc;});}
