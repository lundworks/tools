// Kneika: fysikk, baner og økonomi. Ingen grafikk her, så alt kan testes i Node.
import {World,Vec2,Chain,Box,Polygon,Circle,WheelJoint,RevoluteJoint} from 'planck';

export const DT=1/120, STEG=.5, CHUNK=48, HJUL_R=.44, HJUL_X=1.15, HJUL_Y=-.5;   // mål for Rusken, som alt annet er justert mot

// helning: [start, maks] (stigningstall), ru: småhumper, hopp/vask/krater: hvor ofte de dukker opp
// km: låses opp når du har kjørt så mange meter til sammen. pris: kjøpes for kroner.
// blokk: stokker og blokker i veien. rampe: hvor store hoppene er. vind: vindkast, medvind: hvor mye av dem som kommer bakfra.
// spes: egne elementer og hvor ofte de kommer: bru, tramp, sky, baand (samlebånd), smelte, loop.
// kraft/fart: ganger motorkraft og toppfart. felt: andel hopp med boost-felt før 1 km
export const BANER=[
 {id:'lista',navn:'Lista',tekst:'Jorder og sanddyner. Fin å lære på.',km:0,g:12.5,grep:1,mult:1,seed:71,
  helning:[.36,1.15],over:1000,tank:1,len:[14,30],ru:.022,hopp:.2,vask:.12,krater:0,spes:{bru:.045}},
 {id:'heia',navn:'Heia',tekst:'Bratte kneiker og stokker over stien.',km:1500,g:12.5,grep:.92,mult:1.4,seed:29,
  helning:[.5,1.3],over:950,tank:1.12,len:[12,25],ru:.05,hopp:.2,vask:.12,krater:0,blokk:.12,bh:[.16,.3],spes:{bru:.055}},
 {id:'vidda',navn:'Vidda',tekst:'Is og snø. Dårlig grep, lange sklier.',km:5000,g:12.5,grep:.36,mult:1.9,seed:44,
  helning:[.42,1.15],over:1000,tank:1,len:[16,34],ru:.014,hopp:.24,vask:.1,krater:0,spes:{bru:.045}},
 {id:'stoperi',navn:'Støperiet',tekst:'Samlebånd og flytende aluminium. Hold farten over smelta.',km:10000,g:12.5,grep:1.1,mult:2.1,seed:33,
  helning:[.32,.95],over:1100,tank:1,len:[12,25],ru:.006,hopp:.16,vask:.06,krater:0,blokk:.07,bh:[.18,.34],spes:{baand:.17,smelte:.13}},
 {id:'maanen',navn:'Månen',tekst:'En sjettedel av tyngden på jorda. Store ramper og kratre.',pris:20000,g:4.4,grep:.95,mult:2.3,seed:90,triks:.5,
  helning:[.45,1.2],over:1100,tank:1.3,len:[16,34],ru:.03,hopp:.34,vask:0,krater:.2,rampe:1.45,spes:{tramp:.13}},
 {id:'sola',navn:'Sola',tekst:'Solvind i ryggen og boost-felt. Den raskeste banen.',pris:100000,g:13.3,grep:.8,mult:2.9,seed:24,
  helning:[.42,1.2],over:1000,tank:1.15,len:[19,40],ru:.01,hopp:.34,vask:.12,krater:.08,rampe:1.25,vind:9,medvind:.75,kraft:1.2,fart:1.3,felt:.85,spes:{loop:.2}},
 {id:'jupiter',navn:'Jupiter',tekst:'Sprett fra sky til sky over den store stormen.',pris:300000,g:15,grep:.9,mult:3.4,seed:21,
  helning:[.4,1.15],over:1000,tank:1.25,len:[16,32],ru:.012,hopp:.26,vask:.08,krater:0,rampe:1.15,kraft:1.2,fart:1.12,felt:.4,spes:{sky:.2}},
];

