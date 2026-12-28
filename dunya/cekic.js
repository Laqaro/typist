/* ================= THE HAMMER OF SKILL 6: Mjolnir, as the myths and the old amulets have it. Forged steel, gold, a haft that came out too short, runes that say
   "Thor, hallow", and at its end two gold beasts and two ravens that never sleep. It drops in huge, is caught, swallows the first bolt, and then does the work itself: every kill
   throws it, it cracks the victim and the two next to it, and comes back to the hand, as it always does. ---------- */
const MJ_IN=0.42,MJ_OUT=0.5,MJ_S=1.42,MJ_A=-1.12,MJ_GY=43,MJ_HY=2.5,MJ_SS=9,MJ_X0=-29,MJ_Y0=-13,MJ_SW=58,MJ_SH=67;
let MJ_SPR=null,MJ_RSPR=null,MJ_GLOW=null;
function mjGlow(){if(MJ_GLOW)return MJ_GLOW;const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d'),g=x.createRadialGradient(48,48,0,48,48,48);
  g.addColorStop(0,'rgba(140,250,255,0.9)');g.addColorStop(0.35,'rgba(70,170,255,0.45)');g.addColorStop(1,'rgba(60,80,255,0)');x.fillStyle=g;x.fillRect(0,0,96,96);return MJ_GLOW=c;}
const mjSheet=()=>{const v=document.createElement('canvas');v.width=MJ_SW*MJ_SS;v.height=MJ_SH*MJ_SS;const c=v.getContext('2d');c.scale(MJ_SS,MJ_SS);c.translate(-MJ_X0,-MJ_Y0);c.lineJoin=c.lineCap='round';return [v,c];};
const mjPath=f=>{const p=new Path2D();f(p);return p;};
// the engraving: "Thor, hallow" in the words the old amulets carry, a ring of knots round the middle, and the world tree growing out of it to both sides
const MJ_RN={th:[[[0,0],[0,1]],[[0,0.22],[0.5,0.48],[0,0.74]]],u:[[[0,1],[0,0],[0.52,0.3],[0.52,1]]],r:[[[0,1],[0,0],[0.5,0.22],[0.04,0.48],[0.52,1]]],w:[[[0,1],[0,0],[0.5,0.24],[0,0.48]]],i:[[[0.2,0],[0.2,1]]],g:[[[0,0],[0.62,1]],[[0.62,0],[0,1]]]};
const mjEngrave=(p,k=7)=>{const L=(...q)=>q.forEach((o,i)=>i?p.lineTo(...o):p.moveTo(...o)),dia=(x,y,r)=>L([x,y-r],[x+r*0.8,y],[x,y+r],[x-r*0.8,y],[x,y-r]);if(k&1)for(const [r,x] of [['th',-20.4],['u',-18.1],['r',-15.7],['w',13.2],['i',15.1],['g',16.7],['i',19]])for(const s of MJ_RN[r])L(...s.map(q=>[x+q[0]*3.1,-3.3+q[1]*4]));
  if(k&2){for(const f of [0,1])for(let i=0;i<=60;i++){const a=i/60*TAU,r=4.15+Math.sin(a*7+f*Math.PI)*0.5;i?p.lineTo(Math.cos(a)*r,-2+Math.sin(a)*r):p.moveTo(r,-2);}
    for(const s of [-1,1]){L([s*4.8,-2.2],[s*7.4,-2.6]);L([s*5.4,-2.3],[s*6.6,-4.2],[s*8.6,-4.6]);L([s*6.6,-4.2],[s*6.4,-5.6]);dia(s*6.4,-6.1,0.5);L([s*5.4,-2.3],[s*6.8,-0.7],[s*8.4,-0.6]);L([s*6.8,-0.7],[s*6.6,0.7]);dia(s*6.6,1.2,0.5);L([s*11.4,-2.6],[s*12.4,-2.7]);L([s*11.2,-3.6],[s*12.6,-4.7]);L([s*11.9,-4.15],[s*11.8,-5.2]);L([s*1.6,-6],[s*2.4,-7.4]);L([s*2,-6.7],[s*3.4,-7.1]);p.moveTo(s*3.4,1.2);p.quadraticCurveTo(s*4.8,1.6,s*5,0.6);}
    L([0,-6.4],[0,-8.6]);L([-1.1,-8.2],[0,-7.1],[1.1,-8.2]);}
  if(k&4)for(const s of [-1,1]){for(const f of [-1,1])for(let i=0;i<=20;i++){const u=i/20,X=s*(8.6+u*7.6),Y=5.5+u*1.6+f*Math.sin(u*Math.PI*4)*0.75;i?p.lineTo(X,Y):p.moveTo(X,Y);}p.moveTo(s*20.8,-3.4);p.quadraticCurveTo(s*14.6,-3.5,s*9.7,-5);p.quadraticCurveTo(s*5,-6.7,s*2.5,-8.5);}};
