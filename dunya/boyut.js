/* ================= WORLD: random dimensions (built from dunya/*.js by canavar/insa.js; edit those files, not this block)
   Every run rolls its own universe. Each floor is another dimension with its own sky, moons, landscape, plants, portals,
   lamps, weather and passers-by, picked at random inside the mood of that floor's monsters (reef creatures still live
   under water, demons on a lava moon). Each room is another spot in that dimension, and the light sinks toward the boss.
   A room is painted once into bgCanvas; only the small living parts (portal insides, lamps, motes, passers-by) are drawn
   each frame. Style: flat colour, one hard shadow tone toward the lower right, thin ink on near things, none far away. */

/* ---------- colour ---------- */
function dHx(c){c=c.replace('#','');if(c.length===3)c=c.replace(/./g,x=>x+x);const n=parseInt(c.slice(0,6),16);return [n>>16&255,n>>8&255,n&255];}
function dHex(r,g,b){return '#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');}
function dMix(a,b,k){const A=dHx(a),B=dHx(b);return dHex(A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k,A[2]+(B[2]-A[2])*k);}
function dHue(c,dh){const [r,g,b]=dHx(c).map(v=>v/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;
  if(mx!==mn){const d=mx-mn;s=l>0.5?d/(2-mx-mn):d/(mx+mn);h=(mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4)/6;}
  if(!s)return c;h=(((h*360+dh)%360)+360)%360/360;const q=l<0.5?l*(1+s):l+s-l*s,p=2*l-q;
  const f=t=>{t=((t%1)+1)%1;return t<1/6?p+(q-p)*6*t:t<1/2?q:t<2/3?p+(q-p)*(2/3-t)*6:p;};return dHex(f(h+1/3)*255,f(h)*255,f(h-1/3)*255);}
const dRgb=c=>dHx(c).join(','),dA=(c,a)=>'rgba('+dRgb(c)+','+a+')';
/* ---------- randomness: one seed per run, every dimension and room grows from it ---------- */
function dRng(a){a=(a>>>0)||1;return ()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};}
const dPick=(R,a)=>a[Math.floor(R()*a.length)],dR=(R,a,b)=>a+(b-a)*R();
const DW={seed:(Math.random()*4294967296)>>>0,cache:{},vseed:(Math.random()*4294967296)>>>0,vcache:{}};
// colour sets per mood: sky top / middle / horizon, far / middle / near land, ground far / near, two accents, glow
const DPAL={
  cave:[{s0:'#2b1846',s1:'#7a3b6e',s2:'#ff9e6b',far:'#b4587a',mid:'#8a3f5c',near:'#5c2a45',g0:'#d9845a',g1:'#a8553f',a1:'#9be15d',a2:'#5fd3c8',gl:'#c6ff6b'},
        {s0:'#0f2a3a',s1:'#1f6f7a',s2:'#f2d27a',far:'#4f8f8a',mid:'#2f6466',near:'#1d4447',g0:'#d9a65b',g1:'#b07a3e',a1:'#ff6fb5',a2:'#ffd166',gl:'#ffef8a'},
        {s0:'#1a1030',s1:'#3d2a6e',s2:'#ff7a59',far:'#7a4a8c',mid:'#563470',near:'#3a2250',g0:'#e0a070',g1:'#b8704a',a1:'#7ae0ff',a2:'#c6f05a',gl:'#a6ffea'}],
  moss:[{s0:'#0e2a22',s1:'#1f5c48',s2:'#d6f27a',far:'#3f8a5e',mid:'#2c6a48',near:'#1b4a33',g0:'#5aa64f',g1:'#2f6e3a',a1:'#ff5fa2',a2:'#ffd84a',gl:'#e8ff7a'},
        {s0:'#1d1236',s1:'#5a2a6e',s2:'#ff9ad5',far:'#6a5a9a',mid:'#4a3a7a',near:'#2f2456',g0:'#6fbf5a',g1:'#3f8a45',a1:'#ff8a3d',a2:'#5fe0d0',gl:'#fff07a'},
        {s0:'#102030',s1:'#2a5a5a',s2:'#b8f0a0',far:'#4a8a7a',mid:'#2f6a60',near:'#1c4a44',g0:'#8ab84a',g1:'#5a8a30',a1:'#c86aff',a2:'#ff6f6f',gl:'#d8ff8a'}],
  crypt:[{s0:'#0d1b2a',s1:'#1b3b4f',s2:'#7fd6c2',far:'#3b5f6b',mid:'#2a4652',near:'#1a2e38',g0:'#9aa9a0',g1:'#6c7a74',a1:'#f2efe0',a2:'#5fe0c8',gl:'#7affd6'},
         {s0:'#1a1426',s1:'#3a2f52',s2:'#e8c8ff',far:'#5a4f7a',mid:'#40375e',near:'#2a2340',g0:'#b8aac8',g1:'#857a98',a1:'#fff6e0',a2:'#ff7a9a',gl:'#c8a6ff'},
         {s0:'#101a14',s1:'#24402e',s2:'#d8f0a0',far:'#4a6a50',mid:'#344e3a',near:'#203426',g0:'#a8b090',g1:'#78806a',a1:'#f6f0d8',a2:'#ffb84a',gl:'#c8ff7a'}],
  sunken:[{s0:'#05223a',s1:'#0b4f6c',s2:'#4fd1c5',far:'#1f7a8c',mid:'#16607a',near:'#0f4560',g0:'#e6c79c',g1:'#c09a6a',a1:'#ff6f91',a2:'#ffc75f',gl:'#9ffcff'},
          {s0:'#1b0f3a',s1:'#3a1f6e',s2:'#ff8fc8',far:'#6a3f9a',mid:'#4f2c80',near:'#351e5c',g0:'#f0b8a0',g1:'#c88a78',a1:'#5fe0d0',a2:'#ffe066',gl:'#ffd0f0'},
          {s0:'#002a2a',s1:'#005a5a',s2:'#a8ffd8',far:'#2a8a7a',mid:'#1a6a60',near:'#0e4a44',g0:'#f0d8a8',g1:'#c8a878',a1:'#ff7a5a',a2:'#c88aff',gl:'#d8fff0'}],
  ice:[{s0:'#0b1030',s1:'#2a3a7a',s2:'#ff9ad5',far:'#8ab4e8',mid:'#5a86c8',near:'#3a5ea0',g0:'#eef6ff',g1:'#b8d4f0',a1:'#ff6fd8',a2:'#6ff0ff',gl:'#d0f8ff'},
       {s0:'#0f2030',s1:'#1f5a6a',s2:'#c8fff0',far:'#9ad8e0',mid:'#6ab0c0',near:'#3a8090',g0:'#f2fbff',g1:'#c0e2ec',a1:'#ffa54a',a2:'#a68aff',gl:'#ffffff'},
       {s0:'#1a0a30',s1:'#4a2a7a',s2:'#9af0ff',far:'#a89ae8',mid:'#7a6ac8',near:'#5040a0',g0:'#f4f0ff',g1:'#ccc4f0',a1:'#5fffb0',a2:'#ff7a9a',gl:'#e8fff8'}],
  library:[{s0:'#1a0f2e',s1:'#4a2a5a',s2:'#ffcf7a',far:'#8a5a6a',mid:'#6a3f58',near:'#4a2a44',g0:'#e8d2a8',g1:'#c0a078',a1:'#ff5f5f',a2:'#5fb0ff',gl:'#ffe08a'},
           {s0:'#0a1a2a',s1:'#20405a',s2:'#f0e0b0',far:'#5a7088',mid:'#3f566e',near:'#2a3e54',g0:'#d8c8a0',g1:'#a89870',a1:'#ff8a3d',a2:'#c86aff',gl:'#fff2b0'},
           {s0:'#200a14',s1:'#5a1a2e',s2:'#ffb08a',far:'#8a4a50',mid:'#6a3040',near:'#46202c',g0:'#f0dcc0',g1:'#c8a890',a1:'#5fe0c8',a2:'#ffe14a',gl:'#ffd8a0'}],
  hell:[{s0:'#12040e',s1:'#4a0e1e',s2:'#ff6a3d',far:'#6a1a2a',mid:'#4a1020',near:'#2e0a16',g0:'#4a2228',g1:'#2a121a',a1:'#ffb02e',a2:'#ff3d6e',gl:'#ffcf4a'},
        {s0:'#1a0a2a',s1:'#5a1a3a',s2:'#ffb050',far:'#7a2a4a',mid:'#5a1a38',near:'#3a0e26',g0:'#542a38',g1:'#2e1422',a1:'#ff7a1a',a2:'#ffe14a',gl:'#ff9a4a'},
        {s0:'#0a0a14',s1:'#2a1020',s2:'#ff4a2a',far:'#4a2030',mid:'#341420',near:'#200a12',g0:'#3a2a2a',g1:'#20141a',a1:'#ffd03a',a2:'#ff6a9a',gl:'#ff8a3a'}],
  void:[{s0:'#05030f',s1:'#1a0a3a',s2:'#ff3fa4',far:'#3a1a6a',mid:'#2a1050',near:'#180a34',g0:'#2e1e52',g1:'#1a0e30',a1:'#2affd0',a2:'#ffe14a',gl:'#c86aff'},
        {s0:'#000814',s1:'#0a2a4a',s2:'#2affd0',far:'#1a4a6a',mid:'#123a58',near:'#0a2840',g0:'#1e3050',g1:'#0e1a30',a1:'#ff3fa4',a2:'#b7ff4a',gl:'#7af8ff'},
        {s0:'#0a0010',s1:'#30004a',s2:'#b7ff4a',far:'#5a1a6a',mid:'#3e0e50',near:'#260634',g0:'#3a1a4a',g1:'#1e0a2a',a1:'#ff8a3d',a2:'#5fd0ff',gl:'#e0ff8a'}],
};
// what each mood may roll: sky, sky bodies, land shapes (far, middle, near), plants, ground, portals, lamps, motes, passers-by, landmarks
const DB={
  cave:   {sky:['dusk','rays','bands','clouds'],bod:['ring','moon','sun','twin','planet'],terr:[['mesa','spire','arch'],['mesa','arch','blob'],['spire','mesa','blob']],flo:['lolli','cactus','mush','tube','crystal'],gr:'dust',por:['rift','ring','door','tv'],lamp:['bug','drone','jelly'],fx:'spore',amb:['hopper','skitter'],mark:['saucer','head','vending','sign','rocket','couch']},
  moss:   {sky:['clouds','nebula','rays'],bod:['planet','moon','twin','face'],terr:[['blob','shroom'],['shroom','blob'],['blob','shroom']],flo:['pod','fern','eyestalk','mush','lolli','anemone'],gr:'swamp',por:['mouth','rift','eye'],lamp:['bug','jelly','orb'],fx:'firefly',amb:['hopper','drifter'],mark:['sleeper','head','saucer','couch','tv']},
  crypt:  {sky:['stars','bands','clouds'],bod:['moon','broken','ring'],terr:[['city','bones'],['bones','city'],['bones','city']],flo:['tube','crystal','hand','cactus'],gr:'tiles',por:['ring','tv','door'],lamp:['drone','orb'],fx:'dust',amb:['skitter','peek'],mark:['skeleton','tower','rocket','vending','tv']},
  sunken: {sky:['water'],bod:['sun','planet'],terr:[['coral','blob'],['coral','blob'],['coral','blob']],flo:['coral','anemone','tube','pod'],gr:'sand',por:['mouth','ring','eye'],lamp:['jelly','orb'],fx:'bubble',amb:['drifter','flock'],mark:['shell','saucer','head','skeleton']},
  ice:    {sky:['aurora','stars'],bod:['ring','moon','twin','broken'],terr:[['crystal','spire'],['crystal','mesa'],['crystal','spire']],flo:['crystal','pine','cactus'],gr:'snow',por:['rift','ring','door'],lamp:['orb','drone','jelly'],fx:'snow',amb:['hopper','satellite'],mark:['saucer','sign','tower','head','sleeper']},
  library:{sky:['nebula','bands','stars'],bod:['face','moon','planet'],terr:[['books','city'],['books','spire'],['books','city']],flo:['tube','fern','mush','pine'],gr:'paper',por:['door','tv','eye'],lamp:['lantern','orb','bug'],fx:'glyph',amb:['skitter','balloon'],mark:['tv','pyramid','couch','vending','sign']},
  hell:   {sky:['rays','bands','dusk'],bod:['giant','sun','broken'],terr:[['volcano','spire'],['volcano','mesa'],['spire','volcano']],flo:['cactus','crystal','anemone'],gr:'basalt',por:['mouth','rift','eye'],lamp:['orb','lantern','drone'],fx:'ember',amb:['star','skitter'],mark:['pyramid','head','rocket','skeleton']},
  void:   {sky:['void','nebula','stars'],bod:['giant','broken','face','ring'],terr:[['float','crystal'],['float','city'],['float','crystal']],flo:['crystal','eyestalk','tube'],gr:'grid',por:['eye','rift','door','tv'],lamp:['orb','jelly'],fx:'shard',amb:['satellite','star'],mark:['cube','pyramid','tv','couch','sleeper']},
};
const DAMB_ALL=['ufo','flock','whale','skyeye','star','satellite','balloon','drifter','peek'];
// names: two made-up syllables and a catalogue number, e.g. "Glorbax-9"
const DN={on:['Gl','Z','Bl','Kr','Fl','Qu','Sn','Pl','Gr','Vr','X','Br','Sk','Tr','M','N','J','Pr','Dr','Zl','Sh','Bw','K','V'],vo:['o','u','a','i','e','oo','ee','au','y','ü','ö'],co:['rb','x','p','nk','zz','sh','rg','b','m','lt','rp','ck','g','','','n','l']};
function dimNameOf(R){const syl=()=>dPick(R,DN.on).toLowerCase()+dPick(R,DN.vo)+dPick(R,DN.co);let n=syl()+(R()<0.7?syl():'');n=n[0].toUpperCase()+n.slice(1);
  return n+'-'+(1+Math.floor(R()*98))+(R()<0.3?'ABCDXZ'[Math.floor(R()*6)]:'');}
