(()=>{var Yu=function(n,t){return Yu=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,i){e.__proto__=i}||function(e,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(e[s]=i[s])},Yu(n,t)};function Ri(n,t){if(typeof t!="function"&&t!==null)throw new TypeError("Class extends value "+String(t)+" is not a constructor or null");Yu(n,t);function e(){this.constructor=n}n.prototype=t===null?Object.create(t):(e.prototype=t.prototype,new e)}var Ci=function(){return Ci=Object.assign||function(t){for(var e,i=1,s=arguments.length;i<s;i++){e=arguments[i];for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r])}return t},Ci.apply(this,arguments)},Qi=function(n,t){(n===null||typeof n>"u")&&(n={});var e=Ci({},n);for(var i in t)t.hasOwnProperty(i)&&typeof n[i]>"u"&&(e[i]=t[i]);if(typeof Object.getOwnPropertySymbols=="function")for(var s=Object.getOwnPropertySymbols(t),r=0;r<s.length;r++){var o=s[r];t.propertyIsEnumerable(o)&&typeof n[o]>"u"&&(e[o]=t[o])}return e},iv=Math.random,Fi=1e-9,nv=Number.isFinite;function sv(n){return n|=n>>1,n|=n>>2,n|=n>>4,n|=n>>8,n|=n>>16,n+1}function rv(n){return n>0&&(n&n-1)===0}function um(n,t,e){return typeof t>"u"?(e=1,t=0):typeof e>"u"&&(e=t,t=0),e>t?(n=(n-t)%(e-t),n+(n<0?e:t)):(n=(n-e)%(t-e),n+(n<=0?t:e))}function vi(n,t,e){return n<t?t:n>e?e:n}function ov(n,t){return typeof n>"u"?(t=1,n=0):typeof t>"u"&&(t=n,n=0),n===t?n:iv()*(t-n)+n}var Pr=Object.create(Math);Pr.EPSILON=Fi;Pr.isFinite=nv;Pr.nextPowerOfTwo=sv;Pr.isPowerOfTwo=rv;Pr.mod=um;Pr.clamp=vi;Pr.random=ov;var op=Math.abs,Cu=Math.sqrt,ap=Math.max,lp=Math.min,x=(function(){function n(t,e){if(!(this instanceof n))return new n(t,e);typeof t>"u"?(this.x=0,this.y=0):typeof t=="object"?(this.x=t.x,this.y=t.y):(this.x=t,this.y=e)}return n.prototype._serialize=function(){return{x:this.x,y:this.y}},n._deserialize=function(t){var e=Object.create(n.prototype);return e.x=t.x,e.y=t.y,e},n.zero=function(){var t=Object.create(n.prototype);return t.x=0,t.y=0,t},n.neo=function(t,e){var i=Object.create(n.prototype);return i.x=t,i.y=e,i},n.clone=function(t){return n.neo(t.x,t.y)},n.prototype.toString=function(){return JSON.stringify(this)},n.isValid=function(t){return t===null||typeof t>"u"?!1:Number.isFinite(t.x)&&Number.isFinite(t.y)},n.assert=function(t){},n.prototype.clone=function(){return n.clone(this)},n.prototype.setZero=function(){return this.x=0,this.y=0,this},n.prototype.set=function(t,e){return typeof t=="object"?(this.x=t.x,this.y=t.y):(this.x=t,this.y=e),this},n.prototype.setNum=function(t,e){return this.x=t,this.y=e,this},n.prototype.setVec2=function(t){return this.x=t.x,this.y=t.y,this},n.prototype.wSet=function(t,e,i,s){return typeof i<"u"||typeof s<"u"?this.setCombine(t,e,i,s):this.setMul(t,e)},n.prototype.setCombine=function(t,e,i,s){var r=t*e.x+i*s.x,o=t*e.y+i*s.y;return this.x=r,this.y=o,this},n.prototype.setMul=function(t,e){var i=t*e.x,s=t*e.y;return this.x=i,this.y=s,this},n.prototype.add=function(t){return this.x+=t.x,this.y+=t.y,this},n.prototype.wAdd=function(t,e,i,s){return typeof i<"u"||typeof s<"u"?this.addCombine(t,e,i,s):this.addMul(t,e)},n.prototype.addCombine=function(t,e,i,s){var r=t*e.x+i*s.x,o=t*e.y+i*s.y;return this.x+=r,this.y+=o,this},n.prototype.addMul=function(t,e){var i=t*e.x,s=t*e.y;return this.x+=i,this.y+=s,this},n.prototype.wSub=function(t,e,i,s){return typeof i<"u"||typeof s<"u"?this.subCombine(t,e,i,s):this.subMul(t,e)},n.prototype.subCombine=function(t,e,i,s){var r=t*e.x+i*s.x,o=t*e.y+i*s.y;return this.x-=r,this.y-=o,this},n.prototype.subMul=function(t,e){var i=t*e.x,s=t*e.y;return this.x-=i,this.y-=s,this},n.prototype.sub=function(t){return this.x-=t.x,this.y-=t.y,this},n.prototype.mul=function(t){return this.x*=t,this.y*=t,this},n.prototype.length=function(){return n.lengthOf(this)},n.prototype.lengthSquared=function(){return n.lengthSquared(this)},n.prototype.normalize=function(){var t=this.length();if(t<Fi)return 0;var e=1/t;return this.x*=e,this.y*=e,t},n.normalize=function(t){var e=n.lengthOf(t);if(e<Fi)return n.zero();var i=1/e;return n.neo(t.x*i,t.y*i)},n.lengthOf=function(t){return Cu(t.x*t.x+t.y*t.y)},n.lengthSquared=function(t){return t.x*t.x+t.y*t.y},n.distance=function(t,e){var i=t.x-e.x,s=t.y-e.y;return Cu(i*i+s*s)},n.distanceSquared=function(t,e){var i=t.x-e.x,s=t.y-e.y;return i*i+s*s},n.areEqual=function(t,e){return t===e||typeof e=="object"&&e!==null&&t.x===e.x&&t.y===e.y},n.skew=function(t){return n.neo(-t.y,t.x)},n.dot=function(t,e){return t.x*e.x+t.y*e.y},n.cross=function(t,e){return typeof e=="number"?n.neo(e*t.y,-e*t.x):typeof t=="number"?n.neo(-t*e.y,t*e.x):t.x*e.y-t.y*e.x},n.crossVec2Vec2=function(t,e){return t.x*e.y-t.y*e.x},n.crossVec2Num=function(t,e){return n.neo(e*t.y,-e*t.x)},n.crossNumVec2=function(t,e){return n.neo(-t*e.y,t*e.x)},n.addCross=function(t,e,i){if(typeof i=="number")return n.neo(i*e.y+t.x,-i*e.x+t.y);if(typeof e=="number")return n.neo(-e*i.y+t.x,e*i.x+t.y)},n.addCrossVec2Num=function(t,e,i){return n.neo(i*e.y+t.x,-i*e.x+t.y)},n.addCrossNumVec2=function(t,e,i){return n.neo(-e*i.y+t.x,e*i.x+t.y)},n.add=function(t,e){return n.neo(t.x+e.x,t.y+e.y)},n.wAdd=function(t,e,i,s){return typeof i<"u"||typeof s<"u"?n.combine(t,e,i,s):n.mulNumVec2(t,e)},n.combine=function(t,e,i,s){return n.zero().setCombine(t,e,i,s)},n.sub=function(t,e){return n.neo(t.x-e.x,t.y-e.y)},n.mul=function(t,e){if(typeof t=="object")return n.neo(t.x*e,t.y*e);if(typeof e=="object")return n.neo(t*e.x,t*e.y)},n.mulVec2Num=function(t,e){return n.neo(t.x*e,t.y*e)},n.mulNumVec2=function(t,e){return n.neo(t*e.x,t*e.y)},n.prototype.neg=function(){return this.x=-this.x,this.y=-this.y,this},n.neg=function(t){return n.neo(-t.x,-t.y)},n.abs=function(t){return n.neo(op(t.x),op(t.y))},n.mid=function(t,e){return n.neo((t.x+e.x)*.5,(t.y+e.y)*.5)},n.upper=function(t,e){return n.neo(ap(t.x,e.x),ap(t.y,e.y))},n.lower=function(t,e){return n.neo(lp(t.x,e.x),lp(t.y,e.y))},n.prototype.clamp=function(t){var e=this.x*this.x+this.y*this.y;if(e>t*t){var i=t/Cu(e);this.x*=i,this.y*=i}return this},n.clamp=function(t,e){var i=n.neo(t.x,t.y);return i.clamp(e),i},n.clampVec2=function(t,e,i){return{x:vi(t.x,e?.x,i?.x),y:vi(t.y,e?.y,i?.y)}},n.scaleFn=function(t,e){return function(i){return n.neo(i.x*t,i.y*e)}},n.translateFn=function(t,e){return function(i){return n.neo(i.x+t,i.y+e)}},n})(),un=Math.max,fn=Math.min,bi=(function(){function n(t,e){if(!(this instanceof n))return new n(t,e);this.lowerBound=x.zero(),this.upperBound=x.zero(),typeof t=="object"&&this.lowerBound.setVec2(t),typeof e=="object"?this.upperBound.setVec2(e):typeof t=="object"&&this.upperBound.setVec2(t)}return n.prototype.isValid=function(){return n.isValid(this)},n.isValid=function(t){return t===null||typeof t>"u"?!1:x.isValid(t.lowerBound)&&x.isValid(t.upperBound)&&x.sub(t.upperBound,t.lowerBound).lengthSquared()>=0},n.assert=function(t){},n.prototype.getCenter=function(){return x.neo((this.lowerBound.x+this.upperBound.x)*.5,(this.lowerBound.y+this.upperBound.y)*.5)},n.prototype.getExtents=function(){return x.neo((this.upperBound.x-this.lowerBound.x)*.5,(this.upperBound.y-this.lowerBound.y)*.5)},n.prototype.getPerimeter=function(){return 2*(this.upperBound.x-this.lowerBound.x+this.upperBound.y-this.lowerBound.y)},n.prototype.combine=function(t,e){e=e||this;var i=t.lowerBound,s=t.upperBound,r=e.lowerBound,o=e.upperBound,a=fn(i.x,r.x),l=fn(i.y,r.y),c=un(o.x,s.x),h=un(o.y,s.y);this.lowerBound.setNum(a,l),this.upperBound.setNum(c,h)},n.prototype.combinePoints=function(t,e){this.lowerBound.setNum(fn(t.x,e.x),fn(t.y,e.y)),this.upperBound.setNum(un(t.x,e.x),un(t.y,e.y))},n.prototype.set=function(t){this.lowerBound.setNum(t.lowerBound.x,t.lowerBound.y),this.upperBound.setNum(t.upperBound.x,t.upperBound.y)},n.prototype.contains=function(t){var e=!0;return e=e&&this.lowerBound.x<=t.lowerBound.x,e=e&&this.lowerBound.y<=t.lowerBound.y,e=e&&t.upperBound.x<=this.upperBound.x,e=e&&t.upperBound.y<=this.upperBound.y,e},n.prototype.extend=function(t){return n.extend(this,t),this},n.extend=function(t,e){return t.lowerBound.x-=e,t.lowerBound.y-=e,t.upperBound.x+=e,t.upperBound.y+=e,t},n.testOverlap=function(t,e){var i=e.lowerBound.x-t.upperBound.x,s=t.lowerBound.x-e.upperBound.x,r=e.lowerBound.y-t.upperBound.y,o=t.lowerBound.y-e.upperBound.y;return!(i>0||r>0||s>0||o>0)},n.areEqual=function(t,e){return x.areEqual(t.lowerBound,e.lowerBound)&&x.areEqual(t.upperBound,e.upperBound)},n.diff=function(t,e){var i=un(0,fn(t.upperBound.x,e.upperBound.x)-un(e.lowerBound.x,t.lowerBound.x)),s=un(0,fn(t.upperBound.y,e.upperBound.y)-un(e.lowerBound.y,t.lowerBound.y)),r=t.upperBound.x-t.lowerBound.x,o=t.upperBound.y-t.lowerBound.y,a=e.upperBound.x-e.lowerBound.x,l=e.upperBound.y-e.lowerBound.y;return r*o+a*l-i*s},n.prototype.rayCast=function(t,e){var i=-1/0,s=1/0,r=e.p1,o=x.sub(e.p2,e.p1),a=x.abs(o),l=x.zero();if(a.x<Fi){if(r.x<this.lowerBound.x||this.upperBound.x<r.x)return!1}else{var c=1/o.x,h=(this.lowerBound.x-r.x)*c,d=(this.upperBound.x-r.x)*c,u=-1;if(h>d){var f=h;h=d,d=f,u=1}if(h>i&&(l.setZero(),l.x=u,i=h),s=fn(s,d),i>s)return!1}if(a.y<Fi){if(r.y<this.lowerBound.y||this.upperBound.y<r.y)return!1}else{var c=1/o.y,h=(this.lowerBound.y-r.y)*c,d=(this.upperBound.y-r.y)*c,u=-1;if(h>d){var f=h;h=d,d=f,u=1}if(h>i&&(l.setZero(),l.y=u,i=h),s=fn(s,d),i>s)return!1}return i<0||e.maxFraction<i?!1:(t.fraction=i,t.normal=l,!0)},n.prototype.toString=function(){return JSON.stringify(this)},n.combinePoints=function(t,e,i){return t.lowerBound.x=fn(e.x,i.x),t.lowerBound.y=fn(e.y,i.y),t.upperBound.x=un(e.x,i.x),t.upperBound.y=un(e.y,i.y),t},n.combinedPerimeter=function(t,e){var i=fn(t.lowerBound.x,e.lowerBound.x),s=fn(t.lowerBound.y,e.lowerBound.y),r=un(t.upperBound.x,e.upperBound.x),o=un(t.upperBound.y,e.upperBound.y);return 2*(r-i+o-s)},n})(),Pl=Math.PI,ae=(function(){function n(){}return Object.defineProperty(n,"polygonRadius",{get:function(){return 2*n.linearSlop},enumerable:!1,configurable:!0}),n.lengthUnitsPerMeter=1,n.maxManifoldPoints=2,n.maxPolygonVertices=12,n.aabbExtension=.1,n.aabbMultiplier=2,n.linearSlop=.005,n.angularSlop=2/180*Pl,n.maxSubSteps=8,n.maxTOIContacts=32,n.maxTOIIterations=20,n.maxDistanceIterations=20,n.velocityThreshold=1,n.maxLinearCorrection=.2,n.maxAngularCorrection=8/180*Pl,n.maxTranslation=2,n.maxRotation=.5*Pl,n.baumgarte=.2,n.toiBaugarte=.75,n.timeToSleep=.5,n.linearSleepTolerance=.01,n.angularSleepTolerance=2/180*Pl,n})(),Ct=(function(){function n(){}return Object.defineProperty(n,"maxManifoldPoints",{get:function(){return ae.maxManifoldPoints},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxPolygonVertices",{get:function(){return ae.maxPolygonVertices},enumerable:!1,configurable:!0}),Object.defineProperty(n,"aabbExtension",{get:function(){return ae.aabbExtension*ae.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"aabbMultiplier",{get:function(){return ae.aabbMultiplier},enumerable:!1,configurable:!0}),Object.defineProperty(n,"linearSlop",{get:function(){return ae.linearSlop*ae.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"linearSlopSquared",{get:function(){return ae.linearSlop*ae.lengthUnitsPerMeter*ae.linearSlop*ae.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"angularSlop",{get:function(){return ae.angularSlop},enumerable:!1,configurable:!0}),Object.defineProperty(n,"polygonRadius",{get:function(){return 2*ae.linearSlop},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxSubSteps",{get:function(){return ae.maxSubSteps},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxTOIContacts",{get:function(){return ae.maxTOIContacts},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxTOIIterations",{get:function(){return ae.maxTOIIterations},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxDistanceIterations",{get:function(){return ae.maxDistanceIterations},enumerable:!1,configurable:!0}),Object.defineProperty(n,"velocityThreshold",{get:function(){return ae.velocityThreshold*ae.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxLinearCorrection",{get:function(){return ae.maxLinearCorrection*ae.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxAngularCorrection",{get:function(){return ae.maxAngularCorrection},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxTranslation",{get:function(){return ae.maxTranslation*ae.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxTranslationSquared",{get:function(){return ae.maxTranslation*ae.lengthUnitsPerMeter*ae.maxTranslation*ae.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxRotation",{get:function(){return ae.maxRotation},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxRotationSquared",{get:function(){return ae.maxRotation*ae.maxRotation},enumerable:!1,configurable:!0}),Object.defineProperty(n,"baumgarte",{get:function(){return ae.baumgarte},enumerable:!1,configurable:!0}),Object.defineProperty(n,"toiBaugarte",{get:function(){return ae.toiBaugarte},enumerable:!1,configurable:!0}),Object.defineProperty(n,"timeToSleep",{get:function(){return ae.timeToSleep},enumerable:!1,configurable:!0}),Object.defineProperty(n,"linearSleepTolerance",{get:function(){return ae.linearSleepTolerance*ae.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"linearSleepToleranceSqr",{get:function(){return ae.linearSleepTolerance*ae.lengthUnitsPerMeter*ae.linearSleepTolerance*ae.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"angularSleepTolerance",{get:function(){return ae.angularSleepTolerance},enumerable:!1,configurable:!0}),Object.defineProperty(n,"angularSleepToleranceSqr",{get:function(){return ae.angularSleepTolerance*ae.angularSleepTolerance},enumerable:!1,configurable:!0}),n})(),Sa=(function(){function n(t){this._list=[],this._max=1/0,this._hasCreateFn=!1,this._createCount=0,this._hasAllocateFn=!1,this._allocateCount=0,this._hasReleaseFn=!1,this._releaseCount=0,this._hasDisposeFn=!1,this._disposeCount=0,this._list=[],this._max=t.max||this._max,this._createFn=t.create,this._hasCreateFn=typeof this._createFn=="function",this._allocateFn=t.allocate,this._hasAllocateFn=typeof this._allocateFn=="function",this._releaseFn=t.release,this._hasReleaseFn=typeof this._releaseFn=="function",this._disposeFn=t.dispose,this._hasDisposeFn=typeof this._disposeFn=="function"}return n.prototype.max=function(t){return typeof t=="number"?(this._max=t,this):this._max},n.prototype.size=function(){return this._list.length},n.prototype.allocate=function(){var t;return this._list.length>0?t=this._list.shift():(this._createCount++,this._hasCreateFn?t=this._createFn():t={}),this._allocateCount++,this._hasAllocateFn&&this._allocateFn(t),t},n.prototype.release=function(t){this._list.length<this._max?(this._releaseCount++,this._hasReleaseFn&&this._releaseFn(t),this._list.push(t)):(this._disposeCount++,this._hasDisposeFn&&(t=this._disposeFn(t)))},n.prototype.toString=function(){return" +"+this._createCount+" >"+this._allocateCount+" <"+this._releaseCount+" -"+this._disposeCount+" ="+this._list.length+"/"+this._max},n})(),cp=Math.abs,Ji=Math.max,av=(function(){function n(t){this.aabb=new bi,this.userData=null,this.parent=null,this.child1=null,this.child2=null,this.height=-1,this.id=t}return n.prototype.toString=function(){return this.id+": "+this.userData},n.prototype.isLeaf=function(){return this.child1==null},n})(),hp=new Sa({create:function(){return new av},release:function(n){n.userData=null,n.parent=null,n.child1=null,n.child2=null,n.height=-1,n.id=void 0}}),lv=(function(){function n(){this.inputPool=new Sa({create:function(){return{}},release:function(t){}}),this.stackPool=new Sa({create:function(){return[]},release:function(t){t.length=0}}),this.iteratorPool=new Sa({create:function(){return new cv},release:function(t){t.close()}}),this.m_root=null,this.m_nodes={},this.m_lastProxyId=0}return n.prototype.getUserData=function(t){var e=this.m_nodes[t];return e.userData},n.prototype.getFatAABB=function(t){var e=this.m_nodes[t];return e.aabb},n.prototype.allocateNode=function(){var t=hp.allocate();return t.id=++this.m_lastProxyId,this.m_nodes[t.id]=t,t},n.prototype.freeNode=function(t){delete this.m_nodes[t.id],hp.release(t)},n.prototype.createProxy=function(t,e){var i=this.allocateNode();return i.aabb.set(t),bi.extend(i.aabb,Ct.aabbExtension),i.userData=e,i.height=0,this.insertLeaf(i),i.id},n.prototype.destroyProxy=function(t){var e=this.m_nodes[t];this.removeLeaf(e),this.freeNode(e)},n.prototype.moveProxy=function(t,e,i){var s=this.m_nodes[t];return s.aabb.contains(e)?!1:(this.removeLeaf(s),s.aabb.set(e),e=s.aabb,bi.extend(e,Ct.aabbExtension),i.x<0?e.lowerBound.x+=i.x*Ct.aabbMultiplier:e.upperBound.x+=i.x*Ct.aabbMultiplier,i.y<0?e.lowerBound.y+=i.y*Ct.aabbMultiplier:e.upperBound.y+=i.y*Ct.aabbMultiplier,this.insertLeaf(s),!0)},n.prototype.insertLeaf=function(t){if(this.m_root==null){this.m_root=t,this.m_root.parent=null;return}for(var e=t.aabb,i=this.m_root;!i.isLeaf();){var s=i.child1,r=i.child2,o=i.aabb.getPerimeter(),a=bi.combinedPerimeter(i.aabb,e),l=2*a,c=2*(a-o),h=bi.combinedPerimeter(e,s.aabb),d=h+c;if(!s.isLeaf()){var u=s.aabb.getPerimeter();d-=u}var f=bi.combinedPerimeter(e,r.aabb),p=f+c;if(!r.isLeaf()){var u=r.aabb.getPerimeter();p-=u}if(l<d&&l<p)break;d<p?i=s:i=r}var g=i,m=g.parent,_=this.allocateNode();for(_.parent=m,_.userData=null,_.aabb.combine(e,g.aabb),_.height=g.height+1,m!=null?(m.child1===g?m.child1=_:m.child2=_,_.child1=g,_.child2=t,g.parent=_,t.parent=_):(_.child1=g,_.child2=t,g.parent=_,t.parent=_,this.m_root=_),i=t.parent;i!=null;){i=this.balance(i);var s=i.child1,r=i.child2;i.height=1+Ji(s.height,r.height),i.aabb.combine(s.aabb,r.aabb),i=i.parent}},n.prototype.removeLeaf=function(t){if(t===this.m_root){this.m_root=null;return}var e=t.parent,i=e.parent,s;if(e.child1===t?s=e.child2:s=e.child1,i!=null){i.child1===e?i.child1=s:i.child2=s,s.parent=i,this.freeNode(e);for(var r=i;r!=null;){r=this.balance(r);var o=r.child1,a=r.child2;r.aabb.combine(o.aabb,a.aabb),r.height=1+Ji(o.height,a.height),r=r.parent}}else this.m_root=s,s.parent=null,this.freeNode(e)},n.prototype.balance=function(t){var e=t;if(e.isLeaf()||e.height<2)return t;var i=e.child1,s=e.child2,r=s.height-i.height;if(r>1){var o=s.child1,a=s.child2;return s.child1=e,s.parent=e.parent,e.parent=s,s.parent!=null?s.parent.child1===t?s.parent.child1=s:s.parent.child2=s:this.m_root=s,o.height>a.height?(s.child2=o,e.child2=a,a.parent=e,e.aabb.combine(i.aabb,a.aabb),s.aabb.combine(e.aabb,o.aabb),e.height=1+Ji(i.height,a.height),s.height=1+Ji(e.height,o.height)):(s.child2=a,e.child2=o,o.parent=e,e.aabb.combine(i.aabb,o.aabb),s.aabb.combine(e.aabb,a.aabb),e.height=1+Ji(i.height,o.height),s.height=1+Ji(e.height,a.height)),s}if(r<-1){var l=i.child1,c=i.child2;return i.child1=e,i.parent=e.parent,e.parent=i,i.parent!=null?i.parent.child1===e?i.parent.child1=i:i.parent.child2=i:this.m_root=i,l.height>c.height?(i.child2=l,e.child1=c,c.parent=e,e.aabb.combine(s.aabb,c.aabb),i.aabb.combine(e.aabb,l.aabb),e.height=1+Ji(s.height,c.height),i.height=1+Ji(e.height,l.height)):(i.child2=c,e.child1=l,l.parent=e,e.aabb.combine(s.aabb,l.aabb),i.aabb.combine(e.aabb,c.aabb),e.height=1+Ji(s.height,l.height),i.height=1+Ji(e.height,c.height)),i}return e},n.prototype.getHeight=function(){return this.m_root==null?0:this.m_root.height},n.prototype.getAreaRatio=function(){if(this.m_root==null)return 0;for(var t=this.m_root,e=t.aabb.getPerimeter(),i=0,s,r=this.iteratorPool.allocate().preorder(this.m_root);s=r.next();)s.height<0||(i+=s.aabb.getPerimeter());return this.iteratorPool.release(r),i/e},n.prototype.computeHeight=function(t){var e;if(typeof t<"u"?e=this.m_nodes[t]:e=this.m_root,e.isLeaf())return 0;var i=this.computeHeight(e.child1.id),s=this.computeHeight(e.child2.id);return 1+Ji(i,s)},n.prototype.validateStructure=function(t){if(t!=null){this.m_root;var e=t.child1,i=t.child2;t.isLeaf()||(this.validateStructure(e),this.validateStructure(i))}},n.prototype.validateMetrics=function(t){if(t!=null){var e=t.child1,i=t.child2;t.isLeaf()||(this.validateMetrics(e),this.validateMetrics(i))}},n.prototype.validate=function(){},n.prototype.getMaxBalance=function(){for(var t=0,e,i=this.iteratorPool.allocate().preorder(this.m_root);e=i.next();)if(!(e.height<=1)){var s=cp(e.child2.height-e.child1.height);t=Ji(t,s)}return this.iteratorPool.release(i),t},n.prototype.rebuildBottomUp=function(){for(var t=[],e=0,i,s=this.iteratorPool.allocate().preorder(this.m_root);i=s.next();)i.height<0||(i.isLeaf()?(i.parent=null,t[e]=i,++e):this.freeNode(i));for(this.iteratorPool.release(s);e>1;){for(var r=1/0,o=-1,a=-1,l=0;l<e;++l)for(var c=t[l].aabb,h=l+1;h<e;++h){var d=t[h].aabb,u=bi.combinedPerimeter(c,d);u<r&&(o=l,a=h,r=u)}var f=t[o],p=t[a],g=this.allocateNode();g.child1=f,g.child2=p,g.height=1+Ji(f.height,p.height),g.aabb.combine(f.aabb,p.aabb),g.parent=null,f.parent=g,p.parent=g,t[a]=t[e-1],t[o]=g,--e}this.m_root=t[0]},n.prototype.shiftOrigin=function(t){for(var e,i=this.iteratorPool.allocate().preorder(this.m_root);e=i.next();){var s=e.aabb;s.lowerBound.x-=t.x,s.lowerBound.y-=t.y,s.upperBound.x-=t.x,s.upperBound.y-=t.y}this.iteratorPool.release(i)},n.prototype.query=function(t,e){var i=this.stackPool.allocate();for(i.push(this.m_root);i.length>0;){var s=i.pop();if(s!=null&&bi.testOverlap(s.aabb,t))if(s.isLeaf()){var r=e(s.id);if(r===!1)return}else i.push(s.child1),i.push(s.child2)}this.stackPool.release(i)},n.prototype.rayCast=function(t,e){var i=t.p1,s=t.p2,r=x.sub(s,i);r.normalize();var o=x.crossNumVec2(1,r),a=x.abs(o),l=t.maxFraction,c=new bi,h=x.combine(1-l,i,l,s);c.combinePoints(i,h);var d=this.stackPool.allocate(),u=this.inputPool.allocate();for(d.push(this.m_root);d.length>0;){var f=d.pop();if(f!=null&&bi.testOverlap(f.aabb,c)!==!1){var p=f.aabb.getCenter(),g=f.aabb.getExtents(),m=cp(x.dot(o,x.sub(i,p)))-x.dot(a,g);if(!(m>0))if(f.isLeaf()){u.p1=x.clone(t.p1),u.p2=x.clone(t.p2),u.maxFraction=l;var _=e(u,f.id);if(_===0)break;_>0&&(l=_,h=x.combine(1-l,i,l,s),c.combinePoints(i,h))}else d.push(f.child1),d.push(f.child2)}}this.stackPool.release(d),this.inputPool.release(u)},n})(),cv=(function(){function n(){this.parents=[],this.states=[]}return n.prototype.preorder=function(t){return this.parents.length=0,this.parents.push(t),this.states.length=0,this.states.push(0),this},n.prototype.next=function(){for(;this.parents.length>0;){var t=this.parents.length-1,e=this.parents[t];if(this.states[t]===0)return this.states[t]=1,e;if(this.states[t]===1&&(this.states[t]=2,e.child1))return this.parents.push(e.child1),this.states.push(1),e.child1;if(this.states[t]===2&&(this.states[t]=3,e.child2))return this.parents.push(e.child2),this.states.push(1),e.child2;this.parents.pop(),this.states.pop()}},n.prototype.close=function(){this.parents.length=0},n})(),hv=Math.max,uv=Math.min,fv=(function(){function n(){var t=this;this.m_tree=new lv,this.m_moveBuffer=[],this.query=function(e,i){t.m_tree.query(e,i)},this.queryCallback=function(e){if(e===t.m_queryProxyId)return!0;var i=uv(e,t.m_queryProxyId),s=hv(e,t.m_queryProxyId),r=t.m_tree.getUserData(i),o=t.m_tree.getUserData(s);return t.m_callback(r,o),!0}}return n.prototype.getUserData=function(t){return this.m_tree.getUserData(t)},n.prototype.testOverlap=function(t,e){var i=this.m_tree.getFatAABB(t),s=this.m_tree.getFatAABB(e);return bi.testOverlap(i,s)},n.prototype.getFatAABB=function(t){return this.m_tree.getFatAABB(t)},n.prototype.getProxyCount=function(){return this.m_moveBuffer.length},n.prototype.getTreeHeight=function(){return this.m_tree.getHeight()},n.prototype.getTreeBalance=function(){return this.m_tree.getMaxBalance()},n.prototype.getTreeQuality=function(){return this.m_tree.getAreaRatio()},n.prototype.rayCast=function(t,e){this.m_tree.rayCast(t,e)},n.prototype.shiftOrigin=function(t){this.m_tree.shiftOrigin(t)},n.prototype.createProxy=function(t,e){var i=this.m_tree.createProxy(t,e);return this.bufferMove(i),i},n.prototype.destroyProxy=function(t){this.unbufferMove(t),this.m_tree.destroyProxy(t)},n.prototype.moveProxy=function(t,e,i){var s=this.m_tree.moveProxy(t,e,i);s&&this.bufferMove(t)},n.prototype.touchProxy=function(t){this.bufferMove(t)},n.prototype.bufferMove=function(t){this.m_moveBuffer.push(t)},n.prototype.unbufferMove=function(t){for(var e=0;e<this.m_moveBuffer.length;++e)this.m_moveBuffer[e]===t&&(this.m_moveBuffer[e]=null)},n.prototype.updatePairs=function(t){for(this.m_callback=t;this.m_moveBuffer.length>0;)if(this.m_queryProxyId=this.m_moveBuffer.pop(),this.m_queryProxyId!==null){var e=this.m_tree.getFatAABB(this.m_queryProxyId);this.m_tree.query(e,this.queryCallback)}},n})(),fm=Math.sin,dm=Math.cos,Ju=Math.sqrt;function Z(n,t){return{x:n,y:t}}function dv(n){return{s:fm(n),c:dm(n)}}function gi(n,t,e){return n.x=t,n.y=e,n}function Y(n,t){return n.x=t.x,n.y=t.y,n}function qt(n){return n.x=0,n.y=0,n}function Ta(n){return n.x=-n.x,n.y=-n.y,n}function gn(n,t){return n.x+=t.x,n.y+=t.y,n}function pv(n,t,e){return n.x=t.x+e.x,n.y=t.x+e.y,n}function bs(n,t){return n.x-=t.x,n.y-=t.y,n}function ie(n,t,e){return n.x=t.x-e.x,n.y=t.y-e.y,n}function up(n,t){return n.x*=t,n.y*=t,n}function Jt(n,t,e){return n.x=t*e.x,n.y=t*e.y,n}function Pn(n,t,e){return n.x+=t*e.x,n.y+=t*e.y,n}function Aa(n,t,e){return n.x-=t*e.x,n.y-=t*e.y,n}function Ge(n,t,e,i,s){return n.x=t*e.x+i*s.x,n.y=t*e.y+i*s.y,n}function Kn(n,t,e,i,s,r,o){return n.x=t*e.x+i*s.x+r*o.x,n.y=t*e.y+i*s.y+r*o.y,n}function mv(n){var t=Ju(n.x*n.x+n.y*n.y);if(t!==0){var e=1/t;n.x*=e,n.y*=e}return t}function Bn(n){var t=Ju(n.x*n.x+n.y*n.y);if(t>0){var e=1/t;n.x*=e,n.y*=e}return n}function Er(n,t,e){var i=e*t.y,s=-e*t.x;return n.x=i,n.y=s,n}function Ki(n,t,e){var i=-t*e.y,s=t*e.x;return n.x=i,n.y=s,n}function le(n,t){return n.x*t.y-n.y*t.x}function ct(n,t){return n.x*t.x+n.y*t.y}function Cr(n){return n.x*n.x+n.y*n.y}function pm(n,t){var e=n.x-t.x,i=n.y-t.y;return Ju(e*e+i*i)}function Rr(n,t){var e=n.x-t.x,i=n.y-t.y;return e*e+i*i}function _v(n,t){return n.c=dm(t),n.s=fm(t),n}function yn(n,t,e){return n.x=t.c*e.x-t.s*e.y,n.y=t.s*e.x+t.c*e.y,n}function go(n,t,e){var i=t.c*e.x+t.s*e.y,s=-t.s*e.x+t.c*e.y;return n.x=i,n.y=s,n}function gv(n,t,e,i){var s=t.c*i.x+t.s*i.y,r=-t.s*i.x+t.c*i.y,o=e.c*s-e.s*r,a=e.s*s+e.c*r;return n.x=o,n.y=a,n}function Br(n,t,e){return{p:Z(n,t),q:dv(e)}}function sc(n,t){return n.p.x=t.p.x,n.p.y=t.p.y,n.q.s=t.q.s,n.q.c=t.q.c,n}function ee(n,t,e){var i=t.q.c*e.x-t.q.s*e.y+t.p.x,s=t.q.s*e.x+t.q.c*e.y+t.p.y;return n.x=i,n.y=s,n}function $u(n,t,e){var i=e.x-t.p.x,s=e.y-t.p.y,r=t.q.c*i+t.q.s*s,o=-t.q.s*i+t.q.c*s;return n.x=r,n.y=o,n}function mm(n,t,e,i){var s=t.q.c*i.x-t.q.s*i.y+t.p.x,r=t.q.s*i.x+t.q.c*i.y+t.p.y,o=s-e.p.x,a=r-e.p.y,l=e.q.c*o+e.q.s*a,c=-e.q.s*o+e.q.c*a;return n.x=l,n.y=c,n}function _m(n,t,e){var i=t.q.c*e.q.c+t.q.s*e.q.s,s=t.q.c*e.q.s-t.q.s*e.q.c,r=t.q.c*(e.p.x-t.p.x)+t.q.s*(e.p.y-t.p.y),o=-t.q.s*(e.p.x-t.p.x)+t.q.c*(e.p.y-t.p.y);return n.q.c=i,n.q.s=s,n.p.x=r,n.p.y=o,n}var fp=Math.sin,dp=Math.cos,vv=Math.atan2,et=(function(){function n(t){if(!(this instanceof n))return new n(t);typeof t=="number"?this.setAngle(t):typeof t=="object"?this.setRot(t):this.setIdentity()}return n.neo=function(t){var e=Object.create(n.prototype);return e.setAngle(t),e},n.clone=function(t){var e=Object.create(n.prototype);return e.s=t.s,e.c=t.c,e},n.identity=function(){var t=Object.create(n.prototype);return t.s=0,t.c=1,t},n.isValid=function(t){return t===null||typeof t>"u"?!1:Number.isFinite(t.s)&&Number.isFinite(t.c)},n.assert=function(t){},n.prototype.setIdentity=function(){this.s=0,this.c=1},n.prototype.set=function(t){typeof t=="object"?(this.s=t.s,this.c=t.c):(this.s=fp(t),this.c=dp(t))},n.prototype.setRot=function(t){this.s=t.s,this.c=t.c},n.prototype.setAngle=function(t){this.s=fp(t),this.c=dp(t)},n.prototype.getAngle=function(){return vv(this.s,this.c)},n.prototype.getXAxis=function(){return x.neo(this.c,this.s)},n.prototype.getYAxis=function(){return x.neo(-this.s,this.c)},n.mul=function(t,e){if("c"in e&&"s"in e){var i=n.identity();return i.s=t.s*e.c+t.c*e.s,i.c=t.c*e.c-t.s*e.s,i}else if("x"in e&&"y"in e)return x.neo(t.c*e.x-t.s*e.y,t.s*e.x+t.c*e.y)},n.mulRot=function(t,e){var i=n.identity();return i.s=t.s*e.c+t.c*e.s,i.c=t.c*e.c-t.s*e.s,i},n.mulVec2=function(t,e){return x.neo(t.c*e.x-t.s*e.y,t.s*e.x+t.c*e.y)},n.mulSub=function(t,e,i){var s=t.c*(e.x-i.x)-t.s*(e.y-i.y),r=t.s*(e.x-i.x)+t.c*(e.y-i.y);return x.neo(s,r)},n.mulT=function(t,e){if("c"in e&&"s"in e){var i=n.identity();return i.s=t.c*e.s-t.s*e.c,i.c=t.c*e.c+t.s*e.s,i}else if("x"in e&&"y"in e)return x.neo(t.c*e.x+t.s*e.y,-t.s*e.x+t.c*e.y)},n.mulTRot=function(t,e){var i=n.identity();return i.s=t.c*e.s-t.s*e.c,i.c=t.c*e.c+t.s*e.s,i},n.mulTVec2=function(t,e){return x.neo(t.c*e.x+t.s*e.y,-t.s*e.x+t.c*e.y)},n})(),yv=Math.atan2,pp=Math.PI,pr=Z(0,0),vo=(function(){function n(){this.localCenter=x.zero(),this.c=x.zero(),this.a=0,this.alpha0=0,this.c0=x.zero(),this.a0=0}return n.prototype.recycle=function(){qt(this.localCenter),qt(this.c),this.a=0,this.alpha0=0,qt(this.c0),this.a0=0},n.prototype.setTransform=function(t){ee(pr,t,this.localCenter),Y(this.c,pr),Y(this.c0,pr),this.a=this.a0=yv(t.q.s,t.q.c)},n.prototype.setLocalCenter=function(t,e){Y(this.localCenter,t),ee(pr,e,this.localCenter),Y(this.c,pr),Y(this.c0,pr)},n.prototype.getTransform=function(t,e){e===void 0&&(e=0),_v(t.q,(1-e)*this.a0+e*this.a),Ge(t.p,1-e,this.c0,e,this.c),bs(t.p,yn(pr,t.q,this.localCenter))},n.prototype.advance=function(t){var e=(t-this.alpha0)/(1-this.alpha0);Ge(this.c0,e,this.c,1-e,this.c0),this.a0=e*this.a+(1-e)*this.a0,this.alpha0=t},n.prototype.forward=function(){this.a0=this.a,Y(this.c0,this.c)},n.prototype.normalize=function(){var t=um(this.a0,-pp,+pp);this.a-=this.a0-t,this.a0=t},n.prototype.set=function(t){Y(this.localCenter,t.localCenter),Y(this.c,t.c),this.a=t.a,this.alpha0=t.alpha0,Y(this.c0,t.c0),this.a0=t.a0},n})(),Ln=(function(){function n(t,e){if(!(this instanceof n))return new n(t,e);this.p=x.zero(),this.q=et.identity(),typeof t<"u"&&this.p.setVec2(t),typeof e<"u"&&this.q.setAngle(e)}return n.clone=function(t){var e=Object.create(n.prototype);return e.p=x.clone(t.p),e.q=et.clone(t.q),e},n.neo=function(t,e){var i=Object.create(n.prototype);return i.p=x.clone(t),i.q=et.clone(e),i},n.identity=function(){var t=Object.create(n.prototype);return t.p=x.zero(),t.q=et.identity(),t},n.prototype.setIdentity=function(){this.p.setZero(),this.q.setIdentity()},n.prototype.set=function(t,e){typeof e>"u"?(this.p.set(t.p),this.q.set(t.q)):(this.p.set(t),this.q.set(e))},n.prototype.setNum=function(t,e){this.p.setVec2(t),this.q.setAngle(e)},n.prototype.setTransform=function(t){this.p.setVec2(t.p),this.q.setRot(t.q)},n.isValid=function(t){return t===null||typeof t>"u"?!1:x.isValid(t.p)&&et.isValid(t.q)},n.assert=function(t){},n.mul=function(t,e){if(Array.isArray(e)){for(var i=[],s=0;s<e.length;s++)i[s]=n.mul(t,e[s]);return i}else{if("x"in e&&"y"in e)return n.mulVec2(t,e);if("p"in e&&"q"in e)return n.mulXf(t,e)}},n.mulAll=function(t,e){for(var i=[],s=0;s<e.length;s++)i[s]=n.mul(t,e[s]);return i},n.mulFn=function(t){return function(e){return n.mul(t,e)}},n.mulVec2=function(t,e){var i=t.q.c*e.x-t.q.s*e.y+t.p.x,s=t.q.s*e.x+t.q.c*e.y+t.p.y;return x.neo(i,s)},n.mulXf=function(t,e){var i=n.identity();return i.q=et.mulRot(t.q,e.q),i.p=x.add(et.mulVec2(t.q,e.p),t.p),i},n.mulT=function(t,e){if("x"in e&&"y"in e)return n.mulTVec2(t,e);if("p"in e&&"q"in e)return n.mulTXf(t,e)},n.mulTVec2=function(t,e){var i=e.x-t.p.x,s=e.y-t.p.y,r=t.q.c*i+t.q.s*s,o=-t.q.s*i+t.q.c*s;return x.neo(r,o)},n.mulTXf=function(t,e){var i=n.identity();return i.q.setRot(et.mulTRot(t.q,e.q)),i.p.setVec2(et.mulTVec2(t.q,x.sub(e.p,t.p))),i},n})(),xv=(function(){function n(){this.v=x.zero(),this.w=0}return n})(),gm=Math.sin,vm=Math.cos,bv=(function(){function n(){this.c=x.zero(),this.a=0}return n.prototype.getTransform=function(t,e){return t.q.c=vm(this.a),t.q.s=gm(this.a),t.p.x=this.c.x-(t.q.c*e.x-t.q.s*e.y),t.p.y=this.c.y-(t.q.s*e.x+t.q.c*e.y),t},n})();function Bl(n,t,e,i){return n.q.c=vm(i),n.q.s=gm(i),n.p.x=e.x-(n.q.c*t.x-n.q.s*t.y),n.p.y=e.y-(n.q.s*t.x+n.q.c*t.y),n}var Lr=(function(){function n(){this.style={},this.appData={}}return n.isValid=function(t){return t===null||typeof t>"u"?!1:typeof t.m_type=="string"&&typeof t.m_radius=="number"},n})(),mp=new bi,_p=new bi,gp=Z(0,0),Mv={userData:null,friction:.2,restitution:0,density:0,isSensor:!1,filterGroupIndex:0,filterCategoryBits:1,filterMaskBits:65535},vp=(function(){function n(t,e){this.aabb=new bi,this.fixture=t,this.childIndex=e}return n})(),rc=(function(){function n(t,e,i){this.style={},this.appData={},e.shape?(i=e,e=e.shape):typeof i=="number"&&(i={density:i}),i=Qi(i,Mv),this.m_body=t,this.m_friction=i.friction,this.m_restitution=i.restitution,this.m_density=i.density,this.m_isSensor=i.isSensor,this.m_filterGroupIndex=i.filterGroupIndex,this.m_filterCategoryBits=i.filterCategoryBits,this.m_filterMaskBits=i.filterMaskBits,this.m_shape=e,this.m_next=null,this.m_proxies=[],this.m_proxyCount=0;for(var s=this.m_shape.getChildCount(),r=0;r<s;++r)this.m_proxies[r]=new vp(this,r);this.m_userData=i.userData,typeof i.style=="object"&&i.style!==null&&(this.style=i.style)}return n.prototype._reset=function(){var t=this.getBody(),e=t.m_world.m_broadPhase;this.destroyProxies(e),this.m_shape._reset&&this.m_shape._reset();for(var i=this.m_shape.getChildCount(),s=0;s<i;++s)this.m_proxies[s]=new vp(this,s);this.createProxies(e,t.m_xf),t.resetMassData()},n.prototype._serialize=function(){return{friction:this.m_friction,restitution:this.m_restitution,density:this.m_density,isSensor:this.m_isSensor,filterGroupIndex:this.m_filterGroupIndex,filterCategoryBits:this.m_filterCategoryBits,filterMaskBits:this.m_filterMaskBits,shape:this.m_shape}},n._deserialize=function(t,e,i){var s=i(Lr,t.shape),r=s&&new n(e,s,t);return r},n.prototype.getType=function(){return this.m_shape.m_type},n.prototype.getShape=function(){return this.m_shape},n.prototype.isSensor=function(){return this.m_isSensor},n.prototype.setSensor=function(t){t!=this.m_isSensor&&(this.m_body.setAwake(!0),this.m_isSensor=t)},n.prototype.getUserData=function(){return this.m_userData},n.prototype.setUserData=function(t){this.m_userData=t},n.prototype.getBody=function(){return this.m_body},n.prototype.getNext=function(){return this.m_next},n.prototype.getDensity=function(){return this.m_density},n.prototype.setDensity=function(t){this.m_density=t},n.prototype.getFriction=function(){return this.m_friction},n.prototype.setFriction=function(t){this.m_friction=t},n.prototype.getRestitution=function(){return this.m_restitution},n.prototype.setRestitution=function(t){this.m_restitution=t},n.prototype.testPoint=function(t){return this.m_shape.testPoint(this.m_body.getTransform(),t)},n.prototype.rayCast=function(t,e,i){return this.m_shape.rayCast(t,e,this.m_body.getTransform(),i)},n.prototype.getMassData=function(t){this.m_shape.computeMass(t,this.m_density)},n.prototype.getAABB=function(t){return this.m_proxies[t].aabb},n.prototype.createProxies=function(t,e){this.m_proxyCount=this.m_shape.getChildCount();for(var i=0;i<this.m_proxyCount;++i){var s=this.m_proxies[i];this.m_shape.computeAABB(s.aabb,e,i),s.proxyId=t.createProxy(s.aabb,s)}},n.prototype.destroyProxies=function(t){for(var e=0;e<this.m_proxyCount;++e){var i=this.m_proxies[e];t.destroyProxy(i.proxyId),i.proxyId=null}this.m_proxyCount=0},n.prototype.synchronize=function(t,e,i){for(var s=0;s<this.m_proxyCount;++s){var r=this.m_proxies[s];this.m_shape.computeAABB(mp,e,r.childIndex),this.m_shape.computeAABB(_p,i,r.childIndex),r.aabb.combine(mp,_p),ie(gp,i.p,e.p),t.moveProxy(r.proxyId,r.aabb,gp)}},n.prototype.setFilterData=function(t){this.m_filterGroupIndex=t.groupIndex,this.m_filterCategoryBits=t.categoryBits,this.m_filterMaskBits=t.maskBits,this.refilter()},n.prototype.getFilterGroupIndex=function(){return this.m_filterGroupIndex},n.prototype.setFilterGroupIndex=function(t){this.m_filterGroupIndex=t,this.refilter()},n.prototype.getFilterCategoryBits=function(){return this.m_filterCategoryBits},n.prototype.setFilterCategoryBits=function(t){this.m_filterCategoryBits=t,this.refilter()},n.prototype.getFilterMaskBits=function(){return this.m_filterMaskBits},n.prototype.setFilterMaskBits=function(t){this.m_filterMaskBits=t,this.refilter()},n.prototype.refilter=function(){if(this.m_body!=null){for(var t=this.m_body.getContactList();t;){var e=t.contact,i=e.getFixtureA(),s=e.getFixtureB();(i==this||s==this)&&e.flagForFiltering(),t=t.next}var r=this.m_body.getWorld();if(r!=null)for(var o=r.m_broadPhase,a=0;a<this.m_proxyCount;++a)o.touchProxy(this.m_proxies[a].proxyId)}},n.prototype.shouldCollide=function(t){if(t.m_filterGroupIndex===this.m_filterGroupIndex&&t.m_filterGroupIndex!==0)return t.m_filterGroupIndex>0;var e=(t.m_filterMaskBits&this.m_filterCategoryBits)!==0,i=(t.m_filterCategoryBits&this.m_filterMaskBits)!==0,s=e&&i;return s},n})(),_o="static",yp="kinematic",En="dynamic",Ll=Z(0,0),mr=Z(0,0),Dl=Z(0,0),Nl=Z(0,0),xp=Br(0,0,0),Av={type:_o,position:x.zero(),angle:0,linearVelocity:x.zero(),angularVelocity:0,linearDamping:0,angularDamping:0,fixedRotation:!1,bullet:!1,gravityScale:1,allowSleep:!0,awake:!0,active:!0,userData:null},Ee=(function(){function n(t,e){this.style={},this.appData={},e=Qi(e,Av),this.m_world=t,this.m_awakeFlag=e.awake,this.m_autoSleepFlag=e.allowSleep,this.m_bulletFlag=e.bullet,this.m_fixedRotationFlag=e.fixedRotation,this.m_activeFlag=e.active,this.m_islandFlag=!1,this.m_toiFlag=!1,this.m_userData=e.userData,this.m_type=e.type,this.m_type==En?(this.m_mass=1,this.m_invMass=1):(this.m_mass=0,this.m_invMass=0),this.m_I=0,this.m_invI=0,this.m_xf=Ln.identity(),this.m_xf.p.setVec2(e.position),this.m_xf.q.setAngle(e.angle),this.m_sweep=new vo,this.m_sweep.setTransform(this.m_xf),this.c_velocity=new xv,this.c_position=new bv,this.m_force=x.zero(),this.m_torque=0,this.m_linearVelocity=x.clone(e.linearVelocity),this.m_angularVelocity=e.angularVelocity,this.m_linearDamping=e.linearDamping,this.m_angularDamping=e.angularDamping,this.m_gravityScale=e.gravityScale,this.m_sleepTime=0,this.m_jointList=null,this.m_contactList=null,this.m_fixtureList=null,this.m_prev=null,this.m_next=null,this.m_destroyed=!1,typeof e.style=="object"&&e.style!==null&&(this.style=e.style)}return n.prototype._serialize=function(){for(var t=[],e=this.m_fixtureList;e;e=e.m_next)t.push(e);return{type:this.m_type,bullet:this.m_bulletFlag,position:this.m_xf.p,angle:this.m_xf.q.getAngle(),linearVelocity:this.m_linearVelocity,angularVelocity:this.m_angularVelocity,fixtures:t}},n._deserialize=function(t,e,i){var s=new n(e,t);if(t.fixtures)for(var r=t.fixtures.length-1;r>=0;r--){var o=i(rc,t.fixtures[r],s);s._addFixture(o)}return s},n.prototype.isWorldLocked=function(){return!!(this.m_world&&this.m_world.isLocked())},n.prototype.getWorld=function(){return this.m_world},n.prototype.getNext=function(){return this.m_next},n.prototype.setUserData=function(t){this.m_userData=t},n.prototype.getUserData=function(){return this.m_userData},n.prototype.getFixtureList=function(){return this.m_fixtureList},n.prototype.getJointList=function(){return this.m_jointList},n.prototype.getContactList=function(){return this.m_contactList},n.prototype.isStatic=function(){return this.m_type==_o},n.prototype.isDynamic=function(){return this.m_type==En},n.prototype.isKinematic=function(){return this.m_type==yp},n.prototype.setStatic=function(){return this.setType(_o),this},n.prototype.setDynamic=function(){return this.setType(En),this},n.prototype.setKinematic=function(){return this.setType(yp),this},n.prototype.getType=function(){return this.m_type},n.prototype.setType=function(t){if(this.isWorldLocked()!=!0&&this.m_type!=t){this.m_type=t,this.resetMassData(),this.m_type==_o&&(this.m_linearVelocity.setZero(),this.m_angularVelocity=0,this.m_sweep.forward(),this.synchronizeFixtures()),this.setAwake(!0),this.m_force.setZero(),this.m_torque=0;for(var e=this.m_contactList;e;){var i=e;e=e.next,this.m_world.destroyContact(i.contact)}this.m_contactList=null;for(var s=this.m_world.m_broadPhase,r=this.m_fixtureList;r;r=r.m_next)for(var o=0;o<r.m_proxyCount;++o)s.touchProxy(r.m_proxies[o].proxyId)}},n.prototype.isBullet=function(){return this.m_bulletFlag},n.prototype.setBullet=function(t){this.m_bulletFlag=!!t},n.prototype.isSleepingAllowed=function(){return this.m_autoSleepFlag},n.prototype.setSleepingAllowed=function(t){this.m_autoSleepFlag=!!t,this.m_autoSleepFlag==!1&&this.setAwake(!0)},n.prototype.isAwake=function(){return this.m_awakeFlag},n.prototype.setAwake=function(t){t?(this.m_awakeFlag=!0,this.m_sleepTime=0):(this.m_awakeFlag=!1,this.m_sleepTime=0,this.m_linearVelocity.setZero(),this.m_angularVelocity=0,this.m_force.setZero(),this.m_torque=0)},n.prototype.isActive=function(){return this.m_activeFlag},n.prototype.setActive=function(t){if(t!=this.m_activeFlag)if(this.m_activeFlag=!!t,this.m_activeFlag){for(var e=this.m_world.m_broadPhase,i=this.m_fixtureList;i;i=i.m_next)i.createProxies(e,this.m_xf);this.m_world.m_newFixture=!0}else{for(var e=this.m_world.m_broadPhase,i=this.m_fixtureList;i;i=i.m_next)i.destroyProxies(e);for(var s=this.m_contactList;s;){var r=s;s=s.next,this.m_world.destroyContact(r.contact)}this.m_contactList=null}},n.prototype.isFixedRotation=function(){return this.m_fixedRotationFlag},n.prototype.setFixedRotation=function(t){this.m_fixedRotationFlag!=t&&(this.m_fixedRotationFlag=!!t,this.m_angularVelocity=0,this.resetMassData())},n.prototype.getTransform=function(){return this.m_xf},n.prototype.setTransform=function(t,e){if(this.isWorldLocked()!=!0){typeof e=="number"?this.m_xf.setNum(t,e):this.m_xf.setTransform(t),this.m_sweep.setTransform(this.m_xf);for(var i=this.m_world.m_broadPhase,s=this.m_fixtureList;s;s=s.m_next)s.synchronize(i,this.m_xf,this.m_xf);this.setAwake(!0)}},n.prototype.synchronizeTransform=function(){this.m_sweep.getTransform(this.m_xf,1)},n.prototype.synchronizeFixtures=function(){this.m_sweep.getTransform(xp,0);for(var t=this.m_world.m_broadPhase,e=this.m_fixtureList;e;e=e.m_next)e.synchronize(t,xp,this.m_xf)},n.prototype.advance=function(t){this.m_sweep.advance(t),Y(this.m_sweep.c,this.m_sweep.c0),this.m_sweep.a=this.m_sweep.a0,this.m_sweep.getTransform(this.m_xf,1)},n.prototype.getPosition=function(){return this.m_xf.p},n.prototype.setPosition=function(t){this.setTransform(t,this.m_sweep.a)},n.prototype.getAngle=function(){return this.m_sweep.a},n.prototype.setAngle=function(t){this.setTransform(this.m_xf.p,t)},n.prototype.getWorldCenter=function(){return this.m_sweep.c},n.prototype.getLocalCenter=function(){return this.m_sweep.localCenter},n.prototype.getLinearVelocity=function(){return this.m_linearVelocity},n.prototype.getLinearVelocityFromWorldPoint=function(t){var e=x.sub(t,this.m_sweep.c);return x.add(this.m_linearVelocity,x.crossNumVec2(this.m_angularVelocity,e))},n.prototype.getLinearVelocityFromLocalPoint=function(t){return this.getLinearVelocityFromWorldPoint(this.getWorldPoint(t))},n.prototype.setLinearVelocity=function(t){this.m_type!=_o&&(x.dot(t,t)>0&&this.setAwake(!0),this.m_linearVelocity.setVec2(t))},n.prototype.getAngularVelocity=function(){return this.m_angularVelocity},n.prototype.setAngularVelocity=function(t){this.m_type!=_o&&(t*t>0&&this.setAwake(!0),this.m_angularVelocity=t)},n.prototype.getLinearDamping=function(){return this.m_linearDamping},n.prototype.setLinearDamping=function(t){this.m_linearDamping=t},n.prototype.getAngularDamping=function(){return this.m_angularDamping},n.prototype.setAngularDamping=function(t){this.m_angularDamping=t},n.prototype.getGravityScale=function(){return this.m_gravityScale},n.prototype.setGravityScale=function(t){this.m_gravityScale=t},n.prototype.getMass=function(){return this.m_mass},n.prototype.getInertia=function(){return this.m_I+this.m_mass*x.dot(this.m_sweep.localCenter,this.m_sweep.localCenter)},n.prototype.getMassData=function(t){t.mass=this.m_mass,t.I=this.getInertia(),Y(t.center,this.m_sweep.localCenter)},n.prototype.resetMassData=function(){if(this.m_mass=0,this.m_invMass=0,this.m_I=0,this.m_invI=0,qt(this.m_sweep.localCenter),this.isStatic()||this.isKinematic()){Y(this.m_sweep.c0,this.m_xf.p),Y(this.m_sweep.c,this.m_xf.p),this.m_sweep.a0=this.m_sweep.a;return}qt(mr);for(var t=this.m_fixtureList;t;t=t.m_next)if(t.m_density!=0){var e={mass:0,center:Z(0,0),I:0};t.getMassData(e),this.m_mass+=e.mass,Pn(mr,e.mass,e.center),this.m_I+=e.I}this.m_mass>0?(this.m_invMass=1/this.m_mass,Jt(mr,this.m_invMass,mr)):(this.m_mass=1,this.m_invMass=1),this.m_I>0&&this.m_fixedRotationFlag==!1?(this.m_I-=this.m_mass*ct(mr,mr),this.m_invI=1/this.m_I):(this.m_I=0,this.m_invI=0),Y(Ll,this.m_sweep.c),this.m_sweep.setLocalCenter(mr,this.m_xf),ie(Dl,this.m_sweep.c,Ll),Ki(Nl,this.m_angularVelocity,Dl),gn(this.m_linearVelocity,Nl)},n.prototype.setMassData=function(t){this.isWorldLocked()!=!0&&this.m_type==En&&(this.m_invMass=0,this.m_I=0,this.m_invI=0,this.m_mass=t.mass,this.m_mass<=0&&(this.m_mass=1),this.m_invMass=1/this.m_mass,t.I>0&&this.m_fixedRotationFlag==!1&&(this.m_I=t.I-this.m_mass*ct(t.center,t.center),this.m_invI=1/this.m_I),Y(Ll,this.m_sweep.c),this.m_sweep.setLocalCenter(t.center,this.m_xf),ie(Dl,this.m_sweep.c,Ll),Ki(Nl,this.m_angularVelocity,Dl),gn(this.m_linearVelocity,Nl))},n.prototype.applyForce=function(t,e,i){i===void 0&&(i=!0),this.m_type==En&&(i&&this.m_awakeFlag==!1&&this.setAwake(!0),this.m_awakeFlag&&(this.m_force.add(t),this.m_torque+=x.crossVec2Vec2(x.sub(e,this.m_sweep.c),t)))},n.prototype.applyForceToCenter=function(t,e){e===void 0&&(e=!0),this.m_type==En&&(e&&this.m_awakeFlag==!1&&this.setAwake(!0),this.m_awakeFlag&&this.m_force.add(t))},n.prototype.applyTorque=function(t,e){e===void 0&&(e=!0),this.m_type==En&&(e&&this.m_awakeFlag==!1&&this.setAwake(!0),this.m_awakeFlag&&(this.m_torque+=t))},n.prototype.applyLinearImpulse=function(t,e,i){i===void 0&&(i=!0),this.m_type==En&&(i&&this.m_awakeFlag==!1&&this.setAwake(!0),this.m_awakeFlag&&(this.m_linearVelocity.addMul(this.m_invMass,t),this.m_angularVelocity+=this.m_invI*x.crossVec2Vec2(x.sub(e,this.m_sweep.c),t)))},n.prototype.applyAngularImpulse=function(t,e){e===void 0&&(e=!0),this.m_type==En&&(e&&this.m_awakeFlag==!1&&this.setAwake(!0),this.m_awakeFlag&&(this.m_angularVelocity+=this.m_invI*t))},n.prototype.shouldCollide=function(t){if(this.m_type!=En&&t.m_type!=En)return!1;for(var e=this.m_jointList;e;e=e.next)if(e.other==t&&e.joint.m_collideConnected==!1)return!1;return!0},n.prototype._addFixture=function(t){if(this.isWorldLocked()==!0)return null;if(this.m_activeFlag){var e=this.m_world.m_broadPhase;t.createProxies(e,this.m_xf)}return t.m_next=this.m_fixtureList,this.m_fixtureList=t,t.m_density>0&&this.resetMassData(),this.m_world.m_newFixture=!0,t},n.prototype.createFixture=function(t,e){if(this.isWorldLocked()==!0)return null;var i=new rc(this,t,e);return this._addFixture(i),i},n.prototype.destroyFixture=function(t){if(this.isWorldLocked()!=!0){if(this.m_fixtureList===t)this.m_fixtureList=t.m_next;else for(var e=this.m_fixtureList;e!=null;){if(e.m_next===t){e.m_next=t.m_next;break}e=e.m_next}for(var i=this.m_contactList;i;){var s=i.contact;i=i.next;var r=s.getFixtureA(),o=s.getFixtureB();(t==r||t==o)&&this.m_world.destroyContact(s)}if(this.m_activeFlag){var a=this.m_world.m_broadPhase;t.destroyProxies(a)}t.m_body=null,t.m_next=null,this.m_world.publish("remove-fixture",t),this.resetMassData()}},n.prototype.getWorldPoint=function(t){return Ln.mulVec2(this.m_xf,t)},n.prototype.getWorldVector=function(t){return et.mulVec2(this.m_xf.q,t)},n.prototype.getLocalPoint=function(t){return Ln.mulTVec2(this.m_xf,t)},n.prototype.getLocalVector=function(t){return et.mulTVec2(this.m_xf.q,t)},n.STATIC="static",n.KINEMATIC="kinematic",n.DYNAMIC="dynamic",n})(),bp=(function(){function n(){this.other=null,this.joint=null,this.prev=null,this.next=null}return n})(),Ei=(function(){function n(t,e,i){this.m_type="unknown-joint",this.m_prev=null,this.m_next=null,this.m_edgeA=new bp,this.m_edgeB=new bp,this.m_islandFlag=!1,this.style={},this.appData={},e="bodyA"in t?t.bodyA:e,i="bodyB"in t?t.bodyB:i,this.m_bodyA=e,this.m_bodyB=i,this.m_collideConnected=!!t.collideConnected,this.m_userData=t.userData,typeof t.style=="object"&&t.style!==null&&(this.style=t.style)}return n.prototype.isActive=function(){return this.m_bodyA.isActive()&&this.m_bodyB.isActive()},n.prototype.getType=function(){return this.m_type},n.prototype.getBodyA=function(){return this.m_bodyA},n.prototype.getBodyB=function(){return this.m_bodyB},n.prototype.getNext=function(){return this.m_next},n.prototype.getUserData=function(){return this.m_userData},n.prototype.setUserData=function(t){this.m_userData=t},n.prototype.getCollideConnected=function(){return this.m_collideConnected},n.prototype.shiftOrigin=function(t){},n.prototype._resetAnchors=function(t){return this._reset(t)},n})(),qe={gjkCalls:0,gjkIters:0,gjkMaxIters:0,toiTime:0,toiMaxTime:0,toiCalls:0,toiIters:0,toiMaxIters:0,toiRootIters:0,toiMaxRootIters:0,toString:function(n){n=typeof n=="string"?n:`
`;var t="";for(var e in this)typeof this[e]!="function"&&typeof this[e]!="object"&&(t+=e+": "+this[e]+n);return t}},Sv=function(){return Date.now()},wv=function(n){return Date.now()-n},Mp={now:Sv,diff:wv},Tv=Math.max,Fl=Z(0,0),Ul=Z(0,0),$i=Z(0,0),Ol=Z(0,0),Ru=Z(0,0),Ev=Z(0,0),Cv=Z(0,0);qe.gjkCalls=0;qe.gjkIters=0;qe.gjkMaxIters=0;var Zu=(function(){function n(){this.proxyA=new Ir,this.proxyB=new Ir,this.transformA=Ln.identity(),this.transformB=Ln.identity(),this.useRadii=!1}return n.prototype.recycle=function(){this.proxyA.recycle(),this.proxyB.recycle(),this.transformA.setIdentity(),this.transformB.setIdentity(),this.useRadii=!1},n})(),Ku=(function(){function n(){this.pointA=Z(0,0),this.pointB=Z(0,0),this.distance=0,this.iterations=0}return n.prototype.recycle=function(){qt(this.pointA),qt(this.pointB),this.distance=0,this.iterations=0},n})(),ju=(function(){function n(){this.metric=0,this.indexA=[],this.indexB=[],this.count=0}return n.prototype.recycle=function(){this.metric=0,this.indexA.length=0,this.indexB.length=0,this.count=0},n})(),Dr=function(n,t,e){++qe.gjkCalls;var i=e.proxyA,s=e.proxyB,r=e.transformA,o=e.transformB;Cn.recycle(),Cn.readCache(t,i,r,s,o);for(var a=Cn.m_v,l=Ct.maxDistanceIterations,c=[],h=[],d=0,u=0;u<l;){d=Cn.m_count;for(var f=0;f<d;++f)c[f]=a[f].indexA,h[f]=a[f].indexB;if(Cn.solve(),Cn.m_count===3)break;var p=Cn.getSearchDirection();if(Cr(p)<Fi*Fi)break;var g=a[Cn.m_count];g.indexA=i.getSupport(go(Fl,r.q,Jt(Fl,-1,p))),ee(g.wA,r,i.getVertex(g.indexA)),g.indexB=s.getSupport(go(Fl,o.q,p)),ee(g.wB,o,s.getVertex(g.indexB)),ie(g.w,g.wB,g.wA),++u,++qe.gjkIters;for(var m=!1,f=0;f<d;++f)if(g.indexA===c[f]&&g.indexB===h[f]){m=!0;break}if(m)break;++Cn.m_count}if(qe.gjkMaxIters=Tv(qe.gjkMaxIters,u),Cn.getWitnessPoints(n.pointA,n.pointB),n.distance=pm(n.pointA,n.pointB),n.iterations=u,Cn.writeCache(t),e.useRadii){var _=i.m_radius,y=s.m_radius;if(n.distance>_+y&&n.distance>Fi)n.distance-=_+y,ie(Ul,n.pointB,n.pointA),Bn(Ul),Pn(n.pointA,_,Ul),Aa(n.pointB,y,Ul);else{var M=ie(Fl,n.pointA,n.pointB);Y(n.pointA,M),Y(n.pointB,M),n.distance=0}}},Ir=(function(){function n(){this.m_vertices=[],this.m_count=0,this.m_radius=0}return n.prototype.recycle=function(){this.m_vertices.length=0,this.m_count=0,this.m_radius=0},n.prototype.getVertexCount=function(){return this.m_count},n.prototype.getVertex=function(t){return this.m_vertices[t]},n.prototype.getSupport=function(t){for(var e=-1,i=-1/0,s=0;s<this.m_count;++s){var r=ct(this.m_vertices[s],t);r>i&&(e=s,i=r)}return e},n.prototype.getSupportVertex=function(t){return this.m_vertices[this.getSupport(t)]},n.prototype.set=function(t,e){t.computeDistanceProxy(this,e)},n.prototype.setVertices=function(t,e,i){this.m_vertices=t,this.m_count=e,this.m_radius=i},n})(),Iu=(function(){function n(){this.wA=Z(0,0),this.indexA=0,this.wB=Z(0,0),this.indexB=0,this.w=Z(0,0),this.a=0}return n.prototype.recycle=function(){this.indexA=0,this.indexB=0,qt(this.wA),qt(this.wB),qt(this.w),this.a=0},n.prototype.set=function(t){this.indexA=t.indexA,this.indexB=t.indexB,Y(this.wA,t.wA),Y(this.wB,t.wB),Y(this.w,t.w),this.a=t.a},n})(),kl=Z(0,0),da=Z(0,0),Rv=(function(){function n(){this.m_v1=new Iu,this.m_v2=new Iu,this.m_v3=new Iu,this.m_v=[this.m_v1,this.m_v2,this.m_v3]}return n.prototype.recycle=function(){this.m_v1.recycle(),this.m_v2.recycle(),this.m_v3.recycle(),this.m_count=0},n.prototype.toString=function(){return this.m_count===3?["+"+this.m_count,this.m_v1.a,this.m_v1.wA.x,this.m_v1.wA.y,this.m_v1.wB.x,this.m_v1.wB.y,this.m_v2.a,this.m_v2.wA.x,this.m_v2.wA.y,this.m_v2.wB.x,this.m_v2.wB.y,this.m_v3.a,this.m_v3.wA.x,this.m_v3.wA.y,this.m_v3.wB.x,this.m_v3.wB.y].toString():this.m_count===2?["+"+this.m_count,this.m_v1.a,this.m_v1.wA.x,this.m_v1.wA.y,this.m_v1.wB.x,this.m_v1.wB.y,this.m_v2.a,this.m_v2.wA.x,this.m_v2.wA.y,this.m_v2.wB.x,this.m_v2.wB.y].toString():this.m_count===1?["+"+this.m_count,this.m_v1.a,this.m_v1.wA.x,this.m_v1.wA.y,this.m_v1.wB.x,this.m_v1.wB.y].toString():"+"+this.m_count},n.prototype.readCache=function(t,e,i,s,r){this.m_count=t.count;for(var o=0;o<this.m_count;++o){var a=this.m_v[o];a.indexA=t.indexA[o],a.indexB=t.indexB[o];var l=e.getVertex(a.indexA),c=s.getVertex(a.indexB);ee(a.wA,i,l),ee(a.wB,r,c),ie(a.w,a.wB,a.wA),a.a=0}if(this.m_count>1){var h=t.metric,d=this.getMetric();(d<.5*h||2*h<d||d<Fi)&&(this.m_count=0)}if(this.m_count===0){var a=this.m_v[0];a.indexA=0,a.indexB=0;var l=e.getVertex(0),c=s.getVertex(0);ee(a.wA,i,l),ee(a.wB,r,c),ie(a.w,a.wB,a.wA),a.a=1,this.m_count=1}},n.prototype.writeCache=function(t){t.metric=this.getMetric(),t.count=this.m_count;for(var e=0;e<this.m_count;++e)t.indexA[e]=this.m_v[e].indexA,t.indexB[e]=this.m_v[e].indexB},n.prototype.getSearchDirection=function(){var t=this.m_v1,e=this.m_v2;switch(this.m_count){case 1:return gi(kl,-t.w.x,-t.w.y);case 2:{ie($i,e.w,t.w);var i=-le($i,t.w);return i>0?gi(kl,-$i.y,$i.x):gi(kl,$i.y,-$i.x)}default:return qt(kl)}},n.prototype.getClosestPoint=function(){var t=this.m_v1,e=this.m_v2;switch(this.m_count){case 0:return qt(da);case 1:return Y(da,t.w);case 2:return Ge(da,t.a,t.w,e.a,e.w);case 3:return qt(da);default:return qt(da)}},n.prototype.getWitnessPoints=function(t,e){var i=this.m_v1,s=this.m_v2,r=this.m_v3;switch(this.m_count){case 0:break;case 1:Y(t,i.wA),Y(e,i.wB);break;case 2:Ge(t,i.a,i.wA,s.a,s.wA),Ge(e,i.a,i.wB,s.a,s.wB);break;case 3:Kn(t,i.a,i.wA,s.a,s.wA,r.a,r.wA),Y(e,t);break}},n.prototype.getMetric=function(){switch(this.m_count){case 0:return 0;case 1:return 0;case 2:return pm(this.m_v1.w,this.m_v2.w);case 3:return le(ie(Ev,this.m_v2.w,this.m_v1.w),ie(Cv,this.m_v3.w,this.m_v1.w));default:return 0}},n.prototype.solve=function(){switch(this.m_count){case 1:break;case 2:this.solve2();break;case 3:this.solve3();break}},n.prototype.solve2=function(){var t=this.m_v1.w,e=this.m_v2.w;ie($i,e,t);var i=-ct(t,$i);if(i<=0){this.m_v1.a=1,this.m_count=1;return}var s=ct(e,$i);if(s<=0){this.m_v2.a=1,this.m_count=1,this.m_v1.set(this.m_v2);return}var r=1/(s+i);this.m_v1.a=s*r,this.m_v2.a=i*r,this.m_count=2},n.prototype.solve3=function(){var t=this.m_v1.w,e=this.m_v2.w,i=this.m_v3.w;ie($i,e,t);var s=ct(t,$i),r=ct(e,$i),o=r,a=-s;ie(Ol,i,t);var l=ct(t,Ol),c=ct(i,Ol),h=c,d=-l;ie(Ru,i,e);var u=ct(e,Ru),f=ct(i,Ru),p=f,g=-u,m=le($i,Ol),_=m*le(e,i),y=m*le(i,t),M=m*le(t,e);if(a<=0&&d<=0){this.m_v1.a=1,this.m_count=1;return}if(o>0&&a>0&&M<=0){var A=1/(o+a);this.m_v1.a=o*A,this.m_v2.a=a*A,this.m_count=2;return}if(h>0&&d>0&&y<=0){var w=1/(h+d);this.m_v1.a=h*w,this.m_v3.a=d*w,this.m_count=2,this.m_v2.set(this.m_v3);return}if(o<=0&&g<=0){this.m_v2.a=1,this.m_count=1,this.m_v1.set(this.m_v2);return}if(h<=0&&p<=0){this.m_v3.a=1,this.m_count=1,this.m_v1.set(this.m_v3);return}if(p>0&&g>0&&_<=0){var S=1/(p+g);this.m_v2.a=p*S,this.m_v3.a=g*S,this.m_count=2,this.m_v1.set(this.m_v3);return}var v=1/(_+y+M);this.m_v1.a=_*v,this.m_v2.a=y*v,this.m_v3.a=M*v,this.m_count=3},n})(),Cn=new Rv,_r=new Zu,Ap=new ju,Pu=new Ku,ym=function(n,t,e,i,s,r){return _r.recycle(),_r.proxyA.set(n,t),_r.proxyB.set(e,i),sc(_r.transformA,s),sc(_r.transformB,r),_r.useRadii=!0,Pu.recycle(),Ap.recycle(),Dr(Pu,Ap,_r),Pu.distance<10*Fi};Dr.testOverlap=ym;Dr.Input=Zu;Dr.Output=Ku;Dr.Proxy=Ir;Dr.Cache=ju;var OS=(function(){function n(){this.proxyA=new Ir,this.proxyB=new Ir,this.transformA=Ln.identity(),this.transformB=Ln.identity(),this.translationB=x.zero()}return n.prototype.recycle=function(){this.proxyA.recycle(),this.proxyB.recycle(),this.transformA.setIdentity(),this.transformB.setIdentity(),qt(this.translationB)},n})();var Iv=Math.abs,Vl=Math.max,xm=(function(){function n(){this.proxyA=new Ir,this.proxyB=new Ir,this.sweepA=new vo,this.sweepB=new vo}return n.prototype.recycle=function(){this.proxyA.recycle(),this.proxyB.recycle(),this.sweepA.recycle(),this.sweepB.recycle(),this.tMax=-1},n})(),vn;(function(n){n[n.e_unset=-1]="e_unset",n[n.e_unknown=0]="e_unknown",n[n.e_failed=1]="e_failed",n[n.e_overlapped=2]="e_overlapped",n[n.e_touching=3]="e_touching",n[n.e_separated=4]="e_separated"})(vn||(vn={}));var bm=(function(){function n(){this.state=vn.e_unset,this.t=-1}return n.prototype.recycle=function(){this.state=vn.e_unset,this.t=-1},n})();qe.toiTime=0;qe.toiMaxTime=0;qe.toiCalls=0;qe.toiIters=0;qe.toiMaxIters=0;qe.toiRootIters=0;qe.toiMaxRootIters=0;var io=new Zu,Bu=new Ku,Lu=new ju,Wi=Br(0,0,0),qi=Br(0,0,0),pa=Z(0,0),Xn=Z(0,0),dn=Z(0,0),Hi=Z(0,0),zl=Z(0,0),Gl=Z(0,0),Hl=Z(0,0),Wl=Z(0,0),Qu=function(n,t){var e=Mp.now();++qe.toiCalls,n.state=vn.e_unknown,n.t=t.tMax;var i=t.proxyA,s=t.proxyB,r=t.sweepA,o=t.sweepB;r.normalize(),o.normalize();var a=t.tMax,l=i.m_radius+s.m_radius,c=Vl(Ct.linearSlop,l-3*Ct.linearSlop),h=.25*Ct.linearSlop,d=0,u=Ct.maxTOIIterations,f=0;for(Lu.recycle(),io.proxyA.setVertices(i.m_vertices,i.m_count,i.m_radius),io.proxyB.setVertices(s.m_vertices,s.m_count,s.m_radius),io.useRadii=!1;;){if(r.getTransform(Wi,d),o.getTransform(qi,d),sc(io.transformA,Wi),sc(io.transformB,qi),Dr(Bu,Lu,io),Bu.distance<=0){n.state=vn.e_overlapped,n.t=0;break}if(Bu.distance<c+h){n.state=vn.e_touching,n.t=d;break}ma.initialize(Lu,i,r,s,o,d);for(var p=!1,g=a,m=0;;){var _=ma.findMinSeparation(g);if(_>c+h){n.state=vn.e_separated,n.t=a,p=!0;break}if(_>c-h){d=g;break}var y=ma.evaluate(d);if(y<c-h){n.state=vn.e_failed,n.t=d,p=!0;break}if(y<=c+h){n.state=vn.e_touching,n.t=d,p=!0;break}for(var M=0,A=d,w=g;;){var S=void 0;M&1?S=A+(c-y)*(w-A)/(_-y):S=.5*(A+w),++M,++qe.toiRootIters;var v=ma.evaluate(S);if(Iv(v-c)<h){g=S;break}if(v>c?(A=S,y=v):(w=S,_=v),M===50)break}if(qe.toiMaxRootIters=Vl(qe.toiMaxRootIters,M),++m,m===Ct.maxPolygonVertices)break}if(++f,++qe.toiIters,p)break;if(f===u){n.state=vn.e_failed,n.t=d;break}}qe.toiMaxIters=Vl(qe.toiMaxIters,f);var b=Mp.diff(e);qe.toiMaxTime=Vl(qe.toiMaxTime,b),qe.toiTime+=b,ma.recycle()},jn;(function(n){n[n.e_unset=-1]="e_unset",n[n.e_points=1]="e_points",n[n.e_faceA=2]="e_faceA",n[n.e_faceB=3]="e_faceB"})(jn||(jn={}));var Pv=(function(){function n(){this.m_proxyA=null,this.m_proxyB=null,this.m_sweepA=null,this.m_sweepB=null,this.m_type=jn.e_unset,this.m_localPoint=Z(0,0),this.m_axis=Z(0,0),this.indexA=-1,this.indexB=-1}return n.prototype.recycle=function(){this.m_proxyA=null,this.m_proxyB=null,this.m_sweepA=null,this.m_sweepB=null,this.m_type=jn.e_unset,qt(this.m_localPoint),qt(this.m_axis),this.indexA=-1,this.indexB=-1},n.prototype.initialize=function(t,e,i,s,r,o){var a=t.count;if(this.m_proxyA=e,this.m_proxyB=s,this.m_sweepA=i,this.m_sweepB=r,this.m_sweepA.getTransform(Wi,o),this.m_sweepB.getTransform(qi,o),a===1){this.m_type=jn.e_points;var l=this.m_proxyA.getVertex(t.indexA[0]),c=this.m_proxyB.getVertex(t.indexB[0]);ee(Xn,Wi,l),ee(dn,qi,c),ie(this.m_axis,dn,Xn);var h=mv(this.m_axis);return h}else if(t.indexA[0]===t.indexA[1]){this.m_type=jn.e_faceB;var d=s.getVertex(t.indexB[0]),u=s.getVertex(t.indexB[1]);Er(this.m_axis,ie(pa,u,d),1),Bn(this.m_axis),yn(Hi,qi.q,this.m_axis),Ge(this.m_localPoint,.5,d,.5,u),ee(dn,qi,this.m_localPoint);var f=e.getVertex(t.indexA[0]),p=Ln.mulVec2(Wi,f),h=ct(p,Hi)-ct(dn,Hi);return h<0&&(Ta(this.m_axis),h=-h),h}else{this.m_type=jn.e_faceA;var g=this.m_proxyA.getVertex(t.indexA[0]),m=this.m_proxyA.getVertex(t.indexA[1]);Er(this.m_axis,ie(pa,m,g),1),Bn(this.m_axis),yn(Hi,Wi.q,this.m_axis),Ge(this.m_localPoint,.5,g,.5,m),ee(Xn,Wi,this.m_localPoint);var _=this.m_proxyB.getVertex(t.indexB[0]);ee(dn,qi,_);var h=ct(dn,Hi)-ct(Xn,Hi);return h<0&&(Ta(this.m_axis),h=-h),h}},n.prototype.compute=function(t,e){switch(this.m_sweepA.getTransform(Wi,e),this.m_sweepB.getTransform(qi,e),this.m_type){case jn.e_points:{t&&(go(zl,Wi.q,this.m_axis),go(Gl,qi.q,Jt(pa,-1,this.m_axis)),this.indexA=this.m_proxyA.getSupport(zl),this.indexB=this.m_proxyB.getSupport(Gl)),Y(Hl,this.m_proxyA.getVertex(this.indexA)),Y(Wl,this.m_proxyB.getVertex(this.indexB)),ee(Xn,Wi,Hl),ee(dn,qi,Wl);var i=ct(dn,this.m_axis)-ct(Xn,this.m_axis);return i}case jn.e_faceA:{yn(Hi,Wi.q,this.m_axis),ee(Xn,Wi,this.m_localPoint),t&&(go(Gl,qi.q,Jt(pa,-1,Hi)),this.indexA=-1,this.indexB=this.m_proxyB.getSupport(Gl)),Y(Wl,this.m_proxyB.getVertex(this.indexB)),ee(dn,qi,Wl);var i=ct(dn,Hi)-ct(Xn,Hi);return i}case jn.e_faceB:{yn(Hi,qi.q,this.m_axis),ee(dn,qi,this.m_localPoint),t&&(go(zl,Wi.q,Jt(pa,-1,Hi)),this.indexB=-1,this.indexA=this.m_proxyA.getSupport(zl)),Y(Hl,this.m_proxyA.getVertex(this.indexA)),ee(Xn,Wi,Hl);var i=ct(Xn,Hi)-ct(dn,Hi);return i}default:return t&&(this.indexA=-1,this.indexB=-1),0}},n.prototype.findMinSeparation=function(t){return this.compute(!0,t)},n.prototype.evaluate=function(t){return this.compute(!1,t)},n})(),ma=new Pv;Qu.Input=xm;Qu.Output=bm;var Sp=Math.abs,wp=Math.sqrt,ql=Math.min,tf=(function(){function n(){this.dt=0,this.inv_dt=0,this.velocityIterations=0,this.positionIterations=0,this.warmStarting=!1,this.blockSolve=!0,this.inv_dt0=0,this.dtRatio=1}return n.prototype.reset=function(t){this.dt>0&&(this.inv_dt0=this.inv_dt),this.dt=t,this.inv_dt=t==0?0:1/t,this.dtRatio=t*this.inv_dt0},n})(),no=new tf,ps=Z(0,0),xi=Z(0,0),Xl=Z(0,0),so=new xm,Du=new bm,Tp=new vo,Ep=new vo,Cp=new vo,Bv=(function(){function n(t){this.contact=t,this.normals=[],this.tangents=[]}return n.prototype.recycle=function(){this.normals.length=0,this.tangents.length=0},Object.defineProperty(n.prototype,"normalImpulses",{get:function(){var t=this.contact,e=this.normals;e.length=0;for(var i=0;i<t.v_points.length;++i)e.push(t.v_points[i].normalImpulse);return e},enumerable:!1,configurable:!0}),Object.defineProperty(n.prototype,"tangentImpulses",{get:function(){var t=this.contact,e=this.tangents;e.length=0;for(var i=0;i<t.v_points.length;++i)e.push(t.v_points[i].tangentImpulse);return e},enumerable:!1,configurable:!0}),n})(),Mm=(function(){function n(t){this.m_world=t,this.m_stack=[],this.m_bodies=[],this.m_contacts=[],this.m_joints=[]}return n.prototype.clear=function(){this.m_stack.length=0,this.m_bodies.length=0,this.m_contacts.length=0,this.m_joints.length=0},n.prototype.addBody=function(t){this.m_bodies.push(t)},n.prototype.addContact=function(t){this.m_contacts.push(t)},n.prototype.addJoint=function(t){this.m_joints.push(t)},n.prototype.solveWorld=function(t){for(var e=this.m_world,i=e.m_bodyList;i;i=i.m_next)i.m_islandFlag=!1;for(var s=e.m_contactList;s;s=s.m_next)s.m_islandFlag=!1;for(var r=e.m_jointList;r;r=r.m_next)r.m_islandFlag=!1;for(var o=this.m_stack,a=e.m_bodyList;a;a=a.m_next)if(!a.m_islandFlag&&!(a.isAwake()==!1||a.isActive()==!1)&&!a.isStatic()){for(this.clear(),o.push(a),a.m_islandFlag=!0;o.length>0;){var i=o.pop();if(this.addBody(i),i.m_awakeFlag=!0,!i.isStatic()){for(var l=i.m_contactList;l;l=l.next){var c=l.contact;if(!c.m_islandFlag&&!(c.isEnabled()==!1||c.isTouching()==!1)){var h=c.m_fixtureA.m_isSensor,d=c.m_fixtureB.m_isSensor;if(!(h||d)){this.addContact(c),c.m_islandFlag=!0;var u=l.other;u.m_islandFlag||(o.push(u),u.m_islandFlag=!0)}}}for(var f=i.m_jointList;f;f=f.next)if(f.joint.m_islandFlag!=!0){var u=f.other;u.isActive()!=!1&&(this.addJoint(f.joint),f.joint.m_islandFlag=!0,!u.m_islandFlag&&(o.push(u),u.m_islandFlag=!0))}}}this.solveIsland(t);for(var p=0;p<this.m_bodies.length;++p){var i=this.m_bodies[p];i.isStatic()&&(i.m_islandFlag=!1)}}},n.prototype.solveIsland=function(t){for(var e=this.m_world,i=e.m_gravity,s=e.m_allowSleep,r=t.dt,o=0;o<this.m_bodies.length;++o){var a=this.m_bodies[o];Y(ps,a.m_sweep.c);var l=a.m_sweep.a;Y(xi,a.m_linearVelocity);var c=a.m_angularVelocity;Y(a.m_sweep.c0,a.m_sweep.c),a.m_sweep.a0=a.m_sweep.a,a.isDynamic()&&(Pn(xi,r*a.m_gravityScale,i),Pn(xi,r*a.m_invMass,a.m_force),c+=r*a.m_invI*a.m_torque,Jt(xi,1/(1+r*a.m_linearDamping),xi),c*=1/(1+r*a.m_angularDamping)),Y(a.c_position.c,ps),a.c_position.a=l,Y(a.c_velocity.v,xi),a.c_velocity.w=c}for(var o=0;o<this.m_contacts.length;++o){var h=this.m_contacts[o];h.initConstraint(t)}for(var o=0;o<this.m_contacts.length;++o){var h=this.m_contacts[o];h.initVelocityConstraint(t)}if(t.warmStarting)for(var o=0;o<this.m_contacts.length;++o){var h=this.m_contacts[o];h.warmStartConstraint(t)}for(var o=0;o<this.m_joints.length;++o){var d=this.m_joints[o];d.initVelocityConstraints(t)}for(var o=0;o<t.velocityIterations;++o){for(var u=0;u<this.m_joints.length;++u){var d=this.m_joints[u];d.solveVelocityConstraints(t)}for(var u=0;u<this.m_contacts.length;++u){var h=this.m_contacts[u];h.solveVelocityConstraint(t)}}for(var o=0;o<this.m_contacts.length;++o){var h=this.m_contacts[o];h.storeConstraintImpulses(t)}for(var o=0;o<this.m_bodies.length;++o){var a=this.m_bodies[o];Y(ps,a.c_position.c);var l=a.c_position.a;Y(xi,a.c_velocity.v);var c=a.c_velocity.w;Jt(Xl,r,xi);var f=Cr(Xl);if(f>Ct.maxTranslationSquared){var p=Ct.maxTranslation/wp(f);up(xi,p)}var g=r*c;if(g*g>Ct.maxRotationSquared){var p=Ct.maxRotation/Sp(g);c*=p}Pn(ps,r,xi),l+=r*c,Y(a.c_position.c,ps),a.c_position.a=l,Y(a.c_velocity.v,xi),a.c_velocity.w=c}for(var m=!1,o=0;o<t.positionIterations;++o){for(var _=0,u=0;u<this.m_contacts.length;++u){var h=this.m_contacts[u],y=h.solvePositionConstraint(t);_=ql(_,y)}for(var M=_>=-3*Ct.linearSlop,A=!0,u=0;u<this.m_joints.length;++u){var d=this.m_joints[u],w=d.solvePositionConstraints(t);A=A&&w}if(M&&A){m=!0;break}}for(var o=0;o<this.m_bodies.length;++o){var a=this.m_bodies[o];Y(a.m_sweep.c,a.c_position.c),a.m_sweep.a=a.c_position.a,Y(a.m_linearVelocity,a.c_velocity.v),a.m_angularVelocity=a.c_velocity.w,a.synchronizeTransform()}if(this.postSolveIsland(),s){for(var S=1/0,v=Ct.linearSleepToleranceSqr,b=Ct.angularSleepToleranceSqr,o=0;o<this.m_bodies.length;++o){var a=this.m_bodies[o];a.isStatic()||(a.m_autoSleepFlag==!1||a.m_angularVelocity*a.m_angularVelocity>b||Cr(a.m_linearVelocity)>v?(a.m_sleepTime=0,S=0):(a.m_sleepTime+=r,S=ql(S,a.m_sleepTime)))}if(S>=Ct.timeToSleep&&m)for(var o=0;o<this.m_bodies.length;++o){var a=this.m_bodies[o];a.setAwake(!1)}}},n.prototype.solveWorldTOI=function(t){var e=this.m_world;if(e.m_stepComplete){for(var i=e.m_bodyList;i;i=i.m_next)i.m_islandFlag=!1,i.m_sweep.alpha0=0;for(var s=e.m_contactList;s;s=s.m_next)s.m_toiFlag=!1,s.m_islandFlag=!1,s.m_toiCount=0,s.m_toi=1}for(;;){for(var r=null,o=1,a=e.m_contactList;a;a=a.m_next)if(a.isEnabled()!=!1&&!(a.m_toiCount>Ct.maxSubSteps)){var l=1;if(a.m_toiFlag)l=a.m_toi;else{var c=a.getFixtureA(),h=a.getFixtureB();if(c.isSensor()||h.isSensor())continue;var d=c.getBody(),u=h.getBody(),f=d.isAwake()&&!d.isStatic(),p=u.isAwake()&&!u.isStatic();if(f==!1&&p==!1)continue;var g=d.isBullet()||!d.isDynamic(),m=u.isBullet()||!u.isDynamic();if(g==!1&&m==!1)continue;var _=d.m_sweep.alpha0;d.m_sweep.alpha0<u.m_sweep.alpha0?(_=u.m_sweep.alpha0,d.m_sweep.advance(_)):u.m_sweep.alpha0<d.m_sweep.alpha0&&(_=d.m_sweep.alpha0,u.m_sweep.advance(_));var y=a.getChildIndexA(),M=a.getChildIndexB();so.proxyA.set(c.getShape(),y),so.proxyB.set(h.getShape(),M),so.sweepA.set(d.m_sweep),so.sweepB.set(u.m_sweep),so.tMax=1,Qu(Du,so);var A=Du.t;Du.state==vn.e_touching?l=ql(_+(1-_)*A,1):l=1,a.m_toi=l,a.m_toiFlag=!0}l<o&&(r=a,o=l)}if(r==null||1-10*Fi<o){e.m_stepComplete=!0;break}var w=r.getFixtureA(),S=r.getFixtureB(),v=w.getBody(),b=S.getBody();if(Ep.set(v.m_sweep),Cp.set(b.m_sweep),v.advance(o),b.advance(o),r.update(e),r.m_toiFlag=!1,++r.m_toiCount,r.isEnabled()==!1||r.isTouching()==!1){r.setEnabled(!1),v.m_sweep.set(Ep),b.m_sweep.set(Cp),v.synchronizeTransform(),b.synchronizeTransform();continue}v.setAwake(!0),b.setAwake(!0),this.clear(),this.addBody(v),this.addBody(b),this.addContact(r),v.m_islandFlag=!0,b.m_islandFlag=!0,r.m_islandFlag=!0;for(var I=[v,b],C=0;C<I.length;++C){var B=I[C];if(B.isDynamic())for(var P=B.m_contactList;P;P=P.next){var L=P.contact;if(!L.m_islandFlag){var U=P.other;if(!(U.isDynamic()&&!B.isBullet()&&!U.isBullet())){var G=L.m_fixtureA.m_isSensor,F=L.m_fixtureB.m_isSensor;if(!(G||F)){if(Tp.set(U.m_sweep),U.m_islandFlag==!1&&U.advance(o),L.update(e),L.isEnabled()==!1||L.isTouching()==!1){U.m_sweep.set(Tp),U.synchronizeTransform();continue}L.m_islandFlag=!0,this.addContact(L),!U.m_islandFlag&&(U.m_islandFlag=!0,U.isStatic()||U.setAwake(!0),this.addBody(U))}}}}}no.reset((1-o)*t.dt),no.dtRatio=1,no.positionIterations=20,no.velocityIterations=t.velocityIterations,no.warmStarting=!1,this.solveIslandTOI(no,v,b);for(var C=0;C<this.m_bodies.length;++C){var B=this.m_bodies[C];if(B.m_islandFlag=!1,!!B.isDynamic()){B.synchronizeFixtures();for(var P=B.m_contactList;P;P=P.next)P.contact.m_toiFlag=!1,P.contact.m_islandFlag=!1}}if(e.findNewContacts(),e.m_subStepping){e.m_stepComplete=!1;break}}},n.prototype.solveIslandTOI=function(t,e,i){for(var h=0;h<this.m_bodies.length;++h){var s=this.m_bodies[h];Y(s.c_position.c,s.m_sweep.c),s.c_position.a=s.m_sweep.a,Y(s.c_velocity.v,s.m_linearVelocity),s.c_velocity.w=s.m_angularVelocity}for(var h=0;h<this.m_contacts.length;++h){var r=this.m_contacts[h];r.initConstraint(t)}for(var h=0;h<t.positionIterations;++h){for(var o=0,a=0;a<this.m_contacts.length;++a){var r=this.m_contacts[a],l=r.solvePositionConstraintTOI(t,e,i);o=ql(o,l)}var c=o>=-1.5*Ct.linearSlop;if(c)break}var h;Y(e.m_sweep.c0,e.c_position.c),e.m_sweep.a0=e.c_position.a,Y(i.m_sweep.c0,i.c_position.c),i.m_sweep.a0=i.c_position.a;for(var h=0;h<this.m_contacts.length;++h){var r=this.m_contacts[h];r.initVelocityConstraint(t)}for(var h=0;h<t.velocityIterations;++h)for(var a=0;a<this.m_contacts.length;++a){var r=this.m_contacts[a];r.solveVelocityConstraint(t)}for(var d=t.dt,h=0;h<this.m_bodies.length;++h){var s=this.m_bodies[h];Y(ps,s.c_position.c);var u=s.c_position.a;Y(xi,s.c_velocity.v);var f=s.c_velocity.w;Jt(Xl,d,xi);var p=Cr(Xl);if(p>Ct.maxTranslationSquared){var g=Ct.maxTranslation/wp(p);up(xi,g)}var m=d*f;if(m*m>Ct.maxRotationSquared){var g=Ct.maxRotation/Sp(m);f*=g}Pn(ps,d,xi),u+=d*f,Y(s.c_position.c,ps),s.c_position.a=u,Y(s.c_velocity.v,xi),s.c_velocity.w=f,Y(s.m_sweep.c,ps),s.m_sweep.a=u,Y(s.m_linearVelocity,xi),s.m_angularVelocity=f,s.synchronizeTransform()}this.postSolveIsland()},n.prototype.postSolveIsland=function(){for(var t=0;t<this.m_contacts.length;++t){var e=this.m_contacts[t];this.m_world.postSolve(e,e.m_impulse)}},n})();Mm.TimeStep=tf;var Dn=(function(){function n(t,e,i,s){typeof t=="object"&&t!==null?(this.ex=x.clone(t),this.ey=x.clone(e)):typeof t=="number"?(this.ex=x.neo(t,i),this.ey=x.neo(e,s)):(this.ex=x.zero(),this.ey=x.zero())}return n.prototype.toString=function(){return JSON.stringify(this)},n.isValid=function(t){return t===null||typeof t>"u"?!1:x.isValid(t.ex)&&x.isValid(t.ey)},n.assert=function(t){},n.prototype.set=function(t,e,i,s){typeof t=="number"&&typeof e=="number"&&typeof i=="number"&&typeof s=="number"?(this.ex.setNum(t,i),this.ey.setNum(e,s)):typeof t=="object"&&typeof e=="object"?(this.ex.setVec2(t),this.ey.setVec2(e)):typeof t=="object"&&(this.ex.setVec2(t.ex),this.ey.setVec2(t.ey))},n.prototype.setIdentity=function(){this.ex.x=1,this.ey.x=0,this.ex.y=0,this.ey.y=1},n.prototype.setZero=function(){this.ex.x=0,this.ey.x=0,this.ex.y=0,this.ey.y=0},n.prototype.getInverse=function(){var t=this.ex.x,e=this.ey.x,i=this.ex.y,s=this.ey.y,r=t*s-e*i;r!==0&&(r=1/r);var o=new n;return o.ex.x=r*s,o.ey.x=-r*e,o.ex.y=-r*i,o.ey.y=r*t,o},n.prototype.solve=function(t){var e=this.ex.x,i=this.ey.x,s=this.ex.y,r=this.ey.y,o=e*r-i*s;o!==0&&(o=1/o);var a=x.zero();return a.x=o*(r*t.x-i*t.y),a.y=o*(e*t.y-s*t.x),a},n.mul=function(t,e){if(e&&"x"in e&&"y"in e){var i=t.ex.x*e.x+t.ey.x*e.y,s=t.ex.y*e.x+t.ey.y*e.y;return x.neo(i,s)}else if(e&&"ex"in e&&"ey"in e){var r=t.ex.x*e.ex.x+t.ey.x*e.ex.y,o=t.ex.x*e.ey.x+t.ey.x*e.ey.y,a=t.ex.y*e.ex.x+t.ey.y*e.ex.y,l=t.ex.y*e.ey.x+t.ey.y*e.ey.y;return new n(r,o,a,l)}},n.mulVec2=function(t,e){var i=t.ex.x*e.x+t.ey.x*e.y,s=t.ex.y*e.x+t.ey.y*e.y;return x.neo(i,s)},n.mulMat22=function(t,e){var i=t.ex.x*e.ex.x+t.ey.x*e.ex.y,s=t.ex.x*e.ey.x+t.ey.x*e.ey.y,r=t.ex.y*e.ex.x+t.ey.y*e.ex.y,o=t.ex.y*e.ey.x+t.ey.y*e.ey.y;return new n(i,s,r,o)},n.mulT=function(t,e){if(e&&"x"in e&&"y"in e)return x.neo(x.dot(e,t.ex),x.dot(e,t.ey));if(e&&"ex"in e&&"ey"in e){var i=x.neo(x.dot(t.ex,e.ex),x.dot(t.ey,e.ex)),s=x.neo(x.dot(t.ex,e.ey),x.dot(t.ey,e.ey));return new n(i,s)}},n.mulTVec2=function(t,e){return x.neo(x.dot(e,t.ex),x.dot(e,t.ey))},n.mulTMat22=function(t,e){var i=x.neo(x.dot(t.ex,e.ex),x.dot(t.ey,e.ex)),s=x.neo(x.dot(t.ex,e.ey),x.dot(t.ey,e.ey));return new n(i,s)},n.abs=function(t){return new n(x.abs(t.ex),x.abs(t.ey))},n.add=function(t,e){return new n(x.add(t.ex,e.ex),x.add(t.ey,e.ey))},n})(),Lv=Math.sqrt,Nu=Z(0,0),Fu=Z(0,0),_a=Z(0,0),ms=Z(0,0),_s=Z(0,0),Uu=Z(0,0),Yl=Z(0,0),zs=Z(0,0),Xe;(function(n){n[n.e_unset=-1]="e_unset",n[n.e_circles=0]="e_circles",n[n.e_faceA=1]="e_faceA",n[n.e_faceB=2]="e_faceB"})(Xe||(Xe={}));var ye;(function(n){n[n.e_unset=-1]="e_unset",n[n.e_vertex=0]="e_vertex",n[n.e_face=1]="e_face"})(ye||(ye={}));var Tr;(function(n){n[n.nullState=0]="nullState",n[n.addState=1]="addState",n[n.persistState=2]="persistState",n[n.removeState=3]="removeState"})(Tr||(Tr={}));var ji=(function(){function n(){this.v=Z(0,0),this.id=new Sm}return n.prototype.set=function(t){Y(this.v,t.v),this.id.set(t.id)},n.prototype.recycle=function(){qt(this.v),this.id.recycle()},n})(),Am=(function(){function n(){this.localNormal=Z(0,0),this.localPoint=Z(0,0),this.points=[new Rp,new Rp],this.pointCount=0}return n.prototype.set=function(t){this.type=t.type,Y(this.localNormal,t.localNormal),Y(this.localPoint,t.localPoint),this.pointCount=t.pointCount,this.points[0].set(t.points[0]),this.points[1].set(t.points[1])},n.prototype.recycle=function(){this.type=Xe.e_unset,qt(this.localNormal),qt(this.localPoint),this.pointCount=0,this.points[0].recycle(),this.points[1].recycle()},n.prototype.getWorldManifold=function(t,e,i,s,r){if(this.pointCount==0)return t;t=t||new wm,t.pointCount=this.pointCount;var o=t.normal,a=t.points,l=t.separations;switch(this.type){case Xe.e_circles:{gi(o,1,0);var c=this.points[0];ee(Nu,e,this.localPoint),ee(Fu,s,c.localPoint),ie(Uu,Fu,Nu);var h=Cr(Uu);if(h>Fi*Fi){var d=Lv(h);Jt(o,1/d,Uu)}Ge(ms,1,Nu,i,o),Ge(_s,1,Fu,-r,o),Ge(a[0],.5,ms,.5,_s),l[0]=ct(ie(_a,_s,ms),o);break}case Xe.e_faceA:{yn(o,e.q,this.localNormal),ee(Yl,e,this.localPoint);for(var u=0;u<this.pointCount;++u){var c=this.points[u];ee(zs,s,c.localPoint),Ge(ms,1,zs,i-ct(ie(_a,zs,Yl),o),o),Ge(_s,1,zs,-r,o),Ge(a[u],.5,ms,.5,_s),l[u]=ct(ie(_a,_s,ms),o)}break}case Xe.e_faceB:{yn(o,s.q,this.localNormal),ee(Yl,s,this.localPoint);for(var u=0;u<this.pointCount;++u){var c=this.points[u];ee(zs,e,c.localPoint),Ge(_s,1,zs,r-ct(ie(_a,zs,Yl),o),o),Ge(ms,1,zs,-i,o),Ge(a[u],.5,ms,.5,_s),l[u]=ct(ie(_a,ms,_s),o)}Ta(o);break}}return t},n.clipSegmentToLine=Ea,n.ClipVertex=ji,n.getPointStates=Dv,n.PointState=Tr,n})(),Rp=(function(){function n(){this.localPoint=Z(0,0),this.normalImpulse=0,this.tangentImpulse=0,this.id=new Sm}return n.prototype.set=function(t){Y(this.localPoint,t.localPoint),this.normalImpulse=t.normalImpulse,this.tangentImpulse=t.tangentImpulse,this.id.set(t.id)},n.prototype.recycle=function(){qt(this.localPoint),this.normalImpulse=0,this.tangentImpulse=0,this.id.recycle()},n})(),Sm=(function(){function n(){this.key=-1,this.indexA=-1,this.indexB=-1,this.typeA=ye.e_unset,this.typeB=ye.e_unset}return n.prototype.setFeatures=function(t,e,i,s){this.indexA=t,this.indexB=i,this.typeA=e,this.typeB=s,this.key=this.indexA+this.indexB*4+this.typeA*16+this.typeB*64},n.prototype.set=function(t){this.indexA=t.indexA,this.indexB=t.indexB,this.typeA=t.typeA,this.typeB=t.typeB,this.key=this.indexA+this.indexB*4+this.typeA*16+this.typeB*64},n.prototype.swapFeatures=function(){var t=this.indexA,e=this.indexB,i=this.typeA,s=this.typeB;this.indexA=e,this.indexB=t,this.typeA=s,this.typeB=i,this.key=this.indexA+this.indexB*4+this.typeA*16+this.typeB*64},n.prototype.recycle=function(){this.indexA=0,this.indexB=0,this.typeA=ye.e_unset,this.typeB=ye.e_unset,this.key=-1},n})(),wm=(function(){function n(){this.normal=Z(0,0),this.points=[Z(0,0),Z(0,0)],this.separations=[0,0],this.pointCount=0}return n.prototype.recycle=function(){qt(this.normal),qt(this.points[0]),qt(this.points[1]),this.separations[0]=0,this.separations[1]=0,this.pointCount=0},n})();function Dv(n,t,e,i){for(var s=0;s<e.pointCount;++s){var r=e.points[s].id;n[s]=Tr.removeState;for(var o=0;o<i.pointCount;++o)if(i.points[o].id.key===r.key){n[s]=Tr.persistState;break}}for(var s=0;s<i.pointCount;++s){var r=i.points[s].id;t[s]=Tr.addState;for(var o=0;o<e.pointCount;++o)if(e.points[o].id.key===r.key){t[s]=Tr.persistState;break}}}function Ea(n,t,e,i,s){var r=0,o=ct(e,t[0].v)-i,a=ct(e,t[1].v)-i;if(o<=0&&n[r++].set(t[0]),a<=0&&n[r++].set(t[1]),o*a<0){var l=o/(o-a);Ge(n[r].v,1-l,t[0].v,l,t[1].v),n[r].id.setFeatures(s,ye.e_vertex,t[0].id.indexB,ye.e_face),++r}return r}var Nv=Math.sqrt,Fv=Math.max,Uv=Math.min,Ip=new Sa({create:function(){return new Qn},release:function(n){n.recycle()}}),ro=new Am,Jl=new wm,Pp=(function(){function n(t){this.prev=null,this.next=null,this.other=null,this.contact=t}return n.prototype.recycle=function(){this.prev=null,this.next=null,this.other=null},n})();function Bp(n,t){return Nv(n*t)}function Lp(n,t){return n>t?n:t}var gr=[],Dp=(function(){function n(){this.rA=Z(0,0),this.rB=Z(0,0),this.normalImpulse=0,this.tangentImpulse=0,this.normalMass=0,this.tangentMass=0,this.velocityBias=0}return n.prototype.recycle=function(){qt(this.rA),qt(this.rB),this.normalImpulse=0,this.tangentImpulse=0,this.normalMass=0,this.tangentMass=0,this.velocityBias=0},n})(),gs=Z(0,0),Ke=Z(0,0),vs=Z(0,0),je=Z(0,0),Gs=Z(0,0),vr=Br(0,0,0),yr=Br(0,0,0),$l=Z(0,0),Zl=Z(0,0),oo=Z(0,0),Kl=Z(0,0),Ou=Z(0,0),ku=Z(0,0),si=Z(0,0),Re=Z(0,0),ga=Z(0,0),pn=Z(0,0),ao=Z(0,0),lo=Z(0,0),Zi=Z(0,0),ys=Z(0,0),Fe=Z(0,0),mn=Z(0,0),ri=Z(0,0),oi=Z(0,0),Yn=Z(0,0),Qn=(function(){function n(){this.m_nodeA=new Pp(this),this.m_nodeB=new Pp(this),this.m_fixtureA=null,this.m_fixtureB=null,this.m_indexA=-1,this.m_indexB=-1,this.m_evaluateFcn=null,this.m_manifold=new Am,this.m_prev=null,this.m_next=null,this.m_toi=1,this.m_toiCount=0,this.m_toiFlag=!1,this.m_friction=0,this.m_restitution=0,this.m_tangentSpeed=0,this.m_enabledFlag=!0,this.m_islandFlag=!1,this.m_touchingFlag=!1,this.m_filterFlag=!1,this.m_bulletHitFlag=!1,this.m_impulse=new Bv(this),this.v_points=[new Dp,new Dp],this.v_normal=Z(0,0),this.v_normalMass=new Dn,this.v_K=new Dn,this.v_pointCount=0,this.v_tangentSpeed=0,this.v_friction=0,this.v_restitution=0,this.v_invMassA=0,this.v_invMassB=0,this.v_invIA=0,this.v_invIB=0,this.p_localPoints=[Z(0,0),Z(0,0)],this.p_localNormal=Z(0,0),this.p_localPoint=Z(0,0),this.p_localCenterA=Z(0,0),this.p_localCenterB=Z(0,0),this.p_type=Xe.e_unset,this.p_radiusA=0,this.p_radiusB=0,this.p_pointCount=0,this.p_invMassA=0,this.p_invMassB=0,this.p_invIA=0,this.p_invIB=0}return n.prototype.initialize=function(t,e,i,s,r){this.m_fixtureA=t,this.m_fixtureB=i,this.m_indexA=e,this.m_indexB=s,this.m_evaluateFcn=r,this.m_friction=Bp(this.m_fixtureA.m_friction,this.m_fixtureB.m_friction),this.m_restitution=Lp(this.m_fixtureA.m_restitution,this.m_fixtureB.m_restitution)},n.prototype.recycle=function(){this.m_nodeA.recycle(),this.m_nodeB.recycle(),this.m_fixtureA=null,this.m_fixtureB=null,this.m_indexA=-1,this.m_indexB=-1,this.m_evaluateFcn=null,this.m_manifold.recycle(),this.m_prev=null,this.m_next=null,this.m_toi=1,this.m_toiCount=0,this.m_toiFlag=!1,this.m_friction=0,this.m_restitution=0,this.m_tangentSpeed=0,this.m_enabledFlag=!0,this.m_islandFlag=!1,this.m_touchingFlag=!1,this.m_filterFlag=!1,this.m_bulletHitFlag=!1,this.m_impulse.recycle();for(var t=0,e=this.v_points;t<e.length;t++){var i=e[t];i.recycle()}qt(this.v_normal),this.v_normalMass.setZero(),this.v_K.setZero(),this.v_pointCount=0,this.v_tangentSpeed=0,this.v_friction=0,this.v_restitution=0,this.v_invMassA=0,this.v_invMassB=0,this.v_invIA=0,this.v_invIB=0;for(var s=0,r=this.p_localPoints;s<r.length;s++){var o=r[s];qt(o)}qt(this.p_localNormal),qt(this.p_localPoint),qt(this.p_localCenterA),qt(this.p_localCenterB),this.p_type=Xe.e_unset,this.p_radiusA=0,this.p_radiusB=0,this.p_pointCount=0,this.p_invMassA=0,this.p_invMassB=0,this.p_invIA=0,this.p_invIB=0},n.prototype.initConstraint=function(t){var e=this.m_fixtureA,i=this.m_fixtureB;if(!(e===null||i===null)){var s=e.m_body,r=i.m_body;if(!(s===null||r===null)){var o=e.m_shape,a=i.m_shape;if(!(o===null||a===null)){var l=this.m_manifold,c=l.pointCount;this.v_invMassA=s.m_invMass,this.v_invMassB=r.m_invMass,this.v_invIA=s.m_invI,this.v_invIB=r.m_invI,this.v_friction=this.m_friction,this.v_restitution=this.m_restitution,this.v_tangentSpeed=this.m_tangentSpeed,this.v_pointCount=c,this.v_K.setZero(),this.v_normalMass.setZero(),this.p_invMassA=s.m_invMass,this.p_invMassB=r.m_invMass,this.p_invIA=s.m_invI,this.p_invIB=r.m_invI,Y(this.p_localCenterA,s.m_sweep.localCenter),Y(this.p_localCenterB,r.m_sweep.localCenter),this.p_radiusA=o.m_radius,this.p_radiusB=a.m_radius,this.p_type=l.type,Y(this.p_localNormal,l.localNormal),Y(this.p_localPoint,l.localPoint),this.p_pointCount=c;for(var h=0;h<Ct.maxManifoldPoints;++h)this.v_points[h].recycle(),qt(this.p_localPoints[h]);for(var h=0;h<c;++h){var d=l.points[h],u=this.v_points[h];t.warmStarting&&(u.normalImpulse=t.dtRatio*d.normalImpulse,u.tangentImpulse=t.dtRatio*d.tangentImpulse),Y(this.p_localPoints[h],d.localPoint)}}}}},n.prototype.getManifold=function(){return this.m_manifold},n.prototype.getWorldManifold=function(t){var e=this.m_fixtureA,i=this.m_fixtureB;if(!(e===null||i===null)){var s=e.m_body,r=i.m_body;if(!(s===null||r===null)){var o=e.m_shape,a=i.m_shape;if(!(o===null||a===null))return this.m_manifold.getWorldManifold(t,s.getTransform(),o.m_radius,r.getTransform(),a.m_radius)}}},n.prototype.setEnabled=function(t){this.m_enabledFlag=!!t},n.prototype.isEnabled=function(){return this.m_enabledFlag},n.prototype.isTouching=function(){return this.m_touchingFlag},n.prototype.getNext=function(){return this.m_next},n.prototype.getFixtureA=function(){return this.m_fixtureA},n.prototype.getFixtureB=function(){return this.m_fixtureB},n.prototype.getChildIndexA=function(){return this.m_indexA},n.prototype.getChildIndexB=function(){return this.m_indexB},n.prototype.flagForFiltering=function(){this.m_filterFlag=!0},n.prototype.setFriction=function(t){this.m_friction=t},n.prototype.getFriction=function(){return this.m_friction},n.prototype.resetFriction=function(){var t=this.m_fixtureA,e=this.m_fixtureB;t===null||e===null||(this.m_friction=Bp(t.m_friction,e.m_friction))},n.prototype.setRestitution=function(t){this.m_restitution=t},n.prototype.getRestitution=function(){return this.m_restitution},n.prototype.resetRestitution=function(){var t=this.m_fixtureA,e=this.m_fixtureB;t===null||e===null||(this.m_restitution=Lp(t.m_restitution,e.m_restitution))},n.prototype.setTangentSpeed=function(t){this.m_tangentSpeed=t},n.prototype.getTangentSpeed=function(){return this.m_tangentSpeed},n.prototype.evaluate=function(t,e,i){var s=this.m_fixtureA,r=this.m_fixtureB;s===null||r===null||this.m_evaluateFcn(t,e,s,this.m_indexA,i,r,this.m_indexB)},n.prototype.update=function(t){var e=this.m_fixtureA,i=this.m_fixtureB;if(!(e===null||i===null)){var s=e.m_body,r=i.m_body;if(!(s===null||r===null)){var o=e.m_shape,a=i.m_shape;if(!(o===null||a===null)){this.m_enabledFlag=!0;var l=!1,c=this.m_touchingFlag,h=e.m_isSensor,d=i.m_isSensor,u=h||d,f=s.m_xf,p=r.m_xf;if(u)l=ym(o,this.m_indexA,a,this.m_indexB,f,p),this.m_manifold.pointCount=0;else{ro.recycle(),ro.set(this.m_manifold),this.m_manifold.recycle(),this.evaluate(this.m_manifold,f,p),l=this.m_manifold.pointCount>0;for(var g=0;g<this.m_manifold.pointCount;++g){var m=this.m_manifold.points[g];m.normalImpulse=0,m.tangentImpulse=0;for(var _=0;_<ro.pointCount;++_){var y=ro.points[_];if(y.id.key===m.id.key){m.normalImpulse=y.normalImpulse,m.tangentImpulse=y.tangentImpulse;break}}}l!==c&&(s.setAwake(!0),r.setAwake(!0))}this.m_touchingFlag=l;var M=typeof t=="object"&&t!==null;!c&&l&&M&&t.beginContact(this),c&&!l&&M&&t.endContact(this),!u&&l&&M&&ro&&t.preSolve(this,ro)}}}},n.prototype.solvePositionConstraint=function(t){return this._solvePositionConstraint(t,null,null)},n.prototype.solvePositionConstraintTOI=function(t,e,i){return this._solvePositionConstraint(t,e,i)},n.prototype._solvePositionConstraint=function(t,e,i){var s=e!==null&&i!==null,r=0,o=this.m_fixtureA,a=this.m_fixtureB;if(o===null||a===null)return r;var l=o.m_body,c=a.m_body;if(l===null||c===null)return r;var h=l.c_position,d=c.c_position,u=this.p_localCenterA,f=this.p_localCenterB,p=0,g=0;(!s||l===e||l===i)&&(p=this.p_invMassA,g=this.p_invIA);var m=0,_=0;(!s||c===e||c===i)&&(m=this.p_invMassB,_=this.p_invIB),Y(gs,h.c);var y=h.a;Y(vs,d.c);for(var M=d.a,A=0;A<this.p_pointCount;++A){Bl(vr,u,gs,y),Bl(yr,f,vs,M);var w=void 0;switch(this.p_type){case Xe.e_circles:{ee($l,vr,this.p_localPoint),ee(Zl,yr,this.p_localPoints[0]),ie(Re,Zl,$l),Bn(Re),Ge(ga,.5,$l,.5,Zl),w=ct(Zl,Re)-ct($l,Re)-this.p_radiusA-this.p_radiusB;break}case Xe.e_faceA:{yn(Re,vr.q,this.p_localNormal),ee(Kl,vr,this.p_localPoint),ee(oo,yr,this.p_localPoints[A]),w=ct(oo,Re)-ct(Kl,Re)-this.p_radiusA-this.p_radiusB,Y(ga,oo);break}case Xe.e_faceB:{yn(Re,yr.q,this.p_localNormal),ee(Kl,yr,this.p_localPoint),ee(oo,vr,this.p_localPoints[A]),w=ct(oo,Re)-ct(Kl,Re)-this.p_radiusA-this.p_radiusB,Y(ga,oo),Ta(Re);break}default:return r}ie(Ou,ga,gs),ie(ku,ga,vs),r=Uv(r,w);var S=s?Ct.toiBaugarte:Ct.baumgarte,v=Ct.linearSlop,b=Ct.maxLinearCorrection,I=vi(S*(w+v),-b,0),C=le(Ou,Re),B=le(ku,Re),P=p+m+g*C*C+_*B*B,L=P>0?-I/P:0;Jt(si,L,Re),Aa(gs,p,si),y-=g*le(Ou,si),Pn(vs,m,si),M+=_*le(ku,si)}return Y(h.c,gs),h.a=y,Y(d.c,vs),d.a=M,r},n.prototype.initVelocityConstraint=function(t){var e=this.m_fixtureA,i=this.m_fixtureB;if(!(e===null||i===null)){var s=e.m_body,r=i.m_body;if(!(s===null||r===null)){var o=s.c_velocity,a=r.c_velocity,l=s.c_position,c=r.c_position,h=this.p_radiusA,d=this.p_radiusB,u=this.m_manifold,f=this.v_invMassA,p=this.v_invMassB,g=this.v_invIA,m=this.v_invIB,_=this.p_localCenterA,y=this.p_localCenterB;Y(gs,l.c);var M=l.a;Y(Ke,o.v);var A=o.w;Y(vs,c.c);var w=c.a;Y(je,a.v);var S=a.w;Bl(vr,_,gs,M),Bl(yr,y,vs,w),Jl.recycle(),u.getWorldManifold(Jl,vr,h,yr,d),Y(this.v_normal,Jl.normal);for(var v=0;v<this.v_pointCount;++v){var b=this.v_points[v],I=Jl.points[v];ie(b.rA,I,gs),ie(b.rB,I,vs);var C=le(b.rA,this.v_normal),B=le(b.rB,this.v_normal),P=f+p+g*C*C+m*B*B;b.normalMass=P>0?1/P:0,Er(Gs,this.v_normal,1);var L=le(b.rA,Gs),U=le(b.rB,Gs),G=f+p+g*L*L+m*U*U;b.tangentMass=G>0?1/G:0,b.velocityBias=0;var F=0;F+=ct(this.v_normal,je),F+=ct(this.v_normal,Ki(Yn,S,b.rB)),F-=ct(this.v_normal,Ke),F-=ct(this.v_normal,Ki(Yn,A,b.rA)),F<-Ct.velocityThreshold&&(b.velocityBias=-this.v_restitution*F)}if(this.v_pointCount==2&&t.blockSolve){var N=this.v_points[0],q=this.v_points[1],z=le(N.rA,this.v_normal),tt=le(N.rB,this.v_normal),lt=le(q.rA,this.v_normal),bt=le(q.rB,this.v_normal),kt=f+p+g*z*z+m*tt*tt,$=f+p+g*lt*lt+m*bt*bt,ft=f+p+g*z*lt+m*tt*bt,It=1e3;if(kt*kt<It*(kt*$-ft*ft)){this.v_K.ex.setNum(kt,ft),this.v_K.ey.setNum(ft,$);var Gt=this.v_K.ex.x,Mt=this.v_K.ey.x,Ht=this.v_K.ex.y,Le=this.v_K.ey.y,Ut=Gt*Le-Mt*Ht;Ut!==0&&(Ut=1/Ut),this.v_normalMass.ex.x=Ut*Le,this.v_normalMass.ey.x=-Ut*Mt,this.v_normalMass.ex.y=-Ut*Ht,this.v_normalMass.ey.y=Ut*Gt}else this.v_pointCount=1}Y(l.c,gs),l.a=M,Y(o.v,Ke),o.w=A,Y(c.c,vs),c.a=w,Y(a.v,je),a.w=S}}},n.prototype.warmStartConstraint=function(t){var e=this.m_fixtureA,i=this.m_fixtureB;if(!(e===null||i===null)){var s=e.m_body,r=i.m_body;if(!(s===null||r===null)){var o=s.c_velocity,a=r.c_velocity,l=this.v_invMassA,c=this.v_invIA,h=this.v_invMassB,d=this.v_invIB;Y(Ke,o.v);var u=o.w;Y(je,a.v);var f=a.w;Y(Re,this.v_normal),Er(Gs,Re,1);for(var p=0;p<this.v_pointCount;++p){var g=this.v_points[p];Ge(si,g.normalImpulse,Re,g.tangentImpulse,Gs),u-=c*le(g.rA,si),Aa(Ke,l,si),f+=d*le(g.rB,si),Pn(je,h,si)}Y(o.v,Ke),o.w=u,Y(a.v,je),a.w=f}}},n.prototype.storeConstraintImpulses=function(t){for(var e=this.m_manifold,i=0;i<this.v_pointCount;++i)e.points[i].normalImpulse=this.v_points[i].normalImpulse,e.points[i].tangentImpulse=this.v_points[i].tangentImpulse},n.prototype.solveVelocityConstraint=function(t){var e=this.m_fixtureA,i=this.m_fixtureB;if(!(e===null||i===null)){var s=e.m_body,r=i.m_body;if(!(s===null||r===null)){var o=s.c_velocity,a=r.c_velocity,l=this.v_invMassA,c=this.v_invIA,h=this.v_invMassB,d=this.v_invIB;Y(Ke,o.v);var u=o.w;Y(je,a.v);var f=a.w;Y(Re,this.v_normal),Er(Gs,Re,1);for(var p=this.v_friction,g=0;g<this.v_pointCount;++g){var m=this.v_points[g];qt(pn),gn(pn,je),gn(pn,Ki(Yn,f,m.rB)),bs(pn,Ke),bs(pn,Ki(Yn,u,m.rA));var _=ct(pn,Gs)-this.v_tangentSpeed,y=m.tangentMass*-_,M=p*m.normalImpulse,A=vi(m.tangentImpulse+y,-M,M);y=A-m.tangentImpulse,m.tangentImpulse=A,Jt(si,y,Gs),Aa(Ke,l,si),u-=c*le(m.rA,si),Pn(je,h,si),f+=d*le(m.rB,si)}if(this.v_pointCount==1||t.blockSolve==!1)for(var w=0;w<this.v_pointCount;++w){var m=this.v_points[w];qt(pn),gn(pn,je),gn(pn,Ki(Yn,f,m.rB)),bs(pn,Ke),bs(pn,Ki(Yn,u,m.rA));var S=ct(pn,Re),y=-m.normalMass*(S-m.velocityBias),A=Fv(m.normalImpulse+y,0);y=A-m.normalImpulse,m.normalImpulse=A,Jt(si,y,Re),Aa(Ke,l,si),u-=c*le(m.rA,si),Pn(je,h,si),f+=d*le(m.rB,si)}else{var v=this.v_points[0],b=this.v_points[1];gi(ys,v.normalImpulse,b.normalImpulse),qt(ao),gn(ao,je),gn(ao,Ki(Yn,f,v.rB)),bs(ao,Ke),bs(ao,Ki(Yn,u,v.rA)),qt(lo),gn(lo,je),gn(lo,Ki(Yn,f,b.rB)),bs(lo,Ke),bs(lo,Ki(Yn,u,b.rA));var I=ct(ao,Re),C=ct(lo,Re);for(gi(Zi,I-v.velocityBias,C-b.velocityBias),Zi.x-=this.v_K.ex.x*ys.x+this.v_K.ey.x*ys.y,Zi.y-=this.v_K.ex.y*ys.x+this.v_K.ey.y*ys.y;;){if(qt(Fe),Fe.x=-(this.v_normalMass.ex.x*Zi.x+this.v_normalMass.ey.x*Zi.y),Fe.y=-(this.v_normalMass.ex.y*Zi.x+this.v_normalMass.ey.y*Zi.y),Fe.x>=0&&Fe.y>=0){ie(mn,Fe,ys),Jt(ri,mn.x,Re),Jt(oi,mn.y,Re),Kn(Ke,-l,ri,-l,oi,1,Ke),u-=c*(le(v.rA,ri)+le(b.rA,oi)),Kn(je,h,ri,h,oi,1,je),f+=d*(le(v.rB,ri)+le(b.rB,oi)),v.normalImpulse=Fe.x,b.normalImpulse=Fe.y;break}if(Fe.x=-v.normalMass*Zi.x,Fe.y=0,I=0,C=this.v_K.ex.y*Fe.x+Zi.y,Fe.x>=0&&C>=0){ie(mn,Fe,ys),Jt(ri,mn.x,Re),Jt(oi,mn.y,Re),Kn(Ke,-l,ri,-l,oi,1,Ke),u-=c*(le(v.rA,ri)+le(b.rA,oi)),Kn(je,h,ri,h,oi,1,je),f+=d*(le(v.rB,ri)+le(b.rB,oi)),v.normalImpulse=Fe.x,b.normalImpulse=Fe.y;break}if(Fe.x=0,Fe.y=-b.normalMass*Zi.y,I=this.v_K.ey.x*Fe.y+Zi.x,C=0,Fe.y>=0&&I>=0){ie(mn,Fe,ys),Jt(ri,mn.x,Re),Jt(oi,mn.y,Re),Kn(Ke,-l,ri,-l,oi,1,Ke),u-=c*(le(v.rA,ri)+le(b.rA,oi)),Kn(je,h,ri,h,oi,1,je),f+=d*(le(v.rB,ri)+le(b.rB,oi)),v.normalImpulse=Fe.x,b.normalImpulse=Fe.y;break}if(Fe.x=0,Fe.y=0,I=Zi.x,C=Zi.y,I>=0&&C>=0){ie(mn,Fe,ys),Jt(ri,mn.x,Re),Jt(oi,mn.y,Re),Kn(Ke,-l,ri,-l,oi,1,Ke),u-=c*(le(v.rA,ri)+le(b.rA,oi)),Kn(je,h,ri,h,oi,1,je),f+=d*(le(v.rB,ri)+le(b.rB,oi)),v.normalImpulse=Fe.x,b.normalImpulse=Fe.y;break}break}}Y(o.v,Ke),o.w=u,Y(a.v,je),a.w=f}}},n.addType=function(t,e,i){gr[t]=gr[t]||{},gr[t][e]=i},n.create=function(t,e,i,s){var r=t.m_shape.m_type,o=i.m_shape.m_type,a=Ip.allocate(),l;if(l=gr[r]&&gr[r][o])a.initialize(t,e,i,s,l);else if(l=gr[o]&&gr[o][r])a.initialize(i,s,t,e,l);else return null;t=a.m_fixtureA,i=a.m_fixtureB,e=a.getChildIndexA(),s=a.getChildIndexB();var c=t.m_body,h=i.m_body;return a.m_nodeA.contact=a,a.m_nodeA.other=h,a.m_nodeA.prev=null,a.m_nodeA.next=c.m_contactList,c.m_contactList!=null&&(c.m_contactList.prev=a.m_nodeA),c.m_contactList=a.m_nodeA,a.m_nodeB.contact=a,a.m_nodeB.other=c,a.m_nodeB.prev=null,a.m_nodeB.next=h.m_contactList,h.m_contactList!=null&&(h.m_contactList.prev=a.m_nodeB),h.m_contactList=a.m_nodeB,t.isSensor()==!1&&i.isSensor()==!1&&(c.setAwake(!0),h.setAwake(!0)),a},n.destroy=function(t,e){var i=t.m_fixtureA,s=t.m_fixtureB;if(!(i===null||s===null)){var r=i.m_body,o=s.m_body;r===null||o===null||(t.isTouching()&&e.endContact(t),t.m_nodeA.prev&&(t.m_nodeA.prev.next=t.m_nodeA.next),t.m_nodeA.next&&(t.m_nodeA.next.prev=t.m_nodeA.prev),t.m_nodeA==r.m_contactList&&(r.m_contactList=t.m_nodeA.next),t.m_nodeB.prev&&(t.m_nodeB.prev.next=t.m_nodeB.next),t.m_nodeB.next&&(t.m_nodeB.next.prev=t.m_nodeB.prev),t.m_nodeB==o.m_contactList&&(o.m_contactList=t.m_nodeB.next),t.m_manifold.pointCount>0&&!i.m_isSensor&&!s.m_isSensor&&(r.setAwake(!0),o.setAwake(!0)),Ip.release(t))}},n})(),Ov={gravity:x.zero(),allowSleep:!0,warmStarting:!0,continuousPhysics:!0,subStepping:!1,blockSolve:!0,velocityIterations:8,positionIterations:3},xo=(function(){function n(t){if(!(this instanceof n))return new n(t);this.s_step=new tf,t?x.isValid(t)&&(t={gravity:t}):t={},t=Qi(t,Ov),this.m_solver=new Mm(this),this.m_broadPhase=new fv,this.m_contactList=null,this.m_contactCount=0,this.m_bodyList=null,this.m_bodyCount=0,this.m_jointList=null,this.m_jointCount=0,this.m_stepComplete=!0,this.m_allowSleep=t.allowSleep,this.m_gravity=x.clone(t.gravity),this.m_clearForces=!0,this.m_newFixture=!1,this.m_locked=!1,this.m_warmStarting=t.warmStarting,this.m_continuousPhysics=t.continuousPhysics,this.m_subStepping=t.subStepping,this.m_blockSolve=t.blockSolve,this.m_velocityIterations=t.velocityIterations,this.m_positionIterations=t.positionIterations,this.m_t=0,this.m_step_callback=[]}return n.prototype._serialize=function(){for(var t=[],e=[],i=this.getBodyList();i;i=i.getNext())t.push(i);for(var s=this.getJointList();s;s=s.getNext())typeof s._serialize=="function"&&e.push(s);return{gravity:this.m_gravity,bodies:t,joints:e}},n._deserialize=function(t,e,i){if(!t)return new n;var s=new n(t.gravity);if(t.bodies)for(var r=t.bodies.length-1;r>=0;r-=1)s._addBody(i(Ee,t.bodies[r],s));if(t.joints)for(var r=t.joints.length-1;r>=0;r--)s.createJoint(i(Ei,t.joints[r],s));return s},n.prototype.getBodyList=function(){return this.m_bodyList},n.prototype.getJointList=function(){return this.m_jointList},n.prototype.getContactList=function(){return this.m_contactList},n.prototype.getBodyCount=function(){return this.m_bodyCount},n.prototype.getJointCount=function(){return this.m_jointCount},n.prototype.getContactCount=function(){return this.m_contactCount},n.prototype.setGravity=function(t){this.m_gravity.set(t)},n.prototype.getGravity=function(){return this.m_gravity},n.prototype.isLocked=function(){return this.m_locked},n.prototype.setAllowSleeping=function(t){if(t!=this.m_allowSleep&&(this.m_allowSleep=t,this.m_allowSleep==!1))for(var e=this.m_bodyList;e;e=e.m_next)e.setAwake(!0)},n.prototype.getAllowSleeping=function(){return this.m_allowSleep},n.prototype.setWarmStarting=function(t){this.m_warmStarting=t},n.prototype.getWarmStarting=function(){return this.m_warmStarting},n.prototype.setContinuousPhysics=function(t){this.m_continuousPhysics=t},n.prototype.getContinuousPhysics=function(){return this.m_continuousPhysics},n.prototype.setSubStepping=function(t){this.m_subStepping=t},n.prototype.getSubStepping=function(){return this.m_subStepping},n.prototype.setAutoClearForces=function(t){this.m_clearForces=t},n.prototype.getAutoClearForces=function(){return this.m_clearForces},n.prototype.clearForces=function(){for(var t=this.m_bodyList;t;t=t.getNext())t.m_force.setZero(),t.m_torque=0},n.prototype.queryAABB=function(t,e){var i=this.m_broadPhase;this.m_broadPhase.query(t,function(s){var r=i.getUserData(s);return e(r.fixture)})},n.prototype.rayCast=function(t,e,i){var s=this.m_broadPhase;this.m_broadPhase.rayCast({maxFraction:1,p1:t,p2:e},function(r,o){var a=s.getUserData(o),l=a.fixture,c=a.childIndex,h={},d=l.rayCast(h,r,c);if(d){var u=h.fraction,f=x.add(x.mulNumVec2(1-u,r.p1),x.mulNumVec2(u,r.p2));return i(l,f,h.normal,u)}return r.maxFraction})},n.prototype.getProxyCount=function(){return this.m_broadPhase.getProxyCount()},n.prototype.getTreeHeight=function(){return this.m_broadPhase.getTreeHeight()},n.prototype.getTreeBalance=function(){return this.m_broadPhase.getTreeBalance()},n.prototype.getTreeQuality=function(){return this.m_broadPhase.getTreeQuality()},n.prototype.shiftOrigin=function(t){if(!this.isLocked()){for(var e=this.m_bodyList;e;e=e.m_next)e.m_xf.p.sub(t),e.m_sweep.c0.sub(t),e.m_sweep.c.sub(t);for(var i=this.m_jointList;i;i=i.m_next)i.shiftOrigin(t);this.m_broadPhase.shiftOrigin(t)}},n.prototype._addBody=function(t){this.isLocked()||(t.m_prev=null,t.m_next=this.m_bodyList,this.m_bodyList&&(this.m_bodyList.m_prev=t),this.m_bodyList=t,++this.m_bodyCount)},n.prototype.createBody=function(t,e){if(this.isLocked())return null;var i={};t&&(x.isValid(t)?i={position:t,angle:e}:typeof t=="object"&&(i=t));var s=new Ee(this,i);return this._addBody(s),s},n.prototype.createDynamicBody=function(t,e){var i={};return t&&(x.isValid(t)?i={position:t,angle:e}:typeof t=="object"&&(i=t)),i.type="dynamic",this.createBody(i)},n.prototype.createKinematicBody=function(t,e){var i={};return t&&(x.isValid(t)?i={position:t,angle:e}:typeof t=="object"&&(i=t)),i.type="kinematic",this.createBody(i)},n.prototype.destroyBody=function(t){if(!this.isLocked()){if(t.m_destroyed)return!1;for(var e=t.m_jointList;e;){var i=e;e=e.next,this.publish("remove-joint",i.joint),this.destroyJoint(i.joint),t.m_jointList=e}t.m_jointList=null;for(var s=t.m_contactList;s;){var r=s;s=s.next,this.destroyContact(r.contact),t.m_contactList=s}t.m_contactList=null;for(var o=t.m_fixtureList;o;){var a=o;o=o.m_next,this.publish("remove-fixture",a),a.destroyProxies(this.m_broadPhase),t.m_fixtureList=o}return t.m_fixtureList=null,t.m_prev&&(t.m_prev.m_next=t.m_next),t.m_next&&(t.m_next.m_prev=t.m_prev),t==this.m_bodyList&&(this.m_bodyList=t.m_next),t.m_destroyed=!0,--this.m_bodyCount,this.publish("remove-body",t),!0}},n.prototype.createJoint=function(t){if(this.isLocked())return null;if(t.m_prev=null,t.m_next=this.m_jointList,this.m_jointList&&(this.m_jointList.m_prev=t),this.m_jointList=t,++this.m_jointCount,t.m_edgeA.joint=t,t.m_edgeA.other=t.m_bodyB,t.m_edgeA.prev=null,t.m_edgeA.next=t.m_bodyA.m_jointList,t.m_bodyA.m_jointList&&(t.m_bodyA.m_jointList.prev=t.m_edgeA),t.m_bodyA.m_jointList=t.m_edgeA,t.m_edgeB.joint=t,t.m_edgeB.other=t.m_bodyA,t.m_edgeB.prev=null,t.m_edgeB.next=t.m_bodyB.m_jointList,t.m_bodyB.m_jointList&&(t.m_bodyB.m_jointList.prev=t.m_edgeB),t.m_bodyB.m_jointList=t.m_edgeB,t.m_collideConnected==!1)for(var e=t.m_bodyB.getContactList();e;e=e.next)e.other==t.m_bodyA&&e.contact.flagForFiltering();return t},n.prototype.destroyJoint=function(t){if(!this.isLocked()){t.m_prev&&(t.m_prev.m_next=t.m_next),t.m_next&&(t.m_next.m_prev=t.m_prev),t==this.m_jointList&&(this.m_jointList=t.m_next);var e=t.m_bodyA,i=t.m_bodyB;if(e.setAwake(!0),i.setAwake(!0),t.m_edgeA.prev&&(t.m_edgeA.prev.next=t.m_edgeA.next),t.m_edgeA.next&&(t.m_edgeA.next.prev=t.m_edgeA.prev),t.m_edgeA==e.m_jointList&&(e.m_jointList=t.m_edgeA.next),t.m_edgeA.prev=null,t.m_edgeA.next=null,t.m_edgeB.prev&&(t.m_edgeB.prev.next=t.m_edgeB.next),t.m_edgeB.next&&(t.m_edgeB.next.prev=t.m_edgeB.prev),t.m_edgeB==i.m_jointList&&(i.m_jointList=t.m_edgeB.next),t.m_edgeB.prev=null,t.m_edgeB.next=null,--this.m_jointCount,t.m_collideConnected==!1)for(var s=i.getContactList();s;)s.other==e&&s.contact.flagForFiltering(),s=s.next;this.publish("remove-joint",t)}},n.prototype.step=function(t,e,i){if(this.publish("pre-step",t),(e|0)!==e&&(e=0),e=e||this.m_velocityIterations,i=i||this.m_positionIterations,this.m_newFixture&&(this.findNewContacts(),this.m_newFixture=!1),this.m_locked=!0,this.s_step.reset(t),this.s_step.velocityIterations=e,this.s_step.positionIterations=i,this.s_step.warmStarting=this.m_warmStarting,this.s_step.blockSolve=this.m_blockSolve,this.updateContacts(),this.m_stepComplete&&t>0){this.m_solver.solveWorld(this.s_step);for(var s=this.m_bodyList;s;s=s.getNext())s.m_islandFlag!=!1&&(s.isStatic()||s.synchronizeFixtures());this.findNewContacts()}this.m_continuousPhysics&&t>0&&this.m_solver.solveWorldTOI(this.s_step),this.m_clearForces&&this.clearForces(),this.m_locked=!1;for(var r;r=this.m_step_callback.shift();)r(this);this.publish("post-step",t)},n.prototype.queueUpdate=function(t){this.isLocked()?this.m_step_callback.push(t):t(this)},n.prototype.findNewContacts=function(){var t=this;this.m_broadPhase.updatePairs(function(e,i){return t.createContact(e,i)})},n.prototype.createContact=function(t,e){var i=t.fixture,s=e.fixture,r=t.childIndex,o=e.childIndex,a=i.getBody(),l=s.getBody();if(a!=l){for(var c=l.getContactList();c;){if(c.other==a){var h=c.contact.getFixtureA(),d=c.contact.getFixtureB(),u=c.contact.getChildIndexA(),f=c.contact.getChildIndexB();if(h==i&&d==s&&u==r&&f==o||h==s&&d==i&&u==o&&f==r)return}c=c.next}if(l.shouldCollide(a)!=!1&&s.shouldCollide(i)!=!1){var p=Qn.create(i,r,s,o);p!=null&&(p.m_prev=null,this.m_contactList!=null&&(p.m_next=this.m_contactList,this.m_contactList.m_prev=p),this.m_contactList=p,++this.m_contactCount)}}},n.prototype.updateContacts=function(){for(var t,e=this.m_contactList;t=e;){e=t.getNext();var i=t.getFixtureA(),s=t.getFixtureB(),r=t.getChildIndexA(),o=t.getChildIndexB(),a=i.getBody(),l=s.getBody();if(t.m_filterFlag){if(l.shouldCollide(a)==!1){this.destroyContact(t);continue}if(s.shouldCollide(i)==!1){this.destroyContact(t);continue}t.m_filterFlag=!1}var c=a.isAwake()&&!a.isStatic(),h=l.isAwake()&&!l.isStatic();if(!(c==!1&&h==!1)){var d=i.m_proxies[r].proxyId,u=s.m_proxies[o].proxyId,f=this.m_broadPhase.testOverlap(d,u);if(f==!1){this.destroyContact(t);continue}t.update(this)}}},n.prototype.destroyContact=function(t){t.m_prev&&(t.m_prev.m_next=t.m_next),t.m_next&&(t.m_next.m_prev=t.m_prev),t==this.m_contactList&&(this.m_contactList=t.m_next),Qn.destroy(t,this),--this.m_contactCount},n.prototype.on=function(t,e){return typeof t!="string"||typeof e!="function"?this:(this._listeners||(this._listeners={}),this._listeners[t]||(this._listeners[t]=[]),this._listeners[t].push(e),this)},n.prototype.off=function(t,e){if(typeof t!="string"||typeof e!="function")return this;var i=this._listeners&&this._listeners[t];if(!i||!i.length)return this;var s=i.indexOf(e);return s>=0&&i.splice(s,1),this},n.prototype.publish=function(t,e,i,s){var r=this._listeners&&this._listeners[t];if(!r||!r.length)return 0;for(var o=0;o<r.length;o++)r[o].call(this,e,i,s);return r.length},n.prototype.beginContact=function(t){this.publish("begin-contact",t)},n.prototype.endContact=function(t){this.publish("end-contact",t)},n.prototype.preSolve=function(t,e){this.publish("pre-solve",t,e)},n.prototype.postSolve=function(t,e){this.publish("post-solve",t,e)},n})(),Me=(function(){function n(t,e,i){if(!(this instanceof n))return new n(t,e,i);typeof t>"u"?(this.x=0,this.y=0,this.z=0):typeof t=="object"?(this.x=t.x,this.y=t.y,this.z=t.z):(this.x=t,this.y=e,this.z=i)}return n.prototype._serialize=function(){return{x:this.x,y:this.y,z:this.z}},n._deserialize=function(t){var e=Object.create(n.prototype);return e.x=t.x,e.y=t.y,e.z=t.z,e},n.neo=function(t,e,i){var s=Object.create(n.prototype);return s.x=t,s.y=e,s.z=i,s},n.zero=function(){var t=Object.create(n.prototype);return t.x=0,t.y=0,t.z=0,t},n.clone=function(t){return n.neo(t.x,t.y,t.z)},n.prototype.toString=function(){return JSON.stringify(this)},n.isValid=function(t){return t===null||typeof t>"u"?!1:Number.isFinite(t.x)&&Number.isFinite(t.y)&&Number.isFinite(t.z)},n.assert=function(t){},n.prototype.setZero=function(){return this.x=0,this.y=0,this.z=0,this},n.prototype.set=function(t,e,i){return this.x=t,this.y=e,this.z=i,this},n.prototype.add=function(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this},n.prototype.sub=function(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this},n.prototype.mul=function(t){return this.x*=t,this.y*=t,this.z*=t,this},n.areEqual=function(t,e){return t===e||typeof t=="object"&&t!==null&&typeof e=="object"&&e!==null&&t.x===e.x&&t.y===e.y&&t.z===e.z},n.dot=function(t,e){return t.x*e.x+t.y*e.y+t.z*e.z},n.cross=function(t,e){return new n(t.y*e.z-t.z*e.y,t.z*e.x-t.x*e.z,t.x*e.y-t.y*e.x)},n.add=function(t,e){return new n(t.x+e.x,t.y+e.y,t.z+e.z)},n.sub=function(t,e){return new n(t.x-e.x,t.y-e.y,t.z-e.z)},n.mul=function(t,e){return new n(e*t.x,e*t.y,e*t.z)},n.prototype.neg=function(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this},n.neg=function(t){return new n(-t.x,-t.y,-t.z)},n})(),Np=Z(0,0),Fp=Z(0,0),$s=(function(n){Ri(t,n);function t(e,i){var s=this;return s instanceof t?(s=n.call(this)||this,s.m_type=t.TYPE,s.m_radius=Ct.polygonRadius,s.m_vertex1=e?x.clone(e):x.zero(),s.m_vertex2=i?x.clone(i):x.zero(),s.m_vertex0=x.zero(),s.m_vertex3=x.zero(),s.m_hasVertex0=!1,s.m_hasVertex3=!1,s):new t(e,i)}return t.prototype._serialize=function(){return{type:this.m_type,vertex1:this.m_vertex1,vertex2:this.m_vertex2,vertex0:this.m_vertex0,vertex3:this.m_vertex3,hasVertex0:this.m_hasVertex0,hasVertex3:this.m_hasVertex3}},t._deserialize=function(e){var i=new t(e.vertex1,e.vertex2);return i.m_hasVertex0&&i.setPrevVertex(e.vertex0),i.m_hasVertex3&&i.setNextVertex(e.vertex3),i},t.prototype._reset=function(){},t.prototype.getRadius=function(){return this.m_radius},t.prototype.getType=function(){return this.m_type},t.prototype.setNext=function(e){return this.setNextVertex(e)},t.prototype.setNextVertex=function(e){return e?(this.m_vertex3.setVec2(e),this.m_hasVertex3=!0):(this.m_vertex3.setZero(),this.m_hasVertex3=!1),this},t.prototype.getNextVertex=function(){return this.m_vertex3},t.prototype.setPrev=function(e){return this.setPrevVertex(e)},t.prototype.setPrevVertex=function(e){return e?(this.m_vertex0.setVec2(e),this.m_hasVertex0=!0):(this.m_vertex0.setZero(),this.m_hasVertex0=!1),this},t.prototype.getPrevVertex=function(){return this.m_vertex0},t.prototype._set=function(e,i){return this.m_vertex1.setVec2(e),this.m_vertex2.setVec2(i),this.m_hasVertex0=!1,this.m_hasVertex3=!1,this},t.prototype._clone=function(){var e=new t;return e.m_type=this.m_type,e.m_radius=this.m_radius,e.m_vertex1.setVec2(this.m_vertex1),e.m_vertex2.setVec2(this.m_vertex2),e.m_vertex0.setVec2(this.m_vertex0),e.m_vertex3.setVec2(this.m_vertex3),e.m_hasVertex0=this.m_hasVertex0,e.m_hasVertex3=this.m_hasVertex3,e},t.prototype.getChildCount=function(){return 1},t.prototype.testPoint=function(e,i){return!1},t.prototype.rayCast=function(e,i,s,r){var o=et.mulTVec2(s.q,x.sub(i.p1,s.p)),a=et.mulTVec2(s.q,x.sub(i.p2,s.p)),l=x.sub(a,o),c=this.m_vertex1,h=this.m_vertex2,d=x.sub(h,c),u=x.neo(d.y,-d.x);u.normalize();var f=x.dot(u,x.sub(c,o)),p=x.dot(u,l);if(p==0)return!1;var g=f/p;if(g<0||i.maxFraction<g)return!1;var m=x.add(o,x.mulNumVec2(g,l)),_=x.sub(h,c),y=x.dot(_,_);if(y==0)return!1;var M=x.dot(x.sub(m,c),_)/y;return M<0||1<M?!1:(e.fraction=g,f>0?e.normal=et.mulVec2(s.q,u).neg():e.normal=et.mulVec2(s.q,u),!0)},t.prototype.computeAABB=function(e,i,s){ee(Np,i,this.m_vertex1),ee(Fp,i,this.m_vertex2),bi.combinePoints(e,Np,Fp),bi.extend(e,this.m_radius)},t.prototype.computeMass=function(e,i){e.mass=0,Ge(e.center,.5,this.m_vertex1,.5,this.m_vertex2),e.I=0},t.prototype.computeDistanceProxy=function(e){e.m_vertices[0]=this.m_vertex1,e.m_vertices[1]=this.m_vertex2,e.m_vertices.length=2,e.m_count=2,e.m_radius=this.m_radius},t.TYPE="edge",t})(Lr),Up=Z(0,0),Op=Z(0,0),yo=(function(n){Ri(t,n);function t(e,i){var s=this;return s instanceof t?(s=n.call(this)||this,s.m_type=t.TYPE,s.m_radius=Ct.polygonRadius,s.m_vertices=[],s.m_count=0,s.m_prevVertex=null,s.m_nextVertex=null,s.m_hasPrevVertex=!1,s.m_hasNextVertex=!1,s.m_isLoop=!!i,e&&e.length&&(i?s._createLoop(e):s._createChain(e)),s):new t(e,i)}return t.prototype._serialize=function(){var e={type:this.m_type,vertices:this.m_isLoop?this.m_vertices.slice(0,this.m_vertices.length-1):this.m_vertices,isLoop:this.m_isLoop,hasPrevVertex:this.m_hasPrevVertex,hasNextVertex:this.m_hasNextVertex,prevVertex:null,nextVertex:null};return this.m_prevVertex&&(e.prevVertex=this.m_prevVertex),this.m_nextVertex&&(e.nextVertex=this.m_nextVertex),e},t._deserialize=function(e,i,s){var r=[];if(e.vertices)for(var o=0;o<e.vertices.length;o++)r.push(s(x,e.vertices[o]));var a=new t(r,e.isLoop);return e.prevVertex&&a.setPrevVertex(e.prevVertex),e.nextVertex&&a.setNextVertex(e.nextVertex),a},t.prototype.getType=function(){return this.m_type},t.prototype.getRadius=function(){return this.m_radius},t.prototype._createLoop=function(e){if(!(e.length<3)){var i;this.m_vertices=[],this.m_count=e.length+1;for(var i=0;i<e.length;++i)this.m_vertices[i]=x.clone(e[i]);return this.m_vertices[e.length]=x.clone(e[0]),this.m_prevVertex=this.m_vertices[this.m_count-2],this.m_nextVertex=this.m_vertices[1],this.m_hasPrevVertex=!0,this.m_hasNextVertex=!0,this}},t.prototype._createChain=function(e){var i;this.m_vertices=[],this.m_count=e.length;for(var i=0;i<e.length;++i)this.m_vertices[i]=x.clone(e[i]);return this.m_prevVertex=null,this.m_nextVertex=null,this.m_hasPrevVertex=!1,this.m_hasNextVertex=!1,this},t.prototype._reset=function(){this.m_isLoop?this._createLoop(this.m_vertices.slice(0,this.m_vertices.length-1)):this._createChain(this.m_vertices)},t.prototype.setPrevVertex=function(e){this.m_prevVertex=e,this.m_hasPrevVertex=!0},t.prototype.getPrevVertex=function(){return this.m_prevVertex},t.prototype.setNextVertex=function(e){this.m_nextVertex=e,this.m_hasNextVertex=!0},t.prototype.getNextVertex=function(){return this.m_nextVertex},t.prototype._clone=function(){var e=new t;return e._createChain(this.m_vertices),e.m_type=this.m_type,e.m_radius=this.m_radius,e.m_prevVertex=this.m_prevVertex,e.m_nextVertex=this.m_nextVertex,e.m_hasPrevVertex=this.m_hasPrevVertex,e.m_hasNextVertex=this.m_hasNextVertex,e},t.prototype.getChildCount=function(){return this.m_count-1},t.prototype.getChildEdge=function(e,i){e.m_type=$s.TYPE,e.m_radius=this.m_radius,e.m_vertex1=this.m_vertices[i],e.m_vertex2=this.m_vertices[i+1],i>0?(e.m_vertex0=this.m_vertices[i-1],e.m_hasVertex0=!0):(e.m_vertex0=this.m_prevVertex,e.m_hasVertex0=this.m_hasPrevVertex),i<this.m_count-2?(e.m_vertex3=this.m_vertices[i+2],e.m_hasVertex3=!0):(e.m_vertex3=this.m_nextVertex,e.m_hasVertex3=this.m_hasNextVertex)},t.prototype.getVertex=function(e){return e<this.m_count?this.m_vertices[e]:this.m_vertices[0]},t.prototype.isLoop=function(){return this.m_isLoop},t.prototype.testPoint=function(e,i){return!1},t.prototype.rayCast=function(e,i,s,r){var o=new $s(this.getVertex(r),this.getVertex(r+1));return o.rayCast(e,i,s,0)},t.prototype.computeAABB=function(e,i,s){ee(Up,i,this.getVertex(s)),ee(Op,i,this.getVertex(s+1)),bi.combinePoints(e,Up,Op)},t.prototype.computeMass=function(e,i){e.mass=0,qt(e.center),e.I=0},t.prototype.computeDistanceProxy=function(e,i){e.m_vertices[0]=this.getVertex(i),e.m_vertices[1]=this.getVertex(i+1),e.m_count=2,e.m_radius=this.m_radius},t.TYPE="chain",t})(Lr),kp=Math.max,Vu=Math.min,wr=Z(0,0),Vp=Z(0,0),va=Z(0,0),co=Z(0,0),xr=Z(0,0),Hs=Z(0,0),ts=(function(n){Ri(t,n);function t(e){var i=this;return i instanceof t?(i=n.call(this)||this,i.m_type=t.TYPE,i.m_radius=Ct.polygonRadius,i.m_centroid=x.zero(),i.m_vertices=[],i.m_normals=[],i.m_count=0,e&&e.length&&i._set(e),i):new t(e)}return t.prototype._serialize=function(){return{type:this.m_type,vertices:this.m_vertices}},t._deserialize=function(e,i,s){var r=[];if(e.vertices)for(var o=0;o<e.vertices.length;o++)r.push(s(x,e.vertices[o]));var a=new t(r);return a},t.prototype.getType=function(){return this.m_type},t.prototype.getRadius=function(){return this.m_radius},t.prototype._clone=function(){var e=new t;e.m_type=this.m_type,e.m_radius=this.m_radius,e.m_count=this.m_count,e.m_centroid.setVec2(this.m_centroid);for(var i=0;i<this.m_count;i++)e.m_vertices.push(this.m_vertices[i].clone());for(var i=0;i<this.m_normals.length;i++)e.m_normals.push(this.m_normals[i].clone());return e},t.prototype.getChildCount=function(){return 1},t.prototype._reset=function(){this._set(this.m_vertices)},t.prototype._set=function(e){if(e.length<3){this._setAsBox(1,1);return}for(var i=Vu(e.length,Ct.maxPolygonVertices),s=[],r=0;r<i;++r){for(var o=e[r],a=!0,l=0;l<s.length;++l)if(x.distanceSquared(o,s[l])<.25*Ct.linearSlopSquared){a=!1;break}a&&s.push(x.clone(o))}if(i=s.length,i<3){this._setAsBox(1,1);return}for(var c=0,h=s[0].x,r=1;r<i;++r){var d=s[r].x;(d>h||d===h&&s[r].y<s[c].y)&&(c=r,h=d)}for(var u=[],f=0,p=c;;){u[f]=p;for(var g=0,l=1;l<i;++l){if(g===p){g=l;continue}var m=x.sub(s[g],s[u[f]]),o=x.sub(s[l],s[u[f]]),_=x.crossVec2Vec2(m,o);_<0&&(g=l),_===0&&o.lengthSquared()>m.lengthSquared()&&(g=l)}if(++f,p=g,g===c)break}if(f<3){this._setAsBox(1,1);return}this.m_count=f,this.m_vertices=[];for(var r=0;r<f;++r)this.m_vertices[r]=s[u[r]];for(var r=0;r<f;++r){var y=r,M=r+1<f?r+1:0,A=x.sub(this.m_vertices[M],this.m_vertices[y]);this.m_normals[r]=x.crossVec2Num(A,1),this.m_normals[r].normalize()}this.m_centroid=kv(this.m_vertices,f)},t.prototype._setAsBox=function(e,i,s,r){if(this.m_vertices[0]=x.neo(e,-i),this.m_vertices[1]=x.neo(e,i),this.m_vertices[2]=x.neo(-e,i),this.m_vertices[3]=x.neo(-e,-i),this.m_normals[0]=x.neo(1,0),this.m_normals[1]=x.neo(0,1),this.m_normals[2]=x.neo(-1,0),this.m_normals[3]=x.neo(0,-1),this.m_count=4,s&&x.isValid(s)){r=r||0,Y(this.m_centroid,s);var o=Ln.identity();o.p.setVec2(s),o.q.setAngle(r);for(var a=0;a<this.m_count;++a)this.m_vertices[a]=Ln.mulVec2(o,this.m_vertices[a]),this.m_normals[a]=et.mulVec2(o.q,this.m_normals[a])}},t.prototype.testPoint=function(e,i){for(var s=$u(wr,e,i),r=0;r<this.m_count;++r){var o=ct(this.m_normals[r],s)-ct(this.m_normals[r],this.m_vertices[r]);if(o>0)return!1}return!0},t.prototype.rayCast=function(e,i,s,r){for(var o=et.mulTVec2(s.q,x.sub(i.p1,s.p)),a=et.mulTVec2(s.q,x.sub(i.p2,s.p)),l=x.sub(a,o),c=0,h=i.maxFraction,d=-1,u=0;u<this.m_count;++u){var f=x.dot(this.m_normals[u],x.sub(this.m_vertices[u],o)),p=x.dot(this.m_normals[u],l);if(p==0){if(f<0)return!1}else p<0&&f<c*p?(c=f/p,d=u):p>0&&f<h*p&&(h=f/p);if(h<c)return!1}return d>=0?(e.fraction=c,e.normal=et.mulVec2(s.q,this.m_normals[d]),!0):!1},t.prototype.computeAABB=function(e,i,s){for(var r=1/0,o=1/0,a=-1/0,l=-1/0,c=0;c<this.m_count;++c){var h=ee(wr,i,this.m_vertices[c]);r=Vu(r,h.x),a=kp(a,h.x),o=Vu(o,h.y),l=kp(l,h.y)}gi(e.lowerBound,r-this.m_radius,o-this.m_radius),gi(e.upperBound,a+this.m_radius,l+this.m_radius)},t.prototype.computeMass=function(e,i){qt(xr);var s=0,r=0;qt(Hs);for(var o=0;o<this.m_count;++o)gn(Hs,this.m_vertices[o]);Jt(Hs,1/this.m_count,Hs);for(var a=1/3,o=0;o<this.m_count;++o){ie(va,this.m_vertices[o],Hs),o+1<this.m_count?ie(co,this.m_vertices[o+1],Hs):ie(co,this.m_vertices[0],Hs);var l=le(va,co),c=.5*l;s+=c,Ge(wr,c*a,va,c*a,co),gn(xr,wr);var h=va.x,d=va.y,u=co.x,f=co.y,p=h*h+u*h+u*u,g=d*d+f*d+f*f;r+=.25*a*l*(p+g)}e.mass=i*s,Jt(xr,1/s,xr),pv(e.center,xr,Hs),e.I=i*r,e.I+=e.mass*(ct(e.center,e.center)-ct(xr,xr))},t.prototype.validate=function(){for(var e=0;e<this.m_count;++e){var i=e,s=e<this.m_count-1?i+1:0,r=this.m_vertices[i];ie(Vp,this.m_vertices[s],r);for(var o=0;o<this.m_count;++o)if(!(o==i||o==s)){var a=le(Vp,ie(wr,this.m_vertices[o],r));if(a<0)return!1}}return!0},t.prototype.computeDistanceProxy=function(e){for(var i=0;i<this.m_count;++i)e.m_vertices[i]=this.m_vertices[i];e.m_vertices.length=this.m_count,e.m_count=this.m_count,e.m_radius=this.m_radius},t.TYPE="polygon",t})(Lr);function kv(n,t){for(var e=x.zero(),i=0,s=x.zero(),r,o=1/3,r=0;r<t;++r){var a=s,l=n[r],c=r+1<t?n[r+1]:n[0],h=x.sub(l,a),d=x.sub(c,a),u=x.crossVec2Vec2(h,d),f=.5*u;i+=f,Kn(wr,1,a,1,l,1,c),Pn(e,f*o,wr)}return e.mul(1/i),e}var Vv=Math.sqrt,zv=Math.PI,zp=Z(0,0),Ms=(function(n){Ri(t,n);function t(e,i){var s=this;return s instanceof t?(s=n.call(this)||this,s.m_type=t.TYPE,s.m_p=x.zero(),s.m_radius=1,typeof e=="object"&&x.isValid(e)?(s.m_p.setVec2(e),typeof i=="number"&&(s.m_radius=i)):typeof e=="number"&&(s.m_radius=e),s):new t(e,i)}return t.prototype._serialize=function(){return{type:this.m_type,p:this.m_p,radius:this.m_radius}},t._deserialize=function(e){return new t(e.p,e.radius)},t.prototype._reset=function(){},t.prototype.getType=function(){return this.m_type},t.prototype.getRadius=function(){return this.m_radius},t.prototype.getCenter=function(){return this.m_p},t.prototype._clone=function(){var e=new t;return e.m_type=this.m_type,e.m_radius=this.m_radius,e.m_p=this.m_p.clone(),e},t.prototype.getChildCount=function(){return 1},t.prototype.testPoint=function(e,i){var s=ee(zp,e,this.m_p);return Rr(i,s)<=this.m_radius*this.m_radius},t.prototype.rayCast=function(e,i,s,r){var o=x.add(s.p,et.mulVec2(s.q,this.m_p)),a=x.sub(i.p1,o),l=x.dot(a,a)-this.m_radius*this.m_radius,c=x.sub(i.p2,i.p1),h=x.dot(a,c),d=x.dot(c,c),u=h*h-d*l;if(u<0||d<Fi)return!1;var f=-(h+Vv(u));return 0<=f&&f<=i.maxFraction*d?(f/=d,e.fraction=f,e.normal=x.add(a,x.mulNumVec2(f,c)),e.normal.normalize(),!0):!1},t.prototype.computeAABB=function(e,i,s){var r=ee(zp,i,this.m_p);gi(e.lowerBound,r.x-this.m_radius,r.y-this.m_radius),gi(e.upperBound,r.x+this.m_radius,r.y+this.m_radius)},t.prototype.computeMass=function(e,i){e.mass=i*zv*this.m_radius*this.m_radius,Y(e.center,this.m_p),e.I=e.mass*(.5*this.m_radius*this.m_radius+Cr(this.m_p))},t.prototype.computeDistanceProxy=function(e){e.m_vertices[0]=this.m_p,e.m_vertices.length=1,e.m_count=1,e.m_radius=this.m_radius},t.TYPE="circle",t})(Lr),Gv=Math.abs,Hv=Math.PI,Wv={frequencyHz:0,dampingRatio:0},Gp=(function(n){Ri(t,n);function t(e,i,s,r,o){var a=this;if(!(a instanceof t))return new t(e,i,s,r,o);if(s&&r&&"m_type"in r&&"x"in s&&"y"in s){var l=s;s=r,r=l}return e=Qi(e,Wv),a=n.call(this,e,i,s)||this,i=a.m_bodyA,s=a.m_bodyB,a.m_type=t.TYPE,a.m_localAnchorA=x.clone(r?i.getLocalPoint(r):e.localAnchorA||x.zero()),a.m_localAnchorB=x.clone(o?s.getLocalPoint(o):e.localAnchorB||x.zero()),a.m_length=Number.isFinite(e.length)?e.length:x.distance(i.getWorldPoint(a.m_localAnchorA),s.getWorldPoint(a.m_localAnchorB)),a.m_frequencyHz=e.frequencyHz,a.m_dampingRatio=e.dampingRatio,a.m_impulse=0,a.m_gamma=0,a.m_bias=0,a}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,frequencyHz:this.m_frequencyHz,dampingRatio:this.m_dampingRatio,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,length:this.m_length,impulse:this.m_impulse,gamma:this.m_gamma,bias:this.m_bias}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(Ee,e.bodyA,i),e.bodyB=s(Ee,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){e.anchorA?this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)):e.localAnchorA&&this.m_localAnchorA.setVec2(e.localAnchorA),e.anchorB?this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)):e.localAnchorB&&this.m_localAnchorB.setVec2(e.localAnchorB),e.length>0?this.m_length=+e.length:e.length<0||(e.anchorA||e.anchorA||e.anchorA||e.anchorA)&&(this.m_length=x.distance(this.m_bodyA.getWorldPoint(this.m_localAnchorA),this.m_bodyB.getWorldPoint(this.m_localAnchorB))),Number.isFinite(e.frequencyHz)&&(this.m_frequencyHz=e.frequencyHz),Number.isFinite(e.dampingRatio)&&(this.m_dampingRatio=e.dampingRatio)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.setLength=function(e){this.m_length=e},t.prototype.getLength=function(){return this.m_length},t.prototype.setFrequency=function(e){this.m_frequencyHz=e},t.prototype.getFrequency=function(){return this.m_frequencyHz},t.prototype.setDampingRatio=function(e){this.m_dampingRatio=e},t.prototype.getDampingRatio=function(){return this.m_dampingRatio},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return x.mulNumVec2(this.m_impulse,this.m_u).mul(e)},t.prototype.getReactionTorque=function(e){return 0},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyA.c_velocity.v,o=this.m_bodyA.c_velocity.w,a=this.m_bodyB.c_position.c,l=this.m_bodyB.c_position.a,c=this.m_bodyB.c_velocity.v,h=this.m_bodyB.c_velocity.w,d=et.neo(s),u=et.neo(l);this.m_rA=et.mulVec2(d,x.sub(this.m_localAnchorA,this.m_localCenterA)),this.m_rB=et.mulVec2(u,x.sub(this.m_localAnchorB,this.m_localCenterB)),this.m_u=x.sub(x.add(a,this.m_rB),x.add(i,this.m_rA));var f=this.m_u.length();f>Ct.linearSlop?this.m_u.mul(1/f):this.m_u.setNum(0,0);var p=x.crossVec2Vec2(this.m_rA,this.m_u),g=x.crossVec2Vec2(this.m_rB,this.m_u),m=this.m_invMassA+this.m_invIA*p*p+this.m_invMassB+this.m_invIB*g*g;if(this.m_mass=m!=0?1/m:0,this.m_frequencyHz>0){var _=f-this.m_length,y=2*Hv*this.m_frequencyHz,M=2*this.m_mass*this.m_dampingRatio*y,A=this.m_mass*y*y,w=e.dt;this.m_gamma=w*(M+w*A),this.m_gamma=this.m_gamma!=0?1/this.m_gamma:0,this.m_bias=_*w*A*this.m_gamma,m+=this.m_gamma,this.m_mass=m!=0?1/m:0}else this.m_gamma=0,this.m_bias=0;if(e.warmStarting){this.m_impulse*=e.dtRatio;var S=x.mulNumVec2(this.m_impulse,this.m_u);r.subMul(this.m_invMassA,S),o-=this.m_invIA*x.crossVec2Vec2(this.m_rA,S),c.addMul(this.m_invMassB,S),h+=this.m_invIB*x.crossVec2Vec2(this.m_rB,S)}else this.m_impulse=0;this.m_bodyA.c_velocity.v.setVec2(r),this.m_bodyA.c_velocity.w=o,this.m_bodyB.c_velocity.v.setVec2(c),this.m_bodyB.c_velocity.w=h},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=x.add(i,x.crossNumVec2(s,this.m_rA)),l=x.add(r,x.crossNumVec2(o,this.m_rB)),c=x.dot(this.m_u,l)-x.dot(this.m_u,a),h=-this.m_mass*(c+this.m_bias+this.m_gamma*this.m_impulse);this.m_impulse+=h;var d=x.mulNumVec2(h,this.m_u);i.subMul(this.m_invMassA,d),s-=this.m_invIA*x.crossVec2Vec2(this.m_rA,d),r.addMul(this.m_invMassB,d),o+=this.m_invIB*x.crossVec2Vec2(this.m_rB,d),this.m_bodyA.c_velocity.v.setVec2(i),this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v.setVec2(r),this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){if(this.m_frequencyHz>0)return!0;var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=et.neo(s),l=et.neo(o),c=et.mulSub(a,this.m_localAnchorA,this.m_localCenterA),h=et.mulSub(l,this.m_localAnchorB,this.m_localCenterB),d=x.sub(x.add(r,h),x.add(i,c)),u=d.normalize(),f=vi(u-this.m_length,-Ct.maxLinearCorrection,Ct.maxLinearCorrection),p=-this.m_mass*f,g=x.mulNumVec2(p,d);return i.subMul(this.m_invMassA,g),s-=this.m_invIA*x.crossVec2Vec2(c,g),r.addMul(this.m_invMassB,g),o+=this.m_invIB*x.crossVec2Vec2(h,g),this.m_bodyA.c_position.c.setVec2(i),this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c.setVec2(r),this.m_bodyB.c_position.a=o,Gv(f)<Ct.linearSlop},t.TYPE="distance-joint",t})(Ei),qv={maxForce:0,maxTorque:0},Hp=(function(n){Ri(t,n);function t(e,i,s,r){var o=this;return o instanceof t?(e=Qi(e,qv),o=n.call(this,e,i,s)||this,i=o.m_bodyA,s=o.m_bodyB,o.m_type=t.TYPE,o.m_localAnchorA=x.clone(r?i.getLocalPoint(r):e.localAnchorA||x.zero()),o.m_localAnchorB=x.clone(r?s.getLocalPoint(r):e.localAnchorB||x.zero()),o.m_linearImpulse=x.zero(),o.m_angularImpulse=0,o.m_maxForce=e.maxForce,o.m_maxTorque=e.maxTorque,o):new t(e,i,s,r)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,maxForce:this.m_maxForce,maxTorque:this.m_maxTorque,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(Ee,e.bodyA,i),e.bodyB=s(Ee,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){e.anchorA?this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)):e.localAnchorA&&this.m_localAnchorA.setVec2(e.localAnchorA),e.anchorB?this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)):e.localAnchorB&&this.m_localAnchorB.setVec2(e.localAnchorB),Number.isFinite(e.maxForce)&&(this.m_maxForce=e.maxForce),Number.isFinite(e.maxTorque)&&(this.m_maxTorque=e.maxTorque)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.setMaxForce=function(e){this.m_maxForce=e},t.prototype.getMaxForce=function(){return this.m_maxForce},t.prototype.setMaxTorque=function(e){this.m_maxTorque=e},t.prototype.getMaxTorque=function(){return this.m_maxTorque},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return x.mulNumVec2(e,this.m_linearImpulse)},t.prototype.getReactionTorque=function(e){return e*this.m_angularImpulse},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.a,s=this.m_bodyA.c_velocity.v,r=this.m_bodyA.c_velocity.w,o=this.m_bodyB.c_position.a,a=this.m_bodyB.c_velocity.v,l=this.m_bodyB.c_velocity.w,c=et.neo(i),h=et.neo(o);this.m_rA=et.mulVec2(c,x.sub(this.m_localAnchorA,this.m_localCenterA)),this.m_rB=et.mulVec2(h,x.sub(this.m_localAnchorB,this.m_localCenterB));var d=this.m_invMassA,u=this.m_invMassB,f=this.m_invIA,p=this.m_invIB,g=new Dn;if(g.ex.x=d+u+f*this.m_rA.y*this.m_rA.y+p*this.m_rB.y*this.m_rB.y,g.ex.y=-f*this.m_rA.x*this.m_rA.y-p*this.m_rB.x*this.m_rB.y,g.ey.x=g.ex.y,g.ey.y=d+u+f*this.m_rA.x*this.m_rA.x+p*this.m_rB.x*this.m_rB.x,this.m_linearMass=g.getInverse(),this.m_angularMass=f+p,this.m_angularMass>0&&(this.m_angularMass=1/this.m_angularMass),e.warmStarting){this.m_linearImpulse.mul(e.dtRatio),this.m_angularImpulse*=e.dtRatio;var m=x.neo(this.m_linearImpulse.x,this.m_linearImpulse.y);s.subMul(d,m),r-=f*(x.crossVec2Vec2(this.m_rA,m)+this.m_angularImpulse),a.addMul(u,m),l+=p*(x.crossVec2Vec2(this.m_rB,m)+this.m_angularImpulse)}else this.m_linearImpulse.setZero(),this.m_angularImpulse=0;this.m_bodyA.c_velocity.v=s,this.m_bodyA.c_velocity.w=r,this.m_bodyB.c_velocity.v=a,this.m_bodyB.c_velocity.w=l},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=this.m_invMassA,l=this.m_invMassB,c=this.m_invIA,h=this.m_invIB,d=e.dt;{var u=o-s,f=-this.m_angularMass*u,p=this.m_angularImpulse,g=d*this.m_maxTorque;this.m_angularImpulse=vi(this.m_angularImpulse+f,-g,g),f=this.m_angularImpulse-p,s-=c*f,o+=h*f}{var u=x.sub(x.add(r,x.crossNumVec2(o,this.m_rB)),x.add(i,x.crossNumVec2(s,this.m_rA))),f=x.neg(Dn.mulVec2(this.m_linearMass,u)),p=this.m_linearImpulse;this.m_linearImpulse.add(f);var g=d*this.m_maxForce;this.m_linearImpulse.lengthSquared()>g*g&&(this.m_linearImpulse.normalize(),this.m_linearImpulse.mul(g)),f=x.sub(this.m_linearImpulse,p),i.subMul(a,f),s-=c*x.crossVec2Vec2(this.m_rA,f),r.addMul(l,f),o+=h*x.crossVec2Vec2(this.m_rB,f)}this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){return!0},t.TYPE="friction-joint",t})(Ei),Js=(function(){function n(t,e,i){typeof t=="object"&&t!==null?(this.ex=Me.clone(t),this.ey=Me.clone(e),this.ez=Me.clone(i)):(this.ex=Me.zero(),this.ey=Me.zero(),this.ez=Me.zero())}return n.prototype.toString=function(){return JSON.stringify(this)},n.isValid=function(t){return t===null||typeof t>"u"?!1:Me.isValid(t.ex)&&Me.isValid(t.ey)&&Me.isValid(t.ez)},n.assert=function(t){},n.prototype.setZero=function(){return this.ex.setZero(),this.ey.setZero(),this.ez.setZero(),this},n.prototype.solve33=function(t){var e=this.ey.y*this.ez.z-this.ey.z*this.ez.y,i=this.ey.z*this.ez.x-this.ey.x*this.ez.z,s=this.ey.x*this.ez.y-this.ey.y*this.ez.x,r=this.ex.x*e+this.ex.y*i+this.ex.z*s;r!==0&&(r=1/r);var o=new Me;return e=this.ey.y*this.ez.z-this.ey.z*this.ez.y,i=this.ey.z*this.ez.x-this.ey.x*this.ez.z,s=this.ey.x*this.ez.y-this.ey.y*this.ez.x,o.x=r*(t.x*e+t.y*i+t.z*s),e=t.y*this.ez.z-t.z*this.ez.y,i=t.z*this.ez.x-t.x*this.ez.z,s=t.x*this.ez.y-t.y*this.ez.x,o.y=r*(this.ex.x*e+this.ex.y*i+this.ex.z*s),e=this.ey.y*t.z-this.ey.z*t.y,i=this.ey.z*t.x-this.ey.x*t.z,s=this.ey.x*t.y-this.ey.y*t.x,o.z=r*(this.ex.x*e+this.ex.y*i+this.ex.z*s),o},n.prototype.solve22=function(t){var e=this.ex.x,i=this.ey.x,s=this.ex.y,r=this.ey.y,o=e*r-i*s;o!==0&&(o=1/o);var a=x.zero();return a.x=o*(r*t.x-i*t.y),a.y=o*(e*t.y-s*t.x),a},n.prototype.getInverse22=function(t){var e=this.ex.x,i=this.ey.x,s=this.ex.y,r=this.ey.y,o=e*r-i*s;o!==0&&(o=1/o),t.ex.x=o*r,t.ey.x=-o*i,t.ex.z=0,t.ex.y=-o*s,t.ey.y=o*e,t.ey.z=0,t.ez.x=0,t.ez.y=0,t.ez.z=0},n.prototype.getSymInverse33=function(t){var e=Me.dot(this.ex,Me.cross(this.ey,this.ez));e!==0&&(e=1/e);var i=this.ex.x,s=this.ey.x,r=this.ez.x,o=this.ey.y,a=this.ez.y,l=this.ez.z;t.ex.x=e*(o*l-a*a),t.ex.y=e*(r*a-s*l),t.ex.z=e*(s*a-r*o),t.ey.x=t.ex.y,t.ey.y=e*(i*l-r*r),t.ey.z=e*(r*s-i*a),t.ez.x=t.ex.z,t.ez.y=t.ey.z,t.ez.z=e*(i*o-s*s)},n.mul=function(t,e){if(e&&"z"in e&&"y"in e&&"x"in e){var i=t.ex.x*e.x+t.ey.x*e.y+t.ez.x*e.z,s=t.ex.y*e.x+t.ey.y*e.y+t.ez.y*e.z,r=t.ex.z*e.x+t.ey.z*e.y+t.ez.z*e.z;return new Me(i,s,r)}else if(e&&"y"in e&&"x"in e){var i=t.ex.x*e.x+t.ey.x*e.y,s=t.ex.y*e.x+t.ey.y*e.y;return x.neo(i,s)}},n.mulVec3=function(t,e){var i=t.ex.x*e.x+t.ey.x*e.y+t.ez.x*e.z,s=t.ex.y*e.x+t.ey.y*e.y+t.ez.y*e.z,r=t.ex.z*e.x+t.ey.z*e.y+t.ez.z*e.z;return new Me(i,s,r)},n.mulVec2=function(t,e){var i=t.ex.x*e.x+t.ey.x*e.y,s=t.ex.y*e.x+t.ey.y*e.y;return x.neo(i,s)},n.add=function(t,e){return new n(Me.add(t.ex,e.ex),Me.add(t.ey,e.ey),Me.add(t.ez,e.ez))},n})(),Wp=Math.abs,di;(function(n){n[n.inactiveLimit=0]="inactiveLimit",n[n.atLowerLimit=1]="atLowerLimit",n[n.atUpperLimit=2]="atUpperLimit",n[n.equalLimits=3]="equalLimits"})(di||(di={}));var ho={lowerAngle:0,upperAngle:0,maxMotorTorque:0,motorSpeed:0,enableLimit:!1,enableMotor:!1},Ys=(function(n){Ri(t,n);function t(e,i,s,r){var o=this,a,l,c,h,d,u;return o instanceof t?(e=e??{},o=n.call(this,e,i,s)||this,i=o.m_bodyA,s=o.m_bodyB,o.m_mass=new Js,o.m_limitState=di.inactiveLimit,o.m_type=t.TYPE,x.isValid(r)?o.m_localAnchorA=i.getLocalPoint(r):x.isValid(e.localAnchorA)?o.m_localAnchorA=x.clone(e.localAnchorA):o.m_localAnchorA=x.zero(),x.isValid(r)?o.m_localAnchorB=s.getLocalPoint(r):x.isValid(e.localAnchorB)?o.m_localAnchorB=x.clone(e.localAnchorB):o.m_localAnchorB=x.zero(),Number.isFinite(e.referenceAngle)?o.m_referenceAngle=e.referenceAngle:o.m_referenceAngle=s.getAngle()-i.getAngle(),o.m_impulse=new Me,o.m_motorImpulse=0,o.m_lowerAngle=(a=e.lowerAngle)!==null&&a!==void 0?a:ho.lowerAngle,o.m_upperAngle=(l=e.upperAngle)!==null&&l!==void 0?l:ho.upperAngle,o.m_maxMotorTorque=(c=e.maxMotorTorque)!==null&&c!==void 0?c:ho.maxMotorTorque,o.m_motorSpeed=(h=e.motorSpeed)!==null&&h!==void 0?h:ho.motorSpeed,o.m_enableLimit=(d=e.enableLimit)!==null&&d!==void 0?d:ho.enableLimit,o.m_enableMotor=(u=e.enableMotor)!==null&&u!==void 0?u:ho.enableMotor,o):new t(e,i,s,r)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,lowerAngle:this.m_lowerAngle,upperAngle:this.m_upperAngle,maxMotorTorque:this.m_maxMotorTorque,motorSpeed:this.m_motorSpeed,enableLimit:this.m_enableLimit,enableMotor:this.m_enableMotor,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,referenceAngle:this.m_referenceAngle}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(Ee,e.bodyA,i),e.bodyB=s(Ee,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){e.anchorA?this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)):e.localAnchorA&&this.m_localAnchorA.setVec2(e.localAnchorA),e.anchorB?this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)):e.localAnchorB&&this.m_localAnchorB.setVec2(e.localAnchorB),Number.isFinite(e.referenceAngle)&&(this.m_referenceAngle=e.referenceAngle),e.enableLimit!==void 0&&(this.m_enableLimit=e.enableLimit),Number.isFinite(e.lowerAngle)&&(this.m_lowerAngle=e.lowerAngle),Number.isFinite(e.upperAngle)&&(this.m_upperAngle=e.upperAngle),Number.isFinite(e.maxMotorTorque)&&(this.m_maxMotorTorque=e.maxMotorTorque),Number.isFinite(e.motorSpeed)&&(this.m_motorSpeed=e.motorSpeed),e.enableMotor!==void 0&&(this.m_enableMotor=e.enableMotor)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.getReferenceAngle=function(){return this.m_referenceAngle},t.prototype.getJointAngle=function(){var e=this.m_bodyA,i=this.m_bodyB;return i.m_sweep.a-e.m_sweep.a-this.m_referenceAngle},t.prototype.getJointSpeed=function(){var e=this.m_bodyA,i=this.m_bodyB;return i.m_angularVelocity-e.m_angularVelocity},t.prototype.isMotorEnabled=function(){return this.m_enableMotor},t.prototype.enableMotor=function(e){e!=this.m_enableMotor&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_enableMotor=e)},t.prototype.getMotorTorque=function(e){return e*this.m_motorImpulse},t.prototype.setMotorSpeed=function(e){e!=this.m_motorSpeed&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_motorSpeed=e)},t.prototype.getMotorSpeed=function(){return this.m_motorSpeed},t.prototype.setMaxMotorTorque=function(e){e!=this.m_maxMotorTorque&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_maxMotorTorque=e)},t.prototype.getMaxMotorTorque=function(){return this.m_maxMotorTorque},t.prototype.isLimitEnabled=function(){return this.m_enableLimit},t.prototype.enableLimit=function(e){e!=this.m_enableLimit&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_enableLimit=e,this.m_impulse.z=0)},t.prototype.getLowerLimit=function(){return this.m_lowerAngle},t.prototype.getUpperLimit=function(){return this.m_upperAngle},t.prototype.setLimits=function(e,i){(e!=this.m_lowerAngle||i!=this.m_upperAngle)&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_impulse.z=0,this.m_lowerAngle=e,this.m_upperAngle=i)},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return x.neo(this.m_impulse.x,this.m_impulse.y).mul(e)},t.prototype.getReactionTorque=function(e){return e*this.m_impulse.z},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.a,s=this.m_bodyA.c_velocity.v,r=this.m_bodyA.c_velocity.w,o=this.m_bodyB.c_position.a,a=this.m_bodyB.c_velocity.v,l=this.m_bodyB.c_velocity.w,c=et.neo(i),h=et.neo(o);this.m_rA=et.mulVec2(c,x.sub(this.m_localAnchorA,this.m_localCenterA)),this.m_rB=et.mulVec2(h,x.sub(this.m_localAnchorB,this.m_localCenterB));var d=this.m_invMassA,u=this.m_invMassB,f=this.m_invIA,p=this.m_invIB,g=f+p===0;if(this.m_mass.ex.x=d+u+this.m_rA.y*this.m_rA.y*f+this.m_rB.y*this.m_rB.y*p,this.m_mass.ey.x=-this.m_rA.y*this.m_rA.x*f-this.m_rB.y*this.m_rB.x*p,this.m_mass.ez.x=-this.m_rA.y*f-this.m_rB.y*p,this.m_mass.ex.y=this.m_mass.ey.x,this.m_mass.ey.y=d+u+this.m_rA.x*this.m_rA.x*f+this.m_rB.x*this.m_rB.x*p,this.m_mass.ez.y=this.m_rA.x*f+this.m_rB.x*p,this.m_mass.ex.z=this.m_mass.ez.x,this.m_mass.ey.z=this.m_mass.ez.y,this.m_mass.ez.z=f+p,this.m_motorMass=f+p,this.m_motorMass>0&&(this.m_motorMass=1/this.m_motorMass),(this.m_enableMotor==!1||g)&&(this.m_motorImpulse=0),this.m_enableLimit&&g==!1){var m=o-i-this.m_referenceAngle;Wp(this.m_upperAngle-this.m_lowerAngle)<2*Ct.angularSlop?this.m_limitState=di.equalLimits:m<=this.m_lowerAngle?(this.m_limitState!=di.atLowerLimit&&(this.m_impulse.z=0),this.m_limitState=di.atLowerLimit):m>=this.m_upperAngle?(this.m_limitState!=di.atUpperLimit&&(this.m_impulse.z=0),this.m_limitState=di.atUpperLimit):(this.m_limitState=di.inactiveLimit,this.m_impulse.z=0)}else this.m_limitState=di.inactiveLimit;if(e.warmStarting){this.m_impulse.mul(e.dtRatio),this.m_motorImpulse*=e.dtRatio;var _=x.neo(this.m_impulse.x,this.m_impulse.y);s.subMul(d,_),r-=f*(x.crossVec2Vec2(this.m_rA,_)+this.m_motorImpulse+this.m_impulse.z),a.addMul(u,_),l+=p*(x.crossVec2Vec2(this.m_rB,_)+this.m_motorImpulse+this.m_impulse.z)}else this.m_impulse.setZero(),this.m_motorImpulse=0;this.m_bodyA.c_velocity.v=s,this.m_bodyA.c_velocity.w=r,this.m_bodyB.c_velocity.v=a,this.m_bodyB.c_velocity.w=l},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=this.m_invMassA,l=this.m_invMassB,c=this.m_invIA,h=this.m_invIB,d=c+h===0;if(this.m_enableMotor&&this.m_limitState!=di.equalLimits&&d==!1){var u=o-s-this.m_motorSpeed,f=-this.m_motorMass*u,p=this.m_motorImpulse,g=e.dt*this.m_maxMotorTorque;this.m_motorImpulse=vi(this.m_motorImpulse+f,-g,g),f=this.m_motorImpulse-p,s-=c*f,o+=h*f}if(this.m_enableLimit&&this.m_limitState!=di.inactiveLimit&&d==!1){var m=x.zero();m.addCombine(1,r,1,x.crossNumVec2(o,this.m_rB)),m.subCombine(1,i,1,x.crossNumVec2(s,this.m_rA));var _=o-s,u=new Me(m.x,m.y,_),f=Me.neg(this.m_mass.solve33(u));if(this.m_limitState==di.equalLimits)this.m_impulse.add(f);else if(this.m_limitState==di.atLowerLimit){var y=this.m_impulse.z+f.z;if(y<0){var M=x.combine(-1,m,this.m_impulse.z,x.neo(this.m_mass.ez.x,this.m_mass.ez.y)),A=this.m_mass.solve22(M);f.x=A.x,f.y=A.y,f.z=-this.m_impulse.z,this.m_impulse.x+=A.x,this.m_impulse.y+=A.y,this.m_impulse.z=0}else this.m_impulse.add(f)}else if(this.m_limitState==di.atUpperLimit){var y=this.m_impulse.z+f.z;if(y>0){var M=x.combine(-1,m,this.m_impulse.z,x.neo(this.m_mass.ez.x,this.m_mass.ez.y)),A=this.m_mass.solve22(M);f.x=A.x,f.y=A.y,f.z=-this.m_impulse.z,this.m_impulse.x+=A.x,this.m_impulse.y+=A.y,this.m_impulse.z=0}else this.m_impulse.add(f)}var w=x.neo(f.x,f.y);i.subMul(a,w),s-=c*(x.crossVec2Vec2(this.m_rA,w)+f.z),r.addMul(l,w),o+=h*(x.crossVec2Vec2(this.m_rB,w)+f.z)}else{var u=x.zero();u.addCombine(1,r,1,x.crossNumVec2(o,this.m_rB)),u.subCombine(1,i,1,x.crossNumVec2(s,this.m_rA));var f=this.m_mass.solve22(x.neg(u));this.m_impulse.x+=f.x,this.m_impulse.y+=f.y,i.subMul(a,f),s-=c*x.crossVec2Vec2(this.m_rA,f),r.addMul(l,f),o+=h*x.crossVec2Vec2(this.m_rB,f)}this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=et.neo(s),l=et.neo(o),c=0,h=0,d=this.m_invIA+this.m_invIB==0;if(this.m_enableLimit&&this.m_limitState!=di.inactiveLimit&&d==!1){var u=o-s-this.m_referenceAngle,f=0;if(this.m_limitState==di.equalLimits){var p=vi(u-this.m_lowerAngle,-Ct.maxAngularCorrection,Ct.maxAngularCorrection);f=-this.m_motorMass*p,c=Wp(p)}else if(this.m_limitState==di.atLowerLimit){var p=u-this.m_lowerAngle;c=-p,p=vi(p+Ct.angularSlop,-Ct.maxAngularCorrection,0),f=-this.m_motorMass*p}else if(this.m_limitState==di.atUpperLimit){var p=u-this.m_upperAngle;c=p,p=vi(p-Ct.angularSlop,0,Ct.maxAngularCorrection),f=-this.m_motorMass*p}s-=this.m_invIA*f,o+=this.m_invIB*f}{a.setAngle(s),l.setAngle(o);var g=et.mulVec2(a,x.sub(this.m_localAnchorA,this.m_localCenterA)),m=et.mulVec2(l,x.sub(this.m_localAnchorB,this.m_localCenterB)),p=x.zero();p.addCombine(1,r,1,m),p.subCombine(1,i,1,g),h=p.length();var _=this.m_invMassA,y=this.m_invMassB,M=this.m_invIA,A=this.m_invIB,w=new Dn;w.ex.x=_+y+M*g.y*g.y+A*m.y*m.y,w.ex.y=-M*g.x*g.y-A*m.x*m.y,w.ey.x=w.ex.y,w.ey.y=_+y+M*g.x*g.x+A*m.x*m.x;var S=x.neg(w.solve(p));i.subMul(_,S),s-=M*x.crossVec2Vec2(g,S),r.addMul(y,S),o+=A*x.crossVec2Vec2(m,S)}return this.m_bodyA.c_position.c.setVec2(i),this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c.setVec2(r),this.m_bodyB.c_position.a=o,h<=Ct.linearSlop&&c<=Ct.angularSlop},t.TYPE="revolute-joint",t})(Ei),ya=Math.abs,qp=Math.max,Xv=Math.min,Xi;(function(n){n[n.inactiveLimit=0]="inactiveLimit",n[n.atLowerLimit=1]="atLowerLimit",n[n.atUpperLimit=2]="atUpperLimit",n[n.equalLimits=3]="equalLimits"})(Xi||(Xi={}));var Yv={enableLimit:!1,lowerTranslation:0,upperTranslation:0,enableMotor:!1,maxMotorForce:0,motorSpeed:0},Xp=(function(n){Ri(t,n);function t(e,i,s,r,o){var a=this;return a instanceof t?(e=Qi(e,Yv),a=n.call(this,e,i,s)||this,i=a.m_bodyA,s=a.m_bodyB,a.m_type=t.TYPE,a.m_localAnchorA=x.clone(r?i.getLocalPoint(r):e.localAnchorA||x.zero()),a.m_localAnchorB=x.clone(r?s.getLocalPoint(r):e.localAnchorB||x.zero()),a.m_localXAxisA=x.clone(o?i.getLocalVector(o):e.localAxisA||x.neo(1,0)),a.m_localXAxisA.normalize(),a.m_localYAxisA=x.crossNumVec2(1,a.m_localXAxisA),a.m_referenceAngle=Number.isFinite(e.referenceAngle)?e.referenceAngle:s.getAngle()-i.getAngle(),a.m_impulse=new Me,a.m_motorMass=0,a.m_motorImpulse=0,a.m_lowerTranslation=e.lowerTranslation,a.m_upperTranslation=e.upperTranslation,a.m_maxMotorForce=e.maxMotorForce,a.m_motorSpeed=e.motorSpeed,a.m_enableLimit=e.enableLimit,a.m_enableMotor=e.enableMotor,a.m_limitState=Xi.inactiveLimit,a.m_axis=x.zero(),a.m_perp=x.zero(),a.m_K=new Js,a):new t(e,i,s,r,o)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,lowerTranslation:this.m_lowerTranslation,upperTranslation:this.m_upperTranslation,maxMotorForce:this.m_maxMotorForce,motorSpeed:this.m_motorSpeed,enableLimit:this.m_enableLimit,enableMotor:this.m_enableMotor,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,localAxisA:this.m_localXAxisA,referenceAngle:this.m_referenceAngle}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(Ee,e.bodyA,i),e.bodyB=s(Ee,e.bodyB,i),e.localAxisA=x.clone(e.localAxisA);var r=new t(e);return r},t.prototype._reset=function(e){e.anchorA?this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)):e.localAnchorA&&this.m_localAnchorA.setVec2(e.localAnchorA),e.anchorB?this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)):e.localAnchorB&&this.m_localAnchorB.setVec2(e.localAnchorB),e.localAxisA&&(this.m_localXAxisA.setVec2(e.localAxisA),this.m_localYAxisA.setVec2(x.crossNumVec2(1,e.localAxisA))),Number.isFinite(e.referenceAngle)&&(this.m_referenceAngle=e.referenceAngle),typeof e.enableLimit<"u"&&(this.m_enableLimit=!!e.enableLimit),Number.isFinite(e.lowerTranslation)&&(this.m_lowerTranslation=e.lowerTranslation),Number.isFinite(e.upperTranslation)&&(this.m_upperTranslation=e.upperTranslation),typeof e.enableMotor<"u"&&(this.m_enableMotor=!!e.enableMotor),Number.isFinite(e.maxMotorForce)&&(this.m_maxMotorForce=e.maxMotorForce),Number.isFinite(e.motorSpeed)&&(this.m_motorSpeed=e.motorSpeed)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.getLocalAxisA=function(){return this.m_localXAxisA},t.prototype.getReferenceAngle=function(){return this.m_referenceAngle},t.prototype.getJointTranslation=function(){var e=this.m_bodyA.getWorldPoint(this.m_localAnchorA),i=this.m_bodyB.getWorldPoint(this.m_localAnchorB),s=x.sub(i,e),r=this.m_bodyA.getWorldVector(this.m_localXAxisA),o=x.dot(s,r);return o},t.prototype.getJointSpeed=function(){var e=this.m_bodyA,i=this.m_bodyB,s=et.mulVec2(e.m_xf.q,x.sub(this.m_localAnchorA,e.m_sweep.localCenter)),r=et.mulVec2(i.m_xf.q,x.sub(this.m_localAnchorB,i.m_sweep.localCenter)),o=x.add(e.m_sweep.c,s),a=x.add(i.m_sweep.c,r),l=x.sub(a,o),c=et.mulVec2(e.m_xf.q,this.m_localXAxisA),h=e.m_linearVelocity,d=i.m_linearVelocity,u=e.m_angularVelocity,f=i.m_angularVelocity,p=x.dot(l,x.crossNumVec2(u,c))+x.dot(c,x.sub(x.addCrossNumVec2(d,f,r),x.addCrossNumVec2(h,u,s)));return p},t.prototype.isLimitEnabled=function(){return this.m_enableLimit},t.prototype.enableLimit=function(e){e!=this.m_enableLimit&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_enableLimit=e,this.m_impulse.z=0)},t.prototype.getLowerLimit=function(){return this.m_lowerTranslation},t.prototype.getUpperLimit=function(){return this.m_upperTranslation},t.prototype.setLimits=function(e,i){(e!=this.m_lowerTranslation||i!=this.m_upperTranslation)&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_lowerTranslation=e,this.m_upperTranslation=i,this.m_impulse.z=0)},t.prototype.isMotorEnabled=function(){return this.m_enableMotor},t.prototype.enableMotor=function(e){e!=this.m_enableMotor&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_enableMotor=e)},t.prototype.setMotorSpeed=function(e){e!=this.m_motorSpeed&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_motorSpeed=e)},t.prototype.setMaxMotorForce=function(e){e!=this.m_maxMotorForce&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_maxMotorForce=e)},t.prototype.getMaxMotorForce=function(){return this.m_maxMotorForce},t.prototype.getMotorSpeed=function(){return this.m_motorSpeed},t.prototype.getMotorForce=function(e){return e*this.m_motorImpulse},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return x.combine(this.m_impulse.x,this.m_perp,this.m_motorImpulse+this.m_impulse.z,this.m_axis).mul(e)},t.prototype.getReactionTorque=function(e){return e*this.m_impulse.y},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyA.c_velocity.v,o=this.m_bodyA.c_velocity.w,a=this.m_bodyB.c_position.c,l=this.m_bodyB.c_position.a,c=this.m_bodyB.c_velocity.v,h=this.m_bodyB.c_velocity.w,d=et.neo(s),u=et.neo(l),f=et.mulVec2(d,x.sub(this.m_localAnchorA,this.m_localCenterA)),p=et.mulVec2(u,x.sub(this.m_localAnchorB,this.m_localCenterB)),g=x.zero();g.addCombine(1,a,1,p),g.subCombine(1,i,1,f);var m=this.m_invMassA,_=this.m_invMassB,y=this.m_invIA,M=this.m_invIB;this.m_axis=et.mulVec2(d,this.m_localXAxisA),this.m_a1=x.crossVec2Vec2(x.add(g,f),this.m_axis),this.m_a2=x.crossVec2Vec2(p,this.m_axis),this.m_motorMass=m+_+y*this.m_a1*this.m_a1+M*this.m_a2*this.m_a2,this.m_motorMass>0&&(this.m_motorMass=1/this.m_motorMass);{this.m_perp=et.mulVec2(d,this.m_localYAxisA),this.m_s1=x.crossVec2Vec2(x.add(g,f),this.m_perp),this.m_s2=x.crossVec2Vec2(p,this.m_perp),x.crossVec2Vec2(f,this.m_perp);var A=m+_+y*this.m_s1*this.m_s1+M*this.m_s2*this.m_s2,w=y*this.m_s1+M*this.m_s2,S=y*this.m_s1*this.m_a1+M*this.m_s2*this.m_a2,v=y+M;v==0&&(v=1);var b=y*this.m_a1+M*this.m_a2,I=m+_+y*this.m_a1*this.m_a1+M*this.m_a2*this.m_a2;this.m_K.ex.set(A,w,S),this.m_K.ey.set(w,v,b),this.m_K.ez.set(S,b,I)}if(this.m_enableLimit){var C=x.dot(this.m_axis,g);ya(this.m_upperTranslation-this.m_lowerTranslation)<2*Ct.linearSlop?this.m_limitState=Xi.equalLimits:C<=this.m_lowerTranslation?this.m_limitState!=Xi.atLowerLimit&&(this.m_limitState=Xi.atLowerLimit,this.m_impulse.z=0):C>=this.m_upperTranslation?this.m_limitState!=Xi.atUpperLimit&&(this.m_limitState=Xi.atUpperLimit,this.m_impulse.z=0):(this.m_limitState=Xi.inactiveLimit,this.m_impulse.z=0)}else this.m_limitState=Xi.inactiveLimit,this.m_impulse.z=0;if(this.m_enableMotor==!1&&(this.m_motorImpulse=0),e.warmStarting){this.m_impulse.mul(e.dtRatio),this.m_motorImpulse*=e.dtRatio;var B=x.combine(this.m_impulse.x,this.m_perp,this.m_motorImpulse+this.m_impulse.z,this.m_axis),P=this.m_impulse.x*this.m_s1+this.m_impulse.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_a1,L=this.m_impulse.x*this.m_s2+this.m_impulse.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_a2;r.subMul(m,B),o-=y*P,c.addMul(_,B),h+=M*L}else this.m_impulse.setZero(),this.m_motorImpulse=0;this.m_bodyA.c_velocity.v.setVec2(r),this.m_bodyA.c_velocity.w=o,this.m_bodyB.c_velocity.v.setVec2(c),this.m_bodyB.c_velocity.w=h},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=this.m_invMassA,l=this.m_invMassB,c=this.m_invIA,h=this.m_invIB;if(this.m_enableMotor&&this.m_limitState!=Xi.equalLimits){var d=x.dot(this.m_axis,x.sub(r,i))+this.m_a2*o-this.m_a1*s,u=this.m_motorMass*(this.m_motorSpeed-d),f=this.m_motorImpulse,p=e.dt*this.m_maxMotorForce;this.m_motorImpulse=vi(this.m_motorImpulse+u,-p,p),u=this.m_motorImpulse-f;var g=x.mulNumVec2(u,this.m_axis),m=u*this.m_a1,_=u*this.m_a2;i.subMul(a,g),s-=c*m,r.addMul(l,g),o+=h*_}var y=x.zero();if(y.x+=x.dot(this.m_perp,r)+this.m_s2*o,y.x-=x.dot(this.m_perp,i)+this.m_s1*s,y.y=o-s,this.m_enableLimit&&this.m_limitState!=Xi.inactiveLimit){var M=0;M+=x.dot(this.m_axis,r)+this.m_a2*o,M-=x.dot(this.m_axis,i)+this.m_a1*s;var d=new Me(y.x,y.y,M),A=Me.clone(this.m_impulse),w=this.m_K.solve33(Me.neg(d));this.m_impulse.add(w),this.m_limitState==Xi.atLowerLimit?this.m_impulse.z=qp(this.m_impulse.z,0):this.m_limitState==Xi.atUpperLimit&&(this.m_impulse.z=Xv(this.m_impulse.z,0));var S=x.combine(-1,y,-(this.m_impulse.z-A.z),x.neo(this.m_K.ez.x,this.m_K.ez.y)),v=x.add(this.m_K.solve22(S),x.neo(A.x,A.y));this.m_impulse.x=v.x,this.m_impulse.y=v.y,w=Me.sub(this.m_impulse,A);var g=x.combine(w.x,this.m_perp,w.z,this.m_axis),m=w.x*this.m_s1+w.y+w.z*this.m_a1,_=w.x*this.m_s2+w.y+w.z*this.m_a2;i.subMul(a,g),s-=c*m,r.addMul(l,g),o+=h*_}else{var w=this.m_K.solve22(x.neg(y));this.m_impulse.x+=w.x,this.m_impulse.y+=w.y;var g=x.mulNumVec2(w.x,this.m_perp),m=w.x*this.m_s1+w.y,_=w.x*this.m_s2+w.y;i.subMul(a,g),s-=c*m,r.addMul(l,g),o+=h*_}this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=et.neo(s),l=et.neo(o),c=this.m_invMassA,h=this.m_invMassB,d=this.m_invIA,u=this.m_invIB,f=et.mulVec2(a,x.sub(this.m_localAnchorA,this.m_localCenterA)),p=et.mulVec2(l,x.sub(this.m_localAnchorB,this.m_localCenterB)),g=x.sub(x.add(r,p),x.add(i,f)),m=et.mulVec2(a,this.m_localXAxisA),_=x.crossVec2Vec2(x.add(g,f),m),y=x.crossVec2Vec2(p,m),M=et.mulVec2(a,this.m_localYAxisA),A=x.crossVec2Vec2(x.add(g,f),M),w=x.crossVec2Vec2(p,M),S=new Me,v=x.zero();v.x=x.dot(M,g),v.y=o-s-this.m_referenceAngle;var b=ya(v.x),I=ya(v.y),C=Ct.linearSlop,B=Ct.maxLinearCorrection,P=!1,L=0;if(this.m_enableLimit){var U=x.dot(m,g);ya(this.m_upperTranslation-this.m_lowerTranslation)<2*C?(L=vi(U,-B,B),b=qp(b,ya(U)),P=!0):U<=this.m_lowerTranslation?(L=vi(U-this.m_lowerTranslation+C,-B,0),b=Math.max(b,this.m_lowerTranslation-U),P=!0):U>=this.m_upperTranslation&&(L=vi(U-this.m_upperTranslation-C,0,B),b=Math.max(b,U-this.m_upperTranslation),P=!0)}if(P){var G=c+h+d*A*A+u*w*w,F=d*A+u*w,N=d*A*_+u*w*y,q=d+u;q==0&&(q=1);var z=d*_+u*y,tt=c+h+d*_*_+u*y*y,lt=new Js;lt.ex.set(G,F,N),lt.ey.set(F,q,z),lt.ez.set(N,z,tt);var bt=new Me;bt.x=v.x,bt.y=v.y,bt.z=L,S=lt.solve33(Me.neg(bt))}else{var G=c+h+d*A*A+u*w*w,F=d*A+u*w,q=d+u;q==0&&(q=1);var lt=new Dn;lt.ex.setNum(G,F),lt.ey.setNum(F,q);var kt=lt.solve(x.neg(v));S.x=kt.x,S.y=kt.y,S.z=0}var $=x.combine(S.x,M,S.z,m),ft=S.x*A+S.y+S.z*_,It=S.x*w+S.y+S.z*y;return i.subMul(c,$),s-=d*ft,r.addMul(h,$),o+=u*It,this.m_bodyA.c_position.c=i,this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c=r,this.m_bodyB.c_position.a=o,b<=Ct.linearSlop&&I<=Ct.angularSlop},t.TYPE="prismatic-joint",t})(Ei),Jv={ratio:1},Yp=(function(n){Ri(t,n);function t(e,i,s,r,o,a){var l=this;if(!(l instanceof t))return new t(e,i,s,r,o,a);e=Qi(e,Jv),l=n.call(this,e,i,s)||this,i=l.m_bodyA,s=l.m_bodyB,l.m_type=t.TYPE,l.m_joint1=r||e.joint1,l.m_joint2=o||e.joint2,l.m_ratio=Number.isFinite(a)?a:e.ratio,l.m_type1=l.m_joint1.getType(),l.m_type2=l.m_joint2.getType();var c,h;l.m_bodyC=l.m_joint1.getBodyA(),l.m_bodyA=l.m_joint1.getBodyB();var d=l.m_bodyA.m_xf,u=l.m_bodyA.m_sweep.a,f=l.m_bodyC.m_xf,p=l.m_bodyC.m_sweep.a;if(l.m_type1===Ys.TYPE){var g=l.m_joint1;l.m_localAnchorC=g.m_localAnchorA,l.m_localAnchorA=g.m_localAnchorB,l.m_referenceAngleA=g.m_referenceAngle,l.m_localAxisC=x.zero(),c=u-p-l.m_referenceAngleA}else{var m=l.m_joint1;l.m_localAnchorC=m.m_localAnchorA,l.m_localAnchorA=m.m_localAnchorB,l.m_referenceAngleA=m.m_referenceAngle,l.m_localAxisC=m.m_localXAxisA;var _=l.m_localAnchorC,y=et.mulTVec2(f.q,x.add(et.mulVec2(d.q,l.m_localAnchorA),x.sub(d.p,f.p)));c=x.dot(y,l.m_localAxisC)-x.dot(_,l.m_localAxisC)}l.m_bodyD=l.m_joint2.getBodyA(),l.m_bodyB=l.m_joint2.getBodyB();var M=l.m_bodyB.m_xf,A=l.m_bodyB.m_sweep.a,w=l.m_bodyD.m_xf,S=l.m_bodyD.m_sweep.a;if(l.m_type2===Ys.TYPE){var g=l.m_joint2;l.m_localAnchorD=g.m_localAnchorA,l.m_localAnchorB=g.m_localAnchorB,l.m_referenceAngleB=g.m_referenceAngle,l.m_localAxisD=x.zero(),h=A-S-l.m_referenceAngleB}else{var m=l.m_joint2;l.m_localAnchorD=m.m_localAnchorA,l.m_localAnchorB=m.m_localAnchorB,l.m_referenceAngleB=m.m_referenceAngle,l.m_localAxisD=m.m_localXAxisA;var v=l.m_localAnchorD,b=et.mulTVec2(w.q,x.add(et.mulVec2(M.q,l.m_localAnchorB),x.sub(M.p,w.p)));h=x.dot(b,l.m_localAxisD)-x.dot(v,l.m_localAxisD)}return l.m_constant=c+l.m_ratio*h,l.m_impulse=0,l}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,joint1:this.m_joint1,joint2:this.m_joint2,ratio:this.m_ratio}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(Ee,e.bodyA,i),e.bodyB=s(Ee,e.bodyB,i),e.joint1=s(Ei,e.joint1,i),e.joint2=s(Ei,e.joint2,i);var r=new t(e);return r},t.prototype._reset=function(e){Number.isFinite(e.ratio)&&(this.m_ratio=e.ratio)},t.prototype.getJoint1=function(){return this.m_joint1},t.prototype.getJoint2=function(){return this.m_joint2},t.prototype.setRatio=function(e){this.m_ratio=e},t.prototype.getRatio=function(){return this.m_ratio},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return x.mulNumVec2(this.m_impulse,this.m_JvAC).mul(e)},t.prototype.getReactionTorque=function(e){var i=this.m_impulse*this.m_JwA;return e*i},t.prototype.initVelocityConstraints=function(e){this.m_lcA=this.m_bodyA.m_sweep.localCenter,this.m_lcB=this.m_bodyB.m_sweep.localCenter,this.m_lcC=this.m_bodyC.m_sweep.localCenter,this.m_lcD=this.m_bodyD.m_sweep.localCenter,this.m_mA=this.m_bodyA.m_invMass,this.m_mB=this.m_bodyB.m_invMass,this.m_mC=this.m_bodyC.m_invMass,this.m_mD=this.m_bodyD.m_invMass,this.m_iA=this.m_bodyA.m_invI,this.m_iB=this.m_bodyB.m_invI,this.m_iC=this.m_bodyC.m_invI,this.m_iD=this.m_bodyD.m_invI;var i=this.m_bodyA.c_position.a,s=this.m_bodyA.c_velocity.v,r=this.m_bodyA.c_velocity.w,o=this.m_bodyB.c_position.a,a=this.m_bodyB.c_velocity.v,l=this.m_bodyB.c_velocity.w,c=this.m_bodyC.c_position.a,h=this.m_bodyC.c_velocity.v,d=this.m_bodyC.c_velocity.w,u=this.m_bodyD.c_position.a,f=this.m_bodyD.c_velocity.v,p=this.m_bodyD.c_velocity.w,g=et.neo(i),m=et.neo(o),_=et.neo(c),y=et.neo(u);if(this.m_mass=0,this.m_type1==Ys.TYPE)this.m_JvAC=x.zero(),this.m_JwA=1,this.m_JwC=1,this.m_mass+=this.m_iA+this.m_iC;else{var M=et.mulVec2(_,this.m_localAxisC),A=et.mulSub(_,this.m_localAnchorC,this.m_lcC),w=et.mulSub(g,this.m_localAnchorA,this.m_lcA);this.m_JvAC=M,this.m_JwC=x.crossVec2Vec2(A,M),this.m_JwA=x.crossVec2Vec2(w,M),this.m_mass+=this.m_mC+this.m_mA+this.m_iC*this.m_JwC*this.m_JwC+this.m_iA*this.m_JwA*this.m_JwA}if(this.m_type2==Ys.TYPE)this.m_JvBD=x.zero(),this.m_JwB=this.m_ratio,this.m_JwD=this.m_ratio,this.m_mass+=this.m_ratio*this.m_ratio*(this.m_iB+this.m_iD);else{var M=et.mulVec2(y,this.m_localAxisD),S=et.mulSub(y,this.m_localAnchorD,this.m_lcD),v=et.mulSub(m,this.m_localAnchorB,this.m_lcB);this.m_JvBD=x.mulNumVec2(this.m_ratio,M),this.m_JwD=this.m_ratio*x.crossVec2Vec2(S,M),this.m_JwB=this.m_ratio*x.crossVec2Vec2(v,M),this.m_mass+=this.m_ratio*this.m_ratio*(this.m_mD+this.m_mB)+this.m_iD*this.m_JwD*this.m_JwD+this.m_iB*this.m_JwB*this.m_JwB}this.m_mass=this.m_mass>0?1/this.m_mass:0,e.warmStarting?(s.addMul(this.m_mA*this.m_impulse,this.m_JvAC),r+=this.m_iA*this.m_impulse*this.m_JwA,a.addMul(this.m_mB*this.m_impulse,this.m_JvBD),l+=this.m_iB*this.m_impulse*this.m_JwB,h.subMul(this.m_mC*this.m_impulse,this.m_JvAC),d-=this.m_iC*this.m_impulse*this.m_JwC,f.subMul(this.m_mD*this.m_impulse,this.m_JvBD),p-=this.m_iD*this.m_impulse*this.m_JwD):this.m_impulse=0,this.m_bodyA.c_velocity.v.setVec2(s),this.m_bodyA.c_velocity.w=r,this.m_bodyB.c_velocity.v.setVec2(a),this.m_bodyB.c_velocity.w=l,this.m_bodyC.c_velocity.v.setVec2(h),this.m_bodyC.c_velocity.w=d,this.m_bodyD.c_velocity.v.setVec2(f),this.m_bodyD.c_velocity.w=p},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=this.m_bodyC.c_velocity.v,l=this.m_bodyC.c_velocity.w,c=this.m_bodyD.c_velocity.v,h=this.m_bodyD.c_velocity.w,d=x.dot(this.m_JvAC,i)-x.dot(this.m_JvAC,a)+x.dot(this.m_JvBD,r)-x.dot(this.m_JvBD,c);d+=this.m_JwA*s-this.m_JwC*l+(this.m_JwB*o-this.m_JwD*h);var u=-this.m_mass*d;this.m_impulse+=u,i.addMul(this.m_mA*u,this.m_JvAC),s+=this.m_iA*u*this.m_JwA,r.addMul(this.m_mB*u,this.m_JvBD),o+=this.m_iB*u*this.m_JwB,a.subMul(this.m_mC*u,this.m_JvAC),l-=this.m_iC*u*this.m_JwC,c.subMul(this.m_mD*u,this.m_JvBD),h-=this.m_iD*u*this.m_JwD,this.m_bodyA.c_velocity.v.setVec2(i),this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v.setVec2(r),this.m_bodyB.c_velocity.w=o,this.m_bodyC.c_velocity.v.setVec2(a),this.m_bodyC.c_velocity.w=l,this.m_bodyD.c_velocity.v.setVec2(c),this.m_bodyD.c_velocity.w=h},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=this.m_bodyC.c_position.c,l=this.m_bodyC.c_position.a,c=this.m_bodyD.c_position.c,h=this.m_bodyD.c_position.a,d=et.neo(s),u=et.neo(o),f=et.neo(l),p=et.neo(h),g=0,m,_,y,M,A,w,S,v,b=0;if(this.m_type1==Ys.TYPE)y=x.zero(),A=1,S=1,b+=this.m_iA+this.m_iC,m=s-l-this.m_referenceAngleA;else{var I=et.mulVec2(f,this.m_localAxisC),C=et.mulSub(f,this.m_localAnchorC,this.m_lcC),B=et.mulSub(d,this.m_localAnchorA,this.m_lcA);y=I,S=x.crossVec2Vec2(C,I),A=x.crossVec2Vec2(B,I),b+=this.m_mC+this.m_mA+this.m_iC*S*S+this.m_iA*A*A;var P=x.sub(this.m_localAnchorC,this.m_lcC),L=et.mulTVec2(f,x.add(B,x.sub(i,a)));m=x.dot(x.sub(L,P),this.m_localAxisC)}if(this.m_type2==Ys.TYPE)M=x.zero(),w=this.m_ratio,v=this.m_ratio,b+=this.m_ratio*this.m_ratio*(this.m_iB+this.m_iD),_=o-h-this.m_referenceAngleB;else{var I=et.mulVec2(p,this.m_localAxisD),U=et.mulSub(p,this.m_localAnchorD,this.m_lcD),G=et.mulSub(u,this.m_localAnchorB,this.m_lcB);M=x.mulNumVec2(this.m_ratio,I),v=this.m_ratio*x.crossVec2Vec2(U,I),w=this.m_ratio*x.crossVec2Vec2(G,I),b+=this.m_ratio*this.m_ratio*(this.m_mD+this.m_mB)+this.m_iD*v*v+this.m_iB*w*w;var F=x.sub(this.m_localAnchorD,this.m_lcD),N=et.mulTVec2(p,x.add(G,x.sub(r,c)));_=x.dot(N,this.m_localAxisD)-x.dot(F,this.m_localAxisD)}var q=m+this.m_ratio*_-this.m_constant,z=0;return b>0&&(z=-q/b),i.addMul(this.m_mA*z,y),s+=this.m_iA*z*A,r.addMul(this.m_mB*z,M),o+=this.m_iB*z*w,a.subMul(this.m_mC*z,y),l-=this.m_iC*z*S,c.subMul(this.m_mD*z,M),h-=this.m_iD*z*v,this.m_bodyA.c_position.c.setVec2(i),this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c.setVec2(r),this.m_bodyB.c_position.a=o,this.m_bodyC.c_position.c.setVec2(a),this.m_bodyC.c_position.a=l,this.m_bodyD.c_position.c.setVec2(c),this.m_bodyD.c_position.a=h,g<Ct.linearSlop},t.TYPE="gear-joint",t})(Ei),$v={maxForce:1,maxTorque:1,correctionFactor:.3},Jp=(function(n){Ri(t,n);function t(e,i,s){var r=this;return r instanceof t?(e=Qi(e,$v),r=n.call(this,e,i,s)||this,i=r.m_bodyA,s=r.m_bodyB,r.m_type=t.TYPE,r.m_linearOffset=x.isValid(e.linearOffset)?x.clone(e.linearOffset):i.getLocalPoint(s.getPosition()),r.m_angularOffset=Number.isFinite(e.angularOffset)?e.angularOffset:s.getAngle()-i.getAngle(),r.m_linearImpulse=x.zero(),r.m_angularImpulse=0,r.m_maxForce=e.maxForce,r.m_maxTorque=e.maxTorque,r.m_correctionFactor=e.correctionFactor,r):new t(e,i,s)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,maxForce:this.m_maxForce,maxTorque:this.m_maxTorque,correctionFactor:this.m_correctionFactor,linearOffset:this.m_linearOffset,angularOffset:this.m_angularOffset}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(Ee,e.bodyA,i),e.bodyB=s(Ee,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){Number.isFinite(e.angularOffset)&&(this.m_angularOffset=e.angularOffset),Number.isFinite(e.maxForce)&&(this.m_maxForce=e.maxForce),Number.isFinite(e.maxTorque)&&(this.m_maxTorque=e.maxTorque),Number.isFinite(e.correctionFactor)&&(this.m_correctionFactor=e.correctionFactor),x.isValid(e.linearOffset)&&this.m_linearOffset.set(e.linearOffset)},t.prototype.setMaxForce=function(e){this.m_maxForce=e},t.prototype.getMaxForce=function(){return this.m_maxForce},t.prototype.setMaxTorque=function(e){this.m_maxTorque=e},t.prototype.getMaxTorque=function(){return this.m_maxTorque},t.prototype.setCorrectionFactor=function(e){this.m_correctionFactor=e},t.prototype.getCorrectionFactor=function(){return this.m_correctionFactor},t.prototype.setLinearOffset=function(e){(e.x!=this.m_linearOffset.x||e.y!=this.m_linearOffset.y)&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_linearOffset.set(e))},t.prototype.getLinearOffset=function(){return this.m_linearOffset},t.prototype.setAngularOffset=function(e){e!=this.m_angularOffset&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_angularOffset=e)},t.prototype.getAngularOffset=function(){return this.m_angularOffset},t.prototype.getAnchorA=function(){return this.m_bodyA.getPosition()},t.prototype.getAnchorB=function(){return this.m_bodyB.getPosition()},t.prototype.getReactionForce=function(e){return x.mulNumVec2(e,this.m_linearImpulse)},t.prototype.getReactionTorque=function(e){return e*this.m_angularImpulse},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyA.c_velocity.v,o=this.m_bodyA.c_velocity.w,a=this.m_bodyB.c_position.c,l=this.m_bodyB.c_position.a,c=this.m_bodyB.c_velocity.v,h=this.m_bodyB.c_velocity.w,d=et.neo(s),u=et.neo(l);this.m_rA=et.mulVec2(d,x.sub(this.m_linearOffset,this.m_localCenterA)),this.m_rB=et.mulVec2(u,x.neg(this.m_localCenterB));var f=this.m_invMassA,p=this.m_invMassB,g=this.m_invIA,m=this.m_invIB,_=new Dn;if(_.ex.x=f+p+g*this.m_rA.y*this.m_rA.y+m*this.m_rB.y*this.m_rB.y,_.ex.y=-g*this.m_rA.x*this.m_rA.y-m*this.m_rB.x*this.m_rB.y,_.ey.x=_.ex.y,_.ey.y=f+p+g*this.m_rA.x*this.m_rA.x+m*this.m_rB.x*this.m_rB.x,this.m_linearMass=_.getInverse(),this.m_angularMass=g+m,this.m_angularMass>0&&(this.m_angularMass=1/this.m_angularMass),this.m_linearError=x.zero(),this.m_linearError.addCombine(1,a,1,this.m_rB),this.m_linearError.subCombine(1,i,1,this.m_rA),this.m_angularError=l-s-this.m_angularOffset,e.warmStarting){this.m_linearImpulse.mul(e.dtRatio),this.m_angularImpulse*=e.dtRatio;var y=x.neo(this.m_linearImpulse.x,this.m_linearImpulse.y);r.subMul(f,y),o-=g*(x.crossVec2Vec2(this.m_rA,y)+this.m_angularImpulse),c.addMul(p,y),h+=m*(x.crossVec2Vec2(this.m_rB,y)+this.m_angularImpulse)}else this.m_linearImpulse.setZero(),this.m_angularImpulse=0;this.m_bodyA.c_velocity.v=r,this.m_bodyA.c_velocity.w=o,this.m_bodyB.c_velocity.v=c,this.m_bodyB.c_velocity.w=h},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=this.m_invMassA,l=this.m_invMassB,c=this.m_invIA,h=this.m_invIB,d=e.dt,u=e.inv_dt;{var f=o-s+u*this.m_correctionFactor*this.m_angularError,p=-this.m_angularMass*f,g=this.m_angularImpulse,m=d*this.m_maxTorque;this.m_angularImpulse=vi(this.m_angularImpulse+p,-m,m),p=this.m_angularImpulse-g,s-=c*p,o+=h*p}{var f=x.zero();f.addCombine(1,r,1,x.crossNumVec2(o,this.m_rB)),f.subCombine(1,i,1,x.crossNumVec2(s,this.m_rA)),f.addMul(u*this.m_correctionFactor,this.m_linearError);var p=x.neg(Dn.mulVec2(this.m_linearMass,f)),g=x.clone(this.m_linearImpulse);this.m_linearImpulse.add(p);var m=d*this.m_maxForce;this.m_linearImpulse.clamp(m),p=x.sub(this.m_linearImpulse,g),i.subMul(a,p),s-=c*x.crossVec2Vec2(this.m_rA,p),r.addMul(l,p),o+=h*x.crossVec2Vec2(this.m_rB,p)}this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){return!0},t.TYPE="motor-joint",t})(Ei),Zv=Math.PI,Kv={maxForce:0,frequencyHz:5,dampingRatio:.7},$p=(function(n){Ri(t,n);function t(e,i,s,r){var o=this;return o instanceof t?(e=Qi(e,Kv),o=n.call(this,e,i,s)||this,i=o.m_bodyA,s=o.m_bodyB,o.m_type=t.TYPE,x.isValid(r)?o.m_targetA=x.clone(r):x.isValid(e.target)?o.m_targetA=x.clone(e.target):o.m_targetA=x.zero(),o.m_localAnchorB=Ln.mulTVec2(s.getTransform(),o.m_targetA),o.m_maxForce=e.maxForce,o.m_impulse=x.zero(),o.m_frequencyHz=e.frequencyHz,o.m_dampingRatio=e.dampingRatio,o.m_beta=0,o.m_gamma=0,o.m_rB=x.zero(),o.m_localCenterB=x.zero(),o.m_invMassB=0,o.m_invIB=0,o.m_mass=new Dn,o.m_C=x.zero(),o):new t(e,i,s,r)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,target:this.m_targetA,maxForce:this.m_maxForce,frequencyHz:this.m_frequencyHz,dampingRatio:this.m_dampingRatio,_localAnchorB:this.m_localAnchorB}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(Ee,e.bodyA,i),e.bodyB=s(Ee,e.bodyB,i),e.target=x.clone(e.target);var r=new t(e);return e._localAnchorB&&(r.m_localAnchorB=e._localAnchorB),r},t.prototype._reset=function(e){Number.isFinite(e.maxForce)&&(this.m_maxForce=e.maxForce),Number.isFinite(e.frequencyHz)&&(this.m_frequencyHz=e.frequencyHz),Number.isFinite(e.dampingRatio)&&(this.m_dampingRatio=e.dampingRatio)},t.prototype.setTarget=function(e){x.areEqual(e,this.m_targetA)||(this.m_bodyB.setAwake(!0),this.m_targetA.set(e))},t.prototype.getTarget=function(){return this.m_targetA},t.prototype.setMaxForce=function(e){this.m_maxForce=e},t.prototype.getMaxForce=function(){return this.m_maxForce},t.prototype.setFrequency=function(e){this.m_frequencyHz=e},t.prototype.getFrequency=function(){return this.m_frequencyHz},t.prototype.setDampingRatio=function(e){this.m_dampingRatio=e},t.prototype.getDampingRatio=function(){return this.m_dampingRatio},t.prototype.getAnchorA=function(){return x.clone(this.m_targetA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return x.mulNumVec2(e,this.m_impulse)},t.prototype.getReactionTorque=function(e){return e*0},t.prototype.shiftOrigin=function(e){this.m_targetA.sub(e)},t.prototype.initVelocityConstraints=function(e){this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyB.c_position,s=this.m_bodyB.c_velocity,r=i.c,o=i.a,a=s.v,l=s.w,c=et.neo(o),h=this.m_bodyB.getMass(),d=2*Zv*this.m_frequencyHz,u=2*h*this.m_dampingRatio*d,f=h*(d*d),p=e.dt;this.m_gamma=p*(u+p*f),this.m_gamma!=0&&(this.m_gamma=1/this.m_gamma),this.m_beta=p*f*this.m_gamma,this.m_rB=et.mulVec2(c,x.sub(this.m_localAnchorB,this.m_localCenterB));var g=new Dn;g.ex.x=this.m_invMassB+this.m_invIB*this.m_rB.y*this.m_rB.y+this.m_gamma,g.ex.y=-this.m_invIB*this.m_rB.x*this.m_rB.y,g.ey.x=g.ex.y,g.ey.y=this.m_invMassB+this.m_invIB*this.m_rB.x*this.m_rB.x+this.m_gamma,this.m_mass=g.getInverse(),this.m_C.setVec2(r),this.m_C.addCombine(1,this.m_rB,-1,this.m_targetA),this.m_C.mul(this.m_beta),l*=.98,e.warmStarting?(this.m_impulse.mul(e.dtRatio),a.addMul(this.m_invMassB,this.m_impulse),l+=this.m_invIB*x.crossVec2Vec2(this.m_rB,this.m_impulse)):this.m_impulse.setZero(),s.v.setVec2(a),s.w=l},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyB.c_velocity,s=x.clone(i.v),r=i.w,o=x.crossNumVec2(r,this.m_rB);o.add(s),o.addCombine(1,this.m_C,this.m_gamma,this.m_impulse),o.neg();var a=Dn.mulVec2(this.m_mass,o),l=x.clone(this.m_impulse);this.m_impulse.add(a);var c=e.dt*this.m_maxForce;this.m_impulse.clamp(c),a=x.sub(this.m_impulse,l),s.addMul(this.m_invMassB,a),r+=this.m_invIB*x.crossVec2Vec2(this.m_rB,a),i.v.setVec2(s),i.w=r},t.prototype.solvePositionConstraints=function(e){return!0},t.TYPE="mouse-joint",t})(Ei),jv=Math.abs,Qv={collideConnected:!0},Zp=(function(n){Ri(t,n);function t(e,i,s,r,o,a,l,c){var h=this;return h instanceof t?(e=Qi(e,Qv),h=n.call(this,e,i,s)||this,i=h.m_bodyA,s=h.m_bodyB,h.m_type=t.TYPE,h.m_groundAnchorA=x.clone(r||e.groundAnchorA||x.neo(-1,1)),h.m_groundAnchorB=x.clone(o||e.groundAnchorB||x.neo(1,1)),h.m_localAnchorA=x.clone(a?i.getLocalPoint(a):e.localAnchorA||x.neo(-1,0)),h.m_localAnchorB=x.clone(l?s.getLocalPoint(l):e.localAnchorB||x.neo(1,0)),h.m_lengthA=Number.isFinite(e.lengthA)?e.lengthA:x.distance(a,r),h.m_lengthB=Number.isFinite(e.lengthB)?e.lengthB:x.distance(l,o),h.m_ratio=Number.isFinite(c)?c:e.ratio,h.m_constant=h.m_lengthA+h.m_ratio*h.m_lengthB,h.m_impulse=0,h):new t(e,i,s,r,o,a,l,c)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,groundAnchorA:this.m_groundAnchorA,groundAnchorB:this.m_groundAnchorB,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,lengthA:this.m_lengthA,lengthB:this.m_lengthB,ratio:this.m_ratio}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(Ee,e.bodyA,i),e.bodyB=s(Ee,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){x.isValid(e.groundAnchorA)&&this.m_groundAnchorA.set(e.groundAnchorA),x.isValid(e.groundAnchorB)&&this.m_groundAnchorB.set(e.groundAnchorB),x.isValid(e.localAnchorA)?this.m_localAnchorA.set(e.localAnchorA):x.isValid(e.anchorA)&&this.m_localAnchorA.set(this.m_bodyA.getLocalPoint(e.anchorA)),x.isValid(e.localAnchorB)?this.m_localAnchorB.set(e.localAnchorB):x.isValid(e.anchorB)&&this.m_localAnchorB.set(this.m_bodyB.getLocalPoint(e.anchorB)),Number.isFinite(e.lengthA)&&(this.m_lengthA=e.lengthA),Number.isFinite(e.lengthB)&&(this.m_lengthB=e.lengthB),Number.isFinite(e.ratio)&&(this.m_ratio=e.ratio)},t.prototype.getGroundAnchorA=function(){return this.m_groundAnchorA},t.prototype.getGroundAnchorB=function(){return this.m_groundAnchorB},t.prototype.getLengthA=function(){return this.m_lengthA},t.prototype.getLengthB=function(){return this.m_lengthB},t.prototype.getRatio=function(){return this.m_ratio},t.prototype.getCurrentLengthA=function(){var e=this.m_bodyA.getWorldPoint(this.m_localAnchorA),i=this.m_groundAnchorA;return x.distance(e,i)},t.prototype.getCurrentLengthB=function(){var e=this.m_bodyB.getWorldPoint(this.m_localAnchorB),i=this.m_groundAnchorB;return x.distance(e,i)},t.prototype.shiftOrigin=function(e){this.m_groundAnchorA.sub(e),this.m_groundAnchorB.sub(e)},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return x.mulNumVec2(this.m_impulse,this.m_uB).mul(e)},t.prototype.getReactionTorque=function(e){return 0},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyA.c_velocity.v,o=this.m_bodyA.c_velocity.w,a=this.m_bodyB.c_position.c,l=this.m_bodyB.c_position.a,c=this.m_bodyB.c_velocity.v,h=this.m_bodyB.c_velocity.w,d=et.neo(s),u=et.neo(l);this.m_rA=et.mulVec2(d,x.sub(this.m_localAnchorA,this.m_localCenterA)),this.m_rB=et.mulVec2(u,x.sub(this.m_localAnchorB,this.m_localCenterB)),this.m_uA=x.sub(x.add(i,this.m_rA),this.m_groundAnchorA),this.m_uB=x.sub(x.add(a,this.m_rB),this.m_groundAnchorB);var f=this.m_uA.length(),p=this.m_uB.length();f>10*Ct.linearSlop?this.m_uA.mul(1/f):this.m_uA.setZero(),p>10*Ct.linearSlop?this.m_uB.mul(1/p):this.m_uB.setZero();var g=x.crossVec2Vec2(this.m_rA,this.m_uA),m=x.crossVec2Vec2(this.m_rB,this.m_uB),_=this.m_invMassA+this.m_invIA*g*g,y=this.m_invMassB+this.m_invIB*m*m;if(this.m_mass=_+this.m_ratio*this.m_ratio*y,this.m_mass>0&&(this.m_mass=1/this.m_mass),e.warmStarting){this.m_impulse*=e.dtRatio;var M=x.mulNumVec2(-this.m_impulse,this.m_uA),A=x.mulNumVec2(-this.m_ratio*this.m_impulse,this.m_uB);r.addMul(this.m_invMassA,M),o+=this.m_invIA*x.crossVec2Vec2(this.m_rA,M),c.addMul(this.m_invMassB,A),h+=this.m_invIB*x.crossVec2Vec2(this.m_rB,A)}else this.m_impulse=0;this.m_bodyA.c_velocity.v=r,this.m_bodyA.c_velocity.w=o,this.m_bodyB.c_velocity.v=c,this.m_bodyB.c_velocity.w=h},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=x.add(i,x.crossNumVec2(s,this.m_rA)),l=x.add(r,x.crossNumVec2(o,this.m_rB)),c=-x.dot(this.m_uA,a)-this.m_ratio*x.dot(this.m_uB,l),h=-this.m_mass*c;this.m_impulse+=h;var d=x.mulNumVec2(-h,this.m_uA),u=x.mulNumVec2(-this.m_ratio*h,this.m_uB);i.addMul(this.m_invMassA,d),s+=this.m_invIA*x.crossVec2Vec2(this.m_rA,d),r.addMul(this.m_invMassB,u),o+=this.m_invIB*x.crossVec2Vec2(this.m_rB,u),this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=et.neo(s),l=et.neo(o),c=et.mulVec2(a,x.sub(this.m_localAnchorA,this.m_localCenterA)),h=et.mulVec2(l,x.sub(this.m_localAnchorB,this.m_localCenterB)),d=x.sub(x.add(i,this.m_rA),this.m_groundAnchorA),u=x.sub(x.add(r,this.m_rB),this.m_groundAnchorB),f=d.length(),p=u.length();f>10*Ct.linearSlop?d.mul(1/f):d.setZero(),p>10*Ct.linearSlop?u.mul(1/p):u.setZero();var g=x.crossVec2Vec2(c,d),m=x.crossVec2Vec2(h,u),_=this.m_invMassA+this.m_invIA*g*g,y=this.m_invMassB+this.m_invIB*m*m,M=_+this.m_ratio*this.m_ratio*y;M>0&&(M=1/M);var A=this.m_constant-f-this.m_ratio*p,w=jv(A),S=-M*A,v=x.mulNumVec2(-S,d),b=x.mulNumVec2(-this.m_ratio*S,u);return i.addMul(this.m_invMassA,v),s+=this.m_invIA*x.crossVec2Vec2(c,v),r.addMul(this.m_invMassB,b),o+=this.m_invIB*x.crossVec2Vec2(h,b),this.m_bodyA.c_position.c=i,this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c=r,this.m_bodyB.c_position.a=o,w<Ct.linearSlop},t.TYPE="pulley-joint",t})(Ei),t0=Math.min,wa;(function(n){n[n.inactiveLimit=0]="inactiveLimit",n[n.atLowerLimit=1]="atLowerLimit",n[n.atUpperLimit=2]="atUpperLimit",n[n.equalLimits=3]="equalLimits"})(wa||(wa={}));var e0={maxLength:0},Kp=(function(n){Ri(t,n);function t(e,i,s,r){var o=this;return o instanceof t?(e=Qi(e,e0),o=n.call(this,e,i,s)||this,i=o.m_bodyA,s=o.m_bodyB,o.m_type=t.TYPE,o.m_localAnchorA=x.clone(r?i.getLocalPoint(r):e.localAnchorA||x.neo(-1,0)),o.m_localAnchorB=x.clone(r?s.getLocalPoint(r):e.localAnchorB||x.neo(1,0)),o.m_maxLength=e.maxLength,o.m_mass=0,o.m_impulse=0,o.m_length=0,o.m_state=wa.inactiveLimit,o):new t(e,i,s,r)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,maxLength:this.m_maxLength}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(Ee,e.bodyA,i),e.bodyB=s(Ee,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){Number.isFinite(e.maxLength)&&(this.m_maxLength=e.maxLength)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.setMaxLength=function(e){this.m_maxLength=e},t.prototype.getMaxLength=function(){return this.m_maxLength},t.prototype.getLimitState=function(){return this.m_state},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return x.mulNumVec2(this.m_impulse,this.m_u).mul(e)},t.prototype.getReactionTorque=function(e){return 0},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyA.c_velocity.v,o=this.m_bodyA.c_velocity.w,a=this.m_bodyB.c_position.c,l=this.m_bodyB.c_position.a,c=this.m_bodyB.c_velocity.v,h=this.m_bodyB.c_velocity.w,d=et.neo(s),u=et.neo(l);this.m_rA=et.mulSub(d,this.m_localAnchorA,this.m_localCenterA),this.m_rB=et.mulSub(u,this.m_localAnchorB,this.m_localCenterB),this.m_u=x.zero(),this.m_u.addCombine(1,a,1,this.m_rB),this.m_u.subCombine(1,i,1,this.m_rA),this.m_length=this.m_u.length();var f=this.m_length-this.m_maxLength;if(f>0?this.m_state=wa.atUpperLimit:this.m_state=wa.inactiveLimit,this.m_length>Ct.linearSlop)this.m_u.mul(1/this.m_length);else{this.m_u.setZero(),this.m_mass=0,this.m_impulse=0;return}var p=x.crossVec2Vec2(this.m_rA,this.m_u),g=x.crossVec2Vec2(this.m_rB,this.m_u),m=this.m_invMassA+this.m_invIA*p*p+this.m_invMassB+this.m_invIB*g*g;if(this.m_mass=m!=0?1/m:0,e.warmStarting){this.m_impulse*=e.dtRatio;var _=x.mulNumVec2(this.m_impulse,this.m_u);r.subMul(this.m_invMassA,_),o-=this.m_invIA*x.crossVec2Vec2(this.m_rA,_),c.addMul(this.m_invMassB,_),h+=this.m_invIB*x.crossVec2Vec2(this.m_rB,_)}else this.m_impulse=0;this.m_bodyA.c_velocity.v.setVec2(r),this.m_bodyA.c_velocity.w=o,this.m_bodyB.c_velocity.v.setVec2(c),this.m_bodyB.c_velocity.w=h},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=x.addCrossNumVec2(i,s,this.m_rA),l=x.addCrossNumVec2(r,o,this.m_rB),c=this.m_length-this.m_maxLength,h=x.dot(this.m_u,x.sub(l,a));c<0&&(h+=e.inv_dt*c);var d=-this.m_mass*h,u=this.m_impulse;this.m_impulse=t0(0,this.m_impulse+d),d=this.m_impulse-u;var f=x.mulNumVec2(d,this.m_u);i.subMul(this.m_invMassA,f),s-=this.m_invIA*x.crossVec2Vec2(this.m_rA,f),r.addMul(this.m_invMassB,f),o+=this.m_invIB*x.crossVec2Vec2(this.m_rB,f),this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=et.neo(s),l=et.neo(o),c=et.mulSub(a,this.m_localAnchorA,this.m_localCenterA),h=et.mulSub(l,this.m_localAnchorB,this.m_localCenterB),d=x.zero();d.addCombine(1,r,1,h),d.subCombine(1,i,1,c);var u=d.normalize(),f=u-this.m_maxLength;f=vi(f,0,Ct.maxLinearCorrection);var p=-this.m_mass*f,g=x.mulNumVec2(p,d);return i.subMul(this.m_invMassA,g),s-=this.m_invIA*x.crossVec2Vec2(c,g),r.addMul(this.m_invMassB,g),o+=this.m_invIB*x.crossVec2Vec2(h,g),this.m_bodyA.c_position.c.setVec2(i),this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c.setVec2(r),this.m_bodyB.c_position.a=o,u-this.m_maxLength<Ct.linearSlop},t.TYPE="rope-joint",t})(Ei),i0=Math.abs,n0=Math.PI,s0={frequencyHz:0,dampingRatio:0},jp=(function(n){Ri(t,n);function t(e,i,s,r){var o=this;return o instanceof t?(e=Qi(e,s0),o=n.call(this,e,i,s)||this,i=o.m_bodyA,s=o.m_bodyB,o.m_type=t.TYPE,o.m_localAnchorA=x.clone(r?i.getLocalPoint(r):e.localAnchorA||x.zero()),o.m_localAnchorB=x.clone(r?s.getLocalPoint(r):e.localAnchorB||x.zero()),o.m_referenceAngle=Number.isFinite(e.referenceAngle)?e.referenceAngle:s.getAngle()-i.getAngle(),o.m_frequencyHz=e.frequencyHz,o.m_dampingRatio=e.dampingRatio,o.m_impulse=new Me,o.m_bias=0,o.m_gamma=0,o.m_mass=new Js,o):new t(e,i,s,r)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,frequencyHz:this.m_frequencyHz,dampingRatio:this.m_dampingRatio,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,referenceAngle:this.m_referenceAngle}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(Ee,e.bodyA,i),e.bodyB=s(Ee,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){e.anchorA?this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)):e.localAnchorA&&this.m_localAnchorA.setVec2(e.localAnchorA),e.anchorB?this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)):e.localAnchorB&&this.m_localAnchorB.setVec2(e.localAnchorB),Number.isFinite(e.frequencyHz)&&(this.m_frequencyHz=e.frequencyHz),Number.isFinite(e.dampingRatio)&&(this.m_dampingRatio=e.dampingRatio)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.getReferenceAngle=function(){return this.m_referenceAngle},t.prototype.setFrequency=function(e){this.m_frequencyHz=e},t.prototype.getFrequency=function(){return this.m_frequencyHz},t.prototype.setDampingRatio=function(e){this.m_dampingRatio=e},t.prototype.getDampingRatio=function(){return this.m_dampingRatio},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return x.neo(this.m_impulse.x,this.m_impulse.y).mul(e)},t.prototype.getReactionTorque=function(e){return e*this.m_impulse.z},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.a,s=this.m_bodyA.c_velocity.v,r=this.m_bodyA.c_velocity.w,o=this.m_bodyB.c_position.a,a=this.m_bodyB.c_velocity.v,l=this.m_bodyB.c_velocity.w,c=et.neo(i),h=et.neo(o);this.m_rA=et.mulVec2(c,x.sub(this.m_localAnchorA,this.m_localCenterA)),this.m_rB=et.mulVec2(h,x.sub(this.m_localAnchorB,this.m_localCenterB));var d=this.m_invMassA,u=this.m_invMassB,f=this.m_invIA,p=this.m_invIB,g=new Js;if(g.ex.x=d+u+this.m_rA.y*this.m_rA.y*f+this.m_rB.y*this.m_rB.y*p,g.ey.x=-this.m_rA.y*this.m_rA.x*f-this.m_rB.y*this.m_rB.x*p,g.ez.x=-this.m_rA.y*f-this.m_rB.y*p,g.ex.y=g.ey.x,g.ey.y=d+u+this.m_rA.x*this.m_rA.x*f+this.m_rB.x*this.m_rB.x*p,g.ez.y=this.m_rA.x*f+this.m_rB.x*p,g.ex.z=g.ez.x,g.ey.z=g.ez.y,g.ez.z=f+p,this.m_frequencyHz>0){g.getInverse22(this.m_mass);var m=f+p,_=m>0?1/m:0,y=o-i-this.m_referenceAngle,M=2*n0*this.m_frequencyHz,A=2*_*this.m_dampingRatio*M,w=_*M*M,S=e.dt;this.m_gamma=S*(A+S*w),this.m_gamma=this.m_gamma!=0?1/this.m_gamma:0,this.m_bias=y*S*w*this.m_gamma,m+=this.m_gamma,this.m_mass.ez.z=m!=0?1/m:0}else g.ez.z==0?(g.getInverse22(this.m_mass),this.m_gamma=0,this.m_bias=0):(g.getSymInverse33(this.m_mass),this.m_gamma=0,this.m_bias=0);if(e.warmStarting){this.m_impulse.mul(e.dtRatio);var v=x.neo(this.m_impulse.x,this.m_impulse.y);s.subMul(d,v),r-=f*(x.crossVec2Vec2(this.m_rA,v)+this.m_impulse.z),a.addMul(u,v),l+=p*(x.crossVec2Vec2(this.m_rB,v)+this.m_impulse.z)}else this.m_impulse.setZero();this.m_bodyA.c_velocity.v=s,this.m_bodyA.c_velocity.w=r,this.m_bodyB.c_velocity.v=a,this.m_bodyB.c_velocity.w=l},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=this.m_invMassA,l=this.m_invMassB,c=this.m_invIA,h=this.m_invIB;if(this.m_frequencyHz>0){var d=o-s,u=-this.m_mass.ez.z*(d+this.m_bias+this.m_gamma*this.m_impulse.z);this.m_impulse.z+=u,s-=c*u,o+=h*u;var f=x.zero();f.addCombine(1,r,1,x.crossNumVec2(o,this.m_rB)),f.subCombine(1,i,1,x.crossNumVec2(s,this.m_rA));var p=x.neg(Js.mulVec2(this.m_mass,f));this.m_impulse.x+=p.x,this.m_impulse.y+=p.y;var g=x.clone(p);i.subMul(a,g),s-=c*x.crossVec2Vec2(this.m_rA,g),r.addMul(l,g),o+=h*x.crossVec2Vec2(this.m_rB,g)}else{var f=x.zero();f.addCombine(1,r,1,x.crossNumVec2(o,this.m_rB)),f.subCombine(1,i,1,x.crossNumVec2(s,this.m_rA));var d=o-s,m=new Me(f.x,f.y,d),_=Me.neg(Js.mulVec3(this.m_mass,m));this.m_impulse.add(_);var g=x.neo(_.x,_.y);i.subMul(a,g),s-=c*(x.crossVec2Vec2(this.m_rA,g)+_.z),r.addMul(l,g),o+=h*(x.crossVec2Vec2(this.m_rB,g)+_.z)}this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=et.neo(s),l=et.neo(o),c=this.m_invMassA,h=this.m_invMassB,d=this.m_invIA,u=this.m_invIB,f=et.mulVec2(a,x.sub(this.m_localAnchorA,this.m_localCenterA)),p=et.mulVec2(l,x.sub(this.m_localAnchorB,this.m_localCenterB)),g,m,_=new Js;if(_.ex.x=c+h+f.y*f.y*d+p.y*p.y*u,_.ey.x=-f.y*f.x*d-p.y*p.x*u,_.ez.x=-f.y*d-p.y*u,_.ex.y=_.ey.x,_.ey.y=c+h+f.x*f.x*d+p.x*p.x*u,_.ez.y=f.x*d+p.x*u,_.ex.z=_.ez.x,_.ey.z=_.ez.y,_.ez.z=d+u,this.m_frequencyHz>0){var y=x.zero();y.addCombine(1,r,1,p),y.subCombine(1,i,1,f),g=y.length(),m=0;var M=x.neg(_.solve22(y));i.subMul(c,M),s-=d*x.crossVec2Vec2(f,M),r.addMul(h,M),o+=u*x.crossVec2Vec2(p,M)}else{var y=x.zero();y.addCombine(1,r,1,p),y.subCombine(1,i,1,f);var A=o-s-this.m_referenceAngle;g=y.length(),m=i0(A);var w=new Me(y.x,y.y,A),S=new Me;if(_.ez.z>0)S=Me.neg(_.solve33(w));else{var v=x.neg(_.solve22(y));S.set(v.x,v.y,0)}var M=x.neo(S.x,S.y);i.subMul(c,M),s-=d*(x.crossVec2Vec2(f,M)+S.z),r.addMul(h,M),o+=u*(x.crossVec2Vec2(p,M)+S.z)}return this.m_bodyA.c_position.c=i,this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c=r,this.m_bodyB.c_position.a=o,g<=Ct.linearSlop&&m<=Ct.angularSlop},t.TYPE="weld-joint",t})(Ei),r0=Math.abs,o0=Math.PI,a0={enableMotor:!1,maxMotorTorque:0,motorSpeed:0,frequencyHz:2,dampingRatio:.7},oc=(function(n){Ri(t,n);function t(e,i,s,r,o){var a=this;return a instanceof t?(e=Qi(e,a0),a=n.call(this,e,i,s)||this,i=a.m_bodyA,s=a.m_bodyB,a.m_ax=x.zero(),a.m_ay=x.zero(),a.m_type=t.TYPE,a.m_localAnchorA=x.clone(r?i.getLocalPoint(r):e.localAnchorA||x.zero()),a.m_localAnchorB=x.clone(r?s.getLocalPoint(r):e.localAnchorB||x.zero()),x.isValid(o)?a.m_localXAxisA=i.getLocalVector(o):x.isValid(e.localAxisA)?a.m_localXAxisA=x.clone(e.localAxisA):x.isValid(e.localAxis)?a.m_localXAxisA=x.clone(e.localAxis):a.m_localXAxisA=x.neo(1,0),a.m_localYAxisA=x.crossNumVec2(1,a.m_localXAxisA),a.m_mass=0,a.m_impulse=0,a.m_motorMass=0,a.m_motorImpulse=0,a.m_springMass=0,a.m_springImpulse=0,a.m_maxMotorTorque=e.maxMotorTorque,a.m_motorSpeed=e.motorSpeed,a.m_enableMotor=e.enableMotor,a.m_frequencyHz=e.frequencyHz,a.m_dampingRatio=e.dampingRatio,a.m_bias=0,a.m_gamma=0,a):new t(e,i,s,r,o)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,enableMotor:this.m_enableMotor,maxMotorTorque:this.m_maxMotorTorque,motorSpeed:this.m_motorSpeed,frequencyHz:this.m_frequencyHz,dampingRatio:this.m_dampingRatio,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,localAxisA:this.m_localXAxisA}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(Ee,e.bodyA,i),e.bodyB=s(Ee,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){e.anchorA?this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)):e.localAnchorA&&this.m_localAnchorA.setVec2(e.localAnchorA),e.anchorB?this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)):e.localAnchorB&&this.m_localAnchorB.setVec2(e.localAnchorB),e.localAxisA&&(this.m_localXAxisA.setVec2(e.localAxisA),this.m_localYAxisA.setVec2(x.crossNumVec2(1,e.localAxisA))),e.enableMotor!==void 0&&(this.m_enableMotor=e.enableMotor),Number.isFinite(e.maxMotorTorque)&&(this.m_maxMotorTorque=e.maxMotorTorque),Number.isFinite(e.motorSpeed)&&(this.m_motorSpeed=e.motorSpeed),Number.isFinite(e.frequencyHz)&&(this.m_frequencyHz=e.frequencyHz),Number.isFinite(e.dampingRatio)&&(this.m_dampingRatio=e.dampingRatio)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.getLocalAxisA=function(){return this.m_localXAxisA},t.prototype.getJointTranslation=function(){var e=this.m_bodyA,i=this.m_bodyB,s=e.getWorldPoint(this.m_localAnchorA),r=i.getWorldPoint(this.m_localAnchorB),o=x.sub(r,s),a=e.getWorldVector(this.m_localXAxisA),l=x.dot(o,a);return l},t.prototype.getJointSpeed=function(){var e=this.m_bodyA.m_angularVelocity,i=this.m_bodyB.m_angularVelocity;return i-e},t.prototype.isMotorEnabled=function(){return this.m_enableMotor},t.prototype.enableMotor=function(e){e!=this.m_enableMotor&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_enableMotor=e)},t.prototype.setMotorSpeed=function(e){e!=this.m_motorSpeed&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_motorSpeed=e)},t.prototype.getMotorSpeed=function(){return this.m_motorSpeed},t.prototype.setMaxMotorTorque=function(e){e!=this.m_maxMotorTorque&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_maxMotorTorque=e)},t.prototype.getMaxMotorTorque=function(){return this.m_maxMotorTorque},t.prototype.getMotorTorque=function(e){return e*this.m_motorImpulse},t.prototype.setSpringFrequencyHz=function(e){this.m_frequencyHz=e},t.prototype.getSpringFrequencyHz=function(){return this.m_frequencyHz},t.prototype.setSpringDampingRatio=function(e){this.m_dampingRatio=e},t.prototype.getSpringDampingRatio=function(){return this.m_dampingRatio},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return x.combine(this.m_impulse,this.m_ay,this.m_springImpulse,this.m_ax).mul(e)},t.prototype.getReactionTorque=function(e){return e*this.m_motorImpulse},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_invMassA,s=this.m_invMassB,r=this.m_invIA,o=this.m_invIB,a=this.m_bodyA.c_position.c,l=this.m_bodyA.c_position.a,c=this.m_bodyA.c_velocity.v,h=this.m_bodyA.c_velocity.w,d=this.m_bodyB.c_position.c,u=this.m_bodyB.c_position.a,f=this.m_bodyB.c_velocity.v,p=this.m_bodyB.c_velocity.w,g=et.neo(l),m=et.neo(u),_=et.mulVec2(g,x.sub(this.m_localAnchorA,this.m_localCenterA)),y=et.mulVec2(m,x.sub(this.m_localAnchorB,this.m_localCenterB)),M=x.zero();if(M.addCombine(1,d,1,y),M.subCombine(1,a,1,_),this.m_ay=et.mulVec2(g,this.m_localYAxisA),this.m_sAy=x.crossVec2Vec2(x.add(M,_),this.m_ay),this.m_sBy=x.crossVec2Vec2(y,this.m_ay),this.m_mass=i+s+r*this.m_sAy*this.m_sAy+o*this.m_sBy*this.m_sBy,this.m_mass>0&&(this.m_mass=1/this.m_mass),this.m_springMass=0,this.m_bias=0,this.m_gamma=0,this.m_frequencyHz>0){this.m_ax=et.mulVec2(g,this.m_localXAxisA),this.m_sAx=x.crossVec2Vec2(x.add(M,_),this.m_ax),this.m_sBx=x.crossVec2Vec2(y,this.m_ax);var A=i+s+r*this.m_sAx*this.m_sAx+o*this.m_sBx*this.m_sBx;if(A>0){this.m_springMass=1/A;var w=x.dot(M,this.m_ax),S=2*o0*this.m_frequencyHz,v=2*this.m_springMass*this.m_dampingRatio*S,b=this.m_springMass*S*S,I=e.dt;this.m_gamma=I*(v+I*b),this.m_gamma>0&&(this.m_gamma=1/this.m_gamma),this.m_bias=w*I*b*this.m_gamma,this.m_springMass=A+this.m_gamma,this.m_springMass>0&&(this.m_springMass=1/this.m_springMass)}}else this.m_springImpulse=0;if(this.m_enableMotor?(this.m_motorMass=r+o,this.m_motorMass>0&&(this.m_motorMass=1/this.m_motorMass)):(this.m_motorMass=0,this.m_motorImpulse=0),e.warmStarting){this.m_impulse*=e.dtRatio,this.m_springImpulse*=e.dtRatio,this.m_motorImpulse*=e.dtRatio;var C=x.combine(this.m_impulse,this.m_ay,this.m_springImpulse,this.m_ax),B=this.m_impulse*this.m_sAy+this.m_springImpulse*this.m_sAx+this.m_motorImpulse,P=this.m_impulse*this.m_sBy+this.m_springImpulse*this.m_sBx+this.m_motorImpulse;c.subMul(this.m_invMassA,C),h-=this.m_invIA*B,f.addMul(this.m_invMassB,C),p+=this.m_invIB*P}else this.m_impulse=0,this.m_springImpulse=0,this.m_motorImpulse=0;this.m_bodyA.c_velocity.v.setVec2(c),this.m_bodyA.c_velocity.w=h,this.m_bodyB.c_velocity.v.setVec2(f),this.m_bodyB.c_velocity.w=p},t.prototype.solveVelocityConstraints=function(e){var i=this.m_invMassA,s=this.m_invMassB,r=this.m_invIA,o=this.m_invIB,a=this.m_bodyA.c_velocity.v,l=this.m_bodyA.c_velocity.w,c=this.m_bodyB.c_velocity.v,h=this.m_bodyB.c_velocity.w;{var d=x.dot(this.m_ax,c)-x.dot(this.m_ax,a)+this.m_sBx*h-this.m_sAx*l,u=-this.m_springMass*(d+this.m_bias+this.m_gamma*this.m_springImpulse);this.m_springImpulse+=u;var f=x.mulNumVec2(u,this.m_ax),p=u*this.m_sAx,g=u*this.m_sBx;a.subMul(i,f),l-=r*p,c.addMul(s,f),h+=o*g}{var d=h-l-this.m_motorSpeed,u=-this.m_motorMass*d,m=this.m_motorImpulse,_=e.dt*this.m_maxMotorTorque;this.m_motorImpulse=vi(this.m_motorImpulse+u,-_,_),u=this.m_motorImpulse-m,l-=r*u,h+=o*u}{var d=x.dot(this.m_ay,c)-x.dot(this.m_ay,a)+this.m_sBy*h-this.m_sAy*l,u=-this.m_mass*d;this.m_impulse+=u;var f=x.mulNumVec2(u,this.m_ay),p=u*this.m_sAy,g=u*this.m_sBy;a.subMul(i,f),l-=r*p,c.addMul(s,f),h+=o*g}this.m_bodyA.c_velocity.v.setVec2(a),this.m_bodyA.c_velocity.w=l,this.m_bodyB.c_velocity.v.setVec2(c),this.m_bodyB.c_velocity.w=h},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=et.neo(s),l=et.neo(o),c=et.mulVec2(a,x.sub(this.m_localAnchorA,this.m_localCenterA)),h=et.mulVec2(l,x.sub(this.m_localAnchorB,this.m_localCenterB)),d=x.zero();d.addCombine(1,r,1,h),d.subCombine(1,i,1,c);var u=et.mulVec2(a,this.m_localYAxisA),f=x.crossVec2Vec2(x.add(d,c),u),p=x.crossVec2Vec2(h,u),g=x.dot(d,u),m=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_sAy*this.m_sAy+this.m_invIB*this.m_sBy*this.m_sBy,_=m!=0?-g/m:0,y=x.mulNumVec2(_,u),M=_*f,A=_*p;return i.subMul(this.m_invMassA,y),s-=this.m_invIA*M,r.addMul(this.m_invMassB,y),o+=this.m_invIB*A,this.m_bodyA.c_position.c.setVec2(i),this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c.setVec2(r),this.m_bodyB.c_position.a=o,r0(g)<=Ct.linearSlop},t.TYPE="wheel-joint",t})(Ei),ai,l0=0,Qp={World:xo,Body:Ee,Joint:Ei,Fixture:rc,Shape:Lr},tm={Vec2:x,Vec3:Me,World:xo,Body:Ee,Joint:Ei,Fixture:rc,Shape:Lr},c0=(ai={},ai[Ee.STATIC]=Ee,ai[Ee.DYNAMIC]=Ee,ai[Ee.KINEMATIC]=Ee,ai[yo.TYPE]=yo,ai[ts.TYPE]=ts,ai[$s.TYPE]=$s,ai[Ms.TYPE]=Ms,ai[Gp.TYPE]=Gp,ai[Hp.TYPE]=Hp,ai[Yp.TYPE]=Yp,ai[Jp.TYPE]=Jp,ai[$p.TYPE]=$p,ai[Xp.TYPE]=Xp,ai[Zp.TYPE]=Zp,ai[Ys.TYPE]=Ys,ai[Kp.TYPE]=Kp,ai[jp.TYPE]=jp,ai[oc.TYPE]=oc,ai),h0={rootClass:xo,preSerialize:function(n){return n},postSerialize:function(n,t){return n},preDeserialize:function(n){return n},postDeserialize:function(n,t){return n}},ef=(function(){function n(t){var e=this;this.toJson=function(i){var s=e.options.preSerialize,r=e.options.postSerialize,o=[],a=[i],l={};function c(p,g){if(p.__sid=p.__sid||++l0,!l[p.__sid]){a.push(p);var m=o.length+a.length,_={refIndex:m,refType:g};l[p.__sid]=_}return l[p.__sid]}function h(p){p=s(p);var g=p._serialize();return g=r(g,p),g}function d(p,g){if(g===void 0&&(g=!1),typeof p!="object"||p===null)return p;if(typeof p._serialize=="function"){if(!g){for(var m in Qp)if(p instanceof Qp[m])return c(p,m)}p=h(p)}if(Array.isArray(p)){for(var _=[],y=0;y<p.length;y++)_[y]=d(p[y]);p=_}else{var _={};for(var y in p)p.hasOwnProperty(y)&&(_[y]=d(p[y]));p=_}return p}for(;a.length;){var u=a.shift(),f=d(u,!0);o.push(f)}return o},this.fromJson=function(i){var s=e.options.preDeserialize,r=e.options.postDeserialize,o=e.options.rootClass,a={};function l(d,u,f){(!d||!d._deserialize)&&(d=c0[u.type]);var p=d&&d._deserialize;if(p){u=s(u);var g=d._deserialize,m=g(u,f,c);return m=r(m,u),m}}function c(d,u,f){var p=u.refIndex&&u.refType;if(!p)return l(d,u,f);var g=u;tm[g.refType]&&(d=tm[g.refType]);var m=g.refIndex;if(!a[m]){var _=i[m],y=l(d,_,f);a[m]=y}return a[m]}var h=l(o,i[0],null);return h},this.options=Ci(Ci({},h0),t)}return n})(),Tm=new ef({rootClass:xo});ef.fromJson=Tm.fromJson;ef.toJson=Tm.toJson;var kS=(function(){function n(){}return n.mount=function(t){throw new Error("Not implemented")},n.start=function(t){var e=n.mount();return e.start(t),e},n})();var ac=(function(n){Ri(t,n);function t(e,i,s,r){var o=this;return o instanceof t?(o=n.call(this)||this,o._setAsBox(e,i,s,r),o):new t(e,i,s,r)}return t.TYPE="polygon",t})(ts);Qn.addType(Ms.TYPE,Ms.TYPE,u0);function u0(n,t,e,i,s,r,o){f0(n,e.getShape(),t,r.getShape(),s)}var em=Z(0,0),im=Z(0,0),f0=function(n,t,e,i,s){n.pointCount=0,ee(em,e,t.m_p),ee(im,s,i.m_p);var r=Rr(im,em),o=t.m_radius,a=i.m_radius,l=o+a;r>l*l||(n.type=Xe.e_circles,Y(n.localPoint,t.m_p),qt(n.localNormal),n.pointCount=1,Y(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,ye.e_vertex,0,ye.e_vertex))};Qn.addType($s.TYPE,Ms.TYPE,d0);Qn.addType(yo.TYPE,Ms.TYPE,p0);function d0(n,t,e,i,s,r,o){var a=e.getShape(),l=r.getShape();Em(n,a,t,l,s)}function p0(n,t,e,i,s,r,o){var a=e.getShape(),l=new $s;a.getChildEdge(l,i);var c=l,h=r.getShape();Em(n,c,t,h,s)}var br=Z(0,0),zu=Z(0,0),Gu=Z(0,0),xs=Z(0,0),Mr=Z(0,0),uo=Z(0,0),Em=function(n,t,e,i,s){n.pointCount=0,mm(xs,s,e,i.m_p);var r=t.m_vertex1,o=t.m_vertex2;ie(br,o,r);var a=ct(br,o)-ct(br,xs),l=ct(br,xs)-ct(br,r),c=t.m_radius+i.m_radius;if(l<=0){Y(Mr,r);var h=Rr(xs,r);if(h>c*c)return;if(t.m_hasVertex0){var d=t.m_vertex0,u=r;ie(zu,u,d);var f=ct(zu,u)-ct(zu,xs);if(f>0)return}n.type=Xe.e_circles,qt(n.localNormal),Y(n.localPoint,Mr),n.pointCount=1,Y(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,ye.e_vertex,0,ye.e_vertex);return}if(a<=0){Y(Mr,o);var p=Rr(xs,Mr);if(p>c*c)return;if(t.m_hasVertex3){var g=t.m_vertex3,m=o;ie(Gu,g,m);var _=ct(Gu,xs)-ct(Gu,m);if(_>0)return}n.type=Xe.e_circles,qt(n.localNormal),Y(n.localPoint,Mr),n.pointCount=1,Y(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(1,ye.e_vertex,0,ye.e_vertex);return}var y=Cr(br);Ge(Mr,a/y,r,l/y,o);var M=Rr(xs,Mr);M>c*c||(Ki(uo,1,br),ct(uo,xs)-ct(uo,r)<0&&Ta(uo),Bn(uo),n.type=Xe.e_faceA,Y(n.localNormal,uo),Y(n.localPoint,r),n.pointCount=1,Y(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,ye.e_face,0,ye.e_vertex))},jl=[new ji,new ji],Ql=[new ji,new ji],Ar=[new ji,new ji],tc=Z(0,0),nm=Z(0,0),Hu=Z(0,0),Wu=Br(0,0,0),Sr=Z(0,0),fo=Z(0,0),ec=Z(0,0),sm=Z(0,0),rm=Z(0,0),Ws=Z(0,0),qu=Z(0,0),om=Z(0,0);Qn.addType(ts.TYPE,ts.TYPE,m0);function m0(n,t,e,i,s,r,o){g0(n,e.getShape(),t,r.getShape(),s)}function am(n,t,e,i,s){var r=n.m_count,o=e.m_count,a=n.m_normals,l=n.m_vertices,c=e.m_vertices;_m(Wu,i,t);for(var h=0,d=-1/0,u=0;u<r;++u){yn(Hu,Wu.q,a[u]),ee(nm,Wu,l[u]);for(var f=1/0,p=0;p<o;++p){var g=ct(Hu,c[p])-ct(Hu,nm);g<f&&(f=g)}f>d&&(d=f,h=u)}s.maxSeparation=d,s.bestIndex=h}function _0(n,t,e,i,s,r){var o=t.m_normals,a=s.m_count,l=s.m_vertices,c=s.m_normals;gv(om,r.q,e.q,o[i]);for(var h=0,d=1/0,u=0;u<a;++u){var f=ct(om,c[u]);f<d&&(d=f,h=u)}var p=h,g=p+1<a?p+1:0;ee(n[0].v,r,l[p]),n[0].id.setFeatures(i,ye.e_face,p,ye.e_vertex),ee(n[1].v,r,l[g]),n[1].id.setFeatures(i,ye.e_face,g,ye.e_vertex)}var po={maxSeparation:0,bestIndex:0},g0=function(n,t,e,i,s){n.pointCount=0;var r=t.m_radius+i.m_radius;am(t,e,i,s,po);var o=po.bestIndex,a=po.maxSeparation;if(!(a>r)){am(i,s,t,e,po);var l=po.bestIndex,c=po.maxSeparation;if(!(c>r)){var h,d,u,f,p,g,m=.1*Ct.linearSlop;c>a+m?(h=i,d=t,u=s,f=e,p=l,n.type=Xe.e_faceB,g=!0):(h=t,d=i,u=e,f=s,p=o,n.type=Xe.e_faceA,g=!1),jl[0].recycle(),jl[1].recycle(),_0(jl,h,u,p,d,f);var _=h.m_count,y=h.m_vertices,M=p,A=p+1<_?p+1:0;Y(Sr,y[M]),Y(fo,y[A]),ie(ec,fo,Sr),Bn(ec),Er(sm,ec,1),Ge(rm,.5,Sr,.5,fo),yn(Ws,u.q,ec),Er(qu,Ws,1),ee(Sr,u,Sr),ee(fo,u,fo);var w=ct(qu,Sr),S=-ct(Ws,Sr)+r,v=ct(Ws,fo)+r;Ql[0].recycle(),Ql[1].recycle(),Ar[0].recycle(),Ar[1].recycle(),gi(tc,-Ws.x,-Ws.y);var b=Ea(Ql,jl,tc,S,M);if(!(b<2)){gi(tc,Ws.x,Ws.y);var I=Ea(Ar,Ql,tc,v,A);if(!(I<2)){Y(n.localNormal,sm),Y(n.localPoint,rm);for(var C=0,B=0;B<Ar.length;++B){var P=ct(qu,Ar[B].v)-w;if(P<=r){var L=n.points[C];$u(L.localPoint,f,Ar[B].v),L.id.set(Ar[B].id),g&&L.id.swapFeatures(),++C}}n.pointCount=C}}}}};Qn.addType(ts.TYPE,Ms.TYPE,v0);function v0(n,t,e,i,s,r,o){y0(n,e.getShape(),t,r.getShape(),s)}var Rn=Z(0,0),Xu=Z(0,0),y0=function(n,t,e,i,s){n.pointCount=0,mm(Rn,s,e,i.m_p);for(var r=0,o=-1/0,a=t.m_radius+i.m_radius,l=t.m_count,c=t.m_vertices,h=t.m_normals,d=0;d<l;++d){var u=ct(h[d],Rn)-ct(h[d],c[d]);if(u>a)return;u>o&&(o=u,r=d)}var f=r,p=f+1<l?f+1:0,g=c[f],m=c[p];if(o<Fi){n.pointCount=1,n.type=Xe.e_faceA,Y(n.localNormal,h[r]),Ge(n.localPoint,.5,g,.5,m),Y(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,ye.e_vertex,0,ye.e_vertex);return}var _=ct(Rn,m)-ct(Rn,g)-ct(g,m)+ct(g,g),y=ct(Rn,g)-ct(Rn,m)-ct(m,g)+ct(m,m);if(_<=0){if(Rr(Rn,g)>a*a)return;n.pointCount=1,n.type=Xe.e_faceA,ie(n.localNormal,Rn,g),Bn(n.localNormal),Y(n.localPoint,g),Y(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,ye.e_vertex,0,ye.e_vertex)}else if(y<=0){if(Rr(Rn,m)>a*a)return;n.pointCount=1,n.type=Xe.e_faceA,ie(n.localNormal,Rn,m),Bn(n.localNormal),Y(n.localPoint,m),Y(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,ye.e_vertex,0,ye.e_vertex)}else{Ge(Xu,.5,g,.5,m);var M=ct(Rn,h[f])-ct(Xu,h[f]);if(M>a)return;n.pointCount=1,n.type=Xe.e_faceA,Y(n.localNormal,h[f]),Y(n.localPoint,Xu),Y(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,ye.e_vertex,0,ye.e_vertex)}},x0=Math.min;Qn.addType($s.TYPE,ts.TYPE,b0);Qn.addType(yo.TYPE,ts.TYPE,M0);function b0(n,t,e,i,s,r,o){Rm(n,e.getShape(),t,r.getShape(),s)}var lm=new $s;function M0(n,t,e,i,s,r,o){var a=e.getShape();a.getChildEdge(lm,i),Rm(n,lm,t,r.getShape(),s)}var _n;(function(n){n[n.e_unknown=-1]="e_unknown",n[n.e_edgeA=1]="e_edgeA",n[n.e_edgeB=2]="e_edgeB"})(_n||(_n={}));var cm;(function(n){n[n.e_isolated=0]="e_isolated",n[n.e_concave=1]="e_concave",n[n.e_convex=2]="e_convex"})(cm||(cm={}));var Cm=(function(){function n(){}return n})(),A0=(function(){function n(){this.vertices=[],this.normals=[],this.count=0;for(var t=0;t<Ct.maxPolygonVertices;t++)this.vertices.push(Z(0,0)),this.normals.push(Z(0,0))}return n})(),S0=(function(){function n(){this.v1=Z(0,0),this.v2=Z(0,0),this.normal=Z(0,0),this.sideNormal1=Z(0,0),this.sideNormal2=Z(0,0)}return n.prototype.recycle=function(){qt(this.v1),qt(this.v2),qt(this.normal),qt(this.sideNormal1),qt(this.sideNormal2)},n})(),ic=[new ji,new ji],qs=[new ji,new ji],In=[new ji,new ji],Jn=new Cm,Ni=new Cm,fi=new A0,se=new S0,nc=Z(0,0),xa=Z(0,0),mo=Z(0,0),ba=Z(0,0),Ma=Br(0,0,0),Pe=Z(0,0),$n=Z(0,0),te=Z(0,0),Zn=Z(0,0),li=Z(0,0),ci=Z(0,0),hm=Z(0,0),Xs=Z(0,0),Rm=function(n,t,e,i,s){_m(Ma,e,s),ee(nc,Ma,i.m_centroid);var r=t.m_vertex0,o=t.m_vertex1,a=t.m_vertex2,l=t.m_vertex3,c=t.m_hasVertex0,h=t.m_hasVertex3;ie(mo,a,o),Bn(mo),gi(te,mo.y,-mo.x);var d=ct(te,nc)-ct(te,o),u=0,f=0,p=!1,g=!1;qt($n),qt(Zn),c&&(ie(xa,o,r),Bn(xa),gi($n,xa.y,-xa.x),p=le(xa,mo)>=0,u=x.dot($n,nc)-x.dot($n,r)),h&&(ie(ba,l,a),Bn(ba),gi(Zn,ba.y,-ba.x),g=x.crossVec2Vec2(mo,ba)>0,f=x.dot(Zn,nc)-x.dot(Zn,a));var m;qt(Pe),qt(li),qt(ci),c&&h?p&&g?(m=u>=0||d>=0||f>=0,m?(Y(Pe,te),Y(li,$n),Y(ci,Zn)):(Jt(Pe,-1,te),Jt(li,-1,te),Jt(ci,-1,te))):p?(m=u>=0||d>=0&&f>=0,m?(Y(Pe,te),Y(li,$n),Y(ci,te)):(Jt(Pe,-1,te),Jt(li,-1,Zn),Jt(ci,-1,te))):g?(m=f>=0||u>=0&&d>=0,m?(Y(Pe,te),Y(li,te),Y(ci,Zn)):(Jt(Pe,-1,te),Jt(li,-1,te),Jt(ci,-1,$n))):(m=u>=0&&d>=0&&f>=0,m?(Y(Pe,te),Y(li,te),Y(ci,te)):(Jt(Pe,-1,te),Jt(li,-1,Zn),Jt(ci,-1,$n))):c?p?(m=u>=0||d>=0,m?(Y(Pe,te),Y(li,$n),Jt(ci,-1,te)):(Jt(Pe,-1,te),Y(li,te),Jt(ci,-1,te))):(m=u>=0&&d>=0,m?(Y(Pe,te),Y(li,te),Jt(ci,-1,te)):(Jt(Pe,-1,te),Y(li,te),Jt(ci,-1,$n))):h?g?(m=d>=0||f>=0,m?(Y(Pe,te),Jt(li,-1,te),Y(ci,Zn)):(Jt(Pe,-1,te),Jt(li,-1,te),Y(ci,te))):(m=d>=0&&f>=0,m?(Y(Pe,te),Jt(li,-1,te),Y(ci,te)):(Jt(Pe,-1,te),Jt(li,-1,Zn),Y(ci,te))):(m=d>=0,m?(Y(Pe,te),Jt(li,-1,te),Jt(ci,-1,te)):(Jt(Pe,-1,te),Y(li,te),Y(ci,te))),fi.count=i.m_count;for(var _=0;_<i.m_count;++_)ee(fi.vertices[_],Ma,i.m_vertices[_]),yn(fi.normals[_],Ma.q,i.m_normals[_]);var y=i.m_radius+t.m_radius;n.pointCount=0;{Jn.type=_n.e_edgeA,Jn.index=m?0:1,Jn.separation=1/0;for(var _=0;_<fi.count;++_){var M=fi.vertices[_],A=ct(Pe,M)-ct(Pe,o);A<Jn.separation&&(Jn.separation=A)}}if(Jn.type!=_n.e_unknown&&!(Jn.separation>y)){{Ni.type=_n.e_unknown,Ni.index=-1,Ni.separation=-1/0,gi(hm,-Pe.y,Pe.x);for(var _=0;_<fi.count;++_){Jt(Xs,-1,fi.normals[_]);var w=ct(Xs,fi.vertices[_])-ct(Xs,o),S=ct(Xs,fi.vertices[_])-ct(Xs,a),A=x0(w,S);if(A>y){Ni.type=_n.e_edgeB,Ni.index=_,Ni.separation=A;break}if(ct(Xs,hm)>=0){if(ct(Xs,Pe)-ct(ci,Pe)<-Ct.angularSlop)continue}else if(ct(Xs,Pe)-ct(li,Pe)<-Ct.angularSlop)continue;A>Ni.separation&&(Ni.type=_n.e_edgeB,Ni.index=_,Ni.separation=A)}}if(!(Ni.type!=_n.e_unknown&&Ni.separation>y)){var v=.98,b=.001,I;if(Ni.type==_n.e_unknown?I=Jn:Ni.separation>v*Jn.separation+b?I=Ni:I=Jn,In[0].recycle(),In[1].recycle(),I.type==_n.e_edgeA){n.type=Xe.e_faceA;for(var C=0,B=ct(Pe,fi.normals[0]),_=1;_<fi.count;++_){var P=ct(Pe,fi.normals[_]);P<B&&(B=P,C=_)}var L=C,U=L+1<fi.count?L+1:0;Y(In[0].v,fi.vertices[L]),In[0].id.setFeatures(0,ye.e_face,L,ye.e_vertex),Y(In[1].v,fi.vertices[U]),In[1].id.setFeatures(0,ye.e_face,U,ye.e_vertex),m?(se.i1=0,se.i2=1,Y(se.v1,o),Y(se.v2,a),Y(se.normal,te)):(se.i1=1,se.i2=0,Y(se.v1,a),Y(se.v2,o),Jt(se.normal,-1,te))}else n.type=Xe.e_faceB,Y(In[0].v,o),In[0].id.setFeatures(0,ye.e_vertex,I.index,ye.e_face),Y(In[1].v,a),In[1].id.setFeatures(0,ye.e_vertex,I.index,ye.e_face),se.i1=I.index,se.i2=se.i1+1<fi.count?se.i1+1:0,Y(se.v1,fi.vertices[se.i1]),Y(se.v2,fi.vertices[se.i2]),Y(se.normal,fi.normals[se.i1]);gi(se.sideNormal1,se.normal.y,-se.normal.x),gi(se.sideNormal2,-se.sideNormal1.x,-se.sideNormal1.y),se.sideOffset1=ct(se.sideNormal1,se.v1),se.sideOffset2=ct(se.sideNormal2,se.v2),ic[0].recycle(),ic[1].recycle(),qs[0].recycle(),qs[1].recycle();var G=Ea(ic,In,se.sideNormal1,se.sideOffset1,se.i1);if(!(G<Ct.maxManifoldPoints)){var F=Ea(qs,ic,se.sideNormal2,se.sideOffset2,se.i2);if(!(F<Ct.maxManifoldPoints)){I.type==_n.e_edgeA?(Y(n.localNormal,se.normal),Y(n.localPoint,se.v1)):(Y(n.localNormal,i.m_normals[se.i1]),Y(n.localPoint,i.m_vertices[se.i1]));for(var N=0,_=0;_<Ct.maxManifoldPoints;++_){var q=ct(se.normal,qs[_].v)-ct(se.normal,se.v1);if(q<=y){var z=n.points[N];I.type==_n.e_edgeA?($u(z.localPoint,Ma,qs[_].v),z.id.set(qs[_].id)):(Y(z.localPoint,qs[_].v),z.id.set(qs[_].id),z.id.swapFeatures()),++N}}n.pointCount=N}}}}};var VS=(function(){function n(t,e){this._refMap={},this._map={},this._xmap={},this._data=[],this._entered=[],this._exited=[],this._key=t,this._listener=e}return n.prototype.update=function(t){if(!Array.isArray(t))throw"Invalid data: "+t;this._entered.length=0,this._exited.length=0,this._data.length=t.length;for(var e=0;e<t.length;e++)if(!(typeof t[e]!="object"||t[e]===null)){var i=t[e],s=this._key(i);this._map[s]?delete this._map[s]:this._entered.push(i),this._data[e]=i,this._xmap[s]=i}for(var s in this._map)this._exited.push(this._map[s]),delete this._map[s];var r=this._map;this._map=this._xmap,this._xmap=r;for(var e=0;e<this._exited.length;e++){var i=this._exited[e],o=this._key(i),a=this._refMap[o];this._listener.exit(i,a),delete this._refMap[o]}for(var e=0;e<this._entered.length;e++){var i=this._entered[e],o=this._key(i),a=this._listener.enter(i);a&&(this._refMap[o]=a)}for(var e=0;e<this._data.length;e++)if(!(typeof t[e]!="object"||t[e]===null)){var i=this._data[e],o=this._key(i),a=this._refMap[o];this._listener.update(i,a)}this._entered.length=0,this._exited.length=0,this._data.length=0},n.prototype.ref=function(t){return this._refMap[this._key(t)]},n})();var He=1/120,Ui=.5,Qe=48,tn=.44,As=1.15,cc=-.5,Nr=[{id:"lista",navn:"Lista",tekst:"Jorder og sanddyner. Fin \xE5 l\xE6re p\xE5.",km:0,g:12.5,grep:1,mult:1,seed:71,helning:[.36,1.15],over:1e3,tank:1,len:[14,30],ru:.022,hopp:.2,vask:.12,krater:0},{id:"heia",navn:"Heia",tekst:"Bratte kneiker og stokker over stien.",km:1500,g:12.5,grep:.92,mult:1.4,seed:29,helning:[.5,1.3],over:950,tank:1.12,len:[12,25],ru:.05,hopp:.2,vask:.12,krater:0,blokk:.12,bh:[.16,.3]},{id:"vidda",navn:"Vidda",tekst:"Is og sn\xF8. D\xE5rlig grep, lange sklier.",km:5e3,g:12.5,grep:.36,mult:1.9,seed:44,helning:[.42,1.15],over:1e3,tank:1,len:[16,34],ru:.014,hopp:.24,vask:.1,krater:0},{id:"maanen",navn:"M\xE5nen",tekst:"En sjettedel av tyngden p\xE5 jorda. Store ramper og kratre.",pris:15e3,g:4.4,grep:.95,mult:2.3,seed:90,triks:.5,helning:[.45,1.2],over:1100,tank:1.3,len:[16,34],ru:.03,hopp:.34,vask:0,krater:.26,rampe:1.45},{id:"saturn",navn:"Saturn",tekst:"Kj\xF8r p\xE5 skyene. Litt tyngre enn jorda, og vindkast som skyver bilen.",pris:35e3,g:13.3,grep:.7,mult:2.9,seed:12,helning:[.42,1.2],over:1e3,tank:1.15,len:[17,36],ru:.012,hopp:.3,vask:.2,krater:.08,rampe:1.2,vind:9},{id:"sola",navn:"Sola",tekst:"S\xE5 tungt at du knapt letter. Len bilen over blokker og trapper.",pris:75e3,g:30,grep:1,mult:3.5,seed:58,kraft:1.05,fart:.62,helning:[.16,.5],over:700,tank:1.05,len:[10,20],ru:.012,hopp:0,vask:.08,krater:0,blokk:.34,trapp:.2,bh:[.42,1],ht:[.3,.6]}],Ao=10,sf=3.5,rf=5,of={bak:8,fram:5},af={bak:8,fram:3},hc=[{id:"motor",navn:"Motor",tekst:"Mer kraft og h\xF8yere toppfart",pris:220},{id:"dekk",navn:"Dekk",tekst:"Bedre grep i bratte bakker",pris:180},{id:"demping",navn:"Demping",tekst:"Mykere landinger",pris:180},{id:"tank",navn:"Tank",tekst:"Kj\xF8r lenger p\xE5 hver fylling",pris:200},{id:"balanse",navn:"Balanse",tekst:"Roter raskere i lufta",pris:150}],lf=(n,t)=>t>=Ao?1/0:Math.round(n.pris*1.5**t/10)*10,w0=n=>({moment:8.8+n.motor*1.05,omega:33+n.motor*3.1,mu:.95+n.dekk*.17,hz:2.5+n.demping*.12,demp:.5+n.demping*.042,ro:.25+n.demping*.09,tank:16.5+n.tank*2.2,luft:12.5+n.balanse*1.1,rotfart:4.4+n.balanse*.28}),So=n=>n<=0?0:100*n+25*n*(n+1),Mo=n=>()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},bo=(n,t,e)=>n<t?t:n>e?e:n,T0=n=>n*n*(3-2*n),nf=class{constructor(t){this.b=t,this.R=Mo(t.seed*7919),this.S=[{x:-60,L:78,y:0,dy:0,t:"s"}],this.opp=!0,this.mynter=[],this.kanner=[],this.nesteMynt=26,this.nesteKanne=105,this.c=new Map,this.i=0}slutt(){let t=this.S[this.S.length-1];return[t.x+t.L,t.y+(t.t==="s"||t.t==="r"||t.t==="p"?t.dy:0)]}lag(t){let{b:e,R:i}=this;for(;;){let[s,r]=this.slutt();if(s>t)return;let o=bo(s/e.over,0,1.2),a=e.helning[0]+(e.helning[1]-e.helning[0])*o**.8,l=e.len[0]+i()*(e.len[1]-e.len[0]),c,h=i(),d=s>60&&this.S[this.S.length-1].t==="s";if(d&&h<e.krater)c={x:s,L:l*.9,y:r,dy:-Math.min(5.5,l*.9*a/3.6),t:"k"};else if(d&&h<e.krater+e.vask)c={x:s,L:3.4*(3+(i()*3|0)),y:r,dy:.32+.34*o,t:"w"};else if(d&&h<e.krater+e.vask+(e.blokk||0))c={x:s,L:1.6+2+i()*3.5,y:r,dy:e.bh[0]+(e.bh[1]-e.bh[0])*Math.min(1,o)*(.6+i()*.4),t:"t"};else if(d&&h<e.krater+e.vask+(e.blokk||0)+(e.trapp||0)){let u=2+(i()*3|0);c={x:s,L:u*2.6,y:r,dy:u*(e.ht[0]+(e.ht[1]-e.ht[0])*Math.min(1,o)),t:"p",n:u}}else{let u=this.opp;r>13&&(u=!1),r<-13&&(u=!0),this.opp=!u;let f=a*(.5+i()*.5);if(u&&s>45&&i()<e.hopp){let p=l*.62*(e.rampe||1);c={x:s,L:p,y:r,dy:p*Math.min(f,.85)/2,t:"r"}}else c={x:s,L:l,y:r,dy:(u?1:-1)*l*f/1.5,t:"s"}}this.S.push(c)}}raa(t){this.lag(t+2);let e=this.S,i=this.i;for((i>=e.length||e[i].x>t)&&(i=0);i<e.length-1&&e[i].x+e[i].L<=t;)i++;this.i=i;let s=e[i],r=bo((t-s.x)/s.L,0,1),o=s.y;if(s.t==="s")o+=s.dy*T0(r);else if(s.t==="r")o+=s.dy*r*r;else if(s.t==="t"){let l=r*s.L;o+=s.dy*bo(Math.min(l/.6,(s.L-l)/.6),0,1)}else if(s.t==="p"){let l=r*s.n,c=Math.floor(Math.min(l,s.n-1e-6));o+=s.dy/s.n*(c+bo((l-c)*2.6/.6,0,1))}else s.t==="k"?o+=s.dy*Math.sin(Math.PI*r)**1.5:o+=s.dy*(1-Math.cos(2*Math.PI*Math.round(s.L/3.4)*r))/2;let a=bo((t-20)/60,0,1)*this.b.ru;return o+a*(Math.sin(t*1.35)+Math.sin(t*2.2+1.3)*.55+Math.sin(t*.7+.5)*1.6)}hinder(t){this.lag(t+2);for(let e of this.S)if(e.x+e.L>t)return e.x<=t&&(e.t==="t"||e.t==="p");return!1}pkt(t){let e=this.c.get(t);return e===void 0&&(e=this.raa(t*Ui),this.c.size>6e3&&this.c.clear(),this.c.set(t,e)),e}h(t){let e=Math.floor(t/Ui),i=t/Ui-e;return this.pkt(e)*(1-i)+this.pkt(e+1)*i}helning(t){return(this.h(t+.6)-this.h(t-.6))/1.2}ting(t){let e=this.Rt??=Mo(this.b.seed*131+7);for(;this.nesteMynt<t;){let i=this.nesteMynt,s=5+(e()*4|0),r=i<500?5:i<1200?e()<.5?10:5:e()<.4?20:10,o=this.S.find(c=>c.x<=i+20&&c.x+c.L>i&&c.t==="r"),a=o&&o.x>30,l=a?o.x+o.L-1:i;for(let c=0;c<s;c++){let h=l+c*1.7,d=a?Math.sin(Math.PI*(c+.5)/s)*1.6:0,u=a?Math.max(this.h(h)+1.1,this.h(l)+1.1+d-c*.22):this.h(h)+1.05;this.mynter.push({x:h,y:u,v:r,id:this.mynter.length})}this.nesteMynt=Math.max(i,l)+s*1.7+26+e()*34}for(;this.nesteKanne<t;){let i=this.nesteKanne;this.kanner.push({x:i,y:this.h(i)+1.1,id:this.kanner.length}),this.nesteKanne+=100+Math.min(330,i*.21)+e()*20}}},E0=n=>n.c.getPosition().x,lc=class{constructor(t,e){this.b=t,this.s=w0(e),t.g<10&&(this.s.moment*=t.g/12.5*1.15),this.s.moment*=t.kraft||1,this.s.omega*=t.fart||1,t.g>13&&(this.s.hz*=Math.sqrt(t.g/12.5)),this.T=new nf(t),this.w=new xo({gravity:new x(0,-t.g)}),this.jord=new Map,this.hend=[],this.t=0,this.ferdig=!1,this.krasj=0,this.tom=0,this.aarsak="",this.maks=0,this.bensin=1,this.kr=0,this.sum={avstand:0,mynter:0,triks:0,etapper:0},this.ant={salto:0,luft:0,mynter:0},this.et=1,this.luft=0,this.rot=0,this.vent=null,this.takT=0,this.tak=0,this.kombo=0,this.kt=0,this.bestKombo=0,this.hj=null,this.sup=null,this.turbo=0,this.ant.super=0,this.rest=0;let i=.94+.02,s={filterGroupIndex:-1},r=this.c=this.w.createBody({type:"dynamic",position:new x(0,i),linearDamping:.015,angularDamping:.4});r.createFixture(new ac(1.68,.27,new x(0,.02),0),{density:1.15,friction:.25,restitution:.05,...s}),r.createFixture(new ts([new x(-.6,.29),new x(.78,.29),new x(.34,1.22),new x(-.55,1.22)]),{density:.12,friction:.25,...s}),this.takF=r.createFixture(new ac(.5,.06,new x(-.09,1.29),0),{density:.1,friction:.3,...s});let o=(l,c)=>{let h=this.w.createBody({type:"dynamic",position:new x(l,i+cc)});h.createFixture(new Ms(tn),{density:.55,friction:this.s.mu,restitution:0,...s});let d=this.w.createJoint(new oc({motorSpeed:0,maxMotorTorque:1,enableMotor:!0,frequencyHz:this.s.hz,dampingRatio:this.s.demp},r,h,h.getPosition(),new x(0,1)));return h.k=0,[h,d]};[this.hb,this.jb]=o(-As),[this.hf,this.jf]=o(As);let a=l=>c=>{let h=c.getFixtureA(),d=c.getFixtureB();for(let u of[h,d]){let f=u.getBody();f===this.hb||f===this.hf?f.k+=l:u===this.takF&&(this.tak+=l,l>0&&(this.takFart=Math.hypot(r.getLinearVelocity().x,r.getLinearVelocity().y)))}};this.w.on("begin-contact",a(1)),this.w.on("end-contact",a(-1)),this.w.on("post-solve",(l,c)=>{let h=c.normalImpulses[0]||0;h>this.smell&&(this.smell=h)}),this.smell=0,this.mark(),this.lagre()}mark(){let t=this.c.getPosition().x,e=Math.floor((t-60)/Qe),i=Math.floor((t+170)/Qe);for(let s=Math.max(-1,e);s<=i;s++)if(!this.jord.has(s)){let r=[],o=s*Qe/Ui;for(let c=0;c<=Qe/Ui;c++)r.push(new x((o+c)*Ui,this.T.pkt(o+c)));let a=this.w.createBody(),l=new yo(r,!1);l.setPrevVertex(new x((o-1)*Ui,this.T.pkt(o-1))),l.setNextVertex(new x((o+Qe/Ui+1)*Ui,this.T.pkt(o+Qe/Ui+1))),a.createFixture(l,{friction:this.b.grep}),this.jord.set(s,a)}for(let[s,r]of this.jord)s<e-1&&(this.w.destroyBody(r),this.jord.delete(s));this.vegg||(this.vegg=this.w.createBody(),this.vegg.createFixture(new ac(.5,20,new x(-14,10),0),{friction:0})),this.T.ting(t+170)}lagre(){this.f=[this.c,this.hb,this.hf].map(t=>[t.getPosition().x,t.getPosition().y,t.getAngle()])}pos(t){return[this.c,this.hb,this.hf].map((e,i)=>{let s=e.getPosition(),r=this.f[i];return[r[0]+(s.x-r[0])*t,r[1]+(s.y-r[1])*t,r[2]+(e.getAngle()-r[2])*t]})}inn(t,e,i){e=Math.round(e),this.kr+=e,this.sum[t]+=e,i&&this.hend.push({kr:e,...i})}triks(t,e=1){this.kombo+=e,this.kt=sf;let i=Math.min(this.kombo,rf);this.bestKombo=Math.max(this.bestKombo,i);for(let[s,r]of t)this.inn("triks",s*this.b.mult*i,{...r,x:i})}steg(t,e,i=0){if(this.ferdig)return;this.lagre(),this.t+=He;let{c:s,hb:r,hf:o,s:a,b:l}=this,c=!this.krasj,h=c&&this.bensin>0;t=t&&h,e=e&&c;let d=r.k>0||o.k>0,u=s.getLinearVelocity(),f=u.x*Math.cos(s.getAngle())+u.y*Math.sin(s.getAngle()),p=0,g=.12;t?(p=-a.omega,g=a.moment):e&&(f>1.2||!h?(p=0,g=14):(p=a.omega*.42,g=a.moment*.8));for(let[P,L,U]of[[this.jb,r,1.12],[this.jf,o,.88]]){if(d)P.setMotorSpeed(p),P.setMaxMotorTorque(g*U);else{P.setMaxMotorTorque(0);let N=u.x/tn,q=e?0:t?-Math.min(a.omega,Math.max(0,N)+9):-N,z=L.getAngularVelocity();L.setAngularVelocity(z+bo(q-z,-140*He,140*He))}let G=P.getJointTranslation(),F=Math.max(0,Math.abs(G)-.17);P.setSpringFrequencyHz(a.hz*(1+F*14))}let m=s.getAngularVelocity();if(i=c?i:0,!d&&c&&!this.tak){if(i){let P=i*a.rotfart-m;P*i>0&&s.applyTorque(i*Math.min(a.luft,Math.abs(P)*30)*3.1,!0)}i?this.vippet=1:this.vippet&&s.applyTorque(-Math.sign(m)*Math.min(a.luft*1.1,Math.abs(m)*11)*3.1,!0),s.setAngularDamping(i?.1:1.6)}else{if(this.vippet=0,s.setAngularDamping(.3+a.ro),i&&!this.tak){let L=i>0?t:e;s.applyTorque(i*l.g*(L?r.k&&o.k?3.4:2.3:r.k&&o.k?1.2:1.7),!0)}let P=this.sup;if(P&&P.t<.6&&i===(P.type==="bak"?1:-1)&&m*i<.2&&s.applyTorque(i*Math.min(P.type==="bak"?270:320,(.25-m*i)*95)*Math.sqrt(l.g/12.5),!0),t&&i<=0&&s.applyTorque(-a.moment*(f>a.omega*tn*.9?0:.8)*((r.k>0)+(o.k>0)*.6),!0),t&&i<=0&&r.k&&!o.k){let L=s.getPosition(),U=s.getAngle()-Math.atan(this.T.helning(L.x));U>.3&&s.applyTorque(-Math.min(1.1,(U-.3)*1.7)*l.g*3,!0)}}l.vind&&(this.vind=l.vind*(.25+Math.sin(this.t*.55)*.6+Math.sin(this.t*1.37+2)*.35),c&&this.T&&E0(this)>25&&s.applyForceToCenter(new x(this.vind*(d?.4:1),0),!0)),this.fri=d?0:(this.fri||0)+He,c&&this.fri<.16&&!this.tak&&Math.cos(s.getAngle())>.5&&s.applyForceToCenter(new x(0,-l.g*(d?.5:1.5)*2.9),!0),this.smell=0,this.w.step(He,8,4),this.smell>3.2&&(this.sistSmell||0)<this.t-.15&&(this.sistSmell=this.t,this.hend.push({t:"smell",v:this.smell}));let _=s.getPosition(),y=s.getAngle();if(c&&(this.bensin=Math.max(0,this.bensin-He/(a.tank*l.tank)*(t||e?1:.45))),c&&_.x>this.maks){let P=Math.floor(_.x),L=Math.floor(this.maks);if(this.maks=_.x,P>L){this.rest+=(P-L)*l.mult;let U=Math.floor(this.rest);this.rest-=U,this.inn("avstand",U)}for(;this.maks>=So(this.et);)this.inn("etapper",30*this.et*l.mult,{t:"etappe",n:this.et}),this.et++}let M=Math.cos(y),A=Math.sin(y),w=P=>{let L=P.x-_.x,U=P.y-_.y,G=L*M+U*A,F=-L*A+U*M;return Math.abs(G)<2.15&&F>-1.2&&F<1.6};if(c){for(let P of this.T.mynter)if(!P.tatt&&Math.abs(P.x-_.x)<3&&w(P)){P.tatt=1,this.ant.mynter++;let L=Math.round(P.v*l.mult);this.inn("mynter",L,{t:"mynt",o:P})}for(let P of this.T.kanner)!P.tatt&&Math.abs(P.x-_.x)<2.1&&(P.tatt=1,this.bensin=1,this.tom=0,this.hend.push({t:"kanne",o:P}))}let S=r.k>0||o.k>0,v=l.g<8?2.8:1.4;if(c&&!S&&!this.tak)this.luft+=He,this.rot+=s.getAngularVelocity()*He,this.land=0;else if(this.luft>0){if(this.luft>.12){let P=Math.floor((Math.abs(this.rot)+.75)/(2*Math.PI));(P||this.luft>v)&&(this.vent={luft:this.luft,n:P,fram:this.rot<0,t:0,begge:0},r.k>0&&o.k>0||(this.sup={type:r.k>0?"bak":"fram",verdi:(45*P*(P+1)+10*this.luft)*(l.triks||1),fart:u.x,t:0,m:0,opp:0}))}this.luft=0,this.rot=0}if(this.vent&&c){let P=this.vent;if(P.t+=He,r.k>0&&o.k>0&&P.t<.13&&(P.begge=1),this.tak)this.vent=null;else if(P.t>.45&&S){this.vent=null;let L=[];P.n&&(this.ant.salto+=P.n,L.push([45*P.n*(P.n+1)*(l.triks||1),{t:"salto",n:P.n,fram:P.fram}])),P.luft>v&&(this.ant.luft=Math.max(this.ant.luft,P.luft),L.push([10*P.luft*(l.triks||1),{t:"luft",s:P.luft}])),P.begge&&(P.n||P.luft>v)&&L.push([15,{t:"perfekt"}]),L.length&&this.triks(L)}}let b=r.k>0&&!o.k,I=o.k>0&&!r.k,C=this.hj;if(c){let P=y-Math.atan(this.T.helning(_.x)),L=b&&P>.1?"bak":I&&P<-.1?"fram":"";L&&u.x>1.5&&!this.tak?C&&C.type===L?(C.m+=u.x*He,C.pause=0):(!C||C.pause>.12)&&(this.hj={type:L,m:0,pause:0}):C&&(C.pause+=He);let U=this.hj;U&&U.pause>.3&&(this.hj=null,this.tak||this.hjulferdig(U))}else this.hj=null;let B=this.sup;if(B){B.t+=He;let P=B.type==="bak"?o.k>0:r.k>0;if(B.m+=Math.max(0,u.x)*He,B.opp=S?0:B.opp+He,!c||P||this.tak||B.opp>.55||B.t>3)this.sup=null;else if(S&&B.m>=af[B.type]&&!this.vent){this.sup=null,this.ant.super++;let L=Math.max(0,B.fart-u.x);this.triks([B.type==="bak"?[100+B.verdi,{t:"super"}]:[250+2*B.verdi+12*L,{t:"mega"}]],2),B.type==="fram"&&(this.turbo=Math.min(9,3+L*.7))}}if(this.turbo>0&&c&&r.k>0&&o.k>0&&(this.turboT||(this.turboT=.5,this.hend.push({t:"turbo"}))),this.turboT>0){if(this.turboT-=He,c){let P=this.turbo/.5*2.9;s.applyForceToCenter(new x(P*M,P*A),!0)}this.turboT<=0&&(this.turbo=0,this.turboT=0)}if(c?this.kombo&&S&&!this.vent&&!this.sup&&!(this.hj&&this.hj.m>2)&&(this.kt-=He,this.kt<=0&&(this.kombo=0,this.kt=0)):this.kombo=this.kt=0,this.tak?(this.takT+=He,c&&(this.takFart>4.5&&Math.cos(y)<.5||this.takT>.55)&&(this.krasj=He,this.aarsak="tak",this.vent=null,this.hend.push({t:"krasj"}))):this.takT=0,this.krasj)this.krasj+=He,this.krasj>1.9&&this.slutt();else if(this.bensin<=0){this.tomMeldt||(this.tomMeldt=1,this.hend.push({t:"tom"})),this.tom+=He;let P=Math.hypot(u.x,u.y);this.staa=P<.5?(this.staa||0)+He:0,(this.staa>1.1||this.tom>9)&&(this.aarsak="tom",this.slutt())}else this.tomMeldt=0,this.staa=0;(this.nm=(this.nm||0)+1)%30===0&&this.mark()}hjulferdig(t){t.m>=of[t.type]&&this.triks([[t.m*(t.type==="bak"?1.2:3),{t:"hjul",type:t.type,m:t.m}]])}slutt(){this.ferdig||(!this.krasj&&this.hj&&this.hjulferdig(this.hj),this.ferdig=!0,this.aarsak||="stopp",this.hend.push({t:"slutt"}))}};var f_=0,Jf=1,d_=2;var Yr=1,p_=2,jo=3,rr=0,Ai=1,ln=2,Jr=0,Qo=1,$f=2,Zf=3,Kf=4,m_=5;var $r=100,__=101,g_=102,v_=103,y_=104,x_=200,b_=201,M_=202,A_=203,jf=204,Qf=205,S_=206,w_=207,T_=208,E_=209,C_=210,R_=211,I_=212,P_=213,B_=214,Hc=0,Wc=1,qc=2,Vo=3,Xc=4,Yc=5,Jc=6,$c=7,Eh=0,L_=1,D_=2,cs=0,td=1,ed=2,id=3,nd=4,sd=5,rd=6,od=7;var ad=300,Fs=301,or=302,_l=303,gl=304,Zc=1e3,ns=1001,Kc=1002,Je=1003,Ch=1004;var ld=1005;var Vi=1006,N_=1007;var Zr=1008;var Yi=1009,cd=1010,hd=1011,ta=1012,Rh=1013,Vn=1014,cn=1015,zn=1016,Ih=1017,Ph=1018,Kr=1020,ud=35902,fd=35899,dd=1021,pd=1022,Gn=1023,rs=1026,hs=1027,Bh=1028,Lh=1029,ar=1030,Dh=1031;var Nh=1033,vl=33776,yl=33777,xl=33778,bl=33779,Fh=35840,Uh=35841,Oh=35842,kh=35843,Vh=36196,zh=37492,Gh=37496,Hh=37488,Wh=37489,Ml=37490,qh=37491,Xh=37808,Yh=37809,Jh=37810,$h=37811,Zh=37812,Kh=37813,jh=37814,Qh=37815,tu=37816,eu=37817,iu=37818,nu=37819,su=37820,ru=37821,ou=36492,au=36494,lu=36495,cu=36283,hu=36284,Al=36285,uu=36286;var Ua=2300,jc=2301,zc=2302,Ff=2303,Uf=2400,Of=2401,kf=2402;var F_=3200;var fu=0,U_=1,Us="",Oi="srgb",Oa="srgb-linear",ka="linear",Ie="srgb";var Gc=7680;var O_=519,k_=512,V_=513,z_=514,md=515,G_=516,H_=517,_d=518,gd=519,W_=35044,vd=35048;var yd="300 es",bn=2e3,zo=2001;function C0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var R0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(R0.Float16Array=Float16Array);function I0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Va(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function q_(){let n=Va("canvas");return n.style.display="block",n}var Im={},Go=null;function xd(...n){let t="THREE."+n.shift();Go?Go("log",t,...n):console.log(t,...n)}function X_(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Kt(...n){n=X_(n);let t="THREE."+n.shift();if(Go)Go("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function $t(...n){n=X_(n);let t="THREE."+n.shift();if(Go)Go("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ss(...n){let t=n.join(" ");t in Im||(Im[t]=!0,Kt(...n))}function Y_(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var J_={[Hc]:Hc,[qc]:Jc,[Xc]:Xc,[Vo]:Yc,[Wc]:Wc,[Jc]:qc,[$c]:$c,[Yc]:Vo},os=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cf=Math.PI/180,Qc=180/Math.PI;function ea(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ii[n&255]+Ii[n>>8&255]+Ii[n>>16&255]+Ii[n>>24&255]+"-"+Ii[t&255]+Ii[t>>8&255]+"-"+Ii[t>>16&15|64]+Ii[t>>24&255]+"-"+Ii[e&63|128]+Ii[e>>8&255]+"-"+Ii[e>>16&255]+Ii[e>>24&255]+Ii[i&255]+Ii[i>>8&255]+Ii[i>>16&255]+Ii[i>>24&255]).toLowerCase()}function _e(n,t,e){return Math.max(t,Math.min(e,n))}function P0(n,t){return(n%t+t)%t}function hf(n,t,e){return(1-e)*n+e*t}function du(n){return Math.pow(2,Math.floor(Math.log2(n)))}function bd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function B0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=bd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function L0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=bd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ed=class Ed{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ed.prototype.isVector2=!0;var gt=Ed,as=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],p=r[o+2],g=r[o+3];if(d!==g||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*g;m<0&&(u=-u,f=-f,p=-p,g=-g,m=-m);let _=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);_=Math.sin(_*y)/M,a=Math.sin(a*y)/M,l=l*_+u*a,c=c*_+f*a,h=h*_+p*a,d=d*_+g*a}else{l=l*_+u*a,c=c*_+f*a,h=h*_+p*a,d=d*_+g*a;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Cd=class Cd{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return uf.copy(this).projectOnVector(t),this.sub(uf)}reflect(t){return this.sub(uf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cd.prototype.isVector3=!0;var V=Cd,uf=new V,Pm=new as,Rd=class Rd{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],g=s[0],m=s[3],_=s[6],y=s[1],M=s[4],A=s[7],w=s[2],S=s[5],v=s[8];return r[0]=o*g+a*y+l*w,r[3]=o*m+a*M+l*S,r[6]=o*_+a*A+l*v,r[1]=c*g+h*y+d*w,r[4]=c*m+h*M+d*S,r[7]=c*_+h*A+d*v,r[2]=u*g+f*y+p*w,r[5]=u*m+f*M+p*S,r[8]=u*_+f*A+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=d*g,t[1]=(s*c-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=u*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=f*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ff.makeScale(t,e)),this}rotate(t){return ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ff.makeRotation(-t)),this}translate(t,e){return ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ff.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Rd.prototype.isMatrix3=!0;var ne=Rd,ff=new ne,Bm=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lm=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D0(){let n={enabled:!0,workingColorSpace:Oa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=ko(s.r),s.g=ko(s.g),s.b=ko(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Us?ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Oa]:{primaries:t,whitePoint:i,transfer:ka,toXYZ:Bm,fromXYZ:Lm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oi},outputColorSpaceConfig:{drawingBufferColorSpace:Oi}},[Oi]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:Bm,fromXYZ:Lm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oi}}}),n}var xe=D0();function Rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ko(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wo,th=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{wo===void 0&&(wo=Va("canvas")),wo.width=t.width,wo.height=t.height;let s=wo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=wo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Va("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Rs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Rs(e[i]/255)*255):e[i]=Rs(e[i]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},N0=0,Ho=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=ea(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(df(s[o].image)):r.push(df(s[o]))}else r=df(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function df(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?th.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var F0=0,pf=new V,zi=class n extends os{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ns,s=ns,r=Vi,o=Zr,a=Gn,l=Yi,c=n.DEFAULT_ANISOTROPY,h=Us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=ea(),this.name="",this.source=new Ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pf).x}get height(){return this.source.getSize(pf).y}get depth(){return this.source.getSize(pf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ad)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zc:t.x=t.x-Math.floor(t.x);break;case ns:t.x=t.x<0?0:1;break;case Kc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zc:t.y=t.y-Math.floor(t.y);break;case ns:t.y=t.y<0?0:1;break;case Kc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zi.DEFAULT_IMAGE=null;zi.DEFAULT_MAPPING=ad;zi.DEFAULT_ANISOTROPY=1;var Id=class Id{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,A=(f+1)/2,w=(_+1)/2,S=(h+u)/4,v=(d+g)/4,b=(p+m)/4;return M>A&&M>w?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=S/i,r=v/i):A>w?A<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),i=S/s,r=b/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=v/r,s=b/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-g)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Id.prototype.isVector4=!0;var Ve=Id,eh=class extends os{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new zi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Vi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ho(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends eh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},za=class extends zi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ih=class extends zi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Th=class Th{constructor(t,e,i,s,r,o,a,l,c,h,d,u,f,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,u,f,p,g,m)}set(t,e,i,s,r,o,a,l,c,h,d,u,f,p,g,m){let _=this.elements;return _[0]=t,_[4]=e,_[8]=i,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=u,_[3]=f,_[7]=p,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Th().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/To.setFromMatrixColumn(t,0).length(),r=1/To.setFromMatrixColumn(t,1).length(),o=1/To.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,g=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-g*c,e[9]=-a*l,e[2]=g-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,g=c*d;e[0]=u+g*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=g+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,g=c*d;e[0]=u-g*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=g-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,g=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+g,e[1]=l*d,e[5]=g*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=g-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-g*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+g,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=g*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(U0,t,O0)}lookAt(t,e,i){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),Zs.crossVectors(i,en),Zs.lengthSq()===0&&(Math.abs(i.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Zs.crossVectors(i,en)),Zs.normalize(),uc.crossVectors(en,Zs),s[0]=Zs.x,s[4]=uc.x,s[8]=en.x,s[1]=Zs.y,s[5]=uc.y,s[9]=en.y,s[2]=Zs.z,s[6]=uc.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],g=i[6],m=i[10],_=i[14],y=i[3],M=i[7],A=i[11],w=i[15],S=s[0],v=s[4],b=s[8],I=s[12],C=s[1],B=s[5],P=s[9],L=s[13],U=s[2],G=s[6],F=s[10],N=s[14],q=s[3],z=s[7],tt=s[11],lt=s[15];return r[0]=o*S+a*C+l*U+c*q,r[4]=o*v+a*B+l*G+c*z,r[8]=o*b+a*P+l*F+c*tt,r[12]=o*I+a*L+l*N+c*lt,r[1]=h*S+d*C+u*U+f*q,r[5]=h*v+d*B+u*G+f*z,r[9]=h*b+d*P+u*F+f*tt,r[13]=h*I+d*L+u*N+f*lt,r[2]=p*S+g*C+m*U+_*q,r[6]=p*v+g*B+m*G+_*z,r[10]=p*b+g*P+m*F+_*tt,r[14]=p*I+g*L+m*N+_*lt,r[3]=y*S+M*C+A*U+w*q,r[7]=y*v+M*B+A*G+w*z,r[11]=y*b+M*P+A*F+w*tt,r[15]=y*I+M*L+A*N+w*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],g=t[7],m=t[11],_=t[15],y=l*f-c*u,M=a*f-c*d,A=a*u-l*d,w=o*f-c*h,S=o*u-l*h,v=o*d-a*h;return e*(g*y-m*M+_*A)-i*(p*y-m*w+_*S)+s*(p*M-g*w+_*v)-r*(p*A-g*S+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],g=t[13],m=t[14],_=t[15],y=e*a-i*o,M=e*l-s*o,A=e*c-r*o,w=i*l-s*a,S=i*c-r*a,v=s*c-r*l,b=h*g-d*p,I=h*m-u*p,C=h*_-f*p,B=d*m-u*g,P=d*_-f*g,L=u*_-f*m,U=y*L-M*P+A*B+w*C-S*I+v*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/U;return t[0]=(a*L-l*P+c*B)*G,t[1]=(s*P-i*L-r*B)*G,t[2]=(g*v-m*S+_*w)*G,t[3]=(u*S-d*v-f*w)*G,t[4]=(l*C-o*L-c*I)*G,t[5]=(e*L-s*C+r*I)*G,t[6]=(m*A-p*v-_*M)*G,t[7]=(h*v-u*A+f*M)*G,t[8]=(o*P-a*C+c*b)*G,t[9]=(i*C-e*P-r*b)*G,t[10]=(p*S-g*A+_*y)*G,t[11]=(d*A-h*S-f*y)*G,t[12]=(a*I-o*B-l*b)*G,t[13]=(e*B-i*I+s*b)*G,t[14]=(g*M-p*w-m*y)*G,t[15]=(h*w-d*M+u*y)*G,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,g=o*h,m=o*d,_=a*d,y=l*c,M=l*h,A=l*d,w=i.x,S=i.y,v=i.z;return s[0]=(1-(g+_))*w,s[1]=(f+A)*w,s[2]=(p-M)*w,s[3]=0,s[4]=(f-A)*S,s[5]=(1-(u+_))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(p+M)*v,s[9]=(m-y)*v,s[10]=(1-(u+g))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=To.set(s[0],s[1],s[2]).length(),a=To.set(s[4],s[5],s[6]).length(),l=To.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Nn.copy(this);let c=1/o,h=1/a,d=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=d,Nn.elements[9]*=d,Nn.elements[10]*=d,e.setFromRotationMatrix(Nn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=bn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,g;if(l)p=r/(o-r),g=o*r/(o-r);else if(a===bn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===zo)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=bn,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),p,g;if(l)p=1/(o-r),g=o/(o-r);else if(a===bn)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===zo)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Th.prototype.isMatrix4=!0;var we=Th,To=new V,Nn=new we,U0=new V(0,0,0),O0=new V(1,1,1),Zs=new V,uc=new V,en=new V,Dm=new we,Nm=new as,Is=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Dm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nm.setFromEuler(this),this.setFromQuaternion(Nm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Is.DEFAULT_ORDER="XYZ";var Ga=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},k0=0,Fm=new V,Eo=new as,Ss=new we,fc=new V,Ca=new V,V0=new V,z0=new as,Um=new V(1,0,0),Om=new V(0,1,0),km=new V(0,0,1),Vm={type:"added"},G0={type:"removed"},Co={type:"childadded",child:null},mf={type:"childremoved",child:null},_f=!0,gf=!0,Mi=class n extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=ea(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new Is,i=new as,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new ne}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=_f,this.matrixWorldAutoUpdate=gf,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Eo.setFromAxisAngle(t,e),this.quaternion.multiply(Eo),this}rotateOnWorldAxis(t,e){return Eo.setFromAxisAngle(t,e),this.quaternion.premultiply(Eo),this}rotateX(t){return this.rotateOnAxis(Um,t)}rotateY(t){return this.rotateOnAxis(Om,t)}rotateZ(t){return this.rotateOnAxis(km,t)}translateOnAxis(t,e){return Fm.copy(t).applyQuaternion(this.quaternion),this.position.add(Fm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Um,t)}translateY(t){return this.translateOnAxis(Om,t)}translateZ(t){return this.translateOnAxis(km,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fc.copy(t):fc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(Ca,fc,this.up):Ss.lookAt(fc,Ca,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),Eo.setFromRotationMatrix(Ss),this.quaternion.premultiply(Eo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vm),Co.child=t,this.dispatchEvent(Co),Co.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(G0),mf.child=t,this.dispatchEvent(mf),mf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vm),Co.child=t,this.dispatchEvent(Co),Co.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,t,V0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,z0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ss('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_f}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ss('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_f=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ss('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ss('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gf=t}};Mi.DEFAULT_UP=new V(0,1,0);var sn=class extends Mi{constructor(){super(),this.isGroup=!0,this.type="Group"}},H0={type:"move"},Wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(H0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new sn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},$_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function vf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=P0(t,1),e=_e(e,0,1),i=_e(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=vf(o,r,t+1/3),this.g=vf(o,r,t),this.b=vf(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=Oi){function i(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oi){let i=$_[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}copyLinearToSRGB(t){return this.r=ko(t.r),this.g=ko(t.g),this.b=ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oi){return xe.workingToColorSpace(Pi.copy(this),t),Math.round(_e(Pi.r*255,0,255))*65536+Math.round(_e(Pi.g*255,0,255))*256+Math.round(_e(Pi.b*255,0,255))}getHexString(t=Oi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Pi.copy(this),e);let i=Pi.r,s=Pi.g,r=Pi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Pi.copy(this),e),t.r=Pi.r,t.g=Pi.g,t.b=Pi.b,t}getStyle(t=Oi){xe.workingToColorSpace(Pi.copy(this),t);let e=Pi.r,i=Pi.g,s=Pi.b;return t!==Oi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(Fr),Fn.s===0&&(Fn.h=Fr.h),Fr.s===0&&(Fr.h=Fn.h);let i=hf(Fn.h,Fr.h,e),s=hf(Fn.s,Fr.s,e),r=hf(Fn.l,Fr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pi=new Xt;Xt.NAMES=$_;var Ha=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Wa=class extends Mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Is,this.environmentIntensity=1,this.environmentRotation=new Is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Un=new V,ws=new V,yf=new V,Ts=new V,Ro=new V,Io=new V,zm=new V,xf=new V,bf=new V,Mf=new V,Af=new Ve,Sf=new Ve,wf=new Ve,qa=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Un.subVectors(t,e),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Un.subVectors(s,e),ws.subVectors(i,e),yf.subVectors(t,e);let o=Un.dot(Un),a=Un.dot(ws),l=Un.dot(yf),c=ws.dot(ws),h=ws.dot(yf),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ts.x),l.addScaledVector(o,Ts.y),l.addScaledVector(a,Ts.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Af.setScalar(0),Sf.setScalar(0),wf.setScalar(0),Af.fromBufferAttribute(t,e),Sf.fromBufferAttribute(t,i),wf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Af,r.x),o.addScaledVector(Sf,r.y),o.addScaledVector(wf,r.z),o}static isFrontFacing(t,e,i,s){return Un.subVectors(i,e),ws.subVectors(t,e),Un.cross(ws).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),Un.cross(ws).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ro.subVectors(s,i),Io.subVectors(r,i),xf.subVectors(t,i);let l=Ro.dot(xf),c=Io.dot(xf);if(l<=0&&c<=0)return e.copy(i);bf.subVectors(t,s);let h=Ro.dot(bf),d=Io.dot(bf);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Ro,o);Mf.subVectors(t,r);let f=Ro.dot(Mf),p=Io.dot(Mf);if(p>=0&&f<=p)return e.copy(r);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Io,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return zm.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(zm,a);let _=1/(m+g+u);return o=g*_,a=u*_,e.copy(i).addScaledVector(Ro,o).addScaledVector(Io,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ls=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dc.copy(i.boundingBox)),dc.applyMatrix4(t.matrixWorld),this.union(dc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ra),pc.subVectors(this.max,Ra),Po.subVectors(t.a,Ra),Bo.subVectors(t.b,Ra),Lo.subVectors(t.c,Ra),!Tf(W0,Po,Bo,Lo,pc)))return!1;Ks.subVectors(Bo,Po),js.subVectors(Lo,Bo),Ur.subVectors(Po,Lo);let e=[0,-Ks.z,Ks.y,0,-js.z,js.y,0,-Ur.z,Ur.y,Ks.z,0,-Ks.x,js.z,0,-js.x,Ur.z,0,-Ur.x,-Ks.y,Ks.x,0,-js.y,js.x,0,-Ur.y,Ur.x,0];return Tf(e,Po,Bo,Lo,pc)?(mc.crossVectors(Ks,js),e=[mc.x,mc.y,mc.z],Tf(e,Po,Bo,Lo,pc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Es=[new V,new V,new V,new V,new V,new V,new V,new V],On=new V,dc=new ls,Po=new V,Bo=new V,Lo=new V,Ks=new V,js=new V,Ur=new V,Ra=new V,pc=new V,mc=new V,Or=new V,W0=[1,0,0,0,1,0,0,0,1];function Tf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Or.fromArray(n,r);let a=s.x*Math.abs(Or.x)+s.y*Math.abs(Or.y)+s.z*Math.abs(Or.z),l=t.dot(Or),c=e.dot(Or),h=i.dot(Or);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hi=new V,_c=new gt,q0=0,Bi=class extends os{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:q0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=W_,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=t!==void 0?bd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_c.fromBufferAttribute(this,e),_c.applyMatrix3(t),this.setXY(e,_c.x,_c.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix3(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix4(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyNormalMatrix(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.transformDirection(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):B0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):L0(t,this.array)}};var Xa=class extends Bi{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ya=class extends Bi{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ke=class extends Bi{constructor(t,e,i){super(new Float32Array(t),e,i)}},X0=new ls,Ia=new V,Ef=new V,Ps=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):X0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ia.subVectors(t,this.center);let e=Ia.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ia,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ef.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ia.copy(t.center).add(Ef)),this.expandByPoint(Ia.copy(t.center).sub(Ef))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Y0=0,xn=new we,Cf=new Mi,Do=new V,nn=new ls,Pa=new ls,es=new V,gc=new V,vc=new V,yi=class n extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=ea(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(C0(t)?Ya:Xa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,i){return xn.makeTranslation(t,e,i),this.applyMatrix4(xn),this}scale(t,e,i){return xn.makeScale(t,e,i),this.applyMatrix4(xn),this}lookAt(t){return Cf.lookAt(t),Cf.updateMatrix(),this.applyMatrix4(Cf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Do).negate(),this.translate(Do.x,Do.y,Do.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ke(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(gc.addVectors(this.boundingBox.min,nn.min),vc.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(gc),this.boundingBox.expandByPoint(vc)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Pa.setFromBufferAttribute(a),this.morphTargetsRelative?(gc.addVectors(nn.min,Pa.min),vc.addVectors(nn.max,Pa.max),nn.expandByPoint(gc),nn.expandByPoint(vc)):(nn.expandByPoint(Pa.min),nn.expandByPoint(Pa.max))}nn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)es.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(es));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)es.fromBufferAttribute(a,c),l&&(Do.fromBufferAttribute(t,c),es.add(Do)),s=Math.max(s,i.distanceToSquared(es))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Bi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new V,l[I]=new V;let h=new V,d=new V,u=new V,f=new gt,p=new gt,g=new gt,m=new V,_=new V;function y(I,C,B){c[I]=c[C]=c[B]=1,h.fromBufferAttribute(i,I),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,B),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,B),d.sub(h),u.sub(h),p.sub(f),g.sub(f);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),_.copy(u).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(P),a[I].add(m),a[C].add(m),a[B].add(m),l[I].add(_),l[C].add(_),l[B].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,C=M.length;I<C;++I){let B=M[I],P=B.start,L=B.count;for(let U=P,G=Math.min(t.count,P+L);U<G;U+=3)y(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let A=new V,w=new V,S=new V,v=new V;function b(I){S.fromBufferAttribute(s,I),v.copy(S);let C=a[I];A.copy(C),A.sub(S.multiplyScalar(S.dot(C))).normalize(),A.lengthSq()===0&&(Math.abs(v.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(v,A).normalize()),w.crossVectors(v,C);let P=w.dot(l[I])<0?-1:1;o.setXYZW(I,A.x,A.y,A.z,P)}for(let I=0,C=i.count;I<C;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Bi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,d=new V;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),g=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)es.fromBufferAttribute(t,e),es.normalize(),t.setXYZ(e,es.x,es.y,es.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let _=0;_<h;_++)u[p++]=c[f++]}return new Bi(u,h,d)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Rf=new V,J0=new V,$0=new ne,kn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Rf.subVectors(i,e).cross(J0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Rf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||$0.getNormalMatrix(t),s=this.coplanarPoint(Rf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Z0=0,Bs=class extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=ea(),this.name="",this.type="Material",this.blending=Qo,this.side=rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jf,this.blendDst=Qf,this.blendEquation=$r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=O_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gc,this.stencilZFail=Gc,this.stencilZPass=Gc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new kn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Cs=new V,If=new V,yc=new V,xc=new V,Ja=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cs.copy(this.origin).addScaledVector(this.direction,e),Cs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){If.copy(t).add(e).multiplyScalar(.5),yc.copy(e).sub(t).normalize(),xc.copy(this.origin).sub(If);let r=t.distanceTo(e)*.5,o=-this.direction.dot(yc),a=xc.dot(this.direction),l=-xc.dot(yc),c=xc.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let g=1/h;d*=g,u*=g,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(If).addScaledVector(yc,u),f}intersectSphere(t,e){if(t.radius<0)return null;Cs.subVectors(t.center,this.origin);let i=Cs.dot(this.direction),s=Cs.dot(Cs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Cs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,g=e.y-o.y,m=e.z-o.z,_=i.x-o.x,y=i.y-o.y,M=i.z-o.z,A=Math.abs(l),w=Math.abs(c),S=Math.abs(h),v,b,I,C,B,P,L,U,G,F,N,q;if(A>=w&&A>=S?(I=l,P=d,G=p,q=_,l>=0?(v=c,b=h,C=u,B=f,L=g,U=m,F=y,N=M):(v=h,b=c,C=f,B=u,L=m,U=g,F=M,N=y)):w>=S?(I=c,P=u,G=g,q=y,c>=0?(v=h,b=l,C=f,B=d,L=m,U=p,F=M,N=_):(v=l,b=h,C=d,B=f,L=p,U=m,F=_,N=M)):(I=h,P=f,G=m,q=M,h>=0?(v=l,b=c,C=d,B=u,L=p,U=g,F=_,N=y):(v=c,b=l,C=u,B=d,L=g,U=p,F=y,N=_)),I===0)return null;let z=v/I,tt=b/I,lt=1/I,bt=C-z*P,kt=B-tt*P,$=L-z*G,ft=U-tt*G,It=F-z*q,Gt=N-tt*q,Mt=It*ft-Gt*$,Ht=bt*Gt-kt*It,Le=$*kt-ft*bt;if(s){if(Mt<0||Ht<0||Le<0)return null}else if((Mt<0||Ht<0||Le<0)&&(Mt>0||Ht>0||Le>0))return null;let Ut=Mt+Ht+Le;if(Ut===0)return null;let fe=lt*(Mt*P+Ht*G+Le*q);return(Ut>0?fe<0:fe>0)?null:this.at(fe/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends Bs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Is,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gm=new we,kr=new Ja,bc=new Ps,Hm=new V,Mc=new V,Ac=new V,Sc=new V,Wm=new V,qm=new V,Xm=new V,wc=new gt,Tc=new gt,Ec=new gt,Pf=new Ve,Cc=new Ve,Ym=new V,Rc=new V,be=class extends Mi{constructor(t=new yi,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Cc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Pf.fromBufferAttribute(o[c],e),a?Cc.addScaledVector(Pf,d):Cc.addScaledVector(Pf.sub(i),d))}i.add(Cc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bc.copy(i.boundingSphere),bc.applyMatrix4(r),kr.copy(t.ray).recast(t.near),!(bc.containsPoint(kr.origin)===!1&&(kr.intersectSphere(bc,Hm)===null||kr.origin.distanceToSquared(Hm)>(t.far-t.near)**2))&&(Gm.copy(r).invert(),kr.copy(t.ray).applyMatrix4(Gm),!(i.boundingBox!==null&&kr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,kr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){let m=u[p],_=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let A=y,w=M;A<w;A+=3){let S=a.getX(A),v=a.getX(A+1),b=a.getX(A+2);s=Ic(this,_,t,i,c,h,d,S,v,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=p,_=g;m<_;m+=3){let y=a.getX(m),M=a.getX(m+1),A=a.getX(m+2);s=Ic(this,o,t,i,c,h,d,y,M,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){let m=u[p],_=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let A=y,w=M;A<w;A+=3){let S=A,v=A+1,b=A+2;s=Ic(this,_,t,i,c,h,d,S,v,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=p,_=g;m<_;m+=3){let y=m,M=m+1,A=m+2;s=Ic(this,o,t,i,c,h,d,y,M,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function K0(n,t,e,i,s,r,o,a){let l;if(t.side===Ai?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===rr,a),l===null)return null;Rc.copy(a),Rc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Rc);return c<e.near||c>e.far?null:{distance:c,point:Rc.clone(),object:n}}function Ic(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Mc),n.getVertexAttribute("position",l,Ac),n.getVertexAttribute("position",c,Sc);let h=K0(n,t,e,i,Mc,Ac,Sc,Ym);if(h){let d=new V;qa.getBarycoord(Ym,Mc,Ac,Sc,d),s&&(n.getVertexAttribute("uv",a,wc),n.getVertexAttribute("uv",l,Tc),n.getVertexAttribute("uv",c,Ec),h.uv=new gt().addScaledVector(wc,d.x).addScaledVector(Tc,d.y).addScaledVector(Ec,d.z)),r&&(n.getVertexAttribute("uv1",a,wc),n.getVertexAttribute("uv1",l,Tc),n.getVertexAttribute("uv1",c,Ec),h.uv1=new gt().addScaledVector(wc,d.x).addScaledVector(Tc,d.y).addScaledVector(Ec,d.z)),o&&(n.getVertexAttribute("normal",a,Wm),n.getVertexAttribute("normal",l,qm),n.getVertexAttribute("normal",c,Xm),h.normal=new V().addScaledVector(Wm,d.x).addScaledVector(qm,d.y).addScaledVector(Xm,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new V,materialIndex:0};qa.getNormal(Mc,Ac,Sc,u.normal),h.face=u,h.barycoord=d}return h}var $a=class extends zi{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Je,h=Je,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Za=class extends Bi{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},No=new we,Jm=new we,Pc=[],$m=new ls,j0=new we,Ba=new be,La=new Ps,qo=class extends be{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Za(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,j0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ls),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,No),$m.copy(t.boundingBox).applyMatrix4(No),this.boundingBox.union($m)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,No),La.copy(t.boundingSphere).applyMatrix4(No),this.boundingSphere.union(La)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(i),t.ray.intersectsSphere(La)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,No),Jm.multiplyMatrices(i,No),Ba.matrixWorld=Jm,Ba.raycast(t,Pc);for(let o=0,a=Pc.length;o<a;o++){let l=Pc[o];l.instanceId=r,l.object=this,e.push(l)}Pc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Za(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new $a(new Float32Array(s*this.count),s,this.count,Bh,cn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vr=new Ps,Q0=new gt(.5,.5),Bc=new V,tr=class{constructor(t=new kn,e=new kn,i=new kn,s=new kn,r=new kn,o=new kn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=bn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],g=r[9],m=r[10],_=r[11],y=r[12],M=r[13],A=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,_-p,w-y).normalize(),s[1].setComponents(c+o,f+h,_+p,w+y).normalize(),s[2].setComponents(c+a,f+d,_+g,w+M).normalize(),s[3].setComponents(c-a,f-d,_-g,w-M).normalize(),i)s[4].setComponents(l,u,m,A).normalize(),s[5].setComponents(c-l,f-u,_-m,w-A).normalize();else if(s[4].setComponents(c-l,f-u,_-m,w-A).normalize(),e===bn)s[5].setComponents(c+l,f+u,_+m,w+A).normalize();else if(e===zo)s[5].setComponents(l,u,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(t){Vr.center.set(0,0,0);let e=Q0.distanceTo(t.center);return Vr.radius=.7071067811865476+e,Vr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Bc.x=s.normal.x>0?t.max.x:t.min.x,Bc.y=s.normal.y>0?t.max.y:t.min.y,Bc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Bc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zm=new we,nh=class n{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Zm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new tr),i[s].setFromProjectionMatrix(Zm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new tr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Gr=class extends Bs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Km=new we,Vf=new Ja,Lc=new Ps,Dc=new V,Xo=class extends Mi{constructor(t=new yi,e=new Gr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lc.copy(i.boundingSphere),Lc.applyMatrix4(s),Lc.radius+=r,t.ray.intersectsSphere(Lc)===!1)return;Km.copy(s).invert(),Vf.copy(t.ray).applyMatrix4(Km);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,g=f;p<g;p++){let m=c.getX(p);Dc.fromBufferAttribute(d,m),jm(Dc,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,g=f;p<g;p++)Dc.fromBufferAttribute(d,p),jm(Dc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jm(n,t,e,i,s,r,o){let a=Vf.distanceSqToPoint(n);if(a<e){let l=new V;Vf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ka=class extends zi{constructor(t=[],e=Fs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ja=class extends zi{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ls=class extends zi{constructor(t,e,i=Vn,s,r,o,a=Je,l=Je,c,h=rs,d=1){if(h!==rs&&h!==hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ho(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qa=class extends Ls{constructor(t,e=Vn,i=Fs,s,r,o=Je,a=Je,l,c=rs){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},tl=class extends zi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},er=class n extends yi{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(d,2));function p(g,m,_,y,M,A,w,S,v,b,I){let C=A/v,B=w/b,P=A/2,L=w/2,U=S/2,G=v+1,F=b+1,N=0,q=0,z=new V;for(let tt=0;tt<F;tt++){let lt=tt*B-L;for(let bt=0;bt<G;bt++){let kt=bt*C-P;z[g]=kt*y,z[m]=lt*M,z[_]=U,c.push(z.x,z.y,z.z),z[g]=0,z[m]=0,z[_]=S>0?1:-1,h.push(z.x,z.y,z.z),d.push(bt/v),d.push(1-tt/b),N+=1}}for(let tt=0;tt<b;tt++)for(let lt=0;lt<v;lt++){let bt=u+lt+G*tt,kt=u+lt+G*(tt+1),$=u+(lt+1)+G*(tt+1),ft=u+(lt+1)+G*tt;l.push(bt,kt,ft),l.push(kt,$,ft),q+=6}a.addGroup(f,q,I),f+=q,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var An=class n extends yi{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,g=[],m=i/2,_=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ke(d,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(f,2));function y(){let A=new V,w=new V,S=0,v=(e-t)/i;for(let b=0;b<=r;b++){let I=[],C=b/r,B=C*(e-t)+t;for(let P=0;P<=s;P++){let L=P/s,U=L*l+a,G=Math.sin(U),F=Math.cos(U);w.x=B*G,w.y=-C*i+m,w.z=B*F,d.push(w.x,w.y,w.z),A.set(G,v,F).normalize(),u.push(A.x,A.y,A.z),f.push(L,1-C),I.push(p++)}g.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let C=g[I][b],B=g[I+1][b],P=g[I+1][b+1],L=g[I][b+1];(t>0||I!==0)&&(h.push(C,B,L),S+=3),(e>0||I!==r-1)&&(h.push(B,P,L),S+=3)}c.addGroup(_,S,0),_+=S}function M(A){let w=p,S=new gt,v=new V,b=0,I=A===!0?t:e,C=A===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),p++;let B=p;for(let P=0;P<=s;P++){let U=P/s*l+a,G=Math.cos(U),F=Math.sin(U);v.x=I*F,v.y=m*C,v.z=I*G,d.push(v.x,v.y,v.z),u.push(0,C,0),S.x=G*.5+.5,S.y=F*.5*C+.5,f.push(S.x,S.y),p++}for(let P=0;P<s;P++){let L=w+P,U=B+P;A===!0?h.push(U,U+1,L):h.push(U+1,U,L),b+=3}c.addGroup(_,b,A===!0?1:2),_+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},el=class n extends An{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sh=class n extends yi{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(r.slice(),3)),this.setAttribute("uv",new ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new V,A=new V,w=new V;for(let S=0;S<e.length;S+=3)f(e[S+0],M),f(e[S+1],A),f(e[S+2],w),l(M,A,w,y)}function l(y,M,A,w){let S=w+1,v=[];for(let b=0;b<=S;b++){v[b]=[];let I=y.clone().lerp(A,b/S),C=M.clone().lerp(A,b/S),B=S-b;for(let P=0;P<=B;P++)P===0&&b===S?v[b][P]=I:v[b][P]=I.clone().lerp(C,P/B)}for(let b=0;b<S;b++)for(let I=0;I<2*(S-b)-1;I++){let C=Math.floor(I/2);I%2===0?(u(v[b][C+1]),u(v[b+1][C]),u(v[b][C])):(u(v[b][C+1]),u(v[b+1][C+1]),u(v[b+1][C]))}}function c(y){let M=new V;for(let A=0;A<r.length;A+=3)M.x=r[A+0],M.y=r[A+1],M.z=r[A+2],M.normalize().multiplyScalar(y),r[A+0]=M.x,r[A+1]=M.y,r[A+2]=M.z}function h(){let y=new V;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let A=m(y)/2/Math.PI+.5,w=_(y)/Math.PI+.5;o.push(A,1-w)}p(),d()}function d(){for(let y=0;y<o.length;y+=6){let M=o[y+0],A=o[y+2],w=o[y+4],S=Math.max(M,A,w),v=Math.min(M,A,w);S>.9&&v<.1&&(M<.2&&(o[y+0]+=1),A<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,M){let A=y*3;M.x=t[A+0],M.y=t[A+1],M.z=t[A+2]}function p(){let y=new V,M=new V,A=new V,w=new V,S=new gt,v=new gt,b=new gt;for(let I=0,C=0;I<r.length;I+=9,C+=6){y.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),A.set(r[I+6],r[I+7],r[I+8]),S.set(o[C+0],o[C+1]),v.set(o[C+2],o[C+3]),b.set(o[C+4],o[C+5]),w.copy(y).add(M).add(A).divideScalar(3);let B=m(w);g(S,C+0,y,B),g(v,C+2,M,B),g(b,C+4,A,B)}}function g(y,M,A,w){w<0&&y.x===1&&(o[M]=y.x-1),A.x===0&&A.z===0&&(o[M]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function _(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var on=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new V,s=[],r=[],o=[],a=new V,l=new we;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(_e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(_e(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Yo=class extends on{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rh=class extends Yo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Md(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Qm=new V,t_=new V,Bf=new Md,Lf=new Md,Df=new Md,oh=class extends on{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(t_.subVectors(s[0],s[1]).add(s[0]),c=t_);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Qm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Bf.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,g,m),Lf.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,g,m),Df.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(Bf.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Lf.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Df.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Bf.calc(l),Lf.calc(l),Df.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function e_(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function ty(n,t){let e=1-n;return e*e*t}function ey(n,t){return 2*(1-n)*n*t}function iy(n,t){return n*n*t}function Na(n,t,e,i){return ty(n,t)+ey(n,e)+iy(n,i)}function ny(n,t){let e=1-n;return e*e*e*t}function sy(n,t){let e=1-n;return 3*e*e*n*t}function ry(n,t){return 3*(1-n)*n*n*t}function oy(n,t){return n*n*n*t}function Fa(n,t,e,i,s){return ny(n,t)+sy(n,e)+ry(n,i)+oy(n,s)}var il=class extends on{constructor(t=new gt,e=new gt,i=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new gt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fa(t,s.x,r.x,o.x,a.x),Fa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ah=class extends on{constructor(t=new V,e=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fa(t,s.x,r.x,o.x,a.x),Fa(t,s.y,r.y,o.y,a.y),Fa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nl=class extends on{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lh=class extends on{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends on{constructor(t=new gt,e=new gt,i=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new gt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Na(t,s.x,r.x,o.x),Na(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ch=class extends on{constructor(t=new V,e=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Na(t,s.x,r.x,o.x),Na(t,s.y,r.y,o.y),Na(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends on{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(e_(a,l.x,c.x,h.x,d.x),e_(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},zf=Object.freeze({__proto__:null,ArcCurve:rh,CatmullRomCurve3:oh,CubicBezierCurve:il,CubicBezierCurve3:ah,EllipseCurve:Yo,LineCurve:nl,LineCurve3:lh,QuadraticBezierCurve:sl,QuadraticBezierCurve3:ch,SplineCurve:rl}),hh=class extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zf[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new zf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Hr=class extends hh{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new nl(this.currentPoint.clone(),new gt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new sl(this.currentPoint.clone(),new gt(t,e),new gt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new il(this.currentPoint.clone(),new gt(t,e),new gt(i,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new rl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Yo(t,e,i,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wr=class extends Hr{constructor(t){super(t),this.uuid=ea(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Hr().fromJSON(s))}return this}};function ay(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Z_(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=fy(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,d=l;for(let u=e;u<s;u+=e){let f=n[u],p=n[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return ol(r,o,e,a,l,c,0),o}function Z_(n,t,e,i,s){let r;if(s===Ay(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=i_(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=i_(o/i|0,n[o],n[o+1],r);return r&&Jo(r,r.next)&&(ll(r),r=r.next),r}function qr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Jo(e,e.next)||Ye(e.prev,e,e.next)===0)){if(ll(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ol(n,t,e,i,s,r,o){if(!n)return;!o&&r&&gy(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?cy(n,i,s,r):ly(n)){t.push(l.i,n.i,c.i),ll(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=hy(qr(n),t),ol(n,t,e,i,s,r,2)):o===2&&uy(n,t,e,i,s,r):ol(qr(n),t,e,i,s,r,1);break}}}function ly(n){let t=n.prev,e=n,i=n.next;if(Ye(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Da(s,a,r,l,o,c,p.x,p.y)&&Ye(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function cy(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ye(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),g=Math.max(a,l,c),m=Math.max(h,d,u),_=Gf(f,p,t,e,i),y=Gf(g,m,t,e,i),M=n.prevZ,A=n.nextZ;for(;M&&M.z>=_&&A&&A.z<=y;){if(M.x>=f&&M.x<=g&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Da(a,h,l,d,c,u,M.x,M.y)&&Ye(M.prev,M,M.next)>=0||(M=M.prevZ,A.x>=f&&A.x<=g&&A.y>=p&&A.y<=m&&A!==s&&A!==o&&Da(a,h,l,d,c,u,A.x,A.y)&&Ye(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;M&&M.z>=_;){if(M.x>=f&&M.x<=g&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Da(a,h,l,d,c,u,M.x,M.y)&&Ye(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;A&&A.z<=y;){if(A.x>=f&&A.x<=g&&A.y>=p&&A.y<=m&&A!==s&&A!==o&&Da(a,h,l,d,c,u,A.x,A.y)&&Ye(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function hy(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Jo(i,s)&&j_(i,e,e.next,s)&&al(i,s)&&al(s,i)&&(t.push(i.i,e.i,s.i),ll(e),ll(e.next),e=n=s),e=e.next}while(e!==n);return qr(e)}function uy(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xy(o,a)){let l=Q_(o,a);o=qr(o,o.next),l=qr(l,l.next),ol(o,t,e,i,s,r,0),ol(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function fy(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Z_(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(yy(c))}s.sort(dy);for(let r=0;r<s.length;r++)e=py(s[r],e);return e}function dy(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function py(n,t){let e=my(n,t);if(!e)return t;let i=Q_(e,n);return qr(i,i.next),qr(e,e.next)}function my(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Jo(n,e))return e;do{if(Jo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&K_(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);al(e,n)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&_y(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function _y(n,t){return Ye(n.prev,n,t.prev)<0&&Ye(t.next,n,n.next)<0}function gy(n,t,e,i){let s=n;do s.z===0&&(s.z=Gf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,vy(s)}function vy(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Gf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function yy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function K_(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Da(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&K_(n,t,e,i,s,r,o,a)}function xy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!by(n,t)&&(al(n,t)&&al(t,n)&&My(n,t)&&(Ye(n.prev,n,t.prev)||Ye(n,t.prev,t))||Jo(n,t)&&Ye(n.prev,n,n.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Jo(n,t){return n.x===t.x&&n.y===t.y}function j_(n,t,e,i){let s=Fc(Ye(n,t,e)),r=Fc(Ye(n,t,i)),o=Fc(Ye(e,i,n)),a=Fc(Ye(e,i,t));return!!(s!==r&&o!==a||s===0&&Nc(n,e,t)||r===0&&Nc(n,i,t)||o===0&&Nc(e,n,i)||a===0&&Nc(e,t,i))}function Nc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Fc(n){return n>0?1:n<0?-1:0}function by(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&j_(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function al(n,t){return Ye(n.prev,n,n.next)<0?Ye(n,t,n.next)>=0&&Ye(n,n.prev,t)>=0:Ye(n,t,n.prev)<0||Ye(n,n.next,t)<0}function My(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Q_(n,t){let e=Hf(n.i,n.x,n.y),i=Hf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function i_(n,t,e,i){let s=Hf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ll(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Hf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ay(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Wf=class{static triangulate(t,e,i=2){return ay(t,e,i)}},zr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];n_(t),s_(i,t);let o=t.length;e.forEach(n_);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,s_(i,e[l]);let a=Wf.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function n_(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function s_(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var cl=class n extends yi{constructor(t=new Wr([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ke(s,3)),this.setAttribute("uv",new ke(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Sy,M,A=!1,w,S,v,b;if(_){M=_.getSpacedPoints(h),A=!0,u=!1;let nt=_.isCatmullRomCurve3?_.closed:!1;w=_.computeFrenetFrames(h,nt),S=new V,v=new V,b=new V}u||(m=0,f=0,p=0,g=0);let I=a.extractPoints(c),C=I.shape,B=I.holes;!zr.isClockWise(C)&&(C=C.reverse());for(let nt=0,mt=B.length;nt<mt;nt++){let ut=B[nt];zr.isClockWise(ut)&&(B[nt]=ut.reverse())}function L(nt){let ut=10000000000000001e-36,Pt=nt[0];for(let At=1;At<=nt.length;At++){let oe=At%nt.length,Vt=nt[oe],de=Vt.x-Pt.x,ge=Vt.y-Pt.y,Te=de*de+ge*ge,k=Math.max(Math.abs(Vt.x),Math.abs(Vt.y),Math.abs(Pt.x),Math.abs(Pt.y)),ii=ut*k*k;if(Te<=ii){nt.splice(oe,1),At--;continue}Pt=Vt}}L(C),B.forEach(L);let U=B.length,G=C;for(let nt=0;nt<U;nt++){let mt=B[nt];C=C.concat(mt)}function F(nt,mt,ut){return mt||$t("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(mt,ut)}let N=C.length;function q(nt,mt,ut){let Pt,At,oe,Vt=nt.x-mt.x,de=nt.y-mt.y,ge=ut.x-nt.x,Te=ut.y-nt.y,k=Vt*Vt+de*de,ii=Vt*Te-de*ge;if(Math.abs(ii)>Number.EPSILON){let pe=Math.sqrt(k),De=Math.sqrt(ge*ge+Te*Te),dt=mt.x-de/pe,$e=mt.y+Vt/pe,Yt=ut.x-Te/De,Qt=ut.y+ge/De,R=((Yt-dt)*Te-(Qt-$e)*ge)/(Vt*Te-de*ge);Pt=dt+Vt*R-nt.x,At=$e+de*R-nt.y;let T=Pt*Pt+At*At;if(T<=2)return new gt(Pt,At);oe=Math.sqrt(T/2)}else{let pe=!1;Vt>Number.EPSILON?ge>Number.EPSILON&&(pe=!0):Vt<-Number.EPSILON?ge<-Number.EPSILON&&(pe=!0):Math.sign(de)===Math.sign(Te)&&(pe=!0),pe?(Pt=-de,At=Vt,oe=Math.sqrt(k)):(Pt=Vt,At=de,oe=Math.sqrt(k/2))}return new gt(Pt/oe,At/oe)}let z=[];for(let nt=0,mt=G.length,ut=mt-1,Pt=nt+1;nt<mt;nt++,ut++,Pt++)ut===mt&&(ut=0),Pt===mt&&(Pt=0),z[nt]=q(G[nt],G[ut],G[Pt]);let tt=[],lt,bt=z.concat();for(let nt=0,mt=U;nt<mt;nt++){let ut=B[nt];lt=[];for(let Pt=0,At=ut.length,oe=At-1,Vt=Pt+1;Pt<At;Pt++,oe++,Vt++)oe===At&&(oe=0),Vt===At&&(Vt=0),lt[Pt]=q(ut[Pt],ut[oe],ut[Vt]);tt.push(lt),bt=bt.concat(lt)}let kt;if(m===0)kt=zr.triangulateShape(G,B);else{let nt=[],mt=[];for(let ut=0;ut<m;ut++){let Pt=ut/m,At=f*Math.cos(Pt*Math.PI/2),oe=p*Math.sin(Pt*Math.PI/2)+g;for(let Vt=0,de=G.length;Vt<de;Vt++){let ge=F(G[Vt],z[Vt],oe);Ht(ge.x,ge.y,-At),Pt===0&&nt.push(ge)}for(let Vt=0,de=U;Vt<de;Vt++){let ge=B[Vt];lt=tt[Vt];let Te=[];for(let k=0,ii=ge.length;k<ii;k++){let pe=F(ge[k],lt[k],oe);Ht(pe.x,pe.y,-At),Pt===0&&Te.push(pe)}Pt===0&&mt.push(Te)}}kt=zr.triangulateShape(nt,mt)}let $=kt.length,ft=p+g;for(let nt=0;nt<N;nt++){let mt=u?F(C[nt],bt[nt],ft):C[nt];A?(v.copy(w.normals[0]).multiplyScalar(mt.x),S.copy(w.binormals[0]).multiplyScalar(mt.y),b.copy(M[0]).add(v).add(S),Ht(b.x,b.y,b.z)):Ht(mt.x,mt.y,0)}for(let nt=1;nt<=h;nt++)for(let mt=0;mt<N;mt++){let ut=u?F(C[mt],bt[mt],ft):C[mt];A?(v.copy(w.normals[nt]).multiplyScalar(ut.x),S.copy(w.binormals[nt]).multiplyScalar(ut.y),b.copy(M[nt]).add(v).add(S),Ht(b.x,b.y,b.z)):Ht(ut.x,ut.y,d/h*nt)}for(let nt=m-1;nt>=0;nt--){let mt=nt/m,ut=f*Math.cos(mt*Math.PI/2),Pt=p*Math.sin(mt*Math.PI/2)+g;for(let At=0,oe=G.length;At<oe;At++){let Vt=F(G[At],z[At],Pt);Ht(Vt.x,Vt.y,d+ut)}for(let At=0,oe=B.length;At<oe;At++){let Vt=B[At];lt=tt[At];for(let de=0,ge=Vt.length;de<ge;de++){let Te=F(Vt[de],lt[de],Pt);A?Ht(Te.x,Te.y+M[h-1].y,M[h-1].x+ut):Ht(Te.x,Te.y,d+ut)}}}It(),Gt();function It(){let nt=s.length/3;if(u){let mt=0,ut=N*mt;for(let Pt=0;Pt<$;Pt++){let At=kt[Pt];Le(At[2]+ut,At[1]+ut,At[0]+ut)}mt=h+m*2,ut=N*mt;for(let Pt=0;Pt<$;Pt++){let At=kt[Pt];Le(At[0]+ut,At[1]+ut,At[2]+ut)}}else{for(let mt=0;mt<$;mt++){let ut=kt[mt];Le(ut[2],ut[1],ut[0])}for(let mt=0;mt<$;mt++){let ut=kt[mt];Le(ut[0]+N*h,ut[1]+N*h,ut[2]+N*h)}}i.addGroup(nt,s.length/3-nt,0)}function Gt(){let nt=s.length/3,mt=0;Mt(G,mt),mt+=G.length;for(let ut=0,Pt=B.length;ut<Pt;ut++){let At=B[ut];Mt(At,mt),mt+=At.length}i.addGroup(nt,s.length/3-nt,1)}function Mt(nt,mt){let ut=nt.length;for(;--ut>=0;){let Pt=ut,At=ut-1;At<0&&(At=nt.length-1);for(let oe=0,Vt=h+m*2;oe<Vt;oe++){let de=N*oe,ge=N*(oe+1),Te=mt+Pt+de,k=mt+At+de,ii=mt+At+ge,pe=mt+Pt+ge;Ut(Te,k,ii,pe)}}}function Ht(nt,mt,ut){l.push(nt),l.push(mt),l.push(ut)}function Le(nt,mt,ut){fe(nt),fe(mt),fe(ut);let Pt=s.length/3,At=y.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);Ae(At[0]),Ae(At[1]),Ae(At[2])}function Ut(nt,mt,ut,Pt){fe(nt),fe(mt),fe(Pt),fe(mt),fe(ut),fe(Pt);let At=s.length/3,oe=y.generateSideWallUV(i,s,At-6,At-3,At-2,At-1);Ae(oe[0]),Ae(oe[1]),Ae(oe[3]),Ae(oe[1]),Ae(oe[2]),Ae(oe[3])}function fe(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function Ae(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return wy(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new zf[s.type]().fromJSON(s)),new n(i,t.options)}},Sy={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new gt(r,o),new gt(a,l),new gt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],g=t[r*3],m=t[r*3+1],_=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new gt(o,1-l),new gt(c,1-d),new gt(u,1-p),new gt(g,1-_)]:[new gt(a,1-l),new gt(h,1-d),new gt(f,1-p),new gt(m,1-_)]}};function wy(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Xr=class n extends sh{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ds=class n extends yi{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],g=[],m=[];for(let _=0;_<h;_++){let y=_*u-o;for(let M=0;M<c;M++){let A=M*d-r;p.push(A,-y,0),g.push(0,0,1),m.push(M/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<a;y++){let M=y+c*_,A=y+c*(_+1),w=y+1+c*(_+1),S=y+1+c*_;f.push(M,A,S),f.push(A,w,S)}this.setIndex(f),this.setAttribute("position",new ke(p,3)),this.setAttribute("normal",new ke(g,3)),this.setAttribute("uv",new ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var $o=class n extends yi{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new V,u=new V,f=[],p=[],g=[],m=[];for(let _=0;_<=i;_++){let y=[],M=_/i,A=o+M*a,w=t*Math.cos(A),S=Math.sqrt(t*t-w*w),v=0;_===0&&o===0?v=.5/e:_===i&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let I=b/e,C=s+I*r;d.x=-S*Math.cos(C),d.y=w,d.z=S*Math.sin(C),p.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),m.push(I+v,1-M),y.push(c++)}h.push(y)}for(let _=0;_<i;_++)for(let y=0;y<e;y++){let M=h[_][y+1],A=h[_][y],w=h[_+1][y],S=h[_+1][y+1];(_!==0||o>0)&&f.push(M,A,S),(_!==i-1||l<Math.PI)&&f.push(A,w,S)}this.setIndex(f),this.setAttribute("position",new ke(p,3)),this.setAttribute("normal",new ke(g,3)),this.setAttribute("uv",new ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zo=class n extends yi{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new V,f=new V,p=new V;for(let g=0;g<=i;g++){let m=o+g/i*a;for(let _=0;_<=s;_++){let y=_/s*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(_/s),d.push(g/i)}}for(let g=1;g<=i;g++)for(let m=1;m<=s;m++){let _=(s+1)*g+m-1,y=(s+1)*(g-1)+m-1,M=(s+1)*(g-1)+m,A=(s+1)*g+m;l.push(_,y,A),l.push(y,M,A)}this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function jr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(r_(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(r_(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Li(n){let t={};for(let e=0;e<n.length;e++){let i=jr(n[e]);for(let s in i)t[s]=i[s]}return t}function r_(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ty(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ad(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var tg={clone:jr,merge:Li},Ey=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends Bs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ey,this.fragmentShader=Cy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=jr(t.uniforms),this.uniformsGroups=Ty(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[i].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[i].value=new we().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},uh=class extends Sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ns=class extends Bs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Is,this.combine=Eh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fh=class extends Bs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=F_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dh=class extends Bs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Uc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ir=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ph=class extends ir{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uf,endingEnd:Uf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Of:r=t,a=2*e-i;break;case kf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Of:o=t,l=2*i-e;break;case kf:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),g=p*p,m=g*p,_=-u*m+2*u*g-u*p,y=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*p+1,M=(-1-f)*m+(1.5+f)*g+.5*p,A=f*m-f*g;for(let w=0;w!==a;++w)r[w]=_*o[h+w]+y*o[c+w]+M*o[l+w]+A*o[d+w];return r}},mh=class extends ir{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},_h=class extends ir{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gh=class extends ir{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(s-e),g=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*g+o[l+m]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let g=o[c+p],m=o[l+p],_=f*u+p*2,y=d[_],M=d[_+1],A=t*u+p*2,w=h[A],S=h[A+1],v=Iy(i,e,y,w,s);r[p]=eg(v,g,M,S,m)}return r}};function eg(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Ry(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Iy(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=eg(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Ry(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var an=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fo(e,this.TimeBufferType),this.values=Fo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Fo(t.times,Array),values:Fo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Uc(t.settings)&&(i.settings={inTangents:Fo(t.settings.inTangents,Array),outTangents:Fo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _h(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ph(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ua:e=this.InterpolantFactoryMethodDiscrete;break;case jc:e=this.InterpolantFactoryMethodLinear;break;case zc:e=this.InterpolantFactoryMethodSmooth;break;case Ff:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ua;case this.InterpolantFactoryMethodLinear:return jc;case this.InterpolantFactoryMethodSmooth:return zc;case this.InterpolantFactoryMethodBezier:return Ff}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Uc(this.settings)&&(o_(this.settings.inTangents,t),o_(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Uc(this.settings)&&(a_(this.settings.inTangents,t),a_(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$t("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&I0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let g=e[d+p];if(g!==e[u+p]||g!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Uc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function o_(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function a_(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=jc;var nr=class extends an{constructor(t,e,i){super(t,e,i)}};nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Ua;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var vh=class extends an{constructor(t,e,i,s){super(t,e,i,s)}};vh.prototype.ValueTypeName="color";var yh=class extends an{constructor(t,e,i,s){super(t,e,i,s)}};yh.prototype.ValueTypeName="number";var xh=class extends ir{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)as.slerpFlat(r,0,o,c-a,o,c,l);return r}},hl=class extends an{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new xh(this.times,this.values,this.getValueSize(),t)}};hl.prototype.ValueTypeName="quaternion";hl.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends an{constructor(t,e,i){super(t,e,i)}};sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Ua;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var bh=class extends an{constructor(t,e,i,s){super(t,e,i,s)}};bh.prototype.ValueTypeName="vector";var Mh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ig=new Mh,Ah=class{constructor(t){this.manager=t!==void 0?t:ig,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ah.DEFAULT_MATERIAL_NAME="__DEFAULT";var ul=class extends Mi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},fl=class extends ul{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nf=new we,l_=new V,c_=new V,Sh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Yi,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tr,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;l_.setFromMatrixPosition(t.matrixWorld),e.position.copy(l_),c_.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(c_),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Nf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Nf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===zo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Nf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oc=new V,kc=new as,is=new V,dl=class extends Mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oc,kc,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,kc,is.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Oc,kc,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,kc,is.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qs=new V,h_=new gt,u_=new gt,ki=class extends dl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qc*2*Math.atan(Math.tan(cf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qs.x,Qs.y).multiplyScalar(-t/Qs.z),Qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qs.x,Qs.y).multiplyScalar(-t/Qs.z)}getViewSize(t,e){return this.getViewBounds(t,h_,u_),e.subVectors(u_,h_)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cf*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var pl=class extends dl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qf=class extends Sh{constructor(){super(new pl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ml=class extends ul{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mi.DEFAULT_UP),this.updateMatrix(),this.target=new Mi,this.shadow=new qf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Uo=-90,Oo=1,Ko=class extends Mi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ki(Uo,Oo,t,e);s.layers=this.layers,this.add(s);let r=new ki(Uo,Oo,t,e);r.layers=this.layers,this.add(r);let o=new ki(Uo,Oo,t,e);o.layers=this.layers,this.add(o);let a=new ki(Uo,Oo,t,e);a.layers=this.layers,this.add(a);let l=new ki(Uo,Oo,t,e);l.layers=this.layers,this.add(l);let c=new ki(Uo,Oo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=g,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},wh=class extends ki{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Sd="\\[\\]\\.:\\/",Py=new RegExp("["+Sd+"]","g"),wd="[^"+Sd+"]",By="[^"+Sd.replace("\\.","")+"]",Ly=/((?:WC+[\/:])*)/.source.replace("WC",wd),Dy=/(WCOD+)?/.source.replace("WCOD",By),Ny=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wd),Fy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wd),Uy=new RegExp("^"+Ly+Dy+Ny+Fy+"$"),Oy=["material","materials","bones","map"],Vc=["__proto__","constructor","prototype"],Xf=class{constructor(t,e,i){let s=i||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},We=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Py,"")}static parseTrackName(t){let e=Uy.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Oy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vc.includes(i)||Vc.includes(e.objectIndex)||Vc.includes(s)||Vc.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=Xf;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WS=new Float32Array(1);var Pd=class Pd{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Pd.prototype.isMatrix2=!0;var Yf=Pd;function Td(n,t,e,i){let s=ky(i);switch(e){case dd:return n*t;case Bh:return n*t/s.components*s.byteLength;case Lh:return n*t/s.components*s.byteLength;case ar:return n*t*2/s.components*s.byteLength;case Dh:return n*t*2/s.components*s.byteLength;case pd:return n*t*3/s.components*s.byteLength;case Gn:return n*t*4/s.components*s.byteLength;case Nh:return n*t*4/s.components*s.byteLength;case vl:case yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xl:case bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uh:case kh:return Math.max(n,16)*Math.max(t,8)/4;case Fh:case Oh:return Math.max(n,8)*Math.max(t,8)/2;case Vh:case zh:case Hh:case Wh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gh:case Ml:case qh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Jh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case $h:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Zh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Kh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case jh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Qh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case tu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case eu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case iu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case nu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case su:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ru:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ou:case au:case lu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case cu:case hu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Al:case uu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ky(n){switch(n){case Yi:case cd:return{byteLength:1,components:1};case ta:case hd:case zn:return{byteLength:2,components:1};case Ih:case Ph:return{byteLength:2,components:4};case Vn:case Rh:case cn:return{byteLength:4,components:1};case ud:case fd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sg(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function zy(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let g=u[f],m=u[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let m=u[p];n.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Gy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Wy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,$y=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zy=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ky=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ex=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ix=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ux=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,fx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ax=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ex=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ix=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Px=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Lx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ox=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,kx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Vx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$x=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Kx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eb=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ib=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,sb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ob=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ub=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,db=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_b=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,gb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ab=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Sb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,wb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Tb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Eb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Rb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ib=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Pb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Db=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Fb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Vb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Jb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,$b=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Zb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,tM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,eM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,iM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,oM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,lM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,fM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_M=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ue={alphahash_fragment:Gy,alphahash_pars_fragment:Hy,alphamap_fragment:Wy,alphamap_pars_fragment:qy,alphatest_fragment:Xy,alphatest_pars_fragment:Yy,aomap_fragment:Jy,aomap_pars_fragment:$y,batching_pars_vertex:Zy,batching_vertex:Ky,begin_vertex:jy,beginnormal_vertex:Qy,bsdfs:tx,iridescence_fragment:ex,bumpmap_pars_fragment:ix,clipping_planes_fragment:nx,clipping_planes_pars_fragment:sx,clipping_planes_pars_vertex:rx,clipping_planes_vertex:ox,color_fragment:ax,color_pars_fragment:lx,color_pars_vertex:cx,color_vertex:hx,common:ux,defaultnormal_vertex:fx,displacementmap_pars_vertex:dx,displacementmap_vertex:px,emissivemap_fragment:mx,emissivemap_pars_fragment:_x,colorspace_fragment:gx,colorspace_pars_fragment:vx,envmap_fragment:yx,envmap_common_pars_fragment:xx,envmap_pars_fragment:bx,envmap_pars_vertex:Mx,envmap_physical_pars_fragment:Lx,envmap_vertex:Ax,fog_vertex:Sx,fog_pars_vertex:wx,fog_fragment:Tx,fog_pars_fragment:Ex,gradientmap_pars_fragment:Cx,lightmap_pars_fragment:Rx,lights_lambert_fragment:Ix,lights_lambert_pars_fragment:Px,lights_pars_begin:Bx,lights_toon_fragment:Dx,lights_toon_pars_fragment:Nx,lights_phong_fragment:Fx,lights_phong_pars_fragment:Ux,lights_physical_fragment:Ox,lights_physical_pars_fragment:kx,lights_fragment_begin:Vx,lights_fragment_maps:zx,lights_fragment_end:Gx,lightprobes_pars_fragment:Hx,logdepthbuf_fragment:Wx,logdepthbuf_pars_fragment:qx,logdepthbuf_pars_vertex:Xx,logdepthbuf_vertex:Yx,map_fragment:Jx,map_pars_fragment:$x,map_particle_fragment:Zx,map_particle_pars_fragment:Kx,metalnessmap_fragment:jx,metalnessmap_pars_fragment:Qx,morphinstance_vertex:tb,morphcolor_vertex:eb,morphnormal_vertex:ib,morphtarget_pars_vertex:nb,morphtarget_vertex:sb,normal_fragment_begin:rb,normal_fragment_maps:ob,normal_pars_fragment:ab,normal_pars_vertex:lb,normal_vertex:cb,normalmap_pars_fragment:hb,clearcoat_normal_fragment_begin:ub,clearcoat_normal_fragment_maps:fb,clearcoat_pars_fragment:db,iridescence_pars_fragment:pb,opaque_fragment:mb,packing:_b,premultiplied_alpha_fragment:gb,project_vertex:vb,dithering_fragment:yb,dithering_pars_fragment:xb,roughnessmap_fragment:bb,roughnessmap_pars_fragment:Mb,shadowmap_pars_fragment:Ab,shadowmap_pars_vertex:Sb,shadowmap_vertex:wb,shadowmask_pars_fragment:Tb,skinbase_vertex:Eb,skinning_pars_vertex:Cb,skinning_vertex:Rb,skinnormal_vertex:Ib,specularmap_fragment:Pb,specularmap_pars_fragment:Bb,tonemapping_fragment:Lb,tonemapping_pars_fragment:Db,transmission_fragment:Nb,transmission_pars_fragment:Fb,uv_pars_fragment:Ub,uv_pars_vertex:Ob,uv_vertex:kb,worldpos_vertex:Vb,background_vert:zb,background_frag:Gb,backgroundCube_vert:Hb,backgroundCube_frag:Wb,cube_vert:qb,cube_frag:Xb,depth_vert:Yb,depth_frag:Jb,distance_vert:$b,distance_frag:Zb,equirect_vert:Kb,equirect_frag:jb,linedashed_vert:Qb,linedashed_frag:tM,meshbasic_vert:eM,meshbasic_frag:iM,meshlambert_vert:nM,meshlambert_frag:sM,meshmatcap_vert:rM,meshmatcap_frag:oM,meshnormal_vert:aM,meshnormal_frag:lM,meshphong_vert:cM,meshphong_frag:hM,meshphysical_vert:uM,meshphysical_frag:fM,meshtoon_vert:dM,meshtoon_frag:pM,points_vert:mM,points_frag:_M,shadow_vert:gM,shadow_frag:vM,sprite_vert:yM,sprite_frag:xM},Tl=class extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ka(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new er(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ai,blending:Jr});r.uniforms.tEquirect.value=e;let o=new be(s,r),a=e.minFilter;return e.minFilter===Zr&&(e.minFilter=Vi),new Ko(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},_u=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ko(1,10,null),this._boxMesh=new be(new er(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Fs||t.mapping===or?(this._cubemapMaterial===null&&(this._cubemapMaterial=sg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ng(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ng(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gu(n,t,e){return new Tl(n,{minFilter:Zr,generateMipmaps:t,type:zn,colorSpace:Oa,depthBuffer:e})}function na(n,t,e){return new Sn({name:n,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:Ai,blending:Jr,depthTest:!1,depthWrite:!1})}function ng(n){return na(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function sg(n){return na(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bM=256,rg=256,MM=512,Dd=class{constructor(t){this._cubeMapGenerator=new _u(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(du(6/r),16),bM),a=Math.min(2*o,rg),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=gu(o,!1,!1),i.texture.minFilter=Vi);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=AM());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fs||t.mapping===or?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(du(s),rg),MM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function AM(){return na("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Et={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},fs={basic:{uniforms:Li([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Li([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Li([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Li([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Li([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Li([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Li([Et.points,Et.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Li([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Li([Et.common,Et.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Li([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Li([Et.sprite,Et.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:Li([Et.common,Et.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:Li([Et.lights,Et.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};fs.physical={uniforms:Li([fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var pu={r:0,b:0,g:0},SM=new we,wg=new ne;wg.set(-1,0,0,0,1,0,0,0,1);function wM(n,t,e,i,s,r){let o=new Xt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function g(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let v=S.mapping;(v===Fs||v===or||v===_l||v===gl)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=t.get(S)}return S}function m(w){let S=w.background,v=f.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(w,v));let b=w.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==b){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Dd(n)),v.renderTarget=p.fromTexture(S,b,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function _(w){let S=!1,v=g(w);v===null?M(o,a):v&&v.isColor&&(M(v,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(w,S){let v=g(S);v&&v.isCubeTexture?(c===void 0&&(c=new be(new er(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:jr(fs.backgroundCube.uniforms),vertexShader:fs.backgroundCube.vertexShader,fragmentShader:fs.backgroundCube.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(SM.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wg),c.material.toneMapped=xe.getTransfer(v.colorSpace)!==Ie,(h!==v||d!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new be(new Ds(2,2),new Sn({name:"BackgroundMaterial",uniforms:jr(fs.background.uniforms),vertexShader:fs.background.vertexShader,fragmentShader:fs.background.fragmentShader,side:rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=xe.getTransfer(v.colorSpace)!==Ie,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,S){w.getRGB(pu,Ad(n)),e.buffers.color.setClear(pu.r,pu.g,pu.b,S,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),a=S,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,M(o,a)},render:_,addToRenderList:y,dispose:A}}function TM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(B,P,L,U,G){let F=!1,N=d(B,U,L,P);r!==N&&(r=N,c(r.object)),F=f(B,U,L,G),F&&p(B,U,L,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,A(B,P,L,U),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function h(B){return n.deleteVertexArray(B)}function d(B,P,L,U){let G=U.wireframe===!0,F=i[P.id];F===void 0&&(F={},i[P.id]=F);let N=B.isInstancedMesh===!0?B.id:0,q=F[N];q===void 0&&(q={},F[N]=q);let z=q[L.id];z===void 0&&(z={},q[L.id]=z);let tt=z[G];return tt===void 0&&(tt=u(l()),z[G]=tt),tt}function u(B){let P=[],L=[],U=[];for(let G=0;G<e;G++)P[G]=0,L[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:U,object:B,attributes:{},index:null}}function f(B,P,L,U){let G=r.attributes,F=P.attributes,N=0,q=L.getAttributes();for(let z in q)if(q[z].location>=0){let lt=G[z],bt=F[z];if(bt===void 0&&(z==="instanceMatrix"&&B.instanceMatrix&&(bt=B.instanceMatrix),z==="instanceColor"&&B.instanceColor&&(bt=B.instanceColor)),lt===void 0||lt.attribute!==bt||bt&&lt.data!==bt.data)return!0;N++}return r.attributesNum!==N||r.index!==U}function p(B,P,L,U){let G={},F=P.attributes,N=0,q=L.getAttributes();for(let z in q)if(q[z].location>=0){let lt=F[z];lt===void 0&&(z==="instanceMatrix"&&B.instanceMatrix&&(lt=B.instanceMatrix),z==="instanceColor"&&B.instanceColor&&(lt=B.instanceColor));let bt={};bt.attribute=lt,lt&&lt.data&&(bt.data=lt.data),G[z]=bt,N++}r.attributes=G,r.attributesNum=N,r.index=U}function g(){let B=r.newAttributes;for(let P=0,L=B.length;P<L;P++)B[P]=0}function m(B){_(B,0)}function _(B,P){let L=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;L[B]=1,U[B]===0&&(n.enableVertexAttribArray(B),U[B]=1),G[B]!==P&&(n.vertexAttribDivisor(B,P),G[B]=P)}function y(){let B=r.newAttributes,P=r.enabledAttributes;for(let L=0,U=P.length;L<U;L++)P[L]!==B[L]&&(n.disableVertexAttribArray(L),P[L]=0)}function M(B,P,L,U,G,F,N){N===!0?n.vertexAttribIPointer(B,P,L,G,F):n.vertexAttribPointer(B,P,L,U,G,F)}function A(B,P,L,U){g();let G=U.attributes,F=L.getAttributes(),N=P.defaultAttributeValues;for(let q in F){let z=F[q];if(z.location>=0){let tt=G[q];if(tt===void 0&&(q==="instanceMatrix"&&B.instanceMatrix&&(tt=B.instanceMatrix),q==="instanceColor"&&B.instanceColor&&(tt=B.instanceColor)),tt!==void 0){let lt=tt.normalized,bt=tt.itemSize,kt=t.get(tt);if(kt===void 0)continue;let $=kt.buffer,ft=kt.type,It=kt.bytesPerElement,Gt=ft===n.INT||ft===n.UNSIGNED_INT||tt.gpuType===Rh;if(tt.isInterleavedBufferAttribute){let Mt=tt.data,Ht=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Le=tt.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Ut=0;Ut<z.locationSize;Ut++)_(z.location+Ut,Mt.meshPerAttribute);B.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Ut=0;Ut<z.locationSize;Ut++)m(z.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Ut=0;Ut<z.locationSize;Ut++)M(z.location+Ut,bt/z.locationSize,ft,lt,Ht*It,(Le+bt/z.locationSize*Ut)*It,Gt)}else{if(tt.isInstancedBufferAttribute){for(let Mt=0;Mt<z.locationSize;Mt++)_(z.location+Mt,tt.meshPerAttribute);B.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Mt=0;Mt<z.locationSize;Mt++)m(z.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Mt=0;Mt<z.locationSize;Mt++)M(z.location+Mt,bt/z.locationSize,ft,lt,bt*It,bt/z.locationSize*Mt*It,Gt)}}else if(N!==void 0){let lt=N[q];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(z.location,lt);break;case 3:n.vertexAttrib3fv(z.location,lt);break;case 4:n.vertexAttrib4fv(z.location,lt);break;default:n.vertexAttrib1fv(z.location,lt)}}}}y()}function w(){I();for(let B in i){let P=i[B];for(let L in P){let U=P[L];for(let G in U){let F=U[G];for(let N in F)h(F[N].object),delete F[N];delete U[G]}}delete i[B]}}function S(B){if(i[B.id]===void 0)return;let P=i[B.id];for(let L in P){let U=P[L];for(let G in U){let F=U[G];for(let N in F)h(F[N].object),delete F[N];delete U[G]}}delete i[B.id]}function v(B){for(let P in i){let L=i[P];for(let U in L){let G=L[U];if(G[B.id]===void 0)continue;let F=G[B.id];for(let N in F)h(F[N].object),delete F[N];delete G[B.id]}}}function b(B){for(let P in i){let L=i[P],U=B.isInstancedMesh===!0?B.id:0,G=L[U];if(G!==void 0){for(let F in G){let N=G[F];for(let q in N)h(N[q].object),delete N[q];delete G[F]}delete L[U],Object.keys(L).length===0&&delete i[P]}}}function I(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function EM(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function CM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Gn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Yi&&v!==cn&&!b&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:A,maxSamples:w,samples:S}}function RM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new kn,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,_=n.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,M=y*4,A=_.clippingState||null;l.value=A,A=h(p,u,M,f);for(let w=0;w!==M;++w)A[w]=e[w];_.clippingState=A,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let _=f+g*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<_)&&(m=new Float32Array(_));for(let M=0,A=f;M!==g;++M,A+=4)o.copy(d[M]).applyMatrix4(y,a),o.normal.toArray(m,A),m[A+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}var og=256,IM=3,PM=20,Tg=256,Eg=16,BM=3,LM=new V,DM=new Xt,vu=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _u(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=LM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(DM));let m=new Ko(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(og,du(t))}_fromTexture(t,e){t.mapping===Fs||t.mapping===or?this._setSize(t.image.length===0?og:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=gu(t,!1,!1),i=Math.log2(t)-IM;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=gu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=NM(),this._integrationMaterial=FM());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Eg);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-BM)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Tg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=UM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function NM(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function FM(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Eg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function UM(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${PM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function OM(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===_l||f===gl)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let g=new Tl(p.height);return g.fromEquirectangularTexture(n,u),t.set(u,g),u.addEventListener("dispose",c),a(g.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===_l||f===gl,g=f===Fs||f===or;if(p||g){let m=e.get(u),_=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return i===null&&(i=new vu(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||g&&y&&l(y)?(i===null&&(i=new vu(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===_l?u.mapping=Fs:f===gl&&(u.mapping=or),u}function l(u){let f=0,p=6;for(let g=0;g<p;g++)u[g]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function kM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ss("WebGLRenderer: "+i+" extension not supported."),s}}}function VM(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let g=r.get(p);g&&(t.remove(g),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)t.update(g[m],n.ARRAY_BUFFER)}function d(p){let g=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let y=g!==null?g.count:m.count-1,M=m.count>=65535?Ya:Xa,A=new M(Math.ceil(y/3)*6,1),w=A.array;if(g!==null){let v=g.array;_=g.version;for(let b=0,I=0;b<y;b+=3){let C=v[b+0],B=v[b+1],P=v[b+2];w[I++]=C,w[I++]=B,w[I++]=B,w[I++]=P,w[I++]=P,w[I++]=C}}else{_=m.version;for(let v=0,b=0;v<y;v+=3){let I=v+0,C=v+1,B=v+2;w[b++]=I,w[b++]=C,w[b++]=C,w[b++]=B,w[b++]=B,w[b++]=I}}A.version=_;let S=r.get(p);S&&t.remove(S),r.set(p,A)}function u(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let g=s[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function zM(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*o),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*o,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let g=0;for(let m=0;m<f;m++)g+=u[m];e.update(g,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function GM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function HM(n,t,e){let i=new WeakMap,s=new Ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let I=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),g===!0&&(M=3);let A=a.attributes.position.count*M,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let S=new Float32Array(A*w*4*d),v=new za(S,A,w,d);v.type=cn,v.needsUpdate=!0;let b=M*4;for(let C=0;C<d;C++){let B=m[C],P=_[C],L=y[C],U=A*w*4*C;for(let G=0;G<B.count;G++){let F=G*b;f===!0&&(s.fromBufferAttribute(B,G),S[U+F+0]=s.x,S[U+F+1]=s.y,S[U+F+2]=s.z,S[U+F+3]=0),p===!0&&(s.fromBufferAttribute(P,G),S[U+F+4]=s.x,S[U+F+5]=s.y,S[U+F+6]=s.z,S[U+F+7]=0),g===!0&&(s.fromBufferAttribute(L,G),S[U+F+8]=s.x,S[U+F+9]=s.y,S[U+F+10]=s.z,S[U+F+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new gt(A,w)},i.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function WM(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var qM={[td]:"LINEAR_TONE_MAPPING",[ed]:"REINHARD_TONE_MAPPING",[id]:"CINEON_TONE_MAPPING",[nd]:"ACES_FILMIC_TONE_MAPPING",[rd]:"AGX_TONE_MAPPING",[od]:"NEUTRAL_TONE_MAPPING",[sd]:"CUSTOM_TONE_MAPPING"};function XM(n,t,e,i,s,r){let o=new rn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new yi;h.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ke([0,2,0,0,2,0],2));let d=new uh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new be(h,d),f=new pl(-1,1,1,-1,0,1),p=null,g=null,m=!1,_,y=null,M=[],A=!1,w=performance.now();this.setSize=function(S,v){o.setSize(S,v),a!==null&&a.setSize(S,v),l!==null&&l.setSize(S,v);for(let b=0;b<M.length;b++){let I=M[b];I.setSize&&I.setSize(S,v)}},this.setEffects=function(S){M=S,A=M.length>0&&M[0].isRenderPass===!0;let v=o.width,b=o.height;M.length>0&&a===null&&(a=new rn(v,b,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new rn(v,b,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&M.some(C=>C.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ls(v,b),r===!0&&(c.format=hs,c.type=Kr)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let C=0;C<M.length;C++){let B=M[C];B.setSize&&B.setSize(v,b),I&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(S,v){if(m||S.toneMapping===cs&&M.length===0)return!1;if(y=v,v!==null){let b=v.width,I=v.height;(o.width!==b||o.height!==I)&&this.setSize(b,I)}return A===!1&&S.setRenderTarget(o),_=S.toneMapping,S.toneMapping=cs,!0},this.hasRenderPass=function(){return A},this.end=function(S){S.toneMapping=_,m=!0;let v=performance.now(),b=(v-w)/1e3;w=v;let I=o,C=a;for(let B=0;B<M.length;B++){let P=M[B];P.enabled!==!1&&(P.render(S,C,I,b),P.needsSwap!==!1&&(I=C,C=C===a?l:a))}if(p!==S.outputColorSpace||g!==S.toneMapping){p=S.outputColorSpace,g=S.toneMapping,d.defines={},xe.getTransfer(p)===Ie&&(d.defines.SRGB_TRANSFER="");let B=qM[g];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(y),S.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Cg=new zi,Rg=new Ls(1,1),Ig=new Qa(1),Pg=new za,Bg=new ih,Lg=new Ka,ag=[],lg=[],cg=new Float32Array(16),hg=new Float32Array(9),ug=new Float32Array(4);function sa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ag[s];if(r===void 0&&(r=new Float32Array(s),ag[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function pi(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function mi(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function xu(n,t){let e=lg[t];e===void 0&&(e=new Int32Array(t),lg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function YM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function JM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;n.uniform2fv(this.addr,t),mi(e,t)}}function $M(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pi(e,t))return;n.uniform3fv(this.addr,t),mi(e,t)}}function ZM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;n.uniform4fv(this.addr,t),mi(e,t)}}function KM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pi(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,i))return;ug.set(i),n.uniformMatrix2fv(this.addr,!1,ug),mi(e,i)}}function jM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pi(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,i))return;hg.set(i),n.uniformMatrix3fv(this.addr,!1,hg),mi(e,i)}}function QM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pi(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,i))return;cg.set(i),n.uniformMatrix4fv(this.addr,!1,cg),mi(e,i)}}function tA(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function eA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;n.uniform2iv(this.addr,t),mi(e,t)}}function iA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pi(e,t))return;n.uniform3iv(this.addr,t),mi(e,t)}}function nA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;n.uniform4iv(this.addr,t),mi(e,t)}}function sA(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function rA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;n.uniform2uiv(this.addr,t),mi(e,t)}}function oA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pi(e,t))return;n.uniform3uiv(this.addr,t),mi(e,t)}}function aA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;n.uniform4uiv(this.addr,t),mi(e,t)}}function bu(n){return n.version===0&&(n.compareFunction=gd,n.needsUpdate=!0),n}function lA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=bu(Rg):r=Cg,e.setTexture2D(t||r,s)}function cA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Bg,s)}function hA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=bu(Ig):r=Lg,e.setTextureCube(t||r,s)}function uA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Pg,s)}function fA(n){switch(n){case 5126:return YM;case 35664:return JM;case 35665:return $M;case 35666:return ZM;case 35674:return KM;case 35675:return jM;case 35676:return QM;case 5124:case 35670:return tA;case 35667:case 35671:return eA;case 35668:case 35672:return iA;case 35669:case 35673:return nA;case 5125:return sA;case 36294:return rA;case 36295:return oA;case 36296:return aA;case 35678:case 36198:case 36298:case 36306:case 35682:return lA;case 35679:case 36299:case 36307:return cA;case 35680:case 36300:case 36308:case 36293:return hA;case 36289:case 36303:case 36311:case 36292:return uA}}function dA(n,t){n.uniform1fv(this.addr,t)}function pA(n,t){let e=sa(t,this.size,2);n.uniform2fv(this.addr,e)}function mA(n,t){let e=sa(t,this.size,3);n.uniform3fv(this.addr,e)}function _A(n,t){let e=sa(t,this.size,4);n.uniform4fv(this.addr,e)}function gA(n,t){let e=sa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function vA(n,t){let e=sa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function yA(n,t){let e=sa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function xA(n,t){n.uniform1iv(this.addr,t)}function bA(n,t){n.uniform2iv(this.addr,t)}function MA(n,t){n.uniform3iv(this.addr,t)}function AA(n,t){n.uniform4iv(this.addr,t)}function SA(n,t){n.uniform1uiv(this.addr,t)}function wA(n,t){n.uniform2uiv(this.addr,t)}function TA(n,t){n.uniform3uiv(this.addr,t)}function EA(n,t){n.uniform4uiv(this.addr,t)}function CA(n,t,e){let i=this.cache,s=t.length,r=xu(e,s);pi(i,r)||(n.uniform1iv(this.addr,r),mi(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=bu(Rg):o=Cg;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function RA(n,t,e){let i=this.cache,s=t.length,r=xu(e,s);pi(i,r)||(n.uniform1iv(this.addr,r),mi(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bg,r[o])}function IA(n,t,e){let i=this.cache,s=t.length,r=xu(e,s);pi(i,r)||(n.uniform1iv(this.addr,r),mi(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=bu(Ig):o=Lg;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function PA(n,t,e){let i=this.cache,s=t.length,r=xu(e,s);pi(i,r)||(n.uniform1iv(this.addr,r),mi(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Pg,r[o])}function BA(n){switch(n){case 5126:return dA;case 35664:return pA;case 35665:return mA;case 35666:return _A;case 35674:return gA;case 35675:return vA;case 35676:return yA;case 5124:case 35670:return xA;case 35667:case 35671:return bA;case 35668:case 35672:return MA;case 35669:case 35673:return AA;case 5125:return SA;case 36294:return wA;case 36295:return TA;case 36296:return EA;case 35678:case 36198:case 36298:case 36306:case 35682:return CA;case 35679:case 36299:case 36307:return RA;case 35680:case 36300:case 36308:case 36293:return IA;case 36289:case 36303:case 36311:case 36292:return PA}}var Nd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=fA(e.type)}},Fd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=BA(e.type)}},Ud=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Bd=/(\w+)(\])?(\[|\.)?/g;function fg(n,t){n.seq.push(t),n.map[t.id]=t}function LA(n,t,e){let i=n.name,s=i.length;for(Bd.lastIndex=0;;){let r=Bd.exec(i),o=Bd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){fg(e,c===void 0?new Nd(a,n,t):new Fd(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Ud(a),fg(e,d)),e=d}}}var ia=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);LA(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function dg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var DA=37297,NA=0;function FA(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var pg=new ne;function UA(n){xe._getMatrix(pg,xe.workingColorSpace,n);let t=`mat3( ${pg.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case ka:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function mg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+FA(n.getShaderSource(t),a)}else return r}function OA(n,t){let e=UA(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kA={[td]:"Linear",[ed]:"Reinhard",[id]:"Cineon",[nd]:"ACESFilmic",[rd]:"AgX",[od]:"Neutral",[sd]:"Custom"};function VA(n,t){let e=kA[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mu=new V;function zA(){xe.getLuminanceCoefficients(mu);let n=mu.x.toFixed(4),t=mu.y.toFixed(4),e=mu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wl).join(`
`)}function HA(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function WA(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function wl(n){return n!==""}function _g(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Od(n){return n.replace(qA,XA)}function XA(n,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Od(e)}var YA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vg(n){return n.replace(YA,JA)}function JA(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yg(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var $A={[Yr]:"SHADOWMAP_TYPE_PCF",[jo]:"SHADOWMAP_TYPE_VSM"};function ZA(n){return $A[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var KA={[or]:"ENVMAP_MODE_REFRACTION"};function jA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":KA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var QA={[Eh]:"ENVMAP_BLENDING_MULTIPLY",[L_]:"ENVMAP_BLENDING_MIX",[D_]:"ENVMAP_BLENDING_ADD"};function tS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":QA[n.combine]||"ENVMAP_BLENDING_NONE"}function eS(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ZA(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=jA(e),d=tS(e),u=GA(e),f=HA(r),p=s.createProgram(),g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(wl).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(wl).join(`
`),m.length>0&&(m+=`
`)):(g=[yg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wl).join(`
`),m=[yg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cs?"#define TONE_MAPPING":"",e.toneMapping!==cs?ue.tonemapping_pars_fragment:"",e.toneMapping!==cs?VA("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,OA("linearToOutputTexel",e.outputColorSpace),zA(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wl).join(`
`)),o=Od(o),o=_g(o,e),o=gg(o,e),a=Od(a),a=_g(a,e),a=gg(a,e),o=vg(o),a=vg(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+g+o,M=_+m+a,A=dg(s,s.VERTEX_SHADER,y),w=dg(s,s.FRAGMENT_SHADER,M);s.attachShader(p,A),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(C){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(A)||"",L=s.getShaderInfoLog(w)||"",U=B.trim(),G=P.trim(),F=L.trim(),N=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,A,w);else{let z=mg(s,A,"vertex"),tt=mg(s,w,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+z+`
`+tt)}else U!==""?Kt("WebGLProgram: Program Info Log:",U):(G===""||F==="")&&(q=!1);q&&(C.diagnostics={runnable:N,programLog:U,vertexShader:{log:G,prefix:g},fragmentShader:{log:F,prefix:m}})}s.deleteShader(A),s.deleteShader(w),v=new ia(s,p),b=WA(s,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,DA)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=NA++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=w,this}var iS=0,kd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Vd(t),e.set(t,i)),i}},Vd=class{constructor(t){this.id=iS++,this.code=t,this.usedTimes=0}};function nS(n){return n===ar||n===Ml||n===Al}function sS(n,t,e,i,s,r){let o=new Ga,a=new kd,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,b,I,C,B,P){let L=C.fog,U=B.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,N=t.get(v.envMap||G,F),q=u[v.type],z=i.precision;v.precision!==null&&(z=i.getMaxPrecision(v.precision),z!==v.precision&&Kt("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let tt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,lt=tt!==void 0?tt.length:0,bt=0;U.morphAttributes.position!==void 0&&(bt=1),U.morphAttributes.normal!==void 0&&(bt=2),U.morphAttributes.color!==void 0&&(bt=3);let kt,$,ft,It;if(q){let Tt=fs[q];kt=Tt.vertexShader,$=Tt.fragmentShader}else{kt=v.vertexShader,$=v.fragmentShader;let Tt=a.getVertexShaderStage(v),he=a.getFragmentShaderStage(v);a.update(v,Tt,he),ft=Tt.id,It=he.id}let Gt=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),Ht=B.isInstancedMesh===!0,Le=B.isBatchedMesh===!0,Ut=!!v.map,fe=!!v.matcap,Ae=!!N,nt=Ae&&N.isPMREMTexture===!0,mt=!!v.aoMap,ut=!!v.lightMap,Pt=!!v.bumpMap&&v.wireframe===!1,At=!!v.normalMap,oe=!!v.displacementMap,Vt=!!v.emissiveMap,de=!!v.metalnessMap,ge=!!v.roughnessMap,Te=v.anisotropy>0,k=v.clearcoat>0,ii=v.diffuseRoughness>0,pe=v.dispersion>0,De=v.retroreflectivity>0,dt=v.iridescence>0,$e=v.sheen>0,Yt=v.transmission>0,Qt=Te&&!!v.anisotropyMap,R=k&&!!v.clearcoatMap,T=k&&!!v.clearcoatNormalMap,H=k&&!!v.clearcoatRoughnessMap,rt=ii&&!!v.diffuseRoughnessMap,it=dt&&!!v.iridescenceMap,pt=dt&&!!v.iridescenceThicknessMap,vt=$e&&!!v.sheenColorMap,j=$e&&!!v.sheenRoughnessMap,Q=!!v.specularMap,_t=!!v.specularColorMap,Lt=!!v.specularIntensityMap,D=Yt&&!!v.transmissionMap,K=Yt&&!!v.thicknessMap,ot=!!v.gradientMap,ht=!!v.alphaMap,St=v.alphaTest>0,wt=!!v.alphaHash,Zt=!!v.extensions,at=cs;v.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(at=n.toneMapping);let ce=nt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Ot={shaderID:q,shaderType:v.type,shaderName:v.name,vertexShader:kt,fragmentShader:$,defines:v.defines,customVertexShaderID:ft,customFragmentShaderID:It,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:Le,batchingColor:Le&&B._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&B.instanceColor!==null,instancingMorph:Ht&&B.morphTexture!==null,outputColorSpace:Gt===null?n.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ut,matcap:fe,envMap:Ae,envMapMode:Ae&&N.mapping,envMapPMREM:nt,envMapMaxLod:nt?ce.length-1:null,envMapSize:nt?ce[0].width:null,aoMap:mt,lightMap:ut,bumpMap:Pt,normalMap:At,displacementMap:oe,emissiveMap:Vt,normalMapObjectSpace:At&&v.normalMapType===U_,normalMapTangentSpace:At&&v.normalMapType===fu,packedNormalMap:At&&v.normalMapType===fu&&nS(v.normalMap.format),metalnessMap:de,roughnessMap:ge,anisotropy:Te,anisotropyMap:Qt,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:ii,diffuseRoughnessMap:rt,dispersion:pe,retroreflection:De,iridescence:dt,iridescenceMap:it,iridescenceThicknessMap:pt,sheen:$e,sheenColorMap:vt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:_t,specularIntensityMap:Lt,transmission:Yt,transmissionMap:D,thicknessMap:K,gradientMap:ot,opaque:v.transparent===!1&&v.blending===Qo&&v.alphaToCoverage===!1,alphaMap:ht,alphaTest:St,alphaHash:wt,combine:v.combine,mapUv:Ut&&f(v.map.channel),aoMapUv:mt&&f(v.aoMap.channel),lightMapUv:ut&&f(v.lightMap.channel),bumpMapUv:Pt&&f(v.bumpMap.channel),normalMapUv:At&&f(v.normalMap.channel),displacementMapUv:oe&&f(v.displacementMap.channel),emissiveMapUv:Vt&&f(v.emissiveMap.channel),metalnessMapUv:de&&f(v.metalnessMap.channel),roughnessMapUv:ge&&f(v.roughnessMap.channel),anisotropyMapUv:Qt&&f(v.anisotropyMap.channel),clearcoatMapUv:R&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(v.sheenRoughnessMap.channel),specularMapUv:Q&&f(v.specularMap.channel),specularColorMapUv:_t&&f(v.specularColorMap.channel),specularIntensityMapUv:Lt&&f(v.specularIntensityMap.channel),transmissionMapUv:D&&f(v.transmissionMap.channel),thicknessMapUv:K&&f(v.thicknessMap.channel),alphaMapUv:ht&&f(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(At||Te),vertexNormals:!!U.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!U.attributes.uv&&(Ut||ht),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||U.attributes.normal===void 0&&At===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:bt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:Ut&&v.map.isVideoTexture===!0&&xe.getTransfer(v.map.colorSpace)===Ie,decodeVideoTextureEmissive:Vt&&v.emissiveMap.isVideoTexture===!0&&xe.getTransfer(v.emissiveMap.colorSpace)===Ie,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ln,flipSided:v.side===Ai,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Zt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&v.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function g(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)b.push(I),b.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(m(b,v),_(b,v)),b.push(v.customProgramCacheKey),b.join()}function m(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function _(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let b=u[v.type],I;if(b){let C=fs[b];I=tg.clone(C.uniforms)}else I=v.uniforms;return I}function M(v,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new eS(n,b,v,s),c.push(I),h.set(b,I)),I}function A(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:M,releaseProgram:A,releaseShaderCache:w,programs:c,dispose:S}}function rS(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function oS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function xg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function bg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,g,m,_){let y=n[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:g,renderOrder:u.renderOrder,z:m,group:_},n[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=p,y.materialVariant=o(u),y.groupOrder=g,y.renderOrder=u.renderOrder,y.z=m,y.group=_),t++,y}function l(u,f,p,g,m,_,y){y.reversedDepth===!0&&(m=-m);let M=a(u,f,p,g,m,_);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(u,f,p,g,m,_){let y=a(u,f,p,g,m,_);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,f){e.length>1&&e.sort(u||oS),i.length>1&&i.sort(f||xg),s.length>1&&s.sort(f||xg)}function d(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function aS(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new bg,n.set(i,[o])):s>=r.length?(o=new bg,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function lS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Xt};break;case"SpotLight":e={position:new V,direction:new V,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function cS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var hS=0;function uS(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function fS(n){let t=new lS,e=cS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new we,o=new we;function a(c){let h=0,d=0,u=0,f=0,p=0,g=0,m=0,_=0,y=0,M=0,A=0,w=0,S=0,v=0,b=0,I=0;c.sort(uS);for(let B=0,P=c.length;B<P;B++){let L=c[B],U=L.color,G=L.intensity,F=L.distance,N=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ar?N=L.shadow.map.texture:N=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*G,d+=U.g*G,u+=U.b*G;else if(L.isSunLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,tt=e.get(L);tt.shadowIntensity=z.intensity,tt.shadowBias=z.bias,tt.shadowNormalBias=z.normalBias,tt.shadowRadius=z.radius,tt.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[p]=tt,i.sunShadowMap[p]=N;let lt=z.getViewportCount();for(let bt=0;bt<lt;bt++)i.sunShadowMatrix[g+bt]=z.getMatrix(bt),i.sunShadowCascade[g+bt]=z._cascadeData[bt];g+=lt,p++}i.sun[f]=q,f++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,tt=e.get(L);tt.shadowIntensity=z.intensity,tt.shadowBias=z.bias,tt.shadowNormalBias=z.normalBias,tt.shadowRadius=z.radius,tt.shadowMapSize=z.mapSize,i.directionalShadow[m]=tt,i.directionalShadowMap[m]=N,i.directionalShadowMatrix[m]=L.shadow.matrix,w++}i.directional[m]=q,m++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(U).multiplyScalar(G),q.distance=F,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[y]=q;let z=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,z.updateMatrices(L),L.castShadow&&I++),i.spotLightMatrix[y]=z.matrix,L.castShadow){let tt=e.get(L);tt.shadowIntensity=z.intensity,tt.shadowBias=z.bias,tt.shadowNormalBias=z.normalBias,tt.shadowRadius=z.radius,tt.shadowMapSize=z.mapSize,i.spotShadow[y]=tt,i.spotShadowMap[y]=N,v++}y++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(U).multiplyScalar(G),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[M]=q,M++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let z=L.shadow,tt=e.get(L);tt.shadowIntensity=z.intensity,tt.shadowBias=z.bias,tt.shadowNormalBias=z.normalBias,tt.shadowRadius=z.radius,tt.shadowMapSize=z.mapSize,tt.shadowCameraNear=z.camera.near,tt.shadowCameraFar=z.camera.far,i.pointShadow[_]=tt,i.pointShadowMap[_]=N,i.pointShadowMatrix[_]=L.shadow.matrix,S++}i.point[_]=q,_++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(G),q.groundColor.copy(L.groundColor).multiplyScalar(G),i.hemi[A]=q,A++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==_||C.spotLength!==y||C.rectAreaLength!==M||C.hemiLength!==A||C.numSunShadows!==p||C.numDirectionalShadows!==w||C.numPointShadows!==S||C.numSpotShadows!==v||C.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=M,i.point.length=_,i.hemi.length=A,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-I,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=I,C.sunLength=f,C.directionalLength=m,C.pointLength=_,C.spotLength=y,C.rectAreaLength=M,C.hemiLength=A,C.numSunShadows=p,C.numDirectionalShadows=w,C.numPointShadows=S,C.numSpotShadows=v,C.numSpotMaps=b,i.version=hS++)}function l(c,h){let d=0,u=0,f=0,p=0,g=0,m=0,_=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let A=c[y];if(A.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(_),d++}else if(A.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(_),u++}else if(A.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(_),w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(_),p++}else if(A.isRectAreaLight){let w=i.rectArea[g];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(_),o.identity(),r.copy(A.matrixWorld),r.premultiply(_),o.extractRotation(r),w.halfWidth.set(A.width*.5,0,0),w.halfHeight.set(0,A.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),g++}else if(A.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(_),f++}else if(A.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:i}}function Mg(n){let t=new fS(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function dS(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Mg(n),t.set(s,[a])):r>=o.length?(a=new Mg(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var pS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_S=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],gS=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Ag=new we,Sl=new V,Ld=new V;function vS(n,t,e){let i=new tr,s=new gt,r=new gt,o=new Ve,a=new fh,l=new dh,c={},h=e.maxTextureSize,d={[rr]:Ai,[Ai]:rr,[ln]:ln},u=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:pS,fragmentShader:mS}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new yi;p.setAttribute("position",new Bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new be(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yr;let _=this.type;this.render=function(S,v,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===p_&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yr);let I=n.getRenderTarget(),C=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Jr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=_!==this.type;L&&v.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(G=>G.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,G=S.length;U<G;U++){let F=S[U],N=F.shadow;if(N===void 0){Kt("WebGLShadowMap:",F,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let q=N.getFrameExtents();s.multiply(q),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,N.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=z,N.map===null||L===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===jo){if(F.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new rn(s.x,s.y,{format:ar,type:zn,minFilter:Vi,magFilter:Vi,generateMipmaps:!1}),N.map.texture.name=F.name+".shadowMap",N.map.depthTexture=new Ls(s.x,s.y,cn),N.map.depthTexture.name=F.name+".shadowMapDepth",N.map.depthTexture.format=rs,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Je,N.map.depthTexture.magFilter=Je}else F.isPointLight?(N.map=new Tl(s.x),N.map.depthTexture=new Qa(s.x,Vn)):(N.map=new rn(s.x,s.y),N.map.depthTexture=new Ls(s.x,s.y,Vn)),N.map.depthTexture.name=F.name+".shadowMap",N.map.depthTexture.format=rs,this.type===Yr?(N.map.depthTexture.compareFunction=z?_d:md,N.map.depthTexture.minFilter=Vi,N.map.depthTexture.magFilter=Vi):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Je,N.map.depthTexture.magFilter=Je);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let tt=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();F.isPointLight!==!0&&N.updateMatrices(F,b);let lt=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:b.layers;for(let bt=0;bt<tt;bt++){let kt=N.getCamera(bt);if(F.isPointLight){let $=N.camera,ft=N.matrix,It=F.distance||$.far;It!==$.far&&($.far=It,$.updateProjectionMatrix()),Sl.setFromMatrixPosition(F.matrixWorld),$.position.copy(Sl),Ld.copy($.position),Ld.add(_S[bt]),$.up.copy(gS[bt]),$.lookAt(Ld),$.updateMatrixWorld(),ft.makeTranslation(-Sl.x,-Sl.y,-Sl.z),Ag.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Ag,$.coordinateSystem,$.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,bt),n.clear();else{bt===0&&(n.setRenderTarget(N.map),n.clear());let $=N.getViewport(bt);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),P.viewport(o)}i=N.getFrustum(bt),A(v,b,kt,F,lt,this.type)}N.isPointLightShadow!==!0&&this.type===jo&&y(N,b),N.needsUpdate=!1}_=this.type,m.needsUpdate=!1,n.setRenderTarget(I,C,B)};function y(S,v){let b=t.update(g);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new rn(s.x,s.y,{format:ar,type:zn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(v,null,b,u,g,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(v,null,b,f,g,null)}function M(S,v,b,I){let C=null,B=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(B!==void 0)C=B;else if(C=b.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let P=C.uuid,L=v.uuid,U=c[P];U===void 0&&(U={},c[P]=U);let G=U[L];G===void 0&&(G=C.clone(),U[L]=G,v.addEventListener("dispose",w)),C=G}if(C.visible=v.visible,C.wireframe=v.wireframe,I===jo?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:d[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=n.properties.get(C);P.light=b}return C}function A(S,v,b,I,C,B){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&B===jo)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let U=t.update(S),G=S.material;if(Array.isArray(G)){let F=U.groups;for(let N=0,q=F.length;N<q;N++){let z=F[N],tt=G[z.materialIndex];if(tt&&tt.visible){let lt=M(S,tt,I,B);S.onBeforeShadow(n,S,v,b,U,lt,z),n.renderBufferDirect(b,null,U,lt,S,z),S.onAfterShadow(n,S,v,b,U,lt,z)}}}else if(G.visible){let F=M(S,G,I,B);S.onBeforeShadow(n,S,v,b,U,F,null),n.renderBufferDirect(b,null,U,F,S,null),S.onAfterShadow(n,S,v,b,U,F,null)}}let L=S.children;for(let U=0,G=L.length;U<G;U++)A(L[U],v,b,I,C,B)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let I=c[b],C=S.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function yS(n,t){function e(){let D=!1,K=new Ve,ot=null,ht=new Ve(0,0,0,0);return{setMask:function(St){ot!==St&&!D&&(n.colorMask(St,St,St,St),ot=St)},setLocked:function(St){D=St},setClear:function(St,wt,Zt,at,ce){ce===!0&&(St*=at,wt*=at,Zt*=at),K.set(St,wt,Zt,at),ht.equals(K)===!1&&(n.clearColor(St,wt,Zt,at),ht.copy(K))},reset:function(){D=!1,ot=null,ht.set(-1,0,0,0)}}}function i(){let D=!1,K=!1,ot=null,ht=null,St=null;return{setReversed:function(wt){if(K!==wt){let Zt=t.get("EXT_clip_control");wt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),K=wt;let at=St;St=null,this.setClear(at)}},getReversed:function(){return K},setTest:function(wt){wt?Mt(n.DEPTH_TEST):Ht(n.DEPTH_TEST)},setMask:function(wt){ot!==wt&&!D&&(n.depthMask(wt),ot=wt)},setFunc:function(wt){if(K&&(wt=J_[wt]),ht!==wt){switch(wt){case Hc:n.depthFunc(n.NEVER);break;case Wc:n.depthFunc(n.ALWAYS);break;case qc:n.depthFunc(n.LESS);break;case Vo:n.depthFunc(n.LEQUAL);break;case Xc:n.depthFunc(n.EQUAL);break;case Yc:n.depthFunc(n.GEQUAL);break;case Jc:n.depthFunc(n.GREATER);break;case $c:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=wt}},setLocked:function(wt){D=wt},setClear:function(wt){St!==wt&&(St=wt,K&&(wt=1-wt),n.clearDepth(wt))},reset:function(){D=!1,ot=null,ht=null,St=null,K=!1}}}function s(){let D=!1,K=null,ot=null,ht=null,St=null,wt=null,Zt=null,at=null,ce=null;return{setTest:function(Ot){D||(Ot?Mt(n.STENCIL_TEST):Ht(n.STENCIL_TEST))},setMask:function(Ot){K!==Ot&&!D&&(n.stencilMask(Ot),K=Ot)},setFunc:function(Ot,Tt,he){(ot!==Ot||ht!==Tt||St!==he)&&(n.stencilFunc(Ot,Tt,he),ot=Ot,ht=Tt,St=he)},setOp:function(Ot,Tt,he){(wt!==Ot||Zt!==Tt||at!==he)&&(n.stencilOp(Ot,Tt,he),wt=Ot,Zt=Tt,at=he)},setLocked:function(Ot){D=Ot},setClear:function(Ot){ce!==Ot&&(n.clearStencil(Ot),ce=Ot)},reset:function(){D=!1,K=null,ot=null,ht=null,St=null,wt=null,Zt=null,at=null,ce=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],g=null,m=!1,_=null,y=null,M=null,A=null,w=null,S=null,v=null,b=new Xt(0,0,0),I=0,C=!1,B=null,P=null,L=null,U=null,G=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,q=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=q>=2);let tt=null,lt={},bt=n.getParameter(n.SCISSOR_BOX),kt=n.getParameter(n.VIEWPORT),$=new Ve().fromArray(bt),ft=new Ve().fromArray(kt);function It(D,K,ot,ht){let St=new Uint8Array(4),wt=n.createTexture();n.bindTexture(D,wt),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<ot;Zt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(K+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return wt}let Gt={};Gt[n.TEXTURE_2D]=It(n.TEXTURE_2D,n.TEXTURE_2D,1),Gt[n.TEXTURE_CUBE_MAP]=It(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[n.TEXTURE_2D_ARRAY]=It(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Gt[n.TEXTURE_3D]=It(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(n.DEPTH_TEST),o.setFunc(Vo),At(!1),oe(Jf),Mt(n.CULL_FACE),ut(Jr);function Mt(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Ht(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Le(D,K){return D===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===K&&u[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),u[n.DRAW_FRAMEBUFFER]=K,u[n.READ_FRAMEBUFFER]=K,!0):u[D]===K?!1:(n.bindFramebuffer(D,K),u[D]=K,!0)}function Ut(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),u[D]||null}function fe(D,K){let ot=p,ht=!1;if(D){ot=f.get(K),ot===void 0&&(ot=[],f.set(K,ot));let St=D.textures;if(ot.length!==St.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,Zt=St.length;wt<Zt;wt++)ot[wt]=n.COLOR_ATTACHMENT0+wt;ot.length=St.length,ht=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,ht=!0);ht&&n.drawBuffers(ot)}function Ae(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let nt={[$r]:n.FUNC_ADD,[__]:n.FUNC_SUBTRACT,[g_]:n.FUNC_REVERSE_SUBTRACT};nt[v_]=n.MIN,nt[y_]=n.MAX;let mt={[x_]:n.ZERO,[b_]:n.ONE,[M_]:n.SRC_COLOR,[jf]:n.SRC_ALPHA,[C_]:n.SRC_ALPHA_SATURATE,[T_]:n.DST_COLOR,[S_]:n.DST_ALPHA,[A_]:n.ONE_MINUS_SRC_COLOR,[Qf]:n.ONE_MINUS_SRC_ALPHA,[E_]:n.ONE_MINUS_DST_COLOR,[w_]:n.ONE_MINUS_DST_ALPHA,[R_]:n.CONSTANT_COLOR,[I_]:n.ONE_MINUS_CONSTANT_COLOR,[P_]:n.CONSTANT_ALPHA,[B_]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(D,K,ot,ht,St,wt,Zt,at,ce,Ot){if(D===Jr){m===!0&&(Ht(n.BLEND),m=!1);return}if(m===!1&&(Mt(n.BLEND),m=!0),D!==m_){if(D!==_||Ot!==C){if((y!==$r||w!==$r)&&(n.blendEquation(n.FUNC_ADD),y=$r,w=$r),Ot)switch(D){case Qo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $f:n.blendFunc(n.ONE,n.ONE);break;case Zf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$t("WebGLState: Invalid blending: ",D);break}else switch(D){case Qo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $f:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zf:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kf:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",D);break}M=null,A=null,S=null,v=null,b.set(0,0,0),I=0,_=D,C=Ot}return}St=St||K,wt=wt||ot,Zt=Zt||ht,(K!==y||St!==w)&&(n.blendEquationSeparate(nt[K],nt[St]),y=K,w=St),(ot!==M||ht!==A||wt!==S||Zt!==v)&&(n.blendFuncSeparate(mt[ot],mt[ht],mt[wt],mt[Zt]),M=ot,A=ht,S=wt,v=Zt),(at.equals(b)===!1||ce!==I)&&(n.blendColor(at.r,at.g,at.b,ce),b.copy(at),I=ce),_=D,C=!1}function Pt(D,K){D.side===ln?Ht(n.CULL_FACE):Mt(n.CULL_FACE);let ot=D.side===Ai;K&&(ot=!ot),At(ot),D.blending===Qo&&D.transparent===!1?ut(Jr):ut(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let ht=D.stencilWrite;a.setTest(ht),ht&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),de(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):Ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(D){B!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),B=D)}function oe(D){D!==f_?(Mt(n.CULL_FACE),D!==P&&(D===Jf?n.cullFace(n.BACK):D===d_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ht(n.CULL_FACE),P=D}function Vt(D){D!==L&&(N&&n.lineWidth(D),L=D)}function de(D,K,ot){D?(Mt(n.POLYGON_OFFSET_FILL),(U!==K||G!==ot)&&(U=K,G=ot,o.getReversed()&&(K=-K,ot=-ot),n.polygonOffset(K,ot))):Ht(n.POLYGON_OFFSET_FILL)}function ge(D){D?Mt(n.SCISSOR_TEST):Ht(n.SCISSOR_TEST)}function Te(D){D===void 0&&(D=n.TEXTURE0+F-1),tt!==D&&(n.activeTexture(D),tt=D)}function k(D,K,ot){ot===void 0&&(tt===null?ot=n.TEXTURE0+F-1:ot=tt);let ht=lt[ot];ht===void 0&&(ht={type:void 0,texture:void 0},lt[ot]=ht),(ht.type!==D||ht.texture!==K)&&(tt!==ot&&(n.activeTexture(ot),tt=ot),n.bindTexture(D,K||Gt[D]),ht.type=D,ht.texture=K)}function ii(){let D=lt[tt];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function pe(){try{n.compressedTexImage2D(...arguments)}catch(D){$t("WebGLState:",D)}}function De(){try{n.compressedTexImage3D(...arguments)}catch(D){$t("WebGLState:",D)}}function dt(){try{n.texSubImage2D(...arguments)}catch(D){$t("WebGLState:",D)}}function $e(){try{n.texSubImage3D(...arguments)}catch(D){$t("WebGLState:",D)}}function Yt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){$t("WebGLState:",D)}}function Qt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){$t("WebGLState:",D)}}function R(){try{n.texStorage2D(...arguments)}catch(D){$t("WebGLState:",D)}}function T(){try{n.texStorage3D(...arguments)}catch(D){$t("WebGLState:",D)}}function H(){try{n.texImage2D(...arguments)}catch(D){$t("WebGLState:",D)}}function rt(){try{n.texImage3D(...arguments)}catch(D){$t("WebGLState:",D)}}function it(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function pt(D,K){d[D]!==K&&(n.pixelStorei(D,K),d[D]=K)}function vt(D){$.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function j(D){ft.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ft.copy(D))}function Q(D,K){let ot=c.get(K);ot===void 0&&(ot=new WeakMap,c.set(K,ot));let ht=ot.get(D);ht===void 0&&(ht=n.getUniformBlockIndex(K,D.name),n.uniformBlockBinding(K,ht,ht),ot.set(D,ht))}function _t(D,K,ot){let St=c.get(K).get(D);l[St]!==ot&&(n.bindBufferBase(n.UNIFORM_BUFFER,St,ot),l[St]=ot)}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,lt={},u={},l={},f=new WeakMap,p=[],g=null,m=!1,_=null,y=null,M=null,A=null,w=null,S=null,v=null,b=new Xt(0,0,0),I=0,C=!1,B=null,P=null,L=null,U=null,G=null,$.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Mt,disable:Ht,bindFramebuffer:Le,getBoundFramebuffer:Ut,drawBuffers:fe,useProgram:Ae,setBlending:ut,setMaterial:Pt,setFlipSided:At,setCullFace:oe,setLineWidth:Vt,setPolygonOffset:de,setScissorTest:ge,activeTexture:Te,bindTexture:k,unbindTexture:ii,compressedTexImage2D:pe,compressedTexImage3D:De,texImage2D:H,texImage3D:rt,pixelStorei:pt,getParameter:it,updateUBOMapping:Q,uniformBlockBinding:_t,texStorage2D:R,texStorage3D:T,texSubImage2D:dt,texSubImage3D:$e,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Qt,scissor:vt,viewport:j,reset:Lt}}function xS(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,g=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,T){return m?new OffscreenCanvas(R,T):Va("canvas")}function y(R,T,H){let rt=1,it=Qt(R);if((it.width>H||it.height>H)&&(rt=H/Math.max(it.width,it.height)),rt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let pt=Math.floor(rt*it.width),vt=Math.floor(rt*it.height);u===void 0&&(u=_(pt,vt));let j=T?_(pt,vt):u;return j.width=pt,j.height=vt,j.getContext("2d").drawImage(R,0,0,pt,vt),Kt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+pt+"x"+vt+")."),j}else return"data"in R&&Kt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function M(R){return R.type===cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function A(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(R,T,H,rt,it,pt=!1){if(R!==null){if(n[R]!==void 0)return n[R];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let vt;rt&&(vt=t.get("EXT_texture_norm16"),vt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===n.RED&&(H===n.FLOAT&&(j=n.R32F),H===n.HALF_FLOAT&&(j=n.R16F),H===n.UNSIGNED_BYTE&&(j=n.R8),H===n.UNSIGNED_SHORT&&vt&&(j=vt.R16_EXT),H===n.SHORT&&vt&&(j=vt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.R8UI),H===n.UNSIGNED_SHORT&&(j=n.R16UI),H===n.UNSIGNED_INT&&(j=n.R32UI),H===n.BYTE&&(j=n.R8I),H===n.SHORT&&(j=n.R16I),H===n.INT&&(j=n.R32I)),T===n.RG&&(H===n.FLOAT&&(j=n.RG32F),H===n.HALF_FLOAT&&(j=n.RG16F),H===n.UNSIGNED_BYTE&&(j=n.RG8),H===n.UNSIGNED_SHORT&&vt&&(j=vt.RG16_EXT),H===n.SHORT&&vt&&(j=vt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RG8UI),H===n.UNSIGNED_SHORT&&(j=n.RG16UI),H===n.UNSIGNED_INT&&(j=n.RG32UI),H===n.BYTE&&(j=n.RG8I),H===n.SHORT&&(j=n.RG16I),H===n.INT&&(j=n.RG32I)),T===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGB8UI),H===n.UNSIGNED_SHORT&&(j=n.RGB16UI),H===n.UNSIGNED_INT&&(j=n.RGB32UI),H===n.BYTE&&(j=n.RGB8I),H===n.SHORT&&(j=n.RGB16I),H===n.INT&&(j=n.RGB32I)),T===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),H===n.UNSIGNED_INT&&(j=n.RGBA32UI),H===n.BYTE&&(j=n.RGBA8I),H===n.SHORT&&(j=n.RGBA16I),H===n.INT&&(j=n.RGBA32I)),T===n.RGB&&(H===n.UNSIGNED_SHORT&&vt&&(j=vt.RGB16_EXT),H===n.SHORT&&vt&&(j=vt.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),T===n.RGBA){let Q=pt?ka:xe.getTransfer(it);H===n.FLOAT&&(j=n.RGBA32F),H===n.HALF_FLOAT&&(j=n.RGBA16F),H===n.UNSIGNED_BYTE&&(j=Q===Ie?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&vt&&(j=vt.RGBA16_EXT),H===n.SHORT&&vt&&(j=vt.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(R,T){let H;return R?T===null||T===Vn||T===Kr?H=n.DEPTH24_STENCIL8:T===cn?H=n.DEPTH32F_STENCIL8:T===ta&&(H=n.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Vn||T===Kr?H=n.DEPTH_COMPONENT24:T===cn?H=n.DEPTH_COMPONENT32F:T===ta&&(H=n.DEPTH_COMPONENT16),H}function b(R,T){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Je&&R.minFilter!==Vi?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function I(R){let T=new WeakRef(R);i.get(R).__ref=T,p.add(T),g.register(R,T,T)}function C(R){let T=i.get(R).__ref;T!==void 0&&(p.delete(T),g.unregister(T))}function B(R){L(R.target)}function P(R){U(R.target)}function L(R){R.removeEventListener("dispose",B),C(R),F(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function U(R){R.removeEventListener("dispose",P),C(R),q(R)}function G(){for(let R of p){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):L(T))}p.clear(),d.clear()}function F(R){let T=i.get(R);if(T.__webglInit===void 0)return;let H=R.source,rt=f.get(H);if(rt){let it=rt[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&N(R),Object.keys(rt).length===0&&f.delete(H)}i.remove(R)}function N(R){let T=i.get(R);n.deleteTexture(T.__webglTexture);let H=R.source,rt=f.get(H);delete rt[T.__cacheKey],o.memory.textures--}function q(R){let T=i.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&L(H),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let pt=0;pt<T.__webglFramebuffer[it].length;pt++)n.deleteFramebuffer(T.__webglFramebuffer[it][pt]);else n.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)n.deleteFramebuffer(T.__webglFramebuffer[it]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let rt=R.textures;for(let it=0,pt=rt.length;it<pt;it++){let vt=i.get(rt[it]);vt.__webglTexture&&(n.deleteTexture(vt.__webglTexture),o.memory.textures--),i.remove(rt[it])}i.remove(R)}let z=0;function tt(){z=0}function lt(){return z}function bt(R){z=R}function kt(){let R=z;return R>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,R}function $(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function ft(R,T){let H=i.get(R);if(R.isVideoTexture&&$e(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let rt=R.image;if(rt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(H,R,T);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+T)}function It(R,T){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){ut(H,R,T);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+T)}function Gt(R,T){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){ut(H,R,T);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+T)}function Mt(R,T){let H=i.get(R);if(R.version>0&&H.__version!==R.version){Pt(H,R,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+T)}let Ht={[Zc]:n.REPEAT,[ns]:n.CLAMP_TO_EDGE,[Kc]:n.MIRRORED_REPEAT},Le={[Je]:n.NEAREST,[Ch]:n.NEAREST_MIPMAP_NEAREST,[ld]:n.NEAREST_MIPMAP_LINEAR,[Vi]:n.LINEAR,[N_]:n.LINEAR_MIPMAP_NEAREST,[Zr]:n.LINEAR_MIPMAP_LINEAR},Ut={[k_]:n.NEVER,[gd]:n.ALWAYS,[V_]:n.LESS,[md]:n.LEQUAL,[z_]:n.EQUAL,[_d]:n.GEQUAL,[G_]:n.GREATER,[H_]:n.NOTEQUAL};function fe(R,T){let H=T.magFilter,rt=T.minFilter;if(T.type===cn&&T.format!==rs&&T.format!==hs&&t.has("OES_texture_float_linear")===!1&&((H!==Je||rt!==Je&&rt!==Ch)&&ss("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Je,rt=rt!==Je&&rt!==Vi&&T.mipmaps.length>0?Ch:Je),n.texParameteri(R,n.TEXTURE_WRAP_S,Ht[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ht[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ht[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Le[H]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Le[rt]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ut[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Je||T.minFilter!==ld&&T.minFilter!==Zr||T.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ae(R,T){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",B),I(T));let rt=T.source,it=f.get(rt);it===void 0&&(it={},f.set(rt,it));let pt=$(T);if(pt!==R.__cacheKey){it[pt]===void 0&&(it[pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),it[pt].usedTimes++;let vt=it[R.__cacheKey];vt!==void 0&&(it[R.__cacheKey].usedTimes--,vt.usedTimes===0&&N(T)),R.__cacheKey=pt,R.__webglTexture=it[pt].texture}return H}function nt(R,T,H){return Math.floor(Math.floor(R/H)/T)}function mt(R,T,H,rt){let pt=R.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,H,rt,T.data);else{pt.sort((Lt,D)=>Lt.start-D.start);let vt=0;for(let Lt=1;Lt<pt.length;Lt++){let D=pt[vt],K=pt[Lt],ot=D.start+D.count,ht=nt(K.start,T.width,4),St=nt(D.start,T.width,4);K.start<=ot+1&&ht===St&&nt(K.start+K.count-1,T.width,4)===ht?D.count=Math.max(D.count,K.start+K.count-D.start):(++vt,pt[vt]=K)}pt.length=vt+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),_t=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Lt=0,D=pt.length;Lt<D;Lt++){let K=pt[Lt],ot=Math.floor(K.start/4),ht=Math.ceil(K.count/4),St=ot%T.width,wt=Math.floor(ot/T.width),Zt=ht,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,St),e.pixelStorei(n.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(n.TEXTURE_2D,0,St,wt,Zt,at,H,rt,T.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function ut(R,T,H){let rt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(rt=n.TEXTURE_3D);let it=Ae(R,T),pt=T.source;e.bindTexture(rt,R.__webglTexture,n.TEXTURE0+H);let vt=i.get(pt);if(pt.version!==vt.__version||it===!0){if(e.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let at=xe.getPrimaries(xe.workingColorSpace),ce=T.colorSpace===Us?null:xe.getPrimaries(T.colorSpace),Ot=T.colorSpace===Us||at===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=y(T.image,!1,s.maxTextureSize);Q=Yt(T,Q);let _t=r.convert(T.format,T.colorSpace),Lt=r.convert(T.type),D=S(T.internalFormat,_t,Lt,T.normalized,T.colorSpace,T.isVideoTexture);fe(rt,T);let K,ot=T.mipmaps,ht=T.isVideoTexture!==!0,St=vt.__version===void 0||it===!0,wt=pt.dataReady,Zt=b(T,Q);if(T.isDepthTexture)D=v(T.format===hs,T.type),St&&(ht?e.texStorage2D(n.TEXTURE_2D,1,D,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,D,Q.width,Q.height,0,_t,Lt,null));else if(T.isDataTexture)if(ot.length>0){ht&&St&&e.texStorage2D(n.TEXTURE_2D,Zt,D,ot[0].width,ot[0].height);for(let at=0,ce=ot.length;at<ce;at++)K=ot[at],ht?wt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,K.width,K.height,_t,Lt,K.data):e.texImage2D(n.TEXTURE_2D,at,D,K.width,K.height,0,_t,Lt,K.data);T.generateMipmaps=!1}else ht?(St&&e.texStorage2D(n.TEXTURE_2D,Zt,D,Q.width,Q.height),wt&&mt(T,Q,_t,Lt)):e.texImage2D(n.TEXTURE_2D,0,D,Q.width,Q.height,0,_t,Lt,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ht&&St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Zt,D,ot[0].width,ot[0].height,Q.depth);for(let at=0,ce=ot.length;at<ce;at++)if(K=ot[at],T.format!==Gn)if(_t!==null)if(ht){if(wt)if(T.layerUpdates.size>0){let Ot=Td(K.width,K.height,T.format,T.type);for(let Tt of T.layerUpdates){let he=K.data.subarray(Tt*Ot/K.data.BYTES_PER_ELEMENT,(Tt+1)*Ot/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,Tt,K.width,K.height,1,_t,he)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,Q.depth,_t,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,D,K.width,K.height,Q.depth,0,K.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,Q.depth,_t,Lt,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,D,K.width,K.height,Q.depth,0,_t,Lt,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ht&&St&&e.texStorage2D(n.TEXTURE_2D,Zt,D,ot[0].width,ot[0].height);for(let at=0,ce=ot.length;at<ce;at++)K=ot[at],T.format!==Gn?_t!==null?ht?wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,K.width,K.height,_t,K.data):e.compressedTexImage2D(n.TEXTURE_2D,at,D,K.width,K.height,0,K.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?wt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,K.width,K.height,_t,Lt,K.data):e.texImage2D(n.TEXTURE_2D,at,D,K.width,K.height,0,_t,Lt,K.data)}else if(T.isDataArrayTexture)if(ht){if(St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Zt,D,Q.width,Q.height,Q.depth),wt)if(T.layerUpdates.size>0){let at=Td(Q.width,Q.height,T.format,T.type);for(let ce of T.layerUpdates){let Ot=Q.data.subarray(ce*at/Q.data.BYTES_PER_ELEMENT,(ce+1)*at/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,Q.width,Q.height,1,_t,Lt,Ot)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,_t,Lt,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,D,Q.width,Q.height,Q.depth,0,_t,Lt,Q.data);else if(T.isData3DTexture)ht?(St&&e.texStorage3D(n.TEXTURE_3D,Zt,D,Q.width,Q.height,Q.depth),wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,_t,Lt,Q.data)):e.texImage3D(n.TEXTURE_3D,0,D,Q.width,Q.height,Q.depth,0,_t,Lt,Q.data);else if(T.isFramebufferTexture){if(St)if(ht)e.texStorage2D(n.TEXTURE_2D,Zt,D,Q.width,Q.height);else{let at=Q.width,ce=Q.height;for(let Ot=0;Ot<Zt;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,D,at,ce,0,_t,Lt,null),at>>=1,ce>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let at=n.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==at){at.appendChild(Q),d.add(T),at.onpaint=he=>{let ni=he.changedElements;for(let wn of d)ni.includes(wn.image)&&(wn.needsUpdate=!0)},at.requestPaint();return}let ce;try{ce=at.getElementImageDefaultSize(Q)}catch(he){if(he.name!=="InvalidStateError")throw he;at.requestPaint();return}let Ot=Math.ceil(ce.width),Tt=Math.ceil(ce.height);if(Ot===0||Tt===0)return;(St||R.__width!==Ot||R.__height!==Tt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ot,Tt,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Ot,R.__height=Tt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Ot,height:Tt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ot.length>0){if(ht&&St){let at=Qt(ot[0]);e.texStorage2D(n.TEXTURE_2D,Zt,D,at.width,at.height)}for(let at=0,ce=ot.length;at<ce;at++)K=ot[at],ht?wt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,_t,Lt,K):e.texImage2D(n.TEXTURE_2D,at,D,_t,Lt,K);T.generateMipmaps=!1}else if(ht){if(St){let at=Qt(Q);e.texStorage2D(n.TEXTURE_2D,Zt,D,at.width,at.height)}wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Lt,Q)}else e.texImage2D(n.TEXTURE_2D,0,D,_t,Lt,Q);M(T)&&T.mipmapsAutoUpdate===!0&&A(rt),vt.__version=pt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Pt(R,T,H){if(T.image.length!==6)return;let rt=Ae(R,T),it=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+H);let pt=i.get(it);if(it.version!==pt.__version||rt===!0){e.activeTexture(n.TEXTURE0+H);let vt=xe.getPrimaries(xe.workingColorSpace),j=T.colorSpace===Us?null:xe.getPrimaries(T.colorSpace),Q=T.colorSpace===Us||vt===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let _t=T.isCompressedTexture||T.image[0].isCompressedTexture,Lt=T.image[0]&&T.image[0].isDataTexture,D=[];for(let Tt=0;Tt<6;Tt++)!_t&&!Lt?D[Tt]=y(T.image[Tt],!0,s.maxCubemapSize):D[Tt]=Lt?T.image[Tt].image:T.image[Tt],D[Tt]=Yt(T,D[Tt]);let K=D[0],ot=r.convert(T.format,T.colorSpace),ht=r.convert(T.type),St=S(T.internalFormat,ot,ht,T.normalized,T.colorSpace),wt=T.isVideoTexture!==!0,Zt=pt.__version===void 0||rt===!0,at=it.dataReady,ce=b(T,K);fe(n.TEXTURE_CUBE_MAP,T);let Ot;if(T.isDepthTexture){if(St=v(T.format===hs,T.type),Zt)if(wt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,St,K.width,K.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,K.width,K.height,0,ot,ht,null)}else if(_t){wt&&Zt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ce,St,K.width,K.height);for(let Tt=0;Tt<6;Tt++){Ot=D[Tt].mipmaps;for(let he=0;he<Ot.length;he++){let ni=Ot[he];T.format!==Gn?ot!==null?wt?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,he,0,0,ni.width,ni.height,ot,ni.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,he,St,ni.width,ni.height,0,ni.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,he,0,0,ni.width,ni.height,ot,ht,ni.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,he,St,ni.width,ni.height,0,ot,ht,ni.data)}}}else{if(Ot=T.mipmaps,wt&&Zt){Ot.length>0&&ce++;let Tt=Qt(D[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ce,St,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Lt){wt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,D[Tt].width,D[Tt].height,ot,ht,D[Tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,D[Tt].width,D[Tt].height,0,ot,ht,D[Tt].data);for(let he=0;he<Ot.length;he++){let wn=Ot[he].image[Tt].image;wt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,he+1,0,0,wn.width,wn.height,ot,ht,wn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,he+1,St,wn.width,wn.height,0,ot,ht,wn.data)}}else{wt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,ot,ht,D[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,ot,ht,D[Tt]);for(let he=0;he<Ot.length;he++){let ni=Ot[he];wt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,he+1,0,0,ot,ht,ni.image[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,he+1,St,ot,ht,ni.image[Tt])}}}M(T)&&T.mipmapsAutoUpdate===!0&&A(n.TEXTURE_CUBE_MAP),pt.__version=it.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function At(R,T,H,rt,it,pt){let vt=r.convert(H.format,H.colorSpace),j=r.convert(H.type),Q=S(H.internalFormat,vt,j,H.normalized,H.colorSpace),_t=i.get(T),Lt=i.get(H);if(Lt.__renderTarget=T,!_t.__hasExternalTextures){let D=Math.max(1,T.width>>pt),K=Math.max(1,T.height>>pt);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,pt,Q,D,K,T.depth,0,vt,j,null):e.texImage2D(it,pt,Q,D,K,0,vt,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),dt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,it,Lt.__webglTexture,0,De(T)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,it,Lt.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(R,T,H){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){let rt=T.depthTexture,it=rt&&rt.isDepthTexture?rt.type:null,pt=v(T.stencilBuffer,it),vt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;dt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De(T),pt,T.width,T.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,De(T),pt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,pt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,R)}else{let rt=T.textures;for(let it=0;it<rt.length;it++){let pt=rt[it],vt=r.convert(pt.format,pt.colorSpace),j=r.convert(pt.type),Q=S(pt.internalFormat,vt,j,pt.normalized,pt.colorSpace);dt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De(T),Q,T.width,T.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,De(T),Q,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Q,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Vt(R,T,H){let rt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(T.depthTexture);it.__renderTarget=T;let pt=rt?T.depthTexture.image[0]:T.depthTexture.image;(!it.__webglTexture||pt.width!==T.width||pt.height!==T.height)&&(pt.width=T.width,pt.height=T.height,T.depthTexture.needsUpdate=!0),rt?Mt(T.depthTexture,0):ft(T.depthTexture,0);let vt=it.__webglTexture,j=De(T),Q=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,_t=T.depthTexture.format===hs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===rs)dt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,Q,vt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,_t,Q,vt,0);else if(T.depthTexture.format===hs)dt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,Q,vt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,_t,Q,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(R){let T=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let rt=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),rt){let it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,rt.removeEventListener("dispose",it)};rt.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=rt}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let rt=0;rt<6;rt++)Vt(T.__webglFramebuffer[rt],R,rt);else R.texture.mipmaps.length>0?Vt(T.__webglFramebuffer[0],R,0):Vt(T.__webglFramebuffer,R,0);else if(H){T.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[rt]),T.__webglDepthbuffer[rt]===void 0)T.__webglDepthbuffer[rt]=n.createRenderbuffer(),oe(T.__webglDepthbuffer[rt],R,!1);else{let it=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,pt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),oe(T.__webglDepthbuffer,R,!1);else{let it=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(R,T,H){let rt=i.get(R);T!==void 0&&At(rt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&de(R)}function Te(R){let T=R.texture,H=i.get(R),rt=i.get(T);R.addEventListener("dispose",P),I(R);let it=R.textures,pt=R.isWebGLCubeRenderTarget===!0,vt=it.length>1;if(vt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=T.version,o.memory.textures++),pt){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let Q=0;Q<T.mipmaps.length;Q++)H.__webglFramebuffer[j][Q]=n.createFramebuffer()}else H.__webglFramebuffer[j]=n.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)H.__webglFramebuffer[j]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(vt)for(let j=0,Q=it.length;j<Q;j++){let _t=i.get(it[j]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&dt(R)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<it.length;j++){let Q=it[j];H.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let _t=r.convert(Q.format,Q.colorSpace),Lt=r.convert(Q.type),D=S(Q.internalFormat,_t,Lt,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),K=De(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,D,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,H.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),fe(n.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)At(H.__webglFramebuffer[j][Q],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else At(H.__webglFramebuffer[j],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(T)?A(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let j=0,Q=it.length;j<Q;j++){let _t=it[j],Lt=i.get(_t),D=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(D,Lt.__webglTexture),fe(D,_t),At(H.__webglFramebuffer,R,_t,n.COLOR_ATTACHMENT0+j,D,0),M(_t)&&A(D)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,rt.__webglTexture),fe(j,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)At(H.__webglFramebuffer[Q],R,T,n.COLOR_ATTACHMENT0,j,Q);else At(H.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,j,0);M(T)?A(j):T.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&de(R)}function k(R){let T=R.textures;for(let H=0,rt=T.length;H<rt;H++){let it=T[H];if(M(it)&&it.mipmapsAutoUpdate===!0){let pt=w(R),vt=i.get(it).__webglTexture;e.bindTexture(pt,vt),A(pt),e.unbindTexture()}}}let ii=[];function pe(R){if(R.samples>0){if(dt(R)===!1){let T=R.textures,H=R.width,rt=R.height,it=n.COLOR_BUFFER_BIT,pt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=i.get(R),j=T.length>1;if(j)for(let _t=0;_t<T.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let _t=0;_t<T.length;_t++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);let Lt=i.get(T[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Lt,0)}n.blitFramebuffer(0,0,H,rt,0,0,H,rt,it,n.NEAREST),l===!0&&(ii.length=0,ii.push(n.COLOR_ATTACHMENT0+_t),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ii.push(pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ii))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let _t=0;_t<T.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);let Lt=i.get(T[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,Lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function De(R){return Math.min(s.maxSamples,R.samples)}function dt(R){let T=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function $e(R){let T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Yt(R,T){let H=R.colorSpace,rt=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Oa&&H!==Us&&(xe.getTransfer(H)===Ie?(rt!==Gn||it!==Yi)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",H)),T}function Qt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=tt,this.getTextureUnits=lt,this.setTextureUnits=bt,this.setTexture2D=ft,this.setTexture2DArray=It,this.setTexture3D=Gt,this.setTextureCube=Mt,this.rebindTextures=ge,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=At,this.useMultisampledRTT=dt,this.dispose=G}function bS(n,t){function e(i,s=Us){let r,o=xe.getTransfer(s);if(i===Yi)return n.UNSIGNED_BYTE;if(i===Ih)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ph)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ud)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===cd)return n.BYTE;if(i===hd)return n.SHORT;if(i===ta)return n.UNSIGNED_SHORT;if(i===Rh)return n.INT;if(i===Vn)return n.UNSIGNED_INT;if(i===cn)return n.FLOAT;if(i===zn)return n.HALF_FLOAT;if(i===dd)return n.ALPHA;if(i===pd)return n.RGB;if(i===Gn)return n.RGBA;if(i===rs)return n.DEPTH_COMPONENT;if(i===hs)return n.DEPTH_STENCIL;if(i===Bh)return n.RED;if(i===Lh)return n.RED_INTEGER;if(i===ar)return n.RG;if(i===Dh)return n.RG_INTEGER;if(i===Nh)return n.RGBA_INTEGER;if(i===vl||i===yl||i===xl||i===bl)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fh||i===Uh||i===Oh||i===kh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vh||i===zh||i===Gh||i===Hh||i===Wh||i===Ml||i===qh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vh||i===zh)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Gh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hh)return r.COMPRESSED_R11_EAC;if(i===Wh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ml)return r.COMPRESSED_RG11_EAC;if(i===qh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xh||i===Yh||i===Jh||i===$h||i===Zh||i===Kh||i===jh||i===Qh||i===tu||i===eu||i===iu||i===nu||i===su||i===ru)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$h)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tu)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eu)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===iu)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nu)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===su)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ru)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ou||i===au||i===lu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ou)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===au)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cu||i===hu||i===Al||i===uu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===cu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var MS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new tl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Sn({vertexShader:MS,fragmentShader:AS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Ds(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gd=class extends os{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,g=typeof XRWebGLBinding<"u",m=new zd,_={},y=e.getContextAttributes(),M=null,A=null,w=[],S=[],v=new gt,b=null,I=null,C=new ki;C.viewport=new Ve;let B=new ki;B.viewport=new Ve;let P=[C,B],L=new wh,U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ft=w[$];return ft===void 0&&(ft=new Wo,w[$]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function($){let ft=w[$];return ft===void 0&&(ft=new Wo,w[$]=ft),ft.getGripSpace()},this.getHand=function($){let ft=w[$];return ft===void 0&&(ft=new Wo,w[$]=ft),ft.getHandSpace()};function F($){let ft=S.indexOf($.inputSource);if(ft===-1)return;let It=w[ft];It!==void 0&&(It.update($.inputSource,$.frame,c||o),It.dispatchEvent({type:$.type,data:$.inputSource}))}function N(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",q);for(let $=0;$<w.length;$++){let ft=S[$];ft!==null&&(S[$]=null,w[$].disconnect(ft))}U=null,G=null,m.reset();for(let $ in _)delete _[$];if(t.setRenderTarget(M),f=null,u=null,d=null,s=null,A=null,kt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),I!==null){let $=I.camera;$.fov=I.fov,$.zoom=I.zoom,$.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",N),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Gt=null,Mt=null;y.depth&&(Mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=y.stencil?hs:rs,Gt=y.stencil?Kr:Vn);let Ht={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new rn(u.textureWidth,u.textureHeight,{format:Gn,type:Yi,depthTexture:new Ls(u.textureWidth,u.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let It={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new rn(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:Yi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),kt.setContext(s),kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q($){for(let ft=0;ft<$.removed.length;ft++){let It=$.removed[ft],Gt=S.indexOf(It);Gt>=0&&(S[Gt]=null,w[Gt].disconnect(It))}for(let ft=0;ft<$.added.length;ft++){let It=$.added[ft],Gt=S.indexOf(It);if(Gt===-1){for(let Ht=0;Ht<w.length;Ht++)if(Ht>=S.length){S.push(It),Gt=Ht;break}else if(S[Ht]===null){S[Ht]=It,Gt=Ht;break}if(Gt===-1)break}let Mt=w[Gt];Mt&&Mt.connect(It)}}function z($,ft){ft===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ft.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ft=$.near,It=$.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(It=m.depthFar)),L.near=B.near=C.near=ft,L.far=B.far=C.far=It,(U!==L.near||G!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,G=L.far),L.layers.mask=$.layers.mask|6,C.layers.mask=L.layers.mask&-5,B.layers.mask=L.layers.mask&-3;let Gt=$.parent,Mt=L.cameras;z(L,Gt);for(let Ht=0;Ht<Mt.length;Ht++)z(Mt[Ht],Gt);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&$.isPerspectiveCamera&&(I={camera:$,fov:$.fov,zoom:$.zoom}),tt($,L,Gt)};function tt($,ft,It){It===null?$.matrix.copy(ft.matrixWorld):($.matrix.copy(It.matrixWorld),$.matrix.invert(),$.matrix.multiply(ft.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ft.projectionMatrix),$.projectionMatrixInverse.copy(ft.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Qc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function($){return _[$]};let lt=null;function bt($,ft){if(h=ft.getViewerPose(c||o),p=ft,h!==null){let It=h.views;f!==null&&(t.setRenderTargetFramebuffer(A,f.framebuffer),t.setRenderTarget(A));let Gt=!1;It.length!==L.cameras.length&&(L.cameras.length=0,Gt=!0);for(let Ut=0;Ut<It.length;Ut++){let fe=It[Ut],Ae=null;if(f!==null)Ae=f.getViewport(fe);else{let mt=d.getViewSubImage(u,fe);Ae=mt.viewport,Ut===0&&(t.setRenderTargetTextures(A,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(A))}let nt=P[Ut];nt===void 0&&(nt=new ki,nt.layers.enable(Ut),nt.viewport=new Ve,P[Ut]=nt),nt.matrix.fromArray(fe.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(fe.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Ut===0&&(L.matrix.copy(nt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Gt===!0&&L.cameras.push(nt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=i.getBinding();let Ut=d.getDepthInformation(It[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,s.renderState)}if(Mt&&Mt.includes("camera-access")&&g){t.state.unbindTexture(),d=i.getBinding();for(let Ut=0;Ut<It.length;Ut++){let fe=It[Ut].camera;if(fe){let Ae=_[fe];Ae||(Ae=new tl,_[fe]=Ae);let nt=d.getCameraImage(fe);Ae.sourceTexture=nt}}}}for(let It=0;It<w.length;It++){let Gt=S[It],Mt=w[It];Gt!==null&&Mt!==void 0&&Mt.update(Gt,ft,c||o)}lt&&lt($,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),p=null}let kt=new Sg;kt.setAnimationLoop(bt),this.setAnimationLoop=function($){lt=$},this.dispose=function(){}}},SS=new we,Dg=new ne;Dg.set(-1,0,0,0,1,0,0,0,1);function wS(n,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function i(m,_){_.color.getRGB(m.fogColor.value,Ad(n)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,y,M,A){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),d(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),u(m,_),_.isMeshPhysicalMaterial&&f(m,_,A)):_.isMeshMatcapMaterial?(r(m,_),p(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),g(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,y,M):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===Ai&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===Ai&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let y=t.get(_),M=y.envMap,A=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(SS.makeRotationFromEuler(A)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Dg),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,y,M){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*y,m.scale.value=M*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function u(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function f(m,_,y){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Ai&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function g(m,_){let y=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function TS(n,t,e,i){let s={},r={};function o(y,M){let A=M.program;i.uniformBlockBinding(y,A,s[y.id])}function a(y,M){let A=s[y.id];A===void 0&&(p(y),A=l(y),s[y.id]=A,y.addEventListener("dispose",m));let w=M.program;i.updateUBOMapping(y,w);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let M=n.createBuffer(),A=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],A=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,v=A.length;S<v;S++){let b=A[S];if(Array.isArray(b))for(let I=0,C=b.length;I<C;I++)h(b[I],S,I,w);else h(b,S,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,M,A,w){if(u(y,M,A,w)===!0){let S=y.__offset,v=y.value;if(Array.isArray(v)){let b=0;for(let I=0;I<v.length;I++){let C=v[I],B=g(C,!0);d(C,y.__data,b),b+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function d(y,M,A){typeof y=="number"||typeof y=="boolean"?M[A]=y:y.isMatrix3?(M[A]=y.elements[0],M[A+1]=y.elements[1],M[A+2]=y.elements[2],M[A+3]=0,M[A+4]=y.elements[3],M[A+5]=y.elements[4],M[A+6]=y.elements[5],M[A+7]=0,M[A+8]=y.elements[6],M[A+9]=y.elements[7],M[A+10]=y.elements[8],M[A+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-A),A):y.toArray(M,A)}function u(y,M,A,w){let S=y.value,v=M+"_"+A;if(Array.isArray(S)){w[v]===void 0&&(w[v]=[]);let b=w[v],I=!1;for(let C=0;C<S.length;C++)f(S[C],b,C)===!0&&(I=!0);return I}return f(S,w,v)}function f(y,M,A){if(M[A]===void 0)return typeof y=="number"||typeof y=="boolean"?M[A]=y:ArrayBuffer.isView(y)?M[A]=y.slice():M[A]=y.clone(),!0;{let w=M[A];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return M[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let M=y.uniforms,A=0,w=16;for(let v=0,b=M.length;v<b;v++){let I=Array.isArray(M[v])?M[v]:[M[v]];for(let C=0,B=I.length;C<B;C++){let P=I[C],L=Array.isArray(P.value)?P.value:[P.value],U=Array.isArray(M[v])||Array.isArray(P.value),G=A;for(let N=0,q=L.length;N<q;N++){let z=L[N],tt=g(z,U),lt=A%w,bt=lt%tt.boundary,kt=lt+bt;A+=bt,kt!==0&&w-kt<tt.storage&&(A+=w-kt),N===0&&(G=A),A+=tt.storage}let F=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new F((A-G)/Float32Array.BYTES_PER_ELEMENT),P.__offset=G}}let S=A%w;return S>0&&(A+=w-S),y.__size=A,y.__cache={},this}function g(y,M){let A={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(A.boundary=4,A.storage=4):y.isVector2?(A.boundary=8,A.storage=8):y.isVector3||y.isColor?(A.boundary=16,A.storage=12):y.isVector4?(A.boundary=16,A.storage=16):y.isMatrix3?(A.boundary=16,A.storage=48):y.isMatrix4?(A.boundary=16,A.storage=64):y.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(A.boundary=16,A.storage=y.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(y){let M=y.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function _(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:_}}var ES=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),us=null;function CS(){return us===null&&(us=new $a(ES,16,16,ar,zn),us.name="DFG_LUT",us.minFilter=Vi,us.magFilter=Vi,us.wrapS=ns,us.wrapT=ns,us.generateMipmaps=!1,us.needsUpdate=!0),us}var yu=class{constructor(t={}){let{canvas:e=q_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Yi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=f,m=new Set([Nh,Dh,Lh]),_=new Set([Yi,Vn,ta,Kr,Ih,Ph]),y=new Uint32Array(4),M=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,v=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,B=!1,P=null,L=null,U=null,G=null;this._outputColorSpace=Oi;let F=0,N=0,q=null,z=-1,tt=null,lt=new Ve,bt=new Ve,kt=null,$=new Xt(0),ft=0,It=e.width,Gt=e.height,Mt=1,Ht=null,Le=null,Ut=new Ve(0,0,It,Gt),fe=new Ve(0,0,It,Gt),Ae=!1,nt=new tr,mt=new nh,ut=!1,Pt=!1,At=new we,oe=new V,Vt=new Ve,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Te(){return q===null?Mt:1}let k=i;function ii(E,O){return e.getContext(E,O)}let pe,De,dt,$e,Yt,Qt,R,T,H,rt,it,pt,vt,j,Q,_t,Lt,D,K,ot,ht,St,wt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),k===null){let O="webgl2";if(k=ii(O,E),k===null)throw ii(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(E){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),$t("WebGLRenderer: "+E.message),E}function Zt(){pe=new kM(k),pe.init(),ht=new bS(k,pe),De=new CM(k,pe,t,ht),dt=new yS(k,pe),De.reversedDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),L=k.createFramebuffer(),U=k.createFramebuffer(),G=k.createFramebuffer(),$e=new GM(k),Yt=new rS,Qt=new xS(k,pe,dt,Yt,De,ht,$e),R=new OM(C),T=new zy(k),St=new TM(k,T),H=new VM(k,T,$e,St),rt=new WM(k,H,T,St,$e),D=new HM(k,De,Qt),Q=new RM(Yt),it=new sS(C,R,pe,De,St,Q),pt=new wS(C,Yt),vt=new aS,j=new dS(pe),Lt=new wM(C,R,dt,rt,p,l),_t=new vS(C,rt,De),wt=new TS(k,$e,De,dt),K=new EM(k,pe,$e),ot=new zM(k,pe,$e),$e.programs=it.programs,C.capabilities=De,C.extensions=pe,C.properties=Yt,C.renderLists=vt,C.shadowMap=_t,C.state=dt,C.info=$e}g!==Yi&&(I=new XM(g,e.width,e.height,a,s,r));let at=new Gd(C,k);this.xr=at,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=pe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=pe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(E){E===void 0||E===Mt||(Mt=E,this.setSize(It,Gt,!1))},this.getSize=function(E){return E.set(It,Gt)},this.setSize=function(E,O,J=!0){if(at.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}It=E,Gt=O,e.width=Math.floor(E*Mt),e.height=Math.floor(O*Mt),J===!0&&(e.style.width=E+"px",e.style.height=O+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(It*Mt,Gt*Mt).floor()},this.setDrawingBufferSize=function(E,O,J){It=E,Gt=O,Mt=J,e.width=Math.floor(E*J),e.height=Math.floor(O*J),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(g===Yi){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(lt)},this.getViewport=function(E){return E.copy(Ut)},this.setViewport=function(E,O,J,W){E.isVector4?Ut.set(E.x,E.y,E.z,E.w):Ut.set(E,O,J,W),dt.viewport(lt.copy(Ut).multiplyScalar(Te()).round())},this.getScissor=function(E){return E.copy(fe)},this.setScissor=function(E,O,J,W){E.isVector4?fe.set(E.x,E.y,E.z,E.w):fe.set(E,O,J,W),dt.scissor(bt.copy(fe).multiplyScalar(Te()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(E){dt.setScissorTest(Ae=E)},this.setOpaqueSort=function(E){Ht=E},this.setTransparentSort=function(E){Le=E},this.getClearColor=function(E){return E.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,J=!0){let W=0;if(E){let X=!1;if(q!==null){let yt=q.texture.format;X=m.has(yt)}if(X){let yt=q.texture.type,Dt=_.has(yt),xt=Lt.getClearColor(),Rt=Lt.getClearAlpha(),Wt=xt.r,jt=xt.g,ve=xt.b;Dt?(y[0]=Wt,y[1]=jt,y[2]=ve,y[3]=Rt,k.clearBufferuiv(k.COLOR,0,y)):(M[0]=Wt,M[1]=jt,M[2]=ve,M[3]=Rt,k.clearBufferiv(k.COLOR,0,M))}else W|=k.COLOR_BUFFER_BIT}O&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),P=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),I!==null&&I.dispose(),Lt.dispose(),vt.dispose(),j.dispose(),Qt.dispose(),Yt.dispose(),R.dispose(),rt.dispose(),H.dispose(),St.dispose(),wt.dispose(),it.dispose(),at.dispose(),at.removeEventListener("sessionstart",Zd),at.removeEventListener("sessionend",Kd),ur.stop()};function ce(E){E.preventDefault(),xd("WebGLRenderer: Context Lost."),B=!0}function Ot(){xd("WebGLRenderer: Context Restored."),B=!1;let E=$e.autoReset,O=_t.enabled,J=_t.autoUpdate,W=_t.needsUpdate,X=_t.type;Zt(),$e.autoReset=E,_t.enabled=O,_t.autoUpdate=J,_t.needsUpdate=W,_t.type=X}function Tt(E){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function he(E){let O=E.target;O.removeEventListener("dispose",he),ni(O)}function ni(E){wn(E),Yt.remove(E)}function wn(E){let O=Yt.get(E).programs;O!==void 0&&(O.forEach(function(J){it.releaseProgram(J)}),(E.isShaderMaterial||E.isNodeMaterial)&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,J,W,X,yt){O===null&&(O=de);let Dt=X.isMesh&&X.matrixWorld.determinantAffine()<0,xt=Qg(E,O,J,W,X);dt.setMaterial(W,Dt);let Rt=J.index,Wt=1;if(W.wireframe===!0){if(Rt=H.getWireframeAttribute(J),Rt===void 0)return;Wt=2}let jt=J.drawRange,ve=J.attributes.position,Ft=jt.start*Wt,me=(jt.start+jt.count)*Wt;yt!==null&&(Ft=Math.max(Ft,yt.start*Wt),me=Math.min(me,(yt.start+yt.count)*Wt)),Rt!==null?(Ft=Math.max(Ft,0),me=Math.min(me,Rt.count)):ve!=null&&(Ft=Math.max(Ft,0),me=Math.min(me,ve.count));let Ze=me-Ft;if(Ze<0||Ze===1/0)return;St.setup(X,W,xt,J,Rt);let Oe,Ne=K;if(Rt!==null&&(Oe=T.get(Rt),Ne=ot,Ne.setIndex(Oe)),X.isMesh)W.wireframe===!0?(dt.setLineWidth(W.wireframeLinewidth*Te()),Ne.setMode(k.LINES)):Ne.setMode(k.TRIANGLES);else if(X.isLine){let wi=W.linewidth;wi===void 0&&(wi=1),dt.setLineWidth(wi*Te()),X.isLineSegments?Ne.setMode(k.LINES):X.isLineLoop?Ne.setMode(k.LINE_LOOP):Ne.setMode(k.LINE_STRIP)}else X.isPoints?Ne.setMode(k.POINTS):X.isSprite&&Ne.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Ne.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let wi=X._multiDrawStarts,Nt=X._multiDrawCounts,Di=X._multiDrawCount,Ce=Rt?T.get(Rt).bytesPerElement:1,fr=Yt.get(W).currentProgram.getUniforms();for(let Ti=0;Ti<Di;Ti++)fr.setValue(k,"_gl_DrawID",Ti),Ne.render(wi[Ti]/Ce,Nt[Ti])}else if(X.isInstancedMesh)Ne.renderInstances(Ft,Ze,X.count);else if(J.isInstancedBufferGeometry){let wi=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Nt=Math.min(J.instanceCount,wi);Ne.renderInstances(Ft,Ze,Nt)}else Ne.render(Ft,Ze)};function $d(E,O,J,W){P!==null&&E.isNodeMaterial&&P.setObject(W,E),ut===!0&&Q.setState(E,J,!1),E.transparent===!0&&E.side===ln&&E.forceSinglePass===!1?(E.side=Ai,E.needsUpdate=!0,fa(E,O,W),E.side=rr,E.needsUpdate=!0,fa(E,O,W),E.side=ln):fa(E,O,W)}this.compile=function(E,O,J=null){J===null&&(J=E),P!==null&&P.renderStart(E,O,J),S=j.get(J),S.init(O),b.push(S),J.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),E!==J&&E.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),Pt=this.localClippingEnabled,ut=Q.init(this.clippingPlanes,Pt),ut===!0&&Q.setGlobalState(this.clippingPlanes,O),P!==null&&_t.render(S.state.shadowsArray,J,O);let W=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let yt=X.material;if(yt)if(Array.isArray(yt))for(let Dt=0;Dt<yt.length;Dt++){let xt=yt[Dt];$d(xt,J,O,X),W.add(xt)}else $d(yt,J,O,X),W.add(yt)}),S=b.pop(),P!==null&&P.renderEnd(),W},this.compileAsync=function(E,O,J=null){let W=this.compile(E,O,J);return new Promise(X=>{function yt(){if(W.forEach(function(Dt){let Rt=Yt.get(Dt).currentProgram;(Rt===void 0||Rt.isReady())&&W.delete(Dt)}),W.size===0){X(E);return}setTimeout(yt,10)}pe.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Tu=null;function Kg(E){Tu&&Tu(E)}function Zd(){ur.stop()}function Kd(){ur.start()}let ur=new Sg;ur.setAnimationLoop(Kg),typeof self<"u"&&ur.setContext(self),this.setAnimationLoop=function(E){Tu=E,at.setAnimationLoop(E),E===null?ur.stop():ur.start()},at.addEventListener("sessionstart",Zd),at.addEventListener("sessionend",Kd),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;P!==null&&P.renderStart(E,O);let J=at.enabled===!0&&at.isPresenting===!0,W=I!==null&&(q===null||J)&&I.begin(C,q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(O),O=at.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,O,q),S=j.get(E,b.length),S.init(O),S.state.textureUnits=Qt.getTextureUnits(),b.push(S),At.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?mt.setFromArrayCamera(O):nt.setFromProjectionMatrix(At,bn,O.reversedDepth),Pt=this.localClippingEnabled,ut=Q.init(this.clippingPlanes,Pt),w=vt.get(E,v.length),w.init(),v.push(w),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Dt=C.xr.getDepthSensingMesh();Dt!==null&&Eu(Dt,O,-1/0,C.sortObjects)}Eu(E,O,0,C.sortObjects),w.finish(),P!==null&&P.updateLights(S.state.lightsArray),C.sortObjects===!0&&w.sort(Ht,Le),ge=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ge&&Lt.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),ut===!0&&Q.beginShadows();let X=S.state.shadowsArray;if(_t.render(X,E,O),ut===!0&&Q.endShadows(),(W&&I.hasRenderPass())===!1){let Dt=w.opaque,xt=w.transmissive;if(S.setupLights(),O.isArrayCamera){let Rt=O.cameras;if(xt.length>0)for(let Wt=0,jt=Rt.length;Wt<jt;Wt++){let ve=Rt[Wt];Qd(Dt,xt,E,ve)}ge&&Lt.render(E);for(let Wt=0,jt=Rt.length;Wt<jt;Wt++){let ve=Rt[Wt];jd(w,E,ve,ve.viewport)}}else xt.length>0&&Qd(Dt,xt,E,O),ge&&Lt.render(E),jd(w,E,O)}q!==null&&N===0&&(Qt.updateMultisampleRenderTarget(q),Qt.updateRenderTargetMipmap(q)),W&&I.end(C),E.isScene===!0&&E.onAfterRender(C,E,O),St.resetDefaultState(),z=-1,tt=null,b.pop(),b.length>0?(S=b[b.length-1],Qt.setTextureUnits(S.state.textureUnits),ut===!0&&Q.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,P!==null&&P.renderEnd()};function Eu(E,O,J,W){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Dt=O.isArrayCamera?mt:nt;if(!E.frustumCulled||E.intersectsFrustum(Dt)){W&&Vt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(At);let xt=rt.update(E),Rt=E.material;Rt.visible&&w.push(E,xt,Rt,J,Vt.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Dt=O.isArrayCamera?mt:nt;if(!E.frustumCulled||E.intersectsFrustum(Dt)){let xt=rt.update(E),Rt=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Vt.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Vt.copy(xt.boundingSphere.center)),Vt.applyMatrix4(E.matrixWorld).applyMatrix4(At)),Array.isArray(Rt)){let Wt=xt.groups;for(let jt=0,ve=Wt.length;jt<ve;jt++){let Ft=Wt[jt],me=Rt[Ft.materialIndex];me&&me.visible&&w.push(E,xt,me,J,Vt.z,Ft,O)}}else Rt.visible&&w.push(E,xt,Rt,J,Vt.z,null,O)}}}let yt=E.children;for(let Dt=0,xt=yt.length;Dt<xt;Dt++)Eu(yt[Dt],O,J,W)}function jd(E,O,J,W){let{opaque:X,transmissive:yt,transparent:Dt}=E;S.setupLightsView(J),ut===!0&&Q.setGlobalState(C.clippingPlanes,J),W&&dt.viewport(lt.copy(W)),X.length>0&&Rl(X,O,J),yt.length>0&&Rl(yt,O,J),Dt.length>0&&Rl(Dt,O,J),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Qd(E,O,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Ft=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new rn(1,1,{generateMipmaps:!0,type:Ft?zn:Yi,minFilter:Zr,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let yt=S.state.transmissionRenderTarget[W.id],Dt=W.viewport||lt;yt.setSize(Dt.z*C.transmissionResolutionScale,Dt.w*C.transmissionResolutionScale);let xt=C.getRenderTarget(),Rt=C.getActiveCubeFace(),Wt=C.getActiveMipmapLevel();C.setRenderTarget(yt),C.getClearColor($),ft=C.getClearAlpha(),ft<1&&C.setClearColor(16777215,.5),C.clear(),ge&&Lt.render(J);let jt=C.toneMapping;C.toneMapping=cs;let ve=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),ut===!0&&Q.setGlobalState(C.clippingPlanes,W),Rl(E,J,W),Qt.updateMultisampleRenderTarget(yt),Qt.updateRenderTargetMipmap(yt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let me=0,Ze=O.length;me<Ze;me++){let Oe=O[me],{object:Ne,geometry:wi,material:Nt,group:Di}=Oe;if(Nt.side===ln&&Ne.layers.test(W.layers)){let Ce=Nt.side;Nt.side=Ai,Nt.needsUpdate=!0,tp(Ne,J,W,wi,Nt,Di),Nt.side=Ce,Nt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Qt.updateMultisampleRenderTarget(yt),Qt.updateRenderTargetMipmap(yt))}C.setRenderTarget(xt,Rt,Wt),C.setClearColor($,ft),ve!==void 0&&(W.viewport=ve),C.toneMapping=jt}function Rl(E,O,J){let W=O.isScene===!0?O.overrideMaterial:null;for(let X=0,yt=E.length;X<yt;X++){let Dt=E[X],{object:xt,geometry:Rt,group:Wt}=Dt,jt=Dt.material;jt.allowOverride===!0&&W!==null&&(jt=W),xt.layers.test(J.layers)&&tp(xt,O,J,Rt,jt,Wt)}}function tp(E,O,J,W,X,yt){P!==null&&X.isNodeMaterial&&P.setObject(E,X),E.onBeforeRender(C,O,J,W,X,yt),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(C,O,J,W,E,yt),X.transparent===!0&&X.side===ln&&X.forceSinglePass===!1?(X.side=Ai,X.needsUpdate=!0,C.renderBufferDirect(J,O,W,X,E,yt),X.side=rr,X.needsUpdate=!0,C.renderBufferDirect(J,O,W,X,E,yt),X.side=ln):C.renderBufferDirect(J,O,W,X,E,yt),E.onAfterRender(C,O,J,W,X,yt)}function ep(E){let O=0;for(let J of E)J.texture!==null&&O++;return O}function fa(E,O,J){O.isScene!==!0&&(O=de);let W=Yt.get(E),X=S.state.lights,yt=S.state.shadowsArray,Dt=X.state.version,xt=it.getParameters(E,X.state,yt,O,J,S.state.lightProbeGridArray),Rt=it.getProgramCacheKey(xt),Wt=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let jt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=R.get(E.envMap||W.environment,jt),W.envMapRotation=W.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Wt===void 0&&(E.addEventListener("dispose",he),Wt=new Map,W.programs=Wt,W.programVariants=new Map);let ve=Wt.get(Rt);if(ve!==void 0){if(W.currentProgram===ve&&W.lightsStateVersion===Dt)return np(E,xt),ve}else xt.uniforms=it.getUniforms(E),P!==null&&E.isNodeMaterial&&P.build(E,J,xt),E.onBeforeCompile(xt,C),ve=it.acquireProgram(xt,Rt),Wt.set(Rt,ve),W.uniforms=xt.uniforms;let Ft=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ft.clippingPlanes=Q.uniform),np(E,xt),W.needsLights=ev(E),W.lightsStateVersion=Dt,W.needsLights&&(Ft.ambientLightColor.value=X.state.ambient,Ft.sunLights.value=X.state.sun,Ft.sunLightShadows.value=X.state.sunShadow,Ft.directionalLights.value=X.state.directional,Ft.directionalLightShadows.value=X.state.directionalShadow,Ft.spotLights.value=X.state.spot,Ft.spotLightShadows.value=X.state.spotShadow,Ft.rectAreaLights.value=X.state.rectArea,Ft.ltc_1.value=X.state.rectAreaLTC1,Ft.ltc_2.value=X.state.rectAreaLTC2,Ft.pointLights.value=X.state.point,Ft.pointLightShadows.value=X.state.pointShadow,Ft.hemisphereLights.value=X.state.hemi,Ft.sunShadowMatrix.value=X.state.sunShadowMatrix,Ft.sunShadowCascade.value=X.state.sunShadowCascade,Ft.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ft.spotLightMatrix.value=X.state.spotLightMatrix,Ft.spotLightMap.value=X.state.spotLightMap,Ft.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=ep(S.state.lightProbeGridArray),W.currentProgram=ve,W.uniformsList=null,ve}function jg(E,O,J,W,X){let yt=Yt.get(E),Dt=yt.currentProgram.id+","+W+","+X,xt=yt.programVariants.get(Dt);return xt===void 0?(xt=fa(E,O,J),yt.programVariants.set(Dt,xt)):(yt.currentProgram=xt,yt.uniformsList=null,yt.outputColorSpace=W,yt.toneMapping=X),xt}function ip(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=ia.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function np(E,O){let J=Yt.get(E);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function Qg(E,O,J,W,X){O.isScene!==!0&&(O=de),Qt.resetTextureUnits();let yt=O.fog,Dt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,xt=q===null?C.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:xe.workingColorSpace,Rt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Wt=R.get(W.envMap||Dt,Rt),jt=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ve=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ft=!!J.morphAttributes.position,me=!!J.morphAttributes.normal,Ze=!!J.morphAttributes.color,Oe=cs;W.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Oe=C.toneMapping);let Ne=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,wi=Ne!==void 0?Ne.length:0,Nt=Yt.get(W),Di=S.state.lights;if(ut===!0&&(Pt===!0||E!==tt)){let ze=E===tt&&W.id===z;Q.setState(W,E,ze)}let Ce=!1,fr=!1;W.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Di.state.version||X.isBatchedMesh&&Nt.batching===!1||!X.isBatchedMesh&&Nt.batching===!0||X.isBatchedMesh&&Nt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Nt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Nt.instancing===!1||!X.isInstancedMesh&&Nt.instancing===!0||X.isSkinnedMesh&&Nt.skinning===!1||!X.isSkinnedMesh&&Nt.skinning===!0||X.isInstancedMesh&&Nt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Nt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Nt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Nt.instancingMorph===!1&&X.morphTexture!==null||Nt.envMap!==Wt||W.fog===!0&&Nt.fog!==yt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Q.numPlanes||Nt.numIntersection!==Q.numIntersection)||Nt.vertexAlphas!==jt||Nt.vertexTangents!==ve||Nt.morphTargets!==Ft||Nt.morphNormals!==me||Nt.morphColors!==Ze||Nt.morphTargetsCount!==wi||Nt.numLightProbeGrids!==ep(S.state.lightProbeGridArray)?Ce=!0:(Nt.outputColorSpace!==xt||Nt.toneMapping!==Oe)&&(fr=!0):(Ce=!0,Nt.__version=W.version);let Ti=Nt.currentProgram;(Ce===!0||fr===!0)&&(Ti=fr===!0?jg(W,O,X,xt,Oe):fa(W,O,X),P&&W.isNodeMaterial&&P.onUpdateProgram(W,Ti,Nt));let Il=!1,Vs=!1,dr=!1,Se=Ti.getUniforms(),_i=Nt.uniforms;if(dt.useProgram(Ti.program)&&(Il=!0,Vs=!0,dr=!0),W.id!==z&&(z=W.id,Vs=!0),Il||tt!==E){dt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Se.setValue(k,"projectionMatrix",E.projectionMatrix),Se.setValue(k,"viewMatrix",E.matrixWorldInverse);let ui=Se.map.cameraPosition;ui!==void 0&&ui.setValue(k,oe.setFromMatrixPosition(E.matrixWorld)),De.logarithmicDepthBuffer&&Se.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Se.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),tt!==E&&(tt=E,Vs=!0,dr=!0)}if(Nt.needsLights&&(Di.state.sunShadowMap.length>0&&Se.setValue(k,"sunShadowMap",Di.state.sunShadowMap,Qt),Di.state.directionalShadowMap.length>0&&Se.setValue(k,"directionalShadowMap",Di.state.directionalShadowMap,Qt),Di.state.spotShadowMap.length>0&&Se.setValue(k,"spotShadowMap",Di.state.spotShadowMap,Qt),Di.state.pointShadowMap.length>0&&Se.setValue(k,"pointShadowMap",Di.state.pointShadowMap,Qt)),X.isSkinnedMesh){Se.setOptional(k,X,"bindMatrix"),Se.setOptional(k,X,"bindMatrixInverse");let ze=X.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Se.setValue(k,"boneTexture",ze.boneTexture,Qt))}X.isBatchedMesh&&(Se.setOptional(k,X,"batchingTexture"),Se.setValue(k,"batchingTexture",X._matricesTexture,Qt),Se.setOptional(k,X,"batchingIdTexture"),Se.setValue(k,"batchingIdTexture",X._indirectTexture,Qt),Se.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&Se.setValue(k,"batchingColorTexture",X._colorsTexture,Qt));let Tn=J.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&D.update(X,J,Ti),(Vs||Nt.receiveShadow!==X.receiveShadow)&&(Nt.receiveShadow=X.receiveShadow,Se.setValue(k,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(_i.envMapIntensity.value=O.environmentIntensity),_i.dfgLUT!==void 0&&(_i.dfgLUT.value=CS()),Vs){if(Se.setValue(k,"toneMappingExposure",C.toneMappingExposure),Nt.needsLights&&tv(_i,dr),yt&&W.fog===!0&&pt.refreshFogUniforms(_i,yt),pt.refreshMaterialUniforms(_i,W,Mt,Gt,S.state.transmissionRenderTarget[E.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let ze=A,ui=0;for(let qn of S.state.lightProbeGridArray)qn.texture!==null&&(ze.textures[ui]=qn.texture,ze.min[ui]=qn.boundingBox.min,ze.max[ui]=qn.boundingBox.max,ze.resolution[ui]=qn.resolution,ze.intensity[ui]=qn.intensity,ui++);for(let qn in ze)ze[qn].length=ui;_i.probesSH.value=ze.textures,_i.probesMin.value=ze.min,_i.probesMax.value=ze.max,_i.probesResolution.value=ze.resolution,_i.probesIntensity.value=ze.intensity}ia.upload(k,ip(Nt),_i,Qt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ia.upload(k,ip(Nt),_i,Qt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Se.setValue(k,"center",X.center),Se.setValue(k,"modelViewMatrix",X.modelViewMatrix),Se.setValue(k,"normalMatrix",X.normalMatrix),Se.setValue(k,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let ze=W.uniformsGroups;for(let ui=0,qn=ze.length;ui<qn;ui++){let rp=ze[ui];wt.update(rp,Ti),wt.bind(rp,Ti)}}return Ti}function tv(E,O){E.ambientLightColor.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function ev(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(E,O,J){let W=Yt.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Yt.get(E.texture).__webglTexture=O,Yt.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let J=Yt.get(E);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,J=0){q=E,F=O,N=J;let W=null,X=!1,yt=!1;if(E){let xt=Yt.get(E);if(xt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(k.FRAMEBUFFER,xt.__webglFramebuffer),lt.copy(E.viewport),bt.copy(E.scissor),kt=E.scissorTest,dt.viewport(lt),dt.scissor(bt),dt.setScissorTest(kt),z=-1;return}else if(xt.__webglFramebuffer===void 0)Qt.setupRenderTarget(E);else if(xt.__hasExternalTextures)Qt.rebindTextures(E,Yt.get(E.texture).__webglTexture,Yt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let jt=E.depthTexture;if(xt.__boundDepthTexture!==jt){if(jt!==null&&Yt.has(jt)&&(E.width!==jt.image.width||E.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(E)}}let Rt=E.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(yt=!0);let Wt=Yt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[O])?W=Wt[O][J]:W=Wt[O],X=!0):E.samples>0&&Qt.useMultisampledRTT(E)===!1?W=Yt.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?W=Wt[J]:W=Wt,lt.copy(E.viewport),bt.copy(E.scissor),kt=E.scissorTest}else lt.copy(Ut).multiplyScalar(Mt).round(),bt.copy(fe).multiplyScalar(Mt).round(),kt=Ae;if(J!==0&&(W=L),dt.bindFramebuffer(k.FRAMEBUFFER,W)&&dt.drawBuffers(E,W),dt.viewport(lt),dt.scissor(bt),dt.setScissorTest(kt),X){let xt=Yt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,xt.__webglTexture,J)}else if(yt){let xt=O;for(let Rt=0;Rt<E.textures.length;Rt++){let Wt=Yt.get(E.textures[Rt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Rt,Wt.__webglTexture,J,xt)}}else if(E!==null&&J!==0){let xt=Yt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,xt.__webglTexture,J)}z=-1};function sp(E){let O=Yt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=De.textureFormatReadable(E.format),O.__typeReadable=De.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,J,W,X,yt,Dt,xt=0){if(!(E&&E.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(Rt=Rt[Dt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Wt=dt.getBoundFramebuffer(k.READ_FRAMEBUFFER);dt.bindFramebuffer(k.READ_FRAMEBUFFER,Rt);try{let jt=E.textures[xt],ve=jt.format,Ft=jt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+xt);let me=sp(jt);if(me.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-W&&J>=0&&J<=E.height-X&&k.readPixels(O,J,W,X,ht.convert(ve),ht.convert(Ft),yt)}finally{dt.bindFramebuffer(k.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(E,O,J,W,X,yt,Dt,xt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(Rt=Rt[Dt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(O>=0&&O<=E.width-W&&J>=0&&J<=E.height-X){let Wt=dt.getBoundFramebuffer(k.READ_FRAMEBUFFER);dt.bindFramebuffer(k.READ_FRAMEBUFFER,Rt);let jt=E.textures[xt],ve=jt.format,Ft=jt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+xt);let me=sp(jt);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ze),k.bufferData(k.PIXEL_PACK_BUFFER,yt.byteLength,k.STREAM_READ),k.readPixels(O,J,W,X,ht.convert(ve),ht.convert(Ft),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(k.READ_FRAMEBUFFER,Wt);let Oe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Y_(k,Oe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ze),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,yt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ze),k.deleteSync(Oe),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,J=0){let W=Math.pow(2,-J),X=Math.floor(E.image.width*W),yt=Math.floor(E.image.height*W),Dt=O!==null?O.x:0,xt=O!==null?O.y:0;Qt.setTexture2D(E,0),dt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,Dt,xt,X,yt),dt.unbindTexture()},this.copyTextureToTexture=function(E,O,J=null,W=null,X=0,yt=0){let Dt,xt,Rt,Wt,jt,ve,Ft,me,Ze,Oe=E.isCompressedTexture?E.mipmaps[yt]:E.image;if(J!==null)Dt=J.max.x-J.min.x,xt=J.max.y-J.min.y,Rt=J.isBox3?J.max.z-J.min.z:1,Wt=J.min.x,jt=J.min.y,ve=J.isBox3?J.min.z:0;else{let Se=Math.pow(2,-X);Dt=Math.floor(E.width*Se),xt=Math.floor(E.height*Se),E.isDataArrayTexture?Rt=Oe.depth:E.isData3DTexture?Rt=Math.floor(Oe.depth*Se):Rt=1,Wt=0,jt=0,ve=0}W!==null?(Ft=W.x,me=W.y,Ze=W.z):(Ft=0,me=0,Ze=0);let Ne=ht.convert(O.format),wi=ht.convert(O.type),Nt;O.isData3DTexture?(Qt.setTexture3D(O,0),Nt=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Qt.setTexture2DArray(O,0),Nt=k.TEXTURE_2D_ARRAY):(Qt.setTexture2D(O,0),Nt=k.TEXTURE_2D),dt.activeTexture(k.TEXTURE0),dt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),dt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),dt.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let Di=dt.getParameter(k.UNPACK_ROW_LENGTH),Ce=dt.getParameter(k.UNPACK_IMAGE_HEIGHT),fr=dt.getParameter(k.UNPACK_SKIP_PIXELS),Ti=dt.getParameter(k.UNPACK_SKIP_ROWS),Il=dt.getParameter(k.UNPACK_SKIP_IMAGES);dt.pixelStorei(k.UNPACK_ROW_LENGTH,Oe.width),dt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Oe.height),dt.pixelStorei(k.UNPACK_SKIP_PIXELS,Wt),dt.pixelStorei(k.UNPACK_SKIP_ROWS,jt),dt.pixelStorei(k.UNPACK_SKIP_IMAGES,ve);let Vs=E.isDataArrayTexture||E.isData3DTexture,dr=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let Se=Yt.get(E),_i=Yt.get(O),Tn=Yt.get(Se.__renderTarget),ze=Yt.get(_i.__renderTarget);dt.bindFramebuffer(k.READ_FRAMEBUFFER,Tn.__webglFramebuffer),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let ui=0;ui<Rt;ui++)Vs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Yt.get(E).__webglTexture,X,ve+ui),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Yt.get(O).__webglTexture,yt,Ze+ui)),k.blitFramebuffer(Wt,jt,Wt+Dt,jt+xt,Ft,me,Ft+Dt,me+xt,k.DEPTH_BUFFER_BIT,k.NEAREST);dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Yt.has(E)){let Se=Yt.get(E),_i=Yt.get(O);dt.bindFramebuffer(k.READ_FRAMEBUFFER,U),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,G);for(let Tn=0;Tn<Rt;Tn++)Vs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Se.__webglTexture,X,ve+Tn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Se.__webglTexture,X),dr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_i.__webglTexture,yt,Ze+Tn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_i.__webglTexture,yt),X!==0?k.blitFramebuffer(Wt,jt,Wt+Dt,jt+xt,Ft,me,Ft+Dt,me+xt,k.COLOR_BUFFER_BIT,k.NEAREST):dr?k.copyTexSubImage3D(Nt,yt,Ft,me,Ze+Tn,Wt,jt,Dt,xt):k.copyTexSubImage2D(Nt,yt,Ft,me,Wt,jt,Dt,xt);dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else dr?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Nt,yt,Ft,me,Ze,Dt,xt,Rt,Ne,wi,Oe.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Nt,yt,Ft,me,Ze,Oe.width,Oe.height,Rt,Ne,Oe.data):k.texSubImage3D(Nt,yt,Ft,me,Ze,Dt,xt,Rt,Ne,wi,Oe):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,yt,Ft,me,Dt,xt,Ne,wi,Oe.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,yt,Ft,me,Oe.width,Oe.height,Ne,Oe.data):k.texSubImage2D(k.TEXTURE_2D,yt,Ft,me,Dt,xt,Ne,wi,Oe);dt.pixelStorei(k.UNPACK_ROW_LENGTH,Di),dt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ce),dt.pixelStorei(k.UNPACK_SKIP_PIXELS,fr),dt.pixelStorei(k.UNPACK_SKIP_ROWS,Ti),dt.pixelStorei(k.UNPACK_SKIP_IMAGES,Il),yt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(Nt),dt.unbindTexture()},this.initRenderTarget=function(E){Yt.get(E).__webglFramebuffer===void 0&&Qt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Qt.setTextureCube(E,0):E.isData3DTexture?Qt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Qt.setTexture2DArray(E,0):Qt.setTexture2D(E,0),dt.unbindTexture()},this.resetState=function(){F=0,N=0,q=null,dt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Xd={lista:{topp:"#3c86c0",midt:"#a9d0d8",hor:"#ffe3b0",sol:"#fff3cf",solPos:[.5,.13,-.8],taake:"#f1d9ad",lys:"#ffe9c2",lysPos:[10,17,13],lysK:2.5,him:"#cfe4f2",jord:"#8a7a4c",himK:1.7,mark:["#8fa845","#a6b354","#c7b765","#7c983f"],vei:["#c39a68","#b68c5b"],skrent:["#96613c","#734730","#4d3024"],aas:["#8fb0a4","#b5c7b5"],hav:"#4b93ab"},heia:{topp:"#5a6a9e",midt:"#c49aa6",hor:"#ffc58c",sol:"#ffe2ae",solPos:[-.5,.16,-.8],taake:"#e2ad8c",lys:"#ffd3a0",lysPos:[-9,15,14],lysK:2.5,him:"#c9c4ec",jord:"#6d4a3f",himK:1.6,mark:["#8f5566","#a9653c","#7d7b41","#97604e"],vei:["#b48e6a","#a5805e"],skrent:["#6a4f4a","#50393a","#36272c"],aas:["#7d6a8e","#ab8898"]},vidda:{topp:"#101f4a",midt:"#3f60a2",hor:"#f3b0a8",sol:"#ffd9c9",solPos:[.6,.03,-.8],taake:"#93a6d0",lys:"#ffd9d0",lysPos:[12,12,12],lysK:1.9,him:"#a9c0ff",jord:"#5a6ea6",himK:1.9,mark:["#e6edfb","#d3dff5","#f3f6fd","#c5d4f0"],vei:["#a8cdea","#96c0e4"],skrent:["#6d82ad","#4c5e8a","#303e64"],aas:["#7488bd","#8f9fcb"],nord:1,sno:1},maanen:{topp:"#020308",midt:"#05060f",hor:"#141626",sol:"#ffffff",solPos:[-.7,.5,-.6],taake:"#1a1b29",lys:"#ffffff",lysPos:[-13,12,12],lysK:4.3,him:"#7c88bd",jord:"#4a4a5c",himK:1.25,mark:["#aeabb3","#9895a0","#c3bfc3","#8a8794"],vei:["#8b88a0","#7e7b94"],skrent:["#66646f","#4b4a55","#32313c"],aas:["#4a4a58","#34343f"],stjerner:1,jordklode:1},saturn:{topp:"#2b2140",midt:"#8a6470",hor:"#ffe6b0",sol:"#fff6dc",solPos:[-.55,.3,-.8],taake:"#ecca90",lys:"#fff0cc",lysPos:[-9,15,14],lysK:2.3,him:"#ffe9c4",jord:"#a8744a",himK:1.8,mark:["#dcb478","#cb9454","#e6c890","#b67a45"],vei:["#fff8e4","#fbeccb"],skrent:["#d29b62","#b0713f","#7d4a2f"],aas:["#d3a26c","#e4bf8a"],ringer:1,fnugg:{f:"#fff6dd",s:.16,vind:1}},sola:{topp:"#1c0206",midt:"#7d1206",hor:"#ff8a1f",sol:"#000000",solPos:[0,-1,0],taake:"#f06a16",lys:"#fff3c4",lysPos:[8,16,13],lysK:1.7,him:"#ffb060",jord:"#ff6a12",himK:2.5,mark:["#ff9a1c","#f2700f","#ffc02e","#d94c0a"],vei:["#ffd84f","#ffcb3a"],skrent:["#f0610c","#b8300a","#6d1208"],aas:["#c9340a","#8f1c08"],hinder:["#5e1a12","#742216"],stjerner:1,flammer:1,fnugg:{f:"#ffe27a",s:.2,vx:1,vy:3.4}}};Xd.vidda.fnugg={f:"#ffffff",s:.13,vx:-2.6,vy:-1.9};Xd.heia.hinder=["#6b4a35","#7d5840"];var nE=new we,Si=new Mi,ra=new Xt,lr=n=>n.index?n.toNonIndexed():n,st={boks:lr(new er(1,1,1)),kjegle:lr(new el(.5,1,7)),ror:lr(new An(.5,.5,1,8)),kon:lr(new An(.34,.5,1,8)),stein:lr(new Xr(.5,0)),kule:lr(new Xr(.5,1))},ti=class{constructor(){this.p=[],this.f=[]}tri(t,e,i,s){this.p.push(...t,...e,...i);for(let r=0;r<3;r++)this.f.push(s.r,s.g,s.b)}form(t,e,i,s,r,o,a,l,c=0,h=0,d=0){return Si.position.set(e,i,s),Si.scale.set(r,o,a),Si.rotation.set(d,h,c),Si.updateMatrix(),this.geo(t,Si.matrix,l),this}geo(t,e,i){let s=lr(t).attributes.position,r=new V;ra.set(i);for(let o=0;o<s.count;o++)r.fromBufferAttribute(s,o).applyMatrix4(e),this.p.push(r.x,r.y,r.z),this.f.push(ra.r,ra.g,ra.b);return this}ferdig(){let t=new yi;return t.setAttribute("position",new Bi(new Float32Array(this.p),3)),t.setAttribute("color",new Bi(new Float32Array(this.f),3)),t.computeVertexNormals(),t}},Hn=new Ns({vertexColors:!0,flatShading:!0}),qd=new Mn({vertexColors:!0}),RS=new Ns({color:"#bfe6f2",transparent:!0,opacity:.28,depthWrite:!1,side:ln}),Hd=(n,t)=>Math.sin(n*.21+t*.33)*.5+Math.sin(n*.09-t*.17+2)*.7+Math.sin(n*.47+t*.71+4)*.22;function IS(){let n=new sn,t=new sn,e={};n.add(t);let i="#13a89a",s="#fff1d2",r="#1d2730",o="#c8d0d4",a=(b,I,C=.045)=>{let B=new cl(b,{depth:I,bevelEnabled:C>0,bevelSize:C,bevelThickness:C,bevelSegments:1,curveSegments:7});return B.translate(0,0,-I/2),B},l=new ti,c=new we,h=new Wr,d=.56;h.moveTo(-1.76,-.12),h.lineTo(-1.76,.36),h.lineTo(.74,.36),h.quadraticCurveTo(1.5,.33,1.72,.16),h.lineTo(1.76,-.14),h.lineTo(As+d*.93,-.2),h.absarc(As,cc+.06,d,.75,Math.PI-.75,!1),h.lineTo(-As+d*.73,-.24),h.absarc(-As,cc+.06,d,.75,Math.PI-.75,!1),h.lineTo(-1.76,-.12),l.geo(a(h,1.36),c,i),l.form(st.boks,0,-.2,0,3.2,.14,1,r);for(let b of[-.735,.735])l.form(st.boks,-.1,.16,b,3.1,.07,.03,s);l.form(st.boks,1.83,-.12,0,.12,.16,1.5,o).form(st.boks,-1.83,-.12,0,.12,.14,1.5,o),l.form(st.boks,-1.2,.4,0,1,.04,1.2,"#0c6d65").form(st.boks,-1.2,.5,.69,1.12,.2,.07,i).form(st.boks,-1.2,.5,-.69,1.12,.2,.07,i).form(st.boks,-1.76,.5,0,.07,.2,1.4,i),l.form(st.boks,-1.33,.6,-.18,.5,.36,.62,"#b7824c").form(st.boks,-1.33,.6,-.18,.53,.06,.65,"#8a5c31").form(st.boks,-1,.52,.34,.22,.2,.34,"#d9a066");let u=new Wr;u.moveTo(-.62,.34),u.lineTo(-.58,1.25),u.lineTo(.3,1.25),u.lineTo(.8,.34),u.closePath();let f=new Hr;f.moveTo(-.5,.46),f.lineTo(.62,.46),f.lineTo(.24,1.18),f.lineTo(-.48,1.18),f.closePath(),u.holes.push(f);for(let b of[-.64,.64]){let I=a(u,.06,0);I.translate(0,0,b),l.geo(I,c,i)}l.form(st.boks,-.13,1.3,0,1.06,.1,1.4,s).form(st.boks,-.6,.55,0,.06,.4,1.26,i).form(st.boks,.05,.4,0,1.2,.08,1.2,r),l.form(st.boks,-.4,.58,0,.12,.44,.5,"#5b3a2a").form(st.ror,.42,.62,.05,.34,.03,.34,r,1.1);let p=new be(l.ferdig(),Hn);p.castShadow=!0,t.add(p);let g=new ti;for(let b of[-.5,.5])g.form(st.kule,1.7,.12,b,.16,.24,.24,"#fff6c9").form(st.boks,-1.8,.2,b*1.2,.05,.14,.14,"#ff3b30");t.add(new be(g.ferdig(),qd));let m=new be(new Ds(1,1.2),RS);m.position.set(.56,.8,0),m.rotation.set(0,Math.PI/2,0),m.rotateX(-.55),t.add(m);let _=new ti;_.form(st.boks,0,0,0,.3,.36,.42,"#c8372d").form(st.boks,.2,.02,.2,.36,.1,.1,"#c8372d",-.1).form(st.boks,.2,.02,-.2,.36,.1,.1,"#c8372d",-.1);let y=new be(_.ferdig(),Hn);y.position.set(-.16,.58,.16),t.add(y);let M=new ti;M.form(st.kule,0,0,0,.27,.28,.27,"#f1b98e").form(st.boks,.14,-.01,0,.05,.05,.05,"#e39f73").form(st.kule,0,.08,0,.3,.22,.3,"#27408b").form(st.boks,0,.045,0,.31,.06,.31,"#fff").form(st.kule,-.02,.2,0,.1,.1,.1,"#fff").form(st.boks,.13,.02,.07,.02,.04,.03,r).form(st.boks,.13,.02,-.07,.02,.04,.03,r);let A=e.hode=new be(M.ferdig(),Hn);A.position.set(-.13,.9,.16),t.add(A);let w=(b,I)=>{let C=new ti;I(C);let B=new be(C.ferdig(),Hn);B.castShadow=!0,t.add(B),e[b]=B};w("motor1",b=>b.form(st.boks,1.12,.4,0,.5,.14,.5,r).form(st.boks,1.36,.42,0,.05,.12,.42,o)),w("motor2",b=>b.form(st.ror,-.72,.85,.6,.09,1,.09,o).form(st.ror,-.72,.85,-.6,.09,1,.09,o).form(st.ror,-.74,1.38,.6,.11,.12,.11,r,.5).form(st.ror,-.74,1.38,-.6,.11,.12,.11,r,.5)),w("tank1",b=>b.form(st.boks,-.86,.66,.4,.2,.42,.34,"#d3222f").form(st.boks,-.86,.9,.4,.08,.06,.2,r)),w("tank2",b=>b.form(st.boks,-.86,.66,-.42,.2,.42,.34,"#d3222f").form(st.boks,-.86,.9,-.42,.08,.06,.2,r)),w("balanse1",b=>b.form(st.boks,-1.78,.86,0,.36,.05,1.5,s,.14).form(st.boks,-1.74,.7,.5,.06,.34,.05,r).form(st.boks,-1.74,.7,-.5,.06,.34,.05,r)),w("balanse2",b=>{b.form(st.boks,.3,1.4,0,.1,.1,1.2,r);for(let I of[-.42,-.14,.14,.42])b.form(st.kule,.36,1.46,I,.13,.2,.2,"#ffe58a")}),w("demping1",b=>{for(let I of[-As,As])for(let C of[-.5,.5])b.form(st.ror,I,-.12,C,.15,.42,.15,"#ffcf1a")});let S=(b,I)=>{let C=new ti,B=I?12:0,P=tn*2,L=new An(tn,tn,1,18);L.rotateX(Math.PI/2),C.form(L,0,0,0,1,1,b,"#20242a");for(let F=0;F<B;F++){let N=F/B*Math.PI*2;C.form(st.boks,Math.cos(N)*tn*.98,Math.sin(N)*tn*.98,0,.09,.11,b*1.04,"#2d3238",N)}let U=new An(tn*.6,tn*.6,1,12);U.rotateX(Math.PI/2),C.form(U,0,0,0,1,1,b+.03,"#fff1d2");let G=new An(.1,.1,1,8);G.rotateX(Math.PI/2),C.form(G,0,0,0,1,1,b+.08,"#d3222f");for(let F=0;F<5;F++){let N=F/5*Math.PI*2;C.form(st.boks,Math.cos(N)*.18,Math.sin(N)*.18,0,.05,.09,b+.05,"#20242a",N)}return C.ferdig()},v=[S(.27,0),S(.33,1),S(.42,1)];e.hjul=[];for(let b=0;b<2;b++){let I=new sn;for(let C of[-.72,.72]){let B=new be(v[0],Hn);B.position.z=C,B.castShadow=!0,I.add(B)}n.add(I),e.hjul.push(I)}return n.utstyr=b=>{e.motor1.visible=b.motor>=3,e.motor2.visible=b.motor>=7,e.tank1.visible=b.tank>=3,e.tank2.visible=b.tank>=7,e.balanse1.visible=b.balanse>=3,e.balanse2.visible=b.balanse>=7,e.demping1.visible=b.demping>=3;let I=b.dekk>=7?2:b.dekk>=3?1:0;for(let C of e.hjul)for(let B of C.children)B.geometry=v[I]},n.sett=([b,I,C],B=0)=>{t.position.set(b[0],b[1],0),t.rotation.z=b[2],[I,C].forEach((P,L)=>{e.hjul[L].position.set(P[0],P[1],0),e.hjul[L].rotation.z=P[2]}),A.rotation.z=B,A.position.x=-.13-B*.12},n}function Wd(n){let t=new ti;if(n===5){let e=new Zo(.3,.13,6,16);t.form(e,0,0,0,1,1,.6,"#dfe6ea")}else{let e=n===10?.36:.46,i=new An(e,e,.1,18);i.rotateX(Math.PI/2),t.form(i,0,0,0,1,1,1,n===10?"#f0b429":"#ffd84a");let s=new An(e*.68,e*.68,.14,18);s.rotateX(Math.PI/2),t.form(s,0,0,0,1,1,1,n===10?"#d8961a":"#f5b31e"),t.form(st.boks,0,0,0,e*.22,e*.8,.2,"#fff3b8")}return t.ferdig()}function PS(){let n=new ti;return n.form(st.boks,0,0,0,.72,.86,.36,"#d3222f").form(st.boks,0,0,0,.5,.1,.4,"#fff1d2",.7).form(st.boks,0,0,0,.5,.1,.4,"#fff1d2",-.7).form(st.boks,-.08,.54,0,.4,.09,.12,"#8f1420").form(st.boks,.27,.52,0,.14,.2,.14,"#20242a"),n.ferdig()}var Mu=class{constructor(t){this.r=new yu({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=Yr,this.pr=Math.min(devicePixelRatio||1,2),this.r.setPixelRatio(this.pr),this.k=new ki(36,1,1,900),this.k.position.set(0,6,16),this.se=new V,this.bil=IS(),this.myntG={5:Wd(5),10:Wd(10),20:Wd(20)},this.kanneG=PS(),this.skilt=new Map,this.rolig=matchMedia("(prefers-reduced-motion:reduce)").matches;let e=new ti;for(let i=0;i<3;i++){let s=i/3*Math.PI*2;e.form(st.boks,Math.cos(s)*2.6,Math.sin(s)*2.6,0,5.2,.34,.1,"#ffffff",s)}e.form(st.kule,0,0,.1,.7,.7,.7,"#e8ecee"),this.rotorG=e.ferdig(),this.rist=0,this.fase=0,this.ms=16,this.nMs=0}stor(t,e){this.w=t,this.h=e,this.r.setSize(t,e,!1),this.k.aspect=t/e,this.k.updateProjectionMatrix()}verden(t,e,i){this.tur=t,this.T=t.T,this.P=Xd[t.b.id];let s=this.P,r=new Wa;this.sc?.traverse(h=>{h.userData.egen&&h.geometry.dispose()}),this.sc=r,this.chunk=new Map,this.rekord=i,r.fog=new Ha(s.taake,60,190),this.himmel=new be(new $o(500,24,16),new Sn({side:Ai,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{a:{value:new Xt(s.topp)},b:{value:new Xt(s.midt)},c:{value:new Xt(s.hor)},d:{value:new Xt(s.sol)},s:{value:new V(...s.solPos).normalize()},n:{value:s.nord||0},t:{value:0}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 a,b,c,d,s;uniform float n,t;void main(){vec3 q=normalize(v);float y=max(q.y+.02,0.);vec3 k=mix(c,b,smoothstep(0.,.2,y));k=mix(k,a,smoothstep(.14,.62,y));float o=dot(q,s);k+=d*(smoothstep(.9988,.9993,o)*.9+pow(max(o,0.),26.)*.2*(1.-n*.6));
    if(n>.5){float f=q.x*5.+sin(q.x*7.+t*.12)*.6,h=.27+.05*sin(f*1.3+t*.1)+.03*sin(f*3.1);float e=smoothstep(0.,.02,y-h)*exp(-(y-h)*9.)*(.55+.45*sin(q.x*46.+sin(t*.4+q.x*9.)*2.));k+=vec3(.2,.95,.62)*e*.5+vec3(.45,.2,.8)*e*smoothstep(.05,.2,y-h)*.7;}
    gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`})),this.himmel.renderOrder=-10,this.himmel.frustumCulled=!1,r.add(this.himmel),r.add(new fl(s.him,s.jord,s.himK));let o=this.sol=new ml(s.lys,s.lysK);o.castShadow=this.skygge!==!1,o.shadow.mapSize.set(1024,1024);let a=o.shadow.camera;a.left=-19,a.right=27,a.top=19,a.bottom=-19,a.near=1,a.far=70,o.shadow.bias=-.0015,r.add(o,o.target),this.bak=new sn,r.add(this.bak);let l=440;if(s.aas.forEach((h,d)=>{let u=-((s.hav?235:150)+d*(s.hav?60:95)),f=new ti,p=new Xt(h),g=new Xt(h).multiplyScalar(.9),m=y=>(d?21:10)*(.5+.5*Math.abs(Math.sin(y*Math.PI*2/l*3+d))*.9+.28*Math.sin(y*Math.PI*2/l*7+d*2)+.13*Math.sin(y*Math.PI*2/l*19)+(t.b.id==="lista"?-.28:0));for(let y=-l*1.5;y<l*1.5;y+=10){let M=m(y),A=m(y+10);f.tri([y,-60,u],[y+10,-60,u],[y+10,A,u],p),f.tri([y,-60,u],[y+10,A,u],[y,M,u],(y/10|0)%2?p:g)}let _=new be(f.ferdig(),new Mn({vertexColors:!0,fog:!1}));_.userData={egen:1,per:l},_.frustumCulled=!1,this.bak.add(_)}),s.hav){let h=new be(new Ds(1400,150),new Mn({color:s.hav,fog:!1}));h.rotation.x=-Math.PI/2,h.position.set(0,3.4,-161),h.userData.hav=1,this.bak.add(h)}if(s.stjerner){let d=new Float32Array(2100),u=Mo(5);for(let p=0;p<700;p++){let g=u()*6.28,m=u()*.95+.02,_=Math.sqrt(1-m*m);d.set([Math.cos(g)*_*480,m*480,Math.sin(g)*_*480],p*3)}let f=new yi;if(f.setAttribute("position",new Bi(d,3)),this.himmel.add(new Xo(f,new Gr({color:"#fff",size:2,sizeAttenuation:!1,fog:!1,depthWrite:!1}))),s.jordklode){let p=new ti,g=new Xr(26,3),m=lr(g).attributes.position;for(let y=0;y<m.count;y+=3){let M=m.getX(y),A=m.getY(y),w=m.getZ(y),S=Math.sin(M*.16+1)+Math.sin(A*.21+M*.07)+Math.sin(w*.18+A*.1),v=new Xt(Math.abs(A)>22?"#f4f8ff":S>.75?"#4f9a5b":S<-1.5?"#eaf2ff":"#2f6fc4");p.tri(...[0,1,2].map(b=>[m.getX(y+b),m.getY(y+b),m.getZ(y+b)]),v)}let _=new be(p.ferdig(),new Ns({vertexColors:!0,flatShading:!0,fog:!1}));_.position.set(205,46,-400),this.himmel.add(_),this.jorda=_}else this.jorda=null}else this.jorda=null;if(s.ringer&&this.lagRinger(),s.flammer&&this.lagBuer(),s.fnugg){let h=s.fnugg.vind?260:420,d=new Float32Array(h*3),u=Mo(9);for(let p=0;p<h;p++)d.set([u()*70,u()*34,u()*40-28],p*3);let f=new yi;f.setAttribute("position",new Bi(d,3)),this.sno=new Xo(f,new Gr({color:s.fnugg.f,size:s.fnugg.s,transparent:!0,opacity:.85})),this.sno.frustumCulled=!1,r.add(this.sno)}else this.sno=null;r.add(this.bil),this.bil.utstyr(e),this.mynt={};for(let h of[5,10,20]){let d=new qo(this.myntG[h],Hn,60);d.instanceMatrix.setUsage(vd),d.frustumCulled=!1,r.add(d),this.mynt[h]=d}this.kanner=[0,1,2].map(()=>{let h=new be(this.kanneG,Hn);return h.castShadow=!0,r.add(h),h}),this.stov=new qo(st.stein,new Ns({flatShading:!0}),150),this.stov.frustumCulled=!1,r.add(this.stov),this.st=Array.from({length:150},()=>({l:0})),this.ns=0;for(let h=0;h<150;h++)this.stov.setColorAt(h,ra.set("#fff"));let c=t.c.getPosition().x;for(let h=Math.floor((c-60)/Qe);h<=Math.floor((c+120)/Qe);h++)this.lagChunk(h);this.yb=this.T.h(c),this.ny=!0}lagRinger(){let t=new ti,e=72,i=[[205,232,"#a88a64"],[236,262,"#f3deb2"],[264,292,"#d8b27c"],[292,300,"#8d6d4c"],[306,336,"#f8ebcb"],[338,352,"#c9a678"]];for(let[a,l,c]of i){let h=new Xt(c);for(let d=0;d<e;d++){let u=d/e*Math.PI*2,f=(d+1)/e*Math.PI*2,p=(g,m)=>[Math.cos(m)*g,Math.sin(m)*g,0];t.tri(p(a,u),p(l,u),p(l,f),h),t.tri(p(a,u),p(l,f),p(a,f),h)}}let s=new be(t.ferdig(),new Mn({vertexColors:!0,fog:!1,depthTest:!1,depthWrite:!1,side:ln}));s.renderOrder=-9,s.frustumCulled=!1,s.position.set(60,-14,-430),s.rotation.set(-1.17,.12,.13),this.himmel.add(s);let r=new ti;r.form(st.kule,-70,118,-420,24,24,24,"#f6e6c6").form(st.kule,150,46,-425,12,12,12,"#d8c4a4");let o=new be(r.ferdig(),new Ns({vertexColors:!0,flatShading:!0,fog:!1}));this.himmel.add(o)}lagBuer(){let t=new ti,e=new we;for(let[r,o,a,l,c,h]of[[-150,18,-400,46,5,"#ff7a12"],[-150,18,-399,30,3,"#ffc53a"],[120,22,-420,78,7,"#f2560c"],[122,22,-418,58,4,"#ffa61e"],[300,16,-400,34,4,"#ff7a12"]]){let d=new Zo(l,c,5,22,Math.PI);e.makeTranslation(r,o,a),t.geo(d,e,h)}let i=new be(t.ferdig(),new Mn({vertexColors:!0,fog:!1}));i.frustumCulled=!1,this.himmel.add(i);let s=new be(new $o(3.4,12,8),new Mn({color:"#7db8ff",fog:!1}));s.position.set(40,118,-430),this.himmel.add(s)}flate(t,e,i){let s=this.T,r=Math.abs(e),o=Math.min(1,Math.max(0,(r-2)/26)),a=o*o*(3-2*o),l=s.h(t),c=l+(i-l)*a;return c+=Hd(t,e)*Math.min(1,Math.max(0,(r-2.6)/9))*({heia:1.7,saturn:1.9,sola:.8}[this.tur.b.id]||1.2),c+Math.max(0,r-8)*.02}jevn(t){let e=0;for(let i=-4;i<=4;i++)e+=this.T.h(t+i*5);return e/9}lagChunk(t){let e=this.P,i=this.T,s=t*Qe,r=new ti,o=Mo(t*7177+this.tur.b.seed*31),a=new sn;i.lag(s+Qe+40);let l=e.mark.map(S=>new Xt(S)),c=e.vei.map(S=>new Xt(S)),h=e.skrent.map(S=>new Xt(S)),d=new Xt,u=new Map,f=S=>{let v=u.get(S);return v===void 0&&u.set(S,v=this.jevn(S)),v},p=(S,v)=>this.flate(S,v,f(S)),g=(e.hinder||e.skrent).map(S=>new Xt(S)),m=S=>{let v=Math.floor(S/2)*2,b=(S-v)/2;return b?p(v,-3)*(1-b)+p(v+2,-3)*b:p(v,-3)},_=[[5.2,-26],[4.5,-9],[4.05,-3.2],[3.6,-.75],[3.35,0],[1.8,0],[-1.8,0],[-3,1]],y=[h[2],h[2],h[1],h[0],l[0],0,l[1]],M=(S,v)=>v[1]===1?m(S):i.h(S)+v[1]+(v[1]<-1?Hd(S*3,v[0])*.5:0);for(let S=0;S<Qe/Ui;S++){let v=s+S*Ui,b=v+Ui,I=i.hinder(v+Ui/2);for(let C=0;C<_.length-1;C++){let B=_[C],P=_[C+1],L=[v,M(v,B),B[0]],U=[b,M(b,B),B[0]],G=[b,M(b,P),P[0]],F=[v,M(v,P),P[0]],N=I&&C>=4&&C<=6?g[S>>1&1]:y[C]||c[Math.floor(v/1.5)+(C&1)&1],q=.94+o()*.1;r.tri(L,U,G,d.copy(N).multiplyScalar(q)),r.tri(L,G,F,d.copy(N).multiplyScalar(q*.985))}}let A=[-3,-5,-8,-12,-17,-24,-33,-45,-60,-80,-84];for(let S=s;S<s+Qe;S+=2)for(let v=0;v<A.length-1;v++){let b=A[v],I=A[v+1],C=(q,z)=>z===-84?p(q,-80)-40:p(q,z),B=[S,C(S,b),b],P=[S+2,C(S+2,b),b],L=[S+2,C(S+2,I),I],U=[S,C(S,I),I],G=Math.floor((Hd(S*.8+30,b*1.4)+1.4)*1.5+o()*.8),F=l[Math.max(0,Math.min(3,G))],N=.95+o()*.09;r.tri(B,P,L,d.copy(F).multiplyScalar(N)),r.tri(B,L,U,d.copy(F).multiplyScalar(N*.98))}let w=new be(r.ferdig(),Hn);w.receiveShadow=!0,w.userData.egen=1,a.add(w),this.pynt(a,s,o,p);for(let S=1;So(S)<s+Qe;S++)So(S)>=s&&this.settSkilt(a,So(S),`Etappe ${S}`,So(S)+" m");this.rekord>30&&this.rekord>=s&&this.rekord<s+Qe&&this.settSkilt(a,this.rekord,"Rekord",Math.floor(this.rekord)+" m",1),this.sc.add(a),this.chunk.set(t,a)}settSkilt(t,e,i,s,r){let o=i+s,a=this.skilt.get(o);if(!a){let u=document.createElement("canvas");u.width=320,u.height=176;let f=u.getContext("2d");f.fillStyle=r?"#d3222f":"#ffcf1a",f.beginPath(),f.roundRect(4,4,312,168,22),f.fill(),f.strokeStyle=r?"#fff":"#14161a",f.lineWidth=7,f.beginPath(),f.roundRect(14,14,292,148,14),f.stroke(),f.fillStyle=r?"#fff":"#14161a",f.textAlign="center",f.font="800 54px Overpass,sans-serif",f.fillText(i,160,80),f.font="700 46px Overpass,sans-serif",f.fillText(s,160,136),a=new ja(u),a.colorSpace=Oi,a.anisotropy=4,this.skilt.size>40&&this.skilt.clear(),this.skilt.set(o,a)}let l=this.T.h(e),c=new ti;for(let u of[-.8,.8])c.form(st.ror,e+u,l+1.1,-2.5,.1,3.4,.1,"#8b9399");c.form(st.boks,e,l+2.6,-2.47,2.36,1.32,.05,"#8b9399");let h=new be(c.ferdig(),Hn);h.castShadow=!0,h.userData.egen=1;let d=new be(new Ds(2.4,1.32),new Mn({map:a,transparent:!0}));d.position.set(e,l+2.6,-2.42),d.userData.egen=1,t.add(h,d)}pynt(t,e,i,s){let r=this.tur.b.id,o=new ti,a=()=>e+i()*Qe,l=(p,g)=>-(p+i()**1.4*(g-p)),c=(p,g)=>p+i()*(g-p),h=(p,g)=>s(p,g),d=(p,g,m,_,y,M)=>{for(let A=0;A<p;A++){let w=a(),S=l(m,_),v=c(y,M);o.form(st.stein,w,h(w,S)+v*.12,S,v*c(.8,1.5),v*c(.6,1),v,g[i()*g.length|0],i()*3,i()*3,i())}},u=e<=0&&e+Qe>0;if(r==="lista"){d(9,["#a9a69a","#8f8d84","#bcb7a6"],3.6,40,.4,1.5);for(let p=0;p<46;p++){let g=a(),m=i()<.3?c(2.2,3.2):l(2.4,16),_=c(.25,.6);for(let y=0;y<3;y++)o.form(st.kjegle,g+c(-.14,.14),h(g,m)+_*.45,m+c(-.1,.1),.09,_*c(.8,1.3),.09,y?"#d8c878":"#b7b254",c(-.35,.35))}if(i()<.65)for(let p=e;p<e+Qe;p+=.8){let g=-7.5+Math.sin(p*.05)*1.2;o.form(st.stein,p,h(p,g)+.25,g,1,c(.6,.9),.7,i()<.5?"#9c9a90":"#b3afa2",i()*3,i()*3)}for(let p=0;p<3;p++)if(i()<.55){let g=a(),m=-c(26,56),_=i()<.5,y=c(3.4,4.6),M=h(g,m);o.form(st.boks,g,M+1.1,m,y,2.6,3,_?"#b33a2c":"#f7f3e6").form(st.boks,g-y*0,M+2.85,m+.8,y+.4,.14,2.2,"#4a4a50",0,0,.75).form(st.boks,g,M+2.85,m-.8,y+.4,.14,2.2,"#4a4a50",0,0,-.75).form(st.boks,g+y*.2,M+1.2,m+1.52,.6,.7,.06,_?"#fff":"#5b7f95").form(st.boks,g-y*.2,M+1,m+1.52,.7,1.5,.06,_?"#fff":"#2f6a55")}for(let p=0;p<2;p++)if(i()<.6){let g=a(),m=-c(52,76),_=h(g,m);o.form(st.kon,g,_+8,m,.9,17,.9,"#f4f6f6").form(st.boks,g,_+16.6,m+.2,.7,.7,1.6,"#e4e9ea");let y=new be(this.rotorG,Hn);y.position.set(g,_+16.6,m+1.2),y.rotation.z=i()*6,y.userData.snurr=c(.8,1.3),t.add(y)}if(u||i()<.09){let p=u?34:a(),g=-50,m=h(p,g);o.form(st.kon,p,m+6,g,3.6,13,3.6,"#fffdf5").form(st.kon,p,m+6.6,g,3.15,2.6,3.15,"#d3222f").form(st.ror,p,m+12.9,g,3.4,.3,3.4,"#33373c").form(st.ror,p,m+13.9,g,1.7,1.8,1.7,"#ffe58a").form(st.kjegle,p,m+15.5,g,2.5,1.5,2.5,"#d3222f")}}else if(r==="heia"){let p=(m,_,y)=>{let M=h(m,_),A=["#2f5a4a","#386650","#274b43"][i()*3|0];o.form(st.ror,m,M+.3*y,_,.22*y,1*y,.22*y,"#5b4034");for(let w=0;w<4;w++)o.form(st.kjegle,m,M+(1.1+w*.85)*y,_,(2.1-w*.45)*y,1.35*y,(2.1-w*.45)*y,A,0,i()*3)},g=(m,_,y)=>{let M=h(m,_),A=c(-.12,.12);o.form(st.ror,m,M+1.2*y,_,.15*y,2.7*y,.15*y,"#f1ece2",A);let w=["#f0a63a","#e5862b","#f3c04e"];for(let S=0;S<3;S++)o.form(st.stein,m+c(-.18,.18)*y-A*2.2*y,M+(2.3+S*.5)*y,_+c(-.3,.3)*y,c(1.1,1.6)*y,c(1,1.4)*y,1.3*y,w[S],i()*3,i()*3)};for(let m=0;m<30;m++){let _=a(),y=l(6,70);i()<.62?p(_,y,c(.8,1.7)):g(_,y,c(.8,1.3))}d(12,["#857b80","#6f676e","#9a8f90"],3,30,.4,1.8);for(let m=0;m<60;m++){let _=a(),y=i()<.3?c(2.2,3.2):l(2.5,18),M=c(.2,.5);o.form(st.stein,_,h(_,y)+M*.2,y,M*1.5,M*.8,M*1.2,["#b0567f","#93466f","#c9743c","#d9a14a"][i()*4|0],i()*3,i()*3)}}else if(r==="vidda"){d(10,["#5d6b8c","#73819f","#4c5976"],3.4,40,.5,2);for(let p=Math.ceil(e/9)*9;p<e+Qe;p+=9)o.form(st.ror,p,h(p,-2.6)+.75,-2.6,.07,1.9,.07,"#c43a2e",.04).form(st.ror,p-.03,h(p,-2.6)+1.45,-2.6,.085,.22,.085,"#ffe58a",.04);for(let p=0;p<14;p++){let g=a(),m=l(5,50),_=c(.6,1.1),y=h(g,m);o.form(st.ror,g,y+.6*_,m,.09,1.5*_,.09,"#4b4c5e",c(-.25,.25));for(let M=0;M<4;M++)o.form(st.kjegle,g+c(-.4,.4)*_,y+(1.1+M*.18)*_,m,.05,c(.7,1.1)*_,.05,"#5a5b70",c(-1,1))}for(let p=0;p<16;p++){let g=a(),m=l(3.4,60),_=c(1,3.4);o.form(st.kule,g,h(g,m)-_*.1,m,_*1.8,_*.5,_,"#f2f6fe",0,i()*3)}if(u||i()<.35){let p=u?20:a(),g=-c(15,34),m=h(p,g);o.form(st.boks,p,m+.9,g,3.4,2.2,2.8,"#5a3324").form(st.boks,p,m+2.4,g+.75,3.9,.3,2.1,"#f5f8ff",0,0,.7).form(st.boks,p,m+2.4,g-.75,3.9,.3,2.1,"#e3ebfa",0,0,-.7).form(st.boks,p+1,m+2.9,g,.4,1,.4,"#3f4a63");let _=new ti;_.form(st.boks,p-.8,m+1.1,g+1.42,.7,.7,.06,"#ffc861").form(st.boks,p+.7,m+1.1,g+1.42,.7,.7,.06,"#ffc861"),t.add(new be(_.ferdig(),qd))}if(i()<.5){let p=a(),g=-c(5,10),m=h(p,g);for(let _=0;_<5;_++)o.form(st.stein,p+c(-.08,.08),m+.2+_*.32,g,1.3-_*.22,.42,1.2-_*.2,"#5d6b8c",0,i()*3)}}else if(r==="saturn"){for(let p=0;p<34;p++){let g=a(),m=i()<.2?c(2.6,3.2):l(4,66),_=m>0?c(.2,.42):c(.7,m<-20?5.5:2),y=h(g,m);for(let M=0;M<3;M++)o.form(st.kule,g+c(-.9,.9)*_,y+_*.12+M*.08*_,m+c(-.4,.4)*_,_*c(1.1,1.8),_*c(.5,.85),_,["#fff2d2","#f1d5a1","#e6bd80","#fffaf0"][i()*4|0],0,i()*3)}for(let p=0;p<9;p++){let g=a(),m=-c(9,60),_=c(.6,2.6),y=h(g,m)+c(3,13);o.form(st.stein,g,y,m,_*1.3,_,_*1.1,["#cfe3ea","#a9c4d2","#eef7fa"][i()*3|0],i()*3,i()*3,i())}if(u||i()<.4){let p=u?26:a(),g=-c(26,50),m=h(p,g);for(let _=0;_<7;_++)o.form(st.kule,p+Math.sin(_*1.1)*1.3,m+_*2.3,g,2+_*.95,2.5,2+_*.95,_%2?"#dba868":"#f0cf98",0,_)}}else if(r==="sola"){for(let m=0;m<40;m++){let _=a(),y=i()<.2?c(2.3,3.2):l(3,60),M=c(.4,y<-15?3.4:1.3);o.form(st.stein,_,h(_,y)+M*.08,y,M*1.7,M*.55,M*1.3,["#ffdf5e","#ff8a14","#e2510c","#8a2210"][i()*4|0],i()*.4,i()*3)}for(let m=0;m<4;m++){let _=a(),y=-c(10,60),M=c(2,5);o.form(st.ror,_,h(_,y)+.15,y,M*2.3,.5,M*1.7,"#a62c0a").form(st.ror,_,h(_,y)+.24,y,M*1.4,.5,M*1.05,"#3d0c08")}let p=new ti;for(let m=0;m<16;m++){let _=a(),y=-c(5,64),M=c(.7,y<-25?4.4:1.8),A=h(_,y);p.form(st.kjegle,_,A+M*.9,y,M*.8,M*2.2,M*.8,"#ff7a12",c(-.2,.2),i()*3).form(st.kjegle,_+M*.12,A+M*.6,y+M*.18,M*.45,M*1.4,M*.45,"#ffe25c",c(-.2,.2))}let g=new be(p.ferdig(),qd);g.userData.egen=1,t.add(g)}else{d(26,["#8d8b96","#a5a3ab","#6d6b77"],2.6,60,.3,2.2);for(let p=0;p<5;p++){let g=a(),m=-c(9,62),_=c(1.4,4.5);for(let y=0;y<13;y++){let M=y/13*6.283,A=g+Math.cos(M)*_,w=m+Math.sin(M)*_*.8;o.form(st.stein,A,h(A,w)+.05,w,_*.62,_*.26,_*.5,"#a9a7ae",0,-M)}o.form(st.ror,g,h(g,m)+.1,m,_*1.7,.5,_*1.36,"#5c5a66")}if(u||i()<.13){let p=u?17:a(),g=-c(9,14),m=h(p,g);o.form(st.ror,p,m+1.5,g,2.4,.9,2.4,"#e0b13a").form(st.kule,p,m+2.4,g,2,1.5,2,"#d9dde2").form(st.boks,p+.3,m+2.5,g+.95,.6,.5,.1,"#1d2730");for(let _=0;_<4;_++){let y=_*1.57+.78;o.form(st.ror,p+Math.cos(y)*1.4,m+.6,g+Math.sin(y)*1.4,.12,1.7,.12,"#c8d0d4",Math.cos(y)*.5,0,-Math.sin(y)*.5).form(st.ror,p+Math.cos(y)*1.8,m-.05,g+Math.sin(y)*1.8,.7,.12,.7,"#c8d0d4")}}if(u||i()<.2){let p=u?7:a(),g=-4.2,m=h(p,g);o.form(st.ror,p,m+1.2,g,.07,2.8,.07,"#e8ecee").form(st.boks,p+.75,m+2.1,g,1.4,.9,.04,"#d3222f").form(st.boks,p+.55,m+2.1,g,.24,.9,.05,"#fff").form(st.boks,p+.75,m+2.1,g,1.4,.24,.05,"#fff").form(st.boks,p+.55,m+2.1,g,.12,.9,.06,"#27408b").form(st.boks,p+.75,m+2.1,g,1.4,.12,.06,"#27408b")}}if(r==="heia"){for(let p of this.T.S)if(p.t==="t"&&p.x>=e&&p.x<e+Qe)for(let g of[.35,p.L-.35]){let m=this.T.h(p.x+g);o.form(st.ror,p.x+g,m-.04,0,.42,3.9,.42,"#7a5238",0,0,Math.PI/2).form(st.ror,p.x+g,m-.04,0,.3,3.96,.3,"#e0b483",0,0,Math.PI/2)}}let f=new be(o.ferdig(),Hn);f.castShadow=f.receiveShadow=!0,f.userData.egen=1,t.add(f)}puff(t,e,i,s,r,o,a,l,c=0){let h=this.st[this.ns=(this.ns+1)%150];Object.assign(h,{x:t,y:e,z:i,vx:s,vy:r,vz:(Math.random()-.5)*1.4,s:o,l:a,l0:a,g:c}),this.stov.setColorAt(this.ns,ra.set(l)),this.stov.instanceColor.needsUpdate=!0}hendelse(t){let e=this.tur.c.getPosition(),i=Math.random;if(t.t==="mynt")for(let s=0;s<5;s++)this.puff(t.o.x,t.o.y,0,(i()-.5)*4+3,i()*4,.12,.45,"#ffe27a",6);if(t.t==="kanne")for(let s=0;s<9;s++)this.puff(t.o.x,t.o.y,0,(i()-.5)*6+3,i()*5,.16,.6,s%2?"#d3222f":"#fff1d2",7);if(t.t==="smell"){let s=Math.min(12,t.v*1.6|0);this.rist=Math.min(.5,this.rist+t.v*.018);for(let r=0;r<s;r++)this.puff(e.x+(i()-.5)*2.6,this.T.h(e.x)+.1,(i()-.5)*1.6,(i()-.5)*5,i()*2.4,.34,.7,this.P.vei[0],2)}if(t.t==="krasj"){this.rist=.7;for(let s=0;s<26;s++)this.puff(e.x+(i()-.5)*2,e.y,(i()-.5)*1.5,(i()-.5)*9,i()*7,.1+i()*.22,1.1,["#13a89a","#fff1d2","#20242a","#ffcf1a"][s%4],9)}if(["salto","perfekt","hjul","super","mega"].includes(t.t))for(let s=0;s<(t.t==="mega"?60:t.t==="super"?40:16);s++)this.puff(e.x,e.y+1,0,(i()-.5)*8+3,3+i()*5,.13,1,["#ffcf1a","#13a89a","#fff","#d3222f"][s%4],9)}tegn(t,e,i,s,r){let o=this.T,a=this.tur,l=this.k,c=a.pos(e),[h,d,u]=c[0],f=a.c.getLinearVelocity(),p=this.P;this.fase+=t;let g=(f.x-(this.vx??f.x))/Math.max(t,.004);this.vx=f.x,this.nikk=(this.nikk||0)+(Math.max(-.6,Math.min(.6,g*.03))+(a.krasj?.5*Math.sin(this.fase*30)*Math.max(0,1-a.krasj):0)-(this.nikk||0))*Math.min(1,t*9),this.bil.sett(c,this.nikk);let m=this.w/this.h,_=Math.tan(l.fov*Math.PI/360),y,M,A,w,S;if(i==="garasje"){let F=Math.sin(this.fase*.22)*.5;y=m<1?9.5/(2*_*m)*.72:13.5,M=h,A=d+.1,w=Math.sin(.55+F*.5)*y*.72,S=y*.2,y*=.94,r&&l.setViewOffset(this.w,this.h,this.w/2-r[0],this.h/2-r[1],this.w,this.h)}else{l.clearViewOffset();let F=Math.min(1,Math.max(0,Math.hypot(f.x,f.y)-5)/17),N=Math.min(1,Math.max(0,d-o.h(h)-1.5)/7);this.zoom=(this.zoom??0)+(F*.32+N*.38-(this.zoom??0))*Math.min(1,t*1.6),y=(m<1?Math.max(17,11.5/(2*_*m)):15)*(1+this.zoom);let q=2*_*y*m;M=h+q*.2,A=d*.75+o.h(h+4)*.25+(m<1?y*.06:y*.085),w=-y*.2,S=y*.17}let v=this.ny||i==="garasje"?1:Math.min(1,t*7),b=this.ny||i==="garasje"?1:Math.min(1,t*14);this.ny&&(this.se.set(M,A,0),this.kd=y),this.ny=!1,this.se.x+=(M-this.se.x)*b,this.se.y+=(A-this.se.y)*v,this.kd=y,this.rist=this.rolig?0:Math.max(0,this.rist-t*1.4);let I=this.rist*this.rist*1.6,C=this.fase*47;l.position.set(this.se.x+w+Math.sin(C)*I,this.se.y+S+Math.cos(C*1.3)*I,y),l.lookAt(this.se.x+(i==="garasje"?0:w*0),this.se.y,0),this.sc.fog.near=y+38,this.sc.fog.far=y+165,this.himmel.position.copy(l.position),this.himmel.material.uniforms.t.value=this.fase,this.yb+=(d-this.yb)*Math.min(1,t*.5);for(let F of this.bak.children)F.userData.per?F.position.x=Math.round(l.position.x/F.userData.per)*F.userData.per:F.position.x=l.position.x;this.bak.position.y=this.yb-4,this.jorda&&(this.jorda.rotation.y+=t*.02);let B=p.lysPos;this.sol.position.set(h+4+B[0],d+B[1],B[2]),this.sol.target.position.set(h+4,d,0);let P=Math.floor((h-62)/Qe),L=Math.floor((h+135)/Qe);for(let F=P;F<=L;F++)if(!this.chunk.has(F)){this.lagChunk(F);break}for(let[F,N]of this.chunk)if(F<P-1||F>L+2)this.sc.remove(N),N.traverse(q=>{q.userData.egen&&q.geometry.dispose()}),this.chunk.delete(F);else for(let q of N.children)q.userData.snurr&&(q.rotation.z-=t*q.userData.snurr);if(this.sno){let F=this.sno.geometry.attributes.position,N=this.se.x-35,q=this.se.y-14;for(let z=0;z<F.count;z++){let tt=p.fnugg,lt=tt.vind?(this.tur.vind||0)*2.6*(1+z%5*.12):tt.vx*(1+z%5*.15),bt=tt.vind?Math.sin(z+this.fase)*.4:tt.vy*(1+z%7*.12),kt=F.getX(z)+t*lt,$=F.getY(z)+t*bt;kt=N+((kt-N)%70+70)%70,$=q+(($-q)%34+34)%34,F.setXY(z,kt,$)}F.needsUpdate=!0}let U={5:0,10:0,20:0};if(i!=="garasje")for(let F of o.mynter)!F.tatt&&F.x>h-26&&F.x<h+75&&U[F.v]<60&&(Si.position.set(F.x,F.y+Math.sin(this.fase*2.4+F.x*.6)*.07,0),Si.rotation.set(0,this.fase*2.2+F.x*.35,0),Si.scale.setScalar(1),Si.updateMatrix(),this.mynt[F.v].setMatrixAt(U[F.v]++,Si.matrix));for(let F of[5,10,20])this.mynt[F].count=U[F],this.mynt[F].instanceMatrix.needsUpdate=!0;let G=i==="garasje"?[]:o.kanner.filter(F=>!F.tatt&&F.x>h-26&&F.x<h+90);if(this.kanner.forEach((F,N)=>{let q=G[N];F.visible=!!q,q&&(F.position.set(q.x,q.y+.1+Math.sin(this.fase*2.6)*.1,0),F.rotation.set(0,Math.sin(this.fase*1.4)*.5,.08))}),i!=="garasje"&&t>0){let F=Math.abs(f.x);for(let[N,q]of[[1,a.hb],[2,a.hf]]){let z=Math.abs(q.getAngularVelocity()*tn+f.x);q.k>0&&(s.gass||s.brems||F>9)&&Math.random()<t*(z*5+F*.7)&&this.puff(c[N][0]-.2,c[N][1]-tn+.06,Math.random()<.5?-.7:.7,-Math.random()*2-z*.12*Math.sign(f.x||1),Math.random()*1.7,.17+Math.random()*.17,.55,p.vei[Math.random()*2|0],1.5)}if(a.turboT>0)for(let N=0;N<2;N++)this.puff(h-1.9*Math.cos(u),d-1.9*Math.sin(u)-.1,(Math.random()-.5)*.9,f.x*.4-5,Math.random()*1.5,.2+Math.random()*.16,.35,["#ffcf1a","#ff7a2e","#fff1d2"][Math.random()*3|0],-2);s.gass&&!a.krasj&&a.bensin>0&&Math.random()<t*13&&this.puff(h-1.9*Math.cos(u),d-1.9*Math.sin(u)-.2,.4,f.x*.6-1.5,.7,.13,.5,"#6d7278",-1)}for(let F=0;F<150;F++){let N=this.st[F];if(N.l>0){N.l-=t,N.vy-=N.g*t,N.x+=N.vx*t,N.y+=N.vy*t,N.z+=N.vz*t;let q=o.h(N.x)+.04;N.y<q&&(N.y=q,N.vy*=-.3,N.vx*=.6);let z=N.s*2*Math.min(1,N.l/N.l0*1.6);Si.position.set(N.x,N.y,N.z),Si.scale.setScalar(Math.max(.001,z)),Si.rotation.set(N.l*4,N.l*3,F)}else Si.position.set(0,-999,0),Si.scale.setScalar(.001);Si.updateMatrix(),this.stov.setMatrixAt(F,Si.matrix)}this.stov.instanceMatrix.needsUpdate=!0,this.r.render(this.sc,l)}maal(t){t>100||(this.ms+=(t-this.ms)*.04,++this.nMs>110&&(this.ms>23&&(this.pr>1||this.sol.castShadow)&&(this.pr>1?(this.pr=Math.max(1,this.pr-.4),this.r.setPixelRatio(this.pr),this.r.setSize(this.w,this.h,!1)):(this.sol.castShadow=!1,this.skygge=!1),this.ms=16),this.nMs=0))}};var zt=n=>document.getElementById(n),Wn=n=>Math.floor(n).toLocaleString("nb-NO").replace(/\u00a0|\u202f/g," "),Os=n=>Wn(n)+" kr",Cl=new URLSearchParams(location.search).has("test"),Og=Cl?"kneika-test":"kneika1",Bt={kr:Cl?5e5:0,niv:Object.fromEntries(hc.map(n=>[n.id,0])),eier:["lista"],rek:{},topp:{},bane:"lista",lyd:1,hint:0,km:Cl?1e6:0};try{let n=JSON.parse(localStorage.getItem(Og));n&&n.niv&&(Bt={...Bt,...n,niv:{...Bt.niv,...n.niv}})}catch{}var ca=()=>{try{localStorage.setItem(Og,JSON.stringify(Bt))}catch{}};zt("test").hidden=!Cl;Bt.km||(Bt.km=Object.values(Bt.rek).reduce((n,t)=>n+t,0));var ha=n=>Bt.eier.includes(n.id)||n.km!==void 0&&Bt.km>=n.km;navigator.storage?.persist?.().catch(()=>{});var ks,re,ei="garasje",hn={gass:!1,brems:!1,vipp:0},El=0,Ng=0;var Be={};try{ks=new Mu(zt("lerret"))}catch(n){console.error(n),zt("garasje").hidden=!0,document.body.insertAdjacentHTML("beforeend",'<div id="feil">Spillet trenger 3D-grafikk (WebGL), og nettleseren din har det sl\xE5tt av. Pr\xF8v en annen nettleser.</div>')}var Qr=()=>Nr.find(n=>n.id===Bt.bane)||Nr[0],Ue,aa,oa,Au,kg;function to(){if(Bt.lyd)try{if(!Ue){Ue=new(window.AudioContext||window.webkitAudioContext),Au=Ue.createGain(),Au.gain.value=0,oa=Ue.createBiquadFilter(),oa.type="lowpass",oa.frequency.value=500,aa=[Ue.createOscillator(),Ue.createOscillator()],aa[0].type="sawtooth",aa[1].type="square",aa.forEach(i=>{i.connect(oa),i.start()}),oa.connect(Au).connect(Ue.destination);let n=Ue.sampleRate*.5,t=Ue.createBuffer(1,n,Ue.sampleRate),e=t.getChannelData(0);for(let i=0;i<n;i++)e[i]=Math.random()*2-1;kg=t}Ue.state!=="running"&&Ue.resume()}catch{}}function Gi(n,t,e,i="triangle",s=.1,r=0){if(!Bt.lyd||!Ue)return;let o=Ue.currentTime+r,a=Ue.createOscillator(),l=Ue.createGain();a.type=i,a.frequency.setValueAtTime(n,o),a.frequency.exponentialRampToValueAtTime(t,o+e),l.gain.setValueAtTime(s,o),l.gain.exponentialRampToValueAtTime(.001,o+e),a.connect(l).connect(Ue.destination),a.start(o),a.stop(o+e)}function Fg(n,t=240,e=.22){if(!Bt.lyd||!Ue)return;let i=Ue.createBufferSource(),s=Ue.createBiquadFilter(),r=Ue.createGain(),o=Ue.currentTime;i.buffer=kg,s.type="lowpass",s.frequency.value=t,r.gain.setValueAtTime(n,o),r.gain.exponentialRampToValueAtTime(.001,o+e),i.connect(s).connect(r).connect(Ue.destination),i.start(),i.stop(o+e)}function BS(){if(!Ue)return;let n=ei==="kjor"&&Bt.lyd&&re&&!re.krasj&&re.bensin>0,t=n?Math.min(1,Math.abs(re.hb.getAngularVelocity())/62):0,e=44+t*120+(hn.gass?12:0),i=Ue.currentTime;aa[0].frequency.setTargetAtTime(e,i,.06),aa[1].frequency.setTargetAtTime(e*.503,i,.06),oa.frequency.setTargetAtTime(260+t*900+(hn.gass?420:0),i,.08),Au.gain.setTargetAtTime(n?hn.gass?.075:.04:0,i,.07)}var Yd=n=>{try{navigator.vibrate?.(n)}catch{}};function Su(){re=new lc(Qr(),Bt.niv),El=0,ks.verden(re,Bt.niv,Bt.rek[Bt.bane]||0);for(let n=0;n<50;n++)re.steg(!1,!1);re.bensin=1,re.t=0}function Vg(){ei="garasje",eo("garasje"),ha(Qr())||(Bt.bane="lista"),Su(),wu(),document.querySelector(".skilt[aria-pressed=true]")?.scrollIntoView({block:"nearest",inline:"center"})}function eo(...n){for(let t of["garasje","kjor","stopp","slutt","topp"])zt(t).hidden=!n.includes(t)}function wu(){zt("kr").textContent=Os(Bt.kr),zt("baner").innerHTML=Nr.map(e=>{let i=ha(e);return`<button class="skilt ${i?"":"laast"}" data-b="${e.id}" aria-pressed="${e.id===Bt.bane}"><b>${e.navn}</b><small>${i?Bt.rek[e.id]?"Rekord "+Wn(Bt.rek[e.id])+" m":"Ikke kj\xF8rt enn\xE5":e.pris?"Koster "+Os(e.pris):`\xC5pnes om ${Wn(e.km-Bt.km)} m`}</small></button>`}).join(""),zt("deler").innerHTML=hc.map(e=>{let i=Bt.niv[e.id],s=lf(e,i);return`<div class="del"><div class="n">${e.navn}<span>${e.tekst}</span></div><div class="midt" role="img" aria-label="Niv\xE5 ${i} av ${Ao}">${Array.from({length:Ao},(r,o)=>`<i class="${o<i?"paa":""}"></i>`).join("")}</div><button class="kjop" data-d="${e.id}" ${i>=Ao||s>Bt.kr?"disabled":""} aria-label="Kj\xF8p ${e.navn}">${i>=Ao?"Maks":Os(s)}</button></div>`}).join("");let n=Qr(),t=ha(n);zt("start").textContent=t?`Kj\xF8r ${n.navn}`:n.pris?`Kj\xF8p ${n.navn}, ${Os(n.pris)}`:`Kj\xF8r ${Wn(n.km-Bt.km)} m til for \xE5 \xE5pne`,zt("start").disabled=!t&&(!n.pris||Bt.kr<n.pris),zt("tekst").textContent=n.tekst}zt("baner").onclick=n=>{let t=n.target.closest("[data-b]");if(!t||t.dataset.b===Bt.bane)return;Bt.bane=t.dataset.b;let e=zt("baner"),i=e.scrollLeft,s=e.scrollTop;Su(),wu(),e.scrollLeft=i,e.scrollTop=s,e.querySelector(`[data-b=${Bt.bane}]`).focus({preventScroll:!0})};zt("deler").onclick=n=>{let t=n.target.closest("[data-d]");if(!t||t.disabled)return;to();let e=hc.find(r=>r.id===t.dataset.d),i=lf(e,Bt.niv[e.id]);if(i>Bt.kr)return;Bt.kr-=i,Bt.niv[e.id]++,ca();let s=zt("deler").scrollTop;wu(),zt("deler").scrollTop=s,zt("deler").querySelector(`[data-d=${e.id}]`).focus({preventScroll:!0}),ks.bil.utstyr(Bt.niv),Gi(330,660,.12,"square",.04),Gi(660,990,.16,"square",.04,.09)};zt("start").onclick=()=>{to();let n=Qr();if(!ha(n)){if(!n.pris||Bt.kr<n.pris)return;Bt.kr-=n.pris,Bt.eier.push(n.id),ca(),wu(),Gi(392,784,.3,"square",.05);return}zg()};function zg(){to(),ei!=="garasje"||(re=null),Su(),ca(),ei="kjor",hn.gass=hn.brems=!1,cr.clear(),ua.clear(),hr(),Be={},zt("kombo").hidden=!0,zt("pop").textContent="",Bt.hint<3&&(Bt.hint++,ca(),ds(matchMedia("(hover:hover) and (pointer:fine)").matches?"Pil opp gir gass, venstre og h\xF8yre vipper bilen":"Venstre tommel vipper, h\xF8yre tommel kj\xF8rer",0,4500)),eo("kjor"),zt("rek").textContent=Bt.rek[Bt.bane]?`Rekord ${Wn(Bt.rek[Bt.bane])} m`:Qr().navn,document.activeElement?.blur?.()}function ds(n,t,e=1900,i=""){let s=document.createElement("div");if(s.className=i,s.textContent=n,t){let o=document.createElement("em");o.textContent="+"+Os(t),s.append(o)}let r=zt("pop");for(r.append(s);r.children.length>(innerHeight<460?2:3);)r.firstChild.remove();s.style.animationDuration=e+"ms",setTimeout(()=>s.remove(),e)}var LS=["","","Dobbel ","Trippel ","Firedobbel "];function DS(){for(let n of re.hend){if(ks.hendelse(n),n.t==="mynt"){Be.my=re.t-(Be.mt||-9)<.5?(Be.my||0)+1:0,Be.mt=re.t;let t=880*2**(Math.min(Be.my,9)/12);Gi(t,t*1.5,.12,"square",.035)}if(n.t==="kanne"&&(ds("Full tank"),Gi(260,520,.28,"triangle",.13)),n.t==="salto"){{let t=(LS[n.n]??n.n+"x ")+(n.fram?"forlengs salto":"baklengs salto");ds(t[0].toUpperCase()+t.slice(1),n.kr)}for(let t=0;t<4;t++)Gi(440*2**(t*4/12),440*2**(t*4/12),.16,"square",.04,t*.07)}if(n.t==="luft"&&ds(`${n.s.toFixed(1).replace(".",",")} s i lufta`,n.kr),n.t==="perfekt"&&ds("Landet p\xE5 alle fire",n.kr),n.t==="hjul"&&(ds(`${Math.round(n.m)} m p\xE5 ${n.type==="bak"?"bakhjulene":"forhjulene"}`,n.kr),Gi(392,587,.18,"square",.045)),(n.t==="super"||n.t==="mega")&&(ds(n.t==="mega"?"Megakombo!":"Superkombo!",n.kr,3e3,n.t),Yd([40,40,40]),[0,4,7,12,16,19].slice(0,n.t==="mega"?6:4).forEach((t,e)=>Gi(392*2**(t/12),392*2**(t/12),.22,"square",.055,e*.075))),n.t==="turbo"&&Gi(140,620,.5,"sawtooth",.07),n.x>1&&n.x!==Be.kx){Be.kx=n.x;for(let t=0;t<2;t++)Gi(523*2**((n.x*2+t*4)/12),523*2**((n.x*2+t*4)/12),.12,"square",.045,.12+t*.08)}n.t==="etappe"&&(ds(`Etappe ${n.n}`,n.kr),Gi(523,523,.12,"square",.05),Gi(784,784,.22,"square",.05,.11)),n.t==="smell"&&(Fg(Math.min(.5,n.v*.06),200+n.v*20),n.v>6&&Yd(25)),n.t==="krasj"&&(Fg(.7,1500,.5),Gi(150,40,.5,"sawtooth",.12),Yd([70,40,90])),n.t==="tom"&&ds("Tom tank"),n.t==="slutt"&&Gg()}re.hend.length=0}function NS(n){if(n<21)return 0;let t=Bt.topp[Bt.bane]||(Bt.topp[Bt.bane]=[]),e={m:n,k:re.bestKombo,kr:re.kr,d:Date.now()};return t.push(e),t.sort((i,s)=>s.m-i.m),t.length=Math.min(5,t.length),t.indexOf(e)+1}function FS(){let n=Bt.topp[Bt.bane]||[],t=Bt.rek[Bt.bane]||0;zt("tH").textContent="Toppliste, "+Qr().navn,zt("tL").innerHTML=n.length?"<tr><th></th><th>Lengde</th><th>Kombo</th><th>Tjent</th><th>Dato</th></tr>"+n.map((e,i)=>`<tr><td>${i+1}</td><td>${Wn(e.m)} m</td><td>${e.k>1?"\xD7"+e.k:"\u2013"}</td><td>${Os(e.kr)}</td><td>${new Date(e.d).toLocaleDateString("nb-NO",{day:"numeric",month:"short"})}</td></tr>`).join(""):"<tr><td>Ingen turer her enn\xE5. Kj\xF8r \xE9n, s\xE5 kommer den p\xE5 lista.</td></tr>",zt("tP").textContent=(n.length&&t>n[0].m?`Rekorden p\xE5 ${Wn(t)} m er fra f\xF8r topplista kom. `:"")+"Alt lagres i denne nettleseren p\xE5 denne enheten.",eo("garasje","topp"),zt("tLukk").focus({preventScroll:!0})}zt("toppKn").onclick=FS;zt("tLukk").onclick=()=>{eo("garasje"),zt("toppKn").focus({preventScroll:!0})};function Gg(){if(ei==="slutt")return;ei="slutt";let n=Math.floor(re.maks),t=Bt.rek[Bt.bane]||0,e=n>t&&n>20;e&&(Bt.rek[Bt.bane]=n);let i=NS(n),s=Nr.filter(ha);Bt.km+=n;let r=Nr.filter(a=>ha(a)&&!s.includes(a));Bt.kr+=re.kr,ca(),zt("sH").textContent=re.aarsak==="tak"?"Taket i bakken":re.aarsak==="tom"?"Tom tank":"Turen er avsluttet",zt("sP").textContent=`${Qr().navn}, ${Wn(n)} m. ${e?t?`Ny rekord, ${Wn(n-t)} m lenger enn sist.`:"F\xF8rste rekord er satt.":`${i?`Nummer ${i} p\xE5 topplista. `:""}Rekorden er ${Wn(t)} m.`}`,r.length&&(zt("sP").textContent+=` ${r.map(a=>a.navn).join(" og ")} er \xE5pnet!`,[0,4,7,12].forEach((a,l)=>Gi(523*2**(a/12),523*2**(a/12),.2,"square",.05,.3+l*.09)));let o=re.sum;zt("sL").innerHTML=[["Avstand",o.avstand],["Mynter",o.mynter],[re.bestKombo>1?`Triks (beste kombo \xD7${re.bestKombo})`:"Triks",o.triks],["Etapper",o.etapper]].map(([a,l])=>`<dt>${a}</dt><dd>${Os(l)}</dd>`).join("")+`<dt class="sum">Tjent</dt><dd class="sum">${Os(re.kr)}</dd>`,eo("kjor","slutt"),zt("igjen").focus({preventScroll:!0})}zt("igjen").onclick=zg;zt("tilG").onclick=Vg;var Hg=()=>zt("lyd").textContent=Bt.lyd?"Sl\xE5 av lyden":"Sl\xE5 p\xE5 lyden";function Jd(){ei==="kjor"&&(ei="pause",cr.clear(),ua.clear(),hr(),Hg(),eo("kjor","stopp"),zt("fortsett").focus({preventScroll:!0}))}function Wg(){ei="kjor",eo("kjor"),to(),document.activeElement?.blur?.()}zt("pause").onclick=Jd;zt("fortsett").onclick=Wg;zt("avslutt").onclick=()=>{re.slutt(),re.hend.length=0,Gg()};zt("lyd").onclick=()=>{Bt.lyd=Bt.lyd?0:1,ca(),Hg(),to()};document.addEventListener("visibilitychange",()=>{document.hidden?(Jd(),Ue?.suspend?.()):Bt.lyd&&Ue?.resume?.()});var cr=new Map,ua=new Set,la=zt("soner"),qg=[["v","pV"],["h","pH"],["b","pB"],["g","pG"]];function hr(){let n=new Set([...cr.values(),...ua]);hn.gass=n.has("g"),hn.brems=n.has("b"),hn.vipp=(n.has("v")?1:0)-(n.has("h")?1:0);for(let[t,e]of qg)zt(e).classList.toggle("ned",n.has(t))}function Xg(n){let t="",e=1e9;for(let[i,s]of qg){let r=zt(s).getBoundingClientRect(),o=Math.abs(n.clientX-r.left-r.width/2);o<e&&o<r.width*1.3&&n.clientY>r.top-r.height*1.6&&(e=o,t=i)}return t}la.onpointerdown=n=>{n.preventDefault(),to();try{la.setPointerCapture(n.pointerId)}catch{}cr.set(n.pointerId,Xg(n)),hr()};la.onpointermove=n=>{cr.has(n.pointerId)&&(cr.set(n.pointerId,Xg(n)),hr())};la.onpointerup=la.onpointercancel=la.onlostpointercapture=n=>{cr.delete(n.pointerId),hr()};addEventListener("contextmenu",n=>n.preventDefault());var Yg={ArrowUp:"g",KeyW:"g",Space:"g",ArrowDown:"b",KeyS:"b",ArrowLeft:"v",KeyA:"v",ArrowRight:"h",KeyD:"h"};addEventListener("keydown",n=>{let t=Yg[n.code];ei==="kjor"&&t&&(n.preventDefault(),to(),ua.add(t),hr()),(n.code==="Escape"||n.code==="KeyP")&&!n.repeat&&(ei==="kjor"?Jd():ei==="pause"?Wg():zt("topp").hidden||zt("tLukk").click())});addEventListener("keyup",n=>{let t=Yg[n.code];t&&(ua.delete(t),hr())});addEventListener("blur",()=>{ua.clear(),cr.clear(),hr()});function Ug(){ks.stor(innerWidth,innerHeight)}function US(){let n=Wn(re.maks)+" m",t=Os(re.kr);Be.m!==n&&(zt("m").textContent=Be.m=n),Be.k!==t&&(zt("turkr").textContent=Be.k=t),zt("bensin").style.transform=`scaleX(${re.bensin.toFixed(3)})`;for(let d of Nr)d.km&&Bt.km<d.km&&Bt.km+re.maks>=d.km&&!Be["a"+d.id]&&(Be["a"+d.id]=1,ds(d.navn+" er \xE5pnet!",0,3500,"super"));let e=re.hj,i=re.sup,s=(i||e||{}).type,r=(i?af:of)[s],o=i?i.m:e?e.m:0,a=!re.krasj&&(i||o>2),l=Math.min(re.kombo+(i?re.vent?3:2:a?1:0),rf),c=l>0||a;if(Be.kv!==c&&(zt("kombo").hidden=!(Be.kv=c)),c){let d=a?`${i?s==="bak"?"Superkombo":"Megakombo":s==="bak"?"Bakhjul":"Forhjul"} ${Math.floor(o)} m`:"Kombo";Be.ktx!==d&&(zt("ktx").textContent=Be.ktx=d),Be.kX!==l&&(zt("kx").textContent=l?"\xD7"+l:"",Be.kX=l),zt("kbar").style.transform=`scaleX(${a?Math.min(1,o/r):re.kt/sf})`;let u=!!a&&o>=r;Be.ks!==!!i&&zt("kombo").classList.toggle("super",Be.ks=!!i),Be.kl!==u&&zt("kombo").classList.toggle("klar",Be.kl=u)}else Be.kx=0;let h=re.bensin<.25;Be.lav!==h&&zt("tank").classList.toggle("lav",Be.lav=h),h&&re.bensin>0&&!re.krasj&&re.t-(Be.pip||-9)>.9&&(Be.pip=re.t,Gi(740,700,.09,"square",.03))}function Jg(n){if(ei==="kjor"||ei==="slutt"&&re.krasj){for(El+=n;El>=He&&(El-=He,re.steg(hn.gass,hn.brems,hn.vipp),!re.ferdig););DS(),ei==="kjor"&&US()}}function $g(n){let t=ei==="garasje"?zt("fri").getBoundingClientRect():0;ks.tegn(ei==="pause"?0:n,ei==="garasje"?1:Math.min(1,El/He),ei==="garasje"?"garasje":"kjor",hn,t&&[t.left+t.width/2,t.top+t.height*.56])}function Zg(n){if(requestAnimationFrame(Zg),window.__stopp)return;let t=n-Ng;Ng=n;let e=Math.min(.05,Math.max(0,t/1e3));Jg(e),$g(e),BS(),ei==="kjor"&&ks.maal(t)}ks&&(addEventListener("resize",Ug),Ug(),document.fonts?.load?.("800 20px Overpass").catch(()=>{}).finally?.(()=>{Vg(),requestAnimationFrame(Zg)}),Cl&&(window.kneika={get tur(){return re},inn:hn,frem:Jg,tegn:$g,B:ks,L:Bt,hent:()=>ei}));})();
