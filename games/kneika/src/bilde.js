// Kneika: alt som tegnes. Fysikken er 2D (x, y), verden rundt er 3D.
import {WebGLRenderer,Scene,PerspectiveCamera,Mesh,Group,BufferGeometry,BufferAttribute,MeshLambertMaterial,MeshBasicMaterial,ShaderMaterial,BoxGeometry,ConeGeometry,CylinderGeometry,IcosahedronGeometry,SphereGeometry,PlaneGeometry,TorusGeometry,ExtrudeGeometry,Shape,Path,InstancedMesh,Object3D,Matrix4,Color,Fog,HemisphereLight,DirectionalLight,Vector3,Points,PointsMaterial,CanvasTexture,SRGBColorSpace,BackSide,DoubleSide,PCFShadowMap,DynamicDrawUsage} from 'three';
import {CHUNK,STEG,HJUL_R,HJUL_X,HJUL_Y,rng,etappe} from './sim.js';

const FARGE={
 lista:{topp:'#3c86c0',midt:'#a9d0d8',hor:'#ffe3b0',sol:'#fff3cf',solPos:[.5,.13,-.8],taake:'#f1d9ad',lys:'#ffe9c2',lysPos:[10,17,13],lysK:2.5,him:'#cfe4f2',jord:'#8a7a4c',himK:1.7,
  mark:['#8fa845','#a6b354','#c7b765','#7c983f'],vei:['#c39a68','#b68c5b'],skrent:['#96613c','#734730','#4d3024'],aas:['#8fb0a4','#b5c7b5'],hav:'#4b93ab'},
 heia:{topp:'#5a6a9e',midt:'#c49aa6',hor:'#ffc58c',sol:'#ffe2ae',solPos:[-.5,.16,-.8],taake:'#e2ad8c',lys:'#ffd3a0',lysPos:[-9,15,14],lysK:2.5,him:'#c9c4ec',jord:'#6d4a3f',himK:1.6,
  mark:['#8f5566','#a9653c','#7d7b41','#97604e'],vei:['#b48e6a','#a5805e'],skrent:['#6a4f4a','#50393a','#36272c'],aas:['#7d6a8e','#ab8898']},
 vidda:{topp:'#101f4a',midt:'#3f60a2',hor:'#f3b0a8',sol:'#ffd9c9',solPos:[.6,.03,-.8],taake:'#93a6d0',lys:'#ffd9d0',lysPos:[12,12,12],lysK:1.9,him:'#a9c0ff',jord:'#5a6ea6',himK:1.9,
  mark:['#e6edfb','#d3dff5','#f3f6fd','#c5d4f0'],vei:['#a8cdea','#96c0e4'],skrent:['#6d82ad','#4c5e8a','#303e64'],aas:['#7488bd','#8f9fcb'],nord:1,sno:1},
 maanen:{topp:'#020308',midt:'#05060f',hor:'#141626',sol:'#ffffff',solPos:[-.7,.5,-.6],taake:'#1a1b29',lys:'#ffffff',lysPos:[-13,12,12],lysK:4.3,him:'#7c88bd',jord:'#4a4a5c',himK:1.25,
  mark:['#aeabb3','#9895a0','#c3bfc3','#8a8794'],vei:['#8b88a0','#7e7b94'],skrent:['#66646f','#4b4a55','#32313c'],aas:['#4a4a58','#34343f'],stjerner:1,jordklode:1},
 saturn:{topp:'#2b2140',midt:'#8a6470',hor:'#ffe6b0',sol:'#fff6dc',solPos:[-.55,.3,-.8],taake:'#ecca90',lys:'#fff0cc',lysPos:[-9,15,14],lysK:2.3,him:'#ffe9c4',jord:'#a8744a',himK:1.8,
  mark:['#dcb478','#cb9454','#e6c890','#b67a45'],vei:['#fff8e4','#fbeccb'],skrent:['#d29b62','#b0713f','#7d4a2f'],aas:['#d3a26c','#e4bf8a'],ringer:1,fnugg:{f:'#fff6dd',s:.16,vind:1}},
 sola:{topp:'#1c0206',midt:'#7d1206',hor:'#ff8a1f',sol:'#000000',solPos:[0,-1,0],taake:'#f06a16',lys:'#fff3c4',lysPos:[8,16,13],lysK:1.7,him:'#ffb060',jord:'#ff6a12',himK:2.5,
  mark:['#ff9a1c','#f2700f','#ffc02e','#d94c0a'],vei:['#ffd84f','#ffcb3a'],skrent:['#f0610c','#b8300a','#6d1208'],aas:['#c9340a','#8f1c08'],hinder:['#5e1a12','#742216'],stjerner:1,flammer:1,fnugg:{f:'#ffe27a',s:.2,vx:1,vy:3.4}}
};
FARGE.vidda.fnugg={f:'#ffffff',s:.13,vx:-2.6,vy:-1.9};FARGE.heia.hinder=['#6b4a35','#7d5840'];

// Samler mange små former i én geometri med farge per flate
const M=new Matrix4(),O=new Object3D(),C=new Color();
const flat=g=>g.index?g.toNonIndexed():g;
const F={boks:flat(new BoxGeometry(1,1,1)),kjegle:flat(new ConeGeometry(.5,1,7)),ror:flat(new CylinderGeometry(.5,.5,1,8)),kon:flat(new CylinderGeometry(.34,.5,1,8)),stein:flat(new IcosahedronGeometry(.5,0)),kule:flat(new IcosahedronGeometry(.5,1))};
class Bygg{
 constructor(){this.p=[];this.f=[]}
 tri(a,b,c,f){this.p.push(...a,...b,...c);for(let i=0;i<3;i++)this.f.push(f.r,f.g,f.b)}
 form(g,x,y,z,sx,sy,sz,farge,rz=0,ry=0,rx=0){O.position.set(x,y,z);O.scale.set(sx,sy,sz);O.rotation.set(rx,ry,rz);O.updateMatrix();this.geo(g,O.matrix,farge);return this}
 geo(g,m,farge){const a=flat(g).attributes.position,v=new Vector3();C.set(farge);for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(m);this.p.push(v.x,v.y,v.z);this.f.push(C.r,C.g,C.b)}return this}
 ferdig(){const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(this.p),3));g.setAttribute('color',new BufferAttribute(new Float32Array(this.f),3));g.computeVertexNormals();return g}
}
const matt=new MeshLambertMaterial({vertexColors:true,flatShading:true});
const lys=new MeshBasicMaterial({vertexColors:true});
const glass=new MeshLambertMaterial({color:'#bfe6f2',transparent:true,opacity:.28,depthWrite:false,side:DoubleSide});
const stoy=(x,z)=>Math.sin(x*.21+z*.33)*.5+Math.sin(x*.09-z*.17+2)*.7+Math.sin(x*.47+z*.71+4)*.22;

