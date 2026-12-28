/* ---------- a drum on fire: the spill and the drum burn as one body of flame, the paint chars outward from the mouth ---------- */
const BFIRE_T=9,FL_W=[0.78,1,0.92,0.66,0.38,0.15];
function barrelPool(p){const F=p.flow,s=p.s,sp=Math.min(1,(1-F.lvl)/Math.max(0.05,1-F.end)),gr=0.35+0.65*Math.sqrt(Math.max(0,sp)+0.08),rx=F.prx*gr,ry=F.prx*0.3*gr;
  if(F.mode==='tipped')return {cx:F.mx+F.side*(F.prx*0.75*gr),cy:1.5*s,rx,ry};
  if(F.mode==='leak')return {cx:F.side*(F.rx+F.prx*0.55*gr),cy:1.5*s,rx,ry};
  return {cx:F.pcx+F.side*F.prx*0.3*gr,cy:2*s,rx,ry};}
function barrelMouth(p){const F=p.flow;if(F.mode==='tipped')return [F.mx,F.my,p.h*1.25];
  if(F.mode==='leak'){const c=Math.cos(F.lean),sn=Math.sin(F.lean);return [F.hx*c-F.hy*sn,F.hx*sn+F.hy*c,p.h*0.62];}
  return [Math.sin(F.lean)*F.H,-Math.cos(F.lean)*F.H+1.5*p.s,p.h*1.05];}
function barrelIgnite(p){if(!p.flow||p.burnt)return;p.fire={t:0,T:BFIRE_T,goo:p.flow.goo};const [mx,my]=barrelMouth(p),q=barrelPool(p);p.qv+=4;
  burst(p.x+mx,p.y+my,'#ffd25a',12,'ember',240);burst(p.x+q.cx,p.y+q.cy,'#ff7a2a',10,'ember',160);}
function barrelFireStr(F){return Math.max(0,Math.min(1,F.t/0.5,(1-F.t/F.T)/0.25));}
function barrelFireStep(p,dt){const F=p.fire,W0=p.flow,a0=F.t;F.t+=dt;const str=barrelFireStr(F),q=barrelPool(p),[mx,my,ms]=barrelMouth(p);
  if(!p.chr)barrelChar(p,0);else if(!p.hot)barrelChar(p,1);
  // it empties while it burns, and what has burnt turns to tar
  if(W0.lvl>W0.end)W0.lvl=Math.max(W0.end,W0.lvl-dt/(F.T*0.75));const tar=Math.round(clamp((F.t/F.T-0.6)/0.35,0,1)*5)/5;if(tar!==F.tar){F.tar=tar;W0.goo=dMix(F.goo,'#2c2432',tar);}
  if(Math.floor(a0/1.9+p.ph)!==Math.floor(F.t/1.9+p.ph)&&str>0.6){F.hic=1;p.qv+=3.4;burst(p.x+mx,p.y+my-ms*0.3,'#ffe07a',5,'ember',210);} // it hiccups
  F.hic=Math.max(0,(F.hic||0)-dt*2.6);
  if(Math.random()<dt*9*str)burst(p.x+q.cx+rand(-q.rx,q.rx)*0.8,p.y+q.cy-rand(4,14),Math.random()<0.5?'#ffb03a':'#ff6a1a',1,'ember',110);
  if(Math.random()<dt*8*str)burst(p.x+mx+rand(-3,3),p.y+my-ms*0.7,Math.random()<0.5?'#ffd25a':'#ff7a2a',1,'ember',130);
  if(str>0.4&&G&&G.state==='play')for(const e of G.enemies){if(e.dead||e.spell||e.boss||e.spawn>0.5||e.doomed)continue;
    const dx=(e.x-(p.x+q.cx))/(q.rx+e.r*0.35),dy=(e.y+e.r*0.85-(p.y+q.cy))/(q.ry+e.r*0.3);if(dx*dx+dy*dy<1){e.ashed=true;e.progress=e.chars.length;complete(e,false);}}
  if(F.t>=F.T){p.fire=null;p.scorch=0;p.burnt=performance.now();W0.goo='#2c2432';W0.lvl=W0.end;if(p.chr)p.spr=p.chr;p.smoke=5;}}
// into the drum's own space: standing on 0, mouth at -34s, whichever way it lies
function drumIn(c,p,back){const F=p.flow,s=p.s,tp=F.mode==='tipped';if(back){if(tp){c.rotate(-F.side*Math.PI/2);c.translate(F.side*17*s,11*s);}else c.rotate(-F.lean);}
  else if(tp){c.translate(-F.side*17*s,-11*s);c.rotate(F.side*Math.PI/2);}else c.rotate(F.lean);}
