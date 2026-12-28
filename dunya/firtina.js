/* ================= SKILL 6, THE STORM: clouds with faces roll in over the planet, follow their victims with bloodshot eyes and vomit lightning.
   Nothing here is computed while it is seen: every cloud, face and bolt is painted beforehand, one small piece a frame, and a bolt on the screen is a
   single picture, turned and stretched between its two ends. That is why a storm costs next to nothing, however many monsters it goes through ---------- */
const ST={key:'',q:[],s:{},look:null,cl:[],n:0};
const ST_INK='#12092b';
const stU=()=>Math.max(0.62,Math.min(1.5,Math.min(H/860,W/900+0.25)));
function stCv(w,h,z){const v=document.createElement('canvas');v.width=Math.ceil(w*z);v.height=Math.ceil(h*z);const c=v.getContext('2d');c.setTransform(z,0,0,z,0,0);c.lineJoin='round';c.lineCap='round';return {c:v,x:c,w,h};}
/* ---------- bolts ---------- */
const ST_LEN=[120,300,700],ST_VAR=3;
// a jagged way along the x axis: long straight runs and sharp corners, not a wave
function stWay(L,amp,n,R){const p=[[0,0]];let y=0;for(let i=1;i<n;i++){const u=(i+(R()-0.5)*0.7)/n,k=Math.sin(u*Math.PI);y=y*0.45+(R()<0.5?-1:1)*(0.35+0.65*R())*amp*(0.35+0.65*k);p.push([u*L,y]);}p.push([L,0]);return p;}
// a ribbon round a way, thick at the start and thin at the end
function stRib(c,p,w0,w1){const n=p.length,A=[],B=[];for(let i=0;i<n;i++){const a=p[Math.max(0,i-1)],b=p[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*i/(n-1))*0.5*(i&1?1.18:0.86);A.push([p[i][0]-dy/l*w,p[i][1]+dx/l*w]);B.push([p[i][0]+dy/l*w,p[i][1]-dx/l*w]);}
  A.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));for(let i=n-1;i>=0;i--)c.lineTo(B[i][0],B[i][1]);c.closePath();}
function stBolt(ci,v){const L=ST_LEN[ci],R=dRng(977+ci*131+v*37),th=[5.4,9.5,14][ci],amp=[9,19,31][ci],pad=[30,54,84][ci],hh=[52,116,196][ci],z=Math.min(1.5,Math.max(0.75,DPR*stU())),S=stCv(L+pad*2,hh*2,z),c=S.x;S.p=pad;S.L=L;S.v=v;c.translate(pad,hh);
  const M=stWay(L,amp,Math.max(5,Math.round(L/[17,24,31][ci])),R),F=[],fork=(x,y,a,l,w,d)=>{const n=Math.max(3,Math.round(l/17)),ca=Math.cos(a),sa=Math.sin(a),q=stWay(l,l*0.13,n,R).map(([u,o])=>[x+ca*u-sa*o,y+sa*u+ca*o]);F.push([q,w]);if(d>0)for(let i=1,m=0;i<n&&m<2;i++)if(R()<0.34&&++m)fork(q[i][0],q[i][1],a+(R()<0.5?-1:1)*(0.35+R()*0.6),l*(0.3+R()*0.3),w*0.6,d-1);};
  let sd=R()<0.5?-1:1;for(let i=1,left=[2,3,4][ci];i<M.length-2&&left;i++)if(R()<left/(M.length-2-i)){left--;sd=-sd;const a=0.4+R()*0.5;fork(M[i][0],M[i][1],sd*a,Math.min((hh*0.66-Math.abs(M[i][1]))/Math.sin(a+0.12),L-M[i][0]+pad*0.3,(0.14+R()*0.18)*L+16),th*0.46,1);}
  const all=(w,k)=>{c.beginPath();stRib(c,M,th*k+w,th*0.62*k+w);for(const [q,fw] of F)stRib(c,q,fw*k+w,w*0.6+0.2);},line=()=>{c.beginPath();for(const [q] of [[M],...F])q.forEach((r,i)=>i?c.lineTo(r[0],r[1]):c.moveTo(r[0],r[1]));};
  // the air round it burns violet, then blue
  c.globalCompositeOperation='source-over';for(const [w,cl] of [[th*5,'rgba(96,60,255,0.07)'],[th*3.4,'rgba(82,110,255,0.13)'],[th*2.2,'rgba(80,170,255,0.24)']]){line();c.lineWidth=w;c.strokeStyle=cl;c.stroke();}
  all(3.4+th*0.22,1);c.fillStyle=ST_INK;c.fill();
  {const g=c.createLinearGradient(0,0,L,0);g.addColorStop(0,'#c59bff');g.addColorStop(0.3,'#6fb4ff');g.addColorStop(1,'#48f0ff');all(0,1);c.fillStyle=g;c.fill();}
  all(0,0.46);c.fillStyle='#f4ffff';c.fill();
  // a thin second strand winds round the first and little knots of light sit on the corners
  {const q=M.map(([x,y],i)=>[x,y+(i%2?-1:1)*th*(i&&i<M.length-1?0.95:0)]);c.beginPath();q.forEach((r,i)=>i?c.lineTo(r[0],r[1]):c.moveTo(r[0],r[1]));c.lineWidth=th*0.34;c.strokeStyle=ST_INK;c.stroke();c.lineWidth=th*0.17;c.strokeStyle='#d8c4ff';c.stroke();}
  c.fillStyle='#ffffff';for(let i=1;i<M.length-1;i+=2){c.beginPath();starPath(c,M[i][0],M[i][1],th*(0.7+R()*0.4),th*0.24,4,R()*2);c.fill();}
  // whatever reaches the edge of the sheet fades out before it
  c.globalCompositeOperation='destination-in';for(const v of [0,1]){const g=v?c.createLinearGradient(0,-hh,0,hh):c.createLinearGradient(-pad,0,L+pad,0),e=v?0.13:pad*0.5/(L+pad*2);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(e,'#000');g.addColorStop(1-e,'#000');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(-pad,-hh,L+pad*2,hh*2);}c.globalCompositeOperation='source-over';
  return S;}
// one bolt from a to b. w: thickness, g: how far it has come, v: which of the looks
function stDraw(x1,y1,x2,y2,w,al,g,v){const L=Math.hypot(x2-x1,y2-y1);if(L<4||al<=0.02)return;const q=L/Math.max(0.5,Math.sqrt(w)),ci=q<190?0:q<460?1:2,S=stGet('b'+ci+(v%ST_VAR)),c=ctx,kx=L/S.L,ky=Math.min(w*[1,0.95,0.9][ci],kx*1.9)*(v%2?1:-1)*(kx<0.75?Math.max(0.62,kx+0.15):1);
  c.save();c.globalAlpha*=Math.min(1,al);c.translate(x1,y1);c.rotate(Math.atan2(y2-y1,x2-x1));c.scale(kx,ky);const f=g>=1?1:(S.p+S.L*Math.max(0.04,g))/S.w;c.drawImage(S.c,0,0,S.c.width*f,S.c.height,-S.p,-S.h/2,S.w*f,S.h);c.restore();}
