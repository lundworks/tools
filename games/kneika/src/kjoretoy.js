// Kneika: modellene av kjøretøyene. Nye modeller bygges med høyde over bakken, Rusken bruker sine egne mål.
import {Group,Mesh,Shape,Path,ExtrudeGeometry,PlaneGeometry,CylinderGeometry,TorusGeometry,Matrix4} from 'three';
import {HJUL_R,HJUL_X,HJUL_Y,KJORETOY} from './sim.js';
import {F,Bygg,matt,lys,glass} from './former.js';
const LAKK='#13a89a',KREM='#fff1d2',MORK='#1d2730',KROM='#c8d0d4',GUMMI='#20242a',HUD='#f1b98e';
const I0=new Matrix4();
const ut=(sh,d,b=.045,z=0)=>{const e=new ExtrudeGeometry(sh,{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:1,curveSegments:7});e.translate(0,0,-d/2+z);return e};
const form=p=>{const s=new Shape();p.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return s};
// Stang mellom to punkter
const lem=(b,x1,y1,x2,y2,z,t,f,tz=t)=>b.form(F.boks,(x1+x2)/2,(y1+y2)/2,z,Math.hypot(x2-x1,y2-y1)+t*.6,t,tz,f,Math.atan2(y2-y1,x2-x1));
const nett=(b,m=matt)=>{const x=new Mesh(b.ferdig(),m);x.castShadow=m===matt;return x};

function hjul(R,bred,{stil='bil',nav=KREM,senter='#d3222f',knott=0}={}){
 const b=new Bygg(),ror=(r,l,f,n=18)=>{const e=new CylinderGeometry(r,r,1,n);e.rotateX(Math.PI/2);b.form(e,0,0,0,1,1,l,f)};
 if(stil==='eiker'){const t=new TorusGeometry(R-.055,.06,6,20);b.form(t,0,0,0,1,1,bred/.12,GUMMI);const k=new TorusGeometry(R-.12,.025,5,20);b.form(k,0,0,0,1,1,1.4,nav);for(let i=0;i<7;i++){const a=i/7*Math.PI*2;lem(b,0,0,Math.cos(a)*(R-.12),Math.sin(a)*(R-.12),0,.022,nav)}ror(.07,bred*1.1,senter,8)}
 else{ror(R,bred,GUMMI,20);ror(R*.6,bred+.03,nav,12);ror(R*.22,bred+.08,senter,8);for(let i=0;i<5;i++){const a=i/5*Math.PI*2;b.form(F.boks,Math.cos(a)*R*.41,Math.sin(a)*R*.41,0,R*.12,R*.2,bred+.05,GUMMI,a)}}
 for(let i=0;i<knott;i++){const a=i/knott*Math.PI*2;b.form(F.boks,Math.cos(a)*(R-.02),Math.sin(a)*(R-.02),0,.08+R*.06,.07+R*.09,bred*1.04,'#2d3238',a)}
 return b.ferdig()}

