// Kneika: fysikk, baner og økonomi. Ingen grafikk her, så alt kan testes i Node.
import {World,Vec2,Chain,Box,Polygon,Circle,WheelJoint} from 'planck';

export const DT=1/120, STEG=.5, CHUNK=48, HJUL_R=.44, HJUL_X=1.15, HJUL_Y=-.5;

// helning: [start, maks] (stigningstall), ru: småhumper, hopp/vask/krater: hvor ofte de dukker opp
// km: låses opp når du har kjørt så mange meter til sammen. pris: kjøpes for kroner.
// blokk/trapp: hindre du må lene deg over. rampe: hvor store hoppene er. vind: vindkast. kraft/fart: motoren i tung eller lett tyngdekraft
export const BANER=[
 {id:'lista',navn:'Lista',tekst:'Jorder og sanddyner. Fin å lære på.',km:0,g:12.5,grep:1,mult:1,seed:71,
  helning:[.36,1.15],over:1000,tank:1,len:[14,30],ru:.022,hopp:.2,vask:.12,krater:0},
 {id:'heia',navn:'Heia',tekst:'Bratte kneiker og stokker over stien.',km:1500,g:12.5,grep:.92,mult:1.4,seed:29,
  helning:[.5,1.3],over:950,tank:1.12,len:[12,25],ru:.05,hopp:.2,vask:.12,krater:0,blokk:.12,bh:[.16,.3]},
 {id:'vidda',navn:'Vidda',tekst:'Is og snø. Dårlig grep, lange sklier.',km:5000,g:12.5,grep:.36,mult:1.9,seed:44,
  helning:[.42,1.15],over:1000,tank:1,len:[16,34],ru:.014,hopp:.24,vask:.1,krater:0},
 {id:'maanen',navn:'Månen',tekst:'En sjettedel av tyngden på jorda. Store ramper og kratre.',pris:15000,g:4.4,grep:.95,mult:2.3,seed:90,triks:.5,
  helning:[.45,1.2],over:1100,tank:1.3,len:[16,34],ru:.03,hopp:.34,vask:0,krater:.26,rampe:1.45},
 {id:'saturn',navn:'Saturn',tekst:'Kjør på skyene. Litt tyngre enn jorda, og vindkast som skyver bilen.',pris:35000,g:13.3,grep:.7,mult:2.9,seed:12,
  helning:[.42,1.2],over:1000,tank:1.15,len:[17,36],ru:.012,hopp:.3,vask:.2,krater:.08,rampe:1.2,vind:9},
 {id:'sola',navn:'Sola',tekst:'Så tungt at du knapt letter. Len bilen over blokker og trapper.',pris:75000,g:30,grep:1.0,mult:3.5,seed:58,kraft:1.05,fart:.62,
  helning:[.16,.5],over:700,tank:1.05,len:[10,20],ru:.012,hopp:0,vask:.08,krater:0,blokk:.34,trapp:.2,bh:[.42,1.0],ht:[.3,.6]},
];

export const MAKS=10, KOMBO_TID=3.5, KOMBO_MAKS=5, HJUL_MIN={bak:8,fram:5}, SUPER_MIN={bak:8,fram:3};   // sekunder på bakken mellom triks, og høyeste ganger
export const DELER=[
 {id:'motor',navn:'Motor',tekst:'Mer kraft og høyere toppfart',pris:220},
 {id:'dekk',navn:'Dekk',tekst:'Bedre grep i bratte bakker',pris:180},
 {id:'demping',navn:'Demping',tekst:'Mykere landinger',pris:180},
 {id:'tank',navn:'Tank',tekst:'Kjør lenger på hver fylling',pris:200},
 {id:'balanse',navn:'Balanse',tekst:'Roter raskere i lufta',pris:150},
];
export const pris=(del,n)=>n>=MAKS?Infinity:Math.round(del.pris*1.5**n/10)*10;
export const spek=n=>({
 moment:8.8+n.motor*1.05, omega:33+n.motor*3.1, mu:.95+n.dekk*.17,
 hz:2.5+n.demping*.12, demp:.5+n.demping*.042, ro:.25+n.demping*.09,
 tank:16.5+n.tank*2.2, luft:12.5+n.balanse*1.1, rotfart:4.4+n.balanse*.28,
});

