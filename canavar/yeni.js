/* ================= YENİ CANLILAR =================
   The families of the planets with a theme of their own. One row: [genome row, 'colour dark accent radius ground gait hz amp strike spell', traits, identity].
   ground: fly or walk; the identity is the same thing as a row of MS_SIG (kimlik.js). */
const MS_NEW={
/* ---- candy ---- */
lolly:[['Lolipop','blob','cheerful','sphere skin light','2 round 1.15','grin 1',{pal:{b:'#ff7ac0',a:'#fff4f0'}}],'#ff7ac0 #a03a7a #fff4f0 18 walk boing 1.1 0.9 spin slime',{zig:1},{dim:[12,12],
  back(c,S,P,A,w,h){kR(c,-1.4,h*0.8,2.8,h*1.05,1.2,'#fff6ea',1.2);kS(c,[[0,h*1.05],[4,h*0.86],[5,h*1.3],[0.6,h*1.2]],'#5fe0d0',0.9);kS(c,[[0,h*1.05],[-4,h*0.86],[-5,h*1.3],[-0.6,h*1.2]],'#5fe0d0',0.9);},
  skin(c,S,P,A,w,h){const r=A.T*0.5;for(let k=0;k<6;k++){const a=k/6*TAU+r;c.beginPath();c.moveTo(0,0);for(let i=0;i<=8;i++){const u=i/8;c.lineTo(Math.cos(a+u*1.3)*w*1.1*u,Math.sin(a+u*1.3)*h*1.1*u);}for(let i=8;i>=0;i--){const u=i/8;c.lineTo(Math.cos(a+0.52+u*1.3)*w*1.1*u,Math.sin(a+0.52+u*1.3)*h*1.1*u);}c.closePath();c.fillStyle='rgba(255,246,240,0.85)';c.fill();}},
  mid(c,S,P,A,w,h){// somebody had a bite, and it kept the tooth
    kC(c,w*0.86,-h*0.62,3,MS_INK);kC(c,w*0.92,-h*0.66,2.6,'#c84a90');kS(c,[[w*0.62,-h*0.62,1],[w*0.86,-h*0.72,1],[w*0.78,-h*0.36,1]],'#fdf4dc',0.7);}}],
floss:[['Pamuk Şeker','blob','shy','cloud skin light','2 round 1.2','o 0.8',{pal:{b:'#ffb0dc',a:'#8ae0ff'}}],'#ffb0dc #c070a8 #8ae0ff 18 fly float 1.2 1 sneeze slime',{split:1},{dim:[13,12],
  body:(c,w,h,t)=>{c.beginPath();const n=11;for(let i=0;i<n;i++){const a=i/n*TAU-1.57,b=(i+1)/n*TAU-1.57,m=(a+b)/2,q=1.34+0.08*Math.sin(t*2+i*1.9);if(!i)c.moveTo(Math.cos(a)*w,Math.sin(a)*h);c.quadraticCurveTo(Math.cos(m)*w*q,Math.sin(m)*h*q,Math.cos(b)*w,Math.sin(b)*h);}c.closePath();},
  back(c,S,P,A,w,h){kS(c,[[-3,h*0.8,1],[3,h*0.8,1],[0.6,h*2,1],[-0.6,h*2,1]],'#fff6ea',1.2);kL(c,[[[-2.2,h*1.05],[2,h*1.2]],[[-1.6,h*1.35],[1.4,h*1.5]]],0.8,'#ff6a9a');},
  skin(c,S,P,A,w,h){for(let k=0;k<5;k++){const a=k*1.3+0.4,x=Math.cos(a)*w*0.66,y=Math.sin(a)*h*0.66,L=[];for(let i=0;i<10;i++)L.push([x+Math.cos(i*0.8+k)*i*0.55,y+Math.sin(i*0.8+k)*i*0.5]);kL(c,L,0.7,k%2?'rgba(255,255,255,0.6)':'rgba(150,60,170,0.35)');}c.fillStyle='rgba(138,224,255,0.55)';kP(c,[[-w*1.4,h*0.3],[0,h*0.62],[w*1.4,h*0.2],[w*1.4,h*1.5],[-w*1.4,h*1.5]]);c.fill();},
  mid(c,S,P,A,w,h){kC(c,w*0.66,-h*0.5,1.5,MS_INK,1.1);kL(c,[[[w*0.66-1.5,-h*0.5],[w*0.66-3,-h*0.42]],[[w*0.66+1.4,-h*0.5],[w*0.66+3,-h*0.6]],[[w*0.66,-h*0.5-1],[w*0.66,-h*0.5-2.6]]],0.6,MS_INK);}}],
gumbear:[['Jöle Ayı','blob','creepy','pear slime mid','2 round 1','grin 1.1',{l:'2 0.35',a:'hand 0.7 1.4 up',pal:{b:'#5fe06a',a:'#ff5a8a'}}],'#5fe06a #2a8a3a #ff5a8a 25 walk hobble 0.9 1 slam slime',{split:1},{dim:[12.5,13.5],
  back(c,S,P,A,w,h){kH(c,()=>{msBall(c,w*0.66,-h*0.88,4.4,4.4,P.b,0,1.4);kC(c,w*0.66,-h*0.88,2.2,msSh(P.b));});},
  skin(c,S,P,A,w,h){// what it has eaten: other gummy bears
    for(const [x,y,q,col] of [[-0.4,0.62,0.5,'#ff5a8a'],[0.38,0.7,0.42,'#ffc83a']])kIn(c,x*w,y*h+Math.sin(A.T*1.3+x*9)*0.6,Math.sin(A.T*0.8+x)*0.5,()=>{c.globalAlpha=0.85;kC(c,0,3.4*q,3*q,col,3.6*q);kC(c,0,-1.4*q,2.8*q,col);kC(c,-2.2*q,-3.6*q,1.2*q,col);kC(c,2.2*q,-3.6*q,1.2*q,col);for(const s of [-1,1]){kC(c,s*3*q,2*q,1.3*q,col);kC(c,s*2*q,6.6*q,1.5*q,col);kL(c,[[s*1.4*q,-2.2*q],[s*0.6*q,-1.2*q]],0.4,MS_INK);}});},
  mid(c,S,P,A,w,h){kH(c,()=>kShine(c,w*0.5,-h*0.5,1.6,0.9,0.5));}}],
cupcake:[['Kek','blob','sneaky','angular skin mid','2 round 1.1','chomp 1.1',{l:'2 0.3',pal:{b:'#d88a4a',a:'#ff8ac8'}}],'#d88a4a #8a4a24 #ff8ac8 24 walk waddle 1 1.1 bite slime',{mask:1},{dim:[12.5,12],
  body:(c,w,h)=>kP(c,kM([[0,-h*0.5,1],[w*1.0,-h*0.5,1],[w*0.72,h*1.02,1],[0,h*1.06,1]])),
  back(c,S,P,A,w,h){for(let k=2;k>=0;k--){const y=-h*(0.62+k*0.36),r=w*(1.12-k*0.27);kS(c,kM([[0,y-5],[r*0.7,y-4.4],[r,y],[r*0.7,y+3.6],[0,y+4]]),k%2?msL(P.a,0.25):P.a,1.4);}kI(c,[[0.4,-h*1.75],[1.6,-h*2.0],[3.4,-h*2.15]],0.8,'#5a8a3a');msBall(c,0,-h*1.62,3.1,3,'#e8203a',0,1.2);kC(c,0.4,-h*1.6,1.4,'#fff6ea');kC(c,0.6,-h*1.58,0.7,MS_INK);},
  skin(c,S,P,A,w,h){for(let k=-4;k<=4;k++){c.fillStyle=k%2?'rgba(255,255,255,0.35)':'rgba(120,20,80,0.18)';c.beginPath();c.moveTo((k-0.5)*w*0.25,-h);c.lineTo((k+0.5)*w*0.25,-h);c.lineTo((k+0.5)*w*0.18,h*1.1);c.lineTo((k-0.5)*w*0.18,h*1.1);c.fill();}},
  mid(c,S,P,A,w,h){for(let k=-3;k<=3;k++)kDrip(c,k*w*0.3,-h*0.6,2.2+msSrand(k+9)*3.4,1.9,P.a);for(let i=0;i<12;i++)kIn(c,(msSrand(i*3)*2-1)*w*0.85,-h*(0.62+msSrand(i*5)*0.75),msSrand(i)*3,()=>{c.fillStyle=['#5fe0d0','#ffe04a','#ffffff','#8a5aff'][i%4];c.fillRect(-1.2,-0.4,2.4,0.8);});},fit(S){for(const e of S.eyes.list)e[1]=-S.bh*0.42;S.mouth.y=S.bh*0.3;}}],
ginger:[['Zencefil Adam','golem','aggressive','long skin heavy','2 round 0.95','stitched 1.1',{a:'hand 1.1 1.5 up',l:'2 0.4',pal:{b:'#c8783a',a:'#fff4ea'}}],'#c8783a #7a401a #fff4ea 32 walk stomp 0.9 1.1 hurl slime',{armor:1,dmg:2,spd:0.8},{dim:[13,14],
  body:(c,w,h)=>kP(c,kM([[0,-h*1.1],[w*0.92,-h*1.05],[w*0.98,-h*0.2],[w*0.62,h*0.05],[w*0.92,h*0.4],[w*0.85,h*1.02],[0,h*1.04]])),
  skin(c,S,P,A,w,h){const z=(y,x1,q)=>{const L=[];for(let i=0;i<=12;i++)L.push([(i/6-1)*x1,y+(i%2?1:-1)*q]);kL(c,L,1.1,'#fff8f0');};z(h*0.86,w*0.86,1.1);z(-h*0.88,w*0.6,0.9);for(let i=0;i<9;i++)kC(c,(msSrand(i*3)*2-1)*w*0.8,(msSrand(i*7)*2-1)*h*0.9,0.5,'rgba(90,40,10,0.5)');},
  mid(c,S,P,A,w,h){for(const [y,col] of [[0.38,'#e8344a'],[0.62,'#5fe06a']])msBall(c,0,h*y,1.7,1.6,col,0,0.8);// a leg up on the others: an arm glued back with icing
    kL(c,[[w*0.72,-h*0.1],[w*0.95,h*0.2],[w*0.7,h*0.38]],1.6,'#fff8f0');kC(c,-w*0.78,-h*0.95,3.4,MS_INK);kC(c,-w*0.86,-h*1.02,3.2,'#b98a96');}}],
/* ---- food ---- */
yolk:[['Yumurta','blob','lazy','sphere skin light','2 round 1.1','smile 1',{pal:{b:'#ffb82a',a:'#fff8ec'}}],'#ffb82a #c87a1a #fff8ec 18 walk plop 1.2 1 spit slime',{split:1},{dim:[10,8.5],
  back(c,S,P,A,w,h){const L=[];for(let i=0;i<14;i++){const a=i/14*TAU,q=1.75+0.3*msSrand(i*5)+0.05*Math.sin(A.T*3+i);L.push([Math.cos(a)*w*q,h*0.35+Math.sin(a)*h*q*0.72]);}kS(c,L.map(q=>[q[0]*1.06,(q[1]-h*0.35)*1.08+h*0.35+0.6]),'#c88a4a',1.3);kS(c,L,'#fffaf0',1.1);for(let i=0;i<7;i++){const a=i*0.95;msBall(c,Math.cos(a)*w*1.5,h*0.35+Math.sin(a)*h*1.0,1+msSrand(i)*0.8,0.8,'#fffaf0',0,0.5);}},
  mid(c,S,P,A,w,h){kShine(c,-w*0.45,-h*0.62,2.6,1.2,-0.5);kIn(c,w*1.2,-h*0.3,0.5,()=>{kI(c,[[0,0],[0,-8]],1.2,'#d8e0ee');kS(c,[[-2.2,-8,1],[-2.2,-13,1],[2.2,-13,1],[2.2,-8,1],[0,-6.4]],'#d8e0ee',0.9);});}}],
chili:[['Biber','plant','aggressive','drop skin light','2 round 1','fangs 1',{pal:{b:'#f0321e',a:'#5ab83a'}}],'#f0321e #8a1408 #5ab83a 18 walk spring 1.3 1 flare fire',{dash:1},{dim:[10,13.5],
  body:(c,w,h)=>kP(c,[[-w*0.7,-h*0.8],[0,-h*0.98],[w*0.8,-h*0.78],[w*1.02,0],[w*0.66,h*0.7],[w*0.9,h*1.4,1],[-w*0.1,h*1.08],[-w*0.92,h*0.3]]),
  mid(c,S,P,A,w,h){kS(c,[[-w*0.8,-h*0.62,1],[-w*0.4,-h*0.98],[w*0.4,-h*1.02],[w*0.86,-h*0.62,1],[w*0.4,-h*0.72],[0,-h*0.5,1],[-w*0.36,-h*0.72]],P.a,1.1);kT(c,[[0,-h*0.95],[0.6,-h*1.3],[3.4,-h*1.5]],2.4,P.a);kShine(c,-w*0.6,-h*0.1,1,3.4,0.1);},
  front(c,S,P,A,w,h){const u=(A.T*0.8)%1;if(u<0.45)msTongueFlame(c,0,S.mouth.y+4,4,-9*Math.sin(u/0.45*Math.PI),A.T,0,['#ff5a1a','#ffb03a','#fff0a0']);}}],
pizzabat:[['Pizza Yarasa','beast','chaotic','angular skin light','2 round 1.1','fangs 1',{w:'bat 0.9',pal:{b:'#ffc84a',a:'#e8402a',mem:'#c8803a'}}],'#ffc84a #b8781a #e8402a 18 fly flutter 1.2 1 gust fire',{zig:1},{dim:[13,13],
  body:(c,w,h)=>kP(c,[[-w*1.05,-h*0.62],[0,-h*0.86],[w*1.05,-h*0.62],[w*0.4,h*0.6],[0,h*1.35,1],[-w*0.4,h*0.6]]),
  mid(c,S,P,A,w,h){kS(c,[[-w*1.18,-h*0.5],[-w*0.9,-h*0.95],[0,-h*1.14],[w*0.9,-h*0.95],[w*1.18,-h*0.5],[w*0.6,-h*0.66],[0,-h*0.8],[-w*0.6,-h*0.66]],'#c8803a',1.3);for(const [x,y,r] of [[-0.55,0.12,2.3],[0.5,0.3,2],[0.02,0.86,1.7]]){msBall(c,x*w,y*h,r,r*0.92,'#d8341e',0,0.8);kC(c,x*w+0.5,y*h+0.3,0.45,'#8a1a10');}for(const [x,l] of [[-0.3,4],[0.24,5.4]])kDrip(c,x*w,h*0.72,l+Math.sin(A.T*2+x*9),1.1,'#ffe08a');kIn(c,w*0.66,-h*0.42,0.5,()=>kS(c,[[-2,0],[0,-1.6],[2,0],[0,0.5]],'#5ab83a',0.6));}}],
cheese:[['Peynir','golem','sneaky','angular skin mid','2 round 1','buck 1.1',{l:'2 0.3',pal:{b:'#ffd23a',a:'#ff8a2a'}}],'#ffd23a #b8901a #ff8a2a 24 walk scuttle 1.1 1 bite slime',{summon:'yolk'},{dim:[14,11.5],
  body:(c,w,h)=>kP(c,[[-w*1.02,-h*0.42,1],[w*0.78,-h*1.05,1],[w*1.05,-h*0.3,1],[w*1.05,h*1.0,1],[-w*1.02,h*1.0,1]]),
  skin(c,S,P,A,w,h){c.fillStyle=msRgba(msHi(P.b),0.6);kP(c,[[-w*1.1,-h*0.42,1],[w*0.78,-h*1.1,1],[w*1.1,-h*0.3,1]]);c.fill();kL(c,[[-w,-h*0.4],[w*1.05,-h*0.3]],0.8,msSh(P.b));for(const [x,y,r] of [[-0.78,0.05,2.2],[0.82,0.18,2.6],[-0.62,0.72,2.6],[0.6,0.78,1.8],[0.5,-0.62,1.5],[-0.02,0.86,1.2]]){kC(c,x*w,y*h,r,msD(P.b,0.42),r*0.85);kC(c,x*w+0.4,y*h+0.5,r*0.78,msSh(P.b),r*0.6);}},
  mid(c,S,P,A,w,h){// a tail hangs out of one of the holes
    const s=Math.sin(A.T*4)*1.6;kI(c,[[w*0.82,h*0.2],[w*1.15,h*0.35+s*0.4],[w*1.2+s,h*0.8],[w*1.5+s,h*0.9]],0.9,'#ff9ab0');}}],
sushi:[['Suşi','sea','proud','long skin mid','2 round 1','stitched 0.9',{l:'2 0.3',a:'hand 0.8 0.8',pal:{b:'#fbf6ea',a:'#ff7a4a'}}],'#fbf6ea #b8a890 #ff7a4a 23 walk strut 1 1 stab bone',{armor:1},{dim:[12.5,11],
  body:(c,w,h)=>msRRect(c,-w,-h*0.55,w*2,h*1.6,5),
  skin(c,S,P,A,w,h){for(let i=0;i<46;i++){const x=(msSrand(i*3)*2-1)*w,y=-h*0.5+msSrand(i*7)*h*1.5;kC(c,x,y,1.3,'rgba(255,255,255,0.9)',0.7,msSrand(i)*3);kC(c,x+0.3,y+0.6,1.1,'rgba(120,100,120,0.25)',0.3,msSrand(i)*3);}},
  mid(c,S,P,A,w,h){kS(c,[[-w*1.2,-h*0.42],[-w*1.0,-h*1.0],[0,-h*1.22],[w*1.0,-h*1.0],[w*1.22,-h*0.42],[w*0.6,-h*0.5],[0,-h*0.62],[-w*0.6,-h*0.5]],P.a,1.4);for(let k=-3;k<=3;k++)kL(c,[[k*w*0.3-1.4,-h*(0.98-Math.abs(k)*0.05)],[k*w*0.31+0.6,-h*0.6]],1,'rgba(255,240,225,0.85)');kR(c,-w*1.04,h*0.52,w*2.08,h*0.34,0.8,'#24402e',1.2);kIn(c,-w*0.7,-h*1.1,-0.3,()=>msBall(c,0,0,2.4,1.8,'#a8d84a',0,0.8));// two swords, the kind that come in paper
    for(const s of [-1,1])kIn(c,w*1.0,-h*0.6,0.5+s*0.14,()=>kI(c,[[0,2],[0,-13]],1.2,'#e8c890'));},fit(S){for(const e of S.eyes.list)e[1]=-S.bh*0.06;S.mouth.y=S.bh*0.36;S.brows='angry';}}],
burger:[['Hamburger','beast','aggressive','sphere skin heavy','2 round 1','none 1',{a:'claw 1 1.3',l:'2 0.35',pal:{b:'#e8a04a',a:'#7ac83a'}}],'#e8a04a #9a5a1a #7ac83a 34 walk swagger 0.85 1.1 bite fire',{armor:1,dmg:2,spd:0.8},{dim:[16,13],
  body:(c,w,h)=>kP(c,kM([[0,h*0.42],[w*0.6,h*0.44],[w*1.0,h*0.5],[w*0.92,h*1.02],[0,h*1.06]])),
  mid(c,S,P,A,w,h){const o=2.2+Math.max(0,A.open-0.6)*7,up=-o;// the whole thing opens
    c.fillStyle='#3a0818';kP(c,kM([[0,-h*0.2+up*0.4],[w*0.9,-h*0.1],[w*0.9,h*0.5],[0,h*0.6]]));c.fill();
    kS(c,kM([[0,h*0.3],[w*0.9,h*0.26],[w*1.02,h*0.44],[w*0.86,h*0.62],[0,h*0.64]]),'#7a3a24',1.2);for(let k=-4;k<=4;k++)kS(c,[[k*w*0.21-1.7,h*0.36,1],[k*w*0.21,h*0.36-3.6-(k%2?1.2:0),1],[k*w*0.21+1.7,h*0.36,1]],'#fdf6e0',0.8);
    kS(c,[[-w*0.5,h*0.36],[-w*0.2,h*0.5],[w*0.3,h*0.5],[w*0.44,h*0.86+Math.sin(A.T*2)],[w*0.1,h*0.94+Math.sin(A.T*2)],[-w*0.28,h*0.7]],'#ff6a86',1.1);
    c.save();c.translate(0,up);const L=[];for(let k=0;k<=12;k++)L.push([(k/6-1)*w*1.12,-h*0.02+(k%2?2.2:-0.6)]);L.push([w*1.0,-h*0.35],[-w*1.0,-h*0.35]);kS(c,L,'#8ad84a',1.1);kS(c,kM([[0,-h*0.1],[w*1.0,-h*0.16],[w*0.62,h*0.2,1],[w*0.3,-h*0.02]]),'#ffd23a',1);for(let k=-4;k<=4;k++)kS(c,[[k*w*0.21-1.7,-h*0.12,1],[k*w*0.21,-h*0.12+3.8+(k%2?1.4:0),1],[k*w*0.21+1.7,-h*0.12,1]],'#fdf6e0',0.8);
    kS(c,kM([[0,-h*1.12],[w*0.72,-h*1.05],[w*1.08,-h*0.5],[w*1.02,-h*0.14],[0,-h*0.1]]),P.b,1.6);for(let i=0;i<13;i++)kIn(c,(msSrand(i*3)*2-1)*w*0.72,-h*(0.66+msSrand(i*7)*0.36),msSrand(i)*3,()=>{kC(c,0.2,0.3,1.3,msSh(P.b),0.8);kC(c,0,0,1.2,'#fff4d0',0.7);});kIn(c,w*0.2,-h*1.05,0.2,()=>{kI(c,[[0,2],[0,-9]],0.8,'#e8c890');msBall(c,0,-9,2.1,1.9,'#8aa83a',0,0.9);kC(c,0.4,-9,0.8,'#d8341e');});c.restore();},fit(S){for(const e of S.eyes.list){e[1]=-S.bh*0.56;e[0]*=1.1;}}}],
/* ---- the fair ---- */
popcorn:[['Patlamış Mısır','plant','chaotic','cloud skin light','2 round 1.2','grin 1',{pal:{b:'#fff2c8',a:'#ffb82a'}}],'#fff2c8 #c89a4a #ffb82a 16 walk spring 1.5 1.2 hurl rock',{swarm:1},{dim:[11.5,10.5],
  body:(c,w,h)=>kP(c,[[-w*0.9,h*0.2],[-w*1.2,-h*0.5],[-w*0.62,-h*0.7],[-w*0.4,-h*1.32],[w*0.2,-h*0.92],[w*0.75,-h*1.2],[w*0.92,-h*0.42],[w*1.32,h*0.12],[w*0.82,h*0.5],[w*0.6,h*1.08],[0,h*0.8],[-w*0.7,h*1.08]]),
  skin(c,S,P,A,w,h){for(const [x,y,r] of [[-0.8,-0.5,3],[0.6,-0.8,3],[0.95,0.2,2.6],[-0.55,0.8,3]])kC(c,x*w+0.8,y*h+1,r,'rgba(255,184,42,0.4)',r*0.7);},
  back(c,S,P,A,w,h){for(let k=0;k<3;k++){const u=(A.T*0.9+k/3)%1;c.save();c.globalAlpha*=1-u;msBall(c,(k-1)*w*(0.6+u),-h*(1+u*0.9)+u*u*12,1.6,1.4,'#fff2c8',u*6,0.7);c.restore();}},
  mid(c,S,P,A,w,h){kS(c,[[-3,h*0.72],[0,h*0.6],[3,h*0.74],[1.4,h*1.12],[-1.6,h*1.1]],'#d8902a',0.9);}}],
balloony:[['Balon','element','creepy','sphere skin light','2 round 1.1','grin 1.3',{pal:{b:'#ff3d5a',a:'#ffe14a'}}],'#ff3d5a #9a1a34 #ffe14a 19 fly float 0.9 1.2 blink bubble',{hide:0.5},{dim:[12,13.5],
  body:(c,w,h)=>kP(c,kM([[0,-h*1.08],[w*0.85,-h*0.98],[w*1.12,-h*0.1],[w*0.55,h*0.75],[0,h*1.02]])),
  back(c,S,P,A,w,h){const s=Math.sin(A.T*1.8)*2;kL(c,[[0,h],[s,h*1.35],[-s,h*1.7],[s*0.5,h*2.2]],1.6,MS_INK);kL(c,[[0,h],[s,h*1.35],[-s,h*1.7],[s*0.5,h*2.2]],0.7,'#fff4e0');// a small glove that did not let go
    kIn(c,s*0.5,h*2.2,s*0.1,()=>{msBall(c,0,1,2.2,2,'#fff8f0',0,0.9);for(let k=0;k<3;k++)msBall(c,-1.4+k*1.4,-0.6,0.8,1.2,'#fff8f0',0,0.6);kL(c,[[-2,3],[2,3]],1.4,'#5ac8ff');});},
  mid(c,S,P,A,w,h){kS(c,[[-2.4,h*1.12,1],[0,h*0.92,1],[2.4,h*1.12,1],[0,h*1.04]],P.b,0.9);c.save();c.globalAlpha*=0.85;kC(c,-w*0.52,-h*0.58,2,'#fff',3.6,0.45);kC(c,-w*0.72,-h*0.1,0.9,'#fff',1.6,0.2);c.restore();}}],
clown:[['Palyaço','undead','creepy','sphere skin mid','2 round 1.15','grin 1.5',{a:'hand 1 0.9 up',l:'2 0.4',pal:{b:'#fbf2ea',a:'#ff3d5a',hair:'#ff7a1a'}}],'#fbf2ea #b8a4b0 #ff3d5a 25 walk lurch 0.9 1 shake tear',{blink:1},{dim:[12.5,13],
  back(c,S,P,A,w,h){kH(c,()=>{for(const [x,y,r] of [[0.9,-0.62,4.6],[1.15,-0.2,4.4],[0.62,-0.95,3.8],[1.0,0.12,3.2]])msBall(c,x*w,y*h+Math.sin(A.T*4+x*5)*0.4,r,r,'#ff7a1a',0,1.3);});const L=[];for(let k=0;k<=14;k++)L.push([(k/7-1)*w*1.15,h*0.92+(k%2?3:-0.4)]);L.push([w*0.8,h*0.6],[-w*0.8,h*0.6]);kS(c,L,'#5ac8ff',1.2);},
  skin(c,S,P,A,w,h){kH(c,()=>{const [x,y,r]=[S.eyes.list[0][0]*-1,S.eyes.list[0][1],S.eyes.list[0][2]];c.fillStyle='rgba(60,120,255,0.75)';c.beginPath();c.moveTo(Math.abs(x)-r*0.9,y);c.lineTo(Math.abs(x),y-r*2.3);c.lineTo(Math.abs(x)+r*0.9,y);c.lineTo(Math.abs(x),y+r*2.2);c.fill();});c.strokeStyle='rgba(232,40,70,0.85)';c.lineWidth=2.6;c.beginPath();c.ellipse(0,S.mouth.y+1.2,S.mouth.w*1.08,5,0,0.05*Math.PI,0.95*Math.PI);c.stroke();},
  mid(c,S,P,A,w,h){kIn(c,w*0.3,-h*1.0,0.3,()=>{kS(c,[[-4,1,1],[4,1,1],[1,-10,1]],'#8a4ad8',1.1);for(const [x,y] of [[-1,-2],[1.4,-4.4]])kC(c,x,y,1,'#ffe14a');msBall(c,1,-10.4,1.9,1.9,'#ffe14a',0,0.8);});},
  front(c,S,P,A,w,h){const p=1+0.12*Math.max(0,Math.sin(A.T*3));msBall(c,0,S.mouth.y-3.4,3*p,2.8*p,'#ff2a4a',0,1.1);kShine(c,-1,S.mouth.y-4.6,0.9,0.5,-0.4);}}],
carousel:[['Atlıkarınca Atı','golem','chaotic','long metal heavy','2 round 1.15','buck 1.4',{ear:'pointy',l:'2 0.45',pal:{b:'#ffe8d8',a:'#ff5a8a'}}],'#ffe8d8 #c090a0 #ff5a8a 32 walk boing 0.7 1 butt coin',{dash:1,dmg:2},{dim:[11.5,15],
  body:(c,w,h)=>kP(c,kM([[0,-h*1.0],[w*0.8,-h*0.92],[w*0.72,-h*0.1],[w*0.98,h*0.5],[w*0.8,h*0.98],[0,h*1.03]])),
  back(c,S,P,A,w,h){// the pole goes all the way through; nobody talks about it
    kR(c,-1.5,-h*2.3,3,h*4.1,1.2,'#ffc83a',1.2);for(let k=0;k<9;k++)kL(c,[[-1.4,-h*2.2+k*6.4],[1.4,-h*2.2+k*6.4+2.4]],0.7,'#c8801a');msBall(c,0,-h*2.35,2.6,2.6,'#ff5a8a',0,1);kH(c,()=>{for(let k=0;k<4;k++)kS(c,[[w*0.5,-h*(0.9-k*0.34)],[w*1.25+Math.sin(A.T*4+k)*1.2,-h*(0.85-k*0.32)],[w*1.1,-h*(0.5-k*0.34)],[w*0.5,-h*(0.5-k*0.3)]],k%2?'#5ac8ff':'#8a4ad8',1.1);});},
  skin(c,S,P,A,w,h){c.fillStyle='rgba(255,160,190,0.7)';kP(c,kM([[0,h*0.12],[w*0.7,h*0.1],[w*0.9,h*0.8],[0,h*1.2]]));c.fill();},
  mid(c,S,P,A,w,h){kL(c,[[-w*0.8,-h*0.52],[0,-h*0.62],[w*0.8,-h*0.52]],2.2,'#e8344a');kL(c,[[-w*0.8,-h*0.52],[0,-h*0.62],[w*0.8,-h*0.52]],0.6,'#ffd23a');msGemB(c,0,-h*0.62,2,'#38e0d0');for(let k=-1;k<=1;k++)kIn(c,k*3,-h*0.98,k*0.35,()=>kS(c,[[-1.6,1,1],[-1.8,-5],[0,-9,1],[1.8,-5],[1.6,1,1]],['#ff5a8a','#ffe14a','#5ac8ff'][k+1],0.9));kH(c,()=>msBall(c,w*0.24,h*0.24,0.9,1.3,'#8a3a5a',0.3,0.5));},fit(S){S.eyes.list.forEach(e=>{e[1]=-S.bh*0.28;});S.mouth.y=S.bh*0.46;}}],
/* ---- flesh ---- */
molar:[['Azı Dişi','undead','cheerful','angular bone light','2 round 1.1','grin 1',{pal:{b:'#fdf6e4',a:'#ff8a9a'}}],'#fdf6e4 #c8b898 #ff8a9a 17 walk skip 1.3 1 butt bone',{},{dim:[11.5,12],
  body:(c,w,h)=>kP(c,kM([[0,-h*0.78],[w*0.5,-h*1.08],[w*1.05,-h*0.85],[w*1.0,-h*0.1],[w*0.85,h*0.5],[w*0.62,h*1.35],[w*0.28,h*0.7],[0,h*0.52]])),
  skin(c,S,P,A,w,h){kC(c,w*0.6,-h*0.72,3.2,'#5a3424',2.2,0.3);kC(c,w*0.64,-h*0.7,2,'#2a1410',1.2,0.3);},
  mid(c,S,P,A,w,h){// it hurts too
    const s=Math.sin(A.T*9);kI(c,[[w*0.3,h*0.78],[w*0.42+s*0.6,h*1.15],[w*0.2,h*1.5]],0.7,'#ff5a6a');kIn(c,w*0.62,-h*0.92,Math.sin(A.T*5)*0.12,()=>{kS(c,[[-1.4,0],[-1.6,-4],[0.4,-5.6],[1.8,-3.6],[1.4,0]],'#8ad84a',0.8);kC(c,-0.4,-3.8,0.5,MS_INK);kC(c,0.9,-3.6,0.5,MS_INK);});}}],
heartling:[['Kalp','blob','chaotic','sphere skin light','2 round 1.1','chomp 0.9',{pal:{b:'#e8304a',a:'#5a7ae8'}}],'#e8304a #7a1020 #5a7ae8 18 walk boing 1.6 1 squirt slime',{spd:1.2},{dim:[12,12],
  body:(c,w,h,t)=>{const b=(t*1.6)%1,p=1+0.07*Math.exp(-((b-0.1)**2)*200)+0.05*Math.exp(-((b-0.3)**2)*200);kP(c,[[0,-h*0.7,1],[w*0.35*p,-h*1.12*p],[w*1.1*p,-h*0.92*p],[w*1.08*p,h*0.1],[w*0.5,h*0.8],[0,h*1.12],[-w*0.62,h*0.72],[-w*1.1*p,h*0.05],[-w*1.02*p,-h*0.86*p],[-w*0.35*p,-h*1.0*p]]);},
  back(c,S,P,A,w,h){kT(c,[[-1,-h*0.6],[-1.6,-h*1.35],[-6,-h*1.5]],4,'#e86a7a');kT(c,[[2.4,-h*0.6],[3.4,-h*1.6],[7.4,-h*1.55]],3.4,'#5a7ae8');kC(c,-6.4,-h*1.5,1.5,'#5a0a1a',2,0);kC(c,7.8,-h*1.55,1.2,'#1a1a5a',1.6,0);const u=(A.T*1.6)%1;if(u<0.5)for(let k=0;k<3;k++)msBall(c,-8-u*9-k*2,-h*1.5+(k-1)*2+u*u*14,1.1,1.1,'#ff3a5a',0,0.6);},
  skin(c,S,P,A,w,h){for(const L of [[[-w*0.9,-h*0.3],[-w*0.6,h*0.1],[-w*0.7,h*0.5]],[[w*0.9,-h*0.4],[w*0.66,h*0.1],[w*0.3,h*0.7]],[[w*0.66,h*0.1],[w*0.9,h*0.3]],[[-w*0.62,h*0.12],[-w*0.3,h*0.7]]]){kL(c,L,1.3,'rgba(90,122,232,0.8)');}},mid(c,S,P,A,w,h){kPlaster(c,-w*0.62,-h*0.74,-0.5,0.8);}}],
brainy:[['Beyin','undead','creepy','cloud skin mid','2 round 1.05','smile 0.9',{tn:'5 0.9 0.6',pal:{b:'#ffa8bc',a:'#7ae0b0'}}],'#ffa8bc #b85a78 #7ae0b0 24 fly haunt 1 1 gaze laser',{hover:1,mask:1},{dim:[14,11.5],
  body:(c,w,h)=>{c.beginPath();const n=12;for(let i=0;i<n;i++){const a=i/n*TAU-1.57,b=(i+1)/n*TAU-1.57,m=(a+b)/2;if(!i)c.moveTo(Math.cos(a)*w,Math.sin(a)*h);c.quadraticCurveTo(Math.cos(m)*w*1.22,Math.sin(m)*h*1.24,Math.cos(b)*w,Math.sin(b)*h);}c.closePath();},
  skin(c,S,P,A,w,h){const g=(L)=>{kL(c,L.map(q=>[q[0]*w,q[1]*h]),1.5,msSh(P.b));kL(c,L.map(q=>[q[0]*w-0.4,q[1]*h-0.6]),0.6,msHi(P.b));};g([[0,-1.2],[0.06,-0.9],[-0.05,-0.6],[0,-0.5]]);for(const s of [-1,1]){g([[s*0.2,-0.9],[s*0.5,-1.0],[s*0.6,-0.7],[s*0.35,-0.62]]);g([[s*1.05,-0.5],[s*0.75,-0.55],[s*0.72,-0.2],[s*0.98,-0.1]]);g([[s*0.95,0.3],[s*0.66,0.2],[s*0.5,0.5],[s*0.8,0.65]]);g([[s*0.15,0.95],[s*0.4,0.75],[s*0.25,0.6]]);}},
  mid(c,S,P,A,w,h){// thinking hurts: a fork has been left in
    kIn(c,w*0.5,-h*0.85,0.45,()=>{kI(c,[[0,2],[0,-10]],1.3,'#c8d0e0');kR(c,-1.4,-16,2.8,6.5,1.2,'#8a4ad8',0.9);});const p=Math.floor(A.T*5)%4;c.save();c.globalCompositeOperation='lighter';msFlareB(c,(p-1.5)*w*0.5,-h*0.4+(p%2)*6,5,'#8affe0',0.7);c.restore();}}],
licker:[['Bukalemun','beast','sneaky','sphere skin mid','2 round 1','none 1',{pal:{b:'#4fc06a',a:'#ff6a92'}}],'#4fc06a #1c5a48 #ff6a92 25 walk prowl 1 1 snap slime',{dash:1},{dim:[14,11.5],
  // a chameleon that wants to look like the wall and keeps coming out as a test card
  body:(c)=>{c.beginPath();c.ellipse(1,-2,8,6,0,0,TAU);},
  front(c,S,P,A,w,h){const t=A.T,B=P.b,dk=msD(B,0.26),lt=msMix(B,'#f4ffc0',0.6),bite=Math.min(1,Math.max(0,A.open-0.74)*1.3),s=A.legPh||0,br=Math.sin(t*2.2)*0.25;
    const leg=(x0,y0,x1,ph,col,k)=>{const q=s+ph,up=Math.max(0,Math.sin(q))*2.6,fx=x1+Math.cos(q)*2.3,fy=11.2-up;kT(c,[[x0,y0],[(x0+fx)/2+k*2.7,(y0+fy)/2-0.6],[fx,fy-1]],3.3,col);
      kIn(c,fx,fy,-up*0.08,()=>{kS(c,[[1,-2.4],[3.6,-1.2],[4.2,1],[2.4,1.7],[0.3,0.5],[-2,1.8],[-4.6,1.2],[-3.8,-1.2],[-1.4,-2.4]],col,1.05);for(const [x,y] of [[-4.3,1.1],[-2.6,1.6],[2.6,1.5],[4.1,0.9]])kL(c,[[x,y-0.2],[x-0.5,y+0.6]],0.9,'#fff4d0');});};
    // the tail, wound up like a watch spring
    {const L=[];for(let i=0;i<=34;i++){const u=i/34,an=-1.75+u*TAU*1.42+Math.sin(t*1.7)*0.05*u,r=7.4-6*u;L.push([15.4+Math.cos(an)*r,3.4+Math.sin(an)*r*0.96]);}L.unshift([7,-3.4],[10.6,-4]);kwTube(c,L,2.5,0.5,B,dk,lt,13,t,-1,null,1);}
    leg(6.4,2.6,10.4,2.6,dk,1);leg(-4.4,2,-2.6,5.7,dk,-1);
    // the far eye looks somewhere else, on principle
    msBall(c,-11.6,-9.4+br*0.4,3.5,3.4,dk,0,1.2);kC(c,-12.4+Math.sin(t*1.3)*0.7,-10.2,1.8,'#fff8e0');kC(c,-12.8+Math.sin(t*1.3)*1,-10.4,0.8,MS_INK);
    // crest and body
    for(let k=0;k<8;k++){const u=k/7,x=-3+u*14.6,yy=-7.6-Math.sin(Math.PI*(0.12+u*0.72))*4.4+u*4;kIn(c,x,yy-br,-0.35+u*1.25,()=>kS(c,[[-1.6,2,1],[-0.2,-2.7+u,1],[1.6,2,1]],'#ffc84a',0.8));}
    kS(c,[[-8,-4],[-3,-9.4-br],[3,-11.4-br],[8.6,-9.6],[12.2,-5],[12.4,-0.6],[9.4,4],[3,6.6],[-3.4,6],[-8,2.6]],B,1.45,{inner:()=>{
      ['#ffe14a','#3ad8e0','#ff5ab4','#5a6af0'].forEach((cl,k)=>{const x=-3.2+k*3.9;c.fillStyle=msRgba(cl,0.88);kP(c,[[x-0.7,-13],[x+1.5,-13],[x+2.3,-4],[x+1.1,3.4+k*0.2,1],[x-0.4,-4]]);c.fill();});
      c.fillStyle=msRgba(lt,0.9);kP(c,[[-9,3],[-2,4.6],[4,4.8],[10.6,1.6],[10,9],[-9,9]]);c.fill();for(let k=0;k<4;k++)kL(c,[[-4+k*3.2,4.9],[-4.2+k*3.2,7]],0.5,msRgba(dk,0.6));
      for(let k=0;k<14;k++)kC(c,-5+msSrand(k*3)*16,-8+msSrand(k*7)*10,0.3+msSrand(k)*0.35,msRgba(dk,0.55));c.fillStyle='rgba(255,255,255,0.4)';kP(c,[[-4,-8.6],[2,-10.6],[6.6,-9.4],[1.6,-9.4]]);c.fill();}});
    leg(8,2.4,7,0,B,1);leg(-5,2.6,-6.6,3.1,B,-1);
    // the head, on its own slow nod
    kIn(c,0,br*0.6,Math.sin(t*1.5)*0.03-bite*0.07,()=>{
      c.fillStyle='#4a0a2c';kP(c,[[-17.4,-1.4],[-3,-3],[-2.6,1],[-8,3.4+bite*3],[-16,2+bite*4]]);c.fill();c.lineWidth=1.2;c.strokeStyle=MS_INK;c.stroke();
      const tg=bite>0.02?[[-6,0.6],[-14,0.8+bite],[-20-bite*8,0.6],[-20.5-bite*15,0.2]]:[[-6,0.4],[-14,0.7],[-19.4,1.9],[-21.4,5],[-19.8+Math.sin(t*2.6)*0.5,7.8]],tip=tg[tg.length-1];
      kT(c,tg,2.3,'#ff6a92');kIn(c,tip[0],tip[1],bite>0.02?0:Math.sin(t*2.6)*0.12,()=>{msBall(c,0,0,2.7,2.3,'#ff6a92',0,1.1);
        // it caught something in March, and neither of them can let go
        for(const q of [-1,1]){c.save();c.globalAlpha*=0.85;kIn(c,q*0.9,1.6,q*(0.9+Math.sin(t*37)*0.25),()=>{c.beginPath();c.ellipse(0,1.9,1,2.3,0,0,TAU);c.fillStyle='#d8f4ff';c.fill();c.lineWidth=0.5;c.strokeStyle=MS_INK;c.stroke();});c.restore();}msBall(c,0,1.6,1.7,1.4,'#4a4468',0,0.8);});
      kIn(c,-3.4,-0.8,-bite*0.42,()=>kS(c,[[3.6,-1.4],[-0.6,0.9],[-6,1.8],[-12.6,1.7],[-13.6,3],[-9,4.7],[-2,4.6],[3.4,2.2]],msMix(B,'#f4ffc0',0.3),1.3,{inner:()=>{for(let k=0;k<4;k++)kC(c,-9+k*3,3.7,0.45,msRgba(dk,0.6));}}));
      for(let k=0;k<6;k++)kS(c,[[-15.8+k*2.1,-0.8,1],[-14.3+k*2.1,-0.9,1],[-15+k*2.1,1.1+(k%2)*0.5,1]],'#fffbe4',0.55);
      kS(c,[[-18.2,-2.2],[-17.4,-4.4],[-13.4,-6.8],[-9.4,-10],[-4,-14],[2.6,-18,1],[3.6,-11],[2.2,-4.6],[-1.6,-1.6],[-6.6,0],[-12.6,0.1],[-17.6,-0.4]],B,1.45,{inner:()=>{c.fillStyle='rgba(255,225,74,0.88)';kP(c,[[-5,-14.6],[4,-20],[1,-13],[-3.4,-11]]);c.fill();c.fillStyle=msRgba('#3ad8e0',0.85);kP(c,[[-3,-10.6],[1.4,-13],[4,-13],[3.4,-6],[0.6,-6]]);c.fill();for(const [x,yy] of [[-14.6,-3.6],[-13,-1.8],[-10.6,-1.2],[-15.8,-1.8],[-1.4,-4.2],[0.4,-5]])kC(c,x,yy,0.42,msRgba(dk,0.65));kL(c,[[-17,-4],[-13,-6],[-9.4,-9.2],[-3.6,-13.2]],0.7,'rgba(255,255,255,0.6)');}});
      kL(c,[[-2.2,-1.6],[-0.4,-3.2],[-0.2,-4.4]],0.9,MS_INK);kC(c,-16.6,-3.2,0.45,MS_INK,0.6);
      // the near eye: a turret of skin with a small hole in it
      const lx=Math.sin(t*0.9)*0.9-0.6,ly=Math.cos(t*1.3)*0.7;msBall(c,-7.6,-6,4.9,4.7,msMix(B,'#ffc84a',0.35),0,1.3);c.lineWidth=0.55;c.strokeStyle=msRgba(dk,0.7);c.beginPath();c.ellipse(-7.6+lx*0.25,-6+ly*0.25,4,3.8,0,0,TAU);c.stroke();
      msBall(c,-7.6+lx*0.5,-6+ly*0.5,3.2,3.1,'#ffc84a',0,0.9);kC(c,-7.6+lx*0.8,-6+ly*0.8,2.2,'#fff8e0');kC(c,-7.6+lx*1.25,-6+ly*1.25,1.15,MS_INK);kC(c,-8+lx*1.25,-6.4+ly*1.25,0.4,'#ffffff');
      kIn(c,0.9,-12.6,0.5,()=>{kR(c,-2.3,-0.9,4.6,1.8,0.8,'#ffd8b0',0.7);kR(c,-0.7,-0.8,1.4,1.6,0.2,'#f0b890',0.1);});});},
  fit(S){S.eyes.list=[];}}],
/* ---- toys ---- */
topsy:[['Topaç','golem','chaotic','sphere wood light','2 round 1.1','grin 1',{pal:{b:'#ff5a5a',a:'#5ac8ff'}}],'#ff5a5a #a02a34 #5ac8ff 17 walk twirl 1.4 0.6 spin key',{zig:1},{dim:[13,12],
  body:(c,w,h)=>kP(c,kM([[0,-h*0.8],[w*0.8,-h*0.75],[w*1.08,-h*0.2],[w*0.6,h*0.6],[w*0.14,h*1.25,1],[0,h*1.4,1]])),
  skin(c,S,P,A,w,h){const u=(A.T*1.5)%1;for(let k=-1;k<4;k++){c.fillStyle=['#ffe14a','#5ac8ff','#fff6ea'][(k+3)%3];const x=(k+u-1.4)*w*0.95;kP(c,[[x,-h],[x+w*0.42,-h],[x+w*0.5,h*0.1],[x*0.4+w*0.2,h*1.4],[x*0.4,h*1.4],[x+0.6,h*0.1]]);c.globalAlpha=0.75;c.fill();c.globalAlpha=1;}},
  back(c,S,P,A,w,h){kT(c,[[0,-h*0.7],[0,-h*1.35]],2.2,'#ffc83a');msBall(c,0,-h*1.45,2.6,2.4,'#5ac8ff',0,1);c.save();c.globalAlpha*=0.5;for(const s of [-1,1])kL(c,[[s*w*1.25,-h*0.5],[s*w*1.5,0],[s*w*1.2,h*0.4]],1,'#fff');c.restore();}}],
ragdoll:[['Bez Bebek','undead','shy','sphere cloth light','2 round 1','stitched 1.2',{a:'hand 1 0.7',l:'2 0.5',pal:{b:'#fbdcc0',a:'#e8508a'}}],'#fbdcc0 #b88a70 #e8508a 19 walk lurch 1.1 1.2 shake key',{hide:0.5},{dim:[11.5,11.5],
  back(c,S,P,A,w,h){kS(c,kM([[0,h*0.3],[w*0.7,h*0.5],[w*1.2,h*1.35],[w*0.6,h*1.45],[0,h*1.4]]),'#5a9ae8',1.3);for(const [x,y] of [[-0.6,1.1],[0.2,1.2],[0.7,1.05]])kC(c,x*w,y*h,1,'#fff6ea');kH(c,()=>{for(let k=0;k<5;k++)kT(c,[[w*(0.3+k*0.14),-h*0.9],[w*(1.0+k*0.07),-h*0.55+k],[w*(1.08+k*0.06)+Math.sin(A.T*3+k)*0.8,h*(0.3+k*0.06)]],2.4,'#e8502a');});},
  mid(c,S,P,A,w,h){for(let k=-3;k<=3;k++)kT(c,[[k*w*0.1,-h*1.02],[k*w*0.26,-h*0.8],[k*w*0.29,-h*0.62]],2.2,'#e8502a');kH(c,()=>kS(c,[[0.4,-h*1.02],[6,-h*1.4],[6.4,-h*0.85]],'#e8508a',1));msBall(c,0,-h*1.04,1.6,1.6,'#ff8ab8',0,0.8);
    const [x,y,r]=S.eyes.list[S.eyes.list.length-1];kC(c,x,y,r*1.2,'#fbdcc0');kH(c,()=>kC(c,w*0.58,h*0.24,2.2,'rgba(232,80,110,0.55)',1.8));},
  front(c,S,P,A,w,h){const [x,y,r]=S.eyes.list[S.eyes.list.length-1];msBall(c,x,y,r*1.12,r*1.12,'#2a5ab8',0,1);for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])kC(c,x+a*r*0.3,y+b*r*0.3,r*0.17,MS_INK);const s=Math.sin(A.T*2.4)*0.6;kL(c,[[x,y+r],[x+s,y+r*2.4],[x+s*2,y+r*3]],0.6,'#f4f0ff');}}],