function mjSprite(){if(MJ_SPR)return MJ_SPR;const [v,c]=mjSheet(),I='#0b0716',G=(x0,y0,x1,y1,...cs)=>{const g=c.createLinearGradient(x0,y0,x1,y1);cs.forEach((q,i)=>g.addColorStop(i/(cs.length-1),q));return g;},P=mjPath,
  F=(p,f,w=0.8)=>{if(w){c.lineWidth=w*2;c.strokeStyle=I;c.stroke(p);}c.fillStyle=f;c.fill(p);},L=(f,s,w)=>{c.lineWidth=w;c.strokeStyle=s;c.stroke(typeof f==='function'?P(f):f);},ci=(x,y,r,q=r,a=0)=>P(p=>p.ellipse(x,y,r,q,a,0,TAU)),IN=(p,f)=>{c.save();c.clip(p);f();c.restore();},gold=(x0,y0,x1,y1)=>G(x0,y0,x1,y1,'#ffeeb0','#dca63c','#93601c','#4c2a0c');
  let sd=11;const r=()=>(sd=(sd*16807)%2147483647)/2147483647,
  // a coin with a threefold whirl and a beaded rim
  coin=(x,y,R)=>{c.fillStyle='rgba(6,4,18,0.45)';c.fill(ci(x+0.25,y+0.4,R*1.12));F(ci(x,y,R),gold(x-R*0.8,y-R,x+R*0.8,y+R),0.32);L(ci(x,y,R*0.74),'rgba(70,34,6,0.85)',R*0.1);const n=R>2?22:12;for(let q=0;q<n;q++){const a=q/n*TAU;c.fillStyle=q/n>0.5?'#fff2b8':'#8a5418';c.fill(ci(x+Math.cos(a)*R*0.87,y+Math.sin(a)*R*0.87,R*0.065));}for(let q=0;q<3;q++){const a=q*TAU/3-1.57,f=o=>p=>{p.moveTo(x+o,y+o);p.quadraticCurveTo(x+o+Math.cos(a-0.8)*R*0.5,y+o+Math.sin(a-0.8)*R*0.5,x+o+Math.cos(a)*R*0.58,y+o+Math.sin(a)*R*0.58);};L(f(0.1),'rgba(255,246,200,0.8)',R*0.12);L(f(0),'#54290a',R*0.15);}};
  // the head, seen a little from below: a broad peaked face, an arched underside in deep shadow
  const top=p=>{p.moveTo(-22.4,-4.7);p.quadraticCurveTo(-15,-4.7,-10,-6.2);p.quadraticCurveTo(-5.2,-7.9,-2.6,-9.8);p.quadraticCurveTo(0,-11,2.6,-9.8);p.quadraticCurveTo(5.2,-7.9,10,-6.2);p.quadraticCurveTo(15,-4.7,22.4,-4.7);},arch=(p,d,k)=>{p.quadraticCurveTo(15*k,8.9+d,9.4*k,6.7+d);p.quadraticCurveTo(4.8,5+d,0,5+d);p.quadraticCurveTo(-4.8,5+d,-9.4*k,6.7+d);p.quadraticCurveTo(-15*k,8.9+d,-23.4*k,9.6+d);},
    un=P(p=>{p.moveTo(-23.4,9.4);p.quadraticCurveTo(0,-2,23.4,9.4);p.lineTo(21.9,14.6);arch(p,5,0.935);p.closePath();});F(un,G(0,6,0,15,'#08080f','#171827','#3b4157'),1);
  IN(un,()=>{for(const s of [-1,1]){c.fillStyle=G(s*16,0,s*23,0,'rgba(120,134,168,0.1)','rgba(150,166,200,0.45)');c.fill(P(p=>{p.moveTo(s*23.4,9.4);p.lineTo(s*17.6,8.6);p.lineTo(s*16.8,14);p.lineTo(s*21.9,15);p.closePath();}));L(p=>{p.moveTo(s*21.6,14.1);p.quadraticCurveTo(s*14,13.3,s*9,11.2);},'rgba(180,200,235,0.55)',0.28);}for(let i=0;i<60;i++){const x=-23+r()*46,y=6+r()*9;L(p=>{p.moveTo(x,y);p.lineTo(x+0.4+r(),y+(r()-0.5)*0.5);},i%2?'rgba(150,168,205,0.28)':'rgba(0,0,0,0.5)',0.18);}});
  const hd=P(p=>{top(p);p.lineTo(23.4,9.6);arch(p,0,1);p.closePath();});F(hd,G(-9,-11,9,11,'#c9ced8','#8f96a5','#666d7e','#3d4253'),1);
  IN(hd,()=>{// beaten by hand and carried through a few thousand years of heads
    for(let i=0;i<46;i++){const x=-23+r()*46,y=-11+r()*21,q=1.6+r()*3.4;const g=c.createRadialGradient(x,y,0,x,y,q),k=i%2?'255,255,255':'14,14,34';g.addColorStop(0,'rgba('+k+',0.16)');g.addColorStop(1,'rgba('+k+',0)');c.fillStyle=g;c.fillRect(x-q,y-q,q*2,q*2);}
    for(let i=0;i<420;i++){const x=-23+r()*46,y=-11+r()*21,q=0.12+r()*0.42;c.fillStyle=i%2?'rgba(255,255,255,0.32)':'rgba(12,12,30,0.32)';c.fill(ci(x,y,q*1.5,q*0.7,r()*3));}
    for(let i=0;i<70;i++){const x=-22+r()*44,y=-9+r()*18,l=0.5+r()*2.6,a=(r()-0.5)*1.4;L(p=>{p.moveTo(x,y);p.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);},i%2?'rgba(255,255,255,0.5)':'rgba(10,10,28,0.5)',0.1+r()*0.12);}
    c.fillStyle=G(0,1,0,10,'rgba(8,8,24,0)','rgba(8,8,24,0.5)');c.fillRect(-24,1,48,12);
    // the edges are worn bright, not evenly
    const wear=(T,w,al)=>{const Q=thruL(T);for(let i=0;i<Q.length-1;i++){const u=0.5+0.5*Math.sin(i*0.55+T[0][0])*Math.sin(i*0.23+1.7);L(p=>{p.moveTo(...Q[i]);p.lineTo(...Q[i+1]);},'rgba(255,255,255,'+(al*(0.35+0.65*u)).toFixed(2)+')',w*(0.45+0.75*u));}},thruL=T=>{const o=[];for(let i=0;i<T.length-1;i++)for(let k=0;k<14;k++){const u=k/14,q=j=>{const a=(T[i-1]||T[i])[j],b=T[i][j],e=T[i+1][j],d=(T[i+2]||T[i+1])[j];return 0.5*(2*b+(e-a)*u+(2*a-5*b+4*e-d)*u*u+(3*b-a-3*e+d)*u*u*u);};o.push([q(0),q(1)]);}o.push(T[T.length-1]);return o;};
    wear([[-22.7,9],[-22.3,2],[-21.9,-4.1]],0.42,0.8);wear([[-21.9,-4.1],[-15.5,-4.4],[-9.8,-5.6],[-5.4,-7.2],[-2.4,-9.2],[0,-9.9],[2.4,-9.2],[5.4,-7.2],[9.8,-5.6],[15.5,-4.4],[21.8,-4.1]],0.46,1);wear([[-22.7,8.9],[-15.5,8],[-9.3,6.1],[-5,4.7]],0.26,0.75);wear([[5,4.7],[9.3,6.1],[15.5,8],[22.7,8.9]],0.26,0.6);
    for(const [x,y,q] of [[22.8,2.6,1],[-15.6,-4.8,0.7],[16.6,9.2,0.9],[7.6,-7.1,0.6]]){c.fillStyle='#23263a';c.fill(P(p=>{p.moveTo(x-q,y-q*0.7);p.lineTo(x-q*0.2,y+q*0.2);p.lineTo(x+q*0.4,y-q*0.4);p.lineTo(x+q*1.3,y+q*0.9);p.lineTo(x-q*0.9,y+q);p.closePath();}));L(p=>{p.moveTo(x-q*0.9,y+q*1.05);p.lineTo(x+q*1.2,y+q);},'rgba(255,255,255,0.7)',0.16);}});
  c.save();c.translate(0.13,0.17);L(p=>mjEngrave(p),'rgba(255,255,255,0.7)',0.34);c.restore();L(p=>mjEngrave(p,3),'#121226',0.42);L(p=>mjEngrave(p,4),'rgba(18,18,38,0.85)',0.3);
  for(const s of [-1,1])coin(s*9.5,-2.6,1.3);coin(0,-2,3);
  // the haft: old red wood with three coins let into it, narrow cords of leather wound over and under
  const hf=P(p=>{p.moveTo(-2.5,7);p.bezierCurveTo(-2.2,18,-2.7,30,-2.5,43);p.lineTo(2.5,43);p.bezierCurveTo(2.7,30,2.2,18,2.5,7);p.closePath();});F(hf,G(-2.6,0,2.7,0,'#8e3a40','#5e1c28','#210a14'));
  IN(hf,()=>{for(let i=0;i<26;i++){const x=-2.4+r()*4.8,y=8+r()*30,l=2+r()*6;L(p=>{p.moveTo(x,y);p.quadraticCurveTo(x+(r()-0.5)*0.5,y+l/2,x+(r()-0.5)*0.3,y+l);},i%3?'rgba(18,3,9,0.6)':'rgba(255,170,150,0.28)',0.16);}c.fillStyle=G(-2.6,0,2.6,0,'rgba(255,210,190,0.22)','rgba(255,210,190,0)','rgba(8,2,8,0.45)');c.fillRect(-3,7,6,37);});
  c.fillStyle=G(0,7,0,11.5,'rgba(6,3,10,0.9)','rgba(6,3,10,0)');c.fill(P(p=>p.rect(-2.6,6.6,5.2,5)));for(const y of [10,17.9,23.9])coin(0,y,1.55);
  // ---- the gold. every piece is a forged bar with two faces and a ridge: each bit of a face takes its light from the way it is turned
  const LX=-0.5,LY=-0.87,mixN=(a,b,k)=>a.map((q,i)=>Math.round(q+(b[i]-q)*k)),GC=[[44,20,6],[112,64,18],[190,128,38],[238,188,82],[255,240,176]],tone=v=>{v=Math.max(0,Math.min(3.999,v*4));const i=v|0;return 'rgb('+mixN(GC[i],GC[i+1],v-i).join()+')';},
  // a smooth line through the points; a point marked with a fourth value keeps its corner
  thru=(T,n=9)=>{const o=[];for(let i=0;i<T.length-1;i++){const b=T[i],e=T[i+1],a=i&&!b[3]?T[i-1]:b,d=i+2<T.length&&!e[3]?T[i+2]:e;for(let k=0;k<n;k++){const u=k/n,q=j=>0.5*(2*b[j]+(e[j]-a[j])*u+(2*a[j]-5*b[j]+4*e[j]-d[j])*u*u+(3*b[j]-a[j]-3*e[j]+d[j])*u*u*u);o.push([q(0),q(1),b[2]+(e[2]-b[2])*u]);}}o.push(T[T.length-1].slice(0,3));return o;},
  bar=(T,o={})=>{const Q=T.length>40?T:thru(T),n=Q.length,A=[],B=[],N=[];Q.forEach((q,i)=>{const p=Q[Math.max(0,i-1)],e=Q[Math.min(n-1,i+1)],d1=[q[0]-p[0],q[1]-p[1]],d2=[e[0]-q[0],e[1]-q[1]],u=d=>{const l=Math.hypot(...d);return l<1e-6?null:[d[0]/l,d[1]/l];},a=u(d1)||u(d2),b=u(d2)||a,m=u([a[0]+b[0],a[1]+b[1]])||a,k=Math.min(1.7,1/Math.max(0.3,m[0]*a[0]+m[1]*a[1])),h=q[2]/2*k,nx=-m[1],ny=m[0];N.push([nx,ny]);A.push([q[0]+nx*h,q[1]+ny*h]);B.push([q[0]-nx*h,q[1]-ny*h]);});
    const sil=P(p=>{A.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));B.slice().reverse().forEach(q=>p.lineTo(...q));p.closePath();});
    c.save();c.lineJoin='miter';c.miterLimit=3;c.translate(0.3,0.62);c.fillStyle='rgba(4,3,14,0.5)';c.fill(sil);c.restore();c.save();c.lineJoin='round';c.lineWidth=(o.ink||0.36)*2;c.strokeStyle=I;c.stroke(sil);c.fillStyle='#6a3a10';c.fill(sil);c.restore();
    IN(sil,()=>{for(const [E,sg] of [[A,1],[B,-1]])for(let i=0;i<n-1;i++){const nx=N[i][0]*sg,ny=N[i][1]*sg,v=0.44+0.36*(nx*LX+ny*LY)+0.05*Math.sin(i*0.9+sg);c.fillStyle=c.strokeStyle=tone(v);c.lineWidth=0.06;const f=P(p=>{p.moveTo(Q[i][0],Q[i][1]);p.lineTo(...E[i]);p.lineTo(...E[i+1]);p.lineTo(Q[i+1][0],Q[i+1][1]);p.closePath();});c.fill(f);c.stroke(f);}
      // chased across on the face that lies in shadow, now and then a groove on the other
      let run=0;for(let i=1;i<n-1;i++){run+=Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]);if(run<0.34||Q[i][2]<0.8||o.plain)continue;run=0;const lit=N[i][0]*LX+N[i][1]*LY>0,E=lit?B:A,F2=lit?A:B;L(p=>{p.moveTo(Q[i][0]*0.8+E[i][0]*0.2,Q[i][1]*0.8+E[i][1]*0.2);p.lineTo(Q[i][0]*0.1+E[i][0]*0.9,Q[i][1]*0.1+E[i][1]*0.9);},'rgba(40,16,4,0.5)',0.11);if(i%5<2)L(p=>{p.moveTo(Q[i][0]*0.55+F2[i][0]*0.45,Q[i][1]*0.55+F2[i][1]*0.45);p.lineTo(...F2[i]);},'rgba(110,58,12,0.45)',0.1);}
      for(const [E,sg] of [[A,1],[B,-1]]){c.lineWidth=0.2;for(let i=0;i<n-1;i++){const d=(N[i][0]*LX+N[i][1]*LY)*sg;if(d<0.15)continue;c.strokeStyle='rgba(255,250,214,'+(d*0.95).toFixed(2)+')';c.beginPath();c.moveTo(...E[i]);c.lineTo(...E[i+1]);c.stroke();}}
      L(p=>Q.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1])),'rgba(255,238,170,0.75)',0.13);});},
  // a scroll, wound from the inside out; ends straight below its right side
  curl=(x,y,r,tn,w0,w1)=>{const o=[],n=22;for(let i=0;i<=n;i++){const u=i/n,a=-(1-u)*tn*TAU,k=r*(0.2+0.8*u);o.push([x+Math.cos(a)*k,y+Math.sin(a)*k,w0+(w1-w0)*u]);}return o;},mir=(T,s)=>T.map(q=>[q[0]*s,...q.slice(1)]),
  ball=(x,y,q)=>{const g=c.createRadialGradient(x-q*0.35,y-q*0.45,q*0.05,x,y,q);g.addColorStop(0,'#fff6c8');g.addColorStop(0.4,'#e2aa40');g.addColorStop(1,'#6a3a10');F(ci(x,y,q),g,0.26);};
  // the pegs that hold it all, behind everything
  for(const s of [-1,1]){bar(mir([[3,11.1,1],[4.4,11.05,0.95],[5.1,11,0.8]],s),{plain:1});ball(s*5.2,11,0.5);}
  // two thin bars cross under the middle of the head
  bar([[-3.2,1.9,1],[-1.6,2.9,1.05],[0.6,4.1,1.05],[3,5.4,1]]);bar([[3.2,1.9,1],[1.6,2.9,1.05],[-0.6,4.1,1.05],[-3,5.4,1]]);
  for(const s of [-1,1]){// the loop that holds the arch: over it above, under it below
    const lp=mir([...thru([...curl(3.55,-0.35,0.95,1.3,0.45,1.15).map(q=>[7.1-q[0],q[1],q[2]]),[2.75,0.7,1.2],[3.5,1.55,1.3],[4.6,2.5,1.4],[5.1,3.8,1.45],[4.7,5.2,1.35],[3.5,6.6,1.1]],4)],s);
    bar(lp);
    // the arch: from the hook at the far end, along the steel, round the corner and down beside the haft, one single piece
    bar(mir([[17.9,2.3,0.25],[18.7,3,0.95],[19.6,3.7,1.5],[19.75,4.75,1.8],[18.7,5.45,1.95],[17.2,4.9,1.95],[15.7,3.5,1.95],[13.9,1.95,1.9],[11.6,0.95,1.9],[9,0.7,1.8],[6.6,1.05,1.75],[4.7,1.65,1.7],[3.35,2.7,1.75],[2.85,4.4,1.75],[2.8,6.6,1.7],[2.95,9,1.65],[3.05,11.4,1.6],[2.8,14.4,1.4]],s));
    c.save();c.beginPath();c.rect(-24,-12,48,15.7);c.clip();bar(lp);c.restore();ball(s*3.55,-0.35,0.34);
    // a barb on the hook
    bar(mir([[17.8,2.35,0.7],[18.35,3.35,0.5],[18.1,3.95,0.15]],s),{plain:1,ink:0.24});}
  // leather over the gold and down the haft: flat straps, worn pale along the edge
  const thong=(y,h,e,w=0.98)=>{const f=k=>p=>{p.moveTo(-e,y+k);p.quadraticCurveTo(0,y+h/2+0.4+k,e,y+h+k);p.lineTo(e,y+h+w-k);p.quadraticCurveTo(0,y+h/2+0.4+w-k,-e,y+w-k);p.closePath();};const p=P(f(0));c.save();c.translate(0.12,0.4);c.fillStyle='rgba(4,2,8,0.45)';c.fill(p);c.restore();F(p,G(-e,0,e,0,'#6e5444','#4c382d','#231712'),0.24);IN(p,()=>{for(let i=0;i<7;i++){const x=-e+r()*e*2,q=y+h*(x+e)/(2*e)+r()*w;L(z=>{z.moveTo(x,q);z.lineTo(x+0.5+r()*0.8,q+(h/(2*e))*0.9);},i%2?'rgba(12,6,6,0.5)':'rgba(214,180,150,0.28)',0.1);}});L(z=>{z.moveTo(-e*0.96,y+0.12);z.quadraticCurveTo(0,y+h/2+0.52,e*0.96,y+h+0.12);},'rgba(226,192,160,0.7)',0.13);};
  thong(14.1,0.5,3.35);thong(11.7,2.3,3.85);thong(14,-2.3,3.85);
  thong(19.6,1.5,2.75);thong(21.1,-1.5,2.75);for(let i=0;i<13;i++){const o=i%3===1;thong(25.8+i*1.22,o?-0.9:0.75,2.75,0.95);}
  // the knot: two bars that zigzag over each other down to the last ring
  const kn=s=>mir([...curl(1.75,29.5,0.72,1.1,0.35,0.85),[2.25,30.8,0.95],[1.1,31.7,1],[2.1,33.2,1.05],[3.75,34.5,1.1,1],[0.4,36.4,1.05],[-3.75,38.1,1.1,1],[-0.6,39.9,1.05],[2.2,40.9,1.05],[3.7,42.2,0.9]].map((q,i)=>i<23?[3.5-q[0],q[1],q[2]]:q),s),k1=kn(1).filter((q,i)=>i!==23),k2=kn(-1).filter((q,i)=>i!==23);
  const kr=(T)=>{const h=T.slice(0,23),t=T.slice(23);return [...h,...thru([h[22],...t],7).slice(1)];};
  bar(kr(k2),{plain:1});bar(kr(k1),{plain:1});c.save();c.beginPath();c.rect(-5,37.6,10,4);c.clip();c.beginPath();c.rect(-1.6,38.2,3.2,2);c.clip();bar(kr(k2),{plain:1});c.restore();
  // the end: two heads of one beast, jaws apart, and hanging from them the two ravens, beak to beak
  for(const s of [-1,1]){const h=P(p=>{p.moveTo(s*0.75,42.4);p.bezierCurveTo(s*2.2,41.2,s*4,41.7,s*4.2,43.6);p.bezierCurveTo(s*4.5,45.4,s*3.7,46.6,s*2.3,47.3);p.lineTo(s*1.35,47.9);p.lineTo(s*1.15,46.4);p.quadraticCurveTo(s*0.3,45.2,s*0.3,43.7);p.lineTo(s*0.75,43.5);p.closePath();});c.save();c.translate(0.3,0.6);c.fillStyle='rgba(4,3,14,0.45)';c.fill(h);c.restore();F(h,G(s*2.2-1.8,41.4,s*2.2+1.8,48,'#ffe9a0','#d99c36','#8a5218','#3c1c08'),0.4);
    IN(h,()=>{const cr=(f,w=0.2)=>{c.save();c.translate(0.12,0.16);L(f,'rgba(255,240,180,0.75)',w*0.8);c.restore();L(f,'#3a1a06',w);};
      cr(p=>{for(let i=0;i<=26;i++){const u=i/26,a=-0.6+u*TAU*1.35,k=1.12*(1-u*0.42);const X=s*(2.55+Math.cos(a)*k),Y=44.5+Math.sin(a)*k;i?p.lineTo(X,Y):p.moveTo(X,Y);}},0.22);cr(p=>{p.moveTo(s*1.2,42.4);p.quadraticCurveTo(s*2.4,42,s*3.6,43);p.moveTo(s*0.6,43.9);p.quadraticCurveTo(s*1.1,43.6,s*1.3,44.8);p.moveTo(s*0.9,45.6);p.quadraticCurveTo(s*1.7,46.3,s*1.5,47.4);p.moveTo(s*2.2,46.1);p.quadraticCurveTo(s*3.1,46.2,s*3.7,45.2);});
      L(p=>{p.moveTo(s*3.9,43);p.quadraticCurveTo(s*4.2,45,s*3.1,46.4);},s<0?'rgba(255,250,214,0.85)':'rgba(255,214,120,0.45)',0.22);});
    c.fillStyle='#fff7da';for(const [x,y] of [[1.45,47.7],[1.95,47.4]]){const t=P(p=>{p.moveTo(s*(x-0.24),y-0.15);p.lineTo(s*(x+0.26),y-0.4);p.lineTo(s*(x-0.05),y+0.65);p.closePath();});c.lineWidth=0.3;c.strokeStyle=I;c.stroke(t);c.fill(t);}
    bar(mir([[5.5,44.7,0.9],[5,45.5,0.55],[4.9,46.5,0.75],[4.3,47.4,1],[3.4,47.7,1.15],[2.7,48,1],[1.7,49,0.55],[0.15,50.9,0.12]],s),{plain:1,ink:0.3});L(p=>{p.moveTo(s*4.7,46.6);p.lineTo(s*4.3,47.2);p.moveTo(s*4.3,47);p.lineTo(s*3.9,47.5);p.moveTo(s*2.4,48.35);p.lineTo(s*0.8,50.1);},'#3a1a06',0.13);}
  return MJ_SPR=v;}