// Kjøretøy. H: høyden på karosseriets nullpunkt over bakken. R: hjulradius bak/foran, x: hjulenes plass.
// skrog/tak: [halv bredde, halv høyde, x, høyde over bakken]. kropp: punkter for resten. Alle veier det samme, så kraft kan sammenlignes.
// kraft, fart, grep, rot, tank: ganger Rusken. rekyl: hvor mye av steilingen som dempes. triks: ganger trikspenger
export const KJORETOY=[
 {id:'rusken',navn:'Rusken',tekst:'Pickup som tåler det meste',pris:0,H:.94,R:[.44,.44],x:[-1.15,1.15],skrog:[1.68,.27,0,.96],tak:[.5,.06,-.09,2.23],kropp:[[-.6,1.23],[.78,1.23],[.34,2.16],[-.55,2.16]],eks:[-1.9,-.2]},
 {id:'spark',navn:'Sparkesykkel',tekst:'Treg, men triks gir dobbelt',pris:2500,H:.5,R:[.17,.17],x:[-.45,.47],skrog:[.42,.05,0,.27],tak:[.14,.13,.04,1.74],kropp:[[-.2,.5],[.12,.5],[.1,1.5],[-.16,1.5]],hjulto:1,kraft:.8,fart:.86,grep:1.1,hz:2.2,demp:1.3,vandring:.07,rot:1.35,rotkraft:1.4,tank:1.25,rekyl:1.5,triks:2,eks:null,lyd:2.6},
 {id:'traktor',navn:'Traktor',tekst:'Sterk og seig, men ingen racer',pris:8000,H:1.05,R:[.78,.46],x:[-.78,1.05],skrog:[1.15,.24,.1,1.0],tak:[.42,.06,-.55,2.42],kropp:[[-.75,1.2],[-.2,1.2],[-.3,2.0],[-.75,2.0]],kraft:1.55,fart:.72,grep:1.6,hz:1.1,rot:.8,tank:1.5,rekyl:1.15,eks:[.6,1.1],lyd:.55},
 {id:'cross',navn:'Crossykkel',tekst:'Lang fjæring og kvikk i lufta',pris:25000,H:.86,R:[.43,.45],x:[-.72,.76],skrog:[.42,.15,.02,.72],tak:[.15,.14,.06,2.02],kropp:[[-.35,.95],[.25,.95],[.12,1.75],[-.2,1.75]],hjulto:1,kraft:1.12,fart:1.12,grep:1.25,hz:.95,vandring:.24,rot:1.25,rotkraft:1.35,tank:.95,rekyl:1.35,triks:1.25,eks:[-.8,.05],lyd:1.7},
 {id:'scooter',navn:'Snøscooter',tekst:'Biter seg fast i is og snø',pris:60000,H:.66,R:[.32,.32],x:[-.8,.85],skrog:[.95,.14,.0,.56],tak:[.15,.14,-.2,1.78],kropp:[[-.6,.75],[.3,.75],[-.05,1.5],[-.4,1.5]],kraft:1.2,fart:1.22,grep:.95,is:2.6,hz:1.1,vandring:.2,rot:1.05,tank:1.1,rekyl:1.2,belte:1,eks:[-.9,.1],lyd:1.5},
 {id:'monster',navn:'Monstertruck',tekst:'Lander lett på to hjul',pris:150000,H:1.5,R:[.84,.84],x:[-1.35,1.35],skrog:[1.5,.24,0,1.42],tak:[.55,.07,-.1,2.95],kropp:[[-.7,1.75],[.85,1.75],[.4,2.8],[-.65,2.8]],kraft:1.45,fart:1.02,grep:1.7,hz:.8,demp:1.1,vandring:.36,rot:.92,tank:1.05,rekyl:1.2,hjulvekt:1.5,steiler:1,eks:[-1.6,.2],lyd:.75},
 {id:'racer',navn:'Racerbil',tekst:'Suger seg fast til bakken i høy fart',pris:400000,H:.44,R:[.38,.36],x:[-1.35,1.45],skrog:[1.6,.08,0,.42],tak:[.2,.1,-.32,1.14],kropp:[[-1.1,.5],[.5,.5],[.1,.8],[-.7,1.0]],kraft:1.8,fart:2.0,grep:1.9,sug:[.2,125,14],hz:1.5,demp:1.2,vandring:.12,rot:1.0,tank:1.05,rekyl:.8,marktrykk:1.7,eks:[-1.6,.1],lyd:1.9},
 {id:'racing',navn:'Racingsykkel',tekst:'Raskest av alle, og lett å velte',pris:1000000,H:.66,R:[.42,.42],x:[-.74,.78],skrog:[.45,.14,0,.6],tak:[.15,.13,.36,1.42],kropp:[[-.45,.8],[.45,.8],[.3,1.25],[-.35,1.15]],hjulto:1,kraft:1.4,fart:1.75,grep:1.5,hz:1.25,vandring:.12,rot:1.15,rotkraft:1.2,tank:1,rekyl:1.45,triks:1.25,eks:[-.75,.1],lyd:2.2},
 {id:'rakett',navn:'Rakettrusken',tekst:'Rusken i gull, med rakett på planet',pris:3000000,H:.94,R:[.44,.44],x:[-1.15,1.15],skrog:[1.68,.27,0,.96],tak:[.5,.06,-.09,2.23],kropp:[[-.6,1.23],[.78,1.23],[.34,2.16],[-.55,2.16]],kraft:1.6,fart:1.9,grep:1.8,demp:1.25,rot:1.35,tank:1.35,rekyl:1.2,triks:1.5,marktrykk:1.3,boost:1.6,eks:[-1.95,.45],lyd:1.3},
];
// Powerups: varighet i sekunder. Dobbel ligger så høyt at du må hoppe.
export const KRAFT={magnet:{navn:'Magnet',tid:15},ballong:{navn:'Ballonger',tid:12},skjold:{navn:'Skjold',tid:30},dobbel:{navn:'Dobbel trikspenge',tid:15}};
// Innfart en loop krever med full gass (m/s), for en bane med tyngde g
export const loopFart=(R,g)=>Math.sqrt(g*R*4.68-6*Math.PI*R);
const VEKT=2.895, TREGHET=3.22;
export const MAKS=10, KOMBO_TID=3.5, KOMBO_MAKS=5, HJUL_MIN={bak:8,fram:5}, SUPER_MIN={bak:8,fram:3};   // sekunder på bakken mellom triks, og høyeste ganger
export const DELER=[
 {id:'motor',navn:'Motor',tekst:'Mer kraft og høyere toppfart',pris:220},
 {id:'dekk',navn:'Dekk',tekst:'Bedre grep i bratte bakker',pris:180},
 {id:'demping',navn:'Demping',tekst:'Mykere landinger',pris:180},
 {id:'tank',navn:'Tank',tekst:'Kjør lenger på hver fylling',pris:200},
 {id:'balanse',navn:'Balanse',tekst:'Roter raskere i lufta',pris:150},
];
export const pris=(del,n)=>n>=MAKS?Infinity:Math.round(del.pris*1.75**n/10)*10;
export const spek=n=>({
 moment:8.8+n.motor*1.05, omega:33+n.motor*3.1, mu:.95+n.dekk*.17,
 hz:2.5+n.demping*.12, demp:.5+n.demping*.042, ro:.25+n.demping*.09,
 tank:16.5+n.tank*2.2, luft:12.5+n.balanse*1.1, rotfart:4.4+n.balanse*.28,
});

// Verdien av salto: 90, 270, 540, og så 170 for hver ekstra. Flere rundt lønner seg, uten at ett månehopp betaler alt.
const saltoVerdi=n=>n<=3?45*n*(n+1):540+170*(n-3);
export const etappe=n=>n<=0?0:100*n+25*n*(n+1);   // 150, 350, 600, 900 ...
export const rng=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const klem=(v,a,b)=>v<a?a:v>b?b:v, glatt=t=>t*t*(3-2*t);

