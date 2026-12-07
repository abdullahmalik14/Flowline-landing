var mE=Object.defineProperty;var gE=(o,e,t)=>e in o?mE(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var We=(o,e,t)=>gE(o,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();var cp={exports:{}},au={},fp={exports:{}},It={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pv;function _E(){if(Pv)return It;Pv=1;var o=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),n=Symbol.for("react.strict_mode"),r=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),l=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),_=Symbol.iterator;function g(z){return z===null||typeof z!="object"?null:(z=_&&z[_]||z["@@iterator"],typeof z=="function"?z:null)}var m={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,M={};function x(z,ae,ke){this.props=z,this.context=ae,this.refs=M,this.updater=ke||m}x.prototype.isReactComponent={},x.prototype.setState=function(z,ae){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,ae,"setState")},x.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function y(){}y.prototype=x.prototype;function b(z,ae,ke){this.props=z,this.context=ae,this.refs=M,this.updater=ke||m}var P=b.prototype=new y;P.constructor=b,E(P,x.prototype),P.isPureReactComponent=!0;var T=Array.isArray,O=Object.prototype.hasOwnProperty,I={current:null},L={key:!0,ref:!0,__self:!0,__source:!0};function k(z,ae,ke){var Q,he={},ye=null,ge=null;if(ae!=null)for(Q in ae.ref!==void 0&&(ge=ae.ref),ae.key!==void 0&&(ye=""+ae.key),ae)O.call(ae,Q)&&!L.hasOwnProperty(Q)&&(he[Q]=ae[Q]);var Te=arguments.length-2;if(Te===1)he.children=ke;else if(1<Te){for(var Pe=Array(Te),et=0;et<Te;et++)Pe[et]=arguments[et+2];he.children=Pe}if(z&&z.defaultProps)for(Q in Te=z.defaultProps,Te)he[Q]===void 0&&(he[Q]=Te[Q]);return{$$typeof:o,type:z,key:ye,ref:ge,props:he,_owner:I.current}}function C(z,ae){return{$$typeof:o,type:z.type,key:ae,ref:z.ref,props:z.props,_owner:z._owner}}function A(z){return typeof z=="object"&&z!==null&&z.$$typeof===o}function H(z){var ae={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(ke){return ae[ke]})}var Y=/\/+/g;function K(z,ae){return typeof z=="object"&&z!==null&&z.key!=null?H(""+z.key):ae.toString(36)}function se(z,ae,ke,Q,he){var ye=typeof z;(ye==="undefined"||ye==="boolean")&&(z=null);var ge=!1;if(z===null)ge=!0;else switch(ye){case"string":case"number":ge=!0;break;case"object":switch(z.$$typeof){case o:case e:ge=!0}}if(ge)return ge=z,he=he(ge),z=Q===""?"."+K(ge,0):Q,T(he)?(ke="",z!=null&&(ke=z.replace(Y,"$&/")+"/"),se(he,ae,ke,"",function(et){return et})):he!=null&&(A(he)&&(he=C(he,ke+(!he.key||ge&&ge.key===he.key?"":(""+he.key).replace(Y,"$&/")+"/")+z)),ae.push(he)),1;if(ge=0,Q=Q===""?".":Q+":",T(z))for(var Te=0;Te<z.length;Te++){ye=z[Te];var Pe=Q+K(ye,Te);ge+=se(ye,ae,ke,Pe,he)}else if(Pe=g(z),typeof Pe=="function")for(z=Pe.call(z),Te=0;!(ye=z.next()).done;)ye=ye.value,Pe=Q+K(ye,Te++),ge+=se(ye,ae,ke,Pe,he);else if(ye==="object")throw ae=String(z),Error("Objects are not valid as a React child (found: "+(ae==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":ae)+"). If you meant to render a collection of children, use an array instead.");return ge}function ce(z,ae,ke){if(z==null)return z;var Q=[],he=0;return se(z,Q,"","",function(ye){return ae.call(ke,ye,he++)}),Q}function ne(z){if(z._status===-1){var ae=z._result;ae=ae(),ae.then(function(ke){(z._status===0||z._status===-1)&&(z._status=1,z._result=ke)},function(ke){(z._status===0||z._status===-1)&&(z._status=2,z._result=ke)}),z._status===-1&&(z._status=0,z._result=ae)}if(z._status===1)return z._result.default;throw z._result}var Z={current:null},V={transition:null},ue={ReactCurrentDispatcher:Z,ReactCurrentBatchConfig:V,ReactCurrentOwner:I};function U(){throw Error("act(...) is not supported in production builds of React.")}return It.Children={map:ce,forEach:function(z,ae,ke){ce(z,function(){ae.apply(this,arguments)},ke)},count:function(z){var ae=0;return ce(z,function(){ae++}),ae},toArray:function(z){return ce(z,function(ae){return ae})||[]},only:function(z){if(!A(z))throw Error("React.Children.only expected to receive a single React element child.");return z}},It.Component=x,It.Fragment=t,It.Profiler=r,It.PureComponent=b,It.StrictMode=n,It.Suspense=f,It.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ue,It.act=U,It.cloneElement=function(z,ae,ke){if(z==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+z+".");var Q=E({},z.props),he=z.key,ye=z.ref,ge=z._owner;if(ae!=null){if(ae.ref!==void 0&&(ye=ae.ref,ge=I.current),ae.key!==void 0&&(he=""+ae.key),z.type&&z.type.defaultProps)var Te=z.type.defaultProps;for(Pe in ae)O.call(ae,Pe)&&!L.hasOwnProperty(Pe)&&(Q[Pe]=ae[Pe]===void 0&&Te!==void 0?Te[Pe]:ae[Pe])}var Pe=arguments.length-2;if(Pe===1)Q.children=ke;else if(1<Pe){Te=Array(Pe);for(var et=0;et<Pe;et++)Te[et]=arguments[et+2];Q.children=Te}return{$$typeof:o,type:z.type,key:he,ref:ye,props:Q,_owner:ge}},It.createContext=function(z){return z={$$typeof:l,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},z.Provider={$$typeof:a,_context:z},z.Consumer=z},It.createElement=k,It.createFactory=function(z){var ae=k.bind(null,z);return ae.type=z,ae},It.createRef=function(){return{current:null}},It.forwardRef=function(z){return{$$typeof:c,render:z}},It.isValidElement=A,It.lazy=function(z){return{$$typeof:p,_payload:{_status:-1,_result:z},_init:ne}},It.memo=function(z,ae){return{$$typeof:h,type:z,compare:ae===void 0?null:ae}},It.startTransition=function(z){var ae=V.transition;V.transition={};try{z()}finally{V.transition=ae}},It.unstable_act=U,It.useCallback=function(z,ae){return Z.current.useCallback(z,ae)},It.useContext=function(z){return Z.current.useContext(z)},It.useDebugValue=function(){},It.useDeferredValue=function(z){return Z.current.useDeferredValue(z)},It.useEffect=function(z,ae){return Z.current.useEffect(z,ae)},It.useId=function(){return Z.current.useId()},It.useImperativeHandle=function(z,ae,ke){return Z.current.useImperativeHandle(z,ae,ke)},It.useInsertionEffect=function(z,ae){return Z.current.useInsertionEffect(z,ae)},It.useLayoutEffect=function(z,ae){return Z.current.useLayoutEffect(z,ae)},It.useMemo=function(z,ae){return Z.current.useMemo(z,ae)},It.useReducer=function(z,ae,ke){return Z.current.useReducer(z,ae,ke)},It.useRef=function(z){return Z.current.useRef(z)},It.useState=function(z){return Z.current.useState(z)},It.useSyncExternalStore=function(z,ae,ke){return Z.current.useSyncExternalStore(z,ae,ke)},It.useTransition=function(){return Z.current.useTransition()},It.version="18.3.1",It}var Nv;function Ag(){return Nv||(Nv=1,fp.exports=_E()),fp.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lv;function vE(){if(Lv)return au;Lv=1;var o=Ag(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),n=Object.prototype.hasOwnProperty,r=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function l(c,f,h){var p,_={},g=null,m=null;h!==void 0&&(g=""+h),f.key!==void 0&&(g=""+f.key),f.ref!==void 0&&(m=f.ref);for(p in f)n.call(f,p)&&!a.hasOwnProperty(p)&&(_[p]=f[p]);if(c&&c.defaultProps)for(p in f=c.defaultProps,f)_[p]===void 0&&(_[p]=f[p]);return{$$typeof:e,type:c,key:g,ref:m,props:_,_owner:r.current}}return au.Fragment=t,au.jsx=l,au.jsxs=l,au}var Dv;function xE(){return Dv||(Dv=1,cp.exports=vE()),cp.exports}var w=xE(),Vt=Ag(),of={},dp={exports:{}},bi={},hp={exports:{}},pp={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Iv;function yE(){return Iv||(Iv=1,(function(o){function e(V,ue){var U=V.length;V.push(ue);e:for(;0<U;){var z=U-1>>>1,ae=V[z];if(0<r(ae,ue))V[z]=ue,V[U]=ae,U=z;else break e}}function t(V){return V.length===0?null:V[0]}function n(V){if(V.length===0)return null;var ue=V[0],U=V.pop();if(U!==ue){V[0]=U;e:for(var z=0,ae=V.length,ke=ae>>>1;z<ke;){var Q=2*(z+1)-1,he=V[Q],ye=Q+1,ge=V[ye];if(0>r(he,U))ye<ae&&0>r(ge,he)?(V[z]=ge,V[ye]=U,z=ye):(V[z]=he,V[Q]=U,z=Q);else if(ye<ae&&0>r(ge,U))V[z]=ge,V[ye]=U,z=ye;else break e}}return ue}function r(V,ue){var U=V.sortIndex-ue.sortIndex;return U!==0?U:V.id-ue.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;o.unstable_now=function(){return a.now()}}else{var l=Date,c=l.now();o.unstable_now=function(){return l.now()-c}}var f=[],h=[],p=1,_=null,g=3,m=!1,E=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,b=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(V){for(var ue=t(h);ue!==null;){if(ue.callback===null)n(h);else if(ue.startTime<=V)n(h),ue.sortIndex=ue.expirationTime,e(f,ue);else break;ue=t(h)}}function T(V){if(M=!1,P(V),!E)if(t(f)!==null)E=!0,ne(O);else{var ue=t(h);ue!==null&&Z(T,ue.startTime-V)}}function O(V,ue){E=!1,M&&(M=!1,y(k),k=-1),m=!0;var U=g;try{for(P(ue),_=t(f);_!==null&&(!(_.expirationTime>ue)||V&&!H());){var z=_.callback;if(typeof z=="function"){_.callback=null,g=_.priorityLevel;var ae=z(_.expirationTime<=ue);ue=o.unstable_now(),typeof ae=="function"?_.callback=ae:_===t(f)&&n(f),P(ue)}else n(f);_=t(f)}if(_!==null)var ke=!0;else{var Q=t(h);Q!==null&&Z(T,Q.startTime-ue),ke=!1}return ke}finally{_=null,g=U,m=!1}}var I=!1,L=null,k=-1,C=5,A=-1;function H(){return!(o.unstable_now()-A<C)}function Y(){if(L!==null){var V=o.unstable_now();A=V;var ue=!0;try{ue=L(!0,V)}finally{ue?K():(I=!1,L=null)}}else I=!1}var K;if(typeof b=="function")K=function(){b(Y)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,ce=se.port2;se.port1.onmessage=Y,K=function(){ce.postMessage(null)}}else K=function(){x(Y,0)};function ne(V){L=V,I||(I=!0,K())}function Z(V,ue){k=x(function(){V(o.unstable_now())},ue)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(V){V.callback=null},o.unstable_continueExecution=function(){E||m||(E=!0,ne(O))},o.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<V?Math.floor(1e3/V):5},o.unstable_getCurrentPriorityLevel=function(){return g},o.unstable_getFirstCallbackNode=function(){return t(f)},o.unstable_next=function(V){switch(g){case 1:case 2:case 3:var ue=3;break;default:ue=g}var U=g;g=ue;try{return V()}finally{g=U}},o.unstable_pauseExecution=function(){},o.unstable_requestPaint=function(){},o.unstable_runWithPriority=function(V,ue){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var U=g;g=V;try{return ue()}finally{g=U}},o.unstable_scheduleCallback=function(V,ue,U){var z=o.unstable_now();switch(typeof U=="object"&&U!==null?(U=U.delay,U=typeof U=="number"&&0<U?z+U:z):U=z,V){case 1:var ae=-1;break;case 2:ae=250;break;case 5:ae=1073741823;break;case 4:ae=1e4;break;default:ae=5e3}return ae=U+ae,V={id:p++,callback:ue,priorityLevel:V,startTime:U,expirationTime:ae,sortIndex:-1},U>z?(V.sortIndex=U,e(h,V),t(f)===null&&V===t(h)&&(M?(y(k),k=-1):M=!0,Z(T,U-z))):(V.sortIndex=ae,e(f,V),E||m||(E=!0,ne(O))),V},o.unstable_shouldYield=H,o.unstable_wrapCallback=function(V){var ue=g;return function(){var U=g;g=ue;try{return V.apply(this,arguments)}finally{g=U}}}})(pp)),pp}var Uv;function SE(){return Uv||(Uv=1,hp.exports=yE()),hp.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fv;function ME(){if(Fv)return bi;Fv=1;var o=Ag(),e=SE();function t(i){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+i,u=1;u<arguments.length;u++)s+="&args[]="+encodeURIComponent(arguments[u]);return"Minified React error #"+i+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var n=new Set,r={};function a(i,s){l(i,s),l(i+"Capture",s)}function l(i,s){for(r[i]=s,i=0;i<s.length;i++)n.add(s[i])}var c=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},_={};function g(i){return f.call(_,i)?!0:f.call(p,i)?!1:h.test(i)?_[i]=!0:(p[i]=!0,!1)}function m(i,s,u,d){if(u!==null&&u.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return d?!1:u!==null?!u.acceptsBooleans:(i=i.toLowerCase().slice(0,5),i!=="data-"&&i!=="aria-");default:return!1}}function E(i,s,u,d){if(s===null||typeof s>"u"||m(i,s,u,d))return!0;if(d)return!1;if(u!==null)switch(u.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function M(i,s,u,d,v,S,R){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=d,this.attributeNamespace=v,this.mustUseProperty=u,this.propertyName=i,this.type=s,this.sanitizeURL=S,this.removeEmptyString=R}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(i){x[i]=new M(i,0,!1,i,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(i){var s=i[0];x[s]=new M(s,1,!1,i[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(i){x[i]=new M(i,2,!1,i.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(i){x[i]=new M(i,2,!1,i,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(i){x[i]=new M(i,3,!1,i.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(i){x[i]=new M(i,3,!0,i,null,!1,!1)}),["capture","download"].forEach(function(i){x[i]=new M(i,4,!1,i,null,!1,!1)}),["cols","rows","size","span"].forEach(function(i){x[i]=new M(i,6,!1,i,null,!1,!1)}),["rowSpan","start"].forEach(function(i){x[i]=new M(i,5,!1,i.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function b(i){return i[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(i){var s=i.replace(y,b);x[s]=new M(s,1,!1,i,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(i){var s=i.replace(y,b);x[s]=new M(s,1,!1,i,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(i){var s=i.replace(y,b);x[s]=new M(s,1,!1,i,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(i){x[i]=new M(i,1,!1,i.toLowerCase(),null,!1,!1)}),x.xlinkHref=new M("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(i){x[i]=new M(i,1,!1,i.toLowerCase(),null,!0,!0)});function P(i,s,u,d){var v=x.hasOwnProperty(s)?x[s]:null;(v!==null?v.type!==0:d||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(E(s,u,v,d)&&(u=null),d||v===null?g(s)&&(u===null?i.removeAttribute(s):i.setAttribute(s,""+u)):v.mustUseProperty?i[v.propertyName]=u===null?v.type===3?!1:"":u:(s=v.attributeName,d=v.attributeNamespace,u===null?i.removeAttribute(s):(v=v.type,u=v===3||v===4&&u===!0?"":""+u,d?i.setAttributeNS(d,s,u):i.setAttribute(s,u))))}var T=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,O=Symbol.for("react.element"),I=Symbol.for("react.portal"),L=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),C=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),H=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),ce=Symbol.for("react.memo"),ne=Symbol.for("react.lazy"),Z=Symbol.for("react.offscreen"),V=Symbol.iterator;function ue(i){return i===null||typeof i!="object"?null:(i=V&&i[V]||i["@@iterator"],typeof i=="function"?i:null)}var U=Object.assign,z;function ae(i){if(z===void 0)try{throw Error()}catch(u){var s=u.stack.trim().match(/\n( *(at )?)/);z=s&&s[1]||""}return`
`+z+i}var ke=!1;function Q(i,s){if(!i||ke)return"";ke=!0;var u=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(fe){var d=fe}Reflect.construct(i,[],s)}else{try{s.call()}catch(fe){d=fe}i.call(s.prototype)}else{try{throw Error()}catch(fe){d=fe}i()}}catch(fe){if(fe&&d&&typeof fe.stack=="string"){for(var v=fe.stack.split(`
`),S=d.stack.split(`
`),R=v.length-1,B=S.length-1;1<=R&&0<=B&&v[R]!==S[B];)B--;for(;1<=R&&0<=B;R--,B--)if(v[R]!==S[B]){if(R!==1||B!==1)do if(R--,B--,0>B||v[R]!==S[B]){var W=`
`+v[R].replace(" at new "," at ");return i.displayName&&W.includes("<anonymous>")&&(W=W.replace("<anonymous>",i.displayName)),W}while(1<=R&&0<=B);break}}}finally{ke=!1,Error.prepareStackTrace=u}return(i=i?i.displayName||i.name:"")?ae(i):""}function he(i){switch(i.tag){case 5:return ae(i.type);case 16:return ae("Lazy");case 13:return ae("Suspense");case 19:return ae("SuspenseList");case 0:case 2:case 15:return i=Q(i.type,!1),i;case 11:return i=Q(i.type.render,!1),i;case 1:return i=Q(i.type,!0),i;default:return""}}function ye(i){if(i==null)return null;if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case L:return"Fragment";case I:return"Portal";case C:return"Profiler";case k:return"StrictMode";case K:return"Suspense";case se:return"SuspenseList"}if(typeof i=="object")switch(i.$$typeof){case H:return(i.displayName||"Context")+".Consumer";case A:return(i._context.displayName||"Context")+".Provider";case Y:var s=i.render;return i=i.displayName,i||(i=s.displayName||s.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case ce:return s=i.displayName||null,s!==null?s:ye(i.type)||"Memo";case ne:s=i._payload,i=i._init;try{return ye(i(s))}catch{}}return null}function ge(i){var s=i.type;switch(i.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return i=s.render,i=i.displayName||i.name||"",s.displayName||(i!==""?"ForwardRef("+i+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ye(s);case 8:return s===k?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function Te(i){switch(typeof i){case"boolean":case"number":case"string":case"undefined":return i;case"object":return i;default:return""}}function Pe(i){var s=i.type;return(i=i.nodeName)&&i.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function et(i){var s=Pe(i)?"checked":"value",u=Object.getOwnPropertyDescriptor(i.constructor.prototype,s),d=""+i[s];if(!i.hasOwnProperty(s)&&typeof u<"u"&&typeof u.get=="function"&&typeof u.set=="function"){var v=u.get,S=u.set;return Object.defineProperty(i,s,{configurable:!0,get:function(){return v.call(this)},set:function(R){d=""+R,S.call(this,R)}}),Object.defineProperty(i,s,{enumerable:u.enumerable}),{getValue:function(){return d},setValue:function(R){d=""+R},stopTracking:function(){i._valueTracker=null,delete i[s]}}}}function yt(i){i._valueTracker||(i._valueTracker=et(i))}function lt(i){if(!i)return!1;var s=i._valueTracker;if(!s)return!0;var u=s.getValue(),d="";return i&&(d=Pe(i)?i.checked?"true":"false":i.value),i=d,i!==u?(s.setValue(i),!0):!1}function tt(i){if(i=i||(typeof document<"u"?document:void 0),typeof i>"u")return null;try{return i.activeElement||i.body}catch{return i.body}}function j(i,s){var u=s.checked;return U({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:u??i._wrapperState.initialChecked})}function Wt(i,s){var u=s.defaultValue==null?"":s.defaultValue,d=s.checked!=null?s.checked:s.defaultChecked;u=Te(s.value!=null?s.value:u),i._wrapperState={initialChecked:d,initialValue:u,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function dt(i,s){s=s.checked,s!=null&&P(i,"checked",s,!1)}function J(i,s){dt(i,s);var u=Te(s.value),d=s.type;if(u!=null)d==="number"?(u===0&&i.value===""||i.value!=u)&&(i.value=""+u):i.value!==""+u&&(i.value=""+u);else if(d==="submit"||d==="reset"){i.removeAttribute("value");return}s.hasOwnProperty("value")?Rt(i,s.type,u):s.hasOwnProperty("defaultValue")&&Rt(i,s.type,Te(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(i.defaultChecked=!!s.defaultChecked)}function je(i,s,u){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var d=s.type;if(!(d!=="submit"&&d!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+i._wrapperState.initialValue,u||s===i.value||(i.value=s),i.defaultValue=s}u=i.name,u!==""&&(i.name=""),i.defaultChecked=!!i._wrapperState.initialChecked,u!==""&&(i.name=u)}function Rt(i,s,u){(s!=="number"||tt(i.ownerDocument)!==i)&&(u==null?i.defaultValue=""+i._wrapperState.initialValue:i.defaultValue!==""+u&&(i.defaultValue=""+u))}var qe=Array.isArray;function F(i,s,u,d){if(i=i.options,s){s={};for(var v=0;v<u.length;v++)s["$"+u[v]]=!0;for(u=0;u<i.length;u++)v=s.hasOwnProperty("$"+i[u].value),i[u].selected!==v&&(i[u].selected=v),v&&d&&(i[u].defaultSelected=!0)}else{for(u=""+Te(u),s=null,v=0;v<i.length;v++){if(i[v].value===u){i[v].selected=!0,d&&(i[v].defaultSelected=!0);return}s!==null||i[v].disabled||(s=i[v])}s!==null&&(s.selected=!0)}}function N(i,s){if(s.dangerouslySetInnerHTML!=null)throw Error(t(91));return U({},s,{value:void 0,defaultValue:void 0,children:""+i._wrapperState.initialValue})}function ie(i,s){var u=s.value;if(u==null){if(u=s.children,s=s.defaultValue,u!=null){if(s!=null)throw Error(t(92));if(qe(u)){if(1<u.length)throw Error(t(93));u=u[0]}s=u}s==null&&(s=""),u=s}i._wrapperState={initialValue:Te(u)}}function ve(i,s){var u=Te(s.value),d=Te(s.defaultValue);u!=null&&(u=""+u,u!==i.value&&(i.value=u),s.defaultValue==null&&i.defaultValue!==u&&(i.defaultValue=u)),d!=null&&(i.defaultValue=""+d)}function _e(i){var s=i.textContent;s===i._wrapperState.initialValue&&s!==""&&s!==null&&(i.value=s)}function me(i){switch(i){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function De(i,s){return i==null||i==="http://www.w3.org/1999/xhtml"?me(s):i==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":i}var Re,Ue=(function(i){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,u,d,v){MSApp.execUnsafeLocalFunction(function(){return i(s,u,d,v)})}:i})(function(i,s){if(i.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in i)i.innerHTML=s;else{for(Re=Re||document.createElement("div"),Re.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=Re.firstChild;i.firstChild;)i.removeChild(i.firstChild);for(;s.firstChild;)i.appendChild(s.firstChild)}});function mt(i,s){if(s){var u=i.firstChild;if(u&&u===i.lastChild&&u.nodeType===3){u.nodeValue=s;return}}i.textContent=s}var Ee={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},be=["Webkit","ms","Moz","O"];Object.keys(Ee).forEach(function(i){be.forEach(function(s){s=s+i.charAt(0).toUpperCase()+i.substring(1),Ee[s]=Ee[i]})});function st(i,s,u){return s==null||typeof s=="boolean"||s===""?"":u||typeof s!="number"||s===0||Ee.hasOwnProperty(i)&&Ee[i]?(""+s).trim():s+"px"}function it(i,s){i=i.style;for(var u in s)if(s.hasOwnProperty(u)){var d=u.indexOf("--")===0,v=st(u,s[u],d);u==="float"&&(u="cssFloat"),d?i.setProperty(u,v):i[u]=v}}var Ve=U({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function St(i,s){if(s){if(Ve[i]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(t(137,i));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(t(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(t(61))}if(s.style!=null&&typeof s.style!="object")throw Error(t(62))}}function ot(i,s){if(i.indexOf("-")===-1)return typeof s.is=="string";switch(i){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Lt=null;function G(i){return i=i.target||i.srcElement||window,i.correspondingUseElement&&(i=i.correspondingUseElement),i.nodeType===3?i.parentNode:i}var Ne=null,de=null,pe=null;function Le(i){if(i=Xl(i)){if(typeof Ne!="function")throw Error(t(280));var s=i.stateNode;s&&(s=yc(s),Ne(i.stateNode,i.type,s))}}function Ie(i){de?pe?pe.push(i):pe=[i]:de=i}function ht(){if(de){var i=de,s=pe;if(pe=de=null,Le(i),s)for(i=0;i<s.length;i++)Le(s[i])}}function Ft(i,s){return i(s)}function on(){}var ze=!1;function Ke(i,s,u){if(ze)return i(s,u);ze=!0;try{return Ft(i,s,u)}finally{ze=!1,(de!==null||pe!==null)&&(on(),ht())}}function _t(i,s){var u=i.stateNode;if(u===null)return null;var d=yc(u);if(d===null)return null;u=d[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(d=!d.disabled)||(i=i.type,d=!(i==="button"||i==="input"||i==="select"||i==="textarea")),i=!d;break e;default:i=!1}if(i)return null;if(u&&typeof u!="function")throw Error(t(231,s,typeof u));return u}var Fe=!1;if(c)try{var ut={};Object.defineProperty(ut,"passive",{get:function(){Fe=!0}}),window.addEventListener("test",ut,ut),window.removeEventListener("test",ut,ut)}catch{Fe=!1}function Qe(i,s,u,d,v,S,R,B,W){var fe=Array.prototype.slice.call(arguments,3);try{s.apply(u,fe)}catch(Me){this.onError(Me)}}var at=!1,rn=null,Mt=!1,jt=null,yn={onError:function(i){at=!0,rn=i}};function Yt(i,s,u,d,v,S,R,B,W){at=!1,rn=null,Qe.apply(yn,arguments)}function qt(i,s,u,d,v,S,R,B,W){if(Yt.apply(this,arguments),at){if(at){var fe=rn;at=!1,rn=null}else throw Error(t(198));Mt||(Mt=!0,jt=fe)}}function Dt(i){var s=i,u=i;if(i.alternate)for(;s.return;)s=s.return;else{i=s;do s=i,(s.flags&4098)!==0&&(u=s.return),i=s.return;while(i)}return s.tag===3?u:null}function Zn(i){if(i.tag===13){var s=i.memoizedState;if(s===null&&(i=i.alternate,i!==null&&(s=i.memoizedState)),s!==null)return s.dehydrated}return null}function Qt(i){if(Dt(i)!==i)throw Error(t(188))}function Xn(i){var s=i.alternate;if(!s){if(s=Dt(i),s===null)throw Error(t(188));return s!==i?null:i}for(var u=i,d=s;;){var v=u.return;if(v===null)break;var S=v.alternate;if(S===null){if(d=v.return,d!==null){u=d;continue}break}if(v.child===S.child){for(S=v.child;S;){if(S===u)return Qt(v),i;if(S===d)return Qt(v),s;S=S.sibling}throw Error(t(188))}if(u.return!==d.return)u=v,d=S;else{for(var R=!1,B=v.child;B;){if(B===u){R=!0,u=v,d=S;break}if(B===d){R=!0,d=v,u=S;break}B=B.sibling}if(!R){for(B=S.child;B;){if(B===u){R=!0,u=S,d=v;break}if(B===d){R=!0,d=S,u=v;break}B=B.sibling}if(!R)throw Error(t(189))}}if(u.alternate!==d)throw Error(t(190))}if(u.tag!==3)throw Error(t(188));return u.stateNode.current===u?i:s}function D(i){return i=Xn(i),i!==null?X(i):null}function X(i){if(i.tag===5||i.tag===6)return i;for(i=i.child;i!==null;){var s=X(i);if(s!==null)return s;i=i.sibling}return null}var te=e.unstable_scheduleCallback,re=e.unstable_cancelCallback,$=e.unstable_shouldYield,Ae=e.unstable_requestPaint,xe=e.unstable_now,Oe=e.unstable_getCurrentPriorityLevel,He=e.unstable_ImmediatePriority,pt=e.unstable_UserBlockingPriority,gt=e.unstable_NormalPriority,Xe=e.unstable_LowPriority,xt=e.unstable_IdlePriority,Ut=null,Tt=null;function an(i){if(Tt&&typeof Tt.onCommitFiberRoot=="function")try{Tt.onCommitFiberRoot(Ut,i,void 0,(i.current.flags&128)===128)}catch{}}var wt=Math.clz32?Math.clz32:Bt,rt=Math.log,Mr=Math.LN2;function Bt(i){return i>>>=0,i===0?32:31-(rt(i)/Mr|0)|0}var Qn=64,Er=4194304;function Pn(i){switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return i&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return i}}function kr(i,s){var u=i.pendingLanes;if(u===0)return 0;var d=0,v=i.suspendedLanes,S=i.pingedLanes,R=u&268435455;if(R!==0){var B=R&~v;B!==0?d=Pn(B):(S&=R,S!==0&&(d=Pn(S)))}else R=u&~v,R!==0?d=Pn(R):S!==0&&(d=Pn(S));if(d===0)return 0;if(s!==0&&s!==d&&(s&v)===0&&(v=d&-d,S=s&-s,v>=S||v===16&&(S&4194240)!==0))return s;if((d&4)!==0&&(d|=u&16),s=i.entangledLanes,s!==0)for(i=i.entanglements,s&=d;0<s;)u=31-wt(s),v=1<<u,d|=i[u],s&=~v;return d}function tn(i,s){switch(i){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function rr(i,s){for(var u=i.suspendedLanes,d=i.pingedLanes,v=i.expirationTimes,S=i.pendingLanes;0<S;){var R=31-wt(S),B=1<<R,W=v[R];W===-1?((B&u)===0||(B&d)!==0)&&(v[R]=tn(B,s)):W<=s&&(i.expiredLanes|=B),S&=~B}}function Jr(i){return i=i.pendingLanes&-1073741825,i!==0?i:i&1073741824?1073741824:0}function fi(){var i=Qn;return Qn<<=1,(Qn&4194240)===0&&(Qn=64),i}function sr(i){for(var s=[],u=0;31>u;u++)s.push(i);return s}function Ei(i,s,u){i.pendingLanes|=s,s!==536870912&&(i.suspendedLanes=0,i.pingedLanes=0),i=i.eventTimes,s=31-wt(s),i[s]=u}function rc(i,s){var u=i.pendingLanes&~s;i.pendingLanes=s,i.suspendedLanes=0,i.pingedLanes=0,i.expiredLanes&=s,i.mutableReadLanes&=s,i.entangledLanes&=s,s=i.entanglements;var d=i.eventTimes;for(i=i.expirationTimes;0<u;){var v=31-wt(u),S=1<<v;s[v]=0,d[v]=-1,i[v]=-1,u&=~S}}function Dd(i,s){var u=i.entangledLanes|=s;for(i=i.entanglements;u;){var d=31-wt(u),v=1<<d;v&s|i[d]&s&&(i[d]|=s),u&=~v}}var $t=0;function l_(i){return i&=-i,1<i?4<i?(i&268435455)!==0?16:536870912:4:1}var u_,Id,c_,f_,d_,Ud=!1,sc=[],Cs=null,Rs=null,bs=null,Pl=new Map,Nl=new Map,Ps=[],OM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function h_(i,s){switch(i){case"focusin":case"focusout":Cs=null;break;case"dragenter":case"dragleave":Rs=null;break;case"mouseover":case"mouseout":bs=null;break;case"pointerover":case"pointerout":Pl.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":Nl.delete(s.pointerId)}}function Ll(i,s,u,d,v,S){return i===null||i.nativeEvent!==S?(i={blockedOn:s,domEventName:u,eventSystemFlags:d,nativeEvent:S,targetContainers:[v]},s!==null&&(s=Xl(s),s!==null&&Id(s)),i):(i.eventSystemFlags|=d,s=i.targetContainers,v!==null&&s.indexOf(v)===-1&&s.push(v),i)}function kM(i,s,u,d,v){switch(s){case"focusin":return Cs=Ll(Cs,i,s,u,d,v),!0;case"dragenter":return Rs=Ll(Rs,i,s,u,d,v),!0;case"mouseover":return bs=Ll(bs,i,s,u,d,v),!0;case"pointerover":var S=v.pointerId;return Pl.set(S,Ll(Pl.get(S)||null,i,s,u,d,v)),!0;case"gotpointercapture":return S=v.pointerId,Nl.set(S,Ll(Nl.get(S)||null,i,s,u,d,v)),!0}return!1}function p_(i){var s=So(i.target);if(s!==null){var u=Dt(s);if(u!==null){if(s=u.tag,s===13){if(s=Zn(u),s!==null){i.blockedOn=s,d_(i.priority,function(){c_(u)});return}}else if(s===3&&u.stateNode.current.memoizedState.isDehydrated){i.blockedOn=u.tag===3?u.stateNode.containerInfo:null;return}}}i.blockedOn=null}function oc(i){if(i.blockedOn!==null)return!1;for(var s=i.targetContainers;0<s.length;){var u=Od(i.domEventName,i.eventSystemFlags,s[0],i.nativeEvent);if(u===null){u=i.nativeEvent;var d=new u.constructor(u.type,u);Lt=d,u.target.dispatchEvent(d),Lt=null}else return s=Xl(u),s!==null&&Id(s),i.blockedOn=u,!1;s.shift()}return!0}function m_(i,s,u){oc(i)&&u.delete(s)}function zM(){Ud=!1,Cs!==null&&oc(Cs)&&(Cs=null),Rs!==null&&oc(Rs)&&(Rs=null),bs!==null&&oc(bs)&&(bs=null),Pl.forEach(m_),Nl.forEach(m_)}function Dl(i,s){i.blockedOn===s&&(i.blockedOn=null,Ud||(Ud=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,zM)))}function Il(i){function s(v){return Dl(v,i)}if(0<sc.length){Dl(sc[0],i);for(var u=1;u<sc.length;u++){var d=sc[u];d.blockedOn===i&&(d.blockedOn=null)}}for(Cs!==null&&Dl(Cs,i),Rs!==null&&Dl(Rs,i),bs!==null&&Dl(bs,i),Pl.forEach(s),Nl.forEach(s),u=0;u<Ps.length;u++)d=Ps[u],d.blockedOn===i&&(d.blockedOn=null);for(;0<Ps.length&&(u=Ps[0],u.blockedOn===null);)p_(u),u.blockedOn===null&&Ps.shift()}var fa=T.ReactCurrentBatchConfig,ac=!0;function BM(i,s,u,d){var v=$t,S=fa.transition;fa.transition=null;try{$t=1,Fd(i,s,u,d)}finally{$t=v,fa.transition=S}}function HM(i,s,u,d){var v=$t,S=fa.transition;fa.transition=null;try{$t=4,Fd(i,s,u,d)}finally{$t=v,fa.transition=S}}function Fd(i,s,u,d){if(ac){var v=Od(i,s,u,d);if(v===null)eh(i,s,d,lc,u),h_(i,d);else if(kM(v,i,s,u,d))d.stopPropagation();else if(h_(i,d),s&4&&-1<OM.indexOf(i)){for(;v!==null;){var S=Xl(v);if(S!==null&&u_(S),S=Od(i,s,u,d),S===null&&eh(i,s,d,lc,u),S===v)break;v=S}v!==null&&d.stopPropagation()}else eh(i,s,d,null,u)}}var lc=null;function Od(i,s,u,d){if(lc=null,i=G(d),i=So(i),i!==null)if(s=Dt(i),s===null)i=null;else if(u=s.tag,u===13){if(i=Zn(s),i!==null)return i;i=null}else if(u===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;i=null}else s!==i&&(i=null);return lc=i,null}function g_(i){switch(i){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Oe()){case He:return 1;case pt:return 4;case gt:case Xe:return 16;case xt:return 536870912;default:return 16}default:return 16}}var Ns=null,kd=null,uc=null;function __(){if(uc)return uc;var i,s=kd,u=s.length,d,v="value"in Ns?Ns.value:Ns.textContent,S=v.length;for(i=0;i<u&&s[i]===v[i];i++);var R=u-i;for(d=1;d<=R&&s[u-d]===v[S-d];d++);return uc=v.slice(i,1<d?1-d:void 0)}function cc(i){var s=i.keyCode;return"charCode"in i?(i=i.charCode,i===0&&s===13&&(i=13)):i=s,i===10&&(i=13),32<=i||i===13?i:0}function fc(){return!0}function v_(){return!1}function Hi(i){function s(u,d,v,S,R){this._reactName=u,this._targetInst=v,this.type=d,this.nativeEvent=S,this.target=R,this.currentTarget=null;for(var B in i)i.hasOwnProperty(B)&&(u=i[B],this[B]=u?u(S):S[B]);return this.isDefaultPrevented=(S.defaultPrevented!=null?S.defaultPrevented:S.returnValue===!1)?fc:v_,this.isPropagationStopped=v_,this}return U(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var u=this.nativeEvent;u&&(u.preventDefault?u.preventDefault():typeof u.returnValue!="unknown"&&(u.returnValue=!1),this.isDefaultPrevented=fc)},stopPropagation:function(){var u=this.nativeEvent;u&&(u.stopPropagation?u.stopPropagation():typeof u.cancelBubble!="unknown"&&(u.cancelBubble=!0),this.isPropagationStopped=fc)},persist:function(){},isPersistent:fc}),s}var da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(i){return i.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zd=Hi(da),Ul=U({},da,{view:0,detail:0}),VM=Hi(Ul),Bd,Hd,Fl,dc=U({},Ul,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Gd,button:0,buttons:0,relatedTarget:function(i){return i.relatedTarget===void 0?i.fromElement===i.srcElement?i.toElement:i.fromElement:i.relatedTarget},movementX:function(i){return"movementX"in i?i.movementX:(i!==Fl&&(Fl&&i.type==="mousemove"?(Bd=i.screenX-Fl.screenX,Hd=i.screenY-Fl.screenY):Hd=Bd=0,Fl=i),Bd)},movementY:function(i){return"movementY"in i?i.movementY:Hd}}),x_=Hi(dc),GM=U({},dc,{dataTransfer:0}),WM=Hi(GM),jM=U({},Ul,{relatedTarget:0}),Vd=Hi(jM),XM=U({},da,{animationName:0,elapsedTime:0,pseudoElement:0}),YM=Hi(XM),qM=U({},da,{clipboardData:function(i){return"clipboardData"in i?i.clipboardData:window.clipboardData}}),$M=Hi(qM),KM=U({},da,{data:0}),y_=Hi(KM),ZM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},QM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},JM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function e1(i){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(i):(i=JM[i])?!!s[i]:!1}function Gd(){return e1}var t1=U({},Ul,{key:function(i){if(i.key){var s=ZM[i.key]||i.key;if(s!=="Unidentified")return s}return i.type==="keypress"?(i=cc(i),i===13?"Enter":String.fromCharCode(i)):i.type==="keydown"||i.type==="keyup"?QM[i.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Gd,charCode:function(i){return i.type==="keypress"?cc(i):0},keyCode:function(i){return i.type==="keydown"||i.type==="keyup"?i.keyCode:0},which:function(i){return i.type==="keypress"?cc(i):i.type==="keydown"||i.type==="keyup"?i.keyCode:0}}),n1=Hi(t1),i1=U({},dc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),S_=Hi(i1),r1=U({},Ul,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Gd}),s1=Hi(r1),o1=U({},da,{propertyName:0,elapsedTime:0,pseudoElement:0}),a1=Hi(o1),l1=U({},dc,{deltaX:function(i){return"deltaX"in i?i.deltaX:"wheelDeltaX"in i?-i.wheelDeltaX:0},deltaY:function(i){return"deltaY"in i?i.deltaY:"wheelDeltaY"in i?-i.wheelDeltaY:"wheelDelta"in i?-i.wheelDelta:0},deltaZ:0,deltaMode:0}),u1=Hi(l1),c1=[9,13,27,32],Wd=c&&"CompositionEvent"in window,Ol=null;c&&"documentMode"in document&&(Ol=document.documentMode);var f1=c&&"TextEvent"in window&&!Ol,M_=c&&(!Wd||Ol&&8<Ol&&11>=Ol),E_=" ",w_=!1;function T_(i,s){switch(i){case"keyup":return c1.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function A_(i){return i=i.detail,typeof i=="object"&&"data"in i?i.data:null}var ha=!1;function d1(i,s){switch(i){case"compositionend":return A_(s);case"keypress":return s.which!==32?null:(w_=!0,E_);case"textInput":return i=s.data,i===E_&&w_?null:i;default:return null}}function h1(i,s){if(ha)return i==="compositionend"||!Wd&&T_(i,s)?(i=__(),uc=kd=Ns=null,ha=!1,i):null;switch(i){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return M_&&s.locale!=="ko"?null:s.data;default:return null}}var p1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function C_(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s==="input"?!!p1[i.type]:s==="textarea"}function R_(i,s,u,d){Ie(d),s=_c(s,"onChange"),0<s.length&&(u=new zd("onChange","change",null,u,d),i.push({event:u,listeners:s}))}var kl=null,zl=null;function m1(i){X_(i,0)}function hc(i){var s=va(i);if(lt(s))return i}function g1(i,s){if(i==="change")return s}var b_=!1;if(c){var jd;if(c){var Xd="oninput"in document;if(!Xd){var P_=document.createElement("div");P_.setAttribute("oninput","return;"),Xd=typeof P_.oninput=="function"}jd=Xd}else jd=!1;b_=jd&&(!document.documentMode||9<document.documentMode)}function N_(){kl&&(kl.detachEvent("onpropertychange",L_),zl=kl=null)}function L_(i){if(i.propertyName==="value"&&hc(zl)){var s=[];R_(s,zl,i,G(i)),Ke(m1,s)}}function _1(i,s,u){i==="focusin"?(N_(),kl=s,zl=u,kl.attachEvent("onpropertychange",L_)):i==="focusout"&&N_()}function v1(i){if(i==="selectionchange"||i==="keyup"||i==="keydown")return hc(zl)}function x1(i,s){if(i==="click")return hc(s)}function y1(i,s){if(i==="input"||i==="change")return hc(s)}function S1(i,s){return i===s&&(i!==0||1/i===1/s)||i!==i&&s!==s}var wr=typeof Object.is=="function"?Object.is:S1;function Bl(i,s){if(wr(i,s))return!0;if(typeof i!="object"||i===null||typeof s!="object"||s===null)return!1;var u=Object.keys(i),d=Object.keys(s);if(u.length!==d.length)return!1;for(d=0;d<u.length;d++){var v=u[d];if(!f.call(s,v)||!wr(i[v],s[v]))return!1}return!0}function D_(i){for(;i&&i.firstChild;)i=i.firstChild;return i}function I_(i,s){var u=D_(i);i=0;for(var d;u;){if(u.nodeType===3){if(d=i+u.textContent.length,i<=s&&d>=s)return{node:u,offset:s-i};i=d}e:{for(;u;){if(u.nextSibling){u=u.nextSibling;break e}u=u.parentNode}u=void 0}u=D_(u)}}function U_(i,s){return i&&s?i===s?!0:i&&i.nodeType===3?!1:s&&s.nodeType===3?U_(i,s.parentNode):"contains"in i?i.contains(s):i.compareDocumentPosition?!!(i.compareDocumentPosition(s)&16):!1:!1}function F_(){for(var i=window,s=tt();s instanceof i.HTMLIFrameElement;){try{var u=typeof s.contentWindow.location.href=="string"}catch{u=!1}if(u)i=s.contentWindow;else break;s=tt(i.document)}return s}function Yd(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s&&(s==="input"&&(i.type==="text"||i.type==="search"||i.type==="tel"||i.type==="url"||i.type==="password")||s==="textarea"||i.contentEditable==="true")}function M1(i){var s=F_(),u=i.focusedElem,d=i.selectionRange;if(s!==u&&u&&u.ownerDocument&&U_(u.ownerDocument.documentElement,u)){if(d!==null&&Yd(u)){if(s=d.start,i=d.end,i===void 0&&(i=s),"selectionStart"in u)u.selectionStart=s,u.selectionEnd=Math.min(i,u.value.length);else if(i=(s=u.ownerDocument||document)&&s.defaultView||window,i.getSelection){i=i.getSelection();var v=u.textContent.length,S=Math.min(d.start,v);d=d.end===void 0?S:Math.min(d.end,v),!i.extend&&S>d&&(v=d,d=S,S=v),v=I_(u,S);var R=I_(u,d);v&&R&&(i.rangeCount!==1||i.anchorNode!==v.node||i.anchorOffset!==v.offset||i.focusNode!==R.node||i.focusOffset!==R.offset)&&(s=s.createRange(),s.setStart(v.node,v.offset),i.removeAllRanges(),S>d?(i.addRange(s),i.extend(R.node,R.offset)):(s.setEnd(R.node,R.offset),i.addRange(s)))}}for(s=[],i=u;i=i.parentNode;)i.nodeType===1&&s.push({element:i,left:i.scrollLeft,top:i.scrollTop});for(typeof u.focus=="function"&&u.focus(),u=0;u<s.length;u++)i=s[u],i.element.scrollLeft=i.left,i.element.scrollTop=i.top}}var E1=c&&"documentMode"in document&&11>=document.documentMode,pa=null,qd=null,Hl=null,$d=!1;function O_(i,s,u){var d=u.window===u?u.document:u.nodeType===9?u:u.ownerDocument;$d||pa==null||pa!==tt(d)||(d=pa,"selectionStart"in d&&Yd(d)?d={start:d.selectionStart,end:d.selectionEnd}:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d={anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}),Hl&&Bl(Hl,d)||(Hl=d,d=_c(qd,"onSelect"),0<d.length&&(s=new zd("onSelect","select",null,s,u),i.push({event:s,listeners:d}),s.target=pa)))}function pc(i,s){var u={};return u[i.toLowerCase()]=s.toLowerCase(),u["Webkit"+i]="webkit"+s,u["Moz"+i]="moz"+s,u}var ma={animationend:pc("Animation","AnimationEnd"),animationiteration:pc("Animation","AnimationIteration"),animationstart:pc("Animation","AnimationStart"),transitionend:pc("Transition","TransitionEnd")},Kd={},k_={};c&&(k_=document.createElement("div").style,"AnimationEvent"in window||(delete ma.animationend.animation,delete ma.animationiteration.animation,delete ma.animationstart.animation),"TransitionEvent"in window||delete ma.transitionend.transition);function mc(i){if(Kd[i])return Kd[i];if(!ma[i])return i;var s=ma[i],u;for(u in s)if(s.hasOwnProperty(u)&&u in k_)return Kd[i]=s[u];return i}var z_=mc("animationend"),B_=mc("animationiteration"),H_=mc("animationstart"),V_=mc("transitionend"),G_=new Map,W_="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ls(i,s){G_.set(i,s),a(s,[i])}for(var Zd=0;Zd<W_.length;Zd++){var Qd=W_[Zd],w1=Qd.toLowerCase(),T1=Qd[0].toUpperCase()+Qd.slice(1);Ls(w1,"on"+T1)}Ls(z_,"onAnimationEnd"),Ls(B_,"onAnimationIteration"),Ls(H_,"onAnimationStart"),Ls("dblclick","onDoubleClick"),Ls("focusin","onFocus"),Ls("focusout","onBlur"),Ls(V_,"onTransitionEnd"),l("onMouseEnter",["mouseout","mouseover"]),l("onMouseLeave",["mouseout","mouseover"]),l("onPointerEnter",["pointerout","pointerover"]),l("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Vl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),A1=new Set("cancel close invalid load scroll toggle".split(" ").concat(Vl));function j_(i,s,u){var d=i.type||"unknown-event";i.currentTarget=u,qt(d,s,void 0,i),i.currentTarget=null}function X_(i,s){s=(s&4)!==0;for(var u=0;u<i.length;u++){var d=i[u],v=d.event;d=d.listeners;e:{var S=void 0;if(s)for(var R=d.length-1;0<=R;R--){var B=d[R],W=B.instance,fe=B.currentTarget;if(B=B.listener,W!==S&&v.isPropagationStopped())break e;j_(v,B,fe),S=W}else for(R=0;R<d.length;R++){if(B=d[R],W=B.instance,fe=B.currentTarget,B=B.listener,W!==S&&v.isPropagationStopped())break e;j_(v,B,fe),S=W}}}if(Mt)throw i=jt,Mt=!1,jt=null,i}function ln(i,s){var u=s[oh];u===void 0&&(u=s[oh]=new Set);var d=i+"__bubble";u.has(d)||(Y_(s,i,2,!1),u.add(d))}function Jd(i,s,u){var d=0;s&&(d|=4),Y_(u,i,d,s)}var gc="_reactListening"+Math.random().toString(36).slice(2);function Gl(i){if(!i[gc]){i[gc]=!0,n.forEach(function(u){u!=="selectionchange"&&(A1.has(u)||Jd(u,!1,i),Jd(u,!0,i))});var s=i.nodeType===9?i:i.ownerDocument;s===null||s[gc]||(s[gc]=!0,Jd("selectionchange",!1,s))}}function Y_(i,s,u,d){switch(g_(s)){case 1:var v=BM;break;case 4:v=HM;break;default:v=Fd}u=v.bind(null,s,u,i),v=void 0,!Fe||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(v=!0),d?v!==void 0?i.addEventListener(s,u,{capture:!0,passive:v}):i.addEventListener(s,u,!0):v!==void 0?i.addEventListener(s,u,{passive:v}):i.addEventListener(s,u,!1)}function eh(i,s,u,d,v){var S=d;if((s&1)===0&&(s&2)===0&&d!==null)e:for(;;){if(d===null)return;var R=d.tag;if(R===3||R===4){var B=d.stateNode.containerInfo;if(B===v||B.nodeType===8&&B.parentNode===v)break;if(R===4)for(R=d.return;R!==null;){var W=R.tag;if((W===3||W===4)&&(W=R.stateNode.containerInfo,W===v||W.nodeType===8&&W.parentNode===v))return;R=R.return}for(;B!==null;){if(R=So(B),R===null)return;if(W=R.tag,W===5||W===6){d=S=R;continue e}B=B.parentNode}}d=d.return}Ke(function(){var fe=S,Me=G(u),we=[];e:{var Se=G_.get(i);if(Se!==void 0){var Ge=zd,Ze=i;switch(i){case"keypress":if(cc(u)===0)break e;case"keydown":case"keyup":Ge=n1;break;case"focusin":Ze="focus",Ge=Vd;break;case"focusout":Ze="blur",Ge=Vd;break;case"beforeblur":case"afterblur":Ge=Vd;break;case"click":if(u.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ge=x_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ge=WM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ge=s1;break;case z_:case B_:case H_:Ge=YM;break;case V_:Ge=a1;break;case"scroll":Ge=VM;break;case"wheel":Ge=u1;break;case"copy":case"cut":case"paste":Ge=$M;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ge=S_}var Je=(s&4)!==0,Sn=!Je&&i==="scroll",ee=Je?Se!==null?Se+"Capture":null:Se;Je=[];for(var q=fe,oe;q!==null;){oe=q;var Ce=oe.stateNode;if(oe.tag===5&&Ce!==null&&(oe=Ce,ee!==null&&(Ce=_t(q,ee),Ce!=null&&Je.push(Wl(q,Ce,oe)))),Sn)break;q=q.return}0<Je.length&&(Se=new Ge(Se,Ze,null,u,Me),we.push({event:Se,listeners:Je}))}}if((s&7)===0){e:{if(Se=i==="mouseover"||i==="pointerover",Ge=i==="mouseout"||i==="pointerout",Se&&u!==Lt&&(Ze=u.relatedTarget||u.fromElement)&&(So(Ze)||Ze[es]))break e;if((Ge||Se)&&(Se=Me.window===Me?Me:(Se=Me.ownerDocument)?Se.defaultView||Se.parentWindow:window,Ge?(Ze=u.relatedTarget||u.toElement,Ge=fe,Ze=Ze?So(Ze):null,Ze!==null&&(Sn=Dt(Ze),Ze!==Sn||Ze.tag!==5&&Ze.tag!==6)&&(Ze=null)):(Ge=null,Ze=fe),Ge!==Ze)){if(Je=x_,Ce="onMouseLeave",ee="onMouseEnter",q="mouse",(i==="pointerout"||i==="pointerover")&&(Je=S_,Ce="onPointerLeave",ee="onPointerEnter",q="pointer"),Sn=Ge==null?Se:va(Ge),oe=Ze==null?Se:va(Ze),Se=new Je(Ce,q+"leave",Ge,u,Me),Se.target=Sn,Se.relatedTarget=oe,Ce=null,So(Me)===fe&&(Je=new Je(ee,q+"enter",Ze,u,Me),Je.target=oe,Je.relatedTarget=Sn,Ce=Je),Sn=Ce,Ge&&Ze)t:{for(Je=Ge,ee=Ze,q=0,oe=Je;oe;oe=ga(oe))q++;for(oe=0,Ce=ee;Ce;Ce=ga(Ce))oe++;for(;0<q-oe;)Je=ga(Je),q--;for(;0<oe-q;)ee=ga(ee),oe--;for(;q--;){if(Je===ee||ee!==null&&Je===ee.alternate)break t;Je=ga(Je),ee=ga(ee)}Je=null}else Je=null;Ge!==null&&q_(we,Se,Ge,Je,!1),Ze!==null&&Sn!==null&&q_(we,Sn,Ze,Je,!0)}}e:{if(Se=fe?va(fe):window,Ge=Se.nodeName&&Se.nodeName.toLowerCase(),Ge==="select"||Ge==="input"&&Se.type==="file")var nt=g1;else if(C_(Se))if(b_)nt=y1;else{nt=v1;var ct=_1}else(Ge=Se.nodeName)&&Ge.toLowerCase()==="input"&&(Se.type==="checkbox"||Se.type==="radio")&&(nt=x1);if(nt&&(nt=nt(i,fe))){R_(we,nt,u,Me);break e}ct&&ct(i,Se,fe),i==="focusout"&&(ct=Se._wrapperState)&&ct.controlled&&Se.type==="number"&&Rt(Se,"number",Se.value)}switch(ct=fe?va(fe):window,i){case"focusin":(C_(ct)||ct.contentEditable==="true")&&(pa=ct,qd=fe,Hl=null);break;case"focusout":Hl=qd=pa=null;break;case"mousedown":$d=!0;break;case"contextmenu":case"mouseup":case"dragend":$d=!1,O_(we,u,Me);break;case"selectionchange":if(E1)break;case"keydown":case"keyup":O_(we,u,Me)}var ft;if(Wd)e:{switch(i){case"compositionstart":var vt="onCompositionStart";break e;case"compositionend":vt="onCompositionEnd";break e;case"compositionupdate":vt="onCompositionUpdate";break e}vt=void 0}else ha?T_(i,u)&&(vt="onCompositionEnd"):i==="keydown"&&u.keyCode===229&&(vt="onCompositionStart");vt&&(M_&&u.locale!=="ko"&&(ha||vt!=="onCompositionStart"?vt==="onCompositionEnd"&&ha&&(ft=__()):(Ns=Me,kd="value"in Ns?Ns.value:Ns.textContent,ha=!0)),ct=_c(fe,vt),0<ct.length&&(vt=new y_(vt,i,null,u,Me),we.push({event:vt,listeners:ct}),ft?vt.data=ft:(ft=A_(u),ft!==null&&(vt.data=ft)))),(ft=f1?d1(i,u):h1(i,u))&&(fe=_c(fe,"onBeforeInput"),0<fe.length&&(Me=new y_("onBeforeInput","beforeinput",null,u,Me),we.push({event:Me,listeners:fe}),Me.data=ft))}X_(we,s)})}function Wl(i,s,u){return{instance:i,listener:s,currentTarget:u}}function _c(i,s){for(var u=s+"Capture",d=[];i!==null;){var v=i,S=v.stateNode;v.tag===5&&S!==null&&(v=S,S=_t(i,u),S!=null&&d.unshift(Wl(i,S,v)),S=_t(i,s),S!=null&&d.push(Wl(i,S,v))),i=i.return}return d}function ga(i){if(i===null)return null;do i=i.return;while(i&&i.tag!==5);return i||null}function q_(i,s,u,d,v){for(var S=s._reactName,R=[];u!==null&&u!==d;){var B=u,W=B.alternate,fe=B.stateNode;if(W!==null&&W===d)break;B.tag===5&&fe!==null&&(B=fe,v?(W=_t(u,S),W!=null&&R.unshift(Wl(u,W,B))):v||(W=_t(u,S),W!=null&&R.push(Wl(u,W,B)))),u=u.return}R.length!==0&&i.push({event:s,listeners:R})}var C1=/\r\n?/g,R1=/\u0000|\uFFFD/g;function $_(i){return(typeof i=="string"?i:""+i).replace(C1,`
`).replace(R1,"")}function vc(i,s,u){if(s=$_(s),$_(i)!==s&&u)throw Error(t(425))}function xc(){}var th=null,nh=null;function ih(i,s){return i==="textarea"||i==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var rh=typeof setTimeout=="function"?setTimeout:void 0,b1=typeof clearTimeout=="function"?clearTimeout:void 0,K_=typeof Promise=="function"?Promise:void 0,P1=typeof queueMicrotask=="function"?queueMicrotask:typeof K_<"u"?function(i){return K_.resolve(null).then(i).catch(N1)}:rh;function N1(i){setTimeout(function(){throw i})}function sh(i,s){var u=s,d=0;do{var v=u.nextSibling;if(i.removeChild(u),v&&v.nodeType===8)if(u=v.data,u==="/$"){if(d===0){i.removeChild(v),Il(s);return}d--}else u!=="$"&&u!=="$?"&&u!=="$!"||d++;u=v}while(u);Il(s)}function Ds(i){for(;i!=null;i=i.nextSibling){var s=i.nodeType;if(s===1||s===3)break;if(s===8){if(s=i.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return i}function Z_(i){i=i.previousSibling;for(var s=0;i;){if(i.nodeType===8){var u=i.data;if(u==="$"||u==="$!"||u==="$?"){if(s===0)return i;s--}else u==="/$"&&s++}i=i.previousSibling}return null}var _a=Math.random().toString(36).slice(2),zr="__reactFiber$"+_a,jl="__reactProps$"+_a,es="__reactContainer$"+_a,oh="__reactEvents$"+_a,L1="__reactListeners$"+_a,D1="__reactHandles$"+_a;function So(i){var s=i[zr];if(s)return s;for(var u=i.parentNode;u;){if(s=u[es]||u[zr]){if(u=s.alternate,s.child!==null||u!==null&&u.child!==null)for(i=Z_(i);i!==null;){if(u=i[zr])return u;i=Z_(i)}return s}i=u,u=i.parentNode}return null}function Xl(i){return i=i[zr]||i[es],!i||i.tag!==5&&i.tag!==6&&i.tag!==13&&i.tag!==3?null:i}function va(i){if(i.tag===5||i.tag===6)return i.stateNode;throw Error(t(33))}function yc(i){return i[jl]||null}var ah=[],xa=-1;function Is(i){return{current:i}}function un(i){0>xa||(i.current=ah[xa],ah[xa]=null,xa--)}function sn(i,s){xa++,ah[xa]=i.current,i.current=s}var Us={},Jn=Is(Us),wi=Is(!1),Mo=Us;function ya(i,s){var u=i.type.contextTypes;if(!u)return Us;var d=i.stateNode;if(d&&d.__reactInternalMemoizedUnmaskedChildContext===s)return d.__reactInternalMemoizedMaskedChildContext;var v={},S;for(S in u)v[S]=s[S];return d&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=s,i.__reactInternalMemoizedMaskedChildContext=v),v}function Ti(i){return i=i.childContextTypes,i!=null}function Sc(){un(wi),un(Jn)}function Q_(i,s,u){if(Jn.current!==Us)throw Error(t(168));sn(Jn,s),sn(wi,u)}function J_(i,s,u){var d=i.stateNode;if(s=s.childContextTypes,typeof d.getChildContext!="function")return u;d=d.getChildContext();for(var v in d)if(!(v in s))throw Error(t(108,ge(i)||"Unknown",v));return U({},u,d)}function Mc(i){return i=(i=i.stateNode)&&i.__reactInternalMemoizedMergedChildContext||Us,Mo=Jn.current,sn(Jn,i),sn(wi,wi.current),!0}function e0(i,s,u){var d=i.stateNode;if(!d)throw Error(t(169));u?(i=J_(i,s,Mo),d.__reactInternalMemoizedMergedChildContext=i,un(wi),un(Jn),sn(Jn,i)):un(wi),sn(wi,u)}var ts=null,Ec=!1,lh=!1;function t0(i){ts===null?ts=[i]:ts.push(i)}function I1(i){Ec=!0,t0(i)}function Fs(){if(!lh&&ts!==null){lh=!0;var i=0,s=$t;try{var u=ts;for($t=1;i<u.length;i++){var d=u[i];do d=d(!0);while(d!==null)}ts=null,Ec=!1}catch(v){throw ts!==null&&(ts=ts.slice(i+1)),te(He,Fs),v}finally{$t=s,lh=!1}}return null}var Sa=[],Ma=0,wc=null,Tc=0,or=[],ar=0,Eo=null,ns=1,is="";function wo(i,s){Sa[Ma++]=Tc,Sa[Ma++]=wc,wc=i,Tc=s}function n0(i,s,u){or[ar++]=ns,or[ar++]=is,or[ar++]=Eo,Eo=i;var d=ns;i=is;var v=32-wt(d)-1;d&=~(1<<v),u+=1;var S=32-wt(s)+v;if(30<S){var R=v-v%5;S=(d&(1<<R)-1).toString(32),d>>=R,v-=R,ns=1<<32-wt(s)+v|u<<v|d,is=S+i}else ns=1<<S|u<<v|d,is=i}function uh(i){i.return!==null&&(wo(i,1),n0(i,1,0))}function ch(i){for(;i===wc;)wc=Sa[--Ma],Sa[Ma]=null,Tc=Sa[--Ma],Sa[Ma]=null;for(;i===Eo;)Eo=or[--ar],or[ar]=null,is=or[--ar],or[ar]=null,ns=or[--ar],or[ar]=null}var Vi=null,Gi=null,cn=!1,Tr=null;function i0(i,s){var u=fr(5,null,null,0);u.elementType="DELETED",u.stateNode=s,u.return=i,s=i.deletions,s===null?(i.deletions=[u],i.flags|=16):s.push(u)}function r0(i,s){switch(i.tag){case 5:var u=i.type;return s=s.nodeType!==1||u.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(i.stateNode=s,Vi=i,Gi=Ds(s.firstChild),!0):!1;case 6:return s=i.pendingProps===""||s.nodeType!==3?null:s,s!==null?(i.stateNode=s,Vi=i,Gi=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(u=Eo!==null?{id:ns,overflow:is}:null,i.memoizedState={dehydrated:s,treeContext:u,retryLane:1073741824},u=fr(18,null,null,0),u.stateNode=s,u.return=i,i.child=u,Vi=i,Gi=null,!0):!1;default:return!1}}function fh(i){return(i.mode&1)!==0&&(i.flags&128)===0}function dh(i){if(cn){var s=Gi;if(s){var u=s;if(!r0(i,s)){if(fh(i))throw Error(t(418));s=Ds(u.nextSibling);var d=Vi;s&&r0(i,s)?i0(d,u):(i.flags=i.flags&-4097|2,cn=!1,Vi=i)}}else{if(fh(i))throw Error(t(418));i.flags=i.flags&-4097|2,cn=!1,Vi=i}}}function s0(i){for(i=i.return;i!==null&&i.tag!==5&&i.tag!==3&&i.tag!==13;)i=i.return;Vi=i}function Ac(i){if(i!==Vi)return!1;if(!cn)return s0(i),cn=!0,!1;var s;if((s=i.tag!==3)&&!(s=i.tag!==5)&&(s=i.type,s=s!=="head"&&s!=="body"&&!ih(i.type,i.memoizedProps)),s&&(s=Gi)){if(fh(i))throw o0(),Error(t(418));for(;s;)i0(i,s),s=Ds(s.nextSibling)}if(s0(i),i.tag===13){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(t(317));e:{for(i=i.nextSibling,s=0;i;){if(i.nodeType===8){var u=i.data;if(u==="/$"){if(s===0){Gi=Ds(i.nextSibling);break e}s--}else u!=="$"&&u!=="$!"&&u!=="$?"||s++}i=i.nextSibling}Gi=null}}else Gi=Vi?Ds(i.stateNode.nextSibling):null;return!0}function o0(){for(var i=Gi;i;)i=Ds(i.nextSibling)}function Ea(){Gi=Vi=null,cn=!1}function hh(i){Tr===null?Tr=[i]:Tr.push(i)}var U1=T.ReactCurrentBatchConfig;function Yl(i,s,u){if(i=u.ref,i!==null&&typeof i!="function"&&typeof i!="object"){if(u._owner){if(u=u._owner,u){if(u.tag!==1)throw Error(t(309));var d=u.stateNode}if(!d)throw Error(t(147,i));var v=d,S=""+i;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===S?s.ref:(s=function(R){var B=v.refs;R===null?delete B[S]:B[S]=R},s._stringRef=S,s)}if(typeof i!="string")throw Error(t(284));if(!u._owner)throw Error(t(290,i))}return i}function Cc(i,s){throw i=Object.prototype.toString.call(s),Error(t(31,i==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":i))}function a0(i){var s=i._init;return s(i._payload)}function l0(i){function s(ee,q){if(i){var oe=ee.deletions;oe===null?(ee.deletions=[q],ee.flags|=16):oe.push(q)}}function u(ee,q){if(!i)return null;for(;q!==null;)s(ee,q),q=q.sibling;return null}function d(ee,q){for(ee=new Map;q!==null;)q.key!==null?ee.set(q.key,q):ee.set(q.index,q),q=q.sibling;return ee}function v(ee,q){return ee=Ws(ee,q),ee.index=0,ee.sibling=null,ee}function S(ee,q,oe){return ee.index=oe,i?(oe=ee.alternate,oe!==null?(oe=oe.index,oe<q?(ee.flags|=2,q):oe):(ee.flags|=2,q)):(ee.flags|=1048576,q)}function R(ee){return i&&ee.alternate===null&&(ee.flags|=2),ee}function B(ee,q,oe,Ce){return q===null||q.tag!==6?(q=rp(oe,ee.mode,Ce),q.return=ee,q):(q=v(q,oe),q.return=ee,q)}function W(ee,q,oe,Ce){var nt=oe.type;return nt===L?Me(ee,q,oe.props.children,Ce,oe.key):q!==null&&(q.elementType===nt||typeof nt=="object"&&nt!==null&&nt.$$typeof===ne&&a0(nt)===q.type)?(Ce=v(q,oe.props),Ce.ref=Yl(ee,q,oe),Ce.return=ee,Ce):(Ce=Zc(oe.type,oe.key,oe.props,null,ee.mode,Ce),Ce.ref=Yl(ee,q,oe),Ce.return=ee,Ce)}function fe(ee,q,oe,Ce){return q===null||q.tag!==4||q.stateNode.containerInfo!==oe.containerInfo||q.stateNode.implementation!==oe.implementation?(q=sp(oe,ee.mode,Ce),q.return=ee,q):(q=v(q,oe.children||[]),q.return=ee,q)}function Me(ee,q,oe,Ce,nt){return q===null||q.tag!==7?(q=Lo(oe,ee.mode,Ce,nt),q.return=ee,q):(q=v(q,oe),q.return=ee,q)}function we(ee,q,oe){if(typeof q=="string"&&q!==""||typeof q=="number")return q=rp(""+q,ee.mode,oe),q.return=ee,q;if(typeof q=="object"&&q!==null){switch(q.$$typeof){case O:return oe=Zc(q.type,q.key,q.props,null,ee.mode,oe),oe.ref=Yl(ee,null,q),oe.return=ee,oe;case I:return q=sp(q,ee.mode,oe),q.return=ee,q;case ne:var Ce=q._init;return we(ee,Ce(q._payload),oe)}if(qe(q)||ue(q))return q=Lo(q,ee.mode,oe,null),q.return=ee,q;Cc(ee,q)}return null}function Se(ee,q,oe,Ce){var nt=q!==null?q.key:null;if(typeof oe=="string"&&oe!==""||typeof oe=="number")return nt!==null?null:B(ee,q,""+oe,Ce);if(typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case O:return oe.key===nt?W(ee,q,oe,Ce):null;case I:return oe.key===nt?fe(ee,q,oe,Ce):null;case ne:return nt=oe._init,Se(ee,q,nt(oe._payload),Ce)}if(qe(oe)||ue(oe))return nt!==null?null:Me(ee,q,oe,Ce,null);Cc(ee,oe)}return null}function Ge(ee,q,oe,Ce,nt){if(typeof Ce=="string"&&Ce!==""||typeof Ce=="number")return ee=ee.get(oe)||null,B(q,ee,""+Ce,nt);if(typeof Ce=="object"&&Ce!==null){switch(Ce.$$typeof){case O:return ee=ee.get(Ce.key===null?oe:Ce.key)||null,W(q,ee,Ce,nt);case I:return ee=ee.get(Ce.key===null?oe:Ce.key)||null,fe(q,ee,Ce,nt);case ne:var ct=Ce._init;return Ge(ee,q,oe,ct(Ce._payload),nt)}if(qe(Ce)||ue(Ce))return ee=ee.get(oe)||null,Me(q,ee,Ce,nt,null);Cc(q,Ce)}return null}function Ze(ee,q,oe,Ce){for(var nt=null,ct=null,ft=q,vt=q=0,Bn=null;ft!==null&&vt<oe.length;vt++){ft.index>vt?(Bn=ft,ft=null):Bn=ft.sibling;var Ht=Se(ee,ft,oe[vt],Ce);if(Ht===null){ft===null&&(ft=Bn);break}i&&ft&&Ht.alternate===null&&s(ee,ft),q=S(Ht,q,vt),ct===null?nt=Ht:ct.sibling=Ht,ct=Ht,ft=Bn}if(vt===oe.length)return u(ee,ft),cn&&wo(ee,vt),nt;if(ft===null){for(;vt<oe.length;vt++)ft=we(ee,oe[vt],Ce),ft!==null&&(q=S(ft,q,vt),ct===null?nt=ft:ct.sibling=ft,ct=ft);return cn&&wo(ee,vt),nt}for(ft=d(ee,ft);vt<oe.length;vt++)Bn=Ge(ft,ee,vt,oe[vt],Ce),Bn!==null&&(i&&Bn.alternate!==null&&ft.delete(Bn.key===null?vt:Bn.key),q=S(Bn,q,vt),ct===null?nt=Bn:ct.sibling=Bn,ct=Bn);return i&&ft.forEach(function(js){return s(ee,js)}),cn&&wo(ee,vt),nt}function Je(ee,q,oe,Ce){var nt=ue(oe);if(typeof nt!="function")throw Error(t(150));if(oe=nt.call(oe),oe==null)throw Error(t(151));for(var ct=nt=null,ft=q,vt=q=0,Bn=null,Ht=oe.next();ft!==null&&!Ht.done;vt++,Ht=oe.next()){ft.index>vt?(Bn=ft,ft=null):Bn=ft.sibling;var js=Se(ee,ft,Ht.value,Ce);if(js===null){ft===null&&(ft=Bn);break}i&&ft&&js.alternate===null&&s(ee,ft),q=S(js,q,vt),ct===null?nt=js:ct.sibling=js,ct=js,ft=Bn}if(Ht.done)return u(ee,ft),cn&&wo(ee,vt),nt;if(ft===null){for(;!Ht.done;vt++,Ht=oe.next())Ht=we(ee,Ht.value,Ce),Ht!==null&&(q=S(Ht,q,vt),ct===null?nt=Ht:ct.sibling=Ht,ct=Ht);return cn&&wo(ee,vt),nt}for(ft=d(ee,ft);!Ht.done;vt++,Ht=oe.next())Ht=Ge(ft,ee,vt,Ht.value,Ce),Ht!==null&&(i&&Ht.alternate!==null&&ft.delete(Ht.key===null?vt:Ht.key),q=S(Ht,q,vt),ct===null?nt=Ht:ct.sibling=Ht,ct=Ht);return i&&ft.forEach(function(pE){return s(ee,pE)}),cn&&wo(ee,vt),nt}function Sn(ee,q,oe,Ce){if(typeof oe=="object"&&oe!==null&&oe.type===L&&oe.key===null&&(oe=oe.props.children),typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case O:e:{for(var nt=oe.key,ct=q;ct!==null;){if(ct.key===nt){if(nt=oe.type,nt===L){if(ct.tag===7){u(ee,ct.sibling),q=v(ct,oe.props.children),q.return=ee,ee=q;break e}}else if(ct.elementType===nt||typeof nt=="object"&&nt!==null&&nt.$$typeof===ne&&a0(nt)===ct.type){u(ee,ct.sibling),q=v(ct,oe.props),q.ref=Yl(ee,ct,oe),q.return=ee,ee=q;break e}u(ee,ct);break}else s(ee,ct);ct=ct.sibling}oe.type===L?(q=Lo(oe.props.children,ee.mode,Ce,oe.key),q.return=ee,ee=q):(Ce=Zc(oe.type,oe.key,oe.props,null,ee.mode,Ce),Ce.ref=Yl(ee,q,oe),Ce.return=ee,ee=Ce)}return R(ee);case I:e:{for(ct=oe.key;q!==null;){if(q.key===ct)if(q.tag===4&&q.stateNode.containerInfo===oe.containerInfo&&q.stateNode.implementation===oe.implementation){u(ee,q.sibling),q=v(q,oe.children||[]),q.return=ee,ee=q;break e}else{u(ee,q);break}else s(ee,q);q=q.sibling}q=sp(oe,ee.mode,Ce),q.return=ee,ee=q}return R(ee);case ne:return ct=oe._init,Sn(ee,q,ct(oe._payload),Ce)}if(qe(oe))return Ze(ee,q,oe,Ce);if(ue(oe))return Je(ee,q,oe,Ce);Cc(ee,oe)}return typeof oe=="string"&&oe!==""||typeof oe=="number"?(oe=""+oe,q!==null&&q.tag===6?(u(ee,q.sibling),q=v(q,oe),q.return=ee,ee=q):(u(ee,q),q=rp(oe,ee.mode,Ce),q.return=ee,ee=q),R(ee)):u(ee,q)}return Sn}var wa=l0(!0),u0=l0(!1),Rc=Is(null),bc=null,Ta=null,ph=null;function mh(){ph=Ta=bc=null}function gh(i){var s=Rc.current;un(Rc),i._currentValue=s}function _h(i,s,u){for(;i!==null;){var d=i.alternate;if((i.childLanes&s)!==s?(i.childLanes|=s,d!==null&&(d.childLanes|=s)):d!==null&&(d.childLanes&s)!==s&&(d.childLanes|=s),i===u)break;i=i.return}}function Aa(i,s){bc=i,ph=Ta=null,i=i.dependencies,i!==null&&i.firstContext!==null&&((i.lanes&s)!==0&&(Ai=!0),i.firstContext=null)}function lr(i){var s=i._currentValue;if(ph!==i)if(i={context:i,memoizedValue:s,next:null},Ta===null){if(bc===null)throw Error(t(308));Ta=i,bc.dependencies={lanes:0,firstContext:i}}else Ta=Ta.next=i;return s}var To=null;function vh(i){To===null?To=[i]:To.push(i)}function c0(i,s,u,d){var v=s.interleaved;return v===null?(u.next=u,vh(s)):(u.next=v.next,v.next=u),s.interleaved=u,rs(i,d)}function rs(i,s){i.lanes|=s;var u=i.alternate;for(u!==null&&(u.lanes|=s),u=i,i=i.return;i!==null;)i.childLanes|=s,u=i.alternate,u!==null&&(u.childLanes|=s),u=i,i=i.return;return u.tag===3?u.stateNode:null}var Os=!1;function xh(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function f0(i,s){i=i.updateQueue,s.updateQueue===i&&(s.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,effects:i.effects})}function ss(i,s){return{eventTime:i,lane:s,tag:0,payload:null,callback:null,next:null}}function ks(i,s,u){var d=i.updateQueue;if(d===null)return null;if(d=d.shared,(kt&2)!==0){var v=d.pending;return v===null?s.next=s:(s.next=v.next,v.next=s),d.pending=s,rs(i,u)}return v=d.interleaved,v===null?(s.next=s,vh(d)):(s.next=v.next,v.next=s),d.interleaved=s,rs(i,u)}function Pc(i,s,u){if(s=s.updateQueue,s!==null&&(s=s.shared,(u&4194240)!==0)){var d=s.lanes;d&=i.pendingLanes,u|=d,s.lanes=u,Dd(i,u)}}function d0(i,s){var u=i.updateQueue,d=i.alternate;if(d!==null&&(d=d.updateQueue,u===d)){var v=null,S=null;if(u=u.firstBaseUpdate,u!==null){do{var R={eventTime:u.eventTime,lane:u.lane,tag:u.tag,payload:u.payload,callback:u.callback,next:null};S===null?v=S=R:S=S.next=R,u=u.next}while(u!==null);S===null?v=S=s:S=S.next=s}else v=S=s;u={baseState:d.baseState,firstBaseUpdate:v,lastBaseUpdate:S,shared:d.shared,effects:d.effects},i.updateQueue=u;return}i=u.lastBaseUpdate,i===null?u.firstBaseUpdate=s:i.next=s,u.lastBaseUpdate=s}function Nc(i,s,u,d){var v=i.updateQueue;Os=!1;var S=v.firstBaseUpdate,R=v.lastBaseUpdate,B=v.shared.pending;if(B!==null){v.shared.pending=null;var W=B,fe=W.next;W.next=null,R===null?S=fe:R.next=fe,R=W;var Me=i.alternate;Me!==null&&(Me=Me.updateQueue,B=Me.lastBaseUpdate,B!==R&&(B===null?Me.firstBaseUpdate=fe:B.next=fe,Me.lastBaseUpdate=W))}if(S!==null){var we=v.baseState;R=0,Me=fe=W=null,B=S;do{var Se=B.lane,Ge=B.eventTime;if((d&Se)===Se){Me!==null&&(Me=Me.next={eventTime:Ge,lane:0,tag:B.tag,payload:B.payload,callback:B.callback,next:null});e:{var Ze=i,Je=B;switch(Se=s,Ge=u,Je.tag){case 1:if(Ze=Je.payload,typeof Ze=="function"){we=Ze.call(Ge,we,Se);break e}we=Ze;break e;case 3:Ze.flags=Ze.flags&-65537|128;case 0:if(Ze=Je.payload,Se=typeof Ze=="function"?Ze.call(Ge,we,Se):Ze,Se==null)break e;we=U({},we,Se);break e;case 2:Os=!0}}B.callback!==null&&B.lane!==0&&(i.flags|=64,Se=v.effects,Se===null?v.effects=[B]:Se.push(B))}else Ge={eventTime:Ge,lane:Se,tag:B.tag,payload:B.payload,callback:B.callback,next:null},Me===null?(fe=Me=Ge,W=we):Me=Me.next=Ge,R|=Se;if(B=B.next,B===null){if(B=v.shared.pending,B===null)break;Se=B,B=Se.next,Se.next=null,v.lastBaseUpdate=Se,v.shared.pending=null}}while(!0);if(Me===null&&(W=we),v.baseState=W,v.firstBaseUpdate=fe,v.lastBaseUpdate=Me,s=v.shared.interleaved,s!==null){v=s;do R|=v.lane,v=v.next;while(v!==s)}else S===null&&(v.shared.lanes=0);Ro|=R,i.lanes=R,i.memoizedState=we}}function h0(i,s,u){if(i=s.effects,s.effects=null,i!==null)for(s=0;s<i.length;s++){var d=i[s],v=d.callback;if(v!==null){if(d.callback=null,d=u,typeof v!="function")throw Error(t(191,v));v.call(d)}}}var ql={},Br=Is(ql),$l=Is(ql),Kl=Is(ql);function Ao(i){if(i===ql)throw Error(t(174));return i}function yh(i,s){switch(sn(Kl,s),sn($l,i),sn(Br,ql),i=s.nodeType,i){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:De(null,"");break;default:i=i===8?s.parentNode:s,s=i.namespaceURI||null,i=i.tagName,s=De(s,i)}un(Br),sn(Br,s)}function Ca(){un(Br),un($l),un(Kl)}function p0(i){Ao(Kl.current);var s=Ao(Br.current),u=De(s,i.type);s!==u&&(sn($l,i),sn(Br,u))}function Sh(i){$l.current===i&&(un(Br),un($l))}var dn=Is(0);function Lc(i){for(var s=i;s!==null;){if(s.tag===13){var u=s.memoizedState;if(u!==null&&(u=u.dehydrated,u===null||u.data==="$?"||u.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var Mh=[];function Eh(){for(var i=0;i<Mh.length;i++)Mh[i]._workInProgressVersionPrimary=null;Mh.length=0}var Dc=T.ReactCurrentDispatcher,wh=T.ReactCurrentBatchConfig,Co=0,hn=null,Nn=null,kn=null,Ic=!1,Zl=!1,Ql=0,F1=0;function ei(){throw Error(t(321))}function Th(i,s){if(s===null)return!1;for(var u=0;u<s.length&&u<i.length;u++)if(!wr(i[u],s[u]))return!1;return!0}function Ah(i,s,u,d,v,S){if(Co=S,hn=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,Dc.current=i===null||i.memoizedState===null?B1:H1,i=u(d,v),Zl){S=0;do{if(Zl=!1,Ql=0,25<=S)throw Error(t(301));S+=1,kn=Nn=null,s.updateQueue=null,Dc.current=V1,i=u(d,v)}while(Zl)}if(Dc.current=Oc,s=Nn!==null&&Nn.next!==null,Co=0,kn=Nn=hn=null,Ic=!1,s)throw Error(t(300));return i}function Ch(){var i=Ql!==0;return Ql=0,i}function Hr(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return kn===null?hn.memoizedState=kn=i:kn=kn.next=i,kn}function ur(){if(Nn===null){var i=hn.alternate;i=i!==null?i.memoizedState:null}else i=Nn.next;var s=kn===null?hn.memoizedState:kn.next;if(s!==null)kn=s,Nn=i;else{if(i===null)throw Error(t(310));Nn=i,i={memoizedState:Nn.memoizedState,baseState:Nn.baseState,baseQueue:Nn.baseQueue,queue:Nn.queue,next:null},kn===null?hn.memoizedState=kn=i:kn=kn.next=i}return kn}function Jl(i,s){return typeof s=="function"?s(i):s}function Rh(i){var s=ur(),u=s.queue;if(u===null)throw Error(t(311));u.lastRenderedReducer=i;var d=Nn,v=d.baseQueue,S=u.pending;if(S!==null){if(v!==null){var R=v.next;v.next=S.next,S.next=R}d.baseQueue=v=S,u.pending=null}if(v!==null){S=v.next,d=d.baseState;var B=R=null,W=null,fe=S;do{var Me=fe.lane;if((Co&Me)===Me)W!==null&&(W=W.next={lane:0,action:fe.action,hasEagerState:fe.hasEagerState,eagerState:fe.eagerState,next:null}),d=fe.hasEagerState?fe.eagerState:i(d,fe.action);else{var we={lane:Me,action:fe.action,hasEagerState:fe.hasEagerState,eagerState:fe.eagerState,next:null};W===null?(B=W=we,R=d):W=W.next=we,hn.lanes|=Me,Ro|=Me}fe=fe.next}while(fe!==null&&fe!==S);W===null?R=d:W.next=B,wr(d,s.memoizedState)||(Ai=!0),s.memoizedState=d,s.baseState=R,s.baseQueue=W,u.lastRenderedState=d}if(i=u.interleaved,i!==null){v=i;do S=v.lane,hn.lanes|=S,Ro|=S,v=v.next;while(v!==i)}else v===null&&(u.lanes=0);return[s.memoizedState,u.dispatch]}function bh(i){var s=ur(),u=s.queue;if(u===null)throw Error(t(311));u.lastRenderedReducer=i;var d=u.dispatch,v=u.pending,S=s.memoizedState;if(v!==null){u.pending=null;var R=v=v.next;do S=i(S,R.action),R=R.next;while(R!==v);wr(S,s.memoizedState)||(Ai=!0),s.memoizedState=S,s.baseQueue===null&&(s.baseState=S),u.lastRenderedState=S}return[S,d]}function m0(){}function g0(i,s){var u=hn,d=ur(),v=s(),S=!wr(d.memoizedState,v);if(S&&(d.memoizedState=v,Ai=!0),d=d.queue,Ph(x0.bind(null,u,d,i),[i]),d.getSnapshot!==s||S||kn!==null&&kn.memoizedState.tag&1){if(u.flags|=2048,eu(9,v0.bind(null,u,d,v,s),void 0,null),zn===null)throw Error(t(349));(Co&30)!==0||_0(u,s,v)}return v}function _0(i,s,u){i.flags|=16384,i={getSnapshot:s,value:u},s=hn.updateQueue,s===null?(s={lastEffect:null,stores:null},hn.updateQueue=s,s.stores=[i]):(u=s.stores,u===null?s.stores=[i]:u.push(i))}function v0(i,s,u,d){s.value=u,s.getSnapshot=d,y0(s)&&S0(i)}function x0(i,s,u){return u(function(){y0(s)&&S0(i)})}function y0(i){var s=i.getSnapshot;i=i.value;try{var u=s();return!wr(i,u)}catch{return!0}}function S0(i){var s=rs(i,1);s!==null&&br(s,i,1,-1)}function M0(i){var s=Hr();return typeof i=="function"&&(i=i()),s.memoizedState=s.baseState=i,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Jl,lastRenderedState:i},s.queue=i,i=i.dispatch=z1.bind(null,hn,i),[s.memoizedState,i]}function eu(i,s,u,d){return i={tag:i,create:s,destroy:u,deps:d,next:null},s=hn.updateQueue,s===null?(s={lastEffect:null,stores:null},hn.updateQueue=s,s.lastEffect=i.next=i):(u=s.lastEffect,u===null?s.lastEffect=i.next=i:(d=u.next,u.next=i,i.next=d,s.lastEffect=i)),i}function E0(){return ur().memoizedState}function Uc(i,s,u,d){var v=Hr();hn.flags|=i,v.memoizedState=eu(1|s,u,void 0,d===void 0?null:d)}function Fc(i,s,u,d){var v=ur();d=d===void 0?null:d;var S=void 0;if(Nn!==null){var R=Nn.memoizedState;if(S=R.destroy,d!==null&&Th(d,R.deps)){v.memoizedState=eu(s,u,S,d);return}}hn.flags|=i,v.memoizedState=eu(1|s,u,S,d)}function w0(i,s){return Uc(8390656,8,i,s)}function Ph(i,s){return Fc(2048,8,i,s)}function T0(i,s){return Fc(4,2,i,s)}function A0(i,s){return Fc(4,4,i,s)}function C0(i,s){if(typeof s=="function")return i=i(),s(i),function(){s(null)};if(s!=null)return i=i(),s.current=i,function(){s.current=null}}function R0(i,s,u){return u=u!=null?u.concat([i]):null,Fc(4,4,C0.bind(null,s,i),u)}function Nh(){}function b0(i,s){var u=ur();s=s===void 0?null:s;var d=u.memoizedState;return d!==null&&s!==null&&Th(s,d[1])?d[0]:(u.memoizedState=[i,s],i)}function P0(i,s){var u=ur();s=s===void 0?null:s;var d=u.memoizedState;return d!==null&&s!==null&&Th(s,d[1])?d[0]:(i=i(),u.memoizedState=[i,s],i)}function N0(i,s,u){return(Co&21)===0?(i.baseState&&(i.baseState=!1,Ai=!0),i.memoizedState=u):(wr(u,s)||(u=fi(),hn.lanes|=u,Ro|=u,i.baseState=!0),s)}function O1(i,s){var u=$t;$t=u!==0&&4>u?u:4,i(!0);var d=wh.transition;wh.transition={};try{i(!1),s()}finally{$t=u,wh.transition=d}}function L0(){return ur().memoizedState}function k1(i,s,u){var d=Vs(i);if(u={lane:d,action:u,hasEagerState:!1,eagerState:null,next:null},D0(i))I0(s,u);else if(u=c0(i,s,u,d),u!==null){var v=hi();br(u,i,d,v),U0(u,s,d)}}function z1(i,s,u){var d=Vs(i),v={lane:d,action:u,hasEagerState:!1,eagerState:null,next:null};if(D0(i))I0(s,v);else{var S=i.alternate;if(i.lanes===0&&(S===null||S.lanes===0)&&(S=s.lastRenderedReducer,S!==null))try{var R=s.lastRenderedState,B=S(R,u);if(v.hasEagerState=!0,v.eagerState=B,wr(B,R)){var W=s.interleaved;W===null?(v.next=v,vh(s)):(v.next=W.next,W.next=v),s.interleaved=v;return}}catch{}finally{}u=c0(i,s,v,d),u!==null&&(v=hi(),br(u,i,d,v),U0(u,s,d))}}function D0(i){var s=i.alternate;return i===hn||s!==null&&s===hn}function I0(i,s){Zl=Ic=!0;var u=i.pending;u===null?s.next=s:(s.next=u.next,u.next=s),i.pending=s}function U0(i,s,u){if((u&4194240)!==0){var d=s.lanes;d&=i.pendingLanes,u|=d,s.lanes=u,Dd(i,u)}}var Oc={readContext:lr,useCallback:ei,useContext:ei,useEffect:ei,useImperativeHandle:ei,useInsertionEffect:ei,useLayoutEffect:ei,useMemo:ei,useReducer:ei,useRef:ei,useState:ei,useDebugValue:ei,useDeferredValue:ei,useTransition:ei,useMutableSource:ei,useSyncExternalStore:ei,useId:ei,unstable_isNewReconciler:!1},B1={readContext:lr,useCallback:function(i,s){return Hr().memoizedState=[i,s===void 0?null:s],i},useContext:lr,useEffect:w0,useImperativeHandle:function(i,s,u){return u=u!=null?u.concat([i]):null,Uc(4194308,4,C0.bind(null,s,i),u)},useLayoutEffect:function(i,s){return Uc(4194308,4,i,s)},useInsertionEffect:function(i,s){return Uc(4,2,i,s)},useMemo:function(i,s){var u=Hr();return s=s===void 0?null:s,i=i(),u.memoizedState=[i,s],i},useReducer:function(i,s,u){var d=Hr();return s=u!==void 0?u(s):s,d.memoizedState=d.baseState=s,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:s},d.queue=i,i=i.dispatch=k1.bind(null,hn,i),[d.memoizedState,i]},useRef:function(i){var s=Hr();return i={current:i},s.memoizedState=i},useState:M0,useDebugValue:Nh,useDeferredValue:function(i){return Hr().memoizedState=i},useTransition:function(){var i=M0(!1),s=i[0];return i=O1.bind(null,i[1]),Hr().memoizedState=i,[s,i]},useMutableSource:function(){},useSyncExternalStore:function(i,s,u){var d=hn,v=Hr();if(cn){if(u===void 0)throw Error(t(407));u=u()}else{if(u=s(),zn===null)throw Error(t(349));(Co&30)!==0||_0(d,s,u)}v.memoizedState=u;var S={value:u,getSnapshot:s};return v.queue=S,w0(x0.bind(null,d,S,i),[i]),d.flags|=2048,eu(9,v0.bind(null,d,S,u,s),void 0,null),u},useId:function(){var i=Hr(),s=zn.identifierPrefix;if(cn){var u=is,d=ns;u=(d&~(1<<32-wt(d)-1)).toString(32)+u,s=":"+s+"R"+u,u=Ql++,0<u&&(s+="H"+u.toString(32)),s+=":"}else u=F1++,s=":"+s+"r"+u.toString(32)+":";return i.memoizedState=s},unstable_isNewReconciler:!1},H1={readContext:lr,useCallback:b0,useContext:lr,useEffect:Ph,useImperativeHandle:R0,useInsertionEffect:T0,useLayoutEffect:A0,useMemo:P0,useReducer:Rh,useRef:E0,useState:function(){return Rh(Jl)},useDebugValue:Nh,useDeferredValue:function(i){var s=ur();return N0(s,Nn.memoizedState,i)},useTransition:function(){var i=Rh(Jl)[0],s=ur().memoizedState;return[i,s]},useMutableSource:m0,useSyncExternalStore:g0,useId:L0,unstable_isNewReconciler:!1},V1={readContext:lr,useCallback:b0,useContext:lr,useEffect:Ph,useImperativeHandle:R0,useInsertionEffect:T0,useLayoutEffect:A0,useMemo:P0,useReducer:bh,useRef:E0,useState:function(){return bh(Jl)},useDebugValue:Nh,useDeferredValue:function(i){var s=ur();return Nn===null?s.memoizedState=i:N0(s,Nn.memoizedState,i)},useTransition:function(){var i=bh(Jl)[0],s=ur().memoizedState;return[i,s]},useMutableSource:m0,useSyncExternalStore:g0,useId:L0,unstable_isNewReconciler:!1};function Ar(i,s){if(i&&i.defaultProps){s=U({},s),i=i.defaultProps;for(var u in i)s[u]===void 0&&(s[u]=i[u]);return s}return s}function Lh(i,s,u,d){s=i.memoizedState,u=u(d,s),u=u==null?s:U({},s,u),i.memoizedState=u,i.lanes===0&&(i.updateQueue.baseState=u)}var kc={isMounted:function(i){return(i=i._reactInternals)?Dt(i)===i:!1},enqueueSetState:function(i,s,u){i=i._reactInternals;var d=hi(),v=Vs(i),S=ss(d,v);S.payload=s,u!=null&&(S.callback=u),s=ks(i,S,v),s!==null&&(br(s,i,v,d),Pc(s,i,v))},enqueueReplaceState:function(i,s,u){i=i._reactInternals;var d=hi(),v=Vs(i),S=ss(d,v);S.tag=1,S.payload=s,u!=null&&(S.callback=u),s=ks(i,S,v),s!==null&&(br(s,i,v,d),Pc(s,i,v))},enqueueForceUpdate:function(i,s){i=i._reactInternals;var u=hi(),d=Vs(i),v=ss(u,d);v.tag=2,s!=null&&(v.callback=s),s=ks(i,v,d),s!==null&&(br(s,i,d,u),Pc(s,i,d))}};function F0(i,s,u,d,v,S,R){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(d,S,R):s.prototype&&s.prototype.isPureReactComponent?!Bl(u,d)||!Bl(v,S):!0}function O0(i,s,u){var d=!1,v=Us,S=s.contextType;return typeof S=="object"&&S!==null?S=lr(S):(v=Ti(s)?Mo:Jn.current,d=s.contextTypes,S=(d=d!=null)?ya(i,v):Us),s=new s(u,S),i.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=kc,i.stateNode=s,s._reactInternals=i,d&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=v,i.__reactInternalMemoizedMaskedChildContext=S),s}function k0(i,s,u,d){i=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(u,d),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(u,d),s.state!==i&&kc.enqueueReplaceState(s,s.state,null)}function Dh(i,s,u,d){var v=i.stateNode;v.props=u,v.state=i.memoizedState,v.refs={},xh(i);var S=s.contextType;typeof S=="object"&&S!==null?v.context=lr(S):(S=Ti(s)?Mo:Jn.current,v.context=ya(i,S)),v.state=i.memoizedState,S=s.getDerivedStateFromProps,typeof S=="function"&&(Lh(i,s,S,u),v.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof v.getSnapshotBeforeUpdate=="function"||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(s=v.state,typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount(),s!==v.state&&kc.enqueueReplaceState(v,v.state,null),Nc(i,u,v,d),v.state=i.memoizedState),typeof v.componentDidMount=="function"&&(i.flags|=4194308)}function Ra(i,s){try{var u="",d=s;do u+=he(d),d=d.return;while(d);var v=u}catch(S){v=`
Error generating stack: `+S.message+`
`+S.stack}return{value:i,source:s,stack:v,digest:null}}function Ih(i,s,u){return{value:i,source:null,stack:u??null,digest:s??null}}function Uh(i,s){try{console.error(s.value)}catch(u){setTimeout(function(){throw u})}}var G1=typeof WeakMap=="function"?WeakMap:Map;function z0(i,s,u){u=ss(-1,u),u.tag=3,u.payload={element:null};var d=s.value;return u.callback=function(){jc||(jc=!0,Kh=d),Uh(i,s)},u}function B0(i,s,u){u=ss(-1,u),u.tag=3;var d=i.type.getDerivedStateFromError;if(typeof d=="function"){var v=s.value;u.payload=function(){return d(v)},u.callback=function(){Uh(i,s)}}var S=i.stateNode;return S!==null&&typeof S.componentDidCatch=="function"&&(u.callback=function(){Uh(i,s),typeof d!="function"&&(Bs===null?Bs=new Set([this]):Bs.add(this));var R=s.stack;this.componentDidCatch(s.value,{componentStack:R!==null?R:""})}),u}function H0(i,s,u){var d=i.pingCache;if(d===null){d=i.pingCache=new G1;var v=new Set;d.set(s,v)}else v=d.get(s),v===void 0&&(v=new Set,d.set(s,v));v.has(u)||(v.add(u),i=iE.bind(null,i,s,u),s.then(i,i))}function V0(i){do{var s;if((s=i.tag===13)&&(s=i.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return i;i=i.return}while(i!==null);return null}function G0(i,s,u,d,v){return(i.mode&1)===0?(i===s?i.flags|=65536:(i.flags|=128,u.flags|=131072,u.flags&=-52805,u.tag===1&&(u.alternate===null?u.tag=17:(s=ss(-1,1),s.tag=2,ks(u,s,1))),u.lanes|=1),i):(i.flags|=65536,i.lanes=v,i)}var W1=T.ReactCurrentOwner,Ai=!1;function di(i,s,u,d){s.child=i===null?u0(s,null,u,d):wa(s,i.child,u,d)}function W0(i,s,u,d,v){u=u.render;var S=s.ref;return Aa(s,v),d=Ah(i,s,u,d,S,v),u=Ch(),i!==null&&!Ai?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~v,os(i,s,v)):(cn&&u&&uh(s),s.flags|=1,di(i,s,d,v),s.child)}function j0(i,s,u,d,v){if(i===null){var S=u.type;return typeof S=="function"&&!ip(S)&&S.defaultProps===void 0&&u.compare===null&&u.defaultProps===void 0?(s.tag=15,s.type=S,X0(i,s,S,d,v)):(i=Zc(u.type,null,d,s,s.mode,v),i.ref=s.ref,i.return=s,s.child=i)}if(S=i.child,(i.lanes&v)===0){var R=S.memoizedProps;if(u=u.compare,u=u!==null?u:Bl,u(R,d)&&i.ref===s.ref)return os(i,s,v)}return s.flags|=1,i=Ws(S,d),i.ref=s.ref,i.return=s,s.child=i}function X0(i,s,u,d,v){if(i!==null){var S=i.memoizedProps;if(Bl(S,d)&&i.ref===s.ref)if(Ai=!1,s.pendingProps=d=S,(i.lanes&v)!==0)(i.flags&131072)!==0&&(Ai=!0);else return s.lanes=i.lanes,os(i,s,v)}return Fh(i,s,u,d,v)}function Y0(i,s,u){var d=s.pendingProps,v=d.children,S=i!==null?i.memoizedState:null;if(d.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},sn(Pa,Wi),Wi|=u;else{if((u&1073741824)===0)return i=S!==null?S.baseLanes|u:u,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:i,cachePool:null,transitions:null},s.updateQueue=null,sn(Pa,Wi),Wi|=i,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},d=S!==null?S.baseLanes:u,sn(Pa,Wi),Wi|=d}else S!==null?(d=S.baseLanes|u,s.memoizedState=null):d=u,sn(Pa,Wi),Wi|=d;return di(i,s,v,u),s.child}function q0(i,s){var u=s.ref;(i===null&&u!==null||i!==null&&i.ref!==u)&&(s.flags|=512,s.flags|=2097152)}function Fh(i,s,u,d,v){var S=Ti(u)?Mo:Jn.current;return S=ya(s,S),Aa(s,v),u=Ah(i,s,u,d,S,v),d=Ch(),i!==null&&!Ai?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~v,os(i,s,v)):(cn&&d&&uh(s),s.flags|=1,di(i,s,u,v),s.child)}function $0(i,s,u,d,v){if(Ti(u)){var S=!0;Mc(s)}else S=!1;if(Aa(s,v),s.stateNode===null)Bc(i,s),O0(s,u,d),Dh(s,u,d,v),d=!0;else if(i===null){var R=s.stateNode,B=s.memoizedProps;R.props=B;var W=R.context,fe=u.contextType;typeof fe=="object"&&fe!==null?fe=lr(fe):(fe=Ti(u)?Mo:Jn.current,fe=ya(s,fe));var Me=u.getDerivedStateFromProps,we=typeof Me=="function"||typeof R.getSnapshotBeforeUpdate=="function";we||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(B!==d||W!==fe)&&k0(s,R,d,fe),Os=!1;var Se=s.memoizedState;R.state=Se,Nc(s,d,R,v),W=s.memoizedState,B!==d||Se!==W||wi.current||Os?(typeof Me=="function"&&(Lh(s,u,Me,d),W=s.memoizedState),(B=Os||F0(s,u,B,d,Se,W,fe))?(we||typeof R.UNSAFE_componentWillMount!="function"&&typeof R.componentWillMount!="function"||(typeof R.componentWillMount=="function"&&R.componentWillMount(),typeof R.UNSAFE_componentWillMount=="function"&&R.UNSAFE_componentWillMount()),typeof R.componentDidMount=="function"&&(s.flags|=4194308)):(typeof R.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=d,s.memoizedState=W),R.props=d,R.state=W,R.context=fe,d=B):(typeof R.componentDidMount=="function"&&(s.flags|=4194308),d=!1)}else{R=s.stateNode,f0(i,s),B=s.memoizedProps,fe=s.type===s.elementType?B:Ar(s.type,B),R.props=fe,we=s.pendingProps,Se=R.context,W=u.contextType,typeof W=="object"&&W!==null?W=lr(W):(W=Ti(u)?Mo:Jn.current,W=ya(s,W));var Ge=u.getDerivedStateFromProps;(Me=typeof Ge=="function"||typeof R.getSnapshotBeforeUpdate=="function")||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(B!==we||Se!==W)&&k0(s,R,d,W),Os=!1,Se=s.memoizedState,R.state=Se,Nc(s,d,R,v);var Ze=s.memoizedState;B!==we||Se!==Ze||wi.current||Os?(typeof Ge=="function"&&(Lh(s,u,Ge,d),Ze=s.memoizedState),(fe=Os||F0(s,u,fe,d,Se,Ze,W)||!1)?(Me||typeof R.UNSAFE_componentWillUpdate!="function"&&typeof R.componentWillUpdate!="function"||(typeof R.componentWillUpdate=="function"&&R.componentWillUpdate(d,Ze,W),typeof R.UNSAFE_componentWillUpdate=="function"&&R.UNSAFE_componentWillUpdate(d,Ze,W)),typeof R.componentDidUpdate=="function"&&(s.flags|=4),typeof R.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof R.componentDidUpdate!="function"||B===i.memoizedProps&&Se===i.memoizedState||(s.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||B===i.memoizedProps&&Se===i.memoizedState||(s.flags|=1024),s.memoizedProps=d,s.memoizedState=Ze),R.props=d,R.state=Ze,R.context=W,d=fe):(typeof R.componentDidUpdate!="function"||B===i.memoizedProps&&Se===i.memoizedState||(s.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||B===i.memoizedProps&&Se===i.memoizedState||(s.flags|=1024),d=!1)}return Oh(i,s,u,d,S,v)}function Oh(i,s,u,d,v,S){q0(i,s);var R=(s.flags&128)!==0;if(!d&&!R)return v&&e0(s,u,!1),os(i,s,S);d=s.stateNode,W1.current=s;var B=R&&typeof u.getDerivedStateFromError!="function"?null:d.render();return s.flags|=1,i!==null&&R?(s.child=wa(s,i.child,null,S),s.child=wa(s,null,B,S)):di(i,s,B,S),s.memoizedState=d.state,v&&e0(s,u,!0),s.child}function K0(i){var s=i.stateNode;s.pendingContext?Q_(i,s.pendingContext,s.pendingContext!==s.context):s.context&&Q_(i,s.context,!1),yh(i,s.containerInfo)}function Z0(i,s,u,d,v){return Ea(),hh(v),s.flags|=256,di(i,s,u,d),s.child}var kh={dehydrated:null,treeContext:null,retryLane:0};function zh(i){return{baseLanes:i,cachePool:null,transitions:null}}function Q0(i,s,u){var d=s.pendingProps,v=dn.current,S=!1,R=(s.flags&128)!==0,B;if((B=R)||(B=i!==null&&i.memoizedState===null?!1:(v&2)!==0),B?(S=!0,s.flags&=-129):(i===null||i.memoizedState!==null)&&(v|=1),sn(dn,v&1),i===null)return dh(s),i=s.memoizedState,i!==null&&(i=i.dehydrated,i!==null)?((s.mode&1)===0?s.lanes=1:i.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(R=d.children,i=d.fallback,S?(d=s.mode,S=s.child,R={mode:"hidden",children:R},(d&1)===0&&S!==null?(S.childLanes=0,S.pendingProps=R):S=Qc(R,d,0,null),i=Lo(i,d,u,null),S.return=s,i.return=s,S.sibling=i,s.child=S,s.child.memoizedState=zh(u),s.memoizedState=kh,i):Bh(s,R));if(v=i.memoizedState,v!==null&&(B=v.dehydrated,B!==null))return j1(i,s,R,d,B,v,u);if(S){S=d.fallback,R=s.mode,v=i.child,B=v.sibling;var W={mode:"hidden",children:d.children};return(R&1)===0&&s.child!==v?(d=s.child,d.childLanes=0,d.pendingProps=W,s.deletions=null):(d=Ws(v,W),d.subtreeFlags=v.subtreeFlags&14680064),B!==null?S=Ws(B,S):(S=Lo(S,R,u,null),S.flags|=2),S.return=s,d.return=s,d.sibling=S,s.child=d,d=S,S=s.child,R=i.child.memoizedState,R=R===null?zh(u):{baseLanes:R.baseLanes|u,cachePool:null,transitions:R.transitions},S.memoizedState=R,S.childLanes=i.childLanes&~u,s.memoizedState=kh,d}return S=i.child,i=S.sibling,d=Ws(S,{mode:"visible",children:d.children}),(s.mode&1)===0&&(d.lanes=u),d.return=s,d.sibling=null,i!==null&&(u=s.deletions,u===null?(s.deletions=[i],s.flags|=16):u.push(i)),s.child=d,s.memoizedState=null,d}function Bh(i,s){return s=Qc({mode:"visible",children:s},i.mode,0,null),s.return=i,i.child=s}function zc(i,s,u,d){return d!==null&&hh(d),wa(s,i.child,null,u),i=Bh(s,s.pendingProps.children),i.flags|=2,s.memoizedState=null,i}function j1(i,s,u,d,v,S,R){if(u)return s.flags&256?(s.flags&=-257,d=Ih(Error(t(422))),zc(i,s,R,d)):s.memoizedState!==null?(s.child=i.child,s.flags|=128,null):(S=d.fallback,v=s.mode,d=Qc({mode:"visible",children:d.children},v,0,null),S=Lo(S,v,R,null),S.flags|=2,d.return=s,S.return=s,d.sibling=S,s.child=d,(s.mode&1)!==0&&wa(s,i.child,null,R),s.child.memoizedState=zh(R),s.memoizedState=kh,S);if((s.mode&1)===0)return zc(i,s,R,null);if(v.data==="$!"){if(d=v.nextSibling&&v.nextSibling.dataset,d)var B=d.dgst;return d=B,S=Error(t(419)),d=Ih(S,d,void 0),zc(i,s,R,d)}if(B=(R&i.childLanes)!==0,Ai||B){if(d=zn,d!==null){switch(R&-R){case 4:v=2;break;case 16:v=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:v=32;break;case 536870912:v=268435456;break;default:v=0}v=(v&(d.suspendedLanes|R))!==0?0:v,v!==0&&v!==S.retryLane&&(S.retryLane=v,rs(i,v),br(d,i,v,-1))}return np(),d=Ih(Error(t(421))),zc(i,s,R,d)}return v.data==="$?"?(s.flags|=128,s.child=i.child,s=rE.bind(null,i),v._reactRetry=s,null):(i=S.treeContext,Gi=Ds(v.nextSibling),Vi=s,cn=!0,Tr=null,i!==null&&(or[ar++]=ns,or[ar++]=is,or[ar++]=Eo,ns=i.id,is=i.overflow,Eo=s),s=Bh(s,d.children),s.flags|=4096,s)}function J0(i,s,u){i.lanes|=s;var d=i.alternate;d!==null&&(d.lanes|=s),_h(i.return,s,u)}function Hh(i,s,u,d,v){var S=i.memoizedState;S===null?i.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:d,tail:u,tailMode:v}:(S.isBackwards=s,S.rendering=null,S.renderingStartTime=0,S.last=d,S.tail=u,S.tailMode=v)}function ev(i,s,u){var d=s.pendingProps,v=d.revealOrder,S=d.tail;if(di(i,s,d.children,u),d=dn.current,(d&2)!==0)d=d&1|2,s.flags|=128;else{if(i!==null&&(i.flags&128)!==0)e:for(i=s.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&J0(i,u,s);else if(i.tag===19)J0(i,u,s);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===s)break e;for(;i.sibling===null;){if(i.return===null||i.return===s)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}d&=1}if(sn(dn,d),(s.mode&1)===0)s.memoizedState=null;else switch(v){case"forwards":for(u=s.child,v=null;u!==null;)i=u.alternate,i!==null&&Lc(i)===null&&(v=u),u=u.sibling;u=v,u===null?(v=s.child,s.child=null):(v=u.sibling,u.sibling=null),Hh(s,!1,v,u,S);break;case"backwards":for(u=null,v=s.child,s.child=null;v!==null;){if(i=v.alternate,i!==null&&Lc(i)===null){s.child=v;break}i=v.sibling,v.sibling=u,u=v,v=i}Hh(s,!0,u,null,S);break;case"together":Hh(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function Bc(i,s){(s.mode&1)===0&&i!==null&&(i.alternate=null,s.alternate=null,s.flags|=2)}function os(i,s,u){if(i!==null&&(s.dependencies=i.dependencies),Ro|=s.lanes,(u&s.childLanes)===0)return null;if(i!==null&&s.child!==i.child)throw Error(t(153));if(s.child!==null){for(i=s.child,u=Ws(i,i.pendingProps),s.child=u,u.return=s;i.sibling!==null;)i=i.sibling,u=u.sibling=Ws(i,i.pendingProps),u.return=s;u.sibling=null}return s.child}function X1(i,s,u){switch(s.tag){case 3:K0(s),Ea();break;case 5:p0(s);break;case 1:Ti(s.type)&&Mc(s);break;case 4:yh(s,s.stateNode.containerInfo);break;case 10:var d=s.type._context,v=s.memoizedProps.value;sn(Rc,d._currentValue),d._currentValue=v;break;case 13:if(d=s.memoizedState,d!==null)return d.dehydrated!==null?(sn(dn,dn.current&1),s.flags|=128,null):(u&s.child.childLanes)!==0?Q0(i,s,u):(sn(dn,dn.current&1),i=os(i,s,u),i!==null?i.sibling:null);sn(dn,dn.current&1);break;case 19:if(d=(u&s.childLanes)!==0,(i.flags&128)!==0){if(d)return ev(i,s,u);s.flags|=128}if(v=s.memoizedState,v!==null&&(v.rendering=null,v.tail=null,v.lastEffect=null),sn(dn,dn.current),d)break;return null;case 22:case 23:return s.lanes=0,Y0(i,s,u)}return os(i,s,u)}var tv,Vh,nv,iv;tv=function(i,s){for(var u=s.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===s)break;for(;u.sibling===null;){if(u.return===null||u.return===s)return;u=u.return}u.sibling.return=u.return,u=u.sibling}},Vh=function(){},nv=function(i,s,u,d){var v=i.memoizedProps;if(v!==d){i=s.stateNode,Ao(Br.current);var S=null;switch(u){case"input":v=j(i,v),d=j(i,d),S=[];break;case"select":v=U({},v,{value:void 0}),d=U({},d,{value:void 0}),S=[];break;case"textarea":v=N(i,v),d=N(i,d),S=[];break;default:typeof v.onClick!="function"&&typeof d.onClick=="function"&&(i.onclick=xc)}St(u,d);var R;u=null;for(fe in v)if(!d.hasOwnProperty(fe)&&v.hasOwnProperty(fe)&&v[fe]!=null)if(fe==="style"){var B=v[fe];for(R in B)B.hasOwnProperty(R)&&(u||(u={}),u[R]="")}else fe!=="dangerouslySetInnerHTML"&&fe!=="children"&&fe!=="suppressContentEditableWarning"&&fe!=="suppressHydrationWarning"&&fe!=="autoFocus"&&(r.hasOwnProperty(fe)?S||(S=[]):(S=S||[]).push(fe,null));for(fe in d){var W=d[fe];if(B=v!=null?v[fe]:void 0,d.hasOwnProperty(fe)&&W!==B&&(W!=null||B!=null))if(fe==="style")if(B){for(R in B)!B.hasOwnProperty(R)||W&&W.hasOwnProperty(R)||(u||(u={}),u[R]="");for(R in W)W.hasOwnProperty(R)&&B[R]!==W[R]&&(u||(u={}),u[R]=W[R])}else u||(S||(S=[]),S.push(fe,u)),u=W;else fe==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,B=B?B.__html:void 0,W!=null&&B!==W&&(S=S||[]).push(fe,W)):fe==="children"?typeof W!="string"&&typeof W!="number"||(S=S||[]).push(fe,""+W):fe!=="suppressContentEditableWarning"&&fe!=="suppressHydrationWarning"&&(r.hasOwnProperty(fe)?(W!=null&&fe==="onScroll"&&ln("scroll",i),S||B===W||(S=[])):(S=S||[]).push(fe,W))}u&&(S=S||[]).push("style",u);var fe=S;(s.updateQueue=fe)&&(s.flags|=4)}},iv=function(i,s,u,d){u!==d&&(s.flags|=4)};function tu(i,s){if(!cn)switch(i.tailMode){case"hidden":s=i.tail;for(var u=null;s!==null;)s.alternate!==null&&(u=s),s=s.sibling;u===null?i.tail=null:u.sibling=null;break;case"collapsed":u=i.tail;for(var d=null;u!==null;)u.alternate!==null&&(d=u),u=u.sibling;d===null?s||i.tail===null?i.tail=null:i.tail.sibling=null:d.sibling=null}}function ti(i){var s=i.alternate!==null&&i.alternate.child===i.child,u=0,d=0;if(s)for(var v=i.child;v!==null;)u|=v.lanes|v.childLanes,d|=v.subtreeFlags&14680064,d|=v.flags&14680064,v.return=i,v=v.sibling;else for(v=i.child;v!==null;)u|=v.lanes|v.childLanes,d|=v.subtreeFlags,d|=v.flags,v.return=i,v=v.sibling;return i.subtreeFlags|=d,i.childLanes=u,s}function Y1(i,s,u){var d=s.pendingProps;switch(ch(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ti(s),null;case 1:return Ti(s.type)&&Sc(),ti(s),null;case 3:return d=s.stateNode,Ca(),un(wi),un(Jn),Eh(),d.pendingContext&&(d.context=d.pendingContext,d.pendingContext=null),(i===null||i.child===null)&&(Ac(s)?s.flags|=4:i===null||i.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,Tr!==null&&(Jh(Tr),Tr=null))),Vh(i,s),ti(s),null;case 5:Sh(s);var v=Ao(Kl.current);if(u=s.type,i!==null&&s.stateNode!=null)nv(i,s,u,d,v),i.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!d){if(s.stateNode===null)throw Error(t(166));return ti(s),null}if(i=Ao(Br.current),Ac(s)){d=s.stateNode,u=s.type;var S=s.memoizedProps;switch(d[zr]=s,d[jl]=S,i=(s.mode&1)!==0,u){case"dialog":ln("cancel",d),ln("close",d);break;case"iframe":case"object":case"embed":ln("load",d);break;case"video":case"audio":for(v=0;v<Vl.length;v++)ln(Vl[v],d);break;case"source":ln("error",d);break;case"img":case"image":case"link":ln("error",d),ln("load",d);break;case"details":ln("toggle",d);break;case"input":Wt(d,S),ln("invalid",d);break;case"select":d._wrapperState={wasMultiple:!!S.multiple},ln("invalid",d);break;case"textarea":ie(d,S),ln("invalid",d)}St(u,S),v=null;for(var R in S)if(S.hasOwnProperty(R)){var B=S[R];R==="children"?typeof B=="string"?d.textContent!==B&&(S.suppressHydrationWarning!==!0&&vc(d.textContent,B,i),v=["children",B]):typeof B=="number"&&d.textContent!==""+B&&(S.suppressHydrationWarning!==!0&&vc(d.textContent,B,i),v=["children",""+B]):r.hasOwnProperty(R)&&B!=null&&R==="onScroll"&&ln("scroll",d)}switch(u){case"input":yt(d),je(d,S,!0);break;case"textarea":yt(d),_e(d);break;case"select":case"option":break;default:typeof S.onClick=="function"&&(d.onclick=xc)}d=v,s.updateQueue=d,d!==null&&(s.flags|=4)}else{R=v.nodeType===9?v:v.ownerDocument,i==="http://www.w3.org/1999/xhtml"&&(i=me(u)),i==="http://www.w3.org/1999/xhtml"?u==="script"?(i=R.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild)):typeof d.is=="string"?i=R.createElement(u,{is:d.is}):(i=R.createElement(u),u==="select"&&(R=i,d.multiple?R.multiple=!0:d.size&&(R.size=d.size))):i=R.createElementNS(i,u),i[zr]=s,i[jl]=d,tv(i,s,!1,!1),s.stateNode=i;e:{switch(R=ot(u,d),u){case"dialog":ln("cancel",i),ln("close",i),v=d;break;case"iframe":case"object":case"embed":ln("load",i),v=d;break;case"video":case"audio":for(v=0;v<Vl.length;v++)ln(Vl[v],i);v=d;break;case"source":ln("error",i),v=d;break;case"img":case"image":case"link":ln("error",i),ln("load",i),v=d;break;case"details":ln("toggle",i),v=d;break;case"input":Wt(i,d),v=j(i,d),ln("invalid",i);break;case"option":v=d;break;case"select":i._wrapperState={wasMultiple:!!d.multiple},v=U({},d,{value:void 0}),ln("invalid",i);break;case"textarea":ie(i,d),v=N(i,d),ln("invalid",i);break;default:v=d}St(u,v),B=v;for(S in B)if(B.hasOwnProperty(S)){var W=B[S];S==="style"?it(i,W):S==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,W!=null&&Ue(i,W)):S==="children"?typeof W=="string"?(u!=="textarea"||W!=="")&&mt(i,W):typeof W=="number"&&mt(i,""+W):S!=="suppressContentEditableWarning"&&S!=="suppressHydrationWarning"&&S!=="autoFocus"&&(r.hasOwnProperty(S)?W!=null&&S==="onScroll"&&ln("scroll",i):W!=null&&P(i,S,W,R))}switch(u){case"input":yt(i),je(i,d,!1);break;case"textarea":yt(i),_e(i);break;case"option":d.value!=null&&i.setAttribute("value",""+Te(d.value));break;case"select":i.multiple=!!d.multiple,S=d.value,S!=null?F(i,!!d.multiple,S,!1):d.defaultValue!=null&&F(i,!!d.multiple,d.defaultValue,!0);break;default:typeof v.onClick=="function"&&(i.onclick=xc)}switch(u){case"button":case"input":case"select":case"textarea":d=!!d.autoFocus;break e;case"img":d=!0;break e;default:d=!1}}d&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return ti(s),null;case 6:if(i&&s.stateNode!=null)iv(i,s,i.memoizedProps,d);else{if(typeof d!="string"&&s.stateNode===null)throw Error(t(166));if(u=Ao(Kl.current),Ao(Br.current),Ac(s)){if(d=s.stateNode,u=s.memoizedProps,d[zr]=s,(S=d.nodeValue!==u)&&(i=Vi,i!==null))switch(i.tag){case 3:vc(d.nodeValue,u,(i.mode&1)!==0);break;case 5:i.memoizedProps.suppressHydrationWarning!==!0&&vc(d.nodeValue,u,(i.mode&1)!==0)}S&&(s.flags|=4)}else d=(u.nodeType===9?u:u.ownerDocument).createTextNode(d),d[zr]=s,s.stateNode=d}return ti(s),null;case 13:if(un(dn),d=s.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(cn&&Gi!==null&&(s.mode&1)!==0&&(s.flags&128)===0)o0(),Ea(),s.flags|=98560,S=!1;else if(S=Ac(s),d!==null&&d.dehydrated!==null){if(i===null){if(!S)throw Error(t(318));if(S=s.memoizedState,S=S!==null?S.dehydrated:null,!S)throw Error(t(317));S[zr]=s}else Ea(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;ti(s),S=!1}else Tr!==null&&(Jh(Tr),Tr=null),S=!0;if(!S)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=u,s):(d=d!==null,d!==(i!==null&&i.memoizedState!==null)&&d&&(s.child.flags|=8192,(s.mode&1)!==0&&(i===null||(dn.current&1)!==0?Ln===0&&(Ln=3):np())),s.updateQueue!==null&&(s.flags|=4),ti(s),null);case 4:return Ca(),Vh(i,s),i===null&&Gl(s.stateNode.containerInfo),ti(s),null;case 10:return gh(s.type._context),ti(s),null;case 17:return Ti(s.type)&&Sc(),ti(s),null;case 19:if(un(dn),S=s.memoizedState,S===null)return ti(s),null;if(d=(s.flags&128)!==0,R=S.rendering,R===null)if(d)tu(S,!1);else{if(Ln!==0||i!==null&&(i.flags&128)!==0)for(i=s.child;i!==null;){if(R=Lc(i),R!==null){for(s.flags|=128,tu(S,!1),d=R.updateQueue,d!==null&&(s.updateQueue=d,s.flags|=4),s.subtreeFlags=0,d=u,u=s.child;u!==null;)S=u,i=d,S.flags&=14680066,R=S.alternate,R===null?(S.childLanes=0,S.lanes=i,S.child=null,S.subtreeFlags=0,S.memoizedProps=null,S.memoizedState=null,S.updateQueue=null,S.dependencies=null,S.stateNode=null):(S.childLanes=R.childLanes,S.lanes=R.lanes,S.child=R.child,S.subtreeFlags=0,S.deletions=null,S.memoizedProps=R.memoizedProps,S.memoizedState=R.memoizedState,S.updateQueue=R.updateQueue,S.type=R.type,i=R.dependencies,S.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),u=u.sibling;return sn(dn,dn.current&1|2),s.child}i=i.sibling}S.tail!==null&&xe()>Na&&(s.flags|=128,d=!0,tu(S,!1),s.lanes=4194304)}else{if(!d)if(i=Lc(R),i!==null){if(s.flags|=128,d=!0,u=i.updateQueue,u!==null&&(s.updateQueue=u,s.flags|=4),tu(S,!0),S.tail===null&&S.tailMode==="hidden"&&!R.alternate&&!cn)return ti(s),null}else 2*xe()-S.renderingStartTime>Na&&u!==1073741824&&(s.flags|=128,d=!0,tu(S,!1),s.lanes=4194304);S.isBackwards?(R.sibling=s.child,s.child=R):(u=S.last,u!==null?u.sibling=R:s.child=R,S.last=R)}return S.tail!==null?(s=S.tail,S.rendering=s,S.tail=s.sibling,S.renderingStartTime=xe(),s.sibling=null,u=dn.current,sn(dn,d?u&1|2:u&1),s):(ti(s),null);case 22:case 23:return tp(),d=s.memoizedState!==null,i!==null&&i.memoizedState!==null!==d&&(s.flags|=8192),d&&(s.mode&1)!==0?(Wi&1073741824)!==0&&(ti(s),s.subtreeFlags&6&&(s.flags|=8192)):ti(s),null;case 24:return null;case 25:return null}throw Error(t(156,s.tag))}function q1(i,s){switch(ch(s),s.tag){case 1:return Ti(s.type)&&Sc(),i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 3:return Ca(),un(wi),un(Jn),Eh(),i=s.flags,(i&65536)!==0&&(i&128)===0?(s.flags=i&-65537|128,s):null;case 5:return Sh(s),null;case 13:if(un(dn),i=s.memoizedState,i!==null&&i.dehydrated!==null){if(s.alternate===null)throw Error(t(340));Ea()}return i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 19:return un(dn),null;case 4:return Ca(),null;case 10:return gh(s.type._context),null;case 22:case 23:return tp(),null;case 24:return null;default:return null}}var Hc=!1,ni=!1,$1=typeof WeakSet=="function"?WeakSet:Set,Ye=null;function ba(i,s){var u=i.ref;if(u!==null)if(typeof u=="function")try{u(null)}catch(d){_n(i,s,d)}else u.current=null}function Gh(i,s,u){try{u()}catch(d){_n(i,s,d)}}var rv=!1;function K1(i,s){if(th=ac,i=F_(),Yd(i)){if("selectionStart"in i)var u={start:i.selectionStart,end:i.selectionEnd};else e:{u=(u=i.ownerDocument)&&u.defaultView||window;var d=u.getSelection&&u.getSelection();if(d&&d.rangeCount!==0){u=d.anchorNode;var v=d.anchorOffset,S=d.focusNode;d=d.focusOffset;try{u.nodeType,S.nodeType}catch{u=null;break e}var R=0,B=-1,W=-1,fe=0,Me=0,we=i,Se=null;t:for(;;){for(var Ge;we!==u||v!==0&&we.nodeType!==3||(B=R+v),we!==S||d!==0&&we.nodeType!==3||(W=R+d),we.nodeType===3&&(R+=we.nodeValue.length),(Ge=we.firstChild)!==null;)Se=we,we=Ge;for(;;){if(we===i)break t;if(Se===u&&++fe===v&&(B=R),Se===S&&++Me===d&&(W=R),(Ge=we.nextSibling)!==null)break;we=Se,Se=we.parentNode}we=Ge}u=B===-1||W===-1?null:{start:B,end:W}}else u=null}u=u||{start:0,end:0}}else u=null;for(nh={focusedElem:i,selectionRange:u},ac=!1,Ye=s;Ye!==null;)if(s=Ye,i=s.child,(s.subtreeFlags&1028)!==0&&i!==null)i.return=s,Ye=i;else for(;Ye!==null;){s=Ye;try{var Ze=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(Ze!==null){var Je=Ze.memoizedProps,Sn=Ze.memoizedState,ee=s.stateNode,q=ee.getSnapshotBeforeUpdate(s.elementType===s.type?Je:Ar(s.type,Je),Sn);ee.__reactInternalSnapshotBeforeUpdate=q}break;case 3:var oe=s.stateNode.containerInfo;oe.nodeType===1?oe.textContent="":oe.nodeType===9&&oe.documentElement&&oe.removeChild(oe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ce){_n(s,s.return,Ce)}if(i=s.sibling,i!==null){i.return=s.return,Ye=i;break}Ye=s.return}return Ze=rv,rv=!1,Ze}function nu(i,s,u){var d=s.updateQueue;if(d=d!==null?d.lastEffect:null,d!==null){var v=d=d.next;do{if((v.tag&i)===i){var S=v.destroy;v.destroy=void 0,S!==void 0&&Gh(s,u,S)}v=v.next}while(v!==d)}}function Vc(i,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var u=s=s.next;do{if((u.tag&i)===i){var d=u.create;u.destroy=d()}u=u.next}while(u!==s)}}function Wh(i){var s=i.ref;if(s!==null){var u=i.stateNode;switch(i.tag){case 5:i=u;break;default:i=u}typeof s=="function"?s(i):s.current=i}}function sv(i){var s=i.alternate;s!==null&&(i.alternate=null,sv(s)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(s=i.stateNode,s!==null&&(delete s[zr],delete s[jl],delete s[oh],delete s[L1],delete s[D1])),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function ov(i){return i.tag===5||i.tag===3||i.tag===4}function av(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||ov(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function jh(i,s,u){var d=i.tag;if(d===5||d===6)i=i.stateNode,s?u.nodeType===8?u.parentNode.insertBefore(i,s):u.insertBefore(i,s):(u.nodeType===8?(s=u.parentNode,s.insertBefore(i,u)):(s=u,s.appendChild(i)),u=u._reactRootContainer,u!=null||s.onclick!==null||(s.onclick=xc));else if(d!==4&&(i=i.child,i!==null))for(jh(i,s,u),i=i.sibling;i!==null;)jh(i,s,u),i=i.sibling}function Xh(i,s,u){var d=i.tag;if(d===5||d===6)i=i.stateNode,s?u.insertBefore(i,s):u.appendChild(i);else if(d!==4&&(i=i.child,i!==null))for(Xh(i,s,u),i=i.sibling;i!==null;)Xh(i,s,u),i=i.sibling}var Yn=null,Cr=!1;function zs(i,s,u){for(u=u.child;u!==null;)lv(i,s,u),u=u.sibling}function lv(i,s,u){if(Tt&&typeof Tt.onCommitFiberUnmount=="function")try{Tt.onCommitFiberUnmount(Ut,u)}catch{}switch(u.tag){case 5:ni||ba(u,s);case 6:var d=Yn,v=Cr;Yn=null,zs(i,s,u),Yn=d,Cr=v,Yn!==null&&(Cr?(i=Yn,u=u.stateNode,i.nodeType===8?i.parentNode.removeChild(u):i.removeChild(u)):Yn.removeChild(u.stateNode));break;case 18:Yn!==null&&(Cr?(i=Yn,u=u.stateNode,i.nodeType===8?sh(i.parentNode,u):i.nodeType===1&&sh(i,u),Il(i)):sh(Yn,u.stateNode));break;case 4:d=Yn,v=Cr,Yn=u.stateNode.containerInfo,Cr=!0,zs(i,s,u),Yn=d,Cr=v;break;case 0:case 11:case 14:case 15:if(!ni&&(d=u.updateQueue,d!==null&&(d=d.lastEffect,d!==null))){v=d=d.next;do{var S=v,R=S.destroy;S=S.tag,R!==void 0&&((S&2)!==0||(S&4)!==0)&&Gh(u,s,R),v=v.next}while(v!==d)}zs(i,s,u);break;case 1:if(!ni&&(ba(u,s),d=u.stateNode,typeof d.componentWillUnmount=="function"))try{d.props=u.memoizedProps,d.state=u.memoizedState,d.componentWillUnmount()}catch(B){_n(u,s,B)}zs(i,s,u);break;case 21:zs(i,s,u);break;case 22:u.mode&1?(ni=(d=ni)||u.memoizedState!==null,zs(i,s,u),ni=d):zs(i,s,u);break;default:zs(i,s,u)}}function uv(i){var s=i.updateQueue;if(s!==null){i.updateQueue=null;var u=i.stateNode;u===null&&(u=i.stateNode=new $1),s.forEach(function(d){var v=sE.bind(null,i,d);u.has(d)||(u.add(d),d.then(v,v))})}}function Rr(i,s){var u=s.deletions;if(u!==null)for(var d=0;d<u.length;d++){var v=u[d];try{var S=i,R=s,B=R;e:for(;B!==null;){switch(B.tag){case 5:Yn=B.stateNode,Cr=!1;break e;case 3:Yn=B.stateNode.containerInfo,Cr=!0;break e;case 4:Yn=B.stateNode.containerInfo,Cr=!0;break e}B=B.return}if(Yn===null)throw Error(t(160));lv(S,R,v),Yn=null,Cr=!1;var W=v.alternate;W!==null&&(W.return=null),v.return=null}catch(fe){_n(v,s,fe)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)cv(s,i),s=s.sibling}function cv(i,s){var u=i.alternate,d=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(Rr(s,i),Vr(i),d&4){try{nu(3,i,i.return),Vc(3,i)}catch(Je){_n(i,i.return,Je)}try{nu(5,i,i.return)}catch(Je){_n(i,i.return,Je)}}break;case 1:Rr(s,i),Vr(i),d&512&&u!==null&&ba(u,u.return);break;case 5:if(Rr(s,i),Vr(i),d&512&&u!==null&&ba(u,u.return),i.flags&32){var v=i.stateNode;try{mt(v,"")}catch(Je){_n(i,i.return,Je)}}if(d&4&&(v=i.stateNode,v!=null)){var S=i.memoizedProps,R=u!==null?u.memoizedProps:S,B=i.type,W=i.updateQueue;if(i.updateQueue=null,W!==null)try{B==="input"&&S.type==="radio"&&S.name!=null&&dt(v,S),ot(B,R);var fe=ot(B,S);for(R=0;R<W.length;R+=2){var Me=W[R],we=W[R+1];Me==="style"?it(v,we):Me==="dangerouslySetInnerHTML"?Ue(v,we):Me==="children"?mt(v,we):P(v,Me,we,fe)}switch(B){case"input":J(v,S);break;case"textarea":ve(v,S);break;case"select":var Se=v._wrapperState.wasMultiple;v._wrapperState.wasMultiple=!!S.multiple;var Ge=S.value;Ge!=null?F(v,!!S.multiple,Ge,!1):Se!==!!S.multiple&&(S.defaultValue!=null?F(v,!!S.multiple,S.defaultValue,!0):F(v,!!S.multiple,S.multiple?[]:"",!1))}v[jl]=S}catch(Je){_n(i,i.return,Je)}}break;case 6:if(Rr(s,i),Vr(i),d&4){if(i.stateNode===null)throw Error(t(162));v=i.stateNode,S=i.memoizedProps;try{v.nodeValue=S}catch(Je){_n(i,i.return,Je)}}break;case 3:if(Rr(s,i),Vr(i),d&4&&u!==null&&u.memoizedState.isDehydrated)try{Il(s.containerInfo)}catch(Je){_n(i,i.return,Je)}break;case 4:Rr(s,i),Vr(i);break;case 13:Rr(s,i),Vr(i),v=i.child,v.flags&8192&&(S=v.memoizedState!==null,v.stateNode.isHidden=S,!S||v.alternate!==null&&v.alternate.memoizedState!==null||($h=xe())),d&4&&uv(i);break;case 22:if(Me=u!==null&&u.memoizedState!==null,i.mode&1?(ni=(fe=ni)||Me,Rr(s,i),ni=fe):Rr(s,i),Vr(i),d&8192){if(fe=i.memoizedState!==null,(i.stateNode.isHidden=fe)&&!Me&&(i.mode&1)!==0)for(Ye=i,Me=i.child;Me!==null;){for(we=Ye=Me;Ye!==null;){switch(Se=Ye,Ge=Se.child,Se.tag){case 0:case 11:case 14:case 15:nu(4,Se,Se.return);break;case 1:ba(Se,Se.return);var Ze=Se.stateNode;if(typeof Ze.componentWillUnmount=="function"){d=Se,u=Se.return;try{s=d,Ze.props=s.memoizedProps,Ze.state=s.memoizedState,Ze.componentWillUnmount()}catch(Je){_n(d,u,Je)}}break;case 5:ba(Se,Se.return);break;case 22:if(Se.memoizedState!==null){hv(we);continue}}Ge!==null?(Ge.return=Se,Ye=Ge):hv(we)}Me=Me.sibling}e:for(Me=null,we=i;;){if(we.tag===5){if(Me===null){Me=we;try{v=we.stateNode,fe?(S=v.style,typeof S.setProperty=="function"?S.setProperty("display","none","important"):S.display="none"):(B=we.stateNode,W=we.memoizedProps.style,R=W!=null&&W.hasOwnProperty("display")?W.display:null,B.style.display=st("display",R))}catch(Je){_n(i,i.return,Je)}}}else if(we.tag===6){if(Me===null)try{we.stateNode.nodeValue=fe?"":we.memoizedProps}catch(Je){_n(i,i.return,Je)}}else if((we.tag!==22&&we.tag!==23||we.memoizedState===null||we===i)&&we.child!==null){we.child.return=we,we=we.child;continue}if(we===i)break e;for(;we.sibling===null;){if(we.return===null||we.return===i)break e;Me===we&&(Me=null),we=we.return}Me===we&&(Me=null),we.sibling.return=we.return,we=we.sibling}}break;case 19:Rr(s,i),Vr(i),d&4&&uv(i);break;case 21:break;default:Rr(s,i),Vr(i)}}function Vr(i){var s=i.flags;if(s&2){try{e:{for(var u=i.return;u!==null;){if(ov(u)){var d=u;break e}u=u.return}throw Error(t(160))}switch(d.tag){case 5:var v=d.stateNode;d.flags&32&&(mt(v,""),d.flags&=-33);var S=av(i);Xh(i,S,v);break;case 3:case 4:var R=d.stateNode.containerInfo,B=av(i);jh(i,B,R);break;default:throw Error(t(161))}}catch(W){_n(i,i.return,W)}i.flags&=-3}s&4096&&(i.flags&=-4097)}function Z1(i,s,u){Ye=i,fv(i)}function fv(i,s,u){for(var d=(i.mode&1)!==0;Ye!==null;){var v=Ye,S=v.child;if(v.tag===22&&d){var R=v.memoizedState!==null||Hc;if(!R){var B=v.alternate,W=B!==null&&B.memoizedState!==null||ni;B=Hc;var fe=ni;if(Hc=R,(ni=W)&&!fe)for(Ye=v;Ye!==null;)R=Ye,W=R.child,R.tag===22&&R.memoizedState!==null?pv(v):W!==null?(W.return=R,Ye=W):pv(v);for(;S!==null;)Ye=S,fv(S),S=S.sibling;Ye=v,Hc=B,ni=fe}dv(i)}else(v.subtreeFlags&8772)!==0&&S!==null?(S.return=v,Ye=S):dv(i)}}function dv(i){for(;Ye!==null;){var s=Ye;if((s.flags&8772)!==0){var u=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:ni||Vc(5,s);break;case 1:var d=s.stateNode;if(s.flags&4&&!ni)if(u===null)d.componentDidMount();else{var v=s.elementType===s.type?u.memoizedProps:Ar(s.type,u.memoizedProps);d.componentDidUpdate(v,u.memoizedState,d.__reactInternalSnapshotBeforeUpdate)}var S=s.updateQueue;S!==null&&h0(s,S,d);break;case 3:var R=s.updateQueue;if(R!==null){if(u=null,s.child!==null)switch(s.child.tag){case 5:u=s.child.stateNode;break;case 1:u=s.child.stateNode}h0(s,R,u)}break;case 5:var B=s.stateNode;if(u===null&&s.flags&4){u=B;var W=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":W.autoFocus&&u.focus();break;case"img":W.src&&(u.src=W.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var fe=s.alternate;if(fe!==null){var Me=fe.memoizedState;if(Me!==null){var we=Me.dehydrated;we!==null&&Il(we)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}ni||s.flags&512&&Wh(s)}catch(Se){_n(s,s.return,Se)}}if(s===i){Ye=null;break}if(u=s.sibling,u!==null){u.return=s.return,Ye=u;break}Ye=s.return}}function hv(i){for(;Ye!==null;){var s=Ye;if(s===i){Ye=null;break}var u=s.sibling;if(u!==null){u.return=s.return,Ye=u;break}Ye=s.return}}function pv(i){for(;Ye!==null;){var s=Ye;try{switch(s.tag){case 0:case 11:case 15:var u=s.return;try{Vc(4,s)}catch(W){_n(s,u,W)}break;case 1:var d=s.stateNode;if(typeof d.componentDidMount=="function"){var v=s.return;try{d.componentDidMount()}catch(W){_n(s,v,W)}}var S=s.return;try{Wh(s)}catch(W){_n(s,S,W)}break;case 5:var R=s.return;try{Wh(s)}catch(W){_n(s,R,W)}}}catch(W){_n(s,s.return,W)}if(s===i){Ye=null;break}var B=s.sibling;if(B!==null){B.return=s.return,Ye=B;break}Ye=s.return}}var Q1=Math.ceil,Gc=T.ReactCurrentDispatcher,Yh=T.ReactCurrentOwner,cr=T.ReactCurrentBatchConfig,kt=0,zn=null,Tn=null,qn=0,Wi=0,Pa=Is(0),Ln=0,iu=null,Ro=0,Wc=0,qh=0,ru=null,Ci=null,$h=0,Na=1/0,as=null,jc=!1,Kh=null,Bs=null,Xc=!1,Hs=null,Yc=0,su=0,Zh=null,qc=-1,$c=0;function hi(){return(kt&6)!==0?xe():qc!==-1?qc:qc=xe()}function Vs(i){return(i.mode&1)===0?1:(kt&2)!==0&&qn!==0?qn&-qn:U1.transition!==null?($c===0&&($c=fi()),$c):(i=$t,i!==0||(i=window.event,i=i===void 0?16:g_(i.type)),i)}function br(i,s,u,d){if(50<su)throw su=0,Zh=null,Error(t(185));Ei(i,u,d),((kt&2)===0||i!==zn)&&(i===zn&&((kt&2)===0&&(Wc|=u),Ln===4&&Gs(i,qn)),Ri(i,d),u===1&&kt===0&&(s.mode&1)===0&&(Na=xe()+500,Ec&&Fs()))}function Ri(i,s){var u=i.callbackNode;rr(i,s);var d=kr(i,i===zn?qn:0);if(d===0)u!==null&&re(u),i.callbackNode=null,i.callbackPriority=0;else if(s=d&-d,i.callbackPriority!==s){if(u!=null&&re(u),s===1)i.tag===0?I1(gv.bind(null,i)):t0(gv.bind(null,i)),P1(function(){(kt&6)===0&&Fs()}),u=null;else{switch(l_(d)){case 1:u=He;break;case 4:u=pt;break;case 16:u=gt;break;case 536870912:u=xt;break;default:u=gt}u=wv(u,mv.bind(null,i))}i.callbackPriority=s,i.callbackNode=u}}function mv(i,s){if(qc=-1,$c=0,(kt&6)!==0)throw Error(t(327));var u=i.callbackNode;if(La()&&i.callbackNode!==u)return null;var d=kr(i,i===zn?qn:0);if(d===0)return null;if((d&30)!==0||(d&i.expiredLanes)!==0||s)s=Kc(i,d);else{s=d;var v=kt;kt|=2;var S=vv();(zn!==i||qn!==s)&&(as=null,Na=xe()+500,Po(i,s));do try{tE();break}catch(B){_v(i,B)}while(!0);mh(),Gc.current=S,kt=v,Tn!==null?s=0:(zn=null,qn=0,s=Ln)}if(s!==0){if(s===2&&(v=Jr(i),v!==0&&(d=v,s=Qh(i,v))),s===1)throw u=iu,Po(i,0),Gs(i,d),Ri(i,xe()),u;if(s===6)Gs(i,d);else{if(v=i.current.alternate,(d&30)===0&&!J1(v)&&(s=Kc(i,d),s===2&&(S=Jr(i),S!==0&&(d=S,s=Qh(i,S))),s===1))throw u=iu,Po(i,0),Gs(i,d),Ri(i,xe()),u;switch(i.finishedWork=v,i.finishedLanes=d,s){case 0:case 1:throw Error(t(345));case 2:No(i,Ci,as);break;case 3:if(Gs(i,d),(d&130023424)===d&&(s=$h+500-xe(),10<s)){if(kr(i,0)!==0)break;if(v=i.suspendedLanes,(v&d)!==d){hi(),i.pingedLanes|=i.suspendedLanes&v;break}i.timeoutHandle=rh(No.bind(null,i,Ci,as),s);break}No(i,Ci,as);break;case 4:if(Gs(i,d),(d&4194240)===d)break;for(s=i.eventTimes,v=-1;0<d;){var R=31-wt(d);S=1<<R,R=s[R],R>v&&(v=R),d&=~S}if(d=v,d=xe()-d,d=(120>d?120:480>d?480:1080>d?1080:1920>d?1920:3e3>d?3e3:4320>d?4320:1960*Q1(d/1960))-d,10<d){i.timeoutHandle=rh(No.bind(null,i,Ci,as),d);break}No(i,Ci,as);break;case 5:No(i,Ci,as);break;default:throw Error(t(329))}}}return Ri(i,xe()),i.callbackNode===u?mv.bind(null,i):null}function Qh(i,s){var u=ru;return i.current.memoizedState.isDehydrated&&(Po(i,s).flags|=256),i=Kc(i,s),i!==2&&(s=Ci,Ci=u,s!==null&&Jh(s)),i}function Jh(i){Ci===null?Ci=i:Ci.push.apply(Ci,i)}function J1(i){for(var s=i;;){if(s.flags&16384){var u=s.updateQueue;if(u!==null&&(u=u.stores,u!==null))for(var d=0;d<u.length;d++){var v=u[d],S=v.getSnapshot;v=v.value;try{if(!wr(S(),v))return!1}catch{return!1}}}if(u=s.child,s.subtreeFlags&16384&&u!==null)u.return=s,s=u;else{if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function Gs(i,s){for(s&=~qh,s&=~Wc,i.suspendedLanes|=s,i.pingedLanes&=~s,i=i.expirationTimes;0<s;){var u=31-wt(s),d=1<<u;i[u]=-1,s&=~d}}function gv(i){if((kt&6)!==0)throw Error(t(327));La();var s=kr(i,0);if((s&1)===0)return Ri(i,xe()),null;var u=Kc(i,s);if(i.tag!==0&&u===2){var d=Jr(i);d!==0&&(s=d,u=Qh(i,d))}if(u===1)throw u=iu,Po(i,0),Gs(i,s),Ri(i,xe()),u;if(u===6)throw Error(t(345));return i.finishedWork=i.current.alternate,i.finishedLanes=s,No(i,Ci,as),Ri(i,xe()),null}function ep(i,s){var u=kt;kt|=1;try{return i(s)}finally{kt=u,kt===0&&(Na=xe()+500,Ec&&Fs())}}function bo(i){Hs!==null&&Hs.tag===0&&(kt&6)===0&&La();var s=kt;kt|=1;var u=cr.transition,d=$t;try{if(cr.transition=null,$t=1,i)return i()}finally{$t=d,cr.transition=u,kt=s,(kt&6)===0&&Fs()}}function tp(){Wi=Pa.current,un(Pa)}function Po(i,s){i.finishedWork=null,i.finishedLanes=0;var u=i.timeoutHandle;if(u!==-1&&(i.timeoutHandle=-1,b1(u)),Tn!==null)for(u=Tn.return;u!==null;){var d=u;switch(ch(d),d.tag){case 1:d=d.type.childContextTypes,d!=null&&Sc();break;case 3:Ca(),un(wi),un(Jn),Eh();break;case 5:Sh(d);break;case 4:Ca();break;case 13:un(dn);break;case 19:un(dn);break;case 10:gh(d.type._context);break;case 22:case 23:tp()}u=u.return}if(zn=i,Tn=i=Ws(i.current,null),qn=Wi=s,Ln=0,iu=null,qh=Wc=Ro=0,Ci=ru=null,To!==null){for(s=0;s<To.length;s++)if(u=To[s],d=u.interleaved,d!==null){u.interleaved=null;var v=d.next,S=u.pending;if(S!==null){var R=S.next;S.next=v,d.next=R}u.pending=d}To=null}return i}function _v(i,s){do{var u=Tn;try{if(mh(),Dc.current=Oc,Ic){for(var d=hn.memoizedState;d!==null;){var v=d.queue;v!==null&&(v.pending=null),d=d.next}Ic=!1}if(Co=0,kn=Nn=hn=null,Zl=!1,Ql=0,Yh.current=null,u===null||u.return===null){Ln=1,iu=s,Tn=null;break}e:{var S=i,R=u.return,B=u,W=s;if(s=qn,B.flags|=32768,W!==null&&typeof W=="object"&&typeof W.then=="function"){var fe=W,Me=B,we=Me.tag;if((Me.mode&1)===0&&(we===0||we===11||we===15)){var Se=Me.alternate;Se?(Me.updateQueue=Se.updateQueue,Me.memoizedState=Se.memoizedState,Me.lanes=Se.lanes):(Me.updateQueue=null,Me.memoizedState=null)}var Ge=V0(R);if(Ge!==null){Ge.flags&=-257,G0(Ge,R,B,S,s),Ge.mode&1&&H0(S,fe,s),s=Ge,W=fe;var Ze=s.updateQueue;if(Ze===null){var Je=new Set;Je.add(W),s.updateQueue=Je}else Ze.add(W);break e}else{if((s&1)===0){H0(S,fe,s),np();break e}W=Error(t(426))}}else if(cn&&B.mode&1){var Sn=V0(R);if(Sn!==null){(Sn.flags&65536)===0&&(Sn.flags|=256),G0(Sn,R,B,S,s),hh(Ra(W,B));break e}}S=W=Ra(W,B),Ln!==4&&(Ln=2),ru===null?ru=[S]:ru.push(S),S=R;do{switch(S.tag){case 3:S.flags|=65536,s&=-s,S.lanes|=s;var ee=z0(S,W,s);d0(S,ee);break e;case 1:B=W;var q=S.type,oe=S.stateNode;if((S.flags&128)===0&&(typeof q.getDerivedStateFromError=="function"||oe!==null&&typeof oe.componentDidCatch=="function"&&(Bs===null||!Bs.has(oe)))){S.flags|=65536,s&=-s,S.lanes|=s;var Ce=B0(S,B,s);d0(S,Ce);break e}}S=S.return}while(S!==null)}yv(u)}catch(nt){s=nt,Tn===u&&u!==null&&(Tn=u=u.return);continue}break}while(!0)}function vv(){var i=Gc.current;return Gc.current=Oc,i===null?Oc:i}function np(){(Ln===0||Ln===3||Ln===2)&&(Ln=4),zn===null||(Ro&268435455)===0&&(Wc&268435455)===0||Gs(zn,qn)}function Kc(i,s){var u=kt;kt|=2;var d=vv();(zn!==i||qn!==s)&&(as=null,Po(i,s));do try{eE();break}catch(v){_v(i,v)}while(!0);if(mh(),kt=u,Gc.current=d,Tn!==null)throw Error(t(261));return zn=null,qn=0,Ln}function eE(){for(;Tn!==null;)xv(Tn)}function tE(){for(;Tn!==null&&!$();)xv(Tn)}function xv(i){var s=Ev(i.alternate,i,Wi);i.memoizedProps=i.pendingProps,s===null?yv(i):Tn=s,Yh.current=null}function yv(i){var s=i;do{var u=s.alternate;if(i=s.return,(s.flags&32768)===0){if(u=Y1(u,s,Wi),u!==null){Tn=u;return}}else{if(u=q1(u,s),u!==null){u.flags&=32767,Tn=u;return}if(i!==null)i.flags|=32768,i.subtreeFlags=0,i.deletions=null;else{Ln=6,Tn=null;return}}if(s=s.sibling,s!==null){Tn=s;return}Tn=s=i}while(s!==null);Ln===0&&(Ln=5)}function No(i,s,u){var d=$t,v=cr.transition;try{cr.transition=null,$t=1,nE(i,s,u,d)}finally{cr.transition=v,$t=d}return null}function nE(i,s,u,d){do La();while(Hs!==null);if((kt&6)!==0)throw Error(t(327));u=i.finishedWork;var v=i.finishedLanes;if(u===null)return null;if(i.finishedWork=null,i.finishedLanes=0,u===i.current)throw Error(t(177));i.callbackNode=null,i.callbackPriority=0;var S=u.lanes|u.childLanes;if(rc(i,S),i===zn&&(Tn=zn=null,qn=0),(u.subtreeFlags&2064)===0&&(u.flags&2064)===0||Xc||(Xc=!0,wv(gt,function(){return La(),null})),S=(u.flags&15990)!==0,(u.subtreeFlags&15990)!==0||S){S=cr.transition,cr.transition=null;var R=$t;$t=1;var B=kt;kt|=4,Yh.current=null,K1(i,u),cv(u,i),M1(nh),ac=!!th,nh=th=null,i.current=u,Z1(u),Ae(),kt=B,$t=R,cr.transition=S}else i.current=u;if(Xc&&(Xc=!1,Hs=i,Yc=v),S=i.pendingLanes,S===0&&(Bs=null),an(u.stateNode),Ri(i,xe()),s!==null)for(d=i.onRecoverableError,u=0;u<s.length;u++)v=s[u],d(v.value,{componentStack:v.stack,digest:v.digest});if(jc)throw jc=!1,i=Kh,Kh=null,i;return(Yc&1)!==0&&i.tag!==0&&La(),S=i.pendingLanes,(S&1)!==0?i===Zh?su++:(su=0,Zh=i):su=0,Fs(),null}function La(){if(Hs!==null){var i=l_(Yc),s=cr.transition,u=$t;try{if(cr.transition=null,$t=16>i?16:i,Hs===null)var d=!1;else{if(i=Hs,Hs=null,Yc=0,(kt&6)!==0)throw Error(t(331));var v=kt;for(kt|=4,Ye=i.current;Ye!==null;){var S=Ye,R=S.child;if((Ye.flags&16)!==0){var B=S.deletions;if(B!==null){for(var W=0;W<B.length;W++){var fe=B[W];for(Ye=fe;Ye!==null;){var Me=Ye;switch(Me.tag){case 0:case 11:case 15:nu(8,Me,S)}var we=Me.child;if(we!==null)we.return=Me,Ye=we;else for(;Ye!==null;){Me=Ye;var Se=Me.sibling,Ge=Me.return;if(sv(Me),Me===fe){Ye=null;break}if(Se!==null){Se.return=Ge,Ye=Se;break}Ye=Ge}}}var Ze=S.alternate;if(Ze!==null){var Je=Ze.child;if(Je!==null){Ze.child=null;do{var Sn=Je.sibling;Je.sibling=null,Je=Sn}while(Je!==null)}}Ye=S}}if((S.subtreeFlags&2064)!==0&&R!==null)R.return=S,Ye=R;else e:for(;Ye!==null;){if(S=Ye,(S.flags&2048)!==0)switch(S.tag){case 0:case 11:case 15:nu(9,S,S.return)}var ee=S.sibling;if(ee!==null){ee.return=S.return,Ye=ee;break e}Ye=S.return}}var q=i.current;for(Ye=q;Ye!==null;){R=Ye;var oe=R.child;if((R.subtreeFlags&2064)!==0&&oe!==null)oe.return=R,Ye=oe;else e:for(R=q;Ye!==null;){if(B=Ye,(B.flags&2048)!==0)try{switch(B.tag){case 0:case 11:case 15:Vc(9,B)}}catch(nt){_n(B,B.return,nt)}if(B===R){Ye=null;break e}var Ce=B.sibling;if(Ce!==null){Ce.return=B.return,Ye=Ce;break e}Ye=B.return}}if(kt=v,Fs(),Tt&&typeof Tt.onPostCommitFiberRoot=="function")try{Tt.onPostCommitFiberRoot(Ut,i)}catch{}d=!0}return d}finally{$t=u,cr.transition=s}}return!1}function Sv(i,s,u){s=Ra(u,s),s=z0(i,s,1),i=ks(i,s,1),s=hi(),i!==null&&(Ei(i,1,s),Ri(i,s))}function _n(i,s,u){if(i.tag===3)Sv(i,i,u);else for(;s!==null;){if(s.tag===3){Sv(s,i,u);break}else if(s.tag===1){var d=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof d.componentDidCatch=="function"&&(Bs===null||!Bs.has(d))){i=Ra(u,i),i=B0(s,i,1),s=ks(s,i,1),i=hi(),s!==null&&(Ei(s,1,i),Ri(s,i));break}}s=s.return}}function iE(i,s,u){var d=i.pingCache;d!==null&&d.delete(s),s=hi(),i.pingedLanes|=i.suspendedLanes&u,zn===i&&(qn&u)===u&&(Ln===4||Ln===3&&(qn&130023424)===qn&&500>xe()-$h?Po(i,0):qh|=u),Ri(i,s)}function Mv(i,s){s===0&&((i.mode&1)===0?s=1:(s=Er,Er<<=1,(Er&130023424)===0&&(Er=4194304)));var u=hi();i=rs(i,s),i!==null&&(Ei(i,s,u),Ri(i,u))}function rE(i){var s=i.memoizedState,u=0;s!==null&&(u=s.retryLane),Mv(i,u)}function sE(i,s){var u=0;switch(i.tag){case 13:var d=i.stateNode,v=i.memoizedState;v!==null&&(u=v.retryLane);break;case 19:d=i.stateNode;break;default:throw Error(t(314))}d!==null&&d.delete(s),Mv(i,u)}var Ev;Ev=function(i,s,u){if(i!==null)if(i.memoizedProps!==s.pendingProps||wi.current)Ai=!0;else{if((i.lanes&u)===0&&(s.flags&128)===0)return Ai=!1,X1(i,s,u);Ai=(i.flags&131072)!==0}else Ai=!1,cn&&(s.flags&1048576)!==0&&n0(s,Tc,s.index);switch(s.lanes=0,s.tag){case 2:var d=s.type;Bc(i,s),i=s.pendingProps;var v=ya(s,Jn.current);Aa(s,u),v=Ah(null,s,d,i,v,u);var S=Ch();return s.flags|=1,typeof v=="object"&&v!==null&&typeof v.render=="function"&&v.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,Ti(d)?(S=!0,Mc(s)):S=!1,s.memoizedState=v.state!==null&&v.state!==void 0?v.state:null,xh(s),v.updater=kc,s.stateNode=v,v._reactInternals=s,Dh(s,d,i,u),s=Oh(null,s,d,!0,S,u)):(s.tag=0,cn&&S&&uh(s),di(null,s,v,u),s=s.child),s;case 16:d=s.elementType;e:{switch(Bc(i,s),i=s.pendingProps,v=d._init,d=v(d._payload),s.type=d,v=s.tag=aE(d),i=Ar(d,i),v){case 0:s=Fh(null,s,d,i,u);break e;case 1:s=$0(null,s,d,i,u);break e;case 11:s=W0(null,s,d,i,u);break e;case 14:s=j0(null,s,d,Ar(d.type,i),u);break e}throw Error(t(306,d,""))}return s;case 0:return d=s.type,v=s.pendingProps,v=s.elementType===d?v:Ar(d,v),Fh(i,s,d,v,u);case 1:return d=s.type,v=s.pendingProps,v=s.elementType===d?v:Ar(d,v),$0(i,s,d,v,u);case 3:e:{if(K0(s),i===null)throw Error(t(387));d=s.pendingProps,S=s.memoizedState,v=S.element,f0(i,s),Nc(s,d,null,u);var R=s.memoizedState;if(d=R.element,S.isDehydrated)if(S={element:d,isDehydrated:!1,cache:R.cache,pendingSuspenseBoundaries:R.pendingSuspenseBoundaries,transitions:R.transitions},s.updateQueue.baseState=S,s.memoizedState=S,s.flags&256){v=Ra(Error(t(423)),s),s=Z0(i,s,d,u,v);break e}else if(d!==v){v=Ra(Error(t(424)),s),s=Z0(i,s,d,u,v);break e}else for(Gi=Ds(s.stateNode.containerInfo.firstChild),Vi=s,cn=!0,Tr=null,u=u0(s,null,d,u),s.child=u;u;)u.flags=u.flags&-3|4096,u=u.sibling;else{if(Ea(),d===v){s=os(i,s,u);break e}di(i,s,d,u)}s=s.child}return s;case 5:return p0(s),i===null&&dh(s),d=s.type,v=s.pendingProps,S=i!==null?i.memoizedProps:null,R=v.children,ih(d,v)?R=null:S!==null&&ih(d,S)&&(s.flags|=32),q0(i,s),di(i,s,R,u),s.child;case 6:return i===null&&dh(s),null;case 13:return Q0(i,s,u);case 4:return yh(s,s.stateNode.containerInfo),d=s.pendingProps,i===null?s.child=wa(s,null,d,u):di(i,s,d,u),s.child;case 11:return d=s.type,v=s.pendingProps,v=s.elementType===d?v:Ar(d,v),W0(i,s,d,v,u);case 7:return di(i,s,s.pendingProps,u),s.child;case 8:return di(i,s,s.pendingProps.children,u),s.child;case 12:return di(i,s,s.pendingProps.children,u),s.child;case 10:e:{if(d=s.type._context,v=s.pendingProps,S=s.memoizedProps,R=v.value,sn(Rc,d._currentValue),d._currentValue=R,S!==null)if(wr(S.value,R)){if(S.children===v.children&&!wi.current){s=os(i,s,u);break e}}else for(S=s.child,S!==null&&(S.return=s);S!==null;){var B=S.dependencies;if(B!==null){R=S.child;for(var W=B.firstContext;W!==null;){if(W.context===d){if(S.tag===1){W=ss(-1,u&-u),W.tag=2;var fe=S.updateQueue;if(fe!==null){fe=fe.shared;var Me=fe.pending;Me===null?W.next=W:(W.next=Me.next,Me.next=W),fe.pending=W}}S.lanes|=u,W=S.alternate,W!==null&&(W.lanes|=u),_h(S.return,u,s),B.lanes|=u;break}W=W.next}}else if(S.tag===10)R=S.type===s.type?null:S.child;else if(S.tag===18){if(R=S.return,R===null)throw Error(t(341));R.lanes|=u,B=R.alternate,B!==null&&(B.lanes|=u),_h(R,u,s),R=S.sibling}else R=S.child;if(R!==null)R.return=S;else for(R=S;R!==null;){if(R===s){R=null;break}if(S=R.sibling,S!==null){S.return=R.return,R=S;break}R=R.return}S=R}di(i,s,v.children,u),s=s.child}return s;case 9:return v=s.type,d=s.pendingProps.children,Aa(s,u),v=lr(v),d=d(v),s.flags|=1,di(i,s,d,u),s.child;case 14:return d=s.type,v=Ar(d,s.pendingProps),v=Ar(d.type,v),j0(i,s,d,v,u);case 15:return X0(i,s,s.type,s.pendingProps,u);case 17:return d=s.type,v=s.pendingProps,v=s.elementType===d?v:Ar(d,v),Bc(i,s),s.tag=1,Ti(d)?(i=!0,Mc(s)):i=!1,Aa(s,u),O0(s,d,v),Dh(s,d,v,u),Oh(null,s,d,!0,i,u);case 19:return ev(i,s,u);case 22:return Y0(i,s,u)}throw Error(t(156,s.tag))};function wv(i,s){return te(i,s)}function oE(i,s,u,d){this.tag=i,this.key=u,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=d,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function fr(i,s,u,d){return new oE(i,s,u,d)}function ip(i){return i=i.prototype,!(!i||!i.isReactComponent)}function aE(i){if(typeof i=="function")return ip(i)?1:0;if(i!=null){if(i=i.$$typeof,i===Y)return 11;if(i===ce)return 14}return 2}function Ws(i,s){var u=i.alternate;return u===null?(u=fr(i.tag,s,i.key,i.mode),u.elementType=i.elementType,u.type=i.type,u.stateNode=i.stateNode,u.alternate=i,i.alternate=u):(u.pendingProps=s,u.type=i.type,u.flags=0,u.subtreeFlags=0,u.deletions=null),u.flags=i.flags&14680064,u.childLanes=i.childLanes,u.lanes=i.lanes,u.child=i.child,u.memoizedProps=i.memoizedProps,u.memoizedState=i.memoizedState,u.updateQueue=i.updateQueue,s=i.dependencies,u.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},u.sibling=i.sibling,u.index=i.index,u.ref=i.ref,u}function Zc(i,s,u,d,v,S){var R=2;if(d=i,typeof i=="function")ip(i)&&(R=1);else if(typeof i=="string")R=5;else e:switch(i){case L:return Lo(u.children,v,S,s);case k:R=8,v|=8;break;case C:return i=fr(12,u,s,v|2),i.elementType=C,i.lanes=S,i;case K:return i=fr(13,u,s,v),i.elementType=K,i.lanes=S,i;case se:return i=fr(19,u,s,v),i.elementType=se,i.lanes=S,i;case Z:return Qc(u,v,S,s);default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case A:R=10;break e;case H:R=9;break e;case Y:R=11;break e;case ce:R=14;break e;case ne:R=16,d=null;break e}throw Error(t(130,i==null?i:typeof i,""))}return s=fr(R,u,s,v),s.elementType=i,s.type=d,s.lanes=S,s}function Lo(i,s,u,d){return i=fr(7,i,d,s),i.lanes=u,i}function Qc(i,s,u,d){return i=fr(22,i,d,s),i.elementType=Z,i.lanes=u,i.stateNode={isHidden:!1},i}function rp(i,s,u){return i=fr(6,i,null,s),i.lanes=u,i}function sp(i,s,u){return s=fr(4,i.children!==null?i.children:[],i.key,s),s.lanes=u,s.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},s}function lE(i,s,u,d,v){this.tag=s,this.containerInfo=i,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=sr(0),this.expirationTimes=sr(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=sr(0),this.identifierPrefix=d,this.onRecoverableError=v,this.mutableSourceEagerHydrationData=null}function op(i,s,u,d,v,S,R,B,W){return i=new lE(i,s,u,B,W),s===1?(s=1,S===!0&&(s|=8)):s=0,S=fr(3,null,null,s),i.current=S,S.stateNode=i,S.memoizedState={element:d,isDehydrated:u,cache:null,transitions:null,pendingSuspenseBoundaries:null},xh(S),i}function uE(i,s,u){var d=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:d==null?null:""+d,children:i,containerInfo:s,implementation:u}}function Tv(i){if(!i)return Us;i=i._reactInternals;e:{if(Dt(i)!==i||i.tag!==1)throw Error(t(170));var s=i;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(Ti(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(t(171))}if(i.tag===1){var u=i.type;if(Ti(u))return J_(i,u,s)}return s}function Av(i,s,u,d,v,S,R,B,W){return i=op(u,d,!0,i,v,S,R,B,W),i.context=Tv(null),u=i.current,d=hi(),v=Vs(u),S=ss(d,v),S.callback=s??null,ks(u,S,v),i.current.lanes=v,Ei(i,v,d),Ri(i,d),i}function Jc(i,s,u,d){var v=s.current,S=hi(),R=Vs(v);return u=Tv(u),s.context===null?s.context=u:s.pendingContext=u,s=ss(S,R),s.payload={element:i},d=d===void 0?null:d,d!==null&&(s.callback=d),i=ks(v,s,R),i!==null&&(br(i,v,R,S),Pc(i,v,R)),R}function ef(i){if(i=i.current,!i.child)return null;switch(i.child.tag){case 5:return i.child.stateNode;default:return i.child.stateNode}}function Cv(i,s){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var u=i.retryLane;i.retryLane=u!==0&&u<s?u:s}}function ap(i,s){Cv(i,s),(i=i.alternate)&&Cv(i,s)}function cE(){return null}var Rv=typeof reportError=="function"?reportError:function(i){console.error(i)};function lp(i){this._internalRoot=i}tf.prototype.render=lp.prototype.render=function(i){var s=this._internalRoot;if(s===null)throw Error(t(409));Jc(i,s,null,null)},tf.prototype.unmount=lp.prototype.unmount=function(){var i=this._internalRoot;if(i!==null){this._internalRoot=null;var s=i.containerInfo;bo(function(){Jc(null,i,null,null)}),s[es]=null}};function tf(i){this._internalRoot=i}tf.prototype.unstable_scheduleHydration=function(i){if(i){var s=f_();i={blockedOn:null,target:i,priority:s};for(var u=0;u<Ps.length&&s!==0&&s<Ps[u].priority;u++);Ps.splice(u,0,i),u===0&&p_(i)}};function up(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11)}function nf(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11&&(i.nodeType!==8||i.nodeValue!==" react-mount-point-unstable "))}function bv(){}function fE(i,s,u,d,v){if(v){if(typeof d=="function"){var S=d;d=function(){var fe=ef(R);S.call(fe)}}var R=Av(s,d,i,0,null,!1,!1,"",bv);return i._reactRootContainer=R,i[es]=R.current,Gl(i.nodeType===8?i.parentNode:i),bo(),R}for(;v=i.lastChild;)i.removeChild(v);if(typeof d=="function"){var B=d;d=function(){var fe=ef(W);B.call(fe)}}var W=op(i,0,!1,null,null,!1,!1,"",bv);return i._reactRootContainer=W,i[es]=W.current,Gl(i.nodeType===8?i.parentNode:i),bo(function(){Jc(s,W,u,d)}),W}function rf(i,s,u,d,v){var S=u._reactRootContainer;if(S){var R=S;if(typeof v=="function"){var B=v;v=function(){var W=ef(R);B.call(W)}}Jc(s,R,i,v)}else R=fE(u,s,i,v,d);return ef(R)}u_=function(i){switch(i.tag){case 3:var s=i.stateNode;if(s.current.memoizedState.isDehydrated){var u=Pn(s.pendingLanes);u!==0&&(Dd(s,u|1),Ri(s,xe()),(kt&6)===0&&(Na=xe()+500,Fs()))}break;case 13:bo(function(){var d=rs(i,1);if(d!==null){var v=hi();br(d,i,1,v)}}),ap(i,1)}},Id=function(i){if(i.tag===13){var s=rs(i,134217728);if(s!==null){var u=hi();br(s,i,134217728,u)}ap(i,134217728)}},c_=function(i){if(i.tag===13){var s=Vs(i),u=rs(i,s);if(u!==null){var d=hi();br(u,i,s,d)}ap(i,s)}},f_=function(){return $t},d_=function(i,s){var u=$t;try{return $t=i,s()}finally{$t=u}},Ne=function(i,s,u){switch(s){case"input":if(J(i,u),s=u.name,u.type==="radio"&&s!=null){for(u=i;u.parentNode;)u=u.parentNode;for(u=u.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<u.length;s++){var d=u[s];if(d!==i&&d.form===i.form){var v=yc(d);if(!v)throw Error(t(90));lt(d),J(d,v)}}}break;case"textarea":ve(i,u);break;case"select":s=u.value,s!=null&&F(i,!!u.multiple,s,!1)}},Ft=ep,on=bo;var dE={usingClientEntryPoint:!1,Events:[Xl,va,yc,Ie,ht,ep]},ou={findFiberByHostInstance:So,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},hE={bundleType:ou.bundleType,version:ou.version,rendererPackageName:ou.rendererPackageName,rendererConfig:ou.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:T.ReactCurrentDispatcher,findHostInstanceByFiber:function(i){return i=D(i),i===null?null:i.stateNode},findFiberByHostInstance:ou.findFiberByHostInstance||cE,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var sf=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!sf.isDisabled&&sf.supportsFiber)try{Ut=sf.inject(hE),Tt=sf}catch{}}return bi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=dE,bi.createPortal=function(i,s){var u=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!up(s))throw Error(t(200));return uE(i,s,null,u)},bi.createRoot=function(i,s){if(!up(i))throw Error(t(299));var u=!1,d="",v=Rv;return s!=null&&(s.unstable_strictMode===!0&&(u=!0),s.identifierPrefix!==void 0&&(d=s.identifierPrefix),s.onRecoverableError!==void 0&&(v=s.onRecoverableError)),s=op(i,1,!1,null,null,u,!1,d,v),i[es]=s.current,Gl(i.nodeType===8?i.parentNode:i),new lp(s)},bi.findDOMNode=function(i){if(i==null)return null;if(i.nodeType===1)return i;var s=i._reactInternals;if(s===void 0)throw typeof i.render=="function"?Error(t(188)):(i=Object.keys(i).join(","),Error(t(268,i)));return i=D(s),i=i===null?null:i.stateNode,i},bi.flushSync=function(i){return bo(i)},bi.hydrate=function(i,s,u){if(!nf(s))throw Error(t(200));return rf(null,i,s,!0,u)},bi.hydrateRoot=function(i,s,u){if(!up(i))throw Error(t(405));var d=u!=null&&u.hydratedSources||null,v=!1,S="",R=Rv;if(u!=null&&(u.unstable_strictMode===!0&&(v=!0),u.identifierPrefix!==void 0&&(S=u.identifierPrefix),u.onRecoverableError!==void 0&&(R=u.onRecoverableError)),s=Av(s,null,i,1,u??null,v,!1,S,R),i[es]=s.current,Gl(i),d)for(i=0;i<d.length;i++)u=d[i],v=u._getVersion,v=v(u._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[u,v]:s.mutableSourceEagerHydrationData.push(u,v);return new tf(s)},bi.render=function(i,s,u){if(!nf(s))throw Error(t(200));return rf(null,i,s,!1,u)},bi.unmountComponentAtNode=function(i){if(!nf(i))throw Error(t(40));return i._reactRootContainer?(bo(function(){rf(null,null,i,!1,function(){i._reactRootContainer=null,i[es]=null})}),!0):!1},bi.unstable_batchedUpdates=ep,bi.unstable_renderSubtreeIntoContainer=function(i,s,u,d){if(!nf(u))throw Error(t(200));if(i==null||i._reactInternals===void 0)throw Error(t(38));return rf(i,s,u,!1,d)},bi.version="18.3.1-next-f1338f8080-20240426",bi}var Ov;function EE(){if(Ov)return dp.exports;Ov=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),dp.exports=ME(),dp.exports}var kv;function wE(){if(kv)return of;kv=1;var o=EE();return of.createRoot=o.createRoot,of.hydrateRoot=o.hydrateRoot,of}var TE=wE(),zv="1.3.30";function Ny(o,e,t){return Math.max(o,Math.min(e,t))}function AE(o,e,t){return(1-t)*o+t*e}function CE(o,e,t,n){return AE(o,e,1-Math.exp(-t*n))}function RE(o,e){return(o%e+e)%e}const bE=.05;var PE=class{constructor(){We(this,"isRunning",!1);We(this,"value",0);We(this,"from",0);We(this,"to",0);We(this,"currentTime",0);We(this,"lerp");We(this,"duration");We(this,"easing");We(this,"onUpdate")}advance(o){var t;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=o;const n=Ny(0,this.currentTime/this.duration,1);e=n>=1;const r=e?1:this.easing(n);this.value=this.from+(this.to-this.from)*r}else this.lerp?(this.value=CE(this.value,this.to,this.lerp*60,o),Math.abs(this.to-this.value)<bE&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(t=this.onUpdate)==null||t.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(o,e,{lerp:t,duration:n,easing:r,onStart:a,onUpdate:l}){this.from=this.value=o,this.to=e,this.lerp=t,this.duration=n,this.easing=r,this.currentTime=0,this.isRunning=!0,a==null||a(),this.onUpdate=l}};function NE(o,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,o.apply(this,n)},e)}}var LE=class{constructor(o,e,{autoResize:t=!0,debounce:n=250}={}){We(this,"wrapper");We(this,"content");We(this,"width",0);We(this,"height",0);We(this,"scrollHeight",0);We(this,"scrollWidth",0);We(this,"debouncedResize");We(this,"wrapperResizeObserver");We(this,"contentResizeObserver");We(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});We(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});We(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=o,this.content=e,t&&(this.debouncedResize=NE(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var o,e;(o=this.wrapperResizeObserver)==null||o.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Ly=class{constructor(){We(this,"events",{})}emit(o,...e){var n;const t=this.events[o]||[];for(let r=0,a=t.length;r<a;r++)(n=t[r])==null||n.call(t,...e)}on(o,e){return this.events[o]?this.events[o].push(e):this.events[o]=[e],()=>{var t;this.events[o]=(t=this.events[o])==null?void 0:t.filter(n=>e!==n)}}off(o,e){var t;this.events[o]=(t=this.events[o])==null?void 0:t.filter(n=>e!==n)}destroy(){this.events={}}};const DE=100/6,Xs={passive:!1};function Bv(o,e){return o===1?DE:o===2?e:1}var IE=class{constructor(o,e={wheelMultiplier:1,touchMultiplier:1}){We(this,"element");We(this,"options");We(this,"touchStart",{x:0,y:0});We(this,"lastDelta",{x:0,y:0});We(this,"window",{width:0,height:0});We(this,"emitter",new Ly);We(this,"onTouchStart",o=>{const{clientX:e,clientY:t}=o.targetTouches?o.targetTouches[0]:o;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:o})});We(this,"onTouchMove",o=>{const{clientX:e,clientY:t}=o.targetTouches?o.targetTouches[0]:o,n=-(e-this.touchStart.x)*this.options.touchMultiplier,r=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:r},this.emitter.emit("scroll",{deltaX:n,deltaY:r,event:o})});We(this,"onTouchEnd",o=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:o})});We(this,"onWheel",o=>{let{deltaX:e,deltaY:t,deltaMode:n}=o;const r=Bv(n,this.window.width),a=Bv(n,this.window.height);e*=r,t*=a,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:o})});We(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=o,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Xs),this.element.addEventListener("touchstart",this.onTouchStart,Xs),this.element.addEventListener("touchmove",this.onTouchMove,Xs),this.element.addEventListener("touchend",this.onTouchEnd,Xs)}on(o,e){return this.emitter.on(o,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Xs),this.element.removeEventListener("touchstart",this.onTouchStart,Xs),this.element.removeEventListener("touchmove",this.onTouchMove,Xs),this.element.removeEventListener("touchend",this.onTouchEnd,Xs)}};const Hv=o=>Math.min(1,1.001-2**(-10*o)),lu=new WeakMap;var UE=class Dy{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:r=!0,syncTouch:a=!1,syncTouchLerp:l=.075,touchInertiaExponent:c=1.7,duration:f,easing:h,lerp:p=.1,infinite:_=!1,orientation:g="vertical",gestureOrientation:m=g==="horizontal"?"both":"vertical",touchMultiplier:E=1,wheelMultiplier:M=1,autoResize:x=!0,prevent:y,virtualScroll:b,overscroll:P=!0,autoRaf:T=!1,anchors:O=!1,autoToggle:I=!1,allowNestedScroll:L=!1,__experimental__naiveDimensions:k=!1,naiveDimensions:C=k,stopInertiaOnNavigate:A=!1,respectReducedMotion:H=!0}={}){We(this,"_isScrolling",!1);We(this,"_isStopped",!1);We(this,"_isLocked",!1);We(this,"_isManuallyLocked",!1);We(this,"_preventNextNativeScrollEvent",!1);We(this,"_resetVelocityTimeout",null);We(this,"_rafId",null);We(this,"_isDraggingSelection",!1);We(this,"nestedInstances",new Set);We(this,"_nestedSweepFrame",0);We(this,"_adopter",null);We(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));We(this,"isTouching");We(this,"isIos");We(this,"time",0);We(this,"userData",{});We(this,"lastVelocity",0);We(this,"velocity",0);We(this,"direction",0);We(this,"options");We(this,"targetScroll");We(this,"animatedScroll");We(this,"animate",new PE);We(this,"emitter",new Ly);We(this,"dimensions");We(this,"virtualScroll");We(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});We(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});We(this,"onTransitionEnd",e=>{var t;(t=e.propertyName)!=null&&t.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});We(this,"onClick",e=>{const t=e.composedPath().filter(r=>r instanceof HTMLAnchorElement&&r.href).map(r=>new URL(r.href)),n=new URL(window.location.href);if(this.options.anchors){const r=t.find(a=>n.host===a.host&&n.pathname===a.pathname&&a.hash);if(r){const a=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,l=decodeURIComponent(r.hash);this.scrollTo(l,a);return}}if(this.options.stopInertiaOnNavigate&&t.some(r=>n.host===r.host&&n.pathname!==r.pathname)){this.internalReset();return}});We(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});We(this,"onVirtualScroll",e=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:t,deltaY:n,event:r}=e;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:n,event:r}),r.ctrlKey||r.lenisStopPropagation)return;const a=r.type.includes("touch"),l=r.type.includes("wheel");if(a&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";const c=t===0&&n===0;if(this.options.syncTouch&&a&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}const f=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&t===0,h=this.options.allowNestedScroll==="smooth";if(c||f&&!h)return;const p=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&p!==(this.isHorizontal?"horizontal":"vertical"))return;let _=r.composedPath();_=_.slice(0,_.indexOf(this.rootElement));const g=this.options.prevent,m=T=>{var O,I,L,k,C;return typeof g=="function"&&(g==null?void 0:g(T))||((O=T.hasAttribute)==null?void 0:O.call(T,"data-lenis-prevent"))||p==="vertical"&&((I=T.hasAttribute)==null?void 0:I.call(T,"data-lenis-prevent-vertical"))||p==="horizontal"&&((L=T.hasAttribute)==null?void 0:L.call(T,"data-lenis-prevent-horizontal"))||a&&((k=T.hasAttribute)==null?void 0:k.call(T,"data-lenis-prevent-touch"))||l&&((C=T.hasAttribute)==null?void 0:C.call(T,"data-lenis-prevent-wheel"))},E=_.find(T=>T instanceof HTMLElement&&(m(T)||this.options.allowNestedScroll&&this.hasNestedScroll(T,{deltaX:t,deltaY:n})));if(E){h&&(l&&this.options.smoothWheel||a&&this.options.syncTouch)&&!_.slice(_.indexOf(E)).some(T=>T instanceof HTMLElement&&m(T))&&this.isNestedAdoptable(E)&&this.adoptNestedScroller(E,e);return}if(f)return;const M=this.options.syncTouch&&a||this.options.smoothWheel&&l,x=!M&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!x){r.cancelable&&r.preventDefault();return}if(!M){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let y=n;this.options.gestureOrientation==="both"?y=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation==="horizontal"&&(y=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?y:n)>0||this.animatedScroll===this.limit&&(this._adopter?y:n)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();const b=a&&this.options.syncTouch,P=a&&r.type==="touchend";P&&(y=Math.sign(y)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+y,{programmatic:!1,...b?{lerp:P?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});We(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});We(this,"raf",e=>{const t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(const n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=zv,window.lenis||(window.lenis={}),window.lenis.version=zv,g==="horizontal"&&(window.lenis.horizontal=!0),a===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof f=="number"&&typeof h!="function"?h=Hv:typeof h=="function"&&typeof f!="number"&&(f=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:r,syncTouch:a,syncTouchLerp:l,touchInertiaExponent:c,duration:f,easing:h,lerp:p,infinite:_,gestureOrientation:m,orientation:g,touchMultiplier:E,wheelMultiplier:M,autoResize:x,prevent:y,virtualScroll:b,overscroll:P,autoRaf:T,anchors:O,autoToggle:I,allowNestedScroll:L,naiveDimensions:C,stopInertiaOnNavigate:A,respectReducedMotion:H},this.dimensions=new LE(e,t,{autoResize:x}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new IE(n,{touchMultiplier:E,wheelMultiplier:M}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),lu.set(this.rootElement,this)}static get(e){return lu.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),lu.get(this.rootElement)===this&&lu.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;const n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;const r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;const a=r[0],l=r[r.length-1],c=40,f=Math.hypot(n.clientX-a.left,n.clientY-a.top)<=c,h=Math.hypot(n.clientX-l.right,n.clientY-l.bottom)<=c;return f||h}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:r=!1,programmatic:a=!0,lerp:l=a?this.options.lerp:void 0,duration:c=a?this.options.duration:void 0,easing:f=a?this.options.easing:void 0,onStart:h,onComplete:p,force:_=!1,userData:g}={}){if(this.prefersReducedMotion&&(a?n=!0:(l=1,c=void 0,f=void 0)),(this.isStopped||this._isLocked)&&!_)return;let m=e,E=t;if(typeof m=="string"&&["top","left","start","#"].includes(m))m=0;else if(typeof m=="string"&&["bottom","right","end"].includes(m))m=this.limit;else{let M=null;if(typeof m=="string"?(M=m.startsWith("#")?document.getElementById(m.slice(1)):document.querySelector(m),M||(m==="#top"?m=0:console.warn("Lenis: Target not found",m))):m instanceof Element&&(M=m),M){if(this.options.wrapper!==window){const O=this.rootElement.getBoundingClientRect();E-=this.isHorizontal?O.left:O.top}const x=M.getBoundingClientRect(),y=getComputedStyle(M),b=this.isHorizontal?Number.parseFloat(y.scrollMarginLeft):Number.parseFloat(y.scrollMarginTop),P=getComputedStyle(this.rootElement),T=this.isHorizontal?Number.parseFloat(P.scrollPaddingLeft):Number.parseFloat(P.scrollPaddingTop);m=(this.isHorizontal?x.left:x.top)+this.animatedScroll-(Number.isNaN(b)?0:b)-(Number.isNaN(T)?0:T)}}if(typeof m=="number"){if(m+=E,this.options.infinite){if(a){this.targetScroll=this.animatedScroll=this.scroll;const M=m-this.animatedScroll;M>this.limit/2?m-=this.limit:M<-this.limit/2&&(m+=this.limit)}}else m=Ny(0,m,this.limit);if(m===this.targetScroll){h==null||h(this),p==null||p(this);return}if(this.userData=g??{},n){this.animatedScroll=this.targetScroll=m,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),p==null||p(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}a||(this.targetScroll=m),typeof c=="number"&&typeof f!="function"?f=Hv:typeof f=="function"&&typeof c!="number"&&(c=1),this.animate.fromTo(this.animatedScroll,m,{duration:c,easing:f,lerp:l,onStart:()=>{r&&(this.isLocked=!0),this.isScrolling="smooth",h==null||h(this)},onUpdate:(M,x)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=M-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=M,this.setScroll(this.scroll),a&&(this.targetScroll=M),x||this.emit(),x&&(this.internalReset(),this.emit(),p==null||p(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(lu.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){var h;const n=getComputedStyle(e),r=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,a=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,l=r&&!a?"horizontal":"vertical",c=(h=window.lenis)==null?void 0:h.horizontal,f=new Dy({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:l,gestureOrientation:l,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});f._adopter=this,window.lenis&&(window.lenis.horizontal=c),this.nestedInstances.add(f),t.event.type.includes("touch")&&(f.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,f.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,f.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,f.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),f.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){const r=Date.now();e._lenis||(e._lenis={});const a=e._lenis;let l,c,f,h,p,_,g,m,E,M;if(r-(a.time??0)>2e3){a.time=Date.now();const L=window.getComputedStyle(e);if(a.computedStyle=L,l=["auto","overlay","scroll"].includes(L.overflowX),c=["auto","overlay","scroll"].includes(L.overflowY),p=["auto"].includes(L.overscrollBehaviorX),_=["auto"].includes(L.overscrollBehaviorY),a.hasOverflowX=l,a.hasOverflowY=c,!(l||c))return!1;g=e.scrollWidth,m=e.scrollHeight,E=e.clientWidth,M=e.clientHeight,f=g>E,h=m>M,a.isScrollableX=f,a.isScrollableY=h,a.scrollWidth=g,a.scrollHeight=m,a.clientWidth=E,a.clientHeight=M,a.hasOverscrollBehaviorX=p,a.hasOverscrollBehaviorY=_}else f=a.isScrollableX,h=a.isScrollableY,l=a.hasOverflowX,c=a.hasOverflowY,g=a.scrollWidth,m=a.scrollHeight,E=a.clientWidth,M=a.clientHeight,p=a.hasOverscrollBehaviorX,_=a.hasOverscrollBehaviorY;if(!(l&&f||c&&h))return!1;const x=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";let y,b,P,T,O,I;if(x==="horizontal")y=Math.round(e.scrollLeft),b=g-E,P=t,T=l,O=f,I=p;else if(x==="vertical")y=Math.round(e.scrollTop),b=m-M,P=n,T=c,O=h,I=_;else return!1;return!I&&(y>=b||y<=0)?!0:(P>0?y<b:y>0)&&T&&O}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?RE(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};function ps(o){if(o===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return o}function Iy(o,e){o.prototype=Object.create(e.prototype),o.prototype.constructor=o,o.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var tr={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ou={duration:.5,overwrite:!1,delay:0},Cg,Kn,fn,vr=1e8,en=1/vr,pm=Math.PI*2,FE=pm/4,OE=0,Uy=Math.sqrt,kE=Math.cos,zE=Math.sin,Wn=function(e){return typeof e=="string"},vn=function(e){return typeof e=="function"},Ms=function(e){return typeof e=="number"},Rg=function(e){return typeof e>"u"},Qr=function(e){return typeof e=="object"},Ii=function(e){return e!==!1},bg=function(){return typeof window<"u"},af=function(e){return vn(e)||Wn(e)},Fy=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ci=Array.isArray,BE=/random\([^)]+\)/g,HE=/,\s*/g,Vv=/(?:-?\.?\d|\.)+/gi,Oy=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ja=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,mp=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,ky=/[+-]=-?[.\d]+/,VE=/[^,'"\[\]\s]+/gi,GE=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,mn,Gr,mm,Pg,nr={},ad={},zy,By=function(e){return(ad=pl(e,nr))&&Bi},Ng=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},ku=function(e,t){return!t&&console.warn(e)},Hy=function(e,t){return e&&(nr[e]=t)&&ad&&(ad[e]=t)||nr},zu=function(){return 0},WE={suppressEvents:!0,isStart:!0,kill:!1},Xf={suppressEvents:!0,kill:!1},jE={suppressEvents:!0},Lg={},ao=[],gm={},Vy,$i={},gp={},Gv=30,Yf=[],Dg="",Ig=function(e){var t=e[0],n,r;if(Qr(t)||vn(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=Yf.length;r--&&!Yf[r].targetTest(t););n=Yf[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new cS(e[r],n)))||e.splice(r,1);return e},Zo=function(e){return e._gsap||Ig(xr(e))[0]._gsap},Gy=function(e,t,n){return(n=e[t])&&vn(n)?e[t]():Rg(n)&&e.getAttribute&&e.getAttribute(t)||n},Ui=function(e,t){return(e=e.split(",")).forEach(t)||e},Mn=function(e){return Math.round(e*1e5)/1e5||0},pn=function(e){return Math.round(e*1e7)/1e7||0},il=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+r:n==="-"?e-r:n==="*"?e*r:e/r},XE=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},ld=function(){var e=ao.length,t=ao.slice(0),n,r;for(gm={},ao.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Ug=function(e){return!!(e._initted||e._startAt||e.add)},Wy=function(e,t,n,r){ao.length&&!Kn&&ld(),e.render(t,n,!!(Kn&&t<0&&Ug(e))),ao.length&&!Kn&&ld()},jy=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(VE).length<2?t:Wn(e)?e.trim():e},Xy=function(e){return e},ir=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},YE=function(e){return function(t,n){for(var r in n)r in t||r==="duration"&&e||r==="ease"||(t[r]=n[r])}},pl=function(e,t){for(var n in t)e[n]=t[n];return e},Wv=function o(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Qr(t[n])?o(e[n]||(e[n]={}),t[n]):t[n]);return e},ud=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Au=function(e){var t=e.parent||mn,n=e.keyframes?YE(ci(e.keyframes)):ir;if(Ii(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},qE=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Yy=function(e,t,n,r,a){var l=e[r],c;if(a)for(c=t[a];l&&l[a]>c;)l=l._prev;return l?(t._next=l._next,l._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=l,t.parent=t._dp=e,t},wd=function(e,t,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var a=t._prev,l=t._next;a?a._next=l:e[n]===t&&(e[n]=l),l?l._prev=a:e[r]===t&&(e[r]=a),t._next=t._prev=t.parent=null},mo=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Qo=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},$E=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},_m=function(e,t,n,r){return e._startAt&&(Kn?e._startAt.revert(Xf):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},KE=function o(e){return!e||e._ts&&o(e.parent)},jv=function(e){return e._repeat?ml(e._tTime,e=e.duration()+e._rDelay)*e:0},ml=function(e,t){var n=Math.floor(e=pn(e/t));return e&&n===e?n-1:n},cd=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Td=function(e){return e._end=pn(e._start+(e._tDur/Math.abs(e._ts||e._rts||en)||0))},Ad=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=pn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Td(e),n._dirty||Qo(n,e)),e},qy=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=cd(e.rawTime(),t),(!t._dur||$u(0,t.totalDuration(),n)-t._tTime>en)&&t.render(n,!0)),Qo(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-en}},Xr=function(e,t,n,r){return t.parent&&mo(t),t._start=pn((Ms(n)?n:!n&&fd(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==mn?hr(e,n,t):e._time)+t._delay),t._end=pn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Yy(e,t,"_first","_last",e._sort?"_start":0),fd(t)||(e._recent=t),r||qy(e,t),e._ts<0&&Ad(e,e._tTime),e},$y=function(e,t){return(nr.ScrollTrigger||Ng("scrollTrigger",t))&&nr.ScrollTrigger.create(t,e)},Ky=function(e,t,n,r,a){if(Og(e,t,a),!e._initted)return 1;if(!n&&e._pt&&!Kn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Vy!==Zi.frame)return ao.push(e),e._lazy=[a,r],1},ZE=function o(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||o(t))},fd=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},QE=function(e,t,n,r){var a=e.ratio,l=t<0||!t&&(!e._start&&ZE(e)&&!(!e._initted&&fd(e))||(e._ts<0||e._dp._ts<0)&&!fd(e))?0:1,c=e._rDelay,f=0,h,p,_;if(c&&e._repeat&&(f=$u(0,e._tDur,t),p=ml(f,c),e._yoyo&&p&1&&(l=1-l),p!==ml(e._tTime,c)&&(a=1-l,e.vars.repeatRefresh&&e._initted&&e.invalidate())),l!==a||Kn||r||e._zTime===en||!t&&e._zTime){if(!e._initted&&Ky(e,t,r,n,f))return;for(_=e._zTime,e._zTime=t||(n?en:0),n||(n=t&&!_),e.ratio=l,e._from&&(l=1-l),e._time=0,e._tTime=f,h=e._pt;h;)h.r(l,h.d),h=h._next;t<0&&_m(e,t,n,!0),e._onUpdate&&!n&&Qi(e,"onUpdate"),f&&e._repeat&&!n&&e.parent&&Qi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===l&&(l&&mo(e,1),!n&&!Kn&&(Qi(e,l?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},JE=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},gl=function(e,t,n,r){var a=e._repeat,l=pn(t)||0,c=e._tTime/e._tDur;return c&&!r&&(e._time*=l/e._dur),e._dur=l,e._tDur=a?a<0?1e10:pn(l*(a+1)+e._rDelay*a):l,c>0&&!r&&Ad(e,e._tTime=e._tDur*c),e.parent&&Td(e),n||Qo(e.parent,e),e},Xv=function(e){return e instanceof Li?Qo(e):gl(e,e._dur)},ew={_start:0,endTime:zu,totalDuration:zu},hr=function o(e,t,n){var r=e.labels,a=e._recent||ew,l=e.duration()>=vr?a.endTime(!1):e._dur,c,f,h;return Wn(t)&&(isNaN(t)||t in r)?(f=t.charAt(0),h=t.substr(-1)==="%",c=t.indexOf("="),f==="<"||f===">"?(c>=0&&(t=t.replace(/=/,"")),(f==="<"?a._start:a.endTime(a._repeat>=0))+(parseFloat(t.substr(1))||0)*(h?(c<0?a:n).totalDuration()/100:1)):c<0?(t in r||(r[t]=l),r[t]):(f=parseFloat(t.charAt(c-1)+t.substr(c+1)),h&&n&&(f=f/100*(ci(n)?n[0]:n).totalDuration()),c>1?o(e,t.substr(0,c-1),n)+f:l+f)):t==null?l:+t},Cu=function(e,t,n){var r=Ms(t[1]),a=(r?2:1)+(e<2?0:1),l=t[a],c,f;if(r&&(l.duration=t[1]),l.parent=n,e){for(c=l,f=n;f&&!("immediateRender"in c);)c=f.vars.defaults||{},f=Ii(f.vars.inherit)&&f.parent;l.immediateRender=Ii(c.immediateRender),e<2?l.runBackwards=1:l.startAt=t[a-1]}return new Rn(t[0],l,t[a+1])},yo=function(e,t){return e||e===0?t(e):t},$u=function(e,t,n){return n<e?e:n>t?t:n},li=function(e,t){return!Wn(e)||!(t=GE.exec(e))?"":t[1]},tw=function(e,t,n){return yo(n,function(r){return $u(e,t,r)})},vm=[].slice,Zy=function(e,t){return e&&Qr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Qr(e[0]))&&!e.nodeType&&e!==Gr},nw=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(r){var a;return Wn(r)&&!t||Zy(r,1)?(a=n).push.apply(a,xr(r)):n.push(r)})||n},xr=function(e,t,n){return fn&&!t&&fn.selector?fn.selector(e):Wn(e)&&!n&&(mm||!_l())?vm.call((t||Pg).querySelectorAll(e),0):ci(e)?nw(e,n):Zy(e)?vm.call(e,0):e?[e]:[]},xm=function(e){return e=xr(e)[0]||ku("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return xr(t,n.querySelectorAll?n:n===e?ku("Invalid scope")||Pg.createElement("div"):e)}},Qy=function(e){return e.sort(function(){return .5-Math.random()})},Jy=function(e){if(vn(e))return e;var t=Qr(e)?e:{each:e},n=Jo(t.ease),r=t.from||0,a=parseFloat(t.base)||0,l={},c=r>0&&r<1,f=isNaN(r)||c,h=t.axis,p=r,_=r;return Wn(r)?p=_={center:.5,edges:.5,end:1}[r]||0:!c&&f&&(p=r[0],_=r[1]),function(g,m,E){var M=(E||t).length,x=l[M],y,b,P,T,O,I,L,k,C;if(!x){if(C=t.grid==="auto"?0:(t.grid||[1,vr])[1],!C){for(L=-vr;L<(L=E[C++].getBoundingClientRect().left)&&C<M;);C<M&&C--}for(x=l[M]=[],y=f?Math.min(C,M)*p-.5:r%C,b=C===vr?0:f?M*_/C-.5:r/C|0,L=0,k=vr,I=0;I<M;I++)P=I%C-y,T=b-(I/C|0),x[I]=O=h?Math.abs(h==="y"?T:P):Uy(P*P+T*T),O>L&&(L=O),O<k&&(k=O);r==="random"&&Qy(x),x.max=L-k,x.min=k,x.v=M=(parseFloat(t.amount)||parseFloat(t.each)*(C>M?M-1:h?h==="y"?M/C:C:Math.max(C,M/C))||0)*(r==="edges"?-1:1),x.b=M<0?a-M:a,x.u=li(t.amount||t.each)||0,n=n&&M<0?mw(n):n}return M=(x[g]-x.min)/x.max||0,pn(x.b+(n?n(M):M)*x.v)+x.u}},ym=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var r=pn(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(Ms(n)?0:li(n))}},eS=function(e,t){var n=ci(e),r,a;return!n&&Qr(e)&&(r=n=e.radius||vr,e.values?(e=xr(e.values),(a=!Ms(e[0]))&&(r*=r)):e=ym(e.increment)),yo(t,n?vn(e)?function(l){return a=e(l),Math.abs(a-l)<=r?a:l}:function(l){for(var c=parseFloat(a?l.x:l),f=parseFloat(a?l.y:0),h=vr,p=0,_=e.length,g,m;_--;)a?(g=e[_].x-c,m=e[_].y-f,g=g*g+m*m):g=Math.abs(e[_]-c),g<h&&(h=g,p=_);return p=!r||h<=r?e[p]:l,a||p===l||Ms(l)?p:p+li(l)}:ym(e))},tS=function(e,t,n,r){return yo(ci(e)?!t:n===!0?!!(n=0):!r,function(){return ci(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},iw=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduce(function(a,l){return l(a)},r)}},rw=function(e,t){return function(n){return e(parseFloat(n))+(t||li(n))}},sw=function(e,t,n){return iS(e,t,0,1,n)},nS=function(e,t,n){return yo(n,function(r){return e[~~t(r)]})},ow=function o(e,t,n){var r=t-e;return ci(e)?nS(e,o(0,e.length),t):yo(n,function(a){return(r+(a-e)%r)%r+e})},aw=function o(e,t,n){var r=t-e,a=r*2;return ci(e)?nS(e,o(0,e.length-1),t):yo(n,function(l){return l=(a+(l-e)%a)%a||0,e+(l>r?a-l:l)})},Bu=function(e){return e.replace(BE,function(t){var n=t.indexOf("[")+1,r=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(HE);return tS(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},iS=function(e,t,n,r,a){var l=t-e,c=r-n;return yo(a,function(f){return n+((f-e)/l*c||0)})},lw=function o(e,t,n,r){var a=isNaN(e+t)?0:function(m){return(1-m)*e+m*t};if(!a){var l=Wn(e),c={},f,h,p,_,g;if(n===!0&&(r=1)&&(n=null),l)e={p:e},t={p:t};else if(ci(e)&&!ci(t)){for(p=[],_=e.length,g=_-2,h=1;h<_;h++)p.push(o(e[h-1],e[h]));_--,a=function(E){E*=_;var M=Math.min(g,~~E);return p[M](E-M)},n=t}else r||(e=pl(ci(e)?[]:{},e));if(!p){for(f in t)Fg.call(c,e,f,"get",t[f]);a=function(E){return Bg(E,c)||(l?e.p:e)}}}return yo(n,a)},Yv=function(e,t,n){var r=e.labels,a=vr,l,c,f;for(l in r)c=r[l]-t,c<0==!!n&&c&&a>(c=Math.abs(c))&&(f=l,a=c);return f},Qi=function(e,t,n){var r=e.vars,a=r[t],l=fn,c=e._ctx,f,h,p;if(a)return f=r[t+"Params"],h=r.callbackScope||e,n&&ao.length&&ld(),c&&(fn=c),p=f?a.apply(h,f):a.call(h),fn=l,p},_u=function(e){return mo(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Kn),e.progress()<1&&Qi(e,"onInterrupt"),e},el,rS=[],sS=function(e){if(e)if(e=!e.name&&e.default||e,bg()||e.headless){var t=e.name,n=vn(e),r=t&&!n&&e.init?function(){this._props=[]}:e,a={init:zu,render:Bg,add:Fg,kill:Tw,modifier:ww,rawVars:0},l={targetTest:0,get:0,getSetter:zg,aliases:{},register:0};if(_l(),e!==r){if($i[t])return;ir(r,ir(ud(e,a),l)),pl(r.prototype,pl(a,ud(e,l))),$i[r.prop=t]=r,e.targetTest&&(Yf.push(r),Lg[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Hy(t,r),e.register&&e.register(Bi,r,Fi)}else rS.push(e)},nn=255,vu={aqua:[0,nn,nn],lime:[0,nn,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,nn],navy:[0,0,128],white:[nn,nn,nn],olive:[128,128,0],yellow:[nn,nn,0],orange:[nn,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[nn,0,0],pink:[nn,192,203],cyan:[0,nn,nn],transparent:[nn,nn,nn,0]},_p=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*nn+.5|0},oS=function(e,t,n){var r=e?Ms(e)?[e>>16,e>>8&nn,e&nn]:0:vu.black,a,l,c,f,h,p,_,g,m,E;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),vu[e])r=vu[e];else if(e.charAt(0)==="#"){if(e.length<6&&(a=e.charAt(1),l=e.charAt(2),c=e.charAt(3),e="#"+a+a+l+l+c+c+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&nn,r&nn,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&nn,e&nn]}else if(e.substr(0,3)==="hsl"){if(r=E=e.match(Vv),!t)f=+r[0]%360/360,h=+r[1]/100,p=+r[2]/100,l=p<=.5?p*(h+1):p+h-p*h,a=p*2-l,r.length>3&&(r[3]*=1),r[0]=_p(f+1/3,a,l),r[1]=_p(f,a,l),r[2]=_p(f-1/3,a,l);else if(~e.indexOf("="))return r=e.match(Oy),n&&r.length<4&&(r[3]=1),r}else r=e.match(Vv)||vu.transparent;r=r.map(Number)}return t&&!E&&(a=r[0]/nn,l=r[1]/nn,c=r[2]/nn,_=Math.max(a,l,c),g=Math.min(a,l,c),p=(_+g)/2,_===g?f=h=0:(m=_-g,h=p>.5?m/(2-_-g):m/(_+g),f=_===a?(l-c)/m+(l<c?6:0):_===l?(c-a)/m+2:(a-l)/m+4,f*=60),r[0]=~~(f+.5),r[1]=~~(h*100+.5),r[2]=~~(p*100+.5)),n&&r.length<4&&(r[3]=1),r},aS=function(e){var t=[],n=[],r=-1;return e.split(lo).forEach(function(a){var l=a.match(Ja)||[];t.push.apply(t,l),n.push(r+=l.length+1)}),t.c=n,t},qv=function(e,t,n){var r="",a=(e+r).match(lo),l=t?"hsla(":"rgba(",c=0,f,h,p,_;if(!a)return e;if(a=a.map(function(g){return(g=oS(g,t,1))&&l+(t?g[0]+","+g[1]+"%,"+g[2]+"%,"+g[3]:g.join(","))+")"}),n&&(p=aS(e),f=n.c,f.join(r)!==p.c.join(r)))for(h=e.replace(lo,"1").split(Ja),_=h.length-1;c<_;c++)r+=h[c]+(~f.indexOf(c)?a.shift()||l+"0,0,0,0)":(p.length?p:a.length?a:n).shift());if(!h)for(h=e.split(lo),_=h.length-1;c<_;c++)r+=h[c]+a[c];return r+h[_]},lo=(function(){var o="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in vu)o+="|"+e+"\\b";return new RegExp(o+")","gi")})(),uw=/hsl[a]?\(/,lS=function(e){var t=e.join(" "),n;if(lo.lastIndex=0,lo.test(t))return n=uw.test(t),e[1]=qv(e[1],n),e[0]=qv(e[0],n,aS(e[1])),!0},Hu,Zi=(function(){var o=Date.now,e=500,t=33,n=o(),r=n,a=1e3/240,l=a,c=[],f,h,p,_,g,m,E=function M(x){var y=o()-r,b=x===!0,P,T,O,I;if((y>e||y<0)&&(n+=y-t),r+=y,O=r-n,P=O-l,(P>0||b)&&(I=++_.frame,g=O-_.time*1e3,_.time=O=O/1e3,l+=P+(P>=a?0:a-P),T=1),b||(f=h(M)),T)for(m=0;m<c.length;m++)c[m](O,g,I,x)};return _={time:0,frame:0,tick:function(){E(!0)},deltaRatio:function(x){return g/(1e3/(x||60))},wake:function(){zy&&(!mm&&bg()&&(Gr=mm=window,Pg=Gr.document||{},nr.gsap=Bi,(Gr.gsapVersions||(Gr.gsapVersions=[])).push(Bi.version),By(ad||Gr.GreenSockGlobals||!Gr.gsap&&Gr||{}),rS.forEach(sS)),p=typeof requestAnimationFrame<"u"&&requestAnimationFrame,f&&_.sleep(),h=p||function(x){return setTimeout(x,l-_.time*1e3+1|0)},Hu=1,E(2))},sleep:function(){(p?cancelAnimationFrame:clearTimeout)(f),Hu=0,h=zu},lagSmoothing:function(x,y){e=x||1/0,t=Math.min(y||33,e)},fps:function(x){a=1e3/(x||240),l=_.time*1e3+a},add:function(x,y,b){var P=y?function(T,O,I,L){x(T,O,I,L),_.remove(P)}:x;return _.remove(x),c[b?"unshift":"push"](P),_l(),P},remove:function(x,y){~(y=c.indexOf(x))&&c.splice(y,1)&&m>=y&&m--},_listeners:c},_})(),_l=function(){return!Hu&&Zi.wake()},Ot={},cw=/^[\d.\-M][\d.\-,\s]/,fw=/["']/g,dw=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),r=n[0],a=1,l=n.length,c,f,h;a<l;a++)f=n[a],c=a!==l-1?f.lastIndexOf(","):f.length,h=f.substr(0,c),t[r]=isNaN(h)?h.replace(fw,"").trim():+h,r=f.substr(c+1).trim();return t},hw=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<n?e.indexOf(")",n+1):n)},pw=function(e){var t=(e+"").split("("),n=Ot[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[dw(t[1])]:hw(e).split(",").map(jy)):Ot._CE&&cw.test(e)?Ot._CE("",e):n},mw=function(e){return function(t){return 1-e(1-t)}},Jo=function(e,t){return e&&(vn(e)?e:Ot[e]||pw(e))||t},ca=function(e,t,n,r){n===void 0&&(n=function(f){return 1-t(1-f)}),r===void 0&&(r=function(f){return f<.5?t(f*2)/2:1-t((1-f)*2)/2});var a={easeIn:t,easeOut:n,easeInOut:r},l;return Ui(e,function(c){Ot[c]=nr[c]=a,Ot[l=c.toLowerCase()]=n;for(var f in a)Ot[l+(f==="easeIn"?".in":f==="easeOut"?".out":".inOut")]=Ot[c+"."+f]=a[f]}),a},uS=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},vp=function o(e,t,n){var r=t>=1?t:1,a=(n||(e?.3:.45))/(t<1?t:1),l=a/pm*(Math.asin(1/r)||0),c=function(p){return p===1?1:r*Math.pow(2,-10*p)*zE((p-l)*a)+1},f=e==="out"?c:e==="in"?function(h){return 1-c(1-h)}:uS(c);return a=pm/a,f.config=function(h,p){return o(e,h,p)},f},xp=function o(e,t){t===void 0&&(t=1.70158);var n=function(l){return l?--l*l*((t+1)*l+t)+1:0},r=e==="out"?n:e==="in"?function(a){return 1-n(1-a)}:uS(n);return r.config=function(a){return o(e,a)},r};Ui("Linear,Quad,Cubic,Quart,Quint,Strong",function(o,e){var t=e<5?e+1:e;ca(o+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Ot.Linear.easeNone=Ot.none=Ot.Linear.easeIn;ca("Elastic",vp("in"),vp("out"),vp());(function(o,e){var t=1/e,n=2*t,r=2.5*t,a=function(c){return c<t?o*c*c:c<n?o*Math.pow(c-1.5/e,2)+.75:c<r?o*(c-=2.25/e)*c+.9375:o*Math.pow(c-2.625/e,2)+.984375};ca("Bounce",function(l){return 1-a(1-l)},a)})(7.5625,2.75);ca("Expo",function(o){return Math.pow(2,10*(o-1))*o+o*o*o*o*o*o*(1-o)});ca("Circ",function(o){return-(Uy(1-o*o)-1)});ca("Sine",function(o){return o===1?1:-kE(o*FE)+1});ca("Back",xp("in"),xp("out"),xp());Ot.SteppedEase=Ot.steps=nr.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+(t?0:1),a=t?1:0,l=1-en;return function(c){return((r*$u(0,l,c)|0)+a)*n}}};Ou.ease=Ot["quad.out"];Ui("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(o){return Dg+=o+","+o+"Params,"});var cS=function(e,t){this.id=OE++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Gy,this.set=t?t.getSetter:zg},Vu=(function(){function o(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,gl(this,+t.duration,1,1),this.data=t.data,fn&&(this._ctx=fn,fn.data.push(this)),Hu||Zi.wake()}var e=o.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,gl(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,r){if(_l(),!arguments.length)return this._tTime;var a=this._dp;if(a&&a.smoothChildTiming&&this._ts){for(Ad(this,n),!a._dp||a.parent||qy(a,this);a&&a.parent;)a.parent._time!==a._start+(a._ts>=0?a._tTime/a._ts:(a.totalDuration()-a._tTime)/-a._ts)&&a.totalTime(a._tTime,!0),a=a.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Xr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===en||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Wy(this,n,r)),this},e.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+jv(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},e.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+jv(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,r){var a=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*a,r):this._repeat?ml(this._tTime,a)+1:1},e.timeScale=function(n,r){if(!arguments.length)return this._rts===-en?0:this._rts;if(this._rts===n)return this;var a=this.parent&&this._ts?cd(this.parent._time,this):this._tTime,l=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-en?0:this._rts;var c=this.totalDuration();return(l!==this._rts<0||a>0&&a<c)&&this.totalTime($u(-Math.abs(this._delay),c,a),r!==!1),Td(this),$E(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{_l(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,a=this.progress()===1&&Math.abs(this._zTime)!==en,l;if(a)for(this._tTime-=en,l=this._first;l;){if(!l._dur&&l._zTime<0&&l._ts&&l._start<=r+en){a=!1;break}l=l._next}this.totalTime(r,a)}return this},e.startTime=function(n){if(arguments.length){this._start=pn(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Xr(r,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Ii(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?cd(r.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=jE);var r=Kn;return Kn=n,Ug(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Kn=r,this},e.globalTime=function(n){for(var r=this,a=arguments.length?n:r.rawTime();r;)a=r._start+a/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):a},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Xv(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,Xv(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,r){return this.totalTime(hr(this,n),Ii(r))},e.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,Ii(r)),this._dur||(this._zTime=-en),this},e.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},e.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-en:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-en,this},e.isActive=function(){var n=this.parent||this._dp,r=this._start,a;return!!(!n||this._ts&&this._initted&&n.isActive()&&(a=n.rawTime(!0))>=r&&a<this.endTime(!0)-en)},e.eventCallback=function(n,r,a){var l=this.vars;return arguments.length>1?(r?(l[n]=r,a&&(l[n+"Params"]=a),n==="onUpdate"&&(this._onUpdate=r)):delete l[n],this):l[n]},e.then=function(n){var r=this,a=r._prom;return new Promise(function(l){var c=vn(n)?n:Xy,f=function(){var p=r.then;r.then=null,a&&a(),vn(c)&&(c=c(r))&&(c.then||c===r)&&(r.then=p),l(c),r.then=p};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?f():r._prom=f})},e.kill=function(){_u(this)},o})();ir(Vu.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-en,_prom:0,_ps:!1,_rts:1});var Li=(function(o){Iy(e,o);function e(n,r){var a;return n===void 0&&(n={}),a=o.call(this,n)||this,a.labels={},a.smoothChildTiming=!!n.smoothChildTiming,a.autoRemoveChildren=!!n.autoRemoveChildren,a._sort=Ii(n.sortChildren),mn&&Xr(n.parent||mn,ps(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),n.scrollTrigger&&$y(ps(a),n.scrollTrigger),a}var t=e.prototype;return t.to=function(r,a,l){return Cu(0,arguments,this),this},t.from=function(r,a,l){return Cu(1,arguments,this),this},t.fromTo=function(r,a,l,c){return Cu(2,arguments,this),this},t.set=function(r,a,l){return a.duration=0,a.parent=this,Au(a).repeatDelay||(a.repeat=0),a.immediateRender=!!a.immediateRender,new Rn(r,a,hr(this,l),1),this},t.call=function(r,a,l){return Xr(this,Rn.delayedCall(0,r,a),l)},t.staggerTo=function(r,a,l,c,f,h,p){return l.duration=a,l.stagger=l.stagger||c,l.onComplete=h,l.onCompleteParams=p,l.parent=this,new Rn(r,l,hr(this,f)),this},t.staggerFrom=function(r,a,l,c,f,h,p){return l.runBackwards=1,Au(l).immediateRender=Ii(l.immediateRender),this.staggerTo(r,a,l,c,f,h,p)},t.staggerFromTo=function(r,a,l,c,f,h,p,_){return c.startAt=l,Au(c).immediateRender=Ii(c.immediateRender),this.staggerTo(r,a,c,f,h,p,_)},t.render=function(r,a,l){var c=this._time,f=this._dirty?this.totalDuration():this._tDur,h=this._dur,p=r<=0?0:pn(r),_=this._zTime<0!=r<0&&(this._initted||!h),g,m,E,M,x,y,b,P,T,O,I,L;if(this!==mn&&p>f&&r>=0&&(p=f),p!==this._tTime||l||_){if(c!==this._time&&h&&(p+=this._time-c,r+=this._time-c),g=p,T=this._start,P=this._ts,y=!P,_&&(h||(c=this._zTime),(r||!a)&&(this._zTime=r)),this._repeat){if(I=this._yoyo,x=h+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(x*100+r,a,l);if(g=pn(p%x),p===f?(M=this._repeat,g=h):(O=pn(p/x),M=~~O,M&&M===O&&(g=h,M--),g>h&&(g=h)),O=ml(this._tTime,x),!c&&this._tTime&&O!==M&&this._tTime-O*x-this._dur<=0&&(O=M),I&&M&1&&(g=h-g,L=1),M!==O&&!this._lock){var k=I&&O&1,C=k===(I&&M&1);if(M<O&&(k=!k),c=k?0:p%h?h:p,this._lock=1,this.render(c||(L?0:pn(M*x)),a,!h)._lock=0,this._tTime=p,!a&&this.parent&&Qi(this,"onRepeat"),this.vars.repeatRefresh&&!L&&(this.invalidate()._lock=1,O=M),c&&c!==this._time||y!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(h=this._dur,f=this._tDur,C&&(this._lock=2,c=k?h:-1e-4,this.render(c,!0),this.vars.repeatRefresh&&!L&&this.invalidate()),this._lock=0,!this._ts&&!y)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(b=JE(this,pn(c),pn(g)),b&&(p-=g-(g=b._start))),this._tTime=p,this._time=g,this._act=!!P,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,c=0),!c&&p&&h&&!a&&!O&&(Qi(this,"onStart"),this._tTime!==p))return this;if(g>=c&&r>=0)for(m=this._first;m;){if(E=m._next,(m._act||g>=m._start)&&m._ts&&b!==m){if(m.parent!==this)return this.render(r,a,l);if(m.render(m._ts>0?(g-m._start)*m._ts:(m._dirty?m.totalDuration():m._tDur)+(g-m._start)*m._ts,a,l),g!==this._time||!this._ts&&!y){b=0,E&&(p+=this._zTime=-en);break}}m=E}else{m=this._last;for(var A=r<0?r:g;m;){if(E=m._prev,(m._act||A<=m._end)&&m._ts&&b!==m){if(m.parent!==this)return this.render(r,a,l);if(m.render(m._ts>0?(A-m._start)*m._ts:(m._dirty?m.totalDuration():m._tDur)+(A-m._start)*m._ts,a,l||Kn&&Ug(m)),g!==this._time||!this._ts&&!y){b=0,E&&(p+=this._zTime=A?-en:en);break}}m=E}}if(b&&!a&&(this.pause(),b.render(g>=c?0:-en)._zTime=g>=c?1:-1,this._ts))return this._start=T,Td(this),this.render(r,a,l);this._onUpdate&&!a&&Qi(this,"onUpdate",!0),(p===f&&this._tTime>=this.totalDuration()||!p&&c)&&(T===this._start||Math.abs(P)!==Math.abs(this._ts))&&(this._lock||((r||!h)&&(p===f&&this._ts>0||!p&&this._ts<0)&&mo(this,1),!a&&!(r<0&&!c)&&(p||c||!f)&&(Qi(this,p===f&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(p<f&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,a){var l=this;if(Ms(a)||(a=hr(this,a,r)),!(r instanceof Vu)){if(ci(r))return r.forEach(function(c){return l.add(c,a)}),this;if(Wn(r))return this.addLabel(r,a);if(vn(r))r=Rn.delayedCall(0,r);else return this}return this!==r?Xr(this,r,a):this},t.getChildren=function(r,a,l,c){r===void 0&&(r=!0),a===void 0&&(a=!0),l===void 0&&(l=!0),c===void 0&&(c=-vr);for(var f=[],h=this._first;h;)h._start>=c&&(h instanceof Rn?a&&f.push(h):(l&&f.push(h),r&&f.push.apply(f,h.getChildren(!0,a,l)))),h=h._next;return f},t.getById=function(r){for(var a=this.getChildren(1,1,1),l=a.length;l--;)if(a[l].vars.id===r)return a[l]},t.remove=function(r){return Wn(r)?this.removeLabel(r):vn(r)?this.killTweensOf(r):(r.parent===this&&wd(this,r),r===this._recent&&(this._recent=this._last),Qo(this))},t.totalTime=function(r,a){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=pn(Zi.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),o.prototype.totalTime.call(this,r,a),this._forcing=0,this):this._tTime},t.addLabel=function(r,a){return this.labels[r]=hr(this,a),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,a,l){var c=Rn.delayedCall(0,a||zu,l);return c.data="isPause",this._hasPause=1,Xr(this,c,hr(this,r))},t.removePause=function(r){var a=this._first;for(r=hr(this,r);a;)a._start===r&&a.data==="isPause"&&mo(a),a=a._next},t.killTweensOf=function(r,a,l){for(var c=this.getTweensOf(r,l),f=c.length;f--;)no!==c[f]&&c[f].kill(r,a);return this},t.getTweensOf=function(r,a){for(var l=[],c=xr(r),f=this._first,h=Ms(a),p;f;)f instanceof Rn?XE(f._targets,c)&&(h?(!no||f._initted&&f._ts)&&f.globalTime(0)<=a&&f.globalTime(f.totalDuration())>a:!a||f.isActive())&&l.push(f):(p=f.getTweensOf(c,a)).length&&l.push.apply(l,p),f=f._next;return l},t.tweenTo=function(r,a){a=a||{};var l=this,c=hr(l,r),f=a,h=f.startAt,p=f.onStart,_=f.onStartParams,g=f.immediateRender,m,E=Rn.to(l,ir({ease:a.ease||"none",lazy:!1,immediateRender:!1,time:c,overwrite:"auto",duration:a.duration||Math.abs((c-(h&&"time"in h?h.time:l._time))/l.timeScale())||en,onStart:function(){if(l.pause(),!m){var x=a.duration||Math.abs((c-(h&&"time"in h?h.time:l._time))/l.timeScale());E._dur!==x&&gl(E,x,0,1).render(E._time,!0,!0),m=1}p&&p.apply(E,_||[])}},a));return g?E.render(0):E},t.tweenFromTo=function(r,a,l){return this.tweenTo(a,ir({startAt:{time:hr(this,r)}},l))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),Yv(this,hr(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),Yv(this,hr(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+en)},t.shiftChildren=function(r,a,l){l===void 0&&(l=0);var c=this._first,f=this.labels,h;for(r=pn(r);c;)c._start>=l&&(c._start+=r,c._end+=r),c=c._next;if(a)for(h in f)f[h]>=l&&(f[h]+=r);return Qo(this)},t.invalidate=function(r){var a=this._first;for(this._lock=0;a;)a.invalidate(r),a=a._next;return o.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var a=this._first,l;a;)l=a._next,this.remove(a),a=l;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Qo(this)},t.totalDuration=function(r){var a=0,l=this,c=l._last,f=vr,h,p,_;if(arguments.length)return l.timeScale((l._repeat<0?l.duration():l.totalDuration())/(l.reversed()?-r:r));if(l._dirty){for(_=l.parent;c;)h=c._prev,c._dirty&&c.totalDuration(),p=c._start,p>f&&l._sort&&c._ts&&!l._lock?(l._lock=1,Xr(l,c,p-c._delay,1)._lock=0):f=p,p<0&&c._ts&&(a-=p,(!_&&!l._dp||_&&_.smoothChildTiming)&&(l._start+=pn(p/l._ts),l._time-=p,l._tTime-=p),l.shiftChildren(-p,!1,-1/0),f=0),c._end>a&&c._ts&&(a=c._end),c=h;gl(l,l===mn&&l._time>a?l._time:a,1,1),l._dirty=0}return l._tDur},e.updateRoot=function(r){if(mn._ts&&(Wy(mn,cd(r,mn)),Vy=Zi.frame),Zi.frame>=Gv){Gv+=tr.autoSleep||120;var a=mn._first;if((!a||!a._ts)&&tr.autoSleep&&Zi._listeners.length<2){for(;a&&!a._ts;)a=a._next;a||Zi.sleep()}}},e})(Vu);ir(Li.prototype,{_lock:0,_hasPause:0,_forcing:0});var gw=function(e,t,n,r,a,l,c){var f=new Fi(this._pt,e,t,0,1,mS,null,a),h=0,p=0,_,g,m,E,M,x,y,b;for(f.b=n,f.e=r,n+="",r+="",(y=~r.indexOf("random("))&&(r=Bu(r)),l&&(b=[n,r],l(b,e,t),n=b[0],r=b[1]),g=n.match(mp)||[];_=mp.exec(r);)E=_[0],M=r.substring(h,_.index),m?m=(m+1)%5:M.substr(-5)==="rgba("&&(m=1),E!==g[p++]&&(x=parseFloat(g[p-1])||0,f._pt={_next:f._pt,p:M||p===1?M:",",s:x,c:E.charAt(1)==="="?il(x,E)-x:parseFloat(E)-x,m:m&&m<4?Math.round:0},h=mp.lastIndex);return f.c=h<r.length?r.substring(h,r.length):"",f.fp=c,(ky.test(r)||y)&&(f.e=0),this._pt=f,f},Fg=function(e,t,n,r,a,l,c,f,h,p){vn(r)&&(r=r(a||0,e,l));var _=e[t],g=n!=="get"?n:vn(_)?h?e[t.indexOf("set")||!vn(e["get"+t.substr(3)])?t:"get"+t.substr(3)](h):e[t]():_,m=vn(_)?h?Sw:hS:kg,E;if(Wn(r)&&(~r.indexOf("random(")&&(r=Bu(r)),r.charAt(1)==="="&&(E=il(g,r)+(li(g)||0),(E||E===0)&&(r=E))),!p||g!==r||Sm)return!isNaN(g*r)&&r!==""?(E=new Fi(this._pt,e,t,+g||0,r-(g||0),typeof _=="boolean"?Ew:pS,0,m),h&&(E.fp=h),c&&E.modifier(c,this,e),this._pt=E):(!_&&!(t in e)&&Ng(t,r),gw.call(this,e,t,g,r,m,f||tr.stringFilter,h))},_w=function(e,t,n,r,a){if(vn(e)&&(e=Ru(e,a,t,n,r)),!Qr(e)||e.style&&e.nodeType||ci(e)||Fy(e))return Wn(e)?Ru(e,a,t,n,r):e;var l={},c;for(c in e)l[c]=Ru(e[c],a,t,n,r);return l},fS=function(e,t,n,r,a,l){var c,f,h,p;if($i[e]&&(c=new $i[e]).init(a,c.rawVars?t[e]:_w(t[e],r,a,l,n),n,r,l)!==!1&&(n._pt=f=new Fi(n._pt,a,e,0,1,c.render,c,0,c.priority),n!==el))for(h=n._ptLookup[n._targets.indexOf(a)],p=c._props.length;p--;)h[c._props[p]]=f;return c},no,Sm,Og=function o(e,t,n){var r=e.vars,a=r.ease,l=r.startAt,c=r.immediateRender,f=r.lazy,h=r.onUpdate,p=r.runBackwards,_=r.yoyoEase,g=r.keyframes,m=r.autoRevert,E=e._dur,M=e._startAt,x=e._targets,y=e.parent,b=y&&y.data==="nested"?y.vars.targets:x,P=e._overwrite==="auto"&&!Cg,T=e.timeline,O=r.easeReverse||_,I,L,k,C,A,H,Y,K,se,ce,ne,Z,V;if(T&&(!g||!a)&&(a="none"),e._ease=Jo(a,Ou.ease),e._rEase=O&&(Jo(O)||e._ease),e._from=!T&&!!r.runBackwards,e._from&&(e.ratio=1),!T||g&&!r.stagger){if(K=x[0]?Zo(x[0]).harness:0,Z=K&&r[K.prop],I=ud(r,Lg),M&&(M._zTime<0&&M.progress(1),t<0&&p&&c&&!m?M.render(-1,!0):M.revert(p&&E?Xf:WE),M._lazy=0),l){if(mo(e._startAt=Rn.set(x,ir({data:"isStart",overwrite:!1,parent:y,immediateRender:!0,lazy:!M&&Ii(f),startAt:null,delay:0,onUpdate:h&&function(){return Qi(e,"onUpdate")},stagger:0},l))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Kn||!c&&!m)&&e._startAt.revert(Xf),c&&E&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(p&&E&&!M){if(t&&(c=!1),k=ir({overwrite:!1,data:"isFromStart",lazy:c&&!M&&Ii(f),immediateRender:c,stagger:0,parent:y},I),Z&&(k[K.prop]=Z),mo(e._startAt=Rn.set(x,k)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Kn?e._startAt.revert(Xf):e._startAt.render(-1,!0)),e._zTime=t,!c)o(e._startAt,en,en);else if(!t)return}for(e._pt=e._ptCache=0,f=E&&Ii(f)||f&&!E,L=0;L<x.length;L++){if(A=x[L],Y=A._gsap||Ig(x)[L]._gsap,e._ptLookup[L]=ce={},gm[Y.id]&&ao.length&&ld(),ne=b===x?L:b.indexOf(A),K&&(se=new K).init(A,Z||I,e,ne,b)!==!1&&(e._pt=C=new Fi(e._pt,A,se.name,0,1,se.render,se,0,se.priority),se._props.forEach(function(ue){ce[ue]=C}),se.priority&&(H=1)),!K||Z)for(k in I)$i[k]&&(se=fS(k,I,e,ne,A,b))?se.priority&&(H=1):ce[k]=C=Fg.call(e,A,k,"get",I[k],ne,b,0,r.stringFilter);e._op&&e._op[L]&&e.kill(A,e._op[L]),P&&e._pt&&(no=e,mn.killTweensOf(A,ce,e.globalTime(t)),V=!e.parent,no=0),e._pt&&f&&(gm[Y.id]=1)}H&&gS(e),e._onInit&&e._onInit(e)}e._onUpdate=h,e._initted=(!e._op||e._pt)&&!V,g&&t<=0&&T.render(vr,!0,!0)},vw=function(e,t,n,r,a,l,c,f){var h=(e._pt&&e._ptCache||(e._ptCache={}))[t],p,_,g,m;if(!h)for(h=e._ptCache[t]=[],g=e._ptLookup,m=e._targets.length;m--;){if(p=g[m][t],p&&p.d&&p.d._pt)for(p=p.d._pt;p&&p.p!==t&&p.fp!==t;)p=p._next;if(!p)return Sm=1,e.vars[t]="+=0",Og(e,c),Sm=0,f?ku(t+" not eligible for reset. Try splitting into individual properties"):1;h.push(p)}for(m=h.length;m--;)_=h[m],p=_._pt||_,p.s=(r||r===0)&&!a?r:p.s+(r||0)+l*p.c,p.c=n-p.s,_.e&&(_.e=Mn(n)+li(_.e)),_.b&&(_.b=p.s+li(_.b))},xw=function(e,t){var n=e[0]?Zo(e[0]).harness:0,r=n&&n.aliases,a,l,c,f;if(!r)return t;a=pl({},t);for(l in r)if(l in a)for(f=r[l].split(","),c=f.length;c--;)a[f[c]]=a[l];return a},yw=function(e,t,n,r){var a=t.ease||r||"power1.inOut",l,c;if(ci(t))c=n[e]||(n[e]=[]),t.forEach(function(f,h){return c.push({t:h/(t.length-1)*100,v:f,e:a})});else for(l in t)c=n[l]||(n[l]=[]),l==="ease"||c.push({t:parseFloat(e),v:t[l],e:a})},Ru=function(e,t,n,r,a){return vn(e)?e.call(t,n,r,a):Wn(e)&&~e.indexOf("random(")?Bu(e):e},dd=Dg+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",dS={};Ui(dd+",id,stagger,delay,duration,paused,scrollTrigger",function(o){return dS[o]=1});dd=dd.split(",");var Rn=(function(o){Iy(e,o);function e(n,r,a,l){var c;typeof r=="number"&&(a.duration=r,r=a,a=null),c=o.call(this,l?r:Au(r))||this;var f=c.vars,h=f.duration,p=f.delay,_=f.immediateRender,g=f.stagger,m=f.overwrite,E=f.keyframes,M=f.defaults,x=f.scrollTrigger,y=r.parent||mn,b=(ci(n)||Fy(n)?Ms(n[0]):"length"in r)?[n]:xr(n),P,T,O,I,L,k,C,A;if(c._targets=b.length?Ig(b):ku("GSAP target "+n+" not found. https://gsap.com",!tr.nullTargetWarn)||[],c._ptLookup=[],c._overwrite=m,E||g||af(h)||af(p)){r=c.vars;var H=r.easeReverse||r.yoyoEase;if(P=c.timeline=new Li({data:"nested",defaults:M||{},targets:y&&y.data==="nested"?y.vars.targets:b}),P.kill(),P.parent=P._dp=ps(c),P._start=0,g||af(h)||af(p)){if(I=b.length,C=g&&Jy(g),Qr(g))for(L in g)~dd.indexOf(L)&&(A||(A={}),A[L]=g[L]);for(T=0;T<I;T++)O=ud(r,dS),O.stagger=0,H&&(O.easeReverse=H),A&&pl(O,A),k=b[T],O.duration=+Ru(h,ps(c),T,k,b),O.delay=(+Ru(p,ps(c),T,k,b)||0)-c._delay,!g&&I===1&&O.delay&&(c._delay=p=O.delay,c._start+=p,O.delay=0),P.to(k,O,C?C(T,k,b):0),P._ease=Ot.none;P.duration()?h=p=0:c.timeline=0}else if(E){Au(ir(P.vars.defaults,{ease:"none"})),P._ease=Jo(E.ease||r.ease||"none");var Y=0,K,se,ce;if(ci(E))E.forEach(function(ne){return P.to(b,ne,">")}),P.duration();else{O={};for(L in E)L==="ease"||L==="easeEach"||yw(L,E[L],O,E.easeEach);for(L in O)for(K=O[L].sort(function(ne,Z){return ne.t-Z.t}),Y=0,T=0;T<K.length;T++)se=K[T],ce={ease:se.e,duration:(se.t-(T?K[T-1].t:0))/100*h},ce[L]=se.v,P.to(b,ce,Y),Y+=ce.duration;P.duration()<h&&P.to({},{duration:h-P.duration()})}}h||c.duration(h=P.duration())}else c.timeline=0;return m===!0&&!Cg&&(no=ps(c),mn.killTweensOf(b),no=0),Xr(y,ps(c),a),r.reversed&&c.reverse(),r.paused&&c.paused(!0),(_||!h&&!E&&c._start===pn(y._time)&&Ii(_)&&KE(ps(c))&&y.data!=="nested")&&(c._tTime=-en,c.render(Math.max(0,-p)||0)),x&&$y(ps(c),x),c}var t=e.prototype;return t.render=function(r,a,l){var c=this._time,f=this._tDur,h=this._dur,p=r<0,_=r>f-en&&!p?f:r<en?0:r,g,m,E,M,x,y,b,P;if(!h)QE(this,r,a,l);else if(_!==this._tTime||!r||l||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==p||this._lazy){if(g=_,P=this.timeline,this._repeat){if(M=h+this._rDelay,this._repeat<-1&&p)return this.totalTime(M*100+r,a,l);if(g=pn(_%M),_===f?(E=this._repeat,g=h):(x=pn(_/M),E=~~x,E&&E===x?(g=h,E--):g>h&&(g=h)),y=this._yoyo&&E&1,y&&(g=h-g),x=ml(this._tTime,M),g===c&&!l&&this._initted&&E===x)return this._tTime=_,this;E!==x&&this.vars.repeatRefresh&&!y&&!this._lock&&g!==M&&this._initted&&(this._lock=l=1,this.render(pn(M*E),!0).invalidate()._lock=0)}if(!this._initted){if(Ky(this,p?r:g,l,a,_))return this._tTime=0,this;if(c!==this._time&&!(l&&this.vars.repeatRefresh&&E!==x))return this;if(h!==this._dur)return this.render(r,a,l)}if(this._rEase){var T=g<c;if(T!==this._inv){var O=T?c:h-c;this._inv=T,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=c,this._invRecip=O?(T?-1:1)/O:0,this._invScale=T?-this.ratio:1-this.ratio,this._invEase=T?this._rEase:this._ease}this.ratio=b=this._invRatio+this._invScale*this._invEase((g-this._invTime)*this._invRecip)}else this.ratio=b=this._ease(g/h);if(this._from&&(this.ratio=b=1-b),this._tTime=_,this._time=g,!this._act&&this._ts&&(this._act=1,this._lazy=0),!c&&_&&!a&&!x&&(Qi(this,"onStart"),this._tTime!==_))return this;for(m=this._pt;m;)m.r(b,m.d),m=m._next;P&&P.render(r<0?r:P._dur*P._ease(g/this._dur),a,l)||this._startAt&&(this._zTime=r),this._onUpdate&&!a&&(p&&_m(this,r,a,l),Qi(this,"onUpdate")),this._repeat&&E!==x&&this.vars.onRepeat&&!a&&this.parent&&Qi(this,"onRepeat"),(_===this._tDur||!_)&&this._tTime===_&&(p&&!this._onUpdate&&_m(this,r,!0,!0),(r||!h)&&(_===this._tDur&&this._ts>0||!_&&this._ts<0)&&mo(this,1),!a&&!(p&&!c)&&(_||c||y)&&(Qi(this,_===f?"onComplete":"onReverseComplete",!0),this._prom&&!(_<f&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),o.prototype.invalidate.call(this,r)},t.resetTo=function(r,a,l,c,f){Hu||Zi.wake(),this._ts||this.play();var h=Math.min(this._dur,(this._dp._time-this._start)*this._ts),p;return this._initted||Og(this,h),p=this._ease(h/this._dur),vw(this,r,a,l,c,p,h,f)?this.resetTo(r,a,l,c,1):(Ad(this,0),this.parent||Yy(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,a){if(a===void 0&&(a="all"),!r&&(!a||a==="all"))return this._lazy=this._pt=0,this.parent?_u(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Kn),this;if(this.timeline){var l=this.timeline.totalDuration();return this.timeline.killTweensOf(r,a,no&&no.vars.overwrite!==!0)._first||_u(this),this.parent&&l!==this.timeline.totalDuration()&&gl(this,this._dur*this.timeline._tDur/l,0,1),this}var c=this._targets,f=r?xr(r):c,h=this._ptLookup,p=this._pt,_,g,m,E,M,x,y;if((!a||a==="all")&&qE(c,f))return a==="all"&&(this._pt=0),_u(this);for(_=this._op=this._op||[],a!=="all"&&(Wn(a)&&(M={},Ui(a,function(b){return M[b]=1}),a=M),a=xw(c,a)),y=c.length;y--;)if(~f.indexOf(c[y])){g=h[y],a==="all"?(_[y]=a,E=g,m={}):(m=_[y]=_[y]||{},E=a);for(M in E)x=g&&g[M],x&&((!("kill"in x.d)||x.d.kill(M)===!0)&&wd(this,x,"_pt"),delete g[M]),m!=="all"&&(m[M]=1)}return this._initted&&!this._pt&&p&&_u(this),this},e.to=function(r,a){return new e(r,a,arguments[2])},e.from=function(r,a){return Cu(1,arguments)},e.delayedCall=function(r,a,l,c){return new e(a,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:a,onReverseComplete:a,onCompleteParams:l,onReverseCompleteParams:l,callbackScope:c})},e.fromTo=function(r,a,l){return Cu(2,arguments)},e.set=function(r,a){return a.duration=0,a.repeatDelay||(a.repeat=0),new e(r,a)},e.killTweensOf=function(r,a,l){return mn.killTweensOf(r,a,l)},e})(Vu);ir(Rn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Ui("staggerTo,staggerFrom,staggerFromTo",function(o){Rn[o]=function(){var e=new Li,t=vm.call(arguments,0);return t.splice(o==="staggerFromTo"?5:4,0,0),e[o].apply(e,t)}});var kg=function(e,t,n){return e[t]=n},hS=function(e,t,n){return e[t](n)},Sw=function(e,t,n,r){return e[t](r.fp,n)},Mw=function(e,t,n){return e.setAttribute(t,n)},zg=function(e,t){return vn(e[t])?hS:Rg(e[t])&&e.setAttribute?Mw:kg},pS=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Ew=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},mS=function(e,t){var n=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},Bg=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},ww=function(e,t,n,r){for(var a=this._pt,l;a;)l=a._next,a.p===r&&a.modifier(e,t,n),a=l},Tw=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?wd(this,t,"_pt"):t.dep||(n=1),t=r;return!n},Aw=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},gS=function(e){for(var t=e._pt,n,r,a,l;t;){for(n=t._next,r=a;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:l)?t._prev._next=t:a=t,(t._next=r)?r._prev=t:l=t,t=n}e._pt=a},Fi=(function(){function o(t,n,r,a,l,c,f,h,p){this.t=n,this.s=a,this.c=l,this.p=r,this.r=c||pS,this.d=f||this,this.set=h||kg,this.pr=p||0,this._next=t,t&&(t._prev=this)}var e=o.prototype;return e.modifier=function(n,r,a){this.mSet=this.mSet||this.set,this.set=Aw,this.m=n,this.mt=a,this.tween=r},o})();Ui(Dg+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(o){return Lg[o]=1});nr.TweenMax=nr.TweenLite=Rn;nr.TimelineLite=nr.TimelineMax=Li;mn=new Li({sortChildren:!1,defaults:Ou,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});tr.stringFilter=lS;var ea=[],qf={},Cw=[],$v=0,Rw=0,yp=function(e){return(qf[e]||Cw).map(function(t){return t()})},Gu=function(){var e=Date.now(),t=[];e-$v>2&&(yp("matchMediaInit"),ea.forEach(function(n){var r=n.queries,a=n.conditions,l,c,f,h;for(c in r)l=Gr.matchMedia(r[c]).matches,l&&(f=1),l!==a[c]&&(a[c]=l,h=1);h&&(n.revert(),f&&t.push(n))}),yp("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),$v=e,yp("matchMedia"))},_S=(function(){function o(t,n){this.selector=n&&xm(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Rw++,t&&this.add(t)}var e=o.prototype;return e.add=function(n,r,a){vn(n)&&(a=r,r=n,n=vn);var l=this,c=function(){var h=fn,p=l.selector,_;return h&&h!==l&&h.data.push(l),a&&(l.selector=xm(a)),fn=l,_=r.apply(l,arguments),vn(_)&&l._r.push(_),fn=h,l.selector=p,l.isReverted=!1,_};return l.last=c,n===vn?c(l,function(f){return l.add(null,f)}):n?l[n]=c:c},e.ignore=function(n){var r=fn;fn=null,n(this),fn=r},e.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof o?n.push.apply(n,r.getTweens()):r instanceof Rn&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,r){var a=this;if(n?(function(){for(var c=a.getTweens(),f=a.data.length,h;f--;)h=a.data[f],h.data==="isFlip"&&(h.revert(),h.getChildren(!0,!0,!1).forEach(function(p){return c.splice(c.indexOf(p),1)}));for(c.map(function(p){return{g:p._dur||p._delay||p._sat&&!p._sat.vars.immediateRender?p.globalTime(0):-1/0,t:p}}).sort(function(p,_){return _.g-p.g||-1/0}).forEach(function(p){return p.t.revert(n)}),f=a.data.length;f--;)h=a.data[f],h instanceof Li?h.data!=="nested"&&(h.scrollTrigger&&h.scrollTrigger.revert(),h.kill()):!(h instanceof Rn)&&h.revert&&h.revert(n);a._r.forEach(function(p){return p(n,a)}),a.isReverted=!0})():this.data.forEach(function(c){return c.kill&&c.kill()}),this.clear(),r){for(var l=ea.length;l--;)ea[l].id===this.id&&ea.splice(l,1);this._mqs&&this._mqs.forEach(function(c){return c.removeListener?c.removeListener(Gu):c.removeEventListener("change",Gu)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},o})(),bw=(function(){function o(t){this.contexts=[],this.scope=t,fn&&fn.data.push(this)}var e=o.prototype;return e.add=function(n,r,a){Qr(n)||(n={matches:n});var l=new _S(0,a||this.scope),c=l.conditions={},f,h,p;fn&&!l.selector&&(l.selector=fn.selector),this.contexts.push(l),r=l.add("onMatch",r),l.queries=n;for(h in n)h==="all"?p=1:(f=Gr.matchMedia(n[h]),f&&(ea.indexOf(l)<0&&ea.push(l),(c[h]=f.matches)&&(p=1),f.addListener?f.addListener(Gu):f.addEventListener("change",Gu),(l._mqs||(l._mqs=[])).push(f)));return p&&r(l,function(_){return l.add(null,_)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},o})(),hd={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(r){return sS(r)})},timeline:function(e){return new Li(e)},getTweensOf:function(e,t){return mn.getTweensOf(e,t)},getProperty:function(e,t,n,r){Wn(e)&&(e=xr(e)[0]);var a=Zo(e||{}).get,l=n?Xy:jy;return n==="native"&&(n=""),e&&(t?l(($i[t]&&$i[t].get||a)(e,t,n,r)):function(c,f,h){return l(($i[c]&&$i[c].get||a)(e,c,f,h))})},quickSetter:function(e,t,n){if(e=xr(e),e.length>1){var r=e.map(function(p){return Bi.quickSetter(p,t,n)}),a=r.length;return function(p){for(var _=a;_--;)r[_](p)}}e=e[0]||{};var l=$i[t],c=Zo(e),f=c.harness&&(c.harness.aliases||{})[t]||t,h=l?function(p){var _=new l;el._pt=0,_.init(e,n?p+n:p,el,0,[e]),_.render(1,_),el._pt&&Bg(1,el)}:c.set(e,f);return l?h:function(p){return h(e,f,n?p+n:p,c,1)}},quickTo:function(e,t,n){var r,a=Bi.to(e,ir((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),l=function(f,h,p){return a.resetTo(t,f,h,p)};return l.tween=a,l},isTweening:function(e){return mn.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Jo(e.ease,Ou.ease)),Wv(Ou,e||{})},config:function(e){return Wv(tr,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,a=e.defaults,l=e.extendTimeline;(r||"").split(",").forEach(function(c){return c&&!$i[c]&&!nr[c]&&ku(t+" effect requires "+c+" plugin.")}),gp[t]=function(c,f,h){return n(xr(c),ir(f||{},a),h)},l&&(Li.prototype[t]=function(c,f,h){return this.add(gp[t](c,Qr(f)?f:(h=f)&&{},this),h)})},registerEase:function(e,t){Ot[e]=Jo(t)},parseEase:function(e,t){return arguments.length?Jo(e,t):Ot},getById:function(e){return mn.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Li(e),r,a;for(n.smoothChildTiming=Ii(e.smoothChildTiming),mn.remove(n),n._dp=0,n._time=n._tTime=mn._time,r=mn._first;r;)a=r._next,(t||!(!r._dur&&r instanceof Rn&&r.vars.onComplete===r._targets[0]))&&Xr(n,r,r._start-r._delay),r=a;return Xr(mn,n,0),n},context:function(e,t){return e?new _S(e,t):fn},matchMedia:function(e){return new bw(e)},matchMediaRefresh:function(){return ea.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Gu()},addEventListener:function(e,t){var n=qf[e]||(qf[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=qf[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:ow,wrapYoyo:aw,distribute:Jy,random:tS,snap:eS,normalize:sw,getUnit:li,clamp:tw,splitColor:oS,toArray:xr,selector:xm,mapRange:iS,pipe:iw,unitize:rw,interpolate:lw,shuffle:Qy},install:By,effects:gp,ticker:Zi,updateRoot:Li.updateRoot,plugins:$i,globalTimeline:mn,core:{PropTween:Fi,globals:Hy,Tween:Rn,Timeline:Li,Animation:Vu,getCache:Zo,_removeLinkedListItem:wd,reverting:function(){return Kn},context:function(e){return e&&fn&&(fn.data.push(e),e._ctx=fn),fn},suppressOverwrites:function(e){return Cg=e}}};Ui("to,from,fromTo,delayedCall,set,killTweensOf",function(o){return hd[o]=Rn[o]});Zi.add(Li.updateRoot);el=hd.to({},{duration:0});var Pw=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Nw=function(e,t){var n=e._targets,r,a,l;for(r in t)for(a=n.length;a--;)l=e._ptLookup[a][r],l&&(l=l.d)&&(l._pt&&(l=Pw(l,r)),l&&l.modifier&&l.modifier(t[r],e,n[a],r))},Sp=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,a,l){l._onInit=function(c){var f,h;if(Wn(a)&&(f={},Ui(a,function(p){return f[p]=1}),a=f),t){f={};for(h in a)f[h]=t(a[h]);a=f}Nw(c,a)}}}},Bi=hd.registerPlugin({name:"attr",init:function(e,t,n,r,a){var l,c,f;this.tween=n;for(l in t)f=e.getAttribute(l)||"",c=this.add(e,"setAttribute",(f||0)+"",t[l],r,a,0,0,l),c.op=l,c.b=f,this._props.push(l)},render:function(e,t){for(var n=t._pt;n;)Kn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Sp("roundProps",ym),Sp("modifiers"),Sp("snap",eS))||hd;Rn.version=Li.version=Bi.version="3.15.1";zy=1;bg()&&_l();Ot.Power0;Ot.Power1;Ot.Power2;Ot.Power3;Ot.Power4;Ot.Linear;Ot.Quad;Ot.Cubic;Ot.Quart;Ot.Quint;Ot.Strong;Ot.Elastic;Ot.Back;Ot.SteppedEase;Ot.Bounce;Ot.Sine;Ot.Expo;Ot.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Kv,io,rl,Hg,Yo,Zv,Vg,Lw=function(){return typeof window<"u"},Es={},Ho=180/Math.PI,sl=Math.PI/180,Da=Math.atan2,Qv=1e8,Gg=/([A-Z])/g,Dw=/(left|right|width|margin|padding|x)/i,Iw=/[\s,\(]\S/,Yr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Mm=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Uw=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Fw=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Ow=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},kw=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},vS=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},xS=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},zw=function(e,t,n){return e.style[t]=n},Bw=function(e,t,n){return e.style.setProperty(t,n)},Hw=function(e,t,n){return e._gsap[t]=n},Vw=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Gw=function(e,t,n,r,a){var l=e._gsap;l.scaleX=l.scaleY=n,l.renderTransform(a,l)},Ww=function(e,t,n,r,a){var l=e._gsap;l[t]=n,l.renderTransform(a,l)},gn="transform",Oi=gn+"Origin",jw=function o(e,t){var n=this,r=this.target,a=r.style,l=r._gsap;if(e in Es&&a){if(this.tfm=this.tfm||{},e!=="transform")e=Yr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(c){return n.tfm[c]=ms(r,c)}):this.tfm[e]=l.x?l[e]:ms(r,e),e===Oi&&(this.tfm.zOrigin=l.zOrigin);else return Yr.transform.split(",").forEach(function(c){return o.call(n,c,t)});if(this.props.indexOf(gn)>=0)return;l.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Oi,t,"")),e=gn}(a||t)&&this.props.push(e,t,a[e])},yS=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Xw=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,a,l;for(a=0;a<e.length;a+=3)e[a+1]?e[a+1]===2?t[e[a]](e[a+2]):t[e[a]]=e[a+2]:e[a+2]?n[e[a]]=e[a+2]:n.removeProperty(e[a].substr(0,2)==="--"?e[a]:e[a].replace(Gg,"-$1").toLowerCase());if(this.tfm){for(l in this.tfm)r[l]=this.tfm[l];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),a=Vg(),(!a||!a.isStart)&&!n[gn]&&(yS(n),r.zOrigin&&n[Oi]&&(n[Oi]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},SS=function(e,t){var n={target:e,props:[],revert:Xw,save:jw};return e._gsap||Bi.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return n.save(r)}),n},MS,Em=function(e,t){var n=io.createElementNS?io.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):io.createElement(e);return n&&n.style?n:io.createElement(e)},Ji=function o(e,t,n){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(Gg,"-$1").toLowerCase())||r.getPropertyValue(t)||!n&&o(e,vl(t)||t,1)||""},Jv="O,Moz,ms,Ms,Webkit".split(","),vl=function(e,t,n){var r=t||Yo,a=r.style,l=5;if(e in a&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);l--&&!(Jv[l]+e in a););return l<0?null:(l===3?"ms":l>=0?Jv[l]:"")+e},wm=function(){Lw()&&window.document&&(Kv=window,io=Kv.document,rl=io.documentElement,Yo=Em("div")||{style:{}},Em("div"),gn=vl(gn),Oi=gn+"Origin",Yo.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",MS=!!vl("perspective"),Vg=Bi.core.reverting,Hg=1)},ex=function(e){var t=e.ownerSVGElement,n=Em("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),a;r.style.display="block",n.appendChild(r),rl.appendChild(n);try{a=r.getBBox()}catch{}return n.removeChild(r),rl.removeChild(n),a},tx=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},ES=function(e){var t,n;try{t=e.getBBox()}catch{t=ex(e),n=1}return t&&(t.width||t.height)||n||(t=ex(e)),t&&!t.width&&!t.x&&!t.y?{x:+tx(e,["x","cx","x1"])||0,y:+tx(e,["y","cy","y1"])||0,width:0,height:0}:t},wS=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&ES(e))},go=function(e,t){if(t){var n=e.style,r;t in Es&&t!==Oi&&(t=gn),n.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(r==="--"?t:t.replace(Gg,"-$1").toLowerCase())):n.removeAttribute(t)}},ro=function(e,t,n,r,a,l){var c=new Fi(e._pt,t,n,0,1,l?xS:vS);return e._pt=c,c.b=r,c.e=a,e._props.push(n),c},nx={deg:1,rad:1,turn:1},Yw={grid:1,flex:1},_o=function o(e,t,n,r){var a=parseFloat(n)||0,l=(n+"").trim().substr((a+"").length)||"px",c=Yo.style,f=Dw.test(t),h=e.tagName.toLowerCase()==="svg",p=(h?"client":"offset")+(f?"Width":"Height"),_=100,g=r==="px",m=r==="%",E,M,x,y;if(r===l||!a||nx[r]||nx[l])return a;if(l!=="px"&&!g&&(a=o(e,t,n,"px")),y=e.getCTM&&wS(e),(m||l==="%")&&(Es[t]||~t.indexOf("adius")))return E=y?e.getBBox()[f?"width":"height"]:e[p],Mn(m?a/E*_:a/100*E);if(c[f?"width":"height"]=_+(g?l:r),M=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!h?e:e.parentNode,y&&(M=(e.ownerSVGElement||{}).parentNode),(!M||M===io||!M.appendChild)&&(M=io.body),x=M._gsap,x&&m&&x.width&&f&&x.time===Zi.time&&!x.uncache)return Mn(a/x.width*_);if(m&&(t==="height"||t==="width")){var b=e.style[t];e.style[t]=_+r,E=e[p],b?e.style[t]=b:go(e,t)}else(m||l==="%")&&!Yw[Ji(M,"display")]&&(c.position=Ji(e,"position")),M===e&&(c.position="static"),M.appendChild(Yo),E=Yo[p],M.removeChild(Yo),c.position="absolute";return f&&m&&(x=Zo(M),x.time=Zi.time,x.width=M[p]),Mn(g?E*a/_:E&&a?_/E*a:0)},ms=function(e,t,n,r){var a;return Hg||wm(),t in Yr&&t!=="transform"&&(t=Yr[t],~t.indexOf(",")&&(t=t.split(",")[0])),Es[t]&&t!=="transform"?(a=ju(e,r),a=t!=="transformOrigin"?a[t]:a.svg?a.origin:md(Ji(e,Oi))+" "+a.zOrigin+"px"):(a=e.style[t],(!a||a==="auto"||r||~(a+"").indexOf("calc("))&&(a=pd[t]&&pd[t](e,t,n)||Ji(e,t)||Gy(e,t)||(t==="opacity"?1:0))),n&&!~(a+"").trim().indexOf(" ")?_o(e,t,a,n)+n:a},qw=function(e,t,n,r){if(!n||n==="none"){var a=vl(t,e,1),l=a&&Ji(e,a,1);l&&l!==n?(t=a,n=l):t==="borderColor"&&(n=Ji(e,"borderTopColor"))}var c=new Fi(this._pt,e.style,t,0,1,mS),f=0,h=0,p,_,g,m,E,M,x,y,b,P,T,O;if(c.b=n,c.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=Ji(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(M=e.style[t],e.style[t]=r,r=Ji(e,t)||r,M?e.style[t]=M:go(e,t)),p=[n,r],lS(p),n=p[0],r=p[1],g=n.match(Ja)||[],O=r.match(Ja)||[],O.length){for(;_=Ja.exec(r);)x=_[0],b=r.substring(f,_.index),E?E=(E+1)%5:(b.substr(-5)==="rgba("||b.substr(-5)==="hsla(")&&(E=1),x!==(M=g[h++]||"")&&(m=parseFloat(M)||0,T=M.substr((m+"").length),x.charAt(1)==="="&&(x=il(m,x)+T),y=parseFloat(x),P=x.substr((y+"").length),f=Ja.lastIndex-P.length,P||(P=P||tr.units[t]||T,f===r.length&&(r+=P,c.e+=P)),T!==P&&(m=_o(e,t,M,P)||0),c._pt={_next:c._pt,p:b||h===1?b:",",s:m,c:y-m,m:E&&E<4||t==="zIndex"?Math.round:0});c.c=f<r.length?r.substring(f,r.length):""}else c.r=t==="display"&&r==="none"?xS:vS;return ky.test(r)&&(c.e=0),this._pt=c,c},ix={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},$w=function(e){var t=e.split(" "),n=t[0],r=t[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(e=n,n=r,r=e),t[0]=ix[n]||n,t[1]=ix[r]||r,t.join(" ")},Kw=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,a=t.u,l=n._gsap,c,f,h;if(a==="all"||a===!0)r.cssText="",f=1;else for(a=a.split(","),h=a.length;--h>-1;)c=a[h],Es[c]&&(f=1,c=c==="transformOrigin"?Oi:gn),go(n,c);f&&(go(n,gn),l&&(l.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",ju(n,1),l.uncache=1,yS(r)))}},pd={clearProps:function(e,t,n,r,a){if(a.data!=="isFromStart"){var l=e._pt=new Fi(e._pt,t,n,0,0,Kw);return l.u=r,l.pr=-10,l.tween=a,e._props.push(n),1}}},Wu=[1,0,0,1,0,0],TS={},AS=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},rx=function(e){var t=Ji(e,gn);return AS(t)?Wu:t.substr(7).match(Oy).map(Mn)},Wg=function(e,t){var n=e._gsap||Zo(e),r=e.style,a=rx(e),l,c,f,h;return n.svg&&e.getAttribute("transform")?(f=e.transform.baseVal.consolidate().matrix,a=[f.a,f.b,f.c,f.d,f.e,f.f],a.join(",")==="1,0,0,1,0,0"?Wu:a):(a===Wu&&!e.offsetParent&&e!==rl&&!n.svg&&(f=r.display,r.display="block",l=e.parentNode,(!l||!e.offsetParent&&!e.getBoundingClientRect().width)&&(h=1,c=e.nextElementSibling,rl.appendChild(e)),a=rx(e),f?r.display=f:go(e,"display"),h&&(c?l.insertBefore(e,c):l?l.appendChild(e):rl.removeChild(e))),t&&a.length>6?[a[0],a[1],a[4],a[5],a[12],a[13]]:a)},Tm=function(e,t,n,r,a,l){var c=e._gsap,f=a||Wg(e,!0),h=c.xOrigin||0,p=c.yOrigin||0,_=c.xOffset||0,g=c.yOffset||0,m=f[0],E=f[1],M=f[2],x=f[3],y=f[4],b=f[5],P=t.split(" "),T=parseFloat(P[0])||0,O=parseFloat(P[1])||0,I,L,k,C;n?f!==Wu&&(L=m*x-E*M)&&(k=T*(x/L)+O*(-M/L)+(M*b-x*y)/L,C=T*(-E/L)+O*(m/L)-(m*b-E*y)/L,T=k,O=C):(I=ES(e),T=I.x+(~P[0].indexOf("%")?T/100*I.width:T),O=I.y+(~(P[1]||P[0]).indexOf("%")?O/100*I.height:O)),r||r!==!1&&c.smooth?(y=T-h,b=O-p,c.xOffset=_+(y*m+b*M)-y,c.yOffset=g+(y*E+b*x)-b):c.xOffset=c.yOffset=0,c.xOrigin=T,c.yOrigin=O,c.smooth=!!r,c.origin=t,c.originIsAbsolute=!!n,e.style[Oi]="0px 0px",l&&(ro(l,c,"xOrigin",h,T),ro(l,c,"yOrigin",p,O),ro(l,c,"xOffset",_,c.xOffset),ro(l,c,"yOffset",g,c.yOffset)),e.setAttribute("data-svg-origin",T+" "+O)},ju=function(e,t){var n=e._gsap||new cS(e);if("x"in n&&!t&&!n.uncache)return n;var r=e.style,a=n.scaleX<0,l="px",c="deg",f=getComputedStyle(e),h=Ji(e,Oi)||"0",p,_,g,m,E,M,x,y,b,P,T,O,I,L,k,C,A,H,Y,K,se,ce,ne,Z,V,ue,U,z,ae,ke,Q,he;return p=_=g=M=x=y=b=P=T=0,m=E=1,n.svg=!!(e.getCTM&&wS(e)),f.translate&&((f.translate!=="none"||f.scale!=="none"||f.rotate!=="none")&&(r[gn]=(f.translate!=="none"?"translate3d("+(f.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(f.rotate!=="none"?"rotate("+f.rotate+") ":"")+(f.scale!=="none"?"scale("+f.scale.split(" ").join(",")+") ":"")+(f[gn]!=="none"?f[gn]:"")),r.scale=r.rotate=r.translate="none"),L=Wg(e,n.svg),n.svg&&(n.uncache?(V=e.getBBox(),h=n.xOrigin-V.x+"px "+(n.yOrigin-V.y)+"px",Z=""):Z=!t&&e.getAttribute("data-svg-origin"),Tm(e,Z||h,!!Z||n.originIsAbsolute,n.smooth!==!1,L)),O=n.xOrigin||0,I=n.yOrigin||0,L!==Wu&&(H=L[0],Y=L[1],K=L[2],se=L[3],p=ce=L[4],_=ne=L[5],L.length===6?(m=Math.sqrt(H*H+Y*Y),E=Math.sqrt(se*se+K*K),M=H||Y?Da(Y,H)*Ho:0,b=K||se?Da(K,se)*Ho+M:0,b&&(E*=Math.abs(Math.cos(b*sl))),n.svg&&(p-=O-(O*H+I*K),_-=I-(O*Y+I*se))):(he=L[6],ke=L[7],U=L[8],z=L[9],ae=L[10],Q=L[11],p=L[12],_=L[13],g=L[14],k=Da(he,ae),x=k*Ho,k&&(C=Math.cos(-k),A=Math.sin(-k),Z=ce*C+U*A,V=ne*C+z*A,ue=he*C+ae*A,U=ce*-A+U*C,z=ne*-A+z*C,ae=he*-A+ae*C,Q=ke*-A+Q*C,ce=Z,ne=V,he=ue),k=Da(-K,ae),y=k*Ho,k&&(C=Math.cos(-k),A=Math.sin(-k),Z=H*C-U*A,V=Y*C-z*A,ue=K*C-ae*A,Q=se*A+Q*C,H=Z,Y=V,K=ue),k=Da(Y,H),M=k*Ho,k&&(C=Math.cos(k),A=Math.sin(k),Z=H*C+Y*A,V=ce*C+ne*A,Y=Y*C-H*A,ne=ne*C-ce*A,H=Z,ce=V),x&&Math.abs(x)+Math.abs(M)>359.9&&(x=M=0,y=180-y),m=Mn(Math.sqrt(H*H+Y*Y+K*K)),E=Mn(Math.sqrt(ne*ne+he*he)),k=Da(ce,ne),b=Math.abs(k)>2e-4?k*Ho:0,T=Q?1/(Q<0?-Q:Q):0),n.svg&&(Z=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!AS(Ji(e,gn)),Z&&e.setAttribute("transform",Z))),Math.abs(b)>90&&Math.abs(b)<270&&(a?(m*=-1,b+=M<=0?180:-180,M+=M<=0?180:-180):(E*=-1,b+=b<=0?180:-180)),t=t||n.uncache,n.x=p-((n.xPercent=p&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-p)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+l,n.y=_-((n.yPercent=_&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-_)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+l,n.z=g+l,n.scaleX=Mn(m),n.scaleY=Mn(E),n.rotation=Mn(M)+c,n.rotationX=Mn(x)+c,n.rotationY=Mn(y)+c,n.skewX=b+c,n.skewY=P+c,n.transformPerspective=T+l,(n.zOrigin=parseFloat(h.split(" ")[2])||!t&&n.zOrigin||0)&&(r[Oi]=md(h)),n.xOffset=n.yOffset=0,n.force3D=tr.force3D,n.renderTransform=n.svg?Qw:MS?CS:Zw,n.uncache=0,n},md=function(e){return(e=e.split(" "))[0]+" "+e[1]},Mp=function(e,t,n){var r=li(t);return Mn(parseFloat(t)+parseFloat(_o(e,"x",n+"px",r)))+r},Zw=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,CS(e,t)},Do="0deg",uu="0px",Io=") ",CS=function(e,t){var n=t||this,r=n.xPercent,a=n.yPercent,l=n.x,c=n.y,f=n.z,h=n.rotation,p=n.rotationY,_=n.rotationX,g=n.skewX,m=n.skewY,E=n.scaleX,M=n.scaleY,x=n.transformPerspective,y=n.force3D,b=n.target,P=n.zOrigin,T="",O=y==="auto"&&e&&e!==1||y===!0;if(P&&(_!==Do||p!==Do)){var I=parseFloat(p)*sl,L=Math.sin(I),k=Math.cos(I),C;I=parseFloat(_)*sl,C=Math.cos(I),l=Mp(b,l,L*C*-P),c=Mp(b,c,-Math.sin(I)*-P),f=Mp(b,f,k*C*-P+P)}x!==uu&&(T+="perspective("+x+Io),(r||a)&&(T+="translate("+r+"%, "+a+"%) "),(O||l!==uu||c!==uu||f!==uu)&&(T+=f!==uu||O?"translate3d("+l+", "+c+", "+f+") ":"translate("+l+", "+c+Io),h!==Do&&(T+="rotate("+h+Io),p!==Do&&(T+="rotateY("+p+Io),_!==Do&&(T+="rotateX("+_+Io),(g!==Do||m!==Do)&&(T+="skew("+g+", "+m+Io),(E!==1||M!==1)&&(T+="scale("+E+", "+M+Io),b.style[gn]=T||"translate(0, 0)"},Qw=function(e,t){var n=t||this,r=n.xPercent,a=n.yPercent,l=n.x,c=n.y,f=n.rotation,h=n.skewX,p=n.skewY,_=n.scaleX,g=n.scaleY,m=n.target,E=n.xOrigin,M=n.yOrigin,x=n.xOffset,y=n.yOffset,b=n.forceCSS,P=parseFloat(l),T=parseFloat(c),O,I,L,k,C;f=parseFloat(f),h=parseFloat(h),p=parseFloat(p),p&&(p=parseFloat(p),h+=p,f+=p),f||h?(f*=sl,h*=sl,O=Math.cos(f)*_,I=Math.sin(f)*_,L=Math.sin(f-h)*-g,k=Math.cos(f-h)*g,h&&(p*=sl,C=Math.tan(h-p),C=Math.sqrt(1+C*C),L*=C,k*=C,p&&(C=Math.tan(p),C=Math.sqrt(1+C*C),O*=C,I*=C)),O=Mn(O),I=Mn(I),L=Mn(L),k=Mn(k)):(O=_,k=g,I=L=0),(P&&!~(l+"").indexOf("px")||T&&!~(c+"").indexOf("px"))&&(P=_o(m,"x",l,"px"),T=_o(m,"y",c,"px")),(E||M||x||y)&&(P=Mn(P+E-(E*O+M*L)+x),T=Mn(T+M-(E*I+M*k)+y)),(r||a)&&(C=m.getBBox(),P=Mn(P+r/100*C.width),T=Mn(T+a/100*C.height)),C="matrix("+O+","+I+","+L+","+k+","+P+","+T+")",m.setAttribute("transform",C),b&&(m.style[gn]=C)},Jw=function(e,t,n,r,a){var l=360,c=Wn(a),f=parseFloat(a)*(c&&~a.indexOf("rad")?Ho:1),h=f-r,p=r+h+"deg",_,g;return c&&(_=a.split("_")[1],_==="short"&&(h%=l,h!==h%(l/2)&&(h+=h<0?l:-l)),_==="cw"&&h<0?h=(h+l*Qv)%l-~~(h/l)*l:_==="ccw"&&h>0&&(h=(h-l*Qv)%l-~~(h/l)*l)),e._pt=g=new Fi(e._pt,t,n,r,h,Uw),g.e=p,g.u="deg",e._props.push(n),g},sx=function(e,t){for(var n in t)e[n]=t[n];return e},eT=function(e,t,n){var r=sx({},n._gsap),a="perspective,force3D,transformOrigin,svgOrigin",l=n.style,c,f,h,p,_,g,m,E;r.svg?(h=n.getAttribute("transform"),n.setAttribute("transform",""),l[gn]=t,c=ju(n,1),go(n,gn),n.setAttribute("transform",h)):(h=getComputedStyle(n)[gn],l[gn]=t,c=ju(n,1),l[gn]=h);for(f in Es)h=r[f],p=c[f],h!==p&&a.indexOf(f)<0&&(m=li(h),E=li(p),_=m!==E?_o(n,f,h,E):parseFloat(h),g=parseFloat(p),e._pt=new Fi(e._pt,c,f,_,g-_,Mm),e._pt.u=E||0,e._props.push(f));sx(c,r)};Ui("padding,margin,Width,Radius",function(o,e){var t="Top",n="Right",r="Bottom",a="Left",l=(e<3?[t,n,r,a]:[t+a,t+n,r+n,r+a]).map(function(c){return e<2?o+c:"border"+c+o});pd[e>1?"border"+o:o]=function(c,f,h,p,_){var g,m;if(arguments.length<4)return g=l.map(function(E){return ms(c,E,h)}),m=g.join(" "),m.split(g[0]).length===5?g[0]:m;g=(p+"").split(" "),m={},l.forEach(function(E,M){return m[E]=g[M]=g[M]||g[(M-1)/2|0]}),c.init(f,m,_)}});var RS={name:"css",register:wm,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,a){var l=this._props,c=e.style,f=n.vars.startAt,h,p,_,g,m,E,M,x,y,b,P,T,O,I,L,k,C;Hg||wm(),this.styles=this.styles||SS(e),k=this.styles.props,this.tween=n;for(M in t)if(M!=="autoRound"&&(p=t[M],!($i[M]&&fS(M,t,n,r,e,a)))){if(m=typeof p,E=pd[M],m==="function"&&(p=p.call(n,r,e,a),m=typeof p),m==="string"&&~p.indexOf("random(")&&(p=Bu(p)),E)E(this,e,M,p,n)&&(L=1);else if(M.substr(0,2)==="--")h=(getComputedStyle(e).getPropertyValue(M)+"").trim(),p+="",lo.lastIndex=0,lo.test(h)||(x=li(h),y=li(p),y?x!==y&&(h=_o(e,M,h,y)+y):x&&(p+=x)),this.add(c,"setProperty",h,p,r,a,0,0,M),l.push(M),k.push(M,0,c[M]);else if(m!=="undefined"){if(f&&M in f?(h=typeof f[M]=="function"?f[M].call(n,r,e,a):f[M],Wn(h)&&~h.indexOf("random(")&&(h=Bu(h)),li(h+"")||h==="auto"||(h+=tr.units[M]||li(ms(e,M))||""),(h+"").charAt(1)==="="&&(h=ms(e,M))):h=ms(e,M),g=parseFloat(h),b=m==="string"&&p.charAt(1)==="="&&p.substr(0,2),b&&(p=p.substr(2)),_=parseFloat(p),M in Yr&&(M==="autoAlpha"&&(g===1&&ms(e,"visibility")==="hidden"&&_&&(g=0),k.push("visibility",0,c.visibility),ro(this,c,"visibility",g?"inherit":"hidden",_?"inherit":"hidden",!_)),M!=="scale"&&M!=="transform"&&(M=Yr[M],~M.indexOf(",")&&(M=M.split(",")[0]))),P=M in Es,P){if(this.styles.save(M),C=p,m==="string"&&p.substring(0,6)==="var(--"){if(p=Ji(e,p.substring(4,p.indexOf(")"))),p.substring(0,5)==="calc("){var A=e.style.perspective;e.style.perspective=p,p=Ji(e,"perspective"),A?e.style.perspective=A:go(e,"perspective")}_=parseFloat(p)}if(T||(O=e._gsap,O.renderTransform&&!t.parseTransform||ju(e,t.parseTransform),I=t.smoothOrigin!==!1&&O.smooth,T=this._pt=new Fi(this._pt,c,gn,0,1,O.renderTransform,O,0,-1),T.dep=1),M==="scale")this._pt=new Fi(this._pt,O,"scaleY",O.scaleY,(b?il(O.scaleY,b+_):_)-O.scaleY||0,Mm),this._pt.u=0,l.push("scaleY",M),M+="X";else if(M==="transformOrigin"){k.push(Oi,0,c[Oi]),p=$w(p),O.svg?Tm(e,p,0,I,0,this):(y=parseFloat(p.split(" ")[2])||0,y!==O.zOrigin&&ro(this,O,"zOrigin",O.zOrigin,y),ro(this,c,M,md(h),md(p)));continue}else if(M==="svgOrigin"){Tm(e,p,1,I,0,this);continue}else if(M in TS){Jw(this,O,M,g,b?il(g,b+p):p);continue}else if(M==="smoothOrigin"){ro(this,O,"smooth",O.smooth,p);continue}else if(M==="force3D"){O[M]=p;continue}else if(M==="transform"){eT(this,p,e);continue}}else M in c||(M=vl(M)||M);if(P||(_||_===0)&&(g||g===0)&&!Iw.test(p)&&M in c)x=(h+"").substr((g+"").length),_||(_=0),y=li(p)||(M in tr.units?tr.units[M]:x),x!==y&&(g=_o(e,M,h,y)),this._pt=new Fi(this._pt,P?O:c,M,g,(b?il(g,b+_):_)-g,!P&&(y==="px"||M==="zIndex")&&t.autoRound!==!1?kw:Mm),this._pt.u=y||0,P&&C!==p?(this._pt.b=h,this._pt.e=C,this._pt.r=Ow):x!==y&&y!=="%"&&(this._pt.b=h,this._pt.r=Fw);else if(M in c)qw.call(this,e,M,h,b?b+p:p);else if(M in e)this.add(e,M,h||e[M],b?b+p:p,r,a);else if(M!=="parseTransform"){Ng(M,p);continue}P||(M in c?k.push(M,0,c[M]):typeof e[M]=="function"?k.push(M,2,e[M]()):k.push(M,1,h||e[M])),l.push(M)}}L&&gS(this)},render:function(e,t){if(t.tween._time||!Vg())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:ms,aliases:Yr,getSetter:function(e,t,n){var r=Yr[t];return r&&r.indexOf(",")<0&&(t=r),t in Es&&t!==Oi&&(e._gsap.x||ms(e,"x"))?n&&Zv===n?t==="scale"?Vw:Hw:(Zv=n||{})&&(t==="scale"?Gw:Ww):e.style&&!Rg(e.style[t])?zw:~t.indexOf("-")?Bw:zg(e,t)},core:{_removeProperty:go,_getMatrix:Wg}};Bi.utils.checkPrefix=vl;Bi.core.getStyleSaver=SS;(function(o,e,t,n){var r=Ui(o+","+e+","+t,function(a){Es[a]=1});Ui(e,function(a){tr.units[a]="deg",TS[a]=1}),Yr[r[13]]=o+","+e,Ui(n,function(a){var l=a.split(":");Yr[l[1]]=r[l[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Ui("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(o){tr.units[o]="px"});Bi.registerPlugin(RS);var pr=Bi.registerPlugin(RS)||Bi;pr.core.Tween;function tT(o,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(o,n.key,n)}}function nT(o,e,t){return e&&tT(o.prototype,e),o}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var $n,$f,Di,so,oo,ol,bS,Vo,al,PS,vs,Dr,NS,LS=function(){return $n||typeof window<"u"&&($n=window.gsap)&&$n.registerPlugin&&$n},DS=1,tl=[],Nt=[],Zr=[],bu=Date.now,Am=function(e,t){return t},iT=function(){var e=al.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,Nt),r.push.apply(r,Zr),Nt=n,Zr=r,Am=function(l,c){return t[l](c)}},uo=function(e,t){return~Zr.indexOf(e)&&Zr[Zr.indexOf(e)+1][t]},Pu=function(e){return!!~PS.indexOf(e)},mi=function(e,t,n,r,a){return e.addEventListener(t,n,{passive:r!==!1,capture:!!a})},pi=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},lf="scrollLeft",uf="scrollTop",Cm=function(){return vs&&vs.isPressed||Nt.cache++},gd=function(e,t){var n=function r(a){if(a||a===0){DS&&Di.history.scrollRestoration!=="manual"&&(Di.history.scrollRestoration="manual");var l=vs&&vs.isPressed;a=r.v=Math.round(a)||(vs&&vs.iOS?1:0),e(a),r.cacheID=Nt.cache,l&&Am("ss",a)}else(t||Nt.cache!==r.cacheID||Am("ref"))&&(r.cacheID=Nt.cache,r.v=e());return r.v+r.offset};return n.offset=0,e&&n},yi={s:lf,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:gd(function(o){return arguments.length?Di.scrollTo(o,In.sc()):Di.pageXOffset||so[lf]||oo[lf]||ol[lf]||0})},In={s:uf,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:yi,sc:gd(function(o){return arguments.length?Di.scrollTo(yi.sc(),o):Di.pageYOffset||so[uf]||oo[uf]||ol[uf]||0})},Ni=function(e,t){return(t&&t._ctx&&t._ctx.selector||$n.utils.toArray)(e)[0]||(typeof e=="string"&&$n.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},rT=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},vo=function(e,t){var n=t.s,r=t.sc;Pu(e)&&(e=so.scrollingElement||oo);var a=Nt.indexOf(e),l=r===In.sc?1:2;!~a&&(a=Nt.push(e)-1),Nt[a+l]||mi(e,"scroll",Cm);var c=Nt[a+l],f=c||(Nt[a+l]=gd(uo(e,n),!0)||(Pu(e)?r:gd(function(h){return arguments.length?e[n]=h:e[n]})));return f.target=e,c||(f.smooth=$n.getProperty(e,"scrollBehavior")==="smooth"),f},Rm=function(e,t,n){var r=e,a=e,l=bu(),c=l,f=t||50,h=Math.max(500,f*3),p=function(E,M){var x=bu();M||x-l>f?(a=r,r=E,c=l,l=x):n?r+=E:r=a+(E-a)/(x-c)*(l-c)},_=function(){a=r=n?0:r,c=l=0},g=function(E){var M=c,x=a,y=bu();return(E||E===0)&&E!==r&&p(E),l===c||y-c>h?0:(r+(n?x:-x))/((n?y:l)-M)*1e3};return{update:p,reset:_,getVelocity:g}},cu=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},ox=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},IS=function(){al=$n.core.globals().ScrollTrigger,al&&al.core&&iT()},US=function(e){return $n=e||LS(),!$f&&$n&&typeof document<"u"&&document.body&&(Di=window,so=document,oo=so.documentElement,ol=so.body,PS=[Di,so,oo,ol],$n.utils.clamp,NS=$n.core.context||function(){},Vo="onpointerenter"in ol?"pointer":"mouse",bS=wn.isTouch=Di.matchMedia&&Di.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Di||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Dr=wn.eventTypes=("ontouchstart"in oo?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in oo?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return DS=0},500),$f=1),al||IS(),$f};yi.op=In;Nt.cache=0;var wn=(function(){function o(t){this.init(t)}var e=o.prototype;return e.init=function(n){$f||US($n)||console.warn("Please gsap.registerPlugin(Observer)"),al||IS();var r=n.tolerance,a=n.dragMinimum,l=n.type,c=n.target,f=n.lineHeight,h=n.debounce,p=n.preventDefault,_=n.onStop,g=n.onStopDelay,m=n.ignore,E=n.wheelSpeed,M=n.event,x=n.onDragStart,y=n.onDragEnd,b=n.onDrag,P=n.onPress,T=n.onRelease,O=n.onRight,I=n.onLeft,L=n.onUp,k=n.onDown,C=n.onChangeX,A=n.onChangeY,H=n.onChange,Y=n.onToggleX,K=n.onToggleY,se=n.onHover,ce=n.onHoverEnd,ne=n.onMove,Z=n.ignoreCheck,V=n.isNormalizer,ue=n.onGestureStart,U=n.onGestureEnd,z=n.onWheel,ae=n.onEnable,ke=n.onDisable,Q=n.onClick,he=n.scrollSpeed,ye=n.capture,ge=n.allowClicks,Te=n.lockAxis,Pe=n.onLockAxis;this.target=c=Ni(c)||oo,this.vars=n,m&&(m=$n.utils.toArray(m)),r=r||1e-9,a=a||0,E=E||1,he=he||1,l=l||"wheel,touch,pointer",h=h!==!1,f||(f=parseFloat(Di.getComputedStyle(ol).lineHeight)||22);var et,yt,lt,tt,j,Wt,dt,J=this,je=0,Rt=0,qe=n.passive||!p&&n.passive!==!1,F=vo(c,yi),N=vo(c,In),ie=F(),ve=N(),_e=~l.indexOf("touch")&&!~l.indexOf("pointer")&&Dr[0]==="pointerdown",me=Pu(c),De=c.ownerDocument||so,Re=[0,0,0],Ue=[0,0,0],mt=0,Ee=function(){return mt=bu()},be=function(Ke,_t){return(J.event=Ke)&&m&&rT(Ke.target,m)||_t&&_e&&Ke.pointerType!=="touch"||Z&&Z(Ke,_t)},st=function(){J._vx.reset(),J._vy.reset(),yt.pause(),_&&_(J)},it=function(){var Ke=J.deltaX=ox(Re),_t=J.deltaY=ox(Ue),Fe=Math.abs(Ke)>=r,ut=Math.abs(_t)>=r;H&&(Fe||ut)&&H(J,Ke,_t,Re,Ue),Fe&&(O&&J.deltaX>0&&O(J),I&&J.deltaX<0&&I(J),C&&C(J),Y&&J.deltaX<0!=je<0&&Y(J),je=J.deltaX,Re[0]=Re[1]=Re[2]=0),ut&&(k&&J.deltaY>0&&k(J),L&&J.deltaY<0&&L(J),A&&A(J),K&&J.deltaY<0!=Rt<0&&K(J),Rt=J.deltaY,Ue[0]=Ue[1]=Ue[2]=0),(tt||lt)&&(ne&&ne(J),lt&&(x&&lt===1&&x(J),b&&b(J),lt=0),tt=!1),Wt&&!(Wt=!1)&&Pe&&Pe(J),j&&(z(J),j=!1),et=0},Ve=function(Ke,_t,Fe){Re[Fe]+=Ke,Ue[Fe]+=_t,J._vx.update(Ke),J._vy.update(_t),h?et||(et=requestAnimationFrame(it)):it()},St=function(Ke,_t){Te&&!dt&&(J.axis=dt=Math.abs(Ke)>Math.abs(_t)?"x":"y",Wt=!0),dt!=="y"&&(Re[2]+=Ke,J._vx.update(Ke,!0)),dt!=="x"&&(Ue[2]+=_t,J._vy.update(_t,!0)),h?et||(et=requestAnimationFrame(it)):it()},ot=function(Ke){if(!be(Ke,1)){Ke=cu(Ke,p);var _t=Ke.clientX,Fe=Ke.clientY,ut=_t-J.x,Qe=Fe-J.y,at=J.isDragging;J.x=_t,J.y=Fe,(at||(ut||Qe)&&(Math.abs(J.startX-_t)>=a||Math.abs(J.startY-Fe)>=a))&&(lt||(lt=at?2:1),at||(J.isDragging=!0),St(ut,Qe))}},Lt=J.onPress=function(ze){be(ze,1)||ze&&ze.button||(J.axis=dt=null,yt.pause(),J.isPressed=!0,ze=cu(ze),je=Rt=0,J.startX=J.x=ze.clientX,J.startY=J.y=ze.clientY,J._vx.reset(),J._vy.reset(),mi(V?c:De,Dr[1],ot,qe,!0),J.deltaX=J.deltaY=0,P&&P(J))},G=J.onRelease=function(ze){if(!be(ze,1)){pi(V?c:De,Dr[1],ot,!0);var Ke=!isNaN(J.y-J.startY),_t=J.isDragging,Fe=_t&&(Math.abs(J.x-J.startX)>3||Math.abs(J.y-J.startY)>3),ut=cu(ze);!Fe&&Ke&&(J._vx.reset(),J._vy.reset(),p&&ge&&$n.delayedCall(.08,function(){if(bu()-mt>300&&!ze.defaultPrevented){if(ze.target.click)ze.target.click();else if(De.createEvent){var Qe=De.createEvent("MouseEvents");Qe.initMouseEvent("click",!0,!0,Di,1,ut.screenX,ut.screenY,ut.clientX,ut.clientY,!1,!1,!1,!1,0,null),ze.target.dispatchEvent(Qe)}}})),J.isDragging=J.isGesturing=J.isPressed=!1,_&&_t&&!V&&yt.restart(!0),lt&&it(),y&&_t&&y(J),T&&T(J,Fe)}},Ne=function(Ke){return Ke.touches&&Ke.touches.length>1&&(J.isGesturing=!0)&&ue(Ke,J.isDragging)},de=function(){return(J.isGesturing=!1)||U(J)},pe=function(Ke){if(!be(Ke)){var _t=F(),Fe=N();Ve((_t-ie)*he,(Fe-ve)*he,1),ie=_t,ve=Fe,_&&yt.restart(!0)}},Le=function(Ke){if(!be(Ke)){Ke=cu(Ke,p),z&&(j=!0);var _t=(Ke.deltaMode===1?f:Ke.deltaMode===2?Di.innerHeight:1)*E;Ve(Ke.deltaX*_t,Ke.deltaY*_t,0),_&&!V&&yt.restart(!0)}},Ie=function(Ke){if(!be(Ke)){var _t=Ke.clientX,Fe=Ke.clientY,ut=_t-J.x,Qe=Fe-J.y;J.x=_t,J.y=Fe,tt=!0,_&&yt.restart(!0),(ut||Qe)&&St(ut,Qe)}},ht=function(Ke){J.event=Ke,se(J)},Ft=function(Ke){J.event=Ke,ce(J)},on=function(Ke){return be(Ke)||cu(Ke,p)&&Q(J)};yt=J._dc=$n.delayedCall(g||.25,st).pause(),J.deltaX=J.deltaY=0,J._vx=Rm(0,50,!0),J._vy=Rm(0,50,!0),J.scrollX=F,J.scrollY=N,J.isDragging=J.isGesturing=J.isPressed=!1,NS(this),J.enable=function(ze){return J.isEnabled||(mi(me?De:c,"scroll",Cm),l.indexOf("scroll")>=0&&mi(me?De:c,"scroll",pe,qe,ye),l.indexOf("wheel")>=0&&mi(c,"wheel",Le,qe,ye),(l.indexOf("touch")>=0&&bS||l.indexOf("pointer")>=0)&&(mi(c,Dr[0],Lt,qe,ye),mi(De,Dr[2],G),mi(De,Dr[3],G),ge&&mi(c,"click",Ee,!0,!0),Q&&mi(c,"click",on),ue&&mi(De,"gesturestart",Ne),U&&mi(De,"gestureend",de),se&&mi(c,Vo+"enter",ht),ce&&mi(c,Vo+"leave",Ft),ne&&mi(c,Vo+"move",Ie)),J.isEnabled=!0,J.isDragging=J.isGesturing=J.isPressed=tt=lt=!1,J._vx.reset(),J._vy.reset(),ie=F(),ve=N(),ze&&ze.type&&Lt(ze),ae&&ae(J)),J},J.disable=function(){J.isEnabled&&(tl.filter(function(ze){return ze!==J&&Pu(ze.target)}).length||pi(me?De:c,"scroll",Cm),J.isPressed&&(J._vx.reset(),J._vy.reset(),pi(V?c:De,Dr[1],ot,!0)),pi(me?De:c,"scroll",pe,ye),pi(c,"wheel",Le,ye),pi(c,Dr[0],Lt,ye),pi(De,Dr[2],G),pi(De,Dr[3],G),pi(c,"click",Ee,!0),pi(c,"click",on),pi(De,"gesturestart",Ne),pi(De,"gestureend",de),pi(c,Vo+"enter",ht),pi(c,Vo+"leave",Ft),pi(c,Vo+"move",Ie),J.isEnabled=J.isPressed=J.isDragging=!1,ke&&ke(J))},J.kill=J.revert=function(){J.disable();var ze=tl.indexOf(J);ze>=0&&tl.splice(ze,1),vs===J&&(vs=0)},tl.push(J),V&&Pu(c)&&(vs=J),J.enable(M)},nT(o,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),o})();wn.version="3.15.1";wn.create=function(o){return new wn(o)};wn.register=US;wn.getAll=function(){return tl.slice()};wn.getById=function(o){return tl.filter(function(e){return e.vars.id===o})[0]};LS()&&$n.registerPlugin(wn);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var $e,Za,Pt,Kt,Ki,Xt,jg,_d,Xu,Nu,xu,cf,si,Cd,bm,vi,ax,lx,Qa,FS,Ep,OS,_i,Pm,kS,zS,Js,Nm,Xg,ll,Yg,co,Lm,wp,ff=1,oi=Date.now,Tp=oi(),Sr=0,yu=0,ux=function(e,t,n){var r=qi(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},cx=function(e,t){return t&&(!qi(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},sT=function o(){return yu&&requestAnimationFrame(o)},fx=function(){return Cd=1},dx=function(){return Cd=0},Wr=function(e){return e},Su=function(e){return Math.round(e*1e5)/1e5||0},BS=function(){return typeof window<"u"},HS=function(){return $e||BS()&&($e=window.gsap)&&$e.registerPlugin&&$e},sa=function(e){return!!~jg.indexOf(e)},VS=function(e){return(e==="Height"?Yg:Pt["inner"+e])||Ki["client"+e]||Xt["client"+e]},GS=function(e){return uo(e,"getBoundingClientRect")||(sa(e)?function(){return ed.width=Pt.innerWidth,ed.height=Yg,ed}:function(){return gs(e)})},oT=function(e,t,n){var r=n.d,a=n.d2,l=n.a;return(l=uo(e,"getBoundingClientRect"))?function(){return l()[r]}:function(){return(t?VS(a):e["client"+a])||0}},aT=function(e,t){return!t||~Zr.indexOf(e)?GS(e):function(){return ed}},qr=function(e,t){var n=t.s,r=t.d2,a=t.d,l=t.a;return Math.max(0,(n="scroll"+r)&&(l=uo(e,n))?l()-GS(e)()[a]:sa(e)?(Ki[n]||Xt[n])-VS(r):e[n]-e["offset"+r])},df=function(e,t){for(var n=0;n<Qa.length;n+=3)(!t||~t.indexOf(Qa[n+1]))&&e(Qa[n],Qa[n+1],Qa[n+2])},qi=function(e){return typeof e=="string"},ui=function(e){return typeof e=="function"},Mu=function(e){return typeof e=="number"},Go=function(e){return typeof e=="object"},fu=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Ia=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},Ua=Math.abs,WS="left",jS="top",qg="right",$g="bottom",ta="width",na="height",Lu="Right",Du="Left",Iu="Top",Uu="Bottom",Cn="padding",gr="margin",xl="Width",Kg="Height",Dn="px",_r=function(e){return Pt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},lT=function(e){var t=_r(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},hx=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},gs=function(e,t){var n=t&&_r(e)[bm]!=="matrix(1, 0, 0, 1, 0, 0)"&&$e.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},vd=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},XS=function(e){var t=[],n=e.labels,r=e.duration(),a;for(a in n)t.push(n[a]/r);return t},uT=function(e){return function(t){return $e.utils.snap(XS(e),t)}},Zg=function(e){var t=$e.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(r,a){return r-a});return n?function(r,a,l){l===void 0&&(l=.001);var c;if(!a)return t(r);if(a>0){for(r-=l,c=0;c<n.length;c++)if(n[c]>=r)return n[c];return n[c-1]}else for(c=n.length,r+=l;c--;)if(n[c]<=r)return n[c];return n[0]}:function(r,a,l){l===void 0&&(l=.001);var c=t(r);return!a||Math.abs(c-r)<l||c-r<0==a<0?c:t(a<0?r-e:r+e)}},cT=function(e){return function(t,n){return Zg(XS(e))(t,n.direction)}},hf=function(e,t,n,r){return n.split(",").forEach(function(a){return e(t,a,r)})},Gn=function(e,t,n,r,a){return e.addEventListener(t,n,{passive:!r,capture:!!a})},Vn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},pf=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},px={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},mf={toggleActions:"play",anticipatePin:0},xd={top:0,left:0,center:.5,bottom:1,right:1},Kf=function(e,t){if(qi(e)){var n=e.indexOf("="),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in xd?xd[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},gf=function(e,t,n,r,a,l,c,f){var h=a.startColor,p=a.endColor,_=a.fontSize,g=a.indent,m=a.fontWeight,E=Kt.createElement("div"),M=sa(n)||uo(n,"pinType")==="fixed",x=e.indexOf("scroller")!==-1,y=M?Xt:n.tagName==="IFRAME"?n.contentDocument.body:n,b=e.indexOf("start")!==-1,P=b?h:p,T="border-color:"+P+";font-size:"+_+";color:"+P+";font-weight:"+m+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return T+="position:"+((x||f)&&M?"fixed;":"absolute;"),(x||f||!M)&&(T+=(r===In?qg:$g)+":"+(l+parseFloat(g))+"px;"),c&&(T+="box-sizing:border-box;text-align:left;width:"+c.offsetWidth+"px;"),E._isStart=b,E.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),E.style.cssText=T,E.innerText=t||t===0?e+"-"+t:e,y.children[0]?y.insertBefore(E,y.children[0]):y.appendChild(E),E._offset=E["offset"+r.op.d2],Zf(E,0,r,b),E},Zf=function(e,t,n,r){var a={display:"block"},l=n[r?"os2":"p2"],c=n[r?"p2":"os2"];e._isFlipped=r,a[n.a+"Percent"]=r?-100:0,a[n.a]=r?"1px":0,a["border"+l+xl]=1,a["border"+c+xl]=0,a[n.p]=t+"px",$e.set(e,a)},bt=[],Dm={},Yu,mx=function(){return oi()-Sr>34&&(Yu||(Yu=requestAnimationFrame(ys)))},Fa=function(){(!_i||!_i.isPressed||_i.startX>Xt.clientWidth)&&(Nt.cache++,_i?Yu||(Yu=requestAnimationFrame(ys)):ys(),Sr||aa("scrollStart"),Sr=oi())},Ap=function(){zS=Pt.innerWidth,kS=Pt.innerHeight},Eu=function(e){Nt.cache++,(e===!0||!si&&!OS&&!Kt.fullscreenElement&&!Kt.webkitFullscreenElement&&(!Pm||zS!==Pt.innerWidth||Math.abs(Pt.innerHeight-kS)>Pt.innerHeight*.25))&&_d.restart(!0)},oa={},fT=[],YS=function o(){return Vn(Et,"scrollEnd",o)||qo(!0)},aa=function(e){return oa[e]&&oa[e].map(function(t){return t()})||fT},Yi=[],qS=function(e){for(var t=0;t<Yi.length;t+=5)(!e||Yi[t+4]&&Yi[t+4].query===e)&&(Yi[t].style.cssText=Yi[t+1],Yi[t].getBBox&&Yi[t].setAttribute("transform",Yi[t+2]||""),Yi[t+3].uncache=1)},$S=function(){Nt.cache++,Nt.forEach(function(e){return ui(e)&&(e.rec=e())})},Qg=function(e,t){var n;for(vi=0;vi<bt.length;vi++)n=bt[vi],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));co=!0,t&&qS(t),t||aa("revert")},KS=function(e,t){Nt.cache++,(t||!xi)&&Nt.forEach(function(n){return ui(n)&&n.cacheID++&&(n.rec=0)}),qi(e)&&(Xg=e,Pt.history.scrollRestoration!==e&&(Pt.history.scrollRestoration=e))},xi,ia=0,gx,dT=function(){if(gx!==ia){var e=gx=ia;requestAnimationFrame(function(){return e===ia&&qo(!0)})}},ZS=function(){Xt.appendChild(ll),Yg=!_i&&ll.offsetHeight||Pt.innerHeight,Xt.removeChild(ll)},_x=function(e){return Xu(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},qo=function(e,t){if(Ki=Kt.documentElement,Xt=Kt.body,jg=[Pt,Kt,Ki,Xt],Sr&&!e&&!co){Gn(Et,"scrollEnd",YS);return}ZS(),xi=Et.isRefreshing=!0,co||$S();var n=aa("refreshInit");FS&&Et.sort(),t||Qg(),Nt.forEach(function(r){ui(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),bt.slice(0).forEach(function(r){return r.refresh()}),co=!1,bt.forEach(function(r){if(r._subPinOffset&&r.pin){var a=r.vars.horizontal?"offsetWidth":"offsetHeight",l=r.pin[a];r.revert(!0,1),r.adjustPinSpacing(r.pin[a]-l),r.refresh()}}),Lm=1,_x(!0),bt.forEach(function(r){var a=qr(r.scroller,r._dir),l=r.vars.end==="max"||r._endClamp&&r.end>a,c=r._startClamp&&r.start>=a;(l||c)&&r.setPositions(c?a-1:r.start,l?Math.max(c?a:r.start+1,a):r.end,!0)}),_x(!1),Lm=0,n.forEach(function(r){return r&&r.render&&r.render(-1)}),Nt.forEach(function(r){ui(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),KS(Xg,1),_d.pause(),ia++,xi=2,ys(2),bt.forEach(function(r){return ui(r.vars.onRefresh)&&r.vars.onRefresh(r)}),xi=Et.isRefreshing=!1,aa("refresh")},Im=0,Qf=1,Fu,ys=function(e){if(e===2||!xi&&!co){Et.isUpdating=!0,Fu&&Fu.update(0);var t=bt.length,n=oi(),r=n-Tp>=50,a=t&&bt[0].scroll();if(Qf=Im>a?-1:1,xi||(Im=a),r&&(Sr&&!Cd&&n-Sr>200&&(Sr=0,aa("scrollEnd")),xu=Tp,Tp=n),Qf<0){for(vi=t;vi-- >0;)bt[vi]&&bt[vi].update(0,r);Qf=1}else for(vi=0;vi<t;vi++)bt[vi]&&bt[vi].update(0,r);Et.isUpdating=!1}Yu=0},Um=[WS,jS,$g,qg,gr+Uu,gr+Lu,gr+Iu,gr+Du,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Jf=Um.concat([ta,na,"boxSizing","max"+xl,"max"+Kg,"position",gr,Cn,Cn+Iu,Cn+Lu,Cn+Uu,Cn+Du]),hT=function(e,t,n){ul(n);var r=e._gsap;if(r.spacerIsNative)ul(r.spacerState);else if(e._gsap.swappedIn){var a=t.parentNode;a&&(a.insertBefore(e,t),a.removeChild(t))}e._gsap.swappedIn=!1},Cp=function(e,t,n,r){if(!e._gsap.swappedIn){for(var a=Um.length,l=t.style,c=e.style,f;a--;)f=Um[a],l[f]=n[f];l.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(l.display="inline-block"),c[$g]=c[qg]="auto",l.flexBasis=n.flexBasis||"auto",l.overflow="visible",l.boxSizing="border-box",l[ta]=vd(e,yi)+Dn,l[na]=vd(e,In)+Dn,l[Cn]=c[gr]=c[jS]=c[WS]="0",ul(r),c[ta]=c["max"+xl]=n[ta],c[na]=c["max"+Kg]=n[na],c[Cn]=n[Cn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},pT=/([A-Z])/g,ul=function(e){if(e){var t=e.t.style,n=e.length,r=0,a,l;for((e.t._gsap||$e.core.getCache(e.t)).uncache=1;r<n;r+=2)l=e[r+1],a=e[r],l?t[a]=l:t[a]&&t.removeProperty(a.replace(pT,"-$1").toLowerCase())}},_f=function(e){for(var t=Jf.length,n=e.style,r=[],a=0;a<t;a++)r.push(Jf[a],n[Jf[a]]);return r.t=e,r},mT=function(e,t,n){for(var r=[],a=e.length,l=n?8:0,c;l<a;l+=2)c=e[l],r.push(c,c in t?t[c]:e[l+1]);return r.t=e.t,r},ed={left:0,top:0},vx=function(e,t,n,r,a,l,c,f,h,p,_,g,m,E){ui(e)&&(e=e(f)),qi(e)&&e.substr(0,3)==="max"&&(e=g+(e.charAt(4)==="="?Kf("0"+e.substr(3),n):0));var M=m?m.time():0,x,y,b;if(m&&m.seek(0),isNaN(e)||(e=+e),Mu(e))m&&(e=$e.utils.mapRange(m.scrollTrigger.start,m.scrollTrigger.end,0,g,e)),c&&Zf(c,n,r,!0);else{ui(t)&&(t=t(f));var P=(e||"0").split(" "),T,O,I,L;b=Ni(t,f)||Xt,T=gs(b)||{},(!T||!T.left&&!T.top)&&_r(b).display==="none"&&(L=b.style.display,b.style.display="block",T=gs(b),L?b.style.display=L:b.style.removeProperty("display")),O=Kf(P[0],T[r.d]),I=Kf(P[1]||"0",n),e=T[r.p]-h[r.p]-p+O+a-I,c&&Zf(c,I,r,n-I<20||c._isStart&&I>20),n-=n-I}if(E&&(f[E]=e||-.001,e<0&&(e=0)),l){var k=e+n,C=l._isStart;x="scroll"+r.d2,Zf(l,k,r,C&&k>20||!C&&(_?Math.max(Xt[x],Ki[x]):l.parentNode[x])<=k+1),_&&(h=gs(c),_&&(l.style[r.op.p]=h[r.op.p]-r.op.m-l._offset+Dn))}return m&&b&&(x=gs(b),m.seek(g),y=gs(b),m._caScrollDist=x[r.p]-y[r.p],e=e/m._caScrollDist*g),m&&m.seek(M),m?e:Math.round(e)},gT=/(webkit|moz|length|cssText|inset)/i,xx=function(e,t,n,r){if(e.parentNode!==t){var a=e.style,l,c;if(t===Xt){e._stOrig=a.cssText,c=_r(e);for(l in c)!+l&&!gT.test(l)&&c[l]&&typeof a[l]=="string"&&l!=="0"&&(a[l]=c[l]);a.top=n,a.left=r}else a.cssText=e._stOrig;$e.core.getCache(e).uncache=1,t.appendChild(e)}},QS=function(e,t,n){var r=t,a=r;return function(l){var c=Math.round(e());return c!==r&&c!==a&&Math.abs(c-r)>3&&Math.abs(c-a)>3&&(l=c,n&&n()),a=r,r=Math.round(l),r}},vf=function(e,t,n){var r={};r[t.p]="+="+n,$e.set(e,r)},yx=function(e,t){var n=vo(e,t),r="_scroll"+t.p2,a=function l(c,f,h,p,_){var g=l.tween,m=f.onComplete,E={};h=h||n();var M=QS(n,h,function(){g.kill(),l.tween=0});return _=p&&_||0,p=p||c-h,g&&g.kill(),f[r]=c,f.inherit=!1,f.modifiers=E,E[r]=function(){return M(h+p*g.ratio+_*g.ratio*g.ratio)},f.onUpdate=function(){Nt.cache++,l.tween&&ys()},f.onComplete=function(){l.tween=0,m&&m.call(g)},g=l.tween=$e.to(e,f),g};return e[r]=n,n.wheelHandler=function(){return a.tween&&a.tween.kill()&&(a.tween=0)},Gn(e,"wheel",n.wheelHandler),Et.isTouch&&Gn(e,"touchmove",n.wheelHandler),a},Et=(function(){function o(t,n){Za||o.register($e)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Nm(this),this.init(t,n)}var e=o.prototype;return e.init=function(n,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!yu){this.update=this.refresh=this.kill=Wr;return}n=hx(qi(n)||Mu(n)||n.nodeType?{trigger:n}:n,mf);var a=n,l=a.onUpdate,c=a.toggleClass,f=a.id,h=a.onToggle,p=a.onRefresh,_=a.scrub,g=a.trigger,m=a.pin,E=a.pinSpacing,M=a.invalidateOnRefresh,x=a.anticipatePin,y=a.onScrubComplete,b=a.onSnapComplete,P=a.once,T=a.snap,O=a.pinReparent,I=a.pinSpacer,L=a.containerAnimation,k=a.fastScrollEnd,C=a.preventOverlaps,A=n.horizontal||n.containerAnimation&&n.horizontal!==!1?yi:In,H=!_&&_!==0,Y=Ni(n.scroller||Pt),K=$e.core.getCache(Y),se=sa(Y),ce=("pinType"in n?n.pinType:uo(Y,"pinType")||se&&"fixed")==="fixed",ne=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],Z=H&&n.toggleActions.split(" "),V="markers"in n?n.markers:mf.markers,ue=se?0:parseFloat(_r(Y)["border"+A.p2+xl])||0,U=this,z=n.onRefreshInit&&function(){return n.onRefreshInit(U)},ae=oT(Y,se,A),ke=aT(Y,se),Q=0,he=0,ye=0,ge=vo(Y,A),Te,Pe,et,yt,lt,tt,j,Wt,dt,J,je,Rt,qe,F,N,ie,ve,_e,me,De,Re,Ue,mt,Ee,be,st,it,Ve,St,ot,Lt,G,Ne,de,pe,Le,Ie,ht,Ft;if(U._startClamp=U._endClamp=!1,U._dir=A,x*=45,U.scroller=Y,U.scroll=L?L.time.bind(L):ge,yt=ge(),co&&ge.rec==null&&(ge.rec=yt),U.vars=n,r=r||n.animation,"refreshPriority"in n&&(FS=1,n.refreshPriority===-9999&&(Fu=U)),K.tweenScroll=K.tweenScroll||{top:yx(Y,In),left:yx(Y,yi)},U.tweenTo=Te=K.tweenScroll[A.p],U.scrubDuration=function(Fe){Ne=Mu(Fe)&&Fe,Ne?G?G.duration(Fe):G=$e.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Ne,paused:!0,onComplete:function(){return y&&y(U)}}):(G&&G.progress(1).kill(),G=0)},r&&(r.vars.lazy=!1,r._initted&&!U.isReverted||r.vars.immediateRender!==!1&&n.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),U.animation=r.pause(),r.scrollTrigger=U,U.scrubDuration(_),ot=0,f||(f=r.vars.id)),T&&((!Go(T)||T.push)&&(T={snapTo:T}),"scrollBehavior"in Xt.style&&$e.set(se?[Xt,Ki]:Y,{scrollBehavior:"auto"}),Nt.forEach(function(Fe){return ui(Fe)&&Fe.target===(se?Kt.scrollingElement||Ki:Y)&&(Fe.smooth=!1)}),et=ui(T.snapTo)?T.snapTo:T.snapTo==="labels"?uT(r):T.snapTo==="labelsDirectional"?cT(r):T.directional!==!1?function(Fe,ut){return Zg(T.snapTo)(Fe,oi()-he<500?0:ut.direction)}:$e.utils.snap(T.snapTo),de=T.duration||{min:.1,max:2},de=Go(de)?Nu(de.min,de.max):Nu(de,de),pe=$e.delayedCall(T.delay||Ne/2||.1,function(){var Fe=ge(),ut=oi()-he<500,Qe=Te.tween;if((ut||Math.abs(U.getVelocity())<10)&&!Qe&&!Cd&&Q!==Fe){var at=(Fe-tt)/F,rn=r&&!H?r.totalProgress():at,Mt=ut?0:(rn-Lt)/(oi()-xu)*1e3||0,jt=$e.utils.clamp(-at,1-at,Ua(Mt/2)*Mt/.185),yn=at+(T.inertia===!1?0:jt),Yt,qt,Dt=T,Zn=Dt.onStart,Qt=Dt.onInterrupt,Xn=Dt.onComplete;if(Yt=et(yn,U),Mu(Yt)||(Yt=yn),qt=Math.max(0,Math.round(tt+Yt*F)),Fe<=j&&Fe>=tt&&qt!==Fe){if(Qe&&!Qe._initted&&Qe.data<=Ua(qt-Fe))return;T.inertia===!1&&(jt=Yt-at),Te(qt,{duration:de(Ua(Math.max(Ua(yn-rn),Ua(Yt-rn))*.185/Mt/.05||0)),ease:T.ease||"power3",data:Ua(qt-Fe),onInterrupt:function(){return pe.restart(!0)&&Qt&&Ia(U,Qt)},onComplete:function(){U.update(),Q=ge(),r&&!H&&(G?G.resetTo("totalProgress",Yt,r._tTime/r._tDur):r.progress(Yt)),ot=Lt=r&&!H?r.totalProgress():U.progress,b&&b(U),Xn&&Ia(U,Xn)}},Fe,jt*F,qt-Fe-jt*F),Zn&&Ia(U,Zn,Te.tween)}}else U.isActive&&Q!==Fe&&pe.restart(!0)}).pause()),f&&(Dm[f]=U),g=U.trigger=Ni(g||m!==!0&&m),Ft=g&&g._gsap&&g._gsap.stRevert,Ft&&(Ft=Ft(U)),m=m===!0?g:Ni(m),qi(c)&&(c={targets:g,className:c}),m&&(E===!1||E===gr||(E=!E&&m.parentNode&&m.parentNode.style&&_r(m.parentNode).display==="flex"?!1:Cn),U.pin=m,Pe=$e.core.getCache(m),Pe.spacer?N=Pe.pinState:(I&&(I=Ni(I),I&&!I.nodeType&&(I=I.current||I.nativeElement),Pe.spacerIsNative=!!I,I&&(Pe.spacerState=_f(I))),Pe.spacer=_e=I||Kt.createElement("div"),_e.classList.add("pin-spacer"),f&&_e.classList.add("pin-spacer-"+f),Pe.pinState=N=_f(m)),n.force3D!==!1&&$e.set(m,{force3D:!0}),U.spacer=_e=Pe.spacer,St=_r(m),Ee=St[E+A.os2],De=$e.getProperty(m),Re=$e.quickSetter(m,A.a,Dn),Cp(m,_e,St),ve=_f(m)),V){Rt=Go(V)?hx(V,px):px,J=gf("scroller-start",f,Y,A,Rt,0),je=gf("scroller-end",f,Y,A,Rt,0,J),me=J["offset"+A.op.d2];var on=Ni(uo(Y,"content")||Y);Wt=this.markerStart=gf("start",f,on,A,Rt,me,0,L),dt=this.markerEnd=gf("end",f,on,A,Rt,me,0,L),L&&(ht=$e.quickSetter([Wt,dt],A.a,Dn)),!ce&&!(Zr.length&&uo(Y,"fixedMarkers")===!0)&&(lT(se?Xt:Y),$e.set([J,je],{force3D:!0}),st=$e.quickSetter(J,A.a,Dn),Ve=$e.quickSetter(je,A.a,Dn))}if(L){var ze=L.vars.onUpdate,Ke=L.vars.onUpdateParams;L.eventCallback("onUpdate",function(){U.update(0,0,1),ze&&ze.apply(L,Ke||[])})}if(U.previous=function(){return bt[bt.indexOf(U)-1]},U.next=function(){return bt[bt.indexOf(U)+1]},U.revert=function(Fe,ut){if(!ut)return U.kill(!0);var Qe=Fe!==!1||!U.enabled,at=si;Qe!==U.isReverted&&(Qe&&(Le=Math.max(ge(),U.scroll.rec||0),ye=U.progress,Ie=r&&r.progress()),Wt&&[Wt,dt,J,je].forEach(function(rn){return rn.style.display=Qe?"none":"block"}),Qe&&(si=U,U.update(Qe)),m&&(!O||!U.isActive)&&(Qe?hT(m,_e,N):Cp(m,_e,_r(m),be)),Qe||U.update(Qe),si=at,U.isReverted=Qe)},U.refresh=function(Fe,ut,Qe,at){if(!((si||!U.enabled)&&!ut)){if(m&&Fe&&Sr){Gn(o,"scrollEnd",YS);return}!xi&&z&&z(U),si=U,Te.tween&&!Qe&&(Te.tween.kill(),Te.tween=0),G&&G.pause(),M&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(an){return an.vars.immediateRender&&an.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),U.isReverted||U.revert(!0,!0),U._subPinOffset=!1;var rn=ae(),Mt=ke(),jt=L?L.duration():qr(Y,A),yn=F<=.01||!F,Yt=0,qt=at||0,Dt=Go(Qe)?Qe.end:n.end,Zn=n.endTrigger||g,Qt=Go(Qe)?Qe.start:n.start||(n.start===0||!g?0:m?"0 0":"0 100%"),Xn=U.pinnedContainer=n.pinnedContainer&&Ni(n.pinnedContainer,U),D=g&&Math.max(0,bt.indexOf(U))||0,X=D,te,re,$,Ae,xe,Oe,He,pt,gt,Xe,xt,Ut,Tt;for(V&&Go(Qe)&&(Ut=$e.getProperty(J,A.p),Tt=$e.getProperty(je,A.p));X-- >0;)Oe=bt[X],Oe.end||Oe.refresh(0,1)||(si=U),He=Oe.pin,He&&(He===g||He===m||He===Xn)&&!Oe.isReverted&&(Xe||(Xe=[]),Xe.unshift(Oe),Oe.revert(!0,!0)),Oe!==bt[X]&&(D--,X--);for(ui(Qt)&&(Qt=Qt(U)),Qt=ux(Qt,"start",U),tt=vx(Qt,g,rn,A,ge(),Wt,J,U,Mt,ue,ce,jt,L,U._startClamp&&"_startClamp")||(m?-.001:0),ui(Dt)&&(Dt=Dt(U)),qi(Dt)&&!Dt.indexOf("+=")&&(~Dt.indexOf(" ")?Dt=(qi(Qt)?Qt.split(" ")[0]:"")+Dt:(Yt=Kf(Dt.substr(2),rn),Dt=qi(Qt)?Qt:(L?$e.utils.mapRange(0,L.duration(),L.scrollTrigger.start,L.scrollTrigger.end,tt):tt)+Yt,Zn=g)),Dt=ux(Dt,"end",U),j=Math.max(tt,vx(Dt||(Zn?"100% 0":jt),Zn,rn,A,ge()+Yt,dt,je,U,Mt,ue,ce,jt,L,U._endClamp&&"_endClamp"))||-.001,Yt=0,X=D;X--;)Oe=bt[X]||{},He=Oe.pin,He&&Oe.start-Oe._pinPush<=tt&&!L&&Oe.end>0&&(te=Oe.end-(U._startClamp?Math.max(0,Oe.start):Oe.start),(He===g&&Oe.start-Oe._pinPush<tt||He===Xn)&&isNaN(Qt)&&(Yt+=te*(1-Oe.progress)),He===m&&(qt+=te));if(tt+=Yt,j+=Yt,U._startClamp&&(U._startClamp+=Yt),U._endClamp&&!xi&&(U._endClamp=j||-.001,j=Math.min(j,qr(Y,A))),F=j-tt||(tt-=.01)&&.001,yn&&(ye=$e.utils.clamp(0,1,$e.utils.normalize(tt,j,Le))),U._pinPush=qt,Wt&&Yt&&(te={},te[A.a]="+="+Yt,Xn&&(te[A.p]="-="+ge()),$e.set([Wt,dt],te)),m&&!(Lm&&U.end>=qr(Y,A)))te=_r(m),Ae=A===In,$=ge(),Ue=parseFloat(De(A.a))+qt,!jt&&j>1&&(xt=(se?Kt.scrollingElement||Ki:Y).style,xt={style:xt,value:xt["overflow"+A.a.toUpperCase()]},se&&_r(Xt)["overflow"+A.a.toUpperCase()]!=="scroll"&&(xt.style["overflow"+A.a.toUpperCase()]="scroll")),Cp(m,_e,te),ve=_f(m),re=gs(m,!0),pt=ce&&vo(Y,Ae?yi:In)(),E?(be=[E+A.os2,F+qt+Dn],be.t=_e,X=E===Cn?vd(m,A)+F+qt:0,X&&(be.push(A.d,X+Dn),_e.style.flexBasis!=="auto"&&(_e.style.flexBasis=X+Dn)),ul(be),Xn&&bt.forEach(function(an){an.pin===Xn&&an.vars.pinSpacing!==!1&&(an._subPinOffset=!0)}),ce&&ge(Le)):(X=vd(m,A),X&&_e.style.flexBasis!=="auto"&&(_e.style.flexBasis=X+Dn)),ce&&(xe={top:re.top+(Ae?$-tt:pt)+Dn,left:re.left+(Ae?pt:$-tt)+Dn,boxSizing:"border-box",position:"fixed"},xe[ta]=xe["max"+xl]=Math.ceil(re.width)+Dn,xe[na]=xe["max"+Kg]=Math.ceil(re.height)+Dn,xe[gr]=xe[gr+Iu]=xe[gr+Lu]=xe[gr+Uu]=xe[gr+Du]="0",xe[Cn]=te[Cn],xe[Cn+Iu]=te[Cn+Iu],xe[Cn+Lu]=te[Cn+Lu],xe[Cn+Uu]=te[Cn+Uu],xe[Cn+Du]=te[Cn+Du],ie=mT(N,xe,O),xi&&ge(0)),r?(gt=r._initted,Ep(1),r.render(r.duration(),!0,!0),mt=De(A.a)-Ue+F+qt,it=Math.abs(F-mt)>1,ce&&it&&ie.splice(ie.length-2,2),r.render(0,!0,!0),gt||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),Ep(0)):mt=F,xt&&(xt.value?xt.style["overflow"+A.a.toUpperCase()]=xt.value:xt.style.removeProperty("overflow-"+A.a));else if(g&&ge()&&!L)for(re=g.parentNode;re&&re!==Xt;)re._pinOffset&&(tt-=re._pinOffset,j-=re._pinOffset),re=re.parentNode;Xe&&Xe.forEach(function(an){return an.revert(!1,!0)}),U.start=tt,U.end=j,yt=lt=xi?Le:ge(),!L&&!xi&&!co&&(yt<Le&&ge(Le),U.scroll.rec=0),U.revert(!1,!0),he=oi(),pe&&(Q=-1,pe.restart(!0)),si=0,r&&H&&(r._initted||Ie)&&r.progress()!==Ie&&r.progress(Ie||0,!0).render(r.time(),!0,!0),(yn||ye!==U.progress||L||M||r&&!r._initted)&&(r&&!H&&(r._initted||ye||r.vars.immediateRender!==!1)&&r.totalProgress(L&&tt<-.001&&!ye?$e.utils.normalize(tt,j,0):ye,!0),U.progress=yn||(yt-tt)/F===ye?0:ye),m&&E&&(_e._pinOffset=Math.round(U.progress*mt)),G&&G.invalidate(),isNaN(Ut)||(Ut-=$e.getProperty(J,A.p),Tt-=$e.getProperty(je,A.p),vf(J,A,Ut),vf(Wt,A,Ut-(at||0)),vf(je,A,Tt),vf(dt,A,Tt-(at||0))),yn&&!xi&&U.update(),p&&!xi&&!qe&&(qe=!0,p(U),qe=!1)}},U.getVelocity=function(){return(ge()-lt)/(oi()-xu)*1e3||0},U.endAnimation=function(){fu(U.callbackAnimation),r&&(G?G.progress(1):r.paused()?H||fu(r,U.direction<0,1):fu(r,r.reversed()))},U.labelToScroll=function(Fe){return r&&r.labels&&(tt||U.refresh()||tt)+r.labels[Fe]/r.duration()*F||0},U.getTrailing=function(Fe){var ut=bt.indexOf(U),Qe=U.direction>0?bt.slice(0,ut).reverse():bt.slice(ut+1);return(qi(Fe)?Qe.filter(function(at){return at.vars.preventOverlaps===Fe}):Qe).filter(function(at){return U.direction>0?at.end<=tt:at.start>=j})},U.update=function(Fe,ut,Qe){if(!(L&&!Qe&&!Fe)){var at=xi===!0?Le:U.scroll(),rn=Fe?0:(at-tt)/F,Mt=rn<0?0:rn>1?1:rn||0,jt=U.progress,yn,Yt,qt,Dt,Zn,Qt,Xn,D;if(ut&&(lt=yt,yt=L?ge():at,T&&(Lt=ot,ot=r&&!H?r.totalProgress():Mt)),x&&m&&!si&&!ff&&Sr&&(!Mt&&tt<at+(at-lt)/(oi()-xu)*x?Mt=1e-4:Mt===1&&j>at+(at-lt)/(oi()-xu)*x&&(Mt=.9999)),Mt!==jt&&U.enabled){if(yn=U.isActive=!!Mt&&Mt<1,Yt=!!jt&&jt<1,Qt=yn!==Yt,Zn=Qt||!!Mt!=!!jt,U.direction=Mt>jt?1:-1,U.progress=Mt,Zn&&!si&&(qt=Mt&&!jt?0:Mt===1?1:jt===1?2:3,H&&(Dt=!Qt&&Z[qt+1]!=="none"&&Z[qt+1]||Z[qt],D=r&&(Dt==="complete"||Dt==="reset"||Dt in r))),C&&(Qt||D)&&(D||_||!r)&&(ui(C)?C(U):U.getTrailing(C).forEach(function($){return $.endAnimation()})),H||(G&&!si&&!ff?(G._dp._time-G._start!==G._time&&G.render(G._dp._time-G._start),G.resetTo?G.resetTo("totalProgress",Mt,r._tTime/r._tDur):(G.vars.totalProgress=Mt,G.invalidate().restart())):r&&r.totalProgress(Mt,!!(si&&(he||Fe)))),m){if(Fe&&E&&(_e.style[E+A.os2]=Ee),!ce)Re(Su(Ue+mt*Mt));else if(Zn){if(Xn=!Fe&&Mt>jt&&j+1>at&&at+1>=qr(Y,A),O)if(!Fe&&(yn||Xn)){var X=gs(m,!0),te=at-tt;xx(m,Xt,X.top+(A===In?te:0)+Dn,X.left+(A===In?0:te)+Dn)}else xx(m,_e);ul(yn||Xn?ie:ve),it&&Mt<1&&yn||Re(Ue+(Mt===1&&!Xn?mt:0))}}T&&!Te.tween&&!si&&!ff&&pe.restart(!0),c&&(Qt||P&&Mt&&(Mt<1||!wp))&&Xu(c.targets).forEach(function($){return $.classList[yn||P?"add":"remove"](c.className)}),l&&!H&&!Fe&&l(U),Zn&&!si?(H&&(D&&(Dt==="complete"?r.pause().totalProgress(1):Dt==="reset"?r.restart(!0).pause():Dt==="restart"?r.restart(!0):r[Dt]()),l&&l(U)),(Qt||!wp)&&(h&&Qt&&Ia(U,h),ne[qt]&&Ia(U,ne[qt]),P&&(Mt===1?U.kill(!1,1):ne[qt]=0),Qt||(qt=Mt===1?1:3,ne[qt]&&Ia(U,ne[qt]))),k&&!yn&&Math.abs(U.getVelocity())>(Mu(k)?k:2500)&&(fu(U.callbackAnimation),G?G.progress(1):fu(r,Dt==="reverse"?1:!Mt,1))):H&&l&&!si&&l(U)}if(Ve){var re=L?at/L.duration()*(L._caScrollDist||0):at;st(re+(J._isFlipped?1:0)),Ve(re)}ht&&ht(-at/L.duration()*(L._caScrollDist||0))}},U.enable=function(Fe,ut){U.enabled||(U.enabled=!0,Gn(Y,"resize",Eu),se||Gn(Y,"scroll",Fa),z&&Gn(o,"refreshInit",z),Fe!==!1&&(U.progress=ye=0,yt=lt=Q=ge()),ut!==!1&&U.refresh())},U.getTween=function(Fe){return Fe&&Te?Te.tween:G},U.setPositions=function(Fe,ut,Qe,at){if(L){var rn=L.scrollTrigger,Mt=L.duration(),jt=rn.end-rn.start;Fe=rn.start+jt*Fe/Mt,ut=rn.start+jt*ut/Mt}U.refresh(!1,!1,{start:cx(Fe,Qe&&!!U._startClamp),end:cx(ut,Qe&&!!U._endClamp)},at),U.update()},U.adjustPinSpacing=function(Fe){if(be&&Fe){var ut=be.indexOf(A.d)+1;be[ut]=parseFloat(be[ut])+Fe+Dn,be[1]=parseFloat(be[1])+Fe+Dn,ul(be)}},U.disable=function(Fe,ut){if(Fe!==!1&&U.revert(!0,!0),U.enabled&&(U.enabled=U.isActive=!1,ut||G&&G.pause(),Le=0,Pe&&(Pe.uncache=1),z&&Vn(o,"refreshInit",z),pe&&(pe.pause(),Te.tween&&Te.tween.kill()&&(Te.tween=0)),!se)){for(var Qe=bt.length;Qe--;)if(bt[Qe].scroller===Y&&bt[Qe]!==U)return;Vn(Y,"resize",Eu),se||Vn(Y,"scroll",Fa)}},U.kill=function(Fe,ut){U.disable(Fe,ut),G&&!ut&&G.kill(),f&&delete Dm[f];var Qe=bt.indexOf(U);Qe>=0&&bt.splice(Qe,1),Qe===vi&&Qf>0&&vi--,Qe=0,bt.forEach(function(at){return at.scroller===U.scroller&&(Qe=1)}),Qe||xi||co||(U.scroll.rec=0),r&&(r.scrollTrigger=null,Fe&&r.revert({kill:!1}),ut||r.kill()),Wt&&[Wt,dt,J,je].forEach(function(at){return at.parentNode&&at.parentNode.removeChild(at)}),Fu===U&&(Fu=0),m&&(Pe&&(Pe.uncache=1),Qe=0,bt.forEach(function(at){return at.pin===m&&Qe++}),Qe||(Pe.spacer=0)),n.onKill&&n.onKill(U)},bt.push(U),U.enable(!1,!1),Ft&&Ft(U),r&&r.add&&!F){var _t=U.update;U.update=function(){U.update=_t,Nt.cache++,tt||j||U.refresh()},$e.delayedCall(.01,U.update),F=.01,tt=j=0}else U.refresh();m&&dT()},o.register=function(n){return Za||($e=n||HS(),BS()&&window.document&&o.enable(),Za=yu),Za},o.defaults=function(n){if(n)for(var r in n)mf[r]=n[r];return mf},o.disable=function(n,r){yu=0,bt.forEach(function(l){return l[r?"kill":"disable"](n)}),Vn(Pt,"wheel",Fa),Vn(Kt,"scroll",Fa),clearInterval(cf),Vn(Kt,"touchcancel",Wr),Vn(Xt,"touchstart",Wr),hf(Vn,Kt,"pointerdown,touchstart,mousedown",fx),hf(Vn,Kt,"pointerup,touchend,mouseup",dx),_d.kill(),df(Vn);for(var a=0;a<Nt.length;a+=3)pf(Vn,Nt[a],Nt[a+1]),pf(Vn,Nt[a],Nt[a+2])},o.enable=function(){if(Pt=window,Kt=document,Ki=Kt.documentElement,Xt=Kt.body,$e){if(Xu=$e.utils.toArray,Nu=$e.utils.clamp,Nm=$e.core.context||Wr,Ep=$e.core.suppressOverwrites||Wr,Xg=Pt.history.scrollRestoration||"auto",Im=Pt.pageYOffset||0,$e.core.globals("ScrollTrigger",o),Xt){yu=1,ll=document.createElement("div"),ll.style.height="100vh",ll.style.position="absolute",ZS(),sT(),wn.register($e),o.isTouch=wn.isTouch,Js=wn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Pm=wn.isTouch===1,Gn(Pt,"wheel",Fa),jg=[Pt,Kt,Ki,Xt],$e.matchMedia?(o.matchMedia=function(p){var _=$e.matchMedia(),g;for(g in p)_.add(g,p[g]);return _},$e.addEventListener("matchMediaInit",function(){$S(),Qg()}),$e.addEventListener("matchMediaRevert",function(){return qS()}),$e.addEventListener("matchMedia",function(){qo(0,1),aa("matchMedia")}),$e.matchMedia().add("(orientation: portrait)",function(){return Ap(),Ap})):console.warn("Requires GSAP 3.11.0 or later"),Ap(),Gn(Kt,"scroll",Fa);var n=Xt.hasAttribute("style"),r=Xt.style,a=r.borderTopStyle,l=$e.core.Animation.prototype,c,f;for(l.revert||Object.defineProperty(l,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",c=gs(Xt),In.m=Math.round(c.top+In.sc())||0,yi.m=Math.round(c.left+yi.sc())||0,a?r.borderTopStyle=a:r.removeProperty("border-top-style"),n||(Xt.setAttribute("style",""),Xt.removeAttribute("style")),cf=setInterval(mx,250),$e.delayedCall(.5,function(){return ff=0}),Gn(Kt,"touchcancel",Wr),Gn(Xt,"touchstart",Wr),hf(Gn,Kt,"pointerdown,touchstart,mousedown",fx),hf(Gn,Kt,"pointerup,touchend,mouseup",dx),bm=$e.utils.checkPrefix("transform"),Jf.push(bm),Za=oi(),_d=$e.delayedCall(.2,qo).pause(),Qa=[Kt,"visibilitychange",function(){var p=Pt.innerWidth,_=Pt.innerHeight;Kt.hidden?(ax=p,lx=_):(ax!==p||lx!==_)&&Eu()},Kt,"DOMContentLoaded",qo,Pt,"load",qo,Pt,"resize",Eu],df(Gn),bt.forEach(function(p){return p.enable(0,1)}),f=0;f<Nt.length;f+=3)pf(Vn,Nt[f],Nt[f+1]),pf(Vn,Nt[f],Nt[f+2])}else if(Kt){var h=function p(){o.enable(),Kt.removeEventListener("DOMContentLoaded",p)};Kt.addEventListener("DOMContentLoaded",h)}}},o.config=function(n){"limitCallbacks"in n&&(wp=!!n.limitCallbacks);var r=n.syncInterval;r&&clearInterval(cf)||(cf=r)&&setInterval(mx,r),"ignoreMobileResize"in n&&(Pm=o.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(df(Vn)||df(Gn,n.autoRefreshEvents||"none"),OS=(n.autoRefreshEvents+"").indexOf("resize")===-1)},o.scrollerProxy=function(n,r){var a=Ni(n),l=Nt.indexOf(a),c=sa(a);~l&&Nt.splice(l,c?6:2),r&&(c?Zr.unshift(Pt,r,Xt,r,Ki,r):Zr.unshift(a,r))},o.clearMatchMedia=function(n){bt.forEach(function(r){return r._ctx&&r._ctx.query===n&&r._ctx.kill(!0,!0)})},o.isInViewport=function(n,r,a){var l=(qi(n)?Ni(n):n).getBoundingClientRect(),c=l[a?ta:na]*r||0;return a?l.right-c>0&&l.left+c<Pt.innerWidth:l.bottom-c>0&&l.top+c<Pt.innerHeight},o.positionInViewport=function(n,r,a){qi(n)&&(n=Ni(n));var l=n.getBoundingClientRect(),c=l[a?ta:na],f=r==null?c/2:r in xd?xd[r]*c:~r.indexOf("%")?parseFloat(r)*c/100:parseFloat(r)||0;return a?(l.left+f)/Pt.innerWidth:(l.top+f)/Pt.innerHeight},o.killAll=function(n){if(bt.slice(0).forEach(function(a){return a.vars.id!=="ScrollSmoother"&&a.kill()}),n!==!0){var r=oa.killAll||[];oa={},r.forEach(function(a){return a()})}},o})();Et.version="3.15.1";Et.saveStyles=function(o){return o?Xu(o).forEach(function(e){if(e&&e.style){var t=Yi.indexOf(e);t>=0&&Yi.splice(t,5),Yi.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),$e.core.getCache(e),Nm())}}):Yi};Et.revert=function(o,e){return Qg(!o,e)};Et.create=function(o,e){return new Et(o,e)};Et.refresh=function(o){return o?Eu(!0):(Za||Et.register())&&qo(!0)};Et.update=function(o){return++Nt.cache&&ys(o===!0?2:0)};Et.clearScrollMemory=KS;Et.maxScroll=function(o,e){return qr(o,e?yi:In)};Et.getScrollFunc=function(o,e){return vo(Ni(o),e?yi:In)};Et.getById=function(o){return Dm[o]};Et.getAll=function(){return bt.filter(function(o){return o.vars.id!=="ScrollSmoother"})};Et.isScrolling=function(){return!!Sr};Et.snapDirectional=Zg;Et.addEventListener=function(o,e){var t=oa[o]||(oa[o]=[]);~t.indexOf(e)||t.push(e)};Et.removeEventListener=function(o,e){var t=oa[o],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};Et.batch=function(o,e){var t=[],n={},r=e.interval||.016,a=e.batchMax||1e9,l=function(h,p){var _=[],g=[],m=$e.delayedCall(r,function(){p(_,g),_=[],g=[]}).pause();return function(E){_.length||m.restart(!0),_.push(E.trigger),g.push(E),a<=_.length&&m.progress(1)}},c;for(c in e)n[c]=c.substr(0,2)==="on"&&ui(e[c])&&c!=="onRefreshInit"?l(c,e[c]):e[c];return ui(a)&&(a=a(),Gn(Et,"refresh",function(){return a=e.batchMax()})),Xu(o).forEach(function(f){var h={};for(c in n)h[c]=n[c];h.trigger=f,t.push(Et.create(h))}),t};var Sx=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},Rp=function o(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(wn.isTouch?" pinch-zoom":""):"none",e===Ki&&o(Xt,t)},xf={auto:1,scroll:1},_T=function(e){var t=e.event,n=e.target,r=e.axis,a=(t.changedTouches?t.changedTouches[0]:t).target,l=a._gsap||$e.core.getCache(a),c=oi(),f;if(!l._isScrollT||c-l._isScrollT>2e3){for(;a&&a!==Xt&&(a.scrollHeight<=a.clientHeight&&a.scrollWidth<=a.clientWidth||!(xf[(f=_r(a)).overflowY]||xf[f.overflowX]));)a=a.parentNode;l._isScroll=a&&a!==n&&!sa(a)&&(xf[(f=_r(a)).overflowY]||xf[f.overflowX]),l._isScrollT=c}(l._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},JS=function(e,t,n,r){return wn.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&_T,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&Gn(Kt,wn.eventTypes[0],Ex,!1,!0)},onDisable:function(){return Vn(Kt,wn.eventTypes[0],Ex,!0)}})},vT=/(input|label|select|textarea)/i,Mx,Ex=function(e){var t=vT.test(e.target.tagName);(t||Mx)&&(e._gsapAllow=!0,Mx=t)},xT=function(e){Go(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,r=t.momentum,a=t.allowNestedScroll,l=t.onRelease,c,f,h=Ni(e.target)||Ki,p=$e.core.globals().ScrollSmoother,_=p&&p.get(),g=Js&&(e.content&&Ni(e.content)||_&&e.content!==!1&&!_.smooth()&&_.content()),m=vo(h,In),E=vo(h,yi),M=1,x=(wn.isTouch&&Pt.visualViewport?Pt.visualViewport.scale*Pt.visualViewport.width:Pt.outerWidth)/Pt.innerWidth,y=0,b=ui(r)?function(){return r(c)}:function(){return r||2.8},P,T,O=JS(h,e.type,!0,a),I=function(){return T=!1},L=Wr,k=Wr,C=function(){f=qr(h,In),k=Nu(Js?1:0,f),n&&(L=Nu(0,qr(h,yi))),P=ia},A=function(){g._gsap.y=Su(parseFloat(g._gsap.y)+m.offset)+"px",g.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(g._gsap.y)+", 0, 1)",m.offset=m.cacheID=0},H=function(){if(T){requestAnimationFrame(I);var V=Su(c.deltaY/2),ue=k(m.v-V);if(g&&ue!==m.v+m.offset){m.offset=ue-m.v;var U=Su((parseFloat(g&&g._gsap.y)||0)-m.offset);g.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+U+", 0, 1)",g._gsap.y=U+"px",m.cacheID=Nt.cache,ys()}return!0}m.offset&&A(),T=!0},Y,K,se,ce,ne=function(){C(),Y.isActive()&&Y.vars.scrollY>f&&(m()>f?Y.progress(1)&&m(f):Y.resetTo("scrollY",f))};return g&&$e.set(g,{y:"+=0"}),e.ignoreCheck=function(Z){return Js&&Z.type==="touchmove"&&H()||M>1.05&&Z.type!=="touchstart"||c.isGesturing||Z.touches&&Z.touches.length>1},e.onPress=function(){T=!1;var Z=M;M=Su((Pt.visualViewport&&Pt.visualViewport.scale||1)/x),Y.pause(),Z!==M&&Rp(h,M>1.01?!0:n?!1:"x"),K=E(),se=m(),C(),P=ia},e.onRelease=e.onGestureStart=function(Z,V){if(m.offset&&A(),!V)ce.restart(!0);else{Nt.cache++;var ue=b(),U,z;n&&(U=E(),z=U+ue*.05*-Z.velocityX/.227,ue*=Sx(E,U,z,qr(h,yi)),Y.vars.scrollX=L(z)),U=m(),z=U+ue*.05*-Z.velocityY/.227,ue*=Sx(m,U,z,qr(h,In)),Y.vars.scrollY=k(z),Y.invalidate().duration(ue).play(.01),(Js&&Y.vars.scrollY>=f||U>=f-1)&&$e.to({},{onUpdate:ne,duration:ue})}l&&l(Z)},e.onWheel=function(){Y._ts&&Y.pause(),oi()-y>1e3&&(P=0,y=oi())},e.onChange=function(Z,V,ue,U,z){if(ia!==P&&C(),V&&n&&E(L(U[2]===V?K+(Z.startX-Z.x):E()+V-U[1])),ue){m.offset&&A();var ae=z[2]===ue,ke=ae?se+Z.startY-Z.y:m()+ue-z[1],Q=k(ke);ae&&ke!==Q&&(se+=Q-ke),m(Q)}(ue||V)&&ys()},e.onEnable=function(){Rp(h,n?!1:"x"),Et.addEventListener("refresh",ne),Gn(Pt,"resize",ne),m.smooth&&(m.target.style.scrollBehavior="auto",m.smooth=E.smooth=!1),O.enable()},e.onDisable=function(){Rp(h,!0),Vn(Pt,"resize",ne),Et.removeEventListener("refresh",ne),O.kill()},e.lockAxis=e.lockAxis!==!1,c=new wn(e),c.iOS=Js,Js&&!m()&&m(1),Js&&$e.ticker.add(Wr),ce=c._dc,Y=$e.to(c,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:QS(m,m(),function(){return Y.pause()})},onUpdate:ys,onComplete:ce.vars.onComplete}),c};Et.sort=function(o){if(ui(o))return bt.sort(o);var e=Pt.pageYOffset||0;return Et.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+Pt.innerHeight}),bt.sort(o||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Et.observe=function(o){return new wn(o)};Et.normalizeScroll=function(o){if(typeof o>"u")return _i;if(o===!0&&_i)return _i.enable();if(o===!1){_i&&_i.kill(),_i=o;return}var e=o instanceof wn?o:xT(o);return _i&&_i.target===e.target&&_i.kill(),sa(e.target)&&(_i=e),e};Et.core={_getVelocityProp:Rm,_inputObserver:JS,_scrollers:Nt,_proxies:Zr,bridge:{ss:function(){Sr||aa("scrollStart"),Sr=oi()},ref:function(){return si}}};HS()&&$e.registerPlugin(Et);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jg="170",yT=0,wx=1,ST=2,eM=1,MT=2,hs=3,xo=0,ki=1,_s=2,fo=0,cl=1,Tx=2,Ax=3,Cx=4,tM=5,eo=100,ET=101,wT=102,TT=103,AT=104,CT=200,Fm=201,RT=202,bT=203,Om=204,km=205,PT=206,NT=207,LT=208,DT=209,IT=210,UT=211,FT=212,OT=213,kT=214,zm=0,Bm=1,Hm=2,yl=3,Vm=4,Gm=5,Wm=6,jm=7,nM=0,zT=1,BT=2,ho=0,HT=1,VT=2,GT=3,WT=4,jT=5,XT=6,YT=7,iM=300,Sl=301,Ml=302,Xm=303,Ym=304,Rd=306,qm=1e3,$o=1001,$m=1002,Si=1003,qT=1004,yf=1005,$r=1006,bp=1007,Ko=1008,ws=1009,rM=1010,sM=1011,qu=1012,e_=1013,la=1014,Kr=1015,Ku=1016,t_=1017,n_=1018,El=1020,oM=35902,aM=1021,lM=1022,yr=1023,uM=1024,cM=1025,fl=1026,wl=1027,fM=1028,i_=1029,dM=1030,r_=1031,s_=1033,td=33776,nd=33777,id=33778,rd=33779,Km=35840,Zm=35841,Qm=35842,Jm=35843,eg=36196,tg=37492,ng=37496,ig=37808,rg=37809,sg=37810,og=37811,ag=37812,lg=37813,ug=37814,cg=37815,fg=37816,dg=37817,hg=37818,pg=37819,mg=37820,gg=37821,sd=36492,_g=36494,vg=36495,hM=36283,xg=36284,yg=36285,Sg=36286,$T=3200,KT=3201,ZT=0,QT=1,to="",mr="srgb",Al="srgb-linear",bd="linear",Jt="srgb",Oa=7680,Rx=519,JT=512,eA=513,tA=514,pM=515,nA=516,iA=517,rA=518,sA=519,bx=35044,Px="300 es",xs=2e3,yd=2001;class Cl{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let a=0,l=r.length;a<l;a++)r[a].call(this,e);e.target=null}}}const ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pp=Math.PI/180,Mg=180/Math.PI;function Zu(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ii[o&255]+ii[o>>8&255]+ii[o>>16&255]+ii[o>>24&255]+"-"+ii[e&255]+ii[e>>8&255]+"-"+ii[e>>16&15|64]+ii[e>>24&255]+"-"+ii[t&63|128]+ii[t>>8&255]+"-"+ii[t>>16&255]+ii[t>>24&255]+ii[n&255]+ii[n>>8&255]+ii[n>>16&255]+ii[n>>24&255]).toLowerCase()}function ai(o,e,t){return Math.max(e,Math.min(t,o))}function oA(o,e){return(o%e+e)%e}function Np(o,e,t){return(1-t)*o+t*e}function du(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Pi(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Gt{constructor(e=0,t=0){Gt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ai(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,l=this.y-e.y;return this.x=a*n-l*r+e.x,this.y=a*r+l*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class At{constructor(e,t,n,r,a,l,c,f,h){At.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,l,c,f,h)}set(e,t,n,r,a,l,c,f,h){const p=this.elements;return p[0]=e,p[1]=r,p[2]=c,p[3]=t,p[4]=a,p[5]=f,p[6]=n,p[7]=l,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,l=n[0],c=n[3],f=n[6],h=n[1],p=n[4],_=n[7],g=n[2],m=n[5],E=n[8],M=r[0],x=r[3],y=r[6],b=r[1],P=r[4],T=r[7],O=r[2],I=r[5],L=r[8];return a[0]=l*M+c*b+f*O,a[3]=l*x+c*P+f*I,a[6]=l*y+c*T+f*L,a[1]=h*M+p*b+_*O,a[4]=h*x+p*P+_*I,a[7]=h*y+p*T+_*L,a[2]=g*M+m*b+E*O,a[5]=g*x+m*P+E*I,a[8]=g*y+m*T+E*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],c=e[5],f=e[6],h=e[7],p=e[8];return t*l*p-t*c*h-n*a*p+n*c*f+r*a*h-r*l*f}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],c=e[5],f=e[6],h=e[7],p=e[8],_=p*l-c*h,g=c*f-p*a,m=h*a-l*f,E=t*_+n*g+r*m;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/E;return e[0]=_*M,e[1]=(r*h-p*n)*M,e[2]=(c*n-r*l)*M,e[3]=g*M,e[4]=(p*t-r*f)*M,e[5]=(r*a-c*t)*M,e[6]=m*M,e[7]=(n*f-h*t)*M,e[8]=(l*t-n*a)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,l,c){const f=Math.cos(a),h=Math.sin(a);return this.set(n*f,n*h,-n*(f*l+h*c)+l+e,-r*h,r*f,-r*(-h*l+f*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(Lp.makeScale(e,t)),this}rotate(e){return this.premultiply(Lp.makeRotation(-e)),this}translate(e,t){return this.premultiply(Lp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Lp=new At;function mM(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Sd(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function aA(){const o=Sd("canvas");return o.style.display="block",o}const Nx={};function wu(o){o in Nx||(Nx[o]=!0,console.warn(o))}function lA(o,e,t){return new Promise(function(n,r){function a(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:r();break;case o.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function uA(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function cA(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const zt={enabled:!0,workingColorSpace:Al,spaces:{},convert:function(o,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Jt&&(o.r=Ss(o.r),o.g=Ss(o.g),o.b=Ss(o.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(o.applyMatrix3(this.spaces[e].toXYZ),o.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Jt&&(o.r=dl(o.r),o.g=dl(o.g),o.b=dl(o.b))),o},fromWorkingColorSpace:function(o,e){return this.convert(o,this.workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===to?bd:this.spaces[o].transfer},getLuminanceCoefficients:function(o,e=this.workingColorSpace){return o.fromArray(this.spaces[e].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,e,t){return o.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function Ss(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function dl(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const Lx=[.64,.33,.3,.6,.15,.06],Dx=[.2126,.7152,.0722],Ix=[.3127,.329],Ux=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fx=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);zt.define({[Al]:{primaries:Lx,whitePoint:Ix,transfer:bd,toXYZ:Ux,fromXYZ:Fx,luminanceCoefficients:Dx,workingColorSpaceConfig:{unpackColorSpace:mr},outputColorSpaceConfig:{drawingBufferColorSpace:mr}},[mr]:{primaries:Lx,whitePoint:Ix,transfer:Jt,toXYZ:Ux,fromXYZ:Fx,luminanceCoefficients:Dx,outputColorSpaceConfig:{drawingBufferColorSpace:mr}}});let ka;class fA{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ka===void 0&&(ka=Sd("canvas")),ka.width=e.width,ka.height=e.height;const n=ka.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ka}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Sd("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let l=0;l<a.length;l++)a[l]=Ss(a[l]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ss(t[n]/255)*255):t[n]=Ss(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let dA=0;class gM{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dA++}),this.uuid=Zu(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let l=0,c=r.length;l<c;l++)r[l].isDataTexture?a.push(Dp(r[l].image)):a.push(Dp(r[l]))}else a=Dp(r);n.url=a}return t||(e.images[this.uuid]=n),n}}function Dp(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?fA.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hA=0;class Mi extends Cl{constructor(e=Mi.DEFAULT_IMAGE,t=Mi.DEFAULT_MAPPING,n=$o,r=$o,a=$r,l=Ko,c=yr,f=ws,h=Mi.DEFAULT_ANISOTROPY,p=to){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hA++}),this.uuid=Zu(),this.name="",this.source=new gM(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=l,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=f,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==iM)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qm:e.x=e.x-Math.floor(e.x);break;case $o:e.x=e.x<0?0:1;break;case $m:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qm:e.y=e.y-Math.floor(e.y);break;case $o:e.y=e.y<0?0:1;break;case $m:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Mi.DEFAULT_IMAGE=null;Mi.DEFAULT_MAPPING=iM;Mi.DEFAULT_ANISOTROPY=1;class En{constructor(e=0,t=0,n=0,r=1){En.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=this.w,l=e.elements;return this.x=l[0]*t+l[4]*n+l[8]*r+l[12]*a,this.y=l[1]*t+l[5]*n+l[9]*r+l[13]*a,this.z=l[2]*t+l[6]*n+l[10]*r+l[14]*a,this.w=l[3]*t+l[7]*n+l[11]*r+l[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a;const f=e.elements,h=f[0],p=f[4],_=f[8],g=f[1],m=f[5],E=f[9],M=f[2],x=f[6],y=f[10];if(Math.abs(p-g)<.01&&Math.abs(_-M)<.01&&Math.abs(E-x)<.01){if(Math.abs(p+g)<.1&&Math.abs(_+M)<.1&&Math.abs(E+x)<.1&&Math.abs(h+m+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(h+1)/2,T=(m+1)/2,O=(y+1)/2,I=(p+g)/4,L=(_+M)/4,k=(E+x)/4;return P>T&&P>O?P<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(P),r=I/n,a=L/n):T>O?T<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(T),n=I/r,a=k/r):O<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(O),n=L/a,r=k/a),this.set(n,r,a,t),this}let b=Math.sqrt((x-E)*(x-E)+(_-M)*(_-M)+(g-p)*(g-p));return Math.abs(b)<.001&&(b=1),this.x=(x-E)/b,this.y=(_-M)/b,this.z=(g-p)/b,this.w=Math.acos((h+m+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pA extends Cl{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new En(0,0,e,t),this.scissorTest=!1,this.viewport=new En(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$r,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Mi(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const l=n.count;for(let c=0;c<l;c++)this.textures[c]=a.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new gM(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ua extends pA{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class _M extends Mi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Si,this.minFilter=Si,this.wrapR=$o,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class mA extends Mi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Si,this.minFilter=Si,this.wrapR=$o,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qu{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,l,c){let f=n[r+0],h=n[r+1],p=n[r+2],_=n[r+3];const g=a[l+0],m=a[l+1],E=a[l+2],M=a[l+3];if(c===0){e[t+0]=f,e[t+1]=h,e[t+2]=p,e[t+3]=_;return}if(c===1){e[t+0]=g,e[t+1]=m,e[t+2]=E,e[t+3]=M;return}if(_!==M||f!==g||h!==m||p!==E){let x=1-c;const y=f*g+h*m+p*E+_*M,b=y>=0?1:-1,P=1-y*y;if(P>Number.EPSILON){const O=Math.sqrt(P),I=Math.atan2(O,y*b);x=Math.sin(x*I)/O,c=Math.sin(c*I)/O}const T=c*b;if(f=f*x+g*T,h=h*x+m*T,p=p*x+E*T,_=_*x+M*T,x===1-c){const O=1/Math.sqrt(f*f+h*h+p*p+_*_);f*=O,h*=O,p*=O,_*=O}}e[t]=f,e[t+1]=h,e[t+2]=p,e[t+3]=_}static multiplyQuaternionsFlat(e,t,n,r,a,l){const c=n[r],f=n[r+1],h=n[r+2],p=n[r+3],_=a[l],g=a[l+1],m=a[l+2],E=a[l+3];return e[t]=c*E+p*_+f*m-h*g,e[t+1]=f*E+p*g+h*_-c*m,e[t+2]=h*E+p*m+c*g-f*_,e[t+3]=p*E-c*_-f*g-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,a=e._z,l=e._order,c=Math.cos,f=Math.sin,h=c(n/2),p=c(r/2),_=c(a/2),g=f(n/2),m=f(r/2),E=f(a/2);switch(l){case"XYZ":this._x=g*p*_+h*m*E,this._y=h*m*_-g*p*E,this._z=h*p*E+g*m*_,this._w=h*p*_-g*m*E;break;case"YXZ":this._x=g*p*_+h*m*E,this._y=h*m*_-g*p*E,this._z=h*p*E-g*m*_,this._w=h*p*_+g*m*E;break;case"ZXY":this._x=g*p*_-h*m*E,this._y=h*m*_+g*p*E,this._z=h*p*E+g*m*_,this._w=h*p*_-g*m*E;break;case"ZYX":this._x=g*p*_-h*m*E,this._y=h*m*_+g*p*E,this._z=h*p*E-g*m*_,this._w=h*p*_+g*m*E;break;case"YZX":this._x=g*p*_+h*m*E,this._y=h*m*_+g*p*E,this._z=h*p*E-g*m*_,this._w=h*p*_-g*m*E;break;case"XZY":this._x=g*p*_-h*m*E,this._y=h*m*_-g*p*E,this._z=h*p*E+g*m*_,this._w=h*p*_+g*m*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],a=t[8],l=t[1],c=t[5],f=t[9],h=t[2],p=t[6],_=t[10],g=n+c+_;if(g>0){const m=.5/Math.sqrt(g+1);this._w=.25/m,this._x=(p-f)*m,this._y=(a-h)*m,this._z=(l-r)*m}else if(n>c&&n>_){const m=2*Math.sqrt(1+n-c-_);this._w=(p-f)/m,this._x=.25*m,this._y=(r+l)/m,this._z=(a+h)/m}else if(c>_){const m=2*Math.sqrt(1+c-n-_);this._w=(a-h)/m,this._x=(r+l)/m,this._y=.25*m,this._z=(f+p)/m}else{const m=2*Math.sqrt(1+_-n-c);this._w=(l-r)/m,this._x=(a+h)/m,this._y=(f+p)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ai(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,a=e._z,l=e._w,c=t._x,f=t._y,h=t._z,p=t._w;return this._x=n*p+l*c+r*h-a*f,this._y=r*p+l*f+a*c-n*h,this._z=a*p+l*h+n*f-r*c,this._w=l*p-n*c-r*f-a*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,a=this._z,l=this._w;let c=l*e._w+n*e._x+r*e._y+a*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=l,this._x=n,this._y=r,this._z=a,this;const f=1-c*c;if(f<=Number.EPSILON){const m=1-t;return this._w=m*l+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*a+t*this._z,this.normalize(),this}const h=Math.sqrt(f),p=Math.atan2(h,c),_=Math.sin((1-t)*p)/h,g=Math.sin(t*p)/h;return this._w=l*_+this._w*g,this._x=n*_+this._x*g,this._y=r*_+this._y*g,this._z=a*_+this._z*g,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class le{constructor(e=0,t=0,n=0){le.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ox.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ox.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=e.elements,l=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*l,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*l,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*l,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,a=e.x,l=e.y,c=e.z,f=e.w,h=2*(l*r-c*n),p=2*(c*t-a*r),_=2*(a*n-l*t);return this.x=t+f*h+l*_-c*p,this.y=n+f*p+c*h-a*_,this.z=r+f*_+a*p-l*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,a=e.z,l=t.x,c=t.y,f=t.z;return this.x=r*f-a*c,this.y=a*l-n*f,this.z=n*c-r*l,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ip.copy(this).projectOnVector(e),this.sub(Ip)}reflect(e){return this.sub(Ip.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ai(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ip=new le,Ox=new Qu;class Ju{constructor(e=new le(1/0,1/0,1/0),t=new le(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Pr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let l=0,c=a.count;l<c;l++)e.isMesh===!0?e.getVertexPosition(l,Pr):Pr.fromBufferAttribute(a,l),Pr.applyMatrix4(e.matrixWorld),this.expandByPoint(Pr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sf.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sf.copy(n.boundingBox)),Sf.applyMatrix4(e.matrixWorld),this.union(Sf)}const r=e.children;for(let a=0,l=r.length;a<l;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pr),Pr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hu),Mf.subVectors(this.max,hu),za.subVectors(e.a,hu),Ba.subVectors(e.b,hu),Ha.subVectors(e.c,hu),Ys.subVectors(Ba,za),qs.subVectors(Ha,Ba),Uo.subVectors(za,Ha);let t=[0,-Ys.z,Ys.y,0,-qs.z,qs.y,0,-Uo.z,Uo.y,Ys.z,0,-Ys.x,qs.z,0,-qs.x,Uo.z,0,-Uo.x,-Ys.y,Ys.x,0,-qs.y,qs.x,0,-Uo.y,Uo.x,0];return!Up(t,za,Ba,Ha,Mf)||(t=[1,0,0,0,1,0,0,0,1],!Up(t,za,Ba,Ha,Mf))?!1:(Ef.crossVectors(Ys,qs),t=[Ef.x,Ef.y,Ef.z],Up(t,za,Ba,Ha,Mf))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ls=[new le,new le,new le,new le,new le,new le,new le,new le],Pr=new le,Sf=new Ju,za=new le,Ba=new le,Ha=new le,Ys=new le,qs=new le,Uo=new le,hu=new le,Mf=new le,Ef=new le,Fo=new le;function Up(o,e,t,n,r){for(let a=0,l=o.length-3;a<=l;a+=3){Fo.fromArray(o,a);const c=r.x*Math.abs(Fo.x)+r.y*Math.abs(Fo.y)+r.z*Math.abs(Fo.z),f=e.dot(Fo),h=t.dot(Fo),p=n.dot(Fo);if(Math.max(-Math.max(f,h,p),Math.min(f,h,p))>c)return!1}return!0}const gA=new Ju,pu=new le,Fp=new le;class Rl{constructor(e=new le,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):gA.setFromPoints(e).getCenter(n);let r=0;for(let a=0,l=e.length;a<l;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pu.subVectors(e,this.center);const t=pu.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(pu,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pu.copy(e.center).add(Fp)),this.expandByPoint(pu.copy(e.center).sub(Fp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const us=new le,Op=new le,wf=new le,$s=new le,kp=new le,Tf=new le,zp=new le;class vM{constructor(e=new le,t=new le(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(us.copy(this.origin).addScaledVector(this.direction,t),us.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Op.copy(e).add(t).multiplyScalar(.5),wf.copy(t).sub(e).normalize(),$s.copy(this.origin).sub(Op);const a=e.distanceTo(t)*.5,l=-this.direction.dot(wf),c=$s.dot(this.direction),f=-$s.dot(wf),h=$s.lengthSq(),p=Math.abs(1-l*l);let _,g,m,E;if(p>0)if(_=l*f-c,g=l*c-f,E=a*p,_>=0)if(g>=-E)if(g<=E){const M=1/p;_*=M,g*=M,m=_*(_+l*g+2*c)+g*(l*_+g+2*f)+h}else g=a,_=Math.max(0,-(l*g+c)),m=-_*_+g*(g+2*f)+h;else g=-a,_=Math.max(0,-(l*g+c)),m=-_*_+g*(g+2*f)+h;else g<=-E?(_=Math.max(0,-(-l*a+c)),g=_>0?-a:Math.min(Math.max(-a,-f),a),m=-_*_+g*(g+2*f)+h):g<=E?(_=0,g=Math.min(Math.max(-a,-f),a),m=g*(g+2*f)+h):(_=Math.max(0,-(l*a+c)),g=_>0?a:Math.min(Math.max(-a,-f),a),m=-_*_+g*(g+2*f)+h);else g=l>0?-a:a,_=Math.max(0,-(l*g+c)),m=-_*_+g*(g+2*f)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,_),r&&r.copy(Op).addScaledVector(wf,g),m}intersectSphere(e,t){us.subVectors(e.center,this.origin);const n=us.dot(this.direction),r=us.dot(us)-n*n,a=e.radius*e.radius;if(r>a)return null;const l=Math.sqrt(a-r),c=n-l,f=n+l;return f<0?null:c<0?this.at(f,t):this.at(c,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,l,c,f;const h=1/this.direction.x,p=1/this.direction.y,_=1/this.direction.z,g=this.origin;return h>=0?(n=(e.min.x-g.x)*h,r=(e.max.x-g.x)*h):(n=(e.max.x-g.x)*h,r=(e.min.x-g.x)*h),p>=0?(a=(e.min.y-g.y)*p,l=(e.max.y-g.y)*p):(a=(e.max.y-g.y)*p,l=(e.min.y-g.y)*p),n>l||a>r||((a>n||isNaN(n))&&(n=a),(l<r||isNaN(r))&&(r=l),_>=0?(c=(e.min.z-g.z)*_,f=(e.max.z-g.z)*_):(c=(e.max.z-g.z)*_,f=(e.min.z-g.z)*_),n>f||c>r)||((c>n||n!==n)&&(n=c),(f<r||r!==r)&&(r=f),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,us)!==null}intersectTriangle(e,t,n,r,a){kp.subVectors(t,e),Tf.subVectors(n,e),zp.crossVectors(kp,Tf);let l=this.direction.dot(zp),c;if(l>0){if(r)return null;c=1}else if(l<0)c=-1,l=-l;else return null;$s.subVectors(this.origin,e);const f=c*this.direction.dot(Tf.crossVectors($s,Tf));if(f<0)return null;const h=c*this.direction.dot(kp.cross($s));if(h<0||f+h>l)return null;const p=-c*$s.dot(zp);return p<0?null:this.at(p/l,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xn{constructor(e,t,n,r,a,l,c,f,h,p,_,g,m,E,M,x){xn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,l,c,f,h,p,_,g,m,E,M,x)}set(e,t,n,r,a,l,c,f,h,p,_,g,m,E,M,x){const y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=r,y[1]=a,y[5]=l,y[9]=c,y[13]=f,y[2]=h,y[6]=p,y[10]=_,y[14]=g,y[3]=m,y[7]=E,y[11]=M,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xn().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Va.setFromMatrixColumn(e,0).length(),a=1/Va.setFromMatrixColumn(e,1).length(),l=1/Va.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*l,t[9]=n[9]*l,t[10]=n[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,a=e.z,l=Math.cos(n),c=Math.sin(n),f=Math.cos(r),h=Math.sin(r),p=Math.cos(a),_=Math.sin(a);if(e.order==="XYZ"){const g=l*p,m=l*_,E=c*p,M=c*_;t[0]=f*p,t[4]=-f*_,t[8]=h,t[1]=m+E*h,t[5]=g-M*h,t[9]=-c*f,t[2]=M-g*h,t[6]=E+m*h,t[10]=l*f}else if(e.order==="YXZ"){const g=f*p,m=f*_,E=h*p,M=h*_;t[0]=g+M*c,t[4]=E*c-m,t[8]=l*h,t[1]=l*_,t[5]=l*p,t[9]=-c,t[2]=m*c-E,t[6]=M+g*c,t[10]=l*f}else if(e.order==="ZXY"){const g=f*p,m=f*_,E=h*p,M=h*_;t[0]=g-M*c,t[4]=-l*_,t[8]=E+m*c,t[1]=m+E*c,t[5]=l*p,t[9]=M-g*c,t[2]=-l*h,t[6]=c,t[10]=l*f}else if(e.order==="ZYX"){const g=l*p,m=l*_,E=c*p,M=c*_;t[0]=f*p,t[4]=E*h-m,t[8]=g*h+M,t[1]=f*_,t[5]=M*h+g,t[9]=m*h-E,t[2]=-h,t[6]=c*f,t[10]=l*f}else if(e.order==="YZX"){const g=l*f,m=l*h,E=c*f,M=c*h;t[0]=f*p,t[4]=M-g*_,t[8]=E*_+m,t[1]=_,t[5]=l*p,t[9]=-c*p,t[2]=-h*p,t[6]=m*_+E,t[10]=g-M*_}else if(e.order==="XZY"){const g=l*f,m=l*h,E=c*f,M=c*h;t[0]=f*p,t[4]=-_,t[8]=h*p,t[1]=g*_+M,t[5]=l*p,t[9]=m*_-E,t[2]=E*_-m,t[6]=c*p,t[10]=M*_+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_A,e,vA)}lookAt(e,t,n){const r=this.elements;return ji.subVectors(e,t),ji.lengthSq()===0&&(ji.z=1),ji.normalize(),Ks.crossVectors(n,ji),Ks.lengthSq()===0&&(Math.abs(n.z)===1?ji.x+=1e-4:ji.z+=1e-4,ji.normalize(),Ks.crossVectors(n,ji)),Ks.normalize(),Af.crossVectors(ji,Ks),r[0]=Ks.x,r[4]=Af.x,r[8]=ji.x,r[1]=Ks.y,r[5]=Af.y,r[9]=ji.y,r[2]=Ks.z,r[6]=Af.z,r[10]=ji.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,l=n[0],c=n[4],f=n[8],h=n[12],p=n[1],_=n[5],g=n[9],m=n[13],E=n[2],M=n[6],x=n[10],y=n[14],b=n[3],P=n[7],T=n[11],O=n[15],I=r[0],L=r[4],k=r[8],C=r[12],A=r[1],H=r[5],Y=r[9],K=r[13],se=r[2],ce=r[6],ne=r[10],Z=r[14],V=r[3],ue=r[7],U=r[11],z=r[15];return a[0]=l*I+c*A+f*se+h*V,a[4]=l*L+c*H+f*ce+h*ue,a[8]=l*k+c*Y+f*ne+h*U,a[12]=l*C+c*K+f*Z+h*z,a[1]=p*I+_*A+g*se+m*V,a[5]=p*L+_*H+g*ce+m*ue,a[9]=p*k+_*Y+g*ne+m*U,a[13]=p*C+_*K+g*Z+m*z,a[2]=E*I+M*A+x*se+y*V,a[6]=E*L+M*H+x*ce+y*ue,a[10]=E*k+M*Y+x*ne+y*U,a[14]=E*C+M*K+x*Z+y*z,a[3]=b*I+P*A+T*se+O*V,a[7]=b*L+P*H+T*ce+O*ue,a[11]=b*k+P*Y+T*ne+O*U,a[15]=b*C+P*K+T*Z+O*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],l=e[1],c=e[5],f=e[9],h=e[13],p=e[2],_=e[6],g=e[10],m=e[14],E=e[3],M=e[7],x=e[11],y=e[15];return E*(+a*f*_-r*h*_-a*c*g+n*h*g+r*c*m-n*f*m)+M*(+t*f*m-t*h*g+a*l*g-r*l*m+r*h*p-a*f*p)+x*(+t*h*_-t*c*m-a*l*_+n*l*m+a*c*p-n*h*p)+y*(-r*c*p-t*f*_+t*c*g+r*l*_-n*l*g+n*f*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],c=e[5],f=e[6],h=e[7],p=e[8],_=e[9],g=e[10],m=e[11],E=e[12],M=e[13],x=e[14],y=e[15],b=_*x*h-M*g*h+M*f*m-c*x*m-_*f*y+c*g*y,P=E*g*h-p*x*h-E*f*m+l*x*m+p*f*y-l*g*y,T=p*M*h-E*_*h+E*c*m-l*M*m-p*c*y+l*_*y,O=E*_*f-p*M*f-E*c*g+l*M*g+p*c*x-l*_*x,I=t*b+n*P+r*T+a*O;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/I;return e[0]=b*L,e[1]=(M*g*a-_*x*a-M*r*m+n*x*m+_*r*y-n*g*y)*L,e[2]=(c*x*a-M*f*a+M*r*h-n*x*h-c*r*y+n*f*y)*L,e[3]=(_*f*a-c*g*a-_*r*h+n*g*h+c*r*m-n*f*m)*L,e[4]=P*L,e[5]=(p*x*a-E*g*a+E*r*m-t*x*m-p*r*y+t*g*y)*L,e[6]=(E*f*a-l*x*a-E*r*h+t*x*h+l*r*y-t*f*y)*L,e[7]=(l*g*a-p*f*a+p*r*h-t*g*h-l*r*m+t*f*m)*L,e[8]=T*L,e[9]=(E*_*a-p*M*a-E*n*m+t*M*m+p*n*y-t*_*y)*L,e[10]=(l*M*a-E*c*a+E*n*h-t*M*h-l*n*y+t*c*y)*L,e[11]=(p*c*a-l*_*a-p*n*h+t*_*h+l*n*m-t*c*m)*L,e[12]=O*L,e[13]=(p*M*r-E*_*r+E*n*g-t*M*g-p*n*x+t*_*x)*L,e[14]=(E*c*r-l*M*r-E*n*f+t*M*f+l*n*x-t*c*x)*L,e[15]=(l*_*r-p*c*r+p*n*f-t*_*f-l*n*g+t*c*g)*L,this}scale(e){const t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),a=1-n,l=e.x,c=e.y,f=e.z,h=a*l,p=a*c;return this.set(h*l+n,h*c-r*f,h*f+r*c,0,h*c+r*f,p*c+n,p*f-r*l,0,h*f-r*c,p*f+r*l,a*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,l){return this.set(1,n,a,0,e,1,l,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,a=t._x,l=t._y,c=t._z,f=t._w,h=a+a,p=l+l,_=c+c,g=a*h,m=a*p,E=a*_,M=l*p,x=l*_,y=c*_,b=f*h,P=f*p,T=f*_,O=n.x,I=n.y,L=n.z;return r[0]=(1-(M+y))*O,r[1]=(m+T)*O,r[2]=(E-P)*O,r[3]=0,r[4]=(m-T)*I,r[5]=(1-(g+y))*I,r[6]=(x+b)*I,r[7]=0,r[8]=(E+P)*L,r[9]=(x-b)*L,r[10]=(1-(g+M))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let a=Va.set(r[0],r[1],r[2]).length();const l=Va.set(r[4],r[5],r[6]).length(),c=Va.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],Nr.copy(this);const h=1/a,p=1/l,_=1/c;return Nr.elements[0]*=h,Nr.elements[1]*=h,Nr.elements[2]*=h,Nr.elements[4]*=p,Nr.elements[5]*=p,Nr.elements[6]*=p,Nr.elements[8]*=_,Nr.elements[9]*=_,Nr.elements[10]*=_,t.setFromRotationMatrix(Nr),n.x=a,n.y=l,n.z=c,this}makePerspective(e,t,n,r,a,l,c=xs){const f=this.elements,h=2*a/(t-e),p=2*a/(n-r),_=(t+e)/(t-e),g=(n+r)/(n-r);let m,E;if(c===xs)m=-(l+a)/(l-a),E=-2*l*a/(l-a);else if(c===yd)m=-l/(l-a),E=-l*a/(l-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return f[0]=h,f[4]=0,f[8]=_,f[12]=0,f[1]=0,f[5]=p,f[9]=g,f[13]=0,f[2]=0,f[6]=0,f[10]=m,f[14]=E,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,n,r,a,l,c=xs){const f=this.elements,h=1/(t-e),p=1/(n-r),_=1/(l-a),g=(t+e)*h,m=(n+r)*p;let E,M;if(c===xs)E=(l+a)*_,M=-2*_;else if(c===yd)E=a*_,M=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return f[0]=2*h,f[4]=0,f[8]=0,f[12]=-g,f[1]=0,f[5]=2*p,f[9]=0,f[13]=-m,f[2]=0,f[6]=0,f[10]=M,f[14]=-E,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Va=new le,Nr=new xn,_A=new le(0,0,0),vA=new le(1,1,1),Ks=new le,Af=new le,ji=new le,kx=new xn,zx=new Qu;class Ts{constructor(e=0,t=0,n=0,r=Ts.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,a=r[0],l=r[4],c=r[8],f=r[1],h=r[5],p=r[9],_=r[2],g=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(ai(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,m),this._z=Math.atan2(-l,a)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ai(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,m),this._z=Math.atan2(f,h)):(this._y=Math.atan2(-_,a),this._z=0);break;case"ZXY":this._x=Math.asin(ai(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-_,m),this._z=Math.atan2(-l,h)):(this._y=0,this._z=Math.atan2(f,a));break;case"ZYX":this._y=Math.asin(-ai(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(g,m),this._z=Math.atan2(f,a)):(this._x=0,this._z=Math.atan2(-l,h));break;case"YZX":this._z=Math.asin(ai(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-_,a)):(this._x=0,this._y=Math.atan2(c,m));break;case"XZY":this._z=Math.asin(-ai(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-p,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kx,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zx.setFromEuler(this),this.setFromQuaternion(zx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ts.DEFAULT_ORDER="XYZ";class xM{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let xA=0;const Bx=new le,Ga=new Qu,cs=new xn,Cf=new le,mu=new le,yA=new le,SA=new Qu,Hx=new le(1,0,0),Vx=new le(0,1,0),Gx=new le(0,0,1),Wx={type:"added"},MA={type:"removed"},Wa={type:"childadded",child:null},Bp={type:"childremoved",child:null};class zi extends Cl{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xA++}),this.uuid=Zu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zi.DEFAULT_UP.clone();const e=new le,t=new Ts,n=new Qu,r=new le(1,1,1);function a(){n.setFromEuler(t,!1)}function l(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xn},normalMatrix:{value:new At}}),this.matrix=new xn,this.matrixWorld=new xn,this.matrixAutoUpdate=zi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xM,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ga.setFromAxisAngle(e,t),this.quaternion.multiply(Ga),this}rotateOnWorldAxis(e,t){return Ga.setFromAxisAngle(e,t),this.quaternion.premultiply(Ga),this}rotateX(e){return this.rotateOnAxis(Hx,e)}rotateY(e){return this.rotateOnAxis(Vx,e)}rotateZ(e){return this.rotateOnAxis(Gx,e)}translateOnAxis(e,t){return Bx.copy(e).applyQuaternion(this.quaternion),this.position.add(Bx.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hx,e)}translateY(e){return this.translateOnAxis(Vx,e)}translateZ(e){return this.translateOnAxis(Gx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cf.copy(e):Cf.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),mu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(mu,Cf,this.up):cs.lookAt(Cf,mu,this.up),this.quaternion.setFromRotationMatrix(cs),r&&(cs.extractRotation(r.matrixWorld),Ga.setFromRotationMatrix(cs),this.quaternion.premultiply(Ga.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wx),Wa.child=e,this.dispatchEvent(Wa),Wa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(MA),Bp.child=e,this.dispatchEvent(Bp),Bp.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(cs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wx),Wa.child=e,this.dispatchEvent(Wa),Wa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const l=this.children[n].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mu,e,yA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mu,SA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function a(c,f){return c[f.uuid]===void 0&&(c[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const f=c.shapes;if(Array.isArray(f))for(let h=0,p=f.length;h<p;h++){const _=f[h];a(e.shapes,_)}else a(e.shapes,f)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let f=0,h=this.material.length;f<h;f++)c.push(a(e.materials,this.material[f]));r.material=c}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){const f=this.animations[c];r.animations.push(a(e.animations,f))}}if(t){const c=l(e.geometries),f=l(e.materials),h=l(e.textures),p=l(e.images),_=l(e.shapes),g=l(e.skeletons),m=l(e.animations),E=l(e.nodes);c.length>0&&(n.geometries=c),f.length>0&&(n.materials=f),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),_.length>0&&(n.shapes=_),g.length>0&&(n.skeletons=g),m.length>0&&(n.animations=m),E.length>0&&(n.nodes=E)}return n.object=r,n;function l(c){const f=[];for(const h in c){const p=c[h];delete p.metadata,f.push(p)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}zi.DEFAULT_UP=new le(0,1,0);zi.DEFAULT_MATRIX_AUTO_UPDATE=!0;zi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Lr=new le,fs=new le,Hp=new le,ds=new le,ja=new le,Xa=new le,jx=new le,Vp=new le,Gp=new le,Wp=new le,jp=new En,Xp=new En,Yp=new En;class Fr{constructor(e=new le,t=new le,n=new le){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Lr.subVectors(e,t),r.cross(Lr);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){Lr.subVectors(r,t),fs.subVectors(n,t),Hp.subVectors(e,t);const l=Lr.dot(Lr),c=Lr.dot(fs),f=Lr.dot(Hp),h=fs.dot(fs),p=fs.dot(Hp),_=l*h-c*c;if(_===0)return a.set(0,0,0),null;const g=1/_,m=(h*f-c*p)*g,E=(l*p-c*f)*g;return a.set(1-m-E,E,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(e,t,n,r,a,l,c,f){return this.getBarycoord(e,t,n,r,ds)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(a,ds.x),f.addScaledVector(l,ds.y),f.addScaledVector(c,ds.z),f)}static getInterpolatedAttribute(e,t,n,r,a,l){return jp.setScalar(0),Xp.setScalar(0),Yp.setScalar(0),jp.fromBufferAttribute(e,t),Xp.fromBufferAttribute(e,n),Yp.fromBufferAttribute(e,r),l.setScalar(0),l.addScaledVector(jp,a.x),l.addScaledVector(Xp,a.y),l.addScaledVector(Yp,a.z),l}static isFrontFacing(e,t,n,r){return Lr.subVectors(n,t),fs.subVectors(e,t),Lr.cross(fs).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Lr.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),Lr.cross(fs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Fr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Fr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return Fr.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return Fr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Fr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,a=this.c;let l,c;ja.subVectors(r,n),Xa.subVectors(a,n),Vp.subVectors(e,n);const f=ja.dot(Vp),h=Xa.dot(Vp);if(f<=0&&h<=0)return t.copy(n);Gp.subVectors(e,r);const p=ja.dot(Gp),_=Xa.dot(Gp);if(p>=0&&_<=p)return t.copy(r);const g=f*_-p*h;if(g<=0&&f>=0&&p<=0)return l=f/(f-p),t.copy(n).addScaledVector(ja,l);Wp.subVectors(e,a);const m=ja.dot(Wp),E=Xa.dot(Wp);if(E>=0&&m<=E)return t.copy(a);const M=m*h-f*E;if(M<=0&&h>=0&&E<=0)return c=h/(h-E),t.copy(n).addScaledVector(Xa,c);const x=p*E-m*_;if(x<=0&&_-p>=0&&m-E>=0)return jx.subVectors(a,r),c=(_-p)/(_-p+(m-E)),t.copy(r).addScaledVector(jx,c);const y=1/(x+M+g);return l=M*y,c=g*y,t.copy(n).addScaledVector(ja,l).addScaledVector(Xa,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const yM={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zs={h:0,s:0,l:0},Rf={h:0,s:0,l:0};function qp(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}class Zt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=zt.workingColorSpace){if(e=oA(e,1),t=ai(t,0,1),n=ai(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,l=2*n-a;this.r=qp(l,a,e+1/3),this.g=qp(l,a,e),this.b=qp(l,a,e-1/3)}return zt.toWorkingColorSpace(this,r),this}setStyle(e,t=mr){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const l=r[1],c=r[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mr){const n=yM[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}copyLinearToSRGB(e){return this.r=dl(e.r),this.g=dl(e.g),this.b=dl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mr){return zt.fromWorkingColorSpace(ri.copy(this),e),Math.round(ai(ri.r*255,0,255))*65536+Math.round(ai(ri.g*255,0,255))*256+Math.round(ai(ri.b*255,0,255))}getHexString(e=mr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.fromWorkingColorSpace(ri.copy(this),t);const n=ri.r,r=ri.g,a=ri.b,l=Math.max(n,r,a),c=Math.min(n,r,a);let f,h;const p=(c+l)/2;if(c===l)f=0,h=0;else{const _=l-c;switch(h=p<=.5?_/(l+c):_/(2-l-c),l){case n:f=(r-a)/_+(r<a?6:0);break;case r:f=(a-n)/_+2;break;case a:f=(n-r)/_+4;break}f/=6}return e.h=f,e.s=h,e.l=p,e}getRGB(e,t=zt.workingColorSpace){return zt.fromWorkingColorSpace(ri.copy(this),t),e.r=ri.r,e.g=ri.g,e.b=ri.b,e}getStyle(e=mr){zt.fromWorkingColorSpace(ri.copy(this),e);const t=ri.r,n=ri.g,r=ri.b;return e!==mr?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Zs),this.setHSL(Zs.h+e,Zs.s+t,Zs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zs),e.getHSL(Rf);const n=Np(Zs.h,Rf.h,t),r=Np(Zs.s,Rf.s,t),a=Np(Zs.l,Rf.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ri=new Zt;Zt.NAMES=yM;let EA=0;class ec extends Cl{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:EA++}),this.uuid=Zu(),this.name="",this.blending=cl,this.side=xo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Om,this.blendDst=km,this.blendEquation=eo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=yl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cl&&(n.blending=this.blending),this.side!==xo&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Om&&(n.blendSrc=this.blendSrc),this.blendDst!==km&&(n.blendDst=this.blendDst),this.blendEquation!==eo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yl&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rx&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oa&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oa&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oa&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}if(t){const a=r(e.textures),l=r(e.images);a.length>0&&(n.textures=a),l.length>0&&(n.images=l)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class SM extends ec{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ts,this.combine=nM,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const An=new le,bf=new Gt;class bn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bx,this.updateRanges=[],this.gpuType=Kr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bf.fromBufferAttribute(this,t),bf.applyMatrix3(e),this.setXY(t,bf.x,bf.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix3(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=du(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pi(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=du(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=du(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=du(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=du(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pi(t,this.array),n=Pi(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Pi(t,this.array),n=Pi(n,this.array),r=Pi(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=Pi(t,this.array),n=Pi(n,this.array),r=Pi(r,this.array),a=Pi(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bx&&(e.usage=this.usage),e}}class MM extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class EM extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ra extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let wA=0;const dr=new xn,$p=new zi,Ya=new le,Xi=new Ju,gu=new Ju,Hn=new le;class Or extends Cl{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wA++}),this.uuid=Zu(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mM(e)?EM:MM)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new At().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dr.makeRotationFromQuaternion(e),this.applyMatrix4(dr),this}rotateX(e){return dr.makeRotationX(e),this.applyMatrix4(dr),this}rotateY(e){return dr.makeRotationY(e),this.applyMatrix4(dr),this}rotateZ(e){return dr.makeRotationZ(e),this.applyMatrix4(dr),this}translate(e,t,n){return dr.makeTranslation(e,t,n),this.applyMatrix4(dr),this}scale(e,t,n){return dr.makeScale(e,t,n),this.applyMatrix4(dr),this}lookAt(e){return $p.lookAt(e),$p.updateMatrix(),this.applyMatrix4($p.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ya).negate(),this.translate(Ya.x,Ya.y,Ya.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,a=e.length;r<a;r++){const l=e[r];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new ra(n,3))}else{for(let n=0,r=t.count;n<r;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ju);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new le(-1/0,-1/0,-1/0),new le(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const a=t[n];Xi.setFromBufferAttribute(a),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,Xi.min),this.boundingBox.expandByPoint(Hn),Hn.addVectors(this.boundingBox.max,Xi.max),this.boundingBox.expandByPoint(Hn)):(this.boundingBox.expandByPoint(Xi.min),this.boundingBox.expandByPoint(Xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new le,1/0);return}if(e){const n=this.boundingSphere.center;if(Xi.setFromBufferAttribute(e),t)for(let a=0,l=t.length;a<l;a++){const c=t[a];gu.setFromBufferAttribute(c),this.morphTargetsRelative?(Hn.addVectors(Xi.min,gu.min),Xi.expandByPoint(Hn),Hn.addVectors(Xi.max,gu.max),Xi.expandByPoint(Hn)):(Xi.expandByPoint(gu.min),Xi.expandByPoint(gu.max))}Xi.getCenter(n);let r=0;for(let a=0,l=e.count;a<l;a++)Hn.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Hn));if(t)for(let a=0,l=t.length;a<l;a++){const c=t[a],f=this.morphTargetsRelative;for(let h=0,p=c.count;h<p;h++)Hn.fromBufferAttribute(c,h),f&&(Ya.fromBufferAttribute(e,h),Hn.add(Ya)),r=Math.max(r,n.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*n.count),4));const l=this.getAttribute("tangent"),c=[],f=[];for(let k=0;k<n.count;k++)c[k]=new le,f[k]=new le;const h=new le,p=new le,_=new le,g=new Gt,m=new Gt,E=new Gt,M=new le,x=new le;function y(k,C,A){h.fromBufferAttribute(n,k),p.fromBufferAttribute(n,C),_.fromBufferAttribute(n,A),g.fromBufferAttribute(a,k),m.fromBufferAttribute(a,C),E.fromBufferAttribute(a,A),p.sub(h),_.sub(h),m.sub(g),E.sub(g);const H=1/(m.x*E.y-E.x*m.y);isFinite(H)&&(M.copy(p).multiplyScalar(E.y).addScaledVector(_,-m.y).multiplyScalar(H),x.copy(_).multiplyScalar(m.x).addScaledVector(p,-E.x).multiplyScalar(H),c[k].add(M),c[C].add(M),c[A].add(M),f[k].add(x),f[C].add(x),f[A].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let k=0,C=b.length;k<C;++k){const A=b[k],H=A.start,Y=A.count;for(let K=H,se=H+Y;K<se;K+=3)y(e.getX(K+0),e.getX(K+1),e.getX(K+2))}const P=new le,T=new le,O=new le,I=new le;function L(k){O.fromBufferAttribute(r,k),I.copy(O);const C=c[k];P.copy(C),P.sub(O.multiplyScalar(O.dot(C))).normalize(),T.crossVectors(I,C);const H=T.dot(f[k])<0?-1:1;l.setXYZW(k,P.x,P.y,P.z,H)}for(let k=0,C=b.length;k<C;++k){const A=b[k],H=A.start,Y=A.count;for(let K=H,se=H+Y;K<se;K+=3)L(e.getX(K+0)),L(e.getX(K+1)),L(e.getX(K+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let g=0,m=n.count;g<m;g++)n.setXYZ(g,0,0,0);const r=new le,a=new le,l=new le,c=new le,f=new le,h=new le,p=new le,_=new le;if(e)for(let g=0,m=e.count;g<m;g+=3){const E=e.getX(g+0),M=e.getX(g+1),x=e.getX(g+2);r.fromBufferAttribute(t,E),a.fromBufferAttribute(t,M),l.fromBufferAttribute(t,x),p.subVectors(l,a),_.subVectors(r,a),p.cross(_),c.fromBufferAttribute(n,E),f.fromBufferAttribute(n,M),h.fromBufferAttribute(n,x),c.add(p),f.add(p),h.add(p),n.setXYZ(E,c.x,c.y,c.z),n.setXYZ(M,f.x,f.y,f.z),n.setXYZ(x,h.x,h.y,h.z)}else for(let g=0,m=t.count;g<m;g+=3)r.fromBufferAttribute(t,g+0),a.fromBufferAttribute(t,g+1),l.fromBufferAttribute(t,g+2),p.subVectors(l,a),_.subVectors(r,a),p.cross(_),n.setXYZ(g+0,p.x,p.y,p.z),n.setXYZ(g+1,p.x,p.y,p.z),n.setXYZ(g+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(c,f){const h=c.array,p=c.itemSize,_=c.normalized,g=new h.constructor(f.length*p);let m=0,E=0;for(let M=0,x=f.length;M<x;M++){c.isInterleavedBufferAttribute?m=f[M]*c.data.stride+c.offset:m=f[M]*p;for(let y=0;y<p;y++)g[E++]=h[m++]}return new bn(g,p,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Or,n=this.index.array,r=this.attributes;for(const c in r){const f=r[c],h=e(f,n);t.setAttribute(c,h)}const a=this.morphAttributes;for(const c in a){const f=[],h=a[c];for(let p=0,_=h.length;p<_;p++){const g=h[p],m=e(g,n);f.push(m)}t.morphAttributes[c]=f}t.morphTargetsRelative=this.morphTargetsRelative;const l=this.groups;for(let c=0,f=l.length;c<f;c++){const h=l[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const h in f)f[h]!==void 0&&(e[h]=f[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const f in n){const h=n[f];e.data.attributes[f]=h.toJSON(e.data)}const r={};let a=!1;for(const f in this.morphAttributes){const h=this.morphAttributes[f],p=[];for(let _=0,g=h.length;_<g;_++){const m=h[_];p.push(m.toJSON(e.data))}p.length>0&&(r[f]=p,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const h in r){const p=r[h];this.setAttribute(h,p.clone(t))}const a=e.morphAttributes;for(const h in a){const p=[],_=a[h];for(let g=0,m=_.length;g<m;g++)p.push(_[g].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;const l=e.groups;for(let h=0,p=l.length;h<p;h++){const _=l[h];this.addGroup(_.start,_.count,_.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xx=new xn,Oo=new vM,Pf=new Rl,Yx=new le,Nf=new le,Lf=new le,Df=new le,Kp=new le,If=new le,qx=new le,Uf=new le;class er extends zi{constructor(e=new Or,t=new SM){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=r.length;a<l;a++){const c=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,l=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const c=this.morphTargetInfluences;if(a&&c){If.set(0,0,0);for(let f=0,h=a.length;f<h;f++){const p=c[f],_=a[f];p!==0&&(Kp.fromBufferAttribute(_,e),l?If.addScaledVector(Kp,p):If.addScaledVector(Kp.sub(t),p))}t.add(If)}return t}raycast(e,t){const n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pf.copy(n.boundingSphere),Pf.applyMatrix4(a),Oo.copy(e.ray).recast(e.near),!(Pf.containsPoint(Oo.origin)===!1&&(Oo.intersectSphere(Pf,Yx)===null||Oo.origin.distanceToSquared(Yx)>(e.far-e.near)**2))&&(Xx.copy(a).invert(),Oo.copy(e.ray).applyMatrix4(Xx),!(n.boundingBox!==null&&Oo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Oo)))}_computeIntersections(e,t,n){let r;const a=this.geometry,l=this.material,c=a.index,f=a.attributes.position,h=a.attributes.uv,p=a.attributes.uv1,_=a.attributes.normal,g=a.groups,m=a.drawRange;if(c!==null)if(Array.isArray(l))for(let E=0,M=g.length;E<M;E++){const x=g[E],y=l[x.materialIndex],b=Math.max(x.start,m.start),P=Math.min(c.count,Math.min(x.start+x.count,m.start+m.count));for(let T=b,O=P;T<O;T+=3){const I=c.getX(T),L=c.getX(T+1),k=c.getX(T+2);r=Ff(this,y,e,n,h,p,_,I,L,k),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{const E=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let x=E,y=M;x<y;x+=3){const b=c.getX(x),P=c.getX(x+1),T=c.getX(x+2);r=Ff(this,l,e,n,h,p,_,b,P,T),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(f!==void 0)if(Array.isArray(l))for(let E=0,M=g.length;E<M;E++){const x=g[E],y=l[x.materialIndex],b=Math.max(x.start,m.start),P=Math.min(f.count,Math.min(x.start+x.count,m.start+m.count));for(let T=b,O=P;T<O;T+=3){const I=T,L=T+1,k=T+2;r=Ff(this,y,e,n,h,p,_,I,L,k),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{const E=Math.max(0,m.start),M=Math.min(f.count,m.start+m.count);for(let x=E,y=M;x<y;x+=3){const b=x,P=x+1,T=x+2;r=Ff(this,l,e,n,h,p,_,b,P,T),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}}function TA(o,e,t,n,r,a,l,c){let f;if(e.side===ki?f=n.intersectTriangle(l,a,r,!0,c):f=n.intersectTriangle(r,a,l,e.side===xo,c),f===null)return null;Uf.copy(c),Uf.applyMatrix4(o.matrixWorld);const h=t.ray.origin.distanceTo(Uf);return h<t.near||h>t.far?null:{distance:h,point:Uf.clone(),object:o}}function Ff(o,e,t,n,r,a,l,c,f,h){o.getVertexPosition(c,Nf),o.getVertexPosition(f,Lf),o.getVertexPosition(h,Df);const p=TA(o,e,t,n,Nf,Lf,Df,qx);if(p){const _=new le;Fr.getBarycoord(qx,Nf,Lf,Df,_),r&&(p.uv=Fr.getInterpolatedAttribute(r,c,f,h,_,new Gt)),a&&(p.uv1=Fr.getInterpolatedAttribute(a,c,f,h,_,new Gt)),l&&(p.normal=Fr.getInterpolatedAttribute(l,c,f,h,_,new le),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const g={a:c,b:f,c:h,normal:new le,materialIndex:0};Fr.getNormal(Nf,Lf,Df,g.normal),p.face=g,p.barycoord=_}return p}class tc extends Or{constructor(e=1,t=1,n=1,r=1,a=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:l};const c=this;r=Math.floor(r),a=Math.floor(a),l=Math.floor(l);const f=[],h=[],p=[],_=[];let g=0,m=0;E("z","y","x",-1,-1,n,t,e,l,a,0),E("z","y","x",1,-1,n,t,-e,l,a,1),E("x","z","y",1,1,e,n,t,r,l,2),E("x","z","y",1,-1,e,n,-t,r,l,3),E("x","y","z",1,-1,e,t,n,r,a,4),E("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(f),this.setAttribute("position",new ra(h,3)),this.setAttribute("normal",new ra(p,3)),this.setAttribute("uv",new ra(_,2));function E(M,x,y,b,P,T,O,I,L,k,C){const A=T/L,H=O/k,Y=T/2,K=O/2,se=I/2,ce=L+1,ne=k+1;let Z=0,V=0;const ue=new le;for(let U=0;U<ne;U++){const z=U*H-K;for(let ae=0;ae<ce;ae++){const ke=ae*A-Y;ue[M]=ke*b,ue[x]=z*P,ue[y]=se,h.push(ue.x,ue.y,ue.z),ue[M]=0,ue[x]=0,ue[y]=I>0?1:-1,p.push(ue.x,ue.y,ue.z),_.push(ae/L),_.push(1-U/k),Z+=1}}for(let U=0;U<k;U++)for(let z=0;z<L;z++){const ae=g+z+ce*U,ke=g+z+ce*(U+1),Q=g+(z+1)+ce*(U+1),he=g+(z+1)+ce*U;f.push(ae,ke,he),f.push(ke,Q,he),V+=6}c.addGroup(m,V,C),m+=V,g+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tc(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Tl(o){const e={};for(const t in o){e[t]={};for(const n in o[t]){const r=o[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function gi(o){const e={};for(let t=0;t<o.length;t++){const n=Tl(o[t]);for(const r in n)e[r]=n[r]}return e}function AA(o){const e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}function wM(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:zt.workingColorSpace}const CA={clone:Tl,merge:gi};var RA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class As extends ec{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=RA,this.fragmentShader=bA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tl(e.uniforms),this.uniformsGroups=AA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const l=this.uniforms[r].value;l&&l.isTexture?t.uniforms[r]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[r]={type:"m4",value:l.toArray()}:t.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class TM extends zi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xn,this.projectionMatrix=new xn,this.projectionMatrixInverse=new xn,this.coordinateSystem=xs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qs=new le,$x=new Gt,Kx=new Gt;class Ir extends TM{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Mg*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Pp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mg*2*Math.atan(Math.tan(Pp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qs.x,Qs.y).multiplyScalar(-e/Qs.z),Qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qs.x,Qs.y).multiplyScalar(-e/Qs.z)}getViewSize(e,t){return this.getViewBounds(e,$x,Kx),t.subVectors(Kx,$x)}setViewOffset(e,t,n,r,a,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Pp*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r;const l=this.view;if(this.view!==null&&this.view.enabled){const f=l.fullWidth,h=l.fullHeight;a+=l.offsetX*r/f,t-=l.offsetY*n/h,r*=l.width/f,n*=l.height/h}const c=this.filmOffset;c!==0&&(a+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const qa=-90,$a=1;class PA extends zi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ir(qa,$a,e,t);r.layers=this.layers,this.add(r);const a=new Ir(qa,$a,e,t);a.layers=this.layers,this.add(a);const l=new Ir(qa,$a,e,t);l.layers=this.layers,this.add(l);const c=new Ir(qa,$a,e,t);c.layers=this.layers,this.add(c);const f=new Ir(qa,$a,e,t);f.layers=this.layers,this.add(f);const h=new Ir(qa,$a,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,a,l,c,f]=t;for(const h of t)this.remove(h);if(e===xs)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===yd)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,l,c,f,h,p]=this.children,_=e.getRenderTarget(),g=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,a),e.setRenderTarget(n,1,r),e.render(t,l),e.setRenderTarget(n,2,r),e.render(t,c),e.setRenderTarget(n,3,r),e.render(t,f),e.setRenderTarget(n,4,r),e.render(t,h),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,r),e.render(t,p),e.setRenderTarget(_,g,m),e.xr.enabled=E,n.texture.needsPMREMUpdate=!0}}class AM extends Mi{constructor(e,t,n,r,a,l,c,f,h,p){e=e!==void 0?e:[],t=t!==void 0?t:Sl,super(e,t,n,r,a,l,c,f,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class NA extends ua{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new AM(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$r}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new tc(5,5,5),a=new As({name:"CubemapFromEquirect",uniforms:Tl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ki,blending:fo});a.uniforms.tEquirect.value=t;const l=new er(r,a),c=t.minFilter;return t.minFilter===Ko&&(t.minFilter=$r),new PA(1,10,this).update(e,l),t.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(e,t,n,r){const a=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,n,r);e.setRenderTarget(a)}}const Zp=new le,LA=new le,DA=new At;class Wo{constructor(e=new le(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Zp.subVectors(n,t).cross(LA.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Zp),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||DA.getNormalMatrix(e),r=this.coplanarPoint(Zp).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ko=new Rl,Of=new le;class CM{constructor(e=new Wo,t=new Wo,n=new Wo,r=new Wo,a=new Wo,l=new Wo){this.planes=[e,t,n,r,a,l]}set(e,t,n,r,a,l){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(a),c[5].copy(l),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xs){const n=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],f=r[3],h=r[4],p=r[5],_=r[6],g=r[7],m=r[8],E=r[9],M=r[10],x=r[11],y=r[12],b=r[13],P=r[14],T=r[15];if(n[0].setComponents(f-a,g-h,x-m,T-y).normalize(),n[1].setComponents(f+a,g+h,x+m,T+y).normalize(),n[2].setComponents(f+l,g+p,x+E,T+b).normalize(),n[3].setComponents(f-l,g-p,x-E,T-b).normalize(),n[4].setComponents(f-c,g-_,x-M,T-P).normalize(),t===xs)n[5].setComponents(f+c,g+_,x+M,T+P).normalize();else if(t===yd)n[5].setComponents(c,_,M,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ko.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ko.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ko)}intersectsSprite(e){return ko.center.set(0,0,0),ko.radius=.7071067811865476,ko.applyMatrix4(e.matrixWorld),this.intersectsSphere(ko)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Of.x=r.normal.x>0?e.max.x:e.min.x,Of.y=r.normal.y>0?e.max.y:e.min.y,Of.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Of)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function RM(){let o=null,e=!1,t=null,n=null;function r(a,l){t(a,l),n=o.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=o.requestAnimationFrame(r),e=!0)},stop:function(){o.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){o=a}}}function IA(o){const e=new WeakMap;function t(c,f){const h=c.array,p=c.usage,_=h.byteLength,g=o.createBuffer();o.bindBuffer(f,g),o.bufferData(f,h,p),c.onUploadCallback();let m;if(h instanceof Float32Array)m=o.FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?m=o.HALF_FLOAT:m=o.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=o.SHORT;else if(h instanceof Uint32Array)m=o.UNSIGNED_INT;else if(h instanceof Int32Array)m=o.INT;else if(h instanceof Int8Array)m=o.BYTE;else if(h instanceof Uint8Array)m=o.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:_}}function n(c,f,h){const p=f.array,_=f.updateRanges;if(o.bindBuffer(h,c),_.length===0)o.bufferSubData(h,0,p);else{_.sort((m,E)=>m.start-E.start);let g=0;for(let m=1;m<_.length;m++){const E=_[g],M=_[m];M.start<=E.start+E.count+1?E.count=Math.max(E.count,M.start+M.count-E.start):(++g,_[g]=M)}_.length=g+1;for(let m=0,E=_.length;m<E;m++){const M=_[m];o.bufferSubData(h,M.start*p.BYTES_PER_ELEMENT,p,M.start,M.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const f=e.get(c);f&&(o.deleteBuffer(f.buffer),e.delete(c))}function l(c,f){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=e.get(c);if(h===void 0)e.set(c,t(c,f));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,f),h.version=c.version}}return{get:r,remove:a,update:l}}class Pd extends Or{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const a=e/2,l=t/2,c=Math.floor(n),f=Math.floor(r),h=c+1,p=f+1,_=e/c,g=t/f,m=[],E=[],M=[],x=[];for(let y=0;y<p;y++){const b=y*g-l;for(let P=0;P<h;P++){const T=P*_-a;E.push(T,-b,0),M.push(0,0,1),x.push(P/c),x.push(1-y/f)}}for(let y=0;y<f;y++)for(let b=0;b<c;b++){const P=b+h*y,T=b+h*(y+1),O=b+1+h*(y+1),I=b+1+h*y;m.push(P,T,I),m.push(T,O,I)}this.setIndex(m),this.setAttribute("position",new ra(E,3)),this.setAttribute("normal",new ra(M,3)),this.setAttribute("uv",new ra(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pd(e.width,e.height,e.widthSegments,e.heightSegments)}}var UA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,FA=`#ifdef USE_ALPHAHASH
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
#endif`,OA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,BA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,HA=`#ifdef USE_AOMAP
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
#endif`,VA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,GA=`#ifdef USE_BATCHING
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
#endif`,WA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,XA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,YA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qA=`#ifdef USE_IRIDESCENCE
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
#endif`,$A=`#ifdef USE_BUMPMAP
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
#endif`,KA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ZA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,QA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,JA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eC=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tC=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nC=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,iC=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rC=`#define PI 3.141592653589793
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
} // validated`,sC=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,oC=`vec3 transformedNormal = objectNormal;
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
#endif`,aC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fC="gl_FragColor = linearToOutputTexel( gl_FragColor );",dC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hC=`#ifdef USE_ENVMAP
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
#endif`,pC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mC=`#ifdef USE_ENVMAP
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
#endif`,gC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_C=`#ifdef USE_ENVMAP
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
#endif`,vC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,SC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,MC=`#ifdef USE_GRADIENTMAP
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
}`,EC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,TC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,AC=`uniform bool receiveShadow;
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
#endif`,CC=`#ifdef USE_ENVMAP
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
#endif`,RC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,PC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,NC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,LC=`PhysicalMaterial material;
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
#endif`,DC=`struct PhysicalMaterial {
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
}`,IC=`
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
#endif`,UC=`#if defined( RE_IndirectDiffuse )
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
#endif`,FC=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,OC=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kC=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zC=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,BC=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,HC=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,VC=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,GC=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,WC=`#if defined( USE_POINTS_UV )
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
#endif`,jC=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,XC=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,YC=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qC=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$C=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KC=`#ifdef USE_MORPHTARGETS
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
#endif`,ZC=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QC=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,JC=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nR=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,iR=`#ifdef USE_NORMALMAP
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
#endif`,rR=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sR=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oR=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,aR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lR=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uR=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mR=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_R=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xR=`float getShadowMask() {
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
}`,yR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,SR=`#ifdef USE_SKINNING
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
#endif`,MR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ER=`#ifdef USE_SKINNING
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
#endif`,wR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,TR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,AR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,CR=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,RR=`#ifdef USE_TRANSMISSION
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
#endif`,bR=`#ifdef USE_TRANSMISSION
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
#endif`,PR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const IR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,UR=`uniform sampler2D t2D;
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
}`,FR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OR=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BR=`#include <common>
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
}`,HR=`#if DEPTH_PACKING == 3200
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
}`,VR=`#define DISTANCE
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
}`,GR=`#define DISTANCE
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
}`,WR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XR=`uniform float scale;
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
}`,YR=`uniform vec3 diffuse;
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
}`,qR=`#include <common>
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
}`,$R=`uniform vec3 diffuse;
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
}`,KR=`#define LAMBERT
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
}`,ZR=`#define LAMBERT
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
}`,QR=`#define MATCAP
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
}`,JR=`#define MATCAP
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
}`,e2=`#define NORMAL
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
}`,t2=`#define NORMAL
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
}`,n2=`#define PHONG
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
}`,i2=`#define PHONG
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
}`,r2=`#define STANDARD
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
}`,s2=`#define STANDARD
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
}`,o2=`#define TOON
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
}`,a2=`#define TOON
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
}`,l2=`uniform float size;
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
}`,u2=`uniform vec3 diffuse;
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
}`,c2=`#include <common>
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
}`,f2=`uniform vec3 color;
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
}`,d2=`uniform float rotation;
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
}`,h2=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:UA,alphahash_pars_fragment:FA,alphamap_fragment:OA,alphamap_pars_fragment:kA,alphatest_fragment:zA,alphatest_pars_fragment:BA,aomap_fragment:HA,aomap_pars_fragment:VA,batching_pars_vertex:GA,batching_vertex:WA,begin_vertex:jA,beginnormal_vertex:XA,bsdfs:YA,iridescence_fragment:qA,bumpmap_pars_fragment:$A,clipping_planes_fragment:KA,clipping_planes_pars_fragment:ZA,clipping_planes_pars_vertex:QA,clipping_planes_vertex:JA,color_fragment:eC,color_pars_fragment:tC,color_pars_vertex:nC,color_vertex:iC,common:rC,cube_uv_reflection_fragment:sC,defaultnormal_vertex:oC,displacementmap_pars_vertex:aC,displacementmap_vertex:lC,emissivemap_fragment:uC,emissivemap_pars_fragment:cC,colorspace_fragment:fC,colorspace_pars_fragment:dC,envmap_fragment:hC,envmap_common_pars_fragment:pC,envmap_pars_fragment:mC,envmap_pars_vertex:gC,envmap_physical_pars_fragment:CC,envmap_vertex:_C,fog_vertex:vC,fog_pars_vertex:xC,fog_fragment:yC,fog_pars_fragment:SC,gradientmap_pars_fragment:MC,lightmap_pars_fragment:EC,lights_lambert_fragment:wC,lights_lambert_pars_fragment:TC,lights_pars_begin:AC,lights_toon_fragment:RC,lights_toon_pars_fragment:bC,lights_phong_fragment:PC,lights_phong_pars_fragment:NC,lights_physical_fragment:LC,lights_physical_pars_fragment:DC,lights_fragment_begin:IC,lights_fragment_maps:UC,lights_fragment_end:FC,logdepthbuf_fragment:OC,logdepthbuf_pars_fragment:kC,logdepthbuf_pars_vertex:zC,logdepthbuf_vertex:BC,map_fragment:HC,map_pars_fragment:VC,map_particle_fragment:GC,map_particle_pars_fragment:WC,metalnessmap_fragment:jC,metalnessmap_pars_fragment:XC,morphinstance_vertex:YC,morphcolor_vertex:qC,morphnormal_vertex:$C,morphtarget_pars_vertex:KC,morphtarget_vertex:ZC,normal_fragment_begin:QC,normal_fragment_maps:JC,normal_pars_fragment:eR,normal_pars_vertex:tR,normal_vertex:nR,normalmap_pars_fragment:iR,clearcoat_normal_fragment_begin:rR,clearcoat_normal_fragment_maps:sR,clearcoat_pars_fragment:oR,iridescence_pars_fragment:aR,opaque_fragment:lR,packing:uR,premultiplied_alpha_fragment:cR,project_vertex:fR,dithering_fragment:dR,dithering_pars_fragment:hR,roughnessmap_fragment:pR,roughnessmap_pars_fragment:mR,shadowmap_pars_fragment:gR,shadowmap_pars_vertex:_R,shadowmap_vertex:vR,shadowmask_pars_fragment:xR,skinbase_vertex:yR,skinning_pars_vertex:SR,skinning_vertex:MR,skinnormal_vertex:ER,specularmap_fragment:wR,specularmap_pars_fragment:TR,tonemapping_fragment:AR,tonemapping_pars_fragment:CR,transmission_fragment:RR,transmission_pars_fragment:bR,uv_pars_fragment:PR,uv_pars_vertex:NR,uv_vertex:LR,worldpos_vertex:DR,background_vert:IR,background_frag:UR,backgroundCube_vert:FR,backgroundCube_frag:OR,cube_vert:kR,cube_frag:zR,depth_vert:BR,depth_frag:HR,distanceRGBA_vert:VR,distanceRGBA_frag:GR,equirect_vert:WR,equirect_frag:jR,linedashed_vert:XR,linedashed_frag:YR,meshbasic_vert:qR,meshbasic_frag:$R,meshlambert_vert:KR,meshlambert_frag:ZR,meshmatcap_vert:QR,meshmatcap_frag:JR,meshnormal_vert:e2,meshnormal_frag:t2,meshphong_vert:n2,meshphong_frag:i2,meshphysical_vert:r2,meshphysical_frag:s2,meshtoon_vert:o2,meshtoon_frag:a2,points_vert:l2,points_frag:u2,shadow_vert:c2,shadow_frag:f2,sprite_vert:d2,sprite_frag:h2},Be={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},jr={basic:{uniforms:gi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:gi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:gi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:gi([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:gi([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:gi([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:gi([Be.points,Be.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:gi([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:gi([Be.common,Be.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:gi([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:gi([Be.sprite,Be.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distanceRGBA:{uniforms:gi([Be.common,Be.displacementmap,{referencePosition:{value:new le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distanceRGBA_vert,fragmentShader:Ct.distanceRGBA_frag},shadow:{uniforms:gi([Be.lights,Be.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};jr.physical={uniforms:gi([jr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};const kf={r:0,b:0,g:0},zo=new Ts,p2=new xn;function m2(o,e,t,n,r,a,l){const c=new Zt(0);let f=a===!0?0:1,h,p,_=null,g=0,m=null;function E(b){let P=b.isScene===!0?b.background:null;return P&&P.isTexture&&(P=(b.backgroundBlurriness>0?t:e).get(P)),P}function M(b){let P=!1;const T=E(b);T===null?y(c,f):T&&T.isColor&&(y(T,1),P=!0);const O=o.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,l):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,l),(o.autoClear||P)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function x(b,P){const T=E(P);T&&(T.isCubeTexture||T.mapping===Rd)?(p===void 0&&(p=new er(new tc(1,1,1),new As({name:"BackgroundCubeMaterial",uniforms:Tl(jr.backgroundCube.uniforms),vertexShader:jr.backgroundCube.vertexShader,fragmentShader:jr.backgroundCube.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(O,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),zo.copy(P.backgroundRotation),zo.x*=-1,zo.y*=-1,zo.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(zo.y*=-1,zo.z*=-1),p.material.uniforms.envMap.value=T,p.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(p2.makeRotationFromEuler(zo)),p.material.toneMapped=zt.getTransfer(T.colorSpace)!==Jt,(_!==T||g!==T.version||m!==o.toneMapping)&&(p.material.needsUpdate=!0,_=T,g=T.version,m=o.toneMapping),p.layers.enableAll(),b.unshift(p,p.geometry,p.material,0,0,null)):T&&T.isTexture&&(h===void 0&&(h=new er(new Pd(2,2),new As({name:"BackgroundMaterial",uniforms:Tl(jr.background.uniforms),vertexShader:jr.background.vertexShader,fragmentShader:jr.background.fragmentShader,side:xo,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=T,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.toneMapped=zt.getTransfer(T.colorSpace)!==Jt,T.matrixAutoUpdate===!0&&T.updateMatrix(),h.material.uniforms.uvTransform.value.copy(T.matrix),(_!==T||g!==T.version||m!==o.toneMapping)&&(h.material.needsUpdate=!0,_=T,g=T.version,m=o.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function y(b,P){b.getRGB(kf,wM(o)),n.buffers.color.setClear(kf.r,kf.g,kf.b,P,l)}return{getClearColor:function(){return c},setClearColor:function(b,P=1){c.set(b),f=P,y(c,f)},getClearAlpha:function(){return f},setClearAlpha:function(b){f=b,y(c,f)},render:M,addToRenderList:x}}function g2(o,e){const t=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},r=g(null);let a=r,l=!1;function c(A,H,Y,K,se){let ce=!1;const ne=_(K,Y,H);a!==ne&&(a=ne,h(a.object)),ce=m(A,K,Y,se),ce&&E(A,K,Y,se),se!==null&&e.update(se,o.ELEMENT_ARRAY_BUFFER),(ce||l)&&(l=!1,T(A,H,Y,K),se!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function f(){return o.createVertexArray()}function h(A){return o.bindVertexArray(A)}function p(A){return o.deleteVertexArray(A)}function _(A,H,Y){const K=Y.wireframe===!0;let se=n[A.id];se===void 0&&(se={},n[A.id]=se);let ce=se[H.id];ce===void 0&&(ce={},se[H.id]=ce);let ne=ce[K];return ne===void 0&&(ne=g(f()),ce[K]=ne),ne}function g(A){const H=[],Y=[],K=[];for(let se=0;se<t;se++)H[se]=0,Y[se]=0,K[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Y,attributeDivisors:K,object:A,attributes:{},index:null}}function m(A,H,Y,K){const se=a.attributes,ce=H.attributes;let ne=0;const Z=Y.getAttributes();for(const V in Z)if(Z[V].location>=0){const U=se[V];let z=ce[V];if(z===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(z=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(z=A.instanceColor)),U===void 0||U.attribute!==z||z&&U.data!==z.data)return!0;ne++}return a.attributesNum!==ne||a.index!==K}function E(A,H,Y,K){const se={},ce=H.attributes;let ne=0;const Z=Y.getAttributes();for(const V in Z)if(Z[V].location>=0){let U=ce[V];U===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(U=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(U=A.instanceColor));const z={};z.attribute=U,U&&U.data&&(z.data=U.data),se[V]=z,ne++}a.attributes=se,a.attributesNum=ne,a.index=K}function M(){const A=a.newAttributes;for(let H=0,Y=A.length;H<Y;H++)A[H]=0}function x(A){y(A,0)}function y(A,H){const Y=a.newAttributes,K=a.enabledAttributes,se=a.attributeDivisors;Y[A]=1,K[A]===0&&(o.enableVertexAttribArray(A),K[A]=1),se[A]!==H&&(o.vertexAttribDivisor(A,H),se[A]=H)}function b(){const A=a.newAttributes,H=a.enabledAttributes;for(let Y=0,K=H.length;Y<K;Y++)H[Y]!==A[Y]&&(o.disableVertexAttribArray(Y),H[Y]=0)}function P(A,H,Y,K,se,ce,ne){ne===!0?o.vertexAttribIPointer(A,H,Y,se,ce):o.vertexAttribPointer(A,H,Y,K,se,ce)}function T(A,H,Y,K){M();const se=K.attributes,ce=Y.getAttributes(),ne=H.defaultAttributeValues;for(const Z in ce){const V=ce[Z];if(V.location>=0){let ue=se[Z];if(ue===void 0&&(Z==="instanceMatrix"&&A.instanceMatrix&&(ue=A.instanceMatrix),Z==="instanceColor"&&A.instanceColor&&(ue=A.instanceColor)),ue!==void 0){const U=ue.normalized,z=ue.itemSize,ae=e.get(ue);if(ae===void 0)continue;const ke=ae.buffer,Q=ae.type,he=ae.bytesPerElement,ye=Q===o.INT||Q===o.UNSIGNED_INT||ue.gpuType===e_;if(ue.isInterleavedBufferAttribute){const ge=ue.data,Te=ge.stride,Pe=ue.offset;if(ge.isInstancedInterleavedBuffer){for(let et=0;et<V.locationSize;et++)y(V.location+et,ge.meshPerAttribute);A.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let et=0;et<V.locationSize;et++)x(V.location+et);o.bindBuffer(o.ARRAY_BUFFER,ke);for(let et=0;et<V.locationSize;et++)P(V.location+et,z/V.locationSize,Q,U,Te*he,(Pe+z/V.locationSize*et)*he,ye)}else{if(ue.isInstancedBufferAttribute){for(let ge=0;ge<V.locationSize;ge++)y(V.location+ge,ue.meshPerAttribute);A.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ge=0;ge<V.locationSize;ge++)x(V.location+ge);o.bindBuffer(o.ARRAY_BUFFER,ke);for(let ge=0;ge<V.locationSize;ge++)P(V.location+ge,z/V.locationSize,Q,U,z*he,z/V.locationSize*ge*he,ye)}}else if(ne!==void 0){const U=ne[Z];if(U!==void 0)switch(U.length){case 2:o.vertexAttrib2fv(V.location,U);break;case 3:o.vertexAttrib3fv(V.location,U);break;case 4:o.vertexAttrib4fv(V.location,U);break;default:o.vertexAttrib1fv(V.location,U)}}}}b()}function O(){k();for(const A in n){const H=n[A];for(const Y in H){const K=H[Y];for(const se in K)p(K[se].object),delete K[se];delete H[Y]}delete n[A]}}function I(A){if(n[A.id]===void 0)return;const H=n[A.id];for(const Y in H){const K=H[Y];for(const se in K)p(K[se].object),delete K[se];delete H[Y]}delete n[A.id]}function L(A){for(const H in n){const Y=n[H];if(Y[A.id]===void 0)continue;const K=Y[A.id];for(const se in K)p(K[se].object),delete K[se];delete Y[A.id]}}function k(){C(),l=!0,a!==r&&(a=r,h(a.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:k,resetDefaultState:C,dispose:O,releaseStatesOfGeometry:I,releaseStatesOfProgram:L,initAttributes:M,enableAttribute:x,disableUnusedAttributes:b}}function _2(o,e,t){let n;function r(h){n=h}function a(h,p){o.drawArrays(n,h,p),t.update(p,n,1)}function l(h,p,_){_!==0&&(o.drawArraysInstanced(n,h,p,_),t.update(p,n,_))}function c(h,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,p,0,_);let m=0;for(let E=0;E<_;E++)m+=p[E];t.update(m,n,1)}function f(h,p,_,g){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let E=0;E<h.length;E++)l(h[E],p[E],g[E]);else{m.multiDrawArraysInstancedWEBGL(n,h,0,p,0,g,0,_);let E=0;for(let M=0;M<_;M++)E+=p[M]*g[M];t.update(E,n,1)}}this.setMode=r,this.render=a,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function v2(o,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");r=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(L){return!(L!==yr&&n.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(L){const k=L===Ku&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==ws&&n.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Kr&&!k)}function f(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const p=f(h);p!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);const _=t.logarithmicDepthBuffer===!0,g=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=o.getParameter(o.MAX_TEXTURE_SIZE),x=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),b=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),T=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),O=E>0,I=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:f,textureFormatReadable:l,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:_,reverseDepthBuffer:g,maxTextures:m,maxVertexTextures:E,maxTextureSize:M,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:T,vertexTextures:O,maxSamples:I}}function x2(o){const e=this;let t=null,n=0,r=!1,a=!1;const l=new Wo,c=new At,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){const m=_.length!==0||g||n!==0||r;return r=g,n=_.length,m},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(_,g){t=p(_,g,0)},this.setState=function(_,g,m){const E=_.clippingPlanes,M=_.clipIntersection,x=_.clipShadows,y=o.get(_);if(!r||E===null||E.length===0||a&&!x)a?p(null):h();else{const b=a?0:n,P=b*4;let T=y.clippingState||null;f.value=T,T=p(E,g,P,m);for(let O=0;O!==P;++O)T[O]=t[O];y.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function h(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(_,g,m,E){const M=_!==null?_.length:0;let x=null;if(M!==0){if(x=f.value,E!==!0||x===null){const y=m+M*4,b=g.matrixWorldInverse;c.getNormalMatrix(b),(x===null||x.length<y)&&(x=new Float32Array(y));for(let P=0,T=m;P!==M;++P,T+=4)l.copy(_[P]).applyMatrix4(b,c),l.normal.toArray(x,T),x[T+3]=l.constant}f.value=x,f.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}function y2(o){let e=new WeakMap;function t(l,c){return c===Xm?l.mapping=Sl:c===Ym&&(l.mapping=Ml),l}function n(l){if(l&&l.isTexture){const c=l.mapping;if(c===Xm||c===Ym)if(e.has(l)){const f=e.get(l).texture;return t(f,l.mapping)}else{const f=l.image;if(f&&f.height>0){const h=new NA(f.height);return h.fromEquirectangularTexture(o,l),e.set(l,h),l.addEventListener("dispose",r),t(h.texture,l.mapping)}else return null}}return l}function r(l){const c=l.target;c.removeEventListener("dispose",r);const f=e.get(c);f!==void 0&&(e.delete(c),f.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}class bM extends TM{constructor(e=-1,t=1,n=1,r=-1,a=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=n-e,l=n+e,c=r+t,f=r-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,l=a+h*this.view.width,c-=p*this.view.offsetY,f=c-p*this.view.height}this.projectionMatrix.makeOrthographic(a,l,c,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const nl=4,Zx=[.125,.215,.35,.446,.526,.582],Xo=20,Qp=new bM,Qx=new Zt;let Jp=null,em=0,tm=0,nm=!1;const jo=(1+Math.sqrt(5))/2,Ka=1/jo,Jx=[new le(-jo,Ka,0),new le(jo,Ka,0),new le(-Ka,0,jo),new le(Ka,0,jo),new le(0,jo,-Ka),new le(0,jo,Ka),new le(-1,1,-1),new le(1,1,-1),new le(-1,1,1),new le(1,1,1)];class ey{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Jp=this._renderer.getRenderTarget(),em=this._renderer.getActiveCubeFace(),tm=this._renderer.getActiveMipmapLevel(),nm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ny(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jp,em,tm),this._renderer.xr.enabled=nm,e.scissorTest=!1,zf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Sl||e.mapping===Ml?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jp=this._renderer.getRenderTarget(),em=this._renderer.getActiveCubeFace(),tm=this._renderer.getActiveMipmapLevel(),nm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$r,minFilter:$r,generateMipmaps:!1,type:Ku,format:yr,colorSpace:Al,depthBuffer:!1},r=ty(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ty(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S2(a)),this._blurMaterial=M2(a,e,t)}return r}_compileMaterial(e){const t=new er(this._lodPlanes[0],e);this._renderer.compile(t,Qp)}_sceneToCubeUV(e,t,n,r){const c=new Ir(90,1,t,n),f=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],p=this._renderer,_=p.autoClear,g=p.toneMapping;p.getClearColor(Qx),p.toneMapping=ho,p.autoClear=!1;const m=new SM({name:"PMREM.Background",side:ki,depthWrite:!1,depthTest:!1}),E=new er(new tc,m);let M=!1;const x=e.background;x?x.isColor&&(m.color.copy(x),e.background=null,M=!0):(m.color.copy(Qx),M=!0);for(let y=0;y<6;y++){const b=y%3;b===0?(c.up.set(0,f[y],0),c.lookAt(h[y],0,0)):b===1?(c.up.set(0,0,f[y]),c.lookAt(0,h[y],0)):(c.up.set(0,f[y],0),c.lookAt(0,0,h[y]));const P=this._cubeSize;zf(r,b*P,y>2?P:0,P,P),p.setRenderTarget(r),M&&p.render(E,c),p.render(e,c)}E.geometry.dispose(),E.material.dispose(),p.toneMapping=g,p.autoClear=_,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Sl||e.mapping===Ml;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=iy()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ny());const a=r?this._cubemapMaterial:this._equirectMaterial,l=new er(this._lodPlanes[0],a),c=a.uniforms;c.envMap.value=e;const f=this._cubeSize;zf(t,0,0,3*f,2*f),n.setRenderTarget(t),n.render(l,Qp)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const l=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),c=Jx[(r-a-1)%Jx.length];this._blur(e,a-1,a,l,c)}t.autoClear=n}_blur(e,t,n,r,a){const l=this._pingPongRenderTarget;this._halfBlur(e,l,t,n,r,"latitudinal",a),this._halfBlur(l,e,n,n,r,"longitudinal",a)}_halfBlur(e,t,n,r,a,l,c){const f=this._renderer,h=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,_=new er(this._lodPlanes[r],h),g=h.uniforms,m=this._sizeLods[n]-1,E=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*Xo-1),M=a/E,x=isFinite(a)?1+Math.floor(p*M):Xo;x>Xo&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Xo}`);const y=[];let b=0;for(let L=0;L<Xo;++L){const k=L/M,C=Math.exp(-k*k/2);y.push(C),L===0?b+=C:L<x&&(b+=2*C)}for(let L=0;L<y.length;L++)y[L]=y[L]/b;g.envMap.value=e.texture,g.samples.value=x,g.weights.value=y,g.latitudinal.value=l==="latitudinal",c&&(g.poleAxis.value=c);const{_lodMax:P}=this;g.dTheta.value=E,g.mipInt.value=P-n;const T=this._sizeLods[r],O=3*T*(r>P-nl?r-P+nl:0),I=4*(this._cubeSize-T);zf(t,O,I,3*T,2*T),f.setRenderTarget(t),f.render(_,Qp)}}function S2(o){const e=[],t=[],n=[];let r=o;const a=o-nl+1+Zx.length;for(let l=0;l<a;l++){const c=Math.pow(2,r);t.push(c);let f=1/c;l>o-nl?f=Zx[l-o+nl-1]:l===0&&(f=0),n.push(f);const h=1/(c-2),p=-h,_=1+h,g=[p,p,_,p,_,_,p,p,_,_,p,_],m=6,E=6,M=3,x=2,y=1,b=new Float32Array(M*E*m),P=new Float32Array(x*E*m),T=new Float32Array(y*E*m);for(let I=0;I<m;I++){const L=I%3*2/3-1,k=I>2?0:-1,C=[L,k,0,L+2/3,k,0,L+2/3,k+1,0,L,k,0,L+2/3,k+1,0,L,k+1,0];b.set(C,M*E*I),P.set(g,x*E*I);const A=[I,I,I,I,I,I];T.set(A,y*E*I)}const O=new Or;O.setAttribute("position",new bn(b,M)),O.setAttribute("uv",new bn(P,x)),O.setAttribute("faceIndex",new bn(T,y)),e.push(O),r>nl&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ty(o,e,t){const n=new ua(o,e,t);return n.texture.mapping=Rd,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zf(o,e,t,n,r){o.viewport.set(e,t,n,r),o.scissor.set(e,t,n,r)}function M2(o,e,t){const n=new Float32Array(Xo),r=new le(0,1,0);return new As({name:"SphericalGaussianBlur",defines:{n:Xo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:o_(),fragmentShader:`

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
		`,blending:fo,depthTest:!1,depthWrite:!1})}function ny(){return new As({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:o_(),fragmentShader:`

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
		`,blending:fo,depthTest:!1,depthWrite:!1})}function iy(){return new As({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:o_(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fo,depthTest:!1,depthWrite:!1})}function o_(){return`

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
	`}function E2(o){let e=new WeakMap,t=null;function n(c){if(c&&c.isTexture){const f=c.mapping,h=f===Xm||f===Ym,p=f===Sl||f===Ml;if(h||p){let _=e.get(c);const g=_!==void 0?_.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return t===null&&(t=new ey(o)),_=h?t.fromEquirectangular(c,_):t.fromCubemap(c,_),_.texture.pmremVersion=c.pmremVersion,e.set(c,_),_.texture;if(_!==void 0)return _.texture;{const m=c.image;return h&&m&&m.height>0||p&&m&&r(m)?(t===null&&(t=new ey(o)),_=h?t.fromEquirectangular(c):t.fromCubemap(c),_.texture.pmremVersion=c.pmremVersion,e.set(c,_),c.addEventListener("dispose",a),_.texture):null}}}return c}function r(c){let f=0;const h=6;for(let p=0;p<h;p++)c[p]!==void 0&&f++;return f===h}function a(c){const f=c.target;f.removeEventListener("dispose",a);const h=e.get(f);h!==void 0&&(e.delete(f),h.dispose())}function l(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:l}}function w2(o){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=o.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&wu("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function T2(o,e,t,n){const r={},a=new WeakMap;function l(_){const g=_.target;g.index!==null&&e.remove(g.index);for(const E in g.attributes)e.remove(g.attributes[E]);for(const E in g.morphAttributes){const M=g.morphAttributes[E];for(let x=0,y=M.length;x<y;x++)e.remove(M[x])}g.removeEventListener("dispose",l),delete r[g.id];const m=a.get(g);m&&(e.remove(m),a.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(_,g){return r[g.id]===!0||(g.addEventListener("dispose",l),r[g.id]=!0,t.memory.geometries++),g}function f(_){const g=_.attributes;for(const E in g)e.update(g[E],o.ARRAY_BUFFER);const m=_.morphAttributes;for(const E in m){const M=m[E];for(let x=0,y=M.length;x<y;x++)e.update(M[x],o.ARRAY_BUFFER)}}function h(_){const g=[],m=_.index,E=_.attributes.position;let M=0;if(m!==null){const b=m.array;M=m.version;for(let P=0,T=b.length;P<T;P+=3){const O=b[P+0],I=b[P+1],L=b[P+2];g.push(O,I,I,L,L,O)}}else if(E!==void 0){const b=E.array;M=E.version;for(let P=0,T=b.length/3-1;P<T;P+=3){const O=P+0,I=P+1,L=P+2;g.push(O,I,I,L,L,O)}}else return;const x=new(mM(g)?EM:MM)(g,1);x.version=M;const y=a.get(_);y&&e.remove(y),a.set(_,x)}function p(_){const g=a.get(_);if(g){const m=_.index;m!==null&&g.version<m.version&&h(_)}else h(_);return a.get(_)}return{get:c,update:f,getWireframeAttribute:p}}function A2(o,e,t){let n;function r(g){n=g}let a,l;function c(g){a=g.type,l=g.bytesPerElement}function f(g,m){o.drawElements(n,m,a,g*l),t.update(m,n,1)}function h(g,m,E){E!==0&&(o.drawElementsInstanced(n,m,a,g*l,E),t.update(m,n,E))}function p(g,m,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,a,g,0,E);let x=0;for(let y=0;y<E;y++)x+=m[y];t.update(x,n,1)}function _(g,m,E,M){if(E===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let y=0;y<g.length;y++)h(g[y]/l,m[y],M[y]);else{x.multiDrawElementsInstancedWEBGL(n,m,0,a,g,0,M,0,E);let y=0;for(let b=0;b<E;b++)y+=m[b]*M[b];t.update(y,n,1)}}this.setMode=r,this.setIndex=c,this.render=f,this.renderInstances=h,this.renderMultiDraw=p,this.renderMultiDrawInstances=_}function C2(o){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,l,c){switch(t.calls++,l){case o.TRIANGLES:t.triangles+=c*(a/3);break;case o.LINES:t.lines+=c*(a/2);break;case o.LINE_STRIP:t.lines+=c*(a-1);break;case o.LINE_LOOP:t.lines+=c*a;break;case o.POINTS:t.points+=c*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function R2(o,e,t){const n=new WeakMap,r=new En;function a(l,c,f){const h=l.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,_=p!==void 0?p.length:0;let g=n.get(c);if(g===void 0||g.count!==_){let A=function(){k.dispose(),n.delete(c),c.removeEventListener("dispose",A)};var m=A;g!==void 0&&g.texture.dispose();const E=c.morphAttributes.position!==void 0,M=c.morphAttributes.normal!==void 0,x=c.morphAttributes.color!==void 0,y=c.morphAttributes.position||[],b=c.morphAttributes.normal||[],P=c.morphAttributes.color||[];let T=0;E===!0&&(T=1),M===!0&&(T=2),x===!0&&(T=3);let O=c.attributes.position.count*T,I=1;O>e.maxTextureSize&&(I=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const L=new Float32Array(O*I*4*_),k=new _M(L,O,I,_);k.type=Kr,k.needsUpdate=!0;const C=T*4;for(let H=0;H<_;H++){const Y=y[H],K=b[H],se=P[H],ce=O*I*4*H;for(let ne=0;ne<Y.count;ne++){const Z=ne*C;E===!0&&(r.fromBufferAttribute(Y,ne),L[ce+Z+0]=r.x,L[ce+Z+1]=r.y,L[ce+Z+2]=r.z,L[ce+Z+3]=0),M===!0&&(r.fromBufferAttribute(K,ne),L[ce+Z+4]=r.x,L[ce+Z+5]=r.y,L[ce+Z+6]=r.z,L[ce+Z+7]=0),x===!0&&(r.fromBufferAttribute(se,ne),L[ce+Z+8]=r.x,L[ce+Z+9]=r.y,L[ce+Z+10]=r.z,L[ce+Z+11]=se.itemSize===4?r.w:1)}}g={count:_,texture:k,size:new Gt(O,I)},n.set(c,g),c.addEventListener("dispose",A)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)f.getUniforms().setValue(o,"morphTexture",l.morphTexture,t);else{let E=0;for(let x=0;x<h.length;x++)E+=h[x];const M=c.morphTargetsRelative?1:1-E;f.getUniforms().setValue(o,"morphTargetBaseInfluence",M),f.getUniforms().setValue(o,"morphTargetInfluences",h)}f.getUniforms().setValue(o,"morphTargetsTexture",g.texture,t),f.getUniforms().setValue(o,"morphTargetsTextureSize",g.size)}return{update:a}}function b2(o,e,t,n){let r=new WeakMap;function a(f){const h=n.render.frame,p=f.geometry,_=e.get(f,p);if(r.get(_)!==h&&(e.update(_),r.set(_,h)),f.isInstancedMesh&&(f.hasEventListener("dispose",c)===!1&&f.addEventListener("dispose",c),r.get(f)!==h&&(t.update(f.instanceMatrix,o.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,o.ARRAY_BUFFER),r.set(f,h))),f.isSkinnedMesh){const g=f.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return _}function l(){r=new WeakMap}function c(f){const h=f.target;h.removeEventListener("dispose",c),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}class PM extends Mi{constructor(e,t,n,r,a,l,c,f,h,p=fl){if(p!==fl&&p!==wl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&p===fl&&(n=la),n===void 0&&p===wl&&(n=El),super(null,r,a,l,c,f,p,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=c!==void 0?c:Si,this.minFilter=f!==void 0?f:Si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const NM=new Mi,ry=new PM(1,1),LM=new _M,DM=new mA,IM=new AM,sy=[],oy=[],ay=new Float32Array(16),ly=new Float32Array(9),uy=new Float32Array(4);function bl(o,e,t){const n=o[0];if(n<=0||n>0)return o;const r=e*t;let a=sy[r];if(a===void 0&&(a=new Float32Array(r),sy[r]=a),e!==0){n.toArray(a,0);for(let l=1,c=0;l!==e;++l)c+=t,o[l].toArray(a,c)}return a}function Fn(o,e){if(o.length!==e.length)return!1;for(let t=0,n=o.length;t<n;t++)if(o[t]!==e[t])return!1;return!0}function On(o,e){for(let t=0,n=e.length;t<n;t++)o[t]=e[t]}function Nd(o,e){let t=oy[e];t===void 0&&(t=new Int32Array(e),oy[e]=t);for(let n=0;n!==e;++n)t[n]=o.allocateTextureUnit();return t}function P2(o,e){const t=this.cache;t[0]!==e&&(o.uniform1f(this.addr,e),t[0]=e)}function N2(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;o.uniform2fv(this.addr,e),On(t,e)}}function L2(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Fn(t,e))return;o.uniform3fv(this.addr,e),On(t,e)}}function D2(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;o.uniform4fv(this.addr,e),On(t,e)}}function I2(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(Fn(t,e))return;o.uniformMatrix2fv(this.addr,!1,e),On(t,e)}else{if(Fn(t,n))return;uy.set(n),o.uniformMatrix2fv(this.addr,!1,uy),On(t,n)}}function U2(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(Fn(t,e))return;o.uniformMatrix3fv(this.addr,!1,e),On(t,e)}else{if(Fn(t,n))return;ly.set(n),o.uniformMatrix3fv(this.addr,!1,ly),On(t,n)}}function F2(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(Fn(t,e))return;o.uniformMatrix4fv(this.addr,!1,e),On(t,e)}else{if(Fn(t,n))return;ay.set(n),o.uniformMatrix4fv(this.addr,!1,ay),On(t,n)}}function O2(o,e){const t=this.cache;t[0]!==e&&(o.uniform1i(this.addr,e),t[0]=e)}function k2(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;o.uniform2iv(this.addr,e),On(t,e)}}function z2(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;o.uniform3iv(this.addr,e),On(t,e)}}function B2(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;o.uniform4iv(this.addr,e),On(t,e)}}function H2(o,e){const t=this.cache;t[0]!==e&&(o.uniform1ui(this.addr,e),t[0]=e)}function V2(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;o.uniform2uiv(this.addr,e),On(t,e)}}function G2(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;o.uniform3uiv(this.addr,e),On(t,e)}}function W2(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;o.uniform4uiv(this.addr,e),On(t,e)}}function j2(o,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(o.uniform1i(this.addr,r),n[0]=r);let a;this.type===o.SAMPLER_2D_SHADOW?(ry.compareFunction=pM,a=ry):a=NM,t.setTexture2D(e||a,r)}function X2(o,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(o.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||DM,r)}function Y2(o,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(o.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||IM,r)}function q2(o,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(o.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||LM,r)}function $2(o){switch(o){case 5126:return P2;case 35664:return N2;case 35665:return L2;case 35666:return D2;case 35674:return I2;case 35675:return U2;case 35676:return F2;case 5124:case 35670:return O2;case 35667:case 35671:return k2;case 35668:case 35672:return z2;case 35669:case 35673:return B2;case 5125:return H2;case 36294:return V2;case 36295:return G2;case 36296:return W2;case 35678:case 36198:case 36298:case 36306:case 35682:return j2;case 35679:case 36299:case 36307:return X2;case 35680:case 36300:case 36308:case 36293:return Y2;case 36289:case 36303:case 36311:case 36292:return q2}}function K2(o,e){o.uniform1fv(this.addr,e)}function Z2(o,e){const t=bl(e,this.size,2);o.uniform2fv(this.addr,t)}function Q2(o,e){const t=bl(e,this.size,3);o.uniform3fv(this.addr,t)}function J2(o,e){const t=bl(e,this.size,4);o.uniform4fv(this.addr,t)}function eb(o,e){const t=bl(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,t)}function tb(o,e){const t=bl(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,t)}function nb(o,e){const t=bl(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,t)}function ib(o,e){o.uniform1iv(this.addr,e)}function rb(o,e){o.uniform2iv(this.addr,e)}function sb(o,e){o.uniform3iv(this.addr,e)}function ob(o,e){o.uniform4iv(this.addr,e)}function ab(o,e){o.uniform1uiv(this.addr,e)}function lb(o,e){o.uniform2uiv(this.addr,e)}function ub(o,e){o.uniform3uiv(this.addr,e)}function cb(o,e){o.uniform4uiv(this.addr,e)}function fb(o,e,t){const n=this.cache,r=e.length,a=Nd(t,r);Fn(n,a)||(o.uniform1iv(this.addr,a),On(n,a));for(let l=0;l!==r;++l)t.setTexture2D(e[l]||NM,a[l])}function db(o,e,t){const n=this.cache,r=e.length,a=Nd(t,r);Fn(n,a)||(o.uniform1iv(this.addr,a),On(n,a));for(let l=0;l!==r;++l)t.setTexture3D(e[l]||DM,a[l])}function hb(o,e,t){const n=this.cache,r=e.length,a=Nd(t,r);Fn(n,a)||(o.uniform1iv(this.addr,a),On(n,a));for(let l=0;l!==r;++l)t.setTextureCube(e[l]||IM,a[l])}function pb(o,e,t){const n=this.cache,r=e.length,a=Nd(t,r);Fn(n,a)||(o.uniform1iv(this.addr,a),On(n,a));for(let l=0;l!==r;++l)t.setTexture2DArray(e[l]||LM,a[l])}function mb(o){switch(o){case 5126:return K2;case 35664:return Z2;case 35665:return Q2;case 35666:return J2;case 35674:return eb;case 35675:return tb;case 35676:return nb;case 5124:case 35670:return ib;case 35667:case 35671:return rb;case 35668:case 35672:return sb;case 35669:case 35673:return ob;case 5125:return ab;case 36294:return lb;case 36295:return ub;case 36296:return cb;case 35678:case 36198:case 36298:case 36306:case 35682:return fb;case 35679:case 36299:case 36307:return db;case 35680:case 36300:case 36308:case 36293:return hb;case 36289:case 36303:case 36311:case 36292:return pb}}class gb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$2(t.type)}}class _b{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mb(t.type)}}class vb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let a=0,l=r.length;a!==l;++a){const c=r[a];c.setValue(e,t[c.id],n)}}}const im=/(\w+)(\])?(\[|\.)?/g;function cy(o,e){o.seq.push(e),o.map[e.id]=e}function xb(o,e,t){const n=o.name,r=n.length;for(im.lastIndex=0;;){const a=im.exec(n),l=im.lastIndex;let c=a[1];const f=a[2]==="]",h=a[3];if(f&&(c=c|0),h===void 0||h==="["&&l+2===r){cy(t,h===void 0?new gb(c,o,e):new _b(c,o,e));break}else{let _=t.map[c];_===void 0&&(_=new vb(c),cy(t,_)),t=_}}}class od{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const a=e.getActiveUniform(t,r),l=e.getUniformLocation(t,a.name);xb(a,l,this)}}setValue(e,t,n,r){const a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,l=t.length;a!==l;++a){const c=t[a],f=n[c.id];f.needsUpdate!==!1&&c.setValue(e,f.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,a=e.length;r!==a;++r){const l=e[r];l.id in t&&n.push(l)}return n}}function fy(o,e,t){const n=o.createShader(e);return o.shaderSource(n,t),o.compileShader(n),n}const yb=37297;let Sb=0;function Mb(o,e){const t=o.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let l=r;l<a;l++){const c=l+1;n.push(`${c===e?">":" "} ${c}: ${t[l]}`)}return n.join(`
`)}const dy=new At;function Eb(o){zt._getMatrix(dy,zt.workingColorSpace,o);const e=`mat3( ${dy.elements.map(t=>t.toFixed(4))} )`;switch(zt.getTransfer(o)){case bd:return[e,"LinearTransferOETF"];case Jt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function hy(o,e,t){const n=o.getShaderParameter(e,o.COMPILE_STATUS),r=o.getShaderInfoLog(e).trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Mb(o.getShaderSource(e),l)}else return r}function wb(o,e){const t=Eb(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Tb(o,e){let t;switch(e){case HT:t="Linear";break;case VT:t="Reinhard";break;case GT:t="Cineon";break;case WT:t="ACESFilmic";break;case XT:t="AgX";break;case YT:t="Neutral";break;case jT:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+o+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Bf=new le;function Ab(){zt.getLuminanceCoefficients(Bf);const o=Bf.x.toFixed(4),e=Bf.y.toFixed(4),t=Bf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cb(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tu).join(`
`)}function Rb(o){const e=[];for(const t in o){const n=o[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bb(o,e){const t={},n=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const a=o.getActiveAttrib(e,r),l=a.name;let c=1;a.type===o.FLOAT_MAT2&&(c=2),a.type===o.FLOAT_MAT3&&(c=3),a.type===o.FLOAT_MAT4&&(c=4),t[l]={type:a.type,location:o.getAttribLocation(e,l),locationSize:c}}return t}function Tu(o){return o!==""}function py(o,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function my(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Pb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eg(o){return o.replace(Pb,Lb)}const Nb=new Map;function Lb(o,e){let t=Ct[e];if(t===void 0){const n=Nb.get(e);if(n!==void 0)t=Ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Eg(t)}const Db=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gy(o){return o.replace(Db,Ib)}function Ib(o,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function _y(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ub(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===eM?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===MT?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===hs&&(e="SHADOWMAP_TYPE_VSM"),e}function Fb(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Sl:case Ml:e="ENVMAP_TYPE_CUBE";break;case Rd:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ob(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Ml:e="ENVMAP_MODE_REFRACTION";break}return e}function kb(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case nM:e="ENVMAP_BLENDING_MULTIPLY";break;case zT:e="ENVMAP_BLENDING_MIX";break;case BT:e="ENVMAP_BLENDING_ADD";break}return e}function zb(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Bb(o,e,t,n){const r=o.getContext(),a=t.defines;let l=t.vertexShader,c=t.fragmentShader;const f=Ub(t),h=Fb(t),p=Ob(t),_=kb(t),g=zb(t),m=Cb(t),E=Rb(a),M=r.createProgram();let x,y,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Tu).join(`
`),x.length>0&&(x+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Tu).join(`
`),y.length>0&&(y+=`
`)):(x=[_y(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tu).join(`
`),y=[_y(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+_:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ho?"#define TONE_MAPPING":"",t.toneMapping!==ho?Ct.tonemapping_pars_fragment:"",t.toneMapping!==ho?Tb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,wb("linearToOutputTexel",t.outputColorSpace),Ab(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tu).join(`
`)),l=Eg(l),l=py(l,t),l=my(l,t),c=Eg(c),c=py(c,t),c=my(c,t),l=gy(l),c=gy(c),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,y=["#define varying in",t.glslVersion===Px?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Px?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const P=b+x+l,T=b+y+c,O=fy(r,r.VERTEX_SHADER,P),I=fy(r,r.FRAGMENT_SHADER,T);r.attachShader(M,O),r.attachShader(M,I),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function L(H){if(o.debug.checkShaderErrors){const Y=r.getProgramInfoLog(M).trim(),K=r.getShaderInfoLog(O).trim(),se=r.getShaderInfoLog(I).trim();let ce=!0,ne=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(ce=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(r,M,O,I);else{const Z=hy(r,O,"vertex"),V=hy(r,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+Y+`
`+Z+`
`+V)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(K===""||se==="")&&(ne=!1);ne&&(H.diagnostics={runnable:ce,programLog:Y,vertexShader:{log:K,prefix:x},fragmentShader:{log:se,prefix:y}})}r.deleteShader(O),r.deleteShader(I),k=new od(r,M),C=bb(r,M)}let k;this.getUniforms=function(){return k===void 0&&L(this),k};let C;this.getAttributes=function(){return C===void 0&&L(this),C};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(M,yb)),A},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sb++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=O,this.fragmentShader=I,this}let Hb=0;class Vb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(n),l=this._getShaderCacheForMaterial(e);return l.has(r)===!1&&(l.add(r),r.usedTimes++),l.has(a)===!1&&(l.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Gb(e),t.set(e,n)),n}}class Gb{constructor(e){this.id=Hb++,this.code=e,this.usedTimes=0}}function Wb(o,e,t,n,r,a,l){const c=new xM,f=new Vb,h=new Set,p=[],_=r.logarithmicDepthBuffer,g=r.vertexTextures;let m=r.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(C){return h.add(C),C===0?"uv":`uv${C}`}function x(C,A,H,Y,K){const se=Y.fog,ce=K.geometry,ne=C.isMeshStandardMaterial?Y.environment:null,Z=(C.isMeshStandardMaterial?t:e).get(C.envMap||ne),V=Z&&Z.mapping===Rd?Z.image.height:null,ue=E[C.type];C.precision!==null&&(m=r.getMaxPrecision(C.precision),m!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",m,"instead."));const U=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,z=U!==void 0?U.length:0;let ae=0;ce.morphAttributes.position!==void 0&&(ae=1),ce.morphAttributes.normal!==void 0&&(ae=2),ce.morphAttributes.color!==void 0&&(ae=3);let ke,Q,he,ye;if(ue){const ze=jr[ue];ke=ze.vertexShader,Q=ze.fragmentShader}else ke=C.vertexShader,Q=C.fragmentShader,f.update(C),he=f.getVertexShaderID(C),ye=f.getFragmentShaderID(C);const ge=o.getRenderTarget(),Te=o.state.buffers.depth.getReversed(),Pe=K.isInstancedMesh===!0,et=K.isBatchedMesh===!0,yt=!!C.map,lt=!!C.matcap,tt=!!Z,j=!!C.aoMap,Wt=!!C.lightMap,dt=!!C.bumpMap,J=!!C.normalMap,je=!!C.displacementMap,Rt=!!C.emissiveMap,qe=!!C.metalnessMap,F=!!C.roughnessMap,N=C.anisotropy>0,ie=C.clearcoat>0,ve=C.dispersion>0,_e=C.iridescence>0,me=C.sheen>0,De=C.transmission>0,Re=N&&!!C.anisotropyMap,Ue=ie&&!!C.clearcoatMap,mt=ie&&!!C.clearcoatNormalMap,Ee=ie&&!!C.clearcoatRoughnessMap,be=_e&&!!C.iridescenceMap,st=_e&&!!C.iridescenceThicknessMap,it=me&&!!C.sheenColorMap,Ve=me&&!!C.sheenRoughnessMap,St=!!C.specularMap,ot=!!C.specularColorMap,Lt=!!C.specularIntensityMap,G=De&&!!C.transmissionMap,Ne=De&&!!C.thicknessMap,de=!!C.gradientMap,pe=!!C.alphaMap,Le=C.alphaTest>0,Ie=!!C.alphaHash,ht=!!C.extensions;let Ft=ho;C.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Ft=o.toneMapping);const on={shaderID:ue,shaderType:C.type,shaderName:C.name,vertexShader:ke,fragmentShader:Q,defines:C.defines,customVertexShaderID:he,customFragmentShaderID:ye,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:m,batching:et,batchingColor:et&&K._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&K.instanceColor!==null,instancingMorph:Pe&&K.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:ge===null?o.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:Al,alphaToCoverage:!!C.alphaToCoverage,map:yt,matcap:lt,envMap:tt,envMapMode:tt&&Z.mapping,envMapCubeUVHeight:V,aoMap:j,lightMap:Wt,bumpMap:dt,normalMap:J,displacementMap:g&&je,emissiveMap:Rt,normalMapObjectSpace:J&&C.normalMapType===QT,normalMapTangentSpace:J&&C.normalMapType===ZT,metalnessMap:qe,roughnessMap:F,anisotropy:N,anisotropyMap:Re,clearcoat:ie,clearcoatMap:Ue,clearcoatNormalMap:mt,clearcoatRoughnessMap:Ee,dispersion:ve,iridescence:_e,iridescenceMap:be,iridescenceThicknessMap:st,sheen:me,sheenColorMap:it,sheenRoughnessMap:Ve,specularMap:St,specularColorMap:ot,specularIntensityMap:Lt,transmission:De,transmissionMap:G,thicknessMap:Ne,gradientMap:de,opaque:C.transparent===!1&&C.blending===cl&&C.alphaToCoverage===!1,alphaMap:pe,alphaTest:Le,alphaHash:Ie,combine:C.combine,mapUv:yt&&M(C.map.channel),aoMapUv:j&&M(C.aoMap.channel),lightMapUv:Wt&&M(C.lightMap.channel),bumpMapUv:dt&&M(C.bumpMap.channel),normalMapUv:J&&M(C.normalMap.channel),displacementMapUv:je&&M(C.displacementMap.channel),emissiveMapUv:Rt&&M(C.emissiveMap.channel),metalnessMapUv:qe&&M(C.metalnessMap.channel),roughnessMapUv:F&&M(C.roughnessMap.channel),anisotropyMapUv:Re&&M(C.anisotropyMap.channel),clearcoatMapUv:Ue&&M(C.clearcoatMap.channel),clearcoatNormalMapUv:mt&&M(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&M(C.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&M(C.iridescenceMap.channel),iridescenceThicknessMapUv:st&&M(C.iridescenceThicknessMap.channel),sheenColorMapUv:it&&M(C.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&M(C.sheenRoughnessMap.channel),specularMapUv:St&&M(C.specularMap.channel),specularColorMapUv:ot&&M(C.specularColorMap.channel),specularIntensityMapUv:Lt&&M(C.specularIntensityMap.channel),transmissionMapUv:G&&M(C.transmissionMap.channel),thicknessMapUv:Ne&&M(C.thicknessMap.channel),alphaMapUv:pe&&M(C.alphaMap.channel),vertexTangents:!!ce.attributes.tangent&&(J||N),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!ce.attributes.uv&&(yt||pe),fog:!!se,useFog:C.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:Te,skinning:K.isSkinnedMesh===!0,morphTargets:ce.morphAttributes.position!==void 0,morphNormals:ce.morphAttributes.normal!==void 0,morphColors:ce.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ae,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:C.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ft,decodeVideoTexture:yt&&C.map.isVideoTexture===!0&&zt.getTransfer(C.map.colorSpace)===Jt,decodeVideoTextureEmissive:Rt&&C.emissiveMap.isVideoTexture===!0&&zt.getTransfer(C.emissiveMap.colorSpace)===Jt,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===_s,flipSided:C.side===ki,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:ht&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&C.extensions.multiDraw===!0||et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return on.vertexUv1s=h.has(1),on.vertexUv2s=h.has(2),on.vertexUv3s=h.has(3),h.clear(),on}function y(C){const A=[];if(C.shaderID?A.push(C.shaderID):(A.push(C.customVertexShaderID),A.push(C.customFragmentShaderID)),C.defines!==void 0)for(const H in C.defines)A.push(H),A.push(C.defines[H]);return C.isRawShaderMaterial===!1&&(b(A,C),P(A,C),A.push(o.outputColorSpace)),A.push(C.customProgramCacheKey),A.join()}function b(C,A){C.push(A.precision),C.push(A.outputColorSpace),C.push(A.envMapMode),C.push(A.envMapCubeUVHeight),C.push(A.mapUv),C.push(A.alphaMapUv),C.push(A.lightMapUv),C.push(A.aoMapUv),C.push(A.bumpMapUv),C.push(A.normalMapUv),C.push(A.displacementMapUv),C.push(A.emissiveMapUv),C.push(A.metalnessMapUv),C.push(A.roughnessMapUv),C.push(A.anisotropyMapUv),C.push(A.clearcoatMapUv),C.push(A.clearcoatNormalMapUv),C.push(A.clearcoatRoughnessMapUv),C.push(A.iridescenceMapUv),C.push(A.iridescenceThicknessMapUv),C.push(A.sheenColorMapUv),C.push(A.sheenRoughnessMapUv),C.push(A.specularMapUv),C.push(A.specularColorMapUv),C.push(A.specularIntensityMapUv),C.push(A.transmissionMapUv),C.push(A.thicknessMapUv),C.push(A.combine),C.push(A.fogExp2),C.push(A.sizeAttenuation),C.push(A.morphTargetsCount),C.push(A.morphAttributeCount),C.push(A.numDirLights),C.push(A.numPointLights),C.push(A.numSpotLights),C.push(A.numSpotLightMaps),C.push(A.numHemiLights),C.push(A.numRectAreaLights),C.push(A.numDirLightShadows),C.push(A.numPointLightShadows),C.push(A.numSpotLightShadows),C.push(A.numSpotLightShadowsWithMaps),C.push(A.numLightProbes),C.push(A.shadowMapType),C.push(A.toneMapping),C.push(A.numClippingPlanes),C.push(A.numClipIntersection),C.push(A.depthPacking)}function P(C,A){c.disableAll(),A.supportsVertexTextures&&c.enable(0),A.instancing&&c.enable(1),A.instancingColor&&c.enable(2),A.instancingMorph&&c.enable(3),A.matcap&&c.enable(4),A.envMap&&c.enable(5),A.normalMapObjectSpace&&c.enable(6),A.normalMapTangentSpace&&c.enable(7),A.clearcoat&&c.enable(8),A.iridescence&&c.enable(9),A.alphaTest&&c.enable(10),A.vertexColors&&c.enable(11),A.vertexAlphas&&c.enable(12),A.vertexUv1s&&c.enable(13),A.vertexUv2s&&c.enable(14),A.vertexUv3s&&c.enable(15),A.vertexTangents&&c.enable(16),A.anisotropy&&c.enable(17),A.alphaHash&&c.enable(18),A.batching&&c.enable(19),A.dispersion&&c.enable(20),A.batchingColor&&c.enable(21),C.push(c.mask),c.disableAll(),A.fog&&c.enable(0),A.useFog&&c.enable(1),A.flatShading&&c.enable(2),A.logarithmicDepthBuffer&&c.enable(3),A.reverseDepthBuffer&&c.enable(4),A.skinning&&c.enable(5),A.morphTargets&&c.enable(6),A.morphNormals&&c.enable(7),A.morphColors&&c.enable(8),A.premultipliedAlpha&&c.enable(9),A.shadowMapEnabled&&c.enable(10),A.doubleSided&&c.enable(11),A.flipSided&&c.enable(12),A.useDepthPacking&&c.enable(13),A.dithering&&c.enable(14),A.transmission&&c.enable(15),A.sheen&&c.enable(16),A.opaque&&c.enable(17),A.pointsUvs&&c.enable(18),A.decodeVideoTexture&&c.enable(19),A.decodeVideoTextureEmissive&&c.enable(20),A.alphaToCoverage&&c.enable(21),C.push(c.mask)}function T(C){const A=E[C.type];let H;if(A){const Y=jr[A];H=CA.clone(Y.uniforms)}else H=C.uniforms;return H}function O(C,A){let H;for(let Y=0,K=p.length;Y<K;Y++){const se=p[Y];if(se.cacheKey===A){H=se,++H.usedTimes;break}}return H===void 0&&(H=new Bb(o,A,C,a),p.push(H)),H}function I(C){if(--C.usedTimes===0){const A=p.indexOf(C);p[A]=p[p.length-1],p.pop(),C.destroy()}}function L(C){f.remove(C)}function k(){f.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:T,acquireProgram:O,releaseProgram:I,releaseShaderCache:L,programs:p,dispose:k}}function jb(){let o=new WeakMap;function e(l){return o.has(l)}function t(l){let c=o.get(l);return c===void 0&&(c={},o.set(l,c)),c}function n(l){o.delete(l)}function r(l,c,f){o.get(l)[c]=f}function a(){o=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function Xb(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function vy(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function xy(){const o=[];let e=0;const t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function l(_,g,m,E,M,x){let y=o[e];return y===void 0?(y={id:_.id,object:_,geometry:g,material:m,groupOrder:E,renderOrder:_.renderOrder,z:M,group:x},o[e]=y):(y.id=_.id,y.object=_,y.geometry=g,y.material=m,y.groupOrder=E,y.renderOrder=_.renderOrder,y.z=M,y.group=x),e++,y}function c(_,g,m,E,M,x){const y=l(_,g,m,E,M,x);m.transmission>0?n.push(y):m.transparent===!0?r.push(y):t.push(y)}function f(_,g,m,E,M,x){const y=l(_,g,m,E,M,x);m.transmission>0?n.unshift(y):m.transparent===!0?r.unshift(y):t.unshift(y)}function h(_,g){t.length>1&&t.sort(_||Xb),n.length>1&&n.sort(g||vy),r.length>1&&r.sort(g||vy)}function p(){for(let _=e,g=o.length;_<g;_++){const m=o[_];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:c,unshift:f,finish:p,sort:h}}function Yb(){let o=new WeakMap;function e(n,r){const a=o.get(n);let l;return a===void 0?(l=new xy,o.set(n,[l])):r>=a.length?(l=new xy,a.push(l)):l=a[r],l}function t(){o=new WeakMap}return{get:e,dispose:t}}function qb(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new le,color:new Zt};break;case"SpotLight":t={position:new le,direction:new le,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new le,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new le,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":t={color:new Zt,position:new le,halfWidth:new le,halfHeight:new le};break}return o[e.id]=t,t}}}function $b(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=t,t}}}let Kb=0;function Zb(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function Qb(o){const e=new qb,t=$b(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new le);const r=new le,a=new xn,l=new xn;function c(h){let p=0,_=0,g=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let m=0,E=0,M=0,x=0,y=0,b=0,P=0,T=0,O=0,I=0,L=0;h.sort(Zb);for(let C=0,A=h.length;C<A;C++){const H=h[C],Y=H.color,K=H.intensity,se=H.distance,ce=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)p+=Y.r*K,_+=Y.g*K,g+=Y.b*K;else if(H.isLightProbe){for(let ne=0;ne<9;ne++)n.probe[ne].addScaledVector(H.sh.coefficients[ne],K);L++}else if(H.isDirectionalLight){const ne=e.get(H);if(ne.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const Z=H.shadow,V=t.get(H);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=ce,n.directionalShadowMatrix[m]=H.shadow.matrix,b++}n.directional[m]=ne,m++}else if(H.isSpotLight){const ne=e.get(H);ne.position.setFromMatrixPosition(H.matrixWorld),ne.color.copy(Y).multiplyScalar(K),ne.distance=se,ne.coneCos=Math.cos(H.angle),ne.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),ne.decay=H.decay,n.spot[M]=ne;const Z=H.shadow;if(H.map&&(n.spotLightMap[O]=H.map,O++,Z.updateMatrices(H),H.castShadow&&I++),n.spotLightMatrix[M]=Z.matrix,H.castShadow){const V=t.get(H);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.spotShadow[M]=V,n.spotShadowMap[M]=ce,T++}M++}else if(H.isRectAreaLight){const ne=e.get(H);ne.color.copy(Y).multiplyScalar(K),ne.halfWidth.set(H.width*.5,0,0),ne.halfHeight.set(0,H.height*.5,0),n.rectArea[x]=ne,x++}else if(H.isPointLight){const ne=e.get(H);if(ne.color.copy(H.color).multiplyScalar(H.intensity),ne.distance=H.distance,ne.decay=H.decay,H.castShadow){const Z=H.shadow,V=t.get(H);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,n.pointShadow[E]=V,n.pointShadowMap[E]=ce,n.pointShadowMatrix[E]=H.shadow.matrix,P++}n.point[E]=ne,E++}else if(H.isHemisphereLight){const ne=e.get(H);ne.skyColor.copy(H.color).multiplyScalar(K),ne.groundColor.copy(H.groundColor).multiplyScalar(K),n.hemi[y]=ne,y++}}x>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=_,n.ambient[2]=g;const k=n.hash;(k.directionalLength!==m||k.pointLength!==E||k.spotLength!==M||k.rectAreaLength!==x||k.hemiLength!==y||k.numDirectionalShadows!==b||k.numPointShadows!==P||k.numSpotShadows!==T||k.numSpotMaps!==O||k.numLightProbes!==L)&&(n.directional.length=m,n.spot.length=M,n.rectArea.length=x,n.point.length=E,n.hemi.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=P,n.pointShadowMap.length=P,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=P,n.spotLightMatrix.length=T+O-I,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=L,k.directionalLength=m,k.pointLength=E,k.spotLength=M,k.rectAreaLength=x,k.hemiLength=y,k.numDirectionalShadows=b,k.numPointShadows=P,k.numSpotShadows=T,k.numSpotMaps=O,k.numLightProbes=L,n.version=Kb++)}function f(h,p){let _=0,g=0,m=0,E=0,M=0;const x=p.matrixWorldInverse;for(let y=0,b=h.length;y<b;y++){const P=h[y];if(P.isDirectionalLight){const T=n.directional[_];T.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(x),_++}else if(P.isSpotLight){const T=n.spot[m];T.position.setFromMatrixPosition(P.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(x),m++}else if(P.isRectAreaLight){const T=n.rectArea[E];T.position.setFromMatrixPosition(P.matrixWorld),T.position.applyMatrix4(x),l.identity(),a.copy(P.matrixWorld),a.premultiply(x),l.extractRotation(a),T.halfWidth.set(P.width*.5,0,0),T.halfHeight.set(0,P.height*.5,0),T.halfWidth.applyMatrix4(l),T.halfHeight.applyMatrix4(l),E++}else if(P.isPointLight){const T=n.point[g];T.position.setFromMatrixPosition(P.matrixWorld),T.position.applyMatrix4(x),g++}else if(P.isHemisphereLight){const T=n.hemi[M];T.direction.setFromMatrixPosition(P.matrixWorld),T.direction.transformDirection(x),M++}}}return{setup:c,setupView:f,state:n}}function yy(o){const e=new Qb(o),t=[],n=[];function r(p){h.camera=p,t.length=0,n.length=0}function a(p){t.push(p)}function l(p){n.push(p)}function c(){e.setup(t)}function f(p){e.setupView(t,p)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:c,setupLightsView:f,pushLight:a,pushShadow:l}}function Jb(o){let e=new WeakMap;function t(r,a=0){const l=e.get(r);let c;return l===void 0?(c=new yy(o),e.set(r,[c])):a>=l.length?(c=new yy(o),l.push(c)):c=l[a],c}function n(){e=new WeakMap}return{get:t,dispose:n}}class eP extends ec{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$T,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tP extends ec{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const nP=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iP=`uniform sampler2D shadow_pass;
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
}`;function rP(o,e,t){let n=new CM;const r=new Gt,a=new Gt,l=new En,c=new eP({depthPacking:KT}),f=new tP,h={},p=t.maxTextureSize,_={[xo]:ki,[ki]:xo,[_s]:_s},g=new As({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:nP,fragmentShader:iP}),m=g.clone();m.defines.HORIZONTAL_PASS=1;const E=new Or;E.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new er(E,g),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eM;let y=this.type;this.render=function(I,L,k){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||I.length===0)return;const C=o.getRenderTarget(),A=o.getActiveCubeFace(),H=o.getActiveMipmapLevel(),Y=o.state;Y.setBlending(fo),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const K=y!==hs&&this.type===hs,se=y===hs&&this.type!==hs;for(let ce=0,ne=I.length;ce<ne;ce++){const Z=I[ce],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);const ue=V.getFrameExtents();if(r.multiply(ue),a.copy(V.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(a.x=Math.floor(p/ue.x),r.x=a.x*ue.x,V.mapSize.x=a.x),r.y>p&&(a.y=Math.floor(p/ue.y),r.y=a.y*ue.y,V.mapSize.y=a.y)),V.map===null||K===!0||se===!0){const z=this.type!==hs?{minFilter:Si,magFilter:Si}:{};V.map!==null&&V.map.dispose(),V.map=new ua(r.x,r.y,z),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}o.setRenderTarget(V.map),o.clear();const U=V.getViewportCount();for(let z=0;z<U;z++){const ae=V.getViewport(z);l.set(a.x*ae.x,a.y*ae.y,a.x*ae.z,a.y*ae.w),Y.viewport(l),V.updateMatrices(Z,z),n=V.getFrustum(),T(L,k,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===hs&&b(V,k),V.needsUpdate=!1}y=this.type,x.needsUpdate=!1,o.setRenderTarget(C,A,H)};function b(I,L){const k=e.update(M);g.defines.VSM_SAMPLES!==I.blurSamples&&(g.defines.VSM_SAMPLES=I.blurSamples,m.defines.VSM_SAMPLES=I.blurSamples,g.needsUpdate=!0,m.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new ua(r.x,r.y)),g.uniforms.shadow_pass.value=I.map.texture,g.uniforms.resolution.value=I.mapSize,g.uniforms.radius.value=I.radius,o.setRenderTarget(I.mapPass),o.clear(),o.renderBufferDirect(L,null,k,g,M,null),m.uniforms.shadow_pass.value=I.mapPass.texture,m.uniforms.resolution.value=I.mapSize,m.uniforms.radius.value=I.radius,o.setRenderTarget(I.map),o.clear(),o.renderBufferDirect(L,null,k,m,M,null)}function P(I,L,k,C){let A=null;const H=k.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(H!==void 0)A=H;else if(A=k.isPointLight===!0?f:c,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const Y=A.uuid,K=L.uuid;let se=h[Y];se===void 0&&(se={},h[Y]=se);let ce=se[K];ce===void 0&&(ce=A.clone(),se[K]=ce,L.addEventListener("dispose",O)),A=ce}if(A.visible=L.visible,A.wireframe=L.wireframe,C===hs?A.side=L.shadowSide!==null?L.shadowSide:L.side:A.side=L.shadowSide!==null?L.shadowSide:_[L.side],A.alphaMap=L.alphaMap,A.alphaTest=L.alphaTest,A.map=L.map,A.clipShadows=L.clipShadows,A.clippingPlanes=L.clippingPlanes,A.clipIntersection=L.clipIntersection,A.displacementMap=L.displacementMap,A.displacementScale=L.displacementScale,A.displacementBias=L.displacementBias,A.wireframeLinewidth=L.wireframeLinewidth,A.linewidth=L.linewidth,k.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const Y=o.properties.get(A);Y.light=k}return A}function T(I,L,k,C,A){if(I.visible===!1)return;if(I.layers.test(L.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&A===hs)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,I.matrixWorld);const K=e.update(I),se=I.material;if(Array.isArray(se)){const ce=K.groups;for(let ne=0,Z=ce.length;ne<Z;ne++){const V=ce[ne],ue=se[V.materialIndex];if(ue&&ue.visible){const U=P(I,ue,C,A);I.onBeforeShadow(o,I,L,k,K,U,V),o.renderBufferDirect(k,null,K,U,I,V),I.onAfterShadow(o,I,L,k,K,U,V)}}}else if(se.visible){const ce=P(I,se,C,A);I.onBeforeShadow(o,I,L,k,K,ce,null),o.renderBufferDirect(k,null,K,ce,I,null),I.onAfterShadow(o,I,L,k,K,ce,null)}}const Y=I.children;for(let K=0,se=Y.length;K<se;K++)T(Y[K],L,k,C,A)}function O(I){I.target.removeEventListener("dispose",O);for(const k in h){const C=h[k],A=I.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}const sP={[zm]:Bm,[Hm]:Wm,[Vm]:jm,[yl]:Gm,[Bm]:zm,[Wm]:Hm,[jm]:Vm,[Gm]:yl};function oP(o,e){function t(){let G=!1;const Ne=new En;let de=null;const pe=new En(0,0,0,0);return{setMask:function(Le){de!==Le&&!G&&(o.colorMask(Le,Le,Le,Le),de=Le)},setLocked:function(Le){G=Le},setClear:function(Le,Ie,ht,Ft,on){on===!0&&(Le*=Ft,Ie*=Ft,ht*=Ft),Ne.set(Le,Ie,ht,Ft),pe.equals(Ne)===!1&&(o.clearColor(Le,Ie,ht,Ft),pe.copy(Ne))},reset:function(){G=!1,de=null,pe.set(-1,0,0,0)}}}function n(){let G=!1,Ne=!1,de=null,pe=null,Le=null;return{setReversed:function(Ie){if(Ne!==Ie){const ht=e.get("EXT_clip_control");Ne?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT);const Ft=Le;Le=null,this.setClear(Ft)}Ne=Ie},getReversed:function(){return Ne},setTest:function(Ie){Ie?ge(o.DEPTH_TEST):Te(o.DEPTH_TEST)},setMask:function(Ie){de!==Ie&&!G&&(o.depthMask(Ie),de=Ie)},setFunc:function(Ie){if(Ne&&(Ie=sP[Ie]),pe!==Ie){switch(Ie){case zm:o.depthFunc(o.NEVER);break;case Bm:o.depthFunc(o.ALWAYS);break;case Hm:o.depthFunc(o.LESS);break;case yl:o.depthFunc(o.LEQUAL);break;case Vm:o.depthFunc(o.EQUAL);break;case Gm:o.depthFunc(o.GEQUAL);break;case Wm:o.depthFunc(o.GREATER);break;case jm:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}pe=Ie}},setLocked:function(Ie){G=Ie},setClear:function(Ie){Le!==Ie&&(Ne&&(Ie=1-Ie),o.clearDepth(Ie),Le=Ie)},reset:function(){G=!1,de=null,pe=null,Le=null,Ne=!1}}}function r(){let G=!1,Ne=null,de=null,pe=null,Le=null,Ie=null,ht=null,Ft=null,on=null;return{setTest:function(ze){G||(ze?ge(o.STENCIL_TEST):Te(o.STENCIL_TEST))},setMask:function(ze){Ne!==ze&&!G&&(o.stencilMask(ze),Ne=ze)},setFunc:function(ze,Ke,_t){(de!==ze||pe!==Ke||Le!==_t)&&(o.stencilFunc(ze,Ke,_t),de=ze,pe=Ke,Le=_t)},setOp:function(ze,Ke,_t){(Ie!==ze||ht!==Ke||Ft!==_t)&&(o.stencilOp(ze,Ke,_t),Ie=ze,ht=Ke,Ft=_t)},setLocked:function(ze){G=ze},setClear:function(ze){on!==ze&&(o.clearStencil(ze),on=ze)},reset:function(){G=!1,Ne=null,de=null,pe=null,Le=null,Ie=null,ht=null,Ft=null,on=null}}}const a=new t,l=new n,c=new r,f=new WeakMap,h=new WeakMap;let p={},_={},g=new WeakMap,m=[],E=null,M=!1,x=null,y=null,b=null,P=null,T=null,O=null,I=null,L=new Zt(0,0,0),k=0,C=!1,A=null,H=null,Y=null,K=null,se=null;const ce=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ne=!1,Z=0;const V=o.getParameter(o.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),ne=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),ne=Z>=2);let ue=null,U={};const z=o.getParameter(o.SCISSOR_BOX),ae=o.getParameter(o.VIEWPORT),ke=new En().fromArray(z),Q=new En().fromArray(ae);function he(G,Ne,de,pe){const Le=new Uint8Array(4),Ie=o.createTexture();o.bindTexture(G,Ie),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ht=0;ht<de;ht++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(Ne,0,o.RGBA,1,1,pe,0,o.RGBA,o.UNSIGNED_BYTE,Le):o.texImage2D(Ne+ht,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Le);return Ie}const ye={};ye[o.TEXTURE_2D]=he(o.TEXTURE_2D,o.TEXTURE_2D,1),ye[o.TEXTURE_CUBE_MAP]=he(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[o.TEXTURE_2D_ARRAY]=he(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),ye[o.TEXTURE_3D]=he(o.TEXTURE_3D,o.TEXTURE_3D,1,1),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ge(o.DEPTH_TEST),l.setFunc(yl),dt(!1),J(wx),ge(o.CULL_FACE),j(fo);function ge(G){p[G]!==!0&&(o.enable(G),p[G]=!0)}function Te(G){p[G]!==!1&&(o.disable(G),p[G]=!1)}function Pe(G,Ne){return _[G]!==Ne?(o.bindFramebuffer(G,Ne),_[G]=Ne,G===o.DRAW_FRAMEBUFFER&&(_[o.FRAMEBUFFER]=Ne),G===o.FRAMEBUFFER&&(_[o.DRAW_FRAMEBUFFER]=Ne),!0):!1}function et(G,Ne){let de=m,pe=!1;if(G){de=g.get(Ne),de===void 0&&(de=[],g.set(Ne,de));const Le=G.textures;if(de.length!==Le.length||de[0]!==o.COLOR_ATTACHMENT0){for(let Ie=0,ht=Le.length;Ie<ht;Ie++)de[Ie]=o.COLOR_ATTACHMENT0+Ie;de.length=Le.length,pe=!0}}else de[0]!==o.BACK&&(de[0]=o.BACK,pe=!0);pe&&o.drawBuffers(de)}function yt(G){return E!==G?(o.useProgram(G),E=G,!0):!1}const lt={[eo]:o.FUNC_ADD,[ET]:o.FUNC_SUBTRACT,[wT]:o.FUNC_REVERSE_SUBTRACT};lt[TT]=o.MIN,lt[AT]=o.MAX;const tt={[CT]:o.ZERO,[Fm]:o.ONE,[RT]:o.SRC_COLOR,[Om]:o.SRC_ALPHA,[IT]:o.SRC_ALPHA_SATURATE,[LT]:o.DST_COLOR,[PT]:o.DST_ALPHA,[bT]:o.ONE_MINUS_SRC_COLOR,[km]:o.ONE_MINUS_SRC_ALPHA,[DT]:o.ONE_MINUS_DST_COLOR,[NT]:o.ONE_MINUS_DST_ALPHA,[UT]:o.CONSTANT_COLOR,[FT]:o.ONE_MINUS_CONSTANT_COLOR,[OT]:o.CONSTANT_ALPHA,[kT]:o.ONE_MINUS_CONSTANT_ALPHA};function j(G,Ne,de,pe,Le,Ie,ht,Ft,on,ze){if(G===fo){M===!0&&(Te(o.BLEND),M=!1);return}if(M===!1&&(ge(o.BLEND),M=!0),G!==tM){if(G!==x||ze!==C){if((y!==eo||T!==eo)&&(o.blendEquation(o.FUNC_ADD),y=eo,T=eo),ze)switch(G){case cl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Tx:o.blendFunc(o.ONE,o.ONE);break;case Ax:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Cx:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case cl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Tx:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Ax:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Cx:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,P=null,O=null,I=null,L.set(0,0,0),k=0,x=G,C=ze}return}Le=Le||Ne,Ie=Ie||de,ht=ht||pe,(Ne!==y||Le!==T)&&(o.blendEquationSeparate(lt[Ne],lt[Le]),y=Ne,T=Le),(de!==b||pe!==P||Ie!==O||ht!==I)&&(o.blendFuncSeparate(tt[de],tt[pe],tt[Ie],tt[ht]),b=de,P=pe,O=Ie,I=ht),(Ft.equals(L)===!1||on!==k)&&(o.blendColor(Ft.r,Ft.g,Ft.b,on),L.copy(Ft),k=on),x=G,C=!1}function Wt(G,Ne){G.side===_s?Te(o.CULL_FACE):ge(o.CULL_FACE);let de=G.side===ki;Ne&&(de=!de),dt(de),G.blending===cl&&G.transparent===!1?j(fo):j(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),l.setFunc(G.depthFunc),l.setTest(G.depthTest),l.setMask(G.depthWrite),a.setMask(G.colorWrite);const pe=G.stencilWrite;c.setTest(pe),pe&&(c.setMask(G.stencilWriteMask),c.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),c.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Rt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ge(o.SAMPLE_ALPHA_TO_COVERAGE):Te(o.SAMPLE_ALPHA_TO_COVERAGE)}function dt(G){A!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),A=G)}function J(G){G!==yT?(ge(o.CULL_FACE),G!==H&&(G===wx?o.cullFace(o.BACK):G===ST?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Te(o.CULL_FACE),H=G}function je(G){G!==Y&&(ne&&o.lineWidth(G),Y=G)}function Rt(G,Ne,de){G?(ge(o.POLYGON_OFFSET_FILL),(K!==Ne||se!==de)&&(o.polygonOffset(Ne,de),K=Ne,se=de)):Te(o.POLYGON_OFFSET_FILL)}function qe(G){G?ge(o.SCISSOR_TEST):Te(o.SCISSOR_TEST)}function F(G){G===void 0&&(G=o.TEXTURE0+ce-1),ue!==G&&(o.activeTexture(G),ue=G)}function N(G,Ne,de){de===void 0&&(ue===null?de=o.TEXTURE0+ce-1:de=ue);let pe=U[de];pe===void 0&&(pe={type:void 0,texture:void 0},U[de]=pe),(pe.type!==G||pe.texture!==Ne)&&(ue!==de&&(o.activeTexture(de),ue=de),o.bindTexture(G,Ne||ye[G]),pe.type=G,pe.texture=Ne)}function ie(){const G=U[ue];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ve(){try{o.compressedTexImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _e(){try{o.compressedTexImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function me(){try{o.texSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function De(){try{o.texSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Re(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(){try{o.texStorage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ee(){try{o.texStorage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function be(){try{o.texImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function st(){try{o.texImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(G){ke.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),ke.copy(G))}function Ve(G){Q.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),Q.copy(G))}function St(G,Ne){let de=h.get(Ne);de===void 0&&(de=new WeakMap,h.set(Ne,de));let pe=de.get(G);pe===void 0&&(pe=o.getUniformBlockIndex(Ne,G.name),de.set(G,pe))}function ot(G,Ne){const pe=h.get(Ne).get(G);f.get(Ne)!==pe&&(o.uniformBlockBinding(Ne,pe,G.__bindingPointIndex),f.set(Ne,pe))}function Lt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),l.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),p={},ue=null,U={},_={},g=new WeakMap,m=[],E=null,M=!1,x=null,y=null,b=null,P=null,T=null,O=null,I=null,L=new Zt(0,0,0),k=0,C=!1,A=null,H=null,Y=null,K=null,se=null,ke.set(0,0,o.canvas.width,o.canvas.height),Q.set(0,0,o.canvas.width,o.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ge,disable:Te,bindFramebuffer:Pe,drawBuffers:et,useProgram:yt,setBlending:j,setMaterial:Wt,setFlipSided:dt,setCullFace:J,setLineWidth:je,setPolygonOffset:Rt,setScissorTest:qe,activeTexture:F,bindTexture:N,unbindTexture:ie,compressedTexImage2D:ve,compressedTexImage3D:_e,texImage2D:be,texImage3D:st,updateUBOMapping:St,uniformBlockBinding:ot,texStorage2D:mt,texStorage3D:Ee,texSubImage2D:me,texSubImage3D:De,compressedTexSubImage2D:Re,compressedTexSubImage3D:Ue,scissor:it,viewport:Ve,reset:Lt}}function Sy(o,e,t,n){const r=aP(n);switch(t){case aM:return o*e;case uM:return o*e;case cM:return o*e*2;case fM:return o*e/r.components*r.byteLength;case i_:return o*e/r.components*r.byteLength;case dM:return o*e*2/r.components*r.byteLength;case r_:return o*e*2/r.components*r.byteLength;case lM:return o*e*3/r.components*r.byteLength;case yr:return o*e*4/r.components*r.byteLength;case s_:return o*e*4/r.components*r.byteLength;case td:case nd:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case id:case rd:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Zm:case Jm:return Math.max(o,16)*Math.max(e,8)/4;case Km:case Qm:return Math.max(o,8)*Math.max(e,8)/2;case eg:case tg:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case ng:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case ig:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case rg:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case sg:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case og:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case ag:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case lg:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case ug:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case cg:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case fg:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case dg:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case hg:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case pg:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case mg:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case gg:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case sd:case _g:case vg:return Math.ceil(o/4)*Math.ceil(e/4)*16;case hM:case xg:return Math.ceil(o/4)*Math.ceil(e/4)*8;case yg:case Sg:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function aP(o){switch(o){case ws:case rM:return{byteLength:1,components:1};case qu:case sM:case Ku:return{byteLength:2,components:1};case t_:case n_:return{byteLength:2,components:4};case la:case e_:case Kr:return{byteLength:4,components:1};case oM:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function lP(o,e,t,n,r,a,l){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Gt,p=new WeakMap;let _;const g=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(F,N){return m?new OffscreenCanvas(F,N):Sd("canvas")}function M(F,N,ie){let ve=1;const _e=qe(F);if((_e.width>ie||_e.height>ie)&&(ve=ie/Math.max(_e.width,_e.height)),ve<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const me=Math.floor(ve*_e.width),De=Math.floor(ve*_e.height);_===void 0&&(_=E(me,De));const Re=N?E(me,De):_;return Re.width=me,Re.height=De,Re.getContext("2d").drawImage(F,0,0,me,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+me+"x"+De+")."),Re}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),F;return F}function x(F){return F.generateMipmaps}function y(F){o.generateMipmap(F)}function b(F){return F.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?o.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(F,N,ie,ve,_e=!1){if(F!==null){if(o[F]!==void 0)return o[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let me=N;if(N===o.RED&&(ie===o.FLOAT&&(me=o.R32F),ie===o.HALF_FLOAT&&(me=o.R16F),ie===o.UNSIGNED_BYTE&&(me=o.R8)),N===o.RED_INTEGER&&(ie===o.UNSIGNED_BYTE&&(me=o.R8UI),ie===o.UNSIGNED_SHORT&&(me=o.R16UI),ie===o.UNSIGNED_INT&&(me=o.R32UI),ie===o.BYTE&&(me=o.R8I),ie===o.SHORT&&(me=o.R16I),ie===o.INT&&(me=o.R32I)),N===o.RG&&(ie===o.FLOAT&&(me=o.RG32F),ie===o.HALF_FLOAT&&(me=o.RG16F),ie===o.UNSIGNED_BYTE&&(me=o.RG8)),N===o.RG_INTEGER&&(ie===o.UNSIGNED_BYTE&&(me=o.RG8UI),ie===o.UNSIGNED_SHORT&&(me=o.RG16UI),ie===o.UNSIGNED_INT&&(me=o.RG32UI),ie===o.BYTE&&(me=o.RG8I),ie===o.SHORT&&(me=o.RG16I),ie===o.INT&&(me=o.RG32I)),N===o.RGB_INTEGER&&(ie===o.UNSIGNED_BYTE&&(me=o.RGB8UI),ie===o.UNSIGNED_SHORT&&(me=o.RGB16UI),ie===o.UNSIGNED_INT&&(me=o.RGB32UI),ie===o.BYTE&&(me=o.RGB8I),ie===o.SHORT&&(me=o.RGB16I),ie===o.INT&&(me=o.RGB32I)),N===o.RGBA_INTEGER&&(ie===o.UNSIGNED_BYTE&&(me=o.RGBA8UI),ie===o.UNSIGNED_SHORT&&(me=o.RGBA16UI),ie===o.UNSIGNED_INT&&(me=o.RGBA32UI),ie===o.BYTE&&(me=o.RGBA8I),ie===o.SHORT&&(me=o.RGBA16I),ie===o.INT&&(me=o.RGBA32I)),N===o.RGB&&ie===o.UNSIGNED_INT_5_9_9_9_REV&&(me=o.RGB9_E5),N===o.RGBA){const De=_e?bd:zt.getTransfer(ve);ie===o.FLOAT&&(me=o.RGBA32F),ie===o.HALF_FLOAT&&(me=o.RGBA16F),ie===o.UNSIGNED_BYTE&&(me=De===Jt?o.SRGB8_ALPHA8:o.RGBA8),ie===o.UNSIGNED_SHORT_4_4_4_4&&(me=o.RGBA4),ie===o.UNSIGNED_SHORT_5_5_5_1&&(me=o.RGB5_A1)}return(me===o.R16F||me===o.R32F||me===o.RG16F||me===o.RG32F||me===o.RGBA16F||me===o.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function T(F,N){let ie;return F?N===null||N===la||N===El?ie=o.DEPTH24_STENCIL8:N===Kr?ie=o.DEPTH32F_STENCIL8:N===qu&&(ie=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===la||N===El?ie=o.DEPTH_COMPONENT24:N===Kr?ie=o.DEPTH_COMPONENT32F:N===qu&&(ie=o.DEPTH_COMPONENT16),ie}function O(F,N){return x(F)===!0||F.isFramebufferTexture&&F.minFilter!==Si&&F.minFilter!==$r?Math.log2(Math.max(N.width,N.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?N.mipmaps.length:1}function I(F){const N=F.target;N.removeEventListener("dispose",I),k(N),N.isVideoTexture&&p.delete(N)}function L(F){const N=F.target;N.removeEventListener("dispose",L),A(N)}function k(F){const N=n.get(F);if(N.__webglInit===void 0)return;const ie=F.source,ve=g.get(ie);if(ve){const _e=ve[N.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&C(F),Object.keys(ve).length===0&&g.delete(ie)}n.remove(F)}function C(F){const N=n.get(F);o.deleteTexture(N.__webglTexture);const ie=F.source,ve=g.get(ie);delete ve[N.__cacheKey],l.memory.textures--}function A(F){const N=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(N.__webglFramebuffer[ve]))for(let _e=0;_e<N.__webglFramebuffer[ve].length;_e++)o.deleteFramebuffer(N.__webglFramebuffer[ve][_e]);else o.deleteFramebuffer(N.__webglFramebuffer[ve]);N.__webglDepthbuffer&&o.deleteRenderbuffer(N.__webglDepthbuffer[ve])}else{if(Array.isArray(N.__webglFramebuffer))for(let ve=0;ve<N.__webglFramebuffer.length;ve++)o.deleteFramebuffer(N.__webglFramebuffer[ve]);else o.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&o.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&o.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let ve=0;ve<N.__webglColorRenderbuffer.length;ve++)N.__webglColorRenderbuffer[ve]&&o.deleteRenderbuffer(N.__webglColorRenderbuffer[ve]);N.__webglDepthRenderbuffer&&o.deleteRenderbuffer(N.__webglDepthRenderbuffer)}const ie=F.textures;for(let ve=0,_e=ie.length;ve<_e;ve++){const me=n.get(ie[ve]);me.__webglTexture&&(o.deleteTexture(me.__webglTexture),l.memory.textures--),n.remove(ie[ve])}n.remove(F)}let H=0;function Y(){H=0}function K(){const F=H;return F>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+r.maxTextures),H+=1,F}function se(F){const N=[];return N.push(F.wrapS),N.push(F.wrapT),N.push(F.wrapR||0),N.push(F.magFilter),N.push(F.minFilter),N.push(F.anisotropy),N.push(F.internalFormat),N.push(F.format),N.push(F.type),N.push(F.generateMipmaps),N.push(F.premultiplyAlpha),N.push(F.flipY),N.push(F.unpackAlignment),N.push(F.colorSpace),N.join()}function ce(F,N){const ie=n.get(F);if(F.isVideoTexture&&je(F),F.isRenderTargetTexture===!1&&F.version>0&&ie.__version!==F.version){const ve=F.image;if(ve===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(ie,F,N);return}}t.bindTexture(o.TEXTURE_2D,ie.__webglTexture,o.TEXTURE0+N)}function ne(F,N){const ie=n.get(F);if(F.version>0&&ie.__version!==F.version){Q(ie,F,N);return}t.bindTexture(o.TEXTURE_2D_ARRAY,ie.__webglTexture,o.TEXTURE0+N)}function Z(F,N){const ie=n.get(F);if(F.version>0&&ie.__version!==F.version){Q(ie,F,N);return}t.bindTexture(o.TEXTURE_3D,ie.__webglTexture,o.TEXTURE0+N)}function V(F,N){const ie=n.get(F);if(F.version>0&&ie.__version!==F.version){he(ie,F,N);return}t.bindTexture(o.TEXTURE_CUBE_MAP,ie.__webglTexture,o.TEXTURE0+N)}const ue={[qm]:o.REPEAT,[$o]:o.CLAMP_TO_EDGE,[$m]:o.MIRRORED_REPEAT},U={[Si]:o.NEAREST,[qT]:o.NEAREST_MIPMAP_NEAREST,[yf]:o.NEAREST_MIPMAP_LINEAR,[$r]:o.LINEAR,[bp]:o.LINEAR_MIPMAP_NEAREST,[Ko]:o.LINEAR_MIPMAP_LINEAR},z={[JT]:o.NEVER,[sA]:o.ALWAYS,[eA]:o.LESS,[pM]:o.LEQUAL,[tA]:o.EQUAL,[rA]:o.GEQUAL,[nA]:o.GREATER,[iA]:o.NOTEQUAL};function ae(F,N){if(N.type===Kr&&e.has("OES_texture_float_linear")===!1&&(N.magFilter===$r||N.magFilter===bp||N.magFilter===yf||N.magFilter===Ko||N.minFilter===$r||N.minFilter===bp||N.minFilter===yf||N.minFilter===Ko)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(F,o.TEXTURE_WRAP_S,ue[N.wrapS]),o.texParameteri(F,o.TEXTURE_WRAP_T,ue[N.wrapT]),(F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY)&&o.texParameteri(F,o.TEXTURE_WRAP_R,ue[N.wrapR]),o.texParameteri(F,o.TEXTURE_MAG_FILTER,U[N.magFilter]),o.texParameteri(F,o.TEXTURE_MIN_FILTER,U[N.minFilter]),N.compareFunction&&(o.texParameteri(F,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(F,o.TEXTURE_COMPARE_FUNC,z[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===Si||N.minFilter!==yf&&N.minFilter!==Ko||N.type===Kr&&e.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||n.get(N).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");o.texParameterf(F,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,r.getMaxAnisotropy())),n.get(N).__currentAnisotropy=N.anisotropy}}}function ke(F,N){let ie=!1;F.__webglInit===void 0&&(F.__webglInit=!0,N.addEventListener("dispose",I));const ve=N.source;let _e=g.get(ve);_e===void 0&&(_e={},g.set(ve,_e));const me=se(N);if(me!==F.__cacheKey){_e[me]===void 0&&(_e[me]={texture:o.createTexture(),usedTimes:0},l.memory.textures++,ie=!0),_e[me].usedTimes++;const De=_e[F.__cacheKey];De!==void 0&&(_e[F.__cacheKey].usedTimes--,De.usedTimes===0&&C(N)),F.__cacheKey=me,F.__webglTexture=_e[me].texture}return ie}function Q(F,N,ie){let ve=o.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(ve=o.TEXTURE_2D_ARRAY),N.isData3DTexture&&(ve=o.TEXTURE_3D);const _e=ke(F,N),me=N.source;t.bindTexture(ve,F.__webglTexture,o.TEXTURE0+ie);const De=n.get(me);if(me.version!==De.__version||_e===!0){t.activeTexture(o.TEXTURE0+ie);const Re=zt.getPrimaries(zt.workingColorSpace),Ue=N.colorSpace===to?null:zt.getPrimaries(N.colorSpace),mt=N.colorSpace===to||Re===Ue?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,N.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,N.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Ee=M(N.image,!1,r.maxTextureSize);Ee=Rt(N,Ee);const be=a.convert(N.format,N.colorSpace),st=a.convert(N.type);let it=P(N.internalFormat,be,st,N.colorSpace,N.isVideoTexture);ae(ve,N);let Ve;const St=N.mipmaps,ot=N.isVideoTexture!==!0,Lt=De.__version===void 0||_e===!0,G=me.dataReady,Ne=O(N,Ee);if(N.isDepthTexture)it=T(N.format===wl,N.type),Lt&&(ot?t.texStorage2D(o.TEXTURE_2D,1,it,Ee.width,Ee.height):t.texImage2D(o.TEXTURE_2D,0,it,Ee.width,Ee.height,0,be,st,null));else if(N.isDataTexture)if(St.length>0){ot&&Lt&&t.texStorage2D(o.TEXTURE_2D,Ne,it,St[0].width,St[0].height);for(let de=0,pe=St.length;de<pe;de++)Ve=St[de],ot?G&&t.texSubImage2D(o.TEXTURE_2D,de,0,0,Ve.width,Ve.height,be,st,Ve.data):t.texImage2D(o.TEXTURE_2D,de,it,Ve.width,Ve.height,0,be,st,Ve.data);N.generateMipmaps=!1}else ot?(Lt&&t.texStorage2D(o.TEXTURE_2D,Ne,it,Ee.width,Ee.height),G&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,Ee.width,Ee.height,be,st,Ee.data)):t.texImage2D(o.TEXTURE_2D,0,it,Ee.width,Ee.height,0,be,st,Ee.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){ot&&Lt&&t.texStorage3D(o.TEXTURE_2D_ARRAY,Ne,it,St[0].width,St[0].height,Ee.depth);for(let de=0,pe=St.length;de<pe;de++)if(Ve=St[de],N.format!==yr)if(be!==null)if(ot){if(G)if(N.layerUpdates.size>0){const Le=Sy(Ve.width,Ve.height,N.format,N.type);for(const Ie of N.layerUpdates){const ht=Ve.data.subarray(Ie*Le/Ve.data.BYTES_PER_ELEMENT,(Ie+1)*Le/Ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,de,0,0,Ie,Ve.width,Ve.height,1,be,ht)}N.clearLayerUpdates()}else t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,de,0,0,0,Ve.width,Ve.height,Ee.depth,be,Ve.data)}else t.compressedTexImage3D(o.TEXTURE_2D_ARRAY,de,it,Ve.width,Ve.height,Ee.depth,0,Ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?G&&t.texSubImage3D(o.TEXTURE_2D_ARRAY,de,0,0,0,Ve.width,Ve.height,Ee.depth,be,st,Ve.data):t.texImage3D(o.TEXTURE_2D_ARRAY,de,it,Ve.width,Ve.height,Ee.depth,0,be,st,Ve.data)}else{ot&&Lt&&t.texStorage2D(o.TEXTURE_2D,Ne,it,St[0].width,St[0].height);for(let de=0,pe=St.length;de<pe;de++)Ve=St[de],N.format!==yr?be!==null?ot?G&&t.compressedTexSubImage2D(o.TEXTURE_2D,de,0,0,Ve.width,Ve.height,be,Ve.data):t.compressedTexImage2D(o.TEXTURE_2D,de,it,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?G&&t.texSubImage2D(o.TEXTURE_2D,de,0,0,Ve.width,Ve.height,be,st,Ve.data):t.texImage2D(o.TEXTURE_2D,de,it,Ve.width,Ve.height,0,be,st,Ve.data)}else if(N.isDataArrayTexture)if(ot){if(Lt&&t.texStorage3D(o.TEXTURE_2D_ARRAY,Ne,it,Ee.width,Ee.height,Ee.depth),G)if(N.layerUpdates.size>0){const de=Sy(Ee.width,Ee.height,N.format,N.type);for(const pe of N.layerUpdates){const Le=Ee.data.subarray(pe*de/Ee.data.BYTES_PER_ELEMENT,(pe+1)*de/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,pe,Ee.width,Ee.height,1,be,st,Le)}N.clearLayerUpdates()}else t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,be,st,Ee.data)}else t.texImage3D(o.TEXTURE_2D_ARRAY,0,it,Ee.width,Ee.height,Ee.depth,0,be,st,Ee.data);else if(N.isData3DTexture)ot?(Lt&&t.texStorage3D(o.TEXTURE_3D,Ne,it,Ee.width,Ee.height,Ee.depth),G&&t.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,be,st,Ee.data)):t.texImage3D(o.TEXTURE_3D,0,it,Ee.width,Ee.height,Ee.depth,0,be,st,Ee.data);else if(N.isFramebufferTexture){if(Lt)if(ot)t.texStorage2D(o.TEXTURE_2D,Ne,it,Ee.width,Ee.height);else{let de=Ee.width,pe=Ee.height;for(let Le=0;Le<Ne;Le++)t.texImage2D(o.TEXTURE_2D,Le,it,de,pe,0,be,st,null),de>>=1,pe>>=1}}else if(St.length>0){if(ot&&Lt){const de=qe(St[0]);t.texStorage2D(o.TEXTURE_2D,Ne,it,de.width,de.height)}for(let de=0,pe=St.length;de<pe;de++)Ve=St[de],ot?G&&t.texSubImage2D(o.TEXTURE_2D,de,0,0,be,st,Ve):t.texImage2D(o.TEXTURE_2D,de,it,be,st,Ve);N.generateMipmaps=!1}else if(ot){if(Lt){const de=qe(Ee);t.texStorage2D(o.TEXTURE_2D,Ne,it,de.width,de.height)}G&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,be,st,Ee)}else t.texImage2D(o.TEXTURE_2D,0,it,be,st,Ee);x(N)&&y(ve),De.__version=me.version,N.onUpdate&&N.onUpdate(N)}F.__version=N.version}function he(F,N,ie){if(N.image.length!==6)return;const ve=ke(F,N),_e=N.source;t.bindTexture(o.TEXTURE_CUBE_MAP,F.__webglTexture,o.TEXTURE0+ie);const me=n.get(_e);if(_e.version!==me.__version||ve===!0){t.activeTexture(o.TEXTURE0+ie);const De=zt.getPrimaries(zt.workingColorSpace),Re=N.colorSpace===to?null:zt.getPrimaries(N.colorSpace),Ue=N.colorSpace===to||De===Re?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,N.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,N.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const mt=N.isCompressedTexture||N.image[0].isCompressedTexture,Ee=N.image[0]&&N.image[0].isDataTexture,be=[];for(let pe=0;pe<6;pe++)!mt&&!Ee?be[pe]=M(N.image[pe],!0,r.maxCubemapSize):be[pe]=Ee?N.image[pe].image:N.image[pe],be[pe]=Rt(N,be[pe]);const st=be[0],it=a.convert(N.format,N.colorSpace),Ve=a.convert(N.type),St=P(N.internalFormat,it,Ve,N.colorSpace),ot=N.isVideoTexture!==!0,Lt=me.__version===void 0||ve===!0,G=_e.dataReady;let Ne=O(N,st);ae(o.TEXTURE_CUBE_MAP,N);let de;if(mt){ot&&Lt&&t.texStorage2D(o.TEXTURE_CUBE_MAP,Ne,St,st.width,st.height);for(let pe=0;pe<6;pe++){de=be[pe].mipmaps;for(let Le=0;Le<de.length;Le++){const Ie=de[Le];N.format!==yr?it!==null?ot?G&&t.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le,0,0,Ie.width,Ie.height,it,Ie.data):t.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le,St,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?G&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le,0,0,Ie.width,Ie.height,it,Ve,Ie.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le,St,Ie.width,Ie.height,0,it,Ve,Ie.data)}}}else{if(de=N.mipmaps,ot&&Lt){de.length>0&&Ne++;const pe=qe(be[0]);t.texStorage2D(o.TEXTURE_CUBE_MAP,Ne,St,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Ee){ot?G&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,be[pe].width,be[pe].height,it,Ve,be[pe].data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,St,be[pe].width,be[pe].height,0,it,Ve,be[pe].data);for(let Le=0;Le<de.length;Le++){const ht=de[Le].image[pe].image;ot?G&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le+1,0,0,ht.width,ht.height,it,Ve,ht.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le+1,St,ht.width,ht.height,0,it,Ve,ht.data)}}else{ot?G&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,it,Ve,be[pe]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,St,it,Ve,be[pe]);for(let Le=0;Le<de.length;Le++){const Ie=de[Le];ot?G&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le+1,0,0,it,Ve,Ie.image[pe]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le+1,St,it,Ve,Ie.image[pe])}}}x(N)&&y(o.TEXTURE_CUBE_MAP),me.__version=_e.version,N.onUpdate&&N.onUpdate(N)}F.__version=N.version}function ye(F,N,ie,ve,_e,me){const De=a.convert(ie.format,ie.colorSpace),Re=a.convert(ie.type),Ue=P(ie.internalFormat,De,Re,ie.colorSpace),mt=n.get(N),Ee=n.get(ie);if(Ee.__renderTarget=N,!mt.__hasExternalTextures){const be=Math.max(1,N.width>>me),st=Math.max(1,N.height>>me);_e===o.TEXTURE_3D||_e===o.TEXTURE_2D_ARRAY?t.texImage3D(_e,me,Ue,be,st,N.depth,0,De,Re,null):t.texImage2D(_e,me,Ue,be,st,0,De,Re,null)}t.bindFramebuffer(o.FRAMEBUFFER,F),J(N)?c.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ve,_e,Ee.__webglTexture,0,dt(N)):(_e===o.TEXTURE_2D||_e>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ve,_e,Ee.__webglTexture,me),t.bindFramebuffer(o.FRAMEBUFFER,null)}function ge(F,N,ie){if(o.bindRenderbuffer(o.RENDERBUFFER,F),N.depthBuffer){const ve=N.depthTexture,_e=ve&&ve.isDepthTexture?ve.type:null,me=T(N.stencilBuffer,_e),De=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Re=dt(N);J(N)?c.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Re,me,N.width,N.height):ie?o.renderbufferStorageMultisample(o.RENDERBUFFER,Re,me,N.width,N.height):o.renderbufferStorage(o.RENDERBUFFER,me,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,De,o.RENDERBUFFER,F)}else{const ve=N.textures;for(let _e=0;_e<ve.length;_e++){const me=ve[_e],De=a.convert(me.format,me.colorSpace),Re=a.convert(me.type),Ue=P(me.internalFormat,De,Re,me.colorSpace),mt=dt(N);ie&&J(N)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,mt,Ue,N.width,N.height):J(N)?c.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,mt,Ue,N.width,N.height):o.renderbufferStorage(o.RENDERBUFFER,Ue,N.width,N.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Te(F,N){if(N&&N.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(o.FRAMEBUFFER,F),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ve=n.get(N.depthTexture);ve.__renderTarget=N,(!ve.__webglTexture||N.depthTexture.image.width!==N.width||N.depthTexture.image.height!==N.height)&&(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),ce(N.depthTexture,0);const _e=ve.__webglTexture,me=dt(N);if(N.depthTexture.format===fl)J(N)?c.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,_e,0,me):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,_e,0);else if(N.depthTexture.format===wl)J(N)?c.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,_e,0,me):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function Pe(F){const N=n.get(F),ie=F.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==F.depthTexture){const ve=F.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),ve){const _e=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,ve.removeEventListener("dispose",_e)};ve.addEventListener("dispose",_e),N.__depthDisposeCallback=_e}N.__boundDepthTexture=ve}if(F.depthTexture&&!N.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");Te(N.__webglFramebuffer,F)}else if(ie){N.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(o.FRAMEBUFFER,N.__webglFramebuffer[ve]),N.__webglDepthbuffer[ve]===void 0)N.__webglDepthbuffer[ve]=o.createRenderbuffer(),ge(N.__webglDepthbuffer[ve],F,!1);else{const _e=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,me=N.__webglDepthbuffer[ve];o.bindRenderbuffer(o.RENDERBUFFER,me),o.framebufferRenderbuffer(o.FRAMEBUFFER,_e,o.RENDERBUFFER,me)}}else if(t.bindFramebuffer(o.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=o.createRenderbuffer(),ge(N.__webglDepthbuffer,F,!1);else{const ve=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_e=N.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,_e),o.framebufferRenderbuffer(o.FRAMEBUFFER,ve,o.RENDERBUFFER,_e)}t.bindFramebuffer(o.FRAMEBUFFER,null)}function et(F,N,ie){const ve=n.get(F);N!==void 0&&ye(ve.__webglFramebuffer,F,F.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ie!==void 0&&Pe(F)}function yt(F){const N=F.texture,ie=n.get(F),ve=n.get(N);F.addEventListener("dispose",L);const _e=F.textures,me=F.isWebGLCubeRenderTarget===!0,De=_e.length>1;if(De||(ve.__webglTexture===void 0&&(ve.__webglTexture=o.createTexture()),ve.__version=N.version,l.memory.textures++),me){ie.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(N.mipmaps&&N.mipmaps.length>0){ie.__webglFramebuffer[Re]=[];for(let Ue=0;Ue<N.mipmaps.length;Ue++)ie.__webglFramebuffer[Re][Ue]=o.createFramebuffer()}else ie.__webglFramebuffer[Re]=o.createFramebuffer()}else{if(N.mipmaps&&N.mipmaps.length>0){ie.__webglFramebuffer=[];for(let Re=0;Re<N.mipmaps.length;Re++)ie.__webglFramebuffer[Re]=o.createFramebuffer()}else ie.__webglFramebuffer=o.createFramebuffer();if(De)for(let Re=0,Ue=_e.length;Re<Ue;Re++){const mt=n.get(_e[Re]);mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture(),l.memory.textures++)}if(F.samples>0&&J(F)===!1){ie.__webglMultisampledFramebuffer=o.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(o.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let Re=0;Re<_e.length;Re++){const Ue=_e[Re];ie.__webglColorRenderbuffer[Re]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ie.__webglColorRenderbuffer[Re]);const mt=a.convert(Ue.format,Ue.colorSpace),Ee=a.convert(Ue.type),be=P(Ue.internalFormat,mt,Ee,Ue.colorSpace,F.isXRRenderTarget===!0),st=dt(F);o.renderbufferStorageMultisample(o.RENDERBUFFER,st,be,F.width,F.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Re,o.RENDERBUFFER,ie.__webglColorRenderbuffer[Re])}o.bindRenderbuffer(o.RENDERBUFFER,null),F.depthBuffer&&(ie.__webglDepthRenderbuffer=o.createRenderbuffer(),ge(ie.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(o.FRAMEBUFFER,null)}}if(me){t.bindTexture(o.TEXTURE_CUBE_MAP,ve.__webglTexture),ae(o.TEXTURE_CUBE_MAP,N);for(let Re=0;Re<6;Re++)if(N.mipmaps&&N.mipmaps.length>0)for(let Ue=0;Ue<N.mipmaps.length;Ue++)ye(ie.__webglFramebuffer[Re][Ue],F,N,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ue);else ye(ie.__webglFramebuffer[Re],F,N,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);x(N)&&y(o.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let Re=0,Ue=_e.length;Re<Ue;Re++){const mt=_e[Re],Ee=n.get(mt);t.bindTexture(o.TEXTURE_2D,Ee.__webglTexture),ae(o.TEXTURE_2D,mt),ye(ie.__webglFramebuffer,F,mt,o.COLOR_ATTACHMENT0+Re,o.TEXTURE_2D,0),x(mt)&&y(o.TEXTURE_2D)}t.unbindTexture()}else{let Re=o.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Re=F.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),t.bindTexture(Re,ve.__webglTexture),ae(Re,N),N.mipmaps&&N.mipmaps.length>0)for(let Ue=0;Ue<N.mipmaps.length;Ue++)ye(ie.__webglFramebuffer[Ue],F,N,o.COLOR_ATTACHMENT0,Re,Ue);else ye(ie.__webglFramebuffer,F,N,o.COLOR_ATTACHMENT0,Re,0);x(N)&&y(Re),t.unbindTexture()}F.depthBuffer&&Pe(F)}function lt(F){const N=F.textures;for(let ie=0,ve=N.length;ie<ve;ie++){const _e=N[ie];if(x(_e)){const me=b(F),De=n.get(_e).__webglTexture;t.bindTexture(me,De),y(me),t.unbindTexture()}}}const tt=[],j=[];function Wt(F){if(F.samples>0){if(J(F)===!1){const N=F.textures,ie=F.width,ve=F.height;let _e=o.COLOR_BUFFER_BIT;const me=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,De=n.get(F),Re=N.length>1;if(Re)for(let Ue=0;Ue<N.length;Ue++)t.bindFramebuffer(o.FRAMEBUFFER,De.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ue,o.RENDERBUFFER,null),t.bindFramebuffer(o.FRAMEBUFFER,De.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ue,o.TEXTURE_2D,null,0);t.bindFramebuffer(o.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ue=0;Ue<N.length;Ue++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(_e|=o.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(_e|=o.STENCIL_BUFFER_BIT)),Re){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,De.__webglColorRenderbuffer[Ue]);const mt=n.get(N[Ue]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,mt,0)}o.blitFramebuffer(0,0,ie,ve,0,0,ie,ve,_e,o.NEAREST),f===!0&&(tt.length=0,j.length=0,tt.push(o.COLOR_ATTACHMENT0+Ue),F.depthBuffer&&F.resolveDepthBuffer===!1&&(tt.push(me),j.push(me),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,j)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(o.READ_FRAMEBUFFER,null),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Re)for(let Ue=0;Ue<N.length;Ue++){t.bindFramebuffer(o.FRAMEBUFFER,De.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ue,o.RENDERBUFFER,De.__webglColorRenderbuffer[Ue]);const mt=n.get(N[Ue]).__webglTexture;t.bindFramebuffer(o.FRAMEBUFFER,De.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ue,o.TEXTURE_2D,mt,0)}t.bindFramebuffer(o.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&f){const N=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[N])}}}function dt(F){return Math.min(r.maxSamples,F.samples)}function J(F){const N=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function je(F){const N=l.render.frame;p.get(F)!==N&&(p.set(F,N),F.update())}function Rt(F,N){const ie=F.colorSpace,ve=F.format,_e=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ie!==Al&&ie!==to&&(zt.getTransfer(ie)===Jt?(ve!==yr||_e!==ws)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),N}function qe(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(h.width=F.naturalWidth||F.width,h.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(h.width=F.displayWidth,h.height=F.displayHeight):(h.width=F.width,h.height=F.height),h}this.allocateTextureUnit=K,this.resetTextureUnits=Y,this.setTexture2D=ce,this.setTexture2DArray=ne,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=et,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=J}function uP(o,e){function t(n,r=to){let a;const l=zt.getTransfer(r);if(n===ws)return o.UNSIGNED_BYTE;if(n===t_)return o.UNSIGNED_SHORT_4_4_4_4;if(n===n_)return o.UNSIGNED_SHORT_5_5_5_1;if(n===oM)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===rM)return o.BYTE;if(n===sM)return o.SHORT;if(n===qu)return o.UNSIGNED_SHORT;if(n===e_)return o.INT;if(n===la)return o.UNSIGNED_INT;if(n===Kr)return o.FLOAT;if(n===Ku)return o.HALF_FLOAT;if(n===aM)return o.ALPHA;if(n===lM)return o.RGB;if(n===yr)return o.RGBA;if(n===uM)return o.LUMINANCE;if(n===cM)return o.LUMINANCE_ALPHA;if(n===fl)return o.DEPTH_COMPONENT;if(n===wl)return o.DEPTH_STENCIL;if(n===fM)return o.RED;if(n===i_)return o.RED_INTEGER;if(n===dM)return o.RG;if(n===r_)return o.RG_INTEGER;if(n===s_)return o.RGBA_INTEGER;if(n===td||n===nd||n===id||n===rd)if(l===Jt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===td)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===id)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===td)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nd)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===id)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rd)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Km||n===Zm||n===Qm||n===Jm)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Km)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zm)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qm)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jm)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eg||n===tg||n===ng)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===eg||n===tg)return l===Jt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===ng)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ig||n===rg||n===sg||n===og||n===ag||n===lg||n===ug||n===cg||n===fg||n===dg||n===hg||n===pg||n===mg||n===gg)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===ig)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===og)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ag)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ug)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sd||n===_g||n===vg)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===sd)return l===Jt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_g)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vg)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hM||n===xg||n===yg||n===Sg)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===sd)return a.COMPRESSED_RED_RGTC1_EXT;if(n===xg)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yg)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sg)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===El?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:t}}class cP extends Ir{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Hf extends zi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fP={type:"move"};class rm{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hf,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hf,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new le,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new le),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hf,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new le,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new le),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,l=null;const c=this._targetRay,f=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){l=!0;for(const M of e.hand.values()){const x=t.getJointPose(M,n),y=this._getHandJoint(h,M);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}const p=h.joints["index-finger-tip"],_=h.joints["thumb-tip"],g=p.position.distanceTo(_.position),m=.02,E=.005;h.inputState.pinching&&g>m+E?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=m-E&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(f.matrix.fromArray(a.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,a.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(a.linearVelocity)):f.hasLinearVelocity=!1,a.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(a.angularVelocity)):f.hasAngularVelocity=!1));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(fP)))}return c!==null&&(c.visible=r!==null),f!==null&&(f.visible=a!==null),h!==null&&(h.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Hf;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const dP=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hP=`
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

}`;class pP{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new Mi,a=e.properties.get(r);a.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new As({vertexShader:dP,fragmentShader:hP,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new er(new Pd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mP extends Cl{constructor(e,t){super();const n=this;let r=null,a=1,l=null,c="local-floor",f=1,h=null,p=null,_=null,g=null,m=null,E=null;const M=new pP,x=t.getContextAttributes();let y=null,b=null;const P=[],T=[],O=new Gt;let I=null;const L=new Ir;L.viewport=new En;const k=new Ir;k.viewport=new En;const C=[L,k],A=new cP;let H=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let he=P[Q];return he===void 0&&(he=new rm,P[Q]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Q){let he=P[Q];return he===void 0&&(he=new rm,P[Q]=he),he.getGripSpace()},this.getHand=function(Q){let he=P[Q];return he===void 0&&(he=new rm,P[Q]=he),he.getHandSpace()};function K(Q){const he=T.indexOf(Q.inputSource);if(he===-1)return;const ye=P[he];ye!==void 0&&(ye.update(Q.inputSource,Q.frame,h||l),ye.dispatchEvent({type:Q.type,data:Q.inputSource}))}function se(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",se),r.removeEventListener("inputsourceschange",ce);for(let Q=0;Q<P.length;Q++){const he=T[Q];he!==null&&(T[Q]=null,P[Q].disconnect(he))}H=null,Y=null,M.reset(),e.setRenderTarget(y),m=null,g=null,_=null,r=null,b=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){c=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||l},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return g!==null?g:m},this.getBinding=function(){return _},this.getFrame=function(){return E},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",se),r.addEventListener("inputsourceschange",ce),x.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(O),r.renderState.layers===void 0){const he={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,t,he),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new ua(m.framebufferWidth,m.framebufferHeight,{format:yr,type:ws,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let he=null,ye=null,ge=null;x.depth&&(ge=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=x.stencil?wl:fl,ye=x.stencil?El:la);const Te={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:a};_=new XRWebGLBinding(r,t),g=_.createProjectionLayer(Te),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),b=new ua(g.textureWidth,g.textureHeight,{format:yr,type:ws,depthTexture:new PM(g.textureWidth,g.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(f),h=null,l=await r.requestReferenceSpace(c),ke.setContext(r),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ce(Q){for(let he=0;he<Q.removed.length;he++){const ye=Q.removed[he],ge=T.indexOf(ye);ge>=0&&(T[ge]=null,P[ge].disconnect(ye))}for(let he=0;he<Q.added.length;he++){const ye=Q.added[he];let ge=T.indexOf(ye);if(ge===-1){for(let Pe=0;Pe<P.length;Pe++)if(Pe>=T.length){T.push(ye),ge=Pe;break}else if(T[Pe]===null){T[Pe]=ye,ge=Pe;break}if(ge===-1)break}const Te=P[ge];Te&&Te.connect(ye)}}const ne=new le,Z=new le;function V(Q,he,ye){ne.setFromMatrixPosition(he.matrixWorld),Z.setFromMatrixPosition(ye.matrixWorld);const ge=ne.distanceTo(Z),Te=he.projectionMatrix.elements,Pe=ye.projectionMatrix.elements,et=Te[14]/(Te[10]-1),yt=Te[14]/(Te[10]+1),lt=(Te[9]+1)/Te[5],tt=(Te[9]-1)/Te[5],j=(Te[8]-1)/Te[0],Wt=(Pe[8]+1)/Pe[0],dt=et*j,J=et*Wt,je=ge/(-j+Wt),Rt=je*-j;if(he.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Rt),Q.translateZ(je),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Te[10]===-1)Q.projectionMatrix.copy(he.projectionMatrix),Q.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const qe=et+je,F=yt+je,N=dt-Rt,ie=J+(ge-Rt),ve=lt*yt/F*qe,_e=tt*yt/F*qe;Q.projectionMatrix.makePerspective(N,ie,ve,_e,qe,F),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ue(Q,he){he===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(he.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let he=Q.near,ye=Q.far;M.texture!==null&&(M.depthNear>0&&(he=M.depthNear),M.depthFar>0&&(ye=M.depthFar)),A.near=k.near=L.near=he,A.far=k.far=L.far=ye,(H!==A.near||Y!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),H=A.near,Y=A.far),L.layers.mask=Q.layers.mask|2,k.layers.mask=Q.layers.mask|4,A.layers.mask=L.layers.mask|k.layers.mask;const ge=Q.parent,Te=A.cameras;ue(A,ge);for(let Pe=0;Pe<Te.length;Pe++)ue(Te[Pe],ge);Te.length===2?V(A,L,k):A.projectionMatrix.copy(L.projectionMatrix),U(Q,A,ge)};function U(Q,he,ye){ye===null?Q.matrix.copy(he.matrixWorld):(Q.matrix.copy(ye.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(he.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(he.projectionMatrix),Q.projectionMatrixInverse.copy(he.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Mg*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(g===null&&m===null))return f},this.setFoveation=function(Q){f=Q,g!==null&&(g.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(A)};let z=null;function ae(Q,he){if(p=he.getViewerPose(h||l),E=he,p!==null){const ye=p.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let ge=!1;ye.length!==A.cameras.length&&(A.cameras.length=0,ge=!0);for(let Pe=0;Pe<ye.length;Pe++){const et=ye[Pe];let yt=null;if(m!==null)yt=m.getViewport(et);else{const tt=_.getViewSubImage(g,et);yt=tt.viewport,Pe===0&&(e.setRenderTargetTextures(b,tt.colorTexture,g.ignoreDepthValues?void 0:tt.depthStencilTexture),e.setRenderTarget(b))}let lt=C[Pe];lt===void 0&&(lt=new Ir,lt.layers.enable(Pe),lt.viewport=new En,C[Pe]=lt),lt.matrix.fromArray(et.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(et.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(yt.x,yt.y,yt.width,yt.height),Pe===0&&(A.matrix.copy(lt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ge===!0&&A.cameras.push(lt)}const Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")){const Pe=_.getDepthInformation(ye[0]);Pe&&Pe.isValid&&Pe.texture&&M.init(e,Pe,r.renderState)}}for(let ye=0;ye<P.length;ye++){const ge=T[ye],Te=P[ye];ge!==null&&Te!==void 0&&Te.update(ge,he,h||l)}z&&z(Q,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),E=null}const ke=new RM;ke.setAnimationLoop(ae),this.setAnimationLoop=function(Q){z=Q},this.dispose=function(){}}}const Bo=new Ts,gP=new xn;function _P(o,e){function t(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function n(x,y){y.color.getRGB(x.fogColor.value,wM(o)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function r(x,y,b,P,T){y.isMeshBasicMaterial||y.isMeshLambertMaterial?a(x,y):y.isMeshToonMaterial?(a(x,y),_(x,y)):y.isMeshPhongMaterial?(a(x,y),p(x,y)):y.isMeshStandardMaterial?(a(x,y),g(x,y),y.isMeshPhysicalMaterial&&m(x,y,T)):y.isMeshMatcapMaterial?(a(x,y),E(x,y)):y.isMeshDepthMaterial?a(x,y):y.isMeshDistanceMaterial?(a(x,y),M(x,y)):y.isMeshNormalMaterial?a(x,y):y.isLineBasicMaterial?(l(x,y),y.isLineDashedMaterial&&c(x,y)):y.isPointsMaterial?f(x,y,b,P):y.isSpriteMaterial?h(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function a(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,t(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===ki&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,t(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===ki&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,t(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,t(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);const b=e.get(y),P=b.envMap,T=b.envMapRotation;P&&(x.envMap.value=P,Bo.copy(T),Bo.x*=-1,Bo.y*=-1,Bo.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Bo.y*=-1,Bo.z*=-1),x.envMapRotation.value.setFromMatrix4(gP.makeRotationFromEuler(Bo)),x.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,x.aoMapTransform))}function l(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform))}function c(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function f(x,y,b,P){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*b,x.scale.value=P*.5,y.map&&(x.map.value=y.map,t(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function h(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function p(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function _(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function g(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function m(x,y,b){x.ior.value=y.ior,y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ki&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,x.specularIntensityMapTransform))}function E(x,y){y.matcap&&(x.matcap.value=y.matcap)}function M(x,y){const b=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function vP(o,e,t,n){let r={},a={},l=[];const c=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function f(b,P){const T=P.program;n.uniformBlockBinding(b,T)}function h(b,P){let T=r[b.id];T===void 0&&(E(b),T=p(b),r[b.id]=T,b.addEventListener("dispose",x));const O=P.program;n.updateUBOMapping(b,O);const I=e.render.frame;a[b.id]!==I&&(g(b),a[b.id]=I)}function p(b){const P=_();b.__bindingPointIndex=P;const T=o.createBuffer(),O=b.__size,I=b.usage;return o.bindBuffer(o.UNIFORM_BUFFER,T),o.bufferData(o.UNIFORM_BUFFER,O,I),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,T),T}function _(){for(let b=0;b<c;b++)if(l.indexOf(b)===-1)return l.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(b){const P=r[b.id],T=b.uniforms,O=b.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let I=0,L=T.length;I<L;I++){const k=Array.isArray(T[I])?T[I]:[T[I]];for(let C=0,A=k.length;C<A;C++){const H=k[C];if(m(H,I,C,O)===!0){const Y=H.__offset,K=Array.isArray(H.value)?H.value:[H.value];let se=0;for(let ce=0;ce<K.length;ce++){const ne=K[ce],Z=M(ne);typeof ne=="number"||typeof ne=="boolean"?(H.__data[0]=ne,o.bufferSubData(o.UNIFORM_BUFFER,Y+se,H.__data)):ne.isMatrix3?(H.__data[0]=ne.elements[0],H.__data[1]=ne.elements[1],H.__data[2]=ne.elements[2],H.__data[3]=0,H.__data[4]=ne.elements[3],H.__data[5]=ne.elements[4],H.__data[6]=ne.elements[5],H.__data[7]=0,H.__data[8]=ne.elements[6],H.__data[9]=ne.elements[7],H.__data[10]=ne.elements[8],H.__data[11]=0):(ne.toArray(H.__data,se),se+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,Y,H.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function m(b,P,T,O){const I=b.value,L=P+"_"+T;if(O[L]===void 0)return typeof I=="number"||typeof I=="boolean"?O[L]=I:O[L]=I.clone(),!0;{const k=O[L];if(typeof I=="number"||typeof I=="boolean"){if(k!==I)return O[L]=I,!0}else if(k.equals(I)===!1)return k.copy(I),!0}return!1}function E(b){const P=b.uniforms;let T=0;const O=16;for(let L=0,k=P.length;L<k;L++){const C=Array.isArray(P[L])?P[L]:[P[L]];for(let A=0,H=C.length;A<H;A++){const Y=C[A],K=Array.isArray(Y.value)?Y.value:[Y.value];for(let se=0,ce=K.length;se<ce;se++){const ne=K[se],Z=M(ne),V=T%O,ue=V%Z.boundary,U=V+ue;T+=ue,U!==0&&O-U<Z.storage&&(T+=O-U),Y.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=T,T+=Z.storage}}}const I=T%O;return I>0&&(T+=O-I),b.__size=T,b.__cache={},this}function M(b){const P={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(P.boundary=4,P.storage=4):b.isVector2?(P.boundary=8,P.storage=8):b.isVector3||b.isColor?(P.boundary=16,P.storage=12):b.isVector4?(P.boundary=16,P.storage=16):b.isMatrix3?(P.boundary=48,P.storage=48):b.isMatrix4?(P.boundary=64,P.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),P}function x(b){const P=b.target;P.removeEventListener("dispose",x);const T=l.indexOf(P.__bindingPointIndex);l.splice(T,1),o.deleteBuffer(r[P.id]),delete r[P.id],delete a[P.id]}function y(){for(const b in r)o.deleteBuffer(r[b]);l=[],r={},a={}}return{bind:f,update:h,dispose:y}}class xP{constructor(e={}){const{canvas:t=aA(),context:n=null,depth:r=!0,stencil:a=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:g=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=l;const E=new Uint32Array(4),M=new Int32Array(4);let x=null,y=null;const b=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mr,this.toneMapping=ho,this.toneMappingExposure=1;const T=this;let O=!1,I=0,L=0,k=null,C=-1,A=null;const H=new En,Y=new En;let K=null;const se=new Zt(0);let ce=0,ne=t.width,Z=t.height,V=1,ue=null,U=null;const z=new En(0,0,ne,Z),ae=new En(0,0,ne,Z);let ke=!1;const Q=new CM;let he=!1,ye=!1;const ge=new xn,Te=new xn,Pe=new le,et=new En,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function tt(){return k===null?V:1}let j=n;function Wt(D,X){return t.getContext(D,X)}try{const D={alpha:!0,depth:r,stencil:a,antialias:c,premultipliedAlpha:f,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Jg}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),j===null){const X="webgl2";if(j=Wt(X,D),j===null)throw Wt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let dt,J,je,Rt,qe,F,N,ie,ve,_e,me,De,Re,Ue,mt,Ee,be,st,it,Ve,St,ot,Lt,G;function Ne(){dt=new w2(j),dt.init(),ot=new uP(j,dt),J=new v2(j,dt,e,ot),je=new oP(j,dt),J.reverseDepthBuffer&&g&&je.buffers.depth.setReversed(!0),Rt=new C2(j),qe=new jb,F=new lP(j,dt,je,qe,J,ot,Rt),N=new y2(T),ie=new E2(T),ve=new IA(j),Lt=new g2(j,ve),_e=new T2(j,ve,Rt,Lt),me=new b2(j,_e,ve,Rt),it=new R2(j,J,F),Ee=new x2(qe),De=new Wb(T,N,ie,dt,J,Lt,Ee),Re=new _P(T,qe),Ue=new Yb,mt=new Jb(dt),st=new m2(T,N,ie,je,me,m,f),be=new rP(T,me,J),G=new vP(j,Rt,J,je),Ve=new _2(j,dt,Rt),St=new A2(j,dt,Rt),Rt.programs=De.programs,T.capabilities=J,T.extensions=dt,T.properties=qe,T.renderLists=Ue,T.shadowMap=be,T.state=je,T.info=Rt}Ne();const de=new mP(T,j);this.xr=de,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const D=dt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=dt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(D){D!==void 0&&(V=D,this.setSize(ne,Z,!1))},this.getSize=function(D){return D.set(ne,Z)},this.setSize=function(D,X,te=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=D,Z=X,t.width=Math.floor(D*V),t.height=Math.floor(X*V),te===!0&&(t.style.width=D+"px",t.style.height=X+"px"),this.setViewport(0,0,D,X)},this.getDrawingBufferSize=function(D){return D.set(ne*V,Z*V).floor()},this.setDrawingBufferSize=function(D,X,te){ne=D,Z=X,V=te,t.width=Math.floor(D*te),t.height=Math.floor(X*te),this.setViewport(0,0,D,X)},this.getCurrentViewport=function(D){return D.copy(H)},this.getViewport=function(D){return D.copy(z)},this.setViewport=function(D,X,te,re){D.isVector4?z.set(D.x,D.y,D.z,D.w):z.set(D,X,te,re),je.viewport(H.copy(z).multiplyScalar(V).round())},this.getScissor=function(D){return D.copy(ae)},this.setScissor=function(D,X,te,re){D.isVector4?ae.set(D.x,D.y,D.z,D.w):ae.set(D,X,te,re),je.scissor(Y.copy(ae).multiplyScalar(V).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(D){je.setScissorTest(ke=D)},this.setOpaqueSort=function(D){ue=D},this.setTransparentSort=function(D){U=D},this.getClearColor=function(D){return D.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor.apply(st,arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha.apply(st,arguments)},this.clear=function(D=!0,X=!0,te=!0){let re=0;if(D){let $=!1;if(k!==null){const Ae=k.texture.format;$=Ae===s_||Ae===r_||Ae===i_}if($){const Ae=k.texture.type,xe=Ae===ws||Ae===la||Ae===qu||Ae===El||Ae===t_||Ae===n_,Oe=st.getClearColor(),He=st.getClearAlpha(),pt=Oe.r,gt=Oe.g,Xe=Oe.b;xe?(E[0]=pt,E[1]=gt,E[2]=Xe,E[3]=He,j.clearBufferuiv(j.COLOR,0,E)):(M[0]=pt,M[1]=gt,M[2]=Xe,M[3]=He,j.clearBufferiv(j.COLOR,0,M))}else re|=j.COLOR_BUFFER_BIT}X&&(re|=j.DEPTH_BUFFER_BIT),te&&(re|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Ue.dispose(),mt.dispose(),qe.dispose(),N.dispose(),ie.dispose(),me.dispose(),Lt.dispose(),G.dispose(),De.dispose(),de.dispose(),de.removeEventListener("sessionstart",Fe),de.removeEventListener("sessionend",ut),Qe.stop()};function pe(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const D=Rt.autoReset,X=be.enabled,te=be.autoUpdate,re=be.needsUpdate,$=be.type;Ne(),Rt.autoReset=D,be.enabled=X,be.autoUpdate=te,be.needsUpdate=re,be.type=$}function Ie(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ht(D){const X=D.target;X.removeEventListener("dispose",ht),Ft(X)}function Ft(D){on(D),qe.remove(D)}function on(D){const X=qe.get(D).programs;X!==void 0&&(X.forEach(function(te){De.releaseProgram(te)}),D.isShaderMaterial&&De.releaseShaderCache(D))}this.renderBufferDirect=function(D,X,te,re,$,Ae){X===null&&(X=yt);const xe=$.isMesh&&$.matrixWorld.determinant()<0,Oe=Zn(D,X,te,re,$);je.setMaterial(re,xe);let He=te.index,pt=1;if(re.wireframe===!0){if(He=_e.getWireframeAttribute(te),He===void 0)return;pt=2}const gt=te.drawRange,Xe=te.attributes.position;let xt=gt.start*pt,Ut=(gt.start+gt.count)*pt;Ae!==null&&(xt=Math.max(xt,Ae.start*pt),Ut=Math.min(Ut,(Ae.start+Ae.count)*pt)),He!==null?(xt=Math.max(xt,0),Ut=Math.min(Ut,He.count)):Xe!=null&&(xt=Math.max(xt,0),Ut=Math.min(Ut,Xe.count));const Tt=Ut-xt;if(Tt<0||Tt===1/0)return;Lt.setup($,re,Oe,te,He);let an,wt=Ve;if(He!==null&&(an=ve.get(He),wt=St,wt.setIndex(an)),$.isMesh)re.wireframe===!0?(je.setLineWidth(re.wireframeLinewidth*tt()),wt.setMode(j.LINES)):wt.setMode(j.TRIANGLES);else if($.isLine){let rt=re.linewidth;rt===void 0&&(rt=1),je.setLineWidth(rt*tt()),$.isLineSegments?wt.setMode(j.LINES):$.isLineLoop?wt.setMode(j.LINE_LOOP):wt.setMode(j.LINE_STRIP)}else $.isPoints?wt.setMode(j.POINTS):$.isSprite&&wt.setMode(j.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)wt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))wt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const rt=$._multiDrawStarts,Mr=$._multiDrawCounts,Bt=$._multiDrawCount,Qn=He?ve.get(He).bytesPerElement:1,Er=qe.get(re).currentProgram.getUniforms();for(let Pn=0;Pn<Bt;Pn++)Er.setValue(j,"_gl_DrawID",Pn),wt.render(rt[Pn]/Qn,Mr[Pn])}else if($.isInstancedMesh)wt.renderInstances(xt,Tt,$.count);else if(te.isInstancedBufferGeometry){const rt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Mr=Math.min(te.instanceCount,rt);wt.renderInstances(xt,Tt,Mr)}else wt.render(xt,Tt)};function ze(D,X,te){D.transparent===!0&&D.side===_s&&D.forceSinglePass===!1?(D.side=ki,D.needsUpdate=!0,Yt(D,X,te),D.side=xo,D.needsUpdate=!0,Yt(D,X,te),D.side=_s):Yt(D,X,te)}this.compile=function(D,X,te=null){te===null&&(te=D),y=mt.get(te),y.init(X),P.push(y),te.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),D!==te&&D.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights();const re=new Set;return D.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Ae=$.material;if(Ae)if(Array.isArray(Ae))for(let xe=0;xe<Ae.length;xe++){const Oe=Ae[xe];ze(Oe,te,$),re.add(Oe)}else ze(Ae,te,$),re.add(Ae)}),P.pop(),y=null,re},this.compileAsync=function(D,X,te=null){const re=this.compile(D,X,te);return new Promise($=>{function Ae(){if(re.forEach(function(xe){qe.get(xe).currentProgram.isReady()&&re.delete(xe)}),re.size===0){$(D);return}setTimeout(Ae,10)}dt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Ke=null;function _t(D){Ke&&Ke(D)}function Fe(){Qe.stop()}function ut(){Qe.start()}const Qe=new RM;Qe.setAnimationLoop(_t),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(D){Ke=D,de.setAnimationLoop(D),D===null?Qe.stop():Qe.start()},de.addEventListener("sessionstart",Fe),de.addEventListener("sessionend",ut),this.render=function(D,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(X),X=de.getCamera()),D.isScene===!0&&D.onBeforeRender(T,D,X,k),y=mt.get(D,P.length),y.init(X),P.push(y),Te.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Q.setFromProjectionMatrix(Te),ye=this.localClippingEnabled,he=Ee.init(this.clippingPlanes,ye),x=Ue.get(D,b.length),x.init(),b.push(x),de.enabled===!0&&de.isPresenting===!0){const Ae=T.xr.getDepthSensingMesh();Ae!==null&&at(Ae,X,-1/0,T.sortObjects)}at(D,X,0,T.sortObjects),x.finish(),T.sortObjects===!0&&x.sort(ue,U),lt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,lt&&st.addToRenderList(x,D),this.info.render.frame++,he===!0&&Ee.beginShadows();const te=y.state.shadowsArray;be.render(te,D,X),he===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const re=x.opaque,$=x.transmissive;if(y.setupLights(),X.isArrayCamera){const Ae=X.cameras;if($.length>0)for(let xe=0,Oe=Ae.length;xe<Oe;xe++){const He=Ae[xe];Mt(re,$,D,He)}lt&&st.render(D);for(let xe=0,Oe=Ae.length;xe<Oe;xe++){const He=Ae[xe];rn(x,D,He,He.viewport)}}else $.length>0&&Mt(re,$,D,X),lt&&st.render(D),rn(x,D,X);k!==null&&(F.updateMultisampleRenderTarget(k),F.updateRenderTargetMipmap(k)),D.isScene===!0&&D.onAfterRender(T,D,X),Lt.resetDefaultState(),C=-1,A=null,P.pop(),P.length>0?(y=P[P.length-1],he===!0&&Ee.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,b.pop(),b.length>0?x=b[b.length-1]:x=null};function at(D,X,te,re){if(D.visible===!1)return;if(D.layers.test(X.layers)){if(D.isGroup)te=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(X);else if(D.isLight)y.pushLight(D),D.castShadow&&y.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Q.intersectsSprite(D)){re&&et.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Te);const xe=me.update(D),Oe=D.material;Oe.visible&&x.push(D,xe,Oe,te,et.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Q.intersectsObject(D))){const xe=me.update(D),Oe=D.material;if(re&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),et.copy(D.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),et.copy(xe.boundingSphere.center)),et.applyMatrix4(D.matrixWorld).applyMatrix4(Te)),Array.isArray(Oe)){const He=xe.groups;for(let pt=0,gt=He.length;pt<gt;pt++){const Xe=He[pt],xt=Oe[Xe.materialIndex];xt&&xt.visible&&x.push(D,xe,xt,te,et.z,Xe)}}else Oe.visible&&x.push(D,xe,Oe,te,et.z,null)}}const Ae=D.children;for(let xe=0,Oe=Ae.length;xe<Oe;xe++)at(Ae[xe],X,te,re)}function rn(D,X,te,re){const $=D.opaque,Ae=D.transmissive,xe=D.transparent;y.setupLightsView(te),he===!0&&Ee.setGlobalState(T.clippingPlanes,te),re&&je.viewport(H.copy(re)),$.length>0&&jt($,X,te),Ae.length>0&&jt(Ae,X,te),xe.length>0&&jt(xe,X,te),je.buffers.depth.setTest(!0),je.buffers.depth.setMask(!0),je.buffers.color.setMask(!0),je.setPolygonOffset(!1)}function Mt(D,X,te,re){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[re.id]===void 0&&(y.state.transmissionRenderTarget[re.id]=new ua(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?Ku:ws,minFilter:Ko,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:zt.workingColorSpace}));const Ae=y.state.transmissionRenderTarget[re.id],xe=re.viewport||H;Ae.setSize(xe.z,xe.w);const Oe=T.getRenderTarget();T.setRenderTarget(Ae),T.getClearColor(se),ce=T.getClearAlpha(),ce<1&&T.setClearColor(16777215,.5),T.clear(),lt&&st.render(te);const He=T.toneMapping;T.toneMapping=ho;const pt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),y.setupLightsView(re),he===!0&&Ee.setGlobalState(T.clippingPlanes,re),jt(D,te,re),F.updateMultisampleRenderTarget(Ae),F.updateRenderTargetMipmap(Ae),dt.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let Xe=0,xt=X.length;Xe<xt;Xe++){const Ut=X[Xe],Tt=Ut.object,an=Ut.geometry,wt=Ut.material,rt=Ut.group;if(wt.side===_s&&Tt.layers.test(re.layers)){const Mr=wt.side;wt.side=ki,wt.needsUpdate=!0,yn(Tt,te,re,an,wt,rt),wt.side=Mr,wt.needsUpdate=!0,gt=!0}}gt===!0&&(F.updateMultisampleRenderTarget(Ae),F.updateRenderTargetMipmap(Ae))}T.setRenderTarget(Oe),T.setClearColor(se,ce),pt!==void 0&&(re.viewport=pt),T.toneMapping=He}function jt(D,X,te){const re=X.isScene===!0?X.overrideMaterial:null;for(let $=0,Ae=D.length;$<Ae;$++){const xe=D[$],Oe=xe.object,He=xe.geometry,pt=re===null?xe.material:re,gt=xe.group;Oe.layers.test(te.layers)&&yn(Oe,X,te,He,pt,gt)}}function yn(D,X,te,re,$,Ae){D.onBeforeRender(T,X,te,re,$,Ae),D.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),$.onBeforeRender(T,X,te,re,D,Ae),$.transparent===!0&&$.side===_s&&$.forceSinglePass===!1?($.side=ki,$.needsUpdate=!0,T.renderBufferDirect(te,X,re,$,D,Ae),$.side=xo,$.needsUpdate=!0,T.renderBufferDirect(te,X,re,$,D,Ae),$.side=_s):T.renderBufferDirect(te,X,re,$,D,Ae),D.onAfterRender(T,X,te,re,$,Ae)}function Yt(D,X,te){X.isScene!==!0&&(X=yt);const re=qe.get(D),$=y.state.lights,Ae=y.state.shadowsArray,xe=$.state.version,Oe=De.getParameters(D,$.state,Ae,X,te),He=De.getProgramCacheKey(Oe);let pt=re.programs;re.environment=D.isMeshStandardMaterial?X.environment:null,re.fog=X.fog,re.envMap=(D.isMeshStandardMaterial?ie:N).get(D.envMap||re.environment),re.envMapRotation=re.environment!==null&&D.envMap===null?X.environmentRotation:D.envMapRotation,pt===void 0&&(D.addEventListener("dispose",ht),pt=new Map,re.programs=pt);let gt=pt.get(He);if(gt!==void 0){if(re.currentProgram===gt&&re.lightsStateVersion===xe)return Dt(D,Oe),gt}else Oe.uniforms=De.getUniforms(D),D.onBeforeCompile(Oe,T),gt=De.acquireProgram(Oe,He),pt.set(He,gt),re.uniforms=Oe.uniforms;const Xe=re.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Xe.clippingPlanes=Ee.uniform),Dt(D,Oe),re.needsLights=Xn(D),re.lightsStateVersion=xe,re.needsLights&&(Xe.ambientLightColor.value=$.state.ambient,Xe.lightProbe.value=$.state.probe,Xe.directionalLights.value=$.state.directional,Xe.directionalLightShadows.value=$.state.directionalShadow,Xe.spotLights.value=$.state.spot,Xe.spotLightShadows.value=$.state.spotShadow,Xe.rectAreaLights.value=$.state.rectArea,Xe.ltc_1.value=$.state.rectAreaLTC1,Xe.ltc_2.value=$.state.rectAreaLTC2,Xe.pointLights.value=$.state.point,Xe.pointLightShadows.value=$.state.pointShadow,Xe.hemisphereLights.value=$.state.hemi,Xe.directionalShadowMap.value=$.state.directionalShadowMap,Xe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Xe.spotShadowMap.value=$.state.spotShadowMap,Xe.spotLightMatrix.value=$.state.spotLightMatrix,Xe.spotLightMap.value=$.state.spotLightMap,Xe.pointShadowMap.value=$.state.pointShadowMap,Xe.pointShadowMatrix.value=$.state.pointShadowMatrix),re.currentProgram=gt,re.uniformsList=null,gt}function qt(D){if(D.uniformsList===null){const X=D.currentProgram.getUniforms();D.uniformsList=od.seqWithValue(X.seq,D.uniforms)}return D.uniformsList}function Dt(D,X){const te=qe.get(D);te.outputColorSpace=X.outputColorSpace,te.batching=X.batching,te.batchingColor=X.batchingColor,te.instancing=X.instancing,te.instancingColor=X.instancingColor,te.instancingMorph=X.instancingMorph,te.skinning=X.skinning,te.morphTargets=X.morphTargets,te.morphNormals=X.morphNormals,te.morphColors=X.morphColors,te.morphTargetsCount=X.morphTargetsCount,te.numClippingPlanes=X.numClippingPlanes,te.numIntersection=X.numClipIntersection,te.vertexAlphas=X.vertexAlphas,te.vertexTangents=X.vertexTangents,te.toneMapping=X.toneMapping}function Zn(D,X,te,re,$){X.isScene!==!0&&(X=yt),F.resetTextureUnits();const Ae=X.fog,xe=re.isMeshStandardMaterial?X.environment:null,Oe=k===null?T.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Al,He=(re.isMeshStandardMaterial?ie:N).get(re.envMap||xe),pt=re.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,gt=!!te.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Xe=!!te.morphAttributes.position,xt=!!te.morphAttributes.normal,Ut=!!te.morphAttributes.color;let Tt=ho;re.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Tt=T.toneMapping);const an=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,wt=an!==void 0?an.length:0,rt=qe.get(re),Mr=y.state.lights;if(he===!0&&(ye===!0||D!==A)){const fi=D===A&&re.id===C;Ee.setState(re,D,fi)}let Bt=!1;re.version===rt.__version?(rt.needsLights&&rt.lightsStateVersion!==Mr.state.version||rt.outputColorSpace!==Oe||$.isBatchedMesh&&rt.batching===!1||!$.isBatchedMesh&&rt.batching===!0||$.isBatchedMesh&&rt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&rt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&rt.instancing===!1||!$.isInstancedMesh&&rt.instancing===!0||$.isSkinnedMesh&&rt.skinning===!1||!$.isSkinnedMesh&&rt.skinning===!0||$.isInstancedMesh&&rt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&rt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&rt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&rt.instancingMorph===!1&&$.morphTexture!==null||rt.envMap!==He||re.fog===!0&&rt.fog!==Ae||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==Ee.numPlanes||rt.numIntersection!==Ee.numIntersection)||rt.vertexAlphas!==pt||rt.vertexTangents!==gt||rt.morphTargets!==Xe||rt.morphNormals!==xt||rt.morphColors!==Ut||rt.toneMapping!==Tt||rt.morphTargetsCount!==wt)&&(Bt=!0):(Bt=!0,rt.__version=re.version);let Qn=rt.currentProgram;Bt===!0&&(Qn=Yt(re,X,$));let Er=!1,Pn=!1,kr=!1;const tn=Qn.getUniforms(),rr=rt.uniforms;if(je.useProgram(Qn.program)&&(Er=!0,Pn=!0,kr=!0),re.id!==C&&(C=re.id,Pn=!0),Er||A!==D){je.buffers.depth.getReversed()?(ge.copy(D.projectionMatrix),uA(ge),cA(ge),tn.setValue(j,"projectionMatrix",ge)):tn.setValue(j,"projectionMatrix",D.projectionMatrix),tn.setValue(j,"viewMatrix",D.matrixWorldInverse);const sr=tn.map.cameraPosition;sr!==void 0&&sr.setValue(j,Pe.setFromMatrixPosition(D.matrixWorld)),J.logarithmicDepthBuffer&&tn.setValue(j,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&tn.setValue(j,"isOrthographic",D.isOrthographicCamera===!0),A!==D&&(A=D,Pn=!0,kr=!0)}if($.isSkinnedMesh){tn.setOptional(j,$,"bindMatrix"),tn.setOptional(j,$,"bindMatrixInverse");const fi=$.skeleton;fi&&(fi.boneTexture===null&&fi.computeBoneTexture(),tn.setValue(j,"boneTexture",fi.boneTexture,F))}$.isBatchedMesh&&(tn.setOptional(j,$,"batchingTexture"),tn.setValue(j,"batchingTexture",$._matricesTexture,F),tn.setOptional(j,$,"batchingIdTexture"),tn.setValue(j,"batchingIdTexture",$._indirectTexture,F),tn.setOptional(j,$,"batchingColorTexture"),$._colorsTexture!==null&&tn.setValue(j,"batchingColorTexture",$._colorsTexture,F));const Jr=te.morphAttributes;if((Jr.position!==void 0||Jr.normal!==void 0||Jr.color!==void 0)&&it.update($,te,Qn),(Pn||rt.receiveShadow!==$.receiveShadow)&&(rt.receiveShadow=$.receiveShadow,tn.setValue(j,"receiveShadow",$.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(rr.envMap.value=He,rr.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&X.environment!==null&&(rr.envMapIntensity.value=X.environmentIntensity),Pn&&(tn.setValue(j,"toneMappingExposure",T.toneMappingExposure),rt.needsLights&&Qt(rr,kr),Ae&&re.fog===!0&&Re.refreshFogUniforms(rr,Ae),Re.refreshMaterialUniforms(rr,re,V,Z,y.state.transmissionRenderTarget[D.id]),od.upload(j,qt(rt),rr,F)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(od.upload(j,qt(rt),rr,F),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&tn.setValue(j,"center",$.center),tn.setValue(j,"modelViewMatrix",$.modelViewMatrix),tn.setValue(j,"normalMatrix",$.normalMatrix),tn.setValue(j,"modelMatrix",$.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){const fi=re.uniformsGroups;for(let sr=0,Ei=fi.length;sr<Ei;sr++){const rc=fi[sr];G.update(rc,Qn),G.bind(rc,Qn)}}return Qn}function Qt(D,X){D.ambientLightColor.needsUpdate=X,D.lightProbe.needsUpdate=X,D.directionalLights.needsUpdate=X,D.directionalLightShadows.needsUpdate=X,D.pointLights.needsUpdate=X,D.pointLightShadows.needsUpdate=X,D.spotLights.needsUpdate=X,D.spotLightShadows.needsUpdate=X,D.rectAreaLights.needsUpdate=X,D.hemisphereLights.needsUpdate=X}function Xn(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(D,X,te){qe.get(D.texture).__webglTexture=X,qe.get(D.depthTexture).__webglTexture=te;const re=qe.get(D);re.__hasExternalTextures=!0,re.__autoAllocateDepthBuffer=te===void 0,re.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),re.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,X){const te=qe.get(D);te.__webglFramebuffer=X,te.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(D,X=0,te=0){k=D,I=X,L=te;let re=!0,$=null,Ae=!1,xe=!1;if(D){const He=qe.get(D);if(He.__useDefaultFramebuffer!==void 0)je.bindFramebuffer(j.FRAMEBUFFER,null),re=!1;else if(He.__webglFramebuffer===void 0)F.setupRenderTarget(D);else if(He.__hasExternalTextures)F.rebindTextures(D,qe.get(D.texture).__webglTexture,qe.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Xe=D.depthTexture;if(He.__boundDepthTexture!==Xe){if(Xe!==null&&qe.has(Xe)&&(D.width!==Xe.image.width||D.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(D)}}const pt=D.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(xe=!0);const gt=qe.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(gt[X])?$=gt[X][te]:$=gt[X],Ae=!0):D.samples>0&&F.useMultisampledRTT(D)===!1?$=qe.get(D).__webglMultisampledFramebuffer:Array.isArray(gt)?$=gt[te]:$=gt,H.copy(D.viewport),Y.copy(D.scissor),K=D.scissorTest}else H.copy(z).multiplyScalar(V).floor(),Y.copy(ae).multiplyScalar(V).floor(),K=ke;if(je.bindFramebuffer(j.FRAMEBUFFER,$)&&re&&je.drawBuffers(D,$),je.viewport(H),je.scissor(Y),je.setScissorTest(K),Ae){const He=qe.get(D.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+X,He.__webglTexture,te)}else if(xe){const He=qe.get(D.texture),pt=X||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,He.__webglTexture,te||0,pt)}C=-1},this.readRenderTargetPixels=function(D,X,te,re,$,Ae,xe){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=qe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&xe!==void 0&&(Oe=Oe[xe]),Oe){je.bindFramebuffer(j.FRAMEBUFFER,Oe);try{const He=D.texture,pt=He.format,gt=He.type;if(!J.textureFormatReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=D.width-re&&te>=0&&te<=D.height-$&&j.readPixels(X,te,re,$,ot.convert(pt),ot.convert(gt),Ae)}finally{const He=k!==null?qe.get(k).__webglFramebuffer:null;je.bindFramebuffer(j.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(D,X,te,re,$,Ae,xe){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=qe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&xe!==void 0&&(Oe=Oe[xe]),Oe){const He=D.texture,pt=He.format,gt=He.type;if(!J.textureFormatReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=D.width-re&&te>=0&&te<=D.height-$){je.bindFramebuffer(j.FRAMEBUFFER,Oe);const Xe=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Xe),j.bufferData(j.PIXEL_PACK_BUFFER,Ae.byteLength,j.STREAM_READ),j.readPixels(X,te,re,$,ot.convert(pt),ot.convert(gt),0);const xt=k!==null?qe.get(k).__webglFramebuffer:null;je.bindFramebuffer(j.FRAMEBUFFER,xt);const Ut=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await lA(j,Ut,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Xe),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Ae),j.deleteBuffer(Xe),j.deleteSync(Ut),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,X=null,te=0){D.isTexture!==!0&&(wu("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,D=arguments[1]);const re=Math.pow(2,-te),$=Math.floor(D.image.width*re),Ae=Math.floor(D.image.height*re),xe=X!==null?X.x:0,Oe=X!==null?X.y:0;F.setTexture2D(D,0),j.copyTexSubImage2D(j.TEXTURE_2D,te,0,0,xe,Oe,$,Ae),je.unbindTexture()},this.copyTextureToTexture=function(D,X,te=null,re=null,$=0){D.isTexture!==!0&&(wu("WebGLRenderer: copyTextureToTexture function signature has changed."),re=arguments[0]||null,D=arguments[1],X=arguments[2],$=arguments[3]||0,te=null);let Ae,xe,Oe,He,pt,gt,Xe,xt,Ut;const Tt=D.isCompressedTexture?D.mipmaps[$]:D.image;te!==null?(Ae=te.max.x-te.min.x,xe=te.max.y-te.min.y,Oe=te.isBox3?te.max.z-te.min.z:1,He=te.min.x,pt=te.min.y,gt=te.isBox3?te.min.z:0):(Ae=Tt.width,xe=Tt.height,Oe=Tt.depth||1,He=0,pt=0,gt=0),re!==null?(Xe=re.x,xt=re.y,Ut=re.z):(Xe=0,xt=0,Ut=0);const an=ot.convert(X.format),wt=ot.convert(X.type);let rt;X.isData3DTexture?(F.setTexture3D(X,0),rt=j.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(F.setTexture2DArray(X,0),rt=j.TEXTURE_2D_ARRAY):(F.setTexture2D(X,0),rt=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,X.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,X.unpackAlignment);const Mr=j.getParameter(j.UNPACK_ROW_LENGTH),Bt=j.getParameter(j.UNPACK_IMAGE_HEIGHT),Qn=j.getParameter(j.UNPACK_SKIP_PIXELS),Er=j.getParameter(j.UNPACK_SKIP_ROWS),Pn=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,Tt.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Tt.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,He),j.pixelStorei(j.UNPACK_SKIP_ROWS,pt),j.pixelStorei(j.UNPACK_SKIP_IMAGES,gt);const kr=D.isDataArrayTexture||D.isData3DTexture,tn=X.isDataArrayTexture||X.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){const rr=qe.get(D),Jr=qe.get(X),fi=qe.get(rr.__renderTarget),sr=qe.get(Jr.__renderTarget);je.bindFramebuffer(j.READ_FRAMEBUFFER,fi.__webglFramebuffer),je.bindFramebuffer(j.DRAW_FRAMEBUFFER,sr.__webglFramebuffer);for(let Ei=0;Ei<Oe;Ei++)kr&&j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,qe.get(D).__webglTexture,$,gt+Ei),D.isDepthTexture?(tn&&j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,qe.get(X).__webglTexture,$,Ut+Ei),j.blitFramebuffer(He,pt,Ae,xe,Xe,xt,Ae,xe,j.DEPTH_BUFFER_BIT,j.NEAREST)):tn?j.copyTexSubImage3D(rt,$,Xe,xt,Ut+Ei,He,pt,Ae,xe):j.copyTexSubImage2D(rt,$,Xe,xt,Ut+Ei,He,pt,Ae,xe);je.bindFramebuffer(j.READ_FRAMEBUFFER,null),je.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else tn?D.isDataTexture||D.isData3DTexture?j.texSubImage3D(rt,$,Xe,xt,Ut,Ae,xe,Oe,an,wt,Tt.data):X.isCompressedArrayTexture?j.compressedTexSubImage3D(rt,$,Xe,xt,Ut,Ae,xe,Oe,an,Tt.data):j.texSubImage3D(rt,$,Xe,xt,Ut,Ae,xe,Oe,an,wt,Tt):D.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,$,Xe,xt,Ae,xe,an,wt,Tt.data):D.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,$,Xe,xt,Tt.width,Tt.height,an,Tt.data):j.texSubImage2D(j.TEXTURE_2D,$,Xe,xt,Ae,xe,an,wt,Tt);j.pixelStorei(j.UNPACK_ROW_LENGTH,Mr),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Bt),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Qn),j.pixelStorei(j.UNPACK_SKIP_ROWS,Er),j.pixelStorei(j.UNPACK_SKIP_IMAGES,Pn),$===0&&X.generateMipmaps&&j.generateMipmap(rt),je.unbindTexture()},this.copyTextureToTexture3D=function(D,X,te=null,re=null,$=0){return D.isTexture!==!0&&(wu("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,re=arguments[1]||null,D=arguments[2],X=arguments[3],$=arguments[4]||0),wu('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,X,te,re,$)},this.initRenderTarget=function(D){qe.get(D).__webglFramebuffer===void 0&&F.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?F.setTextureCube(D,0):D.isData3DTexture?F.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?F.setTexture2DArray(D,0):F.setTexture2D(D,0),je.unbindTexture()},this.resetState=function(){I=0,L=0,k=null,je.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}}class yP extends zi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ts,this.environmentIntensity=1,this.environmentRotation=new Ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class SP extends Mi{constructor(e=null,t=1,n=1,r,a,l,c,f,h=Si,p=Si,_,g){super(null,l,c,f,h,p,r,a,_,g),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class MP extends ec{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const My=new xn,wg=new vM,Vf=new Rl,Gf=new le;class EP extends zi{constructor(e=new Or,t=new MP){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,l=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vf.copy(n.boundingSphere),Vf.applyMatrix4(r),Vf.radius+=a,e.ray.intersectsSphere(Vf)===!1)return;My.copy(r).invert(),wg.copy(e.ray).applyMatrix4(My);const c=a/((this.scale.x+this.scale.y+this.scale.z)/3),f=c*c,h=n.index,_=n.attributes.position;if(h!==null){const g=Math.max(0,l.start),m=Math.min(h.count,l.start+l.count);for(let E=g,M=m;E<M;E++){const x=h.getX(E);Gf.fromBufferAttribute(_,x),Ey(Gf,x,f,r,e,t,this)}}else{const g=Math.max(0,l.start),m=Math.min(_.count,l.start+l.count);for(let E=g,M=m;E<M;E++)Gf.fromBufferAttribute(_,E),Ey(Gf,E,f,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=r.length;a<l;a++){const c=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function Ey(o,e,t,n,r,a,l){const c=wg.distanceSqToPoint(o);if(c<t){const f=new le;wg.closestPointToPoint(o,f),f.applyMatrix4(n);const h=r.ray.origin.distanceTo(f);if(h<r.near||h>r.far)return;a.push({distance:h,distanceToRay:Math.sqrt(c),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:l})}}class wP{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),a=0;t.push(0);for(let l=1;l<=e;l++)n=this.getPoint(l/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let r=0;const a=n.length;let l;t?l=t:l=e*n[a-1];let c=0,f=a-1,h;for(;c<=f;)if(r=Math.floor(c+(f-c)/2),h=n[r]-l,h<0)c=r+1;else if(h>0)f=r-1;else{f=r;break}if(r=f,n[r]===l)return r/(a-1);const p=n[r],g=n[r+1]-p,m=(l-p)/g;return(r+m)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);const l=this.getPoint(r),c=this.getPoint(a),f=t||(l.isVector2?new Gt:new le);return f.copy(c).sub(l).normalize(),f}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new le,r=[],a=[],l=[],c=new le,f=new xn;for(let m=0;m<=e;m++){const E=m/e;r[m]=this.getTangentAt(E,new le)}a[0]=new le,l[0]=new le;let h=Number.MAX_VALUE;const p=Math.abs(r[0].x),_=Math.abs(r[0].y),g=Math.abs(r[0].z);p<=h&&(h=p,n.set(1,0,0)),_<=h&&(h=_,n.set(0,1,0)),g<=h&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],c),l[0].crossVectors(r[0],a[0]);for(let m=1;m<=e;m++){if(a[m]=a[m-1].clone(),l[m]=l[m-1].clone(),c.crossVectors(r[m-1],r[m]),c.length()>Number.EPSILON){c.normalize();const E=Math.acos(ai(r[m-1].dot(r[m]),-1,1));a[m].applyMatrix4(f.makeRotationAxis(c,E))}l[m].crossVectors(r[m],a[m])}if(t===!0){let m=Math.acos(ai(a[0].dot(a[e]),-1,1));m/=e,r[0].dot(c.crossVectors(a[0],a[e]))>0&&(m=-m);for(let E=1;E<=e;E++)a[E].applyMatrix4(f.makeRotationAxis(r[E],m*E)),l[E].crossVectors(r[E],a[E])}return{tangents:r,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function a_(){let o=0,e=0,t=0,n=0;function r(a,l,c,f){o=a,e=c,t=-3*a+3*l-2*c-f,n=2*a-2*l+c+f}return{initCatmullRom:function(a,l,c,f,h){r(l,c,h*(c-a),h*(f-l))},initNonuniformCatmullRom:function(a,l,c,f,h,p,_){let g=(l-a)/h-(c-a)/(h+p)+(c-l)/p,m=(c-l)/p-(f-l)/(p+_)+(f-c)/_;g*=p,m*=p,r(l,c,g,m)},calc:function(a){const l=a*a,c=l*a;return o+e*a+t*l+n*c}}}const Wf=new le,sm=new a_,om=new a_,am=new a_;class TP extends wP{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new le){const n=t,r=this.points,a=r.length,l=(a-(this.closed?0:1))*e;let c=Math.floor(l),f=l-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:f===0&&c===a-1&&(c=a-2,f=1);let h,p;this.closed||c>0?h=r[(c-1)%a]:(Wf.subVectors(r[0],r[1]).add(r[0]),h=Wf);const _=r[c%a],g=r[(c+1)%a];if(this.closed||c+2<a?p=r[(c+2)%a]:(Wf.subVectors(r[a-1],r[a-2]).add(r[a-1]),p=Wf),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let E=Math.pow(h.distanceToSquared(_),m),M=Math.pow(_.distanceToSquared(g),m),x=Math.pow(g.distanceToSquared(p),m);M<1e-4&&(M=1),E<1e-4&&(E=M),x<1e-4&&(x=M),sm.initNonuniformCatmullRom(h.x,_.x,g.x,p.x,E,M,x),om.initNonuniformCatmullRom(h.y,_.y,g.y,p.y,E,M,x),am.initNonuniformCatmullRom(h.z,_.z,g.z,p.z,E,M,x)}else this.curveType==="catmullrom"&&(sm.initCatmullRom(h.x,_.x,g.x,p.x,this.tension),om.initCatmullRom(h.y,_.y,g.y,p.y,this.tension),am.initCatmullRom(h.z,_.z,g.z,p.z,this.tension));return n.set(sm.calc(f),om.calc(f),am.calc(f)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new le().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jg}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jg);const lm=`
  attribute float aT;
  attribute float aSide;
  attribute vec4 aStrand;   // x: base offset, y: phase, z: twist freq, w: brightness
  attribute vec3 aColor;
  uniform sampler2D uPath;
  uniform float uN;
  uniform float uScroll;
  uniform vec2 uRes;
  uniform float uTime;
  uniform float uWidth;
  uniform float uVel;
  uniform float uGrow;
  uniform float uLen;
  uniform float uSmooth;
  varying float vSide;
  varying float vBright;
  varying vec3 vColor;
  varying float vT;
  varying float vPhase;

  vec4 samp(float t) {
    float f = clamp(t, 0.0, 1.0) * (uN - 1.0);
    float i = floor(f);
    float fr = f - i;
    vec4 a = texture2D(uPath, vec2((i + 0.5) / uN, 0.5));
    vec4 b = texture2D(uPath, vec2((min(i + 1.0, uN - 1.0) + 0.5) / uN, 0.5));
    return mix(a, b, fr);
  }

  vec2 strandPos(float t) {
    vec4 p = samp(t);
    vec4 q = samp(t + 0.0015);
    vec4 r = samp(t - 0.0015);
    vec2 tg = normalize(q.xy - r.xy + vec2(1e-4, 0.0));
    vec2 nrm = vec2(-tg.y, tg.x);
    float ph = aStrand.y;
    float scrollPhase = uScroll * 0.00045;
    // weave: strands cross each other along the rope, drifting with time and scroll
    float off = aStrand.x * 0.55
      + 0.45 * sin(ph + t * aStrand.z + uTime * (0.18 + 0.12 * fract(ph)) + scrollPhase * (1.0 + fract(ph * 3.1)));
    off += 0.05 * sin(t * uLen * 0.004 + ph * 5.0 + uTime * 0.7);
    off = mix(off, aStrand.x + 0.15 * sin(uTime * 0.3 + ph + scrollPhase * 2.0), uSmooth);
    float spread = p.z * (1.0 + (1.0 - uGrow) * 1.6);
    vec2 pp = p.xy + nrm * off * spread;
    // scroll velocity bends / stretches the field
    pp += nrm * uVel * (0.4 + 0.6 * fract(ph)) * sin(t * 9.0 + ph) * 26.0;
    pp.y += uVel * 18.0 * (0.5 + 0.5 * sin(t * 4.0 + ph));
    return pp - vec2(0.0, uScroll);
  }

  void main() {
    float dt = 1.0 / max(uLen / 10.0, 200.0);
    vec2 a = strandPos(aT);
    vec2 b = strandPos(aT + dt);
    vec2 c = strandPos(aT - dt);
    vec2 tg = normalize(b - c + vec2(1e-4, 0.0));
    vec2 nrm = vec2(-tg.y, tg.x);
    vec2 s = a + nrm * aSide * uWidth * 0.5;
    vec2 clip = vec2(s.x / uRes.x * 2.0 - 1.0, 1.0 - s.y / uRes.y * 2.0);
    gl_Position = vec4(clip, 0.0, 1.0);
    vSide = aSide;
    vBright = aStrand.w;
    vColor = aColor;
    vT = aT;
    vPhase = aStrand.y;
  }
`,um=`
  precision highp float;
  uniform float uAlpha;
  uniform float uMode;      // 0 sharp, 1 blurred (only inside the frosted zone)
  uniform vec2 uZone;       // frosted zone, css px from viewport top
  uniform float uDpr;
  uniform vec2 uRes;
  uniform float uTime;
  uniform float uScroll;
  uniform float uLen;
  uniform float uPow;
  uniform float uGrow;
  varying float vSide;
  varying float vBright;
  varying vec3 vColor;
  varying float vT;
  varying float vPhase;
  void main() {
    float y = uRes.y - gl_FragCoord.y / uDpr;
    bool inZone = y > uZone.x && y < uZone.y;
    if (uMode < 0.5 && inZone) discard;
    if (uMode > 0.5 && !inZone) discard;
    float d = abs(vSide);
    float core = uPow < 0.0 ? exp(-d * d * 5.0) * (1.0 - d) : pow(max(1.0 - d, 0.0), uPow);
    // light that travels along the strands, driven by time and by scroll
    float f = fract(vT * uLen / 1100.0 - uTime * 0.22 - uScroll / 900.0 + vPhase * 0.37);
    float pulse = 0.55 + 0.45 * sin(vT * uLen / 260.0 + vPhase * 2.0 - uTime * 0.9 - uScroll / 300.0);
    pulse += smoothstep(0.93, 1.0, f) * 2.2;
    float ends = smoothstep(0.0, 0.03, vT) * smoothstep(1.0, 0.97, vT);
    float a = core * vBright * uAlpha * pulse * ends * uGrow;
    gl_FragColor = vec4(vColor * a, a);
  }
`,AP=`
  attribute float aT;
  attribute vec4 aP; // x offset, y phase, z size, w brightness
  uniform sampler2D uPath;
  uniform float uN;
  uniform float uScroll;
  uniform vec2 uRes;
  uniform float uTime;
  uniform float uDpr;
  uniform float uGrow;
  varying float vB;
  vec4 samp(float t) {
    float f = clamp(t, 0.0, 1.0) * (uN - 1.0);
    float i = floor(f);
    float fr = f - i;
    vec4 a = texture2D(uPath, vec2((i + 0.5) / uN, 0.5));
    vec4 b = texture2D(uPath, vec2((min(i + 1.0, uN - 1.0) + 0.5) / uN, 0.5));
    return mix(a, b, fr);
  }
  void main() {
    float t = fract(aT + uTime * 0.004 * (0.5 + fract(aP.y)) + uScroll * 0.000012);
    vec4 p = samp(t);
    vec4 q = samp(t + 0.002);
    vec2 tg = normalize(q.xy - p.xy + vec2(1e-4, 0.0));
    vec2 nrm = vec2(-tg.y, tg.x);
    vec2 pp = p.xy + nrm * aP.x * (p.z * 1.8 + 30.0);
    pp += vec2(sin(uTime * 0.3 + aP.y * 6.0), cos(uTime * 0.25 + aP.y * 4.0)) * 14.0;
    pp.y -= uScroll;
    gl_Position = vec4(pp.x / uRes.x * 2.0 - 1.0, 1.0 - pp.y / uRes.y * 2.0, 0.0, 1.0);
    gl_PointSize = aP.z * uDpr;
    vB = aP.w * (0.6 + 0.4 * sin(uTime * 1.3 + aP.y * 9.0)) * uGrow * smoothstep(0.0, 0.03, t) * smoothstep(1.0, 0.97, t);
  }
`,CP=`
  precision highp float;
  uniform vec2 uZone;
  uniform float uDpr;
  uniform vec2 uRes;
  varying float vB;
  void main() {
    float y = uRes.y - gl_FragCoord.y / uDpr;
    float dim = (y > uZone.x && y < uZone.y) ? 0.25 : 1.0;
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float a = smoothstep(1.0, 0.0, d);
    a = a * a * vB * dim;
    gl_FragColor = vec4(vec3(0.8, 1.0, 0.55) * a, a);
  }
`,RP=`
  void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`,bP=`
  precision highp float;
  uniform vec2 uCenter;   // page px
  uniform float uScroll;
  uniform vec2 uRes;
  uniform float uDpr;
  uniform vec2 uZone;
  uniform float uGrow;
  uniform float uTime;
  uniform float uScale;
  uniform vec2 uHaze;
  void main() {
    vec2 p = vec2(gl_FragCoord.x / uDpr, uRes.y - gl_FragCoord.y / uDpr);
    if (p.y > uZone.x && p.y < uZone.y) discard;
    vec2 c = uCenter - vec2(0.0, uScroll);
    vec2 d = (p - c) / uScale;
    d.x *= 0.8;
    float r2 = dot(d, d);
    float breathe = 0.9 + 0.1 * sin(uTime * 1.1);
    float wide = 0.3 * exp(-r2 / (2.0 * 190.0 * 190.0));
    float mid = 0.45 * exp(-r2 / (2.0 * 55.0 * 55.0));
    float core = 0.55 * exp(-r2 / (2.0 * 16.0 * 16.0));
    vec3 col = vec3(0.62, 0.86, 0.2) * wide + vec3(0.85, 1.0, 0.45) * mid + vec3(1.0, 1.0, 0.9) * core;
    vec2 h = (p - (uCenter + uHaze - vec2(0.0, uScroll))) / uScale;
    float haze = 0.16 * exp(-dot(h, h) / (2.0 * 260.0 * 260.0));
    col += vec3(0.5, 0.75, 0.15) * haze;
    float a = (wide + mid + core + haze) * breathe * uGrow;
    gl_FragColor = vec4(col * breathe * uGrow, a);
  }
`,wy=[[.75,.96,.27],[.66,.92,.22],[.86,1,.45],[.55,.82,.2],[.95,1,.75]],PP=[.38,.66,1];function UM(o){let e=o>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Ty(o,e,t,n){const r=UM(t),a=(e+1)*2,l=new Float32Array(o*a),c=new Float32Array(o*a),f=new Float32Array(o*a*4),h=new Float32Array(o*a*3),p=new Uint32Array(o*e*6);let _=0,g=0;for(let E=0;E<o;E++){const M=r()*2-1,x=r()*40,y=3+r()*9,b=.25+Math.pow(r(),2.2)*.85,P=r()<n?PP:wy[Math.floor(r()*wy.length)],T=_;for(let O=0;O<=e;O++){for(let I=-1;I<=1;I+=2)l[_]=O/e,c[_]=I,f.set([M,x,y,b],_*4),h.set(P,_*3),_++;if(O<e){const I=T+O*2;p.set([I,I+1,I+2,I+1,I+3,I+2],g),g+=6}}}const m=new Or;return m.setAttribute("position",new bn(new Float32Array(o*a*3),3)),m.setAttribute("aT",new bn(l,1)),m.setAttribute("aSide",new bn(c,1)),m.setAttribute("aStrand",new bn(f,4)),m.setAttribute("aColor",new bn(h,3)),m.setIndex(new bn(p,1)),m.boundingSphere=new Rl(new le,1e9),m}function NP(o,e){const t=UM(e),n=new Float32Array(o),r=new Float32Array(o*4);for(let l=0;l<o;l++){n[l]=t();const c=t()<.12;r.set([(t()*2-1)*(c?1.6:1),t()*30,c?8+t()*18:1.5+t()*3,c?.05+t()*.12:.25+t()*.6],l*4)}const a=new Or;return a.setAttribute("position",new bn(new Float32Array(o*3),3)),a.setAttribute("aT",new bn(n,1)),a.setAttribute("aP",new bn(r,4)),a.boundingSphere=new Rl(new le,1e9),a}function LP(o,e){const t=new TP(o.map(l=>new le(l[0],l[1],l[2]*.25)),!1,"centripetal"),n=t.getSpacedPoints(e-1),r=new Float32Array(e*4);n.forEach((l,c)=>r.set([l.x,l.y,l.z*4,0],c*4));const a=new SP(r,e,1,yr,Kr);return a.minFilter=Si,a.magFilter=Si,a.needsUpdate=!0,{tex:a,len:t.getLength()}}function cm(o){const e=document.querySelector(o);if(!e)return null;const t=e.getBoundingClientRect();return{top:t.top+window.scrollY,bottom:t.bottom+window.scrollY,height:t.height}}function DP(){const o=window.innerWidth,e=window.innerHeight,t=o<760,n=cm("#top")||{top:0},r=cm("#frost"),a=cm("#pricing"),l=Math.max(e,600),c=g=>g*o,f=[],p=(t?[[1.35,-.3,.3],[1.05,0,.26],[.7,.22,.16],[.35,.42,.08],[.12,.56,.03],[.2,.66,.08],[.55,.78,.16],[.82,.95,.18],[.9,1.2,.16],[.8,1.5,.15]]:[[1.3,-.5,.24],[1.02,-.12,.2],[.74,.2,.13],[.48,.46,.06],[.352,.665,.007],[.405,.775,.035],[.53,.9,.1],[.67,1.04,.09],[.72,1.25,.07],[.7,1.5,.065]]).map(([g,m,E])=>[c(g),n.top+m*l,E*o]),_=[p[4][0]+(t?6:10),p[4][1]];if(r){const g=r.bottom-r.top,m=Math.max(4,Math.round(g/(l*.75)));for(let E=1;E<=m;E++){const M=E/m,x=[.32,.18,.13,.3,.55,.82,.88,.7,.35,.14,.2,.45],y=x[(E-1)%x.length];p.push([c(y),r.top+M*g,(t?.26:.18)*o])}p.push([c(.5),r.bottom+l*.6,.08*o])}if(f.push({key:"hero",pts:p,strands:t?110:240,blur:!0,particles:t?260:520,seed:7,glow:_}),a){const g=(M,x,y)=>[c(M),a.top+x*l,y*l],m=t?[g(-.3,2.4,.1),g(.2,2.2,.1),g(.6,1.9,.14),g(.9,1.2,.16),g(1.1,.4,.18),g(1.4,-.1,.2)]:[g(-.25,1.32,.11),g(.15,1.13,.12),g(.48,1.06,.1),g(.75,.72,.14),g(.95,.28,.17),g(1.25,-.12,.2)];f.push({key:"wave1",pts:m,strands:t?90:150,blur:!1,particles:t?160:320,seed:21});const E=t?[g(-.3,.3,.05),g(.4,.05,.06),g(1.3,-.15,.06)]:[g(-.2,.12,.04),g(.3,-.02,.05),g(.66,.06,.06),g(.98,.3,.08),g(1.3,.5,.09)];f.push({key:"wave2",pts:E,strands:t?40:70,blur:!1,particles:0,seed:33})}return{bundles:f,zone:r,W:o,H:e}}function IP(o,{getScroll:e}){const t=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let n;try{n=new xP({canvas:o,antialias:!1,alpha:!0,powerPreference:"high-performance"})}catch{return o.style.display="none",()=>{}}const r=Math.min(window.devicePixelRatio||1,1.5);n.setPixelRatio(r),n.setClearColor(0,0);const a=new yP,l=new bM(-1,1,1,-1,0,1),c={uScroll:{value:0},uRes:{value:new Gt(1,1)},uTime:{value:0},uVel:{value:0},uZone:{value:new Gt(-1,-1)},uDpr:{value:r},uGrow:{value:t?1:0}};let f=[];const h=()=>{f.forEach(I=>{a.remove(I),I.geometry.dispose(),I.material.dispose()}),f=[]},p=(I,L,k)=>new As({vertexShader:I,fragmentShader:L,uniforms:{...c,...k},transparent:!0,depthTest:!1,depthWrite:!1,blending:tM,blendEquation:eo,blendSrc:Fm,blendDst:Fm});let _=null;const g=()=>{h(),_=DP();const{W:I,H:L}=_;n.setSize(I,L,!1),c.uRes.value.set(I,L);const k=I<760;_.bundles.forEach(C=>{const{tex:A,len:H}=LP(C.pts,1024),Y=Math.min(1400,Math.max(160,Math.round(H/(k?9:7)))),K={uPath:{value:A},uN:{value:1024},uLen:{value:H}},se=Ty(C.strands,Y,C.seed,.08),ce=new er(se,p(lm,um,{...K,uWidth:{value:30},uAlpha:{value:C.key==="hero"?.036:.03},uMode:{value:0},uPow:{value:2},uSmooth:{value:0}})),ne=new er(se,p(lm,um,{...K,uWidth:{value:C.key==="hero"?2.6:2.8},uAlpha:{value:C.key==="hero"?.95:.9},uMode:{value:0},uPow:{value:1.6},uSmooth:{value:0}}));if(f.push(ce,ne),C.blur&&_.zone){const Z=Ty(Math.round(C.strands/2),Math.round(Y/3),C.seed+1,.2),V=new er(Z,p(lm,um,{...K,uWidth:{value:k?200:380},uAlpha:{value:.03},uMode:{value:1},uPow:{value:-1},uSmooth:{value:1}}));f.push(V)}if(C.glow){const Z=new Or;Z.setAttribute("position",new bn(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));const V=p(RP,bP,{uCenter:{value:new Gt(C.glow[0],C.glow[1])},uScale:{value:k?.7:1},uHaze:{value:new Gt(I*.5,-L*.45)}});f.push(new er(Z,V))}if(C.particles){const Z=NP(C.particles,C.seed+5),V=new EP(Z,p(AP,CP,{...K}));f.push(V)}}),f.forEach(C=>{C.frustumCulled=!1,a.add(C)})};g();let m=0;const E=()=>{clearTimeout(m),m=setTimeout(g,180)};window.addEventListener("resize",E),window.addEventListener("fiber-rebuild",E);const M=new ResizeObserver(E);M.observe(document.body);let x=0,y=performance.now(),b=e(),P=0;const T=performance.now(),O=I=>{x=requestAnimationFrame(O);const L=Math.min((I-y)/1e3,.05);y=I;const k=e(),C=(k-b)/Math.max(L,.001);b=k,P+=(Math.max(-1,Math.min(1,C/2500))-P)*Math.min(1,L*6),c.uScroll.value=k,c.uTime.value=t?0:(I-T)/1e3,c.uVel.value=t?0:P,t||(c.uGrow.value=Math.min(1,(I-T)/1600)),_&&_.zone&&c.uZone.value.set(_.zone.top-k,_.zone.bottom-k),n.render(a,l)};return x=requestAnimationFrame(O),()=>{cancelAnimationFrame(x),window.removeEventListener("resize",E),window.removeEventListener("fiber-rebuild",E),M.disconnect(),h(),n.dispose()}}let Tg=null;function Ay(o){Tg=o}function Md(o){const e=document.querySelector(o);e&&(Tg?Tg.scrollTo(e,{offset:-80,duration:1.4}):e.scrollIntoView({behavior:"smooth",block:"start"}))}function hl({className:o=""}){return w.jsxs("svg",{className:o,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[w.jsx("path",{d:"M5.5 5.5 11.5 12l-6 6.5",stroke:"currentColor",strokeWidth:"2.6",strokeLinecap:"round",strokeLinejoin:"round",opacity:"0.55"}),w.jsx("path",{d:"M11.5 5.5 17.5 12l-6 6.5",stroke:"currentColor",strokeWidth:"2.6",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Ld({size:o=22}){return w.jsx("span",{className:"mark",style:{width:o,height:o},children:w.jsx(hl,{})})}function UP(){const o=e=>t=>{t.preventDefault(),Md(e)};return w.jsx("header",{className:"nav",children:w.jsxs("div",{className:"nav-in",children:[w.jsxs("a",{href:"#top",className:"brand",onClick:o("#top"),children:[w.jsx(Ld,{size:22}),w.jsx("span",{children:"Flowline"})]}),w.jsxs("nav",{className:"nav-links","aria-label":"Main",children:[w.jsx("a",{href:"#product",onClick:o("#product"),children:"Product"}),w.jsx("a",{href:"#how",onClick:o("#how"),children:"How it works"}),w.jsx("a",{href:"#customers",onClick:o("#customers"),children:"Customers"}),w.jsx("a",{href:"#pricing",onClick:o("#pricing"),children:"Pricing"})]}),w.jsxs("div",{className:"nav-right",children:[w.jsxs("span",{className:"status-pill mono",children:[w.jsx("i",{className:"live-dot"}),"all systems normal"]}),w.jsx("a",{href:"#start",className:"btn btn-lime btn-sm",onClick:o("#start"),children:"Start free"})]})]})})}const nc=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function jn(o="top 85%"){const e=Vt.useRef(null),[t,n]=Vt.useState(!1);return Vt.useEffect(()=>{if(!e.current)return;if(nc()){n(!0);return}const r=Et.create({trigger:e.current,start:o,once:!0,onEnter:()=>n(!0)});return()=>r.kill()},[o]),[e,t]}function Ed({as:o="span",children:e,className:t="",delay:n=0,step:r=.06,start:a}){const[l,c]=jn(a),f=[];let h=0;const p=(_,g)=>{if(typeof _=="string")_.split(/(\s+)/).forEach((m,E)=>{if(m)if(/^\s+$/.test(m))f.push(" ");else{const M=n+h++*r;f.push(w.jsx("span",{className:"w",style:{transitionDelay:`${M}s`},children:m},`${g}-${E}`))}});else if(_&&_.props){const m=n+h++*r;f.push(w.jsx("span",{className:"w",style:{transitionDelay:`${m}s`},children:_},`${g}-el`))}};return(Array.isArray(e)?e:[e]).forEach((_,g)=>p(_,g)),w.jsx(o,{ref:l,className:`words ${c?"in":""} ${t}`,children:f})}function Un({as:o="div",className:e="",delay:t=0,children:n,start:r,...a}){const[l,c]=jn(r);return w.jsx(o,{ref:l,className:`fade ${c?"in":""} ${e}`,style:{transitionDelay:`${t}s`},...a,children:n})}function Ur({text:o,className:e="",speed:t=26,delay:n=0,as:r="span",start:a}){const[l,c]=jn(a),[f,h]=Vt.useState(0);return Vt.useEffect(()=>{if(!c)return;if(nc())return h(o.length);let p;const _=setTimeout(()=>{p=setInterval(()=>h(g=>g>=o.length?(clearInterval(p),g):g+1),t)},n*1e3);return()=>{clearTimeout(_),clearInterval(p)}},[c,o,t,n]),w.jsxs(r,{ref:l,className:`type ${e}`,"aria-label":o,children:[w.jsx("span",{"aria-hidden":"true",children:o.slice(0,f)}),w.jsx("span",{className:"type-ghost","aria-hidden":"true",children:o.slice(f)})]})}const Cy=";:/\\|_-=+*<>01#";function FP({text:o,className:e=""}){const[t,n]=jn(),[r,a]=Vt.useState(o.replace(/./g," "));return Vt.useEffect(()=>{if(!n)return;if(nc())return a(o);let l=0;const c=setInterval(()=>{l++,a(o.split("").map((f,h)=>l>6+h*4?f:Cy[Math.floor(Math.random()*Cy.length)]).join("")),l>8+o.length*4&&clearInterval(c)},45);return()=>clearInterval(c)},[n,o]),w.jsx("span",{ref:t,className:`scramble ${e}`,"aria-label":o,children:r})}function po({to:o,duration:e=1.8,decimals:t=0,suffix:n="",prefix:r="",delay:a=0,className:l=""}){const[c,f]=jn(),[h,p]=Vt.useState(0);Vt.useEffect(()=>{if(!f)return;if(nc())return p(o);let g;const m=performance.now()+a*1e3,E=M=>{const x=Math.min(1,Math.max(0,(M-m)/(e*1e3))),y=1-Math.pow(1-x,3);p(o*y),x<1&&(g=requestAnimationFrame(E))};return g=requestAnimationFrame(E),()=>cancelAnimationFrame(g)},[f,o,e,a]);const _=h.toLocaleString("en-US",{minimumFractionDigits:t,maximumFractionDigits:t});return w.jsxs("span",{ref:c,className:l,children:[r,_,n]})}const Ry=["refunds over 5000","invoice reminder","weekly export","refunds over 5000","new customer sync"],by=["121 ms","388 ms","2.1 s","134 ms","129 ms","410 ms","96 ms"];function fm(o){return String(o).padStart(2,"0")}function OP(){const[o,e]=Vt.useState([{id:3,time:"09:41:02",name:"refunds over 5000",ms:"129 ms"},{id:2,time:"09:38:57",name:"weekly export",ms:"2.1 s"},{id:1,time:"09:31:14",name:"invoice reminder",ms:"410 ms"}]);return Vt.useEffect(()=>{let t=34862,n=4;const r=setInterval(()=>{t+=20+Math.floor(Math.random()*60);const a=`${fm(Math.floor(t/3600))}:${fm(Math.floor(t/60)%60)}:${fm(t%60)}`,l={id:n++,time:a,name:Ry[n%Ry.length],ms:by[n%by.length]};e(c=>[l,...c].slice(0,3))},2600);return()=>clearInterval(r)},[]),o}function dm({d:o}){return w.jsx("span",{className:"tool",children:w.jsx("svg",{viewBox:"0 0 16 16",width:"11",height:"11",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:w.jsx("path",{d:o})})})}function kP(){const o=OP(),e=Vt.useRef(null),[t,n]=Vt.useState(26);return Vt.useEffect(()=>{const r=setInterval(()=>n(a=>a+1),6e4);return()=>clearInterval(r)},[]),Vt.useEffect(()=>{const r=e.current;if(!r||window.matchMedia("(hover: none)").matches)return;let a=0,l=0,c=0,f=0,h;const p=g=>{a=(g.clientX/window.innerWidth-.5)*2,l=(g.clientY/window.innerHeight-.5)*2},_=()=>{c+=(a-c)*.06,f+=(l-f)*.06,r.style.setProperty("--rx",`${3-f*3}deg`),r.style.setProperty("--ry",`${-13+c*5}deg`),h=requestAnimationFrame(_)};return window.addEventListener("pointermove",p),h=requestAnimationFrame(_),()=>{window.removeEventListener("pointermove",p),cancelAnimationFrame(h)}},[]),w.jsx("div",{className:"flow-stage",children:w.jsxs("div",{className:"flow-card",ref:e,children:[w.jsxs("div",{className:"flow-head",children:[w.jsx("span",{className:"fc-title",children:"Refunds over 5000"}),w.jsx("span",{className:"fc-sep"}),w.jsx("span",{className:"mono fc-meta",children:"3 steps / 1 branch"}),w.jsx("span",{className:"mono fc-running",children:"running"})]}),w.jsxs("div",{className:"fc-tools",children:[w.jsx(dm,{d:"M4 2.5 12 8l-3.6.8L7 12.5z"}),w.jsx(dm,{d:"M8 3v10M3 8h10"}),w.jsx(dm,{d:"M4 12V8a3 3 0 0 1 3-3h5M10 2.5 12.5 5 10 7.5"})]}),w.jsx("span",{className:"mono fc-zoom",children:"100%"}),w.jsxs("svg",{className:"fc-wires",viewBox:"0 0 600 300",preserveAspectRatio:"none","aria-hidden":"true",children:[w.jsx("path",{className:"wire",d:"M134 132 C 170 132, 170 66, 222 66"}),w.jsx("path",{className:"wire",d:"M134 132 C 170 132, 170 196, 222 196"}),w.jsx("path",{className:"wire",d:"M392 66 C 430 66, 420 130, 466 130"}),w.jsx("path",{className:"wire",d:"M392 196 C 430 196, 420 130, 466 130"}),w.jsx("path",{className:"wire-flow",d:"M134 132 C 170 132, 170 66, 222 66"}),w.jsx("path",{className:"wire-flow d2",d:"M392 66 C 430 66, 420 130, 466 130"})]}),w.jsxs("div",{className:"node n-refund",children:[w.jsx("b",{children:"Refund created"}),w.jsx("span",{className:"mono",children:"stripe"}),w.jsx("i",{className:"port r"}),w.jsx("i",{className:"port l"})]}),w.jsx("span",{className:"mono chip c-true",children:"true"}),w.jsx("span",{className:"mono chip c-else",children:"else"}),w.jsxs("div",{className:"node n-amount",children:[w.jsx("b",{children:"Amount over 5000"}),w.jsx("span",{className:"mono",children:"condition"}),w.jsx("i",{className:"port l"}),w.jsx("i",{className:"port r"})]}),w.jsxs("div",{className:"node n-log",children:[w.jsx("b",{children:"Log to warehouse"}),w.jsx("span",{className:"mono",children:"postgres"}),w.jsx("i",{className:"port l"}),w.jsx("i",{className:"port r"})]}),w.jsxs("div",{className:"node n-ask",children:[w.jsx("b",{children:"Ask finance"}),w.jsx("span",{className:"mono",children:"waiting on a yes"}),w.jsx("i",{className:"port l"})]}),w.jsxs("span",{className:"mono chip c-wait",children:[w.jsx("i",{className:"dot-g"})," ",t," min"]}),w.jsxs("div",{className:"fc-runs",children:[w.jsx("span",{className:"mono fc-label",children:"last runs"}),w.jsx("ul",{children:o.map((r,a)=>w.jsxs("li",{className:a===0?"new":"",children:[w.jsx("i",{className:a===0?"dot-l":"dot-g"}),w.jsx("span",{className:"mono t",children:r.time}),w.jsx("span",{className:"mono n",children:r.name}),w.jsx("span",{className:"mono ms",children:r.ms})]},r.id))})]})]})})}function zP(){return w.jsxs("section",{id:"top",className:"hero",children:[w.jsx("div",{className:"dotgrid","aria-hidden":"true"}),w.jsxs("div",{className:"wrap hero-in",children:[w.jsxs("div",{className:"hero-copy",children:[w.jsxs("span",{className:"badge-box mono load l1",children:[w.jsx("i",{className:"sq"})," open beta / 240 apps connected"]}),w.jsxs("h1",{className:"hero-title",children:[w.jsx("span",{className:"line load l2",children:"The handoffs run"}),w.jsxs("span",{className:"line load l3",children:[w.jsx("em",{children:"themselves"}),"."]})]}),w.jsx("p",{className:"hero-sub load l4",children:"Flowline runs the steps between your apps and only pings a person when it matters."}),w.jsxs("div",{className:"hero-ctas load l5",children:[w.jsx("a",{href:"#start",className:"btn btn-lime",onClick:o=>(o.preventDefault(),Md("#start")),children:"Start free"}),w.jsxs("a",{href:"#product",className:"btn btn-ghost",onClick:o=>(o.preventDefault(),Md("#product")),children:[w.jsx("svg",{width:"9",height:"10",viewBox:"0 0 9 10","aria-hidden":"true",children:w.jsx("path",{d:"M0 0 9 5 0 10z",fill:"currentColor"})}),"Watch a build, 2 minutes"]})]}),w.jsx("p",{className:"mono fine load l6",children:"free for 14 days / no card / no call with sales"})]}),w.jsx("div",{className:"load l7 flow-pos",children:w.jsx(kP,{})})]})]})}function BP(){const o=[["SL","slack"],["ST","stripe"],["PG","postgres"],["HS","hubspot"],["NO","notion"],["GM","gmail"],["WH","webhooks"],["+","233 more"]],[e,t]=Vt.useState(0),[n,r]=jn("top 92%");return Vt.useEffect(()=>{const a=setInterval(()=>t(l=>(l+1)%7),900);return()=>clearInterval(a)},[]),w.jsx("section",{className:"integrations",id:"product",children:w.jsxs("div",{className:"wrap",children:[w.jsx(Ur,{className:"mono int-label",text:"connects to 240 apps, and to whatever you built yourself",speed:22,start:"top 92%"}),w.jsx("div",{ref:n,className:`int-row ${r?"in":""}`,children:o.map(([a,l],c)=>w.jsxs("div",{className:`int-node ${c===e?"on":""}`,style:{"--i":c},children:[w.jsx("span",{className:"int-ico mono",children:a}),w.jsx("span",{className:"mono int-name",children:l}),c<o.length-1&&w.jsx("span",{className:"int-link",children:c===e&&w.jsx("i",{className:"int-run"})})]},l))})]})})}function ic({badge:o,title:e,side:t,id:n,wide:r}){return w.jsxs("div",{className:`sec-head wrap ${r?"wide":""}`,id:n,children:[w.jsxs("div",{children:[w.jsxs(Un,{className:"badge mono-ish",children:[w.jsx("i",{className:"dot-l"})," ",o]}),w.jsx(Ed,{as:"h2",className:"sec-title",step:.07,children:e})]}),w.jsx(Ed,{as:"p",className:"sec-side",step:.025,delay:.25,children:t})]})}function FM(){return w.jsx("svg",{width:"11",height:"11",viewBox:"0 0 12 12",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:w.jsx("path",{d:"M2.5 6.5 5 9l4.5-6"})})}function HP(){const[o,e]=jn("top 80%"),t=[{n:"read refund",left:0,w:120,ms:120,cls:"lime"},{n:"check amount",left:120,w:8,ms:8,cls:"white"},{n:"branch, over 5000",left:128,w:3,ms:1,cls:"white"}],[n,r]=Vt.useState(!1);return Vt.useEffect(()=>{if(!e)return;const a=setTimeout(()=>r(!0),2300);return()=>clearTimeout(a)},[e]),w.jsxs("div",{ref:o,className:`card run-card ${e?"in":""}`,children:[w.jsxs("div",{className:"rc-head",children:[w.jsx("span",{className:"mono",children:"run 41982"}),w.jsx("span",{className:`mono rc-done ${n?"show":""}`,children:"finished in 129 ms"})]}),w.jsxs("div",{className:"rc-rows",children:[t.map((a,l)=>w.jsxs("div",{className:"rc-row",style:{"--d":`${.2+l*.55}s`},children:[w.jsx("span",{className:"rc-ico",children:w.jsx(FM,{})}),w.jsx("span",{className:"mono rc-name",children:a.n}),w.jsx("span",{className:"rc-track",children:w.jsx("i",{className:`rc-bar ${a.cls}`,style:{left:`${a.left/200*100}%`,"--w":`${Math.max(a.w/200*100,1.2)}%`}})}),w.jsxs("span",{className:"mono rc-ms",children:[e?w.jsx(po,{to:a.ms,duration:.6,delay:.2+l*.55}):0," ms"]})]},a.n)),w.jsxs("div",{className:"rc-row wait",style:{"--d":"1.9s"},children:[w.jsx("span",{className:"rc-ico",children:w.jsxs("svg",{width:"11",height:"11",viewBox:"0 0 12 12",fill:"none",stroke:"currentColor",strokeWidth:"1.3","aria-hidden":"true",children:[w.jsx("circle",{cx:"6",cy:"6",r:"4.6"}),w.jsx("path",{d:"M6 3.5V6l1.6 1.2",strokeLinecap:"round"})]})}),w.jsx("span",{className:"mono rc-name",children:"ask finance"}),w.jsx("span",{className:"rc-track",children:w.jsx("i",{className:"rc-bar hatch",style:{left:"65%","--w":"11%"}})}),w.jsx("span",{className:"mono rc-ms",children:"on Dana"})]})]}),w.jsx("div",{className:"rc-axis mono",children:[0,50,100,150,200].map(a=>w.jsx("span",{children:a===200?"200 ms":a},a))})]})}function VP(){const[o,e]=jn("top 80%"),[t,n]=Vt.useState(0),[r,a]=Vt.useState(26);return Vt.useEffect(()=>{if(!e)return;const l=setTimeout(()=>n(1),700),c=setTimeout(()=>n(2),1500),f=setTimeout(()=>a(27),4200);return()=>[l,c,f].forEach(clearTimeout)},[e]),w.jsxs("div",{ref:o,className:`card slack-card ${e?"in":""} stage-${t}`,children:[w.jsxs("div",{className:"sl-head",children:[w.jsx("span",{children:"#finance"}),w.jsx("span",{className:"mono muted",children:"today"})]}),w.jsxs("div",{className:"sl-typing","aria-hidden":"true",children:[w.jsx("i",{}),w.jsx("i",{}),w.jsx("i",{})]}),w.jsxs("div",{className:"sl-msg",children:[w.jsxs("div",{className:"sl-meta",children:[w.jsx(Ld,{size:20}),w.jsx("b",{children:"Flowline"}),w.jsx("span",{className:"mono muted sl-time",children:"9:41"})]}),w.jsx("p",{className:"sl-text",children:"Refund of 6,400 for Northwind is over your limit. Send it?"}),w.jsxs("div",{className:"sl-quote",children:[w.jsx("span",{className:"mono muted",children:"amount"}),w.jsx("span",{children:"6,400 USD"}),w.jsx("span",{className:"mono muted",children:"customer"}),w.jsx("span",{children:"Northwind"}),w.jsx("span",{className:"mono muted",children:"rule"}),w.jsx("span",{className:"big",children:"over 5,000 needs a human"})]}),w.jsxs("div",{className:"sl-actions",children:[w.jsxs("button",{className:"sl-btn ok",type:"button",children:[w.jsx(FM,{})," Approve"]}),w.jsxs("button",{className:"sl-btn",type:"button",children:[w.jsxs("svg",{width:"9",height:"9",viewBox:"0 0 10 10","aria-hidden":"true",children:[w.jsx("rect",{x:"1.5",y:"1",width:"2.2",height:"8",fill:"currentColor"}),w.jsx("rect",{x:"6.3",y:"1",width:"2.2",height:"8",fill:"currentColor"})]}),"Hold"]}),w.jsxs("span",{className:"mono muted sl-wait",children:["waiting ",r," min"]})]})]})]})}function GP(){const[o,e]=jn("top 82%"),t=[["mon",.28],["tue",.36],["wed",.5],["thu",.64],["fri",.76],["sat",.9]];return w.jsxs("div",{ref:o,className:`card bars-card ${e?"in":""}`,children:[w.jsxs("div",{className:"bc-head mono",children:[w.jsx("span",{className:"muted",children:"runs per weekday"}),w.jsxs("span",{children:[e?w.jsx(po,{to:62e3,duration:1.6}):0," average"]})]}),w.jsx("div",{className:"bc-stage",children:t.map(([n,r],a)=>w.jsxs("div",{className:`iso ${n==="sat"?"hot":""}`,style:{"--h":r,"--i":a},children:[w.jsxs("div",{className:"iso-col",children:[w.jsx("span",{className:"iso-lid"}),w.jsxs("span",{className:"iso-box",children:[w.jsx("i",{className:"f-top"}),w.jsx("i",{className:"f-left"}),w.jsx("i",{className:"f-right"})]})]}),w.jsx("span",{className:"mono iso-day",children:n})]},n))})]})}function hm({num:o,title:e,text:t,children:n,flip:r}){return w.jsxs("div",{className:`feat wrap ${r?"flip":""}`,children:[w.jsxs("div",{className:"feat-copy",children:[w.jsx(FP,{text:o,className:"mono feat-num"}),w.jsx(Ed,{as:"h3",className:"feat-title",step:.05,children:e}),w.jsx(Un,{as:"p",className:"feat-text",delay:.2,children:t})]}),w.jsx("div",{className:"feat-vis",children:n})]})}function WP(){return w.jsxs("section",{className:"features",id:"how",children:[w.jsx(ic,{badge:"how it works",title:["Most of a process is ",w.jsx("em",{children:"glue"},"g"),"."],side:"Copy this into that. Check it went through. Ask Dana if it is fine. Flowline takes the glue and leaves you the decisions."}),w.jsx("div",{className:"wrap",children:w.jsx("hr",{className:"rule"})}),w.jsx(hm,{num:"01",title:"One canvas, every branch",text:w.jsxs(w.Fragment,{children:["Drop a trigger, add a condition, split the path.",w.jsx("br",{}),"A step that fails at 3am is retried four times."]}),children:w.jsx(HP,{})}),w.jsx("div",{className:"wrap",children:w.jsx("hr",{className:"rule"})}),w.jsx(hm,{flip:!0,num:"02",title:"Approvals where people already are",text:w.jsxs(w.Fragment,{children:["Send a step to Slack, get a yes or a no, keep moving.",w.jsx("br",{}),"Nobody learns another dashboard."]}),children:w.jsx(VP,{})}),w.jsx("div",{className:"wrap",children:w.jsx("hr",{className:"rule"})}),w.jsx(hm,{num:"03",title:"Every run is on the record",text:w.jsxs(w.Fragment,{children:["Inputs, outputs and timings for 90 days.",w.jsx("br",{}),"Replay any run before you trust it with money."]}),children:w.jsx(GP,{})})]})}const jP=[{t:"The",l:0},{t:"best",l:0},{t:"workflow",l:0},{t:"is",l:0},{t:"the",l:0},{t:"one",l:0},{t:"nobody",l:1,em:!0},{t:"mentions",l:1,em:!0},{t:"in",l:1},{t:"standup.",l:1}],Py="[ what we are actually selling ]";function XP(){const o=Vt.useRef(null),e=Vt.useRef(null),t=Vt.useRef(null),n=Vt.useRef(null);return Vt.useEffect(()=>{const r=e.current,a=r.querySelectorAll(".pw"),l=nc(),c=window.innerWidth<760,f=c?116:140,h=c?140:180,p=pr.context(()=>{pr.set(r,{width:f,height:f,borderRadius:34,xPercent:-50,yPercent:-50}),pr.set(a,{opacity:0,filter:"blur(10px)",y:16});const m=pr.timeline({defaults:{ease:"none"},scrollTrigger:l?void 0:{trigger:o.current,start:"top top",end:"bottom bottom",scrub:.6,invalidateOnRefresh:!0}});m.to(r,{width:()=>window.innerWidth+24,height:()=>Math.min(window.innerHeight*.62,c?520:600),borderRadius:26,duration:.26,ease:"power2.inOut"}).to(r.querySelector(".p-copy"),{opacity:1,duration:.02},.24).to({n:0},{n:Py.length,duration:.14,onUpdate(){t.current.textContent=Py.slice(0,Math.round(this.targets()[0].n))}},.24).to(a,{opacity:1,filter:"blur(0px)",y:0,stagger:.035,duration:.08},.27).to(r.querySelector(".p-logo"),{y:()=>window.innerWidth<760?70:52,duration:.12},.2).to({},{duration:.12}).to(r.querySelector(".p-copy"),{opacity:0,filter:"blur(8px)",duration:.08}).to(r.querySelector(".p-logo"),{y:0,duration:.2,ease:"power2.inOut"},"<").to(r,{width:h,height:h,borderRadius:34,duration:.2,ease:"power2.inOut"},"<"),l&&m.progress(1)},o),_=n.current,g=()=>{const m=document.querySelector(".hub-slot");if(!m||!o.current)return;const E=o.current.getBoundingClientRect(),M=window.innerHeight,x=r.getBoundingClientRect(),y=m.getBoundingClientRect(),b=window.scrollY,P=b+(E.bottom-M),T=Math.max(P+50,b+(y.top+y.height/2)-M*.62),O=pr.utils.clamp(0,1,(b-P)/(T-P)),I=O<.5?2*O*O:1-Math.pow(-2*O+2,2)/2;if(O<=0){r.style.visibility="visible",_.style.opacity=0,m.classList.remove("landed");return}if(r.style.visibility="hidden",O>=1){_.style.opacity=0,m.classList.add("landed");return}m.classList.remove("landed");const L=x.left+(y.left-x.left)*I,k=x.top+(y.top-x.top)*I,C=x.width+(y.width-x.width)*I;_.style.opacity=1,_.style.transform=`translate3d(${L}px, ${k}px, 0)`,_.style.width=`${C}px`,_.style.height=`${C}px`,_.style.setProperty("--p",I)};return pr.ticker.add(g),()=>{pr.ticker.remove(g),p.revert()}},[]),w.jsxs("section",{className:"panel-sec",ref:o,children:[w.jsx("div",{className:"panel-sticky",children:w.jsxs("div",{className:"panel",ref:e,children:[w.jsx("div",{className:"p-dots","aria-hidden":"true"}),w.jsxs("div",{className:"p-copy",children:[w.jsx("span",{className:"mono p-label",ref:t}),w.jsx("h2",{className:"p-title",children:[0,1].map(r=>w.jsx("span",{className:"p-line",children:jP.filter(a=>a.l===r).map((a,l)=>w.jsxs("span",{className:`pw ${a.em?"em":""}`,children:[a.t," "]},l))},r))})]}),w.jsx("span",{className:"p-logo",children:w.jsx(hl,{})})]})}),w.jsxs("div",{className:"fly-tile",ref:n,"aria-hidden":"true",children:[w.jsx("span",{className:"ft-a",children:w.jsx("span",{className:"p-logo",children:w.jsx(hl,{})})}),w.jsx("span",{className:"ft-b",children:w.jsx(hl,{})})]})]})}function YP(){const[o,e]=jn("top 80%");return w.jsxs("div",{ref:o,className:`rt-stage ${e?"in":""}`,children:[w.jsxs("svg",{className:"rt-lines",viewBox:"0 0 400 200",preserveAspectRatio:"none","aria-hidden":"true",children:[w.jsx("path",{d:"M70 120 H330",className:"rt-solid"}),w.jsx("path",{d:"M120 60 C150 70, 170 100, 200 120",className:"rt-dash"}),w.jsx("path",{d:"M280 60 C250 70, 230 100, 200 120",className:"rt-dash"}),w.jsx("circle",{r:"2.6",className:"rt-pulse",children:w.jsx("animateMotion",{dur:"2.4s",repeatCount:"indefinite",path:"M70 120 H330"})}),w.jsx("circle",{r:"2.6",className:"rt-pulse",children:w.jsx("animateMotion",{dur:"3.1s",repeatCount:"indefinite",path:"M280 60 C250 70, 230 100, 200 120"})}),w.jsx("circle",{r:"2.6",className:"rt-pulse",children:w.jsx("animateMotion",{dur:"2.8s",begin:"0.8s",repeatCount:"indefinite",path:"M120 60 C150 70, 170 100, 200 120"})})]}),w.jsxs("div",{className:"rt-node",style:{left:"29%",top:"26%"},children:[w.jsx("span",{className:"mono",children:"ST"}),w.jsx("em",{className:"mono",children:"stripe"})]}),w.jsxs("div",{className:"rt-node",style:{left:"71%",top:"26%"},children:[w.jsx("span",{className:"mono",children:"PG"}),w.jsx("em",{className:"mono",children:"postgres"})]}),w.jsxs("div",{className:"rt-node",style:{left:"16%",top:"60%"},children:[w.jsx("span",{className:"mono",children:"SL"}),w.jsx("em",{className:"mono",children:"slack"})]}),w.jsxs("div",{className:"rt-node",style:{left:"84%",top:"60%"},children:[w.jsx("span",{className:"mono",children:"HS"}),w.jsx("em",{className:"mono",children:"hubspot"})]}),w.jsx("div",{className:"rt-glow"}),w.jsx("div",{className:"hub-slot",children:w.jsx("span",{className:"hub",children:w.jsx(hl,{})})})]})}function qP(){const[o,e]=jn("top 80%"),t=[["eu-central-1","Frankfurt",46,!0],["us-east-1","Virginia",38],["ap-southeast-2","Sydney",16]];return w.jsx("div",{ref:o,className:`regions ${e?"in":""}`,children:t.map(([n,r,a,l],c)=>w.jsxs("div",{className:"rg-row",style:{"--d":`${.2+c*.25}s`,"--w":`${a}%`},children:[w.jsxs("div",{children:[w.jsx("span",{className:"mono rg-code",children:n}),w.jsx("span",{className:"rg-city",children:r})]}),w.jsx("span",{className:`rg-track ${l?"hot":""}`,children:w.jsx("i",{})}),w.jsxs("span",{className:"mono rg-pct",children:[e?w.jsx(po,{to:a,duration:1.2,delay:.2+c*.25}):0,"%"]})]},n))})}function $P(){return w.jsxs("section",{className:"reliability",children:[w.jsx(ic,{badge:"reliability",title:[w.jsx("em",{children:"Boring"},"b")," in the ways that matter."],side:"Credentials, retries, rate limits, residency. The parts nobody shows off, and the parts that decide the year."}),w.jsxs("div",{className:"wrap rel-grid",children:[w.jsxs(Un,{className:"card rel-card",children:[w.jsx("h3",{className:"rel-title",children:"One runtime, every app"}),w.jsx("p",{className:"rel-text",children:"Flowline holds the credentials, retries and rate limits, so a step behaves the same on Stripe or on the API you wrote last week."}),w.jsx(Ur,{className:"mono cap",text:"one runtime, every connection"}),w.jsx(YP,{}),w.jsx(Ur,{className:"mono cap",text:"credentials, retries, rate limits, replay",delay:.6})]}),w.jsxs(Un,{className:"card rel-card",delay:.12,children:[w.jsx("h3",{className:"rel-title",children:"Runs where your data lives"}),w.jsx("p",{className:"rel-text",children:"Pick Frankfurt, Virginia or Sydney. Payloads and logs stay in the region you chose, and the audit trail says so in writing."}),w.jsx(Ur,{className:"mono cap",text:"where runs executed, last 24 hours"}),w.jsx(qP,{}),w.jsxs("div",{className:"rg-foot",children:[w.jsxs("svg",{width:"10",height:"11",viewBox:"0 0 10 11",fill:"none",stroke:"currentColor",strokeWidth:"1.2","aria-hidden":"true",children:[w.jsx("rect",{x:"1",y:"4.5",width:"8",height:"6",rx:"1"}),w.jsx("path",{d:"M3 4.5V3a2 2 0 0 1 4 0v1.5"})]}),w.jsx(Ur,{className:"mono cap",text:"a payload never leaves the lane it started in",delay:.6})]})]})]})]})}const KP=["mon","tue","wed","thu","fri","sat","sun"],ZP=[["#8a7f72","#d9c3a8","MS"],["#6f6a66","#cfc6bd","OB"],["#5b4a3e","#b48f73","TE"],["#4d4440","#a88b77","JR"],["#3b2f2c","#d2a48f","AN"]];function QP(){const[o,e]=jn("top 82%");return w.jsxs("div",{ref:o,className:`heat ${e?"in":""}`,children:[w.jsxs("div",{className:"heat-y mono",children:[w.jsx("span",{children:"09"}),w.jsx("span",{children:"11"}),w.jsx("span",{children:"13"}),w.jsx("span",{children:"15"})]}),w.jsx("div",{className:"heat-cols",children:KP.map((t,n)=>w.jsxs("div",{className:`heat-col ${n>4?"weekend":""} ${t==="tue"?"today":""}`,children:[w.jsx("div",{className:"heat-cells",children:Array.from({length:8}).map((r,a)=>{const l=n===5&&a>5||n===6&&a>1,c=t==="tue"&&a===5;return w.jsx("i",{className:`${c?"hot":""} ${l?"empty":""}`,style:{"--d":`${(n*8+a)*.012}s`}},a)})}),w.jsx("span",{className:"mono heat-day",children:t})]},t))})]})}function JP(){const[o,e]=jn("top 82%"),t=36,n=2*Math.PI*t;return w.jsxs("div",{ref:o,className:`ring ${e?"in":""}`,children:[w.jsxs("svg",{viewBox:"0 0 90 90","aria-hidden":"true",children:[w.jsx("circle",{cx:"45",cy:"45",r:t,className:"ring-bg"}),w.jsx("circle",{cx:"45",cy:"45",r:t,className:"ring-fg",style:{strokeDasharray:n,strokeDashoffset:e?n*.18:n}})]}),w.jsx("span",{className:"ring-val",children:w.jsxs("span",{children:[e?w.jsx(po,{to:82,duration:1.6}):0,"%"]})})]})}function eN(){const[o,e]=jn("top 85%");return w.jsxs("svg",{ref:o,className:`waves ${e?"in":""}`,viewBox:"0 -4 360 58",preserveAspectRatio:"none","aria-hidden":"true",children:[w.jsx("path",{d:"M0 10 C 40 10, 50 40, 90 40 S 140 10, 180 10 S 230 40, 270 40 S 320 10, 360 10",className:"wv-grey",pathLength:"1"}),w.jsx("path",{d:"M0 40 C 40 40, 50 10, 90 10 S 140 40, 180 40 S 230 10, 270 10 S 320 40, 360 40",className:"wv-lime",pathLength:"1"}),[67,135,225,293].map((r,a)=>w.jsx("circle",{cx:r,cy:"25",r:"3.6",className:"wv-dot",style:{"--d":`${.5+a*.25}s`}},r))]})}function tN(){const[o,e]=jn("top 85%"),t=[],n=(a,l)=>a>1&&a<7&&l>1&&l<6||a>5&&a<9&&l>5&&l<10||a>11&&a<16&&l>0&&l<5||a>12&&a<17&&l>4&&l<9||a>16&&a<26&&l>0&&l<6||a>22&&a<27&&l>6&&l<10;for(let a=0;a<11;a++)for(let l=0;l<28;l++)n(l,a)&&t.push([l,a]);const r=[["iad",46,4,2],["fra",38,13,1.5],["syd",16,24,8]];return w.jsxs("div",{ref:o,className:`map ${e?"in":""}`,children:[w.jsx("svg",{viewBox:"0 0 28 11","aria-hidden":"true",children:t.map(([a,l])=>w.jsx("circle",{cx:a+.5,cy:l+.5,r:"0.22"},`${a}-${l}`))}),r.map(([a,l,c,f],h)=>w.jsxs("span",{className:"pin mono",style:{left:`${(c+.5)/28*100}%`,top:`${(f+.5)/11*100}%`,"--d":`${.3+h*.3}s`},children:[w.jsx("i",{}),w.jsxs("b",{children:[a," ",l,"%"]})]},a))]})}function nN(){return w.jsxs("section",{className:"tuesday",id:"customers",children:[w.jsx(ic,{badge:"daily view",title:["A ",w.jsx("em",{children:"Tuesday"},"t"),", seen from Flowline."],side:"The screen people actually keep open: what ran, what is queued, and who still owes an answer."}),w.jsxs("div",{className:"wrap tue-grid",children:[w.jsxs(Un,{className:"card tue-week",children:[w.jsxs("div",{className:"tw-head",children:[w.jsx(Ur,{className:"mono cap",text:"this week, run by run"}),w.jsxs("span",{className:"mono next-chip",children:[w.jsxs("svg",{width:"11",height:"11",viewBox:"0 0 12 12",fill:"none",stroke:"currentColor",strokeWidth:"1.3","aria-hidden":"true",children:[w.jsx("circle",{cx:"6",cy:"6",r:"4.6"}),w.jsx("path",{d:"M6 3.5V6l1.6 1.2",strokeLinecap:"round"})]}),w.jsx(Ur,{text:"next run in 12 min",delay:.3})]})]}),w.jsx(QP,{})]}),w.jsxs(Un,{className:"card tue-ring",delay:.1,children:[w.jsx(Ur,{className:"mono cap",text:"hands off"}),w.jsx(JP,{}),w.jsx("p",{className:"tr-text",children:"of steps finish without a person in the loop"})]}),w.jsxs(Un,{className:"card tue-small",delay:.05,children:[w.jsx(Ur,{className:"mono cap",text:"waiting on people"}),w.jsx("div",{className:"avatars",children:ZP.map(([o,e,t],n)=>w.jsx("span",{className:"av",style:{"--a":o,"--b":e,"--i":n},children:w.jsx("i",{})},t))}),w.jsxs("p",{className:"ts-big",children:[w.jsx("b",{children:w.jsx(po,{to:3,duration:1})})," approvals"]}),w.jsx("p",{className:"ts-note",children:"Longest wait: 26 minutes, in #finance"})]}),w.jsxs(Un,{className:"card tue-small",delay:.12,children:[w.jsx(Ur,{className:"mono cap",text:"failures and recoveries"}),w.jsx(eN,{}),w.jsxs("p",{className:"legend mono",children:[w.jsxs("span",{children:[w.jsx("i",{className:"dot-l"})," recovered"]}),w.jsxs("span",{children:[w.jsx("i",{className:"dot-g"})," failed hard"]})]})]}),w.jsxs(Un,{className:"card tue-small",delay:.19,children:[w.jsx(Ur,{className:"mono cap",text:"where it ran"}),w.jsx(tN,{}),w.jsx("p",{className:"ts-note",children:"Every run stays in the region that started it"})]})]})]})}function iN(){const[o,e]=jn("top 85%"),t=[0,4,3,7,6,10,9,13,12,16,15,18,17,21,20,24,23,27,26,30],n=t.map((r,a)=>`${a===0?"M":"L"}${a/(t.length-1)*270} ${40-r*1.2}`).join(" ");return w.jsxs("svg",{ref:o,className:`spark ${e?"in":""}`,viewBox:"0 -6 274 52",preserveAspectRatio:"none","aria-hidden":"true",children:[w.jsx("defs",{children:w.jsxs("linearGradient",{id:"spk",x1:"0",x2:"1",children:[w.jsx("stop",{offset:"0",stopColor:"#bff346",stopOpacity:"0.35"}),w.jsx("stop",{offset:"1",stopColor:"#bff346"})]})}),w.jsx("path",{d:n,pathLength:"1",className:"spark-line"}),w.jsx("circle",{cx:"270",cy:40-30*1.2,r:"2.6",className:"spark-dot"}),w.jsx("path",{d:"M270 4 V46",className:"spark-tick"})]})}function rN(){const[o,e]=jn("top 85%");return w.jsx("div",{ref:o,className:`meter ${e?"in":""}`,children:Array.from({length:14}).map((t,n)=>w.jsx("i",{className:n<11?"lit":"",style:{"--d":`${.15+n*.07}s`,"--k":n/11}},n))})}function sN(){const[o,e]=jn("top 85%");return w.jsx("div",{ref:o,className:`pbar ${e?"in":""}`,children:w.jsx("i",{})})}function oN(){const o=[["We killed four scripts nobody wanted to own and a spreadsheet that had been lying to us.","Marta Silvani","head of operations, Fielder"],["Finance stopped asking me for the weekly export. It just lands in the channel now.","Owen Brandt","data lead, Cassette"],["What sold my team was the log. When something breaks we see the exact payload.","Tom Ekelund","cto, Bright Coast"]];return w.jsxs("section",{className:"numbers",children:[w.jsx(ic,{badge:"case studies",title:["Numbers we did ",w.jsx("em",{children:"not"},"n")," have to explain away."],side:"Counted across every account, including the ones that churned. An honest average, not a best case."}),w.jsx("div",{className:"wrap",children:w.jsx("hr",{className:"rule"})}),w.jsxs("div",{className:"wrap num-grid",children:[w.jsxs(Un,{className:"num",children:[w.jsx("span",{className:"mono cap",children:"volume"}),w.jsx("span",{className:"num-big",children:w.jsx(po,{to:62e3,duration:2.2})}),w.jsx("span",{className:"mono cap",children:"runs handled on an average weekday"}),w.jsx(iN,{}),w.jsx(Un,{as:"span",className:"mono pill",delay:1.6,children:"up 18% since March"})]}),w.jsxs(Un,{className:"num",delay:.1,children:[w.jsx("span",{className:"mono cap",children:"time back"}),w.jsx("span",{className:"num-big",children:w.jsx(po,{to:11,duration:2.2})}),w.jsx("span",{className:"mono cap",children:"hours a week given back per person"}),w.jsx(rN,{}),w.jsx(Un,{as:"span",className:"mono pill",delay:1.8,children:"measured across 1,400 teams"})]}),w.jsxs(Un,{className:"num",delay:.2,children:[w.jsx("span",{className:"mono cap",children:"first attempt"}),w.jsx("span",{className:"num-big",children:w.jsx(po,{to:98,duration:2.2,suffix:"%"})}),w.jsx("span",{className:"mono cap",children:"of runs finish on the first attempt"}),w.jsx(sN,{})]})]}),w.jsx("div",{className:"wrap quote-grid",children:o.map(([e,t,n],r)=>w.jsxs(Un,{className:"quote",delay:.1*r,children:[w.jsx("i",{className:"q-dash"}),w.jsx("p",{children:e}),w.jsx("b",{children:t}),w.jsx("span",{className:"mono cap",children:n})]},t))})]})}const jf=[{name:"Starter",price:29,runs:3e3,feats:["3,000 runs a month","10 workflows","7 days of run history","email support"],cta:"Start free"},{name:"Team",price:89,runs:3e4,feats:["30,000 runs a month","unlimited workflows","90 days of run history","Slack approvals and code steps"],cta:"Start free",pick:!0},{name:"Scale",price:290,runs:3e5,feats:["300,000 runs a month","single sign on and audit log","1 year of run history","named engineer, 4 hour response"],cta:"Talk to us"}];function aN(){return w.jsx("svg",{width:"11",height:"11",viewBox:"0 0 12 12",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:w.jsx("path",{d:"M2.5 6.5 5 9l4.5-6"})})}function lN(){const[o,e]=Vt.useState(50),t=Math.round(3e3*Math.pow(100,o/100)/1e3)*1e3,n=t<=3e3?jf[0]:t<=3e4?jf[1]:jf[2],r=a=>{a.preventDefault(),Md("#start")};return w.jsxs("section",{className:"pricing",id:"pricing",children:[w.jsx(ic,{badge:"pricing",title:["You pay for runs, not ",w.jsx("em",{children:"for seats"},"s"),"."],side:"Invite the whole company on any plan. Nobody should ask permission to automate their own job."}),w.jsxs("div",{className:"wrap",children:[w.jsxs(Un,{className:"card estimate",children:[w.jsxs("div",{className:"est-l",children:[w.jsx("span",{className:"mono cap",children:"estimate"}),w.jsx("h3",{children:"How many runs do you expect a month?"}),w.jsxs("div",{className:"slider",style:{"--v":`${o}%`},children:[w.jsx("input",{type:"range",min:"0",max:"100",step:"1",value:o,onChange:a=>e(+a.target.value),"aria-label":"Runs per month"}),w.jsx("span",{className:"sl-fill"}),w.jsx("span",{className:"sl-knob"})]}),w.jsxs("div",{className:"sl-ticks mono",children:[w.jsx("span",{className:o<25?"on":"",children:"3,000"}),w.jsx("span",{className:o>=25&&o<75?"on":"",children:"30,000"}),w.jsx("span",{className:o>=75?"on":"",children:"300,000"})]})]}),w.jsxs("div",{className:"est-r",children:[w.jsx("span",{className:"mono cap",children:"your plan"}),w.jsx("b",{className:"est-plan",children:n.name}),w.jsxs("p",{className:"est-price",children:[w.jsxs("span",{children:["$",n.price]}),w.jsx("em",{className:"mono",children:"a month"})]}),w.jsxs("span",{className:"mono cap est-inc",children:[t.toLocaleString("en-US")," runs included"]}),w.jsx("a",{href:"#start",className:"btn btn-lime btn-block glow",onClick:r,children:"Start free"})]})]}),w.jsx("div",{className:"plans",children:jf.map((a,l)=>w.jsxs(Un,{className:`card plan ${a.pick?"pick":""} ${n.name===a.name?"current":""}`,delay:.08*l,children:[w.jsxs("div",{className:"plan-top",children:[w.jsx("span",{className:"plan-name",children:a.name}),a.pick&&w.jsx("span",{className:"mono pick-chip",children:"most picked"})]}),w.jsxs("span",{className:"plan-price",children:["$",a.price]}),w.jsx("span",{className:"mono cap",children:"a month"}),w.jsx("ul",{children:a.feats.map(c=>w.jsxs("li",{children:[w.jsx(aN,{})," ",c]},c))}),w.jsx("a",{href:"#start",className:`btn btn-block ${a.pick?"btn-lime":"btn-dark"}`,onClick:r,children:a.cta})]},a.name))})]})]})}function uN(){const[o,e]=Vt.useState(""),[t,n]=Vt.useState(!1),r=a=>{a.preventDefault(),/^\S+@\S+\.\S+$/.test(o)&&n(!0)};return w.jsx("section",{className:"final",id:"start",children:w.jsxs("div",{className:"wrap final-grid",children:[w.jsxs(Un,{className:"card brand-card",children:[w.jsxs("div",{className:"bc-brand",children:[w.jsx(Ld,{size:22}),w.jsx("span",{children:"Flowline"})]}),w.jsx(hl,{className:"bc-chev"}),w.jsx("p",{className:"bc-line",children:"Automation for the work that lives between your tools."}),w.jsxs("div",{className:"bc-foot",children:[w.jsx("span",{className:"mono",children:"stay in touch"}),w.jsx("div",{className:"socials",children:["in","x","gh","dc"].map(a=>w.jsx("a",{href:"#start",className:"mono","aria-label":a,children:a},a))})]})]}),w.jsxs(Un,{className:"cta-card",delay:.1,children:[w.jsx("span",{className:"mono",children:"what now"}),w.jsx(Ed,{as:"h2",className:"cta-title",step:.06,children:["Pick the task you ",w.jsx("em",{children:"hate"},"h")," most."]}),w.jsx("p",{children:"Bring one job nobody enjoys doing by hand. If Flowline cannot run it by the end of the trial, we will tell you so."}),w.jsx("form",{className:"cta-form",onSubmit:r,children:t?w.jsx("span",{className:"cta-done",children:"You are in. Check your inbox for the next step."}):w.jsxs(w.Fragment,{children:[w.jsx("input",{type:"email",required:!0,placeholder:"Work email",value:o,onChange:a=>e(a.target.value),"aria-label":"Work email"}),w.jsx("button",{type:"submit",children:"Start free"})]})})]})]})})}function cN(){const o=[["product",["Canvas","Apps","Run history","Pricing"]],["learn",["Docs","Templates","Changelog","Status"]],["company",["About","Careers","Security","Contact"]],["legal",["Privacy","Terms","Cookies"]]];return w.jsx("footer",{className:"footer",children:w.jsxs("div",{className:"wrap",children:[w.jsxs("div",{className:"ft-status mono",children:[w.jsxs("span",{children:[w.jsx("i",{className:"dot-l"})," all systems normal"]}),w.jsxs("span",{children:[w.jsx("i",{className:"dot-l"})," 99% pass on the first attempt"]}),w.jsxs("span",{children:[w.jsx("i",{className:"dot-l"})," three regions, no cross border hops"]})]}),w.jsxs("div",{className:"ft-main",children:[w.jsxs("div",{className:"ft-brand",children:[w.jsxs("div",{className:"bc-brand",children:[w.jsx(Ld,{size:20}),w.jsx("span",{children:"Flowline Labs"})]}),w.jsx("p",{children:"Independent, profitable, and boring on purpose since 2024."}),w.jsx("span",{className:"mono cap",children:"SOC 2 Type II / audit log / data residency"})]}),w.jsx("div",{className:"ft-cols",children:o.map(([e,t])=>w.jsxs("div",{children:[w.jsx("span",{className:"mono cap",children:e}),t.map(n=>w.jsx("a",{href:"#top",children:n},n))]},e))})]}),w.jsxs("div",{className:"ft-bottom mono",children:[w.jsx("span",{children:"2026, all rights reserved"}),w.jsx("span",{children:"built in Lisbon and Kraków"})]})]})})}pr.registerPlugin(Et);function fN(){const o=Vt.useRef(null);return Vt.useEffect(()=>{const e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t=new UE({lerp:e?1:.085,smoothWheel:!e,wheelMultiplier:.9});Ay(t),window.__lenis=t,t.on("scroll",Et.update);const n=c=>t.raf(c*1e3);pr.ticker.add(n),pr.ticker.lagSmoothing(0);const r=IP(o.current,{getScroll:()=>window.scrollY}),a=()=>window.dispatchEvent(new Event("fiber-rebuild"));Et.addEventListener("refresh",a);const l=setTimeout(()=>Et.refresh(),400);return document.fonts&&document.fonts.ready.then(()=>Et.refresh()),()=>{clearTimeout(l),Et.removeEventListener("refresh",a),r(),pr.ticker.remove(n),t.destroy(),Ay(null)}},[]),w.jsxs(w.Fragment,{children:[w.jsx("canvas",{ref:o,className:"fiber","aria-hidden":"true"}),w.jsx("div",{className:"grain","aria-hidden":"true"}),w.jsx(UP,{}),w.jsxs("main",{children:[w.jsx(zP,{}),w.jsx(BP,{}),w.jsxs("div",{id:"frost",className:"frost",children:[w.jsx(WP,{}),w.jsx(XP,{}),w.jsx($P,{}),w.jsx(nN,{}),w.jsx(oN,{})]}),w.jsx(lN,{}),w.jsx(uN,{})]}),w.jsx(cN,{})]})}TE.createRoot(document.getElementById("root")).render(w.jsx(fN,{}));
