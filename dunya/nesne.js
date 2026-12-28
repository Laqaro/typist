/* ---------- things on the ground are real: rocks, crystals, wrecks and plants stand at their depth, monsters walk round
   the solid ones, plants bend when something brushes past, junk that falls out of the sky bounces off them ---------- */
const WPROP={list:[]};
function wCanvas(w,h){const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w*DPR));c.height=Math.max(1,Math.ceil(h*DPR));const b=c.getContext('2d');b.setTransform(DPR,0,0,DPR,0,0);return [c,b];}
// a filled shape with the toon shadow, a soft light from above, a thin rim of light on the lit edge and ink round it
function pRich(b,p,col,s,o){o=o||{};dFill(b,p,col,{d:(o.d??2.4)*s});b.save();b.clip(p);
  const y0=o.y0??-70*s,y1=o.y1??0,g=b.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'rgba(255,255,255,0.12)');g.addColorStop(0.5,'rgba(255,255,255,0)');g.addColorStop(1,dA(DC.P.s0,o.ao??0.38));b.fillStyle=g;b.fillRect(-200*s,y0,400*s,y1-y0+2);
  if(o.tex)o.tex();
  b.translate(1.6*s,1.6*s);b.lineWidth=2.6*s;b.strokeStyle='rgba(255,255,255,'+(o.rim??0.22)+')';b.stroke(p);b.restore();
  if(o.lw!==0){b.lineJoin='round';b.lineCap='round';b.lineWidth=(o.lw||1.7)*s;b.strokeStyle=o.ink||DC.P.ink;b.stroke(p);}}
// a rounded lumpy outline through jittered points (rocks, mounds)
function pLump(cx,cy,rx,ry,R,n,flat){const pts=[];for(let k=0;k<n;k++){const a=Math.PI+k/(n-1)*Math.PI,j=dR(R,0.82,1.12);pts.push([cx+Math.cos(a)*rx*j,cy+Math.sin(a)*ry*j]);}
  if(flat)pts.push([cx+rx*0.92,cy+ry*0.1],[cx-rx*0.92,cy+ry*0.1]);const p=new Path2D();const m=(a,c)=>[(a[0]+c[0])/2,(a[1]+c[1])/2];
  p.moveTo(...m(pts[pts.length-1],pts[0]));for(let i=0;i<pts.length;i++){const a=pts[i],c=pts[(i+1)%pts.length];p.quadraticCurveTo(a[0],a[1],...m(a,c));}p.closePath();return p;}
function pSpeck(b,R,n,x0,x1,y0,y1,col,s){b.fillStyle=col;for(let i=0;i<n;i++){b.beginPath();b.ellipse(dR(R,x0,x1),dR(R,y0,y1),dR(R,0.6,1.6)*s,dR(R,0.5,1.1)*s,0,0,TAU);b.fill();}}
function pCrack(b,R,x,y,len,s){pCrack2(b,R,x,y,len,s);}
function pSparkle(b,x,y,r,col){b.fillStyle=col;b.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,rr2=k%2?r*0.22:r;b.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2);}b.closePath();b.fill();}

/*§H*/
/* ---------- finish: the small things that make an object belong where it stands ---------- */
// darkness gathered under the foot
function pContact(b,x,y,rx,ry){b.save();b.translate(x,y);b.scale(rx,ry);const g=b.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,dA(DC.P.s0,0.6));g.addColorStop(0.55,dA(DC.P.s0,0.28));g.addColorStop(1,dA(DC.P.s0,0));b.fillStyle=g;b.fillRect(-1,-1,2,2);b.restore();}
// crumbs, pebbles and a few blades along the line where a thing meets the ground
function pRoot(b,R,w,s){if(ST_ON)return stNote(b,0,1.5*s,w);const P=DC.P,soil=dMix(P.g0,P.g1,0.55);for(let i=0;i<7;i++){const x=(i/6-0.5)*2*w+dR(R,-2,2)*s,y=dR(R,2,5.5)*s*(1-Math.abs(x/w)*0.45),r=dR(R,0.9,2.3)*s;const p=new Path2D();for(let k=0;k<6;k++){const a=k/6*TAU+i,e=r*dR(R,0.8,1.12);p.lineTo(x+Math.cos(a)*e*1.2,y+Math.sin(a)*e*0.8);}p.closePath();dFill(b,p,i%3?soil:dMix(P.near,P.g1,0.5),{d:0.7*s,lw:0.9*s});b.fillStyle='rgba(255,255,255,0.35)';b.beginPath();b.ellipse(x-r*0.3,y-r*0.3,r*0.4,r*0.2,-0.4,0,TAU);b.fill();}
  const gc=dMix(P.g0,P.a1,0.22);for(const sd of [-1,1])for(let k=0;k<2;k++){const x=sd*(w*0.88+k*1.8*s),y=3*s,l=dR(R,3,5.5)*s,p=new Path2D();p.moveTo(x-0.8*s,y);p.quadraticCurveTo(x-0.4*s,y-l*0.6,x+sd*(1.5+k)*s,y-l);p.quadraticCurveTo(x+0.9*s,y-l*0.5,x+0.8*s,y);p.closePath();b.lineWidth=1.1*s;b.lineJoin='round';b.strokeStyle=P.ink;b.stroke(p);b.fillStyle=k%2?gc:dMix(gc,'#fff0a0',0.3);b.fill(p);}}
// a crack has depth: a dark split with a lit lower lip, and one side branch
function pCrack2(b,R,x,y,len,s){const V=[[x,y]];let a=dR(R,0.7,2.4);for(let k=0;k<4;k++){a+=dR(R,-0.7,0.7);x+=Math.cos(a)*len/4;y+=Math.sin(a)*len/4;V.push([x,y]);}const br=[V[2],[V[2][0]+Math.cos(a+1.3)*len*0.28,V[2][1]+Math.sin(a+1.3)*len*0.28]];b.lineCap='round';b.lineJoin='round';for(const [o,w,c] of [[0.8,0.8,'rgba(255,255,255,0.4)'],[0,1.1,dA(DC.P.ink,0.8)]]){b.strokeStyle=c;b.lineWidth=w*s;b.beginPath();V.forEach((q,i)=>i?b.lineTo(q[0]+o*s,q[1]+o*s):b.moveTo(q[0]+o*s,q[1]+o*s));b.moveTo(br[0][0]+o*s,br[0][1]+o*s);b.lineTo(br[1][0]+o*s,br[1][1]+o*s);b.stroke();}}
// a boulder in planes: a pale top that faces the sky, a plain front, a flank turned from the light, worn edges between them
function pBoulder(b,R,cx,cy,rx,ry,col,s,big){const P=DC.P,q=(u,v)=>[cx+u*rx,cy-v*ry],j=k=>dR(R,-k,k),V=[q(-1,-0.08),q(-1.02+j(0.05),0.36+j(0.06)),q(-0.72+j(0.08),0.78+j(0.05)),q(-0.2+j(0.1),1+j(0.03)),q(0.38+j(0.08),0.92+j(0.05)),q(0.82+j(0.06),0.62+j(0.06)),q(1.03+j(0.04),0.2),q(0.98,-0.08)],A=q(-0.62+j(0.06),0.5+j(0.05)),B=q(0.02+j(0.1),0.62+j(0.05)),C=q(0.5+j(0.06),0.5+j(0.05)),F=q(0.42+j(0.08),-0.1);
  const p=new Path2D(),m=(a,c,t)=>[a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t],n=V.length;V.forEach((v,i)=>{const a=V[(i+n-1)%n],c=V[(i+1)%n],e=m(v,a,0.22),f=m(v,c,0.22);i?p.lineTo(...e):p.moveTo(...e);p.quadraticCurveTo(v[0],v[1],f[0],f[1]);});p.closePath();
  const poly=(L,c)=>{b.fillStyle=c;b.beginPath();L.forEach(v=>b.lineTo(...v));b.closePath();b.fill();};
  pRich(b,p,col,s,{y0:cy-ry,y1:cy+ry*0.1,lw:big?1.8:1.5,tex:()=>{poly([V[1],V[2],V[3],V[4],V[5],C,B,A],dA(dMix(col,'#fff2c8',0.62),0.75));poly([C,V[5],V[6],[V[7][0]+4*s,V[7][1]+4*s],F],dA(dMix(P.s0,'#3a1670',0.3),0.42));poly([V[2],V[3],m(V[3],B,0.35),m(V[2],A,0.4)],'rgba(255,255,255,0.22)');
    // the edges between planes are worn pale and nicked
    b.lineCap='round';b.lineJoin='round';b.strokeStyle='rgba(255,255,255,0.5)';b.lineWidth=0.9*s;b.beginPath();b.moveTo(...V[1]);b.lineTo(...A);b.lineTo(...B);b.lineTo(...C);b.lineTo(...V[5]);b.stroke();b.strokeStyle=dA(P.s0,0.45);b.lineWidth=0.8*s;b.beginPath();b.moveTo(...C);b.lineTo(...F);b.stroke();
    for(let k=0;k<(big?4:2);k++){const u=dR(R,-0.8,0.3),v=dR(R,0.08,0.4),w=dR(R,0.12,0.24)*rx,x=cx+u*rx,y=cy-v*ry;b.fillStyle=dA(P.s0,0.3);b.beginPath();b.moveTo(x,y);b.lineTo(x+w,y-w*0.25);b.lineTo(x+w*0.8,y+w*0.3);b.closePath();b.fill();b.strokeStyle='rgba(255,255,255,0.4)';b.lineWidth=0.6*s;b.beginPath();b.moveTo(x+w,y-w*0.25);b.lineTo(x+w*0.8,y+w*0.3);b.lineTo(x,y);b.stroke();}
    pSpeck(b,R,Math.round(rx/s*0.9),cx-rx,cx+rx,cy-ry,cy,dA(P.s0,0.3),s*0.8);pSpeck(b,R,Math.round(rx/s*0.4),cx-rx,cx+rx,cy-ry,cy,'rgba(255,255,255,0.35)',s*0.7);
    if(big){pCrack2(b,R,B[0]+dR(R,-3,3)*s,B[1]+1*s,ry*0.55,s);pCrack2(b,R,V[4][0]-3*s,V[4][1]+2*s,ry*0.3,s);
      // two lichen rosettes
      for(let k=0;k<2;k++){const x=cx+(k?0.66:-0.72)*rx,y=cy-(k?0.28:0.24)*ry,c=dMix(P.a2,col,0.35);for(let e=0;e<7;e++){const a=e/7*TAU;b.fillStyle=dA(c,0.75);b.beginPath();b.arc(x+Math.cos(a)*1.9*s,y+Math.sin(a)*1.4*s,1.1*s,0,TAU);b.fill();}b.fillStyle=dA(dMix(c,P.s0,0.4),0.7);b.beginPath();b.arc(x,y,1*s,0,TAU);b.fill();}}}});}
// a moss cushion laid over a top edge: lobes hang down unevenly, tufts stand up, dew on it
function pMoss(b,R,x0,x1,f,c,s){const n=6,w=x1-x0,p=new Path2D();for(let i=0;i<=16;i++){const x=x0+w*i/16;p.lineTo(x,f(x)-(i%2?1.4:0.4)*s);}for(let i=n;i>0;i--){const xa=x0+w*i/n,xb=x0+w*(i-1)/n,l=dR(R,2,7)*s,g=x=>f(x)+5*s*Math.sin(Math.max(0,Math.min(1,(x-x0)/w))*Math.PI);p.bezierCurveTo(xa,g(xa)+l*1.3,xb,g(xb)+l*1.3,xb,g(xb));}p.closePath();
  pRich(b,p,c,s,{d:1.5,lw:1.4,rim:0.3,y0:f((x0+x1)/2),y1:f((x0+x1)/2)+12*s,ao:0.3,tex:()=>{for(let k=0;k<26;k++){const x=dR(R,x0,x1),y=f(x)+dR(R,-1,6)*s;b.strokeStyle=k%2?dA(dMix(c,'#fff6b0',0.6),0.75):dA(dMix(c,DC.P.s0,0.5),0.6);b.lineWidth=0.6*s;b.beginPath();b.moveTo(x-0.9*s,y+0.8*s);b.quadraticCurveTo(x,y-1*s,x+0.9*s,y+0.8*s);b.stroke();}}});
  for(let k=0;k<6;k++){const x=x0+w*(k+0.5)/6,y=f(x)-0.8*s,l=dR(R,1.8,3.6)*s;b.strokeStyle=DC.P.ink;b.lineWidth=1.5*s;b.lineCap='round';b.beginPath();b.moveTo(x,y);b.lineTo(x+dR(R,-1,1)*s,y-l);b.stroke();b.strokeStyle=dMix(c,'#fff6b0',0.4);b.lineWidth=0.7*s;b.stroke();}
  for(let k=0;k<3;k++){const x=dR(R,x0+w*0.15,x1-w*0.15);b.fillStyle='rgba(255,255,255,0.9)';b.beginPath();b.arc(x,f(x)+2.4*s,0.7*s,0,TAU);b.fill();}}
// a small mushroom with everything a mushroom has: bulbous foot, ring, gills in shadow, domed cap with a wet shine
function pShroom(b,R,x,y,h,cw,c,s,ln){const P=DC.P;b.save();b.translate(x,y);b.rotate(ln||0);const st=new Path2D();st.moveTo(-cw*0.42,0.6*s);st.quadraticCurveTo(-cw*0.24,-h*0.35,-cw*0.2,-h*0.86);st.lineTo(cw*0.2,-h*0.86);st.quadraticCurveTo(cw*0.22,-h*0.35,cw*0.42,0.6*s);st.closePath();dFill(b,st,'#f6ecdc',{d:0.7*s,lw:1*s});
  const g=dEll(0,-h*0.86,cw*0.88,cw*0.28);b.fillStyle=dMix(c,P.s0,0.55);b.fill(g);b.save();b.clip(g);b.strokeStyle='rgba(255,240,220,0.6)';b.lineWidth=0.35*s;for(let k=-4;k<=4;k++){b.beginPath();b.moveTo(0,-h*0.94);b.lineTo(k*cw*0.26,-h*0.86+cw*0.3);b.stroke();}b.restore();
  const p=new Path2D();p.moveTo(-cw,-h*0.86);p.bezierCurveTo(-cw*1.02,-h*0.86-cw*0.9,-cw*0.4,-h*0.86-cw*1.15,0,-h*0.86-cw*1.15);p.bezierCurveTo(cw*0.4,-h*0.86-cw*1.15,cw*1.02,-h*0.86-cw*0.9,cw,-h*0.86);p.quadraticCurveTo(0,-h*0.86-cw*0.34,-cw,-h*0.86);p.closePath();dFill(b,p,c,{d:1.1*s,lw:1.1*s});b.save();b.clip(p);b.fillStyle='rgba(255,255,255,0.75)';for(const [u,v,r] of [[-0.05,0.86,0.16],[0.5,0.5,0.13],[-0.62,0.42,0.12]]){b.beginPath();b.ellipse(u*cw,-h*0.86-v*cw,r*cw,r*cw*0.75,0,0,TAU);b.fill();}b.restore();b.strokeStyle='rgba(255,255,255,0.85)';b.lineWidth=0.7*s;b.lineCap='round';b.beginPath();b.arc(-cw*0.1,-h*0.86-cw*0.35,cw*0.62,-2.7,-2.05);b.stroke();b.restore();}
// a cut stone prism: three faces of the column, three on the tip, light caught at the root, veils and growth lines inside, chipped edges
function gemPrism(b,x,y,a,hh,ww,col,R,s,o){o=o||{};const P=DC.P,ca=Math.cos(a),sa=Math.sin(a),pt=(u,v)=>[x+ca*u*ww-sa*v,y+sa*u*ww+ca*v],e1=dR(R,-0.52,-0.34),e2=dR(R,0.3,0.5),tl=Math.min(ww*dR(R,1.25,1.8),hh*0.6),ax=dR(R,-0.18,0.26),
  sL=-hh+tl*dR(R,0.72,0.95),sA=-hh+tl*dR(R,1.12,1.3),sB=-hh+tl*dR(R,1,1.15),sR=-hh+tl*dR(R,0.6,0.85),A1=pt(ax-0.13,-hh),A2=pt(ax+0.17,-hh+ww*0.2),bt=ww*0.3,
  a0=pt(-0.86,bt),a1=pt(-1,sL),b0=pt(e1*0.92,bt*1.5),b1=pt(e1,sA),c0=pt(e2*0.92,bt*1.5),c1=pt(e2,sB),d0=pt(0.86,bt),d1=pt(1,sR),path=L=>{const p=new Path2D();L.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.closePath();return p;},
  lt=dMix(col,'#ffffff',0.5),hi=dMix(col,'#ffffff',0.86),dk=dMix(dMix(col,P.s0,0.42),'#3a1a8a',0.18),dp=dMix(dMix(col,P.s0,0.62),'#3a1a8a',0.2),all=path([a0,a1,A1,A2,d1,d0,c0,b0]),lw=(o.tiny?0.8:o.lite?1.2:1.6)*s;
  const gr=(v0,v1,...S)=>{const g=b.createLinearGradient(...pt(0,v0),...pt(0,v1));S.forEach(([k,c])=>g.addColorStop(k,c));return g;},fc=(L,c)=>{b.fillStyle=c;b.fill(path(L));};
  b.save();b.lineJoin='round';b.lineCap='round';b.save();b.translate(lw*0.45,lw*0.5);b.fillStyle=P.ink;b.fill(all);b.restore();b.fillStyle=col;b.fill(all);
  fc([a0,a1,b1,b0],gr(-hh,0,[0,lt],[0.55,dMix(col,'#ffffff',0.22)],[1,hi]));fc([b0,b1,c1,c0],gr(-hh,0,[0,dMix(col,'#ffffff',0.12)],[0.45,dMix(col,dk,0.55)],[0.8,col],[1,lt]));fc([c0,c1,d1,d0],gr(-hh,0,[0,dk],[0.6,dp],[1,dMix(col,dk,0.4)]));
  fc([a1,A1,b1],hi);fc([b1,A1,A2,c1],gr(-hh,sA,[0,dMix(col,'#ffffff',0.68)],[1,dMix(col,'#ffffff',0.3)]));fc([c1,A2,d1],dMix(col,dk,0.45));
  if(!o.tiny){b.save();b.clip(all);
    // growth lines echo the shape of the tip deeper in the stone
    for(let k=1;k<(o.lite?2:4);k++){const v=k*hh*0.17;b.strokeStyle='rgba(255,255,255,'+(0.42-k*0.09)+')';b.lineWidth=0.6*s;b.beginPath();b.moveTo(...pt(e1,sA+v));b.lineTo(...pt(ax,-hh+tl*0.62+v));b.lineTo(...pt(e2,sB+v));b.stroke();}
    // a slanted reflection lies over the front face only
    b.save();b.clip(path([b0,b1,c1,c0]));for(const [v,w,al] of [[0.36,0.12,0.42],[0.53,0.04,0.36]]){b.fillStyle='rgba(255,255,255,'+al+')';b.fill(path([pt(e1,-hh*(1-v)+ww*0.5),pt(e2,-hh*(1-v)-ww*0.5),pt(e2,-hh*(1-v-w)-ww*0.5),pt(e1,-hh*(1-v-w)+ww*0.5)]));}b.restore();
    if(!o.lite){// a milky veil, a healed fracture and a few trapped bubbles
      const vy=-hh*dR(R,0.2,0.36);b.fillStyle='rgba(255,255,255,0.2)';b.beginPath();b.moveTo(...pt(-0.7,vy));b.quadraticCurveTo(...pt(-0.1,vy-ww*1.1),...pt(0.4,vy-ww*0.2));b.quadraticCurveTo(...pt(0.1,vy+ww*0.5),...pt(-0.7,vy));b.fill();b.strokeStyle=dA(dp,0.55);b.lineWidth=0.6*s;b.beginPath();b.moveTo(...pt(e2,-hh*0.62));b.lineTo(...pt(0.1,-hh*0.56));b.lineTo(...pt(0.2,-hh*0.48));b.lineTo(...pt(e1,-hh*0.42));b.stroke();b.fillStyle='rgba(255,255,255,0.7)';for(let k=0;k<5;k++){const q=pt(dR(R,-0.3,0.4),-hh*dR(R,0.1,0.6));b.beginPath();b.arc(q[0],q[1],dR(R,0.25,0.6)*s,0,TAU);b.fill();}}
    // light bounced back from the ground runs up the dark edge
    b.strokeStyle=dA(lt,0.85);b.lineWidth=1.5*s;b.beginPath();b.moveTo(...pt(0.84,bt));b.lineTo(...pt(0.9,-hh*0.62));b.stroke();
    b.strokeStyle='rgba(255,255,255,0.95)';b.lineWidth=1*s;b.beginPath();b.moveTo(...pt(-0.74,-hh*0.16));b.lineTo(...pt(-0.8,-hh*0.56));b.moveTo(...pt(-0.8,-hh*0.62));b.lineTo(...pt(-0.8,-hh*0.65));b.stroke();b.restore();}
  // facet edges: bright where they meet the light, tinted where they turn away
  b.lineWidth=(o.tiny?0.4:0.8)*s;b.strokeStyle='rgba(255,255,255,0.92)';b.beginPath();b.moveTo(...a1);b.lineTo(...b1);b.lineTo(...A1);b.moveTo(...b1);b.lineTo(...b0);b.moveTo(...b1);b.lineTo(...c1);b.stroke();b.strokeStyle=dA(dp,0.7);b.beginPath();b.moveTo(...A2);b.lineTo(...c1);b.lineTo(...d1);b.moveTo(...c1);b.lineTo(...c0);b.stroke();
  if(!o.tiny&&!o.lite){const q=pt(e1,sA);b.fillStyle='#ffffff';b.beginPath();b.moveTo(q[0]-1.1*s,q[1]);b.lineTo(q[0]+0.9*s,q[1]-1*s);b.lineTo(q[0]+0.7*s,q[1]+1.5*s);b.closePath();b.fill();}
  b.strokeStyle=P.ink;b.lineWidth=lw;b.stroke(all);b.restore();}