function drumHeart(p){const F=p.flow;return F.mode==='leak'?[F.hx,F.hy]:[0,-34*p.s];}
function drumPath(s){const p=new Path2D(),H=34*s,r=12*s;p.moveTo(-r,0);p.quadraticCurveTo(-r-1.8*s,-H/2,-r,-H);p.ellipse(0,-H,r,3.4*s,0,Math.PI,TAU);p.quadraticCurveTo(r+1.8*s,-H/2,r,0);p.ellipse(0,0,r,3.4*s,0,0,Math.PI);p.closePath();return p;}
// two pictures, painted once, a frame apart: 0 the blistered black drum, 1 what glows in it
function barrelChar(p,hot){const s=p.s,H=34*s,r=12*s,[k,b]=wCanvas(p.bw,p.bh),[hx,hy]=drumHeart(p),rnd=(i,j)=>srand(i*7.3+j*3.1+p.ph*5);b.lineCap='round';
  if(!hot){b.filter='brightness(0.5) saturate(0.4) sepia(0.35)';b.drawImage(p.spr,0,0,p.bw,p.bh);b.filter='none';b.globalCompositeOperation='source-atop';b.translate(p.ox,p.oy);drumIn(b,p);
    const g=b.createRadialGradient(hx,hy,r*0.4,hx,hy,H*1.15);g.addColorStop(0,'rgba(14,8,18,0.82)');g.addColorStop(0.55,'rgba(26,14,26,0.5)');g.addColorStop(1,'rgba(40,20,30,0.12)');b.fillStyle=g;b.fillRect(-H*2,-H*2,H*4,H*4);
    for(let i=0;i<11;i++){const x=(rnd(i,1)*2-1)*r*0.9,y=-rnd(i,2)*H,w=(1.6+rnd(i,3)*2.6)*s;// paint curling off bare, rusted metal
      b.fillStyle=i%3?'#7a4630':'#8d8894';b.beginPath();for(let q=0;q<8;q++){const a=q/8*TAU,d=w*(0.6+0.6*rnd(i*8+q,4));q?b.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d*0.8):b.moveTo(x+d,y);}b.closePath();b.fill();b.lineWidth=0.7*s;b.strokeStyle='rgba(12,6,16,0.85)';b.stroke();b.strokeStyle='rgba(255,220,190,0.35)';b.lineWidth=0.5*s;b.beginPath();b.arc(x-0.3*s,y-0.4*s,w*0.8,3.4,5);b.stroke();}
    for(let i=0;i<16;i++){const x=(rnd(i,5)*2-1)*r*0.9,y=-rnd(i,6)*H,w=(0.6+rnd(i,7)*0.9)*s;b.fillStyle='rgba(16,8,20,0.8)';b.beginPath();b.arc(x,y,w,0,TAU);b.fill();b.fillStyle='rgba(255,230,220,0.35)';b.beginPath();b.arc(x-w*0.3,y-w*0.35,w*0.35,0,TAU);b.fill();}
    p.chr=k;return;}
  b.translate(p.ox,p.oy);drumIn(b,p);const g=b.createRadialGradient(hx,hy,0,hx,hy,H*0.72);g.addColorStop(0,'rgba(255,190,90,0.95)');g.addColorStop(0.35,'rgba(255,96,26,0.7)');g.addColorStop(1,'rgba(200,20,10,0)');b.fillStyle=g;b.fillRect(-H*2,-H*2,H*4,H*4);
  for(const [y,a] of [[-H*0.72,1],[-H*0.32,0.55],[0,0.35]])for(const [w,cl] of [[2.6,'#d82a10'],[1.3,'#ff9a3a']]){b.globalAlpha=a;b.lineWidth=w*s;b.strokeStyle=cl;b.beginPath();b.ellipse(0,y,r+s,2.8*s,0,0,Math.PI);b.stroke();}
  b.globalAlpha=0.9;b.strokeStyle='#ff7a2a';for(let i=0;i<7;i++){let x=(rnd(i,8)*2-1)*r*0.8,y=-rnd(i,9)*H;b.lineWidth=(0.6+rnd(i,3)*0.5)*s;b.beginPath();b.moveTo(x,y);for(let q=0;q<4;q++){x+=(rnd(i*4+q,2)-0.5)*6*s;y+=(rnd(i*4+q,6)-0.3)*5*s;b.lineTo(x,y);}b.stroke();}
  b.setTransform(1,0,0,1,0,0);b.globalAlpha=1;b.globalCompositeOperation='destination-in';b.drawImage(p.spr,0,0);p.hot=k;}
