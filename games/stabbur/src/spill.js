// Stabbur: menyer, styring, lyd og lagring
import {Spill,RUTER} from './motor.js';
import {Bot} from './bot.js';
import {Bilde,FARGE} from './bilde.js';
import {STEDER} from './steder.js';
import {Musikk,tempo} from './musikk.js';
const $=i=>document.getElementById(i),KEY='stabbur1',tall=n=>Math.round(n).toLocaleString('nb-NO').replace(/[\s\u00a0\u202f]/g,'\u00a0'),tid=t=>{const m=t/60|0,s=t-m*60;return m+':'+(s<10?'0':'')+(Math.floor(s*10)/10).toFixed(1).replace('.',',')};
let L={lyd:1,mus:1,modus:'maraton',niv:1,hint:0,topp:{maraton:[],sprint:[]},lagret:null};
try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&o.topp)L={...L,...o,topp:{...L.topp,...o.topp}}}catch(e){}
const lagre=()=>{try{localStorage.setItem(KEY,JSON.stringify(L))}catch(e){}};
const rolig=matchMedia('(prefers-reduced-motion:reduce)').matches;
let bilde;try{bilde=new Bilde($('lerret'),rolig)}catch(e){$('feil').hidden=false;throw e}
let modus='meny',s=null,demo=null,bot=new Bot(.13),nedtelling=0,sist=0,demoVent=0,vist={};

// Lyd: korte tretoner laget i nettleseren
let A=null,ut=null,stoy=null,mu=null;
function lydPaa(){if(!L.lyd&&!L.mus)return;try{if(!A){A=new(window.AudioContext||window.webkitAudioContext)();ut=A.createDynamicsCompressor();const g=A.createGain();g.gain.value=.55;ut.connect(g).connect(A.destination);stoy=A.createBuffer(1,A.sampleRate*.3,A.sampleRate);const d=stoy.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/A.sampleRate*22)}if(A.state==='suspended')A.resume()}catch(e){}}
// Musikken går bare mens du spiller, og tempoet følger nivået
function musikk(fraStart){if(!L.mus||!A||modus!=='spill'||!s||s.slutt)return mu?.stopp();try{mu||(mu=new Musikk(A,ut));mu.bpm=tempo(s.niv,s.modus==='sprint');mu.start(fraStart)}catch(e){}}
function tone(f,l,v,type='triangle',naar=0,til=0){if(!A||!L.lyd)return;const t=A.currentTime+naar,o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(til)o.frequency.exponentialRampToValueAtTime(til,t+l);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+l);o.connect(g).connect(ut);o.start(t);o.stop(t+l+.02)}
function dunk(f,v,k=900){if(!A||!L.lyd)return;const t=A.currentTime,b=A.createBufferSource(),fl=A.createBiquadFilter(),g=A.createGain();b.buffer=stoy;fl.type='lowpass';fl.frequency.value=k;g.gain.value=v;b.connect(fl).connect(g).connect(ut);b.start(t);tone(f,.13,v,'sine',0,f*.6)}
const SKALA=[392,440,494,587,659,784,880,988,1175,1319];
const lyder={flytt:()=>tone(330,.035,.07),vri:()=>tone(494,.05,.09,'triangle',0,560),satt:()=>dunk(150,.32),slipp:()=>dunk(105,.6,1500),hold:()=>{tone(440,.06,.1);tone(587,.08,.1,'triangle',.05)},
 rens:e=>{if(!e.n)return tone(740,.18,.16);const n=e.n===4||e.tv?6:e.n+1,f=Math.min(4,Math.max(0,e.kombo));for(let i=0;i<n;i++)tone(SKALA[Math.min(9,i+f)],.22,.2,'triangle',i*.055);if(e.n===4||e.tomt){dunk(80,.6,500);tone(196,.5,.2,'sine')}},
 nivaa:()=>[587,784,988].forEach((f,i)=>tone(f,.25,.2,'triangle',.1+i*.09)),slutt:e=>(e.h==='maal'?[587,784,988,1175]:[392,330,262,196]).forEach((f,i)=>tone(f,.4,.22,'triangle',i*.14))};
const rist=n=>{try{navigator.vibrate?.(n)}catch(e){}};

