/* ================= PALACES =================
   The planet belongs to somebody, and from wherever you stand you can see where he lives: one building a planet, far off on the skyline,
   built out of whatever he is made of. Same rules as patronyuva.js: world helpers only, A is its little box of brushes.
   Units: y=0 on the skyline, about 260 high, x around its own middle. c() lets the air of the planet into a colour. */
const PALACE={
  kSlime(A,c){const {f,l,b}=A,g1='#7ee03a',g2='#d8ff6a',dk='#2a6a24',drop=(x,w,h)=>{f(zSm([[x-w,6],[x-w*0.98,-h*0.5],[x-w*0.54,-h*0.94],[x,-h],[x+w*0.54,-h*0.94],[x+w*0.98,-h*0.5],[x+w,6]]),c(g1),2.2,8);
      f(zSm([[x-w*0.9,-h*0.52],[x-w*0.56,-h*0.96],[x,-h-6],[x+w*0.56,-h*0.96],[x+w*0.9,-h*0.52],[x+w*0.78,-h*0.36],[x+w*0.62,-h*0.6],[x+w*0.42,-h*0.42],[x+w*0.22,-h*0.64],[x,-h*0.44],[x-w*0.22,-h*0.64],[x-w*0.42,-h*0.42],[x-w*0.62,-h*0.6],[x-w*0.78,-h*0.36]]),c(g2),1.8,4);
      for(const s of [-1,1]){b.fillStyle='rgba(255,255,255,0.5)';b.beginPath();b.ellipse(x+s*w*0.6,-h*0.78,w*0.06,h*0.08,s*-0.5,0,TAU);b.fill();}};
    // the moat he makes himself
    f(zSm([[-128,4],[-96,-6],[0,-9],[96,-6],[128,4],[84,13],[0,16],[-84,13]]),c('#5ec62e'),2,4);
    for(const s of [-1,1]){drop(s*96,24,92);drop(s*58,32,142);l([[s*58,-144],[s*58,-176]],A.P.ink,5);l([[s*58,-144],[s*58,-176]],c('#dde4f0'),2.6);f(dEll(s*58,-188,8,13),c('#dde4f0'),1.8,3);A.dot(s*96,-96,6,c('#e8203e'));}
    drop(0,56,196);
    for(const s of [-1,1]){A.win(s*58,-52,13,20);A.win(s*96,-32,10,15);A.win(s*24,-104,13,19);}A.win(0,-128,13,19);
    // the door has already eaten today
    const m=new Path2D();m.moveTo(-25,8);m.lineTo(-25,-30);m.quadraticCurveTo(-25,-62,0,-62);m.quadraticCurveTo(25,-62,25,-30);m.lineTo(25,8);m.closePath();f(m,c('#16380e'),2.4,2);b.save();b.clip(m);dGlow(b,0,-6,36,'#c8ff5a',0.6);for(let i=-2;i<=2;i++){f(zPo([[i*10-5,-64],[i*10+5,-64],[i*10,-40+Math.abs(i)*4]]),c('#fff6d8'),1.2,2);f(zPo([[i*10-5,10],[i*10+5,10],[i*10,-9]]),c('#fff6d8'),1.2,2);}b.restore();b.strokeStyle=A.P.ink;b.lineWidth=2.4;b.stroke(m);A.crown(0,-198,36);},
  kSpore(A,c){const {f,l,b}=A,mu=(x,h,w,k,n)=>{f(zSm([[x-w*0.5,6],[x-w*0.3,-h*0.45],[x-w*0.32,-h],[x+w*0.32,-h],[x+w*0.3,-h*0.45],[x+w*0.5,6]]),c('#f0d8b0'),2.2,7);f(dEll(x,-h+4,w*0.94,w*0.17),c('#7a3a30'),1.6);for(let i=-5;i<=5;i++)l([[x+i/5*w*0.86,-h+4+Math.sqrt(1.02-i*i/25)*w*0.13],[x+i/5*w*0.36,-h]],c('#d89a70'),1.3);
      const p=new Path2D();p.moveTo(x-w,-h+5);p.bezierCurveTo(x-w,-h-w*0.6,x-w*0.52,-h-w*0.9,x,-h-w*0.9);p.bezierCurveTo(x+w*0.52,-h-w*0.9,x+w,-h-w*0.6,x+w,-h+5);p.quadraticCurveTo(x,-h-w*0.12,x-w,-h+5);p.closePath();f(p,c(k),2.2,8);for(const [u,v,r] of [[0,0.6,0.17],[-0.54,0.44,0.13],[0.54,0.44,0.13],[-0.3,0.2,0.08],[0.3,0.2,0.08],[-0.8,0.14,0.07],[0.8,0.14,0.07]])f(dEll(x+u*w,-h-v*w,r*w,r*w*0.74),c('#ffeccc'),1.2,2);};
    for(const s of [-1,1]){mu(s*112,56,24,'#ffb84a');mu(s*76,112,42,'#e8903a');}mu(0,206,84,'#d8442e');
    // rope bridges to both neighbours
    for(const s of [-1,1]){for(const [y,q,w] of [[-92,16,3],[-104,12,1.8]]){b.strokeStyle=A.P.ink;b.lineWidth=w+2;b.beginPath();b.moveTo(s*24,y);b.quadraticCurveTo(s*44,y+q,s*64,y);b.stroke();b.strokeStyle=c('#c88a54');b.lineWidth=w;b.stroke();}for(let i=0;i<5;i++){const u=(i+0.5)/5,x=s*(24+40*u),y=-92+Math.sin(u*Math.PI)*8;l([[x,y],[x,y-11]],c('#8a4a30'),1.6);}}
    // balconies, all the way round
    for(const [y,w] of [[-70,40],[-138,36]]){f(zSm([[-w,y],[0,y-12],[w,y],[0,y+11]]),c('#e8a04a'),1.8,4);for(let i=-3;i<4;i++)l([[i*w*0.27,y-1+3*(1-Math.abs(i)/3)],[i*w*0.27,y-14]],c('#8a4a30'),2.2);l([[-w*0.88,y-14],[w*0.88,y-14]],c('#8a4a30'),2.6);}
    A.door(0,28,46,c('#5a2a2c'));for(const [x,y] of [[-12,-102],[12,-102],[0,-170],[-76,-56],[76,-56],[-112,-26],[112,-26]])A.win(x,y,x*x>1e4?8:11,x*x>1e4?12:16);A.crown(0,-280,30);},
  kVault(A,c){const {f,l,b}=A,g=c('#ffc83a'),pk='#ff9ab4',col=(p,k)=>c(k||p);const F=(p,k,lw,d)=>f(p,c(k),lw,d);
      // four towers of money, two and two, each with a little roof
      for(const s of [-1,1]){pgStack(b,F,s*96,4,20,11);F(zPo([[s*96-25,-86],[s*96,-124],[s*96+25,-86]]),'#ff6a94',2.2,5);A.dot(s*96,-125,4.6,g);pgStack(b,F,s*62,4,22,17);F(zPo([[s*62-27,-131],[s*62,-176],[s*62+27,-131]]),'#ff6a94',2.2,5);b.save();b.translate(s*62,-174);b.scale(s,1);A.flag(0,0,22,c('#38a86a'));b.restore();}
      // the keep, and the head of the house on top of it
      f(zPo([[-46,4],[-41,-152],[41,-152],[46,4]]),c(pk),2.4,8);for(const s of [-1,1])for(const x of [16,30])l([[s*x*1.06,-12],[s*x,-146]],c('#e87a9a'),2.4);
      for(const s of [-1,1]){f(zSm([[s*22,-226],[s*30,-262],[s*58,-280,1],[s*64,-242],[s*54,-208]]),c('#ff86a6'),2.4,5);f(zSm([[s*34,-230],[s*38,-252],[s*53,-265,1],[s*55,-240],[s*50,-222]]),c('#c84a7a'),1.2,2);}
      f(dCirc(0,-246,18),g,2.2,5);b.strokeStyle='rgba(140,76,8,0.7)';b.lineWidth=1.8;b.beginPath();b.arc(0,-246,12,0,TAU);b.stroke();
      f(dEll(0,-192,66,50),c('#ffa8c0'),2.6,9);f(zRR(-24,-240,48,8,4),c('#4a1430'),1.6);f(dEll(0,-184,24,17),c('#ff7a9e'),2.2,5);for(const s of [-1,1]){b.fillStyle=c('#6a1c42');b.beginPath();b.ellipse(s*8.6,-184,4,7,0,0,TAU);b.fill();b.fillStyle=dA(c('#e8286a'),0.4);b.beginPath();b.ellipse(s*42,-178,9,6,0,0,TAU);b.fill();}
      f(zRR(-52,-156,104,14,5),g,2.2,4);for(let i=-3;i<=3;i++)f(zRR(i*13-4.6,-145,9.2,12,2.4),c('#fff2d4'),1.2,2);
      for(const s of [-1,1])A.win(s*20,-88,15,22);A.win(0,-112,14,20);
      // the gate bites
      const m=new Path2D();m.moveTo(-22,6);m.lineTo(-22,-34);m.quadraticCurveTo(-22,-62,0,-62);m.quadraticCurveTo(22,-62,22,-34);m.lineTo(22,6);m.closePath();f(m,c('#3a0e28'),2.4,2);b.save();b.clip(m);dGlow(b,0,-4,34,'#ffc83a',0.6);for(let i=-2;i<=2;i++){f(zPo([[i*9-4.6,-64],[i*9+4.6,-64],[i*9,-40+Math.abs(i)*3.4]]),c('#fff2d4'),1.2,2);f(zPo([[i*9-4.6,8],[i*9+4.6,8],[i*9,-9]]),c('#fff2d4'),1.2,2);}b.restore();b.strokeStyle=A.P.ink;b.lineWidth=2.4;b.stroke(m);},
  kCake(A,c){const {f,l,b}=A,ice=(x,w,y,k)=>{const p=new Path2D(),N=7;p.moveTo(x-w-4,y-4);for(let i=0;i<N;i++){const a=x-w-4+(w*2+8)*i/N,e=a+(w*2+8)/N,d=[14,7,17,9,17,7,14][i];p.bezierCurveTo(a,y+d+4,e,y+d+4,e,y);}p.lineTo(x+w+4,y-7);p.lineTo(x-w-4,y-7);p.closePath();f(p,c(k),1.7,3);},
      roof=(x,w,y,h,k)=>{const p=zPo([[x-w-8,y+2],[x,y-h],[x+w+8,y+2]]);f(p,c(k),2.2,6);b.save();b.clip(p);for(let i=0;i<7;i++)l([[x-w-14,y+4-i*16],[x+w+14,y-16-i*16]],c('#ffffff'),5);b.restore();b.strokeStyle=A.P.ink;b.lineWidth=2.2;b.stroke(p);A.dot(x,y-h,5,c('#ffe05a'));};
    for(const s of [-1,1]){const x=s*92;f(zRR(x-24,-126,48,132,4),c('#fff0da'),2.2,8);ice(x,24,-120,'#ff9ac8');for(let i=0;i<5;i++)A.dot(x-19+i*9.500,-2,4,c(i%2?'#ff4a7a':'#ffffff'));A.win(x,-74,13,20);A.win(x,-34,13,20);roof(x,24,-126,62,'#ff5a94');}
    // gumdrop wall between the towers
    f(zRR(-74,-46,148,52,3),c('#c8785a'),2.2,6);for(let i=-3;i<=3;i++){if(Math.abs(i)<1)continue;f(zSm([[i*21-9,-44],[i*21-7,-58],[i*21,-64],[i*21+7,-58],[i*21+9,-44]]),c(['#ff7ab4','#ffe05a','#8ad8ff'][Math.abs(i)-1]),1.7,3);}
    let y=6;for(const [w,h,k,q] of [[58,84,'#ffd0e4','#ffffff'],[46,60,'#fff0da','#ff7ab4'],[33,48,'#ffc4dc','#ffffff']]){f(zRR(-w,y-h,w*2,h,5),c(k),2.3,8);ice(0,w,y-h+7,q);const n=Math.round(w/6);for(let i=0;i<=n;i++)A.dot(-w+6+i*(w*2-12)/n,y-5,3.8,c(i%2?'#ff4a7a':'#ffe05a'));y-=h;}
    f(zSm([[-26,y+4],[-20,y-14],[0,y-24],[20,y-14],[26,y+4]]),c('#ffffff'),2,4);f(dCirc(0,y-34,18),c('#e8203a'),2.2,5);b.fillStyle='rgba(255,255,255,0.8)';b.beginPath();b.ellipse(-7,y-41,3.4,5.4,0.5,0,TAU);b.fill();l([[0,y-51],[4,y-68],[13,y-78]],c('#4a7a2a'),3.4);
    // the gate is a mouth with icing on its lip
    const m=new Path2D();m.moveTo(-21,8);m.lineTo(-21,-30);m.quadraticCurveTo(-21,-56,0,-56);m.quadraticCurveTo(21,-56,21,-30);m.lineTo(21,8);m.closePath();f(m,c('#5a1030'),2.4,2);b.save();b.clip(m);dGlow(b,0,-6,34,'#ff8ab0',0.7);for(let i=-2;i<=2;i++){f(zPo([[i*8.6-4.4,-58],[i*8.6+4.4,-58],[i*8.6,-36+Math.abs(i)*4]]),c('#fff6e0'),1.2,2);f(zPo([[i*8.6-4.4,10],[i*8.6+4.4,10],[i*8.6,-7]]),c('#fff6e0'),1.2,2);}b.restore();b.strokeStyle=c('#ffffff');b.lineWidth=4.4;b.stroke(m);b.strokeStyle=A.P.ink;b.lineWidth=1.6;b.stroke(m);
    for(const s of [-1,1]){A.win(s*38,-38,11,17);A.win(s*22,-112,12,18);}A.win(0,-160,13,18);},
  kWash(A,c){const {f,l,b}=A,yl=c('#ffb82a'),ink=A.P.ink;
    // the workshop. two chimneys, two stacks of what used to be cars, and a door that has been closing on people for years
    for(const s of [-1,1]){f(zPo([[s*62-12,4],[s*62-9,-206],[s*62+9,-206],[s*62+12,4]]),c('#c8643e'),2.2,6);for(const y of [-196,-168,-140])f(zRR(s*62-11.5,y,23,11,2),c('#fff0dc'),1.4,2);f(zRR(s*62-14,-212,28,9,3),c('#8a4a3a'),2,3);for(const [x,y,r] of [[62,-226,10],[70,-244,14],[82,-268,18]])f(dCirc(s*x,y,r),c('#f2f8f8'),1.3,5);
      const K=['#d85a5a','#5aa8c8','#e8b84a','#6ab08a','#c88ab0'];for(let i=0;i<5;i++){const x=s*104,y=4-i*25;f(zRR(x-25,y-25,50,25,4),c(K[i]),2.2,5);f(zRR(x-18,y-20,36,7,2),c('#3a4a60'),1.2,1);for(const q of [-15,15]){f(dCirc(x+q,y-7,4.4),c('#3a3446'),1.2,1);}l([[x-9,y-7],[x+9,y-7]],c('#f0f4f8'),2.4);}}
    f(zPo([[-74,4],[-74,-118],[74,-118],[74,4]]),c('#9ab4be'),2.6,8);for(let i=-6;i<=6;i++)l([[i*11,-8],[i*11,-114]],c('#7e98a4'),2);
    f(zPo([[-88,-112],[0,-176],[88,-112],[80,-104],[-80,-104]]),c('#d8583e'),2.6,7);
    // his crown of forks over the gable, and the wheel it hangs on
    for(const [x,a,L] of [[-14,-0.3,34],[-5,-0.1,42],[5,0.1,42],[14,0.3,34]]){b.save();b.translate(x,-186);b.rotate(a);l([[0,0],[0,-L]],ink,6);for(const q of [-5,0,5])l([[q,-L+4],[q,-L-12]],ink,4.4);l([[0,0],[0,-L]],c('#eef4fa'),3);l([[-5,-L+4],[5,-L+4]],c('#eef4fa'),2.6);for(const q of [-5,0,5])l([[q,-L+4],[q,-L-12]],c('#eef4fa'),2.2);b.restore();}
    {const p=new Path2D();for(let i=0;i<10;i++)for(const [u,q] of [[0,20],[0.14,25.500],[0.5,25.500],[0.64,20]]){const a=(i+u-0.32)/10*TAU-Math.PI/2;p.lineTo(Math.cos(a)*q,-176+Math.sin(a)*q);}p.closePath();f(p,yl,2.2,5);f(dCirc(0,-176,9),c('#5a4a64'),1.6,2);}
    f(zRR(-60,-100,120,16,4),c('#3a4458'),2,3);for(let i=-5;i<=5;i++)A.dot(i*10.4,-92,2.8,i%2?yl:c('#fff6d8'));
    for(const s of [-1,1])A.win(s*56,-52,16,24);
    const m=zPo([[-36,5],[-36,-76],[36,-76],[36,5]]);f(m,c('#3a1430'),2.4,2);b.save();b.clip(m);dGlow(b,0,-8,44,'#ffc85a',0.85);for(let i=0;i<4;i++)f(zRR(-38,-78+i*10,76,10,1),c(i%2?'#c8d2da':'#b0bcc8'),1.4,2);for(let i=-3;i<=3;i++)f(zPo([[i*10-5,-38],[i*10+5,-38],[i*10,-24+Math.abs(i)]]),c('#fff2d4'),1.4,2);
    // the hook is waiting for something to hang on it
    l([[0,-26],[0,-16]],ink,4);b.strokeStyle=ink;b.lineWidth=4;b.beginPath();b.arc(0,-11,5,-Math.PI/2,Math.PI*0.8);b.stroke();b.restore();b.strokeStyle=ink;b.lineWidth=2.4;b.stroke(m);
    f(zPo([[-36,5],[36,5],[46,10],[-46,10]]),yl,1.8,2);},
  kFrost(A,c){const {f,l,b}=A,sp=(x,w,h)=>{f(zPo([[x-w,6],[x-w*0.86,-h*0.62],[x,-h],[x+w*0.86,-h*0.62],[x+w,6]]),c('#8accf2'),2.2,8);b.fillStyle='rgba(255,255,255,0.46)';b.beginPath();b.moveTo(x-w*0.8,0);b.lineTo(x-w*0.7,-h*0.6);b.lineTo(x,-h);b.lineTo(x-w*0.14,0);b.fill();b.fillStyle='rgba(20,70,170,0.2)';b.beginPath();b.moveTo(x+w*0.3,0);b.lineTo(x,-h);b.lineTo(x+w*0.82,-h*0.6);b.lineTo(x+w*0.92,0);b.fill();l([[x-w*0.14,0],[x,-h]],'rgba(255,255,255,0.85)',1.6);
      f(zSm([[x-w*1.08,-h*0.58],[x-w*0.6,-h*0.76],[x,-h*0.84],[x+w*0.6,-h*0.76],[x+w*1.08,-h*0.58],[x+w*0.7,-h*0.6],[x+w*0.42,-h*0.52],[x+w*0.14,-h*0.6],[x-w*0.14,-h*0.6],[x-w*0.42,-h*0.52],[x-w*0.7,-h*0.6]]),'#ffffff',1.6,3);};
    for(const s of [-1,1]){sp(s*114,15,84);sp(s*86,22,136);sp(s*48,25,196);}sp(0,36,262);
    f(zPo([[-76,6],[-76,-58],[76,-58],[76,6]]),c('#a8dcf6'),2.4,7);for(const y of [-18,-38])for(let i=-4;i<4;i++)l([[i*20+(y<-30?10:0),y],[i*20+(y<-30?10:0)+15,y]],'rgba(60,120,200,0.35)',1.8);
    for(let i=-3;i<=3;i++){f(zRR(i*22-7.500,-74,15,20,2),c('#c0e8fa'),1.8,3);f(zSm([[i*22-10,-71],[i*22,-82],[i*22+10,-71]]),'#ffffff',1.3,2);}
    // the gate, and the horns over it
    const m=new Path2D();m.moveTo(-24,8);m.lineTo(-24,-26);m.quadraticCurveTo(-24,-56,0,-56);m.quadraticCurveTo(24,-56,24,-26);m.lineTo(24,8);m.closePath();f(m,c('#123a7a'),2.4,2);b.save();b.clip(m);dGlow(b,0,-8,36,'#5ae0ff',0.8);for(let i=-2;i<=2;i++){f(zPo([[i*9.6-4.8,-58],[i*9.6+4.8,-58],[i*9.6,-32+Math.abs(i)*4]]),'#f4fcff',1.2,2);f(zPo([[i*9.6-4.8,10],[i*9.6+4.8,10],[i*9.6,-8]]),'#f4fcff',1.2,2);}b.restore();b.strokeStyle=A.P.ink;b.lineWidth=2.4;b.stroke(m);
    for(const s of [-1,1])f(zSm([[s*10,-60],[s*28,-62],[s*42,-76],[s*42,-96,1],[s*32,-82],[s*20,-76],[s*8,-76]]),c('#e8dcc0'),1.9,3);
    for(const s of [-1,1]){A.win(s*48,-94,12,20,'#ffe08a');A.win(s*86,-84,10,16,'#ffe08a');for(let i=0;i<3;i++)f(zPo([[s*(34+i*14)-3.6,-56],[s*(34+i*14)+3.6,-56],[s*(34+i*14),-40+(i%2)*6]]),'#ffffff',1.1,1);}A.win(0,-122,14,24,'#ffe08a');A.crown(0,-258,24);},
  kStage(A,c){const {f,l,b}=A,gd=c('#ffd05a'),ink=A.P.ink;
    // two round towers with striped tents on them
    for(const s of [-1,1]){const x=s*106;f(zRR(x-20,-112,40,118,3),c('#c85a4a'),2.2,7);for(const y of [-92,-52])A.win(x,y,13,20);f(zRR(x-24,-118,48,10,3),gd,2,3);const p=zPo([[x-28,-116],[x,-182],[x+28,-116]]);f(p,c('#fff0d0'),2.2,5);b.save();b.clip(p);for(const k of [-2,0,2])f(zPo([[x+k*9.300-4.600,-114],[x+k*9.300+4.600,-114],[x,-184]]),c('#e83048'),0.8,1);b.restore();b.strokeStyle=ink;b.lineWidth=2.2;b.stroke(p);b.save();b.translate(x,-178);b.scale(s,1);A.flag(0,0,22,c('#5ab0c8'));b.restore();}
    f(zPo([[-88,6],[-88,-124],[88,-124],[88,6]]),c('#c85a4a'),2.2,8);
    // the dome is a big top
    {const p=new Path2D();p.moveTo(-78,-130);p.bezierCurveTo(-78,-196,-34,-214,0,-226);p.bezierCurveTo(34,-214,78,-196,78,-130);p.closePath();f(p,c('#e8a83a'),2.6,8);b.save();b.clip(p);for(const k of [-3,-1,1,3])f(zPo([[k*22-11,-128],[k*22+11,-128],[k*2,-228],[k*1,-228]]),c('#e83048'),0.8,1);b.restore();b.strokeStyle=ink;b.lineWidth=2.6;b.stroke(p);}
    f(zPo([[-96,-120],[-96,-136],[96,-136],[96,-120]]),gd,2.2,4);
    for(const s of [-1,1])for(const x of [76,58]){f(zRR(s*x-7,-120,14,124,3),c('#fff0d0'),1.9,4);f(zRR(s*x-9.500,-122,19,8,2),gd,1.6,2);f(zRR(s*x-9.500,-2,19,8,2),gd,1.6,2);}
    // the mouth of the house: curtain for lips, teeth behind it
    f(zPo([[-48,6],[-48,-92],[48,-92],[48,6]]),c('#3a0a1c'),2.2);b.save();b.clip(zPo([[-48,6],[-48,-92],[48,-92],[48,6]]));dGlow(b,0,-20,60,'#ffb85a',0.7);for(let i=-3;i<=3;i++){f(zPo([[i*11-5.5,-94],[i*11+5.5,-94],[i*11,-62+Math.abs(i)*3]]),c('#fff2d4'),1.3,2);f(zPo([[i*11-5.5,8],[i*11+5.5,8],[i*11,-14+Math.abs(i)*2]]),c('#fff2d4'),1.3,2);}b.restore();
    for(const s of [-1,1]){f(zSm([[s*50,-94],[s*8,-94],[s*22,-58],[s*42,-38],[s*42,6],[s*52,8]]),c('#e83048'),2,6);for(const k of [0,1])l([[s*(22+k*14),-90],[s*(36+k*7),-56],[s*(46+k*3),-38]],c('#a01030'),2.6);A.dot(s*45,-37,5,gd);}
    f(zPo([[-58,-90],[-64,-114],[64,-114],[58,-90]]),c('#5a1a4a'),2.2,3);for(let i=-5;i<=5;i++)A.dot(i*10.600,-102,4,i%2?'#ffeaa0':'#ff9a3a');
    // two masks: one of them is having a good evening
    for(const s of [-1,1]){const x=s*23;f(zSm([[x-18,-182],[x+18,-182],[x+16,-154],[x,-138],[x-16,-154]]),s<0?c('#fff4e0'):c('#ff8a9a'),2.2,4);b.strokeStyle=c('#4a1024');b.lineWidth=2.8;b.lineCap='round';b.beginPath();b.arc(x,s<0?-161:-149,7.500,s<0?0.2:Math.PI+0.2,s<0?Math.PI-0.2:TAU-0.2);b.stroke();for(const e of [-6.500,6.500]){b.beginPath();b.arc(x+e,-170,3.2,s<0?Math.PI:0,s<0?TAU:Math.PI);b.stroke();}}
    A.crown(0,-224,28);for(const x of [-30,-10,10,30])l([[x,-246],[x*1.4,A.top]],'rgba(255,244,220,0.4)',1.4);},
  kClinic(A,c){const {f,l,b}=A,t=c('#fbfff8'),tq=c('#3ab0a0');
    // two wings with little roofs, and a molar in the middle that somebody put windows in
    for(const s of [-1,1]){f(zRR(s*92-32,-66,64,72,4),c('#c8ece4'),2.2,6);f(zPo([[s*92-38,-64],[s*92,-96],[s*92+38,-64]]),tq,2.2,5);for(const x of [-15,15]){A.win(s*92+x,-44,14,15,'#7af0e0');A.win(s*92+x,-16,14,15,'#7af0e0');}
      // a brush for a chimney
      l([[s*92,-84],[s*92,-132]],A.P.ink,8);l([[s*92,-84],[s*92,-132]],c('#ff7a9a'),4.600);for(let i=0;i<5;i++)f(zRR(s*92-10,-134+i*7,9,6,1),c(i%2?'#ffffff':'#8ae0f0'),1.2,1);f(zRR(s*92-2,-137,6,40,3),c('#ff7a9a'),1.6,2);}
    f(zSm([[-78,-118],[-84,-190],[-54,-226],[-22,-216],[0,-202],[22,-216],[54,-226],[84,-190],[78,-118],[66,-50],[50,8],[28,8],[20,-34],[0,-60],[-20,-34],[-28,8],[-50,8],[-66,-50]]),t,2.8,13);
    for(const s of [-1,1]){b.fillStyle=s>0?'rgba(70,170,170,0.2)':'rgba(255,255,255,0.95)';b.beginPath();b.ellipse(s*64,-160,8,40,s*-0.06,0,TAU);b.fill();}
    // a row of windows that smiles
    for(const x of [-2,-1,0,1,2])A.win(x*24,-158+Math.abs(x)*-5,15,20,'#7af0e0');for(const x of [-1,0,1])A.win(x*26,-118,15,20,'#7af0e0');
    f(dEll(0,-212,17,8),c('#4a2a20'),1.8,3);// the hole nobody mentions
    f(zPo([[-12,-212],[-10,-252],[10,-252],[12,-212]]),c('#8aa4ac'),2,4);f(zRR(-14,-258,28,9,3),c('#c8d8e0'),2,2);const S=[[-8,-258],[8,-258],[5,-280],[2,-304],[0,-312],[-2,-304],[-5,-280]];f(zPo(S),c('#e0ecf0'),1.9,3);for(let i=0;i<5;i++)l([[-7+i,-264-i*9],[7-i,-268-i*9]],c('#5a7a84'),2);
    // the entrance is between the roots, with a light over it
    const m=new Path2D();m.moveTo(-19,8);m.lineTo(-19,-18);m.quadraticCurveTo(-19,-44,0,-44);m.quadraticCurveTo(19,-44,19,-18);m.lineTo(19,8);m.closePath();f(m,c('#0e4a50'),2.4,2);b.save();b.clip(m);dGlow(b,0,-4,30,'#7affe8',0.8);for(let i=-2;i<=2;i++){f(zRR(i*7.600-3.500,-46+Math.abs(i)*3,7,17,2.4),t,1.2,2);f(zRR(i*7.600-3.500,-4+Math.abs(i)*2,7,14,2.4),i===1?c('#ffd23a'):t,1.2,2);}b.restore();b.strokeStyle=A.P.ink;b.lineWidth=2.4;b.stroke(m);f(zRR(-26,-64,52,14,5),tq,2,3);for(let i=-2;i<=2;i++)A.dot(i*9,-57,2.6,'#fff6c0');},
  kBook(A,c){const {f,l,b}=A,K=['#c8344a','#3a7ab0','#e8a83a','#5a9a5a','#8a4ab8','#d86a3a'],st=(x,w,n,o)=>{for(let i=0;i<n;i++){const v=w*(0.88+0.12*Math.cos(i*2.7+o)),y=4-i*17;f(zRR(x-v,y-16,v*2,16,3),c(K[(i+o)%6]),1.8,4);b.fillStyle=c('#f4e4c4');b.fillRect(x-v*0.74,y-13,v*1.48,10);for(const q of [-10.5,-7,-4])l([[x-v*0.7,y+q],[x+v*0.7,y+q]],'rgba(110,70,60,0.35)',0.9);}};
    // two towers of borrowed books, and the big one nobody returned
    for(const s of [-1,1]){st(s*110,16,5,s>0?2:2);st(s*76,25,9,1);}st(0,50,12,0);
    const roof=(x,y,w,k)=>{f(zSm([[x,y-w*0.62],[x-w*0.5,y-w*0.36],[x-w,y+4,1],[x-w*0.5,y-w*0.2],[x,y-w*0.4],[x+w*0.5,y-w*0.2],[x+w,y+4,1],[x+w*0.5,y-w*0.36]]),c('#fff2d4'),1.8,3);f(zPo([[x,y-w*0.76],[x-w*1.08,y],[x-w*0.98,y+4],[x,y-w*0.6],[x+w*0.98,y+4],[x+w*1.08,y]]),c(k),2.2,4);};
    for(const s of [-1,1]){roof(s*110,-83,21,'#e8a83a');roof(s*76,-151,33,'#c8344a');}roof(0,-202,66,'#5a2a8a');
    // bridges: rulers
    for(const s of [-1,1]){f(zRR(s*64-20,-112,40,8,1),c('#ffd86a'),1.6,2);for(let i=0;i<7;i++)l([[s*64-17+i*5.600,-111],[s*64-17+i*5.600,-107]],A.P.ink,1);}
    // a page for a door: the edges are torn into teeth
    const m=new Path2D();m.moveTo(-24,8);m.lineTo(-24,-34);m.quadraticCurveTo(-24,-64,0,-64);m.quadraticCurveTo(24,-64,24,-34);m.lineTo(24,8);m.closePath();f(m,c('#2a1030'),2.4,2);b.save();b.clip(m);dGlow(b,0,-8,38,'#ffc86a',0.8);for(let i=-2;i<=2;i++){f(zPo([[i*9.6-4.800,-66],[i*9.6+4.800,-66],[i*9.6,-40+Math.abs(i)*5]]),c('#fff2d4'),1.2,2);f(zPo([[i*9.6-4.800,10],[i*9.6+4.800,10],[i*9.6,-9]]),c('#fff2d4'),1.2,2);}b.restore();b.strokeStyle=c('#ffd86a');b.lineWidth=4;b.stroke(m);b.strokeStyle=A.P.ink;b.lineWidth=1.4;b.stroke(m);
    for(const s of [-1,1]){A.win(s*25,-86,13,18);A.win(s*76,-44,12,18);A.win(s*76,-104,12,18);}A.win(0,-128,15,22);A.win(0,-170,13,18);
    for(const s of [-1,1])f(zPo([[s*34,-150],[s*44,-150],[s*44,-106],[s*39,-114],[s*34,-106]]),c('#ff4a5a'),1.6,2);A.crown(0,-248,26);},
  kDeep(A,c){const {f,l,b}=A,tn=c('#c84a80');// a shell the size of a town, and what is wearing it
    for(const s of [-1,1]){// spires of coral on both sides
      for(const [x,h,k] of [[116,84,'#ffb06a'],[96,124,'#ff8aa8']]){f(dLimb([[s*x,8],[s*(x+2),-h*0.5],[s*x,-h]],20,9),c(k),2.2,5);for(const [u,q] of [[0.45,16],[0.68,-13]])f(dLimb([[s*x,-h*u],[s*(x+q*0.8),-h*u-8],[s*(x+q),-h*u-26]],9,6),c(k),2,3);for(let i=1;i<5;i++)A.dot(s*x,-h*i/5,2.4,c('#fff0dc'));}}
    for(let i=0;i<6;i++){const w=80-i*12.500,y=-8-i*34,p=new Path2D();p.moveTo(-w,y+10);p.bezierCurveTo(-w*1.12,y-14,-w*0.86,y-34,-w*0.7,y-34);p.lineTo(w*0.7,y-34);p.bezierCurveTo(w*0.86,y-34,w*1.12,y-14,w,y+10);p.quadraticCurveTo(0,y+22,-w,y+10);p.closePath();f(p,c(i%2?'#ecae90':'#de8282'),2.3,8);b.save();b.clip(p);for(let k=-5;k<=5;k++)l([[k*w*0.2,y-36],[k*w*0.21,y+18]],'rgba(140,40,70,0.16)',3);b.strokeStyle='rgba(255,240,220,0.5)';b.lineWidth=3;b.beginPath();b.ellipse(0,y-24,w*0.84,9,0,0.1,Math.PI-0.1);b.stroke();b.restore();}
    f(zPo([[-13,-208],[0,-262],[13,-208]]),c('#ffd0b0'),2.2,4);for(const [y,w] of [[-222,9],[-236,6]])l([[-w,y],[w,y+3]],c('#c87a6a'),2);
    for(const s of [-1,1]){A.win(s*46,-24,14,15,'#8affe8');A.win(s*30,-60,14,15,'#8affe8');A.win(s*17,-128,11,13,'#8affe8');}A.win(0,-94,14,15,'#8affe8');A.win(0,-160,10,12,'#8affe8');
    // the gate: a beak
    const m=new Path2D();m.moveTo(-26,8);m.quadraticCurveTo(-30,-46,0,-56);m.quadraticCurveTo(30,-46,26,8);m.closePath();f(m,c('#0a2036'),2.4,2);b.save();b.clip(m);dGlow(b,0,-6,36,'#4ae0ff',0.8);f(zSm([[-28,-52],[28,-52],[14,-30],[0,-14,1],[-14,-30]]),c('#ffb84a'),1.8,3);f(zSm([[-22,10],[22,10],[10,-2],[0,-9,1],[-10,-2]]),c('#e8902a'),1.8,3);b.restore();b.strokeStyle=A.P.ink;b.lineWidth=2.4;b.stroke(m);
    // four arms, two and two, holding their own house shut
    for(const s of [-1,1]){for(const [P2,w] of [[dBez([s*52,10],[s*150,-6],[s*126,-126],[s*62,-112],18),21],[dBez([s*36,-170],[s*92,-184],[s*92,-236],[s*54,-236],14),12]]){f(dLimb(P2,w,4),tn,2.2,5);for(let i=2;i<P2.length-2;i+=2)A.dot(P2[i][0],P2[i][1],w*0.15,c('#ffc8dc'));}}A.crown(0,-256,22);},
  kWeb(A,c){const {f,l,b}=A,sk='rgba(240,232,255,',wd=c('#5a3a68');
    // four trunks bent together over a cocoon somebody put a door in
    for(const s of [-1,1]){f(zSm([[s*104,8],[s*92,-60],[s*112,-130],[s*96,-206,1],[s*88,-132],[s*72,-60],[s*72,8]]),wd,2.2,7);f(zSm([[s*70,8],[s*62,-96],[s*84,-186],[s*30,-284,1],[s*62,-186],[s*36,-96],[s*36,8]]),wd,2.3,8);for(const [x,y] of [[56,-70],[64,-140],[90,-40]])A.win(s*x,y,8,14,'#ff5a9a');f(dLimb([[s*78,-170],[s*104,-196],[s*108,-232]],9,3),wd,2,3);}
    for(const [r,k] of [[58,0.5],[78,0.36]]){b.strokeStyle=sk+k+')';b.lineWidth=1.7;b.beginPath();b.ellipse(0,-112,r*1.1,r*1.5,0,0,TAU);b.stroke();}
    for(let i=0;i<14;i++){const a=(i+0.5)/14*TAU;l([[Math.cos(a)*36,-112+Math.sin(a)*70],[Math.cos(a)*92,-112+Math.sin(a)*132]],sk+'0.6)',1.8);}
    const q=zSm([[-16,-14],[-44,-54],[-50,-112],[-34,-172],[0,-206],[34,-172],[50,-112],[44,-54],[16,-14]]);f(q,c('#d8ccea'),2.5,10);b.save();b.clip(q);for(let i=0;i<12;i++)l([[-54,-26-i*16],[0,-14-i*16],[54,-26-i*16]],'rgba(80,50,120,0.42)',2.4);b.restore();b.strokeStyle=A.P.ink;b.lineWidth=2.5;b.stroke(q);
    f(zPo([[-16,-152],[16,-152],[0,-124]]),c('#ff2a5a'),2,3);f(zPo([[-16,-96],[16,-96],[0,-124]]),c('#ff2a5a'),2,3);dGlow(b,0,-124,60,'#ff2a5a',0.35);
    const m=new Path2D();m.moveTo(-17,8);m.lineTo(-17,-34);m.quadraticCurveTo(-15,-58,0,-66);m.quadraticCurveTo(15,-58,17,-34);m.lineTo(17,8);m.closePath();f(m,c('#1a0824'),2.2,1);b.save();b.clip(m);dGlow(b,0,-6,30,'#ff5a9a',0.8);for(const s of [-1,1])f(zSm([[s*20,-54],[s*13,-34],[s*3,-20,1],[s*6,-40]]),c('#f4e8d8'),1.3,2);b.restore();b.strokeStyle=A.P.ink;b.lineWidth=2.2;b.stroke(m);
    for(const s of [-1,1]){l([[s*108,-232],[s*108,-178]],sk+'0.7)',1.6);f(dEll(s*108,-160,11,19),c('#e8e0f4'),1.9,4);for(let i=0;i<4;i++)l([[s*108-10,-172+i*8],[s*108,-168+i*8],[s*108+10,-172+i*8]],'rgba(80,50,120,0.4)',1.4);}A.crown(0,-204,24);},
  kGrave(A,c){const {f,l,b}=A,s=c('#5a6e7c'),s2=c('#3a4c5a'),bn=c('#efe6d0'),tw=(x,w,h)=>{f(zPo([[x-w,6],[x-w,-h],[x+w,-h],[x+w,6]]),s,2.2,6);for(let i=1;i<h/24;i++)l([[x-w+3+(i%2)*5,-i*24],[x+w-9+(i%2)*5,-i*24]],'rgba(8,18,30,0.35)',1.5);f(zPo([[x-w-6,-h],[x,-h-w*3.4],[x+w+6,-h]]),s2,2,5);for(let i=1;i<4;i++)l([[x-(w+4)*(1-i*0.24),-h-i*w*0.8],[x+(w+4)*(1-i*0.24),-h-i*w*0.8]],'rgba(150,180,190,0.3)',1.5);const Y=-h-w*3.4;l([[x,Y+2],[x,Y-17]],c('#a4b4c2'),3);l([[x-6,Y-10],[x+6,Y-10]],c('#a4b4c2'),3);A.win(x,-h+32,w*0.6,26,'#6affc8');if(h>120)A.win(x,-h*0.42,w*0.6,24,'#6affc8');};
    for(const q of [-1,1]){tw(q*112,14,96);tw(q*84,17,136);tw(q*46,19,184);}
    // ribs from tower to tower: buttresses, once somebody's
    for(const q of [-1,1])for(let i=0;i<3;i++){const P=[[q*(66+i*3),-120+i*34],[q*(78+i*4),-146+i*34],[q*(100+i*2),-96+i*30]];l(P,A.P.ink,6);l(P,bn,3.2);}
    f(zPo([[-40,6],[-40,-128],[0,-196],[40,-128],[40,6]]),s,2.4,7);
    // rose window: a wheel of finger bones
    f(dCirc(0,-122,25),s2,2.2,3);b.fillStyle='#6affc8';b.beginPath();b.arc(0,-122,19,0,TAU);b.fill();for(let i=0;i<8;i++){const a=i/8*TAU;l([[Math.cos(a)*5,-122+Math.sin(a)*5],[Math.cos(a)*18,-122+Math.sin(a)*18]],bn,3);}A.dot(0,-122,5.5,bn);dGlow(b,0,-122,56,'#6affc8',0.4);
    A.skull(0,-166,16,bn,'#12202a');
    const m=new Path2D();m.moveTo(-24,8);m.lineTo(-24,-46);m.quadraticCurveTo(-22,-76,0,-90);m.quadraticCurveTo(22,-76,24,-46);m.lineTo(24,8);m.closePath();f(m,c('#050c14'),2.4,1);b.save();b.clip(m);dGlow(b,0,-6,40,'#4affb8',0.7);for(let i=-2;i<=2;i++){f(zPo([[i*9.6-4.600,-88+Math.abs(i)*12],[i*9.6+4.600,-88+Math.abs(i)*12],[i*9.6,-56+Math.abs(i)*8]]),bn,1.2,2);f(zPo([[i*9.6-4.600,10],[i*9.6+4.600,10],[i*9.6,-11+Math.abs(i)*2]]),bn,1.2,2);}b.restore();b.strokeStyle=bn;b.lineWidth=3.6;b.stroke(m);b.strokeStyle=A.P.ink;b.lineWidth=1.4;b.stroke(m);
    f(zPo([[-5,-194],[-5,-206],[-14,-206],[-14,-214],[-5,-214],[-5,-228],[5,-228],[5,-214],[14,-214],[14,-206],[5,-206],[5,-194]]),c('#a4b4c2'),1.8,3);},
  // a skull the size of a mountain, still in the rock. somebody has moved in: battlements on the brow, a gate between the teeth, and what lives behind the eyes runs out of them
  kPit(A,c){const {f,l,b}=A,R1=c('#5c3440'),R2=c('#44242e'),R3=c('#2e1620'),HN=c('#d8bc94'),lv='#ff7a1a',
      lava=(L,w)=>{b.lineCap=b.lineJoin='round';for(const [k,col] of [[1.9,'rgba(255,70,10,0.35)'],[1.2,'#c8260a'],[0.8,lv],[0.32,'#fff0a0']]){b.strokeStyle=col;b.lineWidth=w*k;b.beginPath();b.moveTo(L[0][0],L[0][1]);for(let i=1;i<L.length-1;i++)b.quadraticCurveTo(L[i][0],L[i][1],(L[i][0]+L[i+1][0])/2,(L[i][1]+L[i+1][1])/2);b.lineTo(L[L.length-1][0],L[L.length-1][1]);b.stroke();}},
      hot=(p,x,y,r)=>{f(p,'#2a0610',2.4,2);b.save();b.clip(p);const g=b.createRadialGradient(x,y+r*0.35,0,x,y,r*1.15);g.addColorStop(0,'#fffbd0');g.addColorStop(0.28,'#ffc83a');g.addColorStop(0.58,'#ff5a14');g.addColorStop(1,'#5a0a14');b.fillStyle=g;b.fillRect(x-r*2,y-r*2,r*4,r*4);b.restore();dGlow(b,x,y,r*2.6,'#ff6a1a',0.4);},
      tower=(x,w,h,k,y0=0)=>{b.save();b.translate(0,y0);f(zPo([[x-w*1.25,8],[x-w,-h*0.5],[x-w*0.86,-h],[x+w*0.86,-h],[x+w,-h*0.5],[x+w*1.25,8]]),k,2,8);for(let i=1;i<6;i++){const y=-h*i/6;l([[x-w*(0.9+0.2*(1-i/6)),y+(i%2)*3],[x-w*0.2,y+2],[x+w*0.3,y-2]],dA('#14060e',0.4),1.3);}f(zPo([[x-w*1.2,-h+2],[x-w*1.2,-h-7],[x-w*0.72,-h-7],[x-w*0.72,-h-2],[x-w*0.26,-h-2],[x-w*0.26,-h-7],[x+w*0.26,-h-7],[x+w*0.26,-h-2],[x+w*0.72,-h-2],[x+w*0.72,-h-7],[x+w*1.2,-h-7],[x+w*1.2,-h+2]]),R1,1.8,3);f(zPo([[x-w*0.8,-h-8],[x-w*0.1,-h-w*3.1],[x+w*0.3,-h-w*2.4],[x+w*0.8,-h-8]]),R3,1.8,5);b.restore();};
    dGlow(b,0,-70,210,'#ff4a10',0.34);
    // the town behind: needles of the same black rock
    for(const [x,w,h] of [[-128,9,86],[-104,11,128],[104,11,138],[130,9,92],[-60,9,176],[62,9,184]])tower(x,w,h,R3);
    // horns, ringed, chipped, lit from the fire below
    for(const s of [-1,1]){const H=[[s*58,-128,1],[s*96,-134],[s*122,-164],[s*118,-206],[s*92,-252,1],[s*98,-210],[s*88,-178],[s*66,-166],[s*40,-162,1]];f(zSm(H),HN,2.4,9);for(let i=0;i<7;i++){const u=i/7,x=s*(66+44*Math.sin(u*1.7)+u*6),y=-142-u*78+Math.sin(u*3)*-6;l([[x-s*13*(1-u*0.6),y-9+u*4],[x,y-3],[x+s*13*(1-u*0.6),y+7-u*8]],dA('#5a2a22',0.7),2);}l([[s*110,-160],[s*114,-190],[s*103,-226]],'rgba(255,240,200,0.5)',2.4);l([[s*62,-134],[s*92,-138],[s*112,-162]],'rgba(255,110,40,0.6)',3);}
    // the skull itself
    f(zSm([[-96,8,1],[-88,-26],[-100,-62],[-104,-104],[-86,-150],[-48,-176],[0,-184],[48,-176],[86,-150],[104,-104],[100,-62],[88,-26],[96,8,1]]),R1,2.8,14);
    for(const s of [-1,1]){f(zSm([[s*104,-104],[s*86,-120],[s*54,-126],[s*22,-104],[s*18,-88],[s*40,-108],[s*70,-108],[s*92,-92]]),R2,2,6);f(zSm([[s*98,-60],[s*74,-58],[s*50,-40],[s*46,-28],[s*70,-36],[s*90,-34]]),c('#74424a'),1.8,5);
      hot(zSm([[s*24,-84],[s*34,-104],[s*66,-104],[s*84,-88],[s*72,-66],[s*42,-62],[s*28,-68]]),s*54,-82,27);
      // what comes out of them runs down the cheek, and over the wall
      lava([[s*50,-66],[s*47,-48],[s*54,-30],[s*51,-10],[s*60,8]],6);lava([[s*68,-68],[s*74,-54],[s*70,-40]],3.4);}
    hot(zPo([[0,-74],[11,-50],[4,-46],[0,-52],[-4,-46],[-11,-50]]),0,-56,14);
    // cracks with light in them
    for(const L of [[[-8,-182],[-14,-160],[-4,-146],[-12,-126]],[[-4,-146],[10,-136],[8,-122]],[[70,-158],[60,-146],[66,-132]],[[-84,-52],[-92,-40],[-84,-24]],[[86,-48],[80,-34],[88,-18]]])lava(L,2);
    for(let i=0;i<26;i++){const x=(srand(i*3.3)-0.5)*176,y=-14-srand(i*7.1)*150;l([[x-5,y],[x+2,y-2],[x+6,y+3]],dA('#16060e',0.38),1.3);}
    // the gate: a jaw. the bars are teeth, and it is warm in there
    hot(zSm([[-38,8,1],[-40,-22],[-26,-38],[0,-42],[26,-38],[40,-22],[38,8,1]]),0,-8,38);for(let i=-3;i<=3;i++){const x=i*10.6,h=19-Math.abs(i)*2.2;f(zPo([[x-4.8,-39+Math.abs(i)*3.2],[x+4.8,-39+Math.abs(i)*3.2],[x+0.6,-39+h+Math.abs(i)*3.2]]),HN,1.6,3);if(i>-3){const X=x-5.3;f(zPo([[X-4.4,9],[X+4.4,9],[X,-7+Math.abs(i-0.5)*1.4]]),HN,1.6,3);}}
    // battlements on the brow, a watch fire on each corner
    f(zPo([[-66,-160],[-66,-176],[-54,-176],[-54,-170],[-42,-172],[-42,-181],[-28,-181],[-28,-176],[-14,-178],[-14,-187],[14,-187],[14,-178],[28,-176],[28,-181],[42,-181],[42,-172],[54,-170],[54,-176],[66,-176],[66,-160],[0,-172]]),R2,2,5);tower(-25,7,24,R2,-180);tower(25,7,24,R2,-180);tower(0,12,42,R1,-184);A.win(0,-208,8,13,'#ffb03a');for(const s of [-1,1])A.win(s*25,-194,6,10,'#ffb03a');
    for(const s of [-1,1]){const x=s*61,y=-178;f(zPo([[x-7,y-6],[x+7,y-6],[x+3,y+2],[x-3,y+2]]),R3,1.4,2);dGlow(b,x,y-12,24,'#ff8a2a',0.7);for(const [w,h,k] of [[7,22,'#d8300a'],[5,15,'#ff9a2a'],[2.6,9,'#fff2a0']]){b.fillStyle=k;b.beginPath();b.moveTo(x-w,y-6);b.quadraticCurveTo(x-w,y-6-h*0.6,x+s*2,y-6-h);b.quadraticCurveTo(x+w*0.5,y-6-h*0.6,x+w,y-6);b.fill();}}
    // chains from the horns, and the guests
    for(const s of [-1,1]){for(let i=0;i<13;i++){const u=i/12,x=s*(108-u*20+Math.sin(u*3.1)*13),y=-150+u*92;b.strokeStyle='#14060c';b.lineWidth=3;b.beginPath();b.ellipse(x,y,i%2?1.4:3.2,4.4,0,0,TAU);b.stroke();b.strokeStyle=c('#8a6a62');b.lineWidth=1.2;b.stroke();}const x=s*90,y=-46;l([[x-6,y-12],[x+6,y-12]],'#14060c',2.4);f(zRR(x-7,y-12,14,18,3),dA('#14060c',0.6),1.6,1);for(const q of [-4,0,4])l([[x+q,y-11],[x+q,y+5]],c('#8a6a62'),1.4);A.dot(x,y-3,3,'#e8dcc0');}
    lava([[0,4],[-8,10],[4,16],[0,22]],7);},
  kVoid(A,c){const {f,l,b,glow}=A,rk=c('#8a3a9a'),r2=c('#5a2470');glow(0,-168,200,'#ff4ab8',0.5);
    // the hole everything here is going into
    b.save();b.translate(0,-172);const g=b.createRadialGradient(0,0,26,0,0,96);g.addColorStop(0,'#ffe8fa');g.addColorStop(0.24,'#ff6ac8');g.addColorStop(0.6,'rgba(170,60,220,0.75)');g.addColorStop(1,'rgba(60,10,100,0)');b.fillStyle=g;b.beginPath();b.arc(0,0,96,0,TAU);b.fill();for(let i=0;i<6;i++){b.strokeStyle='rgba(255,214,244,'+(0.75-i*0.11)+')';b.lineWidth=2.6;b.beginPath();b.arc(0,0,48+i*7,0,TAU);b.stroke();}b.fillStyle='#050008';b.beginPath();b.arc(0,0,44,0,TAU);b.fill();for(let i=0;i<14;i++){b.save();b.rotate(i/14*TAU);f(zPo([[-7,-45],[7,-45],[0,-24-(i%2)*6]]),c('#fbeed4'),1.4,2);b.restore();}b.restore();
    // the castle grew round it like a hand round an apple: five towers, claws for spires
    for(const s of [-1,1]){f(zSm([[s*52,8],[s*68,-60],[s*104,-118],[s*108,-186],[s*66,-252,1],[s*140,-196],[s*138,-104],[s*116,-40],[s*118,8]]),r2,2.4,9);f(zSm([[s*20,8],[s*30,-54],[s*62,-92],[s*76,-140],[s*60,-196,1],[s*102,-140],[s*92,-76],[s*72,-30],[s*74,8]]),rk,2.4,9);
      A.win(s*92,-36,9,15,'#ff9ae0');A.win(s*114,-90,9,15,'#ff9ae0');A.win(s*54,-44,9,15,'#ff9ae0');A.win(s*76,-92,8,14,'#ff9ae0');for(let i=0;i<3;i++)f(zPo([[s*(120+i*4),-58-i*34],[s*(142+i*2),-70-i*34],[s*(124+i*4),-74-i*34]]),r2,1.6,3);}
    f(zSm([[-44,8],[-40,-50],[-24,-84],[0,-98],[24,-84],[40,-50],[44,8]]),rk,2.4,8);
    const m=new Path2D();m.moveTo(-22,8);m.lineTo(-22,-28);m.quadraticCurveTo(-20,-56,0,-64);m.quadraticCurveTo(20,-56,22,-28);m.lineTo(22,8);m.closePath();f(m,c('#12001c'),2.4,2);b.save();b.clip(m);dGlow(b,0,-6,36,'#ff5ac8',0.9);for(let i=-2;i<=2;i++){f(zPo([[i*8.800-4.400,-66+Math.abs(i)*6],[i*8.800+4.400,-66+Math.abs(i)*6],[i*8.800,-38+Math.abs(i)*6]]),c('#fbeed4'),1.2,2);f(zPo([[i*8.800-4.400,10],[i*8.800+4.400,10],[i*8.800,-9]]),c('#fbeed4'),1.2,2);}b.restore();b.strokeStyle=A.P.ink;b.lineWidth=2.4;b.stroke(m);
    // rocks that have not noticed they are falling yet
    for(const s of [-1,1])for(const [x,y,r] of [[104,-262,10],[34,-284,7],[150,-150,8]])f(zPo([[s*x-r,y],[s*x-r*0.3,y-r],[s*x+r,y-r*0.5],[s*x+r*0.6,y+r*0.8]]),rk,1.7,3);A.crown(0,-262,24);},
};
function palacePaint(b,D,w,h,hz,A,s,cx){const F=PALACE[D.st];if(!F)return;const P=D.P,x=w*0.175,q=Math.min(1.12,Math.max(0.6,w/1400)),c=k=>dMix(k,P.s2,0.2);
  const B=Object.assign({},A,{top:(-hz/s)/q,
    win:(X,Y,W2,H2,col='#ffe08a')=>{dGlow(b,X,Y,H2*1.5,col,0.45);const p=new Path2D();p.moveTo(X-W2/2,Y+H2/2);p.lineTo(X-W2/2,Y-H2*0.1);p.quadraticCurveTo(X-W2/2,Y-H2/2,X,Y-H2/2);p.quadraticCurveTo(X+W2/2,Y-H2/2,X+W2/2,Y-H2*0.1);p.lineTo(X+W2/2,Y+H2/2);p.closePath();dFill(b,p,col,{d:1.5,lw:1.6});b.strokeStyle=dA(P.ink,0.6);b.lineWidth=1.2;b.beginPath();b.moveTo(X,Y-H2/2);b.lineTo(X,Y+H2/2);b.moveTo(X-W2/2,Y+1);b.lineTo(X+W2/2,Y+1);b.stroke();},
    door:(X,W2,H2,col)=>{const p=new Path2D();p.moveTo(X-W2/2,6);p.lineTo(X-W2/2,-H2*0.55);p.quadraticCurveTo(X-W2/2,-H2,X,-H2);p.quadraticCurveTo(X+W2/2,-H2,X+W2/2,-H2*0.55);p.lineTo(X+W2/2,6);p.closePath();dFill(b,p,col,{d:3,lw:2});b.strokeStyle='rgba(255,255,255,0.22)';b.lineWidth=1.4;b.beginPath();b.moveTo(X,-H2+2);b.lineTo(X,4);b.stroke();A.dot(X+4,-H2*0.35,1.8,'#ffd23a');},
    flag:(X,Y,L,col)=>{A.l([[X,Y+4],[X,Y-L*1.3]],P.ink,3.4);A.l([[X,Y+4],[X,Y-L*1.3]],'#f0e8d8',1.6);dFill(b,zSm([[X,Y-L*1.3,1],[X+L*0.5,Y-L*1.42],[X+L,Y-L*1.18,1],[X+L*0.76,Y-L*0.98],[X+L*0.94,Y-L*0.76,1],[X+L*0.46,Y-L*0.88],[X,Y-L*0.74,1]]),col,{d:2,lw:1.6});},
    crown:(X,Y,z)=>{if(!z)return;dFill(b,zPo([[X-z*0.62,Y+2],[X-z*0.8,Y-z*0.72],[X-z*0.34,Y-z*0.34],[X,Y-z*0.98],[X+z*0.34,Y-z*0.34],[X+z*0.8,Y-z*0.72],[X+z*0.62,Y+2]]),'#ffcf3a',{d:4,lw:2});for(const [u,v,k] of [[-0.8,-0.78,'#ff5a7a'],[0,-1.04,'#5ad8ff'],[0.8,-0.78,'#ff5a7a']])A.dot(X+u*z,Y+v*z,z*0.11,k);}});
  b.save();b.translate(cx+x,hz+3*s);b.scale(s*q,s*q);try{F(B,c);}finally{b.restore();}
  // the air between here and there
  const g=b.createLinearGradient(0,hz-150*s,0,hz+4);g.addColorStop(0,dA(P.s2,0));g.addColorStop(1,dA(P.s2,0.3));b.fillStyle=g;b.fillRect(cx+x-190*s,hz-150*s,380*s,150*s+4);}
