/* ================= ADIMLAR: whose step is it =================
   On top of hareket.js. Gaits for bodies that cannot walk like anybody else (a fridge is walked from corner to corner, a tyre rolls, a zombie drags the
   other leg), and for every kind: how fast it is on its feet, what it leaves on the floor, and what its step sounds like.
     ADM_HIT    the moments of a cycle (0..1) when something of it comes down on the floor
     ADM_PACE   ground speed next to the others
     ADM_TRK    the mark it leaves
     ADM_SND    [sound, pitch] */
Object.assign(MS_GAITS,{
  roll:{hz:0.55,f(A,u,s,a){A.piv=1;A.rot+=TAU*u;A.y-=Math.abs(Math.sin(s*1.5))*1.3*a;const k=Math.pow(1-Math.abs(Math.sin(s*1.5)),7);A.dust=k*0.7;}},
  // walked across the room like a wardrobe on moving day: up on one corner, swing, down, up on the other
  lumber:{hz:0.7,f(A,u,s,a){const sd=u<0.5?1:-1,v=(u*2)%1,b=v<0.68?Math.sin(v/0.68*Math.PI):0,k=v>0.68?Math.exp(-(v-0.68)*15):0;A.rot+=sd*0.15*a*b;A.y-=2*a*b;A.x+=sd*(v<0.68?-Math.cos(v/0.68*Math.PI):1)*1.5*a;A.sy*=1-0.07*k*a;A.sx*=1+0.055*k*a;A.lift=q=>q===sd?0:2.2*b;A.armD+=sd*0.4*b;A.arm-=0.25*b;A.dust=k;A.hair+=k*0.2;}},
  // one good leg, one that comes along later
  drag:{hz:0.52,f(A,u,s,a){const st=u<0.34?Math.sin(u/0.34*Math.PI):0,dr=u<0.34?0:msEio(Math.min(1,(u-0.34)/0.5));A.lift=q=>q>0?4*st*a:0;A.legPh=s;A.y-=1.6*st*a;A.rot+=(0.1-0.2*(u<0.34?u/0.34:1-dr))*a;A.x+=(u<0.34?-1.5+3*u/0.34:1.5-3*dr)*a;A.kx+=(u<0.34?-0.1*u/0.34:-0.1+0.16*dr)*a;A.sy*=1-0.06*Math.max(0,1-Math.abs(u-0.36)*14);A.arm+=0.18+Math.sin(s-1)*0.2;A.armD+=Math.sin(s-0.7)*0.5;A.hair+=0.25*Math.sin(s-0.9);A.dust=u>0.34&&u<0.42?0.9:0;}},
  // two small ones and a big one
  pogo:{hz:0.72,f(A,u,s,a,T){const [p,q,H]=u<0.22?[0,0.22,2.6]:u<0.44?[0.22,0.44,2.6]:u<0.58?[0.44,0.58,0]:[0.58,1,9],v=(u-p)/(q-p);if(!H){const b=Math.sin(v*Math.PI);A.sy*=1-0.24*a*b;A.sx*=1+0.2*a*b;}else{const up=Math.sin(v*Math.PI),st=Math.cos(v*Math.PI);A.y-=H*a*up;A.sy*=1+0.13*a*Math.max(0,st)-0.05*(1-up);A.sx*=1-0.09*a*Math.max(0,st);A.rot+=(u<0.22?0.07:u<0.44?-0.07:Math.sin(v*TAU)*0.05)*a*up;A.lift=()=>1.4*up;A.arm-=0.6*up;}}},
  // one-two-three, one-two-three. nobody asked it to dance
  waltz:{hz:0.48,f(A,u,s,a){const b=Math.floor(u*3)%3,v=(u*3)%1,h=Math.sin(v*Math.PI);A.y-=(b?2.7:1)*h*a;A.sy*=1-(b?0.02:0.09)*Math.pow(1-h,4)*a;A.rot+=Math.sin(s)*0.13*a;A.x+=Math.sin(s)*2.8*a;A.lift=q=>(b===1?q>0:b===2?q<0:false)?3*h:0;A.legPh=s*3;A.armD+=Math.sin(s)*0.6;A.dust=!b&&v<0.2?0.8:0;}},
  // it had a glass of something, and then the glass
  drunk:{hz:0.34,f(A,u,s,a){msStep(A,s*3,3*a,0.8);A.x+=(Math.sin(s)*4+Math.sin(2*s+0.7)*1.5)*a;A.rot+=(Math.sin(s-0.8)*0.19+Math.sin(3*s)*0.04)*a;A.kx+=Math.sin(s-1.4)*0.08*a;A.y-=Math.abs(Math.sin(s*3))*1.1*a;A.armD+=Math.sin(s*3)*0.4;if(u>0.88){const h=Math.sin((u-0.88)/0.12*Math.PI);A.y-=2.6*h;A.sy*=1+0.09*h;A.open=Math.max(A.open,0.6+0.7*h);}}},
  // rings itself across the floor, then remembers it has legs
  rattle:{hz:0.75,f(A,u,s,a,T){if(u<0.5){const e=Math.sin(u*2*Math.PI);A.x+=Math.sin(T*62)*0.9*e*a;A.rot+=Math.sin(T*54)*0.07*e*a;A.y-=Math.abs(Math.sin(T*40))*1*e*a;A.dust=0.5*e;}else{const v=(u-0.5)*2,p=v*TAU*2;A.legPh=p;A.lift=q=>Math.max(0,Math.sin(p+(q>0?0:Math.PI)))*2.6*a;A.y-=Math.abs(Math.sin(p))*1.1*a;A.rot+=Math.sin(p)*0.07*a;A.sy*=0.97;}}}});
