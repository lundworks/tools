// Kneika: hengebruer, trampoliner, samlebånd, smelte, loop og powerups
import {Group,Mesh,Shape,ExtrudeGeometry,TorusGeometry,SphereGeometry,PlaneGeometry,CylinderGeometry,InstancedMesh,MeshBasicMaterial,MeshLambertMaterial,CanvasTexture,SRGBColorSpace,DoubleSide,DynamicDrawUsage,Color,Matrix4} from 'three';
import {F,O,C,Bygg,matt,lys} from './former.js';
const lem=(b,x1,y1,x2,y2,z,t,f,tz=t)=>b.form(F.boks,(x1+x2)/2,(y1+y2)/2,z,Math.hypot(x2-x1,y2-y1)+t*.5,t,tz,f,Math.atan2(y2-y1,x2-x1));
const nett=(b,m=matt)=>{const x=new Mesh(b.ferdig(),m);x.castShadow=m===matt;x.receiveShadow=m===matt;x.userData.egen=1;return x};
const I=new Matrix4();
const smeltM=[0,1].map(i=>new MeshBasicMaterial({color:i?'#ffd75e':'#ff9a26'}));

// Det som står fast i terrenget for ett segment
export function spesial(V,G,s,T){
 const b=new Bygg(),x=s.x,y=s.y,L=s.L;
 if(s.slag==='bru'){ // stolper og tau til land i hver ende
  for(const [px,ut] of[[x-.1,-1],[x+L+.1,1]])for(const z of[-1.75,1.75]){b.form(F.ror,px,y+.55,z,.22,2.2,.22,'#6b4a35').form(F.ror,px,y+1.66,z,.3,.1,.3,'#e0b483');lem(b,px,y+1.5,px+ut*1.9,T.h(px+ut*1.9)+.05,z,.06,'#cdb58a')}
 }else if(s.slag==='tramp'){
  const c=x+4.5,g=new Group(),m=new Bygg();
  for(const z of[-1.6,1.6])b.form(F.boks,c,y+.34,z,5.4,.14,.16,'#e9edf0');for(const q of[-2.6,2.6])b.form(F.boks,c+q,y+.34,0,.16,.14,3.3,'#e9edf0');for(const q of[-2.5,0,2.5])for(const z of[-1.6,1.6])b.form(F.boks,c+q,y+.1,z,.12,.5,.12,'#8b9399');
  m.form(F.boks,0,0,0,4.7,.06,2.8,'#ff7a1e').form(F.boks,0,.035,0,2.6,.03,1.6,'#ffcf1a').form(F.boks,0,.05,0,1.3,.03,.8,'#ff7a1e');for(let i=0;i<9;i++)for(const z of[-1.5,1.5])m.form(F.boks,-2.2+i*.55,0,z,.05,.04,.22,'#dfe6ea');
  const k=nett(m);g.add(k);g.position.set(c,y+.42,0);g.userData.sprett=V.T.sprett.find(o=>o.s===s);G.add(g)
 }else if(s.slag==='sky'){
  const c=x+L/2,g=new Group(),m=new Bygg(),r=i=>Math.abs(Math.sin(i*12.99+x)*437.5)%1;
  for(let i=0;i<20;i++){const u=(i/19-.5)*L*.92,h=Math.cos(u/L*Math.PI)*1.0;for(const z of[1.9,-1.9])m.form(F.kule,u+(r(i)-.5)*.6,h-.25+r(i+7)*.2,z*(1+r(i+3)*.22),1.9+r(i)*.9,1.2+r(i+5)*.5,1.5,['#ffffff','#fff3e0','#ffe6c6'][i%3],0,r(i)*3)}
  for(let i=0;i<9;i++){const u=(i/8-.5)*L*.74;m.form(F.kule,u,Math.cos(u/L*Math.PI)*1.0-.42,0,2.0,.98,3.2,i%2?'#ffffff':'#fff6ea',0,i)}
  g.add(nett(m));g.position.set(c,y,0);g.userData.sprett=V.T.sprett.find(o=>o.s===s);G.add(g)
 }else if(s.slag==='baand'){
  const o=T.baand.find(o=>o.s===s),m=new Bygg(),n=Math.floor(L-1.6),fram=o.v>0;
  b.form(F.boks,x+L/2,y+.16,0,L-1.2,.3,3.7,'#2a2c31');for(const z of[-1.95,1.95])b.form(F.boks,x+L/2,y+.26,z,L-.6,.42,.2,fram?'#2f9e58':'#d3222f');for(let i=0;i<=n;i+=2)for(const z of[-2.06,2.06])b.form(F.ror,x+.9+i,y+.2,z,.22,.08,.22,'#c8d0d4',0,0,Math.PI/2);
  const f=fram?'#46d67f':'#ff6a55';for(let i=0;i<n;i++)for(const z of[1,-1])m.form(F.boks,i,0,z*.62,.95,.03,.2,i%1===0?f:f,0,z*(fram?1:-1)*.75);
  const k=nett(m,lys);k.position.set(x+1.2,y+.345,0);k.userData.baand={x:x+1.2,v:o.v};G.add(k)
 }else if(s.slag==='smelte'){
  const m=new Bygg(),n=new Bygg(),c=x+L/2;m.form(F.boks,c,y-.5,0,L-.5,.16,7.4,'#ffffff');for(let i=0;i<9;i++){const r=k=>Math.abs(Math.sin(i*7.3+k+x)*91.7)%1;n.form(F.ror,x+.8+r(1)*(L-1.6),y-.4,-3+r(2)*6,.5+r(3)*.9,.05,.3+r(4)*.6,'#ffffff')}
  const a=nett(m,smeltM[0]),d=nett(n,smeltM[1]);d.userData.bobler=x;G.add(a,d);
  for(const px of[x-.05,x+L+.05])for(let i=0;i<8;i++)b.form(F.boks,px,y-.06,-3.1+i*.88,.42,.2,.88,i%2?'#1d1f24':'#ffcf1a');
  b.form(F.boks,x+.1,y+1.6,-2.9,.12,3.2,.12,'#8b9399');G.add(varsel(V,x+.1,y+3.3))
 }else if(s.slag==='loop'){
  const o=T.loop.find(o=>o.s===s),R=o.R,gl=new Bygg();
  for(const z of[-1.85,1.85]){const t=new TorusGeometry(R+.06,.17,6,64);gl.geo(t,I.makeTranslation(o.x,y+R,z),'#ffd24a');const u=new TorusGeometry(R+.42,.12,5,64);gl.geo(u,I.makeTranslation(o.x,y+R,z*1.1),'#ff6a12')}
  const N=Math.round(R*6.2);for(let i=0;i<N;i++){const a=i/N*Math.PI*2;b.form(F.boks,o.x+Math.sin(a)*(R+.1),y+R-Math.cos(a)*(R+.1),0,.42,.09,3.7,i%2?'#7a1f10':'#a83412',a)}
  G.add(nett(gl,lys));
  // Solstormen: flammetunger som virvler rundt ringen
  const st=new Group();for(let q=0;q<3;q++){const f=new Bygg();const M=Math.round(R*2);for(let i=0;i<M;i++){const a=i/M*Math.PI*2+q*.16,r=R+1.1+q*.75+Math.sin(i*2.4)*.35;f.form(F.kjegle,Math.cos(a)*r,Math.sin(a)*r,(q-1)*1.3-.6,.75-q*.12,2.7-q*.3,.5,['#ff7a12','#ffc53a','#ff4a0c'][q],a+.35)}const m=nett(f,lys);m.userData.virvel=(q%2?-1:1)*(1.1+q*.5);st.add(m)}st.position.set(o.x,y+R,0);G.add(st)}
 if(b.p.length)G.add(nett(b))}