// a drift of soil blown against something, soft on top, with ripples and stones in it
function pDrift(b,R,x,y,rx,ry,s){if(ST_ON)return stNote(b,x,y,rx);const P=DC.P,c=dMix(P.g0,P.g1,0.5),p=new Path2D();p.moveTo(x-rx*1.12,y+ry*0.35);p.bezierCurveTo(x-rx*0.8,y+ry*0.1,x-rx*0.72,y-ry*0.75,x-rx*0.4,y-ry*0.7);p.bezierCurveTo(x-rx*0.15,y-ry*0.66,x-rx*0.02,y-ry*1.05,x+rx*0.28,y-ry*0.95);p.bezierCurveTo(x+rx*0.62,y-ry*0.85,x+rx*0.75,y+ry*0.05,x+rx*1.12,y+ry*0.35);p.quadraticCurveTo(x,y+ry*0.85,x-rx*1.12,y+ry*0.35);p.closePath();
  pRich(b,p,c,s,{y0:y-ry,y1:y+ry,lw:1.4,ao:0.24,tex:()=>{for(let k=0;k<3;k++){b.strokeStyle=k%2?'rgba(255,255,255,0.3)':dA(P.s0,0.26);b.lineWidth=0.7*s;b.beginPath();b.moveTo(x-rx*(0.7-k*0.14),y+ry*(k*0.22-0.18));b.bezierCurveTo(x-rx*0.2,y+ry*(k*0.22-0.4),x+rx*0.2,y+ry*(k*0.22),x+rx*(0.6-k*0.1),y+ry*(k*0.22-0.22));b.stroke();}pSpeck(b,R,14,x-rx,x+rx,y-ry,y+ry*0.6,dA(P.s0,0.32),s*0.8);}});}
// a leaf with a fold: the half towards the light is paler, a pale midrib with side veins, the tip curls down
function pLeaf(b,x,y,a,l,up,c,s){const P=DC.P,tx=x+a*l,ty=y-l*up*0.42,mx=x+a*l*0.45,my=y-l*(up*0.75+0.12),w=l*0.24,p=new Path2D();p.moveTo(x-a*1.2*s,y+1*s);p.bezierCurveTo(x+a*l*0.08,y-l*up*0.5,mx-a*w*0.4,my-w,tx,ty);p.bezierCurveTo(mx+a*w*1.1,my+w*0.7,x+a*l*0.32,y-l*up*0.1,x+a*1.4*s,y+1.5*s);p.closePath();dFill(b,p,c,{d:1.2*s,lw:1.3*s});b.save();b.clip(p);const rib=()=>{b.moveTo(x,y+1*s);b.quadraticCurveTo(mx-a*l*0.06,my+w*0.2,tx,ty);};b.beginPath();rib();b.lineTo(tx,my-w*2);b.lineTo(x,my-w*2);b.closePath();b.fillStyle=dA(dMix(c,'#fff6b0',0.6),0.45);b.fill();b.strokeStyle=dA(dMix(c,'#fff6d0',0.7),0.9);b.lineWidth=0.8*s;b.beginPath();rib();b.stroke();b.strokeStyle=dA(P.s0,0.35);b.lineWidth=0.5*s;for(let k=1;k<6;k++){const u=k/6.5,v=1-u,qx=v*v*x+2*v*u*(mx-a*l*0.06)+u*u*tx,qy=v*v*(y+1*s)+2*v*u*(my+w*0.2)+u*u*ty;for(const e of [-1,1]){b.beginPath();b.moveTo(qx,qy);b.quadraticCurveTo(qx+a*w*0.4,qy+e*w*0.35,qx+a*w*0.75,qy+e*w*0.9);b.stroke();}}b.restore();}
/*§E*/
/* each drawer paints the thing with its foot at (0,0) and returns how it stands: footprint rx/ry, height h, solid or soft, an optional live part */
/* ---------- liquids: a steel drum, and live streams, drops and pools of goo ---------- */
function pDrum(b,R,P,s,col,goo,top){const H=34*s,rx=12*s,ery=3.4*s;
  const p=new Path2D();p.moveTo(-rx,0);p.quadraticCurveTo(-rx-1.8*s,-H/2,-rx,-H);p.lineTo(rx,-H);p.quadraticCurveTo(rx+1.8*s,-H/2,rx,0);p.ellipse(0,0,rx,ery,0,0,Math.PI);p.closePath();
  pRich(b,p,col,s,{y0:-H,y1:0,ao:0.3,tex:()=>{
    b.fillStyle=dA('#ffffff',0.32);b.fillRect(-rx*0.62,-H,2.8*s,H+4*s);b.fillStyle=dA('#ffffff',0.18);b.fillRect(-rx*0.3,-H,1.2*s,H+4*s);
    b.fillStyle=dA('#3a1670',0.3);b.fillRect(rx*0.45,-H,rx*0.6,H+4*s);
    for(const yy of [-H*0.72,-H*0.32]){b.lineWidth=2.4*s;b.strokeStyle=dA('#3a1670',0.42);b.beginPath();b.ellipse(0,yy+1*s,rx+2,ery*0.8,0,0,Math.PI);b.stroke();b.lineWidth=1.2*s;b.strokeStyle=dA('#fff0a0',0.6);b.beginPath();b.ellipse(0,yy-0.6*s,rx+2,ery*0.8,0,0.15*Math.PI,0.85*Math.PI);b.stroke();}
    for(let k=0;k<4;k++){b.fillStyle=dA('#7a3a1a',dR(R,0.18,0.35));b.beginPath();b.ellipse(dR(R,-0.8,0.8)*rx,-dR(R,0.05,0.95)*H,dR(R,1,3)*s,dR(R,0.8,2.2)*s,dR(R,0,3),0,TAU);b.fill();}
    if(R()<0.6){b.fillStyle=dA('#3a1670',0.28);b.beginPath();b.ellipse(dR(R,-0.4,0.5)*rx,-H*dR(R,0.25,0.8),3.4*s,5*s,0.3,0,TAU);b.fill();}
    // hazard label: a diamond with a drop
    b.save();b.translate(-rx*0.05,-H*0.52);b.rotate(Math.PI/4);b.fillStyle='#f4e6b4';b.fillRect(-4*s,-4*s,8*s,8*s);b.lineWidth=0.9*s;b.strokeStyle='#1a0a22';b.strokeRect(-4*s,-4*s,8*s,8*s);b.restore();
    b.fillStyle=goo;b.beginPath();b.moveTo(-rx*0.05,-H*0.52-3.2*s);b.quadraticCurveTo(-rx*0.05+2.6*s,-H*0.52+0.4*s,-rx*0.05,-H*0.52+2*s);b.quadraticCurveTo(-rx*0.05-2.6*s,-H*0.52+0.4*s,-rx*0.05,-H*0.52-3.2*s);b.fill();b.lineWidth=0.6*s;b.stroke();}});
  b.save();b.clip(p);b.strokeStyle=dA(P.s0,0.45);b.lineWidth=0.6*s;b.beginPath();b.moveTo(rx*0.62,-H);b.quadraticCurveTo(rx*0.72,-H/2,rx*0.62,2*s);b.stroke();for(const [u,v,q] of [[-0.55,0.17,1],[0.3,0.86,0.8]]){b.fillStyle=dA(P.s0,0.3);b.beginPath();b.ellipse(u*rx,-H*v,3*q*s,2*q*s,0.3,0,TAU);b.fill();b.strokeStyle='rgba(255,255,255,0.55)';b.lineWidth=0.7*s;b.beginPath();b.ellipse(u*rx,-H*v,3*q*s,2*q*s,0.3,0.4,2.5);b.stroke();}
  for(const [x,l] of [[-0.3,9],[0.12,6],[0.5,11]]){const g=b.createLinearGradient(0,-H+2*s,0,-H+(2+l)*s);g.addColorStop(0,'rgba(130,60,24,0.65)');g.addColorStop(1,'rgba(130,60,24,0)');b.fillStyle=g;b.fillRect(x*rx,-H+2*s,1.3*s,l*s);}b.restore();
  for(const y of [0,-H]){b.lineCap='round';b.strokeStyle=P.ink;b.lineWidth=3.4*s;b.beginPath();b.ellipse(0,y,rx+0.4*s,ery,0,0,Math.PI);b.stroke();b.strokeStyle=dMix(col,'#ffffff',0.32);b.lineWidth=1.6*s;b.stroke();}
  const lid=dEll(0,-H,rx,ery);pRich(b,lid,dMix(col,'#ffffff',0.22),s,{d:0.6,lw:1.4});
  if(top==='lid'){pRich(b,dEll(rx*0.45,-H-0.4*s,2.2*s,0.9*s),'#8a8aa0',s,{d:0.3,lw:0.9});return;}
  b.fillStyle='#1a0a22';b.beginPath();b.ellipse(0,-H,rx*0.84,ery*0.7,0,0,TAU);b.fill();
  b.fillStyle=top==='full'?goo:dMix(goo,'#3a1670',0.35);b.beginPath();b.ellipse(0,-H+(top==='full'?0:0.8*s),rx*0.8,ery*0.6,0,0,TAU);b.fill();
  b.fillStyle=dA(dMix(goo,'#fff0a0',0.6),0.85);b.beginPath();b.ellipse(-rx*0.3,-H-0.4*s,rx*0.3,ery*0.2,0,0,TAU);b.fill();dGlow(b,0,-H,rx*1.2,goo,0.35);}
// live liquid. A stream is one smooth outline (thin soft edge, no tube-like ink), see-through body, a shadow side, and
// highlights broken into dashes that slide along with the flow; it thins as it speeds up and can break into drops.
function gooStream(c,f,u1,w0,w1,t,goo,s,o){o=o||{};const N=22,L=[],Q=[],C=[];
  for(let i=0;i<=N;i++){const u=i/N*u1,[x,y]=f(u),[x2,y2]=f(u+0.01),[x0,y0]=f(Math.max(0,u-0.01));let dx=x2-x0,dy=y2-y0;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
    let w=(w0+(w1-w0)*i/N)*(o.wf?o.wf(i/N):1)*(1+(o.amp??0.08)*Math.sin(i*1.3-t*(o.spd||8)+(o.ph||0)*9));if(o.bead!=null){const d=(i/N-o.bead)/0.08;w*=1+0.9*Math.exp(-d*d);}w=Math.max(0.3*s,w)/2;
    C.push([x,y,-dy,dx,w]);L.push([x-dy*w,y+dx*w]);Q.push([x+dy*w,y-dx*w]);}
  const p=new Path2D(),mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];p.moveTo(...L[0]);for(let i=1;i<N;i++)p.quadraticCurveTo(...L[i],...mid(L[i],L[i+1]));p.lineTo(...L[N]);
  const e=C[N];p.arc(e[0],e[1],e[4],Math.atan2(e[3],e[2]),Math.atan2(e[3],e[2])+Math.PI,true);
  for(let i=N-1;i>0;i--)p.quadraticCurveTo(...Q[i],...mid(Q[i],Q[i-1]));p.lineTo(...Q[0]);p.closePath();
  const line=(off,lw,col,dash,spd,a)=>{c.save();c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';if(dash){c.setLineDash(dash);c.lineDashOffset=-t*spd;}
    c.beginPath();C.forEach(([x,y,nx,ny,w],i)=>{let sx=nx,sy=ny;if(sx+sy>0){sx=-sx;sy=-sy;}const X=x+sx*w*off,Y=y+sy*w*off;i?c.lineTo(X,Y):c.moveTo(X,Y);});c.stroke();c.restore();};
  const avg=(w0+w1)/2,sp=(o.flow||40)*s;
  c.save();c.lineJoin='round';c.lineWidth=0.9*s;c.strokeStyle=dA(dMix(goo,'#1a0a22',0.55),0.8);c.stroke(p);
  c.globalAlpha=o.alpha??0.9;c.fillStyle=goo;c.fill(p);c.globalAlpha=1;c.clip(p);
  line(-0.75,avg*0.55,dMix(goo,'#2a0e50',0.45),null,0,0.55);
  line(0.15,Math.max(0.6*s,avg*0.28),dMix(goo,'#fff6d0',0.5),[7*s,5*s],sp*0.8,0.55);
  line(0.45,Math.max(0.5*s,avg*0.16),'#ffffff',[4*s,9*s],sp,0.85);
  c.restore();return C;}
// a pool that soaks outward: a wobbly blob grown to the given size, glossy, with a cool sky reflection and ripples
function gooPool(c,F,cx,cy,rx,ry,goo,s,t,rip){if(rx<1)return;const n=F.pts.length,pts=F.pts.map((j,i)=>{const q=i/n*TAU,w=j*(1+0.03*Math.sin(t*1.5+i*2));return [cx+Math.cos(q)*rx*w,cy+Math.sin(q)*ry*w];});
  const p=new Path2D(),m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];p.moveTo(...m(pts[n-1],pts[0]));for(let i=0;i<n;i++)p.quadraticCurveTo(...pts[i],...m(pts[i],pts[(i+1)%n]));p.closePath();
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.35;c.drawImage(glowSpr(goo),cx-rx*1.4,cy-ry*3,rx*2.8,ry*6);c.restore();
  c.save();c.translate(0.6*s,0.9*s);c.fillStyle=dA('#1a0a22',0.4);c.fill(p);c.restore();
  c.fillStyle=dMix(goo,'#3a1670',0.42);c.fill(p);c.save();c.clip(p);c.fillStyle=dA(goo,0.92);c.beginPath();c.ellipse(cx-rx*0.06,cy-ry*0.16,rx*0.9,ry*0.75,0,0,TAU);c.fill();
  c.fillStyle=dA(dMix(goo,'#fff6d0',0.55),0.75);c.beginPath();c.ellipse(cx-rx*0.32,cy-ry*0.36,rx*0.42,ry*0.2,-0.05,0,TAU);c.fill();
  c.fillStyle=dA('#d8f0ff',0.35);c.fillRect(cx+rx*0.1,cy-ry*0.5,rx*0.5,Math.max(0.8*s,ry*0.12));
  if(rip){const [rxp,ryp]=rip;for(let k=0;k<3;k++){const u=(t*0.7+k/3+F.ph)%1;c.strokeStyle=dA('#ffffff',0.55*(1-u));c.lineWidth=0.9*s;c.beginPath();c.ellipse(rxp,ryp,rx*0.1+u*rx*0.7,(rx*0.1+u*rx*0.7)*ry/rx,0,0,TAU);c.stroke();}}
  c.restore();c.lineWidth=0.8*s;c.strokeStyle=dA(dMix(goo,'#1a0a22',0.6),0.85);c.stroke(p);}
function gooDrop(c,x,y,r,vx,vy,goo,s){if(r<=0.2)return;const a=Math.atan2(vy,vx);c.save();c.translate(x,y);c.rotate(a);const p=new Path2D();p.moveTo(-r*2.3,0);p.quadraticCurveTo(-r*0.7,-r*1.05,0,-r);p.arc(0,0,r,-Math.PI/2,Math.PI/2);p.quadraticCurveTo(-r*0.7,r*1.05,-r*2.3,0);p.closePath();
  c.lineWidth=0.7*s;c.strokeStyle=dMix(goo,'#1a0a22',0.6);c.stroke(p);c.fillStyle=dMix(goo,'#3a1670',0.3);c.fill(p);c.save();c.clip(p);c.fillStyle=goo;c.beginPath();c.arc(-r*0.2,-r*0.25,r*0.85,0,TAU);c.fill();c.restore();
  c.rotate(-a);c.fillStyle=dA('#ffffff',0.9);c.beginPath();c.arc(-r*0.3,-r*0.35,r*0.28,0,TAU);c.fill();c.restore();}
function gooSplash(c,x,y,t,goo,s,ph,size){// a little crown of droplets thrown up where the stream lands
  for(let k=0;k<6;k++){const v=(t*1.7+k/6+ph*3)%1,a=-Math.PI*(0.12+0.76*((k*0.618+ph)%1)),dx=Math.cos(a)*v*size*1.3,dy=Math.sin(a)*v*size*1.4+v*v*size*1.5,r=(1.5-v*1.1)*s;if(r<=0.2)continue;
    c.globalAlpha=1-v*v;c.fillStyle=goo;c.beginPath();c.arc(x+dx,y+dy,r,0,TAU);c.fill();c.lineWidth=0.5*s;c.strokeStyle=dMix(goo,'#1a0a22',0.6);c.stroke();c.fillStyle=dA('#ffffff',0.8);c.beginPath();c.arc(x+dx-r*0.3,y+dy-r*0.3,r*0.3,0,TAU);c.fill();}
  c.globalAlpha=1;const u=(t*1.2+ph)%1;c.strokeStyle=dA(dMix(goo,'#ffffff',0.5),0.8*(1-u));c.lineWidth=1.2*s;c.beginPath();c.ellipse(x,y+1*s,size*(0.4+u*0.9),size*0.25*(0.4+u*0.9),0,0,TAU);c.stroke();}