// how a strike lives: it shoots across, stands blinding, stutters, and dies as a thin thread
function stLife(p,seed){const f=p<0.42?1:[0.25,0.95,0.4,0.75,0.2,0.55][Math.floor((p-0.42)*14+seed*6)%6]*(1-(p-0.42)/0.58)+0.08;return [Math.min(1,p/0.16),f,p<0.12?1.25:Math.max(0.42,1.18-p*0.85)];}
/* ---------- where it hits: a comic star of electricity, arcs crawling over the ground, and for a blink the skeleton of whoever was standing there ---------- */
function stSplat(v){const S=stCv(200,200,Math.min(1.5,Math.max(0.75,DPR*stU()))),c=S.x,R=dRng(41+v*19),n=11+v,P=[];c.translate(100,100);for(let i=0;i<n*2;i++){const a=i/(n*2)*TAU+(R()-0.5)*0.16,r=i&1?24+R()*9:i%4?44+R()*20:62+R()*24;P.push([Math.cos(a)*r,Math.sin(a)*r]);}
  const go=k=>{c.beginPath();P.forEach(([x,y],i)=>i?c.lineTo(x*k,y*k):c.moveTo(x*k,y*k));c.closePath();};{const g=c.createRadialGradient(0,0,10,0,0,98);g.addColorStop(0,'rgba(120,190,255,0.65)');g.addColorStop(1,'rgba(90,60,255,0)');c.fillStyle=g;c.fillRect(-100,-100,200,200);}
  go(1);c.lineWidth=7;c.strokeStyle=ST_INK;c.stroke();{const g=c.createRadialGradient(0,0,8,0,0,84);g.addColorStop(0,'#a8f6ff');g.addColorStop(0.55,'#4fa8ff');g.addColorStop(1,'#a56bff');c.fillStyle=g;c.fill();}go(0.74);c.fillStyle='#c9fbff';c.fill();go(0.5);c.fillStyle='#ffffff';c.fill();
  c.strokeStyle=ST_INK;c.lineWidth=2.4;for(let i=0;i<5;i++){const a=R()*TAU,r=70+R()*14;c.beginPath();c.moveTo(Math.cos(a)*r,Math.sin(a)*r);c.lineTo(Math.cos(a+0.05)*(r+10),Math.sin(a+0.05)*(r+10));c.stroke();}return S;}
function stCrawl(v){const S=stCv(260,260,Math.min(1.2,Math.max(0.6,DPR*stU()))),c=S.x,R=dRng(301+v*23);c.translate(130,130);const L=[];for(let i=0;i<8;i++){const a=i/8*TAU+(R()-0.5)*0.4,l=70+R()*52,ca=Math.cos(a),sa=Math.sin(a),q=stWay(l,11,6,R).map(([u,o])=>[ca*u-sa*o,sa*u+ca*o]);L.push([q,6]);const m=q[2+Math.floor(R()*3)],b=a+(R()<0.5?-0.8:0.8);L.push([stWay(l*0.4,6,4,R).map(([u,o])=>[m[0]+Math.cos(b)*u-Math.sin(b)*o,m[1]+Math.sin(b)*u+Math.cos(b)*o]),3.4]);}
  for(const [k,cl] of [[3,'rgba(80,110,255,0.22)'],[1.6,ST_INK],[1,'#5cc8ff'],[0.42,'#ffffff']]){c.beginPath();for(const [q,w] of L)stRib(c,q,w*k,w*k*0.25);c.fillStyle=cl;c.fill();}return S;}
function stBones(){const S=stCv(120,150,Math.min(1.6,Math.max(0.8,DPR*stU()))),c=S.x,B='#f6ffe9',I=ST_INK;c.translate(60,62);{c.beginPath();const R=dRng(8);for(let i=0;i<26;i++){const a=i/26*TAU,r=(i&1?0.78:1.08)*(0.92+R()*0.12);c.lineTo(Math.cos(a)*50*r,10+Math.sin(a)*66*r);}c.closePath();c.fillStyle='#0b0620';c.fill();c.lineWidth=3;c.strokeStyle='#58e6ff';c.stroke();}
  const bone=(P,w)=>{for(const [k,cl] of [[w+3.4,I],[w,B]]){c.lineWidth=k;c.strokeStyle=cl;c.beginPath();P.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();}const [a,b]=[P[0],P[P.length-1]];for(const [x,y] of [a,b]){c.fillStyle=B;c.beginPath();c.arc(x-1.6,y-1,w*0.62,0,TAU);c.arc(x+1.6,y+1,w*0.62,0,TAU);c.fill();}};
  // arms thrown up, legs knocked together
  bone([[-14,16],[-30,6],[-35,-16]],4);bone([[14,16],[31,8],[34,-14]],4);for(const s of [-1,1])for(let i=-1;i<2;i++){c.lineWidth=2.4;c.strokeStyle=B;c.beginPath();c.moveTo(s*35,-17);c.lineTo(s*35+i*6,-26-(i?0:3));c.stroke();}
  bone([[-6,42],[-17,52],[-8,68]],4.4);bone([[6,42],[17,53],[9,68]],4.4);bone([[0,10],[1,26],[0,42]],4);for(let i=0;i<4;i++){const y=15+i*6.4,w=17-i*2.4;for(const [k,cl] of [[5.4,I],[2.8,B]]){c.lineWidth=k;c.strokeStyle=cl;c.beginPath();c.moveTo(-w,y+3);c.quadraticCurveTo(-w*0.8,y-4,0,y);c.quadraticCurveTo(w*0.8,y-4,w,y+3);c.stroke();}}
  // the skull is more surprised than hurt
  c.beginPath();c.moveTo(-12,2);c.bezierCurveTo(-27,-5,-25,-37,0,-38);c.bezierCurveTo(25,-37,27,-5,12,2);c.lineTo(10,11);c.quadraticCurveTo(0,15,-10,11);c.closePath();c.fillStyle=B;c.fill();c.lineWidth=2.6;c.strokeStyle=I;c.stroke();
  for(const [x,y,r] of [[-9,-13,7.4],[9.4,-14,6]]){c.beginPath();c.ellipse(x,y,r,r*1.15,0,0,TAU);c.fillStyle='#0b0620';c.fill();c.beginPath();c.arc(x+1,y+1,1.9,0,TAU);c.fillStyle='#5ff0ff';c.fill();}c.beginPath();c.moveTo(0,-6);c.lineTo(-2.6,-1);c.lineTo(2.6,-1);c.closePath();c.fillStyle='#0b0620';c.fill();
  c.lineWidth=1.5;c.strokeStyle=I;c.beginPath();for(let i=-3;i<4;i++){c.moveTo(i*3,3);c.lineTo(i*3,10);}c.moveTo(-10,6);c.lineTo(10,6);c.moveTo(6,-36);c.lineTo(9,-29);c.lineTo(5,-26);c.stroke();return S;}
/* ---------- the clouds. every one is a heap of balls: the outline, the light on top of each ball, the fold under it ---------- */
const ST_KIND={
  big:{w:500,h:262,cy:138,rx:172,ry:46,face:'grin',b:[[-168,8,34],[-128,-18,48],[-74,-44,58],[-8,-62,66],[62,-46,56],[118,-16,50],[166,10,34],[-142,28,34],[-92,30,46],[-30,34,52],[36,34,50],[94,28,44],[140,28,32]]},
  mid:{w:330,h:190,cy:100,rx:104,ry:34,face:'eye',b:[[-104,8,26],[-72,-16,38],[-22,-40,48],[36,-28,42],[82,-4,34],[110,14,22],[-78,22,28],[-34,24,38],[16,26,40],[62,24,32]]},
  sml:{w:270,h:160,cy:84,rx:84,ry:26,face:'dead',b:[[-82,8,22],[-52,-14,32],[-6,-26,38],[42,-12,32],[80,8,22],[-54,18,24],[-14,20,31],[28,20,30],[60,18,22]]},
  back:{w:440,h:190,cy:104,rx:160,ry:34,b:[[-158,12,30],[-116,-14,44],[-60,-36,52],[4,-26,46],[56,-44,50],[110,-12,42],[156,12,28],[-90,18,38],[-24,20,44],[44,20,42],[104,18,34]]}};
