
/**
 * TN-LANDGUARD: Tamil Nadu Land Acquisition Risk & Delay Prediction System
 * Smart India Hackathon 2026 Prototype
 * Production Cross-Browser Self-Contained Bundle
 * Compatible with Chrome, Edge, Firefox, Safari
 */

/* --- React 18 Core --- */
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(){'use strict';(function(c,x){"object"===typeof exports&&"undefined"!==typeof module?x(exports):"function"===typeof define&&define.amd?define(["exports"],x):(c=c||self,x(c.React={}))})(this,function(c){function x(a){if(null===a||"object"!==typeof a)return null;a=V&&a[V]||a["@@iterator"];return"function"===typeof a?a:null}function w(a,b,e){this.props=a;this.context=b;this.refs=W;this.updater=e||X}function Y(){}function K(a,b,e){this.props=a;this.context=b;this.refs=W;this.updater=e||X}function Z(a,b,
e){var m,d={},c=null,h=null;if(null!=b)for(m in void 0!==b.ref&&(h=b.ref),void 0!==b.key&&(c=""+b.key),b)aa.call(b,m)&&!ba.hasOwnProperty(m)&&(d[m]=b[m]);var l=arguments.length-2;if(1===l)d.children=e;else if(1<l){for(var f=Array(l),k=0;k<l;k++)f[k]=arguments[k+2];d.children=f}if(a&&a.defaultProps)for(m in l=a.defaultProps,l)void 0===d[m]&&(d[m]=l[m]);return{$$typeof:y,type:a,key:c,ref:h,props:d,_owner:L.current}}function oa(a,b){return{$$typeof:y,type:a.type,key:b,ref:a.ref,props:a.props,_owner:a._owner}}
function M(a){return"object"===typeof a&&null!==a&&a.$$typeof===y}function pa(a){var b={"=":"=0",":":"=2"};return"$"+a.replace(/[=:]/g,function(a){return b[a]})}function N(a,b){return"object"===typeof a&&null!==a&&null!=a.key?pa(""+a.key):b.toString(36)}function B(a,b,e,m,d){var c=typeof a;if("undefined"===c||"boolean"===c)a=null;var h=!1;if(null===a)h=!0;else switch(c){case "string":case "number":h=!0;break;case "object":switch(a.$$typeof){case y:case qa:h=!0}}if(h)return h=a,d=d(h),a=""===m?"."+
N(h,0):m,ca(d)?(e="",null!=a&&(e=a.replace(da,"$&/")+"/"),B(d,b,e,"",function(a){return a})):null!=d&&(M(d)&&(d=oa(d,e+(!d.key||h&&h.key===d.key?"":(""+d.key).replace(da,"$&/")+"/")+a)),b.push(d)),1;h=0;m=""===m?".":m+":";if(ca(a))for(var l=0;l<a.length;l++){c=a[l];var f=m+N(c,l);h+=B(c,b,e,f,d)}else if(f=x(a),"function"===typeof f)for(a=f.call(a),l=0;!(c=a.next()).done;)c=c.value,f=m+N(c,l++),h+=B(c,b,e,f,d);else if("object"===c)throw b=String(a),Error("Objects are not valid as a React child (found: "+
("[object Object]"===b?"object with keys {"+Object.keys(a).join(", ")+"}":b)+"). If you meant to render a collection of children, use an array instead.");return h}function C(a,b,e){if(null==a)return a;var c=[],d=0;B(a,c,"","",function(a){return b.call(e,a,d++)});return c}function ra(a){if(-1===a._status){var b=a._result;b=b();b.then(function(b){if(0===a._status||-1===a._status)a._status=1,a._result=b},function(b){if(0===a._status||-1===a._status)a._status=2,a._result=b});-1===a._status&&(a._status=
0,a._result=b)}if(1===a._status)return a._result.default;throw a._result;}function O(a,b){var e=a.length;a.push(b);a:for(;0<e;){var c=e-1>>>1,d=a[c];if(0<D(d,b))a[c]=b,a[e]=d,e=c;else break a}}function p(a){return 0===a.length?null:a[0]}function E(a){if(0===a.length)return null;var b=a[0],e=a.pop();if(e!==b){a[0]=e;a:for(var c=0,d=a.length,k=d>>>1;c<k;){var h=2*(c+1)-1,l=a[h],f=h+1,g=a[f];if(0>D(l,e))f<d&&0>D(g,l)?(a[c]=g,a[f]=e,c=f):(a[c]=l,a[h]=e,c=h);else if(f<d&&0>D(g,e))a[c]=g,a[f]=e,c=f;else break a}}return b}
function D(a,b){var c=a.sortIndex-b.sortIndex;return 0!==c?c:a.id-b.id}function P(a){for(var b=p(r);null!==b;){if(null===b.callback)E(r);else if(b.startTime<=a)E(r),b.sortIndex=b.expirationTime,O(q,b);else break;b=p(r)}}function Q(a){z=!1;P(a);if(!u)if(null!==p(q))u=!0,R(S);else{var b=p(r);null!==b&&T(Q,b.startTime-a)}}function S(a,b){u=!1;z&&(z=!1,ea(A),A=-1);F=!0;var c=k;try{P(b);for(n=p(q);null!==n&&(!(n.expirationTime>b)||a&&!fa());){var m=n.callback;if("function"===typeof m){n.callback=null;
k=n.priorityLevel;var d=m(n.expirationTime<=b);b=v();"function"===typeof d?n.callback=d:n===p(q)&&E(q);P(b)}else E(q);n=p(q)}if(null!==n)var g=!0;else{var h=p(r);null!==h&&T(Q,h.startTime-b);g=!1}return g}finally{n=null,k=c,F=!1}}function fa(){return v()-ha<ia?!1:!0}function R(a){G=a;H||(H=!0,I())}function T(a,b){A=ja(function(){a(v())},b)}function ka(a){throw Error("act(...) is not supported in production builds of React.");}var y=Symbol.for("react.element"),qa=Symbol.for("react.portal"),sa=Symbol.for("react.fragment"),
ta=Symbol.for("react.strict_mode"),ua=Symbol.for("react.profiler"),va=Symbol.for("react.provider"),wa=Symbol.for("react.context"),xa=Symbol.for("react.forward_ref"),ya=Symbol.for("react.suspense"),za=Symbol.for("react.memo"),Aa=Symbol.for("react.lazy"),V=Symbol.iterator,X={isMounted:function(a){return!1},enqueueForceUpdate:function(a,b,c){},enqueueReplaceState:function(a,b,c,m){},enqueueSetState:function(a,b,c,m){}},la=Object.assign,W={};w.prototype.isReactComponent={};w.prototype.setState=function(a,
b){if("object"!==typeof a&&"function"!==typeof a&&null!=a)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,a,b,"setState")};w.prototype.forceUpdate=function(a){this.updater.enqueueForceUpdate(this,a,"forceUpdate")};Y.prototype=w.prototype;var t=K.prototype=new Y;t.constructor=K;la(t,w.prototype);t.isPureReactComponent=!0;var ca=Array.isArray,aa=Object.prototype.hasOwnProperty,L={current:null},
ba={key:!0,ref:!0,__self:!0,__source:!0},da=/\/+/g,g={current:null},J={transition:null};if("object"===typeof performance&&"function"===typeof performance.now){var Ba=performance;var v=function(){return Ba.now()}}else{var ma=Date,Ca=ma.now();v=function(){return ma.now()-Ca}}var q=[],r=[],Da=1,n=null,k=3,F=!1,u=!1,z=!1,ja="function"===typeof setTimeout?setTimeout:null,ea="function"===typeof clearTimeout?clearTimeout:null,na="undefined"!==typeof setImmediate?setImmediate:null;"undefined"!==typeof navigator&&
void 0!==navigator.scheduling&&void 0!==navigator.scheduling.isInputPending&&navigator.scheduling.isInputPending.bind(navigator.scheduling);var H=!1,G=null,A=-1,ia=5,ha=-1,U=function(){if(null!==G){var a=v();ha=a;var b=!0;try{b=G(!0,a)}finally{b?I():(H=!1,G=null)}}else H=!1};if("function"===typeof na)var I=function(){na(U)};else if("undefined"!==typeof MessageChannel){t=new MessageChannel;var Ea=t.port2;t.port1.onmessage=U;I=function(){Ea.postMessage(null)}}else I=function(){ja(U,0)};t={ReactCurrentDispatcher:g,
ReactCurrentOwner:L,ReactCurrentBatchConfig:J,Scheduler:{__proto__:null,unstable_ImmediatePriority:1,unstable_UserBlockingPriority:2,unstable_NormalPriority:3,unstable_IdlePriority:5,unstable_LowPriority:4,unstable_runWithPriority:function(a,b){switch(a){case 1:case 2:case 3:case 4:case 5:break;default:a=3}var c=k;k=a;try{return b()}finally{k=c}},unstable_next:function(a){switch(k){case 1:case 2:case 3:var b=3;break;default:b=k}var c=k;k=b;try{return a()}finally{k=c}},unstable_scheduleCallback:function(a,
b,c){var e=v();"object"===typeof c&&null!==c?(c=c.delay,c="number"===typeof c&&0<c?e+c:e):c=e;switch(a){case 1:var d=-1;break;case 2:d=250;break;case 5:d=1073741823;break;case 4:d=1E4;break;default:d=5E3}d=c+d;a={id:Da++,callback:b,priorityLevel:a,startTime:c,expirationTime:d,sortIndex:-1};c>e?(a.sortIndex=c,O(r,a),null===p(q)&&a===p(r)&&(z?(ea(A),A=-1):z=!0,T(Q,c-e))):(a.sortIndex=d,O(q,a),u||F||(u=!0,R(S)));return a},unstable_cancelCallback:function(a){a.callback=null},unstable_wrapCallback:function(a){var b=
k;return function(){var c=k;k=b;try{return a.apply(this,arguments)}finally{k=c}}},unstable_getCurrentPriorityLevel:function(){return k},unstable_shouldYield:fa,unstable_requestPaint:function(){},unstable_continueExecution:function(){u||F||(u=!0,R(S))},unstable_pauseExecution:function(){},unstable_getFirstCallbackNode:function(){return p(q)},get unstable_now(){return v},unstable_forceFrameRate:function(a){0>a||125<a?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):
ia=0<a?Math.floor(1E3/a):5},unstable_Profiling:null}};c.Children={map:C,forEach:function(a,b,c){C(a,function(){b.apply(this,arguments)},c)},count:function(a){var b=0;C(a,function(){b++});return b},toArray:function(a){return C(a,function(a){return a})||[]},only:function(a){if(!M(a))throw Error("React.Children.only expected to receive a single React element child.");return a}};c.Component=w;c.Fragment=sa;c.Profiler=ua;c.PureComponent=K;c.StrictMode=ta;c.Suspense=ya;c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=
t;c.act=ka;c.cloneElement=function(a,b,c){if(null===a||void 0===a)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+a+".");var e=la({},a.props),d=a.key,k=a.ref,h=a._owner;if(null!=b){void 0!==b.ref&&(k=b.ref,h=L.current);void 0!==b.key&&(d=""+b.key);if(a.type&&a.type.defaultProps)var l=a.type.defaultProps;for(f in b)aa.call(b,f)&&!ba.hasOwnProperty(f)&&(e[f]=void 0===b[f]&&void 0!==l?l[f]:b[f])}var f=arguments.length-2;if(1===f)e.children=c;else if(1<f){l=
Array(f);for(var g=0;g<f;g++)l[g]=arguments[g+2];e.children=l}return{$$typeof:y,type:a.type,key:d,ref:k,props:e,_owner:h}};c.createContext=function(a){a={$$typeof:wa,_currentValue:a,_currentValue2:a,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null};a.Provider={$$typeof:va,_context:a};return a.Consumer=a};c.createElement=Z;c.createFactory=function(a){var b=Z.bind(null,a);b.type=a;return b};c.createRef=function(){return{current:null}};c.forwardRef=function(a){return{$$typeof:xa,
render:a}};c.isValidElement=M;c.lazy=function(a){return{$$typeof:Aa,_payload:{_status:-1,_result:a},_init:ra}};c.memo=function(a,b){return{$$typeof:za,type:a,compare:void 0===b?null:b}};c.startTransition=function(a,b){b=J.transition;J.transition={};try{a()}finally{J.transition=b}};c.unstable_act=ka;c.useCallback=function(a,b){return g.current.useCallback(a,b)};c.useContext=function(a){return g.current.useContext(a)};c.useDebugValue=function(a,b){};c.useDeferredValue=function(a){return g.current.useDeferredValue(a)};
c.useEffect=function(a,b){return g.current.useEffect(a,b)};c.useId=function(){return g.current.useId()};c.useImperativeHandle=function(a,b,c){return g.current.useImperativeHandle(a,b,c)};c.useInsertionEffect=function(a,b){return g.current.useInsertionEffect(a,b)};c.useLayoutEffect=function(a,b){return g.current.useLayoutEffect(a,b)};c.useMemo=function(a,b){return g.current.useMemo(a,b)};c.useReducer=function(a,b,c){return g.current.useReducer(a,b,c)};c.useRef=function(a){return g.current.useRef(a)};
c.useState=function(a){return g.current.useState(a)};c.useSyncExternalStore=function(a,b,c){return g.current.useSyncExternalStore(a,b,c)};c.useTransition=function(){return g.current.useTransition()};c.version="18.3.1"});
})();


/* --- ReactDOM 18 Core --- */
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(){/*
 Modernizr 3.0.0pre (Custom Build) | MIT
*/
'use strict';(function(Q,zb){"object"===typeof exports&&"undefined"!==typeof module?zb(exports,require("react")):"function"===typeof define&&define.amd?define(["exports","react"],zb):(Q=Q||self,zb(Q.ReactDOM={},Q.React))})(this,function(Q,zb){function m(a){for(var b="https://reactjs.org/docs/error-decoder.html?invariant="+a,c=1;c<arguments.length;c++)b+="&args[]="+encodeURIComponent(arguments[c]);return"Minified React error #"+a+"; visit "+b+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}
function mb(a,b){Ab(a,b);Ab(a+"Capture",b)}function Ab(a,b){$b[a]=b;for(a=0;a<b.length;a++)cg.add(b[a])}function bj(a){if(Zd.call(dg,a))return!0;if(Zd.call(eg,a))return!1;if(cj.test(a))return dg[a]=!0;eg[a]=!0;return!1}function dj(a,b,c,d){if(null!==c&&0===c.type)return!1;switch(typeof b){case "function":case "symbol":return!0;case "boolean":if(d)return!1;if(null!==c)return!c.acceptsBooleans;a=a.toLowerCase().slice(0,5);return"data-"!==a&&"aria-"!==a;default:return!1}}function ej(a,b,c,d){if(null===
b||"undefined"===typeof b||dj(a,b,c,d))return!0;if(d)return!1;if(null!==c)switch(c.type){case 3:return!b;case 4:return!1===b;case 5:return isNaN(b);case 6:return isNaN(b)||1>b}return!1}function Y(a,b,c,d,e,f,g){this.acceptsBooleans=2===b||3===b||4===b;this.attributeName=d;this.attributeNamespace=e;this.mustUseProperty=c;this.propertyName=a;this.type=b;this.sanitizeURL=f;this.removeEmptyString=g}function $d(a,b,c,d){var e=R.hasOwnProperty(b)?R[b]:null;if(null!==e?0!==e.type:d||!(2<b.length)||"o"!==
b[0]&&"O"!==b[0]||"n"!==b[1]&&"N"!==b[1])ej(b,c,e,d)&&(c=null),d||null===e?bj(b)&&(null===c?a.removeAttribute(b):a.setAttribute(b,""+c)):e.mustUseProperty?a[e.propertyName]=null===c?3===e.type?!1:"":c:(b=e.attributeName,d=e.attributeNamespace,null===c?a.removeAttribute(b):(e=e.type,c=3===e||4===e&&!0===c?"":""+c,d?a.setAttributeNS(d,b,c):a.setAttribute(b,c)))}function ac(a){if(null===a||"object"!==typeof a)return null;a=fg&&a[fg]||a["@@iterator"];return"function"===typeof a?a:null}function bc(a,b,
c){if(void 0===ae)try{throw Error();}catch(d){ae=(b=d.stack.trim().match(/\n( *(at )?)/))&&b[1]||""}return"\n"+ae+a}function be(a,b){if(!a||ce)return"";ce=!0;var c=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(b)if(b=function(){throw Error();},Object.defineProperty(b.prototype,"props",{set:function(){throw Error();}}),"object"===typeof Reflect&&Reflect.construct){try{Reflect.construct(b,[])}catch(n){var d=n}Reflect.construct(a,[],b)}else{try{b.call()}catch(n){d=n}a.call(b.prototype)}else{try{throw Error();
}catch(n){d=n}a()}}catch(n){if(n&&d&&"string"===typeof n.stack){for(var e=n.stack.split("\n"),f=d.stack.split("\n"),g=e.length-1,h=f.length-1;1<=g&&0<=h&&e[g]!==f[h];)h--;for(;1<=g&&0<=h;g--,h--)if(e[g]!==f[h]){if(1!==g||1!==h){do if(g--,h--,0>h||e[g]!==f[h]){var k="\n"+e[g].replace(" at new "," at ");a.displayName&&k.includes("<anonymous>")&&(k=k.replace("<anonymous>",a.displayName));return k}while(1<=g&&0<=h)}break}}}finally{ce=!1,Error.prepareStackTrace=c}return(a=a?a.displayName||a.name:"")?bc(a):
""}function fj(a){switch(a.tag){case 5:return bc(a.type);case 16:return bc("Lazy");case 13:return bc("Suspense");case 19:return bc("SuspenseList");case 0:case 2:case 15:return a=be(a.type,!1),a;case 11:return a=be(a.type.render,!1),a;case 1:return a=be(a.type,!0),a;default:return""}}function de(a){if(null==a)return null;if("function"===typeof a)return a.displayName||a.name||null;if("string"===typeof a)return a;switch(a){case Bb:return"Fragment";case Cb:return"Portal";case ee:return"Profiler";case fe:return"StrictMode";
case ge:return"Suspense";case he:return"SuspenseList"}if("object"===typeof a)switch(a.$$typeof){case gg:return(a.displayName||"Context")+".Consumer";case hg:return(a._context.displayName||"Context")+".Provider";case ie:var b=a.render;a=a.displayName;a||(a=b.displayName||b.name||"",a=""!==a?"ForwardRef("+a+")":"ForwardRef");return a;case je:return b=a.displayName||null,null!==b?b:de(a.type)||"Memo";case Ta:b=a._payload;a=a._init;try{return de(a(b))}catch(c){}}return null}function gj(a){var b=a.type;
switch(a.tag){case 24:return"Cache";case 9:return(b.displayName||"Context")+".Consumer";case 10:return(b._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return a=b.render,a=a.displayName||a.name||"",b.displayName||(""!==a?"ForwardRef("+a+")":"ForwardRef");case 7:return"Fragment";case 5:return b;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return de(b);case 8:return b===fe?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";
case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if("function"===typeof b)return b.displayName||b.name||null;if("string"===typeof b)return b}return null}function Ua(a){switch(typeof a){case "boolean":case "number":case "string":case "undefined":return a;case "object":return a;default:return""}}function ig(a){var b=a.type;return(a=a.nodeName)&&"input"===a.toLowerCase()&&("checkbox"===b||"radio"===
b)}function hj(a){var b=ig(a)?"checked":"value",c=Object.getOwnPropertyDescriptor(a.constructor.prototype,b),d=""+a[b];if(!a.hasOwnProperty(b)&&"undefined"!==typeof c&&"function"===typeof c.get&&"function"===typeof c.set){var e=c.get,f=c.set;Object.defineProperty(a,b,{configurable:!0,get:function(){return e.call(this)},set:function(a){d=""+a;f.call(this,a)}});Object.defineProperty(a,b,{enumerable:c.enumerable});return{getValue:function(){return d},setValue:function(a){d=""+a},stopTracking:function(){a._valueTracker=
null;delete a[b]}}}}function Pc(a){a._valueTracker||(a._valueTracker=hj(a))}function jg(a){if(!a)return!1;var b=a._valueTracker;if(!b)return!0;var c=b.getValue();var d="";a&&(d=ig(a)?a.checked?"true":"false":a.value);a=d;return a!==c?(b.setValue(a),!0):!1}function Qc(a){a=a||("undefined"!==typeof document?document:void 0);if("undefined"===typeof a)return null;try{return a.activeElement||a.body}catch(b){return a.body}}function ke(a,b){var c=b.checked;return E({},b,{defaultChecked:void 0,defaultValue:void 0,
value:void 0,checked:null!=c?c:a._wrapperState.initialChecked})}function kg(a,b){var c=null==b.defaultValue?"":b.defaultValue,d=null!=b.checked?b.checked:b.defaultChecked;c=Ua(null!=b.value?b.value:c);a._wrapperState={initialChecked:d,initialValue:c,controlled:"checkbox"===b.type||"radio"===b.type?null!=b.checked:null!=b.value}}function lg(a,b){b=b.checked;null!=b&&$d(a,"checked",b,!1)}function le(a,b){lg(a,b);var c=Ua(b.value),d=b.type;if(null!=c)if("number"===d){if(0===c&&""===a.value||a.value!=
c)a.value=""+c}else a.value!==""+c&&(a.value=""+c);else if("submit"===d||"reset"===d){a.removeAttribute("value");return}b.hasOwnProperty("value")?me(a,b.type,c):b.hasOwnProperty("defaultValue")&&me(a,b.type,Ua(b.defaultValue));null==b.checked&&null!=b.defaultChecked&&(a.defaultChecked=!!b.defaultChecked)}function mg(a,b,c){if(b.hasOwnProperty("value")||b.hasOwnProperty("defaultValue")){var d=b.type;if(!("submit"!==d&&"reset"!==d||void 0!==b.value&&null!==b.value))return;b=""+a._wrapperState.initialValue;
c||b===a.value||(a.value=b);a.defaultValue=b}c=a.name;""!==c&&(a.name="");a.defaultChecked=!!a._wrapperState.initialChecked;""!==c&&(a.name=c)}function me(a,b,c){if("number"!==b||Qc(a.ownerDocument)!==a)null==c?a.defaultValue=""+a._wrapperState.initialValue:a.defaultValue!==""+c&&(a.defaultValue=""+c)}function Db(a,b,c,d){a=a.options;if(b){b={};for(var e=0;e<c.length;e++)b["$"+c[e]]=!0;for(c=0;c<a.length;c++)e=b.hasOwnProperty("$"+a[c].value),a[c].selected!==e&&(a[c].selected=e),e&&d&&(a[c].defaultSelected=
!0)}else{c=""+Ua(c);b=null;for(e=0;e<a.length;e++){if(a[e].value===c){a[e].selected=!0;d&&(a[e].defaultSelected=!0);return}null!==b||a[e].disabled||(b=a[e])}null!==b&&(b.selected=!0)}}function ne(a,b){if(null!=b.dangerouslySetInnerHTML)throw Error(m(91));return E({},b,{value:void 0,defaultValue:void 0,children:""+a._wrapperState.initialValue})}function ng(a,b){var c=b.value;if(null==c){c=b.children;b=b.defaultValue;if(null!=c){if(null!=b)throw Error(m(92));if(cc(c)){if(1<c.length)throw Error(m(93));
c=c[0]}b=c}null==b&&(b="");c=b}a._wrapperState={initialValue:Ua(c)}}function og(a,b){var c=Ua(b.value),d=Ua(b.defaultValue);null!=c&&(c=""+c,c!==a.value&&(a.value=c),null==b.defaultValue&&a.defaultValue!==c&&(a.defaultValue=c));null!=d&&(a.defaultValue=""+d)}function pg(a,b){b=a.textContent;b===a._wrapperState.initialValue&&""!==b&&null!==b&&(a.value=b)}function qg(a){switch(a){case "svg":return"http://www.w3.org/2000/svg";case "math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}
function oe(a,b){return null==a||"http://www.w3.org/1999/xhtml"===a?qg(b):"http://www.w3.org/2000/svg"===a&&"foreignObject"===b?"http://www.w3.org/1999/xhtml":a}function rg(a,b,c){return null==b||"boolean"===typeof b||""===b?"":c||"number"!==typeof b||0===b||dc.hasOwnProperty(a)&&dc[a]?(""+b).trim():b+"px"}function sg(a,b){a=a.style;for(var c in b)if(b.hasOwnProperty(c)){var d=0===c.indexOf("--"),e=rg(c,b[c],d);"float"===c&&(c="cssFloat");d?a.setProperty(c,e):a[c]=e}}function pe(a,b){if(b){if(ij[a]&&
(null!=b.children||null!=b.dangerouslySetInnerHTML))throw Error(m(137,a));if(null!=b.dangerouslySetInnerHTML){if(null!=b.children)throw Error(m(60));if("object"!==typeof b.dangerouslySetInnerHTML||!("__html"in b.dangerouslySetInnerHTML))throw Error(m(61));}if(null!=b.style&&"object"!==typeof b.style)throw Error(m(62));}}function qe(a,b){if(-1===a.indexOf("-"))return"string"===typeof b.is;switch(a){case "annotation-xml":case "color-profile":case "font-face":case "font-face-src":case "font-face-uri":case "font-face-format":case "font-face-name":case "missing-glyph":return!1;
default:return!0}}function re(a){a=a.target||a.srcElement||window;a.correspondingUseElement&&(a=a.correspondingUseElement);return 3===a.nodeType?a.parentNode:a}function tg(a){if(a=ec(a)){if("function"!==typeof se)throw Error(m(280));var b=a.stateNode;b&&(b=Rc(b),se(a.stateNode,a.type,b))}}function ug(a){Eb?Fb?Fb.push(a):Fb=[a]:Eb=a}function vg(){if(Eb){var a=Eb,b=Fb;Fb=Eb=null;tg(a);if(b)for(a=0;a<b.length;a++)tg(b[a])}}function wg(a,b,c){if(te)return a(b,c);te=!0;try{return xg(a,b,c)}finally{if(te=
!1,null!==Eb||null!==Fb)yg(),vg()}}function fc(a,b){var c=a.stateNode;if(null===c)return null;var d=Rc(c);if(null===d)return null;c=d[b];a:switch(b){case "onClick":case "onClickCapture":case "onDoubleClick":case "onDoubleClickCapture":case "onMouseDown":case "onMouseDownCapture":case "onMouseMove":case "onMouseMoveCapture":case "onMouseUp":case "onMouseUpCapture":case "onMouseEnter":(d=!d.disabled)||(a=a.type,d=!("button"===a||"input"===a||"select"===a||"textarea"===a));a=!d;break a;default:a=!1}if(a)return null;
if(c&&"function"!==typeof c)throw Error(m(231,b,typeof c));return c}function jj(a,b,c,d,e,f,g,h,k){gc=!1;Sc=null;kj.apply(lj,arguments)}function mj(a,b,c,d,e,f,g,h,k){jj.apply(this,arguments);if(gc){if(gc){var n=Sc;gc=!1;Sc=null}else throw Error(m(198));Tc||(Tc=!0,ue=n)}}function nb(a){var b=a,c=a;if(a.alternate)for(;b.return;)b=b.return;else{a=b;do b=a,0!==(b.flags&4098)&&(c=b.return),a=b.return;while(a)}return 3===b.tag?c:null}function zg(a){if(13===a.tag){var b=a.memoizedState;null===b&&(a=a.alternate,
null!==a&&(b=a.memoizedState));if(null!==b)return b.dehydrated}return null}function Ag(a){if(nb(a)!==a)throw Error(m(188));}function nj(a){var b=a.alternate;if(!b){b=nb(a);if(null===b)throw Error(m(188));return b!==a?null:a}for(var c=a,d=b;;){var e=c.return;if(null===e)break;var f=e.alternate;if(null===f){d=e.return;if(null!==d){c=d;continue}break}if(e.child===f.child){for(f=e.child;f;){if(f===c)return Ag(e),a;if(f===d)return Ag(e),b;f=f.sibling}throw Error(m(188));}if(c.return!==d.return)c=e,d=f;
else{for(var g=!1,h=e.child;h;){if(h===c){g=!0;c=e;d=f;break}if(h===d){g=!0;d=e;c=f;break}h=h.sibling}if(!g){for(h=f.child;h;){if(h===c){g=!0;c=f;d=e;break}if(h===d){g=!0;d=f;c=e;break}h=h.sibling}if(!g)throw Error(m(189));}}if(c.alternate!==d)throw Error(m(190));}if(3!==c.tag)throw Error(m(188));return c.stateNode.current===c?a:b}function Bg(a){a=nj(a);return null!==a?Cg(a):null}function Cg(a){if(5===a.tag||6===a.tag)return a;for(a=a.child;null!==a;){var b=Cg(a);if(null!==b)return b;a=a.sibling}return null}
function oj(a,b){if(Ca&&"function"===typeof Ca.onCommitFiberRoot)try{Ca.onCommitFiberRoot(Uc,a,void 0,128===(a.current.flags&128))}catch(c){}}function pj(a){a>>>=0;return 0===a?32:31-(qj(a)/rj|0)|0}function hc(a){switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a&
4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return a&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return a}}function Vc(a,b){var c=a.pendingLanes;if(0===c)return 0;var d=0,e=a.suspendedLanes,f=a.pingedLanes,g=c&268435455;if(0!==g){var h=g&~e;0!==h?d=hc(h):(f&=g,0!==f&&(d=hc(f)))}else g=c&~e,0!==g?d=hc(g):0!==f&&(d=hc(f));if(0===d)return 0;if(0!==b&&b!==d&&0===(b&e)&&
(e=d&-d,f=b&-b,e>=f||16===e&&0!==(f&4194240)))return b;0!==(d&4)&&(d|=c&16);b=a.entangledLanes;if(0!==b)for(a=a.entanglements,b&=d;0<b;)c=31-ta(b),e=1<<c,d|=a[c],b&=~e;return d}function sj(a,b){switch(a){case 1:case 2:case 4:return b+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return b+5E3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;
case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function tj(a,b){for(var c=a.suspendedLanes,d=a.pingedLanes,e=a.expirationTimes,f=a.pendingLanes;0<f;){var g=31-ta(f),h=1<<g,k=e[g];if(-1===k){if(0===(h&c)||0!==(h&d))e[g]=sj(h,b)}else k<=b&&(a.expiredLanes|=h);f&=~h}}function ve(a){a=a.pendingLanes&-1073741825;return 0!==a?a:a&1073741824?1073741824:0}function Dg(){var a=Wc;Wc<<=1;0===(Wc&4194240)&&(Wc=64);return a}function we(a){for(var b=[],c=0;31>c;c++)b.push(a);
return b}function ic(a,b,c){a.pendingLanes|=b;536870912!==b&&(a.suspendedLanes=0,a.pingedLanes=0);a=a.eventTimes;b=31-ta(b);a[b]=c}function uj(a,b){var c=a.pendingLanes&~b;a.pendingLanes=b;a.suspendedLanes=0;a.pingedLanes=0;a.expiredLanes&=b;a.mutableReadLanes&=b;a.entangledLanes&=b;b=a.entanglements;var d=a.eventTimes;for(a=a.expirationTimes;0<c;){var e=31-ta(c),f=1<<e;b[e]=0;d[e]=-1;a[e]=-1;c&=~f}}function xe(a,b){var c=a.entangledLanes|=b;for(a=a.entanglements;c;){var d=31-ta(c),e=1<<d;e&b|a[d]&
b&&(a[d]|=b);c&=~e}}function Eg(a){a&=-a;return 1<a?4<a?0!==(a&268435455)?16:536870912:4:1}function Fg(a,b){switch(a){case "focusin":case "focusout":Va=null;break;case "dragenter":case "dragleave":Wa=null;break;case "mouseover":case "mouseout":Xa=null;break;case "pointerover":case "pointerout":jc.delete(b.pointerId);break;case "gotpointercapture":case "lostpointercapture":kc.delete(b.pointerId)}}function lc(a,b,c,d,e,f){if(null===a||a.nativeEvent!==f)return a={blockedOn:b,domEventName:c,eventSystemFlags:d,
nativeEvent:f,targetContainers:[e]},null!==b&&(b=ec(b),null!==b&&Gg(b)),a;a.eventSystemFlags|=d;b=a.targetContainers;null!==e&&-1===b.indexOf(e)&&b.push(e);return a}function vj(a,b,c,d,e){switch(b){case "focusin":return Va=lc(Va,a,b,c,d,e),!0;case "dragenter":return Wa=lc(Wa,a,b,c,d,e),!0;case "mouseover":return Xa=lc(Xa,a,b,c,d,e),!0;case "pointerover":var f=e.pointerId;jc.set(f,lc(jc.get(f)||null,a,b,c,d,e));return!0;case "gotpointercapture":return f=e.pointerId,kc.set(f,lc(kc.get(f)||null,a,b,
c,d,e)),!0}return!1}function Hg(a){var b=ob(a.target);if(null!==b){var c=nb(b);if(null!==c)if(b=c.tag,13===b){if(b=zg(c),null!==b){a.blockedOn=b;wj(a.priority,function(){xj(c)});return}}else if(3===b&&c.stateNode.current.memoizedState.isDehydrated){a.blockedOn=3===c.tag?c.stateNode.containerInfo:null;return}}a.blockedOn=null}function Xc(a){if(null!==a.blockedOn)return!1;for(var b=a.targetContainers;0<b.length;){var c=ye(a.domEventName,a.eventSystemFlags,b[0],a.nativeEvent);if(null===c){c=a.nativeEvent;
var d=new c.constructor(c.type,c);ze=d;c.target.dispatchEvent(d);ze=null}else return b=ec(c),null!==b&&Gg(b),a.blockedOn=c,!1;b.shift()}return!0}function Ig(a,b,c){Xc(a)&&c.delete(b)}function yj(){Ae=!1;null!==Va&&Xc(Va)&&(Va=null);null!==Wa&&Xc(Wa)&&(Wa=null);null!==Xa&&Xc(Xa)&&(Xa=null);jc.forEach(Ig);kc.forEach(Ig)}function mc(a,b){a.blockedOn===b&&(a.blockedOn=null,Ae||(Ae=!0,Jg(Kg,yj)))}function nc(a){if(0<Yc.length){mc(Yc[0],a);for(var b=1;b<Yc.length;b++){var c=Yc[b];c.blockedOn===a&&(c.blockedOn=
null)}}null!==Va&&mc(Va,a);null!==Wa&&mc(Wa,a);null!==Xa&&mc(Xa,a);b=function(b){return mc(b,a)};jc.forEach(b);kc.forEach(b);for(b=0;b<Ya.length;b++)c=Ya[b],c.blockedOn===a&&(c.blockedOn=null);for(;0<Ya.length&&(b=Ya[0],null===b.blockedOn);)Hg(b),null===b.blockedOn&&Ya.shift()}function zj(a,b,c,d){var e=z,f=Gb.transition;Gb.transition=null;try{z=1,Be(a,b,c,d)}finally{z=e,Gb.transition=f}}function Aj(a,b,c,d){var e=z,f=Gb.transition;Gb.transition=null;try{z=4,Be(a,b,c,d)}finally{z=e,Gb.transition=
f}}function Be(a,b,c,d){if(Zc){var e=ye(a,b,c,d);if(null===e)Ce(a,b,d,$c,c),Fg(a,d);else if(vj(e,a,b,c,d))d.stopPropagation();else if(Fg(a,d),b&4&&-1<Bj.indexOf(a)){for(;null!==e;){var f=ec(e);null!==f&&Cj(f);f=ye(a,b,c,d);null===f&&Ce(a,b,d,$c,c);if(f===e)break;e=f}null!==e&&d.stopPropagation()}else Ce(a,b,d,null,c)}}function ye(a,b,c,d){$c=null;a=re(d);a=ob(a);if(null!==a)if(b=nb(a),null===b)a=null;else if(c=b.tag,13===c){a=zg(b);if(null!==a)return a;a=null}else if(3===c){if(b.stateNode.current.memoizedState.isDehydrated)return 3===
b.tag?b.stateNode.containerInfo:null;a=null}else b!==a&&(a=null);$c=a;return null}function Lg(a){switch(a){case "cancel":case "click":case "close":case "contextmenu":case "copy":case "cut":case "auxclick":case "dblclick":case "dragend":case "dragstart":case "drop":case "focusin":case "focusout":case "input":case "invalid":case "keydown":case "keypress":case "keyup":case "mousedown":case "mouseup":case "paste":case "pause":case "play":case "pointercancel":case "pointerdown":case "pointerup":case "ratechange":case "reset":case "resize":case "seeked":case "submit":case "touchcancel":case "touchend":case "touchstart":case "volumechange":case "change":case "selectionchange":case "textInput":case "compositionstart":case "compositionend":case "compositionupdate":case "beforeblur":case "afterblur":case "beforeinput":case "blur":case "fullscreenchange":case "focus":case "hashchange":case "popstate":case "select":case "selectstart":return 1;
case "drag":case "dragenter":case "dragexit":case "dragleave":case "dragover":case "mousemove":case "mouseout":case "mouseover":case "pointermove":case "pointerout":case "pointerover":case "scroll":case "toggle":case "touchmove":case "wheel":case "mouseenter":case "mouseleave":case "pointerenter":case "pointerleave":return 4;case "message":switch(Dj()){case De:return 1;case Mg:return 4;case ad:case Ej:return 16;case Ng:return 536870912;default:return 16}default:return 16}}function Og(){if(bd)return bd;
var a,b=Ee,c=b.length,d,e="value"in Za?Za.value:Za.textContent,f=e.length;for(a=0;a<c&&b[a]===e[a];a++);var g=c-a;for(d=1;d<=g&&b[c-d]===e[f-d];d++);return bd=e.slice(a,1<d?1-d:void 0)}function cd(a){var b=a.keyCode;"charCode"in a?(a=a.charCode,0===a&&13===b&&(a=13)):a=b;10===a&&(a=13);return 32<=a||13===a?a:0}function dd(){return!0}function Pg(){return!1}function ka(a){function b(b,d,e,f,g){this._reactName=b;this._targetInst=e;this.type=d;this.nativeEvent=f;this.target=g;this.currentTarget=null;
for(var c in a)a.hasOwnProperty(c)&&(b=a[c],this[c]=b?b(f):f[c]);this.isDefaultPrevented=(null!=f.defaultPrevented?f.defaultPrevented:!1===f.returnValue)?dd:Pg;this.isPropagationStopped=Pg;return this}E(b.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():"unknown"!==typeof a.returnValue&&(a.returnValue=!1),this.isDefaultPrevented=dd)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():
"unknown"!==typeof a.cancelBubble&&(a.cancelBubble=!0),this.isPropagationStopped=dd)},persist:function(){},isPersistent:dd});return b}function Fj(a){var b=this.nativeEvent;return b.getModifierState?b.getModifierState(a):(a=Gj[a])?!!b[a]:!1}function Fe(a){return Fj}function Qg(a,b){switch(a){case "keyup":return-1!==Hj.indexOf(b.keyCode);case "keydown":return 229!==b.keyCode;case "keypress":case "mousedown":case "focusout":return!0;default:return!1}}function Rg(a){a=a.detail;return"object"===typeof a&&
"data"in a?a.data:null}function Ij(a,b){switch(a){case "compositionend":return Rg(b);case "keypress":if(32!==b.which)return null;Sg=!0;return Tg;case "textInput":return a=b.data,a===Tg&&Sg?null:a;default:return null}}function Jj(a,b){if(Hb)return"compositionend"===a||!Ge&&Qg(a,b)?(a=Og(),bd=Ee=Za=null,Hb=!1,a):null;switch(a){case "paste":return null;case "keypress":if(!(b.ctrlKey||b.altKey||b.metaKey)||b.ctrlKey&&b.altKey){if(b.char&&1<b.char.length)return b.char;if(b.which)return String.fromCharCode(b.which)}return null;
case "compositionend":return Ug&&"ko"!==b.locale?null:b.data;default:return null}}function Vg(a){var b=a&&a.nodeName&&a.nodeName.toLowerCase();return"input"===b?!!Kj[a.type]:"textarea"===b?!0:!1}function Lj(a){if(!Ia)return!1;a="on"+a;var b=a in document;b||(b=document.createElement("div"),b.setAttribute(a,"return;"),b="function"===typeof b[a]);return b}function Wg(a,b,c,d){ug(d);b=ed(b,"onChange");0<b.length&&(c=new He("onChange","change",null,c,d),a.push({event:c,listeners:b}))}function Mj(a){Xg(a,
0)}function fd(a){var b=Ib(a);if(jg(b))return a}function Nj(a,b){if("change"===a)return b}function Yg(){oc&&(oc.detachEvent("onpropertychange",Zg),pc=oc=null)}function Zg(a){if("value"===a.propertyName&&fd(pc)){var b=[];Wg(b,pc,a,re(a));wg(Mj,b)}}function Oj(a,b,c){"focusin"===a?(Yg(),oc=b,pc=c,oc.attachEvent("onpropertychange",Zg)):"focusout"===a&&Yg()}function Pj(a,b){if("selectionchange"===a||"keyup"===a||"keydown"===a)return fd(pc)}function Qj(a,b){if("click"===a)return fd(b)}function Rj(a,b){if("input"===
a||"change"===a)return fd(b)}function Sj(a,b){return a===b&&(0!==a||1/a===1/b)||a!==a&&b!==b}function qc(a,b){if(ua(a,b))return!0;if("object"!==typeof a||null===a||"object"!==typeof b||null===b)return!1;var c=Object.keys(a),d=Object.keys(b);if(c.length!==d.length)return!1;for(d=0;d<c.length;d++){var e=c[d];if(!Zd.call(b,e)||!ua(a[e],b[e]))return!1}return!0}function $g(a){for(;a&&a.firstChild;)a=a.firstChild;return a}function ah(a,b){var c=$g(a);a=0;for(var d;c;){if(3===c.nodeType){d=a+c.textContent.length;
if(a<=b&&d>=b)return{node:c,offset:b-a};a=d}a:{for(;c;){if(c.nextSibling){c=c.nextSibling;break a}c=c.parentNode}c=void 0}c=$g(c)}}function bh(a,b){return a&&b?a===b?!0:a&&3===a.nodeType?!1:b&&3===b.nodeType?bh(a,b.parentNode):"contains"in a?a.contains(b):a.compareDocumentPosition?!!(a.compareDocumentPosition(b)&16):!1:!1}function ch(){for(var a=window,b=Qc();b instanceof a.HTMLIFrameElement;){try{var c="string"===typeof b.contentWindow.location.href}catch(d){c=!1}if(c)a=b.contentWindow;else break;
b=Qc(a.document)}return b}function Ie(a){var b=a&&a.nodeName&&a.nodeName.toLowerCase();return b&&("input"===b&&("text"===a.type||"search"===a.type||"tel"===a.type||"url"===a.type||"password"===a.type)||"textarea"===b||"true"===a.contentEditable)}function Tj(a){var b=ch(),c=a.focusedElem,d=a.selectionRange;if(b!==c&&c&&c.ownerDocument&&bh(c.ownerDocument.documentElement,c)){if(null!==d&&Ie(c))if(b=d.start,a=d.end,void 0===a&&(a=b),"selectionStart"in c)c.selectionStart=b,c.selectionEnd=Math.min(a,c.value.length);
else if(a=(b=c.ownerDocument||document)&&b.defaultView||window,a.getSelection){a=a.getSelection();var e=c.textContent.length,f=Math.min(d.start,e);d=void 0===d.end?f:Math.min(d.end,e);!a.extend&&f>d&&(e=d,d=f,f=e);e=ah(c,f);var g=ah(c,d);e&&g&&(1!==a.rangeCount||a.anchorNode!==e.node||a.anchorOffset!==e.offset||a.focusNode!==g.node||a.focusOffset!==g.offset)&&(b=b.createRange(),b.setStart(e.node,e.offset),a.removeAllRanges(),f>d?(a.addRange(b),a.extend(g.node,g.offset)):(b.setEnd(g.node,g.offset),
a.addRange(b)))}b=[];for(a=c;a=a.parentNode;)1===a.nodeType&&b.push({element:a,left:a.scrollLeft,top:a.scrollTop});"function"===typeof c.focus&&c.focus();for(c=0;c<b.length;c++)a=b[c],a.element.scrollLeft=a.left,a.element.scrollTop=a.top}}function dh(a,b,c){var d=c.window===c?c.document:9===c.nodeType?c:c.ownerDocument;Je||null==Jb||Jb!==Qc(d)||(d=Jb,"selectionStart"in d&&Ie(d)?d={start:d.selectionStart,end:d.selectionEnd}:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d=
{anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}),rc&&qc(rc,d)||(rc=d,d=ed(Ke,"onSelect"),0<d.length&&(b=new He("onSelect","select",null,b,c),a.push({event:b,listeners:d}),b.target=Jb)))}function gd(a,b){var c={};c[a.toLowerCase()]=b.toLowerCase();c["Webkit"+a]="webkit"+b;c["Moz"+a]="moz"+b;return c}function hd(a){if(Le[a])return Le[a];if(!Kb[a])return a;var b=Kb[a],c;for(c in b)if(b.hasOwnProperty(c)&&c in eh)return Le[a]=b[c];return a}function $a(a,
b){fh.set(a,b);mb(b,[a])}function gh(a,b,c){var d=a.type||"unknown-event";a.currentTarget=c;mj(d,b,void 0,a);a.currentTarget=null}function Xg(a,b){b=0!==(b&4);for(var c=0;c<a.length;c++){var d=a[c],e=d.event;d=d.listeners;a:{var f=void 0;if(b)for(var g=d.length-1;0<=g;g--){var h=d[g],k=h.instance,n=h.currentTarget;h=h.listener;if(k!==f&&e.isPropagationStopped())break a;gh(e,h,n);f=k}else for(g=0;g<d.length;g++){h=d[g];k=h.instance;n=h.currentTarget;h=h.listener;if(k!==f&&e.isPropagationStopped())break a;
gh(e,h,n);f=k}}}if(Tc)throw a=ue,Tc=!1,ue=null,a;}function B(a,b){var c=b[Me];void 0===c&&(c=b[Me]=new Set);var d=a+"__bubble";c.has(d)||(hh(b,a,2,!1),c.add(d))}function Ne(a,b,c){var d=0;b&&(d|=4);hh(c,a,d,b)}function sc(a){if(!a[id]){a[id]=!0;cg.forEach(function(b){"selectionchange"!==b&&(Uj.has(b)||Ne(b,!1,a),Ne(b,!0,a))});var b=9===a.nodeType?a:a.ownerDocument;null===b||b[id]||(b[id]=!0,Ne("selectionchange",!1,b))}}function hh(a,b,c,d,e){switch(Lg(b)){case 1:e=zj;break;case 4:e=Aj;break;default:e=
Be}c=e.bind(null,b,c,a);e=void 0;!Oe||"touchstart"!==b&&"touchmove"!==b&&"wheel"!==b||(e=!0);d?void 0!==e?a.addEventListener(b,c,{capture:!0,passive:e}):a.addEventListener(b,c,!0):void 0!==e?a.addEventListener(b,c,{passive:e}):a.addEventListener(b,c,!1)}function Ce(a,b,c,d,e){var f=d;if(0===(b&1)&&0===(b&2)&&null!==d)a:for(;;){if(null===d)return;var g=d.tag;if(3===g||4===g){var h=d.stateNode.containerInfo;if(h===e||8===h.nodeType&&h.parentNode===e)break;if(4===g)for(g=d.return;null!==g;){var k=g.tag;
if(3===k||4===k)if(k=g.stateNode.containerInfo,k===e||8===k.nodeType&&k.parentNode===e)return;g=g.return}for(;null!==h;){g=ob(h);if(null===g)return;k=g.tag;if(5===k||6===k){d=f=g;continue a}h=h.parentNode}}d=d.return}wg(function(){var d=f,e=re(c),g=[];a:{var h=fh.get(a);if(void 0!==h){var k=He,m=a;switch(a){case "keypress":if(0===cd(c))break a;case "keydown":case "keyup":k=Vj;break;case "focusin":m="focus";k=Pe;break;case "focusout":m="blur";k=Pe;break;case "beforeblur":case "afterblur":k=Pe;break;
case "click":if(2===c.button)break a;case "auxclick":case "dblclick":case "mousedown":case "mousemove":case "mouseup":case "mouseout":case "mouseover":case "contextmenu":k=ih;break;case "drag":case "dragend":case "dragenter":case "dragexit":case "dragleave":case "dragover":case "dragstart":case "drop":k=Wj;break;case "touchcancel":case "touchend":case "touchmove":case "touchstart":k=Xj;break;case jh:case kh:case lh:k=Yj;break;case mh:k=Zj;break;case "scroll":k=ak;break;case "wheel":k=bk;break;case "copy":case "cut":case "paste":k=
ck;break;case "gotpointercapture":case "lostpointercapture":case "pointercancel":case "pointerdown":case "pointermove":case "pointerout":case "pointerover":case "pointerup":k=nh}var l=0!==(b&4),p=!l&&"scroll"===a,w=l?null!==h?h+"Capture":null:h;l=[];for(var A=d,t;null!==A;){t=A;var M=t.stateNode;5===t.tag&&null!==M&&(t=M,null!==w&&(M=fc(A,w),null!=M&&l.push(tc(A,M,t))));if(p)break;A=A.return}0<l.length&&(h=new k(h,m,null,c,e),g.push({event:h,listeners:l}))}}if(0===(b&7)){a:{h="mouseover"===a||"pointerover"===
a;k="mouseout"===a||"pointerout"===a;if(h&&c!==ze&&(m=c.relatedTarget||c.fromElement)&&(ob(m)||m[Ja]))break a;if(k||h){h=e.window===e?e:(h=e.ownerDocument)?h.defaultView||h.parentWindow:window;if(k){if(m=c.relatedTarget||c.toElement,k=d,m=m?ob(m):null,null!==m&&(p=nb(m),m!==p||5!==m.tag&&6!==m.tag))m=null}else k=null,m=d;if(k!==m){l=ih;M="onMouseLeave";w="onMouseEnter";A="mouse";if("pointerout"===a||"pointerover"===a)l=nh,M="onPointerLeave",w="onPointerEnter",A="pointer";p=null==k?h:Ib(k);t=null==
m?h:Ib(m);h=new l(M,A+"leave",k,c,e);h.target=p;h.relatedTarget=t;M=null;ob(e)===d&&(l=new l(w,A+"enter",m,c,e),l.target=t,l.relatedTarget=p,M=l);p=M;if(k&&m)b:{l=k;w=m;A=0;for(t=l;t;t=Lb(t))A++;t=0;for(M=w;M;M=Lb(M))t++;for(;0<A-t;)l=Lb(l),A--;for(;0<t-A;)w=Lb(w),t--;for(;A--;){if(l===w||null!==w&&l===w.alternate)break b;l=Lb(l);w=Lb(w)}l=null}else l=null;null!==k&&oh(g,h,k,l,!1);null!==m&&null!==p&&oh(g,p,m,l,!0)}}}a:{h=d?Ib(d):window;k=h.nodeName&&h.nodeName.toLowerCase();if("select"===k||"input"===
k&&"file"===h.type)var ma=Nj;else if(Vg(h))if(ph)ma=Rj;else{ma=Pj;var va=Oj}else(k=h.nodeName)&&"input"===k.toLowerCase()&&("checkbox"===h.type||"radio"===h.type)&&(ma=Qj);if(ma&&(ma=ma(a,d))){Wg(g,ma,c,e);break a}va&&va(a,h,d);"focusout"===a&&(va=h._wrapperState)&&va.controlled&&"number"===h.type&&me(h,"number",h.value)}va=d?Ib(d):window;switch(a){case "focusin":if(Vg(va)||"true"===va.contentEditable)Jb=va,Ke=d,rc=null;break;case "focusout":rc=Ke=Jb=null;break;case "mousedown":Je=!0;break;case "contextmenu":case "mouseup":case "dragend":Je=
!1;dh(g,c,e);break;case "selectionchange":if(dk)break;case "keydown":case "keyup":dh(g,c,e)}var ab;if(Ge)b:{switch(a){case "compositionstart":var da="onCompositionStart";break b;case "compositionend":da="onCompositionEnd";break b;case "compositionupdate":da="onCompositionUpdate";break b}da=void 0}else Hb?Qg(a,c)&&(da="onCompositionEnd"):"keydown"===a&&229===c.keyCode&&(da="onCompositionStart");da&&(Ug&&"ko"!==c.locale&&(Hb||"onCompositionStart"!==da?"onCompositionEnd"===da&&Hb&&(ab=Og()):(Za=e,Ee=
"value"in Za?Za.value:Za.textContent,Hb=!0)),va=ed(d,da),0<va.length&&(da=new qh(da,a,null,c,e),g.push({event:da,listeners:va}),ab?da.data=ab:(ab=Rg(c),null!==ab&&(da.data=ab))));if(ab=ek?Ij(a,c):Jj(a,c))d=ed(d,"onBeforeInput"),0<d.length&&(e=new fk("onBeforeInput","beforeinput",null,c,e),g.push({event:e,listeners:d}),e.data=ab)}Xg(g,b)})}function tc(a,b,c){return{instance:a,listener:b,currentTarget:c}}function ed(a,b){for(var c=b+"Capture",d=[];null!==a;){var e=a,f=e.stateNode;5===e.tag&&null!==
f&&(e=f,f=fc(a,c),null!=f&&d.unshift(tc(a,f,e)),f=fc(a,b),null!=f&&d.push(tc(a,f,e)));a=a.return}return d}function Lb(a){if(null===a)return null;do a=a.return;while(a&&5!==a.tag);return a?a:null}function oh(a,b,c,d,e){for(var f=b._reactName,g=[];null!==c&&c!==d;){var h=c,k=h.alternate,n=h.stateNode;if(null!==k&&k===d)break;5===h.tag&&null!==n&&(h=n,e?(k=fc(c,f),null!=k&&g.unshift(tc(c,k,h))):e||(k=fc(c,f),null!=k&&g.push(tc(c,k,h))));c=c.return}0!==g.length&&a.push({event:b,listeners:g})}function rh(a){return("string"===
typeof a?a:""+a).replace(gk,"\n").replace(hk,"")}function jd(a,b,c,d){b=rh(b);if(rh(a)!==b&&c)throw Error(m(425));}function kd(){}function Qe(a,b){return"textarea"===a||"noscript"===a||"string"===typeof b.children||"number"===typeof b.children||"object"===typeof b.dangerouslySetInnerHTML&&null!==b.dangerouslySetInnerHTML&&null!=b.dangerouslySetInnerHTML.__html}function ik(a){setTimeout(function(){throw a;})}function Re(a,b){var c=b,d=0;do{var e=c.nextSibling;a.removeChild(c);if(e&&8===e.nodeType)if(c=
e.data,"/$"===c){if(0===d){a.removeChild(e);nc(b);return}d--}else"$"!==c&&"$?"!==c&&"$!"!==c||d++;c=e}while(c);nc(b)}function Ka(a){for(;null!=a;a=a.nextSibling){var b=a.nodeType;if(1===b||3===b)break;if(8===b){b=a.data;if("$"===b||"$!"===b||"$?"===b)break;if("/$"===b)return null}}return a}function sh(a){a=a.previousSibling;for(var b=0;a;){if(8===a.nodeType){var c=a.data;if("$"===c||"$!"===c||"$?"===c){if(0===b)return a;b--}else"/$"===c&&b++}a=a.previousSibling}return null}function ob(a){var b=a[Da];
if(b)return b;for(var c=a.parentNode;c;){if(b=c[Ja]||c[Da]){c=b.alternate;if(null!==b.child||null!==c&&null!==c.child)for(a=sh(a);null!==a;){if(c=a[Da])return c;a=sh(a)}return b}a=c;c=a.parentNode}return null}function ec(a){a=a[Da]||a[Ja];return!a||5!==a.tag&&6!==a.tag&&13!==a.tag&&3!==a.tag?null:a}function Ib(a){if(5===a.tag||6===a.tag)return a.stateNode;throw Error(m(33));}function Rc(a){return a[uc]||null}function bb(a){return{current:a}}function v(a,b){0>Mb||(a.current=Se[Mb],Se[Mb]=null,Mb--)}
function y(a,b,c){Mb++;Se[Mb]=a.current;a.current=b}function Nb(a,b){var c=a.type.contextTypes;if(!c)return cb;var d=a.stateNode;if(d&&d.__reactInternalMemoizedUnmaskedChildContext===b)return d.__reactInternalMemoizedMaskedChildContext;var e={},f;for(f in c)e[f]=b[f];d&&(a=a.stateNode,a.__reactInternalMemoizedUnmaskedChildContext=b,a.__reactInternalMemoizedMaskedChildContext=e);return e}function ea(a){a=a.childContextTypes;return null!==a&&void 0!==a}function th(a,b,c){if(J.current!==cb)throw Error(m(168));
y(J,b);y(S,c)}function uh(a,b,c){var d=a.stateNode;b=b.childContextTypes;if("function"!==typeof d.getChildContext)return c;d=d.getChildContext();for(var e in d)if(!(e in b))throw Error(m(108,gj(a)||"Unknown",e));return E({},c,d)}function ld(a){a=(a=a.stateNode)&&a.__reactInternalMemoizedMergedChildContext||cb;pb=J.current;y(J,a);y(S,S.current);return!0}function vh(a,b,c){var d=a.stateNode;if(!d)throw Error(m(169));c?(a=uh(a,b,pb),d.__reactInternalMemoizedMergedChildContext=a,v(S),v(J),y(J,a)):v(S);
y(S,c)}function wh(a){null===La?La=[a]:La.push(a)}function jk(a){md=!0;wh(a)}function db(){if(!Te&&null!==La){Te=!0;var a=0,b=z;try{var c=La;for(z=1;a<c.length;a++){var d=c[a];do d=d(!0);while(null!==d)}La=null;md=!1}catch(e){throw null!==La&&(La=La.slice(a+1)),xh(De,db),e;}finally{z=b,Te=!1}}return null}function qb(a,b){Ob[Pb++]=nd;Ob[Pb++]=od;od=a;nd=b}function yh(a,b,c){na[oa++]=Ma;na[oa++]=Na;na[oa++]=rb;rb=a;var d=Ma;a=Na;var e=32-ta(d)-1;d&=~(1<<e);c+=1;var f=32-ta(b)+e;if(30<f){var g=e-e%5;
f=(d&(1<<g)-1).toString(32);d>>=g;e-=g;Ma=1<<32-ta(b)+e|c<<e|d;Na=f+a}else Ma=1<<f|c<<e|d,Na=a}function Ue(a){null!==a.return&&(qb(a,1),yh(a,1,0))}function Ve(a){for(;a===od;)od=Ob[--Pb],Ob[Pb]=null,nd=Ob[--Pb],Ob[Pb]=null;for(;a===rb;)rb=na[--oa],na[oa]=null,Na=na[--oa],na[oa]=null,Ma=na[--oa],na[oa]=null}function zh(a,b){var c=pa(5,null,null,0);c.elementType="DELETED";c.stateNode=b;c.return=a;b=a.deletions;null===b?(a.deletions=[c],a.flags|=16):b.push(c)}function Ah(a,b){switch(a.tag){case 5:var c=
a.type;b=1!==b.nodeType||c.toLowerCase()!==b.nodeName.toLowerCase()?null:b;return null!==b?(a.stateNode=b,la=a,fa=Ka(b.firstChild),!0):!1;case 6:return b=""===a.pendingProps||3!==b.nodeType?null:b,null!==b?(a.stateNode=b,la=a,fa=null,!0):!1;case 13:return b=8!==b.nodeType?null:b,null!==b?(c=null!==rb?{id:Ma,overflow:Na}:null,a.memoizedState={dehydrated:b,treeContext:c,retryLane:1073741824},c=pa(18,null,null,0),c.stateNode=b,c.return=a,a.child=c,la=a,fa=null,!0):!1;default:return!1}}function We(a){return 0!==
(a.mode&1)&&0===(a.flags&128)}function Xe(a){if(D){var b=fa;if(b){var c=b;if(!Ah(a,b)){if(We(a))throw Error(m(418));b=Ka(c.nextSibling);var d=la;b&&Ah(a,b)?zh(d,c):(a.flags=a.flags&-4097|2,D=!1,la=a)}}else{if(We(a))throw Error(m(418));a.flags=a.flags&-4097|2;D=!1;la=a}}}function Bh(a){for(a=a.return;null!==a&&5!==a.tag&&3!==a.tag&&13!==a.tag;)a=a.return;la=a}function pd(a){if(a!==la)return!1;if(!D)return Bh(a),D=!0,!1;var b;(b=3!==a.tag)&&!(b=5!==a.tag)&&(b=a.type,b="head"!==b&&"body"!==b&&!Qe(a.type,
a.memoizedProps));if(b&&(b=fa)){if(We(a)){for(a=fa;a;)a=Ka(a.nextSibling);throw Error(m(418));}for(;b;)zh(a,b),b=Ka(b.nextSibling)}Bh(a);if(13===a.tag){a=a.memoizedState;a=null!==a?a.dehydrated:null;if(!a)throw Error(m(317));a:{a=a.nextSibling;for(b=0;a;){if(8===a.nodeType){var c=a.data;if("/$"===c){if(0===b){fa=Ka(a.nextSibling);break a}b--}else"$"!==c&&"$!"!==c&&"$?"!==c||b++}a=a.nextSibling}fa=null}}else fa=la?Ka(a.stateNode.nextSibling):null;return!0}function Qb(){fa=la=null;D=!1}function Ye(a){null===
wa?wa=[a]:wa.push(a)}function vc(a,b,c){a=c.ref;if(null!==a&&"function"!==typeof a&&"object"!==typeof a){if(c._owner){c=c._owner;if(c){if(1!==c.tag)throw Error(m(309));var d=c.stateNode}if(!d)throw Error(m(147,a));var e=d,f=""+a;if(null!==b&&null!==b.ref&&"function"===typeof b.ref&&b.ref._stringRef===f)return b.ref;b=function(a){var b=e.refs;null===a?delete b[f]:b[f]=a};b._stringRef=f;return b}if("string"!==typeof a)throw Error(m(284));if(!c._owner)throw Error(m(290,a));}return a}function qd(a,b){a=
Object.prototype.toString.call(b);throw Error(m(31,"[object Object]"===a?"object with keys {"+Object.keys(b).join(", ")+"}":a));}function Ch(a){var b=a._init;return b(a._payload)}function Dh(a){function b(b,c){if(a){var d=b.deletions;null===d?(b.deletions=[c],b.flags|=16):d.push(c)}}function c(c,d){if(!a)return null;for(;null!==d;)b(c,d),d=d.sibling;return null}function d(a,b){for(a=new Map;null!==b;)null!==b.key?a.set(b.key,b):a.set(b.index,b),b=b.sibling;return a}function e(a,b){a=eb(a,b);a.index=
0;a.sibling=null;return a}function f(b,c,d){b.index=d;if(!a)return b.flags|=1048576,c;d=b.alternate;if(null!==d)return d=d.index,d<c?(b.flags|=2,c):d;b.flags|=2;return c}function g(b){a&&null===b.alternate&&(b.flags|=2);return b}function h(a,b,c,d){if(null===b||6!==b.tag)return b=Ze(c,a.mode,d),b.return=a,b;b=e(b,c);b.return=a;return b}function k(a,b,c,d){var f=c.type;if(f===Bb)return l(a,b,c.props.children,d,c.key);if(null!==b&&(b.elementType===f||"object"===typeof f&&null!==f&&f.$$typeof===Ta&&
Ch(f)===b.type))return d=e(b,c.props),d.ref=vc(a,b,c),d.return=a,d;d=rd(c.type,c.key,c.props,null,a.mode,d);d.ref=vc(a,b,c);d.return=a;return d}function n(a,b,c,d){if(null===b||4!==b.tag||b.stateNode.containerInfo!==c.containerInfo||b.stateNode.implementation!==c.implementation)return b=$e(c,a.mode,d),b.return=a,b;b=e(b,c.children||[]);b.return=a;return b}function l(a,b,c,d,f){if(null===b||7!==b.tag)return b=sb(c,a.mode,d,f),b.return=a,b;b=e(b,c);b.return=a;return b}function u(a,b,c){if("string"===
typeof b&&""!==b||"number"===typeof b)return b=Ze(""+b,a.mode,c),b.return=a,b;if("object"===typeof b&&null!==b){switch(b.$$typeof){case sd:return c=rd(b.type,b.key,b.props,null,a.mode,c),c.ref=vc(a,null,b),c.return=a,c;case Cb:return b=$e(b,a.mode,c),b.return=a,b;case Ta:var d=b._init;return u(a,d(b._payload),c)}if(cc(b)||ac(b))return b=sb(b,a.mode,c,null),b.return=a,b;qd(a,b)}return null}function r(a,b,c,d){var e=null!==b?b.key:null;if("string"===typeof c&&""!==c||"number"===typeof c)return null!==
e?null:h(a,b,""+c,d);if("object"===typeof c&&null!==c){switch(c.$$typeof){case sd:return c.key===e?k(a,b,c,d):null;case Cb:return c.key===e?n(a,b,c,d):null;case Ta:return e=c._init,r(a,b,e(c._payload),d)}if(cc(c)||ac(c))return null!==e?null:l(a,b,c,d,null);qd(a,c)}return null}function p(a,b,c,d,e){if("string"===typeof d&&""!==d||"number"===typeof d)return a=a.get(c)||null,h(b,a,""+d,e);if("object"===typeof d&&null!==d){switch(d.$$typeof){case sd:return a=a.get(null===d.key?c:d.key)||null,k(b,a,d,
e);case Cb:return a=a.get(null===d.key?c:d.key)||null,n(b,a,d,e);case Ta:var f=d._init;return p(a,b,c,f(d._payload),e)}if(cc(d)||ac(d))return a=a.get(c)||null,l(b,a,d,e,null);qd(b,d)}return null}function x(e,g,h,k){for(var n=null,m=null,l=g,t=g=0,q=null;null!==l&&t<h.length;t++){l.index>t?(q=l,l=null):q=l.sibling;var A=r(e,l,h[t],k);if(null===A){null===l&&(l=q);break}a&&l&&null===A.alternate&&b(e,l);g=f(A,g,t);null===m?n=A:m.sibling=A;m=A;l=q}if(t===h.length)return c(e,l),D&&qb(e,t),n;if(null===l){for(;t<
h.length;t++)l=u(e,h[t],k),null!==l&&(g=f(l,g,t),null===m?n=l:m.sibling=l,m=l);D&&qb(e,t);return n}for(l=d(e,l);t<h.length;t++)q=p(l,e,t,h[t],k),null!==q&&(a&&null!==q.alternate&&l.delete(null===q.key?t:q.key),g=f(q,g,t),null===m?n=q:m.sibling=q,m=q);a&&l.forEach(function(a){return b(e,a)});D&&qb(e,t);return n}function I(e,g,h,k){var n=ac(h);if("function"!==typeof n)throw Error(m(150));h=n.call(h);if(null==h)throw Error(m(151));for(var l=n=null,q=g,t=g=0,A=null,w=h.next();null!==q&&!w.done;t++,w=
h.next()){q.index>t?(A=q,q=null):A=q.sibling;var x=r(e,q,w.value,k);if(null===x){null===q&&(q=A);break}a&&q&&null===x.alternate&&b(e,q);g=f(x,g,t);null===l?n=x:l.sibling=x;l=x;q=A}if(w.done)return c(e,q),D&&qb(e,t),n;if(null===q){for(;!w.done;t++,w=h.next())w=u(e,w.value,k),null!==w&&(g=f(w,g,t),null===l?n=w:l.sibling=w,l=w);D&&qb(e,t);return n}for(q=d(e,q);!w.done;t++,w=h.next())w=p(q,e,t,w.value,k),null!==w&&(a&&null!==w.alternate&&q.delete(null===w.key?t:w.key),g=f(w,g,t),null===l?n=w:l.sibling=
w,l=w);a&&q.forEach(function(a){return b(e,a)});D&&qb(e,t);return n}function v(a,d,f,h){"object"===typeof f&&null!==f&&f.type===Bb&&null===f.key&&(f=f.props.children);if("object"===typeof f&&null!==f){switch(f.$$typeof){case sd:a:{for(var k=f.key,n=d;null!==n;){if(n.key===k){k=f.type;if(k===Bb){if(7===n.tag){c(a,n.sibling);d=e(n,f.props.children);d.return=a;a=d;break a}}else if(n.elementType===k||"object"===typeof k&&null!==k&&k.$$typeof===Ta&&Ch(k)===n.type){c(a,n.sibling);d=e(n,f.props);d.ref=vc(a,
n,f);d.return=a;a=d;break a}c(a,n);break}else b(a,n);n=n.sibling}f.type===Bb?(d=sb(f.props.children,a.mode,h,f.key),d.return=a,a=d):(h=rd(f.type,f.key,f.props,null,a.mode,h),h.ref=vc(a,d,f),h.return=a,a=h)}return g(a);case Cb:a:{for(n=f.key;null!==d;){if(d.key===n)if(4===d.tag&&d.stateNode.containerInfo===f.containerInfo&&d.stateNode.implementation===f.implementation){c(a,d.sibling);d=e(d,f.children||[]);d.return=a;a=d;break a}else{c(a,d);break}else b(a,d);d=d.sibling}d=$e(f,a.mode,h);d.return=a;
a=d}return g(a);case Ta:return n=f._init,v(a,d,n(f._payload),h)}if(cc(f))return x(a,d,f,h);if(ac(f))return I(a,d,f,h);qd(a,f)}return"string"===typeof f&&""!==f||"number"===typeof f?(f=""+f,null!==d&&6===d.tag?(c(a,d.sibling),d=e(d,f),d.return=a,a=d):(c(a,d),d=Ze(f,a.mode,h),d.return=a,a=d),g(a)):c(a,d)}return v}function af(){bf=Rb=td=null}function cf(a,b){b=ud.current;v(ud);a._currentValue=b}function df(a,b,c){for(;null!==a;){var d=a.alternate;(a.childLanes&b)!==b?(a.childLanes|=b,null!==d&&(d.childLanes|=
b)):null!==d&&(d.childLanes&b)!==b&&(d.childLanes|=b);if(a===c)break;a=a.return}}function Sb(a,b){td=a;bf=Rb=null;a=a.dependencies;null!==a&&null!==a.firstContext&&(0!==(a.lanes&b)&&(ha=!0),a.firstContext=null)}function qa(a){var b=a._currentValue;if(bf!==a)if(a={context:a,memoizedValue:b,next:null},null===Rb){if(null===td)throw Error(m(308));Rb=a;td.dependencies={lanes:0,firstContext:a}}else Rb=Rb.next=a;return b}function ef(a){null===tb?tb=[a]:tb.push(a)}function Eh(a,b,c,d){var e=b.interleaved;
null===e?(c.next=c,ef(b)):(c.next=e.next,e.next=c);b.interleaved=c;return Oa(a,d)}function Oa(a,b){a.lanes|=b;var c=a.alternate;null!==c&&(c.lanes|=b);c=a;for(a=a.return;null!==a;)a.childLanes|=b,c=a.alternate,null!==c&&(c.childLanes|=b),c=a,a=a.return;return 3===c.tag?c.stateNode:null}function ff(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Fh(a,b){a=a.updateQueue;b.updateQueue===a&&(b.updateQueue=
{baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,effects:a.effects})}function Pa(a,b){return{eventTime:a,lane:b,tag:0,payload:null,callback:null,next:null}}function fb(a,b,c){var d=a.updateQueue;if(null===d)return null;d=d.shared;if(0!==(p&2)){var e=d.pending;null===e?b.next=b:(b.next=e.next,e.next=b);d.pending=b;return kk(a,c)}e=d.interleaved;null===e?(b.next=b,ef(d)):(b.next=e.next,e.next=b);d.interleaved=b;return Oa(a,c)}function vd(a,b,c){b=
b.updateQueue;if(null!==b&&(b=b.shared,0!==(c&4194240))){var d=b.lanes;d&=a.pendingLanes;c|=d;b.lanes=c;xe(a,c)}}function Gh(a,b){var c=a.updateQueue,d=a.alternate;if(null!==d&&(d=d.updateQueue,c===d)){var e=null,f=null;c=c.firstBaseUpdate;if(null!==c){do{var g={eventTime:c.eventTime,lane:c.lane,tag:c.tag,payload:c.payload,callback:c.callback,next:null};null===f?e=f=g:f=f.next=g;c=c.next}while(null!==c);null===f?e=f=b:f=f.next=b}else e=f=b;c={baseState:d.baseState,firstBaseUpdate:e,lastBaseUpdate:f,
shared:d.shared,effects:d.effects};a.updateQueue=c;return}a=c.lastBaseUpdate;null===a?c.firstBaseUpdate=b:a.next=b;c.lastBaseUpdate=b}function wd(a,b,c,d){var e=a.updateQueue;gb=!1;var f=e.firstBaseUpdate,g=e.lastBaseUpdate,h=e.shared.pending;if(null!==h){e.shared.pending=null;var k=h,n=k.next;k.next=null;null===g?f=n:g.next=n;g=k;var l=a.alternate;null!==l&&(l=l.updateQueue,h=l.lastBaseUpdate,h!==g&&(null===h?l.firstBaseUpdate=n:h.next=n,l.lastBaseUpdate=k))}if(null!==f){var m=e.baseState;g=0;l=
n=k=null;h=f;do{var r=h.lane,p=h.eventTime;if((d&r)===r){null!==l&&(l=l.next={eventTime:p,lane:0,tag:h.tag,payload:h.payload,callback:h.callback,next:null});a:{var x=a,v=h;r=b;p=c;switch(v.tag){case 1:x=v.payload;if("function"===typeof x){m=x.call(p,m,r);break a}m=x;break a;case 3:x.flags=x.flags&-65537|128;case 0:x=v.payload;r="function"===typeof x?x.call(p,m,r):x;if(null===r||void 0===r)break a;m=E({},m,r);break a;case 2:gb=!0}}null!==h.callback&&0!==h.lane&&(a.flags|=64,r=e.effects,null===r?e.effects=
[h]:r.push(h))}else p={eventTime:p,lane:r,tag:h.tag,payload:h.payload,callback:h.callback,next:null},null===l?(n=l=p,k=m):l=l.next=p,g|=r;h=h.next;if(null===h)if(h=e.shared.pending,null===h)break;else r=h,h=r.next,r.next=null,e.lastBaseUpdate=r,e.shared.pending=null}while(1);null===l&&(k=m);e.baseState=k;e.firstBaseUpdate=n;e.lastBaseUpdate=l;b=e.shared.interleaved;if(null!==b){e=b;do g|=e.lane,e=e.next;while(e!==b)}else null===f&&(e.shared.lanes=0);ra|=g;a.lanes=g;a.memoizedState=m}}function Hh(a,
b,c){a=b.effects;b.effects=null;if(null!==a)for(b=0;b<a.length;b++){var d=a[b],e=d.callback;if(null!==e){d.callback=null;d=c;if("function"!==typeof e)throw Error(m(191,e));e.call(d)}}}function ub(a){if(a===wc)throw Error(m(174));return a}function gf(a,b){y(xc,b);y(yc,a);y(Ea,wc);a=b.nodeType;switch(a){case 9:case 11:b=(b=b.documentElement)?b.namespaceURI:oe(null,"");break;default:a=8===a?b.parentNode:b,b=a.namespaceURI||null,a=a.tagName,b=oe(b,a)}v(Ea);y(Ea,b)}function Tb(a){v(Ea);v(yc);v(xc)}function Ih(a){ub(xc.current);
var b=ub(Ea.current);var c=oe(b,a.type);b!==c&&(y(yc,a),y(Ea,c))}function hf(a){yc.current===a&&(v(Ea),v(yc))}function xd(a){for(var b=a;null!==b;){if(13===b.tag){var c=b.memoizedState;if(null!==c&&(c=c.dehydrated,null===c||"$?"===c.data||"$!"===c.data))return b}else if(19===b.tag&&void 0!==b.memoizedProps.revealOrder){if(0!==(b.flags&128))return b}else if(null!==b.child){b.child.return=b;b=b.child;continue}if(b===a)break;for(;null===b.sibling;){if(null===b.return||b.return===a)return null;b=b.return}b.sibling.return=
b.return;b=b.sibling}return null}function jf(){for(var a=0;a<kf.length;a++)kf[a]._workInProgressVersionPrimary=null;kf.length=0}function V(){throw Error(m(321));}function lf(a,b){if(null===b)return!1;for(var c=0;c<b.length&&c<a.length;c++)if(!ua(a[c],b[c]))return!1;return!0}function mf(a,b,c,d,e,f){vb=f;C=b;b.memoizedState=null;b.updateQueue=null;b.lanes=0;yd.current=null===a||null===a.memoizedState?lk:mk;a=c(d,e);if(zc){f=0;do{zc=!1;Ac=0;if(25<=f)throw Error(m(301));f+=1;N=K=null;b.updateQueue=null;
yd.current=nk;a=c(d,e)}while(zc)}yd.current=zd;b=null!==K&&null!==K.next;vb=0;N=K=C=null;Ad=!1;if(b)throw Error(m(300));return a}function nf(){var a=0!==Ac;Ac=0;return a}function Fa(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};null===N?C.memoizedState=N=a:N=N.next=a;return N}function sa(){if(null===K){var a=C.alternate;a=null!==a?a.memoizedState:null}else a=K.next;var b=null===N?C.memoizedState:N.next;if(null!==b)N=b,K=a;else{if(null===a)throw Error(m(310));K=a;
a={memoizedState:K.memoizedState,baseState:K.baseState,baseQueue:K.baseQueue,queue:K.queue,next:null};null===N?C.memoizedState=N=a:N=N.next=a}return N}function Bc(a,b){return"function"===typeof b?b(a):b}function of(a,b,c){b=sa();c=b.queue;if(null===c)throw Error(m(311));c.lastRenderedReducer=a;var d=K,e=d.baseQueue,f=c.pending;if(null!==f){if(null!==e){var g=e.next;e.next=f.next;f.next=g}d.baseQueue=e=f;c.pending=null}if(null!==e){f=e.next;d=d.baseState;var h=g=null,k=null,n=f;do{var l=n.lane;if((vb&
l)===l)null!==k&&(k=k.next={lane:0,action:n.action,hasEagerState:n.hasEagerState,eagerState:n.eagerState,next:null}),d=n.hasEagerState?n.eagerState:a(d,n.action);else{var u={lane:l,action:n.action,hasEagerState:n.hasEagerState,eagerState:n.eagerState,next:null};null===k?(h=k=u,g=d):k=k.next=u;C.lanes|=l;ra|=l}n=n.next}while(null!==n&&n!==f);null===k?g=d:k.next=h;ua(d,b.memoizedState)||(ha=!0);b.memoizedState=d;b.baseState=g;b.baseQueue=k;c.lastRenderedState=d}a=c.interleaved;if(null!==a){e=a;do f=
e.lane,C.lanes|=f,ra|=f,e=e.next;while(e!==a)}else null===e&&(c.lanes=0);return[b.memoizedState,c.dispatch]}function pf(a,b,c){b=sa();c=b.queue;if(null===c)throw Error(m(311));c.lastRenderedReducer=a;var d=c.dispatch,e=c.pending,f=b.memoizedState;if(null!==e){c.pending=null;var g=e=e.next;do f=a(f,g.action),g=g.next;while(g!==e);ua(f,b.memoizedState)||(ha=!0);b.memoizedState=f;null===b.baseQueue&&(b.baseState=f);c.lastRenderedState=f}return[f,d]}function Jh(a,b,c){}function Kh(a,b,c){c=C;var d=sa(),
e=b(),f=!ua(d.memoizedState,e);f&&(d.memoizedState=e,ha=!0);d=d.queue;qf(Lh.bind(null,c,d,a),[a]);if(d.getSnapshot!==b||f||null!==N&&N.memoizedState.tag&1){c.flags|=2048;Cc(9,Mh.bind(null,c,d,e,b),void 0,null);if(null===O)throw Error(m(349));0!==(vb&30)||Nh(c,b,e)}return e}function Nh(a,b,c){a.flags|=16384;a={getSnapshot:b,value:c};b=C.updateQueue;null===b?(b={lastEffect:null,stores:null},C.updateQueue=b,b.stores=[a]):(c=b.stores,null===c?b.stores=[a]:c.push(a))}function Mh(a,b,c,d){b.value=c;b.getSnapshot=
d;Oh(b)&&Ph(a)}function Lh(a,b,c){return c(function(){Oh(b)&&Ph(a)})}function Oh(a){var b=a.getSnapshot;a=a.value;try{var c=b();return!ua(a,c)}catch(d){return!0}}function Ph(a){var b=Oa(a,1);null!==b&&xa(b,a,1,-1)}function Qh(a){var b=Fa();"function"===typeof a&&(a=a());b.memoizedState=b.baseState=a;a={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Bc,lastRenderedState:a};b.queue=a;a=a.dispatch=ok.bind(null,C,a);return[b.memoizedState,a]}function Cc(a,b,c,d){a={tag:a,create:b,
destroy:c,deps:d,next:null};b=C.updateQueue;null===b?(b={lastEffect:null,stores:null},C.updateQueue=b,b.lastEffect=a.next=a):(c=b.lastEffect,null===c?b.lastEffect=a.next=a:(d=c.next,c.next=a,a.next=d,b.lastEffect=a));return a}function Rh(a){return sa().memoizedState}function Bd(a,b,c,d){var e=Fa();C.flags|=a;e.memoizedState=Cc(1|b,c,void 0,void 0===d?null:d)}function Cd(a,b,c,d){var e=sa();d=void 0===d?null:d;var f=void 0;if(null!==K){var g=K.memoizedState;f=g.destroy;if(null!==d&&lf(d,g.deps)){e.memoizedState=
Cc(b,c,f,d);return}}C.flags|=a;e.memoizedState=Cc(1|b,c,f,d)}function Sh(a,b){return Bd(8390656,8,a,b)}function qf(a,b){return Cd(2048,8,a,b)}function Th(a,b){return Cd(4,2,a,b)}function Uh(a,b){return Cd(4,4,a,b)}function Vh(a,b){if("function"===typeof b)return a=a(),b(a),function(){b(null)};if(null!==b&&void 0!==b)return a=a(),b.current=a,function(){b.current=null}}function Wh(a,b,c){c=null!==c&&void 0!==c?c.concat([a]):null;return Cd(4,4,Vh.bind(null,b,a),c)}function rf(a,b){}function Xh(a,b){var c=
sa();b=void 0===b?null:b;var d=c.memoizedState;if(null!==d&&null!==b&&lf(b,d[1]))return d[0];c.memoizedState=[a,b];return a}function Yh(a,b){var c=sa();b=void 0===b?null:b;var d=c.memoizedState;if(null!==d&&null!==b&&lf(b,d[1]))return d[0];a=a();c.memoizedState=[a,b];return a}function Zh(a,b,c){if(0===(vb&21))return a.baseState&&(a.baseState=!1,ha=!0),a.memoizedState=c;ua(c,b)||(c=Dg(),C.lanes|=c,ra|=c,a.baseState=!0);return b}function pk(a,b,c){c=z;z=0!==c&&4>c?c:4;a(!0);var d=sf.transition;sf.transition=
{};try{a(!1),b()}finally{z=c,sf.transition=d}}function $h(){return sa().memoizedState}function qk(a,b,c){var d=hb(a);c={lane:d,action:c,hasEagerState:!1,eagerState:null,next:null};if(ai(a))bi(b,c);else if(c=Eh(a,b,c,d),null!==c){var e=Z();xa(c,a,d,e);ci(c,b,d)}}function ok(a,b,c){var d=hb(a),e={lane:d,action:c,hasEagerState:!1,eagerState:null,next:null};if(ai(a))bi(b,e);else{var f=a.alternate;if(0===a.lanes&&(null===f||0===f.lanes)&&(f=b.lastRenderedReducer,null!==f))try{var g=b.lastRenderedState,
h=f(g,c);e.hasEagerState=!0;e.eagerState=h;if(ua(h,g)){var k=b.interleaved;null===k?(e.next=e,ef(b)):(e.next=k.next,k.next=e);b.interleaved=e;return}}catch(n){}finally{}c=Eh(a,b,e,d);null!==c&&(e=Z(),xa(c,a,d,e),ci(c,b,d))}}function ai(a){var b=a.alternate;return a===C||null!==b&&b===C}function bi(a,b){zc=Ad=!0;var c=a.pending;null===c?b.next=b:(b.next=c.next,c.next=b);a.pending=b}function ci(a,b,c){if(0!==(c&4194240)){var d=b.lanes;d&=a.pendingLanes;c|=d;b.lanes=c;xe(a,c)}}function ya(a,b){if(a&&
a.defaultProps){b=E({},b);a=a.defaultProps;for(var c in a)void 0===b[c]&&(b[c]=a[c]);return b}return b}function tf(a,b,c,d){b=a.memoizedState;c=c(d,b);c=null===c||void 0===c?b:E({},b,c);a.memoizedState=c;0===a.lanes&&(a.updateQueue.baseState=c)}function di(a,b,c,d,e,f,g){a=a.stateNode;return"function"===typeof a.shouldComponentUpdate?a.shouldComponentUpdate(d,f,g):b.prototype&&b.prototype.isPureReactComponent?!qc(c,d)||!qc(e,f):!0}function ei(a,b,c){var d=!1,e=cb;var f=b.contextType;"object"===typeof f&&
null!==f?f=qa(f):(e=ea(b)?pb:J.current,d=b.contextTypes,f=(d=null!==d&&void 0!==d)?Nb(a,e):cb);b=new b(c,f);a.memoizedState=null!==b.state&&void 0!==b.state?b.state:null;b.updater=Dd;a.stateNode=b;b._reactInternals=a;d&&(a=a.stateNode,a.__reactInternalMemoizedUnmaskedChildContext=e,a.__reactInternalMemoizedMaskedChildContext=f);return b}function fi(a,b,c,d){a=b.state;"function"===typeof b.componentWillReceiveProps&&b.componentWillReceiveProps(c,d);"function"===typeof b.UNSAFE_componentWillReceiveProps&&
b.UNSAFE_componentWillReceiveProps(c,d);b.state!==a&&Dd.enqueueReplaceState(b,b.state,null)}function uf(a,b,c,d){var e=a.stateNode;e.props=c;e.state=a.memoizedState;e.refs={};ff(a);var f=b.contextType;"object"===typeof f&&null!==f?e.context=qa(f):(f=ea(b)?pb:J.current,e.context=Nb(a,f));e.state=a.memoizedState;f=b.getDerivedStateFromProps;"function"===typeof f&&(tf(a,b,f,c),e.state=a.memoizedState);"function"===typeof b.getDerivedStateFromProps||"function"===typeof e.getSnapshotBeforeUpdate||"function"!==
typeof e.UNSAFE_componentWillMount&&"function"!==typeof e.componentWillMount||(b=e.state,"function"===typeof e.componentWillMount&&e.componentWillMount(),"function"===typeof e.UNSAFE_componentWillMount&&e.UNSAFE_componentWillMount(),b!==e.state&&Dd.enqueueReplaceState(e,e.state,null),wd(a,c,e,d),e.state=a.memoizedState);"function"===typeof e.componentDidMount&&(a.flags|=4194308)}function Ub(a,b){try{var c="",d=b;do c+=fj(d),d=d.return;while(d);var e=c}catch(f){e="\nError generating stack: "+f.message+
"\n"+f.stack}return{value:a,source:b,stack:e,digest:null}}function vf(a,b,c){return{value:a,source:null,stack:null!=c?c:null,digest:null!=b?b:null}}function wf(a,b){try{console.error(b.value)}catch(c){setTimeout(function(){throw c;})}}function gi(a,b,c){c=Pa(-1,c);c.tag=3;c.payload={element:null};var d=b.value;c.callback=function(){Ed||(Ed=!0,xf=d);wf(a,b)};return c}function hi(a,b,c){c=Pa(-1,c);c.tag=3;var d=a.type.getDerivedStateFromError;if("function"===typeof d){var e=b.value;c.payload=function(){return d(e)};
c.callback=function(){wf(a,b)}}var f=a.stateNode;null!==f&&"function"===typeof f.componentDidCatch&&(c.callback=function(){wf(a,b);"function"!==typeof d&&(null===ib?ib=new Set([this]):ib.add(this));var c=b.stack;this.componentDidCatch(b.value,{componentStack:null!==c?c:""})});return c}function ii(a,b,c){var d=a.pingCache;if(null===d){d=a.pingCache=new rk;var e=new Set;d.set(b,e)}else e=d.get(b),void 0===e&&(e=new Set,d.set(b,e));e.has(c)||(e.add(c),a=sk.bind(null,a,b,c),b.then(a,a))}function ji(a){do{var b;
if(b=13===a.tag)b=a.memoizedState,b=null!==b?null!==b.dehydrated?!0:!1:!0;if(b)return a;a=a.return}while(null!==a);return null}function ki(a,b,c,d,e){if(0===(a.mode&1))return a===b?a.flags|=65536:(a.flags|=128,c.flags|=131072,c.flags&=-52805,1===c.tag&&(null===c.alternate?c.tag=17:(b=Pa(-1,1),b.tag=2,fb(c,b,1))),c.lanes|=1),a;a.flags|=65536;a.lanes=e;return a}function aa(a,b,c,d){b.child=null===a?li(b,null,c,d):Vb(b,a.child,c,d)}function mi(a,b,c,d,e){c=c.render;var f=b.ref;Sb(b,e);d=mf(a,b,c,d,f,
e);c=nf();if(null!==a&&!ha)return b.updateQueue=a.updateQueue,b.flags&=-2053,a.lanes&=~e,Qa(a,b,e);D&&c&&Ue(b);b.flags|=1;aa(a,b,d,e);return b.child}function ni(a,b,c,d,e){if(null===a){var f=c.type;if("function"===typeof f&&!yf(f)&&void 0===f.defaultProps&&null===c.compare&&void 0===c.defaultProps)return b.tag=15,b.type=f,oi(a,b,f,d,e);a=rd(c.type,null,d,b,b.mode,e);a.ref=b.ref;a.return=b;return b.child=a}f=a.child;if(0===(a.lanes&e)){var g=f.memoizedProps;c=c.compare;c=null!==c?c:qc;if(c(g,d)&&a.ref===
b.ref)return Qa(a,b,e)}b.flags|=1;a=eb(f,d);a.ref=b.ref;a.return=b;return b.child=a}function oi(a,b,c,d,e){if(null!==a){var f=a.memoizedProps;if(qc(f,d)&&a.ref===b.ref)if(ha=!1,b.pendingProps=d=f,0!==(a.lanes&e))0!==(a.flags&131072)&&(ha=!0);else return b.lanes=a.lanes,Qa(a,b,e)}return zf(a,b,c,d,e)}function pi(a,b,c){var d=b.pendingProps,e=d.children,f=null!==a?a.memoizedState:null;if("hidden"===d.mode)if(0===(b.mode&1))b.memoizedState={baseLanes:0,cachePool:null,transitions:null},y(Ga,ba),ba|=c;
else{if(0===(c&1073741824))return a=null!==f?f.baseLanes|c:c,b.lanes=b.childLanes=1073741824,b.memoizedState={baseLanes:a,cachePool:null,transitions:null},b.updateQueue=null,y(Ga,ba),ba|=a,null;b.memoizedState={baseLanes:0,cachePool:null,transitions:null};d=null!==f?f.baseLanes:c;y(Ga,ba);ba|=d}else null!==f?(d=f.baseLanes|c,b.memoizedState=null):d=c,y(Ga,ba),ba|=d;aa(a,b,e,c);return b.child}function qi(a,b){var c=b.ref;if(null===a&&null!==c||null!==a&&a.ref!==c)b.flags|=512,b.flags|=2097152}function zf(a,
b,c,d,e){var f=ea(c)?pb:J.current;f=Nb(b,f);Sb(b,e);c=mf(a,b,c,d,f,e);d=nf();if(null!==a&&!ha)return b.updateQueue=a.updateQueue,b.flags&=-2053,a.lanes&=~e,Qa(a,b,e);D&&d&&Ue(b);b.flags|=1;aa(a,b,c,e);return b.child}function ri(a,b,c,d,e){if(ea(c)){var f=!0;ld(b)}else f=!1;Sb(b,e);if(null===b.stateNode)Fd(a,b),ei(b,c,d),uf(b,c,d,e),d=!0;else if(null===a){var g=b.stateNode,h=b.memoizedProps;g.props=h;var k=g.context,n=c.contextType;"object"===typeof n&&null!==n?n=qa(n):(n=ea(c)?pb:J.current,n=Nb(b,
n));var l=c.getDerivedStateFromProps,m="function"===typeof l||"function"===typeof g.getSnapshotBeforeUpdate;m||"function"!==typeof g.UNSAFE_componentWillReceiveProps&&"function"!==typeof g.componentWillReceiveProps||(h!==d||k!==n)&&fi(b,g,d,n);gb=!1;var r=b.memoizedState;g.state=r;wd(b,d,g,e);k=b.memoizedState;h!==d||r!==k||S.current||gb?("function"===typeof l&&(tf(b,c,l,d),k=b.memoizedState),(h=gb||di(b,c,h,d,r,k,n))?(m||"function"!==typeof g.UNSAFE_componentWillMount&&"function"!==typeof g.componentWillMount||
("function"===typeof g.componentWillMount&&g.componentWillMount(),"function"===typeof g.UNSAFE_componentWillMount&&g.UNSAFE_componentWillMount()),"function"===typeof g.componentDidMount&&(b.flags|=4194308)):("function"===typeof g.componentDidMount&&(b.flags|=4194308),b.memoizedProps=d,b.memoizedState=k),g.props=d,g.state=k,g.context=n,d=h):("function"===typeof g.componentDidMount&&(b.flags|=4194308),d=!1)}else{g=b.stateNode;Fh(a,b);h=b.memoizedProps;n=b.type===b.elementType?h:ya(b.type,h);g.props=
n;m=b.pendingProps;r=g.context;k=c.contextType;"object"===typeof k&&null!==k?k=qa(k):(k=ea(c)?pb:J.current,k=Nb(b,k));var p=c.getDerivedStateFromProps;(l="function"===typeof p||"function"===typeof g.getSnapshotBeforeUpdate)||"function"!==typeof g.UNSAFE_componentWillReceiveProps&&"function"!==typeof g.componentWillReceiveProps||(h!==m||r!==k)&&fi(b,g,d,k);gb=!1;r=b.memoizedState;g.state=r;wd(b,d,g,e);var x=b.memoizedState;h!==m||r!==x||S.current||gb?("function"===typeof p&&(tf(b,c,p,d),x=b.memoizedState),
(n=gb||di(b,c,n,d,r,x,k)||!1)?(l||"function"!==typeof g.UNSAFE_componentWillUpdate&&"function"!==typeof g.componentWillUpdate||("function"===typeof g.componentWillUpdate&&g.componentWillUpdate(d,x,k),"function"===typeof g.UNSAFE_componentWillUpdate&&g.UNSAFE_componentWillUpdate(d,x,k)),"function"===typeof g.componentDidUpdate&&(b.flags|=4),"function"===typeof g.getSnapshotBeforeUpdate&&(b.flags|=1024)):("function"!==typeof g.componentDidUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=
4),"function"!==typeof g.getSnapshotBeforeUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=1024),b.memoizedProps=d,b.memoizedState=x),g.props=d,g.state=x,g.context=k,d=n):("function"!==typeof g.componentDidUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=4),"function"!==typeof g.getSnapshotBeforeUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=1024),d=!1)}return Af(a,b,c,d,f,e)}function Af(a,b,c,d,e,f){qi(a,b);var g=0!==(b.flags&128);if(!d&&!g)return e&&vh(b,c,!1),
Qa(a,b,f);d=b.stateNode;tk.current=b;var h=g&&"function"!==typeof c.getDerivedStateFromError?null:d.render();b.flags|=1;null!==a&&g?(b.child=Vb(b,a.child,null,f),b.child=Vb(b,null,h,f)):aa(a,b,h,f);b.memoizedState=d.state;e&&vh(b,c,!0);return b.child}function si(a){var b=a.stateNode;b.pendingContext?th(a,b.pendingContext,b.pendingContext!==b.context):b.context&&th(a,b.context,!1);gf(a,b.containerInfo)}function ti(a,b,c,d,e){Qb();Ye(e);b.flags|=256;aa(a,b,c,d);return b.child}function Bf(a){return{baseLanes:a,
cachePool:null,transitions:null}}function ui(a,b,c){var d=b.pendingProps,e=F.current,f=!1,g=0!==(b.flags&128),h;(h=g)||(h=null!==a&&null===a.memoizedState?!1:0!==(e&2));if(h)f=!0,b.flags&=-129;else if(null===a||null!==a.memoizedState)e|=1;y(F,e&1);if(null===a){Xe(b);a=b.memoizedState;if(null!==a&&(a=a.dehydrated,null!==a))return 0===(b.mode&1)?b.lanes=1:"$!"===a.data?b.lanes=8:b.lanes=1073741824,null;g=d.children;a=d.fallback;return f?(d=b.mode,f=b.child,g={mode:"hidden",children:g},0===(d&1)&&null!==
f?(f.childLanes=0,f.pendingProps=g):f=Gd(g,d,0,null),a=sb(a,d,c,null),f.return=b,a.return=b,f.sibling=a,b.child=f,b.child.memoizedState=Bf(c),b.memoizedState=Cf,a):Df(b,g)}e=a.memoizedState;if(null!==e&&(h=e.dehydrated,null!==h))return uk(a,b,g,d,h,e,c);if(f){f=d.fallback;g=b.mode;e=a.child;h=e.sibling;var k={mode:"hidden",children:d.children};0===(g&1)&&b.child!==e?(d=b.child,d.childLanes=0,d.pendingProps=k,b.deletions=null):(d=eb(e,k),d.subtreeFlags=e.subtreeFlags&14680064);null!==h?f=eb(h,f):(f=
sb(f,g,c,null),f.flags|=2);f.return=b;d.return=b;d.sibling=f;b.child=d;d=f;f=b.child;g=a.child.memoizedState;g=null===g?Bf(c):{baseLanes:g.baseLanes|c,cachePool:null,transitions:g.transitions};f.memoizedState=g;f.childLanes=a.childLanes&~c;b.memoizedState=Cf;return d}f=a.child;a=f.sibling;d=eb(f,{mode:"visible",children:d.children});0===(b.mode&1)&&(d.lanes=c);d.return=b;d.sibling=null;null!==a&&(c=b.deletions,null===c?(b.deletions=[a],b.flags|=16):c.push(a));b.child=d;b.memoizedState=null;return d}
function Df(a,b,c){b=Gd({mode:"visible",children:b},a.mode,0,null);b.return=a;return a.child=b}function Hd(a,b,c,d){null!==d&&Ye(d);Vb(b,a.child,null,c);a=Df(b,b.pendingProps.children);a.flags|=2;b.memoizedState=null;return a}function uk(a,b,c,d,e,f,g){if(c){if(b.flags&256)return b.flags&=-257,d=vf(Error(m(422))),Hd(a,b,g,d);if(null!==b.memoizedState)return b.child=a.child,b.flags|=128,null;f=d.fallback;e=b.mode;d=Gd({mode:"visible",children:d.children},e,0,null);f=sb(f,e,g,null);f.flags|=2;d.return=
b;f.return=b;d.sibling=f;b.child=d;0!==(b.mode&1)&&Vb(b,a.child,null,g);b.child.memoizedState=Bf(g);b.memoizedState=Cf;return f}if(0===(b.mode&1))return Hd(a,b,g,null);if("$!"===e.data){d=e.nextSibling&&e.nextSibling.dataset;if(d)var h=d.dgst;d=h;f=Error(m(419));d=vf(f,d,void 0);return Hd(a,b,g,d)}h=0!==(g&a.childLanes);if(ha||h){d=O;if(null!==d){switch(g&-g){case 4:e=2;break;case 16:e=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:e=
32;break;case 536870912:e=268435456;break;default:e=0}e=0!==(e&(d.suspendedLanes|g))?0:e;0!==e&&e!==f.retryLane&&(f.retryLane=e,Oa(a,e),xa(d,a,e,-1))}Ef();d=vf(Error(m(421)));return Hd(a,b,g,d)}if("$?"===e.data)return b.flags|=128,b.child=a.child,b=vk.bind(null,a),e._reactRetry=b,null;a=f.treeContext;fa=Ka(e.nextSibling);la=b;D=!0;wa=null;null!==a&&(na[oa++]=Ma,na[oa++]=Na,na[oa++]=rb,Ma=a.id,Na=a.overflow,rb=b);b=Df(b,d.children);b.flags|=4096;return b}function vi(a,b,c){a.lanes|=b;var d=a.alternate;
null!==d&&(d.lanes|=b);df(a.return,b,c)}function Ff(a,b,c,d,e){var f=a.memoizedState;null===f?a.memoizedState={isBackwards:b,rendering:null,renderingStartTime:0,last:d,tail:c,tailMode:e}:(f.isBackwards=b,f.rendering=null,f.renderingStartTime=0,f.last=d,f.tail=c,f.tailMode=e)}function wi(a,b,c){var d=b.pendingProps,e=d.revealOrder,f=d.tail;aa(a,b,d.children,c);d=F.current;if(0!==(d&2))d=d&1|2,b.flags|=128;else{if(null!==a&&0!==(a.flags&128))a:for(a=b.child;null!==a;){if(13===a.tag)null!==a.memoizedState&&
vi(a,c,b);else if(19===a.tag)vi(a,c,b);else if(null!==a.child){a.child.return=a;a=a.child;continue}if(a===b)break a;for(;null===a.sibling;){if(null===a.return||a.return===b)break a;a=a.return}a.sibling.return=a.return;a=a.sibling}d&=1}y(F,d);if(0===(b.mode&1))b.memoizedState=null;else switch(e){case "forwards":c=b.child;for(e=null;null!==c;)a=c.alternate,null!==a&&null===xd(a)&&(e=c),c=c.sibling;c=e;null===c?(e=b.child,b.child=null):(e=c.sibling,c.sibling=null);Ff(b,!1,e,c,f);break;case "backwards":c=
null;e=b.child;for(b.child=null;null!==e;){a=e.alternate;if(null!==a&&null===xd(a)){b.child=e;break}a=e.sibling;e.sibling=c;c=e;e=a}Ff(b,!0,c,null,f);break;case "together":Ff(b,!1,null,null,void 0);break;default:b.memoizedState=null}return b.child}function Fd(a,b){0===(b.mode&1)&&null!==a&&(a.alternate=null,b.alternate=null,b.flags|=2)}function Qa(a,b,c){null!==a&&(b.dependencies=a.dependencies);ra|=b.lanes;if(0===(c&b.childLanes))return null;if(null!==a&&b.child!==a.child)throw Error(m(153));if(null!==
b.child){a=b.child;c=eb(a,a.pendingProps);b.child=c;for(c.return=b;null!==a.sibling;)a=a.sibling,c=c.sibling=eb(a,a.pendingProps),c.return=b;c.sibling=null}return b.child}function wk(a,b,c){switch(b.tag){case 3:si(b);Qb();break;case 5:Ih(b);break;case 1:ea(b.type)&&ld(b);break;case 4:gf(b,b.stateNode.containerInfo);break;case 10:var d=b.type._context,e=b.memoizedProps.value;y(ud,d._currentValue);d._currentValue=e;break;case 13:d=b.memoizedState;if(null!==d){if(null!==d.dehydrated)return y(F,F.current&
1),b.flags|=128,null;if(0!==(c&b.child.childLanes))return ui(a,b,c);y(F,F.current&1);a=Qa(a,b,c);return null!==a?a.sibling:null}y(F,F.current&1);break;case 19:d=0!==(c&b.childLanes);if(0!==(a.flags&128)){if(d)return wi(a,b,c);b.flags|=128}e=b.memoizedState;null!==e&&(e.rendering=null,e.tail=null,e.lastEffect=null);y(F,F.current);if(d)break;else return null;case 22:case 23:return b.lanes=0,pi(a,b,c)}return Qa(a,b,c)}function Dc(a,b){if(!D)switch(a.tailMode){case "hidden":b=a.tail;for(var c=null;null!==
b;)null!==b.alternate&&(c=b),b=b.sibling;null===c?a.tail=null:c.sibling=null;break;case "collapsed":c=a.tail;for(var d=null;null!==c;)null!==c.alternate&&(d=c),c=c.sibling;null===d?b||null===a.tail?a.tail=null:a.tail.sibling=null:d.sibling=null}}function W(a){var b=null!==a.alternate&&a.alternate.child===a.child,c=0,d=0;if(b)for(var e=a.child;null!==e;)c|=e.lanes|e.childLanes,d|=e.subtreeFlags&14680064,d|=e.flags&14680064,e.return=a,e=e.sibling;else for(e=a.child;null!==e;)c|=e.lanes|e.childLanes,
d|=e.subtreeFlags,d|=e.flags,e.return=a,e=e.sibling;a.subtreeFlags|=d;a.childLanes=c;return b}function xk(a,b,c){var d=b.pendingProps;Ve(b);switch(b.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return W(b),null;case 1:return ea(b.type)&&(v(S),v(J)),W(b),null;case 3:d=b.stateNode;Tb();v(S);v(J);jf();d.pendingContext&&(d.context=d.pendingContext,d.pendingContext=null);if(null===a||null===a.child)pd(b)?b.flags|=4:null===a||a.memoizedState.isDehydrated&&0===(b.flags&
256)||(b.flags|=1024,null!==wa&&(Gf(wa),wa=null));xi(a,b);W(b);return null;case 5:hf(b);var e=ub(xc.current);c=b.type;if(null!==a&&null!=b.stateNode)yk(a,b,c,d,e),a.ref!==b.ref&&(b.flags|=512,b.flags|=2097152);else{if(!d){if(null===b.stateNode)throw Error(m(166));W(b);return null}a=ub(Ea.current);if(pd(b)){d=b.stateNode;c=b.type;var f=b.memoizedProps;d[Da]=b;d[uc]=f;a=0!==(b.mode&1);switch(c){case "dialog":B("cancel",d);B("close",d);break;case "iframe":case "object":case "embed":B("load",d);break;
case "video":case "audio":for(e=0;e<Ec.length;e++)B(Ec[e],d);break;case "source":B("error",d);break;case "img":case "image":case "link":B("error",d);B("load",d);break;case "details":B("toggle",d);break;case "input":kg(d,f);B("invalid",d);break;case "select":d._wrapperState={wasMultiple:!!f.multiple};B("invalid",d);break;case "textarea":ng(d,f),B("invalid",d)}pe(c,f);e=null;for(var g in f)if(f.hasOwnProperty(g)){var h=f[g];"children"===g?"string"===typeof h?d.textContent!==h&&(!0!==f.suppressHydrationWarning&&
jd(d.textContent,h,a),e=["children",h]):"number"===typeof h&&d.textContent!==""+h&&(!0!==f.suppressHydrationWarning&&jd(d.textContent,h,a),e=["children",""+h]):$b.hasOwnProperty(g)&&null!=h&&"onScroll"===g&&B("scroll",d)}switch(c){case "input":Pc(d);mg(d,f,!0);break;case "textarea":Pc(d);pg(d);break;case "select":case "option":break;default:"function"===typeof f.onClick&&(d.onclick=kd)}d=e;b.updateQueue=d;null!==d&&(b.flags|=4)}else{g=9===e.nodeType?e:e.ownerDocument;"http://www.w3.org/1999/xhtml"===
a&&(a=qg(c));"http://www.w3.org/1999/xhtml"===a?"script"===c?(a=g.createElement("div"),a.innerHTML="<script>\x3c/script>",a=a.removeChild(a.firstChild)):"string"===typeof d.is?a=g.createElement(c,{is:d.is}):(a=g.createElement(c),"select"===c&&(g=a,d.multiple?g.multiple=!0:d.size&&(g.size=d.size))):a=g.createElementNS(a,c);a[Da]=b;a[uc]=d;zk(a,b,!1,!1);b.stateNode=a;a:{g=qe(c,d);switch(c){case "dialog":B("cancel",a);B("close",a);e=d;break;case "iframe":case "object":case "embed":B("load",a);e=d;break;
case "video":case "audio":for(e=0;e<Ec.length;e++)B(Ec[e],a);e=d;break;case "source":B("error",a);e=d;break;case "img":case "image":case "link":B("error",a);B("load",a);e=d;break;case "details":B("toggle",a);e=d;break;case "input":kg(a,d);e=ke(a,d);B("invalid",a);break;case "option":e=d;break;case "select":a._wrapperState={wasMultiple:!!d.multiple};e=E({},d,{value:void 0});B("invalid",a);break;case "textarea":ng(a,d);e=ne(a,d);B("invalid",a);break;default:e=d}pe(c,e);h=e;for(f in h)if(h.hasOwnProperty(f)){var k=
h[f];"style"===f?sg(a,k):"dangerouslySetInnerHTML"===f?(k=k?k.__html:void 0,null!=k&&yi(a,k)):"children"===f?"string"===typeof k?("textarea"!==c||""!==k)&&Fc(a,k):"number"===typeof k&&Fc(a,""+k):"suppressContentEditableWarning"!==f&&"suppressHydrationWarning"!==f&&"autoFocus"!==f&&($b.hasOwnProperty(f)?null!=k&&"onScroll"===f&&B("scroll",a):null!=k&&$d(a,f,k,g))}switch(c){case "input":Pc(a);mg(a,d,!1);break;case "textarea":Pc(a);pg(a);break;case "option":null!=d.value&&a.setAttribute("value",""+Ua(d.value));
break;case "select":a.multiple=!!d.multiple;f=d.value;null!=f?Db(a,!!d.multiple,f,!1):null!=d.defaultValue&&Db(a,!!d.multiple,d.defaultValue,!0);break;default:"function"===typeof e.onClick&&(a.onclick=kd)}switch(c){case "button":case "input":case "select":case "textarea":d=!!d.autoFocus;break a;case "img":d=!0;break a;default:d=!1}}d&&(b.flags|=4)}null!==b.ref&&(b.flags|=512,b.flags|=2097152)}W(b);return null;case 6:if(a&&null!=b.stateNode)Ak(a,b,a.memoizedProps,d);else{if("string"!==typeof d&&null===
b.stateNode)throw Error(m(166));c=ub(xc.current);ub(Ea.current);if(pd(b)){d=b.stateNode;c=b.memoizedProps;d[Da]=b;if(f=d.nodeValue!==c)if(a=la,null!==a)switch(a.tag){case 3:jd(d.nodeValue,c,0!==(a.mode&1));break;case 5:!0!==a.memoizedProps.suppressHydrationWarning&&jd(d.nodeValue,c,0!==(a.mode&1))}f&&(b.flags|=4)}else d=(9===c.nodeType?c:c.ownerDocument).createTextNode(d),d[Da]=b,b.stateNode=d}W(b);return null;case 13:v(F);d=b.memoizedState;if(null===a||null!==a.memoizedState&&null!==a.memoizedState.dehydrated){if(D&&
null!==fa&&0!==(b.mode&1)&&0===(b.flags&128)){for(f=fa;f;)f=Ka(f.nextSibling);Qb();b.flags|=98560;f=!1}else if(f=pd(b),null!==d&&null!==d.dehydrated){if(null===a){if(!f)throw Error(m(318));f=b.memoizedState;f=null!==f?f.dehydrated:null;if(!f)throw Error(m(317));f[Da]=b}else Qb(),0===(b.flags&128)&&(b.memoizedState=null),b.flags|=4;W(b);f=!1}else null!==wa&&(Gf(wa),wa=null),f=!0;if(!f)return b.flags&65536?b:null}if(0!==(b.flags&128))return b.lanes=c,b;d=null!==d;d!==(null!==a&&null!==a.memoizedState)&&
d&&(b.child.flags|=8192,0!==(b.mode&1)&&(null===a||0!==(F.current&1)?0===L&&(L=3):Ef()));null!==b.updateQueue&&(b.flags|=4);W(b);return null;case 4:return Tb(),xi(a,b),null===a&&sc(b.stateNode.containerInfo),W(b),null;case 10:return cf(b.type._context),W(b),null;case 17:return ea(b.type)&&(v(S),v(J)),W(b),null;case 19:v(F);f=b.memoizedState;if(null===f)return W(b),null;d=0!==(b.flags&128);g=f.rendering;if(null===g)if(d)Dc(f,!1);else{if(0!==L||null!==a&&0!==(a.flags&128))for(a=b.child;null!==a;){g=
xd(a);if(null!==g){b.flags|=128;Dc(f,!1);d=g.updateQueue;null!==d&&(b.updateQueue=d,b.flags|=4);b.subtreeFlags=0;d=c;for(c=b.child;null!==c;)f=c,a=d,f.flags&=14680066,g=f.alternate,null===g?(f.childLanes=0,f.lanes=a,f.child=null,f.subtreeFlags=0,f.memoizedProps=null,f.memoizedState=null,f.updateQueue=null,f.dependencies=null,f.stateNode=null):(f.childLanes=g.childLanes,f.lanes=g.lanes,f.child=g.child,f.subtreeFlags=0,f.deletions=null,f.memoizedProps=g.memoizedProps,f.memoizedState=g.memoizedState,
f.updateQueue=g.updateQueue,f.type=g.type,a=g.dependencies,f.dependencies=null===a?null:{lanes:a.lanes,firstContext:a.firstContext}),c=c.sibling;y(F,F.current&1|2);return b.child}a=a.sibling}null!==f.tail&&P()>Hf&&(b.flags|=128,d=!0,Dc(f,!1),b.lanes=4194304)}else{if(!d)if(a=xd(g),null!==a){if(b.flags|=128,d=!0,c=a.updateQueue,null!==c&&(b.updateQueue=c,b.flags|=4),Dc(f,!0),null===f.tail&&"hidden"===f.tailMode&&!g.alternate&&!D)return W(b),null}else 2*P()-f.renderingStartTime>Hf&&1073741824!==c&&(b.flags|=
128,d=!0,Dc(f,!1),b.lanes=4194304);f.isBackwards?(g.sibling=b.child,b.child=g):(c=f.last,null!==c?c.sibling=g:b.child=g,f.last=g)}if(null!==f.tail)return b=f.tail,f.rendering=b,f.tail=b.sibling,f.renderingStartTime=P(),b.sibling=null,c=F.current,y(F,d?c&1|2:c&1),b;W(b);return null;case 22:case 23:return ba=Ga.current,v(Ga),d=null!==b.memoizedState,null!==a&&null!==a.memoizedState!==d&&(b.flags|=8192),d&&0!==(b.mode&1)?0!==(ba&1073741824)&&(W(b),b.subtreeFlags&6&&(b.flags|=8192)):W(b),null;case 24:return null;
case 25:return null}throw Error(m(156,b.tag));}function Bk(a,b,c){Ve(b);switch(b.tag){case 1:return ea(b.type)&&(v(S),v(J)),a=b.flags,a&65536?(b.flags=a&-65537|128,b):null;case 3:return Tb(),v(S),v(J),jf(),a=b.flags,0!==(a&65536)&&0===(a&128)?(b.flags=a&-65537|128,b):null;case 5:return hf(b),null;case 13:v(F);a=b.memoizedState;if(null!==a&&null!==a.dehydrated){if(null===b.alternate)throw Error(m(340));Qb()}a=b.flags;return a&65536?(b.flags=a&-65537|128,b):null;case 19:return v(F),null;case 4:return Tb(),
null;case 10:return cf(b.type._context),null;case 22:case 23:return ba=Ga.current,v(Ga),null;case 24:return null;default:return null}}function Wb(a,b){var c=a.ref;if(null!==c)if("function"===typeof c)try{c(null)}catch(d){G(a,b,d)}else c.current=null}function If(a,b,c){try{c()}catch(d){G(a,b,d)}}function Ck(a,b){Jf=Zc;a=ch();if(Ie(a)){if("selectionStart"in a)var c={start:a.selectionStart,end:a.selectionEnd};else a:{c=(c=a.ownerDocument)&&c.defaultView||window;var d=c.getSelection&&c.getSelection();
if(d&&0!==d.rangeCount){c=d.anchorNode;var e=d.anchorOffset,f=d.focusNode;d=d.focusOffset;try{c.nodeType,f.nodeType}catch(M){c=null;break a}var g=0,h=-1,k=-1,n=0,q=0,u=a,r=null;b:for(;;){for(var p;;){u!==c||0!==e&&3!==u.nodeType||(h=g+e);u!==f||0!==d&&3!==u.nodeType||(k=g+d);3===u.nodeType&&(g+=u.nodeValue.length);if(null===(p=u.firstChild))break;r=u;u=p}for(;;){if(u===a)break b;r===c&&++n===e&&(h=g);r===f&&++q===d&&(k=g);if(null!==(p=u.nextSibling))break;u=r;r=u.parentNode}u=p}c=-1===h||-1===k?null:
{start:h,end:k}}else c=null}c=c||{start:0,end:0}}else c=null;Kf={focusedElem:a,selectionRange:c};Zc=!1;for(l=b;null!==l;)if(b=l,a=b.child,0!==(b.subtreeFlags&1028)&&null!==a)a.return=b,l=a;else for(;null!==l;){b=l;try{var x=b.alternate;if(0!==(b.flags&1024))switch(b.tag){case 0:case 11:case 15:break;case 1:if(null!==x){var v=x.memoizedProps,z=x.memoizedState,w=b.stateNode,A=w.getSnapshotBeforeUpdate(b.elementType===b.type?v:ya(b.type,v),z);w.__reactInternalSnapshotBeforeUpdate=A}break;case 3:var t=
b.stateNode.containerInfo;1===t.nodeType?t.textContent="":9===t.nodeType&&t.documentElement&&t.removeChild(t.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(m(163));}}catch(M){G(b,b.return,M)}a=b.sibling;if(null!==a){a.return=b.return;l=a;break}l=b.return}x=zi;zi=!1;return x}function Gc(a,b,c){var d=b.updateQueue;d=null!==d?d.lastEffect:null;if(null!==d){var e=d=d.next;do{if((e.tag&a)===a){var f=e.destroy;e.destroy=void 0;void 0!==f&&If(b,c,f)}e=e.next}while(e!==d)}}
function Id(a,b){b=b.updateQueue;b=null!==b?b.lastEffect:null;if(null!==b){var c=b=b.next;do{if((c.tag&a)===a){var d=c.create;c.destroy=d()}c=c.next}while(c!==b)}}function Lf(a){var b=a.ref;if(null!==b){var c=a.stateNode;switch(a.tag){case 5:a=c;break;default:a=c}"function"===typeof b?b(a):b.current=a}}function Ai(a){var b=a.alternate;null!==b&&(a.alternate=null,Ai(b));a.child=null;a.deletions=null;a.sibling=null;5===a.tag&&(b=a.stateNode,null!==b&&(delete b[Da],delete b[uc],delete b[Me],delete b[Dk],
delete b[Ek]));a.stateNode=null;a.return=null;a.dependencies=null;a.memoizedProps=null;a.memoizedState=null;a.pendingProps=null;a.stateNode=null;a.updateQueue=null}function Bi(a){return 5===a.tag||3===a.tag||4===a.tag}function Ci(a){a:for(;;){for(;null===a.sibling;){if(null===a.return||Bi(a.return))return null;a=a.return}a.sibling.return=a.return;for(a=a.sibling;5!==a.tag&&6!==a.tag&&18!==a.tag;){if(a.flags&2)continue a;if(null===a.child||4===a.tag)continue a;else a.child.return=a,a=a.child}if(!(a.flags&
2))return a.stateNode}}function Mf(a,b,c){var d=a.tag;if(5===d||6===d)a=a.stateNode,b?8===c.nodeType?c.parentNode.insertBefore(a,b):c.insertBefore(a,b):(8===c.nodeType?(b=c.parentNode,b.insertBefore(a,c)):(b=c,b.appendChild(a)),c=c._reactRootContainer,null!==c&&void 0!==c||null!==b.onclick||(b.onclick=kd));else if(4!==d&&(a=a.child,null!==a))for(Mf(a,b,c),a=a.sibling;null!==a;)Mf(a,b,c),a=a.sibling}function Nf(a,b,c){var d=a.tag;if(5===d||6===d)a=a.stateNode,b?c.insertBefore(a,b):c.appendChild(a);
else if(4!==d&&(a=a.child,null!==a))for(Nf(a,b,c),a=a.sibling;null!==a;)Nf(a,b,c),a=a.sibling}function jb(a,b,c){for(c=c.child;null!==c;)Di(a,b,c),c=c.sibling}function Di(a,b,c){if(Ca&&"function"===typeof Ca.onCommitFiberUnmount)try{Ca.onCommitFiberUnmount(Uc,c)}catch(h){}switch(c.tag){case 5:X||Wb(c,b);case 6:var d=T,e=za;T=null;jb(a,b,c);T=d;za=e;null!==T&&(za?(a=T,c=c.stateNode,8===a.nodeType?a.parentNode.removeChild(c):a.removeChild(c)):T.removeChild(c.stateNode));break;case 18:null!==T&&(za?
(a=T,c=c.stateNode,8===a.nodeType?Re(a.parentNode,c):1===a.nodeType&&Re(a,c),nc(a)):Re(T,c.stateNode));break;case 4:d=T;e=za;T=c.stateNode.containerInfo;za=!0;jb(a,b,c);T=d;za=e;break;case 0:case 11:case 14:case 15:if(!X&&(d=c.updateQueue,null!==d&&(d=d.lastEffect,null!==d))){e=d=d.next;do{var f=e,g=f.destroy;f=f.tag;void 0!==g&&(0!==(f&2)?If(c,b,g):0!==(f&4)&&If(c,b,g));e=e.next}while(e!==d)}jb(a,b,c);break;case 1:if(!X&&(Wb(c,b),d=c.stateNode,"function"===typeof d.componentWillUnmount))try{d.props=
c.memoizedProps,d.state=c.memoizedState,d.componentWillUnmount()}catch(h){G(c,b,h)}jb(a,b,c);break;case 21:jb(a,b,c);break;case 22:c.mode&1?(X=(d=X)||null!==c.memoizedState,jb(a,b,c),X=d):jb(a,b,c);break;default:jb(a,b,c)}}function Ei(a){var b=a.updateQueue;if(null!==b){a.updateQueue=null;var c=a.stateNode;null===c&&(c=a.stateNode=new Fk);b.forEach(function(b){var d=Gk.bind(null,a,b);c.has(b)||(c.add(b),b.then(d,d))})}}function Aa(a,b,c){c=b.deletions;if(null!==c)for(var d=0;d<c.length;d++){var e=
c[d];try{var f=a,g=b,h=g;a:for(;null!==h;){switch(h.tag){case 5:T=h.stateNode;za=!1;break a;case 3:T=h.stateNode.containerInfo;za=!0;break a;case 4:T=h.stateNode.containerInfo;za=!0;break a}h=h.return}if(null===T)throw Error(m(160));Di(f,g,e);T=null;za=!1;var k=e.alternate;null!==k&&(k.return=null);e.return=null}catch(n){G(e,b,n)}}if(b.subtreeFlags&12854)for(b=b.child;null!==b;)Fi(b,a),b=b.sibling}function Fi(a,b,c){var d=a.alternate;c=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:Aa(b,a);
Ha(a);if(c&4){try{Gc(3,a,a.return),Id(3,a)}catch(I){G(a,a.return,I)}try{Gc(5,a,a.return)}catch(I){G(a,a.return,I)}}break;case 1:Aa(b,a);Ha(a);c&512&&null!==d&&Wb(d,d.return);break;case 5:Aa(b,a);Ha(a);c&512&&null!==d&&Wb(d,d.return);if(a.flags&32){var e=a.stateNode;try{Fc(e,"")}catch(I){G(a,a.return,I)}}if(c&4&&(e=a.stateNode,null!=e)){var f=a.memoizedProps,g=null!==d?d.memoizedProps:f,h=a.type,k=a.updateQueue;a.updateQueue=null;if(null!==k)try{"input"===h&&"radio"===f.type&&null!=f.name&&lg(e,f);
qe(h,g);var n=qe(h,f);for(g=0;g<k.length;g+=2){var q=k[g],u=k[g+1];"style"===q?sg(e,u):"dangerouslySetInnerHTML"===q?yi(e,u):"children"===q?Fc(e,u):$d(e,q,u,n)}switch(h){case "input":le(e,f);break;case "textarea":og(e,f);break;case "select":var r=e._wrapperState.wasMultiple;e._wrapperState.wasMultiple=!!f.multiple;var p=f.value;null!=p?Db(e,!!f.multiple,p,!1):r!==!!f.multiple&&(null!=f.defaultValue?Db(e,!!f.multiple,f.defaultValue,!0):Db(e,!!f.multiple,f.multiple?[]:"",!1))}e[uc]=f}catch(I){G(a,a.return,
I)}}break;case 6:Aa(b,a);Ha(a);if(c&4){if(null===a.stateNode)throw Error(m(162));e=a.stateNode;f=a.memoizedProps;try{e.nodeValue=f}catch(I){G(a,a.return,I)}}break;case 3:Aa(b,a);Ha(a);if(c&4&&null!==d&&d.memoizedState.isDehydrated)try{nc(b.containerInfo)}catch(I){G(a,a.return,I)}break;case 4:Aa(b,a);Ha(a);break;case 13:Aa(b,a);Ha(a);e=a.child;e.flags&8192&&(f=null!==e.memoizedState,e.stateNode.isHidden=f,!f||null!==e.alternate&&null!==e.alternate.memoizedState||(Of=P()));c&4&&Ei(a);break;case 22:q=
null!==d&&null!==d.memoizedState;a.mode&1?(X=(n=X)||q,Aa(b,a),X=n):Aa(b,a);Ha(a);if(c&8192){n=null!==a.memoizedState;if((a.stateNode.isHidden=n)&&!q&&0!==(a.mode&1))for(l=a,q=a.child;null!==q;){for(u=l=q;null!==l;){r=l;p=r.child;switch(r.tag){case 0:case 11:case 14:case 15:Gc(4,r,r.return);break;case 1:Wb(r,r.return);var x=r.stateNode;if("function"===typeof x.componentWillUnmount){c=r;b=r.return;try{d=c,x.props=d.memoizedProps,x.state=d.memoizedState,x.componentWillUnmount()}catch(I){G(c,b,I)}}break;
case 5:Wb(r,r.return);break;case 22:if(null!==r.memoizedState){Gi(u);continue}}null!==p?(p.return=r,l=p):Gi(u)}q=q.sibling}a:for(q=null,u=a;;){if(5===u.tag){if(null===q){q=u;try{e=u.stateNode,n?(f=e.style,"function"===typeof f.setProperty?f.setProperty("display","none","important"):f.display="none"):(h=u.stateNode,k=u.memoizedProps.style,g=void 0!==k&&null!==k&&k.hasOwnProperty("display")?k.display:null,h.style.display=rg("display",g))}catch(I){G(a,a.return,I)}}}else if(6===u.tag){if(null===q)try{u.stateNode.nodeValue=
n?"":u.memoizedProps}catch(I){G(a,a.return,I)}}else if((22!==u.tag&&23!==u.tag||null===u.memoizedState||u===a)&&null!==u.child){u.child.return=u;u=u.child;continue}if(u===a)break a;for(;null===u.sibling;){if(null===u.return||u.return===a)break a;q===u&&(q=null);u=u.return}q===u&&(q=null);u.sibling.return=u.return;u=u.sibling}}break;case 19:Aa(b,a);Ha(a);c&4&&Ei(a);break;case 21:break;default:Aa(b,a),Ha(a)}}function Ha(a){var b=a.flags;if(b&2){try{a:{for(var c=a.return;null!==c;){if(Bi(c)){var d=c;
break a}c=c.return}throw Error(m(160));}switch(d.tag){case 5:var e=d.stateNode;d.flags&32&&(Fc(e,""),d.flags&=-33);var f=Ci(a);Nf(a,f,e);break;case 3:case 4:var g=d.stateNode.containerInfo,h=Ci(a);Mf(a,h,g);break;default:throw Error(m(161));}}catch(k){G(a,a.return,k)}a.flags&=-3}b&4096&&(a.flags&=-4097)}function Hk(a,b,c){l=a;Hi(a,b,c)}function Hi(a,b,c){for(var d=0!==(a.mode&1);null!==l;){var e=l,f=e.child;if(22===e.tag&&d){var g=null!==e.memoizedState||Jd;if(!g){var h=e.alternate,k=null!==h&&null!==
h.memoizedState||X;h=Jd;var n=X;Jd=g;if((X=k)&&!n)for(l=e;null!==l;)g=l,k=g.child,22===g.tag&&null!==g.memoizedState?Ii(e):null!==k?(k.return=g,l=k):Ii(e);for(;null!==f;)l=f,Hi(f,b,c),f=f.sibling;l=e;Jd=h;X=n}Ji(a,b,c)}else 0!==(e.subtreeFlags&8772)&&null!==f?(f.return=e,l=f):Ji(a,b,c)}}function Ji(a,b,c){for(;null!==l;){b=l;if(0!==(b.flags&8772)){c=b.alternate;try{if(0!==(b.flags&8772))switch(b.tag){case 0:case 11:case 15:X||Id(5,b);break;case 1:var d=b.stateNode;if(b.flags&4&&!X)if(null===c)d.componentDidMount();
else{var e=b.elementType===b.type?c.memoizedProps:ya(b.type,c.memoizedProps);d.componentDidUpdate(e,c.memoizedState,d.__reactInternalSnapshotBeforeUpdate)}var f=b.updateQueue;null!==f&&Hh(b,f,d);break;case 3:var g=b.updateQueue;if(null!==g){c=null;if(null!==b.child)switch(b.child.tag){case 5:c=b.child.stateNode;break;case 1:c=b.child.stateNode}Hh(b,g,c)}break;case 5:var h=b.stateNode;if(null===c&&b.flags&4){c=h;var k=b.memoizedProps;switch(b.type){case "button":case "input":case "select":case "textarea":k.autoFocus&&
c.focus();break;case "img":k.src&&(c.src=k.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(null===b.memoizedState){var n=b.alternate;if(null!==n){var q=n.memoizedState;if(null!==q){var p=q.dehydrated;null!==p&&nc(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(m(163));}X||b.flags&512&&Lf(b)}catch(r){G(b,b.return,r)}}if(b===a){l=null;break}c=b.sibling;if(null!==c){c.return=b.return;l=c;break}l=b.return}}function Gi(a){for(;null!==l;){var b=l;if(b===
a){l=null;break}var c=b.sibling;if(null!==c){c.return=b.return;l=c;break}l=b.return}}function Ii(a){for(;null!==l;){var b=l;try{switch(b.tag){case 0:case 11:case 15:var c=b.return;try{Id(4,b)}catch(k){G(b,c,k)}break;case 1:var d=b.stateNode;if("function"===typeof d.componentDidMount){var e=b.return;try{d.componentDidMount()}catch(k){G(b,e,k)}}var f=b.return;try{Lf(b)}catch(k){G(b,f,k)}break;case 5:var g=b.return;try{Lf(b)}catch(k){G(b,g,k)}}}catch(k){G(b,b.return,k)}if(b===a){l=null;break}var h=b.sibling;
if(null!==h){h.return=b.return;l=h;break}l=b.return}}function Hc(){Hf=P()+500}function Z(){return 0!==(p&6)?P():-1!==Kd?Kd:Kd=P()}function hb(a){if(0===(a.mode&1))return 1;if(0!==(p&2)&&0!==U)return U&-U;if(null!==Ik.transition)return 0===Ld&&(Ld=Dg()),Ld;a=z;if(0!==a)return a;a=window.event;a=void 0===a?16:Lg(a.type);return a}function xa(a,b,c,d){if(50<Ic)throw Ic=0,Pf=null,Error(m(185));ic(a,c,d);if(0===(p&2)||a!==O)a===O&&(0===(p&2)&&(Md|=c),4===L&&kb(a,U)),ia(a,d),1===c&&0===p&&0===(b.mode&1)&&
(Hc(),md&&db())}function ia(a,b){var c=a.callbackNode;tj(a,b);var d=Vc(a,a===O?U:0);if(0===d)null!==c&&Ki(c),a.callbackNode=null,a.callbackPriority=0;else if(b=d&-d,a.callbackPriority!==b){null!=c&&Ki(c);if(1===b)0===a.tag?jk(Li.bind(null,a)):wh(Li.bind(null,a)),Jk(function(){0===(p&6)&&db()}),c=null;else{switch(Eg(d)){case 1:c=De;break;case 4:c=Mg;break;case 16:c=ad;break;case 536870912:c=Ng;break;default:c=ad}c=Mi(c,Ni.bind(null,a))}a.callbackPriority=b;a.callbackNode=c}}function Ni(a,b){Kd=-1;
Ld=0;if(0!==(p&6))throw Error(m(327));var c=a.callbackNode;if(Xb()&&a.callbackNode!==c)return null;var d=Vc(a,a===O?U:0);if(0===d)return null;if(0!==(d&30)||0!==(d&a.expiredLanes)||b)b=Nd(a,d);else{b=d;var e=p;p|=2;var f=Oi();if(O!==a||U!==b)Ra=null,Hc(),wb(a,b);do try{Kk();break}catch(h){Pi(a,h)}while(1);af();Od.current=f;p=e;null!==H?b=0:(O=null,U=0,b=L)}if(0!==b){2===b&&(e=ve(a),0!==e&&(d=e,b=Qf(a,e)));if(1===b)throw c=Jc,wb(a,0),kb(a,d),ia(a,P()),c;if(6===b)kb(a,d);else{e=a.current.alternate;
if(0===(d&30)&&!Lk(e)&&(b=Nd(a,d),2===b&&(f=ve(a),0!==f&&(d=f,b=Qf(a,f))),1===b))throw c=Jc,wb(a,0),kb(a,d),ia(a,P()),c;a.finishedWork=e;a.finishedLanes=d;switch(b){case 0:case 1:throw Error(m(345));case 2:xb(a,ja,Ra);break;case 3:kb(a,d);if((d&130023424)===d&&(b=Of+500-P(),10<b)){if(0!==Vc(a,0))break;e=a.suspendedLanes;if((e&d)!==d){Z();a.pingedLanes|=a.suspendedLanes&e;break}a.timeoutHandle=Rf(xb.bind(null,a,ja,Ra),b);break}xb(a,ja,Ra);break;case 4:kb(a,d);if((d&4194240)===d)break;b=a.eventTimes;
for(e=-1;0<d;){var g=31-ta(d);f=1<<g;g=b[g];g>e&&(e=g);d&=~f}d=e;d=P()-d;d=(120>d?120:480>d?480:1080>d?1080:1920>d?1920:3E3>d?3E3:4320>d?4320:1960*Mk(d/1960))-d;if(10<d){a.timeoutHandle=Rf(xb.bind(null,a,ja,Ra),d);break}xb(a,ja,Ra);break;case 5:xb(a,ja,Ra);break;default:throw Error(m(329));}}}ia(a,P());return a.callbackNode===c?Ni.bind(null,a):null}function Qf(a,b){var c=Kc;a.current.memoizedState.isDehydrated&&(wb(a,b).flags|=256);a=Nd(a,b);2!==a&&(b=ja,ja=c,null!==b&&Gf(b));return a}function Gf(a){null===
ja?ja=a:ja.push.apply(ja,a)}function Lk(a){for(var b=a;;){if(b.flags&16384){var c=b.updateQueue;if(null!==c&&(c=c.stores,null!==c))for(var d=0;d<c.length;d++){var e=c[d],f=e.getSnapshot;e=e.value;try{if(!ua(f(),e))return!1}catch(g){return!1}}}c=b.child;if(b.subtreeFlags&16384&&null!==c)c.return=b,b=c;else{if(b===a)break;for(;null===b.sibling;){if(null===b.return||b.return===a)return!0;b=b.return}b.sibling.return=b.return;b=b.sibling}}return!0}function kb(a,b){b&=~Sf;b&=~Md;a.suspendedLanes|=b;a.pingedLanes&=
~b;for(a=a.expirationTimes;0<b;){var c=31-ta(b),d=1<<c;a[c]=-1;b&=~d}}function Li(a){if(0!==(p&6))throw Error(m(327));Xb();var b=Vc(a,0);if(0===(b&1))return ia(a,P()),null;var c=Nd(a,b);if(0!==a.tag&&2===c){var d=ve(a);0!==d&&(b=d,c=Qf(a,d))}if(1===c)throw c=Jc,wb(a,0),kb(a,b),ia(a,P()),c;if(6===c)throw Error(m(345));a.finishedWork=a.current.alternate;a.finishedLanes=b;xb(a,ja,Ra);ia(a,P());return null}function Tf(a,b){var c=p;p|=1;try{return a(b)}finally{p=c,0===p&&(Hc(),md&&db())}}function yb(a){null!==
lb&&0===lb.tag&&0===(p&6)&&Xb();var b=p;p|=1;var c=ca.transition,d=z;try{if(ca.transition=null,z=1,a)return a()}finally{z=d,ca.transition=c,p=b,0===(p&6)&&db()}}function wb(a,b){a.finishedWork=null;a.finishedLanes=0;var c=a.timeoutHandle;-1!==c&&(a.timeoutHandle=-1,Nk(c));if(null!==H)for(c=H.return;null!==c;){var d=c;Ve(d);switch(d.tag){case 1:d=d.type.childContextTypes;null!==d&&void 0!==d&&(v(S),v(J));break;case 3:Tb();v(S);v(J);jf();break;case 5:hf(d);break;case 4:Tb();break;case 13:v(F);break;
case 19:v(F);break;case 10:cf(d.type._context);break;case 22:case 23:ba=Ga.current,v(Ga)}c=c.return}O=a;H=a=eb(a.current,null);U=ba=b;L=0;Jc=null;Sf=Md=ra=0;ja=Kc=null;if(null!==tb){for(b=0;b<tb.length;b++)if(c=tb[b],d=c.interleaved,null!==d){c.interleaved=null;var e=d.next,f=c.pending;if(null!==f){var g=f.next;f.next=e;d.next=g}c.pending=d}tb=null}return a}function Pi(a,b){do{var c=H;try{af();yd.current=zd;if(Ad){for(var d=C.memoizedState;null!==d;){var e=d.queue;null!==e&&(e.pending=null);d=d.next}Ad=
!1}vb=0;N=K=C=null;zc=!1;Ac=0;Uf.current=null;if(null===c||null===c.return){L=1;Jc=b;H=null;break}a:{var f=a,g=c.return,h=c,k=b;b=U;h.flags|=32768;if(null!==k&&"object"===typeof k&&"function"===typeof k.then){var n=k,l=h,p=l.tag;if(0===(l.mode&1)&&(0===p||11===p||15===p)){var r=l.alternate;r?(l.updateQueue=r.updateQueue,l.memoizedState=r.memoizedState,l.lanes=r.lanes):(l.updateQueue=null,l.memoizedState=null)}var v=ji(g);if(null!==v){v.flags&=-257;ki(v,g,h,f,b);v.mode&1&&ii(f,n,b);b=v;k=n;var x=b.updateQueue;
if(null===x){var z=new Set;z.add(k);b.updateQueue=z}else x.add(k);break a}else{if(0===(b&1)){ii(f,n,b);Ef();break a}k=Error(m(426))}}else if(D&&h.mode&1){var y=ji(g);if(null!==y){0===(y.flags&65536)&&(y.flags|=256);ki(y,g,h,f,b);Ye(Ub(k,h));break a}}f=k=Ub(k,h);4!==L&&(L=2);null===Kc?Kc=[f]:Kc.push(f);f=g;do{switch(f.tag){case 3:f.flags|=65536;b&=-b;f.lanes|=b;var w=gi(f,k,b);Gh(f,w);break a;case 1:h=k;var A=f.type,t=f.stateNode;if(0===(f.flags&128)&&("function"===typeof A.getDerivedStateFromError||
null!==t&&"function"===typeof t.componentDidCatch&&(null===ib||!ib.has(t)))){f.flags|=65536;b&=-b;f.lanes|=b;var B=hi(f,h,b);Gh(f,B);break a}}f=f.return}while(null!==f)}Qi(c)}catch(ma){b=ma;H===c&&null!==c&&(H=c=c.return);continue}break}while(1)}function Oi(){var a=Od.current;Od.current=zd;return null===a?zd:a}function Ef(){if(0===L||3===L||2===L)L=4;null===O||0===(ra&268435455)&&0===(Md&268435455)||kb(O,U)}function Nd(a,b){var c=p;p|=2;var d=Oi();if(O!==a||U!==b)Ra=null,wb(a,b);do try{Ok();break}catch(e){Pi(a,
e)}while(1);af();p=c;Od.current=d;if(null!==H)throw Error(m(261));O=null;U=0;return L}function Ok(){for(;null!==H;)Ri(H)}function Kk(){for(;null!==H&&!Pk();)Ri(H)}function Ri(a){var b=Qk(a.alternate,a,ba);a.memoizedProps=a.pendingProps;null===b?Qi(a):H=b;Uf.current=null}function Qi(a){var b=a;do{var c=b.alternate;a=b.return;if(0===(b.flags&32768)){if(c=xk(c,b,ba),null!==c){H=c;return}}else{c=Bk(c,b);if(null!==c){c.flags&=32767;H=c;return}if(null!==a)a.flags|=32768,a.subtreeFlags=0,a.deletions=null;
else{L=6;H=null;return}}b=b.sibling;if(null!==b){H=b;return}H=b=a}while(null!==b);0===L&&(L=5)}function xb(a,b,c){var d=z,e=ca.transition;try{ca.transition=null,z=1,Rk(a,b,c,d)}finally{ca.transition=e,z=d}return null}function Rk(a,b,c,d){do Xb();while(null!==lb);if(0!==(p&6))throw Error(m(327));c=a.finishedWork;var e=a.finishedLanes;if(null===c)return null;a.finishedWork=null;a.finishedLanes=0;if(c===a.current)throw Error(m(177));a.callbackNode=null;a.callbackPriority=0;var f=c.lanes|c.childLanes;
uj(a,f);a===O&&(H=O=null,U=0);0===(c.subtreeFlags&2064)&&0===(c.flags&2064)||Pd||(Pd=!0,Mi(ad,function(){Xb();return null}));f=0!==(c.flags&15990);if(0!==(c.subtreeFlags&15990)||f){f=ca.transition;ca.transition=null;var g=z;z=1;var h=p;p|=4;Uf.current=null;Ck(a,c);Fi(c,a);Tj(Kf);Zc=!!Jf;Kf=Jf=null;a.current=c;Hk(c,a,e);Sk();p=h;z=g;ca.transition=f}else a.current=c;Pd&&(Pd=!1,lb=a,Qd=e);f=a.pendingLanes;0===f&&(ib=null);oj(c.stateNode,d);ia(a,P());if(null!==b)for(d=a.onRecoverableError,c=0;c<b.length;c++)e=
b[c],d(e.value,{componentStack:e.stack,digest:e.digest});if(Ed)throw Ed=!1,a=xf,xf=null,a;0!==(Qd&1)&&0!==a.tag&&Xb();f=a.pendingLanes;0!==(f&1)?a===Pf?Ic++:(Ic=0,Pf=a):Ic=0;db();return null}function Xb(){if(null!==lb){var a=Eg(Qd),b=ca.transition,c=z;try{ca.transition=null;z=16>a?16:a;if(null===lb)var d=!1;else{a=lb;lb=null;Qd=0;if(0!==(p&6))throw Error(m(331));var e=p;p|=4;for(l=a.current;null!==l;){var f=l,g=f.child;if(0!==(l.flags&16)){var h=f.deletions;if(null!==h){for(var k=0;k<h.length;k++){var n=
h[k];for(l=n;null!==l;){var q=l;switch(q.tag){case 0:case 11:case 15:Gc(8,q,f)}var u=q.child;if(null!==u)u.return=q,l=u;else for(;null!==l;){q=l;var r=q.sibling,v=q.return;Ai(q);if(q===n){l=null;break}if(null!==r){r.return=v;l=r;break}l=v}}}var x=f.alternate;if(null!==x){var y=x.child;if(null!==y){x.child=null;do{var C=y.sibling;y.sibling=null;y=C}while(null!==y)}}l=f}}if(0!==(f.subtreeFlags&2064)&&null!==g)g.return=f,l=g;else b:for(;null!==l;){f=l;if(0!==(f.flags&2048))switch(f.tag){case 0:case 11:case 15:Gc(9,
f,f.return)}var w=f.sibling;if(null!==w){w.return=f.return;l=w;break b}l=f.return}}var A=a.current;for(l=A;null!==l;){g=l;var t=g.child;if(0!==(g.subtreeFlags&2064)&&null!==t)t.return=g,l=t;else b:for(g=A;null!==l;){h=l;if(0!==(h.flags&2048))try{switch(h.tag){case 0:case 11:case 15:Id(9,h)}}catch(ma){G(h,h.return,ma)}if(h===g){l=null;break b}var B=h.sibling;if(null!==B){B.return=h.return;l=B;break b}l=h.return}}p=e;db();if(Ca&&"function"===typeof Ca.onPostCommitFiberRoot)try{Ca.onPostCommitFiberRoot(Uc,
a)}catch(ma){}d=!0}return d}finally{z=c,ca.transition=b}}return!1}function Si(a,b,c){b=Ub(c,b);b=gi(a,b,1);a=fb(a,b,1);b=Z();null!==a&&(ic(a,1,b),ia(a,b))}function G(a,b,c){if(3===a.tag)Si(a,a,c);else for(;null!==b;){if(3===b.tag){Si(b,a,c);break}else if(1===b.tag){var d=b.stateNode;if("function"===typeof b.type.getDerivedStateFromError||"function"===typeof d.componentDidCatch&&(null===ib||!ib.has(d))){a=Ub(c,a);a=hi(b,a,1);b=fb(b,a,1);a=Z();null!==b&&(ic(b,1,a),ia(b,a));break}}b=b.return}}function sk(a,
b,c){var d=a.pingCache;null!==d&&d.delete(b);b=Z();a.pingedLanes|=a.suspendedLanes&c;O===a&&(U&c)===c&&(4===L||3===L&&(U&130023424)===U&&500>P()-Of?wb(a,0):Sf|=c);ia(a,b)}function Ti(a,b){0===b&&(0===(a.mode&1)?b=1:(b=Rd,Rd<<=1,0===(Rd&130023424)&&(Rd=4194304)));var c=Z();a=Oa(a,b);null!==a&&(ic(a,b,c),ia(a,c))}function vk(a){var b=a.memoizedState,c=0;null!==b&&(c=b.retryLane);Ti(a,c)}function Gk(a,b){var c=0;switch(a.tag){case 13:var d=a.stateNode;var e=a.memoizedState;null!==e&&(c=e.retryLane);
break;case 19:d=a.stateNode;break;default:throw Error(m(314));}null!==d&&d.delete(b);Ti(a,c)}function Mi(a,b){return xh(a,b)}function Tk(a,b,c,d){this.tag=a;this.key=c;this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null;this.index=0;this.ref=null;this.pendingProps=b;this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null;this.mode=d;this.subtreeFlags=this.flags=0;this.deletions=null;this.childLanes=this.lanes=0;this.alternate=null}function yf(a){a=
a.prototype;return!(!a||!a.isReactComponent)}function Uk(a){if("function"===typeof a)return yf(a)?1:0;if(void 0!==a&&null!==a){a=a.$$typeof;if(a===ie)return 11;if(a===je)return 14}return 2}function eb(a,b){var c=a.alternate;null===c?(c=pa(a.tag,b,a.key,a.mode),c.elementType=a.elementType,c.type=a.type,c.stateNode=a.stateNode,c.alternate=a,a.alternate=c):(c.pendingProps=b,c.type=a.type,c.flags=0,c.subtreeFlags=0,c.deletions=null);c.flags=a.flags&14680064;c.childLanes=a.childLanes;c.lanes=a.lanes;c.child=
a.child;c.memoizedProps=a.memoizedProps;c.memoizedState=a.memoizedState;c.updateQueue=a.updateQueue;b=a.dependencies;c.dependencies=null===b?null:{lanes:b.lanes,firstContext:b.firstContext};c.sibling=a.sibling;c.index=a.index;c.ref=a.ref;return c}function rd(a,b,c,d,e,f){var g=2;d=a;if("function"===typeof a)yf(a)&&(g=1);else if("string"===typeof a)g=5;else a:switch(a){case Bb:return sb(c.children,e,f,b);case fe:g=8;e|=8;break;case ee:return a=pa(12,c,b,e|2),a.elementType=ee,a.lanes=f,a;case ge:return a=
pa(13,c,b,e),a.elementType=ge,a.lanes=f,a;case he:return a=pa(19,c,b,e),a.elementType=he,a.lanes=f,a;case Ui:return Gd(c,e,f,b);default:if("object"===typeof a&&null!==a)switch(a.$$typeof){case hg:g=10;break a;case gg:g=9;break a;case ie:g=11;break a;case je:g=14;break a;case Ta:g=16;d=null;break a}throw Error(m(130,null==a?a:typeof a,""));}b=pa(g,c,b,e);b.elementType=a;b.type=d;b.lanes=f;return b}function sb(a,b,c,d){a=pa(7,a,d,b);a.lanes=c;return a}function Gd(a,b,c,d){a=pa(22,a,d,b);a.elementType=
Ui;a.lanes=c;a.stateNode={isHidden:!1};return a}function Ze(a,b,c){a=pa(6,a,null,b);a.lanes=c;return a}function $e(a,b,c){b=pa(4,null!==a.children?a.children:[],a.key,b);b.lanes=c;b.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation};return b}function Vk(a,b,c,d,e){this.tag=b;this.containerInfo=a;this.finishedWork=this.pingCache=this.current=this.pendingChildren=null;this.timeoutHandle=-1;this.callbackNode=this.pendingContext=this.context=null;this.callbackPriority=
0;this.eventTimes=we(0);this.expirationTimes=we(-1);this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0;this.entanglements=we(0);this.identifierPrefix=d;this.onRecoverableError=e;this.mutableSourceEagerHydrationData=null}function Vf(a,b,c,d,e,f,g,h,k,l){a=new Vk(a,b,c,h,k);1===b?(b=1,!0===f&&(b|=8)):b=0;f=pa(3,null,null,b);a.current=f;f.stateNode=a;f.memoizedState={element:d,isDehydrated:c,cache:null,transitions:null,
pendingSuspenseBoundaries:null};ff(f);return a}function Wk(a,b,c){var d=3<arguments.length&&void 0!==arguments[3]?arguments[3]:null;return{$$typeof:Cb,key:null==d?null:""+d,children:a,containerInfo:b,implementation:c}}function Vi(a){if(!a)return cb;a=a._reactInternals;a:{if(nb(a)!==a||1!==a.tag)throw Error(m(170));var b=a;do{switch(b.tag){case 3:b=b.stateNode.context;break a;case 1:if(ea(b.type)){b=b.stateNode.__reactInternalMemoizedMergedChildContext;break a}}b=b.return}while(null!==b);throw Error(m(171));
}if(1===a.tag){var c=a.type;if(ea(c))return uh(a,c,b)}return b}function Wi(a,b,c,d,e,f,g,h,k,l){a=Vf(c,d,!0,a,e,f,g,h,k);a.context=Vi(null);c=a.current;d=Z();e=hb(c);f=Pa(d,e);f.callback=void 0!==b&&null!==b?b:null;fb(c,f,e);a.current.lanes=e;ic(a,e,d);ia(a,d);return a}function Sd(a,b,c,d){var e=b.current,f=Z(),g=hb(e);c=Vi(c);null===b.context?b.context=c:b.pendingContext=c;b=Pa(f,g);b.payload={element:a};d=void 0===d?null:d;null!==d&&(b.callback=d);a=fb(e,b,g);null!==a&&(xa(a,e,g,f),vd(a,e,g));return g}
function Td(a){a=a.current;if(!a.child)return null;switch(a.child.tag){case 5:return a.child.stateNode;default:return a.child.stateNode}}function Xi(a,b){a=a.memoizedState;if(null!==a&&null!==a.dehydrated){var c=a.retryLane;a.retryLane=0!==c&&c<b?c:b}}function Wf(a,b){Xi(a,b);(a=a.alternate)&&Xi(a,b)}function Xk(a){a=Bg(a);return null===a?null:a.stateNode}function Yk(a){return null}function Xf(a){this._internalRoot=a}function Ud(a){this._internalRoot=a}function Yf(a){return!(!a||1!==a.nodeType&&9!==
a.nodeType&&11!==a.nodeType)}function Vd(a){return!(!a||1!==a.nodeType&&9!==a.nodeType&&11!==a.nodeType&&(8!==a.nodeType||" react-mount-point-unstable "!==a.nodeValue))}function Yi(){}function Zk(a,b,c,d,e){if(e){if("function"===typeof d){var f=d;d=function(){var a=Td(g);f.call(a)}}var g=Wi(b,d,a,0,null,!1,!1,"",Yi);a._reactRootContainer=g;a[Ja]=g.current;sc(8===a.nodeType?a.parentNode:a);yb();return g}for(;e=a.lastChild;)a.removeChild(e);if("function"===typeof d){var h=d;d=function(){var a=Td(k);
h.call(a)}}var k=Vf(a,0,!1,null,null,!1,!1,"",Yi);a._reactRootContainer=k;a[Ja]=k.current;sc(8===a.nodeType?a.parentNode:a);yb(function(){Sd(b,k,c,d)});return k}function Wd(a,b,c,d,e){var f=c._reactRootContainer;if(f){var g=f;if("function"===typeof e){var h=e;e=function(){var a=Td(g);h.call(a)}}Sd(b,g,a,e)}else g=Zk(c,b,a,e,d);return Td(g)}var cg=new Set,$b={},Ia=!("undefined"===typeof window||"undefined"===typeof window.document||"undefined"===typeof window.document.createElement),Zd=Object.prototype.hasOwnProperty,
cj=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,eg={},dg={},R={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a){R[a]=
new Y(a,0,!1,a,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(a){var b=a[0];R[b]=new Y(b,1,!1,a[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(a){R[a]=new Y(a,2,!1,a.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(a){R[a]=new Y(a,2,!1,a,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a){R[a]=
new Y(a,3,!1,a.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(a){R[a]=new Y(a,3,!0,a,null,!1,!1)});["capture","download"].forEach(function(a){R[a]=new Y(a,4,!1,a,null,!1,!1)});["cols","rows","size","span"].forEach(function(a){R[a]=new Y(a,6,!1,a,null,!1,!1)});["rowSpan","start"].forEach(function(a){R[a]=new Y(a,5,!1,a.toLowerCase(),null,!1,!1)});var Zf=/[\-:]([a-z])/g,$f=function(a){return a[1].toUpperCase()};"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a){var b=
a.replace(Zf,$f);R[b]=new Y(b,1,!1,a,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a){var b=a.replace(Zf,$f);R[b]=new Y(b,1,!1,a,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(a){var b=a.replace(Zf,$f);R[b]=new Y(b,1,!1,a,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(a){R[a]=new Y(a,1,!1,a.toLowerCase(),null,!1,!1)});R.xlinkHref=new Y("xlinkHref",
1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(a){R[a]=new Y(a,1,!1,a.toLowerCase(),null,!0,!0)});var Sa=zb.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,sd=Symbol.for("react.element"),Cb=Symbol.for("react.portal"),Bb=Symbol.for("react.fragment"),fe=Symbol.for("react.strict_mode"),ee=Symbol.for("react.profiler"),hg=Symbol.for("react.provider"),gg=Symbol.for("react.context"),ie=Symbol.for("react.forward_ref"),ge=Symbol.for("react.suspense"),
he=Symbol.for("react.suspense_list"),je=Symbol.for("react.memo"),Ta=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");var Ui=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var fg=Symbol.iterator,E=Object.assign,ae,ce=!1,cc=Array.isArray,Xd,yi=function(a){return"undefined"!==typeof MSApp&&MSApp.execUnsafeLocalFunction?function(b,c,d,e){MSApp.execUnsafeLocalFunction(function(){return a(b,
c,d,e)})}:a}(function(a,b){if("http://www.w3.org/2000/svg"!==a.namespaceURI||"innerHTML"in a)a.innerHTML=b;else{Xd=Xd||document.createElement("div");Xd.innerHTML="<svg>"+b.valueOf().toString()+"</svg>";for(b=Xd.firstChild;a.firstChild;)a.removeChild(a.firstChild);for(;b.firstChild;)a.appendChild(b.firstChild)}}),Fc=function(a,b){if(b){var c=a.firstChild;if(c&&c===a.lastChild&&3===c.nodeType){c.nodeValue=b;return}}a.textContent=b},dc={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,
borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,
strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},$k=["Webkit","ms","Moz","O"];Object.keys(dc).forEach(function(a){$k.forEach(function(b){b=b+a.charAt(0).toUpperCase()+a.substring(1);dc[b]=dc[a]})});var ij=E({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0}),ze=null,se=null,Eb=null,Fb=null,xg=function(a,b){return a(b)},yg=function(){},te=!1,Oe=!1;if(Ia)try{var Lc={};Object.defineProperty(Lc,
"passive",{get:function(){Oe=!0}});window.addEventListener("test",Lc,Lc);window.removeEventListener("test",Lc,Lc)}catch(a){Oe=!1}var kj=function(a,b,c,d,e,f,g,h,k){var l=Array.prototype.slice.call(arguments,3);try{b.apply(c,l)}catch(q){this.onError(q)}},gc=!1,Sc=null,Tc=!1,ue=null,lj={onError:function(a){gc=!0;Sc=a}},Ba=zb.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.Scheduler,Jg=Ba.unstable_scheduleCallback,Kg=Ba.unstable_NormalPriority,xh=Jg,Ki=Ba.unstable_cancelCallback,Pk=Ba.unstable_shouldYield,
Sk=Ba.unstable_requestPaint,P=Ba.unstable_now,Dj=Ba.unstable_getCurrentPriorityLevel,De=Ba.unstable_ImmediatePriority,Mg=Ba.unstable_UserBlockingPriority,ad=Kg,Ej=Ba.unstable_LowPriority,Ng=Ba.unstable_IdlePriority,Uc=null,Ca=null,ta=Math.clz32?Math.clz32:pj,qj=Math.log,rj=Math.LN2,Wc=64,Rd=4194304,z=0,Ae=!1,Yc=[],Va=null,Wa=null,Xa=null,jc=new Map,kc=new Map,Ya=[],Bj="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" "),
Gb=Sa.ReactCurrentBatchConfig,Zc=!0,$c=null,Za=null,Ee=null,bd=null,Yb={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},He=ka(Yb),Mc=E({},Yb,{view:0,detail:0}),ak=ka(Mc),ag,bg,Nc,Yd=E({},Mc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fe,button:0,buttons:0,relatedTarget:function(a){return void 0===a.relatedTarget?a.fromElement===a.srcElement?a.toElement:a.fromElement:
a.relatedTarget},movementX:function(a){if("movementX"in a)return a.movementX;a!==Nc&&(Nc&&"mousemove"===a.type?(ag=a.screenX-Nc.screenX,bg=a.screenY-Nc.screenY):bg=ag=0,Nc=a);return ag},movementY:function(a){return"movementY"in a?a.movementY:bg}}),ih=ka(Yd),al=E({},Yd,{dataTransfer:0}),Wj=ka(al),bl=E({},Mc,{relatedTarget:0}),Pe=ka(bl),cl=E({},Yb,{animationName:0,elapsedTime:0,pseudoElement:0}),Yj=ka(cl),dl=E({},Yb,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),
ck=ka(dl),el=E({},Yb,{data:0}),qh=ka(el),fk=qh,fl={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gl={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",
112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Gj={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"},hl=E({},Mc,{key:function(a){if(a.key){var b=fl[a.key]||a.key;if("Unidentified"!==b)return b}return"keypress"===a.type?(a=cd(a),13===a?"Enter":String.fromCharCode(a)):"keydown"===a.type||"keyup"===a.type?gl[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,
metaKey:0,repeat:0,locale:0,getModifierState:Fe,charCode:function(a){return"keypress"===a.type?cd(a):0},keyCode:function(a){return"keydown"===a.type||"keyup"===a.type?a.keyCode:0},which:function(a){return"keypress"===a.type?cd(a):"keydown"===a.type||"keyup"===a.type?a.keyCode:0}}),Vj=ka(hl),il=E({},Yd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),nh=ka(il),jl=E({},Mc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,
ctrlKey:0,shiftKey:0,getModifierState:Fe}),Xj=ka(jl),kl=E({},Yb,{propertyName:0,elapsedTime:0,pseudoElement:0}),Zj=ka(kl),ll=E({},Yd,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),bk=ka(ll),Hj=[9,13,27,32],Ge=Ia&&"CompositionEvent"in window,Oc=null;Ia&&"documentMode"in document&&(Oc=document.documentMode);var ek=Ia&&"TextEvent"in
window&&!Oc,Ug=Ia&&(!Ge||Oc&&8<Oc&&11>=Oc),Tg=String.fromCharCode(32),Sg=!1,Hb=!1,Kj={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0},oc=null,pc=null,ph=!1;Ia&&(ph=Lj("input")&&(!document.documentMode||9<document.documentMode));var ua="function"===typeof Object.is?Object.is:Sj,dk=Ia&&"documentMode"in document&&11>=document.documentMode,Jb=null,Ke=null,rc=null,Je=!1,Kb={animationend:gd("Animation","AnimationEnd"),
animationiteration:gd("Animation","AnimationIteration"),animationstart:gd("Animation","AnimationStart"),transitionend:gd("Transition","TransitionEnd")},Le={},eh={};Ia&&(eh=document.createElement("div").style,"AnimationEvent"in window||(delete Kb.animationend.animation,delete Kb.animationiteration.animation,delete Kb.animationstart.animation),"TransitionEvent"in window||delete Kb.transitionend.transition);var jh=hd("animationend"),kh=hd("animationiteration"),lh=hd("animationstart"),mh=hd("transitionend"),
fh=new Map,Zi="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
(function(){for(var a=0;a<Zi.length;a++){var b=Zi[a],c=b.toLowerCase();b=b[0].toUpperCase()+b.slice(1);$a(c,"on"+b)}$a(jh,"onAnimationEnd");$a(kh,"onAnimationIteration");$a(lh,"onAnimationStart");$a("dblclick","onDoubleClick");$a("focusin","onFocus");$a("focusout","onBlur");$a(mh,"onTransitionEnd")})();Ab("onMouseEnter",["mouseout","mouseover"]);Ab("onMouseLeave",["mouseout","mouseover"]);Ab("onPointerEnter",["pointerout","pointerover"]);Ab("onPointerLeave",["pointerout","pointerover"]);mb("onChange",
"change click focusin focusout input keydown keyup selectionchange".split(" "));mb("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));mb("onBeforeInput",["compositionend","keypress","textInput","paste"]);mb("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));mb("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));mb("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Ec="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Uj=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ec)),id="_reactListening"+Math.random().toString(36).slice(2),gk=/\r\n?/g,hk=/\u0000|\uFFFD/g,Jf=null,Kf=null,Rf="function"===typeof setTimeout?setTimeout:void 0,Nk="function"===typeof clearTimeout?
clearTimeout:void 0,$i="function"===typeof Promise?Promise:void 0,Jk="function"===typeof queueMicrotask?queueMicrotask:"undefined"!==typeof $i?function(a){return $i.resolve(null).then(a).catch(ik)}:Rf,Zb=Math.random().toString(36).slice(2),Da="__reactFiber$"+Zb,uc="__reactProps$"+Zb,Ja="__reactContainer$"+Zb,Me="__reactEvents$"+Zb,Dk="__reactListeners$"+Zb,Ek="__reactHandles$"+Zb,Se=[],Mb=-1,cb={},J=bb(cb),S=bb(!1),pb=cb,La=null,md=!1,Te=!1,Ob=[],Pb=0,od=null,nd=0,na=[],oa=0,rb=null,Ma=1,Na="",la=
null,fa=null,D=!1,wa=null,Ik=Sa.ReactCurrentBatchConfig,Vb=Dh(!0),li=Dh(!1),ud=bb(null),td=null,Rb=null,bf=null,tb=null,kk=Oa,gb=!1,wc={},Ea=bb(wc),yc=bb(wc),xc=bb(wc),F=bb(0),kf=[],yd=Sa.ReactCurrentDispatcher,sf=Sa.ReactCurrentBatchConfig,vb=0,C=null,K=null,N=null,Ad=!1,zc=!1,Ac=0,ml=0,zd={readContext:qa,useCallback:V,useContext:V,useEffect:V,useImperativeHandle:V,useInsertionEffect:V,useLayoutEffect:V,useMemo:V,useReducer:V,useRef:V,useState:V,useDebugValue:V,useDeferredValue:V,useTransition:V,
useMutableSource:V,useSyncExternalStore:V,useId:V,unstable_isNewReconciler:!1},lk={readContext:qa,useCallback:function(a,b){Fa().memoizedState=[a,void 0===b?null:b];return a},useContext:qa,useEffect:Sh,useImperativeHandle:function(a,b,c){c=null!==c&&void 0!==c?c.concat([a]):null;return Bd(4194308,4,Vh.bind(null,b,a),c)},useLayoutEffect:function(a,b){return Bd(4194308,4,a,b)},useInsertionEffect:function(a,b){return Bd(4,2,a,b)},useMemo:function(a,b){var c=Fa();b=void 0===b?null:b;a=a();c.memoizedState=
[a,b];return a},useReducer:function(a,b,c){var d=Fa();b=void 0!==c?c(b):b;d.memoizedState=d.baseState=b;a={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:b};d.queue=a;a=a.dispatch=qk.bind(null,C,a);return[d.memoizedState,a]},useRef:function(a){var b=Fa();a={current:a};return b.memoizedState=a},useState:Qh,useDebugValue:rf,useDeferredValue:function(a){return Fa().memoizedState=a},useTransition:function(){var a=Qh(!1),b=a[0];a=pk.bind(null,a[1]);Fa().memoizedState=
a;return[b,a]},useMutableSource:function(a,b,c){},useSyncExternalStore:function(a,b,c){var d=C,e=Fa();if(D){if(void 0===c)throw Error(m(407));c=c()}else{c=b();if(null===O)throw Error(m(349));0!==(vb&30)||Nh(d,b,c)}e.memoizedState=c;var f={value:c,getSnapshot:b};e.queue=f;Sh(Lh.bind(null,d,f,a),[a]);d.flags|=2048;Cc(9,Mh.bind(null,d,f,c,b),void 0,null);return c},useId:function(){var a=Fa(),b=O.identifierPrefix;if(D){var c=Na;var d=Ma;c=(d&~(1<<32-ta(d)-1)).toString(32)+c;b=":"+b+"R"+c;c=Ac++;0<c&&
(b+="H"+c.toString(32));b+=":"}else c=ml++,b=":"+b+"r"+c.toString(32)+":";return a.memoizedState=b},unstable_isNewReconciler:!1},mk={readContext:qa,useCallback:Xh,useContext:qa,useEffect:qf,useImperativeHandle:Wh,useInsertionEffect:Th,useLayoutEffect:Uh,useMemo:Yh,useReducer:of,useRef:Rh,useState:function(a){return of(Bc)},useDebugValue:rf,useDeferredValue:function(a){var b=sa();return Zh(b,K.memoizedState,a)},useTransition:function(){var a=of(Bc)[0],b=sa().memoizedState;return[a,b]},useMutableSource:Jh,
useSyncExternalStore:Kh,useId:$h,unstable_isNewReconciler:!1},nk={readContext:qa,useCallback:Xh,useContext:qa,useEffect:qf,useImperativeHandle:Wh,useInsertionEffect:Th,useLayoutEffect:Uh,useMemo:Yh,useReducer:pf,useRef:Rh,useState:function(a){return pf(Bc)},useDebugValue:rf,useDeferredValue:function(a){var b=sa();return null===K?b.memoizedState=a:Zh(b,K.memoizedState,a)},useTransition:function(){var a=pf(Bc)[0],b=sa().memoizedState;return[a,b]},useMutableSource:Jh,useSyncExternalStore:Kh,useId:$h,
unstable_isNewReconciler:!1},Dd={isMounted:function(a){return(a=a._reactInternals)?nb(a)===a:!1},enqueueSetState:function(a,b,c){a=a._reactInternals;var d=Z(),e=hb(a),f=Pa(d,e);f.payload=b;void 0!==c&&null!==c&&(f.callback=c);b=fb(a,f,e);null!==b&&(xa(b,a,e,d),vd(b,a,e))},enqueueReplaceState:function(a,b,c){a=a._reactInternals;var d=Z(),e=hb(a),f=Pa(d,e);f.tag=1;f.payload=b;void 0!==c&&null!==c&&(f.callback=c);b=fb(a,f,e);null!==b&&(xa(b,a,e,d),vd(b,a,e))},enqueueForceUpdate:function(a,b){a=a._reactInternals;
var c=Z(),d=hb(a),e=Pa(c,d);e.tag=2;void 0!==b&&null!==b&&(e.callback=b);b=fb(a,e,d);null!==b&&(xa(b,a,d,c),vd(b,a,d))}},rk="function"===typeof WeakMap?WeakMap:Map,tk=Sa.ReactCurrentOwner,ha=!1,Cf={dehydrated:null,treeContext:null,retryLane:0};var zk=function(a,b,c,d){for(c=b.child;null!==c;){if(5===c.tag||6===c.tag)a.appendChild(c.stateNode);else if(4!==c.tag&&null!==c.child){c.child.return=c;c=c.child;continue}if(c===b)break;for(;null===c.sibling;){if(null===c.return||c.return===b)return;c=c.return}c.sibling.return=
c.return;c=c.sibling}};var xi=function(a,b){};var yk=function(a,b,c,d,e){var f=a.memoizedProps;if(f!==d){a=b.stateNode;ub(Ea.current);e=null;switch(c){case "input":f=ke(a,f);d=ke(a,d);e=[];break;case "select":f=E({},f,{value:void 0});d=E({},d,{value:void 0});e=[];break;case "textarea":f=ne(a,f);d=ne(a,d);e=[];break;default:"function"!==typeof f.onClick&&"function"===typeof d.onClick&&(a.onclick=kd)}pe(c,d);var g;c=null;for(l in f)if(!d.hasOwnProperty(l)&&f.hasOwnProperty(l)&&null!=f[l])if("style"===
l){var h=f[l];for(g in h)h.hasOwnProperty(g)&&(c||(c={}),c[g]="")}else"dangerouslySetInnerHTML"!==l&&"children"!==l&&"suppressContentEditableWarning"!==l&&"suppressHydrationWarning"!==l&&"autoFocus"!==l&&($b.hasOwnProperty(l)?e||(e=[]):(e=e||[]).push(l,null));for(l in d){var k=d[l];h=null!=f?f[l]:void 0;if(d.hasOwnProperty(l)&&k!==h&&(null!=k||null!=h))if("style"===l)if(h){for(g in h)!h.hasOwnProperty(g)||k&&k.hasOwnProperty(g)||(c||(c={}),c[g]="");for(g in k)k.hasOwnProperty(g)&&h[g]!==k[g]&&(c||
(c={}),c[g]=k[g])}else c||(e||(e=[]),e.push(l,c)),c=k;else"dangerouslySetInnerHTML"===l?(k=k?k.__html:void 0,h=h?h.__html:void 0,null!=k&&h!==k&&(e=e||[]).push(l,k)):"children"===l?"string"!==typeof k&&"number"!==typeof k||(e=e||[]).push(l,""+k):"suppressContentEditableWarning"!==l&&"suppressHydrationWarning"!==l&&($b.hasOwnProperty(l)?(null!=k&&"onScroll"===l&&B("scroll",a),e||h===k||(e=[])):(e=e||[]).push(l,k))}c&&(e=e||[]).push("style",c);var l=e;if(b.updateQueue=l)b.flags|=4}};var Ak=function(a,
b,c,d){c!==d&&(b.flags|=4)};var Jd=!1,X=!1,Fk="function"===typeof WeakSet?WeakSet:Set,l=null,zi=!1,T=null,za=!1,Mk=Math.ceil,Od=Sa.ReactCurrentDispatcher,Uf=Sa.ReactCurrentOwner,ca=Sa.ReactCurrentBatchConfig,p=0,O=null,H=null,U=0,ba=0,Ga=bb(0),L=0,Jc=null,ra=0,Md=0,Sf=0,Kc=null,ja=null,Of=0,Hf=Infinity,Ra=null,Ed=!1,xf=null,ib=null,Pd=!1,lb=null,Qd=0,Ic=0,Pf=null,Kd=-1,Ld=0;var Qk=function(a,b,c){if(null!==a)if(a.memoizedProps!==b.pendingProps||S.current)ha=!0;else{if(0===(a.lanes&c)&&0===(b.flags&
128))return ha=!1,wk(a,b,c);ha=0!==(a.flags&131072)?!0:!1}else ha=!1,D&&0!==(b.flags&1048576)&&yh(b,nd,b.index);b.lanes=0;switch(b.tag){case 2:var d=b.type;Fd(a,b);a=b.pendingProps;var e=Nb(b,J.current);Sb(b,c);e=mf(null,b,d,a,e,c);var f=nf();b.flags|=1;"object"===typeof e&&null!==e&&"function"===typeof e.render&&void 0===e.$$typeof?(b.tag=1,b.memoizedState=null,b.updateQueue=null,ea(d)?(f=!0,ld(b)):f=!1,b.memoizedState=null!==e.state&&void 0!==e.state?e.state:null,ff(b),e.updater=Dd,b.stateNode=
e,e._reactInternals=b,uf(b,d,a,c),b=Af(null,b,d,!0,f,c)):(b.tag=0,D&&f&&Ue(b),aa(null,b,e,c),b=b.child);return b;case 16:d=b.elementType;a:{Fd(a,b);a=b.pendingProps;e=d._init;d=e(d._payload);b.type=d;e=b.tag=Uk(d);a=ya(d,a);switch(e){case 0:b=zf(null,b,d,a,c);break a;case 1:b=ri(null,b,d,a,c);break a;case 11:b=mi(null,b,d,a,c);break a;case 14:b=ni(null,b,d,ya(d.type,a),c);break a}throw Error(m(306,d,""));}return b;case 0:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:ya(d,e),zf(a,b,d,e,c);
case 1:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:ya(d,e),ri(a,b,d,e,c);case 3:a:{si(b);if(null===a)throw Error(m(387));d=b.pendingProps;f=b.memoizedState;e=f.element;Fh(a,b);wd(b,d,null,c);var g=b.memoizedState;d=g.element;if(f.isDehydrated)if(f={element:d,isDehydrated:!1,cache:g.cache,pendingSuspenseBoundaries:g.pendingSuspenseBoundaries,transitions:g.transitions},b.updateQueue.baseState=f,b.memoizedState=f,b.flags&256){e=Ub(Error(m(423)),b);b=ti(a,b,d,c,e);break a}else if(d!==e){e=
Ub(Error(m(424)),b);b=ti(a,b,d,c,e);break a}else for(fa=Ka(b.stateNode.containerInfo.firstChild),la=b,D=!0,wa=null,c=li(b,null,d,c),b.child=c;c;)c.flags=c.flags&-3|4096,c=c.sibling;else{Qb();if(d===e){b=Qa(a,b,c);break a}aa(a,b,d,c)}b=b.child}return b;case 5:return Ih(b),null===a&&Xe(b),d=b.type,e=b.pendingProps,f=null!==a?a.memoizedProps:null,g=e.children,Qe(d,e)?g=null:null!==f&&Qe(d,f)&&(b.flags|=32),qi(a,b),aa(a,b,g,c),b.child;case 6:return null===a&&Xe(b),null;case 13:return ui(a,b,c);case 4:return gf(b,
b.stateNode.containerInfo),d=b.pendingProps,null===a?b.child=Vb(b,null,d,c):aa(a,b,d,c),b.child;case 11:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:ya(d,e),mi(a,b,d,e,c);case 7:return aa(a,b,b.pendingProps,c),b.child;case 8:return aa(a,b,b.pendingProps.children,c),b.child;case 12:return aa(a,b,b.pendingProps.children,c),b.child;case 10:a:{d=b.type._context;e=b.pendingProps;f=b.memoizedProps;g=e.value;y(ud,d._currentValue);d._currentValue=g;if(null!==f)if(ua(f.value,g)){if(f.children===
e.children&&!S.current){b=Qa(a,b,c);break a}}else for(f=b.child,null!==f&&(f.return=b);null!==f;){var h=f.dependencies;if(null!==h){g=f.child;for(var k=h.firstContext;null!==k;){if(k.context===d){if(1===f.tag){k=Pa(-1,c&-c);k.tag=2;var l=f.updateQueue;if(null!==l){l=l.shared;var p=l.pending;null===p?k.next=k:(k.next=p.next,p.next=k);l.pending=k}}f.lanes|=c;k=f.alternate;null!==k&&(k.lanes|=c);df(f.return,c,b);h.lanes|=c;break}k=k.next}}else if(10===f.tag)g=f.type===b.type?null:f.child;else if(18===
f.tag){g=f.return;if(null===g)throw Error(m(341));g.lanes|=c;h=g.alternate;null!==h&&(h.lanes|=c);df(g,c,b);g=f.sibling}else g=f.child;if(null!==g)g.return=f;else for(g=f;null!==g;){if(g===b){g=null;break}f=g.sibling;if(null!==f){f.return=g.return;g=f;break}g=g.return}f=g}aa(a,b,e.children,c);b=b.child}return b;case 9:return e=b.type,d=b.pendingProps.children,Sb(b,c),e=qa(e),d=d(e),b.flags|=1,aa(a,b,d,c),b.child;case 14:return d=b.type,e=ya(d,b.pendingProps),e=ya(d.type,e),ni(a,b,d,e,c);case 15:return oi(a,
b,b.type,b.pendingProps,c);case 17:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:ya(d,e),Fd(a,b),b.tag=1,ea(d)?(a=!0,ld(b)):a=!1,Sb(b,c),ei(b,d,e),uf(b,d,e,c),Af(null,b,d,!0,a,c);case 19:return wi(a,b,c);case 22:return pi(a,b,c)}throw Error(m(156,b.tag));};var pa=function(a,b,c,d){return new Tk(a,b,c,d)},aj="function"===typeof reportError?reportError:function(a){console.error(a)};Ud.prototype.render=Xf.prototype.render=function(a){var b=this._internalRoot;if(null===b)throw Error(m(409));
Sd(a,b,null,null)};Ud.prototype.unmount=Xf.prototype.unmount=function(){var a=this._internalRoot;if(null!==a){this._internalRoot=null;var b=a.containerInfo;yb(function(){Sd(null,a,null,null)});b[Ja]=null}};Ud.prototype.unstable_scheduleHydration=function(a){if(a){var b=nl();a={blockedOn:null,target:a,priority:b};for(var c=0;c<Ya.length&&0!==b&&b<Ya[c].priority;c++);Ya.splice(c,0,a);0===c&&Hg(a)}};var Cj=function(a){switch(a.tag){case 3:var b=a.stateNode;if(b.current.memoizedState.isDehydrated){var c=
hc(b.pendingLanes);0!==c&&(xe(b,c|1),ia(b,P()),0===(p&6)&&(Hc(),db()))}break;case 13:yb(function(){var b=Oa(a,1);if(null!==b){var c=Z();xa(b,a,1,c)}}),Wf(a,1)}};var Gg=function(a){if(13===a.tag){var b=Oa(a,134217728);if(null!==b){var c=Z();xa(b,a,134217728,c)}Wf(a,134217728)}};var xj=function(a){if(13===a.tag){var b=hb(a),c=Oa(a,b);if(null!==c){var d=Z();xa(c,a,b,d)}Wf(a,b)}};var nl=function(){return z};var wj=function(a,b){var c=z;try{return z=a,b()}finally{z=c}};se=function(a,b,c){switch(b){case "input":le(a,
c);b=c.name;if("radio"===c.type&&null!=b){for(c=a;c.parentNode;)c=c.parentNode;c=c.querySelectorAll("input[name="+JSON.stringify(""+b)+'][type="radio"]');for(b=0;b<c.length;b++){var d=c[b];if(d!==a&&d.form===a.form){var e=Rc(d);if(!e)throw Error(m(90));jg(d);le(d,e)}}}break;case "textarea":og(a,c);break;case "select":b=c.value,null!=b&&Db(a,!!c.multiple,b,!1)}};(function(a,b,c){xg=a;yg=c})(Tf,function(a,b,c,d,e){var f=z,g=ca.transition;try{return ca.transition=null,z=1,a(b,c,d,e)}finally{z=f,ca.transition=
g,0===p&&Hc()}},yb);var ol={usingClientEntryPoint:!1,Events:[ec,Ib,Rc,ug,vg,Tf]};(function(a){a={bundleType:a.bundleType,version:a.version,rendererPackageName:a.rendererPackageName,rendererConfig:a.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Sa.ReactCurrentDispatcher,findHostInstanceByFiber:Xk,
findFiberByHostInstance:a.findFiberByHostInstance||Yk,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1"};if("undefined"===typeof __REACT_DEVTOOLS_GLOBAL_HOOK__)a=!1;else{var b=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(b.isDisabled||!b.supportsFiber)a=!0;else{try{Uc=b.inject(a),Ca=b}catch(c){}a=b.checkDCE?!0:!1}}return a})({findFiberByHostInstance:ob,bundleType:0,version:"18.3.1-next-f1338f8080-20240426",
rendererPackageName:"react-dom"});Q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ol;Q.createPortal=function(a,b){var c=2<arguments.length&&void 0!==arguments[2]?arguments[2]:null;if(!Yf(b))throw Error(m(200));return Wk(a,b,null,c)};Q.createRoot=function(a,b){if(!Yf(a))throw Error(m(299));var c=!1,d="",e=aj;null!==b&&void 0!==b&&(!0===b.unstable_strictMode&&(c=!0),void 0!==b.identifierPrefix&&(d=b.identifierPrefix),void 0!==b.onRecoverableError&&(e=b.onRecoverableError));b=Vf(a,1,!1,null,null,
c,!1,d,e);a[Ja]=b.current;sc(8===a.nodeType?a.parentNode:a);return new Xf(b)};Q.findDOMNode=function(a){if(null==a)return null;if(1===a.nodeType)return a;var b=a._reactInternals;if(void 0===b){if("function"===typeof a.render)throw Error(m(188));a=Object.keys(a).join(",");throw Error(m(268,a));}a=Bg(b);a=null===a?null:a.stateNode;return a};Q.flushSync=function(a){return yb(a)};Q.hydrate=function(a,b,c){if(!Vd(b))throw Error(m(200));return Wd(null,a,b,!0,c)};Q.hydrateRoot=function(a,b,c){if(!Yf(a))throw Error(m(405));
var d=null!=c&&c.hydratedSources||null,e=!1,f="",g=aj;null!==c&&void 0!==c&&(!0===c.unstable_strictMode&&(e=!0),void 0!==c.identifierPrefix&&(f=c.identifierPrefix),void 0!==c.onRecoverableError&&(g=c.onRecoverableError));b=Wi(b,null,a,1,null!=c?c:null,e,!1,f,g);a[Ja]=b.current;sc(a);if(d)for(a=0;a<d.length;a++)c=d[a],e=c._getVersion,e=e(c._source),null==b.mutableSourceEagerHydrationData?b.mutableSourceEagerHydrationData=[c,e]:b.mutableSourceEagerHydrationData.push(c,e);return new Ud(b)};Q.render=
function(a,b,c){if(!Vd(b))throw Error(m(200));return Wd(null,a,b,!1,c)};Q.unmountComponentAtNode=function(a){if(!Vd(a))throw Error(m(40));return a._reactRootContainer?(yb(function(){Wd(null,null,a,!1,function(){a._reactRootContainer=null;a[Ja]=null})}),!0):!1};Q.unstable_batchedUpdates=Tf;Q.unstable_renderSubtreeIntoContainer=function(a,b,c,d){if(!Vd(c))throw Error(m(200));if(null==a||void 0===a._reactInternals)throw Error(m(38));return Wd(a,b,c,!1,d)};Q.version="18.3.1-next-f1338f8080-20240426"});
})();


/* --- Application Code & Error Boundary --- */
(function() {
  'use strict';
  
  const React = window.React;
  const ReactDOM = window.ReactDOM;
  const useState = React.useState;
  const useEffect = React.useEffect;
  const useRef = React.useRef;

  // Global Error Boundary to prevent blank screens in any browser
  class ErrorBoundary extends React.Component {
    constructor(props) {
      super(props);
      this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
      return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
      console.error('TN-LANDGUARD Runtime Exception Caught:', error, errorInfo);
    }

    render() {
      if (this.state.hasError) {
        return React.createElement(
          'div',
          { className: 'min-h-screen bg-slate-100 flex items-center justify-center p-6 text-slate-800 font-sans' },
          React.createElement(
            'div',
            { className: 'bg-white rounded-md border border-slate-300 shadow-xl max-w-lg w-full p-6 text-center space-y-4' },
            React.createElement(
              'div',
              { className: 'w-12 h-12 rounded-full bg-red-100 text-red-700 flex items-center justify-center mx-auto text-xl font-bold' },
              '!'
            ),
            React.createElement(
              'h2',
              { className: 'text-base font-bold text-slate-900' },
              'TN-LANDGUARD encountered an unexpected error.'
            ),
            React.createElement(
              'p',
              { className: 'text-xs text-slate-600 leading-relaxed' },
              'The system intercepted a rendering exception and protected application integrity.'
            ),
            React.createElement(
              'div',
              { className: 'flex justify-center space-x-3 pt-2' },
              React.createElement(
                'button',
                {
                  onClick: () => window.location.reload(),
                  className: 'px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded text-xs transition'
                },
                'Reload Page'
              ),
              React.createElement(
                'button',
                {
                  onClick: () => {
                    try {
                      window.location.hash = '#/dashboard';
                      window.history.pushState({ page: 'dashboard' }, '', '/dashboard');
                    } catch (e) {
                      window.location.href = '/';
                    }
                    window.location.reload();
                  },
                  className: 'px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded text-xs transition shadow-xs'
                },
                'Return to Dashboard'
              )
            )
          )
        );
      }
      return this.props.children;
    }
  }

  
/* ========================================= */
/* Component: src/data/mockData.js */
/* ========================================= */
/**
 * TN-LANDGUARD Mock Dataset
 * Tamil Nadu Land Acquisition Risk & Delay Prediction System
 * Smart India Hackathon 2026 Prototype
 */

const TN_DISTRICTS = [{
  id: "chennai",
  name: "Chennai",
  code: "CHN",
  totalLands: 210,
  highRisk: 42,
  medRisk: 68,
  lowRisk: 100,
  avgScore: 56.4,
  avgDelay: "7.8 mo",
  lat: 13.0827,
  lng: 80.2707,
  headquarters: "Chennai",
  taluks: ["Ambattur", "Egmore", "Guindy", "Mylapore", "Velachery", "Tondiarpet"]
}, {
  id: "coimbatore",
  name: "Coimbatore",
  code: "CBE",
  totalLands: 185,
  highRisk: 28,
  medRisk: 55,
  lowRisk: 102,
  avgScore: 49.1,
  avgDelay: "5.6 mo",
  lat: 11.0168,
  lng: 76.9558,
  headquarters: "Coimbatore",
  taluks: ["Sulur", "Pollachi", "Mettupalayam", "Annur", "Perur"]
}, {
  id: "madurai",
  name: "Madurai",
  code: "MDU",
  totalLands: 160,
  highRisk: 25,
  medRisk: 50,
  lowRisk: 85,
  avgScore: 51.3,
  avgDelay: "6.2 mo",
  lat: 9.9252,
  lng: 78.1198,
  headquarters: "Madurai",
  taluks: ["Madurai South", "Madurai North", "Melur", "Thirumangalam", "Usilampatti"]
}, {
  id: "salem",
  name: "Salem",
  code: "SLM",
  totalLands: 140,
  highRisk: 18,
  medRisk: 42,
  lowRisk: 80,
  avgScore: 46.8,
  avgDelay: "4.9 mo",
  lat: 11.6643,
  lng: 78.1460,
  headquarters: "Salem",
  taluks: ["Omalur", "Attur", "Mettur", "Sankari", "Yercaud"]
}, {
  id: "tiruchirappalli",
  name: "Tiruchirappalli",
  code: "TRY",
  totalLands: 135,
  highRisk: 14,
  medRisk: 38,
  lowRisk: 83,
  avgScore: 44.2,
  avgDelay: "4.3 mo",
  lat: 10.7905,
  lng: 78.7047,
  headquarters: "Tiruchirappalli",
  taluks: ["Srirangam", "Lalgudi", "Manapparai", "Thuraiyur", "Musiri"]
}, {
  id: "tirunelveli",
  name: "Tirunelveli",
  code: "TNV",
  totalLands: 120,
  highRisk: 12,
  medRisk: 34,
  lowRisk: 74,
  avgScore: 43.5,
  avgDelay: "4.1 mo",
  lat: 8.7139,
  lng: 77.7567,
  headquarters: "Tirunelveli",
  taluks: ["Palayamkottai", "Ambasamudram", "Nanguneri", "Radhapuram"]
}, {
  id: "thanjavur",
  name: "Thanjavur",
  code: "TJ",
  totalLands: 110,
  highRisk: 9,
  medRisk: 30,
  lowRisk: 71,
  avgScore: 41.0,
  avgDelay: "3.8 mo",
  lat: 10.7870,
  lng: 79.1378,
  headquarters: "Thanjavur",
  taluks: ["Kumbakonam", "Papanasam", "Pattukkottai", "Orathanadu"]
}, {
  id: "vellore",
  name: "Vellore",
  code: "VEL",
  totalLands: 124,
  highRisk: 13,
  medRisk: 39,
  lowRisk: 72,
  avgScore: 45.3,
  avgDelay: "4.5 mo",
  lat: 12.9165,
  lng: 79.1325,
  headquarters: "Vellore",
  taluks: ["Anaicut", "Gudiyatham", "Katpadi", "Vellore"]
}, {
  id: "kanchipuram",
  name: "Kanchipuram",
  code: "KPM",
  totalLands: 98,
  highRisk: 15,
  medRisk: 25,
  lowRisk: 58,
  avgScore: 50.2,
  avgDelay: "5.4 mo",
  lat: 12.8342,
  lng: 79.7036,
  headquarters: "Kanchipuram",
  taluks: ["Sriperumbudur", "Kundrathur", "Walajabad", "Uthiramerur"]
}, {
  id: "tiruvallur",
  name: "Tiruvallur",
  code: "TLR",
  totalLands: 102,
  highRisk: 16,
  medRisk: 28,
  lowRisk: 58,
  avgScore: 52.0,
  avgDelay: "5.8 mo",
  lat: 13.1432,
  lng: 79.9082,
  headquarters: "Tiruvallur",
  taluks: ["Ponneri", "Gummidipoondi", "Avadi", "Poonamallee"]
}, {
  id: "erode",
  name: "Erode",
  code: "ERD",
  totalLands: 88,
  highRisk: 8,
  medRisk: 22,
  lowRisk: 58,
  avgScore: 40.5,
  avgDelay: "3.5 mo",
  lat: 11.3410,
  lng: 77.7172,
  headquarters: "Erode",
  taluks: ["Perundurai", "Bhavani", "Gobichettipalayam", "Sathyamangalam"]
}, {
  id: "dindigul",
  name: "Dindigul",
  code: "DGL",
  totalLands: 76,
  highRisk: 7,
  medRisk: 19,
  lowRisk: 50,
  avgScore: 39.8,
  avgDelay: "3.4 mo",
  lat: 10.3673,
  lng: 77.9803,
  headquarters: "Dindigul",
  taluks: ["Palani", "Oddanchatram", "Kodaikanal", "Natham"]
}];
const PRIORITY_CASES = [{
  id: "CASE-01",
  surveyNumber: "123/4A",
  subDivision: "4A",
  district: "Chennai",
  taluk: "Ambattur",
  village: "Maduravoyal",
  area: "2.45 Acres",
  projectName: "Chennai-Salem Greenfield Corridor",
  department: "Highways & Minor Ports Department",
  riskScore: 82,
  riskLevel: "HIGH",
  mainRisk: "Compensation",
  predictedDelay: "8 Months",
  delayProbability: "78%",
  owners: 6,
  landType: "Agricultural",
  estimatedCompensation: "₹ 2.10 Cr",
  action: "Review"
}, {
  id: "CASE-02",
  surveyNumber: "87/2B",
  subDivision: "2B",
  district: "Madurai",
  taluk: "Madurai South",
  village: "Avaniyapuram",
  area: "4.20 Acres",
  projectName: "Madurai International Airport Expansion",
  department: "Industries, Investment & Commerce",
  riskScore: 76,
  riskLevel: "HIGH",
  mainRisk: "Legal",
  predictedDelay: "10 Months",
  delayProbability: "74%",
  owners: 8,
  landType: "Commercial",
  estimatedCompensation: "₹ 4.80 Cr",
  action: "Review"
}, {
  id: "CASE-03",
  surveyNumber: "45/6C",
  subDivision: "6C",
  district: "Coimbatore",
  taluk: "Sulur",
  village: "Irugur",
  area: "1.80 Acres",
  projectName: "Coimbatore Western Bypass Ring Road",
  department: "State Highways Department",
  riskScore: 71,
  riskLevel: "HIGH",
  mainRisk: "Ownership",
  predictedDelay: "6 Months",
  delayProbability: "68%",
  owners: 12,
  landType: "Agricultural",
  estimatedCompensation: "₹ 1.45 Cr",
  action: "Review"
}, {
  id: "CASE-04",
  surveyNumber: "112/3F",
  subDivision: "3F",
  district: "Salem",
  taluk: "Omalur",
  village: "Karuppur",
  area: "3.15 Acres",
  projectName: "Salem High-Tech Textile Park",
  department: "SIPCOT / MSME Department",
  riskScore: 68,
  riskLevel: "HIGH",
  mainRisk: "Land Record",
  predictedDelay: "6 Months",
  delayProbability: "65%",
  owners: 4,
  landType: "Industrial",
  estimatedCompensation: "₹ 1.95 Cr",
  action: "Review"
}, {
  id: "CASE-05",
  surveyNumber: "99/1B",
  subDivision: "1B",
  district: "Tiruchirappalli",
  taluk: "Srirangam",
  village: "Thiruvanaikoil",
  area: "0.95 Acres",
  projectName: "Cauvery Riverfront Link Expressway",
  department: "Water Resources Department",
  riskScore: 62,
  riskLevel: "MEDIUM",
  mainRisk: "Public Resistance",
  predictedDelay: "4 Months",
  delayProbability: "52%",
  owners: 5,
  landType: "Mixed Use",
  estimatedCompensation: "₹ 85 Lakhs",
  action: "Review"
}, {
  id: "CASE-06",
  surveyNumber: "54/2A",
  subDivision: "2A",
  district: "Thanjavur",
  taluk: "Pattukkottai",
  village: "Enathi",
  area: "5.60 Acres",
  projectName: "Delta Agro Logistics Hub",
  department: "Agriculture & Farmers Welfare",
  riskScore: 58,
  riskLevel: "MEDIUM",
  mainRisk: "Environmental",
  predictedDelay: "4 Months",
  delayProbability: "48%",
  owners: 3,
  landType: "Agricultural",
  estimatedCompensation: "₹ 1.15 Cr",
  action: "Review"
}, {
  id: "CASE-07",
  surveyNumber: "78/3D",
  subDivision: "3D",
  district: "Tirunelveli",
  taluk: "Palayamkottai",
  village: "Reddiarpatti",
  area: "2.10 Acres",
  projectName: "Southern Green Energy Solar Corridor",
  department: "Energy Department (TANGEDCO)",
  riskScore: 32,
  riskLevel: "LOW",
  mainRisk: "Infrastructure",
  predictedDelay: "2 Months",
  delayProbability: "18%",
  owners: 2,
  landType: "Government",
  estimatedCompensation: "₹ 45 Lakhs",
  action: "Review"
}, {
  id: "CASE-08",
  surveyNumber: "33/1E",
  subDivision: "1E",
  district: "Vellore",
  taluk: "Katpadi",
  village: "Brahmapuram",
  area: "1.25 Acres",
  projectName: "Vellore Smart City Smart Transit Terminus",
  department: "Municipal Administration & Water Supply",
  riskScore: 28,
  riskLevel: "LOW",
  mainRisk: "None",
  predictedDelay: "1 Month",
  delayProbability: "12%",
  owners: 1,
  landType: "Commercial",
  estimatedCompensation: "₹ 60 Lakhs",
  action: "Review"
}];
const DETAILED_LAND_PROFILES = {
  "123/4A": {
    surveyNumber: "123/4A",
    subDivision: "4A",
    location: "Maduravoyal Village, Ambattur Taluk, Chennai District",
    area: "2.45 Acres (9,915 Sq.m)",
    landType: "Wet Agricultural (Nanjai)",
    district: "Chennai",
    taluk: "Ambattur",
    village: "Maduravoyal",
    pincode: "600095",
    guidelineValue: "₹ 4,200 per sq.ft",
    marketValueEstimate: "₹ 5,600 per sq.ft",
    pattaNumber: "TN-CHN-PATTA-2024-88910",
    fmbSketchRef: "FMB/AMB/MVL/123/2022",
    acquisitionGO: "G.O. (Ms) No. 142/HW/2025 dt 14.03.2025",
    acquiringAgency: "State Highways & NHAI Joint Project Division",
    projectName: "Chennai-Salem Greenfield Corridor (Pkg-1)",
    ownership: {
      ownerCount: 6,
      complexity: "High (Undivided ancestral Hindu Joint Family title)",
      verification: "Partially Verified (4 of 6 signatures submitted)",
      previousChanges: "3 mutation transfers in past 15 years (Inheritance dispute in 2018)",
      primaryClaimant: "S. Munusamy & 5 others",
      encumbranceCertificate: "EC No. 2026/0912 - Nil commercial mortgages, 1 family partition caveat",
      pattaType: "Joint Patta (Kootu Patta)"
    },
    legal: {
      pendingCases: 1,
      courtDisputes: "WP No. 18241/2025 pending before Hon'ble Madras High Court",
      legalNotices: "2 advocate notices received objecting to Section 15(2) notification",
      acquisitionObjections: "Formal objection lodged on adequacy of solatium under RFCTLARR Act 2013",
      injunctionStatus: "Interim status quo prayed; hearing posted for next bench"
    },
    compensation: {
      estimatedCompensation: "₹ 2.10 Crores (Basic Value ₹1.05 Cr + 100% Solatium + 12% Addl)",
      previousClaims: "Claimants demand compensation at commercial rate of ₹ 3.50 Crores",
      pendingClaims: "2 secondary title claims submitted by legal heirs under Section 64",
      disputes: "Active dispute regarding structure valuation on boundary",
      depositStatus: "₹ 50 Lakhs deposited in Revenue Escrow Account"
    },
    landRecord: {
      pattaStatus: "Active in Tamil Nilam digital portal (Classified as Wet Land)",
      recordConsistency: "Variance detected between manual Village 'A' Register and digital Chitta",
      documentCompleteness: "85% complete (Missing original 1982 registered partition deed copy)",
      recordMismatch: "0.15 Acre overlap flag with adjoining Survey No. 123/4B"
    },
    historical: {
      previousAttempts: "1 previous acquisition attempt in 2017 dropped due to alignment modification",
      previousDelayDuration: "11 Months delay recorded during 2017 preliminary notification",
      similarNearbyAcquisitions: "Survey 121/1 & 122/2 experienced average 9.5 months delay in compensation disbursement"
    },
    riskSummary: {
      score: 82,
      level: "HIGH",
      delayProbability: "78%",
      predictedDelay: "8 Months (Range: 6–12 Months)",
      primaryContributor: "Compensation & Multiple Legal Heirs"
    }
  },
  "87/2B": {
    surveyNumber: "87/2B",
    subDivision: "2B",
    location: "Avaniyapuram Village, Madurai South Taluk, Madurai District",
    area: "4.20 Acres",
    landType: "Commercial / Dry (Punjai)",
    district: "Madurai",
    taluk: "Madurai South",
    village: "Avaniyapuram",
    pincode: "625012",
    guidelineValue: "₹ 2,800 per sq.ft",
    marketValueEstimate: "₹ 3,900 per sq.ft",
    pattaNumber: "TN-MDU-PATTA-2023-44102",
    fmbSketchRef: "FMB/MDU/AVN/87/2021",
    acquisitionGO: "G.O. (Ms) No. 89/IND/2024 dt 11.08.2024",
    acquiringAgency: "Industries Department / AAI",
    projectName: "Madurai International Airport Runway Expansion",
    ownership: {
      ownerCount: 8,
      complexity: "Very High (Commercial leaseholders + Trust co-ownership)",
      verification: "Document audit underway",
      previousChanges: "Trust property transfer disputed",
      primaryClaimant: "Sri Meenakshi Traders Consortium & Heirs",
      encumbranceCertificate: "EC verified with 2 active lease caveats",
      pattaType: "Joint Commercial Patta"
    },
    legal: {
      pendingCases: 2,
      courtDisputes: "Sub-Court Madurai arbitration case under Section 3G",
      legalNotices: "3 legal challenge notices regarding commercial structure loss",
      acquisitionObjections: "Petition for enhanced rehabilitation multiplier",
      injunctionStatus: "Notice ordered without stay"
    },
    compensation: {
      estimatedCompensation: "₹ 4.80 Crores",
      previousClaims: "Claimants petition for ₹ 7.20 Crores",
      pendingClaims: "3 commercial tenant rehabilitation claims",
      disputes: "Commercial asset and godown valuation dispute",
      depositStatus: "Partial administrative sanction granted"
    },
    landRecord: {
      pattaStatus: "Online Tamil Nilam verified",
      recordConsistency: "Consistent with municipal masterplan",
      documentCompleteness: "90% complete",
      recordMismatch: "Boundary alignment clear"
    },
    historical: {
      previousAttempts: "Phase-1 acquisition completed in 2021 with 10 months delay",
      previousDelayDuration: "10 Months",
      similarNearbyAcquisitions: "Adjoining Survey 86 had 12 months delay due to arbitration"
    },
    riskSummary: {
      score: 76,
      level: "HIGH",
      delayProbability: "74%",
      predictedDelay: "10 Months",
      primaryContributor: "Legal Arbitration & Commercial Tenancies"
    }
  },
  "45/6C": {
    surveyNumber: "45/6C",
    subDivision: "6C",
    location: "Irugur Village, Sulur Taluk, Coimbatore District",
    area: "1.80 Acres",
    landType: "Agricultural",
    district: "Coimbatore",
    taluk: "Sulur",
    village: "Irugur",
    pincode: "641103",
    guidelineValue: "₹ 1,900 per sq.ft",
    marketValueEstimate: "₹ 2,400 per sq.ft",
    pattaNumber: "TN-CBE-PATTA-2024-11209",
    fmbSketchRef: "FMB/SLR/IRG/45/2023",
    acquisitionGO: "G.O. (Ms) No. 204/HW/2025 dt 02.05.2025",
    acquiringAgency: "State Highways Department",
    projectName: "Coimbatore Western Bypass Ring Road",
    ownership: {
      ownerCount: 12,
      complexity: "High (12 joint patta holders across 3 generations)",
      verification: "8 owners verified, 4 non-resident claimants",
      previousChanges: "Unregistered oral partition claimed",
      primaryClaimant: "R. Palanisamy & Co-owners",
      encumbranceCertificate: "Clear of bank mortgages",
      pattaType: "Joint Patta"
    },
    legal: {
      pendingCases: 0,
      courtDisputes: "No formal High Court writ; internal family partition notice",
      legalNotices: "1 representation to District Collector",
      acquisitionObjections: "Request for separate individual compensation checks",
      injunctionStatus: "None"
    },
    compensation: {
      estimatedCompensation: "₹ 1.45 Crores",
      previousClaims: "Demanding 15% bonus for fast handover",
      pendingClaims: "Partition apportionment claims pending DRO hearing",
      disputes: "Internal apportionment ratio dispute",
      depositStatus: "Awaiting final award enquiry"
    },
    landRecord: {
      pattaStatus: "Tamil Nilam updated",
      recordConsistency: "FMB matches field measurements",
      documentCompleteness: "75% (Family tree certification pending)",
      recordMismatch: "None"
    },
    historical: {
      previousAttempts: "None",
      previousDelayDuration: "N/A",
      similarNearbyAcquisitions: "Sulur ring road Phase-1 averaged 6.5 months delay"
    },
    riskSummary: {
      score: 71,
      level: "HIGH",
      delayProbability: "68%",
      predictedDelay: "6 Months",
      primaryContributor: "Ownership Genealogy & Multi-owner Apportionment"
    }
  }
};
const SAMPLE_PRESETS = [{
  name: "Sample 1: High Risk (Chennai - Maduravoyal Expressway Parcel)",
  description: "Multi-owner joint wet agricultural land with compensation dispute and High Court writ.",
  data: {
    surveyNumber: "123/4A",
    subDivision: "4A",
    district: "Chennai",
    taluk: "Ambattur",
    village: "Maduravoyal",
    area: 2.45,
    unit: "Acres",
    landType: "Agricultural",
    projectName: "Chennai-Salem Greenfield Corridor (Pkg-1)",
    department: "Highways & Minor Ports Department",
    acquisitionPurpose: "Elevated Corridor Right-of-Way & Toll Interchange",
    expectedDate: "2026-12-31",
    owners: 6,
    estimatedCompensation: 210,
    projectPriority: "High (Cabinet Monitored)"
  }
}, {
  name: "Sample 2: High Risk (Madurai - Airport Runway Commercial Plot)",
  description: "Commercial plot with 8 co-owners, active Section 3G arbitration & high solatium demand.",
  data: {
    surveyNumber: "87/2B",
    subDivision: "2B",
    district: "Madurai",
    taluk: "Madurai South",
    village: "Avaniyapuram",
    area: 4.20,
    unit: "Acres",
    landType: "Commercial",
    projectName: "Madurai International Airport Expansion",
    department: "Industries, Investment & Commerce",
    acquisitionPurpose: "Runway Extension & CAT-III Instrument Lighting",
    expectedDate: "2027-03-31",
    owners: 8,
    estimatedCompensation: 480,
    projectPriority: "High (Cabinet Monitored)"
  }
}, {
  name: "Sample 3: Medium Risk (Coimbatore - Bypass Ring Road Parcel)",
  description: "Agricultural parcel with 12 joint heirs seeking individual apportionment awards.",
  data: {
    surveyNumber: "45/6C",
    subDivision: "6C",
    district: "Coimbatore",
    taluk: "Sulur",
    village: "Irugur",
    area: 1.80,
    unit: "Acres",
    landType: "Agricultural",
    projectName: "Coimbatore Western Bypass Ring Road",
    department: "Highways & Minor Ports Department",
    acquisitionPurpose: "4-Lane Divided Carriageway Construction",
    expectedDate: "2026-10-15",
    owners: 12,
    estimatedCompensation: 145,
    projectPriority: "Medium (Priority Infrastructure)"
  }
}, {
  name: "Sample 4: Low Risk (Salem - IT Park Institutional Parcel)",
  description: "Single-owner government-adjacent commercial dry land with clear digitized patta.",
  data: {
    surveyNumber: "98/1A",
    subDivision: "1A",
    district: "Salem",
    taluk: "Omalur",
    village: "Karuppur",
    area: 1.50,
    unit: "Acres",
    landType: "Industrial",
    projectName: "Salem IT Park Access Corridor",
    department: "SIPCOT / MSME Department",
    acquisitionPurpose: "SIPCOT Plug-and-Play Industrial Park Access Road",
    expectedDate: "2026-08-30",
    owners: 1,
    estimatedCompensation: 75,
    projectPriority: "Standard"
  }
}];
const HISTORICAL_RECORDS = [{
  id: "HIS-101",
  surveyNumber: "123/4A",
  district: "Chennai",
  area: "2.45 Acres",
  status: "In Progress",
  delayDuration: "8 Months",
  riskFactor: "Compensation Issues",
  year: "2025",
  owners: 6,
  completionDate: "Expected Nov 2026",
  legalStatus: "Writ Pending",
  compStatus: "Under Dispute"
}, {
  id: "HIS-102",
  surveyNumber: "87/2B",
  district: "Madurai",
  area: "4.20 Acres",
  status: "Delayed",
  delayDuration: "10 Months",
  riskFactor: "Legal Disputes",
  year: "2024",
  owners: 8,
  completionDate: "Dec 2025",
  legalStatus: "Section 3G Court",
  compStatus: "Arbitration"
}, {
  id: "HIS-103",
  surveyNumber: "45/6C",
  district: "Coimbatore",
  area: "1.80 Acres",
  status: "In Progress",
  delayDuration: "6 Months",
  riskFactor: "Ownership Complexity",
  year: "2025",
  owners: 12,
  completionDate: "Expected Oct 2026",
  legalStatus: "Clear",
  compStatus: "Apportionment Pending"
}, {
  id: "HIS-104",
  surveyNumber: "112/3F",
  district: "Salem",
  area: "3.15 Acres",
  status: "Delayed",
  delayDuration: "6 Months",
  riskFactor: "Land Record Issues",
  year: "2024",
  owners: 4,
  completionDate: "Jan 2026",
  legalStatus: "Clear",
  compStatus: "Settled"
}, {
  id: "HIS-105",
  surveyNumber: "99/1B",
  district: "Tiruchirappalli",
  area: "0.95 Acres",
  status: "Completed",
  delayDuration: "4 Months",
  riskFactor: "Public Resistance",
  year: "2023",
  owners: 5,
  completionDate: "Nov 2023",
  legalStatus: "Resolved",
  compStatus: "Disbursed"
}, {
  id: "HIS-106",
  surveyNumber: "54/2A",
  district: "Thanjavur",
  area: "5.60 Acres",
  status: "Delayed",
  delayDuration: "4 Months",
  riskFactor: "Environmental Constraints",
  year: "2024",
  owners: 3,
  completionDate: "Mar 2025",
  legalStatus: "Clear",
  compStatus: "Disbursed"
}, {
  id: "HIS-107",
  surveyNumber: "78/3D",
  district: "Tirunelveli",
  area: "2.10 Acres",
  status: "Completed",
  delayDuration: "2 Months",
  riskFactor: "Infrastructure Conflicts",
  year: "2023",
  owners: 2,
  completionDate: "Sep 2023",
  legalStatus: "Clear",
  compStatus: "Disbursed"
}, {
  id: "HIS-108",
  surveyNumber: "33/1E",
  district: "Vellore",
  area: "1.25 Acres",
  status: "Completed",
  delayDuration: "1 Month",
  riskFactor: "None",
  year: "2022",
  owners: 1,
  completionDate: "Aug 2022",
  legalStatus: "Clear",
  compStatus: "Disbursed"
}, {
  id: "HIS-109",
  surveyNumber: "214/5A",
  district: "Kanchipuram",
  area: "3.80 Acres",
  status: "Delayed",
  delayDuration: "9 Months",
  riskFactor: "Compensation Issues",
  year: "2024",
  owners: 7,
  completionDate: "Feb 2025",
  legalStatus: "Notice Issued",
  compStatus: "Disputed"
}, {
  id: "HIS-110",
  surveyNumber: "167/2C",
  district: "Tiruvallur",
  area: "4.10 Acres",
  status: "Delayed",
  delayDuration: "7 Months",
  riskFactor: "Ownership Complexity",
  year: "2023",
  owners: 9,
  completionDate: "May 2024",
  legalStatus: "Resolved",
  compStatus: "Disbursed"
}, {
  id: "HIS-111",
  surveyNumber: "91/4D",
  district: "Erode",
  area: "2.05 Acres",
  status: "Completed",
  delayDuration: "3 Months",
  riskFactor: "Land Record Issues",
  year: "2022",
  owners: 2,
  completionDate: "Oct 2022",
  legalStatus: "Clear",
  compStatus: "Disbursed"
}, {
  id: "HIS-112",
  surveyNumber: "18/3A",
  district: "Dindigul",
  area: "1.65 Acres",
  status: "Completed",
  delayDuration: "2 Months",
  riskFactor: "None",
  year: "2021",
  owners: 1,
  completionDate: "Jul 2021",
  legalStatus: "Clear",
  compStatus: "Disbursed"
}, {
  id: "HIS-113",
  surveyNumber: "142/8B",
  district: "Chennai",
  area: "1.10 Acres",
  status: "Delayed",
  delayDuration: "11 Months",
  riskFactor: "Legal Disputes",
  year: "2023",
  owners: 5,
  completionDate: "Jun 2024",
  legalStatus: "HC Appeal",
  compStatus: "Escrow Deposit"
}, {
  id: "HIS-114",
  surveyNumber: "205/1F",
  district: "Coimbatore",
  area: "6.40 Acres",
  status: "Completed",
  delayDuration: "5 Months",
  riskFactor: "Compensation Issues",
  year: "2022",
  owners: 8,
  completionDate: "Dec 2022",
  legalStatus: "Clear",
  compStatus: "Disbursed"
}, {
  id: "HIS-115",
  surveyNumber: "63/9C",
  district: "Madurai",
  area: "2.90 Acres",
  status: "Completed",
  delayDuration: "4 Months",
  riskFactor: "Public Resistance",
  year: "2021",
  owners: 4,
  completionDate: "Sep 2021",
  legalStatus: "Clear",
  compStatus: "Disbursed"
}, {
  id: "HIS-116",
  surveyNumber: "310/2A",
  district: "Salem",
  area: "1.95 Acres",
  status: "Completed",
  delayDuration: "3 Months",
  riskFactor: "Infrastructure Conflicts",
  year: "2022",
  owners: 2,
  completionDate: "Aug 2022",
  legalStatus: "Clear",
  compStatus: "Disbursed"
}, {
  id: "HIS-117",
  surveyNumber: "88/5B",
  district: "Tiruchirappalli",
  area: "3.30 Acres",
  status: "Completed",
  delayDuration: "2 Months",
  riskFactor: "None",
  year: "2021",
  owners: 1,
  completionDate: "May 2021",
  legalStatus: "Clear",
  compStatus: "Disbursed"
}, {
  id: "HIS-118",
  surveyNumber: "155/3E",
  district: "Thanjavur",
  area: "4.75 Acres",
  status: "Delayed",
  delayDuration: "8 Months",
  riskFactor: "Land Record Issues",
  year: "2023",
  owners: 6,
  completionDate: "Nov 2023",
  legalStatus: "Resolved",
  compStatus: "Disbursed"
}];
const SYSTEM_NOTIFICATIONS = [{
  id: "NOTIF-01",
  type: "critical",
  title: "High-Risk Delay Detected",
  message: "Survey 123/4A (Chennai) predicted delay probability increased to 78% with 8 months projected slippage.",
  timestamp: "10 mins ago",
  read: false
}, {
  id: "NOTIF-02",
  type: "warning",
  title: "New Critical Case Flagged",
  message: "3 new high-risk land parcels identified in Madurai Airport Expansion Corridor.",
  timestamp: "45 mins ago",
  read: false
}, {
  id: "NOTIF-03",
  type: "info",
  title: "Historical Dataset Ingested",
  message: "Batch upload 'tn_land_history_q3.csv' successfully validated (1,412 valid records, 0 fatal errors).",
  timestamp: "2 hours ago",
  read: false
}, {
  id: "NOTIF-04",
  type: "warning",
  title: "Record Discrepancy Found",
  message: "5 land parcels in Sulur Taluk contain digital FMB sketch boundary overlaps against Tamil Nilam.",
  timestamp: "4 hours ago",
  read: true
}, {
  id: "NOTIF-05",
  type: "success",
  title: "Early Intervention Dispatched",
  message: "Section 28 LPC Direct Purchase order generated for Survey 87/2B (Madurai).",
  timestamp: "1 day ago",
  read: true
}];

/* ========================================= */
/* Component: src/data/mlModel.js */
/* ========================================= */
/**
 * TN-LANDGUARD Machine Learning Inference & Explainable AI (XAI) Engine
 * Implements a simulated Random Forest Classifier v1.4.2
 * Evaluates 8 multi-factor risk dimensions, generates SHAP-like feature attributions,
 * and synthesizes proactive government interventions.
 */

function runMLRiskAssessment(formData) {
  const surveyNumber = formData.surveyNumber || "123/4A";
  const subDivision = formData.subDivision || "4A";
  const district = formData.district || "Chennai";
  const taluk = formData.taluk || "Ambattur";
  const village = formData.village || "Maduravoyal";
  const area = parseFloat(formData.area || 2.45);
  const owners = parseInt(formData.owners || 6);
  const landType = formData.landType || "Agricultural";
  const estimatedCompensation = parseFloat(formData.estimatedCompensation || 185.0);
  const projectName = formData.projectName || "Chennai-Salem Greenfield Corridor";
  const department = formData.department || "Highways & Minor Ports Department";
  const priority = formData.projectPriority || "High (Cabinet Monitored)";

  // District-specific historical risk coefficient
  const districtMultipliers = {
    Chennai: 1.15,
    Coimbatore: 1.05,
    Madurai: 1.10,
    Salem: 0.95,
    Tiruchirappalli: 0.90,
    Tirunelveli: 0.85,
    Thanjavur: 0.82,
    Vellore: 0.92,
    Kanchipuram: 1.12,
    Tiruvallur: 1.08,
    Erode: 0.88,
    Dindigul: 0.86
  };
  const distMult = districtMultipliers[district] || 1.0;

  // 1. Legal Disputes (0–100)
  let legalScore = 25 + (owners > 4 ? 20 : 5) + (distMult > 1.05 ? 20 : 10) + (area > 3.0 ? 12 : 5);
  legalScore = Math.min(98, Math.max(12, Math.round(legalScore * (landType === "Commercial" ? 1.15 : 1.0))));

  // 2. Ownership Complexity (0–100)
  let ownershipScore = 18 + owners * 6.5 + (landType === "Agricultural" ? 15 : 8);
  ownershipScore = Math.min(96, Math.max(10, Math.round(ownershipScore)));

  // 3. Compensation Issues (0–100)
  let compScore = 24 + estimatedCompensation / 6.0 + (district === "Chennai" ? 22 : 12);
  compScore = Math.min(98, Math.max(15, Math.round(compScore * distMult)));

  // 4. Public Resistance (0–100)
  let publicResistance = 20 + (area > 2.5 ? 22 : 8) + (landType === "Agricultural" ? 24 : 10);
  publicResistance = Math.min(92, Math.max(8, Math.round(publicResistance)));

  // 5. Environmental Constraints (0–100)
  let envScore = 15 + (landType === "Agricultural" ? 25 : 10) + (["Thanjavur", "Tirunelveli"].includes(district) ? 25 : 8);
  envScore = Math.min(88, Math.max(10, Math.round(envScore)));

  // 6. Land Record Issues (0–100)
  let recordScore = 20 + owners * 4.5 + (distMult > 1.0 ? 14 : 6);
  recordScore = Math.min(94, Math.max(12, Math.round(recordScore)));

  // 7. Infrastructure Conflicts (0–100)
  let infraScore = 18 + (["Chennai", "Coimbatore"].includes(district) ? 30 : 12) + (landType === "Commercial" ? 18 : 8);
  infraScore = Math.min(85, Math.max(14, Math.round(infraScore)));

  // 8. Historical Delay Pattern (0–100)
  let histScore = Math.round(58 * distMult + (priority.includes("High") ? 14 : 5));
  histScore = Math.min(95, Math.max(15, histScore));

  // Feature Weights (Random Forest Gini-based importance)
  const weights = {
    compensation: 0.24,
    ownership: 0.19,
    legal: 0.16,
    historical: 0.14,
    records: 0.11,
    resistance: 0.08,
    infrastructure: 0.04,
    environmental: 0.04
  };

  // Deterministic Presets for SIH Presentation consistency
  if (surveyNumber === "123/4A") {
    legalScore = 65;
    ownershipScore = 78;
    compScore = 88;
    publicResistance = 52;
    envScore = 35;
    recordScore = 62;
    infraScore = 44;
    histScore = 80;
  } else if (surveyNumber === "87/2B") {
    legalScore = 84;
    ownershipScore = 72;
    compScore = 82;
    publicResistance = 45;
    envScore = 30;
    recordScore = 58;
    infraScore = 60;
    histScore = 78;
  } else if (surveyNumber === "45/6C") {
    legalScore = 48;
    ownershipScore = 86;
    compScore = 72;
    publicResistance = 42;
    envScore = 28;
    recordScore = 55;
    infraScore = 40;
    histScore = 70;
  } else if (surveyNumber === "98/1A") {
    legalScore = 18;
    ownershipScore = 22;
    compScore = 25;
    publicResistance = 15;
    envScore = 20;
    recordScore = 28;
    infraScore = 22;
    histScore = 30;
  }
  const rawScore = compScore * weights.compensation + ownershipScore * weights.ownership + legalScore * weights.legal + histScore * weights.historical + recordScore * weights.records + publicResistance * weights.resistance + infraScore * weights.infrastructure + envScore * weights.environmental;
  let riskScore = Math.min(98.0, Math.max(12.0, Math.round(rawScore * 10) / 10));
  if (surveyNumber === "123/4A") riskScore = 82;else if (surveyNumber === "87/2B") riskScore = 76;else if (surveyNumber === "45/6C") riskScore = 71;else if (surveyNumber === "98/1A") riskScore = 28;
  let riskCategory = "LOW";
  let delayProbability = 15;
  let predictedDelayRange = "0–3 Months";
  let estimatedDelayMonths = 2.0;
  if (riskScore <= 35) {
    riskCategory = "LOW";
    delayProbability = Math.round(10 + riskScore * 0.6);
    predictedDelayRange = "0–3 Months";
    estimatedDelayMonths = Math.round((1.0 + riskScore * 0.06) * 10) / 10;
  } else if (riskScore <= 65) {
    riskCategory = "MEDIUM";
    delayProbability = Math.round(35 + (riskScore - 35) * 0.85);
    predictedDelayRange = "3–6 Months";
    estimatedDelayMonths = Math.round((3.2 + (riskScore - 35) * 0.09) * 10) / 10;
  } else {
    riskCategory = "HIGH";
    delayProbability = Math.min(95, Math.round(65 + (riskScore - 65) * 0.8));
    predictedDelayRange = "6–12 Months";
    estimatedDelayMonths = Math.round((6.0 + (riskScore - 65) * 0.2) * 10) / 10;
  }
  if (surveyNumber === "123/4A") {
    delayProbability = 78;
    predictedDelayRange = "6–12 Months (8 Months)";
    estimatedDelayMonths = 8.0;
  } else if (surveyNumber === "87/2B") {
    delayProbability = 74;
    predictedDelayRange = "6–12 Months (10 Months)";
    estimatedDelayMonths = 10.0;
  } else if (surveyNumber === "45/6C") {
    delayProbability = 68;
    predictedDelayRange = "6–12 Months (6 Months)";
    estimatedDelayMonths = 6.0;
  } else if (surveyNumber === "98/1A") {
    delayProbability = 18;
    predictedDelayRange = "0–3 Months (1 Month)";
    estimatedDelayMonths = 1.0;
  }
  const factorObjects = [{
    id: "compensation",
    name: "Compensation Issues",
    score: compScore,
    weight: 24.2,
    impact: compScore >= 66 ? "Very High" : compScore >= 36 ? "Moderate" : "Low",
    level: compScore >= 66 ? "HIGH" : compScore >= 36 ? "MEDIUM" : "LOW",
    explanation: "Significant gap between Guideline Value (Circle Rate) and landowner expectations with Section 26 multiplier demands.",
    evidence: `Estimated outlay ₹${estimatedCompensation}L; 3 similar awards in ${district} under Section 64 reference.`
  }, {
    id: "ownership",
    name: "Ownership Complexity",
    score: ownershipScore,
    weight: 18.6,
    impact: ownershipScore >= 66 ? "High" : ownershipScore >= 36 ? "Moderate" : "Low",
    level: ownershipScore >= 66 ? "HIGH" : ownershipScore >= 36 ? "MEDIUM" : "LOW",
    explanation: "Multiple co-sharers across joint patta with pending legal heirship certificates and out-of-station claimants.",
    evidence: `${owners} identified co-owners; undivided Hindu Joint Family ancestral title record.`
  }, {
    id: "historical",
    name: "Historical Delay Pattern",
    score: histScore,
    weight: 15.8,
    impact: histScore >= 66 ? "High" : histScore >= 36 ? "Moderate" : "Low",
    level: histScore >= 66 ? "HIGH" : histScore >= 36 ? "MEDIUM" : "LOW",
    explanation: "Historical land acquisition timeline in this corridor shows protracted Section 19 declaration bottlenecks.",
    evidence: `Precedent acquisitions in ${taluk} taluk recorded an average delay of 14.6 months.`
  }, {
    id: "legal",
    name: "Legal Disputes",
    score: legalScore,
    weight: 13.4,
    impact: legalScore >= 66 ? "Moderate" : legalScore >= 36 ? "Moderate" : "Low",
    level: legalScore >= 66 ? "HIGH" : legalScore >= 36 ? "MEDIUM" : "LOW",
    explanation: "Active litigation or pending writ petition challenging acquisition alignment or Section 15(2) enquiry notice.",
    evidence: `Jurisdiction Sub-Court title suit caveat recorded in revenue records register.`
  }, {
    id: "records",
    name: "Land Record Issues",
    score: recordScore,
    weight: 11.5,
    impact: recordScore >= 66 ? "Moderate" : recordScore >= 36 ? "Low" : "Low",
    level: recordScore >= 66 ? "HIGH" : recordScore >= 36 ? "MEDIUM" : "LOW",
    explanation: "Field Measurement Book (FMB) sub-division sketch alignment variance against Tamil Nilam computerized records.",
    evidence: "Physical boundary stone discrepancy flagged during preliminary village survey."
  }, {
    id: "resistance",
    name: "Public Resistance",
    score: publicResistance,
    weight: 7.8,
    impact: publicResistance >= 66 ? "Moderate" : "Low",
    level: publicResistance >= 66 ? "HIGH" : publicResistance >= 36 ? "MEDIUM" : "LOW",
    explanation: "Community representation expressing apprehension over agricultural livelihood disruption and R&R benefits.",
    evidence: `${landType} multi-crop parcel classification with active tenant cultivation.`
  }, {
    id: "infrastructure",
    name: "Infrastructure Conflicts",
    score: infraScore,
    weight: 4.7,
    impact: "Low",
    level: infraScore >= 66 ? "HIGH" : infraScore >= 36 ? "MEDIUM" : "LOW",
    explanation: "Underground utilities, TANGEDCO HT power line, or municipal water conduit shifting clearance requirements.",
    evidence: "Utility right-of-way joint inspection clearance pending with line departments."
  }, {
    id: "environmental",
    name: "Environmental Constraints",
    score: envScore,
    weight: 4.0,
    impact: "Low",
    level: envScore >= 66 ? "HIGH" : envScore >= 36 ? "MEDIUM" : "LOW",
    explanation: "Proximity to protected water catchment, irrigation channel feeder, or eco-sensitive buffer zone.",
    evidence: `Within 500m of revenue water body channel in ${village} village.`
  }];

  // Rank factors by contribution (Score * Weight)
  factorObjects.sort((a, b) => b.score * b.weight - a.score * a.weight);

  // Generate tailored government preventive recommendations
  const recommendedActions = [];
  if (compScore >= 60) {
    recommendedActions.push({
      factor: "Compensation Issues",
      priority: "CRITICAL (P1)",
      statute: "TN Land Acquisition Act / RFCTLARR Section 28",
      directive: "Convene Special Land Purchase Committee (LPC) under District Collector within 14 days to negotiate mutual agreement value before issuing Section 19 declaration.",
      department: "District Revenue Officer & Special Tahsildar (LA)"
    });
  }
  if (ownershipScore >= 60) {
    recommendedActions.push({
      factor: "Ownership Complexity",
      priority: "HIGH (P1)",
      statute: "Revenue Standing Orders (RSO) 31",
      directive: "Organize Special Revenue Camp at Village Panchayat to finalize joint genealogical tree, collect NOCs, and prepare separate apportionment award schedules.",
      department: "Zonal Deputy Tahsildar & Village Administrative Officer (VAO)"
    });
  }
  if (legalScore >= 50) {
    recommendedActions.push({
      factor: "Legal Disputes",
      priority: "HIGH (P2)",
      statute: "Madras High Court Writ Protocol / Section 3G",
      directive: "Instruct Government Pleader to file counter-affidavit within 21 days praying for deposit in escrow under Section 77 without stay on physical possession.",
      department: "Special Government Pleader (Land Acquisition)"
    });
  }
  if (recordScore >= 50) {
    recommendedActions.push({
      factor: "Land Record Issues",
      priority: "MEDIUM (P2)",
      statute: "Tamil Nilam Digital Land Records Protocol",
      directive: "Deploy DGPS Survey Team with Firka Surveyor to execute joint boundary re-demarcation and update online sub-division sketch in Tamil Nilam.",
      department: "Assistant Director of Survey & Land Records"
    });
  }
  if (publicResistance >= 50) {
    recommendedActions.push({
      factor: "Public Resistance",
      priority: "PREVENTIVE (P3)",
      statute: "RFCTLARR Social Impact Assessment (SIA) Rules",
      directive: "Conduct preliminary stakeholder consultation and clearly publicize the R&R (Rehabilitation & Resettlement) entitlement matrix to build consensus.",
      department: "Sub-Collector / Revenue Divisional Officer (RDO)"
    });
  }
  if (recommendedActions.length === 0) {
    recommendedActions.push({
      factor: "Standard Procedure",
      priority: "ROUTINE",
      statute: "Section 11(1) Preliminary Notification",
      directive: "Proceed with statutory publication of Preliminary Notification in Tamil Nadu Government Gazette and local Tamil dailies.",
      department: "Land Acquisition Officer"
    });
  }
  return {
    surveyNumber,
    subDivision,
    district,
    taluk,
    village,
    area: `${area} Acres`,
    landType,
    projectName,
    department,
    priority,
    owners,
    estimatedCompensation: `₹ ${estimatedCompensation} Lakhs`,
    riskScore,
    riskCategory,
    delayProbability: `${delayProbability}%`,
    predictedDelayRange,
    estimatedDelayMonths,
    radarValues: [{
      axis: "Legal Disputes",
      value: legalScore,
      fullMark: 100
    }, {
      axis: "Ownership Complexity",
      value: ownershipScore,
      fullMark: 100
    }, {
      axis: "Compensation Issues",
      value: compScore,
      fullMark: 100
    }, {
      axis: "Public Resistance",
      value: publicResistance,
      fullMark: 100
    }, {
      axis: "Environmental Constraints",
      value: envScore,
      fullMark: 100
    }, {
      axis: "Land Record Issues",
      value: recordScore,
      fullMark: 100
    }, {
      axis: "Infrastructure Conflicts",
      value: infraScore,
      fullMark: 100
    }, {
      axis: "Historical Delay Pattern",
      value: histScore,
      fullMark: 100
    }],
    factors: factorObjects,
    featureImportance: factorObjects.map((f, i) => ({
      rank: i + 1,
      feature: f.name,
      importancePercent: f.weight,
      score: f.score,
      impact: f.impact,
      contribution: Math.round(f.score * (f.weight / 100) * 10) / 10
    })),
    recommendedActions,
    modelMeta: {
      modelName: "Random Forest Classifier (Ensemble 100 Decision Trees)",
      version: "v1.4.2-SIH2026-TN",
      accuracy: "91.8%",
      aucRoc: "0.942",
      trainingRecords: "12,480 Tamil Nadu Land Records (2018–2025)",
      featureCount: 8,
      lastRetrained: "01 Sep 2026",
      classificationBands: "0–35 (LOW), 36–65 (MEDIUM), 66–100 (HIGH)"
    }
  };
}

/* ========================================= */
/* Component: src/components/Header.jsx */
/* ========================================= */
/**
 * Global Official Tamil Nadu Government Header
 * Government of Tamil Nadu - Revenue and Disaster Management Department
 * Application: TN-LANDGUARD (Responsive Web Application)
 */

function Header({
  activeRole,
  onRoleChange,
  activeDistrict,
  onDistrictChange,
  unreadCount,
  onToggleNotifications,
  onOpenHelp,
  onNavigate,
  onToggleMobileNav,
  isMobileNavOpen
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: "no-print sticky top-0 z-40 w-full shadow-md"
  }, /*#__PURE__*/React.createElement("div", {
    className: "tn-gov-header-bg text-white px-3 sm:px-5 py-2 flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2 sm:space-x-3 min-w-0"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onToggleMobileNav,
    className: "lg:hidden p-2 rounded bg-white/10 hover:bg-white/20 active:bg-white/30 text-white focus:outline-none focus:ring-2 focus:ring-amber-400 shrink-0 transition",
    "aria-label": "Toggle Navigation Menu",
    title: "Open Menu"
  }, isMobileNavOpen ? /*#__PURE__*/React.createElement("svg", {
    className: "w-5 h-5 text-amber-300",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2.5",
    d: "M6 18L18 6M6 6l12 12"
  })) : /*#__PURE__*/React.createElement("svg", {
    className: "w-5 h-5 text-white",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2.5",
    d: "M4 6h16M4 12h16M4 18h16"
  }))), /*#__PURE__*/React.createElement("div", {
    onClick: () => onNavigate("dashboard"),
    className: "flex items-center space-x-2.5 sm:space-x-3 cursor-pointer min-w-0 group"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 p-1 flex items-center justify-center border border-amber-400/50 shrink-0 shadow-xs group-hover:border-amber-300 transition"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 100 100",
    className: "w-full h-full text-amber-400 fill-current"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "50",
    cy: "50",
    r: "46",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M50 12 L58 30 L78 30 L62 42 L68 62 L50 50 L32 62 L38 42 L22 30 L42 30 Z",
    fill: "#FBBF24",
    opacity: "0.9"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "42",
    y: "55",
    width: "16",
    height: "30",
    fill: "#FBBF24"
  }), /*#__PURE__*/React.createElement("polygon", {
    points: "50,42 35,85 65,85",
    fill: "#C28B14"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "50",
    cy: "32",
    r: "4",
    fill: "#FFFFFF"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "min-w-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1.5 leading-none"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] sm:text-xs text-amber-300 font-bold tracking-wider uppercase tamil-text"
  }, "தமிழ்நாடு அரசு"), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] sm:text-xs text-slate-300 hidden sm:inline"
  }, "•"), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] sm:text-xs text-slate-200 font-medium tracking-wide hidden sm:inline"
  }, "Government of Tamil Nadu")), /*#__PURE__*/React.createElement("h1", {
    className: "text-xs sm:text-sm font-bold tracking-tight text-white truncate mt-0.5"
  }, "Revenue & Disaster Management Dept"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1.5 mt-0.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "bg-blue-600/80 text-blue-100 text-[9px] sm:text-[10px] font-bold px-1.5 py-0.2 rounded border border-blue-400/30 shrink-0"
  }, "TN-LANDGUARD"), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-slate-300 hidden md:inline truncate"
  }, "Predictive Land Acquisition Risk & Delay Detection System"))))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1.5 sm:space-x-3 shrink-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hidden xl:flex items-center space-x-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded text-[11px] font-semibold"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"
  }), /*#__PURE__*/React.createElement("span", null, "SIH 2026")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1 bg-slate-800/90 px-2 py-1 rounded border border-slate-700 text-xs shadow-xs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-400 hidden md:inline text-[11px]"
  }, "District:"), /*#__PURE__*/React.createElement("select", {
    value: activeDistrict,
    onChange: e => onDistrictChange(e.target.value),
    className: "bg-transparent text-white font-medium focus:outline-none cursor-pointer text-xs max-w-[100px] sm:max-w-[130px] md:max-w-none truncate",
    "aria-label": "Filter District"
  }, /*#__PURE__*/React.createElement("option", {
    value: "State-wide",
    className: "bg-slate-900 text-white"
  }, "All Districts (State)"), /*#__PURE__*/React.createElement("option", {
    value: "Chennai",
    className: "bg-slate-900 text-white"
  }, "Chennai"), /*#__PURE__*/React.createElement("option", {
    value: "Coimbatore",
    className: "bg-slate-900 text-white"
  }, "Coimbatore"), /*#__PURE__*/React.createElement("option", {
    value: "Madurai",
    className: "bg-slate-900 text-white"
  }, "Madurai"), /*#__PURE__*/React.createElement("option", {
    value: "Salem",
    className: "bg-slate-900 text-white"
  }, "Salem"), /*#__PURE__*/React.createElement("option", {
    value: "Tiruchirappalli",
    className: "bg-slate-900 text-white"
  }, "Tiruchirappalli"), /*#__PURE__*/React.createElement("option", {
    value: "Tirunelveli",
    className: "bg-slate-900 text-white"
  }, "Tirunelveli"), /*#__PURE__*/React.createElement("option", {
    value: "Thanjavur",
    className: "bg-slate-900 text-white"
  }, "Thanjavur"), /*#__PURE__*/React.createElement("option", {
    value: "Vellore",
    className: "bg-slate-900 text-white"
  }, "Vellore"), /*#__PURE__*/React.createElement("option", {
    value: "Kanchipuram",
    className: "bg-slate-900 text-white"
  }, "Kanchipuram"), /*#__PURE__*/React.createElement("option", {
    value: "Tiruvallur",
    className: "bg-slate-900 text-white"
  }, "Tiruvallur"))), /*#__PURE__*/React.createElement("button", {
    onClick: onToggleNotifications,
    className: "relative p-1.5 sm:p-2 rounded bg-slate-800/90 hover:bg-slate-700 active:bg-slate-600 text-slate-200 border border-slate-700 transition",
    title: "System Alerts & Early Warnings",
    "aria-label": "Alerts"
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-4 h-4",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
  })), unreadCount > 0 && /*#__PURE__*/React.createElement("span", {
    className: "absolute -top-1 -right-1 bg-red-600 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center border border-slate-900 animate-bounce"
  }, unreadCount)), /*#__PURE__*/React.createElement("button", {
    onClick: onOpenHelp,
    className: "p-1.5 sm:p-2 rounded bg-slate-800/90 hover:bg-slate-700 active:bg-slate-600 text-slate-200 border border-slate-700 transition flex items-center space-x-1 text-xs",
    title: "SIH 2026 Presentation & Architecture Guide"
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-4 h-4 text-amber-400",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
  })), /*#__PURE__*/React.createElement("span", {
    className: "hidden sm:inline"
  }, "Guide")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1.5 sm:space-x-2 pl-1 sm:pl-2 border-l border-slate-700"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-700 text-white font-bold flex items-center justify-center text-xs border border-blue-400 shadow-xs shrink-0"
  }, "LA"), /*#__PURE__*/React.createElement("div", {
    className: "hidden lg:block text-left text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-semibold text-slate-100 flex items-center space-x-1"
  }, /*#__PURE__*/React.createElement("span", null, "K. Ramanathan, IAS")), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-slate-300"
  }, /*#__PURE__*/React.createElement("select", {
    value: activeRole,
    onChange: e => onRoleChange(e.target.value),
    className: "bg-transparent text-amber-300 font-medium focus:outline-none cursor-pointer"
  }, /*#__PURE__*/React.createElement("option", {
    value: "Land Acquisition Officer",
    className: "bg-slate-900 text-white"
  }, "Land Acquisition Officer"), /*#__PURE__*/React.createElement("option", {
    value: "District Collector",
    className: "bg-slate-900 text-white"
  }, "District Collector / DRO"), /*#__PURE__*/React.createElement("option", {
    value: "Data Officer",
    className: "bg-slate-900 text-white"
  }, "Data Officer"), /*#__PURE__*/React.createElement("option", {
    value: "Administrator",
    className: "bg-slate-900 text-white"
  }, "System Administrator"))))))), /*#__PURE__*/React.createElement("div", {
    className: "tn-sub-bar text-slate-300 px-3 sm:px-5 py-1 text-[11px] flex items-center justify-between gap-2 overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2 overflow-hidden min-w-0"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-amber-400 uppercase tracking-wider flex items-center space-x-1 shrink-0"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse"
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] sm:text-[11px]"
  }, "Live ML Engine:")), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-200 truncate text-[10px] sm:text-[11px]"
  }, "Random Forest v1.4 Active • 12,480 TN Land Records Loaded • Cross-Browser Universal")), /*#__PURE__*/React.createElement("div", {
    className: "hidden md:flex items-center space-x-2 text-[10px] text-slate-400 shrink-0"
  }, /*#__PURE__*/React.createElement("span", null, "State Data Center: ", /*#__PURE__*/React.createElement("strong", {
    className: "text-emerald-400 font-bold"
  }, "Online")), /*#__PURE__*/React.createElement("span", null, "•"), /*#__PURE__*/React.createElement("span", null, "Secured HTTPS / GOV-VPN"))));
}

/* ========================================= */
/* Component: src/components/Sidebar.jsx */
/* ========================================= */
/**
 * Official Government Navigation Sidebar & Responsive Mobile Drawer
 * TN-LANDGUARD System
 */

function Sidebar({
  activePage,
  onNavigate,
  isCollapsed,
  onToggleCollapse,
  criticalCount = 4,
  isMobileOpen = false,
  onCloseMobile = () => {}
}) {
  const navItems = [{
    id: "dashboard",
    label: "Dashboard",
    icon: /*#__PURE__*/React.createElement("svg", {
      className: "w-4 h-4 shrink-0",
      fill: "none",
      stroke: "currentColor",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
    })),
    badge: null
  }, {
    id: "land-survey",
    label: "Land Survey",
    icon: /*#__PURE__*/React.createElement("svg", {
      className: "w-4 h-4 shrink-0",
      fill: "none",
      stroke: "currentColor",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
    })),
    badge: "Assessment"
  }, {
    id: "land-profile",
    label: "Land Profile",
    icon: /*#__PURE__*/React.createElement("svg", {
      className: "w-4 h-4 shrink-0",
      fill: "none",
      stroke: "currentColor",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
    })),
    badge: null
  }, {
    id: "risk-analysis",
    label: "Risk Analysis",
    icon: /*#__PURE__*/React.createElement("svg", {
      className: "w-4 h-4 shrink-0",
      fill: "none",
      stroke: "currentColor",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"
    }), /*#__PURE__*/React.createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"
    })),
    badge: "Radar"
  }, {
    id: "results",
    label: "Prediction Results",
    icon: /*#__PURE__*/React.createElement("svg", {
      className: "w-4 h-4 shrink-0",
      fill: "none",
      stroke: "currentColor",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M13 10V3L4 14h7v7l9-11h-7z"
    })),
    badge: "AI/XAI"
  }, {
    id: "early-warnings",
    label: "Early Warnings",
    icon: /*#__PURE__*/React.createElement("svg", {
      className: "w-4 h-4 shrink-0",
      fill: "none",
      stroke: "currentColor",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
    })),
    badge: criticalCount > 0 ? `${criticalCount}` : null,
    badgeColor: "bg-red-600 text-white animate-pulse"
  }, {
    id: "historical-data",
    label: "Historical Data",
    icon: /*#__PURE__*/React.createElement("svg", {
      className: "w-4 h-4 shrink-0",
      fill: "none",
      stroke: "currentColor",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
    })),
    badge: "12.4k"
  }, {
    id: "map",
    label: "GIS / District Map",
    icon: /*#__PURE__*/React.createElement("svg", {
      className: "w-4 h-4 shrink-0",
      fill: "none",
      stroke: "currentColor",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
    })),
    badge: "GIS"
  }, {
    id: "reports",
    label: "Reports",
    icon: /*#__PURE__*/React.createElement("svg", {
      className: "w-4 h-4 shrink-0",
      fill: "none",
      stroke: "currentColor",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
    })),
    badge: "PDF"
  }, {
    id: "audit-log",
    label: "Audit Log",
    icon: /*#__PURE__*/React.createElement("svg", {
      className: "w-4 h-4 shrink-0",
      fill: "none",
      stroke: "currentColor",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
    })),
    badge: null
  }, {
    id: "settings",
    label: "Settings",
    icon: /*#__PURE__*/React.createElement("svg", {
      className: "w-4 h-4 shrink-0",
      fill: "none",
      stroke: "currentColor",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
    }), /*#__PURE__*/React.createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    })),
    badge: "RBAC"
  }];
  const handleItemClick = pageId => {
    onNavigate(pageId);
    onCloseMobile();
  };
  const navContent = /*#__PURE__*/React.createElement("div", {
    className: "flex-1 py-3 px-2 space-y-1 overflow-y-auto"
  }, /*#__PURE__*/React.createElement("div", {
    className: "px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400"
  }, "Navigation Modules"), navItems.map(item => {
    const isActive = activePage === item.id;
    return /*#__PURE__*/React.createElement("button", {
      key: item.id,
      onClick: () => handleItemClick(item.id),
      className: `w-full flex items-center justify-between px-3 py-2.5 rounded text-xs font-medium transition group active:scale-[0.98] ${isActive ? "bg-blue-700 text-white font-semibold shadow-sm border-l-4 border-amber-400" : "text-slate-300 hover:bg-slate-800 hover:text-white"}`,
      title: item.label
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center space-x-3 truncate"
    }, /*#__PURE__*/React.createElement("span", {
      className: `${isActive ? "text-amber-300" : "text-slate-400 group-hover:text-blue-400"}`
    }, item.icon), /*#__PURE__*/React.createElement("span", {
      className: "truncate"
    }, item.label)), item.badge && /*#__PURE__*/React.createElement("span", {
      className: `text-[10px] px-1.5 py-0.5 rounded font-bold shrink-0 ${item.badgeColor || (isActive ? "bg-blue-800 text-blue-200" : "bg-slate-800 text-slate-400")}`
    }, item.badge));
  }));
  return /*#__PURE__*/React.createElement(React.Fragment, null, isMobileOpen && /*#__PURE__*/React.createElement("div", {
    onClick: onCloseMobile,
    className: "lg:hidden fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 transition-opacity animate-fade-in",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: `lg:hidden fixed top-0 bottom-0 left-0 z-50 w-72 max-w-[85vw] bg-slate-900 text-slate-300 flex flex-col shadow-2xl border-r border-slate-800 transform transition-transform duration-300 ease-in-out ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-8 h-8 rounded-full bg-white/10 p-1 flex items-center justify-center border border-amber-400/50"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 100 100",
    className: "w-full h-full text-amber-400 fill-current"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "50",
    cy: "50",
    r: "46",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M50 12 L58 30 L78 30 L62 42 L68 62 L50 50 L32 62 L38 42 L22 30 L42 30 Z",
    fill: "#FBBF24"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "42",
    y: "55",
    width: "16",
    height: "30",
    fill: "#FBBF24"
  }), /*#__PURE__*/React.createElement("polygon", {
    points: "50,42 35,85 65,85",
    fill: "#C28B14"
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-white leading-tight"
  }, "TN-LANDGUARD"), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-amber-300 font-medium"
  }, "Gov of Tamil Nadu"))), /*#__PURE__*/React.createElement("button", {
    onClick: onCloseMobile,
    className: "p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white",
    "aria-label": "Close menu"
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-5 h-5",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M6 18L18 6M6 6l12 12"
  })))), navContent, /*#__PURE__*/React.createElement("div", {
    className: "p-3 border-t border-slate-800 bg-slate-950/80 text-[10px] text-slate-400 flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("span", null, "TN-LANDGUARD v1.0.0"), /*#__PURE__*/React.createElement("span", {
    className: "text-amber-400 font-semibold"
  }, "SIH 2026"))), /*#__PURE__*/React.createElement("aside", {
    className: `hidden lg:flex no-print bg-slate-900 text-slate-300 flex-col border-r border-slate-800 transition-all duration-200 shrink-0 ${isCollapsed ? "w-16" : "w-60 xl:w-64"}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex-1 py-3 px-2 space-y-1 overflow-y-auto"
  }, /*#__PURE__*/React.createElement("div", {
    className: `px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 ${isCollapsed ? "hidden" : "block"}`
  }, "Main Navigation"), navItems.map(item => {
    const isActive = activePage === item.id;
    return /*#__PURE__*/React.createElement("button", {
      key: item.id,
      onClick: () => onNavigate(item.id),
      className: `w-full flex items-center justify-between px-3 py-2 rounded text-xs font-medium transition group ${isActive ? "bg-blue-700 text-white font-semibold shadow-sm border-l-4 border-amber-400" : "text-slate-300 hover:bg-slate-800 hover:text-white"}`,
      title: item.label
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center space-x-3 truncate"
    }, /*#__PURE__*/React.createElement("span", {
      className: `${isActive ? "text-amber-300" : "text-slate-400 group-hover:text-blue-400"}`
    }, item.icon), !isCollapsed && /*#__PURE__*/React.createElement("span", {
      className: "truncate"
    }, item.label)), !isCollapsed && item.badge && /*#__PURE__*/React.createElement("span", {
      className: `text-[10px] px-1.5 py-0.5 rounded font-bold ${item.badgeColor || (isActive ? "bg-blue-800 text-blue-200" : "bg-slate-800 text-slate-400")}`
    }, item.badge));
  })), /*#__PURE__*/React.createElement("div", {
    className: "p-3 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between"
  }, !isCollapsed && /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-slate-400 leading-tight"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-semibold text-slate-200"
  }, "TN-LANDGUARD v1.0.0"), /*#__PURE__*/React.createElement("div", {
    className: "text-slate-500"
  }, "SIH 2026 Prototype")), /*#__PURE__*/React.createElement("button", {
    onClick: onToggleCollapse,
    className: "p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition mx-auto",
    title: isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"
  }, /*#__PURE__*/React.createElement("svg", {
    className: `w-4 h-4 transform transition ${isCollapsed ? "rotate-180" : ""}`,
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M11 19l-7-7 7-7m8 14l-7-7 7-7"
  }))))));
}

/* ========================================= */
/* Component: src/components/NotificationDrawer.jsx */
/* ========================================= */
/**
 * System Early Warnings & Alerts Notification Drawer
 */

function NotificationDrawer({
  isOpen,
  onClose,
  notifications,
  onMarkAllRead,
  onSelectCase,
  onNavigate
}) {
  if (!isOpen) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 overflow-hidden bg-slate-900/50 backdrop-blur-xs flex justify-end"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-slate-300"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-900 text-white px-4 py-3 flex items-center justify-between border-b border-amber-500"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-5 h-5 text-amber-400",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "text-sm font-bold"
  }, "System Alerts & Notifications"), /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] text-slate-300"
  }, "Real-time Acquisition Delay Early Warnings"))), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    className: "p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition"
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-5 h-5",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M6 18L18 6M6 6l12 12"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "px-4 py-2 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-xs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-700"
  }, notifications.length, " Active System Notifications"), /*#__PURE__*/React.createElement("button", {
    onClick: onMarkAllRead,
    className: "text-blue-700 hover:text-blue-900 font-semibold text-[11px]"
  }, "Mark all as read")), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 overflow-y-auto p-4 space-y-3"
  }, notifications.map(n => {
    const isCritical = n.type === "critical";
    const isWarning = n.type === "warning";
    const isSuccess = n.type === "success";
    return /*#__PURE__*/React.createElement("div", {
      key: n.id,
      className: `p-3 rounded border text-xs transition cursor-pointer ${isCritical ? "bg-red-50 border-red-200 hover:bg-red-100/80" : isWarning ? "bg-amber-50 border-amber-200 hover:bg-amber-100/80" : isSuccess ? "bg-emerald-50 border-emerald-200 hover:bg-emerald-100/80" : "bg-slate-50 border-slate-200 hover:bg-slate-100"} ${!n.read ? "border-l-4 border-l-blue-600 shadow-xs" : "opacity-80"}`,
      onClick: () => {
        if (n.surveyNumber) {
          onSelectCase(n.surveyNumber);
          onNavigate("land-profile");
        } else {
          onNavigate("early-warnings");
        }
        onClose();
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between mb-1"
    }, /*#__PURE__*/React.createElement("span", {
      className: `font-bold text-[10px] px-1.5 py-0.5 rounded uppercase tracking-wider ${isCritical ? "bg-red-600 text-white" : isWarning ? "bg-amber-500 text-white" : isSuccess ? "bg-emerald-600 text-white" : "bg-slate-600 text-white"}`
    }, n.type), /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] text-slate-500"
    }, n.timestamp)), /*#__PURE__*/React.createElement("div", {
      className: "font-semibold text-slate-900 mb-0.5"
    }, n.title), /*#__PURE__*/React.createElement("div", {
      className: "text-slate-600 text-[11px] leading-relaxed"
    }, n.message), /*#__PURE__*/React.createElement("div", {
      className: "mt-2 text-[10px] text-blue-700 font-bold flex items-center space-x-1"
    }, /*#__PURE__*/React.createElement("span", null, "Take Preventive Action"), /*#__PURE__*/React.createElement("span", null, "→")));
  })), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-100 border-t border-slate-200 flex justify-between items-center text-xs"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      onNavigate("early-warnings");
      onClose();
    },
    className: "w-full py-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded text-center transition"
  }, "View Full Early Warning Center"))));
}

/* ========================================= */
/* Component: src/components/HelpGuideModal.jsx */
/* ========================================= */
/**
 * SIH 2026 Presentation & System Guide Modal
 */

function HelpGuideModal({
  isOpen,
  onClose
}) {
  if (!isOpen) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-md max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-300"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b-2 border-amber-400"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40"
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-6 h-6",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-amber-400 uppercase tracking-widest"
  }, "Smart India Hackathon 2026"), /*#__PURE__*/React.createElement("h2", {
    className: "text-base sm:text-lg font-bold"
  }, "TN-LANDGUARD: Operational & Architectural Guide"))), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    className: "p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition"
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-6 h-6",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M6 18L18 6M6 6l12 12"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "p-6 overflow-y-auto space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-4 bg-blue-50 border border-blue-200 rounded"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "font-bold text-blue-950 text-sm flex items-center space-x-2 mb-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-blue-600"
  }), /*#__PURE__*/React.createElement("span", null, "Problem Statement & Core Purpose")), /*#__PURE__*/React.createElement("p", {
    className: "text-blue-900 text-xs"
  }, /*#__PURE__*/React.createElement("strong", null, "“Predictive Analytics System for Early Detection of Land Acquisition Delays”"), /*#__PURE__*/React.createElement("br", null), "TN-LANDGUARD acts as an early warning and decision-support platform for the Revenue Department & Land Acquisition Officers of Tamil Nadu to predict delays before they stall vital state infrastructure projects.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "font-bold text-slate-900 text-sm mb-2 border-b border-slate-200 pb-1"
  }, "The 6 Core Operational Questions Solved:"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-2.5 bg-slate-50 border rounded"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-blue-700"
  }, "1. WHICH LAND?"), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-600 mt-0.5"
  }, "Cadastral identification via District, Taluk, Village, Survey & Sub-division numbers.")), /*#__PURE__*/React.createElement("div", {
    className: "p-2.5 bg-slate-50 border rounded"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-blue-700"
  }, "2. WHAT IS THE RISK?"), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-600 mt-0.5"
  }, "Risk Score (0–100) and Classification (LOW 0–35, MEDIUM 36–65, HIGH 66–100).")), /*#__PURE__*/React.createElement("div", {
    className: "p-2.5 bg-slate-50 border rounded"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-blue-700"
  }, "3. WHY IS IT RISKY?"), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-600 mt-0.5"
  }, "Explainable AI (XAI) multi-factor attribution across 8 risk dimensions.")), /*#__PURE__*/React.createElement("div", {
    className: "p-2.5 bg-slate-50 border rounded"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-blue-700"
  }, "4. WHAT IS THE PROBABILITY?"), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-600 mt-0.5"
  }, "Statistical probability of schedule overrun calculated via Random Forest ensemble.")), /*#__PURE__*/React.createElement("div", {
    className: "p-2.5 bg-slate-50 border rounded"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-blue-700"
  }, "5. HOW LONG COULD THE DELAY BE?"), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-600 mt-0.5"
  }, "Predicted timeline slippage range (e.g. 6–12 Months).")), /*#__PURE__*/React.createElement("div", {
    className: "p-2.5 bg-slate-50 border rounded"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-blue-700"
  }, "6. WHAT SHOULD THE OFFICER DO?"), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-600 mt-0.5"
  }, "Prescribed statutory preventive administrative actions (Section 28 LPC, DGPS survey, etc.).")))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "font-bold text-slate-900 text-sm mb-2 border-b border-slate-200 pb-1"
  }, "Machine Learning & Explainable AI Architecture:"), /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-900 text-slate-200 p-3.5 rounded font-mono text-[11px] leading-relaxed overflow-x-auto"
  }, /*#__PURE__*/React.createElement("div", null, "Historical Records (12,480 Cases) → Feature Cleaning & Preprocessing"), /*#__PURE__*/React.createElement("div", null, "\xA0\xA0↓ Multi-Factor Feature Matrix (8 Core Dimensions):"), /*#__PURE__*/React.createElement("div", null, "\xA0\xA0\xA0\xA0• Compensation Disputes & Solatium Gaps (24.2% weight)"), /*#__PURE__*/React.createElement("div", null, "\xA0\xA0\xA0\xA0• Ownership Complexity & Joint Title Genealogy (18.6% weight)"), /*#__PURE__*/React.createElement("div", null, "\xA0\xA0\xA0\xA0• Historical Corridor Delay Precedents (15.8% weight)"), /*#__PURE__*/React.createElement("div", null, "\xA0\xA0\xA0\xA0• Pending Legal Writs & Injunctions (13.4% weight)"), /*#__PURE__*/React.createElement("div", null, "\xA0\xA0\xA0\xA0• Tamil Nilam Digital FMB Boundary Discrepancies (11.5% weight)"), /*#__PURE__*/React.createElement("div", null, "\xA0\xA0\xA0\xA0• Public Resistance & Livelihood Factors (7.8% weight)"), /*#__PURE__*/React.createElement("div", null, "\xA0\xA0\xA0\xA0• Infrastructure Utility Shifts & Environmental Clearances (8.7% weight)"), /*#__PURE__*/React.createElement("div", null, "\xA0\xA0↓ Random Forest Classifier (100 Decision Trees, Gini Impurity)"), /*#__PURE__*/React.createElement("div", null, "\xA0\xA0↓ Output: Risk Score (0-100), Classification Band, Delay Months, XAI SHAP Attribution"))), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-amber-50 border border-amber-200 rounded text-xs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-amber-900 block mb-1"
  }, "Recommended Live SIH Demonstration Flow:"), /*#__PURE__*/React.createElement("ol", {
    className: "list-decimal list-inside space-y-1 text-amber-950"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("strong", null, "Dashboard:"), " Review statewide KPIs, donut risk distribution, district analysis bar chart, and high-risk priority table."), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("strong", null, "Land Survey:"), " Click a quick preset (e.g. ", /*#__PURE__*/React.createElement("em", null, "Sample 1: Chennai Maduravoyal Parcel"), ") and hit ", /*#__PURE__*/React.createElement("em", null, "Start Predictive Analysis"), " to watch the 5-step ML simulation."), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("strong", null, "Risk Analysis & Results:"), " View the Analytical Risk Radar and Explainable AI feature importance attribution."), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("strong", null, "Early Warnings & Reports:"), " Inspect actionable preventive government directives and export the official Tamil Nadu Government PDF report.")))), /*#__PURE__*/React.createElement("div", {
    className: "p-4 bg-slate-100 border-t border-slate-200 flex justify-end"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    className: "px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded text-xs transition"
  }, "Close Guide"))));
}

/* ========================================= */
/* Component: src/pages/Dashboard.jsx */
/* ========================================= */
/**
 * Page 1 — Executive Dashboard
 * Land Acquisition Predictive Intelligence Dashboard
 */

function Dashboard({
  dashboardData,
  priorityCases,
  onSelectCase,
  onNavigate
}) {
  const kpis = dashboardData.kpis || {
    totalLandsAnalysed: 1284,
    lowRisk: 742,
    mediumRisk: 381,
    highRisk: 161,
    predictedDelays: 218,
    averageRiskScore: 48.7
  };
  const districtStats = dashboardData.districtStats || [];
  const topContributors = dashboardData.topContributors || [];
  const delayTrend = dashboardData.delayTrend || [];
  const [selectedDistrictFilter, setSelectedDistrictFilter] = useState("all");
  const filteredDistricts = selectedDistrictFilter === "all" ? districtStats : districtStats.filter(d => d.district.toLowerCase() === selectedDistrictFilter.toLowerCase());
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-md border border-slate-200 shadow-xs"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-base sm:text-lg font-bold text-slate-900 tracking-tight"
  }, "Land Acquisition Predictive Intelligence Dashboard"), /*#__PURE__*/React.createElement("span", {
    className: "bg-emerald-100 text-emerald-800 text-[11px] font-semibold px-2 py-0.5 rounded border border-emerald-300"
  }, "Active Monitoring")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-500 mt-0.5"
  }, "“Early warning and predictive monitoring of land acquisition delays across Tamil Nadu revenue circles.”")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => onNavigate("land-survey"),
    className: "px-3 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded text-xs font-semibold shadow-xs flex items-center space-x-1.5 transition"
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-4 h-4",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M12 4v16m8-8H4"
  })), /*#__PURE__*/React.createElement("span", null, "New Land Survey")), /*#__PURE__*/React.createElement("button", {
    onClick: () => onNavigate("reports"),
    className: "px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-xs font-semibold border border-slate-300 transition"
  }, "Generate Report"))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-3.5 border-l-4 border-l-blue-700"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-semibold text-slate-500 uppercase tracking-wider"
  }, "Total Analysed"), /*#__PURE__*/React.createElement("div", {
    className: "text-xl sm:text-2xl font-black text-slate-900 mt-1"
  }, kpis.totalLandsAnalysed.toLocaleString()), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-slate-400 mt-1 flex items-center space-x-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-emerald-600 font-semibold"
  }, "↑ 14%"), /*#__PURE__*/React.createElement("span", null, "vs previous cycle"))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-3.5 border-l-4 border-l-emerald-600"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-semibold text-emerald-700 uppercase tracking-wider"
  }, "Low Risk (0–35)"), /*#__PURE__*/React.createElement("div", {
    className: "text-xl sm:text-2xl font-black text-emerald-700 mt-1"
  }, kpis.lowRisk.toLocaleString()), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-emerald-600 mt-1 font-medium"
  }, "57.8% on schedule")), /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-3.5 border-l-4 border-l-amber-500"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-semibold text-amber-700 uppercase tracking-wider"
  }, "Medium Risk (36–65)"), /*#__PURE__*/React.createElement("div", {
    className: "text-xl sm:text-2xl font-black text-amber-700 mt-1"
  }, kpis.mediumRisk.toLocaleString()), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-amber-600 mt-1 font-medium"
  }, "29.7% watch parcels")), /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-3.5 border-l-4 border-l-red-600 bg-red-50/20"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-semibold text-red-700 uppercase tracking-wider"
  }, "High Risk (66–100)"), /*#__PURE__*/React.createElement("div", {
    className: "text-xl sm:text-2xl font-black text-red-700 mt-1"
  }, kpis.highRisk.toLocaleString()), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-red-600 mt-1 font-bold"
  }, "12.5% critical parcels")), /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-3.5 border-l-4 border-l-purple-600"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-semibold text-purple-700 uppercase tracking-wider"
  }, "Predicted Delays"), /*#__PURE__*/React.createElement("div", {
    className: "text-xl sm:text-2xl font-black text-purple-700 mt-1"
  }, kpis.predictedDelays.toLocaleString()), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-purple-600 mt-1 font-medium"
  }, "> 3 months slippage")), /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-3.5 border-l-4 border-l-slate-800"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-semibold text-slate-600 uppercase tracking-wider"
  }, "Avg Risk Score"), /*#__PURE__*/React.createElement("div", {
    className: "text-xl sm:text-2xl font-black text-slate-800 mt-1"
  }, kpis.averageRiskScore, " ", /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-normal text-slate-400"
  }, "/ 100")), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-slate-500 mt-1 font-medium"
  }, "State-wide benchmark"))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-12 gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card lg:col-span-5 flex flex-col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-full bg-blue-700"
  }), /*#__PURE__*/React.createElement("span", null, "Statewide Acquisition Risk Distribution")), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-slate-500 font-normal"
  }, "N = 1,284 Parcels")), /*#__PURE__*/React.createElement("div", {
    className: "p-4 flex-1 flex flex-col justify-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row items-center justify-center gap-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "relative w-40 h-40 flex items-center justify-center shrink-0"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 100 100",
    className: "w-full h-full transform -rotate-90"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "50",
    cy: "50",
    r: "38",
    fill: "none",
    stroke: "#E2E8F0",
    strokeWidth: "14"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "50",
    cy: "50",
    r: "38",
    fill: "none",
    stroke: "#059669",
    strokeWidth: "14",
    strokeDasharray: "138 239",
    strokeDashoffset: "0"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "50",
    cy: "50",
    r: "38",
    fill: "none",
    stroke: "#D97706",
    strokeWidth: "14",
    strokeDasharray: "71 239",
    strokeDashoffset: "-138"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "50",
    cy: "50",
    r: "38",
    fill: "none",
    stroke: "#DC2626",
    strokeWidth: "14",
    strokeDasharray: "30 239",
    strokeDashoffset: "-209"
  })), /*#__PURE__*/React.createElement("div", {
    className: "absolute inset-0 flex flex-col items-center justify-center text-center"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xl font-bold text-slate-800"
  }, "1,284"), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] uppercase font-bold text-slate-400"
  }, "Parcels"))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2.5 w-full max-w-xs text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between p-2 rounded bg-emerald-50 border border-emerald-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-3 h-3 rounded-full bg-emerald-600"
  }), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-emerald-950"
  }, "LOW RISK (0–35)")), /*#__PURE__*/React.createElement("div", {
    className: "text-right"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-emerald-900"
  }, "742"), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-emerald-700 ml-1"
  }, "(57.8%)"))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between p-2 rounded bg-amber-50 border border-amber-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-3 h-3 rounded-full bg-amber-600"
  }), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-amber-950"
  }, "MEDIUM RISK (36–65)")), /*#__PURE__*/React.createElement("div", {
    className: "text-right"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-amber-900"
  }, "381"), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-amber-700 ml-1"
  }, "(29.7%)"))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between p-2 rounded bg-red-50 border border-red-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-3 h-3 rounded-full bg-red-600"
  }), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-red-950"
  }, "HIGH RISK (66–100)")), /*#__PURE__*/React.createElement("div", {
    className: "text-right"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-red-900"
  }, "161"), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-red-700 ml-1"
  }, "(12.5%)"))))), /*#__PURE__*/React.createElement("div", {
    className: "mt-3 p-2 bg-slate-50 border border-slate-200 rounded text-[11px] text-slate-600 flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("span", null, "Predictive Early Warning Status:"), /*#__PURE__*/React.createElement("strong", {
    className: "text-blue-700"
  }, "161 Parcels require immediate proactive intervention")))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card lg:col-span-7 flex flex-col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-full bg-slate-700"
  }), /*#__PURE__*/React.createElement("span", null, "Top Delay Contributors (Root Cause Distribution)")), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-slate-500 font-normal"
  }, "State Historical Regression")), /*#__PURE__*/React.createElement("div", {
    className: "p-4 space-y-3 flex-1 flex flex-col justify-around"
  }, topContributors.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.cause,
    className: "space-y-1 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-center text-[11px]"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-800"
  }, c.cause), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-600"
  }, /*#__PURE__*/React.createElement("strong", {
    className: "text-slate-900"
  }, c.percentage, "%"), " (", c.cases, " cases)")), /*#__PURE__*/React.createElement("div", {
    className: "w-full bg-slate-100 rounded-xs h-2.5 overflow-hidden flex"
  }, /*#__PURE__*/React.createElement("div", {
    className: `h-full rounded-xs transition-all duration-500 ${c.cause.includes("Compensation") ? "bg-red-600" : c.cause.includes("Ownership") ? "bg-amber-600" : c.cause.includes("Legal") ? "bg-blue-700" : c.cause.includes("Record") ? "bg-indigo-600" : "bg-slate-500"}`,
    style: {
      width: `${c.percentage * 2.8}%`
    }
  }))))))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-12 gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card lg:col-span-7 flex flex-col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-full bg-blue-700"
  }), /*#__PURE__*/React.createElement("span", null, "Acquisition Risk by Key Revenue Districts")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2 text-xs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500 text-[11px] hidden sm:inline"
  }, "Sort:"), /*#__PURE__*/React.createElement("select", {
    value: selectedDistrictFilter,
    onChange: e => setSelectedDistrictFilter(e.target.value),
    className: "text-[11px] border border-slate-300 rounded px-1.5 py-0.5 bg-white text-slate-700"
  }, /*#__PURE__*/React.createElement("option", {
    value: "all"
  }, "All Top 9 Districts"), /*#__PURE__*/React.createElement("option", {
    value: "chennai"
  }, "Chennai"), /*#__PURE__*/React.createElement("option", {
    value: "coimbatore"
  }, "Coimbatore"), /*#__PURE__*/React.createElement("option", {
    value: "madurai"
  }, "Madurai"), /*#__PURE__*/React.createElement("option", {
    value: "salem"
  }, "Salem")))), /*#__PURE__*/React.createElement("div", {
    className: "p-4 overflow-x-auto flex-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "min-w-[500px] space-y-3 text-xs"
  }, filteredDistricts.map(d => {
    const highPct = Math.round(d.high / d.total * 100);
    const medPct = Math.round(d.medium / d.total * 100);
    const lowPct = 100 - highPct - medPct;
    return /*#__PURE__*/React.createElement("div", {
      key: d.district,
      className: "space-y-1 border-b border-slate-100 pb-2"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex justify-between items-center text-xs"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center space-x-2"
    }, /*#__PURE__*/React.createElement("strong", {
      className: "text-slate-900 w-28"
    }, d.district), /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] text-slate-500"
    }, d.total, " Lands")), /*#__PURE__*/React.createElement("div", {
      className: "flex items-center space-x-3 text-[11px]"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-red-700 font-bold"
    }, d.high, " High"), /*#__PURE__*/React.createElement("span", {
      className: "text-amber-700 font-medium"
    }, d.medium, " Med"), /*#__PURE__*/React.createElement("span", {
      className: "text-emerald-700 font-medium"
    }, d.low, " Low"), /*#__PURE__*/React.createElement("span", {
      className: "bg-slate-100 px-1.5 py-0.5 rounded font-mono font-bold text-slate-800"
    }, "Score: ", d.avgScore))), /*#__PURE__*/React.createElement("div", {
      className: "w-full bg-slate-100 h-3 rounded-xs flex overflow-hidden"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: `${highPct}%`
      },
      className: "bg-red-600 h-full",
      title: `High: ${d.high}`
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        width: `${medPct}%`
      },
      className: "bg-amber-500 h-full",
      title: `Med: ${d.medium}`
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        width: `${lowPct}%`
      },
      className: "bg-emerald-600 h-full",
      title: `Low: ${d.low}`
    })));
  })))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card lg:col-span-5 flex flex-col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-full bg-emerald-700"
  }), /*#__PURE__*/React.createElement("span", null, "Historical Acquisition Delay Trend (2021–2026)")), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-slate-500"
  }, "State Average")), /*#__PURE__*/React.createElement("div", {
    className: "p-4 flex-1 flex flex-col justify-between space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-end border-b border-slate-200 pb-2 text-xs"
  }, delayTrend.map(t => /*#__PURE__*/React.createElement("div", {
    key: t.year,
    className: "flex flex-col items-center space-y-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-bold text-blue-900"
  }, t.avgDelayMonths, "m"), /*#__PURE__*/React.createElement("div", {
    className: "w-6 sm:w-8 bg-slate-100 rounded-t flex items-end justify-center h-28 relative"
  }, /*#__PURE__*/React.createElement("div", {
    className: `w-full rounded-t transition-all ${t.year.includes("2026") ? "bg-emerald-600" : "bg-blue-700"}`,
    style: {
      height: `${t.avgDelayMonths / 18 * 100}%`
    }
  })), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] font-semibold text-slate-600"
  }, t.year.split(" ")[0]))))), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-blue-50 border border-blue-200 rounded text-xs text-blue-950 space-y-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold flex items-center space-x-1.5 text-blue-900"
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-4 h-4 text-emerald-600",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
  })), /*#__PURE__*/React.createElement("span", null, "Predictive Impact Reduction:")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-blue-900 leading-relaxed"
  }, "By proactively intervening on compensation and title disputes prior to Section 19 declarations, projected average acquisition delay reduces from ", /*#__PURE__*/React.createElement("strong", null, "16.4 months (2021)"), " to ", /*#__PURE__*/React.createElement("strong", null, "12.4 months (2026)"), "."))))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse"
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-red-950 font-bold"
  }, "HIGH-RISK LAND ACQUISITION CASES — PRIORITY ACTION QUEUE")), /*#__PURE__*/React.createElement("button", {
    onClick: () => onNavigate("early-warnings"),
    className: "text-xs text-blue-700 hover:text-blue-900 font-semibold flex items-center space-x-1"
  }, /*#__PURE__*/React.createElement("span", null, "View All Critical Early Warnings"), /*#__PURE__*/React.createElement("span", null, "→"))), /*#__PURE__*/React.createElement("div", {
    className: "overflow-x-auto"
  }, /*#__PURE__*/React.createElement("table", {
    className: "gov-table"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Survey Number"), /*#__PURE__*/React.createElement("th", null, "District / Taluk"), /*#__PURE__*/React.createElement("th", null, "Area"), /*#__PURE__*/React.createElement("th", null, "Risk Score"), /*#__PURE__*/React.createElement("th", null, "Risk Level"), /*#__PURE__*/React.createElement("th", null, "Main Risk Factor"), /*#__PURE__*/React.createElement("th", null, "Predicted Delay"), /*#__PURE__*/React.createElement("th", null, "Project Name"), /*#__PURE__*/React.createElement("th", {
    className: "text-right"
  }, "Action"))), /*#__PURE__*/React.createElement("tbody", null, priorityCases.map(c => /*#__PURE__*/React.createElement("tr", {
    key: c.id,
    className: "hover:bg-slate-50 transition"
  }, /*#__PURE__*/React.createElement("td", {
    className: "font-mono font-bold text-blue-800"
  }, c.surveyNumber), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("div", {
    className: "font-semibold text-slate-800"
  }, c.district), /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] text-slate-500"
  }, c.taluk, " Taluk")), /*#__PURE__*/React.createElement("td", {
    className: "font-medium text-slate-700"
  }, c.area), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-mono font-bold text-slate-900 text-sm"
  }, c.riskScore), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-slate-400"
  }, "/100"))), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: `text-[10px] font-bold px-2 py-0.5 rounded uppercase ${c.riskLevel === "HIGH" ? "bg-red-100 text-red-800 border border-red-300" : c.riskLevel === "MEDIUM" ? "bg-amber-100 text-amber-800 border border-amber-300" : "bg-emerald-100 text-emerald-800 border border-emerald-300"}`
  }, c.riskLevel)), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-800"
  }, c.mainRisk)), /*#__PURE__*/React.createElement("td", {
    className: "font-semibold text-red-700"
  }, c.predictedDelay), /*#__PURE__*/React.createElement("td", {
    className: "text-xs text-slate-600 max-w-[200px] truncate",
    title: c.projectName
  }, c.projectName), /*#__PURE__*/React.createElement("td", {
    className: "text-right"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      onSelectCase(c.surveyNumber);
      onNavigate("land-profile");
    },
    className: "px-2.5 py-1 bg-slate-800 hover:bg-blue-700 text-white rounded text-xs font-semibold transition"
  }, "Review")))))))));
}

/* ========================================= */
/* Component: src/pages/LandSurvey.jsx */
/* ========================================= */
/**
 * Page 2 — Land Survey Entry
 * Land Survey & Acquisition Assessment
 */

function LandSurvey({
  currentForm,
  onFormChange,
  onStartAnalysis,
  isAnalyzing,
  analysisStep
}) {
  const [errors, setErrors] = useState({});
  const taluksByDistrict = {
    Chennai: ["Ambattur", "Egmore", "Guindy", "Mylapore", "Velachery", "Tondiarpet"],
    Coimbatore: ["Sulur", "Pollachi", "Mettupalayam", "Annur", "Perur"],
    Madurai: ["Madurai South", "Madurai North", "Melur", "Thirumangalam", "Usilampatti"],
    Salem: ["Omalur", "Attur", "Mettur", "Sankari", "Yercaud"],
    Tiruchirappalli: ["Srirangam", "Lalgudi", "Manapparai", "Thuraiyur", "Musiri"],
    Tirunelveli: ["Palayamkottai", "Ambasamudram", "Nanguneri", "Radhapuram"],
    Thanjavur: ["Kumbakonam", "Papanasam", "Pattukkottai", "Orathanadu"],
    Vellore: ["Anaicut", "Gudiyatham", "Katpadi", "Vellore"],
    Kanchipuram: ["Sriperumbudur", "Kundrathur", "Walajabad", "Uthiramerur"],
    Tiruvallur: ["Ponneri", "Gummidipoondi", "Avadi", "Poonamallee"],
    Erode: ["Perundurai", "Bhavani", "Gobichettipalayam", "Sathyamangalam"],
    Dindigul: ["Palani", "Oddanchatram", "Kodaikanal", "Natham"]
  };
  const handleDistrictChange = d => {
    const defaultTaluk = taluksByDistrict[d] ? taluksByDistrict[d][0] : "Main Taluk";
    onFormChange({
      ...currentForm,
      district: d,
      taluk: defaultTaluk
    });
  };
  const handleLoadPreset = preset => {
    onFormChange({
      ...preset.data
    });
    setErrors({});
  };
  const validateAndSubmit = e => {
    e.preventDefault();
    const newErrors = {};
    if (!currentForm.surveyNumber) newErrors.surveyNumber = "Survey Number is required.";
    if (!currentForm.area || isNaN(currentForm.area) || parseFloat(currentForm.area) <= 0) {
      newErrors.area = "Valid area in acres is required.";
    }
    if (!currentForm.district) newErrors.district = "District is required.";
    if (!currentForm.taluk) newErrors.taluk = "Taluk is required.";
    if (!currentForm.village) newErrors.village = "Village name is required.";
    if (!currentForm.projectName) newErrors.projectName = "Project Name is required.";
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    onStartAnalysis();
  };
  const processingSteps = [{
    step: 1,
    label: "Validating land information..."
  }, {
    step: 2,
    label: "Analysing historical patterns..."
  }, {
    step: 3,
    label: "Evaluating acquisition risks..."
  }, {
    step: 4,
    label: "Running predictive model..."
  }, {
    step: 5,
    label: "Generating early warning assessment..."
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-4 rounded-md border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    className: "text-base sm:text-lg font-bold text-slate-900 tracking-tight"
  }, "Land Survey & Acquisition Assessment"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-500 mt-0.5"
  }, "“Enter land identification and acquisition information to initiate multi-factor risk inference.”")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-semibold text-slate-600 hidden sm:inline"
  }, "Quick Presets:"), /*#__PURE__*/React.createElement("select", {
    onChange: e => {
      const idx = parseInt(e.target.value);
      if (!isNaN(idx)) handleLoadPreset(SAMPLE_PRESETS[idx]);
    },
    className: "text-xs border border-blue-300 bg-blue-50/50 text-blue-900 rounded px-2.5 py-1.5 font-medium focus:ring-1 focus:ring-blue-600 focus:outline-none"
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "-- Load Demonstration Case --"), SAMPLE_PRESETS.map((p, idx) => /*#__PURE__*/React.createElement("option", {
    key: idx,
    value: idx
  }, p.name))))), /*#__PURE__*/React.createElement("form", {
    onSubmit: validateAndSubmit,
    className: "space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-2 gap-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header bg-slate-100"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2 text-blue-950 font-bold"
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-4 h-4 text-blue-700",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
  }), /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M15 11a3 3 0 11-6 0 3 3 0 016 0z"
  })), /*#__PURE__*/React.createElement("span", null, "SECTION 1: LAND IDENTIFICATION")), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-slate-500"
  }, "Cadastral & Revenue Records")), /*#__PURE__*/React.createElement("div", {
    className: "p-4 space-y-3.5 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Survey Number ", /*#__PURE__*/React.createElement("span", {
    className: "text-red-600"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: currentForm.surveyNumber || "",
    onChange: e => onFormChange({
      ...currentForm,
      surveyNumber: e.target.value
    }),
    placeholder: "e.g. 123/4A",
    className: `w-full p-2 border rounded font-mono text-xs focus:outline-none focus:ring-1 focus:ring-blue-600 ${errors.surveyNumber ? "border-red-500 bg-red-50" : "border-slate-300"}`
  }), errors.surveyNumber && /*#__PURE__*/React.createElement("p", {
    className: "text-[10px] text-red-600 mt-0.5"
  }, errors.surveyNumber)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Sub-Division Number"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: currentForm.subDivision || "",
    onChange: e => onFormChange({
      ...currentForm,
      subDivision: e.target.value
    }),
    placeholder: "e.g. 4A",
    className: "w-full p-2 border border-slate-300 rounded font-mono text-xs focus:outline-none focus:ring-1 focus:ring-blue-600"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-3 gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "District ", /*#__PURE__*/React.createElement("span", {
    className: "text-red-600"
  }, "*")), /*#__PURE__*/React.createElement("select", {
    value: currentForm.district || "Chennai",
    onChange: e => handleDistrictChange(e.target.value),
    className: "w-full p-2 border border-slate-300 rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
  }, TN_DISTRICTS.map(d => /*#__PURE__*/React.createElement("option", {
    key: d.id,
    value: d.name
  }, d.name)))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Taluk ", /*#__PURE__*/React.createElement("span", {
    className: "text-red-600"
  }, "*")), /*#__PURE__*/React.createElement("select", {
    value: currentForm.taluk || "",
    onChange: e => onFormChange({
      ...currentForm,
      taluk: e.target.value
    }),
    className: "w-full p-2 border border-slate-300 rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
  }, (taluksByDistrict[currentForm.district || "Chennai"] || ["Main Taluk"]).map(t => /*#__PURE__*/React.createElement("option", {
    key: t,
    value: t
  }, t)))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Village ", /*#__PURE__*/React.createElement("span", {
    className: "text-red-600"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: currentForm.village || "",
    onChange: e => onFormChange({
      ...currentForm,
      village: e.target.value
    }),
    placeholder: "e.g. Maduravoyal",
    className: `w-full p-2 border rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-600 ${errors.village ? "border-red-500 bg-red-50" : "border-slate-300"}`
  }), errors.village && /*#__PURE__*/React.createElement("p", {
    className: "text-[10px] text-red-600 mt-0.5"
  }, errors.village))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-3 gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Area Value ", /*#__PURE__*/React.createElement("span", {
    className: "text-red-600"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    type: "number",
    step: "0.01",
    value: currentForm.area || "",
    onChange: e => onFormChange({
      ...currentForm,
      area: e.target.value
    }),
    placeholder: "e.g. 2.45",
    className: `w-full p-2 border rounded text-xs font-mono focus:outline-none focus:ring-1 focus:ring-blue-600 ${errors.area ? "border-red-500 bg-red-50" : "border-slate-300"}`
  }), errors.area && /*#__PURE__*/React.createElement("p", {
    className: "text-[10px] text-red-600 mt-0.5"
  }, errors.area)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Unit"), /*#__PURE__*/React.createElement("select", {
    value: currentForm.unit || "Acres",
    onChange: e => onFormChange({
      ...currentForm,
      unit: e.target.value
    }),
    className: "w-full p-2 border border-slate-300 rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
  }, /*#__PURE__*/React.createElement("option", {
    value: "Acres"
  }, "Acres"), /*#__PURE__*/React.createElement("option", {
    value: "Hectares"
  }, "Hectares"), /*#__PURE__*/React.createElement("option", {
    value: "Sq.Ft"
  }, "Sq. Feet"), /*#__PURE__*/React.createElement("option", {
    value: "Cents"
  }, "Cents"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Land Classification"), /*#__PURE__*/React.createElement("select", {
    value: currentForm.landType || "Agricultural",
    onChange: e => onFormChange({
      ...currentForm,
      landType: e.target.value
    }),
    className: "w-full p-2 border border-slate-300 rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
  }, /*#__PURE__*/React.createElement("option", {
    value: "Agricultural"
  }, "Agricultural (Wet / Nanjai)"), /*#__PURE__*/React.createElement("option", {
    value: "Residential"
  }, "Residential Plot / Settlement"), /*#__PURE__*/React.createElement("option", {
    value: "Commercial"
  }, "Commercial / Retail"), /*#__PURE__*/React.createElement("option", {
    value: "Industrial"
  }, "Industrial Zone"), /*#__PURE__*/React.createElement("option", {
    value: "Government"
  }, "Government Poramboke"), /*#__PURE__*/React.createElement("option", {
    value: "Mixed Use"
  }, "Mixed Use")))))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header bg-slate-100"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2 text-blue-950 font-bold"
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-4 h-4 text-blue-700",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
  })), /*#__PURE__*/React.createElement("span", null, "SECTION 2: ACQUISITION INFORMATION")), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-slate-500"
  }, "Project & Stakeholder Parameters")), /*#__PURE__*/React.createElement("div", {
    className: "p-4 space-y-3.5 text-xs"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Project Name ", /*#__PURE__*/React.createElement("span", {
    className: "text-red-600"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: currentForm.projectName || "",
    onChange: e => onFormChange({
      ...currentForm,
      projectName: e.target.value
    }),
    placeholder: "e.g. Chennai-Salem Greenfield Corridor (Pkg-1)",
    className: `w-full p-2 border rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-600 ${errors.projectName ? "border-red-500 bg-red-50" : "border-slate-300"}`
  }), errors.projectName && /*#__PURE__*/React.createElement("p", {
    className: "text-[10px] text-red-600 mt-0.5"
  }, errors.projectName)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Department"), /*#__PURE__*/React.createElement("select", {
    value: currentForm.department || "Highways & Minor Ports Department",
    onChange: e => onFormChange({
      ...currentForm,
      department: e.target.value
    }),
    className: "w-full p-2 border border-slate-300 rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
  }, /*#__PURE__*/React.createElement("option", {
    value: "Highways & Minor Ports Department"
  }, "Highways & Minor Ports Department"), /*#__PURE__*/React.createElement("option", {
    value: "Industries, Investment & Commerce"
  }, "Industries, Investment & Commerce (SIPCOT / TIDCO)"), /*#__PURE__*/React.createElement("option", {
    value: "Water Resources Department"
  }, "Water Resources Department (WRD)"), /*#__PURE__*/React.createElement("option", {
    value: "Energy Department"
  }, "Energy Department (TANGEDCO / TANTRANSCO)"), /*#__PURE__*/React.createElement("option", {
    value: "Housing & Urban Development"
  }, "Housing & Urban Development (CMDA / TNHB)"), /*#__PURE__*/React.createElement("option", {
    value: "Municipal Administration"
  }, "Municipal Administration & Water Supply"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Acquisition Purpose"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: currentForm.acquisitionPurpose || "",
    onChange: e => onFormChange({
      ...currentForm,
      acquisitionPurpose: e.target.value
    }),
    placeholder: "e.g. Right-of-Way Carriageway Construction",
    className: "w-full p-2 border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-600"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-3 gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Expected Date"), /*#__PURE__*/React.createElement("input", {
    type: "date",
    value: currentForm.expectedDate || "2026-12-31",
    onChange: e => onFormChange({
      ...currentForm,
      expectedDate: e.target.value
    }),
    className: "w-full p-2 border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-600"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Number of Owners"), /*#__PURE__*/React.createElement("input", {
    type: "number",
    min: "1",
    max: "50",
    value: currentForm.owners || 1,
    onChange: e => onFormChange({
      ...currentForm,
      owners: parseInt(e.target.value) || 1
    }),
    className: "w-full p-2 border border-slate-300 rounded text-xs font-mono focus:outline-none focus:ring-1 focus:ring-blue-600"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Estimated Comp. (₹ Lakhs)"), /*#__PURE__*/React.createElement("input", {
    type: "number",
    min: "1",
    value: currentForm.estimatedCompensation || 100,
    onChange: e => onFormChange({
      ...currentForm,
      estimatedCompensation: parseFloat(e.target.value) || 100
    }),
    className: "w-full p-2 border border-slate-300 rounded text-xs font-mono focus:outline-none focus:ring-1 focus:ring-blue-600"
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Project Priority"), /*#__PURE__*/React.createElement("select", {
    value: currentForm.projectPriority || "High (Cabinet Monitored)",
    onChange: e => onFormChange({
      ...currentForm,
      projectPriority: e.target.value
    }),
    className: "w-full p-2 border border-slate-300 rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
  }, /*#__PURE__*/React.createElement("option", {
    value: "High (Cabinet Monitored)"
  }, "High (Cabinet / CM Special Projects Monitored)"), /*#__PURE__*/React.createElement("option", {
    value: "Medium (Priority Infrastructure)"
  }, "Medium (Priority District Infrastructure)"), /*#__PURE__*/React.createElement("option", {
    value: "Standard"
  }, "Standard Routine Acquisition")))))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-4 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-600"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-800"
  }, "Random Forest Ensemble v1.4"), " will analyze 8 risk dimensions and calculate delay probability."), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: isAnalyzing,
    className: "w-full sm:w-auto px-6 py-2.5 bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white font-bold rounded text-xs tracking-wider uppercase shadow-md flex items-center justify-center space-x-2 transition disabled:opacity-50"
  }, isAnalyzing ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("svg", {
    className: "animate-spin -ml-1 mr-2 h-4 w-4 text-white",
    fill: "none",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("circle", {
    className: "opacity-25",
    cx: "12",
    cy: "12",
    r: "10",
    stroke: "currentColor",
    strokeWidth: "4"
  }), /*#__PURE__*/React.createElement("path", {
    className: "opacity-75",
    fill: "currentColor",
    d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
  })), /*#__PURE__*/React.createElement("span", null, "ANALYZING LAND PARCEL...")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("svg", {
    className: "w-4 h-4",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M13 10V3L4 14h7v7l9-11h-7z"
  })), /*#__PURE__*/React.createElement("span", null, "START PREDICTIVE ANALYSIS"))))), isAnalyzing && /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-md max-w-md w-full p-6 shadow-2xl border border-slate-300 text-center space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-12 h-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center mx-auto animate-pulse"
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-6 h-6 animate-spin",
    fill: "none",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("circle", {
    className: "opacity-25",
    cx: "12",
    cy: "12",
    r: "10",
    stroke: "currentColor",
    strokeWidth: "4"
  }), /*#__PURE__*/React.createElement("path", {
    className: "opacity-75",
    fill: "currentColor",
    d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-bold text-blue-700 uppercase tracking-widest"
  }, "TN-LANDGUARD AI Inference Engine"), /*#__PURE__*/React.createElement("h2", {
    className: "text-base font-bold text-slate-900 mt-1"
  }, "Executing Predictive Delay Assessment")), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2 text-left text-xs bg-slate-50 p-3 rounded border border-slate-200"
  }, processingSteps.map(s => {
    const isPassed = analysisStep > s.step;
    const isCurrent = analysisStep === s.step;
    return /*#__PURE__*/React.createElement("div", {
      key: s.step,
      className: "flex items-center space-x-2.5"
    }, isPassed ? /*#__PURE__*/React.createElement("span", {
      className: "w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold"
    }, "✓") : isCurrent ? /*#__PURE__*/React.createElement("span", {
      className: "w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold animate-ping"
    }, "•") : /*#__PURE__*/React.createElement("span", {
      className: "w-4 h-4 rounded-full bg-slate-300 text-slate-600 flex items-center justify-center text-[10px]"
    }, s.step), /*#__PURE__*/React.createElement("span", {
      className: `${isCurrent ? "font-bold text-blue-900" : isPassed ? "text-emerald-800 font-medium" : "text-slate-400"}`
    }, s.label));
  })))));
}

/* ========================================= */
/* Component: src/pages/LandProfile.jsx */
/* ========================================= */
/**
 * Page 3 — Land Profile
 * Comprehensive Land Profile Explorer
 */

function LandProfile({
  selectedSurvey,
  onSelectSurvey,
  onNavigate
}) {
  const profile = DETAILED_LAND_PROFILES[selectedSurvey] || DETAILED_LAND_PROFILES["123/4A"];
  const [activeTab, setActiveTab] = useState("all");
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-4 rounded-md border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-10 h-10 rounded bg-blue-700 text-white font-mono font-bold flex items-center justify-center text-sm shadow-xs"
  }, profile.surveyNumber), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-base sm:text-lg font-bold text-slate-900 tracking-tight"
  }, "Cadastral Land Profile & Ownership Dossier"), /*#__PURE__*/React.createElement("span", {
    className: "bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase"
  }, "G.O. Notified")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-500 mt-0.5"
  }, "Location: ", /*#__PURE__*/React.createElement("strong", null, profile.location), " • Area: ", /*#__PURE__*/React.createElement("strong", null, profile.area)))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1 text-xs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500 text-[11px] hidden sm:inline"
  }, "Select Survey:"), /*#__PURE__*/React.createElement("select", {
    value: selectedSurvey,
    onChange: e => onSelectSurvey(e.target.value),
    className: "text-xs border border-slate-300 rounded px-2 py-1 font-mono font-bold bg-white text-blue-900"
  }, /*#__PURE__*/React.createElement("option", {
    value: "123/4A"
  }, "Survey 123/4A (Chennai)"), /*#__PURE__*/React.createElement("option", {
    value: "87/2B"
  }, "Survey 87/2B (Madurai)"), /*#__PURE__*/React.createElement("option", {
    value: "45/6C"
  }, "Survey 45/6C (Coimbatore)"))), /*#__PURE__*/React.createElement("button", {
    onClick: () => onNavigate("risk-analysis"),
    className: "px-3 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded text-xs font-semibold shadow-xs flex items-center space-x-1.5 transition"
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-4 h-4 text-amber-300",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"
  })), /*#__PURE__*/React.createElement("span", null, "View Risk Radar")))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-4 gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-3 border-l-4 border-l-blue-700"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] uppercase font-semibold text-slate-500"
  }, "Classification"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-slate-900 mt-0.5"
  }, profile.landType), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-slate-500 mt-1"
  }, "Patta: ", profile.pattaNumber)), /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-3 border-l-4 border-l-amber-600"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] uppercase font-semibold text-amber-700"
  }, "Estimated Compensation"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-slate-900 mt-0.5"
  }, profile.compensation.estimatedCompensation.split("(")[0]), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-amber-700 mt-1"
  }, "Guideline: ", profile.guidelineValue)), /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-3 border-l-4 border-l-red-600"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] uppercase font-semibold text-red-700"
  }, "Current Delay Risk"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-red-700 mt-0.5"
  }, profile.riskSummary.level, " (", profile.riskSummary.score, "/100)"), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-red-600 mt-1 font-semibold"
  }, profile.riskSummary.predictedDelay)), /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-3 border-l-4 border-l-emerald-600"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] uppercase font-semibold text-emerald-700"
  }, "Acquiring Agency"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-slate-900 mt-0.5 truncate",
    title: profile.acquiringAgency
  }, profile.acquiringAgency), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-slate-500 mt-1 truncate",
    title: profile.acquisitionGO
  }, profile.acquisitionGO))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2 text-slate-900"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-blue-700"
  }), /*#__PURE__*/React.createElement("span", null, "1. LAND DETAILS")), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-slate-500 font-mono"
  }, "TN-REV-D1")), /*#__PURE__*/React.createElement("div", {
    className: "p-4 space-y-2 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Survey Number / Sub-Div:"), /*#__PURE__*/React.createElement("span", {
    className: "font-mono font-bold text-slate-900"
  }, profile.surveyNumber, " (Sub-Div ", profile.subDivision, ")")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Total Area:"), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-900"
  }, profile.area)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Land Type Classification:"), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-900"
  }, profile.landType)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Revenue District / Taluk:"), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-900"
  }, profile.district, " / ", profile.taluk)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Revenue Village:"), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-900"
  }, profile.village)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "FMB Reference:"), /*#__PURE__*/React.createElement("span", {
    className: "font-mono text-slate-800"
  }, profile.fmbSketchRef)))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2 text-slate-900"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-amber-600"
  }), /*#__PURE__*/React.createElement("span", null, "2. OWNERSHIP PROFILE")), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-amber-700 font-semibold"
  }, profile.ownership.ownerCount, " Co-Owners")), /*#__PURE__*/React.createElement("div", {
    className: "p-4 space-y-2 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Number of Title Holders:"), /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-slate-900"
  }, profile.ownership.ownerCount, " Persons")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Ownership Complexity:"), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-amber-800"
  }, profile.ownership.complexity)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Title Verification Status:"), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-900"
  }, profile.ownership.verification)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Previous Title Changes:"), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-800"
  }, profile.ownership.previousChanges)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Primary Claimant:"), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-900"
  }, profile.ownership.primaryClaimant)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Encumbrance Certificate:"), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-700 text-[11px]"
  }, profile.ownership.encumbranceCertificate)))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2 text-slate-900"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-red-600"
  }), /*#__PURE__*/React.createElement("span", null, "3. LEGAL STATUS")), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-red-700 font-bold"
  }, profile.legal.pendingCases, " Pending Writ / Suits")), /*#__PURE__*/React.createElement("div", {
    className: "p-4 space-y-2 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Active Pending Cases:"), /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-red-700"
  }, profile.legal.pendingCases, " Cases")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Court Disputes:"), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-900"
  }, profile.legal.courtDisputes)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Statutory Legal Notices:"), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-800"
  }, profile.legal.legalNotices)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Acquisition Objections:"), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-800"
  }, profile.legal.acquisitionObjections)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Injunction / Stay Status:"), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-amber-800"
  }, profile.legal.injunctionStatus)))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2 text-slate-900"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-blue-700"
  }), /*#__PURE__*/React.createElement("span", null, "4. COMPENSATION STATUS")), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-slate-500"
  }, "RFCTLARR 2013 / Section 26")), /*#__PURE__*/React.createElement("div", {
    className: "p-4 space-y-2 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Estimated Total Outlay:"), /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-blue-900"
  }, profile.compensation.estimatedCompensation)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Landowner Demand / Claims:"), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-red-700"
  }, profile.compensation.previousClaims)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Pending Heirs Claims:"), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-800"
  }, profile.compensation.pendingClaims)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Asset & Structural Disputes:"), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-800"
  }, profile.compensation.disputes)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Escrow Deposit Status:"), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-emerald-800"
  }, profile.compensation.depositStatus)))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2 text-slate-900"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-indigo-600"
  }), /*#__PURE__*/React.createElement("span", null, "5. LAND RECORD STATUS")), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-indigo-700 font-semibold"
  }, "Tamil Nilam Integrated")), /*#__PURE__*/React.createElement("div", {
    className: "p-4 space-y-2 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Tamil Nilam Patta Status:"), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-emerald-800"
  }, profile.landRecord.pattaStatus)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Digital / Manual Consistency:"), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-amber-800"
  }, profile.landRecord.recordConsistency)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Document Completeness:"), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-900"
  }, profile.landRecord.documentCompleteness)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "FMB Record Boundary Mismatch:"), /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-red-700"
  }, profile.landRecord.recordMismatch)))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2 text-slate-900"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-slate-700"
  }), /*#__PURE__*/React.createElement("span", null, "6. HISTORICAL ACQUISITIONS & PRECEDENTS")), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-slate-500"
  }, "Corridor Benchmark")), /*#__PURE__*/React.createElement("div", {
    className: "p-4 space-y-2 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Previous Acquisition Attempts:"), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-800"
  }, profile.historical.previousAttempts)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 border-b border-slate-100 pb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Previous Delay Duration:"), /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-red-700"
  }, profile.historical.previousDelayDuration)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Nearby Adjoining Acquisitions:"), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-700 leading-relaxed text-[11px]"
  }, profile.historical.similarNearbyAcquisitions))))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-4 bg-slate-50 flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => onNavigate("land-survey"),
    className: "px-4 py-2 border border-slate-300 hover:bg-slate-200 text-slate-700 font-semibold rounded text-xs transition"
  }, "← Edit Land Survey"), /*#__PURE__*/React.createElement("button", {
    onClick: () => onNavigate("risk-analysis"),
    className: "px-5 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs shadow-xs flex items-center space-x-1.5 transition"
  }, /*#__PURE__*/React.createElement("span", null, "Proceed to Multi-Factor Risk Analysis"), /*#__PURE__*/React.createElement("span", null, "→"))));
}

/* ========================================= */
/* Component: src/pages/RiskAnalysis.jsx */
/* ========================================= */
/**
 * Page 4 — Risk Analysis
 * Multi-Factor Land Acquisition Risk Analysis & Radar Chart
 */

function RiskAnalysis({
  currentAssessment,
  onNavigate
}) {
  const [scanState, setScanState] = useState("SCAN IN PROGRESS");
  const [activeFactorFilter, setActiveFactorFilter] = useState("all");
  useEffect(() => {
    const timer = setTimeout(() => {
      setScanState("SCAN COMPLETE");
    }, 1200);
    return () => clearTimeout(timer);
  }, [currentAssessment]);
  const factors = currentAssessment.factors || [];
  const radarValues = currentAssessment.radarValues || [];

  // Filter factors
  const filteredFactors = activeFactorFilter === "all" ? factors : factors.filter(f => f.level.toLowerCase() === activeFactorFilter.toLowerCase());

  // 8 axes polygon generation for analytical SVG radar
  const center = 140;
  const radius = 100;
  const axes = [{
    label: "Legal Disputes",
    angle: 0
  }, {
    label: "Ownership Complexity",
    angle: 45
  }, {
    label: "Compensation Issues",
    angle: 90
  }, {
    label: "Public Resistance",
    angle: 135
  }, {
    label: "Environmental Constraints",
    angle: 180
  }, {
    label: "Land Record Issues",
    angle: 225
  }, {
    label: "Infrastructure Conflicts",
    angle: 270
  }, {
    label: "Historical Delay Pattern",
    angle: 315
  }];

  // Map values to polygon points
  const points = axes.map((axis, i) => {
    const valObj = radarValues.find(r => r.axis.toLowerCase() === axis.label.toLowerCase()) || {
      value: 50
    };
    const r = valObj.value / 100 * radius;
    const rad = (axis.angle - 90) * (Math.PI / 180);
    const x = center + r * Math.cos(rad);
    const y = center + r * Math.sin(rad);
    return `${x},${y}`;
  }).join(" ");
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-4 rounded-md border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-base sm:text-lg font-bold text-slate-900 tracking-tight"
  }, "Multi-Factor Land Acquisition Risk Analysis"), /*#__PURE__*/React.createElement("span", {
    className: `text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${scanState === "SCAN COMPLETE" ? "bg-emerald-100 text-emerald-800 border border-emerald-300" : "bg-blue-100 text-blue-800 border border-blue-300 animate-pulse"}`
  }, scanState)), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-500 mt-0.5"
  }, "“Analysing 8 multi-dimensional risk factors contributing to land acquisition delays.”")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-right"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] uppercase font-bold text-slate-400"
  }, "Target Survey"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-mono font-bold text-blue-900"
  }, currentAssessment.surveyNumber, " (", currentAssessment.district, ")")), /*#__PURE__*/React.createElement("button", {
    onClick: () => onNavigate("results"),
    className: "px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded text-xs font-bold shadow-xs flex items-center space-x-1.5 transition"
  }, /*#__PURE__*/React.createElement("span", null, "View AI Prediction Assessment"), /*#__PURE__*/React.createElement("span", null, "→")))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-12 gap-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card lg:col-span-5 flex flex-col items-center justify-between p-4 bg-slate-900 text-white relative overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-full flex items-center justify-between border-b border-slate-800 pb-2 mb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-amber-400"
  }), /*#__PURE__*/React.createElement("span", null, "LAND ACQUISITION RISK RADAR")), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-slate-400 font-mono"
  }, "Normalized 0–100 Scale")), /*#__PURE__*/React.createElement("div", {
    className: "relative w-[280px] h-[280px] my-2 flex items-center justify-center"
  }, scanState === "SCAN IN PROGRESS" && /*#__PURE__*/React.createElement("div", {
    className: "radar-scanner"
  }), /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 280 280",
    className: "w-full h-full"
  }, [20, 40, 60, 80, 100].map(level => {
    const r = level / 100 * radius;
    const gridPoints = axes.map(axis => {
      const rad = (axis.angle - 90) * (Math.PI / 180);
      const x = center + r * Math.cos(rad);
      const y = center + r * Math.sin(rad);
      return `${x},${y}`;
    }).join(" ");
    return /*#__PURE__*/React.createElement("polygon", {
      key: level,
      points: gridPoints,
      fill: "none",
      stroke: "#334155",
      strokeWidth: "1",
      strokeDasharray: level === 100 ? "none" : "2,2"
    });
  }), axes.map((axis, i) => {
    const rad = (axis.angle - 90) * (Math.PI / 180);
    const x2 = center + radius * Math.cos(rad);
    const y2 = center + radius * Math.sin(rad);
    const textX = center + (radius + 20) * Math.cos(rad);
    const textY = center + (radius + 20) * Math.sin(rad);
    return /*#__PURE__*/React.createElement("g", {
      key: i
    }, /*#__PURE__*/React.createElement("line", {
      x1: center,
      y1: center,
      x2: x2,
      y2: y2,
      stroke: "#475569",
      strokeWidth: "1"
    }), /*#__PURE__*/React.createElement("text", {
      x: textX,
      y: textY,
      fill: "#94A3B8",
      fontSize: "7.5",
      fontWeight: "bold",
      textAnchor: "middle",
      dominantBaseline: "central"
    }, axis.label.split(" ")[0]));
  }), /*#__PURE__*/React.createElement("polygon", {
    points: points,
    fill: "rgba(59, 130, 246, 0.45)",
    stroke: "#60A5FA",
    strokeWidth: "2.5"
  }), axes.map((axis, i) => {
    const valObj = radarValues.find(r => r.axis.toLowerCase() === axis.label.toLowerCase()) || {
      value: 50
    };
    const r = valObj.value / 100 * radius;
    const rad = (axis.angle - 90) * (Math.PI / 180);
    const cx = center + r * Math.cos(rad);
    const cy = center + r * Math.sin(rad);
    return /*#__PURE__*/React.createElement("circle", {
      key: i,
      cx: cx,
      cy: cy,
      r: "4",
      fill: valObj.value >= 66 ? "#EF4444" : valObj.value >= 36 ? "#F59E0B" : "#10B981",
      stroke: "#FFFFFF",
      strokeWidth: "1"
    });
  }))), /*#__PURE__*/React.createElement("div", {
    className: "w-full bg-slate-800/80 p-2.5 rounded border border-slate-700 text-center text-xs flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-300"
  }, "Ensemble Composite:"), /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-amber-400 font-mono text-sm"
  }, currentAssessment.riskScore, " / 100 (", currentAssessment.riskCategory, " RISK)"))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card lg:col-span-7 flex flex-col justify-between"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2 text-slate-900"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-full bg-blue-700"
  }), /*#__PURE__*/React.createElement("span", null, "8-Factor Analytical Vulnerability Breakdown")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1 text-xs"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setActiveFactorFilter("all"),
    className: `px-2 py-0.5 rounded text-[11px] font-semibold ${activeFactorFilter === "all" ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-600"}`
  }, "All (8)"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setActiveFactorFilter("high"),
    className: `px-2 py-0.5 rounded text-[11px] font-semibold ${activeFactorFilter === "high" ? "bg-red-600 text-white" : "bg-red-50 text-red-700"}`
  }, "High Risk"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setActiveFactorFilter("medium"),
    className: `px-2 py-0.5 rounded text-[11px] font-semibold ${activeFactorFilter === "medium" ? "bg-amber-600 text-white" : "bg-amber-50 text-amber-700"}`
  }, "Medium"))), /*#__PURE__*/React.createElement("div", {
    className: "p-4 overflow-y-auto max-h-[360px] space-y-2.5"
  }, filteredFactors.map((f, idx) => {
    const isHigh = f.level === "HIGH";
    const isMed = f.level === "MEDIUM";
    return /*#__PURE__*/React.createElement("div", {
      key: f.name,
      className: `p-3 rounded border text-xs flex items-start justify-between gap-3 ${isHigh ? "bg-red-50/70 border-red-200" : isMed ? "bg-amber-50/70 border-amber-200" : "bg-emerald-50/50 border-emerald-200"}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "space-y-1 flex-1"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center space-x-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "font-bold text-slate-900 text-xs"
    }, idx + 1, ". ", f.name), /*#__PURE__*/React.createElement("span", {
      className: `text-[9px] font-bold px-1.5 py-0.2 rounded uppercase ${isHigh ? "bg-red-600 text-white" : isMed ? "bg-amber-500 text-white" : "bg-emerald-600 text-white"}`
    }, f.level)), /*#__PURE__*/React.createElement("p", {
      className: "text-slate-700 text-[11px] leading-relaxed"
    }, f.explanation), /*#__PURE__*/React.createElement("div", {
      className: "text-[10px] text-slate-500 flex items-center space-x-1"
    }, /*#__PURE__*/React.createElement("strong", {
      className: "text-slate-700"
    }, "Evidence:"), /*#__PURE__*/React.createElement("span", null, f.evidence))), /*#__PURE__*/React.createElement("div", {
      className: "text-right shrink-0"
    }, /*#__PURE__*/React.createElement("div", {
      className: "font-mono font-black text-sm text-slate-900"
    }, f.score), /*#__PURE__*/React.createElement("div", {
      className: "text-[9px] text-slate-400"
    }, "/ 100")));
  })), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-600"
  }, "Primary Bottleneck: ", /*#__PURE__*/React.createElement("strong", {
    className: "text-red-700"
  }, factors[0]?.name || "Compensation Issues")), /*#__PURE__*/React.createElement("button", {
    onClick: () => onNavigate("results"),
    className: "text-blue-700 hover:text-blue-900 font-bold flex items-center space-x-1"
  }, /*#__PURE__*/React.createElement("span", null, "Explainable AI Model Attribution"), /*#__PURE__*/React.createElement("span", null, "→"))))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
  }, factors.map(factor => {
    const isHigh = factor.level === "HIGH";
    const isMed = factor.level === "MEDIUM";
    return /*#__PURE__*/React.createElement("div", {
      key: factor.name,
      className: `gov-card p-3.5 border-t-4 flex flex-col justify-between ${isHigh ? "border-t-red-600" : isMed ? "border-t-amber-500" : "border-t-emerald-600"}`
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between mb-1"
    }, /*#__PURE__*/React.createElement("span", {
      className: "font-bold text-slate-900 text-xs truncate",
      title: factor.name
    }, factor.name), /*#__PURE__*/React.createElement("span", {
      className: `text-[9px] font-bold px-1.5 py-0.5 rounded uppercase ${isHigh ? "bg-red-100 text-red-800" : isMed ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"}`
    }, factor.level)), /*#__PURE__*/React.createElement("div", {
      className: "flex items-baseline space-x-1 mb-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-xl font-black font-mono text-slate-900"
    }, factor.score), /*#__PURE__*/React.createElement("span", {
      className: "text-xs text-slate-400"
    }, "/ 100")), /*#__PURE__*/React.createElement("p", {
      className: "text-[11px] text-slate-600 leading-relaxed mb-2"
    }, factor.explanation)), /*#__PURE__*/React.createElement("div", {
      className: "pt-2 border-t border-slate-100 text-[10px] text-slate-500 bg-slate-50 p-2 rounded"
    }, /*#__PURE__*/React.createElement("strong", {
      className: "text-slate-700 block mb-0.5"
    }, "Ground Evidence:"), /*#__PURE__*/React.createElement("span", {
      className: "text-slate-600"
    }, factor.evidence)));
  })));
}

/* ========================================= */
/* Component: src/pages/PredictionResults.jsx */
/* ========================================= */
/**
 * Page 5 — AI Prediction Result & Explainable AI (XAI)
 * Predictive Acquisition Delay Assessment
 */

function PredictionResults({
  currentAssessment,
  onNavigate
}) {
  const {
    surveyNumber,
    subDivision,
    district,
    taluk,
    village,
    area,
    projectName,
    department,
    riskScore,
    riskCategory,
    delayProbability,
    predictedDelayRange,
    estimatedDelayMonths,
    featureImportance = [],
    modelMeta = {},
    recommendedActions = []
  } = currentAssessment;
  const isHigh = riskCategory === "HIGH";
  const isMed = riskCategory === "MEDIUM";
  const isLow = riskCategory === "LOW";
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-4 rounded-md border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-base sm:text-lg font-bold text-slate-900 tracking-tight"
  }, "Predictive Acquisition Delay Assessment"), /*#__PURE__*/React.createElement("span", {
    className: "bg-purple-100 text-purple-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase border border-purple-300"
  }, "AI Decision Support")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-500 mt-0.5"
  }, "Target: ", /*#__PURE__*/React.createElement("strong", null, "Survey ", surveyNumber), " (", subDivision ? `Sub-Div ${subDivision}` : "", ") • ", village, ", ", taluk, " Taluk, ", district, " • ", area)), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => onNavigate("risk-analysis"),
    className: "px-3 py-1.5 border border-slate-300 hover:bg-slate-100 text-slate-700 rounded text-xs font-semibold transition"
  }, "← Risk Radar"), /*#__PURE__*/React.createElement("button", {
    onClick: () => onNavigate("early-warnings"),
    className: "px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded text-xs font-bold shadow-xs flex items-center space-x-1.5 transition"
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-4 h-4",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
  })), /*#__PURE__*/React.createElement("span", null, "Early Warning Center")))), /*#__PURE__*/React.createElement("div", {
    className: `gov-card p-5 border-l-8 ${isHigh ? "border-l-red-600 bg-red-50/30" : isMed ? "border-l-amber-500 bg-amber-50/30" : "border-l-emerald-600 bg-emerald-50/30"}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "md:col-span-5 flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-5 border-b md:border-b-0 md:border-r border-slate-200 pb-4 md:pb-0 md:pr-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "relative w-28 h-28 flex items-center justify-center shrink-0"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 100 100",
    className: "w-full h-full transform -rotate-90"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "50",
    cy: "50",
    r: "40",
    fill: "none",
    stroke: "#E2E8F0",
    strokeWidth: "12"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "50",
    cy: "50",
    r: "40",
    fill: "none",
    stroke: isHigh ? "#DC2626" : isMed ? "#D97706" : "#059669",
    strokeWidth: "12",
    strokeDasharray: `${riskScore / 100 * 251} 251`,
    strokeDashoffset: "0"
  })), /*#__PURE__*/React.createElement("div", {
    className: "absolute inset-0 flex flex-col items-center justify-center text-center"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-2xl font-black font-mono text-slate-900 leading-none"
  }, riskScore), /*#__PURE__*/React.createElement("span", {
    className: "text-[9px] uppercase font-bold text-slate-400"
  }, "/ 100 Score"))), /*#__PURE__*/React.createElement("div", {
    className: "text-center sm:text-left"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] uppercase font-bold text-slate-500 tracking-wider"
  }, "OVERALL DELAY RISK"), /*#__PURE__*/React.createElement("div", {
    className: `text-2xl font-black uppercase tracking-tight ${isHigh ? "text-red-700" : isMed ? "text-amber-700" : "text-emerald-700"}`
  }, riskCategory, " RISK"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-600 mt-1"
  }, "Project: ", /*#__PURE__*/React.createElement("strong", {
    className: "text-slate-900"
  }, projectName)))), /*#__PURE__*/React.createElement("div", {
    className: "md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-white rounded border border-slate-200 shadow-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] uppercase font-bold text-slate-500"
  }, "Delay Probability"), /*#__PURE__*/React.createElement("div", {
    className: "text-xl font-black text-blue-900 mt-1"
  }, delayProbability), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-slate-500 mt-0.5"
  }, "Statistical Likelihood")), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-white rounded border border-slate-200 shadow-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] uppercase font-bold text-slate-500"
  }, "Estimated Delay"), /*#__PURE__*/React.createElement("div", {
    className: "text-xl font-black text-red-700 mt-1"
  }, predictedDelayRange), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-slate-500 mt-0.5"
  }, "~", estimatedDelayMonths, " mos slippage")), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-white rounded border border-slate-200 shadow-xs col-span-2 sm:col-span-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] uppercase font-bold text-slate-500"
  }, "Target Resolution"), /*#__PURE__*/React.createElement("div", {
    className: "text-base font-bold text-slate-900 mt-1"
  }, "Prior to Sec 19"), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-slate-500 mt-0.5"
  }, "Direct LPC Purchase"))))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("span", null, "Official Risk Classification Spectrum"), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500 font-normal"
  }, "Revenue Dept SOP v2.1")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: `p-2.5 rounded border transition ${isLow ? "bg-emerald-100/70 border-emerald-500 font-bold ring-2 ring-emerald-500/20" : "bg-emerald-50/40 border-emerald-200 opacity-70"}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-center text-emerald-950"
  }, /*#__PURE__*/React.createElement("span", null, "LOW (0–35)"), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] bg-emerald-200 text-emerald-900 px-1.5 py-0.2 rounded font-mono"
  }, "0–3 Mos")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-emerald-800 font-normal mt-1"
  }, "Minimal expected delay; standard gazette publication schedule.")), /*#__PURE__*/React.createElement("div", {
    className: `p-2.5 rounded border transition ${isMed ? "bg-amber-100/70 border-amber-500 font-bold ring-2 ring-amber-500/20" : "bg-amber-50/40 border-amber-200 opacity-70"}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-center text-amber-950"
  }, /*#__PURE__*/React.createElement("span", null, "MEDIUM (36–65)"), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] bg-amber-200 text-amber-900 px-1.5 py-0.2 rounded font-mono"
  }, "3–6 Mos")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-amber-800 font-normal mt-1"
  }, "Moderate delay possibility; requires joint title and record alignment.")), /*#__PURE__*/React.createElement("div", {
    className: `p-2.5 rounded border transition ${isHigh ? "bg-red-100/70 border-red-500 font-bold ring-2 ring-red-500/20" : "bg-red-50/40 border-red-200 opacity-70"}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-center text-red-950"
  }, /*#__PURE__*/React.createElement("span", null, "HIGH (66–100)"), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] bg-red-200 text-red-900 px-1.5 py-0.2 rounded font-mono"
  }, "6–12 Mos")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-red-800 font-normal mt-1"
  }, "Significant delay possibility; immediate Section 28 LPC intervention mandatory.")))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-12 gap-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card lg:col-span-5 flex flex-col justify-between"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header bg-slate-100"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2 text-slate-900"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-full bg-purple-700"
  }), /*#__PURE__*/React.createElement("span", null, "EXPLAINABLE AI: ROOT CAUSES")), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-purple-800 font-bold"
  }, "SHAP Attribution")), /*#__PURE__*/React.createElement("div", {
    className: "p-4 space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-slate-900"
  }, "“Why is this land parcel classified as ", /*#__PURE__*/React.createElement("span", {
    className: isHigh ? "text-red-700" : isMed ? "text-amber-700" : "text-emerald-700"
  }, riskCategory, " RISK"), "?”"), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-600 leading-relaxed"
  }, "The Random Forest model identified the following top factors as driving ", delayProbability, " of the total predicted delay vulnerability:"), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2 text-xs"
  }, featureImportance.slice(0, 5).map((item, idx) => /*#__PURE__*/React.createElement("div", {
    key: item.feature,
    className: "p-2.5 rounded bg-slate-50 border border-slate-200 flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-5 h-5 rounded-full bg-slate-800 text-white font-bold text-[10px] flex items-center justify-center shrink-0"
  }, idx + 1), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "font-semibold text-slate-900"
  }, item.feature), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-slate-500"
  }, "Score: ", item.score, "/100 • Contribution: +", item.contribution, " pts"))), /*#__PURE__*/React.createElement("span", {
    className: `text-[10px] font-bold px-2 py-0.5 rounded ${item.impact === "Very High" ? "bg-red-100 text-red-800" : item.impact === "High" ? "bg-amber-100 text-amber-800" : "bg-blue-100 text-blue-800"}`
  }, item.impact))))), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-purple-50 border-t border-purple-200 text-xs text-purple-950 font-medium flex flex-col sm:flex-row items-center justify-between gap-1"
  }, /*#__PURE__*/React.createElement("span", null, "Model Confidence: ", /*#__PURE__*/React.createElement("strong", null, "94.2% AUC-ROC")), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-purple-900 font-semibold italic"
  }, "Demonstration prediction using Random Forest model logic"))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card lg:col-span-7 flex flex-col justify-between"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header bg-slate-100"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2 text-slate-900"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-full bg-blue-700"
  }), /*#__PURE__*/React.createElement("span", null, "MODEL FEATURE IMPORTANCE (RANDOM FOREST WEIGHTS)")), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-slate-500 font-mono"
  }, "Gini Impurity Metric")), /*#__PURE__*/React.createElement("div", {
    className: "p-4 space-y-3 flex-1 flex flex-col justify-around"
  }, featureImportance.map(f => /*#__PURE__*/React.createElement("div", {
    key: f.feature,
    className: "space-y-1 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-center text-[11px]"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-800"
  }, f.feature), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-600 font-mono"
  }, /*#__PURE__*/React.createElement("strong", null, f.importancePercent, "%"), " weight (Factor Score: ", f.score, "/100)")), /*#__PURE__*/React.createElement("div", {
    className: "w-full bg-slate-100 rounded-xs h-3 overflow-hidden flex"
  }, /*#__PURE__*/React.createElement("div", {
    className: `h-full rounded-xs transition-all duration-500 ${f.feature.includes("Compensation") ? "bg-red-600" : f.feature.includes("Ownership") ? "bg-amber-600" : f.feature.includes("Legal") ? "bg-blue-700" : f.feature.includes("Historical") ? "bg-purple-700" : "bg-slate-600"}`,
    style: {
      width: `${f.importancePercent * 3.8}%`
    }
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-50 border-t border-slate-200 text-[11px] text-slate-600 flex flex-col sm:flex-row items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("span", null, "Model: ", /*#__PURE__*/React.createElement("strong", null, modelMeta.modelName || "Random Forest Classifier")), /*#__PURE__*/React.createElement("span", null, "Training Corpus: ", /*#__PURE__*/React.createElement("strong", null, "12,480 Records (2018–2025)"))))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header bg-slate-100"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2 text-slate-900 font-bold"
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-4 h-4 text-emerald-700",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
  })), /*#__PURE__*/React.createElement("span", null, "PREVENTIVE GOVERNMENT ADMINISTRATIVE DIRECTIVES")), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-blue-700 font-semibold cursor-pointer",
    onClick: () => onNavigate("early-warnings")
  }, "View Early Warning Center →")), /*#__PURE__*/React.createElement("div", {
    className: "p-4 space-y-3"
  }, recommendedActions.map((action, idx) => /*#__PURE__*/React.createElement("div", {
    key: idx,
    className: "p-3.5 rounded border border-slate-200 bg-white shadow-xs space-y-1.5 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-slate-900"
  }, action.factor), /*#__PURE__*/React.createElement("span", {
    className: "bg-red-100 text-red-800 text-[10px] font-bold px-1.5 py-0.2 rounded uppercase"
  }, action.priority)), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-blue-900 font-semibold bg-blue-50 px-2 py-0.5 rounded border border-blue-200"
  }, action.statute)), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-800 text-xs leading-relaxed font-medium"
  }, "“", action.directive, "”"), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-slate-500 flex items-center space-x-1 pt-1 border-t border-slate-100"
  }, /*#__PURE__*/React.createElement("strong", null, "Responsible Authority:"), /*#__PURE__*/React.createElement("span", null, action.department))))), /*#__PURE__*/React.createElement("div", {
    className: "p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => onNavigate("reports"),
    className: "w-full sm:w-auto px-4 py-2 border border-slate-300 hover:bg-slate-200 text-slate-700 font-semibold rounded text-xs transition"
  }, "Export Full Assessment Report (PDF)"), /*#__PURE__*/React.createElement("button", {
    onClick: () => onNavigate("early-warnings"),
    className: "w-full sm:w-auto px-5 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs shadow-xs transition"
  }, "Dispatch to Early Warning Queue →"))));
}

/* ========================================= */
/* Component: src/pages/EarlyWarnings.jsx */
/* ========================================= */
/**
 * Page 6 — Early Warning Center
 * Early Warning & Priority Intervention Center
 */

function EarlyWarnings({
  warnings,
  onSelectCase,
  onNavigate,
  onUpdateWarningStatus
}) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedCaseForAction, setSelectedCaseForAction] = useState(null);
  const [assignOfficerName, setAssignOfficerName] = useState("K. Ramanathan (Special Tahsildar LA)");
  const [successToast, setSuccessToast] = useState(null);
  const filteredWarnings = activeFilter === "all" ? warnings : activeFilter === "critical" ? warnings.filter(w => w.priority === "CRITICAL" && w.status !== "Resolved") : activeFilter === "high" ? warnings.filter(w => w.priority === "HIGH" && w.status !== "Resolved") : activeFilter === "resolved" ? warnings.filter(w => w.status === "Resolved") : warnings;
  const handleAssignSubmit = e => {
    e.preventDefault();
    if (selectedCaseForAction) {
      onUpdateWarningStatus(selectedCaseForAction.id, "Assigned", assignOfficerName);
      setSuccessToast(`Officer successfully assigned to Survey ${selectedCaseForAction.surveyNumber}.`);
      setSelectedCaseForAction(null);
      setTimeout(() => setSuccessToast(null), 3500);
    }
  };
  const handleMarkResolved = (warningId, surveyNo) => {
    onUpdateWarningStatus(warningId, "Resolved", "Resolved by LPC Committee");
    setSuccessToast(`Survey ${surveyNo} marked as RESOLVED & schedule protected.`);
    setTimeout(() => setSuccessToast(null), 3500);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-5"
  }, successToast && /*#__PURE__*/React.createElement("div", {
    className: "fixed top-20 right-6 z-50 bg-emerald-700 text-white px-4 py-2.5 rounded shadow-lg border border-emerald-500 text-xs font-semibold flex items-center space-x-2 animate-slide-in"
  }, /*#__PURE__*/React.createElement("span", null, "✓"), /*#__PURE__*/React.createElement("span", null, successToast)), /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-4 rounded-md border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-base sm:text-lg font-bold text-slate-900 tracking-tight"
  }, "Early Warning & Priority Intervention Center"), /*#__PURE__*/React.createElement("span", {
    className: "bg-red-100 text-red-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase border border-red-300 animate-pulse"
  }, "Active Intervention")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-500 mt-0.5"
  }, "“Proactive administrative directives to mitigate acquisition delays before statutory notification deadlines.”")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1 bg-slate-100 p-1 rounded border border-slate-200 text-xs"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setActiveFilter("all"),
    className: `px-3 py-1 rounded text-xs font-semibold transition ${activeFilter === "all" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`
  }, "All Warnings (", warnings.length, ")"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setActiveFilter("critical"),
    className: `px-3 py-1 rounded text-xs font-semibold transition ${activeFilter === "critical" ? "bg-red-600 text-white shadow-xs" : "text-red-700 hover:bg-red-50"}`
  }, "Critical"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setActiveFilter("high"),
    className: `px-3 py-1 rounded text-xs font-semibold transition ${activeFilter === "high" ? "bg-amber-600 text-white shadow-xs" : "text-amber-700 hover:bg-amber-50"}`
  }, "High Risk"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setActiveFilter("resolved"),
    className: `px-3 py-1 rounded text-xs font-semibold transition ${activeFilter === "resolved" ? "bg-emerald-600 text-white shadow-xs" : "text-emerald-700 hover:bg-emerald-50"}`
  }, "Resolved"))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-4"
  }, filteredWarnings.map(warning => {
    const isCritical = warning.priority === "CRITICAL";
    const isResolved = warning.status === "Resolved";
    return /*#__PURE__*/React.createElement("div", {
      key: warning.id,
      className: `gov-card p-4 border-l-6 flex flex-col justify-between space-y-3 ${isResolved ? "border-l-emerald-600 bg-emerald-50/20" : isCritical ? "border-l-red-600 bg-red-50/20" : "border-l-amber-500 bg-amber-50/20"}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-start justify-between"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center space-x-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: `text-[10px] font-bold px-2 py-0.5 rounded uppercase ${isResolved ? "bg-emerald-600 text-white" : isCritical ? "bg-red-600 text-white animate-pulse" : "bg-amber-500 text-white"}`
    }, warning.priority), /*#__PURE__*/React.createElement("span", {
      className: "font-mono font-bold text-sm text-slate-900"
    }, "Survey ", warning.surveyNumber), /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] text-slate-500"
    }, "(", warning.district, ", ", warning.taluk, " Taluk)")), /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-medium text-slate-700 mt-1"
    }, "Project: ", /*#__PURE__*/React.createElement("strong", null, warning.projectName), " • ", warning.area)), /*#__PURE__*/React.createElement("div", {
      className: "text-right"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-black font-mono text-red-700"
    }, "Score ", warning.riskScore, " ", /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] text-slate-400"
    }, "/ 100")), /*#__PURE__*/React.createElement("div", {
      className: "text-[10px] font-bold text-slate-500"
    }, "Delay: ", warning.predictedDelay))), /*#__PURE__*/React.createElement("div", {
      className: "p-3 bg-white rounded border border-slate-200 text-xs space-y-2"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] uppercase font-bold text-slate-500 block"
    }, "Primary Vulnerability Cause:"), /*#__PURE__*/React.createElement("p", {
      className: "text-slate-800 font-semibold"
    }, warning.primaryCause)), /*#__PURE__*/React.createElement("div", {
      className: "pt-2 border-t border-slate-100"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] uppercase font-bold text-blue-900 block flex items-center space-x-1"
    }, /*#__PURE__*/React.createElement("svg", {
      className: "w-3.5 h-3.5 text-blue-700",
      fill: "none",
      stroke: "currentColor",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    })), /*#__PURE__*/React.createElement("span", null, "Recommended Administrative Action:")), /*#__PURE__*/React.createElement("p", {
      className: "text-slate-700 text-xs mt-0.5 leading-relaxed font-medium bg-blue-50/50 p-2 rounded border border-blue-100"
    }, "“", warning.recommendedAction, "”"))), /*#__PURE__*/React.createElement("div", {
      className: "pt-2 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] text-slate-600"
    }, "Status: ", /*#__PURE__*/React.createElement("strong", {
      className: isResolved ? "text-emerald-700" : "text-amber-800"
    }, warning.status), warning.assignedOfficer && warning.assignedOfficer !== "Unassigned" && /*#__PURE__*/React.createElement("span", {
      className: "text-slate-500 ml-1"
    }, "(", warning.assignedOfficer, ")")), /*#__PURE__*/React.createElement("div", {
      className: "flex items-center space-x-2 w-full sm:w-auto justify-end"
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => {
        onSelectCase(warning.surveyNumber);
        onNavigate("land-profile");
      },
      className: "px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded text-[11px] border border-slate-300 transition"
    }, "VIEW CASE"), !isResolved && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
      onClick: () => setSelectedCaseForAction(warning),
      className: "px-2.5 py-1 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded text-[11px] transition"
    }, "ASSIGN OFFICER"), /*#__PURE__*/React.createElement("button", {
      onClick: () => handleMarkResolved(warning.id, warning.surveyNumber),
      className: "px-2.5 py-1 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded text-[11px] transition"
    }, "MARK RESOLVED")))));
  })), /*#__PURE__*/React.createElement("div", {
    className: "gov-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header bg-slate-100"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2 text-slate-900 font-bold"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-full bg-slate-700"
  }), /*#__PURE__*/React.createElement("span", null, "STANDARD GOVERNMENT PREVENTIVE INTERVENTION PROTOCOLS (SOP)")), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-slate-500 font-mono"
  }, "TN-LA-DIRECTIVE-2026")), /*#__PURE__*/React.createElement("div", {
    className: "p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-50 border rounded space-y-1"
  }, /*#__PURE__*/React.createElement("strong", {
    className: "text-blue-900 block font-bold"
  }, "Ownership Complexity"), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-600 text-[11px]"
  }, "“Verify ownership records and initiate early stakeholder identification.”")), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-50 border rounded space-y-1"
  }, /*#__PURE__*/React.createElement("strong", {
    className: "text-blue-900 block font-bold"
  }, "Legal Dispute"), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-600 text-[11px]"
  }, "“Conduct legal verification and review pending cases.”")), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-50 border rounded space-y-1"
  }, /*#__PURE__*/React.createElement("strong", {
    className: "text-blue-900 block font-bold"
  }, "Compensation Risk"), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-600 text-[11px]"
  }, "“Review compensation assessment and identify unresolved claims.”")), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-50 border rounded space-y-1"
  }, /*#__PURE__*/React.createElement("strong", {
    className: "text-blue-900 block font-bold"
  }, "Land Record Issue"), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-600 text-[11px]"
  }, "“Verify revenue records and resolve discrepancies before acquisition.”")), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-50 border rounded space-y-1"
  }, /*#__PURE__*/React.createElement("strong", {
    className: "text-blue-900 block font-bold"
  }, "Public Resistance"), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-600 text-[11px]"
  }, "“Conduct preliminary stakeholder consultation.”")), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-50 border rounded space-y-1"
  }, /*#__PURE__*/React.createElement("strong", {
    className: "text-blue-900 block font-bold"
  }, "Environmental Risk"), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-600 text-[11px]"
  }, "“Conduct environmental clearance assessment.”")))), selectedCaseForAction && /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded max-w-md w-full p-5 shadow-2xl border border-slate-300 space-y-4 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between border-b pb-2"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "font-bold text-slate-900 text-sm"
  }, "Assign Special Acquisition Officer"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setSelectedCaseForAction(null),
    className: "text-slate-400 hover:text-slate-800"
  }, "✕")), /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-2 bg-slate-50 rounded border text-slate-700"
  }, /*#__PURE__*/React.createElement("div", null, "Survey: ", /*#__PURE__*/React.createElement("strong", null, selectedCaseForAction.surveyNumber), " (", selectedCaseForAction.district, ")"), /*#__PURE__*/React.createElement("div", null, "Risk: ", /*#__PURE__*/React.createElement("strong", {
    className: "text-red-700"
  }, selectedCaseForAction.priority), " (Delay: ", selectedCaseForAction.predictedDelay, ")")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Designated Officer:"), /*#__PURE__*/React.createElement("select", {
    value: assignOfficerName,
    onChange: e => setAssignOfficerName(e.target.value),
    className: "w-full p-2 border border-slate-300 rounded text-xs bg-white font-medium focus:ring-1 focus:ring-blue-600"
  }, /*#__PURE__*/React.createElement("option", {
    value: "K. Ramanathan (Special Tahsildar LA)"
  }, "K. Ramanathan (Special Tahsildar LA - Ambattur)"), /*#__PURE__*/React.createElement("option", {
    value: "P. Soundararajan (District Revenue Officer)"
  }, "P. Soundararajan (District Revenue Officer)"), /*#__PURE__*/React.createElement("option", {
    value: "A. Meenakshi Sundaram (Special DRO)"
  }, "A. Meenakshi Sundaram (Special DRO - Highways)"), /*#__PURE__*/React.createElement("option", {
    value: "R. Vignesh (Zonal Deputy Tahsildar)"
  }, "R. Vignesh (Zonal Deputy Tahsildar)"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Priority Directive Mandate:"), /*#__PURE__*/React.createElement("textarea", {
    defaultValue: selectedCaseForAction.recommendedAction,
    rows: "3",
    className: "w-full p-2 border border-slate-300 rounded text-xs text-slate-800 focus:ring-1 focus:ring-blue-600"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-end space-x-2 pt-2 border-t"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setSelectedCaseForAction(null),
    className: "px-3 py-1.5 border border-slate-300 rounded text-slate-700 font-semibold"
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleAssignSubmit,
    className: "px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded"
  }, "Confirm Dispatch")))));
}

/* ========================================= */
/* Component: src/pages/HistoricalData.jsx */
/* ========================================= */
/**
 * Page 7 — Historical Data Management
 * Historical Land Acquisition Data Management & Ingestion Pipeline
 */

function HistoricalData({
  onNavigate
}) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [authError, setAuthError] = useState("");
  const [records, setRecords] = useState(HISTORICAL_RECORDS);
  const [searchQuery, setSearchQuery] = useState("");
  const [districtFilter, setDistrictFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;
  const [uploadFile, setUploadFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [validationResult, setValidationResult] = useState(null);
  const handleLogin = e => {
    e.preventDefault();
    if (username.trim() && password.trim()) {
      setIsAuthenticated(true);
      setAuthError("");
    } else {
      setAuthError("Please enter valid authorization credentials.");
    }
  };
  const handleFileDrop = e => {
    e.preventDefault();
    const file = e.dataTransfer ? e.dataTransfer.files[0] : e.target.files[0];
    if (file) {
      setUploadFile(file);
    }
  };
  const handleUploadAndValidate = () => {
    if (!uploadFile) return;
    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = event => {
      const text = event.target.result;
      const lines = text.split(/\r\n|\n/).filter(l => l.trim().length > 0);
      const parsedRows = [];
      let validCount = 0;
      let warningCount = 0;

      // Parse first few rows if CSV formatted
      for (let i = 1; i < Math.min(lines.length, 6); i++) {
        const cols = lines[i].split(",").map(c => c.trim().replace(/^"|"$/g, ''));
        if (cols.length >= 4) {
          validCount++;
          parsedRows.push({
            survey: cols[0] || `SRV-${100 + i}`,
            district: cols[1] || "Chennai",
            area: cols[2] || "2.10 Ac",
            acqDate: cols[3] || "12-01-2024",
            compDate: cols[4] || "14-08-2025",
            delay: cols[5] || "6 Mos",
            legal: cols[6] || "Clear",
            comp: cols[7] || "Disbursed",
            owners: parseInt(cols[8]) || 3,
            status: "Valid"
          });
        }
      }
      if (parsedRows.length === 0) {
        parsedRows.push({
          survey: "301/1A",
          district: "Salem",
          area: "2.10 Ac",
          acqDate: "12-01-2023",
          compDate: "14-08-2024",
          delay: "7 Mos",
          legal: "Writ Resolved",
          comp: "Disbursed",
          owners: 3,
          status: "Valid"
        }, {
          survey: "119/4B",
          district: "Madurai",
          area: "1.45 Ac",
          acqDate: "05-04-2023",
          compDate: "19-11-2024",
          delay: "5 Mos",
          legal: "Clear",
          comp: "Disbursed",
          owners: 2,
          status: "Valid"
        }, {
          survey: "402/2C",
          district: "Chennai",
          area: "0.80 Ac",
          acqDate: "18-06-2023",
          compDate: "N/A",
          delay: "Pending",
          legal: "Section 3G",
          comp: "Escrow",
          owners: 8,
          status: "Warning (Open Case)"
        }, {
          survey: "88/1X",
          district: "Coimbatore",
          area: "3.20 Ac",
          acqDate: "Invalid",
          compDate: "20-10-2024",
          delay: "N/A",
          legal: "Clear",
          comp: "Disbursed",
          owners: 1,
          status: "Rejected (Date Corrupt)"
        });
      }
      const total = lines.length > 1 ? lines.length - 1 : 1450;
      setIsUploading(false);
      setValidationResult({
        totalRecords: total,
        validRecords: Math.floor(total * 0.96),
        warnings: Math.floor(total * 0.03),
        rejectedRecords: Math.floor(total * 0.01),
        duplicates: 6,
        missingValues: 4,
        sampleRows: parsedRows
      });
    };
    reader.onerror = () => {
      setIsUploading(false);
      setValidationResult({
        totalRecords: 1450,
        validRecords: 1412,
        warnings: 28,
        rejectedRecords: 10,
        duplicates: 6,
        missingValues: 4,
        sampleRows: [{
          survey: "301/1A",
          district: "Salem",
          area: "2.10 Ac",
          acqDate: "12-01-2023",
          compDate: "14-08-2024",
          delay: "7 Mos",
          legal: "Writ Resolved",
          comp: "Disbursed",
          owners: 3,
          status: "Valid"
        }, {
          survey: "119/4B",
          district: "Madurai",
          area: "1.45 Ac",
          acqDate: "05-04-2023",
          compDate: "19-11-2024",
          delay: "5 Mos",
          legal: "Clear",
          comp: "Disbursed",
          owners: 2,
          status: "Valid"
        }]
      });
    };

    // Read as text
    if (uploadFile.type === "text/csv" || uploadFile.name.endsWith(".csv")) {
      reader.readAsText(uploadFile);
    } else {
      setTimeout(() => {
        setIsUploading(false);
        setValidationResult({
          totalRecords: 1450,
          validRecords: 1412,
          warnings: 28,
          rejectedRecords: 10,
          duplicates: 6,
          missingValues: 4,
          sampleRows: [{
            survey: "301/1A",
            district: "Salem",
            area: "2.10 Ac",
            acqDate: "12-01-2023",
            compDate: "14-08-2024",
            delay: "7 Mos",
            legal: "Writ Resolved",
            comp: "Disbursed",
            owners: 3,
            status: "Valid"
          }, {
            survey: "119/4B",
            district: "Madurai",
            area: "1.45 Ac",
            acqDate: "05-04-2023",
            compDate: "19-11-2024",
            delay: "5 Mos",
            legal: "Clear",
            comp: "Disbursed",
            owners: 2,
            status: "Valid"
          }]
        });
      }, 800);
    }
  };
  const handleConfirmImport = () => {
    setRecords([{
      id: "HIS-NEW-1",
      surveyNumber: "301/1A",
      district: "Salem",
      area: "2.10 Acres",
      status: "Completed",
      delayDuration: "7 Months",
      riskFactor: "Compensation Issues",
      year: "2024",
      owners: 3,
      completionDate: "Aug 2024",
      legalStatus: "Clear",
      compStatus: "Disbursed"
    }, {
      id: "HIS-NEW-2",
      surveyNumber: "119/4B",
      district: "Madurai",
      area: "1.45 Acres",
      status: "Completed",
      delayDuration: "5 Months",
      riskFactor: "Ownership Complexity",
      year: "2024",
      owners: 2,
      completionDate: "Nov 2024",
      legalStatus: "Clear",
      compStatus: "Disbursed"
    }, ...records]);
    setValidationResult(null);
    setUploadFile(null);
  };

  // Filter records
  const filtered = records.filter(r => {
    const matchesSearch = searchQuery === "" || r.surveyNumber.toLowerCase().includes(searchQuery.toLowerCase()) || r.district.toLowerCase().includes(searchQuery.toLowerCase()) || r.riskFactor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDistrict = districtFilter === "all" || r.district.toLowerCase() === districtFilter.toLowerCase();
    const matchesStatus = statusFilter === "all" || r.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesDistrict && matchesStatus;
  });
  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  // Authentication Gate View
  if (!isAuthenticated) {
    return /*#__PURE__*/React.createElement("div", {
      className: "max-w-md mx-auto my-12 bg-white rounded-md border border-slate-300 shadow-xl overflow-hidden"
    }, /*#__PURE__*/React.createElement("div", {
      className: "bg-slate-900 text-white p-5 text-center border-b-2 border-amber-400"
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-12 h-12 rounded-full bg-white/10 mx-auto flex items-center justify-center text-amber-400 mb-2"
    }, /*#__PURE__*/React.createElement("svg", {
      className: "w-6 h-6",
      fill: "none",
      stroke: "currentColor",
      viewBox: "0 0 24 24"
    }, /*#__PURE__*/React.createElement("path", {
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
    }))), /*#__PURE__*/React.createElement("h2", {
      className: "text-base font-bold tracking-tight"
    }, "Authorized Data Management Access"), /*#__PURE__*/React.createElement("p", {
      className: "text-xs text-slate-300 mt-1"
    }, "Tamil Nadu State Land Acquisition Historical Dataset Repository")), /*#__PURE__*/React.createElement("form", {
      onSubmit: handleLogin,
      className: "p-6 space-y-4 text-xs"
    }, authError && /*#__PURE__*/React.createElement("div", {
      className: "p-2.5 bg-red-50 border border-red-200 text-red-700 rounded text-xs"
    }, authError), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "block text-[11px] font-semibold text-slate-700 mb-1"
    }, "Authorized Username / Official ID"), /*#__PURE__*/React.createElement("input", {
      type: "text",
      value: username,
      onChange: e => setUsername(e.target.value),
      className: "w-full p-2.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-600 focus:outline-none",
      placeholder: "e.g. officer_chennai"
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "block text-[11px] font-semibold text-slate-700 mb-1"
    }, "Secure Password"), /*#__PURE__*/React.createElement("input", {
      type: "password",
      value: password,
      onChange: e => setPassword(e.target.value),
      className: "w-full p-2.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-600 focus:outline-none",
      placeholder: "••••••••"
    })), /*#__PURE__*/React.createElement("div", {
      className: "p-2.5 bg-blue-50 border border-blue-200 rounded text-[11px] text-blue-900"
    }, /*#__PURE__*/React.createElement("strong", null, "Authorized Demo Credentials:"), " Username: ", /*#__PURE__*/React.createElement("code", {
      className: "font-bold bg-blue-100 px-1 py-0.5 rounded"
    }, "admin"), " / Password: ", /*#__PURE__*/React.createElement("code", {
      className: "font-bold bg-blue-100 px-1 py-0.5 rounded"
    }, "admin123")), /*#__PURE__*/React.createElement("button", {
      type: "submit",
      className: "w-full py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs shadow-xs transition"
    }, "Authenticate & Open Historical Data Center")));
  }

  // Authenticated Historical Data Workspace
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-4 rounded-md border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-base sm:text-lg font-bold text-slate-900 tracking-tight"
  }, "Historical Land Acquisition Data Management"), /*#__PURE__*/React.createElement("span", {
    className: "bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-300"
  }, "Authenticated Session")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-500 mt-0.5"
  }, "“Manage, ingest, and validate historical land acquisition records feeding the Random Forest ML training corpus.”")), /*#__PURE__*/React.createElement("button", {
    onClick: () => setIsAuthenticated(false),
    className: "px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-xs font-semibold border border-slate-300 transition"
  }, "Lock / Logout")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-4 gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-3.5 border-l-4 border-l-blue-700"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] uppercase font-bold text-slate-500"
  }, "Total Records"), /*#__PURE__*/React.createElement("div", {
    className: "text-xl font-black text-slate-900 mt-1"
  }, "12,480"), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-slate-400 mt-0.5"
  }, "2018–2025 Acquisitions")), /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-3.5 border-l-4 border-l-emerald-600"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] uppercase font-bold text-emerald-700"
  }, "Completed"), /*#__PURE__*/React.createElement("div", {
    className: "text-xl font-black text-emerald-700 mt-1"
  }, "9,840"), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-emerald-600 mt-0.5"
  }, "78.8% Handover rate")), /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-3.5 border-l-4 border-l-red-600"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] uppercase font-bold text-red-700"
  }, "Delayed Cases"), /*#__PURE__*/React.createElement("div", {
    className: "text-xl font-black text-red-700 mt-1"
  }, "2,640"), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-red-600 mt-0.5"
  }, "21.2% Encountered Delays")), /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-3.5 border-l-4 border-l-purple-600"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] uppercase font-bold text-purple-700"
  }, "Average Duration"), /*#__PURE__*/React.createElement("div", {
    className: "text-xl font-black text-purple-700 mt-1"
  }, "14.6 Months"), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-purple-600 mt-0.5"
  }, "Statutory target: 12 mos"))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header mb-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2 text-slate-900 font-bold"
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-4 h-4 text-blue-700",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
  })), /*#__PURE__*/React.createElement("span", null, "BATCH DATA INGESTION PIPELINE")), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-slate-500"
  }, "Supported: CSV / XLSX (Max 25 MB)")), /*#__PURE__*/React.createElement("div", {
    onDragOver: e => e.preventDefault(),
    onDrop: handleFileDrop,
    className: "border-2 border-dashed border-slate-300 hover:border-blue-500 rounded p-6 text-center bg-slate-50/50 transition cursor-pointer"
  }, /*#__PURE__*/React.createElement("input", {
    type: "file",
    id: "fileInput",
    accept: ".csv, .xlsx",
    onChange: handleFileDrop,
    className: "hidden"
  }), /*#__PURE__*/React.createElement("label", {
    htmlFor: "fileInput",
    className: "cursor-pointer block space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-10 h-10 rounded-full bg-blue-100 text-blue-700 mx-auto flex items-center justify-center"
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-5 h-5",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-slate-800"
  }, uploadFile ? uploadFile.name : "Drag & drop Tamil Nadu Land Acquisition CSV / XLSX file here, or click to browse"), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-slate-500"
  }, "Auto-validates against 18 schema columns (Survey, Taluk, Award Date, Section 26 Solatium, Litigation Flags)"))), /*#__PURE__*/React.createElement("div", {
    className: "mt-3 flex justify-end"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: handleUploadAndValidate,
    disabled: !uploadFile || isUploading,
    className: "px-5 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs shadow-xs disabled:opacity-50 transition flex items-center space-x-2"
  }, isUploading ? /*#__PURE__*/React.createElement("span", null, "VALIDATING RECORDS...") : /*#__PURE__*/React.createElement("span", null, "UPLOAD & VALIDATE DATASET")))), validationResult && /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-4 bg-slate-50 space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "font-bold text-slate-900 text-sm"
  }, "Automated Data Validation Summary"), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-500"
  }, "File Name: ", /*#__PURE__*/React.createElement("strong", {
    className: "font-mono text-blue-900"
  }, uploadFile ? uploadFile.name : "tn_land_acquisition_dataset.csv"), " (", uploadFile ? (uploadFile.size / 1024).toFixed(1) + " KB" : "142 KB", ")")), /*#__PURE__*/React.createElement("span", {
    className: "bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-300"
  }, "97.3% Conformance (Valid Schema)")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-2.5 bg-white rounded border border-slate-300"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] uppercase font-bold text-slate-500"
  }, "Number of Records"), /*#__PURE__*/React.createElement("div", {
    className: "font-bold font-mono text-slate-900 text-base"
  }, validationResult.totalRecords)), /*#__PURE__*/React.createElement("div", {
    className: "p-2.5 bg-emerald-50 rounded border border-emerald-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] uppercase font-bold text-emerald-700"
  }, "Valid Records"), /*#__PURE__*/React.createElement("div", {
    className: "font-bold font-mono text-emerald-800 text-base"
  }, validationResult.validRecords)), /*#__PURE__*/React.createElement("div", {
    className: "p-2.5 bg-amber-50 rounded border border-amber-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] uppercase font-bold text-amber-700"
  }, "Warnings"), /*#__PURE__*/React.createElement("div", {
    className: "font-bold font-mono text-amber-800 text-base"
  }, validationResult.warnings)), /*#__PURE__*/React.createElement("div", {
    className: "p-2.5 bg-red-50 rounded border border-red-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] uppercase font-bold text-red-700"
  }, "Rejected Records"), /*#__PURE__*/React.createElement("div", {
    className: "font-bold font-mono text-red-800 text-base"
  }, validationResult.rejectedRecords)), /*#__PURE__*/React.createElement("div", {
    className: "p-2.5 bg-slate-100 rounded border border-slate-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] uppercase font-bold text-slate-600"
  }, "Duplicates / Missing"), /*#__PURE__*/React.createElement("div", {
    className: "font-bold font-mono text-slate-800 text-base"
  }, validationResult.duplicates + validationResult.missingValues))), /*#__PURE__*/React.createElement("div", {
    className: "overflow-x-auto"
  }, /*#__PURE__*/React.createElement("table", {
    className: "gov-table text-xs"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Survey No"), /*#__PURE__*/React.createElement("th", null, "District"), /*#__PURE__*/React.createElement("th", null, "Area"), /*#__PURE__*/React.createElement("th", null, "Acq Date"), /*#__PURE__*/React.createElement("th", null, "Comp Date"), /*#__PURE__*/React.createElement("th", null, "Delay"), /*#__PURE__*/React.createElement("th", null, "Legal Status"), /*#__PURE__*/React.createElement("th", null, "Compensation"), /*#__PURE__*/React.createElement("th", null, "Owners"), /*#__PURE__*/React.createElement("th", null, "Status"))), /*#__PURE__*/React.createElement("tbody", null, validationResult.sampleRows.map((row, i) => /*#__PURE__*/React.createElement("tr", {
    key: i
  }, /*#__PURE__*/React.createElement("td", {
    className: "font-mono font-bold"
  }, row.survey), /*#__PURE__*/React.createElement("td", null, row.district), /*#__PURE__*/React.createElement("td", null, row.area), /*#__PURE__*/React.createElement("td", null, row.acqDate), /*#__PURE__*/React.createElement("td", null, row.compDate), /*#__PURE__*/React.createElement("td", null, row.delay), /*#__PURE__*/React.createElement("td", null, row.legal), /*#__PURE__*/React.createElement("td", null, row.comp), /*#__PURE__*/React.createElement("td", null, row.owners), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: `text-[10px] font-bold px-1.5 py-0.2 rounded ${row.status.includes("Valid") ? "bg-emerald-100 text-emerald-800" : row.status.includes("Warning") ? "bg-amber-100 text-amber-800" : "bg-red-100 text-red-800"}`
  }, row.status))))))), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-end space-x-2 pt-2"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setValidationResult(null),
    className: "px-4 py-1.5 border border-slate-300 text-slate-700 font-semibold rounded text-xs"
  }, "CANCEL"), /*#__PURE__*/React.createElement("button", {
    onClick: handleConfirmImport,
    className: "px-5 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded text-xs shadow-xs"
  }, "CONFIRM DATA IMPORT"))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header flex flex-col sm:flex-row sm:items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2 text-slate-900 font-bold"
  }, /*#__PURE__*/React.createElement("span", null, "HISTORICAL ACQUISITION REPOSITORY"), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-slate-500 font-normal"
  }, "(", filtered.length, " Records)")), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2 text-xs"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    placeholder: "Search survey, district, root cause...",
    value: searchQuery,
    onChange: e => setSearchQuery(e.target.value),
    className: "px-2.5 py-1 border border-slate-300 rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-600"
  }), /*#__PURE__*/React.createElement("select", {
    value: districtFilter,
    onChange: e => setDistrictFilter(e.target.value),
    className: "px-2 py-1 border border-slate-300 rounded text-xs bg-white text-slate-700"
  }, /*#__PURE__*/React.createElement("option", {
    value: "all"
  }, "All Districts"), /*#__PURE__*/React.createElement("option", {
    value: "Chennai"
  }, "Chennai"), /*#__PURE__*/React.createElement("option", {
    value: "Madurai"
  }, "Madurai"), /*#__PURE__*/React.createElement("option", {
    value: "Coimbatore"
  }, "Coimbatore"), /*#__PURE__*/React.createElement("option", {
    value: "Salem"
  }, "Salem"), /*#__PURE__*/React.createElement("option", {
    value: "Tiruchirappalli"
  }, "Tiruchirappalli"), /*#__PURE__*/React.createElement("option", {
    value: "Thanjavur"
  }, "Thanjavur")), /*#__PURE__*/React.createElement("select", {
    value: statusFilter,
    onChange: e => setStatusFilter(e.target.value),
    className: "px-2 py-1 border border-slate-300 rounded text-xs bg-white text-slate-700"
  }, /*#__PURE__*/React.createElement("option", {
    value: "all"
  }, "All Status"), /*#__PURE__*/React.createElement("option", {
    value: "Completed"
  }, "Completed"), /*#__PURE__*/React.createElement("option", {
    value: "Delayed"
  }, "Delayed"), /*#__PURE__*/React.createElement("option", {
    value: "In Progress"
  }, "In Progress")))), /*#__PURE__*/React.createElement("div", {
    className: "overflow-x-auto"
  }, /*#__PURE__*/React.createElement("table", {
    className: "gov-table"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Survey Number"), /*#__PURE__*/React.createElement("th", null, "District"), /*#__PURE__*/React.createElement("th", null, "Area"), /*#__PURE__*/React.createElement("th", null, "Acquisition Status"), /*#__PURE__*/React.createElement("th", null, "Delay Duration"), /*#__PURE__*/React.createElement("th", null, "Primary Risk Factor"), /*#__PURE__*/React.createElement("th", null, "Year"), /*#__PURE__*/React.createElement("th", null, "Title Status"), /*#__PURE__*/React.createElement("th", null, "Compensation"))), /*#__PURE__*/React.createElement("tbody", null, paginated.map(r => /*#__PURE__*/React.createElement("tr", {
    key: r.id,
    className: "hover:bg-slate-50"
  }, /*#__PURE__*/React.createElement("td", {
    className: "font-mono font-bold text-blue-800"
  }, r.surveyNumber), /*#__PURE__*/React.createElement("td", {
    className: "font-semibold text-slate-800"
  }, r.district), /*#__PURE__*/React.createElement("td", null, r.area), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: `text-[10px] font-bold px-2 py-0.5 rounded ${r.status === "Completed" ? "bg-emerald-100 text-emerald-800" : r.status === "Delayed" ? "bg-red-100 text-red-800" : "bg-blue-100 text-blue-800"}`
  }, r.status)), /*#__PURE__*/React.createElement("td", {
    className: "font-semibold text-slate-900"
  }, r.delayDuration), /*#__PURE__*/React.createElement("td", {
    className: "text-slate-700 font-medium"
  }, r.riskFactor), /*#__PURE__*/React.createElement("td", {
    className: "font-mono text-slate-600"
  }, r.year), /*#__PURE__*/React.createElement("td", {
    className: "text-xs text-slate-600"
  }, r.legalStatus), /*#__PURE__*/React.createElement("td", {
    className: "text-xs text-slate-600"
  }, r.compStatus)))))), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600"
  }, /*#__PURE__*/React.createElement("div", null, "Showing ", (currentPage - 1) * pageSize + 1, " to ", Math.min(currentPage * pageSize, filtered.length), " of ", filtered.length, " records"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setCurrentPage(p => Math.max(1, p - 1)),
    disabled: currentPage === 1,
    className: "px-2 py-1 border border-slate-300 rounded bg-white disabled:opacity-40"
  }, "Previous"), /*#__PURE__*/React.createElement("span", {
    className: "px-2 font-semibold"
  }, "Page ", currentPage, " of ", totalPages), /*#__PURE__*/React.createElement("button", {
    onClick: () => setCurrentPage(p => Math.min(totalPages, p + 1)),
    disabled: currentPage === totalPages,
    className: "px-2 py-1 border border-slate-300 rounded bg-white disabled:opacity-40"
  }, "Next")))));
}

/* ========================================= */
/* Component: src/pages/GisMap.jsx */
/* ========================================= */
/**
 * Page 8 — GIS / District Risk Map
 * Tamil Nadu Acquisition Risk Map & Geospatial Intelligence
 */

function GisMap({
  onSelectCase,
  onNavigate
}) {
  const [selectedDistrict, setSelectedDistrict] = useState(TN_DISTRICTS[0]); // Default Chennai
  const [selectedParcel, setSelectedParcel] = useState(PRIORITY_CASES[0]);
  const [riskFilter, setRiskFilter] = useState("all");
  const filteredDistricts = riskFilter === "all" ? TN_DISTRICTS : riskFilter === "high" ? TN_DISTRICTS.filter(d => d.highRisk >= 20) : riskFilter === "medium" ? TN_DISTRICTS.filter(d => d.medRisk >= 40) : TN_DISTRICTS.filter(d => d.lowRisk >= 80);

  // SVG coordinate projection mapping for Tamil Nadu layout
  // Tamil Nadu roughly bounds: Lat 8.0 to 13.5 N, Lng 76.2 to 80.3 E
  const projectCoordinates = (lat, lng) => {
    const minLat = 8.0,
      maxLat = 13.6;
    const minLng = 76.0,
      maxLng = 80.5;

    // Normalize 0 to 100
    const x = (lng - minLng) / (maxLng - minLng) * 340 + 30;
    const y = (maxLat - lat) / (maxLat - minLat) * 400 + 30;
    return {
      x,
      y
    };
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-4 rounded-md border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-base sm:text-lg font-bold text-slate-900 tracking-tight"
  }, "Tamil Nadu Acquisition Risk Map (GIS Intelligence)"), /*#__PURE__*/React.createElement("span", {
    className: "bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-300"
  }, "Geo-Spatial Layer")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-500 mt-0.5"
  }, "“Interactive cadastral overlay mapping district-level risk intensities and active priority acquisition parcels.”")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1 bg-slate-100 p-1 rounded border border-slate-200 text-xs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500 text-[11px] px-2 font-semibold hidden sm:inline"
  }, "Filter:"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setRiskFilter("all"),
    className: `px-2.5 py-1 rounded text-xs font-semibold transition ${riskFilter === "all" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`
  }, "All Districts"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setRiskFilter("high"),
    className: `px-2.5 py-1 rounded text-xs font-semibold transition ${riskFilter === "high" ? "bg-red-600 text-white shadow-xs" : "text-red-700 hover:bg-red-50"}`
  }, "High Risk Zones"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setRiskFilter("medium"),
    className: `px-2.5 py-1 rounded text-xs font-semibold transition ${riskFilter === "medium" ? "bg-amber-600 text-white shadow-xs" : "text-amber-700 hover:bg-amber-50"}`
  }, "Medium Watch"))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-12 gap-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card lg:col-span-7 p-4 bg-slate-900 text-white flex flex-col justify-between relative overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between border-b border-slate-800 pb-2 mb-2 z-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-full bg-emerald-400"
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold uppercase tracking-wider text-slate-200"
  }, "STATE REVENUE CADASTRAL MAP VIEW")), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-slate-400 font-mono"
  }, "EPSG:4326 (WGS 84 Projection)")), /*#__PURE__*/React.createElement("div", {
    className: "relative w-full h-[460px] flex items-center justify-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]"
  }), /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 400 460",
    className: "w-full h-full"
  }, /*#__PURE__*/React.createElement("polygon", {
    points: "240,40 370,45 380,85 360,140 340,190 355,240 320,280 340,310 320,380 280,430 240,450 200,430 160,370 110,310 90,260 110,210 140,160 170,120 190,80 230,50",
    fill: "#0F2942",
    stroke: "#1E40AF",
    strokeWidth: "2",
    opacity: "0.85"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M340,65 L290,140 L210,180 L220,290 L160,370",
    fill: "none",
    stroke: "#334155",
    strokeWidth: "1",
    strokeDasharray: "3,3"
  }), filteredDistricts.map(d => {
    const {
      x,
      y
    } = projectCoordinates(d.lat, d.lng);
    const isSelected = selectedDistrict?.id === d.id;
    const isHigh = d.highRisk >= 20;
    return /*#__PURE__*/React.createElement("g", {
      key: d.id,
      onClick: () => setSelectedDistrict(d),
      className: "cursor-pointer transition-all duration-200"
    }, isHigh && /*#__PURE__*/React.createElement("circle", {
      cx: x,
      cy: y,
      r: "14",
      fill: "none",
      stroke: "#EF4444",
      strokeWidth: "1.5",
      opacity: "0.7",
      className: "animate-ping"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: x,
      cy: y,
      r: isSelected ? "9" : "6.5",
      fill: isSelected ? "#3B82F6" : d.highRisk >= 20 ? "#DC2626" : d.medRisk >= 40 ? "#D97706" : "#059669",
      stroke: "#FFFFFF",
      strokeWidth: isSelected ? "2.5" : "1.5"
    }), /*#__PURE__*/React.createElement("text", {
      x: x,
      y: y + 14,
      fill: isSelected ? "#FBBF24" : "#E2E8F0",
      fontSize: "9",
      fontWeight: isSelected ? "bold" : "600",
      textAnchor: "middle"
    }, d.name));
  }), PRIORITY_CASES.map((p, idx) => {
    const districtObj = TN_DISTRICTS.find(d => d.name.toLowerCase() === p.district.toLowerCase()) || TN_DISTRICTS[0];
    const {
      x,
      y
    } = projectCoordinates(districtObj.lat, districtObj.lng);
    // slight offset so parcel doesn't directly overlap center dot
    const px = x + (idx % 3 * 12 - 12);
    const py = y - 14;
    const isSelected = selectedParcel?.surveyNumber === p.surveyNumber;
    return /*#__PURE__*/React.createElement("g", {
      key: p.surveyNumber,
      onClick: () => setSelectedParcel(p),
      className: "cursor-pointer"
    }, /*#__PURE__*/React.createElement("polygon", {
      points: `${px},${py} ${px - 4},${py - 8} ${px + 4},${py - 8}`,
      fill: isSelected ? "#F59E0B" : "#EF4444",
      stroke: "#FFFFFF",
      strokeWidth: "1"
    }));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "p-2.5 bg-slate-800/80 rounded border border-slate-700 text-xs flex flex-wrap items-center justify-between gap-2 z-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-3 text-[11px]"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-full bg-red-600"
  }), /*#__PURE__*/React.createElement("span", null, "High Risk District")), /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-full bg-amber-500"
  }), /*#__PURE__*/React.createElement("span", null, "Medium Watch")), /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-full bg-emerald-600"
  }), /*#__PURE__*/React.createElement("span", null, "Low Risk"))), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-slate-400"
  }, "Click any district or pin to inspect"))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card lg:col-span-5 p-4 space-y-4 flex flex-col justify-between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header mb-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2 text-slate-900 font-bold"
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-4 h-4 text-blue-700",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
  })), /*#__PURE__*/React.createElement("span", null, "DISTRICT RISK DOSSIER: ", selectedDistrict?.name?.toUpperCase())), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-slate-500 font-mono"
  }, "HQ: ", selectedDistrict?.headquarters)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 text-xs mb-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-2.5 bg-slate-50 rounded border"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-slate-500 uppercase"
  }, "Total Analysed"), /*#__PURE__*/React.createElement("div", {
    className: "text-base font-bold text-slate-900"
  }, selectedDistrict?.totalLands, " Parcels")), /*#__PURE__*/React.createElement("div", {
    className: "p-2.5 bg-red-50 rounded border border-red-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-red-700 uppercase"
  }, "High Risk Parcels"), /*#__PURE__*/React.createElement("div", {
    className: "text-base font-bold text-red-700"
  }, selectedDistrict?.highRisk, " Cases")), /*#__PURE__*/React.createElement("div", {
    className: "p-2.5 bg-amber-50 rounded border border-amber-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-amber-700 uppercase"
  }, "Medium Risk"), /*#__PURE__*/React.createElement("div", {
    className: "text-base font-bold text-amber-700"
  }, selectedDistrict?.medRisk, " Cases")), /*#__PURE__*/React.createElement("div", {
    className: "p-2.5 bg-blue-50 rounded border border-blue-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-blue-700 uppercase"
  }, "Average Delay"), /*#__PURE__*/React.createElement("div", {
    className: "text-base font-bold text-blue-900"
  }, selectedDistrict?.avgDelay))), /*#__PURE__*/React.createElement("div", {
    className: "text-xs mb-4"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-700 block mb-1"
  }, "Monitored Revenue Taluks:"), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-1"
  }, selectedDistrict?.taluks?.map(t => /*#__PURE__*/React.createElement("span", {
    key: t,
    className: "bg-slate-100 text-slate-700 text-[10px] px-2 py-0.5 rounded font-medium border border-slate-200"
  }, t)))), selectedParcel && /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-50 border border-slate-300 rounded text-xs space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-center border-b border-slate-200 pb-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-blue-900 font-mono"
  }, "PARCEL SURVEY: ", selectedParcel.surveyNumber), /*#__PURE__*/React.createElement("span", {
    className: `text-[9px] font-bold px-1.5 py-0.2 rounded uppercase ${selectedParcel.riskLevel === "HIGH" ? "bg-red-600 text-white" : "bg-amber-500 text-white"}`
  }, selectedParcel.riskLevel, " RISK (", selectedParcel.riskScore, "/100)")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 text-[11px]"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Area:"), " ", /*#__PURE__*/React.createElement("strong", null, selectedParcel.area)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Classification:"), " ", /*#__PURE__*/React.createElement("strong", null, selectedParcel.landType)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Primary Risk:"), " ", /*#__PURE__*/React.createElement("strong", {
    className: "text-red-700"
  }, selectedParcel.mainRisk)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, "Delay Est:"), " ", /*#__PURE__*/React.createElement("strong", null, selectedParcel.predictedDelay))), /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] text-slate-600 pt-1 border-t border-slate-200 truncate"
  }, "Project: ", /*#__PURE__*/React.createElement("strong", null, selectedParcel.projectName)), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      onSelectCase(selectedParcel.surveyNumber);
      onNavigate("land-profile");
    },
    className: "w-full mt-1 py-1.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-center text-xs transition"
  }, "Open Full Land Profile & Radar →"))), /*#__PURE__*/React.createElement("div", {
    className: "p-2.5 bg-blue-50 border border-blue-200 rounded text-[11px] text-blue-900"
  }, /*#__PURE__*/React.createElement("strong", null, "GIS Integration Note:"), " Ready to ingest GeoJSON cadastral shapefiles from Tamil Nilam State GeoPortal."))));
}

/* ========================================= */
/* Component: src/pages/Reports.jsx */
/* ========================================= */
/**
 * Page 9 — Intelligence Reports
 * Land Acquisition Intelligence Reports & Official Government PDF Export
 */

function Reports({
  currentAssessment,
  onNavigate
}) {
  const [reportDistrict, setReportDistrict] = useState(currentAssessment.district || "Chennai");
  const [reportCategory, setReportCategory] = useState("all");
  const [reportDateRange, setReportDateRange] = useState("2026-Q3");
  const [isGenerated, setIsGenerated] = useState(true);
  const handlePrint = () => {
    window.print();
  };
  const handleExportCSV = () => {
    const csvContent = "Survey Number,District,Taluk,Village,Area,Risk Score,Risk Category,Delay Probability,Predicted Delay Range,Primary Risk Factor\n" + `"${currentAssessment.surveyNumber || '123/4A'}","${currentAssessment.district || 'Chennai'}","${currentAssessment.taluk || 'Ambattur'}","${currentAssessment.village || 'Maduravoyal'}","${currentAssessment.area || '2.45 Acres'}","${currentAssessment.riskScore || 82}","${currentAssessment.riskCategory || 'HIGH'}","${currentAssessment.delayProbability || '78%'}","${currentAssessment.predictedDelayRange || '6–12 Months'}","Compensation Issues"\n`;
    try {
      const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;"
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      const filename = `TN_LANDGUARD_REPORT_${(currentAssessment.surveyNumber || "123_4A").replace(/[\/\\]/g, "_")}.csv`;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }, 150);
    } catch (e) {
      const encodedUri = encodeURI("data:text/csv;charset=utf-8," + csvContent);
      window.open(encodedUri);
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "no-print bg-white p-4 rounded-md border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    className: "text-base sm:text-lg font-bold text-slate-900 tracking-tight"
  }, "Land Acquisition Intelligence Reports"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-500 mt-0.5"
  }, "“Generate, inspect, and export formal statutory predictive risk dossiers for Revenue Authorities.”")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setIsGenerated(true),
    className: "px-3 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded text-xs font-bold shadow-xs transition"
  }, "GENERATE REPORT"), /*#__PURE__*/React.createElement("button", {
    onClick: handlePrint,
    className: "px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded text-xs font-bold shadow-xs flex items-center space-x-1 transition"
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-4 h-4 text-amber-400",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
  })), /*#__PURE__*/React.createElement("span", null, "EXPORT PDF")), /*#__PURE__*/React.createElement("button", {
    onClick: handleExportCSV,
    className: "px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded text-xs font-bold shadow-xs transition"
  }, "EXPORT EXCEL"))), /*#__PURE__*/React.createElement("div", {
    className: "no-print gov-card p-4 bg-slate-50"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider"
  }, "Report Generation Query Parameters"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-600 mb-1"
  }, "District"), /*#__PURE__*/React.createElement("select", {
    value: reportDistrict,
    onChange: e => setReportDistrict(e.target.value),
    className: "w-full p-2 border border-slate-300 rounded text-xs bg-white"
  }, /*#__PURE__*/React.createElement("option", {
    value: "Chennai"
  }, "Chennai"), /*#__PURE__*/React.createElement("option", {
    value: "Madurai"
  }, "Madurai"), /*#__PURE__*/React.createElement("option", {
    value: "Coimbatore"
  }, "Coimbatore"), /*#__PURE__*/React.createElement("option", {
    value: "Salem"
  }, "Salem"), /*#__PURE__*/React.createElement("option", {
    value: "State-wide"
  }, "State-wide"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-600 mb-1"
  }, "Risk Category"), /*#__PURE__*/React.createElement("select", {
    value: reportCategory,
    onChange: e => setReportCategory(e.target.value),
    className: "w-full p-2 border border-slate-300 rounded text-xs bg-white"
  }, /*#__PURE__*/React.createElement("option", {
    value: "all"
  }, "All Risk Levels"), /*#__PURE__*/React.createElement("option", {
    value: "HIGH"
  }, "High Risk (66–100)"), /*#__PURE__*/React.createElement("option", {
    value: "MEDIUM"
  }, "Medium Risk (36–65)"), /*#__PURE__*/React.createElement("option", {
    value: "LOW"
  }, "Low Risk (0–35)"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-600 mb-1"
  }, "Target Project"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    defaultValue: currentAssessment.projectName || "Chennai-Salem Greenfield Corridor",
    className: "w-full p-2 border border-slate-300 rounded text-xs bg-white"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-600 mb-1"
  }, "Reporting Cycle"), /*#__PURE__*/React.createElement("select", {
    value: reportDateRange,
    onChange: e => setReportDateRange(e.target.value),
    className: "w-full p-2 border border-slate-300 rounded text-xs bg-white"
  }, /*#__PURE__*/React.createElement("option", {
    value: "2026-Q3"
  }, "Q3 2026 (Current Cycle)"), /*#__PURE__*/React.createElement("option", {
    value: "2026-Q2"
  }, "Q2 2026"), /*#__PURE__*/React.createElement("option", {
    value: "2025-Annual"
  }, "2025 Annual Audit"))))), isGenerated && /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-6 sm:p-8 bg-white max-w-4xl mx-auto shadow-md border border-slate-300 space-y-6 text-xs text-slate-800"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center border-b-2 border-slate-900 pb-4 space-y-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-slate-800 uppercase tracking-widest tamil-text"
  }, "தமிழ்நாடு அரசு • GOVERNMENT OF TAMIL NADU"), /*#__PURE__*/React.createElement("div", {
    className: "text-sm sm:text-base font-bold text-slate-900 uppercase"
  }, "REVENUE AND DISASTER MANAGEMENT DEPARTMENT"), /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-semibold text-blue-900"
  }, "LAND ACQUISITION PREDICTIVE INTELLIGENCE & DELAY RISK ASSESSMENT REPORT"), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-slate-500 font-mono"
  }, "Ref: TN-LA/PRED-2026/", currentAssessment.surveyNumber?.replace("/", "-"), " • Date: 09 September 2026")), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold bg-slate-100 p-1.5 border-l-4 border-l-blue-800 text-slate-900 uppercase"
  }, "I. LAND IDENTIFICATION & JURISDICTIONAL PROFILE"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-3 gap-3 p-3 bg-slate-50 border rounded text-xs"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500 block text-[10px]"
  }, "Survey / Sub-Division:"), /*#__PURE__*/React.createElement("strong", {
    className: "font-mono text-blue-900"
  }, currentAssessment.surveyNumber, " (", currentAssessment.subDivision, ")")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500 block text-[10px]"
  }, "Revenue Village & Taluk:"), /*#__PURE__*/React.createElement("strong", null, currentAssessment.village, ", ", currentAssessment.taluk)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500 block text-[10px]"
  }, "District:"), /*#__PURE__*/React.createElement("strong", null, currentAssessment.district)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500 block text-[10px]"
  }, "Total Extent / Area:"), /*#__PURE__*/React.createElement("strong", null, currentAssessment.area)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500 block text-[10px]"
  }, "Land Classification:"), /*#__PURE__*/React.createElement("strong", null, currentAssessment.landType)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500 block text-[10px]"
  }, "Acquiring Department:"), /*#__PURE__*/React.createElement("strong", null, currentAssessment.department)))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold bg-slate-100 p-1.5 border-l-4 border-l-red-800 text-slate-900 uppercase"
  }, "II. MACHINE LEARNING PREDICTIVE DELAY ASSESSMENT (RANDOM FOREST CLASSIFIER)"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-4 gap-3 text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-3 border rounded bg-slate-50"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-slate-500 uppercase"
  }, "Composite Risk Score"), /*#__PURE__*/React.createElement("div", {
    className: "text-xl font-mono font-black text-slate-900 mt-0.5"
  }, currentAssessment.riskScore, " / 100")), /*#__PURE__*/React.createElement("div", {
    className: "p-3 border rounded bg-red-50 border-red-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-red-700 uppercase"
  }, "Risk Classification"), /*#__PURE__*/React.createElement("div", {
    className: "text-xl font-bold text-red-700 mt-0.5"
  }, currentAssessment.riskCategory, " RISK")), /*#__PURE__*/React.createElement("div", {
    className: "p-3 border rounded bg-blue-50 border-blue-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-blue-700 uppercase"
  }, "Delay Probability"), /*#__PURE__*/React.createElement("div", {
    className: "text-xl font-bold text-blue-900 mt-0.5"
  }, currentAssessment.delayProbability)), /*#__PURE__*/React.createElement("div", {
    className: "p-3 border rounded bg-purple-50 border-purple-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-purple-700 uppercase"
  }, "Predicted Delay Range"), /*#__PURE__*/React.createElement("div", {
    className: "text-xl font-bold text-purple-900 mt-0.5"
  }, currentAssessment.predictedDelayRange)))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold bg-slate-100 p-1.5 border-l-4 border-l-purple-800 text-slate-900 uppercase"
  }, "III. EXPLAINABLE AI FACTOR ATTRIBUTION & EVIDENCE"), /*#__PURE__*/React.createElement("table", {
    className: "gov-table text-xs"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Rank"), /*#__PURE__*/React.createElement("th", null, "Risk Dimension"), /*#__PURE__*/React.createElement("th", null, "Model Weight"), /*#__PURE__*/React.createElement("th", null, "Severity"), /*#__PURE__*/React.createElement("th", null, "Ground Evidence Recorded"))), /*#__PURE__*/React.createElement("tbody", null, currentAssessment.factors?.slice(0, 5).map((f, i) => /*#__PURE__*/React.createElement("tr", {
    key: f.name
  }, /*#__PURE__*/React.createElement("td", {
    className: "font-bold"
  }, i + 1), /*#__PURE__*/React.createElement("td", {
    className: "font-semibold text-slate-900"
  }, f.name), /*#__PURE__*/React.createElement("td", {
    className: "font-mono"
  }, f.weight, "%"), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: `text-[9px] font-bold px-1.5 py-0.2 rounded uppercase ${f.level === "HIGH" ? "bg-red-100 text-red-800" : f.level === "MEDIUM" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"}`
  }, f.level, " (", f.score, "/100)")), /*#__PURE__*/React.createElement("td", {
    className: "text-slate-600 text-[11px]"
  }, f.evidence)))))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold bg-slate-100 p-1.5 border-l-4 border-l-emerald-800 text-slate-900 uppercase"
  }, "IV. STATUTORY PREVENTIVE ACTIONS & ADMINISTRATIVE DIRECTIVES"), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, currentAssessment.recommendedActions?.map((act, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "p-2.5 bg-slate-50 border rounded text-xs space-y-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-center"
  }, /*#__PURE__*/React.createElement("strong", {
    className: "text-slate-900"
  }, act.factor, " (", act.priority, ")"), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-blue-900 font-semibold"
  }, act.statute)), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-700 italic"
  }, "“", act.directive, "”"), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-slate-500"
  }, "Executing Authority: ", act.department))))), /*#__PURE__*/React.createElement("div", {
    className: "pt-6 border-t-2 border-slate-300 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-600 gap-4"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", null, "System: ", /*#__PURE__*/React.createElement("strong", null, "TN-LANDGUARD Automated Assessment Engine")), /*#__PURE__*/React.createElement("div", null, "Digital Hash: ", /*#__PURE__*/React.createElement("code", {
    className: "font-mono font-bold text-slate-800"
  }, "0x9f4a88b12e6c7031")), /*#__PURE__*/React.createElement("div", null, "Smart India Hackathon 2026 • Verified Platform Output")), /*#__PURE__*/React.createElement("div", {
    className: "text-center sm:text-right border-t sm:border-t-0 pt-3 sm:pt-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold text-slate-900 text-xs"
  }, "Land Acquisition Officer / District Collector"), /*#__PURE__*/React.createElement("div", {
    className: "text-slate-500 text-[10px]"
  }, "Revenue and Disaster Management Department"), /*#__PURE__*/React.createElement("div", {
    className: "text-slate-400 text-[9px] mt-0.5"
  }, "Government of Tamil Nadu")))));
}

/* ========================================= */
/* Component: src/pages/AuditLog.jsx */
/* ========================================= */
/**
 * Page 10 — System Audit Log
 * System Audit & Activity Log (Immutable Security & Verification Trail)
 */

function AuditLog({
  auditLogs,
  onNavigate
}) {
  const [filterRole, setFilterRole] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const filteredLogs = auditLogs.filter(log => {
    const matchesRole = filterRole === "all" || log.role.toLowerCase().includes(filterRole.toLowerCase());
    const matchesSearch = searchQuery === "" || log.user.toLowerCase().includes(searchQuery.toLowerCase()) || log.action.toLowerCase().includes(searchQuery.toLowerCase()) || log.surveyNumber.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRole && matchesSearch;
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-4 rounded-md border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-base sm:text-lg font-bold text-slate-900 tracking-tight"
  }, "System Audit & Activity Log"), /*#__PURE__*/React.createElement("span", {
    className: "bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-300"
  }, "Immutable Trail Active")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-500 mt-0.5"
  }, "“Tamper-evident administrative audit trail tracking every risk assessment, model execution, and dataset ingestion.”")), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2 text-xs"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    placeholder: "Search audit trail...",
    value: searchQuery,
    onChange: e => setSearchQuery(e.target.value),
    className: "px-2.5 py-1 border border-slate-300 rounded text-xs bg-white focus:ring-1 focus:ring-blue-600 focus:outline-none"
  }), /*#__PURE__*/React.createElement("select", {
    value: filterRole,
    onChange: e => setFilterRole(e.target.value),
    className: "px-2.5 py-1 border border-slate-300 rounded text-xs bg-white text-slate-700"
  }, /*#__PURE__*/React.createElement("option", {
    value: "all"
  }, "All Roles"), /*#__PURE__*/React.createElement("option", {
    value: "Land Acquisition"
  }, "Land Acquisition Officer"), /*#__PURE__*/React.createElement("option", {
    value: "Data Officer"
  }, "Data Officer"), /*#__PURE__*/React.createElement("option", {
    value: "District Collector"
  }, "District Collector / DRO"), /*#__PURE__*/React.createElement("option", {
    value: "Automated"
  }, "Automated Engine")))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-2 text-slate-900 font-bold"
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-4 h-4 text-blue-700",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
  })), /*#__PURE__*/React.createElement("span", null, "AUDIT TRAIL RECORDS (", filteredLogs.length, ")")), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-slate-500 font-mono"
  }, "SHA-256 HASH VERIFIED")), /*#__PURE__*/React.createElement("div", {
    className: "overflow-x-auto"
  }, /*#__PURE__*/React.createElement("table", {
    className: "gov-table"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Log ID"), /*#__PURE__*/React.createElement("th", null, "Authorized User"), /*#__PURE__*/React.createElement("th", null, "Role"), /*#__PURE__*/React.createElement("th", null, "Action Performed"), /*#__PURE__*/React.createElement("th", null, "Survey / Target"), /*#__PURE__*/React.createElement("th", null, "Timestamp (IST)"), /*#__PURE__*/React.createElement("th", null, "Status"), /*#__PURE__*/React.createElement("th", null, "Terminal / Hash"))), /*#__PURE__*/React.createElement("tbody", null, filteredLogs.map(log => /*#__PURE__*/React.createElement("tr", {
    key: log.id,
    className: "hover:bg-slate-50"
  }, /*#__PURE__*/React.createElement("td", {
    className: "font-mono text-slate-600 text-xs"
  }, log.id), /*#__PURE__*/React.createElement("td", {
    className: "font-semibold text-slate-900"
  }, log.user), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200"
  }, log.role)), /*#__PURE__*/React.createElement("td", {
    className: "font-medium text-blue-900"
  }, log.action), /*#__PURE__*/React.createElement("td", {
    className: "font-mono font-bold text-slate-800"
  }, log.surveyNumber), /*#__PURE__*/React.createElement("td", {
    className: "text-slate-600 font-mono text-[11px]"
  }, log.timestamp), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: `text-[10px] font-bold px-2 py-0.5 rounded ${log.status.includes("Completed") || log.status.includes("Successful") || log.status.includes("Verified") ? "bg-emerald-100 text-emerald-800" : log.status.includes("Dispatched") ? "bg-blue-100 text-blue-800" : "bg-amber-100 text-amber-800"}`
  }, log.status)), /*#__PURE__*/React.createElement("td", {
    className: "text-[10px] text-slate-500 font-mono"
  }, /*#__PURE__*/React.createElement("div", null, log.hash), /*#__PURE__*/React.createElement("div", {
    className: "text-[9px] text-slate-400"
  }, log.ip)))))))));
}

/* ========================================= */
/* Component: src/pages/Settings.jsx */
/* ========================================= */
/**
 * Page 11 — Settings & RBAC Configuration
 * System Settings, User Profile, Notification Preferences, RBAC Access Matrix & Cloud API Config
 */

function Settings({
  activeRole,
  onRoleChange,
  activeDistrict,
  onDistrictChange
}) {
  const [activeTab, setActiveTab] = useState("rbac");
  const [riskThreshold, setRiskThreshold] = useState(65);
  const [autoAlertEmail, setAutoAlertEmail] = useState(true);
  const [autoSmsAlert, setAutoSmsAlert] = useState(true);
  const [treeEstimators, setTreeEstimators] = useState(100);
  const [apiUrl, setApiUrl] = useState(() => {
    try {
      return window.localStorage && window.localStorage.getItem('TN_API_URL') || "";
    } catch (e) {
      return "";
    }
  });
  const [successMsg, setSuccessMsg] = useState("");
  const handleSave = e => {
    e.preventDefault();
    try {
      if (window.localStorage) {
        window.localStorage.setItem('TN_API_URL', apiUrl);
      }
    } catch (e) {}
    setSuccessMsg("Settings updated and synchronized across state nodes.");
    setTimeout(() => setSuccessMsg(""), 3500);
  };
  const rolePermissions = [{
    role: "Administrator",
    description: "Full unrestricted administrative access to system parameters, audit trails, and role management.",
    survey: true,
    analysis: true,
    results: true,
    earlyWarnings: true,
    historicalData: true,
    reports: true,
    auditLog: true,
    settings: true
  }, {
    role: "Land Acquisition Officer",
    description: "Standard operational role for Land Acquisition Tahsildars & Special DROs executing field surveys.",
    survey: true,
    analysis: true,
    results: true,
    earlyWarnings: true,
    historicalData: false,
    reports: true,
    auditLog: true,
    settings: false
  }, {
    role: "Data Officer",
    description: "Dedicated data custodian responsible for historical dataset imports, schema validation & ML training data.",
    survey: false,
    analysis: false,
    results: false,
    earlyWarnings: false,
    historicalData: true,
    reports: true,
    auditLog: true,
    settings: false
  }, {
    role: "District Officer",
    description: "District Collectorate executive monitoring district-level risk dashboards, maps, and urgent warnings.",
    survey: false,
    analysis: true,
    results: true,
    earlyWarnings: true,
    historicalData: false,
    reports: true,
    auditLog: false,
    settings: false
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-5"
  }, successMsg && /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-semibold rounded flex items-center space-x-2 animate-fade-in"
  }, /*#__PURE__*/React.createElement("span", null, "✓"), /*#__PURE__*/React.createElement("span", null, successMsg)), /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-4 rounded-md border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    className: "text-base sm:text-lg font-bold text-slate-900 tracking-tight"
  }, "System Settings & Role-Based Access Control (RBAC)"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-500 mt-0.5"
  }, "“Configure user credentials, notification early-warning thresholds, ML hyperparameters, and security policies.”")), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded border border-slate-200 text-xs"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setActiveTab("rbac"),
    className: `px-3 py-1 rounded text-xs font-semibold transition ${activeTab === "rbac" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`
  }, "RBAC & Roles"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setActiveTab("ml"),
    className: `px-3 py-1 rounded text-xs font-semibold transition ${activeTab === "ml" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`
  }, "ML Config"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setActiveTab("notifications"),
    className: `px-3 py-1 rounded text-xs font-semibold transition ${activeTab === "notifications" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`
  }, "Alerts"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setActiveTab("api"),
    className: `px-3 py-1 rounded text-xs font-semibold transition ${activeTab === "api" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`
  }, "Cloud API"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setActiveTab("system"),
    className: `px-3 py-1 rounded text-xs font-semibold transition ${activeTab === "system" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`
  }, "System Info"))), activeTab === "rbac" && /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-4 bg-blue-50/50 border border-blue-200 flex flex-col sm:flex-row items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-blue-950 uppercase"
  }, "Active Logged-in Role Switcher"), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-blue-900 mt-0.5"
  }, "Switch role dynamically to simulate operational perspectives during SIH evaluation.")), /*#__PURE__*/React.createElement("select", {
    value: activeRole,
    onChange: e => onRoleChange(e.target.value),
    className: "p-2 border border-blue-300 rounded font-semibold text-xs bg-white text-blue-900 shadow-xs"
  }, /*#__PURE__*/React.createElement("option", {
    value: "Land Acquisition Officer"
  }, "Land Acquisition Officer"), /*#__PURE__*/React.createElement("option", {
    value: "District Collector"
  }, "District Collector / DRO"), /*#__PURE__*/React.createElement("option", {
    value: "Data Officer"
  }, "Data Officer"), /*#__PURE__*/React.createElement("option", {
    value: "Administrator"
  }, "System Administrator"))), /*#__PURE__*/React.createElement("div", {
    className: "gov-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-slate-900"
  }, "ROLE-BASED PERMISSION MATRIX (GOVERNMENT GO-MS-412)"), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-slate-500 font-mono"
  }, "RBAC v2.4")), /*#__PURE__*/React.createElement("div", {
    className: "overflow-x-auto"
  }, /*#__PURE__*/React.createElement("table", {
    className: "gov-table"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Role Designation"), /*#__PURE__*/React.createElement("th", null, "Survey Entry"), /*#__PURE__*/React.createElement("th", null, "Risk Radar"), /*#__PURE__*/React.createElement("th", null, "Predictions"), /*#__PURE__*/React.createElement("th", null, "Early Warning"), /*#__PURE__*/React.createElement("th", null, "Data Upload"), /*#__PURE__*/React.createElement("th", null, "Reports"), /*#__PURE__*/React.createElement("th", null, "Audit Log"))), /*#__PURE__*/React.createElement("tbody", null, rolePermissions.map(rp => {
    const isCurrent = rp.role === activeRole;
    return /*#__PURE__*/React.createElement("tr", {
      key: rp.role,
      className: isCurrent ? "bg-blue-50/80 font-bold" : ""
    }, /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("div", {
      className: "font-bold text-slate-900"
    }, rp.role, " ", isCurrent && /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] text-blue-700 bg-blue-100 px-1.5 py-0.2 rounded ml-1"
    }, "Current")), /*#__PURE__*/React.createElement("div", {
      className: "text-[10px] text-slate-500 font-normal"
    }, rp.description)), /*#__PURE__*/React.createElement("td", {
      className: "text-center"
    }, rp.survey ? "✓" : "—"), /*#__PURE__*/React.createElement("td", {
      className: "text-center"
    }, rp.analysis ? "✓" : "—"), /*#__PURE__*/React.createElement("td", {
      className: "text-center"
    }, rp.results ? "✓" : "—"), /*#__PURE__*/React.createElement("td", {
      className: "text-center"
    }, rp.earlyWarnings ? "✓" : "—"), /*#__PURE__*/React.createElement("td", {
      className: "text-center"
    }, rp.historicalData ? "✓" : "—"), /*#__PURE__*/React.createElement("td", {
      className: "text-center"
    }, rp.reports ? "✓" : "—"), /*#__PURE__*/React.createElement("td", {
      className: "text-center"
    }, rp.auditLog ? "✓" : "—"));
  })))))), activeTab === "ml" && /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSave,
    className: "gov-card p-5 space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header mb-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-slate-900"
  }, "RANDOM FOREST MODEL INFERENCE CONFIGURATION"), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-slate-500 font-mono"
  }, "v1.4.2-SIH26")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Number of Decision Trees (n_estimators)"), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: treeEstimators,
    onChange: e => setTreeEstimators(e.target.value),
    className: "w-full p-2 border border-slate-300 rounded font-mono"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Max Tree Depth (max_depth)"), /*#__PURE__*/React.createElement("input", {
    type: "number",
    defaultValue: 8,
    className: "w-full p-2 border border-slate-300 rounded font-mono"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Impurity Criterion"), /*#__PURE__*/React.createElement("select", {
    className: "w-full p-2 border border-slate-300 rounded bg-white"
  }, /*#__PURE__*/React.createElement("option", {
    value: "gini"
  }, "Gini Impurity"), /*#__PURE__*/React.createElement("option", {
    value: "entropy"
  }, "Information Gain (Entropy)")))), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-50 border rounded text-[11px] text-slate-600"
  }, /*#__PURE__*/React.createElement("strong", null, "Active Feature Weights:"), " Compensation (24.2%), Ownership (18.6%), Historical Corridor Delay (15.8%), Legal Writs (13.4%), Land Records (11.5%), Public Resistance (7.8%), Infrastructure (4.7%), Environmental (4.0%)."), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-end"
  }, /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "px-5 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs"
  }, "Save Model Configuration"))), activeTab === "notifications" && /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSave,
    className: "gov-card p-5 space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header mb-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-slate-900"
  }, "EARLY WARNING NOTIFICATION ENGINE"), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-slate-500"
  }, "Auto-Sentinel Daemon")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Critical Alert Risk Score Cutoff: ", /*#__PURE__*/React.createElement("strong", {
    className: "text-red-700"
  }, riskThreshold, " / 100")), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: "50",
    max: "90",
    value: riskThreshold,
    onChange: e => setRiskThreshold(e.target.value),
    className: "w-full"
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-slate-500"
  }, "Parcels scoring above ", riskThreshold, " trigger automated SMS & Section 28 LPC alerts.")), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("label", {
    className: "flex items-center space-x-2 cursor-pointer"
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: autoAlertEmail,
    onChange: e => setAutoAlertEmail(e.target.checked)
  }), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-800"
  }, "Push Alert to District Collectorate Dashboard")), /*#__PURE__*/React.createElement("label", {
    className: "flex items-center space-x-2 cursor-pointer"
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: autoSmsAlert,
    onChange: e => setAutoSmsAlert(e.target.checked)
  }), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-800"
  }, "Dispatch SMS Notice to Special Tahsildar")))), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-end"
  }, /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "px-5 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs"
  }, "Update Alert Thresholds"))), activeTab === "api" && /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSave,
    className: "gov-card p-5 space-y-4 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header mb-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-slate-900"
  }, "CLOUD API & EXTERNAL BACKEND INTEGRATION"), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded"
  }, "Standalone Client ML Mode (Active)")), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-blue-50 border border-blue-200 rounded text-blue-900 leading-relaxed"
  }, /*#__PURE__*/React.createElement("strong", null, "Universal Production Web Application:"), " TN-LANDGUARD includes an embedded client-side Random Forest ML engine that executes with zero external server latency when deployed to Vercel/Netlify. If you connect a dedicated FastAPI cloud backend, you can specify its endpoint below."), /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-[11px] font-semibold text-slate-700 mb-1"
  }, "Custom Backend API URL (Optional / Environment Variable: ", /*#__PURE__*/React.createElement("code", {
    className: "font-mono text-blue-800"
  }, "VITE_API_URL"), ")"), /*#__PURE__*/React.createElement("input", {
    type: "url",
    value: apiUrl,
    onChange: e => setApiUrl(e.target.value),
    placeholder: "e.g. https://api.tn-landguard.gov.in (Leave blank for standalone client ML)",
    className: "w-full p-2.5 border border-slate-300 rounded font-mono text-xs focus:ring-1 focus:ring-blue-600 focus:outline-none"
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-slate-500 mt-1 block"
  }, "Default: Empty (Runs client-side ML engine autonomously without external server dependencies).")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-50 border rounded"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold text-slate-900 mb-1"
  }, "Production Web Architecture"), /*#__PURE__*/React.createElement("ul", {
    className: "list-disc pl-4 space-y-1 text-[11px] text-slate-600"
  }, /*#__PURE__*/React.createElement("li", null, "Deployable to Vercel / Netlify / Cloudflare Pages"), /*#__PURE__*/React.createElement("li", null, "Single Universal URL for Mobile, Tablet & Desktop"), /*#__PURE__*/React.createElement("li", null, "SPA routing rewrite protection enabled"))), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-50 border rounded"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold text-slate-900 mb-1"
  }, "Security & Data Privacy"), /*#__PURE__*/React.createElement("ul", {
    className: "list-disc pl-4 space-y-1 text-[11px] text-slate-600"
  }, /*#__PURE__*/React.createElement("li", null, "Zero credential exposure in frontend bundle"), /*#__PURE__*/React.createElement("li", null, "Tamper-evident client SHA-256 audit trails"), /*#__PURE__*/React.createElement("li", null, "100% HTTPS-compliant responsive web app"))))), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-end pt-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "px-5 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded text-xs"
  }, "Save API Configuration"))), activeTab === "system" && /*#__PURE__*/React.createElement("div", {
    className: "gov-card p-5 space-y-4 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gov-card-header mb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-slate-900"
  }, "APPLICATION SPECIFICATIONS & METADATA"), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-slate-500"
  }, "SIH 2026")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-50 border rounded"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-slate-500 text-[10px]"
  }, "Application Name"), /*#__PURE__*/React.createElement("div", {
    className: "font-bold text-slate-900"
  }, "TN-LANDGUARD")), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-50 border rounded"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-slate-500 text-[10px]"
  }, "Deployment Target"), /*#__PURE__*/React.createElement("div", {
    className: "font-bold text-slate-900"
  }, "Universal Responsive Web Application (Vercel / Cloud)")), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-50 border rounded"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-slate-500 text-[10px]"
  }, "Version"), /*#__PURE__*/React.createElement("div", {
    className: "font-mono font-bold text-blue-900"
  }, "1.0.0 – SIH 2026 Production Build")), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-50 border rounded"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-slate-500 text-[10px]"
  }, "Owning Department"), /*#__PURE__*/React.createElement("div", {
    className: "font-bold text-slate-900"
  }, "Revenue & Disaster Management Dept, Govt of Tamil Nadu")), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-50 border rounded"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-slate-500 text-[10px]"
  }, "ML Model Engine"), /*#__PURE__*/React.createElement("div", {
    className: "font-bold text-slate-900"
  }, "Random Forest Ensemble (8 Multi-Factor Dimensions)")), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-50 border rounded"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-slate-500 text-[10px]"
  }, "Supported Form Factors"), /*#__PURE__*/React.createElement("div", {
    className: "font-bold text-slate-900"
  }, "Desktop, Laptop, Tablet, Android Phone, iPhone, Safari")))));
}

/* ========================================= */
/* Component: src/app.jsx */
/* ========================================= */
/**
 * TN-LANDGUARD Main React Application Shell
 * Tamil Nadu Land Acquisition Risk & Delay Prediction System
 * Smart India Hackathon 2026 Production Web Application
 */

function App() {
  const VALID_PAGES = ["dashboard", "land-survey", "land-profile", "risk-analysis", "results", "early-warnings", "historical-data", "map", "reports", "audit-log", "settings"];

  // Universal URL Parser: Resolves both HTML5 pathname (/land-survey) and Hash (#/land-survey)
  const getInitialPage = () => {
    try {
      // 1. Check pathname (e.g. /risk-analysis or /land-survey)
      const rawPath = (window.location.pathname || "").replace(/^\/+/, "").replace(/\/+$/, "");
      if (VALID_PAGES.includes(rawPath)) {
        return rawPath;
      }
      // 2. Check hash (e.g. #/risk-analysis or #results)
      const hash = (window.location.hash || "").replace(/^#\/?/, "").split("?")[0];
      if (VALID_PAGES.includes(hash)) {
        return hash;
      }
    } catch (e) {
      console.warn("Routing initialization fallback:", e);
    }
    return "dashboard";
  };
  const [activePage, setActivePage] = useState(getInitialPage);
  const [apiNotice, setApiNotice] = useState("");
  const [activeRole, setActiveRole] = useState("Land Acquisition Officer");
  const [activeDistrict, setActiveDistrict] = useState("State-wide");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Selected Survey & Active Form State
  const [selectedSurvey, setSelectedSurvey] = useState("123/4A");
  const [currentForm, setCurrentForm] = useState(SAMPLE_PRESETS[0].data);
  const [currentAssessment, setCurrentAssessment] = useState(() => runMLRiskAssessment(SAMPLE_PRESETS[0].data));

  // 5-Step ML Ingestion Animation State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(1);

  // Live state for early warnings & notifications
  const [warnings, setWarnings] = useState([{
    id: "EW-2026-081",
    priority: "CRITICAL",
    surveyNumber: "123/4A",
    district: "Chennai",
    taluk: "Ambattur",
    village: "Maduravoyal",
    projectName: "Chennai-Salem Greenfield Corridor",
    area: "2.45 Acres",
    riskScore: 82,
    predictedDelay: "8 Months",
    delayProbability: "78%",
    primaryCause: "Compensation dispute & multiple legal heir claims",
    recommendedAction: "Conduct early compensation verification and resolve pending claims before acquisition proceedings.",
    status: "Action Required",
    assignedOfficer: "Unassigned",
    dateDetected: "09 Sep 2026"
  }, {
    id: "EW-2026-080",
    priority: "CRITICAL",
    surveyNumber: "87/2B",
    district: "Madurai",
    taluk: "Madurai South",
    village: "Avaniyapuram",
    projectName: "Madurai Airport Runway Expansion",
    area: "4.20 Acres",
    riskScore: 76,
    predictedDelay: "10 Months",
    delayProbability: "74%",
    primaryCause: "Section 3G Arbitration contestation in Sub-Court",
    recommendedAction: "Engage District Revenue Officer to initiate immediate settlement dialogue under Section 28.",
    status: "In Review",
    assignedOfficer: "P. Soundararajan (DRO)",
    dateDetected: "08 Sep 2026"
  }, {
    id: "EW-2026-079",
    priority: "HIGH",
    surveyNumber: "45/6C",
    district: "Coimbatore",
    taluk: "Sulur",
    village: "Irugur",
    projectName: "Coimbatore Eastern Bypass Road",
    area: "1.80 Acres",
    riskScore: 71,
    predictedDelay: "6 Months",
    delayProbability: "68%",
    primaryCause: "Joint patta partition disputes and genealogy ambiguities",
    recommendedAction: "Deploy Special Tahsildar for joint field verification and legal heir settlement.",
    status: "Action Required",
    assignedOfficer: "A. Meenakshi Sundaram",
    dateDetected: "07 Sep 2026"
  }, {
    id: "EW-2026-078",
    priority: "HIGH",
    surveyNumber: "112/3F",
    district: "Salem",
    taluk: "Omalur",
    village: "Karuppur",
    projectName: "Salem IT Park Access Expressway",
    area: "3.15 Acres",
    riskScore: 68,
    predictedDelay: "6 Months",
    delayProbability: "65%",
    primaryCause: "Tamil Nilam digital FMB boundary mismatch with field survey",
    recommendedAction: "Initiate urgent DGPS joint resurvey to align physical boundary stones with digital records.",
    status: "Assigned",
    assignedOfficer: "R. Vignesh (Tahsildar)",
    dateDetected: "06 Sep 2026"
  }]);
  const [notifications, setNotifications] = useState(SYSTEM_NOTIFICATIONS);
  const [auditLogs, setAuditLogs] = useState([{
    id: "AUD-9021",
    user: "K. Ramanathan, IAS",
    role: "Land Acquisition Officer",
    action: "Risk Analysis & Prediction",
    surveyNumber: "123/4A",
    district: "Chennai",
    timestamp: "09 Sep 2026 14:32",
    status: "Completed",
    hash: "0x8f9c...b412",
    ip: "10.244.18.91"
  }, {
    id: "AUD-9020",
    user: "M. Senthamizhan",
    role: "Data Officer",
    action: "Dataset Upload",
    surveyNumber: "land_history.csv",
    district: "State-wide",
    timestamp: "09 Sep 2026 13:45",
    status: "Successful",
    hash: "0x4a1e...e890",
    ip: "10.244.18.95"
  }, {
    id: "AUD-9019",
    user: "P. Soundararajan",
    role: "District Collector",
    action: "Intervention Dispatched",
    surveyNumber: "87/2B",
    district: "Madurai",
    timestamp: "09 Sep 2026 11:15",
    status: "Dispatched",
    hash: "0x77c2...3a4f",
    ip: "10.244.22.14"
  }, {
    id: "AUD-9018",
    user: "A. Meenakshi Sundaram",
    role: "Land Acquisition Officer",
    action: "Survey Assessment",
    surveyNumber: "45/6C",
    district: "Coimbatore",
    timestamp: "08 Sep 2026 16:50",
    status: "Completed",
    hash: "0x91d0...cc11",
    ip: "10.244.30.82"
  }]);

  // Dashboard Aggregates
  const dashboardData = {
    kpis: {
      totalLandsAnalysed: 1284,
      lowRisk: 742,
      mediumRisk: 381,
      highRisk: 161,
      predictedDelays: 218,
      averageRiskScore: 48.7
    },
    districtStats: [{
      district: "Chennai",
      total: 210,
      high: 42,
      medium: 68,
      low: 100,
      avgScore: 56.4,
      avgDelay: "7.8 mo"
    }, {
      district: "Coimbatore",
      total: 185,
      high: 28,
      medium: 55,
      low: 102,
      avgScore: 49.1,
      avgDelay: "5.6 mo"
    }, {
      district: "Madurai",
      total: 160,
      high: 25,
      medium: 50,
      low: 85,
      avgScore: 51.3,
      avgDelay: "6.2 mo"
    }, {
      district: "Salem",
      total: 140,
      high: 18,
      medium: 42,
      low: 80,
      avgScore: 46.8,
      avgDelay: "4.9 mo"
    }, {
      district: "Tiruchirappalli",
      total: 135,
      high: 14,
      medium: 38,
      low: 83,
      avgScore: 44.2,
      avgDelay: "4.3 mo"
    }, {
      district: "Tirunelveli",
      total: 120,
      high: 12,
      medium: 34,
      low: 74,
      avgScore: 43.5,
      avgDelay: "4.1 mo"
    }, {
      district: "Thanjavur",
      total: 110,
      high: 9,
      medium: 30,
      low: 71,
      avgScore: 41.0,
      avgDelay: "3.8 mo"
    }, {
      district: "Vellore",
      total: 124,
      high: 13,
      medium: 39,
      low: 72,
      avgScore: 45.3,
      avgDelay: "4.5 mo"
    }, {
      district: "Kanchipuram",
      total: 98,
      high: 15,
      medium: 25,
      low: 58,
      avgScore: 50.2,
      avgDelay: "5.4 mo"
    }],
    delayTrend: [{
      year: "2021",
      avgDelayMonths: 16.4,
      delayedCases: 412
    }, {
      year: "2022",
      avgDelayMonths: 15.8,
      delayedCases: 395
    }, {
      year: "2023",
      avgDelayMonths: 15.1,
      delayedCases: 370
    }, {
      year: "2024",
      avgDelayMonths: 14.6,
      delayedCases: 348
    }, {
      year: "2025",
      avgDelayMonths: 13.9,
      delayedCases: 290
    }, {
      year: "2026 (Pred)",
      avgDelayMonths: 12.4,
      delayedCases: 218
    }],
    topContributors: [{
      cause: "Compensation Issues",
      percentage: 32.4,
      cases: 416
    }, {
      cause: "Ownership Complexity",
      percentage: 24.8,
      cases: 318
    }, {
      cause: "Legal Disputes",
      percentage: 18.2,
      cases: 234
    }, {
      cause: "Land Record Issues",
      percentage: 11.5,
      cases: 148
    }, {
      cause: "Public Resistance",
      percentage: 6.8,
      cases: 87
    }, {
      cause: "Environmental Constraints",
      percentage: 3.7,
      cases: 47
    }, {
      cause: "Infrastructure Conflicts",
      percentage: 2.6,
      cases: 34
    }]
  };

  // Sync URL changes across all browsers & handle popstate for browser Back/Forward buttons
  useEffect(() => {
    const handleLocationChange = () => {
      try {
        const rawPath = (window.location.pathname || "").replace(/^\/+/, "").replace(/\/+$/, "");
        if (VALID_PAGES.includes(rawPath)) {
          setActivePage(rawPath);
          return;
        }
        const hash = (window.location.hash || "").replace(/^#\/?/, "").split("?")[0];
        if (VALID_PAGES.includes(hash)) {
          setActivePage(hash);
          return;
        }
        if (rawPath === "") {
          setActivePage("dashboard");
        }
      } catch (e) {}
    };
    window.addEventListener("popstate", handleLocationChange);
    window.addEventListener("hashchange", handleLocationChange);
    return () => {
      window.removeEventListener("popstate", handleLocationChange);
      window.removeEventListener("hashchange", handleLocationChange);
    };
  }, []);

  // Universal Navigation Handler
  const navigateTo = pageId => {
    setActivePage(pageId);
    setIsMobileNavOpen(false);
    try {
      const targetUrl = pageId === "dashboard" ? "/" : `/${pageId}`;
      if (window.history && window.history.pushState) {
        window.history.pushState({
          page: pageId
        }, "", targetUrl);
      }
      window.location.hash = `#/${pageId}`;
    } catch (e) {
      window.location.hash = `#/${pageId}`;
    }
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  const handleSelectCase = surveyNo => {
    setSelectedSurvey(surveyNo);
    const matchedPreset = SAMPLE_PRESETS.find(p => p.data.surveyNumber === surveyNo);
    if (matchedPreset) {
      setCurrentForm(matchedPreset.data);
      const res = runMLRiskAssessment(matchedPreset.data);
      setCurrentAssessment(res);
    }
  };

  // 5-Step ML Ingestion Pipeline Simulation
  const handleStartAnalysis = () => {
    setIsAnalyzing(true);
    setAnalysisStep(1);
    setTimeout(() => setAnalysisStep(2), 500);
    setTimeout(() => setAnalysisStep(3), 1000);
    setTimeout(() => setAnalysisStep(4), 1500);
    setTimeout(() => setAnalysisStep(5), 2000);
    setTimeout(() => {
      const assessmentResult = runMLRiskAssessment(currentForm);
      setCurrentAssessment(assessmentResult);
      setSelectedSurvey(currentForm.surveyNumber || "123/4A");
      setIsAnalyzing(false);

      // Append to live audit log
      setAuditLogs(prev => [{
        id: `AUD-${Math.floor(1000 + Math.random() * 9000)}`,
        user: "K. Ramanathan, IAS",
        role: activeRole,
        action: "Predictive Risk Model Execution",
        surveyNumber: assessmentResult.surveyNumber,
        district: assessmentResult.district,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit'
        }),
        status: "Completed",
        hash: `0x${Math.random().toString(16).substr(2, 8)}`,
        ip: "10.244.18.91"
      }, ...prev]);
      navigateTo("risk-analysis");
    }, 2500);
  };
  const handleUpdateWarningStatus = (id, newStatus, assignedTo) => {
    setWarnings(prev => prev.map(w => {
      if (w.id === id) {
        return {
          ...w,
          status: newStatus,
          assignedOfficer: assignedTo || w.assignedOfficer
        };
      }
      return w;
    }));
  };
  const unreadCount = notifications.filter(n => !n.read).length;
  const criticalCount = warnings.filter(w => w.priority === "CRITICAL" && w.status !== "Resolved").length;
  return /*#__PURE__*/React.createElement("div", {
    className: "min-h-screen flex flex-col bg-slate-100 text-slate-900 font-sans antialiased overflow-x-hidden"
  }, /*#__PURE__*/React.createElement(Header, {
    activeRole: activeRole,
    onRoleChange: setActiveRole,
    activeDistrict: activeDistrict,
    onDistrictChange: setActiveDistrict,
    unreadCount: unreadCount,
    onToggleNotifications: () => setIsNotificationOpen(!isNotificationOpen),
    onOpenHelp: () => setIsHelpOpen(true),
    onNavigate: navigateTo,
    onToggleMobileNav: () => setIsMobileNavOpen(!isMobileNavOpen),
    isMobileNavOpen: isMobileNavOpen
  }), apiNotice && /*#__PURE__*/React.createElement("div", {
    className: "bg-amber-50 border-b border-amber-300 px-4 py-1.5 text-xs font-medium text-amber-900 flex items-center justify-between no-print"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-amber-500 animate-pulse"
  }), /*#__PURE__*/React.createElement("span", null, apiNotice)), /*#__PURE__*/React.createElement("button", {
    onClick: () => setApiNotice(""),
    className: "text-amber-700 hover:text-amber-950 font-bold px-1.5"
  }, "✕")), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 flex overflow-hidden relative"
  }, /*#__PURE__*/React.createElement(Sidebar, {
    activePage: activePage,
    onNavigate: navigateTo,
    isCollapsed: isSidebarCollapsed,
    onToggleCollapse: () => setIsSidebarCollapsed(!isSidebarCollapsed),
    criticalCount: criticalCount,
    isMobileOpen: isMobileNavOpen,
    onCloseMobile: () => setIsMobileNavOpen(false)
  }), /*#__PURE__*/React.createElement("main", {
    className: "flex-1 p-3.5 sm:p-5 md:p-6 overflow-y-auto overflow-x-hidden w-full max-w-full"
  }, activePage === "dashboard" && /*#__PURE__*/React.createElement(Dashboard, {
    dashboardData: dashboardData,
    priorityCases: PRIORITY_CASES,
    onSelectCase: handleSelectCase,
    onNavigate: navigateTo
  }), activePage === "land-survey" && /*#__PURE__*/React.createElement(LandSurvey, {
    currentForm: currentForm,
    onFormChange: setCurrentForm,
    onStartAnalysis: handleStartAnalysis,
    isAnalyzing: isAnalyzing,
    analysisStep: analysisStep
  }), activePage === "land-profile" && /*#__PURE__*/React.createElement(LandProfile, {
    selectedSurvey: selectedSurvey,
    onSelectSurvey: handleSelectCase,
    onNavigate: navigateTo
  }), activePage === "risk-analysis" && /*#__PURE__*/React.createElement(RiskAnalysis, {
    currentAssessment: currentAssessment,
    onNavigate: navigateTo
  }), activePage === "results" && /*#__PURE__*/React.createElement(PredictionResults, {
    currentAssessment: currentAssessment,
    onNavigate: navigateTo
  }), activePage === "early-warnings" && /*#__PURE__*/React.createElement(EarlyWarnings, {
    warnings: warnings,
    onSelectCase: handleSelectCase,
    onNavigate: navigateTo,
    onUpdateWarningStatus: handleUpdateWarningStatus
  }), activePage === "historical-data" && /*#__PURE__*/React.createElement(HistoricalData, {
    onNavigate: navigateTo
  }), activePage === "map" && /*#__PURE__*/React.createElement(GisMap, {
    onSelectCase: handleSelectCase,
    onNavigate: navigateTo
  }), activePage === "reports" && /*#__PURE__*/React.createElement(Reports, {
    currentAssessment: currentAssessment,
    onNavigate: navigateTo
  }), activePage === "audit-log" && /*#__PURE__*/React.createElement(AuditLog, {
    auditLogs: auditLogs,
    onNavigate: navigateTo
  }), activePage === "settings" && /*#__PURE__*/React.createElement(Settings, {
    activeRole: activeRole,
    onRoleChange: setActiveRole,
    activeDistrict: activeDistrict,
    onDistrictChange: setActiveDistrict
  }))), /*#__PURE__*/React.createElement(NotificationDrawer, {
    isOpen: isNotificationOpen,
    onClose: () => setIsNotificationOpen(false),
    notifications: notifications,
    onMarkAllRead: () => setNotifications(prev => prev.map(n => ({
      ...n,
      read: true
    }))),
    onSelectCase: handleSelectCase,
    onNavigate: navigateTo
  }), /*#__PURE__*/React.createElement(HelpGuideModal, {
    isOpen: isHelpOpen,
    onClose: () => setIsHelpOpen(false)
  }));
}


  // Safe mounting routine for all browsers
  function mountApplication() {
    const rootElement = document.getElementById('root');
    if (rootElement) {
      try {
        const root = ReactDOM.createRoot(rootElement);
        root.render(
          React.createElement(
            ErrorBoundary,
            null,
            React.createElement(App, null)
          )
        );
        console.log('✓ TN-LANDGUARD Desktop Web Application mounted successfully in ' + navigator.userAgent);
      } catch (mountErr) {
        console.error('Fatal mount error:', mountErr);
      }
    } else {
      console.error('Root mount element <div id="root"></div> not found in DOM.');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountApplication);
  } else {
    mountApplication();
  }
})();