let varselT;function varsel(V,x,y){if(!varselT){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#fff';g.strokeStyle='#d3222f';g.lineWidth=13;g.lineJoin='round';g.beginPath();g.moveTo(64,14);g.lineTo(118,110);g.lineTo(10,110);g.closePath();g.fill();g.stroke();g.fillStyle='#14161a';g.beginPath();g.moveTo(64,40);g.quadraticCurveTo(88,72,78,90);g.quadraticCurveTo(64,102,50,90);g.quadraticCurveTo(40,72,64,40);g.fill();varselT=new CanvasTexture(c);varselT.colorSpace=SRGBColorSpace}
 const m=new Mesh(new PlaneGeometry(1.5,1.5),new MeshBasicMaterial({map:varselT,transparent:true}));m.position.set(x,y,-2.8);m.userData.egen=1;return m}

// --- Powerups som ligger i banen ---
let IK;function ikoner(){if(IK)return IK;IK={};
 {const b=new Bygg(),t=new TorusGeometry(.36,.14,6,14,Math.PI);b.geo(t,I.makeRotationZ(Math.PI),'#e5322d');for(const x of[-.36,.36])b.form(F.ror,x,.16,0,.28,.34,.28,'#e5322d').form(F.ror,x,.42,0,.29,.2,.29,'#f2f5f7');IK.magnet=b.ferdig()}
 {const b=new Bygg();[[-.24,.2,'#ff5d9e'],[.24,.24,'#ffcf1a'],[0,.44,'#3fc7e8']].forEach(([x,y,f],i)=>{b.form(F.kule,x,y,i===2?-.1:.1,.46,.54,.46,f);lem(b,x,y-.26,0,-.5,i===2?-.05:.05,.025,'#ffffff')});IK.ballong=b.ferdig()}
 {const s=new Shape();s.moveTo(0,.56);s.quadraticCurveTo(.28,.42,.46,.42);s.quadraticCurveTo(.5,-.2,0,-.58);s.quadraticCurveTo(-.5,-.2,-.46,.42);s.quadraticCurveTo(-.28,.42,0,.56);const b=new Bygg(),e=new ExtrudeGeometry(s,{depth:.16,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:6});e.translate(0,0,-.08);b.geo(e,I.identity(),'#2aa7d8');b.form(F.boks,0,.03,0,.14,.66,.34,'#ffffff').form(F.boks,0,.1,0,.5,.14,.34,'#ffffff');IK.skjold=b.ferdig()}
 {const s=new Shape();for(let i=0;i<10;i++){const r=i%2?.27:.62,a=Math.PI/2+i*Math.PI/5;i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r)}s.closePath();const b=new Bygg(),e=new ExtrudeGeometry(s,{depth:.18,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:1});e.translate(0,0,-.09);b.geo(e,I.identity(),'#ffcf1a');for(const z of[-.16,.16]){for(const r of[.7,-.7])b.form(F.boks,0,0,z,.4,.09,.04,'#14161a',r)}IK.dobbel=b.ferdig()}
 return IK}