// alive: the beasts at the end of the haft and the ravens under them, eyes full of storm, always turned to somebody. `ly`: where the head's own zero lies
function mjEyes(c,a,ly,bl){if(bl)return;for(const s of [-1,1])for(const [x,y,q] of [[2.55,44.5,0.55],[3.3,47.55,0.27]]){c.fillStyle='#0b0716';c.beginPath();c.arc(s*x,ly+y,q*1.35,0,TAU);c.fill();c.fillStyle='#7feaff';c.beginPath();c.arc(s*x,ly+y,q,0,TAU);c.fill();c.fillStyle='#0b0716';c.beginPath();c.arc(s*x+Math.cos(a)*q*0.4,ly+y+Math.sin(a)*q*0.4,q*0.45,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(s*x-q*0.3,ly+y-q*0.35,q*0.22,0,TAU);c.fill();}}
// everything on it that shines: the words, the tree, the braid
function mjRuneSpr(){if(MJ_RSPR)return MJ_RSPR;const [v,c]=mjSheet();for(const [w,col,k] of [[0.9,'rgba(40,120,255,0.3)',3],[0.42,'rgba(70,205,255,0.85)',3],[0.22,'rgba(90,210,255,0.4)',4],[0.18,'#e8fdff',3]]){c.lineWidth=w;c.strokeStyle=col;c.stroke(mjPath(p=>mjEngrave(p,k)));}return MJ_RSPR=v;}
const MJ_SM=new Map(),MJ_1={getTransform:()=>({a:1,b:0})};
function mjPic(c,v){const m=c.getTransform(),k=Math.hypot(m.a,m.b);if(k>4.4)return v;let o=MJ_SM.get(v);if(!o){let a=v;for(const q of [0.62,0.4]){o=document.createElement('canvas');o.width=Math.round(v.width*q);o.height=Math.round(v.height*q);const x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(a,0,0,o.width,o.height);a=o;}MJ_SM.set(v,o);}return o;}
// drawn in grip space (the hand at 0,0). look: where its beasts look, in the hammer's own frame
function drawMjolnir(c,t,glow,held,look){const pulse=0.75+0.25*Math.sin(t*7),hy=MJ_HY-MJ_GY,R=32+4*pulse;
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=Math.min(1,0.36*glow*pulse);c.drawImage(mjGlow(),-R,hy-R,R*2,R*2);
  c.globalCompositeOperation='source-over';c.globalAlpha=1;c.drawImage(mjPic(c,mjSprite()),MJ_X0,MJ_Y0-MJ_GY,MJ_SW,MJ_SH);mjEyes(c,look==null?t*9:look,-MJ_GY,held&&(t*0.43)%1<0.04);
  c.globalCompositeOperation='lighter';c.globalAlpha=Math.min(1,(0.3+0.45*pulse)*glow);c.drawImage(mjPic(c,mjRuneSpr()),MJ_X0,MJ_Y0-MJ_GY,MJ_SW,MJ_SH);
  // the current creeps over the steel and jumps off the corners
  c.globalAlpha=Math.min(1,0.9*glow);const n=Math.floor(t*22);c.lineJoin='round';c.beginPath();for(const s of [-1,1]){if(srand(n*1.3+s)<0.35)continue;let x=s*20,y=-MJ_GY+(srand(n+s*3)<0.5?-4:12);c.moveTo(x,y);for(let k=1;k<5;k++){x+=s*(srand(n*3.1+k+s)*2.6-0.5);y+=(srand(n*2.3+k*7+s)-0.5)*7;c.lineTo(x,y);}}c.lineWidth=1.5;c.strokeStyle='rgba(70,150,255,0.6)';c.stroke();c.lineWidth=0.55;c.strokeStyle='#ffffff';c.stroke();c.restore();}
/* ---------- where it is ---------- */
function mjHand(g){const {px,py}=playerPos();return [px-4.6*1.6,py-3.4*1.6];}
// it grows with every kill, and swells for a moment when the sky empties itself into it
const mjSize=m=>MJ_S*(1+0.3*(m.ch||0))*(1+0.45*Math.max(0,1-Math.abs(m.t-0.12)/0.3)*(m.st==='held'?1:0));
// a letter makes it jab at whoever is being written
const mjAng=(m,t,kick)=>MJ_A+Math.sin(t*2.2)*0.05+kick*0.55*(ST.look&&ST.look.x<W/2?-0.7:1);
function mjHead(g){const [hx,hy]=mjHand(g),d=(MJ_GY-MJ_HY)*mjSize(g.mj||{t:9})*1.6;return [hx+Math.sin(MJ_A)*d,hy-Math.cos(MJ_A)*d];}
function mjAt(g){const m=g.mj;if(m.fly)return mjFlyPos(m,m.fly.t);return g.mjHP||mjHead(g);}
/* ---------- thrown: hand, victim, the ones beside it, hand ---------- */
const MJ_LEG=0.085,MJ_HOP=0.075,MJ_BACK=0.17;
function mjThrow(g,L){const m=g.mj;if(!m||m.st!=='held')return;const from=m.fly?mjFlyPos(m,m.fly.t):(g.mjHP||mjHead(g));m.fly={t:0,p:[from,...L.map(e=>[e.x,e.y,Math.min(groundOf(e),H)])],n:0,sd:L[0].x<from[0]?-1:1};m.ch=Math.min(1,(m.ch||0)+0.09*L.length);}
const mjFlyEnd=f=>MJ_LEG+(f.p.length-2)*MJ_HOP+MJ_BACK;
function mjFlyPos(m,t){const f=m.fly,n=f.p.length;t=Math.max(0,t);let i=0,u;if(t<MJ_LEG)u=t/MJ_LEG;else{const q=(t-MJ_LEG)/MJ_HOP;if(q<n-2){i=1+Math.floor(q);u=q%1;}else{const w=clamp((t-MJ_LEG-(n-2)*MJ_HOP)/MJ_BACK,0,1),e=w*w*(3-2*w),a=f.p[n-1],b=mjHead(G);return [a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e-Math.sin(w*Math.PI)*70];}}
  const a=f.p[i],b=f.p[i+1];return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u-(i?Math.sin(u*Math.PI)*34:0)];}
