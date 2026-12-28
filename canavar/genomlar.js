/* ================= CANAVAR GENOMLARI =================
   One row per monster kind of the game (136 crowd kinds + 8 bosses). A row is short on purpose:
     id: [Turkish name, archetype, personality, 'shape material weight', 'eyes type size [place] [v=veins]', 'mouth size', {extras}]
   extras: w wings 'type size [count]' · a arms 'tip length thickness [side|up|low]' · l legs 'count length'
           t tail 'tip length [segments]' · tn tentacles 'count length thickness' · h horns 'count curl length'
           an antennae 'length [ball|feather]' · f fins 'side|dorsal|both' · acc accessories · q quirk
           hair · ear (round|pointy) · nose · lure · pat (spots|stripes|belly|warts|rings) · pal colours · tier
   msParseGenome expands a row into the full genome JSON that the lab shows and edits. The name always
   matches the look: a rat is a furry rodent with round ears and a long tail, a crab has pincers. */
const MS_ROWS={
  slime:['Balçık','blob','cheerful','drop slime mid','2 round 1.1','grin 1',{}],
  bat:['Yarasa','beast','chaotic','sphere fur light','2 round 0.85','fangs 1',{w:'bat 1.3',ear:'pointy'}],
  skull:['Kafatası','undead','creepy','sphere bone mid','2 socket 1.25','grin 0.9',{q:'scar'}],
  spiky:['Dikenli','beast','aggressive','spiky skin mid','2 round 1','chomp 1',{l:'2 0.3',a:'claw 0.8'}],
  shroom:['Mantarcık','plant','lazy','cloud plant mid','2 round 1','smile 1',{acc:['shrooms'],l:'2 0.3',q:'yawn'}],
  ghost:['Hayalet','undead','shy','drop smoke light','2 round 1.15','smile 0.9',{a:'hand 0.8 0.8 up'}],
  eye:['Göz','eye','creepy','sphere skin light','1 round 1.35 face v','none 1',{tn:'5 1.1 0.7',pat:'warts'}],
  imp:['İblisçik','demon','chaotic','pear skin light','2 slit 1.1','grin 1',{h:'2 0.2 0.8',t:'spike 1.4',w:'bat 0.7',l:'2 0.3'}],
  golem:['Golem','golem','proud','angular rock heavy','2 socket 0.9','tusks 0.9',{a:'hand 1.2 1.4',l:'2 0.35'}],
  spider:['Örümcek','insect','sneaky','sphere chitin light','8 round 1','jaw 1',{l:'8 0.6',hair:'tuft'}],
  mimic:['Taklitçi','golem','sneaky','angular wood mid','2 slit 1','chomp 1.4',{acc:['chain'],l:'4 0.3',q:'lookAround'}],
  candle:['Mum','element','shy','long wax light','2 round 0.9','o 0.8',{acc:['candle']}],
  jelly:['Denizanası','sea','lazy','dome slime light','2 round 0.9','smile 0.8',{tn:'6 1.3 0.8'}],
  snake:['Yılan','reptile','sneaky','long scale mid','2 slit 1','fangs 1',{t:'rattle 1.4 6'}],
  knight:['Şövalye','undead','proud','angular metal heavy','2 socket 0.9','none 1',{acc:['armor','cape'],a:'hand 1 1.2',l:'2 0.35',h:'2 0.1 0.6'}],
  frog:['Kurbağa','reptile','cheerful','sphere skin mid','2 round 1.2 stalks','smile 1.2',{l:'4 0.3',pat:'spots',mv:'hop'}],
  rat:['Sıçan','beast','sneaky','pear fur light','2 round 1','buck 1',{ear:'round',t:'none 1.4',l:'2 0.3',a:'hand 0.6',nose:1}],
  crab:['Yengeç','sea','aggressive','dome chitin mid','2 round 0.9 stalks','jaw 0.8',{a:'pincer 1.1 1.2',l:'6 0.5',mv:'walk'}],
  owl:['Baykuş','bird','proud','sphere feather mid','2 round 1.5','beak 0.9',{w:'feather 1',ear:'pointy',l:'2 0.3'}],
  flame:['Alev','element','aggressive','drop fire light','2 round 0.9','grin 0.8',{}],
  cube:['Jöle Küp','blob','lazy','angular slime mid','1 round 1.1','smile 1',{w:'insect 0.7'}],
  mummy:['Mumya','undead','creepy','long cloth mid','2 socket 1','stitched 1',{a:'hand 1.1 0.9',l:'2 0.4'}],
  worm:['Solucan','insect','lazy','segmented skin light','2 round 0.8','lamprey 1.35',{pat:'rings',mv:'slither'}],
  beetle:['Bok Böceği','insect','aggressive','sphere chitin mid','2 bug 0.9','jaw 1',{l:'6 0.4',an:'0.8 ball',h:'1 0.1 0.8'}],
  plant:['Etobur Bitki','plant','aggressive','sphere plant mid','0','chomp 1.45',{a:'tentacle 0.9 0.8',hair:'tuft'}],
  zombie:['Zombi','undead','lazy','pear skin heavy','2 round 1','stitched 1',{a:'hand 1.2 1 up',l:'2 0.35',q:'droopLid',pat:'warts'}],
  piranha:['Pirana','sea','aggressive','sphere scale mid','2 slit 0.9','chomp 1.3',{f:'both',t:'fin 0.7'}],
  snowman:['Kardan Adam','element','cheerful','segmented snow mid','2 round 0.9','smile 1',{nose:'carrot',acc:['scarf']}],
  book:['Kitap','golem','cheerful','angular paper light','2 round 1','grin 1',{w:'bat 1.35'}],
  hound:['Tazı','beast','aggressive','pear fur mid','2 slit 1','chomp 1.1',{ear:'pointy',l:'4 0.3',t:'none 1'}],
  wraith:['Hortlak','undead','creepy','drop smoke light','2 socket 1.1','none 1',{acc:['cape'],a:'hand 1.2 0.8 up'}],
  angler:['Fener Balığı','sea','sneaky','sphere skin mid','2 round 0.8','chomp 1.4',{lure:1,f:'side'}],
  narwhal:['Deniz Gergedanı','sea','proud','sphere skin heavy','2 round 0.9','smile 1',{h:'1 0 1.7',f:'side',t:'fin 0.8'}],
  flake:['Kar Tanesi','element','shy','sphere crystal light','2 round 0.9','o 0.7',{}],
  drake:['Ejder Yavrusu','reptile','proud','pear scale heavy','2 slit 1.1','fangs 1',{w:'bat 1.6',h:'2 0.6 1',t:'spike 1.3 6',l:'2 0.3',a:'claw 0.7'}],
  mole:['Köstebek','beast','lazy','pear fur mid','2 slit 0.6','buck 0.9',{a:'claw 0.7 1.2 low',nose:1,q:'yawn'}],
  cricket:['Cırcır Böceği','insect','cheerful','long chitin light','2 bug 1','jaw 0.7',{an:'1.6 ball',l:'6 0.7'}],
  glowworm:['Işık Kurdu','insect','shy','segmented skin light','2 round 1','smile 0.8',{pat:'rings',an:'0.7 ball',acc:['glow']}],
  pangolin:['Pangolin','beast','shy','pear scale mid','2 round 0.8','smile 0.7',{t:'none 1.2',l:'4 0.3',nose:1}],
  stalactite:['Sarkıt','golem','creepy','spiky rock mid','1 socket 1','grin 0.8',{}],
  snail:['Salyangoz','beast','lazy','long slime light','2 round 1 stalks','smile 0.7',{acc:['shell']}],
  dustmoth:['Toz Güvesi','insect','lazy','sphere fur light','2 bug 0.9','proboscis 0.8',{w:'moth 1.6',an:'1.2 feather',q:'shedDust'}],
  toad:['Karakurbağası','reptile','lazy','sphere skin heavy','2 round 1.1','grin 1.3',{pat:'warts',l:'4 0.3'}],
  oreling:['Cevher Yavrusu','golem','cheerful','angular rock heavy','2 round 1','smile 1',{a:'hand 0.8 1.2',l:'2 0.3',acc:['crystals']}],
  centipede:['Kırkayak','insect','aggressive','segmented chitin mid','2 bug 0.8','jaw 1.1',{l:'8 0.5',an:'1.3 ball'}],
  tick:['Kene','insect','sneaky','sphere chitin light','2 round 0.6','proboscis 0.5',{l:'8 0.4'}],
  rockling:['Taşçık','golem','cheerful','sphere rock mid','2 round 1.3','grin 0.9',{l:'2 0.3'}],
  earthspirit:['Toprak Ruhu','element','shy','cloud skin light','3 socket 0.9','o 0.8',{pal:{b:'#b88a5a',a:'#8ad04a'}}],
  lanternbug:['Fener Böceği','insect','cheerful','pear chitin light','2 bug 1','smile 0.7',{w:'insect 1',an:'1 ball',acc:['glow']}],
  leech:['Sülük','blob','sneaky','long slime light','2 round 0.6','lamprey 1.2',{pat:'rings',mv:'slither'}],
  mossgolem:['Yosun Golemi','golem','lazy','angular rock heavy','2 round 0.8','tusks 1',{a:'hand 1.2 1.4',l:'2 0.35',hair:'bangs',pal:{hair:'#5aa83a'}}],
  dragonfly:['Yusufçuk','insect','chaotic','long chitin light','2 bug 1.3','smile 0.6',{w:'insect 1.4 4',t:'none 1.2 6'}],
  sporeball:['Spor Topu','plant','chaotic','cloud plant light','3 round 0.9','o 0.7',{pat:'spots',q:'sneeze'}],
  vinegrabber:['Sarmaşık','plant','sneaky','pear plant mid','1 round 1.1','chomp 1.1',{a:'tentacle 1.2 0.8',hair:'tuft'}],
  newt:['Su Kertenkelesi','reptile','shy','long skin light','2 round 1','smile 0.8',{t:'none 1.3',l:'4 0.3',pat:'spots'}],
  fernsprite:['Eğrelti Perisi','plant','cheerful','drop plant light','2 round 1.2','smile 0.7',{w:'insect 1.1',hair:'tuft'}],
  mosquito:['Sivrisinek','insect','aggressive','pear chitin light','2 bug 1.1','proboscis 1.2',{w:'insect 0.7',l:'6 0.8'}],
  bogwisp:['Bataklık Işığı','element','creepy','drop smoke light','1 socket 1.3','none 1',{pal:{b:'#7ad84a',a:'#e8ff9a'}}],
  turtle:['Kaplumbağa','reptile','lazy','sphere skin heavy','2 round 0.9','beak 0.8',{l:'4 0.3',acc:['shell']}],
  caterpillar:['Tırtıl','insect','cheerful','segmented skin light','2 round 1.1','grin 0.8',{an:'0.7 ball',l:'6 0.3',pat:'spots'}],
  toadelder:['Yaşlı Kurbağa','reptile','proud','sphere skin heavy','2 round 1 stalks','tusks 1',{acc:['crown'],pat:'warts',l:'4 0.3',q:'fixCrown',tier:'elite'}],
  firefly:['Ateşböceği','insect','cheerful','pear chitin light','2 bug 0.8','jaw 0.5',{w:'insect 0.9',acc:['glow'],an:'0.9 ball'}],
  strider:['Su Örümceği','insect','shy','sphere chitin light','2 round 0.9','o 0.6',{l:'6 1'}],
  cryptworm:['Mezar Kurdu','undead','creepy','segmented bone mid','0','lamprey 1.3',{pat:'rings'}],
  banshee:['Banşi','undead','aggressive','drop smoke light','2 round 1','o 1.3',{hair:'bangs',a:'hand 1 0.8 up'}],
  gargoyle:['Gargoyl','golem','proud','pear rock heavy','2 slit 1','fangs 1',{w:'bat 1.45',h:'2 0.5 0.8',l:'2 0.3',a:'claw 0.7'}],
  shade:['Gölge','undead','sneaky','drop smoke light','2 slit 1','grin 0.9',{}],
  bonepile:['Kemik Yığını','undead','chaotic','cloud bone mid','2 socket 0.9','grin 1.3',{}],
  coffin:['Tabut','undead','lazy','angular wood heavy','2 socket 0.8','stitched 0.9',{acc:['chain']}],
  lanternghost:['Fenerli Hayalet','undead','shy','drop smoke light','2 socket 1.1','smile 0.8',{acc:['staff']}],
  ghoul:['Gulyabani','undead','aggressive','pear skin mid','2 slit 0.9','chomp 1.2',{a:'claw 1.1',l:'2 0.35',pat:'warts'}],
  crow:['Karga','bird','sneaky','pear feather light','2 round 0.9','beak 1',{w:'feather 1.4',l:'2 0.3'}],
  soulflame:['Ruh Alevi','element','creepy','drop fire light','2 socket 1','o 0.8',{pal:{b:'#5ab8ff',a:'#e8f4ff'}}],
  cursedidol:['Lanetli Put','golem','creepy','angular metal mid','1 socket 1.3','stitched 1',{pal:{b:'#d8a83a',a:'#5affa8'}}],
  whale:['Balina','sea','lazy','pear skin heavy','2 round 0.8','smile 1.3',{f:'side',t:'fin 1',pat:'belly'}],
  eel:['Yılan Balığı','sea','sneaky','long skin mid','2 slit 0.9','fangs 1',{f:'dorsal',t:'fin 1.4'}],
  puffer:['Balon Balığı','sea','shy','spiky skin light','2 round 1.3','o 0.9',{f:'side'}],
  seahorse:['Denizatı','sea','proud','long scale light','2 round 1','proboscis 0.6',{f:'dorsal',t:'none 1.3'}],
  octopus:['Ahtapot','sea','chaotic','dome skin mid','2 round 1.2','o 0.8',{tn:'8 1.3 1'}],
  shark:['Köpekbalığı','sea','aggressive','pear skin heavy','2 slit 0.8','chomp 1.4',{f:'both',t:'fin 1'}],
  clam:['İstiridye','sea','lazy','dome scale mid','2 round 0.9 stalks','grin 1.2',{}],
  starfish:['Denizyıldızı','sea','cheerful','star skin light','2 round 1','smile 0.8',{pat:'spots'}],
  seaturtle:['Deniz Kaplumbağası','sea','lazy','sphere skin heavy','2 round 0.9','beak 0.9',{acc:['shell'],f:'side'}],
  lanternfish:['Işık Balığı','sea','shy','sphere scale light','2 round 1.2','fangs 0.8',{f:'side',lure:1}],
  squid:['Mürekkep Balığı','sea','sneaky','drop skin mid','2 round 1.1','none 1',{tn:'6 1.1 0.8',f:'side'}],
  manta:['Vatoz','sea','proud','dome skin mid','2 slit 0.7','smile 1.1',{w:'bat 1.4',t:'none 1.4'}],
  bubblesprite:['Kabarcık Perisi','element','cheerful','sphere slime light','2 round 1.2','o 0.7',{w:'insect 0.8'}],
  orca:['Katil Balina','sea','aggressive','pear skin heavy','2 round 0.8','chomp 1.2',{f:'both',t:'fin 1',pat:'belly',pal:{b:'#2a2a3a',a:'#f4f4f4'}}],
  walrus:['Mors','sea','lazy','pear fur heavy','2 round 0.8','tusks 1.2',{f:'side',nose:1}],
  penguin:['Penguen','bird','cheerful','drop skin mid','2 round 1.25','beak 0.8',{w:'feather 0.6',l:'2 0.3',pat:'belly',pal:{b:'#2a2a4a',a:'#ffd84a'}}],
  seal:['Fok','sea','cheerful','drop skin mid','2 round 1.2','smile 0.8',{f:'side',nose:1}],
  icewisp:['Buz Işığı','element','chaotic','drop smoke light','2 round 1','fangs 0.7',{pal:{b:'#8ad8ff',a:'#ffffff'}}],
  hailbird:['Dolu Kuşu','bird','aggressive','sphere feather light','2 slit 1','beak 1',{w:'feather 1.4'}],
  icemoth:['Buz Güvesi','insect','shy','sphere fur light','2 round 1.1','proboscis 0.7',{w:'moth 1.5',an:'1.1 feather'}],
  yeticub:['Yeti Yavrusu','beast','cheerful','sphere fur heavy','2 round 1.25','grin 1',{l:'2 0.3',a:'claw 0.7',h:'2 0.5 0.6'}],
  icicle:['Buz Sarkıtı','element','creepy','sphere crystal mid','1 round 1','fangs 0.8',{}],
  snowball:['Kartopu','element','cheerful','sphere snow mid','2 round 1','grin 1.3',{}],
  aurorajelly:['Kutup Denizanası','element','lazy','dome slime light','2 round 1','o 0.7',{tn:'6 1.4 0.6'}],
  shardling:['Kırıkçık','golem','aggressive','sphere crystal light','2 slit 1','grin 0.8',{}],
  frostspirit:['Ayaz Ruhu','element','proud','cloud snow light','2 round 1','smile 0.8',{acc:['crown']}],
  inkblot:['Mürekkep Lekesi','blob','chaotic','drop slime mid','3 round 1','o 1',{pal:{b:'#3a2a5a',a:'#5ad0ff'}}],
  quillbird:['Tüy Kalem Kuşu','bird','chaotic','long feather light','2 round 1','beak 0.9',{w:'feather 0.9',t:'fin 1.4'}],
  scrollworm:['Parşömen Kurdu','insect','lazy','segmented paper light','2 round 1.25','buck 0.8',{}],
  lexgolem:['Harf Golemi','golem','proud','angular paper heavy','2 round 0.9','stitched 1',{a:'hand 1.2 1.3',l:'2 0.35'}],
  lettersprite:['Harf Perisi','element','cheerful','sphere paper light','2 round 1.3','smile 0.8',{w:'insect 0.9'}],
  paperbat:['Kağıt Yarasa','beast','chaotic','angular paper light','2 round 1','fangs 0.8',{w:'bat 1.1',ear:'pointy'}],
  wickling:['Fitilcik','element','shy','pear wax light','2 round 1','o 0.8',{acc:['candle']}],
  runeorb:['Rün Küresi','eye','proud','sphere crystal mid','1 round 1.2','none 1',{acc:['halo']}],
  librarian:['Kütüphaneci','undead','proud','drop smoke light','2 round 1','stitched 0.8',{acc:['glasses'],a:'hand 0.8 0.8'}],
  bookmark:['Ayraç','reptile','cheerful','long paper light','2 round 0.8','o 0.6',{t:'fin 1.5'}],
  gremlin:['Gremlin','demon','chaotic','pear skin light','2 round 1.3','grin 1.1',{ear:'pointy',l:'2 0.3',a:'claw 0.7'}],
  hourglass:['Kum Saati','golem','lazy','pear crystal mid','2 round 0.9','none 1',{}],
  lavaslug:['Lav Sümüklüsü','element','lazy','long fire mid','2 round 1 stalks','smile 0.8',{}],
  cinderbird:['Kor Kuşu','bird','aggressive','pear fire light','2 slit 1','beak 1',{w:'flame 1'}],
  magmablob:['Magma Balçığı','blob','aggressive','drop slime heavy','2 slit 1','chomp 1.1',{pal:{b:'#ff6a2a',a:'#ffd84a'}}],
  salamander:['Ateş Semenderi','reptile','sneaky','long scale light','2 slit 1','grin 0.8',{t:'flame 1.2',l:'4 0.3'}],
  brimgolem:['Kükürt Golemi','golem','aggressive','angular rock heavy','2 slit 1','chomp 1.1',{a:'claw 1.2 1.4',l:'2 0.35',h:'2 0.3 0.8'}],
  fiend:['Zebani','demon','aggressive','spiky skin mid','2 slit 1.1','fangs 1.1',{w:'bat 1.3',h:'2 0.3 1'}],
  embers:['Kıvılcımlar','element','chaotic','cloud fire light','2 round 0.8','grin 0.7',{}],
  hellknight:['Cehennem Şövalyesi','demon','proud','angular metal heavy','2 socket 1','none 1',{acc:['armor','cape'],h:'2 0.5 1',a:'hand 1 1.2',l:'2 0.35'}],
  ashghost:['Kül Hayaleti','undead','lazy','drop smoke light','2 round 0.9','grin 0.9',{pal:{b:'#9a9090',a:'#ff8a2a'}}],
  lavaeye:['Lav Gözü','eye','aggressive','sphere fire mid','1 slit 1.4','none 1',{}],
  brimspider:['Kükürt Örümceği','insect','aggressive','spiky chitin mid','8 round 0.9','jaw 1',{l:'8 0.6'}],
  phoenix:['Anka','bird','proud','drop fire light','2 round 1','beak 1',{w:'flame 1.5',t:'flame 1.2'}],
  voidling:['Boşluk Yavrusu','blob','creepy','drop slime light','3 socket 1','smile 0.8',{}],
  starborn:['Yıldız Doğan','element','cheerful','star skin light','2 round 1','smile 0.8',{acc:['glow']}],
  horror:['Dehşet','eye','creepy','sphere skin heavy','6 round 1 scatter','chomp 1',{tn:'6 1.2 1'}],
  riftmoth:['Yarık Güvesi','insect','creepy','long chitin light','4 bug 0.8','proboscis 0.8',{w:'moth 1.8'}],
  monolith:['Monolit','golem','creepy','angular rock heavy','1 socket 1.2','none 1',{}],
  gazer:['Bakan Göz','eye','sneaky','sphere skin light','1 slit 1.3','fangs 0.8',{w:'bat 1'}],
  comet:['Kuyruklu Yıldız','element','aggressive','sphere fire light','2 slit 0.9','grin 0.8',{t:'flame 1.5'}],
  serpent:['Boşluk Yılanı','reptile','creepy','long scale mid','2 socket 1','fangs 1.1',{t:'spike 1.5 8'}],
  echo:['Yankı','element','shy','drop smoke light','3 round 1','o 0.8',{}],
  devourer:['Yutan','demon','aggressive','sphere skin heavy','4 round 0.9','chomp 1.6',{a:'claw 1 1.3',l:'2 0.35'}],
  glitch:['Bozukluk','element','chaotic','angular metal light','3 round 1','grin 1',{}],
  abysswhale:['Uçurum Balinası','sea','creepy','pear skin heavy','4 socket 0.8','chomp 1.3',{f:'side',t:'fin 1.2'}],
  // bosses
  slimeKing:['Balçık Kral','blob','proud','drop slime heavy','2 round 1.2','chomp 1.2',{acc:['crown'],tier:'boss',q:'fixCrown'}],
  shroomKing:['Mantar Kral','plant','proud','cloud plant heavy','3 round 1','grin 1.1',{acc:['shrooms'],a:'claw 1',l:'2 0.3',tier:'boss'}],
  lich:['Lich','undead','creepy','drop smoke mid','2 socket 1.2','grin 1.1',{acc:['crown','cape','staff'],a:'hand 1 1 up',tier:'boss'}],
  kraken:['Kraken','sea','aggressive','dome skin heavy','2 slit 1.2','chomp 1.2',{tn:'8 1.4 1.2',tier:'boss'}],
  yeti:['Yeti','beast','aggressive','sphere fur heavy','2 round 1.2','tusks 1.3',{h:'2 0.9 1',a:'claw 1 1.3',l:'2 0.35',tier:'boss'}],
  tome:['Lanetli Kitap','golem','creepy','angular paper heavy','8 round 1','chomp 1.2',{w:'bat 1.2',tier:'boss'}],
  demon:['İblis','demon','proud','spiky skin heavy','2 slit 1.2','chomp 1.2',{w:'bat 1.6',h:'2 0.4 1.3',t:'spike 1.3',a:'claw 1',l:'2 0.35',tier:'boss'}],
  voidEye:['Boşluk Gözü','eye','creepy','sphere skin heavy','8 round 1 stalks','grin 1',{tier:'boss'}]};
