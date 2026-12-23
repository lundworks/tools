// Stabbur: en enkel spiller som viser spillet bak menyen
import {B,HT,RUTER} from './motor.js';
export function finn(s){const k=s.p.k;let best=null;
 for(let r=0;r<(k===2?1:4);r++)for(let x=-2;x<B;x++){let y=s.p.y;if(!s.ledig(k,r,x,y))continue;while(s.ledig(k,r,x,y-1))y--;
  const q=s.brett.map(l=>l.map(v=>v?1:0));for(const [i,j] of RUTER[k][r])q[j+y][i+x]=1;
  const b=q.filter(l=>!l.every(Boolean)),n=HT-b.length,h=[];let hull=0;
  for(let i=0;i<B;i++){let t=b.length-1;while(t>=0&&!b[t][i])t--;h.push(t+1);for(;t>=0;t--)if(!b[t][i])hull++}
  let ujevn=0,sum=0;for(let i=0;i<B;i++){sum+=h[i];if(i)ujevn+=Math.abs(h[i]-h[i-1])}
  const v=-.51*sum+.76*n-.6*hull-.184*ujevn;if(!best||v>best.v)best={v,r,x,y}}
 return best}
export class Bot{constructor(takt=.09){this.takt=takt;this.t=0;this.nr=-1}
 steg(s,dt){if(!s.aktiv)return;if(this.nr!==s.brikker){this.nr=s.brikker;this.m=finn(s);this.n=0}this.t+=dt;if(this.t<this.takt||!this.m)return;this.t=0;
  if(this.n++>16)return s.slipp();if(s.p.r!==this.m.r)s.vri(this.m.r===(s.p.r+3)%4?-1:1);else if(s.p.x!==this.m.x)s.flytt(Math.sign(this.m.x-s.p.x));else s.slipp()}}
