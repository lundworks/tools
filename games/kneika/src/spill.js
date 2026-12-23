// Kneika: menyer, styring, lyd og lagring
import {Tur,BANER,DELER,KJORETOY,MAKS,KOMBO_TID,KOMBO_MAKS,HJUL_MIN,SUPER_MIN,KRAFT,pris,DT} from './sim.js';
import {Bilde} from './bilde.js';
const $=i=>document.getElementById(i),tall=n=>Math.floor(n).toLocaleString('nb-NO').replace(/\s/g,'\u00a0'),kr=n=>tall(n)+'\u00a0kr';
const TEST=new URLSearchParams(location.search).has('test'),KEY=TEST?'kneika-test':'kneika1';
let L={kr:TEST?500000:0,niv:Object.fromEntries(DELER.map(d=>[d.id,0])),eier:['lista'],rek:{},topp:{},bane:'lista',lyd:1,hint:0,km:TEST?1e6:0,kj:'rusken',garasje:['rusken'],v:0};
try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&o.niv)L={...L,...o,niv:{...L.niv,...o.niv}}}catch(e){}
const lagre=()=>{try{localStorage.setItem(KEY,JSON.stringify(L))}catch(e){}};
$('test').hidden=!TEST;if(TEST)L.kr=Math.max(L.kr,1e7);
// Lagring fra før opplåsing kom: rekordene teller som kjørte meter
if(!L.km)L.km=Object.values(L.rek).reduce((a,b)=>a+b,0);
// Saturn ble til den nye Sola. Har du kjøpt den gamle Sola også, får du pengene tilbake.
if(L.v<2){const s=L.eier.includes('saturn'),g=L.eier.includes('sola');if(g)L.kr+=s?75000:40000;L.eier=L.eier.filter(i=>i!=='saturn'&&i!=='sola');if(s||g)L.eier.push('sola');for(const o of[L.rek,L.topp]){delete o.sola;delete o.saturn}if(L.bane==='saturn')L.bane='sola';L.v=2;lagre()}
const eier=b=>L.eier.includes(b.id)||(b.km!==undefined&&L.km>=b.km);
// Be nettleseren om å ikke rydde bort lagringen
navigator.storage?.persist?.().catch(()=>{});
let B,tur,modus='garasje',inn={gass:false,brems:false,vipp:0},igjen=0,sist=0,treg=0,siste={};
try{B=new Bilde($('lerret'))}catch(e){console.error(e);$('garasje').hidden=true;document.body.insertAdjacentHTML('beforeend','<div id="feil">Spillet trenger 3D-grafikk (WebGL), og nettleseren din har det slått av. Prøv en annen nettleser.</div>')}
const kj=()=>KJORETOY.find(k=>k.id===L.kj)||KJORETOY[0],harKj=()=>L.garasje.includes(kj().id);
const bane=()=>BANER.find(b=>b.id===L.bane)||BANER[0];

// --- Lyd ---
let A,mo,mf,mg,sus;
function lydPaa(){if(!L.lyd)return;try{if(!A){A=new (window.AudioContext||window.webkitAudioContext)();mg=A.createGain();mg.gain.value=0;mf=A.createBiquadFilter();mf.type='lowpass';mf.frequency.value=500;mo=[A.createOscillator(),A.createOscillator()];mo[0].type='sawtooth';mo[1].type='square';mo.forEach(o=>{o.connect(mf);o.start()});mf.connect(mg).connect(A.destination);
  const n=A.sampleRate*.5,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1);sus=b}if(A.state!=='running')A.resume()}catch(e){}}
function pip(f,til,len,type='triangle',vol=.1,vent=0){if(!L.lyd||!A)return;const t=A.currentTime+vent,o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(til,t+len);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(A.destination);o.start(t);o.stop(t+len)}
function dunk(vol,frek=240,len=.22){if(!L.lyd||!A)return;const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain(),t=A.currentTime;s.buffer=sus;f.type='lowpass';f.frequency.value=frek;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);s.connect(f).connect(g).connect(A.destination);s.start();s.stop(t+len)}
function motorlyd(){if(!A)return;const paa=modus==='kjor'&&L.lyd&&tur&&!tur.krasj&&tur.bensin>0,o=paa?Math.min(1.25,Math.abs(tur.hb.getAngularVelocity()*tur.hb.R)/27):0,f=(44+o*120+(inn.gass?12:0)+(tur?.boostT>0?30:0))*(tur?.K.lyd||1),t=A.currentTime;mo[0].frequency.setTargetAtTime(f,t,.06);mo[1].frequency.setTargetAtTime(f*.503,t,.06);mf.frequency.setTargetAtTime(260+o*900+(inn.gass?420:0),t,.08);mg.gain.setTargetAtTime(paa?(inn.gass?.075:.04)*(tur.K.eks?1:.35):0,t,.07)}
const rist=n=>{try{navigator.vibrate?.(n)}catch(e){}};