const PDRAW={
  rock(b,D,R,s){const P=D.P,k=D.key,base=dMix(dMix(P.g1,P.near,0.5),P.mid,0.2);pContact(b,0,1*s,30*s,8*s);
    // one weathered boulder with a lit top plane and a dark flank, smaller broken pieces leaning on it
    const rx=dR(R,18,24)*s,ry=dR(R,19,26)*s;
    if(R()<0.75)pBoulder(b,R,-dR(R,15,20)*s,-1.5*s,dR(R,8,12)*s,dR(R,9,13)*s,dMix(base,P.s0,0.12),s);
    pBoulder(b,R,0,0,rx,ry,base,s,1);pBoulder(b,R,dR(R,15,20)*s,2.5*s,dR(R,6,10)*s,dR(R,6,9)*s,dMix(base,'#ffffff',0.06),s);
    const top=-ry*0.93;
    if(k==='moss'||k==='sunken'||k==='cave')pMoss(b,R,-rx*0.78,rx*0.7,x=>top*(1-Math.pow(Math.abs(x/rx),2.6)*0.62)-1*s,k==='sunken'?P.a1:k==='moss'?dMix(P.g0,'#c6ff6b',0.35):P.a2,s);
    if(k==='cave'||k==='moss'){let x=-rx*0.42;for(let q=0;q<3;q++){pShroom(b,R,x,top*0.98+(q===1?-0.5:1)*s,(q===1?11:7)*s,(q===1?4.4:3)*s,k==='cave'?P.gl:P.a1,s,(q-1)*0.16);x+=rx*0.4;}}
    else if(k==='ice'){const p=new Path2D(),n=7,x0=-rx*0.92,w=rx*1.8;p.moveTo(x0,top*0.42);p.bezierCurveTo(-rx*0.7,top*1.12,-rx*0.1,top*1.24,rx*0.25,top*1.12);p.bezierCurveTo(rx*0.7,top*1.02,rx*0.95,top*0.7,x0+w,top*0.42);for(let q=n;q>0;q--){const xa=x0+w*q/n,xb=x0+w*(q-1)/n,l=dR(R,2,9)*s;p.quadraticCurveTo(xa-w/n*0.35,top*0.42+l*0.3,(xa+xb)/2,top*0.42+l);p.quadraticCurveTo(xb+w/n*0.35,top*0.42+l*0.3,xb,top*0.42);}p.closePath();pRich(b,p,'#eef8ff',s,{d:1.6,lw:1.4,y0:top*1.2,y1:top*0.3,ao:0.16});b.fillStyle='#ffffff';for(let q=0;q<7;q++){b.beginPath();b.arc(dR(R,-0.6,0.6)*rx,top*dR(R,0.7,1),0.7*s,0,TAU);b.fill();}}
    else if(k==='hell'){const V=[[-0.62,-0.12],[-0.34,-0.4],[-0.4,-0.62],[-0.08,-0.5],[0.12,-0.72],[0.3,-0.42],[0.62,-0.5]].map(q=>[q[0]*rx,q[1]*ry]),ln=(w,c)=>{b.strokeStyle=c;b.lineWidth=w*s;b.lineJoin='round';b.lineCap='round';b.beginPath();V.forEach(q=>b.lineTo(...q));b.moveTo(...V[3]);b.lineTo(-0.02*rx,-0.16*ry);b.moveTo(...V[5]);b.lineTo(0.42*rx,-0.14*ry);b.stroke();};dGlow(b,0,-ry*0.45,rx*1.1,P.a1,0.55);ln(4.4,dA(P.ink,0.85));ln(2.8,P.a1);ln(1.5,P.gl);ln(0.6,'#fffbe0');}
    else if(k==='library'){let y=top*0.98;for(let q=0;q<3;q++){const w=(20-q*2.4)*s,h=4.6*s,x=dR(R,-2,2)*s,c=[P.a1,'#c84a4a',P.a2][(q+Math.floor(R()*3))%3];b.save();b.translate(x,y);b.rotate(dR(R,-0.09,0.09));const pg=new Path2D();pg.rect(-w/2+1*s,-h+0.8*s,w-1.4*s,h-1.6*s);b.fillStyle='#f4e8c8';b.fill(pg);b.strokeStyle='rgba(90,50,60,0.4)';b.lineWidth=0.35*s;for(let e=1;e<4;e++){b.beginPath();b.moveTo(-w/2+1*s,-h+0.8*s+e*0.75*s);b.lineTo(w/2,-h+0.8*s+e*0.75*s);b.stroke();}
        const cv2=new Path2D();cv2.moveTo(w/2,-h);cv2.lineTo(-w/2+1.4*s,-h);cv2.quadraticCurveTo(-w/2-1.6*s,-h/2,-w/2+1.4*s,0);cv2.lineTo(w/2,0);cv2.lineTo(w/2,-1.1*s);cv2.lineTo(-w/2+2.2*s,-1.1*s);cv2.quadraticCurveTo(-w/2+0.7*s,-h/2,-w/2+2.2*s,-h+1.1*s);cv2.lineTo(w/2,-h+1.1*s);cv2.closePath();b.fillStyle=c;b.fill(cv2);b.lineWidth=1*s;b.strokeStyle=P.ink;b.stroke(cv2);b.strokeRect(w/2-0.4*s,-h+0.6*s,0.1,h-1.2*s);if(q===2){b.fillStyle='#ff6b57';b.fillRect(w*0.2,-0.6*s,1.8*s,5*s);}b.restore();y-=h-0.3*s;}}
    else if(k==='void'){dGlow(b,rx*0.1,top-12*s,20*s,P.gl,0.45);pBoulder(b,R,rx*0.1,top-7*s,6*s,8*s,dMix(P.a2,base,0.4),s);pBoulder(b,R,-rx*0.45,top-4*s,3*s,4*s,base,s);b.fillStyle=P.gl;for(let q=0;q<5;q++){b.beginPath();b.arc(dR(R,-0.6,0.7)*rx,top-dR(R,1,18)*s,dR(R,0.4,0.9)*s,0,TAU);b.fill();}}
    pRoot(b,R,rx*1.25,s);return {rx:rx*1.05,ry:rx*0.32,h:ry*1.1,solid:1};},
  crystal(b,D,R,s){const P=D.P,c1=dPick(R,[P.a2,P.gl,P.a1]),base=dMix(P.g1,P.near,0.5);pContact(b,0,1*s,28*s,8*s);dGlow(b,0,-24*s,44*s,c1,0.42);
    // prisms fan out of one root: tall ones behind, stubs in front, a crust of tiny points and broken splinters round the foot
    const tilt=dR(R,-0.12,0.12),Z=[[-9,-0.5,dR(R,24,32),4.6,0.22],[10,0.52,dR(R,20,30),4.4,0.26],[-4,-0.2+tilt,dR(R,36,45),6,0.08],[6,0.24+tilt,dR(R,32,42),5.6,0.12],[0.5,tilt,dR(R,50,60),7.6,0]];
    for(const [x,a,h,w,dk] of Z)gemPrism(b,x*s,-2*s,a,h*s,w*s*dR(R,0.9,1.12),dMix(c1,P.s0,dk),R,s);
    const rp=new Path2D();rp.moveTo(-24*s,3*s);rp.lineTo(-21*s,-3*s);rp.lineTo(-14*s,-6.500*s);rp.lineTo(-8*s,-4*s);rp.lineTo(-2*s,-6*s);rp.lineTo(5*s,-3.600*s);rp.lineTo(12*s,-7*s);rp.lineTo(20*s,-4*s);rp.lineTo(25*s,3*s);rp.quadraticCurveTo(0,7*s,-24*s,3*s);rp.closePath();
    pRich(b,rp,base,s,{y0:-7*s,y1:5*s,tex:()=>{dGlow(b,0,-9*s,26*s,c1,0.75);b.fillStyle='rgba(255,255,255,0.16)';b.beginPath();b.moveTo(-21*s,-3*s);b.lineTo(-14*s,-6.500*s);b.lineTo(-8*s,-4*s);b.lineTo(-13*s,-1*s);b.closePath();b.fill();b.beginPath();b.moveTo(5*s,-3.600*s);b.lineTo(12*s,-7*s);b.lineTo(20*s,-4*s);b.lineTo(11*s,-1.500*s);b.closePath();b.fill();pCrack2(b,R,-6*s,-3*s,7*s,s);pCrack2(b,R,14*s,-2*s,6*s,s);pSpeck(b,R,12,-22*s,22*s,-4*s,4*s,dA(P.s0,0.35),s);}});
    for(const [x,a,h,w] of [[-15,-0.55,11,2.6],[-9,-0.2,15,3.4],[8,0.3,13,3],[14.5,0.62,10,2.4],[1.5,0.08,9,2.6]])gemPrism(b,(x+dR(R,-1.5,1.5))*s,0.5*s,a,h*s*dR(R,0.85,1.15),w*s,dMix(c1,'#ffffff',0.1),R,s,{lite:1});
    for(let q=0;q<9;q++)gemPrism(b,(-19+q*4.7+dR(R,-1,1))*s,2.6*s,dR(R,-0.4,0.4),dR(R,2.6,4.6)*s,1.2*s,dMix(c1,'#ffffff',0.22),R,s,{tiny:1});
    gemPrism(b,(R()<0.5?-29:22)*s,4.5*s,1.35,8*s,1.9*s,c1,R,s,{lite:1});pRoot(b,R,27*s,s);
    pSparkle(b,Math.sin(tilt)*50*s-3*s,-44*s,4*s,'#ffffff');pSparkle(b,8*s,-24*s,2.2*s,'#ffffff');
    return {rx:21*s,ry:7*s,h:50*s,solid:1,glow:c1,gy:-24*s};},
  tvset(b,D,R,s){const P=D.P,body=dPick(R,['#c86a3a','#8a6a4a','#d8c8a8',P.a1]),rot=dR(R,-0.16,0.16),dkb=dMix(body,P.s0,0.45),rr=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x*s,y*s,w*s,h*s,r*s);return p;};pContact(b,0,1*s,30*s,8*s);b.save();b.rotate(rot);
    // rabbit ears: two telescoping rods on a puck, one of them bent, a flag of tape on the other
    dFill(b,dEll(0,-32*s,6*s,3.2*s),'#3a3346',{d:0.8*s,lw:1.2*s});for(const sd of [-1,1]){const V=sd<0?[[-2,-33],[-9,-42],[-14,-52]]:[[2,-33],[8,-43],[7,-47],[15,-51]];dStroke(b,()=>V.forEach(q=>b.lineTo(q[0]*s,q[1]*s)),'#aab2c0',1.7*s,P.ink,1.3*s);b.strokeStyle='#ffffff';b.lineWidth=0.5*s;b.beginPath();V.forEach(q=>b.lineTo((q[0]-0.4)*s,q[1]*s));b.stroke();const q=V[1];dFill(b,dCirc(q[0]*s,q[1]*s,1.2*s),'#8a92a4',{d:0.3*s,lw:0.8*s});const e=V[V.length-1];dFill(b,dCirc(e[0]*s,e[1]*s,1.9*s),'#f2c14e',{d:0.6*s,lw:1*s});}
    {const p=new Path2D();p.moveTo(-10.500*s,-45*s);p.lineTo(-17*s,-44*s);p.lineTo(-15.500*s,-41.500*s);p.lineTo(-17*s,-39.500*s);p.lineTo(-9*s,-41*s);p.closePath();dFill(b,p,'#f4ecd8',{d:0.6*s,lw:0.9*s});}
    // splayed legs, then the side of the cabinet and its front
    for(const sd of [-1,1]){const l=new Path2D();l.moveTo(sd*13*s,-3*s);l.lineTo(sd*18*s,-3*s);l.lineTo(sd*20*s,4*s);l.lineTo(sd*17.500*s,4*s);l.closePath();dFill(b,l,'#5a3a2a',{d:0.6*s,lw:1.2*s});}
    const back=rr(-18,-33.5,43,31,6);pRich(b,back,dkb,s,{lw:1.6});const box=rr(-22,-32,44,31,5.5);
    pRich(b,box,body,s,{y0:-32*s,lw:1.8,tex:()=>{for(let k=0;k<9;k++){const y=-31+k*3.5;b.strokeStyle=dA(P.s0,k%2?0.2:0.13);b.lineWidth=0.7*s;b.beginPath();b.moveTo(-22*s,y*s);b.bezierCurveTo(-8*s,(y+dR(R,-1.4,1.4))*s,8*s,(y+dR(R,-1.4,1.4))*s,22*s,y*s);b.stroke();}b.strokeStyle=dA(P.s0,0.3);b.beginPath();b.ellipse(15*s,-4.500*s,2.4*s,1*s,0,0,TAU);b.stroke();b.fillStyle='rgba(255,255,255,0.3)';b.fillRect(-20*s,-31.2*s,39*s,1.1*s);pCrack2(b,R,20*s,-30*s,8*s,s);}});
    // a chrome mask round the bulging glass
    pRich(b,rr(-19,-29,28,25.5,7),'#cfd6e2',s,{d:1.1,lw:1.2,y0:-29*s,y1:-4*s});const scr=rr(-17,-27,24,21.5,6.5);b.fillStyle='#17102a';b.fill(scr);b.save();b.clip(scr);{const g=b.createRadialGradient(-9*s,-21*s,0,-5*s,-16*s,17*s);g.addColorStop(0,'rgba(120,150,210,0.55)');g.addColorStop(1,'rgba(10,6,30,0)');b.fillStyle=g;b.fillRect(-17*s,-27*s,24*s,22*s);}b.restore();b.lineWidth=1.5*s;b.strokeStyle=P.ink;b.stroke(scr);
    // dials with their ticks, a cloth speaker, a brass plate
    for(const [y,a] of [[-25,0.7],[-17,-0.9]]){for(let k=0;k<8;k++){const q=k/8*TAU;b.strokeStyle=dA(P.ink,0.6);b.lineWidth=0.5*s;b.beginPath();b.moveTo(15.500*s+Math.cos(q)*3.7*s,y*s+Math.sin(q)*3.7*s);b.lineTo(15.500*s+Math.cos(q)*4.5*s,y*s+Math.sin(q)*4.5*s);b.stroke();}dFill(b,dCirc(15.5*s,y*s,3.1*s),'#efe6d2',{d:0.8*s,lw:1.1*s});b.strokeStyle=P.ink;b.lineWidth=1*s;b.beginPath();b.moveTo(15.500*s,y*s);b.lineTo(15.500*s+Math.cos(a)*2.6*s,y*s-Math.sin(a)*2.6*s);b.stroke();}
    b.fillStyle=dA(P.ink,0.72);for(let k=0;k<4;k++){b.beginPath();b.roundRect(11.5*s,(-11.4+k*2)*s,8*s,1*s,0.5*s);b.fill();}b.fillStyle='#f2c14e';b.fillRect(-9*s,-3.2*s,8*s,1.4*s);
    b.restore();
    // the cut cord lies in the dust; a bank of soil has blown against the front
    dStroke(b,()=>{b.moveTo(20*s,-1*s);b.bezierCurveTo(28*s,1*s,22*s,6*s,30*s,5*s);b.bezierCurveTo(34*s,4.500*s,34*s,1*s,31*s,1.500*s);},'#4a4058',1.5*s,P.ink,1.2*s);{b.save();b.translate(30*s,1.6*s);b.rotate(0.3);dFill(b,(()=>{const p=new Path2D();p.rect(-4*s,-1.6*s,4*s,3.2*s);return p;})(),'#efe6d2',{d:0.5*s,lw:0.9*s});b.fillStyle='#c8a040';b.fillRect(-6*s,-1.1*s,2*s,0.7*s);b.fillRect(-6*s,0.5*s,2*s,0.7*s);b.restore();}
    pDrift(b,R,-1*s,2.5*s,25*s,5.5*s,s);pRoot(b,R,27*s,s);
    return {rx:22*s,ry:7*s,h:34*s,solid:1,live:'tv',scr:[-17*s,-27*s,24*s,21.5*s,rot]};},
  sign(b,D,R,s){const P=D.P,wood=dMix('#9a6a3e',P.g1,0.25),lean=dR(R,-0.14,0.14);pContact(b,0,1*s,14*s,5*s);b.save();b.rotate(lean);
    // a split post, its cut top showing rings
    const post=new Path2D();post.moveTo(-3*s,1*s);post.quadraticCurveTo(-2.2*s,-26*s,-2.8*s,-54*s);post.lineTo(2.6*s,-55*s);post.quadraticCurveTo(3.2*s,-26*s,3.4*s,1*s);post.closePath();pRich(b,post,wood,s,{y0:-54*s,lw:1.6,tex:()=>{b.strokeStyle=dA(P.s0,0.42);b.lineWidth=0.6*s;for(const u of [-1.6,-0.3,1.3]){b.beginPath();b.moveTo(u*s,0);b.bezierCurveTo((u+1)*s,-18*s,(u-1)*s,-36*s,(u+0.3)*s,-54*s);b.stroke();}b.beginPath();b.ellipse(0.4*s,-22*s,1.2*s,2*s,0,0,TAU);b.stroke();}});
    dFill(b,dEll(-0.1*s,-54.5*s,2.8*s,1.3*s),dMix(wood,'#ffe8b8',0.55),{d:0.3*s,lw:1.1*s});b.strokeStyle=dA(P.s0,0.45);b.lineWidth=0.4*s;b.beginPath();b.ellipse(0,-54.5*s,1.4*s,0.6*s,0,0,TAU);b.stroke();
    for(const [y,d,col,tl] of [[-50,1,dPick(R,[P.a1,'#f2c14e']),dR(R,-0.07,0.05)],[-34,-1,dPick(R,[P.a2,'#ff6b57']),dR(R,-0.05,0.09)]]){b.save();b.translate(0,(y+5.5)*s);b.rotate(tl);b.scale(d,1);const p=new Path2D();p.moveTo(-6*s,-5.5*s);p.lineTo(17*s,-6*s);p.lineTo(24*s,0.2*s);p.lineTo(16.500*s,6*s);p.lineTo(-5*s,5.6*s);p.lineTo(-7*s,3*s);p.lineTo(-5*s,1.4*s);p.lineTo(-7.500*s,-1.500*s);p.closePath();
      pRich(b,p,col,s,{y0:-6*s,y1:6*s,ao:0.26,lw:1.6,tex:()=>{// paint worn off to the wood at the ends, grain showing through
          b.fillStyle=dA(wood,0.9);for(let k=0;k<6;k++){b.beginPath();b.ellipse(dR(R,-7,-1)*s,dR(R,-5,5)*s,dR(R,1.4,3.4)*s,dR(R,0.4,0.9)*s,0,0,TAU);b.fill();}for(let k=0;k<3;k++){b.beginPath();b.ellipse(dR(R,14,22)*s,dR(R,-4,4)*s,dR(R,1,2)*s,0.5*s,0,0,TAU);b.fill();}b.strokeStyle=dA(P.s0,0.28);b.lineWidth=0.5*s;for(const v of [-3.4,-0.8,2,4.2]){b.beginPath();b.moveTo(-7*s,v*s);b.bezierCurveTo(4*s,(v+0.9)*s,12*s,(v-0.9)*s,24*s,v*s);b.stroke();}}});
      // letters nobody can read, cut into the board: a dark groove with a lit lower edge
      for(const [o,c,w] of [[0.7,'rgba(255,255,255,0.5)',1.1],[0,P.ink,1.4]]){b.strokeStyle=c;b.lineWidth=w*s;b.lineCap='round';b.lineJoin='round';b.beginPath();const G=(x,yy,m)=>m?b.moveTo((x+o)*s,(yy+o)*s):b.lineTo((x+o)*s,(yy+o)*s);b.ellipse((1.6+o)*s,o*s,2*s,2.4*s,0,0,TAU);G(6,-2.6,1);G(8.4,2.8);G(10.8,-2.6);G(14,-2.4,1);G(14,2.4);G(12.6,0.2,1);G(15.6,-0.4);b.stroke();}
      for(const v of [-2.8,2.8]){b.fillStyle='#5a5468';b.beginPath();b.arc(-1*s,v*s,0.95*s,0,TAU);b.fill();b.fillStyle='#ffffff';b.beginPath();b.arc(-1.300*s,(v-0.3)*s,0.35*s,0,TAU);b.fill();}b.restore();}
    // cord wound round the joint
    for(let k=0;k<4;k++)dStroke(b,()=>{b.moveTo(-3.2*s,(-37.2+k*1.5)*s);b.quadraticCurveTo(0,(-35.7+k*1.5)*s,3.2*s,(-37.4+k*1.5)*s);},'#e8cf94',0.9*s,P.ink,0.8*s);
    b.restore();for(let k=0;k<3;k++)pBoulder(b,R,(k-1)*6*s,2.5*s,dR(R,3,4.6)*s,dR(R,3,5)*s,dMix(P.g1,P.near,0.5),s*0.7);pRoot(b,R,11*s,s);return {rx:6*s,ry:3*s,h:52*s,solid:1};},
  geode(b,D,R,s){const P=D.P,shell=dMix(P.g1,P.mid,0.4),ic=dPick(R,[P.a1,P.a2,P.gl]),rx=21*s,ry=27*s;// an egg of stone split down the middle: rind, banded agate, a cave of crystal
    pContact(b,0,1*s,29*s,8*s);dGlow(b,0,-ry*0.5,34*s,ic,0.4);const p=new Path2D();p.moveTo(-rx,1*s);p.bezierCurveTo(-rx*1.18,-ry*0.7,-rx*0.6,-ry*1.05,-rx*0.1,-ry);p.lineTo(rx*0.1,-ry*0.92);p.bezierCurveTo(rx*0.85,-ry*0.98,rx*1.15,-ry*0.5,rx,1*s);p.closePath();
    pRich(b,p,shell,s,{y0:-ry,tex:()=>{pSpeck(b,R,22,-rx,rx,-ry,0,dA(P.s0,0.34),s);pSpeck(b,R,9,-rx,rx,-ry,0,'rgba(255,255,255,0.28)',s);pCrack(b,R,-rx*0.75,-ry*0.7,10*s,s,dA(P.s0,0.6));pCrack(b,R,rx*0.6,-ry*0.8,9*s,s,dA(P.s0,0.6));}});
    const hy=-ry*0.45,hr=rx*0.74,J=[];for(let k=0;k<16;k++)J.push((k%2?0.88:1)*dR(R,0.95,1.04));const blob=q=>{const h=new Path2D();J.forEach((j,k)=>{const a=k/16*TAU;h.lineTo(Math.cos(a)*hr*q*j,hy+Math.sin(a)*hr*0.86*q*j);});h.closePath();return h;};
    b.lineJoin='round';[[1,dMix(ic,'#fff8ec',0.75)],[0.9,dMix(ic,P.s0,0.35)],[0.82,dMix(ic,'#ffffff',0.45)],[0.75,dMix(ic,P.s0,0.55)]].forEach(([q,c],i)=>{const h=blob(q);b.fillStyle=c;b.fill(h);b.lineWidth=(i?0.8:1.7)*s;b.strokeStyle=i?dA(P.ink,0.45):P.ink;b.stroke(h);});const hole=blob(0.72);b.save();b.clip(hole);b.fillStyle=dMix(ic,P.s0,0.8);b.fillRect(-rx,-ry,rx*2,ry*1.2);dGlow(b,0,hy,hr*1.1,ic,1);
    for(const [n,len,w,c0,c1] of [[13,0.36,4,dMix(ic,P.s0,0.35),dMix(ic,P.s0,0.6)],[11,0.5,4.4,dMix(ic,'#ffffff',0.6),dMix(ic,P.s0,0.15)]])for(let k=0;k<n;k++){const a=(k+0.5*(n%2))/n*TAU,ca=Math.cos(a),sa=Math.sin(a),x=ca*hr*0.78,y=hy+sa*hr*0.68,l=hr*len*dR(R,0.75,1.15),tx=x-ca*l,ty=y-sa*l*0.9;for(const e of [-1,1]){b.fillStyle=e<0?c0:c1;b.beginPath();b.moveTo(x,y);b.lineTo(x-sa*w*s*e*0.7,y+ca*w*s*e*0.7);b.lineTo(x-ca*l*0.6-sa*w*s*e*0.55,y-sa*l*0.55+ca*w*s*e*0.55);b.lineTo(tx,ty);b.closePath();b.fill();b.lineWidth=0.7*s;b.strokeStyle=dA(P.ink,0.6);b.stroke();}}b.restore();b.lineWidth=1.1*s;b.strokeStyle=P.ink;b.stroke(hole);
    pSparkle(b,-hr*0.4,hy-hr*0.36,4*s,'#ffffff');pSparkle(b,hr*0.36,hy+hr*0.18,2.6*s,'#ffffff');for(const [x,a,l,w] of [[-19,-0.5,11,2.6],[-13,-0.15,7,2],[12,0.2,8,2.2],[19,0.55,12,2.8]])gemPrism(b,x*s,1.5*s,a,l*dR(R,0.9,1.15)*s,w*s,dMix(ic,'#ffffff',0.1),R,s,{lite:1});pMoss(b,R,-rx*0.98,-rx*0.1,x=>-ry*(0.98-Math.pow(Math.abs(x/rx),3)*0.55),dMix(P.g0,P.a1,0.25),s);pDrift(b,R,0,3*s,23*s,4*s,s);pRoot(b,R,24*s,s);
    return {rx:rx*0.95,ry:rx*0.3,h:ry,solid:1,glow:ic,gy:hy};},
  idol(b,D,R,s){const P=D.P,st=dMix(P.mid,'#b0a8b8',0.42),dk=dMix(st,P.s0,0.55),lt=dMix(st,'#fff6e0',0.35),v=Math.floor(R()*3);// a little stacked god: plinth, folded-hands belly, a big face, a crown of its own
    const seg=(w0,w1,y,h,c,r)=>{const p=new Path2D();p.moveTo(-w0*s,y*s);p.quadraticCurveTo(-(w0+r)*s,(y-h*0.5)*s,-w1*s,(y-h)*s);p.quadraticCurveTo(0,(y-h-2.4)*s,w1*s,(y-h)*s);p.quadraticCurveTo((w0+r)*s,(y-h*0.5)*s,w0*s,y*s);p.quadraticCurveTo(0,(y+3)*s,-w0*s,y*s);p.closePath();pRich(b,p,c,s,{y0:(y-h)*s,y1:y*s,tex:()=>{b.fillStyle=dA(P.s0,0.2);b.fillRect(w0*0.35*s,(y-h-4)*s,w0*2*s,(h+8)*s);pSpeck(b,R,8,-w0*s,w0*s,(y-h)*s,y*s,dA(P.s0,0.35),s);pCrack(b,R,dR(R,-0.7,0.7)*w0*s,(y-h)*s,h*0.7*s,s,dA(P.s0,0.55));}});};
    pContact(b,0,1*s,26*s,8*s);seg(17,15,1,7,dMix(st,P.s0,0.2),0);seg(11,12.5,-7,16,st,3);for(const sd of [-1,1]){const a=dLimb(dBez([sd*12*s,-21*s],[sd*19*s,-16*s],[sd*15*s,-9*s],[sd*3.4*s,-12*s]),5*s,4*s);dFill(b,a,lt,{d:1.2*s,lw:1.3*s});}
    b.strokeStyle=P.gl;b.lineWidth=1.3*s;b.beginPath();b.arc(0,-18*s,2.2*s,0,TAU);b.stroke();dGlow(b,0,-18*s,8*s,P.gl,0.8);
    if(v===0){for(const sd of [-1,1]){const h=dLimb(dBez([sd*11*s,-41*s],[sd*22*s,-42*s],[sd*22*s,-52*s],[sd*17*s,-57*s]),6*s,1.6*s);dFill(b,h,lt,{d:1.2*s,lw:1.4*s});}}else if(v===1){for(let k=-2;k<=2;k++){const p=new Path2D(),x=k*5.4;p.moveTo((x-3)*s,-45*s);p.quadraticCurveTo((x*1.5-3.4)*s,(-54+Math.abs(k)*2)*s,x*1.55*s,(-60+Math.abs(k)*3)*s);p.quadraticCurveTo((x*1.5+3.4)*s,(-54+Math.abs(k)*2)*s,(x+3)*s,-45*s);p.closePath();dFill(b,p,k%2?P.a1:P.a2,{d:1.1*s,lw:1.3*s});}}else{const p=new Path2D();p.arc(0,-47*s,11*s,Math.PI,0);p.closePath();dFill(b,p,lt,{d:1.4*s,lw:1.4*s});dFill(b,dCirc(0,-55*s,3*s),P.gl,{d:0.6*s,lw:1.2*s});dGlow(b,0,-55*s,12*s,P.gl,0.7);}
    seg(13,14,-23,24,dMix(st,'#ffffff',0.08),2.5);for(const sd of [-1,1]){const e=dEll(sd*6*s,-36*s,4.8*s,3.6*s,sd*0.2);b.fillStyle=dMix(P.s0,'#000008',0.4);b.fill(e);b.lineWidth=1.3*s;b.strokeStyle=P.ink;b.stroke(e);dGlow(b,sd*6*s,-36*s,8*s,P.gl,0.9);b.fillStyle=dMix(P.gl,'#ffffff',0.4);b.beginPath();b.ellipse(sd*5.4*s,-36*s,1.3*s,2.2*s,0,0,TAU);b.fill();}
    {const br=new Path2D();br.moveTo(-13*s,-39*s);br.quadraticCurveTo(-7*s,-45*s,0,-40.5*s);br.quadraticCurveTo(7*s,-45*s,13*s,-39*s);br.quadraticCurveTo(7*s,-42*s,2.6*s,-37.5*s);br.lineTo(3.4*s,-31.5*s);br.lineTo(-3.4*s,-31.5*s);br.lineTo(-2.6*s,-37.5*s);br.quadraticCurveTo(-7*s,-42*s,-13*s,-39*s);br.closePath();dFill(b,br,lt,{d:1*s,lw:1.3*s});}
    const m=new Path2D();m.moveTo(-8*s,-28.5*s);m.lineTo(8*s,-28.5*s);m.quadraticCurveTo(7*s,-24*s,0,-23.6*s);m.quadraticCurveTo(-7*s,-24*s,-8*s,-28.5*s);m.closePath();b.fillStyle=dMix(P.s0,'#000008',0.4);b.fill(m);b.save();b.clip(m);b.fillStyle='#f4ecd8';for(let k=-2;k<=2;k++)b.fillRect((k*3.2-1.2)*s,-29*s,2.4*s,2.8*s);b.restore();b.lineWidth=1.3*s;b.strokeStyle=P.ink;b.stroke(m);
    const bowl=new Path2D();bowl.moveTo(-9*s,-2*s);bowl.quadraticCurveTo(-7*s,6*s,0,6*s);bowl.quadraticCurveTo(7*s,6*s,9*s,-2*s);bowl.quadraticCurveTo(0,0,-9*s,-2*s);bowl.closePath();pRich(b,bowl,'#d8a848',s,{y0:-2*s,y1:6*s,lw:1.3,d:1.2});
    // stretched ears with plugs, moss that has crept over the plinth, burnt-down candles round the foot
    for(const sd of [-1,1]){const e=new Path2D();e.ellipse(sd*15*s,-35*s,2.6*s,6*s,sd*-0.1,0,TAU);dFill(b,e,st,{d:0.8*s,lw:1.2*s});dFill(b,dCirc(sd*15.2*s,-31.5*s,1.9*s),'#d8a848',{d:0.5*s,lw:0.9*s});}
    pMoss(b,R,-15*s,-3*s,x=>-5.5*s,dMix(P.g0,'#8ad84a',0.35),s*0.6);
    for(const [x,l] of [[-19,8],[-14.5,4.5],[18,6]]){const c=new Path2D();c.moveTo((x-1.9)*s,4*s);c.lineTo((x-1.6)*s,(4-l)*s);c.quadraticCurveTo(x*s,(2.8-l)*s,(x+1.6)*s,(4-l)*s);c.lineTo((x+1.9)*s,4*s);c.quadraticCurveTo(x*s,5*s,(x-1.9)*s,4*s);c.closePath();dFill(b,c,'#f6ead0',{d:0.8*s,lw:1*s});b.strokeStyle='#ffffff';b.lineWidth=0.8*s;b.lineCap='round';b.beginPath();b.moveTo((x+0.8)*s,(4-l)*s);b.lineTo((x+0.9)*s,(4-l*0.55)*s);b.stroke();dGlow(b,x*s,(1.6-l)*s,8*s,'#ffb03a',0.7);const f=new Path2D();f.moveTo(x*s,(-0.8-l)*s);f.quadraticCurveTo((x+1.4)*s,(1.6-l)*s,x*s,(2.9-l)*s);f.quadraticCurveTo((x-1.4)*s,(1.6-l)*s,x*s,(-0.8-l)*s);b.fillStyle='#ffd25a';b.fill(f);b.fillStyle='#fff8dc';b.beginPath();b.ellipse(x*s,(2-l)*s,0.4*s,0.8*s,0,0,TAU);b.fill();}
    pRoot(b,R,21*s,s);
    return {rx:16*s,ry:5*s,h:47*s,solid:1,glow:P.gl,gy:-4*s,live:'bowl'};},
  barrel(b,D,R,s){const P=D.P,col=dPick(R,['#d8b040','#4a86c8','#c84a4a','#5a9a66','#8a6ac8']),goo=dPick(R,[P.a1,P.gl,'#9cff5a']),mode=dPick(R,['upright','tipped','leak','tipped','leak']),side=R()<0.5?-1:1,H=34*s,rx=12*s,
      F={mode,side,goo,lvl:dR(R,0.8,1),end:0,dur:dR(R,35,75),pts:Array.from({length:11},()=>dR(R,0.8,1.12)),ph:R()};
    if(mode==='tipped'){// lying on its side; what is left inside pours out of the open end and spreads over the ground
      const mx=side*H*0.5;F.dur=dR(R,25,50);
      b.save();b.translate(-side*H*0.5,-rx+1*s);b.rotate(side*Math.PI/2+dR(R,-0.04,0.04));pDrum(b,R,P,s,col,goo,'open');b.restore();
      F.mx=mx;F.my=-rx+1*s;F.mrx=3.4*s;F.mry=rx;F.prx=dR(R,22,32)*s;F.pcx=mx+side*F.prx*0.55;
      return {rx:(H*0.5+4*s),ry:6*s,h:rx*2,solid:1,live:'barrel',flow:F,gx:F.pcx,gc:goo};}
    const lean=dR(R,-0.06,0.06);F.lean=lean;F.H=H;F.rx=rx;
    if(mode==='leak'){// punctured: a jet whose reach falls as the level inside drops, then a dribble, then nothing
      const fr=dR(R,0.2,0.6),hy=-H*fr,hx=side*(rx+0.4*s);F.end=fr;F.dur=dR(R,40,80);
      b.save();b.rotate(lean);pDrum(b,R,P,s,col,goo,'lid');
      b.fillStyle='#1a0a22';b.beginPath();b.ellipse(hx-side*1.2*s,hy,1.8*s,2.3*s,0,0,TAU);b.fill();b.strokeStyle=dMix(col,'#ffffff',0.4);b.lineWidth=0.9*s;
      for(let k=0;k<5;k++){const q=k/5*TAU;b.beginPath();b.moveTo(hx-side*1.2*s+Math.cos(q)*2*s,hy+Math.sin(q)*2.5*s);b.lineTo(hx-side*1.2*s+Math.cos(q+0.3)*3.2*s,hy+Math.sin(q+0.3)*3.8*s);b.stroke();}
      b.restore();F.hx=hx-side*0.8*s;F.hy=hy;F.v0=dR(R,28,48)*s;F.va=-dR(R,0,0.5);F.g=70*s;F.prx=dR(R,16,24)*s;
      return {rx:13*s,ry:5*s,h:H,solid:1,live:'barrel',flow:F,gx:hx+side*F.v0*0.6,gc:goo};}
    // upright and brim-full: the goo foams over the rim and runs down the side in thin rivulets
    b.save();b.rotate(lean);pDrum(b,R,P,s,col,goo,'full');b.restore();F.dur=dR(R,30,60);
    const n=1+Math.floor(R()*3);F.riv=[];for(let i=0;i<n;i++)F.riv.push({x:dR(R,-0.75,0.75)*rx,w:dR(R,1.3,2.2)*s,sp:dR(R,0.25,0.5),ph:R(),len:i===0?1:dR(R,0.3,0.75)});
    F.prx=dR(R,14,22)*s;F.pcx=F.riv[0].x;
    return {rx:13*s,ry:5*s,h:H,solid:1,live:'barrel',flow:F,gx:F.pcx,gc:goo};},
  // a pitcher plant. it has caught something bigger than a fly
  stalk(b,D,R,s,sp){const P=D.P,h=dR(R,42,54)*s*(sp?sp.h:1),c1=sp?sp.c1:P.a1,c3=sp?sp.c3:P.a2,X=dR(R,-3,3)*s,w=10.5*s,lip=dMix(c3,'#ff5a7a',0.25);
    for(const [a,l,up] of [[-1,22,0.7],[1,21,0.62],[-1,16,0.3],[1,17,0.28]])pLeaf(b,0,0,a,l*s,up,dMix(dMix(c1,P.g0,0.35),'#ffffff',up>0.6?0:0.1),s);pRoot(b,R,10*s,s);
    const p=new Path2D();p.moveTo(-2.4*s,0);p.bezierCurveTo(-4*s,-h*0.16,X-w*1.12,-h*0.22,X-w,-h*0.5);p.bezierCurveTo(X-w*0.9,-h*0.72,X-w*0.66,-h*0.82,X-w*0.86,-h);p.lineTo(X+w*0.86,-h);p.bezierCurveTo(X+w*0.66,-h*0.82,X+w*0.9,-h*0.72,X+w,-h*0.5);p.bezierCurveTo(X+w*1.12,-h*0.22,4*s,-h*0.16,2.4*s,0);p.closePath();dFill(b,p,c1,{d:2.2*s,lw:1.5*s});
    b.save();b.clip(p);{const g=b.createLinearGradient(0,-h,0,0);g.addColorStop(0,dA(lip,0.75));g.addColorStop(0.45,dA(lip,0.12));g.addColorStop(1,dA(P.s0,0.25));b.fillStyle=g;b.fillRect(-w*2,-h,w*4,h);}
    b.lineCap='round';for(let k=-3;k<=3;k++){b.strokeStyle=dA(dMix(lip,'#5a0a3a',0.45),0.6);b.lineWidth=(k%2?0.8:1.2)*s;b.beginPath();b.moveTo(X+k*w*0.24,-h);b.quadraticCurveTo(X+k*w*0.36,-h*0.5,k*0.6*s,-2*s);b.stroke();}for(let k=0;k<11;k++){b.fillStyle=dA(dMix(lip,'#5a0a3a',0.35),0.55);b.beginPath();b.ellipse(X+dR(R,-0.8,0.8)*w,-h*dR(R,0.25,0.85),dR(R,0.8,2)*s,dR(R,0.7,1.5)*s,0.3,0,TAU);b.fill();}
    // the level of what it is digesting shows through the wall
    b.fillStyle=dA(P.gl,0.26);b.fillRect(-w*2,-h*0.42,w*4,h);b.strokeStyle=dA('#ffffff',0.4);b.lineWidth=0.9*s;b.beginPath();b.ellipse(X,-h*0.42,w*0.92,1.8*s,0,0,Math.PI);b.stroke();b.fillStyle='rgba(255,255,255,0.4)';b.beginPath();b.ellipse(X-w*0.58,-h*0.5,1.5*s,h*0.16,0.06,0,TAU);b.fill();b.restore();
    return {rx:7*s,ry:3*s,h,soft:1,flex:0.8,live:'jug',ex:X,ey:-h,er:w,c3:lip,c1};},
};
const PSOLID={cave:['rock','rock','tvset','sign','barrel','robot','crystal'],moss:['rock','rock','idol','barrel','geode'],crypt:['idol','tvset','sign','rock'],
  sunken:['rock','geode','barrel','tvset'],ice:['crystal','rock','sign','robot','crystal'],library:['tvset','sign','idol','rock'],hell:['rock','crystal','idol','barrel'],void:['crystal','geode','tvset','robot','idol']};