const RAM={magnet:'#ff8a80',ballong:'#ffb3d6',skjold:'#8fe6ff',dobbel:'#ffe58a'};
const bobleG=new SphereGeometry(1.02,18,12);
export function lagPowerups(V,s){const k=ikoner();V.pu={};for(const t in k){V.pu[t]=[0,1].map(()=>{const g=new Group(),m=new Mesh(k[t],matt),b=new Mesh(bobleG,new MeshLambertMaterial({color:RAM[t],emissive:RAM[t],emissiveIntensity:.35,transparent:true,opacity:.3,depthWrite:false}));m.scale.setScalar(1.15);m.castShadow=true;g.add(m,b);g.visible=false;s.add(g);return g})}
 // Planker og tau på hengebruene
 V.plank=new InstancedMesh(F.boks,new MeshLambertMaterial({flatShading:true}),70);V.tau=new InstancedMesh(F.boks,new MeshLambertMaterial({color:'#d8c196'}),280);for(const m of[V.plank,V.tau]){m.frustumCulled=false;m.castShadow=true;m.instanceMatrix.setUsage(DynamicDrawUsage);m.count=0;s.add(m)}for(let i=0;i<70;i++)V.plank.setColorAt(i,C.set(['#a06b45','#8d5a38','#b47c52'][i%3]))}