tinbot:[['Kurmalı Robot','golem','proud','angular metal mid','2 round 1.1','chomp 0.9',{a:'pincer 0.8 0.9',l:'2 0.4',pal:{b:'#6ac0c8',a:'#ff8a3a'}}],'#6ac0c8 #2e6a74 #ff8a3a 24 walk march 1 1 hurl key',{armor:1},{dim:[12.5,13],
  body:(c,w,h)=>msRRect(c,-w,-h*0.98,w*2,h*1.96,3),
  back(c,S,P,A,w,h){kIn(c,w*1.05,h*0.1,A.T*1.6,()=>{});const s=Math.cos(A.T*2.4);c.save();c.translate(w*1.18,h*0.05);c.scale(1,Math.max(0.2,Math.abs(s)));kS(c,[[-2,-1.4,1],[3,-1.4],[4,-6],[9.5,-5],[8,0],[9.5,5],[4,6],[3,1.4],[-2,1.4,1]],'#ffc83a',1.2);kC(c,6.6,-3,1.1,MS_INK);kC(c,6.6,3,1.1,MS_INK);c.restore();},
  skin(c,S,P,A,w,h){c.fillStyle='rgba(20,30,50,0.16)';c.fillRect(-w,h*0.52,w*2,h);for(let i=0;i<5;i++)kC(c,(msSrand(i*3)*2-1)*w*0.9,h*(0.5+msSrand(i*5)*0.45),1+msSrand(i)*1.4,'rgba(168,84,30,0.6)',0.9);},
  mid(c,S,P,A,w,h){kH(c,()=>{for(const y of [-0.82,0.8])kBolt(c,w*0.82,h*y,1);});kT(c,[[0,-h*0.95],[Math.sin(A.T*6)*0.8,-h*1.35]],1.3,'#c8d0e0');const on=Math.sin(A.T*7)>0;msBall(c,Math.sin(A.T*6)*0.8,-h*1.42,2.1,2.1,on?'#ff3a4a':'#8a2a34',0,0.9);if(on)msFlareB(c,0,-h*1.42,7,'#ff3a4a',0.5);kR(c,-w*0.42,h*0.62,w*0.84,h*0.24,0.8,'#2a2a44',0.8);for(let k=0;k<3;k++)kC(c,(k-1)*w*0.24,h*0.74,1,['#ff5a5a','#ffe14a','#5fe06a'][k]);}}],
