(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function n(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(o){if(o.ep)return;o.ep=!0;const c=n(o);fetch(o.href,c)}})();function Qm(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Mu={exports:{}},Oa={},Eu={exports:{}},Mt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lp;function Kx(){if(Lp)return Mt;Lp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.iterator;function y(k){return k===null||typeof k!="object"?null:(k=v&&k[v]||k["@@iterator"],typeof k=="function"?k:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,T={};function _(k,se,ze){this.props=k,this.context=se,this.refs=T,this.updater=ze||M}_.prototype.isReactComponent={},_.prototype.setState=function(k,se){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,se,"setState")},_.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function x(){}x.prototype=_.prototype;function N(k,se,ze){this.props=k,this.context=se,this.refs=T,this.updater=ze||M}var L=N.prototype=new x;L.constructor=N,w(L,_.prototype),L.isPureReactComponent=!0;var C=Array.isArray,j=Object.prototype.hasOwnProperty,U={current:null},I={key:!0,ref:!0,__self:!0,__source:!0};function O(k,se,ze){var ee,he={},Re=null,ie=null;if(se!=null)for(ee in se.ref!==void 0&&(ie=se.ref),se.key!==void 0&&(Re=""+se.key),se)j.call(se,ee)&&!I.hasOwnProperty(ee)&&(he[ee]=se[ee]);var ye=arguments.length-2;if(ye===1)he.children=ze;else if(1<ye){for(var me=Array(ye),be=0;be<ye;be++)me[be]=arguments[be+2];he.children=me}if(k&&k.defaultProps)for(ee in ye=k.defaultProps,ye)he[ee]===void 0&&(he[ee]=ye[ee]);return{$$typeof:s,type:k,key:Re,ref:ie,props:he,_owner:U.current}}function P(k,se){return{$$typeof:s,type:k.type,key:se,ref:k.ref,props:k.props,_owner:k._owner}}function b(k){return typeof k=="object"&&k!==null&&k.$$typeof===s}function H(k){var se={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(ze){return se[ze]})}var Y=/\/+/g;function K(k,se){return typeof k=="object"&&k!==null&&k.key!=null?H(""+k.key):se.toString(36)}function pe(k,se,ze,ee,he){var Re=typeof k;(Re==="undefined"||Re==="boolean")&&(k=null);var ie=!1;if(k===null)ie=!0;else switch(Re){case"string":case"number":ie=!0;break;case"object":switch(k.$$typeof){case s:case e:ie=!0}}if(ie)return ie=k,he=he(ie),k=ee===""?"."+K(ie,0):ee,C(he)?(ze="",k!=null&&(ze=k.replace(Y,"$&/")+"/"),pe(he,se,ze,"",function(be){return be})):he!=null&&(b(he)&&(he=P(he,ze+(!he.key||ie&&ie.key===he.key?"":(""+he.key).replace(Y,"$&/")+"/")+k)),se.push(he)),1;if(ie=0,ee=ee===""?".":ee+":",C(k))for(var ye=0;ye<k.length;ye++){Re=k[ye];var me=ee+K(Re,ye);ie+=pe(Re,se,ze,me,he)}else if(me=y(k),typeof me=="function")for(k=me.call(k),ye=0;!(Re=k.next()).done;)Re=Re.value,me=ee+K(Re,ye++),ie+=pe(Re,se,ze,me,he);else if(Re==="object")throw se=String(k),Error("Objects are not valid as a React child (found: "+(se==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":se)+"). If you meant to render a collection of children, use an array instead.");return ie}function xe(k,se,ze){if(k==null)return k;var ee=[],he=0;return pe(k,ee,"","",function(Re){return se.call(ze,Re,he++)}),ee}function le(k){if(k._status===-1){var se=k._result;se=se(),se.then(function(ze){(k._status===0||k._status===-1)&&(k._status=1,k._result=ze)},function(ze){(k._status===0||k._status===-1)&&(k._status=2,k._result=ze)}),k._status===-1&&(k._status=0,k._result=se)}if(k._status===1)return k._result.default;throw k._result}var ue={current:null},B={transition:null},te={ReactCurrentDispatcher:ue,ReactCurrentBatchConfig:B,ReactCurrentOwner:U};function ce(){throw Error("act(...) is not supported in production builds of React.")}return Mt.Children={map:xe,forEach:function(k,se,ze){xe(k,function(){se.apply(this,arguments)},ze)},count:function(k){var se=0;return xe(k,function(){se++}),se},toArray:function(k){return xe(k,function(se){return se})||[]},only:function(k){if(!b(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},Mt.Component=_,Mt.Fragment=n,Mt.Profiler=o,Mt.PureComponent=N,Mt.StrictMode=r,Mt.Suspense=h,Mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=te,Mt.act=ce,Mt.cloneElement=function(k,se,ze){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var ee=w({},k.props),he=k.key,Re=k.ref,ie=k._owner;if(se!=null){if(se.ref!==void 0&&(Re=se.ref,ie=U.current),se.key!==void 0&&(he=""+se.key),k.type&&k.type.defaultProps)var ye=k.type.defaultProps;for(me in se)j.call(se,me)&&!I.hasOwnProperty(me)&&(ee[me]=se[me]===void 0&&ye!==void 0?ye[me]:se[me])}var me=arguments.length-2;if(me===1)ee.children=ze;else if(1<me){ye=Array(me);for(var be=0;be<me;be++)ye[be]=arguments[be+2];ee.children=ye}return{$$typeof:s,type:k.type,key:he,ref:Re,props:ee,_owner:ie}},Mt.createContext=function(k){return k={$$typeof:u,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:c,_context:k},k.Consumer=k},Mt.createElement=O,Mt.createFactory=function(k){var se=O.bind(null,k);return se.type=k,se},Mt.createRef=function(){return{current:null}},Mt.forwardRef=function(k){return{$$typeof:d,render:k}},Mt.isValidElement=b,Mt.lazy=function(k){return{$$typeof:g,_payload:{_status:-1,_result:k},_init:le}},Mt.memo=function(k,se){return{$$typeof:m,type:k,compare:se===void 0?null:se}},Mt.startTransition=function(k){var se=B.transition;B.transition={};try{k()}finally{B.transition=se}},Mt.unstable_act=ce,Mt.useCallback=function(k,se){return ue.current.useCallback(k,se)},Mt.useContext=function(k){return ue.current.useContext(k)},Mt.useDebugValue=function(){},Mt.useDeferredValue=function(k){return ue.current.useDeferredValue(k)},Mt.useEffect=function(k,se){return ue.current.useEffect(k,se)},Mt.useId=function(){return ue.current.useId()},Mt.useImperativeHandle=function(k,se,ze){return ue.current.useImperativeHandle(k,se,ze)},Mt.useInsertionEffect=function(k,se){return ue.current.useInsertionEffect(k,se)},Mt.useLayoutEffect=function(k,se){return ue.current.useLayoutEffect(k,se)},Mt.useMemo=function(k,se){return ue.current.useMemo(k,se)},Mt.useReducer=function(k,se,ze){return ue.current.useReducer(k,se,ze)},Mt.useRef=function(k){return ue.current.useRef(k)},Mt.useState=function(k){return ue.current.useState(k)},Mt.useSyncExternalStore=function(k,se,ze){return ue.current.useSyncExternalStore(k,se,ze)},Mt.useTransition=function(){return ue.current.useTransition()},Mt.version="18.3.1",Mt}var Dp;function Yd(){return Dp||(Dp=1,Eu.exports=Kx()),Eu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ip;function Zx(){if(Ip)return Oa;Ip=1;var s=Yd(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function u(d,h,m){var g,v={},y=null,M=null;m!==void 0&&(y=""+m),h.key!==void 0&&(y=""+h.key),h.ref!==void 0&&(M=h.ref);for(g in h)r.call(h,g)&&!c.hasOwnProperty(g)&&(v[g]=h[g]);if(d&&d.defaultProps)for(g in h=d.defaultProps,h)v[g]===void 0&&(v[g]=h[g]);return{$$typeof:e,type:d,key:y,ref:M,props:v,_owner:o.current}}return Oa.Fragment=n,Oa.jsx=u,Oa.jsxs=u,Oa}var Up;function Qx(){return Up||(Up=1,Mu.exports=Zx()),Mu.exports}var S=Qx(),we=Yd();const Jx=Qm(we);var il={},wu={exports:{}},Bn={},Tu={exports:{}},Au={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fp;function ev(){return Fp||(Fp=1,(function(s){function e(B,te){var ce=B.length;B.push(te);e:for(;0<ce;){var k=ce-1>>>1,se=B[k];if(0<o(se,te))B[k]=te,B[ce]=se,ce=k;else break e}}function n(B){return B.length===0?null:B[0]}function r(B){if(B.length===0)return null;var te=B[0],ce=B.pop();if(ce!==te){B[0]=ce;e:for(var k=0,se=B.length,ze=se>>>1;k<ze;){var ee=2*(k+1)-1,he=B[ee],Re=ee+1,ie=B[Re];if(0>o(he,ce))Re<se&&0>o(ie,he)?(B[k]=ie,B[Re]=ce,k=Re):(B[k]=he,B[ee]=ce,k=ee);else if(Re<se&&0>o(ie,ce))B[k]=ie,B[Re]=ce,k=Re;else break e}}return te}function o(B,te){var ce=B.sortIndex-te.sortIndex;return ce!==0?ce:B.id-te.id}if(typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var h=[],m=[],g=1,v=null,y=3,M=!1,w=!1,T=!1,_=typeof setTimeout=="function"?setTimeout:null,x=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function L(B){for(var te=n(m);te!==null;){if(te.callback===null)r(m);else if(te.startTime<=B)r(m),te.sortIndex=te.expirationTime,e(h,te);else break;te=n(m)}}function C(B){if(T=!1,L(B),!w)if(n(h)!==null)w=!0,le(j);else{var te=n(m);te!==null&&ue(C,te.startTime-B)}}function j(B,te){w=!1,T&&(T=!1,x(O),O=-1),M=!0;var ce=y;try{for(L(te),v=n(h);v!==null&&(!(v.expirationTime>te)||B&&!H());){var k=v.callback;if(typeof k=="function"){v.callback=null,y=v.priorityLevel;var se=k(v.expirationTime<=te);te=s.unstable_now(),typeof se=="function"?v.callback=se:v===n(h)&&r(h),L(te)}else r(h);v=n(h)}if(v!==null)var ze=!0;else{var ee=n(m);ee!==null&&ue(C,ee.startTime-te),ze=!1}return ze}finally{v=null,y=ce,M=!1}}var U=!1,I=null,O=-1,P=5,b=-1;function H(){return!(s.unstable_now()-b<P)}function Y(){if(I!==null){var B=s.unstable_now();b=B;var te=!0;try{te=I(!0,B)}finally{te?K():(U=!1,I=null)}}else U=!1}var K;if(typeof N=="function")K=function(){N(Y)};else if(typeof MessageChannel<"u"){var pe=new MessageChannel,xe=pe.port2;pe.port1.onmessage=Y,K=function(){xe.postMessage(null)}}else K=function(){_(Y,0)};function le(B){I=B,U||(U=!0,K())}function ue(B,te){O=_(function(){B(s.unstable_now())},te)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(B){B.callback=null},s.unstable_continueExecution=function(){w||M||(w=!0,le(j))},s.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<B?Math.floor(1e3/B):5},s.unstable_getCurrentPriorityLevel=function(){return y},s.unstable_getFirstCallbackNode=function(){return n(h)},s.unstable_next=function(B){switch(y){case 1:case 2:case 3:var te=3;break;default:te=y}var ce=y;y=te;try{return B()}finally{y=ce}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(B,te){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var ce=y;y=B;try{return te()}finally{y=ce}},s.unstable_scheduleCallback=function(B,te,ce){var k=s.unstable_now();switch(typeof ce=="object"&&ce!==null?(ce=ce.delay,ce=typeof ce=="number"&&0<ce?k+ce:k):ce=k,B){case 1:var se=-1;break;case 2:se=250;break;case 5:se=1073741823;break;case 4:se=1e4;break;default:se=5e3}return se=ce+se,B={id:g++,callback:te,priorityLevel:B,startTime:ce,expirationTime:se,sortIndex:-1},ce>k?(B.sortIndex=ce,e(m,B),n(h)===null&&B===n(m)&&(T?(x(O),O=-1):T=!0,ue(C,ce-k))):(B.sortIndex=se,e(h,B),w||M||(w=!0,le(j))),B},s.unstable_shouldYield=H,s.unstable_wrapCallback=function(B){var te=y;return function(){var ce=y;y=te;try{return B.apply(this,arguments)}finally{y=ce}}}})(Au)),Au}var kp;function tv(){return kp||(kp=1,Tu.exports=ev()),Tu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Op;function nv(){if(Op)return Bn;Op=1;var s=Yd(),e=tv();function n(t){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+t,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function c(t,i){u(t,i),u(t+"Capture",i)}function u(t,i){for(o[t]=i,t=0;t<i.length;t++)r.add(i[t])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},v={};function y(t){return h.call(v,t)?!0:h.call(g,t)?!1:m.test(t)?v[t]=!0:(g[t]=!0,!1)}function M(t,i,a,l){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return l?!1:a!==null?!a.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function w(t,i,a,l){if(i===null||typeof i>"u"||M(t,i,a,l))return!0;if(l)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function T(t,i,a,l,f,p,E){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=l,this.attributeNamespace=f,this.mustUseProperty=a,this.propertyName=t,this.type=i,this.sanitizeURL=p,this.removeEmptyString=E}var _={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){_[t]=new T(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var i=t[0];_[i]=new T(i,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){_[t]=new T(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){_[t]=new T(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){_[t]=new T(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){_[t]=new T(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){_[t]=new T(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){_[t]=new T(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){_[t]=new T(t,5,!1,t.toLowerCase(),null,!1,!1)});var x=/[\-:]([a-z])/g;function N(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var i=t.replace(x,N);_[i]=new T(i,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var i=t.replace(x,N);_[i]=new T(i,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var i=t.replace(x,N);_[i]=new T(i,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){_[t]=new T(t,1,!1,t.toLowerCase(),null,!1,!1)}),_.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){_[t]=new T(t,1,!1,t.toLowerCase(),null,!0,!0)});function L(t,i,a,l){var f=_.hasOwnProperty(i)?_[i]:null;(f!==null?f.type!==0:l||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(w(i,a,f,l)&&(a=null),l||f===null?y(i)&&(a===null?t.removeAttribute(i):t.setAttribute(i,""+a)):f.mustUseProperty?t[f.propertyName]=a===null?f.type===3?!1:"":a:(i=f.attributeName,l=f.attributeNamespace,a===null?t.removeAttribute(i):(f=f.type,a=f===3||f===4&&a===!0?"":""+a,l?t.setAttributeNS(l,i,a):t.setAttribute(i,a))))}var C=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,j=Symbol.for("react.element"),U=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),O=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),b=Symbol.for("react.provider"),H=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),pe=Symbol.for("react.suspense_list"),xe=Symbol.for("react.memo"),le=Symbol.for("react.lazy"),ue=Symbol.for("react.offscreen"),B=Symbol.iterator;function te(t){return t===null||typeof t!="object"?null:(t=B&&t[B]||t["@@iterator"],typeof t=="function"?t:null)}var ce=Object.assign,k;function se(t){if(k===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);k=i&&i[1]||""}return`
`+k+t}var ze=!1;function ee(t,i){if(!t||ze)return"";ze=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(oe){var l=oe}Reflect.construct(t,[],i)}else{try{i.call()}catch(oe){l=oe}t.call(i.prototype)}else{try{throw Error()}catch(oe){l=oe}t()}}catch(oe){if(oe&&l&&typeof oe.stack=="string"){for(var f=oe.stack.split(`
`),p=l.stack.split(`
`),E=f.length-1,F=p.length-1;1<=E&&0<=F&&f[E]!==p[F];)F--;for(;1<=E&&0<=F;E--,F--)if(f[E]!==p[F]){if(E!==1||F!==1)do if(E--,F--,0>F||f[E]!==p[F]){var G=`
`+f[E].replace(" at new "," at ");return t.displayName&&G.includes("<anonymous>")&&(G=G.replace("<anonymous>",t.displayName)),G}while(1<=E&&0<=F);break}}}finally{ze=!1,Error.prepareStackTrace=a}return(t=t?t.displayName||t.name:"")?se(t):""}function he(t){switch(t.tag){case 5:return se(t.type);case 16:return se("Lazy");case 13:return se("Suspense");case 19:return se("SuspenseList");case 0:case 2:case 15:return t=ee(t.type,!1),t;case 11:return t=ee(t.type.render,!1),t;case 1:return t=ee(t.type,!0),t;default:return""}}function Re(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case I:return"Fragment";case U:return"Portal";case P:return"Profiler";case O:return"StrictMode";case K:return"Suspense";case pe:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case H:return(t.displayName||"Context")+".Consumer";case b:return(t._context.displayName||"Context")+".Provider";case Y:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xe:return i=t.displayName||null,i!==null?i:Re(t.type)||"Memo";case le:i=t._payload,t=t._init;try{return Re(t(i))}catch{}}return null}function ie(t){var i=t.type;switch(t.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=i.render,t=t.displayName||t.name||"",i.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Re(i);case 8:return i===O?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function ye(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function me(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function be(t){var i=me(t)?"checked":"value",a=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),l=""+t[i];if(!t.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var f=a.get,p=a.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return f.call(this)},set:function(E){l=""+E,p.call(this,E)}}),Object.defineProperty(t,i,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(E){l=""+E},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function Fe(t){t._valueTracker||(t._valueTracker=be(t))}function Ie(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var a=i.getValue(),l="";return t&&(l=me(t)?t.checked?"true":"false":t.value),t=l,t!==a?(i.setValue(t),!0):!1}function Ne(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function z(t,i){var a=i.checked;return ce({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??t._wrapperState.initialChecked})}function ae(t,i){var a=i.defaultValue==null?"":i.defaultValue,l=i.checked!=null?i.checked:i.defaultChecked;a=ye(i.value!=null?i.value:a),t._wrapperState={initialChecked:l,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Se(t,i){i=i.checked,i!=null&&L(t,"checked",i,!1)}function Ee(t,i){Se(t,i);var a=ye(i.value),l=i.type;if(a!=null)l==="number"?(a===0&&t.value===""||t.value!=a)&&(t.value=""+a):t.value!==""+a&&(t.value=""+a);else if(l==="submit"||l==="reset"){t.removeAttribute("value");return}i.hasOwnProperty("value")?Ke(t,i.type,a):i.hasOwnProperty("defaultValue")&&Ke(t,i.type,ye(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(t.defaultChecked=!!i.defaultChecked)}function Me(t,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var l=i.type;if(!(l!=="submit"&&l!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+t._wrapperState.initialValue,a||i===t.value||(t.value=i),t.defaultValue=i}a=t.name,a!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,a!==""&&(t.name=a)}function Ke(t,i,a){(i!=="number"||Ne(t.ownerDocument)!==t)&&(a==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+a&&(t.defaultValue=""+a))}var He=Array.isArray;function D(t,i,a,l){if(t=t.options,i){i={};for(var f=0;f<a.length;f++)i["$"+a[f]]=!0;for(a=0;a<t.length;a++)f=i.hasOwnProperty("$"+t[a].value),t[a].selected!==f&&(t[a].selected=f),f&&l&&(t[a].defaultSelected=!0)}else{for(a=""+ye(a),i=null,f=0;f<t.length;f++){if(t[f].value===a){t[f].selected=!0,l&&(t[f].defaultSelected=!0);return}i!==null||t[f].disabled||(i=t[f])}i!==null&&(i.selected=!0)}}function A(t,i){if(i.dangerouslySetInnerHTML!=null)throw Error(n(91));return ce({},i,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function q(t,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(n(92));if(He(a)){if(1<a.length)throw Error(n(93));a=a[0]}i=a}i==null&&(i=""),a=i}t._wrapperState={initialValue:ye(a)}}function de(t,i){var a=ye(i.value),l=ye(i.defaultValue);a!=null&&(a=""+a,a!==t.value&&(t.value=a),i.defaultValue==null&&t.defaultValue!==a&&(t.defaultValue=a)),l!=null&&(t.defaultValue=""+l)}function _e(t){var i=t.textContent;i===t._wrapperState.initialValue&&i!==""&&i!==null&&(t.value=i)}function ge(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ze(t,i){return t==null||t==="http://www.w3.org/1999/xhtml"?ge(i):t==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ue,je=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,l,f){MSApp.execUnsafeLocalFunction(function(){return t(i,a,l,f)})}:t})(function(t,i){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=i;else{for(Ue=Ue||document.createElement("div"),Ue.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ue.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;i.firstChild;)t.appendChild(i.firstChild)}});function gt(t,i){if(i){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=i;return}}t.textContent=i}var Pe={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},$e=["Webkit","ms","Moz","O"];Object.keys(Pe).forEach(function(t){$e.forEach(function(i){i=i+t.charAt(0).toUpperCase()+t.substring(1),Pe[i]=Pe[t]})});function at(t,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Pe.hasOwnProperty(t)&&Pe[t]?(""+i).trim():i+"px"}function ot(t,i){t=t.style;for(var a in i)if(i.hasOwnProperty(a)){var l=a.indexOf("--")===0,f=at(a,i[a],l);a==="float"&&(a="cssFloat"),l?t.setProperty(a,f):t[a]=f}}var Ye=ce({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function xt(t,i){if(i){if(Ye[t]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(n(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(n(61))}if(i.style!=null&&typeof i.style!="object")throw Error(n(62))}}function ut(t,i){if(t.indexOf("-")===-1)return typeof i.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ct=null;function W(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ge=null,fe=null,ve=null;function Be(t){if(t=Ea(t)){if(typeof Ge!="function")throw Error(n(280));var i=t.stateNode;i&&(i=vo(i),Ge(t.stateNode,t.type,i))}}function Oe(t){fe?ve?ve.push(t):ve=[t]:fe=t}function dt(){if(fe){var t=fe,i=ve;if(ve=fe=null,Be(t),i)for(t=0;t<i.length;t++)Be(i[t])}}function wt(t,i){return t(i)}function jt(){}var Tt=!1;function vn(t,i,a){if(Tt)return t(i,a);Tt=!0;try{return wt(t,i,a)}finally{Tt=!1,(fe!==null||ve!==null)&&(jt(),dt())}}function hn(t,i){var a=t.stateNode;if(a===null)return null;var l=vo(a);if(l===null)return null;a=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(n(231,i,typeof a));return a}var tr=!1;if(d)try{var Zn={};Object.defineProperty(Zn,"passive",{get:function(){tr=!0}}),window.addEventListener("test",Zn,Zn),window.removeEventListener("test",Zn,Zn)}catch{tr=!1}function ui(t,i,a,l,f,p,E,F,G){var oe=Array.prototype.slice.call(arguments,3);try{i.apply(a,oe)}catch(Ae){this.onError(Ae)}}var di=!1,Ii=null,Ui=!1,wi=null,ls={onError:function(t){di=!0,Ii=t}};function nr(t,i,a,l,f,p,E,F,G){di=!1,Ii=null,ui.apply(ls,arguments)}function Ir(t,i,a,l,f,p,E,F,G){if(nr.apply(this,arguments),di){if(di){var oe=Ii;di=!1,Ii=null}else throw Error(n(198));Ui||(Ui=!0,wi=oe)}}function Ve(t){var i=t,a=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(a=i.return),t=i.return;while(t)}return i.tag===3?a:null}function nt(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function Rt(t){if(Ve(t)!==t)throw Error(n(188))}function pn(t){var i=t.alternate;if(!i){if(i=Ve(t),i===null)throw Error(n(188));return i!==t?null:t}for(var a=t,l=i;;){var f=a.return;if(f===null)break;var p=f.alternate;if(p===null){if(l=f.return,l!==null){a=l;continue}break}if(f.child===p.child){for(p=f.child;p;){if(p===a)return Rt(f),t;if(p===l)return Rt(f),i;p=p.sibling}throw Error(n(188))}if(a.return!==l.return)a=f,l=p;else{for(var E=!1,F=f.child;F;){if(F===a){E=!0,a=f,l=p;break}if(F===l){E=!0,l=f,a=p;break}F=F.sibling}if(!E){for(F=p.child;F;){if(F===a){E=!0,a=p,l=f;break}if(F===l){E=!0,l=p,a=f;break}F=F.sibling}if(!E)throw Error(n(189))}}if(a.alternate!==l)throw Error(n(190))}if(a.tag!==3)throw Error(n(188));return a.stateNode.current===a?t:i}function R(t){return t=pn(t),t!==null?V(t):null}function V(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var i=V(t);if(i!==null)return i;t=t.sibling}return null}var Z=e.unstable_scheduleCallback,ne=e.unstable_cancelCallback,$=e.unstable_shouldYield,Ce=e.unstable_requestPaint,De=e.unstable_now,Xe=e.unstable_getCurrentPriorityLevel,Je=e.unstable_ImmediatePriority,ft=e.unstable_UserBlockingPriority,ht=e.unstable_NormalPriority,it=e.unstable_LowPriority,yt=e.unstable_IdlePriority,Pt=null,St=null;function rn(t){if(St&&typeof St.onCommitFiberRoot=="function")try{St.onCommitFiberRoot(Pt,t,void 0,(t.current.flags&128)===128)}catch{}}var pt=Math.clz32?Math.clz32:At,et=Math.log,Cn=Math.LN2;function At(t){return t>>>=0,t===0?32:31-(et(t)/Cn|0)|0}var Qt=64,_n=4194304;function Jt(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Qn(t,i){var a=t.pendingLanes;if(a===0)return 0;var l=0,f=t.suspendedLanes,p=t.pingedLanes,E=a&268435455;if(E!==0){var F=E&~f;F!==0?l=Jt(F):(p&=E,p!==0&&(l=Jt(p)))}else E=a&~f,E!==0?l=Jt(E):p!==0&&(l=Jt(p));if(l===0)return 0;if(i!==0&&i!==l&&(i&f)===0&&(f=l&-l,p=i&-i,f>=p||f===16&&(p&4194240)!==0))return i;if((l&4)!==0&&(l|=a&16),i=t.entangledLanes,i!==0)for(t=t.entanglements,i&=l;0<i;)a=31-pt(i),f=1<<a,l|=t[a],i&=~f;return l}function It(t,i){switch(t){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function zt(t,i){for(var a=t.suspendedLanes,l=t.pingedLanes,f=t.expirationTimes,p=t.pendingLanes;0<p;){var E=31-pt(p),F=1<<E,G=f[E];G===-1?((F&a)===0||(F&l)!==0)&&(f[E]=It(F,i)):G<=i&&(t.expiredLanes|=F),p&=~F}}function yn(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Xt(){var t=Qt;return Qt<<=1,(Qt&4194240)===0&&(Qt=64),t}function Rn(t){for(var i=[],a=0;31>a;a++)i.push(t);return i}function In(t,i,a){t.pendingLanes|=i,i!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,i=31-pt(i),t[i]=a}function to(t,i){var a=t.pendingLanes&~i;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=i,t.mutableReadLanes&=i,t.entangledLanes&=i,i=t.entanglements;var l=t.eventTimes;for(t=t.expirationTimes;0<a;){var f=31-pt(a),p=1<<f;i[f]=0,l[f]=-1,t[f]=-1,a&=~p}}function Wl(t,i){var a=t.entangledLanes|=i;for(t=t.entanglements;a;){var l=31-pt(a),f=1<<l;f&i|t[l]&i&&(t[l]|=i),a&=~f}}var Ft=0;function uf(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var df,Xl,ff,hf,pf,$l=!1,no=[],ir=null,rr=null,sr=null,oa=new Map,la=new Map,ar=[],vg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function mf(t,i){switch(t){case"focusin":case"focusout":ir=null;break;case"dragenter":case"dragleave":rr=null;break;case"mouseover":case"mouseout":sr=null;break;case"pointerover":case"pointerout":oa.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":la.delete(i.pointerId)}}function ca(t,i,a,l,f,p){return t===null||t.nativeEvent!==p?(t={blockedOn:i,domEventName:a,eventSystemFlags:l,nativeEvent:p,targetContainers:[f]},i!==null&&(i=Ea(i),i!==null&&Xl(i)),t):(t.eventSystemFlags|=l,i=t.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),t)}function _g(t,i,a,l,f){switch(i){case"focusin":return ir=ca(ir,t,i,a,l,f),!0;case"dragenter":return rr=ca(rr,t,i,a,l,f),!0;case"mouseover":return sr=ca(sr,t,i,a,l,f),!0;case"pointerover":var p=f.pointerId;return oa.set(p,ca(oa.get(p)||null,t,i,a,l,f)),!0;case"gotpointercapture":return p=f.pointerId,la.set(p,ca(la.get(p)||null,t,i,a,l,f)),!0}return!1}function gf(t){var i=Ur(t.target);if(i!==null){var a=Ve(i);if(a!==null){if(i=a.tag,i===13){if(i=nt(a),i!==null){t.blockedOn=i,pf(t.priority,function(){ff(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function io(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var a=Yl(t.domEventName,t.eventSystemFlags,i[0],t.nativeEvent);if(a===null){a=t.nativeEvent;var l=new a.constructor(a.type,a);Ct=l,a.target.dispatchEvent(l),Ct=null}else return i=Ea(a),i!==null&&Xl(i),t.blockedOn=a,!1;i.shift()}return!0}function xf(t,i,a){io(t)&&a.delete(i)}function yg(){$l=!1,ir!==null&&io(ir)&&(ir=null),rr!==null&&io(rr)&&(rr=null),sr!==null&&io(sr)&&(sr=null),oa.forEach(xf),la.forEach(xf)}function ua(t,i){t.blockedOn===i&&(t.blockedOn=null,$l||($l=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,yg)))}function da(t){function i(f){return ua(f,t)}if(0<no.length){ua(no[0],t);for(var a=1;a<no.length;a++){var l=no[a];l.blockedOn===t&&(l.blockedOn=null)}}for(ir!==null&&ua(ir,t),rr!==null&&ua(rr,t),sr!==null&&ua(sr,t),oa.forEach(i),la.forEach(i),a=0;a<ar.length;a++)l=ar[a],l.blockedOn===t&&(l.blockedOn=null);for(;0<ar.length&&(a=ar[0],a.blockedOn===null);)gf(a),a.blockedOn===null&&ar.shift()}var cs=C.ReactCurrentBatchConfig,ro=!0;function Sg(t,i,a,l){var f=Ft,p=cs.transition;cs.transition=null;try{Ft=1,ql(t,i,a,l)}finally{Ft=f,cs.transition=p}}function Mg(t,i,a,l){var f=Ft,p=cs.transition;cs.transition=null;try{Ft=4,ql(t,i,a,l)}finally{Ft=f,cs.transition=p}}function ql(t,i,a,l){if(ro){var f=Yl(t,i,a,l);if(f===null)fc(t,i,l,so,a),mf(t,l);else if(_g(f,t,i,a,l))l.stopPropagation();else if(mf(t,l),i&4&&-1<vg.indexOf(t)){for(;f!==null;){var p=Ea(f);if(p!==null&&df(p),p=Yl(t,i,a,l),p===null&&fc(t,i,l,so,a),p===f)break;f=p}f!==null&&l.stopPropagation()}else fc(t,i,l,null,a)}}var so=null;function Yl(t,i,a,l){if(so=null,t=W(l),t=Ur(t),t!==null)if(i=Ve(t),i===null)t=null;else if(a=i.tag,a===13){if(t=nt(i),t!==null)return t;t=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null);return so=t,null}function vf(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Xe()){case Je:return 1;case ft:return 4;case ht:case it:return 16;case yt:return 536870912;default:return 16}default:return 16}}var or=null,Kl=null,ao=null;function _f(){if(ao)return ao;var t,i=Kl,a=i.length,l,f="value"in or?or.value:or.textContent,p=f.length;for(t=0;t<a&&i[t]===f[t];t++);var E=a-t;for(l=1;l<=E&&i[a-l]===f[p-l];l++);return ao=f.slice(t,1<l?1-l:void 0)}function oo(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function lo(){return!0}function yf(){return!1}function jn(t){function i(a,l,f,p,E){this._reactName=a,this._targetInst=f,this.type=l,this.nativeEvent=p,this.target=E,this.currentTarget=null;for(var F in t)t.hasOwnProperty(F)&&(a=t[F],this[F]=a?a(p):p[F]);return this.isDefaultPrevented=(p.defaultPrevented!=null?p.defaultPrevented:p.returnValue===!1)?lo:yf,this.isPropagationStopped=yf,this}return ce(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=lo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=lo)},persist:function(){},isPersistent:lo}),i}var us={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Zl=jn(us),fa=ce({},us,{view:0,detail:0}),Eg=jn(fa),Ql,Jl,ha,co=ce({},fa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ha&&(ha&&t.type==="mousemove"?(Ql=t.screenX-ha.screenX,Jl=t.screenY-ha.screenY):Jl=Ql=0,ha=t),Ql)},movementY:function(t){return"movementY"in t?t.movementY:Jl}}),Sf=jn(co),wg=ce({},co,{dataTransfer:0}),Tg=jn(wg),Ag=ce({},fa,{relatedTarget:0}),ec=jn(Ag),bg=ce({},us,{animationName:0,elapsedTime:0,pseudoElement:0}),Cg=jn(bg),Rg=ce({},us,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Pg=jn(Rg),Ng=ce({},us,{data:0}),Mf=jn(Ng),Lg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Dg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ig={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ug(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=Ig[t])?!!i[t]:!1}function tc(){return Ug}var Fg=ce({},fa,{key:function(t){if(t.key){var i=Lg[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=oo(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Dg[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tc,charCode:function(t){return t.type==="keypress"?oo(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?oo(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),kg=jn(Fg),Og=ce({},co,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ef=jn(Og),zg=ce({},fa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tc}),Bg=jn(zg),Hg=ce({},us,{propertyName:0,elapsedTime:0,pseudoElement:0}),Vg=jn(Hg),Gg=ce({},co,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),jg=jn(Gg),Wg=[9,13,27,32],nc=d&&"CompositionEvent"in window,pa=null;d&&"documentMode"in document&&(pa=document.documentMode);var Xg=d&&"TextEvent"in window&&!pa,wf=d&&(!nc||pa&&8<pa&&11>=pa),Tf=" ",Af=!1;function bf(t,i){switch(t){case"keyup":return Wg.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cf(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ds=!1;function $g(t,i){switch(t){case"compositionend":return Cf(i);case"keypress":return i.which!==32?null:(Af=!0,Tf);case"textInput":return t=i.data,t===Tf&&Af?null:t;default:return null}}function qg(t,i){if(ds)return t==="compositionend"||!nc&&bf(t,i)?(t=_f(),ao=Kl=or=null,ds=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return wf&&i.locale!=="ko"?null:i.data;default:return null}}var Yg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rf(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!Yg[t.type]:i==="textarea"}function Pf(t,i,a,l){Oe(l),i=mo(i,"onChange"),0<i.length&&(a=new Zl("onChange","change",null,a,l),t.push({event:a,listeners:i}))}var ma=null,ga=null;function Kg(t){qf(t,0)}function uo(t){var i=gs(t);if(Ie(i))return t}function Zg(t,i){if(t==="change")return i}var Nf=!1;if(d){var ic;if(d){var rc="oninput"in document;if(!rc){var Lf=document.createElement("div");Lf.setAttribute("oninput","return;"),rc=typeof Lf.oninput=="function"}ic=rc}else ic=!1;Nf=ic&&(!document.documentMode||9<document.documentMode)}function Df(){ma&&(ma.detachEvent("onpropertychange",If),ga=ma=null)}function If(t){if(t.propertyName==="value"&&uo(ga)){var i=[];Pf(i,ga,t,W(t)),vn(Kg,i)}}function Qg(t,i,a){t==="focusin"?(Df(),ma=i,ga=a,ma.attachEvent("onpropertychange",If)):t==="focusout"&&Df()}function Jg(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return uo(ga)}function ex(t,i){if(t==="click")return uo(i)}function tx(t,i){if(t==="input"||t==="change")return uo(i)}function nx(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var fi=typeof Object.is=="function"?Object.is:nx;function xa(t,i){if(fi(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var a=Object.keys(t),l=Object.keys(i);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var f=a[l];if(!h.call(i,f)||!fi(t[f],i[f]))return!1}return!0}function Uf(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ff(t,i){var a=Uf(t);t=0;for(var l;a;){if(a.nodeType===3){if(l=t+a.textContent.length,t<=i&&l>=i)return{node:a,offset:i-t};t=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Uf(a)}}function kf(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?kf(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function Of(){for(var t=window,i=Ne();i instanceof t.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)t=i.contentWindow;else break;i=Ne(t.document)}return i}function sc(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}function ix(t){var i=Of(),a=t.focusedElem,l=t.selectionRange;if(i!==a&&a&&a.ownerDocument&&kf(a.ownerDocument.documentElement,a)){if(l!==null&&sc(a)){if(i=l.start,t=l.end,t===void 0&&(t=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(t,a.value.length);else if(t=(i=a.ownerDocument||document)&&i.defaultView||window,t.getSelection){t=t.getSelection();var f=a.textContent.length,p=Math.min(l.start,f);l=l.end===void 0?p:Math.min(l.end,f),!t.extend&&p>l&&(f=l,l=p,p=f),f=Ff(a,p);var E=Ff(a,l);f&&E&&(t.rangeCount!==1||t.anchorNode!==f.node||t.anchorOffset!==f.offset||t.focusNode!==E.node||t.focusOffset!==E.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),t.removeAllRanges(),p>l?(t.addRange(i),t.extend(E.node,E.offset)):(i.setEnd(E.node,E.offset),t.addRange(i)))}}for(i=[],t=a;t=t.parentNode;)t.nodeType===1&&i.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)t=i[a],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var rx=d&&"documentMode"in document&&11>=document.documentMode,fs=null,ac=null,va=null,oc=!1;function zf(t,i,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;oc||fs==null||fs!==Ne(l)||(l=fs,"selectionStart"in l&&sc(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),va&&xa(va,l)||(va=l,l=mo(ac,"onSelect"),0<l.length&&(i=new Zl("onSelect","select",null,i,a),t.push({event:i,listeners:l}),i.target=fs)))}function fo(t,i){var a={};return a[t.toLowerCase()]=i.toLowerCase(),a["Webkit"+t]="webkit"+i,a["Moz"+t]="moz"+i,a}var hs={animationend:fo("Animation","AnimationEnd"),animationiteration:fo("Animation","AnimationIteration"),animationstart:fo("Animation","AnimationStart"),transitionend:fo("Transition","TransitionEnd")},lc={},Bf={};d&&(Bf=document.createElement("div").style,"AnimationEvent"in window||(delete hs.animationend.animation,delete hs.animationiteration.animation,delete hs.animationstart.animation),"TransitionEvent"in window||delete hs.transitionend.transition);function ho(t){if(lc[t])return lc[t];if(!hs[t])return t;var i=hs[t],a;for(a in i)if(i.hasOwnProperty(a)&&a in Bf)return lc[t]=i[a];return t}var Hf=ho("animationend"),Vf=ho("animationiteration"),Gf=ho("animationstart"),jf=ho("transitionend"),Wf=new Map,Xf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function lr(t,i){Wf.set(t,i),c(i,[t])}for(var cc=0;cc<Xf.length;cc++){var uc=Xf[cc],sx=uc.toLowerCase(),ax=uc[0].toUpperCase()+uc.slice(1);lr(sx,"on"+ax)}lr(Hf,"onAnimationEnd"),lr(Vf,"onAnimationIteration"),lr(Gf,"onAnimationStart"),lr("dblclick","onDoubleClick"),lr("focusin","onFocus"),lr("focusout","onBlur"),lr(jf,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),c("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),c("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),c("onBeforeInput",["compositionend","keypress","textInput","paste"]),c("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _a="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ox=new Set("cancel close invalid load scroll toggle".split(" ").concat(_a));function $f(t,i,a){var l=t.type||"unknown-event";t.currentTarget=a,Ir(l,i,void 0,t),t.currentTarget=null}function qf(t,i){i=(i&4)!==0;for(var a=0;a<t.length;a++){var l=t[a],f=l.event;l=l.listeners;e:{var p=void 0;if(i)for(var E=l.length-1;0<=E;E--){var F=l[E],G=F.instance,oe=F.currentTarget;if(F=F.listener,G!==p&&f.isPropagationStopped())break e;$f(f,F,oe),p=G}else for(E=0;E<l.length;E++){if(F=l[E],G=F.instance,oe=F.currentTarget,F=F.listener,G!==p&&f.isPropagationStopped())break e;$f(f,F,oe),p=G}}}if(Ui)throw t=wi,Ui=!1,wi=null,t}function Vt(t,i){var a=i[vc];a===void 0&&(a=i[vc]=new Set);var l=t+"__bubble";a.has(l)||(Yf(i,t,2,!1),a.add(l))}function dc(t,i,a){var l=0;i&&(l|=4),Yf(a,t,l,i)}var po="_reactListening"+Math.random().toString(36).slice(2);function ya(t){if(!t[po]){t[po]=!0,r.forEach(function(a){a!=="selectionchange"&&(ox.has(a)||dc(a,!1,t),dc(a,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[po]||(i[po]=!0,dc("selectionchange",!1,i))}}function Yf(t,i,a,l){switch(vf(i)){case 1:var f=Sg;break;case 4:f=Mg;break;default:f=ql}a=f.bind(null,i,a,t),f=void 0,!tr||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),l?f!==void 0?t.addEventListener(i,a,{capture:!0,passive:f}):t.addEventListener(i,a,!0):f!==void 0?t.addEventListener(i,a,{passive:f}):t.addEventListener(i,a,!1)}function fc(t,i,a,l,f){var p=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var E=l.tag;if(E===3||E===4){var F=l.stateNode.containerInfo;if(F===f||F.nodeType===8&&F.parentNode===f)break;if(E===4)for(E=l.return;E!==null;){var G=E.tag;if((G===3||G===4)&&(G=E.stateNode.containerInfo,G===f||G.nodeType===8&&G.parentNode===f))return;E=E.return}for(;F!==null;){if(E=Ur(F),E===null)return;if(G=E.tag,G===5||G===6){l=p=E;continue e}F=F.parentNode}}l=l.return}vn(function(){var oe=p,Ae=W(a),Le=[];e:{var Te=Wf.get(t);if(Te!==void 0){var qe=Zl,tt=t;switch(t){case"keypress":if(oo(a)===0)break e;case"keydown":case"keyup":qe=kg;break;case"focusin":tt="focus",qe=ec;break;case"focusout":tt="blur",qe=ec;break;case"beforeblur":case"afterblur":qe=ec;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":qe=Sf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":qe=Tg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":qe=Bg;break;case Hf:case Vf:case Gf:qe=Cg;break;case jf:qe=Vg;break;case"scroll":qe=Eg;break;case"wheel":qe=jg;break;case"copy":case"cut":case"paste":qe=Pg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":qe=Ef}var rt=(i&4)!==0,en=!rt&&t==="scroll",Q=rt?Te!==null?Te+"Capture":null:Te;rt=[];for(var X=oe,re;X!==null;){re=X;var ke=re.stateNode;if(re.tag===5&&ke!==null&&(re=ke,Q!==null&&(ke=hn(X,Q),ke!=null&&rt.push(Sa(X,ke,re)))),en)break;X=X.return}0<rt.length&&(Te=new qe(Te,tt,null,a,Ae),Le.push({event:Te,listeners:rt}))}}if((i&7)===0){e:{if(Te=t==="mouseover"||t==="pointerover",qe=t==="mouseout"||t==="pointerout",Te&&a!==Ct&&(tt=a.relatedTarget||a.fromElement)&&(Ur(tt)||tt[Fi]))break e;if((qe||Te)&&(Te=Ae.window===Ae?Ae:(Te=Ae.ownerDocument)?Te.defaultView||Te.parentWindow:window,qe?(tt=a.relatedTarget||a.toElement,qe=oe,tt=tt?Ur(tt):null,tt!==null&&(en=Ve(tt),tt!==en||tt.tag!==5&&tt.tag!==6)&&(tt=null)):(qe=null,tt=oe),qe!==tt)){if(rt=Sf,ke="onMouseLeave",Q="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(rt=Ef,ke="onPointerLeave",Q="onPointerEnter",X="pointer"),en=qe==null?Te:gs(qe),re=tt==null?Te:gs(tt),Te=new rt(ke,X+"leave",qe,a,Ae),Te.target=en,Te.relatedTarget=re,ke=null,Ur(Ae)===oe&&(rt=new rt(Q,X+"enter",tt,a,Ae),rt.target=re,rt.relatedTarget=en,ke=rt),en=ke,qe&&tt)t:{for(rt=qe,Q=tt,X=0,re=rt;re;re=ps(re))X++;for(re=0,ke=Q;ke;ke=ps(ke))re++;for(;0<X-re;)rt=ps(rt),X--;for(;0<re-X;)Q=ps(Q),re--;for(;X--;){if(rt===Q||Q!==null&&rt===Q.alternate)break t;rt=ps(rt),Q=ps(Q)}rt=null}else rt=null;qe!==null&&Kf(Le,Te,qe,rt,!1),tt!==null&&en!==null&&Kf(Le,en,tt,rt,!0)}}e:{if(Te=oe?gs(oe):window,qe=Te.nodeName&&Te.nodeName.toLowerCase(),qe==="select"||qe==="input"&&Te.type==="file")var st=Zg;else if(Rf(Te))if(Nf)st=tx;else{st=Jg;var lt=Qg}else(qe=Te.nodeName)&&qe.toLowerCase()==="input"&&(Te.type==="checkbox"||Te.type==="radio")&&(st=ex);if(st&&(st=st(t,oe))){Pf(Le,st,a,Ae);break e}lt&&lt(t,Te,oe),t==="focusout"&&(lt=Te._wrapperState)&&lt.controlled&&Te.type==="number"&&Ke(Te,"number",Te.value)}switch(lt=oe?gs(oe):window,t){case"focusin":(Rf(lt)||lt.contentEditable==="true")&&(fs=lt,ac=oe,va=null);break;case"focusout":va=ac=fs=null;break;case"mousedown":oc=!0;break;case"contextmenu":case"mouseup":case"dragend":oc=!1,zf(Le,a,Ae);break;case"selectionchange":if(rx)break;case"keydown":case"keyup":zf(Le,a,Ae)}var ct;if(nc)e:{switch(t){case"compositionstart":var mt="onCompositionStart";break e;case"compositionend":mt="onCompositionEnd";break e;case"compositionupdate":mt="onCompositionUpdate";break e}mt=void 0}else ds?bf(t,a)&&(mt="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(mt="onCompositionStart");mt&&(wf&&a.locale!=="ko"&&(ds||mt!=="onCompositionStart"?mt==="onCompositionEnd"&&ds&&(ct=_f()):(or=Ae,Kl="value"in or?or.value:or.textContent,ds=!0)),lt=mo(oe,mt),0<lt.length&&(mt=new Mf(mt,t,null,a,Ae),Le.push({event:mt,listeners:lt}),ct?mt.data=ct:(ct=Cf(a),ct!==null&&(mt.data=ct)))),(ct=Xg?$g(t,a):qg(t,a))&&(oe=mo(oe,"onBeforeInput"),0<oe.length&&(Ae=new Mf("onBeforeInput","beforeinput",null,a,Ae),Le.push({event:Ae,listeners:oe}),Ae.data=ct))}qf(Le,i)})}function Sa(t,i,a){return{instance:t,listener:i,currentTarget:a}}function mo(t,i){for(var a=i+"Capture",l=[];t!==null;){var f=t,p=f.stateNode;f.tag===5&&p!==null&&(f=p,p=hn(t,a),p!=null&&l.unshift(Sa(t,p,f)),p=hn(t,i),p!=null&&l.push(Sa(t,p,f))),t=t.return}return l}function ps(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Kf(t,i,a,l,f){for(var p=i._reactName,E=[];a!==null&&a!==l;){var F=a,G=F.alternate,oe=F.stateNode;if(G!==null&&G===l)break;F.tag===5&&oe!==null&&(F=oe,f?(G=hn(a,p),G!=null&&E.unshift(Sa(a,G,F))):f||(G=hn(a,p),G!=null&&E.push(Sa(a,G,F)))),a=a.return}E.length!==0&&t.push({event:i,listeners:E})}var lx=/\r\n?/g,cx=/\u0000|\uFFFD/g;function Zf(t){return(typeof t=="string"?t:""+t).replace(lx,`
`).replace(cx,"")}function go(t,i,a){if(i=Zf(i),Zf(t)!==i&&a)throw Error(n(425))}function xo(){}var hc=null,pc=null;function mc(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var gc=typeof setTimeout=="function"?setTimeout:void 0,ux=typeof clearTimeout=="function"?clearTimeout:void 0,Qf=typeof Promise=="function"?Promise:void 0,dx=typeof queueMicrotask=="function"?queueMicrotask:typeof Qf<"u"?function(t){return Qf.resolve(null).then(t).catch(fx)}:gc;function fx(t){setTimeout(function(){throw t})}function xc(t,i){var a=i,l=0;do{var f=a.nextSibling;if(t.removeChild(a),f&&f.nodeType===8)if(a=f.data,a==="/$"){if(l===0){t.removeChild(f),da(i);return}l--}else a!=="$"&&a!=="$?"&&a!=="$!"||l++;a=f}while(a);da(i)}function cr(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return t}function Jf(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return t;i--}else a==="/$"&&i++}t=t.previousSibling}return null}var ms=Math.random().toString(36).slice(2),Ti="__reactFiber$"+ms,Ma="__reactProps$"+ms,Fi="__reactContainer$"+ms,vc="__reactEvents$"+ms,hx="__reactListeners$"+ms,px="__reactHandles$"+ms;function Ur(t){var i=t[Ti];if(i)return i;for(var a=t.parentNode;a;){if(i=a[Fi]||a[Ti]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(t=Jf(t);t!==null;){if(a=t[Ti])return a;t=Jf(t)}return i}t=a,a=t.parentNode}return null}function Ea(t){return t=t[Ti]||t[Fi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function gs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function vo(t){return t[Ma]||null}var _c=[],xs=-1;function ur(t){return{current:t}}function Gt(t){0>xs||(t.current=_c[xs],_c[xs]=null,xs--)}function Bt(t,i){xs++,_c[xs]=t.current,t.current=i}var dr={},Sn=ur(dr),Un=ur(!1),Fr=dr;function vs(t,i){var a=t.type.contextTypes;if(!a)return dr;var l=t.stateNode;if(l&&l.__reactInternalMemoizedUnmaskedChildContext===i)return l.__reactInternalMemoizedMaskedChildContext;var f={},p;for(p in a)f[p]=i[p];return l&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=f),f}function Fn(t){return t=t.childContextTypes,t!=null}function _o(){Gt(Un),Gt(Sn)}function eh(t,i,a){if(Sn.current!==dr)throw Error(n(168));Bt(Sn,i),Bt(Un,a)}function th(t,i,a){var l=t.stateNode;if(i=i.childContextTypes,typeof l.getChildContext!="function")return a;l=l.getChildContext();for(var f in l)if(!(f in i))throw Error(n(108,ie(t)||"Unknown",f));return ce({},a,l)}function yo(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||dr,Fr=Sn.current,Bt(Sn,t),Bt(Un,Un.current),!0}function nh(t,i,a){var l=t.stateNode;if(!l)throw Error(n(169));a?(t=th(t,i,Fr),l.__reactInternalMemoizedMergedChildContext=t,Gt(Un),Gt(Sn),Bt(Sn,t)):Gt(Un),Bt(Un,a)}var ki=null,So=!1,yc=!1;function ih(t){ki===null?ki=[t]:ki.push(t)}function mx(t){So=!0,ih(t)}function fr(){if(!yc&&ki!==null){yc=!0;var t=0,i=Ft;try{var a=ki;for(Ft=1;t<a.length;t++){var l=a[t];do l=l(!0);while(l!==null)}ki=null,So=!1}catch(f){throw ki!==null&&(ki=ki.slice(t+1)),Z(Je,fr),f}finally{Ft=i,yc=!1}}return null}var _s=[],ys=0,Mo=null,Eo=0,Jn=[],ei=0,kr=null,Oi=1,zi="";function Or(t,i){_s[ys++]=Eo,_s[ys++]=Mo,Mo=t,Eo=i}function rh(t,i,a){Jn[ei++]=Oi,Jn[ei++]=zi,Jn[ei++]=kr,kr=t;var l=Oi;t=zi;var f=32-pt(l)-1;l&=~(1<<f),a+=1;var p=32-pt(i)+f;if(30<p){var E=f-f%5;p=(l&(1<<E)-1).toString(32),l>>=E,f-=E,Oi=1<<32-pt(i)+f|a<<f|l,zi=p+t}else Oi=1<<p|a<<f|l,zi=t}function Sc(t){t.return!==null&&(Or(t,1),rh(t,1,0))}function Mc(t){for(;t===Mo;)Mo=_s[--ys],_s[ys]=null,Eo=_s[--ys],_s[ys]=null;for(;t===kr;)kr=Jn[--ei],Jn[ei]=null,zi=Jn[--ei],Jn[ei]=null,Oi=Jn[--ei],Jn[ei]=null}var Wn=null,Xn=null,Wt=!1,hi=null;function sh(t,i){var a=ri(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=t,i=t.deletions,i===null?(t.deletions=[a],t.flags|=16):i.push(a)}function ah(t,i){switch(t.tag){case 5:var a=t.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(t.stateNode=i,Wn=t,Xn=cr(i.firstChild),!0):!1;case 6:return i=t.pendingProps===""||i.nodeType!==3?null:i,i!==null?(t.stateNode=i,Wn=t,Xn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=kr!==null?{id:Oi,overflow:zi}:null,t.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ri(18,null,null,0),a.stateNode=i,a.return=t,t.child=a,Wn=t,Xn=null,!0):!1;default:return!1}}function Ec(t){return(t.mode&1)!==0&&(t.flags&128)===0}function wc(t){if(Wt){var i=Xn;if(i){var a=i;if(!ah(t,i)){if(Ec(t))throw Error(n(418));i=cr(a.nextSibling);var l=Wn;i&&ah(t,i)?sh(l,a):(t.flags=t.flags&-4097|2,Wt=!1,Wn=t)}}else{if(Ec(t))throw Error(n(418));t.flags=t.flags&-4097|2,Wt=!1,Wn=t}}}function oh(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Wn=t}function wo(t){if(t!==Wn)return!1;if(!Wt)return oh(t),Wt=!0,!1;var i;if((i=t.tag!==3)&&!(i=t.tag!==5)&&(i=t.type,i=i!=="head"&&i!=="body"&&!mc(t.type,t.memoizedProps)),i&&(i=Xn)){if(Ec(t))throw lh(),Error(n(418));for(;i;)sh(t,i),i=cr(i.nextSibling)}if(oh(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"){if(i===0){Xn=cr(t.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}t=t.nextSibling}Xn=null}}else Xn=Wn?cr(t.stateNode.nextSibling):null;return!0}function lh(){for(var t=Xn;t;)t=cr(t.nextSibling)}function Ss(){Xn=Wn=null,Wt=!1}function Tc(t){hi===null?hi=[t]:hi.push(t)}var gx=C.ReactCurrentBatchConfig;function wa(t,i,a){if(t=a.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(n(309));var l=a.stateNode}if(!l)throw Error(n(147,t));var f=l,p=""+t;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===p?i.ref:(i=function(E){var F=f.refs;E===null?delete F[p]:F[p]=E},i._stringRef=p,i)}if(typeof t!="string")throw Error(n(284));if(!a._owner)throw Error(n(290,t))}return t}function To(t,i){throw t=Object.prototype.toString.call(i),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t))}function ch(t){var i=t._init;return i(t._payload)}function uh(t){function i(Q,X){if(t){var re=Q.deletions;re===null?(Q.deletions=[X],Q.flags|=16):re.push(X)}}function a(Q,X){if(!t)return null;for(;X!==null;)i(Q,X),X=X.sibling;return null}function l(Q,X){for(Q=new Map;X!==null;)X.key!==null?Q.set(X.key,X):Q.set(X.index,X),X=X.sibling;return Q}function f(Q,X){return Q=yr(Q,X),Q.index=0,Q.sibling=null,Q}function p(Q,X,re){return Q.index=re,t?(re=Q.alternate,re!==null?(re=re.index,re<X?(Q.flags|=2,X):re):(Q.flags|=2,X)):(Q.flags|=1048576,X)}function E(Q){return t&&Q.alternate===null&&(Q.flags|=2),Q}function F(Q,X,re,ke){return X===null||X.tag!==6?(X=gu(re,Q.mode,ke),X.return=Q,X):(X=f(X,re),X.return=Q,X)}function G(Q,X,re,ke){var st=re.type;return st===I?Ae(Q,X,re.props.children,ke,re.key):X!==null&&(X.elementType===st||typeof st=="object"&&st!==null&&st.$$typeof===le&&ch(st)===X.type)?(ke=f(X,re.props),ke.ref=wa(Q,X,re),ke.return=Q,ke):(ke=Yo(re.type,re.key,re.props,null,Q.mode,ke),ke.ref=wa(Q,X,re),ke.return=Q,ke)}function oe(Q,X,re,ke){return X===null||X.tag!==4||X.stateNode.containerInfo!==re.containerInfo||X.stateNode.implementation!==re.implementation?(X=xu(re,Q.mode,ke),X.return=Q,X):(X=f(X,re.children||[]),X.return=Q,X)}function Ae(Q,X,re,ke,st){return X===null||X.tag!==7?(X=Xr(re,Q.mode,ke,st),X.return=Q,X):(X=f(X,re),X.return=Q,X)}function Le(Q,X,re){if(typeof X=="string"&&X!==""||typeof X=="number")return X=gu(""+X,Q.mode,re),X.return=Q,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case j:return re=Yo(X.type,X.key,X.props,null,Q.mode,re),re.ref=wa(Q,null,X),re.return=Q,re;case U:return X=xu(X,Q.mode,re),X.return=Q,X;case le:var ke=X._init;return Le(Q,ke(X._payload),re)}if(He(X)||te(X))return X=Xr(X,Q.mode,re,null),X.return=Q,X;To(Q,X)}return null}function Te(Q,X,re,ke){var st=X!==null?X.key:null;if(typeof re=="string"&&re!==""||typeof re=="number")return st!==null?null:F(Q,X,""+re,ke);if(typeof re=="object"&&re!==null){switch(re.$$typeof){case j:return re.key===st?G(Q,X,re,ke):null;case U:return re.key===st?oe(Q,X,re,ke):null;case le:return st=re._init,Te(Q,X,st(re._payload),ke)}if(He(re)||te(re))return st!==null?null:Ae(Q,X,re,ke,null);To(Q,re)}return null}function qe(Q,X,re,ke,st){if(typeof ke=="string"&&ke!==""||typeof ke=="number")return Q=Q.get(re)||null,F(X,Q,""+ke,st);if(typeof ke=="object"&&ke!==null){switch(ke.$$typeof){case j:return Q=Q.get(ke.key===null?re:ke.key)||null,G(X,Q,ke,st);case U:return Q=Q.get(ke.key===null?re:ke.key)||null,oe(X,Q,ke,st);case le:var lt=ke._init;return qe(Q,X,re,lt(ke._payload),st)}if(He(ke)||te(ke))return Q=Q.get(re)||null,Ae(X,Q,ke,st,null);To(X,ke)}return null}function tt(Q,X,re,ke){for(var st=null,lt=null,ct=X,mt=X=0,dn=null;ct!==null&&mt<re.length;mt++){ct.index>mt?(dn=ct,ct=null):dn=ct.sibling;var Ut=Te(Q,ct,re[mt],ke);if(Ut===null){ct===null&&(ct=dn);break}t&&ct&&Ut.alternate===null&&i(Q,ct),X=p(Ut,X,mt),lt===null?st=Ut:lt.sibling=Ut,lt=Ut,ct=dn}if(mt===re.length)return a(Q,ct),Wt&&Or(Q,mt),st;if(ct===null){for(;mt<re.length;mt++)ct=Le(Q,re[mt],ke),ct!==null&&(X=p(ct,X,mt),lt===null?st=ct:lt.sibling=ct,lt=ct);return Wt&&Or(Q,mt),st}for(ct=l(Q,ct);mt<re.length;mt++)dn=qe(ct,Q,mt,re[mt],ke),dn!==null&&(t&&dn.alternate!==null&&ct.delete(dn.key===null?mt:dn.key),X=p(dn,X,mt),lt===null?st=dn:lt.sibling=dn,lt=dn);return t&&ct.forEach(function(Sr){return i(Q,Sr)}),Wt&&Or(Q,mt),st}function rt(Q,X,re,ke){var st=te(re);if(typeof st!="function")throw Error(n(150));if(re=st.call(re),re==null)throw Error(n(151));for(var lt=st=null,ct=X,mt=X=0,dn=null,Ut=re.next();ct!==null&&!Ut.done;mt++,Ut=re.next()){ct.index>mt?(dn=ct,ct=null):dn=ct.sibling;var Sr=Te(Q,ct,Ut.value,ke);if(Sr===null){ct===null&&(ct=dn);break}t&&ct&&Sr.alternate===null&&i(Q,ct),X=p(Sr,X,mt),lt===null?st=Sr:lt.sibling=Sr,lt=Sr,ct=dn}if(Ut.done)return a(Q,ct),Wt&&Or(Q,mt),st;if(ct===null){for(;!Ut.done;mt++,Ut=re.next())Ut=Le(Q,Ut.value,ke),Ut!==null&&(X=p(Ut,X,mt),lt===null?st=Ut:lt.sibling=Ut,lt=Ut);return Wt&&Or(Q,mt),st}for(ct=l(Q,ct);!Ut.done;mt++,Ut=re.next())Ut=qe(ct,Q,mt,Ut.value,ke),Ut!==null&&(t&&Ut.alternate!==null&&ct.delete(Ut.key===null?mt:Ut.key),X=p(Ut,X,mt),lt===null?st=Ut:lt.sibling=Ut,lt=Ut);return t&&ct.forEach(function(Yx){return i(Q,Yx)}),Wt&&Or(Q,mt),st}function en(Q,X,re,ke){if(typeof re=="object"&&re!==null&&re.type===I&&re.key===null&&(re=re.props.children),typeof re=="object"&&re!==null){switch(re.$$typeof){case j:e:{for(var st=re.key,lt=X;lt!==null;){if(lt.key===st){if(st=re.type,st===I){if(lt.tag===7){a(Q,lt.sibling),X=f(lt,re.props.children),X.return=Q,Q=X;break e}}else if(lt.elementType===st||typeof st=="object"&&st!==null&&st.$$typeof===le&&ch(st)===lt.type){a(Q,lt.sibling),X=f(lt,re.props),X.ref=wa(Q,lt,re),X.return=Q,Q=X;break e}a(Q,lt);break}else i(Q,lt);lt=lt.sibling}re.type===I?(X=Xr(re.props.children,Q.mode,ke,re.key),X.return=Q,Q=X):(ke=Yo(re.type,re.key,re.props,null,Q.mode,ke),ke.ref=wa(Q,X,re),ke.return=Q,Q=ke)}return E(Q);case U:e:{for(lt=re.key;X!==null;){if(X.key===lt)if(X.tag===4&&X.stateNode.containerInfo===re.containerInfo&&X.stateNode.implementation===re.implementation){a(Q,X.sibling),X=f(X,re.children||[]),X.return=Q,Q=X;break e}else{a(Q,X);break}else i(Q,X);X=X.sibling}X=xu(re,Q.mode,ke),X.return=Q,Q=X}return E(Q);case le:return lt=re._init,en(Q,X,lt(re._payload),ke)}if(He(re))return tt(Q,X,re,ke);if(te(re))return rt(Q,X,re,ke);To(Q,re)}return typeof re=="string"&&re!==""||typeof re=="number"?(re=""+re,X!==null&&X.tag===6?(a(Q,X.sibling),X=f(X,re),X.return=Q,Q=X):(a(Q,X),X=gu(re,Q.mode,ke),X.return=Q,Q=X),E(Q)):a(Q,X)}return en}var Ms=uh(!0),dh=uh(!1),Ao=ur(null),bo=null,Es=null,Ac=null;function bc(){Ac=Es=bo=null}function Cc(t){var i=Ao.current;Gt(Ao),t._currentValue=i}function Rc(t,i,a){for(;t!==null;){var l=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),t===a)break;t=t.return}}function ws(t,i){bo=t,Ac=Es=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&i)!==0&&(kn=!0),t.firstContext=null)}function ti(t){var i=t._currentValue;if(Ac!==t)if(t={context:t,memoizedValue:i,next:null},Es===null){if(bo===null)throw Error(n(308));Es=t,bo.dependencies={lanes:0,firstContext:t}}else Es=Es.next=t;return i}var zr=null;function Pc(t){zr===null?zr=[t]:zr.push(t)}function fh(t,i,a,l){var f=i.interleaved;return f===null?(a.next=a,Pc(i)):(a.next=f.next,f.next=a),i.interleaved=a,Bi(t,l)}function Bi(t,i){t.lanes|=i;var a=t.alternate;for(a!==null&&(a.lanes|=i),a=t,t=t.return;t!==null;)t.childLanes|=i,a=t.alternate,a!==null&&(a.childLanes|=i),a=t,t=t.return;return a.tag===3?a.stateNode:null}var hr=!1;function Nc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function hh(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Hi(t,i){return{eventTime:t,lane:i,tag:0,payload:null,callback:null,next:null}}function pr(t,i,a){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(Nt&2)!==0){var f=l.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),l.pending=i,Bi(t,a)}return f=l.interleaved,f===null?(i.next=i,Pc(l)):(i.next=f.next,f.next=i),l.interleaved=i,Bi(t,a)}function Co(t,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var l=i.lanes;l&=t.pendingLanes,a|=l,i.lanes=a,Wl(t,a)}}function ph(t,i){var a=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var f=null,p=null;if(a=a.firstBaseUpdate,a!==null){do{var E={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};p===null?f=p=E:p=p.next=E,a=a.next}while(a!==null);p===null?f=p=i:p=p.next=i}else f=p=i;a={baseState:l.baseState,firstBaseUpdate:f,lastBaseUpdate:p,shared:l.shared,effects:l.effects},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=i:t.next=i,a.lastBaseUpdate=i}function Ro(t,i,a,l){var f=t.updateQueue;hr=!1;var p=f.firstBaseUpdate,E=f.lastBaseUpdate,F=f.shared.pending;if(F!==null){f.shared.pending=null;var G=F,oe=G.next;G.next=null,E===null?p=oe:E.next=oe,E=G;var Ae=t.alternate;Ae!==null&&(Ae=Ae.updateQueue,F=Ae.lastBaseUpdate,F!==E&&(F===null?Ae.firstBaseUpdate=oe:F.next=oe,Ae.lastBaseUpdate=G))}if(p!==null){var Le=f.baseState;E=0,Ae=oe=G=null,F=p;do{var Te=F.lane,qe=F.eventTime;if((l&Te)===Te){Ae!==null&&(Ae=Ae.next={eventTime:qe,lane:0,tag:F.tag,payload:F.payload,callback:F.callback,next:null});e:{var tt=t,rt=F;switch(Te=i,qe=a,rt.tag){case 1:if(tt=rt.payload,typeof tt=="function"){Le=tt.call(qe,Le,Te);break e}Le=tt;break e;case 3:tt.flags=tt.flags&-65537|128;case 0:if(tt=rt.payload,Te=typeof tt=="function"?tt.call(qe,Le,Te):tt,Te==null)break e;Le=ce({},Le,Te);break e;case 2:hr=!0}}F.callback!==null&&F.lane!==0&&(t.flags|=64,Te=f.effects,Te===null?f.effects=[F]:Te.push(F))}else qe={eventTime:qe,lane:Te,tag:F.tag,payload:F.payload,callback:F.callback,next:null},Ae===null?(oe=Ae=qe,G=Le):Ae=Ae.next=qe,E|=Te;if(F=F.next,F===null){if(F=f.shared.pending,F===null)break;Te=F,F=Te.next,Te.next=null,f.lastBaseUpdate=Te,f.shared.pending=null}}while(!0);if(Ae===null&&(G=Le),f.baseState=G,f.firstBaseUpdate=oe,f.lastBaseUpdate=Ae,i=f.shared.interleaved,i!==null){f=i;do E|=f.lane,f=f.next;while(f!==i)}else p===null&&(f.shared.lanes=0);Vr|=E,t.lanes=E,t.memoizedState=Le}}function mh(t,i,a){if(t=i.effects,i.effects=null,t!==null)for(i=0;i<t.length;i++){var l=t[i],f=l.callback;if(f!==null){if(l.callback=null,l=a,typeof f!="function")throw Error(n(191,f));f.call(l)}}}var Ta={},Ai=ur(Ta),Aa=ur(Ta),ba=ur(Ta);function Br(t){if(t===Ta)throw Error(n(174));return t}function Lc(t,i){switch(Bt(ba,i),Bt(Aa,t),Bt(Ai,Ta),t=i.nodeType,t){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ze(null,"");break;default:t=t===8?i.parentNode:i,i=t.namespaceURI||null,t=t.tagName,i=Ze(i,t)}Gt(Ai),Bt(Ai,i)}function Ts(){Gt(Ai),Gt(Aa),Gt(ba)}function gh(t){Br(ba.current);var i=Br(Ai.current),a=Ze(i,t.type);i!==a&&(Bt(Aa,t),Bt(Ai,a))}function Dc(t){Aa.current===t&&(Gt(Ai),Gt(Aa))}var $t=ur(0);function Po(t){for(var i=t;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Ic=[];function Uc(){for(var t=0;t<Ic.length;t++)Ic[t]._workInProgressVersionPrimary=null;Ic.length=0}var No=C.ReactCurrentDispatcher,Fc=C.ReactCurrentBatchConfig,Hr=0,qt=null,sn=null,cn=null,Lo=!1,Ca=!1,Ra=0,xx=0;function Mn(){throw Error(n(321))}function kc(t,i){if(i===null)return!1;for(var a=0;a<i.length&&a<t.length;a++)if(!fi(t[a],i[a]))return!1;return!0}function Oc(t,i,a,l,f,p){if(Hr=p,qt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,No.current=t===null||t.memoizedState===null?Sx:Mx,t=a(l,f),Ca){p=0;do{if(Ca=!1,Ra=0,25<=p)throw Error(n(301));p+=1,cn=sn=null,i.updateQueue=null,No.current=Ex,t=a(l,f)}while(Ca)}if(No.current=Uo,i=sn!==null&&sn.next!==null,Hr=0,cn=sn=qt=null,Lo=!1,i)throw Error(n(300));return t}function zc(){var t=Ra!==0;return Ra=0,t}function bi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?qt.memoizedState=cn=t:cn=cn.next=t,cn}function ni(){if(sn===null){var t=qt.alternate;t=t!==null?t.memoizedState:null}else t=sn.next;var i=cn===null?qt.memoizedState:cn.next;if(i!==null)cn=i,sn=t;else{if(t===null)throw Error(n(310));sn=t,t={memoizedState:sn.memoizedState,baseState:sn.baseState,baseQueue:sn.baseQueue,queue:sn.queue,next:null},cn===null?qt.memoizedState=cn=t:cn=cn.next=t}return cn}function Pa(t,i){return typeof i=="function"?i(t):i}function Bc(t){var i=ni(),a=i.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var l=sn,f=l.baseQueue,p=a.pending;if(p!==null){if(f!==null){var E=f.next;f.next=p.next,p.next=E}l.baseQueue=f=p,a.pending=null}if(f!==null){p=f.next,l=l.baseState;var F=E=null,G=null,oe=p;do{var Ae=oe.lane;if((Hr&Ae)===Ae)G!==null&&(G=G.next={lane:0,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null}),l=oe.hasEagerState?oe.eagerState:t(l,oe.action);else{var Le={lane:Ae,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null};G===null?(F=G=Le,E=l):G=G.next=Le,qt.lanes|=Ae,Vr|=Ae}oe=oe.next}while(oe!==null&&oe!==p);G===null?E=l:G.next=F,fi(l,i.memoizedState)||(kn=!0),i.memoizedState=l,i.baseState=E,i.baseQueue=G,a.lastRenderedState=l}if(t=a.interleaved,t!==null){f=t;do p=f.lane,qt.lanes|=p,Vr|=p,f=f.next;while(f!==t)}else f===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Hc(t){var i=ni(),a=i.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var l=a.dispatch,f=a.pending,p=i.memoizedState;if(f!==null){a.pending=null;var E=f=f.next;do p=t(p,E.action),E=E.next;while(E!==f);fi(p,i.memoizedState)||(kn=!0),i.memoizedState=p,i.baseQueue===null&&(i.baseState=p),a.lastRenderedState=p}return[p,l]}function xh(){}function vh(t,i){var a=qt,l=ni(),f=i(),p=!fi(l.memoizedState,f);if(p&&(l.memoizedState=f,kn=!0),l=l.queue,Vc(Sh.bind(null,a,l,t),[t]),l.getSnapshot!==i||p||cn!==null&&cn.memoizedState.tag&1){if(a.flags|=2048,Na(9,yh.bind(null,a,l,f,i),void 0,null),un===null)throw Error(n(349));(Hr&30)!==0||_h(a,i,f)}return f}function _h(t,i,a){t.flags|=16384,t={getSnapshot:i,value:a},i=qt.updateQueue,i===null?(i={lastEffect:null,stores:null},qt.updateQueue=i,i.stores=[t]):(a=i.stores,a===null?i.stores=[t]:a.push(t))}function yh(t,i,a,l){i.value=a,i.getSnapshot=l,Mh(i)&&Eh(t)}function Sh(t,i,a){return a(function(){Mh(i)&&Eh(t)})}function Mh(t){var i=t.getSnapshot;t=t.value;try{var a=i();return!fi(t,a)}catch{return!0}}function Eh(t){var i=Bi(t,1);i!==null&&xi(i,t,1,-1)}function wh(t){var i=bi();return typeof t=="function"&&(t=t()),i.memoizedState=i.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Pa,lastRenderedState:t},i.queue=t,t=t.dispatch=yx.bind(null,qt,t),[i.memoizedState,t]}function Na(t,i,a,l){return t={tag:t,create:i,destroy:a,deps:l,next:null},i=qt.updateQueue,i===null?(i={lastEffect:null,stores:null},qt.updateQueue=i,i.lastEffect=t.next=t):(a=i.lastEffect,a===null?i.lastEffect=t.next=t:(l=a.next,a.next=t,t.next=l,i.lastEffect=t)),t}function Th(){return ni().memoizedState}function Do(t,i,a,l){var f=bi();qt.flags|=t,f.memoizedState=Na(1|i,a,void 0,l===void 0?null:l)}function Io(t,i,a,l){var f=ni();l=l===void 0?null:l;var p=void 0;if(sn!==null){var E=sn.memoizedState;if(p=E.destroy,l!==null&&kc(l,E.deps)){f.memoizedState=Na(i,a,p,l);return}}qt.flags|=t,f.memoizedState=Na(1|i,a,p,l)}function Ah(t,i){return Do(8390656,8,t,i)}function Vc(t,i){return Io(2048,8,t,i)}function bh(t,i){return Io(4,2,t,i)}function Ch(t,i){return Io(4,4,t,i)}function Rh(t,i){if(typeof i=="function")return t=t(),i(t),function(){i(null)};if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Ph(t,i,a){return a=a!=null?a.concat([t]):null,Io(4,4,Rh.bind(null,i,t),a)}function Gc(){}function Nh(t,i){var a=ni();i=i===void 0?null:i;var l=a.memoizedState;return l!==null&&i!==null&&kc(i,l[1])?l[0]:(a.memoizedState=[t,i],t)}function Lh(t,i){var a=ni();i=i===void 0?null:i;var l=a.memoizedState;return l!==null&&i!==null&&kc(i,l[1])?l[0]:(t=t(),a.memoizedState=[t,i],t)}function Dh(t,i,a){return(Hr&21)===0?(t.baseState&&(t.baseState=!1,kn=!0),t.memoizedState=a):(fi(a,i)||(a=Xt(),qt.lanes|=a,Vr|=a,t.baseState=!0),i)}function vx(t,i){var a=Ft;Ft=a!==0&&4>a?a:4,t(!0);var l=Fc.transition;Fc.transition={};try{t(!1),i()}finally{Ft=a,Fc.transition=l}}function Ih(){return ni().memoizedState}function _x(t,i,a){var l=vr(t);if(a={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null},Uh(t))Fh(i,a);else if(a=fh(t,i,a,l),a!==null){var f=Nn();xi(a,t,l,f),kh(a,i,l)}}function yx(t,i,a){var l=vr(t),f={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null};if(Uh(t))Fh(i,f);else{var p=t.alternate;if(t.lanes===0&&(p===null||p.lanes===0)&&(p=i.lastRenderedReducer,p!==null))try{var E=i.lastRenderedState,F=p(E,a);if(f.hasEagerState=!0,f.eagerState=F,fi(F,E)){var G=i.interleaved;G===null?(f.next=f,Pc(i)):(f.next=G.next,G.next=f),i.interleaved=f;return}}catch{}finally{}a=fh(t,i,f,l),a!==null&&(f=Nn(),xi(a,t,l,f),kh(a,i,l))}}function Uh(t){var i=t.alternate;return t===qt||i!==null&&i===qt}function Fh(t,i){Ca=Lo=!0;var a=t.pending;a===null?i.next=i:(i.next=a.next,a.next=i),t.pending=i}function kh(t,i,a){if((a&4194240)!==0){var l=i.lanes;l&=t.pendingLanes,a|=l,i.lanes=a,Wl(t,a)}}var Uo={readContext:ti,useCallback:Mn,useContext:Mn,useEffect:Mn,useImperativeHandle:Mn,useInsertionEffect:Mn,useLayoutEffect:Mn,useMemo:Mn,useReducer:Mn,useRef:Mn,useState:Mn,useDebugValue:Mn,useDeferredValue:Mn,useTransition:Mn,useMutableSource:Mn,useSyncExternalStore:Mn,useId:Mn,unstable_isNewReconciler:!1},Sx={readContext:ti,useCallback:function(t,i){return bi().memoizedState=[t,i===void 0?null:i],t},useContext:ti,useEffect:Ah,useImperativeHandle:function(t,i,a){return a=a!=null?a.concat([t]):null,Do(4194308,4,Rh.bind(null,i,t),a)},useLayoutEffect:function(t,i){return Do(4194308,4,t,i)},useInsertionEffect:function(t,i){return Do(4,2,t,i)},useMemo:function(t,i){var a=bi();return i=i===void 0?null:i,t=t(),a.memoizedState=[t,i],t},useReducer:function(t,i,a){var l=bi();return i=a!==void 0?a(i):i,l.memoizedState=l.baseState=i,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},l.queue=t,t=t.dispatch=_x.bind(null,qt,t),[l.memoizedState,t]},useRef:function(t){var i=bi();return t={current:t},i.memoizedState=t},useState:wh,useDebugValue:Gc,useDeferredValue:function(t){return bi().memoizedState=t},useTransition:function(){var t=wh(!1),i=t[0];return t=vx.bind(null,t[1]),bi().memoizedState=t,[i,t]},useMutableSource:function(){},useSyncExternalStore:function(t,i,a){var l=qt,f=bi();if(Wt){if(a===void 0)throw Error(n(407));a=a()}else{if(a=i(),un===null)throw Error(n(349));(Hr&30)!==0||_h(l,i,a)}f.memoizedState=a;var p={value:a,getSnapshot:i};return f.queue=p,Ah(Sh.bind(null,l,p,t),[t]),l.flags|=2048,Na(9,yh.bind(null,l,p,a,i),void 0,null),a},useId:function(){var t=bi(),i=un.identifierPrefix;if(Wt){var a=zi,l=Oi;a=(l&~(1<<32-pt(l)-1)).toString(32)+a,i=":"+i+"R"+a,a=Ra++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=xx++,i=":"+i+"r"+a.toString(32)+":";return t.memoizedState=i},unstable_isNewReconciler:!1},Mx={readContext:ti,useCallback:Nh,useContext:ti,useEffect:Vc,useImperativeHandle:Ph,useInsertionEffect:bh,useLayoutEffect:Ch,useMemo:Lh,useReducer:Bc,useRef:Th,useState:function(){return Bc(Pa)},useDebugValue:Gc,useDeferredValue:function(t){var i=ni();return Dh(i,sn.memoizedState,t)},useTransition:function(){var t=Bc(Pa)[0],i=ni().memoizedState;return[t,i]},useMutableSource:xh,useSyncExternalStore:vh,useId:Ih,unstable_isNewReconciler:!1},Ex={readContext:ti,useCallback:Nh,useContext:ti,useEffect:Vc,useImperativeHandle:Ph,useInsertionEffect:bh,useLayoutEffect:Ch,useMemo:Lh,useReducer:Hc,useRef:Th,useState:function(){return Hc(Pa)},useDebugValue:Gc,useDeferredValue:function(t){var i=ni();return sn===null?i.memoizedState=t:Dh(i,sn.memoizedState,t)},useTransition:function(){var t=Hc(Pa)[0],i=ni().memoizedState;return[t,i]},useMutableSource:xh,useSyncExternalStore:vh,useId:Ih,unstable_isNewReconciler:!1};function pi(t,i){if(t&&t.defaultProps){i=ce({},i),t=t.defaultProps;for(var a in t)i[a]===void 0&&(i[a]=t[a]);return i}return i}function jc(t,i,a,l){i=t.memoizedState,a=a(l,i),a=a==null?i:ce({},i,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Fo={isMounted:function(t){return(t=t._reactInternals)?Ve(t)===t:!1},enqueueSetState:function(t,i,a){t=t._reactInternals;var l=Nn(),f=vr(t),p=Hi(l,f);p.payload=i,a!=null&&(p.callback=a),i=pr(t,p,f),i!==null&&(xi(i,t,f,l),Co(i,t,f))},enqueueReplaceState:function(t,i,a){t=t._reactInternals;var l=Nn(),f=vr(t),p=Hi(l,f);p.tag=1,p.payload=i,a!=null&&(p.callback=a),i=pr(t,p,f),i!==null&&(xi(i,t,f,l),Co(i,t,f))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var a=Nn(),l=vr(t),f=Hi(a,l);f.tag=2,i!=null&&(f.callback=i),i=pr(t,f,l),i!==null&&(xi(i,t,l,a),Co(i,t,l))}};function Oh(t,i,a,l,f,p,E){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,p,E):i.prototype&&i.prototype.isPureReactComponent?!xa(a,l)||!xa(f,p):!0}function zh(t,i,a){var l=!1,f=dr,p=i.contextType;return typeof p=="object"&&p!==null?p=ti(p):(f=Fn(i)?Fr:Sn.current,l=i.contextTypes,p=(l=l!=null)?vs(t,f):dr),i=new i(a,p),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Fo,t.stateNode=i,i._reactInternals=t,l&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=f,t.__reactInternalMemoizedMaskedChildContext=p),i}function Bh(t,i,a,l){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,l),i.state!==t&&Fo.enqueueReplaceState(i,i.state,null)}function Wc(t,i,a,l){var f=t.stateNode;f.props=a,f.state=t.memoizedState,f.refs={},Nc(t);var p=i.contextType;typeof p=="object"&&p!==null?f.context=ti(p):(p=Fn(i)?Fr:Sn.current,f.context=vs(t,p)),f.state=t.memoizedState,p=i.getDerivedStateFromProps,typeof p=="function"&&(jc(t,i,p,a),f.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Fo.enqueueReplaceState(f,f.state,null),Ro(t,a,f,l),f.state=t.memoizedState),typeof f.componentDidMount=="function"&&(t.flags|=4194308)}function As(t,i){try{var a="",l=i;do a+=he(l),l=l.return;while(l);var f=a}catch(p){f=`
Error generating stack: `+p.message+`
`+p.stack}return{value:t,source:i,stack:f,digest:null}}function Xc(t,i,a){return{value:t,source:null,stack:a??null,digest:i??null}}function $c(t,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var wx=typeof WeakMap=="function"?WeakMap:Map;function Hh(t,i,a){a=Hi(-1,a),a.tag=3,a.payload={element:null};var l=i.value;return a.callback=function(){Go||(Go=!0,lu=l),$c(t,i)},a}function Vh(t,i,a){a=Hi(-1,a),a.tag=3;var l=t.type.getDerivedStateFromError;if(typeof l=="function"){var f=i.value;a.payload=function(){return l(f)},a.callback=function(){$c(t,i)}}var p=t.stateNode;return p!==null&&typeof p.componentDidCatch=="function"&&(a.callback=function(){$c(t,i),typeof l!="function"&&(gr===null?gr=new Set([this]):gr.add(this));var E=i.stack;this.componentDidCatch(i.value,{componentStack:E!==null?E:""})}),a}function Gh(t,i,a){var l=t.pingCache;if(l===null){l=t.pingCache=new wx;var f=new Set;l.set(i,f)}else f=l.get(i),f===void 0&&(f=new Set,l.set(i,f));f.has(a)||(f.add(a),t=Ox.bind(null,t,i,a),i.then(t,t))}function jh(t){do{var i;if((i=t.tag===13)&&(i=t.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return t;t=t.return}while(t!==null);return null}function Wh(t,i,a,l,f){return(t.mode&1)===0?(t===i?t.flags|=65536:(t.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Hi(-1,1),i.tag=2,pr(a,i,1))),a.lanes|=1),t):(t.flags|=65536,t.lanes=f,t)}var Tx=C.ReactCurrentOwner,kn=!1;function Pn(t,i,a,l){i.child=t===null?dh(i,null,a,l):Ms(i,t.child,a,l)}function Xh(t,i,a,l,f){a=a.render;var p=i.ref;return ws(i,f),l=Oc(t,i,a,l,p,f),a=zc(),t!==null&&!kn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~f,Vi(t,i,f)):(Wt&&a&&Sc(i),i.flags|=1,Pn(t,i,l,f),i.child)}function $h(t,i,a,l,f){if(t===null){var p=a.type;return typeof p=="function"&&!mu(p)&&p.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=p,qh(t,i,p,l,f)):(t=Yo(a.type,null,l,i,i.mode,f),t.ref=i.ref,t.return=i,i.child=t)}if(p=t.child,(t.lanes&f)===0){var E=p.memoizedProps;if(a=a.compare,a=a!==null?a:xa,a(E,l)&&t.ref===i.ref)return Vi(t,i,f)}return i.flags|=1,t=yr(p,l),t.ref=i.ref,t.return=i,i.child=t}function qh(t,i,a,l,f){if(t!==null){var p=t.memoizedProps;if(xa(p,l)&&t.ref===i.ref)if(kn=!1,i.pendingProps=l=p,(t.lanes&f)!==0)(t.flags&131072)!==0&&(kn=!0);else return i.lanes=t.lanes,Vi(t,i,f)}return qc(t,i,a,l,f)}function Yh(t,i,a){var l=i.pendingProps,f=l.children,p=t!==null?t.memoizedState:null;if(l.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Bt(Cs,$n),$n|=a;else{if((a&1073741824)===0)return t=p!==null?p.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:t,cachePool:null,transitions:null},i.updateQueue=null,Bt(Cs,$n),$n|=t,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},l=p!==null?p.baseLanes:a,Bt(Cs,$n),$n|=l}else p!==null?(l=p.baseLanes|a,i.memoizedState=null):l=a,Bt(Cs,$n),$n|=l;return Pn(t,i,f,a),i.child}function Kh(t,i){var a=i.ref;(t===null&&a!==null||t!==null&&t.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function qc(t,i,a,l,f){var p=Fn(a)?Fr:Sn.current;return p=vs(i,p),ws(i,f),a=Oc(t,i,a,l,p,f),l=zc(),t!==null&&!kn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~f,Vi(t,i,f)):(Wt&&l&&Sc(i),i.flags|=1,Pn(t,i,a,f),i.child)}function Zh(t,i,a,l,f){if(Fn(a)){var p=!0;yo(i)}else p=!1;if(ws(i,f),i.stateNode===null)Oo(t,i),zh(i,a,l),Wc(i,a,l,f),l=!0;else if(t===null){var E=i.stateNode,F=i.memoizedProps;E.props=F;var G=E.context,oe=a.contextType;typeof oe=="object"&&oe!==null?oe=ti(oe):(oe=Fn(a)?Fr:Sn.current,oe=vs(i,oe));var Ae=a.getDerivedStateFromProps,Le=typeof Ae=="function"||typeof E.getSnapshotBeforeUpdate=="function";Le||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(F!==l||G!==oe)&&Bh(i,E,l,oe),hr=!1;var Te=i.memoizedState;E.state=Te,Ro(i,l,E,f),G=i.memoizedState,F!==l||Te!==G||Un.current||hr?(typeof Ae=="function"&&(jc(i,a,Ae,l),G=i.memoizedState),(F=hr||Oh(i,a,F,l,Te,G,oe))?(Le||typeof E.UNSAFE_componentWillMount!="function"&&typeof E.componentWillMount!="function"||(typeof E.componentWillMount=="function"&&E.componentWillMount(),typeof E.UNSAFE_componentWillMount=="function"&&E.UNSAFE_componentWillMount()),typeof E.componentDidMount=="function"&&(i.flags|=4194308)):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=G),E.props=l,E.state=G,E.context=oe,l=F):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{E=i.stateNode,hh(t,i),F=i.memoizedProps,oe=i.type===i.elementType?F:pi(i.type,F),E.props=oe,Le=i.pendingProps,Te=E.context,G=a.contextType,typeof G=="object"&&G!==null?G=ti(G):(G=Fn(a)?Fr:Sn.current,G=vs(i,G));var qe=a.getDerivedStateFromProps;(Ae=typeof qe=="function"||typeof E.getSnapshotBeforeUpdate=="function")||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(F!==Le||Te!==G)&&Bh(i,E,l,G),hr=!1,Te=i.memoizedState,E.state=Te,Ro(i,l,E,f);var tt=i.memoizedState;F!==Le||Te!==tt||Un.current||hr?(typeof qe=="function"&&(jc(i,a,qe,l),tt=i.memoizedState),(oe=hr||Oh(i,a,oe,l,Te,tt,G)||!1)?(Ae||typeof E.UNSAFE_componentWillUpdate!="function"&&typeof E.componentWillUpdate!="function"||(typeof E.componentWillUpdate=="function"&&E.componentWillUpdate(l,tt,G),typeof E.UNSAFE_componentWillUpdate=="function"&&E.UNSAFE_componentWillUpdate(l,tt,G)),typeof E.componentDidUpdate=="function"&&(i.flags|=4),typeof E.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof E.componentDidUpdate!="function"||F===t.memoizedProps&&Te===t.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||F===t.memoizedProps&&Te===t.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=tt),E.props=l,E.state=tt,E.context=G,l=oe):(typeof E.componentDidUpdate!="function"||F===t.memoizedProps&&Te===t.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||F===t.memoizedProps&&Te===t.memoizedState||(i.flags|=1024),l=!1)}return Yc(t,i,a,l,p,f)}function Yc(t,i,a,l,f,p){Kh(t,i);var E=(i.flags&128)!==0;if(!l&&!E)return f&&nh(i,a,!1),Vi(t,i,p);l=i.stateNode,Tx.current=i;var F=E&&typeof a.getDerivedStateFromError!="function"?null:l.render();return i.flags|=1,t!==null&&E?(i.child=Ms(i,t.child,null,p),i.child=Ms(i,null,F,p)):Pn(t,i,F,p),i.memoizedState=l.state,f&&nh(i,a,!0),i.child}function Qh(t){var i=t.stateNode;i.pendingContext?eh(t,i.pendingContext,i.pendingContext!==i.context):i.context&&eh(t,i.context,!1),Lc(t,i.containerInfo)}function Jh(t,i,a,l,f){return Ss(),Tc(f),i.flags|=256,Pn(t,i,a,l),i.child}var Kc={dehydrated:null,treeContext:null,retryLane:0};function Zc(t){return{baseLanes:t,cachePool:null,transitions:null}}function ep(t,i,a){var l=i.pendingProps,f=$t.current,p=!1,E=(i.flags&128)!==0,F;if((F=E)||(F=t!==null&&t.memoizedState===null?!1:(f&2)!==0),F?(p=!0,i.flags&=-129):(t===null||t.memoizedState!==null)&&(f|=1),Bt($t,f&1),t===null)return wc(i),t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((i.mode&1)===0?i.lanes=1:t.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(E=l.children,t=l.fallback,p?(l=i.mode,p=i.child,E={mode:"hidden",children:E},(l&1)===0&&p!==null?(p.childLanes=0,p.pendingProps=E):p=Ko(E,l,0,null),t=Xr(t,l,a,null),p.return=i,t.return=i,p.sibling=t,i.child=p,i.child.memoizedState=Zc(a),i.memoizedState=Kc,t):Qc(i,E));if(f=t.memoizedState,f!==null&&(F=f.dehydrated,F!==null))return Ax(t,i,E,l,F,f,a);if(p){p=l.fallback,E=i.mode,f=t.child,F=f.sibling;var G={mode:"hidden",children:l.children};return(E&1)===0&&i.child!==f?(l=i.child,l.childLanes=0,l.pendingProps=G,i.deletions=null):(l=yr(f,G),l.subtreeFlags=f.subtreeFlags&14680064),F!==null?p=yr(F,p):(p=Xr(p,E,a,null),p.flags|=2),p.return=i,l.return=i,l.sibling=p,i.child=l,l=p,p=i.child,E=t.child.memoizedState,E=E===null?Zc(a):{baseLanes:E.baseLanes|a,cachePool:null,transitions:E.transitions},p.memoizedState=E,p.childLanes=t.childLanes&~a,i.memoizedState=Kc,l}return p=t.child,t=p.sibling,l=yr(p,{mode:"visible",children:l.children}),(i.mode&1)===0&&(l.lanes=a),l.return=i,l.sibling=null,t!==null&&(a=i.deletions,a===null?(i.deletions=[t],i.flags|=16):a.push(t)),i.child=l,i.memoizedState=null,l}function Qc(t,i){return i=Ko({mode:"visible",children:i},t.mode,0,null),i.return=t,t.child=i}function ko(t,i,a,l){return l!==null&&Tc(l),Ms(i,t.child,null,a),t=Qc(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function Ax(t,i,a,l,f,p,E){if(a)return i.flags&256?(i.flags&=-257,l=Xc(Error(n(422))),ko(t,i,E,l)):i.memoizedState!==null?(i.child=t.child,i.flags|=128,null):(p=l.fallback,f=i.mode,l=Ko({mode:"visible",children:l.children},f,0,null),p=Xr(p,f,E,null),p.flags|=2,l.return=i,p.return=i,l.sibling=p,i.child=l,(i.mode&1)!==0&&Ms(i,t.child,null,E),i.child.memoizedState=Zc(E),i.memoizedState=Kc,p);if((i.mode&1)===0)return ko(t,i,E,null);if(f.data==="$!"){if(l=f.nextSibling&&f.nextSibling.dataset,l)var F=l.dgst;return l=F,p=Error(n(419)),l=Xc(p,l,void 0),ko(t,i,E,l)}if(F=(E&t.childLanes)!==0,kn||F){if(l=un,l!==null){switch(E&-E){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(l.suspendedLanes|E))!==0?0:f,f!==0&&f!==p.retryLane&&(p.retryLane=f,Bi(t,f),xi(l,t,f,-1))}return pu(),l=Xc(Error(n(421))),ko(t,i,E,l)}return f.data==="$?"?(i.flags|=128,i.child=t.child,i=zx.bind(null,t),f._reactRetry=i,null):(t=p.treeContext,Xn=cr(f.nextSibling),Wn=i,Wt=!0,hi=null,t!==null&&(Jn[ei++]=Oi,Jn[ei++]=zi,Jn[ei++]=kr,Oi=t.id,zi=t.overflow,kr=i),i=Qc(i,l.children),i.flags|=4096,i)}function tp(t,i,a){t.lanes|=i;var l=t.alternate;l!==null&&(l.lanes|=i),Rc(t.return,i,a)}function Jc(t,i,a,l,f){var p=t.memoizedState;p===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:f}:(p.isBackwards=i,p.rendering=null,p.renderingStartTime=0,p.last=l,p.tail=a,p.tailMode=f)}function np(t,i,a){var l=i.pendingProps,f=l.revealOrder,p=l.tail;if(Pn(t,i,l.children,a),l=$t.current,(l&2)!==0)l=l&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&tp(t,a,i);else if(t.tag===19)tp(t,a,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}l&=1}if(Bt($t,l),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(a=i.child,f=null;a!==null;)t=a.alternate,t!==null&&Po(t)===null&&(f=a),a=a.sibling;a=f,a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null),Jc(i,!1,f,a,p);break;case"backwards":for(a=null,f=i.child,i.child=null;f!==null;){if(t=f.alternate,t!==null&&Po(t)===null){i.child=f;break}t=f.sibling,f.sibling=a,a=f,f=t}Jc(i,!0,a,null,p);break;case"together":Jc(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Oo(t,i){(i.mode&1)===0&&t!==null&&(t.alternate=null,i.alternate=null,i.flags|=2)}function Vi(t,i,a){if(t!==null&&(i.dependencies=t.dependencies),Vr|=i.lanes,(a&i.childLanes)===0)return null;if(t!==null&&i.child!==t.child)throw Error(n(153));if(i.child!==null){for(t=i.child,a=yr(t,t.pendingProps),i.child=a,a.return=i;t.sibling!==null;)t=t.sibling,a=a.sibling=yr(t,t.pendingProps),a.return=i;a.sibling=null}return i.child}function bx(t,i,a){switch(i.tag){case 3:Qh(i),Ss();break;case 5:gh(i);break;case 1:Fn(i.type)&&yo(i);break;case 4:Lc(i,i.stateNode.containerInfo);break;case 10:var l=i.type._context,f=i.memoizedProps.value;Bt(Ao,l._currentValue),l._currentValue=f;break;case 13:if(l=i.memoizedState,l!==null)return l.dehydrated!==null?(Bt($t,$t.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?ep(t,i,a):(Bt($t,$t.current&1),t=Vi(t,i,a),t!==null?t.sibling:null);Bt($t,$t.current&1);break;case 19:if(l=(a&i.childLanes)!==0,(t.flags&128)!==0){if(l)return np(t,i,a);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Bt($t,$t.current),l)break;return null;case 22:case 23:return i.lanes=0,Yh(t,i,a)}return Vi(t,i,a)}var ip,eu,rp,sp;ip=function(t,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)t.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},eu=function(){},rp=function(t,i,a,l){var f=t.memoizedProps;if(f!==l){t=i.stateNode,Br(Ai.current);var p=null;switch(a){case"input":f=z(t,f),l=z(t,l),p=[];break;case"select":f=ce({},f,{value:void 0}),l=ce({},l,{value:void 0}),p=[];break;case"textarea":f=A(t,f),l=A(t,l),p=[];break;default:typeof f.onClick!="function"&&typeof l.onClick=="function"&&(t.onclick=xo)}xt(a,l);var E;a=null;for(oe in f)if(!l.hasOwnProperty(oe)&&f.hasOwnProperty(oe)&&f[oe]!=null)if(oe==="style"){var F=f[oe];for(E in F)F.hasOwnProperty(E)&&(a||(a={}),a[E]="")}else oe!=="dangerouslySetInnerHTML"&&oe!=="children"&&oe!=="suppressContentEditableWarning"&&oe!=="suppressHydrationWarning"&&oe!=="autoFocus"&&(o.hasOwnProperty(oe)?p||(p=[]):(p=p||[]).push(oe,null));for(oe in l){var G=l[oe];if(F=f!=null?f[oe]:void 0,l.hasOwnProperty(oe)&&G!==F&&(G!=null||F!=null))if(oe==="style")if(F){for(E in F)!F.hasOwnProperty(E)||G&&G.hasOwnProperty(E)||(a||(a={}),a[E]="");for(E in G)G.hasOwnProperty(E)&&F[E]!==G[E]&&(a||(a={}),a[E]=G[E])}else a||(p||(p=[]),p.push(oe,a)),a=G;else oe==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,F=F?F.__html:void 0,G!=null&&F!==G&&(p=p||[]).push(oe,G)):oe==="children"?typeof G!="string"&&typeof G!="number"||(p=p||[]).push(oe,""+G):oe!=="suppressContentEditableWarning"&&oe!=="suppressHydrationWarning"&&(o.hasOwnProperty(oe)?(G!=null&&oe==="onScroll"&&Vt("scroll",t),p||F===G||(p=[])):(p=p||[]).push(oe,G))}a&&(p=p||[]).push("style",a);var oe=p;(i.updateQueue=oe)&&(i.flags|=4)}},sp=function(t,i,a,l){a!==l&&(i.flags|=4)};function La(t,i){if(!Wt)switch(t.tailMode){case"hidden":i=t.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null}}function En(t){var i=t.alternate!==null&&t.alternate.child===t.child,a=0,l=0;if(i)for(var f=t.child;f!==null;)a|=f.lanes|f.childLanes,l|=f.subtreeFlags&14680064,l|=f.flags&14680064,f.return=t,f=f.sibling;else for(f=t.child;f!==null;)a|=f.lanes|f.childLanes,l|=f.subtreeFlags,l|=f.flags,f.return=t,f=f.sibling;return t.subtreeFlags|=l,t.childLanes=a,i}function Cx(t,i,a){var l=i.pendingProps;switch(Mc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return En(i),null;case 1:return Fn(i.type)&&_o(),En(i),null;case 3:return l=i.stateNode,Ts(),Gt(Un),Gt(Sn),Uc(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(t===null||t.child===null)&&(wo(i)?i.flags|=4:t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,hi!==null&&(du(hi),hi=null))),eu(t,i),En(i),null;case 5:Dc(i);var f=Br(ba.current);if(a=i.type,t!==null&&i.stateNode!=null)rp(t,i,a,l,f),t.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!l){if(i.stateNode===null)throw Error(n(166));return En(i),null}if(t=Br(Ai.current),wo(i)){l=i.stateNode,a=i.type;var p=i.memoizedProps;switch(l[Ti]=i,l[Ma]=p,t=(i.mode&1)!==0,a){case"dialog":Vt("cancel",l),Vt("close",l);break;case"iframe":case"object":case"embed":Vt("load",l);break;case"video":case"audio":for(f=0;f<_a.length;f++)Vt(_a[f],l);break;case"source":Vt("error",l);break;case"img":case"image":case"link":Vt("error",l),Vt("load",l);break;case"details":Vt("toggle",l);break;case"input":ae(l,p),Vt("invalid",l);break;case"select":l._wrapperState={wasMultiple:!!p.multiple},Vt("invalid",l);break;case"textarea":q(l,p),Vt("invalid",l)}xt(a,p),f=null;for(var E in p)if(p.hasOwnProperty(E)){var F=p[E];E==="children"?typeof F=="string"?l.textContent!==F&&(p.suppressHydrationWarning!==!0&&go(l.textContent,F,t),f=["children",F]):typeof F=="number"&&l.textContent!==""+F&&(p.suppressHydrationWarning!==!0&&go(l.textContent,F,t),f=["children",""+F]):o.hasOwnProperty(E)&&F!=null&&E==="onScroll"&&Vt("scroll",l)}switch(a){case"input":Fe(l),Me(l,p,!0);break;case"textarea":Fe(l),_e(l);break;case"select":case"option":break;default:typeof p.onClick=="function"&&(l.onclick=xo)}l=f,i.updateQueue=l,l!==null&&(i.flags|=4)}else{E=f.nodeType===9?f:f.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=ge(a)),t==="http://www.w3.org/1999/xhtml"?a==="script"?(t=E.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof l.is=="string"?t=E.createElement(a,{is:l.is}):(t=E.createElement(a),a==="select"&&(E=t,l.multiple?E.multiple=!0:l.size&&(E.size=l.size))):t=E.createElementNS(t,a),t[Ti]=i,t[Ma]=l,ip(t,i,!1,!1),i.stateNode=t;e:{switch(E=ut(a,l),a){case"dialog":Vt("cancel",t),Vt("close",t),f=l;break;case"iframe":case"object":case"embed":Vt("load",t),f=l;break;case"video":case"audio":for(f=0;f<_a.length;f++)Vt(_a[f],t);f=l;break;case"source":Vt("error",t),f=l;break;case"img":case"image":case"link":Vt("error",t),Vt("load",t),f=l;break;case"details":Vt("toggle",t),f=l;break;case"input":ae(t,l),f=z(t,l),Vt("invalid",t);break;case"option":f=l;break;case"select":t._wrapperState={wasMultiple:!!l.multiple},f=ce({},l,{value:void 0}),Vt("invalid",t);break;case"textarea":q(t,l),f=A(t,l),Vt("invalid",t);break;default:f=l}xt(a,f),F=f;for(p in F)if(F.hasOwnProperty(p)){var G=F[p];p==="style"?ot(t,G):p==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,G!=null&&je(t,G)):p==="children"?typeof G=="string"?(a!=="textarea"||G!=="")&&gt(t,G):typeof G=="number"&&gt(t,""+G):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(o.hasOwnProperty(p)?G!=null&&p==="onScroll"&&Vt("scroll",t):G!=null&&L(t,p,G,E))}switch(a){case"input":Fe(t),Me(t,l,!1);break;case"textarea":Fe(t),_e(t);break;case"option":l.value!=null&&t.setAttribute("value",""+ye(l.value));break;case"select":t.multiple=!!l.multiple,p=l.value,p!=null?D(t,!!l.multiple,p,!1):l.defaultValue!=null&&D(t,!!l.multiple,l.defaultValue,!0);break;default:typeof f.onClick=="function"&&(t.onclick=xo)}switch(a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}}l&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return En(i),null;case 6:if(t&&i.stateNode!=null)sp(t,i,t.memoizedProps,l);else{if(typeof l!="string"&&i.stateNode===null)throw Error(n(166));if(a=Br(ba.current),Br(Ai.current),wo(i)){if(l=i.stateNode,a=i.memoizedProps,l[Ti]=i,(p=l.nodeValue!==a)&&(t=Wn,t!==null))switch(t.tag){case 3:go(l.nodeValue,a,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&go(l.nodeValue,a,(t.mode&1)!==0)}p&&(i.flags|=4)}else l=(a.nodeType===9?a:a.ownerDocument).createTextNode(l),l[Ti]=i,i.stateNode=l}return En(i),null;case 13:if(Gt($t),l=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Wt&&Xn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)lh(),Ss(),i.flags|=98560,p=!1;else if(p=wo(i),l!==null&&l.dehydrated!==null){if(t===null){if(!p)throw Error(n(318));if(p=i.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(n(317));p[Ti]=i}else Ss(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;En(i),p=!1}else hi!==null&&(du(hi),hi=null),p=!0;if(!p)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(l=l!==null,l!==(t!==null&&t.memoizedState!==null)&&l&&(i.child.flags|=8192,(i.mode&1)!==0&&(t===null||($t.current&1)!==0?an===0&&(an=3):pu())),i.updateQueue!==null&&(i.flags|=4),En(i),null);case 4:return Ts(),eu(t,i),t===null&&ya(i.stateNode.containerInfo),En(i),null;case 10:return Cc(i.type._context),En(i),null;case 17:return Fn(i.type)&&_o(),En(i),null;case 19:if(Gt($t),p=i.memoizedState,p===null)return En(i),null;if(l=(i.flags&128)!==0,E=p.rendering,E===null)if(l)La(p,!1);else{if(an!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(E=Po(t),E!==null){for(i.flags|=128,La(p,!1),l=E.updateQueue,l!==null&&(i.updateQueue=l,i.flags|=4),i.subtreeFlags=0,l=a,a=i.child;a!==null;)p=a,t=l,p.flags&=14680066,E=p.alternate,E===null?(p.childLanes=0,p.lanes=t,p.child=null,p.subtreeFlags=0,p.memoizedProps=null,p.memoizedState=null,p.updateQueue=null,p.dependencies=null,p.stateNode=null):(p.childLanes=E.childLanes,p.lanes=E.lanes,p.child=E.child,p.subtreeFlags=0,p.deletions=null,p.memoizedProps=E.memoizedProps,p.memoizedState=E.memoizedState,p.updateQueue=E.updateQueue,p.type=E.type,t=E.dependencies,p.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),a=a.sibling;return Bt($t,$t.current&1|2),i.child}t=t.sibling}p.tail!==null&&De()>Rs&&(i.flags|=128,l=!0,La(p,!1),i.lanes=4194304)}else{if(!l)if(t=Po(E),t!==null){if(i.flags|=128,l=!0,a=t.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),La(p,!0),p.tail===null&&p.tailMode==="hidden"&&!E.alternate&&!Wt)return En(i),null}else 2*De()-p.renderingStartTime>Rs&&a!==1073741824&&(i.flags|=128,l=!0,La(p,!1),i.lanes=4194304);p.isBackwards?(E.sibling=i.child,i.child=E):(a=p.last,a!==null?a.sibling=E:i.child=E,p.last=E)}return p.tail!==null?(i=p.tail,p.rendering=i,p.tail=i.sibling,p.renderingStartTime=De(),i.sibling=null,a=$t.current,Bt($t,l?a&1|2:a&1),i):(En(i),null);case 22:case 23:return hu(),l=i.memoizedState!==null,t!==null&&t.memoizedState!==null!==l&&(i.flags|=8192),l&&(i.mode&1)!==0?($n&1073741824)!==0&&(En(i),i.subtreeFlags&6&&(i.flags|=8192)):En(i),null;case 24:return null;case 25:return null}throw Error(n(156,i.tag))}function Rx(t,i){switch(Mc(i),i.tag){case 1:return Fn(i.type)&&_o(),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return Ts(),Gt(Un),Gt(Sn),Uc(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 5:return Dc(i),null;case 13:if(Gt($t),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(n(340));Ss()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return Gt($t),null;case 4:return Ts(),null;case 10:return Cc(i.type._context),null;case 22:case 23:return hu(),null;case 24:return null;default:return null}}var zo=!1,wn=!1,Px=typeof WeakSet=="function"?WeakSet:Set,Qe=null;function bs(t,i){var a=t.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(l){Kt(t,i,l)}else a.current=null}function tu(t,i,a){try{a()}catch(l){Kt(t,i,l)}}var ap=!1;function Nx(t,i){if(hc=ro,t=Of(),sc(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var f=l.anchorOffset,p=l.focusNode;l=l.focusOffset;try{a.nodeType,p.nodeType}catch{a=null;break e}var E=0,F=-1,G=-1,oe=0,Ae=0,Le=t,Te=null;t:for(;;){for(var qe;Le!==a||f!==0&&Le.nodeType!==3||(F=E+f),Le!==p||l!==0&&Le.nodeType!==3||(G=E+l),Le.nodeType===3&&(E+=Le.nodeValue.length),(qe=Le.firstChild)!==null;)Te=Le,Le=qe;for(;;){if(Le===t)break t;if(Te===a&&++oe===f&&(F=E),Te===p&&++Ae===l&&(G=E),(qe=Le.nextSibling)!==null)break;Le=Te,Te=Le.parentNode}Le=qe}a=F===-1||G===-1?null:{start:F,end:G}}else a=null}a=a||{start:0,end:0}}else a=null;for(pc={focusedElem:t,selectionRange:a},ro=!1,Qe=i;Qe!==null;)if(i=Qe,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,Qe=t;else for(;Qe!==null;){i=Qe;try{var tt=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(tt!==null){var rt=tt.memoizedProps,en=tt.memoizedState,Q=i.stateNode,X=Q.getSnapshotBeforeUpdate(i.elementType===i.type?rt:pi(i.type,rt),en);Q.__reactInternalSnapshotBeforeUpdate=X}break;case 3:var re=i.stateNode.containerInfo;re.nodeType===1?re.textContent="":re.nodeType===9&&re.documentElement&&re.removeChild(re.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(ke){Kt(i,i.return,ke)}if(t=i.sibling,t!==null){t.return=i.return,Qe=t;break}Qe=i.return}return tt=ap,ap=!1,tt}function Da(t,i,a){var l=i.updateQueue;if(l=l!==null?l.lastEffect:null,l!==null){var f=l=l.next;do{if((f.tag&t)===t){var p=f.destroy;f.destroy=void 0,p!==void 0&&tu(i,a,p)}f=f.next}while(f!==l)}}function Bo(t,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&t)===t){var l=a.create;a.destroy=l()}a=a.next}while(a!==i)}}function nu(t){var i=t.ref;if(i!==null){var a=t.stateNode;switch(t.tag){case 5:t=a;break;default:t=a}typeof i=="function"?i(t):i.current=t}}function op(t){var i=t.alternate;i!==null&&(t.alternate=null,op(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&(delete i[Ti],delete i[Ma],delete i[vc],delete i[hx],delete i[px])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function lp(t){return t.tag===5||t.tag===3||t.tag===4}function cp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||lp(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function iu(t,i,a){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(t,i):a.insertBefore(t,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(t,a)):(i=a,i.appendChild(t)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=xo));else if(l!==4&&(t=t.child,t!==null))for(iu(t,i,a),t=t.sibling;t!==null;)iu(t,i,a),t=t.sibling}function ru(t,i,a){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?a.insertBefore(t,i):a.appendChild(t);else if(l!==4&&(t=t.child,t!==null))for(ru(t,i,a),t=t.sibling;t!==null;)ru(t,i,a),t=t.sibling}var mn=null,mi=!1;function mr(t,i,a){for(a=a.child;a!==null;)up(t,i,a),a=a.sibling}function up(t,i,a){if(St&&typeof St.onCommitFiberUnmount=="function")try{St.onCommitFiberUnmount(Pt,a)}catch{}switch(a.tag){case 5:wn||bs(a,i);case 6:var l=mn,f=mi;mn=null,mr(t,i,a),mn=l,mi=f,mn!==null&&(mi?(t=mn,a=a.stateNode,t.nodeType===8?t.parentNode.removeChild(a):t.removeChild(a)):mn.removeChild(a.stateNode));break;case 18:mn!==null&&(mi?(t=mn,a=a.stateNode,t.nodeType===8?xc(t.parentNode,a):t.nodeType===1&&xc(t,a),da(t)):xc(mn,a.stateNode));break;case 4:l=mn,f=mi,mn=a.stateNode.containerInfo,mi=!0,mr(t,i,a),mn=l,mi=f;break;case 0:case 11:case 14:case 15:if(!wn&&(l=a.updateQueue,l!==null&&(l=l.lastEffect,l!==null))){f=l=l.next;do{var p=f,E=p.destroy;p=p.tag,E!==void 0&&((p&2)!==0||(p&4)!==0)&&tu(a,i,E),f=f.next}while(f!==l)}mr(t,i,a);break;case 1:if(!wn&&(bs(a,i),l=a.stateNode,typeof l.componentWillUnmount=="function"))try{l.props=a.memoizedProps,l.state=a.memoizedState,l.componentWillUnmount()}catch(F){Kt(a,i,F)}mr(t,i,a);break;case 21:mr(t,i,a);break;case 22:a.mode&1?(wn=(l=wn)||a.memoizedState!==null,mr(t,i,a),wn=l):mr(t,i,a);break;default:mr(t,i,a)}}function dp(t){var i=t.updateQueue;if(i!==null){t.updateQueue=null;var a=t.stateNode;a===null&&(a=t.stateNode=new Px),i.forEach(function(l){var f=Bx.bind(null,t,l);a.has(l)||(a.add(l),l.then(f,f))})}}function gi(t,i){var a=i.deletions;if(a!==null)for(var l=0;l<a.length;l++){var f=a[l];try{var p=t,E=i,F=E;e:for(;F!==null;){switch(F.tag){case 5:mn=F.stateNode,mi=!1;break e;case 3:mn=F.stateNode.containerInfo,mi=!0;break e;case 4:mn=F.stateNode.containerInfo,mi=!0;break e}F=F.return}if(mn===null)throw Error(n(160));up(p,E,f),mn=null,mi=!1;var G=f.alternate;G!==null&&(G.return=null),f.return=null}catch(oe){Kt(f,i,oe)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)fp(i,t),i=i.sibling}function fp(t,i){var a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(gi(i,t),Ci(t),l&4){try{Da(3,t,t.return),Bo(3,t)}catch(rt){Kt(t,t.return,rt)}try{Da(5,t,t.return)}catch(rt){Kt(t,t.return,rt)}}break;case 1:gi(i,t),Ci(t),l&512&&a!==null&&bs(a,a.return);break;case 5:if(gi(i,t),Ci(t),l&512&&a!==null&&bs(a,a.return),t.flags&32){var f=t.stateNode;try{gt(f,"")}catch(rt){Kt(t,t.return,rt)}}if(l&4&&(f=t.stateNode,f!=null)){var p=t.memoizedProps,E=a!==null?a.memoizedProps:p,F=t.type,G=t.updateQueue;if(t.updateQueue=null,G!==null)try{F==="input"&&p.type==="radio"&&p.name!=null&&Se(f,p),ut(F,E);var oe=ut(F,p);for(E=0;E<G.length;E+=2){var Ae=G[E],Le=G[E+1];Ae==="style"?ot(f,Le):Ae==="dangerouslySetInnerHTML"?je(f,Le):Ae==="children"?gt(f,Le):L(f,Ae,Le,oe)}switch(F){case"input":Ee(f,p);break;case"textarea":de(f,p);break;case"select":var Te=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!p.multiple;var qe=p.value;qe!=null?D(f,!!p.multiple,qe,!1):Te!==!!p.multiple&&(p.defaultValue!=null?D(f,!!p.multiple,p.defaultValue,!0):D(f,!!p.multiple,p.multiple?[]:"",!1))}f[Ma]=p}catch(rt){Kt(t,t.return,rt)}}break;case 6:if(gi(i,t),Ci(t),l&4){if(t.stateNode===null)throw Error(n(162));f=t.stateNode,p=t.memoizedProps;try{f.nodeValue=p}catch(rt){Kt(t,t.return,rt)}}break;case 3:if(gi(i,t),Ci(t),l&4&&a!==null&&a.memoizedState.isDehydrated)try{da(i.containerInfo)}catch(rt){Kt(t,t.return,rt)}break;case 4:gi(i,t),Ci(t);break;case 13:gi(i,t),Ci(t),f=t.child,f.flags&8192&&(p=f.memoizedState!==null,f.stateNode.isHidden=p,!p||f.alternate!==null&&f.alternate.memoizedState!==null||(ou=De())),l&4&&dp(t);break;case 22:if(Ae=a!==null&&a.memoizedState!==null,t.mode&1?(wn=(oe=wn)||Ae,gi(i,t),wn=oe):gi(i,t),Ci(t),l&8192){if(oe=t.memoizedState!==null,(t.stateNode.isHidden=oe)&&!Ae&&(t.mode&1)!==0)for(Qe=t,Ae=t.child;Ae!==null;){for(Le=Qe=Ae;Qe!==null;){switch(Te=Qe,qe=Te.child,Te.tag){case 0:case 11:case 14:case 15:Da(4,Te,Te.return);break;case 1:bs(Te,Te.return);var tt=Te.stateNode;if(typeof tt.componentWillUnmount=="function"){l=Te,a=Te.return;try{i=l,tt.props=i.memoizedProps,tt.state=i.memoizedState,tt.componentWillUnmount()}catch(rt){Kt(l,a,rt)}}break;case 5:bs(Te,Te.return);break;case 22:if(Te.memoizedState!==null){mp(Le);continue}}qe!==null?(qe.return=Te,Qe=qe):mp(Le)}Ae=Ae.sibling}e:for(Ae=null,Le=t;;){if(Le.tag===5){if(Ae===null){Ae=Le;try{f=Le.stateNode,oe?(p=f.style,typeof p.setProperty=="function"?p.setProperty("display","none","important"):p.display="none"):(F=Le.stateNode,G=Le.memoizedProps.style,E=G!=null&&G.hasOwnProperty("display")?G.display:null,F.style.display=at("display",E))}catch(rt){Kt(t,t.return,rt)}}}else if(Le.tag===6){if(Ae===null)try{Le.stateNode.nodeValue=oe?"":Le.memoizedProps}catch(rt){Kt(t,t.return,rt)}}else if((Le.tag!==22&&Le.tag!==23||Le.memoizedState===null||Le===t)&&Le.child!==null){Le.child.return=Le,Le=Le.child;continue}if(Le===t)break e;for(;Le.sibling===null;){if(Le.return===null||Le.return===t)break e;Ae===Le&&(Ae=null),Le=Le.return}Ae===Le&&(Ae=null),Le.sibling.return=Le.return,Le=Le.sibling}}break;case 19:gi(i,t),Ci(t),l&4&&dp(t);break;case 21:break;default:gi(i,t),Ci(t)}}function Ci(t){var i=t.flags;if(i&2){try{e:{for(var a=t.return;a!==null;){if(lp(a)){var l=a;break e}a=a.return}throw Error(n(160))}switch(l.tag){case 5:var f=l.stateNode;l.flags&32&&(gt(f,""),l.flags&=-33);var p=cp(t);ru(t,p,f);break;case 3:case 4:var E=l.stateNode.containerInfo,F=cp(t);iu(t,F,E);break;default:throw Error(n(161))}}catch(G){Kt(t,t.return,G)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function Lx(t,i,a){Qe=t,hp(t)}function hp(t,i,a){for(var l=(t.mode&1)!==0;Qe!==null;){var f=Qe,p=f.child;if(f.tag===22&&l){var E=f.memoizedState!==null||zo;if(!E){var F=f.alternate,G=F!==null&&F.memoizedState!==null||wn;F=zo;var oe=wn;if(zo=E,(wn=G)&&!oe)for(Qe=f;Qe!==null;)E=Qe,G=E.child,E.tag===22&&E.memoizedState!==null?gp(f):G!==null?(G.return=E,Qe=G):gp(f);for(;p!==null;)Qe=p,hp(p),p=p.sibling;Qe=f,zo=F,wn=oe}pp(t)}else(f.subtreeFlags&8772)!==0&&p!==null?(p.return=f,Qe=p):pp(t)}}function pp(t){for(;Qe!==null;){var i=Qe;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:wn||Bo(5,i);break;case 1:var l=i.stateNode;if(i.flags&4&&!wn)if(a===null)l.componentDidMount();else{var f=i.elementType===i.type?a.memoizedProps:pi(i.type,a.memoizedProps);l.componentDidUpdate(f,a.memoizedState,l.__reactInternalSnapshotBeforeUpdate)}var p=i.updateQueue;p!==null&&mh(i,p,l);break;case 3:var E=i.updateQueue;if(E!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}mh(i,E,a)}break;case 5:var F=i.stateNode;if(a===null&&i.flags&4){a=F;var G=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":G.autoFocus&&a.focus();break;case"img":G.src&&(a.src=G.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var oe=i.alternate;if(oe!==null){var Ae=oe.memoizedState;if(Ae!==null){var Le=Ae.dehydrated;Le!==null&&da(Le)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}wn||i.flags&512&&nu(i)}catch(Te){Kt(i,i.return,Te)}}if(i===t){Qe=null;break}if(a=i.sibling,a!==null){a.return=i.return,Qe=a;break}Qe=i.return}}function mp(t){for(;Qe!==null;){var i=Qe;if(i===t){Qe=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Qe=a;break}Qe=i.return}}function gp(t){for(;Qe!==null;){var i=Qe;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Bo(4,i)}catch(G){Kt(i,a,G)}break;case 1:var l=i.stateNode;if(typeof l.componentDidMount=="function"){var f=i.return;try{l.componentDidMount()}catch(G){Kt(i,f,G)}}var p=i.return;try{nu(i)}catch(G){Kt(i,p,G)}break;case 5:var E=i.return;try{nu(i)}catch(G){Kt(i,E,G)}}}catch(G){Kt(i,i.return,G)}if(i===t){Qe=null;break}var F=i.sibling;if(F!==null){F.return=i.return,Qe=F;break}Qe=i.return}}var Dx=Math.ceil,Ho=C.ReactCurrentDispatcher,su=C.ReactCurrentOwner,ii=C.ReactCurrentBatchConfig,Nt=0,un=null,tn=null,gn=0,$n=0,Cs=ur(0),an=0,Ia=null,Vr=0,Vo=0,au=0,Ua=null,On=null,ou=0,Rs=1/0,Gi=null,Go=!1,lu=null,gr=null,jo=!1,xr=null,Wo=0,Fa=0,cu=null,Xo=-1,$o=0;function Nn(){return(Nt&6)!==0?De():Xo!==-1?Xo:Xo=De()}function vr(t){return(t.mode&1)===0?1:(Nt&2)!==0&&gn!==0?gn&-gn:gx.transition!==null?($o===0&&($o=Xt()),$o):(t=Ft,t!==0||(t=window.event,t=t===void 0?16:vf(t.type)),t)}function xi(t,i,a,l){if(50<Fa)throw Fa=0,cu=null,Error(n(185));In(t,a,l),((Nt&2)===0||t!==un)&&(t===un&&((Nt&2)===0&&(Vo|=a),an===4&&_r(t,gn)),zn(t,l),a===1&&Nt===0&&(i.mode&1)===0&&(Rs=De()+500,So&&fr()))}function zn(t,i){var a=t.callbackNode;zt(t,i);var l=Qn(t,t===un?gn:0);if(l===0)a!==null&&ne(a),t.callbackNode=null,t.callbackPriority=0;else if(i=l&-l,t.callbackPriority!==i){if(a!=null&&ne(a),i===1)t.tag===0?mx(vp.bind(null,t)):ih(vp.bind(null,t)),dx(function(){(Nt&6)===0&&fr()}),a=null;else{switch(uf(l)){case 1:a=Je;break;case 4:a=ft;break;case 16:a=ht;break;case 536870912:a=yt;break;default:a=ht}a=Ap(a,xp.bind(null,t))}t.callbackPriority=i,t.callbackNode=a}}function xp(t,i){if(Xo=-1,$o=0,(Nt&6)!==0)throw Error(n(327));var a=t.callbackNode;if(Ps()&&t.callbackNode!==a)return null;var l=Qn(t,t===un?gn:0);if(l===0)return null;if((l&30)!==0||(l&t.expiredLanes)!==0||i)i=qo(t,l);else{i=l;var f=Nt;Nt|=2;var p=yp();(un!==t||gn!==i)&&(Gi=null,Rs=De()+500,jr(t,i));do try{Fx();break}catch(F){_p(t,F)}while(!0);bc(),Ho.current=p,Nt=f,tn!==null?i=0:(un=null,gn=0,i=an)}if(i!==0){if(i===2&&(f=yn(t),f!==0&&(l=f,i=uu(t,f))),i===1)throw a=Ia,jr(t,0),_r(t,l),zn(t,De()),a;if(i===6)_r(t,l);else{if(f=t.current.alternate,(l&30)===0&&!Ix(f)&&(i=qo(t,l),i===2&&(p=yn(t),p!==0&&(l=p,i=uu(t,p))),i===1))throw a=Ia,jr(t,0),_r(t,l),zn(t,De()),a;switch(t.finishedWork=f,t.finishedLanes=l,i){case 0:case 1:throw Error(n(345));case 2:Wr(t,On,Gi);break;case 3:if(_r(t,l),(l&130023424)===l&&(i=ou+500-De(),10<i)){if(Qn(t,0)!==0)break;if(f=t.suspendedLanes,(f&l)!==l){Nn(),t.pingedLanes|=t.suspendedLanes&f;break}t.timeoutHandle=gc(Wr.bind(null,t,On,Gi),i);break}Wr(t,On,Gi);break;case 4:if(_r(t,l),(l&4194240)===l)break;for(i=t.eventTimes,f=-1;0<l;){var E=31-pt(l);p=1<<E,E=i[E],E>f&&(f=E),l&=~p}if(l=f,l=De()-l,l=(120>l?120:480>l?480:1080>l?1080:1920>l?1920:3e3>l?3e3:4320>l?4320:1960*Dx(l/1960))-l,10<l){t.timeoutHandle=gc(Wr.bind(null,t,On,Gi),l);break}Wr(t,On,Gi);break;case 5:Wr(t,On,Gi);break;default:throw Error(n(329))}}}return zn(t,De()),t.callbackNode===a?xp.bind(null,t):null}function uu(t,i){var a=Ua;return t.current.memoizedState.isDehydrated&&(jr(t,i).flags|=256),t=qo(t,i),t!==2&&(i=On,On=a,i!==null&&du(i)),t}function du(t){On===null?On=t:On.push.apply(On,t)}function Ix(t){for(var i=t;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var l=0;l<a.length;l++){var f=a[l],p=f.getSnapshot;f=f.value;try{if(!fi(p(),f))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function _r(t,i){for(i&=~au,i&=~Vo,t.suspendedLanes|=i,t.pingedLanes&=~i,t=t.expirationTimes;0<i;){var a=31-pt(i),l=1<<a;t[a]=-1,i&=~l}}function vp(t){if((Nt&6)!==0)throw Error(n(327));Ps();var i=Qn(t,0);if((i&1)===0)return zn(t,De()),null;var a=qo(t,i);if(t.tag!==0&&a===2){var l=yn(t);l!==0&&(i=l,a=uu(t,l))}if(a===1)throw a=Ia,jr(t,0),_r(t,i),zn(t,De()),a;if(a===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=i,Wr(t,On,Gi),zn(t,De()),null}function fu(t,i){var a=Nt;Nt|=1;try{return t(i)}finally{Nt=a,Nt===0&&(Rs=De()+500,So&&fr())}}function Gr(t){xr!==null&&xr.tag===0&&(Nt&6)===0&&Ps();var i=Nt;Nt|=1;var a=ii.transition,l=Ft;try{if(ii.transition=null,Ft=1,t)return t()}finally{Ft=l,ii.transition=a,Nt=i,(Nt&6)===0&&fr()}}function hu(){$n=Cs.current,Gt(Cs)}function jr(t,i){t.finishedWork=null,t.finishedLanes=0;var a=t.timeoutHandle;if(a!==-1&&(t.timeoutHandle=-1,ux(a)),tn!==null)for(a=tn.return;a!==null;){var l=a;switch(Mc(l),l.tag){case 1:l=l.type.childContextTypes,l!=null&&_o();break;case 3:Ts(),Gt(Un),Gt(Sn),Uc();break;case 5:Dc(l);break;case 4:Ts();break;case 13:Gt($t);break;case 19:Gt($t);break;case 10:Cc(l.type._context);break;case 22:case 23:hu()}a=a.return}if(un=t,tn=t=yr(t.current,null),gn=$n=i,an=0,Ia=null,au=Vo=Vr=0,On=Ua=null,zr!==null){for(i=0;i<zr.length;i++)if(a=zr[i],l=a.interleaved,l!==null){a.interleaved=null;var f=l.next,p=a.pending;if(p!==null){var E=p.next;p.next=f,l.next=E}a.pending=l}zr=null}return t}function _p(t,i){do{var a=tn;try{if(bc(),No.current=Uo,Lo){for(var l=qt.memoizedState;l!==null;){var f=l.queue;f!==null&&(f.pending=null),l=l.next}Lo=!1}if(Hr=0,cn=sn=qt=null,Ca=!1,Ra=0,su.current=null,a===null||a.return===null){an=1,Ia=i,tn=null;break}e:{var p=t,E=a.return,F=a,G=i;if(i=gn,F.flags|=32768,G!==null&&typeof G=="object"&&typeof G.then=="function"){var oe=G,Ae=F,Le=Ae.tag;if((Ae.mode&1)===0&&(Le===0||Le===11||Le===15)){var Te=Ae.alternate;Te?(Ae.updateQueue=Te.updateQueue,Ae.memoizedState=Te.memoizedState,Ae.lanes=Te.lanes):(Ae.updateQueue=null,Ae.memoizedState=null)}var qe=jh(E);if(qe!==null){qe.flags&=-257,Wh(qe,E,F,p,i),qe.mode&1&&Gh(p,oe,i),i=qe,G=oe;var tt=i.updateQueue;if(tt===null){var rt=new Set;rt.add(G),i.updateQueue=rt}else tt.add(G);break e}else{if((i&1)===0){Gh(p,oe,i),pu();break e}G=Error(n(426))}}else if(Wt&&F.mode&1){var en=jh(E);if(en!==null){(en.flags&65536)===0&&(en.flags|=256),Wh(en,E,F,p,i),Tc(As(G,F));break e}}p=G=As(G,F),an!==4&&(an=2),Ua===null?Ua=[p]:Ua.push(p),p=E;do{switch(p.tag){case 3:p.flags|=65536,i&=-i,p.lanes|=i;var Q=Hh(p,G,i);ph(p,Q);break e;case 1:F=G;var X=p.type,re=p.stateNode;if((p.flags&128)===0&&(typeof X.getDerivedStateFromError=="function"||re!==null&&typeof re.componentDidCatch=="function"&&(gr===null||!gr.has(re)))){p.flags|=65536,i&=-i,p.lanes|=i;var ke=Vh(p,F,i);ph(p,ke);break e}}p=p.return}while(p!==null)}Mp(a)}catch(st){i=st,tn===a&&a!==null&&(tn=a=a.return);continue}break}while(!0)}function yp(){var t=Ho.current;return Ho.current=Uo,t===null?Uo:t}function pu(){(an===0||an===3||an===2)&&(an=4),un===null||(Vr&268435455)===0&&(Vo&268435455)===0||_r(un,gn)}function qo(t,i){var a=Nt;Nt|=2;var l=yp();(un!==t||gn!==i)&&(Gi=null,jr(t,i));do try{Ux();break}catch(f){_p(t,f)}while(!0);if(bc(),Nt=a,Ho.current=l,tn!==null)throw Error(n(261));return un=null,gn=0,an}function Ux(){for(;tn!==null;)Sp(tn)}function Fx(){for(;tn!==null&&!$();)Sp(tn)}function Sp(t){var i=Tp(t.alternate,t,$n);t.memoizedProps=t.pendingProps,i===null?Mp(t):tn=i,su.current=null}function Mp(t){var i=t;do{var a=i.alternate;if(t=i.return,(i.flags&32768)===0){if(a=Cx(a,i,$n),a!==null){tn=a;return}}else{if(a=Rx(a,i),a!==null){a.flags&=32767,tn=a;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{an=6,tn=null;return}}if(i=i.sibling,i!==null){tn=i;return}tn=i=t}while(i!==null);an===0&&(an=5)}function Wr(t,i,a){var l=Ft,f=ii.transition;try{ii.transition=null,Ft=1,kx(t,i,a,l)}finally{ii.transition=f,Ft=l}return null}function kx(t,i,a,l){do Ps();while(xr!==null);if((Nt&6)!==0)throw Error(n(327));a=t.finishedWork;var f=t.finishedLanes;if(a===null)return null;if(t.finishedWork=null,t.finishedLanes=0,a===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var p=a.lanes|a.childLanes;if(to(t,p),t===un&&(tn=un=null,gn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||jo||(jo=!0,Ap(ht,function(){return Ps(),null})),p=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||p){p=ii.transition,ii.transition=null;var E=Ft;Ft=1;var F=Nt;Nt|=4,su.current=null,Nx(t,a),fp(a,t),ix(pc),ro=!!hc,pc=hc=null,t.current=a,Lx(a),Ce(),Nt=F,Ft=E,ii.transition=p}else t.current=a;if(jo&&(jo=!1,xr=t,Wo=f),p=t.pendingLanes,p===0&&(gr=null),rn(a.stateNode),zn(t,De()),i!==null)for(l=t.onRecoverableError,a=0;a<i.length;a++)f=i[a],l(f.value,{componentStack:f.stack,digest:f.digest});if(Go)throw Go=!1,t=lu,lu=null,t;return(Wo&1)!==0&&t.tag!==0&&Ps(),p=t.pendingLanes,(p&1)!==0?t===cu?Fa++:(Fa=0,cu=t):Fa=0,fr(),null}function Ps(){if(xr!==null){var t=uf(Wo),i=ii.transition,a=Ft;try{if(ii.transition=null,Ft=16>t?16:t,xr===null)var l=!1;else{if(t=xr,xr=null,Wo=0,(Nt&6)!==0)throw Error(n(331));var f=Nt;for(Nt|=4,Qe=t.current;Qe!==null;){var p=Qe,E=p.child;if((Qe.flags&16)!==0){var F=p.deletions;if(F!==null){for(var G=0;G<F.length;G++){var oe=F[G];for(Qe=oe;Qe!==null;){var Ae=Qe;switch(Ae.tag){case 0:case 11:case 15:Da(8,Ae,p)}var Le=Ae.child;if(Le!==null)Le.return=Ae,Qe=Le;else for(;Qe!==null;){Ae=Qe;var Te=Ae.sibling,qe=Ae.return;if(op(Ae),Ae===oe){Qe=null;break}if(Te!==null){Te.return=qe,Qe=Te;break}Qe=qe}}}var tt=p.alternate;if(tt!==null){var rt=tt.child;if(rt!==null){tt.child=null;do{var en=rt.sibling;rt.sibling=null,rt=en}while(rt!==null)}}Qe=p}}if((p.subtreeFlags&2064)!==0&&E!==null)E.return=p,Qe=E;else e:for(;Qe!==null;){if(p=Qe,(p.flags&2048)!==0)switch(p.tag){case 0:case 11:case 15:Da(9,p,p.return)}var Q=p.sibling;if(Q!==null){Q.return=p.return,Qe=Q;break e}Qe=p.return}}var X=t.current;for(Qe=X;Qe!==null;){E=Qe;var re=E.child;if((E.subtreeFlags&2064)!==0&&re!==null)re.return=E,Qe=re;else e:for(E=X;Qe!==null;){if(F=Qe,(F.flags&2048)!==0)try{switch(F.tag){case 0:case 11:case 15:Bo(9,F)}}catch(st){Kt(F,F.return,st)}if(F===E){Qe=null;break e}var ke=F.sibling;if(ke!==null){ke.return=F.return,Qe=ke;break e}Qe=F.return}}if(Nt=f,fr(),St&&typeof St.onPostCommitFiberRoot=="function")try{St.onPostCommitFiberRoot(Pt,t)}catch{}l=!0}return l}finally{Ft=a,ii.transition=i}}return!1}function Ep(t,i,a){i=As(a,i),i=Hh(t,i,1),t=pr(t,i,1),i=Nn(),t!==null&&(In(t,1,i),zn(t,i))}function Kt(t,i,a){if(t.tag===3)Ep(t,t,a);else for(;i!==null;){if(i.tag===3){Ep(i,t,a);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(gr===null||!gr.has(l))){t=As(a,t),t=Vh(i,t,1),i=pr(i,t,1),t=Nn(),i!==null&&(In(i,1,t),zn(i,t));break}}i=i.return}}function Ox(t,i,a){var l=t.pingCache;l!==null&&l.delete(i),i=Nn(),t.pingedLanes|=t.suspendedLanes&a,un===t&&(gn&a)===a&&(an===4||an===3&&(gn&130023424)===gn&&500>De()-ou?jr(t,0):au|=a),zn(t,i)}function wp(t,i){i===0&&((t.mode&1)===0?i=1:(i=_n,_n<<=1,(_n&130023424)===0&&(_n=4194304)));var a=Nn();t=Bi(t,i),t!==null&&(In(t,i,a),zn(t,a))}function zx(t){var i=t.memoizedState,a=0;i!==null&&(a=i.retryLane),wp(t,a)}function Bx(t,i){var a=0;switch(t.tag){case 13:var l=t.stateNode,f=t.memoizedState;f!==null&&(a=f.retryLane);break;case 19:l=t.stateNode;break;default:throw Error(n(314))}l!==null&&l.delete(i),wp(t,a)}var Tp;Tp=function(t,i,a){if(t!==null)if(t.memoizedProps!==i.pendingProps||Un.current)kn=!0;else{if((t.lanes&a)===0&&(i.flags&128)===0)return kn=!1,bx(t,i,a);kn=(t.flags&131072)!==0}else kn=!1,Wt&&(i.flags&1048576)!==0&&rh(i,Eo,i.index);switch(i.lanes=0,i.tag){case 2:var l=i.type;Oo(t,i),t=i.pendingProps;var f=vs(i,Sn.current);ws(i,a),f=Oc(null,i,l,t,f,a);var p=zc();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Fn(l)?(p=!0,yo(i)):p=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Nc(i),f.updater=Fo,i.stateNode=f,f._reactInternals=i,Wc(i,l,t,a),i=Yc(null,i,l,!0,p,a)):(i.tag=0,Wt&&p&&Sc(i),Pn(null,i,f,a),i=i.child),i;case 16:l=i.elementType;e:{switch(Oo(t,i),t=i.pendingProps,f=l._init,l=f(l._payload),i.type=l,f=i.tag=Vx(l),t=pi(l,t),f){case 0:i=qc(null,i,l,t,a);break e;case 1:i=Zh(null,i,l,t,a);break e;case 11:i=Xh(null,i,l,t,a);break e;case 14:i=$h(null,i,l,pi(l.type,t),a);break e}throw Error(n(306,l,""))}return i;case 0:return l=i.type,f=i.pendingProps,f=i.elementType===l?f:pi(l,f),qc(t,i,l,f,a);case 1:return l=i.type,f=i.pendingProps,f=i.elementType===l?f:pi(l,f),Zh(t,i,l,f,a);case 3:e:{if(Qh(i),t===null)throw Error(n(387));l=i.pendingProps,p=i.memoizedState,f=p.element,hh(t,i),Ro(i,l,null,a);var E=i.memoizedState;if(l=E.element,p.isDehydrated)if(p={element:l,isDehydrated:!1,cache:E.cache,pendingSuspenseBoundaries:E.pendingSuspenseBoundaries,transitions:E.transitions},i.updateQueue.baseState=p,i.memoizedState=p,i.flags&256){f=As(Error(n(423)),i),i=Jh(t,i,l,a,f);break e}else if(l!==f){f=As(Error(n(424)),i),i=Jh(t,i,l,a,f);break e}else for(Xn=cr(i.stateNode.containerInfo.firstChild),Wn=i,Wt=!0,hi=null,a=dh(i,null,l,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ss(),l===f){i=Vi(t,i,a);break e}Pn(t,i,l,a)}i=i.child}return i;case 5:return gh(i),t===null&&wc(i),l=i.type,f=i.pendingProps,p=t!==null?t.memoizedProps:null,E=f.children,mc(l,f)?E=null:p!==null&&mc(l,p)&&(i.flags|=32),Kh(t,i),Pn(t,i,E,a),i.child;case 6:return t===null&&wc(i),null;case 13:return ep(t,i,a);case 4:return Lc(i,i.stateNode.containerInfo),l=i.pendingProps,t===null?i.child=Ms(i,null,l,a):Pn(t,i,l,a),i.child;case 11:return l=i.type,f=i.pendingProps,f=i.elementType===l?f:pi(l,f),Xh(t,i,l,f,a);case 7:return Pn(t,i,i.pendingProps,a),i.child;case 8:return Pn(t,i,i.pendingProps.children,a),i.child;case 12:return Pn(t,i,i.pendingProps.children,a),i.child;case 10:e:{if(l=i.type._context,f=i.pendingProps,p=i.memoizedProps,E=f.value,Bt(Ao,l._currentValue),l._currentValue=E,p!==null)if(fi(p.value,E)){if(p.children===f.children&&!Un.current){i=Vi(t,i,a);break e}}else for(p=i.child,p!==null&&(p.return=i);p!==null;){var F=p.dependencies;if(F!==null){E=p.child;for(var G=F.firstContext;G!==null;){if(G.context===l){if(p.tag===1){G=Hi(-1,a&-a),G.tag=2;var oe=p.updateQueue;if(oe!==null){oe=oe.shared;var Ae=oe.pending;Ae===null?G.next=G:(G.next=Ae.next,Ae.next=G),oe.pending=G}}p.lanes|=a,G=p.alternate,G!==null&&(G.lanes|=a),Rc(p.return,a,i),F.lanes|=a;break}G=G.next}}else if(p.tag===10)E=p.type===i.type?null:p.child;else if(p.tag===18){if(E=p.return,E===null)throw Error(n(341));E.lanes|=a,F=E.alternate,F!==null&&(F.lanes|=a),Rc(E,a,i),E=p.sibling}else E=p.child;if(E!==null)E.return=p;else for(E=p;E!==null;){if(E===i){E=null;break}if(p=E.sibling,p!==null){p.return=E.return,E=p;break}E=E.return}p=E}Pn(t,i,f.children,a),i=i.child}return i;case 9:return f=i.type,l=i.pendingProps.children,ws(i,a),f=ti(f),l=l(f),i.flags|=1,Pn(t,i,l,a),i.child;case 14:return l=i.type,f=pi(l,i.pendingProps),f=pi(l.type,f),$h(t,i,l,f,a);case 15:return qh(t,i,i.type,i.pendingProps,a);case 17:return l=i.type,f=i.pendingProps,f=i.elementType===l?f:pi(l,f),Oo(t,i),i.tag=1,Fn(l)?(t=!0,yo(i)):t=!1,ws(i,a),zh(i,l,f),Wc(i,l,f,a),Yc(null,i,l,!0,t,a);case 19:return np(t,i,a);case 22:return Yh(t,i,a)}throw Error(n(156,i.tag))};function Ap(t,i){return Z(t,i)}function Hx(t,i,a,l){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ri(t,i,a,l){return new Hx(t,i,a,l)}function mu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Vx(t){if(typeof t=="function")return mu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Y)return 11;if(t===xe)return 14}return 2}function yr(t,i){var a=t.alternate;return a===null?(a=ri(t.tag,i,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=i,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&14680064,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,i=t.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a}function Yo(t,i,a,l,f,p){var E=2;if(l=t,typeof t=="function")mu(t)&&(E=1);else if(typeof t=="string")E=5;else e:switch(t){case I:return Xr(a.children,f,p,i);case O:E=8,f|=8;break;case P:return t=ri(12,a,i,f|2),t.elementType=P,t.lanes=p,t;case K:return t=ri(13,a,i,f),t.elementType=K,t.lanes=p,t;case pe:return t=ri(19,a,i,f),t.elementType=pe,t.lanes=p,t;case ue:return Ko(a,f,p,i);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case b:E=10;break e;case H:E=9;break e;case Y:E=11;break e;case xe:E=14;break e;case le:E=16,l=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return i=ri(E,a,i,f),i.elementType=t,i.type=l,i.lanes=p,i}function Xr(t,i,a,l){return t=ri(7,t,l,i),t.lanes=a,t}function Ko(t,i,a,l){return t=ri(22,t,l,i),t.elementType=ue,t.lanes=a,t.stateNode={isHidden:!1},t}function gu(t,i,a){return t=ri(6,t,null,i),t.lanes=a,t}function xu(t,i,a){return i=ri(4,t.children!==null?t.children:[],t.key,i),i.lanes=a,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function Gx(t,i,a,l,f){this.tag=i,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Rn(0),this.expirationTimes=Rn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Rn(0),this.identifierPrefix=l,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function vu(t,i,a,l,f,p,E,F,G){return t=new Gx(t,i,a,F,G),i===1?(i=1,p===!0&&(i|=8)):i=0,p=ri(3,null,null,i),t.current=p,p.stateNode=t,p.memoizedState={element:l,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Nc(p),t}function jx(t,i,a){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:l==null?null:""+l,children:t,containerInfo:i,implementation:a}}function bp(t){if(!t)return dr;t=t._reactInternals;e:{if(Ve(t)!==t||t.tag!==1)throw Error(n(170));var i=t;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Fn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(n(171))}if(t.tag===1){var a=t.type;if(Fn(a))return th(t,a,i)}return i}function Cp(t,i,a,l,f,p,E,F,G){return t=vu(a,l,!0,t,f,p,E,F,G),t.context=bp(null),a=t.current,l=Nn(),f=vr(a),p=Hi(l,f),p.callback=i??null,pr(a,p,f),t.current.lanes=f,In(t,f,l),zn(t,l),t}function Zo(t,i,a,l){var f=i.current,p=Nn(),E=vr(f);return a=bp(a),i.context===null?i.context=a:i.pendingContext=a,i=Hi(p,E),i.payload={element:t},l=l===void 0?null:l,l!==null&&(i.callback=l),t=pr(f,i,E),t!==null&&(xi(t,f,E,p),Co(t,f,E)),E}function Qo(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Rp(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<i?a:i}}function _u(t,i){Rp(t,i),(t=t.alternate)&&Rp(t,i)}function Wx(){return null}var Pp=typeof reportError=="function"?reportError:function(t){console.error(t)};function yu(t){this._internalRoot=t}Jo.prototype.render=yu.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(n(409));Zo(t,i,null,null)},Jo.prototype.unmount=yu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;Gr(function(){Zo(null,t,null,null)}),i[Fi]=null}};function Jo(t){this._internalRoot=t}Jo.prototype.unstable_scheduleHydration=function(t){if(t){var i=hf();t={blockedOn:null,target:t,priority:i};for(var a=0;a<ar.length&&i!==0&&i<ar[a].priority;a++);ar.splice(a,0,t),a===0&&gf(t)}};function Su(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function el(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Np(){}function Xx(t,i,a,l,f){if(f){if(typeof l=="function"){var p=l;l=function(){var oe=Qo(E);p.call(oe)}}var E=Cp(i,l,t,0,null,!1,!1,"",Np);return t._reactRootContainer=E,t[Fi]=E.current,ya(t.nodeType===8?t.parentNode:t),Gr(),E}for(;f=t.lastChild;)t.removeChild(f);if(typeof l=="function"){var F=l;l=function(){var oe=Qo(G);F.call(oe)}}var G=vu(t,0,!1,null,null,!1,!1,"",Np);return t._reactRootContainer=G,t[Fi]=G.current,ya(t.nodeType===8?t.parentNode:t),Gr(function(){Zo(i,G,a,l)}),G}function tl(t,i,a,l,f){var p=a._reactRootContainer;if(p){var E=p;if(typeof f=="function"){var F=f;f=function(){var G=Qo(E);F.call(G)}}Zo(i,E,t,f)}else E=Xx(a,i,t,f,l);return Qo(E)}df=function(t){switch(t.tag){case 3:var i=t.stateNode;if(i.current.memoizedState.isDehydrated){var a=Jt(i.pendingLanes);a!==0&&(Wl(i,a|1),zn(i,De()),(Nt&6)===0&&(Rs=De()+500,fr()))}break;case 13:Gr(function(){var l=Bi(t,1);if(l!==null){var f=Nn();xi(l,t,1,f)}}),_u(t,1)}},Xl=function(t){if(t.tag===13){var i=Bi(t,134217728);if(i!==null){var a=Nn();xi(i,t,134217728,a)}_u(t,134217728)}},ff=function(t){if(t.tag===13){var i=vr(t),a=Bi(t,i);if(a!==null){var l=Nn();xi(a,t,i,l)}_u(t,i)}},hf=function(){return Ft},pf=function(t,i){var a=Ft;try{return Ft=t,i()}finally{Ft=a}},Ge=function(t,i,a){switch(i){case"input":if(Ee(t,a),i=a.name,a.type==="radio"&&i!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var l=a[i];if(l!==t&&l.form===t.form){var f=vo(l);if(!f)throw Error(n(90));Ie(l),Ee(l,f)}}}break;case"textarea":de(t,a);break;case"select":i=a.value,i!=null&&D(t,!!a.multiple,i,!1)}},wt=fu,jt=Gr;var $x={usingClientEntryPoint:!1,Events:[Ea,gs,vo,Oe,dt,fu]},ka={findFiberByHostInstance:Ur,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},qx={bundleType:ka.bundleType,version:ka.version,rendererPackageName:ka.rendererPackageName,rendererConfig:ka.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=R(t),t===null?null:t.stateNode},findFiberByHostInstance:ka.findFiberByHostInstance||Wx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var nl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!nl.isDisabled&&nl.supportsFiber)try{Pt=nl.inject(qx),St=nl}catch{}}return Bn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$x,Bn.createPortal=function(t,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Su(i))throw Error(n(200));return jx(t,i,null,a)},Bn.createRoot=function(t,i){if(!Su(t))throw Error(n(299));var a=!1,l="",f=Pp;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=vu(t,1,!1,null,null,a,!1,l,f),t[Fi]=i.current,ya(t.nodeType===8?t.parentNode:t),new yu(i)},Bn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=R(i),t=t===null?null:t.stateNode,t},Bn.flushSync=function(t){return Gr(t)},Bn.hydrate=function(t,i,a){if(!el(i))throw Error(n(200));return tl(null,t,i,!0,a)},Bn.hydrateRoot=function(t,i,a){if(!Su(t))throw Error(n(405));var l=a!=null&&a.hydratedSources||null,f=!1,p="",E=Pp;if(a!=null&&(a.unstable_strictMode===!0&&(f=!0),a.identifierPrefix!==void 0&&(p=a.identifierPrefix),a.onRecoverableError!==void 0&&(E=a.onRecoverableError)),i=Cp(i,null,t,1,a??null,f,!1,p,E),t[Fi]=i.current,ya(t),l)for(t=0;t<l.length;t++)a=l[t],f=a._getVersion,f=f(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,f]:i.mutableSourceEagerHydrationData.push(a,f);return new Jo(i)},Bn.render=function(t,i,a){if(!el(i))throw Error(n(200));return tl(null,t,i,!1,a)},Bn.unmountComponentAtNode=function(t){if(!el(t))throw Error(n(40));return t._reactRootContainer?(Gr(function(){tl(null,null,t,!1,function(){t._reactRootContainer=null,t[Fi]=null})}),!0):!1},Bn.unstable_batchedUpdates=fu,Bn.unstable_renderSubtreeIntoContainer=function(t,i,a,l){if(!el(a))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return tl(t,i,a,!1,l)},Bn.version="18.3.1-next-f1338f8080-20240426",Bn}var zp;function iv(){if(zp)return wu.exports;zp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),wu.exports=nv(),wu.exports}var Bp;function rv(){if(Bp)return il;Bp=1;var s=iv();return il.createRoot=s.createRoot,il.hydrateRoot=s.hydrateRoot,il}var sv=rv();const av=Qm(sv);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ov=s=>s==null?void 0:s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function lv(s,e,n=[]){if(e==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:ov(s),size:24,node:e,...n.length>0?{aliases:n}:{}}}/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cv=s=>{let e="",n=!1;for(const r of s){if(r==="-"||r==="_"||r<=" "){n=e.length>0;continue}e.length===0?e+=r.toLowerCase():e+=n?r.toUpperCase():r,n=!1}return e};/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uv=s=>{const e=cv(s);return e.charAt(0).toUpperCase()+e.slice(1)};/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ad=(...s)=>s.filter((e,n,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $r={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function bu(s){return s!=null}function dv(s,e={}){var y,M;const n=e.attributeNames??{},r=w=>n[w]??w,o=s.size??s.width??$r.width,c=s.size??s.height??$r.height,u=((y=s.aliases)==null?void 0:y.filter(w=>typeof w=="string"&&w.trim()!=="").map(w=>`lucide-${w}`))??[],d=[...s.name?[`lucide-${s.name}`]:[],...u],h=((M=e.className)==null?void 0:M.split(" ").filter(Boolean))??[],m=e.includeDefaultClasses===!1?ad(...h):ad("lucide",...d,...h),g=e.absoluteStrokeWidth?Number(e.strokeWidth??$r["stroke-width"])*Number(s.size??s.width??$r.width)/Number(e.size??e.width??$r.width):e.strokeWidth??$r["stroke-width"];return["svg",{...Object.entries($r).reduce((w,[T,_])=>(w[r(T)]=_,w),{}),..."color"in e&&e.color&&{[r("stroke")]:e.color},..."size"in e&&bu(e.size)&&{[r("width")]:e.size,[r("height")]:e.size},..."width"in e&&bu(e.width)&&{[r("width")]:e.width},..."height"in e&&bu(e.height)&&{[r("height")]:e.height},[r("stroke-width")]:g,...m&&{[r("class")]:m},[r("viewBox")]:`0 0 ${o} ${c}`,...e.hasA11yProp===!1?{[r("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},s.node.map(w=>{const[T,_,x]=w,N=e.nonScalingStroke?{[r("vector-effect")]:"non-scaling-stroke",..._}:_;return x?[T,N,x]:[T,N]})]}/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function fv(s,e={}){return dv(s,{...e,attributeNames:{...e.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hv=s=>{for(const e in s)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1},pv=we.createContext({}),mv=()=>we.useContext(pv),gv=we.forwardRef(({color:s,size:e,width:n,height:r,strokeWidth:o,absoluteStrokeWidth:c,nonScalingStroke:u,className:d="",children:h,iconNode:m=[],icon:g={node:m,aliases:[],size:24},...v},y)=>{const{size:M=24,strokeWidth:w=2,absoluteStrokeWidth:T=!1,nonScalingStroke:_=!1,color:x="currentColor",className:N=""}=mv()??{},L=!!h||hv(v),[C,j,U=[]]=fv(g,{color:s??x,width:n??e??M,height:r??e??M,strokeWidth:o??w,absoluteStrokeWidth:c??T,nonScalingStroke:u??_,className:ad(N,d),hasA11yProp:L,attributes:v});return we.createElement(C,{ref:y,...j},[...U.map(([I,O])=>we.createElement(I,O)),...Array.isArray(h)?h:[h]])});/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function Dt(s,e=[],n=[]){const r=typeof s=="string"?lv(s,e,n):s,o=we.forwardRef(({className:c,...u},d)=>we.createElement(gv,{ref:d,icon:r,className:c,...u}));return r.name&&(o.displayName=uv(r.name)),o}/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jm={name:"activity",size:24,node:[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]};Jm.node;const xv=Dt(Jm);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e0={name:"box",size:24,node:[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]};e0.node;const t0=Dt(e0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n0={name:"brain",size:24,node:[["path",{d:"M12 18V5",key:"adv99a"}],["path",{d:"M15 13a4.17 4.17 0 01-3-4 4.17 4.17 0 01-3 4",key:"5nuw1p"}],["path",{d:"M17.707 6.294A3 3 0 1012 5a3 3 0 10-5.707 1.294",key:"18ldcf"}],["path",{d:"M17.996 5.125a4 4 0 012.526 5.77",key:"1sdu8q"}],["path",{d:"M18 18a4 4 0 002-7.465",key:"7xqqvr"}],["path",{d:"M19.967 17.482a4 4 0 11-7.967.517 4 4 0 11-7.967-.517",key:"t46ysz"}],["path",{d:"M6 18a4 4 0 01-2-7.465",key:"1y2m15"}],["path",{d:"M6.004 5.125a4 4 0 00-2.526 5.77",key:"3cw1ss"}]]};n0.node;const vv=Dt(n0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i0={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};i0.node;const _v=Dt(i0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r0={name:"circle-check-big",size:24,node:[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],aliases:["check-circle"]};r0.node;const yv=Dt(r0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s0={name:"circle-exclamation-point",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],aliases:["alert-circle","circle-alert"]};s0.node;const Sv=Dt(s0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a0={name:"columns-2",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M12 3v18",key:"108xh3"}]],aliases:["columns"]};a0.node;const Mv=Dt(a0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o0={name:"compass",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}]]};o0.node;const l0=Dt(o0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c0={name:"cpu",size:24,node:[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]]};c0.node;const u0=Dt(c0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d0={name:"crosshair",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]};d0.node;const Ev=Dt(d0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f0={name:"eye",size:24,node:[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};f0.node;const wv=Dt(f0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h0={name:"gauge",size:24,node:[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]};h0.node;const Hp=Dt(h0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p0={name:"info",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]};p0.node;const Tv=Dt(p0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m0={name:"layers",size:24,node:[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],aliases:["layers-3"]};m0.node;const g0=Dt(m0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x0={name:"map",size:24,node:[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]]};x0.node;const Vp=Dt(x0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v0={name:"navigation",size:24,node:[["polygon",{points:"3 11 22 2 13 21 11 13 3 11",key:"1ltx0t"}]]};v0.node;const Av=Dt(v0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _0={name:"octagon-exclamation-point",size:24,node:[["path",{d:"M12 16h.01",key:"1drbdi"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z",key:"1fd625"}]],aliases:["alert-octagon","octagon-alert"]};_0.node;const Gp=Dt(_0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y0={name:"pause",size:24,node:[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]]};y0.node;const bv=Dt(y0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S0={name:"play",size:24,node:[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]]};S0.node;const Dl=Dt(S0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M0={name:"radio",size:24,node:[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478",key:"1fwjs5"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134",key:"ehdyv1"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134",key:"1q22gi"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478",key:"r2q7qm"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]};M0.node;const Cv=Dt(M0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E0={name:"refresh-cw",size:24,node:[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]};E0.node;const Rv=Dt(E0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w0={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};w0.node;const T0=Dt(w0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A0={name:"satellite",size:24,node:[["path",{d:"m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5",key:"dzhfyz"}],["path",{d:"M16.5 7.5 19 5",key:"1ltcjm"}],["path",{d:"m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5",key:"nfoymv"}],["path",{d:"M9 21a6 6 0 0 0-6-6",key:"1iajcf"}],["path",{d:"M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z",key:"nv9zqy"}]]};A0.node;const Pv=Dt(A0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b0={name:"shield-check",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]};b0.node;const Nv=Dt(b0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C0={name:"shield-exclamation-point",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],aliases:["shield-alert"]};C0.node;const jp=Dt(C0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R0={name:"sliders-vertical",size:24,node:[["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M12 21v-9",key:"17s77i"}],["path",{d:"M12 8V3",key:"13r4qs"}],["path",{d:"M17 16h4",key:"h1uq16"}],["path",{d:"M19 12V3",key:"o1uvq1"}],["path",{d:"M19 21v-5",key:"qua636"}],["path",{d:"M3 14h4",key:"bcjad9"}],["path",{d:"M5 10V3",key:"cb8scm"}],["path",{d:"M5 21v-7",key:"1w1uti"}]],aliases:["sliders"]};R0.node;const Lv=Dt(R0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P0={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};P0.node;const Dv=Dt(P0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N0={name:"target",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]};N0.node;const Iv=Dt(N0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L0={name:"trash",size:24,node:[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],aliases:["trash-2"]};L0.node;const Uv=Dt(L0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D0={name:"trending-up",size:24,node:[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]]};D0.node;const Fv=Dt(D0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I0={name:"triangle-exclamation-point",size:24,node:[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["alert-triangle","triangle-alert"]};I0.node;const Ks=Dt(I0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U0={name:"upload",size:24,node:[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]]};U0.node;const Wp=Dt(U0);/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F0={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};F0.node;const kv=Dt(F0),Ov=({status:s,roverCallsign:e,datasetCount:n})=>S.jsxs("header",{className:"bg-mars-800/80 backdrop-blur-md border-b border-mars-700/60 px-6 py-3.5 flex items-center justify-between sticky top-0 z-50",children:[S.jsxs("div",{className:"flex items-center space-x-4",children:[S.jsxs("div",{className:"relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-tr from-mars-500 to-amber-600 shadow-lg shadow-mars-500/20",children:[S.jsx(l0,{className:"w-6 h-6 text-white animate-spin-slow"}),S.jsx("span",{className:"absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-mars-900 animate-pulse"})]}),S.jsxs("div",{children:[S.jsxs("div",{className:"flex items-center space-x-2.5",children:[S.jsx("h1",{className:"text-lg font-bold tracking-wider text-white uppercase font-mono",children:"ODYSSEY"}),S.jsx("span",{className:"text-[11px] px-2 py-0.5 rounded font-mono bg-mars-700 text-mars-300 border border-mars-600",children:"MARS-09 TACTICAL"}),S.jsxs("span",{className:"text-[11px] px-2 py-0.5 rounded font-mono bg-emerald-950/80 text-emerald-400 border border-emerald-800 flex items-center space-x-1",children:[S.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse"}),S.jsx("span",{children:s})]})]}),S.jsx("p",{className:"text-xs text-slate-400",children:"Autonomous Mars Rover Navigation & Planetary Terrain Intelligence Engine"})]})]}),S.jsxs("div",{className:"flex items-center space-x-6 text-xs font-mono",children:[S.jsxs("div",{className:"flex items-center space-x-2 text-slate-300",children:[S.jsx(Pv,{className:"w-4 h-4 text-mars-400"}),S.jsxs("span",{children:["DATUM: ",S.jsx("strong",{className:"text-white",children:"IAU 2015 SPHEROID"})]})]}),S.jsxs("div",{className:"flex items-center space-x-2 text-slate-300",children:[S.jsx(xv,{className:"w-4 h-4 text-emerald-400"}),S.jsxs("span",{children:["ROVER: ",S.jsx("strong",{className:"text-white",children:e})]})]}),S.jsxs("div",{className:"flex items-center space-x-2 text-slate-300",children:[S.jsx(u0,{className:"w-4 h-4 text-cyan-400"}),S.jsxs("span",{children:["INGESTED: ",S.jsxs("strong",{className:"text-white",children:[n," LAYERS"]})]})]})]})]}),os="/api";async function zv(){const s=await fetch(`${os}/status`);if(!s.ok)throw new Error("Failed to fetch system status");return s.json()}async function Bv(s){const e=await fetch(`${os}/terrains/${s}`,{method:"POST"});if(!e.ok)throw new Error(`Failed to load terrain preset: ${s}`);return e.json()}async function Hv(){const s=await fetch(`${os}/samples`);if(!s.ok)throw new Error("Failed to fetch sample datasets");return s.json()}async function Vv(s,e){const n=new FormData;n.append("file",s),n.append("file_type",e);const r=await fetch(`${os}/upload`,{method:"POST",body:n});if(!r.ok){const c=await r.json().catch(()=>({detail:"Upload failed"}));throw new Error(c.detail||"Upload failed")}return(await r.json()).data}async function Gv(s,e){const n=new FormData;n.append("imagery_id",s),n.append("dem_id",e);const r=await fetch(`${os}/validate-compatibility`,{method:"POST",body:n});if(!r.ok){const c=await r.json().catch(()=>({detail:"Validation failed"}));throw new Error(c.detail||"Validation failed")}return(await r.json()).report}async function jv(s){const e=new FormData;e.append("dem_id",s);const n=await fetch(`${os}/analyze-terrain`,{method:"POST",body:e});if(!n.ok){const r=await n.json().catch(()=>({detail:"Terrain analysis failed"}));throw new Error(r.detail||"Terrain analysis failed")}return n.json()}async function za(s,e,n,r,o,c){const u=new FormData;u.append("dem_id",s),u.append("start_r",Math.round(e).toString()),u.append("start_c",Math.round(n).toString()),u.append("goal_r",Math.round(r).toString()),u.append("goal_c",Math.round(o).toString()),c&&c.length>0&&u.append("obstacles",JSON.stringify(c.map(h=>({r:h.r,c:h.c,radius:h.radius}))));const d=await fetch(`${os}/plan-path`,{method:"POST",body:u});if(!d.ok){const h=await d.json().catch(()=>({detail:"Path planning failed"}));throw new Error(h.detail||"Path planning failed")}return d.json()}const Wv=({imageryRecord:s,demRecord:e,demPrimaryRecord:n,demOffsetRecord:r,onSelectImagery:o,onSelectDem:c,onLoadSamples:u,isLoading:d,activeTerrainId:h="jezero",onSelectTerrain:m})=>{var _,x,N;const[g,v]=we.useState(null),[y,M]=we.useState(null),w=[{id:"jezero",name:"Jezero Crater",icon:"🔴",tag:"Delta"},{id:"olympus",name:"Olympus Mons",icon:"🌋",tag:"Caldera"},{id:"valles",name:"Valles Marineris",icon:"🏜️",tag:"Canyon"},{id:"gale",name:"Gale / Mt Sharp",icon:"⛰️",tag:"Strata"},{id:"dunes",name:"Noctis Dunes",icon:"〰️",tag:"Mesas"},{id:"chaos",name:"Hydaspis Chaos",icon:"🕸️",tag:"Polygons"},{id:"korolev",name:"Korolev Ice",icon:"🧊",tag:"Ice Dome"},{id:"rille",name:"Elysium Rille",icon:"🔥",tag:"Lava Tube"}],T=async(L,C)=>{var U;const j=(U=L.target.files)==null?void 0:U[0];if(j){v(C),M(null);try{const I=await Vv(j,C);C==="imagery"?o(I):c(I)}catch(I){M(I.message||"Failed to upload raster.")}finally{v(null)}}};return S.jsxs("div",{className:"bg-mars-800/60 border border-mars-700/60 rounded-xl p-4 flex flex-col space-y-4",children:[S.jsxs("div",{className:"flex items-center justify-between border-b border-mars-700/50 pb-3",children:[S.jsxs("div",{className:"flex items-center space-x-2",children:[S.jsx(g0,{className:"w-4 h-4 text-mars-400"}),S.jsx("h2",{className:"text-sm font-semibold tracking-wide text-white uppercase font-mono",children:"Planetary Data Ingestion"})]}),S.jsxs("button",{onClick:u,disabled:d,className:"flex items-center space-x-1.5 text-xs font-mono px-2.5 py-1 rounded bg-mars-700 hover:bg-mars-600 text-slate-200 border border-mars-600 transition",children:[S.jsx(Rv,{className:`w-3 h-3 ${d?"animate-spin":""}`}),S.jsx("span",{children:"Reset Samples"})]})]}),m&&S.jsxs("div",{className:"space-y-1.5",children:[S.jsxs("div",{className:"flex items-center justify-between text-[10px] font-mono text-slate-400",children:[S.jsx("span",{children:"MARTIAN TERRAIN PRESETS:"}),S.jsx("span",{className:"text-cyan-400 font-semibold",children:(_=w.find(L=>L.id===h))==null?void 0:_.name})]}),S.jsx("div",{className:"grid grid-cols-4 gap-1.5 font-mono text-[10px]",children:w.map(L=>{const C=h===L.id;return S.jsxs("button",{onClick:()=>m(L.id),disabled:d,className:`flex flex-col items-center justify-center p-1.5 rounded-lg border transition text-center ${C?"bg-mars-600/90 text-white border-cyan-400 shadow-md shadow-cyan-950/40 ring-1 ring-cyan-400/40":"bg-mars-900/80 text-slate-400 border-mars-700/60 hover:bg-mars-800 hover:text-slate-200"}`,title:`${L.name} (${L.tag})`,children:[S.jsx("span",{className:"text-sm leading-none mb-0.5",children:L.icon}),S.jsx("span",{className:"truncate w-full font-bold text-[9px] leading-tight",children:L.name.split(" ")[0]}),S.jsx("span",{className:"text-[8px] text-slate-500 leading-none",children:L.tag})]},L.id)})})]}),y&&S.jsxs("div",{className:"bg-red-950/60 border border-red-800/80 rounded-lg p-3 text-xs text-red-300 flex items-start space-x-2",children:[S.jsx(Ks,{className:"w-4 h-4 text-red-400 flex-shrink-0 mt-0.5"}),S.jsx("span",{children:y})]}),S.jsxs("div",{className:"bg-mars-900/70 border border-mars-700/40 rounded-lg p-3 space-y-2.5",children:[S.jsxs("div",{className:"flex items-center justify-between",children:[S.jsxs("div",{className:"flex items-center space-x-2",children:[S.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400"}),S.jsx("span",{className:"text-xs font-mono font-medium text-slate-200",children:"OPTICAL IMAGERY (HiRISE/CTX)"})]}),S.jsxs("label",{className:"cursor-pointer text-[11px] font-mono px-2.5 py-1 rounded bg-mars-700 hover:bg-mars-600 text-cyan-300 border border-cyan-800/50 flex items-center space-x-1 transition",children:[S.jsx(Wp,{className:"w-3 h-3"}),S.jsx("span",{children:g==="imagery"?"Ingesting...":"Upload GeoTIFF"}),S.jsx("input",{type:"file",accept:".tif,.tiff,.geotiff",className:"hidden",onChange:L=>T(L,"imagery"),disabled:g!==null})]})]}),s?S.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[11px] font-mono bg-black/40 rounded p-2 border border-mars-700/30",children:[S.jsxs("div",{children:[S.jsx("span",{className:"text-slate-400",children:"File: "}),S.jsx("span",{className:"text-white truncate block",children:s.filename})]}),S.jsxs("div",{children:[S.jsx("span",{className:"text-slate-400",children:"Dims: "}),S.jsxs("span",{className:"text-cyan-300",children:[s.metadata.width," × ",s.metadata.height," px (",s.metadata.bands,"b)"]})]}),S.jsxs("div",{className:"col-span-2",children:[S.jsx("span",{className:"text-slate-400",children:"CRS: "}),S.jsx("span",{className:"text-amber-300 truncate block",children:s.metadata.crs_name})]}),S.jsxs("div",{children:[S.jsx("span",{className:"text-slate-400",children:"Resolution: "}),S.jsxs("span",{className:"text-slate-200",children:[s.metadata.resolution_x.toFixed(2)," m/px"]})]}),S.jsxs("div",{children:[S.jsx("span",{className:"text-slate-400",children:"NoData: "}),S.jsx("span",{className:"text-slate-200",children:s.metadata.nodata??"None"})]})]}):S.jsx("div",{className:"text-xs text-slate-500 italic py-2 text-center",children:"No optical imagery loaded"})]}),S.jsxs("div",{className:"bg-mars-900/70 border border-mars-700/40 rounded-lg p-3 space-y-2.5",children:[S.jsxs("div",{className:"flex items-center justify-between",children:[S.jsxs("div",{className:"flex items-center space-x-2",children:[S.jsx("span",{className:"w-2 h-2 rounded-full bg-amber-400"}),S.jsx("span",{className:"text-xs font-mono font-medium text-slate-200",children:"DIGITAL ELEVATION MODEL (DEM)"})]}),S.jsxs("div",{className:"flex items-center space-x-2",children:[r&&n&&S.jsx("button",{onClick:()=>c((e==null?void 0:e.id)===r.id?n:r),className:`text-[10px] font-mono px-2 py-0.5 rounded border transition ${(e==null?void 0:e.id)===r.id?"bg-amber-950 text-amber-300 border-amber-600 font-bold":"bg-mars-700/70 hover:bg-mars-600 text-amber-300 border-amber-800/40"}`,title:(e==null?void 0:e.id)===r.id?"Click to restore aligned Primary Jezero DEM":"Click to test Offset DEM and observe incompatibility warning",children:(e==null?void 0:e.id)===r.id?"← Primary DEM":"Test Offset DEM"}),S.jsxs("label",{className:"cursor-pointer text-[11px] font-mono px-2.5 py-1 rounded bg-mars-700 hover:bg-mars-600 text-amber-300 border border-amber-800/50 flex items-center space-x-1 transition",children:[S.jsx(Wp,{className:"w-3 h-3"}),S.jsx("span",{children:g==="dem"?"Ingesting...":"Upload GeoTIFF"}),S.jsx("input",{type:"file",accept:".tif,.tiff,.geotiff",className:"hidden",onChange:L=>T(L,"dem"),disabled:g!==null})]})]})]}),e?S.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[11px] font-mono bg-black/40 rounded p-2 border border-mars-700/30",children:[S.jsxs("div",{children:[S.jsx("span",{className:"text-slate-400",children:"File: "}),S.jsx("span",{className:"text-white truncate block",children:e.filename})]}),S.jsxs("div",{children:[S.jsx("span",{className:"text-slate-400",children:"Dims: "}),S.jsxs("span",{className:"text-amber-300",children:[e.metadata.width," × ",e.metadata.height," px"]})]}),S.jsxs("div",{className:"col-span-2",children:[S.jsx("span",{className:"text-slate-400",children:"CRS: "}),S.jsx("span",{className:"text-amber-300 truncate block",children:e.metadata.crs_name})]}),S.jsxs("div",{children:[S.jsx("span",{className:"text-slate-400",children:"Resolution: "}),S.jsxs("span",{className:"text-slate-200",children:[e.metadata.resolution_x.toFixed(2)," m/px"]})]}),S.jsxs("div",{children:[S.jsx("span",{className:"text-slate-400",children:"Elevation: "}),S.jsxs("span",{className:"text-emerald-400",children:[(x=e.metadata.min_val)==null?void 0:x.toFixed(0),"m to ",(N=e.metadata.max_val)==null?void 0:N.toFixed(0),"m"]})]})]}):S.jsx("div",{className:"text-xs text-slate-500 italic py-2 text-center",children:"No elevation DEM loaded"})]})]})},Xv=({report:s,isValidating:e})=>{if(e)return S.jsxs("div",{className:"bg-mars-800/60 border border-mars-700/60 rounded-xl p-4 flex items-center justify-center space-x-3 text-slate-400 text-xs font-mono",children:[S.jsx("span",{className:"w-4 h-4 border-2 border-mars-500 border-t-transparent rounded-full animate-spin"}),S.jsx("span",{children:"Evaluating planetary spatial compatibility & CRS alignment..."})]});if(!s)return S.jsx("div",{className:"bg-mars-800/60 border border-mars-700/60 rounded-xl p-4 text-center text-xs font-mono text-slate-500",children:"Load both Imagery and DEM rasters to run spatial compatibility inspection."});const{is_compatible:n,crs_match:r,overlap_metrics:o,resolution_ratio:c,warnings:u,errors:d,recommendations:h}=s;return S.jsxs("div",{className:`border rounded-xl p-4 space-y-3.5 transition ${n?"bg-mars-800/60 border-emerald-800/60":"bg-red-950/40 border-red-800/70"}`,children:[S.jsxs("div",{className:"flex items-center justify-between border-b border-mars-700/50 pb-2.5",children:[S.jsxs("div",{className:"flex items-center space-x-2",children:[n?S.jsx(Nv,{className:"w-5 h-5 text-emerald-400"}):S.jsx(jp,{className:"w-5 h-5 text-red-400"}),S.jsx("h3",{className:"text-xs font-mono font-bold uppercase tracking-wider text-white",children:"Spatial Compatibility Verification"})]}),S.jsx("span",{className:`text-[11px] font-mono px-2.5 py-0.5 rounded font-bold ${n?"bg-emerald-950 text-emerald-300 border border-emerald-800":"bg-red-950 text-red-300 border border-red-800"}`,children:n?"VALIDATED COMPATIBLE":"INCOMPATIBILITY DETECTED"})]}),S.jsxs("div",{className:"grid grid-cols-3 gap-2 text-[11px] font-mono",children:[S.jsxs("div",{className:"bg-black/40 rounded p-2 border border-mars-700/30",children:[S.jsx("span",{className:"text-slate-400 block text-[10px]",children:"CRS ALIGNMENT"}),S.jsxs("div",{className:"flex items-center space-x-1.5 mt-0.5",children:[r?S.jsx(_v,{className:"w-3.5 h-3.5 text-emerald-400"}):S.jsx(kv,{className:"w-3.5 h-3.5 text-amber-400"}),S.jsx("span",{className:r?"text-emerald-300":"text-amber-300",children:r?"Matched":"Reprojection Req."})]})]}),S.jsxs("div",{className:"bg-black/40 rounded p-2 border border-mars-700/30",children:[S.jsx("span",{className:"text-slate-400 block text-[10px]",children:"SPATIAL OVERLAP"}),S.jsxs("span",{className:"text-cyan-300 font-bold block mt-0.5",children:[o.imagery_coverage_pct,"% / ",o.dem_coverage_pct,"%"]})]}),S.jsxs("div",{className:"bg-black/40 rounded p-2 border border-mars-700/30",children:[S.jsx("span",{className:"text-slate-400 block text-[10px]",children:"RESOLUTION RATIO"}),S.jsxs("span",{className:"text-slate-200 block mt-0.5",children:[c.toFixed(2),"x (DEM/Img)"]})]})]}),S.jsxs("div",{className:"space-y-1",children:[S.jsxs("div",{className:"flex justify-between text-[10px] font-mono text-slate-400",children:[S.jsx("span",{children:"Imagery Spatial Footprint Covered by DEM:"}),S.jsxs("span",{className:"text-cyan-400",children:[o.imagery_coverage_pct,"%"]})]}),S.jsx("div",{className:"w-full bg-mars-950 rounded-full h-1.5 overflow-hidden border border-mars-700/40",children:S.jsx("div",{className:`h-full transition-all duration-500 ${o.imagery_coverage_pct>80?"bg-emerald-500":o.imagery_coverage_pct>20?"bg-amber-500":"bg-red-500"}`,style:{width:`${Math.min(100,o.imagery_coverage_pct)}%`}})})]}),d.length>0&&S.jsx("div",{className:"space-y-1",children:d.map((m,g)=>S.jsxs("div",{className:"text-[11px] font-mono text-red-300 flex items-start space-x-1.5 bg-red-950/60 p-2 rounded border border-red-900/60",children:[S.jsx(jp,{className:"w-3.5 h-3.5 text-red-400 flex-shrink-0 mt-0.5"}),S.jsx("span",{children:m})]},g))}),u.length>0&&S.jsx("div",{className:"space-y-1",children:u.map((m,g)=>S.jsxs("div",{className:"text-[11px] font-mono text-amber-300 flex items-start space-x-1.5 bg-amber-950/40 p-2 rounded border border-amber-900/40",children:[S.jsx(Ks,{className:"w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5"}),S.jsx("span",{children:m})]},g))}),h.length>0&&S.jsx("div",{className:"space-y-1",children:h.map((m,g)=>S.jsxs("div",{className:"text-[11px] font-mono text-cyan-300 flex items-start space-x-1.5 bg-cyan-950/30 p-2 rounded border border-cyan-900/40",children:[S.jsx(Tv,{className:"w-3.5 h-3.5 text-cyan-400 flex-shrink-0 mt-0.5"}),S.jsxs("span",{children:["Rec: ",m]})]},g))})]})},$v=[{icon:"🟩",hazard:"Minimal",label:"Safe Bedrock"},{icon:"🟨",hazard:"Moderate",label:"Loose Sand / Dune"},{icon:"🟪",hazard:"Elevated",label:"Rocky Field / Boulders"},{icon:"🟥",hazard:"Lethal",label:"Steep Hazard / Cliff"},{icon:"⬛",hazard:"Unknown",label:"Shadow / Dropout"}],qv=({segmentationResult:s,isSegmenting:e,error:n,mcSamples:r,onMcSamplesChange:o,onRunSegmentation:c,canRun:u,activeLayer:d,onSelectLayer:h})=>{var w;const m=(s==null?void 0:s.class_distributions)??[],g=(s==null?void 0:s.inference_latency_ms)??null,v=(s==null?void 0:s.parameter_count)??null,y=m.filter(T=>T.class_id>=3).reduce((T,_)=>T+_.coverage_pct,0),M=((w=m.find(T=>T.class_id===0))==null?void 0:w.coverage_pct)??0;return S.jsxs("div",{className:"bg-mars-800/60 border border-mars-700/60 rounded-xl p-4 space-y-4",children:[S.jsxs("div",{className:"flex items-center justify-between border-b border-mars-700/50 pb-3",children:[S.jsxs("div",{className:"flex items-center space-x-2",children:[S.jsx(vv,{className:"w-4 h-4 text-violet-400"}),S.jsx("h2",{className:"text-xs font-mono font-bold uppercase tracking-wider text-white",children:"AI Terrain Segmentation"}),S.jsx("span",{className:"text-[10px] px-1.5 py-0.5 rounded bg-violet-950 text-violet-300 border border-violet-800 font-mono",children:"MC-DROPOUT"})]}),v&&S.jsxs("span",{className:"text-[10px] font-mono text-slate-400 flex items-center space-x-1",children:[S.jsx(u0,{className:"w-3 h-3"}),S.jsxs("span",{children:[(v/1e3).toFixed(0),"K params"]})]})]}),S.jsxs("div",{className:"bg-black/40 rounded-lg p-2.5 border border-mars-700/30 text-[10px] font-mono space-y-1",children:[S.jsx("div",{className:"text-slate-400 font-semibold uppercase tracking-wide mb-1.5",children:"Multi-Modal U-Net Architecture"}),S.jsxs("div",{className:"grid grid-cols-2 gap-x-4 gap-y-0.5 text-slate-300",children:[S.jsxs("span",{children:["Inputs: ",S.jsx("strong",{className:"text-cyan-400",children:"6 channels"})]}),S.jsxs("span",{children:["Classes: ",S.jsx("strong",{className:"text-violet-400",children:"5 semantic"})]}),S.jsx("span",{className:"col-span-2 text-slate-400",children:"R, G, B + DEM height + Slope + TRI"})]})]}),S.jsxs("div",{className:"space-y-2.5",children:[S.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[S.jsx("span",{className:"text-slate-400",children:"MC Dropout Passes:"}),S.jsxs("div",{className:"flex items-center space-x-2",children:[S.jsx("input",{type:"range",min:3,max:15,step:1,value:r,onChange:T=>o(Number(T.target.value)),className:"w-20 accent-violet-500 cursor-pointer h-1.5 bg-mars-700 rounded-lg"}),S.jsx("span",{className:"text-violet-300 w-5",children:r})]})]}),S.jsx("button",{onClick:c,disabled:!u,className:`w-full py-2.5 rounded-lg font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition border ${u?"bg-gradient-to-r from-violet-700 to-indigo-700 hover:from-violet-600 hover:to-indigo-600 text-white border-violet-500/50 shadow-lg shadow-violet-950":"bg-mars-800 text-slate-500 border-mars-700 cursor-not-allowed"}`,children:e?S.jsxs(S.Fragment,{children:[S.jsx("span",{className:"w-3.5 h-3.5 border-2 border-violet-300 border-t-transparent rounded-full animate-spin"}),S.jsx("span",{children:"Running MC Dropout Inference..."})]}):S.jsxs(S.Fragment,{children:[S.jsx(Dl,{className:"w-3.5 h-3.5 fill-current"}),S.jsx("span",{children:"Run Terrain Segmentation"})]})}),n&&S.jsxs("div",{className:"text-[10px] font-mono text-red-400 flex items-start space-x-1.5 bg-red-950/40 p-2 rounded border border-red-800/40",children:[S.jsx(Ks,{className:"w-3.5 h-3.5 flex-shrink-0 mt-0.5"}),S.jsx("span",{children:n})]}),!u&&!e&&!n&&S.jsxs("div",{className:"text-[10px] font-mono text-amber-400 flex items-center space-x-1.5 bg-amber-950/40 p-2 rounded border border-amber-800/40",children:[S.jsx(Ks,{className:"w-3.5 h-3.5 flex-shrink-0"}),S.jsx("span",{children:"Load both Imagery and DEM datasets to enable segmentation"})]})]}),s&&S.jsxs("div",{className:"space-y-2",children:[S.jsxs("div",{className:"flex items-center justify-between text-[10px] font-mono text-slate-400 bg-black/40 rounded px-2 py-1 border border-mars-700/30",children:[S.jsxs("span",{className:"flex items-center space-x-1",children:[S.jsx(Hp,{className:"w-3 h-3"}),S.jsx("span",{children:"Inference Latency"})]}),S.jsxs("span",{className:`font-bold ${g<500?"text-emerald-400":g<1500?"text-amber-400":"text-red-400"}`,children:[g.toFixed(0)," ms"]})]}),h&&S.jsxs("div",{className:"flex items-center space-x-1 bg-mars-950/80 rounded-lg p-0.5 border border-mars-700/40 text-xs font-mono",children:[S.jsxs("button",{onClick:()=>h("segmentation"),className:`flex-1 px-2 py-1.5 rounded flex items-center justify-center space-x-1.5 transition ${d==="segmentation"?"bg-violet-800 text-white font-bold ring-1 ring-violet-500":"text-slate-400 hover:text-slate-200"}`,children:[S.jsx(g0,{className:"w-3 h-3 text-violet-400"}),S.jsx("span",{children:"AI Seg Map"})]}),S.jsxs("button",{onClick:()=>h("uncertainty"),className:`flex-1 px-2 py-1.5 rounded flex items-center justify-center space-x-1.5 transition ${d==="uncertainty"?"bg-cyan-900 text-white font-bold ring-1 ring-cyan-500":"text-slate-400 hover:text-slate-200"}`,children:[S.jsx(Hp,{className:"w-3 h-3 text-cyan-400"}),S.jsx("span",{children:"Epistemic σ²"})]})]})]}),m.length>0&&S.jsxs("div",{className:"space-y-2",children:[S.jsxs("div",{className:"flex items-center justify-between text-[10px] font-mono text-slate-400 pb-1 border-b border-mars-700/40",children:[S.jsx("span",{className:"font-semibold uppercase tracking-wide",children:"Terrain Class Coverage"}),S.jsxs("span",{className:`${y>30?"text-red-400":y>15?"text-amber-400":"text-emerald-400"}`,children:[y.toFixed(1),"% hazardous"]})]}),m.map(T=>{const _=$v[T.class_id]??{hazard:"Unknown",label:T.class_name},x=`rgb(${T.color_rgb[0]}, ${T.color_rgb[1]}, ${T.color_rgb[2]})`;return S.jsxs("div",{className:"space-y-0.5",children:[S.jsxs("div",{className:"flex justify-between items-center text-[10px] font-mono",children:[S.jsxs("div",{className:"flex items-center space-x-1.5",children:[S.jsx("span",{className:"w-2.5 h-2.5 rounded-sm flex-shrink-0",style:{backgroundColor:x}}),S.jsx("span",{className:"text-slate-300",children:T.class_name}),S.jsx("span",{className:`px-1.5 py-0 rounded text-[9px] ${_.hazard==="Lethal"?"bg-red-950 text-red-400":_.hazard==="Unknown"?"bg-slate-800 text-slate-400":_.hazard==="Elevated"?"bg-orange-950 text-orange-400":_.hazard==="Moderate"?"bg-amber-950 text-amber-400":"bg-emerald-950 text-emerald-400"} border border-opacity-30`,children:_.hazard})]}),S.jsxs("span",{className:"text-white font-bold",children:[T.coverage_pct.toFixed(1),"%"]})]}),S.jsx("div",{className:"w-full bg-mars-950 rounded-full h-1 overflow-hidden border border-mars-700/30",children:S.jsx("div",{className:"h-full rounded-full transition-all duration-700",style:{width:`${Math.min(100,T.coverage_pct)}%`,backgroundColor:x}})})]},T.class_id)}),S.jsxs("div",{className:"mt-2 bg-black/40 rounded-lg p-2.5 border border-mars-700/30",children:[S.jsxs("div",{className:"flex justify-between items-center text-[11px] font-mono",children:[S.jsx("span",{className:"text-slate-400",children:"Safe Traversability Index"}),S.jsxs("span",{className:`text-xl font-bold ${M>60?"text-emerald-400":M>35?"text-amber-400":"text-red-400"}`,children:[M.toFixed(0),"%"]})]}),S.jsx("div",{className:"w-full bg-mars-950 rounded-full h-2 overflow-hidden mt-1.5 border border-mars-700/40",children:S.jsx("div",{className:"h-full rounded-full bg-gradient-to-r from-emerald-700 to-emerald-400 transition-all duration-700",style:{width:`${M}%`}})})]})]})]})},Yv=({imageryUrl:s,demColormapUrl:e,slopeUrl:n,costmapUrl:r,segmentationUrl:o,uncertaintyUrl:c,activeLayer:u,onSelectLayer:d,pathCoords:h,traversedPath:m=[],exploredNodes:g,scienceTargets:v,startCoords:y,goalCoords:M,onSetStart:w,onSetGoal:T,obstacles:_=[],onAddObstacle:x,onDropObstacleOnPath:N,onClearObstacles:L,roverPos:C,roverHeading:j=0,roverSteerAngle:U=0,simStatus:I="idle",simSpeed:O=1,replanCount:P=0,simLog:b="",onToggleSim:H,onResetSim:Y,onChangeSimSpeed:K,ThreeDViewer:pe})=>{var z;const[xe,le]=we.useState("imagery"),ue=u??xe,B=d??le,[te,ce]=we.useState("split"),[k,se]=we.useState("goal"),[ze,ee]=we.useState(null),[he,Re]=we.useState(!1),ie=we.useRef(null),ye=[{key:"imagery",label:"Optical",url:s,color:"text-cyan-300"},{key:"dem",label:"DEM",url:e,color:"text-amber-300"},{key:"slope",label:"Slope",url:n,color:"text-rose-300"},{key:"costmap",label:"Costmap",url:r,color:"text-emerald-300"},{key:"segmentation",label:"AI Seg",url:o,color:"text-violet-300"},{key:"uncertainty",label:"Uncertainty σ²",url:c,color:"text-cyan-300"}],me=((z=ye.find(ae=>ae.key===ue))==null?void 0:z.url)||s||e,be=ae=>{if(!ie.current)return;const Se=ie.current.getBoundingClientRect(),Ee=Math.round((ae.clientX-Se.left)/Se.width*512),Me=Math.round((ae.clientY-Se.top)/Se.height*512),Ke=[Math.max(0,Math.min(511,Me)),Math.max(0,Math.min(511,Ee))];k==="start"?w(Ke):k==="obstacle"?x==null||x(Ke):T(Ke)},Fe=ae=>{if(ae.preventDefault(),!ie.current||!x)return;const Se=ie.current.getBoundingClientRect(),Ee=Math.round((ae.clientX-Se.left)/Se.width*512),Me=Math.round((ae.clientY-Se.top)/Se.height*512);x([Math.max(0,Math.min(511,Me)),Math.max(0,Math.min(511,Ee))])},Ie=ae=>{if(!ie.current)return;const Se=ie.current.getBoundingClientRect(),Ee=Math.round((ae.clientX-Se.left)/Se.width*512),Me=Math.round((ae.clientY-Se.top)/Se.height*512);ee({x:Math.max(0,Math.min(511,Ee)),y:Math.max(0,Math.min(511,Me))})},Ne=ae=>({x:ae[1]/512*100,y:ae[0]/512*100});return S.jsxs("div",{className:"flex flex-col h-full space-y-3",children:[S.jsxs("div",{className:"bg-mars-800/60 border border-mars-700/60 rounded-xl px-3 py-2 flex items-center justify-between gap-2 flex-wrap",children:[S.jsx("div",{className:"flex items-center space-x-1 bg-mars-950/80 rounded-lg p-0.5 border border-mars-700/50 text-[11px] font-mono",children:ye.map(ae=>S.jsx("button",{onClick:()=>ae.url&&B(ae.key),disabled:!ae.url,title:ae.url?`Switch to ${ae.label} layer`:"Layer not yet generated",className:`px-2 py-0.5 rounded whitespace-nowrap transition ${ue===ae.key&&ae.url?`bg-mars-700 ${ae.color} font-bold ring-1 ring-mars-500`:ae.url?"text-slate-400 hover:text-slate-200 hover:bg-mars-800/50":"text-slate-600 cursor-not-allowed opacity-40"}`,children:ae.label},ae.key))}),S.jsxs("div",{className:"flex items-center space-x-1.5 text-[11px] font-mono",children:[S.jsx("span",{className:"text-slate-500 text-[10px] hidden sm:inline",children:"Click to set:"}),S.jsxs("button",{onClick:()=>se("start"),className:`px-2 py-0.5 rounded border flex items-center space-x-1 transition text-[11px] ${k==="start"?"bg-emerald-950 text-emerald-300 border-emerald-700 font-bold ring-1 ring-emerald-500":"bg-mars-900 text-slate-400 border-mars-700 hover:border-mars-500"}`,children:[S.jsx(Av,{className:"w-3 h-3 text-emerald-400"}),S.jsx("span",{children:"Start"})]}),S.jsxs("button",{onClick:()=>se("goal"),className:`px-2 py-0.5 rounded border flex items-center space-x-1 transition text-[11px] ${k==="goal"?"bg-cyan-950 text-cyan-300 border-cyan-700 font-bold ring-1 ring-cyan-500":"bg-mars-900 text-slate-400 border-mars-700 hover:border-mars-500"}`,children:[S.jsx(Iv,{className:"w-3 h-3 text-cyan-400"}),S.jsx("span",{children:"Goal"})]}),S.jsxs("button",{onClick:()=>se("obstacle"),className:`px-2 py-0.5 rounded border flex items-center space-x-1 transition text-[11px] ${k==="obstacle"?"bg-rose-950 text-rose-300 border-rose-700 font-bold ring-1 ring-rose-500":"bg-mars-900 text-slate-400 border-mars-700 hover:border-mars-500"}`,title:"Click anywhere on 2D map to place an obstacle",children:[S.jsx(Ks,{className:"w-3 h-3 text-rose-400"}),S.jsx("span",{children:"Obstacle"})]})]}),S.jsx("div",{className:"flex items-center space-x-1 bg-mars-950/80 rounded-lg p-0.5 border border-mars-700/50 text-[11px] font-mono",children:["split","2d","3d"].map(ae=>S.jsxs("button",{onClick:()=>ce(ae),className:`px-2 py-0.5 rounded flex items-center space-x-1 transition ${te===ae?"bg-mars-700 text-white font-bold":"text-slate-400 hover:text-slate-200"}`,children:[ae==="split"?S.jsx(Mv,{className:"w-3 h-3"}):ae==="2d"?S.jsx(Vp,{className:"w-3 h-3"}):S.jsx(t0,{className:"w-3 h-3"}),S.jsx("span",{children:ae==="split"?"Split":ae.toUpperCase()})]},ae))})]}),H&&S.jsxs("div",{className:"bg-mars-800/70 border border-mars-700/60 rounded-xl px-3 py-2 flex items-center justify-between gap-2 flex-wrap text-[11px] font-mono",children:[S.jsxs("div",{className:"flex items-center space-x-2 flex-wrap gap-y-1",children:[S.jsx("button",{onClick:H,className:`px-3 py-1 rounded-lg font-bold flex items-center space-x-1.5 transition border ${I==="running"?"bg-amber-600/90 hover:bg-amber-500 text-white border-amber-400/60":I==="detecting"||I==="replanning"?"bg-rose-600 text-white border-rose-400 animate-pulse":"bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-400/60 shadow shadow-emerald-950"}`,children:I==="running"?S.jsxs(S.Fragment,{children:[S.jsx(bv,{className:"w-3.5 h-3.5 fill-current"}),S.jsx("span",{children:"Pause"})]}):I==="paused"?S.jsxs(S.Fragment,{children:[S.jsx(Dl,{className:"w-3.5 h-3.5 fill-current"}),S.jsx("span",{children:"Resume"})]}):S.jsxs(S.Fragment,{children:[S.jsx(Dl,{className:"w-3.5 h-3.5 fill-current"}),S.jsx("span",{children:"Animate Rover"})]})}),Y&&S.jsxs("button",{onClick:Y,className:"px-2 py-1 rounded-lg bg-mars-900 hover:bg-mars-700 text-slate-300 border border-mars-700 flex items-center space-x-1 transition",title:"Reset rover to Start",children:[S.jsx(T0,{className:"w-3 h-3"}),S.jsx("span",{children:"Reset"})]}),N&&S.jsxs("button",{onClick:N,className:"px-2.5 py-1 rounded-lg bg-rose-950/90 hover:bg-rose-900 text-rose-200 border border-rose-700/80 flex items-center space-x-1.5 transition font-semibold",title:"Drop a boulder obstacle ahead on the rover's path to test autonomous A* rerouting",children:[S.jsx(Ks,{className:"w-3.5 h-3.5 text-rose-400"}),S.jsx("span",{children:"Drop Obstacle Ahead"})]}),_.length>0&&L&&S.jsxs("button",{onClick:L,className:"px-2 py-1 rounded-lg bg-mars-900 hover:bg-mars-700 text-slate-300 border border-mars-700 flex items-center space-x-1 transition",title:"Clear all obstacles",children:[S.jsx(Uv,{className:"w-3 h-3 text-slate-400"}),S.jsxs("span",{children:["Clear (",_.length,")"]})]}),K&&S.jsx("div",{className:"flex items-center space-x-0.5 bg-mars-950/80 rounded-lg p-0.5 border border-mars-700/50",children:[1,2,4].map(ae=>S.jsxs("button",{onClick:()=>K(ae),className:`px-1.5 py-0.5 rounded text-[10px] transition ${O===ae?"bg-cyan-700 text-white font-bold":"text-slate-400 hover:text-slate-200"}`,children:[ae,"x"]},ae))})]}),S.jsxs("div",{className:"flex items-center space-x-2 min-w-0",children:[P>0&&S.jsxs("span",{className:"px-1.5 py-0.5 rounded bg-amber-950/90 text-amber-300 border border-amber-700/70 text-[10px] font-bold whitespace-nowrap",children:["REPLAN #",P]}),S.jsxs("span",{className:`flex items-center space-x-1.5 px-2 py-0.5 rounded border text-[10px] truncate max-w-[280px] ${I==="detecting"||I==="replanning"?"bg-rose-950/90 border-rose-600 text-rose-200 font-bold animate-pulse":I==="arrived"?"bg-emerald-950/90 border-emerald-600 text-emerald-300 font-bold":I==="running"?"bg-cyan-950/80 border-cyan-700 text-cyan-200":"bg-mars-950/80 border-mars-700/60 text-slate-400"}`,children:[S.jsx(Cv,{className:"w-3 h-3 flex-shrink-0"}),S.jsx("span",{className:"truncate",children:b||"Ready"})]})]})]}),S.jsxs("div",{className:`grid gap-3 flex-1 ${te==="split"?"grid-cols-1 md:grid-cols-2":"grid-cols-1"}`,children:[(te==="split"||te==="2d")&&S.jsxs("div",{className:"bg-mars-900 rounded-xl border border-mars-700/60 overflow-hidden flex flex-col min-h-[480px]",children:[S.jsxs("div",{className:"bg-mars-800/80 px-4 py-2 border-b border-mars-700/50 flex items-center justify-between text-xs font-mono",children:[S.jsxs("div",{className:"flex items-center space-x-2 text-slate-300",children:[S.jsx(Vp,{className:"w-4 h-4 text-cyan-400"}),S.jsx("span",{className:"font-semibold text-white",children:"2D TACTICAL ORBITAL MAP"}),S.jsx("span",{className:"text-[10px] text-cyan-400 bg-cyan-950/70 px-1.5 py-0.5 rounded border border-cyan-800/60 uppercase",children:ue})]}),S.jsxs("span",{className:"text-[10px] text-slate-400",children:["Mode: ",S.jsx("strong",{className:k==="start"?"text-emerald-400":"text-cyan-400",children:k.toUpperCase()})]})]}),S.jsxs("div",{className:"relative flex-1 bg-black select-none flex items-center justify-center overflow-hidden p-2",children:[me?S.jsxs("div",{ref:ie,onClick:be,onContextMenu:Fe,onMouseMove:Ie,onMouseLeave:()=>ee(null),className:"relative w-full h-full max-w-[550px] max-h-[550px] aspect-square mx-auto cursor-crosshair border border-mars-800",children:[S.jsx("img",{src:me,alt:"Martian terrain layer",className:"w-full h-full object-contain pointer-events-none select-none",onLoad:()=>Re(!1),onError:()=>Re(!0)},me),he&&S.jsxs("div",{className:"absolute inset-0 bg-mars-950/80 flex flex-col items-center justify-center p-4 text-center space-y-1.5 text-xs font-mono text-amber-300",children:[S.jsx("span",{children:"⚠️ Rendering layer preview..."}),S.jsx("span",{className:"text-[10px] text-slate-400",children:"Communicating with backend raster server"})]}),S.jsxs("svg",{className:"absolute inset-0 w-full h-full pointer-events-none",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:[g&&g.map((ae,Se)=>{const Ee=Ne(ae);return S.jsx("circle",{cx:Ee.x,cy:Ee.y,r:"0.5",fill:"#34d399",opacity:"0.25"},Se)}),h.length>1&&S.jsx("polyline",{points:h.map(ae=>`${Ne(ae).x},${Ne(ae).y}`).join(" "),fill:"none",stroke:"#10b981",strokeWidth:"1.2",strokeLinecap:"round",strokeLinejoin:"round",className:"filter drop-shadow-[0_0_4px_#10b981]"}),m.length>1&&(()=>{const ae=[],Se=[];for(let Me=0;Me<m.length;Me++){const Ke=Ne(m[Me]),He=Ne(m[Math.max(0,Me-1)]),D=Ne(m[Math.min(m.length-1,Me+1)]),A=D.x-He.x,q=D.y-He.y,de=Math.hypot(A,q)||1,_e=-q/de,ge=A/de;ae.push(`${(Ke.x+_e*1.65).toFixed(2)},${(Ke.y+ge*1.65).toFixed(2)}`),Se.push(`${(Ke.x-_e*1.65).toFixed(2)},${(Ke.y-ge*1.65).toFixed(2)}`)}return S.jsxs("g",{opacity:"0.75",children:[S.jsx("polyline",{points:ae.join(" "),fill:"none",stroke:"#38bdf8",strokeWidth:"0.45",strokeDasharray:"0.9 0.7"}),S.jsx("polyline",{points:Se.join(" "),fill:"none",stroke:"#38bdf8",strokeWidth:"0.45",strokeDasharray:"0.9 0.7"})]})})(),_.map(ae=>{const Se=Ne([ae.r,ae.c]),Ee=ae.radius/512*100,Me=ae.detected;return S.jsxs("g",{transform:`translate(${Se.x},${Se.y})`,children:[Me&&S.jsx("circle",{r:Ee+1.8,fill:"none",stroke:"#ef4444",strokeWidth:"0.5",strokeDasharray:"1.2 0.8",className:"animate-ping"}),S.jsx("circle",{r:Ee,fill:Me?"rgba(239, 68, 68, 0.35)":"rgba(245, 158, 11, 0.28)",stroke:Me?"#ef4444":"#f59e0b",strokeWidth:"0.5"}),S.jsx("polygon",{points:`0,${-Ee*.65} ${Ee*.55},${-Ee*.15} ${Ee*.35},${Ee*.55} ${-Ee*.45},${Ee*.45} ${-Ee*.6},${-Ee*.2}`,fill:Me?"#dc2626":"#d97706",stroke:"#fff",strokeWidth:"0.25"}),S.jsx("text",{y:-Ee-1,fontSize:"2.1",fill:Me?"#fca5a5":"#fcd34d",textAnchor:"middle",fontWeight:"bold",children:Me?"DETECTED":"OBSTACLE"})]},ae.id)}),y&&(()=>{const ae=Ne(y);return S.jsxs("g",{transform:`translate(${ae.x},${ae.y})`,children:[S.jsx("circle",{r:"2.0",fill:"#10b981",stroke:"#fff",strokeWidth:"0.5",opacity:"0.85"}),S.jsx("circle",{r:"3.8",fill:"none",stroke:"#10b981",strokeWidth:"0.4",strokeDasharray:"1.5 1.5",opacity:"0.7"}),S.jsx("text",{y:"-3.2",fontSize:"2.4",fill:"#10b981",textAnchor:"middle",fontWeight:"bold",children:"START"})]})})(),M&&(()=>{const ae=Ne(M);return S.jsxs("g",{transform:`translate(${ae.x},${ae.y})`,children:[S.jsx("circle",{r:"2.4",fill:"#00d2ff",stroke:"#fff",strokeWidth:"0.6"}),S.jsx("circle",{r:"4.5",fill:"none",stroke:"#00d2ff",strokeWidth:"0.5",strokeDasharray:"1.5 1.5"}),S.jsx("text",{y:"-3.5",fontSize:"2.8",fill:"#00d2ff",textAnchor:"middle",fontWeight:"bold",children:"GOAL"})]})})(),C&&(()=>{const ae=Ne(C),Se=j*180/Math.PI,Ee=U*180/Math.PI,Me=I==="detecting"||I==="replanning",Ke=Me?"#ef4444":"#38bdf8";return S.jsxs("g",{transform:`translate(${ae.x},${ae.y}) rotate(${Se})`,children:[Me&&S.jsxs(S.Fragment,{children:[S.jsx("circle",{r:"7.5",fill:"none",stroke:"#ef4444",strokeWidth:"0.4",strokeDasharray:"1.5 1",className:"animate-ping"}),S.jsx("circle",{r:"5.0",fill:"rgba(239, 68, 68, 0.14)",stroke:"#f59e0b",strokeWidth:"0.3"})]}),(I==="running"||Me)&&S.jsx("path",{d:"M 1.8,0 L 9.5,-4.2 A 10.2,10.2 0 0,1 9.5,4.2 Z",fill:Ke,fillOpacity:Me?.38:.16,stroke:Ke,strokeWidth:"0.25",strokeOpacity:"0.65"}),S.jsx("line",{x1:"-1.6",y1:"-1.5",x2:"1.4",y2:"-1.5",stroke:"#64748b",strokeWidth:"0.35"}),S.jsx("line",{x1:"-1.6",y1:"1.5",x2:"1.4",y2:"1.5",stroke:"#64748b",strokeWidth:"0.35"}),S.jsx("line",{x1:"0",y1:"-1.5",x2:"0",y2:"1.5",stroke:"#64748b",strokeWidth:"0.3"}),S.jsx("rect",{x:"-2.1",y:"-2.15",width:"1.15",height:"0.65",rx:"0.18",fill:"#0f172a",stroke:"#94a3b8",strokeWidth:"0.16"}),S.jsx("rect",{x:"-0.55",y:"-2.15",width:"1.15",height:"0.65",rx:"0.18",fill:"#0f172a",stroke:"#94a3b8",strokeWidth:"0.16"}),S.jsx("rect",{x:"-2.1",y:"1.5",width:"1.15",height:"0.65",rx:"0.18",fill:"#0f172a",stroke:"#94a3b8",strokeWidth:"0.16"}),S.jsx("rect",{x:"-0.55",y:"1.5",width:"1.15",height:"0.65",rx:"0.18",fill:"#0f172a",stroke:"#94a3b8",strokeWidth:"0.16"}),S.jsx("g",{transform:`translate(1.45, -1.82) rotate(${Ee})`,children:S.jsx("rect",{x:"-0.58",y:"-0.32",width:"1.16",height:"0.64",rx:"0.18",fill:"#0f172a",stroke:"#cbd5e1",strokeWidth:"0.18"})}),S.jsx("g",{transform:`translate(1.45, 1.82) rotate(${Ee})`,children:S.jsx("rect",{x:"-0.58",y:"-0.32",width:"1.16",height:"0.64",rx:"0.18",fill:"#0f172a",stroke:"#cbd5e1",strokeWidth:"0.18"})}),S.jsx("rect",{x:"-1.9",y:"-1.35",width:"3.8",height:"2.7",rx:"0.45",fill:Me?"#f59e0b":"#e2e8f0",stroke:Me?"#ef4444":"#1e293b",strokeWidth:"0.3"}),S.jsx("rect",{x:"-1.7",y:"-0.95",width:"1.35",height:"1.9",rx:"0.2",fill:"#b45309"}),S.jsx("circle",{cx:"1.75",cy:"-0.7",r:"0.24",fill:Me?"#ef4444":"#38bdf8"}),S.jsx("circle",{cx:"1.75",cy:"0.7",r:"0.24",fill:Me?"#ef4444":"#38bdf8"}),S.jsx("circle",{cx:"1.1",cy:"0",r:"0.58",fill:"#0284c7",stroke:"#ffffff",strokeWidth:"0.2"})]})})(),v.map(ae=>{const Se=Ne(ae.coords_pixel);return S.jsxs("g",{transform:`translate(${Se.x},${Se.y})`,onClick:Ee=>{Ee.stopPropagation(),T(ae.coords_pixel)},className:"cursor-pointer pointer-events-auto hover:opacity-80",children:[S.jsx("polygon",{points:"0,-3.2 3.2,2.2 -3.2,2.2",fill:"#f59e0b",stroke:"#fff",strokeWidth:"0.4"}),S.jsx("text",{y:"5.0",fontSize:"2.2",fill:"#f59e0b",textAnchor:"middle",fontWeight:"bold",children:ae.id.split("-").pop()})]},ae.id)})]})]}):S.jsxs("div",{className:"flex flex-col items-center space-y-2 text-slate-600",children:[S.jsx(wv,{className:"w-10 h-10"}),S.jsx("span",{className:"text-xs font-mono",children:"No terrain raster loaded"})]}),S.jsxs("div",{className:"absolute bottom-2 left-2 bg-mars-950/90 backdrop-blur border border-mars-700/50 rounded px-2.5 py-1 text-[10px] font-mono text-slate-300 flex items-center space-x-3 pointer-events-none",children:[S.jsxs("span",{className:"flex items-center space-x-1",children:[S.jsx(Ev,{className:"w-3 h-3 text-mars-400"}),S.jsxs("span",{children:["X:",(ze==null?void 0:ze.x)??"--"," Y:",(ze==null?void 0:ze.y)??"--"]})]}),S.jsx("span",{className:"text-slate-500",children:"|"}),S.jsxs("span",{className:"text-emerald-400",children:["R:[",y[0],",",y[1],"]"]}),S.jsxs("span",{className:"text-cyan-400",children:["G:[",M[0],",",M[1],"]"]})]})]})]}),(te==="split"||te==="3d")&&S.jsx("div",{className:"min-h-[480px] flex flex-col",children:pe})]})]})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kd="170",Kv=0,Xp=1,Zv=2,k0=1,O0=2,Yi=3,Lr=0,Gn=1,ci=2,Pr=0,$s=1,$p=2,qp=3,Yp=4,Qv=5,ns=100,Jv=101,e_=102,t_=103,n_=104,i_=200,r_=201,s_=202,a_=203,od=204,ld=205,o_=206,l_=207,c_=208,u_=209,d_=210,f_=211,h_=212,p_=213,m_=214,cd=0,ud=1,dd=2,Zs=3,fd=4,hd=5,pd=6,md=7,z0=0,g_=1,x_=2,Nr=0,v_=1,__=2,y_=3,S_=4,M_=5,E_=6,w_=7,B0=300,Qs=301,Js=302,gd=303,xd=304,Bl=306,vd=1e3,Ki=1001,_d=1002,Ei=1003,T_=1004,rl=1005,Ni=1006,Cu=1007,rs=1008,er=1009,H0=1010,V0=1011,qa=1012,Zd=1013,ss=1014,Zi=1015,Ka=1016,Qd=1017,Jd=1018,ea=1020,G0=35902,j0=1021,W0=1022,Mi=1023,X0=1024,$0=1025,qs=1026,ta=1027,q0=1028,ef=1029,Y0=1030,tf=1031,nf=1033,bl=33776,Cl=33777,Rl=33778,Pl=33779,yd=35840,Sd=35841,Md=35842,Ed=35843,wd=36196,Td=37492,Ad=37496,bd=37808,Cd=37809,Rd=37810,Pd=37811,Nd=37812,Ld=37813,Dd=37814,Id=37815,Ud=37816,Fd=37817,kd=37818,Od=37819,zd=37820,Bd=37821,Nl=36492,Hd=36494,Vd=36495,K0=36283,Gd=36284,jd=36285,Wd=36286,A_=3200,b_=3201,Z0=0,C_=1,Rr="",oi="srgb",ia="srgb-linear",Hl="linear",Ot="srgb",Ns=7680,Kp=519,R_=512,P_=513,N_=514,Q0=515,L_=516,D_=517,I_=518,U_=519,Zp=35044,Qp="300 es",Qi=2e3,Il=2001;class ra{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const c=o.indexOf(n);c!==-1&&o.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let c=0,u=o.length;c<u;c++)o[c].call(this,e);e.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ru=Math.PI/180,Xd=180/Math.PI;function Za(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Tn[s&255]+Tn[s>>8&255]+Tn[s>>16&255]+Tn[s>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[n&63|128]+Tn[n>>8&255]+"-"+Tn[n>>16&255]+Tn[n>>24&255]+Tn[r&255]+Tn[r>>8&255]+Tn[r>>16&255]+Tn[r>>24&255]).toLowerCase()}function Vn(s,e,n){return Math.max(e,Math.min(n,s))}function F_(s,e){return(s%e+e)%e}function Pu(s,e,n){return(1-n)*s+n*e}function Ba(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Hn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Et{constructor(e=0,n=0){Et.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,r=this.y,o=e.elements;return this.x=o[0]*n+o[3]*r+o[6],this.y=o[1]*n+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(Vn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y;return n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const r=Math.cos(n),o=Math.sin(n),c=this.x-e.x,u=this.y-e.y;return this.x=c*r-u*o+e.x,this.y=c*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vt{constructor(e,n,r,o,c,u,d,h,m){vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,r,o,c,u,d,h,m)}set(e,n,r,o,c,u,d,h,m){const g=this.elements;return g[0]=e,g[1]=o,g[2]=d,g[3]=n,g[4]=c,g[5]=h,g[6]=r,g[7]=u,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(e,n,r){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,o=n.elements,c=this.elements,u=r[0],d=r[3],h=r[6],m=r[1],g=r[4],v=r[7],y=r[2],M=r[5],w=r[8],T=o[0],_=o[3],x=o[6],N=o[1],L=o[4],C=o[7],j=o[2],U=o[5],I=o[8];return c[0]=u*T+d*N+h*j,c[3]=u*_+d*L+h*U,c[6]=u*x+d*C+h*I,c[1]=m*T+g*N+v*j,c[4]=m*_+g*L+v*U,c[7]=m*x+g*C+v*I,c[2]=y*T+M*N+w*j,c[5]=y*_+M*L+w*U,c[8]=y*x+M*C+w*I,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[1],o=e[2],c=e[3],u=e[4],d=e[5],h=e[6],m=e[7],g=e[8];return n*u*g-n*d*m-r*c*g+r*d*h+o*c*m-o*u*h}invert(){const e=this.elements,n=e[0],r=e[1],o=e[2],c=e[3],u=e[4],d=e[5],h=e[6],m=e[7],g=e[8],v=g*u-d*m,y=d*h-g*c,M=m*c-u*h,w=n*v+r*y+o*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=v*T,e[1]=(o*m-g*r)*T,e[2]=(d*r-o*u)*T,e[3]=y*T,e[4]=(g*n-o*h)*T,e[5]=(o*c-d*n)*T,e[6]=M*T,e[7]=(r*h-m*n)*T,e[8]=(u*n-r*c)*T,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,r,o,c,u,d){const h=Math.cos(c),m=Math.sin(c);return this.set(r*h,r*m,-r*(h*u+m*d)+u+e,-o*m,o*h,-o*(-m*u+h*d)+d+n,0,0,1),this}scale(e,n){return this.premultiply(Nu.makeScale(e,n)),this}rotate(e){return this.premultiply(Nu.makeRotation(-e)),this}translate(e,n){return this.premultiply(Nu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,r=e.elements;for(let o=0;o<9;o++)if(n[o]!==r[o])return!1;return!0}fromArray(e,n=0){for(let r=0;r<9;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Nu=new vt;function J0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ya(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function k_(){const s=Ya("canvas");return s.style.display="block",s}const Jp={};function Xa(s){s in Jp||(Jp[s]=!0,console.warn(s))}function O_(s,e,n){return new Promise(function(r,o){function c(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(c,n);break;default:r()}}setTimeout(c,n)})}function z_(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function B_(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Lt={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(s,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===Ot&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Ot&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rr?Hl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,n){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ji(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ys(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const em=[.64,.33,.3,.6,.15,.06],tm=[.2126,.7152,.0722],nm=[.3127,.329],im=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rm=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Lt.define({[ia]:{primaries:em,whitePoint:nm,transfer:Hl,toXYZ:im,fromXYZ:rm,luminanceCoefficients:tm,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:em,whitePoint:nm,transfer:Ot,toXYZ:im,fromXYZ:rm,luminanceCoefficients:tm,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}});let Ls;class H_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ls===void 0&&(Ls=Ya("canvas")),Ls.width=e.width,Ls.height=e.height;const r=Ls.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ls}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ya("canvas");n.width=e.width,n.height=e.height;const r=n.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),c=o.data;for(let u=0;u<c.length;u++)c[u]=Ji(c[u]/255)*255;return r.putImageData(o,0,0),n}else if(e.data){const n=e.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor(Ji(n[r]/255)*255):n[r]=Ji(n[r]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let V_=0;class eg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:V_++}),this.uuid=Za(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?c.push(Lu(o[u].image)):c.push(Lu(o[u]))}else c=Lu(o);r.url=c}return n||(e.images[this.uuid]=r),r}}function Lu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?H_.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let G_=0;class Dn extends ra{constructor(e=Dn.DEFAULT_IMAGE,n=Dn.DEFAULT_MAPPING,r=Ki,o=Ki,c=Ni,u=rs,d=Mi,h=er,m=Dn.DEFAULT_ANISOTROPY,g=Rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=Za(),this.name="",this.source=new eg(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=c,this.minFilter=u,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=h,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==B0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vd:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case _d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vd:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case _d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=B0;Dn.DEFAULT_ANISOTROPY=1;class Zt{constructor(e=0,n=0,r=0,o=1){Zt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,r,o){return this.x=e,this.y=n,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,r=this.y,o=this.z,c=this.w,u=e.elements;return this.x=u[0]*n+u[4]*r+u[8]*o+u[12]*c,this.y=u[1]*n+u[5]*r+u[9]*o+u[13]*c,this.z=u[2]*n+u[6]*r+u[10]*o+u[14]*c,this.w=u[3]*n+u[7]*r+u[11]*o+u[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,r,o,c;const h=e.elements,m=h[0],g=h[4],v=h[8],y=h[1],M=h[5],w=h[9],T=h[2],_=h[6],x=h[10];if(Math.abs(g-y)<.01&&Math.abs(v-T)<.01&&Math.abs(w-_)<.01){if(Math.abs(g+y)<.1&&Math.abs(v+T)<.1&&Math.abs(w+_)<.1&&Math.abs(m+M+x-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const L=(m+1)/2,C=(M+1)/2,j=(x+1)/2,U=(g+y)/4,I=(v+T)/4,O=(w+_)/4;return L>C&&L>j?L<.01?(r=0,o=.707106781,c=.707106781):(r=Math.sqrt(L),o=U/r,c=I/r):C>j?C<.01?(r=.707106781,o=0,c=.707106781):(o=Math.sqrt(C),r=U/o,c=O/o):j<.01?(r=.707106781,o=.707106781,c=0):(c=Math.sqrt(j),r=I/c,o=O/c),this.set(r,o,c,n),this}let N=Math.sqrt((_-w)*(_-w)+(v-T)*(v-T)+(y-g)*(y-g));return Math.abs(N)<.001&&(N=1),this.x=(_-w)/N,this.y=(v-T)/N,this.z=(y-g)/N,this.w=Math.acos((m+M+x-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this.w=e.w+(n.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class j_ extends ra{constructor(e=1,n=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Zt(0,0,e,n),this.scissorTest=!1,this.viewport=new Zt(0,0,e,n);const o={width:e,height:n,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const c=new Dn(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);c.flipY=!1,c.generateMipmaps=r.generateMipmaps,c.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,r=1){if(this.width!==e||this.height!==n||this.depth!==r){this.width=e,this.height=n,this.depth=r;for(let o=0,c=this.textures.length;o<c;o++)this.textures[o].image.width=e,this.textures[o].image.height=n,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new eg(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class as extends j_{constructor(e=1,n=1,r={}){super(e,n,r),this.isWebGLRenderTarget=!0}}class tg extends Dn{constructor(e=null,n=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:r,depth:o},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class W_ extends Dn{constructor(e=null,n=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:r,depth:o},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qa{constructor(e=0,n=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=r,this._w=o}static slerpFlat(e,n,r,o,c,u,d){let h=r[o+0],m=r[o+1],g=r[o+2],v=r[o+3];const y=c[u+0],M=c[u+1],w=c[u+2],T=c[u+3];if(d===0){e[n+0]=h,e[n+1]=m,e[n+2]=g,e[n+3]=v;return}if(d===1){e[n+0]=y,e[n+1]=M,e[n+2]=w,e[n+3]=T;return}if(v!==T||h!==y||m!==M||g!==w){let _=1-d;const x=h*y+m*M+g*w+v*T,N=x>=0?1:-1,L=1-x*x;if(L>Number.EPSILON){const j=Math.sqrt(L),U=Math.atan2(j,x*N);_=Math.sin(_*U)/j,d=Math.sin(d*U)/j}const C=d*N;if(h=h*_+y*C,m=m*_+M*C,g=g*_+w*C,v=v*_+T*C,_===1-d){const j=1/Math.sqrt(h*h+m*m+g*g+v*v);h*=j,m*=j,g*=j,v*=j}}e[n]=h,e[n+1]=m,e[n+2]=g,e[n+3]=v}static multiplyQuaternionsFlat(e,n,r,o,c,u){const d=r[o],h=r[o+1],m=r[o+2],g=r[o+3],v=c[u],y=c[u+1],M=c[u+2],w=c[u+3];return e[n]=d*w+g*v+h*M-m*y,e[n+1]=h*w+g*y+m*v-d*M,e[n+2]=m*w+g*M+d*y-h*v,e[n+3]=g*w-d*v-h*y-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,r,o){return this._x=e,this._y=n,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const r=e._x,o=e._y,c=e._z,u=e._order,d=Math.cos,h=Math.sin,m=d(r/2),g=d(o/2),v=d(c/2),y=h(r/2),M=h(o/2),w=h(c/2);switch(u){case"XYZ":this._x=y*g*v+m*M*w,this._y=m*M*v-y*g*w,this._z=m*g*w+y*M*v,this._w=m*g*v-y*M*w;break;case"YXZ":this._x=y*g*v+m*M*w,this._y=m*M*v-y*g*w,this._z=m*g*w-y*M*v,this._w=m*g*v+y*M*w;break;case"ZXY":this._x=y*g*v-m*M*w,this._y=m*M*v+y*g*w,this._z=m*g*w+y*M*v,this._w=m*g*v-y*M*w;break;case"ZYX":this._x=y*g*v-m*M*w,this._y=m*M*v+y*g*w,this._z=m*g*w-y*M*v,this._w=m*g*v+y*M*w;break;case"YZX":this._x=y*g*v+m*M*w,this._y=m*M*v+y*g*w,this._z=m*g*w-y*M*v,this._w=m*g*v-y*M*w;break;case"XZY":this._x=y*g*v-m*M*w,this._y=m*M*v-y*g*w,this._z=m*g*w+y*M*v,this._w=m*g*v+y*M*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const r=n/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,r=n[0],o=n[4],c=n[8],u=n[1],d=n[5],h=n[9],m=n[2],g=n[6],v=n[10],y=r+d+v;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(g-h)*M,this._y=(c-m)*M,this._z=(u-o)*M}else if(r>d&&r>v){const M=2*Math.sqrt(1+r-d-v);this._w=(g-h)/M,this._x=.25*M,this._y=(o+u)/M,this._z=(c+m)/M}else if(d>v){const M=2*Math.sqrt(1+d-r-v);this._w=(c-m)/M,this._x=(o+u)/M,this._y=.25*M,this._z=(h+g)/M}else{const M=2*Math.sqrt(1+v-r-d);this._w=(u-o)/M,this._x=(c+m)/M,this._y=(h+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let r=e.dot(n)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vn(this.dot(e),-1,1)))}rotateTowards(e,n){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,n/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const r=e._x,o=e._y,c=e._z,u=e._w,d=n._x,h=n._y,m=n._z,g=n._w;return this._x=r*g+u*d+o*m-c*h,this._y=o*g+u*h+c*d-r*m,this._z=c*g+u*m+r*h-o*d,this._w=u*g-r*d-o*h-c*m,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const r=this._x,o=this._y,c=this._z,u=this._w;let d=u*e._w+r*e._x+o*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=r,this._y=o,this._z=c,this;const h=1-d*d;if(h<=Number.EPSILON){const M=1-n;return this._w=M*u+n*this._w,this._x=M*r+n*this._x,this._y=M*o+n*this._y,this._z=M*c+n*this._z,this.normalize(),this}const m=Math.sqrt(h),g=Math.atan2(m,d),v=Math.sin((1-n)*g)/m,y=Math.sin(n*g)/m;return this._w=u*v+this._w*y,this._x=r*v+this._x*y,this._y=o*v+this._y*y,this._z=c*v+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,n,r){return this.copy(e).slerp(n,r)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),c*Math.sin(n),c*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,n=0,r=0){J.prototype.isVector3=!0,this.x=e,this.y=n,this.z=r}set(e,n,r){return r===void 0&&(r=this.z),this.x=e,this.y=n,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(sm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(sm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*n+c[3]*r+c[6]*o,this.y=c[1]*n+c[4]*r+c[7]*o,this.z=c[2]*n+c[5]*r+c[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,r=this.y,o=this.z,c=e.elements,u=1/(c[3]*n+c[7]*r+c[11]*o+c[15]);return this.x=(c[0]*n+c[4]*r+c[8]*o+c[12])*u,this.y=(c[1]*n+c[5]*r+c[9]*o+c[13])*u,this.z=(c[2]*n+c[6]*r+c[10]*o+c[14])*u,this}applyQuaternion(e){const n=this.x,r=this.y,o=this.z,c=e.x,u=e.y,d=e.z,h=e.w,m=2*(u*o-d*r),g=2*(d*n-c*o),v=2*(c*r-u*n);return this.x=n+h*m+u*v-d*g,this.y=r+h*g+d*m-c*v,this.z=o+h*v+c*g-u*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*n+c[4]*r+c[8]*o,this.y=c[1]*n+c[5]*r+c[9]*o,this.z=c[2]*n+c[6]*r+c[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const r=e.x,o=e.y,c=e.z,u=n.x,d=n.y,h=n.z;return this.x=o*h-c*d,this.y=c*u-r*h,this.z=r*d-o*u,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const r=e.dot(this)/n;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Du.copy(this).projectOnVector(e),this.sub(Du)}reflect(e){return this.sub(Du.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(Vn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return n*n+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,r){const o=Math.sin(n)*e;return this.x=o*Math.sin(r),this.y=Math.cos(n)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,r){return this.x=e*Math.sin(n),this.y=r,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=o,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(e),this.y=n,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Du=new J,sm=new Qa;class Ja{constructor(e=new J(1/0,1/0,1/0),n=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n+=3)this.expandByPoint(vi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,r=e.count;n<r;n++)this.expandByPoint(vi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const r=vi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(n===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=c.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,vi):vi.fromBufferAttribute(c,u),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),sl.copy(r.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}const o=e.children;for(let c=0,u=o.length;c<u;c++)this.expandByObject(o[c],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,r;return e.normal.x>0?(n=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),n<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ha),al.subVectors(this.max,Ha),Ds.subVectors(e.a,Ha),Is.subVectors(e.b,Ha),Us.subVectors(e.c,Ha),Mr.subVectors(Is,Ds),Er.subVectors(Us,Is),qr.subVectors(Ds,Us);let n=[0,-Mr.z,Mr.y,0,-Er.z,Er.y,0,-qr.z,qr.y,Mr.z,0,-Mr.x,Er.z,0,-Er.x,qr.z,0,-qr.x,-Mr.y,Mr.x,0,-Er.y,Er.x,0,-qr.y,qr.x,0];return!Iu(n,Ds,Is,Us,al)||(n=[1,0,0,0,1,0,0,0,1],!Iu(n,Ds,Is,Us,al))?!1:(ol.crossVectors(Mr,Er),n=[ol.x,ol.y,ol.z],Iu(n,Ds,Is,Us,al))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ji=[new J,new J,new J,new J,new J,new J,new J,new J],vi=new J,sl=new Ja,Ds=new J,Is=new J,Us=new J,Mr=new J,Er=new J,qr=new J,Ha=new J,al=new J,ol=new J,Yr=new J;function Iu(s,e,n,r,o){for(let c=0,u=s.length-3;c<=u;c+=3){Yr.fromArray(s,c);const d=o.x*Math.abs(Yr.x)+o.y*Math.abs(Yr.y)+o.z*Math.abs(Yr.z),h=e.dot(Yr),m=n.dot(Yr),g=r.dot(Yr);if(Math.max(-Math.max(h,m,g),Math.min(h,m,g))>d)return!1}return!0}const X_=new Ja,Va=new J,Uu=new J;class Vl{constructor(e=new J,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const r=this.center;n!==void 0?r.copy(n):X_.setFromPoints(e).getCenter(r);let o=0;for(let c=0,u=e.length;c<u;c++)o=Math.max(o,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const r=this.center.distanceToSquared(e);return n.copy(e),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Va.subVectors(e,this.center);const n=Va.lengthSq();if(n>this.radius*this.radius){const r=Math.sqrt(n),o=(r-this.radius)*.5;this.center.addScaledVector(Va,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Va.copy(e.center).add(Uu)),this.expandByPoint(Va.copy(e.center).sub(Uu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Wi=new J,Fu=new J,ll=new J,wr=new J,ku=new J,cl=new J,Ou=new J;class ng{constructor(e=new J,n=new J(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Wi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,n),Wi.distanceToSquared(e))}distanceSqToSegment(e,n,r,o){Fu.copy(e).add(n).multiplyScalar(.5),ll.copy(n).sub(e).normalize(),wr.copy(this.origin).sub(Fu);const c=e.distanceTo(n)*.5,u=-this.direction.dot(ll),d=wr.dot(this.direction),h=-wr.dot(ll),m=wr.lengthSq(),g=Math.abs(1-u*u);let v,y,M,w;if(g>0)if(v=u*h-d,y=u*d-h,w=c*g,v>=0)if(y>=-w)if(y<=w){const T=1/g;v*=T,y*=T,M=v*(v+u*y+2*d)+y*(u*v+y+2*h)+m}else y=c,v=Math.max(0,-(u*y+d)),M=-v*v+y*(y+2*h)+m;else y=-c,v=Math.max(0,-(u*y+d)),M=-v*v+y*(y+2*h)+m;else y<=-w?(v=Math.max(0,-(-u*c+d)),y=v>0?-c:Math.min(Math.max(-c,-h),c),M=-v*v+y*(y+2*h)+m):y<=w?(v=0,y=Math.min(Math.max(-c,-h),c),M=y*(y+2*h)+m):(v=Math.max(0,-(u*c+d)),y=v>0?c:Math.min(Math.max(-c,-h),c),M=-v*v+y*(y+2*h)+m);else y=u>0?-c:c,v=Math.max(0,-(u*y+d)),M=-v*v+y*(y+2*h)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(Fu).addScaledVector(ll,y),M}intersectSphere(e,n){Wi.subVectors(e.center,this.origin);const r=Wi.dot(this.direction),o=Wi.dot(Wi)-r*r,c=e.radius*e.radius;if(o>c)return null;const u=Math.sqrt(c-o),d=r-u,h=r+u;return h<0?null:d<0?this.at(h,n):this.at(d,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/n;return r>=0?r:null}intersectPlane(e,n){const r=this.distanceToPlane(e);return r===null?null:this.at(r,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let r,o,c,u,d,h;const m=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,y=this.origin;return m>=0?(r=(e.min.x-y.x)*m,o=(e.max.x-y.x)*m):(r=(e.max.x-y.x)*m,o=(e.min.x-y.x)*m),g>=0?(c=(e.min.y-y.y)*g,u=(e.max.y-y.y)*g):(c=(e.max.y-y.y)*g,u=(e.min.y-y.y)*g),r>u||c>o||((c>r||isNaN(r))&&(r=c),(u<o||isNaN(o))&&(o=u),v>=0?(d=(e.min.z-y.z)*v,h=(e.max.z-y.z)*v):(d=(e.max.z-y.z)*v,h=(e.min.z-y.z)*v),r>h||d>o)||((d>r||r!==r)&&(r=d),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,n)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,n,r,o,c){ku.subVectors(n,e),cl.subVectors(r,e),Ou.crossVectors(ku,cl);let u=this.direction.dot(Ou),d;if(u>0){if(o)return null;d=1}else if(u<0)d=-1,u=-u;else return null;wr.subVectors(this.origin,e);const h=d*this.direction.dot(cl.crossVectors(wr,cl));if(h<0)return null;const m=d*this.direction.dot(ku.cross(wr));if(m<0||h+m>u)return null;const g=-d*wr.dot(Ou);return g<0?null:this.at(g/u,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yt{constructor(e,n,r,o,c,u,d,h,m,g,v,y,M,w,T,_){Yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,r,o,c,u,d,h,m,g,v,y,M,w,T,_)}set(e,n,r,o,c,u,d,h,m,g,v,y,M,w,T,_){const x=this.elements;return x[0]=e,x[4]=n,x[8]=r,x[12]=o,x[1]=c,x[5]=u,x[9]=d,x[13]=h,x[2]=m,x[6]=g,x[10]=v,x[14]=y,x[3]=M,x[7]=w,x[11]=T,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yt().fromArray(this.elements)}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(e){const n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,r){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,r=e.elements,o=1/Fs.setFromMatrixColumn(e,0).length(),c=1/Fs.setFromMatrixColumn(e,1).length(),u=1/Fs.setFromMatrixColumn(e,2).length();return n[0]=r[0]*o,n[1]=r[1]*o,n[2]=r[2]*o,n[3]=0,n[4]=r[4]*c,n[5]=r[5]*c,n[6]=r[6]*c,n[7]=0,n[8]=r[8]*u,n[9]=r[9]*u,n[10]=r[10]*u,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,r=e.x,o=e.y,c=e.z,u=Math.cos(r),d=Math.sin(r),h=Math.cos(o),m=Math.sin(o),g=Math.cos(c),v=Math.sin(c);if(e.order==="XYZ"){const y=u*g,M=u*v,w=d*g,T=d*v;n[0]=h*g,n[4]=-h*v,n[8]=m,n[1]=M+w*m,n[5]=y-T*m,n[9]=-d*h,n[2]=T-y*m,n[6]=w+M*m,n[10]=u*h}else if(e.order==="YXZ"){const y=h*g,M=h*v,w=m*g,T=m*v;n[0]=y+T*d,n[4]=w*d-M,n[8]=u*m,n[1]=u*v,n[5]=u*g,n[9]=-d,n[2]=M*d-w,n[6]=T+y*d,n[10]=u*h}else if(e.order==="ZXY"){const y=h*g,M=h*v,w=m*g,T=m*v;n[0]=y-T*d,n[4]=-u*v,n[8]=w+M*d,n[1]=M+w*d,n[5]=u*g,n[9]=T-y*d,n[2]=-u*m,n[6]=d,n[10]=u*h}else if(e.order==="ZYX"){const y=u*g,M=u*v,w=d*g,T=d*v;n[0]=h*g,n[4]=w*m-M,n[8]=y*m+T,n[1]=h*v,n[5]=T*m+y,n[9]=M*m-w,n[2]=-m,n[6]=d*h,n[10]=u*h}else if(e.order==="YZX"){const y=u*h,M=u*m,w=d*h,T=d*m;n[0]=h*g,n[4]=T-y*v,n[8]=w*v+M,n[1]=v,n[5]=u*g,n[9]=-d*g,n[2]=-m*g,n[6]=M*v+w,n[10]=y-T*v}else if(e.order==="XZY"){const y=u*h,M=u*m,w=d*h,T=d*m;n[0]=h*g,n[4]=-v,n[8]=m*g,n[1]=y*v+T,n[5]=u*g,n[9]=M*v-w,n[2]=w*v-M,n[6]=d*g,n[10]=T*v+y}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose($_,e,q_)}lookAt(e,n,r){const o=this.elements;return qn.subVectors(e,n),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Tr.crossVectors(r,qn),Tr.lengthSq()===0&&(Math.abs(r.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Tr.crossVectors(r,qn)),Tr.normalize(),ul.crossVectors(qn,Tr),o[0]=Tr.x,o[4]=ul.x,o[8]=qn.x,o[1]=Tr.y,o[5]=ul.y,o[9]=qn.y,o[2]=Tr.z,o[6]=ul.z,o[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,o=n.elements,c=this.elements,u=r[0],d=r[4],h=r[8],m=r[12],g=r[1],v=r[5],y=r[9],M=r[13],w=r[2],T=r[6],_=r[10],x=r[14],N=r[3],L=r[7],C=r[11],j=r[15],U=o[0],I=o[4],O=o[8],P=o[12],b=o[1],H=o[5],Y=o[9],K=o[13],pe=o[2],xe=o[6],le=o[10],ue=o[14],B=o[3],te=o[7],ce=o[11],k=o[15];return c[0]=u*U+d*b+h*pe+m*B,c[4]=u*I+d*H+h*xe+m*te,c[8]=u*O+d*Y+h*le+m*ce,c[12]=u*P+d*K+h*ue+m*k,c[1]=g*U+v*b+y*pe+M*B,c[5]=g*I+v*H+y*xe+M*te,c[9]=g*O+v*Y+y*le+M*ce,c[13]=g*P+v*K+y*ue+M*k,c[2]=w*U+T*b+_*pe+x*B,c[6]=w*I+T*H+_*xe+x*te,c[10]=w*O+T*Y+_*le+x*ce,c[14]=w*P+T*K+_*ue+x*k,c[3]=N*U+L*b+C*pe+j*B,c[7]=N*I+L*H+C*xe+j*te,c[11]=N*O+L*Y+C*le+j*ce,c[15]=N*P+L*K+C*ue+j*k,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[4],o=e[8],c=e[12],u=e[1],d=e[5],h=e[9],m=e[13],g=e[2],v=e[6],y=e[10],M=e[14],w=e[3],T=e[7],_=e[11],x=e[15];return w*(+c*h*v-o*m*v-c*d*y+r*m*y+o*d*M-r*h*M)+T*(+n*h*M-n*m*y+c*u*y-o*u*M+o*m*g-c*h*g)+_*(+n*m*v-n*d*M-c*u*v+r*u*M+c*d*g-r*m*g)+x*(-o*d*g-n*h*v+n*d*y+o*u*v-r*u*y+r*h*g)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=n,o[14]=r),this}invert(){const e=this.elements,n=e[0],r=e[1],o=e[2],c=e[3],u=e[4],d=e[5],h=e[6],m=e[7],g=e[8],v=e[9],y=e[10],M=e[11],w=e[12],T=e[13],_=e[14],x=e[15],N=v*_*m-T*y*m+T*h*M-d*_*M-v*h*x+d*y*x,L=w*y*m-g*_*m-w*h*M+u*_*M+g*h*x-u*y*x,C=g*T*m-w*v*m+w*d*M-u*T*M-g*d*x+u*v*x,j=w*v*h-g*T*h-w*d*y+u*T*y+g*d*_-u*v*_,U=n*N+r*L+o*C+c*j;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/U;return e[0]=N*I,e[1]=(T*y*c-v*_*c-T*o*M+r*_*M+v*o*x-r*y*x)*I,e[2]=(d*_*c-T*h*c+T*o*m-r*_*m-d*o*x+r*h*x)*I,e[3]=(v*h*c-d*y*c-v*o*m+r*y*m+d*o*M-r*h*M)*I,e[4]=L*I,e[5]=(g*_*c-w*y*c+w*o*M-n*_*M-g*o*x+n*y*x)*I,e[6]=(w*h*c-u*_*c-w*o*m+n*_*m+u*o*x-n*h*x)*I,e[7]=(u*y*c-g*h*c+g*o*m-n*y*m-u*o*M+n*h*M)*I,e[8]=C*I,e[9]=(w*v*c-g*T*c-w*r*M+n*T*M+g*r*x-n*v*x)*I,e[10]=(u*T*c-w*d*c+w*r*m-n*T*m-u*r*x+n*d*x)*I,e[11]=(g*d*c-u*v*c-g*r*m+n*v*m+u*r*M-n*d*M)*I,e[12]=j*I,e[13]=(g*T*o-w*v*o+w*r*y-n*T*y-g*r*_+n*v*_)*I,e[14]=(w*d*o-u*T*o-w*r*h+n*T*h+u*r*_-n*d*_)*I,e[15]=(u*v*o-g*d*o+g*r*h-n*v*h-u*r*y+n*d*y)*I,this}scale(e){const n=this.elements,r=e.x,o=e.y,c=e.z;return n[0]*=r,n[4]*=o,n[8]*=c,n[1]*=r,n[5]*=o,n[9]*=c,n[2]*=r,n[6]*=o,n[10]*=c,n[3]*=r,n[7]*=o,n[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,o))}makeTranslation(e,n,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const r=Math.cos(n),o=Math.sin(n),c=1-r,u=e.x,d=e.y,h=e.z,m=c*u,g=c*d;return this.set(m*u+r,m*d-o*h,m*h+o*d,0,m*d+o*h,g*d+r,g*h-o*u,0,m*h-o*d,g*h+o*u,c*h*h+r,0,0,0,0,1),this}makeScale(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,n,r,o,c,u){return this.set(1,r,c,0,e,1,u,0,n,o,1,0,0,0,0,1),this}compose(e,n,r){const o=this.elements,c=n._x,u=n._y,d=n._z,h=n._w,m=c+c,g=u+u,v=d+d,y=c*m,M=c*g,w=c*v,T=u*g,_=u*v,x=d*v,N=h*m,L=h*g,C=h*v,j=r.x,U=r.y,I=r.z;return o[0]=(1-(T+x))*j,o[1]=(M+C)*j,o[2]=(w-L)*j,o[3]=0,o[4]=(M-C)*U,o[5]=(1-(y+x))*U,o[6]=(_+N)*U,o[7]=0,o[8]=(w+L)*I,o[9]=(_-N)*I,o[10]=(1-(y+T))*I,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,n,r){const o=this.elements;let c=Fs.set(o[0],o[1],o[2]).length();const u=Fs.set(o[4],o[5],o[6]).length(),d=Fs.set(o[8],o[9],o[10]).length();this.determinant()<0&&(c=-c),e.x=o[12],e.y=o[13],e.z=o[14],_i.copy(this);const m=1/c,g=1/u,v=1/d;return _i.elements[0]*=m,_i.elements[1]*=m,_i.elements[2]*=m,_i.elements[4]*=g,_i.elements[5]*=g,_i.elements[6]*=g,_i.elements[8]*=v,_i.elements[9]*=v,_i.elements[10]*=v,n.setFromRotationMatrix(_i),r.x=c,r.y=u,r.z=d,this}makePerspective(e,n,r,o,c,u,d=Qi){const h=this.elements,m=2*c/(n-e),g=2*c/(r-o),v=(n+e)/(n-e),y=(r+o)/(r-o);let M,w;if(d===Qi)M=-(u+c)/(u-c),w=-2*u*c/(u-c);else if(d===Il)M=-u/(u-c),w=-u*c/(u-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=m,h[4]=0,h[8]=v,h[12]=0,h[1]=0,h[5]=g,h[9]=y,h[13]=0,h[2]=0,h[6]=0,h[10]=M,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,n,r,o,c,u,d=Qi){const h=this.elements,m=1/(n-e),g=1/(r-o),v=1/(u-c),y=(n+e)*m,M=(r+o)*g;let w,T;if(d===Qi)w=(u+c)*v,T=-2*v;else if(d===Il)w=c*v,T=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=2*m,h[4]=0,h[8]=0,h[12]=-y,h[1]=0,h[5]=2*g,h[9]=0,h[13]=-M,h[2]=0,h[6]=0,h[10]=T,h[14]=-w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const n=this.elements,r=e.elements;for(let o=0;o<16;o++)if(n[o]!==r[o])return!1;return!0}fromArray(e,n=0){for(let r=0;r<16;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}}const Fs=new J,_i=new Yt,$_=new J(0,0,0),q_=new J(1,1,1),Tr=new J,ul=new J,qn=new J,am=new Yt,om=new Qa;class Di{constructor(e=0,n=0,r=0,o=Di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,r,o=this._order){return this._x=e,this._y=n,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,r=!0){const o=e.elements,c=o[0],u=o[4],d=o[8],h=o[1],m=o[5],g=o[9],v=o[2],y=o[6],M=o[10];switch(n){case"XYZ":this._y=Math.asin(Vn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-u,c)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Vn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(h,m)):(this._y=Math.atan2(-v,c),this._z=0);break;case"ZXY":this._x=Math.asin(Vn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-v,M),this._z=Math.atan2(-u,m)):(this._y=0,this._z=Math.atan2(h,c));break;case"ZYX":this._y=Math.asin(-Vn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(h,c)):(this._x=0,this._z=Math.atan2(-u,m));break;case"YZX":this._z=Math.asin(Vn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-v,c)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Vn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-g,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,r){return am.makeRotationFromQuaternion(e),this.setFromRotationMatrix(am,n,r)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return om.setFromEuler(this),this.setFromQuaternion(om,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Di.DEFAULT_ORDER="XYZ";class ig{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Y_=0;const lm=new J,ks=new Qa,Xi=new Yt,dl=new J,Ga=new J,K_=new J,Z_=new Qa,cm=new J(1,0,0),um=new J(0,1,0),dm=new J(0,0,1),fm={type:"added"},Q_={type:"removed"},Os={type:"childadded",child:null},zu={type:"childremoved",child:null};class xn extends ra{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y_++}),this.uuid=Za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const e=new J,n=new Di,r=new Qa,o=new J(1,1,1);function c(){r.setFromEuler(n,!1)}function u(){n.setFromQuaternion(r,void 0,!1)}n._onChange(c),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Yt},normalMatrix:{value:new vt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ig,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ks.setFromAxisAngle(e,n),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,n){return ks.setFromAxisAngle(e,n),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(cm,e)}rotateY(e){return this.rotateOnAxis(um,e)}rotateZ(e){return this.rotateOnAxis(dm,e)}translateOnAxis(e,n){return lm.copy(e).applyQuaternion(this.quaternion),this.position.add(lm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(cm,e)}translateY(e){return this.translateOnAxis(um,e)}translateZ(e){return this.translateOnAxis(dm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,n,r){e.isVector3?dl.copy(e):dl.set(e,n,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Ga,dl,this.up):Xi.lookAt(dl,Ga,this.up),this.quaternion.setFromRotationMatrix(Xi),o&&(Xi.extractRotation(o.matrixWorld),ks.setFromRotationMatrix(Xi),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fm),Os.child=e,this.dispatchEvent(Os),Os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Q_),zu.child=e,this.dispatchEvent(zu),zu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fm),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,n);if(u!==void 0)return u}}getObjectsByProperty(e,n,r=[]){this[e]===n&&r.push(this);const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].getObjectsByProperty(e,n,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,e,K_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,Z_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateMatrixWorld(e)}updateWorldMatrix(e,n){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",r={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function c(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let m=0,g=h.length;m<g;m++){const v=h[m];c(e.shapes,v)}else c(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,m=this.material.length;h<m;h++)d.push(c(e.materials,this.material[h]));o.material=d}else o.material=c(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];o.animations.push(c(e.animations,h))}}if(n){const d=u(e.geometries),h=u(e.materials),m=u(e.textures),g=u(e.images),v=u(e.shapes),y=u(e.skeletons),M=u(e.animations),w=u(e.nodes);d.length>0&&(r.geometries=d),h.length>0&&(r.materials=h),m.length>0&&(r.textures=m),g.length>0&&(r.images=g),v.length>0&&(r.shapes=v),y.length>0&&(r.skeletons=y),M.length>0&&(r.animations=M),w.length>0&&(r.nodes=w)}return r.object=o,r;function u(d){const h=[];for(const m in d){const g=d[m];delete g.metadata,h.push(g)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}xn.DEFAULT_UP=new J(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yi=new J,$i=new J,Bu=new J,qi=new J,zs=new J,Bs=new J,hm=new J,Hu=new J,Vu=new J,Gu=new J,ju=new Zt,Wu=new Zt,Xu=new Zt;class Si{constructor(e=new J,n=new J,r=new J){this.a=e,this.b=n,this.c=r}static getNormal(e,n,r,o){o.subVectors(r,n),yi.subVectors(e,n),o.cross(yi);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(e,n,r,o,c){yi.subVectors(o,n),$i.subVectors(r,n),Bu.subVectors(e,n);const u=yi.dot(yi),d=yi.dot($i),h=yi.dot(Bu),m=$i.dot($i),g=$i.dot(Bu),v=u*m-d*d;if(v===0)return c.set(0,0,0),null;const y=1/v,M=(m*h-d*g)*y,w=(u*g-d*h)*y;return c.set(1-M-w,w,M)}static containsPoint(e,n,r,o){return this.getBarycoord(e,n,r,o,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,n,r,o,c,u,d,h){return this.getBarycoord(e,n,r,o,qi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(c,qi.x),h.addScaledVector(u,qi.y),h.addScaledVector(d,qi.z),h)}static getInterpolatedAttribute(e,n,r,o,c,u){return ju.setScalar(0),Wu.setScalar(0),Xu.setScalar(0),ju.fromBufferAttribute(e,n),Wu.fromBufferAttribute(e,r),Xu.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(ju,c.x),u.addScaledVector(Wu,c.y),u.addScaledVector(Xu,c.z),u}static isFrontFacing(e,n,r,o){return yi.subVectors(r,n),$i.subVectors(e,n),yi.cross($i).dot(o)<0}set(e,n,r){return this.a.copy(e),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(e,n,r,o){return this.a.copy(e[n]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,n,r,o){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),yi.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Si.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,r,o,c){return Si.getInterpolation(e,this.a,this.b,this.c,n,r,o,c)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const r=this.a,o=this.b,c=this.c;let u,d;zs.subVectors(o,r),Bs.subVectors(c,r),Hu.subVectors(e,r);const h=zs.dot(Hu),m=Bs.dot(Hu);if(h<=0&&m<=0)return n.copy(r);Vu.subVectors(e,o);const g=zs.dot(Vu),v=Bs.dot(Vu);if(g>=0&&v<=g)return n.copy(o);const y=h*v-g*m;if(y<=0&&h>=0&&g<=0)return u=h/(h-g),n.copy(r).addScaledVector(zs,u);Gu.subVectors(e,c);const M=zs.dot(Gu),w=Bs.dot(Gu);if(w>=0&&M<=w)return n.copy(c);const T=M*m-h*w;if(T<=0&&m>=0&&w<=0)return d=m/(m-w),n.copy(r).addScaledVector(Bs,d);const _=g*w-M*v;if(_<=0&&v-g>=0&&M-w>=0)return hm.subVectors(c,o),d=(v-g)/(v-g+(M-w)),n.copy(o).addScaledVector(hm,d);const x=1/(_+T+y);return u=T*x,d=y*x,n.copy(r).addScaledVector(zs,u).addScaledVector(Bs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const rg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ar={h:0,s:0,l:0},fl={h:0,s:0,l:0};function $u(s,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(e-s)*6*n:n<1/2?e:n<2/3?s+(e-s)*6*(2/3-n):s}class bt{constructor(e,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,r)}set(e,n,r){if(n===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,n,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.toWorkingColorSpace(this,n),this}setRGB(e,n,r,o=Lt.workingColorSpace){return this.r=e,this.g=n,this.b=r,Lt.toWorkingColorSpace(this,o),this}setHSL(e,n,r,o=Lt.workingColorSpace){if(e=F_(e,1),n=Vn(n,0,1),r=Vn(r,0,1),n===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+n):r+n-r*n,u=2*r-c;this.r=$u(u,c,e+1/3),this.g=$u(u,c,e),this.b=$u(u,c,e-1/3)}return Lt.toWorkingColorSpace(this,o),this}setStyle(e,n=oi){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=o[1],u=c.length;if(u===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(u===6)return this.setHex(parseInt(c,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=oi){const r=rg[e.toLowerCase()];return r!==void 0?this.setHex(r,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return Lt.fromWorkingColorSpace(An.copy(this),e),Math.round(Vn(An.r*255,0,255))*65536+Math.round(Vn(An.g*255,0,255))*256+Math.round(Vn(An.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Lt.workingColorSpace){Lt.fromWorkingColorSpace(An.copy(this),n);const r=An.r,o=An.g,c=An.b,u=Math.max(r,o,c),d=Math.min(r,o,c);let h,m;const g=(d+u)/2;if(d===u)h=0,m=0;else{const v=u-d;switch(m=g<=.5?v/(u+d):v/(2-u-d),u){case r:h=(o-c)/v+(o<c?6:0);break;case o:h=(c-r)/v+2;break;case c:h=(r-o)/v+4;break}h/=6}return e.h=h,e.s=m,e.l=g,e}getRGB(e,n=Lt.workingColorSpace){return Lt.fromWorkingColorSpace(An.copy(this),n),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=oi){Lt.fromWorkingColorSpace(An.copy(this),e);const n=An.r,r=An.g,o=An.b;return e!==oi?`color(${e} ${n.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,n,r){return this.getHSL(Ar),this.setHSL(Ar.h+e,Ar.s+n,Ar.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,r){return this.r=e.r+(n.r-e.r)*r,this.g=e.g+(n.g-e.g)*r,this.b=e.b+(n.b-e.b)*r,this}lerpHSL(e,n){this.getHSL(Ar),e.getHSL(fl);const r=Pu(Ar.h,fl.h,n),o=Pu(Ar.s,fl.s,n),c=Pu(Ar.l,fl.l,n);return this.setHSL(r,o,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,r=this.g,o=this.b,c=e.elements;return this.r=c[0]*n+c[3]*r+c[6]*o,this.g=c[1]*n+c[4]*r+c[7]*o,this.b=c[2]*n+c[5]*r+c[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new bt;bt.NAMES=rg;let J_=0;class sa extends ra{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J_++}),this.uuid=Za(),this.name="",this.blending=$s,this.side=Lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=od,this.blendDst=ld,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const r=e[n];if(r===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(r.blending=this.blending),this.side!==Lr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==od&&(r.blendSrc=this.blendSrc),this.blendDst!==ld&&(r.blendDst=this.blendDst),this.blendEquation!==ns&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kp&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(c){const u=[];for(const d in c){const h=c[d];delete h.metadata,u.push(h)}return u}if(n){const c=o(e.textures),u=o(e.images);c.length>0&&(r.textures=c),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let r=null;if(n!==null){const o=n.length;r=new Array(o);for(let c=0;c!==o;++c)r[c]=n[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Cr extends sa{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=z0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const nn=new J,hl=new Et;class Li{constructor(e,n,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=r,this.usage=Zp,this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,r){e*=this.itemSize,r*=n.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[e+o]=n.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)hl.fromBufferAttribute(this,n),hl.applyMatrix3(e),this.setXY(n,hl.x,hl.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)nn.fromBufferAttribute(this,n),nn.applyMatrix3(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let n=0,r=this.count;n<r;n++)nn.fromBufferAttribute(this,n),nn.applyMatrix4(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let n=0,r=this.count;n<r;n++)nn.fromBufferAttribute(this,n),nn.applyNormalMatrix(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let n=0,r=this.count;n<r;n++)nn.fromBufferAttribute(this,n),nn.transformDirection(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let r=this.array[e*this.itemSize+n];return this.normalized&&(r=Ba(r,this.array)),r}setComponent(e,n,r){return this.normalized&&(r=Hn(r,this.array)),this.array[e*this.itemSize+n]=r,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Ba(n,this.array)),n}setX(e,n){return this.normalized&&(n=Hn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Ba(n,this.array)),n}setY(e,n){return this.normalized&&(n=Hn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Ba(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Hn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Ba(n,this.array)),n}setW(e,n){return this.normalized&&(n=Hn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,r){return e*=this.itemSize,this.normalized&&(n=Hn(n,this.array),r=Hn(r,this.array)),this.array[e+0]=n,this.array[e+1]=r,this}setXYZ(e,n,r,o){return e*=this.itemSize,this.normalized&&(n=Hn(n,this.array),r=Hn(r,this.array),o=Hn(o,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,n,r,o,c){return e*=this.itemSize,this.normalized&&(n=Hn(n,this.array),r=Hn(r,this.array),o=Hn(o,this.array),c=Hn(c,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zp&&(e.usage=this.usage),e}}class sg extends Li{constructor(e,n,r){super(new Uint16Array(e),n,r)}}class ag extends Li{constructor(e,n,r){super(new Uint32Array(e),n,r)}}class Ht extends Li{constructor(e,n,r){super(new Float32Array(e),n,r)}}let ey=0;const si=new Yt,qu=new xn,Hs=new J,Yn=new Ja,ja=new Ja,fn=new J;class bn extends ra{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=Za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(J0(e)?ag:sg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,r=0){this.groups.push({start:e,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new vt().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,n,r){return si.makeTranslation(e,n,r),this.applyMatrix4(si),this}scale(e,n,r){return si.makeScale(e,n,r),this.applyMatrix4(si),this}lookAt(e){return qu.lookAt(e),qu.updateMatrix(),this.applyMatrix4(qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const r=[];for(let o=0,c=e.length;o<c;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Ht(r,3))}else{for(let r=0,o=n.count;r<o;r++){const c=e[r];n.setXYZ(r,c.x,c.y,c.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ja);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let r=0,o=n.length;r<o;r++){const c=n[r];Yn.setFromBufferAttribute(c),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const r=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),n)for(let c=0,u=n.length;c<u;c++){const d=n[c];ja.setFromBufferAttribute(d),this.morphTargetsRelative?(fn.addVectors(Yn.min,ja.min),Yn.expandByPoint(fn),fn.addVectors(Yn.max,ja.max),Yn.expandByPoint(fn)):(Yn.expandByPoint(ja.min),Yn.expandByPoint(ja.max))}Yn.getCenter(r);let o=0;for(let c=0,u=e.count;c<u;c++)fn.fromBufferAttribute(e,c),o=Math.max(o,r.distanceToSquared(fn));if(n)for(let c=0,u=n.length;c<u;c++){const d=n[c],h=this.morphTargetsRelative;for(let m=0,g=d.count;m<g;m++)fn.fromBufferAttribute(d,m),h&&(Hs.fromBufferAttribute(e,m),fn.add(Hs)),o=Math.max(o,r.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=n.position,o=n.normal,c=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Li(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],h=[];for(let O=0;O<r.count;O++)d[O]=new J,h[O]=new J;const m=new J,g=new J,v=new J,y=new Et,M=new Et,w=new Et,T=new J,_=new J;function x(O,P,b){m.fromBufferAttribute(r,O),g.fromBufferAttribute(r,P),v.fromBufferAttribute(r,b),y.fromBufferAttribute(c,O),M.fromBufferAttribute(c,P),w.fromBufferAttribute(c,b),g.sub(m),v.sub(m),M.sub(y),w.sub(y);const H=1/(M.x*w.y-w.x*M.y);isFinite(H)&&(T.copy(g).multiplyScalar(w.y).addScaledVector(v,-M.y).multiplyScalar(H),_.copy(v).multiplyScalar(M.x).addScaledVector(g,-w.x).multiplyScalar(H),d[O].add(T),d[P].add(T),d[b].add(T),h[O].add(_),h[P].add(_),h[b].add(_))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let O=0,P=N.length;O<P;++O){const b=N[O],H=b.start,Y=b.count;for(let K=H,pe=H+Y;K<pe;K+=3)x(e.getX(K+0),e.getX(K+1),e.getX(K+2))}const L=new J,C=new J,j=new J,U=new J;function I(O){j.fromBufferAttribute(o,O),U.copy(j);const P=d[O];L.copy(P),L.sub(j.multiplyScalar(j.dot(P))).normalize(),C.crossVectors(U,P);const H=C.dot(h[O])<0?-1:1;u.setXYZW(O,L.x,L.y,L.z,H)}for(let O=0,P=N.length;O<P;++O){const b=N[O],H=b.start,Y=b.count;for(let K=H,pe=H+Y;K<pe;K+=3)I(e.getX(K+0)),I(e.getX(K+1)),I(e.getX(K+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Li(new Float32Array(n.count*3),3),this.setAttribute("normal",r);else for(let y=0,M=r.count;y<M;y++)r.setXYZ(y,0,0,0);const o=new J,c=new J,u=new J,d=new J,h=new J,m=new J,g=new J,v=new J;if(e)for(let y=0,M=e.count;y<M;y+=3){const w=e.getX(y+0),T=e.getX(y+1),_=e.getX(y+2);o.fromBufferAttribute(n,w),c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,_),g.subVectors(u,c),v.subVectors(o,c),g.cross(v),d.fromBufferAttribute(r,w),h.fromBufferAttribute(r,T),m.fromBufferAttribute(r,_),d.add(g),h.add(g),m.add(g),r.setXYZ(w,d.x,d.y,d.z),r.setXYZ(T,h.x,h.y,h.z),r.setXYZ(_,m.x,m.y,m.z)}else for(let y=0,M=n.count;y<M;y+=3)o.fromBufferAttribute(n,y+0),c.fromBufferAttribute(n,y+1),u.fromBufferAttribute(n,y+2),g.subVectors(u,c),v.subVectors(o,c),g.cross(v),r.setXYZ(y+0,g.x,g.y,g.z),r.setXYZ(y+1,g.x,g.y,g.z),r.setXYZ(y+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,r=e.count;n<r;n++)fn.fromBufferAttribute(e,n),fn.normalize(),e.setXYZ(n,fn.x,fn.y,fn.z)}toNonIndexed(){function e(d,h){const m=d.array,g=d.itemSize,v=d.normalized,y=new m.constructor(h.length*g);let M=0,w=0;for(let T=0,_=h.length;T<_;T++){d.isInterleavedBufferAttribute?M=h[T]*d.data.stride+d.offset:M=h[T]*g;for(let x=0;x<g;x++)y[w++]=m[M++]}return new Li(y,g,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new bn,r=this.index.array,o=this.attributes;for(const d in o){const h=o[d],m=e(h,r);n.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const h=[],m=c[d];for(let g=0,v=m.length;g<v;g++){const y=m[g],M=e(y,r);h.push(M)}n.morphAttributes[d]=h}n.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,h=u.length;d<h;d++){const m=u[d];n.addGroup(m.start,m.count,m.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const m in h)h[m]!==void 0&&(e[m]=h[m]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const h in r){const m=r[h];e.data.attributes[h]=m.toJSON(e.data)}const o={};let c=!1;for(const h in this.morphAttributes){const m=this.morphAttributes[h],g=[];for(let v=0,y=m.length;v<y;v++){const M=m[v];g.push(M.toJSON(e.data))}g.length>0&&(o[h]=g,c=!0)}c&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(n));const o=e.attributes;for(const m in o){const g=o[m];this.setAttribute(m,g.clone(n))}const c=e.morphAttributes;for(const m in c){const g=[],v=c[m];for(let y=0,M=v.length;y<M;y++)g.push(v[y].clone(n));this.morphAttributes[m]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let m=0,g=u.length;m<g;m++){const v=u[m];this.addGroup(v.start,v.count,v.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pm=new Yt,Kr=new ng,pl=new Vl,mm=new J,ml=new J,gl=new J,xl=new J,Yu=new J,vl=new J,gm=new J,_l=new J;class kt extends xn{constructor(e=new bn,n=new Cr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const o=n[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const d=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,n){const r=this.geometry,o=r.attributes.position,c=r.morphAttributes.position,u=r.morphTargetsRelative;n.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(c&&d){vl.set(0,0,0);for(let h=0,m=c.length;h<m;h++){const g=d[h],v=c[h];g!==0&&(Yu.fromBufferAttribute(v,e),u?vl.addScaledVector(Yu,g):vl.addScaledVector(Yu.sub(n),g))}n.add(vl)}return n}raycast(e,n){const r=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),pl.copy(r.boundingSphere),pl.applyMatrix4(c),Kr.copy(e.ray).recast(e.near),!(pl.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(pl,mm)===null||Kr.origin.distanceToSquared(mm)>(e.far-e.near)**2))&&(pm.copy(c).invert(),Kr.copy(e.ray).applyMatrix4(pm),!(r.boundingBox!==null&&Kr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,n,Kr)))}_computeIntersections(e,n,r){let o;const c=this.geometry,u=this.material,d=c.index,h=c.attributes.position,m=c.attributes.uv,g=c.attributes.uv1,v=c.attributes.normal,y=c.groups,M=c.drawRange;if(d!==null)if(Array.isArray(u))for(let w=0,T=y.length;w<T;w++){const _=y[w],x=u[_.materialIndex],N=Math.max(_.start,M.start),L=Math.min(d.count,Math.min(_.start+_.count,M.start+M.count));for(let C=N,j=L;C<j;C+=3){const U=d.getX(C),I=d.getX(C+1),O=d.getX(C+2);o=yl(this,x,e,r,m,g,v,U,I,O),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=_.materialIndex,n.push(o))}}else{const w=Math.max(0,M.start),T=Math.min(d.count,M.start+M.count);for(let _=w,x=T;_<x;_+=3){const N=d.getX(_),L=d.getX(_+1),C=d.getX(_+2);o=yl(this,u,e,r,m,g,v,N,L,C),o&&(o.faceIndex=Math.floor(_/3),n.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let w=0,T=y.length;w<T;w++){const _=y[w],x=u[_.materialIndex],N=Math.max(_.start,M.start),L=Math.min(h.count,Math.min(_.start+_.count,M.start+M.count));for(let C=N,j=L;C<j;C+=3){const U=C,I=C+1,O=C+2;o=yl(this,x,e,r,m,g,v,U,I,O),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=_.materialIndex,n.push(o))}}else{const w=Math.max(0,M.start),T=Math.min(h.count,M.start+M.count);for(let _=w,x=T;_<x;_+=3){const N=_,L=_+1,C=_+2;o=yl(this,u,e,r,m,g,v,N,L,C),o&&(o.faceIndex=Math.floor(_/3),n.push(o))}}}}function ty(s,e,n,r,o,c,u,d){let h;if(e.side===Gn?h=r.intersectTriangle(u,c,o,!0,d):h=r.intersectTriangle(o,c,u,e.side===Lr,d),h===null)return null;_l.copy(d),_l.applyMatrix4(s.matrixWorld);const m=n.ray.origin.distanceTo(_l);return m<n.near||m>n.far?null:{distance:m,point:_l.clone(),object:s}}function yl(s,e,n,r,o,c,u,d,h,m){s.getVertexPosition(d,ml),s.getVertexPosition(h,gl),s.getVertexPosition(m,xl);const g=ty(s,e,n,r,ml,gl,xl,gm);if(g){const v=new J;Si.getBarycoord(gm,ml,gl,xl,v),o&&(g.uv=Si.getInterpolatedAttribute(o,d,h,m,v,new Et)),c&&(g.uv1=Si.getInterpolatedAttribute(c,d,h,m,v,new Et)),u&&(g.normal=Si.getInterpolatedAttribute(u,d,h,m,v,new J),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const y={a:d,b:h,c:m,normal:new J,materialIndex:0};Si.getNormal(ml,gl,xl,y.normal),g.face=y,g.barycoord=v}return g}class Pi extends bn{constructor(e=1,n=1,r=1,o=1,c=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:o,heightSegments:c,depthSegments:u};const d=this;o=Math.floor(o),c=Math.floor(c),u=Math.floor(u);const h=[],m=[],g=[],v=[];let y=0,M=0;w("z","y","x",-1,-1,r,n,e,u,c,0),w("z","y","x",1,-1,r,n,-e,u,c,1),w("x","z","y",1,1,e,r,n,o,u,2),w("x","z","y",1,-1,e,r,-n,o,u,3),w("x","y","z",1,-1,e,n,r,o,c,4),w("x","y","z",-1,-1,e,n,-r,o,c,5),this.setIndex(h),this.setAttribute("position",new Ht(m,3)),this.setAttribute("normal",new Ht(g,3)),this.setAttribute("uv",new Ht(v,2));function w(T,_,x,N,L,C,j,U,I,O,P){const b=C/I,H=j/O,Y=C/2,K=j/2,pe=U/2,xe=I+1,le=O+1;let ue=0,B=0;const te=new J;for(let ce=0;ce<le;ce++){const k=ce*H-K;for(let se=0;se<xe;se++){const ze=se*b-Y;te[T]=ze*N,te[_]=k*L,te[x]=pe,m.push(te.x,te.y,te.z),te[T]=0,te[_]=0,te[x]=U>0?1:-1,g.push(te.x,te.y,te.z),v.push(se/I),v.push(1-ce/O),ue+=1}}for(let ce=0;ce<O;ce++)for(let k=0;k<I;k++){const se=y+k+xe*ce,ze=y+k+xe*(ce+1),ee=y+(k+1)+xe*(ce+1),he=y+(k+1)+xe*ce;h.push(se,ze,he),h.push(ze,ee,he),B+=6}d.addGroup(M,B,P),M+=B,y+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function na(s){const e={};for(const n in s){e[n]={};for(const r in s[n]){const o=s[n][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][r]=null):e[n][r]=o.clone():Array.isArray(o)?e[n][r]=o.slice():e[n][r]=o}}return e}function Ln(s){const e={};for(let n=0;n<s.length;n++){const r=na(s[n]);for(const o in r)e[o]=r[o]}return e}function ny(s){const e=[];for(let n=0;n<s.length;n++)e.push(s[n].clone());return e}function og(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}const iy={clone:na,merge:Ln};var ry=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dr extends sa{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ry,this.fragmentShader=sy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=na(e.uniforms),this.uniformsGroups=ny(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?n.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?n.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?n.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?n.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?n.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?n.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?n.uniforms[o]={type:"m4",value:u.toArray()}:n.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}}class lg extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Qi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const br=new J,xm=new Et,vm=new Et;class li extends lg{constructor(e=50,n=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Xd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ru*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xd*2*Math.atan(Math.tan(Ru*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,r){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,n){return this.getViewBounds(e,xm,vm),n.subVectors(vm,xm)}setViewOffset(e,n,r,o,c,u){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Ru*.5*this.fov)/this.zoom,r=2*n,o=this.aspect*r,c=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,m=u.fullHeight;c+=u.offsetX*o/h,n-=u.offsetY*r/m,o*=u.width/h,r*=u.height/m}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,n,n-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Vs=-90,Gs=1;class ay extends xn{constructor(e,n,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new li(Vs,Gs,e,n);o.layers=this.layers,this.add(o);const c=new li(Vs,Gs,e,n);c.layers=this.layers,this.add(c);const u=new li(Vs,Gs,e,n);u.layers=this.layers,this.add(u);const d=new li(Vs,Gs,e,n);d.layers=this.layers,this.add(d);const h=new li(Vs,Gs,e,n);h.layers=this.layers,this.add(h);const m=new li(Vs,Gs,e,n);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[r,o,c,u,d,h]=n;for(const m of n)this.remove(m);if(e===Qi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Il)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of n)this.add(m),m.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,u,d,h,m,g]=this.children,v=e.getRenderTarget(),y=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(n,c),e.setRenderTarget(r,1,o),e.render(n,u),e.setRenderTarget(r,2,o),e.render(n,d),e.setRenderTarget(r,3,o),e.render(n,h),e.setRenderTarget(r,4,o),e.render(n,m),r.texture.generateMipmaps=T,e.setRenderTarget(r,5,o),e.render(n,g),e.setRenderTarget(v,y,M),e.xr.enabled=w,r.texture.needsPMREMUpdate=!0}}class cg extends Dn{constructor(e,n,r,o,c,u,d,h,m,g){e=e!==void 0?e:[],n=n!==void 0?n:Qs,super(e,n,r,o,c,u,d,h,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class oy extends as{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new cg(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Ni}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Pi(5,5,5),c=new Dr({name:"CubemapFromEquirect",uniforms:na(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Gn,blending:Pr});c.uniforms.tEquirect.value=n;const u=new kt(o,c),d=n.minFilter;return n.minFilter===rs&&(n.minFilter=Ni),new ay(1,10,this).update(e,u),n.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,n,r,o){const c=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(n,r,o);e.setRenderTarget(c)}}const Ku=new J,ly=new J,cy=new vt;class es{constructor(e=new J(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,r,o){return this.normal.set(e,n,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,r){const o=Ku.subVectors(r,n).cross(ly.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const r=e.delta(Ku),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/o;return c<0||c>1?null:n.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const n=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return n<0&&r>0||r<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const r=n||cy.getNormalMatrix(e),o=this.coplanarPoint(Ku).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zr=new Vl,Sl=new J;class rf{constructor(e=new es,n=new es,r=new es,o=new es,c=new es,u=new es){this.planes=[e,n,r,o,c,u]}set(e,n,r,o,c,u){const d=this.planes;return d[0].copy(e),d[1].copy(n),d[2].copy(r),d[3].copy(o),d[4].copy(c),d[5].copy(u),this}copy(e){const n=this.planes;for(let r=0;r<6;r++)n[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,n=Qi){const r=this.planes,o=e.elements,c=o[0],u=o[1],d=o[2],h=o[3],m=o[4],g=o[5],v=o[6],y=o[7],M=o[8],w=o[9],T=o[10],_=o[11],x=o[12],N=o[13],L=o[14],C=o[15];if(r[0].setComponents(h-c,y-m,_-M,C-x).normalize(),r[1].setComponents(h+c,y+m,_+M,C+x).normalize(),r[2].setComponents(h+u,y+g,_+w,C+N).normalize(),r[3].setComponents(h-u,y-g,_-w,C-N).normalize(),r[4].setComponents(h-d,y-v,_-T,C-L).normalize(),n===Qi)r[5].setComponents(h+d,y+v,_+T,C+L).normalize();else if(n===Il)r[5].setComponents(d,v,T,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){return Zr.center.set(0,0,0),Zr.radius=.7071067811865476,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){const n=this.planes,r=e.center,o=-e.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const n=this.planes;for(let r=0;r<6;r++){const o=n[r];if(Sl.x=o.normal.x>0?e.max.x:e.min.x,Sl.y=o.normal.y>0?e.max.y:e.min.y,Sl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ug(){let s=null,e=!1,n=null,r=null;function o(c,u){n(c,u),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&n!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){n=c},setContext:function(c){s=c}}}function uy(s){const e=new WeakMap;function n(d,h){const m=d.array,g=d.usage,v=m.byteLength,y=s.createBuffer();s.bindBuffer(h,y),s.bufferData(h,m,g),d.onUploadCallback();let M;if(m instanceof Float32Array)M=s.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?M=s.HALF_FLOAT:M=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=s.SHORT;else if(m instanceof Uint32Array)M=s.UNSIGNED_INT;else if(m instanceof Int32Array)M=s.INT;else if(m instanceof Int8Array)M=s.BYTE;else if(m instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:v}}function r(d,h,m){const g=h.array,v=h.updateRanges;if(s.bindBuffer(m,d),v.length===0)s.bufferSubData(m,0,g);else{v.sort((M,w)=>M.start-w.start);let y=0;for(let M=1;M<v.length;M++){const w=v[y],T=v[M];T.start<=w.start+w.count+1?w.count=Math.max(w.count,T.start+T.count-w.start):(++y,v[y]=T)}v.length=y+1;for(let M=0,w=v.length;M<w;M++){const T=v[M];s.bufferSubData(m,T.start*g.BYTES_PER_ELEMENT,g,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function u(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,n(d,h));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,h),m.version=d.version}}return{get:o,remove:c,update:u}}class eo extends bn{constructor(e=1,n=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:o};const c=e/2,u=n/2,d=Math.floor(r),h=Math.floor(o),m=d+1,g=h+1,v=e/d,y=n/h,M=[],w=[],T=[],_=[];for(let x=0;x<g;x++){const N=x*y-u;for(let L=0;L<m;L++){const C=L*v-c;w.push(C,-N,0),T.push(0,0,1),_.push(L/d),_.push(1-x/h)}}for(let x=0;x<h;x++)for(let N=0;N<d;N++){const L=N+m*x,C=N+m*(x+1),j=N+1+m*(x+1),U=N+1+m*x;M.push(L,C,U),M.push(C,j,U)}this.setIndex(M),this.setAttribute("position",new Ht(w,3)),this.setAttribute("normal",new Ht(T,3)),this.setAttribute("uv",new Ht(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eo(e.width,e.height,e.widthSegments,e.heightSegments)}}var dy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fy=`#ifdef USE_ALPHAHASH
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
#endif`,hy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,py=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,my=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_y=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,yy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,My=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ey=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wy=`#ifdef USE_IRIDESCENCE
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
#endif`,Ty=`#ifdef USE_BUMPMAP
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
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,by=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ry=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Py=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ny=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ly=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Iy=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Uy=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Fy=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ky=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Oy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,By=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,jy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wy=`#ifdef USE_ENVMAP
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
#endif`,Xy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$y=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ky=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Jy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,i1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,r1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,c1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,u1=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,f1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y1=`#if defined( USE_POINTS_UV )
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
#endif`,S1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`#ifdef USE_MORPHTARGETS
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
#endif`,b1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,R1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D1=`#ifdef USE_NORMALMAP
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
#endif`,I1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,B1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,$1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Y1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,K1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z1=`#ifdef USE_SKINNING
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
#endif`,Q1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,eS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rS=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sS=`#ifdef USE_TRANSMISSION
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
#endif`,aS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const uS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dS=`uniform sampler2D t2D;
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
}`,fS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hS=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gS=`#include <common>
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
}`,xS=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vS=`#define DISTANCE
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
}`,_S=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,yS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,SS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MS=`uniform float scale;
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
}`,ES=`uniform vec3 diffuse;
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
}`,wS=`#include <common>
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
}`,TS=`uniform vec3 diffuse;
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
}`,AS=`#define LAMBERT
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
}`,bS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,CS=`#define MATCAP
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
}`,RS=`#define MATCAP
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
}`,PS=`#define NORMAL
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
}`,NS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,LS=`#define PHONG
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
}`,DS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,IS=`#define STANDARD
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
}`,US=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,FS=`#define TOON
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
}`,kS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,OS=`uniform float size;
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
}`,zS=`uniform vec3 diffuse;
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
}`,BS=`#include <common>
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
}`,HS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,VS=`uniform float rotation;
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
}`,GS=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:dy,alphahash_pars_fragment:fy,alphamap_fragment:hy,alphamap_pars_fragment:py,alphatest_fragment:my,alphatest_pars_fragment:gy,aomap_fragment:xy,aomap_pars_fragment:vy,batching_pars_vertex:_y,batching_vertex:yy,begin_vertex:Sy,beginnormal_vertex:My,bsdfs:Ey,iridescence_fragment:wy,bumpmap_pars_fragment:Ty,clipping_planes_fragment:Ay,clipping_planes_pars_fragment:by,clipping_planes_pars_vertex:Cy,clipping_planes_vertex:Ry,color_fragment:Py,color_pars_fragment:Ny,color_pars_vertex:Ly,color_vertex:Dy,common:Iy,cube_uv_reflection_fragment:Uy,defaultnormal_vertex:Fy,displacementmap_pars_vertex:ky,displacementmap_vertex:Oy,emissivemap_fragment:zy,emissivemap_pars_fragment:By,colorspace_fragment:Hy,colorspace_pars_fragment:Vy,envmap_fragment:Gy,envmap_common_pars_fragment:jy,envmap_pars_fragment:Wy,envmap_pars_vertex:Xy,envmap_physical_pars_fragment:i1,envmap_vertex:$y,fog_vertex:qy,fog_pars_vertex:Yy,fog_fragment:Ky,fog_pars_fragment:Zy,gradientmap_pars_fragment:Qy,lightmap_pars_fragment:Jy,lights_lambert_fragment:e1,lights_lambert_pars_fragment:t1,lights_pars_begin:n1,lights_toon_fragment:r1,lights_toon_pars_fragment:s1,lights_phong_fragment:a1,lights_phong_pars_fragment:o1,lights_physical_fragment:l1,lights_physical_pars_fragment:c1,lights_fragment_begin:u1,lights_fragment_maps:d1,lights_fragment_end:f1,logdepthbuf_fragment:h1,logdepthbuf_pars_fragment:p1,logdepthbuf_pars_vertex:m1,logdepthbuf_vertex:g1,map_fragment:x1,map_pars_fragment:v1,map_particle_fragment:_1,map_particle_pars_fragment:y1,metalnessmap_fragment:S1,metalnessmap_pars_fragment:M1,morphinstance_vertex:E1,morphcolor_vertex:w1,morphnormal_vertex:T1,morphtarget_pars_vertex:A1,morphtarget_vertex:b1,normal_fragment_begin:C1,normal_fragment_maps:R1,normal_pars_fragment:P1,normal_pars_vertex:N1,normal_vertex:L1,normalmap_pars_fragment:D1,clearcoat_normal_fragment_begin:I1,clearcoat_normal_fragment_maps:U1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:k1,opaque_fragment:O1,packing:z1,premultiplied_alpha_fragment:B1,project_vertex:H1,dithering_fragment:V1,dithering_pars_fragment:G1,roughnessmap_fragment:j1,roughnessmap_pars_fragment:W1,shadowmap_pars_fragment:X1,shadowmap_pars_vertex:$1,shadowmap_vertex:q1,shadowmask_pars_fragment:Y1,skinbase_vertex:K1,skinning_pars_vertex:Z1,skinning_vertex:Q1,skinnormal_vertex:J1,specularmap_fragment:eS,specularmap_pars_fragment:tS,tonemapping_fragment:nS,tonemapping_pars_fragment:iS,transmission_fragment:rS,transmission_pars_fragment:sS,uv_pars_fragment:aS,uv_pars_vertex:oS,uv_vertex:lS,worldpos_vertex:cS,background_vert:uS,background_frag:dS,backgroundCube_vert:fS,backgroundCube_frag:hS,cube_vert:pS,cube_frag:mS,depth_vert:gS,depth_frag:xS,distanceRGBA_vert:vS,distanceRGBA_frag:_S,equirect_vert:yS,equirect_frag:SS,linedashed_vert:MS,linedashed_frag:ES,meshbasic_vert:wS,meshbasic_frag:TS,meshlambert_vert:AS,meshlambert_frag:bS,meshmatcap_vert:CS,meshmatcap_frag:RS,meshnormal_vert:PS,meshnormal_frag:NS,meshphong_vert:LS,meshphong_frag:DS,meshphysical_vert:IS,meshphysical_frag:US,meshtoon_vert:FS,meshtoon_frag:kS,points_vert:OS,points_frag:zS,shadow_vert:BS,shadow_frag:HS,sprite_vert:VS,sprite_frag:GS},We={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Ri={basic:{uniforms:Ln([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Ln([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new bt(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Ln([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Ln([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Ln([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new bt(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Ln([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Ln([We.points,We.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Ln([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Ln([We.common,We.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Ln([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Ln([We.sprite,We.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:Ln([We.common,We.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:Ln([We.lights,We.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Ri.physical={uniforms:Ln([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};const Ml={r:0,b:0,g:0},Qr=new Di,jS=new Yt;function WS(s,e,n,r,o,c,u){const d=new bt(0);let h=c===!0?0:1,m,g,v=null,y=0,M=null;function w(N){let L=N.isScene===!0?N.background:null;return L&&L.isTexture&&(L=(N.backgroundBlurriness>0?n:e).get(L)),L}function T(N){let L=!1;const C=w(N);C===null?x(d,h):C&&C.isColor&&(x(C,1),L=!0);const j=s.xr.getEnvironmentBlendMode();j==="additive"?r.buffers.color.setClear(0,0,0,1,u):j==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||L)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(N,L){const C=w(L);C&&(C.isCubeTexture||C.mapping===Bl)?(g===void 0&&(g=new kt(new Pi(1,1,1),new Dr({name:"BackgroundCubeMaterial",uniforms:na(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(j,U,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(g)),Qr.copy(L.backgroundRotation),Qr.x*=-1,Qr.y*=-1,Qr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Qr.y*=-1,Qr.z*=-1),g.material.uniforms.envMap.value=C,g.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(jS.makeRotationFromEuler(Qr)),g.material.toneMapped=Lt.getTransfer(C.colorSpace)!==Ot,(v!==C||y!==C.version||M!==s.toneMapping)&&(g.material.needsUpdate=!0,v=C,y=C.version,M=s.toneMapping),g.layers.enableAll(),N.unshift(g,g.geometry,g.material,0,0,null)):C&&C.isTexture&&(m===void 0&&(m=new kt(new eo(2,2),new Dr({name:"BackgroundMaterial",uniforms:na(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Lr,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(m)),m.material.uniforms.t2D.value=C,m.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,m.material.toneMapped=Lt.getTransfer(C.colorSpace)!==Ot,C.matrixAutoUpdate===!0&&C.updateMatrix(),m.material.uniforms.uvTransform.value.copy(C.matrix),(v!==C||y!==C.version||M!==s.toneMapping)&&(m.material.needsUpdate=!0,v=C,y=C.version,M=s.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null))}function x(N,L){N.getRGB(Ml,og(s)),r.buffers.color.setClear(Ml.r,Ml.g,Ml.b,L,u)}return{getClearColor:function(){return d},setClearColor:function(N,L=1){d.set(N),h=L,x(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(N){h=N,x(d,h)},render:T,addToRenderList:_}}function XS(s,e){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=y(null);let c=o,u=!1;function d(b,H,Y,K,pe){let xe=!1;const le=v(K,Y,H);c!==le&&(c=le,m(c.object)),xe=M(b,K,Y,pe),xe&&w(b,K,Y,pe),pe!==null&&e.update(pe,s.ELEMENT_ARRAY_BUFFER),(xe||u)&&(u=!1,C(b,H,Y,K),pe!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(pe).buffer))}function h(){return s.createVertexArray()}function m(b){return s.bindVertexArray(b)}function g(b){return s.deleteVertexArray(b)}function v(b,H,Y){const K=Y.wireframe===!0;let pe=r[b.id];pe===void 0&&(pe={},r[b.id]=pe);let xe=pe[H.id];xe===void 0&&(xe={},pe[H.id]=xe);let le=xe[K];return le===void 0&&(le=y(h()),xe[K]=le),le}function y(b){const H=[],Y=[],K=[];for(let pe=0;pe<n;pe++)H[pe]=0,Y[pe]=0,K[pe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Y,attributeDivisors:K,object:b,attributes:{},index:null}}function M(b,H,Y,K){const pe=c.attributes,xe=H.attributes;let le=0;const ue=Y.getAttributes();for(const B in ue)if(ue[B].location>=0){const ce=pe[B];let k=xe[B];if(k===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(k=b.instanceColor)),ce===void 0||ce.attribute!==k||k&&ce.data!==k.data)return!0;le++}return c.attributesNum!==le||c.index!==K}function w(b,H,Y,K){const pe={},xe=H.attributes;let le=0;const ue=Y.getAttributes();for(const B in ue)if(ue[B].location>=0){let ce=xe[B];ce===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor));const k={};k.attribute=ce,ce&&ce.data&&(k.data=ce.data),pe[B]=k,le++}c.attributes=pe,c.attributesNum=le,c.index=K}function T(){const b=c.newAttributes;for(let H=0,Y=b.length;H<Y;H++)b[H]=0}function _(b){x(b,0)}function x(b,H){const Y=c.newAttributes,K=c.enabledAttributes,pe=c.attributeDivisors;Y[b]=1,K[b]===0&&(s.enableVertexAttribArray(b),K[b]=1),pe[b]!==H&&(s.vertexAttribDivisor(b,H),pe[b]=H)}function N(){const b=c.newAttributes,H=c.enabledAttributes;for(let Y=0,K=H.length;Y<K;Y++)H[Y]!==b[Y]&&(s.disableVertexAttribArray(Y),H[Y]=0)}function L(b,H,Y,K,pe,xe,le){le===!0?s.vertexAttribIPointer(b,H,Y,pe,xe):s.vertexAttribPointer(b,H,Y,K,pe,xe)}function C(b,H,Y,K){T();const pe=K.attributes,xe=Y.getAttributes(),le=H.defaultAttributeValues;for(const ue in xe){const B=xe[ue];if(B.location>=0){let te=pe[ue];if(te===void 0&&(ue==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),ue==="instanceColor"&&b.instanceColor&&(te=b.instanceColor)),te!==void 0){const ce=te.normalized,k=te.itemSize,se=e.get(te);if(se===void 0)continue;const ze=se.buffer,ee=se.type,he=se.bytesPerElement,Re=ee===s.INT||ee===s.UNSIGNED_INT||te.gpuType===Zd;if(te.isInterleavedBufferAttribute){const ie=te.data,ye=ie.stride,me=te.offset;if(ie.isInstancedInterleavedBuffer){for(let be=0;be<B.locationSize;be++)x(B.location+be,ie.meshPerAttribute);b.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let be=0;be<B.locationSize;be++)_(B.location+be);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let be=0;be<B.locationSize;be++)L(B.location+be,k/B.locationSize,ee,ce,ye*he,(me+k/B.locationSize*be)*he,Re)}else{if(te.isInstancedBufferAttribute){for(let ie=0;ie<B.locationSize;ie++)x(B.location+ie,te.meshPerAttribute);b.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ie=0;ie<B.locationSize;ie++)_(B.location+ie);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let ie=0;ie<B.locationSize;ie++)L(B.location+ie,k/B.locationSize,ee,ce,k*he,k/B.locationSize*ie*he,Re)}}else if(le!==void 0){const ce=le[ue];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(B.location,ce);break;case 3:s.vertexAttrib3fv(B.location,ce);break;case 4:s.vertexAttrib4fv(B.location,ce);break;default:s.vertexAttrib1fv(B.location,ce)}}}}N()}function j(){O();for(const b in r){const H=r[b];for(const Y in H){const K=H[Y];for(const pe in K)g(K[pe].object),delete K[pe];delete H[Y]}delete r[b]}}function U(b){if(r[b.id]===void 0)return;const H=r[b.id];for(const Y in H){const K=H[Y];for(const pe in K)g(K[pe].object),delete K[pe];delete H[Y]}delete r[b.id]}function I(b){for(const H in r){const Y=r[H];if(Y[b.id]===void 0)continue;const K=Y[b.id];for(const pe in K)g(K[pe].object),delete K[pe];delete Y[b.id]}}function O(){P(),u=!0,c!==o&&(c=o,m(c.object))}function P(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:O,resetDefaultState:P,dispose:j,releaseStatesOfGeometry:U,releaseStatesOfProgram:I,initAttributes:T,enableAttribute:_,disableUnusedAttributes:N}}function $S(s,e,n){let r;function o(m){r=m}function c(m,g){s.drawArrays(r,m,g),n.update(g,r,1)}function u(m,g,v){v!==0&&(s.drawArraysInstanced(r,m,g,v),n.update(g,r,v))}function d(m,g,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,g,0,v);let M=0;for(let w=0;w<v;w++)M+=g[w];n.update(M,r,1)}function h(m,g,v,y){if(v===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let w=0;w<m.length;w++)u(m[w],g[w],y[w]);else{M.multiDrawArraysInstancedWEBGL(r,m,0,g,0,y,0,v);let w=0;for(let T=0;T<v;T++)w+=g[T]*y[T];n.update(w,r,1)}}this.setMode=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function qS(s,e,n,r){let o;function c(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(I){return!(I!==Mi&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(I){const O=I===Ka&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==er&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Zi&&!O)}function h(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=n.precision!==void 0?n.precision:"highp";const g=h(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const v=n.logarithmicDepthBuffer===!0,y=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_TEXTURE_SIZE),_=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),N=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),L=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),j=w>0,U=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:v,reverseDepthBuffer:y,maxTextures:M,maxVertexTextures:w,maxTextureSize:T,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:N,maxVaryings:L,maxFragmentUniforms:C,vertexTextures:j,maxSamples:U}}function YS(s){const e=this;let n=null,r=0,o=!1,c=!1;const u=new es,d=new vt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(v,y){const M=v.length!==0||y||r!==0||o;return o=y,r=v.length,M},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(v,y){n=g(v,y,0)},this.setState=function(v,y,M){const w=v.clippingPlanes,T=v.clipIntersection,_=v.clipShadows,x=s.get(v);if(!o||w===null||w.length===0||c&&!_)c?g(null):m();else{const N=c?0:r,L=N*4;let C=x.clippingState||null;h.value=C,C=g(w,y,L,M);for(let j=0;j!==L;++j)C[j]=n[j];x.clippingState=C,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=N}};function m(){h.value!==n&&(h.value=n,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(v,y,M,w){const T=v!==null?v.length:0;let _=null;if(T!==0){if(_=h.value,w!==!0||_===null){const x=M+T*4,N=y.matrixWorldInverse;d.getNormalMatrix(N),(_===null||_.length<x)&&(_=new Float32Array(x));for(let L=0,C=M;L!==T;++L,C+=4)u.copy(v[L]).applyMatrix4(N,d),u.normal.toArray(_,C),_[C+3]=u.constant}h.value=_,h.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,_}}function KS(s){let e=new WeakMap;function n(u,d){return d===gd?u.mapping=Qs:d===xd&&(u.mapping=Js),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===gd||d===xd)if(e.has(u)){const h=e.get(u).texture;return n(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const m=new oy(h.height);return m.fromEquirectangularTexture(s,u),e.set(u,m),u.addEventListener("dispose",o),n(m.texture,u.mapping)}else return null}}return u}function o(u){const d=u.target;d.removeEventListener("dispose",o);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function c(){e=new WeakMap}return{get:r,dispose:c}}class dg extends lg{constructor(e=-1,n=1,r=1,o=-1,c=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=r,this.bottom=o,this.near=c,this.far=u,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,r,o,c,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=r-e,u=r+e,d=o+n,h=o-n;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,u=c+m*this.view.width,d-=g*this.view.offsetY,h=d-g*this.view.height}this.projectionMatrix.makeOrthographic(c,u,d,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Ws=4,_m=[.125,.215,.35,.446,.526,.582],is=20,Zu=new dg,ym=new bt;let Qu=null,Ju=0,ed=0,td=!1;const ts=(1+Math.sqrt(5))/2,js=1/ts,Sm=[new J(-ts,js,0),new J(ts,js,0),new J(-js,0,ts),new J(js,0,ts),new J(0,ts,-js),new J(0,ts,js),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)];class Mm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,r=.1,o=100){Qu=this._renderer.getRenderTarget(),Ju=this._renderer.getActiveCubeFace(),ed=this._renderer.getActiveMipmapLevel(),td=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,r,o,c),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qu,Ju,ed),this._renderer.xr.enabled=td,e.scissorTest=!1,El(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Qs||e.mapping===Js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qu=this._renderer.getRenderTarget(),Ju=this._renderer.getActiveCubeFace(),ed=this._renderer.getActiveMipmapLevel(),td=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=n||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:Ka,format:Mi,colorSpace:ia,depthBuffer:!1},o=Em(e,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Em(e,n,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ZS(c)),this._blurMaterial=QS(c,e,n)}return o}_compileMaterial(e){const n=new kt(this._lodPlanes[0],e);this._renderer.compile(n,Zu)}_sceneToCubeUV(e,n,r,o){const d=new li(90,1,n,r),h=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,y=g.toneMapping;g.getClearColor(ym),g.toneMapping=Nr,g.autoClear=!1;const M=new Cr({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),w=new kt(new Pi,M);let T=!1;const _=e.background;_?_.isColor&&(M.color.copy(_),e.background=null,T=!0):(M.color.copy(ym),T=!0);for(let x=0;x<6;x++){const N=x%3;N===0?(d.up.set(0,h[x],0),d.lookAt(m[x],0,0)):N===1?(d.up.set(0,0,h[x]),d.lookAt(0,m[x],0)):(d.up.set(0,h[x],0),d.lookAt(0,0,m[x]));const L=this._cubeSize;El(o,N*L,x>2?L:0,L,L),g.setRenderTarget(o),T&&g.render(w,d),g.render(e,d)}w.geometry.dispose(),w.material.dispose(),g.toneMapping=y,g.autoClear=v,e.background=_}_textureToCubeUV(e,n){const r=this._renderer,o=e.mapping===Qs||e.mapping===Js;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wm());const c=o?this._cubemapMaterial:this._equirectMaterial,u=new kt(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const h=this._cubeSize;El(n,0,0,3*h,2*h),r.setRenderTarget(n),r.render(u,Zu)}_applyPMREM(e){const n=this._renderer,r=n.autoClear;n.autoClear=!1;const o=this._lodPlanes.length;for(let c=1;c<o;c++){const u=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=Sm[(o-c-1)%Sm.length];this._blur(e,c-1,c,u,d)}n.autoClear=r}_blur(e,n,r,o,c){const u=this._pingPongRenderTarget;this._halfBlur(e,u,n,r,o,"latitudinal",c),this._halfBlur(u,e,r,r,o,"longitudinal",c)}_halfBlur(e,n,r,o,c,u,d){const h=this._renderer,m=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,v=new kt(this._lodPlanes[o],m),y=m.uniforms,M=this._sizeLods[r]-1,w=isFinite(c)?Math.PI/(2*M):2*Math.PI/(2*is-1),T=c/w,_=isFinite(c)?1+Math.floor(g*T):is;_>is&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${is}`);const x=[];let N=0;for(let I=0;I<is;++I){const O=I/T,P=Math.exp(-O*O/2);x.push(P),I===0?N+=P:I<_&&(N+=2*P)}for(let I=0;I<x.length;I++)x[I]=x[I]/N;y.envMap.value=e.texture,y.samples.value=_,y.weights.value=x,y.latitudinal.value=u==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:L}=this;y.dTheta.value=w,y.mipInt.value=L-r;const C=this._sizeLods[o],j=3*C*(o>L-Ws?o-L+Ws:0),U=4*(this._cubeSize-C);El(n,j,U,3*C,2*C),h.setRenderTarget(n),h.render(v,Zu)}}function ZS(s){const e=[],n=[],r=[];let o=s;const c=s-Ws+1+_m.length;for(let u=0;u<c;u++){const d=Math.pow(2,o);n.push(d);let h=1/d;u>s-Ws?h=_m[u-s+Ws-1]:u===0&&(h=0),r.push(h);const m=1/(d-2),g=-m,v=1+m,y=[g,g,v,g,v,v,g,g,v,v,g,v],M=6,w=6,T=3,_=2,x=1,N=new Float32Array(T*w*M),L=new Float32Array(_*w*M),C=new Float32Array(x*w*M);for(let U=0;U<M;U++){const I=U%3*2/3-1,O=U>2?0:-1,P=[I,O,0,I+2/3,O,0,I+2/3,O+1,0,I,O,0,I+2/3,O+1,0,I,O+1,0];N.set(P,T*w*U),L.set(y,_*w*U);const b=[U,U,U,U,U,U];C.set(b,x*w*U)}const j=new bn;j.setAttribute("position",new Li(N,T)),j.setAttribute("uv",new Li(L,_)),j.setAttribute("faceIndex",new Li(C,x)),e.push(j),o>Ws&&o--}return{lodPlanes:e,sizeLods:n,sigmas:r}}function Em(s,e,n){const r=new as(s,e,n);return r.texture.mapping=Bl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function El(s,e,n,r,o){s.viewport.set(e,n,r,o),s.scissor.set(e,n,r,o)}function QS(s,e,n){const r=new Float32Array(is),o=new J(0,1,0);return new Dr({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:sf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Pr,depthTest:!1,depthWrite:!1})}function wm(){return new Dr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Pr,depthTest:!1,depthWrite:!1})}function Tm(){return new Dr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pr,depthTest:!1,depthWrite:!1})}function sf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function JS(s){let e=new WeakMap,n=null;function r(d){if(d&&d.isTexture){const h=d.mapping,m=h===gd||h===xd,g=h===Qs||h===Js;if(m||g){let v=e.get(d);const y=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return n===null&&(n=new Mm(s)),v=m?n.fromEquirectangular(d,v):n.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),v.texture;if(v!==void 0)return v.texture;{const M=d.image;return m&&M&&M.height>0||g&&M&&o(M)?(n===null&&(n=new Mm(s)),v=m?n.fromEquirectangular(d):n.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),d.addEventListener("dispose",c),v.texture):null}}}return d}function o(d){let h=0;const m=6;for(let g=0;g<m;g++)d[g]!==void 0&&h++;return h===m}function c(d){const h=d.target;h.removeEventListener("dispose",c);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function eM(s){const e={};function n(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const o=n(r);return o===null&&Xa("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function tM(s,e,n,r){const o={},c=new WeakMap;function u(v){const y=v.target;y.index!==null&&e.remove(y.index);for(const w in y.attributes)e.remove(y.attributes[w]);for(const w in y.morphAttributes){const T=y.morphAttributes[w];for(let _=0,x=T.length;_<x;_++)e.remove(T[_])}y.removeEventListener("dispose",u),delete o[y.id];const M=c.get(y);M&&(e.remove(M),c.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,n.memory.geometries--}function d(v,y){return o[y.id]===!0||(y.addEventListener("dispose",u),o[y.id]=!0,n.memory.geometries++),y}function h(v){const y=v.attributes;for(const w in y)e.update(y[w],s.ARRAY_BUFFER);const M=v.morphAttributes;for(const w in M){const T=M[w];for(let _=0,x=T.length;_<x;_++)e.update(T[_],s.ARRAY_BUFFER)}}function m(v){const y=[],M=v.index,w=v.attributes.position;let T=0;if(M!==null){const N=M.array;T=M.version;for(let L=0,C=N.length;L<C;L+=3){const j=N[L+0],U=N[L+1],I=N[L+2];y.push(j,U,U,I,I,j)}}else if(w!==void 0){const N=w.array;T=w.version;for(let L=0,C=N.length/3-1;L<C;L+=3){const j=L+0,U=L+1,I=L+2;y.push(j,U,U,I,I,j)}}else return;const _=new(J0(y)?ag:sg)(y,1);_.version=T;const x=c.get(v);x&&e.remove(x),c.set(v,_)}function g(v){const y=c.get(v);if(y){const M=v.index;M!==null&&y.version<M.version&&m(v)}else m(v);return c.get(v)}return{get:d,update:h,getWireframeAttribute:g}}function nM(s,e,n){let r;function o(y){r=y}let c,u;function d(y){c=y.type,u=y.bytesPerElement}function h(y,M){s.drawElements(r,M,c,y*u),n.update(M,r,1)}function m(y,M,w){w!==0&&(s.drawElementsInstanced(r,M,c,y*u,w),n.update(M,r,w))}function g(y,M,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,c,y,0,w);let _=0;for(let x=0;x<w;x++)_+=M[x];n.update(_,r,1)}function v(y,M,w,T){if(w===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let x=0;x<y.length;x++)m(y[x]/u,M[x],T[x]);else{_.multiDrawElementsInstancedWEBGL(r,M,0,c,y,0,T,0,w);let x=0;for(let N=0;N<w;N++)x+=M[N]*T[N];n.update(x,r,1)}}this.setMode=o,this.setIndex=d,this.render=h,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function iM(s){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,u,d){switch(n.calls++,u){case s.TRIANGLES:n.triangles+=d*(c/3);break;case s.LINES:n.lines+=d*(c/2);break;case s.LINE_STRIP:n.lines+=d*(c-1);break;case s.LINE_LOOP:n.lines+=d*c;break;case s.POINTS:n.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:o,update:r}}function rM(s,e,n){const r=new WeakMap,o=new Zt;function c(u,d,h){const m=u.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=g!==void 0?g.length:0;let y=r.get(d);if(y===void 0||y.count!==v){let b=function(){O.dispose(),r.delete(d),d.removeEventListener("dispose",b)};var M=b;y!==void 0&&y.texture.dispose();const w=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,_=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],N=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let C=0;w===!0&&(C=1),T===!0&&(C=2),_===!0&&(C=3);let j=d.attributes.position.count*C,U=1;j>e.maxTextureSize&&(U=Math.ceil(j/e.maxTextureSize),j=e.maxTextureSize);const I=new Float32Array(j*U*4*v),O=new tg(I,j,U,v);O.type=Zi,O.needsUpdate=!0;const P=C*4;for(let H=0;H<v;H++){const Y=x[H],K=N[H],pe=L[H],xe=j*U*4*H;for(let le=0;le<Y.count;le++){const ue=le*P;w===!0&&(o.fromBufferAttribute(Y,le),I[xe+ue+0]=o.x,I[xe+ue+1]=o.y,I[xe+ue+2]=o.z,I[xe+ue+3]=0),T===!0&&(o.fromBufferAttribute(K,le),I[xe+ue+4]=o.x,I[xe+ue+5]=o.y,I[xe+ue+6]=o.z,I[xe+ue+7]=0),_===!0&&(o.fromBufferAttribute(pe,le),I[xe+ue+8]=o.x,I[xe+ue+9]=o.y,I[xe+ue+10]=o.z,I[xe+ue+11]=pe.itemSize===4?o.w:1)}}y={count:v,texture:O,size:new Et(j,U)},r.set(d,y),d.addEventListener("dispose",b)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",u.morphTexture,n);else{let w=0;for(let _=0;_<m.length;_++)w+=m[_];const T=d.morphTargetsRelative?1:1-w;h.getUniforms().setValue(s,"morphTargetBaseInfluence",T),h.getUniforms().setValue(s,"morphTargetInfluences",m)}h.getUniforms().setValue(s,"morphTargetsTexture",y.texture,n),h.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}return{update:c}}function sM(s,e,n,r){let o=new WeakMap;function c(h){const m=r.render.frame,g=h.geometry,v=e.get(h,g);if(o.get(v)!==m&&(e.update(v),o.set(v,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),o.get(h)!==m&&(n.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&n.update(h.instanceColor,s.ARRAY_BUFFER),o.set(h,m))),h.isSkinnedMesh){const y=h.skeleton;o.get(y)!==m&&(y.update(),o.set(y,m))}return v}function u(){o=new WeakMap}function d(h){const m=h.target;m.removeEventListener("dispose",d),n.remove(m.instanceMatrix),m.instanceColor!==null&&n.remove(m.instanceColor)}return{update:c,dispose:u}}class fg extends Dn{constructor(e,n,r,o,c,u,d,h,m,g=qs){if(g!==qs&&g!==ta)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&g===qs&&(r=ss),r===void 0&&g===ta&&(r=ea),super(null,o,c,u,d,h,g,r,m),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=d!==void 0?d:Ei,this.minFilter=h!==void 0?h:Ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const hg=new Dn,Am=new fg(1,1),pg=new tg,mg=new W_,gg=new cg,bm=[],Cm=[],Rm=new Float32Array(16),Pm=new Float32Array(9),Nm=new Float32Array(4);function aa(s,e,n){const r=s[0];if(r<=0||r>0)return s;const o=e*n;let c=bm[o];if(c===void 0&&(c=new Float32Array(o),bm[o]=c),e!==0){r.toArray(c,0);for(let u=1,d=0;u!==e;++u)d+=n,s[u].toArray(c,d)}return c}function on(s,e){if(s.length!==e.length)return!1;for(let n=0,r=s.length;n<r;n++)if(s[n]!==e[n])return!1;return!0}function ln(s,e){for(let n=0,r=e.length;n<r;n++)s[n]=e[n]}function Gl(s,e){let n=Cm[e];n===void 0&&(n=new Int32Array(e),Cm[e]=n);for(let r=0;r!==e;++r)n[r]=s.allocateTextureUnit();return n}function aM(s,e){const n=this.cache;n[0]!==e&&(s.uniform1f(this.addr,e),n[0]=e)}function oM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(on(n,e))return;s.uniform2fv(this.addr,e),ln(n,e)}}function lM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(on(n,e))return;s.uniform3fv(this.addr,e),ln(n,e)}}function cM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(on(n,e))return;s.uniform4fv(this.addr,e),ln(n,e)}}function uM(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(on(n,e))return;s.uniformMatrix2fv(this.addr,!1,e),ln(n,e)}else{if(on(n,r))return;Nm.set(r),s.uniformMatrix2fv(this.addr,!1,Nm),ln(n,r)}}function dM(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(on(n,e))return;s.uniformMatrix3fv(this.addr,!1,e),ln(n,e)}else{if(on(n,r))return;Pm.set(r),s.uniformMatrix3fv(this.addr,!1,Pm),ln(n,r)}}function fM(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(on(n,e))return;s.uniformMatrix4fv(this.addr,!1,e),ln(n,e)}else{if(on(n,r))return;Rm.set(r),s.uniformMatrix4fv(this.addr,!1,Rm),ln(n,r)}}function hM(s,e){const n=this.cache;n[0]!==e&&(s.uniform1i(this.addr,e),n[0]=e)}function pM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(on(n,e))return;s.uniform2iv(this.addr,e),ln(n,e)}}function mM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(on(n,e))return;s.uniform3iv(this.addr,e),ln(n,e)}}function gM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(on(n,e))return;s.uniform4iv(this.addr,e),ln(n,e)}}function xM(s,e){const n=this.cache;n[0]!==e&&(s.uniform1ui(this.addr,e),n[0]=e)}function vM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(on(n,e))return;s.uniform2uiv(this.addr,e),ln(n,e)}}function _M(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(on(n,e))return;s.uniform3uiv(this.addr,e),ln(n,e)}}function yM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(on(n,e))return;s.uniform4uiv(this.addr,e),ln(n,e)}}function SM(s,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let c;this.type===s.SAMPLER_2D_SHADOW?(Am.compareFunction=Q0,c=Am):c=hg,n.setTexture2D(e||c,o)}function MM(s,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),n.setTexture3D(e||mg,o)}function EM(s,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),n.setTextureCube(e||gg,o)}function wM(s,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),n.setTexture2DArray(e||pg,o)}function TM(s){switch(s){case 5126:return aM;case 35664:return oM;case 35665:return lM;case 35666:return cM;case 35674:return uM;case 35675:return dM;case 35676:return fM;case 5124:case 35670:return hM;case 35667:case 35671:return pM;case 35668:case 35672:return mM;case 35669:case 35673:return gM;case 5125:return xM;case 36294:return vM;case 36295:return _M;case 36296:return yM;case 35678:case 36198:case 36298:case 36306:case 35682:return SM;case 35679:case 36299:case 36307:return MM;case 35680:case 36300:case 36308:case 36293:return EM;case 36289:case 36303:case 36311:case 36292:return wM}}function AM(s,e){s.uniform1fv(this.addr,e)}function bM(s,e){const n=aa(e,this.size,2);s.uniform2fv(this.addr,n)}function CM(s,e){const n=aa(e,this.size,3);s.uniform3fv(this.addr,n)}function RM(s,e){const n=aa(e,this.size,4);s.uniform4fv(this.addr,n)}function PM(s,e){const n=aa(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function NM(s,e){const n=aa(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function LM(s,e){const n=aa(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function DM(s,e){s.uniform1iv(this.addr,e)}function IM(s,e){s.uniform2iv(this.addr,e)}function UM(s,e){s.uniform3iv(this.addr,e)}function FM(s,e){s.uniform4iv(this.addr,e)}function kM(s,e){s.uniform1uiv(this.addr,e)}function OM(s,e){s.uniform2uiv(this.addr,e)}function zM(s,e){s.uniform3uiv(this.addr,e)}function BM(s,e){s.uniform4uiv(this.addr,e)}function HM(s,e,n){const r=this.cache,o=e.length,c=Gl(n,o);on(r,c)||(s.uniform1iv(this.addr,c),ln(r,c));for(let u=0;u!==o;++u)n.setTexture2D(e[u]||hg,c[u])}function VM(s,e,n){const r=this.cache,o=e.length,c=Gl(n,o);on(r,c)||(s.uniform1iv(this.addr,c),ln(r,c));for(let u=0;u!==o;++u)n.setTexture3D(e[u]||mg,c[u])}function GM(s,e,n){const r=this.cache,o=e.length,c=Gl(n,o);on(r,c)||(s.uniform1iv(this.addr,c),ln(r,c));for(let u=0;u!==o;++u)n.setTextureCube(e[u]||gg,c[u])}function jM(s,e,n){const r=this.cache,o=e.length,c=Gl(n,o);on(r,c)||(s.uniform1iv(this.addr,c),ln(r,c));for(let u=0;u!==o;++u)n.setTexture2DArray(e[u]||pg,c[u])}function WM(s){switch(s){case 5126:return AM;case 35664:return bM;case 35665:return CM;case 35666:return RM;case 35674:return PM;case 35675:return NM;case 35676:return LM;case 5124:case 35670:return DM;case 35667:case 35671:return IM;case 35668:case 35672:return UM;case 35669:case 35673:return FM;case 5125:return kM;case 36294:return OM;case 36295:return zM;case 36296:return BM;case 35678:case 36198:case 36298:case 36306:case 35682:return HM;case 35679:case 36299:case 36307:return VM;case 35680:case 36300:case 36308:case 36293:return GM;case 36289:case 36303:case 36311:case 36292:return jM}}class XM{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.setValue=TM(n.type)}}class $M{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=WM(n.type)}}class qM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,r){const o=this.seq;for(let c=0,u=o.length;c!==u;++c){const d=o[c];d.setValue(e,n[d.id],r)}}}const nd=/(\w+)(\])?(\[|\.)?/g;function Lm(s,e){s.seq.push(e),s.map[e.id]=e}function YM(s,e,n){const r=s.name,o=r.length;for(nd.lastIndex=0;;){const c=nd.exec(r),u=nd.lastIndex;let d=c[1];const h=c[2]==="]",m=c[3];if(h&&(d=d|0),m===void 0||m==="["&&u+2===o){Lm(n,m===void 0?new XM(d,s,e):new $M(d,s,e));break}else{let v=n.map[d];v===void 0&&(v=new qM(d),Lm(n,v)),n=v}}}class Ll{constructor(e,n){this.seq=[],this.map={};const r=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const c=e.getActiveUniform(n,o),u=e.getUniformLocation(n,c.name);YM(c,u,this)}}setValue(e,n,r,o){const c=this.map[n];c!==void 0&&c.setValue(e,r,o)}setOptional(e,n,r){const o=n[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,n,r,o){for(let c=0,u=n.length;c!==u;++c){const d=n[c],h=r[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,o)}}static seqWithValue(e,n){const r=[];for(let o=0,c=e.length;o!==c;++o){const u=e[o];u.id in n&&r.push(u)}return r}}function Dm(s,e,n){const r=s.createShader(e);return s.shaderSource(r,n),s.compileShader(r),r}const KM=37297;let ZM=0;function QM(s,e){const n=s.split(`
`),r=[],o=Math.max(e-6,0),c=Math.min(e+6,n.length);for(let u=o;u<c;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${n[u]}`)}return r.join(`
`)}const Im=new vt;function JM(s){Lt._getMatrix(Im,Lt.workingColorSpace,s);const e=`mat3( ${Im.elements.map(n=>n.toFixed(4))} )`;switch(Lt.getTransfer(s)){case Hl:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Um(s,e,n){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const c=/ERROR: 0:(\d+)/.exec(o);if(c){const u=parseInt(c[1]);return n.toUpperCase()+`

`+o+`

`+QM(s.getShaderSource(e),u)}else return o}function eE(s,e){const n=JM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function tE(s,e){let n;switch(e){case v_:n="Linear";break;case __:n="Reinhard";break;case y_:n="Cineon";break;case S_:n="ACESFilmic";break;case E_:n="AgX";break;case w_:n="Neutral";break;case M_:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const wl=new J;function nE(){Lt.getLuminanceCoefficients(wl);const s=wl.x.toFixed(4),e=wl.y.toFixed(4),n=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function rE(s){const e=[];for(const n in s){const r=s[n];r!==!1&&e.push("#define "+n+" "+r)}return e.join(`
`)}function sE(s,e){const n={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const c=s.getActiveAttrib(e,o),u=c.name;let d=1;c.type===s.FLOAT_MAT2&&(d=2),c.type===s.FLOAT_MAT3&&(d=3),c.type===s.FLOAT_MAT4&&(d=4),n[u]={type:c.type,location:s.getAttribLocation(e,u),locationSize:d}}return n}function $a(s){return s!==""}function Fm(s,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function km(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const aE=/^[ \t]*#include +<([\w\d./]+)>/gm;function $d(s){return s.replace(aE,lE)}const oE=new Map;function lE(s,e){let n=_t[e];if(n===void 0){const r=oE.get(e);if(r!==void 0)n=_t[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return $d(n)}const cE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Om(s){return s.replace(cE,uE)}function uE(s,e,n,r){let o="";for(let c=parseInt(e);c<parseInt(n);c++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function zm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function dE(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===k0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===O0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Yi&&(e="SHADOWMAP_TYPE_VSM"),e}function fE(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qs:case Js:e="ENVMAP_TYPE_CUBE";break;case Bl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hE(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Js:e="ENVMAP_MODE_REFRACTION";break}return e}function pE(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case z0:e="ENVMAP_BLENDING_MULTIPLY";break;case g_:e="ENVMAP_BLENDING_MIX";break;case x_:e="ENVMAP_BLENDING_ADD";break}return e}function mE(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:r,maxMip:n}}function gE(s,e,n,r){const o=s.getContext(),c=n.defines;let u=n.vertexShader,d=n.fragmentShader;const h=dE(n),m=fE(n),g=hE(n),v=pE(n),y=mE(n),M=iE(n),w=rE(c),T=o.createProgram();let _,x,N=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w].filter($a).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w].filter($a).join(`
`),x.length>0&&(x+=`
`)):(_=[zm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),x=[zm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+g:"",n.envMap?"#define "+v:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Nr?"#define TONE_MAPPING":"",n.toneMapping!==Nr?_t.tonemapping_pars_fragment:"",n.toneMapping!==Nr?tE("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,eE("linearToOutputTexel",n.outputColorSpace),nE(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter($a).join(`
`)),u=$d(u),u=Fm(u,n),u=km(u,n),d=$d(d),d=Fm(d,n),d=km(d,n),u=Om(u),d=Om(d),n.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,_=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",n.glslVersion===Qp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Qp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const L=N+_+u,C=N+x+d,j=Dm(o,o.VERTEX_SHADER,L),U=Dm(o,o.FRAGMENT_SHADER,C);o.attachShader(T,j),o.attachShader(T,U),n.index0AttributeName!==void 0?o.bindAttribLocation(T,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function I(H){if(s.debug.checkShaderErrors){const Y=o.getProgramInfoLog(T).trim(),K=o.getShaderInfoLog(j).trim(),pe=o.getShaderInfoLog(U).trim();let xe=!0,le=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(xe=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,T,j,U);else{const ue=Um(o,j,"vertex"),B=Um(o,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+Y+`
`+ue+`
`+B)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(K===""||pe==="")&&(le=!1);le&&(H.diagnostics={runnable:xe,programLog:Y,vertexShader:{log:K,prefix:_},fragmentShader:{log:pe,prefix:x}})}o.deleteShader(j),o.deleteShader(U),O=new Ll(o,T),P=sE(o,T)}let O;this.getUniforms=function(){return O===void 0&&I(this),O};let P;this.getAttributes=function(){return P===void 0&&I(this),P};let b=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=o.getProgramParameter(T,KM)),b},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ZM++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=j,this.fragmentShader=U,this}let xE=0;class vE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(n),c=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(c)===!1&&(u.add(c),c.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const r of n)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let r=n.get(e);return r===void 0&&(r=new Set,n.set(e,r)),r}_getShaderStage(e){const n=this.shaderCache;let r=n.get(e);return r===void 0&&(r=new _E(e),n.set(e,r)),r}}class _E{constructor(e){this.id=xE++,this.code=e,this.usedTimes=0}}function yE(s,e,n,r,o,c,u){const d=new ig,h=new vE,m=new Set,g=[],v=o.logarithmicDepthBuffer,y=o.vertexTextures;let M=o.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(P){return m.add(P),P===0?"uv":`uv${P}`}function _(P,b,H,Y,K){const pe=Y.fog,xe=K.geometry,le=P.isMeshStandardMaterial?Y.environment:null,ue=(P.isMeshStandardMaterial?n:e).get(P.envMap||le),B=ue&&ue.mapping===Bl?ue.image.height:null,te=w[P.type];P.precision!==null&&(M=o.getMaxPrecision(P.precision),M!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",M,"instead."));const ce=xe.morphAttributes.position||xe.morphAttributes.normal||xe.morphAttributes.color,k=ce!==void 0?ce.length:0;let se=0;xe.morphAttributes.position!==void 0&&(se=1),xe.morphAttributes.normal!==void 0&&(se=2),xe.morphAttributes.color!==void 0&&(se=3);let ze,ee,he,Re;if(te){const Tt=Ri[te];ze=Tt.vertexShader,ee=Tt.fragmentShader}else ze=P.vertexShader,ee=P.fragmentShader,h.update(P),he=h.getVertexShaderID(P),Re=h.getFragmentShaderID(P);const ie=s.getRenderTarget(),ye=s.state.buffers.depth.getReversed(),me=K.isInstancedMesh===!0,be=K.isBatchedMesh===!0,Fe=!!P.map,Ie=!!P.matcap,Ne=!!ue,z=!!P.aoMap,ae=!!P.lightMap,Se=!!P.bumpMap,Ee=!!P.normalMap,Me=!!P.displacementMap,Ke=!!P.emissiveMap,He=!!P.metalnessMap,D=!!P.roughnessMap,A=P.anisotropy>0,q=P.clearcoat>0,de=P.dispersion>0,_e=P.iridescence>0,ge=P.sheen>0,Ze=P.transmission>0,Ue=A&&!!P.anisotropyMap,je=q&&!!P.clearcoatMap,gt=q&&!!P.clearcoatNormalMap,Pe=q&&!!P.clearcoatRoughnessMap,$e=_e&&!!P.iridescenceMap,at=_e&&!!P.iridescenceThicknessMap,ot=ge&&!!P.sheenColorMap,Ye=ge&&!!P.sheenRoughnessMap,xt=!!P.specularMap,ut=!!P.specularColorMap,Ct=!!P.specularIntensityMap,W=Ze&&!!P.transmissionMap,Ge=Ze&&!!P.thicknessMap,fe=!!P.gradientMap,ve=!!P.alphaMap,Be=P.alphaTest>0,Oe=!!P.alphaHash,dt=!!P.extensions;let wt=Nr;P.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(wt=s.toneMapping);const jt={shaderID:te,shaderType:P.type,shaderName:P.name,vertexShader:ze,fragmentShader:ee,defines:P.defines,customVertexShaderID:he,customFragmentShaderID:Re,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:M,batching:be,batchingColor:be&&K._colorsTexture!==null,instancing:me,instancingColor:me&&K.instanceColor!==null,instancingMorph:me&&K.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:ie===null?s.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:ia,alphaToCoverage:!!P.alphaToCoverage,map:Fe,matcap:Ie,envMap:Ne,envMapMode:Ne&&ue.mapping,envMapCubeUVHeight:B,aoMap:z,lightMap:ae,bumpMap:Se,normalMap:Ee,displacementMap:y&&Me,emissiveMap:Ke,normalMapObjectSpace:Ee&&P.normalMapType===C_,normalMapTangentSpace:Ee&&P.normalMapType===Z0,metalnessMap:He,roughnessMap:D,anisotropy:A,anisotropyMap:Ue,clearcoat:q,clearcoatMap:je,clearcoatNormalMap:gt,clearcoatRoughnessMap:Pe,dispersion:de,iridescence:_e,iridescenceMap:$e,iridescenceThicknessMap:at,sheen:ge,sheenColorMap:ot,sheenRoughnessMap:Ye,specularMap:xt,specularColorMap:ut,specularIntensityMap:Ct,transmission:Ze,transmissionMap:W,thicknessMap:Ge,gradientMap:fe,opaque:P.transparent===!1&&P.blending===$s&&P.alphaToCoverage===!1,alphaMap:ve,alphaTest:Be,alphaHash:Oe,combine:P.combine,mapUv:Fe&&T(P.map.channel),aoMapUv:z&&T(P.aoMap.channel),lightMapUv:ae&&T(P.lightMap.channel),bumpMapUv:Se&&T(P.bumpMap.channel),normalMapUv:Ee&&T(P.normalMap.channel),displacementMapUv:Me&&T(P.displacementMap.channel),emissiveMapUv:Ke&&T(P.emissiveMap.channel),metalnessMapUv:He&&T(P.metalnessMap.channel),roughnessMapUv:D&&T(P.roughnessMap.channel),anisotropyMapUv:Ue&&T(P.anisotropyMap.channel),clearcoatMapUv:je&&T(P.clearcoatMap.channel),clearcoatNormalMapUv:gt&&T(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&T(P.clearcoatRoughnessMap.channel),iridescenceMapUv:$e&&T(P.iridescenceMap.channel),iridescenceThicknessMapUv:at&&T(P.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&T(P.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&T(P.sheenRoughnessMap.channel),specularMapUv:xt&&T(P.specularMap.channel),specularColorMapUv:ut&&T(P.specularColorMap.channel),specularIntensityMapUv:Ct&&T(P.specularIntensityMap.channel),transmissionMapUv:W&&T(P.transmissionMap.channel),thicknessMapUv:Ge&&T(P.thicknessMap.channel),alphaMapUv:ve&&T(P.alphaMap.channel),vertexTangents:!!xe.attributes.tangent&&(Ee||A),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!xe.attributes.color&&xe.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!xe.attributes.uv&&(Fe||ve),fog:!!pe,useFog:P.fog===!0,fogExp2:!!pe&&pe.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:ye,skinning:K.isSkinnedMesh===!0,morphTargets:xe.morphAttributes.position!==void 0,morphNormals:xe.morphAttributes.normal!==void 0,morphColors:xe.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:se,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:wt,decodeVideoTexture:Fe&&P.map.isVideoTexture===!0&&Lt.getTransfer(P.map.colorSpace)===Ot,decodeVideoTextureEmissive:Ke&&P.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(P.emissiveMap.colorSpace)===Ot,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===ci,flipSided:P.side===Gn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:dt&&P.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&P.extensions.multiDraw===!0||be)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return jt.vertexUv1s=m.has(1),jt.vertexUv2s=m.has(2),jt.vertexUv3s=m.has(3),m.clear(),jt}function x(P){const b=[];if(P.shaderID?b.push(P.shaderID):(b.push(P.customVertexShaderID),b.push(P.customFragmentShaderID)),P.defines!==void 0)for(const H in P.defines)b.push(H),b.push(P.defines[H]);return P.isRawShaderMaterial===!1&&(N(b,P),L(b,P),b.push(s.outputColorSpace)),b.push(P.customProgramCacheKey),b.join()}function N(P,b){P.push(b.precision),P.push(b.outputColorSpace),P.push(b.envMapMode),P.push(b.envMapCubeUVHeight),P.push(b.mapUv),P.push(b.alphaMapUv),P.push(b.lightMapUv),P.push(b.aoMapUv),P.push(b.bumpMapUv),P.push(b.normalMapUv),P.push(b.displacementMapUv),P.push(b.emissiveMapUv),P.push(b.metalnessMapUv),P.push(b.roughnessMapUv),P.push(b.anisotropyMapUv),P.push(b.clearcoatMapUv),P.push(b.clearcoatNormalMapUv),P.push(b.clearcoatRoughnessMapUv),P.push(b.iridescenceMapUv),P.push(b.iridescenceThicknessMapUv),P.push(b.sheenColorMapUv),P.push(b.sheenRoughnessMapUv),P.push(b.specularMapUv),P.push(b.specularColorMapUv),P.push(b.specularIntensityMapUv),P.push(b.transmissionMapUv),P.push(b.thicknessMapUv),P.push(b.combine),P.push(b.fogExp2),P.push(b.sizeAttenuation),P.push(b.morphTargetsCount),P.push(b.morphAttributeCount),P.push(b.numDirLights),P.push(b.numPointLights),P.push(b.numSpotLights),P.push(b.numSpotLightMaps),P.push(b.numHemiLights),P.push(b.numRectAreaLights),P.push(b.numDirLightShadows),P.push(b.numPointLightShadows),P.push(b.numSpotLightShadows),P.push(b.numSpotLightShadowsWithMaps),P.push(b.numLightProbes),P.push(b.shadowMapType),P.push(b.toneMapping),P.push(b.numClippingPlanes),P.push(b.numClipIntersection),P.push(b.depthPacking)}function L(P,b){d.disableAll(),b.supportsVertexTextures&&d.enable(0),b.instancing&&d.enable(1),b.instancingColor&&d.enable(2),b.instancingMorph&&d.enable(3),b.matcap&&d.enable(4),b.envMap&&d.enable(5),b.normalMapObjectSpace&&d.enable(6),b.normalMapTangentSpace&&d.enable(7),b.clearcoat&&d.enable(8),b.iridescence&&d.enable(9),b.alphaTest&&d.enable(10),b.vertexColors&&d.enable(11),b.vertexAlphas&&d.enable(12),b.vertexUv1s&&d.enable(13),b.vertexUv2s&&d.enable(14),b.vertexUv3s&&d.enable(15),b.vertexTangents&&d.enable(16),b.anisotropy&&d.enable(17),b.alphaHash&&d.enable(18),b.batching&&d.enable(19),b.dispersion&&d.enable(20),b.batchingColor&&d.enable(21),P.push(d.mask),d.disableAll(),b.fog&&d.enable(0),b.useFog&&d.enable(1),b.flatShading&&d.enable(2),b.logarithmicDepthBuffer&&d.enable(3),b.reverseDepthBuffer&&d.enable(4),b.skinning&&d.enable(5),b.morphTargets&&d.enable(6),b.morphNormals&&d.enable(7),b.morphColors&&d.enable(8),b.premultipliedAlpha&&d.enable(9),b.shadowMapEnabled&&d.enable(10),b.doubleSided&&d.enable(11),b.flipSided&&d.enable(12),b.useDepthPacking&&d.enable(13),b.dithering&&d.enable(14),b.transmission&&d.enable(15),b.sheen&&d.enable(16),b.opaque&&d.enable(17),b.pointsUvs&&d.enable(18),b.decodeVideoTexture&&d.enable(19),b.decodeVideoTextureEmissive&&d.enable(20),b.alphaToCoverage&&d.enable(21),P.push(d.mask)}function C(P){const b=w[P.type];let H;if(b){const Y=Ri[b];H=iy.clone(Y.uniforms)}else H=P.uniforms;return H}function j(P,b){let H;for(let Y=0,K=g.length;Y<K;Y++){const pe=g[Y];if(pe.cacheKey===b){H=pe,++H.usedTimes;break}}return H===void 0&&(H=new gE(s,b,P,c),g.push(H)),H}function U(P){if(--P.usedTimes===0){const b=g.indexOf(P);g[b]=g[g.length-1],g.pop(),P.destroy()}}function I(P){h.remove(P)}function O(){h.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:C,acquireProgram:j,releaseProgram:U,releaseShaderCache:I,programs:g,dispose:O}}function SE(){let s=new WeakMap;function e(u){return s.has(u)}function n(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function o(u,d,h){s.get(u)[d]=h}function c(){s=new WeakMap}return{has:e,get:n,remove:r,update:o,dispose:c}}function ME(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Bm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Hm(){const s=[];let e=0;const n=[],r=[],o=[];function c(){e=0,n.length=0,r.length=0,o.length=0}function u(v,y,M,w,T,_){let x=s[e];return x===void 0?(x={id:v.id,object:v,geometry:y,material:M,groupOrder:w,renderOrder:v.renderOrder,z:T,group:_},s[e]=x):(x.id=v.id,x.object=v,x.geometry=y,x.material=M,x.groupOrder=w,x.renderOrder=v.renderOrder,x.z=T,x.group=_),e++,x}function d(v,y,M,w,T,_){const x=u(v,y,M,w,T,_);M.transmission>0?r.push(x):M.transparent===!0?o.push(x):n.push(x)}function h(v,y,M,w,T,_){const x=u(v,y,M,w,T,_);M.transmission>0?r.unshift(x):M.transparent===!0?o.unshift(x):n.unshift(x)}function m(v,y){n.length>1&&n.sort(v||ME),r.length>1&&r.sort(y||Bm),o.length>1&&o.sort(y||Bm)}function g(){for(let v=e,y=s.length;v<y;v++){const M=s[v];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:n,transmissive:r,transparent:o,init:c,push:d,unshift:h,finish:g,sort:m}}function EE(){let s=new WeakMap;function e(r,o){const c=s.get(r);let u;return c===void 0?(u=new Hm,s.set(r,[u])):o>=c.length?(u=new Hm,c.push(u)):u=c[o],u}function n(){s=new WeakMap}return{get:e,dispose:n}}function wE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new J,color:new bt};break;case"SpotLight":n={position:new J,direction:new J,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new J,color:new bt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new J,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":n={color:new bt,position:new J,halfWidth:new J,halfHeight:new J};break}return s[e.id]=n,n}}}function TE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=n,n}}}let AE=0;function bE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function CE(s){const e=new wE,n=TE(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new J);const o=new J,c=new Yt,u=new Yt;function d(m){let g=0,v=0,y=0;for(let P=0;P<9;P++)r.probe[P].set(0,0,0);let M=0,w=0,T=0,_=0,x=0,N=0,L=0,C=0,j=0,U=0,I=0;m.sort(bE);for(let P=0,b=m.length;P<b;P++){const H=m[P],Y=H.color,K=H.intensity,pe=H.distance,xe=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)g+=Y.r*K,v+=Y.g*K,y+=Y.b*K;else if(H.isLightProbe){for(let le=0;le<9;le++)r.probe[le].addScaledVector(H.sh.coefficients[le],K);I++}else if(H.isDirectionalLight){const le=e.get(H);if(le.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const ue=H.shadow,B=n.get(H);B.shadowIntensity=ue.intensity,B.shadowBias=ue.bias,B.shadowNormalBias=ue.normalBias,B.shadowRadius=ue.radius,B.shadowMapSize=ue.mapSize,r.directionalShadow[M]=B,r.directionalShadowMap[M]=xe,r.directionalShadowMatrix[M]=H.shadow.matrix,N++}r.directional[M]=le,M++}else if(H.isSpotLight){const le=e.get(H);le.position.setFromMatrixPosition(H.matrixWorld),le.color.copy(Y).multiplyScalar(K),le.distance=pe,le.coneCos=Math.cos(H.angle),le.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),le.decay=H.decay,r.spot[T]=le;const ue=H.shadow;if(H.map&&(r.spotLightMap[j]=H.map,j++,ue.updateMatrices(H),H.castShadow&&U++),r.spotLightMatrix[T]=ue.matrix,H.castShadow){const B=n.get(H);B.shadowIntensity=ue.intensity,B.shadowBias=ue.bias,B.shadowNormalBias=ue.normalBias,B.shadowRadius=ue.radius,B.shadowMapSize=ue.mapSize,r.spotShadow[T]=B,r.spotShadowMap[T]=xe,C++}T++}else if(H.isRectAreaLight){const le=e.get(H);le.color.copy(Y).multiplyScalar(K),le.halfWidth.set(H.width*.5,0,0),le.halfHeight.set(0,H.height*.5,0),r.rectArea[_]=le,_++}else if(H.isPointLight){const le=e.get(H);if(le.color.copy(H.color).multiplyScalar(H.intensity),le.distance=H.distance,le.decay=H.decay,H.castShadow){const ue=H.shadow,B=n.get(H);B.shadowIntensity=ue.intensity,B.shadowBias=ue.bias,B.shadowNormalBias=ue.normalBias,B.shadowRadius=ue.radius,B.shadowMapSize=ue.mapSize,B.shadowCameraNear=ue.camera.near,B.shadowCameraFar=ue.camera.far,r.pointShadow[w]=B,r.pointShadowMap[w]=xe,r.pointShadowMatrix[w]=H.shadow.matrix,L++}r.point[w]=le,w++}else if(H.isHemisphereLight){const le=e.get(H);le.skyColor.copy(H.color).multiplyScalar(K),le.groundColor.copy(H.groundColor).multiplyScalar(K),r.hemi[x]=le,x++}}_>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=We.LTC_FLOAT_1,r.rectAreaLTC2=We.LTC_FLOAT_2):(r.rectAreaLTC1=We.LTC_HALF_1,r.rectAreaLTC2=We.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=v,r.ambient[2]=y;const O=r.hash;(O.directionalLength!==M||O.pointLength!==w||O.spotLength!==T||O.rectAreaLength!==_||O.hemiLength!==x||O.numDirectionalShadows!==N||O.numPointShadows!==L||O.numSpotShadows!==C||O.numSpotMaps!==j||O.numLightProbes!==I)&&(r.directional.length=M,r.spot.length=T,r.rectArea.length=_,r.point.length=w,r.hemi.length=x,r.directionalShadow.length=N,r.directionalShadowMap.length=N,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=N,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=C+j-U,r.spotLightMap.length=j,r.numSpotLightShadowsWithMaps=U,r.numLightProbes=I,O.directionalLength=M,O.pointLength=w,O.spotLength=T,O.rectAreaLength=_,O.hemiLength=x,O.numDirectionalShadows=N,O.numPointShadows=L,O.numSpotShadows=C,O.numSpotMaps=j,O.numLightProbes=I,r.version=AE++)}function h(m,g){let v=0,y=0,M=0,w=0,T=0;const _=g.matrixWorldInverse;for(let x=0,N=m.length;x<N;x++){const L=m[x];if(L.isDirectionalLight){const C=r.directional[v];C.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(o),C.direction.transformDirection(_),v++}else if(L.isSpotLight){const C=r.spot[M];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(_),C.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(o),C.direction.transformDirection(_),M++}else if(L.isRectAreaLight){const C=r.rectArea[w];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(_),u.identity(),c.copy(L.matrixWorld),c.premultiply(_),u.extractRotation(c),C.halfWidth.set(L.width*.5,0,0),C.halfHeight.set(0,L.height*.5,0),C.halfWidth.applyMatrix4(u),C.halfHeight.applyMatrix4(u),w++}else if(L.isPointLight){const C=r.point[y];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(_),y++}else if(L.isHemisphereLight){const C=r.hemi[T];C.direction.setFromMatrixPosition(L.matrixWorld),C.direction.transformDirection(_),T++}}}return{setup:d,setupView:h,state:r}}function Vm(s){const e=new CE(s),n=[],r=[];function o(g){m.camera=g,n.length=0,r.length=0}function c(g){n.push(g)}function u(g){r.push(g)}function d(){e.setup(n)}function h(g){e.setupView(n,g)}const m={lightsArray:n,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:m,setupLights:d,setupLightsView:h,pushLight:c,pushShadow:u}}function RE(s){let e=new WeakMap;function n(o,c=0){const u=e.get(o);let d;return u===void 0?(d=new Vm(s),e.set(o,[d])):c>=u.length?(d=new Vm(s),u.push(d)):d=u[c],d}function r(){e=new WeakMap}return{get:n,dispose:r}}class PE extends sa{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=A_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class NE extends sa{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const LE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function IE(s,e,n){let r=new rf;const o=new Et,c=new Et,u=new Zt,d=new PE({depthPacking:b_}),h=new NE,m={},g=n.maxTextureSize,v={[Lr]:Gn,[Gn]:Lr,[ci]:ci},y=new Dr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:LE,fragmentShader:DE}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const w=new bn;w.setAttribute("position",new Li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new kt(w,y),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=k0;let x=this.type;this.render=function(U,I,O){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||U.length===0)return;const P=s.getRenderTarget(),b=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),Y=s.state;Y.setBlending(Pr),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const K=x!==Yi&&this.type===Yi,pe=x===Yi&&this.type!==Yi;for(let xe=0,le=U.length;xe<le;xe++){const ue=U[xe],B=ue.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;o.copy(B.mapSize);const te=B.getFrameExtents();if(o.multiply(te),c.copy(B.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(c.x=Math.floor(g/te.x),o.x=c.x*te.x,B.mapSize.x=c.x),o.y>g&&(c.y=Math.floor(g/te.y),o.y=c.y*te.y,B.mapSize.y=c.y)),B.map===null||K===!0||pe===!0){const k=this.type!==Yi?{minFilter:Ei,magFilter:Ei}:{};B.map!==null&&B.map.dispose(),B.map=new as(o.x,o.y,k),B.map.texture.name=ue.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();const ce=B.getViewportCount();for(let k=0;k<ce;k++){const se=B.getViewport(k);u.set(c.x*se.x,c.y*se.y,c.x*se.z,c.y*se.w),Y.viewport(u),B.updateMatrices(ue,k),r=B.getFrustum(),C(I,O,B.camera,ue,this.type)}B.isPointLightShadow!==!0&&this.type===Yi&&N(B,O),B.needsUpdate=!1}x=this.type,_.needsUpdate=!1,s.setRenderTarget(P,b,H)};function N(U,I){const O=e.update(T);y.defines.VSM_SAMPLES!==U.blurSamples&&(y.defines.VSM_SAMPLES=U.blurSamples,M.defines.VSM_SAMPLES=U.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new as(o.x,o.y)),y.uniforms.shadow_pass.value=U.map.texture,y.uniforms.resolution.value=U.mapSize,y.uniforms.radius.value=U.radius,s.setRenderTarget(U.mapPass),s.clear(),s.renderBufferDirect(I,null,O,y,T,null),M.uniforms.shadow_pass.value=U.mapPass.texture,M.uniforms.resolution.value=U.mapSize,M.uniforms.radius.value=U.radius,s.setRenderTarget(U.map),s.clear(),s.renderBufferDirect(I,null,O,M,T,null)}function L(U,I,O,P){let b=null;const H=O.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(H!==void 0)b=H;else if(b=O.isPointLight===!0?h:d,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const Y=b.uuid,K=I.uuid;let pe=m[Y];pe===void 0&&(pe={},m[Y]=pe);let xe=pe[K];xe===void 0&&(xe=b.clone(),pe[K]=xe,I.addEventListener("dispose",j)),b=xe}if(b.visible=I.visible,b.wireframe=I.wireframe,P===Yi?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:v[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,O.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const Y=s.properties.get(b);Y.light=O}return b}function C(U,I,O,P,b){if(U.visible===!1)return;if(U.layers.test(I.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&b===Yi)&&(!U.frustumCulled||r.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,U.matrixWorld);const K=e.update(U),pe=U.material;if(Array.isArray(pe)){const xe=K.groups;for(let le=0,ue=xe.length;le<ue;le++){const B=xe[le],te=pe[B.materialIndex];if(te&&te.visible){const ce=L(U,te,P,b);U.onBeforeShadow(s,U,I,O,K,ce,B),s.renderBufferDirect(O,null,K,ce,U,B),U.onAfterShadow(s,U,I,O,K,ce,B)}}}else if(pe.visible){const xe=L(U,pe,P,b);U.onBeforeShadow(s,U,I,O,K,xe,null),s.renderBufferDirect(O,null,K,xe,U,null),U.onAfterShadow(s,U,I,O,K,xe,null)}}const Y=U.children;for(let K=0,pe=Y.length;K<pe;K++)C(Y[K],I,O,P,b)}function j(U){U.target.removeEventListener("dispose",j);for(const O in m){const P=m[O],b=U.target.uuid;b in P&&(P[b].dispose(),delete P[b])}}}const UE={[cd]:ud,[dd]:pd,[fd]:md,[Zs]:hd,[ud]:cd,[pd]:dd,[md]:fd,[hd]:Zs};function FE(s,e){function n(){let W=!1;const Ge=new Zt;let fe=null;const ve=new Zt(0,0,0,0);return{setMask:function(Be){fe!==Be&&!W&&(s.colorMask(Be,Be,Be,Be),fe=Be)},setLocked:function(Be){W=Be},setClear:function(Be,Oe,dt,wt,jt){jt===!0&&(Be*=wt,Oe*=wt,dt*=wt),Ge.set(Be,Oe,dt,wt),ve.equals(Ge)===!1&&(s.clearColor(Be,Oe,dt,wt),ve.copy(Ge))},reset:function(){W=!1,fe=null,ve.set(-1,0,0,0)}}}function r(){let W=!1,Ge=!1,fe=null,ve=null,Be=null;return{setReversed:function(Oe){if(Ge!==Oe){const dt=e.get("EXT_clip_control");Ge?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT);const wt=Be;Be=null,this.setClear(wt)}Ge=Oe},getReversed:function(){return Ge},setTest:function(Oe){Oe?ie(s.DEPTH_TEST):ye(s.DEPTH_TEST)},setMask:function(Oe){fe!==Oe&&!W&&(s.depthMask(Oe),fe=Oe)},setFunc:function(Oe){if(Ge&&(Oe=UE[Oe]),ve!==Oe){switch(Oe){case cd:s.depthFunc(s.NEVER);break;case ud:s.depthFunc(s.ALWAYS);break;case dd:s.depthFunc(s.LESS);break;case Zs:s.depthFunc(s.LEQUAL);break;case fd:s.depthFunc(s.EQUAL);break;case hd:s.depthFunc(s.GEQUAL);break;case pd:s.depthFunc(s.GREATER);break;case md:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ve=Oe}},setLocked:function(Oe){W=Oe},setClear:function(Oe){Be!==Oe&&(Ge&&(Oe=1-Oe),s.clearDepth(Oe),Be=Oe)},reset:function(){W=!1,fe=null,ve=null,Be=null,Ge=!1}}}function o(){let W=!1,Ge=null,fe=null,ve=null,Be=null,Oe=null,dt=null,wt=null,jt=null;return{setTest:function(Tt){W||(Tt?ie(s.STENCIL_TEST):ye(s.STENCIL_TEST))},setMask:function(Tt){Ge!==Tt&&!W&&(s.stencilMask(Tt),Ge=Tt)},setFunc:function(Tt,vn,hn){(fe!==Tt||ve!==vn||Be!==hn)&&(s.stencilFunc(Tt,vn,hn),fe=Tt,ve=vn,Be=hn)},setOp:function(Tt,vn,hn){(Oe!==Tt||dt!==vn||wt!==hn)&&(s.stencilOp(Tt,vn,hn),Oe=Tt,dt=vn,wt=hn)},setLocked:function(Tt){W=Tt},setClear:function(Tt){jt!==Tt&&(s.clearStencil(Tt),jt=Tt)},reset:function(){W=!1,Ge=null,fe=null,ve=null,Be=null,Oe=null,dt=null,wt=null,jt=null}}}const c=new n,u=new r,d=new o,h=new WeakMap,m=new WeakMap;let g={},v={},y=new WeakMap,M=[],w=null,T=!1,_=null,x=null,N=null,L=null,C=null,j=null,U=null,I=new bt(0,0,0),O=0,P=!1,b=null,H=null,Y=null,K=null,pe=null;const xe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let le=!1,ue=0;const B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(B)[1]),le=ue>=1):B.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),le=ue>=2);let te=null,ce={};const k=s.getParameter(s.SCISSOR_BOX),se=s.getParameter(s.VIEWPORT),ze=new Zt().fromArray(k),ee=new Zt().fromArray(se);function he(W,Ge,fe,ve){const Be=new Uint8Array(4),Oe=s.createTexture();s.bindTexture(W,Oe),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let dt=0;dt<fe;dt++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(Ge,0,s.RGBA,1,1,ve,0,s.RGBA,s.UNSIGNED_BYTE,Be):s.texImage2D(Ge+dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Be);return Oe}const Re={};Re[s.TEXTURE_2D]=he(s.TEXTURE_2D,s.TEXTURE_2D,1),Re[s.TEXTURE_CUBE_MAP]=he(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[s.TEXTURE_2D_ARRAY]=he(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Re[s.TEXTURE_3D]=he(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),u.setClear(1),d.setClear(0),ie(s.DEPTH_TEST),u.setFunc(Zs),Se(!1),Ee(Xp),ie(s.CULL_FACE),z(Pr);function ie(W){g[W]!==!0&&(s.enable(W),g[W]=!0)}function ye(W){g[W]!==!1&&(s.disable(W),g[W]=!1)}function me(W,Ge){return v[W]!==Ge?(s.bindFramebuffer(W,Ge),v[W]=Ge,W===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=Ge),W===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=Ge),!0):!1}function be(W,Ge){let fe=M,ve=!1;if(W){fe=y.get(Ge),fe===void 0&&(fe=[],y.set(Ge,fe));const Be=W.textures;if(fe.length!==Be.length||fe[0]!==s.COLOR_ATTACHMENT0){for(let Oe=0,dt=Be.length;Oe<dt;Oe++)fe[Oe]=s.COLOR_ATTACHMENT0+Oe;fe.length=Be.length,ve=!0}}else fe[0]!==s.BACK&&(fe[0]=s.BACK,ve=!0);ve&&s.drawBuffers(fe)}function Fe(W){return w!==W?(s.useProgram(W),w=W,!0):!1}const Ie={[ns]:s.FUNC_ADD,[Jv]:s.FUNC_SUBTRACT,[e_]:s.FUNC_REVERSE_SUBTRACT};Ie[t_]=s.MIN,Ie[n_]=s.MAX;const Ne={[i_]:s.ZERO,[r_]:s.ONE,[s_]:s.SRC_COLOR,[od]:s.SRC_ALPHA,[d_]:s.SRC_ALPHA_SATURATE,[c_]:s.DST_COLOR,[o_]:s.DST_ALPHA,[a_]:s.ONE_MINUS_SRC_COLOR,[ld]:s.ONE_MINUS_SRC_ALPHA,[u_]:s.ONE_MINUS_DST_COLOR,[l_]:s.ONE_MINUS_DST_ALPHA,[f_]:s.CONSTANT_COLOR,[h_]:s.ONE_MINUS_CONSTANT_COLOR,[p_]:s.CONSTANT_ALPHA,[m_]:s.ONE_MINUS_CONSTANT_ALPHA};function z(W,Ge,fe,ve,Be,Oe,dt,wt,jt,Tt){if(W===Pr){T===!0&&(ye(s.BLEND),T=!1);return}if(T===!1&&(ie(s.BLEND),T=!0),W!==Qv){if(W!==_||Tt!==P){if((x!==ns||C!==ns)&&(s.blendEquation(s.FUNC_ADD),x=ns,C=ns),Tt)switch(W){case $s:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $p:s.blendFunc(s.ONE,s.ONE);break;case qp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yp:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case $s:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $p:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case qp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yp:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}N=null,L=null,j=null,U=null,I.set(0,0,0),O=0,_=W,P=Tt}return}Be=Be||Ge,Oe=Oe||fe,dt=dt||ve,(Ge!==x||Be!==C)&&(s.blendEquationSeparate(Ie[Ge],Ie[Be]),x=Ge,C=Be),(fe!==N||ve!==L||Oe!==j||dt!==U)&&(s.blendFuncSeparate(Ne[fe],Ne[ve],Ne[Oe],Ne[dt]),N=fe,L=ve,j=Oe,U=dt),(wt.equals(I)===!1||jt!==O)&&(s.blendColor(wt.r,wt.g,wt.b,jt),I.copy(wt),O=jt),_=W,P=!1}function ae(W,Ge){W.side===ci?ye(s.CULL_FACE):ie(s.CULL_FACE);let fe=W.side===Gn;Ge&&(fe=!fe),Se(fe),W.blending===$s&&W.transparent===!1?z(Pr):z(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),u.setFunc(W.depthFunc),u.setTest(W.depthTest),u.setMask(W.depthWrite),c.setMask(W.colorWrite);const ve=W.stencilWrite;d.setTest(ve),ve&&(d.setMask(W.stencilWriteMask),d.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),d.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Ke(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):ye(s.SAMPLE_ALPHA_TO_COVERAGE)}function Se(W){b!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),b=W)}function Ee(W){W!==Kv?(ie(s.CULL_FACE),W!==H&&(W===Xp?s.cullFace(s.BACK):W===Zv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ye(s.CULL_FACE),H=W}function Me(W){W!==Y&&(le&&s.lineWidth(W),Y=W)}function Ke(W,Ge,fe){W?(ie(s.POLYGON_OFFSET_FILL),(K!==Ge||pe!==fe)&&(s.polygonOffset(Ge,fe),K=Ge,pe=fe)):ye(s.POLYGON_OFFSET_FILL)}function He(W){W?ie(s.SCISSOR_TEST):ye(s.SCISSOR_TEST)}function D(W){W===void 0&&(W=s.TEXTURE0+xe-1),te!==W&&(s.activeTexture(W),te=W)}function A(W,Ge,fe){fe===void 0&&(te===null?fe=s.TEXTURE0+xe-1:fe=te);let ve=ce[fe];ve===void 0&&(ve={type:void 0,texture:void 0},ce[fe]=ve),(ve.type!==W||ve.texture!==Ge)&&(te!==fe&&(s.activeTexture(fe),te=fe),s.bindTexture(W,Ge||Re[W]),ve.type=W,ve.texture=Ge)}function q(){const W=ce[te];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function de(){try{s.compressedTexImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _e(){try{s.compressedTexImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ge(){try{s.texSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ze(){try{s.texSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ue(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function je(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function gt(){try{s.texStorage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pe(){try{s.texStorage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $e(){try{s.texImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{s.texImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ot(W){ze.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),ze.copy(W))}function Ye(W){ee.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),ee.copy(W))}function xt(W,Ge){let fe=m.get(Ge);fe===void 0&&(fe=new WeakMap,m.set(Ge,fe));let ve=fe.get(W);ve===void 0&&(ve=s.getUniformBlockIndex(Ge,W.name),fe.set(W,ve))}function ut(W,Ge){const ve=m.get(Ge).get(W);h.get(Ge)!==ve&&(s.uniformBlockBinding(Ge,ve,W.__bindingPointIndex),h.set(Ge,ve))}function Ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),g={},te=null,ce={},v={},y=new WeakMap,M=[],w=null,T=!1,_=null,x=null,N=null,L=null,C=null,j=null,U=null,I=new bt(0,0,0),O=0,P=!1,b=null,H=null,Y=null,K=null,pe=null,ze.set(0,0,s.canvas.width,s.canvas.height),ee.set(0,0,s.canvas.width,s.canvas.height),c.reset(),u.reset(),d.reset()}return{buffers:{color:c,depth:u,stencil:d},enable:ie,disable:ye,bindFramebuffer:me,drawBuffers:be,useProgram:Fe,setBlending:z,setMaterial:ae,setFlipSided:Se,setCullFace:Ee,setLineWidth:Me,setPolygonOffset:Ke,setScissorTest:He,activeTexture:D,bindTexture:A,unbindTexture:q,compressedTexImage2D:de,compressedTexImage3D:_e,texImage2D:$e,texImage3D:at,updateUBOMapping:xt,uniformBlockBinding:ut,texStorage2D:gt,texStorage3D:Pe,texSubImage2D:ge,texSubImage3D:Ze,compressedTexSubImage2D:Ue,compressedTexSubImage3D:je,scissor:ot,viewport:Ye,reset:Ct}}function Gm(s,e,n,r){const o=kE(r);switch(n){case j0:return s*e;case X0:return s*e;case $0:return s*e*2;case q0:return s*e/o.components*o.byteLength;case ef:return s*e/o.components*o.byteLength;case Y0:return s*e*2/o.components*o.byteLength;case tf:return s*e*2/o.components*o.byteLength;case W0:return s*e*3/o.components*o.byteLength;case Mi:return s*e*4/o.components*o.byteLength;case nf:return s*e*4/o.components*o.byteLength;case bl:case Cl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Rl:case Pl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Sd:case Ed:return Math.max(s,16)*Math.max(e,8)/4;case yd:case Md:return Math.max(s,8)*Math.max(e,8)/2;case wd:case Td:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ad:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Cd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Rd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Pd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Nd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ld:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Dd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Id:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ud:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case kd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Od:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case zd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Bd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Nl:case Hd:case Vd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case K0:case Gd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case jd:case Wd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function kE(s){switch(s){case er:case H0:return{byteLength:1,components:1};case qa:case V0:case Ka:return{byteLength:2,components:1};case Qd:case Jd:return{byteLength:2,components:4};case ss:case Zd:case Zi:return{byteLength:4,components:1};case G0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function OE(s,e,n,r,o,c,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Et,g=new WeakMap;let v;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(D,A){return M?new OffscreenCanvas(D,A):Ya("canvas")}function T(D,A,q){let de=1;const _e=He(D);if((_e.width>q||_e.height>q)&&(de=q/Math.max(_e.width,_e.height)),de<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ge=Math.floor(de*_e.width),Ze=Math.floor(de*_e.height);v===void 0&&(v=w(ge,Ze));const Ue=A?w(ge,Ze):v;return Ue.width=ge,Ue.height=Ze,Ue.getContext("2d").drawImage(D,0,0,ge,Ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+ge+"x"+Ze+")."),Ue}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),D;return D}function _(D){return D.generateMipmaps}function x(D){s.generateMipmap(D)}function N(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function L(D,A,q,de,_e=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ge=A;if(A===s.RED&&(q===s.FLOAT&&(ge=s.R32F),q===s.HALF_FLOAT&&(ge=s.R16F),q===s.UNSIGNED_BYTE&&(ge=s.R8)),A===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(ge=s.R8UI),q===s.UNSIGNED_SHORT&&(ge=s.R16UI),q===s.UNSIGNED_INT&&(ge=s.R32UI),q===s.BYTE&&(ge=s.R8I),q===s.SHORT&&(ge=s.R16I),q===s.INT&&(ge=s.R32I)),A===s.RG&&(q===s.FLOAT&&(ge=s.RG32F),q===s.HALF_FLOAT&&(ge=s.RG16F),q===s.UNSIGNED_BYTE&&(ge=s.RG8)),A===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(ge=s.RG8UI),q===s.UNSIGNED_SHORT&&(ge=s.RG16UI),q===s.UNSIGNED_INT&&(ge=s.RG32UI),q===s.BYTE&&(ge=s.RG8I),q===s.SHORT&&(ge=s.RG16I),q===s.INT&&(ge=s.RG32I)),A===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(ge=s.RGB8UI),q===s.UNSIGNED_SHORT&&(ge=s.RGB16UI),q===s.UNSIGNED_INT&&(ge=s.RGB32UI),q===s.BYTE&&(ge=s.RGB8I),q===s.SHORT&&(ge=s.RGB16I),q===s.INT&&(ge=s.RGB32I)),A===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(ge=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(ge=s.RGBA16UI),q===s.UNSIGNED_INT&&(ge=s.RGBA32UI),q===s.BYTE&&(ge=s.RGBA8I),q===s.SHORT&&(ge=s.RGBA16I),q===s.INT&&(ge=s.RGBA32I)),A===s.RGB&&q===s.UNSIGNED_INT_5_9_9_9_REV&&(ge=s.RGB9_E5),A===s.RGBA){const Ze=_e?Hl:Lt.getTransfer(de);q===s.FLOAT&&(ge=s.RGBA32F),q===s.HALF_FLOAT&&(ge=s.RGBA16F),q===s.UNSIGNED_BYTE&&(ge=Ze===Ot?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(ge=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(ge=s.RGB5_A1)}return(ge===s.R16F||ge===s.R32F||ge===s.RG16F||ge===s.RG32F||ge===s.RGBA16F||ge===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function C(D,A){let q;return D?A===null||A===ss||A===ea?q=s.DEPTH24_STENCIL8:A===Zi?q=s.DEPTH32F_STENCIL8:A===qa&&(q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ss||A===ea?q=s.DEPTH_COMPONENT24:A===Zi?q=s.DEPTH_COMPONENT32F:A===qa&&(q=s.DEPTH_COMPONENT16),q}function j(D,A){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ei&&D.minFilter!==Ni?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function U(D){const A=D.target;A.removeEventListener("dispose",U),O(A),A.isVideoTexture&&g.delete(A)}function I(D){const A=D.target;A.removeEventListener("dispose",I),b(A)}function O(D){const A=r.get(D);if(A.__webglInit===void 0)return;const q=D.source,de=y.get(q);if(de){const _e=de[A.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&P(D),Object.keys(de).length===0&&y.delete(q)}r.remove(D)}function P(D){const A=r.get(D);s.deleteTexture(A.__webglTexture);const q=D.source,de=y.get(q);delete de[A.__cacheKey],u.memory.textures--}function b(D){const A=r.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),r.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(A.__webglFramebuffer[de]))for(let _e=0;_e<A.__webglFramebuffer[de].length;_e++)s.deleteFramebuffer(A.__webglFramebuffer[de][_e]);else s.deleteFramebuffer(A.__webglFramebuffer[de]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[de])}else{if(Array.isArray(A.__webglFramebuffer))for(let de=0;de<A.__webglFramebuffer.length;de++)s.deleteFramebuffer(A.__webglFramebuffer[de]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let de=0;de<A.__webglColorRenderbuffer.length;de++)A.__webglColorRenderbuffer[de]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[de]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const q=D.textures;for(let de=0,_e=q.length;de<_e;de++){const ge=r.get(q[de]);ge.__webglTexture&&(s.deleteTexture(ge.__webglTexture),u.memory.textures--),r.remove(q[de])}r.remove(D)}let H=0;function Y(){H=0}function K(){const D=H;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),H+=1,D}function pe(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function xe(D,A){const q=r.get(D);if(D.isVideoTexture&&Me(D),D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){const de=D.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(q,D,A);return}}n.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+A)}function le(D,A){const q=r.get(D);if(D.version>0&&q.__version!==D.version){ee(q,D,A);return}n.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+A)}function ue(D,A){const q=r.get(D);if(D.version>0&&q.__version!==D.version){ee(q,D,A);return}n.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+A)}function B(D,A){const q=r.get(D);if(D.version>0&&q.__version!==D.version){he(q,D,A);return}n.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+A)}const te={[vd]:s.REPEAT,[Ki]:s.CLAMP_TO_EDGE,[_d]:s.MIRRORED_REPEAT},ce={[Ei]:s.NEAREST,[T_]:s.NEAREST_MIPMAP_NEAREST,[rl]:s.NEAREST_MIPMAP_LINEAR,[Ni]:s.LINEAR,[Cu]:s.LINEAR_MIPMAP_NEAREST,[rs]:s.LINEAR_MIPMAP_LINEAR},k={[R_]:s.NEVER,[U_]:s.ALWAYS,[P_]:s.LESS,[Q0]:s.LEQUAL,[N_]:s.EQUAL,[I_]:s.GEQUAL,[L_]:s.GREATER,[D_]:s.NOTEQUAL};function se(D,A){if(A.type===Zi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ni||A.magFilter===Cu||A.magFilter===rl||A.magFilter===rs||A.minFilter===Ni||A.minFilter===Cu||A.minFilter===rl||A.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,te[A.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,te[A.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,te[A.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,ce[A.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,ce[A.minFilter]),A.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,k[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ei||A.minFilter!==rl&&A.minFilter!==rs||A.type===Zi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function ze(D,A){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",U));const de=A.source;let _e=y.get(de);_e===void 0&&(_e={},y.set(de,_e));const ge=pe(A);if(ge!==D.__cacheKey){_e[ge]===void 0&&(_e[ge]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,q=!0),_e[ge].usedTimes++;const Ze=_e[D.__cacheKey];Ze!==void 0&&(_e[D.__cacheKey].usedTimes--,Ze.usedTimes===0&&P(A)),D.__cacheKey=ge,D.__webglTexture=_e[ge].texture}return q}function ee(D,A,q){let de=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(de=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(de=s.TEXTURE_3D);const _e=ze(D,A),ge=A.source;n.bindTexture(de,D.__webglTexture,s.TEXTURE0+q);const Ze=r.get(ge);if(ge.version!==Ze.__version||_e===!0){n.activeTexture(s.TEXTURE0+q);const Ue=Lt.getPrimaries(Lt.workingColorSpace),je=A.colorSpace===Rr?null:Lt.getPrimaries(A.colorSpace),gt=A.colorSpace===Rr||Ue===je?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Pe=T(A.image,!1,o.maxTextureSize);Pe=Ke(A,Pe);const $e=c.convert(A.format,A.colorSpace),at=c.convert(A.type);let ot=L(A.internalFormat,$e,at,A.colorSpace,A.isVideoTexture);se(de,A);let Ye;const xt=A.mipmaps,ut=A.isVideoTexture!==!0,Ct=Ze.__version===void 0||_e===!0,W=ge.dataReady,Ge=j(A,Pe);if(A.isDepthTexture)ot=C(A.format===ta,A.type),Ct&&(ut?n.texStorage2D(s.TEXTURE_2D,1,ot,Pe.width,Pe.height):n.texImage2D(s.TEXTURE_2D,0,ot,Pe.width,Pe.height,0,$e,at,null));else if(A.isDataTexture)if(xt.length>0){ut&&Ct&&n.texStorage2D(s.TEXTURE_2D,Ge,ot,xt[0].width,xt[0].height);for(let fe=0,ve=xt.length;fe<ve;fe++)Ye=xt[fe],ut?W&&n.texSubImage2D(s.TEXTURE_2D,fe,0,0,Ye.width,Ye.height,$e,at,Ye.data):n.texImage2D(s.TEXTURE_2D,fe,ot,Ye.width,Ye.height,0,$e,at,Ye.data);A.generateMipmaps=!1}else ut?(Ct&&n.texStorage2D(s.TEXTURE_2D,Ge,ot,Pe.width,Pe.height),W&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe.width,Pe.height,$e,at,Pe.data)):n.texImage2D(s.TEXTURE_2D,0,ot,Pe.width,Pe.height,0,$e,at,Pe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ut&&Ct&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,ot,xt[0].width,xt[0].height,Pe.depth);for(let fe=0,ve=xt.length;fe<ve;fe++)if(Ye=xt[fe],A.format!==Mi)if($e!==null)if(ut){if(W)if(A.layerUpdates.size>0){const Be=Gm(Ye.width,Ye.height,A.format,A.type);for(const Oe of A.layerUpdates){const dt=Ye.data.subarray(Oe*Be/Ye.data.BYTES_PER_ELEMENT,(Oe+1)*Be/Ye.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,Oe,Ye.width,Ye.height,1,$e,dt)}A.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,Ye.width,Ye.height,Pe.depth,$e,Ye.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,fe,ot,Ye.width,Ye.height,Pe.depth,0,Ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?W&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,Ye.width,Ye.height,Pe.depth,$e,at,Ye.data):n.texImage3D(s.TEXTURE_2D_ARRAY,fe,ot,Ye.width,Ye.height,Pe.depth,0,$e,at,Ye.data)}else{ut&&Ct&&n.texStorage2D(s.TEXTURE_2D,Ge,ot,xt[0].width,xt[0].height);for(let fe=0,ve=xt.length;fe<ve;fe++)Ye=xt[fe],A.format!==Mi?$e!==null?ut?W&&n.compressedTexSubImage2D(s.TEXTURE_2D,fe,0,0,Ye.width,Ye.height,$e,Ye.data):n.compressedTexImage2D(s.TEXTURE_2D,fe,ot,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?W&&n.texSubImage2D(s.TEXTURE_2D,fe,0,0,Ye.width,Ye.height,$e,at,Ye.data):n.texImage2D(s.TEXTURE_2D,fe,ot,Ye.width,Ye.height,0,$e,at,Ye.data)}else if(A.isDataArrayTexture)if(ut){if(Ct&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,ot,Pe.width,Pe.height,Pe.depth),W)if(A.layerUpdates.size>0){const fe=Gm(Pe.width,Pe.height,A.format,A.type);for(const ve of A.layerUpdates){const Be=Pe.data.subarray(ve*fe/Pe.data.BYTES_PER_ELEMENT,(ve+1)*fe/Pe.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ve,Pe.width,Pe.height,1,$e,at,Be)}A.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Pe.width,Pe.height,Pe.depth,$e,at,Pe.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,ot,Pe.width,Pe.height,Pe.depth,0,$e,at,Pe.data);else if(A.isData3DTexture)ut?(Ct&&n.texStorage3D(s.TEXTURE_3D,Ge,ot,Pe.width,Pe.height,Pe.depth),W&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Pe.width,Pe.height,Pe.depth,$e,at,Pe.data)):n.texImage3D(s.TEXTURE_3D,0,ot,Pe.width,Pe.height,Pe.depth,0,$e,at,Pe.data);else if(A.isFramebufferTexture){if(Ct)if(ut)n.texStorage2D(s.TEXTURE_2D,Ge,ot,Pe.width,Pe.height);else{let fe=Pe.width,ve=Pe.height;for(let Be=0;Be<Ge;Be++)n.texImage2D(s.TEXTURE_2D,Be,ot,fe,ve,0,$e,at,null),fe>>=1,ve>>=1}}else if(xt.length>0){if(ut&&Ct){const fe=He(xt[0]);n.texStorage2D(s.TEXTURE_2D,Ge,ot,fe.width,fe.height)}for(let fe=0,ve=xt.length;fe<ve;fe++)Ye=xt[fe],ut?W&&n.texSubImage2D(s.TEXTURE_2D,fe,0,0,$e,at,Ye):n.texImage2D(s.TEXTURE_2D,fe,ot,$e,at,Ye);A.generateMipmaps=!1}else if(ut){if(Ct){const fe=He(Pe);n.texStorage2D(s.TEXTURE_2D,Ge,ot,fe.width,fe.height)}W&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,$e,at,Pe)}else n.texImage2D(s.TEXTURE_2D,0,ot,$e,at,Pe);_(A)&&x(de),Ze.__version=ge.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function he(D,A,q){if(A.image.length!==6)return;const de=ze(D,A),_e=A.source;n.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+q);const ge=r.get(_e);if(_e.version!==ge.__version||de===!0){n.activeTexture(s.TEXTURE0+q);const Ze=Lt.getPrimaries(Lt.workingColorSpace),Ue=A.colorSpace===Rr?null:Lt.getPrimaries(A.colorSpace),je=A.colorSpace===Rr||Ze===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);const gt=A.isCompressedTexture||A.image[0].isCompressedTexture,Pe=A.image[0]&&A.image[0].isDataTexture,$e=[];for(let ve=0;ve<6;ve++)!gt&&!Pe?$e[ve]=T(A.image[ve],!0,o.maxCubemapSize):$e[ve]=Pe?A.image[ve].image:A.image[ve],$e[ve]=Ke(A,$e[ve]);const at=$e[0],ot=c.convert(A.format,A.colorSpace),Ye=c.convert(A.type),xt=L(A.internalFormat,ot,Ye,A.colorSpace),ut=A.isVideoTexture!==!0,Ct=ge.__version===void 0||de===!0,W=_e.dataReady;let Ge=j(A,at);se(s.TEXTURE_CUBE_MAP,A);let fe;if(gt){ut&&Ct&&n.texStorage2D(s.TEXTURE_CUBE_MAP,Ge,xt,at.width,at.height);for(let ve=0;ve<6;ve++){fe=$e[ve].mipmaps;for(let Be=0;Be<fe.length;Be++){const Oe=fe[Be];A.format!==Mi?ot!==null?ut?W&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be,0,0,Oe.width,Oe.height,ot,Oe.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be,xt,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?W&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be,0,0,Oe.width,Oe.height,ot,Ye,Oe.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be,xt,Oe.width,Oe.height,0,ot,Ye,Oe.data)}}}else{if(fe=A.mipmaps,ut&&Ct){fe.length>0&&Ge++;const ve=He($e[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,Ge,xt,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Pe){ut?W&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,$e[ve].width,$e[ve].height,ot,Ye,$e[ve].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,xt,$e[ve].width,$e[ve].height,0,ot,Ye,$e[ve].data);for(let Be=0;Be<fe.length;Be++){const dt=fe[Be].image[ve].image;ut?W&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be+1,0,0,dt.width,dt.height,ot,Ye,dt.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be+1,xt,dt.width,dt.height,0,ot,Ye,dt.data)}}else{ut?W&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ot,Ye,$e[ve]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,xt,ot,Ye,$e[ve]);for(let Be=0;Be<fe.length;Be++){const Oe=fe[Be];ut?W&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be+1,0,0,ot,Ye,Oe.image[ve]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be+1,xt,ot,Ye,Oe.image[ve])}}}_(A)&&x(s.TEXTURE_CUBE_MAP),ge.__version=_e.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Re(D,A,q,de,_e,ge){const Ze=c.convert(q.format,q.colorSpace),Ue=c.convert(q.type),je=L(q.internalFormat,Ze,Ue,q.colorSpace),gt=r.get(A),Pe=r.get(q);if(Pe.__renderTarget=A,!gt.__hasExternalTextures){const $e=Math.max(1,A.width>>ge),at=Math.max(1,A.height>>ge);_e===s.TEXTURE_3D||_e===s.TEXTURE_2D_ARRAY?n.texImage3D(_e,ge,je,$e,at,A.depth,0,Ze,Ue,null):n.texImage2D(_e,ge,je,$e,at,0,Ze,Ue,null)}n.bindFramebuffer(s.FRAMEBUFFER,D),Ee(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,_e,Pe.__webglTexture,0,Se(A)):(_e===s.TEXTURE_2D||_e>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,de,_e,Pe.__webglTexture,ge),n.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(D,A,q){if(s.bindRenderbuffer(s.RENDERBUFFER,D),A.depthBuffer){const de=A.depthTexture,_e=de&&de.isDepthTexture?de.type:null,ge=C(A.stencilBuffer,_e),Ze=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ue=Se(A);Ee(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ue,ge,A.width,A.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue,ge,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ge,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ze,s.RENDERBUFFER,D)}else{const de=A.textures;for(let _e=0;_e<de.length;_e++){const ge=de[_e],Ze=c.convert(ge.format,ge.colorSpace),Ue=c.convert(ge.type),je=L(ge.internalFormat,Ze,Ue,ge.colorSpace),gt=Se(A);q&&Ee(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,je,A.width,A.height):Ee(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,je,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,je,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ye(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const de=r.get(A.depthTexture);de.__renderTarget=A,(!de.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),xe(A.depthTexture,0);const _e=de.__webglTexture,ge=Se(A);if(A.depthTexture.format===qs)Ee(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0,ge):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0);else if(A.depthTexture.format===ta)Ee(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0,ge):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function me(D){const A=r.get(D),q=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const de=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),de){const _e=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,de.removeEventListener("dispose",_e)};de.addEventListener("dispose",_e),A.__depthDisposeCallback=_e}A.__boundDepthTexture=de}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");ye(A.__webglFramebuffer,D)}else if(q){A.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(n.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[de]),A.__webglDepthbuffer[de]===void 0)A.__webglDepthbuffer[de]=s.createRenderbuffer(),ie(A.__webglDepthbuffer[de],D,!1);else{const _e=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=A.__webglDepthbuffer[de];s.bindRenderbuffer(s.RENDERBUFFER,ge),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,ge)}}else if(n.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),ie(A.__webglDepthbuffer,D,!1);else{const de=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,_e)}n.bindFramebuffer(s.FRAMEBUFFER,null)}function be(D,A,q){const de=r.get(D);A!==void 0&&Re(de.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&me(D)}function Fe(D){const A=D.texture,q=r.get(D),de=r.get(A);D.addEventListener("dispose",I);const _e=D.textures,ge=D.isWebGLCubeRenderTarget===!0,Ze=_e.length>1;if(Ze||(de.__webglTexture===void 0&&(de.__webglTexture=s.createTexture()),de.__version=A.version,u.memory.textures++),ge){q.__webglFramebuffer=[];for(let Ue=0;Ue<6;Ue++)if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[Ue]=[];for(let je=0;je<A.mipmaps.length;je++)q.__webglFramebuffer[Ue][je]=s.createFramebuffer()}else q.__webglFramebuffer[Ue]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let Ue=0;Ue<A.mipmaps.length;Ue++)q.__webglFramebuffer[Ue]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(Ze)for(let Ue=0,je=_e.length;Ue<je;Ue++){const gt=r.get(_e[Ue]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),u.memory.textures++)}if(D.samples>0&&Ee(D)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Ue=0;Ue<_e.length;Ue++){const je=_e[Ue];q.__webglColorRenderbuffer[Ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[Ue]);const gt=c.convert(je.format,je.colorSpace),Pe=c.convert(je.type),$e=L(je.internalFormat,gt,Pe,je.colorSpace,D.isXRRenderTarget===!0),at=Se(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,at,$e,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,q.__webglColorRenderbuffer[Ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),ie(q.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ge){n.bindTexture(s.TEXTURE_CUBE_MAP,de.__webglTexture),se(s.TEXTURE_CUBE_MAP,A);for(let Ue=0;Ue<6;Ue++)if(A.mipmaps&&A.mipmaps.length>0)for(let je=0;je<A.mipmaps.length;je++)Re(q.__webglFramebuffer[Ue][je],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,je);else Re(q.__webglFramebuffer[Ue],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0);_(A)&&x(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ze){for(let Ue=0,je=_e.length;Ue<je;Ue++){const gt=_e[Ue],Pe=r.get(gt);n.bindTexture(s.TEXTURE_2D,Pe.__webglTexture),se(s.TEXTURE_2D,gt),Re(q.__webglFramebuffer,D,gt,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,0),_(gt)&&x(s.TEXTURE_2D)}n.unbindTexture()}else{let Ue=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ue=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Ue,de.__webglTexture),se(Ue,A),A.mipmaps&&A.mipmaps.length>0)for(let je=0;je<A.mipmaps.length;je++)Re(q.__webglFramebuffer[je],D,A,s.COLOR_ATTACHMENT0,Ue,je);else Re(q.__webglFramebuffer,D,A,s.COLOR_ATTACHMENT0,Ue,0);_(A)&&x(Ue),n.unbindTexture()}D.depthBuffer&&me(D)}function Ie(D){const A=D.textures;for(let q=0,de=A.length;q<de;q++){const _e=A[q];if(_(_e)){const ge=N(D),Ze=r.get(_e).__webglTexture;n.bindTexture(ge,Ze),x(ge),n.unbindTexture()}}}const Ne=[],z=[];function ae(D){if(D.samples>0){if(Ee(D)===!1){const A=D.textures,q=D.width,de=D.height;let _e=s.COLOR_BUFFER_BIT;const ge=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ze=r.get(D),Ue=A.length>1;if(Ue)for(let je=0;je<A.length;je++)n.bindFramebuffer(s.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+je,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,Ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+je,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let je=0;je<A.length;je++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(_e|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(_e|=s.STENCIL_BUFFER_BIT)),Ue){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ze.__webglColorRenderbuffer[je]);const gt=r.get(A[je]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,gt,0)}s.blitFramebuffer(0,0,q,de,0,0,q,de,_e,s.NEAREST),h===!0&&(Ne.length=0,z.length=0,Ne.push(s.COLOR_ATTACHMENT0+je),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Ne.push(ge),z.push(ge),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ne))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ue)for(let je=0;je<A.length;je++){n.bindFramebuffer(s.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+je,s.RENDERBUFFER,Ze.__webglColorRenderbuffer[je]);const gt=r.get(A[je]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,Ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+je,s.TEXTURE_2D,gt,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&h){const A=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Se(D){return Math.min(o.maxSamples,D.samples)}function Ee(D){const A=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Me(D){const A=u.render.frame;g.get(D)!==A&&(g.set(D,A),D.update())}function Ke(D,A){const q=D.colorSpace,de=D.format,_e=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==ia&&q!==Rr&&(Lt.getTransfer(q)===Ot?(de!==Mi||_e!==er)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}function He(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(m.width=D.naturalWidth||D.width,m.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(m.width=D.displayWidth,m.height=D.displayHeight):(m.width=D.width,m.height=D.height),m}this.allocateTextureUnit=K,this.resetTextureUnits=Y,this.setTexture2D=xe,this.setTexture2DArray=le,this.setTexture3D=ue,this.setTextureCube=B,this.rebindTextures=be,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Ee}function zE(s,e){function n(r,o=Rr){let c;const u=Lt.getTransfer(o);if(r===er)return s.UNSIGNED_BYTE;if(r===Qd)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Jd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===G0)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===H0)return s.BYTE;if(r===V0)return s.SHORT;if(r===qa)return s.UNSIGNED_SHORT;if(r===Zd)return s.INT;if(r===ss)return s.UNSIGNED_INT;if(r===Zi)return s.FLOAT;if(r===Ka)return s.HALF_FLOAT;if(r===j0)return s.ALPHA;if(r===W0)return s.RGB;if(r===Mi)return s.RGBA;if(r===X0)return s.LUMINANCE;if(r===$0)return s.LUMINANCE_ALPHA;if(r===qs)return s.DEPTH_COMPONENT;if(r===ta)return s.DEPTH_STENCIL;if(r===q0)return s.RED;if(r===ef)return s.RED_INTEGER;if(r===Y0)return s.RG;if(r===tf)return s.RG_INTEGER;if(r===nf)return s.RGBA_INTEGER;if(r===bl||r===Cl||r===Rl||r===Pl)if(u===Ot)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===bl)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Cl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Rl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Pl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===bl)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Cl)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Rl)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Pl)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===yd||r===Sd||r===Md||r===Ed)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===yd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Sd)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Md)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ed)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===wd||r===Td||r===Ad)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===wd||r===Td)return u===Ot?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Ad)return u===Ot?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===bd||r===Cd||r===Rd||r===Pd||r===Nd||r===Ld||r===Dd||r===Id||r===Ud||r===Fd||r===kd||r===Od||r===zd||r===Bd)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===bd)return u===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Cd)return u===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Rd)return u===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Pd)return u===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Nd)return u===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ld)return u===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Dd)return u===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Id)return u===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ud)return u===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Fd)return u===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===kd)return u===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Od)return u===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===zd)return u===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Bd)return u===Ot?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Nl||r===Hd||r===Vd)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Nl)return u===Ot?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Hd)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Vd)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===K0||r===Gd||r===jd||r===Wd)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Nl)return c.COMPRESSED_RED_RGTC1_EXT;if(r===Gd)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===jd)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Wd)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ea?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:n}}class BE extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ai extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const HE={type:"move"};class id{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const r of e.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,r){let o=null,c=null,u=null;const d=this._targetRay,h=this._grip,m=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(m&&e.hand){u=!0;for(const T of e.hand.values()){const _=n.getJointPose(T,r),x=this._getHandJoint(m,T);_!==null&&(x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius),x.visible=_!==null}const g=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],y=g.position.distanceTo(v.position),M=.02,w=.005;m.inputState.pinching&&y>M+w?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=M-w&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(c=n.getPose(e.gripSpace,r),c!==null&&(h.matrix.fromArray(c.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,c.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(c.linearVelocity)):h.hasLinearVelocity=!1,c.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(c.angularVelocity)):h.hasAngularVelocity=!1));d!==null&&(o=n.getPose(e.targetRaySpace,r),o===null&&c!==null&&(o=c),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(HE)))}return d!==null&&(d.visible=o!==null),h!==null&&(h.visible=c!==null),m!==null&&(m.visible=u!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const r=new ai;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[n.jointName]=r,e.add(r)}return e.joints[n.jointName]}}const VE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GE=`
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

}`;class jE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,r){if(this.texture===null){const o=new Dn,c=e.properties.get(o);c.__webglTexture=n.texture,(n.depthNear!=r.depthNear||n.depthFar!=r.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,r=new Dr({vertexShader:VE,fragmentShader:GE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new kt(new eo(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class WE extends ra{constructor(e,n){super();const r=this;let o=null,c=1,u=null,d="local-floor",h=1,m=null,g=null,v=null,y=null,M=null,w=null;const T=new jE,_=n.getContextAttributes();let x=null,N=null;const L=[],C=[],j=new Et;let U=null;const I=new li;I.viewport=new Zt;const O=new li;O.viewport=new Zt;const P=[I,O],b=new BE;let H=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let he=L[ee];return he===void 0&&(he=new id,L[ee]=he),he.getTargetRaySpace()},this.getControllerGrip=function(ee){let he=L[ee];return he===void 0&&(he=new id,L[ee]=he),he.getGripSpace()},this.getHand=function(ee){let he=L[ee];return he===void 0&&(he=new id,L[ee]=he),he.getHandSpace()};function K(ee){const he=C.indexOf(ee.inputSource);if(he===-1)return;const Re=L[he];Re!==void 0&&(Re.update(ee.inputSource,ee.frame,m||u),Re.dispatchEvent({type:ee.type,data:ee.inputSource}))}function pe(){o.removeEventListener("select",K),o.removeEventListener("selectstart",K),o.removeEventListener("selectend",K),o.removeEventListener("squeeze",K),o.removeEventListener("squeezestart",K),o.removeEventListener("squeezeend",K),o.removeEventListener("end",pe),o.removeEventListener("inputsourceschange",xe);for(let ee=0;ee<L.length;ee++){const he=C[ee];he!==null&&(C[ee]=null,L[ee].disconnect(he))}H=null,Y=null,T.reset(),e.setRenderTarget(x),M=null,y=null,v=null,o=null,N=null,ze.stop(),r.isPresenting=!1,e.setPixelRatio(U),e.setSize(j.width,j.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){c=ee,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){d=ee,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||u},this.setReferenceSpace=function(ee){m=ee},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return v},this.getFrame=function(){return w},this.getSession=function(){return o},this.setSession=async function(ee){if(o=ee,o!==null){if(x=e.getRenderTarget(),o.addEventListener("select",K),o.addEventListener("selectstart",K),o.addEventListener("selectend",K),o.addEventListener("squeeze",K),o.addEventListener("squeezestart",K),o.addEventListener("squeezeend",K),o.addEventListener("end",pe),o.addEventListener("inputsourceschange",xe),_.xrCompatible!==!0&&await n.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(j),o.renderState.layers===void 0){const he={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(o,n,he),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),N=new as(M.framebufferWidth,M.framebufferHeight,{format:Mi,type:er,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let he=null,Re=null,ie=null;_.depth&&(ie=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,he=_.stencil?ta:qs,Re=_.stencil?ea:ss);const ye={colorFormat:n.RGBA8,depthFormat:ie,scaleFactor:c};v=new XRWebGLBinding(o,n),y=v.createProjectionLayer(ye),o.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),N=new as(y.textureWidth,y.textureHeight,{format:Mi,type:er,depthTexture:new fg(y.textureWidth,y.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(h),m=null,u=await o.requestReferenceSpace(d),ze.setContext(o),ze.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function xe(ee){for(let he=0;he<ee.removed.length;he++){const Re=ee.removed[he],ie=C.indexOf(Re);ie>=0&&(C[ie]=null,L[ie].disconnect(Re))}for(let he=0;he<ee.added.length;he++){const Re=ee.added[he];let ie=C.indexOf(Re);if(ie===-1){for(let me=0;me<L.length;me++)if(me>=C.length){C.push(Re),ie=me;break}else if(C[me]===null){C[me]=Re,ie=me;break}if(ie===-1)break}const ye=L[ie];ye&&ye.connect(Re)}}const le=new J,ue=new J;function B(ee,he,Re){le.setFromMatrixPosition(he.matrixWorld),ue.setFromMatrixPosition(Re.matrixWorld);const ie=le.distanceTo(ue),ye=he.projectionMatrix.elements,me=Re.projectionMatrix.elements,be=ye[14]/(ye[10]-1),Fe=ye[14]/(ye[10]+1),Ie=(ye[9]+1)/ye[5],Ne=(ye[9]-1)/ye[5],z=(ye[8]-1)/ye[0],ae=(me[8]+1)/me[0],Se=be*z,Ee=be*ae,Me=ie/(-z+ae),Ke=Me*-z;if(he.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Ke),ee.translateZ(Me),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),ye[10]===-1)ee.projectionMatrix.copy(he.projectionMatrix),ee.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const He=be+Me,D=Fe+Me,A=Se-Ke,q=Ee+(ie-Ke),de=Ie*Fe/D*He,_e=Ne*Fe/D*He;ee.projectionMatrix.makePerspective(A,q,de,_e,He,D),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function te(ee,he){he===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(he.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(o===null)return;let he=ee.near,Re=ee.far;T.texture!==null&&(T.depthNear>0&&(he=T.depthNear),T.depthFar>0&&(Re=T.depthFar)),b.near=O.near=I.near=he,b.far=O.far=I.far=Re,(H!==b.near||Y!==b.far)&&(o.updateRenderState({depthNear:b.near,depthFar:b.far}),H=b.near,Y=b.far),I.layers.mask=ee.layers.mask|2,O.layers.mask=ee.layers.mask|4,b.layers.mask=I.layers.mask|O.layers.mask;const ie=ee.parent,ye=b.cameras;te(b,ie);for(let me=0;me<ye.length;me++)te(ye[me],ie);ye.length===2?B(b,I,O):b.projectionMatrix.copy(I.projectionMatrix),ce(ee,b,ie)};function ce(ee,he,Re){Re===null?ee.matrix.copy(he.matrixWorld):(ee.matrix.copy(Re.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(he.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(he.projectionMatrix),ee.projectionMatrixInverse.copy(he.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Xd*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(y===null&&M===null))return h},this.setFoveation=function(ee){h=ee,y!==null&&(y.fixedFoveation=ee),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=ee)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(b)};let k=null;function se(ee,he){if(g=he.getViewerPose(m||u),w=he,g!==null){const Re=g.views;M!==null&&(e.setRenderTargetFramebuffer(N,M.framebuffer),e.setRenderTarget(N));let ie=!1;Re.length!==b.cameras.length&&(b.cameras.length=0,ie=!0);for(let me=0;me<Re.length;me++){const be=Re[me];let Fe=null;if(M!==null)Fe=M.getViewport(be);else{const Ne=v.getViewSubImage(y,be);Fe=Ne.viewport,me===0&&(e.setRenderTargetTextures(N,Ne.colorTexture,y.ignoreDepthValues?void 0:Ne.depthStencilTexture),e.setRenderTarget(N))}let Ie=P[me];Ie===void 0&&(Ie=new li,Ie.layers.enable(me),Ie.viewport=new Zt,P[me]=Ie),Ie.matrix.fromArray(be.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(be.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),me===0&&(b.matrix.copy(Ie.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ie===!0&&b.cameras.push(Ie)}const ye=o.enabledFeatures;if(ye&&ye.includes("depth-sensing")){const me=v.getDepthInformation(Re[0]);me&&me.isValid&&me.texture&&T.init(e,me,o.renderState)}}for(let Re=0;Re<L.length;Re++){const ie=C[Re],ye=L[Re];ie!==null&&ye!==void 0&&ye.update(ie,he,m||u)}k&&k(ee,he),he.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:he}),w=null}const ze=new ug;ze.setAnimationLoop(se),this.setAnimationLoop=function(ee){k=ee},this.dispose=function(){}}}const Jr=new Di,XE=new Yt;function $E(s,e){function n(_,x){_.matrixAutoUpdate===!0&&_.updateMatrix(),x.value.copy(_.matrix)}function r(_,x){x.color.getRGB(_.fogColor.value,og(s)),x.isFog?(_.fogNear.value=x.near,_.fogFar.value=x.far):x.isFogExp2&&(_.fogDensity.value=x.density)}function o(_,x,N,L,C){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(_,x):x.isMeshToonMaterial?(c(_,x),v(_,x)):x.isMeshPhongMaterial?(c(_,x),g(_,x)):x.isMeshStandardMaterial?(c(_,x),y(_,x),x.isMeshPhysicalMaterial&&M(_,x,C)):x.isMeshMatcapMaterial?(c(_,x),w(_,x)):x.isMeshDepthMaterial?c(_,x):x.isMeshDistanceMaterial?(c(_,x),T(_,x)):x.isMeshNormalMaterial?c(_,x):x.isLineBasicMaterial?(u(_,x),x.isLineDashedMaterial&&d(_,x)):x.isPointsMaterial?h(_,x,N,L):x.isSpriteMaterial?m(_,x):x.isShadowMaterial?(_.color.value.copy(x.color),_.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(_,x){_.opacity.value=x.opacity,x.color&&_.diffuse.value.copy(x.color),x.emissive&&_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(_.map.value=x.map,n(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,n(x.alphaMap,_.alphaMapTransform)),x.bumpMap&&(_.bumpMap.value=x.bumpMap,n(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===Gn&&(_.bumpScale.value*=-1)),x.normalMap&&(_.normalMap.value=x.normalMap,n(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===Gn&&_.normalScale.value.negate()),x.displacementMap&&(_.displacementMap.value=x.displacementMap,n(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias),x.emissiveMap&&(_.emissiveMap.value=x.emissiveMap,n(x.emissiveMap,_.emissiveMapTransform)),x.specularMap&&(_.specularMap.value=x.specularMap,n(x.specularMap,_.specularMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest);const N=e.get(x),L=N.envMap,C=N.envMapRotation;L&&(_.envMap.value=L,Jr.copy(C),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),_.envMapRotation.value.setFromMatrix4(XE.makeRotationFromEuler(Jr)),_.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio),x.lightMap&&(_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,n(x.lightMap,_.lightMapTransform)),x.aoMap&&(_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,n(x.aoMap,_.aoMapTransform))}function u(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map&&(_.map.value=x.map,n(x.map,_.mapTransform))}function d(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function h(_,x,N,L){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*N,_.scale.value=L*.5,x.map&&(_.map.value=x.map,n(x.map,_.uvTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,n(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function m(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map&&(_.map.value=x.map,n(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,n(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function g(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,1e-4)}function v(_,x){x.gradientMap&&(_.gradientMap.value=x.gradientMap)}function y(_,x){_.metalness.value=x.metalness,x.metalnessMap&&(_.metalnessMap.value=x.metalnessMap,n(x.metalnessMap,_.metalnessMapTransform)),_.roughness.value=x.roughness,x.roughnessMap&&(_.roughnessMap.value=x.roughnessMap,n(x.roughnessMap,_.roughnessMapTransform)),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)}function M(_,x,N){_.ior.value=x.ior,x.sheen>0&&(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(_.sheenColorMap.value=x.sheenColorMap,n(x.sheenColorMap,_.sheenColorMapTransform)),x.sheenRoughnessMap&&(_.sheenRoughnessMap.value=x.sheenRoughnessMap,n(x.sheenRoughnessMap,_.sheenRoughnessMapTransform))),x.clearcoat>0&&(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(_.clearcoatMap.value=x.clearcoatMap,n(x.clearcoatMap,_.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,n(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(_.clearcoatNormalMap.value=x.clearcoatNormalMap,n(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Gn&&_.clearcoatNormalScale.value.negate())),x.dispersion>0&&(_.dispersion.value=x.dispersion),x.iridescence>0&&(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(_.iridescenceMap.value=x.iridescenceMap,n(x.iridescenceMap,_.iridescenceMapTransform)),x.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,n(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),x.transmission>0&&(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=N.texture,_.transmissionSamplerSize.value.set(N.width,N.height),x.transmissionMap&&(_.transmissionMap.value=x.transmissionMap,n(x.transmissionMap,_.transmissionMapTransform)),_.thickness.value=x.thickness,x.thicknessMap&&(_.thicknessMap.value=x.thicknessMap,n(x.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(_.anisotropyMap.value=x.anisotropyMap,n(x.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap&&(_.specularColorMap.value=x.specularColorMap,n(x.specularColorMap,_.specularColorMapTransform)),x.specularIntensityMap&&(_.specularIntensityMap.value=x.specularIntensityMap,n(x.specularIntensityMap,_.specularIntensityMapTransform))}function w(_,x){x.matcap&&(_.matcap.value=x.matcap)}function T(_,x){const N=e.get(x).light;_.referencePosition.value.setFromMatrixPosition(N.matrixWorld),_.nearDistance.value=N.shadow.camera.near,_.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function qE(s,e,n,r){let o={},c={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(N,L){const C=L.program;r.uniformBlockBinding(N,C)}function m(N,L){let C=o[N.id];C===void 0&&(w(N),C=g(N),o[N.id]=C,N.addEventListener("dispose",_));const j=L.program;r.updateUBOMapping(N,j);const U=e.render.frame;c[N.id]!==U&&(y(N),c[N.id]=U)}function g(N){const L=v();N.__bindingPointIndex=L;const C=s.createBuffer(),j=N.__size,U=N.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,j,U),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,L,C),C}function v(){for(let N=0;N<d;N++)if(u.indexOf(N)===-1)return u.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(N){const L=o[N.id],C=N.uniforms,j=N.__cache;s.bindBuffer(s.UNIFORM_BUFFER,L);for(let U=0,I=C.length;U<I;U++){const O=Array.isArray(C[U])?C[U]:[C[U]];for(let P=0,b=O.length;P<b;P++){const H=O[P];if(M(H,U,P,j)===!0){const Y=H.__offset,K=Array.isArray(H.value)?H.value:[H.value];let pe=0;for(let xe=0;xe<K.length;xe++){const le=K[xe],ue=T(le);typeof le=="number"||typeof le=="boolean"?(H.__data[0]=le,s.bufferSubData(s.UNIFORM_BUFFER,Y+pe,H.__data)):le.isMatrix3?(H.__data[0]=le.elements[0],H.__data[1]=le.elements[1],H.__data[2]=le.elements[2],H.__data[3]=0,H.__data[4]=le.elements[3],H.__data[5]=le.elements[4],H.__data[6]=le.elements[5],H.__data[7]=0,H.__data[8]=le.elements[6],H.__data[9]=le.elements[7],H.__data[10]=le.elements[8],H.__data[11]=0):(le.toArray(H.__data,pe),pe+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Y,H.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function M(N,L,C,j){const U=N.value,I=L+"_"+C;if(j[I]===void 0)return typeof U=="number"||typeof U=="boolean"?j[I]=U:j[I]=U.clone(),!0;{const O=j[I];if(typeof U=="number"||typeof U=="boolean"){if(O!==U)return j[I]=U,!0}else if(O.equals(U)===!1)return O.copy(U),!0}return!1}function w(N){const L=N.uniforms;let C=0;const j=16;for(let I=0,O=L.length;I<O;I++){const P=Array.isArray(L[I])?L[I]:[L[I]];for(let b=0,H=P.length;b<H;b++){const Y=P[b],K=Array.isArray(Y.value)?Y.value:[Y.value];for(let pe=0,xe=K.length;pe<xe;pe++){const le=K[pe],ue=T(le),B=C%j,te=B%ue.boundary,ce=B+te;C+=te,ce!==0&&j-ce<ue.storage&&(C+=j-ce),Y.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=C,C+=ue.storage}}}const U=C%j;return U>0&&(C+=j-U),N.__size=C,N.__cache={},this}function T(N){const L={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(L.boundary=4,L.storage=4):N.isVector2?(L.boundary=8,L.storage=8):N.isVector3||N.isColor?(L.boundary=16,L.storage=12):N.isVector4?(L.boundary=16,L.storage=16):N.isMatrix3?(L.boundary=48,L.storage=48):N.isMatrix4?(L.boundary=64,L.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),L}function _(N){const L=N.target;L.removeEventListener("dispose",_);const C=u.indexOf(L.__bindingPointIndex);u.splice(C,1),s.deleteBuffer(o[L.id]),delete o[L.id],delete c[L.id]}function x(){for(const N in o)s.deleteBuffer(o[N]);u=[],o={},c={}}return{bind:h,update:m,dispose:x}}class YE{constructor(e={}){const{canvas:n=k_(),context:r=null,depth:o=!0,stencil:c=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=u;const w=new Uint32Array(4),T=new Int32Array(4);let _=null,x=null;const N=[],L=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=oi,this.toneMapping=Nr,this.toneMappingExposure=1;const C=this;let j=!1,U=0,I=0,O=null,P=-1,b=null;const H=new Zt,Y=new Zt;let K=null;const pe=new bt(0);let xe=0,le=n.width,ue=n.height,B=1,te=null,ce=null;const k=new Zt(0,0,le,ue),se=new Zt(0,0,le,ue);let ze=!1;const ee=new rf;let he=!1,Re=!1;const ie=new Yt,ye=new Yt,me=new J,be=new Zt,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function Ne(){return O===null?B:1}let z=r;function ae(R,V){return n.getContext(R,V)}try{const R={alpha:!0,depth:o,stencil:c,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Kd}`),n.addEventListener("webglcontextlost",ve,!1),n.addEventListener("webglcontextrestored",Be,!1),n.addEventListener("webglcontextcreationerror",Oe,!1),z===null){const V="webgl2";if(z=ae(V,R),z===null)throw ae(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Se,Ee,Me,Ke,He,D,A,q,de,_e,ge,Ze,Ue,je,gt,Pe,$e,at,ot,Ye,xt,ut,Ct,W;function Ge(){Se=new eM(z),Se.init(),ut=new zE(z,Se),Ee=new qS(z,Se,e,ut),Me=new FE(z,Se),Ee.reverseDepthBuffer&&y&&Me.buffers.depth.setReversed(!0),Ke=new iM(z),He=new SE,D=new OE(z,Se,Me,He,Ee,ut,Ke),A=new KS(C),q=new JS(C),de=new uy(z),Ct=new XS(z,de),_e=new tM(z,de,Ke,Ct),ge=new sM(z,_e,de,Ke),ot=new rM(z,Ee,D),Pe=new YS(He),Ze=new yE(C,A,q,Se,Ee,Ct,Pe),Ue=new $E(C,He),je=new EE,gt=new RE(Se),at=new WS(C,A,q,Me,ge,M,h),$e=new IE(C,ge,Ee),W=new qE(z,Ke,Ee,Me),Ye=new $S(z,Se,Ke),xt=new nM(z,Se,Ke),Ke.programs=Ze.programs,C.capabilities=Ee,C.extensions=Se,C.properties=He,C.renderLists=je,C.shadowMap=$e,C.state=Me,C.info=Ke}Ge();const fe=new WE(C,z);this.xr=fe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const R=Se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R!==void 0&&(B=R,this.setSize(le,ue,!1))},this.getSize=function(R){return R.set(le,ue)},this.setSize=function(R,V,Z=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}le=R,ue=V,n.width=Math.floor(R*B),n.height=Math.floor(V*B),Z===!0&&(n.style.width=R+"px",n.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(le*B,ue*B).floor()},this.setDrawingBufferSize=function(R,V,Z){le=R,ue=V,B=Z,n.width=Math.floor(R*Z),n.height=Math.floor(V*Z),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(H)},this.getViewport=function(R){return R.copy(k)},this.setViewport=function(R,V,Z,ne){R.isVector4?k.set(R.x,R.y,R.z,R.w):k.set(R,V,Z,ne),Me.viewport(H.copy(k).multiplyScalar(B).round())},this.getScissor=function(R){return R.copy(se)},this.setScissor=function(R,V,Z,ne){R.isVector4?se.set(R.x,R.y,R.z,R.w):se.set(R,V,Z,ne),Me.scissor(Y.copy(se).multiplyScalar(B).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(R){Me.setScissorTest(ze=R)},this.setOpaqueSort=function(R){te=R},this.setTransparentSort=function(R){ce=R},this.getClearColor=function(R){return R.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(R=!0,V=!0,Z=!0){let ne=0;if(R){let $=!1;if(O!==null){const Ce=O.texture.format;$=Ce===nf||Ce===tf||Ce===ef}if($){const Ce=O.texture.type,De=Ce===er||Ce===ss||Ce===qa||Ce===ea||Ce===Qd||Ce===Jd,Xe=at.getClearColor(),Je=at.getClearAlpha(),ft=Xe.r,ht=Xe.g,it=Xe.b;De?(w[0]=ft,w[1]=ht,w[2]=it,w[3]=Je,z.clearBufferuiv(z.COLOR,0,w)):(T[0]=ft,T[1]=ht,T[2]=it,T[3]=Je,z.clearBufferiv(z.COLOR,0,T))}else ne|=z.COLOR_BUFFER_BIT}V&&(ne|=z.DEPTH_BUFFER_BIT),Z&&(ne|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ve,!1),n.removeEventListener("webglcontextrestored",Be,!1),n.removeEventListener("webglcontextcreationerror",Oe,!1),je.dispose(),gt.dispose(),He.dispose(),A.dispose(),q.dispose(),ge.dispose(),Ct.dispose(),W.dispose(),Ze.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",tr),fe.removeEventListener("sessionend",Zn),ui.stop()};function ve(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),j=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),j=!1;const R=Ke.autoReset,V=$e.enabled,Z=$e.autoUpdate,ne=$e.needsUpdate,$=$e.type;Ge(),Ke.autoReset=R,$e.enabled=V,$e.autoUpdate=Z,$e.needsUpdate=ne,$e.type=$}function Oe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function dt(R){const V=R.target;V.removeEventListener("dispose",dt),wt(V)}function wt(R){jt(R),He.remove(R)}function jt(R){const V=He.get(R).programs;V!==void 0&&(V.forEach(function(Z){Ze.releaseProgram(Z)}),R.isShaderMaterial&&Ze.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,Z,ne,$,Ce){V===null&&(V=Fe);const De=$.isMesh&&$.matrixWorld.determinant()<0,Xe=nt(R,V,Z,ne,$);Me.setMaterial(ne,De);let Je=Z.index,ft=1;if(ne.wireframe===!0){if(Je=_e.getWireframeAttribute(Z),Je===void 0)return;ft=2}const ht=Z.drawRange,it=Z.attributes.position;let yt=ht.start*ft,Pt=(ht.start+ht.count)*ft;Ce!==null&&(yt=Math.max(yt,Ce.start*ft),Pt=Math.min(Pt,(Ce.start+Ce.count)*ft)),Je!==null?(yt=Math.max(yt,0),Pt=Math.min(Pt,Je.count)):it!=null&&(yt=Math.max(yt,0),Pt=Math.min(Pt,it.count));const St=Pt-yt;if(St<0||St===1/0)return;Ct.setup($,ne,Xe,Z,Je);let rn,pt=Ye;if(Je!==null&&(rn=de.get(Je),pt=xt,pt.setIndex(rn)),$.isMesh)ne.wireframe===!0?(Me.setLineWidth(ne.wireframeLinewidth*Ne()),pt.setMode(z.LINES)):pt.setMode(z.TRIANGLES);else if($.isLine){let et=ne.linewidth;et===void 0&&(et=1),Me.setLineWidth(et*Ne()),$.isLineSegments?pt.setMode(z.LINES):$.isLineLoop?pt.setMode(z.LINE_LOOP):pt.setMode(z.LINE_STRIP)}else $.isPoints?pt.setMode(z.POINTS):$.isSprite&&pt.setMode(z.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)pt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Se.get("WEBGL_multi_draw"))pt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const et=$._multiDrawStarts,Cn=$._multiDrawCounts,At=$._multiDrawCount,Qt=Je?de.get(Je).bytesPerElement:1,_n=He.get(ne).currentProgram.getUniforms();for(let Jt=0;Jt<At;Jt++)_n.setValue(z,"_gl_DrawID",Jt),pt.render(et[Jt]/Qt,Cn[Jt])}else if($.isInstancedMesh)pt.renderInstances(yt,St,$.count);else if(Z.isInstancedBufferGeometry){const et=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Cn=Math.min(Z.instanceCount,et);pt.renderInstances(yt,St,Cn)}else pt.render(yt,St)};function Tt(R,V,Z){R.transparent===!0&&R.side===ci&&R.forceSinglePass===!1?(R.side=Gn,R.needsUpdate=!0,nr(R,V,Z),R.side=Lr,R.needsUpdate=!0,nr(R,V,Z),R.side=ci):nr(R,V,Z)}this.compile=function(R,V,Z=null){Z===null&&(Z=R),x=gt.get(Z),x.init(V),L.push(x),Z.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(x.pushLight($),$.castShadow&&x.pushShadow($))}),R!==Z&&R.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(x.pushLight($),$.castShadow&&x.pushShadow($))}),x.setupLights();const ne=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Ce=$.material;if(Ce)if(Array.isArray(Ce))for(let De=0;De<Ce.length;De++){const Xe=Ce[De];Tt(Xe,Z,$),ne.add(Xe)}else Tt(Ce,Z,$),ne.add(Ce)}),L.pop(),x=null,ne},this.compileAsync=function(R,V,Z=null){const ne=this.compile(R,V,Z);return new Promise($=>{function Ce(){if(ne.forEach(function(De){He.get(De).currentProgram.isReady()&&ne.delete(De)}),ne.size===0){$(R);return}setTimeout(Ce,10)}Se.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let vn=null;function hn(R){vn&&vn(R)}function tr(){ui.stop()}function Zn(){ui.start()}const ui=new ug;ui.setAnimationLoop(hn),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(R){vn=R,fe.setAnimationLoop(R),R===null?ui.stop():ui.start()},fe.addEventListener("sessionstart",tr),fe.addEventListener("sessionend",Zn),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(V),V=fe.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,V,O),x=gt.get(R,L.length),x.init(V),L.push(x),ye.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ee.setFromProjectionMatrix(ye),Re=this.localClippingEnabled,he=Pe.init(this.clippingPlanes,Re),_=je.get(R,N.length),_.init(),N.push(_),fe.enabled===!0&&fe.isPresenting===!0){const Ce=C.xr.getDepthSensingMesh();Ce!==null&&di(Ce,V,-1/0,C.sortObjects)}di(R,V,0,C.sortObjects),_.finish(),C.sortObjects===!0&&_.sort(te,ce),Ie=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Ie&&at.addToRenderList(_,R),this.info.render.frame++,he===!0&&Pe.beginShadows();const Z=x.state.shadowsArray;$e.render(Z,R,V),he===!0&&Pe.endShadows(),this.info.autoReset===!0&&this.info.reset();const ne=_.opaque,$=_.transmissive;if(x.setupLights(),V.isArrayCamera){const Ce=V.cameras;if($.length>0)for(let De=0,Xe=Ce.length;De<Xe;De++){const Je=Ce[De];Ui(ne,$,R,Je)}Ie&&at.render(R);for(let De=0,Xe=Ce.length;De<Xe;De++){const Je=Ce[De];Ii(_,R,Je,Je.viewport)}}else $.length>0&&Ui(ne,$,R,V),Ie&&at.render(R),Ii(_,R,V);O!==null&&(D.updateMultisampleRenderTarget(O),D.updateRenderTargetMipmap(O)),R.isScene===!0&&R.onAfterRender(C,R,V),Ct.resetDefaultState(),P=-1,b=null,L.pop(),L.length>0?(x=L[L.length-1],he===!0&&Pe.setGlobalState(C.clippingPlanes,x.state.camera)):x=null,N.pop(),N.length>0?_=N[N.length-1]:_=null};function di(R,V,Z,ne){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)x.pushLight(R),R.castShadow&&x.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ee.intersectsSprite(R)){ne&&be.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ye);const De=ge.update(R),Xe=R.material;Xe.visible&&_.push(R,De,Xe,Z,be.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ee.intersectsObject(R))){const De=ge.update(R),Xe=R.material;if(ne&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),be.copy(R.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),be.copy(De.boundingSphere.center)),be.applyMatrix4(R.matrixWorld).applyMatrix4(ye)),Array.isArray(Xe)){const Je=De.groups;for(let ft=0,ht=Je.length;ft<ht;ft++){const it=Je[ft],yt=Xe[it.materialIndex];yt&&yt.visible&&_.push(R,De,yt,Z,be.z,it)}}else Xe.visible&&_.push(R,De,Xe,Z,be.z,null)}}const Ce=R.children;for(let De=0,Xe=Ce.length;De<Xe;De++)di(Ce[De],V,Z,ne)}function Ii(R,V,Z,ne){const $=R.opaque,Ce=R.transmissive,De=R.transparent;x.setupLightsView(Z),he===!0&&Pe.setGlobalState(C.clippingPlanes,Z),ne&&Me.viewport(H.copy(ne)),$.length>0&&wi($,V,Z),Ce.length>0&&wi(Ce,V,Z),De.length>0&&wi(De,V,Z),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Ui(R,V,Z,ne){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ne.id]===void 0&&(x.state.transmissionRenderTarget[ne.id]=new as(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float")?Ka:er,minFilter:rs,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace}));const Ce=x.state.transmissionRenderTarget[ne.id],De=ne.viewport||H;Ce.setSize(De.z,De.w);const Xe=C.getRenderTarget();C.setRenderTarget(Ce),C.getClearColor(pe),xe=C.getClearAlpha(),xe<1&&C.setClearColor(16777215,.5),C.clear(),Ie&&at.render(Z);const Je=C.toneMapping;C.toneMapping=Nr;const ft=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),x.setupLightsView(ne),he===!0&&Pe.setGlobalState(C.clippingPlanes,ne),wi(R,Z,ne),D.updateMultisampleRenderTarget(Ce),D.updateRenderTargetMipmap(Ce),Se.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let it=0,yt=V.length;it<yt;it++){const Pt=V[it],St=Pt.object,rn=Pt.geometry,pt=Pt.material,et=Pt.group;if(pt.side===ci&&St.layers.test(ne.layers)){const Cn=pt.side;pt.side=Gn,pt.needsUpdate=!0,ls(St,Z,ne,rn,pt,et),pt.side=Cn,pt.needsUpdate=!0,ht=!0}}ht===!0&&(D.updateMultisampleRenderTarget(Ce),D.updateRenderTargetMipmap(Ce))}C.setRenderTarget(Xe),C.setClearColor(pe,xe),ft!==void 0&&(ne.viewport=ft),C.toneMapping=Je}function wi(R,V,Z){const ne=V.isScene===!0?V.overrideMaterial:null;for(let $=0,Ce=R.length;$<Ce;$++){const De=R[$],Xe=De.object,Je=De.geometry,ft=ne===null?De.material:ne,ht=De.group;Xe.layers.test(Z.layers)&&ls(Xe,V,Z,Je,ft,ht)}}function ls(R,V,Z,ne,$,Ce){R.onBeforeRender(C,V,Z,ne,$,Ce),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(C,V,Z,ne,R,Ce),$.transparent===!0&&$.side===ci&&$.forceSinglePass===!1?($.side=Gn,$.needsUpdate=!0,C.renderBufferDirect(Z,V,ne,$,R,Ce),$.side=Lr,$.needsUpdate=!0,C.renderBufferDirect(Z,V,ne,$,R,Ce),$.side=ci):C.renderBufferDirect(Z,V,ne,$,R,Ce),R.onAfterRender(C,V,Z,ne,$,Ce)}function nr(R,V,Z){V.isScene!==!0&&(V=Fe);const ne=He.get(R),$=x.state.lights,Ce=x.state.shadowsArray,De=$.state.version,Xe=Ze.getParameters(R,$.state,Ce,V,Z),Je=Ze.getProgramCacheKey(Xe);let ft=ne.programs;ne.environment=R.isMeshStandardMaterial?V.environment:null,ne.fog=V.fog,ne.envMap=(R.isMeshStandardMaterial?q:A).get(R.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,ft===void 0&&(R.addEventListener("dispose",dt),ft=new Map,ne.programs=ft);let ht=ft.get(Je);if(ht!==void 0){if(ne.currentProgram===ht&&ne.lightsStateVersion===De)return Ve(R,Xe),ht}else Xe.uniforms=Ze.getUniforms(R),R.onBeforeCompile(Xe,C),ht=Ze.acquireProgram(Xe,Je),ft.set(Je,ht),ne.uniforms=Xe.uniforms;const it=ne.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(it.clippingPlanes=Pe.uniform),Ve(R,Xe),ne.needsLights=pn(R),ne.lightsStateVersion=De,ne.needsLights&&(it.ambientLightColor.value=$.state.ambient,it.lightProbe.value=$.state.probe,it.directionalLights.value=$.state.directional,it.directionalLightShadows.value=$.state.directionalShadow,it.spotLights.value=$.state.spot,it.spotLightShadows.value=$.state.spotShadow,it.rectAreaLights.value=$.state.rectArea,it.ltc_1.value=$.state.rectAreaLTC1,it.ltc_2.value=$.state.rectAreaLTC2,it.pointLights.value=$.state.point,it.pointLightShadows.value=$.state.pointShadow,it.hemisphereLights.value=$.state.hemi,it.directionalShadowMap.value=$.state.directionalShadowMap,it.directionalShadowMatrix.value=$.state.directionalShadowMatrix,it.spotShadowMap.value=$.state.spotShadowMap,it.spotLightMatrix.value=$.state.spotLightMatrix,it.spotLightMap.value=$.state.spotLightMap,it.pointShadowMap.value=$.state.pointShadowMap,it.pointShadowMatrix.value=$.state.pointShadowMatrix),ne.currentProgram=ht,ne.uniformsList=null,ht}function Ir(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=Ll.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Ve(R,V){const Z=He.get(R);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function nt(R,V,Z,ne,$){V.isScene!==!0&&(V=Fe),D.resetTextureUnits();const Ce=V.fog,De=ne.isMeshStandardMaterial?V.environment:null,Xe=O===null?C.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ia,Je=(ne.isMeshStandardMaterial?q:A).get(ne.envMap||De),ft=ne.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ht=!!Z.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),it=!!Z.morphAttributes.position,yt=!!Z.morphAttributes.normal,Pt=!!Z.morphAttributes.color;let St=Nr;ne.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(St=C.toneMapping);const rn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,pt=rn!==void 0?rn.length:0,et=He.get(ne),Cn=x.state.lights;if(he===!0&&(Re===!0||R!==b)){const Xt=R===b&&ne.id===P;Pe.setState(ne,R,Xt)}let At=!1;ne.version===et.__version?(et.needsLights&&et.lightsStateVersion!==Cn.state.version||et.outputColorSpace!==Xe||$.isBatchedMesh&&et.batching===!1||!$.isBatchedMesh&&et.batching===!0||$.isBatchedMesh&&et.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&et.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&et.instancing===!1||!$.isInstancedMesh&&et.instancing===!0||$.isSkinnedMesh&&et.skinning===!1||!$.isSkinnedMesh&&et.skinning===!0||$.isInstancedMesh&&et.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&et.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&et.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&et.instancingMorph===!1&&$.morphTexture!==null||et.envMap!==Je||ne.fog===!0&&et.fog!==Ce||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Pe.numPlanes||et.numIntersection!==Pe.numIntersection)||et.vertexAlphas!==ft||et.vertexTangents!==ht||et.morphTargets!==it||et.morphNormals!==yt||et.morphColors!==Pt||et.toneMapping!==St||et.morphTargetsCount!==pt)&&(At=!0):(At=!0,et.__version=ne.version);let Qt=et.currentProgram;At===!0&&(Qt=nr(ne,V,$));let _n=!1,Jt=!1,Qn=!1;const It=Qt.getUniforms(),zt=et.uniforms;if(Me.useProgram(Qt.program)&&(_n=!0,Jt=!0,Qn=!0),ne.id!==P&&(P=ne.id,Jt=!0),_n||b!==R){Me.buffers.depth.getReversed()?(ie.copy(R.projectionMatrix),z_(ie),B_(ie),It.setValue(z,"projectionMatrix",ie)):It.setValue(z,"projectionMatrix",R.projectionMatrix),It.setValue(z,"viewMatrix",R.matrixWorldInverse);const Rn=It.map.cameraPosition;Rn!==void 0&&Rn.setValue(z,me.setFromMatrixPosition(R.matrixWorld)),Ee.logarithmicDepthBuffer&&It.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&It.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Jt=!0,Qn=!0)}if($.isSkinnedMesh){It.setOptional(z,$,"bindMatrix"),It.setOptional(z,$,"bindMatrixInverse");const Xt=$.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),It.setValue(z,"boneTexture",Xt.boneTexture,D))}$.isBatchedMesh&&(It.setOptional(z,$,"batchingTexture"),It.setValue(z,"batchingTexture",$._matricesTexture,D),It.setOptional(z,$,"batchingIdTexture"),It.setValue(z,"batchingIdTexture",$._indirectTexture,D),It.setOptional(z,$,"batchingColorTexture"),$._colorsTexture!==null&&It.setValue(z,"batchingColorTexture",$._colorsTexture,D));const yn=Z.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&ot.update($,Z,Qt),(Jt||et.receiveShadow!==$.receiveShadow)&&(et.receiveShadow=$.receiveShadow,It.setValue(z,"receiveShadow",$.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(zt.envMap.value=Je,zt.flipEnvMap.value=Je.isCubeTexture&&Je.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&V.environment!==null&&(zt.envMapIntensity.value=V.environmentIntensity),Jt&&(It.setValue(z,"toneMappingExposure",C.toneMappingExposure),et.needsLights&&Rt(zt,Qn),Ce&&ne.fog===!0&&Ue.refreshFogUniforms(zt,Ce),Ue.refreshMaterialUniforms(zt,ne,B,ue,x.state.transmissionRenderTarget[R.id]),Ll.upload(z,Ir(et),zt,D)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Ll.upload(z,Ir(et),zt,D),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&It.setValue(z,"center",$.center),It.setValue(z,"modelViewMatrix",$.modelViewMatrix),It.setValue(z,"normalMatrix",$.normalMatrix),It.setValue(z,"modelMatrix",$.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const Xt=ne.uniformsGroups;for(let Rn=0,In=Xt.length;Rn<In;Rn++){const to=Xt[Rn];W.update(to,Qt),W.bind(to,Qt)}}return Qt}function Rt(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function pn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(R,V,Z){He.get(R.texture).__webglTexture=V,He.get(R.depthTexture).__webglTexture=Z;const ne=He.get(R);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=Z===void 0,ne.__autoAllocateDepthBuffer||Se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,V){const Z=He.get(R);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,Z=0){O=R,U=V,I=Z;let ne=!0,$=null,Ce=!1,De=!1;if(R){const Je=He.get(R);if(Je.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(z.FRAMEBUFFER,null),ne=!1;else if(Je.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(Je.__hasExternalTextures)D.rebindTextures(R,He.get(R.texture).__webglTexture,He.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const it=R.depthTexture;if(Je.__boundDepthTexture!==it){if(it!==null&&He.has(it)&&(R.width!==it.image.width||R.height!==it.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}const ft=R.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(De=!0);const ht=He.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ht[V])?$=ht[V][Z]:$=ht[V],Ce=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?$=He.get(R).__webglMultisampledFramebuffer:Array.isArray(ht)?$=ht[Z]:$=ht,H.copy(R.viewport),Y.copy(R.scissor),K=R.scissorTest}else H.copy(k).multiplyScalar(B).floor(),Y.copy(se).multiplyScalar(B).floor(),K=ze;if(Me.bindFramebuffer(z.FRAMEBUFFER,$)&&ne&&Me.drawBuffers(R,$),Me.viewport(H),Me.scissor(Y),Me.setScissorTest(K),Ce){const Je=He.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,Je.__webglTexture,Z)}else if(De){const Je=He.get(R.texture),ft=V||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Je.__webglTexture,Z||0,ft)}P=-1},this.readRenderTargetPixels=function(R,V,Z,ne,$,Ce,De){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=He.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(Xe=Xe[De]),Xe){Me.bindFramebuffer(z.FRAMEBUFFER,Xe);try{const Je=R.texture,ft=Je.format,ht=Je.type;if(!Ee.textureFormatReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-ne&&Z>=0&&Z<=R.height-$&&z.readPixels(V,Z,ne,$,ut.convert(ft),ut.convert(ht),Ce)}finally{const Je=O!==null?He.get(O).__webglFramebuffer:null;Me.bindFramebuffer(z.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(R,V,Z,ne,$,Ce,De){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=He.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(Xe=Xe[De]),Xe){const Je=R.texture,ft=Je.format,ht=Je.type;if(!Ee.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=R.width-ne&&Z>=0&&Z<=R.height-$){Me.bindFramebuffer(z.FRAMEBUFFER,Xe);const it=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,it),z.bufferData(z.PIXEL_PACK_BUFFER,Ce.byteLength,z.STREAM_READ),z.readPixels(V,Z,ne,$,ut.convert(ft),ut.convert(ht),0);const yt=O!==null?He.get(O).__webglFramebuffer:null;Me.bindFramebuffer(z.FRAMEBUFFER,yt);const Pt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await O_(z,Pt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,it),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ce),z.deleteBuffer(it),z.deleteSync(Pt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,V=null,Z=0){R.isTexture!==!0&&(Xa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,R=arguments[1]);const ne=Math.pow(2,-Z),$=Math.floor(R.image.width*ne),Ce=Math.floor(R.image.height*ne),De=V!==null?V.x:0,Xe=V!==null?V.y:0;D.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,De,Xe,$,Ce),Me.unbindTexture()},this.copyTextureToTexture=function(R,V,Z=null,ne=null,$=0){R.isTexture!==!0&&(Xa("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,R=arguments[1],V=arguments[2],$=arguments[3]||0,Z=null);let Ce,De,Xe,Je,ft,ht,it,yt,Pt;const St=R.isCompressedTexture?R.mipmaps[$]:R.image;Z!==null?(Ce=Z.max.x-Z.min.x,De=Z.max.y-Z.min.y,Xe=Z.isBox3?Z.max.z-Z.min.z:1,Je=Z.min.x,ft=Z.min.y,ht=Z.isBox3?Z.min.z:0):(Ce=St.width,De=St.height,Xe=St.depth||1,Je=0,ft=0,ht=0),ne!==null?(it=ne.x,yt=ne.y,Pt=ne.z):(it=0,yt=0,Pt=0);const rn=ut.convert(V.format),pt=ut.convert(V.type);let et;V.isData3DTexture?(D.setTexture3D(V,0),et=z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(D.setTexture2DArray(V,0),et=z.TEXTURE_2D_ARRAY):(D.setTexture2D(V,0),et=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment);const Cn=z.getParameter(z.UNPACK_ROW_LENGTH),At=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Qt=z.getParameter(z.UNPACK_SKIP_PIXELS),_n=z.getParameter(z.UNPACK_SKIP_ROWS),Jt=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,St.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,St.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Je),z.pixelStorei(z.UNPACK_SKIP_ROWS,ft),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ht);const Qn=R.isDataArrayTexture||R.isData3DTexture,It=V.isDataArrayTexture||V.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const zt=He.get(R),yn=He.get(V),Xt=He.get(zt.__renderTarget),Rn=He.get(yn.__renderTarget);Me.bindFramebuffer(z.READ_FRAMEBUFFER,Xt.__webglFramebuffer),Me.bindFramebuffer(z.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer);for(let In=0;In<Xe;In++)Qn&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,He.get(R).__webglTexture,$,ht+In),R.isDepthTexture?(It&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,He.get(V).__webglTexture,$,Pt+In),z.blitFramebuffer(Je,ft,Ce,De,it,yt,Ce,De,z.DEPTH_BUFFER_BIT,z.NEAREST)):It?z.copyTexSubImage3D(et,$,it,yt,Pt+In,Je,ft,Ce,De):z.copyTexSubImage2D(et,$,it,yt,Pt+In,Je,ft,Ce,De);Me.bindFramebuffer(z.READ_FRAMEBUFFER,null),Me.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else It?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(et,$,it,yt,Pt,Ce,De,Xe,rn,pt,St.data):V.isCompressedArrayTexture?z.compressedTexSubImage3D(et,$,it,yt,Pt,Ce,De,Xe,rn,St.data):z.texSubImage3D(et,$,it,yt,Pt,Ce,De,Xe,rn,pt,St):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,$,it,yt,Ce,De,rn,pt,St.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,$,it,yt,St.width,St.height,rn,St.data):z.texSubImage2D(z.TEXTURE_2D,$,it,yt,Ce,De,rn,pt,St);z.pixelStorei(z.UNPACK_ROW_LENGTH,Cn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,At),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Qt),z.pixelStorei(z.UNPACK_SKIP_ROWS,_n),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Jt),$===0&&V.generateMipmaps&&z.generateMipmap(et),Me.unbindTexture()},this.copyTextureToTexture3D=function(R,V,Z=null,ne=null,$=0){return R.isTexture!==!0&&(Xa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,ne=arguments[1]||null,R=arguments[2],V=arguments[3],$=arguments[4]||0),Xa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,V,Z,ne,$)},this.initRenderTarget=function(R){He.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),Me.unbindTexture()},this.resetState=function(){U=0,I=0,O=null,Me.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=Lt._getDrawingBufferColorSpace(e),n.unpackColorSpace=Lt._getUnpackColorSpace()}}class KE extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Ul extends sa{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Fl=new J,kl=new J,jm=new Yt,Wa=new ng,Tl=new Vl,rd=new J,Wm=new J;class qd extends xn{constructor(e=new bn,n=new Ul){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[0];for(let o=1,c=n.count;o<c;o++)Fl.fromBufferAttribute(n,o-1),kl.fromBufferAttribute(n,o),r[o]=r[o-1],r[o]+=Fl.distanceTo(kl);e.setAttribute("lineDistance",new Ht(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const r=this.geometry,o=this.matrixWorld,c=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Tl.copy(r.boundingSphere),Tl.applyMatrix4(o),Tl.radius+=c,e.ray.intersectsSphere(Tl)===!1)return;jm.copy(o).invert(),Wa.copy(e.ray).applyMatrix4(jm);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,m=this.isLineSegments?2:1,g=r.index,y=r.attributes.position;if(g!==null){const M=Math.max(0,u.start),w=Math.min(g.count,u.start+u.count);for(let T=M,_=w-1;T<_;T+=m){const x=g.getX(T),N=g.getX(T+1),L=Al(this,e,Wa,h,x,N);L&&n.push(L)}if(this.isLineLoop){const T=g.getX(w-1),_=g.getX(M),x=Al(this,e,Wa,h,T,_);x&&n.push(x)}}else{const M=Math.max(0,u.start),w=Math.min(y.count,u.start+u.count);for(let T=M,_=w-1;T<_;T+=m){const x=Al(this,e,Wa,h,T,T+1);x&&n.push(x)}if(this.isLineLoop){const T=Al(this,e,Wa,h,w-1,M);T&&n.push(T)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const o=n[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const d=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function Al(s,e,n,r,o,c){const u=s.geometry.attributes.position;if(Fl.fromBufferAttribute(u,o),kl.fromBufferAttribute(u,c),n.distanceSqToSegment(Fl,kl,rd,Wm)>r)return;rd.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(rd);if(!(h<e.near||h>e.far))return{distance:h,point:Wm.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Xm=new J,$m=new J;class ZE extends qd{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[];for(let o=0,c=n.count;o<c;o+=2)Xm.fromBufferAttribute(n,o),$m.fromBufferAttribute(n,o+1),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+Xm.distanceTo($m);e.setAttribute("lineDistance",new Ht(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class af extends bn{constructor(e=1,n=32,r=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:r,thetaLength:o},n=Math.max(3,n);const c=[],u=[],d=[],h=[],m=new J,g=new Et;u.push(0,0,0),d.push(0,0,1),h.push(.5,.5);for(let v=0,y=3;v<=n;v++,y+=3){const M=r+v/n*o;m.x=e*Math.cos(M),m.y=e*Math.sin(M),u.push(m.x,m.y,m.z),d.push(0,0,1),g.x=(u[y]/e+1)/2,g.y=(u[y+1]/e+1)/2,h.push(g.x,g.y)}for(let v=1;v<=n;v++)c.push(v,v+1,0);this.setIndex(c),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new af(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Xs extends bn{constructor(e=1,n=1,r=1,o=32,c=1,u=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:r,radialSegments:o,heightSegments:c,openEnded:u,thetaStart:d,thetaLength:h};const m=this;o=Math.floor(o),c=Math.floor(c);const g=[],v=[],y=[],M=[];let w=0;const T=[],_=r/2;let x=0;N(),u===!1&&(e>0&&L(!0),n>0&&L(!1)),this.setIndex(g),this.setAttribute("position",new Ht(v,3)),this.setAttribute("normal",new Ht(y,3)),this.setAttribute("uv",new Ht(M,2));function N(){const C=new J,j=new J;let U=0;const I=(n-e)/r;for(let O=0;O<=c;O++){const P=[],b=O/c,H=b*(n-e)+e;for(let Y=0;Y<=o;Y++){const K=Y/o,pe=K*h+d,xe=Math.sin(pe),le=Math.cos(pe);j.x=H*xe,j.y=-b*r+_,j.z=H*le,v.push(j.x,j.y,j.z),C.set(xe,I,le).normalize(),y.push(C.x,C.y,C.z),M.push(K,1-b),P.push(w++)}T.push(P)}for(let O=0;O<o;O++)for(let P=0;P<c;P++){const b=T[P][O],H=T[P+1][O],Y=T[P+1][O+1],K=T[P][O+1];(e>0||P!==0)&&(g.push(b,H,K),U+=3),(n>0||P!==c-1)&&(g.push(H,Y,K),U+=3)}m.addGroup(x,U,0),x+=U}function L(C){const j=w,U=new Et,I=new J;let O=0;const P=C===!0?e:n,b=C===!0?1:-1;for(let Y=1;Y<=o;Y++)v.push(0,_*b,0),y.push(0,b,0),M.push(.5,.5),w++;const H=w;for(let Y=0;Y<=o;Y++){const pe=Y/o*h+d,xe=Math.cos(pe),le=Math.sin(pe);I.x=P*le,I.y=_*b,I.z=P*xe,v.push(I.x,I.y,I.z),y.push(0,b,0),U.x=xe*.5+.5,U.y=le*.5*b+.5,M.push(U.x,U.y),w++}for(let Y=0;Y<o;Y++){const K=j+Y,pe=H+Y;C===!0?g.push(pe,pe+1,K):g.push(pe+1,pe,K),O+=3}m.addGroup(x,O,C===!0?1:2),x+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class jl extends bn{constructor(e=[],n=[],r=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:r,detail:o};const c=[],u=[];d(o),m(r),g(),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(c.slice(),3)),this.setAttribute("uv",new Ht(u,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function d(N){const L=new J,C=new J,j=new J;for(let U=0;U<n.length;U+=3)M(n[U+0],L),M(n[U+1],C),M(n[U+2],j),h(L,C,j,N)}function h(N,L,C,j){const U=j+1,I=[];for(let O=0;O<=U;O++){I[O]=[];const P=N.clone().lerp(C,O/U),b=L.clone().lerp(C,O/U),H=U-O;for(let Y=0;Y<=H;Y++)Y===0&&O===U?I[O][Y]=P:I[O][Y]=P.clone().lerp(b,Y/H)}for(let O=0;O<U;O++)for(let P=0;P<2*(U-O)-1;P++){const b=Math.floor(P/2);P%2===0?(y(I[O][b+1]),y(I[O+1][b]),y(I[O][b])):(y(I[O][b+1]),y(I[O+1][b+1]),y(I[O+1][b]))}}function m(N){const L=new J;for(let C=0;C<c.length;C+=3)L.x=c[C+0],L.y=c[C+1],L.z=c[C+2],L.normalize().multiplyScalar(N),c[C+0]=L.x,c[C+1]=L.y,c[C+2]=L.z}function g(){const N=new J;for(let L=0;L<c.length;L+=3){N.x=c[L+0],N.y=c[L+1],N.z=c[L+2];const C=_(N)/2/Math.PI+.5,j=x(N)/Math.PI+.5;u.push(C,1-j)}w(),v()}function v(){for(let N=0;N<u.length;N+=6){const L=u[N+0],C=u[N+2],j=u[N+4],U=Math.max(L,C,j),I=Math.min(L,C,j);U>.9&&I<.1&&(L<.2&&(u[N+0]+=1),C<.2&&(u[N+2]+=1),j<.2&&(u[N+4]+=1))}}function y(N){c.push(N.x,N.y,N.z)}function M(N,L){const C=N*3;L.x=e[C+0],L.y=e[C+1],L.z=e[C+2]}function w(){const N=new J,L=new J,C=new J,j=new J,U=new Et,I=new Et,O=new Et;for(let P=0,b=0;P<c.length;P+=9,b+=6){N.set(c[P+0],c[P+1],c[P+2]),L.set(c[P+3],c[P+4],c[P+5]),C.set(c[P+6],c[P+7],c[P+8]),U.set(u[b+0],u[b+1]),I.set(u[b+2],u[b+3]),O.set(u[b+4],u[b+5]),j.copy(N).add(L).add(C).divideScalar(3);const H=_(j);T(U,b+0,N,H),T(I,b+2,L,H),T(O,b+4,C,H)}}function T(N,L,C,j){j<0&&N.x===1&&(u[L]=N.x-1),C.x===0&&C.z===0&&(u[L]=j/2/Math.PI+.5)}function _(N){return Math.atan2(N.z,-N.x)}function x(N){return Math.atan2(-N.y,Math.sqrt(N.x*N.x+N.z*N.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jl(e.vertices,e.indices,e.radius,e.details)}}class of extends jl{constructor(e=1,n=0){const r=(1+Math.sqrt(5))/2,o=1/r,c=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-r,0,-o,r,0,o,-r,0,o,r,-o,-r,0,-o,r,0,o,-r,0,o,r,0,-r,0,-o,r,0,-o,-r,0,o,r,0,o],u=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(c,u,e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new of(e.radius,e.detail)}}class lf extends jl{constructor(e=1,n=0){const r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,o,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new lf(e.radius,e.detail)}}class Ol extends bn{constructor(e=.5,n=1,r=32,o=1,c=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:r,phiSegments:o,thetaStart:c,thetaLength:u},r=Math.max(3,r),o=Math.max(1,o);const d=[],h=[],m=[],g=[];let v=e;const y=(n-e)/o,M=new J,w=new Et;for(let T=0;T<=o;T++){for(let _=0;_<=r;_++){const x=c+_/r*u;M.x=v*Math.cos(x),M.y=v*Math.sin(x),h.push(M.x,M.y,M.z),m.push(0,0,1),w.x=(M.x/n+1)/2,w.y=(M.y/n+1)/2,g.push(w.x,w.y)}v+=y}for(let T=0;T<o;T++){const _=T*(r+1);for(let x=0;x<r;x++){const N=x+_,L=N,C=N+r+1,j=N+r+2,U=N+1;d.push(L,C,U),d.push(C,j,U)}}this.setIndex(d),this.setAttribute("position",new Ht(h,3)),this.setAttribute("normal",new Ht(m,3)),this.setAttribute("uv",new Ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ol(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class zl extends bn{constructor(e=1,n=32,r=16,o=0,c=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:r,phiStart:o,phiLength:c,thetaStart:u,thetaLength:d},n=Math.max(3,Math.floor(n)),r=Math.max(2,Math.floor(r));const h=Math.min(u+d,Math.PI);let m=0;const g=[],v=new J,y=new J,M=[],w=[],T=[],_=[];for(let x=0;x<=r;x++){const N=[],L=x/r;let C=0;x===0&&u===0?C=.5/n:x===r&&h===Math.PI&&(C=-.5/n);for(let j=0;j<=n;j++){const U=j/n;v.x=-e*Math.cos(o+U*c)*Math.sin(u+L*d),v.y=e*Math.cos(u+L*d),v.z=e*Math.sin(o+U*c)*Math.sin(u+L*d),w.push(v.x,v.y,v.z),y.copy(v).normalize(),T.push(y.x,y.y,y.z),_.push(U+C,1-L),N.push(m++)}g.push(N)}for(let x=0;x<r;x++)for(let N=0;N<n;N++){const L=g[x][N+1],C=g[x][N],j=g[x+1][N],U=g[x+1][N+1];(x!==0||u>0)&&M.push(L,C,U),(x!==r-1||h<Math.PI)&&M.push(C,j,U)}this.setIndex(M),this.setAttribute("position",new Ht(w,3)),this.setAttribute("normal",new Ht(T,3)),this.setAttribute("uv",new Ht(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Kn extends sa{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Z0,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const qm={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class QE{constructor(e,n,r){const o=this;let c=!1,u=0,d=0,h;const m=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=r,this.itemStart=function(g){d++,c===!1&&o.onStart!==void 0&&o.onStart(g,u,d),c=!0},this.itemEnd=function(g){u++,o.onProgress!==void 0&&o.onProgress(g,u,d),u===d&&(c=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(g){o.onError!==void 0&&o.onError(g)},this.resolveURL=function(g){return h?h(g):g},this.setURLModifier=function(g){return h=g,this},this.addHandler=function(g,v){return m.push(g,v),this},this.removeHandler=function(g){const v=m.indexOf(g);return v!==-1&&m.splice(v,2),this},this.getHandler=function(g){for(let v=0,y=m.length;v<y;v+=2){const M=m[v],w=m[v+1];if(M.global&&(M.lastIndex=0),M.test(g))return w}return null}}}const JE=new QE;class cf{constructor(e){this.manager=e!==void 0?e:JE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){const r=this;return new Promise(function(o,c){r.load(e,o,n,c)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}cf.DEFAULT_MATERIAL_NAME="__DEFAULT";class ew extends cf{constructor(e){super(e)}load(e,n,r,o){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const c=this,u=qm.get(e);if(u!==void 0)return c.manager.itemStart(e),setTimeout(function(){n&&n(u),c.manager.itemEnd(e)},0),u;const d=Ya("img");function h(){g(),qm.add(e,this),n&&n(this),c.manager.itemEnd(e)}function m(v){g(),o&&o(v),c.manager.itemError(e),c.manager.itemEnd(e)}function g(){d.removeEventListener("load",h,!1),d.removeEventListener("error",m,!1)}return d.addEventListener("load",h,!1),d.addEventListener("error",m,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(d.crossOrigin=this.crossOrigin),c.manager.itemStart(e),d.src=e,d}}class tw extends cf{constructor(e){super(e)}load(e,n,r,o){const c=new Dn,u=new ew(this.manager);return u.setCrossOrigin(this.crossOrigin),u.setPath(this.path),u.load(e,function(d){c.image=d,c.needsUpdate=!0,n!==void 0&&n(c)},r,o),c}}class xg extends xn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const sd=new Yt,Ym=new J,Km=new J;class nw{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rf,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,r=this.matrix;Ym.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ym),Km.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Km),n.updateMatrixWorld(),sd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(sd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class iw extends nw{constructor(){super(new dg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zm extends xg{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new iw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class rw extends xg{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class sw extends ZE{constructor(e=10,n=10,r=4473924,o=8947848){r=new bt(r),o=new bt(o);const c=n/2,u=e/n,d=e/2,h=[],m=[];for(let y=0,M=0,w=-d;y<=n;y++,w+=u){h.push(-d,0,w,d,0,w),h.push(w,0,-d,w,0,d);const T=y===c?r:o;T.toArray(m,M),M+=3,T.toArray(m,M),M+=3,T.toArray(m,M),M+=3,T.toArray(m,M),M+=3}const g=new bn;g.setAttribute("position",new Ht(h,3)),g.setAttribute("color",new Ht(m,3));const v=new Ul({vertexColors:!0,toneMapped:!1});super(g,v),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kd);const aw=({heightmapUrl:s,textureUrl:e,pathCoords:n,traversedPath:r=[],startCoords:o,goalCoords:c,roverPos:u,roverHeading:d=0,roverSteerAngle:h=0,wheelSpin:m=0,simStatus:g="idle",obstacles:v=[],elevationRange:y})=>{const M=we.useRef(null),[w,T]=we.useState(!1),[_,x]=we.useState(1.8),[N,L]=we.useState(!1),C=we.useRef(null),j=we.useRef(null),U=we.useRef(null),I=we.useRef(null),O=we.useRef(null),P=we.useRef(null),b=we.useRef(null),H=we.useRef(null),Y=we.useRef(null),K=we.useRef(null),pe=we.useRef(null),xe=we.useRef(null),le=we.useRef([]),ue=we.useRef([]),B=we.useRef(null),te=we.useRef(null),ce=we.useRef(!1),k=we.useRef(!1),se=we.useRef({x:0,y:0}),ze=we.useRef({radius:160,theta:Math.PI/4,phi:Math.PI/3.2}),ee=we.useRef(new J(0,0,0)),he=()=>{if(!j.current)return;const{radius:ie,theta:ye,phi:me}=ze.current,be=ee.current;j.current.position.x=be.x+ie*Math.sin(me)*Math.sin(ye),j.current.position.y=be.y+ie*Math.cos(me),j.current.position.z=be.z+ie*Math.sin(me)*Math.cos(ye),j.current.lookAt(be)},Re=()=>{ze.current={radius:160,theta:Math.PI/4,phi:Math.PI/3.2},ee.current.set(0,0,0),he()};return we.useEffect(()=>{if(!M.current)return;const ie=M.current;if(U.current)return;const ye=ie.clientWidth,me=ie.clientHeight||450,be=new KE;be.background=new bt(657935),C.current=be;const Fe=new li(45,ye/me,.1,1e3);j.current=Fe,he();const Ie=new YE({antialias:!0,alpha:!1});Ie.setSize(ye,me),Ie.setPixelRatio(Math.min(window.devicePixelRatio,2)),Ie.shadowMap.enabled=!0,Ie.shadowMap.type=O0,U.current=Ie,ie.contains(Ie.domElement)||ie.appendChild(Ie.domElement);const Ne=new rw(16772829,.6);be.add(Ne);const z=new Zm(16774634,1.2);z.position.set(-100,120,-100),z.castShadow=!0,be.add(z);const ae=new Zm(4482696,.4);ae.position.set(100,-50,100),be.add(ae);const Se=new sw(160,16,3355460,2039598);Se.position.y=-15,be.add(Se);let Ee;const Me=()=>{Ee=requestAnimationFrame(Me),U.current&&C.current&&j.current&&U.current.render(C.current,j.current)};Me();const Ke=()=>{if(!ie||!U.current||!j.current)return;const D=ie.clientWidth,A=ie.clientHeight||450;j.current.aspect=D/A,j.current.updateProjectionMatrix(),U.current.setSize(D,A)};window.addEventListener("resize",Ke);const He=new ResizeObserver(()=>Ke());return He.observe(ie),()=>{cancelAnimationFrame(Ee),window.removeEventListener("resize",Ke),He.disconnect(),U.current&&(U.current.dispose(),U.current.domElement.remove(),U.current=null),C.current=null,j.current=null,I.current=null,O.current=null,P.current=null,Y.current=null,K.current=null,pe.current=null,xe.current=null,le.current=[],ue.current=[],B.current=null,te.current=null}},[]),we.useEffect(()=>{const ie=M.current;if(!ie)return;const ye=Ne=>{Ne.button===0&&(ce.current=!0),Ne.button===2&&(k.current=!0),se.current={x:Ne.clientX,y:Ne.clientY}},me=Ne=>{const z=Ne.clientX-se.current.x,ae=Ne.clientY-se.current.y;if(se.current={x:Ne.clientX,y:Ne.clientY},ce.current)ze.current.theta-=z*.008,ze.current.phi=Math.max(.1,Math.min(Math.PI/2.05,ze.current.phi-ae*.008)),he();else if(k.current){const Se=ze.current.radius*.001;ee.current.x-=z*Se,ee.current.z+=ae*Se,he()}},be=()=>{ce.current=!1,k.current=!1},Fe=Ne=>{Ne.preventDefault(),ze.current.radius=Math.max(30,Math.min(350,ze.current.radius+Ne.deltaY*.12)),he()},Ie=Ne=>Ne.preventDefault();return ie.addEventListener("mousedown",ye),window.addEventListener("mousemove",me),window.addEventListener("mouseup",be),ie.addEventListener("wheel",Fe,{passive:!1}),ie.addEventListener("contextmenu",Ie),()=>{ie.removeEventListener("mousedown",ye),window.removeEventListener("mousemove",me),window.removeEventListener("mouseup",be),ie.removeEventListener("wheel",Fe),ie.removeEventListener("contextmenu",Ie)}},[]),we.useEffect(()=>{if(!C.current||!s)return;const ie=C.current;let ye=!1;L(!0);const me=127,be=new eo(100,100,me,me);return be.rotateX(-Math.PI/2),(async()=>{try{let Ie=s,Ne=null;try{const ae=await fetch(s,{mode:"cors"});if(ae.ok){const Se=await ae.blob();Ne=URL.createObjectURL(Se),Ie=Ne}}catch(ae){console.warn("Heightmap fetch note, falling back to direct URL:",ae)}const z=new Image;!Ne&&s.startsWith("http")&&(z.crossOrigin="anonymous"),z.src=Ie,z.onload=()=>{if(ye){Ne&&URL.revokeObjectURL(Ne);return}const ae=document.createElement("canvas");ae.width=me+1,ae.height=me+1;const Se=ae.getContext("2d");if(!Se)return;Se.drawImage(z,0,0,me+1,me+1);let Ee=null;try{Ee=Se.getImageData(0,0,me+1,me+1).data}catch(de){console.warn("Canvas pixel read note:",de)}const Me=be.attributes.position,Ke=Me.count,He=new Float32Array(Ke);if(Ee)for(let de=0;de<Ke;de++){const _e=Ee[de*4]/255;He[de]=_e,Me.setY(de,_e*12*_)}te.current=He,be.computeVertexNormals();const D=new tw;D.setCrossOrigin("anonymous");const A=de=>{if(ye)return;de.wrapS=Ki,de.wrapT=Ki;const _e=new Kn({map:de,wireframe:w,roughness:.85,metalness:.15});I.current&&(ie.remove(I.current),I.current.geometry.dispose());const ge=new kt(be,_e);ge.castShadow=!0,ge.receiveShadow=!0,ie.add(ge),I.current=ge,L(!1)},q=e||s;D.load(q,A,void 0,()=>{if(ye)return;const de=new Kn({color:13132850,wireframe:w,roughness:.9});I.current&&(ie.remove(I.current),I.current.geometry.dispose());const _e=new kt(be,de);ie.add(_e),I.current=_e,L(!1)}),Ne&&URL.revokeObjectURL(Ne)},z.onerror=()=>{if(ye)return;console.warn("Heightmap image load note, rendering baseline Mars plane");const ae=new Kn({color:13132850,wireframe:w}),Se=new kt(be,ae);ie.add(Se),I.current=Se,L(!1),Ne&&URL.revokeObjectURL(Ne)}}catch(Ie){console.error("Error generating 3D terrain:",Ie),L(!1)}})(),()=>{ye=!0}},[s,e]),we.useEffect(()=>{I.current&&I.current.material&&(I.current.material.wireframe=w)},[w]),we.useEffect(()=>{if(!I.current||!te.current)return;const ie=I.current.geometry,ye=ie.attributes.position,me=te.current;for(let be=0;be<ye.count;be++)ye.setY(be,me[be]*12*_);ye.needsUpdate=!0,ie.computeVertexNormals()},[_]),we.useEffect(()=>{if(!C.current)return;const ie=C.current,ye=te.current,me=127,be=Fe=>{const[Ie,Ne]=Fe,z=Ne/512*100-50,ae=Ie/512*100-50;let Se=.5;if(ye){const Ee=Math.min(me,Math.floor(Ie/512*me)),Me=Math.min(me,Math.floor(Ne/512*me));Se=(ye[Ee*(me+1)+Me]||0)*12*_}return{x:z,y:Se,z:ae}};if(b.current&&(ie.remove(b.current),b.current=null),o){const Fe=be(o),Ie=new ai,Ne=new Xs(.2,.2,4,8),z=new Cr({color:1096065}),ae=new kt(Ne,z);ae.position.y=2,Ie.add(ae);const Se=new zl(1.2,16,16),Ee=new Kn({color:1096065,emissive:366185,emissiveIntensity:.6}),Me=new kt(Se,Ee);Me.position.y=4.5,Ie.add(Me),Ie.position.set(Fe.x,Fe.y,Fe.z),ie.add(Ie),b.current=Ie}if(H.current&&(ie.remove(H.current),H.current=null),c){const Fe=be(c),Ie=new ai,Ne=new Xs(.2,.2,5,8),z=new Cr({color:54015}),ae=new kt(Ne,z);ae.position.y=2.5,Ie.add(ae);const Se=new lf(1.4,0),Ee=new Kn({color:54015,emissive:165063,emissiveIntensity:.7}),Me=new kt(Se,Ee);Me.position.y=5.5,Ie.add(Me),Ie.position.set(Fe.x,Fe.y,Fe.z),ie.add(Ie),H.current=Ie}},[o,c,_]),we.useEffect(()=>{if(!C.current)return;const ie=C.current;if(O.current&&(ie.remove(O.current),O.current.geometry.dispose(),O.current=null),n.length>1&&te.current){const ye=[],me=te.current,be=127;for(let z=0;z<n.length;z++){const[ae,Se]=n[z],Ee=Se/512*100-50,Me=ae/512*100-50,Ke=Math.min(be,Math.floor(ae/512*be)),He=Math.min(be,Math.floor(Se/512*be)),D=Ke*(be+1)+He,q=(me[D]||0)*12*_+.8;ye.push(new J(Ee,q,Me))}const Fe=new bn().setFromPoints(ye),Ie=new Ul({color:1096065,linewidth:4}),Ne=new qd(Fe,Ie);ie.add(Ne),O.current=Ne}},[n,_]),we.useEffect(()=>{var ye;if(!C.current)return;const ie=C.current;if(P.current&&(ie.remove(P.current),P.current.geometry.dispose(),(ye=P.current.material)==null||ye.dispose(),P.current=null),r.length>1&&te.current){const me=[],be=te.current,Fe=127;for(let ae=0;ae<r.length;ae++){const[Se,Ee]=r[ae],Me=Ee/512*100-50,Ke=Se/512*100-50,He=Math.min(Fe,Math.floor(Se/512*Fe)),D=Math.min(Fe,Math.floor(Ee/512*Fe)),q=(be[He*(Fe+1)+D]||0)*12*_+1.05;me.push(new J(Me,q,Ke))}const Ie=new bn().setFromPoints(me),Ne=new Ul({color:3718648,linewidth:3}),z=new qd(Ie,Ne);ie.add(z),P.current=z}},[r,_]),we.useEffect(()=>{if(!C.current)return;const ie=C.current,ye=te.current,me=127;if(B.current&&(ie.remove(B.current),B.current.traverse(Fe=>{var Ie,Ne;if(Fe.isMesh){const z=Fe;(Ie=z.geometry)==null||Ie.dispose(),Array.isArray(z.material)?z.material.forEach(ae=>ae.dispose()):(Ne=z.material)==null||Ne.dispose()}}),B.current=null),!v||v.length===0)return;const be=new ai;for(const Fe of v){const Ie=Fe.c/512*100-50,Ne=Fe.r/512*100-50;let z=.5;if(ye){const q=Math.min(me,Math.floor(Fe.r/512*me)),de=Math.min(me,Math.floor(Fe.c/512*me));z=(ye[q*(me+1)+de]||0)*12*_}const ae=Fe.radius/512*100,Se=new ai;Se.position.set(Ie,z,Ne);const Ee=new of(Math.max(1.4,ae*.65),0),Me=new Kn({color:Fe.detected?15680580:10105874,emissive:Fe.detected?10033947:4396039,emissiveIntensity:Fe.detected?.8:.25,roughness:.9}),Ke=new kt(Ee,Me);Ke.position.y=Math.max(.8,ae*.35),Ke.scale.set(1.1,.75,1),Ke.castShadow=!0,Se.add(Ke);const He=new Ol(Math.max(1.8,ae*.85),Math.max(2.2,ae*1.05),24);He.rotateX(-Math.PI/2);const D=new Cr({color:Fe.detected?15680580:16096779,side:ci,transparent:!0,opacity:.85}),A=new kt(He,D);A.position.y=.55,Se.add(A),be.add(Se)}ie.add(be),B.current=be},[v,_,N]),we.useEffect(()=>{if(!C.current)return;const ie=C.current;if(!Y.current){const z=new ai;z.rotation.order="YXZ";const ae=new Pi(2.8,.85,1.85),Se=new Kn({color:14870768,metalness:.55,roughness:.3}),Ee=new kt(ae,Se);Ee.position.y=.95,Ee.castShadow=!0,z.add(Ee);const Me=new Pi(1.1,.32,1.45),Ke=new Kn({color:14251782,metalness:.4,roughness:.4}),He=new kt(Me,Ke);He.position.set(-.75,1.5,0),z.add(He);const D=new Kn({color:6583435,metalness:.6,roughness:.4}),A=new Pi(2.3,.12,.12);for(const Be of[-1.05,1.05]){const Oe=new kt(A,D);Oe.position.set(0,.68,Be),z.add(Oe)}const q=new ai;q.position.set(.9,1.38,0);const de=new Xs(.1,.12,1.05,8),_e=new Kn({color:9741240}),ge=new kt(de,_e);ge.position.y=.52,q.add(ge);const Ze=new Pi(.48,.36,.78),Ue=new Kn({color:165063,emissive:3718648,emissiveIntensity:.75}),je=new kt(Ze,Ue);je.position.set(.08,1.1,0),q.add(je),z.add(q),xe.current=q;const gt=new zl(.14,8,8),Pe=new Cr({color:8246268});for(const Be of[-.62,.62]){const Oe=new kt(gt,Pe);Oe.position.set(1.42,.92,Be),z.add(Oe)}const $e=new Xs(.45,.45,.36,14);$e.rotateX(Math.PI/2);const at=new Kn({color:1976635,roughness:.85}),ot=new Pi(.75,.1,.4),Ye=new Kn({color:9741240,metalness:.6}),xt=[{pos:[-1.05,.45,-1.1],isFront:!1},{pos:[0,.45,-1.1],isFront:!1},{pos:[1.05,.45,-1.1],isFront:!0},{pos:[-1.05,.45,1.1],isFront:!1},{pos:[0,.45,1.1],isFront:!1},{pos:[1.05,.45,1.1],isFront:!0}];le.current=[],ue.current=[];for(const Be of xt){const Oe=new ai;Oe.position.set(Be.pos[0],Be.pos[1],Be.pos[2]);const dt=new ai,wt=new kt($e,at),jt=new kt(ot,Ye);dt.add(wt),dt.add(jt),Oe.add(dt),z.add(Oe),le.current.push(dt),Be.isFront&&ue.current.push(Oe)}const ut=new af(7,16,-Math.PI/5,2*Math.PI/5);ut.rotateX(-Math.PI/2);const Ct=new Cr({color:3718648,transparent:!0,opacity:.25,side:ci}),W=new kt(ut,Ct);W.position.set(1.1,.35,0),z.add(W),K.current=W;const Ge=new Ol(4.2,4.8,32);Ge.rotateX(-Math.PI/2);const fe=new Cr({color:15680580,transparent:!0,opacity:0,side:ci}),ve=new kt(Ge,fe);ve.position.set(0,.4,0),z.add(ve),pe.current=ve,ie.add(z),Y.current=z}const ye=Y.current,me=u||o,be=te.current,Fe=127,Ie=(z,ae)=>{if(!be)return .5;const Se=Math.max(0,Math.min(511,z)),Ee=Math.max(0,Math.min(511,ae)),Me=Math.min(Fe,Math.floor(Se/512*Fe)),Ke=Math.min(Fe,Math.floor(Ee/512*Fe));return(be[Me*(Fe+1)+Ke]||0)*12*_};if(me){const z=me[1]/512*100-50,ae=me[0]/512*100-50,Se=Ie(me[0],me[1]);ye.position.set(z,Se+.35,ae);const Ee=Math.sin(d)*6,Me=Math.cos(d)*6,Ke=Ie(me[0]+Ee,me[1]+Me),He=Ie(me[0]-Ee,me[1]-Me),D=12/512*100,A=Math.atan2(Ke-He,D),q=Math.cos(d)*5,de=-Math.sin(d)*5,_e=Ie(me[0]+q,me[1]+de),ge=Ie(me[0]-q,me[1]-de),Ze=Math.atan2(ge-_e,10/512*100);ye.rotation.y=-d,ye.rotation.z=Math.max(-.45,Math.min(.45,A)),ye.rotation.x=Math.max(-.45,Math.min(.45,Ze))}for(const z of le.current)z.rotation.z=-m;for(const z of ue.current)z.rotation.y=-h;const Ne=g==="detecting"||g==="replanning";if(K.current){const z=K.current.material;z.color.setHex(Ne?15680580:3718648),z.opacity=Ne?.52:g==="running"?.28:.12}if(pe.current){const z=pe.current.material;z.opacity=Ne?.8:0}xe.current&&(xe.current.rotation.y=Ne?Math.sin(Date.now()*.008)*.65:0)},[u,d,h,m,o,g,_,N]),S.jsxs("div",{className:"flex flex-col h-full bg-mars-900 rounded-xl border border-mars-700/60 overflow-hidden relative",children:[S.jsxs("div",{className:"bg-mars-800/80 px-3 py-2 border-b border-mars-700/50 flex flex-wrap items-center justify-between gap-2 text-xs font-mono",children:[S.jsxs("div",{className:"flex items-center space-x-2 text-slate-300 min-w-0",children:[S.jsx(t0,{className:"w-4 h-4 text-cyan-400 flex-shrink-0"}),S.jsx("span",{className:"font-semibold text-white truncate text-[11px]",children:"3D SURFACE MODEL"}),y&&S.jsxs("span",{className:"text-[10px] text-emerald-400 bg-emerald-950/70 px-1.5 py-0.5 rounded border border-emerald-800/60 whitespace-nowrap hidden lg:inline",children:[y.min,"m → ",y.max,"m"]})]}),S.jsxs("div",{className:"flex items-center space-x-2 sm:space-x-3 ml-auto",children:[S.jsxs("div",{className:"flex items-center space-x-1.5",children:[S.jsx(Lv,{className:"w-3 h-3 text-mars-400"}),S.jsx("span",{className:"text-slate-400 text-[10px]",children:"Exag:"}),S.jsx("input",{type:"range",min:"0.5",max:"4.0",step:"0.1",value:_,onChange:ie=>x(parseFloat(ie.target.value)),className:"w-16 sm:w-20 accent-mars-500 cursor-pointer h-1.5 bg-mars-700 rounded-lg"}),S.jsxs("span",{className:"text-white w-6 text-[10px]",children:[_.toFixed(1),"x"]})]}),S.jsx("button",{onClick:()=>T(!w),className:`px-2 py-0.5 rounded border text-[10px] transition ${w?"bg-mars-600 text-cyan-300 border-cyan-500":"bg-mars-700/60 text-slate-300 border-mars-600 hover:bg-mars-600"}`,children:"Wireframe"}),S.jsx("button",{onClick:Re,className:"p-1 rounded bg-mars-700/60 text-slate-300 border border-mars-600 hover:bg-mars-600 transition",title:"Reset 3D Camera",children:S.jsx(T0,{className:"w-3 h-3"})})]})]}),S.jsxs("div",{className:"w-full flex-1 min-h-[440px] relative cursor-grab active:cursor-grabbing overflow-hidden",children:[S.jsx("div",{ref:M,className:"absolute inset-0 w-full h-full"}),N&&S.jsxs("div",{className:"absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center space-x-2 text-cyan-400 text-xs font-mono z-10 pointer-events-none",children:[S.jsx("span",{className:"w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"}),S.jsx("span",{children:"Generating 3D Martian terrain mesh..."})]}),!s&&S.jsxs("div",{className:"absolute inset-0 flex flex-col items-center justify-center text-slate-500 font-mono text-xs space-y-2 pointer-events-none",children:[S.jsx(Sv,{className:"w-8 h-8 text-slate-600"}),S.jsx("span",{children:"DEM elevation heightmap required for 3D visualization"})]}),S.jsx("div",{className:"absolute bottom-2 right-2 bg-mars-950/80 backdrop-blur border border-mars-700/50 rounded px-2 py-1 text-[10px] font-mono text-slate-400 pointer-events-none",children:"Left Drag: Rotate | Right Drag: Pan | Scroll: Zoom"})]})]})},ow=({analysis:s,pathPlan:e,startCoords:n,goalCoords:r,onRunPlanner:o,onSelectTargetGoal:c,onSwapStartGoal:u,onClearPath:d,isPlanning:h,isAnalyzing:m})=>S.jsxs("div",{className:"flex flex-col space-y-4",children:[S.jsxs("div",{className:"bg-mars-800/60 border border-mars-700/60 rounded-xl p-4 space-y-3",children:[S.jsxs("div",{className:"flex items-center justify-between border-b border-mars-700/50 pb-2",children:[S.jsxs("div",{className:"flex items-center space-x-2",children:[S.jsx(Fv,{className:"w-4 h-4 text-amber-400"}),S.jsx("h3",{className:"text-xs font-mono font-bold uppercase tracking-wider text-white",children:"Terrain Morphometry (Horn's Method)"})]}),m&&S.jsx("span",{className:"text-[10px] font-mono text-amber-400 animate-pulse",children:"Computing..."})]}),s?S.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[11px] font-mono",children:[S.jsxs("div",{className:"bg-black/40 rounded p-2 border border-mars-700/30",children:[S.jsx("span",{className:"text-slate-400 block text-[10px]",children:"MAX SLOPE"}),S.jsxs("span",{className:"text-rose-400 font-bold text-sm",children:[s.terrain_summary.max_slope_deg.toFixed(1),"°"]})]}),S.jsxs("div",{className:"bg-black/40 rounded p-2 border border-mars-700/30",children:[S.jsx("span",{className:"text-slate-400 block text-[10px]",children:"MEAN SLOPE"}),S.jsxs("span",{className:"text-slate-200 font-bold text-sm",children:[s.terrain_summary.mean_slope_deg.toFixed(1),"°"]})]}),S.jsxs("div",{className:"bg-black/40 rounded p-2 border border-mars-700/30",children:[S.jsx("span",{className:"text-slate-400 block text-[10px]",children:"CAUTION SLOPES (>20°)"}),S.jsxs("span",{className:"text-amber-400 font-bold",children:[s.terrain_summary.pct_slope_gt_20deg.toFixed(1),"% area"]})]}),S.jsxs("div",{className:"bg-black/40 rounded p-2 border border-mars-700/30",children:[S.jsx("span",{className:"text-slate-400 block text-[10px]",children:"LETHAL CLIFFS (>30°)"}),S.jsxs("span",{className:"text-red-400 font-bold",children:[s.terrain_summary.pct_slope_gt_30deg.toFixed(1),"% area"]})]})]}):S.jsx("div",{className:"text-xs font-mono text-slate-500 italic py-2 text-center",children:"Run terrain analysis to compute slope & ruggedness metrics"})]}),s&&S.jsxs("div",{className:"bg-mars-800/60 border border-mars-700/60 rounded-xl p-4 space-y-3",children:[S.jsxs("div",{className:"flex items-center justify-between border-b border-mars-700/50 pb-2",children:[S.jsxs("div",{className:"flex items-center space-x-2",children:[S.jsx(Gp,{className:"w-4 h-4 text-rose-400"}),S.jsx("h3",{className:"text-xs font-mono font-bold uppercase tracking-wider text-white",children:"Hazard & Uncertainty Engine"})]}),S.jsxs("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-mars-700 text-slate-300",children:["Confidence: ",(s.uncertainty_summary.confidence_score*100).toFixed(0),"%"]})]}),S.jsxs("div",{className:"space-y-2 text-[11px] font-mono",children:[S.jsxs("div",{className:"flex justify-between items-center bg-black/40 p-2 rounded border border-mars-700/30",children:[S.jsx("span",{className:"text-slate-400",children:"Mobility Clearance:"}),S.jsxs("span",{className:"text-emerald-400 font-bold",children:[(s.hazard_summary.safe_cells/s.hazard_summary.total_cells*100).toFixed(1),"% Traversable"]})]}),S.jsxs("div",{className:"text-[10px] text-slate-400",children:[S.jsx("span",{className:"block mb-1",children:"Detected Hazard Signatures:"}),S.jsx("div",{className:"flex flex-wrap gap-1",children:s.hazard_summary.hazard_types_detected.map((g,v)=>S.jsx("span",{className:"px-2 py-0.5 rounded bg-red-950/80 text-red-300 border border-red-800/70",children:g},v))})]}),S.jsxs("div",{className:"text-[10px] text-slate-400",children:[S.jsx("span",{className:"block mb-1",children:"Uncertainty Drivers:"}),S.jsx("div",{className:"flex flex-wrap gap-1",children:s.uncertainty_summary.dominant_sources.map((g,v)=>S.jsx("span",{className:"px-2 py-0.5 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-800/50",children:g},v))})]})]})]}),s&&s.science_targets.length>0&&S.jsxs("div",{className:"bg-mars-800/60 border border-mars-700/60 rounded-xl p-4 space-y-3",children:[S.jsxs("div",{className:"flex items-center space-x-2 border-b border-mars-700/50 pb-2",children:[S.jsx(Dv,{className:"w-4 h-4 text-amber-300"}),S.jsx("h3",{className:"text-xs font-mono font-bold uppercase tracking-wider text-white",children:"Scientific Target Discovery"})]}),S.jsx("div",{className:"space-y-2",children:s.science_targets.map(g=>S.jsxs("div",{onClick:()=>c(g.coords_pixel),className:"bg-black/50 hover:bg-mars-700/40 cursor-pointer p-2.5 rounded-lg border border-mars-700/40 hover:border-amber-500/60 transition group space-y-1",children:[S.jsxs("div",{className:"flex items-center justify-between",children:[S.jsx("span",{className:"text-xs font-mono font-bold text-amber-300 group-hover:text-amber-200",children:g.name}),S.jsxs("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800",children:["Priority: ",g.overall_priority]})]}),S.jsx("p",{className:"text-[10px] text-slate-400",children:g.description}),S.jsxs("div",{className:"flex justify-between text-[10px] font-mono text-slate-400 pt-1 border-t border-mars-700/30",children:[S.jsxs("span",{children:["Geo: ",g.geological_score," | Access: ",g.accessibility_score]}),S.jsx("span",{className:"text-cyan-400 group-hover:underline",children:"Click to Target Goal →"})]})]},g.id))})]}),S.jsxs("div",{className:"bg-mars-800/60 border border-mars-700/60 rounded-xl p-4 space-y-3",children:[S.jsxs("div",{className:"flex items-center space-x-2 border-b border-mars-700/50 pb-2",children:[S.jsx(l0,{className:"w-4 h-4 text-emerald-400"}),S.jsx("h3",{className:"text-xs font-mono font-bold uppercase tracking-wider text-white",children:"Autonomous A* Path Planner"})]}),S.jsxs("div",{className:"flex items-center justify-between",children:[S.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[11px] font-mono flex-1 mr-2",children:[S.jsxs("div",{className:"bg-black/40 p-2 rounded border border-mars-700/30",children:[S.jsx("span",{className:"text-slate-400 block text-[10px]",children:"START (ROVER)"}),S.jsxs("span",{className:"text-emerald-400 font-bold",children:["[",n[0],", ",n[1],"]"]})]}),S.jsxs("div",{className:"bg-black/40 p-2 rounded border border-mars-700/30",children:[S.jsx("span",{className:"text-slate-400 block text-[10px]",children:"GOAL (TARGET)"}),S.jsxs("span",{className:"text-cyan-400 font-bold",children:["[",r[0],", ",r[1],"]"]})]})]}),u&&S.jsx("button",{onClick:u,className:"px-2.5 py-3 rounded-lg bg-mars-700/70 hover:bg-mars-600 text-slate-200 border border-mars-600 transition text-sm font-bold font-mono",title:"Swap Start and Goal coordinates",children:"⇄"})]}),S.jsxs("button",{onClick:o,disabled:h,className:"w-full py-2.5 rounded-lg font-mono font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-950 border border-emerald-500/50 flex items-center justify-center space-x-2 transition disabled:opacity-50",children:[S.jsx(Dl,{className:`w-3.5 h-3.5 fill-current ${h?"animate-spin":""}`}),S.jsx("span",{children:h?"Planning Optimal Path...":"Compute Safe A* Path"})]}),e&&S.jsxs("div",{className:`p-2.5 rounded-lg text-xs font-mono border ${e.success?"bg-emerald-950/60 border-emerald-800 text-emerald-200":"bg-red-950/60 border-red-800 text-red-200"}`,children:[S.jsxs("div",{className:"flex items-center justify-between mb-1",children:[S.jsxs("div",{className:"flex items-center space-x-1.5 font-bold",children:[e.success?S.jsx(yv,{className:"w-4 h-4 text-emerald-400"}):S.jsx(Gp,{className:"w-4 h-4 text-red-400"}),S.jsx("span",{children:e.plan.message})]}),d&&S.jsx("button",{onClick:d,className:"text-[10px] text-slate-400 hover:text-white px-1.5 py-0.5 rounded bg-black/40 border border-mars-700/50 transition",title:"Clear computed trajectory",children:"Clear"})]}),e.success&&S.jsxs("div",{className:"mt-2 pt-2 border-t border-emerald-800/50 space-y-2",children:[S.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[11px]",children:[S.jsxs("div",{children:[S.jsx("span",{className:"text-slate-400",children:"Path Length: "}),S.jsxs("span",{className:"text-white font-bold",children:[e.plan.path_length_steps," steps"]})]}),S.jsxs("div",{children:[S.jsx("span",{className:"text-slate-400",children:"Accumulated Cost: "}),S.jsx("span",{className:"text-emerald-300 font-bold",children:e.plan.total_cost})]})]}),e.plan.elevation_profile&&e.plan.elevation_profile.length>1&&(()=>{const g=e.plan.elevation_profile,v=e.plan.slope_profile||[],y=Math.min(...g),M=Math.max(...g),w=Math.max(1,M-y),T=g[g.length-1]-g[0],_=280,x=60,N=g.map((j,U)=>{const I=U/(g.length-1)*_,O=x-(j-y)/w*(x-12)-6;return{x:I,y:O,elev:j,slope:v[U]||0}}),L=N.map(j=>`${j.x.toFixed(1)},${j.y.toFixed(1)}`).join(" "),C=`0,${x} ${L} ${_},${x}`;return S.jsxs("div",{className:"bg-black/50 rounded-lg p-2.5 border border-emerald-800/40 space-y-1.5",children:[S.jsxs("div",{className:"flex items-center justify-between text-[10px] text-slate-300",children:[S.jsx("span",{className:"font-bold text-emerald-300 flex items-center space-x-1",children:S.jsx("span",{children:"📈 A* TRAVERSE PROFILE GRAPH"})}),S.jsxs("span",{className:"text-slate-400",children:["Δz: ",S.jsx("strong",{className:T>=0?"text-cyan-400":"text-amber-400",children:T>=0?`+${T.toFixed(1)}m`:`${T.toFixed(1)}m`})]})]}),S.jsx("div",{className:"relative w-full h-[65px] select-none",children:S.jsxs("svg",{viewBox:`0 0 ${_} ${x}`,className:"w-full h-full overflow-visible",children:[S.jsx("defs",{children:S.jsxs("linearGradient",{id:"elevGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[S.jsx("stop",{offset:"0%",stopColor:"#10b981",stopOpacity:"0.45"}),S.jsx("stop",{offset:"100%",stopColor:"#047857",stopOpacity:"0.05"})]})}),S.jsx("line",{x1:"0",y1:x-6,x2:_,y2:x-6,stroke:"#334155",strokeDasharray:"2 2",strokeWidth:"0.8"}),S.jsx("line",{x1:"0",y1:"6",x2:_,y2:"6",stroke:"#334155",strokeDasharray:"2 2",strokeWidth:"0.8"}),S.jsx("polygon",{points:C,fill:"url(#elevGrad)"}),S.jsx("polyline",{points:L,fill:"none",stroke:"#10b981",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"}),S.jsx("circle",{cx:N[0].x,cy:N[0].y,r:"3",fill:"#10b981",stroke:"#fff",strokeWidth:"1"}),S.jsx("circle",{cx:N[N.length-1].x,cy:N[N.length-1].y,r:"3",fill:"#00d2ff",stroke:"#fff",strokeWidth:"1"})]})}),S.jsxs("div",{className:"flex justify-between text-[9px] text-slate-400 font-mono",children:[S.jsxs("span",{children:["Start: ",S.jsxs("strong",{className:"text-emerald-300",children:[g[0].toFixed(0),"m"]})]}),S.jsxs("span",{children:["Peak: ",S.jsxs("strong",{className:"text-white",children:[M.toFixed(0),"m"]})]}),S.jsxs("span",{children:["Goal: ",S.jsxs("strong",{className:"text-cyan-300",children:[g[g.length-1].toFixed(0),"m"]})]})]})]})})()]})]})]})]});async function lw(s,e,n=5){const r=new FormData;r.append("imagery_id",s),r.append("dem_id",e),r.append("mc_samples",n.toString());const o=await fetch("/api/segment",{method:"POST",body:r});if(!o.ok){const c=await o.json().catch(()=>({detail:"Segmentation failed"}));throw new Error(c.detail||"Segmentation failed")}return o.json()}const cw=()=>{var Ir;const[s,e]=we.useState("CONNECTING"),[n,r]=we.useState("MARS-09"),[o,c]=we.useState(0),[u,d]=we.useState(null),[h,m]=we.useState(null),[g,v]=we.useState(null),[y,M]=we.useState(null),[w,T]=we.useState(null),[_,x]=we.useState(!1),[N,L]=we.useState(null),[C,j]=we.useState(!1),[U,I]=we.useState("jezero"),[O,P]=we.useState([90,90]),[b,H]=we.useState([380,390]),[Y,K]=we.useState(null),[pe,xe]=we.useState(!1),[le,ue]=we.useState([]),[B,te]=we.useState("idle"),[ce,k]=we.useState([90,90]),[se,ze]=we.useState(Math.PI/4),[ee,he]=we.useState([]),[Re,ie]=we.useState(1),[ye,me]=we.useState(0),[be,Fe]=we.useState("Ready — click Animate Rover or drop an obstacle"),Ie=we.useRef([]),Ne=we.useRef([]),z=we.useRef(1),ae=we.useRef(0),Se=we.useRef(0),Ee=we.useRef(!1),Me=we.useRef(null),Ke=we.useRef([380,390]),He=we.useRef([90,90]),D=we.useRef(Math.PI/4),A=we.useRef(0),[q,de]=we.useState(0),[_e,ge]=we.useState(0),Ze=we.useRef(0);we.useEffect(()=>{Ie.current=(Y==null?void 0:Y.plan.path_coords)||[]},[Y]),we.useEffect(()=>{Ne.current=le},[le]),we.useEffect(()=>{z.current=Re},[Re]),we.useEffect(()=>{Me.current=h},[h]),we.useEffect(()=>{Ke.current=b},[b]);const[Ue,je]=we.useState(null),[gt,Pe]=we.useState(!1),[$e,at]=we.useState(null),[ot,Ye]=we.useState(5),[xt,ut]=we.useState("imagery"),[Ct,W]=we.useState(!1);we.useEffect(()=>{Ge()},[]);const Ge=async()=>{W(!0);try{try{const nt=await zv();e(nt.status),r(nt.rover_callsign),c(nt.registered_datasets_count)}catch(nt){console.warn("System status note:",nt)}const Ve=await Hv();d(Ve.imagery),m(Ve.dem),v(Ve.dem),M(Ve.dem_offset),e("ONLINE"),ve(Ve.imagery.id,Ve.dem.id).catch(console.warn);try{await Be(Ve.dem.id)}catch(nt){console.warn("Terrain analysis note:",nt)}try{const nt=await za(Ve.dem.id,O[0],O[1],b[0],b[1]);K(nt),nt.success&&nt.plan.path_coords.length>1&&(Ie.current=nt.plan.path_coords,ae.current=0,Se.current=0,k(O),he([O]),te("running"),Fe("Autonomous traverse active — LiDAR scanning ahead"))}catch(nt){console.warn("Initial path plan note:",nt)}}catch(Ve){console.error("Initialization error:",Ve),e("OFFLINE")}finally{W(!1)}},fe=async Ve=>{I(Ve),W(!0),je(null);try{const nt=await Bv(Ve);d(nt.imagery),m(nt.dem),v(nt.dem),ve(nt.imagery.id,nt.dem.id).catch(console.warn);try{await Be(nt.dem.id)}catch(Rt){console.warn("Terrain analysis note:",Rt)}try{ue([]);const Rt=await za(nt.dem.id,O[0],O[1],b[0],b[1]);K(Rt),Rt.success&&Rt.plan.path_coords.length>1&&(Ie.current=Rt.plan.path_coords,ae.current=0,Se.current=0,Ee.current=!1,k(O),he([O]),me(0),te("running"),Fe("Autonomous traverse active — LiDAR scanning ahead"))}catch(Rt){console.warn("Terrain plan calculation note:",Rt)}}catch(nt){console.error("Failed to load terrain preset:",nt)}finally{W(!1)}},ve=async(Ve,nt)=>{x(!0);try{const Rt=await Gv(Ve,nt);T(Rt)}catch(Rt){console.error("Validation error:",Rt)}finally{x(!1)}},Be=async Ve=>{j(!0);try{const nt=await jv(Ve);L(nt)}catch(nt){console.error("Terrain analysis error:",nt)}finally{j(!1)}},Oe=Ve=>{d(Ve),je(null),h&&ve(Ve.id,h.id)},dt=Ve=>{m(Ve),je(null),u&&ve(u.id,Ve.id),Be(Ve.id),K(null)},wt=async(Ve,nt,Rt,pn=!0)=>{if(!h)return;const R=Ve??O,V=nt??b,Z=Rt??le;xe(!0);try{const ne=await za(h.id,R[0],R[1],V[0],V[1],Z);return K(ne),ne.success&&ne.plan.path_coords.length>1&&(Ie.current=ne.plan.path_coords,pn&&(ae.current=0,Se.current=0,Ee.current=!1,k(R),he([R]),me(0),ue($=>$.map(Ce=>({...Ce,detected:!1}))),te("running"),Fe("Autonomous traverse active — LiDAR scanning ahead"))),ne}catch(ne){return console.error("Planning error:",ne),null}finally{xe(!1)}},jt=we.useCallback(()=>{Ee.current=!1,ae.current=0,Se.current=0,te("idle"),k(O),he([]),me(0),ue(Ve=>Ve.map(nt=>({...nt,detected:!1}))),Fe("Ready — click Animate Rover or drop an obstacle")},[O]),Tt=Ve=>{P(Ve),k(Ve),he([]),te("idle"),ae.current=0,Se.current=0,wt(Ve,b)},vn=Ve=>{H(Ve),B==="arrived"&&te("idle"),wt(O,Ve)},hn=()=>{const Ve=O,nt=b;P(nt),H(Ve),k(nt),he([]),te("idle"),ae.current=0,Se.current=0,wt(nt,Ve)},tr=()=>{K(null),jt()},Zn=we.useCallback((Ve,nt,Rt,pn)=>{if(!Me.current||Ee.current)return;Ee.current=!0,A.current=0,de(0),te("detecting"),Fe(pn);const R=Me.current.id,V=Ke.current;setTimeout(async()=>{te("replanning"),Fe("Analysing terrain costmap & computing safest A* detour...");try{const Z=await za(R,Math.round(Ve),Math.round(nt),V[0],V[1],Rt);Z.success&&Z.plan.path_coords.length>1?(K(Z),Ie.current=Z.plan.path_coords,ae.current=0,Se.current=0,me(ne=>ne+1),Fe("New safe A* route locked — resuming autonomous travel")):Fe("No alternate corridor — continuing cautiously"),te("running")}catch(Z){console.error("Autonomous replan failed:",Z),Fe("Replan error — resuming"),te("running")}finally{Ee.current=!1}},950)},[]),ui=Ve=>{const nt=B==="running",Rt={id:`obs_${Date.now()}_${Math.floor(Math.random()*1e3)}`,r:Ve[0],c:Ve[1],radius:15,detected:nt},pn=[...Ne.current,Rt];if(Ne.current=pn,ue(pn),nt){const[R,V]=He.current;Zn(R,V,pn,`Obstacle added at [${Ve[0]}, ${Ve[1]}] — Rover paused, analysing from [${Math.round(R)}, ${Math.round(V)}]...`)}else Fe(`Obstacle placed at [${Ve[0]}, ${Ve[1]}] — rover will pause & avoid`)},di=async()=>{let Ve=Ie.current;if(!Ve||Ve.length<15){if(!h)return;const Ce=await za(h.id,O[0],O[1],b[0],b[1],le);K(Ce),Ve=Ce.plan.path_coords,Ie.current=Ve}if(!Ve||Ve.length<10)return;const nt=B==="running",Rt=B==="idle"||B==="arrived"?0:ae.current,pn=Ve.length-1-Rt,R=Math.max(18,Math.min(pn-6,Math.floor(pn*.35))),V=Math.min(Ve.length-5,Rt+R),Z=Ve[V],ne={id:`obs_${Date.now()}`,r:Z[0],c:Z[1],radius:15,detected:nt},$=[...Ne.current,ne];if(Ne.current=$,ue($),nt){const[Ce,De]=He.current;Zn(Ce,De,$,`Obstacle dropped ahead at [${Z[0]}, ${Z[1]}] — Rover paused, analysing new safe route...`)}else B==="idle"||B==="arrived"?(ae.current=0,Se.current=0,A.current=0,He.current=O,k(O),he([O]),me(0),te("running"),Fe(`Obstacle dropped at [${Z[0]}, ${Z[1]}] — rover rolling out`)):B==="paused"&&te("running")},Ii=()=>{ue([]),Fe("Obstacles cleared"),(B==="idle"||B==="arrived")&&wt(O,b,[])},Ui=async()=>{if(B==="running"){te("paused"),Fe("Simulation paused");return}if(B==="paused"){te("running"),Fe("Resuming autonomous A* traverse...");return}(!Y||Y.plan.path_coords.length<2)&&await wt(O,b,[]),ae.current=0,Se.current=0,Ee.current=!1,k(O),he([O]),me(0),ue(Ve=>Ve.map(nt=>({...nt,detected:!1}))),te("running"),Fe("Autonomous traverse active — LiDAR scanning ahead")};we.useEffect(()=>{if(B!=="running")return;let Ve,nt=performance.now();const Rt=pn=>{const R=Math.min(.05,(pn-nt)/1e3);nt=pn;const V=Ie.current;if(!V||V.length<2){te("idle");return}if(Ee.current){Ve=requestAnimationFrame(Rt);return}const Z=Math.min(Math.max(0,ae.current),V.length-1),ne=Math.min(V.length-1,Z+7),$=V[ne],Ce=He.current;if(!$||!Ce){Ve=requestAnimationFrame(Rt);return}let Xe=($[0]!==Ce[0]||$[1]!==Ce[1]?Math.atan2($[0]-Ce[0],$[1]-Ce[1]):D.current)-D.current;for(;Xe>Math.PI;)Xe-=2*Math.PI;for(;Xe<-Math.PI;)Xe+=2*Math.PI;const Je=4.5*z.current*R,ft=Math.max(-Je,Math.min(Je,Xe*.35+Math.sign(Xe)*.01)),ht=D.current+(Math.abs(Xe)<.01?Xe:ft);D.current=ht,ze(ht),de(Math.max(-.45,Math.min(.45,Xe*.8)));const it=Math.max(.45,1-Math.min(.55,Math.abs(Xe)*.5)),yt=V.length-1-Z,Pt=yt<12?Math.max(.35,yt/12):1,St=26*z.current*it*Pt;A.current+=(St-A.current)*Math.min(1,R*4.5);const rn=R*A.current;for(Se.current+=rn,Ze.current+=rn*.65,ge(Ze.current);Se.current>=1&&ae.current<V.length-1;){Se.current-=1,ae.current+=1;const zt=V[ae.current];(ae.current%2===0||ae.current===V.length-1)&&he(yn=>[...yn,zt])}ae.current>=V.length&&(ae.current=Math.max(0,V.length-1));const pt=ae.current,et=V[pt],Cn=V[Math.min(pt+1,V.length-1)];if(!et||!Cn){Ve=requestAnimationFrame(Rt);return}const At=pt>=V.length-1?0:Se.current,Qt=et[0]+(Cn[0]-et[0])*At,_n=et[1]+(Cn[1]-et[1])*At;He.current=[Qt,_n],k([Qt,_n]);const Jt=Math.min(V.length-1,pt+45),Qn=Ne.current;let It=null;for(const zt of Qn){if(zt.detected)continue;if(Math.hypot(Qt-zt.r,_n-zt.c)<=zt.radius+36)for(let Xt=pt;Xt<=Jt;Xt++){const Rn=V[Xt];if(Math.hypot(Rn[0]-zt.r,Rn[1]-zt.c)<=zt.radius+3){It=zt;break}}if(It)break}if(It&&Me.current){const zt=It,yn=Ne.current.map(Xt=>Xt.id===zt.id?{...Xt,detected:!0}:Xt);Ne.current=yn,ue(yn),Zn(Qt,_n,yn,`OBSTACLE DETECTED at [${Math.round(zt.r)}, ${Math.round(zt.c)}] — Rover paused, analysing new safe route...`);return}if(pt>=V.length-1){A.current=0,de(0),te("arrived"),Fe("Destination reached safely!");return}Ve=requestAnimationFrame(Rt)};return Ve=requestAnimationFrame(Rt),()=>cancelAnimationFrame(Ve)},[B]);const wi=async Ve=>{if(!(!u||!h)){Pe(!0),at(null);try{const nt=await lw(u.id,h.id,Ve);je(nt),ut("segmentation")}catch(nt){const Rt=nt instanceof Error?nt.message:String(nt);at(Rt),console.error("Segmentation error:",nt)}finally{Pe(!1)}}},ls=()=>{switch(xt){case"slope":return(N==null?void 0:N.slope_preview_url)||(h==null?void 0:h.preview_url);case"costmap":return(N==null?void 0:N.costmap_preview_url)||(h==null?void 0:h.preview_url);case"segmentation":return(Ue==null?void 0:Ue.segmentation_url)||(u==null?void 0:u.preview_url);case"uncertainty":return(Ue==null?void 0:Ue.uncertainty_url)||(u==null?void 0:u.preview_url);case"dem":return h==null?void 0:h.preview_url;case"imagery":default:return(u==null?void 0:u.preview_url)||(h==null?void 0:h.preview_url)}},nr=S.jsx(aw,{heightmapUrl:h==null?void 0:h.heightmap_url,textureUrl:ls(),pathCoords:(Y==null?void 0:Y.plan.path_coords)||[],traversedPath:ee,startCoords:O,goalCoords:b,roverPos:ce,roverHeading:se,roverSteerAngle:q,wheelSpin:_e,simStatus:B,obstacles:le,elevationRange:(Ir=h==null?void 0:h.preview)!=null&&Ir.stats?{min:h.preview.stats.min_elevation_m,max:h.preview.stats.max_elevation_m}:void 0});return S.jsxs("div",{className:"flex flex-col min-h-screen bg-mars-900 text-slate-100",children:[S.jsx(Ov,{status:s,roverCallsign:n,datasetCount:o}),S.jsxs("main",{className:"flex-1 p-5 grid grid-cols-12 gap-5 max-w-[1920px] mx-auto w-full",children:[S.jsxs("section",{className:"col-span-12 lg:col-span-3 space-y-4",children:[S.jsx(Wv,{imageryRecord:u,demRecord:h,demPrimaryRecord:g,demOffsetRecord:y,onSelectImagery:Oe,onSelectDem:dt,onLoadSamples:Ge,isLoading:Ct,activeTerrainId:U,onSelectTerrain:fe}),S.jsx(Xv,{report:w,isValidating:_}),S.jsx(qv,{segmentationResult:Ue,isSegmenting:gt,error:$e,mcSamples:ot,onMcSamplesChange:Ye,onRunSegmentation:()=>wi(ot),canRun:!!(u&&h)&&!gt,activeLayer:xt,onSelectLayer:Ve=>ut(Ve)})]}),S.jsx("section",{className:"col-span-12 lg:col-span-6 flex flex-col",children:S.jsx(Yv,{imageryUrl:u==null?void 0:u.preview_url,demColormapUrl:h==null?void 0:h.preview_url,slopeUrl:N==null?void 0:N.slope_preview_url,costmapUrl:N==null?void 0:N.costmap_preview_url,segmentationUrl:Ue==null?void 0:Ue.segmentation_url,uncertaintyUrl:Ue==null?void 0:Ue.uncertainty_url,activeLayer:xt,onSelectLayer:ut,pathCoords:(Y==null?void 0:Y.plan.path_coords)||[],traversedPath:ee,exploredNodes:(Y==null?void 0:Y.plan.explored_nodes)||[],scienceTargets:(N==null?void 0:N.science_targets)||[],startCoords:O,goalCoords:b,onSetStart:Tt,onSetGoal:vn,obstacles:le,onAddObstacle:ui,onDropObstacleOnPath:di,onClearObstacles:Ii,roverPos:ce,roverHeading:se,roverSteerAngle:q,simStatus:B,simSpeed:Re,replanCount:ye,simLog:be,onToggleSim:Ui,onResetSim:jt,onChangeSimSpeed:ie,ThreeDViewer:nr})}),S.jsx("section",{className:"col-span-12 lg:col-span-3 space-y-4",children:S.jsx(ow,{analysis:N,pathPlan:Y,startCoords:O,goalCoords:b,onRunPlanner:()=>wt(),onSelectTargetGoal:Ve=>{H(Ve),wt(O,Ve)},onSwapStartGoal:hn,onClearPath:tr,isPlanning:pe,isAnalyzing:C})})]})]})},uw=()=>S.jsx(cw,{});av.createRoot(document.getElementById("root")).render(S.jsx(Jx.StrictMode,{children:S.jsx(uw,{})}));
