/* ---------- who is playing and how they rank. nick and flag are kept in this browser; each mode has its own table with one
   row for a run, so a good player stands in it as often as they earned it: the same nick under another flag is another player, and a row never changes its flag. in the
   shared store an account has one document a mode: its best run, and its other runs in o. where the page has a shared store (oyunEvi.use('db')) the table is everyone's, otherwise it
   is the table of this device: same screen, no error. everything read from the store is treated as untrusted ---------- */
// a player is a nick and a flag together
const sbWho=q=>q.f+'|'+q.n,sbRun=q=>sbWho(q)+'|'+q.s,pfWho=()=>(PF.f||'x1')+'|'+PF.n;
const SB_MODES=['classic','learn','pack','text'],SB_MAX=200,NICK_MAX=20;
const nickClean=s=>[...String(s??'').normalize('NFC').replace(/[\p{C}\p{Zl}\p{Zp}]/gu,'').replace(/(\p{M}{2})\p{M}+/gu,'$1').replace(/\s+/g,' ').trimStart()].slice(0,NICK_MAX).join('');
// a nick has no spaces in it, nor letters that only look like one. rows written before this rule keep theirs
const nickType=s=>nickClean(String(s??'').replace(/[\s\u115f\u1160\u2800\u3164\uffa0]+/g,''));
const PF=(()=>{let p={};try{p=JSON.parse(store.get('typist.profile')||'{}')||{};}catch(e){}return {n:nickType(p.n),f:isFlag(p.f)?p.f:null};})();
const hasNick=()=>[...PF.n].length>=2;
const sbInt=(v,m)=>{v=Math.round(+v);return Number.isFinite(v)?clamp(v,0,m):0;};
// a row as it may be shown, or null
function sbRow(id,d){if(!d||typeof d!=='object')return null;const n=nickClean(typeof d.n==='string'?d.n:'').trim(),s=sbInt(d.s,1e9);return n&&s?{id:String(id),n,f:isFlag(d.f)?d.f:'x1',s,w:sbInt(d.w,400),a:sbInt(d.a,100),v:/^[A-Z>\-]{0,8}$/.test(d.v)?d.v:''}:null;}
// every run in one account's document
const SB_RUNS=20;function sbRows(id,d){const L=[sbRow(id,d)];if(d&&Array.isArray(d.o))for(const q of d.o.slice(0,SB_RUNS-1))L.push(sbRow(id,q));const seen=new Set();return L.filter(q=>q&&!seen.has(sbRun(q))&&seen.add(sbRun(q)));}
const sbKey=m=>'typist.sb.'+m,sbSort=L=>L.sort((a,b)=>b.s-a.s||(a.n<b.n?-1:1));
// rows kept in this browser carry a seal, so a number typed into the storage by hand is not taken. rows from before the seal get one, once
const SB_OLD=Date.UTC(2027,2,1);
function sbSeal(m,r){let a=0x9e3779b9^m.length*7919,b=0x5bd1e995;for(const ch of ['laughs at you',m,r.n,r.f,r.s,r.w,r.a,r.v,'gum'].join('\u0007')){const c=ch.codePointAt(0);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677);a^=b>>>13;b^=a>>>11;}return ((a>>>0).toString(36)+(b>>>0).toString(36));}
function sbLocal(m){try{const L=JSON.parse(store.get(sbKey(m))||'[]')||[],old=!store.get('typist.sb.seal')&&Date.now()<SB_OLD;return sbSort(L.map(d=>{const r=sbRow('n:'+(d&&d.f)+(d&&d.n),d);return r&&(old||d.k===sbSeal(m,r))?r:null;}).filter(Boolean));}catch(e){return [];}}
const sbLocalSave=(m,L)=>store.set(sbKey(m),JSON.stringify(sbSort(L).slice(0,50).map(({id,...d})=>({...d,k:sbSeal(m,d)}))));
if(!store.get('typist.sb.seal')){const all=SB_MODES.map(m=>[m,sbLocal(m)]);for(const [m,L] of all)if(L.length)sbLocalSave(m,L);store.set('typist.sb.seal','1');}
function sbLocalPut(m,r){const L=sbLocal(m);if(!L.some(q=>sbRun(q)===sbRun(r)))sbLocalSave(m,[...L,r]);}
const sbVariant=()=>S.mode==='learn'?(S.src+'>'+S.tgt).toUpperCase():S.mode==='pack'?'':String(S.lang).toUpperCase();
// best runs from before anyone had a nick: handed once to the first nick this browser gets, the highest of each mode
function sbHeir(){if(!hasNick()||store.get('typist.sb.heir')||Date.now()>SB_OLD)return;try{for(const m of SB_MODES){const p='typist.best.'+m+'.';let s=0,v='';for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!k.startsWith(p))continue;const q=+localStorage.getItem(k)||0;if(q>s){s=q;v=k.slice(p.length).split('.')[0];}}
    if(s>0)sbLocalPut(m,sbRow('',{n:PF.n,f:PF.f,s,w:0,a:0,v:m==='pack'?'':v.replace('-','>').toUpperCase()}));}store.set('typist.sb.heir','1');}catch(e){}}