const PSOFT_SOLID=new Set(['cactus','pine','mush']);
// bake one standing thing into its own small picture (once per room), so drawing it every frame is a single image
function propMake(D,R,kind,x,y,s,sp){const bw=150*s,bh=150*s,ox=bw/2,oy=bh-22*s;const [c,b]=wCanvas(bw,bh);b.translate(ox,oy);DC=D;let o;const sd0=D.seed+Math.round(x*7+y*3);stBegin(b,s);
  if(PDRAW[kind])o=PDRAW[kind](b,D,R,s,sp);else{dFlora(b,D,sp,0,0,s,R);if(sp.t!=='tooth'&&sp.t!=='hand')gLip(b,dRng(D.seed+Math.round(x*7)),0,0.6*s,PSOFT_SOLID.has(sp.t)?9*s:7*s,s);o=PSOFT_SOLID.has(sp.t)?{rx:7*s,ry:3*s,h:44*s*sp.h,solid:1}:{rx:9*s,ry:4*s,h:40*s*sp.h,soft:1,flex:sp.t==='fern'||sp.t==='anemone'||sp.t==='coral'?0.8:1};}
  const st=stSeat(D,sd0,s,o,kind==='flora'||kind==='stalk');
  return Object.assign({hx:x,hy:y,...st,kind,x,y,s,spr:c,ox,oy,bw,bh,ang:0,av:0,q:0,qv:0,ph:R()*TAU,blink:R()*5,look:0},o);}
// one object per step: each takes 5-15 ms to draw, and all of them in one frame was a visible hitch
function propsBuild(D,R,w,h,hz,boss){D._rn=0;const L=WPROP.list=[],Q=[],add=p=>{L.push(p);if(WPROP.list!==L)WPROP.list.push(p);},fy=h*0.6,{px,py}=playerPos(),s0=Math.max(0.7,Math.min(1.5,h/620)),ok=(x,y,rx)=>{
    if(Math.abs(x-px)<w*0.17+rx&&y>py-150)return false;            // the wizard's corner stays open
    if((x<70+rx||x>w-70-rx)&&y>fy+10&&y<h-190)return false;          // so do the walkers' doors at the sides
    if(boss&&Math.abs(x-w/2)<w*0.2&&y<fy+70)return false;
    if((D._wet||[]).some(q=>Math.abs(q[0]-x)<q[2]+rx*1.25&&Math.abs(q[1]-y)<q[2]*0.3+rx*0.45+4))return false;   // not with its feet in a pool
    return !L.some(p=>Math.hypot((p.x-x)/1.6,p.y-y)<(p.rx+rx)*0.75+14);};
  if(boss&&BPROP[D.st])return bossPairs(D,R,w,h,hz,s0,ok,add);
  const nS=Math.max(2,Math.round(w/420)),nF=Math.max(2,Math.round(w/340)),pool=PSOLID[D.key]||PSOLID.cave;
  let i=0,tries=0;const one=(n,max,f)=>{for(let j=0;j<n;j++)Q.push(()=>{while(i<=j&&tries<max){tries++;f();}});Q.push(()=>{i=tries=0;});};
  one(nS,60,()=>{const y=hz+26+(h-hz-80)*Math.pow(R(),0.9),z=dDepth(y,hz,h),s=s0*(0.65+z*0.75),x=dR(R,0.04,0.96)*w;if(!ok(x,y,22*s))return;{const q=dPick(R,pool),re=[D.seed+i*31+7,D._rs,D._rn],p=propMake(D,dRng(re[0]),q,x,y,s);p.re=re;add(p);}i++;});
  one(nF,80,()=>{const y=hz+20+(h-hz-70)*R(),z=dDepth(y,hz,h),s=s0*(0.6+z*0.8),x=(R()<0.5?dR(R,0.02,0.3):dR(R,0.7,0.98))*w;if(!ok(x,y,10*s))return;
    const sp=dPick(R,D.fl);add(R()<(/flesh|web/.test(D.st||'')?0.2:0.025)?propMake(D,dRng(D.seed+i*17+3),'stalk',x,y,s,sp):propMake(D,dRng(D.seed+i*17+3),'flora',x,y,s,sp));i++;});
  // big plants half out of frame in the lower corners, in front of everything
  Q.push(()=>{const sd=R()<0.5?-1:1;const x=sd<0?w*dR(R,-0.02,0.05):w*dR(R,0.95,1.02),sp=dPick(R,D.fl),p=propMake(D,dRng(D.seed+sd*5+11),'flora',x,h+8,s0*dR(R,1.7,2.2),sp);p.soft=1;p.solid=0;add(p);});return Q;}