// the drum itself, in the thing's own frame: the burnt picture spreads from the mouth behind a glowing edge
function barrelSkin(c,p,t){const F=p.fire,s=p.s;if(!F){const a=1-(performance.now()-p.burnt)/7000;if(a>0&&p.hot){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a*(0.5+0.15*Math.sin(t*5+p.ph));c.drawImage(p.hot,-p.ox,-p.oy,p.bw,p.bh);c.restore();}return;}
  if(!p.chr)return;const [hx,hy]=drumHeart(p),R=Math.min(1,F.t/(F.T*0.62))*46*s,ed=new Path2D();
  for(let i=0;i<=26;i++){const a=i/26*TAU,d=Math.max(0,R+(srand((i%26)*3.7+p.ph)-0.5)*7*s*Math.min(1,R/(8*s))+Math.sin(t*2+i*2)*0.4*s);i?ed.lineTo(hx+Math.cos(a)*d,hy+Math.sin(a)*d):ed.moveTo(hx+d,hy);}ed.closePath();
  c.save();drumIn(c,p);c.save();c.clip(ed);drumIn(c,p,1);c.drawImage(p.chr,-p.ox,-p.oy,p.bw,p.bh);
  if(p.hot){c.globalCompositeOperation='lighter';c.globalAlpha=barrelFireStr(F)*(0.62+0.16*Math.sin(t*9+p.ph)+0.1*Math.sin(t*21)+0.3*(F.hic||0));c.drawImage(p.hot,-p.ox,-p.oy,p.bw,p.bh);}c.restore();
  if(R<45*s){c.clip(drumPath(s));c.lineJoin='round';for(const [w,cl] of [[3,'rgba(214,44,14,0.75)'],[1.5,'#ff9a2e'],[0.6,'#fff0a8']]){c.lineWidth=w*s;c.strokeStyle=cl;c.stroke(ed);}}c.restore();}

/* --- the fire: many tongues, filled layer by layer, so they melt into one body with a single outline --- */
// a tongue: x,y its foot, w,h its size, s its seed, b how far the tip leans (in h), o:1 when it leaves sideways and then climbs
function flTongue(p,T,kw,kh,t,lag){const w=T.w*kw*0.5,h=T.h*kh,N=6,L=[];
  const X=v=>{const u=v*kh;return T.x+T.b*T.h*(T.o?1-(1-u)*(1-u):Math.pow(u,1.5))+T.w*u*(0.36*Math.sin(t*6.8-u*4.4+T.s-lag)+0.13*Math.sin(t*12.7-u*8+T.s*2.3));};
  for(let i=0;i<N;i++){const u=i/N;L.push([X(u),T.y-h*u,w*FL_W[i]]);}const tx=X(1),ty=T.y-h,l=L[N-1];
  p.moveTo(L[0][0]-L[0][2],L[0][1]);for(let i=1;i<N;i++){const a=L[i],b=L[i+1]||[tx,ty,0];p.quadraticCurveTo(a[0]-a[2],a[1],i<N-1?(a[0]-a[2]+b[0]-b[2])/2:tx,i<N-1?(a[1]+b[1])/2:ty);}
  for(let i=N-1;i>0;i--){const a=L[i],b=L[i-1];p.quadraticCurveTo(a[0]+a[2],a[1],i>1?(a[0]+a[2]+b[0]+b[2])/2:b[0]+b[2],i>1?(a[1]+b[1])/2:b[1]);}
  p.quadraticCurveTo(T.x,T.y+w*0.36,L[0][0]-L[0][2],L[0][1]);p.closePath();return [tx,ty];}