// --- Bilen «Rusken»: åpen pickup med sjåfør i topplue ---
export function lagBil(){
 const g=new Group(),kropp=new Group(),del={};g.add(kropp);
 const LAKK='#13a89a',KREM='#fff1d2',MORK='#1d2730',KROM='#c8d0d4';
 const ut=(sh,d,b=.045)=>{const e=new ExtrudeGeometry(sh,{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:1,curveSegments:7});e.translate(0,0,-d/2);return e};
 const B=new Bygg(),I=new Matrix4();
 const s=new Shape(),r=.56;s.moveTo(-1.76,-.12);s.lineTo(-1.76,.36);s.lineTo(.74,.36);s.quadraticCurveTo(1.5,.33,1.72,.16);s.lineTo(1.76,-.14);
 s.lineTo(HJUL_X+r*.93,-.2);s.absarc(HJUL_X,HJUL_Y+.06,r,.75,Math.PI-.75,false);s.lineTo(-HJUL_X+r*.73,-.24);s.absarc(-HJUL_X,HJUL_Y+.06,r,.75,Math.PI-.75,false);s.lineTo(-1.76,-.12);
 B.geo(ut(s,1.36),I,LAKK);
 B.form(F.boks,0,-.2,0,3.2,.14,1.0,MORK);
 // Lyst belte langs siden, støtfangere, grill og lykter
 for(const z of[-.735,.735])B.form(F.boks,-.1,.16,z,3.1,.07,.03,KREM);
 B.form(F.boks,1.83,-.12,0,.12,.16,1.5,KROM).form(F.boks,-1.83,-.12,0,.12,.14,1.5,KROM);
 // Lasteplan
 B.form(F.boks,-1.2,.4,0,1.0,.04,1.2,'#0c6d65').form(F.boks,-1.2,.5,.69,1.12,.2,.07,LAKK).form(F.boks,-1.2,.5,-.69,1.12,.2,.07,LAKK).form(F.boks,-1.76,.5,0,.07,.2,1.4,LAKK);
 // Kassen med last
 B.form(F.boks,-1.33,.6,-.18,.5,.36,.62,'#b7824c').form(F.boks,-1.33,.6,-.18,.53,.06,.65,'#8a5c31').form(F.boks,-1.0,.52,.34,.22,.2,.34,'#d9a066');
 // Førerhus: rammer på begge sider, tak og bakvegg
 const h=new Shape();h.moveTo(-.62,.34);h.lineTo(-.58,1.25);h.lineTo(.3,1.25);h.lineTo(.8,.34);h.closePath();
 const v=new Path();v.moveTo(-.5,.46);v.lineTo(.62,.46);v.lineTo(.24,1.18);v.lineTo(-.48,1.18);v.closePath();h.holes.push(v);
 for(const z of[-.64,.64]){const e=ut(h,.06,0);e.translate(0,0,z);B.geo(e,I,LAKK)}
 B.form(F.boks,-.13,1.3,0,1.06,.1,1.4,KREM).form(F.boks,-.6,.55,0,.06,.4,1.26,LAKK).form(F.boks,.05,.4,0,1.2,.08,1.2,MORK);
 // Ratt og sete
 B.form(F.boks,-.4,.58,0,.12,.44,.5,'#5b3a2a').form(F.ror,.42,.62,.05,.34,.03,.34,MORK,1.1);
 const k=new Mesh(B.ferdig(),matt);k.castShadow=true;kropp.add(k);
 const L=new Bygg();for(const z of[-.5,.5])L.form(F.kule,1.7,.12,z,.16,.24,.24,'#fff6c9').form(F.boks,-1.8,.2,z*1.2,.05,.14,.14,'#ff3b30');kropp.add(new Mesh(L.ferdig(),lys));
 const rute=new Mesh(new PlaneGeometry(1.0,1.2),glass);rute.position.set(.56,.8,0);rute.rotation.set(0,Math.PI/2,0);rute.rotateX(-.55);kropp.add(rute);
 // Sjåfør
 const sj=new Bygg();sj.form(F.boks,0,.0,0,.3,.36,.42,'#c8372d').form(F.boks,.2,.02,.2,.36,.1,.1,'#c8372d',-.1).form(F.boks,.2,.02,-.2,.36,.1,.1,'#c8372d',-.1);const kr=new Mesh(sj.ferdig(),matt);kr.position.set(-.16,.58,.16);kropp.add(kr);
 const ho=new Bygg();ho.form(F.kule,0,0,0,.27,.28,.27,'#f1b98e').form(F.boks,.14,-.01,0,.05,.05,.05,'#e39f73').form(F.kule,.0,.08,0,.3,.22,.3,'#27408b').form(F.boks,0,.045,0,.31,.06,.31,'#fff').form(F.kule,-.02,.2,0,.1,.1,.1,'#fff').form(F.boks,.13,.02,.07,.02,.04,.03,MORK).form(F.boks,.13,.02,-.07,.02,.04,.03,MORK);
 const hode=del.hode=new Mesh(ho.ferdig(),matt);hode.position.set(-.13,.9,.16);kropp.add(hode);
 // Synlige oppgraderinger
 const ekstra=(id,f)=>{const b=new Bygg();f(b);const m=new Mesh(b.ferdig(),matt);m.castShadow=true;kropp.add(m);del[id]=m};
 ekstra('motor1',b=>b.form(F.boks,1.12,.4,0,.5,.14,.5,MORK).form(F.boks,1.36,.42,0,.05,.12,.42,KROM));
 ekstra('motor2',b=>b.form(F.ror,-.72,.85,.6,.09,1.0,.09,KROM).form(F.ror,-.72,.85,-.6,.09,1.0,.09,KROM).form(F.ror,-.74,1.38,.6,.11,.12,.11,MORK,.5).form(F.ror,-.74,1.38,-.6,.11,.12,.11,MORK,.5));
 ekstra('tank1',b=>b.form(F.boks,-.86,.66,.4,.2,.42,.34,'#d3222f').form(F.boks,-.86,.9,.4,.08,.06,.2,MORK));
 ekstra('tank2',b=>b.form(F.boks,-.86,.66,-.42,.2,.42,.34,'#d3222f').form(F.boks,-.86,.9,-.42,.08,.06,.2,MORK));
 ekstra('balanse1',b=>b.form(F.boks,-1.78,.86,0,.36,.05,1.5,KREM,.14).form(F.boks,-1.74,.7,.5,.06,.34,.05,MORK).form(F.boks,-1.74,.7,-.5,.06,.34,.05,MORK));
 ekstra('balanse2',b=>{b.form(F.boks,.3,1.4,0,.1,.1,1.2,MORK);for(const z of[-.42,-.14,.14,.42])b.form(F.kule,.36,1.46,z,.13,.2,.2,'#ffe58a')});
 ekstra('demping1',b=>{for(const x of[-HJUL_X,HJUL_X])for(const z of[-.5,.5])b.form(F.ror,x,-.12,z,.15,.42,.15,'#ffcf1a')});
 // Hjul
 const hj=(bred,knott)=>{const b=new Bygg(),n=knott?12:0,R=HJUL_R*2;const e=new CylinderGeometry(HJUL_R,HJUL_R,1,18);e.rotateX(Math.PI/2);b.form(e,0,0,0,1,1,bred,'#20242a');
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2;b.form(F.boks,Math.cos(a)*HJUL_R*.98,Math.sin(a)*HJUL_R*.98,0,.09,.11,bred*1.04,'#2d3238',a)}
  const f=new CylinderGeometry(HJUL_R*.6,HJUL_R*.6,1,12);f.rotateX(Math.PI/2);b.form(f,0,0,0,1,1,bred+.03,'#fff1d2');const m=new CylinderGeometry(.1,.1,1,8);m.rotateX(Math.PI/2);b.form(m,0,0,0,1,1,bred+.08,'#d3222f');
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2;b.form(F.boks,Math.cos(a)*.18,Math.sin(a)*.18,0,.05,.09,bred+.05,'#20242a',a)}return b.ferdig()};
 const geo=[hj(.27,0),hj(.33,1),hj(.42,1)];del.hjul=[];
 for(let i=0;i<2;i++){const G=new Group();for(const z of[-.72,.72]){const m=new Mesh(geo[0],matt);m.position.z=z;m.castShadow=true;G.add(m)}g.add(G);del.hjul.push(G)}
 g.utstyr=n=>{del.motor1.visible=n.motor>=3;del.motor2.visible=n.motor>=7;del.tank1.visible=n.tank>=3;del.tank2.visible=n.tank>=7;del.balanse1.visible=n.balanse>=3;del.balanse2.visible=n.balanse>=7;del.demping1.visible=n.demping>=3;
  const q=n.dekk>=7?2:n.dekk>=3?1:0;for(const G of del.hjul)for(const m of G.children)m.geometry=geo[q]};
 g.sett=([c,b,f],nikk=0)=>{kropp.position.set(c[0],c[1],0);kropp.rotation.z=c[2];[b,f].forEach((h,i)=>{del.hjul[i].position.set(h[0],h[1],0);del.hjul[i].rotation.z=h[2]});hode.rotation.z=nikk;hode.position.x=-.13-nikk*.12};
 return g}

