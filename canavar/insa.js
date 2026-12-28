// Build: node canavar/insa.js
// Inlines the monster studio (parcalar.js + studyo.js + genomlar.js) into lab.html, the studio plus oyun.js into index.html,
// and the random-dimension world plus the wizard (dunya/*.js) into index.html.
const fs=require('fs'),path=require('path'),D=__dirname,rd=f=>fs.readFileSync(path.join(D,f),'utf8');
const lib=['parcalar.js','studyo.js','bosslar.js','kimlik.js','kimlik2.js','patron.js','patron2.js','genomlar.js','hareket.js','yeni.js','yeni3.js','yeni2.js','patron3.js','kalinti.js','olum.js','adim.js'].map(rd).join('\n');
// the lab
const LF=path.join(D,'lab.html');let lab=fs.readFileSync(LF,'utf8');
const a=lab.indexOf('<!--LIB-->'),b=lab.indexOf('<!--/LIB-->');
const block='<!--LIB--><script>\n'+lib.replace(/<\/script/gi,'<\\/script')+'\n</script><!--/LIB-->';
if(a>=0&&b>a)lab=lab.slice(0,a)+block+lab.slice(b+'<!--/LIB-->'.length);
else lab=lab.replace(/<script src="parcalar\.js"><\/script>\s*<script src="studyo\.js"><\/script>\s*<script src="genomlar\.js"><\/script>/,()=>block);
fs.writeFileSync(LF,lab);
// the game
const GF=path.join(D,'..','index.html');let h=fs.readFileSync(GF,'utf8');
const s0=h.indexOf('/* ================= MONSTER STUDIO'),s1=h.indexOf('/* ================= SOUND: procedural Web Audio.');if(s0<0||s1<s0)throw new Error('studio markers not found in index.html');
h=h.slice(0,s0)+'/* ================= MONSTER STUDIO (built from canavar/*.js by canavar/insa.js; edit those files, not this block) */\n'+lib+'\n'+rd('aileler.js')+'\n'+rd('patronkayit.js')+'\n'+rd('oyun.js')+'\n'+h.slice(s1);
const world=['boyut.js','isik.js','sahne.js','bitki.js','nesne.js','otur.js','gecen.js','gecit.js','asili.js','asili2.js','yerde.js','gecen2.js','yangin.js','esya.js','canli.js','ressam.js','diyar.js','diyar2.js','patronyol.js','saray.js','patronyuva.js','patronesya.js','patroncan.js','ayicik.js','robotlar.js','saatler.js','gok.js','orumcek.js','goz.js','yumurta.js','zemin.js','kazi.js','inis.js','sesler.js','etki.js','ofke.js','patronguc.js','patronev.js','patronsavas.js','patronmuhur.js','patronoyun.js','patronatis.js','patronduello.js','patrongiris.js','buyuler.js','binek.js','noel.js','muzik.js','ejder.js','gecisler.js','gecisler2.js','kalan.js','meteor.js','asansor.js','kaset.js','olay.js','tur.js','tur2.js','tur3.js','damla.js','saldiri.js','ufo.js','firtina.js','cekic.js','buyucu.js','odul.js','kart.js','bayrak.js','skor.js','morg.js','kapanis.js'].map(f=>fs.readFileSync(path.join(D,'..','dunya',f),'utf8')).join('\n');
const w0=h.indexOf('/* ================= WORLD: random dimensions'),w1=h.indexOf('/* ================= END WORLD */');if(w0<0||w1<w0)throw new Error('world markers not found in index.html');
h=h.slice(0,w0)+world+'\n'+h.slice(w1);
// the band: instruments and pieces in place of the MUSIC block, the funny effects right before the hooks
const band=(from,to,L)=>{const a=h.indexOf(from),b=h.indexOf(to);if(a<0||b<a)throw new Error('sound markers not found in index.html');h=h.slice(0,a)+L.map(f=>fs.readFileSync(path.join(D,'..','dunya',f),'utf8')).join('\n')+'\n'+h.slice(b);};
if(h.includes('/* ================= MUSIC: dark, tense'))h=h.replace('/* ================= MUSIC: dark, tense',"/* ================= THE BAND'S INSTRUMENTS\n   ");
band("/* ================= THE BAND'S INSTRUMENTS",'/* ================= SOUND CATALOGUE',['calgi.js','orkestra.js']);
band('/* ================= SOUND, the funny pass','/* ================= SOUND HOOKS',['efekt.js','savasses.js','adimses.js']);
fs.writeFileSync(GF,h);console.log('lab.html and index.html built');