const stBalls=k=>ST_KIND[k].b.map(([x,y,r])=>[ST_KIND[k].w/2+x,ST_KIND[k].cy+y,r]);
// one hanging drop: it clings to the cloud with a wide root, thins out and ends in a bead
function dropPath(p,x,y,w,l,d=0){const n=w*0.4+d,q=w+d,r=w*3.4+d*2,e=y+l;p.moveTo(x-r,y-w*1.6);p.bezierCurveTo(x-w*1.5-d,y-w*0.2,x-n,y+l*0.12,x-n,y+l*0.42);p.bezierCurveTo(x-n,y+l*0.62,x-q,e-w*1.3,x-q,e);p.arc(x,e,q,Math.PI,0,true);p.bezierCurveTo(x+q,e-w*1.3,x+n,y+l*0.62,x+n,y+l*0.42);p.bezierCurveTo(x+n,y+l*0.12,x+w*1.5+d,y-w*0.2,x+r,y-w*1.6);p.closePath();}
function stCloud(k){const K=ST_KIND[k],bk=k==='back',B=stBalls(k),R=dRng(k.length*77+5),X=K.w/2,disc=d=>{c.beginPath();for(const [x,y,r] of B){c.moveTo(x+r+d,y);c.arc(x,y,Math.max(1,r+d),0,TAU);}};
  // it drips: long and short tongues of wet cloud under the belly
  const D=[];if(!bk)for(const [x,y,r] of B)if(y>K.cy+12)for(const s of [-0.45,0.4])if(R()<0.46){const o=s*(0.35+R()*0.3);D.push([x+o*r,y+r*Math.sqrt(1-o*o)-1,3.4+R()*2.4,9+R()*R()*34]);}
  // the sheet is as deep as the longest of them
  const S=stCv(K.w,Math.max(K.h,...D.map(q=>q[1]+q[3]+q[2]+8)),Math.min(1.6,Math.max(0.7,DPR*stU()))),c=S.x;
  const drip=d=>{c.beginPath();for(const [x,y,w,l] of D)dropPath(c,x,y,w,l,d);};
  if(!bk){drip(3.4);c.fillStyle=ST_INK;c.fill();}disc(bk?2:3.8);c.fillStyle=bk?'#1a1540':ST_INK;c.fill();
  const top=Math.min(...B.map(b=>b[1]-b[2])),bot=Math.max(...B.map(b=>b[1]+b[2])),pal=bk?['#6a62b4','#4a438c','#2f2868','#1f1848']:['#c3bcff','#8279d6','#4d4596','#271d58'],at=(y,s)=>{const u=clamp((y-top)/(bot-top)+s,0,1)*3,i=Math.min(2,Math.floor(u));return dMix(pal[i],pal[i+1],u-i);};
  const drops=()=>{for(const [x,y,w,l] of D){const g=c.createLinearGradient(0,y-w*2,0,y+l+w);g.addColorStop(0,'rgba(60,51,124,0)');g.addColorStop(0.3,'#4a4192');g.addColorStop(1,'#7f76dc');c.beginPath();dropPath(c,x,y,w,l);c.fillStyle=g;c.fill();c.fillStyle='rgba(200,246,255,0.9)';c.beginPath();c.ellipse(x-w*0.34,y+l-w*0.25,w*0.22,w*0.42,0.3,0,TAU);c.fill();c.lineWidth=1.3;c.strokeStyle='rgba(110,220,255,0.75)';c.beginPath();c.arc(x,y+l,w*0.72,0.3,1.9);c.stroke();}};
  // each ball is solid and stands in front of the ones above it: lit from the upper left, dark at its foot
  for(const [x,y,r] of B){c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();const q=c.createRadialGradient(x-r*0.34,y-r*0.5,r*0.08,x-r*0.1,y-r*0.12,r*1.16);q.addColorStop(0,at(y-r,-0.12));q.addColorStop(0.42,at(y-r*0.4,-0.02));q.addColorStop(0.78,at(y+r*0.2,0.04));q.addColorStop(1,at(y+r,0.16));c.fillStyle=q;c.fillRect(x-r,y-r,r*2,r*2);
    if(!bk){// a crescent of shade with a hard edge, as if cut out with scissors, and light bounced up from the lightning below
      c.beginPath();c.arc(x,y,r+1,0,TAU);c.arc(x-r*0.16,y-r*0.24,r*0.98,0,TAU,true);c.fillStyle='rgba(28,14,78,0.34)';c.fill('evenodd');c.beginPath();c.arc(x,y,r+1,0.35,2.3);c.arc(x-r*0.03,y-r*0.12,r*0.98,2.3,0.35,true);c.fillStyle='rgba(96,210,255,'+(y>K.cy?0.34:0.1)+')';c.fill();}c.restore();}
  if(!bk){drops();c.save();disc(0);c.clip();
    // where one ball meets the next the pen has drawn a short fold that ends in a curl
    c.strokeStyle='rgba(18,9,43,0.78)';for(let i=0;i<B.length;i++){const [x,y,r]=B[i];if(y<K.cy-r*0.9&&R()<0.4)continue;const a=-2.55+R()*0.35,l=0.65+R()*0.55;c.lineWidth=2.6;c.beginPath();c.arc(x,y,r,a,a+l);c.stroke();const ex=x+Math.cos(a+l)*r,ey=y+Math.sin(a+l)*r;c.lineWidth=2;c.beginPath();c.arc(ex-1,ey+5.4,5.4,-Math.PI/2,Math.PI*0.7);c.stroke();}
    // rim light and pen strokes
    c.strokeStyle='rgba(250,246,255,0.92)';for(const [x,y,r] of B){if(y>K.cy-2)continue;const a=-2.35+R()*0.2;c.lineWidth=3;c.beginPath();c.arc(x,y,r-6,a,a+0.75);c.stroke();c.beginPath();c.arc(x,y,r-6,a+0.95,a+1.02);c.stroke();}
    c.strokeStyle='rgba(18,9,43,0.42)';c.lineWidth=1.5;for(let i=0;i<K.b.length*0.7;i++){const x=X+(R()*2-1)*K.rx*0.95,y=K.cy+K.ry*(0.7+R()*0.5);c.beginPath();for(let j=0;j<4;j++){c.moveTo(x+j*5,y+j%2*2);c.lineTo(x+j*5-5,y+8+j%2*3);}c.stroke();}c.restore();
    // boils full of current
    for(let i=0;i<(k==='big'?6:3);i++){const s=i%2?1:-1,x=X+s*K.rx*(0.7+R()*0.28),y=K.cy+(R()-0.35)*K.ry*0.8,r=3.6+R()*4.6;c.beginPath();c.arc(x,y,r,0,TAU);const b=c.createRadialGradient(x-r*0.3,y-r*0.4,0.5,x,y,r);b.addColorStop(0,'#f2ffff');b.addColorStop(0.45,'#5ff0ff');b.addColorStop(1,'#2a6fd8');c.fillStyle=b;c.fill();c.lineWidth=2;c.strokeStyle=ST_INK;c.stroke();}}
  return S;}
// the same heap lit from inside, with the lightning still in its belly
function stLit(k){const K=ST_KIND[k],S=stCv(K.w,K.h,Math.min(1,Math.max(0.5,DPR*stU()*0.7))),c=S.x,B=stBalls(k),R=dRng(k.length*7+3);c.beginPath();for(const [x,y,r] of B){c.moveTo(x+r,y);c.arc(x,y,r,0,TAU);}c.clip();for(const [x,y,r] of B){const g=c.createRadialGradient(x,y+r*0.3,0,x,y+r*0.2,r*1.15);g.addColorStop(0,'rgba(170,225,255,0.55)');g.addColorStop(0.6,'rgba(120,140,255,0.28)');g.addColorStop(1,'rgba(90,60,220,0)');c.fillStyle=g;c.fillRect(x-r*1.2,y-r*1.2,r*2.4,r*2.4);}
  for(let i=0;i<4;i++){const x=K.w/2+(R()*2-1)*K.rx*0.55,y=K.cy-K.ry*0.5+R()*30,a=R()*TAU,l=K.rx*(0.45+R()*0.3),q=stWay(l,12,7,R).map(([u,o])=>[x+Math.cos(a)*u-Math.sin(a)*o*0.6,y+Math.sin(a)*u*0.4+o]);for(const [w,cl] of [[9,'rgba(110,170,255,0.35)'],[3.6,'rgba(210,245,255,0.95)']]){c.beginPath();stRib(c,q,w,w*0.3);c.fillStyle=cl;c.fill();}}return S;}