function lagMynt(v){const b=new Bygg();
 if(v===5){const t=new TorusGeometry(.3,.13,6,16);b.form(t,0,0,0,1,1,.6,'#dfe6ea')}
 else{const R=v===10?.36:.46,e=new CylinderGeometry(R,R,.1,18);e.rotateX(Math.PI/2);b.form(e,0,0,0,1,1,1,v===10?'#f0b429':'#ffd84a');const i=new CylinderGeometry(R*.68,R*.68,.14,18);i.rotateX(Math.PI/2);b.form(i,0,0,0,1,1,1,v===10?'#d8961a':'#f5b31e');b.form(F.boks,0,0,0,R*.22,R*.8,.2,'#fff3b8')}
 return b.ferdig()}
function lagKanne(){const b=new Bygg();b.form(F.boks,0,0,0,.72,.86,.36,'#d3222f').form(F.boks,0,0,0,.5,.1,.4,'#fff1d2',.7).form(F.boks,0,0,0,.5,.1,.4,'#fff1d2',-.7).form(F.boks,-.08,.54,0,.4,.09,.12,'#8f1420').form(F.boks,.27,.52,0,.14,.2,.14,'#20242a');return b.ferdig()}

export class Bilde{
 constructor(lerret){
  this.r=new WebGLRenderer({canvas:lerret,antialias:true,powerPreference:'high-performance'});this.r.shadowMap.enabled=true;this.r.shadowMap.type=PCFShadowMap;
  this.pr=Math.min(devicePixelRatio||1,2);this.r.setPixelRatio(this.pr);
  this.k=new PerspectiveCamera(36,1,1,900);this.k.position.set(0,6,16);this.se=new Vector3();
  this.bil=lagBil();this.myntG={5:lagMynt(5),10:lagMynt(10),20:lagMynt(20)};this.kanneG=lagKanne();this.skilt=new Map();this.rolig=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const rb=new Bygg();for(let i=0;i<3;i++){const a=i/3*Math.PI*2;rb.form(F.boks,Math.cos(a)*2.6,Math.sin(a)*2.6,0,5.2,.34,.1,'#ffffff',a)}rb.form(F.kule,0,0,.1,.7,.7,.7,'#e8ecee');this.rotorG=rb.ferdig();
  this.rist=0;this.fase=0;this.ms=16;this.nMs=0;
 }
 stor(w,h){this.w=w;this.h=h;this.r.setSize(w,h,false);this.k.aspect=w/h;this.k.updateProjectionMatrix()}
 // Ny bane: bygg himmel, lys og bakgrunn på nytt
 verden(tur,niv,rekord){
  this.tur=tur;this.T=tur.T;this.P=FARGE[tur.b.id];const P=this.P,s=new Scene();this.sc?.traverse(o=>{if(o.userData.egen)o.geometry.dispose()});this.sc=s;this.chunk=new Map();this.rekord=rekord;
  s.fog=new Fog(P.taake,60,190);
  this.himmel=new Mesh(new SphereGeometry(500,24,16),new ShaderMaterial({side:BackSide,depthWrite:false,depthTest:false,fog:false,uniforms:{a:{value:new Color(P.topp)},b:{value:new Color(P.midt)},c:{value:new Color(P.hor)},d:{value:new Color(P.sol)},s:{value:new Vector3(...P.solPos).normalize()},n:{value:P.nord||0},t:{value:0}},
   vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec3 v;uniform vec3 a,b,c,d,s;uniform float n,t;void main(){vec3 q=normalize(v);float y=max(q.y+.02,0.);vec3 k=mix(c,b,smoothstep(0.,.2,y));k=mix(k,a,smoothstep(.14,.62,y));float o=dot(q,s);k+=d*(smoothstep(.9988,.9993,o)*.9+pow(max(o,0.),26.)*.2*(1.-n*.6));
    if(n>.5){float f=q.x*5.+sin(q.x*7.+t*.12)*.6,h=.27+.05*sin(f*1.3+t*.1)+.03*sin(f*3.1);float e=smoothstep(0.,.02,y-h)*exp(-(y-h)*9.)*(.55+.45*sin(q.x*46.+sin(t*.4+q.x*9.)*2.));k+=vec3(.2,.95,.62)*e*.5+vec3(.45,.2,.8)*e*smoothstep(.05,.2,y-h)*.7;}
    gl_FragColor=vec4(k,1.);\n#include <colorspace_fragment>\n}`}));
  this.himmel.renderOrder=-10;this.himmel.frustumCulled=false;s.add(this.himmel);
  s.add(new HemisphereLight(P.him,P.jord,P.himK));const l=this.sol=new DirectionalLight(P.lys,P.lysK);l.castShadow=this.skygge!==false;l.shadow.mapSize.set(1024,1024);const q=l.shadow.camera;q.left=-19;q.right=27;q.top=19;q.bottom=-19;q.near=1;q.far=70;l.shadow.bias=-.0015;s.add(l,l.target);
  // Åser i det fjerne, gjentas i det uendelige
  this.bak=new Group();s.add(this.bak);const PER=440;
  P.aas.forEach((f,i)=>{const z=-((P.hav?235:150)+i*(P.hav?60:95)),b=new Bygg(),c1=new Color(f),c2=new Color(f).multiplyScalar(.9),H=x=>(i?21:10)*(.5+.5*Math.abs(Math.sin(x*Math.PI*2/PER*3+i))*.9+.28*Math.sin(x*Math.PI*2/PER*7+i*2)+.13*Math.sin(x*Math.PI*2/PER*19)+(tur.b.id==='lista'?-.28:0));
   for(let x=-PER*1.5;x<PER*1.5;x+=10){const a=H(x),d=H(x+10);b.tri([x,-60,z],[x+10,-60,z],[x+10,d,z],c1);b.tri([x,-60,z],[x+10,d,z],[x,a,z],(x/10|0)%2?c1:c2)}
   const m=new Mesh(b.ferdig(),new MeshBasicMaterial({vertexColors:true,fog:false}));m.userData={egen:1,per:PER};m.frustumCulled=false;this.bak.add(m)});
  if(P.hav){const m=new Mesh(new PlaneGeometry(1400,150),new MeshBasicMaterial({color:P.hav,fog:false}));m.rotation.x=-Math.PI/2;m.position.set(0,3.4,-161);m.userData.hav=1;this.bak.add(m)}
  if(P.stjerner){const n=700,a=new Float32Array(n*3),R=rng(5);for(let i=0;i<n;i++){const t=R()*6.28,y=R()*.95+.02,r=Math.sqrt(1-y*y);a.set([Math.cos(t)*r*480,y*480,Math.sin(t)*r*480],i*3)}const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(a,3));this.himmel.add(new Points(g,new PointsMaterial({color:'#fff',size:2,sizeAttenuation:false,fog:false,depthWrite:false})));
   if(P.jordklode){const b=new Bygg();const e=new IcosahedronGeometry(26,3),p=flat(e).attributes.position;for(let i=0;i<p.count;i+=3){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),v=Math.sin(x*.16+1)+Math.sin(y*.21+x*.07)+Math.sin(z*.18+y*.1);const f=new Color(Math.abs(y)>22?'#f4f8ff':v>.75?'#4f9a5b':v<-1.5?'#eaf2ff':'#2f6fc4');b.tri(...[0,1,2].map(j=>[p.getX(i+j),p.getY(i+j),p.getZ(i+j)]),f)}
   const j=new Mesh(b.ferdig(),new MeshLambertMaterial({vertexColors:true,flatShading:true,fog:false}));j.position.set(205,46,-400);this.himmel.add(j);this.jorda=j}else this.jorda=null}else this.jorda=null;
  if(P.ringer)this.lagRinger();
  if(P.flammer)this.lagBuer();
  if(P.fnugg){const n=P.fnugg.vind?260:420,a=new Float32Array(n*3),R=rng(9);for(let i=0;i<n;i++)a.set([R()*70,R()*34,R()*40-28],i*3);const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(a,3));this.sno=new Points(g,new PointsMaterial({color:P.fnugg.f,size:P.fnugg.s,transparent:true,opacity:.85}));this.sno.frustumCulled=false;s.add(this.sno)}else this.sno=null;
  s.add(this.bil);this.bil.utstyr(niv);
  this.mynt={};for(const v of[5,10,20]){const m=new InstancedMesh(this.myntG[v],matt,60);m.instanceMatrix.setUsage(DynamicDrawUsage);m.frustumCulled=false;s.add(m);this.mynt[v]=m}
  this.kanner=[0,1,2].map(()=>{const m=new Mesh(this.kanneG,matt);m.castShadow=true;s.add(m);return m});
  this.stov=new InstancedMesh(F.stein,new MeshLambertMaterial({flatShading:true}),150);this.stov.frustumCulled=false;s.add(this.stov);this.st=Array.from({length:150},()=>({l:0}));this.ns=0;for(let i=0;i<150;i++)this.stov.setColorAt(i,C.set('#fff'));
  const x=tur.c.getPosition().x;for(let i=Math.floor((x-60)/CHUNK);i<=Math.floor((x+120)/CHUNK);i++)this.lagChunk(i);
  this.yb=this.T.h(x);this.ny=true;
 }
 // Saturns ringer: flate bånd på skrå over himmelen
 lagRinger(){const b=new Bygg(),n=72,band=[[205,232,'#a88a64'],[236,262,'#f3deb2'],[264,292,'#d8b27c'],[292,300,'#8d6d4c'],[306,336,'#f8ebcb'],[338,352,'#c9a678']];for(const [r0,r1,f] of band){const c=new Color(f);for(let i=0;i<n;i++){const a=i/n*Math.PI*2,d=(i+1)/n*Math.PI*2,p=(r,q)=>[Math.cos(q)*r,Math.sin(q)*r,0];b.tri(p(r0,a),p(r1,a),p(r1,d),c);b.tri(p(r0,a),p(r1,d),p(r0,d),c)}}
  const m=new Mesh(b.ferdig(),new MeshBasicMaterial({vertexColors:true,fog:false,depthTest:false,depthWrite:false,side:DoubleSide}));m.renderOrder=-9;m.frustumCulled=false;m.position.set(60,-14,-430);m.rotation.set(-1.17,.12,.13);this.himmel.add(m);
  const k=new Bygg();k.form(F.kule,-70,118,-420,24,24,24,'#f6e6c6').form(F.kule,150,46,-425,12,12,12,'#d8c4a4');const q=new Mesh(k.ferdig(),new MeshLambertMaterial({vertexColors:true,flatShading:true,fog:false}));this.himmel.add(q)}
 // Glødende buer over horisonten på Sola
 lagBuer(){const b=new Bygg(),I=new Matrix4();for(const [x,y,z,r,t,f] of[[-150,18,-400,46,5,'#ff7a12'],[-150,18,-399,30,3,'#ffc53a'],[120,22,-420,78,7,'#f2560c'],[122,22,-418,58,4,'#ffa61e'],[300,16,-400,34,4,'#ff7a12']]){const g=new TorusGeometry(r,t,5,22,Math.PI);I.makeTranslation(x,y,z);b.geo(g,I,f)}
  const m=new Mesh(b.ferdig(),new MeshBasicMaterial({vertexColors:true,fog:false}));m.frustumCulled=false;this.himmel.add(m);
  const j=new Mesh(new SphereGeometry(3.4,12,8),new MeshBasicMaterial({color:'#7db8ff',fog:false}));j.position.set(40,118,-430);this.himmel.add(j)}
 flate(x,z,hs){const T=this.T,d=Math.abs(z);const w=Math.min(1,Math.max(0,(d-2)/26)),e=w*w*(3-2*w),h=T.h(x);let y=h+(hs-h)*e;y+=stoy(x,z)*Math.min(1,Math.max(0,(d-2.6)/9))*({heia:1.7,saturn:1.9,sola:.8}[this.tur.b.id]||1.2);return y+Math.max(0,d-8)*.02}
 jevn(x){let s=0;for(let k=-4;k<=4;k++)s+=this.T.h(x+k*5);return s/9}
 lagChunk(i){
  const P=this.P,T=this.T,x0=i*CHUNK,B=new Bygg(),R=rng(i*7177+this.tur.b.seed*31),G=new Group();T.lag(x0+CHUNK+40);
  const mk=P.mark.map(c=>new Color(c)),ve=P.vei.map(c=>new Color(c)),sk=P.skrent.map(c=>new Color(c)),tmp=new Color();
  const HS=new Map(),hs=x=>{let v=HS.get(x);if(v===undefined)HS.set(x,v=this.jevn(x));return v},fl=(x,z)=>this.flate(x,z,hs(x));
  const hf=(P.hinder||P.skrent).map(c=>new Color(c));
  const kant=x=>{const a=Math.floor(x/2)*2,f=(x-a)/2;return f?fl(a,-3)*(1-f)+fl(a+2,-3)*f:fl(a,-3)};
  // Fin stripe: skrent foran, veiskulder og vei
  const rad=[[5.2,-26],[4.5,-9],[4.05,-3.2],[3.6,-.75],[3.35,0],[1.8,0],[-1.8,0],[-3,1]],fa=[sk[2],sk[2],sk[1],sk[0],mk[0],0,mk[1]];
  const yy=(x,r)=>r[1]===1?kant(x):T.h(x)+r[1]+(r[1]<-1?stoy(x*3,r[0])*.5:0);
  for(let j=0;j<CHUNK/STEG;j++){const a=x0+j*STEG,b=a+STEG,hin=T.hinder(a+STEG/2);for(let q=0;q<rad.length-1;q++){const A=rad[q],D=rad[q+1],p=[a,yy(a,A),A[0]],r=[b,yy(b,A),A[0]],s=[b,yy(b,D),D[0]],t=[a,yy(a,D),D[0]];
    const f=hin&&q>=4&&q<=6?hf[(j>>1)&1]:fa[q]||ve[(Math.floor(a/1.5)+(q&1))&1],n=.94+R()*.1;B.tri(p,r,s,tmp.copy(f).multiplyScalar(n));B.tri(p,s,t,tmp.copy(f).multiplyScalar(n*.985))}}
  // Grov del: landskapet innover
  const Z=[-3,-5,-8,-12,-17,-24,-33,-45,-60,-80,-84];
  for(let x=x0;x<x0+CHUNK;x+=2)for(let q=0;q<Z.length-1;q++){const u=Z[q],v=Z[q+1],y=(x,z)=>z===-84?fl(x,-80)-40:fl(x,z),p=[x,y(x,u),u],r=[x+2,y(x+2,u),u],s=[x+2,y(x+2,v),v],t=[x,y(x,v),v];
    const n=Math.floor((stoy(x*.8+30,u*1.4)+1.4)*1.5+R()*.8),f=mk[Math.max(0,Math.min(3,n))],k=.95+R()*.09;B.tri(p,r,s,tmp.copy(f).multiplyScalar(k));B.tri(p,s,t,tmp.copy(f).multiplyScalar(k*.98))}
  const m=new Mesh(B.ferdig(),matt);m.receiveShadow=true;m.userData.egen=1;G.add(m);
  this.pynt(G,x0,R,fl);
  // Skilt for etapper og rekord
  for(let n=1;etappe(n)<x0+CHUNK;n++)if(etappe(n)>=x0)this.settSkilt(G,etappe(n),`Etappe ${n}`,etappe(n)+' m');
  if(this.rekord>30&&this.rekord>=x0&&this.rekord<x0+CHUNK)this.settSkilt(G,this.rekord,'Rekord',Math.floor(this.rekord)+' m',1);
  this.sc.add(G);this.chunk.set(i,G)}
 settSkilt(G,x,a,b,rek){const key=a+b;let t=this.skilt.get(key);if(!t){const c=document.createElement('canvas');c.width=320;c.height=176;const g=c.getContext('2d');g.fillStyle=rek?'#d3222f':'#ffcf1a';g.beginPath();g.roundRect(4,4,312,168,22);g.fill();g.strokeStyle=rek?'#fff':'#14161a';g.lineWidth=7;g.beginPath();g.roundRect(14,14,292,148,14);g.stroke();g.fillStyle=rek?'#fff':'#14161a';g.textAlign='center';g.font='800 54px Overpass,sans-serif';g.fillText(a,160,80);g.font='700 46px Overpass,sans-serif';g.fillText(b,160,136);t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=4;if(this.skilt.size>40)this.skilt.clear();this.skilt.set(key,t)}
  const y=this.T.h(x),b2=new Bygg();for(const d of[-.8,.8])b2.form(F.ror,x+d,y+1.1,-2.5,.1,3.4,.1,'#8b9399');b2.form(F.boks,x,y+2.6,-2.47,2.36,1.32,.05,'#8b9399');const s=new Mesh(b2.ferdig(),matt);s.castShadow=true;s.userData.egen=1;const p=new Mesh(new PlaneGeometry(2.4,1.32),new MeshBasicMaterial({map:t,transparent:true}));p.position.set(x,y+2.6,-2.42);p.userData.egen=1;G.add(s,p)}
 pynt(G,x0,R,fl){
  const id=this.tur.b.id,B=new Bygg(),X=()=>x0+R()*CHUNK,Zz=(a,b)=>-(a+R()**1.4*(b-a)),v=(a,b)=>a+R()*(b-a),y=(x,z)=>fl(x,z);
  const stein=(n,f,a,b,s0,s1)=>{for(let i=0;i<n;i++){const x=X(),z=Zz(a,b),s=v(s0,s1);B.form(F.stein,x,y(x,z)+s*.12,z,s*v(.8,1.5),s*v(.6,1),s,f[R()*f.length|0],R()*3,R()*3,R())}};
  const start=x0<=0&&x0+CHUNK>0;
  if(id==='lista'){
   stein(9,['#a9a69a','#8f8d84','#bcb7a6'],3.6,40,.4,1.5);
   for(let i=0;i<46;i++){const x=X(),z=R()<.3?v(2.2,3.2):Zz(2.4,16),s=v(.25,.6);for(let k=0;k<3;k++)B.form(F.kjegle,x+v(-.14,.14),y(x,z)+s*.45,z+v(-.1,.1),.09,s*v(.8,1.3),.09,k?'#d8c878':'#b7b254',v(-.35,.35))}
   if(R()<.65)for(let x=x0;x<x0+CHUNK;x+=.8){const z=-7.5+Math.sin(x*.05)*1.2;B.form(F.stein,x,y(x,z)+.25,z,1.0,v(.6,.9),.7,R()<.5?'#9c9a90':'#b3afa2',R()*3,R()*3)}
   for(let i=0;i<3;i++)if(R()<.55){const x=X(),z=-v(26,56),r=R()<.5,w=v(3.4,4.6),h=y(x,z);B.form(F.boks,x,h+1.1,z,w,2.6,3,r?'#b33a2c':'#f7f3e6').form(F.boks,x-w*.0,h+2.85,z+.8,w+.4,.14,2.2,'#4a4a50',0,0,.75).form(F.boks,x,h+2.85,z-.8,w+.4,.14,2.2,'#4a4a50',0,0,-.75).form(F.boks,x+w*.2,h+1.2,z+1.52,.6,.7,.06,r?'#fff':'#5b7f95').form(F.boks,x-w*.2,h+1.0,z+1.52,.7,1.5,.06,r?'#fff':'#2f6a55')}
   for(let i=0;i<2;i++)if(R()<.6){const x=X(),z=-v(52,76),h=y(x,z);B.form(F.kon,x,h+8,z,.9,17,.9,'#f4f6f6').form(F.boks,x,h+16.6,z+.2,.7,.7,1.6,'#e4e9ea');const r=new Mesh(this.rotorG,matt);r.position.set(x,h+16.6,z+1.2);r.rotation.z=R()*6;r.userData.snurr=v(.8,1.3);G.add(r)}
   if(start||R()<.09){const x=start?34:X(),z=-50,h=y(x,z);B.form(F.kon,x,h+6,z,3.6,13,3.6,'#fffdf5').form(F.kon,x,h+6.6,z,3.15,2.6,3.15,'#d3222f').form(F.ror,x,h+12.9,z,3.4,.3,3.4,'#33373c').form(F.ror,x,h+13.9,z,1.7,1.8,1.7,'#ffe58a').form(F.kjegle,x,h+15.5,z,2.5,1.5,2.5,'#d3222f')}
  }else if(id==='heia'){
   const gran=(x,z,s)=>{const h=y(x,z),f=['#2f5a4a','#386650','#274b43'][R()*3|0];B.form(F.ror,x,h+.3*s,z,.22*s,1*s,.22*s,'#5b4034');for(let k=0;k<4;k++)B.form(F.kjegle,x,h+(1.1+k*.85)*s,z,(2.1-k*.45)*s,1.35*s,(2.1-k*.45)*s,f,0,R()*3)};
   const bjork=(x,z,s)=>{const h=y(x,z),l=v(-.12,.12);B.form(F.ror,x,h+1.2*s,z,.15*s,2.7*s,.15*s,'#f1ece2',l);const f=['#f0a63a','#e5862b','#f3c04e'];for(let k=0;k<3;k++)B.form(F.stein,x+v(-.18,.18)*s-l*2.2*s,h+(2.3+k*.5)*s,z+v(-.3,.3)*s,v(1.1,1.6)*s,v(1,1.4)*s,1.3*s,f[k],R()*3,R()*3)};
   for(let i=0;i<30;i++){const x=X(),z=Zz(6,70);R()<.62?gran(x,z,v(.8,1.7)):bjork(x,z,v(.8,1.3))}
   stein(12,['#857b80','#6f676e','#9a8f90'],3,30,.4,1.8);
   for(let i=0;i<60;i++){const x=X(),z=R()<.3?v(2.2,3.2):Zz(2.5,18),s=v(.2,.5);B.form(F.stein,x,y(x,z)+s*.2,z,s*1.5,s*.8,s*1.2,['#b0567f','#93466f','#c9743c','#d9a14a'][R()*4|0],R()*3,R()*3)}
  }else if(id==='vidda'){
   stein(10,['#5d6b8c','#73819f','#4c5976'],3.4,40,.5,2);
   for(let x=Math.ceil(x0/9)*9;x<x0+CHUNK;x+=9)B.form(F.ror,x,y(x,-2.6)+.75,-2.6,.07,1.9,.07,'#c43a2e',.04).form(F.ror,x-.03,y(x,-2.6)+1.45,-2.6,.085,.22,.085,'#ffe58a',.04);
   for(let i=0;i<14;i++){const x=X(),z=Zz(5,50),s=v(.6,1.1),h=y(x,z);B.form(F.ror,x,h+.6*s,z,.09,1.5*s,.09,'#4b4c5e',v(-.25,.25));for(let k=0;k<4;k++)B.form(F.kjegle,x+v(-.4,.4)*s,h+(1.1+k*.18)*s,z,.05,v(.7,1.1)*s,.05,'#5a5b70',v(-1,1))}
   for(let i=0;i<16;i++){const x=X(),z=Zz(3.4,60),s=v(1,3.4);B.form(F.kule,x,y(x,z)-s*.1,z,s*1.8,s*.5,s,'#f2f6fe',0,R()*3)}
   if(start||R()<.35){const x=start?20:X(),z=-v(15,34),h=y(x,z);B.form(F.boks,x,h+.9,z,3.4,2.2,2.8,'#5a3324').form(F.boks,x,h+2.4,z+.75,3.9,.3,2.1,'#f5f8ff',0,0,.7).form(F.boks,x,h+2.4,z-.75,3.9,.3,2.1,'#e3ebfa',0,0,-.7).form(F.boks,x+1,h+2.9,z,.4,1,.4,'#3f4a63');const b=new Bygg();b.form(F.boks,x-.8,h+1.1,z+1.42,.7,.7,.06,'#ffc861').form(F.boks,x+.7,h+1.1,z+1.42,.7,.7,.06,'#ffc861');G.add(new Mesh(b.ferdig(),lys))}
   if(R()<.5){const x=X(),z=-v(5,10),h=y(x,z);for(let k=0;k<5;k++)B.form(F.stein,x+v(-.08,.08),h+.2+k*.32,z,1.3-k*.22,.42,1.2-k*.2,'#5d6b8c',0,R()*3)}
  }else if(id==='saturn'){
   // Skytopper og isbiter fra ringene
   for(let i=0;i<34;i++){const x=X(),z=R()<.2?v(2.6,3.2):Zz(4,66),s=z>0?v(.2,.42):v(.7,z<-20?5.5:2),h=y(x,z);for(let k=0;k<3;k++)B.form(F.kule,x+v(-.9,.9)*s,h+s*.12+k*.08*s,z+v(-.4,.4)*s,s*v(1.1,1.8),s*v(.5,.85),s,['#fff2d2','#f1d5a1','#e6bd80','#fffaf0'][R()*4|0],0,R()*3)}
   for(let i=0;i<9;i++){const x=X(),z=-v(9,60),s=v(.6,2.6),h=y(x,z)+v(3,13);B.form(F.stein,x,h,z,s*1.3,s,s*1.1,['#cfe3ea','#a9c4d2','#eef7fa'][R()*3|0],R()*3,R()*3,R())}
   if(start||R()<.4){const x=start?26:X(),z=-v(26,50),h=y(x,z);for(let k=0;k<7;k++)B.form(F.kule,x+Math.sin(k*1.1)*1.3,h+k*2.3,z,(2+k*.95),2.5,(2+k*.95),k%2?'#dba868':'#f0cf98',0,k)}
  }else if(id==='sola'){
   for(let i=0;i<40;i++){const x=X(),z=R()<.2?v(2.3,3.2):Zz(3,60),s=v(.4,z<-15?3.4:1.3);B.form(F.stein,x,y(x,z)+s*.08,z,s*1.7,s*.55,s*1.3,['#ffdf5e','#ff8a14','#e2510c','#8a2210'][R()*4|0],R()*.4,R()*3)}
   for(let i=0;i<4;i++){const x=X(),z=-v(10,60),r=v(2,5);B.form(F.ror,x,y(x,z)+.15,z,r*2.3,.5,r*1.7,'#a62c0a').form(F.ror,x,y(x,z)+.24,z,r*1.4,.5,r*1.05,'#3d0c08')}
   const b=new Bygg();for(let i=0;i<16;i++){const x=X(),z=-v(5,64),s=v(.7,z<-25?4.4:1.8),h=y(x,z);b.form(F.kjegle,x,h+s*.9,z,s*.8,s*2.2,s*.8,'#ff7a12',v(-.2,.2),R()*3).form(F.kjegle,x+s*.12,h+s*.6,z+s*.18,s*.45,s*1.4,s*.45,'#ffe25c',v(-.2,.2))}const m=new Mesh(b.ferdig(),lys);m.userData.egen=1;G.add(m)
  }else{
   stein(26,['#8d8b96','#a5a3ab','#6d6b77'],2.6,60,.3,2.2);
   for(let i=0;i<5;i++){const x=X(),z=-v(9,62),r=v(1.4,4.5);for(let k=0;k<13;k++){const a=k/13*6.283,p=x+Math.cos(a)*r,q=z+Math.sin(a)*r*.8;B.form(F.stein,p,y(p,q)+.05,q,r*.62,r*.26,r*.5,'#a9a7ae',0,-a)}B.form(F.ror,x,y(x,z)+.1,z,r*1.7,.5,r*1.36,'#5c5a66')}
   if(start||R()<.13){const x=start?17:X(),z=-v(9,14),h=y(x,z);B.form(F.ror,x,h+1.5,z,2.4,.9,2.4,'#e0b13a').form(F.kule,x,h+2.4,z,2,1.5,2,'#d9dde2').form(F.boks,x+.3,h+2.5,z+.95,.6,.5,.1,'#1d2730');for(let k=0;k<4;k++){const a=k*1.57+.78;B.form(F.ror,x+Math.cos(a)*1.4,h+.6,z+Math.sin(a)*1.4,.12,1.7,.12,'#c8d0d4',Math.cos(a)*.5,0,-Math.sin(a)*.5).form(F.ror,x+Math.cos(a)*1.8,h-.05,z+Math.sin(a)*1.8,.7,.12,.7,'#c8d0d4')}}
   if(start||R()<.2){const x=start?7:X(),z=-4.2,h=y(x,z);B.form(F.ror,x,h+1.2,z,.07,2.8,.07,'#e8ecee').form(F.boks,x+.75,h+2.1,z,1.4,.9,.04,'#d3222f').form(F.boks,x+.55,h+2.1,z,.24,.9,.05,'#fff').form(F.boks,x+.75,h+2.1,z,1.4,.24,.05,'#fff').form(F.boks,x+.55,h+2.1,z,.12,.9,.06,'#27408b').form(F.boks,x+.75,h+2.1,z,1.4,.12,.06,'#27408b')}
  }
  // Stokker over stien i Heia
  if(id==='heia')for(const s of this.T.S)if(s.t==='t'&&s.x>=x0&&s.x<x0+CHUNK)for(const q of[.35,s.L-.35]){const h=this.T.h(s.x+q);B.form(F.ror,s.x+q,h-.04,0,.42,3.9,.42,'#7a5238',0,0,Math.PI/2).form(F.ror,s.x+q,h-.04,0,.3,3.96,.3,'#e0b483',0,0,Math.PI/2)}
  const m=new Mesh(B.ferdig(),matt);m.castShadow=m.receiveShadow=true;m.userData.egen=1;G.add(m)}
 puff(x,y,z,vx,vy,s,l,f,g=0){const p=this.st[this.ns=(this.ns+1)%150];Object.assign(p,{x,y,z,vx,vy,vz:(Math.random()-.5)*1.4,s,l,l0:l,g});this.stov.setColorAt(this.ns,C.set(f));this.stov.instanceColor.needsUpdate=true}
 hendelse(e){const p=this.tur.c.getPosition(),r=Math.random;
  if(e.t==='mynt')for(let i=0;i<5;i++)this.puff(e.o.x,e.o.y,0,(r()-.5)*4+3,r()*4,.12,.45,'#ffe27a',6);
  if(e.t==='kanne')for(let i=0;i<9;i++)this.puff(e.o.x,e.o.y,0,(r()-.5)*6+3,r()*5,.16,.6,i%2?'#d3222f':'#fff1d2',7);
  if(e.t==='smell'){const n=Math.min(12,e.v*1.6|0);this.rist=Math.min(.5,this.rist+e.v*.018);for(let i=0;i<n;i++)this.puff(p.x+(r()-.5)*2.6,this.T.h(p.x)+.1,(r()-.5)*1.6,(r()-.5)*5,r()*2.4,.34,.7,this.P.vei[0],2)}
  if(e.t==='krasj'){this.rist=.7;for(let i=0;i<26;i++)this.puff(p.x+(r()-.5)*2,p.y,(r()-.5)*1.5,(r()-.5)*9,r()*7,.1+r()*.22,1.1,['#13a89a','#fff1d2','#20242a','#ffcf1a'][i%4],9)}
  if(['salto','perfekt','hjul','super','mega'].includes(e.t))for(let i=0;i<(e.t==='mega'?60:e.t==='super'?40:16);i++)this.puff(p.x,p.y+1,0,(r()-.5)*8+3,3+r()*5,.13,1,['#ffcf1a','#13a89a','#fff','#d3222f'][i%4],9)}
 // modus: 'kjor' eller 'garasje'. fri = [cx,cy] midten av den ledige delen av skjermen
 tegn(dt,a,modus,inn,fri){
  const T=this.T,t=this.tur,k=this.k,pos=t.pos(a),[cx,cy,ca]=pos[0],v=t.c.getLinearVelocity(),P=this.P;this.fase+=dt;
  const aks=((v.x-(this.vx??v.x))/Math.max(dt,.004));this.vx=v.x;this.nikk=(this.nikk||0)+((Math.max(-.6,Math.min(.6,aks*.03))+(t.krasj?.5*Math.sin(this.fase*30)*Math.max(0,1-t.krasj):0))-(this.nikk||0))*Math.min(1,dt*9);
  this.bil.sett(pos,this.nikk);
  // Kamera
  const asp=this.w/this.h,tan=Math.tan(k.fov*Math.PI/360);let d,lx,ly,ox,oy;
  if(modus==='garasje'){const s=Math.sin(this.fase*.22)*.5;d=asp<1?9.5/(2*tan*asp)*.72:13.5;lx=cx;ly=cy+.1;ox=Math.sin(.55+s*.5)*d*.72;oy=d*.2;d*=.94;if(fri)k.setViewOffset(this.w,this.h,this.w/2-fri[0],this.h/2-fri[1],this.w,this.h)}
  else{k.clearViewOffset();const f=Math.min(1,Math.max(0,Math.hypot(v.x,v.y)-5)/17),hoyde=Math.min(1,Math.max(0,cy-T.h(cx)-1.5)/7);this.zoom=(this.zoom??0)+((f*.32+hoyde*.38)-(this.zoom??0))*Math.min(1,dt*1.6);d=(asp<1?Math.max(17,11.5/(2*tan*asp)):15)*(1+this.zoom);const bredde=2*tan*d*asp;lx=cx+bredde*.2;ly=cy*.75+T.h(cx+4)*.25+(asp<1?d*.06:d*.085);ox=-d*.2;oy=d*.17}
  const m=this.ny||modus==='garasje'?1:Math.min(1,dt*7),mx=this.ny||modus==='garasje'?1:Math.min(1,dt*14);if(this.ny){this.se.set(lx,ly,0);this.kd=d}this.ny=false;this.se.x+=(lx-this.se.x)*mx;this.se.y+=(ly-this.se.y)*m;this.kd=d;
  this.rist=this.rolig?0:Math.max(0,this.rist-dt*1.4);const ri=this.rist*this.rist*1.6,q=this.fase*47;
  k.position.set(this.se.x+ox+Math.sin(q)*ri,this.se.y+oy+Math.cos(q*1.3)*ri,d);k.lookAt(this.se.x+(modus==='garasje'?0:ox*.0),this.se.y,0);
  this.sc.fog.near=d+38;this.sc.fog.far=d+165;
  // Verden rundt
  this.himmel.position.copy(k.position);this.himmel.material.uniforms.t.value=this.fase;this.yb+=(cy-this.yb)*Math.min(1,dt*.5);
  for(const o of this.bak.children){if(o.userData.per)o.position.x=Math.round(k.position.x/o.userData.per)*o.userData.per;else o.position.x=k.position.x}this.bak.position.y=this.yb-4;
  if(this.jorda)this.jorda.rotation.y+=dt*.02;
  const lp=P.lysPos;this.sol.position.set(cx+4+lp[0],cy+lp[1],lp[2]);this.sol.target.position.set(cx+4,cy,0);
  const c0=Math.floor((cx-62)/CHUNK),c1=Math.floor((cx+135)/CHUNK);for(let i=c0;i<=c1;i++)if(!this.chunk.has(i)){this.lagChunk(i);break}
  for(const [i,G] of this.chunk){if(i<c0-1||i>c1+2){this.sc.remove(G);G.traverse(o=>{if(o.userData.egen)o.geometry.dispose()});this.chunk.delete(i)}else for(const o of G.children)if(o.userData.snurr)o.rotation.z-=dt*o.userData.snurr}
  if(this.sno){const A=this.sno.geometry.attributes.position,bx=this.se.x-35,by=this.se.y-14;for(let i=0;i<A.count;i++){const N=P.fnugg,fx=N.vind?(this.tur.vind||0)*2.6*(1+i%5*.12):N.vx*(1+i%5*.15),fy=N.vind?Math.sin(i+this.fase)*.4:N.vy*(1+i%7*.12);let x=A.getX(i)+dt*fx,y=A.getY(i)+dt*fy;x=bx+(((x-bx)%70)+70)%70;y=by+(((y-by)%34)+34)%34;A.setXY(i,x,y)}A.needsUpdate=true}
  // Mynter og kanner
  const n={5:0,10:0,20:0};if(modus!=='garasje')for(const o of T.mynter)if(!o.tatt&&o.x>cx-26&&o.x<cx+75&&n[o.v]<60){O.position.set(o.x,o.y+Math.sin(this.fase*2.4+o.x*.6)*.07,0);O.rotation.set(0,this.fase*2.2+o.x*.35,0);O.scale.setScalar(1);O.updateMatrix();this.mynt[o.v].setMatrixAt(n[o.v]++,O.matrix)}
  for(const w of[5,10,20]){this.mynt[w].count=n[w];this.mynt[w].instanceMatrix.needsUpdate=true}
  const syn=modus==='garasje'?[]:T.kanner.filter(o=>!o.tatt&&o.x>cx-26&&o.x<cx+90);this.kanner.forEach((m,i)=>{const o=syn[i];m.visible=!!o;if(o){m.position.set(o.x,o.y+.1+Math.sin(this.fase*2.6)*.1,0);m.rotation.set(0,Math.sin(this.fase*1.4)*.5,.08)}});
  // Støv fra hjulene
  if(modus!=='garasje'&&dt>0){const sp=Math.abs(v.x);for(const [i,h] of[[1,t.hb],[2,t.hf]]){const sl=Math.abs(h.getAngularVelocity()*HJUL_R+v.x);if(h.k>0&&(inn.gass||inn.brems||sp>9)&&Math.random()<dt*(sl*5+sp*.7))this.puff(pos[i][0]-.2,pos[i][1]-HJUL_R+.06,(Math.random()<.5?-.7:.7),-Math.random()*2-sl*.12*Math.sign(v.x||1),Math.random()*1.7,.17+Math.random()*.17,.55,P.vei[Math.random()*2|0],1.5)}
   if(t.turboT>0)for(let i=0;i<2;i++)this.puff(cx-1.9*Math.cos(ca),cy-1.9*Math.sin(ca)-.1,(Math.random()-.5)*.9,v.x*.4-5,Math.random()*1.5,.2+Math.random()*.16,.35,['#ffcf1a','#ff7a2e','#fff1d2'][Math.random()*3|0],-2);
   if(inn.gass&&!t.krasj&&t.bensin>0&&Math.random()<dt*13)this.puff(cx-1.9*Math.cos(ca),cy-1.9*Math.sin(ca)-.2,.4,v.x*.6-1.5,.7,.13,.5,'#6d7278',-1)}
  for(let i=0;i<150;i++){const p=this.st[i];if(p.l>0){p.l-=dt;p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;const h=T.h(p.x)+.04;if(p.y<h){p.y=h;p.vy*=-.3;p.vx*=.6}const s=p.s*2*Math.min(1,p.l/p.l0*1.6);O.position.set(p.x,p.y,p.z);O.scale.setScalar(Math.max(.001,s));O.rotation.set(p.l*4,p.l*3,i)}else{O.position.set(0,-999,0);O.scale.setScalar(.001)}O.updateMatrix();this.stov.setMatrixAt(i,O.matrix)}this.stov.instanceMatrix.needsUpdate=true;
  this.r.render(this.sc,k)}
 // Skru ned oppløsning og skygger på trege enheter
 maal(ms){if(ms>100)return;this.ms+=(ms-this.ms)*.04;if(++this.nMs>110){if(this.ms>23&&(this.pr>1||this.sol.castShadow)){if(this.pr>1){this.pr=Math.max(1,this.pr-.4);this.r.setPixelRatio(this.pr);this.r.setSize(this.w,this.h,false)}else{this.sol.castShadow=false;this.skygge=false}this.ms=16}this.nMs=0}}
}