jackbox:[['Kutudan Çıkan','demon','chaotic','sphere skin mid','2 round 1.2','grin 1.6',{pal:{b:'#fbeee0',a:'#8a4ad8'}}],'#fbeee0 #b8a098 #8a4ad8 25 walk boing 0.8 1.1 roar tear',{dash:1,hide:0.4},{dim:[10.5,10],
  back(c,S,P,A,w,h){const s=Math.sin(A.T*3)*1.6,L=[];for(let i=0;i<=36;i++){const u=i/36;L.push([Math.sin(u*4*TAU)*4.6+s*(1-u),h*0.6+u*h*1.0]);}kI(c,L,1.7,'#c8d0e0');kR(c,-w*1.12,h*1.35,w*2.24,h*1.25,1.4,'#ff5a5a',1.6);for(const x of [-0.55,0.55])kS(c,[[x*w,h*1.5,1],[x*w+3.2,h*1.98,1],[x*w,h*2.46,1],[x*w-3.2,h*1.98,1]],'#ffe14a',0.9);kS(c,[[-w*1.12,h*1.35,1],[-w*2.0,h*1.0,1],[-w*2.05,h*0.8,1],[-w*1.0,h*1.18,1]],'#ff7a6a',1.2);kIn(c,w*1.12,h*2.0,A.T*2,()=>{kI(c,[[0,0],[4,0]],1.2,'#ffc83a');msBall(c,4.6,0,1.5,1.5,'#5ac8ff',0,0.8);});
    kH(c,()=>{const q=Math.sin(A.T*3+1)*1.4;kS(c,[[w*0.1,-h*0.7,1],[w*0.6,-h*1.7],[w*1.6,-h*1.6],[w*1.55+q,-h*0.7],[w*1.2,-h*1.05],[w*0.8,-h*0.4,1]],'#8a4ad8',1.3);msBall(c,w*1.55+q,-h*0.62,2,2,'#ffe14a',0,0.9);});},
  skin(c,S,P,A,w,h){kH(c,()=>{kC(c,w*0.66,h*0.22,2.6,'rgba(255,90,120,0.5)',2.2);});},front(c,S,P,A,w,h){msBall(c,0,S.mouth.y-2.8,1.9,1.8,'#ff3a4a',0,0.9);},fit(S){S.mouth.w=S.bw*0.72;}}],