// --- Terreng: en rekke segmenter som lages etter hvert som du kjører ---
export class Terreng{
 constructor(b){this.b=b;this.R=rng(b.seed*7919);this.S=[{x:-60,L:78,y:0,dy:0,t:'s'}];this.opp=true;this.mynter=[];this.kanner=[];this.felt=[];this.sprett=[];this.baand=[];this.smelte=[];this.loop=[];this.broer=[];this.kraft=[];this.nesteKraft=170;this.kb=new Map();this.nesteMynt=26;this.nesteKanne=105;this.c=new Map();this.i=0}
 slutt(){const s=this.S[this.S.length-1];return[s.x+s.L,s.y+(s.t==='s'||s.t==='r'||s.t==='p'?s.dy:0)]}
 lag(til){
  const {b,R}=this;
  for(;;){const [x,y]=this.slutt();if(x>til)return;
   if(this.S[this.S.length-1].t==='s'&&x>95&&b.spes&&x-(this.sisteSpes||0)>45&&this.spesial(x,y))continue;
   const v=klem(x/b.over,0,1.2),m=b.helning[0]+(b.helning[1]-b.helning[0])*v**.8,L=b.len[0]+R()*(b.len[1]-b.len[0]);let s;
   const q=R(),kan=x>60&&this.S[this.S.length-1].t==='s';
   if(kan&&q<b.krater)s={x,L:L*.9,y,dy:-Math.min(5.5,L*.9*m/3.6),t:'k'};
   else if(kan&&q<b.krater+b.vask)s={x,L:3.4*(3+(R()*3|0)),y,dy:.32+.34*v,t:'w'};
   else if(kan&&q<b.krater+b.vask+(b.blokk||0))s={x,L:1.6+2+R()*3.5,y,dy:b.bh[0]+(b.bh[1]-b.bh[0])*Math.min(1,v)*(.6+R()*.4),t:'t'};
   else if(kan&&q<b.krater+b.vask+(b.blokk||0)+(b.trapp||0)){const n=2+(R()*3|0);s={x,L:n*2.6,y,dy:n*(b.ht[0]+(b.ht[1]-b.ht[0])*Math.min(1,v)),t:'p',n}}
   else{
    let opp=this.opp;if(y>13)opp=false;if(y<-13)opp=true;this.opp=!opp;
    const k=m*(.5+R()*.5);
    if(opp&&x>45&&R()<b.hopp*(x>1000?1.6:1)){const l=L*.62*(b.rampe||1);s={x,L:l,y,dy:l*Math.min(k,.85)/2,t:'r'};
     // Boost-felt nederst i hoppet: noen få først, de fleste hopp etter 1 km
     const andel=x>1000?.8:x>200?(b.felt||.25):0;if(rng(b.seed*911+Math.round(x*7))()<andel)this.felt.push({x0:x-1.5,x1:x+Math.min(3.5,l*.4)})}
    else s={x,L,y,dy:(opp?1:-1)*L*k/1.5,t:'s'};
   }
   this.S.push(s);
  }}
 // Egne elementer. Eget tilfeldig tall, så resten av banen ikke endrer form.
 spesial(x,y){const {b}=this,r=rng(b.seed*577+Math.round(x*3)),sp=b.spes,v=klem(x/b.over,0,1.2);let q=r();const legg=(L,o={})=>{const f=this.S[this.S.length-1],x=f?this.slutt()[0]:0,s={x,L,y,dy:0,t:'f',...o};this.S.push(s);this.sisteSpes=x+L;return s};
  for(const type in sp){if((q-=sp[type]*1.9)>0)continue;
   // Loop bare etter en nedoverbakke og med god avstand til forrige hopp, så du kommer til den på hjulene
   if(type==='loop'){const f=this.S[this.S.length-1];if(!(f.dy<0)||x-(this.sisteLoop||0)<260||this.S.some(s=>s.t==='r'&&s.x+s.L>x-65))return false}
if(type==='smelte'&&x<350)return false;
   if(type==='bru'){const W=12+r()*8+v*4,s=legg(W,{slag:'bru',dyp:7+r()*4,sag:W*.055});this.broer.push(s)}
   else if(type==='tramp'){const s=legg(9,{slag:'tramp'});this.sprett.push({x0:s.x+2,x1:s.x+7,kick:7.2,s})}
   else if(type==='sky'){const n=1+(r()*3|0);for(let i=0;i<n;i++){const s=legg(11,{slag:'sky'});this.sprett.push({x0:s.x+2,x1:s.x+9,kick:9.5+r()*2.5,s});if(i<n-1)legg(9+r()*5)}}
   else if(type==='baand'){const m=r()<.62,L=13+r()*11,s=legg(L,{slag:'baand'});this.baand.push({x0:s.x+.8,x1:s.x+L-.8,v:m?17+v*6:-7,s})}
   else if(type==='loop'){const nr=this.loop.length,R=nr?[6.5,9.5,9.5,12.5][r()*4|0]:6.5;legg(38,{slag:'inn'});const s=legg(R*2+20,{slag:'loop'});this.sisteLoop=s.x;
    // Den første har boost-felt. Senere må du ofte klare farten selv.
    const f=!nr||r()<.35?{x0:s.x+1,x1:s.x+5}:null;if(f)this.felt.push(f);this.loop.push({x:s.x+9+R,y,s,R,felt:f})}
   else if(type==='smelte'){const h=1.1+v*.5;this.S.push({x,L:7.5,y,dy:h,t:'r'});this.felt.push({x0:x-3,x1:x+2});const W=5.5+r()*2.5+v*2,s=legg(W,{slag:'smelte',y});this.smelte.push({x0:s.x+.4,x1:s.x+W-.4,y:y-.42,s})}
   return true}
  return false}
 raa(x,bunn){
  this.lag(x+2);const S=this.S;let i=this.i;if(i>=S.length||S[i].x>x)i=0;while(i<S.length-1&&S[i].x+S[i].L<=x)i++;this.i=i;
  const s=S[i],t=klem((x-s.x)/s.L,0,1);let y=s.y;
  if(s.t==='s')y+=s.dy*glatt(t);else if(s.t==='r')y+=s.dy*t*t;else if(s.t==='f'&&s.slag!=='inn'){const u=t*s.L,k=Math.min(u,s.L-u);if(s.slag==='bru')y-=bunn?s.dyp*glatt(klem(k/2.2,0,1)):4*s.sag*t*(1-t);else if(s.slag==='tramp')y+=.38*klem(k/1.5,0,1);else if(s.slag==='baand')y+=.32*klem(k/.9,0,1);else if(s.slag==='sky')y+=1.0*Math.sin(Math.PI*t);else if(s.slag==='smelte')y-=1.15*klem(k/.6,0,1)}else if(s.t==='t'){const u=t*s.L;y+=s.dy*klem(Math.min(u/.6,(s.L-u)/.6),0,1)}else if(s.t==='p'){const u=t*s.n,f=Math.floor(Math.min(u,s.n-1e-6));y+=s.dy/s.n*(f+klem((u-f)*2.6/.6,0,1))}else if(s.t==='k')y+=s.dy*Math.sin(Math.PI*t)**1.5;else y+=s.dy*(1-Math.cos(2*Math.PI*Math.round(s.L/3.4)*t))/2;
  const f=klem((x-20)/60,0,1)*this.b.ru*(s.t==='f'?1-klem(Math.min(t*s.L,s.L-t*s.L)/1.2,0,1):1);return y+f*(Math.sin(x*1.35)+Math.sin(x*2.2+1.3)*.55+Math.sin(x*.7+.5)*1.6)}
 // Er dette et hinder (blokk eller trapp)?
 hinder(x){this.lag(x+2);for(const s of this.S)if(s.x+s.L>x)return s.x<=x&&(s.t==='t'||s.t==='p');return false}
 // Høyde på rutenettet (samme punkter brukes av fysikk og grafikk)
 pkt(i){let v=this.c.get(i);if(v===undefined){v=this.raa(i*STEG);if(this.c.size>6000)this.c.clear();this.c.set(i,v)}return v}
 // Selve bakken. Lik pkt, bortsett fra under hengebruer.
 bunn(i){let v=this.kb.get(i);if(v===undefined){v=this.raa(i*STEG,true);if(this.kb.size>6000)this.kb.clear();this.kb.set(i,v)}return v}
 hb(x){const i=Math.floor(x/STEG),f=x/STEG-i;return this.bunn(i)*(1-f)+this.bunn(i+1)*f}
 seg(x){for(let i=this.S.length-1;i>=0;i--)if(this.S[i].x<=x)return this.S[i]}
 h(x){const i=Math.floor(x/STEG),f=x/STEG-i;return this.pkt(i)*(1-f)+this.pkt(i+1)*f}
 helning(x){return(this.h(x+.6)-this.h(x-.6))/1.2}
 ting(til){
  const R=this.Rt??=rng(this.b.seed*131+7);
  while(this.nesteMynt<til){
   const x0=this.nesteMynt,n=5+(R()*4|0),v=x0<500?5:x0<1200?(R()<.5?10:5):(R()<.4?20:10);
   const s=this.S.find(s=>s.x<=x0+20&&s.x+s.L>x0&&s.t==='r'),hopp=s&&s.x>30,a=hopp?s.x+s.L-1:x0;
   for(let i=0;i<n;i++){const x=a+i*1.7,bue=hopp?Math.sin(Math.PI*(i+.5)/n)*1.6:0;const y=hopp?Math.max(this.h(x)+1.1,this.h(a)+1.1+bue-i*.22):(this.seg(x)?.slag==='smelte'?this.seg(x).y+.9:this.h(x))+1.05;this.mynter.push({x,y,v,id:this.mynter.length})}
   this.nesteMynt=Math.max(x0,a)+n*1.7+26+R()*34;
  }
  // Powerups. Dobbel henger over et hopp, resten kan tas fra bakken.
  while(this.nesteKraft<til){let x=this.nesteKraft;const Q=this.Rk??=rng(this.b.seed*379+3);
   // Trekkes fra en stokket pose, så alle fire kommer like ofte
   if(!this.pose?.length){this.pose=Object.keys(KRAFT);for(let i=3;i>0;i--){const j=Q()*(i+1)|0;[this.pose[i],this.pose[j]]=[this.pose[j],this.pose[i]]}}
   let type=this.pose.pop(),y;
   if(type==='dobbel'){this.lag(x+260);const s=this.S.find(s=>s.t==='r'&&s.x>x&&s.x<x+230);if(s){const e=s.x+s.L,l=this.h(e-.6);x=e+5.5;y=Math.max(l+2.6,this.h(x)+4.6)}else{const o=this.sprett.find(o=>o.x0>x&&o.x0<x+230);if(o){x=o.x1+4;y=this.h(x)+6}else type='magnet'}}
   if(type!=='dobbel'){const s=this.seg(x);if(s&&s.slag)x=s.x+s.L+3;y=this.h(x)+1.25}
   this.kraft.push({x,y,type,id:this.kraft.length});this.nesteKraft=Math.max(x,this.nesteKraft)+150+Q()*130}
  while(this.nesteKanne<til){const x=this.nesteKanne;this.kanner.push({x,y:this.h(x)+1.1,id:this.kanner.length});this.nesteKanne+=100+Math.min(330,x*.21)+R()*20}
 }
}