// --- Garasjen ---
function nyTur(){tur=new Tur(bane(),L.niv,kj());igjen=0;B.verden(tur,L.niv,L.rek[L.bane]||0);for(let i=0;i<50;i++)tur.steg(false,false);tur.bensin=1;tur.t=0}
function garasje(){modus='garasje';vis('garasje');if(!eier(bane()))L.bane='lista';if(!harKj())L.kj='rusken';nyTur();tegnGarasje();document.querySelector('.skilt[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'center'})}
function vis(...a){for(const i of['garasje','kjor','stopp','slutt','topp'])$(i).hidden=!a.includes(i)}
function tegnGarasje(){
 $('kr').textContent=kr(L.kr);
 $('baner').innerHTML=BANER.map(b=>{const e=eier(b);return`<button class="skilt ${e?'':'laast'}" data-b="${b.id}" aria-pressed="${b.id===L.bane}"><b>${b.navn}</b><small>${e?(L.rek[b.id]?'Rekord '+tall(L.rek[b.id])+' m':'Ikke kjørt ennå'):b.pris?'Koster '+kr(b.pris):`Åpnes om ${tall(b.km-L.km)} m`}</small><small class="om">${b.tekst}</small></button>`}).join('');
 $('deler').innerHTML=DELER.map(d=>{const n=L.niv[d.id],p=pris(d,n);return`<div class="del"><div class="n">${d.navn}<span>${d.tekst}</span></div><div class="midt" role="img" aria-label="Nivå ${n} av ${MAKS}">${Array.from({length:MAKS},(_,i)=>`<i class="${i<n?'paa':''}"></i>`).join('')}</div><button class="kjop" data-d="${d.id}" ${n>=MAKS||p>L.kr?'disabled':''} aria-label="Kjøp ${d.navn}">${n>=MAKS?'Maks':kr(p)}</button></div>`}).join('');
 const K=kj(),h=harKj();$('kjN').textContent=K.navn;$('kjT').textContent=K.tekst;$('kjP').innerHTML=KJORETOY.map(k=>`<i class="${k.id===K.id?'na':''} ${L.garasje.includes(k.id)?'har':''}"></i>`).join('');
 if(!h){$('start').textContent=`Kjøp for ${kr(K.pris)}`;$('start').disabled=L.kr<K.pris;return}
 const b=bane(),e=eier(b);$('start').textContent=e?`Kjør ${b.navn}`:b.pris?`Kjøp ${b.navn}, ${kr(b.pris)}`:`Kjør ${tall(b.km-L.km)} m til for å åpne`;$('start').disabled=!e&&(!b.pris||L.kr<b.pris); 
}
function bla(d){const i=KJORETOY.indexOf(kj());L.kj=KJORETOY[(i+d+KJORETOY.length)%KJORETOY.length].id;const s=$('baner'),x=s.scrollLeft,y=s.scrollTop;nyTur();tegnGarasje();s.scrollLeft=x;s.scrollTop=y;lydPaa();pip(300,360,.07,'square',.03)}
$('kjF').onclick=()=>bla(-1);$('kjE').onclick=()=>bla(1);
$('baner').onclick=e=>{const k=e.target.closest('[data-b]');if(!k||k.dataset.b===L.bane)return;L.bane=k.dataset.b;const s=$('baner'),x=s.scrollLeft,y=s.scrollTop;nyTur();tegnGarasje();s.scrollLeft=x;s.scrollTop=y;{const k=s.querySelector(`[data-b=${L.bane}]`);k.focus({preventScroll:true});k.scrollIntoView({block:'nearest',inline:'nearest'})}};
$('deler').onclick=e=>{const k=e.target.closest('[data-d]');if(!k||k.disabled)return;lydPaa();const d=DELER.find(d=>d.id===k.dataset.d),p=pris(d,L.niv[d.id]);if(p>L.kr)return;L.kr-=p;L.niv[d.id]++;lagre();const s=$('deler').scrollTop;tegnGarasje();$('deler').scrollTop=s;$('deler').querySelector(`[data-d=${d.id}]`).focus({preventScroll:true});B.bil.utstyr(L.niv);pip(330,660,.12,'square',.04);pip(660,990,.16,'square',.04,.09)};
$('start').onclick=()=>{lydPaa();if(!harKj()){const K=kj();if(L.kr<K.pris)return;L.kr-=K.pris;L.garasje.push(K.id);lagre();tegnGarasje();[0,5,9].forEach((n,i)=>pip(392*2**(n/12),392*2**(n/12),.16,'square',.05,i*.08));return}const b=bane();if(!eier(b)){if(!b.pris||L.kr<b.pris)return;L.kr-=b.pris;L.eier.push(b.id);lagre();tegnGarasje();pip(392,784,.3,'square',.05);return}kjor()};

// --- Turen ---
function kjor(){lydPaa();if(modus!=='garasje')nyTur();else tur=null,nyTur();lagre();modus='kjor';inn.gass=inn.brems=false;P.clear();tast.clear();oppdater();siste={};$('kombo').hidden=$('k-trykk').hidden=true;$('pop').textContent='';if(L.hint<3){L.hint++;lagre();pop(matchMedia('(hover:hover) and (pointer:fine)').matches?'Pil opp gir gass, venstre og høyre vipper bilen':'Venstre tommel vipper, høyre tommel kjører',0,4500)}vis('kjor');$('rek').textContent=L.rek[L.bane]?`Rekord ${tall(L.rek[L.bane])} m`:bane().navn;document.activeElement?.blur?.()}
function pop(t,k,ms=1900,kl=''){const d=document.createElement('div');d.className=kl;d.textContent=t;if(k){const e=document.createElement('em');e.textContent='+'+kr(k);d.append(e)}const p=$('pop');p.append(d);while(p.children.length>(innerHeight<460?2:3))p.firstChild.remove();d.style.animationDuration=ms+'ms';setTimeout(()=>d.remove(),ms)}
const GANG=['','','Dobbel ','Trippel ','Firedobbel '];
function hendelser(){for(const e of tur.hend){B.hendelse(e);
  if(e.t==='mynt'){siste.my=(tur.t-(siste.mt||-9)<.5?(siste.my||0)+1:0);siste.mt=tur.t;const f=880*2**(Math.min(siste.my,9)/12);pip(f,f*1.5,.12,'square',.035)}
  if(e.t==='kanne'){pop('Full tank');pip(260,520,.28,'triangle',.13)}
  if(e.t==='salto'){{const n=(GANG[e.n]??e.n+'x ')+(e.fram?'forlengs salto':'baklengs salto');pop(n[0].toUpperCase()+n.slice(1),e.kr)};for(let i=0;i<4;i++)pip(440*2**(i*4/12),440*2**(i*4/12),.16,'square',.04,i*.07)}
  if(e.t==='veksel'){pop('Fram og tilbake-salto',e.kr,2600);for(let i=0;i<6;i++)pip(440*2**([0,4,7,7,4,12][i]/12),440*2**([0,4,7,7,4,12][i]/12),.15,'square',.045,i*.07)}
  if(e.t==='reddet'){pop('I siste liten',e.kr,2400);pip(300,900,.3,'square',.045)}
  if(e.t==='luft')pop(`${e.s.toFixed(1).replace('.',',')} s i lufta`,e.kr);
  if(e.t==='perfekt')pop(tur.K.hjulto?'Landet på begge hjul':'Landet på alle fire',e.kr);
  if(e.t==='boost'){pop('Boost!',0,900,'boost');pip(180,1100,.45,'sawtooth',.09);dunk(.3,1800,.4);rist(30)}
  if(e.t==='hjul'){pop(`${Math.round(e.m)} m på ${(e.type==='bak'?'bakhjulet':'forhjulet').slice(0,tur.K.hjulto?undefined:-1)+(tur.K.hjulto?'':'ne')}`,e.kr);pip(392,587,.18,'square',.045)}
  if(e.t==='super'||e.t==='mega'){pop(e.t==='mega'?'Megakombo!':'Superkombo!',e.kr,3000,e.t);rist([40,40,40]);[0,4,7,12,16,19].slice(0,e.t==='mega'?6:4).forEach((n,i)=>pip(392*2**(n/12),392*2**(n/12),.22,'square',.055,i*.075))}
  if(e.t==='kraft'){pop(KRAFT[e.type].navn+'!',0,1500,'k-'+e.type);[0,7,12].forEach((n,i)=>pip(330*2**(n/12),330*2**(n/12),.16,'square',.045,i*.06));rist(20)}
  if(e.t==='kraftslutt')pip(420,210,.25,'triangle',.06)
  if(e.t==='skjold'){pop(e.v>16?'Takdask!':e.v>9?'Hardt på taket':'Skjoldet tok støyten',e.kr,2600,e.v>9?'super':'');dunk(.6,900,.4);pip(1200,300,.35,'triangle',.1);rist([50,30,50])}
  if(e.t==='loop'){pop('Loop!',e.kr,2200,'super');for(let i=0;i<5;i++)pip(440*2**([0,4,7,12,16][i]/12),440*2**([0,4,7,12,16][i]/12),.16,'square',.045,i*.06)}
  if(e.t==='loopned'){pop('For lite fart i loopen',0,2000);pip(500,120,.5,'triangle',.1)}
  if(e.t==='loopinn')pip(160,900,1.1,'sawtooth',.05)
  if(e.t==='sprett'){pip(150,520,.24,'sine',.16);rist(15)}
  if(e.t==='sprut')dunk(.16,2600,.12)
  if(e.t==='turbo')pip(140,620,.5,'sawtooth',.07)
  if(e.x>1&&e.x!==siste.kx){siste.kx=e.x;for(let i=0;i<2;i++)pip(523*2**((e.x*2+i*4)/12),523*2**((e.x*2+i*4)/12),.12,'square',.045,.12+i*.08)}
  if(e.t==='etappe'){pop(`Etappe ${e.n}`,e.kr);pip(523,523,.12,'square',.05);pip(784,784,.22,'square',.05,.11)}
  if(e.t==='smell'){dunk(Math.min(.5,e.v*.06),200+e.v*20);if(e.v>6)rist(25)}
  if(e.t==='krasj'){dunk(.7,1500,.5);pip(150,40,.5,'sawtooth',.12);rist([70,40,90])}
  if(e.t==='tom')pop('Tom tank');
  if(e.t==='slutt')resultat()}
 tur.hend.length=0}
// Toppliste: de fem lengste turene per bane, lagret i nettleseren
function nyTopp(m){if(m<21)return 0;const l=L.topp[L.bane]||(L.topp[L.bane]=[]),r={m,k:tur.bestKombo,kr:tur.kr,d:Date.now(),kj:tur.K.id};l.push(r);l.sort((a,b)=>b.m-a.m);l.length=Math.min(5,l.length);return l.indexOf(r)+1}
function visTopp(){const l=L.topp[L.bane]||[],r=L.rek[L.bane]||0;$('tH').textContent='Toppliste, '+bane().navn;
 $('tL').innerHTML=l.length?'<tr><th></th><th>Lengde</th><th>Kjøretøy</th><th>Kombo</th><th>Dato</th></tr>'+l.map((o,i)=>`<tr><td>${i+1}</td><td>${tall(o.m)} m</td><td>${(KJORETOY.find(k=>k.id===o.kj)||KJORETOY[0]).navn}</td><td>${o.k>1?'×'+o.k:'–'}</td><td>${new Date(o.d).toLocaleDateString('nb-NO',{day:'numeric',month:'short'})}</td></tr>`).join(''):'<tr><td>Ingen turer her ennå. Kjør én, så kommer den på lista.</td></tr>';
 $('tP').textContent=(l.length&&r>l[0].m?`Rekorden på ${tall(r)} m er fra før topplista kom. `:'')+'Alt lagres i denne nettleseren på denne enheten.';vis('garasje','topp');$('tLukk').focus({preventScroll:true})}
$('toppKn').onclick=visTopp;$('tLukk').onclick=()=>{vis('garasje');$('toppKn').focus({preventScroll:true})};
function resultat(){
 if(modus==='slutt')return;modus='slutt';const m=Math.floor(tur.maks),g=L.rek[L.bane]||0,ny=m>g&&m>20;if(ny)L.rek[L.bane]=m;const plass=nyTopp(m),foer=BANER.filter(eier);L.km+=m;const aapnet=BANER.filter(b=>eier(b)&&!foer.includes(b));L.kr+=tur.kr;lagre();
 $('sH').textContent=tur.aarsak==='tak'?(tur.K.hjulto||['scooter','racer'].includes(tur.K.id)?'Hodet i bakken':'Taket i bakken'):tur.aarsak==='smelte'?'Rett i smelta':tur.aarsak==='tom'?'Tom tank':'Turen er avsluttet';
 $('sP').textContent=`${bane().navn} med ${tur.K.id==='rusken'||tur.K.id==='rakett'?tur.K.navn:tur.K.navn.toLowerCase()}, ${tall(m)} m. ${ny?(g?`Ny rekord, ${tall(m-g)} m lenger enn sist.`:'Første rekord er satt.'):`${plass?`Nummer ${plass} på topplista. `:''}Rekorden er ${tall(g)} m.`}`;
 if(aapnet.length){$('sP').textContent+=` ${aapnet.map(b=>b.navn).join(' og ')} er åpnet!`;[0,4,7,12].forEach((n,i)=>pip(523*2**(n/12),523*2**(n/12),.2,'square',.05,.3+i*.09))}
 const s=tur.sum;$('sL').innerHTML=[['Avstand',s.avstand],['Mynter',s.mynter],[tur.bestKombo>1?`Triks (beste kombo ×${tur.bestKombo})`:'Triks',s.triks],['Etapper',s.etapper]].map(([a,b])=>`<dt>${a}</dt><dd>${kr(b)}</dd>`).join('')+`<dt class="sum">Tjent</dt><dd class="sum">${kr(tur.kr)}</dd>`;
 vis('kjor','slutt');$('igjen').focus({preventScroll:true})}
$('igjen').onclick=kjor;$('tilG').onclick=garasje;
const lydTekst=()=>$('lyd').textContent=L.lyd?'Slå av lyden':'Slå på lyden';
function pause(){if(modus!=='kjor')return;modus='pause';P.clear();tast.clear();oppdater();lydTekst();vis('kjor','stopp');$('fortsett').focus({preventScroll:true})}
function fortsett(){modus='kjor';vis('kjor');lydPaa();document.activeElement?.blur?.()}
$('pause').onclick=pause;$('fortsett').onclick=fortsett;$('avslutt').onclick=()=>{tur.slutt();tur.hend.length=0;resultat()};$('lyd').onclick=()=>{L.lyd=L.lyd?0:1;lagre();lydTekst();lydPaa()};
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();A?.suspend?.()}else if(L.lyd)A?.resume?.()});