export const etappe=n=>n<=0?0:100*n+25*n*(n+1);   // 150, 350, 600, 900 ...
export const rng=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const klem=(v,a,b)=>v<a?a:v>b?b:v, glatt=t=>t*t*(3-2*t);

// --- Terreng: en rekke segmenter som lages etter hvert som du kjører ---
export class Terreng{
 constructor(b){this.b=b;this.R=rng(b.seed*7919);this.S=[{x:-60,L:78,y:0,dy:0,t:'s'}];this.opp=true;this.mynter=[];this.kanner=[];this.nesteMynt=26;this.nesteKanne=105;this.c=new Map();this.i=0}
 slutt(){const s=this.S[this.S.length-1];return[s.x+s.L,s.y+(s.t==='s'||s.t==='r'||s.t==='p'?s.dy:0)]}
 lag(til){
  const {b,R}=this;
  for(;;){const [x,y]=this.slutt();if(x>til)return;
   const v=klem(x/b.over,0,1.2),m=b.helning[0]+(b.helning[1]-b.helning[0])*v**.8,L=b.len[0]+R()*(b.len[1]-b.len[0]);let s;
   const q=R(),kan=x>60&&this.S[this.S.length-1].t==='s';
   if(kan&&q<b.krater)s={x,L:L*.9,y,dy:-Math.min(5.5,L*.9*m/3.6),t:'k'};
   else if(kan&&q<b.krater+b.vask)s={x,L:3.4*(3+(R()*3|0)),y,dy:.32+.34*v,t:'w'};
   else if(kan&&q<b.krater+b.vask+(b.blokk||0))s={x,L:1.6+2+R()*3.5,y,dy:b.bh[0]+(b.bh[1]-b.bh[0])*Math.min(1,v)*(.6+R()*.4),t:'t'};
   else if(kan&&q<b.krater+b.vask+(b.blokk||0)+(b.trapp||0)){const n=2+(R()*3|0);s={x,L:n*2.6,y,dy:n*(b.ht[0]+(b.ht[1]-b.ht[0])*Math.min(1,v)),t:'p',n}}
   else{
    let opp=this.opp;if(y>13)opp=false;if(y<-13)opp=true;this.opp=!opp;
    const k=m*(.5+R()*.5);
    if(opp&&x>45&&R()<b.hopp){const l=L*.62*(b.rampe||1);s={x,L:l,y,dy:l*Math.min(k,.85)/2,t:'r'}}
    else s={x,L,y,dy:(opp?1:-1)*L*k/1.5,t:'s'};
   }
   this.S.push(s);
  }}
 raa(x){
  this.lag(x+2);const S=this.S;let i=this.i;if(i>=S.length||S[i].x>x)i=0;while(i<S.length-1&&S[i].x+S[i].L<=x)i++;this.i=i;
  const s=S[i],t=klem((x-s.x)/s.L,0,1);let y=s.y;
  if(s.t==='s')y+=s.dy*glatt(t);else if(s.t==='r')y+=s.dy*t*t;else if(s.t==='t'){const u=t*s.L;y+=s.dy*klem(Math.min(u/.6,(s.L-u)/.6),0,1)}else if(s.t==='p'){const u=t*s.n,f=Math.floor(Math.min(u,s.n-1e-6));y+=s.dy/s.n*(f+klem((u-f)*2.6/.6,0,1))}else if(s.t==='k')y+=s.dy*Math.sin(Math.PI*t)**1.5;else y+=s.dy*(1-Math.cos(2*Math.PI*Math.round(s.L/3.4)*t))/2;
  const f=klem((x-20)/60,0,1)*this.b.ru;return y+f*(Math.sin(x*1.35)+Math.sin(x*2.2+1.3)*.55+Math.sin(x*.7+.5)*1.6)}
 // Er dette et hinder (blokk eller trapp)?
 hinder(x){this.lag(x+2);for(const s of this.S)if(s.x+s.L>x)return s.x<=x&&(s.t==='t'||s.t==='p');return false}
 // Høyde på rutenettet (samme punkter brukes av fysikk og grafikk)
 pkt(i){let v=this.c.get(i);if(v===undefined){v=this.raa(i*STEG);if(this.c.size>6000)this.c.clear();this.c.set(i,v)}return v}
 h(x){const i=Math.floor(x/STEG),f=x/STEG-i;return this.pkt(i)*(1-f)+this.pkt(i+1)*f}
 helning(x){return(this.h(x+.6)-this.h(x-.6))/1.2}
 ting(til){
  const R=this.Rt??=rng(this.b.seed*131+7);
  while(this.nesteMynt<til){
   const x0=this.nesteMynt,n=5+(R()*4|0),v=x0<500?5:x0<1200?(R()<.5?10:5):(R()<.4?20:10);
   const s=this.S.find(s=>s.x<=x0+20&&s.x+s.L>x0&&s.t==='r'),hopp=s&&s.x>30,a=hopp?s.x+s.L-1:x0;
   for(let i=0;i<n;i++){const x=a+i*1.7,bue=hopp?Math.sin(Math.PI*(i+.5)/n)*1.6:0;const y=hopp?Math.max(this.h(x)+1.1,this.h(a)+1.1+bue-i*.22):this.h(x)+1.05;this.mynter.push({x,y,v,id:this.mynter.length})}
   this.nesteMynt=Math.max(x0,a)+n*1.7+26+R()*34;
  }
  while(this.nesteKanne<til){const x=this.nesteKanne;this.kanner.push({x,y:this.h(x)+1.1,id:this.kanner.length});this.nesteKanne+=100+Math.min(330,x*.21)+R()*20}
 }
}