// Fører: kropp med armer og bein, og et hode som nikker. p er punkter med høyde over bakken.
function forer(kropp,p,{jakke='#c8372d',bukse='#2b3a55',hjelm=null,z=.0}={}){
 const b=new Bygg();lem(b,...p.hofte,...p.skulder,z,.25,jakke,.36);
 for(const s of[-1,1]){const zz=z+s*.15;lem(b,...p.skulder,...(p.albue||[(p.skulder[0]+p.hand[0])/2,(p.skulder[1]+p.hand[1])/2-.08]),z+s*.2,.1,jakke);lem(b,...(p.albue||[(p.skulder[0]+p.hand[0])/2,(p.skulder[1]+p.hand[1])/2-.08]),...p.hand,z+s*.22,.085,jakke);
  lem(b,...p.hofte,...p.kne,zz,.14,bukse);lem(b,...p.kne,...p.fot,zz,.11,bukse);b.form(F.boks,p.fot[0]+.05,p.fot[1]-.02,zz,.22,.09,.1,MORK)}
 kropp.add(nett(b));
 const h=new Bygg();
 if(hjelm)h.form(F.kule,0,0,0,.32,.32,.31,hjelm).form(F.boks,.1,-.01,0,.13,.1,.25,'#14202b').form(F.boks,.13,-.1,0,.12,.07,.2,hjelm).form(F.boks,-.02,.155,0,.24,.03,.07,'#fff').form(F.kule,-.03,.2,0,.09,.09,.09,'#fff');
 else h.form(F.kule,0,0,0,.27,.28,.27,HUD).form(F.boks,.14,-.01,0,.05,.05,.05,'#e39f73').form(F.kule,0,.08,0,.3,.22,.3,'#27408b').form(F.boks,0,.045,0,.31,.06,.31,'#fff').form(F.kule,-.02,.2,0,.1,.1,.1,'#fff').form(F.boks,.13,.02,.07,.02,.04,.03,MORK).form(F.boks,.13,.02,-.07,.02,.04,.03,MORK);
 const m=nett(h);m.position.set(p.hode[0],p.hode[1],z);kropp.add(m);return{m,x:p.hode[0]}}

// Felles ramme rundt modellen: karosseri, hjul, stenger mellom dem (gafler og støtdempere) og bevegelse
function ramme(K,lag){
 const g=new Group(),kropp=new Group(),inne=new Group(),hj=[],st=[];g.add(kropp);kropp.add(inne);inne.position.y=-K.H;
 const v={kropp:inne,rot:g,hjulsett(i,geo,zs){const G=new Group();for(const z of zs){const m=new Mesh(geo,matt);m.position.z=z;m.castShadow=true;G.add(m)}g.add(G);hj[i]=G},
  // stang fra et punkt på karosseriet til hjulnavet i
  stang(i,x,y,zs,t,f){for(const z of zs){const b=new Bygg();b.form(F.boks,.5,0,0,1,t,t,f);const m=nett(b);g.add(m);st.push({m,i,x,y:y-K.H,z})}},
  ski:null,hode:null};
 lag(v);
 g.utstyr=()=>{};
 g.sett=([c,b,f],nikk=0)=>{kropp.position.set(c[0],c[1],0);kropp.rotation.z=c[2];const co=Math.cos(c[2]),si=Math.sin(c[2]);
  [b,f].forEach((h,i)=>{if(hj[i]){hj[i].position.set(h[0],h[1],0);hj[i].rotation.z=h[2]}});
  for(const s of st){const h=s.i?f:b,x=c[0]+s.x*co-s.y*si,y=c[1]+s.x*si+s.y*co,dx=h[0]-x,dy=h[1]-y;s.m.position.set(x,y,s.z);s.m.rotation.z=Math.atan2(dy,dx);s.m.scale.x=Math.hypot(dx,dy)}
  if(v.ski){v.ski.position.set(f[0],f[1]-K.R[1],0);v.ski.rotation.z=c[2]}
  if(v.hode){v.hode.m.rotation.z=nikk;v.hode.m.position.x=v.hode.x-nikk*.12}};
 return g}