// the shared store, asked for once; null when this page has none
let SB_DB=null;function sbStore(){if(!SB_DB)SB_DB=(async()=>{if(!window.oyunEvi)return null;const [db,u]=await Promise.all([oyunEvi.use('db'),oyunEvi.use('user')]);if(!db)return null;let id=null;try{id=u&&await u.id();}catch(e){}return {db,id};})().catch(()=>null);return SB_DB;}
let SB_RO=false;const SB_F={},SB_C={},SB_W={};// last answer for each mode; write in progress for each mode
const sbLate=(p,ms)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('late')),ms))]);
// what is known right now: the shared rows if they came, with one row picked out as me: the run just played, or this player's best
function sbView(m,run){const L=sbLocal(m),mine=run||(hasNick()?L.find(q=>sbWho(q)===pfWho()):null),C0=SB_C[m];let rows,me=null;
  if(C0&&C0.rows){const own=C0.rows.filter(q=>q.id===C0.id&&sbWho(q)===pfWho()).sort((a,b)=>b.s-a.s),R=run?own.find(q=>q.s===run.s):own[0],R1=R&&(run||SB_API||!mine||R.s>=mine.s)?R:null;rows=C0.rows.filter(q=>q!==R1).map(q=>own.includes(q)?{...q,own:1}:q);me=R1?{...R1}:mine&&(!SB_API||mine.ok)?{...mine}:null;}
  else{rows=L.filter(q=>q!==mine&&!(run&&sbRun(q)===sbRun(run))).map(q=>sbWho(q)===pfWho()?{...q,own:1}:q);me=mine?{...mine}:null;}
  if(me){me.me=1;rows=[...rows,me];}
  rows.sort((a,b)=>b.s-a.s||(b.me?1:0)-(a.me?1:0));const i=rows.findIndex(q=>q.me);return {rows,i,shared:!!(C0&&C0.rows),far:!!(C0&&C0.full&&i>=SB_MAX),wait:(SB_API||!!window.oyunEvi)&&!C0&&!SB_F[m]};}