// Brikker i Hold og Neste
const lys=(c,f)=>'#'+[1,3,5].map(i=>Math.min(255,Math.round(parseInt(c.slice(i,i+2),16)*(f>1?1:f)+(f>1?255*(f-1):0))).toString(16).padStart(2,'0')).join('');
function svg(k){if(!k)return '<svg viewBox="0 0 40 20" aria-hidden="true"></svg>';const r=RUTER[k][0],xs=r.map(q=>q[0]),ys=r.map(q=>q[1]),x0=Math.min(...xs),y1=Math.max(...ys),w=Math.max(...xs)-x0+1,h=y1-Math.min(...ys)+1,c=FARGE[k];
 return `<svg viewBox="${(w*10-40)/2} ${(h*10-20)/2} 40 20" aria-hidden="true">`+r.map(([x,y])=>{const X=(x-x0)*10,Y=(y1-y)*10;return `<path d="M${X+.3} ${Y+.3}h9.400v9.400h-9.400z" fill="${lys(c,.68)}"/><path d="M${X+.3} ${Y+.3}h9.400l-1.300 1.500h-6.800z" fill="${lys(c,1.4)}"/><path d="M${X+1.6} ${Y+1.8}h6.800v6.400h-6.800z" fill="${c}"/><path d="M${X+3.3} ${Y+3.4}h3.400v3.200h-3.400z" fill="${lys(c,.84)}"/>`}).join('')+'</svg>'}

function vis(...a){for(const i of['meny','spill','stopp','slutt','topp'])$(i).hidden=!a.includes(i);maalFelt()}
function maalFelt(straks){const e=$(modus==='meny'?'mfelt':'felt').getBoundingClientRect(),m=modus==='meny',st=innerHeight>=innerWidth,o=m?3.4:st?.5:.55,u=m?.9:st?.75:.3,c=Math.max(4,Math.min(e.width/11.7,e.height/(20+o+u))),x=e.left+(e.width-11.7*c)/2+.85*c,y=e.top+(e.height-(20+o+u)*c)/2+o*c;bilde.sett({x,y,c},straks);bilde.plasser();rute=c;for(const [i,h] of[['pop',5.2],['nedt',9],['hint',11]]){$(i).style.left=x+5*c+'px';$(i).style.top=y+h*c+'px'}}
let rute=20;
const stedNr=n=>(n-1)%STEDER.length;
function oppdaterHud(tving){if(tving)vist={};const sett=(i,v)=>{if(vist[i]!==v){vist[i]=v;$(i).textContent=v}};sett('po',tall(s.poeng));sett('hvor',s.modus==='sprint'?'40 linjer':STEDER[stedNr(s.niv)].navn);
 if(s.modus==='sprint'){sett('t1n','Igjen');sett('t1',''+Math.max(0,40-s.linjer));sett('t2n','Tid');sett('t2',tid(s.t).slice(0,-2))}else{sett('t1n','Nivå');sett('t1',''+s.niv);sett('t2n','Linjer');sett('t2',''+s.linjer)}
 if(vist.hold!==s.hold){vist.hold=s.hold;$('hS').innerHTML=svg(s.hold)}$('holdB').classList.toggle('brukt',s.holdt);
 const n=s.neste.slice(0,5).join('');if(vist.neste!==n){vist.neste=n;$('nesteB').innerHTML='<span>Neste</span>'+s.neste.slice(0,innerHeight>=innerWidth?3:5).map(svg).join('')}}
function pop(t,klasse=''){const d=document.createElement('div');d.className=klasse;d.innerHTML=t;$('pop').append(d);while($('pop').children.length>3)$('pop').firstChild.remove();setTimeout(()=>d.remove(),1450)}
const NAVN=['','Enkel','Dobbel','Trippel','Firer!'];
function hendelser(sp,ekte){for(const e of sp.ut){bilde.hendelse(e);if(!ekte)continue;lyder[e.type]?.(e);
  if(e.type==='ny'){drar&&(drar.brukt=true)}
  if(e.type==='slipp')rist(12);
  if(e.type==='rens'){rist(e.n===4?[25,30,45]:20);const n=e.tv?(e.tv===1?'Liten T-vri':'T-vri')+(e.n?' '+NAVN[e.n].toLowerCase():''):NAVN[e.n];pop(`${n}<em>+${tall(e.po)}</em>`,e.n===4||e.tv&&e.n?'stor':'');if(e.tomt)pop('Tomt stabbur!','stor');if(e.kombo>0||e.b2b)pop([e.kombo>0?`Kombo ×${e.kombo+1}`:'',e.b2b?'Stor på rad ×1,5':''].filter(Boolean).join(', '))}
  if(e.type==='nivaa'){pop(`Nivå ${e.niv}: ${STEDER[stedNr(e.niv)].navn}`,'nytt');bilde.settSted(stedNr(e.niv));if(mu)mu.bpm=tempo(e.niv,false)}
  if(e.type==='slutt'){mu?.stopp(.25);L.lagret=null;lagre();rist(60);const sp0=s;setTimeout(()=>{if(s===sp0&&modus==='spill')ferdig()},e.h==='maal'?500:1300)}}sp.ut.length=0}