/* ---------- faces ---------- */
const ST_EYE={grin:[[-48,-14,25,27],[46,-18,21,23]],eye:[[0,-14,30,30]],dead:[[-25,-8,14,15],[25,-10,12,13]]};
// the face is made of the same stuff as the cloud: sockets pressed into it, cheeks and a nose that are balls of cloud, lips that are a fold.
// the lids and brows lie in a picture of their own, because the pupils turn underneath them
const stPuff=(c,x,y,r,q=r,dk=0)=>{const g=c.createRadialGradient(x-r*0.35,y-q*0.5,r*0.05,x,y,Math.max(r,q)*1.1);g.addColorStop(0,dMix('#c6bfff','#4d4596',dk));g.addColorStop(0.5,dMix('#8b82de','#3a3280',dk));g.addColorStop(1,dMix('#5a51a6','#271d58',dk));c.beginPath();c.ellipse(x,y,r,q,0,0,TAU);c.fillStyle=g;c.fill();};
const stArc=(c,x,y,r,q,a,b,w,cl)=>{c.lineWidth=w;c.strokeStyle=cl;c.beginPath();c.ellipse(x,y,r,q,0,a,b);c.stroke();};
function stFace(f,open){const S=stCv(230,170,Math.min(1.6,Math.max(0.8,DPR*stU()))),c=S.x,I=ST_INK;c.translate(115,85);const R=dRng(f.length*51+3),E=ST_EYE[f];
  const dent=(x,y,rx,ry,a)=>{c.save();c.translate(x,y);c.scale(rx,ry);const g=c.createRadialGradient(0,0,0.45,0,0,1);g.addColorStop(0,'rgba(24,12,74,'+a+')');g.addColorStop(1,'rgba(24,12,74,0)');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();},
  teeth=(P,Q,n)=>{// crooked teeth grow out of both gums, no two alike
    for(let i=0;i<n;i++){const u=(i+0.5)/n,[x,y]=P(u),w=6+R()*4,h=(8+R()*8)*(open?1.15:1);c.beginPath();c.moveTo(x-w*0.55,y-3);c.quadraticCurveTo(x-w*0.6+R()*2,y+h*0.6,x+(R()-0.5)*4,y+h);c.quadraticCurveTo(x+w*0.6,y+h*0.5,x+w*0.55,y-3);c.closePath();const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#c9a868');g.addColorStop(0.5,'#f3ecc2');g.addColorStop(1,'#fffbe6');c.fillStyle=R()<0.12?'#ffc23a':g;c.fill();c.lineWidth=1.7;c.strokeStyle=I;c.stroke();}
    for(let i=0;i<n-1;i++){if(R()<0.25)continue;const u=(i+1)/n,[x,y]=Q(u),w=5+R()*4,h=6+R()*6;c.beginPath();c.moveTo(x-w*0.5,y+3);c.quadraticCurveTo(x-w*0.4,y-h*0.7,x+R()*3-1,y-h);c.quadraticCurveTo(x+w*0.5,y-h*0.5,x+w*0.5,y+3);c.closePath();c.fillStyle='#efe5b4';c.fill();c.lineWidth=1.7;c.strokeStyle=I;c.stroke();}},
  mouth=(w,h,y0,b,n)=>{const up=u=>[-w+2*w*u,y0+Math.sin(u*Math.PI)*b],lo=u=>[-w+2*w*u,y0+Math.sin(u*Math.PI)*(b+h)],path=()=>{c.beginPath();for(let i=0;i<=14;i++){const p=up(i/14);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]);}for(let i=14;i>=0;i--){const p=lo(i/14);c.lineTo(p[0],p[1]);}c.closePath();},half=(F,w2,cl,dy=0)=>{c.beginPath();for(let i=0;i<=14;i++){const p=F(i/14);i?c.lineTo(p[0],p[1]+dy):c.moveTo(p[0],p[1]+dy);}c.lineWidth=w2;c.strokeStyle=cl;c.stroke();},ym=y0+b+h*0.5;
      // the hollow it lies in, the cheeks that are pushed aside by it, a dimple at each corner
      dent(0,ym,w*1.6,(h+Math.abs(b))*0.9+20,0.5);for(const s of [-1,1]){const r=w*0.27;stPuff(c,s*(w+r*0.55),y0-r*0.2,r,r*0.95);stArc(c,s*(w+r*0.55),y0-r*0.2,r,r*0.95,s>0?1.9:-0.9,s>0?4.1:1.25,2.2,I);stArc(c,s*(w+r*0.55),y0-r*0.2,r*0.72,r*0.7,-2.5,-1.6,2.4,'rgba(250,246,255,0.85)');}
      // upper lip in shadow, lower lip swollen and lit
      half(up,13,'rgba(24,12,74,0.35)',-4);half(up,8,'#5d54aa',-2);half(lo,17,'rgba(24,12,74,0.45)',5);half(lo,11,'#4a4192',3);half(lo,8,'#8d84e0',2.4);half(u=>lo(0.2+u*0.45),2.6,'#d6d1ff',4.4);
      path();c.lineWidth=4.6;c.strokeStyle=I;c.stroke();const g=c.createRadialGradient(0,y0+b+h*0.55,2,0,y0+b+h*0.4,w);if(open){g.addColorStop(0,'#ffffff');g.addColorStop(0.3,'#8ff4ff');g.addColorStop(0.65,'#3a63e0');g.addColorStop(1,'#1b0d4a');}else{g.addColorStop(0,'#3a1250');g.addColorStop(1,'#14062c');}c.fillStyle=g;c.fill();c.save();path();c.clip();
      if(!open){c.fillStyle='#c2458f';c.beginPath();c.ellipse(w*0.15,y0+b+h*0.95,w*0.45,h*0.42,0.1,0,TAU);c.fill();}half(up,6,open?'#6fb8ff':'#8a2c6c');half(lo,5,open?'#6fb8ff':'#8a2c6c');teeth(up,lo,n);c.restore();},
  white=(x,y,rx,ry)=>{dent(x,y+ry*0.1,rx*1.95,ry*1.95,0.85);
      // the pouch under the eye
      for(const [k,dk] of [[1.36,0.35],[1.17,0.1]]){c.save();c.beginPath();c.rect(x-rx*1.7,y+ry*0.12,rx*3.4,ry*2);c.clip();stPuff(c,x,y+ry*0.16,rx*k,ry*k*0.98,dk);stArc(c,x,y+ry*0.16,rx*k,ry*k*0.98,0.35,2.8,1.9,'rgba(18,9,43,0.75)');stArc(c,x,y+ry*0.16,rx*k*0.93,ry*k*0.9,1.7,2.5,1.8,'rgba(230,226,255,0.6)');c.restore();}
      c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);const g=c.createRadialGradient(x-rx*0.3,y-ry*0.2,1,x,y,rx*1.05);if(open){g.addColorStop(0,'#ffffff');g.addColorStop(1,'#8cf2ff');}else{g.addColorStop(0,'#fffef2');g.addColorStop(0.7,'#f1ead2');g.addColorStop(1,'#b98f9e');}c.fillStyle=g;c.fill();c.save();c.clip();c.strokeStyle=open?'rgba(60,120,255,0.75)':'rgba(214,40,60,0.72)';for(let i=0;i<9;i++){const a=i/9*TAU+R()*0.4,l=0.35+R()*0.25;c.lineWidth=1.4;c.beginPath();c.moveTo(x+Math.cos(a)*rx,y+Math.sin(a)*ry);const m=a+(R()-0.5)*0.4;c.lineTo(x+Math.cos(m)*rx*(1-l*0.5),y+Math.sin(m)*ry*(1-l*0.5));c.lineTo(x+Math.cos(a)*rx*(1-l),y+Math.sin(a)*ry*(1-l));c.stroke();}c.restore();c.lineWidth=2.8;c.strokeStyle=I;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.stroke();};
  if(f==='grin'){mouth(open?50:60,open?42:22,open?22:26,open?2:9,open?9:11);for(const [x,y,rx,ry] of E)white(x,y,rx,ry);
    // a nose: one more ball, and it runs
    dent(0,6,22,20,0.45);stPuff(c,0,1,12,10.5);stArc(c,0,1,12,10.5,0.2,2.95,2.2,I);stArc(c,0,1,8.6,7.4,-2.5,-1.5,2.4,'rgba(250,246,255,0.95)');c.fillStyle=I;for(const s of [-1,1]){c.beginPath();c.ellipse(s*4.4,7.2,2.2,1.5,0,0,TAU);c.fill();}
    // stitches from the last storm, the seam pulls the cloud together; and a plaster that never helped
    dent(88,-14,15,26,0.5);c.strokeStyle=I;c.lineWidth=2.4;c.beginPath();c.moveTo(83,-32);c.quadraticCurveTo(92,-14,90,5);c.stroke();for(let i=0;i<4;i++){const y=-25+i*8.4,x=85.5+Math.sin(i*0.8+0.4)*4;for(const [w,cl] of [[4.4,I],[2,'#ff8ab8']]){c.lineWidth=w;c.strokeStyle=cl;c.beginPath();c.moveTo(x-6,y+2);c.lineTo(x+6,y-2);c.stroke();}}
    c.save();c.translate(-93,20);c.rotate(-0.5);for(const a of [0,1.4]){c.save();c.rotate(a);c.fillStyle='rgba(24,12,74,0.35)';c.beginPath();c.roundRect(-13,-2.6,26,9.2,4);c.fill();c.beginPath();c.roundRect(-13,-4.6,26,9.2,4);const g=c.createLinearGradient(0,-5,0,5);g.addColorStop(0,'#ffdcb8');g.addColorStop(1,'#cf9068');c.fillStyle=g;c.fill();c.lineWidth=1.8;c.strokeStyle=I;c.stroke();c.fillStyle='rgba(120,60,50,0.6)';for(const q of [-9,9]){c.beginPath();c.arc(q,0,1,0,TAU);c.fill();}c.restore();}c.restore();}
  else if(f==='eye'){mouth(open?30:26,open?26:9,31,open?0:-7,open?6:5);for(const [x,y,rx,ry] of E)white(x,y,rx,ry);// a tear of rain that has been hanging there for years
    c.beginPath();c.moveTo(25,8);c.quadraticCurveTo(35,22,28,28);c.quadraticCurveTo(18,27,25,8);const g=c.createLinearGradient(0,8,0,28);g.addColorStop(0,'#e6fbff');g.addColorStop(1,'#4fb8f0');c.fillStyle=g;c.fill();c.lineWidth=1.8;c.strokeStyle=I;c.stroke();c.fillStyle='#fff';c.beginPath();c.ellipse(25,22,1.5,2.6,0.3,0,TAU);c.fill();}
  else{// this one died in the last storm and is flown anyway, as long as the current holds: the eyes are sewn shut
    mouth(open?26:24,open?24:7,19,open?0:3,open?6:5);if(open){for(const [x,y,rx,ry] of E)white(x,y,rx+3,ry+3);}else for(const [x,y,r] of E){dent(x,y,r*2,r*1.8,0.8);stPuff(c,x,y,r*1.05,r*0.95,0.5);stArc(c,x,y,r*1.05,r*0.95,0,TAU,2,I);for(const [w,cl] of [[7,I],[3.4,'#ff6f9c'],[1.1,'#ffd0e0']]){c.lineWidth=w;c.strokeStyle=cl;c.beginPath();c.moveTo(x-r*0.85,y-r*0.7);c.lineTo(x+r*0.85,y+r*0.7);c.moveTo(x+r*0.8,y-r*0.75);c.lineTo(x-r*0.85,y+r*0.7);c.stroke();}c.fillStyle=I;for(const [a,b] of [[-1,-0.82],[1,0.82],[0.95,-0.88],[-1,0.82]]){c.beginPath();c.arc(x+r*a,y+r*b,2,0,TAU);c.fill();}}
    if(!open){c.beginPath();c.moveTo(4,25);c.bezierCurveTo(2,44,20,47,19,26);c.closePath();const g=c.createLinearGradient(0,25,0,43);g.addColorStop(0,'#c23a6c');g.addColorStop(1,'#ff8ab0');c.fillStyle=g;c.fill();c.lineWidth=2.2;c.strokeStyle=I;c.stroke();c.lineWidth=1.4;c.beginPath();c.moveTo(11.6,28);c.lineTo(11.8,37);c.stroke();c.fillStyle='rgba(255,255,255,0.7)';c.beginPath();c.ellipse(7.6,35,1.4,3,0.2,0,TAU);c.fill();}}
  return S;}
