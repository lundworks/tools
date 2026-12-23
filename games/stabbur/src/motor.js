// Stabbur: reglene. Ingen grafikk her, så alt kan testes i Node.
export const B=10,H=20,HT=40;                       // bredde, synlig høyde, høyde i alt
export const NAVN=['','I','O','T','S','Z','J','L'];
// Ruter i utgangsstilling, y oppover, i en boks på n × n
const FORM=[null,[4,[0,2],[1,2],[2,2],[3,2]],[0,[1,1],[2,1],[1,2],[2,2]],[3,[0,1],[1,1],[2,1],[1,2]],[3,[0,1],[1,1],[1,2],[2,2]],[3,[0,2],[1,2],[1,1],[2,1]],[3,[0,2],[0,1],[1,1],[2,1]],[3,[2,2],[0,1],[1,1],[2,1]]];
export const RUTER=FORM.map(f=>{if(!f)return null;const [n,...r]=f,ut=[r];for(let i=1;i<4;i++)ut.push(n?ut[i-1].map(([x,y])=>[y,n-1-x]):r);return ut});
// Forskyvninger som prøves når en brikke vris inntil noe (SRS). Nøkkel: fra-til
const a=[[0,0],[-1,0],[-1,1],[0,-2],[-1,-2]],b=[[0,0],[1,0],[1,-1],[0,2],[1,2]],c=[[0,0],[1,0],[1,1],[0,-2],[1,-2]],d=[[0,0],[-1,0],[-1,-1],[0,2],[-1,2]];
const e=[[0,0],[-2,0],[1,0],[-2,-1],[1,2]],f=[[0,0],[2,0],[-1,0],[2,1],[-1,-2]],g=[[0,0],[-1,0],[2,0],[-1,2],[2,-1]],h=[[0,0],[1,0],[-2,0],[1,-2],[-2,1]];
const SPARK={'01':a,'10':b,'12':b,'21':a,'23':c,'32':d,'30':d,'03':c},SPARK_I={'01':e,'10':f,'12':g,'21':h,'23':f,'32':e,'30':h,'03':g};
export const tyngde=n=>{n=Math.min(n,20);return Math.pow(.8-(n-1)*.007,n-1)}; // sekunder per rad
export const LAAS=.5,MAKSFLYTT=15,RYDD=.3;
const POENG=[0,100,300,500,800],VRI=[400,800,1200,1600],MINI=[100,200,400],TOMT=[0,800,1200,1800,2000];