function start(fra){lydPaa();s=fra||new Spill(L.modus,L.modus==='maraton'?L.niv:1);L.lagret=null;modus='spill';slippAlt();bilde.nytt();bilde.settSted(stedNr(s.niv));$('pop').textContent='';oppdaterHud(true);vis('spill');nedtelling=fra?1.5:0;$('hint').hidden=!!(fra||L.hint>1||!matchMedia('(pointer:coarse)').matches);if(!$('hint').hidden){L.hint++;nedtelling=0}lagre();document.activeElement?.blur();musikk(true)}
function meny(){modus='meny';mu?.stopp();slippAlt();s=null;demo=null;bilde.nytt();menyTekst();vis('meny');maalFelt()}
function menyTekst(){for(const b of document.querySelectorAll('[data-m]'))b.setAttribute('aria-pressed',b.dataset.m===L.modus);$('niva').hidden=L.modus!=='maraton';$('nT').textContent='Start på nivå '+L.niv;$('nS').textContent=STEDER[stedNr(L.niv)].navn;$('nN').disabled=L.niv<2;$('nO').disabled=L.niv>19;const g=L.lagret;$('forts').hidden=!g;if(g)$('forts').textContent=g.modus==='sprint'?`Fortsett, ${Math.max(0,40-g.linjer)} linjer igjen`:`Fortsett med ${tall(g.poeng)} poeng`;bilde.settSted(L.modus==='maraton'?stedNr(L.niv):0);lagre();maalFelt()}
function pause(){if(modus!=='spill'||!s||s.slutt)return;modus='pause';mu?.stopp();slippAlt();L.lagret=s.lagre();lagre();$('pT').textContent=s.modus==='sprint'?`${Math.max(0,40-s.linjer)} linjer igjen, ${tid(s.t)}`:`${tall(s.poeng)} poeng, ${s.linjer} linjer`;lydTekst();vis('spill','stopp');$('pForts').focus({preventScroll:true})}
function fortsett(){lydPaa();modus='spill';nedtelling=1.5;L.lagret=null;lagre();vis('spill');document.activeElement?.blur();musikk()}
const lydTekst=()=>{$('mus').setAttribute('aria-pressed',!!L.mus);$('lyd').setAttribute('aria-pressed',!!L.lyd)};
function ferdig(){modus='slutt';slippAlt();const sp=s.modus==='sprint',l=L.topp[s.modus],r={p:s.poeng,l:s.linjer,n:s.niv,t:s.t,d:Date.now()};let plass=0,gml=l[0];
 if(sp?s.slutt==='maal':s.poeng>0){l.push(r);l.sort(sp?(a,b)=>a.t-b.t:(a,b)=>b.p-a.p);l.length=Math.min(5,l.length);plass=l.indexOf(r)+1}lagre();
 $('sH').textContent=s.slutt==='maal'?'40 linjer er i hus!':'Stabburet er fullt';$('sP').textContent=plass===1&&gml?'Ny rekord!':plass===1?'Første plass på topplista.':plass?`Nummer ${plass} på topplista.`:sp&&s.slutt!=='maal'?`${Math.max(0,40-s.linjer)} linjer igjen.`:gml?`Rekorden er ${tall(gml.p)}.`:'';
 const rad=[];if(sp){rad.push(['Tid',tid(s.t)],['Poeng',tall(s.poeng)])}else rad.push(['Poeng',tall(s.poeng)]);rad.push(['Linjer',s.linjer]);if(!sp)rad.push(['Nivå',s.niv]);rad.push(['Firere',s.firere]);if(s.bestKombo>0)rad.push(['Beste kombo','×'+(s.bestKombo+1)]);if(!sp)rad.push(['Tid',tid(s.t)]);
 $('sL').innerHTML=rad.map(([a,b],i)=>`<dt${i?'':' class="sum"'}>${a}</dt><dd${i?'':' class="sum"'}>${b}</dd>`).join('');vis('spill','slutt');setTimeout(()=>{if(modus==='slutt')$('sIgjen').focus({preventScroll:true})},900)}