const FL_L=[[1,1,'#c8261a','#f4641c'],[0.76,0.78,'#f0601a','#ffa62a'],[0.52,0.54,'#ffab2c','#ffe066'],[0.28,0.32,'#ffe27a','#fffdf0']];
function flBody(c,list,t,s,goo,root){if(!list.length)return;let y0=1e9,y1=-1e9;const P=FL_L.map(()=>new Path2D());
  for(const T of list){T.h*=0.86+0.14*Math.sin(t*8.3+T.s*5)+0.07*Math.sin(t*19+T.s);y0=Math.min(y0,T.y-T.h);y1=Math.max(y1,T.y+T.w*0.2);
    FL_L.forEach(([kw,kh],i)=>{const tip=flTongue(P[i],T,kw,kh,t,i*0.35);
      if(!i){// the tip tears off and sails up, curling, until it is gone
        const v=(t*1.25+T.s*0.37)%1,r=T.w*0.17*(1-v),x=tip[0]+T.b*T.h*0.25*v+Math.sin(t*7+T.s-v*4)*T.w*0.2,y=tip[1]-T.h*0.42*v;if(r>0.35*s)for(const [q,k] of [[0,1],[2,0.5]]){P[q].moveTo(x-r*k,y);P[q].quadraticCurveTo(x-r*k*0.5,y-r*k*1.5,x+Math.sin(t*9+T.s)*r*0.6,y-r*k*2.7);P[q].quadraticCurveTo(x+r*k*1.1,y-r*k,x+r*k,y);P[q].quadraticCurveTo(x,y+r*k*1.6,x-r*k,y);P[q].closePath();}}});}
  if(root){const [x,y,rx,ry]=root;y1=Math.max(y1,y+ry);[1,0.86,0.7,0.48].forEach((k,i)=>{P[i].moveTo(x+rx*k,y);P[i].ellipse(x,y,rx*k,ry*k,0,0,TAU);});}
  c.lineJoin='round';c.lineWidth=2.1*s;c.strokeStyle='#4a0c18';c.stroke(P[0]);
  P.forEach((p,i)=>{const g=c.createLinearGradient(0,y0,0,y1),[,,a,b]=FL_L[i];g.addColorStop(0,a);g.addColorStop(0.72,b);g.addColorStop(1,goo&&i<2?dMix(b,goo,0.55):b);c.fillStyle=g;c.fill(p);});}
// the spill's flames in rows from back to front; the front row is drawn after the drum
function flPool(c,p,t,front){const F=p.fire,str=barrelFireStr(F),q=barrelPool(p),s=p.s,u=F.t/F.T,L=[],n=Math.max(3,Math.min(6,Math.round(q.rx/(5.5*s))));
  for(const [row,oy,wd,hk] of front?[[2,0.62,0.66,0.55]]:[[0,-0.5,0.7,0.9],[1,0.05,0.88,0.8]])for(let i=0;i<n;i++){const r=(i+0.5)/n*2-1+(srand(i*3.1+row*7+p.ph)-0.5)*0.22,sd=i*2.1+row*3.7+p.ph*5,g=clamp((F.t-0.1-Math.abs(r)*0.45-row*0.08)/0.4,0,1)*str;if(g<=0.05)continue;
    const w=q.rx*2*wd/n*1.55*(0.6+0.4*g);L.push({x:p.x+q.cx+r*q.rx*wd,y:p.y+q.cy+q.ry*oy*(front?Math.sqrt(1-r*r*0.7):1),w,h:(q.rx*0.62+7*s)*hk*(1.1-0.55*r*r)*(0.7+0.6*srand(i*5.3+row+p.ph))*g*(1-u*0.3),s:sd,b:-r*0.16});}
  flBody(c,L,t,s,F.goo);}
function barrelFireUnder(c,p,t){const F=p.fire,str=barrelFireStr(F);if(str<=0)return;const q=barrelPool(p),s=p.s,fk=0.85+0.1*Math.sin(t*13+p.ph)+0.05*Math.sin(t*29);
  // light thrown on the ground round it
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.42*str*fk;const gx=p.x+q.cx*0.6,gr=q.rx+34*s;c.drawImage(glowSpr('#ff7a2a'),gx-gr,p.y+q.cy-gr*0.42,gr*2,gr*0.84);c.restore();
  // the liquid boils: dark skin, white-hot seams running outward, blisters that swell and pop
  c.save();c.beginPath();c.ellipse(p.x+q.cx,p.y+q.cy,q.rx*0.94,q.ry*0.92,0,0,TAU);c.clip();c.translate(p.x+q.cx,p.y+q.cy);c.scale(1,q.ry/q.rx);c.globalAlpha=str;
  const g=c.createRadialGradient(0,0,0,0,0,q.rx);g.addColorStop(0,'#fff0a0');g.addColorStop(0.4,'rgba(255,166,50,0.95)');g.addColorStop(0.8,'rgba(226,70,24,0.8)');g.addColorStop(1,'rgba(90,16,24,0.7)');c.fillStyle=g;c.fillRect(-q.rx,-q.rx,q.rx*2,q.rx*2);
  for(let k=0;k<3;k++){const v=(t*0.55+k/3)%1;c.globalAlpha=str*(1-v)*0.8;c.lineWidth=q.rx*0.07;c.strokeStyle='#fff6c0';c.beginPath();for(let i=0;i<=14;i++){const a=i/14*TAU,d=q.rx*v*(1+0.14*Math.sin(a*4+k*2+t));i?c.lineTo(Math.cos(a)*d,Math.sin(a)*d):c.moveTo(d,0);}c.stroke();}c.restore();
  for(let k=0;k<4;k++){const v=(t*0.9+k*0.27+p.ph)%1,id=Math.floor(t*0.9+k*0.27+p.ph)+k*9,a=srand(id*3.3)*TAU,x=p.x+q.cx+Math.cos(a)*q.rx*0.72,y=p.y+q.cy+Math.sin(a)*q.ry*0.7,r=(1+v*2.2)*s;c.globalAlpha=str;c.lineWidth=0.8*s;c.strokeStyle='#4a0c18';if(v<0.8){c.fillStyle=F.goo;c.beginPath();c.arc(x,y,r,Math.PI,TAU);c.ellipse(x,y,r,r*0.35,0,0,Math.PI);c.fill();c.stroke();c.fillStyle='#fffbe0';c.beginPath();c.arc(x-r*0.35,y-r*0.5,r*0.24,0,TAU);c.fill();}}c.globalAlpha=1;
  flPool(c,p,t,false);}