nutcrack:[['Fındıkkıran','golem','aggressive','angular wood heavy','2 round 1','none 1',{a:'hand 1 1.1',l:'2 0.5',pal:{b:'#f0b48a',a:'#e8344a'}}],'#f0b48a #a86a44 #e8344a 33 walk march 0.85 1.2 bite key',{armor:1,dmg:2,spd:0.85},{dim:[11.5,15],
  body:(c,w,h)=>msRRect(c,-w,-h*0.75,w*2,h*1.75,2.2),
  skin(c,S,P,A,w,h){c.fillStyle='#e8344a';c.fillRect(-w,h*0.42,w*2,h);c.fillStyle='#fff6ea';c.fillRect(-w*0.16,h*0.42,w*0.32,h);},
  mid(c,S,P,A,w,h){const j=Math.max(0,A.open-0.5)*7;// the jaw is a lever, the nuts were a rumour
    c.fillStyle='#2a0414';c.fillRect(-w*0.6,h*0.06,w*1.2,5+j);for(let k=0;k<6;k++)kR(c,-w*0.55+k*w*0.185,h*0.05,w*0.17,3.2,0.4,'#fdf6e4',0.6);kR(c,-w*0.6,h*0.1+3+j,w*1.2,5,1,'#f0b48a',1.1);for(let k=0;k<6;k++)kR(c,-w*0.52+k*w*0.175,h*0.1+1+j,w*0.16,2.8,0.4,'#fdf6e4',0.6);kS(c,kM([[0,h*0.42+j],[w*0.6,h*0.4+j],[w*0.7,h*0.7+j],[w*0.34,h*0.98+j],[0,h*0.8+j]]),'#fbf8f0',1.1);
    kH(c,()=>kS(c,[[0,-h*0.02],[w*0.4,-h*0.08],[w*0.95,h*0.02],[w*0.5,h*0.14],[0,h*0.1]],'#fbf8f0',0.9));kR(c,-w*1.0,-h*1.5,w*2,h*0.86,1.6,'#2a2a4a',1.5);kR(c,-w*1.12,-h*0.76,w*2.24,3,1.2,'#e8344a',1.2);kL(c,[[-w*0.9,-h*1.36],[w*0.9,-h*1.36]],1.1,'#ffc83a');msGemB(c,0,-h*1.08,2.4,'#ff5a6a');kS(c,[[-1.6,-h*1.48,1],[-3.4,-h*1.85],[0,-h*2.1],[3.4,-h*1.85],[1.6,-h*1.48,1]],'#ff7a8a',1.1);kH(c,()=>{for(const y of [0.55,0.75])kC(c,w*0.6,h*y,1.1,'#ffc83a');kS(c,[[w*0.7,h*0.42],[w*1.4,h*0.4],[w*1.3,h*0.62],[w*0.75,h*0.6]],'#ffc83a',0.9);});},fit(S){S.eyes.list.forEach(e=>{e[1]=-S.bh*0.36;});S.brows='angry';}}],