export class Spill{
 constructor(modus='maraton',start=1,tilfeldig=Math.random){Object.assign(this,{modus,start,niv:start,poeng:0,linjer:0,t:0,hold:0,holdt:false,kombo:-1,b2b:false,rydd:0,rader:[],pose:[],neste:[],slutt:'',myk:false,brikker:0,firere:0,bestKombo:0,ko:0});
  this.tf=tilfeldig;this.brett=Array.from({length:HT},()=>Array(B).fill(0));this.ut=[];this.fyll();this.nyBrikke()}
 // Lagring midt i et spill
 lagre(){const {tf,ut,...o}=this;return JSON.parse(JSON.stringify(o))}
 static last(o){const s=new Spill(o.modus,o.start);Object.assign(s,o,{ut:[],myk:false});return s}
 meld(type,o={}){this.ut.push({type,...o})}
 fyll(){while(this.neste.length<6){if(!this.pose.length){this.pose=[1,2,3,4,5,6,7];for(let i=6;i>0;i--){const j=this.tf()*(i+1)|0;[this.pose[i],this.pose[j]]=[this.pose[j],this.pose[i]]}}this.neste.push(this.pose.pop())}}
 ruter(p=this.p){return RUTER[p.k][p.r].map(([x,y])=>[x+p.x,y+p.y])}
 ledig(k,r,x,y){return RUTER[k][r].every(([i,j])=>{i+=x;j+=y;return i>=0&&i<B&&j>=0&&j<HT&&!this.brett[j][i]})}
 nyBrikke(k=0){if(!k){k=this.neste.shift();this.fyll();this.holdt=false}
  this.p={k,r:0,x:3,y:k===1?18:19};this.fall=0;this.laas=0;this.flyttet=0;this.lav=99;this.vridd=false;this.brikker++;
  if(!this.ledig(k,0,this.p.x,this.p.y)){this.ferdig('full');return}
  if(this.ko){const d=this.ko;this.ko=0;this.vri(d)}
  if(this.kan(0,-1))this.p.y--;this.lav=this.p.y;this.meld('ny',{k})}
 kan(dx,dy){const p=this.p;return this.ledig(p.k,p.r,p.x+dx,p.y+dy)}
 get aktiv(){return !this.slutt&&this.rydd<=0}
 roert(){if(this.flyttet<MAKSFLYTT){if(this.laas>0||!this.kan(0,-1))this.flyttet++;this.laas=0}}
 flytt(dx){if(!this.aktiv||!this.kan(dx,0))return false;this.p.x+=dx;this.vridd=false;this.roert();this.meld('flytt');return true}
 vri(d){if(this.slutt)return false;if(this.rydd>0){this.ko=d;return false}const p=this.p;if(p.k===2){this.meld('vri');return true}
  const til=(p.r+d+4)%4,l=(p.k===1?SPARK_I:SPARK)[''+p.r+til];
  for(let i=0;i<l.length;i++){const [x,y]=l[i];if(this.ledig(p.k,til,p.x+x,p.y+y)){p.x+=x;p.y+=y;p.r=til;this.vridd=true;this.spark=i;this.lav=Math.min(this.lav,p.y);this.roert();this.meld('vri');return true}}
  return false}
 bunn(){let y=this.p.y;while(this.ledig(this.p.k,this.p.r,this.p.x,y-1))y--;return y}
 ned(){if(!this.aktiv||!this.kan(0,-1))return false;this.p.y--;this.poeng++;this.fall=0;this.senket();return true}
 senket(){this.vridd=false;if(this.p.y<this.lav){this.lav=this.p.y;this.flyttet=0}this.laas=0}
 slipp(){if(!this.aktiv)return false;const y=this.bunn(),n=this.p.y-y;if(n)this.vridd=false;const fra=this.p.y;this.p.y=y;this.poeng+=2*n;this.meld('slipp',{n,fra,ruter:this.ruter(),k:this.p.k});this.sett();return true}
 bytt(){if(!this.aktiv||this.holdt)return false;const k=this.p.k,h=this.hold;this.hold=k;if(h)this.nyBrikke(h);else this.nyBrikke();this.holdt=true;this.brikker--;this.meld('hold');return true}
 tvri(){const p=this.p;if(p.k!==3||!this.vridd)return 0;const full=(x,y)=>x<0||x>=B||y<0||!!this.brett[y][x],hj=[[0,2],[2,2],[2,0],[0,0]].map(([x,y])=>full(p.x+x,p.y+y));
  if(hj.filter(Boolean).length<3)return 0;return hj[p.r]&&hj[(p.r+1)%4]||this.spark===4?2:1}
 sett(){const p=this.p,r=this.ruter(),tv=this.tvri();for(const [x,y] of r)this.brett[y][x]=p.k;this.meld('satt',{k:p.k,ruter:r});
  if(r.every(([,y])=>y>=H)){this.ferdig('full');return}
  const rader=[];for(let y=0;y<HT;y++)if(this.brett[y].every(Boolean))rader.push(y);const n=rader.length;
  if(!n){this.kombo=-1;if(tv){const po=(tv===2?VRI:MINI)[0]*this.niv;this.poeng+=po;this.meld('rens',{n,tv,po,kombo:0,b2b:false,tomt:false,rader})}this.nyBrikke();return}
  const vanskelig=n===4||tv>0,b2b=vanskelig&&this.b2b,tomt=this.brett.every((q,y)=>rader.includes(y)||q.every(v=>!v));
  let po=(tv===2?VRI[n]:tv?MINI[n]:POENG[n])*(b2b?1.5:1);this.b2b=vanskelig;this.kombo++;this.bestKombo=Math.max(this.bestKombo,this.kombo);po+=50*this.kombo;if(tomt)po+=TOMT[n]*(b2b&&n===4?1.6:1);po=Math.round(po*this.niv);
  this.poeng+=po;if(n===4)this.firere++;this.rydd=RYDD;this.rader=rader;this.meld('rens',{n,tv,po,kombo:this.kombo,b2b,tomt,rader,farger:rader.map(y=>[...this.brett[y]])})}
 fjern(){const n=this.rader.length;this.brett=this.brett.filter((_,y)=>!this.rader.includes(y));while(this.brett.length<HT)this.brett.push(Array(B).fill(0));this.meld('falt',{rader:this.rader});this.rader=[];this.linjer+=n;
  if(this.modus==='sprint'){if(this.linjer>=40){this.ferdig('maal');return}}
  else{const ny=this.start+(this.linjer/10|0);if(ny>this.niv){this.niv=ny;this.meld('nivaa',{niv:ny})}}
  this.nyBrikke()}
 ferdig(h){this.slutt=h;this.rydd=0;this.meld('slutt',{h})}
 steg(dt){if(this.slutt)return;this.t+=dt;
  if(this.rydd>0){this.rydd-=dt;if(this.rydd<=0){this.rydd=0;this.fjern()}return}
  const g=tyngde(this.niv),i=this.myk?Math.min(g,Math.max(g/20,.012)):g;this.fall+=dt;
  while(this.fall>=i&&this.kan(0,-1)){this.p.y--;this.fall-=i;if(this.myk)this.poeng++;this.senket()}
  if(!this.kan(0,-1)){this.fall=0;this.laas+=dt;if(this.laas>=LAAS||this.flyttet>=MAKSFLYTT)this.sett()}}
}