Object.assign(MS_PULSE,{lumber:u=>{const v=(u*2)%1;return v<0.68?1.38:0.19;},drag:u=>u<0.34?1.7:u<0.84?0.75:0.29,pogo:u=>u<0.44?0.9:u<0.58?0.05:1.42,rattle:u=>u<0.5?0.45:1.55,waltz:u=>u<1/3?1.5:0.75,drunk:u=>1+0.5*Math.sin(u*TAU*2),skip:u=>0.35+1.02*Math.sin((u*2%1)*Math.PI),gallop:u=>1+0.45*Math.sin(u*TAU)});
(R=>{for(const l of R.trim().split('\n')){const [g,hz,am,...ids]=l.trim().split(/\s+/);for(const id of ids)if(MS_MOTION[id]){MS_MOTION[id].g=g;MS_MOTION[id].hz=+hz;MS_MOTION[id].am=+am;}}})(`
roll 1.3 1 tirey vinyly
roll 1 0.7 chippy cogling
lumber 0.8 1.1 cabinet fridgy
lumber 1 0.9 slotty jarhead
lumber 1.2 0.8 arcadey speakey gumballer
lumber 0.9 0.8 boiler
lumber 0.75 1.15 coffin
drag 1 1.1 zombie
drag 1.25 0.8 ragdoll
pogo 1 1 toothpasty
pogo 1.2 0.8 pencily brushy
pogo 0.8 0.7 plunger
waltz 0.8 0.8 pianola
waltz 1 1.1 carousel
waltz 1.3 0.8 metronomy
drunk 1 1 pickler
drunk 1.2 0.8 clown
rattle 1.2 1 alarmy
rattle 1 0.8 phoney
rattle 1.4 0.9 batteryy
rattle 0.8 0.8 bonepile`);
const ADM_HIT={strut:[0.01,0.5],march:[0.22,0.72],stomp:[0.34,0.84],tiptoe:[0.01,0.5],prowl:[0.01,0.5],lurch:[0.5,0.96],shuffle:[0.01],waddle:[0.01,0.5],swagger:[0.01,0.5],skip:[0.01,0.5],gallop:[0.52,0.66],scuttle:[0.08,0.2,0.32,0.44,0.56],sidle:[0.1,0.35,0.6,0.85],
  creep:[0.01,0.5],boing:[0.78],leap:[0.8],spring:[0.84],plop:[0.7],inch:[0.5],slide:[0.3],snake:[0.25,0.75],tumble:[0.74],hobble:[0.4,0.9],flop:[0.42],sway:[0.01,0.5],clap:[0.86],cartwheel:[0.01,0.2,0.4,0.6,0.8],heave:[0.35],haunt:[],bore:[],
  roll:[0.01,0.33,0.67],lumber:[0.34,0.84],drag:[0.35,0.62],pogo:[0.22,0.44,0.99],waltz:[0.01,0.34,0.67],drunk:[0.17,0.34,0.5,0.67,0.84],rattle:[0.05,0.62,0.75,0.87]};