// --- Styring: gass og brems for seg, venstre og høyre bare for rotasjon ---
const P=new Map(),tast=new Set(),S=$('soner'),KNAPP=[['v','pV'],['h','pH'],['b','pB'],['g','pG']];
function oppdater(){const p=new Set([...P.values(),...tast]);inn.gass=p.has('g');inn.brems=p.has('b');inn.vipp=(p.has('v')?1:0)-(p.has('h')?1:0);for(const [k,id] of KNAPP)$(id).classList.toggle('ned',p.has(k))}
// Nærmeste knapp gjelder, så du trenger ikke treffe nøyaktig
function knapp(e){let b='',d=1e9;for(const [k,id] of KNAPP){const r=$(id).getBoundingClientRect(),x=Math.abs(e.clientX-r.left-r.width/2);if(x<d&&x<r.width*1.3&&e.clientY>r.top-r.height*1.6){d=x;b=k}}return b}
S.onpointerdown=e=>{e.preventDefault();lydPaa();try{S.setPointerCapture(e.pointerId)}catch(_){}P.set(e.pointerId,knapp(e));oppdater()};
S.onpointermove=e=>{if(P.has(e.pointerId)){P.set(e.pointerId,knapp(e));oppdater()}};
S.onpointerup=S.onpointercancel=S.onlostpointercapture=e=>{P.delete(e.pointerId);oppdater()};
addEventListener('contextmenu',e=>e.preventDefault());
const KN={ArrowUp:'g',KeyW:'g',Space:'g',ArrowDown:'b',KeyS:'b',ArrowLeft:'v',KeyA:'v',ArrowRight:'h',KeyD:'h'};
addEventListener('keydown',e=>{const k=KN[e.code];if(modus==='kjor'&&k){e.preventDefault();lydPaa();tast.add(k);oppdater()}if((e.code==='Escape'||e.code==='KeyP')&&!e.repeat){if(modus==='kjor')pause();else if(modus==='pause')fortsett();else if(!$('topp').hidden)$('tLukk').click()}});
addEventListener('keyup',e=>{const k=KN[e.code];if(k){tast.delete(k);oppdater()}});
addEventListener('blur',()=>{tast.clear();P.clear();oppdater()});