// fetch the table of one mode and hand in this player's best if the table does not have it yet
async function sbSync(m,force){if(SB_API)return sbSyncApi(m,force);const st=await sbLate(sbStore(),10000).catch(()=>null);if(!st){SB_F[m]=1;return;}const C0=SB_C[m];if(!force&&C0&&performance.now()-C0.t<15000)return;
  if(SB_W[m])return SB_W[m];
  return SB_W[m]=(async()=>{const col=st.db.collection('sb-'+m);
    const snap=await sbLate(col.orderBy('s','desc').limit(SB_MAX).get(),10000);const rows=snap.docs.flatMap(d=>sbRows(d.id,d.data()));
    let own=rows.filter(r=>r.id===st.id),sure=own.length>0;if(st.id&&!sure){const d=await sbLate(col.doc(st.id).get(),10000);own=d.exists?sbRows(st.id,d.data()):[];sure=!(d.metadata&&d.metadata.fromCache);rows.push(...own);}
    SB_C[m]={rows,id:st.id,t:performance.now(),full:snap.docs.length>=SB_MAX};
    // the best runs this account and this browser know; the nick in use is never the one left out
    if(st.id&&hasNick()&&sure&&!SB_RO){const M=new Map(own.map(q=>[sbRun(q),q]));for(const q of sbLocal(m))if(!M.has(sbRun(q)))M.set(sbRun(q),{...q,id:st.id});
      let L=sbSort([...M.values()]);if(L.length>SB_RUNS){const me=L.find(q=>sbWho(q)===pfWho());L=L.slice(0,SB_RUNS);if(me&&!L.includes(me))L[SB_RUNS-1]=me;}
      const dirty=L.some(q=>!own.some(o=>sbRun(o)===sbRun(q)));
      if(dirty&&L.length){const bare=({id,...d})=>d,d=bare(L[0]);if(L.length>1)d.o=L.slice(1).map(bare);try{await sbLate(col.doc(st.id).set(d),10000);SB_C[m].rows=[...rows.filter(q=>q.id!==st.id),...L];}catch(e){if(e&&e.code==='invalid_argument')SB_RO=true;}}}
  })().catch(()=>{}).finally(()=>{SB_W[m]=null;SB_F[m]=1;});}
/* ----- typ.ist: the table lives on the site's own server (sunucu/). a run asks for a ticket when it starts and hands in its log when it
   ends; the server counts the score from the log. nothing kept in this browser is ever sent as a score ----- */