function dimMake(seed,key,f,st=''){
  const R=dRng(seed),S1=STR[st],B=Object.assign({},DB[key]||DB.cave,S1),base=dPick(R,S1?S1.pal:DPAL[key]||DPAL.cave),dh=dR(R,-18,18)*(S1?0.6:1),P={};for(const n in base)P[n]=dHue(base[n],dh);
  P.ink=dMix(P.s0,'#05000a',0.55);P.sh=dMix(P.s0,'#1a0630',0.4);if(S1&&S1.day){P.ink=dMix(P.s0,'#160414',0.88);P.sh=dMix(P.s0,'#2a0a34',0.6);}
  const w=Math.min(1,(f-1)/7),nb=1+Math.floor(R()*1.6+w*1.4),bod=[];
  for(let i=0;i<nb;i++){let t=dPick(R,B.bod);
    // never two of the same thing in one sky
    if(bod.some(b=>b.t===t)){const L=B.bod.filter(q=>!bod.some(b=>b.t===q));if(!L.length)continue;t=L[Math.floor(R()*L.length)];}
    const rr=t==='giant'?dR(R,0.5,0.8):t==='twin'?dR(R,0.025,0.04):dR(R,0.05,0.1)*(i?0.7:1);
    // each body gets its own stretch of sky: a few throws, the one farthest from the others wins
    let bx=0,by=0,bs=-9;for(let q=0;q<9;q++){const x=dR(R,0.1,0.9),y=dR(R,0.12,0.44);let s=9;for(const o of bod){const gx=o.t==='giant'?(o.x<0.5?0:1):o.x;s=Math.min(s,Math.hypot((x-gx)*1.6,y-o.y)-o.r*(o.t==='giant'?0.75:o.t==='ring'?1.9:1.2)-rr*1.6);}if(s>bs){bs=s;bx=x;by=y;}if(!bod.length)break;}
    if(bod.length&&bs<0.02&&t!=='giant')continue;
    bod.push({t,x:bx,y:by,r:rr,rot:dR(R,-0.5,0.5),
      c1:t==='sun'?dPick(R,[P.a1,P.a2,P.gl,P.s2]):dPick(R,[P.a1,P.a2,P.gl,P.s2,P.far]),c2:dPick(R,[P.a2,P.s1,P.a1,'#ffffff']),sd:Math.floor(R()*1e6)});}
  const sp=()=>{const t=dPick(R,B.flo);return {t,c1:dPick(R,[P.a1,P.a2,dMix(P.near,P.a1,0.5),dMix(P.mid,P.a2,0.4)]),c2:dPick(R,[P.g1,dMix(P.near,'#ffffff',0.2),P.mid,P.a2]),c3:dPick(R,[P.gl,P.a2,P.a1,'#ffffff']),h:dR(R,0.8,1.3)};};
  const fl=[sp(),sp(),sp()];
  const amb=[];const pool=DAMB_ALL.slice();for(let i=0;i<2+Math.round(w);i++){const j=Math.floor(R()*pool.length);amb.push(pool.splice(j,1)[0]);}
  amb.push('junk');for(const a of B.amb)if(R()<0.8&&!amb.includes(a))amb.push(a);
  return {seed,key,f,st,B,P,w,name:dimNameOf(R),sky:dPick(R,B.sky),bod,terr:B.terr.map(l=>dPick(R,l)),fl,gr:B.gr,por:dPick(R,B.por),lamp:dPick(R,B.lamp),fx:B.fx,amb,mark:B.mark,
    facts:[Math.floor(R()*5),Math.floor(R()*5),Math.floor(R()*5)],stars:R()<0.5||B.sky.includes('stars')};
}
// the journey: planet n belongs to sector ceil(n/5); the fifth planet of a sector is the home of its ruler and never changes (dunya/patronyol.js),
// the others wander: a few mild kinds at first, every kind there is further out, and never one of the last two again
const planetNo=g=>g?(g.floor-1)*ROOMS_PER_FLOOR+g.room:1;
function planetBiome(n){if(n<1)return 0;const k='b'+n;if(DW.cache[k]!=null)return DW.cache[k];const rd=roadOf(n);if(rd)return DW.cache[k]=themeIx(rd.key);const f=Math.ceil(n/ROOMS_PER_FLOOR);let b=0;
  if(n>1){const R=dRng((DW.seed^Math.imul(n,40503))>>>0),prev=planetBiome(n-1),deep=Math.min(THEMES.length-1,1+Math.floor(f*0.9)),opts=[];for(let i=0;i<=deep;i++)if(i!==prev&&i!==planetBiome(n-2))opts.push(i,...(i>deep-3?[i]:[]));b=opts.length?dPick(R,opts):(prev+1)%THEMES.length;}
  return DW.cache[k]=b;}