// a heavy roll of cloud over each eye, its upper edge a row of tufts: lid and brow in one, and it throws a shadow on the eye
function stLids(f,open){const S=stCv(230,170,Math.min(1.6,Math.max(0.8,DPR*stU()))),c=S.x,I=ST_INK;c.translate(115,85);
  for(const [x,y,rx,ry,a,k] of f==='grin'?[[...ST_EYE.grin[0],0.3,open?0.04:0.3],[...ST_EYE.grin[1],-0.34,open?0.02:0.24]]:[[...ST_EYE.eye[0],open?0.1:-0.07,open?0.02:0.27]]){const yl=y-ry+ry*2*k,B=[-2,-1,0,1,2].map(i=>[i*rx*0.56,-rx*(0.34-0.05*i*i),rx*(0.42-Math.abs(i)*0.05)]);
    c.save();c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.clip();c.translate(x,yl);c.rotate(a);const g=c.createLinearGradient(0,0,0,ry*0.6);g.addColorStop(0,'rgba(24,8,60,0.6)');g.addColorStop(1,'rgba(24,8,60,0)');c.fillStyle=g;c.fillRect(-rx*2,-ry,rx*4,ry*1.6);c.restore();
    c.save();c.translate(x,yl);c.rotate(a);const all=d=>{c.beginPath();for(const [X,Y,r] of B){c.moveTo(X+r+d,Y);c.arc(X,Y,r+d,0,TAU);}c.moveTo(-rx*1.36-d,-rx*0.2);c.quadraticCurveTo(-rx*1.3,rx*0.16+d,0,rx*0.14+d);c.quadraticCurveTo(rx*1.3,rx*0.16+d,rx*1.36+d,-rx*0.2);c.closePath();};all(2.6);c.fillStyle=I;c.fill();all(0);const q=c.createLinearGradient(0,-rx*0.75,0,rx*0.18);q.addColorStop(0,'#b0a8f6');q.addColorStop(0.55,'#7a70cc');q.addColorStop(1,'#443b8c');c.fillStyle=q;c.fill();
    for(const [X,Y,r] of B){stPuff(c,X,Y,r,r,0.02);}c.save();all(0);c.clip();for(const [X,Y,r] of B)stArc(c,X,Y,r,r,-0.5,0.5,1.8,'rgba(18,9,43,0.6)');for(const [X,Y,r] of B)stArc(c,X,Y,r*0.72,r*0.72,-2.4,-1.4,2.2,'rgba(250,246,255,0.9)');
    // the hem of the lid
    c.fillStyle='rgba(39,29,88,0.45)';c.beginPath();c.moveTo(-rx*1.5,-rx*0.06);c.quadraticCurveTo(0,rx*0.02,rx*1.5,-rx*0.06);c.lineTo(rx*1.5,rx);c.lineTo(-rx*1.5,rx);c.closePath();c.fill();c.restore();c.restore();}
  return S;}
function stPupil(){const S=stCv(40,40,Math.min(1.8,Math.max(0.9,DPR*stU()))),c=S.x;c.translate(20,20);const g=c.createRadialGradient(0,0,2,0,0,15);g.addColorStop(0,'#fff28a');g.addColorStop(0.6,'#ffb01f');g.addColorStop(1,'#c24a12');c.beginPath();c.arc(0,0,14,0,TAU);c.fillStyle=g;c.fill();c.lineWidth=2.4;c.strokeStyle=ST_INK;c.stroke();c.lineWidth=1;c.strokeStyle='rgba(120,40,10,0.7)';c.beginPath();for(let i=0;i<14;i++){const a=i/14*TAU;c.moveTo(Math.cos(a)*7,Math.sin(a)*7);c.lineTo(Math.cos(a)*12,Math.sin(a)*12);}c.stroke();
  // the slit is a little bolt
  c.beginPath();c.moveTo(2.5,-11);c.lineTo(-4,1);c.lineTo(-0.4,1);c.lineTo(-2.6,11);c.lineTo(4.4,-1.6);c.lineTo(0.8,-1.6);c.closePath();c.fillStyle='#12062a';c.fill();c.beginPath();c.arc(-5,-6,2.8,0,TAU);c.fillStyle='#ffffff';c.fill();return S;}