function visTopp(){const dato=d=>new Date(d).toLocaleDateString('nb-NO',{day:'numeric',month:'short'}),t=(h,r)=>`<table><tr>${h.map(q=>`<th>${q}</th>`).join('')}</tr>${r.map(q=>`<tr>${q.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</table>`,m=L.topp.maraton,p=L.topp.sprint;
 $('tL').innerHTML='<h3>Maraton</h3>'+(m.length?t(['Poeng','Linjer','Nivå','Dato'],m.map(q=>[tall(q.p),q.l,q.n,dato(q.d)])):'<p>Ingen resultater ennå.</p>')+'<h3>40 linjer</h3>'+(p.length?t(['Tid','Poeng','Dato'],p.map(q=>[tid(q.t),tall(q.p),dato(q.d)])):'<p>Kom i mål for å havne på lista.</p>')+'<p style="font-size:14px;margin-bottom:14px">Lagres bare i denne nettleseren.</p>';vis('meny','topp');$('tLukk').focus({preventScroll:true})}

// Styring. Holder du venstre eller høyre, går brikken videre etter et lite øyeblikk
const holdt=new Map();let retn=0,das=0,drar=null;const DAS=.16,ARR=.035;
const spiller=()=>modus==='spill'&&s&&!s.slutt&&nedtelling<=0;
function ned(k,kilde){if(modus!=='spill')return;lydPaa();if(!$('hint').hidden)$('hint').hidden=true;holdt.set(kilde,k);if(k==='v'||k==='h'){retn=k==='v'?-1:1;das=0;if(spiller())s.flytt(retn)}if(!spiller())return;if(k==='r+')s.vri(1);if(k==='r-')s.vri(-1);if(k==='s')s.slipp();if(k==='c')s.bytt();if(k==='n')s.ned();if(k!=='s')rist(5)}
function opp(kilde){const k=holdt.get(kilde);holdt.delete(kilde);if(k==='v'||k==='h'){const v=[...holdt.values()];retn=v.includes('v')?-1:v.includes('h')?1:0;das=0}}
function slippAlt(){holdt.clear();retn=0;drar=null;for(const b of document.querySelectorAll('.kn.ned'))b.classList.remove('ned')}
for(const b of document.querySelectorAll('.kn')){b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}b.classList.add('ned');ned(b.dataset.k,'p'+e.pointerId)});for(const t of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(t,e=>{b.classList.remove('ned');opp('p'+e.pointerId)});b.addEventListener('contextmenu',e=>e.preventDefault())}
// Sveip på selve brettet
const so=$('soner');
so.addEventListener('pointerdown',e=>{if(drar||modus!=='spill')return;e.preventDefault();lydPaa();$('hint').hidden=true;try{so.setPointerCapture(e.pointerId)}catch(_){}drar={id:e.pointerId,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,t:e.timeStamp,akse:'',brukt:false,sp:[[e.timeStamp,e.clientY]],nr:s.brikker}});
so.addEventListener('pointermove',e=>{const d=drar;if(!d||e.pointerId!==d.id)return;d.sp.push([e.timeStamp,e.clientY]);if(d.sp.length>6)d.sp.shift();if(d.brukt||!spiller())return;const dx=e.clientX-d.x0,dy=e.clientY-d.y0,tr=Math.max(9,rute*.5);if(!d.akse){if(Math.abs(dx)>tr&&Math.abs(dx)>Math.abs(dy))d.akse='x';else if(Math.abs(dy)>tr*1.3)d.akse='y';else return;d.x=d.x0+(d.akse==='x'?Math.sign(dx)*tr*.4:0);d.y=e.clientY}
 const st=Math.max(17,rute*.95);if(d.akse==='x'){while(Math.abs(e.clientX-d.x)>=st){const r=Math.sign(e.clientX-d.x);d.x+=r*st;s.flytt(r)}}
 else if(e.timeStamp-d.t>170&&dy>0){while(e.clientY-d.y>=st*.8){d.y+=st*.8;s.ned()}}});
const slutt=e=>{const d=drar;if(!d||e.pointerId!==d.id)return;drar=null;if(e.type==='pointercancel'||d.brukt||!spiller())return;const dx=e.clientX-d.x0,dy=e.clientY-d.y0,tt=e.timeStamp-d.t,a=d.sp[0],v=(e.clientY-a[1])/Math.max(8,e.timeStamp-a[0]);
 if(!d.akse){if(tt<350)s.vri(1);return}if(d.akse==='y'&&Math.abs(dy)>Math.abs(dx)){if(dy>36&&v>.65&&tt<450)s.slipp();else if(dy<-30&&v<-.3){s.bytt();rist(8)}}};
so.addEventListener('pointerup',slutt);so.addEventListener('pointercancel',slutt);
$('holdB').addEventListener('pointerdown',e=>{e.preventDefault();ned('c','hold');opp('hold')});
const TAST={ArrowLeft:'v',ArrowRight:'h',ArrowDown:'n',ArrowUp:'r+',KeyX:'r+',KeyZ:'r-',ControlLeft:'r-',Space:'s',KeyC:'c',ShiftLeft:'c',ShiftRight:'c',KeyA:'v',KeyD:'h',KeyS:'n',KeyW:'r+'};
addEventListener('keydown',e=>{const k=TAST[e.code];if(modus==='spill'&&k){e.preventDefault();if(!e.repeat)ned(k,e.code)}if((e.code==='Escape'||e.code==='KeyP')&&!e.repeat){if(modus==='spill')pause();else if(modus==='pause')fortsett();else if(!$('topp').hidden)vis('meny')}});
addEventListener('keyup',e=>opp(e.code));addEventListener('blur',()=>{slippAlt()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});addEventListener('pagehide',pause);
$('start').onclick=()=>start();$('forts').onclick=()=>{try{start(Spill.last(L.lagret))}catch(e){L.lagret=null;menyTekst()}};$('pause').onclick=pause;$('pause').addEventListener('pointerup',e=>{e.preventDefault();pause()});$('pForts').onclick=fortsett;$('pMeny').onclick=meny;$('sMeny').onclick=meny;$('sIgjen').onclick=()=>{L.modus=s.modus;start()};$('visT').onclick=visTopp;$('tLukk').onclick=()=>vis('meny');
$('lyd').onclick=()=>{L.lyd=L.lyd?0:1;lagre();lydPaa();lydTekst()};$('mus').onclick=()=>{L.mus=L.mus?0:1;lagre();lydPaa();lydTekst()};
for(const b of document.querySelectorAll('[data-m]'))b.onclick=()=>{L.modus=b.dataset.m;menyTekst()};$('nN').onclick=()=>{L.niv=Math.max(1,L.niv-1);menyTekst()};$('nO').onclick=()=>{L.niv=Math.min(20,L.niv+1);menyTekst()};
const str=()=>{bilde.storrelse();if(s)oppdaterHud(true);maalFelt(true)};addEventListener('resize',str);

function frem(dt){if(modus==='spill'&&s){if(nedtelling>0){nedtelling-=dt;$('nedt').hidden=nedtelling<=0;const n=''+Math.ceil(nedtelling*2);if($('nedt').textContent!==n){$('nedt').textContent=n;if(nedtelling>0)tone(440,.08,.12)}}
  else if($('hint').hidden){if(retn&&s.aktiv){das+=dt;while(das>=DAS){das-=ARR;if(!s.flytt(retn)){das=Math.min(das,DAS);break}}}s.myk=[...holdt.values()].includes('n');s.steg(dt)}hendelser(s,true);oppdaterHud()}
 else if(modus==='meny'){if(!demo){demo=new Spill('maraton',1);demoVent=0}if(demo.slutt||demo.linjer>60){demoVent+=dt;if(demoVent>1.6){demo=null;bilde.nytt();return}}else{bot.steg(demo,dt);demo.steg(dt)}hendelser(demo,false)}}
const tegn=dt=>bilde.tegn(dt,modus==='meny'?demo:s);
function runde(t){requestAnimationFrame(runde);if(window.__stopp)return;const dt=Math.min(.05,Math.max(0,(t-sist)/1000));sist=t;frem(dt);tegn(dt)}
modus='meny';bilde.storrelse();menyTekst();vis('meny');maalFelt(true);requestAnimationFrame(t=>{sist=t;runde(t)});
window.stabbur={L,Musikk,get mu(){return mu},frem,tegn,bilde,ned,opp,start,get s(){return s},get modus(){return modus},Bot,Spill};