function dimOf(n){const k=DW.seed+':'+n;if(DW.cache[k])return DW.cache[k];const key=THEMES[planetBiome(n)].key;const rd=roadOf(n);return DW.cache[k]=dimClock(dimMake(rd?rd.sd:(DW.seed^Math.imul(n,2654435761))>>>0,key,Math.ceil(n/ROOMS_PER_FLOOR),strainOf(n)),n,DW.seed);}
const dimNow=()=>dimOf(planetNo(G));
function dimThemeNow(){const th=THEMES[thIdx()],P=dimNow().P;th.top=P.s0;th.wall=P.mid;th.floor=P.g1;th.fog=dRgb(P.gl);th.torch=[P.a1,dMix(P.a1,'#ffffff',0.5)];}
// a new run, a new universe; the rest of the game keeps reading floor colours from THEMES
function dimReseed(){DW.seed=(Math.random()*4294967296)>>>0;DW.cache={};SEEN.l=null;dimThemes();}
function dimThemes(){THEMES.forEach((th,i)=>{const D=dimMake((DW.seed+i*977)>>>0,th.key,1),P=D.P;th.top=P.s0;th.wall=P.mid;th.floor=P.g1;th.fog=dRgb(P.gl);th.torch=[P.a1,dMix(P.gl,'#ffffff',0.6)];});}
/* ---------- names and the little fact sheet shown when a new dimension opens ---------- */
const DFACT={
  tr:{l:['Yerçekimi','Hava','Yerliler'],v:[['Düşük','Kaba','Yan yatık','Ara sıra','Fazla'],['Yapışkan','Acı biberli','Solunur (galiba)','Mor','Kokulu'],['Aç','Huysuz','Kibar ama aç','Kalabalık','Bayılmış']]},
  en:{l:['Gravity','Air','Locals'],v:[['Low','Rude','Sideways','Occasional','Too much'],['Sticky','Spicy','Breathable (probably)','Purple','Smelly'],['Hungry','Grumpy','Polite but hungry','Crowded','Passed out']]},
  de:{l:['Schwerkraft','Luft','Bewohner'],v:[['Niedrig','Unhöflich','Schief','Gelegentlich','Zu viel'],['Klebrig','Scharf','Atembar (vermutlich)','Lila','Stinkig'],['Hungrig','Mürrisch','Höflich, aber hungrig','Viele','Ohnmächtig']]},
  es:{l:['Gravedad','Aire','Lugareños'],v:[['Baja','Grosera','De lado','A ratos','Demasiada'],['Pegajoso','Picante','Respirable (creo)','Morado','Apestoso'],['Hambrientos','Gruñones','Amables pero hambrientos','Muchos','Desmayados']]},
  fr:{l:['Gravité','Air','Habitants'],v:[['Faible','Malpolie','De travers','Par moments','Trop'],['Collant','Épicé','Respirable (sans doute)','Violet','Puant'],['Affamés','Grincheux','Polis mais affamés','Nombreux','Évanouis']]},
  it:{l:['Gravità','Aria','Abitanti'],v:[['Bassa','Maleducata','Di traverso','A volte','Troppa'],['Appiccicosa','Piccante','Respirabile (forse)','Viola','Puzzolente'],['Affamati','Scontrosi','Gentili ma affamati','Tanti','Svenuti']]},
  pt:{l:['Gravidade','Ar','Moradores'],v:[['Baixa','Grosseira','De lado','Às vezes','Demais'],['Pegajoso','Apimentado','Respirável (acho)','Roxo','Fedido'],['Famintos','Rabugentos','Educados mas famintos','Muitos','Desmaiados']]},
  nl:{l:['Zwaartekracht','Lucht','Bewoners'],v:[['Laag','Onbeleefd','Scheef','Soms','Te veel'],['Plakkerig','Pittig','Ademend (denk ik)','Paars','Stinkend'],['Hongerig','Chagrijnig','Beleefd maar hongerig','Druk','Flauwgevallen']]},
  pl:{l:['Grawitacja','Powietrze','Tubylcy'],v:[['Niska','Niegrzeczna','Bokiem','Czasami','Za duża'],['Lepkie','Pikantne','Oddychalne (chyba)','Fioletowe','Śmierdzące'],['Głodni','Zrzędliwi','Uprzejmi, ale głodni','Tłumnie','Zemdleni']]},
  ru:{l:['Гравитация','Воздух','Местные'],v:[['Слабая','Грубая','Боком','Иногда','Слишком'],['Липкий','Острый','Дышать можно (наверно)','Фиолетовый','Вонючий'],['Голодные','Ворчливые','Вежливые, но голодные','Толпой','В обмороке']]},
};
const dimFacts=D=>{const T=DFACT[S.ui||GUESS]||DFACT.en;return T.l.map((l,i)=>[l,T.v[i][D.facts[i]]]);};
const dimLabel=()=>{const D=dimNow(),b=tr('th')[thIdx()];return D.st?D.name:D.name+' · '+b;};