function mjFlightPos(m,u){if(m.st==='out'){const e=u*u*(2.2-1.2*u);return [m.sx+(m.ex-m.sx)*e+Math.sin(u*Math.PI)*60*m.sd,m.sy+(m.ey-m.sy)*e];}
  const [hx,hy]=mjHand(G),e=1-Math.pow(1-u,2.4);return [m.sx+(hx-m.sx)*e,m.sy+(hy-m.sy)*e-Math.sin(u*Math.PI)*70];}
function mjStep(g,dt){const m=g.mj;m.t+=dt;if(m.hits){for(const h of m.hits)h.t+=dt;m.hits=m.hits.filter(h=>h.t<0.26);}
  if(m.st==='in'){if(Math.random()<0.6){const [x,y]=mjFlightPos(m,Math.min(1,m.t/MJ_IN));burst(x,y,'#9ff6ff',1,'dot',90);}
    if(m.t>=MJ_IN){m.st='held';m.t=0;const [hx,hy]=mjHead(g),{px,py}=playerPos();g.rings.push(ring(hx,hy,130,'#8ff6ff',0.35,9));g.rings.push(ring(hx,hy,60,'#ffffff',0.22,5));g.rings.push(Object.assign(ring(px,py+36,170,'#c8b898',0.4,8),{flat:0.3}));burst(px,py+36,'#c8b898',10,'smoke',240);burst(hx,hy,'#bffcff',12,'star',420);g.shake=Math.max(g.shake||0,0.32);
      g.sflash={t:0.04,max:0.5,x:hx,y:hy};for(let i=0;i<4;i++){const a=rand(0,TAU),L=rand(50,100);g.zaps.push({x1:hx,y1:hy,x2:hx+Math.cos(a)*L,y2:hy+Math.sin(a)*L,life:0.25,max:0.25,thin:1});}}}
  else if(m.st==='held'){const f=m.fly;if(f){f.t+=dt;const n=f.t<MJ_LEG?0:Math.min(f.p.length-1,1+Math.floor((f.t-MJ_LEG)/MJ_HOP+1e-6));
      while(f.n<n){const [x,y,gy]=f.p[++f.n];(m.hits||(m.hits=[])).push({x,y,gy,t:0,sd:Math.random()});burst(x,y,'#fff6c0',5,'star',420);burst(x,y,'#ffffff',3,'spark',520);g.shake=Math.max(g.shake||0,0.14);if(f.n===1)AU.p('hammerBonk',{x});}
      if(f.t>=mjFlyEnd(f)){m.fly=null;m.t=9;m.land=0.16;const [hx,hy]=mjHead(g);g.rings.push(ring(hx,hy,52,'#8ff6ff',0.2,5));}}else m.land=Math.max(0,(m.land||0)-dt);
    // the storm is nearly over: it goes home, and home is a mouth
    if(!m.fly&&g.stormT<1.15){[m.sx,m.sy]=mjHand(g);m.st='out';m.t=0;const o=stormMouth(W/2);m.ex=o[0];m.ey=o[1];}}
  else if(m.st==='out'){if(!m.fed&&m.t>=MJ_OUT*0.6&&g.stormT>0){m.fed=1;stormMouth(W/2);}if(m.t>=MJ_OUT){if(g.stormT>0){burst(m.ex,m.ey,'#c4f4ff',10,'star',300);g.rings.push(ring(m.ex,m.ey,90,'#8fe8ff',0.3,6));}g.mj=null;}}}