/* ---------- the store: what is missing is painted one piece at a time in quiet moments, or on the spot if it is needed at once ---------- */
const ST_MAKE={};for(let i=0;i<3;i++)for(let v=0;v<ST_VAR;v++)ST_MAKE['b'+i+v]=()=>stBolt(i,v);for(const k in ST_KIND){ST_MAKE['c'+k]=()=>stCloud(k);if(k!=='back')ST_MAKE['l'+k]=()=>stLit(k);}
for(const f of ['grin','eye','dead'])for(const o of [0,1]){ST_MAKE['f'+f+o]=()=>stFace(f,o);if(f!=='dead')ST_MAKE['h'+f+o]=()=>stLids(f,o);}for(let v=0;v<2;v++){ST_MAKE['s'+v]=()=>stSplat(v);ST_MAKE['g'+v]=()=>stCrawl(v);}ST_MAKE.bones=stBones;ST_MAKE.ham=()=>mjSprite();ST_MAKE.ham2=()=>mjPic(MJ_1,mjSprite());ST_MAKE.rune=()=>mjRuneSpr();ST_MAKE.rune2=()=>mjPic(MJ_1,mjRuneSpr());ST_MAKE.glow=()=>{mjGlow();return sbGlow();};ST_MAKE.pupil=stPupil;
const ST_ALL=Object.keys(ST_MAKE);
function stGet(n){const key=DPR+':'+W+'x'+H;if(ST.key!==key){ST.key=key;ST.s={};ST.n=0;}return ST.s[n]||(ST.s[n]=ST_MAKE[n]());}
function stormReady(){if(ST.key===DPR+':'+W+'x'+H&&ST.n>=ST_ALL.length)return true;stGet('pupil');while(ST.n<ST_ALL.length){const n=ST_ALL[ST.n++];if(!ST.s[n]){const S=stGet(n),v=S&&(S.c||S);/* shown once, too small and faint to see, so that the graphics card has it before the first strike */if(v&&v.width){ctx.save();ctx.globalAlpha=0.004;ctx.drawImage(v,0,0,2,2);ctx.restore();}return false;}}return true;}
/* ---------- the sky ---------- */
// who hangs where: the big one in the middle, the others beside it, faceless ones behind
function stRow(){const u=stU(),V=W/u;if(ST.rowK!==V){ST.rowK=V;ST.cl=[];const add=(k,x,y,z,d,fl)=>ST.cl.push({k,x,y,z,d,fl,hit:9,sd:srand(ST.cl.length*5.3+1)});for(let i=0;(i-0.5)*300<V/2;i++)for(const s of i?[-1,1]:[1])add('back',s*i*300+(i?0:20),30+(i%2)*14,1,i,s);
    for(let i=1;250+(i-1)*285-150<V/2;i++)for(const s of [-1,1])add((i+(s>0?1:0))%2?'mid':'sml',s*(272+(i-1)*285),i%2?52:64,1,i,s);add('big',0,74,1,0,1);}return u;}
const stEl=g=>STORM_TIME-g.stormT;
// where a cloud is at this moment: they roll in from both sides, lean on each other, and are sucked upwards when the current runs out
function stPos(q,g,t,u){const el=stEl(g),a=clamp((el-q.d*0.05)/0.5,0,1),b=1-a,e=1-b*b*b*(1-1.6*a),out=clamp((0.6-g.stormT)/0.5,0,1);return [W/2+(q.x+(1-e)*(q.x<0||!q.x&&q.k==='back'?-1:1)*(W/u*0.62+260))*u+Math.sin(t*0.5+q.sd*9)*7*u,(q.y+Math.sin(t*1.1+q.sd*7)*5-out*out*330)*u,e,out];}
// the mouth a bolt for this x comes out of, and that cloud opens it
function stormMouth(x){const g=G,u=stRow(),t=wTime(performance.now()/1000);let b=null,bd=1e9,bp;for(const q of ST.cl){if(q.k==='back')continue;const p=stPos(q,g,t,u),d=Math.abs(p[0]-x)-(q.k==='big'?90*u:0);if(d<bd){bd=d;b=q;bp=p;}}if(!b)return [x,-20];b.hit=0;return [bp[0],bp[1]+(b.k==='big'?42:34)*u];}
function stormSky(t,g,dt){if(!(g.stormT>0))return;const u=stRow(),el=stEl(g),al=Math.min(1,el*3,g.stormT*2.2),c=ctx,q3=PERF.q>=3;dt=Math.min(0.05,dt||0);const T=g.target&&!g.target.dead?g.target:ST.look;let any=0;for(const q of ST.cl){q.hit+=dt;if(q.nud>0)q.nud-=dt;if(q.hit<0.22)any=Math.max(any,1-q.hit/0.22);}
  // the day goes out, and comes back for a blink with every strike
  {const G1=c.createLinearGradient(0,0,0,H*0.62);G1.addColorStop(0,'rgba(14,8,44,'+(0.78*al*(1-any*0.35))+')');G1.addColorStop(0.45,'rgba(24,16,70,'+0.42*al+')');G1.addColorStop(1,'rgba(24,16,70,0)');c.fillStyle=G1;c.fillRect(-30,-30,W+60,H*0.62+30);}
  c.save();
  for(const front of [0,1]){if(front)for(const e of g.enemies)if(e.inCl&&!e.dead)drawEnemy(e,g,t);
  for(const q of ST.cl){if((q.k==='back')===!!front||q.me&&el<1.15)continue;const [x,y]=stPos(q,g,t,u);if(x<-260*u||x>W+260*u||y<-190*u)continue;const K=ST_KIND[q.k],back=q.k==='back',S=stGet('c'+q.k),sq=(q.hit<0.3?Math.sin(q.hit/0.3*Math.PI)*0.09:0)+(q.nud>0?Math.sin(q.nud/0.3*Math.PI)*0.06:0),kx=u*(1+sq+Math.sin(t*1.7+q.sd*5)*0.012),ky=u*(1-sq*1.2+Math.cos(t*1.7+q.sd*5)*0.016);
    c.save();c.globalAlpha=1;c.translate(x,y);c.scale(kx*(back&&q.fl<0?-1:1),ky);c.drawImage(S.c,-K.w/2,-K.cy,S.w,S.h);if(back){c.restore();continue;}
    // current wanders about inside
    const n=Math.floor(t*2.3+q.sd*10),ph=(t*2.3+q.sd*10)%1,idle=srand(n*3.7+q.sd*50)<0.36?Math.max(0,Math.sin(ph*Math.PI*3))*(1-ph)*0.6:0,lit=Math.max(idle,q.hit<0.4?1-q.hit/0.4:0);if(lit>0.03&&!(q3&&q.hit>0.4)){const Q=stGet('l'+q.k);c.globalCompositeOperation='lighter';c.globalAlpha=lit;c.drawImage(Q.c,-K.w/2,-K.cy,Q.w,Q.h);c.globalCompositeOperation='source-over';c.globalAlpha=1;}
    const open=q.hit<0.34,F=stGet('f'+K.face+(open?1:0)),fk=q.k==='big'?1:q.k==='mid'?0.92:0.95;let dx=0,dy=1;if(T){dx=T.x-x;dy=T.y-y;const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;}c.translate(dx*2.5,8+(open?Math.sin(q.hit*70)*1.6:0)+dy*1.5);c.scale(fk,fk);c.drawImage(F.c,-115,-85,F.w,F.h);
    if(K.face!=='dead'){const bl=(t*0.31+q.sd)%1<0.035&&!open;for(const [ex,ey,rx,ry] of ST_EYE[K.face]){const r=rx*(open?0.34:0.52),px=ex+dx*(rx-r)*0.72,py=ey+dy*(ry-r)*0.72+(open?0:2);if(bl){c.beginPath();c.ellipse(ex,ey,rx,ry,0,0,TAU);c.fillStyle='#6a60bd';c.fill();c.lineWidth=2.4;c.strokeStyle=ST_INK;c.beginPath();c.moveTo(ex-rx,ey+3);c.quadraticCurveTo(ex,ey+ry*0.7,ex+rx,ey+3);c.stroke();}else{const P=stGet('pupil');c.drawImage(P.c,px-r*1.43,py-r*1.43,r*2.86,r*2.86);}}const Y=stGet('h'+K.face+(open?1:0));c.drawImage(Y.c,-115,-85,Y.w,Y.h);}
    c.restore();}}
  // rain, only just under the clouds, so that it never lies over a word
  if(PERF.q<3){c.globalAlpha=al*0.5;c.strokeStyle='#a9c4ff';c.lineWidth=1.6*u;c.lineCap='round';c.beginPath();const N=PERF.q?22:40;for(let i=0;i<N;i++){const s=srand(i*3.1),v=(t*(1.5+s)+srand(i*7.7))%1,x=srand(i*9.3+Math.floor(t*(1.5+s)+srand(i*7.7)))*W,y=(110+v*230)*u,l=(10+16*s)*(1-v)*u;c.moveTo(x-y*0.12,y);c.lineTo(x-y*0.12-l*0.14,y+l);}c.stroke();}
  c.restore();}