/* ---------- drawing helpers ---------- */
let DC=null; // the dimension being painted
// a filled shape in flat toon colour: shadow tone underneath, the lit tone slid toward the upper-left light, optional ink
// sticker shading for everything in the world: warm light up-left, purple shadow down-right, a cool rim sliver on the far edge,
// and an ink line that is heavier on the shadow side. Shapes without an outline (far scenery) keep two quiet tones.
function dOut(p,dx,dy){const q=new Path2D();q.rect(-1e4,-1e4,2e4,2e4);q.addPath(p,new DOMMatrix().translate(dx,dy));return q;}
function dFill(b,p,col,o){o=o||{};const d=o.d??3,rule=o.rule||'nonzero',full=!!o.lw&&!o.flat&&rule==='nonzero',sh=o.sh||dMix(dMix(col,DC.P.sh,0.4),'#3a1670',0.22);b.save();
  if(o.lw){b.save();b.translate(o.lw*0.4,o.lw*0.55);b.fillStyle=o.ink||DC.P.ink;b.fill(p,rule);b.restore();}
  if(full){b.fillStyle=dMix(col,'#fff0a0',0.34);b.fill(p);b.clip(p);
    const dh=d*0.55;b.save();b.translate(dh,dh*0.6);b.fillStyle=col;b.fill(p);b.restore();
    b.fillStyle=sh;b.globalAlpha=0.3;b.fill(dOut(p,-d*1.75,-d),'evenodd');b.globalAlpha=0.55;b.fill(dOut(p,-d*1.3,-d*0.72),'evenodd');b.globalAlpha=1;b.fill(dOut(p,-d*0.85,-d*0.47),'evenodd');b.fillStyle='#fff6c8';b.globalAlpha=0.16;b.fill(dOut(p,d*1.5,d*0.95),'evenodd');b.globalAlpha=1;
    if(d>1.6&&!o.nt)dTexFill(b,-2e3,-2e3,6e3,6e3,d*0.16,d*0.12,0.34);
    const r=Math.max(0.7,d*0.28);b.globalAlpha=0.7;b.fillStyle=dMix(sh,'#c8f6ff',0.5);b.fill(dOut(p,-r,-r*0.6),'evenodd');b.globalAlpha=1;}
  else{b.fillStyle=sh;b.fill(p,rule);b.clip(p,rule);b.translate(-d,-d*0.55);b.fillStyle=col;b.fill(p,rule);}
  b.restore();
  if(o.lw){b.lineJoin='round';b.lineCap='round';b.lineWidth=o.lw*0.8;b.strokeStyle=o.ink||DC.P.ink;b.stroke(p);}}
