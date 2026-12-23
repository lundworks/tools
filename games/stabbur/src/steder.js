// Stabbur: stedene i bakgrunnen, ett for hvert nivå
import {Color,Group,Mesh,CircleGeometry,MeshBasicMaterial,TorusGeometry} from 'three';
import {Bygg,F,matt,lys} from './former.js';
export const STEDER=[
 {navn:'Lista',himmel:['#4aa9de','#d5eef4'],mark:['#8fae5b','#7a9a50','#d9cb95'],amp:1.6,lys:1},
 {navn:'Heia',himmel:['#5fb4e0','#e6f1dc'],mark:['#4f8f48','#3d7a44','#8b8f7d'],amp:6,lys:1},
 {navn:'Vidda',himmel:['#6f9fce','#eef4fa'],mark:['#eef3f7','#dbe5ee','#9fb0bf'],amp:9,lys:1.05},
 {navn:'Støperiet',himmel:['#2c3350','#e98a4b'],mark:['#4a4f58','#3e434c','#5a4a44'],amp:.6,lys:.8},
 {navn:'Månen',himmel:['#05070d','#1b2233'],mark:['#a3a7ad','#8f949b','#c3c6ca'],amp:4,lys:.95,stjerner:1},
 {navn:'Sola',himmel:['#7a1204','#ffb02e'],mark:['#f0701a','#d9480f','#ffc23d'],amp:4,lys:1.15},
 {navn:'Jupiter',himmel:['#6b4a3a','#f0d2a4'],mark:['#c99a6b','#b47f54','#ead0a5'],amp:2.4,lys:1}];
