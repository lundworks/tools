// Stabbur: egen 8-bit-låt i e-moll. Skrevet i 16-deler og spilt av nettleseren, så den kan gå i alle tempo.
// Note.lengde, - er pause. Hver linje er én takt på 16.
const A1=['E5.3 D5.3 E5.2 -.2 G5.2 A5.2 G5.2','B5.3 A5.3 G5.2 A5.2 G5.2 E5.4','D5.3 E5.3 G5.2 -.2 G5.2 A5.2 B5.2','C#6.3 B5.3 A5.2 E5.2 A5.2 C#6.4','E6.3 D6.3 C6.2 -.2 B5.2 C6.2 D6.2','D6.3 C6.3 A5.2 F#5.2 A5.2 D6.4','B5.3 G5.3 E5.2 -.2 G5.2 A5.2 A#5.2','B5.6 -.2 D#5.2 F#5.2 A5.2 B5.2'];
const A2=[...A1.slice(0,4),'E6.3 D6.3 C6.2 G5.2 C6.2 D6.2 E6.2','F#6.3 E6.3 D6.2 A5.2 D6.2 F#6.4','G6.3 F#6.3 E6.2 -.2 D6.2 B5.2 D6.2','E6.8 -.2 E6.1 E6.1 D6.2 B5.2'];
const R=['G5.6 E5.2 G5.4 C6.4','A5.6 F#5.2 A5.4 D6.4','B5.3 E6.3 B5.2 -.2 B5.2 D6.2 E6.2','G6.4 F#6.2 E6.2 D6.2 B5.2 A5.2 G5.2','G5.6 E5.2 G5.2 C6.2 E6.4','F#6.6 E6.2 D6.4 A5.4','B5.3 D6.3 G6.6 F#6.2 G6.2','F#6.6 D#6.2 B5.2 C#6.2 D#6.2 F#6.2'];
const BR=['E4.1 E4.1 -.1 G4.1 -.1 A4.1 -.2 A#4.1 A4.1 G4.1 -.1 E4.2 D4.2','E4.1 E4.1 -.1 G4.1 -.1 A4.1 -.2 B4.4 -.4','A4.1 A4.1 -.1 C#5.1 -.1 E5.1 -.2 G5.1 E5.1 C#5.1 -.1 A4.2 G4.2','A4.1 A4.1 -.1 C#5.1 -.1 E5.1 -.2 A5.4 -.4','E5.1 G5.1 B5.1 E6.1 B5.1 G5.1 E5.1 G5.1 E5.1 G5.1 B5.1 E6.1 B5.1 G5.1 E5.1 G5.1','D5.1 F#5.1 A5.1 D6.1 A5.1 F#5.1 D5.1 F#5.1 D5.1 F#5.1 A5.1 D6.1 A5.1 F#5.1 D5.1 F#5.1','C5.1 E5.1 G5.1 C6.1 G5.1 E5.1 C5.1 E5.1 C5.1 E5.1 G5.1 C6.1 G5.1 E5.1 C5.1 E5.1','B4.1 D#5.1 F#5.1 A5.1 B5.1 A5.1 F#5.1 D#5.1 B5.2 B5.2 C#6.2 D#6.2'];
const TOM='-.16';
export const DELER={intro:{mel:[TOM,TOM,BR[0],BR[1]],akk:'Em Em Em Em',tr:'intro',lag:'riff'},a1:{mel:A1,akk:'Em Em G A C D Em B7',tr:'a',lag:'ekko'},a2:{mel:A2,akk:'Em Em G A C D Em Em',tr:'a',lag:'ters'},ref:{mel:R,akk:'C D Em Em C D G B7',tr:'ref',lag:'ters'},bro:{mel:BR,akk:'Em Em A A Em D C B7',tr:'bro',lag:'riff'}};
// Rekkefølge: [del, hvor mange halvtoner opp]. Introen spilles bare først
export const LAAT=[['intro',0],['a1',0],['a2',0],['ref',0],['bro',0],['a2',2],['ref',2]];
const N={C:0,'C#':1,D:2,'D#':3,E:4,F:5,'F#':6,G:7,'G#':8,A:9,'A#':10,B:11},midi=n=>{const m=/^([A-G]#?)(\d)$/.exec(n);return N[m[1]]+12*(+m[2]+1)};
export const AKK={Em:[4,7,11],G:[7,11,2],A:[9,1,4],C:[0,4,7],D:[2,6,9],B7:[11,3,6,9]};
const SK=[4,6,7,9,11,0,2]; // e-moll, til andrestemmen
const BASS='R.RO..RORR.O.xO.',KVINT={Em:10,A:10,B7:10,G:7,C:7,D:7};
const TR={intro:['x.....x.x.....x.','....x.......x...','x.x.x.x.x.x.x.x.'],a:['x..x....x.x.....','....x.......x..x','x.x.x.x.x.x.x.o.'],ref:['x...x..xx...x.x.','....x.......x...','xxoxxxoxxxoxxxox'],bro:['x..x.x..........','........x.......','..x...x...x...x.']};
// Bygger hele låta til en liste med hendelser per 16-del
export function bygg(){const ut=[];let loop=0;for(const [navn,op0] of LAAT){const d=DELER[navn],ak=d.akk.split(' '),siste=navn==='ref'&&op0;
  d.mel.forEach((takt,b)=>{const op=siste&&b===7?0:op0,akk=ak[b],st=Array.from({length:16},()=>[]),toner=AKK[akk];let i=0;
   for(const t of takt.split(' ')){const [n,l]=t.split('.');if(n!=='-'){const m=midi(n);st[i].push(['mel',m+op,+l]);
     if(d.lag==='ters'){let p=SK.indexOf(m%12),h;if(p<0||akk==='B7'||akk==='A'||i%8===0){h=m-1;while(!toner.includes(((h%12)+12)%12)||m-h<3)h--}else{h=m-1;const maal=SK[(p+5)%7];while(((h%12)+12)%12!==maal)h--}st[i].push(['to',h+op,+l])}
     if(d.lag==='riff')st[i].push(['to',m-12+op,+l]);if(d.lag==='ekko'&&i+3<16)st[i+3].push(['ekko',m+op,Math.min(+l,16-i-3)])}i+=+l}
   if(i!==16)throw Error(navn+' takt '+(b+1)+' er '+i);
   const rot=40+((toner[0]-4+12)%12),stille=navn==='bro'&&b<4;
   if(stille){let j=0;for(const t of takt.split(' ')){const [n,l]=t.split('.');if(n!=='-'&&j<8)st[j].push(['bass',rot+op,Math.min(2,+l)]);j+=+l}st[8].push(['bass',rot+op,3]);st[14].push(['bass',rot+12+op,2])}
   else [...BASS].forEach((c,j)=>{if(c!=='.')st[j].push(['bass',rot+op+(c==='O'?12:c==='x'?KVINT[akk]:0),1])});
   if(navn==='ref'||navn[0]==='a')for(const j of navn==='ref'?[2,6,10,14]:[4,12])st[j].push(['akk',toner.map(q=>{let m=52+((q-4+12)%12)+op;return m}),2]);
   const [k,s,h]=TR[d.tr],fyll=b===7,opp=navn==='bro'&&b>3;
   for(let j=0;j<16;j++){if(opp){if(j%4===0)st[j].push(['k']);if(b<6?j%8===4:b===6?j%2===0:true)st[j].push(['s',.35+.65*(b===7?j/15:.5)])}else{if(k[j]==='x')st[j].push(['k']);if(s[j]==='x')st[j].push(['s',j===15?.4:1]);if(fyll&&j>11&&j!==12)st[j].push(['s',.6+.1*(j-12)])}
    if(h[j]!=='.'&&!(fyll&&j>11))st[j].push([h[j]==='o'?'o':'h'])}
   ut.push(...st)});if(navn==='intro')loop=ut.length}
 return {steg:ut,loop}}
export const tempo=(niv,sprint)=>Math.min(208,sprint?164:136+(niv-1)*4);
export class Musikk{
 constructor(A,ut,styrke=.34){this.A=A;this.g=A.createGain();this.g.gain.value=0;this.g.connect(ut);this.styrke=styrke;const {steg,loop}=bygg();this.steg=steg;this.loop=loop;this.i=0;this.bpm=136;this.gaar=false;
  // Pulsbølger med smal og bred puls, som på gamle spillmaskiner
  const puls=d=>{const n=28,r=new Float32Array(n),q=new Float32Array(n);for(let k=1;k<n;k++){r[k]=2*Math.sin(2*Math.PI*k*d)/(k*Math.PI);q[k]=2*(1-Math.cos(2*Math.PI*k*d))/(k*Math.PI)}return A.createPeriodicWave(r,q)};this.p={smal:puls(.125),kvart:puls(.25),halv:puls(.5)};
  this.st=[2,7].map(hold=>{const b=A.createBuffer(1,A.sampleRate*.4,A.sampleRate),d=b.getChannelData(0);let r=1,v=1;for(let i=0;i<d.length;i++){if(i%hold===0){const f=(r^r>>1)&1;r=r>>1|f<<14;v=r&1?1:-1}d[i]=v}return b})}
 osc(bolge,t,f,l,v,o={}){const A=this.A,s=A.createOscillator(),g=A.createGain();typeof bolge==='string'?s.type=bolge:s.setPeriodicWave(bolge);s.frequency.setValueAtTime(f,t);
  if(o.til)s.frequency.exponentialRampToValueAtTime(o.til,t+l);if(o.arp)for(let i=0,q=t;q<t+l;i++,q+=.022)s.frequency.setValueAtTime(o.arp[i%o.arp.length],q);
  if(o.vib&&l>.3)for(let q=.18,i=0;q<l;q+=.03,i++)s.frequency.setValueAtTime(f*(1+.0075*Math.sin(i*1.15)),t+q);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.003);if(o.fall)g.gain.exponentialRampToValueAtTime(v*o.fall,t+Math.max(.02,l*.9));else g.gain.setValueAtTime(v,t+Math.max(.004,l-.012));g.gain.linearRampToValueAtTime(0,t+l);s.connect(g).connect(this.g);s.start(t);s.stop(t+l+.01)}
 stoy(nr,t,l,v,hp){const A=this.A,s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=this.st[nr];f.type='highpass';f.frequency.value=hp;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+l);s.connect(f).connect(g).connect(this.g);s.start(t);s.stop(t+l+.01)}
 spill(e,t,d){const h=m=>440*Math.pow(2,(m-69)/12),[k,m,l]=e;
  if(k==='mel')this.osc(l===1?this.p.smal:this.p.kvart,t,h(m),l*d*.93,.62,{vib:1,fall:.62});
  else if(k==='to')this.osc(this.p.halv,t,h(m),l*d*.88,.27,{fall:.5});else if(k==='ekko')this.osc(this.p.smal,t,h(m),l*d*.8,.24,{fall:.4});
  else if(k==='bass')this.osc('triangle',t,h(m),l*d*.86,.52);
  else if(k==='akk')this.osc(this.p.smal,t,h(m[0]),l*d*.95,.42,{arp:m.map(h),fall:.4});
  else if(k==='k'){this.osc('triangle',t,190,.11,.75,{til:42})}else if(k==='s'){this.stoy(1,t,.15,.42*m,900);this.osc('triangle',t,260,.06,.35*m,{til:120})}
  else this.stoy(0,t,k==='o'?.11:.03,k==='o'?.2:.17,6500)}
 start(fra0){if(fra0)this.i=0;if(this.gaar)return;this.gaar=true;const t=this.A.currentTime;this.g.gain.cancelScheduledValues(t);this.g.gain.setValueAtTime(this.styrke,t+.01);this.t=t+.06;clearInterval(this.ur);this.ur=setInterval(()=>this.mat(),30);this.mat()}
 stopp(l=.08){if(!this.gaar)return;this.gaar=false;clearInterval(this.ur);const t=this.A.currentTime;this.g.gain.cancelScheduledValues(t);this.g.gain.setValueAtTime(this.styrke,t);this.g.gain.linearRampToValueAtTime(0,t+l)}
 mat(fram=.16){const n=this.A.currentTime;if(this.t<n-.05)this.t=n+.02;while(this.t<n+fram){const d=15/this.bpm;for(const e of this.steg[this.i])this.spill(e,this.t,d);this.t+=d;this.i++;if(this.i>=this.steg.length)this.i=this.loop}}
}