/* ---- the bathroom ---- */
rubberduck:[['Lastik Ördek','bird','creepy','sphere skin light','2 round 1.25','beak 1.15',{pal:{b:'#ffd23a',a:'#ff7a2a',beak:'#ff7a2a'}}],'#ffd23a #c8901a #ff7a2a 18 walk waddle 1.3 1.1 peck bubble',{},{dim:[11.5,11],
  back(c,S,P,A,w,h){kS(c,[[-w*1.35,h*0.6],[-w*0.9,h*0.25],[w*0.6,h*0.3],[w*1.3,h*0.1],[w*1.9,-h*0.3,1],[w*1.7,h*0.8],[w*0.9,h*1.35],[-w*0.8,h*1.35]],P.b,1.6);kS(c,[[w*0.5,h*0.6],[w*1.2,h*0.4],[w*1.5,h*0.62],[w*0.9,h*1.02]],msD(P.b,0.1),1.1);},
  mid(c,S,P,A,w,h){for(let k=0;k<3;k++)kIn(c,(k-1)*1.6,-h*0.95,(k-1)*0.5,()=>kS(c,[[-1.2,1,1],[-1.2,-3],[0.6,-5,1],[1.2,1,1]],P.b,0.9));kShine(c,-w*0.5,-h*0.62,2.2,1.1,-0.5);kL(c,[[w*0.56,-h*0.86],[w*0.74,-h*0.6],[w*0.66,-h*0.4]],0.6,msSh(P.b));},
  front(c,S,P,A,w,h){const u=(A.T*0.6)%1;c.save();c.globalAlpha*=1-u;c.lineWidth=0.7;c.strokeStyle='#e8f8ff';c.beginPath();c.arc(w*0.9,-h*0.4-u*12,1.6+u,0,TAU);c.stroke();c.restore();}}],