/* ---------- motion: plants are springs, solid things squash a little when something lands on them ---------- */
function propsStep(t,dt){dt=Math.min(dt,0.05);if(WPROP.list.some(p=>(p.lift&&p.lift.t>1.2)||p.gone))for(const p of WPROP.list)if((p.lift&&p.lift.t>1.2)||p.gone)stLeave(p);if(WPROP.list.some(p=>(p.lift&&p.lift.t>1.2)||p.gone))WPROP.list=WPROP.list.filter(p=>!(p.lift&&p.lift.t>1.2)&&!p.gone);for(const p of WPROP.list){if(p.lift){p.lift.t+=dt;continue;}if(p.drop){dropStep(p,dt);continue;}
  if(p.fly){const F=p.fly,gr=AG()*0.9;F.vz-=gr*dt;F.z+=F.vz*dt;p.x+=F.vx*dt;F.rot+=F.vr*dt;
    if(F.z<=0){F.z=0;if(F.bounce<2&&Math.abs(F.vz)>120){F.vz=-F.vz*0.4;F.vx*=0.75;F.vr*=0.7;F.bounce++;burst(p.x,p.y,'#c8b898',4,'smoke',90);}else{F.vz=0;F.vx*=Math.pow(0.3,dt);}}
    if(p.x<-p.bw||p.x>W+p.bw||Math.abs(F.vx)<20)p.gone=1;continue;}
  if(p.shat){shatStep(p,dt);if(p.gone)continue;continue;}
  if(p.burn){const B=p.burn;B.t+=dt;const k=B.t/B.T,fr=burnFront(k),cr=burnCrumble(k);
    if(k<0.62&&Math.random()<dt*26)burst(p.x+rand(-p.rx,p.rx)*0.8,p.y-p.h*fr,Math.random()<0.5?'#ffd25a':'#ff6a1a',1,'ember',110);
    if(k<0.75&&Math.random()<dt*7)burst(p.x+rand(-p.rx,p.rx)*0.4,p.y-p.h*Math.max(fr,0.3)-8,'#2e262a',1,'smoke',45);
    if(cr>0&&cr<1&&Math.random()<dt*34)burst(p.x+rand(-p.rx,p.rx)*0.8,p.y-p.h*(1-cr),Math.random()<0.75?'#5e5658':'#ff8a3a',1,'dot',40);
    if(k>=1){p.gone=1;scarAdd('scorch',p.x,p.y,p.rx*1.3+8);}if(k>=0.62&&!B.ash){B.ash=1;ashPile(p.x,p.y+1,p.rx*0.9+5,4+p.h*0.12);}continue;}
  if(p.fire)barrelFireStep(p,dt);
  if(p.smoke>0){p.smoke-=dt;if(Math.random()<dt*8)burst(p.x+rand(-p.rx,p.rx)*0.5,p.y-p.h*0.7,'#3a3034',1,'smoke',40);}
  if(p.skid){const S=p.skid;S.t+=dt;p.x+=S.v*dt;S.v*=Math.pow(0.05,dt);p.ang=clamp(S.v*0.0006,-0.3,0.3);if(Math.random()<dt*14)g_skidDust(p);if(Math.abs(S.v)<8){p.skid=null;p.ang=0;}if(p.x<-p.bw||p.x>W+p.bw)p.gone=1;continue;}
  if(p.soft){const wind=Math.sin(t*1.3+p.ph)*0.035*(p.flex||1)+Math.sin(t*2.9+p.ph*2)*0.012;p.av+=(-38*(p.ang-wind)-5.5*p.av)*dt;p.ang=clamp(p.ang+p.av*dt,-0.85,0.85);}
  if(p.q||p.qv){p.qv+=(-180*p.q-11*p.qv)*dt;p.q+=p.qv*dt;if(Math.abs(p.q)<0.001&&Math.abs(p.qv)<0.01)p.q=p.qv=0;}
  if(p.flow&&p.flow.lvl>p.flow.end)p.flow.lvl=Math.max(p.flow.end,p.flow.lvl-dt/p.flow.dur);p.blink-=dt;if(p.blink<0)p.blink=dR(Math.random,2.5,6);}}
// a plant's burn: the fire catches at the foot and climbs it, leaving the part below black with glowing cracks; the
// flames die down, the black husk crumbles away from the top into ash, and a small smouldering heap is left
function burnFront(k){const u=Math.max(0,Math.min(1,(k-0.06)/0.46));return u*u*(3-2*u);}
function burnCrumble(k){return Math.max(0,Math.min(1,(k-0.6)/0.36));}
function g_burnEmber(p,k){burst(p.x+rand(-p.rx,p.rx),p.y-p.h*rand(0.2,0.9),Math.random()<0.5?'#ffb03a':'#ff6a1a',1,'ember',120);if(Math.random()<0.3)burst(p.x,p.y-p.h*0.9,'#3a3034',1,'smoke',50);}
function g_burnAsh(p,k){burst(p.x+rand(-p.rx,p.rx),p.y-p.h*(1-k)*0.8,Math.random()<0.7?'#6a6268':'#ff8a3a',1,'dot',50);}
function g_skidDust(p){burst(p.x-Math.sign(p.skid.v)*p.rx,p.y,'#c8b898',1,'smoke',60);}
function propPoke(p,vx,bump){if(p.soft)p.av+=clamp(vx*0.012,-3,3);else p.qv+=bump||0;}
// a push from a blast: plants lean away, solid things jump
function propsImpulse(x,y,R0,k){for(const p of WPROP.list){const d=Math.hypot(p.x-x,(p.y-y)*1.6);if(d>R0)continue;const f=(1-d/R0)*k,sd=Math.sign(p.x-x)||1;if(p.soft)p.av+=sd*f*6;else p.qv+=f*5;}}
// how sturdy each thing is, 0 (a leaf) to 1 (a boulder): the gravity wave throws light things off the screen,
// shoves middling ones skidding across the ground and only jolts the heaviest
const PSTURDY={rock:1,idol:0.9,geode:0.85,robot:0.62,crystal:0.58,tvset:0.5,barrel:0.42,sign:0.36,stalk:0.22};
function propSturdy(p){if(p.kind==='flora')return p.solid?0.3:0.1;return PSTURDY[p.kind]??0.6;}
// the gravity wave from (x,y): power falls off with distance, then sturdiness decides what happens
function quakeShove(x,y,pow){const R0=Math.max(W,H)*1.05;
  for(const p of WPROP.list){if(p.lift||p.fly||p.shat||p.burn)continue;const dx=p.x-x,dy=(p.y-y),d=Math.hypot(dx,dy),near=Math.max(0,1-d/R0),f=near*(1.2+0.4*pow),st=propSturdy(p),sd=Math.sign(dx)||1;if(f<=0)continue;
    if(propReact(p,'quake',f,sd))continue;
    if(f>st*1.3+0.08){// thrown: off the screen, spinning, faster the lighter and closer it is
      const v=clamp((f-st*1.3)/0.9,0,1),vx=sd*(700+1500*v)*(1-st*0.4);p.fly={vx,vz:260+520*v*(1-st*0.5),z:0,rot:0,vr:sd*rand(4,9)*(1.2-st),bounce:0};p.solid=0;p.soft=0;
      burst(p.x,p.y-4,'#c8b898',6,'smoke',120);}
    else if(f>st*0.62){// skids away along the ground, rocking, kicking up dust
      p.skid={v:sd*(400+1200*(f-st*0.62))*(1.2-st*0.6),t:0};p.qv+=f*4;burst(p.x,p.y-2,'#c8b898',4,'smoke',90);}
    else{if(p.soft)p.av+=sd*f*9;else p.qv+=f*7;}}
  ashKick(x,y,R0,600+300*pow,0);
  etkiWave(x,y,R0);}
// the meteor going over: plants it passes near catch fire and burn to ash, light things are thrown off its path,
// heavy ones are scorched and rocked, critters run burning, and the ground under a low pass is seared
function meteorSweep(m,dt){const R0=70*m.size,gy0=afy()+20;
  for(const p of WPROP.list){if(p.lift||p.fly||p.burn||p.shat)continue;const cy=p.y-p.h*0.5,d=Math.hypot(p.x-m.x,cy-m.y);if(d>R0+p.h*0.4)continue;
    const st=propSturdy(p),near=1-d/(R0+p.h*0.4),sd=Math.sign(p.x-m.x)||1;
    if(propReact(p,'meteor',near,sd))continue;
    if(p.kind==='flora'||p.kind==='stalk'||st<0.25){p.burn={t:0,T:rand(2.6,3.2)};p.solid=0;burst(p.x,cy,C.orange,10,'ember',200);burst(p.x,cy,C.yellow,4,'ember',140);}
    else if(st<0.6&&near>0.35){p.fly={vx:sd*(500+700*near)+m.vx*500,vz:300+300*near,z:0,rot:0,vr:sd*rand(5,9),bounce:0};p.solid=0;p.soft=0;p.scorch=Math.max(p.scorch||0,0.55);burst(p.x,cy,C.orange,8,'ember',220);}
    else{p.scorch=Math.min(0.65,(p.scorch||0)+0.45*near+0.15);p.qv+=2.5*near+0.6;if(!p.smoke)p.smoke=2.5;burst(p.x,cy,C.orange,6,'ember',160);}}
  etkiHit(m.x,m.y,R0*1.35,'meteor',{dir:Math.abs(m.vx)>0.3?Math.sign(m.vx):0});lampsHit(m.x,m.y,R0*1.7,Math.sign(m.vx));
  ashKick(m.x,m.y+20,90*m.size,380,0);
  // a low pass sears a line of burns along the ground beneath it
  if(m.y>gy0&&m.y<H-20){if(!m.streak||WSCAR.list.indexOf(m.streak)<0)m.streak=scarAdd('streak',m.x,m.y+18,1);const P=m.streak.pts,l=P[P.length-1];
    if(!l||Math.hypot(m.x-l[0],m.y+18-l[1])>7)P.push([m.x,m.y+18,(17+8*m.size)*(0.85+0.3*Math.random()),m.streak.t]);}}
// toon fire: layered tongues (dark red rim, orange body, yellow heart, white core); each is a teardrop whose sides
// sway more towards the tip, two side licks flicker out of step, and a blob of flame breaks off the tip and rises
const FIRE_COL=['#c22a1c','#f3601e','#ffab2e','#ffe37a','#fffbe8'];
function fireTongue(x,y,w,h,t,sd,lean){const sw=v=>Math.sin(t*v+sd),tx=x+lean*h*0.28+sw(7.3)*w*0.3,ty=y-h,p=new Path2D();
  p.moveTo(x-w*0.5,y);p.bezierCurveTo(x-w*0.66,y-h*0.34,x-w*0.28+sw(5.1)*w*0.22,y-h*0.64,tx,ty);
  p.bezierCurveTo(x+w*0.3+sw(6.3)*w*0.22,y-h*0.6,x+w*0.66,y-h*0.3,x+w*0.5,y);p.quadraticCurveTo(x,y+w*0.3,x-w*0.5,y);return p;}
function toonFire(c,x,y,sz,t,seed,a,glow){if(sz<1.5)return;a=a==null?1:a;
  const h0=sz*(0.92+0.12*Math.sin(t*11+seed*3)+0.06*Math.sin(t*23+seed)),w0=sz*0.6,lean=Math.sin(t*1.7+seed)*0.35;
  c.save();if(glow!==0){c.globalCompositeOperation='lighter';c.globalAlpha=a*0.3;c.drawImage(glowSpr('#ff7a2a'),x-sz,y-sz*1.25,sz*2,sz*2);c.globalCompositeOperation='source-over';}
  c.globalAlpha=a;
  for(const [dx,k,ph] of [[-0.34,0.6,1.3],[0.32,0.68,2.9]]){c.fillStyle=FIRE_COL[0];c.fill(fireTongue(x+dx*w0,y,w0*0.5,h0*k*(0.8+0.25*Math.sin(t*9+seed+ph)),t*1.15,seed+ph,lean+dx));}
  for(const [k,ci] of [[1,0],[0.76,1],[0.52,2],[0.27,3]]){const P=fireTongue(x,y,w0*k,h0*k*(ci?0.95:1),t,seed+ci*0.7,lean*(1-ci*0.18));c.fillStyle=FIRE_COL[ci];c.fill(P);
    if(!ci){c.lineWidth=Math.max(0.7,sz*0.04);c.strokeStyle='rgba(74,12,14,0.5)';c.stroke(P);}}
  const u=(t*1.5+seed*0.37)%1,bx=x+lean*h0*0.3+Math.sin(t*5+seed)*w0*0.18,by=y-h0*(0.92+u*0.6),br=w0*0.17*(1-u);
  if(br>0.4){c.fillStyle=FIRE_COL[u<0.45?2:1];c.beginPath();c.ellipse(bx,by,br,br*1.5,0,0,TAU);c.fill();}
  c.restore();}
// a burnt look for a sprite, made once: the same shape filled near-black, and a layer of ember cracks over it
function charSprites(p){if(p.charSpr)return;const mk=()=>{const k=document.createElement('canvas');k.width=Math.max(1,Math.ceil(p.bw));k.height=Math.max(1,Math.ceil(p.bh));return k;};
  const a=mk(),x=a.getContext('2d');x.filter='brightness(0.32) saturate(0.25) contrast(1.3)';x.drawImage(p.spr,0,0,a.width,a.height);x.filter='none';x.globalCompositeOperation='source-atop';x.fillStyle='rgba(40,24,22,0.45)';x.fillRect(0,0,a.width,a.height);
  x.fillStyle='rgba(90,70,72,0.35)';for(let i=0;i<a.width*a.height/90;i++){x.beginPath();x.arc(Math.random()*a.width,Math.random()*a.height,0.5+Math.random()*1.2,0,TAU);x.fill();}
  // ember cracks: short jagged glowing lines kept inside the shape
  const e=mk(),z=e.getContext('2d');z.strokeStyle='#ff8a2a';z.lineCap='round';
  for(let i=0;i<Math.max(4,a.width*a.height/260);i++){let px=Math.random()*e.width,py=Math.random()*e.height;z.lineWidth=0.8+Math.random()*0.9;z.beginPath();z.moveTo(px,py);for(let j=0;j<3;j++){px+=(Math.random()-0.5)*7;py+=(Math.random()-0.5)*7;z.lineTo(px,py);}z.stroke();}
  z.globalCompositeOperation='destination-in';z.drawImage(p.spr,0,0,e.width,e.height);
  p.charSpr=a;p.emberSpr=e;}
// what each kind of thing does when a skill hits it; returns 1 when it took over from the default shove
function propReact(p,src,f,sd){const k=p.kind;if(p.shat||p.burn||p.drop)return 1;if(k[0]==='@'){if(f>(src==='meteor'?0.25:0.7)){propShatter(p,{sd,pow:0.5+f*0.6,kind:'stone'});return 1;}return 0;}if(p.mag){if(!(Math.abs(p.qv)>4))p.qv+=6;return 1;}
  if(k==='xbottle'&&f>0.3){propBoom(p,sd,f);return 1;}
  if(src==='meteor'){
    if(k==='barrel'&&!p.burnt){if(!p.fire)barrelIgnite(p);return 1;}
    if(k==='tvset'||k==='robot'){propBoom(p,sd,0.6+f);return 1;}
    if(k==='crystal'||k==='geode'){propShatter(p,{sd,pow:0.7+f,kind:'glass'});return 1;}
    if(k==='rock'||k==='idol'){if(f>0.25){propShatter(p,{sd,pow:0.5+f*0.6,kind:'stone'});return 1;}return 0;}
    if(k==='sign'){p.burn={t:0,T:rand(2.8,3.4)};p.solid=0;burst(p.x,p.y-p.h*0.5,C.orange,8,'ember',180);return 1;}
    return 0;}
  // the gravity wave: f is its strength where it reaches the thing
  if(k==='tvset'||k==='robot'){if(f>0.45){propBoom(p,sd,f);return 1;}return 0;}
  if(k==='crystal'||k==='geode'){if(f>0.5){propShatter(p,{sd,pow:f,kind:'glass'});return 1;}return 0;}
  if(k==='barrel'&&p.fire){if(p.chr)p.spr=p.chr;propBoom(p,sd,f+0.4);return 1;}
  if((k==='rock'||k==='idol')&&f>1.3){propShatter(p,{sd,pow:f*0.7,kind:'stone'});return 1;}
  return 0;}
// breaks a thing into pieces: the sprite is cut into wedges round its middle, each split again at a random radius,
// and the pieces fly out, tumble, bounce on the ground, settle and fade
function propShatter(p,o){const n=o.kind==='stone'?6:8,a0=Math.random()*TAU,Rr=Math.max(p.bw,p.bh),cy0=-p.h*0.5,pcs=[],pow=o.pow||1,sd=o.sd||1;
  const cuts=[];for(let i=0;i<n;i++)cuts.push(a0+(i+rand(-0.25,0.25))/n*TAU);const r1=p.h*rand(0.16,0.3);
  for(let i=0;i<n;i++){const a=cuts[i],b=cuts[(i+1)%n]+(i===n-1?TAU:0),am=(a+b)/2,jr=r1*rand(0.8,1.25),pm=[Math.cos(am)*jr,cy0+Math.sin(am)*jr];
    const P1=new Path2D();P1.moveTo(0,cy0);P1.lineTo(Math.cos(a)*r1,cy0+Math.sin(a)*r1);P1.lineTo(pm[0],pm[1]);P1.lineTo(Math.cos(b)*r1,cy0+Math.sin(b)*r1);P1.closePath();
    const P2=new Path2D();P2.moveTo(Math.cos(a)*r1,cy0+Math.sin(a)*r1);P2.lineTo(Math.cos(a)*Rr,cy0+Math.sin(a)*Rr);P2.lineTo(Math.cos(b)*Rr,cy0+Math.sin(b)*Rr);P2.lineTo(Math.cos(b)*r1,cy0+Math.sin(b)*r1);P2.lineTo(pm[0],pm[1]);P2.closePath();
    for(const [path,rm] of [[P1,r1*0.55],[P2,(r1+p.h*0.55)/2]]){const cx=Math.cos(am)*rm,cy=cy0+Math.sin(am)*rm,sp=(220+380*pow)*rand(0.6,1.2);
      pcs.push({path,cx,cy,x:0,y:0,vx:Math.cos(am)*sp+sd*pow*rand(150,320),vy:Math.sin(am)*sp-rand(160,360)*pow,rot:0,vr:rand(-9,9),gy:rand(-2,p.ry+5),rest:0});}}
  p.shat={t:0,pcs,kind:o.kind,boom:o.boom||0,col:p.glow||'#d8f0ff'};p.solid=0;p.soft=0;p.fire=null;
  const mx=p.x,my=p.y-p.h*0.5;
  if(o.kind==='glass'){burst(mx,my,p.shat.col,14,'star',320);burst(mx,my,'#ffffff',8,'star',220);G.rings.push(ring(mx,my,p.h*1.2+20,p.shat.col,0.3,3));}
  else if(o.kind==='stone'){burst(mx,my+p.h*0.3,'#c8b898',10,'smoke',160);burst(mx,my,'#8a7e74',8,'dot',260);}
  if(G)G.shake=Math.max(G.shake||0,o.kind==='glass'?0.15:0.25);}
// an explosion: a cartoon fireball that blows the thing apart, scorches its pieces and burns nearby monsters to ash
function propBoom(p,sd,f){const mx=p.x,my=p.y-p.h*0.5,Rk=p.h*1.15+28;propShatter(p,{sd,pow:1+f*0.5,kind:'metal',boom:1});p.shat.R=Rk;
  burst(mx,my,'#ffd25a',16,'ember',420);burst(mx,my,'#ff6a1a',12,'ember',320);burst(mx,my,'#cfe8ff',8,'star',360);
  G.rings.push(ring(mx,my,Rk*2.2,'#ffcf6a',0.35,5));G.shake=Math.max(G.shake||0,0.5);
  if(G.state==='play')for(const e of G.enemies){if(e.dead||e.spell||e.boss||e.spawn>0.5||e.doomed)continue;if(Math.hypot(e.x-mx,e.y-my)<Rk*1.4+e.r){e.ashed=true;e.progress=e.chars.length;complete(e,false);}}}
function shatStep(p,dt){const S=p.shat;S.t+=dt;
  for(const q of S.pcs){if(q.rest){q.vx*=Math.pow(0.02,dt);q.x+=q.vx*dt;continue;}q.vy+=1500*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.rot+=q.vr*dt;
    if(q.cy+q.y>=q.gy&&q.vy>0){q.y=q.gy-q.cy;q.vy*=-0.32;q.vx*=0.55;q.vr*=0.45;if(Math.abs(q.vy)<70){q.vy=0;q.rest=1;}
      if(S.kind==='stone'&&Math.random()<0.5)burst(p.x+q.cx+q.x,p.y+q.gy,'#c8b898',1,'smoke',40);if(S.kind==='glass'&&Math.random()<0.4)burst(p.x+q.cx+q.x,p.y+q.gy-3,S.col,2,'star',90);}}
  if(S.boom&&S.t<1.6&&Math.random()<dt*14)burst(p.x+rand(-14,14),p.y-6,'#ff8a3a',1,'ember',90);
  if(S.boom&&S.t>0.2&&S.t<3&&Math.random()<dt*6)burst(p.x+rand(-10,10),p.y-14,'#2e262a',1,'smoke',50);
  if(S.boom&&!S.scar&&S.t>0.1){S.scar=1;scarAdd('scorch',p.x,p.y,S.R*0.8);}
  if(S.t>3.2)p.gone=1;}
function shatDraw(c,p,t){const S=p.shat,fade=Math.max(0,Math.min(1,(3.2-S.t)/0.8));
  // the pieces
  c.save();c.globalAlpha=fade;if(S.boom)c.filter='brightness(0.55) sepia(0.4)';
  for(const q of S.pcs){c.save();c.translate(p.x+q.cx+q.x,p.y+q.cy+q.y);c.rotate(q.rot);c.translate(-q.cx,-q.cy);c.clip(q.path);c.drawImage(p.spr,-p.ox,-p.oy,p.bw,p.bh);
    if(S.kind==='glass'){c.globalCompositeOperation='lighter';c.globalAlpha=fade*(0.25+0.25*Math.sin(t*6+q.vr));c.drawImage(p.spr,-p.ox,-p.oy,p.bw,p.bh);}c.restore();}
  c.filter='none';c.restore();
  if(S.boom)boomDraw(c,p.x,p.y-p.h*0.5,S.R,S.t,t);}
