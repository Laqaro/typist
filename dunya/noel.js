/* ---------- Santa's crash landing and the mess he leaves: a ploughed track, the tree off his flat car, the freight,
   and one present that wants to be opened (click: a random skill) ---------- */
Object.assign(PSTURDY,{xtree:0.22,xgift:0.2,xcane:0.34,xbottle:0.4,xwheel:0.6,xginger:0.18});
Object.assign(PDRAW,{
  // the tree he had on the flat car, dropped upright in its cracked bucket. half of the baubles are looking back
  xtree(b,D,R,s){const P=D.P;pContact(b,0,1*s,24*s,6*s);b.save();b.scale(s,s);b.lineJoin=b.lineCap='round';b.rotate(0.07);const gold='#ffce4a',red='#e23c4c';
    // earth thrown up round the bucket
    for(let i=0;i<9;i++){const x=(i/8-0.5)*42;gcV(b,()=>{b.beginPath();b.ellipse(x,1-Math.cos(x/16)*1.6,dR(R,3,5),dR(R,2.2,3.4),0,0,TAU);},dMix(P.g0,P.g1,0.4),-4,4,5,1);}
    gcV(b,()=>{b.beginPath();b.rect(-3.6,-22,7.2,14);},'#8a5a34',-22,-8,4,1.6);
    gcV(b,()=>{b.beginPath();b.moveTo(-13,-15);b.lineTo(13,-15);b.lineTo(10,1);b.quadraticCurveTo(0,4,-10,1);b.closePath();},red,-15,3,13,2);gcV(b,()=>{rr(b,-14.5,-18.5,29,5,2);},'#ff6a72',-18,-13,14,1.7);
    b.strokeStyle=P.ink;b.lineWidth=1.2;b.beginPath();b.moveTo(4,-13);b.lineTo(1.5,-8);b.lineTo(5,-5);b.lineTo(3,0);b.stroke();
    const T=[[-18,33,33],[-37,27.5,31],[-55,21.5,29],[-71,15,28]],tier=(y,w,h)=>{const n=6,L=[];b.beginPath();b.moveTo(0,y-h);b.bezierCurveTo(w*0.16,y-h*0.55,w*0.5,y-h*0.22,w,y+1);for(let k=0;k<n;k++){const x0=w-k*2*w/n,x1=w-(k+1)*2*w/n,xm=(x0+x1)/2,d=Math.cos(xm/w*1.4)*5;b.quadraticCurveTo(xm+w/n*0.35,y+d+3.5,xm,y+d-3);b.quadraticCurveTo(xm-w/n*0.3,y+d+2.5,x1,y+(k===n-1?1:Math.cos(x1/w*1.4)*5+2.4));}b.bezierCurveTo(-w*0.5,y-h*0.22,-w*0.16,y-h*0.55,0,y-h);b.closePath();};
    T.forEach(([y,w,h],i)=>{const col=dMix('#1f7a4a','#3cb46a',i*0.22);gcV(b,()=>tier(y,w,h),col,y-h,y+6,w*0.8,2.1);b.save();tier(y,w,h);b.clip();
      // the lit side, the shaded side and rows of needles
      b.fillStyle='rgba(8,30,50,0.26)';b.beginPath();b.moveTo(w*0.15,y-h);b.quadraticCurveTo(w*0.3,y-h*0.3,w*0.35,y+9);b.lineTo(w+5,y+9);b.lineTo(w,y-h);b.closePath();b.fill();
      for(let q=0;q<30;q++){const v=Math.pow(R(),0.6),yy=y-h+v*h,hw=w*Math.pow(v,1.15)*0.93,x=dR(R,-hw,hw),l=dR(R,3,5.5);b.strokeStyle=x<hw*0.1?dA('#a8f0a0',0.5):dA('#0c3a34',0.45);b.lineWidth=dR(R,0.7,1.2);b.beginPath();b.moveTo(x,yy);b.quadraticCurveTo(x+Math.sign(x)*l*0.3,yy+l*0.5,x+x/w*l*0.9,yy+l);b.stroke();}
      if(i<3){const g=b.createLinearGradient(0,y-h,0,y-h*0.42);g.addColorStop(0,'rgba(6,20,40,0.55)');g.addColorStop(1,'rgba(6,20,40,0)');b.fillStyle=g;b.fillRect(-w,y-h,w*2,h);}b.restore();
      // tinsel, slung round once and coming loose
      if(i<3){const yy=y-h*0.3,ww=w*0.62;b.strokeStyle=P.ink;b.lineWidth=3.4;b.beginPath();b.moveTo(-ww,yy-3);b.quadraticCurveTo(0,yy+9,ww,yy-6);b.stroke();b.strokeStyle=gold;b.lineWidth=1.8;b.stroke();for(let q=0;q<11;q++){const u=(q+0.5)/11,x=lerp2(-ww,ww,u),yq=(1-u)*(1-u)*(yy-3)+2*u*(1-u)*(yy+9)+u*u*(yy-6);b.strokeStyle=q%2?'#fff0b0':'#d08a20';b.lineWidth=0.8;b.beginPath();b.moveTo(x-1.3,yq-2);b.lineTo(x+1.3,yq+2.4);b.stroke();}}});
    // snow that held on through the whole trip
    for(const [x,y,w] of [[-19,-24,7],[15,-45,6.4],[-11,-62,5.4],[6,-79,4.4],[17,-26,5]])gcV(b,()=>{b.beginPath();b.moveTo(x-w,y+2);b.quadraticCurveTo(x-w*0.8,y-3.4,x,y-3.6);b.quadraticCurveTo(x+w*0.9,y-2.8,x+w,y+2);b.quadraticCurveTo(x+w*0.5,y+4.6,x+w*0.2,y+2);b.quadraticCurveTo(x-w*0.3,y+6,x-w*0.5,y+2);b.closePath();},'#eef6ff',y-4,y+5,w,1.2);
    // candy canes hung by the crook
    for(const [x,y,a] of [[25,-20,0.2],[-17,-41,-0.25]]){b.save();b.translate(x,y);b.rotate(a);const cn=()=>{b.beginPath();b.moveTo(0,11);b.lineTo(0,1);b.arc(3,1,3,Math.PI,0.2);};cn();b.lineWidth=4.2;b.strokeStyle=P.ink;b.stroke();cn();b.lineWidth=2.4;b.strokeStyle='#fff6ee';b.stroke();b.setLineDash([1.7,2]);cn();b.strokeStyle=red;b.stroke();b.setLineDash([]);b.restore();}
    // the star: one point bent, and it did not enjoy the flight
    b.save();b.translate(0,-101);b.rotate(0.22);const g=b.createRadialGradient(0,0,1,0,0,14);g.addColorStop(0,'#fff6c0');g.addColorStop(0.5,gold);g.addColorStop(1,'#d07a1a');starPath(b,0,0,11.5,5.2,5,0);b.fillStyle=g;b.fill();b.lineWidth=2;b.strokeStyle=P.ink;b.stroke();b.lineWidth=1.1;b.beginPath();for(const x of [-2.7,2.7]){b.moveTo(x-1.4,-2);b.lineTo(x+1.4,0.8);b.moveTo(x+1.4,-2);b.lineTo(x-1.4,0.8);}b.moveTo(-2.4,4);b.quadraticCurveTo(0,2.2,2.4,4);b.stroke();b.restore();
    b.restore();return {rx:19*s,ry:5*s,h:98*s,solid:1,live:'xtree',ey:XEYES};},
  // a present. sp: {cl,rb,v}  v 0 dented and patched up, 1 somebody inside, 2 burst open with a hand out, 9 the good one
  xgift(b,D,R,s,sp){const P=D.P,{cl,rb,v}=sp,w=v===9?17:15,h=v===9?25:22,dp=8;pContact(b,2*s,1*s,(w+6)*s,5.5*s);b.save();b.scale(s,s);b.lineJoin=b.lineCap='round';
    const f=()=>{b.beginPath();b.moveTo(-w,-h+(v===0?3:0));b.lineTo(v===0?-w*0.3:0,-h);b.lineTo(w,-h);b.lineTo(w,0);b.lineTo(-w+(v===0?2:0),1);b.closePath();},sd=()=>{b.beginPath();b.moveTo(w,-h);b.lineTo(w+dp,-h-4.5);b.lineTo(w+dp,-5);b.lineTo(w,0);b.closePath();},tp=()=>{b.beginPath();b.moveTo(-w,-h);b.lineTo(-w+dp,-h-4.5);b.lineTo(w+dp,-h-4.5);b.lineTo(w,-h);b.closePath();};
    gcV(b,sd,dMix(cl,'#1c0a3c',0.42),-h-4,0,6,1.9);if(v!==2)gcV(b,tp,dMix(cl,'#ffffff',0.38),-h-6,-h,w,1.9);else{tp();b.fillStyle='#1a0626';b.fill();b.lineWidth=1.9;b.strokeStyle=P.ink;b.stroke();}
    gcV(b,f,cl,-h,1,w,2.1);b.save();f();b.clip();
    // printed paper: stripes, dots, or little bones
    if(v===0){b.strokeStyle=dA('#ffffff',0.28);b.lineWidth=3;for(let q=-3;q<6;q++){b.beginPath();b.moveTo(q*9-8,2);b.lineTo(q*9+10,-h-2);b.stroke();}}
    else if(v===9){for(let q=0;q<9;q++){b.fillStyle=dA('#ffffff',0.45);starPath(b,-14+(q%3)*13+(q>2&&q<6?5:0),-4-Math.floor(q/3)*8.4,2.6,1.1,5,q);b.fill();}}
    else for(let q=0;q<12;q++){b.fillStyle=dA('#ffffff',0.36);b.beginPath();b.arc(-13+(q%4)*9+(Math.floor(q/4)%2)*4,-4-Math.floor(q/4)*7.5,1.7,0,TAU);b.fill();}
    const g=b.createLinearGradient(0,-h,0,0);g.addColorStop(0,'rgba(255,255,255,0.22)');g.addColorStop(0.3,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(20,4,50,0.35)');b.fillStyle=g;b.fillRect(-w,-h,w*2,h+2);b.restore();
    // ribbon over the front, the top and round the side, with its own shadow
    b.fillStyle='rgba(20,4,40,0.3)';b.fillRect(-1.5,-h+1,6,h-1.4);gcV(b,()=>{b.beginPath();b.rect(-3,-h,6,h);},rb,-h,0,3,1.4);if(v!==2)gcV(b,()=>{b.beginPath();b.moveTo(-3,-h);b.lineTo(5,-h-4.5);b.lineTo(11,-h-4.5);b.lineTo(3,-h);b.closePath();},rb,-h-5,-h,4,1.4);
    if(v===0){b.save();b.translate(8,-7);b.rotate(0.5);gcV(b,()=>{rr(b,-7,-2.4,14,4.8,2.2);},'#f0c9a0',-2,2,7,1.1);b.restore();b.save();b.translate(8,-7);b.rotate(-0.8);gcV(b,()=>{rr(b,-7,-2.4,14,4.8,2.2);},'#f0c9a0',-2,2,7,1.1);b.restore();}
    if(v===2){for(const [x,a] of [[-10,-0.5],[2,0.15],[13,0.6]])gcV(b,()=>{b.beginPath();b.moveTo(x-6,-h);b.lineTo(x-4+a*8,-h-7);b.lineTo(x+1,-h-3);b.lineTo(x+4+a*6,-h-8);b.lineTo(x+7,-h);b.closePath();},dMix(cl,'#ffffff',0.2),-h-8,-h,6,1.4);}
    // tag on a string
    if(v!==9){b.strokeStyle=P.ink;b.lineWidth=0.9;b.beginPath();b.moveTo(3,-h);b.quadraticCurveTo(w*0.7,-h+3,w*0.7,-h+6);b.stroke();}if(v!==0&&v!==9){b.save();b.translate(w*0.7,-h+6);b.rotate(0.3);gcV(b,()=>{b.beginPath();b.moveTo(0,0);b.lineTo(3.4,2.4);b.lineTo(3.4,8);b.lineTo(-3.4,8);b.lineTo(-3.4,2.4);b.closePath();},'#fff4dc',0,8,4,1);b.fillStyle='#b8283a';b.beginPath();b.arc(-1.2,5,1,0,TAU);b.arc(1.2,5,1,0,TAU);b.fill();b.restore();}
    if(v===0||v===2){b.save();b.translate(4,-h-(v===2?0:4));if(v===0)xBow(b,rb,1);b.restore();}
    b.restore();return {rx:(w+5)*s,ry:5*s,h:(h+(v===1||v===9?14:8))*s,solid:1,live:v===0?null:'xgift',v,cl,rb,gh:h,mag:v===9?1:0,snd:'gift'};},
  xcane(b,D,R,s){const P=D.P;pContact(b,0,1*s,11*s,3.4*s);b.save();b.scale(s,s);b.lineJoin=b.lineCap='round';b.rotate(-0.2);const p=()=>{b.beginPath();b.moveTo(0,1);b.lineTo(0,-38);b.arc(9,-38,9,Math.PI,0.35);};
    p();b.lineWidth=11;b.strokeStyle=P.ink;b.stroke();p();b.lineWidth=7.4;b.strokeStyle='#fff4ea';b.stroke();b.lineCap='butt';b.setLineDash([5,5.6]);p();b.strokeStyle='#e23c4c';b.stroke();b.setLineDash([]);b.lineCap='round';p();b.lineWidth=1.7;b.save();b.translate(-1.9,-0.6);b.strokeStyle='rgba(255,255,255,0.75)';b.stroke();b.restore();b.save();b.translate(2.6,0);p();b.lineWidth=1.6;b.strokeStyle='rgba(90,10,60,0.28)';b.stroke();b.restore();
    // somebody took a bite, with teeth to spare
    b.globalCompositeOperation='destination-out';for(let q=0;q<4;q++){b.beginPath();b.arc(5.4-q*0.5,-26+q*3.2,2.9,0,TAU);b.fill();}b.globalCompositeOperation='source-over';b.strokeStyle=P.ink;b.lineWidth=1.3;b.beginPath();for(let q=0;q<4;q++)b.arc(5.4-q*0.5,-26+q*3.2,2.9,-Math.PI*0.62,Math.PI*0.62,true);b.stroke();
    b.restore();for(let i=0;i<6;i++){b.fillStyle=dMix(P.g0,P.g1,0.4);b.beginPath();b.ellipse(dR(R,-9,9)*s,dR(R,-1,2)*s,dR(R,2.4,4)*s,dR(R,1.6,2.6)*s,0,0,TAU);b.fill();b.lineWidth=0.9*s;b.strokeStyle=P.ink;b.stroke();}
    return {rx:9*s,ry:3.4*s,h:46*s,solid:1};},
  // what he had been drinking: on its side, the cork out, still dripping
  xbottle(b,D,R,s){const P=D.P;b.save();b.scale(s,s);b.lineJoin=b.lineCap='round';b.fillStyle=dA('#c07a2a',0.5);b.beginPath();b.ellipse(24,2,15,4,0,0,TAU);b.fill();b.fillStyle=dA('#ffd890',0.6);b.beginPath();b.ellipse(21,1,6,1.2,0,0,TAU);b.fill();pContact(b,-4,1,22,4.4);b.translate(0,-8);b.rotate(0.05);
    const bd=()=>{b.beginPath();b.moveTo(-22,-7);b.quadraticCurveTo(-24,-8,-20,-8.6);b.lineTo(1,-8.6);b.bezierCurveTo(8,-8.6,9,-3.4,14,-3.4);b.lineTo(22,-3.4);b.lineTo(22,3.4);b.lineTo(14,3.4);b.bezierCurveTo(9,3.4,8,8.6,1,8.6);b.lineTo(-20,8.6);b.quadraticCurveTo(-24,8,-22,7);b.closePath();};gcV(b,bd,'#4a8a3a',-9,9,20,2.1);b.save();bd();b.clip();b.fillStyle='rgba(180,90,20,0.75)';b.fillRect(-24,2.6,40,8);b.fillStyle='rgba(255,220,140,0.6)';b.fillRect(-24,2.2,34,1);b.fillStyle='rgba(255,255,255,0.45)';b.fillRect(-19,-6.4,24,1.8);b.restore();
    gcV(b,()=>{rr(b,20,-4.8,4.6,9.6,1.6);},'#6aa84a',-5,5,3,1.5);gcV(b,()=>{rr(b,-16,-7.4,15,14.8,1.5);},'#f4e2b8',-7,7,8,1.3);
    // label: a skull in a festive hat
    b.fillStyle=P.ink;b.beginPath();b.arc(-8.5,0.6,4,0,TAU);b.fill();b.fillRect(-10.8,2.6,4.6,3.4);b.fillStyle='#f4e2b8';b.beginPath();b.arc(-10,0.6,1.1,0,TAU);b.arc(-7,0.6,1.1,0,TAU);b.fill();b.fillRect(-9.4,3.6,0.6,2.4);b.fillRect(-7.9,3.6,0.6,2.4);b.fillStyle='#c8283a';b.beginPath();b.moveTo(-12.8,-2);b.quadraticCurveTo(-9,-8,-4,-4.4);b.lineTo(-4.6,-1.6);b.closePath();b.fill();
    b.restore();return {rx:21*s,ry:5*s,h:18*s,solid:1,live:'xbottle'};},
  xwheel(b,D,R,s){const P=D.P;pContact(b,0,1*s,17*s,4.4*s);b.save();b.scale(s,s);b.lineJoin=b.lineCap='round';b.translate(0,-14.5);b.rotate(0.35);b.scale(0.86,1);gcV(b,()=>{b.beginPath();b.arc(3,0.6,15.4,0,TAU);},'#22263c',-15,15,14,2);gcV(b,()=>{b.beginPath();b.arc(0,0,15.4,0,TAU);},'#3a3f5a',-15,15,14,2.1);b.beginPath();b.arc(0,0,11,0,TAU);b.fillStyle='#1a1230';b.fill();b.lineWidth=1.4;b.strokeStyle=P.ink;b.stroke();
    for(let k=0;k<5;k++){const a=k/5*TAU+0.3;if(k===2){gcLine(b,P,[Math.cos(a)*3,Math.sin(a)*3,Math.cos(a)*7,Math.sin(a)*7],2.4,'#ffce4a');continue;}gcLine(b,P,[Math.cos(a)*3,Math.sin(a)*3,Math.cos(a)*11,Math.sin(a)*11],2.4,'#ffce4a');}gcV(b,()=>{b.beginPath();b.arc(0,0,4.6,0,TAU);},'#e23c4c',-5,5,4,1.6);b.strokeStyle='rgba(255,255,255,0.5)';b.lineWidth=1.6;b.beginPath();b.arc(0,0,13.2,-2.7,-1.5);b.stroke();b.restore();return {rx:15*s,ry:4.4*s,h:29*s,solid:1};},
  // a gingerbread man who came off worst
  xginger(b,D,R,s){const P=D.P;pContact(b,0,1*s,15*s,4*s);b.save();b.scale(s,s);b.lineJoin=b.lineCap='round';const bd=()=>{b.beginPath();b.moveTo(-5,-20);b.bezierCurveTo(-17,-22,-18,-13,-9,-13.5);b.bezierCurveTo(-9,-8,-14,-3,-12,0);b.bezierCurveTo(-9,2.4,-4,0,-2,-5);b.lineTo(2,-5.5);b.lineTo(3.4,-3.4);b.lineTo(5.4,-5.6);b.lineTo(7.4,-3.8);b.lineTo(9,-7);b.bezierCurveTo(8,-10,8,-12,9,-13.5);b.bezierCurveTo(18,-13,17,-22,5,-20);b.bezierCurveTo(13,-26,9,-38,0,-38);b.bezierCurveTo(-9,-38,-13,-26,-5,-20);b.closePath();};
    b.save();b.translate(2,0.8);bd();b.fillStyle='#6a3418';b.fill();b.lineWidth=1.9;b.strokeStyle=P.ink;b.stroke();b.restore();gcV(b,bd,'#c67a3c',-38,1,14,1.9);b.strokeStyle='#fff6ea';b.lineWidth=1.4;for(const pts of [[-15,-19,-13.6,-16,-15,-14.4],[13.4,-19.4,15,-17,13.4,-14.4],[-12,-3.4,-9.4,-2.4,-7,-3.8]]){b.beginPath();b.moveTo(pts[0],pts[1]);b.quadraticCurveTo(pts[2],pts[3],pts[4],pts[5]);b.stroke();}
    for(const [y,c] of [[-17,'#e23c4c'],[-12,'#3cb46a']]){b.fillStyle=c;b.beginPath();b.arc(0,y,1.6,0,TAU);b.fill();b.lineWidth=0.9;b.strokeStyle=P.ink;b.stroke();}
    b.restore();return {rx:13*s,ry:4*s,h:38*s,solid:1,live:'xginger'};}
});
const XEYES=[[-13,-26,3.4],[12,-29,3.6],[-7,-44,3.1],[9,-51,3],[-2,-64,2.8],[4,-79,2.4]];
function xBow(c,rb,k){for(const sd of [-1,1]){gcV(c,()=>{c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(sd*7*k,3*k,sd*10*k,4*k);c.lineTo(sd*7.5*k,0.4*k);c.closePath();},dMix(rb,'#1c0a3c',0.2),-1,4,6,1.2);gcV(c,()=>{c.beginPath();c.moveTo(0,0);c.bezierCurveTo(sd*2*k,-9*k,sd*12*k,-10*k,sd*10.5*k,-3*k);c.quadraticCurveTo(sd*7*k,1.4*k,0,0);c.closePath();},rb,-8*k,1,8,1.5);c.fillStyle='rgba(20,4,40,0.4)';c.beginPath();c.ellipse(sd*6.4*k,-3.7*k,2.4*k,1.3*k,sd*0.4,0,TAU);c.fill();}gcV(c,()=>{c.beginPath();c.arc(0,-0.6,2.7*k,0,TAU);},rb,-3,2,3,1.4);}
// one bauble that watches: whoever is nearest, or the mouse
function xEye(c,x,y,r,lx,ly,op,ir,ink){c.fillStyle='#fffbe8';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.save();c.clip();const px=x+lx*r*0.42,py=y+ly*r*0.42;c.fillStyle=ir;c.beginPath();c.arc(px,py,r*0.58,0,TAU);c.fill();c.fillStyle=ink;c.beginPath();c.arc(px,py,r*0.3,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(px-r*0.2,py-r*0.24,r*0.15,0,TAU);c.fill();
  if(op<1){c.fillStyle='#d9a58c';c.fillRect(x-r-1,y-r-1,r*2+2,(r*2+1)*(1-op));}c.restore();c.lineWidth=Math.max(0.8,r*0.3);c.strokeStyle=ink;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();}
const xLook=(p,yy)=>{let tx,ty;if(MOUSE.x>-5e3){tx=MOUSE.x;ty=MOUSE.y;}else{const q=playerPos();tx=q.px;ty=q.py;}const dx=tx-p.x,dy=ty-(p.y+yy*p.s),d=Math.hypot(dx,dy)||1,m=Math.min(1,d/60);return [dx/d*m,dy/d*m];};
Object.assign(PLIVE,{
  xtree(c,p,t,P){c.save();c.scale(p.s,p.s);c.rotate(0.07);const [lx,ly]=xLook(p,-50);
    [[-24,-19,0],[1,-22,1],[22,-22,2],[-19,-40,3],[17,-42,0],[1,-41,2],[-12,-56,1],[11,-62,3],[-5,-74,0]].forEach(([x,y,k],i)=>{const on=Math.sin(t*4.2+i*2.3)>-0.25&&!(i===4&&Math.sin(t*31)>0.1),cl=['#ffce4a','#ff5a6a','#6fd8ff','#ff8ad0'][k];if(on){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.75;c.drawImage(glowSpr(cl),x-8,y-8,16,16);c.restore();}c.fillStyle=on?dMix(cl,'#ffffff',0.4):dMix(cl,'#1a0a30',0.45);c.beginPath();c.ellipse(x,y,1.7,2.3,0,0,TAU);c.fill();c.lineWidth=0.9;c.strokeStyle=P.ink;c.stroke();});
    p.ey.forEach(([x,y,r],i)=>{const bl=(t*0.37+i*0.31)%1,op=bl>0.95?0.1:1;c.strokeStyle='#ffce4a';c.lineWidth=1.3;c.beginPath();c.moveTo(x,y-r-1.6);c.lineTo(x,y-r);c.stroke();xEye(c,x,y,r,lx,ly,op,['#b8283a','#3a9ad8','#7a4ad8'][i%3],P.ink);});c.restore();},
  xgift(c,p,t,P){c.save();c.scale(p.s,p.s);const h=p.gh,[lx,ly]=xLook(p,-h);
    if(p.v===2){// a green hand that waves, then feels about for the edge
      const a=Math.sin(t*2.4+p.ph),b=Math.max(0,Math.sin(t*0.7+p.ph)),x=3+a*3,y=-h-13-b*5;gcLine(c,P,[4,-h-1,8-a*3,-h-9,x,y],3.4,'#8fc24a');const F=[-1.5,-0.55,-0.02,0.5].map((q0,k)=>{const q=q0+a*0.2+Math.sin(t*9+k)*0.1*b,l=k?10.5-Math.abs(k-2):7.5;return [x+Math.sin(q)*2.4,y-Math.cos(q)*2.4,x+Math.sin(q)*l*0.6,y-Math.cos(q)*l*0.6,x+Math.sin(q*1.35+0.05)*l,y-Math.cos(q*1.35)*l];});c.lineCap='round';for(const [lw,cl] of [[4.4,P.ink],[2.3,'#8fc24a']]){if(cl!==P.ink){c.fillStyle=P.ink;c.beginPath();c.ellipse(x,y,4.6,4.2,0,0,TAU);c.fill();}c.lineWidth=lw;c.strokeStyle=cl;for(const f of F){c.beginPath();c.moveTo(f[0],f[1]);c.quadraticCurveTo(f[2],f[3],f[4],f[5]);c.stroke();}}c.fillStyle='#8fc24a';c.beginPath();c.ellipse(x,y,3.3,2.9,0,0,TAU);c.fill();c.fillStyle='#d8f09a';for(const f of F){c.beginPath();c.arc(f[4],f[5],0.8,0,TAU);c.fill();}}
    else{// the lid rides up now and then: v 1 is lived in, v 9 can hardly hold it
      const M=p.v===9,o=p.open?1:M?0.35+0.3*Math.sin(t*3.1)+Math.max(0,Math.sin(t*1.3))*0.5:clamp(Math.sin(t*1.1+p.ph)*2.2-0.9,0,1),up=o*(M?5:6.5),w=M?17:15;
      if(up>0.4){c.fillStyle=M?'#fff2a0':'#1a0626';c.beginPath();c.moveTo(-w+1,-h);c.lineTo(-w+4,-h-up);c.lineTo(w+3,-h-up-1);c.lineTo(w,-h);c.closePath();c.fill();if(!M&&up>2.4)for(const x of [-4.5,4])xEye(c,x,-h-up*0.46,Math.min(2.7,up*0.44),lx,ly,1,'#ffb02a',P.ink);}
      if(M&&!p.open){c.save();c.globalCompositeOperation='lighter';for(let k=0;k<5;k++){const a=-0.8+k*0.4+Math.sin(t*0.9+k)*0.12,l=26+Math.sin(t*2.7+k*2)*7;const g=c.createLinearGradient(0,-h-3,Math.sin(a)*l,-h-3-Math.cos(a)*l);g.addColorStop(0,'rgba(255,240,150,'+(0.3+0.35*o)+')');g.addColorStop(1,'rgba(255,200,80,0)');c.fillStyle=g;c.beginPath();c.moveTo(-3,-h-2);c.lineTo(Math.sin(a-0.13)*l,-h-3-Math.cos(a-0.13)*l);c.lineTo(Math.sin(a+0.13)*l,-h-3-Math.cos(a+0.13)*l);c.lineTo(3,-h-2);c.closePath();c.fill();}c.restore();}
      if(!p.open){c.save();c.translate(2,-h-up);c.rotate((M?0.05:-0.09)*o);gcV(c,()=>{c.beginPath();c.moveTo(w,-3);c.lineTo(w+dq,-7.6);c.lineTo(w+dq,-2.6);c.lineTo(w,2.6);c.closePath();},dMix(p.cl,'#1c0a3c',0.36),-8,3,5,1.7);gcV(c,()=>{c.beginPath();c.moveTo(-w-4,-3);c.lineTo(-w+dq-4,-7.6);c.lineTo(w+dq,-7.6);c.lineTo(w,-3);c.closePath();},dMix(p.cl,'#ffffff',0.36),-8,-3,w,1.7);gcV(c,()=>{c.beginPath();c.rect(-w-4,-3,w*2+4,5.6);},dMix(p.cl,'#ffffff',0.1),-3,3,w,1.9);gcV(c,()=>{c.beginPath();c.rect(-5,-3,6,5.6);},p.rb,-3,2,3,1.2);c.translate(1,-6);xBow(c,p.rb,M?1.25:1);c.restore();
        if(M){// a mouth in the paper: it knows what it has
          const g=0.5+0.5*Math.sin(t*2.1);c.fillStyle='#3a0a2a';c.strokeStyle=P.ink;c.lineWidth=1.4;const mo=()=>{c.beginPath();c.moveTo(-10,-9);c.quadraticCurveTo(0,-5.4,10,-9.6);c.quadraticCurveTo(6,-1.6+g,0,-1.6+g);c.quadraticCurveTo(-6,-1.6+g,-10,-9);c.closePath();};mo();c.fill();c.save();c.clip();c.fillStyle='#fff6d8';for(let k=0;k<5;k++){const x=-7.6+k*3;c.beginPath();c.moveTo(x,-10);c.lineTo(x+2.8,-10);c.lineTo(x+1.4,-4.9+Math.abs(k-2.5)*-0.5);c.closePath();c.fill();c.lineWidth=0.5;c.stroke();}c.restore();mo();c.lineWidth=1.4;c.stroke();for(const x of [-7,6.4])xEye(c,x,-15.4,3.5,lx,ly,(t*0.41+0.2)%1>0.95?0.1:1,'#ff8a1a',P.ink);}}
      else{const u=p.open.t;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=Math.max(0,1-u/0.9);c.drawImage(glowSpr('#ffe27a'),-40,-h-44,80,80);c.restore();c.save();c.translate(2+u*52,-h-u*92+u*u*120);c.rotate(u*7);c.globalAlpha=clamp(2-u*2,0,1);gcV(c,()=>{rr(c,-w-2,-5,w*2+4,7,1);},p.cl,-5,2,w,1.9);c.translate(0,-6);xBow(c,p.rb,1.25);c.restore();}}
    c.restore();},
  xbottle(c,p,t,P){const u=(t*0.7+p.ph)%1,s=p.s;c.fillStyle='#e0a04a';c.beginPath();c.ellipse(25*s,(-5+u*u*7)*s,1.3*s,(1.5+u)*s,0,0,TAU);c.fill();c.lineWidth=0.8*s;c.strokeStyle=P.ink;c.stroke();
    for(let k=0;k<3;k++){const v=(t*0.4+k/3)%1;c.strokeStyle=dA('#c6f06a',0.5*Math.sin(v*Math.PI));c.lineWidth=1.3*s;c.beginPath();const y=(-14-v*22)*s;c.moveTo((20+Math.sin(v*7+k)*3)*s,y);c.quadraticCurveTo((25+Math.sin(v*7+k)*3)*s,y-4*s,(21+Math.sin(v*7+k+1)*3)*s,y-8*s);c.stroke();}},
  xginger(c,p,t,P){c.save();c.scale(p.s,p.s);const z=(t*0.5+p.ph)%4,cry=z<2.6;c.strokeStyle='#fff6ea';c.lineWidth=1.5;c.beginPath();c.moveTo(-6,-32);c.lineTo(-2.6,-28.6);c.moveTo(-2.6,-32);c.lineTo(-6,-28.6);c.stroke();const [lx,ly]=xLook(p,-30);xEye(c,4,-30.2,2.7,lx,ly,1,'#6a3a1a',P.ink);c.strokeStyle='#fff6ea';c.lineWidth=1.4;c.beginPath();const q=Math.sin(t*14)*0.5*(cry?1:0);c.moveTo(-4.4,-23.2+q);c.quadraticCurveTo(0,-27.4,4.4,-23.2-q);c.stroke();if(cry){const u=(t*1.4)%1;c.fillStyle='#8fe0ff';c.beginPath();c.arc(5.6+u*2,-27.6+u*20,1.2,0,TAU);c.fill();}
    // the leg is over there, still trying
    c.save();c.translate(15,-1.6);c.rotate(-0.3+Math.max(0,Math.sin(t*6))*0.5*(z>2.6?1:0.15));gcV(c,()=>{rr(c,-1,-3.4,11,6,2.8);},'#c67a3c',-3,3,6,1.4);c.strokeStyle='#fff6ea';c.lineWidth=1.1;c.beginPath();c.moveTo(6.4,-2.2);c.lineTo(6.4,1.8);c.stroke();c.restore();c.restore();}
});
const dq=8;
/* thrown freight: flies in an arc to its spot, lands with a hop and stays as an ordinary thing on the ground */
function dropStep(p,dt){const d=p.drop;d.t+=dt;const u=d.t/d.T;if(u<1){p.x=lerp2(d.x0,p.tx,u);d.z=d.z0*(1-u)+Math.sin(u*Math.PI)*d.h;d.rot=(1-u)*d.tn;return;}
  if(!d.hit){d.hit=1;p.x=p.tx;p.qv+=5;burst(p.x,p.y-2,'#c8b898',7,'smoke',130);if(typeof ashKick==='function')ashKick(p.x,p.y,90,180,0);SFX.giftDrop(p.x,p.mag?2:p.kind==='xtree'?1:p.kind==='xbottle'?3:0);if(p.kind==='xtree'&&G)G.shake=Math.max(G.shake||0,0.3);}
  const v=(d.t-d.T)/0.24;d.rot=Math.sin(Math.min(1,v)*Math.PI)*0.09*Math.sign(d.tn);d.z=Math.sin(Math.min(1,v)*Math.PI)*p.h*0.16;if(v>=1){p.solid=d.solid;p.drop=null;p.qv+=3;}}
function dropDraw(c,p,t){const d=p.drop,P=dimNow().P,sh=clamp(1-d.z/(H*0.5),0.15,1);c.fillStyle=dA(P.s0,0.3*sh);c.beginPath();c.ellipse(p.x,p.y+1,(p.rx+4)*sh,(p.ry+2)*sh,0,0,TAU);c.fill();c.save();c.translate(p.x,p.y-d.z-p.h*0.45);c.rotate(d.rot);c.translate(0,p.h*0.45);c.drawImage(p.spr,-p.ox,-p.oy,p.bw,p.bh);if(p.live)PLIVE[p.live](c,p,t,P);c.restore();}
// the haul: where each piece ends up, when it goes overboard (0..1 of the slide) and what it is
const XHAUL=[['xtree',0.2,-34,0.1],['xgift',0.315,-6,0.3,{cl:'#6a5af0',rb:'#ffce4a',v:1}],['xgift',0.12,-8,0.05,{cl:'#ff8ad0',rb:'#fff4e0',v:0}],['xgift',0.665,-2,0.72,{cl:'#7a2ad8',rb:'#ffd23a',v:9}],['xgift',0.79,-40,0.85,{cl:'#4ad0c0',rb:'#e23c4c',v:2}],['xcane',0.405,-52,0.45],['xbottle',0.885,-10,0.95],['xwheel',0.06,-46,0],['xginger',0.735,-62,0.6]];
const XHAUL_N=new Set([0,1,3,4,5]);
function haulDrop(A,sl,x,gy,k){const D=dimNow(),hz=afy();XHAUL.forEach(([kind,fx,dy,at,sp],i)=>{if(sl<at||A.hd&&A.hd[i])return;(A.hd||(A.hd={}))[i]=1;if(W<700&&!XHAUL_N.has(i))return;const y=Math.min(H-24,gy+dy*Math.min(1,H/800)),s=Math.max(0.7,Math.min(1.5,H/620))*(0.65+dDepth(y,hz,H)*0.75)*Math.min(1,0.55+W/2000)*(kind==='xtree'?1.12:1),p=propMake(D,dRng(D.seed+i*71+9),kind,W*fx,y,s,sp),dx=W*fx-x;
  p.tx=p.x;p.popped=1;p.drop={t:0,T:0.42+Math.min(0.25,Math.abs(dx)/W*0.5),x0:x-dx*0.05,z0:40*k,h:H*(0.16+0.09*srand(i*3.7)),tn:(dx<0?-1:1)*(kind==='xtree'?-0.9:TAU*(1+(i%2))),rot:0,z:0,solid:p.solid};p.solid=0;p.x=x;
  // whatever was standing there before is knocked out of the way
  for(const o of WPROP.list)if(!o.tx&&!o.fly&&!o.shat&&!o.burn&&Math.abs(o.x-p.tx)<(o.rx+p.rx)*(p.mag?1.5:1)&&o.y-y>-(o.ry+p.ry+8)&&o.y-y<(p.mag?90:o.ry+p.ry+22)){const sd=Math.sign(o.x-p.tx)||1;o.fly={vx:sd*rand(500,800),vz:rand(300,420),z:0,rot:0,vr:sd*rand(5,9),bounce:0};o.solid=0;o.soft=0;}
  WPROP.list.push(p);});}

/* the track: two ruts torn by the wheels, a crater where the nose went in, and the soil it pushed ahead of it */
function skidPaint(c,s,t){const L=s.pts,n=L.length;if(n<2)return;const {dirt,lite,deep,wall,line}=scarPal(s),k=s.k,x0=L[0][0],x1=L[n-1][0],y=s.y,R=i=>srand(i*1.31+s.seed%977);c.save();c.lineJoin=c.lineCap='round';
  const rib=(yy,w,off,rough)=>{const a=[],b=[];for(let i=0;i<n;i++){const [x,q]=L[i],e=Math.min(1,(i+1)/3,(n-i)/2),j=(R(i*3+off)-0.5)*rough;a.push([x,yy+q-y-(w+j)*e]);b.push([x,yy+q-y+(w-j*0.7)*e]);}c.beginPath();a.forEach(([x,Y],i)=>i?c.lineTo(x,Y):c.moveTo(x-w,Y+w));b.reverse().forEach(([x,Y])=>c.lineTo(x,Y));c.closePath();};
  // the whole strip is scuffed and darker
  c.globalAlpha=0.34;c.fillStyle=line;rib(y-4.5*k,12*k,1,6*k);c.fill();c.globalAlpha=1;
  // cross scratches where the sleepers of light used to be
  c.lineWidth=1.5*k;for(let i=1;i<n-1;i+=2){c.strokeStyle=dA(deep,0.28);c.beginPath();c.moveTo(L[i][0]-3*k,L[i][1]-9*k);c.lineTo(L[i][0]+3*k,L[i][1]-1*k);c.stroke();}
  for(const [yy,w,o] of [[y-11*k,2.4*k,5],[y+1*k,3.7*k,9]]){// each rut: thrown up lip, dark cut, lit near wall
    c.fillStyle=dirt;rib(yy,w*2.05,o,w*1.7);c.fill();c.lineWidth=Math.max(1,0.5*k);c.strokeStyle=dA(line,0.7);c.stroke();c.fillStyle=lite;rib(yy-w*1.05,w*0.55,o+1,w*0.7);c.fill();c.fillStyle=wall;rib(yy,w*1.08,o+2,w*0.5);c.fill();c.fillStyle=deep;rib(yy-w*0.3,w*0.62,o+3,w*0.4);c.fill();c.fillStyle=dA(lite,0.6);rib(yy+w*1.02,w*0.17,o+4,w*0.2);c.fill();}
  // the first touch
  const cr=(r,f,dy)=>{c.beginPath();for(let i=0;i<=16;i++){const a=i/16*TAU,q=r*(0.9+0.2*R(i%16+40));c.lineTo(x0+Math.cos(a)*q,y-4*k+dy+Math.sin(a)*q*0.34);}c.closePath();c.fillStyle=f;c.fill();};cr(21*k,dirt,0);c.lineWidth=Math.max(1,0.5*k);c.strokeStyle=dA(line,0.7);c.stroke();cr(17.5*k,lite,-1*k);cr(16.5*k,wall,0.6*k);cr(11.5*k,deep,-0.6*k);
  // clods and the things that came off him: pine needles, red paint, coal, broken baubles, snow
  const m=Math.round((x1-x0)/(5*k));for(let i=0;i<m;i++){const u=R(i+100),x=x0+(x1-x0)*((i+u)/m),sd=R(i+200)<0.5?-1:1,yy=y-5*k+sd*(10+R(i+300)*10)*k*(sd<0?0.8:1),r=(0.9+R(i+400)*1.7)*k,z=Math.floor(R(i+500)*10);
    if(z<5){c.fillStyle=dA(line,0.45);c.beginPath();c.ellipse(x+0.6*k,yy+r*0.6,r*1.2,r*0.6,0,0,TAU);c.fill();c.fillStyle=dirt;c.beginPath();c.ellipse(x,yy,r*1.1,r*0.8,u,0,TAU);c.fill();c.fillStyle=lite;c.beginPath();c.ellipse(x-r*0.25,yy-r*0.3,r*0.5,r*0.28,u,0,TAU);c.fill();}
    else if(z<7){c.strokeStyle=z<6?'#2f9a5a':'#1f6a4a';c.lineWidth=0.6*k;for(let q=0;q<3;q++){const a=u*6+q*0.9;c.beginPath();c.moveTo(x+q*k,yy);c.lineTo(x+q*k+Math.cos(a)*3*k,yy+Math.sin(a)*1.4*k);c.stroke();}}
    else if(z===7){c.fillStyle='#e23c4c';c.beginPath();c.moveTo(x-1.6*k,yy);c.lineTo(x+0.4*k,yy-1.2*k);c.lineTo(x+1.7*k,yy+0.4*k);c.closePath();c.fill();c.lineWidth=0.4*k;c.strokeStyle=deep;c.stroke();}
    else if(z===8){const cl=['#ffce4a','#6fd8ff','#ff8ad0'][i%3];c.fillStyle=cl;c.beginPath();c.arc(x,yy,1.6*k,0.4,Math.PI+0.9);c.closePath();c.fill();c.lineWidth=0.45*k;c.strokeStyle=deep;c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(x-0.5*k,yy+0.4*k,0.35*k,0,TAU);c.fill();}
    else{c.fillStyle=dA('#f4faff',0.85);c.beginPath();c.ellipse(x,yy,r*1.7,r*0.7,0,0,TAU);c.fill();}}
  // the heap the engine pushed in front of itself
  const hp=Math.min(1,(x1-x0)/(W*0.12)),hx=x1+4*k;if(hp>0.1){for(let i=0;i<13;i++){const a=i/12,x=hx+(a-0.35)*26*k,h=(Math.sin(Math.min(1,a*1.15)*Math.PI)*8+2)*k*hp,yy=y-5*k+Math.cos(i*2.4)*5*k,r=(3+R(i+700)*2.6)*k*(0.6+0.4*hp);c.fillStyle=dirt;c.beginPath();c.ellipse(x,yy-h*0.5,r*1.2,r,0,0,TAU);c.fill();c.lineWidth=Math.max(1,0.45*k);c.strokeStyle=dA(line,0.75);c.stroke();c.fillStyle=lite;c.beginPath();c.ellipse(x-r*0.25,yy-h*0.5-r*0.38,r*0.7,r*0.34,-0.2,0,TAU);c.fill();c.fillStyle=dA(deep,0.22);c.beginPath();c.ellipse(x+r*0.3,yy-h*0.5+r*0.45,r*0.8,r*0.35,0,0,TAU);c.fill();}}
  c.restore();}

// the track is painted once it has grown a little further, not every frame: it is some two hundred shapes
function skidDraw(c,s,t){if(c!==ctx)return skidPaint(c,s,t);const n=s.pts.length;if(n<2)return;const now=performance.now(),k=s.k,x=s.pts[0][0]-48*k,y=s.y-62*k,w=W+30-x,h=110*k;let S=s._cv;if(!S||S.d!==DPR||S.w<w-1)S=s._cv={c:document.createElement('canvas'),n:0,at:0,d:DPR,w};
  if(S.n!==n&&now-S.at>(PERF.q?90:55)){S.n=n;S.at=now;const cw=Math.ceil(w*DPR),ch=Math.ceil(h*DPR);if(S.c.width!==cw||S.c.height!==ch){S.c.width=cw;S.c.height=ch;}const b=S.c.getContext('2d');b.setTransform(1,0,0,1,0,0);b.clearRect(0,0,cw,ch);b.setTransform(DPR,0,0,DPR,-x*DPR,-y*DPR);skidPaint(b,s,t);}
  c.drawImage(S.c,x,y,S.c.width/DPR,S.c.height/DPR);}
// what moves on the freight (eyes, bulbs, lids) is a small film too; half width, half height, middle
const LBOX={jug:[30,38,0,-54],robot:[46,46,0,-28],xtree:[44,60,0,-46],xgift:[44,56,3,-44],xginger:[34,28,4,-20]};
function liveDraw(c,p,t,P){const B=LBOX[p.live];if(!B||c!==ctx||p.open)return PLIVE[p.live](c,p,t,P);const s=p.s||1,S=animSpr(p,'lv',DW.seed,24,B[0]*s,B[1]*s,DPR,b=>{b.translate(-B[2]*s,-B[3]*s);b.lineCap=b.lineJoin='round';PLIVE[p.live](b,p,t,P);});c.save();c.translate(B[2]*s,B[3]*s);animBlit(c,S);c.restore();}

/* the landing itself: nose first, a long slide with sparks, one sip for the shock, and off again */
LAND.santa={hit:0.98,max:2.75,cut:1,hitFx(g,px,fy,P){landDust(g,px,fy,1.2);burst(px,fy-6,'#ffe9b0',8,'star',280);},
  draw(c,u,q,v,A,t,g,px,fy,P){const uc=0.34,SL=0.92,k0=rideK()*RIDES.santa.s,k1=k0*0.68,gy=fy-46*Math.min(1,H/800),xa=W*0.36,xb=W*0.62,d=clamp(u/uc,0,1),w=Math.max(0,u-uc),sl=clamp(w/SL,0,1),es=1-Math.pow(1-sl,2.5),go=Math.max(0,w-1.42),G2=SANTA_GAG;
    let x,y,rot,k;const seatY=r=>gy-(23.5*Math.cos(r)+96*Math.max(0,Math.sin(r)))*k1;
    if(w<=0){const e=d*d;k=lerp2(k0,k1,e);rot=0.46*smooth(d);x=lerp2(W*0.5,xa,e);y=lerp2(H*0.34,seatY(0.46),e);}
    else if(go<=0){const shk=(1-sl)*(1-sl);k=k1;rot=0.46*Math.pow(1-Math.min(1,w/0.34),2)+0.055*(1-Math.min(1,Math.max(0,w-SL)/0.12))+Math.sin(w*41)*0.03*shk+(w>SL?Math.sin((w-SL)*16)*0.05*Math.exp(-(w-SL)*7):0);x=lerp2(xa,xb,es);y=seatY(rot)-Math.abs(Math.sin(w*19))*9*shk*k1*0.5;}
    else{const f=go*go;k=lerp2(k1,k0,Math.min(1,go*1.1));rot=-0.3*smooth(Math.min(1,go/0.35));x=xb+W*0.12*go+W*1.1*f;y=seatY(0)-H*0.1*smooth(Math.min(1,go/0.4))-H*0.62*f;}
    if(w>0){
      if(!A.cr){A.cr=1;SFX.crash();SFX.skid(SL);g.shake=Math.max(g.shake||0,0.75);const nx=xa+60*k1;landDust(g,nx,gy,2);burst(nx,gy-20,'#ffce4a',14,'star',420);burst(nx,gy-10,'#8a7a9a',12,'smoke',260);ashKick(nx,gy,300,400,0);const s=scarAdd('skid',xa,gy,1);s.k=Math.min(2.6,k1*0.8);A.sk=s;}
      const s=A.sk;if(s&&sl<=1&&!A.end){const lx=s.pts.length?s.pts[s.pts.length-1][0]:-1e9,nx=x+84*k1*Math.min(1,w/0.25+0.35);let from=lx<-1e8?xa-20*k1:lx;for(let X=from+(lx<-1e8?0:7*s.k);X<=nx;X+=7*s.k)s.pts.push([X,gy+(srand(X*0.37+s.seed%53)-0.5)*1.8*s.k,14*s.k,s.t]);
        g.shake=Math.max(g.shake||0,0.3*(1-sl));haulDrop(A,es,x-30*k1,gy,k1);
        // sparks under the wheels, dirt from under the nose
        A.sp=(A.sp||0)+(g._adt||0.016);if(A.sp>0.03&&sl<0.93){A.sp=0;for(const o of [-70,0,45])if(Math.random()<0.7)burst(x+o*k1,gy-2,Math.random()<0.5?'#ffd25a':'#ff8a3a',2,'ember',260*(1.2-sl));burst(x+92*k1,gy-6,s.col?dMix(s.col,'#2a1430',0.2):'#8a7a6a',2,'dot',300*(1.2-sl));if(Math.random()<0.6)burst(x-80*k1,gy-4,'#c8b898',1,'smoke',90);}
        if(sl>=1){A.end=1;haulDrop(A,1,x-30*k1,gy,k1);landDust(g,x+90*k1,gy,0.6);SFX.giftDrop(x,1);}}
      if(go>0&&!A.of){A.of=1;SFX.hoho&&SFX.hoho();landDust(g,x-60*k1,gy,0.9);}}
    // the driver: glares at us, takes one for the shock, grins and goes
    G2.look=w>0.15?smooth(clamp((w-0.15)/0.2,0,1))*(1-smooth(clamp((w-SL)/0.1,0,1))*0.9)*(1-0)+smooth(clamp((w-1.36)/0.1,0,1)):0;G2.sip=smooth(clamp((w-SL)/0.1,0,1))*(1-smooth(clamp((w-1.32)/0.1,0,1)));G2.grin=smooth(clamp((w-1.4)/0.12,0,1));G2.glint=clamp((w-1.46)/0.4,0,1);G2.look=Math.min(1,G2.look);
    if(x<W*1.6){if(w>0&&go<0.3){c.fillStyle=dA(P.s0,0.3*(1-go/0.3));c.beginPath();c.ellipse(x,gy+2,100*k1,7*k1,0,0,TAU);c.fill();}
      c.save();c.translate(x,y);c.scale(k/k0,k/k0);c.translate(-x,-y);drawRide(c,t,A.tt+u,x,y,rot,'santa',P,w<=0);c.restore();}
    // steam hissing from the stuck engine
    if(w>SL*0.7&&go<=0)for(let i=0;i<6;i++){const z=(w*1.5+i/6)%1;c.fillStyle='rgba(255,255,255,'+0.5*(1-z)+')';c.beginPath();c.arc(x+(70+Math.sin(i*4)*12+z*10)*k1,gy-(26+z*34)*k1,(3+z*8)*k1,0,TAU);c.fill();}
    // the green present has legs and plans of its own
    if(w>0.3){const r=w-0.3,T=0.5,z=Math.min(1,r/T),run=Math.max(0,r-T),X=W*0.5-W*0.1*z-run*W*0.5,Y=lerp2(gy-60*k1,fy-4,z*z)-Math.sin(z*Math.PI)*H*0.16;if(X>-60){c.save();c.translate(X,Y-(run?Math.abs(Math.sin(w*22))*7+11:0));c.rotate(z<1?z*-TAU:0);c.scale(2.3,2.3);if(run)for(const sd of [-1,1])gcLine(c,P,[sd*3,0,sd*3+Math.sin(w*26+sd*1.5)*3,3,sd*3+Math.sin(w*26+sd*1.5)*5,6],1.7,'#2a1a3a');gcV(c,()=>{c.beginPath();c.rect(-7,-13,14,13);},'#3cb46a',-13,0,7,1.5);c.fillStyle='#fff4e0';c.fillRect(-1.5,-12.4,3,12);c.fillRect(-6.3,-8,12.6,2.5);for(const e of [-3.8,2.5])xEye(c,e,-9,2.3,-0.8,0,1,'#e8a020',P.ink);c.save();c.translate(0,-13);xBow(c,'#fff4e0',0.6);c.restore();c.restore();}}
    if(u>uc||v>=0){const T=clamp((u-uc)/(0.98-uc),0,1),s0x=xa-12*k1,s0y=gy-60*k1,[sx,sy]=landSq(v,1.2),s=RIDES.santa.q+(1-RIDES.santa.q)*T;landWiz(c,t,g,px,fy,v<0?(s0x-px)*(1-T):0,v<0?(s0y+30-fy)*(1-T)-Math.sin(T*Math.PI)*H*0.34:0,v<0?T*TAU*2:0,s*sx,s*sy);}}};

/* opening it: the lid goes, a skill climbs out of the light and flies to its place on the bar */
const XF={list:[],hot:0};
const xmasAt=(x,y)=>{let b=null,bd=1e9;for(const p of WPROP.list){if(!p.tx||p.drop||p.fly||p.shat||p.burn||p.lift||p.open)continue;const d=Math.hypot(x-p.x,(y-(p.y-p.h*0.45))*0.85),r=Math.max(p.mag?40:28,p.h*0.6);if(d<r&&(p.mag?d-50:d)<bd){b=p;bd=p.mag?d-50:d;}}return b;};
// the heart that jumps out of the gift: stitched, one eye bigger than the other, still beating and glad to be out
function xHeart(c,x,y,r,t){const b=1+0.09*Math.max(0,Math.sin(t*9)),s=r*2*b;hudHeart(x,y-s/2,s,true);if(r<9)return;c.save();c.translate(x,y-r*0.08);c.scale(b,b);c.lineCap=c.lineJoin='round';
  for(const [ex,ey,er,ph] of [[-0.34,-0.2,0.25,0],[0.32,-0.16,0.18,1.3]]){c.fillStyle='#fffdf0';c.strokeStyle=C.ink;c.lineWidth=Math.max(1,r*0.07);c.beginPath();c.arc(ex*r,ey*r,er*r,0,TAU);c.fill();c.stroke();c.fillStyle=C.ink;c.beginPath();c.arc((ex+Math.cos(t*3+ph)*0.08)*r,(ey+Math.sin(t*4+ph)*0.08)*r,er*r*0.42,0,TAU);c.fill();}
  c.fillStyle='#4a0618';c.lineWidth=Math.max(1,r*0.07);c.beginPath();c.moveTo(-r*0.36,r*0.16);c.quadraticCurveTo(0,r*0.28,r*0.36,r*0.14);c.quadraticCurveTo(r*0.08,r*0.66,-r*0.36,r*0.16);c.closePath();c.fill();c.stroke();
  c.fillStyle='#fff4d8';for(const k of [-0.2,-0.02,0.16]){c.beginPath();c.moveTo((k-0.07)*r,r*0.21);c.lineTo((k+0.07)*r,r*0.21);c.lineTo(k*r,r*0.34);c.closePath();c.fill();}
  c.strokeStyle='#5a0a20';c.lineWidth=Math.max(0.8,r*0.045);c.beginPath();c.moveTo(r*0.5,-r*0.56);c.lineTo(r*0.74,-r*0.1);for(const k of [0.2,0.5,0.8]){const sx=r*(0.5+0.24*k),sy=r*(-0.56+0.46*k);c.moveTo(sx-r*0.1,sy+r*0.05);c.lineTo(sx+r*0.1,sy-r*0.05);}c.stroke();c.restore();}
function xmasClick(x,y){const g=G,p=xmasAt(x,y);if(!p)return;if(!p.mag){p.qv+=5;SFX.giftDrop(p.x,p.kind==='xbottle'?3:p.kind==='xtree'?1:0);if(p.kind==='xtree')burst(p.x,p.y-p.h*0.6,'#eef6ff',9,'dot',150);else burst(p.x,p.y-p.h*0.6,p.cl||'#ffce4a',5,'star',170);return;}
  // a wounded player gets a heart, a healthy one a random skill
  const heal=g.hp<g.maxHp,id=heal?'hp':ACTIVE[Math.floor(Math.random()*ACTIVE.length)],col=heal?'#ff5a7a':SKILL_COL[id];p.open={t:0};p.qv+=7;p.solid=0;if(heal)g.hp=Math.min(g.maxHp,g.hp+1);else{skSaw(id);g.act[id]=(g.act[id]||0)+1;g.ch[id]=(g.ch[id]||0)+1;}XF.list.push({id,t:0,x:p.x,y:p.y-p.h*0.6,g});SFX.giftOpen(p.x);
  burst(p.x,p.y-p.h*0.6,'#ffe27a',22,'star',420);burst(p.x,p.y-p.h*0.6,col,16,'star',340);for(const c of ['#ff5a7a','#6fd8ff','#7ae08a'])burst(p.x,p.y-p.h*0.7,c,7,'dot',380);g.rings.push(ring(p.x,p.y-p.h*0.5,120,'#ffe27a',0.45,7));g.shake=Math.max(g.shake||0,0.2);g.floats.push(ft(p.x,p.y-p.h-150,heal?'+1 ♥':upName(id),col,28));}
function xmasOver(t,dt){const g=G;let any=0;for(const p of WPROP.list){if(!p.mag)continue;any=1;if(p.open){p.open.t+=dt;if(p.open.t>1.4&&!p.burn){p.gone=1;burst(p.x,p.y-10,'#c8b898',8,'smoke',120);}continue;}if(p.drop)continue;
    // it hops for attention, a bit higher when the pointer is near
    p.hop=(p.hop==null?0.8:p.hop)-dt;if(p.hop<=0){p.hop=rand(1.3,2.2);p.qv-=4.5;burst(p.x+rand(-p.rx,p.rx),p.y-p.h*rand(0.4,1),'#ffe27a',3,'star',110);}}
  const hot=any&&g&&g.state==='play'&&MOUSE.x>-5e3&&(q=>q&&q.mag)(xmasAt(MOUSE.x,MOUSE.y))?1:0;if(hot!==XF.hot){XF.hot=hot;cv.style.cursor=hot?'pointer':'';}
  if(!XF.list.length)return;XF.list=XF.list.filter(f=>f.g===g&&f.t<1.5);for(const f of XF.list){f.t+=dt;const hp=f.id==='hp',i=ACTIVE.indexOf(f.id),n=ACTIVE.length,fit=Math.min(1,(W-20)/(n*60+10)),bx=hp?36+Math.max(0,Math.ceil(g.hp)-1)*(g.hudH||26):10+(39+i*60)*fit,by=hp?60:H-6-34*fit,up=eOut(Math.min(1,f.t/0.45)),z=smooth(clamp((f.t-0.75)/0.5,0,1)),ux=f.x,uy=f.y-90*up,x=lerp2(ux,bx,z),y=lerp2(uy,by,z)-Math.sin(z*Math.PI)*H*0.12,r=lerp2(lerp2(6,40,up),hp?11:22,z),a=f.t>1.3?1-(f.t-1.3)/0.2:1;
    if(a<=0)continue;const c=ctx,col=hp?'#ff5a7a':SKILL_COL[f.id];c.save();c.globalAlpha=a;c.save();c.globalCompositeOperation='lighter';c.drawImage(glowSpr(col),x-r*2.6,y-r*2.6,r*5.2,r*5.2);if(z<0.1){c.translate(x,y);c.rotate(t*0.8);c.fillStyle=dA('#fff2b0',0.22*up*(1-z*10));for(let k=0;k<8;k++){c.rotate(TAU/8);c.beginPath();c.moveTo(0,0);c.lineTo(-r*0.5,-r*2.7);c.lineTo(r*0.5,-r*2.7);c.closePath();c.fill();}}c.restore();if(hp)xHeart(c,x,y,r,t);else drawSkillIcon(c,f.id,x,y,r,false);c.restore();
    if(z>0&&z<1)burst(x,y,col,1,'star',60);if(z>=1&&!f.dn){f.dn=1;g.rings.push(ring(bx,by,70,col,0.4,6));burst(bx,by,col,14,'star',280);SFX.giftDrop(bx,2);}}}
