/* ================= MUSIC: a crooked little orchestra. Every kind of planet has its own tune, dance and band; so do the title screen, the
   doorkeeper who asks for a name, the bosses, the warden, the shop and the grave. All melodies and grooves are original to this game.
   The combo brings in more players, typed letters are notes of the chord that is sounding, wrath puts the band out of tune, frost turns it
   into a music box, death lets the record run down. The instruments themselves are in calgi.js. ================= */
const MUS=(()=>{
const {I,tone,noise,out,mtof,clamp01,lerp,rnd,pick}=AU;
/* ---------- a few drawn-out voices that other sounds in the game still borrow ---------- */
Object.assign(I,{
  strings(d,f,t,v,dur,o={}){for(const [det,pn] of [[-9,-0.7],[-3,0.25],[2,-0.25],[8,0.7]])tone(d,{t,f,w:'string',det,pan:pn,a:o.a||0.35,h:dur,d:o.r||0.7,v:v*0.24,lp:Math.min(6500,f*(o.br||4)*1.7),q:0.6,vib:5+Math.random(),vibd:f*0.005,lin:true});},
  toll(d,f,t,v,dur){for(const [r,k,dd] of [[0.5,0.7,4],[1,1,3],[1.19,0.45,2.2],[1.5,0.35,2],[2,0.4,1.6],[2.6,0.2,1],[4.1,0.1,0.6]])tone(d,{t,f:f*r,type:'sine',a:0.003,d:dd,v:v*k*0.5});noise(d,{t,bp:f*3,q:2,d:0.05,v:v*0.1});},
  horn(d,f,t,v,dur){for(const [det,p,k] of [[-3,-0.4,0.45],[4,0.4,0.4]])tone(d,{t,f,w:'horn',det,pan:p,a:0.14,h:dur*0.7,d:0.45,v:v*k,lp:f*2.5,lp2:f*7,q:0.9,vib:4.5,vibd:f*0.004,lin:true});},
  sub(d,f,t,v,dur){tone(d,{t,f,type:'sine',a:0.02,h:dur*0.7,d:0.4,v:v*0.6});tone(d,{t,f:f*2,w:'round',a:0.02,h:dur*0.6,d:0.45,v:v*0.5,lp:f*12,lp2:f*4});},
  dpluck(d,f,t,v,dur){tone(d,{t,f,w:'pluck',det:-4,pan:-0.35,a:0.002,d:1+dur,v:v*0.55,lp:Math.min(7000,f*10),lp2:f*1.6});tone(d,{t,f:f*2.003,type:'sine',a:0.002,d:0.5,v:v*0.22});},
  woodpluck(d,f,t,v){tone(d,{t,f,type:'triangle',a:0.001,d:0.35,v});noise(d,{t,bp:f*3,q:6,d:0.03,v:v*0.3});},
  anvil(d,f,t,v){for(const [r,k,dd] of [[1,1,1.2],[2.7,0.6,0.8],[5.2,0.35,0.4],[8.3,0.2,0.2]])tone(d,{t,f:f*r,type:'sine',a:0.001,d:dd,v:v*k*0.4});noise(d,{t,hp:3000,d:0.05,v:v*0.3});},
  riser(d,t,dur,v){noise(d,{t,bp:300,f2:5000,q:2,a:dur,d:0.05,v:v*0.5,lin:true});tone(d,{t,f:110,f2:880,gl:dur,type:'sawtooth',a:dur*0.9,d:0.1,v:v*0.12,lp:2500,lin:true});},
  hb(d,t,v){I.kick(d,t,v);I.kick(d,t+0.17,v*0.7);},
  distbass(d,f,t,v,dur){const A=AU.A,ws=A.createWaveShaper(),g=A.createGain();ws.curve=AU.driveCurve(0.25);g.gain.value=v*0.55;ws.connect(g);g.connect(d);tone(ws,{t,f,type:'sawtooth',a:0.01,h:dur*0.6,d:0.25,v:0.6,lp:f*5});tone(d,{t,f:f/2,type:'sine',a:0.01,h:dur*0.6,d:0.25,v:v*0.5});},
});
/* ---------- the pieces ----------
   root: midi note, st: steps in a bar, sw: [pair length in steps, share of the first half] (0.5 is straight)
   A, B: chords and tune of eight bars. A chord is semitones above the root + its kind; a tune is semitone:steps, _ is a rest
   bass: 0 root, 3 third, 5 fifth, 8 octave, l a slide into the next chord. comp: x the whole chord. arp: which note of the chord
   d: drums that always play, d1: what a combo of ten adds. vox: where the choir shouts at fifty. fx: [who, step, every n bars, on bar, chance, level] */
const KIND={m:[0,3,7],M:[0,4,7],x:[0,4,7,10],n:[0,3,7,10],j:[0,4,7,11],d:[0,3,6,9],a:[0,4,8],s:[0,3,7,9]};
const SONG={
  // the doorkeeper: a lullaby for somebody who should not be let in. grows with every letter of the name
  nick:{root:45,bpm:118,st:12,form:'AABA',key:'teeth',
    A:['0m 0m 1M 1M 7x 7x 0m 7x','7:4 12:4 11:4|12:4 7:8|8:4 13:4 12:4|13:4 8:8|11:4 14:4 13:4|14:4 11:4 7:4|12:2 11:2 10:2 9:2 8:2 7:2|5:4 2:4 -1:4'],
    B:['5m 5m 0m 0m 6d 6d 7x 7x','8:6 7:2 8:4|12:8 8:4|7:6 6:2 7:4|12:8 3:4|6:4 9:4 12:4|15:8 12:4|14:4 11:4 8:4|7:4 _:8'],
    lead:['mbox','calliope'],leadB:'clarinet',bass:{i:'tuba',p:'0...........',alt:'5...........',l:3,v:0.5},comp:{i:'pizz',p:'....x...x...',v:0.2,l:2},arp:{i:'toy',p:'0...1...2...',o:1,v:0.07},pad:'ooh',
    d:{brush:'....x...o...'},d1:{thud:'x...........',teeth:'....x...x.x.',slapper:''},fx:[['snore',0,4,2,0.8,0.22],['bones:12',10,4,3,0.7,0.2],['drop',8,4,1,0.5,0.2],['squeak',4,8,5,0.6,0.16],['slapper',0,8,7,0.8,0.3]]},
  // the title: a sneaking swing for a man with one tooth
  menu:{root:45,bpm:128,sw:[4,0.64],form:'AABAC',key:'vibes',
    A:['0m 0m 8x 7x 0m 5m 7x 0m','7:2 6:2 7:2 3:2 0:4 _:4|7:2 6:2 7:2 12:2 10:2 9:2 8:2 7:2|8:2 7:2 8:2 3:2 0:4 _:2 6:2|7:6 5:2 2:2 -1:4 _:2|7:2 6:2 7:2 3:2 0:4 _:4|5:2 8:2 12:2 13:2 12:4 8:2 5:2|7:2 8:2 7:2 5:2 3:2 2:2 -1:2 2:2|0:3 _:3 6:2 7:2 _:2 12:2 _:2'],
    B:['5m 5m 0m 0m 2x 7x 1M 7x','12:4 8:2 5:2 8:6 _:2|5:2 7:2 8:2 10:2 8:4 5:4|7:4 3:2 0:2 3:6 _:2|0:2 2:2 3:2 5:2 3:4 0:4|6:2 9:2 12:2 14:2 12:4 9:2 6:2|7:2 11:2 14:2 17:2 14:4 11:2 7:2|13:3 12:1 13:2 8:2 5:4 1:4|2:2 5:2 8:2 11:2 _:2 7:2 11:2 _:2'],
    lead:['clarinet','mute'],leadB:'calliope',dbl:'bones',bass:{i:'upright',p:'0...5...8...l...',alt:'0...3...5...l...',v:0.62},comp:{i:'accord',p:'..x...x...x..x..',v:0.1,l:1.4},pad:'section',
    d:{snap:'....x.......x...',ride:'x...x.x.x...x.x.',brush:'....o.......o...'},d1:{kick:'x.......x.......',rim:'..o...o...o....o'},vox:'....x.......x.x.',
    fx:[['cuica',14,8,3,0.7,0.24],['slapper',0,16,0,1,0.32],['bone:7',12,8,7,0.6,0.26],['burp',14,16,11,0.8,0.24],['cowbell',12,8,5,0.4,0.2],['squeak',6,16,6,0.7,0.16]]},
  // cave: the bone yard shuffles
  cave:{root:43,bpm:124,sw:[4,0.65],form:'AABAC',key:'bones',
    A:['0m 10M 8M 7x 0m 10M 8M 7x','0:2 3:2 6:1 5:1 3:2 0:2 _:2 -2:2 0:2|_:4 10:2 8:2 10:2 5:4 _:2|8:2 12:2 15:1 14:1 12:2 8:2 _:2 7:2 8:2|7:2 11:2 14:2 17:2 _:2 14:2 11:2 7:2|0:2 3:2 6:1 5:1 3:2 0:2 _:2 -2:2 0:2|_:4 14:2 13:2 14:2 10:4 _:2|8:2 7:2 8:2 12:2 8:2 7:2 5:2 3:2|2:2 3:2 2:2 -1:2 0:2 _:2 0:2 _:2'],
    B:['5m 5m 0m 0m 8x 8x 7x 7x','12:4 _:2 8:2 5:2 8:2 12:4|11:2 12:2 11:2 8:2 5:4 _:4|7:4 _:2 3:2 0:2 3:2 7:4|6:2 7:2 6:2 3:2 0:4 _:4|8:1 8:1 8:2 12:2 8:2 6:2 3:2 0:4|8:1 8:1 8:2 12:2 15:2 18:4 _:4|17:2 14:2 11:2 8:2 7:4 _:4|7:2 _:2 7:2 _:2 7:1 7:1 7:1 7:1 11:2 _:2'],
    lead:['bones','mute'],leadB:'clarinet',dbl:'bones',bass:{i:'upright',p:'0.0.5.5.8.8.5.l.',v:0.6},comp:{i:'surf',p:'....x.......x...',v:0.13,l:1.5},pad:'monk',
    d:{snap:'....x.......x...',brush:'x.o.x.o.x.o.x.o.',thud:'x.......x.......'},d1:{ride:'x...x.x.x...x.x.',rim:'....x..o....x...',tom:'..............x.'},vox:'x.....x.........',fx:[['drop',10,2,1,0.6,0.22],['slapper',12,8,7,1,0.32],['spoons',14,4,1,0.7,0.24],['chain',0,8,4,0.6,0.18]]},
  // moss: a barn dance in a bog
  moss:{root:43,bpm:112,sw:[2,0.57],form:'AABAC',key:'banjo',
    A:['0m 0m 5M 0m 0m 10M 7n 0m','0:2 3:2 5:1 6:1 5:2 3:2 0:2 _:4|0:2 3:2 5:1 6:1 5:2 10:4 7:4|9:2 9:1 10:1 9:2 5:2 0:2 5:2 9:4|7:2 5:1 3:1 5:2 3:2 0:4 _:4|12:3 12:1 10:2 7:2 10:2 7:2 5:2 3:2|10:3 10:1 9:2 5:2 2:2 5:2 10:4|7:2 10:2 14:2 10:2 7:2 5:2 3:2 2:2|0:3 3:1 0:2 -2:2 0:4 _:4'],
    B:['3M 3M 10M 10M 5M 5M 7x 7x','15:3 14:1 10:2 7:2 10:4 _:4|15:2 14:2 10:2 7:2 3:4 7:4|14:3 12:1 10:2 5:2 10:4 _:4|14:2 12:2 10:2 5:2 2:4 5:4|12:2 9:2 5:2 9:2 12:4 14:4|15:2 14:2 12:2 9:2 5:4 _:4|14:2 11:2 7:2 11:2 14:4 17:4|18:1 17:1 14:2 11:2 7:2 _:2 7:2 11:2 _:2'],
    lead:['accord','kazoo'],leadB:'flute',dbl:'banjo',bass:{i:'upright',p:'0.......5.......',v:0.6},comp:{i:'banjo',p:'....x..x....x.x.',v:0.13,l:1.2},arp:{i:'banjo',p:'0.21.20.1.20.12.',o:0,v:0.12},jaw:'x..x..x.x..x.xx.',pad:'section',
    d:{thud:'x.......x.......',clap:'....x.......x...',spoons:'..x...x...x...xx'},d1:{tamb:'o.x.o.x.o.x.o.x.',snare:'....o..o....o.oo'},vox:'........x...x...',fx:[['glug',6,2,1,0.7,0.24],['burp',14,8,3,0.8,0.24],['boing',12,8,7,0.7,0.2],['guiro',2,4,2,0.6,0.2]]},
  // crypt: the tango of the late departed
  crypt:{root:45,bpm:118,form:'AABAC',key:'harpsi',
    A:['0m 0m 7x 7x 7x 7x 0m 0m','_:2 7:2 8:2 7:2 6:2 7:2 3:4|_:2 3:2 5:2 3:2 2:2 3:2 0:4|_:2 2:2 5:2 8:2 11:2 8:2 5:2 2:2|8:6 7:2 7:4 _:4|_:2 8:2 11:2 14:2 12:2 11:2 8:4|_:2 5:2 8:2 11:2 8:2 5:2 2:4|3:3 2:1 0:4 7:3 6:1 7:4|12:3 _:1 7:3 _:1 0:4 _:4'],
    B:['5m 0m 7x 0m 5m 0m 1M 7x','12:6 8:2 5:2 8:2 12:4|10:2 8:2 7:8 _:4|11:6 8:2 5:2 8:2 11:4|8:2 7:2 3:8 _:4|17:4 15:2 13:2 12:4 8:4|15:4 14:2 12:2 7:4 3:4|13:2 12:2 13:2 8:2 5:2 8:2 1:4|2:2 5:2 8:2 11:2 14:4 _:4'],
    lead:['accord','section'],leadB:'saw',dbl:'pipe',bass:{i:'tuba',p:'0.....0.5...0.l.',v:0.5,l:2},comp:{i:'pizz',p:'x...x...x...x.x.',v:0.2,l:1},pad:'monk',
    d:{thud:'x.....x.x...x...',rim:'x..x..x.x...x.x.',chain:'............o...'},d1:{snare:'x...o...x...o.oo',castanet:''},vox:'x...............',fx:[['tubular:0',0,8,0,1,0.3],['bones:7',14,4,3,0.7,0.22],['slapper',12,8,6,0.8,0.3],['hoh',8,8,3,0.7,0.24]]},
  // sunken: a spy film shot in a bathtub
  sunken:{root:40,bpm:146,form:'AABAC',key:'vibes',
    A:['0m 0m 8M 8M 5m 5m 7x 7x','0:4 0:2 2:2 3:4 2:2 0:2|7:6 5:2 7:8|8:4 8:2 7:2 5:4 3:2 5:2|3:6 2:2 0:8|5:4 5:2 7:2 8:4 7:2 5:2|12:6 10:2 8:4 5:4|7:2 8:2 7:2 5:2 2:2 3:2 2:2 -1:2|-1:4 2:4 5:4 7:4'],
    B:['5m 0m 5m 0m 8M 3M 2x 7x','12:8 8:4 5:4|7:12 _:4|12:8 13:4 12:4|7:12 _:4|15:4 12:4 8:4 12:4|14:4 10:4 7:4 10:4|12:4 9:4 6:4 9:4|11:4 _:2 11:2 14:4 17:4'],
    lead:['surf','vibes'],leadB:'saw',dbl:'surf',bass:{i:'slap',p:'0.0.0.0.5.5.8.5.',v:0.5,l:1.6},comp:{i:'organ',p:'....x.....x.....',v:0.12,l:1.5},pad:'ooh',
    d:{kick:'x.......x.x.....',snare:'....o..o....o...',hat:'x.x.x.x.x.x.x.x.'},d1:{tom:'......x.......xx',ohat:'..............x.',tamb:'....x.......x...'},vox:'....x...........',fx:[['drop',2,2,0,0.6,0.22],['glug',12,4,2,0.8,0.28],['glug',14,4,2,0.8,0.24],['tri',8,8,7,0.6,0.2],['bongo',14,2,1,0.6,0.26]]},
  // ice: a polka to keep the toes from falling off
  ice:{root:47,bpm:132,form:'AABAC',key:'glock',
    A:['0m 7x 7x 0m 5m 0m 7x 0m','12:2 7:1 7:1 8:2 7:2 3:2 5:2 7:4|14:2 11:1 11:1 8:2 11:2 7:4 _:4|14:2 11:1 11:1 14:2 17:2 14:2 11:2 8:4|12:2 15:2 14:2 12:2 7:4 _:4|17:2 12:1 12:1 17:2 20:2 17:2 12:2 8:4|15:2 12:1 12:1 15:2 19:2 15:2 12:2 7:4|14:1 15:1 14:1 13:1 14:2 11:2 8:2 11:2 5:2 2:2|0:2 _:2 12:2 _:2 12:2 _:6'],
    B:['3M 3M 10M 10M 8M 8M 7x 7x','10:4 7:2 3:2 10:4 7:4|15:2 14:2 15:2 10:2 7:8|10:4 5:2 2:2 10:4 5:4|14:2 13:2 14:2 10:2 5:8|12:4 8:2 3:2 12:4 8:4|15:2 14:2 15:2 12:2 8:8|14:2 11:2 7:2 11:2 14:2 17:2 14:4|11:1 11:1 11:1 11:1 14:2 _:2 7:1 7:1 7:1 7:1 11:2 _:2'],
    lead:['mbox','whistle'],leadB:'flute',dbl:'glock',bass:{i:'tuba',p:'0...5...0...5...',v:0.5,l:2},comp:{i:'accord',p:'..x...x...x...x.',v:0.13,l:1},arp:{i:'glock',p:'2...1...2...3...',o:1,v:0.05},pad:'section',
    d:{sleigh:'x.x.x.x.x.x.x.x.',thud:'x.......x.......',brush:'....x.......x...'},d1:{snare:'..o...o...o...oo',wood:'x.......x..x....'},vox:'..x...x.........',fx:[['teeth',12,2,1,0.7,0.24],['teeth',13,2,1,0.7,0.2],['teeth',14,2,1,0.7,0.24],['teeth',15,2,1,0.7,0.2],['squeak',0,8,7,0.6,0.16]]},
  // library: a harpsichord that has been listening to the neighbours
  library:{root:50,bpm:92,sw:[2,0.6],form:'AABAC',key:'harpsi',
    A:['0m 5m 10M 3M 8M 2d 7x 0m','7:1 8:1 7:2 3:1 5:1 7:2 12:4 _:4|8:1 10:1 8:2 5:1 7:1 8:2 12:4 _:4|10:2 9:1 10:1 14:2 10:2 5:4 _:4|10:2 7:1 8:1 10:2 7:2 3:4 _:4|12:2 8:1 10:1 12:2 15:2 14:1 12:1 10:1 8:1 7:2 8:2|5:2 8:2 11:2 14:2 12:1 11:1 8:2 5:4|11:1 12:1 11:1 9:1 11:2 7:2 14:1 12:1 11:1 8:1 7:2 5:2|3:2 2:2 0:4 _:8'],
    B:['8j 8j 7n 7n 5n 5n 7x 7x','15:3 12:1 7:4 _:2 8:2 7:2 3:2|12:3 8:1 3:4 _:8|14:3 10:1 5:4 _:2 7:2 5:2 2:2|10:3 7:1 2:4 _:8|12:3 8:1 5:4 _:2 7:2 8:2 12:2|15:2 14:2 12:2 8:2 5:4 _:4|14:1 15:1 14:1 11:1 8:2 11:2 7:4 _:4|7:1 8:1 11:1 14:1 17:2 14:2 11:4 _:4'],
    lead:['harpsi','bassoon'],leadB:'section',dbl:'pizz',bass:{i:'upright',p:'0..0......0..5l.',v:0.66},comp:{i:'harpsi',p:'....x.......x...',v:0.13,l:2},arp:{i:'harpsi',p:'0.1.2.1.3.1.2.1.',o:0,v:0.08},pad:'section',
    d:{kick:'x..x......x.....',snap:'....x.......x...',hat:'x.xxx.x.x.xxx.x.'},d1:{snare:'....x..o....x...',ohat:'..............x.',scratch:'...............o'},vox:'x.......x.......',fx:[['key',2,4,1,0.7,0.2],['key',3,4,1,0.7,0.2],['key',5,4,1,0.7,0.2],['bell',8,4,1,0.7,0.14],['scratch',12,8,7,1,0.3],['tubular:0',0,8,4,0.5,0.2]]},
  // hell: polka, but the floor is on fire
  hell:{root:40,bpm:154,form:'AABAC',key:'brass',
    A:['0M 1M 0M 10m 0M 1M 0M 0M','0:2 0:2 1:2 4:2 5:2 4:2 1:4|1:2 1:2 4:2 5:2 8:2 5:2 4:4|7:2 7:2 8:2 7:2 5:2 4:2 1:2 4:2|10:4 8:4 5:4 1:4|0:2 0:2 1:2 4:2 5:2 4:2 1:4|13:2 12:2 13:2 8:2 5:4 8:4|12:2 11:2 12:2 7:2 4:2 5:2 7:4|1:4 -2:4 0:4 _:4'],
    B:['5m 0M 5m 0M 1M 10m 1M 0M','12:4 8:2 5:2 13:4 12:4|11:2 12:2 11:2 7:2 4:8|12:4 8:2 5:2 17:4 13:4|16:2 13:2 12:2 7:2 4:8|13:2 13:2 12:2 13:2 17:4 13:4|13:2 13:2 10:2 13:2 5:8|8:2 8:2 5:2 8:2 13:4 8:4|7:2 4:2 1:2 4:2 0:4 _:4'],
    lead:['brass','accord'],leadB:'bone',dbl:'clarinet',bass:{i:'tuba',p:'0...5...0...5.l.',v:0.5,l:2},comp:{i:'accord',p:'..x...x...x...x.',v:0.12,l:1},chug:'x.xxx.xxx.xxx.x.',pad:'monk',
    d:{kick:'x...x...x...x...',snare:'..o...o...o...o.',hat:'x.x.x.x.x.x.x.x.'},d1:{snare:'..x...x...x...xx',cowbell:'x...x...x...x...',crash:''},vox:'............x.x.',hey:'x.......x.......',fx:[['anvil',12,4,3,0.8,0.2],['hey',14,8,7,1,0.4],['slapper',0,8,4,0.6,0.26],['burp',10,8,5,0.6,0.26]]},
  // void: seven beats, because the eighth fell in
  void:{root:49,bpm:104,st:14,form:'AABAC',key:'ep',
    A:['0m 0m 1M 1M 0m 0m 8j 7x','7:6 8:4 7:4|3:10 _:4|8:6 12:4 13:4|8:10 _:4|12:6 14:4 15:4|19:8 15:6|15:4 12:4 7:6|11:4 8:4 5:2 2:4'],
    B:['6m 6m 0m 0m 3a 3a 7x 7x','13:4 9:2 6:4 9:4|18:10 _:4|15:4 12:2 7:4 3:4|7:10 _:4|11:4 7:2 3:4 7:4|15:10 _:4|14:4 11:2 8:4 5:4|11:2 8:2 5:2 2:4 _:4'],
    lead:['saw','ep'],leadB:'ooh',dbl:'mbox',bass:{i:'acid',p:'0.....0...5.l.',v:0.5,l:1.8},comp:{i:'ep',p:'x.....x...x...',v:0.13,l:3},arp:{i:'mbox',p:'0.2.1.3.2.4.1.',o:1,v:0.08},pad:'pad',
    d:{kick:'x.....x.......',snap:'....x.....x...',shaker:'x.x.x.x.x.x.x.'},d1:{snare:'....o.....x.o.',tick:'x.x.x.x.x.x.x.',tom:'............x.'},vox:'x.............',fx:[['cuica',12,4,3,0.7,0.2],['zap',8,8,5,0.6,0.16],['squeak',10,8,1,0.5,0.14],['hoh',0,8,6,0.6,0.2]]},
  // candy: too much sugar, and one chord that knows it
  candy:{root:48,bpm:152,form:'AABAC',key:'toy',
    A:['0M 9m 5M 7x 0M 9m 8M 7x','7:2 4:2 7:2 4:2 9:2 7:2 4:4|9:2 4:2 9:2 4:2 12:2 11:2 9:4|5:2 9:2 12:2 9:2 14:2 12:2 9:4|11:2 7:2 11:2 14:2 17:4 _:4|7:2 4:2 7:2 4:2 9:2 7:2 4:4|9:2 4:2 9:2 4:2 12:2 11:2 9:4|8:2 12:2 15:2 12:2 8:2 7:2 8:4|7:1 7:1 7:2 11:2 14:2 11:2 _:2 7:2 _:2'],
    B:['5M 5m 0M 9x 2x 2x 7x 7a','12:4 9:2 12:2 17:4 12:4|12:4 8:2 12:2 17:4 _:4|16:4 12:2 7:2 12:4 7:4|13:4 9:2 7:2 13:4 _:4|14:2 12:2 9:2 6:2 9:4 12:4|14:2 13:2 14:2 18:2 14:4 _:4|11:2 14:2 17:2 14:2 11:2 14:2 7:4|15:2 _:2 11:2 _:2 7:2 _:2 3:2 _:2'],
    lead:['toy','kazoo'],leadB:'calliope',dbl:'chip',bass:{i:'tuba',p:'0...5...0...5.l.',v:0.46,l:1.6},comp:{i:'organ',p:'..x...x...x...x.',v:0.13,l:0.9},pad:'ooh',
    d:{kick:'x.......x.......',snare:'....x.......x...',hat:'..x...x...x...x.'},d1:{tamb:'x.x.x.x.x.x.x.x.',clap:'....x.......x..x'},vox:'..x...x.........',fx:[['pop',14,2,1,0.8,0.26],['squeak',6,4,3,0.7,0.16],['boing',12,8,6,0.9,0.22],['tri',0,8,0,0.6,0.16],['bah:-5',8,8,6,0.8,0.24]]},
  // food: the kitchen, after hours, a smooth sort of poisoning
  food:{root:45,bpm:134,sw:[4,0.55],form:'AABAC',key:'marimba',
    A:['0n 0n 5n 5n 2d 7x 0n 7x','7:3 8:3 7:2 3:4 _:4|2:3 3:3 2:2 0:4 _:4|8:3 10:3 8:2 5:4 _:4|3:3 5:3 3:2 0:4 _:4|8:3 11:3 14:2 17:4 14:4|13:3 11:3 8:2 7:8|10:3 7:3 3:2 0:8|_:4 11:2 8:2 5:2 2:2 -1:4'],
    B:['5n 10x 3j 8j 2d 7x 0n 0n','12:4 8:3 5:5 _:4|14:4 10:3 8:5 _:4|14:3 10:3 7:2 3:4 7:4|12:3 7:3 3:2 0:4 _:4|11:3 8:3 5:2 2:4 5:4|8:3 5:3 2:2 -1:4 _:4|0:3 3:3 7:2 10:4 9:4|8:4 7:4 _:8'],
    lead:['mute','flute'],leadB:'clarinet',dbl:'marimba',bass:{i:'upright',p:'0.....5.8.....5.',v:0.6},comp:{i:'ep',p:'x..x..x...x..x..',v:0.12,l:1.6},pad:'section',
    d:{rim:'x..x..x...x..x..',shaker:'x.x.x.x.x.x.x.x.',kick:'x.....o.x.....o.'},d1:{bongo:'..x.xx....x.xx.x',guiro:'x.......x.......',spoons:'....x.......x...'},vox:'x..x............',fx:[['burp',12,8,3,0.9,0.26],['tri',10,4,2,0.6,0.16],['glug',2,4,1,0.7,0.24],['cuica',14,4,3,0.7,0.22],['anvil',0,8,7,0.5,0.1]]},
  // fair: the last performance, every evening
  fair:{root:48,bpm:150,form:'AABAC',key:'calliope',
    A:['0M 0M 7x 7x 7x 7x 0M 0M','12:2 11:1 12:1 11:2 10:2 9:2 8:2 7:4|4:2 3:2 4:2 7:2 12:4 _:4|14:2 13:1 14:1 13:2 12:2 11:2 9:2 7:4|5:2 4:2 5:2 8:2 11:4 _:4|11:2 12:2 13:2 14:2 17:4 14:4|11:2 10:2 11:2 14:2 7:4 _:4|16:2 15:2 16:2 12:2 7:2 8:2 9:2 11:2|12:3 _:1 7:3 _:1 12:4 _:4'],
    B:['9m 9m 4x 4x 2x 2x 7x 7x','9:4 12:2 9:2 4:4 9:4|12:2 11:2 9:2 12:2 16:8|14:4 11:2 8:2 4:4 8:4|11:2 12:2 14:2 8:2 4:8|6:4 9:2 12:2 14:4 12:4|9:2 8:2 9:2 6:2 2:8|7:2 8:2 9:2 10:2 11:2 12:2 13:2 14:2|17:4 14:4 11:4 _:4'],
    lead:['calliope','brass'],leadB:'bassoon',dbl:'bones',bass:{i:'tuba',p:'0...5...0...5...',v:0.54,l:2},comp:{i:'accord',p:'..x...x...x...x.',v:0.14,l:1},pad:'ooh',
    d:{thud:'x...x...x...x...',snare:'..o...o...o...oo'},d1:{crash:'x...............',snare:'..x...x...x.x.xx',wood:'x.x.x.x.x.x.x.x.'},vox:'..x...x...x...x.',hey:'x...............',fx:[['slapper',8,8,1,0.8,0.32],['boing',4,8,5,0.8,0.24],['bone:7',12,8,7,0.9,0.3],['squeak',14,4,3,0.7,0.18],['cowbell',12,4,1,0.6,0.2]]},
  // flesh: the planet has rhythm, mostly in its stomach
  flesh:{root:40,bpm:104,sw:[2,0.58],form:'AABAC',key:'clav',
    A:['0n 0n 5x 5x 0n 0n 8x 7x','0:2 _:1 3:1 5:1 6:1 5:1 3:1 0:2 _:6|10:1 _:1 10:1 12:1 _:4 7:2 5:2 3:2 _:2|9:2 _:1 5:1 9:1 10:1 9:1 5:1 3:2 _:6|0:1 _:1 3:1 5:1 _:4 9:2 8:2 5:2 _:2|0:2 _:1 3:1 5:1 6:1 5:1 3:1 0:2 _:6|10:1 _:1 10:1 12:1 _:2 15:2 14:1 12:1 10:2 7:2 _:2|8:2 12:2 14:1 15:1 14:2 12:2 8:2 6:4|7:1 _:1 7:1 _:1 11:2 _:2 14:2 11:2 7:2 _:2'],
    B:['5n 5n 0n 0n 5n 5n 8x 7x','12:3 10:1 8:2 5:2 _:8|15:3 12:1 8:2 5:2 _:4 3:2 5:2|10:3 7:1 3:2 0:2 _:8|12:3 10:1 7:2 3:2 _:4 6:2 7:2|12:3 10:1 8:2 5:2 _:8|17:2 15:2 12:2 8:2 10:4 12:4|14:2 12:2 8:2 6:2 8:4 _:4|11:1 _:1 11:1 _:1 14:2 _:2 17:4 _:4'],
    lead:['bassoon','brass'],leadB:'mute',dbl:'bone',bass:{i:'slap',p:'0..0..8.0.3.5.8l',v:0.6,l:1},comp:{i:'clav',p:'..xx.x..x.xx.x.x',v:0.17,l:0.8},pad:'monk',
    d:{heart:'x...............',kick:'........x.x.....',snare:'....x.......x...',hat:'x.xxx.xxx.xxx.xx'},d1:{cowbell:'x...x...x...x...',ohat:'......x.......x.',clap:'....x.......x...'},vox:'..x.....x.......',fx:[['burp',14,2,1,0.8,0.32],['glug',6,4,2,0.8,0.28],['cuica',12,4,3,0.8,0.24],['squeak',10,8,5,0.5,0.14]]},
  // toys: the tin army marches in a circle
  toys:{root:48,bpm:124,form:'AABAC',key:'toy',
    A:['0M 5M 0M 7x 0M 5M 7x 0M','7:3 7:1 4:2 7:2 12:4 7:4|9:3 9:1 5:2 9:2 12:4 9:4|7:2 8:2 7:2 4:2 0:2 4:2 7:4|5:2 4:2 2:2 5:2 11:4 _:4|12:3 12:1 7:2 12:2 16:4 12:4|12:3 12:1 9:2 12:2 17:4 12:4|11:2 12:2 11:2 9:2 7:2 5:2 2:2 3:2|0:4 7:2 6:2 0:4 _:4'],
    B:['9m 4x 9m 9m 2x 7x 2x 7x','12:4 9:4 4:4 9:4|11:3 11:1 8:2 11:2 4:8|16:4 12:4 9:4 12:4|11:2 12:2 11:2 9:2 4:8|14:3 14:1 12:2 9:2 6:4 9:4|11:3 11:1 9:2 7:2 2:4 _:4|12:2 14:2 12:2 9:2 6:2 9:2 12:4|14:2 _:2 11:2 _:2 8:2 _:2 7:2 _:2'],
    lead:['whistle','toy'],leadB:'bassoon',dbl:'kazoo',bass:{i:'tuba',p:'0...5...0...5...',v:0.5,l:1.6},comp:{i:'toy',p:'..x...x...x...x.',v:0.12,l:1},pad:'ooh',
    d:{snare:'x.ooo.o.x.ooo.oo',thud:'x...x...x...x...'},d1:{crash:'x...............',tamb:'....x.......x...',wood2:'..x...x...x...x.'},vox:'....x.......x...',fx:[['guiro',0,8,7,1,0.32],['guiro',4,8,7,1,0.32],['guiro',8,8,7,1,0.32],['boing',12,8,7,1,0.26],['squeak',14,4,1,0.8,0.18],['tick',6,2,0,0.7,0.2]]},
  // neon: nobody has slept here since it was built
  neon:{root:45,bpm:126,form:'AABAC',key:'chip',
    A:['0m 8M 3M 10M 0m 8M 3M 10M','12:3 12:3 10:2 7:4 _:4|12:3 12:3 10:2 8:4 _:4|14:3 15:3 14:2 10:4 7:4|14:3 12:3 10:2 5:4 _:4|19:3 17:3 15:2 12:4 _:4|15:3 17:3 15:2 12:4 8:4|10:3 7:3 10:2 15:4 14:4|14:3 10:3 8:2 10:2 _:2 14:2 _:2'],
    B:['5m 5m 0m 0m 8M 8M 7x 7x','8:3 12:3 17:2 15:4 12:4|13:3 12:3 8:2 5:4 _:4|7:3 12:3 15:2 14:4 12:4|10:3 7:3 3:2 0:4 _:4|8:3 12:3 15:2 20:4 15:4|19:3 15:3 12:2 8:4 _:4|14:3 17:3 14:2 11:4 8:4|7:2 8:2 11:2 14:2 17:2 _:2 17:2 _:2'],
    lead:['chip','synth'],leadB:'saw',dbl:'synth',bass:{i:'acid',p:'0.00.08.0.00.50l',v:0.5,l:0.9},comp:{i:'synth',p:'..x...x...x...x.',v:0.13,l:0.9},arp:{i:'chip',p:'0123212301232123',o:1,v:0.05},pad:'pad',
    d:{kick:'x...x...x...x...',clap:'....x.......x...',ohat:'..x...x...x...x.'},d1:{hat:'xoxxxoxxxoxxxoxx',snare:'...............o',cowbell:'...x..x....x..x.'},vox:'..x...........x.',fx:[['zap',14,4,3,0.9,0.2],['zap',15,4,3,0.7,0.16],['scratch',12,8,7,0.9,0.26],['hey',8,8,3,0.7,0.3]]},
  // gears: five to the bar; the sixth tooth is missing
  gears:{root:43,bpm:140,st:20,form:'AABAC',key:'bones',
    A:['0m 0m 8M 7x 0m 5m 7x 0m','0:2 3:2 7:2 3:2 6:2 3:2 7:4 _:4|0:2 3:2 7:2 3:2 10:2 8:2 7:4 _:4|8:2 12:2 15:2 12:2 14:2 12:2 8:4 _:4|7:2 11:2 14:2 11:2 13:2 11:2 7:4 _:4|12:2 11:2 12:2 7:2 3:2 7:2 12:4 15:4|17:2 15:2 17:2 12:2 8:2 12:2 17:4 _:4|14:2 13:2 14:2 11:2 8:2 11:2 5:4 2:4|0:2 _:2 0:2 _:2 7:2 _:2 0:4 _:4'],
    B:['5m 5m 0m 0m 1M 1M 7x 7x','12:6 8:6 5:8|8:2 7:2 8:2 12:2 5:4 _:8|12:6 7:6 3:8|7:2 6:2 7:2 12:2 0:4 _:8|13:6 8:6 5:8|8:2 7:2 8:2 13:2 17:4 _:8|14:4 11:4 8:4 5:4 2:4|7:2 7:2 11:2 11:2 14:2 14:2 17:4 _:4'],
    lead:['bassoon','bones'],leadB:'bone',dbl:'bones',bass:{i:'tuba',p:'0.....5.....0...5...',v:0.5,l:2},comp:{i:'pizz',p:'....x.....x...x...x.',v:0.2,l:1},pad:'pipe',
    d:{tick:'x...x...x...x...x...',tock:'..x...x...x...x...x.',thud:'x...........x.......'},d1:{anvil:'............o.......',snare:'......o.....x...o.oo',wood:'x.x...x.x...x...x...'},vox:'x...........x.......',fx:[['bell',16,4,3,0.8,0.24],['boing',12,8,7,1,0.26],['guiro',16,4,1,0.8,0.26],['cuica',18,8,5,0.6,0.2],['anvil',12,8,2,0.7,0.14]]},
  // yarn: grandmother knits, and does not say what
  yarn:{root:45,bpm:168,st:12,sw:[4,0.63],form:'AABAC',key:'pizz',
    A:['0s 0s 5n 5n 2d 7x 0s 7x','7:4 9:4 12:4|11:2 9:2 7:4 3:4|8:4 10:4 12:4|15:2 12:2 8:8|14:4 11:4 8:4|7:2 8:2 11:2 14:2 17:4|15:4 14:2 12:2 9:4|7:4 _:8'],
    B:['8j 8j 7n 7n 5s 5s 7x 7x','12:6 7:2 3:4|8:4 7:8|10:6 5:2 2:4|7:4 5:8|14:4 12:4 8:4|5:2 8:2 12:2 14:2 17:4|14:4 11:4 7:4|8:4 7:4 _:4'],
    lead:['clarinet','piano'],leadB:'section',dbl:'pizz',bass:{i:'upright',p:'0...........',alt:'5.......l...',v:0.6},comp:{i:'piano',p:'....x...x...',v:0.14,l:1.6},pad:'section',
    d:{brush:'....x...x...',ride:'x...x.x.x...'},d1:{rim:'....x...x.x.',thud:'x...........'},vox:'x...........',fx:[['tick',2,1,0,0.55,0.16],['tick',6,1,0,0.55,0.13],['tick',10,1,0,0.4,0.16],['snore',0,8,4,0.8,0.2],['saw:19',4,8,7,0.6,0.16]]},
  // paper: a rag for typewriter and piano
  paper:{root:48,bpm:98,form:'AABAC',key:'piano',
    A:['0M 9x 2x 7x 0M 5M 2x 7x','3:1 4:1 7:2 3:1 4:1 7:2 3:1 4:1 7:1 12:1 11:1 12:1 7:2|9:1 13:2 9:1 16:2 13:2 9:1 8:1 9:2 7:2 4:2|9:1 12:2 9:1 14:2 12:2 9:1 8:1 9:2 6:2 2:2|11:1 14:2 11:1 17:2 14:2 11:2 7:2 _:4|3:1 4:1 7:2 3:1 4:1 7:2 3:1 4:1 7:1 12:1 11:1 12:1 7:2|9:1 12:2 9:1 17:2 12:2 8:1 12:2 8:1 17:2 12:2|14:1 12:1 9:1 6:1 2:2 6:2 9:1 8:1 9:2 12:4|11:1 12:1 14:2 11:2 7:2 _:2 7:2 7:2 _:2'],
    B:['5M 5M 0M 0M 2x 2x 7x 7x','12:1 9:2 12:1 17:2 12:2 9:4 _:4|8:1 9:1 12:2 9:1 8:1 9:2 5:4 _:4|12:1 7:2 12:1 16:2 12:2 7:4 _:4|3:1 4:1 7:2 4:1 3:1 4:2 0:4 _:4|14:1 9:2 14:1 18:2 14:2 9:4 _:4|8:1 9:1 12:2 9:1 8:1 9:2 6:2 2:2 _:4|11:1 7:2 11:1 14:2 17:2 14:2 11:2 7:4|7:1 8:1 9:1 10:1 11:2 _:2 14:2 _:2 7:2 _:2'],
    lead:['piano','clarinet'],leadB:'mute',dbl:'banjo',bass:{i:'tuba',p:'0...5...0...5.l.',v:0.44,l:1.8},comp:{i:'piano',p:'..x...x...x...x.',v:0.16,l:1.2},pad:'ooh',
    d:{key:'x.x.x.xxx.x.x.xx',thud:'x...x...x...x...'},d1:{snare:'..o...o...o...o.',wood:'x..x..x...x..x..',hat:'..x...x...x...x.'},vox:'..x...x.........',fx:[['bell',14,4,3,1,0.26],['guiro',15,4,3,1,0.3],['spoons',12,4,1,0.7,0.24],['boing',12,16,15,1,0.24]]},
  // web: a tarantella. it is what the bite does to you
  web:{root:45,bpm:212,st:12,form:'AABAC',key:'mando',
    A:['0m 0m 7x 7x 7x 7x 0m 0m','12:2 11:2 12:2 7:2 8:2 7:2|3:2 5:2 3:2 0:4 _:2|11:2 10:2 11:2 8:2 7:2 5:2|2:2 3:2 5:2 7:4 _:2|14:2 13:2 14:2 11:2 8:2 11:2|17:2 14:2 11:2 8:4 7:2|15:2 14:2 12:2 11:2 12:2 8:2|7:2 3:2 2:2 0:4 _:2'],
    B:['5m 5m 0m 0m 7x 7x 0m 0m','17:4 17:2 15:2 13:2 12:2|12:2 8:2 12:2 5:6|15:4 15:2 14:2 12:2 10:2|7:2 3:2 7:2 0:6|14:4 14:2 12:2 11:2 8:2|11:2 8:2 5:2 2:2 5:2 8:2|7:2 8:2 7:2 3:2 2:2 3:2|0:6 _:6'],
    lead:['mando','accord'],leadB:'clarinet',dbl:'flute',bass:{i:'upright',p:'0.....5.....',v:0.6},comp:{i:'mando',p:'..x.x...x.x.',v:0.12,l:1},pad:'monk',
    d:{tamb:'x.o.x.x.o.x.',thud:'x.....x.....'},d1:{clap:'......x.....',snare:'....o.....oo',rim:'x..x..x..x..'},vox:'x.....x.....',hey:'......x.....',fx:[['bones:7',10,2,1,0.6,0.2],['bones:12',11,2,1,0.6,0.2],['squeak',6,8,7,0.7,0.16],['slapper',0,8,3,0.7,0.28],['hey',6,8,7,1,0.36]]},
  // soap: a barbershop quartet that has fallen into the bath
  soap:{root:43,bpm:70,st:12,form:'AABAC',key:'marimba',
    A:['0M 9m 5M 7x 0M 9m 5s 7x','7:2 4:1 7:3 12:5 _:1|9:2 4:1 9:3 12:5 _:1|9:2 5:1 9:3 14:2 12:1 9:3|11:3 7:3 5:5 _:1|16:2 14:1 12:3 7:5 _:1|12:2 11:1 9:3 4:5 _:1|8:2 9:1 8:3 5:3 2:3|7:3 11:3 14:2 _:1 7:3'],
    B:['5M 5m 0M 9x 2x 2x 7x 7a','12:3 9:2 5:1 9:3 12:3|12:3 8:2 5:1 8:3 12:3|12:3 7:2 4:1 7:3 12:3|13:3 9:2 7:1 13:5 _:1|14:2 12:1 9:3 6:3 9:3|12:2 11:1 9:3 14:5 _:1|11:2 9:1 7:3 11:3 14:3|15:3 _:3 11:3 _:3'],
    lead:['whistle','ooh'],leadB:'vibes',dbl:'vibes',bass:{i:'dum',p:'0..0.05..5.l',v:0.56,l:1.6},comp:{i:'bah',p:'...x.....x..',v:0.17,l:1.4},arp:{i:'marimba',p:'012210012210',o:0,v:0.1},pad:'ooh',
    d:{snap:'...x.....x..',ride:'x.xx.xx.xx.x'},d1:{kick:'x....xx.....',snare:'...o.....o.o',brush:'x..x..x..x..'},vox:'x.....x.....',fx:[['squeak',10,2,1,0.8,0.2],['pop',5,2,0,0.7,0.26],['pop',8,2,0,0.6,0.22],['glug',9,4,3,0.8,0.28],['glug',10,4,3,0.8,0.24],['glug',11,4,3,0.8,0.2]]},
  // screens: a quiz nobody applied for
  screens:{root:45,bpm:134,form:'AABAC',key:'organ',
    A:['0x 0x 3x 3x 5x 5x 8x 7x','0:1 _:1 3:1 _:1 4:2 7:2 _:2 9:2 7:2 _:2|10:2 9:2 7:2 4:2 0:4 _:4|3:1 _:1 6:1 _:1 7:2 10:2 _:2 12:2 10:2 _:2|13:2 12:2 10:2 7:2 3:4 _:4|12:3 9:3 5:2 9:3 12:3 15:2|14:2 12:2 9:2 5:2 8:4 _:4|8:2 12:2 15:2 18:2 15:2 12:2 8:4|7:1 7:1 _:2 11:1 11:1 _:2 14:1 14:1 _:2 17:2 _:2'],
    B:['5x 5x 0x 0x 2x 2x 7x 7x','17:2 15:2 12:2 9:2 5:4 _:4|9:1 10:1 9:2 5:2 3:2 5:4 _:4|16:2 13:2 10:2 7:2 4:4 _:4|3:1 4:1 7:2 4:2 3:2 0:4 _:4|14:2 12:2 9:2 6:2 2:4 _:4|8:1 9:1 12:2 9:2 6:2 9:4 _:4|11:2 14:2 17:2 14:2 11:2 14:2 17:4|18:1 17:1 14:2 _:4 18:1 17:1 14:2 _:4'],
    lead:['organ','chip'],leadB:'brass',dbl:'brass',bass:{i:'slap',p:'0..0..0.8..5..8l',v:0.54,l:1},comp:{i:'brass',p:'......x.......x.',v:0.13,l:1},pad:'ooh',
    d:{kick:'x.x.......x..x..',snare:'....x..o.o..x..o',hat:'x.x.x.x.x.x.x.x.'},d1:{ohat:'..x.......x.....',bongo:'...x..x....x..x.',clap:'....x.......x...'},vox:'......x.......x.',fx:[['bell',12,4,1,0.8,0.24],['bell',14,4,1,0.8,0.24],['scratch',12,4,3,0.8,0.3],['zap',0,8,4,0.8,0.18],['burp',8,8,5,0.8,0.26],['bone:1',12,8,7,0.9,0.3]]},
  // clinic: a waltz for a waiting room. your number was called yesterday
  clinic:{root:46,bpm:138,st:12,form:'AABAC',key:'glock',
    A:['0m 0m 7x 7x 1M 1M 7x 0m','12:4 7:2 8:2 7:4|3:8 _:4|11:4 7:2 8:2 7:4|2:8 _:4|13:4 8:2 10:2 8:4|5:4 8:4 13:4|11:2 10:2 8:2 7:2 5:2 2:2|0:4 _:2 12:2 _:4'],
    B:['5m 5m 0m 0m 8M 8M 7x 7x','8:4 12:4 17:4|15:6 12:2 8:4|7:4 12:4 15:4|14:6 12:2 7:4|8:4 12:4 15:4|20:4 19:4 15:4|14:4 11:4 8:4|7:2 _:2 7:2 _:2 11:4'],
    lead:['vibes','flute'],leadB:'section',dbl:'glock',bass:{i:'upright',p:'0...........',alt:'5...........',v:0.6,l:3},comp:{i:'pizz',p:'....x...x...',v:0.2,l:1.6},arp:{i:'glock',p:'0...2...1...',o:1,v:0.05},pad:'ooh',
    d:{brush:'....x...x...',tick:'x.....x.....'},d1:{rim:'....x...x.o.',thud:'x...........'},vox:'x...........',fx:[['drop',10,2,1,0.7,0.2],['teeth',8,8,5,0.6,0.2],['glug',4,8,3,0.7,0.24],['bell',0,8,0,0.6,0.12],['squeak',6,8,6,0.6,0.14]]},
  // casino: a big band that has not been paid; neither have you
  casino:{root:44,bpm:148,sw:[4,0.62],form:'AABAC',key:'piano',
    A:['0n 0n 5x 5x 0n 8x 7x 0n','7:1 _:1 7:1 10:1 12:4 _:2 10:2 7:4|3:2 5:2 6:2 7:2 3:4 _:4|9:1 _:1 9:1 12:1 15:4 _:2 12:2 9:4|5:2 6:2 7:2 9:2 5:4 _:4|7:1 _:1 7:1 10:1 12:4 15:4 12:4|12:2 14:2 15:2 12:2 8:4 6:4|7:2 11:2 14:2 17:2 14:2 11:2 8:2 7:2|0:2 _:2 12:1 12:1 _:2 0:4 _:4'],
    B:['8j 8j 3j 3j 5x 5x 7x 7x','12:3 15:3 12:2 19:4 15:4|20:3 19:3 15:2 12:8|10:3 14:3 10:2 19:4 14:4|15:3 14:3 10:2 7:8|9:3 12:3 15:2 17:4 15:4|14:3 12:3 9:2 5:8|7:2 8:2 11:2 14:2 17:4 14:4|19:1 19:1 19:1 _:1 17:2 14:2 11:4 _:4'],
    lead:['mute','brass'],leadB:'clarinet',dbl:'vibes',bass:{i:'upright',p:'0...5...8...l...',alt:'0...3...5...l...',v:0.62},comp:{i:'piano',p:'...x..x....x..x.',v:0.13,l:1.2},pad:'section',
    d:{ride:'x...x.x.x...x.x.',snap:'....x.......x...',kick:'x.......x.......'},d1:{snare:'..o..o..x..o..x.',ohat:'....x.......x...',cowbell:'x...............'},vox:'......x.......x.',hey:'x...............',fx:[['bell',12,4,3,0.8,0.18],['bell',14,4,3,0.7,0.16],['tri',8,8,1,0.6,0.16],['spoons',14,4,1,0.6,0.22],['slapper',0,16,0,0.9,0.28],['cuica',12,8,5,0.6,0.2]]},
  // desert: high noon, low blood sugar
  desert:{root:40,bpm:112,form:'AABAC',key:'surf',
    A:['0m 0m 3M 10M 8M 8M 7x 0m','0:1 7:1 12:6 10:2 7:2 _:4|0:1 7:1 12:4 14:2 15:4 14:4|10:3 7:1 3:4 _:4 5:2 7:2|10:3 5:1 2:4 _:8|8:1 12:1 15:6 14:2 12:2 _:4|20:4 19:2 15:2 12:8|14:2 12:1 11:1 8:2 7:2 5:2 2:2 4:4|0:6 _:2 0:1 _:1 0:1 _:1 7:2 _:2'],
    B:['8M 8M 3M 3M 10M 10M 7x 7x','12:4 15:4 20:8|19:4 15:4 12:8|10:4 15:4 19:8|17:4 15:4 10:8|14:4 17:4 22:8|20:4 17:4 14:8|19:2 17:2 14:2 11:2 8:4 7:4|11:1 11:1 11:2 14:1 14:1 14:2 17:4 _:4'],
    lead:['whistle','surf'],leadB:'section',dbl:'surf',bass:{i:'upright',p:'0..00...5..55...',v:0.6},comp:{i:'banjo',p:'..xx..x...xx..x.',v:0.12,l:1.2},jaw:'x.....x.x.....xx',pad:'monk',
    d:{thud:'x.......x.......',rim:'..xx..x...xx..x.',shaker:'x.x.x.x.x.x.x.x.'},d1:{snare:'....x..o....x.oo',castanet:'..x...xx..x...xx',tamb:'....x.......x...'},vox:'x...........x...',hey:'........x.......',fx:[['tubular:0',0,8,0,0.8,0.24],['boing',8,8,3,0.8,0.22],['chain',12,4,2,0.6,0.16],['bones:7',14,4,1,0.6,0.2],['anvil',4,8,5,0.6,0.12]]},
  // harvest: the band is stuffed with straw. so was the last one
  harvest:{root:42,bpm:138,sw:[2,0.55],form:'AABAC',key:'accord',
    A:['0m 0m 7x 0m 5m 0m 7x 0m','0:1 2:1 3:2 7:2 3:2 8:2 7:2 3:4|0:1 2:1 3:2 7:2 12:2 10:2 7:2 3:4|2:1 3:1 5:2 8:2 5:2 11:2 8:2 5:4|3:2 2:2 0:2 -1:2 0:4 _:4|5:1 7:1 8:2 12:2 8:2 13:2 12:2 8:4|7:1 8:1 7:2 3:2 7:2 12:4 7:4|8:2 7:2 5:2 2:2 -1:2 2:2 5:4|3:1 2:1 0:2 7:2 _:2 0:2 _:6'],
    B:['3M 3M 8M 8M 10M 10M 7x 7x','15:2 10:2 7:2 10:2 15:4 14:4|12:2 10:2 7:2 3:2 7:8|15:2 12:2 8:2 12:2 20:4 15:4|14:2 12:2 8:2 3:2 8:8|14:2 10:2 5:2 10:2 17:4 14:4|15:2 14:2 10:2 5:2 10:8|11:2 8:2 7:2 5:2 11:2 14:2 11:4|7:1 7:1 _:2 11:1 11:1 _:2 14:2 _:2 17:2 _:2'],
    lead:['accord','bassoon'],leadB:'calliope',dbl:'banjo',bass:{i:'tuba',p:'0...5...0...5.l.',v:0.5,l:1.8},comp:{i:'banjo',p:'..x...x...x.x.x.',v:0.14,l:1},arp:{i:'banjo',p:'0.21.20.1.20.12.',o:0,v:0.1},pad:'monk',
    d:{thud:'x.......x.......',spoons:'..x...x...x...xx',brush:'....x.......x...'},d1:{snare:'..o...o...o..ooo',clap:'....x.......x...',tamb:'x.o.x.o.x.o.x.o.'},vox:'....x.......x...',hey:'x...............',fx:[['cuica',14,8,3,0.7,0.2],['guiro',4,4,2,0.7,0.2],['boing',12,8,7,0.7,0.2],['bone:7',8,8,5,0.7,0.24],['bah:-5',0,8,4,0.5,0.2]]},
  // junk: percussion found on site
  junk:{root:41,bpm:116,sw:[2,0.6],form:'AABAC',key:'clav',
    A:['0n 0n 3M 5x 0n 0n 8x 7x','0:2 _:1 0:1 3:2 _:2 5:1 6:1 5:1 3:1 0:4|_:4 10:2 _:1 10:1 7:2 5:2 3:4|3:2 _:1 3:1 7:2 _:2 10:1 12:1 10:1 7:1 3:4|9:2 _:2 5:2 _:2 9:1 10:1 9:1 5:1 3:4|0:2 _:1 0:1 3:2 _:2 5:1 6:1 5:1 3:1 0:4|_:4 15:2 _:1 15:1 12:2 10:2 7:4|8:2 _:1 8:1 12:2 14:2 12:2 8:2 6:4|7:2 _:2 7:1 7:1 _:2 11:2 _:2 2:2 _:2'],
    B:['5n 5n 0n 0n 5n 5n 7x 7x','8:4 12:2 8:2 5:8|15:2 12:2 8:2 5:2 3:8|7:4 10:2 7:2 3:8|12:2 10:2 7:2 3:2 0:8|8:4 12:2 8:2 17:4 15:4|15:2 12:2 8:2 12:2 5:8|11:2 14:2 11:2 8:2 7:4 5:4|2:1 2:1 5:2 8:1 8:1 11:2 14:4 _:4'],
    lead:['bone','bassoon'],leadB:'brass',dbl:'bones',bass:{i:'tuba',p:'0..0..8...0.5.l.',v:0.52,l:1.4},comp:{i:'clav',p:'..x..x.x..x..x.x',v:0.15,l:0.8},pad:'monk',
    d:{kick:'x.....x.x.......',anvil:'....o.......o...',wood:'x.xx..x.x.xx..x.'},d1:{snare:'....x..o....x.oo',chain:'..o...o...o...o.',cowbell:'x..x..x...x..x..'},vox:'..............xx',hey:'x.......x.......',fx:[['chain',8,4,3,0.7,0.2],['anvil',14,4,1,0.7,0.14],['burp',12,8,3,0.8,0.24],['squeak',6,4,2,0.7,0.16],['spoons',10,4,1,0.7,0.22],['glug',2,8,6,0.7,0.24]]},
  // concert: the encore. it has been the encore for nine years
  concert:{root:40,bpm:160,form:'AABAC',key:'saw',
    A:['0m 0m 3M 10M 0m 0m 8M 7x','0:2 0:2 12:2 0:2 10:2 0:2 7:4|0:2 0:2 12:2 0:2 15:2 14:2 10:4|3:2 3:2 15:2 3:2 14:2 3:2 10:4|10:2 10:2 14:2 10:2 17:4 14:4|0:2 0:2 12:2 0:2 10:2 0:2 7:4|19:2 17:2 15:2 14:2 12:4 7:4|20:2 19:2 15:2 12:2 8:4 12:4|11:1 11:1 11:2 14:1 14:1 14:2 17:2 14:2 11:4'],
    B:['8M 8M 10M 10M 0m 0m 7x 7x','15:6 12:2 8:4 12:4|20:4 19:4 15:8|17:6 14:2 10:4 14:4|22:4 20:4 17:8|19:6 15:2 12:4 15:4|24:4 22:4 19:8|14:4 17:4 11:4 14:4|7:2 8:2 11:2 14:2 17:2 14:2 11:2 _:2'],
    lead:['saw','brass'],leadB:'surf',dbl:'synth',bass:{i:'slap',p:'0.000.000.000.5l',v:0.52,l:1},comp:{i:'organ',p:'x..x..x.x..x..x.',v:0.12,l:1.2},chug:'x.xxx.xxx.xxx.xx',pad:'section',
    d:{kick:'x..x..x.x..x....',snare:'....x.......x...',hat:'x.x.x.x.x.x.x.x.'},d1:{ohat:'..x...x...x...x.',tom:'.............xxx',clap:'....x.......x...'},vox:'x.......x.......',hey:'....x.......x...',fx:[['hey',8,4,3,0.8,0.32],['scratch',12,8,7,0.9,0.24],['zap',14,8,5,0.6,0.14],['slapper',0,8,0,0.7,0.26],['cowbell',4,4,2,0.5,0.18]]},
  // something with a health bar
  boss:{root:40,bpm:164,form:'AAB',key:'brass',
    A:['0m 0m 3M 7x 0m 0m 1M 7x','0:6 3:2 2:2 0:2 -1:4|0:6 6:2 5:2 3:2 2:4|3:6 7:2 6:2 3:2 2:4|2:4 5:4 8:4 11:4|12:6 11:2 12:2 8:2 7:4|3:2 2:2 3:2 6:2 7:8|13:4 12:2 13:2 8:4 5:4|7:2 8:2 11:2 14:2 17:4 _:4'],
    B:['1M 0m 1M 0m 6d 6d 7x 7x','13:2 12:2 13:2 17:2 13:4 8:4|12:2 11:2 12:2 7:2 3:8|13:2 12:2 13:2 17:2 20:4 17:4|19:2 18:2 19:2 15:2 12:8|18:4 15:4 12:4 9:4|18:2 17:2 15:2 12:2 9:4 6:4|14:4 17:4 14:4 11:4|7:2 7:2 8:2 8:2 11:2 11:2 14:4'],
    lead:['bone','brass'],leadB:'clarinet',dbl:'section',bass:{i:'tuba',p:'0...0...5...0.l.',v:0.5,l:2},comp:{i:'accord',p:'..x...x...x...x.',v:0.12,l:1},chug:'xxx.xx.xxxx.xxx.',pad:'monk',
    d:{taiko:'x.....x.x.......',kick:'x...x...x...x...',snare:'..o.x.o...o.x.oo',tamb:'x.x.x.x.x.x.x.x.'},d1:{crash:'x...............',cowbell:'x...x...x...x...'},vox:'x...............',hey:'....x.......x...',fx:[['tubular:0',0,4,0,1,0.3],['hoh',8,4,1,0.9,0.36],['anvil',12,4,3,0.8,0.2],['slapper',14,8,7,1,0.32]]},
  // the warden whistles while he works
  warden:{root:38,bpm:100,sw:[4,0.62],form:'AB',key:'bones',
    A:['0m 0m 8x 7x 0m 0m 8x 7x','7:4 8:2 7:2 3:4 _:4|2:4 3:2 2:2 -1:4 _:4|0:2 3:2 8:4 6:4 3:4|7:8 _:8|12:4 13:2 12:2 7:4 _:4|8:4 7:2 6:2 3:4 _:4|3:2 6:2 12:4 8:4 6:4|5:4 2:4 -1:4 _:4'],
    B:['1M 1M 0m 0m 6d 6d 7x 7x','13:4 12:2 13:2 8:4 _:4|5:4 8:2 5:2 1:4 _:4|12:4 11:2 12:2 7:4 _:4|3:4 7:2 3:2 0:4 _:4|12:4 9:4 6:4 3:4|6:4 9:4 12:4 15:4|14:8 11:8|7:4 _:12'],
    lead:['whistle','whistle'],leadB:'whistle',dbl:'bassoon',bass:{i:'tuba',p:'0.......5.....l.',v:0.62,l:3},comp:{i:'pizz',p:'....x.......x...',v:0.22,l:1},pad:'monk',
    d:{taiko:'x.......x.......',chain:'....x.......x...',anvil:'............o...'},d1:{snare:'....o..o....o.oo',tom:'......x.......x.'},vox:'',hey:'',fx:[['hoh',8,1,0,1,0.34],['tubular:0',0,4,0,1,0.34],['slapper',14,4,3,0.8,0.28]]},
  // the shop: something for the lift down
  shop:{root:48,bpm:104,sw:[4,0.62],form:'A',key:'vibes',
    A:['0j 9n 2n 7x 0j 9n 5s 7x','11:3 7:3 4:2 7:8|12:3 7:3 4:2 9:8|14:3 12:3 9:2 5:8|11:3 8:3 5:2 7:6 _:2|11:3 7:3 4:2 16:8|12:3 9:3 7:2 4:8|14:3 12:3 8:2 5:8|11:4 8:4 7:4 _:4'],
    lead:['vibes','vibes'],bass:{i:'upright',p:'0.......5.....l.',v:0.55},comp:{i:'ep',p:'x.....x.........',v:0.12,l:4},d:{brush:'....x.......x...',ride:'x...x.x.x...x.x.',snap:'....o.......o...'},fx:[['squeak',14,4,3,0.7,0.14],['burp',12,8,7,0.8,0.22]]},
  // afterwards
  over:{root:45,bpm:92,st:12,form:'A',key:'mbox',
    A:['0m 0m 5m 5m 7x 7x 0m 0m','7:4 6:4 7:4|3:8 _:4|8:4 7:4 8:4|5:8 _:4|11:4 8:4 5:4|2:4 5:4 8:4|7:4 3:4 2:4|0:8 _:4'],
    lead:['mbox','saw'],bass:{i:'tuba',p:'0...........',v:0.36,l:4},comp:{i:'pizz',p:'....x...x...',v:0.13,l:1},d:{},fx:[['snore',0,4,2,0.9,0.22],['drop',8,4,1,0.6,0.16],['bones:12',10,4,3,0.7,0.14]]},
};
// read once: chords as notes, tunes as [step, note, length], patterns as arrays
function parse(F){const st=F.st=F.st||16;F.sw=F.sw||[4,0.5];for(const k of ['A','B']){if(!F[k])continue;const [ch,me]=F[k];F[k]={ch:ch.split(' ').map(s=>{const r=parseInt(s,10),K=KIND[s.slice(-1)];return {r:r>6?r-12:r,n:K.map(i=>(i+r)%12).sort((a,b)=>a-b),k:K.map(i=>i+r)};}),
    me:me.split('|').map(b=>{let s=0;const L={};for(const q of b.split(' ')){const [n,l]=q.split(':');if(n!=='_')L[s]=[+n,+l];s+=+l;}if(s!==st)console.warn('bar',b,s);return L;})};}
  const P=s=>s?[...s]:null,dr=o=>Object.entries(o||{}).filter(([,p])=>p).map(([n,p])=>[n,[...p]]);if(F.bass){F.bass.P=P(F.bass.p);F.bass.Q=P(F.bass.alt)||F.bass.P;}for(const k of ['comp','arp'])if(F[k])F[k].P=P(F[k].p);for(const k of ['jaw','chug','vox','hey'])F[k]=P(F[k]);
  F.D=dr(F.d);F.D1=dr(F.d1);F.fx=(F.fx||[]).map(([w,...a])=>{const [n,m]=w.split(':');return [n,m==null?null:+m,...a];});return F;}
for(const k in SONG){parse(SONG[k]);SONG[k].id=k;}
/* ---------- the recordings: made a few milliseconds at a time, the piece that is wanted first ---------- */
const BUF={},WAIT=new Map();let work=null,job='',bt=0;
const have=(n,m)=>BUF[n+CALGI.zone(n,m)];
function ask(n,m,pr){if(!CALGI.I[n])return true;const z=CALGI.zone(n,m),k=n+z;if(BUF[k])return true;const o=WAIT.get(k);if(!o||o[2]>pr)WAIT.set(k,[n,z,pr]);if(!bt)bt=setTimeout(bake,0);return false;}
function bake(){bt=0;const A=AU.A;if(!A)return;const end=performance.now()+(mode==='play'?(PERF.q?0.8:1.6):5);
  while(performance.now()<end){if(!work){let b=null,bk='';for(const [k,v] of WAIT)if(!b||v[2]<b[2]){b=v;bk=k;}if(!b)return;WAIT.delete(bk);if(BUF[bk])continue;job=bk;work=CALGI.render(b[0],b[1]);}
    const r=work.next();if(r.done){const f=r.value,a=A.createBuffer(1,f.length,CALGI.SR);a.copyToChannel(f,0);BUF[job]=a;work=null;break;}}
  bt=setTimeout(bake,mode==='play'?(PERF.q?22:14):4);}
// every note a piece can reach, so that nothing has to be made while it is wanted
function parts(F){if(F.need)return F.need;const N=new Map(),add=(n,m)=>{if(CALGI.I[n])N.set(n+CALGI.zone(n,m),[n,m]);},H=[...(F.lead||[]),F.leadB].filter(Boolean);
  for(const S of [F.A,F.B]){if(!S)continue;S.me.forEach(b=>{for(const s in b)for(const n of (S===F.B&&F.leadB?[F.leadB]:F.lead))add(n,tuneAt(F,n,b[s][0]));});
    S.ch.forEach((c,i)=>{const nx=S.ch[(i+1)%S.ch.length];if(F.bass)for(const x of new Set([...F.bass.P,...F.bass.Q]))if(x!=='.')add(F.bass.i,bassAt(F,c,nx,x));if(F.comp)for(const m of voicing(F,c,F.comp.i))add(F.comp.i,m);if(F.arp)for(const x of F.arp.P)if(x!=='.')add(F.arp.i,arpAt(F,c,+x));if(F.jaw)add('jaw',F.root+c.r+12);if(F.chug)add('chug',low(F.root+c.r,38));});}
  for(const [n] of [...F.D,...F.D1])add(n,60);for(const [n,m] of F.fx)add(n,m==null?60:tuneAt(F,n,m));add('crash',60);add('tom',60);F.need=[...N.values()];return F.need;}
// what only comes with a big combo is made last
function extras(F){if(F.more)return F.more;const N=new Map(),add=(n,m)=>{if(n&&CALGI.I[n])N.set(n+CALGI.zone(n,m),[n,m]);};for(const S of [F.A,F.B]){if(!S)continue;for(const b of S.me)for(const s in b)if(F.dbl)add(F.dbl,dblAt(F,b[s][0]));for(const c of S.ch){for(const m of voicing(F,c,F.pad||'section')){add(F.pad,m);if(F.vox)add('bah',m);}}for(let i=0;i<9;i++)for(const c of S.ch)add(F.key,keyAt(F,c,i));}if(F.hey)add('hey',60);F.more=[...N.values()];return F.more;}
const ready=F=>{let ok=true;for(const [n,m] of parts(F))if(!ask(n,m,1))ok=false;return ok;},stock=(F,p)=>{for(const [n,m] of parts(F))ask(n,m,p);for(const [n,m] of extras(F))ask(n,m,p+1);};
/* ---------- where each player sits on the keyboard ---------- */
const RANGE={bassoon:[41,64],bone:[45,69],tuba:[29,48],monk:[45,64],mute:[57,81],brass:[52,77],clarinet:[52,82],accord:[55,84],section:[50,82],ooh:[52,77],kazoo:[53,77],saw:[57,86],surf:[48,79],ep:[50,84],organ:[52,84],piano:[52,88],banjo:[50,82],calliope:[55,86],bah:[48,70],whistle:[67,93],mbox:[64,93],glock:[67,96],toy:[60,91],vibes:[55,88],flute:[62,92],marimba:[52,86],bones:[60,93],pipe:[45,76],synth:[52,84],chip:[57,91],mando:[55,88],harpsi:[50,86],pizz:[48,82],pad:[48,72],slap:[31,52],tubular:[50,72],teeth:[60,93]};
const low=(m,lo)=>{while(m<lo)m+=12;while(m>=lo+12)m-=12;return m;};
// a tune keeps its shape: the whole line moves by octaves until it suits the player
function tuneAt(F,n,s){const R=RANGE[n]||[52,86],k='_'+n;if(F[k]==null){let a=99,b=-99;for(const S of [F.A,F.B])if(S)for(const br of S.me)for(const q in br){a=Math.min(a,br[q][0]);b=Math.max(b,br[q][0]);}const mid=(a+b)/2,c=(R[0]+R[1])/2;F[k]=F.root+12*Math.round((c-mid-F.root)/12);}return F[k]+s;}
const dblAt=(F,s)=>{const n=F.dbl;return tuneAt(F,n,s);};
const bassAt=(F,c,nx,x)=>{const lo=F.bass.i==='dum'?40:F.bass.i==='tuba'?33:33,r=low(F.root+c.r,lo-2);return x==='5'?(r+c.k[2]-c.k[0]>lo+14?r+c.k[2]-c.k[0]-12:r+c.k[2]-c.k[0]):x==='3'?r+c.k[1]-c.k[0]:x==='8'?r+12:x==='l'?low(F.root+nx.r,lo-2)-1:r;};
const LO={accord:55,organ:55,pizz:53,surf:52,banjo:55,mando:57,piano:54,ep:53,synth:54,clav:52,brass:53,bah:50,toy:62,harpsi:53,section:52,ooh:53,monk:45,pipe:48,pad:52};
const voicing=(F,c,n)=>{const lo=LO[n]||53,L=(c.n.length>3?[c.k[1],c.k[3],c.k[2]]:c.k).map(s=>low(F.root+s,lo));return L;};
const arpAt=(F,c,i)=>{const N=c.n,l=N.length;return low(F.root,F.arp.i==='banjo'||F.arp.i==='harpsi'||F.arp.i==='marimba'?55:62)+N[i%l]+12*Math.floor(i/l)+(F.arp.o||0)*0;};
const keyAt=(F,c,i)=>{const N=c.n,l=N.length,n=F.key==='teeth'?'bones':F.key,lo=n==='glock'||n==='mbox'?72:n==='brass'||n==='clav'||n==='organ'?60:n==='bones'||n==='toy'?67:64;let b=low(F.root,lo-6);return b+N[i%l]+12*Math.floor(i/l);};
/* ---------- playing a note: one buffer, one envelope, into that player's own seat on the stage ---------- */
let SEAT={},seatA=null,LIVE=[],hook=null;
function seat(n){const A=AU.A;if(seatA!==A){SEAT={};seatA=A;}if(SEAT[n])return SEAT[n];const q=CALGI.I[n],g=A.createGain();g.gain.value=q.g;let o=g;if(q.pan&&A.createStereoPanner){const p=A.createStereoPanner();p.pan.value=q.pan;g.connect(p);o=p;}o.connect(AU.BUS.music);if(q.rev&&PERF.q<3){const r=A.createGain();r.gain.value=q.rev*0.8;o.connect(r);r.connect(AU.BUSR.music);}return SEAT[n]=g;}
function note(n,m,t,v,l,o={}){const q=CALGI.I[n];if(!q||v<=0.002)return;const z=CALGI.zone(n,m);let r=(q.p?pow2((o.tr||0)/12):CALGI.hz(m)/CALGI.hz(z))*(o.det||1);if(hook){hook(n,z,r,t,v*(o.dst?1:q.g),l,q,o);return;}const b=BUF[n+z];if(!b){ask(n,m,0);return;}
  const A=AU.A,s=A.createBufferSource(),g=A.createGain();s.buffer=b;s.playbackRate.setValueAtTime(o.from?r*pow2(o.from/12):r,t);if(o.from)s.playbackRate.exponentialRampToValueAtTime(r,t+(o.gl||0.08));if(o.to)s.playbackRate.exponentialRampToValueAtTime(r*pow2(o.to/12),t+(l||0.4));
  g.gain.setValueAtTime(v,t);s.connect(g);g.connect(o.dst||seat(n));let e=t+b.duration/r;if(l&&!q.p&&t+l<e){const k=q.l||0.05;g.gain.setValueAtTime(v,t+l);g.gain.setTargetAtTime(0,t+l,k*0.45);e=Math.min(e,t+l+k*3);}s.start(t);s.stop(e+0.02);if(!o.dst){LIVE.push([s,r,e]);if(LIVE.length>90){const w=A.currentTime;LIVE=LIVE.filter(x=>x[2]>w);}}}
const pow2=x=>Math.pow(2,x);
// the record slows under a thumb
function tape(sec){const A=AU.A;if(!A)return;const t=A.currentTime;for(const [s,r,e] of LIVE)if(e>t)try{s.playbackRate.cancelScheduledValues(t);s.playbackRate.setValueAtTime(r,t);s.playbackRate.exponentialRampToValueAtTime(r*0.12,t+sec);s.stop(t+sec+0.02);}catch(_){}LIVE=[];}
/* ---------- the state of the game, and which piece it calls for ---------- */
const S={combo:0,hp:3,maxHp:3,shield:0,wrath:0,enemies:0,near:0,stormT:0,speed:1,boss:0,warden:0,rage:0,floorIdx:0,nick:0};
let F=SONG.menu,fkey='menu',floor='cave',step=0,bar=0,nextT=0,t0=0,lvl=0,lvlT=0,ld=0,gapUntil=0,freezeUntil=0,mode='menu',tapeUntil=0,overAt=0,prevCh=null,lastTypo=0,shape=0,stocked='';
const nickOn=()=>typeof screen!=='undefined'&&screen==='prof'&&!(typeof G!=='undefined'&&G);
function want(){if(mode==='menu')return nickOn()?'nick':'menu';if(mode==='over')return 'over';if(mode==='upgrade')return 'shop';if(S.warden)return 'warden';if(S.boss)return 'boss';return floor;}
function take(k,t){F=SONG[k];fkey=k;bar=0;step=0;t0=t;nextT=t;lvlT=t;}
function bpm(){let b=F.bpm;if(fkey==='nick')return b*(1+0.012*Math.min(12,S.nick));if(fkey==='menu'||fkey==='shop'||fkey==='over')return b;b*=(1+0.008*Math.min(12,S.floorIdx))*(1+0.1*clamp01((S.speed||1)-1));if(fkey==='warden')b*=1+0.055*Math.min(9,S.rage||0);return b;}
const spb=()=>60/bpm()/4;
const lay=s=>{const [n,r]=F.sw,h=n/2,p=s%n;return p<h?p*2*r:n*r+(p-h)*2*(1-r);}; // where a swung step really falls, in steps
function tick(){const A=AU.A;if(!A)return;const now=A.currentTime,w=want();if(nextT<now-0.02)nextT=now+0.05;
  // the next piece starts as soon as its players are ready: at the bar line, or at once when something walks in
  if(w!==fkey&&now>=overAt&&ready(SONG[w])&&now>tapeUntil){const hot=w==='boss'||w==='warden'||mode==='menu'||mode==='over'||fkey==='menu'||fkey==='nick'||fkey==='warden'||w==='shop'||fkey==='shop';if(hot||step%F.st===0)take(w,Math.max(nextT,now+0.06));}
  if(stocked!==fkey&&w===fkey){stocked=fkey;stock(F,3);if(mode==='play')for(const k of ['shop','boss','warden','over'])stock(SONG[k],6);}
  const tgt=S.combo>=50?4:S.combo>=30?3:S.combo>=20?2:S.combo>=10?1:0;if(tgt>lvl){lvl=tgt;lvlT=now;}else if(tgt<lvl&&now-lvlT>1.1){lvl--;lvlT=now;}ld=lerp(ld,lvl,0.08);
  AU.MBRIGHT.frequency.setTargetAtTime(mode==='play'?lerp(9500,16000,clamp01(S.near)):16000,now,0.2);
  AU.MHI.frequency.setTargetAtTime(mode==='play'?lerp(4200,18000,clamp01((S.hp-1)/Math.max(1,Math.min(3,S.maxHp-1)))):18000,now,0.3);
  const wk=Math.round(clamp01(S.wrath)*10)/10;if(wk!==tick.wk){tick.wk=wk;AU.DRV.curve=AU.driveCurve(wk*wk*0.4);}
  if(w!==fkey&&!ready(F)&&!hook){nextT=now+0.05;return;}
  while(nextT<now+0.16){const s=step%F.st,k=spb();if(nextT>=tapeUntil)play(nextT+(lay(s)-(s%F.sw[0]))*k,s,k);nextT+=k;step++;if(step%F.st===0)bar++;}}
/* ---------- one step of the band ---------- */
const SECT={A:8,B:8,C:4};
function where(b){const L=F.form,T=[...L].reduce((a,c)=>a+SECT[c],0);let r=b%T,i=0;while(r>=SECT[L[i]]){r-=SECT[L[i]];i++;}return {k:L[i],b:r,i:i+Math.floor(b/T)*L.length,end:r===SECT[L[i]]-1};}
function play(t,s,k){if(mode==='silent'||t<gapUntil)return;const W=where(bar),X=W.k==='B'?F.B:F.A,c=X.ch[W.b%8],nx=X.ch[(W.b+1)%8],frozen=t<freezeUntil,st=F.st,calm=mode==='menu'||mode==='over'||mode==='upgrade',nick=fkey==='nick',n=S.nick;prevCh=c;
  // wrath and the last heart: the whole band drifts out of tune
  const sick=calm?0:clamp01(S.wrath)*0.5+(S.hp<=1&&S.maxHp>1?0.16:0),det=sick?pow2(sick*Math.sin(t*2.6)/12):1,h=()=>rnd(0,0.006),V=(v)=>v*rnd(0.88,1.06);
  const P=(who,m,at,v,l,o)=>note(who,m,at,V(v),l,det!==1?Object.assign({det},o):o);
  if(frozen){ // a music box, half asleep
    const q=X.me[W.b%8][s];if(q)P('mbox',tuneAt(F,'mbox',q[0]),t,0.34,1.4);if(s===0)for(const m of voicing(F,c,'pad'))P('glock',m+24,t+rnd(0,0.05),0.09,1.5);return;}
  // the bass
  const B=F.bass;if(B&&(!nick||n>0||W.i>0)){const p=W.b%2&&B.alt?B.Q:B.P,x=p[s];if(x&&x!=='.'){let q=s+1;while(q<st&&p[q]==='.')q++;P(B.i,bassAt(F,c,nx,x),t,B.v,Math.min((q-s)*0.94,B.l||99)*k,x==='l'?{to:0.6}:undefined);}}
  // chords
  const C=F.comp;if(C&&C.P[s]==='x'&&(!nick||n>1||W.i>0)){const L=voicing(F,c,C.i);L.forEach((m,i)=>P(C.i,m,t+i*0.004+h(),C.v,C.l*k));}
  if(F.jaw&&F.jaw[s]==='x')P('jaw',F.root+c.r+12,t,0.2,k*2);if(F.chug&&F.chug[s]==='x'&&(fkey==='boss'||ld>0.6))P('chug',low(F.root+c.r,38),t,s%4?0.2:0.27,k*0.8);
  const R=F.arp;if(R&&R.P[s]!=='.'&&(calm||W.k==='C'||ld>1.5))P(R.i,arpAt(F,c,+R.P[s]),t+h(),R.v*(W.k==='C'?1.5:1),k*2);
  // drums: the last bar of a section stumbles into the next one
  const fill=W.end&&s>=st-Math.floor(st/4)&&!calm,d=(L,v)=>{for(const [w,p] of L){const x=p[s];if(x&&x!=='.')P(w,60,t+(w==='kick'||w==='thud'?0:h()),v*(x==='X'?0.62:x==='x'?0.5:0.24),0,{tr:w==='hat'||w==='shaker'||w==='key'?rnd(-0.6,0.6):0});}};
  if(!nick||n>3||W.i>0)d(F.D,nick?0.8:1);if(ld>0.5||(nick&&n>6))d(F.D1,nick?0.7:clamp01(ld));
  if(fill&&(ld>0.4||S.boss)){const i=s-(st-Math.floor(st/4));P(i%3===2?'snare':'tom',60,t,0.36+i*0.04,0,{tr:5-i*2});}if(s===0&&W.b===0&&bar>0&&!calm)P('crash',60,t,ld>1?0.5:0.3,0);
  const tn=calm?0:clamp01((S.enemies-5)/7);if(tn>0.05&&s%2===0)P('bongo',60,t,0.2*tn,0,{tr:s%4?-3:-7});
  // the tune, and who has it this time round; the groove gets a turn on its own (C)
  const q=W.k!=='C'&&X.me[W.b%8][s];if(q){const who=W.k==='B'&&F.leadB?F.leadB:F.lead[W.i%F.lead.length],v=(calm?0.5:0.44+0.03*ld)*(who==='whistle'||who==='saw'?0.95:1),l=q[1]*k*(/pizz|bones|toy|mbox|glock|marimba|vibes|piano|harpsi|mando|banjo|surf/.test(who)?1.3:0.9);
    if(!nick||n>0||W.i>0||bar>=0)P(who,tuneAt(F,who,q[0]),t+h(),v,l,q[1]>=4&&/bone|saw|kazoo|whistle/.test(who)&&Math.random()<0.25?{from:-1.5,gl:0.12}:undefined);
    if(F.dbl&&(ld>1.4||(calm&&W.i%5===3))&&F.dbl!==who)P(F.dbl,dblAt(F,q[0]),t+h()+0.004,0.17+0.03*ld,l);
    if(nick&&n>7&&W.k!=='B')P('kazoo',tuneAt(F,'kazoo',q[0]),t+h(),0.2,l);}
  // thirty: long chords behind everything. fifty: they start shouting
  if(s===0&&F.pad&&(ld>2.4||(nick&&n>5)))for(const m of voicing(F,c,F.pad))P(F.pad,m,t,0.13,st*k*0.92);
  if(ld>3.4){if(F.vox&&F.vox[s]==='x')for(const m of voicing(F,c,'bah'))P('bah',m,t+h(),0.2,k*2);if(F.hey&&F.hey[s]==='x')P('hey',60,t,0.3,0);}
  // small accidents
  for(const [w,m,at,every,on,ch,v] of F.fx)if(at===s&&bar%every===on&&Math.random()<ch)P(w,m==null?60:tuneAt(F,w,m),t,v,m==null?0:w==='bone'||w==='saw'?k*3:k*2,w==='bone'?{from:5,gl:0.3}:m==null?{tr:rnd(-1.5,1.5)}:undefined);
  if(calm)return;
  if(S.stormT>0&&(s%4===0||s%8===6))P('taiko',60,t,s?0.3:0.5,0,{tr:s%8===6?5:0});if(S.shield>0&&s===0&&bar%2===0)P('tri',60,t,0.16,0);
  if(S.hp<=1&&S.maxHp>1&&s===0)note('heart',60,t,0.75,0);}
/* ---------- the player's own part ---------- */
const sfxOut=(x,v=1,rev=0.12)=>out('sfx',{x,v,rev});
function letterNote(i,code,x,big){const A=AU.A;if(!A||!AU.SET.notes)return;const c=prevCh||F.A.ch[0],l=c.n.length*2+1,w=Math.max(0,i)%(2*l-2),j=w<l?w:2*l-2-w,n=F.key==='teeth'?'bones':F.key;note(n,keyAt(F,c,j)-(big?12:0),A.currentTime+0.004,0.3*CALGI.I[n].g,0.32,{dst:sfxOut(x)});}
// a finished word is a little flourish: up, down, a turn, or a flam, never the same twice running
function wordDone(len,x,cad){const A=AU.A;if(!A||!AU.SET.notes)return;const c=prevCh||F.A.ch[0],n=F.key==='teeth'?'bones':F.key,L=c.n.length,big=cad||len>=7;shape=(shape+1+Math.floor(Math.random()*3))%5;const S0=[[L,L+1,L+2],[L+2,L+1,L*2],[L,L+2,L+1,L*2],[L*2,L*2],[L,L+1,L+2,L*2]][shape],d=sfxOut(x,1,0.2),t=A.currentTime+0.02,g=Math.min(0.06,spb()*0.5);
  S0.forEach((j,k)=>note(n,keyAt(F,c,j),t+k*g,(0.26+k*0.03)*CALGI.I[n].g,0.4,{dst:d}));if(big){note('tri',60,t+S0.length*g,0.13,0,{dst:d});note(n,keyAt(F,c,L*2+1),t+S0.length*g,0.3*CALGI.I[n].g,0.6,{dst:d});}}
// a wrong letter: somebody in the band trips. one at a time, never loud
function typoNote(x){const A=AU.A;if(!A)return;const t=A.currentTime;if(t-lastTypo<0.07)return;lastTypo=t;const d=sfxOut(x,1,0.1),c=prevCh||F.A.ch[0],r=low(F.root+c.r,33);if(!AU.SET.notes){note('thud',60,t,0.4,0,{dst:d});return;}
  const k=Math.floor(Math.random()*5);if(k===0){note('tuba',r+1,t,0.42,0.16,{dst:d,to:-2});}else if(k===1){note('bassoon',r+13,t,0.34,0.15,{dst:d,to:-3});}else if(k===2){note('boing',60,t,0.2,0,{dst:d,tr:rnd(-3,2)});}else if(k===3){note('clav',r+25,t,0.26,0.1,{dst:d});note('clav',r+18,t+0.03,0.26,0.1,{dst:d});}else{note('kazoo',r+30,t,0.24,0.16,{dst:d,to:-5});}note('rim',60,t,0.22,0,{dst:d,tr:-6});}
function gap(sec){const A=AU.A;if(A)gapUntil=A.currentTime+sec;}
function breakBar(){const A=AU.A;if(A){gapUntil=A.currentTime+spb()*4;note('crash',60,A.currentTime,0.4,0);}}
function freeze(sec){const A=AU.A;if(!A)return;const t=A.currentTime;tape(0.55);tapeUntil=t+0.6;nextT=t+0.62;freezeUntil=t+sec;}
/* ---------- short calls for the big moments, in the key of whatever is playing ---------- */
function phrase(kind){const A=AU.A;if(!A)return;const t=A.currentTime+0.04,d=out('music',{v:1,rev:0.25}),r=F.root,P=(n,m,at,v,l,o)=>note(n,m,t+at,v*CALGI.I[n].g,l,Object.assign({dst:d},o)),up=(m,lo)=>low(m,lo);
  if(kind==='clear'){const b=0.1,m=up(r,57);[[0,0],[4,1],[7,2],[12,3.4],[7,4.4],[12,5.4]].forEach(([n,k],i)=>{P('brass',m+n,k*b,0.4,i>4?0.55:0.1);P('glock',m+n+24,k*b,0.18,0.5);});P('tuba',up(r,33),0,0.5,0.14);P('tuba',up(r,33),5.4*b,0.6,0.5);P('crash',60,5.4*b,0.4,0);P('squeak',60,9.5*b,0.16,0);}
  else if(kind==='major'){const m=up(r,53);for(const n of [0,4,7,12])P('ooh',m+n,0,0.24,2);[12,16,19,24,28].forEach((n,k)=>P('glock',up(r,60)+n,0.1+k*0.09,0.24,0.8));P('tubular',up(r,57),0,0.34,2);P('boing',60,1.7,0.16,0);}
  else if(kind==='warm'){const m=up(r,64);[0,4,7,12].forEach((n,k)=>P('marimba',m+n,k*0.07,0.3,0.4));}
  else if(kind==='sad'){const m=up(r,50);[3,2,1].forEach((n,k)=>P('bone',m+n,k*0.19,0.32,k===2?0.4:0.15,k===2?{to:-1.5}:undefined));}
  else if(kind==='record'){mode='over';tape(0.5);overAt=t+4.2;gapUntil=t+4.2;const b=0.125,m=57;[[0,0,1],[0,1,1],[0,2,1],[4,3,2],[0,5,1],[4,6,2],[7,8,4],[8,12,2],[8,14,1],[8,15,1],[7,16,2],[11,18,2],[12,20,8]].forEach(([n,k,l])=>{const at=0.55+k*b;P('brass',m+n,at,0.42,l*b*0.85);P('calliope',m+n+12,at,0.24,l*b*0.85);if(l>1)P('tuba',45+(n===8?-4:n===7||n===11?-5:0),at,0.5,l*b*0.7);});
    for(let k=0;k<20;k++)P('snare',60,0.55+k*b,k%4?0.12:0.26,0);P('crash',60,0.55+20*b,0.5,0);P('hey',60,0.55+20*b,0.44,0);for(let k=0;k<6;k++)P('glock',81+[0,4,7,12,16,19][k],0.55+(20+k)*b,0.18,0.6);P('burp',60,3.9,0.24,0);}
  else if(kind==='over'){mode='over';tape(0.9);overAt=t+4.4;gapUntil=t+4.4;const m=57;[[7,0.9,0.3],[6,1.24,0.3],[5,1.58,0.3],[4,1.94,1.3]].forEach(([n,at,l],i)=>{P('bone',m+n-5,at,0.42,l,i===3?{to:-3}:undefined);P('mute',m+n+7,at,0.24,l,i===3?{to:-3}:undefined);P('tuba',45+[0,-1,-2,-5][i],at,0.46,l*0.8);});P('thud',60,3.2,0.5,0);P('rim',60,3.34,0.3,0);P('squeak',60,3.7,0.16,0);}
  else if(kind==='bossIn'){tape(0.45);gapUntil=t+1.5;tapeUntil=t+0.4;const m=40;for(const [n,at] of [[12,0.45],[11,0.6],[10,0.75],[6,0.9]]){P('tuba',m+n-12,at,0.6,0.13);P('bone',m+n,at,0.46,0.13);}P('tubular',52,1.05,0.5,2);P('taiko',60,1.05,0.8,0);P('hoh',60,1.05,0.6,0);P('chug',40,1.05,0.4,0.6,{to:-2});}}
function setFloor(k,idx,kind){const id=kind&&SONG[kind]?kind:SONG[k]?k:'cave';if(id!==floor){floor=id;if(mode==='play')stock(SONG[id],1);}S.floorIdx=idx||0;AU.setRoom(k);}
function setMode(m){if(m===mode)return;mode=m;AU.setMusLvl(m==='menu'?0.8:0.62);if(m==='menu'){tape(0.35);const A=AU.A;if(A)tapeUntil=A.currentTime+0.4;AU.setRoom('menu');overAt=0;}else if(m==='play'){overAt=0;gapUntil=0;freezeUntil=0;}}
AU.setTick(()=>{tick();if(AU.ambTick)AU.ambTick();});
const noteF=(d,o=0)=>{const c=prevCh||F.A.ch[0],l=c.n.length;return mtof(low(F.root,57)+c.n[((d%l)+l)%l]+12*(Math.floor(d/l)+o));};
return {S,setFloor,setMode,setWeather(){},letterNote,wordDone,typoNote,gap,breakBar,freeze,phrase,spb,tape,note,ask,ready,parts,SONG,BUF,noteF,get mode(){return mode;},get F(){return F;},get key(){return fkey;},get chord(){return prevCh||F.A.ch[0];},keyAt:(i)=>keyAt(F,prevCh||F.A.ch[0],i),set hook(f){hook=f;},_bar(b){bar=b;},_t:{play,take,where,extras,get bar(){return bar;},set lv(v){lvl=ld=v;},set md(m){mode=m;}}};
})();
