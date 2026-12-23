// Kneika: felles byggeklosser for alt som tegnes
import {Object3D,Matrix4,Color,Vector3,BufferGeometry,BufferAttribute,BoxGeometry,ConeGeometry,CylinderGeometry,IcosahedronGeometry,MeshLambertMaterial,MeshBasicMaterial,DoubleSide} from 'three';
// Samler mange små former i én geometri med farge per flate
export const M=new Matrix4(),O=new Object3D(),C=new Color();
export const flat=g=>g.index?g.toNonIndexed():g;
export const F={boks:flat(new BoxGeometry(1,1,1)),kjegle:flat(new ConeGeometry(.5,1,7)),ror:flat(new CylinderGeometry(.5,.5,1,8)),kon:flat(new CylinderGeometry(.34,.5,1,8)),stein:flat(new IcosahedronGeometry(.5,0)),kule:flat(new IcosahedronGeometry(.5,1))};
export class Bygg{
 constructor(){this.p=[];this.f=[]}
 tri(a,b,c,f){this.p.push(...a,...b,...c);for(let i=0;i<3;i++)this.f.push(f.r,f.g,f.b);return this}
 form(g,x,y,z,sx,sy,sz,farge,rz=0,ry=0,rx=0){O.position.set(x,y,z);O.scale.set(sx,sy,sz);O.rotation.set(rx,ry,rz);O.updateMatrix();this.geo(g,O.matrix,farge);return this}
 geo(g,m,farge){const a=flat(g).attributes.position,v=new Vector3();C.set(farge);for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(m);this.p.push(v.x,v.y,v.z);this.f.push(C.r,C.g,C.b)}return this}
 ferdig(){const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(this.p),3));g.setAttribute('color',new BufferAttribute(new Float32Array(this.f),3));g.computeVertexNormals();return g}
}
export const matt=new MeshLambertMaterial({vertexColors:true,flatShading:true});
export const lys=new MeshBasicMaterial({vertexColors:true});
export const glass=new MeshLambertMaterial({color:'#bfe6f2',transparent:true,opacity:.28,depthWrite:false,side:DoubleSide});