// the fireball: a flash, then a puffed cloud of yellow-orange-red with an ink rim that cools to smoke as it rises
function boomDraw(c,x,y,R,u,t){if(u>1.4)return;
  if(u<0.16){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=1-u/0.16;const r=R*2.4;c.drawImage(glowSpr('#fff2c0'),x-r,y-r,r*2,r*2);c.restore();}
  const g=Math.min(1,u/0.22),r=R*(1-Math.pow(1-g,3))*(1+u*0.25),sm=Math.max(0,Math.min(1,(u-0.25)/0.45)),al=Math.max(0,Math.min(1,(1.4-u)/0.5)),yy=y-u*u*40;
  const puffs=[];for(let i=0;i<8;i++){const a=i/8*TAU+0.4;puffs.push([x+Math.cos(a)*r*0.55,yy+Math.sin(a)*r*0.45-(Math.sin(a)<0?r*0.1:0),r*(0.42+0.1*Math.sin(i*2.3))]);}puffs.push([x,yy,r*0.62]);
  c.save();c.globalAlpha=al;const ring2=(col,k,lw)=>{c.fillStyle=col;for(const [px,py,pr] of puffs){c.beginPath();c.arc(x+(px-x)*k,yy+(py-yy)*k,pr*k+lw,0,TAU);c.fill();}};
  ring2(dMix('#4a1010','#1e181c',sm),1,2.2);ring2(dMix('#e8401e','#3a3034',sm),1,0);ring2(dMix('#ff9a2a','#4a4246',sm),0.72,0);
  if(sm<1){c.globalAlpha=al*(1-sm);ring2('#ffe07a',0.46,0);c.fillStyle='#fffbe8';c.beginPath();c.arc(x,yy,r*0.22*(1-sm),0,TAU);c.fill();}
  c.restore();}
// a monster on foot: soft plants bend as it walks through, solid things push it round them
function propsBlock(e,dt){const fx0=e.x,fy0=e.y+e.r*0.95,vx=(e.x-(e._lx??e.x))/Math.max(dt,1e-3);e._lx=e.x;let fx=fx0,fy=fy0;const {px,py}=playerPos();
  for(const p of WPROP.list){const a=p.rx+e.r*0.55,bb=p.ry+e.r*0.22,dx=(fx-p.x)/a,dy=(fy-p.y)/bb,d2=dx*dx+dy*dy;if(d2>=1)continue;
    if(p.soft){if(Math.random()<0.5)propPoke(p,vx||e.speed*Math.sign(px-e.x),0);continue;}
    if(!p.solid)continue;const d=Math.sqrt(d2)||0.001,nx=dx/d,ny=dy/d;fx=p.x+nx*a;fy=p.y+ny*bb;
    // slide round it, on the side that leads toward the wizard
    let tx=-ny,ty=nx;const ux=px-fx,uy=py-fy;if(tx*ux+ty*uy<0){tx=-tx;ty=-ty;}const sl=(e.speed||40)*0.9*Math.min(dt,0.05);fx+=tx*sl;fy+=ty*sl*(bb/a);
    if(Math.random()<0.02)p.qv+=0.6;}
  if(fx!==fx0||fy!==fy0){e.x=clamp(fx,20,W-20);e.y=fy-e.r*0.95;}}
// the standing thing under a falling or rolling object, if any
function propAt(x,gy,r){for(const p of WPROP.list){const a=p.rx+r,bb=p.ry+r*0.4,dx=(x-p.x)/a,dy=(gy-p.y)/bb;if(dx*dx+dy*dy<1)return p;}return null;}

/* ---------- drawing: each thing is one baked picture plus a small live part; they are sorted with the monsters by depth ---------- */
// arriving on a new planet, the things on the ground pop up in a wave running out from the hero
function arrivePop(x){const A=G&&G.arrive;if(!A)return 1;const d=Math.abs(x-W/2)/W;return Math.max(0,Math.min(1,(A.t-Math.min(0.4,A.hit*0.8)-d*0.7)/0.32));}
function propDraw(c,p,t){const q=arrivePop(p.x);if(q>=1)return propDraw0(c,p,t);if(q<=0)return;
  const e=1+2.7*Math.pow(q-1,3)+1.7*Math.pow(q-1,2);c.save();c.translate(p.x,p.y);c.scale(0.4+0.6*e,e);c.translate(-p.x,-p.y);propDraw0(c,p,t);c.restore();
  if(!p.popped&&q>0.05){p.popped=1;burst(p.x,p.y-2,'#c8b898',3,'smoke',70);}}
function propDraw0(c,p,t){if(!p.seat||p.drop)return propDraw1(c,p,t);const off=p.fly||p.lift||p.shat||Math.abs(p.x-p.hx)+Math.abs(p.y-p.hy)>5;seatDraw(c,p,0);if(off)seatDraw(c,p,1);propDraw1(c,p,t);if(!off)seatDraw(c,p,1);}
function propDraw1(c,p,t){const D=dimNow(),P=D.P;if(p.drop){dropDraw(c,p,t);return;}
  if(p.fly){const F=p.fly,sh=Math.max(0.2,1-F.z/260);c.fillStyle=dA(P.s0,0.28*sh);c.beginPath();c.ellipse(p.x,p.y+1,(p.rx*1.15+4)*sh,(p.ry*1.1+2)*sh,0,0,TAU);c.fill();
    c.save();c.translate(p.x,p.y-F.z-p.h*0.4);c.rotate(F.rot);c.translate(0,p.h*0.4);c.drawImage(p.spr,-p.ox,-p.oy,p.bw,p.bh);c.restore();return;}
  if(p.lift){const L=p.lift,u=Math.max(0,Math.min(1,L.t/1.2)),e=u*u,sc=1-u*0.85;if(u>=1)return;c.save();c.translate(L.x0+(L.tx-L.x0)*e+Math.sin(u*9)*10*(1-u),L.y0+(L.ty-L.y0)*e);c.rotate(L.spin*u);c.scale(sc,sc);c.globalAlpha=1-u*0.3;c.drawImage(p.spr,-p.ox,-p.oy,p.bw,p.bh);c.restore();return;}
  if(p.shat){shatDraw(c,p,t);return;}
  // the shadow stays on the ground; only the thing itself bends
  c.fillStyle=dA(P.s0,0.28);c.beginPath();c.ellipse(p.x+p.rx*0.12,p.y+1,p.rx*1.15+4,p.ry*1.1+2,0,0,TAU);c.fill();
  if(p.live&&PUNDER[p.live]){c.save();c.translate(p.x,p.y);PUNDER[p.live](c,p,t,P);c.restore();}
  if(p.fire)barrelFireUnder(c,p,t);
  if(p.burn){burnDraw(c,p,t);return;}
  c.save();c.translate(p.x,p.y);if(p.soft&&p.ang)c.transform(1,0,-Math.tan(p.ang),1,0,0);if(p.q)c.scale(1+p.q*0.6,1-p.q);
  // the scorched skin is made once per shade: a filter on the live canvas is the slowest thing a browser can be asked for
  let skin=p.spr;if(p.scorch){const q=Math.max(1,Math.round(p.scorch*8));if(p.scQ!==q||p.scS!==p.spr){const z=document.createElement('canvas');z.width=p.spr.width;z.height=p.spr.height;const x=z.getContext('2d');x.filter='brightness('+(1-q/8*0.75)+') sepia('+(q/8*0.6)+')';x.drawImage(p.spr,0,0);p.scQ=q;p.scS=p.spr;p.scC=z;}skin=p.scC;}
  c.drawImage(skin,-p.ox,-p.oy,p.bw,p.bh);if(p.fire||p.burnt)barrelSkin(c,p,t);
  if(p.glow){const pu=0.35+0.15*Math.sin(t*2+p.ph);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=pu;const r=p.h*0.9;c.drawImage(glowSpr(p.glow),-r,p.gy-r,r*2,r*2);c.restore();}
  if(p.live)liveDraw(c,p,t,P);
  c.restore();
  if(p.fire)barrelFireOver(c,p,t);}
function burnDraw(c,p,t){const B=p.burn,k=Math.min(1,B.t/B.T),fr=burnFront(k),cr=burnCrumble(k);charSprites(p);
  const x0=-p.ox,y0=-p.oy,top=-p.h-6,fy=-p.h*fr-2,cy=-(p.h+4)*(1-cr),sway=Math.sin(t*6+p.ph)*0.05*(1-cr)*Math.min(1,k*8);
  const fi=Math.min(1,k/0.1)*Math.max(0,Math.min(1,(0.66-k)/0.14));
  c.save();c.translate(p.x,p.y);c.transform(1,0,-sway,1,0,0);
  // what the fire has not reached yet, warmed by it
  if(fr<1){c.save();c.beginPath();c.rect(x0-20,y0-20,p.bw+40,fy-(y0-20)+3);c.clip();c.filter='sepia('+(0.25*fi)+') brightness('+(1+0.12*fi)+')';c.drawImage(p.spr,x0,y0,p.bw,p.bh);c.filter='none';c.restore();}
  // the burnt husk under the fire line, crumbling from the top
  const hy=Math.max(fy,cy);c.save();c.beginPath();c.moveTo(x0-20,hy);const jn=12;for(let i=0;i<=jn;i++){const xx=x0-20+(p.bw+40)*i/jn;c.lineTo(xx,hy+(cr>0?(srand(i*3.3+p.ph+Math.floor(cr*6))-0.5)*7:0));}c.lineTo(x0+p.bw+20,y0+p.bh+20);c.lineTo(x0-20,y0+p.bh+20);c.closePath();c.clip();c.drawImage(p.charSpr,x0,y0,p.bw,p.bh);
  const ea=Math.max(0,Math.min(1,k*3))*(1-cr)*(0.55+0.45*Math.sin(t*7+p.ph*5));if(ea>0){c.globalAlpha=ea;c.globalCompositeOperation='lighter';c.drawImage(p.emberSpr,x0,y0,p.bw,p.bh);}c.restore();
  // the crumbling edge glows
  if(cr>0&&cr<1){c.fillStyle='rgba(255,138,58,'+(0.7*(1-cr))+')';for(let i=-2;i<=2;i++){c.beginPath();c.arc(i*p.rx*0.3+Math.sin(i*3+p.ph)*2,cy+1,1.4,0,TAU);c.fill();}}
  c.restore();
  // ash heap growing as the husk falls into it
  const ah=0;if(ah>0.05){const ar=(p.rx*0.9+4)*Math.min(1,ah),hh=(4+p.h*0.1)*Math.min(1,ah);
    c.fillStyle='#4a4246';c.beginPath();c.ellipse(p.x,p.y+1,ar,hh,0,Math.PI,TAU);c.fill();c.fillStyle='#6a6266';c.beginPath();c.ellipse(p.x-ar*0.15,p.y-hh*0.35,ar*0.55,hh*0.5,0,Math.PI,TAU);c.fill();
    const eg=Math.max(0,1-Math.max(0,k-0.8)/0.2)*(0.5+0.5*Math.sin(t*5+p.ph));c.fillStyle='rgba(255,120,40,'+eg+')';for(let i=0;i<4;i++){c.beginPath();c.arc(p.x+(srand(i*7+p.ph)-0.5)*ar*1.4,p.y-hh*srand(i*3+p.ph)*0.6,1.1,0,TAU);c.fill();}}
  // flames: a row along the fire line, smaller ones still licking the burnt part below
  if(fi>0){const n=Math.max(2,Math.min(4,Math.round(p.rx/6))),sz=Math.max(8,p.h*0.42)*fi;
    for(let i=0;i<n;i++){const q=n<2?0:i/(n-1)-0.5,w=p.rx*(0.55+0.45*Math.sin(fr*Math.PI));toonFire(c,p.x+q*w*1.6,p.y+fy+4,sz*(0.75+0.35*srand(i+p.ph*3)),t,i*2.1+p.ph*11,1,i?0:1);}
    if(fr>0.35)toonFire(c,p.x+Math.sin(p.ph*9)*p.rx*0.3,p.y-2,sz*0.55,t*1.2,p.ph*17,1,0);}}

// what lies under a thing (a spreading pool) is drawn before it
const PUNDER={
  barrel(c,p,t,P){const F=p.flow,s=p.s,goo=F.goo,sp=Math.min(1,(1-F.lvl)/Math.max(0.05,1-F.end)),gr=0.35+0.65*Math.sqrt(Math.max(0,sp)+0.08);
    if(F.mode==='tipped')gooPool(c,F,F.mx+F.side*(F.prx*0.75*gr),1.5*s,F.prx*gr,F.prx*0.3*gr,goo,s,t,F.lvl>0.02?[F.mx+F.side*(F.mrx+3*s),1.5*s]:null);
    else if(F.mode==='leak'){const ox=F.side*(F.rx+F.prx*0.55*gr);gooPool(c,F,ox,1.5*s,F.prx*gr,F.prx*0.3*gr,goo,s,t,null);}
    else gooPool(c,F,F.pcx+F.side*F.prx*0.3*gr,2*s,F.prx*gr,F.prx*0.3*gr,goo,s,t,F.lvl>0.15?[F.pcx,2*s]:null);}};
const PLIVE={
  barrel(c,p,t,P){const F=p.flow,s=p.s,goo=F.goo,ph=F.ph,sd=F.side;
    if(F.mode==='tipped'){const k=Math.max(0,F.lvl),d=F.mry*1.1*k,bot=F.my+F.mry,lx=F.mx+sd*F.mrx*0.2;
      // the open end: dark inside, with whatever goo is left lying in the bottom of it
      c.save();c.beginPath();c.ellipse(F.mx,F.my,F.mrx*0.84,F.mry*0.84,0,0,TAU);c.clip();c.fillStyle='#1a0a22';c.fillRect(F.mx-F.mrx,F.my-F.mry,F.mrx*2,F.mry*2);
      if(k>0.01){c.fillStyle=dMix(goo,'#3a1670',0.25);c.fillRect(F.mx-F.mrx,bot-d,F.mrx*2,d);c.fillStyle=dA('#ffffff',0.5);c.fillRect(F.mx-F.mrx,bot-d,F.mrx*2,0.8*s);}c.restore();
      if(k>0.02){// a lip of goo welling over the rim and sliding down onto the pool
        const ex=(4+7*k)*s,top=bot-d*0.75,p=new Path2D();p.moveTo(lx-sd*2.5*s,top+0.4*s);p.bezierCurveTo(lx+sd*ex*0.45,top-1.2*s,lx+sd*ex*0.75,bot-d*0.5,lx+sd*ex*1.35,bot+1.2*s);p.quadraticCurveTo(lx+sd*ex*0.6,bot+2.8*s,lx-sd*2.5*s,bot+0.6*s);p.closePath();
        c.save();c.lineWidth=0.9*s;c.strokeStyle=dA(dMix(goo,'#1a0a22',0.55),0.8);c.stroke(p);c.globalAlpha=0.92;c.fillStyle=goo;c.fill(p);c.globalAlpha=1;c.clip(p);
        c.fillStyle=dA(dMix(goo,'#2a0e50',0.4),0.5);c.fillRect(lx-sd*2*s,bot-1*s,sd*(ex*1.4+3*s),3*s);
        c.setLineDash([3*s,4*s]);c.lineDashOffset=-t*20*s;c.strokeStyle=dA('#ffffff',0.85);c.lineWidth=Math.max(0.7*s,d*0.12);c.lineCap='round';c.beginPath();c.moveTo(lx,top+1*s);c.bezierCurveTo(lx+sd*ex*0.45,top+0.6*s,lx+sd*ex*0.8,bot-d*0.25,lx+sd*ex*1.05,bot+0.6*s);c.stroke();c.restore();
        // crests running out over the pool
        c.save();c.strokeStyle='#ffffff';c.lineWidth=0.8*s;for(let q=0;q<3;q++){const u=(t*0.8+q/3+ph)%1,x=lx+sd*(ex+u*F.prx*1.3);c.globalAlpha=0.65*(1-u)*Math.min(1,k*3);c.beginPath();c.ellipse(x,1.6*s,(1+u*2)*s,(2+u*3.5)*s,0,sd>0?-1.1:Math.PI-1.1,sd>0?1.1:Math.PI+1.1);c.stroke();}c.restore();}
      else if(Math.sin(t*2+ph*9)>0.85){const u=(t*2+ph*9)%1;gooDrop(c,lx+sd*1.5*s,bot-1*s+u*2*s,1.1*s,0,1,goo,s);}
      return;}
    c.save();c.rotate(F.lean);const H=F.H;
    if(F.mode==='leak'){const head=Math.max(0,F.lvl-F.end),k=Math.sqrt(head/Math.max(0.05,1-F.end)),hx=F.hx,hy=F.hy;
      if(k>0.12){const vx=sd*F.v0*k*Math.cos(F.va),vy=F.v0*k*Math.sin(F.va),g=F.g;
        const Tl=(-vy+Math.sqrt(vy*vy+2*g*(-hy)*2))/(2*g);const f=u=>[hx+vx*u*Tl,hy+vy*u*Tl+g*Math.pow(u*Tl,2)],br=0.72;
        const flick=1+0.05*Math.sin(t*23+ph*5);gooStream(c,u=>{const [x,y]=f(u);return [x,y*flick+(1-flick)*hy];},br,2.8*s*Math.min(1,k+0.3),1.5*s,t,goo,s,{flow:60,amp:0.1,ph});
        // past the break-up point the stream is a string of drops
        for(let q=0;q<5;q++){const u=br+((t*1.6*k+q/5+ph)%1)*(1-br),[x,y]=f(u),[x2,y2]=f(Math.min(1,u+0.02));gooDrop(c,x,y,(1.5-(u-br)*2.2)*s,x2-x,y2-y,goo,s);}
        const [lx]=f(1);gooSplash(c,lx,0,t,goo,s,ph,8*s*k);
        c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.5;c.drawImage(glowSpr(goo),hx-6*s,hy-6*s,12*s,12*s);c.restore();}
      else if(head>0){// too weak to squirt: it runs down the side
        gooStream(c,u=>[hx+sd*(1+Math.sin(u*3)*0.6)*s,hy+u*(-hy)],1,1.8*s,1.3*s,t,goo,s,{flow:20,bead:(t*0.6+ph)%1,amp:0.05});}
      c.restore();return;}
    // upright: foam on top while it is lively, rivulets down the side, then the surface sinks and stills
    const k=F.lvl,top=-H;
    if(k<0.95){c.save();c.fillStyle='#1a0a22';c.beginPath();c.ellipse(0,top,F.rx*0.84,3.4*s*0.7,0,0,TAU);c.fill();c.beginPath();c.ellipse(0,top,F.rx*0.84,3.4*s*0.7,0,0,TAU);c.clip();
      c.fillStyle=dMix(goo,'#3a1670',0.3+0.4*(1-k));c.beginPath();c.ellipse(0,top+(1-k)*4*s,F.rx*0.8,3.4*s*0.55,0,0,TAU);c.fill();c.restore();}
    if(k>0.3){for(let q=0;q<5;q++){const u=(t*0.9+q*0.23+ph)%1,bx=Math.sin(q*2.3+ph*7)*F.rx*0.6,by=top+Math.cos(q*1.7)*1.2*s+(1-k)*4*s,r=(0.6+u*1.6)*s*k;
        c.strokeStyle=dA('#ffffff',0.8*(1-u));c.lineWidth=0.7*s;c.beginPath();c.arc(bx,by-r*0.4,r,0,TAU);c.stroke();}}
    const flowK=Math.max(0,(k-0.25)/0.75);
    F.riv.forEach((r,i)=>{const w=r.w*Math.sqrt(flowK);if(w<0.5*s){return;}
      const len=r.len*(H+1.5*s),f=u=>[r.x+(Math.sin(u*5*r.len+r.ph*9)*1.3+Math.sin(u*13*r.len+r.ph*3)*0.5)*s,top-1.2*s+u*len];
      gooStream(c,f,1,w*1.3,w*0.75,t,goo,s,{flow:18,amp:0.05,ph:r.ph,bead:r.len<1?null:(t*r.sp+r.ph)%1,alpha:0.85,wf:u=>1+0.3*Math.sin(u*9*r.len+r.ph*5)});
      if(r.len<1){const [ex,ey]=f(1),sw=w*(0.8+0.25*Math.sin(t*1.3+r.ph*7));gooDrop(c,ex,ey+sw*0.6,sw,0,1,goo,s);}
      // the rounded lip where it spills over the rim
      c.fillStyle=goo;c.beginPath();c.ellipse(r.x,top-0.6*s,w*1.5,1.5*s,0,Math.PI,TAU);c.fill();c.fillStyle=dA('#ffffff',0.6);c.beginPath();c.ellipse(r.x-w*0.4,top-1.2*s,w*0.5,0.5*s,0,0,TAU);c.fill();});
    c.restore();},
  tv(c,p,t,P){const [x,y,w,h,rot]=p.scr;c.save();c.rotate(rot);c.beginPath();c.rect(x+2,y+2,w-4,h-4);c.clip();const ph=Math.floor(t*12+p.ph*9)%40;
    if(ph<26){for(let i=0;i<14;i++){c.fillStyle='rgba(255,255,255,'+Math.random()*0.5+')';c.fillRect(x+Math.random()*w,y+Math.random()*h,w*0.25,1.4);}}
    else{const bars=[P.a1,P.a2,P.gl,'#ffffff',P.far];bars.forEach((col,i)=>{c.fillStyle=col;c.fillRect(x+i*w/5,y,w/5+1,h);});c.fillStyle='#1a1426';c.beginPath();c.arc(x+w/2,y+h/2,h*0.28,0,TAU);c.fill();
      c.fillStyle='#ffffff';for(const sd of [-1,1]){c.beginPath();c.arc(x+w/2+sd*h*0.1,y+h*0.45,h*0.06,0,TAU);c.fill();}}
    c.restore();},
  bowl(c,p,t,P){const s=p.s;for(let i=0;i<3;i++){const u=(t*0.6+i/3+p.ph)%1;c.globalAlpha=(1-u)*0.8;c.fillStyle=P.gl;c.beginPath();c.arc(Math.sin(u*7+i)*3*s,-4*s-u*16*s,(1.6-u)*s,0,TAU);c.fill();}c.globalAlpha=1;},
  goo(c,p,t,P){const s=p.s,u=(t*0.8+p.ph)%1;c.strokeStyle=dA('#ffffff',(1-u)*0.7);c.lineWidth=1.2*s;c.beginPath();c.ellipse(p.gx+Math.sin(p.ph)*6*s,0,(2+u*6)*s,(0.8+u*2)*s,0,0,TAU);c.stroke();},
  jug(c,p,t,P){const s=p.s,w=p.er*0.9,ry=w*0.34,u=((t+p.ph*3)%7.3)/7.3,gulp=u>0.86?Math.sin((u-0.86)/0.14*Math.PI):0,op=1-gulp*0.86+Math.sin(t*1.3+p.ph)*0.05,k=Math.sin(t*7)*(gulp>0?0.5:0.1),ln=(q,cl,f)=>{c.lineWidth=q*s;c.strokeStyle=cl;c.beginPath();f();c.stroke();};
    c.save();c.translate(p.ex,p.ey);c.lineJoin=c.lineCap='round';
    // the lid is a leaf on a hinge at the back
    c.save();c.translate(0,-ry*0.6);c.scale(1,Math.max(0.16,op));const lid=()=>{c.beginPath();c.moveTo(-w*0.34,0);c.bezierCurveTo(-w*1.25,-w*0.5,-w*0.7,-w*1.5,w*0.1,-w*1.62);c.bezierCurveTo(w*0.9,-w*1.4,w*1.2,-w*0.5,w*0.34,0);c.closePath();};lid();c.fillStyle=p.c1;c.fill();c.save();c.clip();c.fillStyle=dA(p.c3,0.55);c.beginPath();c.ellipse(0,-w*0.62,w*0.66,w*0.8,0,0,TAU);c.fill();ln(0.9,dA(P.ink,0.4),()=>{c.moveTo(0,0);c.lineTo(w*0.08,-w*1.5);for(const q of [0.35,0.7,1.05])for(const d of [-1,1]){c.moveTo(w*0.04,-w*q);c.lineTo(d*w*0.75,-w*(q+0.42));}});c.restore();lid();c.lineWidth=1.5*s;c.strokeStyle=P.ink;c.stroke();c.restore();
    c.beginPath();c.ellipse(0,0,w*0.98,ry,0,0,TAU);c.fillStyle=dMix(P.ink,'#5a0a3a',0.3);c.fill();
    // whoever leaned in too far still kicks
    if(gulp<0.98){c.save();c.beginPath();c.rect(-w*3,-w*4,w*6,w*4);c.ellipse(0,0,w*0.8,ry*0.72,0,0,Math.PI);c.clip();c.translate(-w*0.06,ry*0.3+gulp*w*1.2);for(const [x,a,cl] of [[-w*0.2,-0.3+k*0.7,'#e8dcc0'],[w*0.22,0.26-k*0.7,'#e8dcc0']]){c.save();c.translate(x,0);c.rotate(a);ln(3.2,P.ink,()=>{c.moveTo(0,2*s);c.lineTo(0,-8*s);});ln(1.8,cl,()=>{c.moveTo(0,2*s);c.lineTo(0,-8*s);});c.beginPath();c.moveTo(-2*s,-7.4*s);c.lineTo(-2*s,-12*s);c.quadraticCurveTo(0,-14*s,4.6*s,-12.8*s);c.quadraticCurveTo(5.4*s,-10.6*s,2*s,-10.2*s);c.lineTo(2*s,-7.4*s);c.closePath();c.fillStyle='#c0563a';c.fill();c.lineWidth=1.3*s;c.strokeStyle=P.ink;c.stroke();c.restore();}c.restore();}
    // the slippery lip, ribbed, shining
    c.beginPath();c.ellipse(0,0,w*1.06,ry*1.12,0,0,TAU);c.ellipse(0,0,w*0.8,ry*0.68,0,0,TAU,true);c.fillStyle=p.c3;c.fill('evenodd');c.lineWidth=1.3*s;c.strokeStyle=P.ink;c.stroke();ln(0.7,dA(P.ink,0.45),()=>{for(let i=0;i<18;i++){const a=i/18*TAU;c.moveTo(Math.cos(a)*w*0.82,Math.sin(a)*ry*0.72);c.lineTo(Math.cos(a)*w*1.02,Math.sin(a)*ry*1.06);}});ln(1.2,'rgba(255,255,255,0.75)',()=>{c.ellipse(0,0,w*0.96,ry*0.96,0,0.5,1.5);});
    {const v=(t*0.32+p.ph)%1;c.globalAlpha=v<0.8?1:(1-v)*5;c.fillStyle=dMix(P.gl,'#ffffff',0.2);c.beginPath();c.ellipse(w*0.62,ry*0.9+Math.max(0,v-0.4)*18*s,1.1*s,(1.2+Math.min(v,0.4)*3)*s,0,0,TAU);c.fill();c.lineWidth=0.7*s;c.strokeStyle=P.ink;c.stroke();c.globalAlpha=1;}
    // two flies who have not understood yet
    for(let i=0;i<2;i++){const a=t*(2.3+i*0.7)+i*3+p.ph,x=Math.cos(a)*w*(1.3+i*0.3),y=-w*0.9+Math.sin(a*1.7)*w*0.6;c.fillStyle='rgba(255,255,255,0.6)';for(const d of [-1,1]){c.beginPath();c.ellipse(x+d*1.3*s,y-1.1*s,1.5*s,0.8*s*Math.abs(Math.sin(t*40+i)),d*0.5,0,TAU);c.fill();}c.fillStyle=P.ink;c.beginPath();c.ellipse(x,y,1.3*s,1*s,0,0,TAU);c.fill();}
    c.restore();},
};