const MODELL={
 spark:K=>ramme(K,v=>{const b=new Bygg();b.form(F.boks,-.03,.24,0,.86,.05,.17,'#ff3d7f').form(F.boks,-.03,.27,0,.8,.02,.15,MORK).form(F.boks,-.48,.33,0,.2,.03,.12,KROM,-.5);
  lem(b,.4,.26,.3,1.06,0,.06,KROM);b.form(F.boks,.3,1.07,0,.06,.06,.6,MORK).form(F.boks,.3,1.07,.26,.08,.08,.14,'#ff3d7f').form(F.boks,.3,1.07,-.26,.08,.08,.14,'#ff3d7f');v.kropp.add(nett(b));
  v.hode=forer(v.kropp,{fot:[-.05,.31],kne:[.1,.6],hofte:[-.14,.88],skulder:[-.02,1.36],hand:[.27,1.08],hode:[.04,1.62]},{jakke:'#ffb52b',bukse:'#3d4f7a'});
  for(const i of[0,1])v.hjulsett(i,hjul(K.R[i],.09,{nav:'#7fe3d6',senter:MORK}),[0]);v.stang(1,.42,.38,[-.07,.07],.03,KROM)}),
 cross:K=>ramme(K,v=>{const O='#ff6a13',b=new Bygg();
  b.geo(ut(form([[-.12,1.02],[.05,1.16],[.42,1.14],[.52,.92],[.3,.78],[.02,.82]]),.2),I0,O);b.form(F.boks,-.38,1.06,0,.66,.09,.19,MORK,.07);
  lem(b,-.55,1.08,-1.08,1.2,0,.05,O,.18);lem(b,.56,1.0,1.12,1.02,0,.045,O,.17);b.form(F.boks,.02,.62,0,.36,.34,.24,'#8b949b').form(F.boks,.06,.82,0,.2,.16,.2,'#6b737a');
  lem(b,-.12,.5,.36,1.0,.0,.07,'#e9edf0');lem(b,-.12,.5,.3,.46,0,.07,'#e9edf0');lem(b,.05,.66,-.35,.84,.15,.07,KROM);lem(b,-.35,.84,-.86,.94,.15,.1,KROM);
  b.form(F.boks,.6,1.16,0,.05,.26,.24,'#fff').form(F.boks,.5,1.32,0,.05,.05,.74,MORK).form(F.boks,-.46,.92,.13,.36,.2,.02,'#fff').form(F.boks,-.46,.92,-.13,.36,.2,.02,'#fff');v.kropp.add(nett(b));
  v.hode=forer(v.kropp,{fot:[-.05,.5],kne:[.24,.88],hofte:[-.32,1.2],skulder:[-.08,1.68],albue:[.22,1.52],hand:[.48,1.34],hode:[.05,1.92]},{jakke:'#2457c5',bukse:'#f2f4f7',hjelm:O});
  for(const i of[0,1])v.hjulsett(i,hjul(K.R[i],.13,{stil:'eiker',nav:'#e9edf0',senter:O,knott:18}),[0]);v.stang(1,.54,1.2,[-.1,.1],.06,'#d9b13a');v.stang(0,-.08,.56,[-.1,.1],.07,KROM)}),
 racing:K=>ramme(K,v=>{const R='#e0202c',b=new Bygg();
  b.geo(ut(form([[-.18,.36],[.3,.34],[.62,.66],[.74,.86],[.5,1.12],[.3,1.02],[-.02,1.0],[-.3,.86],[-.2,.6]]),.26,.05),I0,R);b.geo(ut(form([[-.3,.84],[-.06,.98],[-.42,1.0],[-.98,1.16],[-.9,1.04],[-.5,.84]]),.18,.03),I0,'#fff');
  b.form(F.boks,-.5,1.02,0,.34,.05,.2,MORK,-.1).form(F.boks,.16,.62,.19,.4,.09,.03,'#fff',.35).form(F.boks,.16,.62,-.19,.4,.09,.03,'#fff',.35).form(F.boks,.42,1.0,0,.05,.05,.5,MORK);lem(b,-.1,.34,-.75,.5,.14,.12,'#3a4149');v.kropp.add(nett(b));
  const s=new Mesh(new PlaneGeometry(.36,.3),glass);s.position.set(.5,1.2,0);s.rotation.set(0,Math.PI/2,0);s.rotateX(-1);v.kropp.add(s);const L=new Bygg();L.form(F.boks,.74,.84,.08,.05,.07,.1,'#fff6c9').form(F.boks,.74,.84,-.08,.05,.07,.1,'#fff6c9').form(F.boks,-.99,1.1,0,.04,.05,.12,'#ff3b30');v.kropp.add(nett(L,lys));
  v.hode=forer(v.kropp,{fot:[-.36,.46],kne:[.02,.78],hofte:[-.42,1.12],skulder:[.1,1.32],albue:[.24,1.06],hand:[.42,1.0],hode:[.34,1.46]},{jakke:'#23272d',bukse:'#23272d',hjelm:'#ffcf1a'});
  for(const i of[0,1])v.hjulsett(i,hjul(K.R[i],i?.14:.19,{stil:'eiker',nav:'#ffcf1a',senter:MORK}),[0]);v.stang(1,.52,.98,[-.11,.11],.055,'#d9b13a');v.stang(0,-.12,.48,[-.12,.12],.07,'#8b949b')}),
 traktor:K=>ramme(K,v=>{const L='#e8a317',b=new Bygg();
  b.geo(ut(form([[-.1,.86],[1.42,.86],[1.46,1.38],[1.3,1.5],[-.1,1.56]]),.5),I0,L);b.form(F.boks,1.5,1.14,0,.05,.42,.42,MORK).form(F.boks,.65,.8,0,1.9,.16,.4,'#3a4149').form(F.boks,-.6,.86,0,.8,.5,.46,'#3a4149');
  for(const z of[-.28,.28])for(let i=0;i<4;i++)b.form(F.boks,.5+i*.2,1.2,z,.08,.22,.03,MORK);
  b.form(F.ror,.62,1.86,.12,.09,.75,.09,MORK).form(F.ror,.62,2.24,.12,.13,.06,.13,MORK,.4);
  for(const z of[-.62,.62]){b.form(F.boks,-.78,1.72,z,1.1,.07,.42,L).form(F.boks,-.25,1.55,z,.07,.36,.42,L,.5).form(F.boks,-1.32,1.58,z,.07,.32,.42,L,-.5)}
  b.form(F.boks,-.62,1.22,0,.42,.1,.44,MORK).form(F.boks,-.84,1.44,0,.08,.42,.44,MORK,.12);lem(b,-.1,1.4,-.24,1.62,0,.05,MORK);b.form(F.ror,-.26,1.64,0,.4,.04,.4,MORK,.5);
  for(const z of[-.5,.5]){lem(b,-1.0,1.3,-.92,2.42,z,.07,MORK);lem(b,-.12,1.5,-.2,2.42,z,.06,MORK)}b.form(F.boks,-.55,2.45,0,1.0,.08,1.16,KREM);v.kropp.add(nett(b));
  const Y=new Bygg();for(const z of[-.16,.16])Y.form(F.kule,1.5,1.36,z,.08,.15,.15,'#fff6c9');v.kropp.add(nett(Y,lys));
  v.hode=forer(v.kropp,{fot:[-.05,1.02],kne:[-.18,1.34],hofte:[-.6,1.38],skulder:[-.58,1.8],hand:[-.28,1.68],hode:[-.55,2.08]},{jakke:'#c8372d',bukse:'#3b5b8c'});
  v.hjulsett(0,hjul(K.R[0],.4,{nav:'#d3222f',senter:KREM,knott:16}),[-.62,.62]);v.hjulsett(1,hjul(K.R[1],.22,{nav:'#d3222f',senter:KREM,knott:12}),[-.52,.52]);v.stang(1,.95,.84,[-.3,.3],.1,'#3a4149')}),
 scooter:K=>ramme(K,v=>{const L='#7a3ff2',b=new Bygg();
  b.geo(ut(form([[-1.05,.62],[.7,.56],[1.26,.62],[1.3,.76],[.86,1.02],[.4,1.1],[.1,.92],[-.95,.94],[-1.1,.8]]),.46,.05),I0,L);b.form(F.boks,-.5,1.0,0,.95,.14,.3,MORK,.03).form(F.boks,.2,.78,.27,.9,.07,.02,'#ffcf1a',.1).form(F.boks,.2,.78,-.27,.9,.07,.02,'#ffcf1a',.1);
  lem(b,.4,1.05,.24,1.3,0,.05,MORK);b.form(F.boks,.24,1.31,0,.05,.05,.62,MORK).form(F.boks,-1.12,.88,0,.12,.06,.44,KROM);
  // Beltet
  b.geo(ut(form([[-1.2,.3],[-1.05,.56],[.2,.52],[.34,.4],[.12,.1],[-.95,.02],[-1.14,.1]]),.36,.02),I0,GUMMI);for(let i=0;i<9;i++)b.form(F.boks,-1.0+i*.135,.03+i*.008,0,.05,.05,.42,'#3a4149');v.kropp.add(nett(b));
  const s=new Mesh(new PlaneGeometry(.42,.46),glass);s.position.set(.52,1.26,0);s.rotation.set(0,Math.PI/2,0);s.rotateX(-.7);v.kropp.add(s);const Y=new Bygg();for(const z of[-.12,.12])Y.form(F.kule,1.18,.82,z,.14,.1,.16,'#fff6c9');Y.form(F.boks,-1.14,.8,0,.04,.07,.3,'#ff3b30');v.kropp.add(nett(Y,lys));
  v.hode=forer(v.kropp,{fot:[.12,.62],kne:[.16,.98],hofte:[-.44,1.12],skulder:[-.3,1.56],albue:[-.02,1.4],hand:[.22,1.33],hode:[-.2,1.8]},{jakke:'#ff7a2e',bukse:'#23272d',hjelm:'#fff'});
  const sk=new Group(),q=new Bygg();for(const z of[-.42,.42]){q.form(F.boks,-.02,.05,z,.95,.05,.17,'#ffcf1a');lem(q,.44,.05,.68,.22,z,.05,'#ffcf1a',.17);lem(q,-.02,.08,-.1,.3,z,.06,MORK)}sk.add(nett(q));v.rot.add(sk);v.ski=sk;v.stang(1,.62,.66,[-.38,.38],.06,KROM)}),
 monster:K=>ramme(K,v=>{const L='#d81b72',b=new Bygg();
  b.geo(ut(form([[-1.8,1.52],[-1.8,2.0],[.78,2.0],[1.5,1.97],[1.78,1.8],[1.8,1.5]]),1.4),I0,L);b.form(F.boks,0,1.36,0,2.9,.16,.8,MORK);
  for(const z of[-.76,.76]){b.geo(ut(form([[-1.75,1.66],[-.6,1.58],[-.1,1.78],[.5,1.6],[1.0,1.8],[1.74,1.62],[1.7,1.76],[1.0,1.94],[.5,1.74],[-.1,1.92],[-.6,1.72],[-1.75,1.8]]),.02,0,z),I0,'#ffcf1a')}
  const h=form([[-.68,1.98],[-.62,2.9],[.32,2.9],[.86,1.98]]),w=new Path();w.moveTo(-.54,2.12);w.lineTo(.66,2.12);w.lineTo(.26,2.8);w.lineTo(-.5,2.8);w.closePath();h.holes.push(w);for(const z of[-.66,.66])b.geo(ut(h,.06,0,z),I0,L);
  b.form(F.boks,-.15,2.95,0,1.1,.1,1.44,MORK).form(F.boks,-.2,2.05,0,1.2,.08,1.2,MORK).form(F.boks,-1.25,2.06,0,1.0,.06,1.2,'#8e1049').form(F.boks,1.15,2.06,0,.5,.2,.6,KROM);
  for(const z of[-.24,.24])for(let i=0;i<3;i++)lem(b,1.0+i*.14,2.1,.86+i*.14,2.4,z,.07,KROM);
  lem(b,-.8,2.0,-.72,3.0,.6,.08,KROM);lem(b,-.8,2.0,-.72,3.0,-.6,.08,KROM);v.kropp.add(nett(b));
  const Y=new Bygg();for(const z of[-.48,-.16,.16,.48])Y.form(F.kule,.3,3.06,z,.14,.2,.2,'#ffe58a');for(const z of[-.5,.5])Y.form(F.kule,1.76,1.78,z,.14,.22,.26,'#fff6c9');v.kropp.add(nett(Y,lys));
  v.hode=forer(v.kropp,{fot:[.3,2.05],kne:[.2,2.25],hofte:[-.25,2.18],skulder:[-.22,2.5],hand:[.3,2.4],hode:[-.18,2.68]},{jakke:'#23272d',hjelm:'#ffcf1a',z:.2});
  for(const i of[0,1]){v.hjulsett(i,hjul(K.R[i],.62,{nav:'#e9edf0',senter:L,knott:16}),[-.98,.98]);const s=i?1:-1;v.stang(i,s*.7,1.42,[-.5,.5],.1,'#ffcf1a');v.stang(i,s*1.45,1.6,[-.56,.56],.13,KROM);v.stang(i,s*.15,1.34,[-.3,.3],.09,'#8b949b')}}),
 racer:K=>ramme(K,v=>{const L='#1f4fd8',b=new Bygg();
  b.geo(ut(form([[-1.5,.24],[1.2,.24],[2.05,.26],[2.08,.34],[1.0,.56],[.35,.66],[-.1,.62],[-.55,.62],[-.8,.98],[-1.05,.86],[-1.6,.5]]),.42,.04),I0,L);
  b.geo(ut(form([[-1.2,.24],[.35,.24],[.45,.44],[.2,.56],[-.9,.54],[-1.3,.36]]),1.2,.04),I0,'#fff');b.geo(ut(form([[-1.1,.26],[.3,.26],[.38,.42],[-1.15,.36]]),1.3,.02),I0,L);
  // Vinger foran og bak
  b.form(F.boks,2.0,.2,0,.42,.04,1.6,'#d3222f').form(F.boks,2.0,.28,.8,.44,.2,.04,'#fff').form(F.boks,2.0,.28,-.8,.44,.2,.04,'#fff').form(F.boks,-1.78,.98,0,.4,.05,1.24,'#d3222f',.12).form(F.boks,-1.78,.82,.62,.46,.44,.04,L).form(F.boks,-1.78,.82,-.62,.46,.44,.04,L);lem(b,-1.45,.5,-1.72,.94,0,.08,MORK);
  b.form(F.boks,-.2,.68,0,.62,.05,.34,MORK).form(F.boks,1.25,.52,0,.36,.03,.2,'#fff',-.2);
  // Bøyle over førerplassen
  for(const z of[-.2,.2])lem(b,.24,.68,-.28,.98,z,.05,MORK);lem(b,.24,.68,.12,.98,0,.04,MORK);v.kropp.add(nett(b));
  const Y=new Bygg();Y.form(F.boks,-1.62,.46,0,.05,.12,.1,'#ff3b30');v.kropp.add(nett(Y,lys));
  const h=new Bygg();h.form(F.kule,0,0,0,.32,.32,.31,'#ff7a2e').form(F.boks,.1,.0,0,.13,.1,.25,'#14202b').form(F.boks,-.02,.155,0,.24,.03,.07,'#fff').form(F.kule,-.03,.2,0,.09,.09,.09,'#fff');const m=nett(h);m.position.set(-.3,.86,0);v.kropp.add(m);v.hode={m,x:-.3};
  v.hjulsett(0,hjul(K.R[0],.42,{nav:MORK,senter:'#ffcf1a'}),[-.86,.86]);v.hjulsett(1,hjul(K.R[1],.32,{nav:MORK,senter:'#ffcf1a'}),[-.84,.84]);for(const i of[0,1]){const s=i?1:-1;v.stang(i,s*.9+(i?.1:0),.5,[-.4,.4],.04,MORK)}}),
};
export function lagKjoretoy(id){return id==='rusken'?rusken():id==='rakett'?rusken('#f2b21c','#fff6d6',true):MODELL[id](KJORETOY.find(k=>k.id===id))}

