// Stabbur: alt som tegnes
import {WebGLRenderer,Scene,PerspectiveCamera,HemisphereLight,DirectionalLight,InstancedMesh,MeshLambertMaterial,MeshBasicMaterial,Object3D,Color,Mesh,Group,DynamicDrawUsage} from 'three';
import {Bygg,F,matt} from './former.js';
import {B,H} from './motor.js';
import {STEDER,lagSted} from './steder.js';
export const FARGE=['#000','#f1efe6','#dc2a36','#ffcf1a','#2374d6','#12a065','#f5821f','#c9549f'];
const FC=FARGE.map(c=>new Color(c)),GRA=new Color('#6d747c'),HVIT=new Color('#fff'),O=new Object3D(),C=new Color(),C2=new Color(),D=34,ut=(a,b,f)=>a+(b-a)*f;
// Kloss med skrå kanter og et felt i midten, som en kasse
function klossForm(){const b=new Bygg(),h=.485,s=.1,i=h-s,W=new Color('#fff'),w=f=>new Color(f,f,f),q=(a,c,d,e,f)=>{b.tri(a,c,d,f);b.tri(a,d,e,f)};
 q([-i,-i,h],[i,-i,h],[i,i,h],[-i,i,h],w(1));
 q([-i,i,h],[i,i,h],[h,h,i],[-h,h,i],w(1.12));q([-h,-h,i],[h,-h,i],[i,-i,h],[-i,-i,h],w(.72));q([-h,-h,i],[-i,-i,h],[-i,i,h],[-h,h,i],w(.95));q([i,-i,h],[h,-h,i],[h,h,i],[i,i,h],w(.82));
 q([-h,h,i],[h,h,i],[h,h,-h],[-h,h,-h],w(1.1));q([-h,-h,-h],[h,-h,-h],[h,-h,i],[-h,-h,i],w(.7));q([-h,-h,-h],[-h,-h,i],[-h,h,i],[-h,h,-h],w(.9));q([h,-h,i],[h,-h,-h],[h,h,-h],[h,h,i],w(.8));
 const f=.2,z=h+.004;q([-f,-f,z],[f,-f,z],[f,f,z],[-f,f,z],w(.86));return b.ferdig()}