const SB_API=/(^|\.)typ\.ist$/.test(location.hostname)||(location.port==='8787'&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname));
const NET=typeof fetch==='function'?fetch.bind(window):null;
// who this browser is, for the server only: the table shows a mark made from it, never the key
const sbSecret=()=>{let k=store.get('typist.key');if(!/^[0-9a-f]{32}$/.test(k||'')){k=[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');store.set('typist.key',k);}return k;};
const sbAsk=(path,body)=>sbLate(NET('/api/'+path,body?{method:'POST',headers:{'content-type':'application/json','x-key':sbSecret()},body:JSON.stringify(body)}:{headers:{'x-key':sbSecret()}}).then(r=>r.ok?r.json():Promise.reject(new Error(r.status))),12000);
function sbStart(g){if(!SB_API)return;const m=S.mode;let left=3;const go=()=>sbAsk('run',{m}).then(r=>{g.ticket=r.t;}).catch(()=>{if(--left&&G===g&&g.state!=='over')setTimeout(go,3000);});go();}
async function sbHand(g,m,row){if(!g.ticket)return true;const b={t:g.ticket,m,n:row.n,f:row.f,v:row.v,s:row.s,ms:KEEP.ms(),log:KEEP.log()};
  for(let i=0;i<3;i++){try{const ok=(await sbAsk('score',b)).ok;if(ok)row.ok=1;return ok;}catch(e){await new Promise(r=>setTimeout(r,1500*(i+1)));}}return true;}
async function sbSyncApi(m,force){if(SB_W[m])return SB_W[m];const C0=SB_C[m];if(!force&&C0&&performance.now()-C0.t<15000)return;
  return SB_W[m]=(async()=>{const d=await sbAsk('board?m='+m);const rows=(Array.isArray(d.rows)?d.rows:[]).map(q=>sbRow(q&&q.id,q)).filter(Boolean);SB_C[m]={rows,id:String(d.id),t:performance.now(),full:!!d.full};})().catch(()=>{}).finally(()=>{SB_W[m]=null;SB_F[m]=1;});}
/* ----- drawing the table ----- */
// first three places: an eyeball on a coloured cup, crowned, squinting and weeping
const SB_CUP=i=>{const c=[['#ffe27a','#f0a820','#a8620c'],['#f2f4ff','#b0b6d4','#646a92'],['#ffb98a','#cf6f3a','#7c3414']][i];return `<svg viewBox="0 0 40 40" class="cup" aria-hidden="true"><g stroke="#14081f" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M9 20C1 19 2 28 11 28M31 20c8-1 7 8-2 8" fill="none" stroke-width="5.4"/><path d="M9 20C1 19 2 28 11 28M31 20c8-1 7 8-2 8" fill="none" stroke="${c[1]}" stroke-width="2"/><path d="M8 18h24c0 9-4 14-9 15l2 4H15l2-4c-5-1-9-6-9-15z" fill="${c[1]}"/><path d="M11 21c1 6 3 9 6 10" fill="none" stroke="${c[0]}" stroke-width="2"/><circle cx="20" cy="15.500" r="9.500" fill="#fff8ea"/><circle cx="${i===1?22:20}" cy="${i===2?18:16}" r="4.600" fill="${['#7ddc3a','#59b7ff','#ff5a7a'][i]}"/><path d="M12 12l3 1.500M28 11l-3 2.500M27 21l-2-1.500" stroke="#e0284a" stroke-width="1.100" fill="none"/></g><circle cx="${i===1?22:20}" cy="${i===2?18:16}" r="2.100" fill="#14081f"/><circle cx="18.500" cy="14" r="1.200" fill="#fff"/>${i===0?`<path d="M11.500 8.500L10 1l5.500 3.500L20 0l4.500 4.500L30 1l-1.500 7.500q-8.500-3-17 0z" fill="${c[0]}" stroke="#14081f" stroke-width="2" stroke-linejoin="round"/><circle cx="20" cy="4.800" r="1.200" fill="#e0284a"/>`:i===1?`<path d="M10.500 14c1-10 18-10 19 0-6-3.500-13-3.500-19 0z" fill="${c[2]}" stroke="#14081f" stroke-width="2"/>`:`<path d="M15 24q-2.500 5 0 6 2.500-1 0-6z" fill="#7fd4ff" stroke="#14081f" stroke-width="1.200"/>`}</svg>`;};
const SB_SLEEP=`<svg viewBox="0 0 120 80" class="sleep" aria-hidden="true"><g stroke="#14081f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="60" cy="72" rx="34" ry="5" fill="#14081f" stroke="none" opacity=".4"/><path d="M36 60c-8 6-12 4-16 10M84 60c8 6 12 4 16 10M48 68c-2 4-6 4-8 6M72 68c2 4 6 4 8 6" fill="none" stroke="#e0557a" stroke-width="4"/><circle cx="60" cy="44" r="27" fill="#fff6e6"/><path d="M33 44a27 27 0 0 1 54 0q-27 15-54 0z" fill="#b8629a"/><path d="M33 44q27 15 54 0" fill="none"/><path d="M40 50l-3 6M50 54l-2 7M60 55v7M70 54l2 7M80 50l3 6" stroke-width="2.400"/><path d="M44 26q8-7 17-6" stroke="#e6a0c8" fill="none"/></g></svg>`;
const sbNum=n=>n.toLocaleString(S.ui||GUESS);
function sbHtml(m,N,run){const V=sbView(m,run),R=V.rows;let idx=[];if(V.i<N)idx=Array.from({length:N},(_,i)=>i);else{const a=N-4;idx=Array.from({length:a},(_,i)=>i);idx.push(-1,V.i-1,V.i,V.i+1);}
  const row=i=>{if(i<0)return '<li class="gap" aria-hidden="true">•••</li>';const r=R[i];if(!r)return `<li class="none"><span class="p">${i+1}</span></li>`;return `<li class="${r.me?'me':r.own?'own':''}" style="--i:${Math.min(i,N)}"><span class="p">${i<3?SB_CUP(i)+`<i class="vh">${i+1}</i>`:V.far&&r.me?SB_MAX+'+':i+1}</span>${flagOf(r.f,27)}<span class="n">${esc(r.n)}</span>${r.v?`<small>${esc(r.v.replace('>','→'))}</small>`:''}<b>${sbNum(r.s)}</b></li>`;};
  return `<div class="sbh"><b>TOP</b><span>${esc(tr('m_'+m))}</span></div>${R.length?`<ol>${idx.map(row).join('')}</ol>`:SB_SLEEP}`;}
// a long nick is made smaller until it fits its row, and only then broken into two lines
function sbFit(el){for(const q of el.querySelectorAll('.n')){q.style.fontSize='';q.classList.remove('two');const w=q.clientWidth,f=w/q.scrollWidth;if(!w||f>=1)continue;const z=parseFloat(getComputedStyle(q).fontSize)*f*0.985;if(z>=11.5)q.style.fontSize=z.toFixed(1)+'px';else q.classList.add('two');}}
addEventListener('resize',()=>document.querySelectorAll('.sb').forEach(sbFit));
function sbShow(el,m,N,after,run){if(!el)return;sbHeir();const paint=()=>{if(el._m!==m)return;const h=sbHtml(m,N,run);if(el._h!==h){el._h=h;el.innerHTML=h;sbFit(el);requestAnimationFrame(()=>sbFit(el));}if(after)after(sbView(m,run));};el._m=m;el._h=null;paint();sbSync(m,!!after).then(paint);}
/* ----- the end of a run ----- */
function sbFinish(g){const m=S.mode,acc=g.correct+g.wrong?Math.round(100*g.correct/(g.correct+g.wrong)):0,wpm=g.playTime>5?Math.round((g.correct/5)/(g.playTime/60)):0;
  const row=hasNick()&&!g.cheat&&g.score>0?sbRow('',{n:PF.n,f:PF.f,s:g.score,w:wpm,a:acc,v:sbVariant()}):null;if(row)sbLocalPut(m,row);
  const el=$('overRank');el.className='orank';el.innerHTML='';let last=null;
  const shame=()=>{el.innerHTML='<span class="rk"><b>☠ CHEAT</b></span>';el.classList.add('on','no');};if(g.cheat)shame();
  // the server has the last word on the run; the table is asked for after it has spoken
  if(SB_API&&row&&!g._sent){g._sent=1;SB_C[m]=null;SB_F[m]=0;SB_W[m]=sbHand(g,m,row).then(ok=>{SB_W[m]=null;if(!ok){g.cheat=true;if(G===g)shame();}return sbSyncApi(m,true);});}
  sbShow($('overBoard'),m,10,V=>{if(g.cheat)return;if(V.i<0||V.wait||G!==g){el.innerHTML='';return;}const k=V.far?SB_MAX+'+':String(V.i+1),up=V.i>0&&!V.far?V.rows[V.i-1]:null,key=k+(up?up.s+up.n:'');if(key===last)return;const first=last===null;last=key;
    el.innerHTML=`<span class="rk">${V.i<3&&!V.far?SB_CUP(V.i):''}<b><i>#</i><span class="roll">${k}</span></b></span>${up?`<span class="nx">▲ ${sbNum(up.s-V.rows[V.i].s+1)} ${flagOf(up.f,18)} ${esc(up.n)}</span>`:''}`;el.classList.add('on');
    if(first){const q=el.querySelector('.roll'),t0=performance.now();SFX.rank(V.i);{const f=()=>{const u=(performance.now()-t0)/750;if(!q.isConnected)return;if(u>=1){q.textContent=k;el.classList.add('hit');return;}q.textContent=[...k].map(c=>/\d/.test(c)?Math.floor(Math.random()*10):c).join('');requestAnimationFrame(f);};f();}}
  },g.cheat?null:row);}
/* ----- the toe tag: nick and flag ----- */
function profOpen(){screen='prof';$('menu').classList.add('hidden');const inp=$('nickIn');let f=PF.f||flagGuess();inp.value=PF.n;$('profOk').textContent=tr('next')+' →';
  const show=()=>{const n=nickType(inp.value);$('profOk').disabled=[...n.trim()].length<2;$('tagFlag').innerHTML=flagOf(f,64);{const s=n.trim()||'???',b=$('tagNick');b.textContent=s;b.style.fontSize='';const f=b.clientWidth/b.scrollWidth;if(f<1)b.style.fontSize=`calc(var(--u)*${(34*f*0.98).toFixed(1)})`;inp.style.fontSize='';const v=inp.clientWidth/inp.scrollWidth;if(v<1)inp.style.fontSize=(parseFloat(getComputedStyle(inp).fontSize)*v*0.97).toFixed(1)+'px';}MORG.wake([...n.trim()].length>1,[...n.trim()].length);$('tagLand').textContent=f[0]==='x'?'\u00a0':flagName(f);};
  const box=$('flagBox');box.innerHTML='';for(const k of flagList()){const b=document.createElement('button');b.type='button';b.dataset.f=k;b.title=flagName(k);b.setAttribute('aria-label',flagName(k));b.setAttribute('aria-pressed',k===f);b.innerHTML=flagOf(k,39);b.onclick=()=>{f=k;box.querySelectorAll('[aria-pressed=true]').forEach(q=>q.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');show();MORG.flag(b);inp.focus({preventScroll:true});};box.appendChild(b);}
  inp.oninput=()=>{const c=nickType(inp.value);if(c!==inp.value){const at=nickType(inp.value.slice(0,inp.selectionStart)).length;inp.value=c;inp.setSelectionRange(at,at);}show();MORG.key();};
  $('profForm').onsubmit=ev=>{ev.preventDefault();const n=nickType(inp.value);if([...n].length<2)return;MORG.done(()=>{
    PF.n=n;PF.f=f;store.set('typist.profile',JSON.stringify(PF));sbHeir();for(const m of SB_MODES)if(SB_C[m])SB_C[m].t=-1e9;$('prof').classList.add('hidden');screen='menu';$('menu').classList.remove('hidden');renderMenu();});};
  $('prof').onkeydown=ev=>{ev.stopPropagation();if(ev.key==='Escape'&&hasNick())MORG.duck(()=>{$('prof').classList.add('hidden');screen='menu';$('menu').classList.remove('hidden');renderMenu();});};
  $('prof').classList.remove('hidden');MORG.open();show();const on=box.querySelector('[aria-pressed=true]');if(on)box.scrollTop=on.offsetTop-box.clientHeight/2+on.offsetHeight/2;setTimeout(()=>inp.focus({preventScroll:true}),60);}
function nickChip(){const b=$('nickBtn');if(!b)return;b.hidden=!hasNick();b.innerHTML=flagOf(PF.f,20)+' <span>'+esc(PF.n)+'</span> ✎';}
Object.assign(SFX,{
  // the drum of the rank rolling, then a cheer from one small creature: proud at the top, disappointed further down
  rank(i){if(!SFX.on())return;const d=AU.out('sfx',{v:0.3,rev:0.2}),t=AU.now();for(let k=0;k<9;k++)AU.tone(d,{t:t+k*0.08,f:300+k*28,type:'triangle',a:0.002,d:0.04,v:0.16});AU.tone(d,{t:t+0.76,f:150,f2:62,gl:0.06,type:'sine',a:0.002,d:0.2,v:0.5});
    SFX.voice(d,i<3?{t:t+0.84,f:330,fm:560,f2:480,a:'i',b:'a',d:0.36,v:0.16,growl:0,size:0.6}:{t:t+0.84,f:300,fm:240,f2:150,a:'u',b:'o',d:0.42,v:0.14,growl:8,size:0.7});}
});