soapbar:[['Sabun','blob','sneaky','angular slime light','2 round 1','smile 1.1',{pal:{b:'#ff9ac8',a:'#ffffff'}}],'#ff9ac8 #c05a90 #ffffff 18 walk slide 1.4 1 spit bubble',{spd:1.3},{dim:[14,9.5],
  body:(c,w,h)=>msRRect(c,-w,-h*0.86,w*2,h*1.8,5),
  back(c,S,P,A,w,h){for(let i=0;i<9;i++){const x=(i/8*2-1)*w*1.1;msBall(c,x,h*0.95+Math.sin(A.T*2+i)*0.5,2.6+msSrand(i)*1.6,2.4,'#f4fbff',0,0.9);}},
  mid(c,S,P,A,w,h){for(const [x,y,r] of [[-0.8,-0.86,3],[-0.5,-1.02,2.3],[-0.98,-0.55,1.8]])msBall(c,x*w,y*h,r,r,'#f4fbff',0,0.8);// a hair. there is always a hair
    kL(c,[[w*0.2,h*0.72],[w*0.5,h*0.3],[w*0.86,h*0.6],[w*0.7,-h*0.1],[w*1.05,-h*0.5]],0.55,MS_INK);const u=(A.T*0.5)%1;c.save();c.globalAlpha*=0.8*(1-u);msBall(c,w*0.6,-h*(1+u*1.2),1.4+u*1.4,1.4+u*1.4,'#d8f4ff',0,0.6);c.restore();}}],
brushy:[['Diş Fırçası','golem','aggressive','long skin light','2 round 1','grin 1.1',{pal:{b:'#4ac0e8',a:'#fff'}}],'#4ac0e8 #1a6a94 #ffffff 18 walk spring 1.2 1 stab bubble',{dash:1},{dim:[8.5,14],
  body:(c,w,h)=>kP(c,kM([[0,-h*0.72],[w*0.95,-h*0.7],[w*1.05,-h*0.1],[w*0.9,h*0.3],[w*0.5,h*0.62],[w*0.62,h*1.2],[0,h*1.3]])),
  back(c,S,P,A,w,h){for(let k=0;k<6;k++){const x=-w*0.82+k*w*0.33,b=k===4?0.5:0;kIn(c,x,-h*0.62,b+Math.sin(A.T*6+k)*0.05,()=>kR(c,-1.4,-8,2.8,9,0.9,k%2?'#ff7ab0':'#fbfdff',1));}const s=Math.sin(A.T*3)*0.5;kS(c,[[-w*0.9,-h*1.18],[-w*0.5,-h*1.4],[w*0.2,-h*1.3],[w*0.7,-h*1.48+s],[w*0.95,-h*1.2],[w*0.2,-h*1.1]],'#8affd8',1);},
  skin(c,S,P,A,w,h){c.fillStyle='rgba(255,255,255,0.5)';c.fillRect(-w*0.2,h*0.34,w*0.4,h);},mid(c,S,P,A,w,h){for(const y of [0.7,0.86,1.02])kL(c,[[-w*0.4,h*y],[w*0.4,h*y]],1,msSh(P.b));}}],
plunger:[['Pompa','golem','lazy','dome skin mid','2 round 1.05','lamprey 1.1',{l:'2 0.3',pal:{b:'#d8402a',a:'#e8b070'}}],'#d8402a #7a1a10 #e8b070 24 walk plop 0.9 1.1 snap bubble',{dmg:2},{dim:[14,11.5],
  body:(c,w,h)=>kP(c,kM([[0,-h*0.8],[w*0.4,-h*0.78],[w*0.85,-h*0.2],[w*1.06,h*0.5],[w*1.1,h*0.95],[0,h*1.02]])),
  back(c,S,P,A,w,h){kR(c,-1.8,-h*2.5,3.6,h*1.9,1.4,P.a,1.3);msBall(c,0,-h*2.52,2.6,2.4,P.a,0,1);// it kept the last thing it pulled out
    kI(c,[[1.4,-h*1.9],[7,-h*1.85],[8,-h*1.3],[6.4,-h*1.1]],0.8,'#8a5a3a');msBall(c,6.4,-h*1.0,2.6,2.2,'#7a5a3a',0,0.9);kC(c,5.8,-h*1.02,0.7,'#fff');kC(c,7,-h*1.02,0.7,'#fff');},
  mid(c,S,P,A,w,h){kR(c,-w*0.36,-h*0.95,w*0.72,4,1.4,msD(P.b,0.15),1.2);kS(c,kM([[0,h*0.74],[w*1.0,h*0.7],[w*1.2,h*0.86],[w*1.1,h*1.1],[0,h*1.14]]),msD(P.b,0.08),1.2);}}],