/* ---------- whoever comes from above comes through the clouds: he squeezes out between two of them and is pushed down until all of him shows ---------- */
for(const k in ST_KIND)ST_KIND[k].bot=Math.max(...ST_KIND[k].b.map(b=>b[1]+b[2]));
function stBelly(x){const u=stRow();let b=70*u;for(const q of ST.cl){if(q.k==='back')continue;const K=ST_KIND[q.k],d=Math.abs(x-W/2-q.x*u)/(K.w*0.47*u);if(d<1)b=Math.max(b,(q.y+K.bot*Math.sqrt(1-d*d*0.75))*u);}return b;}
function stSeam(x,L){const u=stRow(),X=ST.cl.filter(q=>q.k!=='back').map(q=>W/2+q.x*u).sort((a,b)=>a-b);let b=x,bd=170*u;for(let i=1;i<X.length;i++){const m=(X[i]+X[i-1])/2,d=Math.abs(m-x);if(d<bd&&m>60&&m<W-60&&!L.some(o=>Math.abs(o.x-m)<125&&o.y<H*0.34)){bd=d;b=m;}}return b;}
function stormPush(g,dt){const el=stEl(g),u=stRow(),{px,py}=playerPos();for(const e of g.enemies){if(e.dead||e.boss||e.spell||e.mx0!=null)continue;if(g.stormT<0.55||el<0.22){e.inCl=0;continue;}
  if(!e.inCl&&!(e.y<stBelly(e.x)+e.r*0.5))continue;
  if(!e.inCl){if(e.spawn>0.8)e.x=stSeam(e.x,g.enemies.filter(o=>o!==e&&!o.dead));e.inCl=1;e.clT=performance.now();}
  const to=stBelly(e.x)+e.r*1.2,d0=Math.hypot(px-e.x,py-e.y),y=e.y;e.y=Math.min(to,e.y+dt*(e.spawn>0.5?60:330)*u);if(e.hoverY!=null)e.hoverY=Math.max(e.hoverY,to+4);
  // the way is shorter now, so he walks it slower and arrives when he would have arrived
  if(d0>1&&e.y>y){const k=Math.hypot(px-e.x,py-e.y)/d0;e.speed*=k;if(e.d0)e.d0*=k;}
  if(e.y>=to-0.5){e.inCl=0;e.clT=performance.now();burst(e.x,e.y-e.r,'#8279d6',5,'smoke',110);for(const q of ST.cl)if(q.k!=='back'&&Math.abs(W/2+q.x*u-e.x)<190*u&&q.hit>0.4)q.nud=0.3;}}}
/* ---------- bolts and hits on top of everything ---------- */
function stHitMark(x,y,r,al,p,sd,ground){const c=ctx,u=stU(),S=stGet('s'+(sd<0.5?0:1)),k=r*(p<0.2?0.55+p*3:1.15-(p-0.2)*0.5);c.save();c.globalAlpha=al;c.translate(x,y);c.rotate(sd*TAU+(Math.floor(p*9)%2)*0.5);c.drawImage(S.c,-k,-k,k*2,k*2);c.restore();
  if(ground!=null){const Q=stGet('g'+(sd<0.5?0:1)),R=r*(0.9+eOut(p)*0.9);c.save();c.globalAlpha=al*0.9;c.translate(x,ground);c.scale(Math.floor(p*12)%2?-1:1,0.32);c.drawImage(Q.c,-R,-R,R*2,R*2);c.restore();}}
function drawSBolt(b){const p=1-clamp(b.life/b.max,0,1),sd=b.seed==null?(b.seed=Math.random()):b.seed,[gr,al,w]=stLife(p,sd),u=stU(),v=Math.floor(sd*9)+Math.floor((b.max-b.life)*(p<0.42?26:14));stDraw(b.x1,b.y1,b.x2,b.y2,(b.w||(b.sky?1.25:0.92))*w*u,al,gr,v);
  if(gr>=1)stHitMark(b.x2,b.y2,(b.sky?74:50)*(b.w||1)*u,Math.min(1,al*1.2),p,sd,b.gy);if(!b.sky&&p<0.5){const r=26*u*(1-p);ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=1-p*2;ctx.drawImage(sbGlow(),b.x1-r,b.y1-r,r*2,r*2);ctx.restore();}}