// --- Det som henger på bilen mens en powerup virker ---
export function lagFeste(V,s){const g=V.feste=new Group();s.add(g);
 V.boble=new Mesh(new SphereGeometry(1,26,18),new MeshLambertMaterial({color:'#7fe0ff',emissive:'#38b6e6',emissiveIntensity:.45,transparent:true,opacity:.26,depthWrite:false}));g.add(V.boble);
 V.bal=[['#ff5d9e',-.9,2.3],['#ffcf1a',.1,2.9],['#3fc7e8',1.0,2.4],['#7bd66a',-.35,3.5],['#ff7a2e',.75,3.4]].map(([f,x,y])=>{const b=new Bygg();b.form(F.kule,0,0,0,1.0,1.18,1.0,f).form(F.kjegle,0,-.62,0,.18,.16,.18,f);const m=new Mesh(b.ferdig(),matt),t=new Mesh(F.boks,new MeshBasicMaterial({color:'#fff'}));m.castShadow=true;g.add(m,t);return{m,t,x,y}});
 V.mag=new Mesh(ikoner().magnet,matt);g.add(V.mag);V.stj=new Mesh(ikoner().dobbel,matt);g.add(V.stj)}

export function tegnElement(dt,modus,pos,a){
 const T=this.T,t=this.tur,[cx,cy,ca]=pos[0],K=t.K,kj=modus!=='garasje',f=this.fase;
 // Powerups i banen
 const n={magnet:0,ballong:0,skjold:0,dobbel:0};for(const k in this.pu)for(const g of this.pu[k])g.visible=false;
 if(kj)for(const o of T.kraft)if(!o.tatt&&o.x>cx-26&&o.x<cx+90){const g=this.pu[o.type][n[o.type]++];if(!g)continue;g.visible=true;g.position.set(o.x,o.y+Math.sin(f*2.2+o.x)*.13,0);g.children[0].rotation.y=Math.sin(f*1.7+o.x)*.7;g.scale.setScalar(o.type==='dobbel'?1.25+Math.sin(f*5)*.06:1)}
 // Hengebruer
 let p=0,q=0;for(const b of t.br){let fx,fy;const st=(x1,y1,x2,y2,z,w)=>{if(q>=280)return;O.position.set((x1+x2)/2,(y1+y2)/2,z);O.scale.set(Math.hypot(x2-x1,y2-y1)+.02,w,w);O.rotation.set(0,0,Math.atan2(y2-y1,x2-x1));O.updateMatrix();this.tau.setMatrixAt(q++,O.matrix)};
  fx=b.s.x-.1;fy=b.s.y+1.5;let gx=b.s.x-.1,gy=b.s.y+.55;
  b.pl.forEach((B,i)=>{const w=B.getPosition(),v=B.getAngle();if(p<70){O.position.set(w.x,w.y,0);O.scale.set(B.l*.9,.13,3.5);O.rotation.set(0,0,v);O.updateMatrix();this.plank.setMatrixAt(p++,O.matrix)}
   const s1=Math.abs((i+.5)/b.pl.length-.5)*2,hx=w.x-Math.sin(v)*(1.05+.4*s1*s1),hy=w.y+Math.cos(v)*(1.05+.4*s1*s1);for(const z of[-1.75,1.75]){st(fx,fy,hx,hy,z,.07);if(i%2===0)st(w.x,w.y,hx,hy,z,.04)}fx=hx;fy=hy});
  for(const z of[-1.75,1.75])st(fx,fy,b.s.x+b.s.L+.1,b.s.y+1.5,z,.07)}
 this.plank.count=p;this.tau.count=q;this.plank.instanceMatrix.needsUpdate=this.tau.instanceMatrix.needsUpdate=true;
 // Bevegelige deler i terrenget
 smeltM[0].color.setHSL(.075+Math.sin(f*1.7)*.012,1,.56+Math.sin(f*2.3)*.04);
 for(const G of this.chunk.values())for(const o of G.children){const u=o.userData;if(u.sprett){const d=f-(u.sprett.tid??-9),z=d<1.3?Math.exp(-d*3.6)*Math.cos(d*19):0;if(u.sprett.s.slag==='sky')o.scale.set(1+z*.1,1-z*.42,1+z*.1);else o.position.y=u.sprett.s.y+.42-z*.5}else if(u.baand){o.position.x=u.baand.x+(((f*Math.max(-3,Math.min(6,u.baand.v*.35)))%1)+1)%1-.5}else if(u.bobler!==undefined)o.position.y=Math.sin(f*2.6+u.bobler)*.035;else if(o.isGroup)for(const m of o.children)if(m.userData.virvel)m.rotation.z+=dt*m.userData.virvel}
 // Virkninger på bilen
 const P=t.kp,vis=kj&&!t.krasj,blink=v=>v>4||Math.floor(f*7)%2===0,r=K.id==='monster'?2.75:K.hjulto?1.65:2.35,my=K.H*-.15+(K.hjulto?.35:.3);
 this.boble.visible=vis&&P.skjold>0&&blink(P.skjold);if(this.boble.visible){this.boble.position.set(cx-Math.sin(ca)*my,cy+Math.cos(ca)*my,0);this.boble.scale.setScalar(r*(1+Math.sin(f*4)*.025))}
 const bv=vis&&P.ballong>0;this.balV=(this.balV||0)+((t.c.getLinearVelocity().x*-.045)-(this.balV||0))*Math.min(1,dt*3);const ax=cx-Math.sin(ca)*.6,ay=cy+Math.cos(ca)*.6;
 for(const b of this.bal){b.m.visible=b.t.visible=bv&&blink(P.ballong);if(b.m.visible){const x=ax+b.x+this.balV*b.y*.8+Math.sin(f*1.8+b.x*3)*.12,y=ay+b.y+(K.id==='monster'?1:0),z=b.x*.5;b.m.position.set(x,y,z);const dx=x-ax,dy=y-.6-ay;b.t.position.set(ax+dx/2,ay+dy/2,z/2);b.t.scale.set(.03,Math.hypot(dx,dy),.03);b.t.rotation.set(0,0,-Math.atan2(dx,dy))}}
 const topp=K.id==='monster'?2.6:K.hjulto?2.0:1.95;this.mag.visible=vis&&P.magnet>0&&blink(P.magnet);if(this.mag.visible){this.mag.position.set(cx+(P.dobbel>0?-.8:0),cy+topp+(bv?.2:0)+Math.sin(f*3)*.07,.2);this.mag.rotation.set(0,Math.sin(f*2)*.5,Math.PI*0);if(Math.random()<dt*20)this.puff(cx+(Math.random()-.5)*9,cy+(Math.random()-.3)*5,0,0,0,.07,.4,'#ff8a80',0)}
 this.stj.visible=vis&&P.dobbel>0&&blink(P.dobbel);if(this.stj.visible){this.stj.position.set(cx+(P.magnet>0?.8:0),cy+topp+Math.sin(f*3+1)*.07,.2);this.stj.rotation.set(0,f*3,0);if(Math.random()<dt*24)this.puff(cx+(Math.random()-.5)*2,cy+(Math.random()-.3)*1.6,0,t.c.getLinearVelocity().x*.6,1,.08,.5,'#ffe27a',0)}
}