// a cumulus bank: overlapping round lobes on a flat, softly curved base; purple shade underneath, warm light on the
// up-left of each lobe, faint creases between lobes and a few loose puffs trailing off the ends
// clouds come in six looks; each dimension picks its own (see 'clouds' below). all share the toon light: a lit top,
// a shaded underside, a soft dark lip and an ink-tinted edge
const CLOUD_STYLES=['cumulus','stratus','curl','puff','wisp','tower'];
function dCloudCols(c,P){return {sh:dMix(dMix(c,P.s0,0.35),'#3a1670',0.25),lt:dMix(c,'#fff0a0',0.32),edge:dMix(c,P.s0,0.55),hi:dMix(c,'#ffffff',0.55)};}
// a rim of light along the top of a shape
function dCloudRimLobes(b,L,col,w){b.strokeStyle=col;b.lineWidth=w;b.lineCap='round';for(let i=0;i<L.length;i++){const [lx,ly,r]=L[i],rr=r-w*0.7;let on=false;b.beginPath();for(let q=0;q<=40;q++){const a=Math.PI*(1.06+0.88*q/40),px=lx+Math.cos(a)*rr,py=ly+Math.sin(a)*rr;let free=true;for(let j=0;j<L.length;j++){if(j===i)continue;const [mx,my,mr]=L[j];if(Math.hypot(px-mx,py-my)<mr)free=false;}if(free){on?b.lineTo(px,py):b.moveTo(px,py);on=true;}else on=false;}b.stroke();}}
function dCloudRim(b,p,col,w,dy){b.save();b.clip(p);b.translate(0,dy);b.strokeStyle=col;b.lineWidth=w;b.stroke(p);b.restore();}
// one renderer for every heap of vapour: a lit crown, round lobes that each catch light and throw shade, a base that thins into the air
function dCloudBody(b,L,y,c,P,thin){const K=dCloudCols(c,P),x0=Math.min(...L.map(l=>l[0]-l[2])),x1=Math.max(...L.map(l=>l[0]+l[2])),top=Math.min(...L.map(l=>l[1]-l[2])),H2=y-top,p=new Path2D();for(const [lx,ly,r] of L){p.moveTo(lx+r,ly);p.arc(lx,ly,r,0,TAU);}
  {const Z=L.slice().sort((a,e)=>a[0]-e[0]);for(let i=0;i+1<Z.length;i++){const a=Z[i],e=Z[i+1];p.moveTo(a[0],Math.min(a[1],y));p.lineTo(e[0],Math.min(e[1],y));p.lineTo(e[0],y+1);p.lineTo(a[0],y+1);p.closePath();}}
  b.save();b.globalAlpha=thin?0.7:0.97;b.beginPath();b.rect(x0-20,top-20,x1-x0+40,H2+20);b.clip();
  b.strokeStyle=dA(K.edge,0.5);b.lineWidth=2.2;b.stroke(p);b.save();b.clip(p);let g=b.createLinearGradient(0,top,0,y);g.addColorStop(0,dMix(c,K.lt,0.6));g.addColorStop(0.45,c);g.addColorStop(1,K.sh);b.fillStyle=g;b.fillRect(x0,top,x1-x0,H2+1);
  L.slice().sort((a,e)=>a[1]-e[1]).forEach(([lx,ly,r])=>{let q=b.createRadialGradient(lx,ly,r*0.62,lx,ly,r*1.12);q.addColorStop(0,dA(K.sh,0));q.addColorStop(0.78,dA(K.sh,0.4));q.addColorStop(1,dA(K.sh,0));b.fillStyle=q;b.fillRect(lx-r*1.2,ly-r*1.2,r*2.4,r*2.4);
    q=b.createRadialGradient(lx-r*0.3,ly-r*0.36,0,lx-r*0.12,ly-r*0.14,r*0.98);q.addColorStop(0,dA(K.hi,0.95));q.addColorStop(0.5,dA(K.lt,0.75));q.addColorStop(1,dA(c,0));b.fillStyle=q;b.beginPath();b.arc(lx,ly,r,0,TAU);b.fill();});
  g=b.createLinearGradient(0,y-H2*0.5,0,y);g.addColorStop(0,dA(K.sh,0));g.addColorStop(1,dA(dMix(K.sh,P.s0,0.25),0.85));b.fillStyle=g;b.fillRect(x0,y-H2*0.5,x1-x0,H2*0.5+1);b.restore();
  dCloudRimLobes(b,L,dA(dMix(K.hi,'#fff6d0',0.4),0.75),Math.max(1.2,H2*0.035));b.restore();
  // the base frays into thin mist
  b.save();b.globalAlpha=(thin?0.25:0.4);const w2=(x1-x0)*0.5,mh=Math.min(H2*0.22,w2*0.24);b.translate((x0+x1)/2,y-1);b.scale(w2,mh);const m=b.createRadialGradient(0,0,0,0,0,1);m.addColorStop(0,K.sh);m.addColorStop(0.5,dA(K.sh,0.55));m.addColorStop(1,dA(K.sh,0));b.fillStyle=m;b.fillRect(-1,0,2,1);b.restore();}