// black smoke in rolling puffs, lit from below while it is young; now and then one of them has a face
function flSmoke(c,p,x,y,t){const F=p.fire,s=p.s,lf=2.3;for(let k=Math.floor((F.t-lf)/0.34);k<=F.t/0.34;k++){if(k<1||k*0.34>F.T*0.86)continue;const v=(F.t-k*0.34)/lf;if(v<0||v>=1)continue;
    const r=(3.4+v*8.5)*s,X=x+Math.sin(k*2.4+v*3)*6*s*v+v*v*13*s,Y=y-v*52*s,a=Math.min(1,v*7)*Math.pow(1-v,0.7)*0.92,ro=k*1.3+v*1.6;c.globalAlpha=a;
    const lob=(d,o)=>{c.beginPath();for(let i=0;i<4;i++){const q=ro+i*TAU/4,z=r*(0.62+0.16*srand(k*4+i));c.moveTo(X+o+Math.cos(q)*r*0.52+z*d,Y+o+Math.sin(q)*r*0.45);c.arc(X+o+Math.cos(q)*r*0.52,Y+o+Math.sin(q)*r*0.45,z*d,0,TAU);}c.fill();};
    c.fillStyle='#241c2c';lob(1,0);c.fillStyle='#4a3f54';lob(0.72,-r*0.16);if(v<0.4){c.globalAlpha=a*(1-v/0.4)*0.8;c.fillStyle='#ff7a2a';c.beginPath();c.ellipse(X,Y+r*0.62,r*0.72,r*0.3,0,0,TAU);c.fill();}
    if(k%6===3&&v>0.18){c.globalAlpha=a*Math.min(1,(v-0.18)*6);c.fillStyle='#120c18';for(const d of [-1,1]){c.beginPath();c.ellipse(X+d*r*0.34,Y-r*0.16,r*0.2,r*0.27,d*0.25,0,TAU);c.fill();}c.beginPath();c.ellipse(X,Y+r*0.45,r*0.17,r*(0.18+0.16*Math.sin(t*4)**2),0,0,TAU);c.fill();}}c.globalAlpha=1;}
// the fire is somebody. it grins while there is plenty to burn, and panics as it goes out
function flFace(c,x,y,r,t,op,bad){if(op<0.05)return;const {px}=playerPos(),lk=clamp((px-x)/200,-1,1)*r*0.12;c.save();c.translate(x,y);c.globalAlpha=op;c.lineJoin='round';
  for(const d of [-1,1]){c.fillStyle='#5a0c16';c.beginPath();if(bad)c.ellipse(d*r*0.42,-r*0.1,r*0.3,r*0.36,0,0,TAU);else{c.moveTo(d*r*0.12,r*0.02);c.quadraticCurveTo(d*r*0.4,-r*0.16,d*r*0.86,-r*0.46);c.quadraticCurveTo(d*r*0.86,r*0.26,d*r*0.42,r*0.24);c.quadraticCurveTo(d*r*0.18,r*0.2,d*r*0.12,r*0.02);}c.closePath();c.fill();
    c.fillStyle='#fffbe0';c.beginPath();c.arc(d*r*0.46+lk,bad?-r*0.1:r*0.04,r*(bad?0.12:0.1),0,TAU);c.fill();}
  c.fillStyle='#5a0c16';c.beginPath();if(bad)c.ellipse(0,r*0.62,r*0.2,r*(0.2+0.08*Math.sin(t*20)),0,0,TAU);else{const o=0.3+0.14*Math.sin(t*6);c.moveTo(-r*0.72,r*0.36);for(let i=0;i<6;i++){c.lineTo(-r*0.6+i*r*0.24,r*(i%2?0.44:0.62));}c.lineTo(r*0.72,r*0.36);c.quadraticCurveTo(r*0.4,r*(0.7+o),0,r*(0.72+o));c.quadraticCurveTo(-r*0.4,r*(0.7+o),-r*0.72,r*0.36);}c.closePath();c.fill();c.restore();}