// --- Løkke ---
function stor(){B.stor(innerWidth,innerHeight)}
function hud(){const m=tall(tur.maks)+' m',k=kr(tur.kr);if(siste.m!==m)$('m').textContent=siste.m=m;const kt=Math.round(Math.hypot(tur.c.getLinearVelocity().x,tur.c.getLinearVelocity().y)*3.6);if(siste.kt!==kt&&!(tur.nm%3&&siste.kt!==undefined)){siste.kt=kt;$('kmt').textContent=kt+' km/t'}if(siste.k!==k)$('turkr').textContent=siste.k=k;
 $('bensin').style.transform=`scaleX(${tur.bensin.toFixed(3)})`;for(const b of BANER)if(b.km&&L.km<b.km&&L.km+tur.maks>=b.km&&!siste['a'+b.id]){siste['a'+b.id]=1;pop(b.navn+' er åpnet!',0,3500,'super')}
 for(const k in KRAFT){const s=tur.kp[k],p=s>0?Math.ceil(s/KRAFT[k].tid*20):0;if(siste['k'+k]!==p){siste['k'+k]=p;const e=$('k-'+k);e.hidden=!p;e.classList.toggle('snart',s<4);e.lastElementChild.style.transform=`scaleX(${p/20})`}}
 if(tur.sug){const p=tur.feste>.1?Math.min(20,Math.max(1,Math.round(tur.trykkVis*20))):0;if(siste.tr!==p){siste.tr=p;const e=$('k-trykk');e.hidden=false;e.classList.toggle('fare',p>15);e.classList.toggle('sluppet',!p);e.lastElementChild.style.transform=`scaleX(${p/20})`}}
 const H=tur.hj,Q=tur.sup,ty=(Q||H||{}).type,min=(Q?SUPER_MIN:HJUL_MIN)[ty],hm=Q?Q.m:H?H.m:0,paa=!tur.krasj&&(Q||hm>2),X=Math.min(tur.kombo+(Q?(tur.vent?3:2):paa?1:0),KOMBO_MAKS),opp=!tur.krasj&&tur.inv>.4,vis=X>0||paa||opp;
 if(siste.kv!==vis)$('kombo').hidden=!(siste.kv=vis);if(vis){const tx=opp?`På hodet ${tur.inv.toFixed(1).replace('.',',')} s`:paa?`${Q?(ty==='bak'?'Superkombo':'Megakombo'):ty==='bak'?'Bakhjul':'Forhjul'} ${Math.floor(hm)} m`:'Kombo';if(siste.ktx!==tx)$('ktx').textContent=siste.ktx=tx;if(siste.kX!==X){$('kx').textContent=X?'×'+X:'';siste.kX=X}$('kbar').style.transform=`scaleX(${opp?Math.min(1,tur.inv/(tur.b.g<8?1.6:.9)):paa?Math.min(1,hm/min):tur.kt/KOMBO_TID})`;const kl=opp?tur.inv>(tur.b.g<8?1.6:.9):!!paa&&hm>=min;if(siste.ks!==!!Q)$('kombo').classList.toggle('super',siste.ks=!!Q);if(siste.kl!==kl)$('kombo').classList.toggle('klar',siste.kl=kl)}else siste.kx=0;
 const lav=tur.bensin<.25;if(siste.lav!==lav)$('tank').classList.toggle('lav',siste.lav=lav);if(lav&&tur.bensin>0&&!tur.krasj&&tur.t-(siste.pip||-9)>.9){siste.pip=tur.t;pip(740,700,.09,'square',.03)}}
function frem(dt){if(modus==='kjor'||(modus==='slutt'&&tur.krasj)){igjen+=dt;while(igjen>=DT){igjen-=DT;tur.steg(inn.gass,inn.brems,inn.vipp);if(tur.ferdig)break}hendelser();if(modus==='kjor')hud()}}
function tegn(dt){const r=modus==='garasje'?$('fri').getBoundingClientRect():0;B.tegn(modus==='pause'?0:dt,modus==='garasje'?1:Math.min(1,igjen/DT),modus==='garasje'?'garasje':'kjor',inn,r&&[r.left+r.width/2,r.top+(r.height-$('velger').offsetHeight)*.62])}
function runde(t){requestAnimationFrame(runde);if(window.__stopp)return;const ms=t-sist;sist=t;const dt=Math.min(.05,Math.max(0,ms/1000));frem(dt);tegn(dt);motorlyd();if(modus==='kjor')B.maal(ms)}
if(B){addEventListener('resize',stor);stor();document.fonts?.load?.('800 20px Overpass').catch(()=>{}).finally?.(()=>{garasje();requestAnimationFrame(runde)});
 if(TEST)window.kneika={get tur(){return tur},inn,frem,tegn,B,L,hent:()=>modus}}