tubby:[['Küvet','golem','lazy','angular skin heavy','2 round 1','tusks 1.2',{l:'4 0.35',pal:{b:'#f4faff',a:'#ffc83a'}}],'#f4faff #a0b4c8 #ffc83a 34 walk stomp 0.8 1 squirt bubble',{armor:1,summon:'rubberduck',spd:0.75},{dim:[17,11.5],
  body:(c,w,h)=>kP(c,kM([[0,-h*0.42,1],[w*1.04,-h*0.42,1],[w*0.98,h*0.4],[w*0.62,h*1.02],[0,h*1.04]])),
  back(c,S,P,A,w,h){// somebody is still in there. since march
    kS(c,[[-w*0.62,-h*0.4],[-w*0.62,-h*1.3],[-w*0.2,-h*1.5],[w*0.16,-h*1.28],[w*0.16,-h*0.4]],'#a8c8a0',1.3);kC(c,-w*0.38,-h*1.02,1.5,'#fff');kC(c,-w*0.08,-h*1.02,1.5,'#fff');kC(c,-w*0.36,-h*1.0,0.6,MS_INK);kC(c,-w*0.1,-h*1.0,0.6,MS_INK);kR(c,-w*0.66,-h*1.62,w*0.86,3.4,1.6,'#ff7ab0',1);
    for(let i=0;i<10;i++)msBall(c,(i/9*2-1)*w*0.95,-h*(0.5+0.12*Math.sin(A.T*2+i))-(i%3),3+msSrand(i)*2,3+msSrand(i)*1.4,'#ffffff',0,1);kI(c,[[w*0.8,-h*0.4],[w*0.8,-h*1.35],[w*0.42,-h*1.35],[w*0.42,-h*1.1]],2.2,'#ffc83a');const u=(A.T*1.3)%1;kDrip(c,w*0.42,-h*1.05+u*u*6,1.2,0.8,'#6ac8f0');},
  mid(c,S,P,A,w,h){kR(c,-w*1.14,-h*0.62,w*2.28,4.2,2,'#ffffff',1.4);kL(c,[[-w*0.7,h*0.2],[-w*0.74,h*0.66]],1,'rgba(255,255,255,0.9)');kC(c,w*0.72,h*0.12,2,'rgba(110,190,90,0.4)',3);
    // the mouth is a break in the enamel itself: the edge is rolled like the rim, the iron shows, and what grows there grows out of gums
    const o=Math.max(0,Math.min(1,(A.open||0)*0.9+0.16+0.05*Math.sin(A.T*2.2))),T=u=>[u*w*0.66,h*(0.3+0.13*(1-u*u))-(u*u)*0.6],B=u=>[u*w*0.6,h*(0.4+0.16*(1-u*u))+(1-Math.pow(Math.abs(u),2.4))*(1.4+3.9*o)],N=10,I=[...Array(N+1)].map((_,i)=>i/N*2-1),M=[...I.map(T),...I.slice(1,-1).reverse().map(B)];
    kS(c,[...I.map(u=>{const p=T(u);return [p[0]*1.1,p[1]-1.7];}),...I.slice().reverse().map(u=>{const p=B(u);return [p[0]*1.12,p[1]+1.8];})],msMix(P.b,'#ffffff',0.35),1,{inner:()=>{c.fillStyle='rgba(90,120,160,0.42)';c.beginPath();const L=I.map(B);c.moveTo(L[0][0]-3,L[0][1]);L.forEach(p=>c.lineTo(p[0],p[1]+0.7));c.lineTo(w,h*1.4);c.lineTo(-w,h*1.4);c.fill();}});
    kS(c,M,'#2a0a22',0.8,{flat:1,inner:()=>{kS(c,[[-w*0.36,B(0)[1]+2],[-w*0.3,B(0)[1]-1.2-o],[0,B(0)[1]-1.9-o*1.4],[w*0.3,B(0)[1]-1.2-o],[w*0.36,B(0)[1]+2]],'#ff6a8e',0.6);kL(c,[[0,B(0)[1]-1.4-o],[0,B(0)[1]+1]],0.5,'rgba(130,10,60,0.6)');
      const gum=(f,s2)=>{const L=I.map(f);c.beginPath();L.forEach((p,i)=>i?c.lineTo(p[0],p[1]+s2*(i%2?1.5:0.8)):c.moveTo(p[0],p[1]));for(let i=N;i>=0;i--)c.lineTo(L[i][0]*1.1,L[i][1]-s2*3);c.closePath();c.fillStyle='#e0587e';c.fill();c.lineWidth=0.45;c.strokeStyle='#6a0a34';c.stroke();};
      for(let i=0;i<7;i++){const u=-0.78+i*0.26,p=T(u),l=(i===1||i===5)?3.5:2.2+0.5*msSrand(i);if(i===4){continue;}kS(c,[[p[0]-1.25,p[1],1],[p[0]-1.15,p[1]+l*0.6],[p[0]-0.1,p[1]+l,(i===1||i===5)?1:0],[p[0]+1.15,p[1]+l*0.6],[p[0]+1.25,p[1],1]],i===3?'#ffd04a':'#fff6dc',0.55);}gum(T,1);
      for(let i=0;i<6;i++){const u=-0.66+i*0.264,p=B(u),l=1.9+0.6*msSrand(i+9);kS(c,[[p[0]-1.2,p[1],1],[p[0]-1,p[1]-l*0.7],[p[0],p[1]-l],[p[0]+1,p[1]-l*0.7],[p[0]+1.2,p[1],1]],'#f0e4c0',0.55);}gum(B,-1);}});
    // rust from the corners, one bubble that lives in there
    for(const s2 of [-1,1]){const p=T(s2);kDrip(c,p[0]*1.03,p[1]+1.2,2.4,0.7,'#b8683a');}{const u=(A.T*0.45)%1;c.save();c.globalAlpha*=1-u*u;msBall(c,w*0.3+Math.sin(u*9)*1.2,B(0)[1]-2-u*9,0.8+u*1.2,0.8+u*1.2,'#d8f0ff',0,0.6);c.restore();}},fit(S){S.legs.n=4;S.eyes.list.forEach(e=>e[1]=0);S.mouth=null;}}],
/* ---- paper ---- */
papercrane:[['Kağıt Turna','bird','proud','sphere paper light','2 slit 0.9','none 1',{pal:{b:'#ff8a7a',a:'#fff6ea'}}],'#ff8a7a #b84a44 #fff6ea 18 fly glide 1.4 1 peck page',{zig:1},{dim:[10,9.5],
  body:(c,w,h)=>kP(c,[[0,-h*0.75,1],[w*0.95,h*0.1,1],[0,h*1.05,1],[-w*0.95,h*0.1,1]]),
  back(c,S,P,A,w,h){const f=Math.sin(A.T*5)*7;kH(c,()=>{msFacet(c,[[w*0.2,-h*0.3],[w*2.0,-h*1.0-f],[w*0.75,h*0.45]],msL(P.b,0.25),1.2);msFacet(c,[[w*0.3,h*0.1],[w*2.0,-h*1.0-f],[w*0.75,h*0.45]],msD(P.b,0.12),1);});msFacet(c,[[-w*0.2,-h*0.3],[w*0.2,-h*0.3],[w*0.5,-h*2.2]],P.b,1.2);msFacet(c,[[w*0.5,-h*2.2],[w*0.28,-h*1.6],[-w*0.42,-h*1.7]],msD(P.b,0.1),1.1);kC(c,w*0.2,-h*1.85,0.7,MS_INK);msFacet(c,[[-w*0.25,h*0.6],[w*0.25,h*0.6],[-w*0.3,h*2.1]],msD(P.b,0.18),1.1);},
  skin(c,S,P,A,w,h){c.fillStyle='rgba(255,255,255,0.3)';kP(c,[[0,-h,1],[-w,h*0.1,1],[0,h*0.4,1]]);c.fill();c.fillStyle='rgba(60,10,60,0.16)';kP(c,[[w,h*0.1,1],[0,h*1.1,1],[0,h*0.4,1]]);c.fill();},
  mid(c,S,P,A,w,h){kL(c,[[-w*0.3,h*0.55],[0,h*0.68],[w*0.3,h*0.55]],0.9,MS_INK);},fit(S){S.wings=null;}}],
pencily:[['Kurşun Kalem','golem','aggressive','long wood light','2 round 1','fangs 1',{a:'hand 0.8 0.7',pal:{b:'#ffc83a',a:'#ff7a9a'}}],'#ffc83a #b8801a #ff7a9a 19 walk spring 1.2 1 stab page',{dash:1,dmg:2},{dim:[8,14],
  body:(c,w,h)=>kP(c,[[-w,-h*0.82,1],[w,-h*0.82,1],[w,h*0.62,1],[w*0.12,h*1.5,1],[-w*0.12,h*1.5,1],[-w,h*0.62,1]]),
  skin(c,S,P,A,w,h){c.fillStyle='rgba(255,255,255,0.35)';c.fillRect(-w,-h,w*0.5,h*1.7);c.fillStyle='rgba(120,60,0,0.25)';c.fillRect(w*0.45,-h,w*0.6,h*1.7);c.fillStyle='#f4d8a8';kP(c,[[-w*1.1,h*0.62,1],[-w*0.5,h*0.74],[0,h*0.58],[w*0.5,h*0.74],[w*1.1,h*0.62,1],[0,h*1.7,1]]);c.fill();c.fillStyle='#2a2438';kP(c,[[-w*0.36,h*1.2,1],[w*0.36,h*1.2,1],[0,h*1.6,1]]);c.fill();},
  mid(c,S,P,A,w,h){kR(c,-w*1.04,-h*1.02,w*2.08,3.4,0.6,'#c8d0e0',1.1);kL(c,[[-w*0.96,-h*0.92],[w*0.96,-h*0.92]],0.5,'#7a84a0');kS(c,[[-w*0.96,-h*1.0,1],[-w*0.98,-h*1.35],[0,-h*1.5],[w*0.98,-h*1.35],[w*0.96,-h*1.0,1]],P.a,1.2);// chewed, by its owner, during maths
    for(const [x,y] of [[-0.98,-0.1],[-0.98,0.1],[0.98,0.0],[0.98,-0.55]])kC(c,x*w,y*h,1.1,'#f4d8a8',0.8);kL(c,[[-w*0.9,h*1.62],[0,h*1.52],[w*1.4,h*1.62],[w*1.1,h*1.72]],0.6,'#2a2438');}}],
scrunch:[['Buruşuk Kağıt','blob','shy','sphere paper mid','2 round 1.15','o 1',{l:'2 0.3',a:'hand 0.7 0.7 up',pal:{b:'#fbf6e8',a:'#e84a4a'}}],'#fbf6e8 #b8b0a0 #e84a4a 24 walk tumble 0.9 0.5 hurl page',{split:1},{dim:[13,12.5],
  body:(c,w,h)=>{const L=[];for(let i=0;i<13;i++){const a=i/13*TAU,q=0.9+0.24*msSrand(i*7+1);L.push([Math.cos(a)*w*q,Math.sin(a)*h*q,1]);}kP(c,L);},
  skin(c,S,P,A,w,h){for(let i=0;i<11;i++){const x=(msSrand(i*3)*2-1)*w,y=(msSrand(i*5)*2-1)*h,a=msSrand(i)*TAU,l=5+msSrand(i*9)*5;c.fillStyle=i%2?'rgba(60,40,110,0.14)':'rgba(255,255,255,0.7)';kP(c,[[x,y,1],[x+Math.cos(a)*l,y+Math.sin(a)*l,1],[x+Math.cos(a+1)*l,y+Math.sin(a+1)*l,1]]);c.fill();kL(c,[[x,y],[x+Math.cos(a)*l,y+Math.sin(a)*l]],0.5,'rgba(60,40,110,0.4)');}},
  mid(c,S,P,A,w,h){// it was marked, badly
    c.strokeStyle='#e8283a';c.lineWidth=1.1;c.beginPath();c.ellipse(w*0.45,h*0.62,3.8,3,0.2,0,TAU);c.stroke();kL(c,[[[w*0.32,h*0.56],[w*0.42,h*0.72]],[[w*0.42,h*0.56],[w*0.32,h*0.72]],[[w*0.52,h*0.7],[w*0.6,h*0.54]]],0.8,'#e8283a');}}],