const p0=t=>t.c.getPosition().x;
// --- Én tur ---
export class Tur{
 constructor(bane,niv){
  this.b=bane;this.s=spek(niv);if(bane.g<10)this.s.moment*=bane.g/12.5*1.15;this.s.moment*=bane.kraft||1;this.s.omega*=bane.fart||1;if(bane.g>13)this.s.hz*=Math.sqrt(bane.g/12.5); // ellers steiler bilen på månen
  this.T=new Terreng(bane);this.w=new World({gravity:new Vec2(0,-bane.g)});
  this.jord=new Map();this.hend=[];this.t=0;this.ferdig=false;this.krasj=0;this.tom=0;this.aarsak='';
  this.maks=0;this.bensin=1;this.kr=0;this.sum={avstand:0,mynter:0,triks:0,etapper:0};this.ant={salto:0,luft:0,mynter:0};
  this.et=1;this.luft=0;this.rot=0;this.vent=null;this.takT=0;this.tak=0;this.kombo=0;this.kt=0;this.bestKombo=0;this.hj=null;this.sup=null;this.turbo=0;this.ant.super=0;this.rest=0;
  const y0=.94+.02,gr={filterGroupIndex:-1};
  const c=this.c=this.w.createBody({type:'dynamic',position:new Vec2(0,y0),linearDamping:.015,angularDamping:.4});
  c.createFixture(new Box(1.68,.27,new Vec2(0,.02),0),{density:1.15,friction:.25,restitution:.05,...gr});
  c.createFixture(new Polygon([new Vec2(-.6,.29),new Vec2(.78,.29),new Vec2(.34,1.22),new Vec2(-.55,1.22)]),{density:.12,friction:.25,...gr});
  this.takF=c.createFixture(new Box(.5,.06,new Vec2(-.09,1.29),0),{density:.1,friction:.3,...gr});
  const hj=(x,d)=>{const h=this.w.createBody({type:'dynamic',position:new Vec2(x,y0+HJUL_Y)});h.createFixture(new Circle(HJUL_R),{density:.55,friction:this.s.mu,restitution:0,...gr});
   const j=this.w.createJoint(new WheelJoint({motorSpeed:0,maxMotorTorque:1,enableMotor:true,frequencyHz:this.s.hz,dampingRatio:this.s.demp},c,h,h.getPosition(),new Vec2(0,1)));h.k=0;return[h,j]};
  [this.hb,this.jb]=hj(-HJUL_X);[this.hf,this.jf]=hj(HJUL_X);
  const teller=d=>k=>{const a=k.getFixtureA(),b=k.getFixtureB();for(const f of[a,b]){const B=f.getBody();if(B===this.hb||B===this.hf)B.k+=d;else if(f===this.takF){this.tak+=d;if(d>0)this.takFart=Math.hypot(c.getLinearVelocity().x,c.getLinearVelocity().y)}}};
  this.w.on('begin-contact',teller(1));this.w.on('end-contact',teller(-1));
  this.w.on('post-solve',(k,i)=>{const n=i.normalImpulses[0]||0;if(n>this.smell)this.smell=n});this.smell=0;
  this.mark();this.lagre();
 }
 mark(){const x=this.c.getPosition().x,a=Math.floor((x-60)/CHUNK),b=Math.floor((x+170)/CHUNK);
  for(let i=Math.max(-1,a);i<=b;i++)if(!this.jord.has(i)){const p=[],s=i*CHUNK/STEG;for(let j=0;j<=CHUNK/STEG;j++)p.push(new Vec2((s+j)*STEG,this.T.pkt(s+j)));
   const B=this.w.createBody(),ch=new Chain(p,false);ch.setPrevVertex(new Vec2((s-1)*STEG,this.T.pkt(s-1)));ch.setNextVertex(new Vec2((s+CHUNK/STEG+1)*STEG,this.T.pkt(s+CHUNK/STEG+1)));
   B.createFixture(ch,{friction:this.b.grep});this.jord.set(i,B)}
  for(const [i,B] of this.jord)if(i<a-1){this.w.destroyBody(B);this.jord.delete(i)}
  if(!this.vegg){this.vegg=this.w.createBody();this.vegg.createFixture(new Box(.5,20,new Vec2(-14,10),0),{friction:0})}
  this.T.ting(x+170)}
 lagre(){this.f=[this.c,this.hb,this.hf].map(b=>[b.getPosition().x,b.getPosition().y,b.getAngle()])}
 // a = hvor langt vi er mellom forrige og dette steget (jevn bevegelse på alle skjermer)
 pos(a){return[this.c,this.hb,this.hf].map((b,i)=>{const p=b.getPosition(),f=this.f[i];return[f[0]+(p.x-f[0])*a,f[1]+(p.y-f[1])*a,f[2]+(b.getAngle()-f[2])*a]})}
 inn(type,kr,ekstra){kr=Math.round(kr);this.kr+=kr;this.sum[type]+=kr;if(ekstra)this.hend.push({kr,...ekstra})}
 // Triks fra samme landing teller som ett ledd i komboen
 triks(liste,ledd=1){this.kombo+=ledd;this.kt=KOMBO_TID;const x=Math.min(this.kombo,KOMBO_MAKS);this.bestKombo=Math.max(this.bestKombo,x);for(const [kr,e] of liste)this.inn('triks',kr*this.b.mult*x,{...e,x})}
 steg(gass,brems,vipp=0){
  if(this.ferdig)return;this.lagre();this.t+=DT;const {c,hb,hf,s,b}=this,liv=!this.krasj,kraft=liv&&this.bensin>0;
  gass=gass&&kraft;brems=brems&&liv;
  const bakke=hb.k>0||hf.k>0,v=c.getLinearVelocity(),fx=v.x*Math.cos(c.getAngle())+v.y*Math.sin(c.getAngle());
  let ms=0,mt=.12;
  if(gass){ms=-s.omega;mt=s.moment}
  else if(brems){if(fx>1.2||!kraft){ms=0;mt=14}else{ms=s.omega*.42;mt=s.moment*.8}}
  for(const [j,h,del] of[[this.jb,hb,1.12],[this.jf,hf,.88]]){
   if(bakke){j.setMotorSpeed(ms);j.setMaxMotorTorque(mt*del)}
   else{ // I lufta følger hjulene farten til bilen, uten rekyl i karosseriet og uten rykk når du lander
    j.setMaxMotorTorque(0);const rull=v.x/HJUL_R,maal=brems?0:gass?-Math.min(s.omega,Math.max(0,rull)+9):-rull,o=h.getAngularVelocity();h.setAngularVelocity(o+klem(maal-o,-140*DT,140*DT))}
   // Fjæra stivner mot endene, så hjulet aldri går gjennom karosseriet
   const u=j.getJointTranslation(),e=Math.max(0,Math.abs(u)-.17);j.setSpringFrequencyHz(s.hz*(1+e*14));}
  const w=c.getAngularVelocity();vipp=liv?vipp:0;
  // Vipp: +1 løfter nesa, -1 senker den. Virker med en gang i lufta, og som lett vektflytting på bakken.
  if(!bakke&&liv&&!this.tak){
   if(vipp){const mangler=vipp*s.rotfart-w;if(mangler*vipp>0)c.applyTorque(vipp*Math.min(s.luft,Math.abs(mangler)*30)*3.1,true)}
   // Slipper du knappen, stopper rotasjonen raskt. Har du ikke rørt den, beholder bilen den naturlige rotasjonen fra hoppet.
   if(vipp)this.vippet=1;else if(this.vippet)c.applyTorque(-Math.sign(w)*Math.min(s.luft*1.1,Math.abs(w)*11)*3.1,true);
   c.setAngularDamping(vipp?.1:1.6)}
  else{this.vippet=0;c.setAngularDamping(.3+s.ro);if(vipp&&!this.tak){const aktiv=vipp>0?gass:brems;c.applyTorque(vipp*b.g*(aktiv?(hb.k&&hf.k?3.4:2.3):(hb.k&&hf.k?1.2:1.7)),true)}
   // Lander du triks på ett hjulpar og holder rett knapp, demper det smellet som ellers slår de andre hjulene ned
   const S=this.sup;if(S&&S.t<.6&&vipp===(S.type==='bak'?1:-1)&&w*vipp<.2)c.applyTorque(vipp*Math.min(S.type==='bak'?270:320,(.25-w*vipp)*95)*Math.sqrt(b.g/12.5),true);
   // Demper rekylen fra motoren, så bilen kan være kvikk uten å steile
   if(gass&&vipp<=0)c.applyTorque(-s.moment*(fx>s.omega*HJUL_R*.9?0:.8)*((hb.k>0)+(hf.k>0)*.6),true);
   // Hjelp mot å gå rundt bakover på bakhjulene: jo høyere nese, jo mer hold igjen
   if(gass&&vipp<=0&&hb.k&&!hf.k){const p=c.getPosition(),n=c.getAngle()-Math.atan(this.T.helning(p.x));if(n>.3)c.applyTorque(-Math.min(1.1,(n-.3)*1.7)*b.g*3,true)}}
  // Vindkast: sterkest i lufta, og snur mellom medvind og motvind
  if(b.vind){this.vind=b.vind*(.25+Math.sin(this.t*.55)*.6+Math.sin(this.t*1.37+2)*.35);if(liv&&this.T&&p0(this)>25)c.applyForceToCenter(new Vec2(this.vind*(bakke?.4:1),0),true)}
  // Marktrykk rett etter at hjulene slipper: bilen følger bakken over småkuler, men letter fortsatt på ordentlige hopp
  this.fri=bakke?0:(this.fri||0)+DT;if(liv&&this.fri<.16&&!this.tak&&Math.cos(c.getAngle())>.5)c.applyForceToCenter(new Vec2(0,-b.g*(bakke?.5:1.5)*2.9),true);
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
   for(const o of this.T.kanner)if(!o.tatt&&Math.abs(o.x-p.x)<2.1){o.tatt=1;this.bensin=1;this.tom=0;this.hend.push({t:'kanne',o})}
  }
  // Luft og triks. Pengene kommer først når du har landet på hjulene.
  const naa=hb.k>0||hf.k>0,terskel=b.g<8?2.8:1.4;
  if(liv&&!naa&&!this.tak){this.luft+=DT;this.rot+=c.getAngularVelocity()*DT;this.land=0}
  else if(this.luft>0){
   if(this.luft>.12){const n=Math.floor((Math.abs(this.rot)+.75)/(2*Math.PI));if(n||this.luft>terskel){this.vent={luft:this.luft,n,fram:this.rot<0,t:0,begge:0};
     // Lander du et triks på bare ett hjulpar, er super- eller megakombo i spill
     if(!(hb.k>0&&hf.k>0))this.sup={type:hb.k>0?'bak':'fram',verdi:(45*n*(n+1)+10*this.luft)*(b.triks||1),fart:v.x,t:0,m:0,opp:0}}}
   this.luft=0;this.rot=0}
  if(this.vent&&liv){const q=this.vent;q.t+=DT;if(hb.k>0&&hf.k>0&&q.t<.13)q.begge=1;
   if(this.tak)this.vent=null;else if(q.t>.45&&naa){this.vent=null;
    const l=[];
    if(q.n){this.ant.salto+=q.n;l.push([45*q.n*(q.n+1)*(b.triks||1),{t:'salto',n:q.n,fram:q.fram}])}
    if(q.luft>terskel){this.ant.luft=Math.max(this.ant.luft,q.luft);l.push([10*q.luft*(b.triks||1),{t:'luft',s:q.luft}])}
    if(q.begge&&(q.n||q.luft>terskel))l.push([15,{t:'perfekt'}]);
    if(l.length)this.triks(l)}}
  // Kjøring på to hjul: lønnes per meter når du er nede igjen. Små hopp underveis er lov.
  const bak=hb.k>0&&!hf.k,fram=hf.k>0&&!hb.k,H=this.hj;
  if(liv){
   const nese=vinkel-Math.atan(this.T.helning(p.x)),type=bak&&nese>.1?'bak':fram&&nese<-.1?'fram':'';
   if(type&&v.x>1.5&&!this.tak){if(H&&H.type===type){H.m+=v.x*DT;H.pause=0}else if(!H||H.pause>.12)this.hj={type,m:0,pause:0}}
   else if(H)H.pause+=DT;
   const h=this.hj;if(h&&h.pause>.3){this.hj=null;if(!this.tak)this.hjulferdig(h)}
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
  if(this.tak){this.takT+=DT;if(liv&&(this.takFart>4.5&&Math.cos(vinkel)<.5||this.takT>.55)){this.krasj=DT;this.aarsak='tak';this.vent=null;this.hend.push({t:'krasj'})}}else this.takT=0;
  if(this.krasj){this.krasj+=DT;if(this.krasj>1.9)this.slutt()}
  else if(this.bensin<=0){if(!this.tomMeldt){this.tomMeldt=1;this.hend.push({t:'tom'})}this.tom+=DT;const f=Math.hypot(v.x,v.y);this.staa=f<.5?(this.staa||0)+DT:0;if(this.staa>1.1||this.tom>9){this.aarsak='tom';this.slutt()}}else{this.tomMeldt=0;this.staa=0}
  if((this.nm=(this.nm||0)+1)%30===0)this.mark();
 }
 hjulferdig(h){if(h.m>=HJUL_MIN[h.type])this.triks([[h.m*(h.type==='bak'?1.2:3),{t:'hjul',type:h.type,m:h.m}]])}
 slutt(){if(!this.ferdig){if(!this.krasj&&this.hj)this.hjulferdig(this.hj);this.ferdig=true;this.aarsak||='stopp';this.hend.push({t:'slutt'})}}
}