function msParseGenome(id,row){const [ad,arch,pers,body,eyes,mouth,x={}]=row,[shape,mat,weight]=body.split(' '),[en,et,es,ep,ev]=String(eyes).split(' '),[mt,msz]=mouth.split(' ');
  const G={id,ad,seed:msHash(id)%9973+1,tier:x.tier||'normal',arch,pers,body:{shape,mat,weight,size:1},eyes:{n:+en||0,type:et||'round',size:+es||1,place:ep&&ep!=='v'?ep:'face',veins:ev==='v'||ep==='v'},mouth:{type:mt,size:+msz||1}};
  if(x.w){const [t,s,n]=x.w.split(' ');G.wings={type:t,size:+s||1,n:+n||2};}
  if(x.a){const [t,l,th,pos]=x.a.split(' ');G.arms={tip:t,len:+l||1,th:+th||1,pos:pos||'side'};}
  if(x.l){const [n,l]=x.l.split(' ');G.legs={n:+n,len:+l};}
  if(x.t){const [tip,l,seg]=x.t.split(' ');G.tail={tip,len:+l||1,seg:+seg||0};}
  if(x.tn){const [n,l,th]=x.tn.split(' ');G.tentacles={n:+n,len:+l||1.2,th:+th||1};}
  if(x.h){const [n,cu,l]=x.h.split(' ');G.horns={n:+n,curl:+cu||0,len:+l||1};}
  if(x.an){const [l,t]=x.an.split(' ');G.antennae={len:+l||1,type:t||'ball'};}
  if(x.f)G.fins={dorsal:/dorsal|both/.test(x.f),side:/side|both/.test(x.f)};
  for(const k of ['acc','hair','ear','nose','pat','lure','pal'])if(x[k]!=null)G[k==='pat'?'pattern':k]=x[k];
  if(x.mv)G.move=x.mv;if(x.q)G.quirk=x.q;
  return G;}