// --- Bilen «Rusken»: åpen pickup med sjåfør i topplue ---
function rusken(LAKK='#13a89a',KREM='#fff1d2',rakett=false){
 const g=new Group(),kropp=new Group(),del={};g.add(kropp);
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
 if(!rakett)B.form(F.boks,-1.33,.6,-.18,.5,.36,.62,'#b7824c').form(F.boks,-1.33,.6,-.18,.53,.06,.65,'#8a5c31').form(F.boks,-1.0,.52,.34,.22,.2,.34,'#d9a066');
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
 if(rakett){const R=new Bygg();const syl=(x,r0,r1,l,f)=>{const e=new CylinderGeometry(r1,r0,l,12);e.rotateZ(-Math.PI/2);R.form(e,x,.86,0,1,1,1,f)};syl(-1.25,.3,.3,1.5,'#f4f6f7');syl(-1.85,.34,.24,.22,MORK);syl(-.36,.3,.04,.4,'#d3222f');syl(-1.0,.31,.31,.12,'#d3222f');for(const z of[-.34,.34])R.form(F.boks,-1.75,.86,z,.4,.05,.3,'#d3222f');R.form(F.boks,-1.75,1.24,0,.4,.32,.05,'#d3222f');kropp.add(nett(R))}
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
 const hj2=(bred,knott)=>{const b=new Bygg(),n=knott?12:0,R=HJUL_R*2;const e=new CylinderGeometry(HJUL_R,HJUL_R,1,18);e.rotateX(Math.PI/2);b.form(e,0,0,0,1,1,bred,'#20242a');
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2;b.form(F.boks,Math.cos(a)*HJUL_R*.98,Math.sin(a)*HJUL_R*.98,0,.09,.11,bred*1.04,'#2d3238',a)}
  const f=new CylinderGeometry(HJUL_R*.6,HJUL_R*.6,1,12);f.rotateX(Math.PI/2);b.form(f,0,0,0,1,1,bred+.03,'#fff1d2');const m=new CylinderGeometry(.1,.1,1,8);m.rotateX(Math.PI/2);b.form(m,0,0,0,1,1,bred+.08,'#d3222f');
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2;b.form(F.boks,Math.cos(a)*.18,Math.sin(a)*.18,0,.05,.09,bred+.05,'#20242a',a)}return b.ferdig()};
 const geo=[hj2(.27,0),hj2(.33,1),hj2(.42,1)];del.hjul=[];
 for(let i=0;i<2;i++){const G=new Group();for(const z of[-.72,.72]){const m=new Mesh(geo[0],matt);m.position.z=z;m.castShadow=true;G.add(m)}g.add(G);del.hjul.push(G)}
 g.utstyr=n=>{del.motor1.visible=n.motor>=3;del.motor2.visible=n.motor>=7;del.tank1.visible=n.tank>=3;del.tank2.visible=n.tank>=7;del.balanse1.visible=n.balanse>=3;del.balanse2.visible=n.balanse>=7;del.demping1.visible=n.demping>=3;
  const q=n.dekk>=7?2:n.dekk>=3?1:0;for(const G of del.hjul)for(const m of G.children)m.geometry=geo[q]};
 g.sett=([c,b,f],nikk=0)=>{kropp.position.set(c[0],c[1],0);kropp.rotation.z=c[2];[b,f].forEach((h,i)=>{del.hjul[i].position.set(h[0],h[1],0);del.hjul[i].rotation.z=h[2]});hode.rotation.z=nikk;hode.position.x=-.13-nikk*.12};
 return g}