const stoy=(x,z)=>{const f=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)},i=Math.floor(x),j=Math.floor(z),u=x-i,v=z-j,g=t=>t*t*(3-2*t);const a=f(i,j),b=f(i+1,j),c=f(i,j+1),d=f(i+1,j+1);return a+(b-a)*g(u)+(c-a)*g(v)+(a-b-c+d)*g(u)*g(v)};
const hoyde=(s,i,x,z)=>{const d=Math.max(0,(-z-14)/50);return stoy(x*.13+i*9,z*.13)*.9+stoy(x*.075+i*31,z*.09)*s.amp*d*2.2};
export function lagSted(nr){const s=STEDER[nr],g=new Group(),b=new Bygg(),e=new Bygg(),fs=s.mark.map(c=>new Color(c)),k=new Color(),NX=46,NZ=17,X=i=>(i/NX-.5)*110,Z=j=>-3-Math.pow(j/NZ,1.5)*66;
 const P=[];for(let j=0;j<=NZ;j++){P.push([]);for(let i=0;i<=NX;i++){const jt=(stoy(i*1.7,j*2.3)-.5)*1.4,x=X(i)+jt,z=Z(j)+jt*.6;P[j].push([x,hoyde(s,nr,x,z),z])}}
 const tri=(p,q,r)=>{const h=(p[1]+q[1]+r[1])/3,v=stoy(p[0]*2.1,p[2]*1.3);k.copy(v<.5?fs[0]:fs[1]);if(h>s.amp*.95&&nr!==0||nr===0&&p[2]<-34)k.lerp(fs[2],.75);k.multiplyScalar(.94+v*.12);b.tri(p,q,r,k)};
 for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const p=P[j][i],q=P[j][i+1],r=P[j+1][i],t=P[j+1][i+1];tri(p,q,t);tri(p,t,r)}
 const h=(x,z)=>hoyde(s,nr,x,z),spredt=(n,f,z0=-9,z1=-44)=>{for(let i=0;i<n;i++){const z=z0+(z1-z0)*stoy(i*3.3,nr+.5),x=(stoy(i*5.1+.3,nr*2)-.5)*-z*2.2;f(x,h(x,z),z,.7+stoy(i*2.2,7.5)*.7)}};
 // Hovedmotivet settes til side for stabburet, se plasser() i bilde.js
 const m=new Bygg(),ml=new Bygg();
 if(nr===0){b.form(F.boks,0,-.2,-75,190,2.6,30,'#3f8fb5');m.form(F.kon,0,3.2,0,2.2,6.4,2.2,'#e9e6dc').form(F.ror,0,6.55,0,2.1,.3,2.1,'#3a3f45').form(F.ror,0,7.7,0,1.9,.3,1.9,'#d3222f').form(F.kjegle,0,8.3,0,2,1,2,'#d3222f').form(F.boks,-3,.9,.5,2.6,1.8,1.8,'#f2f0e8').form(F.boks,-3,2,.5,2.9,.6,2.1,'#a63a2a');ml.form(F.ror,0,7.1,0,1.2,.9,1.2,'#ffe9a0');spredt(30,(x,y,z,q)=>b.form(F.stein,x,y+.1,z,q*1.1,q*.6,q,'#9aa0a0'))}
 if(nr===1){const gran=(o,x,y,z,q)=>o.form(F.ror,x,y+.4*q,z,.3*q,1*q,.3*q,'#6b4a30').form(F.kjegle,x,y+1.7*q,z,1.9*q,2.2*q,1.9*q,'#2f6b42').form(F.kjegle,x,y+2.8*q,z,1.35*q,1.9*q,1.35*q,'#397a4a');spredt(60,(x,y,z,q)=>gran(b,x,y,z,q*1.2));gran(m,0,0,0,2.3);gran(m,-3,0,-2,1.7);gran(m,2.4,0,1,1.3)}
 if(nr===2){for(let i=0;i<6;i++)m.form(F.stein,(i%2-.5)*.24,.3+i*.5,0,2.3-i*.3,1.05,2-i*.28,i%2?'#7d8790':'#6a747e');spredt(26,(x,y,z,q)=>b.form(F.stein,x,y+.1,z,q*1.5,q*.9,q*1.2,'#8794a0'))}
 if(nr===3){m.form(F.boks,0,2,0,9,4,5,'#59606b').form(F.boks,0,4.2,0,9.4,.5,5.4,'#3a4049');for(const [x,y] of[[-3,9],[-.6,11],[2.6,8]])m.form(F.kon,x,y/2+1,-1,1.3,y,1.3,'#7b4a3c').form(F.ror,x,y+.8,-1,1,.5,1,'#d9d4cc');for(let i=0;i<5;i++)ml.form(F.boks,-3.4+i*1.7,2.1,2.55,1,1.5,.1,'#ffb347');spredt(20,(x,y,z,q)=>{b.form(F.boks,x*1.6,y+q,z-12,3*q,2.4*q,3,'#4c525c');ml.form(F.boks,0,-50,0,.1,.1,.1,'#000')})}
 if(nr===4){spredt(26,(x,y,z,q)=>b.form(F.ror,x,y+.1,z,2.6*q,.5,2.6*q,'#7f848b').form(F.ror,x,y+.16,z,1.9*q,.5,1.9*q,'#6b7077'));m.form(F.ror,0,2.4,0,.14,4.8,.14,'#e8e8e8').form(F.boks,1.25,4.1,0,2.4,1.5,.08,'#c8102e').form(F.boks,.85,4.1,.02,.42,1.5,.1,'#fff').form(F.boks,1.25,4.1,.02,2.4,.4,.1,'#fff').form(F.boks,.85,4.1,.04,.2,1.5,.12,'#1c3f94').form(F.boks,1.25,4.1,.04,2.4,.19,.12,'#1c3f94')}
 if(nr===5){for(let i=0;i<3;i++){const t=new Mesh(new TorusGeometry(5+i*2.4,.35+i*.12,5,20,Math.PI),new MeshBasicMaterial({color:['#ffe27a','#ffb52e','#ff8a1f'][i]}));t.position.set((i-1)*7,0,-38-i*3);g.add(t)}m.form(F.kjegle,0,2.5,0,1.8,6,1.8,'#ffd34a').form(F.kjegle,-1.6,1.4,.4,1.2,3.6,1.2,'#ff9a2a').form(F.kjegle,1.5,1.6,.2,1.2,4,1.2,'#ff7a1a');spredt(24,(x,y,z,q)=>b.form(F.stein,x,y,z,q*2,q*.7,q*1.6,'#ffcf4a'))}
 if(nr===6){for(let i=0;i<9;i++)b.form(F.boks,0,9+i*3.4,-88,240,1.5+(i%3)*.5,1,i%2?'#e8c493':'#b9835a');spredt(34,(x,y,z,q)=>{for(let i=0;i<3;i++)b.form(F.kule,x+(i-1)*1.2*q,y+.3+(i===1?.4:0),z,2*q,1.1*q,1.4*q,'#f3e2c4')});for(let i=0;i<5;i++)m.form(F.kule,(i-2)*1.5,1.5+(2-Math.abs(i-2))*.8,0,2.7,2.1,2.2,'#fbeed6')}
 g.add(new Mesh(b.ferdig(),matt));const mot=new Group();mot.add(new Mesh(m.ferdig(),matt));if(ml.p.length)mot.add(new Mesh(ml.ferdig(),lys));mot.position.z=-24;g.add(mot);g.userData={mot,h,nr};
 const kule=(r,c,x,y,z=-80)=>{const o=new Mesh(new CircleGeometry(r,28),new MeshBasicMaterial({color:c}));o.position.set(x,y,z);g.add(o);return o};
 if(nr<3)g.userData.sol=kule(3.2,'#fff3b8',0,25);if(nr===3)g.userData.sol=kule(4,'#ffd08a',0,13);if(nr===4){g.userData.sol=kule(5,'#3f8fd6',0,27);const l=kule(1.7,'#e9f3ee',0,0,.1);const l2=kule(1.3,'#4f9a5a',0,0,.1);g.userData.sol.add(l,l2);l.position.set(-1.6,1.6,.1);l2.position.set(1.5,-1.2,.1)}if(nr===6)g.userData.sol=kule(2.2,'#fff0d0',0,26);
 if(s.stjerner){const st=new Bygg();for(let i=0;i<150;i++){const q=.12+stoy(i,3)*.3;st.form(F.boks,(stoy(i*2.7,1)-.5)*150,8+stoy(i*1.9,5)*55,-89,q,q,.1,'#fff')}g.add(new Mesh(st.ferdig(),lys))}
 return g}