function barrelFireOver(c,p,t){const F=p.fire,str=barrelFireStr(F);if(str<=0)return;const W0=p.flow,s=p.s,H=34*s,[mx,my]=barrelMouth(p),x=p.x+mx,y=p.y+my,sd=W0.side,big=str*(1+0.4*(F.hic||0)),L=[],T=(dx,dy,w,h,b,o,k)=>L.push({x:x+dx*s,y:y+dy*s,w:w*s*(0.5+0.5*big),h:h*H*big,s:p.ph*3+k*1.9,b,o});c.save();c.lineCap='round';
  flSmoke(c,p,x+(W0.mode==='upright'?0:sd*9*s),y-H*0.75*big,t);
  c.globalCompositeOperation='lighter';c.globalAlpha=0.5*str;const gr=H*1.25;c.drawImage(glowSpr('#ff7a2a'),x-gr,y-H*0.35-gr,gr*2,gr*2);c.globalCompositeOperation='source-over';c.globalAlpha=1;
  let rt=0,fx=x,fy=y-H*0.27*big,fr=6.2*s*big;
  if(W0.mode==='tipped'){// it roars out of the open end and turns up
    c.save();c.beginPath();c.ellipse(x,y,W0.mrx*0.84,W0.mry*0.84,0,0,TAU);c.clip();const g=c.createLinearGradient(0,y-W0.mry,0,y+W0.mry);g.addColorStop(0,'#c22a18');g.addColorStop(0.5,'#ff9a2e');g.addColorStop(1,'#fff2a8');c.globalAlpha=str;c.fillStyle=g;c.fillRect(x-W0.mrx,y-W0.mry,W0.mrx*2,W0.mry*2);c.restore();
    T(sd*2,7,9,0.8,sd*0.55,1,1);T(sd*1.4,2,12,1.05,sd*0.4,1,2);T(sd*0.6,-4,9,0.85,sd*0.24,1,3);T(0,-8,6,0.55,sd*0.1,1,4);rt=[x,y,W0.mrx*1.05,W0.mry*0.9];fx=x+sd*8*s*big;fy=y-H*0.3*big;fr=5.4*s*big;}
  else if(W0.mode==='leak'){// a torch at the hole, and a whistling jet out of the bung
    rt=[x+sd*0.6*s,y,2.6*s,3.6*s];T(0,1.6,7,0.55,sd*0.62,1,1);T(0,0,9,0.85,sd*0.42,1,2);T(-sd*0.6,-1.4,6,0.6,sd*0.2,1,3);const c0=Math.cos(W0.lean),s0=Math.sin(W0.lean),bx=5.4*s,by=-34.6*s;L.push({x:p.x+bx*c0-by*s0,y:p.y+bx*s0+by*c0,w:4.4*s*big,h:H*0.62*big,s:p.ph*7,b:0.05,o:0});fx=x+sd*7*s*big;fy=y-H*0.24*big;fr=4*s*big;}
  else{rt=[x,y,9.8*s,2.7*s];for(let i=0;i<5;i++){const q=(i-2)/2;T(q*7.6,1.5*Math.sqrt(1-q*q*0.8),i===2?14:9.5,i===2?1.12:i%2?0.86:0.55,-q*0.14,0,i);}}
  flBody(c,L,t,s,0,rt);const bad=F.t>F.T*0.74,cy=F.t%3.4;flFace(c,fx+Math.sin(t*6.8-1.6+p.ph*3)*1.2*s,fy,fr,t,bad?str*1.4:clamp(Math.min((cy-1)/0.25,(3-cy)/0.25),0,1)*0.92,bad);
  c.restore();flPool(c,p,t,true);}