stapler:[['Zımba','reptile','aggressive','long metal heavy','2 slit 1.05','none 1',{l:'4 0.3',pal:{b:'#e8344a',a:'#c8d0e0'}}],'#e8344a #8a1a2a #c8d0e0 26 walk leap 0.9 1 snap key',{dmg:2},{dim:[15,10.5],
  body:(c,w,h)=>kP(c,kM([[0,h*0.34,1],[w*0.95,h*0.34],[w*1.1,h*0.66],[w*0.96,h*1.0],[0,h*1.0]])),
  mid(c,S,P,A,w,h){const o=2.4+Math.max(0,A.open-0.55)*9;c.fillStyle='#1a0a1a';c.fillRect(-w*0.8,h*0.3-o,w*1.6,o+2);for(let k=0;k<7;k++){const x=(k-3)*w*0.25;kI(c,[[x-1.2,h*0.34],[x-1.2,h*0.34-3.4],[x+1.2,h*0.34-3.4],[x+1.2,h*0.34]].map((q,i)=>i%3?[q[0],q[1],1]:q),0.6,'#e8eefa');}
    c.save();c.translate(0,-o);kR(c,-w*0.98,h*0.08,w*1.96,h*0.2,0.8,'#c8d0e0',1.1);for(let k=0;k<7;k++)kS(c,[[(k-3)*w*0.25-1.3,h*0.28,1],[(k-3)*w*0.25+1.3,h*0.28,1],[(k-3)*w*0.25,h*0.28+3.2,1]],'#e8eefa',0.7);kS(c,kM([[0,-h*0.92],[w*0.7,-h*0.88],[w*1.06,-h*0.3],[w*1.02,h*0.12],[0,h*0.14]]),P.b,1.5);kShine(c,-w*0.55,-h*0.6,3.4,1,-0.3);c.restore();},fit(S){S.eyes.list.forEach(e=>e[1]=-S.bh*0.58);}}],
/* ---- yarn ---- */
yarnball:[['Yumak','blob','cheerful','sphere cloth light','2 round 1.15','grin 1',{pal:{b:'#ff7a9a',a:'#5ad0c0'}}],'#ff7a9a #b83a5a #5ad0c0 17 walk tumble 1.2 0.7 whip web',{split:1},{dim:[12.5,12.5],
  back(c,S,P,A,w,h){const s=Math.sin(A.T*2)*2;kI(c,[[w*0.4,h*0.9],[w*1.4,h*1.1],[w*1.7,h*0.7+s*0.3],[w*2.2,h*1.05]],1.4,P.b);for(const s2 of [-1,1])kIn(c,s2*w*0.5,-h*0.6,s2*0.6,()=>{kI(c,[[0,3],[0,-14]],1.4,'#ffc83a');msBall(c,0,-14.4,1.9,1.9,'#8a5ad8',0,0.8);});},
  skin(c,S,P,A,w,h){for(const [a,n] of [[0.5,6],[-0.7,6],[1.6,4]]){c.save();c.rotate(a);for(let k=-n;k<=n;k++){kL(c,[[-w*1.2,k*2.1+1],[0,k*2.1-2.4],[w*1.2,k*2.1+1]],0.8,k%2?msRgba(msSh(P.b),0.55):msRgba(msHi(P.b),0.5));}c.restore();}}}],
buttony:[['Düğme','golem','creepy','sphere skin light','4 socket 0.9','grin 0.9',{pal:{b:'#5ad0c0',a:'#ffb84a'}}],'#5ad0c0 #2a7a74 #ffb84a 17 walk cartwheel 1 0.6 spin coin',{zig:1},{dim:[12.5,12.5],
  skin(c,S,P,A,w,h){c.lineWidth=2.4;c.strokeStyle=msSh(P.b);c.beginPath();c.arc(0,0,w*0.82,0,TAU);c.stroke();c.lineWidth=0.8;c.strokeStyle=msHi(P.b);c.beginPath();c.arc(-0.3,-0.4,w*0.72,0,TAU);c.stroke();},
  mid(c,S,P,A,w,h){const L=S.eyes.list;kI(c,[[L[0][0],L[0][1]],[L[3][0],L[3][1]]],1.1,'#ff5a7a');kI(c,[[L[1][0],L[1][1]],[L[2][0],L[2][1]]],1.1,'#ff5a7a');const s=Math.sin(A.T*3);kI(c,[[w*0.2,-h*0.9],[w*0.5+s,-h*1.4],[w*0.2+s,-h*1.7]],0.9,'#ff5a7a');},
  fit(S){S.eyes.list=[[-4,-6,2.9],[4,-6,2.9],[-4,0.6,2.9],[4,0.6,2.9]];S.mouth.y=6.4;S.mouth.h*=0.7;}}],
sockpup:[['Çorap Kukla','beast','chaotic','long cloth mid','2 round 1.3 stalks','none 1',{pal:{b:'#8a9ae8',a:'#ff7a5a'}}],'#8a9ae8 #4a5aa8 #ff7a5a 24 walk snake 1.1 1 bite web',{mask:1},{dim:[12,14],
  body:(c,w,h)=>kP(c,[[-w*0.62,h*1.1,1],[-w*0.7,h*0.3],[-w*0.62,0],[-w*0.6,h*0.1],[w*0.6,h*0.1],[w*0.62,0],[w*0.7,h*0.3],[w*0.62,h*1.1,1]]),
  back(c,S,P,A,w,h){},
  skin(c,S,P,A,w,h){for(let k=0;k<5;k++){c.fillStyle=k%2?'#ff7a5a':'#fff0d8';c.fillRect(-w,h*(0.3+k*0.2),w*2,h*0.1);}},
  mid(c,S,P,A,w,h){const o=3+Math.max(0,A.open-0.5)*8;kS(c,kM([[0,h*0.02],[w*0.8,-h*0.1],[w*1.08,h*0.1+o*0.2],[w*0.8,h*0.36+o*0.3],[0,h*0.42+o*0.35]]),msD(P.b,0.08),1.4);c.fillStyle='#7a1030';kP(c,kM([[0,-h*0.36],[w*0.92,-h*0.26],[w*0.95,h*0.1],[0,h*0.24+o*0.2]]));c.fill();kS(c,[[-w*0.42,h*0.06],[0,h*0.0],[w*0.42,h*0.06],[w*0.3,h*0.36+o*0.3],[0,h*0.62+o*0.4],[-w*0.3,h*0.36+o*0.3]],'#ff5a86',1);
    kS(c,kM([[0,-h*0.98-o*0.2],[w*0.8,-h*0.92-o*0.2],[w*1.12,-h*0.42-o*0.2],[w*0.86,-h*0.1-o*0.2],[0,-h*0.02-o*0.3]]),P.b,1.5);kPlaster(c,w*0.6,-h*0.3-o*0.2,0.3,0.7);kH(c,()=>{for(let k=0;k<4;k++)kI(c,[[k*1.6,-h*0.9-o*0.2],[k*2.4+Math.sin(A.T*4+k)*0.8,-h*1.3-o*0.2]],1.1,'#ffb84a');});kH(c,()=>{for(let k=0;k<3;k++)kL(c,[[w*(0.3+k*0.22)-0.8,-h*0.14-o*0.2],[w*(0.3+k*0.22)+0.8,-h*0.2-o*0.2]],0.6,MS_INK);});},fit(S){S.eyes.stalk=false;S.eyes.list=[[-4.6,-13,4.6],[4.6,-13,4.2]];}}],
patchbear:[['Yamalı Ayı','beast','creepy','sphere fur heavy','2 round 1.1','stitched 1.5',{a:'claw 1 1.5',l:'2 0.4',pal:{b:'#b8906a',a:'#5ad0c0'}}],'#b8906a #6a4a30 #5ad0c0 34 walk heave 0.9 1 slam web',{armor:1,dmg:2,spd:0.8},{dim:[14,14],
  back(c,S,P,A,w,h){kH(c,()=>{msBall(c,w*0.74,-h*0.82,5.2,5.2,P.b,0,1.6);kC(c,w*0.74,-h*0.82,2.8,'#ff9ab0');});},
  mid(c,S,P,A,w,h){kIn(c,-w*0.55,-h*0.62,-0.3,()=>{kR(c,-3.6,-3,7.2,6,0.6,'#5ad0c0',0.9);for(let k=0;k<4;k++){kL(c,[[-3+k*2,-3.8],[-2.6+k*2,-2.2]],0.6,MS_INK);kL(c,[[-3+k*2,3.8],[-2.6+k*2,2.2]],0.6,MS_INK);}});msBall(c,0,h*0.18,6.4,4.6,'#f0d8b0',0,1.1);
    // the seam gave up; what was sewn in looks out
    kS(c,kM([[0,h*0.62],[w*0.24,h*0.66],[w*0.3,h*0.8],[0,h*0.98]]),'#2a0a1a',0.9);kC(c,-1.4,h*0.8,1.1,'#ffe04a');kC(c,1.6,h*0.8,1.1,'#ffe04a');kH(c,()=>{for(let k=0;k<3;k++)kL(c,[[w*0.2,h*(0.66+k*0.11)],[w*0.44,h*(0.62+k*0.13)]],0.7,'#f4f0ff');kS(c,[[w*0.3,h*0.7],[w*0.52,h*0.6],[w*0.58,h*0.82],[w*0.3,h*0.88]],'#fbf6ee',0.7);});},
  front(c,S,P,A,w,h){msBall(c,0,h*0.04,2.4,1.7,'#3a2030',0,0.8);const [x,y,r]=S.eyes.list[0];kC(c,x,y,r*1.15,'#3a2030');c.lineWidth=0.7;c.strokeStyle='#fff';c.beginPath();c.arc(x,y,r*0.8,0,TAU);c.stroke();kL(c,[[[x-r*0.35,y-r*0.35],[x+r*0.35,y+r*0.35]],[[x+r*0.35,y-r*0.35],[x-r*0.35,y+r*0.35]]],0.7,'#ff5a7a');},fit(S){S.mouth.y=S.bh*0.3;S.mouth.w=5;S.mouth.h=2.4;}}],
};