const p0=t=>t.c.getPosition().x;
// --- Én tur ---
export class Tur{
 constructor(bane,niv,kj=KJORETOY[0]){
  this.b=bane;const K=this.K=kj,s=this.s=spek(niv);if(bane.g<10)s.moment*=bane.g/12.5*1.15; // ellers steiler bilen på månen
  s.moment*=(bane.kraft||1)*(K.kraft||1);s.vmaks=s.omega*HJUL_R*(bane.fart||1)*(K.fart||1);if(bane.g>13)s.hz*=Math.sqrt(bane.g/12.5);
  s.hz*=K.hz||1;s.demp=Math.min(1.2,s.demp*(K.demp||1));s.mu*=(K.grep||1)*(bane.grep<.5?K.is||1:1);s.tank*=K.tank||1;s.rotfart*=K.rot||1;s.luft*=K.rotkraft||K.rot||1;
  this.sug=K.sug?K.sug[0]:0;this.sugMaks=K.sug?K.sug[1]+K.sug[2]*niv.dekk:0;this.steil=0;this.feste=0;this.arm=(K.x[1]-K.x[0])/2/HJUL_X;this.boostT=0;this.kp={magnet:0,ballong:0,skjold:0,dobbel:0};this.immun=0;this.reis=0;this.brent=0;this.br=[];this.sprettT=0;this.lop=null;
  this.T=new Terreng(bane);this.w=new World({gravity:new Vec2(0,-bane.g)});
  this.jord=new Map();this.hend=[];this.t=0;this.ferdig=false;this.krasj=0;this.tom=0;this.aarsak='';
  this.maks=0;this.bensin=1;this.kr=0;this.sum={avstand:0,mynter:0,triks:0,etapper:0};this.ant={salto:0,luft:0,mynter:0};
  this.et=1;this.luft=0;this.rot=0;this.vent=null;this.takT=0;this.tak=0;this.kombo=0;this.kt=0;this.bestKombo=0;this.hj=null;this.sup=null;this.turbo=0;this.ant.super=0;this.rest=0;this.inv=0;this.nB=this.nF=0;this.ref=this.ytter=0;
  const y0=K.H+.02,gr={filterGroupIndex:-1},hv=.334*(K.hjulvekt||1),boks=([w,h,x,y])=>new Box(w,h,new Vec2(x,y-K.H),0);
  const c=this.c=this.w.createBody({type:'dynamic',position:new Vec2(0,y0),bullet:true,linearDamping:.015,angularDamping:.4});
  let ar=0;K.kropp.forEach((p,i)=>{const q=K.kropp[(i+1)%K.kropp.length];ar+=p[0]*q[1]-q[0]*p[1]});
  const f=(VEKT-2*hv)/(4*K.skrog[0]*K.skrog[1]*1.15+Math.abs(ar)/2*.12+4*K.tak[0]*K.tak[1]*.1);
  c.createFixture(boks(K.skrog),{density:1.15*f,friction:K.id==='racer'?.08:.25,restitution:.05,...gr});
  c.createFixture(new Polygon(K.kropp.map(([x,y])=>new Vec2(x,y-K.H))),{density:.12*f,friction:.25,...gr});
  this.takF=c.createFixture(boks(K.tak),{density:.1*f,friction:.3,...gr});
  const hj=i=>{const R=K.R[i],h=this.w.createBody({type:'dynamic',position:new Vec2(K.x[i],R+.02),bullet:true});h.createFixture(new Circle(R),{density:hv/(Math.PI*R*R),friction:s.mu,restitution:0,...gr});
   const j=this.w.createJoint(new WheelJoint({motorSpeed:0,maxMotorTorque:1,enableMotor:true,frequencyHz:s.hz,dampingRatio:s.demp},c,h,h.getPosition(),new Vec2(0,1)));h.k=0;h.R=R;return[h,j]};
  [this.hb,this.jb]=hj(0);[this.hf,this.jf]=hj(1);
  {const md={mass:0,center:new Vec2(),I:0};c.getMassData(md);const m=c.getMass(),q=c.getLocalCenter();let I=md.I-m*(q.x*q.x+q.y*q.y);for(const i of[0,1])I+=hv*((K.x[i]-q.x)**2+(K.R[i]-K.H-q.y)**2);this.I=I;this.ti=I/TREGHET}
  const teller=d=>k=>{const a=k.getFixtureA(),b=k.getFixtureB();for(const f of[a,b]){const B=f.getBody();if(B===this.hb||B===this.hf)B.k+=d;else if(B===c&&f!==this.takF)this.ck=(this.ck||0)+d;if(f===this.takF){this.tak+=d;if(d>0)this.takFart=Math.hypot(c.getLinearVelocity().x,c.getLinearVelocity().y)}}};
  this.w.on('begin-contact',teller(1));this.w.on('end-contact',teller(-1));
  this.w.on('post-solve',(k,i)=>{const n=i.normalImpulses[0]||0;if(n>this.smell)this.smell=n});this.smell=0;
  this.mark();this.lagre();
 }
 mark(){const x=this.c.getPosition().x,a=Math.floor((x-60)/CHUNK),b=Math.floor((x+170)/CHUNK);
  for(let i=Math.max(-1,a);i<=b;i++)if(!this.jord.has(i)){const p=[],s=i*CHUNK/STEG;for(let j=0;j<=CHUNK/STEG;j++)p.push(new Vec2((s+j)*STEG,this.T.bunn(s+j)));
   const B=this.w.createBody(),ch=new Chain(p,false);ch.setPrevVertex(new Vec2((s-1)*STEG,this.T.bunn(s-1)));ch.setNextVertex(new Vec2((s+CHUNK/STEG+1)*STEG,this.T.bunn(s+CHUNK/STEG+1)));
   B.createFixture(ch,{friction:this.b.grep,filterCategoryBits:4});this.jord.set(i,B)}
  for(const [i,B] of this.jord)if(i<a-1){this.w.destroyBody(B);this.jord.delete(i)}
  for(const q of this.T.broer)if(!q.bygd&&q.x<x+150){q.bygd=1;this.byggBru(q)}
  this.br=this.br.filter(q=>{if(q.s.x+q.s.L>x-70)return true;for(const B of[...q.pl,...q.fest])this.w.destroyBody(B);return false});
  if(!this.vegg){this.vegg=this.w.createBody();this.vegg.createFixture(new Box(.5,20,new Vec2(-14,10),0),{friction:0})}
  this.T.ting(x+170)}
 // Hengebru: planker hengslet i hverandre, festet i hver ende
 byggBru(s){const N=Math.round(s.L/1.05),P=i=>{const t=i/N;return new Vec2(s.x+t*s.L,s.y-4*s.sag*t*(1-t)-.07)},fest=[P(0),P(N)].map(p=>this.w.createBody({position:p})),pl=[];let f=fest[0];
  for(let i=0;i<N;i++){const a=P(i),b=P(i+1),l=Math.hypot(b.x-a.x,b.y-a.y),B=this.w.createBody({type:'dynamic',position:new Vec2((a.x+b.x)/2,(a.y+b.y)/2),angle:Math.atan2(b.y-a.y,b.x-a.x),linearDamping:.35,angularDamping:1.2});B.createFixture(new Box(l/2+.02,.07),{density:1.9,friction:Math.max(.55,this.b.grep),filterCategoryBits:2,filterMaskBits:1});B.l=l;
   this.w.createJoint(new RevoluteJoint({},f,B,a));f=B;pl.push(B)}
  this.w.createJoint(new RevoluteJoint({},f,fest[1],P(N)));this.br.push({s,pl,fest})}
 // Skjoldet tar støyten: bilen kastes opp og rettes ut, og et hardt smell gir trikspenger
 reddes(hardt){this.kp.skjold=0;this.immun=1.3;this.reis=.55;this.takT=0;this.brent=0;const o=7*Math.sqrt(this.b.g/12.5)+1;for(const q of[this.c,this.hb,this.hf]){const v=q.getLinearVelocity();q.setLinearVelocity(new Vec2(Math.max(5,v.x),o))}
  this.triks([[60+Math.min(900,hardt*hardt*3.2),{t:'skjold',v:hardt}]],hardt>9?2:1)}
 // Trykker bilen mot bakken akkurat så mye som bakketoppen krever, men aldri mer enn maks
 press(maks,v){const c=this.c,x=c.getPosition().x+v.x*.02,d=this.T.seg(x)?.t==='w'?3.4:1.8,h0=this.T.h(x),h1=this.T.h(x+d),h2=this.T.h(x-d),dy=(h1-h2)/(2*d),kr=-(h1-2*h0+h2)/(d*d)/(1+dy*dy)**1.5,v2=v.x*v.x+v.y*v.y,n=Math.hypot(1,dy),
   // fart ut fra bakken må også stoppes
   ut=Math.max(0,(v.y-v.x*dy)/n),trengs=Math.max(0,kr*v2*1.1-this.b.g/n*.7+ut*22);
  this.trykk=trengs/Math.max(1,maks);
  if((kr*v2-this.b.g)/Math.max(1,maks)>1.25||this.trykk>2){this.feste=0;return} // for mye fart for kurven: trykket brytes helt, og bilen hopper som normalt
  const a=Math.min(trengs,maks);if(a>0)for(const q of[c,this.hb,this.hf])q.applyForceToCenter(new Vec2(dy/n*a*q.getMass(),-a/n*q.getMass()),true)}
 // Loop: følger ringen så lenge farten presser hjulene mot den. For sakte, og du faller ned eller ruller tilbake.
 loopSteg(gass,brems){const L=this.lop,{K,b,s}=this,R=L.R,r=R-K.H;
  L.v+=(-b.g*Math.sin(L.a)*.92+(gass&&L.v<s.vmaks?3*Math.min(1.3,K.kraft||1):0)-(brems?9*Math.sign(L.v):0))*DT;L.a+=L.v/R*DT;
  const a=Math.min(L.a,2*Math.PI),sett=(q,r,v,w)=>{q.setTransform(new Vec2(L.x+r*Math.sin(v),L.y+R-r*Math.cos(v)),w);q.setLinearVelocity(new Vec2(Math.cos(v)*L.v*r/R,Math.sin(v)*L.v*r/R));q.setAngularVelocity(0)};
  sett(this.c,r+.1,a,a>Math.PI?a-2*Math.PI:a);if(a>Math.PI&&this.f[0][2]>0)this.f[0][2]-=2*Math.PI;[this.hb,this.hf].forEach((h,i)=>sett(h,R-K.R[i],a+K.x[i]/R,h.getAngle()-L.v/K.R[i]*DT));
  const trykk=L.v*L.v/r+b.g*Math.cos(a)+Math.min(this.sugMaks,this.sug*L.v*L.v)*.4;
  if(L.a>=2*Math.PI){this.lop=null;for(const q of[this.c,this.hb,this.hf])q.setLinearVelocity(new Vec2(L.v,0));this.triks([[R*R*6,{t:'loop'}]])}
  else if(L.a<0){this.lop=null;L.o.tatt=0;if(L.o.felt)L.o.felt.tatt=0;this.hend.push({t:'loopned'})}
  else if(trykk<0){this.lop=null;this.c.setAngularVelocity(L.v/R*.6);this.luft=0;this.hend.push({t:'loopned'})}}
 lagre(){this.f=[this.c,this.hb,this.hf].map(b=>[b.getPosition().x,b.getPosition().y,b.getAngle()])}
 // a = hvor langt vi er mellom forrige og dette steget (jevn bevegelse på alle skjermer)
 pos(a){return[this.c,this.hb,this.hf].map((b,i)=>{const p=b.getPosition(),f=this.f[i];return[f[0]+(p.x-f[0])*a,f[1]+(p.y-f[1])*a,f[2]+(b.getAngle()-f[2])*a]})}
 inn(type,kr,ekstra){kr=Math.round(kr);this.kr+=kr;this.sum[type]+=kr;if(ekstra)this.hend.push({kr,...ekstra})}
 // Triks fra samme landing teller som ett ledd i komboen
 triks(liste,ledd=1){this.kombo+=ledd;this.kt=KOMBO_TID;const x=Math.min(this.kombo,KOMBO_MAKS);this.bestKombo=Math.max(this.bestKombo,x);for(const [kr,e] of liste)this.inn('triks',kr*this.b.mult*x*(this.K.triks||1)*(this.kp.dobbel>0?2:1),{...e,x})}
 steg(gass,brems,vipp=0){
  if(this.ferdig)return;this.lagre();this.t+=DT;const {c,hb,hf,s,b,K}=this,liv=!this.krasj,kraft=liv&&this.bensin>0;
  gass=gass&&kraft;brems=brems&&liv;
  // Hold vinkelen mellom -180 og 180 grader, ellers tror hjelpen på bakken at bilen fortsatt står opp ned etter en salto
  {const a=c.getAngle();if(Math.abs(a)>Math.PI){const d=-Math.sign(a)*2*Math.PI;c.setTransform(c.getPosition(),a+d);this.f[0][2]+=d}}
  for(const k in this.kp)if(this.kp[k]>0&&!this.lop){this.kp[k]=Math.max(0,this.kp[k]-DT);if(!this.kp[k])this.hend.push({t:'kraftslutt',type:k})}
  if(this.lop){this.loopSteg(gass,brems);this.bensin=Math.max(.02,this.bensin-DT/(s.tank*b.tank)*.5);if((this.nm=(this.nm||0)+1)%30===0)this.mark();return}
  const bakke=hb.k>0||hf.k>0,v=c.getLinearVelocity(),fx=v.x*Math.cos(c.getAngle())+v.y*Math.sin(c.getAngle());
  const px=c.getPosition().x,py=c.getPosition().y;
  let ms=0,mt=.12; // ms er fart langs bakken, mt er moment for et hjul på størrelse med Ruskens
  const vm=s.vmaks;
  if(gass){ms=-vm;mt=fx>vm?.5:s.moment} // over toppfart (utfor eller etter boost) triller den fritt
  else if(brems){if(fx>1.2||!kraft){ms=0;mt=14}else{ms=s.vmaks*.42;mt=s.moment*.8}}
  for(const [j,h,del] of[[this.jb,hb,1.12],[this.jf,hf,.88]]){
   const R=h.R;if(bakke){j.setMotorSpeed(ms/R);j.setMaxMotorTorque(mt*del*R/HJUL_R)}
   else{ // I lufta følger hjulene farten til bilen, uten rekyl i karosseriet og uten rykk når du lander
    j.setMaxMotorTorque(0);const rull=v.x/R,maal=brems?0:gass?-Math.max(rull,Math.min(s.vmaks,Math.max(0,v.x)+4)/R):-rull,o=h.getAngularVelocity();h.setAngularVelocity(o+klem(maal-o,-62*DT/R,62*DT/R))}
   // Fjæra stivner mot endene, så hjulet aldri går gjennom karosseriet
   const u=j.getJointTranslation(),e=Math.max(0,Math.abs(u)-(this.K.vandring||.17));j.setSpringFrequencyHz(s.hz*(1+e*14));}
  const w=c.getAngularVelocity();vipp=liv?vipp:0;
  // Vipp: +1 løfter nesa, -1 senker den. Virker med en gang i lufta, og som lett vektflytting på bakken.
  if(!bakke&&liv&&!this.tak&&!(this.steil>0)){
   if(vipp){const mangler=vipp*s.rotfart-w;if(mangler*vipp>0)c.applyTorque(vipp*Math.min(s.luft,Math.abs(mangler)*30)*3.1*this.ti,true)}
   // Slipper du knappen, stopper rotasjonen raskt. Har du ikke rørt den, beholder bilen den naturlige rotasjonen fra hoppet.
   if(vipp)this.vippet=1;else if(this.vippet)c.applyTorque(-Math.sign(w)*Math.min(s.luft*1.1,Math.abs(w)*11)*3.1*this.ti,true);
   c.setAngularDamping(vipp?.1:1.6)}
  else{this.vippet=0;c.setAngularDamping(.3+s.ro);if(vipp&&!this.tak&&!(this.steil>0)){const aktiv=vipp>0?gass:brems;c.applyTorque(vipp*b.g*this.arm*(aktiv?(hb.k&&hf.k?(K.steiler?4.6:3.4):2.3):(hb.k&&hf.k?1.2:1.7)),true)}
   // Fører på to hjul holder balansen selv når du ikke vipper
   if(this.K.hjulto&&!vipp&&!this.tak){const n=c.getAngle()-Math.atan(this.T.helning(c.getPosition().x)),m=-(n*70+w*9);c.applyTorque(klem(m,-34,34)*this.I,true)}
   // Lander du triks på ett hjulpar og holder rett knapp, demper det smellet som ellers slår de andre hjulene ned
   const S=this.sup;if(S&&S.t<.6&&vipp===(S.type==='bak'?1:-1)&&w*vipp<.2)c.applyTorque(vipp*Math.min(S.type==='bak'?270:320,(.25-w*vipp)*95)*this.ti*Math.sqrt(b.g/12.5),true);
   // Demper rekylen fra motoren, så bilen kan være kvikk uten å steile
   if(gass&&vipp<=0)c.applyTorque(-s.moment*(fx>s.vmaks*.9?0:.8*(this.K.rekyl||1))*((hb.k>0)+(hf.k>0)*.6),true);
   // Hjelp mot å gå rundt bakover på bakhjulene: jo høyere nese, jo mer hold igjen
   if(gass&&vipp<=0&&hb.k&&!hf.k){const p=c.getPosition(),n=c.getAngle()-Math.atan(this.T.helning(p.x));if(n>.3)c.applyTorque(-Math.min(1.1,(n-.3)*1.7)*b.g*(K.steiler?3.0:3)*this.arm,true)}}
  // Vindkast: sterkest i lufta, og snur mellom medvind og motvind
  if(b.vind){const mv=b.medvind??.25,sv=1-mv;this.vind=b.vind*(mv+Math.sin(this.t*.55)*.8*sv+Math.sin(this.t*1.37+2)*.45*sv);if(liv&&this.T&&p0(this)>25)c.applyForceToCenter(new Vec2(this.vind*(bakke?.4:1),0),true)}
  // Vinger som suger bilen fast: holder den nede over bakketopper så lenge farten og kurven ikke blir for mye.
  // Slipper begge hjulparene, er trykket brutt til du har stått på bakken igjen en liten stund.
  this.trykk=0;
  if(this.sug&&liv){const rett=Math.abs(c.getAngle()-Math.atan(this.T.helning(px)))<.3;this.feste=bakke&&rett?this.feste+DT*(hb.k&&hf.k?3:2):Math.max(0,this.feste-DT*2);if(!bakke&&this.fri>.14)this.feste=0;this.feste=Math.min(.35,this.feste);
   if(this.feste>.1)this.press(Math.min(this.sugMaks,this.sug*(v.x*v.x+v.y*v.y)),v)}
  else if(this.steil>0&&this.landT>0)this.press(60,v);
  this.trykkVis=Math.max((this.trykkVis||0)*(1-DT*3),Math.min(1.2,this.trykk));
  // Marktrykk rett etter at hjulene slipper: bilen følger bakken over småkuler, men letter fortsatt på ordentlige hopp
  this.fri=bakke?0:(this.fri||0)+DT;if(liv&&this.fri<.16&&!this.tak&&Math.cos(c.getAngle())>.5)c.applyForceToCenter(new Vec2(0,-b.g*(bakke?.5:1.5)*2.9*(this.K.marktrykk||1)),true);
  // Monstertruck på bakhjulene: venstre og høyre styrer vinkelen direkte, og uten trykk synker nesa rolig. Ingen fartsgrense.
  // Lander den på bakhjulene, hjelper den til en liten stund, så smellet ikke slår forhjulene ned.
  if(K.steiler){this.landT=Math.max(0,(this.landT||0)-DT);if(hf.k){this.landT=0;this.oppe=false}if(gass&&hb.k&&(vipp>0||this.landT>0))this.oppe=true;const n=c.getAngle()-Math.atan(this.T.helning(px)),paa=liv&&gass&&!hf.k&&!this.tak&&n>.05&&n<1.45&&this.oppe;this.steil=paa&&hb.k?.18:paa?Math.max(0,this.steil-DT):0;
   if(this.steil>0){const f=.07*v.x+1.2,hd=(Math.atan(this.T.helning(px+f+.8))-Math.atan(this.T.helning(px-.4)))/(f+1.2)*v.x,maal=klem(hd,-2.4,2.4)+(vipp?vipp*1.15:this.landT>0?0:-.24);
    c.setAngularDamping(0);c.applyTorque(klem((maal-c.getAngularVelocity())*26,-34,34)*this.I,true)}}
  // Ballonger: halve vekten i lufta, og aldri for hard landing
  if(liv&&!bakke&&this.kp.ballong>0)c.applyForceToCenter(new Vec2(0,VEKT*(b.g*.55+(v.y<-7?(-7-v.y)*3:0))),true);
  // Samlebånd: drar bilen mot båndets fart
  if(liv&&bakke)for(const o of this.T.baand)if(px>o.x0&&px<o.x1)c.applyForceToCenter(new Vec2(klem((o.v-v.x)*1.6,-8,15)*VEKT,0),true);
  // Smelte: treg å kjøre i, og stopper du blir det slutt
  let iSmelta=false;if(liv)for(const o of this.T.smelte)if(px>o.x0-.5&&px<o.x1+.5&&(hb.getPosition().y-hb.R<o.y&&hb.getPosition().x>o.x0||hf.getPosition().y-hf.R<o.y&&hf.getPosition().x<o.x1)){iSmelta=true;if(v.x>6)c.applyForceToCenter(new Vec2(-v.x*.55*VEKT,0),true)}
  if(iSmelta){this.brent+=DT;if(!this.sprutT||this.sprutT<this.t-.12){this.sprutT=this.t;this.hend.push({t:'sprut'})}}else this.brent=Math.max(0,this.brent-DT*2);
  // Når vingene slipper taket, skal ikke bilen arve rotasjonen fra bakketoppen
  if(this.sug){if(!bakke&&this.fri<DT*1.5)this.slapp=.4;if(bakke)this.slapp=0;if(this.slapp>0){this.slapp-=DT;if(!vipp&&!this.vippet)c.applyTorque(-klem(c.getAngularVelocity()*32,-150,150)*this.I,true)}}
  // Trampoliner og trampolineskyer
  if(liv&&bakke&&this.sprettT<=0&&Math.cos(c.getAngle())>0)for(const o of this.T.sprett)if(px>o.x0&&px<o.x1){const ned=Math.max(0,-(this.fvy||0)),opp=Math.min(o.kick*1.9,Math.max(o.kick,ned*.95+o.kick*.35));this.sprettT=.4;for(const q of[c,hb,hf]){const u=q.getLinearVelocity();q.setLinearVelocity(new Vec2(u.x,opp))}c.setAngularVelocity(w*.3);this.hend.push({t:'sprett',o,v:opp});break}
  this.sprettT-=DT;
  // Slår bilen gjennom en hengebru i ekstrem fart, løftes den opp på planken igjen
  if(liv)for(const q of this.br){const y=this.T.h(px)+K.H;if(px>q.s.x+1&&px<q.s.x+q.s.L-1&&py<y-2.2){const d=y+.35-py;for(const u of[c,hb,hf]){const o=u.getPosition();u.setTransform(new Vec2(o.x,o.y+d),u.getAngle());u.setLinearVelocity(new Vec2(u.getLinearVelocity().x*.8,0))}}}
  // Loop: kjør inn nederst med litt fart
  if(liv&&bakke)for(const o of this.T.loop)if(!o.tatt&&px>=o.x&&px<o.x+2.5&&v.x>3&&Math.cos(c.getAngle())>.6){o.tatt=1;this.lop={x:o.x,y:o.y,R:o.R,a:0,v:v.x,o};this.hj=null;this.hend.push({t:'loopinn'});break}
  // Etter et skjoldsmell rettes bilen ut i lufta
  if(this.immun>0)this.immun-=DT;
  if(this.reis>0){const d=Math.atan(this.T.helning(px))-c.getAngle(),wv=klem(d/Math.max(.1,this.reis)*1.25,-14,14);c.setAngularVelocity(wv);for(const h of[hb,hf]){const q=h.getPosition();h.setLinearVelocity(new Vec2(v.x-wv*(q.y-py),v.y+wv*(q.x-px)))}this.reis-=DT;if(this.reis<=0)c.setAngularVelocity(0)}
  // Står karosseriet fast i bakken med full gass, løftes bilen løs
  this.fast=liv&&gass&&this.ck>0&&Math.hypot(v.x,v.y)<.35?(this.fast||0)+DT:0;if(this.fast>1.3){this.fast=0;const a=Math.atan(this.T.helning(px)),co=Math.cos(a),si=Math.sin(a),y=this.T.h(px)+this.K.H+.75;c.setTransform(new Vec2(px,y),a);[hb,hf].forEach((h,i)=>{const dx=this.K.x[i],dy=this.K.R[i]-this.K.H;h.setTransform(new Vec2(px+dx*co-dy*si,y+dx*si+dy*co),h.getAngle())});for(const q of[c,hb,hf]){q.setLinearVelocity(new Vec2(2,1));q.setAngularVelocity(0)}}
  this.fvy=v.y;
  // Boost-felt: et kraftig dytt langs bakken, rett før hoppet
  if(liv&&!this.boostT){const x=c.getPosition().x;if(bakke||c.getPosition().y-this.T.h(x)<this.K.H+1.1)for(const o of this.T.felt)if(!o.tatt&&x>o.x0-.8&&x<o.x1+.8){o.tatt=1;this.boostT=.5;this.hend.push({t:'boost'});break}}
  if(this.boostT>0&&!this.lop){this.boostT=Math.max(0,this.boostT-DT);const h=Math.atan(this.T.helning(c.getPosition().x)),a=bakke?h:c.getAngle();if(liv&&Math.hypot(v.x,v.y)<s.vmaks+13*(this.K.boost||1))c.applyForceToCenter(new Vec2(Math.cos(a)*20*VEKT*(this.K.boost||1),Math.sin(a)*20*VEKT*(this.K.boost||1)),true)}
  this.smell=0;this.w.step(DT,8,4);
  if(this.smell>3.2&&(this.sistSmell||0)<this.t-.15){this.sistSmell=this.t;this.hend.push({t:'smell',v:this.smell})}
  const p=c.getPosition(),vinkel=c.getAngle();
  // Drivstoff
  if(liv){this.bensin=Math.max(0,this.bensin-DT/(s.tank*b.tank)*(gass||brems?1:.45));}
  // Avstand og etapper
  if(liv&&p.x>this.maks){const m=Math.floor(p.x),g=Math.floor(this.maks);this.maks=p.x;if(m>g){this.rest+=(m-g)*b.mult;const k=Math.floor(this.rest);this.rest-=k;this.inn('avstand',k)}
   while(this.maks>=etappe(this.et)){this.inn('etapper',30*this.et*b.mult,{t:'etappe',n:this.et});this.et++}}
  // Mynter og kanner
  const co=Math.cos(vinkel),si=Math.sin(vinkel),naer=o=>{const dx=o.x-p.x,dy=o.y-p.y,lx=dx*co+dy*si,ly=-dx*si+dy*co;return Math.abs(lx)<2.15&&ly>-1.2&&ly<1.6};
  if(liv){
   for(const o of this.T.mynter)if(!o.tatt&&Math.abs(o.x-p.x)<3&&naer(o)){o.tatt=1;this.ant.mynter++;const kr=Math.round(o.v*b.mult);this.inn('mynter',kr,{t:'mynt',o})}
   if(this.kp.magnet>0)for(const o of this.T.mynter)if(!o.tatt&&o.x>p.x-9&&o.x<p.x+17){const dx=p.x+.5-o.x,dy=p.y+.3-o.y,d=Math.hypot(dx,dy);if(d<15){const f=Math.min(d,(16+Math.max(0,v.x)*1.1)*DT)/d;o.x+=dx*f;o.y+=dy*f}}
   for(const o of this.T.kraft)if(!o.tatt&&Math.abs(o.x-p.x)<2.7&&Math.abs(o.y-p.y)<(o.type==='dobbel'?2.5:2.6)){o.tatt=1;this.kp[o.type]=KRAFT[o.type].tid;this.hend.push({t:'kraft',type:o.type,o})}
   for(const o of this.T.kanner)if(!o.tatt&&Math.abs(o.x-p.x)<2.1){o.tatt=1;this.bensin=1;this.tom=0;this.hend.push({t:'kanne',o})}
  }
  // Luft og triks. Pengene kommer først når du har landet på hjulene.
  const naa=hb.k>0||hf.k>0,terskel=b.g<8?2.8:1.4;
  if(liv&&!naa&&!this.tak){
   if(!this.luft){this.rot=0;this.ref=this.ytter=0;this.nB=this.nF=0;this.inv=0;this.reddet=null}
   this.luft+=DT;this.rot+=c.getAngularVelocity()*DT;
   // Rotasjonen deles i etapper, så baklengs og forlengs i samme hopp telles hver for seg
   const dir=Math.sign(this.ytter-this.ref);if(!dir||(this.rot-this.ytter)*dir>0)this.ytter=this.rot;else if((this.ytter-this.rot)*dir>.5){this.rundt(this.ytter-this.ref);this.ref=this.ytter;this.ytter=this.rot}
   // På hodet: må holdes en stund, og rettes opp like før landing
   if(Math.cos(vinkel)<-.35)this.inv+=DT;else{if(this.inv>(b.g<8?1.6:.9))this.reddet={s:this.inv,t:0};this.inv=0}
   if(this.reddet)this.reddet.t+=DT}
  else if(this.luft>0){
   if(this.K.steiler&&this.luft>.3&&hb.k>0&&!hf.k)this.landT=1.4;
   this.rundt(this.ytter-this.ref);const n=this.nB+this.nF,begge=this.nB>0&&this.nF>0,red=this.reddet&&this.reddet.t<(b.g<8?1.3:.8)?this.reddet.s:0;
   if(this.luft>.12&&(n||red||this.luft>terskel)){this.vent={luft:this.luft,n,fram:this.nF>this.nB,veksel:begge,red,t:0,begge:0};
     // Lander du et triks på bare ett hjulpar, er super- eller megakombo i spill
     if(!(hb.k>0&&hf.k>0))this.sup={type:hb.k>0?'bak':'fram',verdi:(saltoVerdi(n)+(red?120:0)+10*this.luft)*(b.triks||1),fart:v.x,t:0,m:0,opp:0}}
   this.luft=0;this.rot=0;this.inv=0}
  if(this.vent&&liv){const q=this.vent;q.t+=DT;if(hb.k>0&&hf.k>0&&q.t<.13)q.begge=1;
   if(this.tak)this.vent=null;else if(q.t>.45&&(naa||Math.cos(vinkel)>.4)){this.vent=null; // et sprett etter landing sletter ikke trikset

    const l=[];
    if(q.n){this.ant.salto+=q.n;l.push(q.veksel?[(saltoVerdi(q.n)+250)*(b.triks||1),{t:'veksel',n:q.n}]:[saltoVerdi(q.n)*(b.triks||1),{t:'salto',n:q.n,fram:q.fram}])}
    if(q.red)l.push([(120+60*Math.min(q.red,5))*(b.triks||1),{t:'reddet',s:q.red}]);
    if(q.luft>terskel){this.ant.luft=Math.max(this.ant.luft,q.luft);l.push([10*q.luft*(b.triks||1),{t:'luft',s:q.luft}])}
    if(q.begge&&(q.n||q.luft>terskel))l.push([15,{t:'perfekt'}]);
    if(l.length)this.triks(l,q.veksel||(q.red&&q.n)?2:1)}}
  // Kjøring på to hjul: lønnes per meter når du er nede igjen. Små hopp underveis er lov.
  const bak=hb.k>0&&!hf.k,fram=hf.k>0&&!hb.k,H=this.hj;
  if(liv){
   const nese=vinkel-Math.atan(this.T.helning(p.x)),type=bak&&nese>.1?'bak':fram&&nese<-.1?'fram':'';
   if(type&&v.x>1.5&&!this.tak){if(H&&H.type===type){H.m+=v.x*DT;H.pause=0}else if(!H||H.pause>.12)this.hj={type,m:0,pause:0}}
   else if(H)H.pause+=DT;
   const h=this.hj;if(h&&h.pause>(this.K.steiler?.45:.3)){this.hj=null;if(!this.tak)this.hjulferdig(h)}
  }else this.hj=null;
  const S=this.sup;
  if(S){S.t+=DT;const annet=S.type==='bak'?hf.k>0:hb.k>0;S.m+=Math.max(0,v.x)*DT;S.opp=naa?0:S.opp+DT; // et lite sprett er lov, så lenge de andre hjulene ikke treffer
   if(!liv||annet||this.tak||S.opp>.55||S.t>3)this.sup=null;
   else if(naa&&S.m>=SUPER_MIN[S.type]&&!this.vent){this.sup=null;this.ant.super++;const tapt=Math.max(0,S.fart-v.x);
    this.triks([S.type==='bak'?[100+S.verdi,{t:'super'}]:[250+2*S.verdi+12*tapt,{t:'mega'}]],2);if(S.type==='fram')this.turbo=Math.min(9,3+tapt*.7)}}
  // Megakombo gir tilbake fart når du er nede på alle fire
  if(this.turbo>0&&liv&&hb.k>0&&hf.k>0){if(!this.turboT){this.turboT=.5;this.hend.push({t:'turbo'})}}
  if(this.turboT>0){this.turboT-=DT;if(liv){const f=this.turbo/.5*2.9;c.applyForceToCenter(new Vec2(f*co,f*si),true)}if(this.turboT<=0){this.turbo=0;this.turboT=0}}
  // Komboen teller bare ned når du kjører vanlig på bakken
  if(!liv)this.kombo=this.kt=0;else if(this.kombo&&naa&&!this.vent&&!this.sup&&!(this.hj&&this.hj.m>2)){this.kt-=DT;if(this.kt<=0){this.kombo=0;this.kt=0}}
  // Slutt
  if(liv&&this.immun<=0&&this.kp.skjold>0&&(this.tak&&(Math.cos(vinkel)<.5||this.takT>.3)||this.brent>1))this.reddes(this.tak?Math.max(0,-this.fvy):0);
  if(liv&&this.brent>1){this.krasj=DT;this.aarsak='smelte';this.vent=null;this.hend.push({t:'krasj'})}
  if(this.tak){this.takT+=DT;if(liv&&this.immun<=0&&!this.krasj&&(this.takFart>(this.K.id==='monster'?7:4.5)&&Math.cos(vinkel)<.5||this.takT>.55)){this.krasj=DT;this.aarsak='tak';this.vent=null;this.hend.push({t:'krasj'})}}else this.takT=0;
  if(this.krasj){this.krasj+=DT;if(this.krasj>1.9)this.slutt()}
  else if(this.bensin<=0){if(!this.tomMeldt){this.tomMeldt=1;this.hend.push({t:'tom'})}this.tom+=DT;const f=Math.hypot(v.x,v.y);this.staa=f<.5?(this.staa||0)+DT:0;if(this.staa>1.1||this.tom>9){this.aarsak='tom';this.slutt()}}else{this.tomMeldt=0;this.staa=0}
  if((this.nm=(this.nm||0)+1)%30===0)this.mark();
 }
 rundt(d){const n=Math.floor((Math.abs(d)+.75)/(2*Math.PI));if(d>0)this.nB+=n;else this.nF+=n}
 hjulferdig(h){if(h.m>=HJUL_MIN[h.type])this.triks([[h.m*(h.type==='bak'?1.2:3),{t:'hjul',type:h.type,m:h.m}]])}
 slutt(){if(!this.ferdig){if(!this.krasj&&this.hj)this.hjulferdig(this.hj);this.ferdig=true;this.aarsak||='stopp';this.hend.push({t:'slutt'})}}
}