function mjGhost(x,y,a,s,al,t,glow){const d=(MJ_GY-MJ_HY)*s;ctx.save();ctx.globalAlpha=al;ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,s);ctx.translate(0,MJ_GY-MJ_HY);if(al<1){ctx.globalCompositeOperation='lighter';ctx.drawImage(mjPic(ctx,mjSprite()),MJ_X0,MJ_Y0-MJ_GY,MJ_SW,MJ_SH);}else drawMjolnir(ctx,t,glow,false);ctx.restore();}
// in the air it turns about its head, the picture of where it was a moment ago still hanging behind it
function drawMjFlight(t,g){const m=g.mj;if(m.hits)for(const h of m.hits)stHitMark(h.x,h.y,78*stU(),Math.min(1,(0.26-h.t)*8),h.t/0.26,h.sd,h.gy);
  let at,sp,sz;if(m.st==='held'){if(!m.fly)return;const f=m.fly;at=q=>mjFlyPos(m,f.t-q);sp=q=>MJ_A+(f.t-q)*34*f.sd;sz=mjSize(m)*1.6*1.12;}
  else{const dur=m.st==='in'?MJ_IN:MJ_OUT,u=q=>clamp((m.t-q)/dur,0,1),d=(MJ_GY-MJ_HY)*1.6,U=u(0);sz=m.st==='in'?MJ_S*1.6*(1+(1-U)*1.7):mjSize(m)*1.6*(1-U*U*0.72);at=q=>{const [x,y]=mjFlightPos(m,u(q)),k=(m.st==='in'?U:1-U)*MJ_S;return [x+Math.sin(MJ_A)*d*k,y-Math.cos(MJ_A)*d*k];};sp=q=>{const w=u(q);return m.st==='in'?-(1-w)*(1-w)*TAU*2.4*m.sd+MJ_A:MJ_A+w*w*TAU*2.2*m.sd;};}
  const a=at(0),b=at(0.05);stDraw(b[0],b[1],a[0],a[1],1.1,0.8,1,Math.floor(t*30));
  if(PERF.q<3)for(const [q,al] of [[0.045,0.16],[0.024,0.3]]){const p=at(q);mjGhost(p[0],p[1],sp(q),sz,al,t,0);}mjGhost(a[0],a[1],sp(0),sz,1,t,1.4);}
// in the hand; `c` stands where the wizard's hand is
function mjHeld(c,g,t,kick){const m=g.mj,s=mjSize(m)*(1+(m.land||0)*1.2),a=mjAng(m,t,kick)-(m.land||0)*2.4;c.save();c.rotate(a);c.scale(s,s);
  const T=g.target&&!g.target.dead?g.target:ST.look,o=g.mjHP;let lk=0.6;if(T&&o)lk=Math.atan2(T.y-o[1],T.x-o[0])-a;drawMjolnir(c,t,1+0.5*(m.ch||0),true,lk);c.restore();}