function rammeForm(){const b=new Bygg(),k=(x,y,sx,sy)=>b.form(F.boks,x,y,0,sx,sy,.06,'#fff');k(0,.43,.94,.08);k(0,-.43,.94,.08);k(-.43,0,.08,.8);k(.43,0,.08,.8);return b.ferdig()}
export class Bilde{
 constructor(lerret,rolig){this.rolig=rolig;const r=this.r=new WebGLRenderer({canvas:lerret,antialias:true,alpha:true,powerPreference:'high-performance'});r.autoClear=false;r.setClearColor(0,0);
  this.s=new Scene();this.k=new PerspectiveCamera(40,1,1,90);this.bs=new Scene();this.bk=new PerspectiveCamera(48,1,1,200);this.bk.position.set(0,4.2,4);this.bk.rotation.x=.09;
  this.hs=new HemisphereLight('#fff','#6b7280',1.5);const sol=new DirectionalLight('#fff7e6',2.1);sol.position.set(-4,9,8);this.bs.add(this.hs,sol);
  const s2=new DirectionalLight('#fff',1.9);s2.position.set(-3,7,10);this.s.add(new HemisphereLight('#fff','#5b616b',1.65),s2);
  const inst=(g,m,n)=>{const i=new InstancedMesh(g,m,n);i.instanceMatrix.setUsage(DynamicDrawUsage);i.setColorAt(0,HVIT);i.frustumCulled=false;i.count=0;this.s.add(i);return i};
  this.kl=inst(klossForm(),new MeshLambertMaterial({vertexColors:true,flatShading:true}),420);this.sk=inst(rammeForm(),new MeshBasicMaterial({transparent:true,opacity:.75}),4);
  this.sp=inst(F.boks,new MeshBasicMaterial({transparent:true,opacity:.3,depthWrite:false}),12);this.sv=inst(F.stein,new MeshLambertMaterial({color:'#e8dcc4',flatShading:true}),60);
  this.hus();this.felt={x:0,y:0,c:20};this.maal=null;this.biter=[];this.stov=[];this.striper=[];this.fall=new Float32Array(40);this.rist=0;this.vis={x:3,y:19,k:0};this.steder={};this.sted=-1;this.blaff=[];this.gra=0;this.ovg=1}
 hus(){const b=new Bygg(),tj=['#2a2420','#312a25'],tre='#b07a45',tre2='#9a6838';
  for(let x=0;x<B;x++){b.form(F.boks,x+.5,H/2,-1.1,.97,H,.16,tj[x&1]);}b.form(F.boks,B/2,H/2+.4,-1.3,B+1.6,H+1.4,.1,'#15120f');
  for(let y=1;y<H;y++)b.form(F.boks,B/2,y,-1.005,B,.035,.02,'#4a4038');
  // Stolper, svill og steinføtter
  for(const x of[-.42,B+.42]){for(let y=0;y<5;y++)b.form(F.boks,x,y*4+2,-.5,.78,3.96,1.2,y&1?tre:tre2);b.form(F.boks,x,H+.25,-.5,1.05,.5,1.5,tre)}
  b.form(F.boks,B/2,-.36,-.5,B+2.4,.68,1.5,tre).form(F.boks,B/2,-.36,.27,B+2.42,.12,.04,tre2);
  for(const x of[-.3,3.3,6.7,B+.3])b.form(F.boks,x,-1.0,-.5,1.5,.36,1.4,'#8b9197').form(F.kon,x,-1.75,-.5,1.15,1.2,1.15,'#757b82');
  // Tak med torv
  const h=2.3,l=Math.hypot(B/2+1.5,h),v=Math.atan2(h,B/2+1.5);
  for(const q of[-1,1]){const x=B/2+q*(B/2+1.5)/2,y=H+.55+h/2;b.form(F.boks,x,y,-.6,l+.1,.3,2.3,tre2,-q*v).form(F.boks,x+q*Math.sin(v)*.32,y+.34,-.62,l+.1,.42,2.1,'#6f9a3e',-q*v);for(let i=0;i<9;i++){const t=(i+.5)/9-.5;b.form(F.kjegle,x+t*l*Math.cos(v)+.1,y-q*t*l*Math.sin(v)+.62,-.1-(i%3)*.4,.3,.42+(i*7%5)*.07,.3,i&1?'#86b34a':'#5f8a36',-q*v)}}
  for(let i=0;i<11;i++){const x=i-.0,hh=h*(1-Math.abs(x-B/2)/(B/2+1.2));if(hh>.1)b.form(F.boks,x,H+.45+hh/2,-1.1,.96,hh,.2,i&1?'#7d3324':'#8c3b29')}
  this.s.add(new Mesh(b.ferdig(),matt))}
 storrelse(){const w=innerWidth,h=innerHeight;this.W=w;this.Hs=h;this.r.setPixelRatio(Math.min(devicePixelRatio||1,2));this.r.setSize(w,h,false);this.bk.aspect=w/h;this.bk.updateProjectionMatrix();this.plasser()}
 // Feltet: x, y = øvre venstre hjørne av brettet i piksler, c = rutestørrelse
 sett(f,straks){this.maal=f;if(straks||!this.felt.c||this.rolig)this.felt={...f}}
 plasser(){const g=this.steder[this.sted];if(!g)return;const {mot,h,sol}=g.userData,t=Math.tan(this.bk.fov*Math.PI/360)*this.bk.aspect,z=-24,f=this.maal||this.felt,ledigH=(this.W-(f.x+f.c*11.4))/this.W,nx=ledigH<.12?.62:1-ledigH*.95;const x=nx*t*(4-z);mot.position.set(x,h(x,z)-.3,z);const sk=Math.min(1.25,Math.max(.62,t*1.5));mot.scale.setScalar(sk);if(sol)sol.position.x=-(ledigH<.12?.6:.7)*t*84}
 settSted(nr,straks){nr%=STEDER.length;if(nr===this.sted)return;const g=this.steder[nr]||(this.steder[nr]=lagSted(nr));if(this.sted>=0)this.bs.remove(this.steder[this.sted]);this.sted=nr;this.bs.add(g);this.ovg=straks||this.rolig?1:0;this.hs.intensity=1.5*STEDER[nr].lys;this.plasser();const [a,b]=STEDER[nr].himmel;document.documentElement.style.setProperty('--h1',a);document.documentElement.style.setProperty('--h2',b);document.querySelector('meta[name=theme-color]')?.setAttribute('content',a)}
 nytt(){this.biter=[];this.stov=[];this.striper=[];this.blaff=[];this.fall.fill(0);this.gra=0;this.rist=0;this.vis.k=-1}
 hendelse(e){const rn=Math.random;
  if(e.type==='ny'||e.type==='hold')this.vis.k=-1;
  if(e.type==='slipp'&&e.n>0){const kol={};for(const [x,y] of e.ruter)kol[x]=Math.max(kol[x]??-1,y);for(const x in kol)this.striper.push({x:+x,y:kol[x],n:Math.min(e.n,H-kol[x]),t:1,k:e.k});if(!this.rolig)this.rist=Math.min(.32,.06+e.n*.014);
   const bunn={};for(const [x,y] of e.ruter)bunn[x]=Math.min(bunn[x]??99,y);for(const x in bunn)for(let i=0;i<3;i++)this.stov.push({x:+x+rn(),y:bunn[x]+.05,z:.1+rn()*.3,vx:(rn()-.5)*5,vy:rn()*2.4,vz:rn()*3,t:.5,s:.12+rn()*.16})}
  if(e.type==='satt')for(const [x,y] of e.ruter)this.blaff.push({x,y,t:1});
  if(e.type==='rens'&&e.n){const kraft=.8+e.n*.22;e.rader.forEach((y,i)=>{for(let x=0;x<B;x++)this.biter.push({x:x+.5,y:y+.5,z:-.5,vx:(x-4.5)*.9*kraft+(rn()-.5)*3,vy:3+rn()*6*kraft,vz:7+rn()*9*kraft,rx:0,ry:0,wx:(rn()-.5)*13,wy:(rn()-.5)*13,k:e.farger[i][x],v:Math.abs(x-4.5)*.018,t:1.5})});if(!this.rolig)this.rist=.1+e.n*.06}
  if(e.type==='falt'){let n=0;for(let y=0;y+n<40;y++){while(e.rader.includes(y+n))n++;this.fall[y]=n}}}
 tegn(dt,s){const f=this.felt,m=this.maal||f,q=1-Math.exp(-dt*14);f.x=ut(f.x,m.x,q);f.y=ut(f.y,m.y,q);f.c=ut(f.c,m.c,q);const W=this.W,Hs=this.Hs,r=this.r;
  // Kameraet står rett foran, litt over midten, så forsiden av klossene er helt rett og toppene synes
  const vy=15.5,vx=5,k=this.k;this.rist*=Math.exp(-dt*11);k.fov=2*Math.atan(Hs/2/(f.c*D))*180/Math.PI;k.aspect=W/Hs;k.position.set(vx,vy+this.rist,D);k.setViewOffset(W,Hs,W/2-(f.x+vx*f.c),Hs/2-(f.y+(H-vy)*f.c),W,Hs);k.updateProjectionMatrix();
  const kl=this.kl;let n=0;const leggK=(x,y,z,c,sk=1,rx=0,ry=0)=>{O.position.set(x,y,z);O.rotation.set(rx,ry,0);O.scale.setScalar(sk);O.updateMatrix();kl.setMatrixAt(n,O.matrix);kl.setColorAt(n++,c)};
  if(s?.slutt==='full')this.gra=Math.min(22,this.gra+dt*26);const rens=s&&s.rydd>0?s.rader:[];
  if(s)for(let y=0;y<22;y++){if(this.fall[y]>0)this.fall[y]=Math.max(0,this.fall[y]-dt*(9+this.fall[y]*9));if(rens.includes(y))continue;for(let x=0;x<B;x++){const v=s.brett[y][x];if(!v)continue;C.copy(FC[v]);if(y<this.gra)C.lerp(GRA,.82);const b=this.blaff.find(q=>q.x===x&&q.y===y&&!rens.length);if(b)C.lerp(HVIT,b.t*.4);leggK(x+.5,y+.5+this.fall[y],-.5,C)}}
  let gn=0;if(s&&!s.slutt&&s.rydd<=0){const p=s.p,v=this.vis;if(v.k!==s.brikker){v.k=s.brikker;v.x=p.x;v.y=p.y}else{const e=this.rolig?1:1-Math.exp(-dt*45);v.x=ut(v.x,p.x,e);v.y=ut(v.y,p.y,e)}const dx=v.x-p.x,dy=v.y-p.y,yb=s.bunn(),lp=s.laas>0?Math.min(1,s.laas*2):0;C.copy(FC[p.k]).lerp(HVIT,lp*.28);for(const [x,y] of s.ruter()){leggK(x+.5+dx,y+.5+dy,-.42,C);const gy=y-p.y+yb;if(yb<p.y){O.position.set(x+.5,gy+.5,-.02);O.rotation.set(0,0,0);O.scale.setScalar(1);O.updateMatrix();this.sk.setMatrixAt(gn,O.matrix);this.sk.setColorAt(gn++,C2.copy(FC[p.k]).lerp(HVIT,.3))}}}
  for(const b of this.biter){if(b.v>0){b.v-=dt;leggK(b.x,b.y,b.z,FC[b.k]);continue}b.t-=dt;b.vy-=34*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.rx+=b.wx*dt;b.ry+=b.wy*dt;if(this.rolig)b.t=0;if(n<419&&b.t>0&&b.z<24)leggK(b.x,b.y,b.z,FC[b.k],Math.min(.9,b.t*1.6),b.rx,b.ry)}this.biter=this.biter.filter(b=>b.t>0&&b.z<24);
  for(const b of this.blaff)b.t-=dt*5;this.blaff=this.blaff.filter(b=>b.t>0);
  let sn=0;for(const t of this.striper){t.t-=dt*4.5;if(t.t<=0||sn>11)continue;O.position.set(t.x+.5,t.y+1+t.n/2,-.4);O.rotation.set(0,0,0);O.scale.set(.86*t.t,t.n,.05);O.updateMatrix();this.sp.setMatrixAt(sn,O.matrix);this.sp.setColorAt(sn++,FC[t.k])}this.striper=this.striper.filter(t=>t.t>0);
  let vn=0;for(const t of this.stov){t.t-=dt;t.vy-=9*dt;t.x+=t.vx*dt;t.y=Math.max(.05,t.y+t.vy*dt);t.z+=t.vz*dt;if(t.t<=0||vn>59)continue;O.position.set(t.x,t.y,t.z);O.rotation.set(t.x,t.y,0);O.scale.setScalar(t.s*Math.min(1,t.t*4));O.updateMatrix();this.sv.setMatrixAt(vn++,O.matrix)}this.stov=this.stov.filter(t=>t.t>0);
  for(const [i,c] of[[kl,n],[this.sk,gn],[this.sp,sn],[this.sv,vn]]){i.count=c;i.instanceMatrix.needsUpdate=true;if(i.instanceColor)i.instanceColor.needsUpdate=true}
  if(this.ovg<1){this.ovg=Math.min(1,this.ovg+dt*1.6);const g=this.steder[this.sted];if(g)g.position.y=-Math.pow(1-this.ovg,3)*14}
  r.clear();r.render(this.bs,this.bk);r.clearDepth();r.render(this.s,k)}
}