function drawStorm(t,g){const c=ctx,u=stU();
  if(g.act&&g.act.storm>0&&g.state==='play'&&!(g.stormT>0)&&!bgTrans&&AS_F%5===2)stormReady();
  if(g.mj)drawMjFlight(t,g);
  if(g.sflash){const q=g.sflash.t/g.sflash.max,k=q<0.1?q/0.1:Math.pow(1-(q-0.1)/0.9,2);c.save();c.fillStyle='rgba(175,190,255,'+(0.13*k)+')';c.fillRect(-30,-30,W+60,H+60);c.globalCompositeOperation='lighter';c.globalAlpha=0.6*k;const R0=240*u;c.drawImage(sbGlow(),g.sflash.x-R0,g.sflash.y-R0,R0*2,R0*2);c.restore();}
  // x-ray: black, bones, black, bones, gone
  if(g.xray){for(const q of g.xray){q.t+=Math.min(0.05,g._adt||0.016);const p=q.t/0.34;if(p>=1||p<0)continue;if(Math.floor(p*7)%3===2)continue;const S=stGet('bones'),k=q.r*(1.55+0.25*Math.sin(p*40))/50;c.save();c.globalAlpha=Math.min(1,(1-p)*2.4);c.translate(q.x+Math.sin(p*70)*3,q.y);c.rotate(Math.sin(p*55)*0.12);c.scale(k,k);c.drawImage(S.c,-60,-72,S.w,S.h);c.restore();}g.xray=g.xray.filter(q=>q.t<0.34);if(!g.xray.length)g.xray=null;}
  if(g.sbolts)for(const b of g.sbolts)drawSBolt(b);
  pkDraw(ctx,g);
  for(const z of g.zaps){const p=1-clamp(z.life/z.max,0,1),sd=z.seed==null?(z.seed=Math.random()):z.seed,[gr,al,w]=stLife(p,sd);stDraw(z.x1,z.y1,z.x2,z.y2,(z.thin?0.55:1.05)*w*u,al,z.thin?1:gr,Math.floor(sd*9)+Math.floor((z.max-z.life)*22));if(!z.thin&&gr>=1)stHitMark(z.x2,z.y2,58*u,Math.min(1,al*1.2),p,sd);}
  if(!(g.stormT>0))return;
  const {px,py}=playerPos(),k=g.stormT/STORM_TIME,el=stEl(g);
  // small arcs snap round the wizard, a new pair every few frames
  if(el>0.4){const n=Math.floor(t*13);for(let i=0;i<2;i++){const s=srand(n*1.7+i*31),a=s*TAU,b=a+0.5+0.5*srand(n+i*7),r1=30+14*srand(n*3+i),r2=38+26*srand(n*5+i);if(srand(n*9+i)<0.72)stDraw(px+Math.cos(a)*r1,py-12+Math.sin(a)*r1*1.1,px+Math.cos(b)*r2,py-12+Math.sin(b)*r2*1.1,0.62,0.95,1,n+i);}}
  // the time left: a ring of charge that burns down, with a spark eating it
  const R=62,a1=-Math.PI/2+TAU*k,low=g.stormT<3&&Math.sin(t*16)>0;c.save();c.lineCap='round';c.globalAlpha=Math.min(1,el*3);c.lineWidth=9;c.strokeStyle='rgba(18,9,43,0.6)';c.beginPath();c.arc(px,py-10,R,0,TAU);c.stroke();c.lineWidth=5;c.strokeStyle=low?'#ff7ab0':'#6fdcff';c.beginPath();c.arc(px,py-10,R,-Math.PI/2,a1);c.stroke();c.lineWidth=1.8;c.strokeStyle='#ffffff';c.beginPath();c.arc(px,py-10,R+0.8,-Math.PI/2,a1);c.stroke();
  {const S=stGet('s0'),r=13+3*Math.sin(t*31);c.translate(px+Math.cos(a1)*R,py-10+Math.sin(a1)*R);c.rotate(t*9);c.drawImage(S.c,-r,-r,r*2,r*2);}c.restore();
  // now and then a bored cloud spits at the empty ground
  if(g.state==='play'&&el>1&&g.stormT>0.8){if(!(g.spitT>t&&g.spitT<t+3)){if(g.spitT){const x=W*(0.12+0.76*Math.random()),y=H*(0.62+0.24*Math.random()),m=stormMouth(x);if(Math.abs(x-px)>140*u)g.sbolts.push({x1:m[0],y1:m[1],x2:x,y2:y,gy:y+4,life:0.4,max:0.4,sky:1,w:0.8});}g.spitT=t+1.4+Math.random()*1.5;}}}
// the call: the hammer is caught, the big cloud opens its mouth and empties itself into it
function stormCastFx(f,p,px,py){const g=G,el=p*f.max;if(el<0.4)return;const [ox,oy]=g.mj&&g.mj.st==='held'?(g.mjHP||mjHead(g)):[px+30,py-48];if(!f.on){f.on=1;const m=stormMouth(W/2);f.m=m;ST.look={x:ox,y:oy};g.shake=Math.max(g.shake||0,0.35);propsImpulse(ox,py+20,W*0.5,0.9);burst(ox,oy,'#c4f4ff',12,'star',460);}
  const q=clamp((el-0.4)/(f.max-0.4),0,1),[gr,al,w]=stLife(q,0.3),u=stU(),n=Math.floor(el*24);ctx.globalAlpha=1;stDraw(f.m[0],f.m[1],ox,oy,2.3*w*u,al,gr,n);stDraw(f.m[0]-14*u,f.m[1],ox,oy,1.2*w*u,al*0.9,gr,n+1);if(gr>=1)stHitMark(ox,oy,120*u,Math.min(1,al*1.3),q,0.3,py+34);
  if(q<0.3){ctx.globalAlpha=(0.3-q)*(RMOT?0.25:0.9);ctx.fillStyle='#d9e6ff';ctx.fillRect(-30,-30,W+60,H+60);}}

/* ---------- the small grey cloud that was hanging about anyway: when the hammer calls, it takes a deep breath, turns blue, swells and goes up to the big ones; afterwards it comes down again, spent ---------- */
const CJ={k:'',d:0,q:null};
function cloudJoin(c,D,x,y,t,i){const g=G;if(!g||bgTrans||!(g.stormT>0)){if(CJ.q){const L=ST.cl,n=L.indexOf(CJ.q);if(n>=0)L.splice(n,1);CJ.q=null;}
    if(CJ.d>0&&g&&!bgTrans&&CJ.k===D.seed){const n=performance.now()/1000;const e=n-CJ.d;if(e<1){// back where it belongs
      const u=smooth(clamp(e,0,1));c.save();c.translate(x,y);c.scale(1.25-0.25*u,0.6+0.4*u);c.translate(-x,-y);c.globalAlpha*=u;const d=CJ.d;CJ.d=0;try{aHang(c,D,'cloud',x,y-(1-u)*H*0.18,t,i);}finally{CJ.d=d;c.restore();}return 1;}CJ.d=0;}return 0;}
  const u=stRow(),el=stEl(g),k=AS();CJ.k=D.seed;CJ.d=performance.now()/1000;
  // a gap in the front row nearest to it: lower than the others, so that all of its face shows
  if(!CJ.q||!ST.cl.includes(CJ.q)){const f=ST.cl.filter(q=>q.k!=='back'),lim=Math.max(60,W/u/2-270);let bx=0,bd=-1e9;for(let X=-lim;X<=lim;X+=20){const d=Math.min(...f.map(q=>Math.abs(q.x-X)-(q.k==='big'?110:20)))-Math.abs(X-(x-W/2)/u)*0.12;if(d>bd){bd=d;bx=X;}}CJ.q={k:'sml',x:bx,y:104,z:1,d:0,fl:1,hit:9,sd:0.37,me:1};ST.cl.push(CJ.q);}
  const q=CJ.q,a=clamp(el/0.42,0,1),b=smooth(clamp((el-0.4)/0.75,0,1)),out=clamp((0.6-g.stormT)/0.5,0,1);if(b>=1)return 1;// from here on it is one of them
  const K=ST_KIND.sml,[tx,ty]=stPos(q,g,t,u),puff=1+0.34*smooth(a)+(a<1?0.05*Math.sin(el*46)*a:0),X=lerp2(x,tx,b),Y=lerp2(y,ty,b*b*(1.6-0.6*b))+Math.sin(b*Math.PI)*26*k,S=stGet('csml'),F=stGet('fdead0'),bl=smooth(clamp((el-0.12)/0.4,0,1)),s0=(74*k/K.w),s1=u,sz=lerp2(s0*puff,s1*(1+0.16*Math.sin(b*Math.PI)),b),st=Math.sin(b*Math.PI)*0.2;
  c.save();c.translate(X,Y);if(bl<1){c.save();c.globalAlpha*=1-bl;c.scale(puff,puff);c.translate(-x,-y);const h=CJ.k;aCloudRaw(c,D,x,y,t,i);c.restore();}
  if(bl>0){c.globalAlpha*=bl;c.scale(sz*(1-st*0.6),sz*(1+st));c.drawImage(S.c,-K.w/2,-K.cy,S.w,S.h);c.translate(0,8);c.scale(0.95,0.95);c.drawImage(F.c,-115,-85,F.w,F.h);}c.restore();
  if(a<1&&Math.random()<0.5)burst(x+rand(-50,50)*k,y+rand(-30,30)*k,'#8a9aff',1,'dot',40);return 1;}
function aCloudRaw(c,D,x,y,t,i){const Q=LMP.cloud,k=AS();c.translate(x,y);c.scale(k,k);const m=(Q.u-Q.d)/2,hh=(Q.u+Q.d)/2+4,S=animSpr(ASPR,'a'+i,'cloud'+D.seed,30,Q.w+4,hh,k*DPR,b=>{b.translate(0,m);b.lineCap=b.lineJoin='round';b.strokeStyle=D.P.ink;Q.f(b,D.P,t,i,1,[0,1]);});c.translate(0,-m);animBlit(c,S);}
