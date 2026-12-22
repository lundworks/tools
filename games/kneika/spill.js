(()=>{var Xu=function(n,t){return Xu=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,i){e.__proto__=i}||function(e,i){for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(e[s]=i[s])},Xu(n,t)};function Ri(n,t){if(typeof t!="function"&&t!==null)throw new TypeError("Class extends value "+String(t)+" is not a constructor or null");Xu(n,t);function e(){this.constructor=n}n.prototype=t===null?Object.create(t):(e.prototype=t.prototype,new e)}var Ci=function(){return Ci=Object.assign||function(t){for(var e,i=1,s=arguments.length;i<s;i++){e=arguments[i];for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r])}return t},Ci.apply(this,arguments)},ji=function(n,t){(n===null||typeof n>"u")&&(n={});var e=Ci({},n);for(var i in t)t.hasOwnProperty(i)&&typeof n[i]>"u"&&(e[i]=t[i]);if(typeof Object.getOwnPropertySymbols=="function")for(var s=Object.getOwnPropertySymbols(t),r=0;r<s.length;r++){var o=s[r];t.propertyIsEnumerable(o)&&typeof n[o]>"u"&&(e[o]=t[o])}return e},jg=Math.random,Fi=1e-9,Qg=Number.isFinite;function tv(n){return n|=n>>1,n|=n>>2,n|=n>>4,n|=n>>8,n|=n>>16,n+1}function ev(n){return n>0&&(n&n-1)===0}function rm(n,t,e){return typeof t>"u"?(e=1,t=0):typeof e>"u"&&(e=t,t=0),e>t?(n=(n-t)%(e-t),n+(n<0?e:t)):(n=(n-e)%(t-e),n+(n<=0?t:e))}function gi(n,t,e){return n<t?t:n>e?e:n}function iv(n,t){return typeof n>"u"?(t=1,n=0):typeof t>"u"&&(t=n,n=0),n===t?n:jg()*(t-n)+n}var Ir=Object.create(Math);Ir.EPSILON=Fi;Ir.isFinite=Qg;Ir.nextPowerOfTwo=tv;Ir.isPowerOfTwo=ev;Ir.mod=rm;Ir.clamp=gi;Ir.random=iv;var tp=Math.abs,Eu=Math.sqrt,ep=Math.max,ip=Math.min,x=(function(){function n(t,e){if(!(this instanceof n))return new n(t,e);typeof t>"u"?(this.x=0,this.y=0):typeof t=="object"?(this.x=t.x,this.y=t.y):(this.x=t,this.y=e)}return n.prototype._serialize=function(){return{x:this.x,y:this.y}},n._deserialize=function(t){var e=Object.create(n.prototype);return e.x=t.x,e.y=t.y,e},n.zero=function(){var t=Object.create(n.prototype);return t.x=0,t.y=0,t},n.neo=function(t,e){var i=Object.create(n.prototype);return i.x=t,i.y=e,i},n.clone=function(t){return n.neo(t.x,t.y)},n.prototype.toString=function(){return JSON.stringify(this)},n.isValid=function(t){return t===null||typeof t>"u"?!1:Number.isFinite(t.x)&&Number.isFinite(t.y)},n.assert=function(t){},n.prototype.clone=function(){return n.clone(this)},n.prototype.setZero=function(){return this.x=0,this.y=0,this},n.prototype.set=function(t,e){return typeof t=="object"?(this.x=t.x,this.y=t.y):(this.x=t,this.y=e),this},n.prototype.setNum=function(t,e){return this.x=t,this.y=e,this},n.prototype.setVec2=function(t){return this.x=t.x,this.y=t.y,this},n.prototype.wSet=function(t,e,i,s){return typeof i<"u"||typeof s<"u"?this.setCombine(t,e,i,s):this.setMul(t,e)},n.prototype.setCombine=function(t,e,i,s){var r=t*e.x+i*s.x,o=t*e.y+i*s.y;return this.x=r,this.y=o,this},n.prototype.setMul=function(t,e){var i=t*e.x,s=t*e.y;return this.x=i,this.y=s,this},n.prototype.add=function(t){return this.x+=t.x,this.y+=t.y,this},n.prototype.wAdd=function(t,e,i,s){return typeof i<"u"||typeof s<"u"?this.addCombine(t,e,i,s):this.addMul(t,e)},n.prototype.addCombine=function(t,e,i,s){var r=t*e.x+i*s.x,o=t*e.y+i*s.y;return this.x+=r,this.y+=o,this},n.prototype.addMul=function(t,e){var i=t*e.x,s=t*e.y;return this.x+=i,this.y+=s,this},n.prototype.wSub=function(t,e,i,s){return typeof i<"u"||typeof s<"u"?this.subCombine(t,e,i,s):this.subMul(t,e)},n.prototype.subCombine=function(t,e,i,s){var r=t*e.x+i*s.x,o=t*e.y+i*s.y;return this.x-=r,this.y-=o,this},n.prototype.subMul=function(t,e){var i=t*e.x,s=t*e.y;return this.x-=i,this.y-=s,this},n.prototype.sub=function(t){return this.x-=t.x,this.y-=t.y,this},n.prototype.mul=function(t){return this.x*=t,this.y*=t,this},n.prototype.length=function(){return n.lengthOf(this)},n.prototype.lengthSquared=function(){return n.lengthSquared(this)},n.prototype.normalize=function(){var t=this.length();if(t<Fi)return 0;var e=1/t;return this.x*=e,this.y*=e,t},n.normalize=function(t){var e=n.lengthOf(t);if(e<Fi)return n.zero();var i=1/e;return n.neo(t.x*i,t.y*i)},n.lengthOf=function(t){return Eu(t.x*t.x+t.y*t.y)},n.lengthSquared=function(t){return t.x*t.x+t.y*t.y},n.distance=function(t,e){var i=t.x-e.x,s=t.y-e.y;return Eu(i*i+s*s)},n.distanceSquared=function(t,e){var i=t.x-e.x,s=t.y-e.y;return i*i+s*s},n.areEqual=function(t,e){return t===e||typeof e=="object"&&e!==null&&t.x===e.x&&t.y===e.y},n.skew=function(t){return n.neo(-t.y,t.x)},n.dot=function(t,e){return t.x*e.x+t.y*e.y},n.cross=function(t,e){return typeof e=="number"?n.neo(e*t.y,-e*t.x):typeof t=="number"?n.neo(-t*e.y,t*e.x):t.x*e.y-t.y*e.x},n.crossVec2Vec2=function(t,e){return t.x*e.y-t.y*e.x},n.crossVec2Num=function(t,e){return n.neo(e*t.y,-e*t.x)},n.crossNumVec2=function(t,e){return n.neo(-t*e.y,t*e.x)},n.addCross=function(t,e,i){if(typeof i=="number")return n.neo(i*e.y+t.x,-i*e.x+t.y);if(typeof e=="number")return n.neo(-e*i.y+t.x,e*i.x+t.y)},n.addCrossVec2Num=function(t,e,i){return n.neo(i*e.y+t.x,-i*e.x+t.y)},n.addCrossNumVec2=function(t,e,i){return n.neo(-e*i.y+t.x,e*i.x+t.y)},n.add=function(t,e){return n.neo(t.x+e.x,t.y+e.y)},n.wAdd=function(t,e,i,s){return typeof i<"u"||typeof s<"u"?n.combine(t,e,i,s):n.mulNumVec2(t,e)},n.combine=function(t,e,i,s){return n.zero().setCombine(t,e,i,s)},n.sub=function(t,e){return n.neo(t.x-e.x,t.y-e.y)},n.mul=function(t,e){if(typeof t=="object")return n.neo(t.x*e,t.y*e);if(typeof e=="object")return n.neo(t*e.x,t*e.y)},n.mulVec2Num=function(t,e){return n.neo(t.x*e,t.y*e)},n.mulNumVec2=function(t,e){return n.neo(t*e.x,t*e.y)},n.prototype.neg=function(){return this.x=-this.x,this.y=-this.y,this},n.neg=function(t){return n.neo(-t.x,-t.y)},n.abs=function(t){return n.neo(tp(t.x),tp(t.y))},n.mid=function(t,e){return n.neo((t.x+e.x)*.5,(t.y+e.y)*.5)},n.upper=function(t,e){return n.neo(ep(t.x,e.x),ep(t.y,e.y))},n.lower=function(t,e){return n.neo(ip(t.x,e.x),ip(t.y,e.y))},n.prototype.clamp=function(t){var e=this.x*this.x+this.y*this.y;if(e>t*t){var i=t/Eu(e);this.x*=i,this.y*=i}return this},n.clamp=function(t,e){var i=n.neo(t.x,t.y);return i.clamp(e),i},n.clampVec2=function(t,e,i){return{x:gi(t.x,e?.x,i?.x),y:gi(t.y,e?.y,i?.y)}},n.scaleFn=function(t,e){return function(i){return n.neo(i.x*t,i.y*e)}},n.translateFn=function(t,e){return function(i){return n.neo(i.x+t,i.y+e)}},n})(),cn=Math.max,hn=Math.min,xi=(function(){function n(t,e){if(!(this instanceof n))return new n(t,e);this.lowerBound=x.zero(),this.upperBound=x.zero(),typeof t=="object"&&this.lowerBound.setVec2(t),typeof e=="object"?this.upperBound.setVec2(e):typeof t=="object"&&this.upperBound.setVec2(t)}return n.prototype.isValid=function(){return n.isValid(this)},n.isValid=function(t){return t===null||typeof t>"u"?!1:x.isValid(t.lowerBound)&&x.isValid(t.upperBound)&&x.sub(t.upperBound,t.lowerBound).lengthSquared()>=0},n.assert=function(t){},n.prototype.getCenter=function(){return x.neo((this.lowerBound.x+this.upperBound.x)*.5,(this.lowerBound.y+this.upperBound.y)*.5)},n.prototype.getExtents=function(){return x.neo((this.upperBound.x-this.lowerBound.x)*.5,(this.upperBound.y-this.lowerBound.y)*.5)},n.prototype.getPerimeter=function(){return 2*(this.upperBound.x-this.lowerBound.x+this.upperBound.y-this.lowerBound.y)},n.prototype.combine=function(t,e){e=e||this;var i=t.lowerBound,s=t.upperBound,r=e.lowerBound,o=e.upperBound,a=hn(i.x,r.x),l=hn(i.y,r.y),c=cn(o.x,s.x),h=cn(o.y,s.y);this.lowerBound.setNum(a,l),this.upperBound.setNum(c,h)},n.prototype.combinePoints=function(t,e){this.lowerBound.setNum(hn(t.x,e.x),hn(t.y,e.y)),this.upperBound.setNum(cn(t.x,e.x),cn(t.y,e.y))},n.prototype.set=function(t){this.lowerBound.setNum(t.lowerBound.x,t.lowerBound.y),this.upperBound.setNum(t.upperBound.x,t.upperBound.y)},n.prototype.contains=function(t){var e=!0;return e=e&&this.lowerBound.x<=t.lowerBound.x,e=e&&this.lowerBound.y<=t.lowerBound.y,e=e&&t.upperBound.x<=this.upperBound.x,e=e&&t.upperBound.y<=this.upperBound.y,e},n.prototype.extend=function(t){return n.extend(this,t),this},n.extend=function(t,e){return t.lowerBound.x-=e,t.lowerBound.y-=e,t.upperBound.x+=e,t.upperBound.y+=e,t},n.testOverlap=function(t,e){var i=e.lowerBound.x-t.upperBound.x,s=t.lowerBound.x-e.upperBound.x,r=e.lowerBound.y-t.upperBound.y,o=t.lowerBound.y-e.upperBound.y;return!(i>0||r>0||s>0||o>0)},n.areEqual=function(t,e){return x.areEqual(t.lowerBound,e.lowerBound)&&x.areEqual(t.upperBound,e.upperBound)},n.diff=function(t,e){var i=cn(0,hn(t.upperBound.x,e.upperBound.x)-cn(e.lowerBound.x,t.lowerBound.x)),s=cn(0,hn(t.upperBound.y,e.upperBound.y)-cn(e.lowerBound.y,t.lowerBound.y)),r=t.upperBound.x-t.lowerBound.x,o=t.upperBound.y-t.lowerBound.y,a=e.upperBound.x-e.lowerBound.x,l=e.upperBound.y-e.lowerBound.y;return r*o+a*l-i*s},n.prototype.rayCast=function(t,e){var i=-1/0,s=1/0,r=e.p1,o=x.sub(e.p2,e.p1),a=x.abs(o),l=x.zero();if(a.x<Fi){if(r.x<this.lowerBound.x||this.upperBound.x<r.x)return!1}else{var c=1/o.x,h=(this.lowerBound.x-r.x)*c,d=(this.upperBound.x-r.x)*c,u=-1;if(h>d){var f=h;h=d,d=f,u=1}if(h>i&&(l.setZero(),l.x=u,i=h),s=hn(s,d),i>s)return!1}if(a.y<Fi){if(r.y<this.lowerBound.y||this.upperBound.y<r.y)return!1}else{var c=1/o.y,h=(this.lowerBound.y-r.y)*c,d=(this.upperBound.y-r.y)*c,u=-1;if(h>d){var f=h;h=d,d=f,u=1}if(h>i&&(l.setZero(),l.y=u,i=h),s=hn(s,d),i>s)return!1}return i<0||e.maxFraction<i?!1:(t.fraction=i,t.normal=l,!0)},n.prototype.toString=function(){return JSON.stringify(this)},n.combinePoints=function(t,e,i){return t.lowerBound.x=hn(e.x,i.x),t.lowerBound.y=hn(e.y,i.y),t.upperBound.x=cn(e.x,i.x),t.upperBound.y=cn(e.y,i.y),t},n.combinedPerimeter=function(t,e){var i=hn(t.lowerBound.x,e.lowerBound.x),s=hn(t.lowerBound.y,e.lowerBound.y),r=cn(t.upperBound.x,e.upperBound.x),o=cn(t.upperBound.y,e.upperBound.y);return 2*(r-i+o-s)},n})(),El=Math.PI,oe=(function(){function n(){}return Object.defineProperty(n,"polygonRadius",{get:function(){return 2*n.linearSlop},enumerable:!1,configurable:!0}),n.lengthUnitsPerMeter=1,n.maxManifoldPoints=2,n.maxPolygonVertices=12,n.aabbExtension=.1,n.aabbMultiplier=2,n.linearSlop=.005,n.angularSlop=2/180*El,n.maxSubSteps=8,n.maxTOIContacts=32,n.maxTOIIterations=20,n.maxDistanceIterations=20,n.velocityThreshold=1,n.maxLinearCorrection=.2,n.maxAngularCorrection=8/180*El,n.maxTranslation=2,n.maxRotation=.5*El,n.baumgarte=.2,n.toiBaugarte=.75,n.timeToSleep=.5,n.linearSleepTolerance=.01,n.angularSleepTolerance=2/180*El,n})(),Ct=(function(){function n(){}return Object.defineProperty(n,"maxManifoldPoints",{get:function(){return oe.maxManifoldPoints},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxPolygonVertices",{get:function(){return oe.maxPolygonVertices},enumerable:!1,configurable:!0}),Object.defineProperty(n,"aabbExtension",{get:function(){return oe.aabbExtension*oe.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"aabbMultiplier",{get:function(){return oe.aabbMultiplier},enumerable:!1,configurable:!0}),Object.defineProperty(n,"linearSlop",{get:function(){return oe.linearSlop*oe.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"linearSlopSquared",{get:function(){return oe.linearSlop*oe.lengthUnitsPerMeter*oe.linearSlop*oe.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"angularSlop",{get:function(){return oe.angularSlop},enumerable:!1,configurable:!0}),Object.defineProperty(n,"polygonRadius",{get:function(){return 2*oe.linearSlop},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxSubSteps",{get:function(){return oe.maxSubSteps},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxTOIContacts",{get:function(){return oe.maxTOIContacts},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxTOIIterations",{get:function(){return oe.maxTOIIterations},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxDistanceIterations",{get:function(){return oe.maxDistanceIterations},enumerable:!1,configurable:!0}),Object.defineProperty(n,"velocityThreshold",{get:function(){return oe.velocityThreshold*oe.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxLinearCorrection",{get:function(){return oe.maxLinearCorrection*oe.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxAngularCorrection",{get:function(){return oe.maxAngularCorrection},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxTranslation",{get:function(){return oe.maxTranslation*oe.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxTranslationSquared",{get:function(){return oe.maxTranslation*oe.lengthUnitsPerMeter*oe.maxTranslation*oe.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxRotation",{get:function(){return oe.maxRotation},enumerable:!1,configurable:!0}),Object.defineProperty(n,"maxRotationSquared",{get:function(){return oe.maxRotation*oe.maxRotation},enumerable:!1,configurable:!0}),Object.defineProperty(n,"baumgarte",{get:function(){return oe.baumgarte},enumerable:!1,configurable:!0}),Object.defineProperty(n,"toiBaugarte",{get:function(){return oe.toiBaugarte},enumerable:!1,configurable:!0}),Object.defineProperty(n,"timeToSleep",{get:function(){return oe.timeToSleep},enumerable:!1,configurable:!0}),Object.defineProperty(n,"linearSleepTolerance",{get:function(){return oe.linearSleepTolerance*oe.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"linearSleepToleranceSqr",{get:function(){return oe.linearSleepTolerance*oe.lengthUnitsPerMeter*oe.linearSleepTolerance*oe.lengthUnitsPerMeter},enumerable:!1,configurable:!0}),Object.defineProperty(n,"angularSleepTolerance",{get:function(){return oe.angularSleepTolerance},enumerable:!1,configurable:!0}),Object.defineProperty(n,"angularSleepToleranceSqr",{get:function(){return oe.angularSleepTolerance*oe.angularSleepTolerance},enumerable:!1,configurable:!0}),n})(),ga=(function(){function n(t){this._list=[],this._max=1/0,this._hasCreateFn=!1,this._createCount=0,this._hasAllocateFn=!1,this._allocateCount=0,this._hasReleaseFn=!1,this._releaseCount=0,this._hasDisposeFn=!1,this._disposeCount=0,this._list=[],this._max=t.max||this._max,this._createFn=t.create,this._hasCreateFn=typeof this._createFn=="function",this._allocateFn=t.allocate,this._hasAllocateFn=typeof this._allocateFn=="function",this._releaseFn=t.release,this._hasReleaseFn=typeof this._releaseFn=="function",this._disposeFn=t.dispose,this._hasDisposeFn=typeof this._disposeFn=="function"}return n.prototype.max=function(t){return typeof t=="number"?(this._max=t,this):this._max},n.prototype.size=function(){return this._list.length},n.prototype.allocate=function(){var t;return this._list.length>0?t=this._list.shift():(this._createCount++,this._hasCreateFn?t=this._createFn():t={}),this._allocateCount++,this._hasAllocateFn&&this._allocateFn(t),t},n.prototype.release=function(t){this._list.length<this._max?(this._releaseCount++,this._hasReleaseFn&&this._releaseFn(t),this._list.push(t)):(this._disposeCount++,this._hasDisposeFn&&(t=this._disposeFn(t)))},n.prototype.toString=function(){return" +"+this._createCount+" >"+this._allocateCount+" <"+this._releaseCount+" -"+this._disposeCount+" ="+this._list.length+"/"+this._max},n})(),np=Math.abs,Yi=Math.max,nv=(function(){function n(t){this.aabb=new xi,this.userData=null,this.parent=null,this.child1=null,this.child2=null,this.height=-1,this.id=t}return n.prototype.toString=function(){return this.id+": "+this.userData},n.prototype.isLeaf=function(){return this.child1==null},n})(),sp=new ga({create:function(){return new nv},release:function(n){n.userData=null,n.parent=null,n.child1=null,n.child2=null,n.height=-1,n.id=void 0}}),sv=(function(){function n(){this.inputPool=new ga({create:function(){return{}},release:function(t){}}),this.stackPool=new ga({create:function(){return[]},release:function(t){t.length=0}}),this.iteratorPool=new ga({create:function(){return new rv},release:function(t){t.close()}}),this.m_root=null,this.m_nodes={},this.m_lastProxyId=0}return n.prototype.getUserData=function(t){var e=this.m_nodes[t];return e.userData},n.prototype.getFatAABB=function(t){var e=this.m_nodes[t];return e.aabb},n.prototype.allocateNode=function(){var t=sp.allocate();return t.id=++this.m_lastProxyId,this.m_nodes[t.id]=t,t},n.prototype.freeNode=function(t){delete this.m_nodes[t.id],sp.release(t)},n.prototype.createProxy=function(t,e){var i=this.allocateNode();return i.aabb.set(t),xi.extend(i.aabb,Ct.aabbExtension),i.userData=e,i.height=0,this.insertLeaf(i),i.id},n.prototype.destroyProxy=function(t){var e=this.m_nodes[t];this.removeLeaf(e),this.freeNode(e)},n.prototype.moveProxy=function(t,e,i){var s=this.m_nodes[t];return s.aabb.contains(e)?!1:(this.removeLeaf(s),s.aabb.set(e),e=s.aabb,xi.extend(e,Ct.aabbExtension),i.x<0?e.lowerBound.x+=i.x*Ct.aabbMultiplier:e.upperBound.x+=i.x*Ct.aabbMultiplier,i.y<0?e.lowerBound.y+=i.y*Ct.aabbMultiplier:e.upperBound.y+=i.y*Ct.aabbMultiplier,this.insertLeaf(s),!0)},n.prototype.insertLeaf=function(t){if(this.m_root==null){this.m_root=t,this.m_root.parent=null;return}for(var e=t.aabb,i=this.m_root;!i.isLeaf();){var s=i.child1,r=i.child2,o=i.aabb.getPerimeter(),a=xi.combinedPerimeter(i.aabb,e),l=2*a,c=2*(a-o),h=xi.combinedPerimeter(e,s.aabb),d=h+c;if(!s.isLeaf()){var u=s.aabb.getPerimeter();d-=u}var f=xi.combinedPerimeter(e,r.aabb),p=f+c;if(!r.isLeaf()){var u=r.aabb.getPerimeter();p-=u}if(l<d&&l<p)break;d<p?i=s:i=r}var g=i,m=g.parent,_=this.allocateNode();for(_.parent=m,_.userData=null,_.aabb.combine(e,g.aabb),_.height=g.height+1,m!=null?(m.child1===g?m.child1=_:m.child2=_,_.child1=g,_.child2=t,g.parent=_,t.parent=_):(_.child1=g,_.child2=t,g.parent=_,t.parent=_,this.m_root=_),i=t.parent;i!=null;){i=this.balance(i);var s=i.child1,r=i.child2;i.height=1+Yi(s.height,r.height),i.aabb.combine(s.aabb,r.aabb),i=i.parent}},n.prototype.removeLeaf=function(t){if(t===this.m_root){this.m_root=null;return}var e=t.parent,i=e.parent,s;if(e.child1===t?s=e.child2:s=e.child1,i!=null){i.child1===e?i.child1=s:i.child2=s,s.parent=i,this.freeNode(e);for(var r=i;r!=null;){r=this.balance(r);var o=r.child1,a=r.child2;r.aabb.combine(o.aabb,a.aabb),r.height=1+Yi(o.height,a.height),r=r.parent}}else this.m_root=s,s.parent=null,this.freeNode(e)},n.prototype.balance=function(t){var e=t;if(e.isLeaf()||e.height<2)return t;var i=e.child1,s=e.child2,r=s.height-i.height;if(r>1){var o=s.child1,a=s.child2;return s.child1=e,s.parent=e.parent,e.parent=s,s.parent!=null?s.parent.child1===t?s.parent.child1=s:s.parent.child2=s:this.m_root=s,o.height>a.height?(s.child2=o,e.child2=a,a.parent=e,e.aabb.combine(i.aabb,a.aabb),s.aabb.combine(e.aabb,o.aabb),e.height=1+Yi(i.height,a.height),s.height=1+Yi(e.height,o.height)):(s.child2=a,e.child2=o,o.parent=e,e.aabb.combine(i.aabb,o.aabb),s.aabb.combine(e.aabb,a.aabb),e.height=1+Yi(i.height,o.height),s.height=1+Yi(e.height,a.height)),s}if(r<-1){var l=i.child1,c=i.child2;return i.child1=e,i.parent=e.parent,e.parent=i,i.parent!=null?i.parent.child1===e?i.parent.child1=i:i.parent.child2=i:this.m_root=i,l.height>c.height?(i.child2=l,e.child1=c,c.parent=e,e.aabb.combine(s.aabb,c.aabb),i.aabb.combine(e.aabb,l.aabb),e.height=1+Yi(s.height,c.height),i.height=1+Yi(e.height,l.height)):(i.child2=c,e.child1=l,l.parent=e,e.aabb.combine(s.aabb,l.aabb),i.aabb.combine(e.aabb,c.aabb),e.height=1+Yi(s.height,l.height),i.height=1+Yi(e.height,c.height)),i}return e},n.prototype.getHeight=function(){return this.m_root==null?0:this.m_root.height},n.prototype.getAreaRatio=function(){if(this.m_root==null)return 0;for(var t=this.m_root,e=t.aabb.getPerimeter(),i=0,s,r=this.iteratorPool.allocate().preorder(this.m_root);s=r.next();)s.height<0||(i+=s.aabb.getPerimeter());return this.iteratorPool.release(r),i/e},n.prototype.computeHeight=function(t){var e;if(typeof t<"u"?e=this.m_nodes[t]:e=this.m_root,e.isLeaf())return 0;var i=this.computeHeight(e.child1.id),s=this.computeHeight(e.child2.id);return 1+Yi(i,s)},n.prototype.validateStructure=function(t){if(t!=null){this.m_root;var e=t.child1,i=t.child2;t.isLeaf()||(this.validateStructure(e),this.validateStructure(i))}},n.prototype.validateMetrics=function(t){if(t!=null){var e=t.child1,i=t.child2;t.isLeaf()||(this.validateMetrics(e),this.validateMetrics(i))}},n.prototype.validate=function(){},n.prototype.getMaxBalance=function(){for(var t=0,e,i=this.iteratorPool.allocate().preorder(this.m_root);e=i.next();)if(!(e.height<=1)){var s=np(e.child2.height-e.child1.height);t=Yi(t,s)}return this.iteratorPool.release(i),t},n.prototype.rebuildBottomUp=function(){for(var t=[],e=0,i,s=this.iteratorPool.allocate().preorder(this.m_root);i=s.next();)i.height<0||(i.isLeaf()?(i.parent=null,t[e]=i,++e):this.freeNode(i));for(this.iteratorPool.release(s);e>1;){for(var r=1/0,o=-1,a=-1,l=0;l<e;++l)for(var c=t[l].aabb,h=l+1;h<e;++h){var d=t[h].aabb,u=xi.combinedPerimeter(c,d);u<r&&(o=l,a=h,r=u)}var f=t[o],p=t[a],g=this.allocateNode();g.child1=f,g.child2=p,g.height=1+Yi(f.height,p.height),g.aabb.combine(f.aabb,p.aabb),g.parent=null,f.parent=g,p.parent=g,t[a]=t[e-1],t[o]=g,--e}this.m_root=t[0]},n.prototype.shiftOrigin=function(t){for(var e,i=this.iteratorPool.allocate().preorder(this.m_root);e=i.next();){var s=e.aabb;s.lowerBound.x-=t.x,s.lowerBound.y-=t.y,s.upperBound.x-=t.x,s.upperBound.y-=t.y}this.iteratorPool.release(i)},n.prototype.query=function(t,e){var i=this.stackPool.allocate();for(i.push(this.m_root);i.length>0;){var s=i.pop();if(s!=null&&xi.testOverlap(s.aabb,t))if(s.isLeaf()){var r=e(s.id);if(r===!1)return}else i.push(s.child1),i.push(s.child2)}this.stackPool.release(i)},n.prototype.rayCast=function(t,e){var i=t.p1,s=t.p2,r=x.sub(s,i);r.normalize();var o=x.crossNumVec2(1,r),a=x.abs(o),l=t.maxFraction,c=new xi,h=x.combine(1-l,i,l,s);c.combinePoints(i,h);var d=this.stackPool.allocate(),u=this.inputPool.allocate();for(d.push(this.m_root);d.length>0;){var f=d.pop();if(f!=null&&xi.testOverlap(f.aabb,c)!==!1){var p=f.aabb.getCenter(),g=f.aabb.getExtents(),m=np(x.dot(o,x.sub(i,p)))-x.dot(a,g);if(!(m>0))if(f.isLeaf()){u.p1=x.clone(t.p1),u.p2=x.clone(t.p2),u.maxFraction=l;var _=e(u,f.id);if(_===0)break;_>0&&(l=_,h=x.combine(1-l,i,l,s),c.combinePoints(i,h))}else d.push(f.child1),d.push(f.child2)}}this.stackPool.release(d),this.inputPool.release(u)},n})(),rv=(function(){function n(){this.parents=[],this.states=[]}return n.prototype.preorder=function(t){return this.parents.length=0,this.parents.push(t),this.states.length=0,this.states.push(0),this},n.prototype.next=function(){for(;this.parents.length>0;){var t=this.parents.length-1,e=this.parents[t];if(this.states[t]===0)return this.states[t]=1,e;if(this.states[t]===1&&(this.states[t]=2,e.child1))return this.parents.push(e.child1),this.states.push(1),e.child1;if(this.states[t]===2&&(this.states[t]=3,e.child2))return this.parents.push(e.child2),this.states.push(1),e.child2;this.parents.pop(),this.states.pop()}},n.prototype.close=function(){this.parents.length=0},n})(),ov=Math.max,av=Math.min,lv=(function(){function n(){var t=this;this.m_tree=new sv,this.m_moveBuffer=[],this.query=function(e,i){t.m_tree.query(e,i)},this.queryCallback=function(e){if(e===t.m_queryProxyId)return!0;var i=av(e,t.m_queryProxyId),s=ov(e,t.m_queryProxyId),r=t.m_tree.getUserData(i),o=t.m_tree.getUserData(s);return t.m_callback(r,o),!0}}return n.prototype.getUserData=function(t){return this.m_tree.getUserData(t)},n.prototype.testOverlap=function(t,e){var i=this.m_tree.getFatAABB(t),s=this.m_tree.getFatAABB(e);return xi.testOverlap(i,s)},n.prototype.getFatAABB=function(t){return this.m_tree.getFatAABB(t)},n.prototype.getProxyCount=function(){return this.m_moveBuffer.length},n.prototype.getTreeHeight=function(){return this.m_tree.getHeight()},n.prototype.getTreeBalance=function(){return this.m_tree.getMaxBalance()},n.prototype.getTreeQuality=function(){return this.m_tree.getAreaRatio()},n.prototype.rayCast=function(t,e){this.m_tree.rayCast(t,e)},n.prototype.shiftOrigin=function(t){this.m_tree.shiftOrigin(t)},n.prototype.createProxy=function(t,e){var i=this.m_tree.createProxy(t,e);return this.bufferMove(i),i},n.prototype.destroyProxy=function(t){this.unbufferMove(t),this.m_tree.destroyProxy(t)},n.prototype.moveProxy=function(t,e,i){var s=this.m_tree.moveProxy(t,e,i);s&&this.bufferMove(t)},n.prototype.touchProxy=function(t){this.bufferMove(t)},n.prototype.bufferMove=function(t){this.m_moveBuffer.push(t)},n.prototype.unbufferMove=function(t){for(var e=0;e<this.m_moveBuffer.length;++e)this.m_moveBuffer[e]===t&&(this.m_moveBuffer[e]=null)},n.prototype.updatePairs=function(t){for(this.m_callback=t;this.m_moveBuffer.length>0;)if(this.m_queryProxyId=this.m_moveBuffer.pop(),this.m_queryProxyId!==null){var e=this.m_tree.getFatAABB(this.m_queryProxyId);this.m_tree.query(e,this.queryCallback)}},n})(),om=Math.sin,am=Math.cos,Yu=Math.sqrt;function $(n,t){return{x:n,y:t}}function cv(n){return{s:om(n),c:am(n)}}function _i(n,t,e){return n.x=t,n.y=e,n}function Y(n,t){return n.x=t.x,n.y=t.y,n}function Gt(n){return n.x=0,n.y=0,n}function ya(n){return n.x=-n.x,n.y=-n.y,n}function mn(n,t){return n.x+=t.x,n.y+=t.y,n}function hv(n,t,e){return n.x=t.x+e.x,n.y=t.x+e.y,n}function vs(n,t){return n.x-=t.x,n.y-=t.y,n}function ee(n,t,e){return n.x=t.x-e.x,n.y=t.y-e.y,n}function rp(n,t){return n.x*=t,n.y*=t,n}function Yt(n,t,e){return n.x=t*e.x,n.y=t*e.y,n}function In(n,t,e){return n.x+=t*e.x,n.y+=t*e.y,n}function _a(n,t,e){return n.x-=t*e.x,n.y-=t*e.y,n}function ke(n,t,e,i,s){return n.x=t*e.x+i*s.x,n.y=t*e.y+i*s.y,n}function $n(n,t,e,i,s,r,o){return n.x=t*e.x+i*s.x+r*o.x,n.y=t*e.y+i*s.y+r*o.y,n}function uv(n){var t=Yu(n.x*n.x+n.y*n.y);if(t!==0){var e=1/t;n.x*=e,n.y*=e}return t}function Pn(n){var t=Yu(n.x*n.x+n.y*n.y);if(t>0){var e=1/t;n.x*=e,n.y*=e}return n}function Tr(n,t,e){var i=e*t.y,s=-e*t.x;return n.x=i,n.y=s,n}function Zi(n,t,e){var i=-t*e.y,s=t*e.x;return n.x=i,n.y=s,n}function ae(n,t){return n.x*t.y-n.y*t.x}function ct(n,t){return n.x*t.x+n.y*t.y}function Er(n){return n.x*n.x+n.y*n.y}function lm(n,t){var e=n.x-t.x,i=n.y-t.y;return Yu(e*e+i*i)}function Cr(n,t){var e=n.x-t.x,i=n.y-t.y;return e*e+i*i}function fv(n,t){return n.c=am(t),n.s=om(t),n}function gn(n,t,e){return n.x=t.c*e.x-t.s*e.y,n.y=t.s*e.x+t.c*e.y,n}function po(n,t,e){var i=t.c*e.x+t.s*e.y,s=-t.s*e.x+t.c*e.y;return n.x=i,n.y=s,n}function dv(n,t,e,i){var s=t.c*i.x+t.s*i.y,r=-t.s*i.x+t.c*i.y,o=e.c*s-e.s*r,a=e.s*s+e.c*r;return n.x=o,n.y=a,n}function Pr(n,t,e){return{p:$(n,t),q:cv(e)}}function tc(n,t){return n.p.x=t.p.x,n.p.y=t.p.y,n.q.s=t.q.s,n.q.c=t.q.c,n}function te(n,t,e){var i=t.q.c*e.x-t.q.s*e.y+t.p.x,s=t.q.s*e.x+t.q.c*e.y+t.p.y;return n.x=i,n.y=s,n}function Ju(n,t,e){var i=e.x-t.p.x,s=e.y-t.p.y,r=t.q.c*i+t.q.s*s,o=-t.q.s*i+t.q.c*s;return n.x=r,n.y=o,n}function cm(n,t,e,i){var s=t.q.c*i.x-t.q.s*i.y+t.p.x,r=t.q.s*i.x+t.q.c*i.y+t.p.y,o=s-e.p.x,a=r-e.p.y,l=e.q.c*o+e.q.s*a,c=-e.q.s*o+e.q.c*a;return n.x=l,n.y=c,n}function hm(n,t,e){var i=t.q.c*e.q.c+t.q.s*e.q.s,s=t.q.c*e.q.s-t.q.s*e.q.c,r=t.q.c*(e.p.x-t.p.x)+t.q.s*(e.p.y-t.p.y),o=-t.q.s*(e.p.x-t.p.x)+t.q.c*(e.p.y-t.p.y);return n.q.c=i,n.q.s=s,n.p.x=r,n.p.y=o,n}var op=Math.sin,ap=Math.cos,pv=Math.atan2,et=(function(){function n(t){if(!(this instanceof n))return new n(t);typeof t=="number"?this.setAngle(t):typeof t=="object"?this.setRot(t):this.setIdentity()}return n.neo=function(t){var e=Object.create(n.prototype);return e.setAngle(t),e},n.clone=function(t){var e=Object.create(n.prototype);return e.s=t.s,e.c=t.c,e},n.identity=function(){var t=Object.create(n.prototype);return t.s=0,t.c=1,t},n.isValid=function(t){return t===null||typeof t>"u"?!1:Number.isFinite(t.s)&&Number.isFinite(t.c)},n.assert=function(t){},n.prototype.setIdentity=function(){this.s=0,this.c=1},n.prototype.set=function(t){typeof t=="object"?(this.s=t.s,this.c=t.c):(this.s=op(t),this.c=ap(t))},n.prototype.setRot=function(t){this.s=t.s,this.c=t.c},n.prototype.setAngle=function(t){this.s=op(t),this.c=ap(t)},n.prototype.getAngle=function(){return pv(this.s,this.c)},n.prototype.getXAxis=function(){return x.neo(this.c,this.s)},n.prototype.getYAxis=function(){return x.neo(-this.s,this.c)},n.mul=function(t,e){if("c"in e&&"s"in e){var i=n.identity();return i.s=t.s*e.c+t.c*e.s,i.c=t.c*e.c-t.s*e.s,i}else if("x"in e&&"y"in e)return x.neo(t.c*e.x-t.s*e.y,t.s*e.x+t.c*e.y)},n.mulRot=function(t,e){var i=n.identity();return i.s=t.s*e.c+t.c*e.s,i.c=t.c*e.c-t.s*e.s,i},n.mulVec2=function(t,e){return x.neo(t.c*e.x-t.s*e.y,t.s*e.x+t.c*e.y)},n.mulSub=function(t,e,i){var s=t.c*(e.x-i.x)-t.s*(e.y-i.y),r=t.s*(e.x-i.x)+t.c*(e.y-i.y);return x.neo(s,r)},n.mulT=function(t,e){if("c"in e&&"s"in e){var i=n.identity();return i.s=t.c*e.s-t.s*e.c,i.c=t.c*e.c+t.s*e.s,i}else if("x"in e&&"y"in e)return x.neo(t.c*e.x+t.s*e.y,-t.s*e.x+t.c*e.y)},n.mulTRot=function(t,e){var i=n.identity();return i.s=t.c*e.s-t.s*e.c,i.c=t.c*e.c+t.s*e.s,i},n.mulTVec2=function(t,e){return x.neo(t.c*e.x+t.s*e.y,-t.s*e.x+t.c*e.y)},n})(),mv=Math.atan2,lp=Math.PI,dr=$(0,0),mo=(function(){function n(){this.localCenter=x.zero(),this.c=x.zero(),this.a=0,this.alpha0=0,this.c0=x.zero(),this.a0=0}return n.prototype.recycle=function(){Gt(this.localCenter),Gt(this.c),this.a=0,this.alpha0=0,Gt(this.c0),this.a0=0},n.prototype.setTransform=function(t){te(dr,t,this.localCenter),Y(this.c,dr),Y(this.c0,dr),this.a=this.a0=mv(t.q.s,t.q.c)},n.prototype.setLocalCenter=function(t,e){Y(this.localCenter,t),te(dr,e,this.localCenter),Y(this.c,dr),Y(this.c0,dr)},n.prototype.getTransform=function(t,e){e===void 0&&(e=0),fv(t.q,(1-e)*this.a0+e*this.a),ke(t.p,1-e,this.c0,e,this.c),vs(t.p,gn(dr,t.q,this.localCenter))},n.prototype.advance=function(t){var e=(t-this.alpha0)/(1-this.alpha0);ke(this.c0,e,this.c,1-e,this.c0),this.a0=e*this.a+(1-e)*this.a0,this.alpha0=t},n.prototype.forward=function(){this.a0=this.a,Y(this.c0,this.c)},n.prototype.normalize=function(){var t=rm(this.a0,-lp,+lp);this.a-=this.a0-t,this.a0=t},n.prototype.set=function(t){Y(this.localCenter,t.localCenter),Y(this.c,t.c),this.a=t.a,this.alpha0=t.alpha0,Y(this.c0,t.c0),this.a0=t.a0},n})(),Bn=(function(){function n(t,e){if(!(this instanceof n))return new n(t,e);this.p=x.zero(),this.q=et.identity(),typeof t<"u"&&this.p.setVec2(t),typeof e<"u"&&this.q.setAngle(e)}return n.clone=function(t){var e=Object.create(n.prototype);return e.p=x.clone(t.p),e.q=et.clone(t.q),e},n.neo=function(t,e){var i=Object.create(n.prototype);return i.p=x.clone(t),i.q=et.clone(e),i},n.identity=function(){var t=Object.create(n.prototype);return t.p=x.zero(),t.q=et.identity(),t},n.prototype.setIdentity=function(){this.p.setZero(),this.q.setIdentity()},n.prototype.set=function(t,e){typeof e>"u"?(this.p.set(t.p),this.q.set(t.q)):(this.p.set(t),this.q.set(e))},n.prototype.setNum=function(t,e){this.p.setVec2(t),this.q.setAngle(e)},n.prototype.setTransform=function(t){this.p.setVec2(t.p),this.q.setRot(t.q)},n.isValid=function(t){return t===null||typeof t>"u"?!1:x.isValid(t.p)&&et.isValid(t.q)},n.assert=function(t){},n.mul=function(t,e){if(Array.isArray(e)){for(var i=[],s=0;s<e.length;s++)i[s]=n.mul(t,e[s]);return i}else{if("x"in e&&"y"in e)return n.mulVec2(t,e);if("p"in e&&"q"in e)return n.mulXf(t,e)}},n.mulAll=function(t,e){for(var i=[],s=0;s<e.length;s++)i[s]=n.mul(t,e[s]);return i},n.mulFn=function(t){return function(e){return n.mul(t,e)}},n.mulVec2=function(t,e){var i=t.q.c*e.x-t.q.s*e.y+t.p.x,s=t.q.s*e.x+t.q.c*e.y+t.p.y;return x.neo(i,s)},n.mulXf=function(t,e){var i=n.identity();return i.q=et.mulRot(t.q,e.q),i.p=x.add(et.mulVec2(t.q,e.p),t.p),i},n.mulT=function(t,e){if("x"in e&&"y"in e)return n.mulTVec2(t,e);if("p"in e&&"q"in e)return n.mulTXf(t,e)},n.mulTVec2=function(t,e){var i=e.x-t.p.x,s=e.y-t.p.y,r=t.q.c*i+t.q.s*s,o=-t.q.s*i+t.q.c*s;return x.neo(r,o)},n.mulTXf=function(t,e){var i=n.identity();return i.q.setRot(et.mulTRot(t.q,e.q)),i.p.setVec2(et.mulTVec2(t.q,x.sub(e.p,t.p))),i},n})(),_v=(function(){function n(){this.v=x.zero(),this.w=0}return n})(),um=Math.sin,fm=Math.cos,gv=(function(){function n(){this.c=x.zero(),this.a=0}return n.prototype.getTransform=function(t,e){return t.q.c=fm(this.a),t.q.s=um(this.a),t.p.x=this.c.x-(t.q.c*e.x-t.q.s*e.y),t.p.y=this.c.y-(t.q.s*e.x+t.q.c*e.y),t},n})();function Cl(n,t,e,i){return n.q.c=fm(i),n.q.s=um(i),n.p.x=e.x-(n.q.c*t.x-n.q.s*t.y),n.p.y=e.y-(n.q.s*t.x+n.q.c*t.y),n}var Br=(function(){function n(){this.style={},this.appData={}}return n.isValid=function(t){return t===null||typeof t>"u"?!1:typeof t.m_type=="string"&&typeof t.m_radius=="number"},n})(),cp=new xi,hp=new xi,up=$(0,0),vv={userData:null,friction:.2,restitution:0,density:0,isSensor:!1,filterGroupIndex:0,filterCategoryBits:1,filterMaskBits:65535},fp=(function(){function n(t,e){this.aabb=new xi,this.fixture=t,this.childIndex=e}return n})(),ec=(function(){function n(t,e,i){this.style={},this.appData={},e.shape?(i=e,e=e.shape):typeof i=="number"&&(i={density:i}),i=ji(i,vv),this.m_body=t,this.m_friction=i.friction,this.m_restitution=i.restitution,this.m_density=i.density,this.m_isSensor=i.isSensor,this.m_filterGroupIndex=i.filterGroupIndex,this.m_filterCategoryBits=i.filterCategoryBits,this.m_filterMaskBits=i.filterMaskBits,this.m_shape=e,this.m_next=null,this.m_proxies=[],this.m_proxyCount=0;for(var s=this.m_shape.getChildCount(),r=0;r<s;++r)this.m_proxies[r]=new fp(this,r);this.m_userData=i.userData,typeof i.style=="object"&&i.style!==null&&(this.style=i.style)}return n.prototype._reset=function(){var t=this.getBody(),e=t.m_world.m_broadPhase;this.destroyProxies(e),this.m_shape._reset&&this.m_shape._reset();for(var i=this.m_shape.getChildCount(),s=0;s<i;++s)this.m_proxies[s]=new fp(this,s);this.createProxies(e,t.m_xf),t.resetMassData()},n.prototype._serialize=function(){return{friction:this.m_friction,restitution:this.m_restitution,density:this.m_density,isSensor:this.m_isSensor,filterGroupIndex:this.m_filterGroupIndex,filterCategoryBits:this.m_filterCategoryBits,filterMaskBits:this.m_filterMaskBits,shape:this.m_shape}},n._deserialize=function(t,e,i){var s=i(Br,t.shape),r=s&&new n(e,s,t);return r},n.prototype.getType=function(){return this.m_shape.m_type},n.prototype.getShape=function(){return this.m_shape},n.prototype.isSensor=function(){return this.m_isSensor},n.prototype.setSensor=function(t){t!=this.m_isSensor&&(this.m_body.setAwake(!0),this.m_isSensor=t)},n.prototype.getUserData=function(){return this.m_userData},n.prototype.setUserData=function(t){this.m_userData=t},n.prototype.getBody=function(){return this.m_body},n.prototype.getNext=function(){return this.m_next},n.prototype.getDensity=function(){return this.m_density},n.prototype.setDensity=function(t){this.m_density=t},n.prototype.getFriction=function(){return this.m_friction},n.prototype.setFriction=function(t){this.m_friction=t},n.prototype.getRestitution=function(){return this.m_restitution},n.prototype.setRestitution=function(t){this.m_restitution=t},n.prototype.testPoint=function(t){return this.m_shape.testPoint(this.m_body.getTransform(),t)},n.prototype.rayCast=function(t,e,i){return this.m_shape.rayCast(t,e,this.m_body.getTransform(),i)},n.prototype.getMassData=function(t){this.m_shape.computeMass(t,this.m_density)},n.prototype.getAABB=function(t){return this.m_proxies[t].aabb},n.prototype.createProxies=function(t,e){this.m_proxyCount=this.m_shape.getChildCount();for(var i=0;i<this.m_proxyCount;++i){var s=this.m_proxies[i];this.m_shape.computeAABB(s.aabb,e,i),s.proxyId=t.createProxy(s.aabb,s)}},n.prototype.destroyProxies=function(t){for(var e=0;e<this.m_proxyCount;++e){var i=this.m_proxies[e];t.destroyProxy(i.proxyId),i.proxyId=null}this.m_proxyCount=0},n.prototype.synchronize=function(t,e,i){for(var s=0;s<this.m_proxyCount;++s){var r=this.m_proxies[s];this.m_shape.computeAABB(cp,e,r.childIndex),this.m_shape.computeAABB(hp,i,r.childIndex),r.aabb.combine(cp,hp),ee(up,i.p,e.p),t.moveProxy(r.proxyId,r.aabb,up)}},n.prototype.setFilterData=function(t){this.m_filterGroupIndex=t.groupIndex,this.m_filterCategoryBits=t.categoryBits,this.m_filterMaskBits=t.maskBits,this.refilter()},n.prototype.getFilterGroupIndex=function(){return this.m_filterGroupIndex},n.prototype.setFilterGroupIndex=function(t){this.m_filterGroupIndex=t,this.refilter()},n.prototype.getFilterCategoryBits=function(){return this.m_filterCategoryBits},n.prototype.setFilterCategoryBits=function(t){this.m_filterCategoryBits=t,this.refilter()},n.prototype.getFilterMaskBits=function(){return this.m_filterMaskBits},n.prototype.setFilterMaskBits=function(t){this.m_filterMaskBits=t,this.refilter()},n.prototype.refilter=function(){if(this.m_body!=null){for(var t=this.m_body.getContactList();t;){var e=t.contact,i=e.getFixtureA(),s=e.getFixtureB();(i==this||s==this)&&e.flagForFiltering(),t=t.next}var r=this.m_body.getWorld();if(r!=null)for(var o=r.m_broadPhase,a=0;a<this.m_proxyCount;++a)o.touchProxy(this.m_proxies[a].proxyId)}},n.prototype.shouldCollide=function(t){if(t.m_filterGroupIndex===this.m_filterGroupIndex&&t.m_filterGroupIndex!==0)return t.m_filterGroupIndex>0;var e=(t.m_filterMaskBits&this.m_filterCategoryBits)!==0,i=(t.m_filterCategoryBits&this.m_filterMaskBits)!==0,s=e&&i;return s},n})(),fo="static",dp="kinematic",Tn="dynamic",Rl=$(0,0),pr=$(0,0),Il=$(0,0),Pl=$(0,0),pp=Pr(0,0,0),yv={type:fo,position:x.zero(),angle:0,linearVelocity:x.zero(),angularVelocity:0,linearDamping:0,angularDamping:0,fixedRotation:!1,bullet:!1,gravityScale:1,allowSleep:!0,awake:!0,active:!0,userData:null},we=(function(){function n(t,e){this.style={},this.appData={},e=ji(e,yv),this.m_world=t,this.m_awakeFlag=e.awake,this.m_autoSleepFlag=e.allowSleep,this.m_bulletFlag=e.bullet,this.m_fixedRotationFlag=e.fixedRotation,this.m_activeFlag=e.active,this.m_islandFlag=!1,this.m_toiFlag=!1,this.m_userData=e.userData,this.m_type=e.type,this.m_type==Tn?(this.m_mass=1,this.m_invMass=1):(this.m_mass=0,this.m_invMass=0),this.m_I=0,this.m_invI=0,this.m_xf=Bn.identity(),this.m_xf.p.setVec2(e.position),this.m_xf.q.setAngle(e.angle),this.m_sweep=new mo,this.m_sweep.setTransform(this.m_xf),this.c_velocity=new _v,this.c_position=new gv,this.m_force=x.zero(),this.m_torque=0,this.m_linearVelocity=x.clone(e.linearVelocity),this.m_angularVelocity=e.angularVelocity,this.m_linearDamping=e.linearDamping,this.m_angularDamping=e.angularDamping,this.m_gravityScale=e.gravityScale,this.m_sleepTime=0,this.m_jointList=null,this.m_contactList=null,this.m_fixtureList=null,this.m_prev=null,this.m_next=null,this.m_destroyed=!1,typeof e.style=="object"&&e.style!==null&&(this.style=e.style)}return n.prototype._serialize=function(){for(var t=[],e=this.m_fixtureList;e;e=e.m_next)t.push(e);return{type:this.m_type,bullet:this.m_bulletFlag,position:this.m_xf.p,angle:this.m_xf.q.getAngle(),linearVelocity:this.m_linearVelocity,angularVelocity:this.m_angularVelocity,fixtures:t}},n._deserialize=function(t,e,i){var s=new n(e,t);if(t.fixtures)for(var r=t.fixtures.length-1;r>=0;r--){var o=i(ec,t.fixtures[r],s);s._addFixture(o)}return s},n.prototype.isWorldLocked=function(){return!!(this.m_world&&this.m_world.isLocked())},n.prototype.getWorld=function(){return this.m_world},n.prototype.getNext=function(){return this.m_next},n.prototype.setUserData=function(t){this.m_userData=t},n.prototype.getUserData=function(){return this.m_userData},n.prototype.getFixtureList=function(){return this.m_fixtureList},n.prototype.getJointList=function(){return this.m_jointList},n.prototype.getContactList=function(){return this.m_contactList},n.prototype.isStatic=function(){return this.m_type==fo},n.prototype.isDynamic=function(){return this.m_type==Tn},n.prototype.isKinematic=function(){return this.m_type==dp},n.prototype.setStatic=function(){return this.setType(fo),this},n.prototype.setDynamic=function(){return this.setType(Tn),this},n.prototype.setKinematic=function(){return this.setType(dp),this},n.prototype.getType=function(){return this.m_type},n.prototype.setType=function(t){if(this.isWorldLocked()!=!0&&this.m_type!=t){this.m_type=t,this.resetMassData(),this.m_type==fo&&(this.m_linearVelocity.setZero(),this.m_angularVelocity=0,this.m_sweep.forward(),this.synchronizeFixtures()),this.setAwake(!0),this.m_force.setZero(),this.m_torque=0;for(var e=this.m_contactList;e;){var i=e;e=e.next,this.m_world.destroyContact(i.contact)}this.m_contactList=null;for(var s=this.m_world.m_broadPhase,r=this.m_fixtureList;r;r=r.m_next)for(var o=0;o<r.m_proxyCount;++o)s.touchProxy(r.m_proxies[o].proxyId)}},n.prototype.isBullet=function(){return this.m_bulletFlag},n.prototype.setBullet=function(t){this.m_bulletFlag=!!t},n.prototype.isSleepingAllowed=function(){return this.m_autoSleepFlag},n.prototype.setSleepingAllowed=function(t){this.m_autoSleepFlag=!!t,this.m_autoSleepFlag==!1&&this.setAwake(!0)},n.prototype.isAwake=function(){return this.m_awakeFlag},n.prototype.setAwake=function(t){t?(this.m_awakeFlag=!0,this.m_sleepTime=0):(this.m_awakeFlag=!1,this.m_sleepTime=0,this.m_linearVelocity.setZero(),this.m_angularVelocity=0,this.m_force.setZero(),this.m_torque=0)},n.prototype.isActive=function(){return this.m_activeFlag},n.prototype.setActive=function(t){if(t!=this.m_activeFlag)if(this.m_activeFlag=!!t,this.m_activeFlag){for(var e=this.m_world.m_broadPhase,i=this.m_fixtureList;i;i=i.m_next)i.createProxies(e,this.m_xf);this.m_world.m_newFixture=!0}else{for(var e=this.m_world.m_broadPhase,i=this.m_fixtureList;i;i=i.m_next)i.destroyProxies(e);for(var s=this.m_contactList;s;){var r=s;s=s.next,this.m_world.destroyContact(r.contact)}this.m_contactList=null}},n.prototype.isFixedRotation=function(){return this.m_fixedRotationFlag},n.prototype.setFixedRotation=function(t){this.m_fixedRotationFlag!=t&&(this.m_fixedRotationFlag=!!t,this.m_angularVelocity=0,this.resetMassData())},n.prototype.getTransform=function(){return this.m_xf},n.prototype.setTransform=function(t,e){if(this.isWorldLocked()!=!0){typeof e=="number"?this.m_xf.setNum(t,e):this.m_xf.setTransform(t),this.m_sweep.setTransform(this.m_xf);for(var i=this.m_world.m_broadPhase,s=this.m_fixtureList;s;s=s.m_next)s.synchronize(i,this.m_xf,this.m_xf);this.setAwake(!0)}},n.prototype.synchronizeTransform=function(){this.m_sweep.getTransform(this.m_xf,1)},n.prototype.synchronizeFixtures=function(){this.m_sweep.getTransform(pp,0);for(var t=this.m_world.m_broadPhase,e=this.m_fixtureList;e;e=e.m_next)e.synchronize(t,pp,this.m_xf)},n.prototype.advance=function(t){this.m_sweep.advance(t),Y(this.m_sweep.c,this.m_sweep.c0),this.m_sweep.a=this.m_sweep.a0,this.m_sweep.getTransform(this.m_xf,1)},n.prototype.getPosition=function(){return this.m_xf.p},n.prototype.setPosition=function(t){this.setTransform(t,this.m_sweep.a)},n.prototype.getAngle=function(){return this.m_sweep.a},n.prototype.setAngle=function(t){this.setTransform(this.m_xf.p,t)},n.prototype.getWorldCenter=function(){return this.m_sweep.c},n.prototype.getLocalCenter=function(){return this.m_sweep.localCenter},n.prototype.getLinearVelocity=function(){return this.m_linearVelocity},n.prototype.getLinearVelocityFromWorldPoint=function(t){var e=x.sub(t,this.m_sweep.c);return x.add(this.m_linearVelocity,x.crossNumVec2(this.m_angularVelocity,e))},n.prototype.getLinearVelocityFromLocalPoint=function(t){return this.getLinearVelocityFromWorldPoint(this.getWorldPoint(t))},n.prototype.setLinearVelocity=function(t){this.m_type!=fo&&(x.dot(t,t)>0&&this.setAwake(!0),this.m_linearVelocity.setVec2(t))},n.prototype.getAngularVelocity=function(){return this.m_angularVelocity},n.prototype.setAngularVelocity=function(t){this.m_type!=fo&&(t*t>0&&this.setAwake(!0),this.m_angularVelocity=t)},n.prototype.getLinearDamping=function(){return this.m_linearDamping},n.prototype.setLinearDamping=function(t){this.m_linearDamping=t},n.prototype.getAngularDamping=function(){return this.m_angularDamping},n.prototype.setAngularDamping=function(t){this.m_angularDamping=t},n.prototype.getGravityScale=function(){return this.m_gravityScale},n.prototype.setGravityScale=function(t){this.m_gravityScale=t},n.prototype.getMass=function(){return this.m_mass},n.prototype.getInertia=function(){return this.m_I+this.m_mass*x.dot(this.m_sweep.localCenter,this.m_sweep.localCenter)},n.prototype.getMassData=function(t){t.mass=this.m_mass,t.I=this.getInertia(),Y(t.center,this.m_sweep.localCenter)},n.prototype.resetMassData=function(){if(this.m_mass=0,this.m_invMass=0,this.m_I=0,this.m_invI=0,Gt(this.m_sweep.localCenter),this.isStatic()||this.isKinematic()){Y(this.m_sweep.c0,this.m_xf.p),Y(this.m_sweep.c,this.m_xf.p),this.m_sweep.a0=this.m_sweep.a;return}Gt(pr);for(var t=this.m_fixtureList;t;t=t.m_next)if(t.m_density!=0){var e={mass:0,center:$(0,0),I:0};t.getMassData(e),this.m_mass+=e.mass,In(pr,e.mass,e.center),this.m_I+=e.I}this.m_mass>0?(this.m_invMass=1/this.m_mass,Yt(pr,this.m_invMass,pr)):(this.m_mass=1,this.m_invMass=1),this.m_I>0&&this.m_fixedRotationFlag==!1?(this.m_I-=this.m_mass*ct(pr,pr),this.m_invI=1/this.m_I):(this.m_I=0,this.m_invI=0),Y(Rl,this.m_sweep.c),this.m_sweep.setLocalCenter(pr,this.m_xf),ee(Il,this.m_sweep.c,Rl),Zi(Pl,this.m_angularVelocity,Il),mn(this.m_linearVelocity,Pl)},n.prototype.setMassData=function(t){this.isWorldLocked()!=!0&&this.m_type==Tn&&(this.m_invMass=0,this.m_I=0,this.m_invI=0,this.m_mass=t.mass,this.m_mass<=0&&(this.m_mass=1),this.m_invMass=1/this.m_mass,t.I>0&&this.m_fixedRotationFlag==!1&&(this.m_I=t.I-this.m_mass*ct(t.center,t.center),this.m_invI=1/this.m_I),Y(Rl,this.m_sweep.c),this.m_sweep.setLocalCenter(t.center,this.m_xf),ee(Il,this.m_sweep.c,Rl),Zi(Pl,this.m_angularVelocity,Il),mn(this.m_linearVelocity,Pl))},n.prototype.applyForce=function(t,e,i){i===void 0&&(i=!0),this.m_type==Tn&&(i&&this.m_awakeFlag==!1&&this.setAwake(!0),this.m_awakeFlag&&(this.m_force.add(t),this.m_torque+=x.crossVec2Vec2(x.sub(e,this.m_sweep.c),t)))},n.prototype.applyForceToCenter=function(t,e){e===void 0&&(e=!0),this.m_type==Tn&&(e&&this.m_awakeFlag==!1&&this.setAwake(!0),this.m_awakeFlag&&this.m_force.add(t))},n.prototype.applyTorque=function(t,e){e===void 0&&(e=!0),this.m_type==Tn&&(e&&this.m_awakeFlag==!1&&this.setAwake(!0),this.m_awakeFlag&&(this.m_torque+=t))},n.prototype.applyLinearImpulse=function(t,e,i){i===void 0&&(i=!0),this.m_type==Tn&&(i&&this.m_awakeFlag==!1&&this.setAwake(!0),this.m_awakeFlag&&(this.m_linearVelocity.addMul(this.m_invMass,t),this.m_angularVelocity+=this.m_invI*x.crossVec2Vec2(x.sub(e,this.m_sweep.c),t)))},n.prototype.applyAngularImpulse=function(t,e){e===void 0&&(e=!0),this.m_type==Tn&&(e&&this.m_awakeFlag==!1&&this.setAwake(!0),this.m_awakeFlag&&(this.m_angularVelocity+=this.m_invI*t))},n.prototype.shouldCollide=function(t){if(this.m_type!=Tn&&t.m_type!=Tn)return!1;for(var e=this.m_jointList;e;e=e.next)if(e.other==t&&e.joint.m_collideConnected==!1)return!1;return!0},n.prototype._addFixture=function(t){if(this.isWorldLocked()==!0)return null;if(this.m_activeFlag){var e=this.m_world.m_broadPhase;t.createProxies(e,this.m_xf)}return t.m_next=this.m_fixtureList,this.m_fixtureList=t,t.m_density>0&&this.resetMassData(),this.m_world.m_newFixture=!0,t},n.prototype.createFixture=function(t,e){if(this.isWorldLocked()==!0)return null;var i=new ec(this,t,e);return this._addFixture(i),i},n.prototype.destroyFixture=function(t){if(this.isWorldLocked()!=!0){if(this.m_fixtureList===t)this.m_fixtureList=t.m_next;else for(var e=this.m_fixtureList;e!=null;){if(e.m_next===t){e.m_next=t.m_next;break}e=e.m_next}for(var i=this.m_contactList;i;){var s=i.contact;i=i.next;var r=s.getFixtureA(),o=s.getFixtureB();(t==r||t==o)&&this.m_world.destroyContact(s)}if(this.m_activeFlag){var a=this.m_world.m_broadPhase;t.destroyProxies(a)}t.m_body=null,t.m_next=null,this.m_world.publish("remove-fixture",t),this.resetMassData()}},n.prototype.getWorldPoint=function(t){return Bn.mulVec2(this.m_xf,t)},n.prototype.getWorldVector=function(t){return et.mulVec2(this.m_xf.q,t)},n.prototype.getLocalPoint=function(t){return Bn.mulTVec2(this.m_xf,t)},n.prototype.getLocalVector=function(t){return et.mulTVec2(this.m_xf.q,t)},n.STATIC="static",n.KINEMATIC="kinematic",n.DYNAMIC="dynamic",n})(),mp=(function(){function n(){this.other=null,this.joint=null,this.prev=null,this.next=null}return n})(),Ei=(function(){function n(t,e,i){this.m_type="unknown-joint",this.m_prev=null,this.m_next=null,this.m_edgeA=new mp,this.m_edgeB=new mp,this.m_islandFlag=!1,this.style={},this.appData={},e="bodyA"in t?t.bodyA:e,i="bodyB"in t?t.bodyB:i,this.m_bodyA=e,this.m_bodyB=i,this.m_collideConnected=!!t.collideConnected,this.m_userData=t.userData,typeof t.style=="object"&&t.style!==null&&(this.style=t.style)}return n.prototype.isActive=function(){return this.m_bodyA.isActive()&&this.m_bodyB.isActive()},n.prototype.getType=function(){return this.m_type},n.prototype.getBodyA=function(){return this.m_bodyA},n.prototype.getBodyB=function(){return this.m_bodyB},n.prototype.getNext=function(){return this.m_next},n.prototype.getUserData=function(){return this.m_userData},n.prototype.setUserData=function(t){this.m_userData=t},n.prototype.getCollideConnected=function(){return this.m_collideConnected},n.prototype.shiftOrigin=function(t){},n.prototype._resetAnchors=function(t){return this._reset(t)},n})(),We={gjkCalls:0,gjkIters:0,gjkMaxIters:0,toiTime:0,toiMaxTime:0,toiCalls:0,toiIters:0,toiMaxIters:0,toiRootIters:0,toiMaxRootIters:0,toString:function(n){n=typeof n=="string"?n:`
`;var t="";for(var e in this)typeof this[e]!="function"&&typeof this[e]!="object"&&(t+=e+": "+this[e]+n);return t}},xv=function(){return Date.now()},bv=function(n){return Date.now()-n},_p={now:xv,diff:bv},Mv=Math.max,Bl=$(0,0),Ll=$(0,0),Ji=$(0,0),Dl=$(0,0),Cu=$(0,0),Av=$(0,0),Sv=$(0,0);We.gjkCalls=0;We.gjkIters=0;We.gjkMaxIters=0;var $u=(function(){function n(){this.proxyA=new Rr,this.proxyB=new Rr,this.transformA=Bn.identity(),this.transformB=Bn.identity(),this.useRadii=!1}return n.prototype.recycle=function(){this.proxyA.recycle(),this.proxyB.recycle(),this.transformA.setIdentity(),this.transformB.setIdentity(),this.useRadii=!1},n})(),Zu=(function(){function n(){this.pointA=$(0,0),this.pointB=$(0,0),this.distance=0,this.iterations=0}return n.prototype.recycle=function(){Gt(this.pointA),Gt(this.pointB),this.distance=0,this.iterations=0},n})(),Ku=(function(){function n(){this.metric=0,this.indexA=[],this.indexB=[],this.count=0}return n.prototype.recycle=function(){this.metric=0,this.indexA.length=0,this.indexB.length=0,this.count=0},n})(),Lr=function(n,t,e){++We.gjkCalls;var i=e.proxyA,s=e.proxyB,r=e.transformA,o=e.transformB;En.recycle(),En.readCache(t,i,r,s,o);for(var a=En.m_v,l=Ct.maxDistanceIterations,c=[],h=[],d=0,u=0;u<l;){d=En.m_count;for(var f=0;f<d;++f)c[f]=a[f].indexA,h[f]=a[f].indexB;if(En.solve(),En.m_count===3)break;var p=En.getSearchDirection();if(Er(p)<Fi*Fi)break;var g=a[En.m_count];g.indexA=i.getSupport(po(Bl,r.q,Yt(Bl,-1,p))),te(g.wA,r,i.getVertex(g.indexA)),g.indexB=s.getSupport(po(Bl,o.q,p)),te(g.wB,o,s.getVertex(g.indexB)),ee(g.w,g.wB,g.wA),++u,++We.gjkIters;for(var m=!1,f=0;f<d;++f)if(g.indexA===c[f]&&g.indexB===h[f]){m=!0;break}if(m)break;++En.m_count}if(We.gjkMaxIters=Mv(We.gjkMaxIters,u),En.getWitnessPoints(n.pointA,n.pointB),n.distance=lm(n.pointA,n.pointB),n.iterations=u,En.writeCache(t),e.useRadii){var _=i.m_radius,y=s.m_radius;if(n.distance>_+y&&n.distance>Fi)n.distance-=_+y,ee(Ll,n.pointB,n.pointA),Pn(Ll),In(n.pointA,_,Ll),_a(n.pointB,y,Ll);else{var A=ee(Bl,n.pointA,n.pointB);Y(n.pointA,A),Y(n.pointB,A),n.distance=0}}},Rr=(function(){function n(){this.m_vertices=[],this.m_count=0,this.m_radius=0}return n.prototype.recycle=function(){this.m_vertices.length=0,this.m_count=0,this.m_radius=0},n.prototype.getVertexCount=function(){return this.m_count},n.prototype.getVertex=function(t){return this.m_vertices[t]},n.prototype.getSupport=function(t){for(var e=-1,i=-1/0,s=0;s<this.m_count;++s){var r=ct(this.m_vertices[s],t);r>i&&(e=s,i=r)}return e},n.prototype.getSupportVertex=function(t){return this.m_vertices[this.getSupport(t)]},n.prototype.set=function(t,e){t.computeDistanceProxy(this,e)},n.prototype.setVertices=function(t,e,i){this.m_vertices=t,this.m_count=e,this.m_radius=i},n})(),Ru=(function(){function n(){this.wA=$(0,0),this.indexA=0,this.wB=$(0,0),this.indexB=0,this.w=$(0,0),this.a=0}return n.prototype.recycle=function(){this.indexA=0,this.indexB=0,Gt(this.wA),Gt(this.wB),Gt(this.w),this.a=0},n.prototype.set=function(t){this.indexA=t.indexA,this.indexB=t.indexB,Y(this.wA,t.wA),Y(this.wB,t.wB),Y(this.w,t.w),this.a=t.a},n})(),Nl=$(0,0),oa=$(0,0),wv=(function(){function n(){this.m_v1=new Ru,this.m_v2=new Ru,this.m_v3=new Ru,this.m_v=[this.m_v1,this.m_v2,this.m_v3]}return n.prototype.recycle=function(){this.m_v1.recycle(),this.m_v2.recycle(),this.m_v3.recycle(),this.m_count=0},n.prototype.toString=function(){return this.m_count===3?["+"+this.m_count,this.m_v1.a,this.m_v1.wA.x,this.m_v1.wA.y,this.m_v1.wB.x,this.m_v1.wB.y,this.m_v2.a,this.m_v2.wA.x,this.m_v2.wA.y,this.m_v2.wB.x,this.m_v2.wB.y,this.m_v3.a,this.m_v3.wA.x,this.m_v3.wA.y,this.m_v3.wB.x,this.m_v3.wB.y].toString():this.m_count===2?["+"+this.m_count,this.m_v1.a,this.m_v1.wA.x,this.m_v1.wA.y,this.m_v1.wB.x,this.m_v1.wB.y,this.m_v2.a,this.m_v2.wA.x,this.m_v2.wA.y,this.m_v2.wB.x,this.m_v2.wB.y].toString():this.m_count===1?["+"+this.m_count,this.m_v1.a,this.m_v1.wA.x,this.m_v1.wA.y,this.m_v1.wB.x,this.m_v1.wB.y].toString():"+"+this.m_count},n.prototype.readCache=function(t,e,i,s,r){this.m_count=t.count;for(var o=0;o<this.m_count;++o){var a=this.m_v[o];a.indexA=t.indexA[o],a.indexB=t.indexB[o];var l=e.getVertex(a.indexA),c=s.getVertex(a.indexB);te(a.wA,i,l),te(a.wB,r,c),ee(a.w,a.wB,a.wA),a.a=0}if(this.m_count>1){var h=t.metric,d=this.getMetric();(d<.5*h||2*h<d||d<Fi)&&(this.m_count=0)}if(this.m_count===0){var a=this.m_v[0];a.indexA=0,a.indexB=0;var l=e.getVertex(0),c=s.getVertex(0);te(a.wA,i,l),te(a.wB,r,c),ee(a.w,a.wB,a.wA),a.a=1,this.m_count=1}},n.prototype.writeCache=function(t){t.metric=this.getMetric(),t.count=this.m_count;for(var e=0;e<this.m_count;++e)t.indexA[e]=this.m_v[e].indexA,t.indexB[e]=this.m_v[e].indexB},n.prototype.getSearchDirection=function(){var t=this.m_v1,e=this.m_v2;switch(this.m_count){case 1:return _i(Nl,-t.w.x,-t.w.y);case 2:{ee(Ji,e.w,t.w);var i=-ae(Ji,t.w);return i>0?_i(Nl,-Ji.y,Ji.x):_i(Nl,Ji.y,-Ji.x)}default:return Gt(Nl)}},n.prototype.getClosestPoint=function(){var t=this.m_v1,e=this.m_v2;switch(this.m_count){case 0:return Gt(oa);case 1:return Y(oa,t.w);case 2:return ke(oa,t.a,t.w,e.a,e.w);case 3:return Gt(oa);default:return Gt(oa)}},n.prototype.getWitnessPoints=function(t,e){var i=this.m_v1,s=this.m_v2,r=this.m_v3;switch(this.m_count){case 0:break;case 1:Y(t,i.wA),Y(e,i.wB);break;case 2:ke(t,i.a,i.wA,s.a,s.wA),ke(e,i.a,i.wB,s.a,s.wB);break;case 3:$n(t,i.a,i.wA,s.a,s.wA,r.a,r.wA),Y(e,t);break}},n.prototype.getMetric=function(){switch(this.m_count){case 0:return 0;case 1:return 0;case 2:return lm(this.m_v1.w,this.m_v2.w);case 3:return ae(ee(Av,this.m_v2.w,this.m_v1.w),ee(Sv,this.m_v3.w,this.m_v1.w));default:return 0}},n.prototype.solve=function(){switch(this.m_count){case 1:break;case 2:this.solve2();break;case 3:this.solve3();break}},n.prototype.solve2=function(){var t=this.m_v1.w,e=this.m_v2.w;ee(Ji,e,t);var i=-ct(t,Ji);if(i<=0){this.m_v1.a=1,this.m_count=1;return}var s=ct(e,Ji);if(s<=0){this.m_v2.a=1,this.m_count=1,this.m_v1.set(this.m_v2);return}var r=1/(s+i);this.m_v1.a=s*r,this.m_v2.a=i*r,this.m_count=2},n.prototype.solve3=function(){var t=this.m_v1.w,e=this.m_v2.w,i=this.m_v3.w;ee(Ji,e,t);var s=ct(t,Ji),r=ct(e,Ji),o=r,a=-s;ee(Dl,i,t);var l=ct(t,Dl),c=ct(i,Dl),h=c,d=-l;ee(Cu,i,e);var u=ct(e,Cu),f=ct(i,Cu),p=f,g=-u,m=ae(Ji,Dl),_=m*ae(e,i),y=m*ae(i,t),A=m*ae(t,e);if(a<=0&&d<=0){this.m_v1.a=1,this.m_count=1;return}if(o>0&&a>0&&A<=0){var M=1/(o+a);this.m_v1.a=o*M,this.m_v2.a=a*M,this.m_count=2;return}if(h>0&&d>0&&y<=0){var w=1/(h+d);this.m_v1.a=h*w,this.m_v3.a=d*w,this.m_count=2,this.m_v2.set(this.m_v3);return}if(o<=0&&g<=0){this.m_v2.a=1,this.m_count=1,this.m_v1.set(this.m_v2);return}if(h<=0&&p<=0){this.m_v3.a=1,this.m_count=1,this.m_v1.set(this.m_v3);return}if(p>0&&g>0&&_<=0){var S=1/(p+g);this.m_v2.a=p*S,this.m_v3.a=g*S,this.m_count=2,this.m_v1.set(this.m_v3);return}var v=1/(_+y+A);this.m_v1.a=_*v,this.m_v2.a=y*v,this.m_v3.a=A*v,this.m_count=3},n})(),En=new wv,mr=new $u,gp=new Ku,Iu=new Zu,dm=function(n,t,e,i,s,r){return mr.recycle(),mr.proxyA.set(n,t),mr.proxyB.set(e,i),tc(mr.transformA,s),tc(mr.transformB,r),mr.useRadii=!0,Iu.recycle(),gp.recycle(),Lr(Iu,gp,mr),Iu.distance<10*Fi};Lr.testOverlap=dm;Lr.Input=$u;Lr.Output=Zu;Lr.Proxy=Rr;Lr.Cache=Ku;var BS=(function(){function n(){this.proxyA=new Rr,this.proxyB=new Rr,this.transformA=Bn.identity(),this.transformB=Bn.identity(),this.translationB=x.zero()}return n.prototype.recycle=function(){this.proxyA.recycle(),this.proxyB.recycle(),this.transformA.setIdentity(),this.transformB.setIdentity(),Gt(this.translationB)},n})();var Tv=Math.abs,Fl=Math.max,pm=(function(){function n(){this.proxyA=new Rr,this.proxyB=new Rr,this.sweepA=new mo,this.sweepB=new mo}return n.prototype.recycle=function(){this.proxyA.recycle(),this.proxyB.recycle(),this.sweepA.recycle(),this.sweepB.recycle(),this.tMax=-1},n})(),_n;(function(n){n[n.e_unset=-1]="e_unset",n[n.e_unknown=0]="e_unknown",n[n.e_failed=1]="e_failed",n[n.e_overlapped=2]="e_overlapped",n[n.e_touching=3]="e_touching",n[n.e_separated=4]="e_separated"})(_n||(_n={}));var mm=(function(){function n(){this.state=_n.e_unset,this.t=-1}return n.prototype.recycle=function(){this.state=_n.e_unset,this.t=-1},n})();We.toiTime=0;We.toiMaxTime=0;We.toiCalls=0;We.toiIters=0;We.toiMaxIters=0;We.toiRootIters=0;We.toiMaxRootIters=0;var Qr=new $u,Pu=new Zu,Bu=new Ku,Gi=Pr(0,0,0),Hi=Pr(0,0,0),aa=$(0,0),Wn=$(0,0),un=$(0,0),ki=$(0,0),Ul=$(0,0),Ol=$(0,0),Vl=$(0,0),zl=$(0,0),ju=function(n,t){var e=_p.now();++We.toiCalls,n.state=_n.e_unknown,n.t=t.tMax;var i=t.proxyA,s=t.proxyB,r=t.sweepA,o=t.sweepB;r.normalize(),o.normalize();var a=t.tMax,l=i.m_radius+s.m_radius,c=Fl(Ct.linearSlop,l-3*Ct.linearSlop),h=.25*Ct.linearSlop,d=0,u=Ct.maxTOIIterations,f=0;for(Bu.recycle(),Qr.proxyA.setVertices(i.m_vertices,i.m_count,i.m_radius),Qr.proxyB.setVertices(s.m_vertices,s.m_count,s.m_radius),Qr.useRadii=!1;;){if(r.getTransform(Gi,d),o.getTransform(Hi,d),tc(Qr.transformA,Gi),tc(Qr.transformB,Hi),Lr(Pu,Bu,Qr),Pu.distance<=0){n.state=_n.e_overlapped,n.t=0;break}if(Pu.distance<c+h){n.state=_n.e_touching,n.t=d;break}la.initialize(Bu,i,r,s,o,d);for(var p=!1,g=a,m=0;;){var _=la.findMinSeparation(g);if(_>c+h){n.state=_n.e_separated,n.t=a,p=!0;break}if(_>c-h){d=g;break}var y=la.evaluate(d);if(y<c-h){n.state=_n.e_failed,n.t=d,p=!0;break}if(y<=c+h){n.state=_n.e_touching,n.t=d,p=!0;break}for(var A=0,M=d,w=g;;){var S=void 0;A&1?S=M+(c-y)*(w-M)/(_-y):S=.5*(M+w),++A,++We.toiRootIters;var v=la.evaluate(S);if(Tv(v-c)<h){g=S;break}if(v>c?(M=S,y=v):(w=S,_=v),A===50)break}if(We.toiMaxRootIters=Fl(We.toiMaxRootIters,A),++m,m===Ct.maxPolygonVertices)break}if(++f,++We.toiIters,p)break;if(f===u){n.state=_n.e_failed,n.t=d;break}}We.toiMaxIters=Fl(We.toiMaxIters,f);var b=_p.diff(e);We.toiMaxTime=Fl(We.toiMaxTime,b),We.toiTime+=b,la.recycle()},Zn;(function(n){n[n.e_unset=-1]="e_unset",n[n.e_points=1]="e_points",n[n.e_faceA=2]="e_faceA",n[n.e_faceB=3]="e_faceB"})(Zn||(Zn={}));var Ev=(function(){function n(){this.m_proxyA=null,this.m_proxyB=null,this.m_sweepA=null,this.m_sweepB=null,this.m_type=Zn.e_unset,this.m_localPoint=$(0,0),this.m_axis=$(0,0),this.indexA=-1,this.indexB=-1}return n.prototype.recycle=function(){this.m_proxyA=null,this.m_proxyB=null,this.m_sweepA=null,this.m_sweepB=null,this.m_type=Zn.e_unset,Gt(this.m_localPoint),Gt(this.m_axis),this.indexA=-1,this.indexB=-1},n.prototype.initialize=function(t,e,i,s,r,o){var a=t.count;if(this.m_proxyA=e,this.m_proxyB=s,this.m_sweepA=i,this.m_sweepB=r,this.m_sweepA.getTransform(Gi,o),this.m_sweepB.getTransform(Hi,o),a===1){this.m_type=Zn.e_points;var l=this.m_proxyA.getVertex(t.indexA[0]),c=this.m_proxyB.getVertex(t.indexB[0]);te(Wn,Gi,l),te(un,Hi,c),ee(this.m_axis,un,Wn);var h=uv(this.m_axis);return h}else if(t.indexA[0]===t.indexA[1]){this.m_type=Zn.e_faceB;var d=s.getVertex(t.indexB[0]),u=s.getVertex(t.indexB[1]);Tr(this.m_axis,ee(aa,u,d),1),Pn(this.m_axis),gn(ki,Hi.q,this.m_axis),ke(this.m_localPoint,.5,d,.5,u),te(un,Hi,this.m_localPoint);var f=e.getVertex(t.indexA[0]),p=Bn.mulVec2(Gi,f),h=ct(p,ki)-ct(un,ki);return h<0&&(ya(this.m_axis),h=-h),h}else{this.m_type=Zn.e_faceA;var g=this.m_proxyA.getVertex(t.indexA[0]),m=this.m_proxyA.getVertex(t.indexA[1]);Tr(this.m_axis,ee(aa,m,g),1),Pn(this.m_axis),gn(ki,Gi.q,this.m_axis),ke(this.m_localPoint,.5,g,.5,m),te(Wn,Gi,this.m_localPoint);var _=this.m_proxyB.getVertex(t.indexB[0]);te(un,Hi,_);var h=ct(un,ki)-ct(Wn,ki);return h<0&&(ya(this.m_axis),h=-h),h}},n.prototype.compute=function(t,e){switch(this.m_sweepA.getTransform(Gi,e),this.m_sweepB.getTransform(Hi,e),this.m_type){case Zn.e_points:{t&&(po(Ul,Gi.q,this.m_axis),po(Ol,Hi.q,Yt(aa,-1,this.m_axis)),this.indexA=this.m_proxyA.getSupport(Ul),this.indexB=this.m_proxyB.getSupport(Ol)),Y(Vl,this.m_proxyA.getVertex(this.indexA)),Y(zl,this.m_proxyB.getVertex(this.indexB)),te(Wn,Gi,Vl),te(un,Hi,zl);var i=ct(un,this.m_axis)-ct(Wn,this.m_axis);return i}case Zn.e_faceA:{gn(ki,Gi.q,this.m_axis),te(Wn,Gi,this.m_localPoint),t&&(po(Ol,Hi.q,Yt(aa,-1,ki)),this.indexA=-1,this.indexB=this.m_proxyB.getSupport(Ol)),Y(zl,this.m_proxyB.getVertex(this.indexB)),te(un,Hi,zl);var i=ct(un,ki)-ct(Wn,ki);return i}case Zn.e_faceB:{gn(ki,Hi.q,this.m_axis),te(un,Hi,this.m_localPoint),t&&(po(Ul,Gi.q,Yt(aa,-1,ki)),this.indexB=-1,this.indexA=this.m_proxyA.getSupport(Ul)),Y(Vl,this.m_proxyA.getVertex(this.indexA)),te(Wn,Gi,Vl);var i=ct(Wn,ki)-ct(un,ki);return i}default:return t&&(this.indexA=-1,this.indexB=-1),0}},n.prototype.findMinSeparation=function(t){return this.compute(!0,t)},n.prototype.evaluate=function(t){return this.compute(!1,t)},n})(),la=new Ev;ju.Input=pm;ju.Output=mm;var vp=Math.abs,yp=Math.sqrt,kl=Math.min,Qu=(function(){function n(){this.dt=0,this.inv_dt=0,this.velocityIterations=0,this.positionIterations=0,this.warmStarting=!1,this.blockSolve=!0,this.inv_dt0=0,this.dtRatio=1}return n.prototype.reset=function(t){this.dt>0&&(this.inv_dt0=this.inv_dt),this.dt=t,this.inv_dt=t==0?0:1/t,this.dtRatio=t*this.inv_dt0},n})(),to=new Qu,us=$(0,0),yi=$(0,0),Gl=$(0,0),eo=new pm,Lu=new mm,xp=new mo,bp=new mo,Mp=new mo,Cv=(function(){function n(t){this.contact=t,this.normals=[],this.tangents=[]}return n.prototype.recycle=function(){this.normals.length=0,this.tangents.length=0},Object.defineProperty(n.prototype,"normalImpulses",{get:function(){var t=this.contact,e=this.normals;e.length=0;for(var i=0;i<t.v_points.length;++i)e.push(t.v_points[i].normalImpulse);return e},enumerable:!1,configurable:!0}),Object.defineProperty(n.prototype,"tangentImpulses",{get:function(){var t=this.contact,e=this.tangents;e.length=0;for(var i=0;i<t.v_points.length;++i)e.push(t.v_points[i].tangentImpulse);return e},enumerable:!1,configurable:!0}),n})(),_m=(function(){function n(t){this.m_world=t,this.m_stack=[],this.m_bodies=[],this.m_contacts=[],this.m_joints=[]}return n.prototype.clear=function(){this.m_stack.length=0,this.m_bodies.length=0,this.m_contacts.length=0,this.m_joints.length=0},n.prototype.addBody=function(t){this.m_bodies.push(t)},n.prototype.addContact=function(t){this.m_contacts.push(t)},n.prototype.addJoint=function(t){this.m_joints.push(t)},n.prototype.solveWorld=function(t){for(var e=this.m_world,i=e.m_bodyList;i;i=i.m_next)i.m_islandFlag=!1;for(var s=e.m_contactList;s;s=s.m_next)s.m_islandFlag=!1;for(var r=e.m_jointList;r;r=r.m_next)r.m_islandFlag=!1;for(var o=this.m_stack,a=e.m_bodyList;a;a=a.m_next)if(!a.m_islandFlag&&!(a.isAwake()==!1||a.isActive()==!1)&&!a.isStatic()){for(this.clear(),o.push(a),a.m_islandFlag=!0;o.length>0;){var i=o.pop();if(this.addBody(i),i.m_awakeFlag=!0,!i.isStatic()){for(var l=i.m_contactList;l;l=l.next){var c=l.contact;if(!c.m_islandFlag&&!(c.isEnabled()==!1||c.isTouching()==!1)){var h=c.m_fixtureA.m_isSensor,d=c.m_fixtureB.m_isSensor;if(!(h||d)){this.addContact(c),c.m_islandFlag=!0;var u=l.other;u.m_islandFlag||(o.push(u),u.m_islandFlag=!0)}}}for(var f=i.m_jointList;f;f=f.next)if(f.joint.m_islandFlag!=!0){var u=f.other;u.isActive()!=!1&&(this.addJoint(f.joint),f.joint.m_islandFlag=!0,!u.m_islandFlag&&(o.push(u),u.m_islandFlag=!0))}}}this.solveIsland(t);for(var p=0;p<this.m_bodies.length;++p){var i=this.m_bodies[p];i.isStatic()&&(i.m_islandFlag=!1)}}},n.prototype.solveIsland=function(t){for(var e=this.m_world,i=e.m_gravity,s=e.m_allowSleep,r=t.dt,o=0;o<this.m_bodies.length;++o){var a=this.m_bodies[o];Y(us,a.m_sweep.c);var l=a.m_sweep.a;Y(yi,a.m_linearVelocity);var c=a.m_angularVelocity;Y(a.m_sweep.c0,a.m_sweep.c),a.m_sweep.a0=a.m_sweep.a,a.isDynamic()&&(In(yi,r*a.m_gravityScale,i),In(yi,r*a.m_invMass,a.m_force),c+=r*a.m_invI*a.m_torque,Yt(yi,1/(1+r*a.m_linearDamping),yi),c*=1/(1+r*a.m_angularDamping)),Y(a.c_position.c,us),a.c_position.a=l,Y(a.c_velocity.v,yi),a.c_velocity.w=c}for(var o=0;o<this.m_contacts.length;++o){var h=this.m_contacts[o];h.initConstraint(t)}for(var o=0;o<this.m_contacts.length;++o){var h=this.m_contacts[o];h.initVelocityConstraint(t)}if(t.warmStarting)for(var o=0;o<this.m_contacts.length;++o){var h=this.m_contacts[o];h.warmStartConstraint(t)}for(var o=0;o<this.m_joints.length;++o){var d=this.m_joints[o];d.initVelocityConstraints(t)}for(var o=0;o<t.velocityIterations;++o){for(var u=0;u<this.m_joints.length;++u){var d=this.m_joints[u];d.solveVelocityConstraints(t)}for(var u=0;u<this.m_contacts.length;++u){var h=this.m_contacts[u];h.solveVelocityConstraint(t)}}for(var o=0;o<this.m_contacts.length;++o){var h=this.m_contacts[o];h.storeConstraintImpulses(t)}for(var o=0;o<this.m_bodies.length;++o){var a=this.m_bodies[o];Y(us,a.c_position.c);var l=a.c_position.a;Y(yi,a.c_velocity.v);var c=a.c_velocity.w;Yt(Gl,r,yi);var f=Er(Gl);if(f>Ct.maxTranslationSquared){var p=Ct.maxTranslation/yp(f);rp(yi,p)}var g=r*c;if(g*g>Ct.maxRotationSquared){var p=Ct.maxRotation/vp(g);c*=p}In(us,r,yi),l+=r*c,Y(a.c_position.c,us),a.c_position.a=l,Y(a.c_velocity.v,yi),a.c_velocity.w=c}for(var m=!1,o=0;o<t.positionIterations;++o){for(var _=0,u=0;u<this.m_contacts.length;++u){var h=this.m_contacts[u],y=h.solvePositionConstraint(t);_=kl(_,y)}for(var A=_>=-3*Ct.linearSlop,M=!0,u=0;u<this.m_joints.length;++u){var d=this.m_joints[u],w=d.solvePositionConstraints(t);M=M&&w}if(A&&M){m=!0;break}}for(var o=0;o<this.m_bodies.length;++o){var a=this.m_bodies[o];Y(a.m_sweep.c,a.c_position.c),a.m_sweep.a=a.c_position.a,Y(a.m_linearVelocity,a.c_velocity.v),a.m_angularVelocity=a.c_velocity.w,a.synchronizeTransform()}if(this.postSolveIsland(),s){for(var S=1/0,v=Ct.linearSleepToleranceSqr,b=Ct.angularSleepToleranceSqr,o=0;o<this.m_bodies.length;++o){var a=this.m_bodies[o];a.isStatic()||(a.m_autoSleepFlag==!1||a.m_angularVelocity*a.m_angularVelocity>b||Er(a.m_linearVelocity)>v?(a.m_sleepTime=0,S=0):(a.m_sleepTime+=r,S=kl(S,a.m_sleepTime)))}if(S>=Ct.timeToSleep&&m)for(var o=0;o<this.m_bodies.length;++o){var a=this.m_bodies[o];a.setAwake(!1)}}},n.prototype.solveWorldTOI=function(t){var e=this.m_world;if(e.m_stepComplete){for(var i=e.m_bodyList;i;i=i.m_next)i.m_islandFlag=!1,i.m_sweep.alpha0=0;for(var s=e.m_contactList;s;s=s.m_next)s.m_toiFlag=!1,s.m_islandFlag=!1,s.m_toiCount=0,s.m_toi=1}for(;;){for(var r=null,o=1,a=e.m_contactList;a;a=a.m_next)if(a.isEnabled()!=!1&&!(a.m_toiCount>Ct.maxSubSteps)){var l=1;if(a.m_toiFlag)l=a.m_toi;else{var c=a.getFixtureA(),h=a.getFixtureB();if(c.isSensor()||h.isSensor())continue;var d=c.getBody(),u=h.getBody(),f=d.isAwake()&&!d.isStatic(),p=u.isAwake()&&!u.isStatic();if(f==!1&&p==!1)continue;var g=d.isBullet()||!d.isDynamic(),m=u.isBullet()||!u.isDynamic();if(g==!1&&m==!1)continue;var _=d.m_sweep.alpha0;d.m_sweep.alpha0<u.m_sweep.alpha0?(_=u.m_sweep.alpha0,d.m_sweep.advance(_)):u.m_sweep.alpha0<d.m_sweep.alpha0&&(_=d.m_sweep.alpha0,u.m_sweep.advance(_));var y=a.getChildIndexA(),A=a.getChildIndexB();eo.proxyA.set(c.getShape(),y),eo.proxyB.set(h.getShape(),A),eo.sweepA.set(d.m_sweep),eo.sweepB.set(u.m_sweep),eo.tMax=1,ju(Lu,eo);var M=Lu.t;Lu.state==_n.e_touching?l=kl(_+(1-_)*M,1):l=1,a.m_toi=l,a.m_toiFlag=!0}l<o&&(r=a,o=l)}if(r==null||1-10*Fi<o){e.m_stepComplete=!0;break}var w=r.getFixtureA(),S=r.getFixtureB(),v=w.getBody(),b=S.getBody();if(bp.set(v.m_sweep),Mp.set(b.m_sweep),v.advance(o),b.advance(o),r.update(e),r.m_toiFlag=!1,++r.m_toiCount,r.isEnabled()==!1||r.isTouching()==!1){r.setEnabled(!1),v.m_sweep.set(bp),b.m_sweep.set(Mp),v.synchronizeTransform(),b.synchronizeTransform();continue}v.setAwake(!0),b.setAwake(!0),this.clear(),this.addBody(v),this.addBody(b),this.addContact(r),v.m_islandFlag=!0,b.m_islandFlag=!0,r.m_islandFlag=!0;for(var I=[v,b],C=0;C<I.length;++C){var R=I[C];if(R.isDynamic())for(var L=R.m_contactList;L;L=L.next){var B=L.contact;if(!B.m_islandFlag){var U=L.other;if(!(U.isDynamic()&&!R.isBullet()&&!U.isBullet())){var k=B.m_fixtureA.m_isSensor,N=B.m_fixtureB.m_isSensor;if(!(k||N)){if(xp.set(U.m_sweep),U.m_islandFlag==!1&&U.advance(o),B.update(e),B.isEnabled()==!1||B.isTouching()==!1){U.m_sweep.set(xp),U.synchronizeTransform();continue}B.m_islandFlag=!0,this.addContact(B),!U.m_islandFlag&&(U.m_islandFlag=!0,U.isStatic()||U.setAwake(!0),this.addBody(U))}}}}}to.reset((1-o)*t.dt),to.dtRatio=1,to.positionIterations=20,to.velocityIterations=t.velocityIterations,to.warmStarting=!1,this.solveIslandTOI(to,v,b);for(var C=0;C<this.m_bodies.length;++C){var R=this.m_bodies[C];if(R.m_islandFlag=!1,!!R.isDynamic()){R.synchronizeFixtures();for(var L=R.m_contactList;L;L=L.next)L.contact.m_toiFlag=!1,L.contact.m_islandFlag=!1}}if(e.findNewContacts(),e.m_subStepping){e.m_stepComplete=!1;break}}},n.prototype.solveIslandTOI=function(t,e,i){for(var h=0;h<this.m_bodies.length;++h){var s=this.m_bodies[h];Y(s.c_position.c,s.m_sweep.c),s.c_position.a=s.m_sweep.a,Y(s.c_velocity.v,s.m_linearVelocity),s.c_velocity.w=s.m_angularVelocity}for(var h=0;h<this.m_contacts.length;++h){var r=this.m_contacts[h];r.initConstraint(t)}for(var h=0;h<t.positionIterations;++h){for(var o=0,a=0;a<this.m_contacts.length;++a){var r=this.m_contacts[a],l=r.solvePositionConstraintTOI(t,e,i);o=kl(o,l)}var c=o>=-1.5*Ct.linearSlop;if(c)break}var h;Y(e.m_sweep.c0,e.c_position.c),e.m_sweep.a0=e.c_position.a,Y(i.m_sweep.c0,i.c_position.c),i.m_sweep.a0=i.c_position.a;for(var h=0;h<this.m_contacts.length;++h){var r=this.m_contacts[h];r.initVelocityConstraint(t)}for(var h=0;h<t.velocityIterations;++h)for(var a=0;a<this.m_contacts.length;++a){var r=this.m_contacts[a];r.solveVelocityConstraint(t)}for(var d=t.dt,h=0;h<this.m_bodies.length;++h){var s=this.m_bodies[h];Y(us,s.c_position.c);var u=s.c_position.a;Y(yi,s.c_velocity.v);var f=s.c_velocity.w;Yt(Gl,d,yi);var p=Er(Gl);if(p>Ct.maxTranslationSquared){var g=Ct.maxTranslation/yp(p);rp(yi,g)}var m=d*f;if(m*m>Ct.maxRotationSquared){var g=Ct.maxRotation/vp(m);f*=g}In(us,d,yi),u+=d*f,Y(s.c_position.c,us),s.c_position.a=u,Y(s.c_velocity.v,yi),s.c_velocity.w=f,Y(s.m_sweep.c,us),s.m_sweep.a=u,Y(s.m_linearVelocity,yi),s.m_angularVelocity=f,s.synchronizeTransform()}this.postSolveIsland()},n.prototype.postSolveIsland=function(){for(var t=0;t<this.m_contacts.length;++t){var e=this.m_contacts[t];this.m_world.postSolve(e,e.m_impulse)}},n})();_m.TimeStep=Qu;var Ln=(function(){function n(t,e,i,s){typeof t=="object"&&t!==null?(this.ex=x.clone(t),this.ey=x.clone(e)):typeof t=="number"?(this.ex=x.neo(t,i),this.ey=x.neo(e,s)):(this.ex=x.zero(),this.ey=x.zero())}return n.prototype.toString=function(){return JSON.stringify(this)},n.isValid=function(t){return t===null||typeof t>"u"?!1:x.isValid(t.ex)&&x.isValid(t.ey)},n.assert=function(t){},n.prototype.set=function(t,e,i,s){typeof t=="number"&&typeof e=="number"&&typeof i=="number"&&typeof s=="number"?(this.ex.setNum(t,i),this.ey.setNum(e,s)):typeof t=="object"&&typeof e=="object"?(this.ex.setVec2(t),this.ey.setVec2(e)):typeof t=="object"&&(this.ex.setVec2(t.ex),this.ey.setVec2(t.ey))},n.prototype.setIdentity=function(){this.ex.x=1,this.ey.x=0,this.ex.y=0,this.ey.y=1},n.prototype.setZero=function(){this.ex.x=0,this.ey.x=0,this.ex.y=0,this.ey.y=0},n.prototype.getInverse=function(){var t=this.ex.x,e=this.ey.x,i=this.ex.y,s=this.ey.y,r=t*s-e*i;r!==0&&(r=1/r);var o=new n;return o.ex.x=r*s,o.ey.x=-r*e,o.ex.y=-r*i,o.ey.y=r*t,o},n.prototype.solve=function(t){var e=this.ex.x,i=this.ey.x,s=this.ex.y,r=this.ey.y,o=e*r-i*s;o!==0&&(o=1/o);var a=x.zero();return a.x=o*(r*t.x-i*t.y),a.y=o*(e*t.y-s*t.x),a},n.mul=function(t,e){if(e&&"x"in e&&"y"in e){var i=t.ex.x*e.x+t.ey.x*e.y,s=t.ex.y*e.x+t.ey.y*e.y;return x.neo(i,s)}else if(e&&"ex"in e&&"ey"in e){var r=t.ex.x*e.ex.x+t.ey.x*e.ex.y,o=t.ex.x*e.ey.x+t.ey.x*e.ey.y,a=t.ex.y*e.ex.x+t.ey.y*e.ex.y,l=t.ex.y*e.ey.x+t.ey.y*e.ey.y;return new n(r,o,a,l)}},n.mulVec2=function(t,e){var i=t.ex.x*e.x+t.ey.x*e.y,s=t.ex.y*e.x+t.ey.y*e.y;return x.neo(i,s)},n.mulMat22=function(t,e){var i=t.ex.x*e.ex.x+t.ey.x*e.ex.y,s=t.ex.x*e.ey.x+t.ey.x*e.ey.y,r=t.ex.y*e.ex.x+t.ey.y*e.ex.y,o=t.ex.y*e.ey.x+t.ey.y*e.ey.y;return new n(i,s,r,o)},n.mulT=function(t,e){if(e&&"x"in e&&"y"in e)return x.neo(x.dot(e,t.ex),x.dot(e,t.ey));if(e&&"ex"in e&&"ey"in e){var i=x.neo(x.dot(t.ex,e.ex),x.dot(t.ey,e.ex)),s=x.neo(x.dot(t.ex,e.ey),x.dot(t.ey,e.ey));return new n(i,s)}},n.mulTVec2=function(t,e){return x.neo(x.dot(e,t.ex),x.dot(e,t.ey))},n.mulTMat22=function(t,e){var i=x.neo(x.dot(t.ex,e.ex),x.dot(t.ey,e.ex)),s=x.neo(x.dot(t.ex,e.ey),x.dot(t.ey,e.ey));return new n(i,s)},n.abs=function(t){return new n(x.abs(t.ex),x.abs(t.ey))},n.add=function(t,e){return new n(x.add(t.ex,e.ex),x.add(t.ey,e.ey))},n})(),Rv=Math.sqrt,Du=$(0,0),Nu=$(0,0),ca=$(0,0),fs=$(0,0),ds=$(0,0),Fu=$(0,0),Hl=$(0,0),Us=$(0,0),qe;(function(n){n[n.e_unset=-1]="e_unset",n[n.e_circles=0]="e_circles",n[n.e_faceA=1]="e_faceA",n[n.e_faceB=2]="e_faceB"})(qe||(qe={}));var ye;(function(n){n[n.e_unset=-1]="e_unset",n[n.e_vertex=0]="e_vertex",n[n.e_face=1]="e_face"})(ye||(ye={}));var wr;(function(n){n[n.nullState=0]="nullState",n[n.addState=1]="addState",n[n.persistState=2]="persistState",n[n.removeState=3]="removeState"})(wr||(wr={}));var Ki=(function(){function n(){this.v=$(0,0),this.id=new vm}return n.prototype.set=function(t){Y(this.v,t.v),this.id.set(t.id)},n.prototype.recycle=function(){Gt(this.v),this.id.recycle()},n})(),gm=(function(){function n(){this.localNormal=$(0,0),this.localPoint=$(0,0),this.points=[new Ap,new Ap],this.pointCount=0}return n.prototype.set=function(t){this.type=t.type,Y(this.localNormal,t.localNormal),Y(this.localPoint,t.localPoint),this.pointCount=t.pointCount,this.points[0].set(t.points[0]),this.points[1].set(t.points[1])},n.prototype.recycle=function(){this.type=qe.e_unset,Gt(this.localNormal),Gt(this.localPoint),this.pointCount=0,this.points[0].recycle(),this.points[1].recycle()},n.prototype.getWorldManifold=function(t,e,i,s,r){if(this.pointCount==0)return t;t=t||new ym,t.pointCount=this.pointCount;var o=t.normal,a=t.points,l=t.separations;switch(this.type){case qe.e_circles:{_i(o,1,0);var c=this.points[0];te(Du,e,this.localPoint),te(Nu,s,c.localPoint),ee(Fu,Nu,Du);var h=Er(Fu);if(h>Fi*Fi){var d=Rv(h);Yt(o,1/d,Fu)}ke(fs,1,Du,i,o),ke(ds,1,Nu,-r,o),ke(a[0],.5,fs,.5,ds),l[0]=ct(ee(ca,ds,fs),o);break}case qe.e_faceA:{gn(o,e.q,this.localNormal),te(Hl,e,this.localPoint);for(var u=0;u<this.pointCount;++u){var c=this.points[u];te(Us,s,c.localPoint),ke(fs,1,Us,i-ct(ee(ca,Us,Hl),o),o),ke(ds,1,Us,-r,o),ke(a[u],.5,fs,.5,ds),l[u]=ct(ee(ca,ds,fs),o)}break}case qe.e_faceB:{gn(o,s.q,this.localNormal),te(Hl,s,this.localPoint);for(var u=0;u<this.pointCount;++u){var c=this.points[u];te(Us,e,c.localPoint),ke(ds,1,Us,r-ct(ee(ca,Us,Hl),o),o),ke(fs,1,Us,-i,o),ke(a[u],.5,fs,.5,ds),l[u]=ct(ee(ca,fs,ds),o)}ya(o);break}}return t},n.clipSegmentToLine=xa,n.ClipVertex=Ki,n.getPointStates=Iv,n.PointState=wr,n})(),Ap=(function(){function n(){this.localPoint=$(0,0),this.normalImpulse=0,this.tangentImpulse=0,this.id=new vm}return n.prototype.set=function(t){Y(this.localPoint,t.localPoint),this.normalImpulse=t.normalImpulse,this.tangentImpulse=t.tangentImpulse,this.id.set(t.id)},n.prototype.recycle=function(){Gt(this.localPoint),this.normalImpulse=0,this.tangentImpulse=0,this.id.recycle()},n})(),vm=(function(){function n(){this.key=-1,this.indexA=-1,this.indexB=-1,this.typeA=ye.e_unset,this.typeB=ye.e_unset}return n.prototype.setFeatures=function(t,e,i,s){this.indexA=t,this.indexB=i,this.typeA=e,this.typeB=s,this.key=this.indexA+this.indexB*4+this.typeA*16+this.typeB*64},n.prototype.set=function(t){this.indexA=t.indexA,this.indexB=t.indexB,this.typeA=t.typeA,this.typeB=t.typeB,this.key=this.indexA+this.indexB*4+this.typeA*16+this.typeB*64},n.prototype.swapFeatures=function(){var t=this.indexA,e=this.indexB,i=this.typeA,s=this.typeB;this.indexA=e,this.indexB=t,this.typeA=s,this.typeB=i,this.key=this.indexA+this.indexB*4+this.typeA*16+this.typeB*64},n.prototype.recycle=function(){this.indexA=0,this.indexB=0,this.typeA=ye.e_unset,this.typeB=ye.e_unset,this.key=-1},n})(),ym=(function(){function n(){this.normal=$(0,0),this.points=[$(0,0),$(0,0)],this.separations=[0,0],this.pointCount=0}return n.prototype.recycle=function(){Gt(this.normal),Gt(this.points[0]),Gt(this.points[1]),this.separations[0]=0,this.separations[1]=0,this.pointCount=0},n})();function Iv(n,t,e,i){for(var s=0;s<e.pointCount;++s){var r=e.points[s].id;n[s]=wr.removeState;for(var o=0;o<i.pointCount;++o)if(i.points[o].id.key===r.key){n[s]=wr.persistState;break}}for(var s=0;s<i.pointCount;++s){var r=i.points[s].id;t[s]=wr.addState;for(var o=0;o<e.pointCount;++o)if(e.points[o].id.key===r.key){t[s]=wr.persistState;break}}}function xa(n,t,e,i,s){var r=0,o=ct(e,t[0].v)-i,a=ct(e,t[1].v)-i;if(o<=0&&n[r++].set(t[0]),a<=0&&n[r++].set(t[1]),o*a<0){var l=o/(o-a);ke(n[r].v,1-l,t[0].v,l,t[1].v),n[r].id.setFeatures(s,ye.e_vertex,t[0].id.indexB,ye.e_face),++r}return r}var Pv=Math.sqrt,Bv=Math.max,Lv=Math.min,Sp=new ga({create:function(){return new Kn},release:function(n){n.recycle()}}),io=new gm,Wl=new ym,wp=(function(){function n(t){this.prev=null,this.next=null,this.other=null,this.contact=t}return n.prototype.recycle=function(){this.prev=null,this.next=null,this.other=null},n})();function Tp(n,t){return Pv(n*t)}function Ep(n,t){return n>t?n:t}var _r=[],Cp=(function(){function n(){this.rA=$(0,0),this.rB=$(0,0),this.normalImpulse=0,this.tangentImpulse=0,this.normalMass=0,this.tangentMass=0,this.velocityBias=0}return n.prototype.recycle=function(){Gt(this.rA),Gt(this.rB),this.normalImpulse=0,this.tangentImpulse=0,this.normalMass=0,this.tangentMass=0,this.velocityBias=0},n})(),ps=$(0,0),Ze=$(0,0),ms=$(0,0),Ke=$(0,0),Os=$(0,0),gr=Pr(0,0,0),vr=Pr(0,0,0),ql=$(0,0),Xl=$(0,0),no=$(0,0),Yl=$(0,0),Uu=$(0,0),Ou=$(0,0),ni=$(0,0),Ce=$(0,0),ha=$(0,0),fn=$(0,0),so=$(0,0),ro=$(0,0),$i=$(0,0),_s=$(0,0),Ne=$(0,0),dn=$(0,0),si=$(0,0),ri=$(0,0),qn=$(0,0),Kn=(function(){function n(){this.m_nodeA=new wp(this),this.m_nodeB=new wp(this),this.m_fixtureA=null,this.m_fixtureB=null,this.m_indexA=-1,this.m_indexB=-1,this.m_evaluateFcn=null,this.m_manifold=new gm,this.m_prev=null,this.m_next=null,this.m_toi=1,this.m_toiCount=0,this.m_toiFlag=!1,this.m_friction=0,this.m_restitution=0,this.m_tangentSpeed=0,this.m_enabledFlag=!0,this.m_islandFlag=!1,this.m_touchingFlag=!1,this.m_filterFlag=!1,this.m_bulletHitFlag=!1,this.m_impulse=new Cv(this),this.v_points=[new Cp,new Cp],this.v_normal=$(0,0),this.v_normalMass=new Ln,this.v_K=new Ln,this.v_pointCount=0,this.v_tangentSpeed=0,this.v_friction=0,this.v_restitution=0,this.v_invMassA=0,this.v_invMassB=0,this.v_invIA=0,this.v_invIB=0,this.p_localPoints=[$(0,0),$(0,0)],this.p_localNormal=$(0,0),this.p_localPoint=$(0,0),this.p_localCenterA=$(0,0),this.p_localCenterB=$(0,0),this.p_type=qe.e_unset,this.p_radiusA=0,this.p_radiusB=0,this.p_pointCount=0,this.p_invMassA=0,this.p_invMassB=0,this.p_invIA=0,this.p_invIB=0}return n.prototype.initialize=function(t,e,i,s,r){this.m_fixtureA=t,this.m_fixtureB=i,this.m_indexA=e,this.m_indexB=s,this.m_evaluateFcn=r,this.m_friction=Tp(this.m_fixtureA.m_friction,this.m_fixtureB.m_friction),this.m_restitution=Ep(this.m_fixtureA.m_restitution,this.m_fixtureB.m_restitution)},n.prototype.recycle=function(){this.m_nodeA.recycle(),this.m_nodeB.recycle(),this.m_fixtureA=null,this.m_fixtureB=null,this.m_indexA=-1,this.m_indexB=-1,this.m_evaluateFcn=null,this.m_manifold.recycle(),this.m_prev=null,this.m_next=null,this.m_toi=1,this.m_toiCount=0,this.m_toiFlag=!1,this.m_friction=0,this.m_restitution=0,this.m_tangentSpeed=0,this.m_enabledFlag=!0,this.m_islandFlag=!1,this.m_touchingFlag=!1,this.m_filterFlag=!1,this.m_bulletHitFlag=!1,this.m_impulse.recycle();for(var t=0,e=this.v_points;t<e.length;t++){var i=e[t];i.recycle()}Gt(this.v_normal),this.v_normalMass.setZero(),this.v_K.setZero(),this.v_pointCount=0,this.v_tangentSpeed=0,this.v_friction=0,this.v_restitution=0,this.v_invMassA=0,this.v_invMassB=0,this.v_invIA=0,this.v_invIB=0;for(var s=0,r=this.p_localPoints;s<r.length;s++){var o=r[s];Gt(o)}Gt(this.p_localNormal),Gt(this.p_localPoint),Gt(this.p_localCenterA),Gt(this.p_localCenterB),this.p_type=qe.e_unset,this.p_radiusA=0,this.p_radiusB=0,this.p_pointCount=0,this.p_invMassA=0,this.p_invMassB=0,this.p_invIA=0,this.p_invIB=0},n.prototype.initConstraint=function(t){var e=this.m_fixtureA,i=this.m_fixtureB;if(!(e===null||i===null)){var s=e.m_body,r=i.m_body;if(!(s===null||r===null)){var o=e.m_shape,a=i.m_shape;if(!(o===null||a===null)){var l=this.m_manifold,c=l.pointCount;this.v_invMassA=s.m_invMass,this.v_invMassB=r.m_invMass,this.v_invIA=s.m_invI,this.v_invIB=r.m_invI,this.v_friction=this.m_friction,this.v_restitution=this.m_restitution,this.v_tangentSpeed=this.m_tangentSpeed,this.v_pointCount=c,this.v_K.setZero(),this.v_normalMass.setZero(),this.p_invMassA=s.m_invMass,this.p_invMassB=r.m_invMass,this.p_invIA=s.m_invI,this.p_invIB=r.m_invI,Y(this.p_localCenterA,s.m_sweep.localCenter),Y(this.p_localCenterB,r.m_sweep.localCenter),this.p_radiusA=o.m_radius,this.p_radiusB=a.m_radius,this.p_type=l.type,Y(this.p_localNormal,l.localNormal),Y(this.p_localPoint,l.localPoint),this.p_pointCount=c;for(var h=0;h<Ct.maxManifoldPoints;++h)this.v_points[h].recycle(),Gt(this.p_localPoints[h]);for(var h=0;h<c;++h){var d=l.points[h],u=this.v_points[h];t.warmStarting&&(u.normalImpulse=t.dtRatio*d.normalImpulse,u.tangentImpulse=t.dtRatio*d.tangentImpulse),Y(this.p_localPoints[h],d.localPoint)}}}}},n.prototype.getManifold=function(){return this.m_manifold},n.prototype.getWorldManifold=function(t){var e=this.m_fixtureA,i=this.m_fixtureB;if(!(e===null||i===null)){var s=e.m_body,r=i.m_body;if(!(s===null||r===null)){var o=e.m_shape,a=i.m_shape;if(!(o===null||a===null))return this.m_manifold.getWorldManifold(t,s.getTransform(),o.m_radius,r.getTransform(),a.m_radius)}}},n.prototype.setEnabled=function(t){this.m_enabledFlag=!!t},n.prototype.isEnabled=function(){return this.m_enabledFlag},n.prototype.isTouching=function(){return this.m_touchingFlag},n.prototype.getNext=function(){return this.m_next},n.prototype.getFixtureA=function(){return this.m_fixtureA},n.prototype.getFixtureB=function(){return this.m_fixtureB},n.prototype.getChildIndexA=function(){return this.m_indexA},n.prototype.getChildIndexB=function(){return this.m_indexB},n.prototype.flagForFiltering=function(){this.m_filterFlag=!0},n.prototype.setFriction=function(t){this.m_friction=t},n.prototype.getFriction=function(){return this.m_friction},n.prototype.resetFriction=function(){var t=this.m_fixtureA,e=this.m_fixtureB;t===null||e===null||(this.m_friction=Tp(t.m_friction,e.m_friction))},n.prototype.setRestitution=function(t){this.m_restitution=t},n.prototype.getRestitution=function(){return this.m_restitution},n.prototype.resetRestitution=function(){var t=this.m_fixtureA,e=this.m_fixtureB;t===null||e===null||(this.m_restitution=Ep(t.m_restitution,e.m_restitution))},n.prototype.setTangentSpeed=function(t){this.m_tangentSpeed=t},n.prototype.getTangentSpeed=function(){return this.m_tangentSpeed},n.prototype.evaluate=function(t,e,i){var s=this.m_fixtureA,r=this.m_fixtureB;s===null||r===null||this.m_evaluateFcn(t,e,s,this.m_indexA,i,r,this.m_indexB)},n.prototype.update=function(t){var e=this.m_fixtureA,i=this.m_fixtureB;if(!(e===null||i===null)){var s=e.m_body,r=i.m_body;if(!(s===null||r===null)){var o=e.m_shape,a=i.m_shape;if(!(o===null||a===null)){this.m_enabledFlag=!0;var l=!1,c=this.m_touchingFlag,h=e.m_isSensor,d=i.m_isSensor,u=h||d,f=s.m_xf,p=r.m_xf;if(u)l=dm(o,this.m_indexA,a,this.m_indexB,f,p),this.m_manifold.pointCount=0;else{io.recycle(),io.set(this.m_manifold),this.m_manifold.recycle(),this.evaluate(this.m_manifold,f,p),l=this.m_manifold.pointCount>0;for(var g=0;g<this.m_manifold.pointCount;++g){var m=this.m_manifold.points[g];m.normalImpulse=0,m.tangentImpulse=0;for(var _=0;_<io.pointCount;++_){var y=io.points[_];if(y.id.key===m.id.key){m.normalImpulse=y.normalImpulse,m.tangentImpulse=y.tangentImpulse;break}}}l!==c&&(s.setAwake(!0),r.setAwake(!0))}this.m_touchingFlag=l;var A=typeof t=="object"&&t!==null;!c&&l&&A&&t.beginContact(this),c&&!l&&A&&t.endContact(this),!u&&l&&A&&io&&t.preSolve(this,io)}}}},n.prototype.solvePositionConstraint=function(t){return this._solvePositionConstraint(t,null,null)},n.prototype.solvePositionConstraintTOI=function(t,e,i){return this._solvePositionConstraint(t,e,i)},n.prototype._solvePositionConstraint=function(t,e,i){var s=e!==null&&i!==null,r=0,o=this.m_fixtureA,a=this.m_fixtureB;if(o===null||a===null)return r;var l=o.m_body,c=a.m_body;if(l===null||c===null)return r;var h=l.c_position,d=c.c_position,u=this.p_localCenterA,f=this.p_localCenterB,p=0,g=0;(!s||l===e||l===i)&&(p=this.p_invMassA,g=this.p_invIA);var m=0,_=0;(!s||c===e||c===i)&&(m=this.p_invMassB,_=this.p_invIB),Y(ps,h.c);var y=h.a;Y(ms,d.c);for(var A=d.a,M=0;M<this.p_pointCount;++M){Cl(gr,u,ps,y),Cl(vr,f,ms,A);var w=void 0;switch(this.p_type){case qe.e_circles:{te(ql,gr,this.p_localPoint),te(Xl,vr,this.p_localPoints[0]),ee(Ce,Xl,ql),Pn(Ce),ke(ha,.5,ql,.5,Xl),w=ct(Xl,Ce)-ct(ql,Ce)-this.p_radiusA-this.p_radiusB;break}case qe.e_faceA:{gn(Ce,gr.q,this.p_localNormal),te(Yl,gr,this.p_localPoint),te(no,vr,this.p_localPoints[M]),w=ct(no,Ce)-ct(Yl,Ce)-this.p_radiusA-this.p_radiusB,Y(ha,no);break}case qe.e_faceB:{gn(Ce,vr.q,this.p_localNormal),te(Yl,vr,this.p_localPoint),te(no,gr,this.p_localPoints[M]),w=ct(no,Ce)-ct(Yl,Ce)-this.p_radiusA-this.p_radiusB,Y(ha,no),ya(Ce);break}default:return r}ee(Uu,ha,ps),ee(Ou,ha,ms),r=Lv(r,w);var S=s?Ct.toiBaugarte:Ct.baumgarte,v=Ct.linearSlop,b=Ct.maxLinearCorrection,I=gi(S*(w+v),-b,0),C=ae(Uu,Ce),R=ae(Ou,Ce),L=p+m+g*C*C+_*R*R,B=L>0?-I/L:0;Yt(ni,B,Ce),_a(ps,p,ni),y-=g*ae(Uu,ni),In(ms,m,ni),A+=_*ae(Ou,ni)}return Y(h.c,ps),h.a=y,Y(d.c,ms),d.a=A,r},n.prototype.initVelocityConstraint=function(t){var e=this.m_fixtureA,i=this.m_fixtureB;if(!(e===null||i===null)){var s=e.m_body,r=i.m_body;if(!(s===null||r===null)){var o=s.c_velocity,a=r.c_velocity,l=s.c_position,c=r.c_position,h=this.p_radiusA,d=this.p_radiusB,u=this.m_manifold,f=this.v_invMassA,p=this.v_invMassB,g=this.v_invIA,m=this.v_invIB,_=this.p_localCenterA,y=this.p_localCenterB;Y(ps,l.c);var A=l.a;Y(Ze,o.v);var M=o.w;Y(ms,c.c);var w=c.a;Y(Ke,a.v);var S=a.w;Cl(gr,_,ps,A),Cl(vr,y,ms,w),Wl.recycle(),u.getWorldManifold(Wl,gr,h,vr,d),Y(this.v_normal,Wl.normal);for(var v=0;v<this.v_pointCount;++v){var b=this.v_points[v],I=Wl.points[v];ee(b.rA,I,ps),ee(b.rB,I,ms);var C=ae(b.rA,this.v_normal),R=ae(b.rB,this.v_normal),L=f+p+g*C*C+m*R*R;b.normalMass=L>0?1/L:0,Tr(Os,this.v_normal,1);var B=ae(b.rA,Os),U=ae(b.rB,Os),k=f+p+g*B*B+m*U*U;b.tangentMass=k>0?1/k:0,b.velocityBias=0;var N=0;N+=ct(this.v_normal,Ke),N+=ct(this.v_normal,Zi(qn,S,b.rB)),N-=ct(this.v_normal,Ze),N-=ct(this.v_normal,Zi(qn,M,b.rA)),N<-Ct.velocityThreshold&&(b.velocityBias=-this.v_restitution*N)}if(this.v_pointCount==2&&t.blockSolve){var F=this.v_points[0],X=this.v_points[1],G=ae(F.rA,this.v_normal),tt=ae(F.rB,this.v_normal),lt=ae(X.rA,this.v_normal),St=ae(X.rB,this.v_normal),Ht=f+p+g*G*G+m*tt*tt,Z=f+p+g*lt*lt+m*St*St,ft=f+p+g*G*lt+m*tt*St,It=1e3;if(Ht*Ht<It*(Ht*Z-ft*ft)){this.v_K.ex.setNum(Ht,ft),this.v_K.ey.setNum(ft,Z);var Vt=this.v_K.ex.x,bt=this.v_K.ey.x,zt=this.v_K.ex.y,Be=this.v_K.ey.y,Ft=Vt*Be-bt*zt;Ft!==0&&(Ft=1/Ft),this.v_normalMass.ex.x=Ft*Be,this.v_normalMass.ey.x=-Ft*bt,this.v_normalMass.ex.y=-Ft*zt,this.v_normalMass.ey.y=Ft*Vt}else this.v_pointCount=1}Y(l.c,ps),l.a=A,Y(o.v,Ze),o.w=M,Y(c.c,ms),c.a=w,Y(a.v,Ke),a.w=S}}},n.prototype.warmStartConstraint=function(t){var e=this.m_fixtureA,i=this.m_fixtureB;if(!(e===null||i===null)){var s=e.m_body,r=i.m_body;if(!(s===null||r===null)){var o=s.c_velocity,a=r.c_velocity,l=this.v_invMassA,c=this.v_invIA,h=this.v_invMassB,d=this.v_invIB;Y(Ze,o.v);var u=o.w;Y(Ke,a.v);var f=a.w;Y(Ce,this.v_normal),Tr(Os,Ce,1);for(var p=0;p<this.v_pointCount;++p){var g=this.v_points[p];ke(ni,g.normalImpulse,Ce,g.tangentImpulse,Os),u-=c*ae(g.rA,ni),_a(Ze,l,ni),f+=d*ae(g.rB,ni),In(Ke,h,ni)}Y(o.v,Ze),o.w=u,Y(a.v,Ke),a.w=f}}},n.prototype.storeConstraintImpulses=function(t){for(var e=this.m_manifold,i=0;i<this.v_pointCount;++i)e.points[i].normalImpulse=this.v_points[i].normalImpulse,e.points[i].tangentImpulse=this.v_points[i].tangentImpulse},n.prototype.solveVelocityConstraint=function(t){var e=this.m_fixtureA,i=this.m_fixtureB;if(!(e===null||i===null)){var s=e.m_body,r=i.m_body;if(!(s===null||r===null)){var o=s.c_velocity,a=r.c_velocity,l=this.v_invMassA,c=this.v_invIA,h=this.v_invMassB,d=this.v_invIB;Y(Ze,o.v);var u=o.w;Y(Ke,a.v);var f=a.w;Y(Ce,this.v_normal),Tr(Os,Ce,1);for(var p=this.v_friction,g=0;g<this.v_pointCount;++g){var m=this.v_points[g];Gt(fn),mn(fn,Ke),mn(fn,Zi(qn,f,m.rB)),vs(fn,Ze),vs(fn,Zi(qn,u,m.rA));var _=ct(fn,Os)-this.v_tangentSpeed,y=m.tangentMass*-_,A=p*m.normalImpulse,M=gi(m.tangentImpulse+y,-A,A);y=M-m.tangentImpulse,m.tangentImpulse=M,Yt(ni,y,Os),_a(Ze,l,ni),u-=c*ae(m.rA,ni),In(Ke,h,ni),f+=d*ae(m.rB,ni)}if(this.v_pointCount==1||t.blockSolve==!1)for(var w=0;w<this.v_pointCount;++w){var m=this.v_points[w];Gt(fn),mn(fn,Ke),mn(fn,Zi(qn,f,m.rB)),vs(fn,Ze),vs(fn,Zi(qn,u,m.rA));var S=ct(fn,Ce),y=-m.normalMass*(S-m.velocityBias),M=Bv(m.normalImpulse+y,0);y=M-m.normalImpulse,m.normalImpulse=M,Yt(ni,y,Ce),_a(Ze,l,ni),u-=c*ae(m.rA,ni),In(Ke,h,ni),f+=d*ae(m.rB,ni)}else{var v=this.v_points[0],b=this.v_points[1];_i(_s,v.normalImpulse,b.normalImpulse),Gt(so),mn(so,Ke),mn(so,Zi(qn,f,v.rB)),vs(so,Ze),vs(so,Zi(qn,u,v.rA)),Gt(ro),mn(ro,Ke),mn(ro,Zi(qn,f,b.rB)),vs(ro,Ze),vs(ro,Zi(qn,u,b.rA));var I=ct(so,Ce),C=ct(ro,Ce);for(_i($i,I-v.velocityBias,C-b.velocityBias),$i.x-=this.v_K.ex.x*_s.x+this.v_K.ey.x*_s.y,$i.y-=this.v_K.ex.y*_s.x+this.v_K.ey.y*_s.y;;){if(Gt(Ne),Ne.x=-(this.v_normalMass.ex.x*$i.x+this.v_normalMass.ey.x*$i.y),Ne.y=-(this.v_normalMass.ex.y*$i.x+this.v_normalMass.ey.y*$i.y),Ne.x>=0&&Ne.y>=0){ee(dn,Ne,_s),Yt(si,dn.x,Ce),Yt(ri,dn.y,Ce),$n(Ze,-l,si,-l,ri,1,Ze),u-=c*(ae(v.rA,si)+ae(b.rA,ri)),$n(Ke,h,si,h,ri,1,Ke),f+=d*(ae(v.rB,si)+ae(b.rB,ri)),v.normalImpulse=Ne.x,b.normalImpulse=Ne.y;break}if(Ne.x=-v.normalMass*$i.x,Ne.y=0,I=0,C=this.v_K.ex.y*Ne.x+$i.y,Ne.x>=0&&C>=0){ee(dn,Ne,_s),Yt(si,dn.x,Ce),Yt(ri,dn.y,Ce),$n(Ze,-l,si,-l,ri,1,Ze),u-=c*(ae(v.rA,si)+ae(b.rA,ri)),$n(Ke,h,si,h,ri,1,Ke),f+=d*(ae(v.rB,si)+ae(b.rB,ri)),v.normalImpulse=Ne.x,b.normalImpulse=Ne.y;break}if(Ne.x=0,Ne.y=-b.normalMass*$i.y,I=this.v_K.ey.x*Ne.y+$i.x,C=0,Ne.y>=0&&I>=0){ee(dn,Ne,_s),Yt(si,dn.x,Ce),Yt(ri,dn.y,Ce),$n(Ze,-l,si,-l,ri,1,Ze),u-=c*(ae(v.rA,si)+ae(b.rA,ri)),$n(Ke,h,si,h,ri,1,Ke),f+=d*(ae(v.rB,si)+ae(b.rB,ri)),v.normalImpulse=Ne.x,b.normalImpulse=Ne.y;break}if(Ne.x=0,Ne.y=0,I=$i.x,C=$i.y,I>=0&&C>=0){ee(dn,Ne,_s),Yt(si,dn.x,Ce),Yt(ri,dn.y,Ce),$n(Ze,-l,si,-l,ri,1,Ze),u-=c*(ae(v.rA,si)+ae(b.rA,ri)),$n(Ke,h,si,h,ri,1,Ke),f+=d*(ae(v.rB,si)+ae(b.rB,ri)),v.normalImpulse=Ne.x,b.normalImpulse=Ne.y;break}break}}Y(o.v,Ze),o.w=u,Y(a.v,Ke),a.w=f}}},n.addType=function(t,e,i){_r[t]=_r[t]||{},_r[t][e]=i},n.create=function(t,e,i,s){var r=t.m_shape.m_type,o=i.m_shape.m_type,a=Sp.allocate(),l;if(l=_r[r]&&_r[r][o])a.initialize(t,e,i,s,l);else if(l=_r[o]&&_r[o][r])a.initialize(i,s,t,e,l);else return null;t=a.m_fixtureA,i=a.m_fixtureB,e=a.getChildIndexA(),s=a.getChildIndexB();var c=t.m_body,h=i.m_body;return a.m_nodeA.contact=a,a.m_nodeA.other=h,a.m_nodeA.prev=null,a.m_nodeA.next=c.m_contactList,c.m_contactList!=null&&(c.m_contactList.prev=a.m_nodeA),c.m_contactList=a.m_nodeA,a.m_nodeB.contact=a,a.m_nodeB.other=c,a.m_nodeB.prev=null,a.m_nodeB.next=h.m_contactList,h.m_contactList!=null&&(h.m_contactList.prev=a.m_nodeB),h.m_contactList=a.m_nodeB,t.isSensor()==!1&&i.isSensor()==!1&&(c.setAwake(!0),h.setAwake(!0)),a},n.destroy=function(t,e){var i=t.m_fixtureA,s=t.m_fixtureB;if(!(i===null||s===null)){var r=i.m_body,o=s.m_body;r===null||o===null||(t.isTouching()&&e.endContact(t),t.m_nodeA.prev&&(t.m_nodeA.prev.next=t.m_nodeA.next),t.m_nodeA.next&&(t.m_nodeA.next.prev=t.m_nodeA.prev),t.m_nodeA==r.m_contactList&&(r.m_contactList=t.m_nodeA.next),t.m_nodeB.prev&&(t.m_nodeB.prev.next=t.m_nodeB.next),t.m_nodeB.next&&(t.m_nodeB.next.prev=t.m_nodeB.prev),t.m_nodeB==o.m_contactList&&(o.m_contactList=t.m_nodeB.next),t.m_manifold.pointCount>0&&!i.m_isSensor&&!s.m_isSensor&&(r.setAwake(!0),o.setAwake(!0)),Sp.release(t))}},n})(),Dv={gravity:x.zero(),allowSleep:!0,warmStarting:!0,continuousPhysics:!0,subStepping:!1,blockSolve:!0,velocityIterations:8,positionIterations:3},go=(function(){function n(t){if(!(this instanceof n))return new n(t);this.s_step=new Qu,t?x.isValid(t)&&(t={gravity:t}):t={},t=ji(t,Dv),this.m_solver=new _m(this),this.m_broadPhase=new lv,this.m_contactList=null,this.m_contactCount=0,this.m_bodyList=null,this.m_bodyCount=0,this.m_jointList=null,this.m_jointCount=0,this.m_stepComplete=!0,this.m_allowSleep=t.allowSleep,this.m_gravity=x.clone(t.gravity),this.m_clearForces=!0,this.m_newFixture=!1,this.m_locked=!1,this.m_warmStarting=t.warmStarting,this.m_continuousPhysics=t.continuousPhysics,this.m_subStepping=t.subStepping,this.m_blockSolve=t.blockSolve,this.m_velocityIterations=t.velocityIterations,this.m_positionIterations=t.positionIterations,this.m_t=0,this.m_step_callback=[]}return n.prototype._serialize=function(){for(var t=[],e=[],i=this.getBodyList();i;i=i.getNext())t.push(i);for(var s=this.getJointList();s;s=s.getNext())typeof s._serialize=="function"&&e.push(s);return{gravity:this.m_gravity,bodies:t,joints:e}},n._deserialize=function(t,e,i){if(!t)return new n;var s=new n(t.gravity);if(t.bodies)for(var r=t.bodies.length-1;r>=0;r-=1)s._addBody(i(we,t.bodies[r],s));if(t.joints)for(var r=t.joints.length-1;r>=0;r--)s.createJoint(i(Ei,t.joints[r],s));return s},n.prototype.getBodyList=function(){return this.m_bodyList},n.prototype.getJointList=function(){return this.m_jointList},n.prototype.getContactList=function(){return this.m_contactList},n.prototype.getBodyCount=function(){return this.m_bodyCount},n.prototype.getJointCount=function(){return this.m_jointCount},n.prototype.getContactCount=function(){return this.m_contactCount},n.prototype.setGravity=function(t){this.m_gravity.set(t)},n.prototype.getGravity=function(){return this.m_gravity},n.prototype.isLocked=function(){return this.m_locked},n.prototype.setAllowSleeping=function(t){if(t!=this.m_allowSleep&&(this.m_allowSleep=t,this.m_allowSleep==!1))for(var e=this.m_bodyList;e;e=e.m_next)e.setAwake(!0)},n.prototype.getAllowSleeping=function(){return this.m_allowSleep},n.prototype.setWarmStarting=function(t){this.m_warmStarting=t},n.prototype.getWarmStarting=function(){return this.m_warmStarting},n.prototype.setContinuousPhysics=function(t){this.m_continuousPhysics=t},n.prototype.getContinuousPhysics=function(){return this.m_continuousPhysics},n.prototype.setSubStepping=function(t){this.m_subStepping=t},n.prototype.getSubStepping=function(){return this.m_subStepping},n.prototype.setAutoClearForces=function(t){this.m_clearForces=t},n.prototype.getAutoClearForces=function(){return this.m_clearForces},n.prototype.clearForces=function(){for(var t=this.m_bodyList;t;t=t.getNext())t.m_force.setZero(),t.m_torque=0},n.prototype.queryAABB=function(t,e){var i=this.m_broadPhase;this.m_broadPhase.query(t,function(s){var r=i.getUserData(s);return e(r.fixture)})},n.prototype.rayCast=function(t,e,i){var s=this.m_broadPhase;this.m_broadPhase.rayCast({maxFraction:1,p1:t,p2:e},function(r,o){var a=s.getUserData(o),l=a.fixture,c=a.childIndex,h={},d=l.rayCast(h,r,c);if(d){var u=h.fraction,f=x.add(x.mulNumVec2(1-u,r.p1),x.mulNumVec2(u,r.p2));return i(l,f,h.normal,u)}return r.maxFraction})},n.prototype.getProxyCount=function(){return this.m_broadPhase.getProxyCount()},n.prototype.getTreeHeight=function(){return this.m_broadPhase.getTreeHeight()},n.prototype.getTreeBalance=function(){return this.m_broadPhase.getTreeBalance()},n.prototype.getTreeQuality=function(){return this.m_broadPhase.getTreeQuality()},n.prototype.shiftOrigin=function(t){if(!this.isLocked()){for(var e=this.m_bodyList;e;e=e.m_next)e.m_xf.p.sub(t),e.m_sweep.c0.sub(t),e.m_sweep.c.sub(t);for(var i=this.m_jointList;i;i=i.m_next)i.shiftOrigin(t);this.m_broadPhase.shiftOrigin(t)}},n.prototype._addBody=function(t){this.isLocked()||(t.m_prev=null,t.m_next=this.m_bodyList,this.m_bodyList&&(this.m_bodyList.m_prev=t),this.m_bodyList=t,++this.m_bodyCount)},n.prototype.createBody=function(t,e){if(this.isLocked())return null;var i={};t&&(x.isValid(t)?i={position:t,angle:e}:typeof t=="object"&&(i=t));var s=new we(this,i);return this._addBody(s),s},n.prototype.createDynamicBody=function(t,e){var i={};return t&&(x.isValid(t)?i={position:t,angle:e}:typeof t=="object"&&(i=t)),i.type="dynamic",this.createBody(i)},n.prototype.createKinematicBody=function(t,e){var i={};return t&&(x.isValid(t)?i={position:t,angle:e}:typeof t=="object"&&(i=t)),i.type="kinematic",this.createBody(i)},n.prototype.destroyBody=function(t){if(!this.isLocked()){if(t.m_destroyed)return!1;for(var e=t.m_jointList;e;){var i=e;e=e.next,this.publish("remove-joint",i.joint),this.destroyJoint(i.joint),t.m_jointList=e}t.m_jointList=null;for(var s=t.m_contactList;s;){var r=s;s=s.next,this.destroyContact(r.contact),t.m_contactList=s}t.m_contactList=null;for(var o=t.m_fixtureList;o;){var a=o;o=o.m_next,this.publish("remove-fixture",a),a.destroyProxies(this.m_broadPhase),t.m_fixtureList=o}return t.m_fixtureList=null,t.m_prev&&(t.m_prev.m_next=t.m_next),t.m_next&&(t.m_next.m_prev=t.m_prev),t==this.m_bodyList&&(this.m_bodyList=t.m_next),t.m_destroyed=!0,--this.m_bodyCount,this.publish("remove-body",t),!0}},n.prototype.createJoint=function(t){if(this.isLocked())return null;if(t.m_prev=null,t.m_next=this.m_jointList,this.m_jointList&&(this.m_jointList.m_prev=t),this.m_jointList=t,++this.m_jointCount,t.m_edgeA.joint=t,t.m_edgeA.other=t.m_bodyB,t.m_edgeA.prev=null,t.m_edgeA.next=t.m_bodyA.m_jointList,t.m_bodyA.m_jointList&&(t.m_bodyA.m_jointList.prev=t.m_edgeA),t.m_bodyA.m_jointList=t.m_edgeA,t.m_edgeB.joint=t,t.m_edgeB.other=t.m_bodyA,t.m_edgeB.prev=null,t.m_edgeB.next=t.m_bodyB.m_jointList,t.m_bodyB.m_jointList&&(t.m_bodyB.m_jointList.prev=t.m_edgeB),t.m_bodyB.m_jointList=t.m_edgeB,t.m_collideConnected==!1)for(var e=t.m_bodyB.getContactList();e;e=e.next)e.other==t.m_bodyA&&e.contact.flagForFiltering();return t},n.prototype.destroyJoint=function(t){if(!this.isLocked()){t.m_prev&&(t.m_prev.m_next=t.m_next),t.m_next&&(t.m_next.m_prev=t.m_prev),t==this.m_jointList&&(this.m_jointList=t.m_next);var e=t.m_bodyA,i=t.m_bodyB;if(e.setAwake(!0),i.setAwake(!0),t.m_edgeA.prev&&(t.m_edgeA.prev.next=t.m_edgeA.next),t.m_edgeA.next&&(t.m_edgeA.next.prev=t.m_edgeA.prev),t.m_edgeA==e.m_jointList&&(e.m_jointList=t.m_edgeA.next),t.m_edgeA.prev=null,t.m_edgeA.next=null,t.m_edgeB.prev&&(t.m_edgeB.prev.next=t.m_edgeB.next),t.m_edgeB.next&&(t.m_edgeB.next.prev=t.m_edgeB.prev),t.m_edgeB==i.m_jointList&&(i.m_jointList=t.m_edgeB.next),t.m_edgeB.prev=null,t.m_edgeB.next=null,--this.m_jointCount,t.m_collideConnected==!1)for(var s=i.getContactList();s;)s.other==e&&s.contact.flagForFiltering(),s=s.next;this.publish("remove-joint",t)}},n.prototype.step=function(t,e,i){if(this.publish("pre-step",t),(e|0)!==e&&(e=0),e=e||this.m_velocityIterations,i=i||this.m_positionIterations,this.m_newFixture&&(this.findNewContacts(),this.m_newFixture=!1),this.m_locked=!0,this.s_step.reset(t),this.s_step.velocityIterations=e,this.s_step.positionIterations=i,this.s_step.warmStarting=this.m_warmStarting,this.s_step.blockSolve=this.m_blockSolve,this.updateContacts(),this.m_stepComplete&&t>0){this.m_solver.solveWorld(this.s_step);for(var s=this.m_bodyList;s;s=s.getNext())s.m_islandFlag!=!1&&(s.isStatic()||s.synchronizeFixtures());this.findNewContacts()}this.m_continuousPhysics&&t>0&&this.m_solver.solveWorldTOI(this.s_step),this.m_clearForces&&this.clearForces(),this.m_locked=!1;for(var r;r=this.m_step_callback.shift();)r(this);this.publish("post-step",t)},n.prototype.queueUpdate=function(t){this.isLocked()?this.m_step_callback.push(t):t(this)},n.prototype.findNewContacts=function(){var t=this;this.m_broadPhase.updatePairs(function(e,i){return t.createContact(e,i)})},n.prototype.createContact=function(t,e){var i=t.fixture,s=e.fixture,r=t.childIndex,o=e.childIndex,a=i.getBody(),l=s.getBody();if(a!=l){for(var c=l.getContactList();c;){if(c.other==a){var h=c.contact.getFixtureA(),d=c.contact.getFixtureB(),u=c.contact.getChildIndexA(),f=c.contact.getChildIndexB();if(h==i&&d==s&&u==r&&f==o||h==s&&d==i&&u==o&&f==r)return}c=c.next}if(l.shouldCollide(a)!=!1&&s.shouldCollide(i)!=!1){var p=Kn.create(i,r,s,o);p!=null&&(p.m_prev=null,this.m_contactList!=null&&(p.m_next=this.m_contactList,this.m_contactList.m_prev=p),this.m_contactList=p,++this.m_contactCount)}}},n.prototype.updateContacts=function(){for(var t,e=this.m_contactList;t=e;){e=t.getNext();var i=t.getFixtureA(),s=t.getFixtureB(),r=t.getChildIndexA(),o=t.getChildIndexB(),a=i.getBody(),l=s.getBody();if(t.m_filterFlag){if(l.shouldCollide(a)==!1){this.destroyContact(t);continue}if(s.shouldCollide(i)==!1){this.destroyContact(t);continue}t.m_filterFlag=!1}var c=a.isAwake()&&!a.isStatic(),h=l.isAwake()&&!l.isStatic();if(!(c==!1&&h==!1)){var d=i.m_proxies[r].proxyId,u=s.m_proxies[o].proxyId,f=this.m_broadPhase.testOverlap(d,u);if(f==!1){this.destroyContact(t);continue}t.update(this)}}},n.prototype.destroyContact=function(t){t.m_prev&&(t.m_prev.m_next=t.m_next),t.m_next&&(t.m_next.m_prev=t.m_prev),t==this.m_contactList&&(this.m_contactList=t.m_next),Kn.destroy(t,this),--this.m_contactCount},n.prototype.on=function(t,e){return typeof t!="string"||typeof e!="function"?this:(this._listeners||(this._listeners={}),this._listeners[t]||(this._listeners[t]=[]),this._listeners[t].push(e),this)},n.prototype.off=function(t,e){if(typeof t!="string"||typeof e!="function")return this;var i=this._listeners&&this._listeners[t];if(!i||!i.length)return this;var s=i.indexOf(e);return s>=0&&i.splice(s,1),this},n.prototype.publish=function(t,e,i,s){var r=this._listeners&&this._listeners[t];if(!r||!r.length)return 0;for(var o=0;o<r.length;o++)r[o].call(this,e,i,s);return r.length},n.prototype.beginContact=function(t){this.publish("begin-contact",t)},n.prototype.endContact=function(t){this.publish("end-contact",t)},n.prototype.preSolve=function(t,e){this.publish("pre-solve",t,e)},n.prototype.postSolve=function(t,e){this.publish("post-solve",t,e)},n})(),be=(function(){function n(t,e,i){if(!(this instanceof n))return new n(t,e,i);typeof t>"u"?(this.x=0,this.y=0,this.z=0):typeof t=="object"?(this.x=t.x,this.y=t.y,this.z=t.z):(this.x=t,this.y=e,this.z=i)}return n.prototype._serialize=function(){return{x:this.x,y:this.y,z:this.z}},n._deserialize=function(t){var e=Object.create(n.prototype);return e.x=t.x,e.y=t.y,e.z=t.z,e},n.neo=function(t,e,i){var s=Object.create(n.prototype);return s.x=t,s.y=e,s.z=i,s},n.zero=function(){var t=Object.create(n.prototype);return t.x=0,t.y=0,t.z=0,t},n.clone=function(t){return n.neo(t.x,t.y,t.z)},n.prototype.toString=function(){return JSON.stringify(this)},n.isValid=function(t){return t===null||typeof t>"u"?!1:Number.isFinite(t.x)&&Number.isFinite(t.y)&&Number.isFinite(t.z)},n.assert=function(t){},n.prototype.setZero=function(){return this.x=0,this.y=0,this.z=0,this},n.prototype.set=function(t,e,i){return this.x=t,this.y=e,this.z=i,this},n.prototype.add=function(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this},n.prototype.sub=function(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this},n.prototype.mul=function(t){return this.x*=t,this.y*=t,this.z*=t,this},n.areEqual=function(t,e){return t===e||typeof t=="object"&&t!==null&&typeof e=="object"&&e!==null&&t.x===e.x&&t.y===e.y&&t.z===e.z},n.dot=function(t,e){return t.x*e.x+t.y*e.y+t.z*e.z},n.cross=function(t,e){return new n(t.y*e.z-t.z*e.y,t.z*e.x-t.x*e.z,t.x*e.y-t.y*e.x)},n.add=function(t,e){return new n(t.x+e.x,t.y+e.y,t.z+e.z)},n.sub=function(t,e){return new n(t.x-e.x,t.y-e.y,t.z-e.z)},n.mul=function(t,e){return new n(e*t.x,e*t.y,e*t.z)},n.prototype.neg=function(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this},n.neg=function(t){return new n(-t.x,-t.y,-t.z)},n})(),Rp=$(0,0),Ip=$(0,0),qs=(function(n){Ri(t,n);function t(e,i){var s=this;return s instanceof t?(s=n.call(this)||this,s.m_type=t.TYPE,s.m_radius=Ct.polygonRadius,s.m_vertex1=e?x.clone(e):x.zero(),s.m_vertex2=i?x.clone(i):x.zero(),s.m_vertex0=x.zero(),s.m_vertex3=x.zero(),s.m_hasVertex0=!1,s.m_hasVertex3=!1,s):new t(e,i)}return t.prototype._serialize=function(){return{type:this.m_type,vertex1:this.m_vertex1,vertex2:this.m_vertex2,vertex0:this.m_vertex0,vertex3:this.m_vertex3,hasVertex0:this.m_hasVertex0,hasVertex3:this.m_hasVertex3}},t._deserialize=function(e){var i=new t(e.vertex1,e.vertex2);return i.m_hasVertex0&&i.setPrevVertex(e.vertex0),i.m_hasVertex3&&i.setNextVertex(e.vertex3),i},t.prototype._reset=function(){},t.prototype.getRadius=function(){return this.m_radius},t.prototype.getType=function(){return this.m_type},t.prototype.setNext=function(e){return this.setNextVertex(e)},t.prototype.setNextVertex=function(e){return e?(this.m_vertex3.setVec2(e),this.m_hasVertex3=!0):(this.m_vertex3.setZero(),this.m_hasVertex3=!1),this},t.prototype.getNextVertex=function(){return this.m_vertex3},t.prototype.setPrev=function(e){return this.setPrevVertex(e)},t.prototype.setPrevVertex=function(e){return e?(this.m_vertex0.setVec2(e),this.m_hasVertex0=!0):(this.m_vertex0.setZero(),this.m_hasVertex0=!1),this},t.prototype.getPrevVertex=function(){return this.m_vertex0},t.prototype._set=function(e,i){return this.m_vertex1.setVec2(e),this.m_vertex2.setVec2(i),this.m_hasVertex0=!1,this.m_hasVertex3=!1,this},t.prototype._clone=function(){var e=new t;return e.m_type=this.m_type,e.m_radius=this.m_radius,e.m_vertex1.setVec2(this.m_vertex1),e.m_vertex2.setVec2(this.m_vertex2),e.m_vertex0.setVec2(this.m_vertex0),e.m_vertex3.setVec2(this.m_vertex3),e.m_hasVertex0=this.m_hasVertex0,e.m_hasVertex3=this.m_hasVertex3,e},t.prototype.getChildCount=function(){return 1},t.prototype.testPoint=function(e,i){return!1},t.prototype.rayCast=function(e,i,s,r){var o=et.mulTVec2(s.q,x.sub(i.p1,s.p)),a=et.mulTVec2(s.q,x.sub(i.p2,s.p)),l=x.sub(a,o),c=this.m_vertex1,h=this.m_vertex2,d=x.sub(h,c),u=x.neo(d.y,-d.x);u.normalize();var f=x.dot(u,x.sub(c,o)),p=x.dot(u,l);if(p==0)return!1;var g=f/p;if(g<0||i.maxFraction<g)return!1;var m=x.add(o,x.mulNumVec2(g,l)),_=x.sub(h,c),y=x.dot(_,_);if(y==0)return!1;var A=x.dot(x.sub(m,c),_)/y;return A<0||1<A?!1:(e.fraction=g,f>0?e.normal=et.mulVec2(s.q,u).neg():e.normal=et.mulVec2(s.q,u),!0)},t.prototype.computeAABB=function(e,i,s){te(Rp,i,this.m_vertex1),te(Ip,i,this.m_vertex2),xi.combinePoints(e,Rp,Ip),xi.extend(e,this.m_radius)},t.prototype.computeMass=function(e,i){e.mass=0,ke(e.center,.5,this.m_vertex1,.5,this.m_vertex2),e.I=0},t.prototype.computeDistanceProxy=function(e){e.m_vertices[0]=this.m_vertex1,e.m_vertices[1]=this.m_vertex2,e.m_vertices.length=2,e.m_count=2,e.m_radius=this.m_radius},t.TYPE="edge",t})(Br),Pp=$(0,0),Bp=$(0,0),_o=(function(n){Ri(t,n);function t(e,i){var s=this;return s instanceof t?(s=n.call(this)||this,s.m_type=t.TYPE,s.m_radius=Ct.polygonRadius,s.m_vertices=[],s.m_count=0,s.m_prevVertex=null,s.m_nextVertex=null,s.m_hasPrevVertex=!1,s.m_hasNextVertex=!1,s.m_isLoop=!!i,e&&e.length&&(i?s._createLoop(e):s._createChain(e)),s):new t(e,i)}return t.prototype._serialize=function(){var e={type:this.m_type,vertices:this.m_isLoop?this.m_vertices.slice(0,this.m_vertices.length-1):this.m_vertices,isLoop:this.m_isLoop,hasPrevVertex:this.m_hasPrevVertex,hasNextVertex:this.m_hasNextVertex,prevVertex:null,nextVertex:null};return this.m_prevVertex&&(e.prevVertex=this.m_prevVertex),this.m_nextVertex&&(e.nextVertex=this.m_nextVertex),e},t._deserialize=function(e,i,s){var r=[];if(e.vertices)for(var o=0;o<e.vertices.length;o++)r.push(s(x,e.vertices[o]));var a=new t(r,e.isLoop);return e.prevVertex&&a.setPrevVertex(e.prevVertex),e.nextVertex&&a.setNextVertex(e.nextVertex),a},t.prototype.getType=function(){return this.m_type},t.prototype.getRadius=function(){return this.m_radius},t.prototype._createLoop=function(e){if(!(e.length<3)){var i;this.m_vertices=[],this.m_count=e.length+1;for(var i=0;i<e.length;++i)this.m_vertices[i]=x.clone(e[i]);return this.m_vertices[e.length]=x.clone(e[0]),this.m_prevVertex=this.m_vertices[this.m_count-2],this.m_nextVertex=this.m_vertices[1],this.m_hasPrevVertex=!0,this.m_hasNextVertex=!0,this}},t.prototype._createChain=function(e){var i;this.m_vertices=[],this.m_count=e.length;for(var i=0;i<e.length;++i)this.m_vertices[i]=x.clone(e[i]);return this.m_prevVertex=null,this.m_nextVertex=null,this.m_hasPrevVertex=!1,this.m_hasNextVertex=!1,this},t.prototype._reset=function(){this.m_isLoop?this._createLoop(this.m_vertices.slice(0,this.m_vertices.length-1)):this._createChain(this.m_vertices)},t.prototype.setPrevVertex=function(e){this.m_prevVertex=e,this.m_hasPrevVertex=!0},t.prototype.getPrevVertex=function(){return this.m_prevVertex},t.prototype.setNextVertex=function(e){this.m_nextVertex=e,this.m_hasNextVertex=!0},t.prototype.getNextVertex=function(){return this.m_nextVertex},t.prototype._clone=function(){var e=new t;return e._createChain(this.m_vertices),e.m_type=this.m_type,e.m_radius=this.m_radius,e.m_prevVertex=this.m_prevVertex,e.m_nextVertex=this.m_nextVertex,e.m_hasPrevVertex=this.m_hasPrevVertex,e.m_hasNextVertex=this.m_hasNextVertex,e},t.prototype.getChildCount=function(){return this.m_count-1},t.prototype.getChildEdge=function(e,i){e.m_type=qs.TYPE,e.m_radius=this.m_radius,e.m_vertex1=this.m_vertices[i],e.m_vertex2=this.m_vertices[i+1],i>0?(e.m_vertex0=this.m_vertices[i-1],e.m_hasVertex0=!0):(e.m_vertex0=this.m_prevVertex,e.m_hasVertex0=this.m_hasPrevVertex),i<this.m_count-2?(e.m_vertex3=this.m_vertices[i+2],e.m_hasVertex3=!0):(e.m_vertex3=this.m_nextVertex,e.m_hasVertex3=this.m_hasNextVertex)},t.prototype.getVertex=function(e){return e<this.m_count?this.m_vertices[e]:this.m_vertices[0]},t.prototype.isLoop=function(){return this.m_isLoop},t.prototype.testPoint=function(e,i){return!1},t.prototype.rayCast=function(e,i,s,r){var o=new qs(this.getVertex(r),this.getVertex(r+1));return o.rayCast(e,i,s,0)},t.prototype.computeAABB=function(e,i,s){te(Pp,i,this.getVertex(s)),te(Bp,i,this.getVertex(s+1)),xi.combinePoints(e,Pp,Bp)},t.prototype.computeMass=function(e,i){e.mass=0,Gt(e.center),e.I=0},t.prototype.computeDistanceProxy=function(e,i){e.m_vertices[0]=this.getVertex(i),e.m_vertices[1]=this.getVertex(i+1),e.m_count=2,e.m_radius=this.m_radius},t.TYPE="chain",t})(Br),Lp=Math.max,Vu=Math.min,Sr=$(0,0),Dp=$(0,0),ua=$(0,0),oo=$(0,0),yr=$(0,0),Vs=$(0,0),jn=(function(n){Ri(t,n);function t(e){var i=this;return i instanceof t?(i=n.call(this)||this,i.m_type=t.TYPE,i.m_radius=Ct.polygonRadius,i.m_centroid=x.zero(),i.m_vertices=[],i.m_normals=[],i.m_count=0,e&&e.length&&i._set(e),i):new t(e)}return t.prototype._serialize=function(){return{type:this.m_type,vertices:this.m_vertices}},t._deserialize=function(e,i,s){var r=[];if(e.vertices)for(var o=0;o<e.vertices.length;o++)r.push(s(x,e.vertices[o]));var a=new t(r);return a},t.prototype.getType=function(){return this.m_type},t.prototype.getRadius=function(){return this.m_radius},t.prototype._clone=function(){var e=new t;e.m_type=this.m_type,e.m_radius=this.m_radius,e.m_count=this.m_count,e.m_centroid.setVec2(this.m_centroid);for(var i=0;i<this.m_count;i++)e.m_vertices.push(this.m_vertices[i].clone());for(var i=0;i<this.m_normals.length;i++)e.m_normals.push(this.m_normals[i].clone());return e},t.prototype.getChildCount=function(){return 1},t.prototype._reset=function(){this._set(this.m_vertices)},t.prototype._set=function(e){if(e.length<3){this._setAsBox(1,1);return}for(var i=Vu(e.length,Ct.maxPolygonVertices),s=[],r=0;r<i;++r){for(var o=e[r],a=!0,l=0;l<s.length;++l)if(x.distanceSquared(o,s[l])<.25*Ct.linearSlopSquared){a=!1;break}a&&s.push(x.clone(o))}if(i=s.length,i<3){this._setAsBox(1,1);return}for(var c=0,h=s[0].x,r=1;r<i;++r){var d=s[r].x;(d>h||d===h&&s[r].y<s[c].y)&&(c=r,h=d)}for(var u=[],f=0,p=c;;){u[f]=p;for(var g=0,l=1;l<i;++l){if(g===p){g=l;continue}var m=x.sub(s[g],s[u[f]]),o=x.sub(s[l],s[u[f]]),_=x.crossVec2Vec2(m,o);_<0&&(g=l),_===0&&o.lengthSquared()>m.lengthSquared()&&(g=l)}if(++f,p=g,g===c)break}if(f<3){this._setAsBox(1,1);return}this.m_count=f,this.m_vertices=[];for(var r=0;r<f;++r)this.m_vertices[r]=s[u[r]];for(var r=0;r<f;++r){var y=r,A=r+1<f?r+1:0,M=x.sub(this.m_vertices[A],this.m_vertices[y]);this.m_normals[r]=x.crossVec2Num(M,1),this.m_normals[r].normalize()}this.m_centroid=Nv(this.m_vertices,f)},t.prototype._setAsBox=function(e,i,s,r){if(this.m_vertices[0]=x.neo(e,-i),this.m_vertices[1]=x.neo(e,i),this.m_vertices[2]=x.neo(-e,i),this.m_vertices[3]=x.neo(-e,-i),this.m_normals[0]=x.neo(1,0),this.m_normals[1]=x.neo(0,1),this.m_normals[2]=x.neo(-1,0),this.m_normals[3]=x.neo(0,-1),this.m_count=4,s&&x.isValid(s)){r=r||0,Y(this.m_centroid,s);var o=Bn.identity();o.p.setVec2(s),o.q.setAngle(r);for(var a=0;a<this.m_count;++a)this.m_vertices[a]=Bn.mulVec2(o,this.m_vertices[a]),this.m_normals[a]=et.mulVec2(o.q,this.m_normals[a])}},t.prototype.testPoint=function(e,i){for(var s=Ju(Sr,e,i),r=0;r<this.m_count;++r){var o=ct(this.m_normals[r],s)-ct(this.m_normals[r],this.m_vertices[r]);if(o>0)return!1}return!0},t.prototype.rayCast=function(e,i,s,r){for(var o=et.mulTVec2(s.q,x.sub(i.p1,s.p)),a=et.mulTVec2(s.q,x.sub(i.p2,s.p)),l=x.sub(a,o),c=0,h=i.maxFraction,d=-1,u=0;u<this.m_count;++u){var f=x.dot(this.m_normals[u],x.sub(this.m_vertices[u],o)),p=x.dot(this.m_normals[u],l);if(p==0){if(f<0)return!1}else p<0&&f<c*p?(c=f/p,d=u):p>0&&f<h*p&&(h=f/p);if(h<c)return!1}return d>=0?(e.fraction=c,e.normal=et.mulVec2(s.q,this.m_normals[d]),!0):!1},t.prototype.computeAABB=function(e,i,s){for(var r=1/0,o=1/0,a=-1/0,l=-1/0,c=0;c<this.m_count;++c){var h=te(Sr,i,this.m_vertices[c]);r=Vu(r,h.x),a=Lp(a,h.x),o=Vu(o,h.y),l=Lp(l,h.y)}_i(e.lowerBound,r-this.m_radius,o-this.m_radius),_i(e.upperBound,a+this.m_radius,l+this.m_radius)},t.prototype.computeMass=function(e,i){Gt(yr);var s=0,r=0;Gt(Vs);for(var o=0;o<this.m_count;++o)mn(Vs,this.m_vertices[o]);Yt(Vs,1/this.m_count,Vs);for(var a=1/3,o=0;o<this.m_count;++o){ee(ua,this.m_vertices[o],Vs),o+1<this.m_count?ee(oo,this.m_vertices[o+1],Vs):ee(oo,this.m_vertices[0],Vs);var l=ae(ua,oo),c=.5*l;s+=c,ke(Sr,c*a,ua,c*a,oo),mn(yr,Sr);var h=ua.x,d=ua.y,u=oo.x,f=oo.y,p=h*h+u*h+u*u,g=d*d+f*d+f*f;r+=.25*a*l*(p+g)}e.mass=i*s,Yt(yr,1/s,yr),hv(e.center,yr,Vs),e.I=i*r,e.I+=e.mass*(ct(e.center,e.center)-ct(yr,yr))},t.prototype.validate=function(){for(var e=0;e<this.m_count;++e){var i=e,s=e<this.m_count-1?i+1:0,r=this.m_vertices[i];ee(Dp,this.m_vertices[s],r);for(var o=0;o<this.m_count;++o)if(!(o==i||o==s)){var a=ae(Dp,ee(Sr,this.m_vertices[o],r));if(a<0)return!1}}return!0},t.prototype.computeDistanceProxy=function(e){for(var i=0;i<this.m_count;++i)e.m_vertices[i]=this.m_vertices[i];e.m_vertices.length=this.m_count,e.m_count=this.m_count,e.m_radius=this.m_radius},t.TYPE="polygon",t})(Br);function Nv(n,t){for(var e=x.zero(),i=0,s=x.zero(),r,o=1/3,r=0;r<t;++r){var a=s,l=n[r],c=r+1<t?n[r+1]:n[0],h=x.sub(l,a),d=x.sub(c,a),u=x.crossVec2Vec2(h,d),f=.5*u;i+=f,$n(Sr,1,a,1,l,1,c),In(e,f*o,Sr)}return e.mul(1/i),e}var Fv=Math.sqrt,Uv=Math.PI,Np=$(0,0),ys=(function(n){Ri(t,n);function t(e,i){var s=this;return s instanceof t?(s=n.call(this)||this,s.m_type=t.TYPE,s.m_p=x.zero(),s.m_radius=1,typeof e=="object"&&x.isValid(e)?(s.m_p.setVec2(e),typeof i=="number"&&(s.m_radius=i)):typeof e=="number"&&(s.m_radius=e),s):new t(e,i)}return t.prototype._serialize=function(){return{type:this.m_type,p:this.m_p,radius:this.m_radius}},t._deserialize=function(e){return new t(e.p,e.radius)},t.prototype._reset=function(){},t.prototype.getType=function(){return this.m_type},t.prototype.getRadius=function(){return this.m_radius},t.prototype.getCenter=function(){return this.m_p},t.prototype._clone=function(){var e=new t;return e.m_type=this.m_type,e.m_radius=this.m_radius,e.m_p=this.m_p.clone(),e},t.prototype.getChildCount=function(){return 1},t.prototype.testPoint=function(e,i){var s=te(Np,e,this.m_p);return Cr(i,s)<=this.m_radius*this.m_radius},t.prototype.rayCast=function(e,i,s,r){var o=x.add(s.p,et.mulVec2(s.q,this.m_p)),a=x.sub(i.p1,o),l=x.dot(a,a)-this.m_radius*this.m_radius,c=x.sub(i.p2,i.p1),h=x.dot(a,c),d=x.dot(c,c),u=h*h-d*l;if(u<0||d<Fi)return!1;var f=-(h+Fv(u));return 0<=f&&f<=i.maxFraction*d?(f/=d,e.fraction=f,e.normal=x.add(a,x.mulNumVec2(f,c)),e.normal.normalize(),!0):!1},t.prototype.computeAABB=function(e,i,s){var r=te(Np,i,this.m_p);_i(e.lowerBound,r.x-this.m_radius,r.y-this.m_radius),_i(e.upperBound,r.x+this.m_radius,r.y+this.m_radius)},t.prototype.computeMass=function(e,i){e.mass=i*Uv*this.m_radius*this.m_radius,Y(e.center,this.m_p),e.I=e.mass*(.5*this.m_radius*this.m_radius+Er(this.m_p))},t.prototype.computeDistanceProxy=function(e){e.m_vertices[0]=this.m_p,e.m_vertices.length=1,e.m_count=1,e.m_radius=this.m_radius},t.TYPE="circle",t})(Br),Ov=Math.abs,Vv=Math.PI,zv={frequencyHz:0,dampingRatio:0},Fp=(function(n){Ri(t,n);function t(e,i,s,r,o){var a=this;if(!(a instanceof t))return new t(e,i,s,r,o);if(s&&r&&"m_type"in r&&"x"in s&&"y"in s){var l=s;s=r,r=l}return e=ji(e,zv),a=n.call(this,e,i,s)||this,i=a.m_bodyA,s=a.m_bodyB,a.m_type=t.TYPE,a.m_localAnchorA=x.clone(r?i.getLocalPoint(r):e.localAnchorA||x.zero()),a.m_localAnchorB=x.clone(o?s.getLocalPoint(o):e.localAnchorB||x.zero()),a.m_length=Number.isFinite(e.length)?e.length:x.distance(i.getWorldPoint(a.m_localAnchorA),s.getWorldPoint(a.m_localAnchorB)),a.m_frequencyHz=e.frequencyHz,a.m_dampingRatio=e.dampingRatio,a.m_impulse=0,a.m_gamma=0,a.m_bias=0,a}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,frequencyHz:this.m_frequencyHz,dampingRatio:this.m_dampingRatio,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,length:this.m_length,impulse:this.m_impulse,gamma:this.m_gamma,bias:this.m_bias}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(we,e.bodyA,i),e.bodyB=s(we,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){e.anchorA?this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)):e.localAnchorA&&this.m_localAnchorA.setVec2(e.localAnchorA),e.anchorB?this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)):e.localAnchorB&&this.m_localAnchorB.setVec2(e.localAnchorB),e.length>0?this.m_length=+e.length:e.length<0||(e.anchorA||e.anchorA||e.anchorA||e.anchorA)&&(this.m_length=x.distance(this.m_bodyA.getWorldPoint(this.m_localAnchorA),this.m_bodyB.getWorldPoint(this.m_localAnchorB))),Number.isFinite(e.frequencyHz)&&(this.m_frequencyHz=e.frequencyHz),Number.isFinite(e.dampingRatio)&&(this.m_dampingRatio=e.dampingRatio)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.setLength=function(e){this.m_length=e},t.prototype.getLength=function(){return this.m_length},t.prototype.setFrequency=function(e){this.m_frequencyHz=e},t.prototype.getFrequency=function(){return this.m_frequencyHz},t.prototype.setDampingRatio=function(e){this.m_dampingRatio=e},t.prototype.getDampingRatio=function(){return this.m_dampingRatio},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return x.mulNumVec2(this.m_impulse,this.m_u).mul(e)},t.prototype.getReactionTorque=function(e){return 0},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyA.c_velocity.v,o=this.m_bodyA.c_velocity.w,a=this.m_bodyB.c_position.c,l=this.m_bodyB.c_position.a,c=this.m_bodyB.c_velocity.v,h=this.m_bodyB.c_velocity.w,d=et.neo(s),u=et.neo(l);this.m_rA=et.mulVec2(d,x.sub(this.m_localAnchorA,this.m_localCenterA)),this.m_rB=et.mulVec2(u,x.sub(this.m_localAnchorB,this.m_localCenterB)),this.m_u=x.sub(x.add(a,this.m_rB),x.add(i,this.m_rA));var f=this.m_u.length();f>Ct.linearSlop?this.m_u.mul(1/f):this.m_u.setNum(0,0);var p=x.crossVec2Vec2(this.m_rA,this.m_u),g=x.crossVec2Vec2(this.m_rB,this.m_u),m=this.m_invMassA+this.m_invIA*p*p+this.m_invMassB+this.m_invIB*g*g;if(this.m_mass=m!=0?1/m:0,this.m_frequencyHz>0){var _=f-this.m_length,y=2*Vv*this.m_frequencyHz,A=2*this.m_mass*this.m_dampingRatio*y,M=this.m_mass*y*y,w=e.dt;this.m_gamma=w*(A+w*M),this.m_gamma=this.m_gamma!=0?1/this.m_gamma:0,this.m_bias=_*w*M*this.m_gamma,m+=this.m_gamma,this.m_mass=m!=0?1/m:0}else this.m_gamma=0,this.m_bias=0;if(e.warmStarting){this.m_impulse*=e.dtRatio;var S=x.mulNumVec2(this.m_impulse,this.m_u);r.subMul(this.m_invMassA,S),o-=this.m_invIA*x.crossVec2Vec2(this.m_rA,S),c.addMul(this.m_invMassB,S),h+=this.m_invIB*x.crossVec2Vec2(this.m_rB,S)}else this.m_impulse=0;this.m_bodyA.c_velocity.v.setVec2(r),this.m_bodyA.c_velocity.w=o,this.m_bodyB.c_velocity.v.setVec2(c),this.m_bodyB.c_velocity.w=h},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=x.add(i,x.crossNumVec2(s,this.m_rA)),l=x.add(r,x.crossNumVec2(o,this.m_rB)),c=x.dot(this.m_u,l)-x.dot(this.m_u,a),h=-this.m_mass*(c+this.m_bias+this.m_gamma*this.m_impulse);this.m_impulse+=h;var d=x.mulNumVec2(h,this.m_u);i.subMul(this.m_invMassA,d),s-=this.m_invIA*x.crossVec2Vec2(this.m_rA,d),r.addMul(this.m_invMassB,d),o+=this.m_invIB*x.crossVec2Vec2(this.m_rB,d),this.m_bodyA.c_velocity.v.setVec2(i),this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v.setVec2(r),this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){if(this.m_frequencyHz>0)return!0;var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=et.neo(s),l=et.neo(o),c=et.mulSub(a,this.m_localAnchorA,this.m_localCenterA),h=et.mulSub(l,this.m_localAnchorB,this.m_localCenterB),d=x.sub(x.add(r,h),x.add(i,c)),u=d.normalize(),f=gi(u-this.m_length,-Ct.maxLinearCorrection,Ct.maxLinearCorrection),p=-this.m_mass*f,g=x.mulNumVec2(p,d);return i.subMul(this.m_invMassA,g),s-=this.m_invIA*x.crossVec2Vec2(c,g),r.addMul(this.m_invMassB,g),o+=this.m_invIB*x.crossVec2Vec2(h,g),this.m_bodyA.c_position.c.setVec2(i),this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c.setVec2(r),this.m_bodyB.c_position.a=o,Ov(f)<Ct.linearSlop},t.TYPE="distance-joint",t})(Ei),kv={maxForce:0,maxTorque:0},Up=(function(n){Ri(t,n);function t(e,i,s,r){var o=this;return o instanceof t?(e=ji(e,kv),o=n.call(this,e,i,s)||this,i=o.m_bodyA,s=o.m_bodyB,o.m_type=t.TYPE,o.m_localAnchorA=x.clone(r?i.getLocalPoint(r):e.localAnchorA||x.zero()),o.m_localAnchorB=x.clone(r?s.getLocalPoint(r):e.localAnchorB||x.zero()),o.m_linearImpulse=x.zero(),o.m_angularImpulse=0,o.m_maxForce=e.maxForce,o.m_maxTorque=e.maxTorque,o):new t(e,i,s,r)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,maxForce:this.m_maxForce,maxTorque:this.m_maxTorque,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(we,e.bodyA,i),e.bodyB=s(we,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){e.anchorA?this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)):e.localAnchorA&&this.m_localAnchorA.setVec2(e.localAnchorA),e.anchorB?this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)):e.localAnchorB&&this.m_localAnchorB.setVec2(e.localAnchorB),Number.isFinite(e.maxForce)&&(this.m_maxForce=e.maxForce),Number.isFinite(e.maxTorque)&&(this.m_maxTorque=e.maxTorque)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.setMaxForce=function(e){this.m_maxForce=e},t.prototype.getMaxForce=function(){return this.m_maxForce},t.prototype.setMaxTorque=function(e){this.m_maxTorque=e},t.prototype.getMaxTorque=function(){return this.m_maxTorque},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return x.mulNumVec2(e,this.m_linearImpulse)},t.prototype.getReactionTorque=function(e){return e*this.m_angularImpulse},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.a,s=this.m_bodyA.c_velocity.v,r=this.m_bodyA.c_velocity.w,o=this.m_bodyB.c_position.a,a=this.m_bodyB.c_velocity.v,l=this.m_bodyB.c_velocity.w,c=et.neo(i),h=et.neo(o);this.m_rA=et.mulVec2(c,x.sub(this.m_localAnchorA,this.m_localCenterA)),this.m_rB=et.mulVec2(h,x.sub(this.m_localAnchorB,this.m_localCenterB));var d=this.m_invMassA,u=this.m_invMassB,f=this.m_invIA,p=this.m_invIB,g=new Ln;if(g.ex.x=d+u+f*this.m_rA.y*this.m_rA.y+p*this.m_rB.y*this.m_rB.y,g.ex.y=-f*this.m_rA.x*this.m_rA.y-p*this.m_rB.x*this.m_rB.y,g.ey.x=g.ex.y,g.ey.y=d+u+f*this.m_rA.x*this.m_rA.x+p*this.m_rB.x*this.m_rB.x,this.m_linearMass=g.getInverse(),this.m_angularMass=f+p,this.m_angularMass>0&&(this.m_angularMass=1/this.m_angularMass),e.warmStarting){this.m_linearImpulse.mul(e.dtRatio),this.m_angularImpulse*=e.dtRatio;var m=x.neo(this.m_linearImpulse.x,this.m_linearImpulse.y);s.subMul(d,m),r-=f*(x.crossVec2Vec2(this.m_rA,m)+this.m_angularImpulse),a.addMul(u,m),l+=p*(x.crossVec2Vec2(this.m_rB,m)+this.m_angularImpulse)}else this.m_linearImpulse.setZero(),this.m_angularImpulse=0;this.m_bodyA.c_velocity.v=s,this.m_bodyA.c_velocity.w=r,this.m_bodyB.c_velocity.v=a,this.m_bodyB.c_velocity.w=l},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=this.m_invMassA,l=this.m_invMassB,c=this.m_invIA,h=this.m_invIB,d=e.dt;{var u=o-s,f=-this.m_angularMass*u,p=this.m_angularImpulse,g=d*this.m_maxTorque;this.m_angularImpulse=gi(this.m_angularImpulse+f,-g,g),f=this.m_angularImpulse-p,s-=c*f,o+=h*f}{var u=x.sub(x.add(r,x.crossNumVec2(o,this.m_rB)),x.add(i,x.crossNumVec2(s,this.m_rA))),f=x.neg(Ln.mulVec2(this.m_linearMass,u)),p=this.m_linearImpulse;this.m_linearImpulse.add(f);var g=d*this.m_maxForce;this.m_linearImpulse.lengthSquared()>g*g&&(this.m_linearImpulse.normalize(),this.m_linearImpulse.mul(g)),f=x.sub(this.m_linearImpulse,p),i.subMul(a,f),s-=c*x.crossVec2Vec2(this.m_rA,f),r.addMul(l,f),o+=h*x.crossVec2Vec2(this.m_rB,f)}this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){return!0},t.TYPE="friction-joint",t})(Ei),Ws=(function(){function n(t,e,i){typeof t=="object"&&t!==null?(this.ex=be.clone(t),this.ey=be.clone(e),this.ez=be.clone(i)):(this.ex=be.zero(),this.ey=be.zero(),this.ez=be.zero())}return n.prototype.toString=function(){return JSON.stringify(this)},n.isValid=function(t){return t===null||typeof t>"u"?!1:be.isValid(t.ex)&&be.isValid(t.ey)&&be.isValid(t.ez)},n.assert=function(t){},n.prototype.setZero=function(){return this.ex.setZero(),this.ey.setZero(),this.ez.setZero(),this},n.prototype.solve33=function(t){var e=this.ey.y*this.ez.z-this.ey.z*this.ez.y,i=this.ey.z*this.ez.x-this.ey.x*this.ez.z,s=this.ey.x*this.ez.y-this.ey.y*this.ez.x,r=this.ex.x*e+this.ex.y*i+this.ex.z*s;r!==0&&(r=1/r);var o=new be;return e=this.ey.y*this.ez.z-this.ey.z*this.ez.y,i=this.ey.z*this.ez.x-this.ey.x*this.ez.z,s=this.ey.x*this.ez.y-this.ey.y*this.ez.x,o.x=r*(t.x*e+t.y*i+t.z*s),e=t.y*this.ez.z-t.z*this.ez.y,i=t.z*this.ez.x-t.x*this.ez.z,s=t.x*this.ez.y-t.y*this.ez.x,o.y=r*(this.ex.x*e+this.ex.y*i+this.ex.z*s),e=this.ey.y*t.z-this.ey.z*t.y,i=this.ey.z*t.x-this.ey.x*t.z,s=this.ey.x*t.y-this.ey.y*t.x,o.z=r*(this.ex.x*e+this.ex.y*i+this.ex.z*s),o},n.prototype.solve22=function(t){var e=this.ex.x,i=this.ey.x,s=this.ex.y,r=this.ey.y,o=e*r-i*s;o!==0&&(o=1/o);var a=x.zero();return a.x=o*(r*t.x-i*t.y),a.y=o*(e*t.y-s*t.x),a},n.prototype.getInverse22=function(t){var e=this.ex.x,i=this.ey.x,s=this.ex.y,r=this.ey.y,o=e*r-i*s;o!==0&&(o=1/o),t.ex.x=o*r,t.ey.x=-o*i,t.ex.z=0,t.ex.y=-o*s,t.ey.y=o*e,t.ey.z=0,t.ez.x=0,t.ez.y=0,t.ez.z=0},n.prototype.getSymInverse33=function(t){var e=be.dot(this.ex,be.cross(this.ey,this.ez));e!==0&&(e=1/e);var i=this.ex.x,s=this.ey.x,r=this.ez.x,o=this.ey.y,a=this.ez.y,l=this.ez.z;t.ex.x=e*(o*l-a*a),t.ex.y=e*(r*a-s*l),t.ex.z=e*(s*a-r*o),t.ey.x=t.ex.y,t.ey.y=e*(i*l-r*r),t.ey.z=e*(r*s-i*a),t.ez.x=t.ex.z,t.ez.y=t.ey.z,t.ez.z=e*(i*o-s*s)},n.mul=function(t,e){if(e&&"z"in e&&"y"in e&&"x"in e){var i=t.ex.x*e.x+t.ey.x*e.y+t.ez.x*e.z,s=t.ex.y*e.x+t.ey.y*e.y+t.ez.y*e.z,r=t.ex.z*e.x+t.ey.z*e.y+t.ez.z*e.z;return new be(i,s,r)}else if(e&&"y"in e&&"x"in e){var i=t.ex.x*e.x+t.ey.x*e.y,s=t.ex.y*e.x+t.ey.y*e.y;return x.neo(i,s)}},n.mulVec3=function(t,e){var i=t.ex.x*e.x+t.ey.x*e.y+t.ez.x*e.z,s=t.ex.y*e.x+t.ey.y*e.y+t.ez.y*e.z,r=t.ex.z*e.x+t.ey.z*e.y+t.ez.z*e.z;return new be(i,s,r)},n.mulVec2=function(t,e){var i=t.ex.x*e.x+t.ey.x*e.y,s=t.ex.y*e.x+t.ey.y*e.y;return x.neo(i,s)},n.add=function(t,e){return new n(be.add(t.ex,e.ex),be.add(t.ey,e.ey),be.add(t.ez,e.ez))},n})(),Op=Math.abs,fi;(function(n){n[n.inactiveLimit=0]="inactiveLimit",n[n.atLowerLimit=1]="atLowerLimit",n[n.atUpperLimit=2]="atUpperLimit",n[n.equalLimits=3]="equalLimits"})(fi||(fi={}));var ao={lowerAngle:0,upperAngle:0,maxMotorTorque:0,motorSpeed:0,enableLimit:!1,enableMotor:!1},Hs=(function(n){Ri(t,n);function t(e,i,s,r){var o=this,a,l,c,h,d,u;return o instanceof t?(e=e??{},o=n.call(this,e,i,s)||this,i=o.m_bodyA,s=o.m_bodyB,o.m_mass=new Ws,o.m_limitState=fi.inactiveLimit,o.m_type=t.TYPE,x.isValid(r)?o.m_localAnchorA=i.getLocalPoint(r):x.isValid(e.localAnchorA)?o.m_localAnchorA=x.clone(e.localAnchorA):o.m_localAnchorA=x.zero(),x.isValid(r)?o.m_localAnchorB=s.getLocalPoint(r):x.isValid(e.localAnchorB)?o.m_localAnchorB=x.clone(e.localAnchorB):o.m_localAnchorB=x.zero(),Number.isFinite(e.referenceAngle)?o.m_referenceAngle=e.referenceAngle:o.m_referenceAngle=s.getAngle()-i.getAngle(),o.m_impulse=new be,o.m_motorImpulse=0,o.m_lowerAngle=(a=e.lowerAngle)!==null&&a!==void 0?a:ao.lowerAngle,o.m_upperAngle=(l=e.upperAngle)!==null&&l!==void 0?l:ao.upperAngle,o.m_maxMotorTorque=(c=e.maxMotorTorque)!==null&&c!==void 0?c:ao.maxMotorTorque,o.m_motorSpeed=(h=e.motorSpeed)!==null&&h!==void 0?h:ao.motorSpeed,o.m_enableLimit=(d=e.enableLimit)!==null&&d!==void 0?d:ao.enableLimit,o.m_enableMotor=(u=e.enableMotor)!==null&&u!==void 0?u:ao.enableMotor,o):new t(e,i,s,r)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,lowerAngle:this.m_lowerAngle,upperAngle:this.m_upperAngle,maxMotorTorque:this.m_maxMotorTorque,motorSpeed:this.m_motorSpeed,enableLimit:this.m_enableLimit,enableMotor:this.m_enableMotor,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,referenceAngle:this.m_referenceAngle}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(we,e.bodyA,i),e.bodyB=s(we,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){e.anchorA?this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)):e.localAnchorA&&this.m_localAnchorA.setVec2(e.localAnchorA),e.anchorB?this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)):e.localAnchorB&&this.m_localAnchorB.setVec2(e.localAnchorB),Number.isFinite(e.referenceAngle)&&(this.m_referenceAngle=e.referenceAngle),e.enableLimit!==void 0&&(this.m_enableLimit=e.enableLimit),Number.isFinite(e.lowerAngle)&&(this.m_lowerAngle=e.lowerAngle),Number.isFinite(e.upperAngle)&&(this.m_upperAngle=e.upperAngle),Number.isFinite(e.maxMotorTorque)&&(this.m_maxMotorTorque=e.maxMotorTorque),Number.isFinite(e.motorSpeed)&&(this.m_motorSpeed=e.motorSpeed),e.enableMotor!==void 0&&(this.m_enableMotor=e.enableMotor)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.getReferenceAngle=function(){return this.m_referenceAngle},t.prototype.getJointAngle=function(){var e=this.m_bodyA,i=this.m_bodyB;return i.m_sweep.a-e.m_sweep.a-this.m_referenceAngle},t.prototype.getJointSpeed=function(){var e=this.m_bodyA,i=this.m_bodyB;return i.m_angularVelocity-e.m_angularVelocity},t.prototype.isMotorEnabled=function(){return this.m_enableMotor},t.prototype.enableMotor=function(e){e!=this.m_enableMotor&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_enableMotor=e)},t.prototype.getMotorTorque=function(e){return e*this.m_motorImpulse},t.prototype.setMotorSpeed=function(e){e!=this.m_motorSpeed&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_motorSpeed=e)},t.prototype.getMotorSpeed=function(){return this.m_motorSpeed},t.prototype.setMaxMotorTorque=function(e){e!=this.m_maxMotorTorque&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_maxMotorTorque=e)},t.prototype.getMaxMotorTorque=function(){return this.m_maxMotorTorque},t.prototype.isLimitEnabled=function(){return this.m_enableLimit},t.prototype.enableLimit=function(e){e!=this.m_enableLimit&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_enableLimit=e,this.m_impulse.z=0)},t.prototype.getLowerLimit=function(){return this.m_lowerAngle},t.prototype.getUpperLimit=function(){return this.m_upperAngle},t.prototype.setLimits=function(e,i){(e!=this.m_lowerAngle||i!=this.m_upperAngle)&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_impulse.z=0,this.m_lowerAngle=e,this.m_upperAngle=i)},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return x.neo(this.m_impulse.x,this.m_impulse.y).mul(e)},t.prototype.getReactionTorque=function(e){return e*this.m_impulse.z},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.a,s=this.m_bodyA.c_velocity.v,r=this.m_bodyA.c_velocity.w,o=this.m_bodyB.c_position.a,a=this.m_bodyB.c_velocity.v,l=this.m_bodyB.c_velocity.w,c=et.neo(i),h=et.neo(o);this.m_rA=et.mulVec2(c,x.sub(this.m_localAnchorA,this.m_localCenterA)),this.m_rB=et.mulVec2(h,x.sub(this.m_localAnchorB,this.m_localCenterB));var d=this.m_invMassA,u=this.m_invMassB,f=this.m_invIA,p=this.m_invIB,g=f+p===0;if(this.m_mass.ex.x=d+u+this.m_rA.y*this.m_rA.y*f+this.m_rB.y*this.m_rB.y*p,this.m_mass.ey.x=-this.m_rA.y*this.m_rA.x*f-this.m_rB.y*this.m_rB.x*p,this.m_mass.ez.x=-this.m_rA.y*f-this.m_rB.y*p,this.m_mass.ex.y=this.m_mass.ey.x,this.m_mass.ey.y=d+u+this.m_rA.x*this.m_rA.x*f+this.m_rB.x*this.m_rB.x*p,this.m_mass.ez.y=this.m_rA.x*f+this.m_rB.x*p,this.m_mass.ex.z=this.m_mass.ez.x,this.m_mass.ey.z=this.m_mass.ez.y,this.m_mass.ez.z=f+p,this.m_motorMass=f+p,this.m_motorMass>0&&(this.m_motorMass=1/this.m_motorMass),(this.m_enableMotor==!1||g)&&(this.m_motorImpulse=0),this.m_enableLimit&&g==!1){var m=o-i-this.m_referenceAngle;Op(this.m_upperAngle-this.m_lowerAngle)<2*Ct.angularSlop?this.m_limitState=fi.equalLimits:m<=this.m_lowerAngle?(this.m_limitState!=fi.atLowerLimit&&(this.m_impulse.z=0),this.m_limitState=fi.atLowerLimit):m>=this.m_upperAngle?(this.m_limitState!=fi.atUpperLimit&&(this.m_impulse.z=0),this.m_limitState=fi.atUpperLimit):(this.m_limitState=fi.inactiveLimit,this.m_impulse.z=0)}else this.m_limitState=fi.inactiveLimit;if(e.warmStarting){this.m_impulse.mul(e.dtRatio),this.m_motorImpulse*=e.dtRatio;var _=x.neo(this.m_impulse.x,this.m_impulse.y);s.subMul(d,_),r-=f*(x.crossVec2Vec2(this.m_rA,_)+this.m_motorImpulse+this.m_impulse.z),a.addMul(u,_),l+=p*(x.crossVec2Vec2(this.m_rB,_)+this.m_motorImpulse+this.m_impulse.z)}else this.m_impulse.setZero(),this.m_motorImpulse=0;this.m_bodyA.c_velocity.v=s,this.m_bodyA.c_velocity.w=r,this.m_bodyB.c_velocity.v=a,this.m_bodyB.c_velocity.w=l},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=this.m_invMassA,l=this.m_invMassB,c=this.m_invIA,h=this.m_invIB,d=c+h===0;if(this.m_enableMotor&&this.m_limitState!=fi.equalLimits&&d==!1){var u=o-s-this.m_motorSpeed,f=-this.m_motorMass*u,p=this.m_motorImpulse,g=e.dt*this.m_maxMotorTorque;this.m_motorImpulse=gi(this.m_motorImpulse+f,-g,g),f=this.m_motorImpulse-p,s-=c*f,o+=h*f}if(this.m_enableLimit&&this.m_limitState!=fi.inactiveLimit&&d==!1){var m=x.zero();m.addCombine(1,r,1,x.crossNumVec2(o,this.m_rB)),m.subCombine(1,i,1,x.crossNumVec2(s,this.m_rA));var _=o-s,u=new be(m.x,m.y,_),f=be.neg(this.m_mass.solve33(u));if(this.m_limitState==fi.equalLimits)this.m_impulse.add(f);else if(this.m_limitState==fi.atLowerLimit){var y=this.m_impulse.z+f.z;if(y<0){var A=x.combine(-1,m,this.m_impulse.z,x.neo(this.m_mass.ez.x,this.m_mass.ez.y)),M=this.m_mass.solve22(A);f.x=M.x,f.y=M.y,f.z=-this.m_impulse.z,this.m_impulse.x+=M.x,this.m_impulse.y+=M.y,this.m_impulse.z=0}else this.m_impulse.add(f)}else if(this.m_limitState==fi.atUpperLimit){var y=this.m_impulse.z+f.z;if(y>0){var A=x.combine(-1,m,this.m_impulse.z,x.neo(this.m_mass.ez.x,this.m_mass.ez.y)),M=this.m_mass.solve22(A);f.x=M.x,f.y=M.y,f.z=-this.m_impulse.z,this.m_impulse.x+=M.x,this.m_impulse.y+=M.y,this.m_impulse.z=0}else this.m_impulse.add(f)}var w=x.neo(f.x,f.y);i.subMul(a,w),s-=c*(x.crossVec2Vec2(this.m_rA,w)+f.z),r.addMul(l,w),o+=h*(x.crossVec2Vec2(this.m_rB,w)+f.z)}else{var u=x.zero();u.addCombine(1,r,1,x.crossNumVec2(o,this.m_rB)),u.subCombine(1,i,1,x.crossNumVec2(s,this.m_rA));var f=this.m_mass.solve22(x.neg(u));this.m_impulse.x+=f.x,this.m_impulse.y+=f.y,i.subMul(a,f),s-=c*x.crossVec2Vec2(this.m_rA,f),r.addMul(l,f),o+=h*x.crossVec2Vec2(this.m_rB,f)}this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=et.neo(s),l=et.neo(o),c=0,h=0,d=this.m_invIA+this.m_invIB==0;if(this.m_enableLimit&&this.m_limitState!=fi.inactiveLimit&&d==!1){var u=o-s-this.m_referenceAngle,f=0;if(this.m_limitState==fi.equalLimits){var p=gi(u-this.m_lowerAngle,-Ct.maxAngularCorrection,Ct.maxAngularCorrection);f=-this.m_motorMass*p,c=Op(p)}else if(this.m_limitState==fi.atLowerLimit){var p=u-this.m_lowerAngle;c=-p,p=gi(p+Ct.angularSlop,-Ct.maxAngularCorrection,0),f=-this.m_motorMass*p}else if(this.m_limitState==fi.atUpperLimit){var p=u-this.m_upperAngle;c=p,p=gi(p-Ct.angularSlop,0,Ct.maxAngularCorrection),f=-this.m_motorMass*p}s-=this.m_invIA*f,o+=this.m_invIB*f}{a.setAngle(s),l.setAngle(o);var g=et.mulVec2(a,x.sub(this.m_localAnchorA,this.m_localCenterA)),m=et.mulVec2(l,x.sub(this.m_localAnchorB,this.m_localCenterB)),p=x.zero();p.addCombine(1,r,1,m),p.subCombine(1,i,1,g),h=p.length();var _=this.m_invMassA,y=this.m_invMassB,A=this.m_invIA,M=this.m_invIB,w=new Ln;w.ex.x=_+y+A*g.y*g.y+M*m.y*m.y,w.ex.y=-A*g.x*g.y-M*m.x*m.y,w.ey.x=w.ex.y,w.ey.y=_+y+A*g.x*g.x+M*m.x*m.x;var S=x.neg(w.solve(p));i.subMul(_,S),s-=A*x.crossVec2Vec2(g,S),r.addMul(y,S),o+=M*x.crossVec2Vec2(m,S)}return this.m_bodyA.c_position.c.setVec2(i),this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c.setVec2(r),this.m_bodyB.c_position.a=o,h<=Ct.linearSlop&&c<=Ct.angularSlop},t.TYPE="revolute-joint",t})(Ei),fa=Math.abs,Vp=Math.max,Gv=Math.min,Wi;(function(n){n[n.inactiveLimit=0]="inactiveLimit",n[n.atLowerLimit=1]="atLowerLimit",n[n.atUpperLimit=2]="atUpperLimit",n[n.equalLimits=3]="equalLimits"})(Wi||(Wi={}));var Hv={enableLimit:!1,lowerTranslation:0,upperTranslation:0,enableMotor:!1,maxMotorForce:0,motorSpeed:0},zp=(function(n){Ri(t,n);function t(e,i,s,r,o){var a=this;return a instanceof t?(e=ji(e,Hv),a=n.call(this,e,i,s)||this,i=a.m_bodyA,s=a.m_bodyB,a.m_type=t.TYPE,a.m_localAnchorA=x.clone(r?i.getLocalPoint(r):e.localAnchorA||x.zero()),a.m_localAnchorB=x.clone(r?s.getLocalPoint(r):e.localAnchorB||x.zero()),a.m_localXAxisA=x.clone(o?i.getLocalVector(o):e.localAxisA||x.neo(1,0)),a.m_localXAxisA.normalize(),a.m_localYAxisA=x.crossNumVec2(1,a.m_localXAxisA),a.m_referenceAngle=Number.isFinite(e.referenceAngle)?e.referenceAngle:s.getAngle()-i.getAngle(),a.m_impulse=new be,a.m_motorMass=0,a.m_motorImpulse=0,a.m_lowerTranslation=e.lowerTranslation,a.m_upperTranslation=e.upperTranslation,a.m_maxMotorForce=e.maxMotorForce,a.m_motorSpeed=e.motorSpeed,a.m_enableLimit=e.enableLimit,a.m_enableMotor=e.enableMotor,a.m_limitState=Wi.inactiveLimit,a.m_axis=x.zero(),a.m_perp=x.zero(),a.m_K=new Ws,a):new t(e,i,s,r,o)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,lowerTranslation:this.m_lowerTranslation,upperTranslation:this.m_upperTranslation,maxMotorForce:this.m_maxMotorForce,motorSpeed:this.m_motorSpeed,enableLimit:this.m_enableLimit,enableMotor:this.m_enableMotor,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,localAxisA:this.m_localXAxisA,referenceAngle:this.m_referenceAngle}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(we,e.bodyA,i),e.bodyB=s(we,e.bodyB,i),e.localAxisA=x.clone(e.localAxisA);var r=new t(e);return r},t.prototype._reset=function(e){e.anchorA?this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)):e.localAnchorA&&this.m_localAnchorA.setVec2(e.localAnchorA),e.anchorB?this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)):e.localAnchorB&&this.m_localAnchorB.setVec2(e.localAnchorB),e.localAxisA&&(this.m_localXAxisA.setVec2(e.localAxisA),this.m_localYAxisA.setVec2(x.crossNumVec2(1,e.localAxisA))),Number.isFinite(e.referenceAngle)&&(this.m_referenceAngle=e.referenceAngle),typeof e.enableLimit<"u"&&(this.m_enableLimit=!!e.enableLimit),Number.isFinite(e.lowerTranslation)&&(this.m_lowerTranslation=e.lowerTranslation),Number.isFinite(e.upperTranslation)&&(this.m_upperTranslation=e.upperTranslation),typeof e.enableMotor<"u"&&(this.m_enableMotor=!!e.enableMotor),Number.isFinite(e.maxMotorForce)&&(this.m_maxMotorForce=e.maxMotorForce),Number.isFinite(e.motorSpeed)&&(this.m_motorSpeed=e.motorSpeed)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.getLocalAxisA=function(){return this.m_localXAxisA},t.prototype.getReferenceAngle=function(){return this.m_referenceAngle},t.prototype.getJointTranslation=function(){var e=this.m_bodyA.getWorldPoint(this.m_localAnchorA),i=this.m_bodyB.getWorldPoint(this.m_localAnchorB),s=x.sub(i,e),r=this.m_bodyA.getWorldVector(this.m_localXAxisA),o=x.dot(s,r);return o},t.prototype.getJointSpeed=function(){var e=this.m_bodyA,i=this.m_bodyB,s=et.mulVec2(e.m_xf.q,x.sub(this.m_localAnchorA,e.m_sweep.localCenter)),r=et.mulVec2(i.m_xf.q,x.sub(this.m_localAnchorB,i.m_sweep.localCenter)),o=x.add(e.m_sweep.c,s),a=x.add(i.m_sweep.c,r),l=x.sub(a,o),c=et.mulVec2(e.m_xf.q,this.m_localXAxisA),h=e.m_linearVelocity,d=i.m_linearVelocity,u=e.m_angularVelocity,f=i.m_angularVelocity,p=x.dot(l,x.crossNumVec2(u,c))+x.dot(c,x.sub(x.addCrossNumVec2(d,f,r),x.addCrossNumVec2(h,u,s)));return p},t.prototype.isLimitEnabled=function(){return this.m_enableLimit},t.prototype.enableLimit=function(e){e!=this.m_enableLimit&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_enableLimit=e,this.m_impulse.z=0)},t.prototype.getLowerLimit=function(){return this.m_lowerTranslation},t.prototype.getUpperLimit=function(){return this.m_upperTranslation},t.prototype.setLimits=function(e,i){(e!=this.m_lowerTranslation||i!=this.m_upperTranslation)&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_lowerTranslation=e,this.m_upperTranslation=i,this.m_impulse.z=0)},t.prototype.isMotorEnabled=function(){return this.m_enableMotor},t.prototype.enableMotor=function(e){e!=this.m_enableMotor&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_enableMotor=e)},t.prototype.setMotorSpeed=function(e){e!=this.m_motorSpeed&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_motorSpeed=e)},t.prototype.setMaxMotorForce=function(e){e!=this.m_maxMotorForce&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_maxMotorForce=e)},t.prototype.getMaxMotorForce=function(){return this.m_maxMotorForce},t.prototype.getMotorSpeed=function(){return this.m_motorSpeed},t.prototype.getMotorForce=function(e){return e*this.m_motorImpulse},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return x.combine(this.m_impulse.x,this.m_perp,this.m_motorImpulse+this.m_impulse.z,this.m_axis).mul(e)},t.prototype.getReactionTorque=function(e){return e*this.m_impulse.y},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyA.c_velocity.v,o=this.m_bodyA.c_velocity.w,a=this.m_bodyB.c_position.c,l=this.m_bodyB.c_position.a,c=this.m_bodyB.c_velocity.v,h=this.m_bodyB.c_velocity.w,d=et.neo(s),u=et.neo(l),f=et.mulVec2(d,x.sub(this.m_localAnchorA,this.m_localCenterA)),p=et.mulVec2(u,x.sub(this.m_localAnchorB,this.m_localCenterB)),g=x.zero();g.addCombine(1,a,1,p),g.subCombine(1,i,1,f);var m=this.m_invMassA,_=this.m_invMassB,y=this.m_invIA,A=this.m_invIB;this.m_axis=et.mulVec2(d,this.m_localXAxisA),this.m_a1=x.crossVec2Vec2(x.add(g,f),this.m_axis),this.m_a2=x.crossVec2Vec2(p,this.m_axis),this.m_motorMass=m+_+y*this.m_a1*this.m_a1+A*this.m_a2*this.m_a2,this.m_motorMass>0&&(this.m_motorMass=1/this.m_motorMass);{this.m_perp=et.mulVec2(d,this.m_localYAxisA),this.m_s1=x.crossVec2Vec2(x.add(g,f),this.m_perp),this.m_s2=x.crossVec2Vec2(p,this.m_perp),x.crossVec2Vec2(f,this.m_perp);var M=m+_+y*this.m_s1*this.m_s1+A*this.m_s2*this.m_s2,w=y*this.m_s1+A*this.m_s2,S=y*this.m_s1*this.m_a1+A*this.m_s2*this.m_a2,v=y+A;v==0&&(v=1);var b=y*this.m_a1+A*this.m_a2,I=m+_+y*this.m_a1*this.m_a1+A*this.m_a2*this.m_a2;this.m_K.ex.set(M,w,S),this.m_K.ey.set(w,v,b),this.m_K.ez.set(S,b,I)}if(this.m_enableLimit){var C=x.dot(this.m_axis,g);fa(this.m_upperTranslation-this.m_lowerTranslation)<2*Ct.linearSlop?this.m_limitState=Wi.equalLimits:C<=this.m_lowerTranslation?this.m_limitState!=Wi.atLowerLimit&&(this.m_limitState=Wi.atLowerLimit,this.m_impulse.z=0):C>=this.m_upperTranslation?this.m_limitState!=Wi.atUpperLimit&&(this.m_limitState=Wi.atUpperLimit,this.m_impulse.z=0):(this.m_limitState=Wi.inactiveLimit,this.m_impulse.z=0)}else this.m_limitState=Wi.inactiveLimit,this.m_impulse.z=0;if(this.m_enableMotor==!1&&(this.m_motorImpulse=0),e.warmStarting){this.m_impulse.mul(e.dtRatio),this.m_motorImpulse*=e.dtRatio;var R=x.combine(this.m_impulse.x,this.m_perp,this.m_motorImpulse+this.m_impulse.z,this.m_axis),L=this.m_impulse.x*this.m_s1+this.m_impulse.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_a1,B=this.m_impulse.x*this.m_s2+this.m_impulse.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_a2;r.subMul(m,R),o-=y*L,c.addMul(_,R),h+=A*B}else this.m_impulse.setZero(),this.m_motorImpulse=0;this.m_bodyA.c_velocity.v.setVec2(r),this.m_bodyA.c_velocity.w=o,this.m_bodyB.c_velocity.v.setVec2(c),this.m_bodyB.c_velocity.w=h},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=this.m_invMassA,l=this.m_invMassB,c=this.m_invIA,h=this.m_invIB;if(this.m_enableMotor&&this.m_limitState!=Wi.equalLimits){var d=x.dot(this.m_axis,x.sub(r,i))+this.m_a2*o-this.m_a1*s,u=this.m_motorMass*(this.m_motorSpeed-d),f=this.m_motorImpulse,p=e.dt*this.m_maxMotorForce;this.m_motorImpulse=gi(this.m_motorImpulse+u,-p,p),u=this.m_motorImpulse-f;var g=x.mulNumVec2(u,this.m_axis),m=u*this.m_a1,_=u*this.m_a2;i.subMul(a,g),s-=c*m,r.addMul(l,g),o+=h*_}var y=x.zero();if(y.x+=x.dot(this.m_perp,r)+this.m_s2*o,y.x-=x.dot(this.m_perp,i)+this.m_s1*s,y.y=o-s,this.m_enableLimit&&this.m_limitState!=Wi.inactiveLimit){var A=0;A+=x.dot(this.m_axis,r)+this.m_a2*o,A-=x.dot(this.m_axis,i)+this.m_a1*s;var d=new be(y.x,y.y,A),M=be.clone(this.m_impulse),w=this.m_K.solve33(be.neg(d));this.m_impulse.add(w),this.m_limitState==Wi.atLowerLimit?this.m_impulse.z=Vp(this.m_impulse.z,0):this.m_limitState==Wi.atUpperLimit&&(this.m_impulse.z=Gv(this.m_impulse.z,0));var S=x.combine(-1,y,-(this.m_impulse.z-M.z),x.neo(this.m_K.ez.x,this.m_K.ez.y)),v=x.add(this.m_K.solve22(S),x.neo(M.x,M.y));this.m_impulse.x=v.x,this.m_impulse.y=v.y,w=be.sub(this.m_impulse,M);var g=x.combine(w.x,this.m_perp,w.z,this.m_axis),m=w.x*this.m_s1+w.y+w.z*this.m_a1,_=w.x*this.m_s2+w.y+w.z*this.m_a2;i.subMul(a,g),s-=c*m,r.addMul(l,g),o+=h*_}else{var w=this.m_K.solve22(x.neg(y));this.m_impulse.x+=w.x,this.m_impulse.y+=w.y;var g=x.mulNumVec2(w.x,this.m_perp),m=w.x*this.m_s1+w.y,_=w.x*this.m_s2+w.y;i.subMul(a,g),s-=c*m,r.addMul(l,g),o+=h*_}this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=et.neo(s),l=et.neo(o),c=this.m_invMassA,h=this.m_invMassB,d=this.m_invIA,u=this.m_invIB,f=et.mulVec2(a,x.sub(this.m_localAnchorA,this.m_localCenterA)),p=et.mulVec2(l,x.sub(this.m_localAnchorB,this.m_localCenterB)),g=x.sub(x.add(r,p),x.add(i,f)),m=et.mulVec2(a,this.m_localXAxisA),_=x.crossVec2Vec2(x.add(g,f),m),y=x.crossVec2Vec2(p,m),A=et.mulVec2(a,this.m_localYAxisA),M=x.crossVec2Vec2(x.add(g,f),A),w=x.crossVec2Vec2(p,A),S=new be,v=x.zero();v.x=x.dot(A,g),v.y=o-s-this.m_referenceAngle;var b=fa(v.x),I=fa(v.y),C=Ct.linearSlop,R=Ct.maxLinearCorrection,L=!1,B=0;if(this.m_enableLimit){var U=x.dot(m,g);fa(this.m_upperTranslation-this.m_lowerTranslation)<2*C?(B=gi(U,-R,R),b=Vp(b,fa(U)),L=!0):U<=this.m_lowerTranslation?(B=gi(U-this.m_lowerTranslation+C,-R,0),b=Math.max(b,this.m_lowerTranslation-U),L=!0):U>=this.m_upperTranslation&&(B=gi(U-this.m_upperTranslation-C,0,R),b=Math.max(b,U-this.m_upperTranslation),L=!0)}if(L){var k=c+h+d*M*M+u*w*w,N=d*M+u*w,F=d*M*_+u*w*y,X=d+u;X==0&&(X=1);var G=d*_+u*y,tt=c+h+d*_*_+u*y*y,lt=new Ws;lt.ex.set(k,N,F),lt.ey.set(N,X,G),lt.ez.set(F,G,tt);var St=new be;St.x=v.x,St.y=v.y,St.z=B,S=lt.solve33(be.neg(St))}else{var k=c+h+d*M*M+u*w*w,N=d*M+u*w,X=d+u;X==0&&(X=1);var lt=new Ln;lt.ex.setNum(k,N),lt.ey.setNum(N,X);var Ht=lt.solve(x.neg(v));S.x=Ht.x,S.y=Ht.y,S.z=0}var Z=x.combine(S.x,A,S.z,m),ft=S.x*M+S.y+S.z*_,It=S.x*w+S.y+S.z*y;return i.subMul(c,Z),s-=d*ft,r.addMul(h,Z),o+=u*It,this.m_bodyA.c_position.c=i,this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c=r,this.m_bodyB.c_position.a=o,b<=Ct.linearSlop&&I<=Ct.angularSlop},t.TYPE="prismatic-joint",t})(Ei),Wv={ratio:1},kp=(function(n){Ri(t,n);function t(e,i,s,r,o,a){var l=this;if(!(l instanceof t))return new t(e,i,s,r,o,a);e=ji(e,Wv),l=n.call(this,e,i,s)||this,i=l.m_bodyA,s=l.m_bodyB,l.m_type=t.TYPE,l.m_joint1=r||e.joint1,l.m_joint2=o||e.joint2,l.m_ratio=Number.isFinite(a)?a:e.ratio,l.m_type1=l.m_joint1.getType(),l.m_type2=l.m_joint2.getType();var c,h;l.m_bodyC=l.m_joint1.getBodyA(),l.m_bodyA=l.m_joint1.getBodyB();var d=l.m_bodyA.m_xf,u=l.m_bodyA.m_sweep.a,f=l.m_bodyC.m_xf,p=l.m_bodyC.m_sweep.a;if(l.m_type1===Hs.TYPE){var g=l.m_joint1;l.m_localAnchorC=g.m_localAnchorA,l.m_localAnchorA=g.m_localAnchorB,l.m_referenceAngleA=g.m_referenceAngle,l.m_localAxisC=x.zero(),c=u-p-l.m_referenceAngleA}else{var m=l.m_joint1;l.m_localAnchorC=m.m_localAnchorA,l.m_localAnchorA=m.m_localAnchorB,l.m_referenceAngleA=m.m_referenceAngle,l.m_localAxisC=m.m_localXAxisA;var _=l.m_localAnchorC,y=et.mulTVec2(f.q,x.add(et.mulVec2(d.q,l.m_localAnchorA),x.sub(d.p,f.p)));c=x.dot(y,l.m_localAxisC)-x.dot(_,l.m_localAxisC)}l.m_bodyD=l.m_joint2.getBodyA(),l.m_bodyB=l.m_joint2.getBodyB();var A=l.m_bodyB.m_xf,M=l.m_bodyB.m_sweep.a,w=l.m_bodyD.m_xf,S=l.m_bodyD.m_sweep.a;if(l.m_type2===Hs.TYPE){var g=l.m_joint2;l.m_localAnchorD=g.m_localAnchorA,l.m_localAnchorB=g.m_localAnchorB,l.m_referenceAngleB=g.m_referenceAngle,l.m_localAxisD=x.zero(),h=M-S-l.m_referenceAngleB}else{var m=l.m_joint2;l.m_localAnchorD=m.m_localAnchorA,l.m_localAnchorB=m.m_localAnchorB,l.m_referenceAngleB=m.m_referenceAngle,l.m_localAxisD=m.m_localXAxisA;var v=l.m_localAnchorD,b=et.mulTVec2(w.q,x.add(et.mulVec2(A.q,l.m_localAnchorB),x.sub(A.p,w.p)));h=x.dot(b,l.m_localAxisD)-x.dot(v,l.m_localAxisD)}return l.m_constant=c+l.m_ratio*h,l.m_impulse=0,l}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,joint1:this.m_joint1,joint2:this.m_joint2,ratio:this.m_ratio}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(we,e.bodyA,i),e.bodyB=s(we,e.bodyB,i),e.joint1=s(Ei,e.joint1,i),e.joint2=s(Ei,e.joint2,i);var r=new t(e);return r},t.prototype._reset=function(e){Number.isFinite(e.ratio)&&(this.m_ratio=e.ratio)},t.prototype.getJoint1=function(){return this.m_joint1},t.prototype.getJoint2=function(){return this.m_joint2},t.prototype.setRatio=function(e){this.m_ratio=e},t.prototype.getRatio=function(){return this.m_ratio},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return x.mulNumVec2(this.m_impulse,this.m_JvAC).mul(e)},t.prototype.getReactionTorque=function(e){var i=this.m_impulse*this.m_JwA;return e*i},t.prototype.initVelocityConstraints=function(e){this.m_lcA=this.m_bodyA.m_sweep.localCenter,this.m_lcB=this.m_bodyB.m_sweep.localCenter,this.m_lcC=this.m_bodyC.m_sweep.localCenter,this.m_lcD=this.m_bodyD.m_sweep.localCenter,this.m_mA=this.m_bodyA.m_invMass,this.m_mB=this.m_bodyB.m_invMass,this.m_mC=this.m_bodyC.m_invMass,this.m_mD=this.m_bodyD.m_invMass,this.m_iA=this.m_bodyA.m_invI,this.m_iB=this.m_bodyB.m_invI,this.m_iC=this.m_bodyC.m_invI,this.m_iD=this.m_bodyD.m_invI;var i=this.m_bodyA.c_position.a,s=this.m_bodyA.c_velocity.v,r=this.m_bodyA.c_velocity.w,o=this.m_bodyB.c_position.a,a=this.m_bodyB.c_velocity.v,l=this.m_bodyB.c_velocity.w,c=this.m_bodyC.c_position.a,h=this.m_bodyC.c_velocity.v,d=this.m_bodyC.c_velocity.w,u=this.m_bodyD.c_position.a,f=this.m_bodyD.c_velocity.v,p=this.m_bodyD.c_velocity.w,g=et.neo(i),m=et.neo(o),_=et.neo(c),y=et.neo(u);if(this.m_mass=0,this.m_type1==Hs.TYPE)this.m_JvAC=x.zero(),this.m_JwA=1,this.m_JwC=1,this.m_mass+=this.m_iA+this.m_iC;else{var A=et.mulVec2(_,this.m_localAxisC),M=et.mulSub(_,this.m_localAnchorC,this.m_lcC),w=et.mulSub(g,this.m_localAnchorA,this.m_lcA);this.m_JvAC=A,this.m_JwC=x.crossVec2Vec2(M,A),this.m_JwA=x.crossVec2Vec2(w,A),this.m_mass+=this.m_mC+this.m_mA+this.m_iC*this.m_JwC*this.m_JwC+this.m_iA*this.m_JwA*this.m_JwA}if(this.m_type2==Hs.TYPE)this.m_JvBD=x.zero(),this.m_JwB=this.m_ratio,this.m_JwD=this.m_ratio,this.m_mass+=this.m_ratio*this.m_ratio*(this.m_iB+this.m_iD);else{var A=et.mulVec2(y,this.m_localAxisD),S=et.mulSub(y,this.m_localAnchorD,this.m_lcD),v=et.mulSub(m,this.m_localAnchorB,this.m_lcB);this.m_JvBD=x.mulNumVec2(this.m_ratio,A),this.m_JwD=this.m_ratio*x.crossVec2Vec2(S,A),this.m_JwB=this.m_ratio*x.crossVec2Vec2(v,A),this.m_mass+=this.m_ratio*this.m_ratio*(this.m_mD+this.m_mB)+this.m_iD*this.m_JwD*this.m_JwD+this.m_iB*this.m_JwB*this.m_JwB}this.m_mass=this.m_mass>0?1/this.m_mass:0,e.warmStarting?(s.addMul(this.m_mA*this.m_impulse,this.m_JvAC),r+=this.m_iA*this.m_impulse*this.m_JwA,a.addMul(this.m_mB*this.m_impulse,this.m_JvBD),l+=this.m_iB*this.m_impulse*this.m_JwB,h.subMul(this.m_mC*this.m_impulse,this.m_JvAC),d-=this.m_iC*this.m_impulse*this.m_JwC,f.subMul(this.m_mD*this.m_impulse,this.m_JvBD),p-=this.m_iD*this.m_impulse*this.m_JwD):this.m_impulse=0,this.m_bodyA.c_velocity.v.setVec2(s),this.m_bodyA.c_velocity.w=r,this.m_bodyB.c_velocity.v.setVec2(a),this.m_bodyB.c_velocity.w=l,this.m_bodyC.c_velocity.v.setVec2(h),this.m_bodyC.c_velocity.w=d,this.m_bodyD.c_velocity.v.setVec2(f),this.m_bodyD.c_velocity.w=p},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=this.m_bodyC.c_velocity.v,l=this.m_bodyC.c_velocity.w,c=this.m_bodyD.c_velocity.v,h=this.m_bodyD.c_velocity.w,d=x.dot(this.m_JvAC,i)-x.dot(this.m_JvAC,a)+x.dot(this.m_JvBD,r)-x.dot(this.m_JvBD,c);d+=this.m_JwA*s-this.m_JwC*l+(this.m_JwB*o-this.m_JwD*h);var u=-this.m_mass*d;this.m_impulse+=u,i.addMul(this.m_mA*u,this.m_JvAC),s+=this.m_iA*u*this.m_JwA,r.addMul(this.m_mB*u,this.m_JvBD),o+=this.m_iB*u*this.m_JwB,a.subMul(this.m_mC*u,this.m_JvAC),l-=this.m_iC*u*this.m_JwC,c.subMul(this.m_mD*u,this.m_JvBD),h-=this.m_iD*u*this.m_JwD,this.m_bodyA.c_velocity.v.setVec2(i),this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v.setVec2(r),this.m_bodyB.c_velocity.w=o,this.m_bodyC.c_velocity.v.setVec2(a),this.m_bodyC.c_velocity.w=l,this.m_bodyD.c_velocity.v.setVec2(c),this.m_bodyD.c_velocity.w=h},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=this.m_bodyC.c_position.c,l=this.m_bodyC.c_position.a,c=this.m_bodyD.c_position.c,h=this.m_bodyD.c_position.a,d=et.neo(s),u=et.neo(o),f=et.neo(l),p=et.neo(h),g=0,m,_,y,A,M,w,S,v,b=0;if(this.m_type1==Hs.TYPE)y=x.zero(),M=1,S=1,b+=this.m_iA+this.m_iC,m=s-l-this.m_referenceAngleA;else{var I=et.mulVec2(f,this.m_localAxisC),C=et.mulSub(f,this.m_localAnchorC,this.m_lcC),R=et.mulSub(d,this.m_localAnchorA,this.m_lcA);y=I,S=x.crossVec2Vec2(C,I),M=x.crossVec2Vec2(R,I),b+=this.m_mC+this.m_mA+this.m_iC*S*S+this.m_iA*M*M;var L=x.sub(this.m_localAnchorC,this.m_lcC),B=et.mulTVec2(f,x.add(R,x.sub(i,a)));m=x.dot(x.sub(B,L),this.m_localAxisC)}if(this.m_type2==Hs.TYPE)A=x.zero(),w=this.m_ratio,v=this.m_ratio,b+=this.m_ratio*this.m_ratio*(this.m_iB+this.m_iD),_=o-h-this.m_referenceAngleB;else{var I=et.mulVec2(p,this.m_localAxisD),U=et.mulSub(p,this.m_localAnchorD,this.m_lcD),k=et.mulSub(u,this.m_localAnchorB,this.m_lcB);A=x.mulNumVec2(this.m_ratio,I),v=this.m_ratio*x.crossVec2Vec2(U,I),w=this.m_ratio*x.crossVec2Vec2(k,I),b+=this.m_ratio*this.m_ratio*(this.m_mD+this.m_mB)+this.m_iD*v*v+this.m_iB*w*w;var N=x.sub(this.m_localAnchorD,this.m_lcD),F=et.mulTVec2(p,x.add(k,x.sub(r,c)));_=x.dot(F,this.m_localAxisD)-x.dot(N,this.m_localAxisD)}var X=m+this.m_ratio*_-this.m_constant,G=0;return b>0&&(G=-X/b),i.addMul(this.m_mA*G,y),s+=this.m_iA*G*M,r.addMul(this.m_mB*G,A),o+=this.m_iB*G*w,a.subMul(this.m_mC*G,y),l-=this.m_iC*G*S,c.subMul(this.m_mD*G,A),h-=this.m_iD*G*v,this.m_bodyA.c_position.c.setVec2(i),this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c.setVec2(r),this.m_bodyB.c_position.a=o,this.m_bodyC.c_position.c.setVec2(a),this.m_bodyC.c_position.a=l,this.m_bodyD.c_position.c.setVec2(c),this.m_bodyD.c_position.a=h,g<Ct.linearSlop},t.TYPE="gear-joint",t})(Ei),qv={maxForce:1,maxTorque:1,correctionFactor:.3},Gp=(function(n){Ri(t,n);function t(e,i,s){var r=this;return r instanceof t?(e=ji(e,qv),r=n.call(this,e,i,s)||this,i=r.m_bodyA,s=r.m_bodyB,r.m_type=t.TYPE,r.m_linearOffset=x.isValid(e.linearOffset)?x.clone(e.linearOffset):i.getLocalPoint(s.getPosition()),r.m_angularOffset=Number.isFinite(e.angularOffset)?e.angularOffset:s.getAngle()-i.getAngle(),r.m_linearImpulse=x.zero(),r.m_angularImpulse=0,r.m_maxForce=e.maxForce,r.m_maxTorque=e.maxTorque,r.m_correctionFactor=e.correctionFactor,r):new t(e,i,s)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,maxForce:this.m_maxForce,maxTorque:this.m_maxTorque,correctionFactor:this.m_correctionFactor,linearOffset:this.m_linearOffset,angularOffset:this.m_angularOffset}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(we,e.bodyA,i),e.bodyB=s(we,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){Number.isFinite(e.angularOffset)&&(this.m_angularOffset=e.angularOffset),Number.isFinite(e.maxForce)&&(this.m_maxForce=e.maxForce),Number.isFinite(e.maxTorque)&&(this.m_maxTorque=e.maxTorque),Number.isFinite(e.correctionFactor)&&(this.m_correctionFactor=e.correctionFactor),x.isValid(e.linearOffset)&&this.m_linearOffset.set(e.linearOffset)},t.prototype.setMaxForce=function(e){this.m_maxForce=e},t.prototype.getMaxForce=function(){return this.m_maxForce},t.prototype.setMaxTorque=function(e){this.m_maxTorque=e},t.prototype.getMaxTorque=function(){return this.m_maxTorque},t.prototype.setCorrectionFactor=function(e){this.m_correctionFactor=e},t.prototype.getCorrectionFactor=function(){return this.m_correctionFactor},t.prototype.setLinearOffset=function(e){(e.x!=this.m_linearOffset.x||e.y!=this.m_linearOffset.y)&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_linearOffset.set(e))},t.prototype.getLinearOffset=function(){return this.m_linearOffset},t.prototype.setAngularOffset=function(e){e!=this.m_angularOffset&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_angularOffset=e)},t.prototype.getAngularOffset=function(){return this.m_angularOffset},t.prototype.getAnchorA=function(){return this.m_bodyA.getPosition()},t.prototype.getAnchorB=function(){return this.m_bodyB.getPosition()},t.prototype.getReactionForce=function(e){return x.mulNumVec2(e,this.m_linearImpulse)},t.prototype.getReactionTorque=function(e){return e*this.m_angularImpulse},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyA.c_velocity.v,o=this.m_bodyA.c_velocity.w,a=this.m_bodyB.c_position.c,l=this.m_bodyB.c_position.a,c=this.m_bodyB.c_velocity.v,h=this.m_bodyB.c_velocity.w,d=et.neo(s),u=et.neo(l);this.m_rA=et.mulVec2(d,x.sub(this.m_linearOffset,this.m_localCenterA)),this.m_rB=et.mulVec2(u,x.neg(this.m_localCenterB));var f=this.m_invMassA,p=this.m_invMassB,g=this.m_invIA,m=this.m_invIB,_=new Ln;if(_.ex.x=f+p+g*this.m_rA.y*this.m_rA.y+m*this.m_rB.y*this.m_rB.y,_.ex.y=-g*this.m_rA.x*this.m_rA.y-m*this.m_rB.x*this.m_rB.y,_.ey.x=_.ex.y,_.ey.y=f+p+g*this.m_rA.x*this.m_rA.x+m*this.m_rB.x*this.m_rB.x,this.m_linearMass=_.getInverse(),this.m_angularMass=g+m,this.m_angularMass>0&&(this.m_angularMass=1/this.m_angularMass),this.m_linearError=x.zero(),this.m_linearError.addCombine(1,a,1,this.m_rB),this.m_linearError.subCombine(1,i,1,this.m_rA),this.m_angularError=l-s-this.m_angularOffset,e.warmStarting){this.m_linearImpulse.mul(e.dtRatio),this.m_angularImpulse*=e.dtRatio;var y=x.neo(this.m_linearImpulse.x,this.m_linearImpulse.y);r.subMul(f,y),o-=g*(x.crossVec2Vec2(this.m_rA,y)+this.m_angularImpulse),c.addMul(p,y),h+=m*(x.crossVec2Vec2(this.m_rB,y)+this.m_angularImpulse)}else this.m_linearImpulse.setZero(),this.m_angularImpulse=0;this.m_bodyA.c_velocity.v=r,this.m_bodyA.c_velocity.w=o,this.m_bodyB.c_velocity.v=c,this.m_bodyB.c_velocity.w=h},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=this.m_invMassA,l=this.m_invMassB,c=this.m_invIA,h=this.m_invIB,d=e.dt,u=e.inv_dt;{var f=o-s+u*this.m_correctionFactor*this.m_angularError,p=-this.m_angularMass*f,g=this.m_angularImpulse,m=d*this.m_maxTorque;this.m_angularImpulse=gi(this.m_angularImpulse+p,-m,m),p=this.m_angularImpulse-g,s-=c*p,o+=h*p}{var f=x.zero();f.addCombine(1,r,1,x.crossNumVec2(o,this.m_rB)),f.subCombine(1,i,1,x.crossNumVec2(s,this.m_rA)),f.addMul(u*this.m_correctionFactor,this.m_linearError);var p=x.neg(Ln.mulVec2(this.m_linearMass,f)),g=x.clone(this.m_linearImpulse);this.m_linearImpulse.add(p);var m=d*this.m_maxForce;this.m_linearImpulse.clamp(m),p=x.sub(this.m_linearImpulse,g),i.subMul(a,p),s-=c*x.crossVec2Vec2(this.m_rA,p),r.addMul(l,p),o+=h*x.crossVec2Vec2(this.m_rB,p)}this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){return!0},t.TYPE="motor-joint",t})(Ei),Xv=Math.PI,Yv={maxForce:0,frequencyHz:5,dampingRatio:.7},Hp=(function(n){Ri(t,n);function t(e,i,s,r){var o=this;return o instanceof t?(e=ji(e,Yv),o=n.call(this,e,i,s)||this,i=o.m_bodyA,s=o.m_bodyB,o.m_type=t.TYPE,x.isValid(r)?o.m_targetA=x.clone(r):x.isValid(e.target)?o.m_targetA=x.clone(e.target):o.m_targetA=x.zero(),o.m_localAnchorB=Bn.mulTVec2(s.getTransform(),o.m_targetA),o.m_maxForce=e.maxForce,o.m_impulse=x.zero(),o.m_frequencyHz=e.frequencyHz,o.m_dampingRatio=e.dampingRatio,o.m_beta=0,o.m_gamma=0,o.m_rB=x.zero(),o.m_localCenterB=x.zero(),o.m_invMassB=0,o.m_invIB=0,o.m_mass=new Ln,o.m_C=x.zero(),o):new t(e,i,s,r)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,target:this.m_targetA,maxForce:this.m_maxForce,frequencyHz:this.m_frequencyHz,dampingRatio:this.m_dampingRatio,_localAnchorB:this.m_localAnchorB}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(we,e.bodyA,i),e.bodyB=s(we,e.bodyB,i),e.target=x.clone(e.target);var r=new t(e);return e._localAnchorB&&(r.m_localAnchorB=e._localAnchorB),r},t.prototype._reset=function(e){Number.isFinite(e.maxForce)&&(this.m_maxForce=e.maxForce),Number.isFinite(e.frequencyHz)&&(this.m_frequencyHz=e.frequencyHz),Number.isFinite(e.dampingRatio)&&(this.m_dampingRatio=e.dampingRatio)},t.prototype.setTarget=function(e){x.areEqual(e,this.m_targetA)||(this.m_bodyB.setAwake(!0),this.m_targetA.set(e))},t.prototype.getTarget=function(){return this.m_targetA},t.prototype.setMaxForce=function(e){this.m_maxForce=e},t.prototype.getMaxForce=function(){return this.m_maxForce},t.prototype.setFrequency=function(e){this.m_frequencyHz=e},t.prototype.getFrequency=function(){return this.m_frequencyHz},t.prototype.setDampingRatio=function(e){this.m_dampingRatio=e},t.prototype.getDampingRatio=function(){return this.m_dampingRatio},t.prototype.getAnchorA=function(){return x.clone(this.m_targetA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return x.mulNumVec2(e,this.m_impulse)},t.prototype.getReactionTorque=function(e){return e*0},t.prototype.shiftOrigin=function(e){this.m_targetA.sub(e)},t.prototype.initVelocityConstraints=function(e){this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyB.c_position,s=this.m_bodyB.c_velocity,r=i.c,o=i.a,a=s.v,l=s.w,c=et.neo(o),h=this.m_bodyB.getMass(),d=2*Xv*this.m_frequencyHz,u=2*h*this.m_dampingRatio*d,f=h*(d*d),p=e.dt;this.m_gamma=p*(u+p*f),this.m_gamma!=0&&(this.m_gamma=1/this.m_gamma),this.m_beta=p*f*this.m_gamma,this.m_rB=et.mulVec2(c,x.sub(this.m_localAnchorB,this.m_localCenterB));var g=new Ln;g.ex.x=this.m_invMassB+this.m_invIB*this.m_rB.y*this.m_rB.y+this.m_gamma,g.ex.y=-this.m_invIB*this.m_rB.x*this.m_rB.y,g.ey.x=g.ex.y,g.ey.y=this.m_invMassB+this.m_invIB*this.m_rB.x*this.m_rB.x+this.m_gamma,this.m_mass=g.getInverse(),this.m_C.setVec2(r),this.m_C.addCombine(1,this.m_rB,-1,this.m_targetA),this.m_C.mul(this.m_beta),l*=.98,e.warmStarting?(this.m_impulse.mul(e.dtRatio),a.addMul(this.m_invMassB,this.m_impulse),l+=this.m_invIB*x.crossVec2Vec2(this.m_rB,this.m_impulse)):this.m_impulse.setZero(),s.v.setVec2(a),s.w=l},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyB.c_velocity,s=x.clone(i.v),r=i.w,o=x.crossNumVec2(r,this.m_rB);o.add(s),o.addCombine(1,this.m_C,this.m_gamma,this.m_impulse),o.neg();var a=Ln.mulVec2(this.m_mass,o),l=x.clone(this.m_impulse);this.m_impulse.add(a);var c=e.dt*this.m_maxForce;this.m_impulse.clamp(c),a=x.sub(this.m_impulse,l),s.addMul(this.m_invMassB,a),r+=this.m_invIB*x.crossVec2Vec2(this.m_rB,a),i.v.setVec2(s),i.w=r},t.prototype.solvePositionConstraints=function(e){return!0},t.TYPE="mouse-joint",t})(Ei),Jv=Math.abs,$v={collideConnected:!0},Wp=(function(n){Ri(t,n);function t(e,i,s,r,o,a,l,c){var h=this;return h instanceof t?(e=ji(e,$v),h=n.call(this,e,i,s)||this,i=h.m_bodyA,s=h.m_bodyB,h.m_type=t.TYPE,h.m_groundAnchorA=x.clone(r||e.groundAnchorA||x.neo(-1,1)),h.m_groundAnchorB=x.clone(o||e.groundAnchorB||x.neo(1,1)),h.m_localAnchorA=x.clone(a?i.getLocalPoint(a):e.localAnchorA||x.neo(-1,0)),h.m_localAnchorB=x.clone(l?s.getLocalPoint(l):e.localAnchorB||x.neo(1,0)),h.m_lengthA=Number.isFinite(e.lengthA)?e.lengthA:x.distance(a,r),h.m_lengthB=Number.isFinite(e.lengthB)?e.lengthB:x.distance(l,o),h.m_ratio=Number.isFinite(c)?c:e.ratio,h.m_constant=h.m_lengthA+h.m_ratio*h.m_lengthB,h.m_impulse=0,h):new t(e,i,s,r,o,a,l,c)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,groundAnchorA:this.m_groundAnchorA,groundAnchorB:this.m_groundAnchorB,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,lengthA:this.m_lengthA,lengthB:this.m_lengthB,ratio:this.m_ratio}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(we,e.bodyA,i),e.bodyB=s(we,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){x.isValid(e.groundAnchorA)&&this.m_groundAnchorA.set(e.groundAnchorA),x.isValid(e.groundAnchorB)&&this.m_groundAnchorB.set(e.groundAnchorB),x.isValid(e.localAnchorA)?this.m_localAnchorA.set(e.localAnchorA):x.isValid(e.anchorA)&&this.m_localAnchorA.set(this.m_bodyA.getLocalPoint(e.anchorA)),x.isValid(e.localAnchorB)?this.m_localAnchorB.set(e.localAnchorB):x.isValid(e.anchorB)&&this.m_localAnchorB.set(this.m_bodyB.getLocalPoint(e.anchorB)),Number.isFinite(e.lengthA)&&(this.m_lengthA=e.lengthA),Number.isFinite(e.lengthB)&&(this.m_lengthB=e.lengthB),Number.isFinite(e.ratio)&&(this.m_ratio=e.ratio)},t.prototype.getGroundAnchorA=function(){return this.m_groundAnchorA},t.prototype.getGroundAnchorB=function(){return this.m_groundAnchorB},t.prototype.getLengthA=function(){return this.m_lengthA},t.prototype.getLengthB=function(){return this.m_lengthB},t.prototype.getRatio=function(){return this.m_ratio},t.prototype.getCurrentLengthA=function(){var e=this.m_bodyA.getWorldPoint(this.m_localAnchorA),i=this.m_groundAnchorA;return x.distance(e,i)},t.prototype.getCurrentLengthB=function(){var e=this.m_bodyB.getWorldPoint(this.m_localAnchorB),i=this.m_groundAnchorB;return x.distance(e,i)},t.prototype.shiftOrigin=function(e){this.m_groundAnchorA.sub(e),this.m_groundAnchorB.sub(e)},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return x.mulNumVec2(this.m_impulse,this.m_uB).mul(e)},t.prototype.getReactionTorque=function(e){return 0},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyA.c_velocity.v,o=this.m_bodyA.c_velocity.w,a=this.m_bodyB.c_position.c,l=this.m_bodyB.c_position.a,c=this.m_bodyB.c_velocity.v,h=this.m_bodyB.c_velocity.w,d=et.neo(s),u=et.neo(l);this.m_rA=et.mulVec2(d,x.sub(this.m_localAnchorA,this.m_localCenterA)),this.m_rB=et.mulVec2(u,x.sub(this.m_localAnchorB,this.m_localCenterB)),this.m_uA=x.sub(x.add(i,this.m_rA),this.m_groundAnchorA),this.m_uB=x.sub(x.add(a,this.m_rB),this.m_groundAnchorB);var f=this.m_uA.length(),p=this.m_uB.length();f>10*Ct.linearSlop?this.m_uA.mul(1/f):this.m_uA.setZero(),p>10*Ct.linearSlop?this.m_uB.mul(1/p):this.m_uB.setZero();var g=x.crossVec2Vec2(this.m_rA,this.m_uA),m=x.crossVec2Vec2(this.m_rB,this.m_uB),_=this.m_invMassA+this.m_invIA*g*g,y=this.m_invMassB+this.m_invIB*m*m;if(this.m_mass=_+this.m_ratio*this.m_ratio*y,this.m_mass>0&&(this.m_mass=1/this.m_mass),e.warmStarting){this.m_impulse*=e.dtRatio;var A=x.mulNumVec2(-this.m_impulse,this.m_uA),M=x.mulNumVec2(-this.m_ratio*this.m_impulse,this.m_uB);r.addMul(this.m_invMassA,A),o+=this.m_invIA*x.crossVec2Vec2(this.m_rA,A),c.addMul(this.m_invMassB,M),h+=this.m_invIB*x.crossVec2Vec2(this.m_rB,M)}else this.m_impulse=0;this.m_bodyA.c_velocity.v=r,this.m_bodyA.c_velocity.w=o,this.m_bodyB.c_velocity.v=c,this.m_bodyB.c_velocity.w=h},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=x.add(i,x.crossNumVec2(s,this.m_rA)),l=x.add(r,x.crossNumVec2(o,this.m_rB)),c=-x.dot(this.m_uA,a)-this.m_ratio*x.dot(this.m_uB,l),h=-this.m_mass*c;this.m_impulse+=h;var d=x.mulNumVec2(-h,this.m_uA),u=x.mulNumVec2(-this.m_ratio*h,this.m_uB);i.addMul(this.m_invMassA,d),s+=this.m_invIA*x.crossVec2Vec2(this.m_rA,d),r.addMul(this.m_invMassB,u),o+=this.m_invIB*x.crossVec2Vec2(this.m_rB,u),this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=et.neo(s),l=et.neo(o),c=et.mulVec2(a,x.sub(this.m_localAnchorA,this.m_localCenterA)),h=et.mulVec2(l,x.sub(this.m_localAnchorB,this.m_localCenterB)),d=x.sub(x.add(i,this.m_rA),this.m_groundAnchorA),u=x.sub(x.add(r,this.m_rB),this.m_groundAnchorB),f=d.length(),p=u.length();f>10*Ct.linearSlop?d.mul(1/f):d.setZero(),p>10*Ct.linearSlop?u.mul(1/p):u.setZero();var g=x.crossVec2Vec2(c,d),m=x.crossVec2Vec2(h,u),_=this.m_invMassA+this.m_invIA*g*g,y=this.m_invMassB+this.m_invIB*m*m,A=_+this.m_ratio*this.m_ratio*y;A>0&&(A=1/A);var M=this.m_constant-f-this.m_ratio*p,w=Jv(M),S=-A*M,v=x.mulNumVec2(-S,d),b=x.mulNumVec2(-this.m_ratio*S,u);return i.addMul(this.m_invMassA,v),s+=this.m_invIA*x.crossVec2Vec2(c,v),r.addMul(this.m_invMassB,b),o+=this.m_invIB*x.crossVec2Vec2(h,b),this.m_bodyA.c_position.c=i,this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c=r,this.m_bodyB.c_position.a=o,w<Ct.linearSlop},t.TYPE="pulley-joint",t})(Ei),Zv=Math.min,va;(function(n){n[n.inactiveLimit=0]="inactiveLimit",n[n.atLowerLimit=1]="atLowerLimit",n[n.atUpperLimit=2]="atUpperLimit",n[n.equalLimits=3]="equalLimits"})(va||(va={}));var Kv={maxLength:0},qp=(function(n){Ri(t,n);function t(e,i,s,r){var o=this;return o instanceof t?(e=ji(e,Kv),o=n.call(this,e,i,s)||this,i=o.m_bodyA,s=o.m_bodyB,o.m_type=t.TYPE,o.m_localAnchorA=x.clone(r?i.getLocalPoint(r):e.localAnchorA||x.neo(-1,0)),o.m_localAnchorB=x.clone(r?s.getLocalPoint(r):e.localAnchorB||x.neo(1,0)),o.m_maxLength=e.maxLength,o.m_mass=0,o.m_impulse=0,o.m_length=0,o.m_state=va.inactiveLimit,o):new t(e,i,s,r)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,maxLength:this.m_maxLength}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(we,e.bodyA,i),e.bodyB=s(we,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){Number.isFinite(e.maxLength)&&(this.m_maxLength=e.maxLength)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.setMaxLength=function(e){this.m_maxLength=e},t.prototype.getMaxLength=function(){return this.m_maxLength},t.prototype.getLimitState=function(){return this.m_state},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return x.mulNumVec2(this.m_impulse,this.m_u).mul(e)},t.prototype.getReactionTorque=function(e){return 0},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyA.c_velocity.v,o=this.m_bodyA.c_velocity.w,a=this.m_bodyB.c_position.c,l=this.m_bodyB.c_position.a,c=this.m_bodyB.c_velocity.v,h=this.m_bodyB.c_velocity.w,d=et.neo(s),u=et.neo(l);this.m_rA=et.mulSub(d,this.m_localAnchorA,this.m_localCenterA),this.m_rB=et.mulSub(u,this.m_localAnchorB,this.m_localCenterB),this.m_u=x.zero(),this.m_u.addCombine(1,a,1,this.m_rB),this.m_u.subCombine(1,i,1,this.m_rA),this.m_length=this.m_u.length();var f=this.m_length-this.m_maxLength;if(f>0?this.m_state=va.atUpperLimit:this.m_state=va.inactiveLimit,this.m_length>Ct.linearSlop)this.m_u.mul(1/this.m_length);else{this.m_u.setZero(),this.m_mass=0,this.m_impulse=0;return}var p=x.crossVec2Vec2(this.m_rA,this.m_u),g=x.crossVec2Vec2(this.m_rB,this.m_u),m=this.m_invMassA+this.m_invIA*p*p+this.m_invMassB+this.m_invIB*g*g;if(this.m_mass=m!=0?1/m:0,e.warmStarting){this.m_impulse*=e.dtRatio;var _=x.mulNumVec2(this.m_impulse,this.m_u);r.subMul(this.m_invMassA,_),o-=this.m_invIA*x.crossVec2Vec2(this.m_rA,_),c.addMul(this.m_invMassB,_),h+=this.m_invIB*x.crossVec2Vec2(this.m_rB,_)}else this.m_impulse=0;this.m_bodyA.c_velocity.v.setVec2(r),this.m_bodyA.c_velocity.w=o,this.m_bodyB.c_velocity.v.setVec2(c),this.m_bodyB.c_velocity.w=h},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=x.addCrossNumVec2(i,s,this.m_rA),l=x.addCrossNumVec2(r,o,this.m_rB),c=this.m_length-this.m_maxLength,h=x.dot(this.m_u,x.sub(l,a));c<0&&(h+=e.inv_dt*c);var d=-this.m_mass*h,u=this.m_impulse;this.m_impulse=Zv(0,this.m_impulse+d),d=this.m_impulse-u;var f=x.mulNumVec2(d,this.m_u);i.subMul(this.m_invMassA,f),s-=this.m_invIA*x.crossVec2Vec2(this.m_rA,f),r.addMul(this.m_invMassB,f),o+=this.m_invIB*x.crossVec2Vec2(this.m_rB,f),this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=et.neo(s),l=et.neo(o),c=et.mulSub(a,this.m_localAnchorA,this.m_localCenterA),h=et.mulSub(l,this.m_localAnchorB,this.m_localCenterB),d=x.zero();d.addCombine(1,r,1,h),d.subCombine(1,i,1,c);var u=d.normalize(),f=u-this.m_maxLength;f=gi(f,0,Ct.maxLinearCorrection);var p=-this.m_mass*f,g=x.mulNumVec2(p,d);return i.subMul(this.m_invMassA,g),s-=this.m_invIA*x.crossVec2Vec2(c,g),r.addMul(this.m_invMassB,g),o+=this.m_invIB*x.crossVec2Vec2(h,g),this.m_bodyA.c_position.c.setVec2(i),this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c.setVec2(r),this.m_bodyB.c_position.a=o,u-this.m_maxLength<Ct.linearSlop},t.TYPE="rope-joint",t})(Ei),jv=Math.abs,Qv=Math.PI,ty={frequencyHz:0,dampingRatio:0},Xp=(function(n){Ri(t,n);function t(e,i,s,r){var o=this;return o instanceof t?(e=ji(e,ty),o=n.call(this,e,i,s)||this,i=o.m_bodyA,s=o.m_bodyB,o.m_type=t.TYPE,o.m_localAnchorA=x.clone(r?i.getLocalPoint(r):e.localAnchorA||x.zero()),o.m_localAnchorB=x.clone(r?s.getLocalPoint(r):e.localAnchorB||x.zero()),o.m_referenceAngle=Number.isFinite(e.referenceAngle)?e.referenceAngle:s.getAngle()-i.getAngle(),o.m_frequencyHz=e.frequencyHz,o.m_dampingRatio=e.dampingRatio,o.m_impulse=new be,o.m_bias=0,o.m_gamma=0,o.m_mass=new Ws,o):new t(e,i,s,r)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,frequencyHz:this.m_frequencyHz,dampingRatio:this.m_dampingRatio,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,referenceAngle:this.m_referenceAngle}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(we,e.bodyA,i),e.bodyB=s(we,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){e.anchorA?this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)):e.localAnchorA&&this.m_localAnchorA.setVec2(e.localAnchorA),e.anchorB?this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)):e.localAnchorB&&this.m_localAnchorB.setVec2(e.localAnchorB),Number.isFinite(e.frequencyHz)&&(this.m_frequencyHz=e.frequencyHz),Number.isFinite(e.dampingRatio)&&(this.m_dampingRatio=e.dampingRatio)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.getReferenceAngle=function(){return this.m_referenceAngle},t.prototype.setFrequency=function(e){this.m_frequencyHz=e},t.prototype.getFrequency=function(){return this.m_frequencyHz},t.prototype.setDampingRatio=function(e){this.m_dampingRatio=e},t.prototype.getDampingRatio=function(){return this.m_dampingRatio},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return x.neo(this.m_impulse.x,this.m_impulse.y).mul(e)},t.prototype.getReactionTorque=function(e){return e*this.m_impulse.z},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_bodyA.c_position.a,s=this.m_bodyA.c_velocity.v,r=this.m_bodyA.c_velocity.w,o=this.m_bodyB.c_position.a,a=this.m_bodyB.c_velocity.v,l=this.m_bodyB.c_velocity.w,c=et.neo(i),h=et.neo(o);this.m_rA=et.mulVec2(c,x.sub(this.m_localAnchorA,this.m_localCenterA)),this.m_rB=et.mulVec2(h,x.sub(this.m_localAnchorB,this.m_localCenterB));var d=this.m_invMassA,u=this.m_invMassB,f=this.m_invIA,p=this.m_invIB,g=new Ws;if(g.ex.x=d+u+this.m_rA.y*this.m_rA.y*f+this.m_rB.y*this.m_rB.y*p,g.ey.x=-this.m_rA.y*this.m_rA.x*f-this.m_rB.y*this.m_rB.x*p,g.ez.x=-this.m_rA.y*f-this.m_rB.y*p,g.ex.y=g.ey.x,g.ey.y=d+u+this.m_rA.x*this.m_rA.x*f+this.m_rB.x*this.m_rB.x*p,g.ez.y=this.m_rA.x*f+this.m_rB.x*p,g.ex.z=g.ez.x,g.ey.z=g.ez.y,g.ez.z=f+p,this.m_frequencyHz>0){g.getInverse22(this.m_mass);var m=f+p,_=m>0?1/m:0,y=o-i-this.m_referenceAngle,A=2*Qv*this.m_frequencyHz,M=2*_*this.m_dampingRatio*A,w=_*A*A,S=e.dt;this.m_gamma=S*(M+S*w),this.m_gamma=this.m_gamma!=0?1/this.m_gamma:0,this.m_bias=y*S*w*this.m_gamma,m+=this.m_gamma,this.m_mass.ez.z=m!=0?1/m:0}else g.ez.z==0?(g.getInverse22(this.m_mass),this.m_gamma=0,this.m_bias=0):(g.getSymInverse33(this.m_mass),this.m_gamma=0,this.m_bias=0);if(e.warmStarting){this.m_impulse.mul(e.dtRatio);var v=x.neo(this.m_impulse.x,this.m_impulse.y);s.subMul(d,v),r-=f*(x.crossVec2Vec2(this.m_rA,v)+this.m_impulse.z),a.addMul(u,v),l+=p*(x.crossVec2Vec2(this.m_rB,v)+this.m_impulse.z)}else this.m_impulse.setZero();this.m_bodyA.c_velocity.v=s,this.m_bodyA.c_velocity.w=r,this.m_bodyB.c_velocity.v=a,this.m_bodyB.c_velocity.w=l},t.prototype.solveVelocityConstraints=function(e){var i=this.m_bodyA.c_velocity.v,s=this.m_bodyA.c_velocity.w,r=this.m_bodyB.c_velocity.v,o=this.m_bodyB.c_velocity.w,a=this.m_invMassA,l=this.m_invMassB,c=this.m_invIA,h=this.m_invIB;if(this.m_frequencyHz>0){var d=o-s,u=-this.m_mass.ez.z*(d+this.m_bias+this.m_gamma*this.m_impulse.z);this.m_impulse.z+=u,s-=c*u,o+=h*u;var f=x.zero();f.addCombine(1,r,1,x.crossNumVec2(o,this.m_rB)),f.subCombine(1,i,1,x.crossNumVec2(s,this.m_rA));var p=x.neg(Ws.mulVec2(this.m_mass,f));this.m_impulse.x+=p.x,this.m_impulse.y+=p.y;var g=x.clone(p);i.subMul(a,g),s-=c*x.crossVec2Vec2(this.m_rA,g),r.addMul(l,g),o+=h*x.crossVec2Vec2(this.m_rB,g)}else{var f=x.zero();f.addCombine(1,r,1,x.crossNumVec2(o,this.m_rB)),f.subCombine(1,i,1,x.crossNumVec2(s,this.m_rA));var d=o-s,m=new be(f.x,f.y,d),_=be.neg(Ws.mulVec3(this.m_mass,m));this.m_impulse.add(_);var g=x.neo(_.x,_.y);i.subMul(a,g),s-=c*(x.crossVec2Vec2(this.m_rA,g)+_.z),r.addMul(l,g),o+=h*(x.crossVec2Vec2(this.m_rB,g)+_.z)}this.m_bodyA.c_velocity.v=i,this.m_bodyA.c_velocity.w=s,this.m_bodyB.c_velocity.v=r,this.m_bodyB.c_velocity.w=o},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=et.neo(s),l=et.neo(o),c=this.m_invMassA,h=this.m_invMassB,d=this.m_invIA,u=this.m_invIB,f=et.mulVec2(a,x.sub(this.m_localAnchorA,this.m_localCenterA)),p=et.mulVec2(l,x.sub(this.m_localAnchorB,this.m_localCenterB)),g,m,_=new Ws;if(_.ex.x=c+h+f.y*f.y*d+p.y*p.y*u,_.ey.x=-f.y*f.x*d-p.y*p.x*u,_.ez.x=-f.y*d-p.y*u,_.ex.y=_.ey.x,_.ey.y=c+h+f.x*f.x*d+p.x*p.x*u,_.ez.y=f.x*d+p.x*u,_.ex.z=_.ez.x,_.ey.z=_.ez.y,_.ez.z=d+u,this.m_frequencyHz>0){var y=x.zero();y.addCombine(1,r,1,p),y.subCombine(1,i,1,f),g=y.length(),m=0;var A=x.neg(_.solve22(y));i.subMul(c,A),s-=d*x.crossVec2Vec2(f,A),r.addMul(h,A),o+=u*x.crossVec2Vec2(p,A)}else{var y=x.zero();y.addCombine(1,r,1,p),y.subCombine(1,i,1,f);var M=o-s-this.m_referenceAngle;g=y.length(),m=jv(M);var w=new be(y.x,y.y,M),S=new be;if(_.ez.z>0)S=be.neg(_.solve33(w));else{var v=x.neg(_.solve22(y));S.set(v.x,v.y,0)}var A=x.neo(S.x,S.y);i.subMul(c,A),s-=d*(x.crossVec2Vec2(f,A)+S.z),r.addMul(h,A),o+=u*(x.crossVec2Vec2(p,A)+S.z)}return this.m_bodyA.c_position.c=i,this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c=r,this.m_bodyB.c_position.a=o,g<=Ct.linearSlop&&m<=Ct.angularSlop},t.TYPE="weld-joint",t})(Ei),ey=Math.abs,iy=Math.PI,ny={enableMotor:!1,maxMotorTorque:0,motorSpeed:0,frequencyHz:2,dampingRatio:.7},ic=(function(n){Ri(t,n);function t(e,i,s,r,o){var a=this;return a instanceof t?(e=ji(e,ny),a=n.call(this,e,i,s)||this,i=a.m_bodyA,s=a.m_bodyB,a.m_ax=x.zero(),a.m_ay=x.zero(),a.m_type=t.TYPE,a.m_localAnchorA=x.clone(r?i.getLocalPoint(r):e.localAnchorA||x.zero()),a.m_localAnchorB=x.clone(r?s.getLocalPoint(r):e.localAnchorB||x.zero()),x.isValid(o)?a.m_localXAxisA=i.getLocalVector(o):x.isValid(e.localAxisA)?a.m_localXAxisA=x.clone(e.localAxisA):x.isValid(e.localAxis)?a.m_localXAxisA=x.clone(e.localAxis):a.m_localXAxisA=x.neo(1,0),a.m_localYAxisA=x.crossNumVec2(1,a.m_localXAxisA),a.m_mass=0,a.m_impulse=0,a.m_motorMass=0,a.m_motorImpulse=0,a.m_springMass=0,a.m_springImpulse=0,a.m_maxMotorTorque=e.maxMotorTorque,a.m_motorSpeed=e.motorSpeed,a.m_enableMotor=e.enableMotor,a.m_frequencyHz=e.frequencyHz,a.m_dampingRatio=e.dampingRatio,a.m_bias=0,a.m_gamma=0,a):new t(e,i,s,r,o)}return t.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,enableMotor:this.m_enableMotor,maxMotorTorque:this.m_maxMotorTorque,motorSpeed:this.m_motorSpeed,frequencyHz:this.m_frequencyHz,dampingRatio:this.m_dampingRatio,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,localAxisA:this.m_localXAxisA}},t._deserialize=function(e,i,s){e=Ci({},e),e.bodyA=s(we,e.bodyA,i),e.bodyB=s(we,e.bodyB,i);var r=new t(e);return r},t.prototype._reset=function(e){e.anchorA?this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(e.anchorA)):e.localAnchorA&&this.m_localAnchorA.setVec2(e.localAnchorA),e.anchorB?this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(e.anchorB)):e.localAnchorB&&this.m_localAnchorB.setVec2(e.localAnchorB),e.localAxisA&&(this.m_localXAxisA.setVec2(e.localAxisA),this.m_localYAxisA.setVec2(x.crossNumVec2(1,e.localAxisA))),e.enableMotor!==void 0&&(this.m_enableMotor=e.enableMotor),Number.isFinite(e.maxMotorTorque)&&(this.m_maxMotorTorque=e.maxMotorTorque),Number.isFinite(e.motorSpeed)&&(this.m_motorSpeed=e.motorSpeed),Number.isFinite(e.frequencyHz)&&(this.m_frequencyHz=e.frequencyHz),Number.isFinite(e.dampingRatio)&&(this.m_dampingRatio=e.dampingRatio)},t.prototype.getLocalAnchorA=function(){return this.m_localAnchorA},t.prototype.getLocalAnchorB=function(){return this.m_localAnchorB},t.prototype.getLocalAxisA=function(){return this.m_localXAxisA},t.prototype.getJointTranslation=function(){var e=this.m_bodyA,i=this.m_bodyB,s=e.getWorldPoint(this.m_localAnchorA),r=i.getWorldPoint(this.m_localAnchorB),o=x.sub(r,s),a=e.getWorldVector(this.m_localXAxisA),l=x.dot(o,a);return l},t.prototype.getJointSpeed=function(){var e=this.m_bodyA.m_angularVelocity,i=this.m_bodyB.m_angularVelocity;return i-e},t.prototype.isMotorEnabled=function(){return this.m_enableMotor},t.prototype.enableMotor=function(e){e!=this.m_enableMotor&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_enableMotor=e)},t.prototype.setMotorSpeed=function(e){e!=this.m_motorSpeed&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_motorSpeed=e)},t.prototype.getMotorSpeed=function(){return this.m_motorSpeed},t.prototype.setMaxMotorTorque=function(e){e!=this.m_maxMotorTorque&&(this.m_bodyA.setAwake(!0),this.m_bodyB.setAwake(!0),this.m_maxMotorTorque=e)},t.prototype.getMaxMotorTorque=function(){return this.m_maxMotorTorque},t.prototype.getMotorTorque=function(e){return e*this.m_motorImpulse},t.prototype.setSpringFrequencyHz=function(e){this.m_frequencyHz=e},t.prototype.getSpringFrequencyHz=function(){return this.m_frequencyHz},t.prototype.setSpringDampingRatio=function(e){this.m_dampingRatio=e},t.prototype.getSpringDampingRatio=function(){return this.m_dampingRatio},t.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)},t.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)},t.prototype.getReactionForce=function(e){return x.combine(this.m_impulse,this.m_ay,this.m_springImpulse,this.m_ax).mul(e)},t.prototype.getReactionTorque=function(e){return e*this.m_motorImpulse},t.prototype.initVelocityConstraints=function(e){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter,this.m_localCenterB=this.m_bodyB.m_sweep.localCenter,this.m_invMassA=this.m_bodyA.m_invMass,this.m_invMassB=this.m_bodyB.m_invMass,this.m_invIA=this.m_bodyA.m_invI,this.m_invIB=this.m_bodyB.m_invI;var i=this.m_invMassA,s=this.m_invMassB,r=this.m_invIA,o=this.m_invIB,a=this.m_bodyA.c_position.c,l=this.m_bodyA.c_position.a,c=this.m_bodyA.c_velocity.v,h=this.m_bodyA.c_velocity.w,d=this.m_bodyB.c_position.c,u=this.m_bodyB.c_position.a,f=this.m_bodyB.c_velocity.v,p=this.m_bodyB.c_velocity.w,g=et.neo(l),m=et.neo(u),_=et.mulVec2(g,x.sub(this.m_localAnchorA,this.m_localCenterA)),y=et.mulVec2(m,x.sub(this.m_localAnchorB,this.m_localCenterB)),A=x.zero();if(A.addCombine(1,d,1,y),A.subCombine(1,a,1,_),this.m_ay=et.mulVec2(g,this.m_localYAxisA),this.m_sAy=x.crossVec2Vec2(x.add(A,_),this.m_ay),this.m_sBy=x.crossVec2Vec2(y,this.m_ay),this.m_mass=i+s+r*this.m_sAy*this.m_sAy+o*this.m_sBy*this.m_sBy,this.m_mass>0&&(this.m_mass=1/this.m_mass),this.m_springMass=0,this.m_bias=0,this.m_gamma=0,this.m_frequencyHz>0){this.m_ax=et.mulVec2(g,this.m_localXAxisA),this.m_sAx=x.crossVec2Vec2(x.add(A,_),this.m_ax),this.m_sBx=x.crossVec2Vec2(y,this.m_ax);var M=i+s+r*this.m_sAx*this.m_sAx+o*this.m_sBx*this.m_sBx;if(M>0){this.m_springMass=1/M;var w=x.dot(A,this.m_ax),S=2*iy*this.m_frequencyHz,v=2*this.m_springMass*this.m_dampingRatio*S,b=this.m_springMass*S*S,I=e.dt;this.m_gamma=I*(v+I*b),this.m_gamma>0&&(this.m_gamma=1/this.m_gamma),this.m_bias=w*I*b*this.m_gamma,this.m_springMass=M+this.m_gamma,this.m_springMass>0&&(this.m_springMass=1/this.m_springMass)}}else this.m_springImpulse=0;if(this.m_enableMotor?(this.m_motorMass=r+o,this.m_motorMass>0&&(this.m_motorMass=1/this.m_motorMass)):(this.m_motorMass=0,this.m_motorImpulse=0),e.warmStarting){this.m_impulse*=e.dtRatio,this.m_springImpulse*=e.dtRatio,this.m_motorImpulse*=e.dtRatio;var C=x.combine(this.m_impulse,this.m_ay,this.m_springImpulse,this.m_ax),R=this.m_impulse*this.m_sAy+this.m_springImpulse*this.m_sAx+this.m_motorImpulse,L=this.m_impulse*this.m_sBy+this.m_springImpulse*this.m_sBx+this.m_motorImpulse;c.subMul(this.m_invMassA,C),h-=this.m_invIA*R,f.addMul(this.m_invMassB,C),p+=this.m_invIB*L}else this.m_impulse=0,this.m_springImpulse=0,this.m_motorImpulse=0;this.m_bodyA.c_velocity.v.setVec2(c),this.m_bodyA.c_velocity.w=h,this.m_bodyB.c_velocity.v.setVec2(f),this.m_bodyB.c_velocity.w=p},t.prototype.solveVelocityConstraints=function(e){var i=this.m_invMassA,s=this.m_invMassB,r=this.m_invIA,o=this.m_invIB,a=this.m_bodyA.c_velocity.v,l=this.m_bodyA.c_velocity.w,c=this.m_bodyB.c_velocity.v,h=this.m_bodyB.c_velocity.w;{var d=x.dot(this.m_ax,c)-x.dot(this.m_ax,a)+this.m_sBx*h-this.m_sAx*l,u=-this.m_springMass*(d+this.m_bias+this.m_gamma*this.m_springImpulse);this.m_springImpulse+=u;var f=x.mulNumVec2(u,this.m_ax),p=u*this.m_sAx,g=u*this.m_sBx;a.subMul(i,f),l-=r*p,c.addMul(s,f),h+=o*g}{var d=h-l-this.m_motorSpeed,u=-this.m_motorMass*d,m=this.m_motorImpulse,_=e.dt*this.m_maxMotorTorque;this.m_motorImpulse=gi(this.m_motorImpulse+u,-_,_),u=this.m_motorImpulse-m,l-=r*u,h+=o*u}{var d=x.dot(this.m_ay,c)-x.dot(this.m_ay,a)+this.m_sBy*h-this.m_sAy*l,u=-this.m_mass*d;this.m_impulse+=u;var f=x.mulNumVec2(u,this.m_ay),p=u*this.m_sAy,g=u*this.m_sBy;a.subMul(i,f),l-=r*p,c.addMul(s,f),h+=o*g}this.m_bodyA.c_velocity.v.setVec2(a),this.m_bodyA.c_velocity.w=l,this.m_bodyB.c_velocity.v.setVec2(c),this.m_bodyB.c_velocity.w=h},t.prototype.solvePositionConstraints=function(e){var i=this.m_bodyA.c_position.c,s=this.m_bodyA.c_position.a,r=this.m_bodyB.c_position.c,o=this.m_bodyB.c_position.a,a=et.neo(s),l=et.neo(o),c=et.mulVec2(a,x.sub(this.m_localAnchorA,this.m_localCenterA)),h=et.mulVec2(l,x.sub(this.m_localAnchorB,this.m_localCenterB)),d=x.zero();d.addCombine(1,r,1,h),d.subCombine(1,i,1,c);var u=et.mulVec2(a,this.m_localYAxisA),f=x.crossVec2Vec2(x.add(d,c),u),p=x.crossVec2Vec2(h,u),g=x.dot(d,u),m=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_sAy*this.m_sAy+this.m_invIB*this.m_sBy*this.m_sBy,_=m!=0?-g/m:0,y=x.mulNumVec2(_,u),A=_*f,M=_*p;return i.subMul(this.m_invMassA,y),s-=this.m_invIA*A,r.addMul(this.m_invMassB,y),o+=this.m_invIB*M,this.m_bodyA.c_position.c.setVec2(i),this.m_bodyA.c_position.a=s,this.m_bodyB.c_position.c.setVec2(r),this.m_bodyB.c_position.a=o,ey(g)<=Ct.linearSlop},t.TYPE="wheel-joint",t})(Ei),oi,sy=0,Yp={World:go,Body:we,Joint:Ei,Fixture:ec,Shape:Br},Jp={Vec2:x,Vec3:be,World:go,Body:we,Joint:Ei,Fixture:ec,Shape:Br},ry=(oi={},oi[we.STATIC]=we,oi[we.DYNAMIC]=we,oi[we.KINEMATIC]=we,oi[_o.TYPE]=_o,oi[jn.TYPE]=jn,oi[qs.TYPE]=qs,oi[ys.TYPE]=ys,oi[Fp.TYPE]=Fp,oi[Up.TYPE]=Up,oi[kp.TYPE]=kp,oi[Gp.TYPE]=Gp,oi[Hp.TYPE]=Hp,oi[zp.TYPE]=zp,oi[Wp.TYPE]=Wp,oi[Hs.TYPE]=Hs,oi[qp.TYPE]=qp,oi[Xp.TYPE]=Xp,oi[ic.TYPE]=ic,oi),oy={rootClass:go,preSerialize:function(n){return n},postSerialize:function(n,t){return n},preDeserialize:function(n){return n},postDeserialize:function(n,t){return n}},tf=(function(){function n(t){var e=this;this.toJson=function(i){var s=e.options.preSerialize,r=e.options.postSerialize,o=[],a=[i],l={};function c(p,g){if(p.__sid=p.__sid||++sy,!l[p.__sid]){a.push(p);var m=o.length+a.length,_={refIndex:m,refType:g};l[p.__sid]=_}return l[p.__sid]}function h(p){p=s(p);var g=p._serialize();return g=r(g,p),g}function d(p,g){if(g===void 0&&(g=!1),typeof p!="object"||p===null)return p;if(typeof p._serialize=="function"){if(!g){for(var m in Yp)if(p instanceof Yp[m])return c(p,m)}p=h(p)}if(Array.isArray(p)){for(var _=[],y=0;y<p.length;y++)_[y]=d(p[y]);p=_}else{var _={};for(var y in p)p.hasOwnProperty(y)&&(_[y]=d(p[y]));p=_}return p}for(;a.length;){var u=a.shift(),f=d(u,!0);o.push(f)}return o},this.fromJson=function(i){var s=e.options.preDeserialize,r=e.options.postDeserialize,o=e.options.rootClass,a={};function l(d,u,f){(!d||!d._deserialize)&&(d=ry[u.type]);var p=d&&d._deserialize;if(p){u=s(u);var g=d._deserialize,m=g(u,f,c);return m=r(m,u),m}}function c(d,u,f){var p=u.refIndex&&u.refType;if(!p)return l(d,u,f);var g=u;Jp[g.refType]&&(d=Jp[g.refType]);var m=g.refIndex;if(!a[m]){var _=i[m],y=l(d,_,f);a[m]=y}return a[m]}var h=l(o,i[0],null);return h},this.options=Ci(Ci({},oy),t)}return n})(),xm=new tf({rootClass:go});tf.fromJson=xm.fromJson;tf.toJson=xm.toJson;var LS=(function(){function n(){}return n.mount=function(t){throw new Error("Not implemented")},n.start=function(t){var e=n.mount();return e.start(t),e},n})();var nc=(function(n){Ri(t,n);function t(e,i,s,r){var o=this;return o instanceof t?(o=n.call(this)||this,o._setAsBox(e,i,s,r),o):new t(e,i,s,r)}return t.TYPE="polygon",t})(jn);Kn.addType(ys.TYPE,ys.TYPE,ay);function ay(n,t,e,i,s,r,o){ly(n,e.getShape(),t,r.getShape(),s)}var $p=$(0,0),Zp=$(0,0),ly=function(n,t,e,i,s){n.pointCount=0,te($p,e,t.m_p),te(Zp,s,i.m_p);var r=Cr(Zp,$p),o=t.m_radius,a=i.m_radius,l=o+a;r>l*l||(n.type=qe.e_circles,Y(n.localPoint,t.m_p),Gt(n.localNormal),n.pointCount=1,Y(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,ye.e_vertex,0,ye.e_vertex))};Kn.addType(qs.TYPE,ys.TYPE,cy);Kn.addType(_o.TYPE,ys.TYPE,hy);function cy(n,t,e,i,s,r,o){var a=e.getShape(),l=r.getShape();bm(n,a,t,l,s)}function hy(n,t,e,i,s,r,o){var a=e.getShape(),l=new qs;a.getChildEdge(l,i);var c=l,h=r.getShape();bm(n,c,t,h,s)}var xr=$(0,0),zu=$(0,0),ku=$(0,0),gs=$(0,0),br=$(0,0),lo=$(0,0),bm=function(n,t,e,i,s){n.pointCount=0,cm(gs,s,e,i.m_p);var r=t.m_vertex1,o=t.m_vertex2;ee(xr,o,r);var a=ct(xr,o)-ct(xr,gs),l=ct(xr,gs)-ct(xr,r),c=t.m_radius+i.m_radius;if(l<=0){Y(br,r);var h=Cr(gs,r);if(h>c*c)return;if(t.m_hasVertex0){var d=t.m_vertex0,u=r;ee(zu,u,d);var f=ct(zu,u)-ct(zu,gs);if(f>0)return}n.type=qe.e_circles,Gt(n.localNormal),Y(n.localPoint,br),n.pointCount=1,Y(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,ye.e_vertex,0,ye.e_vertex);return}if(a<=0){Y(br,o);var p=Cr(gs,br);if(p>c*c)return;if(t.m_hasVertex3){var g=t.m_vertex3,m=o;ee(ku,g,m);var _=ct(ku,gs)-ct(ku,m);if(_>0)return}n.type=qe.e_circles,Gt(n.localNormal),Y(n.localPoint,br),n.pointCount=1,Y(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(1,ye.e_vertex,0,ye.e_vertex);return}var y=Er(xr);ke(br,a/y,r,l/y,o);var A=Cr(gs,br);A>c*c||(Zi(lo,1,xr),ct(lo,gs)-ct(lo,r)<0&&ya(lo),Pn(lo),n.type=qe.e_faceA,Y(n.localNormal,lo),Y(n.localPoint,r),n.pointCount=1,Y(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,ye.e_face,0,ye.e_vertex))},Jl=[new Ki,new Ki],$l=[new Ki,new Ki],Mr=[new Ki,new Ki],Zl=$(0,0),Kp=$(0,0),Gu=$(0,0),Hu=Pr(0,0,0),Ar=$(0,0),co=$(0,0),Kl=$(0,0),jp=$(0,0),Qp=$(0,0),zs=$(0,0),Wu=$(0,0),tm=$(0,0);Kn.addType(jn.TYPE,jn.TYPE,uy);function uy(n,t,e,i,s,r,o){dy(n,e.getShape(),t,r.getShape(),s)}function em(n,t,e,i,s){var r=n.m_count,o=e.m_count,a=n.m_normals,l=n.m_vertices,c=e.m_vertices;hm(Hu,i,t);for(var h=0,d=-1/0,u=0;u<r;++u){gn(Gu,Hu.q,a[u]),te(Kp,Hu,l[u]);for(var f=1/0,p=0;p<o;++p){var g=ct(Gu,c[p])-ct(Gu,Kp);g<f&&(f=g)}f>d&&(d=f,h=u)}s.maxSeparation=d,s.bestIndex=h}function fy(n,t,e,i,s,r){var o=t.m_normals,a=s.m_count,l=s.m_vertices,c=s.m_normals;dv(tm,r.q,e.q,o[i]);for(var h=0,d=1/0,u=0;u<a;++u){var f=ct(tm,c[u]);f<d&&(d=f,h=u)}var p=h,g=p+1<a?p+1:0;te(n[0].v,r,l[p]),n[0].id.setFeatures(i,ye.e_face,p,ye.e_vertex),te(n[1].v,r,l[g]),n[1].id.setFeatures(i,ye.e_face,g,ye.e_vertex)}var ho={maxSeparation:0,bestIndex:0},dy=function(n,t,e,i,s){n.pointCount=0;var r=t.m_radius+i.m_radius;em(t,e,i,s,ho);var o=ho.bestIndex,a=ho.maxSeparation;if(!(a>r)){em(i,s,t,e,ho);var l=ho.bestIndex,c=ho.maxSeparation;if(!(c>r)){var h,d,u,f,p,g,m=.1*Ct.linearSlop;c>a+m?(h=i,d=t,u=s,f=e,p=l,n.type=qe.e_faceB,g=!0):(h=t,d=i,u=e,f=s,p=o,n.type=qe.e_faceA,g=!1),Jl[0].recycle(),Jl[1].recycle(),fy(Jl,h,u,p,d,f);var _=h.m_count,y=h.m_vertices,A=p,M=p+1<_?p+1:0;Y(Ar,y[A]),Y(co,y[M]),ee(Kl,co,Ar),Pn(Kl),Tr(jp,Kl,1),ke(Qp,.5,Ar,.5,co),gn(zs,u.q,Kl),Tr(Wu,zs,1),te(Ar,u,Ar),te(co,u,co);var w=ct(Wu,Ar),S=-ct(zs,Ar)+r,v=ct(zs,co)+r;$l[0].recycle(),$l[1].recycle(),Mr[0].recycle(),Mr[1].recycle(),_i(Zl,-zs.x,-zs.y);var b=xa($l,Jl,Zl,S,A);if(!(b<2)){_i(Zl,zs.x,zs.y);var I=xa(Mr,$l,Zl,v,M);if(!(I<2)){Y(n.localNormal,jp),Y(n.localPoint,Qp);for(var C=0,R=0;R<Mr.length;++R){var L=ct(Wu,Mr[R].v)-w;if(L<=r){var B=n.points[C];Ju(B.localPoint,f,Mr[R].v),B.id.set(Mr[R].id),g&&B.id.swapFeatures(),++C}}n.pointCount=C}}}}};Kn.addType(jn.TYPE,ys.TYPE,py);function py(n,t,e,i,s,r,o){my(n,e.getShape(),t,r.getShape(),s)}var Cn=$(0,0),qu=$(0,0),my=function(n,t,e,i,s){n.pointCount=0,cm(Cn,s,e,i.m_p);for(var r=0,o=-1/0,a=t.m_radius+i.m_radius,l=t.m_count,c=t.m_vertices,h=t.m_normals,d=0;d<l;++d){var u=ct(h[d],Cn)-ct(h[d],c[d]);if(u>a)return;u>o&&(o=u,r=d)}var f=r,p=f+1<l?f+1:0,g=c[f],m=c[p];if(o<Fi){n.pointCount=1,n.type=qe.e_faceA,Y(n.localNormal,h[r]),ke(n.localPoint,.5,g,.5,m),Y(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,ye.e_vertex,0,ye.e_vertex);return}var _=ct(Cn,m)-ct(Cn,g)-ct(g,m)+ct(g,g),y=ct(Cn,g)-ct(Cn,m)-ct(m,g)+ct(m,m);if(_<=0){if(Cr(Cn,g)>a*a)return;n.pointCount=1,n.type=qe.e_faceA,ee(n.localNormal,Cn,g),Pn(n.localNormal),Y(n.localPoint,g),Y(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,ye.e_vertex,0,ye.e_vertex)}else if(y<=0){if(Cr(Cn,m)>a*a)return;n.pointCount=1,n.type=qe.e_faceA,ee(n.localNormal,Cn,m),Pn(n.localNormal),Y(n.localPoint,m),Y(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,ye.e_vertex,0,ye.e_vertex)}else{ke(qu,.5,g,.5,m);var A=ct(Cn,h[f])-ct(qu,h[f]);if(A>a)return;n.pointCount=1,n.type=qe.e_faceA,Y(n.localNormal,h[f]),Y(n.localPoint,qu),Y(n.points[0].localPoint,i.m_p),n.points[0].id.setFeatures(0,ye.e_vertex,0,ye.e_vertex)}},_y=Math.min;Kn.addType(qs.TYPE,jn.TYPE,gy);Kn.addType(_o.TYPE,jn.TYPE,vy);function gy(n,t,e,i,s,r,o){Am(n,e.getShape(),t,r.getShape(),s)}var im=new qs;function vy(n,t,e,i,s,r,o){var a=e.getShape();a.getChildEdge(im,i),Am(n,im,t,r.getShape(),s)}var pn;(function(n){n[n.e_unknown=-1]="e_unknown",n[n.e_edgeA=1]="e_edgeA",n[n.e_edgeB=2]="e_edgeB"})(pn||(pn={}));var nm;(function(n){n[n.e_isolated=0]="e_isolated",n[n.e_concave=1]="e_concave",n[n.e_convex=2]="e_convex"})(nm||(nm={}));var Mm=(function(){function n(){}return n})(),yy=(function(){function n(){this.vertices=[],this.normals=[],this.count=0;for(var t=0;t<Ct.maxPolygonVertices;t++)this.vertices.push($(0,0)),this.normals.push($(0,0))}return n})(),xy=(function(){function n(){this.v1=$(0,0),this.v2=$(0,0),this.normal=$(0,0),this.sideNormal1=$(0,0),this.sideNormal2=$(0,0)}return n.prototype.recycle=function(){Gt(this.v1),Gt(this.v2),Gt(this.normal),Gt(this.sideNormal1),Gt(this.sideNormal2)},n})(),jl=[new Ki,new Ki],ks=[new Ki,new Ki],Rn=[new Ki,new Ki],Xn=new Mm,Ni=new Mm,ui=new yy,ne=new xy,Ql=$(0,0),da=$(0,0),uo=$(0,0),pa=$(0,0),ma=Pr(0,0,0),Pe=$(0,0),Yn=$(0,0),Qt=$(0,0),Jn=$(0,0),ai=$(0,0),li=$(0,0),sm=$(0,0),Gs=$(0,0),Am=function(n,t,e,i,s){hm(ma,e,s),te(Ql,ma,i.m_centroid);var r=t.m_vertex0,o=t.m_vertex1,a=t.m_vertex2,l=t.m_vertex3,c=t.m_hasVertex0,h=t.m_hasVertex3;ee(uo,a,o),Pn(uo),_i(Qt,uo.y,-uo.x);var d=ct(Qt,Ql)-ct(Qt,o),u=0,f=0,p=!1,g=!1;Gt(Yn),Gt(Jn),c&&(ee(da,o,r),Pn(da),_i(Yn,da.y,-da.x),p=ae(da,uo)>=0,u=x.dot(Yn,Ql)-x.dot(Yn,r)),h&&(ee(pa,l,a),Pn(pa),_i(Jn,pa.y,-pa.x),g=x.crossVec2Vec2(uo,pa)>0,f=x.dot(Jn,Ql)-x.dot(Jn,a));var m;Gt(Pe),Gt(ai),Gt(li),c&&h?p&&g?(m=u>=0||d>=0||f>=0,m?(Y(Pe,Qt),Y(ai,Yn),Y(li,Jn)):(Yt(Pe,-1,Qt),Yt(ai,-1,Qt),Yt(li,-1,Qt))):p?(m=u>=0||d>=0&&f>=0,m?(Y(Pe,Qt),Y(ai,Yn),Y(li,Qt)):(Yt(Pe,-1,Qt),Yt(ai,-1,Jn),Yt(li,-1,Qt))):g?(m=f>=0||u>=0&&d>=0,m?(Y(Pe,Qt),Y(ai,Qt),Y(li,Jn)):(Yt(Pe,-1,Qt),Yt(ai,-1,Qt),Yt(li,-1,Yn))):(m=u>=0&&d>=0&&f>=0,m?(Y(Pe,Qt),Y(ai,Qt),Y(li,Qt)):(Yt(Pe,-1,Qt),Yt(ai,-1,Jn),Yt(li,-1,Yn))):c?p?(m=u>=0||d>=0,m?(Y(Pe,Qt),Y(ai,Yn),Yt(li,-1,Qt)):(Yt(Pe,-1,Qt),Y(ai,Qt),Yt(li,-1,Qt))):(m=u>=0&&d>=0,m?(Y(Pe,Qt),Y(ai,Qt),Yt(li,-1,Qt)):(Yt(Pe,-1,Qt),Y(ai,Qt),Yt(li,-1,Yn))):h?g?(m=d>=0||f>=0,m?(Y(Pe,Qt),Yt(ai,-1,Qt),Y(li,Jn)):(Yt(Pe,-1,Qt),Yt(ai,-1,Qt),Y(li,Qt))):(m=d>=0&&f>=0,m?(Y(Pe,Qt),Yt(ai,-1,Qt),Y(li,Qt)):(Yt(Pe,-1,Qt),Yt(ai,-1,Jn),Y(li,Qt))):(m=d>=0,m?(Y(Pe,Qt),Yt(ai,-1,Qt),Yt(li,-1,Qt)):(Yt(Pe,-1,Qt),Y(ai,Qt),Y(li,Qt))),ui.count=i.m_count;for(var _=0;_<i.m_count;++_)te(ui.vertices[_],ma,i.m_vertices[_]),gn(ui.normals[_],ma.q,i.m_normals[_]);var y=i.m_radius+t.m_radius;n.pointCount=0;{Xn.type=pn.e_edgeA,Xn.index=m?0:1,Xn.separation=1/0;for(var _=0;_<ui.count;++_){var A=ui.vertices[_],M=ct(Pe,A)-ct(Pe,o);M<Xn.separation&&(Xn.separation=M)}}if(Xn.type!=pn.e_unknown&&!(Xn.separation>y)){{Ni.type=pn.e_unknown,Ni.index=-1,Ni.separation=-1/0,_i(sm,-Pe.y,Pe.x);for(var _=0;_<ui.count;++_){Yt(Gs,-1,ui.normals[_]);var w=ct(Gs,ui.vertices[_])-ct(Gs,o),S=ct(Gs,ui.vertices[_])-ct(Gs,a),M=_y(w,S);if(M>y){Ni.type=pn.e_edgeB,Ni.index=_,Ni.separation=M;break}if(ct(Gs,sm)>=0){if(ct(Gs,Pe)-ct(li,Pe)<-Ct.angularSlop)continue}else if(ct(Gs,Pe)-ct(ai,Pe)<-Ct.angularSlop)continue;M>Ni.separation&&(Ni.type=pn.e_edgeB,Ni.index=_,Ni.separation=M)}}if(!(Ni.type!=pn.e_unknown&&Ni.separation>y)){var v=.98,b=.001,I;if(Ni.type==pn.e_unknown?I=Xn:Ni.separation>v*Xn.separation+b?I=Ni:I=Xn,Rn[0].recycle(),Rn[1].recycle(),I.type==pn.e_edgeA){n.type=qe.e_faceA;for(var C=0,R=ct(Pe,ui.normals[0]),_=1;_<ui.count;++_){var L=ct(Pe,ui.normals[_]);L<R&&(R=L,C=_)}var B=C,U=B+1<ui.count?B+1:0;Y(Rn[0].v,ui.vertices[B]),Rn[0].id.setFeatures(0,ye.e_face,B,ye.e_vertex),Y(Rn[1].v,ui.vertices[U]),Rn[1].id.setFeatures(0,ye.e_face,U,ye.e_vertex),m?(ne.i1=0,ne.i2=1,Y(ne.v1,o),Y(ne.v2,a),Y(ne.normal,Qt)):(ne.i1=1,ne.i2=0,Y(ne.v1,a),Y(ne.v2,o),Yt(ne.normal,-1,Qt))}else n.type=qe.e_faceB,Y(Rn[0].v,o),Rn[0].id.setFeatures(0,ye.e_vertex,I.index,ye.e_face),Y(Rn[1].v,a),Rn[1].id.setFeatures(0,ye.e_vertex,I.index,ye.e_face),ne.i1=I.index,ne.i2=ne.i1+1<ui.count?ne.i1+1:0,Y(ne.v1,ui.vertices[ne.i1]),Y(ne.v2,ui.vertices[ne.i2]),Y(ne.normal,ui.normals[ne.i1]);_i(ne.sideNormal1,ne.normal.y,-ne.normal.x),_i(ne.sideNormal2,-ne.sideNormal1.x,-ne.sideNormal1.y),ne.sideOffset1=ct(ne.sideNormal1,ne.v1),ne.sideOffset2=ct(ne.sideNormal2,ne.v2),jl[0].recycle(),jl[1].recycle(),ks[0].recycle(),ks[1].recycle();var k=xa(jl,Rn,ne.sideNormal1,ne.sideOffset1,ne.i1);if(!(k<Ct.maxManifoldPoints)){var N=xa(ks,jl,ne.sideNormal2,ne.sideOffset2,ne.i2);if(!(N<Ct.maxManifoldPoints)){I.type==pn.e_edgeA?(Y(n.localNormal,ne.normal),Y(n.localPoint,ne.v1)):(Y(n.localNormal,i.m_normals[ne.i1]),Y(n.localPoint,i.m_vertices[ne.i1]));for(var F=0,_=0;_<Ct.maxManifoldPoints;++_){var X=ct(ne.normal,ks[_].v)-ct(ne.normal,ne.v1);if(X<=y){var G=n.points[F];I.type==pn.e_edgeA?(Ju(G.localPoint,ma,ks[_].v),G.id.set(ks[_].id)):(Y(G.localPoint,ks[_].v),G.id.set(ks[_].id),G.id.swapFeatures()),++F}}n.pointCount=F}}}}};var DS=(function(){function n(t,e){this._refMap={},this._map={},this._xmap={},this._data=[],this._entered=[],this._exited=[],this._key=t,this._listener=e}return n.prototype.update=function(t){if(!Array.isArray(t))throw"Invalid data: "+t;this._entered.length=0,this._exited.length=0,this._data.length=t.length;for(var e=0;e<t.length;e++)if(!(typeof t[e]!="object"||t[e]===null)){var i=t[e],s=this._key(i);this._map[s]?delete this._map[s]:this._entered.push(i),this._data[e]=i,this._xmap[s]=i}for(var s in this._map)this._exited.push(this._map[s]),delete this._map[s];var r=this._map;this._map=this._xmap,this._xmap=r;for(var e=0;e<this._exited.length;e++){var i=this._exited[e],o=this._key(i),a=this._refMap[o];this._listener.exit(i,a),delete this._refMap[o]}for(var e=0;e<this._entered.length;e++){var i=this._entered[e],o=this._key(i),a=this._listener.enter(i);a&&(this._refMap[o]=a)}for(var e=0;e<this._data.length;e++)if(!(typeof t[e]!="object"||t[e]===null)){var i=this._data[e],o=this._key(i),a=this._refMap[o];this._listener.update(i,a)}this._entered.length=0,this._exited.length=0,this._data.length=0},n.prototype.ref=function(t){return this._refMap[this._key(t)]},n})();var je=1/120,qi=.5,Qe=48,Qi=.44,xs=1.15,oc=-.5,ac=[{id:"lista",navn:"Lista",tekst:"Jorder og sanddyner. Fin \xE5 l\xE6re p\xE5.",pris:0,g:12.5,grep:1,mult:1,seed:71,helning:[.36,1.15],over:1e3,tank:1,len:[14,30],ru:.022,hopp:.2,vask:.12,krater:0},{id:"heia",navn:"Heia",tekst:"Bratte kneiker og r\xF8tter i stien.",pris:2500,g:12.5,grep:.92,mult:1.4,seed:29,helning:[.5,1.3],over:950,tank:1.12,len:[12,25],ru:.05,hopp:.2,vask:.2,krater:0},{id:"vidda",navn:"Vidda",tekst:"Is og sn\xF8. D\xE5rlig grep, lange sklier.",pris:9e3,g:12.5,grep:.36,mult:1.9,seed:44,helning:[.42,1.15],over:1e3,tank:1,len:[16,34],ru:.014,hopp:.24,vask:.1,krater:0},{id:"maanen",navn:"M\xE5nen",tekst:"Lav tyngdekraft. H\xF8ye hopp, tid til salto.",pris:2e4,g:4.4,grep:1.05,mult:2.3,seed:90,helning:[.45,1.25],over:1100,tank:1.3,len:[15,31],ru:.03,hopp:.3,vask:.05,krater:.22}],yo=10,nf=3.5,sf=5,lc=[{id:"motor",navn:"Motor",tekst:"Mer kraft og h\xF8yere toppfart",pris:220},{id:"dekk",navn:"Dekk",tekst:"Bedre grep i bratte bakker",pris:180},{id:"demping",navn:"Demping",tekst:"Mykere landinger",pris:180},{id:"tank",navn:"Tank",tekst:"Kj\xF8r lenger p\xE5 hver fylling",pris:200},{id:"balanse",navn:"Balanse",tekst:"Roter raskere i lufta",pris:150}],rf=(n,t)=>t>=yo?1/0:Math.round(n.pris*1.5**t/10)*10,by=n=>({moment:8.8+n.motor*1.05,omega:33+n.motor*3.1,mu:.95+n.dekk*.17,hz:2.5+n.demping*.12,demp:.5+n.demping*.042,ro:.25+n.demping*.09,tank:16.5+n.tank*2.2,luft:12.5+n.balanse*1.1,rotfart:4.4+n.balanse*.28}),xo=n=>n<=0?0:100*n+25*n*(n+1),vo=n=>()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},sc=(n,t,e)=>n<t?t:n>e?e:n,My=n=>n*n*(3-2*n),ef=class{constructor(t){this.b=t,this.R=vo(t.seed*7919),this.S=[{x:-60,L:78,y:0,dy:0,t:"s"}],this.opp=!0,this.mynter=[],this.kanner=[],this.nesteMynt=26,this.nesteKanne=105,this.c=new Map,this.i=0}slutt(){let t=this.S[this.S.length-1];return[t.x+t.L,t.y+(t.t==="s"||t.t==="r"?t.dy:0)]}lag(t){let{b:e,R:i}=this;for(;;){let[s,r]=this.slutt();if(s>t)return;let o=sc(s/e.over,0,1.2),a=e.helning[0]+(e.helning[1]-e.helning[0])*o**.8,l=e.len[0]+i()*(e.len[1]-e.len[0]),c,h=i(),d=s>60&&this.S[this.S.length-1].t==="s";if(d&&h<e.krater)c={x:s,L:l*.9,y:r,dy:-Math.min(5.5,l*.9*a/3.6),t:"k"};else if(d&&h<e.krater+e.vask)c={x:s,L:3.4*(3+(i()*3|0)),y:r,dy:.32+.34*o,t:"w"};else{let u=this.opp;r>13&&(u=!1),r<-13&&(u=!0),this.opp=!u;let f=a*(.5+i()*.5);if(u&&s>45&&i()<e.hopp){let p=l*.62;c={x:s,L:p,y:r,dy:p*Math.min(f,.85)/2,t:"r"}}else c={x:s,L:l,y:r,dy:(u?1:-1)*l*f/1.5,t:"s"}}this.S.push(c)}}raa(t){this.lag(t+2);let e=this.S,i=this.i;for((i>=e.length||e[i].x>t)&&(i=0);i<e.length-1&&e[i].x+e[i].L<=t;)i++;this.i=i;let s=e[i],r=sc((t-s.x)/s.L,0,1),o=s.y;s.t==="s"?o+=s.dy*My(r):s.t==="r"?o+=s.dy*r*r:s.t==="k"?o+=s.dy*Math.sin(Math.PI*r)**1.5:o+=s.dy*(1-Math.cos(2*Math.PI*Math.round(s.L/3.4)*r))/2;let a=sc((t-20)/60,0,1)*this.b.ru;return o+a*(Math.sin(t*1.35)+Math.sin(t*2.2+1.3)*.55+Math.sin(t*.7+.5)*1.6)}pkt(t){let e=this.c.get(t);return e===void 0&&(e=this.raa(t*qi),this.c.size>6e3&&this.c.clear(),this.c.set(t,e)),e}h(t){let e=Math.floor(t/qi),i=t/qi-e;return this.pkt(e)*(1-i)+this.pkt(e+1)*i}helning(t){return(this.h(t+.6)-this.h(t-.6))/1.2}ting(t){let e=this.Rt??=vo(this.b.seed*131+7);for(;this.nesteMynt<t;){let i=this.nesteMynt,s=5+(e()*4|0),r=i<500?5:i<1200?e()<.5?10:5:e()<.4?20:10,o=this.S.find(c=>c.x<=i+20&&c.x+c.L>i&&c.t==="r"),a=o&&o.x>30,l=a?o.x+o.L-1:i;for(let c=0;c<s;c++){let h=l+c*1.7,d=a?Math.sin(Math.PI*(c+.5)/s)*1.6:0,u=a?Math.max(this.h(h)+1.1,this.h(l)+1.1+d-c*.22):this.h(h)+1.05;this.mynter.push({x:h,y:u,v:r,id:this.mynter.length})}this.nesteMynt=Math.max(i,l)+s*1.7+26+e()*34}for(;this.nesteKanne<t;){let i=this.nesteKanne;this.kanner.push({x:i,y:this.h(i)+1.1,id:this.kanner.length}),this.nesteKanne+=100+Math.min(330,i*.21)+e()*20}}},rc=class{constructor(t,e){this.b=t,this.s=by(e),t.g<10&&(this.s.moment*=t.g/12.5*1.15),this.T=new ef(t),this.w=new go({gravity:new x(0,-t.g)}),this.jord=new Map,this.hend=[],this.t=0,this.ferdig=!1,this.krasj=0,this.tom=0,this.aarsak="",this.maks=0,this.bensin=1,this.kr=0,this.sum={avstand:0,mynter:0,triks:0,etapper:0},this.ant={salto:0,luft:0,mynter:0},this.et=1,this.luft=0,this.rot=0,this.vent=null,this.takT=0,this.tak=0,this.kombo=0,this.kt=0,this.bestKombo=0,this.hj=null,this.rest=0;let i=.94+.02,s={filterGroupIndex:-1},r=this.c=this.w.createBody({type:"dynamic",position:new x(0,i),linearDamping:.015,angularDamping:.4});r.createFixture(new nc(1.68,.27,new x(0,.02),0),{density:1.15,friction:.25,restitution:.05,...s}),r.createFixture(new jn([new x(-.6,.29),new x(.78,.29),new x(.34,1.22),new x(-.55,1.22)]),{density:.12,friction:.25,...s}),this.takF=r.createFixture(new nc(.5,.06,new x(-.09,1.29),0),{density:.1,friction:.3,...s});let o=(l,c)=>{let h=this.w.createBody({type:"dynamic",position:new x(l,i+oc)});h.createFixture(new ys(Qi),{density:.55,friction:this.s.mu,restitution:0,...s});let d=this.w.createJoint(new ic({motorSpeed:0,maxMotorTorque:1,enableMotor:!0,frequencyHz:this.s.hz,dampingRatio:this.s.demp},r,h,h.getPosition(),new x(0,1)));return h.k=0,[h,d]};[this.hb,this.jb]=o(-xs),[this.hf,this.jf]=o(xs);let a=l=>c=>{let h=c.getFixtureA(),d=c.getFixtureB();for(let u of[h,d]){let f=u.getBody();f===this.hb||f===this.hf?f.k+=l:u===this.takF&&(this.tak+=l,l>0&&(this.takFart=Math.hypot(r.getLinearVelocity().x,r.getLinearVelocity().y)))}};this.w.on("begin-contact",a(1)),this.w.on("end-contact",a(-1)),this.w.on("post-solve",(l,c)=>{let h=c.normalImpulses[0]||0;h>this.smell&&(this.smell=h)}),this.smell=0,this.mark(),this.lagre()}mark(){let t=this.c.getPosition().x,e=Math.floor((t-60)/Qe),i=Math.floor((t+170)/Qe);for(let s=Math.max(-1,e);s<=i;s++)if(!this.jord.has(s)){let r=[],o=s*Qe/qi;for(let c=0;c<=Qe/qi;c++)r.push(new x((o+c)*qi,this.T.pkt(o+c)));let a=this.w.createBody(),l=new _o(r,!1);l.setPrevVertex(new x((o-1)*qi,this.T.pkt(o-1))),l.setNextVertex(new x((o+Qe/qi+1)*qi,this.T.pkt(o+Qe/qi+1))),a.createFixture(l,{friction:this.b.grep}),this.jord.set(s,a)}for(let[s,r]of this.jord)s<e-1&&(this.w.destroyBody(r),this.jord.delete(s));this.vegg||(this.vegg=this.w.createBody(),this.vegg.createFixture(new nc(.5,20,new x(-14,10),0),{friction:0})),this.T.ting(t+170)}lagre(){this.f=[this.c,this.hb,this.hf].map(t=>[t.getPosition().x,t.getPosition().y,t.getAngle()])}pos(t){return[this.c,this.hb,this.hf].map((e,i)=>{let s=e.getPosition(),r=this.f[i];return[r[0]+(s.x-r[0])*t,r[1]+(s.y-r[1])*t,r[2]+(e.getAngle()-r[2])*t]})}inn(t,e,i){e=Math.round(e),this.kr+=e,this.sum[t]+=e,i&&this.hend.push({kr:e,...i})}triks(t){this.kombo++,this.kt=nf;let e=Math.min(this.kombo,sf);this.bestKombo=Math.max(this.bestKombo,e);for(let[i,s]of t)this.inn("triks",i*this.b.mult*e,{...s,x:e})}steg(t,e,i=0){if(this.ferdig)return;this.lagre(),this.t+=je;let{c:s,hb:r,hf:o,s:a,b:l}=this,c=!this.krasj,h=c&&this.bensin>0;t=t&&h,e=e&&c;let d=r.k>0||o.k>0,u=s.getLinearVelocity(),f=u.x*Math.cos(s.getAngle())+u.y*Math.sin(s.getAngle()),p=0,g=.12;t?(p=-a.omega,g=a.moment):e&&(f>1.2||!h?(p=0,g=14):(p=a.omega*.42,g=a.moment*.8));for(let[R,L,B]of[[this.jb,r,1.12],[this.jf,o,.88]]){if(d)R.setMotorSpeed(p),R.setMaxMotorTorque(g*B);else{R.setMaxMotorTorque(0);let N=u.x/Qi,F=e?0:t?-Math.min(a.omega,Math.max(0,N)+9):-N,X=L.getAngularVelocity();L.setAngularVelocity(X+sc(F-X,-140*je,140*je))}let U=R.getJointTranslation(),k=Math.max(0,Math.abs(U)-.17);R.setSpringFrequencyHz(a.hz*(1+k*14))}let m=s.getAngularVelocity();if(i=c?i:0,!d&&c&&!this.tak){if(i){let R=i*a.rotfart-m;R*i>0&&s.applyTorque(i*Math.min(a.luft,Math.abs(R)*30)*3.1,!0)}i?this.vippet=1:this.vippet&&s.applyTorque(-Math.sign(m)*Math.min(a.luft*1.1,Math.abs(m)*11)*3.1,!0),s.setAngularDamping(i?.1:1.6)}else{if(this.vippet=0,s.setAngularDamping(.3+a.ro),i&&!this.tak){let R=i>0?t:e;s.applyTorque(i*l.g*(R?r.k&&o.k?3.4:2.3:r.k&&o.k?1.2:1.7),!0)}if(t&&i<=0&&s.applyTorque(-a.moment*(f>a.omega*Qi*.9?0:.8)*((r.k>0)+(o.k>0)*.6),!0),t&&i<=0&&r.k&&!o.k){let R=s.getPosition(),L=s.getAngle()-Math.atan(this.T.helning(R.x));L>.3&&s.applyTorque(-Math.min(1.1,(L-.3)*1.7)*l.g*3,!0)}}this.fri=d?0:(this.fri||0)+je,c&&this.fri<.16&&!this.tak&&Math.cos(s.getAngle())>.5&&s.applyForceToCenter(new x(0,-l.g*(d?.5:1.5)*2.9),!0),this.smell=0,this.w.step(je,8,4),this.smell>3.2&&(this.sistSmell||0)<this.t-.15&&(this.sistSmell=this.t,this.hend.push({t:"smell",v:this.smell}));let _=s.getPosition(),y=s.getAngle();if(c&&(this.bensin=Math.max(0,this.bensin-je/(a.tank*l.tank)*(t||e?1:.45))),c&&_.x>this.maks){let R=Math.floor(_.x),L=Math.floor(this.maks);if(this.maks=_.x,R>L){this.rest+=(R-L)*l.mult;let B=Math.floor(this.rest);this.rest-=B,this.inn("avstand",B)}for(;this.maks>=xo(this.et);)this.inn("etapper",30*this.et*l.mult,{t:"etappe",n:this.et}),this.et++}let A=Math.cos(y),M=Math.sin(y),w=R=>{let L=R.x-_.x,B=R.y-_.y,U=L*A+B*M,k=-L*M+B*A;return Math.abs(U)<2.15&&k>-1.2&&k<1.6};if(c){for(let R of this.T.mynter)if(!R.tatt&&Math.abs(R.x-_.x)<3&&w(R)){R.tatt=1,this.ant.mynter++;let L=Math.round(R.v*l.mult);this.inn("mynter",L,{t:"mynt",o:R})}for(let R of this.T.kanner)!R.tatt&&Math.abs(R.x-_.x)<2.1&&(R.tatt=1,this.bensin=1,this.tom=0,this.hend.push({t:"kanne",o:R}))}let S=r.k>0||o.k>0,v=l.g<8?2.8:1.4;if(c&&!S&&!this.tak)this.luft+=je,this.rot+=s.getAngularVelocity()*je,this.land=0;else if(this.luft>0){if(this.luft>.12){let R=Math.floor((Math.abs(this.rot)+.75)/(2*Math.PI));(R||this.luft>v)&&(this.vent={luft:this.luft,n:R,fram:this.rot<0,t:0,begge:0})}this.luft=0,this.rot=0}if(this.vent&&c){let R=this.vent;if(R.t+=je,r.k>0&&o.k>0&&R.t<.13&&(R.begge=1),this.tak)this.vent=null;else if(R.t>.45&&S){this.vent=null;let L=[];R.n&&(this.ant.salto+=R.n,L.push([90*R.n*R.n,{t:"salto",n:R.n,fram:R.fram}])),R.luft>v&&(this.ant.luft=Math.max(this.ant.luft,R.luft),L.push([10*R.luft,{t:"luft",s:R.luft}])),R.begge&&(R.n||R.luft>v)&&L.push([15,{t:"perfekt"}]),L.length&&this.triks(L)}}let b=r.k>0&&!o.k,I=o.k>0&&!r.k,C=this.hj;if(c){let R=y-Math.atan(this.T.helning(_.x)),L=b&&R>.1?"bak":I&&R<-.1?"fram":"";L&&u.x>1.5&&!this.tak?C&&C.type===L?(C.m+=u.x*je,C.pause=0):(!C||C.pause>.12)&&(this.hj={type:L,m:0,pause:0}):C&&(C.pause+=je);let B=this.hj;B&&B.pause>.3&&(this.hj=null,this.tak||this.hjulferdig(B))}else this.hj=null;if(c?this.kombo&&S&&!this.vent&&!(this.hj&&this.hj.m>2)&&(this.kt-=je,this.kt<=0&&(this.kombo=0,this.kt=0)):this.kombo=this.kt=0,this.tak?(this.takT+=je,c&&(this.takFart>4.5&&Math.cos(y)<.5||this.takT>.55)&&(this.krasj=je,this.aarsak="tak",this.vent=null,this.hend.push({t:"krasj"}))):this.takT=0,this.krasj)this.krasj+=je,this.krasj>1.9&&this.slutt();else if(this.bensin<=0){this.tomMeldt||(this.tomMeldt=1,this.hend.push({t:"tom"})),this.tom+=je;let R=Math.hypot(u.x,u.y);this.staa=R<.5?(this.staa||0)+je:0,(this.staa>1.1||this.tom>9)&&(this.aarsak="tom",this.slutt())}else this.tomMeldt=0,this.staa=0;(this.nm=(this.nm||0)+1)%30===0&&this.mark()}hjulferdig(t){t.m>=(t.type==="bak"?8:5)&&this.triks([[t.m*(t.type==="bak"?1.2:3),{t:"hjul",type:t.type,m:t.m}]])}slutt(){this.ferdig||(!this.krasj&&this.hj&&this.hjulferdig(this.hj),this.ferdig=!0,this.aarsak||="stopp",this.hend.push({t:"slutt"}))}};var o_=0,qf=1,a_=2;var qr=1,l_=2,Xo=3,ir=0,Mi=1,Mn=2,Xr=0,Yo=1,Xf=2,Yf=3,Jf=4,c_=5;var Yr=100,h_=101,u_=102,f_=103,d_=104,p_=200,m_=201,__=202,g_=203,$f=204,Zf=205,v_=206,y_=207,x_=208,b_=209,M_=210,A_=211,S_=212,w_=213,T_=214,kc=0,Gc=1,Hc=2,Fo=3,Wc=4,qc=5,Xc=6,Yc=7,wh=0,E_=1,C_=2,as=0,Kf=1,jf=2,Qf=3,td=4,ed=5,id=6,nd=7;var sd=300,Ls=301,nr=302,ul=303,fl=304,Jc=1e3,es=1001,$c=1002,Ye=1003,Th=1004;var rd=1005;var Vi=1006,R_=1007;var Jr=1008;var Xi=1009,od=1010,ad=1011,Jo=1012,Eh=1013,Vn=1014,an=1015,zn=1016,Ch=1017,Rh=1018,$r=1020,ld=35902,cd=35899,hd=1021,ud=1022,kn=1023,ns=1026,ls=1027,Ih=1028,Ph=1029,sr=1030,Bh=1031;var Lh=1033,dl=33776,pl=33777,ml=33778,_l=33779,Dh=35840,Nh=35841,Fh=35842,Uh=35843,Oh=36196,Vh=37492,zh=37496,kh=37488,Gh=37489,gl=37490,Hh=37491,Wh=37808,qh=37809,Xh=37810,Yh=37811,Jh=37812,$h=37813,Zh=37814,Kh=37815,jh=37816,Qh=37817,tu=37818,eu=37819,iu=37820,nu=37821,su=36492,ru=36494,ou=36495,au=36283,lu=36284,vl=36285,cu=36286;var Ia=2300,Zc=2301,Vc=2302,Lf=2303,Df=2400,Nf=2401,Ff=2402;var I_=3200;var hu=0,P_=1,Ds="",Ui="srgb",Pa="srgb-linear",Ba="linear",Ie="srgb";var zc=7680;var B_=519,L_=512,D_=513,N_=514,fd=515,F_=516,U_=517,dd=518,pd=519,O_=35044,md=35048;var _d="300 es",yn=2e3,Uo=2001;function Ay(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Sy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sy.Float16Array=Float16Array);function wy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function La(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function V_(){let n=La("canvas");return n.style.display="block",n}var Sm={},Oo=null;function gd(...n){let t="THREE."+n.shift();Oo?Oo("log",t,...n):console.log(t,...n)}function z_(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Zt(...n){n=z_(n);let t="THREE."+n.shift();if(Oo)Oo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Jt(...n){n=z_(n);let t="THREE."+n.shift();if(Oo)Oo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function is(...n){let t=n.join(" ");t in Sm||(Sm[t]=!0,Zt(...n))}function k_(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var G_={[kc]:kc,[Hc]:Xc,[Wc]:Wc,[Fo]:qc,[Gc]:Gc,[Xc]:Hc,[Yc]:Yc,[qc]:Fo},ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var of=Math.PI/180,Kc=180/Math.PI;function $o(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ii[n&255]+Ii[n>>8&255]+Ii[n>>16&255]+Ii[n>>24&255]+"-"+Ii[t&255]+Ii[t>>8&255]+"-"+Ii[t>>16&15|64]+Ii[t>>24&255]+"-"+Ii[e&63|128]+Ii[e>>8&255]+"-"+Ii[e>>16&255]+Ii[e>>24&255]+Ii[i&255]+Ii[i>>8&255]+Ii[i>>16&255]+Ii[i>>24&255]).toLowerCase()}function _e(n,t,e){return Math.max(t,Math.min(e,n))}function Ty(n,t){return(n%t+t)%t}function af(n,t,e){return(1-e)*n+e*t}function uu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function vd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ey(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=vd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Cy(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=vd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Sd=class Sd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sd.prototype.isVector2=!0;var gt=Sd,rs=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],p=r[o+2],g=r[o+3];if(d!==g||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*g;m<0&&(u=-u,f=-f,p=-p,g=-g,m=-m);let _=1-a;if(m<.9995){let y=Math.acos(m),A=Math.sin(y);_=Math.sin(_*y)/A,a=Math.sin(a*y)/A,l=l*_+u*a,c=c*_+f*a,h=h*_+p*a,d=d*_+g*a}else{l=l*_+u*a,c=c*_+f*a,h=h*_+p*a,d=d*_+g*a;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wd=class wd{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return lf.copy(this).projectOnVector(t),this.sub(lf)}reflect(t){return this.sub(lf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wd.prototype.isVector3=!0;var z=wd,lf=new z,wm=new rs,Td=class Td{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],g=s[0],m=s[3],_=s[6],y=s[1],A=s[4],M=s[7],w=s[2],S=s[5],v=s[8];return r[0]=o*g+a*y+l*w,r[3]=o*m+a*A+l*S,r[6]=o*_+a*M+l*v,r[1]=c*g+h*y+d*w,r[4]=c*m+h*A+d*S,r[7]=c*_+h*M+d*v,r[2]=u*g+f*y+p*w,r[5]=u*m+f*A+p*S,r[8]=u*_+f*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=d*g,t[1]=(s*c-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=u*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=f*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cf.makeScale(t,e)),this}rotate(t){return is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cf.makeRotation(-t)),this}translate(t,e){return is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Td.prototype.isMatrix3=!0;var ie=Td,cf=new ie,Tm=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Em=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ry(){let n={enabled:!0,workingColorSpace:Pa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=No(s.r),s.g=No(s.g),s.b=No(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ds?Ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Pa]:{primaries:t,whitePoint:i,transfer:Ba,toXYZ:Tm,fromXYZ:Em,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ui},outputColorSpaceConfig:{drawingBufferColorSpace:Ui}},[Ui]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:Tm,fromXYZ:Em,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ui}}}),n}var xe=Ry();function Ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function No(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var bo,jc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{bo===void 0&&(bo=La("canvas")),bo.width=t.width,bo.height=t.height;let s=bo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=bo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=La("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ts(e[i]/255)*255):e[i]=Ts(e[i]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Iy=0,Vo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=$o(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hf(s[o].image)):r.push(hf(s[o]))}else r=hf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function hf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var Py=0,uf=new z,zi=class n extends ss{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=es,s=es,r=Vi,o=Jr,a=kn,l=Xi,c=n.DEFAULT_ANISOTROPY,h=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Py++}),this.uuid=$o(),this.name="",this.source=new Vo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uf).x}get height(){return this.source.getSize(uf).y}get depth(){return this.source.getSize(uf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jc:t.x=t.x-Math.floor(t.x);break;case es:t.x=t.x<0?0:1;break;case $c:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jc:t.y=t.y-Math.floor(t.y);break;case es:t.y=t.y<0?0:1;break;case $c:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zi.DEFAULT_IMAGE=null;zi.DEFAULT_MAPPING=sd;zi.DEFAULT_ANISOTROPY=1;var Ed=class Ed{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,M=(f+1)/2,w=(_+1)/2,S=(h+u)/4,v=(d+g)/4,b=(p+m)/4;return A>M&&A>w?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=S/i,r=v/i):M>w?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=b/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=v/r,s=b/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-g)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ed.prototype.isVector4=!0;var Ve=Ed,Qc=class extends ss{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new zi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Vi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Qc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Da=class extends zi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var th=class extends zi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Sh=class Sh{constructor(t,e,i,s,r,o,a,l,c,h,d,u,f,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,u,f,p,g,m)}set(t,e,i,s,r,o,a,l,c,h,d,u,f,p,g,m){let _=this.elements;return _[0]=t,_[4]=e,_[8]=i,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=u,_[3]=f,_[7]=p,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sh().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Mo.setFromMatrixColumn(t,0).length(),r=1/Mo.setFromMatrixColumn(t,1).length(),o=1/Mo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,g=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-g*c,e[9]=-a*l,e[2]=g-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,g=c*d;e[0]=u+g*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=g+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,g=c*d;e[0]=u-g*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=g-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,g=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+g,e[1]=l*d,e[5]=g*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=g-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-g*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+g,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=g*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(By,t,Ly)}lookAt(t,e,i){let s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Xs.crossVectors(i,tn),Xs.lengthSq()===0&&(Math.abs(i.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Xs.crossVectors(i,tn)),Xs.normalize(),cc.crossVectors(tn,Xs),s[0]=Xs.x,s[4]=cc.x,s[8]=tn.x,s[1]=Xs.y,s[5]=cc.y,s[9]=tn.y,s[2]=Xs.z,s[6]=cc.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],g=i[6],m=i[10],_=i[14],y=i[3],A=i[7],M=i[11],w=i[15],S=s[0],v=s[4],b=s[8],I=s[12],C=s[1],R=s[5],L=s[9],B=s[13],U=s[2],k=s[6],N=s[10],F=s[14],X=s[3],G=s[7],tt=s[11],lt=s[15];return r[0]=o*S+a*C+l*U+c*X,r[4]=o*v+a*R+l*k+c*G,r[8]=o*b+a*L+l*N+c*tt,r[12]=o*I+a*B+l*F+c*lt,r[1]=h*S+d*C+u*U+f*X,r[5]=h*v+d*R+u*k+f*G,r[9]=h*b+d*L+u*N+f*tt,r[13]=h*I+d*B+u*F+f*lt,r[2]=p*S+g*C+m*U+_*X,r[6]=p*v+g*R+m*k+_*G,r[10]=p*b+g*L+m*N+_*tt,r[14]=p*I+g*B+m*F+_*lt,r[3]=y*S+A*C+M*U+w*X,r[7]=y*v+A*R+M*k+w*G,r[11]=y*b+A*L+M*N+w*tt,r[15]=y*I+A*B+M*F+w*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],g=t[7],m=t[11],_=t[15],y=l*f-c*u,A=a*f-c*d,M=a*u-l*d,w=o*f-c*h,S=o*u-l*h,v=o*d-a*h;return e*(g*y-m*A+_*M)-i*(p*y-m*w+_*S)+s*(p*A-g*w+_*v)-r*(p*M-g*S+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],g=t[13],m=t[14],_=t[15],y=e*a-i*o,A=e*l-s*o,M=e*c-r*o,w=i*l-s*a,S=i*c-r*a,v=s*c-r*l,b=h*g-d*p,I=h*m-u*p,C=h*_-f*p,R=d*m-u*g,L=d*_-f*g,B=u*_-f*m,U=y*B-A*L+M*R+w*C-S*I+v*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/U;return t[0]=(a*B-l*L+c*R)*k,t[1]=(s*L-i*B-r*R)*k,t[2]=(g*v-m*S+_*w)*k,t[3]=(u*S-d*v-f*w)*k,t[4]=(l*C-o*B-c*I)*k,t[5]=(e*B-s*C+r*I)*k,t[6]=(m*M-p*v-_*A)*k,t[7]=(h*v-u*M+f*A)*k,t[8]=(o*L-a*C+c*b)*k,t[9]=(i*C-e*L-r*b)*k,t[10]=(p*S-g*M+_*y)*k,t[11]=(d*M-h*S-f*y)*k,t[12]=(a*I-o*R-l*b)*k,t[13]=(e*R-i*I+s*b)*k,t[14]=(g*A-p*w-m*y)*k,t[15]=(h*w-d*A+u*y)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,g=o*h,m=o*d,_=a*d,y=l*c,A=l*h,M=l*d,w=i.x,S=i.y,v=i.z;return s[0]=(1-(g+_))*w,s[1]=(f+M)*w,s[2]=(p-A)*w,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(u+_))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(p+A)*v,s[9]=(m-y)*v,s[10]=(1-(u+g))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Mo.set(s[0],s[1],s[2]).length(),a=Mo.set(s[4],s[5],s[6]).length(),l=Mo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Dn.copy(this);let c=1/o,h=1/a,d=1/l;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=d,Dn.elements[9]*=d,Dn.elements[10]*=d,e.setFromRotationMatrix(Dn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=yn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,g;if(l)p=r/(o-r),g=o*r/(o-r);else if(a===yn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Uo)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=yn,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),p,g;if(l)p=1/(o-r),g=o/(o-r);else if(a===yn)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===Uo)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Sh.prototype.isMatrix4=!0;var Te=Sh,Mo=new z,Dn=new Te,By=new z(0,0,0),Ly=new z(1,1,1),Xs=new z,cc=new z,tn=new z,Cm=new Te,Rm=new rs,Es=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Cm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rm.setFromEuler(this),this.setFromQuaternion(Rm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Es.DEFAULT_ORDER="XYZ";var Na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dy=0,Im=new z,Ao=new rs,bs=new Te,hc=new z,ba=new z,Ny=new z,Fy=new rs,Pm=new z(1,0,0),Bm=new z(0,1,0),Lm=new z(0,0,1),Dm={type:"added"},Uy={type:"removed"},So={type:"childadded",child:null},ff={type:"childremoved",child:null},df=!0,pf=!0,bi=class n extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dy++}),this.uuid=$o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Es,i=new rs,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new ie}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=df,this.matrixWorldAutoUpdate=pf,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ao.setFromAxisAngle(t,e),this.quaternion.multiply(Ao),this}rotateOnWorldAxis(t,e){return Ao.setFromAxisAngle(t,e),this.quaternion.premultiply(Ao),this}rotateX(t){return this.rotateOnAxis(Pm,t)}rotateY(t){return this.rotateOnAxis(Bm,t)}rotateZ(t){return this.rotateOnAxis(Lm,t)}translateOnAxis(t,e){return Im.copy(t).applyQuaternion(this.quaternion),this.position.add(Im.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pm,t)}translateY(t){return this.translateOnAxis(Bm,t)}translateZ(t){return this.translateOnAxis(Lm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?hc.copy(t):hc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bs.lookAt(ba,hc,this.up):bs.lookAt(hc,ba,this.up),this.quaternion.setFromRotationMatrix(bs),s&&(bs.extractRotation(s.matrixWorld),Ao.setFromRotationMatrix(bs),this.quaternion.premultiply(Ao.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dm),So.child=t,this.dispatchEvent(So),So.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Uy),ff.child=t,this.dispatchEvent(ff),ff.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bs.multiply(t.parent.matrixWorld)),t.applyMatrix4(bs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dm),So.child=t,this.dispatchEvent(So),So.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,t,Ny),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,Fy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return is('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),df}static set DEFAULT_MATRIX_AUTO_UPDATE(t){is('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),df=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return is('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){is('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pf=t}};bi.DEFAULT_UP=new z(0,1,0);var nn=class extends bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Oy={type:"move"},zo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Oy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new nn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},H_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function mf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ui){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=Ty(t,1),e=_e(e,0,1),i=_e(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=mf(o,r,t+1/3),this.g=mf(o,r,t),this.b=mf(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ui){function i(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ui){let i=H_[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}copyLinearToSRGB(t){return this.r=No(t.r),this.g=No(t.g),this.b=No(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ui){return xe.workingToColorSpace(Pi.copy(this),t),Math.round(_e(Pi.r*255,0,255))*65536+Math.round(_e(Pi.g*255,0,255))*256+Math.round(_e(Pi.b*255,0,255))}getHexString(t=Ui){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Pi.copy(this),e);let i=Pi.r,s=Pi.g,r=Pi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Pi.copy(this),e),t.r=Pi.r,t.g=Pi.g,t.b=Pi.b,t}getStyle(t=Ui){xe.workingToColorSpace(Pi.copy(this),t);let e=Pi.r,i=Pi.g,s=Pi.b;return t!==Ui?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Nn),this.setHSL(Nn.h+t,Nn.s+e,Nn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Nn),t.getHSL(Dr),Nn.s===0&&(Nn.h=Dr.h),Dr.s===0&&(Dr.h=Nn.h);let i=af(Nn.h,Dr.h,e),s=af(Nn.s,Dr.s,e),r=af(Nn.l,Dr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pi=new qt;qt.NAMES=H_;var Fa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ua=class extends bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Es,this.environmentIntensity=1,this.environmentRotation=new Es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new z,Ms=new z,_f=new z,As=new z,wo=new z,To=new z,Nm=new z,gf=new z,vf=new z,yf=new z,xf=new Ve,bf=new Ve,Mf=new Ve,Oa=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fn.subVectors(s,e),Ms.subVectors(i,e),_f.subVectors(t,e);let o=Fn.dot(Fn),a=Fn.dot(Ms),l=Fn.dot(_f),c=Ms.dot(Ms),h=Ms.dot(_f),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,As)===null?!1:As.x>=0&&As.y>=0&&As.x+As.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,As)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,As.x),l.addScaledVector(o,As.y),l.addScaledVector(a,As.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return xf.setScalar(0),bf.setScalar(0),Mf.setScalar(0),xf.fromBufferAttribute(t,e),bf.fromBufferAttribute(t,i),Mf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xf,r.x),o.addScaledVector(bf,r.y),o.addScaledVector(Mf,r.z),o}static isFrontFacing(t,e,i,s){return Fn.subVectors(i,e),Ms.subVectors(t,e),Fn.cross(Ms).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),Ms.subVectors(this.a,this.b),Fn.cross(Ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;wo.subVectors(s,i),To.subVectors(r,i),gf.subVectors(t,i);let l=wo.dot(gf),c=To.dot(gf);if(l<=0&&c<=0)return e.copy(i);vf.subVectors(t,s);let h=wo.dot(vf),d=To.dot(vf);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(wo,o);yf.subVectors(t,r);let f=wo.dot(yf),p=To.dot(yf);if(p>=0&&f<=p)return e.copy(r);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(To,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Nm.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Nm,a);let _=1/(m+g+u);return o=g*_,a=u*_,e.copy(i).addScaledVector(wo,o).addScaledVector(To,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},os=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),uc.copy(i.boundingBox)),uc.applyMatrix4(t.matrixWorld),this.union(uc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ma),fc.subVectors(this.max,Ma),Eo.subVectors(t.a,Ma),Co.subVectors(t.b,Ma),Ro.subVectors(t.c,Ma),!Af(Vy,Eo,Co,Ro,fc)))return!1;Ys.subVectors(Co,Eo),Js.subVectors(Ro,Co),Nr.subVectors(Eo,Ro);let e=[0,-Ys.z,Ys.y,0,-Js.z,Js.y,0,-Nr.z,Nr.y,Ys.z,0,-Ys.x,Js.z,0,-Js.x,Nr.z,0,-Nr.x,-Ys.y,Ys.x,0,-Js.y,Js.x,0,-Nr.y,Nr.x,0];return Af(e,Eo,Co,Ro,fc)?(dc.crossVectors(Ys,Js),e=[dc.x,dc.y,dc.z],Af(e,Eo,Co,Ro,fc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ss=[new z,new z,new z,new z,new z,new z,new z,new z],Un=new z,uc=new os,Eo=new z,Co=new z,Ro=new z,Ys=new z,Js=new z,Nr=new z,Ma=new z,fc=new z,dc=new z,Fr=new z,Vy=[1,0,0,0,1,0,0,0,1];function Af(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fr.fromArray(n,r);let a=s.x*Math.abs(Fr.x)+s.y*Math.abs(Fr.y)+s.z*Math.abs(Fr.z),l=t.dot(Fr),c=e.dot(Fr),h=i.dot(Fr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ci=new z,pc=new gt,zy=0,Bi=class extends ss{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zy++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=O_,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=t!==void 0?vd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)pc.fromBufferAttribute(this,e),pc.applyMatrix3(t),this.setXY(e,pc.x,pc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.applyMatrix3(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.applyMatrix4(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.applyNormalMatrix(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.transformDirection(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ey(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cy(t,this.array)}};var Va=class extends Bi{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var za=class extends Bi{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Oe=class extends Bi{constructor(t,e,i){super(new Float32Array(t),e,i)}},ky=new os,Aa=new z,Sf=new z,Cs=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ky.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Aa.subVectors(t,this.center);let e=Aa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Aa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Aa.copy(t.center).add(Sf)),this.expandByPoint(Aa.copy(t.center).sub(Sf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gy=0,vn=new Te,wf=new bi,Io=new z,en=new os,Sa=new os,Qn=new z,mc=new z,_c=new z,vi=class n extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=$o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ay(t)?za:Va)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,i){return vn.makeTranslation(t,e,i),this.applyMatrix4(vn),this}scale(t,e,i){return vn.makeScale(t,e,i),this.applyMatrix4(vn),this}lookAt(t){return wf.lookAt(t),wf.updateMatrix(),this.applyMatrix4(wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Io).negate(),this.translate(Io.x,Io.y,Io.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];en.setFromBufferAttribute(r),this.morphTargetsRelative?(mc.addVectors(this.boundingBox.min,en.min),_c.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(mc),this.boundingBox.expandByPoint(_c)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Sa.setFromBufferAttribute(a),this.morphTargetsRelative?(mc.addVectors(en.min,Sa.min),_c.addVectors(en.max,Sa.max),en.expandByPoint(mc),en.expandByPoint(_c)):(en.expandByPoint(Sa.min),en.expandByPoint(Sa.max))}en.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Qn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Qn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qn.fromBufferAttribute(a,c),l&&(Io.fromBufferAttribute(t,c),Qn.add(Io)),s=Math.max(s,i.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Bi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new z,l[I]=new z;let h=new z,d=new z,u=new z,f=new gt,p=new gt,g=new gt,m=new z,_=new z;function y(I,C,R){c[I]=c[C]=c[R]=1,h.fromBufferAttribute(i,I),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,R),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),d.sub(h),u.sub(h),p.sub(f),g.sub(f);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(L),_.copy(u).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(L),a[I].add(m),a[C].add(m),a[R].add(m),l[I].add(_),l[C].add(_),l[R].add(_))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let I=0,C=A.length;I<C;++I){let R=A[I],L=R.start,B=R.count;for(let U=L,k=Math.min(t.count,L+B);U<k;U+=3)y(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new z,w=new z,S=new z,v=new z;function b(I){S.fromBufferAttribute(s,I),v.copy(S);let C=a[I];M.copy(C),M.sub(S.multiplyScalar(S.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),w.crossVectors(v,C);let L=w.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,L)}for(let I=0,C=i.count;I<C;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Bi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,d=new z;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),g=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qn.fromBufferAttribute(t,e),Qn.normalize(),t.setXYZ(e,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let _=0;_<h;_++)u[p++]=c[f++]}return new Bi(u,h,d)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Tf=new z,Hy=new z,Wy=new ie,On=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Tf.subVectors(i,e).cross(Hy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Tf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Wy.getNormalMatrix(t),s=this.coplanarPoint(Tf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qy=0,Rs=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=$o(),this.name="",this.type="Material",this.blending=Yo,this.side=ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$f,this.blendDst=Zf,this.blendEquation=Yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=B_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zc,this.stencilZFail=zc,this.stencilZPass=zc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new On().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ws=new z,Ef=new z,gc=new z,vc=new z,ka=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ws)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ws.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ws.copy(this.origin).addScaledVector(this.direction,e),ws.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ef.copy(t).add(e).multiplyScalar(.5),gc.copy(e).sub(t).normalize(),vc.copy(this.origin).sub(Ef);let r=t.distanceTo(e)*.5,o=-this.direction.dot(gc),a=vc.dot(this.direction),l=-vc.dot(gc),c=vc.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let g=1/h;d*=g,u*=g,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ef).addScaledVector(gc,u),f}intersectSphere(t,e){if(t.radius<0)return null;ws.subVectors(t.center,this.origin);let i=ws.dot(this.direction),s=ws.dot(ws)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ws)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,g=e.y-o.y,m=e.z-o.z,_=i.x-o.x,y=i.y-o.y,A=i.z-o.z,M=Math.abs(l),w=Math.abs(c),S=Math.abs(h),v,b,I,C,R,L,B,U,k,N,F,X;if(M>=w&&M>=S?(I=l,L=d,k=p,X=_,l>=0?(v=c,b=h,C=u,R=f,B=g,U=m,N=y,F=A):(v=h,b=c,C=f,R=u,B=m,U=g,N=A,F=y)):w>=S?(I=c,L=u,k=g,X=y,c>=0?(v=h,b=l,C=f,R=d,B=m,U=p,N=A,F=_):(v=l,b=h,C=d,R=f,B=p,U=m,N=_,F=A)):(I=h,L=f,k=m,X=A,h>=0?(v=l,b=c,C=d,R=u,B=p,U=g,N=_,F=y):(v=c,b=l,C=u,R=d,B=g,U=p,N=y,F=_)),I===0)return null;let G=v/I,tt=b/I,lt=1/I,St=C-G*L,Ht=R-tt*L,Z=B-G*k,ft=U-tt*k,It=N-G*X,Vt=F-tt*X,bt=It*ft-Vt*Z,zt=St*Vt-Ht*It,Be=Z*Ht-ft*St;if(s){if(bt<0||zt<0||Be<0)return null}else if((bt<0||zt<0||Be<0)&&(bt>0||zt>0||Be>0))return null;let Ft=bt+zt+Be;if(Ft===0)return null;let fe=lt*(bt*L+zt*k+Be*X);return(Ft>0?fe<0:fe>0)?null:this.at(fe/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Is=class extends Rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Es,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Fm=new Te,Ur=new ka,yc=new Cs,Um=new z,xc=new z,bc=new z,Mc=new z,Om=new z,Vm=new z,zm=new z,Ac=new gt,Sc=new gt,wc=new gt,Cf=new Ve,Tc=new Ve,km=new z,Ec=new z,Re=class extends bi{constructor(t=new vi,e=new Is){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Tc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Cf.fromBufferAttribute(o[c],e),a?Tc.addScaledVector(Cf,d):Tc.addScaledVector(Cf.sub(i),d))}i.add(Tc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yc.copy(i.boundingSphere),yc.applyMatrix4(r),Ur.copy(t.ray).recast(t.near),!(yc.containsPoint(Ur.origin)===!1&&(Ur.intersectSphere(yc,Um)===null||Ur.origin.distanceToSquared(Um)>(t.far-t.near)**2))&&(Fm.copy(r).invert(),Ur.copy(t.ray).applyMatrix4(Fm),!(i.boundingBox!==null&&Ur.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ur)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){let m=u[p],_=o[m.materialIndex],y=Math.max(m.start,f.start),A=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,w=A;M<w;M+=3){let S=a.getX(M),v=a.getX(M+1),b=a.getX(M+2);s=Cc(this,_,t,i,c,h,d,S,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=p,_=g;m<_;m+=3){let y=a.getX(m),A=a.getX(m+1),M=a.getX(m+2);s=Cc(this,o,t,i,c,h,d,y,A,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){let m=u[p],_=o[m.materialIndex],y=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,w=A;M<w;M+=3){let S=M,v=M+1,b=M+2;s=Cc(this,_,t,i,c,h,d,S,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=p,_=g;m<_;m+=3){let y=m,A=m+1,M=m+2;s=Cc(this,o,t,i,c,h,d,y,A,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Xy(n,t,e,i,s,r,o,a){let l;if(t.side===Mi?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ir,a),l===null)return null;Ec.copy(a),Ec.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ec);return c<e.near||c>e.far?null:{distance:c,point:Ec.clone(),object:n}}function Cc(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,xc),n.getVertexAttribute("position",l,bc),n.getVertexAttribute("position",c,Mc);let h=Xy(n,t,e,i,xc,bc,Mc,km);if(h){let d=new z;Oa.getBarycoord(km,xc,bc,Mc,d),s&&(n.getVertexAttribute("uv",a,Ac),n.getVertexAttribute("uv",l,Sc),n.getVertexAttribute("uv",c,wc),h.uv=new gt().addScaledVector(Ac,d.x).addScaledVector(Sc,d.y).addScaledVector(wc,d.z)),r&&(n.getVertexAttribute("uv1",a,Ac),n.getVertexAttribute("uv1",l,Sc),n.getVertexAttribute("uv1",c,wc),h.uv1=new gt().addScaledVector(Ac,d.x).addScaledVector(Sc,d.y).addScaledVector(wc,d.z)),o&&(n.getVertexAttribute("normal",a,Om),n.getVertexAttribute("normal",l,Vm),n.getVertexAttribute("normal",c,zm),h.normal=new z().addScaledVector(Om,d.x).addScaledVector(Vm,d.y).addScaledVector(zm,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new z,materialIndex:0};Oa.getNormal(xc,bc,Mc,u.normal),h.face=u,h.barycoord=d}return h}var Ga=class extends zi{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ye,h=Ye,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ha=class extends Bi{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Po=new Te,Gm=new Te,Rc=[],Hm=new os,Yy=new Te,wa=new Re,Ta=new Cs,ko=class extends Re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ha(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Yy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new os),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Po),Hm.copy(t.boundingBox).applyMatrix4(Po),this.boundingBox.union(Hm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Po),Ta.copy(t.boundingSphere).applyMatrix4(Po),this.boundingSphere.union(Ta)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(i),t.ray.intersectsSphere(Ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Po),Gm.multiplyMatrices(i,Po),wa.matrixWorld=Gm,wa.raycast(t,Rc);for(let o=0,a=Rc.length;o<a;o++){let l=Rc[o];l.instanceId=r,l.object=this,e.push(l)}Rc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ga(new Float32Array(s*this.count),s,this.count,Ih,an));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Or=new Cs,Jy=new gt(.5,.5),Ic=new z,Zs=class{constructor(t=new On,e=new On,i=new On,s=new On,r=new On,o=new On){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=yn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],g=r[9],m=r[10],_=r[11],y=r[12],A=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,_-p,w-y).normalize(),s[1].setComponents(c+o,f+h,_+p,w+y).normalize(),s[2].setComponents(c+a,f+d,_+g,w+A).normalize(),s[3].setComponents(c-a,f-d,_-g,w-A).normalize(),i)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,f-u,_-m,w-M).normalize();else if(s[4].setComponents(c-l,f-u,_-m,w-M).normalize(),e===yn)s[5].setComponents(c+l,f+u,_+m,w+M).normalize();else if(e===Uo)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(t){Or.center.set(0,0,0);let e=Jy.distanceTo(t.center);return Or.radius=.7071067811865476+e,Or.applyMatrix4(t.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ic.x=s.normal.x>0?t.max.x:t.min.x,Ic.y=s.normal.y>0?t.max.y:t.min.y,Ic.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ic)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wm=new Te,eh=class n{constructor(){this.coordinateSystem=yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Zs),i[s].setFromProjectionMatrix(Wm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var zr=class extends Rs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qm=new Te,Uf=new ka,Pc=new Cs,Bc=new z,Go=class extends bi{constructor(t=new vi,e=new zr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pc.copy(i.boundingSphere),Pc.applyMatrix4(s),Pc.radius+=r,t.ray.intersectsSphere(Pc)===!1)return;qm.copy(s).invert(),Uf.copy(t.ray).applyMatrix4(qm);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,g=f;p<g;p++){let m=c.getX(p);Bc.fromBufferAttribute(d,m),Xm(Bc,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,g=f;p<g;p++)Bc.fromBufferAttribute(d,p),Xm(Bc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xm(n,t,e,i,s,r,o){let a=Uf.distanceSqToPoint(n);if(a<e){let l=new z;Uf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Wa=class extends zi{constructor(t=[],e=Ls,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qa=class extends zi{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ps=class extends zi{constructor(t,e,i=Vn,s,r,o,a=Ye,l=Ye,c,h=ns,d=1){if(h!==ns&&h!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xa=class extends Ps{constructor(t,e=Vn,i=Ls,s,r,o=Ye,a=Ye,l,c=ns){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ya=class extends zi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ks=class n extends vi{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(d,2));function p(g,m,_,y,A,M,w,S,v,b,I){let C=M/v,R=w/b,L=M/2,B=w/2,U=S/2,k=v+1,N=b+1,F=0,X=0,G=new z;for(let tt=0;tt<N;tt++){let lt=tt*R-B;for(let St=0;St<k;St++){let Ht=St*C-L;G[g]=Ht*y,G[m]=lt*A,G[_]=U,c.push(G.x,G.y,G.z),G[g]=0,G[m]=0,G[_]=S>0?1:-1,h.push(G.x,G.y,G.z),d.push(St/v),d.push(1-tt/b),F+=1}}for(let tt=0;tt<b;tt++)for(let lt=0;lt<v;lt++){let St=u+lt+k*tt,Ht=u+lt+k*(tt+1),Z=u+(lt+1)+k*(tt+1),ft=u+(lt+1)+k*tt;l.push(St,Ht,ft),l.push(Ht,Z,ft),X+=6}a.addGroup(f,X,I),f+=X,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var xn=class n extends vi{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,g=[],m=i/2,_=0;y(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Oe(d,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(f,2));function y(){let M=new z,w=new z,S=0,v=(e-t)/i;for(let b=0;b<=r;b++){let I=[],C=b/r,R=C*(e-t)+t;for(let L=0;L<=s;L++){let B=L/s,U=B*l+a,k=Math.sin(U),N=Math.cos(U);w.x=R*k,w.y=-C*i+m,w.z=R*N,d.push(w.x,w.y,w.z),M.set(k,v,N).normalize(),u.push(M.x,M.y,M.z),f.push(B,1-C),I.push(p++)}g.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let C=g[I][b],R=g[I+1][b],L=g[I+1][b+1],B=g[I][b+1];(t>0||I!==0)&&(h.push(C,R,B),S+=3),(e>0||I!==r-1)&&(h.push(R,L,B),S+=3)}c.addGroup(_,S,0),_+=S}function A(M){let w=p,S=new gt,v=new z,b=0,I=M===!0?t:e,C=M===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),p++;let R=p;for(let L=0;L<=s;L++){let U=L/s*l+a,k=Math.cos(U),N=Math.sin(U);v.x=I*N,v.y=m*C,v.z=I*k,d.push(v.x,v.y,v.z),u.push(0,C,0),S.x=k*.5+.5,S.y=N*.5*C+.5,f.push(S.x,S.y),p++}for(let L=0;L<s;L++){let B=w+L,U=R+L;M===!0?h.push(U,U+1,B):h.push(U+1,U,B),b+=3}c.addGroup(_,b,M===!0?1:2),_+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ja=class n extends xn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ih=class n extends vi{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(r.slice(),3)),this.setAttribute("uv",new Oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let A=new z,M=new z,w=new z;for(let S=0;S<e.length;S+=3)f(e[S+0],A),f(e[S+1],M),f(e[S+2],w),l(A,M,w,y)}function l(y,A,M,w){let S=w+1,v=[];for(let b=0;b<=S;b++){v[b]=[];let I=y.clone().lerp(M,b/S),C=A.clone().lerp(M,b/S),R=S-b;for(let L=0;L<=R;L++)L===0&&b===S?v[b][L]=I:v[b][L]=I.clone().lerp(C,L/R)}for(let b=0;b<S;b++)for(let I=0;I<2*(S-b)-1;I++){let C=Math.floor(I/2);I%2===0?(u(v[b][C+1]),u(v[b+1][C]),u(v[b][C])):(u(v[b][C+1]),u(v[b+1][C+1]),u(v[b+1][C]))}}function c(y){let A=new z;for(let M=0;M<r.length;M+=3)A.x=r[M+0],A.y=r[M+1],A.z=r[M+2],A.normalize().multiplyScalar(y),r[M+0]=A.x,r[M+1]=A.y,r[M+2]=A.z}function h(){let y=new z;for(let A=0;A<r.length;A+=3){y.x=r[A+0],y.y=r[A+1],y.z=r[A+2];let M=m(y)/2/Math.PI+.5,w=_(y)/Math.PI+.5;o.push(M,1-w)}p(),d()}function d(){for(let y=0;y<o.length;y+=6){let A=o[y+0],M=o[y+2],w=o[y+4],S=Math.max(A,M,w),v=Math.min(A,M,w);S>.9&&v<.1&&(A<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,A){let M=y*3;A.x=t[M+0],A.y=t[M+1],A.z=t[M+2]}function p(){let y=new z,A=new z,M=new z,w=new z,S=new gt,v=new gt,b=new gt;for(let I=0,C=0;I<r.length;I+=9,C+=6){y.set(r[I+0],r[I+1],r[I+2]),A.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),S.set(o[C+0],o[C+1]),v.set(o[C+2],o[C+3]),b.set(o[C+4],o[C+5]),w.copy(y).add(A).add(M).divideScalar(3);let R=m(w);g(S,C+0,y,R),g(v,C+2,A,R),g(b,C+4,M,R)}}function g(y,A,M,w){w<0&&y.x===1&&(o[A]=y.x-1),M.x===0&&M.z===0&&(o[A]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function _(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new z,s=[],r=[],o=[],a=new z,l=new Te;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(_e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(_e(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ho=class extends rn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nh=class extends Ho{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yd(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Ym=new z,Jm=new z,Rf=new yd,If=new yd,Pf=new yd,sh=class extends rn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Jm.subVectors(s[0],s[1]).add(s[0]),c=Jm);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ym.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ym),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Rf.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,g,m),If.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,g,m),Pf.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(Rf.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),If.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Pf.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Rf.calc(l),If.calc(l),Pf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $m(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function $y(n,t){let e=1-n;return e*e*t}function Zy(n,t){return 2*(1-n)*n*t}function Ky(n,t){return n*n*t}function Ca(n,t,e,i){return $y(n,t)+Zy(n,e)+Ky(n,i)}function jy(n,t){let e=1-n;return e*e*e*t}function Qy(n,t){let e=1-n;return 3*e*e*n*t}function t0(n,t){return 3*(1-n)*n*n*t}function e0(n,t){return n*n*n*t}function Ra(n,t,e,i,s){return jy(n,t)+Qy(n,e)+t0(n,i)+e0(n,s)}var $a=class extends rn{constructor(t=new gt,e=new gt,i=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new gt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ra(t,s.x,r.x,o.x,a.x),Ra(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rh=class extends rn{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ra(t,s.x,r.x,o.x,a.x),Ra(t,s.y,r.y,o.y,a.y),Ra(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Za=class extends rn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oh=class extends rn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ka=class extends rn{constructor(t=new gt,e=new gt,i=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new gt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ca(t,s.x,r.x,o.x),Ca(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ah=class extends rn{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ca(t,s.x,r.x,o.x),Ca(t,s.y,r.y,o.y),Ca(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set($m(a,l.x,c.x,h.x,d.x),$m(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Of=Object.freeze({__proto__:null,ArcCurve:nh,CatmullRomCurve3:sh,CubicBezierCurve:$a,CubicBezierCurve3:rh,EllipseCurve:Ho,LineCurve:Za,LineCurve3:oh,QuadraticBezierCurve:Ka,QuadraticBezierCurve3:ah,SplineCurve:ja}),lh=class extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Of[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Of[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},kr=class extends lh{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Za(this.currentPoint.clone(),new gt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ka(this.currentPoint.clone(),new gt(t,e),new gt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new $a(this.currentPoint.clone(),new gt(t,e),new gt(i,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ja(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Ho(t,e,i,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gr=class extends kr{constructor(t){super(t),this.uuid=$o(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new kr().fromJSON(s))}return this}};function i0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=W_(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=a0(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,d=l;for(let u=e;u<s;u+=e){let f=n[u],p=n[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Qa(r,o,e,a,l,c,0),o}function W_(n,t,e,i,s){let r;if(s===v0(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Zm(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Zm(o/i|0,n[o],n[o+1],r);return r&&Wo(r,r.next)&&(el(r),r=r.next),r}function Hr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Wo(e,e.next)||Xe(e.prev,e,e.next)===0)){if(el(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Qa(n,t,e,i,s,r,o){if(!n)return;!o&&r&&f0(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?s0(n,i,s,r):n0(n)){t.push(l.i,n.i,c.i),el(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=r0(Hr(n),t),Qa(n,t,e,i,s,r,2)):o===2&&o0(n,t,e,i,s,r):Qa(Hr(n),t,e,i,s,r,1);break}}}function n0(n){let t=n.prev,e=n,i=n.next;if(Xe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Ea(s,a,r,l,o,c,p.x,p.y)&&Xe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function s0(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Xe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),g=Math.max(a,l,c),m=Math.max(h,d,u),_=Vf(f,p,t,e,i),y=Vf(g,m,t,e,i),A=n.prevZ,M=n.nextZ;for(;A&&A.z>=_&&M&&M.z<=y;){if(A.x>=f&&A.x<=g&&A.y>=p&&A.y<=m&&A!==s&&A!==o&&Ea(a,h,l,d,c,u,A.x,A.y)&&Xe(A.prev,A,A.next)>=0||(A=A.prevZ,M.x>=f&&M.x<=g&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Ea(a,h,l,d,c,u,M.x,M.y)&&Xe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;A&&A.z>=_;){if(A.x>=f&&A.x<=g&&A.y>=p&&A.y<=m&&A!==s&&A!==o&&Ea(a,h,l,d,c,u,A.x,A.y)&&Xe(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=g&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Ea(a,h,l,d,c,u,M.x,M.y)&&Xe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function r0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Wo(i,s)&&X_(i,e,e.next,s)&&tl(i,s)&&tl(s,i)&&(t.push(i.i,e.i,s.i),el(e),el(e.next),e=n=s),e=e.next}while(e!==n);return Hr(e)}function o0(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&m0(o,a)){let l=Y_(o,a);o=Hr(o,o.next),l=Hr(l,l.next),Qa(o,t,e,i,s,r,0),Qa(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function a0(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=W_(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(p0(c))}s.sort(l0);for(let r=0;r<s.length;r++)e=c0(s[r],e);return e}function l0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function c0(n,t){let e=h0(n,t);if(!e)return t;let i=Y_(e,n);return Hr(i,i.next),Hr(e,e.next)}function h0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Wo(n,e))return e;do{if(Wo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&q_(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);tl(e,n)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&u0(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function u0(n,t){return Xe(n.prev,n,t.prev)<0&&Xe(t.next,n,n.next)<0}function f0(n,t,e,i){let s=n;do s.z===0&&(s.z=Vf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,d0(s)}function d0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Vf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function p0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function q_(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ea(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&q_(n,t,e,i,s,r,o,a)}function m0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!_0(n,t)&&(tl(n,t)&&tl(t,n)&&g0(n,t)&&(Xe(n.prev,n,t.prev)||Xe(n,t.prev,t))||Wo(n,t)&&Xe(n.prev,n,n.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Wo(n,t){return n.x===t.x&&n.y===t.y}function X_(n,t,e,i){let s=Dc(Xe(n,t,e)),r=Dc(Xe(n,t,i)),o=Dc(Xe(e,i,n)),a=Dc(Xe(e,i,t));return!!(s!==r&&o!==a||s===0&&Lc(n,e,t)||r===0&&Lc(n,i,t)||o===0&&Lc(e,n,i)||a===0&&Lc(e,t,i))}function Lc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Dc(n){return n>0?1:n<0?-1:0}function _0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&X_(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function tl(n,t){return Xe(n.prev,n,n.next)<0?Xe(n,t,n.next)>=0&&Xe(n,n.prev,t)>=0:Xe(n,t,n.prev)<0||Xe(n,n.next,t)<0}function g0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Y_(n,t){let e=zf(n.i,n.x,n.y),i=zf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Zm(n,t,e,i){let s=zf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function el(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function v0(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var kf=class{static triangulate(t,e,i=2){return i0(t,e,i)}},Vr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Km(t),jm(i,t);let o=t.length;e.forEach(Km);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,jm(i,e[l]);let a=kf.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Km(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function jm(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var il=class n extends vi{constructor(t=new Gr([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Oe(s,3)),this.setAttribute("uv",new Oe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:y0,A,M=!1,w,S,v,b;if(_){A=_.getSpacedPoints(h),M=!0,u=!1;let nt=_.isCatmullRomCurve3?_.closed:!1;w=_.computeFrenetFrames(h,nt),S=new z,v=new z,b=new z}u||(m=0,f=0,p=0,g=0);let I=a.extractPoints(c),C=I.shape,R=I.holes;!Vr.isClockWise(C)&&(C=C.reverse());for(let nt=0,mt=R.length;nt<mt;nt++){let ut=R[nt];Vr.isClockWise(ut)&&(R[nt]=ut.reverse())}function B(nt){let ut=10000000000000001e-36,Pt=nt[0];for(let Mt=1;Mt<=nt.length;Mt++){let re=Mt%nt.length,Ot=nt[re],de=Ot.x-Pt.x,ge=Ot.y-Pt.y,Se=de*de+ge*ge,V=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Pt.x),Math.abs(Pt.y)),ei=ut*V*V;if(Se<=ei){nt.splice(re,1),Mt--;continue}Pt=Ot}}B(C),R.forEach(B);let U=R.length,k=C;for(let nt=0;nt<U;nt++){let mt=R[nt];C=C.concat(mt)}function N(nt,mt,ut){return mt||Jt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(mt,ut)}let F=C.length;function X(nt,mt,ut){let Pt,Mt,re,Ot=nt.x-mt.x,de=nt.y-mt.y,ge=ut.x-nt.x,Se=ut.y-nt.y,V=Ot*Ot+de*de,ei=Ot*Se-de*ge;if(Math.abs(ei)>Number.EPSILON){let pe=Math.sqrt(V),Le=Math.sqrt(ge*ge+Se*Se),dt=mt.x-de/pe,Je=mt.y+Ot/pe,Xt=ut.x-Se/Le,jt=ut.y+ge/Le,P=((Xt-dt)*Se-(jt-Je)*ge)/(Ot*Se-de*ge);Pt=dt+Ot*P-nt.x,Mt=Je+de*P-nt.y;let T=Pt*Pt+Mt*Mt;if(T<=2)return new gt(Pt,Mt);re=Math.sqrt(T/2)}else{let pe=!1;Ot>Number.EPSILON?ge>Number.EPSILON&&(pe=!0):Ot<-Number.EPSILON?ge<-Number.EPSILON&&(pe=!0):Math.sign(de)===Math.sign(Se)&&(pe=!0),pe?(Pt=-de,Mt=Ot,re=Math.sqrt(V)):(Pt=Ot,Mt=de,re=Math.sqrt(V/2))}return new gt(Pt/re,Mt/re)}let G=[];for(let nt=0,mt=k.length,ut=mt-1,Pt=nt+1;nt<mt;nt++,ut++,Pt++)ut===mt&&(ut=0),Pt===mt&&(Pt=0),G[nt]=X(k[nt],k[ut],k[Pt]);let tt=[],lt,St=G.concat();for(let nt=0,mt=U;nt<mt;nt++){let ut=R[nt];lt=[];for(let Pt=0,Mt=ut.length,re=Mt-1,Ot=Pt+1;Pt<Mt;Pt++,re++,Ot++)re===Mt&&(re=0),Ot===Mt&&(Ot=0),lt[Pt]=X(ut[Pt],ut[re],ut[Ot]);tt.push(lt),St=St.concat(lt)}let Ht;if(m===0)Ht=Vr.triangulateShape(k,R);else{let nt=[],mt=[];for(let ut=0;ut<m;ut++){let Pt=ut/m,Mt=f*Math.cos(Pt*Math.PI/2),re=p*Math.sin(Pt*Math.PI/2)+g;for(let Ot=0,de=k.length;Ot<de;Ot++){let ge=N(k[Ot],G[Ot],re);zt(ge.x,ge.y,-Mt),Pt===0&&nt.push(ge)}for(let Ot=0,de=U;Ot<de;Ot++){let ge=R[Ot];lt=tt[Ot];let Se=[];for(let V=0,ei=ge.length;V<ei;V++){let pe=N(ge[V],lt[V],re);zt(pe.x,pe.y,-Mt),Pt===0&&Se.push(pe)}Pt===0&&mt.push(Se)}}Ht=Vr.triangulateShape(nt,mt)}let Z=Ht.length,ft=p+g;for(let nt=0;nt<F;nt++){let mt=u?N(C[nt],St[nt],ft):C[nt];M?(v.copy(w.normals[0]).multiplyScalar(mt.x),S.copy(w.binormals[0]).multiplyScalar(mt.y),b.copy(A[0]).add(v).add(S),zt(b.x,b.y,b.z)):zt(mt.x,mt.y,0)}for(let nt=1;nt<=h;nt++)for(let mt=0;mt<F;mt++){let ut=u?N(C[mt],St[mt],ft):C[mt];M?(v.copy(w.normals[nt]).multiplyScalar(ut.x),S.copy(w.binormals[nt]).multiplyScalar(ut.y),b.copy(A[nt]).add(v).add(S),zt(b.x,b.y,b.z)):zt(ut.x,ut.y,d/h*nt)}for(let nt=m-1;nt>=0;nt--){let mt=nt/m,ut=f*Math.cos(mt*Math.PI/2),Pt=p*Math.sin(mt*Math.PI/2)+g;for(let Mt=0,re=k.length;Mt<re;Mt++){let Ot=N(k[Mt],G[Mt],Pt);zt(Ot.x,Ot.y,d+ut)}for(let Mt=0,re=R.length;Mt<re;Mt++){let Ot=R[Mt];lt=tt[Mt];for(let de=0,ge=Ot.length;de<ge;de++){let Se=N(Ot[de],lt[de],Pt);M?zt(Se.x,Se.y+A[h-1].y,A[h-1].x+ut):zt(Se.x,Se.y,d+ut)}}}It(),Vt();function It(){let nt=s.length/3;if(u){let mt=0,ut=F*mt;for(let Pt=0;Pt<Z;Pt++){let Mt=Ht[Pt];Be(Mt[2]+ut,Mt[1]+ut,Mt[0]+ut)}mt=h+m*2,ut=F*mt;for(let Pt=0;Pt<Z;Pt++){let Mt=Ht[Pt];Be(Mt[0]+ut,Mt[1]+ut,Mt[2]+ut)}}else{for(let mt=0;mt<Z;mt++){let ut=Ht[mt];Be(ut[2],ut[1],ut[0])}for(let mt=0;mt<Z;mt++){let ut=Ht[mt];Be(ut[0]+F*h,ut[1]+F*h,ut[2]+F*h)}}i.addGroup(nt,s.length/3-nt,0)}function Vt(){let nt=s.length/3,mt=0;bt(k,mt),mt+=k.length;for(let ut=0,Pt=R.length;ut<Pt;ut++){let Mt=R[ut];bt(Mt,mt),mt+=Mt.length}i.addGroup(nt,s.length/3-nt,1)}function bt(nt,mt){let ut=nt.length;for(;--ut>=0;){let Pt=ut,Mt=ut-1;Mt<0&&(Mt=nt.length-1);for(let re=0,Ot=h+m*2;re<Ot;re++){let de=F*re,ge=F*(re+1),Se=mt+Pt+de,V=mt+Mt+de,ei=mt+Mt+ge,pe=mt+Pt+ge;Ft(Se,V,ei,pe)}}}function zt(nt,mt,ut){l.push(nt),l.push(mt),l.push(ut)}function Be(nt,mt,ut){fe(nt),fe(mt),fe(ut);let Pt=s.length/3,Mt=y.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);Me(Mt[0]),Me(Mt[1]),Me(Mt[2])}function Ft(nt,mt,ut,Pt){fe(nt),fe(mt),fe(Pt),fe(mt),fe(ut),fe(Pt);let Mt=s.length/3,re=y.generateSideWallUV(i,s,Mt-6,Mt-3,Mt-2,Mt-1);Me(re[0]),Me(re[1]),Me(re[3]),Me(re[1]),Me(re[2]),Me(re[3])}function fe(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function Me(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return x0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Of[s.type]().fromJSON(s)),new n(i,t.options)}},y0={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new gt(r,o),new gt(a,l),new gt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],g=t[r*3],m=t[r*3+1],_=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new gt(o,1-l),new gt(c,1-d),new gt(u,1-p),new gt(g,1-_)]:[new gt(a,1-l),new gt(h,1-d),new gt(f,1-p),new gt(m,1-_)]}};function x0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Wr=class n extends ih{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Bs=class n extends vi{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],g=[],m=[];for(let _=0;_<h;_++){let y=_*u-o;for(let A=0;A<c;A++){let M=A*d-r;p.push(M,-y,0),g.push(0,0,1),m.push(A/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<a;y++){let A=y+c*_,M=y+c*(_+1),w=y+1+c*(_+1),S=y+1+c*_;f.push(A,M,S),f.push(M,w,S)}this.setIndex(f),this.setAttribute("position",new Oe(p,3)),this.setAttribute("normal",new Oe(g,3)),this.setAttribute("uv",new Oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var nl=class n extends vi{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new z,u=new z,f=[],p=[],g=[],m=[];for(let _=0;_<=i;_++){let y=[],A=_/i,M=o+A*a,w=t*Math.cos(M),S=Math.sqrt(t*t-w*w),v=0;_===0&&o===0?v=.5/e:_===i&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let I=b/e,C=s+I*r;d.x=-S*Math.cos(C),d.y=w,d.z=S*Math.sin(C),p.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),m.push(I+v,1-A),y.push(c++)}h.push(y)}for(let _=0;_<i;_++)for(let y=0;y<e;y++){let A=h[_][y+1],M=h[_][y],w=h[_+1][y],S=h[_+1][y+1];(_!==0||o>0)&&f.push(A,M,S),(_!==i-1||l<Math.PI)&&f.push(M,w,S)}this.setIndex(f),this.setAttribute("position",new Oe(p,3)),this.setAttribute("normal",new Oe(g,3)),this.setAttribute("uv",new Oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var sl=class n extends vi{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new z,f=new z,p=new z;for(let g=0;g<=i;g++){let m=o+g/i*a;for(let _=0;_<=s;_++){let y=_/s*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(_/s),d.push(g/i)}}for(let g=1;g<=i;g++)for(let m=1;m<=s;m++){let _=(s+1)*g+m-1,y=(s+1)*(g-1)+m-1,A=(s+1)*(g-1)+m,M=(s+1)*g+m;l.push(_,y,M),l.push(y,A,M)}this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Zr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Qm(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Qm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Li(n){let t={};for(let e=0;e<n.length;e++){let i=Zr(n[e]);for(let s in i)t[s]=i[s]}return t}function Qm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function b0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function xd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var J_={clone:Zr,merge:Li},M0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M0,this.fragmentShader=A0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zr(t.uniforms),this.uniformsGroups=b0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new qt().setHex(s.value);break;case"v2":this.uniforms[i].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Te().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ch=class extends bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var js=class extends Rs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hu,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Es,this.combine=wh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},hh=class extends Rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=I_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uh=class extends Rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Bo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Nc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Qs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fh=class extends Qs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Df,endingEnd:Df}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nf:r=t,a=2*e-i;break;case Ff:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nf:o=t,l=2*i-e;break;case Ff:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),g=p*p,m=g*p,_=-u*m+2*u*g-u*p,y=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*p+1,A=(-1-f)*m+(1.5+f)*g+.5*p,M=f*m-f*g;for(let w=0;w!==a;++w)r[w]=_*o[h+w]+y*o[c+w]+A*o[l+w]+M*o[d+w];return r}},dh=class extends Qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},ph=class extends Qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mh=class extends Qs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(s-e),g=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*g+o[l+m]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let g=o[c+p],m=o[l+p],_=f*u+p*2,y=d[_],A=d[_+1],M=t*u+p*2,w=h[M],S=h[M+1],v=w0(i,e,y,w,s);r[p]=$_(v,g,A,S,m)}return r}};function $_(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function S0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function w0(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=$_(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=S0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var on=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bo(e,this.TimeBufferType),this.values=Bo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Bo(t.times,Array),values:Bo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Nc(t.settings)&&(i.settings={inTangents:Bo(t.settings.inTangents,Array),outTangents:Bo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ph(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new mh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ia:e=this.InterpolantFactoryMethodDiscrete;break;case Zc:e=this.InterpolantFactoryMethodLinear;break;case Vc:e=this.InterpolantFactoryMethodSmooth;break;case Lf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return Zc;case this.InterpolantFactoryMethodSmooth:return Vc;case this.InterpolantFactoryMethodBezier:return Lf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Nc(this.settings)&&(t_(this.settings.inTangents,t),t_(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Nc(this.settings)&&(e_(this.settings.inTangents,t),e_(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Jt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&wy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let g=e[d+p];if(g!==e[u+p]||g!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Nc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function t_(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function e_(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=Zc;var tr=class extends on{constructor(t,e,i){super(t,e,i)}};tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Ia;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var _h=class extends on{constructor(t,e,i,s){super(t,e,i,s)}};_h.prototype.ValueTypeName="color";var gh=class extends on{constructor(t,e,i,s){super(t,e,i,s)}};gh.prototype.ValueTypeName="number";var vh=class extends Qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)rs.slerpFlat(r,0,o,c-a,o,c,l);return r}},rl=class extends on{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new vh(this.times,this.values,this.getValueSize(),t)}};rl.prototype.ValueTypeName="quaternion";rl.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends on{constructor(t,e,i){super(t,e,i)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Ia;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var yh=class extends on{constructor(t,e,i,s){super(t,e,i,s)}};yh.prototype.ValueTypeName="vector";var xh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Z_=new xh,bh=class{constructor(t){this.manager=t!==void 0?t:Z_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ol=class extends bi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},al=class extends ol{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Bf=new Te,i_=new z,n_=new z,Mh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Xi,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;i_.setFromMatrixPosition(t.matrixWorld),e.position.copy(i_),n_.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(n_),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Bf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Bf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Uo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Bf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fc=new z,Uc=new rs,ts=new z,ll=class extends bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fc,Uc,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fc,Uc,ts.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Fc,Uc,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fc,Uc,ts.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$s=new z,s_=new gt,r_=new gt,Oi=class extends ll{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Kc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(of*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kc*2*Math.atan(Math.tan(of*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($s.x,$s.y).multiplyScalar(-t/$s.z),$s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($s.x,$s.y).multiplyScalar(-t/$s.z)}getViewSize(t,e){return this.getViewBounds(t,s_,r_),e.subVectors(r_,s_)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(of*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var cl=class extends ll{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gf=class extends Mh{constructor(){super(new cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hl=class extends ol{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bi.DEFAULT_UP),this.updateMatrix(),this.target=new bi,this.shadow=new Gf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Lo=-90,Do=1,qo=class extends bi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oi(Lo,Do,t,e);s.layers=this.layers,this.add(s);let r=new Oi(Lo,Do,t,e);r.layers=this.layers,this.add(r);let o=new Oi(Lo,Do,t,e);o.layers=this.layers,this.add(o);let a=new Oi(Lo,Do,t,e);a.layers=this.layers,this.add(a);let l=new Oi(Lo,Do,t,e);l.layers=this.layers,this.add(l);let c=new Oi(Lo,Do,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=g,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ah=class extends Oi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bd="\\[\\]\\.:\\/",T0=new RegExp("["+bd+"]","g"),Md="[^"+bd+"]",E0="[^"+bd.replace("\\.","")+"]",C0=/((?:WC+[\/:])*)/.source.replace("WC",Md),R0=/(WCOD+)?/.source.replace("WCOD",E0),I0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Md),P0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Md),B0=new RegExp("^"+C0+R0+I0+P0+"$"),L0=["material","materials","bones","map"],Oc=["__proto__","constructor","prototype"],Hf=class{constructor(t,e,i){let s=i||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(T0,"")}static parseTrackName(t){let e=B0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);L0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Oc.includes(i)||Oc.includes(e.objectIndex)||Oc.includes(s)||Oc.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Hf;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var OS=new Float32Array(1);var Cd=class Cd{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Cd.prototype.isMatrix2=!0;var Wf=Cd;function Ad(n,t,e,i){let s=D0(i);switch(e){case hd:return n*t;case Ih:return n*t/s.components*s.byteLength;case Ph:return n*t/s.components*s.byteLength;case sr:return n*t*2/s.components*s.byteLength;case Bh:return n*t*2/s.components*s.byteLength;case ud:return n*t*3/s.components*s.byteLength;case kn:return n*t*4/s.components*s.byteLength;case Lh:return n*t*4/s.components*s.byteLength;case dl:case pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ml:case _l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nh:case Uh:return Math.max(n,16)*Math.max(t,8)/4;case Dh:case Fh:return Math.max(n,8)*Math.max(t,8)/2;case Oh:case Vh:case kh:case Gh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zh:case gl:case Hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Xh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Yh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Jh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case $h:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Zh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Kh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case jh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Qh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case tu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case eu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case iu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case nu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case su:case ru:case ou:return Math.ceil(n/4)*Math.ceil(t/4)*16;case au:case lu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case vl:case cu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function D0(n){switch(n){case Xi:case od:return{byteLength:1,components:1};case Jo:case ad:case zn:return{byteLength:2,components:1};case Ch:case Rh:return{byteLength:2,components:4};case Vn:case Eh:case an:return{byteLength:4,components:1};case ld:case cd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vg(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function F0(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let g=u[f],m=u[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let m=u[p];n.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var U0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O0=`#ifdef USE_ALPHAHASH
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
#endif`,V0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H0=`#ifdef USE_AOMAP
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
#endif`,W0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q0=`#ifdef USE_BATCHING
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
#endif`,X0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z0=`#ifdef USE_IRIDESCENCE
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
#endif`,K0=`#ifdef USE_BUMPMAP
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ox=`#define PI 3.141592653589793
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
} // validated`,ax=`vec3 transformedNormal = objectNormal;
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
#endif`,lx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",dx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ax=`#ifdef USE_GRADIENTMAP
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
}`,Sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ex=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cx=`#ifdef USE_ANISOTROPY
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
#endif`,Rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Px=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lx=`PhysicalMaterial material;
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
#endif`,Dx=`uniform sampler2D dfgLUT;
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
}`,Nx=`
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
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ox=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xx=`#if defined( USE_POINTS_UV )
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
#endif`,Yx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jx=`#ifdef USE_MORPHTARGETS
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
#endif`,Qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ib=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rb=`#ifdef USE_NORMALMAP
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
#endif`,ob=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ab=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ub=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,db=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_b=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bb=`float getShadowMask() {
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
}`,Mb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ab=`#ifdef USE_SKINNING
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
#endif`,Sb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wb=`#ifdef USE_SKINNING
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
#endif`,Tb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ib=`#ifdef USE_TRANSMISSION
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
#endif`,Pb=`#ifdef USE_TRANSMISSION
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
#endif`,Bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ub=`uniform sampler2D t2D;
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
}`,Ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vb=`uniform float backgroundBlurriness;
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
}`,zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gb=`#include <common>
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
}`,Hb=`#if DEPTH_PACKING == 3200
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
}`,Wb=`#define DISTANCE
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
}`,qb=`#define DISTANCE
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
}`,Xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jb=`uniform float scale;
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
}`,$b=`uniform vec3 diffuse;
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
}`,Zb=`#include <common>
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
}`,Kb=`uniform vec3 diffuse;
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
}`,jb=`#define LAMBERT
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
}`,Qb=`#define LAMBERT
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
}`,tM=`#define MATCAP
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
}`,eM=`#define MATCAP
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
}`,iM=`#define NORMAL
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
}`,nM=`#define NORMAL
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
}`,sM=`#define PHONG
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
}`,rM=`#define PHONG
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
}`,oM=`#define STANDARD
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
}`,aM=`#define STANDARD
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
}`,lM=`#define TOON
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
}`,cM=`#define TOON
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
}`,hM=`uniform float size;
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
}`,uM=`uniform vec3 diffuse;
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
}`,fM=`#include <common>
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
}`,dM=`uniform vec3 color;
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
}`,pM=`uniform float rotation;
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
}`,mM=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:U0,alphahash_pars_fragment:O0,alphamap_fragment:V0,alphamap_pars_fragment:z0,alphatest_fragment:k0,alphatest_pars_fragment:G0,aomap_fragment:H0,aomap_pars_fragment:W0,batching_pars_vertex:q0,batching_vertex:X0,begin_vertex:Y0,beginnormal_vertex:J0,bsdfs:$0,iridescence_fragment:Z0,bumpmap_pars_fragment:K0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:Q0,clipping_planes_pars_vertex:tx,clipping_planes_vertex:ex,color_fragment:ix,color_pars_fragment:nx,color_pars_vertex:sx,color_vertex:rx,common:ox,defaultnormal_vertex:ax,displacementmap_pars_vertex:lx,displacementmap_vertex:cx,emissivemap_fragment:hx,emissivemap_pars_fragment:ux,colorspace_fragment:fx,colorspace_pars_fragment:dx,envmap_fragment:px,envmap_common_pars_fragment:mx,envmap_pars_fragment:_x,envmap_pars_vertex:gx,envmap_physical_pars_fragment:Cx,envmap_vertex:vx,fog_vertex:yx,fog_pars_vertex:xx,fog_fragment:bx,fog_pars_fragment:Mx,gradientmap_pars_fragment:Ax,lightmap_pars_fragment:Sx,lights_lambert_fragment:wx,lights_lambert_pars_fragment:Tx,lights_pars_begin:Ex,lights_toon_fragment:Rx,lights_toon_pars_fragment:Ix,lights_phong_fragment:Px,lights_phong_pars_fragment:Bx,lights_physical_fragment:Lx,lights_physical_pars_fragment:Dx,lights_fragment_begin:Nx,lights_fragment_maps:Fx,lights_fragment_end:Ux,lightprobes_pars_fragment:Ox,logdepthbuf_fragment:Vx,logdepthbuf_pars_fragment:zx,logdepthbuf_pars_vertex:kx,logdepthbuf_vertex:Gx,map_fragment:Hx,map_pars_fragment:Wx,map_particle_fragment:qx,map_particle_pars_fragment:Xx,metalnessmap_fragment:Yx,metalnessmap_pars_fragment:Jx,morphinstance_vertex:$x,morphcolor_vertex:Zx,morphnormal_vertex:Kx,morphtarget_pars_vertex:jx,morphtarget_vertex:Qx,normal_fragment_begin:tb,normal_fragment_maps:eb,normal_pars_fragment:ib,normal_pars_vertex:nb,normal_vertex:sb,normalmap_pars_fragment:rb,clearcoat_normal_fragment_begin:ob,clearcoat_normal_fragment_maps:ab,clearcoat_pars_fragment:lb,iridescence_pars_fragment:cb,opaque_fragment:hb,packing:ub,premultiplied_alpha_fragment:fb,project_vertex:db,dithering_fragment:pb,dithering_pars_fragment:mb,roughnessmap_fragment:_b,roughnessmap_pars_fragment:gb,shadowmap_pars_fragment:vb,shadowmap_pars_vertex:yb,shadowmap_vertex:xb,shadowmask_pars_fragment:bb,skinbase_vertex:Mb,skinning_pars_vertex:Ab,skinning_vertex:Sb,skinnormal_vertex:wb,specularmap_fragment:Tb,specularmap_pars_fragment:Eb,tonemapping_fragment:Cb,tonemapping_pars_fragment:Rb,transmission_fragment:Ib,transmission_pars_fragment:Pb,uv_pars_fragment:Bb,uv_pars_vertex:Lb,uv_vertex:Db,worldpos_vertex:Nb,background_vert:Fb,background_frag:Ub,backgroundCube_vert:Ob,backgroundCube_frag:Vb,cube_vert:zb,cube_frag:kb,depth_vert:Gb,depth_frag:Hb,distance_vert:Wb,distance_frag:qb,equirect_vert:Xb,equirect_frag:Yb,linedashed_vert:Jb,linedashed_frag:$b,meshbasic_vert:Zb,meshbasic_frag:Kb,meshlambert_vert:jb,meshlambert_frag:Qb,meshmatcap_vert:tM,meshmatcap_frag:eM,meshnormal_vert:iM,meshnormal_frag:nM,meshphong_vert:sM,meshphong_frag:rM,meshphysical_vert:oM,meshphysical_frag:aM,meshtoon_vert:lM,meshtoon_frag:cM,points_vert:hM,points_frag:uM,shadow_vert:fM,shadow_frag:dM,sprite_vert:pM,sprite_frag:mM},bl=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Wa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ks(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:Zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mi,blending:Xr});r.uniforms.tEquirect.value=e;let o=new Re(s,r),a=e.minFilter;return e.minFilter===Jr&&(e.minFilter=Vi),new qo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},pu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qo(1,10,null),this._boxMesh=new Re(new Ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ls||t.mapping===nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=j_(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=K_(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=j_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=K_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mu(n,t,e){return new bl(n,{minFilter:Jr,generateMipmaps:t,type:zn,colorSpace:Pa,depthBuffer:e})}function Ko(n,t,e){return new bn({name:n,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Mi,blending:Xr,depthTest:!1,depthWrite:!1})}function K_(n){return Ko(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function j_(n){return Ko(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _M=256,Q_=256,gM=512,Pd=class{constructor(t){this._cubeMapGenerator=new pu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(uu(6/r),16),_M),a=Math.min(2*o,Q_),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=mu(o,!1,!1),i.texture.minFilter=Vi);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=vM());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ls||t.mapping===nr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(uu(s),Q_),gM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function vM(){return Ko("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Et={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},hs={basic:{uniforms:Li([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Li([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Li([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Li([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Li([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new qt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Li([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Li([Et.points,Et.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Li([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Li([Et.common,Et.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Li([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Li([Et.sprite,Et.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:Li([Et.common,Et.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:Li([Et.lights,Et.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};hs.physical={uniforms:Li([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var fu={r:0,b:0,g:0},yM=new Te,yg=new ie;yg.set(-1,0,0,0,1,0,0,0,1);function xM(n,t,e,i,s,r){let o=new qt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function g(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let v=S.mapping;(v===Ls||v===nr||v===ul||v===fl)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=t.get(S)}return S}function m(w){let S=w.background,v=f.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(w,v));let b=w.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==b){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Pd(n)),v.renderTarget=p.fromTexture(S,b,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function _(w){let S=!1,v=g(w);v===null?A(o,a):v&&v.isColor&&(A(v,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(w,S){let v=g(S);v&&v.isCubeTexture?(c===void 0&&(c=new Re(new Ks(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Zr(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yM.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yg),c.material.toneMapped=xe.getTransfer(v.colorSpace)!==Ie,(h!==v||d!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Re(new Bs(2,2),new bn({name:"BackgroundMaterial",uniforms:Zr(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=xe.getTransfer(v.colorSpace)!==Ie,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function A(w,S){w.getRGB(fu,xd(n)),e.buffers.color.setClear(fu.r,fu.g,fu.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),a=S,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,A(o,a)},render:_,addToRenderList:y,dispose:M}}function bM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(R,L,B,U,k){let N=!1,F=d(R,U,B,L);r!==F&&(r=F,c(r.object)),N=f(R,U,B,k),N&&p(R,U,B,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,M(R,L,B,U),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function d(R,L,B,U){let k=U.wireframe===!0,N=i[L.id];N===void 0&&(N={},i[L.id]=N);let F=R.isInstancedMesh===!0?R.id:0,X=N[F];X===void 0&&(X={},N[F]=X);let G=X[B.id];G===void 0&&(G={},X[B.id]=G);let tt=G[k];return tt===void 0&&(tt=u(l()),G[k]=tt),tt}function u(R){let L=[],B=[],U=[];for(let k=0;k<e;k++)L[k]=0,B[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:U,object:R,attributes:{},index:null}}function f(R,L,B,U){let k=r.attributes,N=L.attributes,F=0,X=B.getAttributes();for(let G in X)if(X[G].location>=0){let lt=k[G],St=N[G];if(St===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(St=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(St=R.instanceColor)),lt===void 0||lt.attribute!==St||St&&lt.data!==St.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function p(R,L,B,U){let k={},N=L.attributes,F=0,X=B.getAttributes();for(let G in X)if(X[G].location>=0){let lt=N[G];lt===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(lt=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(lt=R.instanceColor));let St={};St.attribute=lt,lt&&lt.data&&(St.data=lt.data),k[G]=St,F++}r.attributes=k,r.attributesNum=F,r.index=U}function g(){let R=r.newAttributes;for(let L=0,B=R.length;L<B;L++)R[L]=0}function m(R){_(R,0)}function _(R,L){let B=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;B[R]=1,U[R]===0&&(n.enableVertexAttribArray(R),U[R]=1),k[R]!==L&&(n.vertexAttribDivisor(R,L),k[R]=L)}function y(){let R=r.newAttributes,L=r.enabledAttributes;for(let B=0,U=L.length;B<U;B++)L[B]!==R[B]&&(n.disableVertexAttribArray(B),L[B]=0)}function A(R,L,B,U,k,N,F){F===!0?n.vertexAttribIPointer(R,L,B,k,N):n.vertexAttribPointer(R,L,B,U,k,N)}function M(R,L,B,U){g();let k=U.attributes,N=B.getAttributes(),F=L.defaultAttributeValues;for(let X in N){let G=N[X];if(G.location>=0){let tt=k[X];if(tt===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(tt=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(tt=R.instanceColor)),tt!==void 0){let lt=tt.normalized,St=tt.itemSize,Ht=t.get(tt);if(Ht===void 0)continue;let Z=Ht.buffer,ft=Ht.type,It=Ht.bytesPerElement,Vt=ft===n.INT||ft===n.UNSIGNED_INT||tt.gpuType===Eh;if(tt.isInterleavedBufferAttribute){let bt=tt.data,zt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Be=tt.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Ft=0;Ft<G.locationSize;Ft++)_(G.location+Ft,bt.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Ft=0;Ft<G.locationSize;Ft++)m(G.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ft=0;Ft<G.locationSize;Ft++)A(G.location+Ft,St/G.locationSize,ft,lt,zt*It,(Be+St/G.locationSize*Ft)*It,Vt)}else{if(tt.isInstancedBufferAttribute){for(let bt=0;bt<G.locationSize;bt++)_(G.location+bt,tt.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let bt=0;bt<G.locationSize;bt++)m(G.location+bt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let bt=0;bt<G.locationSize;bt++)A(G.location+bt,St/G.locationSize,ft,lt,St*It,St/G.locationSize*bt*It,Vt)}}else if(F!==void 0){let lt=F[X];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(G.location,lt);break;case 3:n.vertexAttrib3fv(G.location,lt);break;case 4:n.vertexAttrib4fv(G.location,lt);break;default:n.vertexAttrib1fv(G.location,lt)}}}}y()}function w(){I();for(let R in i){let L=i[R];for(let B in L){let U=L[B];for(let k in U){let N=U[k];for(let F in N)h(N[F].object),delete N[F];delete U[k]}}delete i[R]}}function S(R){if(i[R.id]===void 0)return;let L=i[R.id];for(let B in L){let U=L[B];for(let k in U){let N=U[k];for(let F in N)h(N[F].object),delete N[F];delete U[k]}}delete i[R.id]}function v(R){for(let L in i){let B=i[L];for(let U in B){let k=B[U];if(k[R.id]===void 0)continue;let N=k[R.id];for(let F in N)h(N[F].object),delete N[F];delete k[R.id]}}}function b(R){for(let L in i){let B=i[L],U=R.isInstancedMesh===!0?R.id:0,k=B[U];if(k!==void 0){for(let N in k){let F=k[N];for(let X in F)h(F[X].object),delete F[X];delete k[N]}delete B[U],Object.keys(B).length===0&&delete i[L]}}}function I(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function MM(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function AM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==kn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Xi&&v!==an&&!b&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:M,maxSamples:w,samples:S}}function SM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new On,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,_=n.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,A=y*4,M=_.clippingState||null;l.value=M,M=h(p,u,A,f);for(let w=0;w!==A;++w)M[w]=e[w];_.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let _=f+g*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<_)&&(m=new Float32Array(_));for(let A=0,M=f;A!==g;++A,M+=4)o.copy(d[A]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}var tg=256,wM=3,TM=20,xg=256,bg=16,EM=3,CM=new z,RM=new qt,_u=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=CM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(RM));let m=new qo(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(tg,uu(t))}_fromTexture(t,e){t.mapping===Ls||t.mapping===nr?this._setSize(t.image.length===0?tg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=mu(t,!1,!1),i=Math.log2(t)-wM;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=mu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=IM(),this._integrationMaterial=PM());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/bg);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-EM)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(xg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=BM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function IM(){return Ko("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xg}u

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
	`)}function PM(){return Ko("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bg}},`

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
	`)}function BM(){return Ko("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${TM}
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
	`)}function LM(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ul||f===fl)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let g=new bl(p.height);return g.fromEquirectangularTexture(n,u),t.set(u,g),u.addEventListener("dispose",c),a(g.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===ul||f===fl,g=f===Ls||f===nr;if(p||g){let m=e.get(u),_=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return i===null&&(i=new _u(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||g&&y&&l(y)?(i===null&&(i=new _u(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===ul?u.mapping=Ls:f===fl&&(u.mapping=nr),u}function l(u){let f=0,p=6;for(let g=0;g<p;g++)u[g]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function DM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&is("WebGLRenderer: "+i+" extension not supported."),s}}}function NM(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let g=r.get(p);g&&(t.remove(g),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)t.update(g[m],n.ARRAY_BUFFER)}function d(p){let g=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let y=g!==null?g.count:m.count-1,A=m.count>=65535?za:Va,M=new A(Math.ceil(y/3)*6,1),w=M.array;if(g!==null){let v=g.array;_=g.version;for(let b=0,I=0;b<y;b+=3){let C=v[b+0],R=v[b+1],L=v[b+2];w[I++]=C,w[I++]=R,w[I++]=R,w[I++]=L,w[I++]=L,w[I++]=C}}else{_=m.version;for(let v=0,b=0;v<y;v+=3){let I=v+0,C=v+1,R=v+2;w[b++]=I,w[b++]=C,w[b++]=C,w[b++]=R,w[b++]=R,w[b++]=I}}M.version=_;let S=r.get(p);S&&t.remove(S),r.set(p,M)}function u(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let g=s[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function FM(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*o),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*o,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let g=0;for(let m=0;m<f;m++)g+=u[m];e.update(g,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function UM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function OM(n,t,e){let i=new WeakMap,s=new Ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let I=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),g===!0&&(A=3);let M=a.attributes.position.count*A,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*w*4*d),v=new Da(S,M,w,d);v.type=an,v.needsUpdate=!0;let b=A*4;for(let C=0;C<d;C++){let R=m[C],L=_[C],B=y[C],U=M*w*4*C;for(let k=0;k<R.count;k++){let N=k*b;f===!0&&(s.fromBufferAttribute(R,k),S[U+N+0]=s.x,S[U+N+1]=s.y,S[U+N+2]=s.z,S[U+N+3]=0),p===!0&&(s.fromBufferAttribute(L,k),S[U+N+4]=s.x,S[U+N+5]=s.y,S[U+N+6]=s.z,S[U+N+7]=0),g===!0&&(s.fromBufferAttribute(B,k),S[U+N+8]=s.x,S[U+N+9]=s.y,S[U+N+10]=s.z,S[U+N+11]=B.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new gt(M,w)},i.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function VM(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var zM={[Kf]:"LINEAR_TONE_MAPPING",[jf]:"REINHARD_TONE_MAPPING",[Qf]:"CINEON_TONE_MAPPING",[td]:"ACES_FILMIC_TONE_MAPPING",[id]:"AGX_TONE_MAPPING",[nd]:"NEUTRAL_TONE_MAPPING",[ed]:"CUSTOM_TONE_MAPPING"};function kM(n,t,e,i,s,r){let o=new sn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new vi;h.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Oe([0,2,0,0,2,0],2));let d=new ch({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Re(h,d),f=new cl(-1,1,1,-1,0,1),p=null,g=null,m=!1,_,y=null,A=[],M=!1,w=performance.now();this.setSize=function(S,v){o.setSize(S,v),a!==null&&a.setSize(S,v),l!==null&&l.setSize(S,v);for(let b=0;b<A.length;b++){let I=A[b];I.setSize&&I.setSize(S,v)}},this.setEffects=function(S){A=S,M=A.length>0&&A[0].isRenderPass===!0;let v=o.width,b=o.height;A.length>0&&a===null&&(a=new sn(v,b,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new sn(v,b,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&A.some(C=>C.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ps(v,b),r===!0&&(c.format=ls,c.type=$r)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let C=0;C<A.length;C++){let R=A[C];R.setSize&&R.setSize(v,b),I&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,v){if(m||S.toneMapping===as&&A.length===0)return!1;if(y=v,v!==null){let b=v.width,I=v.height;(o.width!==b||o.height!==I)&&this.setSize(b,I)}return M===!1&&S.setRenderTarget(o),_=S.toneMapping,S.toneMapping=as,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=_,m=!0;let v=performance.now(),b=(v-w)/1e3;w=v;let I=o,C=a;for(let R=0;R<A.length;R++){let L=A[R];L.enabled!==!1&&(L.render(S,C,I,b),L.needsSwap!==!1&&(I=C,C=C===a?l:a))}if(p!==S.outputColorSpace||g!==S.toneMapping){p=S.outputColorSpace,g=S.toneMapping,d.defines={},xe.getTransfer(p)===Ie&&(d.defines.SRGB_TRANSFER="");let R=zM[g];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(y),S.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Mg=new zi,Ag=new Ps(1,1),Sg=new Xa(1),wg=new Da,Tg=new th,Eg=new Wa,eg=[],ig=[],ng=new Float32Array(16),sg=new Float32Array(9),rg=new Float32Array(4);function jo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=eg[s];if(r===void 0&&(r=new Float32Array(s),eg[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function di(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function pi(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function vu(n,t){let e=ig[t];e===void 0&&(e=new Int32Array(t),ig[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function GM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function HM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(di(e,t))return;n.uniform2fv(this.addr,t),pi(e,t)}}function WM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(di(e,t))return;n.uniform3fv(this.addr,t),pi(e,t)}}function qM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(di(e,t))return;n.uniform4fv(this.addr,t),pi(e,t)}}function XM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(di(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),pi(e,t)}else{if(di(e,i))return;rg.set(i),n.uniformMatrix2fv(this.addr,!1,rg),pi(e,i)}}function YM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(di(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),pi(e,t)}else{if(di(e,i))return;sg.set(i),n.uniformMatrix3fv(this.addr,!1,sg),pi(e,i)}}function JM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(di(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),pi(e,t)}else{if(di(e,i))return;ng.set(i),n.uniformMatrix4fv(this.addr,!1,ng),pi(e,i)}}function $M(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ZM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(di(e,t))return;n.uniform2iv(this.addr,t),pi(e,t)}}function KM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(di(e,t))return;n.uniform3iv(this.addr,t),pi(e,t)}}function jM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(di(e,t))return;n.uniform4iv(this.addr,t),pi(e,t)}}function QM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function tA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(di(e,t))return;n.uniform2uiv(this.addr,t),pi(e,t)}}function eA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(di(e,t))return;n.uniform3uiv(this.addr,t),pi(e,t)}}function iA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(di(e,t))return;n.uniform4uiv(this.addr,t),pi(e,t)}}function yu(n){return n.version===0&&(n.compareFunction=pd,n.needsUpdate=!0),n}function nA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=yu(Ag):r=Mg,e.setTexture2D(t||r,s)}function sA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Tg,s)}function rA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=yu(Sg):r=Eg,e.setTextureCube(t||r,s)}function oA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||wg,s)}function aA(n){switch(n){case 5126:return GM;case 35664:return HM;case 35665:return WM;case 35666:return qM;case 35674:return XM;case 35675:return YM;case 35676:return JM;case 5124:case 35670:return $M;case 35667:case 35671:return ZM;case 35668:case 35672:return KM;case 35669:case 35673:return jM;case 5125:return QM;case 36294:return tA;case 36295:return eA;case 36296:return iA;case 35678:case 36198:case 36298:case 36306:case 35682:return nA;case 35679:case 36299:case 36307:return sA;case 35680:case 36300:case 36308:case 36293:return rA;case 36289:case 36303:case 36311:case 36292:return oA}}function lA(n,t){n.uniform1fv(this.addr,t)}function cA(n,t){let e=jo(t,this.size,2);n.uniform2fv(this.addr,e)}function hA(n,t){let e=jo(t,this.size,3);n.uniform3fv(this.addr,e)}function uA(n,t){let e=jo(t,this.size,4);n.uniform4fv(this.addr,e)}function fA(n,t){let e=jo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function dA(n,t){let e=jo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function pA(n,t){let e=jo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function mA(n,t){n.uniform1iv(this.addr,t)}function _A(n,t){n.uniform2iv(this.addr,t)}function gA(n,t){n.uniform3iv(this.addr,t)}function vA(n,t){n.uniform4iv(this.addr,t)}function yA(n,t){n.uniform1uiv(this.addr,t)}function xA(n,t){n.uniform2uiv(this.addr,t)}function bA(n,t){n.uniform3uiv(this.addr,t)}function MA(n,t){n.uniform4uiv(this.addr,t)}function AA(n,t,e){let i=this.cache,s=t.length,r=vu(e,s);di(i,r)||(n.uniform1iv(this.addr,r),pi(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=yu(Ag):o=Mg;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function SA(n,t,e){let i=this.cache,s=t.length,r=vu(e,s);di(i,r)||(n.uniform1iv(this.addr,r),pi(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Tg,r[o])}function wA(n,t,e){let i=this.cache,s=t.length,r=vu(e,s);di(i,r)||(n.uniform1iv(this.addr,r),pi(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=yu(Sg):o=Eg;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function TA(n,t,e){let i=this.cache,s=t.length,r=vu(e,s);di(i,r)||(n.uniform1iv(this.addr,r),pi(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wg,r[o])}function EA(n){switch(n){case 5126:return lA;case 35664:return cA;case 35665:return hA;case 35666:return uA;case 35674:return fA;case 35675:return dA;case 35676:return pA;case 5124:case 35670:return mA;case 35667:case 35671:return _A;case 35668:case 35672:return gA;case 35669:case 35673:return vA;case 5125:return yA;case 36294:return xA;case 36295:return bA;case 36296:return MA;case 35678:case 36198:case 36298:case 36306:case 35682:return AA;case 35679:case 36299:case 36307:return SA;case 35680:case 36300:case 36308:case 36293:return wA;case 36289:case 36303:case 36311:case 36292:return TA}}var Bd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=aA(e.type)}},Ld=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=EA(e.type)}},Dd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Rd=/(\w+)(\])?(\[|\.)?/g;function og(n,t){n.seq.push(t),n.map[t.id]=t}function CA(n,t,e){let i=n.name,s=i.length;for(Rd.lastIndex=0;;){let r=Rd.exec(i),o=Rd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){og(e,c===void 0?new Bd(a,n,t):new Ld(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Dd(a),og(e,d)),e=d}}}var Zo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);CA(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function ag(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var RA=37297,IA=0;function PA(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var lg=new ie;function BA(n){xe._getMatrix(lg,xe.workingColorSpace,n);let t=`mat3( ${lg.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case Ba:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function cg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+PA(n.getShaderSource(t),a)}else return r}function LA(n,t){let e=BA(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var DA={[Kf]:"Linear",[jf]:"Reinhard",[Qf]:"Cineon",[td]:"ACESFilmic",[id]:"AgX",[nd]:"Neutral",[ed]:"Custom"};function NA(n,t){let e=DA[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var du=new z;function FA(){xe.getLuminanceCoefficients(du);let n=du.x.toFixed(4),t=du.y.toFixed(4),e=du.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function UA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function OA(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function VA(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function xl(n){return n!==""}function hg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ug(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nd(n){return n.replace(zA,kA)}function kA(n,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nd(e)}var GA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fg(n){return n.replace(GA,HA)}function HA(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dg(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var WA={[qr]:"SHADOWMAP_TYPE_PCF",[Xo]:"SHADOWMAP_TYPE_VSM"};function qA(n){return WA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var XA={[nr]:"ENVMAP_MODE_REFRACTION"};function YA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":XA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var JA={[wh]:"ENVMAP_BLENDING_MULTIPLY",[E_]:"ENVMAP_BLENDING_MIX",[C_]:"ENVMAP_BLENDING_ADD"};function $A(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":JA[n.combine]||"ENVMAP_BLENDING_NONE"}function ZA(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=qA(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=YA(e),d=$A(e),u=UA(e),f=OA(r),p=s.createProgram(),g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xl).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xl).join(`
`),m.length>0&&(m+=`
`)):(g=[dg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),m=[dg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==as?"#define TONE_MAPPING":"",e.toneMapping!==as?he.tonemapping_pars_fragment:"",e.toneMapping!==as?NA("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,LA("linearToOutputTexel",e.outputColorSpace),FA(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xl).join(`
`)),o=Nd(o),o=hg(o,e),o=ug(o,e),a=Nd(a),a=hg(a,e),a=ug(a,e),o=fg(o),a=fg(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===_d?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+g+o,A=_+m+a,M=ag(s,s.VERTEX_SHADER,y),w=ag(s,s.FRAGMENT_SHADER,A);s.attachShader(p,M),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(C){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(M)||"",B=s.getShaderInfoLog(w)||"",U=R.trim(),k=L.trim(),N=B.trim(),F=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,w);else{let G=cg(s,M,"vertex"),tt=cg(s,w,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+G+`
`+tt)}else U!==""?Zt("WebGLProgram: Program Info Log:",U):(k===""||N==="")&&(X=!1);X&&(C.diagnostics={runnable:F,programLog:U,vertexShader:{log:k,prefix:g},fragmentShader:{log:N,prefix:m}})}s.deleteShader(M),s.deleteShader(w),v=new Zo(s,p),b=VA(s,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,RA)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=IA++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var KA=0,Fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ud(t),e.set(t,i)),i}},Ud=class{constructor(t){this.id=KA++,this.code=t,this.usedTimes=0}};function jA(n){return n===sr||n===gl||n===vl}function QA(n,t,e,i,s,r){let o=new Na,a=new Fd,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,b,I,C,R,L){let B=C.fog,U=R.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=t.get(v.envMap||k,N),X=u[v.type],G=i.precision;v.precision!==null&&(G=i.getMaxPrecision(v.precision),G!==v.precision&&Zt("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let tt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,lt=tt!==void 0?tt.length:0,St=0;U.morphAttributes.position!==void 0&&(St=1),U.morphAttributes.normal!==void 0&&(St=2),U.morphAttributes.color!==void 0&&(St=3);let Ht,Z,ft,It;if(X){let Tt=hs[X];Ht=Tt.vertexShader,Z=Tt.fragmentShader}else{Ht=v.vertexShader,Z=v.fragmentShader;let Tt=a.getVertexShaderStage(v),ce=a.getFragmentShaderStage(v);a.update(v,Tt,ce),ft=Tt.id,It=ce.id}let Vt=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),zt=R.isInstancedMesh===!0,Be=R.isBatchedMesh===!0,Ft=!!v.map,fe=!!v.matcap,Me=!!F,nt=Me&&F.isPMREMTexture===!0,mt=!!v.aoMap,ut=!!v.lightMap,Pt=!!v.bumpMap&&v.wireframe===!1,Mt=!!v.normalMap,re=!!v.displacementMap,Ot=!!v.emissiveMap,de=!!v.metalnessMap,ge=!!v.roughnessMap,Se=v.anisotropy>0,V=v.clearcoat>0,ei=v.diffuseRoughness>0,pe=v.dispersion>0,Le=v.retroreflectivity>0,dt=v.iridescence>0,Je=v.sheen>0,Xt=v.transmission>0,jt=Se&&!!v.anisotropyMap,P=V&&!!v.clearcoatMap,T=V&&!!v.clearcoatNormalMap,H=V&&!!v.clearcoatRoughnessMap,st=ei&&!!v.diffuseRoughnessMap,it=dt&&!!v.iridescenceMap,pt=dt&&!!v.iridescenceThicknessMap,vt=Je&&!!v.sheenColorMap,j=Je&&!!v.sheenRoughnessMap,Q=!!v.specularMap,_t=!!v.specularColorMap,Bt=!!v.specularIntensityMap,D=Xt&&!!v.transmissionMap,K=Xt&&!!v.thicknessMap,rt=!!v.gradientMap,ht=!!v.alphaMap,At=v.alphaTest>0,wt=!!v.alphaHash,$t=!!v.extensions,ot=as;v.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(ot=n.toneMapping);let le=nt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ut={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:Ht,fragmentShader:Z,defines:v.defines,customVertexShaderID:ft,customFragmentShaderID:It,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:Be,batchingColor:Be&&R._colorsTexture!==null,instancing:zt,instancingColor:zt&&R.instanceColor!==null,instancingMorph:zt&&R.morphTexture!==null,outputColorSpace:Vt===null?n.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ft,matcap:fe,envMap:Me,envMapMode:Me&&F.mapping,envMapPMREM:nt,envMapMaxLod:nt?le.length-1:null,envMapSize:nt?le[0].width:null,aoMap:mt,lightMap:ut,bumpMap:Pt,normalMap:Mt,displacementMap:re,emissiveMap:Ot,normalMapObjectSpace:Mt&&v.normalMapType===P_,normalMapTangentSpace:Mt&&v.normalMapType===hu,packedNormalMap:Mt&&v.normalMapType===hu&&jA(v.normalMap.format),metalnessMap:de,roughnessMap:ge,anisotropy:Se,anisotropyMap:jt,clearcoat:V,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:ei,diffuseRoughnessMap:st,dispersion:pe,retroreflection:Le,iridescence:dt,iridescenceMap:it,iridescenceThicknessMap:pt,sheen:Je,sheenColorMap:vt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:_t,specularIntensityMap:Bt,transmission:Xt,transmissionMap:D,thicknessMap:K,gradientMap:rt,opaque:v.transparent===!1&&v.blending===Yo&&v.alphaToCoverage===!1,alphaMap:ht,alphaTest:At,alphaHash:wt,combine:v.combine,mapUv:Ft&&f(v.map.channel),aoMapUv:mt&&f(v.aoMap.channel),lightMapUv:ut&&f(v.lightMap.channel),bumpMapUv:Pt&&f(v.bumpMap.channel),normalMapUv:Mt&&f(v.normalMap.channel),displacementMapUv:re&&f(v.displacementMap.channel),emissiveMapUv:Ot&&f(v.emissiveMap.channel),metalnessMapUv:de&&f(v.metalnessMap.channel),roughnessMapUv:ge&&f(v.roughnessMap.channel),anisotropyMapUv:jt&&f(v.anisotropyMap.channel),clearcoatMapUv:P&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(v.sheenRoughnessMap.channel),specularMapUv:Q&&f(v.specularMap.channel),specularColorMapUv:_t&&f(v.specularColorMap.channel),specularIntensityMapUv:Bt&&f(v.specularIntensityMap.channel),transmissionMapUv:D&&f(v.transmissionMap.channel),thicknessMapUv:K&&f(v.thicknessMap.channel),alphaMapUv:ht&&f(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Mt||Se),vertexNormals:!!U.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!U.attributes.uv&&(Ft||ht),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||U.attributes.normal===void 0&&Mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:St,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ft&&v.map.isVideoTexture===!0&&xe.getTransfer(v.map.colorSpace)===Ie,decodeVideoTextureEmissive:Ot&&v.emissiveMap.isVideoTexture===!0&&xe.getTransfer(v.emissiveMap.colorSpace)===Ie,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Mn,flipSided:v.side===Mi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$t&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&v.extensions.multiDraw===!0||Be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function g(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)b.push(I),b.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(m(b,v),_(b,v)),b.push(v.customProgramCacheKey),b.join()}function m(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function _(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let b=u[v.type],I;if(b){let C=hs[b];I=J_.clone(C.uniforms)}else I=v.uniforms;return I}function A(v,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new ZA(n,b,v,s),c.push(I),h.set(b,I)),I}function M(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:A,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:S}}function tS(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function eS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function pg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function mg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,g,m,_){let y=n[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:g,renderOrder:u.renderOrder,z:m,group:_},n[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=p,y.materialVariant=o(u),y.groupOrder=g,y.renderOrder=u.renderOrder,y.z=m,y.group=_),t++,y}function l(u,f,p,g,m,_,y){y.reversedDepth===!0&&(m=-m);let A=a(u,f,p,g,m,_);p.transmission>0?i.push(A):p.transparent===!0?s.push(A):e.push(A)}function c(u,f,p,g,m,_){let y=a(u,f,p,g,m,_);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,f){e.length>1&&e.sort(u||eS),i.length>1&&i.sort(f||pg),s.length>1&&s.sort(f||pg)}function d(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function iS(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new mg,n.set(i,[o])):s>=r.length?(o=new mg,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function nS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new qt};break;case"SpotLight":e={position:new z,direction:new z,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function sS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var rS=0;function oS(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function aS(n){let t=new nS,e=sS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Te,o=new Te;function a(c){let h=0,d=0,u=0,f=0,p=0,g=0,m=0,_=0,y=0,A=0,M=0,w=0,S=0,v=0,b=0,I=0;c.sort(oS);for(let R=0,L=c.length;R<L;R++){let B=c[R],U=B.color,k=B.intensity,N=B.distance,F=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===sr?F=B.shadow.map.texture:F=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=U.r*k,d+=U.g*k,u+=U.b*k;else if(B.isSunLight){let X=t.get(B);if(X.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let G=B.shadow,tt=e.get(B);tt.shadowIntensity=G.intensity,tt.shadowBias=G.bias,tt.shadowNormalBias=G.normalBias,tt.shadowRadius=G.radius,tt.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=tt,i.sunShadowMap[p]=F;let lt=G.getViewportCount();for(let St=0;St<lt;St++)i.sunShadowMatrix[g+St]=G.getMatrix(St),i.sunShadowCascade[g+St]=G._cascadeData[St];g+=lt,p++}i.sun[f]=X,f++}else if(B.isDirectionalLight){let X=t.get(B);if(X.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let G=B.shadow,tt=e.get(B);tt.shadowIntensity=G.intensity,tt.shadowBias=G.bias,tt.shadowNormalBias=G.normalBias,tt.shadowRadius=G.radius,tt.shadowMapSize=G.mapSize,i.directionalShadow[m]=tt,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=B.shadow.matrix,w++}i.directional[m]=X,m++}else if(B.isSpotLight){let X=t.get(B);X.position.setFromMatrixPosition(B.matrixWorld),X.color.copy(U).multiplyScalar(k),X.distance=N,X.coneCos=Math.cos(B.angle),X.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),X.decay=B.decay,i.spot[y]=X;let G=B.shadow;if(B.map&&(i.spotLightMap[b]=B.map,b++,G.updateMatrices(B),B.castShadow&&I++),i.spotLightMatrix[y]=G.matrix,B.castShadow){let tt=e.get(B);tt.shadowIntensity=G.intensity,tt.shadowBias=G.bias,tt.shadowNormalBias=G.normalBias,tt.shadowRadius=G.radius,tt.shadowMapSize=G.mapSize,i.spotShadow[y]=tt,i.spotShadowMap[y]=F,v++}y++}else if(B.isRectAreaLight){let X=t.get(B);X.color.copy(U).multiplyScalar(k),X.halfWidth.set(B.width*.5,0,0),X.halfHeight.set(0,B.height*.5,0),i.rectArea[A]=X,A++}else if(B.isPointLight){let X=t.get(B);if(X.color.copy(B.color).multiplyScalar(B.intensity),X.distance=B.distance,X.decay=B.decay,B.castShadow){let G=B.shadow,tt=e.get(B);tt.shadowIntensity=G.intensity,tt.shadowBias=G.bias,tt.shadowNormalBias=G.normalBias,tt.shadowRadius=G.radius,tt.shadowMapSize=G.mapSize,tt.shadowCameraNear=G.camera.near,tt.shadowCameraFar=G.camera.far,i.pointShadow[_]=tt,i.pointShadowMap[_]=F,i.pointShadowMatrix[_]=B.shadow.matrix,S++}i.point[_]=X,_++}else if(B.isHemisphereLight){let X=t.get(B);X.skyColor.copy(B.color).multiplyScalar(k),X.groundColor.copy(B.groundColor).multiplyScalar(k),i.hemi[M]=X,M++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==_||C.spotLength!==y||C.rectAreaLength!==A||C.hemiLength!==M||C.numSunShadows!==p||C.numDirectionalShadows!==w||C.numPointShadows!==S||C.numSpotShadows!==v||C.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=A,i.point.length=_,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-I,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=I,C.sunLength=f,C.directionalLength=m,C.pointLength=_,C.spotLength=y,C.rectAreaLength=A,C.hemiLength=M,C.numSunShadows=p,C.numDirectionalShadows=w,C.numPointShadows=S,C.numSpotShadows=v,C.numSpotMaps=b,i.version=rS++)}function l(c,h){let d=0,u=0,f=0,p=0,g=0,m=0,_=h.matrixWorldInverse;for(let y=0,A=c.length;y<A;y++){let M=c[y];if(M.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(_),d++}else if(M.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(_),u++}else if(M.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(_),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(_),p++}else if(M.isRectAreaLight){let w=i.rectArea[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(_),o.identity(),r.copy(M.matrixWorld),r.premultiply(_),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(_),f++}else if(M.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:i}}function _g(n){let t=new aS(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function lS(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new _g(n),t.set(s,[a])):r>=o.length?(a=new _g(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var cS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hS=`uniform sampler2D shadow_pass;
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
}`,uS=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],fS=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],gg=new Te,yl=new z,Id=new z;function dS(n,t,e){let i=new Zs,s=new gt,r=new gt,o=new Ve,a=new hh,l=new uh,c={},h=e.maxTextureSize,d={[ir]:Mi,[Mi]:ir,[Mn]:Mn},u=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:cS,fragmentShader:hS}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new vi;p.setAttribute("position",new Bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Re(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qr;let _=this.type;this.render=function(S,v,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===l_&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qr);let I=n.getRenderTarget(),C=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Xr),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let B=_!==this.type;B&&v.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(k=>k.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,k=S.length;U<k;U++){let N=S[U],F=N.shadow;if(F===void 0){Zt("WebGLShadowMap:",N,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let X=F.getFrameExtents();s.multiply(X),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,F.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||B===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Xo){if(N.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new sn(s.x,s.y,{format:sr,type:zn,minFilter:Vi,magFilter:Vi,generateMipmaps:!1}),F.map.texture.name=N.name+".shadowMap",F.map.depthTexture=new Ps(s.x,s.y,an),F.map.depthTexture.name=N.name+".shadowMapDepth",F.map.depthTexture.format=ns,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ye,F.map.depthTexture.magFilter=Ye}else N.isPointLight?(F.map=new bl(s.x),F.map.depthTexture=new Xa(s.x,Vn)):(F.map=new sn(s.x,s.y),F.map.depthTexture=new Ps(s.x,s.y,Vn)),F.map.depthTexture.name=N.name+".shadowMap",F.map.depthTexture.format=ns,this.type===qr?(F.map.depthTexture.compareFunction=G?dd:fd,F.map.depthTexture.minFilter=Vi,F.map.depthTexture.magFilter=Vi):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ye,F.map.depthTexture.magFilter=Ye);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let tt=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();N.isPointLight!==!0&&F.updateMatrices(N,b);let lt=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let St=0;St<tt;St++){let Ht=F.getCamera(St);if(N.isPointLight){let Z=F.camera,ft=F.matrix,It=N.distance||Z.far;It!==Z.far&&(Z.far=It,Z.updateProjectionMatrix()),yl.setFromMatrixPosition(N.matrixWorld),Z.position.copy(yl),Id.copy(Z.position),Id.add(uS[St]),Z.up.copy(fS[St]),Z.lookAt(Id),Z.updateMatrixWorld(),ft.makeTranslation(-yl.x,-yl.y,-yl.z),gg.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(gg,Z.coordinateSystem,Z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,St),n.clear();else{St===0&&(n.setRenderTarget(F.map),n.clear());let Z=F.getViewport(St);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),L.viewport(o)}i=F.getFrustum(St),M(v,b,Ht,N,lt,this.type)}F.isPointLightShadow!==!0&&this.type===Xo&&y(F,b),F.needsUpdate=!1}_=this.type,m.needsUpdate=!1,n.setRenderTarget(I,C,R)};function y(S,v){let b=t.update(g);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new sn(s.x,s.y,{format:sr,type:zn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(v,null,b,u,g,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(v,null,b,f,g,null)}function A(S,v,b,I){let C=null,R=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)C=R;else if(C=b.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=C.uuid,B=v.uuid,U=c[L];U===void 0&&(U={},c[L]=U);let k=U[B];k===void 0&&(k=C.clone(),U[B]=k,v.addEventListener("dispose",w)),C=k}if(C.visible=v.visible,C.wireframe=v.wireframe,I===Xo?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:d[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let L=n.properties.get(C);L.light=b}return C}function M(S,v,b,I,C,R){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Xo)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let U=t.update(S),k=S.material;if(Array.isArray(k)){let N=U.groups;for(let F=0,X=N.length;F<X;F++){let G=N[F],tt=k[G.materialIndex];if(tt&&tt.visible){let lt=A(S,tt,I,R);S.onBeforeShadow(n,S,v,b,U,lt,G),n.renderBufferDirect(b,null,U,lt,S,G),S.onAfterShadow(n,S,v,b,U,lt,G)}}}else if(k.visible){let N=A(S,k,I,R);S.onBeforeShadow(n,S,v,b,U,N,null),n.renderBufferDirect(b,null,U,N,S,null),S.onAfterShadow(n,S,v,b,U,N,null)}}let B=S.children;for(let U=0,k=B.length;U<k;U++)M(B[U],v,b,I,C,R)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let I=c[b],C=S.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function pS(n,t){function e(){let D=!1,K=new Ve,rt=null,ht=new Ve(0,0,0,0);return{setMask:function(At){rt!==At&&!D&&(n.colorMask(At,At,At,At),rt=At)},setLocked:function(At){D=At},setClear:function(At,wt,$t,ot,le){le===!0&&(At*=ot,wt*=ot,$t*=ot),K.set(At,wt,$t,ot),ht.equals(K)===!1&&(n.clearColor(At,wt,$t,ot),ht.copy(K))},reset:function(){D=!1,rt=null,ht.set(-1,0,0,0)}}}function i(){let D=!1,K=!1,rt=null,ht=null,At=null;return{setReversed:function(wt){if(K!==wt){let $t=t.get("EXT_clip_control");wt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),K=wt;let ot=At;At=null,this.setClear(ot)}},getReversed:function(){return K},setTest:function(wt){wt?bt(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(wt){rt!==wt&&!D&&(n.depthMask(wt),rt=wt)},setFunc:function(wt){if(K&&(wt=G_[wt]),ht!==wt){switch(wt){case kc:n.depthFunc(n.NEVER);break;case Gc:n.depthFunc(n.ALWAYS);break;case Hc:n.depthFunc(n.LESS);break;case Fo:n.depthFunc(n.LEQUAL);break;case Wc:n.depthFunc(n.EQUAL);break;case qc:n.depthFunc(n.GEQUAL);break;case Xc:n.depthFunc(n.GREATER);break;case Yc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=wt}},setLocked:function(wt){D=wt},setClear:function(wt){At!==wt&&(At=wt,K&&(wt=1-wt),n.clearDepth(wt))},reset:function(){D=!1,rt=null,ht=null,At=null,K=!1}}}function s(){let D=!1,K=null,rt=null,ht=null,At=null,wt=null,$t=null,ot=null,le=null;return{setTest:function(Ut){D||(Ut?bt(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(Ut){K!==Ut&&!D&&(n.stencilMask(Ut),K=Ut)},setFunc:function(Ut,Tt,ce){(rt!==Ut||ht!==Tt||At!==ce)&&(n.stencilFunc(Ut,Tt,ce),rt=Ut,ht=Tt,At=ce)},setOp:function(Ut,Tt,ce){(wt!==Ut||$t!==Tt||ot!==ce)&&(n.stencilOp(Ut,Tt,ce),wt=Ut,$t=Tt,ot=ce)},setLocked:function(Ut){D=Ut},setClear:function(Ut){le!==Ut&&(n.clearStencil(Ut),le=Ut)},reset:function(){D=!1,K=null,rt=null,ht=null,At=null,wt=null,$t=null,ot=null,le=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],g=null,m=!1,_=null,y=null,A=null,M=null,w=null,S=null,v=null,b=new qt(0,0,0),I=0,C=!1,R=null,L=null,B=null,U=null,k=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=X>=2);let tt=null,lt={},St=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),Z=new Ve().fromArray(St),ft=new Ve().fromArray(Ht);function It(D,K,rt,ht){let At=new Uint8Array(4),wt=n.createTexture();n.bindTexture(D,wt),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<rt;$t++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,At):n.texImage2D(K+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,At);return wt}let Vt={};Vt[n.TEXTURE_2D]=It(n.TEXTURE_2D,n.TEXTURE_2D,1),Vt[n.TEXTURE_CUBE_MAP]=It(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[n.TEXTURE_2D_ARRAY]=It(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Vt[n.TEXTURE_3D]=It(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),bt(n.DEPTH_TEST),o.setFunc(Fo),Mt(!1),re(qf),bt(n.CULL_FACE),ut(Xr);function bt(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function zt(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Be(D,K){return D===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===K&&u[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),u[n.DRAW_FRAMEBUFFER]=K,u[n.READ_FRAMEBUFFER]=K,!0):u[D]===K?!1:(n.bindFramebuffer(D,K),u[D]=K,!0)}function Ft(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),u[D]||null}function fe(D,K){let rt=p,ht=!1;if(D){rt=f.get(K),rt===void 0&&(rt=[],f.set(K,rt));let At=D.textures;if(rt.length!==At.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,$t=At.length;wt<$t;wt++)rt[wt]=n.COLOR_ATTACHMENT0+wt;rt.length=At.length,ht=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,ht=!0);ht&&n.drawBuffers(rt)}function Me(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let nt={[Yr]:n.FUNC_ADD,[h_]:n.FUNC_SUBTRACT,[u_]:n.FUNC_REVERSE_SUBTRACT};nt[f_]=n.MIN,nt[d_]=n.MAX;let mt={[p_]:n.ZERO,[m_]:n.ONE,[__]:n.SRC_COLOR,[$f]:n.SRC_ALPHA,[M_]:n.SRC_ALPHA_SATURATE,[x_]:n.DST_COLOR,[v_]:n.DST_ALPHA,[g_]:n.ONE_MINUS_SRC_COLOR,[Zf]:n.ONE_MINUS_SRC_ALPHA,[b_]:n.ONE_MINUS_DST_COLOR,[y_]:n.ONE_MINUS_DST_ALPHA,[A_]:n.CONSTANT_COLOR,[S_]:n.ONE_MINUS_CONSTANT_COLOR,[w_]:n.CONSTANT_ALPHA,[T_]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(D,K,rt,ht,At,wt,$t,ot,le,Ut){if(D===Xr){m===!0&&(zt(n.BLEND),m=!1);return}if(m===!1&&(bt(n.BLEND),m=!0),D!==c_){if(D!==_||Ut!==C){if((y!==Yr||w!==Yr)&&(n.blendEquation(n.FUNC_ADD),y=Yr,w=Yr),Ut)switch(D){case Yo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xf:n.blendFunc(n.ONE,n.ONE);break;case Yf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Jt("WebGLState: Invalid blending: ",D);break}else switch(D){case Yo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Yf:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jf:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",D);break}A=null,M=null,S=null,v=null,b.set(0,0,0),I=0,_=D,C=Ut}return}At=At||K,wt=wt||rt,$t=$t||ht,(K!==y||At!==w)&&(n.blendEquationSeparate(nt[K],nt[At]),y=K,w=At),(rt!==A||ht!==M||wt!==S||$t!==v)&&(n.blendFuncSeparate(mt[rt],mt[ht],mt[wt],mt[$t]),A=rt,M=ht,S=wt,v=$t),(ot.equals(b)===!1||le!==I)&&(n.blendColor(ot.r,ot.g,ot.b,le),b.copy(ot),I=le),_=D,C=!1}function Pt(D,K){D.side===Mn?zt(n.CULL_FACE):bt(n.CULL_FACE);let rt=D.side===Mi;K&&(rt=!rt),Mt(rt),D.blending===Yo&&D.transparent===!1?ut(Xr):ut(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let ht=D.stencilWrite;a.setTest(ht),ht&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),de(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?bt(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(D){R!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),R=D)}function re(D){D!==o_?(bt(n.CULL_FACE),D!==L&&(D===qf?n.cullFace(n.BACK):D===a_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),L=D}function Ot(D){D!==B&&(F&&n.lineWidth(D),B=D)}function de(D,K,rt){D?(bt(n.POLYGON_OFFSET_FILL),(U!==K||k!==rt)&&(U=K,k=rt,o.getReversed()&&(K=-K,rt=-rt),n.polygonOffset(K,rt))):zt(n.POLYGON_OFFSET_FILL)}function ge(D){D?bt(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function Se(D){D===void 0&&(D=n.TEXTURE0+N-1),tt!==D&&(n.activeTexture(D),tt=D)}function V(D,K,rt){rt===void 0&&(tt===null?rt=n.TEXTURE0+N-1:rt=tt);let ht=lt[rt];ht===void 0&&(ht={type:void 0,texture:void 0},lt[rt]=ht),(ht.type!==D||ht.texture!==K)&&(tt!==rt&&(n.activeTexture(rt),tt=rt),n.bindTexture(D,K||Vt[D]),ht.type=D,ht.texture=K)}function ei(){let D=lt[tt];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function pe(){try{n.compressedTexImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Le(){try{n.compressedTexImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function dt(){try{n.texSubImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Je(){try{n.texSubImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Xt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function jt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function P(){try{n.texStorage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function T(){try{n.texStorage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function H(){try{n.texImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function st(){try{n.texImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function it(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function pt(D,K){d[D]!==K&&(n.pixelStorei(D,K),d[D]=K)}function vt(D){Z.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function j(D){ft.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ft.copy(D))}function Q(D,K){let rt=c.get(K);rt===void 0&&(rt=new WeakMap,c.set(K,rt));let ht=rt.get(D);ht===void 0&&(ht=n.getUniformBlockIndex(K,D.name),n.uniformBlockBinding(K,ht,ht),rt.set(D,ht))}function _t(D,K,rt){let At=c.get(K).get(D);l[At]!==rt&&(n.bindBufferBase(n.UNIFORM_BUFFER,At,rt),l[At]=rt)}function Bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,lt={},u={},l={},f=new WeakMap,p=[],g=null,m=!1,_=null,y=null,A=null,M=null,w=null,S=null,v=null,b=new qt(0,0,0),I=0,C=!1,R=null,L=null,B=null,U=null,k=null,Z.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:bt,disable:zt,bindFramebuffer:Be,getBoundFramebuffer:Ft,drawBuffers:fe,useProgram:Me,setBlending:ut,setMaterial:Pt,setFlipSided:Mt,setCullFace:re,setLineWidth:Ot,setPolygonOffset:de,setScissorTest:ge,activeTexture:Se,bindTexture:V,unbindTexture:ei,compressedTexImage2D:pe,compressedTexImage3D:Le,texImage2D:H,texImage3D:st,pixelStorei:pt,getParameter:it,updateUBOMapping:Q,uniformBlockBinding:_t,texStorage2D:P,texStorage3D:T,texSubImage2D:dt,texSubImage3D:Je,compressedTexSubImage2D:Xt,compressedTexSubImage3D:jt,scissor:vt,viewport:j,reset:Bt}}function mS(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,g=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,T){return m?new OffscreenCanvas(P,T):La("canvas")}function y(P,T,H){let st=1,it=jt(P);if((it.width>H||it.height>H)&&(st=H/Math.max(it.width,it.height)),st<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let pt=Math.floor(st*it.width),vt=Math.floor(st*it.height);u===void 0&&(u=_(pt,vt));let j=T?_(pt,vt):u;return j.width=pt,j.height=vt,j.getContext("2d").drawImage(P,0,0,pt,vt),Zt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+pt+"x"+vt+")."),j}else return"data"in P&&Zt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function A(P){return P.type===an&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(P,T,H,st,it,pt=!1){if(P!==null){if(n[P]!==void 0)return n[P];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let vt;st&&(vt=t.get("EXT_texture_norm16"),vt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===n.RED&&(H===n.FLOAT&&(j=n.R32F),H===n.HALF_FLOAT&&(j=n.R16F),H===n.UNSIGNED_BYTE&&(j=n.R8),H===n.UNSIGNED_SHORT&&vt&&(j=vt.R16_EXT),H===n.SHORT&&vt&&(j=vt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.R8UI),H===n.UNSIGNED_SHORT&&(j=n.R16UI),H===n.UNSIGNED_INT&&(j=n.R32UI),H===n.BYTE&&(j=n.R8I),H===n.SHORT&&(j=n.R16I),H===n.INT&&(j=n.R32I)),T===n.RG&&(H===n.FLOAT&&(j=n.RG32F),H===n.HALF_FLOAT&&(j=n.RG16F),H===n.UNSIGNED_BYTE&&(j=n.RG8),H===n.UNSIGNED_SHORT&&vt&&(j=vt.RG16_EXT),H===n.SHORT&&vt&&(j=vt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RG8UI),H===n.UNSIGNED_SHORT&&(j=n.RG16UI),H===n.UNSIGNED_INT&&(j=n.RG32UI),H===n.BYTE&&(j=n.RG8I),H===n.SHORT&&(j=n.RG16I),H===n.INT&&(j=n.RG32I)),T===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGB8UI),H===n.UNSIGNED_SHORT&&(j=n.RGB16UI),H===n.UNSIGNED_INT&&(j=n.RGB32UI),H===n.BYTE&&(j=n.RGB8I),H===n.SHORT&&(j=n.RGB16I),H===n.INT&&(j=n.RGB32I)),T===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),H===n.UNSIGNED_INT&&(j=n.RGBA32UI),H===n.BYTE&&(j=n.RGBA8I),H===n.SHORT&&(j=n.RGBA16I),H===n.INT&&(j=n.RGBA32I)),T===n.RGB&&(H===n.UNSIGNED_SHORT&&vt&&(j=vt.RGB16_EXT),H===n.SHORT&&vt&&(j=vt.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),T===n.RGBA){let Q=pt?Ba:xe.getTransfer(it);H===n.FLOAT&&(j=n.RGBA32F),H===n.HALF_FLOAT&&(j=n.RGBA16F),H===n.UNSIGNED_BYTE&&(j=Q===Ie?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&vt&&(j=vt.RGBA16_EXT),H===n.SHORT&&vt&&(j=vt.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(P,T){let H;return P?T===null||T===Vn||T===$r?H=n.DEPTH24_STENCIL8:T===an?H=n.DEPTH32F_STENCIL8:T===Jo&&(H=n.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Vn||T===$r?H=n.DEPTH_COMPONENT24:T===an?H=n.DEPTH_COMPONENT32F:T===Jo&&(H=n.DEPTH_COMPONENT16),H}function b(P,T){return A(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ye&&P.minFilter!==Vi?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function I(P){let T=new WeakRef(P);i.get(P).__ref=T,p.add(T),g.register(P,T,T)}function C(P){let T=i.get(P).__ref;T!==void 0&&(p.delete(T),g.unregister(T))}function R(P){B(P.target)}function L(P){U(P.target)}function B(P){P.removeEventListener("dispose",R),C(P),N(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function U(P){P.removeEventListener("dispose",L),C(P),X(P)}function k(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):B(T))}p.clear(),d.clear()}function N(P){let T=i.get(P);if(T.__webglInit===void 0)return;let H=P.source,st=f.get(H);if(st){let it=st[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&F(P),Object.keys(st).length===0&&f.delete(H)}i.remove(P)}function F(P){let T=i.get(P);n.deleteTexture(T.__webglTexture);let H=P.source,st=f.get(H);delete st[T.__cacheKey],o.memory.textures--}function X(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=P.depthTexture;if(H&&H.renderTarget===P&&B(H),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let pt=0;pt<T.__webglFramebuffer[it].length;pt++)n.deleteFramebuffer(T.__webglFramebuffer[it][pt]);else n.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)n.deleteFramebuffer(T.__webglFramebuffer[it]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let st=P.textures;for(let it=0,pt=st.length;it<pt;it++){let vt=i.get(st[it]);vt.__webglTexture&&(n.deleteTexture(vt.__webglTexture),o.memory.textures--),i.remove(st[it])}i.remove(P)}let G=0;function tt(){G=0}function lt(){return G}function St(P){G=P}function Ht(){let P=G;return P>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,P}function Z(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ft(P,T){let H=i.get(P);if(P.isVideoTexture&&Je(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let st=P.image;if(st===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(H,P,T);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+T)}function It(P,T){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){ut(H,P,T);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+T)}function Vt(P,T){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){ut(H,P,T);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+T)}function bt(P,T){let H=i.get(P);if(P.version>0&&H.__version!==P.version){Pt(H,P,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+T)}let zt={[Jc]:n.REPEAT,[es]:n.CLAMP_TO_EDGE,[$c]:n.MIRRORED_REPEAT},Be={[Ye]:n.NEAREST,[Th]:n.NEAREST_MIPMAP_NEAREST,[rd]:n.NEAREST_MIPMAP_LINEAR,[Vi]:n.LINEAR,[R_]:n.LINEAR_MIPMAP_NEAREST,[Jr]:n.LINEAR_MIPMAP_LINEAR},Ft={[L_]:n.NEVER,[pd]:n.ALWAYS,[D_]:n.LESS,[fd]:n.LEQUAL,[N_]:n.EQUAL,[dd]:n.GEQUAL,[F_]:n.GREATER,[U_]:n.NOTEQUAL};function fe(P,T){let H=T.magFilter,st=T.minFilter;if(T.type===an&&T.format!==ns&&T.format!==ls&&t.has("OES_texture_float_linear")===!1&&((H!==Ye||st!==Ye&&st!==Th)&&is("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Ye,st=st!==Ye&&st!==Vi&&T.mipmaps.length>0?Th:Ye),n.texParameteri(P,n.TEXTURE_WRAP_S,zt[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,zt[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,zt[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Be[H]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Be[st]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Ft[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ye||T.minFilter!==rd&&T.minFilter!==Jr||T.type===an&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Me(P,T){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",R),I(T));let st=T.source,it=f.get(st);it===void 0&&(it={},f.set(st,it));let pt=Z(T);if(pt!==P.__cacheKey){it[pt]===void 0&&(it[pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),it[pt].usedTimes++;let vt=it[P.__cacheKey];vt!==void 0&&(it[P.__cacheKey].usedTimes--,vt.usedTimes===0&&F(T)),P.__cacheKey=pt,P.__webglTexture=it[pt].texture}return H}function nt(P,T,H){return Math.floor(Math.floor(P/H)/T)}function mt(P,T,H,st){let pt=P.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,H,st,T.data);else{pt.sort((Bt,D)=>Bt.start-D.start);let vt=0;for(let Bt=1;Bt<pt.length;Bt++){let D=pt[vt],K=pt[Bt],rt=D.start+D.count,ht=nt(K.start,T.width,4),At=nt(D.start,T.width,4);K.start<=rt+1&&ht===At&&nt(K.start+K.count-1,T.width,4)===ht?D.count=Math.max(D.count,K.start+K.count-D.start):(++vt,pt[vt]=K)}pt.length=vt+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),_t=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Bt=0,D=pt.length;Bt<D;Bt++){let K=pt[Bt],rt=Math.floor(K.start/4),ht=Math.ceil(K.count/4),At=rt%T.width,wt=Math.floor(rt/T.width),$t=ht,ot=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,At),e.pixelStorei(n.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(n.TEXTURE_2D,0,At,wt,$t,ot,H,st,T.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function ut(P,T,H){let st=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(st=n.TEXTURE_3D);let it=Me(P,T),pt=T.source;e.bindTexture(st,P.__webglTexture,n.TEXTURE0+H);let vt=i.get(pt);if(pt.version!==vt.__version||it===!0){if(e.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ot=xe.getPrimaries(xe.workingColorSpace),le=T.colorSpace===Ds?null:xe.getPrimaries(T.colorSpace),Ut=T.colorSpace===Ds||ot===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=y(T.image,!1,s.maxTextureSize);Q=Xt(T,Q);let _t=r.convert(T.format,T.colorSpace),Bt=r.convert(T.type),D=S(T.internalFormat,_t,Bt,T.normalized,T.colorSpace,T.isVideoTexture);fe(st,T);let K,rt=T.mipmaps,ht=T.isVideoTexture!==!0,At=vt.__version===void 0||it===!0,wt=pt.dataReady,$t=b(T,Q);if(T.isDepthTexture)D=v(T.format===ls,T.type),At&&(ht?e.texStorage2D(n.TEXTURE_2D,1,D,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,D,Q.width,Q.height,0,_t,Bt,null));else if(T.isDataTexture)if(rt.length>0){ht&&At&&e.texStorage2D(n.TEXTURE_2D,$t,D,rt[0].width,rt[0].height);for(let ot=0,le=rt.length;ot<le;ot++)K=rt[ot],ht?wt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,K.width,K.height,_t,Bt,K.data):e.texImage2D(n.TEXTURE_2D,ot,D,K.width,K.height,0,_t,Bt,K.data);T.generateMipmaps=!1}else ht?(At&&e.texStorage2D(n.TEXTURE_2D,$t,D,Q.width,Q.height),wt&&mt(T,Q,_t,Bt)):e.texImage2D(n.TEXTURE_2D,0,D,Q.width,Q.height,0,_t,Bt,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ht&&At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,D,rt[0].width,rt[0].height,Q.depth);for(let ot=0,le=rt.length;ot<le;ot++)if(K=rt[ot],T.format!==kn)if(_t!==null)if(ht){if(wt)if(T.layerUpdates.size>0){let Ut=Ad(K.width,K.height,T.format,T.type);for(let Tt of T.layerUpdates){let ce=K.data.subarray(Tt*Ut/K.data.BYTES_PER_ELEMENT,(Tt+1)*Ut/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,Tt,K.width,K.height,1,_t,ce)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,Q.depth,_t,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,D,K.width,K.height,Q.depth,0,K.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,Q.depth,_t,Bt,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,D,K.width,K.height,Q.depth,0,_t,Bt,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ht&&At&&e.texStorage2D(n.TEXTURE_2D,$t,D,rt[0].width,rt[0].height);for(let ot=0,le=rt.length;ot<le;ot++)K=rt[ot],T.format!==kn?_t!==null?ht?wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,K.width,K.height,_t,K.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,D,K.width,K.height,0,K.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?wt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,K.width,K.height,_t,Bt,K.data):e.texImage2D(n.TEXTURE_2D,ot,D,K.width,K.height,0,_t,Bt,K.data)}else if(T.isDataArrayTexture)if(ht){if(At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,D,Q.width,Q.height,Q.depth),wt)if(T.layerUpdates.size>0){let ot=Ad(Q.width,Q.height,T.format,T.type);for(let le of T.layerUpdates){let Ut=Q.data.subarray(le*ot/Q.data.BYTES_PER_ELEMENT,(le+1)*ot/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,le,Q.width,Q.height,1,_t,Bt,Ut)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,_t,Bt,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,D,Q.width,Q.height,Q.depth,0,_t,Bt,Q.data);else if(T.isData3DTexture)ht?(At&&e.texStorage3D(n.TEXTURE_3D,$t,D,Q.width,Q.height,Q.depth),wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,_t,Bt,Q.data)):e.texImage3D(n.TEXTURE_3D,0,D,Q.width,Q.height,Q.depth,0,_t,Bt,Q.data);else if(T.isFramebufferTexture){if(At)if(ht)e.texStorage2D(n.TEXTURE_2D,$t,D,Q.width,Q.height);else{let ot=Q.width,le=Q.height;for(let Ut=0;Ut<$t;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,D,ot,le,0,_t,Bt,null),ot>>=1,le>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ot=n.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ot){ot.appendChild(Q),d.add(T),ot.onpaint=ce=>{let ii=ce.changedElements;for(let Sn of d)ii.includes(Sn.image)&&(Sn.needsUpdate=!0)},ot.requestPaint();return}let le;try{le=ot.getElementImageDefaultSize(Q)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;ot.requestPaint();return}let Ut=Math.ceil(le.width),Tt=Math.ceil(le.height);if(Ut===0||Tt===0)return;(At||P.__width!==Ut||P.__height!==Tt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ut,Tt,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Ut,P.__height=Tt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Ut,height:Tt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ht&&At){let ot=jt(rt[0]);e.texStorage2D(n.TEXTURE_2D,$t,D,ot.width,ot.height)}for(let ot=0,le=rt.length;ot<le;ot++)K=rt[ot],ht?wt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,_t,Bt,K):e.texImage2D(n.TEXTURE_2D,ot,D,_t,Bt,K);T.generateMipmaps=!1}else if(ht){if(At){let ot=jt(Q);e.texStorage2D(n.TEXTURE_2D,$t,D,ot.width,ot.height)}wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Bt,Q)}else e.texImage2D(n.TEXTURE_2D,0,D,_t,Bt,Q);A(T)&&T.mipmapsAutoUpdate===!0&&M(st),vt.__version=pt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Pt(P,T,H){if(T.image.length!==6)return;let st=Me(P,T),it=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+H);let pt=i.get(it);if(it.version!==pt.__version||st===!0){e.activeTexture(n.TEXTURE0+H);let vt=xe.getPrimaries(xe.workingColorSpace),j=T.colorSpace===Ds?null:xe.getPrimaries(T.colorSpace),Q=T.colorSpace===Ds||vt===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let _t=T.isCompressedTexture||T.image[0].isCompressedTexture,Bt=T.image[0]&&T.image[0].isDataTexture,D=[];for(let Tt=0;Tt<6;Tt++)!_t&&!Bt?D[Tt]=y(T.image[Tt],!0,s.maxCubemapSize):D[Tt]=Bt?T.image[Tt].image:T.image[Tt],D[Tt]=Xt(T,D[Tt]);let K=D[0],rt=r.convert(T.format,T.colorSpace),ht=r.convert(T.type),At=S(T.internalFormat,rt,ht,T.normalized,T.colorSpace),wt=T.isVideoTexture!==!0,$t=pt.__version===void 0||st===!0,ot=it.dataReady,le=b(T,K);fe(n.TEXTURE_CUBE_MAP,T);let Ut;if(T.isDepthTexture){if(At=v(T.format===ls,T.type),$t)if(wt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,At,K.width,K.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,At,K.width,K.height,0,rt,ht,null)}else if(_t){wt&&$t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,le,At,K.width,K.height);for(let Tt=0;Tt<6;Tt++){Ut=D[Tt].mipmaps;for(let ce=0;ce<Ut.length;ce++){let ii=Ut[ce];T.format!==kn?rt!==null?wt?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce,0,0,ii.width,ii.height,rt,ii.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce,At,ii.width,ii.height,0,ii.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce,0,0,ii.width,ii.height,rt,ht,ii.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce,At,ii.width,ii.height,0,rt,ht,ii.data)}}}else{if(Ut=T.mipmaps,wt&&$t){Ut.length>0&&le++;let Tt=jt(D[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,le,At,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Bt){wt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,D[Tt].width,D[Tt].height,rt,ht,D[Tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,At,D[Tt].width,D[Tt].height,0,rt,ht,D[Tt].data);for(let ce=0;ce<Ut.length;ce++){let Sn=Ut[ce].image[Tt].image;wt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce+1,0,0,Sn.width,Sn.height,rt,ht,Sn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce+1,At,Sn.width,Sn.height,0,rt,ht,Sn.data)}}else{wt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,rt,ht,D[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,At,rt,ht,D[Tt]);for(let ce=0;ce<Ut.length;ce++){let ii=Ut[ce];wt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce+1,0,0,rt,ht,ii.image[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce+1,At,rt,ht,ii.image[Tt])}}}A(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),pt.__version=it.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Mt(P,T,H,st,it,pt){let vt=r.convert(H.format,H.colorSpace),j=r.convert(H.type),Q=S(H.internalFormat,vt,j,H.normalized,H.colorSpace),_t=i.get(T),Bt=i.get(H);if(Bt.__renderTarget=T,!_t.__hasExternalTextures){let D=Math.max(1,T.width>>pt),K=Math.max(1,T.height>>pt);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,pt,Q,D,K,T.depth,0,vt,j,null):e.texImage2D(it,pt,Q,D,K,0,vt,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),dt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,it,Bt.__webglTexture,0,Le(T)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,it,Bt.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function re(P,T,H){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){let st=T.depthTexture,it=st&&st.isDepthTexture?st.type:null,pt=v(T.stencilBuffer,it),vt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;dt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le(T),pt,T.width,T.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le(T),pt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,pt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,P)}else{let st=T.textures;for(let it=0;it<st.length;it++){let pt=st[it],vt=r.convert(pt.format,pt.colorSpace),j=r.convert(pt.type),Q=S(pt.internalFormat,vt,j,pt.normalized,pt.colorSpace);dt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le(T),Q,T.width,T.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le(T),Q,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Q,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ot(P,T,H){let st=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(T.depthTexture);it.__renderTarget=T;let pt=st?T.depthTexture.image[0]:T.depthTexture.image;(!it.__webglTexture||pt.width!==T.width||pt.height!==T.height)&&(pt.width=T.width,pt.height=T.height,T.depthTexture.needsUpdate=!0),st?bt(T.depthTexture,0):ft(T.depthTexture,0);let vt=it.__webglTexture,j=Le(T),Q=st?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,_t=T.depthTexture.format===ls?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ns)dt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,Q,vt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,_t,Q,vt,0);else if(T.depthTexture.format===ls)dt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,Q,vt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,_t,Q,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(P){let T=i.get(P),H=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let st=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),st){let it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,st.removeEventListener("dispose",it)};st.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=st}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let st=0;st<6;st++)Ot(T.__webglFramebuffer[st],P,st);else P.texture.mipmaps.length>0?Ot(T.__webglFramebuffer[0],P,0):Ot(T.__webglFramebuffer,P,0);else if(H){T.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[st]),T.__webglDepthbuffer[st]===void 0)T.__webglDepthbuffer[st]=n.createRenderbuffer(),re(T.__webglDepthbuffer[st],P,!1);else{let it=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,pt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),re(T.__webglDepthbuffer,P,!1);else{let it=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(P,T,H){let st=i.get(P);T!==void 0&&Mt(st.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&de(P)}function Se(P){let T=P.texture,H=i.get(P),st=i.get(T);P.addEventListener("dispose",L),I(P);let it=P.textures,pt=P.isWebGLCubeRenderTarget===!0,vt=it.length>1;if(vt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=T.version,o.memory.textures++),pt){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let Q=0;Q<T.mipmaps.length;Q++)H.__webglFramebuffer[j][Q]=n.createFramebuffer()}else H.__webglFramebuffer[j]=n.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)H.__webglFramebuffer[j]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(vt)for(let j=0,Q=it.length;j<Q;j++){let _t=i.get(it[j]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&dt(P)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<it.length;j++){let Q=it[j];H.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let _t=r.convert(Q.format,Q.colorSpace),Bt=r.convert(Q.type),D=S(Q.internalFormat,_t,Bt,Q.normalized,Q.colorSpace,P.isXRRenderTarget===!0),K=Le(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,D,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,H.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),re(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),fe(n.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)Mt(H.__webglFramebuffer[j][Q],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else Mt(H.__webglFramebuffer[j],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);A(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let j=0,Q=it.length;j<Q;j++){let _t=it[j],Bt=i.get(_t),D=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(D,Bt.__webglTexture),fe(D,_t),Mt(H.__webglFramebuffer,P,_t,n.COLOR_ATTACHMENT0+j,D,0),A(_t)&&M(D)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,st.__webglTexture),fe(j,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)Mt(H.__webglFramebuffer[Q],P,T,n.COLOR_ATTACHMENT0,j,Q);else Mt(H.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,j,0);A(T)?M(j):T.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&de(P)}function V(P){let T=P.textures;for(let H=0,st=T.length;H<st;H++){let it=T[H];if(A(it)&&it.mipmapsAutoUpdate===!0){let pt=w(P),vt=i.get(it).__webglTexture;e.bindTexture(pt,vt),M(pt),e.unbindTexture()}}}let ei=[];function pe(P){if(P.samples>0){if(dt(P)===!1){let T=P.textures,H=P.width,st=P.height,it=n.COLOR_BUFFER_BIT,pt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=i.get(P),j=T.length>1;if(j)for(let _t=0;_t<T.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let _t=0;_t<T.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);let Bt=i.get(T[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Bt,0)}n.blitFramebuffer(0,0,H,st,0,0,H,st,it,n.NEAREST),l===!0&&(ei.length=0,ei.push(n.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ei.push(pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ei))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let _t=0;_t<T.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);let Bt=i.get(T[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,Bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Le(P){return Math.min(s.maxSamples,P.samples)}function dt(P){let T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Je(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Xt(P,T){let H=P.colorSpace,st=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==Pa&&H!==Ds&&(xe.getTransfer(H)===Ie?(st!==kn||it!==Xi)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",H)),T}function jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=tt,this.getTextureUnits=lt,this.setTextureUnits=St,this.setTexture2D=ft,this.setTexture2DArray=It,this.setTexture3D=Vt,this.setTextureCube=bt,this.rebindTextures=ge,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=dt,this.dispose=k}function _S(n,t){function e(i,s=Ds){let r,o=xe.getTransfer(s);if(i===Xi)return n.UNSIGNED_BYTE;if(i===Ch)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ld)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===od)return n.BYTE;if(i===ad)return n.SHORT;if(i===Jo)return n.UNSIGNED_SHORT;if(i===Eh)return n.INT;if(i===Vn)return n.UNSIGNED_INT;if(i===an)return n.FLOAT;if(i===zn)return n.HALF_FLOAT;if(i===hd)return n.ALPHA;if(i===ud)return n.RGB;if(i===kn)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===ls)return n.DEPTH_STENCIL;if(i===Ih)return n.RED;if(i===Ph)return n.RED_INTEGER;if(i===sr)return n.RG;if(i===Bh)return n.RG_INTEGER;if(i===Lh)return n.RGBA_INTEGER;if(i===dl||i===pl||i===ml||i===_l)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===dl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===dl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ml)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_l)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dh||i===Nh||i===Fh||i===Uh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Dh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oh||i===Vh||i===zh||i===kh||i===Gh||i===gl||i===Hh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oh||i===Vh)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===kh)return r.COMPRESSED_R11_EAC;if(i===Gh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===gl)return r.COMPRESSED_RG11_EAC;if(i===Hh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wh||i===qh||i===Xh||i===Yh||i===Jh||i===$h||i===Zh||i===Kh||i===jh||i===Qh||i===tu||i===eu||i===iu||i===nu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$h)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tu)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===eu)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===iu)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nu)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===su||i===ru||i===ou)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===su)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ru)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ou)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===au||i===lu||i===vl||i===cu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===au)return r.COMPRESSED_RED_RGTC1_EXT;if(i===lu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var gS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vS=`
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

}`,Od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new bn({vertexShader:gS,fragmentShader:vS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new Bs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vd=class extends ss{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,g=typeof XRWebGLBinding<"u",m=new Od,_={},y=e.getContextAttributes(),A=null,M=null,w=[],S=[],v=new gt,b=null,I=null,C=new Oi;C.viewport=new Ve;let R=new Oi;R.viewport=new Ve;let L=[C,R],B=new Ah,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ft=w[Z];return ft===void 0&&(ft=new zo,w[Z]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Z){let ft=w[Z];return ft===void 0&&(ft=new zo,w[Z]=ft),ft.getGripSpace()},this.getHand=function(Z){let ft=w[Z];return ft===void 0&&(ft=new zo,w[Z]=ft),ft.getHandSpace()};function N(Z){let ft=S.indexOf(Z.inputSource);if(ft===-1)return;let It=w[ft];It!==void 0&&(It.update(Z.inputSource,Z.frame,c||o),It.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",X);for(let Z=0;Z<w.length;Z++){let ft=S[Z];ft!==null&&(S[Z]=null,w[Z].disconnect(ft))}U=null,k=null,m.reset();for(let Z in _)delete _[Z];if(t.setRenderTarget(A),f=null,u=null,d=null,s=null,M=null,Ht.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",F),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Vt=null,bt=null;y.depth&&(bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=y.stencil?ls:ns,Vt=y.stencil?$r:Vn);let zt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new sn(u.textureWidth,u.textureHeight,{format:kn,type:Xi,depthTexture:new Ps(u.textureWidth,u.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let It={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new sn(f.framebufferWidth,f.framebufferHeight,{format:kn,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ht.setContext(s),Ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(Z){for(let ft=0;ft<Z.removed.length;ft++){let It=Z.removed[ft],Vt=S.indexOf(It);Vt>=0&&(S[Vt]=null,w[Vt].disconnect(It))}for(let ft=0;ft<Z.added.length;ft++){let It=Z.added[ft],Vt=S.indexOf(It);if(Vt===-1){for(let zt=0;zt<w.length;zt++)if(zt>=S.length){S.push(It),Vt=zt;break}else if(S[zt]===null){S[zt]=It,Vt=zt;break}if(Vt===-1)break}let bt=w[Vt];bt&&bt.connect(It)}}function G(Z,ft){ft===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ft.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ft=Z.near,It=Z.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(It=m.depthFar)),B.near=R.near=C.near=ft,B.far=R.far=C.far=It,(U!==B.near||k!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),U=B.near,k=B.far),B.layers.mask=Z.layers.mask|6,C.layers.mask=B.layers.mask&-5,R.layers.mask=B.layers.mask&-3;let Vt=Z.parent,bt=B.cameras;G(B,Vt);for(let zt=0;zt<bt.length;zt++)G(bt[zt],Vt);B.projectionMatrix.copy(C.projectionMatrix),B.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),tt(Z,B,Vt)};function tt(Z,ft,It){It===null?Z.matrix.copy(ft.matrixWorld):(Z.matrix.copy(It.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ft.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ft.projectionMatrix),Z.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Kc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(Z){return _[Z]};let lt=null;function St(Z,ft){if(h=ft.getViewerPose(c||o),p=ft,h!==null){let It=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Vt=!1;It.length!==B.cameras.length&&(B.cameras.length=0,Vt=!0);for(let Ft=0;Ft<It.length;Ft++){let fe=It[Ft],Me=null;if(f!==null)Me=f.getViewport(fe);else{let mt=d.getViewSubImage(u,fe);Me=mt.viewport,Ft===0&&(t.setRenderTargetTextures(M,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(M))}let nt=L[Ft];nt===void 0&&(nt=new Oi,nt.layers.enable(Ft),nt.viewport=new Ve,L[Ft]=nt),nt.matrix.fromArray(fe.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(fe.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Me.x,Me.y,Me.width,Me.height),Ft===0&&(B.matrix.copy(nt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Vt===!0&&B.cameras.push(nt)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=i.getBinding();let Ft=d.getDepthInformation(It[0]);Ft&&Ft.isValid&&Ft.texture&&m.init(Ft,s.renderState)}if(bt&&bt.includes("camera-access")&&g){t.state.unbindTexture(),d=i.getBinding();for(let Ft=0;Ft<It.length;Ft++){let fe=It[Ft].camera;if(fe){let Me=_[fe];Me||(Me=new Ya,_[fe]=Me);let nt=d.getCameraImage(fe);Me.sourceTexture=nt}}}}for(let It=0;It<w.length;It++){let Vt=S[It],bt=w[It];Vt!==null&&bt!==void 0&&bt.update(Vt,ft,c||o)}lt&&lt(Z,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),p=null}let Ht=new vg;Ht.setAnimationLoop(St),this.setAnimationLoop=function(Z){lt=Z},this.dispose=function(){}}},yS=new Te,Cg=new ie;Cg.set(-1,0,0,0,1,0,0,0,1);function xS(n,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function i(m,_){_.color.getRGB(m.fogColor.value,xd(n)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,y,A,M){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),d(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),u(m,_),_.isMeshPhysicalMaterial&&f(m,_,M)):_.isMeshMatcapMaterial?(r(m,_),p(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),g(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,y,A):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===Mi&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===Mi&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let y=t.get(_),A=y.envMap,M=y.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(yS.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Cg),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,y,A){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*y,m.scale.value=A*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function u(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function f(m,_,y){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Mi&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function g(m,_){let y=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bS(n,t,e,i){let s={},r={};function o(y,A){let M=A.program;i.uniformBlockBinding(y,M,s[y.id])}function a(y,A){let M=s[y.id];M===void 0&&(p(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));let w=A.program;i.updateUBOMapping(y,w);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let A=n.createBuffer(),M=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(y){let A=s[y.id],M=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let S=0,v=M.length;S<v;S++){let b=M[S];if(Array.isArray(b))for(let I=0,C=b.length;I<C;I++)h(b[I],S,I,w);else h(b,S,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,A,M,w){if(u(y,A,M,w)===!0){let S=y.__offset,v=y.value;if(Array.isArray(v)){let b=0;for(let I=0;I<v.length;I++){let C=v[I],R=g(C,!0);d(C,y.__data,b),b+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function d(y,A,M){typeof y=="number"||typeof y=="boolean"?A[M]=y:y.isMatrix3?(A[M]=y.elements[0],A[M+1]=y.elements[1],A[M+2]=y.elements[2],A[M+3]=0,A[M+4]=y.elements[3],A[M+5]=y.elements[4],A[M+6]=y.elements[5],A[M+7]=0,A[M+8]=y.elements[6],A[M+9]=y.elements[7],A[M+10]=y.elements[8],A[M+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-M),M):y.toArray(A,M)}function u(y,A,M,w){let S=y.value,v=A+"_"+M;if(Array.isArray(S)){w[v]===void 0&&(w[v]=[]);let b=w[v],I=!1;for(let C=0;C<S.length;C++)f(S[C],b,C)===!0&&(I=!0);return I}return f(S,w,v)}function f(y,A,M){if(A[M]===void 0)return typeof y=="number"||typeof y=="boolean"?A[M]=y:ArrayBuffer.isView(y)?A[M]=y.slice():A[M]=y.clone(),!0;{let w=A[M];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return A[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let A=y.uniforms,M=0,w=16;for(let v=0,b=A.length;v<b;v++){let I=Array.isArray(A[v])?A[v]:[A[v]];for(let C=0,R=I.length;C<R;C++){let L=I[C],B=Array.isArray(L.value)?L.value:[L.value],U=Array.isArray(A[v])||Array.isArray(L.value),k=M;for(let F=0,X=B.length;F<X;F++){let G=B[F],tt=g(G,U),lt=M%w,St=lt%tt.boundary,Ht=lt+St;M+=St,Ht!==0&&w-Ht<tt.storage&&(M+=w-Ht),F===0&&(k=M),M+=tt.storage}let N=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new N((M-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}let S=M%w;return S>0&&(M+=w-S),y.__size=M,y.__cache={},this}function g(y,A){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let A=y.target;A.removeEventListener("dispose",m),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function _(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:_}}var MS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cs=null;function AS(){return cs===null&&(cs=new Ga(MS,16,16,sr,zn),cs.name="DFG_LUT",cs.minFilter=Vi,cs.magFilter=Vi,cs.wrapS=es,cs.wrapT=es,cs.generateMipmaps=!1,cs.needsUpdate=!0),cs}var gu=class{constructor(t={}){let{canvas:e=V_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Xi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=f,m=new Set([Lh,Bh,Ph]),_=new Set([Xi,Vn,Jo,$r,Ch,Rh]),y=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,v=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=as,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,R=!1,L=null,B=null,U=null,k=null;this._outputColorSpace=Ui;let N=0,F=0,X=null,G=-1,tt=null,lt=new Ve,St=new Ve,Ht=null,Z=new qt(0),ft=0,It=e.width,Vt=e.height,bt=1,zt=null,Be=null,Ft=new Ve(0,0,It,Vt),fe=new Ve(0,0,It,Vt),Me=!1,nt=new Zs,mt=new eh,ut=!1,Pt=!1,Mt=new Te,re=new z,Ot=new Ve,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Se(){return X===null?bt:1}let V=i;function ei(E,O){return e.getContext(E,O)}let pe,Le,dt,Je,Xt,jt,P,T,H,st,it,pt,vt,j,Q,_t,Bt,D,K,rt,ht,At,wt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),V===null){let O="webgl2";if(V=ei(O,E),V===null)throw ei(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(E){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Jt("WebGLRenderer: "+E.message),E}function $t(){pe=new DM(V),pe.init(),ht=new _S(V,pe),Le=new AM(V,pe,t,ht),dt=new pS(V,pe),Le.reversedDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),B=V.createFramebuffer(),U=V.createFramebuffer(),k=V.createFramebuffer(),Je=new UM(V),Xt=new tS,jt=new mS(V,pe,dt,Xt,Le,ht,Je),P=new LM(C),T=new F0(V),At=new bM(V,T),H=new NM(V,T,Je,At),st=new VM(V,H,T,At,Je),D=new OM(V,Le,jt),Q=new SM(Xt),it=new QA(C,P,pe,Le,At,Q),pt=new xS(C,Xt),vt=new iS,j=new lS(pe),Bt=new xM(C,P,dt,st,p,l),_t=new dS(C,st,Le),wt=new bS(V,Je,Le,dt),K=new MM(V,pe,Je),rt=new FM(V,pe,Je),Je.programs=it.programs,C.capabilities=Le,C.extensions=pe,C.properties=Xt,C.renderLists=vt,C.shadowMap=_t,C.state=dt,C.info=Je}g!==Xi&&(I=new kM(g,e.width,e.height,a,s,r));let ot=new Vd(C,V);this.xr=ot,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let E=pe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=pe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(E){E===void 0||E===bt||(bt=E,this.setSize(It,Vt,!1))},this.getSize=function(E){return E.set(It,Vt)},this.setSize=function(E,O,J=!0){if(ot.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}It=E,Vt=O,e.width=Math.floor(E*bt),e.height=Math.floor(O*bt),J===!0&&(e.style.width=E+"px",e.style.height=O+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(It*bt,Vt*bt).floor()},this.setDrawingBufferSize=function(E,O,J){It=E,Vt=O,bt=J,e.width=Math.floor(E*J),e.height=Math.floor(O*J),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(g===Xi){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(lt)},this.getViewport=function(E){return E.copy(Ft)},this.setViewport=function(E,O,J,W){E.isVector4?Ft.set(E.x,E.y,E.z,E.w):Ft.set(E,O,J,W),dt.viewport(lt.copy(Ft).multiplyScalar(Se()).round())},this.getScissor=function(E){return E.copy(fe)},this.setScissor=function(E,O,J,W){E.isVector4?fe.set(E.x,E.y,E.z,E.w):fe.set(E,O,J,W),dt.scissor(St.copy(fe).multiplyScalar(Se()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(E){dt.setScissorTest(Me=E)},this.setOpaqueSort=function(E){zt=E},this.setTransparentSort=function(E){Be=E},this.getClearColor=function(E){return E.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,J=!0){let W=0;if(E){let q=!1;if(X!==null){let yt=X.texture.format;q=m.has(yt)}if(q){let yt=X.texture.type,Lt=_.has(yt),xt=Bt.getClearColor(),Rt=Bt.getClearAlpha(),kt=xt.r,Kt=xt.g,ve=xt.b;Lt?(y[0]=kt,y[1]=Kt,y[2]=ve,y[3]=Rt,V.clearBufferuiv(V.COLOR,0,y)):(A[0]=kt,A[1]=Kt,A[2]=ve,A[3]=Rt,V.clearBufferiv(V.COLOR,0,A))}else W|=V.COLOR_BUFFER_BIT}O&&(W|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&V.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),L=E},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),I!==null&&I.dispose(),Bt.dispose(),vt.dispose(),j.dispose(),jt.dispose(),Xt.dispose(),P.dispose(),st.dispose(),H.dispose(),At.dispose(),wt.dispose(),it.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Wd),ot.removeEventListener("sessionend",qd),hr.stop()};function le(E){E.preventDefault(),gd("WebGLRenderer: Context Lost."),R=!0}function Ut(){gd("WebGLRenderer: Context Restored."),R=!1;let E=Je.autoReset,O=_t.enabled,J=_t.autoUpdate,W=_t.needsUpdate,q=_t.type;$t(),Je.autoReset=E,_t.enabled=O,_t.autoUpdate=J,_t.needsUpdate=W,_t.type=q}function Tt(E){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ce(E){let O=E.target;O.removeEventListener("dispose",ce),ii(O)}function ii(E){Sn(E),Xt.remove(E)}function Sn(E){let O=Xt.get(E).programs;O!==void 0&&(O.forEach(function(J){it.releaseProgram(J)}),(E.isShaderMaterial||E.isNodeMaterial)&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,J,W,q,yt){O===null&&(O=de);let Lt=q.isMesh&&q.matrixWorld.determinantAffine()<0,xt=$g(E,O,J,W,q);dt.setMaterial(W,Lt);let Rt=J.index,kt=1;if(W.wireframe===!0){if(Rt=H.getWireframeAttribute(J),Rt===void 0)return;kt=2}let Kt=J.drawRange,ve=J.attributes.position,Nt=Kt.start*kt,me=(Kt.start+Kt.count)*kt;yt!==null&&(Nt=Math.max(Nt,yt.start*kt),me=Math.min(me,(yt.start+yt.count)*kt)),Rt!==null?(Nt=Math.max(Nt,0),me=Math.min(me,Rt.count)):ve!=null&&(Nt=Math.max(Nt,0),me=Math.min(me,ve.count));let $e=me-Nt;if($e<0||$e===1/0)return;At.setup(q,W,xt,J,Rt);let Ue,De=K;if(Rt!==null&&(Ue=T.get(Rt),De=rt,De.setIndex(Ue)),q.isMesh)W.wireframe===!0?(dt.setLineWidth(W.wireframeLinewidth*Se()),De.setMode(V.LINES)):De.setMode(V.TRIANGLES);else if(q.isLine){let wi=W.linewidth;wi===void 0&&(wi=1),dt.setLineWidth(wi*Se()),q.isLineSegments?De.setMode(V.LINES):q.isLineLoop?De.setMode(V.LINE_LOOP):De.setMode(V.LINE_STRIP)}else q.isPoints?De.setMode(V.POINTS):q.isSprite&&De.setMode(V.TRIANGLES);if(q.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))De.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let wi=q._multiDrawStarts,Dt=q._multiDrawCounts,Di=q._multiDrawCount,Ee=Rt?T.get(Rt).bytesPerElement:1,ur=Xt.get(W).currentProgram.getUniforms();for(let Ti=0;Ti<Di;Ti++)ur.setValue(V,"_gl_DrawID",Ti),De.render(wi[Ti]/Ee,Dt[Ti])}else if(q.isInstancedMesh)De.renderInstances(Nt,$e,q.count);else if(J.isInstancedBufferGeometry){let wi=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Dt=Math.min(J.instanceCount,wi);De.renderInstances(Nt,$e,Dt)}else De.render(Nt,$e)};function Hd(E,O,J,W){L!==null&&E.isNodeMaterial&&L.setObject(W,E),ut===!0&&Q.setState(E,J,!1),E.transparent===!0&&E.side===Mn&&E.forceSinglePass===!1?(E.side=Mi,E.needsUpdate=!0,ra(E,O,W),E.side=ir,E.needsUpdate=!0,ra(E,O,W),E.side=Mn):ra(E,O,W)}this.compile=function(E,O,J=null){J===null&&(J=E),L!==null&&L.renderStart(E,O,J),S=j.get(J),S.init(O),b.push(S),J.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),E!==J&&E.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),Pt=this.localClippingEnabled,ut=Q.init(this.clippingPlanes,Pt),ut===!0&&Q.setGlobalState(this.clippingPlanes,O),L!==null&&_t.render(S.state.shadowsArray,J,O);let W=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let yt=q.material;if(yt)if(Array.isArray(yt))for(let Lt=0;Lt<yt.length;Lt++){let xt=yt[Lt];Hd(xt,J,O,q),W.add(xt)}else Hd(yt,J,O,q),W.add(yt)}),S=b.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(E,O,J=null){let W=this.compile(E,O,J);return new Promise(q=>{function yt(){if(W.forEach(function(Lt){let Rt=Xt.get(Lt).currentProgram;(Rt===void 0||Rt.isReady())&&W.delete(Lt)}),W.size===0){q(E);return}setTimeout(yt,10)}pe.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let wu=null;function Yg(E){wu&&wu(E)}function Wd(){hr.stop()}function qd(){hr.start()}let hr=new vg;hr.setAnimationLoop(Yg),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(E){wu=E,ot.setAnimationLoop(E),E===null?hr.stop():hr.start()},ot.addEventListener("sessionstart",Wd),ot.addEventListener("sessionend",qd),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(E,O);let J=ot.enabled===!0&&ot.isPresenting===!0,W=I!==null&&(X===null||J)&&I.begin(C,X);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(O),O=ot.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,O,X),S=j.get(E,b.length),S.init(O),S.state.textureUnits=jt.getTextureUnits(),b.push(S),Mt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?mt.setFromArrayCamera(O):nt.setFromProjectionMatrix(Mt,yn,O.reversedDepth),Pt=this.localClippingEnabled,ut=Q.init(this.clippingPlanes,Pt),w=vt.get(E,v.length),w.init(),v.push(w),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Lt=C.xr.getDepthSensingMesh();Lt!==null&&Tu(Lt,O,-1/0,C.sortObjects)}Tu(E,O,0,C.sortObjects),w.finish(),L!==null&&L.updateLights(S.state.lightsArray),C.sortObjects===!0&&w.sort(zt,Be),ge=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ge&&Bt.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),ut===!0&&Q.beginShadows();let q=S.state.shadowsArray;if(_t.render(q,E,O),ut===!0&&Q.endShadows(),(W&&I.hasRenderPass())===!1){let Lt=w.opaque,xt=w.transmissive;if(S.setupLights(),O.isArrayCamera){let Rt=O.cameras;if(xt.length>0)for(let kt=0,Kt=Rt.length;kt<Kt;kt++){let ve=Rt[kt];Yd(Lt,xt,E,ve)}ge&&Bt.render(E);for(let kt=0,Kt=Rt.length;kt<Kt;kt++){let ve=Rt[kt];Xd(w,E,ve,ve.viewport)}}else xt.length>0&&Yd(Lt,xt,E,O),ge&&Bt.render(E),Xd(w,E,O)}X!==null&&F===0&&(jt.updateMultisampleRenderTarget(X),jt.updateRenderTargetMipmap(X)),W&&I.end(C),E.isScene===!0&&E.onAfterRender(C,E,O),At.resetDefaultState(),G=-1,tt=null,b.pop(),b.length>0?(S=b[b.length-1],jt.setTextureUnits(S.state.textureUnits),ut===!0&&Q.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,L!==null&&L.renderEnd()};function Tu(E,O,J,W){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Lt=O.isArrayCamera?mt:nt;if(!E.frustumCulled||E.intersectsFrustum(Lt)){W&&Ot.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Mt);let xt=st.update(E),Rt=E.material;Rt.visible&&w.push(E,xt,Rt,J,Ot.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Lt=O.isArrayCamera?mt:nt;if(!E.frustumCulled||E.intersectsFrustum(Lt)){let xt=st.update(E),Rt=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ot.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ot.copy(xt.boundingSphere.center)),Ot.applyMatrix4(E.matrixWorld).applyMatrix4(Mt)),Array.isArray(Rt)){let kt=xt.groups;for(let Kt=0,ve=kt.length;Kt<ve;Kt++){let Nt=kt[Kt],me=Rt[Nt.materialIndex];me&&me.visible&&w.push(E,xt,me,J,Ot.z,Nt,O)}}else Rt.visible&&w.push(E,xt,Rt,J,Ot.z,null,O)}}}let yt=E.children;for(let Lt=0,xt=yt.length;Lt<xt;Lt++)Tu(yt[Lt],O,J,W)}function Xd(E,O,J,W){let{opaque:q,transmissive:yt,transparent:Lt}=E;S.setupLightsView(J),ut===!0&&Q.setGlobalState(C.clippingPlanes,J),W&&dt.viewport(lt.copy(W)),q.length>0&&wl(q,O,J),yt.length>0&&wl(yt,O,J),Lt.length>0&&wl(Lt,O,J),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Yd(E,O,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Nt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new sn(1,1,{generateMipmaps:!0,type:Nt?zn:Xi,minFilter:Jr,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let yt=S.state.transmissionRenderTarget[W.id],Lt=W.viewport||lt;yt.setSize(Lt.z*C.transmissionResolutionScale,Lt.w*C.transmissionResolutionScale);let xt=C.getRenderTarget(),Rt=C.getActiveCubeFace(),kt=C.getActiveMipmapLevel();C.setRenderTarget(yt),C.getClearColor(Z),ft=C.getClearAlpha(),ft<1&&C.setClearColor(16777215,.5),C.clear(),ge&&Bt.render(J);let Kt=C.toneMapping;C.toneMapping=as;let ve=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),ut===!0&&Q.setGlobalState(C.clippingPlanes,W),wl(E,J,W),jt.updateMultisampleRenderTarget(yt),jt.updateRenderTargetMipmap(yt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let me=0,$e=O.length;me<$e;me++){let Ue=O[me],{object:De,geometry:wi,material:Dt,group:Di}=Ue;if(Dt.side===Mn&&De.layers.test(W.layers)){let Ee=Dt.side;Dt.side=Mi,Dt.needsUpdate=!0,Jd(De,J,W,wi,Dt,Di),Dt.side=Ee,Dt.needsUpdate=!0,Nt=!0}}Nt===!0&&(jt.updateMultisampleRenderTarget(yt),jt.updateRenderTargetMipmap(yt))}C.setRenderTarget(xt,Rt,kt),C.setClearColor(Z,ft),ve!==void 0&&(W.viewport=ve),C.toneMapping=Kt}function wl(E,O,J){let W=O.isScene===!0?O.overrideMaterial:null;for(let q=0,yt=E.length;q<yt;q++){let Lt=E[q],{object:xt,geometry:Rt,group:kt}=Lt,Kt=Lt.material;Kt.allowOverride===!0&&W!==null&&(Kt=W),xt.layers.test(J.layers)&&Jd(xt,O,J,Rt,Kt,kt)}}function Jd(E,O,J,W,q,yt){L!==null&&q.isNodeMaterial&&L.setObject(E,q),E.onBeforeRender(C,O,J,W,q,yt),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(C,O,J,W,E,yt),q.transparent===!0&&q.side===Mn&&q.forceSinglePass===!1?(q.side=Mi,q.needsUpdate=!0,C.renderBufferDirect(J,O,W,q,E,yt),q.side=ir,q.needsUpdate=!0,C.renderBufferDirect(J,O,W,q,E,yt),q.side=Mn):C.renderBufferDirect(J,O,W,q,E,yt),E.onAfterRender(C,O,J,W,q,yt)}function $d(E){let O=0;for(let J of E)J.texture!==null&&O++;return O}function ra(E,O,J){O.isScene!==!0&&(O=de);let W=Xt.get(E),q=S.state.lights,yt=S.state.shadowsArray,Lt=q.state.version,xt=it.getParameters(E,q.state,yt,O,J,S.state.lightProbeGridArray),Rt=it.getProgramCacheKey(xt),kt=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let Kt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=P.get(E.envMap||W.environment,Kt),W.envMapRotation=W.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,kt===void 0&&(E.addEventListener("dispose",ce),kt=new Map,W.programs=kt,W.programVariants=new Map);let ve=kt.get(Rt);if(ve!==void 0){if(W.currentProgram===ve&&W.lightsStateVersion===Lt)return Kd(E,xt),ve}else xt.uniforms=it.getUniforms(E),L!==null&&E.isNodeMaterial&&L.build(E,J,xt),E.onBeforeCompile(xt,C),ve=it.acquireProgram(xt,Rt),kt.set(Rt,ve),W.uniforms=xt.uniforms;let Nt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Nt.clippingPlanes=Q.uniform),Kd(E,xt),W.needsLights=Kg(E),W.lightsStateVersion=Lt,W.needsLights&&(Nt.ambientLightColor.value=q.state.ambient,Nt.sunLights.value=q.state.sun,Nt.sunLightShadows.value=q.state.sunShadow,Nt.directionalLights.value=q.state.directional,Nt.directionalLightShadows.value=q.state.directionalShadow,Nt.spotLights.value=q.state.spot,Nt.spotLightShadows.value=q.state.spotShadow,Nt.rectAreaLights.value=q.state.rectArea,Nt.ltc_1.value=q.state.rectAreaLTC1,Nt.ltc_2.value=q.state.rectAreaLTC2,Nt.pointLights.value=q.state.point,Nt.pointLightShadows.value=q.state.pointShadow,Nt.hemisphereLights.value=q.state.hemi,Nt.sunShadowMatrix.value=q.state.sunShadowMatrix,Nt.sunShadowCascade.value=q.state.sunShadowCascade,Nt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Nt.spotLightMatrix.value=q.state.spotLightMatrix,Nt.spotLightMap.value=q.state.spotLightMap,Nt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=$d(S.state.lightProbeGridArray),W.currentProgram=ve,W.uniformsList=null,ve}function Jg(E,O,J,W,q){let yt=Xt.get(E),Lt=yt.currentProgram.id+","+W+","+q,xt=yt.programVariants.get(Lt);return xt===void 0?(xt=ra(E,O,J),yt.programVariants.set(Lt,xt)):(yt.currentProgram=xt,yt.uniformsList=null,yt.outputColorSpace=W,yt.toneMapping=q),xt}function Zd(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Zo.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Kd(E,O){let J=Xt.get(E);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function $g(E,O,J,W,q){O.isScene!==!0&&(O=de),jt.resetTextureUnits();let yt=O.fog,Lt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,xt=X===null?C.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:xe.workingColorSpace,Rt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,kt=P.get(W.envMap||Lt,Rt),Kt=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ve=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Nt=!!J.morphAttributes.position,me=!!J.morphAttributes.normal,$e=!!J.morphAttributes.color,Ue=as;W.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ue=C.toneMapping);let De=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,wi=De!==void 0?De.length:0,Dt=Xt.get(W),Di=S.state.lights;if(ut===!0&&(Pt===!0||E!==tt)){let ze=E===tt&&W.id===G;Q.setState(W,E,ze)}let Ee=!1,ur=!1;W.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Di.state.version||q.isBatchedMesh&&Dt.batching===!1||!q.isBatchedMesh&&Dt.batching===!0||q.isBatchedMesh&&Dt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Dt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Dt.instancing===!1||!q.isInstancedMesh&&Dt.instancing===!0||q.isSkinnedMesh&&Dt.skinning===!1||!q.isSkinnedMesh&&Dt.skinning===!0||q.isInstancedMesh&&Dt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Dt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Dt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Dt.instancingMorph===!1&&q.morphTexture!==null||Dt.envMap!==kt||W.fog===!0&&Dt.fog!==yt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==Q.numPlanes||Dt.numIntersection!==Q.numIntersection)||Dt.vertexAlphas!==Kt||Dt.vertexTangents!==ve||Dt.morphTargets!==Nt||Dt.morphNormals!==me||Dt.morphColors!==$e||Dt.morphTargetsCount!==wi||Dt.numLightProbeGrids!==$d(S.state.lightProbeGridArray)?Ee=!0:(Dt.outputColorSpace!==xt||Dt.toneMapping!==Ue)&&(ur=!0):(Ee=!0,Dt.__version=W.version);let Ti=Dt.currentProgram;(Ee===!0||ur===!0)&&(Ti=ur===!0?Jg(W,O,q,xt,Ue):ra(W,O,q),L&&W.isNodeMaterial&&L.onUpdateProgram(W,Ti,Dt));let Tl=!1,Fs=!1,fr=!1,Ae=Ti.getUniforms(),mi=Dt.uniforms;if(dt.useProgram(Ti.program)&&(Tl=!0,Fs=!0,fr=!0),W.id!==G&&(G=W.id,Fs=!0),Tl||tt!==E){dt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ae.setValue(V,"projectionMatrix",E.projectionMatrix),Ae.setValue(V,"viewMatrix",E.matrixWorldInverse);let hi=Ae.map.cameraPosition;hi!==void 0&&hi.setValue(V,re.setFromMatrixPosition(E.matrixWorld)),Le.logarithmicDepthBuffer&&Ae.setValue(V,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ae.setValue(V,"isOrthographic",E.isOrthographicCamera===!0),tt!==E&&(tt=E,Fs=!0,fr=!0)}if(Dt.needsLights&&(Di.state.sunShadowMap.length>0&&Ae.setValue(V,"sunShadowMap",Di.state.sunShadowMap,jt),Di.state.directionalShadowMap.length>0&&Ae.setValue(V,"directionalShadowMap",Di.state.directionalShadowMap,jt),Di.state.spotShadowMap.length>0&&Ae.setValue(V,"spotShadowMap",Di.state.spotShadowMap,jt),Di.state.pointShadowMap.length>0&&Ae.setValue(V,"pointShadowMap",Di.state.pointShadowMap,jt)),q.isSkinnedMesh){Ae.setOptional(V,q,"bindMatrix"),Ae.setOptional(V,q,"bindMatrixInverse");let ze=q.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Ae.setValue(V,"boneTexture",ze.boneTexture,jt))}q.isBatchedMesh&&(Ae.setOptional(V,q,"batchingTexture"),Ae.setValue(V,"batchingTexture",q._matricesTexture,jt),Ae.setOptional(V,q,"batchingIdTexture"),Ae.setValue(V,"batchingIdTexture",q._indirectTexture,jt),Ae.setOptional(V,q,"batchingColorTexture"),q._colorsTexture!==null&&Ae.setValue(V,"batchingColorTexture",q._colorsTexture,jt));let wn=J.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&D.update(q,J,Ti),(Fs||Dt.receiveShadow!==q.receiveShadow)&&(Dt.receiveShadow=q.receiveShadow,Ae.setValue(V,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(mi.envMapIntensity.value=O.environmentIntensity),mi.dfgLUT!==void 0&&(mi.dfgLUT.value=AS()),Fs){if(Ae.setValue(V,"toneMappingExposure",C.toneMappingExposure),Dt.needsLights&&Zg(mi,fr),yt&&W.fog===!0&&pt.refreshFogUniforms(mi,yt),pt.refreshMaterialUniforms(mi,W,bt,Vt,S.state.transmissionRenderTarget[E.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let ze=M,hi=0;for(let Hn of S.state.lightProbeGridArray)Hn.texture!==null&&(ze.textures[hi]=Hn.texture,ze.min[hi]=Hn.boundingBox.min,ze.max[hi]=Hn.boundingBox.max,ze.resolution[hi]=Hn.resolution,ze.intensity[hi]=Hn.intensity,hi++);for(let Hn in ze)ze[Hn].length=hi;mi.probesSH.value=ze.textures,mi.probesMin.value=ze.min,mi.probesMax.value=ze.max,mi.probesResolution.value=ze.resolution,mi.probesIntensity.value=ze.intensity}Zo.upload(V,Zd(Dt),mi,jt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Zo.upload(V,Zd(Dt),mi,jt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ae.setValue(V,"center",q.center),Ae.setValue(V,"modelViewMatrix",q.modelViewMatrix),Ae.setValue(V,"normalMatrix",q.normalMatrix),Ae.setValue(V,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let ze=W.uniformsGroups;for(let hi=0,Hn=ze.length;hi<Hn;hi++){let Qd=ze[hi];wt.update(Qd,Ti),wt.bind(Qd,Ti)}}return Ti}function Zg(E,O){E.ambientLightColor.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Kg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(E,O,J){let W=Xt.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Xt.get(E.texture).__webglTexture=O,Xt.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let J=Xt.get(E);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,J=0){X=E,N=O,F=J;let W=null,q=!1,yt=!1;if(E){let xt=Xt.get(E);if(xt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(V.FRAMEBUFFER,xt.__webglFramebuffer),lt.copy(E.viewport),St.copy(E.scissor),Ht=E.scissorTest,dt.viewport(lt),dt.scissor(St),dt.setScissorTest(Ht),G=-1;return}else if(xt.__webglFramebuffer===void 0)jt.setupRenderTarget(E);else if(xt.__hasExternalTextures)jt.rebindTextures(E,Xt.get(E.texture).__webglTexture,Xt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Kt=E.depthTexture;if(xt.__boundDepthTexture!==Kt){if(Kt!==null&&Xt.has(Kt)&&(E.width!==Kt.image.width||E.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(E)}}let Rt=E.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(yt=!0);let kt=Xt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(kt[O])?W=kt[O][J]:W=kt[O],q=!0):E.samples>0&&jt.useMultisampledRTT(E)===!1?W=Xt.get(E).__webglMultisampledFramebuffer:Array.isArray(kt)?W=kt[J]:W=kt,lt.copy(E.viewport),St.copy(E.scissor),Ht=E.scissorTest}else lt.copy(Ft).multiplyScalar(bt).round(),St.copy(fe).multiplyScalar(bt).round(),Ht=Me;if(J!==0&&(W=B),dt.bindFramebuffer(V.FRAMEBUFFER,W)&&dt.drawBuffers(E,W),dt.viewport(lt),dt.scissor(St),dt.setScissorTest(Ht),q){let xt=Xt.get(E.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+O,xt.__webglTexture,J)}else if(yt){let xt=O;for(let Rt=0;Rt<E.textures.length;Rt++){let kt=Xt.get(E.textures[Rt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Rt,kt.__webglTexture,J,xt)}}else if(E!==null&&J!==0){let xt=Xt.get(E.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xt.__webglTexture,J)}G=-1};function jd(E){let O=Xt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=Le.textureFormatReadable(E.format),O.__typeReadable=Le.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,J,W,q,yt,Lt,xt=0){if(!(E&&E.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Lt!==void 0&&(Rt=Rt[Lt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let kt=dt.getBoundFramebuffer(V.READ_FRAMEBUFFER);dt.bindFramebuffer(V.READ_FRAMEBUFFER,Rt);try{let Kt=E.textures[xt],ve=Kt.format,Nt=Kt.type;E.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+xt);let me=jd(Kt);if(me.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-W&&J>=0&&J<=E.height-q&&V.readPixels(O,J,W,q,ht.convert(ve),ht.convert(Nt),yt)}finally{dt.bindFramebuffer(V.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(E,O,J,W,q,yt,Lt,xt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Lt!==void 0&&(Rt=Rt[Lt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(O>=0&&O<=E.width-W&&J>=0&&J<=E.height-q){let kt=dt.getBoundFramebuffer(V.READ_FRAMEBUFFER);dt.bindFramebuffer(V.READ_FRAMEBUFFER,Rt);let Kt=E.textures[xt],ve=Kt.format,Nt=Kt.type;E.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+xt);let me=jd(Kt);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,$e),V.bufferData(V.PIXEL_PACK_BUFFER,yt.byteLength,V.STREAM_READ),V.readPixels(O,J,W,q,ht.convert(ve),ht.convert(Nt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(V.READ_FRAMEBUFFER,kt);let Ue=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await k_(V,Ue,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,$e),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,yt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer($e),V.deleteSync(Ue),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,J=0){let W=Math.pow(2,-J),q=Math.floor(E.image.width*W),yt=Math.floor(E.image.height*W),Lt=O!==null?O.x:0,xt=O!==null?O.y:0;jt.setTexture2D(E,0),dt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,J,0,0,Lt,xt,q,yt),dt.unbindTexture()},this.copyTextureToTexture=function(E,O,J=null,W=null,q=0,yt=0){let Lt,xt,Rt,kt,Kt,ve,Nt,me,$e,Ue=E.isCompressedTexture?E.mipmaps[yt]:E.image;if(J!==null)Lt=J.max.x-J.min.x,xt=J.max.y-J.min.y,Rt=J.isBox3?J.max.z-J.min.z:1,kt=J.min.x,Kt=J.min.y,ve=J.isBox3?J.min.z:0;else{let Ae=Math.pow(2,-q);Lt=Math.floor(E.width*Ae),xt=Math.floor(E.height*Ae),E.isDataArrayTexture?Rt=Ue.depth:E.isData3DTexture?Rt=Math.floor(Ue.depth*Ae):Rt=1,kt=0,Kt=0,ve=0}W!==null?(Nt=W.x,me=W.y,$e=W.z):(Nt=0,me=0,$e=0);let De=ht.convert(O.format),wi=ht.convert(O.type),Dt;O.isData3DTexture?(jt.setTexture3D(O,0),Dt=V.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(jt.setTexture2DArray(O,0),Dt=V.TEXTURE_2D_ARRAY):(jt.setTexture2D(O,0),Dt=V.TEXTURE_2D),dt.activeTexture(V.TEXTURE0),dt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,O.flipY),dt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),dt.pixelStorei(V.UNPACK_ALIGNMENT,O.unpackAlignment);let Di=dt.getParameter(V.UNPACK_ROW_LENGTH),Ee=dt.getParameter(V.UNPACK_IMAGE_HEIGHT),ur=dt.getParameter(V.UNPACK_SKIP_PIXELS),Ti=dt.getParameter(V.UNPACK_SKIP_ROWS),Tl=dt.getParameter(V.UNPACK_SKIP_IMAGES);dt.pixelStorei(V.UNPACK_ROW_LENGTH,Ue.width),dt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ue.height),dt.pixelStorei(V.UNPACK_SKIP_PIXELS,kt),dt.pixelStorei(V.UNPACK_SKIP_ROWS,Kt),dt.pixelStorei(V.UNPACK_SKIP_IMAGES,ve);let Fs=E.isDataArrayTexture||E.isData3DTexture,fr=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let Ae=Xt.get(E),mi=Xt.get(O),wn=Xt.get(Ae.__renderTarget),ze=Xt.get(mi.__renderTarget);dt.bindFramebuffer(V.READ_FRAMEBUFFER,wn.__webglFramebuffer),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let hi=0;hi<Rt;hi++)Fs&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Xt.get(E).__webglTexture,q,ve+hi),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Xt.get(O).__webglTexture,yt,$e+hi)),V.blitFramebuffer(kt,Kt,kt+Lt,Kt+xt,Nt,me,Nt+Lt,me+xt,V.DEPTH_BUFFER_BIT,V.NEAREST);dt.bindFramebuffer(V.READ_FRAMEBUFFER,null),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||Xt.has(E)){let Ae=Xt.get(E),mi=Xt.get(O);dt.bindFramebuffer(V.READ_FRAMEBUFFER,U),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,k);for(let wn=0;wn<Rt;wn++)Fs?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ae.__webglTexture,q,ve+wn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ae.__webglTexture,q),fr?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,mi.__webglTexture,yt,$e+wn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,mi.__webglTexture,yt),q!==0?V.blitFramebuffer(kt,Kt,kt+Lt,Kt+xt,Nt,me,Nt+Lt,me+xt,V.COLOR_BUFFER_BIT,V.NEAREST):fr?V.copyTexSubImage3D(Dt,yt,Nt,me,$e+wn,kt,Kt,Lt,xt):V.copyTexSubImage2D(Dt,yt,Nt,me,kt,Kt,Lt,xt);dt.bindFramebuffer(V.READ_FRAMEBUFFER,null),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else fr?E.isDataTexture||E.isData3DTexture?V.texSubImage3D(Dt,yt,Nt,me,$e,Lt,xt,Rt,De,wi,Ue.data):O.isCompressedArrayTexture?V.compressedTexSubImage3D(Dt,yt,Nt,me,$e,Ue.width,Ue.height,Rt,De,Ue.data):V.texSubImage3D(Dt,yt,Nt,me,$e,Lt,xt,Rt,De,wi,Ue):E.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,yt,Nt,me,Lt,xt,De,wi,Ue.data):E.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,yt,Nt,me,Ue.width,Ue.height,De,Ue.data):V.texSubImage2D(V.TEXTURE_2D,yt,Nt,me,Lt,xt,De,wi,Ue);dt.pixelStorei(V.UNPACK_ROW_LENGTH,Di),dt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ee),dt.pixelStorei(V.UNPACK_SKIP_PIXELS,ur),dt.pixelStorei(V.UNPACK_SKIP_ROWS,Ti),dt.pixelStorei(V.UNPACK_SKIP_IMAGES,Tl),yt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&V.generateMipmap(Dt),dt.unbindTexture()},this.initRenderTarget=function(E){Xt.get(E).__webglFramebuffer===void 0&&jt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?jt.setTextureCube(E,0):E.isData3DTexture?jt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?jt.setTexture2DArray(E,0):jt.setTexture2D(E,0),dt.unbindTexture()},this.resetState=function(){N=0,F=0,X=null,dt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var SS={lista:{topp:"#3c86c0",midt:"#a9d0d8",hor:"#ffe3b0",sol:"#fff3cf",solPos:[.5,.13,-.8],taake:"#f1d9ad",lys:"#ffe9c2",lysPos:[10,17,13],lysK:2.5,him:"#cfe4f2",jord:"#8a7a4c",himK:1.7,mark:["#8fa845","#a6b354","#c7b765","#7c983f"],vei:["#c39a68","#b68c5b"],skrent:["#96613c","#734730","#4d3024"],aas:["#8fb0a4","#b5c7b5"],hav:"#4b93ab"},heia:{topp:"#5a6a9e",midt:"#c49aa6",hor:"#ffc58c",sol:"#ffe2ae",solPos:[-.5,.16,-.8],taake:"#e2ad8c",lys:"#ffd3a0",lysPos:[-9,15,14],lysK:2.5,him:"#c9c4ec",jord:"#6d4a3f",himK:1.6,mark:["#8f5566","#a9653c","#7d7b41","#97604e"],vei:["#b48e6a","#a5805e"],skrent:["#6a4f4a","#50393a","#36272c"],aas:["#7d6a8e","#ab8898"]},vidda:{topp:"#101f4a",midt:"#3f60a2",hor:"#f3b0a8",sol:"#ffd9c9",solPos:[.6,.03,-.8],taake:"#93a6d0",lys:"#ffd9d0",lysPos:[12,12,12],lysK:1.9,him:"#a9c0ff",jord:"#5a6ea6",himK:1.9,mark:["#e6edfb","#d3dff5","#f3f6fd","#c5d4f0"],vei:["#a8cdea","#96c0e4"],skrent:["#6d82ad","#4c5e8a","#303e64"],aas:["#7488bd","#8f9fcb"],nord:1,sno:1},maanen:{topp:"#020308",midt:"#05060f",hor:"#141626",sol:"#ffffff",solPos:[-.7,.5,-.6],taake:"#1a1b29",lys:"#ffffff",lysPos:[-13,12,12],lysK:4.3,him:"#7c88bd",jord:"#4a4a5c",himK:1.25,mark:["#aeabb3","#9895a0","#c3bfc3","#8a8794"],vei:["#8b88a0","#7e7b94"],skrent:["#66646f","#4b4a55","#32313c"],aas:["#4a4a58","#34343f"],stjerner:1}},KT=new Te,Ai=new bi,Qo=new qt,rr=n=>n.index?n.toNonIndexed():n,at={boks:rr(new Ks(1,1,1)),kjegle:rr(new Ja(.5,1,7)),ror:rr(new xn(.5,.5,1,8)),kon:rr(new xn(.34,.5,1,8)),stein:rr(new Wr(.5,0)),kule:rr(new Wr(.5,1))},Si=class{constructor(){this.p=[],this.f=[]}tri(t,e,i,s){this.p.push(...t,...e,...i);for(let r=0;r<3;r++)this.f.push(s.r,s.g,s.b)}form(t,e,i,s,r,o,a,l,c=0,h=0,d=0){return Ai.position.set(e,i,s),Ai.scale.set(r,o,a),Ai.rotation.set(d,h,c),Ai.updateMatrix(),this.geo(t,Ai.matrix,l),this}geo(t,e,i){let s=rr(t).attributes.position,r=new z;Qo.set(i);for(let o=0;o<s.count;o++)r.fromBufferAttribute(s,o).applyMatrix4(e),this.p.push(r.x,r.y,r.z),this.f.push(Qo.r,Qo.g,Qo.b);return this}ferdig(){let t=new vi;return t.setAttribute("position",new Bi(new Float32Array(this.p),3)),t.setAttribute("color",new Bi(new Float32Array(this.f),3)),t.computeVertexNormals(),t}},Gn=new js({vertexColors:!0,flatShading:!0}),Rg=new Is({vertexColors:!0}),wS=new js({color:"#bfe6f2",transparent:!0,opacity:.28,depthWrite:!1,side:Mn}),zd=(n,t)=>Math.sin(n*.21+t*.33)*.5+Math.sin(n*.09-t*.17+2)*.7+Math.sin(n*.47+t*.71+4)*.22;function TS(){let n=new nn,t=new nn,e={};n.add(t);let i="#13a89a",s="#fff1d2",r="#1d2730",o="#c8d0d4",a=(b,I,C=.045)=>{let R=new il(b,{depth:I,bevelEnabled:C>0,bevelSize:C,bevelThickness:C,bevelSegments:1,curveSegments:7});return R.translate(0,0,-I/2),R},l=new Si,c=new Te,h=new Gr,d=.56;h.moveTo(-1.76,-.12),h.lineTo(-1.76,.36),h.lineTo(.74,.36),h.quadraticCurveTo(1.5,.33,1.72,.16),h.lineTo(1.76,-.14),h.lineTo(xs+d*.93,-.2),h.absarc(xs,oc+.06,d,.75,Math.PI-.75,!1),h.lineTo(-xs+d*.73,-.24),h.absarc(-xs,oc+.06,d,.75,Math.PI-.75,!1),h.lineTo(-1.76,-.12),l.geo(a(h,1.36),c,i),l.form(at.boks,0,-.2,0,3.2,.14,1,r);for(let b of[-.735,.735])l.form(at.boks,-.1,.16,b,3.1,.07,.03,s);l.form(at.boks,1.83,-.12,0,.12,.16,1.5,o).form(at.boks,-1.83,-.12,0,.12,.14,1.5,o),l.form(at.boks,-1.2,.4,0,1,.04,1.2,"#0c6d65").form(at.boks,-1.2,.5,.69,1.12,.2,.07,i).form(at.boks,-1.2,.5,-.69,1.12,.2,.07,i).form(at.boks,-1.76,.5,0,.07,.2,1.4,i),l.form(at.boks,-1.33,.6,-.18,.5,.36,.62,"#b7824c").form(at.boks,-1.33,.6,-.18,.53,.06,.65,"#8a5c31").form(at.boks,-1,.52,.34,.22,.2,.34,"#d9a066");let u=new Gr;u.moveTo(-.62,.34),u.lineTo(-.58,1.25),u.lineTo(.3,1.25),u.lineTo(.8,.34),u.closePath();let f=new kr;f.moveTo(-.5,.46),f.lineTo(.62,.46),f.lineTo(.24,1.18),f.lineTo(-.48,1.18),f.closePath(),u.holes.push(f);for(let b of[-.64,.64]){let I=a(u,.06,0);I.translate(0,0,b),l.geo(I,c,i)}l.form(at.boks,-.13,1.3,0,1.06,.1,1.4,s).form(at.boks,-.6,.55,0,.06,.4,1.26,i).form(at.boks,.05,.4,0,1.2,.08,1.2,r),l.form(at.boks,-.4,.58,0,.12,.44,.5,"#5b3a2a").form(at.ror,.42,.62,.05,.34,.03,.34,r,1.1);let p=new Re(l.ferdig(),Gn);p.castShadow=!0,t.add(p);let g=new Si;for(let b of[-.5,.5])g.form(at.kule,1.7,.12,b,.16,.24,.24,"#fff6c9").form(at.boks,-1.8,.2,b*1.2,.05,.14,.14,"#ff3b30");t.add(new Re(g.ferdig(),Rg));let m=new Re(new Bs(1,1.2),wS);m.position.set(.56,.8,0),m.rotation.set(0,Math.PI/2,0),m.rotateX(-.55),t.add(m);let _=new Si;_.form(at.boks,0,0,0,.3,.36,.42,"#c8372d").form(at.boks,.2,.02,.2,.36,.1,.1,"#c8372d",-.1).form(at.boks,.2,.02,-.2,.36,.1,.1,"#c8372d",-.1);let y=new Re(_.ferdig(),Gn);y.position.set(-.16,.58,.16),t.add(y);let A=new Si;A.form(at.kule,0,0,0,.27,.28,.27,"#f1b98e").form(at.boks,.14,-.01,0,.05,.05,.05,"#e39f73").form(at.kule,0,.08,0,.3,.22,.3,"#27408b").form(at.boks,0,.045,0,.31,.06,.31,"#fff").form(at.kule,-.02,.2,0,.1,.1,.1,"#fff").form(at.boks,.13,.02,.07,.02,.04,.03,r).form(at.boks,.13,.02,-.07,.02,.04,.03,r);let M=e.hode=new Re(A.ferdig(),Gn);M.position.set(-.13,.9,.16),t.add(M);let w=(b,I)=>{let C=new Si;I(C);let R=new Re(C.ferdig(),Gn);R.castShadow=!0,t.add(R),e[b]=R};w("motor1",b=>b.form(at.boks,1.12,.4,0,.5,.14,.5,r).form(at.boks,1.36,.42,0,.05,.12,.42,o)),w("motor2",b=>b.form(at.ror,-.72,.85,.6,.09,1,.09,o).form(at.ror,-.72,.85,-.6,.09,1,.09,o).form(at.ror,-.74,1.38,.6,.11,.12,.11,r,.5).form(at.ror,-.74,1.38,-.6,.11,.12,.11,r,.5)),w("tank1",b=>b.form(at.boks,-.86,.66,.4,.2,.42,.34,"#d3222f").form(at.boks,-.86,.9,.4,.08,.06,.2,r)),w("tank2",b=>b.form(at.boks,-.86,.66,-.42,.2,.42,.34,"#d3222f").form(at.boks,-.86,.9,-.42,.08,.06,.2,r)),w("balanse1",b=>b.form(at.boks,-1.78,.86,0,.36,.05,1.5,s,.14).form(at.boks,-1.74,.7,.5,.06,.34,.05,r).form(at.boks,-1.74,.7,-.5,.06,.34,.05,r)),w("balanse2",b=>{b.form(at.boks,.3,1.4,0,.1,.1,1.2,r);for(let I of[-.42,-.14,.14,.42])b.form(at.kule,.36,1.46,I,.13,.2,.2,"#ffe58a")}),w("demping1",b=>{for(let I of[-xs,xs])for(let C of[-.5,.5])b.form(at.ror,I,-.12,C,.15,.42,.15,"#ffcf1a")});let S=(b,I)=>{let C=new Si,R=I?12:0,L=Qi*2,B=new xn(Qi,Qi,1,18);B.rotateX(Math.PI/2),C.form(B,0,0,0,1,1,b,"#20242a");for(let N=0;N<R;N++){let F=N/R*Math.PI*2;C.form(at.boks,Math.cos(F)*Qi*.98,Math.sin(F)*Qi*.98,0,.09,.11,b*1.04,"#2d3238",F)}let U=new xn(Qi*.6,Qi*.6,1,12);U.rotateX(Math.PI/2),C.form(U,0,0,0,1,1,b+.03,"#fff1d2");let k=new xn(.1,.1,1,8);k.rotateX(Math.PI/2),C.form(k,0,0,0,1,1,b+.08,"#d3222f");for(let N=0;N<5;N++){let F=N/5*Math.PI*2;C.form(at.boks,Math.cos(F)*.18,Math.sin(F)*.18,0,.05,.09,b+.05,"#20242a",F)}return C.ferdig()},v=[S(.27,0),S(.33,1),S(.42,1)];e.hjul=[];for(let b=0;b<2;b++){let I=new nn;for(let C of[-.72,.72]){let R=new Re(v[0],Gn);R.position.z=C,R.castShadow=!0,I.add(R)}n.add(I),e.hjul.push(I)}return n.utstyr=b=>{e.motor1.visible=b.motor>=3,e.motor2.visible=b.motor>=7,e.tank1.visible=b.tank>=3,e.tank2.visible=b.tank>=7,e.balanse1.visible=b.balanse>=3,e.balanse2.visible=b.balanse>=7,e.demping1.visible=b.demping>=3;let I=b.dekk>=7?2:b.dekk>=3?1:0;for(let C of e.hjul)for(let R of C.children)R.geometry=v[I]},n.sett=([b,I,C],R=0)=>{t.position.set(b[0],b[1],0),t.rotation.z=b[2],[I,C].forEach((L,B)=>{e.hjul[B].position.set(L[0],L[1],0),e.hjul[B].rotation.z=L[2]}),M.rotation.z=R,M.position.x=-.13-R*.12},n}function kd(n){let t=new Si;if(n===5){let e=new sl(.3,.13,6,16);t.form(e,0,0,0,1,1,.6,"#dfe6ea")}else{let e=n===10?.36:.46,i=new xn(e,e,.1,18);i.rotateX(Math.PI/2),t.form(i,0,0,0,1,1,1,n===10?"#f0b429":"#ffd84a");let s=new xn(e*.68,e*.68,.14,18);s.rotateX(Math.PI/2),t.form(s,0,0,0,1,1,1,n===10?"#d8961a":"#f5b31e"),t.form(at.boks,0,0,0,e*.22,e*.8,.2,"#fff3b8")}return t.ferdig()}function ES(){let n=new Si;return n.form(at.boks,0,0,0,.72,.86,.36,"#d3222f").form(at.boks,0,0,0,.5,.1,.4,"#fff1d2",.7).form(at.boks,0,0,0,.5,.1,.4,"#fff1d2",-.7).form(at.boks,-.08,.54,0,.4,.09,.12,"#8f1420").form(at.boks,.27,.52,0,.14,.2,.14,"#20242a"),n.ferdig()}var xu=class{constructor(t){this.r=new gu({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=qr,this.pr=Math.min(devicePixelRatio||1,2),this.r.setPixelRatio(this.pr),this.k=new Oi(36,1,1,900),this.k.position.set(0,6,16),this.se=new z,this.bil=TS(),this.myntG={5:kd(5),10:kd(10),20:kd(20)},this.kanneG=ES(),this.skilt=new Map,this.rolig=matchMedia("(prefers-reduced-motion:reduce)").matches;let e=new Si;for(let i=0;i<3;i++){let s=i/3*Math.PI*2;e.form(at.boks,Math.cos(s)*2.6,Math.sin(s)*2.6,0,5.2,.34,.1,"#ffffff",s)}e.form(at.kule,0,0,.1,.7,.7,.7,"#e8ecee"),this.rotorG=e.ferdig(),this.rist=0,this.fase=0,this.ms=16,this.nMs=0}stor(t,e){this.w=t,this.h=e,this.r.setSize(t,e,!1),this.k.aspect=t/e,this.k.updateProjectionMatrix()}verden(t,e,i){this.tur=t,this.T=t.T,this.P=SS[t.b.id];let s=this.P,r=new Ua;this.sc?.traverse(h=>{h.userData.egen&&h.geometry.dispose()}),this.sc=r,this.chunk=new Map,this.rekord=i,r.fog=new Fa(s.taake,60,190),this.himmel=new Re(new nl(500,24,16),new bn({side:Mi,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{a:{value:new qt(s.topp)},b:{value:new qt(s.midt)},c:{value:new qt(s.hor)},d:{value:new qt(s.sol)},s:{value:new z(...s.solPos).normalize()},n:{value:s.nord||0},t:{value:0}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 a,b,c,d,s;uniform float n,t;void main(){vec3 q=normalize(v);float y=max(q.y+.02,0.);vec3 k=mix(c,b,smoothstep(0.,.2,y));k=mix(k,a,smoothstep(.14,.62,y));float o=dot(q,s);k+=d*(smoothstep(.9988,.9993,o)*.9+pow(max(o,0.),26.)*.2*(1.-n*.6));
    if(n>.5){float f=q.x*5.+sin(q.x*7.+t*.12)*.6,h=.27+.05*sin(f*1.3+t*.1)+.03*sin(f*3.1);float e=smoothstep(0.,.02,y-h)*exp(-(y-h)*9.)*(.55+.45*sin(q.x*46.+sin(t*.4+q.x*9.)*2.));k+=vec3(.2,.95,.62)*e*.5+vec3(.45,.2,.8)*e*smoothstep(.05,.2,y-h)*.7;}
    gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`})),this.himmel.renderOrder=-10,this.himmel.frustumCulled=!1,r.add(this.himmel),r.add(new al(s.him,s.jord,s.himK));let o=this.sol=new hl(s.lys,s.lysK);o.castShadow=this.skygge!==!1,o.shadow.mapSize.set(1024,1024);let a=o.shadow.camera;a.left=-19,a.right=27,a.top=19,a.bottom=-19,a.near=1,a.far=70,o.shadow.bias=-.0015,r.add(o,o.target),this.bak=new nn,r.add(this.bak);let l=440;if(s.aas.forEach((h,d)=>{let u=-((s.hav?235:150)+d*(s.hav?60:95)),f=new Si,p=new qt(h),g=new qt(h).multiplyScalar(.9),m=y=>(d?21:10)*(.5+.5*Math.abs(Math.sin(y*Math.PI*2/l*3+d))*.9+.28*Math.sin(y*Math.PI*2/l*7+d*2)+.13*Math.sin(y*Math.PI*2/l*19)+(t.b.id==="lista"?-.28:0));for(let y=-l*1.5;y<l*1.5;y+=10){let A=m(y),M=m(y+10);f.tri([y,-60,u],[y+10,-60,u],[y+10,M,u],p),f.tri([y,-60,u],[y+10,M,u],[y,A,u],(y/10|0)%2?p:g)}let _=new Re(f.ferdig(),new Is({vertexColors:!0,fog:!1}));_.userData={egen:1,per:l},_.frustumCulled=!1,this.bak.add(_)}),s.hav){let h=new Re(new Bs(1400,150),new Is({color:s.hav,fog:!1}));h.rotation.x=-Math.PI/2,h.position.set(0,3.4,-161),h.userData.hav=1,this.bak.add(h)}if(s.stjerner){let d=new Float32Array(2100),u=vo(5);for(let y=0;y<700;y++){let A=u()*6.28,M=u()*.95+.02,w=Math.sqrt(1-M*M);d.set([Math.cos(A)*w*480,M*480,Math.sin(A)*w*480],y*3)}let f=new vi;f.setAttribute("position",new Bi(d,3)),this.himmel.add(new Go(f,new zr({color:"#fff",size:2,sizeAttenuation:!1,fog:!1,depthWrite:!1})));let p=new Si,g=new Wr(26,3),m=rr(g).attributes.position;for(let y=0;y<m.count;y+=3){let A=m.getX(y),M=m.getY(y),w=m.getZ(y),S=Math.sin(A*.16+1)+Math.sin(M*.21+A*.07)+Math.sin(w*.18+M*.1),v=new qt(Math.abs(M)>22?"#f4f8ff":S>.75?"#4f9a5b":S<-1.5?"#eaf2ff":"#2f6fc4");p.tri(...[0,1,2].map(b=>[m.getX(y+b),m.getY(y+b),m.getZ(y+b)]),v)}let _=new Re(p.ferdig(),new js({vertexColors:!0,flatShading:!0,fog:!1}));_.position.set(205,46,-400),this.himmel.add(_),this.jorda=_}if(s.sno){let d=new Float32Array(1260),u=vo(9);for(let p=0;p<420;p++)d.set([u()*70,u()*34,u()*40-28],p*3);let f=new vi;f.setAttribute("position",new Bi(d,3)),this.sno=new Go(f,new zr({color:"#fff",size:.13,transparent:!0,opacity:.85})),this.sno.frustumCulled=!1,r.add(this.sno)}else this.sno=null;r.add(this.bil),this.bil.utstyr(e),this.mynt={};for(let h of[5,10,20]){let d=new ko(this.myntG[h],Gn,60);d.instanceMatrix.setUsage(md),d.frustumCulled=!1,r.add(d),this.mynt[h]=d}this.kanner=[0,1,2].map(()=>{let h=new Re(this.kanneG,Gn);return h.castShadow=!0,r.add(h),h}),this.stov=new ko(at.stein,new js({flatShading:!0}),150),this.stov.frustumCulled=!1,r.add(this.stov),this.st=Array.from({length:150},()=>({l:0})),this.ns=0;for(let h=0;h<150;h++)this.stov.setColorAt(h,Qo.set("#fff"));let c=t.c.getPosition().x;for(let h=Math.floor((c-60)/Qe);h<=Math.floor((c+120)/Qe);h++)this.lagChunk(h);this.yb=this.T.h(c),this.ny=!0}flate(t,e,i){let s=this.T,r=Math.abs(e),o=Math.min(1,Math.max(0,(r-2)/26)),a=o*o*(3-2*o),l=s.h(t),c=l+(i-l)*a;return c+=zd(t,e)*Math.min(1,Math.max(0,(r-2.6)/9))*(this.tur.b.id==="heia"?1.7:1.2),c+Math.max(0,r-8)*.02}jevn(t){let e=0;for(let i=-4;i<=4;i++)e+=this.T.h(t+i*5);return e/9}lagChunk(t){let e=this.P,i=this.T,s=t*Qe,r=new Si,o=vo(t*7177+this.tur.b.seed*31),a=new nn;i.lag(s+Qe+40);let l=e.mark.map(w=>new qt(w)),c=e.vei.map(w=>new qt(w)),h=e.skrent.map(w=>new qt(w)),d=new qt,u=new Map,f=w=>{let S=u.get(w);return S===void 0&&u.set(w,S=this.jevn(w)),S},p=(w,S)=>this.flate(w,S,f(w)),g=w=>{let S=Math.floor(w/2)*2,v=(w-S)/2;return v?p(S,-3)*(1-v)+p(S+2,-3)*v:p(S,-3)},m=[[5.2,-26],[4.5,-9],[4.05,-3.2],[3.6,-.75],[3.35,0],[1.8,0],[-1.8,0],[-3,1]],_=[h[2],h[2],h[1],h[0],l[0],0,l[1]],y=(w,S)=>S[1]===1?g(w):i.h(w)+S[1]+(S[1]<-1?zd(w*3,S[0])*.5:0);for(let w=0;w<Qe/qi;w++){let S=s+w*qi,v=S+qi;for(let b=0;b<m.length-1;b++){let I=m[b],C=m[b+1],R=[S,y(S,I),I[0]],L=[v,y(v,I),I[0]],B=[v,y(v,C),C[0]],U=[S,y(S,C),C[0]],k=_[b]||c[Math.floor(S/1.5)+(b&1)&1],N=.94+o()*.1;r.tri(R,L,B,d.copy(k).multiplyScalar(N)),r.tri(R,B,U,d.copy(k).multiplyScalar(N*.985))}}let A=[-3,-5,-8,-12,-17,-24,-33,-45,-60,-80,-84];for(let w=s;w<s+Qe;w+=2)for(let S=0;S<A.length-1;S++){let v=A[S],b=A[S+1],I=(F,X)=>X===-84?p(F,-80)-40:p(F,X),C=[w,I(w,v),v],R=[w+2,I(w+2,v),v],L=[w+2,I(w+2,b),b],B=[w,I(w,b),b],U=Math.floor((zd(w*.8+30,v*1.4)+1.4)*1.5+o()*.8),k=l[Math.max(0,Math.min(3,U))],N=.95+o()*.09;r.tri(C,R,L,d.copy(k).multiplyScalar(N)),r.tri(C,L,B,d.copy(k).multiplyScalar(N*.98))}let M=new Re(r.ferdig(),Gn);M.receiveShadow=!0,M.userData.egen=1,a.add(M),this.pynt(a,s,o,p);for(let w=1;xo(w)<s+Qe;w++)xo(w)>=s&&this.settSkilt(a,xo(w),`Etappe ${w}`,xo(w)+" m");this.rekord>30&&this.rekord>=s&&this.rekord<s+Qe&&this.settSkilt(a,this.rekord,"Rekord",Math.floor(this.rekord)+" m",1),this.sc.add(a),this.chunk.set(t,a)}settSkilt(t,e,i,s,r){let o=i+s,a=this.skilt.get(o);if(!a){let u=document.createElement("canvas");u.width=320,u.height=176;let f=u.getContext("2d");f.fillStyle=r?"#d3222f":"#ffcf1a",f.beginPath(),f.roundRect(4,4,312,168,22),f.fill(),f.strokeStyle=r?"#fff":"#14161a",f.lineWidth=7,f.beginPath(),f.roundRect(14,14,292,148,14),f.stroke(),f.fillStyle=r?"#fff":"#14161a",f.textAlign="center",f.font="800 54px Overpass,sans-serif",f.fillText(i,160,80),f.font="700 46px Overpass,sans-serif",f.fillText(s,160,136),a=new qa(u),a.colorSpace=Ui,a.anisotropy=4,this.skilt.size>40&&this.skilt.clear(),this.skilt.set(o,a)}let l=this.T.h(e),c=new Si;for(let u of[-.8,.8])c.form(at.ror,e+u,l+1.1,-2.5,.1,3.4,.1,"#8b9399");c.form(at.boks,e,l+2.6,-2.47,2.36,1.32,.05,"#8b9399");let h=new Re(c.ferdig(),Gn);h.castShadow=!0,h.userData.egen=1;let d=new Re(new Bs(2.4,1.32),new Is({map:a,transparent:!0}));d.position.set(e,l+2.6,-2.42),d.userData.egen=1,t.add(h,d)}pynt(t,e,i,s){let r=this.tur.b.id,o=new Si,a=()=>e+i()*Qe,l=(p,g)=>-(p+i()**1.4*(g-p)),c=(p,g)=>p+i()*(g-p),h=(p,g)=>s(p,g),d=(p,g,m,_,y,A)=>{for(let M=0;M<p;M++){let w=a(),S=l(m,_),v=c(y,A);o.form(at.stein,w,h(w,S)+v*.12,S,v*c(.8,1.5),v*c(.6,1),v,g[i()*g.length|0],i()*3,i()*3,i())}},u=e<=0&&e+Qe>0;if(r==="lista"){d(9,["#a9a69a","#8f8d84","#bcb7a6"],3.6,40,.4,1.5);for(let p=0;p<46;p++){let g=a(),m=i()<.3?c(2.2,3.2):l(2.4,16),_=c(.25,.6);for(let y=0;y<3;y++)o.form(at.kjegle,g+c(-.14,.14),h(g,m)+_*.45,m+c(-.1,.1),.09,_*c(.8,1.3),.09,y?"#d8c878":"#b7b254",c(-.35,.35))}if(i()<.65)for(let p=e;p<e+Qe;p+=.8){let g=-7.5+Math.sin(p*.05)*1.2;o.form(at.stein,p,h(p,g)+.25,g,1,c(.6,.9),.7,i()<.5?"#9c9a90":"#b3afa2",i()*3,i()*3)}for(let p=0;p<3;p++)if(i()<.55){let g=a(),m=-c(26,56),_=i()<.5,y=c(3.4,4.6),A=h(g,m);o.form(at.boks,g,A+1.1,m,y,2.6,3,_?"#b33a2c":"#f7f3e6").form(at.boks,g-y*0,A+2.85,m+.8,y+.4,.14,2.2,"#4a4a50",0,0,.75).form(at.boks,g,A+2.85,m-.8,y+.4,.14,2.2,"#4a4a50",0,0,-.75).form(at.boks,g+y*.2,A+1.2,m+1.52,.6,.7,.06,_?"#fff":"#5b7f95").form(at.boks,g-y*.2,A+1,m+1.52,.7,1.5,.06,_?"#fff":"#2f6a55")}for(let p=0;p<2;p++)if(i()<.6){let g=a(),m=-c(52,76),_=h(g,m);o.form(at.kon,g,_+8,m,.9,17,.9,"#f4f6f6").form(at.boks,g,_+16.6,m+.2,.7,.7,1.6,"#e4e9ea");let y=new Re(this.rotorG,Gn);y.position.set(g,_+16.6,m+1.2),y.rotation.z=i()*6,y.userData.snurr=c(.8,1.3),t.add(y)}if(u||i()<.09){let p=u?34:a(),g=-50,m=h(p,g);o.form(at.kon,p,m+6,g,3.6,13,3.6,"#fffdf5").form(at.kon,p,m+6.6,g,3.15,2.6,3.15,"#d3222f").form(at.ror,p,m+12.9,g,3.4,.3,3.4,"#33373c").form(at.ror,p,m+13.9,g,1.7,1.8,1.7,"#ffe58a").form(at.kjegle,p,m+15.5,g,2.5,1.5,2.5,"#d3222f")}}else if(r==="heia"){let p=(m,_,y)=>{let A=h(m,_),M=["#2f5a4a","#386650","#274b43"][i()*3|0];o.form(at.ror,m,A+.3*y,_,.22*y,1*y,.22*y,"#5b4034");for(let w=0;w<4;w++)o.form(at.kjegle,m,A+(1.1+w*.85)*y,_,(2.1-w*.45)*y,1.35*y,(2.1-w*.45)*y,M,0,i()*3)},g=(m,_,y)=>{let A=h(m,_),M=c(-.12,.12);o.form(at.ror,m,A+1.2*y,_,.15*y,2.7*y,.15*y,"#f1ece2",M);let w=["#f0a63a","#e5862b","#f3c04e"];for(let S=0;S<3;S++)o.form(at.stein,m+c(-.18,.18)*y-M*2.2*y,A+(2.3+S*.5)*y,_+c(-.3,.3)*y,c(1.1,1.6)*y,c(1,1.4)*y,1.3*y,w[S],i()*3,i()*3)};for(let m=0;m<30;m++){let _=a(),y=l(6,70);i()<.62?p(_,y,c(.8,1.7)):g(_,y,c(.8,1.3))}d(12,["#857b80","#6f676e","#9a8f90"],3,30,.4,1.8);for(let m=0;m<60;m++){let _=a(),y=i()<.3?c(2.2,3.2):l(2.5,18),A=c(.2,.5);o.form(at.stein,_,h(_,y)+A*.2,y,A*1.5,A*.8,A*1.2,["#b0567f","#93466f","#c9743c","#d9a14a"][i()*4|0],i()*3,i()*3)}}else if(r==="vidda"){d(10,["#5d6b8c","#73819f","#4c5976"],3.4,40,.5,2);for(let p=Math.ceil(e/9)*9;p<e+Qe;p+=9)o.form(at.ror,p,h(p,-2.6)+.75,-2.6,.07,1.9,.07,"#c43a2e",.04).form(at.ror,p-.03,h(p,-2.6)+1.45,-2.6,.085,.22,.085,"#ffe58a",.04);for(let p=0;p<14;p++){let g=a(),m=l(5,50),_=c(.6,1.1),y=h(g,m);o.form(at.ror,g,y+.6*_,m,.09,1.5*_,.09,"#4b4c5e",c(-.25,.25));for(let A=0;A<4;A++)o.form(at.kjegle,g+c(-.4,.4)*_,y+(1.1+A*.18)*_,m,.05,c(.7,1.1)*_,.05,"#5a5b70",c(-1,1))}for(let p=0;p<16;p++){let g=a(),m=l(3.4,60),_=c(1,3.4);o.form(at.kule,g,h(g,m)-_*.1,m,_*1.8,_*.5,_,"#f2f6fe",0,i()*3)}if(u||i()<.35){let p=u?20:a(),g=-c(15,34),m=h(p,g);o.form(at.boks,p,m+.9,g,3.4,2.2,2.8,"#5a3324").form(at.boks,p,m+2.4,g+.75,3.9,.3,2.1,"#f5f8ff",0,0,.7).form(at.boks,p,m+2.4,g-.75,3.9,.3,2.1,"#e3ebfa",0,0,-.7).form(at.boks,p+1,m+2.9,g,.4,1,.4,"#3f4a63");let _=new Si;_.form(at.boks,p-.8,m+1.1,g+1.42,.7,.7,.06,"#ffc861").form(at.boks,p+.7,m+1.1,g+1.42,.7,.7,.06,"#ffc861"),t.add(new Re(_.ferdig(),Rg))}if(i()<.5){let p=a(),g=-c(5,10),m=h(p,g);for(let _=0;_<5;_++)o.form(at.stein,p+c(-.08,.08),m+.2+_*.32,g,1.3-_*.22,.42,1.2-_*.2,"#5d6b8c",0,i()*3)}}else{d(26,["#8d8b96","#a5a3ab","#6d6b77"],2.6,60,.3,2.2);for(let p=0;p<5;p++){let g=a(),m=-c(9,62),_=c(1.4,4.5);for(let y=0;y<13;y++){let A=y/13*6.283,M=g+Math.cos(A)*_,w=m+Math.sin(A)*_*.8;o.form(at.stein,M,h(M,w)+.05,w,_*.62,_*.26,_*.5,"#a9a7ae",0,-A)}o.form(at.ror,g,h(g,m)+.1,m,_*1.7,.5,_*1.36,"#5c5a66")}if(u||i()<.13){let p=u?17:a(),g=-c(9,14),m=h(p,g);o.form(at.ror,p,m+1.5,g,2.4,.9,2.4,"#e0b13a").form(at.kule,p,m+2.4,g,2,1.5,2,"#d9dde2").form(at.boks,p+.3,m+2.5,g+.95,.6,.5,.1,"#1d2730");for(let _=0;_<4;_++){let y=_*1.57+.78;o.form(at.ror,p+Math.cos(y)*1.4,m+.6,g+Math.sin(y)*1.4,.12,1.7,.12,"#c8d0d4",Math.cos(y)*.5,0,-Math.sin(y)*.5).form(at.ror,p+Math.cos(y)*1.8,m-.05,g+Math.sin(y)*1.8,.7,.12,.7,"#c8d0d4")}}if(u||i()<.2){let p=u?7:a(),g=-4.2,m=h(p,g);o.form(at.ror,p,m+1.2,g,.07,2.8,.07,"#e8ecee").form(at.boks,p+.75,m+2.1,g,1.4,.9,.04,"#d3222f").form(at.boks,p+.55,m+2.1,g,.24,.9,.05,"#fff").form(at.boks,p+.75,m+2.1,g,1.4,.24,.05,"#fff").form(at.boks,p+.55,m+2.1,g,.12,.9,.06,"#27408b").form(at.boks,p+.75,m+2.1,g,1.4,.12,.06,"#27408b")}}let f=new Re(o.ferdig(),Gn);f.castShadow=f.receiveShadow=!0,f.userData.egen=1,t.add(f)}puff(t,e,i,s,r,o,a,l,c=0){let h=this.st[this.ns=(this.ns+1)%150];Object.assign(h,{x:t,y:e,z:i,vx:s,vy:r,vz:(Math.random()-.5)*1.4,s:o,l:a,l0:a,g:c}),this.stov.setColorAt(this.ns,Qo.set(l)),this.stov.instanceColor.needsUpdate=!0}hendelse(t){let e=this.tur.c.getPosition(),i=Math.random;if(t.t==="mynt")for(let s=0;s<5;s++)this.puff(t.o.x,t.o.y,0,(i()-.5)*4+3,i()*4,.12,.45,"#ffe27a",6);if(t.t==="kanne")for(let s=0;s<9;s++)this.puff(t.o.x,t.o.y,0,(i()-.5)*6+3,i()*5,.16,.6,s%2?"#d3222f":"#fff1d2",7);if(t.t==="smell"){let s=Math.min(12,t.v*1.6|0);this.rist=Math.min(.5,this.rist+t.v*.018);for(let r=0;r<s;r++)this.puff(e.x+(i()-.5)*2.6,this.T.h(e.x)+.1,(i()-.5)*1.6,(i()-.5)*5,i()*2.4,.34,.7,this.P.vei[0],2)}if(t.t==="krasj"){this.rist=.7;for(let s=0;s<26;s++)this.puff(e.x+(i()-.5)*2,e.y,(i()-.5)*1.5,(i()-.5)*9,i()*7,.1+i()*.22,1.1,["#13a89a","#fff1d2","#20242a","#ffcf1a"][s%4],9)}if(t.t==="salto"||t.t==="perfekt"||t.t==="hjul")for(let s=0;s<16;s++)this.puff(e.x,e.y+1,0,(i()-.5)*8+3,3+i()*5,.13,1,["#ffcf1a","#13a89a","#fff","#d3222f"][s%4],9)}tegn(t,e,i,s,r){let o=this.T,a=this.tur,l=this.k,c=a.pos(e),[h,d,u]=c[0],f=a.c.getLinearVelocity(),p=this.P;this.fase+=t;let g=(f.x-(this.vx??f.x))/Math.max(t,.004);this.vx=f.x,this.nikk=(this.nikk||0)+(Math.max(-.6,Math.min(.6,g*.03))+(a.krasj?.5*Math.sin(this.fase*30)*Math.max(0,1-a.krasj):0)-(this.nikk||0))*Math.min(1,t*9),this.bil.sett(c,this.nikk);let m=this.w/this.h,_=Math.tan(l.fov*Math.PI/360),y,A,M,w,S;if(i==="garasje"){let N=Math.sin(this.fase*.22)*.5;y=m<1?9.5/(2*_*m)*.72:13.5,A=h,M=d+.1,w=Math.sin(.55+N*.5)*y*.72,S=y*.2,y*=.94,r&&l.setViewOffset(this.w,this.h,this.w/2-r[0],this.h/2-r[1],this.w,this.h)}else{l.clearViewOffset();let N=Math.min(1,Math.max(0,Math.hypot(f.x,f.y)-5)/17),F=Math.min(1,Math.max(0,d-o.h(h)-1.5)/7);this.zoom=(this.zoom??0)+(N*.32+F*.38-(this.zoom??0))*Math.min(1,t*1.6),y=(m<1?Math.max(17,11.5/(2*_*m)):15)*(1+this.zoom);let X=2*_*y*m;A=h+X*.2,M=d*.75+o.h(h+4)*.25+(m<1?y*.06:y*.085),w=-y*.2,S=y*.17}let v=this.ny||i==="garasje"?1:Math.min(1,t*7),b=this.ny||i==="garasje"?1:Math.min(1,t*14);this.ny&&(this.se.set(A,M,0),this.kd=y),this.ny=!1,this.se.x+=(A-this.se.x)*b,this.se.y+=(M-this.se.y)*v,this.kd=y,this.rist=this.rolig?0:Math.max(0,this.rist-t*1.4);let I=this.rist*this.rist*1.6,C=this.fase*47;l.position.set(this.se.x+w+Math.sin(C)*I,this.se.y+S+Math.cos(C*1.3)*I,y),l.lookAt(this.se.x+(i==="garasje"?0:w*0),this.se.y,0),this.sc.fog.near=y+38,this.sc.fog.far=y+165,this.himmel.position.copy(l.position),this.himmel.material.uniforms.t.value=this.fase,this.yb+=(d-this.yb)*Math.min(1,t*.5);for(let N of this.bak.children)N.userData.per?N.position.x=Math.round(l.position.x/N.userData.per)*N.userData.per:N.position.x=l.position.x;this.bak.position.y=this.yb-4,this.jorda&&(this.jorda.rotation.y+=t*.02);let R=p.lysPos;this.sol.position.set(h+4+R[0],d+R[1],R[2]),this.sol.target.position.set(h+4,d,0);let L=Math.floor((h-62)/Qe),B=Math.floor((h+135)/Qe);for(let N=L;N<=B;N++)if(!this.chunk.has(N)){this.lagChunk(N);break}for(let[N,F]of this.chunk)if(N<L-1||N>B+2)this.sc.remove(F),F.traverse(X=>{X.userData.egen&&X.geometry.dispose()}),this.chunk.delete(N);else for(let X of F.children)X.userData.snurr&&(X.rotation.z-=t*X.userData.snurr);if(this.sno){let N=this.sno.geometry.attributes.position,F=this.se.x-35,X=this.se.y-14;for(let G=0;G<N.count;G++){let tt=N.getX(G)-t*(2.2+G%5*.4),lt=N.getY(G)-t*(1.5+G%7*.2);tt=F+((tt-F)%70+70)%70,lt=X+((lt-X)%34+34)%34,N.setXY(G,tt,lt)}N.needsUpdate=!0}let U={5:0,10:0,20:0};if(i!=="garasje")for(let N of o.mynter)!N.tatt&&N.x>h-26&&N.x<h+75&&U[N.v]<60&&(Ai.position.set(N.x,N.y+Math.sin(this.fase*2.4+N.x*.6)*.07,0),Ai.rotation.set(0,this.fase*2.2+N.x*.35,0),Ai.scale.setScalar(1),Ai.updateMatrix(),this.mynt[N.v].setMatrixAt(U[N.v]++,Ai.matrix));for(let N of[5,10,20])this.mynt[N].count=U[N],this.mynt[N].instanceMatrix.needsUpdate=!0;let k=i==="garasje"?[]:o.kanner.filter(N=>!N.tatt&&N.x>h-26&&N.x<h+90);if(this.kanner.forEach((N,F)=>{let X=k[F];N.visible=!!X,X&&(N.position.set(X.x,X.y+.1+Math.sin(this.fase*2.6)*.1,0),N.rotation.set(0,Math.sin(this.fase*1.4)*.5,.08))}),i!=="garasje"&&t>0){let N=Math.abs(f.x);for(let[F,X]of[[1,a.hb],[2,a.hf]]){let G=Math.abs(X.getAngularVelocity()*Qi+f.x);X.k>0&&(s.gass||s.brems||N>9)&&Math.random()<t*(G*5+N*.7)&&this.puff(c[F][0]-.2,c[F][1]-Qi+.06,Math.random()<.5?-.7:.7,-Math.random()*2-G*.12*Math.sign(f.x||1),Math.random()*1.7,.17+Math.random()*.17,.55,p.vei[Math.random()*2|0],1.5)}s.gass&&!a.krasj&&a.bensin>0&&Math.random()<t*13&&this.puff(h-1.9*Math.cos(u),d-1.9*Math.sin(u)-.2,.4,f.x*.6-1.5,.7,.13,.5,"#6d7278",-1)}for(let N=0;N<150;N++){let F=this.st[N];if(F.l>0){F.l-=t,F.vy-=F.g*t,F.x+=F.vx*t,F.y+=F.vy*t,F.z+=F.vz*t;let X=o.h(F.x)+.04;F.y<X&&(F.y=X,F.vy*=-.3,F.vx*=.6);let G=F.s*2*Math.min(1,F.l/F.l0*1.6);Ai.position.set(F.x,F.y,F.z),Ai.scale.setScalar(Math.max(.001,G)),Ai.rotation.set(F.l*4,F.l*3,N)}else Ai.position.set(0,-999,0),Ai.scale.setScalar(.001);Ai.updateMatrix(),this.stov.setMatrixAt(N,Ai.matrix)}this.stov.instanceMatrix.needsUpdate=!0,this.r.render(this.sc,l)}maal(t){t>100||(this.ms+=(t-this.ms)*.04,++this.nMs>110&&(this.ms>23&&(this.pr>1||this.sol.castShadow)&&(this.pr>1?(this.pr=Math.max(1,this.pr-.4),this.r.setPixelRatio(this.pr),this.r.setSize(this.w,this.h,!1)):(this.sol.castShadow=!1,this.skygge=!1),this.ms=16),this.nMs=0))}};var se=n=>document.getElementById(n),Kr=n=>Math.floor(n).toLocaleString("nb-NO").replace(/\u00a0|\u202f/g," "),ar=n=>Kr(n)+" kr",Au=new URLSearchParams(location.search).has("test"),Dg=Au?"kneika-test":"kneika1",Wt={kr:Au?5e5:0,niv:Object.fromEntries(lc.map(n=>[n.id,0])),eier:["lista"],rek:{},bane:"lista",lyd:1,hint:0};try{let n=JSON.parse(localStorage.getItem(Dg));n&&n.niv&&(Wt={...Wt,...n,niv:{...Wt.niv,...n.niv}})}catch{}var na=()=>{try{localStorage.setItem(Dg,JSON.stringify(Wt))}catch{}};se("test").hidden=!Au;var Ns,ue,ti="garasje",ln={gass:!1,brems:!1,vipp:0},Ml=0,Ig=0;var He={};try{Ns=new xu(se("lerret"))}catch(n){console.error(n),se("garasje").hidden=!0,document.body.insertAdjacentHTML("beforeend",'<div id="feil">Spillet trenger 3D-grafikk (WebGL), og nettleseren din har det sl\xE5tt av. Pr\xF8v en annen nettleser.</div>')}var Al=()=>ac.find(n=>n.id===Wt.bane)||ac[0],Fe,ea,ta,bu,Ng;function jr(){if(Wt.lyd)try{if(!Fe){Fe=new(window.AudioContext||window.webkitAudioContext),bu=Fe.createGain(),bu.gain.value=0,ta=Fe.createBiquadFilter(),ta.type="lowpass",ta.frequency.value=500,ea=[Fe.createOscillator(),Fe.createOscillator()],ea[0].type="sawtooth",ea[1].type="square",ea.forEach(i=>{i.connect(ta),i.start()}),ta.connect(bu).connect(Fe.destination);let n=Fe.sampleRate*.5,t=Fe.createBuffer(1,n,Fe.sampleRate),e=t.getChannelData(0);for(let i=0;i<n;i++)e[i]=Math.random()*2-1;Ng=t}Fe.state!=="running"&&Fe.resume()}catch{}}function An(n,t,e,i="triangle",s=.1,r=0){if(!Wt.lyd||!Fe)return;let o=Fe.currentTime+r,a=Fe.createOscillator(),l=Fe.createGain();a.type=i,a.frequency.setValueAtTime(n,o),a.frequency.exponentialRampToValueAtTime(t,o+e),l.gain.setValueAtTime(s,o),l.gain.exponentialRampToValueAtTime(.001,o+e),a.connect(l).connect(Fe.destination),a.start(o),a.stop(o+e)}function Pg(n,t=240,e=.22){if(!Wt.lyd||!Fe)return;let i=Fe.createBufferSource(),s=Fe.createBiquadFilter(),r=Fe.createGain(),o=Fe.currentTime;i.buffer=Ng,s.type="lowpass",s.frequency.value=t,r.gain.setValueAtTime(n,o),r.gain.exponentialRampToValueAtTime(.001,o+e),i.connect(s).connect(r).connect(Fe.destination),i.start(),i.stop(o+e)}function CS(){if(!Fe)return;let n=ti==="kjor"&&Wt.lyd&&ue&&!ue.krasj&&ue.bensin>0,t=n?Math.min(1,Math.abs(ue.hb.getAngularVelocity())/62):0,e=44+t*120+(ln.gass?12:0),i=Fe.currentTime;ea[0].frequency.setTargetAtTime(e,i,.06),ea[1].frequency.setTargetAtTime(e*.503,i,.06),ta.frequency.setTargetAtTime(260+t*900+(ln.gass?420:0),i,.08),bu.gain.setTargetAtTime(n?ln.gass?.075:.04:0,i,.07)}var Bg=n=>{try{navigator.vibrate?.(n)}catch{}};function Mu(){ue=new rc(Al(),Wt.niv),Ml=0,Ns.verden(ue,Wt.niv,Wt.rek[Wt.bane]||0);for(let n=0;n<50;n++)ue.steg(!1,!1);ue.bensin=1,ue.t=0}function Fg(){ti="garasje",Sl("garasje"),Wt.eier.includes(Wt.bane)||(Wt.bane="lista"),Mu(),Su(),document.querySelector(".skilt[aria-pressed=true]")?.scrollIntoView({block:"nearest",inline:"center"})}function Sl(...n){for(let t of["garasje","kjor","stopp","slutt"])se(t).hidden=!n.includes(t)}function Su(){se("kr").textContent=ar(Wt.kr),se("baner").innerHTML=ac.map(e=>{let i=Wt.eier.includes(e.id);return`<button class="skilt ${i?"":"laast"}" data-b="${e.id}" aria-pressed="${e.id===Wt.bane}"><b>${e.navn}</b><small>${i?Wt.rek[e.id]?"Rekord "+Kr(Wt.rek[e.id])+" m":"Ikke kj\xF8rt enn\xE5":"Koster "+ar(e.pris)}</small></button>`}).join(""),se("deler").innerHTML=lc.map(e=>{let i=Wt.niv[e.id],s=rf(e,i);return`<div class="del"><div class="n">${e.navn}<span>${e.tekst}</span></div><div class="midt" role="img" aria-label="Niv\xE5 ${i} av ${yo}">${Array.from({length:yo},(r,o)=>`<i class="${o<i?"paa":""}"></i>`).join("")}</div><button class="kjop" data-d="${e.id}" ${i>=yo||s>Wt.kr?"disabled":""} aria-label="Kj\xF8p ${e.navn}">${i>=yo?"Maks":ar(s)}</button></div>`}).join("");let n=Al(),t=Wt.eier.includes(n.id);se("start").textContent=t?`Kj\xF8r ${n.navn}`:`Kj\xF8p ${n.navn}, ${ar(n.pris)}`,se("start").disabled=!t&&Wt.kr<n.pris}se("baner").onclick=n=>{let t=n.target.closest("[data-b]");if(!t||t.dataset.b===Wt.bane)return;Wt.bane=t.dataset.b;let e=se("baner"),i=e.scrollLeft,s=e.scrollTop;Mu(),Su(),e.scrollLeft=i,e.scrollTop=s,e.querySelector(`[data-b=${Wt.bane}]`).focus({preventScroll:!0})};se("deler").onclick=n=>{let t=n.target.closest("[data-d]");if(!t||t.disabled)return;jr();let e=lc.find(r=>r.id===t.dataset.d),i=rf(e,Wt.niv[e.id]);if(i>Wt.kr)return;Wt.kr-=i,Wt.niv[e.id]++,na();let s=se("deler").scrollTop;Su(),se("deler").scrollTop=s,se("deler").querySelector(`[data-d=${e.id}]`).focus({preventScroll:!0}),Ns.bil.utstyr(Wt.niv),An(330,660,.12,"square",.04),An(660,990,.16,"square",.04,.09)};se("start").onclick=()=>{jr();let n=Al();if(!Wt.eier.includes(n.id)){if(Wt.kr<n.pris)return;Wt.kr-=n.pris,Wt.eier.push(n.id),na(),Su(),An(392,784,.3,"square",.05);return}Ug()};function Ug(){jr(),ti!=="garasje"||(ue=null),Mu(),na(),ti="kjor",ln.gass=ln.brems=!1,lr.clear(),sa.clear(),cr(),He={},se("kombo").hidden=!0,se("pop").textContent="",Wt.hint<3&&(Wt.hint++,na(),or(matchMedia("(hover:hover) and (pointer:fine)").matches?"Pil opp gir gass, venstre og h\xF8yre vipper bilen":"Venstre tommel vipper, h\xF8yre tommel kj\xF8rer",0,4500)),Sl("kjor"),se("rek").textContent=Wt.rek[Wt.bane]?`Rekord ${Kr(Wt.rek[Wt.bane])} m`:Al().navn,document.activeElement?.blur?.()}function or(n,t,e=1900){let i=document.createElement("div");if(i.textContent=n,t){let r=document.createElement("em");r.textContent="+"+ar(t),i.append(r)}let s=se("pop");for(s.append(i);s.children.length>(innerHeight<460?2:3);)s.firstChild.remove();i.style.animationDuration=e+"ms",setTimeout(()=>i.remove(),e)}var RS=["","","Dobbel ","Trippel ","Firedobbel "];function IS(){for(let n of ue.hend){if(Ns.hendelse(n),n.t==="mynt"){He.my=ue.t-(He.mt||-9)<.5?(He.my||0)+1:0,He.mt=ue.t;let t=880*2**(Math.min(He.my,9)/12);An(t,t*1.5,.12,"square",.035)}if(n.t==="kanne"&&(or("Full tank"),An(260,520,.28,"triangle",.13)),n.t==="salto"){{let t=(RS[n.n]??n.n+"x ")+(n.fram?"forlengs salto":"baklengs salto");or(t[0].toUpperCase()+t.slice(1),n.kr)}for(let t=0;t<4;t++)An(440*2**(t*4/12),440*2**(t*4/12),.16,"square",.04,t*.07)}if(n.t==="luft"&&or(`${n.s.toFixed(1).replace(".",",")} s i lufta`,n.kr),n.t==="perfekt"&&or("Landet p\xE5 alle fire",n.kr),n.t==="hjul"&&(or(`${Math.round(n.m)} m p\xE5 ${n.type==="bak"?"bakhjulene":"forhjulene"}`,n.kr),An(392,587,.18,"square",.045)),n.x>1&&n.x!==He.kx){He.kx=n.x;for(let t=0;t<2;t++)An(523*2**((n.x*2+t*4)/12),523*2**((n.x*2+t*4)/12),.12,"square",.045,.12+t*.08)}n.t==="etappe"&&(or(`Etappe ${n.n}`,n.kr),An(523,523,.12,"square",.05),An(784,784,.22,"square",.05,.11)),n.t==="smell"&&(Pg(Math.min(.5,n.v*.06),200+n.v*20),n.v>6&&Bg(25)),n.t==="krasj"&&(Pg(.7,1500,.5),An(150,40,.5,"sawtooth",.12),Bg([70,40,90])),n.t==="tom"&&or("Tom tank"),n.t==="slutt"&&Og()}ue.hend.length=0}function Og(){if(ti==="slutt")return;ti="slutt";let n=Math.floor(ue.maks),t=Wt.rek[Wt.bane]||0,e=n>t&&n>20;e&&(Wt.rek[Wt.bane]=n),Wt.kr+=ue.kr,na(),se("sH").textContent=ue.aarsak==="tak"?"Taket i bakken":ue.aarsak==="tom"?"Tom tank":"Turen er avsluttet",se("sP").textContent=`${Al().navn}, ${Kr(n)} m. ${e?t?`Ny rekord, ${Kr(n-t)} m lenger enn sist.`:"F\xF8rste rekord er satt.":`Rekorden er ${Kr(t)} m.`}`;let i=ue.sum;se("sL").innerHTML=[["Avstand",i.avstand],["Mynter",i.mynter],[ue.bestKombo>1?`Triks (beste kombo \xD7${ue.bestKombo})`:"Triks",i.triks],["Etapper",i.etapper]].map(([s,r])=>`<dt>${s}</dt><dd>${ar(r)}</dd>`).join("")+`<dt class="sum">Tjent</dt><dd class="sum">${ar(ue.kr)}</dd>`,Sl("kjor","slutt"),se("igjen").focus({preventScroll:!0})}se("igjen").onclick=Ug;se("tilG").onclick=Fg;var Vg=()=>se("lyd").textContent=Wt.lyd?"Sl\xE5 av lyden":"Sl\xE5 p\xE5 lyden";function Gd(){ti==="kjor"&&(ti="pause",lr.clear(),sa.clear(),cr(),Vg(),Sl("kjor","stopp"),se("fortsett").focus({preventScroll:!0}))}function zg(){ti="kjor",Sl("kjor"),jr(),document.activeElement?.blur?.()}se("pause").onclick=Gd;se("fortsett").onclick=zg;se("avslutt").onclick=()=>{ue.slutt(),ue.hend.length=0,Og()};se("lyd").onclick=()=>{Wt.lyd=Wt.lyd?0:1,na(),Vg(),jr()};document.addEventListener("visibilitychange",()=>{document.hidden?(Gd(),Fe?.suspend?.()):Wt.lyd&&Fe?.resume?.()});var lr=new Map,sa=new Set,ia=se("soner"),kg=[["v","pV"],["h","pH"],["b","pB"],["g","pG"]];function cr(){let n=new Set([...lr.values(),...sa]);ln.gass=n.has("g"),ln.brems=n.has("b"),ln.vipp=(n.has("v")?1:0)-(n.has("h")?1:0);for(let[t,e]of kg)se(e).classList.toggle("ned",n.has(t))}function Gg(n){let t="",e=1e9;for(let[i,s]of kg){let r=se(s).getBoundingClientRect(),o=Math.abs(n.clientX-r.left-r.width/2);o<e&&o<r.width*1.3&&n.clientY>r.top-r.height*1.6&&(e=o,t=i)}return t}ia.onpointerdown=n=>{n.preventDefault(),jr();try{ia.setPointerCapture(n.pointerId)}catch{}lr.set(n.pointerId,Gg(n)),cr()};ia.onpointermove=n=>{lr.has(n.pointerId)&&(lr.set(n.pointerId,Gg(n)),cr())};ia.onpointerup=ia.onpointercancel=ia.onlostpointercapture=n=>{lr.delete(n.pointerId),cr()};addEventListener("contextmenu",n=>n.preventDefault());var Hg={ArrowUp:"g",KeyW:"g",Space:"g",ArrowDown:"b",KeyS:"b",ArrowLeft:"v",KeyA:"v",ArrowRight:"h",KeyD:"h"};addEventListener("keydown",n=>{let t=Hg[n.code];ti==="kjor"&&t&&(n.preventDefault(),jr(),sa.add(t),cr()),(n.code==="Escape"||n.code==="KeyP")&&!n.repeat&&(ti==="kjor"?Gd():ti==="pause"&&zg())});addEventListener("keyup",n=>{let t=Hg[n.code];t&&(sa.delete(t),cr())});addEventListener("blur",()=>{sa.clear(),lr.clear(),cr()});function Lg(){Ns.stor(innerWidth,innerHeight)}function PS(){let n=Kr(ue.maks)+" m",t=ar(ue.kr);He.m!==n&&(se("m").textContent=He.m=n),He.k!==t&&(se("turkr").textContent=He.k=t),se("bensin").style.transform=`scaleX(${ue.bensin.toFixed(3)})`;let e=ue.hj,i=e&&(e.type==="bak"?8:5),s=e&&e.m>2&&!ue.krasj,r=Math.min(ue.kombo+(s?1:0),sf),o=r>0||s;if(He.kv!==o&&(se("kombo").hidden=!(He.kv=o)),o){let l=s?`${e.type==="bak"?"Bakhjul":"Forhjul"} ${Math.floor(e.m)} m`:"Kombo";He.ktx!==l&&(se("ktx").textContent=He.ktx=l),He.kX!==r&&(se("kx").textContent=r?"\xD7"+r:"",He.kX=r),se("kbar").style.transform=`scaleX(${s?Math.min(1,e.m/i):ue.kt/nf})`;let c=!!s&&e.m>=i;He.kl!==c&&se("kombo").classList.toggle("klar",He.kl=c)}else He.kx=0;let a=ue.bensin<.25;He.lav!==a&&se("tank").classList.toggle("lav",He.lav=a),a&&ue.bensin>0&&!ue.krasj&&ue.t-(He.pip||-9)>.9&&(He.pip=ue.t,An(740,700,.09,"square",.03))}function Wg(n){if(ti==="kjor"||ti==="slutt"&&ue.krasj){for(Ml+=n;Ml>=je&&(Ml-=je,ue.steg(ln.gass,ln.brems,ln.vipp),!ue.ferdig););IS(),ti==="kjor"&&PS()}}function qg(n){let t=ti==="garasje"?se("fri").getBoundingClientRect():0;Ns.tegn(ti==="pause"?0:n,ti==="garasje"?1:Math.min(1,Ml/je),ti==="garasje"?"garasje":"kjor",ln,t&&[t.left+t.width/2,t.top+t.height*.56])}function Xg(n){if(requestAnimationFrame(Xg),window.__stopp)return;let t=n-Ig;Ig=n;let e=Math.min(.05,Math.max(0,t/1e3));Wg(e),qg(e),CS(),ti==="kjor"&&Ns.maal(t)}Ns&&(addEventListener("resize",Lg),Lg(),document.fonts?.load?.("800 20px Overpass").catch(()=>{}).finally?.(()=>{Fg(),requestAnimationFrame(Xg)}),Au&&(window.kneika={get tur(){return ue},inn:ln,frem:Wg,tegn:qg,B:Ns,L:Wt,hent:()=>ti}));})();