function dCloudStyled(b,st,x,y,cw,ch,lobes,c,P,thin,R){const K=dCloudCols(c,P);
  if(st==='wisp'){b.save();b.lineJoin='round';const n=3+Math.floor(R()*3);for(let k=0;k<n;k++){const x0=x-cw*0.7+R()*cw*0.4,y0=y-ch*1.2+k*ch*0.55+R()*ch*0.3,len=cw*dR(R,0.8,1.5),wd=ch*dR(R,0.16,0.3),hook=dR(R,0.1,0.3)*(R()<0.5?-1:1),N=18,T=[],B=[];
      for(let q=0;q<=N;q++){const u=q/N,px=x0+len*u,py=y0+Math.sin(u*Math.PI)*-ch*0.25+u*u*hook*ch*2,w2=wd*Math.sin(Math.min(1,u*1.15)*Math.PI)*(1-u*0.3);T.push([px,py-w2]);B.push([px,py+w2*0.6]);}
      const p=new Path2D();T.forEach(q=>p.lineTo(...q));B.reverse().forEach(q=>p.lineTo(...q));p.closePath();b.globalAlpha=(thin?0.5:0.7)*(0.6+0.4*R());const g=b.createLinearGradient(x0,0,x0+len,0);g.addColorStop(0,dA(c,0));g.addColorStop(0.3,dA(K.lt,0.9));g.addColorStop(0.75,dA(c,0.8));g.addColorStop(1,dA(c,0));b.fillStyle=g;b.fill(p);b.save();b.clip(p);b.translate(0,-wd*0.55);b.globalAlpha*=0.7;b.fillStyle=g;b.fill(p);b.restore();}b.restore();return;}
  if(st==='stratus'){for(let j=0;j<2;j++){const w2=cw*(j?0.95:1.5),n=11+Math.floor(R()*5),y0=y-(j?ch*0.42:0),L=[];for(let k=0;k<n;k++){const u=(k+0.5)/n,r=ch*dR(R,0.26,0.44)*(0.35+0.75*Math.sin(u*Math.PI));L.push([x-w2/2+w2*u+(j?cw*0.12:0),y0-r*dR(R,0.5,0.95),r*1.25]);}dCloudBody(b,L,y0,j?dMix(c,K.lt,0.2):dMix(c,K.sh,0.2),P,thin);}return;}
  if(st==='puff'){const n=3+Math.floor(R()*3);for(let k=0;k<n;k++){const sx=x+(k-(n-1)/2)*cw*0.42+dR(R,-6,6),s2=dR(R,0.45,0.85),L=[],m=4;for(let q=0;q<m;q++){const u=(q+0.5)/m-0.5;L.push([sx+u*ch*2.4*s2,y-ch*0.4*s2-ch*dR(R,0,0.35)*s2*(1-Math.abs(u)*2),ch*s2*dR(R,0.5,0.72)*(1.15-Math.abs(u))]);}dCloudBody(b,L,y+dR(R,-0.4,0.3)*ch,c,P,thin);}return;}
  if(st==='tower'){const L=[],tiers=4,hg=ch*3;for(let k=0;k<tiers;k++){const u=k/(tiers-1),wk=cw*0.62*(1-u*0.5),n=4-k;for(let q=0;q<Math.max(2,n);q++){const v=(q+0.5)/Math.max(2,n)-0.5;L.push([x+v*wk+dR(R,-0.04,0.04)*cw,y-ch*0.5-hg*u*0.8,ch*dR(R,0.72,0.98)*(1-u*0.16)]);}}for(const sd of [-1,1])L.push([x+sd*cw*0.42,y-ch*0.3,ch*0.5]);dCloudBody(b,L,y,c,P,thin);return;}
  if(st==='curl'){const L=[[x-cw*0.36,y-ch*0.42,ch*0.62],[x-cw*0.14,y-ch*0.85,ch*0.92],[x+cw*0.12,y-ch*0.95,ch*1.02],[x+cw*0.36,y-ch*0.45,ch*0.68]];dCloudBody(b,L,y,c,P,thin);b.save();b.globalAlpha=thin?0.6:0.9;b.lineCap='round';for(const [lx,ly,r,d] of [[L[1][0],L[1][1],L[1][2]*0.58,1],[L[2][0],L[2][1],L[2][2]*0.6,-1],[L[3][0],L[3][1],L[3][2]*0.55,-1]]){b.beginPath();for(let q=0;q<=30;q++){const u=q/30,a=-2.4*d+u*TAU*1.05*d,rr=r*(1-u*0.72);b.lineTo(lx+Math.cos(a)*rr,ly+Math.sin(a)*rr);}b.strokeStyle=dA(K.sh,0.75);b.lineWidth=ch*0.1;b.stroke();b.save();b.translate(-ch*0.04,-ch*0.05);b.strokeStyle=dA(K.hi,0.8);b.lineWidth=ch*0.045;b.stroke();b.restore();}b.restore();return;}
  const L=lobes.slice();for(const sd of [-1,1])for(let q=0;q<2;q++){const r=ch*dR(R,0.28,0.5)*(1-q*0.3);L.push([x+sd*(cw/2+r*(0.4+q*1.1)),y-r*0.6,r]);}dCloudBody(b,L,y,c,P,thin);}