const admRows=(R,f)=>{for(const l of R.trim().split('\n')){const i=l.indexOf(':'),k=l.slice(0,i).trim();for(const q of l.slice(i+1).trim().split(/\s+/))f(k,q);}};
const ADM_PACE={},ADM_TRK={},ADM_SND={};
admRows(`1.28: rat popcorn topsy housefly mosquito
1.18: dragonfly dicey chili alarmy spider strider quillbird germy
1.1: frog pencily brushy rockling bat icewisp cinderbird lolly vinyly tirey cricket imp firefly cheese ghost
0.92: mummy knight cube clam plunger bonepile teapot hellknight owl sushi
0.84: zombie hourglass jarhead pumpkiny gargoyle walrus lavaslug monolith turnipy shroom mimic coffin cursedidol serpent toad leech tubby scrollworm`,(k,id)=>ADM_PACE[id]=+k);
admRows(`boot: knight hellknight tinbot nutcrack clown zombie scarecrow lexgolem cardjack drumling mummy ragdoll candle hourglass mimic toasty cassette phoney alarmy batteryy
paw: hound rat mole gremlin patchbear yeticub binny ghoul cheese devourer
claw: frog toad toadelder newt salamander pangolin penguin crab seaturtle turtle rubberduck
dots: spider tick strider brimspider beetle centipede scorpy cricket
slab: golem oreling mossgolem brimgolem rockling cursedidol coffin cabinet fridgy slotty arcadey speakey jarhead gumballer boiler pianola sewmachine monolith cube carousel stapler ginger molar
ring: plunger pencily brushy toothpasty metronomy topsy jackbox lolly teapot chili
slime: slime snail leech caterpillar glowworm licker heartling lippy stomacho yolk jelly walrus seal tubby soapbar eel
ink: inkblot scrollworm bookmark voidling serpent snake
hot: magmablob lavaslug wickling
wheel: tirey vinyly chippy cogling yarnball
crumb: cupcake popcorn sushi burger snowball snowman tumbly hayball cactling cornling turnipy pumpkiny pickler shroom spiky sporeball gumbear pilly scrunch sockpup buttony starfish dicey roulettey tvhead bonepile`,(k,id)=>ADM_TRK[id]=k);
// name*pitch
admRows(`squish: slime*0.9 magmablob*0.6 yolk*1.35 inkblot*0.8 voidling*0.5 cube*0.7 toadelder*0.6 heartling*1.2 lippy*1.45 licker*1 stomacho*0.7 germy*1.6 eye*1.1 gazer*0.8 brainy*0.9 burger*0.65 sushi*1.5 devourer*0.55
slurp: snail*1.1 lavaslug*0.7 leech*0.9 caterpillar*1.4 glowworm*1.6
ribbit: frog*1.25 toad*0.7
ticks: spider*1 tick*1.6 strider*1.3 brimspider*0.7 beetle*0.9 centipede*1.2 scorpy*0.8 crab*0.65 cricket*1.8
patter: rat*1.5 hound*0.8 newt*1.2 gremlin*1.3 ghoul*0.65 salamander*0.9 cheese*1.1 pangolin*0.8 penguin*1.15 yeticub*0.7
stone: golem*0.7 oreling*0.9 mossgolem*0.6 rockling*1.5 brimgolem*0.65 cursedidol*0.9 monolith*0.5 gargoyle*0.75 stalactite*1.2 earthspirit*0.8
wood: mimic*1 nutcrack*1.15 coffin*0.65 scarecrow*0.85 cabinet*0.6 pencily*1.6 hourglass*1.25 brushy*1.4 binny*0.75
metal: knight*0.9 hellknight*0.7 tinbot*1.1 boiler*0.55 cogling*1.5 toasty*1.25 fridgy*0.5 sewmachine*1.35 teapot*1.6 gumballer*0.8 batteryy*1.8 stapler*1.7 lexgolem*0.75 tvhead*0.85
bones: bonepile*1 cowskull*0.85 skull*1.1 molar*1.6
rubber: rubberduck*1.3 balloony*1.1 plunger*0.7 tirey*0.55 clown*1 soapbar*1.6 toothpasty*1.2 gumbear*0.85 pilly*1.7
plush: patchbear*0.7 buttony*1.4 sockpup*1.1 yarnball*1.25 ragdoll*1 cupcake*1.2 floss*1.35 cocoony*0.8
drag: zombie*0.9 mummy*1.15 walrus*0.6 seal*1.3 turtle*0.75
crunch: snowman*0.8 snowball*1.1 tumbly*1.5 hayball*0.65 cornling*1.35 turnipy*1 cactling*1.2 pickler*0.9 pumpkiny*0.7 spiky*1.15 shroom*1 plant*0.9 vinegrabber*0.7 chili*1.5 ginger*0.8 sporeball*1.25
paper: book*0.8 scrunch*1.1 scrollworm*1.2 bookmark*1.5 papercrane*1.3 paperbat*1.4 cardjack*1 librarian*0.9 lettersprite*1.6
glass: icicle*1 icewisp*1.4 flake*1.7 shardling*1.3 lolly*1.2 jarhead*0.6 bulbhead*1.15 frostspirit*1.1 starborn*1.5
static: arcadey*0.8 phoney*1.2 glitch*1.5 cctv*1.1 echo*0.7 cassette*1
bell: alarmy*1.4 carousel*0.8 jackbox*1 topsy*1.6
coin: slotty*0.9 chippy*1.35 roulettey*1.05
tock: metronomy*1
drum: drumling*1.1 speakey*0.6
piano: pianola*1
dice: dicey*1
pop: popcorn*1.2
toot: trumpeter*1
scratch: vinyly*1
feather: owl*0.8 crow*1.1 phoenix*0.7 cinderbird*0.9 vulty*0.65 hailbird*1.2 quillbird*1.4
leather: bat*1.3 imp*1.1 drake*0.6 fiend*0.7 pizzabat*1 riftmoth*0.8 dustmoth*1.2 icemoth*1.4
buzz: mosquito*1.7 housefly*1 dragonfly*1.2 firefly*1.5 lanternbug*1.1 syringey*1.4 fernsprite*1.8
moan: ghost*1 wraith*0.8 banshee*1.35 shade*0.7 ashghost*0.6 lanternghost*0.9 horror*0.5
fire: flame*1 soulflame*1.2 embers*1.4 bogwisp*0.9 wickling*1.3 candle*1.2 lavaeye*0.7 comet*0.6
gurgle: piranha*1.4 angler*0.8 narwhal*0.7 whale*0.5 eel*1.1 puffer*1.2 seahorse*1.5 octopus*0.9 shark*0.7 seaturtle*0.8 lanternfish*1.3 squid*1 manta*0.7 orca*0.6 clam*0.9 jelly*1.2 aurorajelly*1 bubblesprite*1.7 tubby*0.55 starfish*1.1 abysswhale*0.4 drippy*1.4
hiss: snake*1.1 serpent*0.65
hum: runeorb*1
dig: worm*1.3 cryptworm*0.9 sandworm*0.55 mole*0.8`,(k,q)=>{const [id,p]=q.split('*');ADM_SND[id]=[k,+p];});
// where in its cycle a monster is
const admU=(e,id,t)=>{const S=MS_SPEC[id],M=MS_MOTION[id];if(!S||!M)return 0;return (((t-(e._dl||0)/60+msPhase(id))*msHz(S,M))%1+1)%1;};
// how far off the floor it is at that moment, 0..1: for the shadow under it. looked up from the gait itself, once per kind
const ADM_LUT={};
function admUp(e,id,t){const M=MS_MOTION[id];if(!M||MS_GAITS[M.g].air||M.g==='sidle')return 0;let L=ADM_LUT[id];if(!L){L=ADM_LUT[id]=[];const h=msHz(MS_SPEC[id],M);for(let i=0;i<=40;i++){const A={x:0,y:0,rot:0,sx:1,sy:1,kx:0,arm:0,armD:0,hair:0,open:0.6,squint:0,sway:0,legPh:0,legAmp:1,fin:0,crownTilt:0,look:[0,0],wingA:0,fold:0};MS_GAITS[M.g].f(A,i/40,i/40*TAU,M.am,i/40/h,h);L.push(Math.min(1,Math.max(0,-A.y/10)));}}
  return L[Math.round(admU(e,id,t)*40)];}
{const s0=msSpeed;msSpeed=function(e,id,t){return s0(e,id,t)*(ADM_PACE[id]||1);};}
// the clam claps in its hole, it does not leave it
if(MS_MOTION.clam)MS_MOTION.clam.am*=0.35;