/* ---------- scars in the ground: the pit the saucer's beam digs (skill 2) and the rift the staff splits open (skill 3) ---------- */
const WSCAR={key:'',list:[]};
// the real colour of the ground where a scar opens, read back from the painted background (props are drawn live, so they do not get in)
// ash left by whatever burnt: a heap of loose grains that settles in as it falls, smoulders, loses wisps to the wind,
// and gets kicked apart by monsters walking through it and scattered by skills
const WASH={key:'',list:[]};const ASH_COL=['#2a2428','#3a3438','#4e474b','#625a5e','#7a7276'];
function ashPile(x,y,R,H){const D=dimNow(),key=D.seed+':'+W;if(WASH.key!==key){WASH.key=key;WASH.list=[];}if(WASH.list.length>=10)WASH.list.shift();
  const n=Math.round(18+R*1.1),gr=[];H=H||R*0.55;
  for(let i=0;i<n;i++){const r=Math.sqrt(Math.random())*R,a=Math.random()*TAU,k=1-r/R;gr.push({x:x+Math.cos(a)*r,y:y+Math.sin(a)*r*0.32,z:k*H*(0.55+0.45*Math.random()),vx:0,vy:0,vz:0,rest:1,
    s:rand(1.3,2.8)*(0.8+0.4*k),c:ASH_COL[Math.min(4,Math.floor(Math.random()*3+k*2))],em:Math.random()<0.18?rand(0.5,1):0,d:i/n*0.7});}
  gr.sort((a,b)=>a.y-b.y);const P={x,y,R,gr,t:0,wind:rand(0.6,1.6)};WASH.list.push(P);return P;}
// knock grains loose round (x,y): f is how hard, dir the push direction (0 = straight away from the point)
function ashKick(x,y,R,f,dir){for(const P of WASH.list)for(const g of P.gr){const dx=g.x-x,dy=(g.y-y)/0.4,d=Math.hypot(dx,dy);if(d>R)continue;const k=(1-d/R)*f,ux=dir||(dx/(d||1)),uy=dir?0:dy/(d||1)*0.4;
  g.rest=0;g.vx+=ux*k*rand(0.6,1.3);g.vy+=uy*k*rand(0.4,1);g.vz+=k*rand(0.15,0.45);}}
function ashStep(dt){if(WASH.key!==dimNow().seed+':'+W){WASH.list=[];return;}const play=G&&G.state==='play';
  for(const P of WASH.list){P.t+=dt;
    // monsters on foot plough through
    if(play)for(const e of G.enemies){if(e.dead||e.spell||e.air||(e.fly&&!e.walk))continue;const fy=e.y+e.r*0.9,vx=e._ashx!=null?(e.x-e._ashx)/Math.max(dt,1e-3):0;
      if(Math.abs(e.x-P.x)<P.R+e.r&&Math.abs(fy-P.y)<P.R*0.5+10)for(const g of P.gr){if(Math.abs(g.x-e.x)<e.r*0.7&&Math.abs(g.y-fy)<9){g.rest=0;const sd=Math.sign(g.x-e.x)||1;g.vx=sd*rand(30,80)+vx*0.6;g.vy=rand(-15,15);g.vz=Math.max(g.vz,rand(25,70));if(Math.random()<0.02)burst(g.x,g.y-3,'#6a6266',1,'smoke',30);}}}
    // the wind lifts a wisp off the top now and then
    if(P.t>0.8&&Math.random()<dt*0.7*P.wind){const g=P.gr[Math.floor(Math.random()*P.gr.length)];if(g.rest&&g.z>2)burst(g.x,g.y-g.z,'#7a7276',1,'dot',25);}
    if(P.t<4&&Math.random()<dt*(4-P.t)*0.8)burst(P.x+rand(-P.R,P.R)*0.4,P.y-P.R*0.4,'#3a3034',1,'smoke',30);
    for(const g of P.gr){if(g.rest)continue;g.vz-=420*dt;g.z+=g.vz*dt;g.x+=g.vx*dt;g.y+=g.vy*dt;
      if(g.z<=0){g.z=0;if(g.vz<-60){g.vz*=-0.25;}else g.vz=0;const fr=Math.pow(0.004,dt);g.vx*=fr;g.vy*=fr;if(Math.abs(g.vx)+Math.abs(g.vy)<2&&g.vz===0){g.rest=1;g.vx=g.vy=0;}}}}
  if(G)for(const e of G.enemies)e._ashx=e.x;}
function ashDraw(t){if(!WASH.list.length||WASH.key!==dimNow().seed+':'+W)return;const c=ctx;
  for(const P of WASH.list){const grow=Math.min(1,P.t/0.7);
    for(const g of P.gr){if(g.d>grow)continue;const fall=Math.min(1,(grow-g.d)/0.3),z=g.z+(1-fall)*20;
      c.fillStyle=g.c;c.beginPath();c.ellipse(g.x,g.y-z,g.s,g.s*0.75,0,0,TAU);c.fill();
      if(g.em&&P.t<9){const h=Math.max(0,1-P.t/9)*g.em*(0.5+0.5*Math.sin(t*5+g.x));if(h>0.05){c.fillStyle=dA('#ff8a3a',h);c.beginPath();c.arc(g.x,g.y-z,g.s*0.6,0,TAU);c.fill();}}}}}
// the ground colour under a scar. Reading pixels back from the (GPU) background canvas stalls the frame, so the
// background is read once per room into a small copy at 1/8 size, and every scar samples that copy
let SCAR_SMP=null,SCAR_BAD=-1e9;
let SCAR_WAIT='',SCAR_WK=null;
// asks for the ground colours without waiting: a worker reads the picture back, so only the worker stands still.
// where workers are not allowed the picture is read here, at a moment when the trip hides it
function scarAsk(){const key=dimNow().seed+':'+W+':'+H;if(SCAR_WAIT===key||SCAR_SMP&&SCAR_SMP.key===key)return;SCAR_WAIT=key;
  const w=Math.max(1,Math.ceil(W/8)),h=Math.max(1,Math.ceil(H/8)),bad=()=>{SCAR_WK=0;if(SCAR_WAIT===key&&bgTrans)try{scarSampler();}catch(e){}};
  if(SCAR_WK===0||typeof Worker!=='function'||typeof OffscreenCanvas!=='function'||typeof createImageBitmap!=='function'){bad();return;}
  try{if(!SCAR_WK){const u=URL.createObjectURL(new Blob(["onmessage=e=>{const {b,w,h,key}=e.data;try{const x=new OffscreenCanvas(w,h).getContext('2d',{willReadFrequently:true});x.drawImage(b,0,0);b.close();const d=x.getImageData(0,0,w,h).data;postMessage({key,w,h,d},[d.buffer]);}catch(r){postMessage({key});}};"],{type:'text/javascript'}));SCAR_WK=new Worker(u);URL.revokeObjectURL(u);}
    SCAR_WK.onmessage=e=>{const m=e.data;if(!m.d)bad();else if(m.key===SCAR_WAIT)SCAR_SMP=m;};SCAR_WK.onerror=bad;
    createImageBitmap(bgCanvas,{resizeWidth:w,resizeHeight:h}).then(b=>SCAR_WK?SCAR_WK.postMessage({b,w,h,key},[b]):b.close()).catch(bad);}catch(e){bad();}}
function scarSampler(){const key=dimNow().seed+':'+W+':'+H;if(SCAR_SMP&&SCAR_SMP.key===key)return SCAR_SMP;
  const w=Math.max(1,Math.ceil(W/8)),h=Math.max(1,Math.ceil(H/8)),k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d',{willReadFrequently:true});
  x.drawImage(bgCanvas,0,0,w,h);SCAR_SMP={key,w,h,d:x.getImageData(0,0,w,h).data};return SCAR_SMP;}
function scarGround(x,y,R){if(performance.now()-SCAR_BAD<700)return null;/* never wait for the graphics card in the middle of a fight: until the worker has answered, the scar takes the colours of the planet */if(SCAR_WK!==0&&!(SCAR_SMP&&SCAR_SMP.key===dimNow().seed+':'+W+':'+H)){scarAsk();return null;}try{const S=scarSampler(),px=[];
    for(let i=0;i<7;i++){const a=i/7*TAU,sx=Math.round((x+Math.cos(a)*R*0.5)/8),sy=Math.round((y+Math.sin(a)*R*0.12)/8);if(sx<0||sy<0||sx>=S.w||sy>=S.h)continue;
      const q=(sy*S.w+sx)*4;if(S.d[q+3]<200){SCAR_SMP=null;SCAR_BAD=performance.now();return null;}px.push([S.d[q],S.d[q+1],S.d[q+2]]);}
    if(!px.length)return null;px.sort((a,b)=>(a[0]+a[1]+a[2])-(b[0]+b[1]+b[2]));const m=px.slice(1,Math.max(2,px.length-1));
    const av=[0,1,2].map(j=>m.reduce((s,p)=>s+p[j],0)/m.length);return dHex(av[0],av[1],av[2]);}catch(e){return null;}}
function scarPal(s){if(s.pal)return s.pal;const P=dimNow().P,base=s.col||dMix(P.g0||P.near,'#5a3a2a',0.25);
  return s.pal={base,dirt:dMix(base,'#2a1430',0.12),lite:dMix(base,'#fff4d0',0.22),deep:dMix(base,'#1a0a22',0.72),wall:dMix(base,'#3a1670',0.38),line:dMix(base,'#1a0a22',0.55),sub:dMix(dMix(base,'#5a2a3a',0.16),'#fff4d0',0.06)};}
function scarAdd(kind,x,y,R){const D=dimNow(),key=D.seed+':'+W;if(WSCAR.key!==key){WSCAR.key=key;WSCAR.list=[];}if(WSCAR.list.length>=14)WSCAR.list.splice(WSCAR.list.findIndex(q=>q.kind==='burn')>=0&&kind==='burn'?WSCAR.list.findIndex(q=>q.kind==='burn'):Math.max(0,WSCAR.list.findIndex(q=>q.kind!=='skid')),1);
  const s={kind,x,y,R,t:0,seed:Math.floor(Math.random()*1e6),col:scarGround(x,y,R)};const Rr=dRng(s.seed);
  if(kind==='pit'){const n=14,pts=[];for(let i=0;i<n;i++)pts.push(dR(Rr,0.82,1.12));s.rim=pts;s.clods=[];for(let i=0;i<16;i++){const a=Rr()*TAU,d=dR(Rr,0.85,1.5);s.clods.push([Math.cos(a)*d,Math.sin(a)*d*0.32,dR(Rr,2.5,7)]);}}
  if(kind==='scorch'){const n=12,pts=[];for(let i=0;i<n;i++)pts.push(dR(Rr,0.75,1.2));s.rim=pts;s.dots=[];for(let i=0;i<6;i++)s.dots.push([dR(Rr,-0.6,0.6),dR(Rr,-0.5,0.5),Rr()]);}
  if(kind==='streak'||kind==='skid')s.pts=[];
  if(kind==='crater'||kind==='burn'){const n=12,pts=[];for(let i=0;i<n;i++)pts.push(dR(Rr,0.8,1.15));s.rim=pts;s.rays=[];for(let i=0;i<(kind==='burn'?9:12);i++)s.rays.push([Rr()*TAU,dR(Rr,0.9,1.9),dR(Rr,0.08,0.18)]);}
  WSCAR.list.push(s);return s;}
// a scar changes only while it is fresh: it is painted on its own picture, often at first, then left alone
function drawScars(t,dt){const D=dimNow(),key=D.seed+':'+W;if(WSCAR.key!==key){WSCAR.key=key;WSCAR.list=[];return;}if(!WSCAR.list.length)return;
  const m=ctx;m.save();m.beginPath();m.rect(-40,afy()+6,W+80,H);m.clip();
  for(const s of WSCAR.list){s.t+=Math.min(dt||0,0.05);
    if(s.kind==='streak'||s.kind==='skid'){const n=s.pts.length;if(n!==s.n0){s.n0=n;s.nt=s.t;s.img=null;}if(n<2)continue;
      if(!s.img&&s.t-s.nt>2.4){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const [x,y,w] of s.pts){x0=Math.min(x0,x-w*3);x1=Math.max(x1,x+w*3);y0=Math.min(y0,y-w*2);y1=Math.max(y1,y+w*2);}const [cv,b]=wCanvas(x1-x0,y1-y0);b.translate(-x0,-y0);scarPaint(b,s,t);s.img=cv;s.box=[x0,y0,x1-x0,y1-y0];}
      if(s.img)m.drawImage(s.img,...s.box);else scarPaint(m,s,t);continue;}
    if(s.kind==='cracks'){scarPaint(m,s,t);continue;}
    const hw=s.R*1.95+14,hh=s.R*0.95+24;
    const S=animSpr(s,'_as',s.t<0.5?0:s.t<5?1:2,s.t<0.5?(s.big?24:60):s.t<5?(s.big?6:15):0.02,hw,hh,DPR,b=>{b.translate(-s.x,-s.y);scarPaint(b,s,t);});m.save();m.translate(s.x,s.y);animBlit(m,S);m.restore();}
  m.restore();}