const MS_GENOMES={};for(const id in MS_ROWS)MS_GENOMES[id]=msParseGenome(id,MS_ROWS[id]);
// every monster should have one thing that is clearly bigger or more than usual, so none looks ordinary
function msDominant(G){const r=[];if(G.wings&&G.wings.size>=1.3)r.push('büyük kanat');if(G.eyes&&G.eyes.n>=3)r.push(G.eyes.n+' göz');if(G.eyes&&G.eyes.size>=1.2)r.push('iri göz');
  if(G.mouth&&G.mouth.size>=1.2)r.push('dev ağız');if(G.tail&&G.tail.len>=1.2)r.push('uzun kuyruk');if(G.horns&&G.horns.len>=1)r.push('boynuz');if(G.tentacles)r.push('dokunaçlar');
  if(G.arms&&(G.arms.len>=1.1||G.arms.tip==='pincer'||G.arms.th>=1.2))r.push('güçlü kollar');if(G.legs&&G.legs.n>=6)r.push(G.legs.n+' bacak');if(G.antennae&&G.antennae.len>=1.1)r.push('uzun anten');
  if(G.acc&&G.acc.length)r.push(G.acc.join('+'));if(G.lure)r.push('ışık yemi');if(G.fins&&G.fins.dorsal)r.push('sırt yüzgeci');if(G.ear)r.push('kulaklar');
  if(G.body&&/spiky|star|crystal/.test(G.body.shape+G.body.mat))r.push('sivri gövde');if(G.body&&/slime|fire|smoke|crystal/.test(G.body.mat))r.push(G.body.mat);
  return r;}
// no two monsters may share archetype + body + eye type + mouth type
function msAudit(list){const seen={},dup=[],plain=[];for(const G of list){const k=[G.arch,msBodyKind(G.body),G.eyes.type,G.mouth.type].join('|');if(seen[k])dup.push([seen[k],G.id,k]);else seen[k]=G.id;if(!msDominant(G).length)plain.push(G.id);}return {dup,plain};}