const dEll=(x,y,rx,ry,r=0)=>{const p=new Path2D();p.ellipse(x,y,Math.max(0.1,rx),Math.max(0.1,ry),r,0,TAU);return p;};
const dCirc=(x,y,r)=>dEll(x,y,r,r);
function dStroke(b,fn,col,lw,ink,ilw){b.lineCap='round';b.lineJoin='round';if(ink){b.beginPath();fn();b.strokeStyle=ink;b.lineWidth=lw+(ilw||2.4);b.stroke();}b.beginPath();fn();b.strokeStyle=col;b.lineWidth=lw;b.stroke();}
function dGlow(b,x,y,r,col,a){b.save();b.globalCompositeOperation='lighter';b.globalAlpha=a;b.drawImage(glowSpr(col),x-r,y-r,r*2,r*2);b.restore();}

/* ---------- words for the journey: planets, not floors and rooms (called once at the end of the script) ---------- */
function planetTexts(){Object.entries({tr:['GEZEGEN','Gezegen','Gezegen temizlendi!'],en:['PLANET','Planet','Planet cleared!'],de:['PLANET','Planet','Planet geräumt!'],es:['PLANETA','Planeta','¡Planeta despejado!'],
  fr:['PLANÈTE','Planète','Planète nettoyée !'],it:['PIANETA','Pianeta','Pianeta ripulito!'],pt:['PLANETA','Planeta','Planeta limpo!'],nl:['PLANEET','Planeet','Planeet schoon!'],pl:['PLANETA','Planeta','Planeta oczyszczona!'],ru:['ПЛАНЕТА','Планета','Планета зачищена!']})
  .forEach(([k,[U,w,cl]])=>{const d=I18N[k];if(!d)return;d.hud_room=U+' {0}';d.hud_boss=U+' {0} · BOSS';d.room_banner=U+' {0}';d.at=w+' {0}';d.at_boss=w+' {0} · BOSS';d.cleared=cl;d.up_title=w+' {0}: {1}';});}