function scarPaint(c,s,t){if(s.kind==='skid')return skidDraw(c,s,t);{const {dirt,lite,deep,wall,line,sub}=scarPal(s);c.save();c.translate(s.x,s.y);
    if(s.ufo)ufoPit(c,s,t);
    else if(s.kind==='pit'){const u=eOut(Math.min(1,s.t/0.45)),rx=s.R*0.72*u,ry=rx*0.3;if(rx<1){c.restore();return;}
      const path=(sc,dy)=>{const n=s.rim.length,pts=[];for(let i=0;i<n;i++){const a=i/n*TAU,r=s.rim[i];pts.push([Math.cos(a)*rx*sc*r,Math.sin(a)*ry*sc*r+dy]);}const p=new Path2D(),m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];p.moveTo(...m(pts[n-1],pts[0]));for(let i=0;i<n;i++)p.quadraticCurveTo(...pts[i],...m(pts[i],pts[(i+1)%n]));p.closePath();return p;};
      // a blast crater: soil thrown out in rays, a raised lip, and a bowl that falls away deepest in the middle.
      // The bowl is a stack of shrinking rings, each one sunk lower, so the far slope shows as bands that darken with depth
      // (the near slope faces away and stays hidden behind the front lip)
      c.fillStyle=dA(line,0.22);for(let i=0;i<11;i++){const q=s.rim[i%s.rim.length],a0=i/11*TAU+s.seed%5,L=1.25+q*0.45,wd=0.07+0.05*q;c.beginPath();c.moveTo(Math.cos(a0-wd)*rx,Math.sin(a0-wd)*ry);c.lineTo(Math.cos(a0)*rx*L,Math.sin(a0)*ry*L);c.lineTo(Math.cos(a0+wd)*rx,Math.sin(a0+wd)*ry);c.closePath();c.fill();}
      const rim=path(1.16,0);c.fillStyle=dA('#1a0a22',0.22);c.save();c.translate(1.5,2);c.fill(rim);c.restore();c.fillStyle=dirt;c.fill(rim);
      c.save();c.clip(rim);c.fillStyle=lite;c.save();c.translate(-2,-2.5);c.fill(path(1.12,-1.5));c.restore();c.restore();
      const hole=path(0.95,0);c.save();c.clip(hole);const D=ry*0.9;
      // the bowl: pale at the lip, darkening toward the deepest point
      const bg=c.createRadialGradient(rx*0.05,D*0.45,0,0,D*0.2,rx*0.95);bg.addColorStop(0,dMix(wall,deep,0.55));bg.addColorStop(0.45,wall);bg.addColorStop(1,sub);c.fillStyle=bg;c.fillRect(-rx*1.2,-ry*1.2,rx*2.4,ry*2.4+D);
      // light from the upper left: the inner wall under the upper-left lip falls into shadow, the lower-right wall catches the light
      const off=(dx,dy)=>{const p=new Path2D();p.rect(-rx*2,-ry*3,rx*4,ry*6+D);p.addPath(path(0.95,0),new DOMMatrix().translate(dx,dy));return p;};
      c.fillStyle=dA(deep,0.5);c.fill(off(rx*0.16,ry*0.55),'evenodd');
      c.fillStyle=dA(deep,0.25);c.fill(off(rx*0.07,ry*0.25),'evenodd');
      c.fillStyle=dA(lite,0.55);c.fill(off(-rx*0.05,-ry*0.3),'evenodd');
      // contour rings down the slope
      for(let k=1;k<4;k++){const f=k/4,sc=0.95*(1-f*0.7);c.strokeStyle=dA(line,0.16);c.lineWidth=1;c.beginPath();c.ellipse(rx*0.04*f,D*f*0.6,rx*sc*0.9,ry*sc*0.85,0,Math.PI*1.08,Math.PI*1.92);c.stroke();
        c.strokeStyle=dA(lite,0.25);c.beginPath();c.ellipse(rx*0.04*f,D*f*0.6+1.2,rx*sc*0.9,ry*sc*0.85,0,Math.PI*0.15,Math.PI*0.55);c.stroke();}
      // scorched heart, still glowing for a while
      const hot=Math.max(0,1-s.t/3),cy0=D*0.5;const sg=c.createRadialGradient(0,cy0,0,0,cy0,rx*0.3);sg.addColorStop(0,dA('#1a0a22',0.55));sg.addColorStop(1,dA('#1a0a22',0));c.fillStyle=sg;c.beginPath();c.ellipse(0,cy0,rx*0.3,ry*0.3,0,0,TAU);c.fill();
      if(hot>0){c.globalCompositeOperation='lighter';const hg=c.createRadialGradient(0,cy0,0,0,cy0,rx*0.22);hg.addColorStop(0,dA(s.hot?'#fff0a0':'#ffd0f0',0.7*hot));hg.addColorStop(1,dA(s.hot||'#ff5aa8',0));c.fillStyle=hg;c.beginPath();c.ellipse(0,cy0,rx*0.22,ry*0.25,0,0,TAU);c.fill();c.globalCompositeOperation='source-over';}
            c.restore();c.lineWidth=1.3;c.strokeStyle=dA(line,0.7);c.stroke(hole);
      // cracks running out from the rim and clods of earth thrown around
      c.strokeStyle=dA('#1a0a22',0.55);c.lineWidth=1.3;c.lineCap='round';for(let i=0;i<7;i++){const a=i/7*TAU+s.seed%7,r0=1.15;let x=Math.cos(a)*rx*r0,y=Math.sin(a)*ry*r0;c.beginPath();c.moveTo(x,y);for(let k=0;k<3;k++){x+=Math.cos(a+Math.sin(k*3+i)*0.5)*rx*0.12;y+=Math.sin(a)*ry*0.12;c.lineTo(x,y);}c.stroke();}
      for(const [cx,cy,r] of s.clods){const x=cx*rx,y=cy*rx;c.fillStyle=dA('#1a0a22',0.3);c.beginPath();c.ellipse(x+1,y+1.5,r,r*0.6,0,0,TAU);c.fill();c.fillStyle=dirt;c.beginPath();c.ellipse(x,y,r,r*0.7,0,0,TAU);c.fill();c.fillStyle=lite;c.beginPath();c.ellipse(x-r*0.25,y-r*0.25,r*0.55,r*0.35,0,0,TAU);c.fill();c.lineWidth=1;c.strokeStyle=dA('#1a0a22',0.7);c.beginPath();c.ellipse(x,y,r,r*0.7,0,0,TAU);c.stroke();}}
    // the meteor's furrow: one tapered band of char along its path, a soft soot halo round it, and a hot seam down
    // the middle that cools from the tail end first
    else if(s.kind==='streak'){const P=s.pts,n=P.length;c.translate(-s.x,-s.y);if(n>1){
      // soot laid down in soft overlapping smudges, darkest along the middle, with flecks blown to the sides
      const soot=glowSpr('#120a0e'),dab=(x,y,w,h,al)=>{c.globalAlpha=al;aDraw(c,soot,x-w,y-h,w*2,h*2);};let q=0;
      for(let i=1;i<n;i++){const [x0,y0,w0]=P[i-1],[x1,y1,w1]=P[i],L=Math.hypot(x1-x0,y1-y0),st=Math.max(1,Math.min(6,Math.ceil(L/Math.max(5,w1*0.55))));
        for(let j=0;j<st;j++){const f=j/st,e=(i+f)/n,tp=Math.min(1,e*3)*Math.min(1,(1-e)*4+0.3),w=(w0+(w1-w0)*f)*tp,x=x0+(x1-x0)*f,y=y0+(y1-y0)*f,r1=srand(++q*1.7+s.seed%97)-0.5,r2=srand(q*3.3+s.seed%89);
          dab(x+r1*w*0.7,y,w*(2.1+r2*0.7),w*(0.95+r2*0.3),0.3);dab(x+r1*w*0.25,y,w*1.1,w*0.55,0.42);if(r2>0.55)dab(x+(r1>0?1:-1)*w*(1.5+r2),y+r1*w,w*0.4,w*0.2,0.5);}}
      c.globalAlpha=1;
      c.save();c.globalCompositeOperation='lighter';c.lineCap='round';for(let i=1;i<n;i++){const h=Math.max(0,1-(s.t-P[i][3])/2.2);if(h<=0)continue;
        c.strokeStyle=dA(h>0.6?'#ffd25a':'#ff6a1a',0.75*h);c.lineWidth=P[i][2]*0.28*(0.6+h*0.6);c.beginPath();c.moveTo(P[i-1][0],P[i-1][1]);c.lineTo(P[i][0],P[i][1]);c.stroke();}c.restore();}
      c.restore();return;}
    // soot where something burnt: a soft dark patch with ragged edges and a few embers dying in it
    else if(s.kind==='scorch'){const u=eOut(Math.min(1,s.t/0.25)),rx=s.R*u,ry=rx*0.34,hot=Math.max(0,1-s.t/3);if(rx<1){c.restore();return;}
      const n=s.rim.length,p=new Path2D();for(let i=0;i<=n;i++){const a=i/n*TAU,r=s.rim[i%n];const x=Math.cos(a)*rx*r,y=Math.sin(a)*ry*r;i?p.lineTo(x,y):p.moveTo(x,y);}p.closePath();
      const g=c.createRadialGradient(0,0,0,0,0,rx*1.1);g.addColorStop(0,dA('#140c10',0.6));g.addColorStop(0.55,dA('#1e1418',0.4));g.addColorStop(1,dA('#1e1418',0));
      c.save();c.scale(1,0.34);c.fillStyle=g;c.beginPath();c.arc(0,0,rx*1.15,0,TAU);c.fill();c.restore();c.fillStyle=dA(dMix(deep,'#140c10',0.55),0.35);c.fill(p);
      if(hot>0)for(const [dx,dy,ph] of s.dots){c.fillStyle=dA('#ff8a3a',hot*(0.5+0.5*Math.sin(t*6+ph*9)));c.beginPath();c.arc(dx*rx,dy*ry,1.4,0,TAU);c.fill();}
      c.restore();return;}
    else if(s.kind==='crater'||s.kind==='burn'){const burn=s.kind==='burn',u=eOut(Math.min(1,s.t/(burn?0.12:0.3))),rx=s.R*u,ry=rx*0.32,hot=Math.max(0,1-s.t/(burn?1.6:4.5));if(rx<1){c.restore();return;}
      // scorched rays thrown out from the centre
      c.fillStyle=dA('#1a0a22',burn?0.42:0.32);for(const [a,L,wd] of s.rays){c.beginPath();c.moveTo(Math.cos(a-wd)*rx*0.4,Math.sin(a-wd)*ry*0.4);c.lineTo(Math.cos(a)*rx*L,Math.sin(a)*ry*L);c.lineTo(Math.cos(a+wd)*rx*0.4,Math.sin(a+wd)*ry*0.4);c.closePath();c.fill();}
      const path=sc=>{const n=s.rim.length,pts=[];for(let i=0;i<n;i++){const a=i/n*TAU,r=s.rim[i];pts.push([Math.cos(a)*rx*sc*r,Math.sin(a)*ry*sc*r]);}const p=new Path2D(),m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];p.moveTo(...m(pts[n-1],pts[0]));for(let i=0;i<n;i++)p.quadraticCurveTo(...pts[i],...m(pts[i],pts[(i+1)%n]));p.closePath();return p;};
      if(!burn){const rim=path(1.1);c.fillStyle=dirt;c.fill(rim);c.save();c.clip(rim);c.fillStyle=lite;c.save();c.translate(-2,-2.5);c.fill(path(1.02));c.restore();c.restore();}
      const hole=path(burn?0.55:0.85);c.fillStyle=burn?dMix(deep,'#3a3a5a',0.3):wall;c.fill(hole);
      if(!burn){c.save();c.clip(hole);c.fillStyle=dMix(sub,'#2a1430',0.18);c.fill(path(0.87));c.save();c.translate(0,ry*0.22);c.fillStyle=dMix(sub,'#2a1430',0.1);c.fill(path(0.84));c.restore();c.restore();c.lineWidth=1.3;c.strokeStyle=dA(line,0.7);c.stroke(hole);}
      else{c.fillStyle=dA('#c8f0ff',0.35);c.beginPath();c.ellipse(-rx*0.1,-ry*0.15,rx*0.22,ry*0.18,0,0,TAU);c.fill();}
      if(hot>0){c.save();c.globalCompositeOperation='lighter';const col=burn?'#8fe8ff':'#ff7a2a';const gg=c.createRadialGradient(0,burn?0:ry*0.3,0,0,burn?0:ry*0.3,rx*0.7);gg.addColorStop(0,dA(burn?'#ffffff':'#ffd34d',0.9*hot));gg.addColorStop(0.4,dA(col,0.6*hot));gg.addColorStop(1,dA(col,0));c.fillStyle=gg;c.beginPath();c.ellipse(0,burn?0:ry*0.3,rx*0.7,ry*0.7,0,0,TAU);c.fill();
        for(let i=0;i<6;i++){const a=i/6*TAU+s.t,r=rx*(0.5+0.4*((i*0.37+s.seed)%1));c.fillStyle=dA(col,hot*(0.5+0.5*Math.sin(t*8+i)));c.beginPath();c.arc(Math.cos(a)*r,Math.sin(a)*r*0.32,1.6,0,TAU);c.fill();}c.restore();}}
    else if(s.kind==='cracks')crackScarDraw(c,s,scarPal(s),t);
    c.restore();}}
// cracks split by the staff (skill 3): the lines come from one of the crack patterns; each gets hairlines off its sides
function scarCracks(x,y,list,chips){const s=scarAdd('cracks',x,y,300);s.cr=[];
  for(const c of list){const pts=c.pts.map(p=>[p[0]-x,p[1]-y,p[2]*1.7+0.6]),hair=[];
    for(let i=1;i<pts.length-1;i++){if(Math.random()>0.18||pts[i][2]<2.5)continue;const [px,py,w]=pts[i],a=Math.atan2(pts[i+1][1]-pts[i-1][1],pts[i+1][0]-pts[i-1][0])+(Math.random()<0.5?-1:1)*rand(0.7,1.4),L=rand(6,10)+w*2.5;
      const q=[[px,py]];let qx=px,qy=py,qa=a;for(let k=0;k<3;k++){qa+=rand(-0.5,0.5);qx+=Math.cos(qa)*L/3;qy+=Math.sin(qa)*L/3*0.7;q.push([qx,qy]);}hair.push(q);}
    s.cr.push({pts,d:c.d||0,hair});}
  s.chips=(chips||[]).map(([cx,cy,r,ro])=>[cx-x,cy-y,r,ro]);return s;}
function crackScarDraw(c,s,pal,t){
  if(!s.img){// painted whole, once; the split running outward is a growing circle that uncovers it
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,m=0;for(const cr of s.cr)for(const p of cr.pts){x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1]);m=Math.max(m,Math.hypot(p[0],p[1]));}
    x0=Math.max(x0-24,-40-s.x);y0-=24;x1=Math.min(x1+24,W+40-s.x);y1=Math.min(y1+24,H+10-s.y);const bw=x1-x0,bh=y1-y0,[cv,b]=wCanvas(bw,bh);b.translate(-x0,-y0);crackPaint(b,s,pal,99,false);s.img=cv;s.bx=x0;s.by=y0;s.bw=bw;s.bh=bh;s.far=m+30;
    const [gv,g]=wCanvas(bw/2,bh/2);g.scale(0.5,0.5);g.translate(-x0,-y0);g.lineCap=g.lineJoin='round';g.strokeStyle=RIFT.a;for(const cr of s.cr){g.lineWidth=Math.max(1.6,cr.pts[0][2]*0.5);g.beginPath();cr.pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();}s.glow=gv;}
  const grow=s.t<0.5;if(grow){c.save();c.beginPath();c.arc(0,0,s.far*eOut(s.t/0.5)+4,0,TAU);c.clip();}
  c.drawImage(s.img,s.bx,s.by,s.bw,s.bh);if(s.glow){if(s.t<1.6){c.globalCompositeOperation='lighter';c.globalAlpha=(1-s.t/1.6)*0.85;c.drawImage(s.glow,s.bx,s.by,s.bw,s.bh);c.globalAlpha=1;c.globalCompositeOperation='source-over';}else s.glow=null;}
  if(grow)c.restore();}
function crackPaint(c,s,pal,t,live){const {lite,deep,wall,line,dirt}=pal;c.save();c.lineJoin='round';c.lineCap='round';
  const shape=(cr)=>{const P=cr.pts,rv=Math.max(0,Math.min(1,(t-cr.d*0.3)/0.22));if(rv<=0)return null;const n=Math.max(2,Math.ceil(P.length*rv)),L=[],Q=[],M=[];
    for(let i=0;i<n;i++){const p=P[i],q=P[Math.min(P.length-1,i+1)],o=P[Math.max(0,i-1)],dx=q[0]-o[0],dy=q[1]-o[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,w=p[2]*(i===n-1?0.15:1)*0.5;L.push([p[0]+nx*w,p[1]+ny*w]);Q.push([p[0]-nx*w,p[1]-ny*w]);M.push([p[0],p[1],w]);}
    return {L,Q,M,n};};
  const poly=(A,B,dy)=>{const p=new Path2D();A.forEach((a,i)=>{const x=a[0],y=a[1]+dy;i?p.lineTo(x,y):p.moveTo(x,y);});for(let i=B.length-1;i>=0;i--)p.lineTo(B[i][0],B[i][1]+dy);p.closePath();return p;};
  const shrink=(S,k,dy)=>{const A=[],B=[];S.M.forEach(([x,y,w],i)=>{const a=S.L[i],b=S.Q[i];A.push([x+(a[0]-x)*k,y+(a[1]-y)*k+dy*w]);B.push([x+(b[0]-x)*k,y+(b[1]-y)*k+dy*w]);});return poly(A,B,0);};
  const shapes=s.cr.map(shape);
  // 1) a darkened bruise of ground around every crack
  for(const S of shapes){if(!S)continue;c.strokeStyle=dA(line,0.13);c.beginPath();S.M.forEach(([x,y,w],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.lineWidth=Math.max(3,S.M[0][2]*4.5);c.stroke();}
  // 2) the opening: its back wall, then the shadowed depth nearer the front
  for(const S of shapes){if(!S)continue;const p=poly(S.L,S.Q,0);c.fillStyle=wall;c.fill(p);c.fillStyle=deep;c.fill(shrink(S,0.72,0.45));}
  // 3) a crisp dark edge, and the near lip catching the light
  for(const S of shapes){if(!S)continue;c.lineWidth=0.9;c.strokeStyle=dA(line,0.9);c.stroke(poly(S.L,S.Q,0));
    c.lineWidth=1.1;c.strokeStyle=dA(lite,0.75);c.beginPath();S.M.forEach(([x,y,w],i)=>{const yy=y+w+1;i?c.lineTo(x,yy):c.moveTo(x,yy);});c.stroke();}
  // 4) hairlines
  c.lineWidth=0.75;c.strokeStyle=dA(line,0.6);s.cr.forEach((cr,j)=>{const S=shapes[j];if(!S)return;for(const q of cr.hair){c.beginPath();q.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();}});
  // 5) loose chips of ground
  for(const [x,y,r,ro] of s.chips||[]){const k=Math.min(1,t*3);if(k<=0)continue;c.save();c.translate(x,y);c.rotate(ro);const p=new Path2D();for(let i=0;i<5;i++){const a=i/5*TAU,rr=r*(i%2?0.7:1);i?p.lineTo(Math.cos(a)*rr,Math.sin(a)*rr*0.7):p.moveTo(Math.cos(a)*rr,Math.sin(a)*rr*0.7);}p.closePath();
    c.fillStyle=dA('#1a0a22',0.25);c.save();c.translate(0.8,1.2);c.fill(p);c.restore();c.fillStyle=dirt;c.fill(p);c.fillStyle=lite;c.save();c.clip(p);c.fillRect(-r,-r,r*1.2,r*0.8);c.restore();c.lineWidth=0.8;c.strokeStyle=dA(line,0.8);c.stroke(p);c.restore();}
  // 6) fresh cracks glow from inside for a moment
  if(live&&t<1.6){c.globalCompositeOperation='lighter';c.globalAlpha=(1-t/1.6)*0.85;c.strokeStyle=RIFT.a;for(const S of shapes){if(!S)continue;c.lineWidth=Math.max(1,S.M[0][2]*0.7);c.beginPath();S.M.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();}}
  c.restore();}
// what a scar does to someone walking over it: how far they sink (or climb, if negative), how much it slows them,
// and where the near lip of a hole hides their lower half
function scarAt(x,y){let dy=0,slow=1,clip=null;for(const s of WSCAR.list){const dx=x-s.x,dyy=y-s.y;
    if(s.kind==='pit'||s.kind==='crater'){const rx=(s.kind==='pit'?s.R*0.72*0.95:s.R*0.85),ry=rx*(s.kind==='pit'?0.3:0.32);if(Math.abs(dx)>rx*1.3||Math.abs(dyy)>ry*1.3)continue;
      const q=(dx*dx)/(rx*rx)+(dyy*dyy)/(ry*ry);
      if(q<1){const d=s.kind==='pit'?ry*1.25*(1-q)+2:ry*0.22*Math.sqrt(1-q)+2;if(d>dy){dy=d;slow=s.kind==='pit'?0.6:0.75;clip=s.y+ry*Math.sqrt(Math.max(0,1-dx*dx/(rx*rx)));}}
      else if(q<1.45&&dy<=0)dy=Math.min(dy,-2.5*(1.45-q)/0.45);}
    else if(s.kind==='cracks'){if(Math.abs(dx)>s.R*1.4||Math.abs(dyy)>s.R)continue;
      for(const cr of s.cr)for(const [px,py,w] of cr.pts){const d=Math.hypot(dx-px,dyy-py);if(d<w*0.9+3){const k=Math.min(3,w*0.35);if(k>dy){dy=k;slow=Math.min(slow,0.8);}}}}}
  return {dy,slow,clip};}
// props caught in the saucer's beam are pulled up into it, spinning and shrinking
function propsLift(x,y,R,ux,uy){for(const p of WPROP.list){if(p.lift||p.shat)continue;if(Math.hypot((p.x-x)/1.3,p.y-y)<R*0.85){p.lift={t:-Math.random()*0.25,x0:p.x,y0:p.y,tx:ux,ty:uy,spin:(Math.random()<0.5?-1:1)*rand(2,5)};p.solid=0;p.soft=0;}}
  etkiPull(x,y,R,ux,uy);}
